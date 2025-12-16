import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '../lib/supabase'

export const useUserStore = defineStore('user', () => {
    const user = ref(null)
    const isLoading = ref(false)
    const error = ref(null)

    async function fetchUser() {
        isLoading.value = true
        error.value = null
        const { data } = await supabase.auth.getUser()
        user.value = data?.user ?? null
        isLoading.value = false
    }

    async function signUp(email, password) {
        isLoading.value = true
        error.value = null
        const { data, error: err } = await supabase.auth.signUp({ email, password })
        if (err) error.value = err.message
        if (data.user) user.value = data.user
        isLoading.value = false
        return { data, error: err }
    }

    async function signIn(email, password) {
        isLoading.value = true
        error.value = null
        const { data, error: err } = await supabase.auth.signInWithPassword({ email, password })
        if (err) error.value = err.message
        if (data.user) user.value = data.user
        isLoading.value = false
        return { data, error: err }
    }

    async function signOut() {
        isLoading.value = true
        const { error: err } = await supabase.auth.signOut()
        if (!err) user.value = null
        isLoading.value = false
    }

    return { user, isLoading, error, fetchUser, signUp, signIn, signOut }
})
