<script setup>
import { computed, reactive, ref, watch, watchEffect, watchPostEffect, watchSyncEffect } from 'vue'

// 1. computed() 캐싱 비교
const count = ref(0)
const dummy = ref(0)
const doubleCount = computed(() => {
  console.log('computed 연산 실행됨')
  return count.value * 2
})

function getMethodResult() {
  console.log('일반 함수 실행됨')
  return count.value * 2
}

// 2. 함수 선언 방식 비교
const functionMessage = ref('함수 버튼을 눌러 보세요.')

function declarationHandler() {
  functionMessage.value = '함수 선언문이 실행되었습니다.'
}

const expressionHandler = function () {
  functionMessage.value = '함수 표현식이 실행되었습니다.'
}

const arrowHandler = () => {
  functionMessage.value = '화살표 함수가 실행되었습니다.'
}

// 3. 단일 watch()
const currentCity = ref('서울')
const cityLog = ref('아직 감시 시스템이 작동하지 않았습니다.')

watch(currentCity, (newValue, oldValue) => {
  cityLog.value = `[감시자 발동] ${oldValue}에서 ${newValue}로 변경됨.`
  console.log(`[서버 요청] ${newValue}의 날씨 API를 조회합니다.`)
})

// 4. Multi-source watch()
const selectedCity = ref('서울')
const dateType = ref('오늘')
const apiStatus = ref('대기 중...')

watch([selectedCity, dateType], ([newCity, newDate], [oldCity, oldDate]) => {
  apiStatus.value = `[변경 감지] ${oldCity}(${oldDate}) → ${newCity}(${newDate})`
  console.log(`[통합 API 호출] ${newCity}의 ${newDate} 날씨를 불러옵니다.`)
})

// 5. ref 객체 deep watch / 특정 속성 watch
const deepUser = ref({ name: '홍길동', age: 20 })
const logDeep = ref('아직 반응 없음')
const logTarget = ref('아직 반응 없음')

watch(
  deepUser,
  (newValue) => {
    logDeep.value = `[deep 감지] 이름: ${newValue.name}, 나이: ${newValue.age}`
  },
  { deep: true },
)

watch(
  () => deepUser.value.age,
  (newAge, oldAge) => {
    logTarget.value = `[타겟 감지] 나이가 ${oldAge}세에서 ${newAge}세로 변경됨`
  },
)

// 6. reactive() 데이터 watch
const productState = reactive({ productName: '노트북', price: 1000 })
const logAutoDeep = ref('대기 중...')
const logPriceTarget = ref('대기 중...')

watch(productState, (newValue, oldValue) => {
  logAutoDeep.value = `[자동 deep] 이전 가격처럼 보이는 값: ${oldValue.price}원 → 현재 가격: ${newValue.price}원`
})

watch(
  () => productState.price,
  (newPrice, oldPrice) => {
    logPriceTarget.value = `[타겟 조준] 가격이 ${oldPrice}원에서 ${newPrice}원으로 변경됨`
  },
)

// 7. watchEffect()
const username = ref('홍길동')
const userAge = ref(20)
const effectLog = ref('대기 중...')

watchEffect(() => {
  effectLog.value = `[자동 감지] 이름: ${username.value} / 나이: ${userAge.value}세`
  console.log('watchEffect가 내부 변수 변경을 감지했습니다.')
})

// 7. Weather Composition 과제
const searchQuery = ref('')
const selectedCityInfo = ref(null)
const weatherStatus = ref('지역을 선택해 주세요.')
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '제주', temp: 22, status: '바람' },
])

const filteredWeatherList = computed(() => {
  return weatherList.value.filter((city) => city.name.includes(searchQuery.value))
})

watch(selectedCityInfo, (newCity) => {
  if (!newCity) return
  weatherStatus.value = `${newCity.name}이 선택되었습니다.`
  console.log(`[선택 도시 감시] ${newCity.name} 선택됨`)
})

watchEffect(() => {
  console.log(`[검색어 감시] 현재 검색어: ${searchQuery.value}`)
})

function selectWeather(city) {
  selectedCityInfo.value = city
}

// 8. 배열의 특정 인덱스·객체 속성 감시
const refNumbers = ref([10, 20])
const refArrayLog = ref('아직 배열 인덱스 변화가 없습니다.')
const refObjectArray = ref([{ name: '사과', count: 1 }])
const refObjectLog = ref('아직 객체 속성 변화가 없습니다.')
const reactiveNumbers = reactive([100, 200])
const reactiveArrayLog = ref('아직 reactive 배열 변화가 없습니다.')

watch(
  () => refNumbers.value[0],
  (newValue, oldValue) => {
    refArrayLog.value = `ref 배열의 첫 번째 값: ${oldValue} → ${newValue}`
  },
)

watch(
  () => refObjectArray.value[0].count,
  (newValue, oldValue) => {
    refObjectLog.value = `ref 객체 배열의 count: ${oldValue} → ${newValue}`
  },
)

watch(
  () => reactiveNumbers[0],
  (newValue, oldValue) => {
    reactiveArrayLog.value = `reactive 배열의 첫 번째 값: ${oldValue} → ${newValue}`
  },
)

// 9. watch 실행 타이밍
const timingValue = ref(0)
const syncLog = ref('watchSyncEffect 대기 중...')
const postLog = ref('watchPostEffect 대기 중...')

watchSyncEffect(() => {
  syncLog.value = `sync 실행: ${timingValue.value}`
})

watchPostEffect(() => {
  postLog.value = `post 실행: ${timingValue.value}`
})
</script>

