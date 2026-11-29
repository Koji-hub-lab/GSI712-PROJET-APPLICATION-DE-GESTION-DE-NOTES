import axios from 'axios'

// Le backend Spring Boot autorise déjà toutes les origines (CorsConfig).
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080' })

export const clearSession = () => ['estlc_token', 'estlc_role', 'estlc_user'].forEach((k) => localStorage.removeItem(k))

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('estlc_token')
  if (token && !config.url.startsWith('/auth/')) config.headers.Authorization = `Bearer ${token}`
  return config
})
api.interceptors.response.use((r) => r, (err) => {
  if (err.response?.status === 401 && !err.config.url.includes('/auth/')) { clearSession(); window.location.href = '/' }
  return Promise.reject(err)
})

export const roleGroup = (r) => (r === 'STUDENT' ? 'student' : r === 'TEACHER' ? 'teacher' : 'admin')
export const homeFor = (r) => '/' + roleGroup(r)
export const logout = () => clearSession()
export const getUser = () => { try { return JSON.parse(localStorage.getItem('estlc_user')) } catch { return null } }
// Le backend enveloppe presque tout dans { success, data, error }.
export const unwrap = (res) => res.data?.data ?? res.data
export const asList = (v) => (Array.isArray(v) ? v : [])

// POST /auth/login -> { success, data: { token, user: { id, name, email, role, studentId?, teacherId? } } }
export async function login(email, password) {
  const { data } = await api.post('/auth/login', { email, password })
  const { token, user } = data.data || {}
  if (!token || !user) throw new Error('Réponse inattendue du serveur : ' + JSON.stringify(data).slice(0, 160))
  localStorage.setItem('estlc_token', token)
  localStorage.setItem('estlc_role', user.role)
  localStorage.setItem('estlc_user', JSON.stringify(user))
  return { token, role: user.role, user }
}

// Le backend n’accepte que les lettres A, B, C, D, F pour la mention.
export const letterOf = (n) => (n >= 16 ? 'A' : n >= 14 ? 'B' : n >= 12 ? 'C' : n >= 10 ? 'D' : 'F')
const LABEL = { A: 'Très bien', B: 'Bien', C: 'Assez bien', D: 'Passable', F: 'Insuffisant' }
export const gradeText = (g) => (g ? (LABEL[g] ? `${g} – ${LABEL[g]}` : g) : '—')

export default api
