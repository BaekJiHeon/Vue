<script setup>
import { ref } from 'vue'
import BaseButtonLocal from '@/components/BaseButton.vue'
import BaseInputLocal from '@/components/BaseInput.vue'
import LifecycleDemo from '@/components/LifecycleDemo.vue'

const localInput = ref('')
const globalInput = ref('')
const showLifecycle = ref(true)
</script>

<template>
  <main class="components-page">
    <h1>Vue Components & Lifecycle</h1>

    <section class="practice-section">
      <h2>컴포넌트 지역(Local) 등록</h2>
      <div class="example-block">
        <h3>import 후 template에서 사용</h3>
        <BaseButtonLocal label="지역 등록 버튼" />
        <BaseInputLocal v-model="localInput" label="지역 입력" />
        <p>입력값: {{ localInput }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>컴포넌트 전역(Global) 등록</h2>
      <div class="example-block">
        <h3>main.js에 등록 후 import 없이 사용</h3>
        <BaseButton label="전역 등록 버튼" />
        <BaseInput v-model="globalInput" label="전역 입력" />
        <p>입력값: {{ globalInput }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>Component Lifecycle Hook</h2>
      <div class="example-block">
        <button class="toggle-button" @click="showLifecycle = !showLifecycle">
          {{ showLifecycle ? '컴포넌트 제거 (Unmount)' : '컴포넌트 생성 (Mount)' }}
        </button>
        <LifecycleDemo v-if="showLifecycle" />
        <p v-else class="unmounted-message">LifecycleDemo가 제거되었습니다. Console에서 onUnmounted와 타이머 정리를 확인하세요.</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.components-page {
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

.toggle-button {
  margin-bottom: 14px;
  padding: 8px 14px;
  border: 0;
  border-radius: 6px;
  background: #6366f1;
  color: white;
  cursor: pointer;
}

.unmounted-message {
  padding: 16px;
  border-radius: 8px;
  background: #fef2f2;
  color: #991b1b;
}
</style>
