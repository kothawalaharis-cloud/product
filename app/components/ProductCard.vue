<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{ product: Product }>()
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/products/${product.id}`" class="card-link">
      <img :src="product.thumbnail" :alt="product.title" loading="lazy" class="card-img">
      <h3 class="card-title">{{ product.title }}</h3>
    </NuxtLink>
    <div class="card-footer">
      <span class="price">${{ product.price.toFixed(2) }}</span>
      <FavoriteButton :product-id="product.id" />
    </div>
  </article>
</template>
