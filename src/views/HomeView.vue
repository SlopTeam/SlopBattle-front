<template>
  <section class="home">
    <h1>Home</h1>
    <BaseButton :to="{ name: 'booster_list' }" label="Ouvrir un booster" />
  </section>
</template>

<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<style scoped lang="scss">
.home {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  padding: 32px;

  h1 {
    margin: 0;
  }
}
</style>
