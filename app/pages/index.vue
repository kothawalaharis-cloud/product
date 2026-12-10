<script setup lang="ts">
import type { ProductsResponse } from '~/types/product'

const config = useRuntimeConfig()

const { data, status, error, refresh } = useFetch<ProductsResponse>('/products', {
  baseURL: config.public.apiBase,
  query: { limit: 20 },
  lazy: true,
})

const products = computed(() => data.value?.products ?? [])

const search = ref('')
const filtered = computed(() => {
  const term = search.value.trim().toLowerCase()
  if (!term) return products.value
  return products.value.filter(p => p.title.toLowerCase().includes(term))
})

useSeoMeta({ title: 'Products | Product Explorer' })
</script>

<template>
  <h1>Products</h1>
  <SearchBar v-model="search" />

  <StatusMessage v-if="error" type="error">
    Couldn't load products. Please check your connection.
    <button type="button" class="btn" @click="refresh()">Retry</button>
  </StatusMessage>

  <StatusMessage v-else-if="status !== 'success'" type="loading">
    Loading products…
  </StatusMessage>

  <StatusMessage v-else-if="!filtered.length">
    <template v-if="search">No products match "{{ search }}".</template>
    <template v-else>No products available.</template>
  </StatusMessage>

  <div v-else class="grid">
    <ProductCard v-for="product in filtered" :key="product.id" :product="product" />
  </div>
</template>
