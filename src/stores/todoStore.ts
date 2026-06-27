import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Todo {
  id: number
  title: string
  completed: boolean
}

export const useTodoStore = defineStore('todo', () => {
  // State
  const todos = ref<Todo[]>([
    { id: 1, title: 'Learn Pinia', completed: true },
    { id: 2, title: 'Build Vue App', completed: false }
  ])

  // Getters
  const totalTodos = computed<number>(() => todos.value.length)
  const completedTodos = computed<number>(() => todos.value.filter(t => t.completed).length)
  const pendingTodos = computed<number>(() => todos.value.filter(t => !t.completed).length)

  // Actions
  function addTodo(title: string): void {
    if (!title.trim()) return
    todos.value.push({
      id: Date.now(),
      title,
      completed: false
    })
  }

  function deleteTodo(id: number): void {
    todos.value = todos.value.filter(todo => todo.id !== id)
  }

  function toggleTodo(id: number): void {
    const todo = todos.value.find(todo => todo.id === id)
    if (todo) todo.completed = !todo.completed
  }

  return { todos, totalTodos, completedTodos, pendingTodos, addTodo, deleteTodo, toggleTodo }
})