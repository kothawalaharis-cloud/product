<script setup lang="ts">
const props = defineProps<{ productId: number }>()

const { isFavorite, toggle } = useFavorites()
const active = computed(() => isFavorite(props.productId))
</script>

<template>
  <button
    type="button"
    class="fav-btn"
    :class="{ active }"
    :aria-pressed="active"
    :aria-label="active ? 'Remove from favorites' : 'Add to favorites'"
    @click="toggle(productId)"
  >
    {{ active ? '♥' : '♡' }}
  </button>
</template>
