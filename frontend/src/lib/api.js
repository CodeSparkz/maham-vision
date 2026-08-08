import axios from 'axios'

const api = axios.create({
  baseURL: '/api'
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mv_admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const submitQuote = (payload) => api.post('/quotes', payload)
export const fetchReviews = () => api.get('/reviews')
export const submitReview = (payload) => api.post('/reviews', payload)

export const adminLogin = (payload) => api.post('/auth/login', payload)
export const fetchAllQuotes = () => api.get('/quotes')
export const updateQuoteStatus = (id, status) => api.patch(`/quotes/${id}`, { status })
export const fetchAllReviews = () => api.get('/reviews/all')
export const moderateReview = (id, patch) => api.patch(`/reviews/${id}`, patch)
export const deleteReview = (id) => api.delete(`/reviews/${id}`)

export default api
