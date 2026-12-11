<template>
  <section class="booster-list">
    <header class="booster-list__title-row">
      <div class="booster-list__heading">
        <h1>Ouvrir un booster</h1>
        <p>Choisissez un booster, puis ouvrez-le pour découvrir vos cartes.</p>
      </div>
      <span v-if="boosters.length" class="booster-list__count">{{
        formatCount(boosters.length)
      }}</span>
    </header>

    <p v-if="loading" class="booster-list__status" role="status">Chargement…</p>
    <BaseAlert v-else-if="error" :message="error" />
    <p v-else-if="!selected" class="booster-list__status">
      Aucun booster n'est disponible pour le moment.
    </p>

    <template v-else>
      <div class="booster-list__stage">
        <BaseCarouselArrow
          direction="prev"
          :disabled="selectedIndex <= 0"
          @click="select(selectedIndex - 1)"
        />
        <ul class="booster-list__carousel" aria-label="Boosters disponibles">
          <li
            v-for="item in visibleBoosters"
            :key="item.booster.id"
            class="booster-list__slide"
            :class="`booster-list__slide--${Math.min(item.distance, 2)}`"
          >
            <button
              type="button"
              class="booster-list__pick"
              :class="{ 'booster-list__pick--selected': item.distance === 0 }"
              :aria-current="item.distance === 0"
              @click="select(item.index)"
            >
              <BoosterPack
                :name="item.booster.name"
                :info="packInfo(item.booster)"
                :image="item.booster.imageUrl"
                :size="item.distance === 0 ? 'lg' : 'sm'"
              />
            </button>
          </li>
        </ul>
        <BaseCarouselArrow
          direction="next"
          :disabled="selectedIndex >= boosters.length - 1"
          @click="select(selectedIndex + 1)"
        />
      </div>
      <div class="booster-list__dots">
        <button
          v-for="(booster, index) in boosters"
          :key="booster.id"
          type="button"
          class="booster-list__dot"
          :class="{ 'booster-list__dot--active': index === selectedIndex }"
          :aria-label="`Afficher le booster ${booster.name}`"
          :aria-current="index === selectedIndex"
          @click="select(index)"
        ></button>
      </div>

      <div class="booster-list__details">
        <div class="booster-list__info">
          <div class="booster-list__info-head">
            <h2>{{ selected.name }}</h2>
            <BaseTag :label="selected.type" />
            <BaseTag :label="cardCount(selected)" kind="category" />
          </div>
          <h3 class="booster-list__rates-title">Taux d'obtention</h3>
          <ul class="booster-list__rates">
            <li v-for="rate in selected.rates" :key="rate.rarity" :data-rarity="rate.rarity">
              <RarityIcon :rarity="rate.rarity" />
              {{ RARITY_LABELS[rate.rarity] }}
              <strong>{{ rate.rate }} %</strong>
            </li>
          </ul>
          <p v-if="pityText" class="booster-list__pity">{{ pityText }}</p>
        </div>
        <div class="booster-list__purchase">
          <BoosterPurchase
            :price="selected.price"
            :disabled="buying || tooPoor"
            :note="purchaseNote"
            @buy="buy"
          />
          <BaseAlert v-if="buyError" :message="buyError" />
        </div>
      </div>
    </template>

    <BoosterResult
      :cards="obtained?.cards ?? null"
      :seed="obtained?.seed"
      @close="obtained = null"
    />
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { toBooster, toCard } from '@/api/adapters'
import { getAvailableBoosters, getMyBoosterPity, openBooster } from '@/api/boosters'
import { ApiError } from '@/api/client'
import { getRarities, type ApiRarity } from '@/api/rarities'
import BoosterPack from '@/components/booster/BoosterPack.vue'
import BoosterPurchase from '@/components/booster/BoosterPurchase.vue'
import BoosterResult from '@/components/booster/BoosterResult.vue'
import BaseAlert from '@/components/ui/BaseAlert.vue'
import BaseCarouselArrow from '@/components/ui/BaseCarouselArrow.vue'
import BaseTag from '@/components/ui/BaseTag.vue'
import RarityIcon from '@/components/ui/RarityIcon.vue'
import { useApi } from '@/composables/useApi'
import { RARITY_LABELS } from '@/constants/rarity'
import { useAuthStore } from '@/stores/auth'
import type { Booster } from '@/types/booster'
import type { Card } from '@/types/card'

/** Boosters shown on each side of the selected one */
const NEIGHBORS = 2

/** Back messages of a refused purchase, in French */
const BUY_ERRORS: Record<string, string> = {
  'Not enough coins': "Vous n'avez pas assez de SlopCOIN pour ce booster.",
  'This booster is not available': "Ce booster n'est plus disponible.",
}

// Kept for the cards of an opened booster
let rarities: ApiRarity[] = []

async function loadBoosters(): Promise<Booster[]> {
  try {
    const [boosters, loaded] = await Promise.all([
      getAvailableBoosters(),
      // Without rarities the rates still show, in the plainest style
      getRarities().catch(() => []),
    ])
    rarities = loaded
    return boosters.map((booster) => toBooster(booster, rarities))
  } catch (error) {
    throw new Error(
      error instanceof ApiError && error.isUnauthorized
        ? 'Connectez-vous pour voir les boosters.'
        : 'Une erreur est survenue, réessayez.',
    )
  }
}

const { data, error, loading } = useApi(loadBoosters)
const boosters = computed(() => data.value ?? [])

const selectedIndex = ref(0)
const selected = computed(() => boosters.value[selectedIndex.value])

const visibleBoosters = computed(() =>
  boosters.value
    .map((booster, index) => ({ booster, index, distance: Math.abs(index - selectedIndex.value) }))
    .filter((item) => item.distance <= NEIGHBORS),
)

