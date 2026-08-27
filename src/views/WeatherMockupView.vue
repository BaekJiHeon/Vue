<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
const { unitSymbol } = storeToRefs(configStore)

const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '제주', temp: 22, status: '바람' },
])

const searchText = ref('')
const selectedMessage = ref('지역을 선택해 주세요.')

const filteredWeatherList = computed(() => {
  return weatherList.value.filter((city) => city.name.includes(searchText.value))
})

function updateSearchText(event) {
  searchText.value = event.target.value
}

function selectCity(cityName) {
  selectedMessage.value = `${cityName}이 선택되었습니다.`
}

function displayTemp(rawTemp) {
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return rawTemp
}

function showDetail(cityName, status) {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <main class="weather-page">
    <h1>Weather Mockup</h1>

    <section class="practice-section">
      <h2>지역별 날씨 현황</h2>
      <div class="search-box">
        <label for="city-search">도시 검색: </label>
        <input id="city-search" type="text" :value="searchText" placeholder="도시 이름을 입력하세요" @input="updateSearchText" />
        <p>
          검색한 도시: <strong>{{ searchText || '전체' }}</strong>
        </p>
      </div>

      <p class="selected-message">상태바: {{ selectedMessage }}</p>

      <div class="weather-grid">
        <article v-for="city in filteredWeatherList" :key="city.id" class="weather-card" @click="selectCity(city.name)">
          <h3>{{ city.name }}</h3>
          <p class="temperature">{{ displayTemp(city.temp) }}{{ unitSymbol }}</p>
          <p>현재 날씨: {{ city.status }}</p>
          <p v-if="city.temp >= 25" class="hot">25도 이상</p>
          <p v-else class="cool">25도 미만</p>
          <button @click.stop="showDetail(city.name, city.status)">상세보기</button>
        </article>
      </div>

      <p v-if="filteredWeatherList.length === 0" class="empty-message">검색 결과가 없습니다.</p>
    </section>
  </main>
</template>

<style scoped>
.weather-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.practice-section {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid #d8dee9;
  border-radius: 12px;
}

.search-box {
  padding: 16px;
  border-radius: 10px;
  background: #f1f5f9;
}

input {
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}

.selected-message {
  padding: 12px;
  border-left: 4px solid #42b883;
  background: #ecfdf5;
  font-weight: 700;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.weather-card {
  padding: 18px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.weather-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgb(15 23 42 / 12%);
}

.temperature {
  font-size: 2rem;
  font-weight: 800;
}

.hot {
  color: #dc2626;
  font-weight: 700;
}

.cool {
  color: #2563eb;
  font-weight: 700;
}

button {
  padding: 8px 12px;
  border: 0;
  border-radius: 6px;
  background: #42b883;
  color: white;
  cursor: pointer;
}

.empty-message {
  padding: 20px;
  text-align: center;
  color: #64748b;
}
</style>
