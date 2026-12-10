<script setup lang="ts">
withDefaults(defineProps<{type: 'success' | 'error' | 'info' | 'warning', message: string}>(), {
  type: 'info',
  message: '',
})
</script>
<template>
    <div :class="['status-message', type]">
        <p>{{ message }}</p>
</template>