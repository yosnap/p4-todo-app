import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '../lib/supabase'

export const useTaskStore = defineStore('tasks', () => {
    const tasks = ref([])
    const isLoading = ref(false)
    const error = ref(null)

    async function fetchTasks() {
        isLoading.value = true
        error.value = null
        const { data, error: err } = await supabase
            .from('todos')
            .select('*')
            .order('inserted_at', { ascending: false })

        if (err) {
            error.value = err.message
        } else {
            tasks.value = data
        }
        isLoading.value = false
    }

    async function addTask(title) {
        if (!title) return
        // Optimistic Update can be added here, but for MVP we wait
        // We don't send user_id explicitly, we let Supabase default auth.uid() handle it
        // This prevents RLS violations if client state is slightly out of sync
        const { data, error: err } = await supabase
            .from('todos')
            .insert([{ title }])
            .select()
            .single()

        if (err) {
            error.value = err.message
        } else if (data) {
            tasks.value.unshift(data)
        }
    }

    async function updateTask(id, updates) {
        const { error: err } = await supabase
            .from('todos')
            .update(updates)
            .eq('id', id)

        if (err) {
            error.value = err.message
        } else {
            // Update local state
            const taskIndex = tasks.value.findIndex(t => t.id === id)
            if (taskIndex !== -1) {
                tasks.value[taskIndex] = { ...tasks.value[taskIndex], ...updates }
            }
        }
    }

    async function deleteTask(id) {
        const { error: err } = await supabase
            .from('todos')
            .delete()
            .eq('id', id)

        if (err) {
            error.value = err.message
        } else {
            tasks.value = tasks.value.filter(t => t.id !== id)
        }
    }

    return { tasks, isLoading, error, fetchTasks, addTask, updateTask, deleteTask }
})
