import axios from 'axios'

const API_URL = 'http://localhost:8080/api/test/'

// 创建axios实例
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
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

class TestService {
  getPublicContent() {
    return api.get('all')
  }

  getUserBoard() {
    return api.get('user')
  }

  getModeratorBoard() {
    return api.get('mod')
  }

  getAdminBoard() {
    return api.get('admin')
  }
}

export default new TestService()