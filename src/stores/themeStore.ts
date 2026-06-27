import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  // State
  const darkMode = ref<boolean>(false)

  // Actions
  function toggleTheme(): void {
    darkMode.value = !darkMode.value
  }

  return { darkMode, toggleTheme }
})