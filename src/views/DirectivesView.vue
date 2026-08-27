<script setup>
import { ref } from 'vue'
import logoImgSrc from '@/assets/logo.svg'

// v-html / v-text
const content = '안녕하세요! <strong>Skala-Vue</strong> 강의입니다.'
const inputValue = ref('')
const message = ref('')

function showMessage() {
  message.value = inputValue.value
}

// v-bind
const dynamicUrl = 'https://www.naver.com'
const isButtonDisabled = ref(true)

// :class
const isWarning = ref(false)
const themeClass = ref('bg-dark')

// :style
const textColor = ref('purple')
const boxWidth = ref(150)
const baseBoxStyle = ref({
  backgroundColor: '#42b883',
  height: '100px',
  transition: 'all 0.3s ease',
})

// v-if / v-show
const isLogged = ref(false)
const score = ref(85)
const isVisible = ref(true)

// v-for
const fruits = ref(['사과', '바나나', '딸기'])
const user = ref({ name: '홍길동', age: 25, role: '개발자' })
const items = ref([
  { id: 'prod_101', name: '아이폰' },
  { id: 'prod_102', name: '갤럭시' },
])

// v-pre / v-once / v-memo
const memoMessage = ref('안녕하세요!')
const count = ref(1)
const name = ref('홍길동')
const age = ref(20)
</script>

