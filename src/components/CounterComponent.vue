<script setup lang="ts">
import { useCounterStore } from '../stores/counterStore'
import { useThemeStore } from '../stores/themeStore'

const counter = useCounterStore()
const themeStore = useThemeStore()
</script>

<template>
  <div 
    :class="[
      'p-6 rounded-2xl shadow-sm border flex flex-col justify-between transition-colors',
      themeStore.darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'
    ]"
  >
    <div>
      <div class="flex items-center gap-2 mb-4">
        <span class="text-emerald-500"></span>
        <h2 :class="['text-lg font-bold', themeStore.darkMode ? 'text-white' : 'text-slate-800']">Exercise 1: Counter Store</h2>
      </div>
      
      <div class="space-y-1 my-6">
        <p class="text-sm text-slate-400">
          Current Count: 
          <span :class="['text-2xl font-bold block', themeStore.darkMode ? 'text-slate-100' : 'text-slate-900']">
            {{ counter.count }}
          </span>
        </p>
        <p class="text-sm text-slate-400">
          Double Count: 
          <span class="text-xl font-semibold text-indigo-500 block">
            {{ counter.doubleCount }}
          </span>
        </p>
      </div>
    </div>

    <div :class="['grid grid-cols-2 gap-2 pt-4 border-t', themeStore.darkMode ? 'border-slate-700' : 'border-slate-50']">
      <button 
        @click="counter.increment" 
        :class="['font-medium py-2 px-3 rounded-xl transition', themeStore.darkMode ? 'bg-slate-700 hover:bg-slate-600 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-700']"
      >
        Increment
      </button>
      <button 
        @click="counter.decrement" 
        :class="['font-medium py-2 px-3 rounded-xl transition', themeStore.darkMode ? 'bg-slate-700 hover:bg-slate-600 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-700']"
      >
        Decrement
      </button>
      <button 
        @click="counter.reset" 
        class="col-span-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 font-medium py-2 px-3 rounded-xl transition mt-1"
      >
        Reset
      </button>
    </div>
  </div>
</template>