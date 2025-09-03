import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import Layout from '@/components/Layout.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import Dashboard from '@/views/Dashboard.vue'
import Profile from '@/views/Profile.vue'
import AdminPanel from '@/views/AdminPanel.vue'
import ModeratorPanel from '@/views/ModeratorPanel.vue'
import UserPanel from '@/views/UserPanel.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresGuest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { requiresGuest: true }
  },
  {
    path: '/',
    component: Layout,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: Dashboard
      },
      {
        path: '/profile',
        name: 'Profile',
        component: Profile
      },
      {
        path: '/admin',
        name: 'AdminPanel',
        component: AdminPanel,
        meta: { requiresRole: 'ROLE_ADMIN' }
      },
      {
        path: '/moderator',
        name: 'ModeratorPanel',
        component: ModeratorPanel,
        meta: { requiresRole: 'ROLE_MODERATOR' }
      },
      {
        path: '/user',
        name: 'UserPanel',
        component: UserPanel,
        meta: { requiresRole: 'ROLE_USER' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // 如果需要认证但用户未登录
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    next('/login')
    return
  }

  // 如果需要游客状态但用户已登录
  if (to.meta.requiresGuest && authStore.isLoggedIn) {
    next('/')
    return
  }

  // 检查角色权限
  if (to.meta.requiresRole && !authStore.hasRole(to.meta.requiresRole)) {
    // 如果没有权限，重定向到首页
    next('/')
    return
  }

  next()
})

export default router