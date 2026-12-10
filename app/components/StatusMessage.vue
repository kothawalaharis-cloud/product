<script setup lang="ts">
withDefaults(defineProps<{ type?: 'loading' | 'error' | 'empty' }>(), { type: 'empty' })
</script>

<template>
  <div class="status" :class="`status-${type}`" :role="type === 'error' ? 'alert' : 'status'">
    <span v-if="type === 'loading'" class="spinner" aria-hidden="true" />
    <slot />
  </div>
</template>
