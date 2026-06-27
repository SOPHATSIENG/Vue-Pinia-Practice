<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../stores/todoStore'
import { useThemeStore } from '../stores/themeStore'

const todoStore = useTodoStore()
const themeStore = useThemeStore()
const newTodoTitle = ref('')

const handleAdd = () => {
  if (!newTodoTitle.value.trim()) return
  todoStore.addTodo(newTodoTitle.value)
  newTodoTitle.value = ''
}
</script>

<template>
  <div 
    :class="[
      'p-6 rounded-2xl shadow-sm border flex flex-col justify-between transition-colors',
      themeStore.darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'
    ]"
  >
    <div>
      <div class="flex items-center gap-2 mb-2">
        <span class="text-emerald-500"></span>
        <h2 :class="['text-lg font-bold', themeStore.darkMode ? 'text-white' : 'text-slate-800']">Exercise 3: Todo List</h2>
      </div>

      <div class="flex gap-4 text-xs font-medium text-slate-400 mb-4">
        <span>Total: <strong :class="themeStore.darkMode ? 'text-slate-200' : 'text-slate-700'">{{ todoStore.totalTodos }}</strong></span>
        <span>Completed: <strong class="text-emerald-500">{{ todoStore.completedTodos.length }}</strong></span>
        <span>Pending: <strong class="text-amber-500">{{ todoStore.pendingTodos.length }}</strong></span>
      </div>

      <form @submit.prevent="handleAdd" class="flex gap-2 mb-4">
        <input 
          v-model="newTodoTitle" 
          type="text" 
          placeholder="Add a new task..." 
          :class="['flex-1 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 border transition', themeStore.darkMode ? 'bg-slate-900 border-slate-700 text-slate-100 focus:border-emerald-500' : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-emerald-500']" 
        />
        <button type="submit" class="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm px-4 py-1.5 rounded-lg transition shadow-sm">Add</button>
      </form>

      <ul class="space-y-2">
        <li 
          v-for="todo in todoStore.todos" 
          :key="todo.id"
          :class="[
            'flex items-center justify-between px-3 py-2 rounded-xl text-sm border transition-all',
            themeStore.darkMode ? 'bg-slate-900/50 border-slate-700' : 'bg-slate-50 border-slate-100',
            todo.completed ? 'opacity-50' : ''
          ]"
        >
          <div 
            @click="todoStore.toggleTodo(todo.id)" 
            :class="['flex items-center gap-2 cursor-pointer select-none', todo.completed ? 'line-through text-slate-400' : 'font-medium']"
          >
            <span>{{ todo.completed ? '✅' : '⬜' }}</span>
            {{ todo.title }}
          </div>
          <button @click="todoStore.deleteTodo(todo.id)" class="text-slate-400 hover:text-rose-500 transition text-xs">❌</button>
        </li>
      </ul>
    </div>
  </div>
</template>