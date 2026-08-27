<script setup>
import { onBeforeMount, onBeforeUnmount, onMounted, onUnmounted, onUpdated, ref } from 'vue'

const count = ref(0)
const lifecycleMessage = ref('setup: 컴포넌트가 메모리에 생성되었습니다.')
let timerId = null

console.log('1. [setup] 컴포넌트가 메모리에 생성되었습니다. (DOM 접근 불가능)')

onBeforeMount(() => {
  lifecycleMessage.value = 'onBeforeMount: DOM에 연결되기 직전입니다.'
  console.log('2. [onBeforeMount] DOM에 연결되기 직전입니다.')
})

onMounted(() => {
  lifecycleMessage.value = 'onMounted: 화면에 연결되었습니다. 3초 타이머가 시작되었습니다.'
  console.log('3. [onMounted] 화면에 완벽히 부착되었습니다.')
  timerId = setInterval(() => {
    count.value++
  }, 3000)
})

onUpdated(() => {
  console.log(`[onUpdated] 화면이 갱신되었습니다. 현재 count: ${count.value}`)
})

onBeforeUnmount(() => {
  console.log('4. [onBeforeUnmount] 컴포넌트가 제거되기 직전입니다.')
})

onUnmounted(() => {
  clearInterval(timerId)
  console.log('5. [onUnmounted] 컴포넌트가 소멸했습니다. 타이머를 정리했습니다.')
})
</script>

<template>
  <div class="lifecycle-demo">
    <h3>Lifecycle Demo Component</h3>
    <p>{{ lifecycleMessage }}</p>
    <p>
      카운트: <strong>{{ count }}</strong>
    </p>
    <button @click="count++">수동으로 업데이트</button>
    <small>3초마다 자동으로 카운트가 증가합니다. Console에서 Hook 로그를 확인하세요.</small>
  </div>
</template>

<style scoped>
.lifecycle-demo {
  padding: 16px;
  border: 2px solid #42b883;
  border-radius: 10px;
  background: #f0fdf4;
}

button {
  padding: 7px 12px;
  border: 0;
  border-radius: 6px;
  background: #42b883;
  color: white;
  cursor: pointer;
}

small {
  display: block;
  margin-top: 10px;
  color: #64748b;
}
</style>
