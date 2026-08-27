<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <main class="not-found-page">
    <p class="code-title">404</p>
    <h1>페이지를 찾을 수 없습니다.</h1>
    <p>
      <code>{{ route.path }}</code
      >에 해당하는 라우트가 없습니다.
    </p>
    <RouterLink to="/weather-router">Weather Router로 돌아가기</RouterLink>
  </main>
</template>

<style scoped>
.not-found-page {
  max-width: 700px;
  margin: 0 auto;
  padding: 70px 24px;
  text-align: center;
}

.code-title {
  margin-bottom: 0;
  color: #2563eb;
  font-size: 5rem;
  font-weight: 800;
}

code {
  padding: 3px 6px;
  border-radius: 4px;
  background: #e2e8f0;
}

a {
  color: #2563eb;
  font-weight: 700;
  text-decoration: none;
}
</style>
