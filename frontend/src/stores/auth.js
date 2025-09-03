import { defineStore } from 'pinia'
import AuthService from '@/api/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null,
    isLoggedIn: false,
    loading: false
  }),

  getters: {
    isAdmin: (state) => {
      return state.user?.roles?.includes('ROLE_ADMIN') || false
    },
    isModerator: (state) => {
      return state.user?.roles?.includes('ROLE_MODERATOR') || false
    },
    isUser: (state) => {
      return state.user?.roles?.includes('ROLE_USER') || false
    },
    hasRole: (state) => {
      return (role) => {
        return state.user?.roles?.includes(role) || false
      }
    }
  },

  actions: {
    async login(username, password) {
      this.loading = true
      try {
        const response = await AuthService.login(username, password)
        const { accessToken, id, username: userName, email, firstName, lastName, roles } = response.data

        this.token = accessToken
        this.user = {
          id,
          username: userName,
          email,
          firstName,
          lastName,
          roles
        }
        this.isLoggedIn = true

        // 保存到localStorage
        localStorage.setItem('token', accessToken)
        localStorage.setItem('user', JSON.stringify(this.user))

        return response.data
      } catch (error) {
        this.logout()
        throw error
      } finally {
        this.loading = false
      }
    },

    async register(userData) {
      this.loading = true
      try {
        const response = await AuthService.register(
          userData.username,
          userData.email,
          userData.password,
          userData.firstName,
          userData.lastName,
          userData.roles
        )
        return response.data
      } catch (error) {
        throw error
      } finally {
        this.loading = false
      }
    },

    async getCurrentUser() {
      try {
        const response = await AuthService.getCurrentUser()
        const { id, username, email, firstName, lastName, roles } = response.data

        this.user = {
          id,
          username,
          email,
          firstName,
          lastName,
          roles
        }
        this.isLoggedIn = true

        // 更新localStorage
        localStorage.setItem('user', JSON.stringify(this.user))

        return response.data
      } catch (error) {
        this.logout()
        throw error
      }
    },

    logout() {
      this.user = null
      this.token = null
      this.isLoggedIn = false

      AuthService.logout()
    },

    initializeAuth() {
      const token = localStorage.getItem('token')
      const user = localStorage.getItem('user')

      if (token && user) {
        this.token = token
        this.user = JSON.parse(user)
        this.isLoggedIn = true

        // 验证token是否仍然有效
        this.getCurrentUser().catch(() => {
          this.logout()
        })
      }
    }
  }
})