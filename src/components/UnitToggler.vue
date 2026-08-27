<script setup>
import { storeToRefs } from 'pinia'
import { useConfigStore } from '@/stores/configStore'

const configStore = useConfigStore()
const { unit, unitSymbol } = storeToRefs(configStore)
</script>

<template>
  <div class="unit-toggler" aria-label="날씨 온도 단위 설정">
    <span>온도 단위</span>
    <button type="button" :aria-pressed="unit === 'fahrenheit'" @click="configStore.toggleUnit">
      {{ unit === 'celsius' ? '섭씨 ℃' : '화씨 ℉' }}
    </button>
    <strong>{{ unitSymbol }}</strong>
  </div>
</template>

<style scoped>
.unit-toggler {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid #bae6fd;
  border-radius: 10px;
  background: #f0f9ff;
  color: #0c4a6e;
  font-size: 0.85rem;
}

.unit-toggler button {
  padding: 5px 9px;
  border: 1px solid #38bdf8;
  border-radius: 7px;
  background: white;
  color: #0369a1;
  font-weight: 700;
  cursor: pointer;
}

.unit-toggler strong {
  min-width: 1.2em;
  font-size: 1.05rem;
}
</style>
