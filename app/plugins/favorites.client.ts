const STORAGE_KEY = 'favorites'

export default defineNuxtPlugin(() => {
  const { ids } = useFavorites()

  onNuxtReady(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
      if (Array.isArray(saved)) {
        ids.value = saved.filter((x): x is number => typeof x === 'number')
      }
    }
    catch {
      // corrupted value: start with an empty list
    }

    watch(ids, value => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)))
  })
})
