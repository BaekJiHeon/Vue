<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const name = ref('Vue 학습자')

function submitLogin() {
  authStore.login({ name: name.value.trim() || 'Vue 학습자', role: 'student' }, 'demo-jwt-token')
  const redirectPath = typeof route.query.redirect === 'string' ? route.query.redirect : '/account'
  router.replace(redirectPath)
}
</script>

<template>
  <main class="login-page">
    <section class="login-card">
      <p class="eyebrow">authStore · Login Flow</p>
      <h1>Pinia 로그인 데모</h1>
      <p>실제 백엔드 대신 학습용 토큰을 발급해 authStore와 Navigation Guard를 확인합니다.</p>
      <form @submit.prevent="submitLogin">
        <label for="user-name">사용자 이름</label>
        <input id="user-name" v-model="name" type="text" autocomplete="name" />
        <button type="submit">로그인</button>
      </form>
    </section>
  </main>
</template>

<style scoped>
.login-page {
  max-width: 560px;
  margin: 0 auto;
  padding: 50px 24px;
}

.login-card {
  padding: 26px;
  border: 1px solid #bfdbfe;
  border-radius: 14px;
  background: #eff6ff;
}

.eyebrow {
  margin: 0 0 6px;
  color: #1d4ed8;
  font-weight: 700;
}

h1 {
  margin: 0 0 8px;
}

form {
  display: grid;
  gap: 8px;
  margin-top: 20px;
}

input,
button {
  padding: 10px 12px;
  border-radius: 8px;
  font: inherit;
}

input {
  border: 1px solid #93c5fd;
}

button {
  margin-top: 6px;
  border: 0;
  background: #2563eb;
  color: white;
  font-weight: 700;
  cursor: pointer;
}
</style>
