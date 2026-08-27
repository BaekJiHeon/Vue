<script setup>
import { inject, provide, ref } from 'vue'
import PropsEmitsChild from '@/components/PropsEmitsChild.vue'
import ProvideMiddle from '@/components/ProvideMiddle.vue'
import WeatherCard from '@/components/WeatherCard.vue'

const appTitle = inject('appTitle')

// Props & Emits 부모 상태
const message = ref('Parent 초기 메시지')
const selectedCityInfo = ref('카드를 클릭해 보세요.')

function handleUpdateRequest(newValue) {
  message.value = newValue
}

function receiveCitySignal(cityName) {
  selectedCityInfo.value = `${cityName}이(가) 성공적으로 선택되었습니다.`
}

// Provide / Inject 조상 상태
const themeColor = ref('dark-mode')
provide('globalTheme', themeColor)
</script>

<template>
  <main class="communication-page">
    <h1>Props, Emits & Provide/Inject</h1>
    <p>앱 전역 Provide 값: {{ appTitle }}</p>

    <section class="practice-section">
      <h2>1) Props: 부모 → 자식 데이터 전달</h2>
      <div class="example-block">
        <p>부모가 자식에게 도시명, 지역 코드, 날씨, 기온, 점수를 전달합니다.</p>
        <div class="weather-grid">
          <WeatherCard city-name="서울" :area-code="103" status="맑음" :temperature="28" :score="95" @select-city="receiveCitySignal" />
          <WeatherCard city-name="수원" :area-code="104" status="비" :temperature="24" :score="80" @select-city="receiveCitySignal" />
        </div>
        <p class="status-bar">{{ selectedCityInfo }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>2) Emits: 자식 → 부모 이벤트 전달</h2>
      <div class="example-block parent-container">
        <h3>상위 컴포넌트 (Parent)</h3>
        <p>
          현재 부모 데이터: <strong>{{ message }}</strong>
        </p>
        <PropsEmitsChild :parent-data="message" @update-request="handleUpdateRequest" />
      </div>
    </section>

    <section class="practice-section">
      <h2>3) Provide / Inject: 중간 컴포넌트 건너뛰기</h2>
      <div class="example-block">
        <p>조상 컴포넌트의 반응형 테마를 Provide합니다.</p>
        <button @click="themeColor = themeColor === 'dark-mode' ? 'light-mode' : 'dark-mode'">테마 변경</button>
        <p>현재 조상 테마: {{ themeColor }}</p>
        <ProvideMiddle />
      </div>
    </section>
  </main>
</template>

<style scoped>
.communication-page {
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

.example-block {
  padding: 12px 0 16px;
  border-bottom: 1px solid #e2e8f0;
}

.example-block:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}

.status-bar {
  margin-top: 16px;
  padding: 12px;
  border-radius: 8px;
  background: #ecfdf5;
  color: #166534;
  font-weight: 700;
}

.parent-container {
  padding: 16px;
  border: 1px solid #86efac;
  border-radius: 8px;
  background: #f0fdf4;
}

button {
  padding: 8px 12px;
  border: 0;
  border-radius: 6px;
  background: #42b883;
  color: white;
  cursor: pointer;
}
</style>
