<script setup>
import { computed, ref } from 'vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatheCard from './WeatheCard.vue'

const searchQuery = ref('')
const selectedCity = ref(null)
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '제주', temp: 22, status: '바람' },
])

const filteredWeatherList = computed(() => {
  return weatherList.value.filter((city) => city.name.includes(searchQuery.value))
})

function updateQuery(query) {
  searchQuery.value = query
}

function selectCard(city) {
  selectedCity.value = city
}

function showDetail(city) {
  window.alert(`${city.name}의 현재 날씨는 [${city.status}] 상태입니다.`)
}
</script>

<template>
  <div class="weather-parent">
    <h2>Weather Component</h2>
    <BaseDashboardCard>
      <template #header>
        <SearchBar :query="searchQuery" @update-query="updateQuery" />
      </template>

      <div class="weather-grid">
        <WeatheCard v-for="city in filteredWeatherList" :key="city.id" :city="city" @select-card="selectCard" @click-detail="showDetail" />
      </div>

      <p v-if="filteredWeatherList.length === 0">검색 결과가 없습니다.</p>
    </BaseDashboardCard>

    <p class="status-bar">
      {{ selectedCity ? `${selectedCity.name}이 선택되었습니다.` : '카드를 선택해 보세요.' }}
    </p>
  </div>
</template>

<style scoped>
.weather-parent {
  padding: 10px;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 14px;
}

.status-bar {
  padding: 12px;
  border-radius: 8px;
  background: #ecfdf5;
  color: #166534;
  font-weight: 700;
}
</style>
