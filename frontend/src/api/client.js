import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'

export const TOKEN_KEY = 'smartlib_token'

const client = axios.create({ baseURL, timeout: 30000 })

client.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

client.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const data = error.response?.data
    const message = data?.message || error.message || 'Something went wrong'
    if (error.response?.status === 401 && !window.location.pathname.startsWith('/login')) {
      localStorage.removeItem(TOKEN_KEY)
      window.location.assign('/login')
    }
    const err = new Error(message)
    err.status = error.response?.status
    err.errors = data?.errors
    return Promise.reject(err)
  },
)

export const api = {
  get: (url, config) => client.get(url, config),
  post: (url, body, config) => client.post(url, body, config),
  put: (url, body, config) => client.put(url, body, config),
  delete: (url, config) => client.delete(url, config),
}

export default client
