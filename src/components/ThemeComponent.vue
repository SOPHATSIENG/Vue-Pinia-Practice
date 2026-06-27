<template>
  <div
    :class="[
      'p-6 rounded-2xl shadow-sm border flex flex-col justify-between transition-colors',
      store.darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100',
    ]"
  >
    <div>
      <div class="flex items-center gap-2 mb-2">
        <span class="text-emerald-500"></span>
        <h2 :class="['text-lg font-bold', store.darkMode ? 'text-white' : 'text-slate-800']">
          Exercise 5: Theme Store
        </h2>
      </div>

      <div class="mt-4 p-4 rounded-xl" :class="store.darkMode ? 'bg-slate-900/40' : 'bg-slate-50'">
        <p class="text-sm text-slate-400">Current Active Mode:</p>
        <p class="mt-1 text-sm font-medium">
          <span
            :class="[
              'inline-flex items-center rounded-lg px-3 py-1',
              store.darkMode ? 'bg-amber-400/15 text-amber-300' : 'bg-amber-500/15 text-amber-700',
            ]"
          >
            {{ store.darkMode ? '🌙 Dark Mode' : '☀️ Light Mode' }}
          </span>
        </p>
      </div>
    </div>

    <button
      @click="store.toggleTheme"
      :class="[
        'mt-6 text-sm font-medium px-4 py-2 rounded-xl transition-all shadow-sm',
        store.darkMode
          ? 'bg-amber-400 hover:bg-amber-300 text-slate-900'
          : 'bg-slate-900 hover:bg-slate-800 text-white',
      ]"
    >
      Switch to {{ store.darkMode ? 'Light' : 'Dark' }} Mode
    </button>
  </div>
</template>

<script setup lang="ts">
import { useThemeStore } from '../stores/themeStore'
const store = useThemeStore()
</script>
