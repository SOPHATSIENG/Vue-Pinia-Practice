<script setup lang="ts">
import { useThemeStore } from './stores/themeStore'
import ThemeComponent from './components/ThemeComponent.vue'
import CounterComponent from './components/CounterComponent.vue'
import UserComponent from './components/UserComponent.vue'
import TodoComponent from './components/TodoComponent.vue'
import CartComponent from './components/CartComponent.vue'

const themeStore = useThemeStore()
</script>

<template>
  <div
    :class="[
      'min-h-screen p-8 transition-colors duration-300',
      themeStore.darkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800',
    ]"
  >
    <!-- Exercise 5: Theme Store Header Header Wrapper -->
    <header
      :class="[
        'max-w-6xl mx-auto mb-8 p-6 rounded-2xl shadow-sm border transition-colors',
        themeStore.darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100',
      ]"
    >
      <h1
        :class="[
          'text-3xl font-extrabold tracking-tight mb-4',
          themeStore.darkMode ? 'text-white' : 'text-slate-900',
        ]"
      >
        Pinia Practice Sandbox Dashboard
      </h1>
    </header>

    <!-- Main Responsive Grid -->
    <main class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <CounterComponent />
      <UserComponent />
      <TodoComponent />
      <CartComponent />
      <ThemeComponent />
    </main>
  </div>
</template>
