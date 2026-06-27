import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Product {
  id: number
  name: string
  price: number
}

export interface CartItem extends Product {
  quantity: number
}

export const useCartStore = defineStore('cart', () => {
  // State
  const products = ref<Product[]>([
    { id: 101, name: 'Wireless Mouse', price: 25 },
    { id: 102, name: 'Mechanical Keyboard', price: 75 },
    { id: 103, name: 'Gaming Monitor', price: 200 }
  ])
  
  const cart = ref<CartItem[]>([])

  // Getters
  const totalItems = computed<number>(() => cart.value.reduce((total, item) => total + item.quantity, 0))
  const totalPrice = computed<number>(() => cart.value.reduce((total, item) => total + (item.price * item.quantity), 0))

  // Actions
  function addToCart(product: Product): void {
    const existingItem = cart.value.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      cart.value.push({ ...product, quantity: 1 })
    }
  }

  function removeFromCart(productId: number): void {
    const existingItem = cart.value.find(item => item.id === productId)
    if (existingItem) {
      if (existingItem.quantity > 1) {
        existingItem.quantity--
      } else {
        cart.value = cart.value.filter(item => item.id !== productId)
      }
    }
  }

  function clearCart(): void {
    cart.value = []
  }

  return { products, cart, totalItems, totalPrice, addToCart, removeFromCart, clearCart }
})