<script setup lang="ts">
import { useUserStore } from '../stores/userStore'
import { useThemeStore } from '../stores/themeStore'

const userStore = useUserStore()
const themeStore = useThemeStore()
</script>

<template>
  <div 
    :class="[
      'p-6 rounded-2xl shadow-sm border transition-colors',
      themeStore.darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'
    ]"
  >
    <div class="flex items-center gap-2 mb-4">
      <span class="text-emerald-500"></span>
      <h2 :class="['text-lg font-bold', themeStore.darkMode ? 'text-white' : 'text-slate-800']">Exercise 2: User Store</h2>
    </div>

    <div :class="['p-4 rounded-xl space-y-1 mb-6 text-sm', themeStore.darkMode ? 'bg-slate-900' : 'bg-slate-50']">
      <p><span class="text-slate-400">Name:</span> <span class="font-medium">{{ userStore.name }}</span></p>
      <p><span class="text-slate-400">Age:</span> <span class="font-medium">{{ userStore.age }}</span></p>
      <p><span class="text-slate-400">Email:</span> <span class="font-medium">{{ userStore.email }}</span></p>
    </div>

    <form @submit.prevent :class="['space-y-3 border-t pt-4', themeStore.darkMode ? 'border-slate-700' : 'border-slate-50']">
      <h3 class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Update User Info</h3>
      <div>
        <label class="block text-xs font-medium text-slate-400 mb-1">Name</label>
        <input 
          :value="userStore.name"
          @input="userStore.updateName(($event.target as HTMLInputElement).value)"
          type="text" 
          :class="['w-full text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 border transition', themeStore.darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 focus:border-indigo-500' : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-indigo-500']" 
        />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-400 mb-1">Age</label>
        <input 
          :value="userStore.age"
          @input="userStore.updateAge(Number(($event.target as HTMLInputElement).value))"
          type="number" 
          :class="['w-full text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 border transition', themeStore.darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 focus:border-indigo-500' : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-indigo-500']" 
        />
      </div>
      <div>
        <label class="block text-xs font-medium text-slate-400 mb-1">Email</label>
        <input 
          :value="userStore.email"
          @input="userStore.updateEmail(($event.target as HTMLInputElement).value)"
          type="email" 
          :class="['w-full text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 border transition', themeStore.darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 focus:border-indigo-500' : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-indigo-500']" 
        />
      </div>
    </form>
  </div>
</template>