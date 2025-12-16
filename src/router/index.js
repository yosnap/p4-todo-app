import { createRouter, createWebHistory } from 'vue-router'
// Views will be imported here later

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../views/HomeView.vue'),
            meta: { requiresAuth: true }
        },
        {
            path: '/auth/login',
            name: 'login',
            component: () => import('../views/LoginView.vue')
        },
        {
            path: '/auth/register',
            name: 'register',
            component: () => import('../views/RegisterView.vue')
        }
    ]
})

import { useUserStore } from '../stores/user'

// Basic Auth Guard
router.beforeEach(async (to, from, next) => {
    const userStore = useUserStore()

    // Attempt to recover session if store is empty but client has token
    if (!userStore.user) {
        await userStore.fetchUser()
    }

    // Check requirements
    if (to.meta.requiresAuth && !userStore.user) {
        next('/auth/login')
    } else {
        next()
    }
})

export default router
