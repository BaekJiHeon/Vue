<script setup>
defineProps({
  cityName: {
    type: String,
    required: true,
  },
  areaCode: {
    type: [String, Number],
    default: '미지정',
  },
  status: {
    type: String,
    default: '맑음',
  },
  temperature: {
    type: Number,
    required: true,
  },
  score: {
    type: Number,
    default: 100,
    validator: (value) => value >= 0 && value <= 100,
  },
})

const emit = defineEmits(['select-city'])
</script>

<template>
  <article class="weather-card" @click="emit('select-city', cityName)">
    <h3>{{ cityName }}</h3>
    <p>지역 코드: {{ areaCode }}</p>
    <p>현재 날씨: {{ status }}</p>
    <p>기온: {{ temperature }}℃</p>
    <p>상태 점수: {{ score }}점</p>
    <small>카드를 클릭하면 부모에게 select-city 이벤트를 보냅니다.</small>
  </article>
</template>

<style scoped>
.weather-card {
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: #f8fafc;
  cursor: pointer;
}

.weather-card:hover {
  border-color: #42b883;
  background: #ecfdf5;
}

small {
  color: #64748b;
}
</style>
