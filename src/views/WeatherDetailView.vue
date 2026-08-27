<script setup>
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()
const { unitSymbol } = storeToRefs(configStore)
const city = ref(null)

const mockWeather = {
  city_01: { id: 'city_01', name: '서울', temp: 28, status: '맑음', humidity: 45, wind: 2.1 },
  city_02: { id: 'city_02', name: '수원', temp: 24, status: '비', humidity: 70, wind: 1.7 },
  city_03: { id: 'city_03', name: '부산', temp: 26, status: '구름', humidity: 62, wind: 3.2 },
  city_04: { id: 'city_04', name: '제주', temp: 22, status: '바람', humidity: 58, wind: 5.4 },
}

const requestedCityId = computed(() => String(route.params.cityId || ''))
const searchText = computed(() => route.query.search || '없음')
const displayTemp = computed(() => {
  if (!city.value) return 0
  const rawTemp = city.value.temp
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return rawTemp
})

function loadWeather(cityId) {
  city.value = mockWeather[cityId] || null
}

watch(requestedCityId, loadWeather, { immediate: true })

function goBack() {
  router.back()
}
</script>

<template>
  <main class="detail-page">
    <p class="eyebrow">WeatherDetailView · Dynamic Route</p>
    <div v-if="city" class="detail-card">
      <div class="detail-heading">
        <div>
          <p class="route-label">현재 경로: {{ route.path }}</p>
          <h1>{{ city.name }} 날씨 상세</h1>
        </div>
        <span class="weather-icon">☀️</span>
      </div>

      <div class="metrics">
        <div>
          <strong>{{ displayTemp }}{{ unitSymbol }}</strong
          ><span>현재 기온</span>
        </div>
        <div>
          <strong>{{ city.status }}</strong
          ><span>날씨 상태</span>
        </div>
        <div>
          <strong>{{ city.humidity }}%</strong><span>습도</span>
        </div>
        <div>
          <strong>{{ city.wind }}m/s</strong><span>풍속</span>
        </div>
      </div>

      <p class="query-note">
        검색 query: <code>{{ searchText }}</code> · 현재 단위: <strong>{{ unitSymbol }}</strong>
      </p>
      <div class="actions">
        <button type="button" @click="goBack">router.back()</button>
        <RouterLink to="/weather-router">대시보드로 이동</RouterLink>
      </div>
    </div>

    <div v-else class="detail-card not-found">
      <h1>도시를 찾을 수 없습니다.</h1>
      <p>
        <code>{{ requestedCityId }}</code
        >에 해당하는 mock 데이터가 없습니다.
      </p>
      <RouterLink to="/weather-router">날씨 대시보드로 돌아가기</RouterLink>
    </div>
  </main>
</template>

<style scoped>
.detail-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 28px 24px;
}

.eyebrow,
.route-label {
  color: #64748b;
  font-size: 0.9rem;
}

.detail-card {
  padding: 24px;
  border: 1px solid #bfdbfe;
  border-radius: 14px;
  background: linear-gradient(135deg, #eff6ff, #f0fdf4);
}

.detail-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.detail-heading h1 {
  margin: 0;
}

.weather-icon {
  font-size: 3rem;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  margin: 24px 0;
}

.metrics div {
  padding: 14px 10px;
  border-radius: 10px;
  background: white;
  text-align: center;
}

.metrics strong,
.metrics span {
  display: block;
}

.metrics strong {
  color: #1d4ed8;
  font-size: 1.2rem;
}

.metrics span {
  margin-top: 5px;
  color: #64748b;
  font-size: 0.8rem;
}

code {
  padding: 2px 5px;
  border-radius: 4px;
  background: #e2e8f0;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.actions button,
.actions a {
  padding: 9px 13px;
  border: 1px solid #2563eb;
  border-radius: 8px;
  background: white;
  color: #1d4ed8;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}

.not-found {
  text-align: center;
}

@media (max-width: 620px) {
  .metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