<template>
  <main class="directives-page">
    <h1>Vue Directive Practice</h1>

    <section class="practice-section">
      <h2>v-html 디렉티브 학습</h2>
      <div class="example-block">
        <h3>1) HTML 문자열 출력</h3>
        <input v-model="inputValue" placeholder="HTML 문자열을 입력하세요" />
        <button @click="showMessage">v-html로 출력</button>
        <div v-html="message"></div>
        <small>신뢰하지 않는 사용자 입력을 v-html로 출력하면 XSS 위험이 있습니다.</small>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-text 디렉티브 학습</h2>
      <div class="example-block">
        <h3>1) 일반 보간법</h3>
        <p>{{ content }}</p>
      </div>
      <div class="example-block">
        <h3>2) v-text 결과</h3>
        <p v-text="'출력: ' + content"></p>
      </div>
      <div class="example-block">
        <h3>3) v-html 결과 비교</h3>
        <p v-html="'출력: ' + content"></p>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-bind 디렉티브 기본 (축약형: 콜론)</h2>
      <div class="example-block">
        <h3>1) 동적 링크 연결</h3>
        <a :href="dynamicUrl" target="_blank" rel="noreferrer">여기를 클릭하면 네이버로 이동합니다</a>
      </div>
      <div class="example-block">
        <h3>2) 동적 이미지 연결</h3>
        <img :src="logoImgSrc" alt="Vue 로고" class="vue-logo" />
      </div>
      <div class="example-block">
        <h3>3) 버튼 비활성화 제어</h3>
        <p>현재 버튼 사용 불가능 상태: {{ isButtonDisabled }}</p>
        <button :disabled="isButtonDisabled">동의해야 클릭할 수 있는 버튼</button>
        <button @click="isButtonDisabled = !isButtonDisabled">위 버튼 잠금 해제/토글하기</button>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-bind :class</h2>
      <div class="example-block">
        <h3>1) 객체 형식 클래스 바인딩</h3>
        <p :class="{ 'text-danger': isWarning }">현재 경고 상태: {{ isWarning }}</p>
        <button @click="isWarning = !isWarning">경고 상태 토글</button>
      </div>
      <div class="example-block">
        <h3>2) 배열 형식 클래스 바인딩</h3>
        <div :class="[themeClass, isWarning ? 'border-red' : 'border-gray']">조건에 따라 클래스가 조립되는 박스입니다.</div>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-bind :style</h2>
      <div class="example-block">
        <h3>1) 인라인 스타일 변수 조작</h3>
        <p :style="{ color: textColor, fontWeight: 'bold' }">이 글자의 색상은 실시간으로 바뀝니다.</p>
        <button @click="textColor = textColor === 'purple' ? 'blue' : 'purple'">글자 색상 토글</button>
      </div>
      <div class="example-block">
        <h3>2) 다중 스타일 객체 조립</h3>
        <label>박스 가로 크기(px): <input v-model.number="boxWidth" type="number" step="50" /></label>
        <div :style="[baseBoxStyle, { width: boxWidth + 'px' }]">
          <p>가로 크기: {{ boxWidth }}px</p>
        </div>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-bind same-name shorthand</h2>
      <div class="example-block">
        <h3>1) 속성명과 변수명이 같은 경우</h3>
        <div :id="'user-profile-card'" class="shorthand-card">
          <img :src="logoImgSrc" alt="Vue 로고" class="small-logo" />
          <code>:id, :src처럼 속성명과 변수명이 같으면 :src 형태로 줄일 수 있습니다.</code>
        </div>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-if / v-else-if / v-else</h2>
      <div class="example-block">
        <h3>1) 로그인 상태 스위치</h3>
        <p v-if="isLogged">환영합니다! 회원 전용 화면입니다.</p>
        <p v-else>로그인이 필요합니다. 먼저 로그인해 주세요.</p>
        <button @click="isLogged = !isLogged">
          {{ isLogged ? '로그아웃 하기' : '로그인 하기' }}
        </button>
      </div>
      <div class="example-block">
        <h3>2) 점수별 등급 측정</h3>
        <label>현재 점수: <input v-model.number="score" type="number" min="0" max="100" step="5" /></label>
        <div v-if="score >= 90" class="grade-a">A 학점</div>
        <div v-else-if="score >= 80" class="grade-b">B 학점</div>
        <div v-else-if="score >= 70" class="grade-c">C 학점</div>
        <div v-else class="grade-f">F 학점</div>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-show</h2>
      <div class="example-block">
        <h3>1) 화면 표시 여부 토글</h3>
        <button @click="isVisible = !isVisible">화면 토글하기</button>
        <div v-show="isVisible" class="show-box">
          <p>v-show 상자</p>
          <p>false가 되면 DOM은 남고 display: none이 적용됩니다.</p>
        </div>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-for</h2>
      <div class="example-block">
        <h3>1) 배열 렌더링</h3>
        <ul>
          <li v-for="(fruit, index) in fruits" :key="fruit">{{ index + 1 }}번 과일: {{ fruit }}</li>
        </ul>
      </div>
      <div class="example-block">
        <h3>2) 객체 렌더링</h3>
        <ul>
          <li v-for="(value, key, index) in user" :key="key">[{{ index }}] {{ key }}: {{ value }}</li>
        </ul>
      </div>
      <div class="example-block">
        <h3>3) 배열 내 객체 렌더링</h3>
        <ul>
          <li v-for="(item, index) in items" :key="item.id">[{{ index }}] {{ item.name }}</li>
        </ul>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-pre / v-cloak / v-once</h2>
      <div class="example-block">
        <h3>1) v-pre: 원본 템플릿 출력</h3>
        <p>일반 출력: {{ memoMessage }}</p>
        <p v-pre>v-pre 출력: {{ memoMessage }}</p>
      </div>
      <div class="example-block">
        <h3>2) v-cloak: 렌더링 전 깜빡임 방지</h3>
        <div v-cloak class="cloak-box">v-cloak: {{ memoMessage }}</div>
      </div>
      <div class="example-block">
        <h3>3) v-once: 최초 값 고정</h3>
        <p>일반 변수 (실시간): {{ count }}</p>
        <p v-once>v-once 변수 (최초 고정): {{ count }}</p>
        <button @click="count++">숫자 증가</button>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-memo</h2>
      <div class="example-block">
        <h3>1) name이 바뀔 때만 영역 갱신</h3>
        <div v-memo="[name]" class="memo-box">
          <p>v-memo 적용 영역 (기준: name)</p>
          <p>이름: {{ name }}</p>
          <p>나이: {{ age }} (name이 바뀌어야 영역이 갱신됨)</p>
        </div>
        <button @click="name = name === '홍길동' ? '이순신' : '홍길동'">이름 변경</button>
        <button @click="age++">나이 한 살 추가</button>
      </div>
    </section>
  </main>
</template>

<style>
[v-cloak] {
  display: none !important;
}
</style>

<style scoped>
.directives-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.intro,
small {
  color: #64748b;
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

button:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}

.vue-logo {
  display: block;
  width: 70px;
  margin: 10px 0;
}

.small-logo {
  width: 40px;
  vertical-align: middle;
  margin-right: 10px;
}

.highlight,
.text-danger,
.grade-a {
  color: red;
  font-weight: bold;
}

.bg-dark {
  padding: 15px;
  background: #333;
  color: white;
}

.border-red {
  border: 3px solid red;
}

.border-gray {
  border: 3px solid #ccc;
}

.shorthand-card,
.memo-box {
  padding: 12px;
  border: 1px solid #42b883;
}

.show-box {
  margin-top: 10px;
  padding: 10px;
  border-radius: 5px;
  background: #3498db;
  color: white;
}

.grade-b {
  color: blue;
}

.grade-c {
  color: orange;
}

.grade-f {
  color: red;
  font-weight: bold;
}
</style>
