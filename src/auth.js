import { ref } from 'vue'

export const isAuthenticated = ref(false)

export const authenticate = (username, password) => {
  isAuthenticated.value = username === 'admin' && password === 'library123'
  return isAuthenticated.value
}

export const logout = () => {
  isAuthenticated.value = false
}
