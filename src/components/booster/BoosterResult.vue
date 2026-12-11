<template>
  <!-- showModal() handles the backdrop, Escape, the focus trap and initial focus (close button) -->
  <dialog
    ref="dialog"
    class="booster-result"
    aria-labelledby="booster-result-title"
    @close="emit('close')"
  >
    <header class="booster-result__head">
      <div>
        <h2 id="booster-result-title">Cartes obtenues</h2>
        <p v-if="seed" class="booster-result__seed">Tirage n° {{ seed }}</p>
      </div>
      <button type="button" class="booster-result__close" aria-label="Fermer" @click="close">
        ×
      </button>
    </header>
    <ul class="booster-result__cards">
      <li v-for="(card, index) in cards" :key="index">
        <TcgCard
          :rarity="card.rarity"
          :illustration="card.illustration"
          :name="card.name"
          :types="card.types"
          :description="card.description"
          :categories="card.categories"
          :id="card.id"
          :created-at="card.createdAt"
        />
      </li>
    </ul>
    <footer class="booster-result__actions">
      <BaseButton
        label="Voir ma collection"
        variant="secondary"
        :to="{ name: 'collection_list' }"
      />
      <BaseButton label="Continuer" @click="close" />
    </footer>
  </dialog>
</template>

<script setup lang="ts">
import { useTemplateRef, watch } from 'vue'
import TcgCard from '@/components/card/TcgCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import type { Card } from '@/types/card'

// ponytail: plain list; the card-by-card reveal animation is SCRUM-39
const props = defineProps<{
  /** Cards of the opened booster; the dialog opens when it is set */
  cards: Card[] | null
  /** Id of the draw, shown so a player can report it */
  seed?: string
}>()

const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef('dialog')

watch(
  () => props.cards,
  (cards) => {
    if (cards && dialog.value && !dialog.value.open) dialog.value.showModal()
  },
)

function close() {
  dialog.value?.close()
}
</script>

<style scoped lang="scss">
.booster-result {
  width: min(960px, calc(100% - 32px));
  padding: 24px;
  border: 0;
  border-radius: var(--radius-xl);
  background: var(--color-white);
  box-shadow: 0 8px 24px -4px rgb(17 24 39 / 24%);

  &::backdrop {
    background: rgb(17 24 39 / 60%);
  }

  h2 {
    margin: 0;
    font-size: 20px;
    font-weight: var(--font-weight-bold);
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  &__seed {
    margin: 4px 0 0;
    color: var(--color-gray-500);
    font-size: 12px;
  }

  &__close {
    padding: 0 8px;
    border: 0;
    background: none;
    font-size: 24px;
    line-height: 1;
    cursor: pointer;
  }

  &__cards {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 16px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
  }
}
</style>
