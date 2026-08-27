<script setup>
import { ref } from 'vue'

// 일반 변수는 값이 바뀌어도 화면이 자동으로 갱신되지 않습니다.
let normalCount = 0

// ref로 감싼 변수는 값이 바뀌면 화면이 자동으로 갱신됩니다.
const vueCount = ref(0)
</script>

<template>
  <div class="practice-section">
    <h2>Hello Skala-Vue</h2>

    <h3>일반 변수 클릭: {{ normalCount }}</h3>
    <button @click="normalCount++">일반 변수 증가</button>

    <br />

    <h3>Vue 반응성 변수 클릭: {{ vueCount }}</h3>
    <button @click="vueCount++">Vue 변수 증가</button>
  </div>
</template>

<style scoped>
.practice-section {
  max-width: 640px;
  margin: 0 auto;
  padding: 24px;
  border: 1px solid #d8dee9;
  border-radius: 12px;
}

button {
  margin: 4px 0 12px;
  padding: 8px 14px;
  border: 0;
  border-radius: 6px;
  background: #42b883;
  color: white;
  cursor: pointer;
}

button:hover {
  background: #369f6e;
}
</style>
