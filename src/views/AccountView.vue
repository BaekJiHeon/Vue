<script setup>
import { storeToRefs } from 'pinia'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()
const { user, username, token } = storeToRefs(authStore)

function logout() {
  authStore.logout()
  router.replace('/login')
}
</script>

<template>
  <main class="account-page">
    <section class="account-card">
      <p class="eyebrow">Protected View · requiresAuth</p>
      <h1>{{ username }}님, 환영합니다.</h1>
      <p>Navigation Guard가 authStore의 로그인 상태를 확인한 뒤 진입한 화면입니다.</p>
      <dl>
        <div>
          <dt>사용자</dt>
          <dd>{{ user?.name }}</dd>
        </div>
        <div>
          <dt>권한</dt>
          <dd>{{ user?.role }}</dd>
        </div>
        <div>
          <dt>토큰</dt>
          <dd>{{ token }}</dd>
        </div>
      </dl>
      <div class="actions">
        <button type="button" @click="logout">로그아웃</button>
        <RouterLink to="/pinia">Pinia 실습으로 이동</RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.account-page {
  max-width: 720px;
  margin: 0 auto;
  padding: 40px 24px;
}

.account-card {
  padding: 26px;
  border: 1px solid #bbf7d0;
  border-radius: 14px;
  background: #f0fdf4;
}

.eyebrow {
  margin: 0 0 6px;
  color: #15803d;
  font-weight: 700;
}

h1 {
  margin: 0 0 8px;
}

dl {
  margin: 22px 0;
}

dl div {
  display: flex;
  gap: 16px;
  padding: 10px 0;
  border-bottom: 1px solid #dcfce7;
}

dt {
  width: 70px;
  color: #64748b;
}

dd {
  margin: 0;
  word-break: break-all;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

button,
.actions a {
  padding: 9px 13px;
  border-radius: 8px;
  font-weight: 700;
  text-decoration: none;
}

button {
  border: 0;
  background: #dc2626;
  color: white;
  cursor: pointer;
}

.actions a {
  border: 1px solid #16a34a;
  color: #15803d;
}
</style>
