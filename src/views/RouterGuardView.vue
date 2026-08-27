<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <main class="guard-page">
    <p class="eyebrow">Navigation Guard</p>
    <h1>이동 전후 확인</h1>
    <p>
      현재 경로는 <code>{{ route.path }}</code
      >입니다. 다른 화면으로 이동하면 전역 가드가 이동 전과 후에 각각 실행됩니다.
    </p>
    <div class="flow"><span>이동 요청</span><b>→</b><span>beforeEach</span><b>→</b><span>화면 표시</span><b>→</b><span>afterEach</span></div>
    <p class="hint">개발자 도구 Console에서 로그를 확인할 수 있습니다.</p>
    <RouterLink to="/router-playground">← Router Playground</RouterLink>
  </main>
</template>

<style scoped>
.guard-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 32px 24px;
}

.eyebrow {
  color: #0f766e;
  font-weight: 700;
}

code {
  padding: 2px 5px;
  border-radius: 4px;
  background: #e2e8f0;
}

.flow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: 24px 0;
}

.flow span {
  padding: 12px;
  border-radius: 8px;
  background: #dcfce7;
  color: #166534;
  font-weight: 700;
}

.flow b {
  color: #16a34a;
}

.hint {
  padding: 14px;
  border-radius: 8px;
  background: #eff6ff;
}

a {
  color: #2563eb;
  font-weight: 700;
  text-decoration: none;
}
</style>
