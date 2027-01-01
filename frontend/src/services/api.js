import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
})

const TOKEN_KEY = 'token'

export const isLoggedIn = () => sessionStorage.getItem(TOKEN_KEY) !== null

// Uz svaki zahtjev šalje token, ako postoji
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Kad backend odbije token (npr. istekao je), vraća korisnika na prijavu
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    if (isLoggedIn() && (status === 401 || status === 403)) {
      authService.logout()
      window.location.reload()
    }
    return Promise.reject(error)
  }
)

export const authService = {
  login: async (username, password) => {
    const res = await api.post('/auth/login', { username, password })
    sessionStorage.setItem(TOKEN_KEY, res.data.token)
  },
  logout: () => sessionStorage.removeItem(TOKEN_KEY),
}

export const sectorService = {
  getAll: () => api.get('/sectors'),
  create: (data) => api.post('/sectors', data),
}

export const employeeService = {
  getAll: () => api.get('/employees'),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
}

export const attendanceService = {
  getForEmployee: (employeeId, year) =>
    api.get(`/attendance/employee/${employeeId}?year=${year}`),
  update: (recordId, data) =>
    api.put(`/attendance/${recordId}`, data),
  getAggregation: (employeeId, year, month) =>
    api.get(`/attendance/employee/${employeeId}/aggregation?year=${year}&month=${month}`),
}

export default api