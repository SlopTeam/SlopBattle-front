<template>
  <div class="booster-purchase">
    <div class="booster-purchase__price">
      <span class="booster-purchase__label">Prix</span>
      <p class="booster-purchase__amount">
        <strong>{{ formatPrice(price) }}</strong>
        <span>/ booster</span>
      </p>
    </div>
    <BaseButton label="Acheter le booster" :disabled="disabled" @click="emit('buy')" />
    <p v-if="disabled" class="booster-purchase__note">L'achat sera bientôt disponible.</p>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps<{
  /** In SlopCOIN */
  price: number
  disabled?: boolean
}>()

const emit = defineEmits<{ buy: [] }>()

const numberFormat = new Intl.NumberFormat('fr-FR')
function formatPrice(price: number): string {
  return `${numberFormat.format(price)} SlopCOIN`
}
</script>

<style scoped lang="scss">
.booster-purchase {
  display: flex;
  flex-direction: column;
  gap: 12px;

  p {
    margin: 0;
  }

  &__label {
    color: var(--color-gray-500);
    font-size: 12px;
  }

  &__amount {
    display: flex;
    align-items: baseline;
    gap: 6px;

    strong {
      font-size: 24px;
      font-weight: var(--font-weight-bold);
    }

    span {
      color: var(--color-gray-500);
      font-size: 12px;
    }
  }

  &__note {
    color: var(--color-gray-500);
    font-size: 12px;
    text-align: center;
  }
}
</style>
