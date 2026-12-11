<template>
  <CardBrowser
    v-model:filters="filters"
    v-model:sort="sort"
    v-model:page="page"
    v-model:page-size="pageSize"
    title="Ma collection"
    subtitle="Gérez votre collection, filtrez et exportez vos cartes."
    :cards="pageCards"
    :total="filtered.length"
    :page-count="pageCount"
    :group-filter="setFilter"
    :type-options="toOptions(types)"
    :pending="loading"
    :error="error"
  >
    <template v-if="!owned.length" #empty>
      Vous n'avez encore aucune carte.
      <router-link class="collection__shop" :to="{ name: 'booster_list' }">
        Ouvrir un booster
      </router-link>
    </template>
  </CardBrowser>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { toCard } from '@/api/adapters'
import { getMyCollection } from '@/api/collection'
import { getRarities } from '@/api/rarities'
import CardBrowser, { type GroupFilter } from '@/components/collection/CardBrowser.vue'
import type { SelectOption } from '@/components/ui/FilterSelect.vue'
import { useApi } from '@/composables/useApi'
import { useCardFilters } from '@/composables/useCardFilters'
import type { Card } from '@/types/card'

async function loadCollection(): Promise<Card[]> {
  try {
    const [entries, rarities] = await Promise.all([
      getMyCollection(),
      // Without rarities the cards still show, in the plainest style
      getRarities().catch(() => []),
    ])
    return entries.map(({ card, quantity }) => ({ ...toCard(card, rarities), quantity }))
  } catch {
    throw new Error('Une erreur est survenue, réessayez.')
  }
}

const { data, error, loading } = useApi(loadCollection)
const owned = computed(() => data.value ?? [])

const pageSize = ref(12)
const { filters, sort, page, sets, types, filtered, pageCards, pageCount } = useCardFilters(
  owned,
  pageSize,
)

function toOptions(values: string[]): SelectOption[] {
  return values.map((value) => ({ value, label: value }))
}

const setFilter = computed<GroupFilter>(() => ({
  label: 'Édition',
  placeholder: 'Choisir une édition',
  allLabel: 'Toutes les éditions',
  // TODO(back): cards have no set yet (B8), so this list stays empty
  options: toOptions(sets.value.filter(Boolean)),
}))
</script>

<style scoped lang="scss">
.collection {
  &__shop {
    margin-left: 4px;
    border-radius: var(--radius-sm);
    color: inherit;
    font-weight: var(--font-weight-semibold);

    &:focus-visible {
      @include focus-ring;
    }
  }
}
</style>
