import axios from 'axios'

const API_URL = 'http://localhost:8080/api/auth/'

// 创建axios实例
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器 - 添加token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器 - 处理token过期
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // token过期或无效，清除本地存储并跳转到登录页
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

class AuthService {
  login(username, password) {
    return api.post('signin', {
      username,
      password
    })
  }

  register(username, email, password, firstName, lastName, roles = ['user']) {
    return api.post('signup', {
      username,
      email,
      password,
      firstName,
      lastName,
      role: roles
    })
  }

  getCurrentUser() {
    return api.get('me')
  }

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
}

export default new AuthService()