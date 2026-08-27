<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useConfigStore } from '@/stores/configStore'
import { getCurrentWeather } from '@/api/weatherApi'

const configStore = useConfigStore()
const { unitSymbol } = storeToRefs(configStore)
const city = ref('Seoul')
const weatherData = ref(null)
const isLoading = ref(false)
const errorMessage = ref('')
const currentApiUrl = import.meta.env.VITE_API_URL

console.log('[환경 변수] VITE_API_URL:', currentApiUrl || '기본 API 주소 사용')

const displayTemp = (rawTemp) => {
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return Math.round(rawTemp)
}

async function handleFetchWeather() {
  const targetCity = city.value.trim()
  if (!targetCity) {
    errorMessage.value = '도시 이름을 입력해 주세요.'
    weatherData.value = null
    return
  }

  isLoading.value = true
  errorMessage.value = ''

  try {
    const response = await getCurrentWeather(targetCity)
    weatherData.value = response.data
  } catch (error) {
    weatherData.value = null
    if (error.response?.status === 401) {
      errorMessage.value = 'API 키가 아직 활성화되지 않았거나 올바르지 않습니다.'
    } else if (error.response?.status === 404) {
      errorMessage.value = '해당 도시를 찾을 수 없습니다.'
    } else {
      errorMessage.value = '날씨를 가져오지 못했습니다. 네트워크를 확인해 주세요.'
    }
    console.error('OpenWeather API 호출 실패:', error)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <main class="axios-weather-page">
    <p class="eyebrow">Axios · OpenWeatherMap</p>
    <h1>실시간 날씨 조회</h1>
    <p class="intro">도시 이름을 입력하면 OpenWeatherMap API에서 현재 날씨를 가져옵니다.</p>

    <section class="request-panel">
      <form @submit.prevent="handleFetchWeather">
        <label for="weather-city">도시</label>
        <div class="request-row">
          <input id="weather-city" v-model="city" type="text" placeholder="예: Seoul" />
          <button type="submit" :disabled="isLoading">
            {{ isLoading ? '불러오는 중...' : '날씨 조회' }}
          </button>
        </div>
      </form>
      <p class="request-note">요청 방식: <code>axios.get()</code> · 응답 형식: JSON</p>
    </section>

    <p v-if="errorMessage" class="error-message" role="alert">{{ errorMessage }}</p>

    <section v-if="weatherData" class="result-card" aria-live="polite">
      <div class="result-heading">
        <div>
          <p class="result-label">현재 날씨</p>
          <h2>{{ weatherData.name }}, {{ weatherData.sys.country }}</h2>
        </div>
        <strong class="temperature">{{ displayTemp(weatherData.main.temp) }}{{ unitSymbol }}</strong>
      </div>
      <dl class="weather-data">
        <div>
          <dt>상태</dt>
          <dd>{{ weatherData.weather[0].description }}</dd>
        </div>
        <div>
          <dt>체감 온도</dt>
          <dd>{{ displayTemp(weatherData.main.feels_like) }}{{ unitSymbol }}</dd>
        </div>
        <div>
          <dt>습도</dt>
          <dd>{{ weatherData.main.humidity }}%</dd>
        </div>
        <div>
          <dt>풍속</dt>
          <dd>{{ weatherData.wind.speed }}m/s</dd>
        </div>
      </dl>
    </section>

    <p v-else-if="!isLoading && !errorMessage" class="empty-message">아직 가져온 데이터가 없습니다. 도시를 입력하고 조회해 보세요.</p>
  </main>
</template>

<style scoped>
.axios-weather-page {
  max-width: 760px;
  margin: 0 auto;
  padding: 30px 24px;
}

.eyebrow,
.result-label {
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

.intro {
  color: #475569;
}

.request-panel,
.result-card {
  margin-top: 22px;
  padding: 20px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
}

label {
  display: block;
  margin-bottom: 7px;
  font-weight: 700;
}

.request-row {
  display: flex;
  gap: 8px;
}

input,
button {
  padding: 10px 12px;
  font: inherit;
}

input {
  min-width: 0;
  flex: 1;
  border: 1px solid #94a3b8;
}

button {
  border: 0;
  background: #0f766e;
  color: white;
  font-weight: 700;
  cursor: pointer;
}

button:disabled {
  background: #94a3b8;
  cursor: wait;
}

.request-note,
.empty-message {
  margin: 12px 0 0;
  color: #64748b;
  font-size: 0.9rem;
}

code {
  padding: 2px 4px;
  background: #e2e8f0;
}

.error-message {
  margin: 16px 0 0;
  padding: 12px;
  border-left: 4px solid #dc2626;
  background: #fef2f2;
  color: #991b1b;
}

.result-card {
  background: white;
}

.result-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.result-heading h2 {
  margin-bottom: 0;
}

.temperature {
  color: #0f766e;
  font-size: 2rem;
  white-space: nowrap;
}

.weather-data {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  margin: 22px 0 0;
  background: #cbd5e1;
}

.weather-data div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  background: white;
}

dt {
  color: #64748b;
}

dd {
  margin: 0;
  font-weight: 700;
}

@media (max-width: 560px) {
  .request-row,
  .result-heading {
    display: block;
  }

  button {
    width: 100%;
    margin-top: 8px;
  }

  .temperature {
    display: block;
    margin-top: 14px;
  }
}
</style>
