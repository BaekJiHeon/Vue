import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

function readUserInfo() {
  try {
    return JSON.parse(localStorage.getItem('userInfo') || 'null')
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('accessToken') || null)
  const user = ref(readUserInfo())

  const isLoggedIn = computed(() => Boolean(token.value))
  const username = computed(() => user.value?.name || '게스트')

  function login(userData, authToken) {
    user.value = userData
    token.value = authToken
    localStorage.setItem('accessToken', authToken)
    localStorage.setItem('userInfo', JSON.stringify(userData))
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('accessToken')
    localStorage.removeItem('userInfo')
  }

  return { token, user, isLoggedIn, username, login, logout }
})
