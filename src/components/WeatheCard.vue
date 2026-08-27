<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useConfigStore } from '@/stores/configStore'

const props = defineProps({
  city: {
    type: Object,
    required: true,
  },
})

const configStore = useConfigStore()
const { unitSymbol } = storeToRefs(configStore)

const displayTemp = computed(() => {
  const rawTemp = props.city.temp
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return rawTemp
})

const emit = defineEmits(['select-card', 'click-detail'])
</script>

<template>
  <article class="weather-card" @click="emit('select-card', props.city)">
    <h3>{{ props.city.name }}</h3>
    <p>{{ props.city.status }} · {{ displayTemp }}{{ unitSymbol }}</p>
    <p v-if="props.city.temp >= 25" class="hot">25℃ 이상</p>
    <p v-else class="cool">25℃ 미만</p>
    <button @click.stop="emit('click-detail', props.city)">상세보기</button>
  </article>
</template>

<style scoped>
.weather-card {
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: white;
  cursor: pointer;
}

.weather-card:hover {
  border-color: #42b883;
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
  padding: 7px 10px;
  border: 0;
  border-radius: 6px;
  background: #42b883;
  color: white;
  cursor: pointer;
}
</style>
