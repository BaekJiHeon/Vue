<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="about-page">
    <p class="eyebrow">WeatherAboutView</p>
    <h1>Weather Router 소개</h1>
    <p>이 화면은 라우트로 분리된 View입니다. 대시보드와 날씨 상세 화면은 서로 다른 View로 lazy loading 되고, <code>RouterLink</code>로 새로고침 없이 이동합니다.</p>
    <div class="concepts">
      <article><strong>View</strong><span>경로에 연결되는 큰 화면</span></article>
      <article><strong>Component</strong><span>여러 화면에서 재사용하는 작은 UI</span></article>
      <article><strong>Router</strong><span>URL과 View를 연결하는 관리자</span></article>
    </div>
    <RouterLink class="back-link" to="/weather-router">← Weather 대시보드</RouterLink>
  </main>
</template>

<style scoped>
.about-page {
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

.concepts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin: 24px 0;
}

.concepts article {
  padding: 16px;
  border-radius: 10px;
  background: #f0fdf4;
}

.concepts strong,
.concepts span {
  display: block;
}

.concepts span {
  margin-top: 6px;
  color: #475569;
  font-size: 0.9rem;
}

.back-link {
  color: #2563eb;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 650px) {
  .concepts {
    grid-template-columns: 1fr;
  }
}
</style>
