<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import BaseDashboardCard from '@/components/BaseDashboardCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import WeatheCard from '@/components/WeatheCard.vue'

const router = useRouter()
const searchQuery = ref('')
const selectedCity = ref(null)
const weatherList = [
  { id: 'city_01', name: '서울', temp: 28, status: '맑음', humidity: 45, wind: 2.1 },
  { id: 'city_02', name: '수원', temp: 24, status: '비', humidity: 70, wind: 1.7 },
  { id: 'city_03', name: '부산', temp: 26, status: '구름', humidity: 62, wind: 3.2 },
  { id: 'city_04', name: '제주', temp: 22, status: '바람', humidity: 58, wind: 5.4 },
]

const filteredWeatherList = computed(() => {
  return weatherList.filter((city) => city.name.includes(searchQuery.value.trim()))
})

function updateQuery(query) {
  searchQuery.value = query
}

function selectCard(city) {
  selectedCity.value = city
}

function goToDetail(city) {
  // 190~192쪽: alert 대신 프로그램 방식으로 동적 라우트로 이동합니다.
  router.push({
    name: 'weather-detail',
    params: { cityId: city.id },
    query: searchQuery.value ? { search: searchQuery.value } : undefined,
  })
}
</script>

<template>
  <main class="router-page">
    <section class="intro">
      <div>
        <p class="eyebrow">Weather Router</p>
        <h1>지역별 날씨</h1>
        <p>카드를 선택하거나 상세보기 버튼을 눌러 도시별 날씨를 확인해 보세요.</p>
      </div>
      <RouterLink class="outline-button" to="/weather-router/about">소개</RouterLink>
    </section>

    <BaseDashboardCard>
      <template #header>
        <SearchBar :query="searchQuery" @update-query="updateQuery" />
      </template>

      <div class="weather-grid">
        <WeatheCard v-for="city in filteredWeatherList" :key="city.id" :city="city" @select-card="selectCard" @click-detail="goToDetail" />
      </div>
      <p v-if="filteredWeatherList.length === 0" class="empty">검색 결과가 없습니다.</p>
    </BaseDashboardCard>

    <p class="status-bar">
      {{ selectedCity ? `${selectedCity.name} 선택됨` : '카드를 선택하면 여기에 표시됩니다.' }}
    </p>

    <section class="route-tip">
      <p>상세보기는 <code>/weather/:cityId</code> 동적 라우트로 이동합니다.</p>
      <RouterLink class="text-link" to="/router-playground">라우터 이동 확인하기 →</RouterLink>
    </section>
  </main>
</template>

<style scoped>
.router-page {
  max-width: 980px;
  margin: 0 auto;
  padding: 24px;
}

.intro {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  padding: 22px;
  border-radius: 14px;
  border: 1px solid #dbeafe;
  background: #f8fafc;
}

.eyebrow {
  margin: 0 0 6px;
  color: #0f766e;
  font-size: 0.85rem;
  font-weight: 700;
}

h1,
h2,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 8px;
}

.outline-button,
.text-link {
  color: #2563eb;
  font-weight: 700;
  text-decoration: none;
}

.outline-button {
  flex: 0 0 auto;
  padding: 9px 13px;
  border: 1px solid #2563eb;
  border-radius: 8px;
}

code {
  padding: 2px 5px;
  border-radius: 4px;
  background: #e2e8f0;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 14px;
}

.empty {
  padding: 24px 0;
  text-align: center;
}

.status-bar {
  padding: 12px;
  border-radius: 8px;
  background: #ecfdf5;
  color: #166534;
  font-weight: 700;
}

.route-tip {
  margin-top: 18px;
  padding: 18px;
  border: 1px solid #dbeafe;
  border-radius: 10px;
  background: #f8fafc;
}

.route-tip p {
  margin: 0 0 8px;
}

@media (max-width: 650px) {
  .intro {
    grid-template-columns: 1fr;
  }

  .intro {
    display: block;
  }

  .outline-button {
    display: inline-block;
    margin-top: 12px;
  }
}
</style>
