export function useFavorites() {
  const ids = useState<number[]>('favorites', () => [])

  const isFavorite = (id: number) => ids.value.includes(id)

  const toggle = (id: number) => {
    ids.value = isFavorite(id)
      ? ids.value.filter(x => x !== id)
      : [...ids.value, id]
  }

  const count = computed(() => ids.value.length)

  return { ids, isFavorite, toggle, count }
}
