<template>
  <div class="booster-pack" :class="`booster-pack--${size}`">
    <span class="booster-pack__brand">Slop Battle</span>
    <img class="booster-pack__image" :src="image" alt="" />
    <strong class="booster-pack__name">{{ name }}</strong>
    <span class="booster-pack__info">{{ info }}</span>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    name: string
    /** Line under the name, e.g. « 5 cartes · Feu » */
    info: string
    image: string
    /** lg = the selected booster of the carousel, sm = its neighbors */
    size?: 'lg' | 'sm'
  }>(),
  { size: 'sm' },
)
</script>

<style scoped lang="scss">
.booster-pack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  border-radius: var(--radius-lg);
  background: linear-gradient(180deg, var(--color-gray-200), var(--color-gray-400));
  color: var(--color-white);
  text-align: center;

  &__brand {
    font-weight: var(--font-weight-bold);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    opacity: 0.8;
  }

  &__image {
    width: 100%;
    object-fit: cover;
    border-radius: var(--radius-sm);
    background: var(--color-gray-100);
  }

  &__name {
    font-weight: var(--font-weight-bold);
  }

  &__info {
    opacity: 0.85;
  }

  &--lg {
    width: 200px;
    padding: 16px;

    .booster-pack__brand {
      font-size: 10px;
    }

    .booster-pack__image {
      height: 140px;
    }

    .booster-pack__name {
      font-size: 20px;
    }

    .booster-pack__info {
      font-size: 12px;
    }
  }

  &--sm {
    width: 140px;
    padding: 12px;

    .booster-pack__brand {
      font-size: 8px;
    }

    .booster-pack__image {
      height: 90px;
    }

    .booster-pack__name {
      font-size: 13px;
    }

    .booster-pack__info {
      font-size: 10px;
    }
  }
}
</style>
