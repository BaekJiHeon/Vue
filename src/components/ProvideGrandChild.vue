<script setup>
import { computed, inject } from 'vue'

const theme = inject('globalTheme')
const themeLabel = computed(() => (theme?.value === 'dark-mode' ? '다크 모드' : '라이트 모드'))
</script>

<template>
  <div class="grand-child">
    <h3>최하위 컴포넌트 (GrandChild)</h3>
    <p>중간 컴포넌트를 거치지 않고 받은 테마: {{ themeLabel }}</p>
    <p>주입된 원본 값: {{ theme?.value }}</p>
  </div>
</template>

<style scoped>
.grand-child {
  padding: 14px;
  border: 1px solid #c4b5fd;
  border-radius: 8px;
  background: #f5f3ff;
}
</style>
