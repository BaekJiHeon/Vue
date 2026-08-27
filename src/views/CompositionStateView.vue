<script setup>
import { reactive, ref } from 'vue'

// ref() 예제: 원시 타입과 객체·배열을 모두 반응형으로 관리합니다.
const count = ref(0)
const name = ref('홍길동')
const isActive = ref(true)
const items = ref(['사과', '배'])
const user = ref({ name: '이순신', age: 30 })

function increaseRef() {
  count.value++
}

function changeUserName() {
  user.value.name = '장보고'
}

// reactive() 예제: 객체와 배열을 .value 없이 반응형으로 관리합니다.
const userReactive = reactive({ name: '이순신', age: 30 })
const reactiveItems = reactive(['사과', '바나나'])

function celebrateReactive() {
  userReactive.age++
}

function addItem() {
  reactiveItems.push(`과일 ${reactiveItems.length + 1}`)
}

function removeItem(index) {
  reactiveItems.splice(index, 1)
}
</script>

<template>
  <main class="composition-page">
    <h1>Composition API - Reactive State</h1>

    <section class="practice-section">
      <h2>반응형 상태 ref() 기초</h2>
      <div class="example-block">
        <h3>1) 다양한 타입의 ref</h3>
        <p>
          Ref 카운트: <strong>{{ count }}</strong>
        </p>
        <p>이름: <input v-model="name" /> {{ name }}</p>
        <p>활성 상태: {{ isActive ? '활성' : '비활성' }}</p>
        <p>과일 목록: {{ items.join(', ') }}</p>
        <p>사용자 정보: 이름 - {{ user.name }}, 나이 - {{ user.age }}</p>
      </div>

      <div class="example-block">
        <h3>2) ref 상태 변경</h3>
        <button @click="increaseRef">Ref 변수 증가</button>
        <button @click="isActive = !isActive">활성 상태 토글</button>
        <button @click="items.push('귤')">과일 추가</button>
        <button @click="changeUserName">사용자 이름 변경</button>
      </div>
    </section>

    <section class="practice-section">
      <h2>반응형 상태 reactive() 특징</h2>
      <div class="example-block">
        <h3>1) 객체(Object) reactive</h3>
        <p>이름: {{ userReactive.name }} / 나이: {{ userReactive.age }}세</p>
        <button @click="celebrateReactive">reactive 나이 한 살 추가</button>
      </div>

      <div class="example-block">
        <h3>2) 배열(Array) reactive</h3>
        <ul>
          <li v-for="(item, index) in reactiveItems" :key="`${item}-${index}`">
            {{ item }}
            <button class="delete-button" @click="removeItem(index)">삭제</button>
          </li>
        </ul>
        <button @click="addItem">과일 항목 추가</button>
      </div>
    </section>

    <section class="practice-section note">
      <h2>ref()와 reactive() 차이</h2>
      <p><strong>ref</strong>: 원시 값, 객체, 배열 모두 관리하며 내부 값을 변경할 때 script에서는 .value를 사용합니다.</p>
      <p><strong>reactive</strong>: 객체와 배열을 일반 객체처럼 사용하지만 전체 객체를 교체하면 반응성이 끊길 수 있습니다.</p>
    </section>
  </main>
</template>

<style scoped>
.composition-page {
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

.example-block h3 {
  margin: 0 0 10px;
  color: #334155;
  font-size: 0.95rem;
}

button,
input {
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

.delete-button {
  padding: 3px 7px;
  background: #ef4444;
}

.note {
  background: #f8fafc;
}
</style>
