<script setup lang="ts">
import type { Product } from '~/types/product'

const route = useRoute()
const config = useRuntimeConfig()

const { data: product, status, error, refresh } = useFetch<Product>(
  () => `/products/${route.params.id}`,
  { baseURL: config.public.apiBase, lazy: true },
)

const notFound = computed(() => error.value?.statusCode === 404)

useSeoMeta({
  title: () => product.value ? `${product.value.title} | Product Explorer` : 'Product | Product Explorer',
  description: () => product.value?.description,
})
</script>

<template>
  <NuxtLink to="/" class="back-link">← Back to products</NuxtLink>

  <StatusMessage v-if="notFound" type="error">
    Product not found.
  </StatusMessage>

  <StatusMessage v-else-if="error" type="error">
    Couldn't load this product.
    <button type="button" class="btn" @click="refresh()">Retry</button>
  </StatusMessage>

  <StatusMessage v-else-if="status !== 'success' || !product" type="loading">
    Loading product…
  </StatusMessage>

  <article v-else class="details">
    <img :src="product.thumbnail" :alt="product.title" class="details-img">
    <div class="details-info">
      <h1>{{ product.title }}</h1>
      <p class="details-desc">{{ product.description }}</p>
      <p class="price price-lg">${{ product.price.toFixed(2) }}</p>
      <p class="rating">★ {{ product.rating.toFixed(1) }} / 5</p>
      <div class="details-actions">
        <FavoriteButton :product-id="product.id" />
        <span>Add to favorites</span>
      </div>
    </div>
  </article>
</template>
