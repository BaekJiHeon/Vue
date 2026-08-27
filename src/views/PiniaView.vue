<script setup>
import { RouterLink } from 'vue-router'
import StoreCounter from '@/components/practices/library/StoreCounter.vue'
</script>

<template>
  <main class="pinia-page">
    <p class="eyebrow">Pinia</p>
    <h1>전역 상태 관리</h1>
    <p class="lead">Counter Store를 사용해 state, getter, action의 흐름을 확인합니다.</p>

    <StoreCounter />

    <section class="concept-grid">
      <article>
        <h2>state</h2>
        <p>공유할 원본 데이터</p>
      </article>
      <article>
        <h2>getter</h2>
        <p>state로 계산한 값</p>
      </article>
      <article>
        <h2>action</h2>
        <p>상태를 바꾸는 함수</p>
      </article>
    </section>

    <section class="auth-link">
      <h2>다음 예제: authStore</h2>
      <p>로그인 상태를 Store에 저장하는 예제도 이어서 볼 수 있습니다.</p>
      <RouterLink to="/login">로그인 예제 열기 →</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.pinia-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 28px 24px;
}

.eyebrow {
  margin: 0 0 6px;
  color: #4f46e5;
  font-weight: 700;
}

h1 {
  margin: 0 0 8px;
}

.lead {
  margin-bottom: 20px;
  color: #475569;
}

.concept-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 18px;
}

.concept-grid article,
.auth-link {
  padding: 17px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #f8fafc;
}

.concept-grid h2,
.auth-link h2 {
  margin: 0 0 6px;
  font-size: 1.05rem;
}

.concept-grid p,
.auth-link p {
  margin: 0;
  color: #475569;
}

.auth-link {
  margin-top: 18px;
  border-color: #bbf7d0;
  background: #f0fdf4;
}

.auth-link a {
  display: inline-block;
  margin-top: 12px;
  color: #15803d;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 650px) {
  .concept-grid {
    grid-template-columns: 1fr;
  }
}
</style>
