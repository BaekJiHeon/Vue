<script setup>
import { ref } from 'vue'

// v-model 기본 예제
const text1 = ref('')
const text2 = ref('')

// HTML form 요소별 v-model 예제
const comment = ref('')
const isAgreed = ref(false)
const favoriteFruits = ref([])
const gender = ref('')
const selectedCar = ref('')

// v-model modifiers 예제
const lazyText = ref('')
const age = ref('')
const userEmail = ref('')
const price = ref('')
</script>

<template>
  <main class="form-page">
    <h1>Vue Form Handling & Style</h1>

    <section class="practice-section">
      <h2>v-model 양방향 데이터 바인딩</h2>
      <div class="example-block">
        <h3>1) v-model 축약 문법 (양방향)</h3>
        <input v-model="text1" type="text" placeholder="여기에 입력하세요" />
        <p>
          입력된 값: <strong>{{ text1 }}</strong>
        </p>
      </div>
      <div class="example-block">
        <h3>2) v-model의 내부 작동 원리</h3>
        <input :value="text2" type="text" placeholder="원리 파악용 입력창" @input="(e) => (text2 = e.target.value)" />
        <p>
          입력된 값: <strong>{{ text2 }}</strong>
        </p>
      </div>
    </section>

    <section class="practice-section">
      <h2>모든 HTML Form 요소와 v-model 매핑</h2>
      <div class="example-block">
        <h3>1) Textarea (장문 텍스트)</h3>
        <textarea v-model="comment" placeholder="의견을 남겨주세요"></textarea>
        <p>데이터 상태: {{ comment }}</p>
      </div>
      <div class="example-block">
        <h3>2) 단일 Checkbox (동의 여부)</h3>
        <label><input v-model="isAgreed" type="checkbox" /> 약관에 동의합니다.</label>
        <p>데이터 상태: {{ isAgreed }}</p>
      </div>
      <div class="example-block">
        <h3>3) 다중 Checkbox (배열에 저장)</h3>
        <label><input v-model="favoriteFruits" type="checkbox" value="사과" /> 사과</label>
        <label><input v-model="favoriteFruits" type="checkbox" value="바나나" /> 바나나</label>
        <label><input v-model="favoriteFruits" type="checkbox" value="딸기" /> 딸기</label>
        <p>데이터 상태: {{ favoriteFruits }}</p>
        <h4>선택한 과일 리스트</h4>
        <ul>
          <li v-for="(fruit, index) in favoriteFruits" :key="fruit">{{ index + 1 }}. {{ fruit }}</li>
        </ul>
      </div>
      <div class="example-block">
        <h3>4) Radio (단일 선택)</h3>
        <label><input v-model="gender" type="radio" value="남성" /> 남성</label>
        <label><input v-model="gender" type="radio" value="여성" /> 여성</label>
        <p>데이터 상태: {{ gender }}</p>
      </div>
      <div class="example-block">
        <h3>5) Select (드롭다운 선택)</h3>
        <select v-model="selectedCar">
          <option value="">-- 선택하세요 --</option>
          <option value="tesla">테슬라</option>
          <option value="hyundai">현대자동차</option>
          <option value="bmw">BMW</option>
        </select>
        <p>데이터 상태: {{ selectedCar }}</p>
      </div>
    </section>

    <section class="practice-section">
      <h2>v-model 수식어(Modifiers)</h2>
      <div class="example-block">
        <h3>1) .lazy (change 이벤트 시점 반영)</h3>
        <input v-model.lazy="lazyText" type="text" placeholder="입력 후 Enter 또는 외부 클릭" />
        <p>
          확정된 값: <strong>{{ lazyText }}</strong>
        </p>
      </div>
      <div class="example-block">
        <h3>2) .number (Number 타입 자동 형변환)</h3>
        <input v-model.number="age" type="text" placeholder="나이를 입력하세요" />
        <p>
          입력된 값: <strong>{{ age }}</strong>
        </p>
        <p>
          데이터 타입: <strong>{{ typeof age }}</strong>
        </p>
      </div>
      <div class="example-block">
        <h3>3) .trim (양끝 공백 자동 제거)</h3>
        <input v-model.trim="userEmail" type="text" placeholder="앞뒤 공백을 포함해 입력해 보세요" />
        <p>
          공백 제거된 값: <strong>"{{ userEmail }}"</strong>
        </p>
        <p>
          문자열 길이: <strong>{{ userEmail.length }}</strong>
        </p>
      </div>
      <div class="example-block">
        <h3>4) Chaining (.trim.number)</h3>
        <input v-model.trim.number="price" type="text" placeholder="공백과 숫자를 섞어 입력해 보세요" />
        <p>
          처리된 값: <strong>"{{ price }}"</strong>
        </p>
        <p>
          데이터 타입: <strong>{{ typeof price }}</strong>
        </p>
      </div>
    </section>

    <section class="practice-section">
      <h2>Scoped 스타일 및 외부 CSS 활용</h2>
      <div class="example-block">
        <h3>1) Scoped 스타일</h3>
        <p class="title">이 글자는 이 컴포넌트 내부에서만 빨간색이 됩니다.</p>
      </div>
      <div class="example-block">
        <h3>2) 외부 CSS</h3>
        <button class="btn-external">외부 CSS에서 불러온 버튼 스타일</button>
      </div>
    </section>
  </main>
</template>

<style scoped>
.form-page {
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

input,
textarea,
select {
  margin: 6px;
  padding: 8px;
}

textarea {
  display: block;
  min-width: 280px;
  min-height: 80px;
}

label {
  margin-right: 12px;
}

.title {
  color: #ff7675;
  font-size: 18px;
  font-weight: bold;
}
</style>

<style>
@import '@/assets/challenge.css';
</style>
