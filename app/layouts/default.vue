<script setup lang="ts">
const { count } = useFavorites()
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <NuxtLink to="/" class="logo">Product Explorer</NuxtLink>
      <span class="fav-count" :aria-label="`${count} favorites`">♥ {{ count }}</span>
    </div>
  </header>
  <main class="container">
    <slot />
  </main>
</template>
