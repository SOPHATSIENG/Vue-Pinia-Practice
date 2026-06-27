import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  // State
  const name = ref<string>('Jane Doe')
  const age = ref<number>(28)
  const email = ref<string>('jane.doe@example.com')

  // Actions
  function updateName(newName: string): void {
    name.value = newName
  }

  type NumericInput = string | number
  function updateAge(newAge: NumericInput): void {
    age.value = typeof newAge === 'string' ? (parseInt(newAge, 10) || 0) : newAge
  }

  function updateEmail(newEmail: string): void {
    email.value = newEmail
  }

  return { name, age, email, updateName, updateAge, updateEmail }
})