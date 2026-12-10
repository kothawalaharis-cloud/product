<script setup lang="ts">
const model = defineModel<string>({ default: '' })
</script>

<template>
  <input
    v-model="model"
    type="search"
    class="search"
    placeholder="Search products by title…"
    aria-label="Search products by title"
  >
</template>
