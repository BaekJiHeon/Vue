<script setup>
import { ref } from 'vue'

// v-on: inline handler / method handler
const count = ref(0)
const alertMessage = ref('아직 버튼을 클릭하지 않았습니다.')

function showAlert() {
  alertMessage.value = '함수가 성공적으로 호출되었습니다!'
}

// Event object
const position = ref('아직 클릭하지 않았습니다.')
const tagName = ref('아직 클릭하지 않았습니다.')

function getOnlyEvent(e) {
  position.value = `좌표: X=${e.clientX}, Y=${e.clientY}`
}

function getWithParam(name, e) {
  tagName.value = `대상: ${name} / 클릭된 태그: ${e.target.tagName}`
}

// Event modifiers
const linkMessage = ref('')
const parentClickCount = ref(0)
const childMessage = ref('')
const onceCount = ref(0)
const selfMessage = ref('배경 영역을 직접 클릭해 보세요.')
const enterMessage = ref('')
const shortcutMessage = ref('')
const contextMessage = ref('')

function handleLink() {
  linkMessage.value = 'prevent: 네이버로 이동하지 않고 이벤트만 처리했습니다.'
}

function handleBox() {
  parentClickCount.value++
}

function handleChild1() {
  childMessage.value = '1번 자식 클릭: 부모까지 이벤트가 전달됩니다.'
}

function handleChild2() {
  childMessage.value = '2번 자식 클릭: .stop으로 부모 이벤트를 막았습니다.'
}

function handleOnce() {
  onceCount.value++
}

function handleSelf() {
  selfMessage.value = 'self: 배경을 직접 클릭했습니다.'
}

function handleEnter() {
  enterMessage.value = 'Enter 키로 검색을 실행했습니다.'
}

function handleEsc() {
  enterMessage.value = 'Escape 키를 눌렀습니다.'
}

function handleShortcut() {
  shortcutMessage.value = 'Shift + Enter 단축키가 실행되었습니다.'
}

function handleContextMenu() {
  contextMessage.value = '마우스 오른쪽 클릭을 감지했습니다.'
}
</script>

<template>
  <main class="events-page">
    <h1>Vue Event Handling</h1>

    <section class="practice-section">
      <h2>v-on 이벤트 핸들링 기초</h2>
      <div class="example-block">
        <h3>1) 인라인 연산 처리</h3>
        <p>현재 카운트: {{ count }}</p>
        <button @click="count++">1씩 증가</button>
      </div>

      <div class="example-block">
        <h3>2) 스크립트 함수 호출</h3>
        <button @click="showAlert">함수 호출하기</button>
        <p>{{ alertMessage }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>이벤트 객체($event) 활용</h2>
      <div class="example-block">
        <h3>1) 이벤트 객체만 받기</h3>
        <p>{{ position }}</p>
        <button @click="getOnlyEvent">클릭 좌표 알아내기</button>
      </div>

      <div class="example-block">
        <h3>2) 데이터와 $event 함께 받기</h3>
        <p>{{ tagName }}</p>
        <button @click="getWithParam('회원A', $event)">회원 정보와 태그 확인</button>
      </div>
    </section>

    <section class="practice-section">
      <h2>이벤트 수식어(Modifiers) 학습</h2>
      <div class="example-block">
        <h3>1) .prevent: 기본 동작 막기</h3>
        <a href="https://www.naver.com" @click.prevent="handleLink">네이버 링크</a>
        <p>{{ linkMessage }}</p>
      </div>

      <div class="example-block">
        <h3>2) .stop: 이벤트 버블링 막기</h3>
        <div class="event-box" @click="handleBox">
          <p>부모 영역 클릭 횟수: {{ parentClickCount }}</p>
          <button @click="handleChild1">버블링 발생 버튼</button>
          <button @click.stop="handleChild2">버블링 차단 버튼</button>
          <p>{{ childMessage }}</p>
        </div>
      </div>

      <div class="example-block">
        <h3>3) .once: 최초 한 번만 실행</h3>
        <button @click.once="handleOnce">한 번만 실행</button>
        <p>실행 횟수: {{ onceCount }}</p>
      </div>

      <div class="example-block">
        <h3>4) .self: 자기 자신을 직접 클릭할 때만 실행</h3>
        <div class="self-box" @click.self="handleSelf">
          <button>자식 버튼 (self 이벤트 미실행)</button>
          <span>버튼 주변의 빈 배경을 직접 클릭하세요.</span>
        </div>
        <p>{{ selfMessage }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>키보드·마우스 이벤트 수식어</h2>
      <div class="example-block">
        <h3>1) .enter / .esc</h3>
        <input placeholder="Enter 또는 Escape를 눌러 보세요" @keyup.enter="handleEnter" @keyup.esc="handleEsc" />
        <p>{{ enterMessage }}</p>
      </div>

      <div class="example-block">
        <h3>2) .shift.enter</h3>
        <input placeholder="입력창에 포커스 후 Shift + Enter" @keydown.shift.enter.prevent="handleShortcut" />
        <p>{{ shortcutMessage || '아직 Shift + Enter를 누르지 않았습니다.' }}</p>
      </div>

      <div class="example-block">
        <h3>3) 마우스 오른쪽 클릭</h3>
        <div class="context-box" @click.right.prevent="handleContextMenu">이 영역에서 마우스 오른쪽 버튼을 클릭하세요.</div>
        <p>{{ contextMessage }}</p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.events-page {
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

.event-box,
.self-box,
.context-box {
  padding: 20px;
  border-radius: 8px;
  background: #eef2f7;
}

.self-box {
  min-height: 110px;
  background: #dbeafe;
}

.context-box {
  cursor: context-menu;
  background: #dcfce7;
}
</style>