// A reload may return fewer boosters than before
watch(boosters, (list) => {
  selectedIndex.value = Math.min(selectedIndex.value, Math.max(list.length - 1, 0))
})

const auth = useAuthStore()
const buying = ref(false)
const buyError = ref('')
const obtained = ref<{ seed: string; cards: Card[] } | null>(null)

// Without it the shop still works: the progress just doesn't show
const pity = useApi(() => getMyBoosterPity().catch(() => []))
const pityText = computed(() => {
  const goal = selected.value?.pityGoal
  if (!selected.value || !goal) return ''
  const id = String(selected.value.id)
  const opened = pity.data.value?.find((row) => row.boosterId === id)?.packsOpened ?? 0
  if (opened >= goal) return 'Votre prochain booster est maxé.'
  return `Booster maxé tous les ${goal} boosters : ${opened} / ${goal} ouverts.`
})

const coins = computed(() => auth.user?.coins ?? 0)
const tooPoor = computed(() => !!selected.value && coins.value < selected.value.price)
const purchaseNote = computed(() =>
  tooPoor.value ? `Solde insuffisant : vous avez ${coins.value} SlopCOIN.` : undefined,
)

// The selected booster changed: an error about the previous one no longer applies
watch(selected, () => {
  buyError.value = ''
})

async function buy() {
  if (!selected.value || buying.value) return
  buying.value = true
  buyError.value = ''
  try {
    const draw = await openBooster(String(selected.value.id))
    obtained.value = { seed: draw.seed, cards: draw.cards.map((card) => toCard(card, rarities)) }
    // The coins were debited and the pity moved; a failed reload only leaves old values on screen
    await Promise.all([auth.refreshProfile().catch(() => {}), pity.reload()])
  } catch (error) {
    // A GraphQL error has a code and an English message; a network error is already in French
    buyError.value =
      error instanceof ApiError
        ? (BUY_ERRORS[error.message] ??
          (error.code ? 'Une erreur est survenue, réessayez.' : error.message))
        : 'Une erreur est survenue, réessayez.'
  } finally {
    buying.value = false
  }
}

function select(index: number) {
  selectedIndex.value = Math.min(Math.max(index, 0), boosters.value.length - 1)
}

function cardCount(booster: Booster): string {
  return `${booster.numberOfCards} ${booster.numberOfCards > 1 ? 'cartes' : 'carte'}`
}

function packInfo(booster: Booster): string {
  return `${cardCount(booster)} · ${booster.type}`
}

function formatCount(count: number): string {
  return `${count} ${count > 1 ? 'boosters disponibles' : 'booster disponible'}`
}
</script>

<style scoped lang="scss">
.booster-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px;

  @include small-screen {
    padding: 16px;
  }

  h1,
  h2,
  h3,
  p,
  ul {
    margin: 0;
  }

  &__title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }

  &__heading {
    display: flex;
    flex-direction: column;
    gap: 6px;

    h1 {
      font-size: 28px;
      font-weight: var(--font-weight-bold);
    }

    p {
      color: var(--color-gray-500);
      font-size: 14px;
    }
  }

  &__count {
    padding: 8px 12px;
    border-radius: var(--radius-pill);
    background: var(--color-success-bg);
    color: var(--color-success-text);
    font-size: 12px;
    font-weight: var(--font-weight-semibold);
  }

  &__status {
    padding: 48px 20px;
    color: var(--color-gray-500);
    font-size: 14px;
    text-align: center;
  }

  &__stage {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 40px 24px;
    overflow: hidden;
    border: 1px solid var(--color-gray-200);
    border-radius: var(--radius-xl);
    background: var(--color-gray-50);

    @include small-screen {
      padding: 24px 8px;
    }
  }

  &__carousel {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 0;
    list-style: none;
  }

  &__slide {
    display: flex;
    flex-shrink: 0;

    &--1 {
      opacity: 0.7;
    }

    &--2 {
      opacity: 0.4;
    }

    // Only the selected booster stays on a phone
    @include small-screen {
      &--1,
      &--2 {
        display: none;
      }
    }
  }

  &__pick {
    padding: 0;
    border: 0;
    border-radius: var(--radius-lg);
    background: none;
    cursor: pointer;

    &--selected {
      box-shadow: 0 16px 40px -4px rgb(255 77 26 / 45%);
    }
  }

  &__dots {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: -8px;
  }

  &__dot {
    width: 8px;
    height: 8px;
    padding: 0;
    border: 0;
    border-radius: var(--radius-pill);
    background: var(--color-gray-300);
    cursor: pointer;

    &--active {
      width: 24px;
      background: var(--color-brand);
    }
  }

  &__details {
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 16px;

    @include small-screen {
      grid-template-columns: 1fr;
    }
  }

  &__pity {
    color: var(--color-gray-500);
    font-size: 13px;
  }

  &__purchase {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__info,
  &__purchase {
    padding: 20px;
    border: 1px solid var(--color-gray-200);
    border-radius: var(--radius-xl);
    background: var(--color-white);
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__info-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;

    h2 {
      font-size: 20px;
      font-weight: var(--font-weight-bold);
    }
  }

  &__rates-title {
    color: var(--color-gray-500);
    font-size: 11px;
    font-weight: var(--font-weight-semibold);
    text-transform: uppercase;
  }

  &__rates {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0;
    list-style: none;

    li {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: var(--radius-pill);
      background: var(--rarity-badge-bg);
      color: var(--rarity-badge-text);
      font-size: 12px;
      font-weight: var(--font-weight-medium);
      white-space: nowrap;
    }

    strong {
      font-weight: var(--font-weight-bold);
    }
  }
}
</style>
