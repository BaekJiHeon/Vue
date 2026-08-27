<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const routeInfo = computed(() => ({
  path: route.path,
  name: route.name,
  params: route.params,
  query: route.query,
}))

function pushToWeather() {
  router.push({ path: '/weather-router', query: { search: '수원', page: '2' } })
}

function replaceToWeather() {
  router.replace('/weather-router')
}

function moveHistory(delta) {
  router.go(delta)
}
</script>

<template>
  <main class="playground-page">
    <p class="eyebrow">Router Playground</p>
    <h1>라우터 이동 확인</h1>
    <p>현재 주소와 이동 기록이 어떻게 바뀌는지 확인하는 화면입니다.</p>

    <section class="info-card">
      <h2>현재 주소</h2>
      <div class="info-grid">
        <div>
          <span>path</span><code>{{ routeInfo.path }}</code>
        </div>
        <div>
          <span>name</span><code>{{ routeInfo.name }}</code>
        </div>
        <div>
          <span>params</span><code>{{ JSON.stringify(routeInfo.params) }}</code>
        </div>
        <div>
          <span>query</span><code>{{ JSON.stringify(routeInfo.query) }}</code>
        </div>
      </div>
    </section>

    <section class="info-card">
      <h2>버튼으로 이동</h2>
      <div class="button-row">
        <button type="button" @click="pushToWeather">push (query 포함)</button>
        <button type="button" @click="replaceToWeather">replace</button>
        <button type="button" @click="moveHistory(-1)">go(-1) 뒤로</button>
        <button type="button" @click="moveHistory(1)">go(1) 앞으로</button>
      </div>
    </section>

    <section class="info-card">
      <h2>링크로 이동</h2>
      <div class="link-row">
        <RouterLink to="/weather/city_01?search=서울">서울 상세</RouterLink>
        <RouterLink to="/weather/city_02?search=수원">수원 상세</RouterLink>
        <RouterLink to="/weather/city_03">부산 상세</RouterLink>
        <RouterLink to="/weather-router/about">About View</RouterLink>
      </div>
    </section>

    <section class="guard-note">
      <h2>가드 확인</h2>
      <p><code>beforeEach</code>와 <code>afterEach</code> 실행 로그는 개발자 도구 Console에서 볼 수 있습니다.</p>
      <RouterLink to="/router-guard">Navigation Guard 열기 →</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.playground-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 28px 24px;
}

.eyebrow {
  color: #0f766e;
  font-weight: 700;
}

.info-card,
.guard-note {
  margin-top: 18px;
  padding: 20px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background: white;
}

h2 {
  margin-top: 0;
  font-size: 1.1rem;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.info-grid div {
  padding: 12px;
  border-radius: 8px;
  background: white;
}

.info-grid span {
  display: block;
  margin-bottom: 6px;
  color: #64748b;
  font-size: 0.85rem;
}

code {
  padding: 2px 5px;
  border-radius: 4px;
  background: #e2e8f0;
  word-break: break-all;
}

.button-row,
.link-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

button,
.link-row a {
  padding: 9px 12px;
  border: 1px solid #93c5fd;
  border-radius: 8px;
  background: white;
  color: #1d4ed8;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.guard-note {
  border-color: #bbf7d0;
  background: #f0fdf4;
}

.guard-note a {
  color: #15803d;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 620px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
