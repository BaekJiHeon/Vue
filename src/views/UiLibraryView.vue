<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useConfigStore } from '@/stores/configStore'
import { getCurrentWeather } from '@/api/weatherApi'

const configStore = useConfigStore()
const { unitSymbol } = storeToRefs(configStore)

const userForm = ref({
  email: '',
  agree: false,
})

const productQuantity = ref(1)
const productRate = ref(4)
const downloadProgress = ref(0)
const isDownloading = ref(false)

const city = ref('Seoul')
const weatherData = ref(null)
const weatherLoading = ref(false)
const weatherError = ref('')

function handleRegister() {
  if (!userForm.value.email.includes('@')) {
    ElMessage.error('올바른 이메일 형식이 아닙니다.')
    return
  }
  if (!userForm.value.agree) {
    ElMessage.warning('이용약관에 동의해 주세요.')
    return
  }
  ElMessage.success('가입 신청이 완료되었습니다.')
}

function confirmDelete() {
  ElMessageBox.confirm('서버에서 해당 파일을 삭제하시겠습니까?', '파일 삭제', {
    confirmButtonText: '삭제',
    cancelButtonText: '취소',
    type: 'warning',
  })
    .then(() => ElMessage.success('파일을 삭제했습니다.'))
    .catch(() => ElMessage.info('삭제를 취소했습니다.'))
}

function startDownload() {
  if (isDownloading.value) return

  isDownloading.value = true
  downloadProgress.value = 0
  const interval = window.setInterval(() => {
    downloadProgress.value += 20
    if (downloadProgress.value >= 100) {
      window.clearInterval(interval)
      isDownloading.value = false
      ElMessage.success('다운로드가 완료되었습니다.')
    }
  }, 400)
}

function displayTemp(rawTemp) {
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return Math.round(rawTemp)
}

async function fetchWeather() {
  weatherLoading.value = true
  weatherError.value = ''
  try {
    const response = await getCurrentWeather(city.value)
    weatherData.value = response.data
  } catch (error) {
    weatherData.value = null
    weatherError.value = error.response?.status === 404 ? '도시를 찾을 수 없습니다.' : '날씨를 가져오지 못했습니다. API 키와 네트워크를 확인해 주세요.'
    console.error('Element Plus 날씨 조회 실패:', error)
  } finally {
    weatherLoading.value = false
  }
}
</script>

<template>
  <el-config-provider :z-index="3000">
    <main class="library-page">
      <p class="eyebrow">Element Plus</p>
      <h1>UI Library 실습</h1>
      <p class="intro">Element Plus 컴포넌트를 사용해 입력, 데이터, 알림 화면을 구성했습니다.</p>

      <section class="weather-section">
        <div class="section-heading">
          <div>
            <p class="section-label">OpenWeatherMap + Axios</p>
            <h2>실시간 날씨</h2>
          </div>
          <el-tag type="success">API 연결</el-tag>
        </div>
        <div class="weather-controls">
          <el-select v-model="city" aria-label="도시 선택">
            <el-option label="Seoul" value="Seoul" />
            <el-option label="Tokyo" value="Tokyo" />
            <el-option label="New York" value="New York" />
            <el-option label="London" value="London" />
          </el-select>
          <el-button type="primary" :loading="weatherLoading" @click="fetchWeather"> 날씨 조회 </el-button>
        </div>
        <el-alert v-if="weatherError" :title="weatherError" type="error" :closable="false" />
        <div v-if="weatherData" class="weather-result">
          <div>
            <p class="section-label">현재 날씨</p>
            <h3>{{ weatherData.name }}, {{ weatherData.sys.country }}</h3>
          </div>
          <strong>{{ displayTemp(weatherData.main.temp) }}{{ unitSymbol }}</strong>
          <el-tag>{{ weatherData.weather[0].description }}</el-tag>
        </div>
      </section>

      <div class="practice-grid">
        <el-card>
          <template #header>회원가입 폼</template>
          <el-form :model="userForm" label-position="top" @submit.prevent="handleRegister">
            <el-form-item label="이메일">
              <el-input v-model="userForm.email" type="email" placeholder="name@example.com" />
            </el-form-item>
            <el-form-item>
              <el-switch v-model="userForm.agree" active-text="이용약관에 동의합니다" />
            </el-form-item>
            <el-button type="primary" native-type="submit">가입 신청</el-button>
          </el-form>
        </el-card>

        <el-card>
          <template #header>상품 정보</template>
          <div class="product-row">
            <span>구매 수량</span>
            <el-input-number v-model="productQuantity" :min="1" :max="10" />
          </div>
          <div class="product-row">
            <span>별점</span>
            <el-rate v-model="productRate" />
          </div>
          <el-button type="success" @click="ElMessage.success(`${productQuantity}개를 선택했습니다.`)"> 선택 확인 </el-button>
        </el-card>

        <el-card>
          <template #header>파일 작업</template>
          <p class="card-description">진행률과 삭제 확인 창을 테스트합니다.</p>
          <el-progress :percentage="downloadProgress" :status="downloadProgress === 100 ? 'success' : ''" />
          <div class="file-actions">
            <el-button type="primary" :disabled="isDownloading" @click="startDownload">
              {{ isDownloading ? '동기화 중...' : '동기화 시작' }}
            </el-button>
            <el-button type="danger" plain @click="confirmDelete">삭제 테스트</el-button>
          </div>
        </el-card>
      </div>
    </main>
  </el-config-provider>
</template>

<style scoped>
.library-page {
  max-width: 980px;
  margin: 0 auto;
  padding: 30px 24px;
}

.eyebrow,
.section-label {
  margin: 0 0 6px;
  color: #0f766e;
  font-size: 0.85rem;
  font-weight: 700;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 8px;
}

.intro {
  color: #475569;
}

.weather-section,
.practice-grid {
  margin-top: 22px;
}

.weather-section {
  padding: 20px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
}

.section-heading,
.weather-result,
.weather-controls,
.product-row,
.file-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-heading,
.weather-result {
  justify-content: space-between;
}

.section-heading h2 {
  margin-bottom: 0;
}

.weather-controls {
  margin-top: 16px;
}

.weather-controls .el-select {
  width: 220px;
}

.weather-result {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #cbd5e1;
}

.weather-result h3 {
  margin-bottom: 0;
}

.weather-result > strong {
  margin-left: auto;
  color: #0f766e;
  font-size: 1.8rem;
}

.practice-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.practice-grid .el-card:last-child {
  grid-column: 1 / -1;
}

.product-row {
  justify-content: space-between;
  margin-bottom: 18px;
}

.card-description {
  color: #64748b;
}

.file-actions {
  margin-top: 18px;
}

@media (max-width: 650px) {
  .weather-controls,
  .weather-result,
  .file-actions {
    display: block;
  }

  .weather-controls .el-select {
    width: 100%;
  }

  .weather-controls .el-button,
  .file-actions .el-button {
    width: 100%;
    margin-top: 8px;
  }

  .weather-result > strong {
    display: inline-block;
    margin: 12px 0;
  }

  .practice-grid {
    grid-template-columns: 1fr;
  }

  .practice-grid .el-card:last-child {
    grid-column: auto;
  }
}
</style>