<template>
  <main class="computed-page">
    <h1>Computed & Watchers</h1>

    <section class="practice-section">
      <h2>1) computed() 캐싱 동작 비교</h2>
      <div class="example-block">
        <p>count: {{ count }} | dummy: {{ dummy }}</p>
        <button @click="count++">count 증가 (의존성 변경)</button>
        <button @click="dummy++">dummy 증가 (무관한 변경)</button>
        <p>일반 함수 결과: {{ getMethodResult() }}</p>
        <p>Computed 결과: {{ doubleCount }}</p>
        <small>브라우저 콘솔에서 일반 함수와 computed 실행 로그를 비교해 보세요.</small>
      </div>
    </section>

    <section class="practice-section">
      <h2>2) 함수 선언 방식 비교</h2>
      <div class="example-block">
        <button @click="declarationHandler">함수 선언문</button>
        <button @click="expressionHandler">함수 표현식</button>
        <button @click="arrowHandler">화살표 함수</button>
        <p class="monitor">{{ functionMessage }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>3) 단일 watch()</h2>
      <div class="example-block">
        <p>현재 선택된 도시: {{ currentCity }}</p>
        <button @click="currentCity = '서울'">서울</button>
        <button @click="currentCity = '수원'">수원</button>
        <button @click="currentCity = '부산'">부산</button>
        <p class="monitor">{{ cityLog }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>4) Multi-source watch()</h2>
      <div class="example-block">
        <label
          >도시:
          <select v-model="selectedCity">
            <option value="서울">서울</option>
            <option value="수원">수원</option>
            <option value="부산">부산</option>
          </select>
        </label>
        <label><input v-model="dateType" type="radio" value="오늘" /> 오늘</label>
        <label><input v-model="dateType" type="radio" value="내일" /> 내일</label>
        <label><input v-model="dateType" type="radio" value="주간예보" /> 주간예보</label>
        <p class="monitor">{{ apiStatus }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>5) ref 객체 Deep Watch</h2>
      <div class="example-block">
        <p>이름: {{ deepUser.name }} / 나이: {{ deepUser.age }}세</p>
        <button @click="deepUser.name = '이순신'">이름 변경</button>
        <button @click="deepUser.age++">나이 변경</button>
        <p class="monitor">전체 감시: {{ logDeep }}</p>
        <p class="monitor target">나이 타겟 감시: {{ logTarget }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>6) reactive() 데이터 watch()</h2>
      <div class="example-block">
        <p>상품명: {{ productState.productName }} / 가격: {{ productState.price }}원</p>
        <button @click="productState.price += 500">가격 500원 인상</button>
        <p class="monitor">통째로 감시: {{ logAutoDeep }}</p>
        <p class="monitor target">가격 타겟 감시: {{ logPriceTarget }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>7) watchEffect() 자동 감시</h2>
      <div class="example-block">
        <p>이름: {{ username }} / 나이: {{ userAge }}세</p>
        <button @click="username = '이순신'">이름 변경</button>
        <button @click="userAge++">나이 증가</button>
        <p class="monitor">{{ effectLog }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>8) 배열의 특정 값 감시</h2>
      <div class="example-block">
        <h3>1) ref 배열 인덱스 감시</h3>
        <p>{{ refNumbers }}</p>
        <button @click="refNumbers[0]++">첫 번째 값 증가</button>
        <p class="monitor">{{ refArrayLog }}</p>
      </div>
      <div class="example-block">
        <h3>2) ref 객체 배열 속성 감시</h3>
        <p>{{ refObjectArray[0].name }} 수량: {{ refObjectArray[0].count }}</p>
        <button @click="refObjectArray[0].count++">수량 증가</button>
        <p class="monitor">{{ refObjectLog }}</p>
      </div>
      <div class="example-block">
        <h3>3) reactive 배열 인덱스 감시</h3>
        <p>{{ reactiveNumbers }}</p>
        <button @click="reactiveNumbers[0]++">첫 번째 값 증가</button>
        <p class="monitor">{{ reactiveArrayLog }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>9) watchPostEffect / watchSyncEffect</h2>
      <div class="example-block">
        <p>현재 값: {{ timingValue }}</p>
        <button @click="timingValue++">값 변경</button>
        <p class="monitor">{{ syncLog }}</p>
        <p class="monitor target">{{ postLog }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>10) Weather Composition</h2>
      <div class="example-block">
        <label
          >도시 검색:
          <input v-model="searchQuery" placeholder="예: 서울" />
        </label>
        <p>검색어: {{ searchQuery || '전체' }}</p>
        <p class="monitor">상태바: {{ weatherStatus }}</p>
        <div class="weather-grid">
          <article v-for="city in filteredWeatherList" :key="city.id" class="weather-card" @click="selectWeather(city)">
            <h3>{{ city.name }}</h3>
            <p>{{ city.temp }}℃ · {{ city.status }}</p>
            <p v-if="city.temp >= 25" class="hot">🔥 더움</p>
            <p v-else class="cool">❄️ 선선함</p>
          </article>
        </div>
        <p v-if="filteredWeatherList.length === 0">검색 결과가 없습니다.</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.computed-page {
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

button,
input,
select {
  margin: 6px;
  padding: 7px 10px;
}

button {
  border: 0;
  border-radius: 6px;
  background: #42b883;
  color: white;
  cursor: pointer;
}

.monitor {
  padding: 10px;
  border-left: 4px solid #42b883;
  background: #ecfdf5;
}

.target {
  border-left-color: #6366f1;
  background: #eef2ff;
}

.weather-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

.weather-card {
  padding: 14px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  cursor: pointer;
}

.hot {
  color: #dc2626;
  font-weight: 700;
}

.cool {
  color: #2563eb;
  font-weight: 700;
}
</style>
