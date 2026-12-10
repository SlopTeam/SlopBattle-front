<template>
  <button
    type="button"
    class="carousel-arrow"
    :aria-label="direction === 'prev' ? 'Booster précédent' : 'Booster suivant'"
  >
    <img
      class="carousel-arrow__icon"
      :class="`carousel-arrow__icon--${direction}`"
      :src="chevronIcon"
      alt=""
      width="16"
      height="16"
    />
  </button>
</template>

<script setup lang="ts">
import chevronIcon from '@/assets/icons/chevron-down.svg'

defineProps<{ direction: 'prev' | 'next' }>()
</script>

<style scoped lang="scss">
.carousel-arrow {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid var(--color-gray-200);
  border-radius: var(--radius-pill);
  background: var(--color-white);
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--color-gray-50);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &__icon {
    &--prev {
      transform: rotate(90deg);
    }

    &--next {
      transform: rotate(-90deg);
    }
  }
}
</style>
