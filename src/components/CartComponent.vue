<script setup lang="ts">
import { useCartStore } from '../stores/cartStore'
import { useThemeStore } from '../stores/themeStore'

const cartStore = useCartStore()
const themeStore = useThemeStore()
</script>

<template>
  <div 
    :class="[
      'p-6 rounded-2xl shadow-sm border md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6 transition-colors',
      themeStore.darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'
    ]"
  >
    <!-- Left Column: Catalog -->
    <div>
      <div class="flex items-center gap-2 mb-4">
        <span class="text-emerald-500"></span>
        <h2 :class="['text-lg font-bold', themeStore.darkMode ? 'text-white' : 'text-slate-800']">Exercise 4: Shopping Cart</h2>
      </div>
      
      <h3 class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Products Catalog</h3>
      <ul class="space-y-2">
        <li 
          v-for="product in cartStore.products" 
          :key="product.id" 
          :class="['flex items-center justify-between p-3 rounded-xl border', themeStore.darkMode ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-100']"
        >
          <span class="text-sm font-medium">
            {{ product.name }} — <strong :class="themeStore.darkMode ? 'text-indigo-400' : 'text-slate-900'">${{ product.price }}</strong>
          </span>
          <button @click="cartStore.addToCart(product)" class="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition shadow-sm">
            Add to Cart
          </button>
        </li>
      </ul>
    </div>

    <!-- Right Column: Cart Checkout Area -->
    <div :class="['border-t md:border-t-0 md:border-l pt-6 md:pt-0 md:pl-6 flex flex-col justify-between', themeStore.darkMode ? 'border-slate-700' : 'border-slate-100']">
      <div>
        <h3 class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Your Shopping Cart</h3>
        
        <!-- Empty Cart -->
        <div 
          v-if="cartStore.cart.length === 0" 
          :class="['flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl text-center', themeStore.darkMode ? 'border-slate-700 bg-slate-900/30' : 'border-slate-200 bg-slate-200/20']"
        >
          <span class="text-2xl mb-1">🛒</span>
          <p class="text-sm text-slate-400 font-medium">Your cart is empty.</p>
        </div>

        <!-- Items Active list -->
        <ul v-else class="space-y-2 max-h-48 overflow-y-auto pr-1">
          <li 
            v-for="item in cartStore.cart" 
            :key="item.id" 
            :class="['flex items-center justify-between text-sm px-3 py-2 rounded-lg', themeStore.darkMode ? 'bg-slate-900' : 'bg-slate-50']"
          >
            <span class="font-medium">{{ item.name }} <span class="text-slate-400 text-xs">x{{ item.quantity }}</span></span>
            <div class="flex items-center gap-3">
              <span class="font-semibold">${{ item.price * item.quantity }}</span>
              <button @click="cartStore.removeFromCart(item.id)" class="text-xs text-rose-500 hover:underline">Remove</button>
            </div>
          </li>
        </ul>
      </div>

      <!-- Footer Cart Actions Info Summary -->
      <div v-if="cartStore.cart.length > 0" :class="['border-t pt-4 mt-4 flex items-center justify-between', themeStore.darkMode ? 'border-slate-700' : 'border-slate-100']">
        <div>
          <p class="text-xs text-slate-400 font-medium">Total Items: <span class="font-bold text-indigo-400">{{ cartStore.totalItems }}</span></p>
          <p class="text-xl font-bold">${{ cartStore.totalPrice }}</p>
        </div>
        <button @click="cartStore.clearCart" class="text-xs font-medium text-slate-400 hover:text-rose-500 transition">
          Clear All Items
        </button>
      </div>
    </div>
  </div>
</template>