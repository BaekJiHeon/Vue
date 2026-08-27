<script setup>
import { storeToRefs } from 'pinia'
import { useCounterStore } from '@/stores/counter'

const counterStore = useCounterStore()
const { count, doubleCount } = storeToRefs(counterStore)
const { increment } = counterStore
</script>

<template>
  <section class="counter-card">
    <p class="eyebrow">StoreCounter.vue</p>
    <h2>Counter Store</h2>
    <div class="counter-values">
      <p>
        원본 카운트(state): <strong>{{ count }}</strong>
      </p>
      <p>
        2배 연산(getter): <strong>{{ doubleCount }}</strong>
      </p>
    </div>
    <button type="button" @click="increment">숫자 1 증가 (action)</button>
  </section>
</template>

<style scoped>
.counter-card {
  padding: 22px;
  border: 1px solid #c7d2fe;
  border-radius: 14px;
  background: #f8fafc;
}

.eyebrow {
  margin: 0 0 6px;
  color: #4f46e5;
  font-size: 0.85rem;
  font-weight: 700;
}

.counter-values {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 18px 0;
}

.counter-values p {
  margin: 0;
  padding: 14px;
  border-radius: 9px;
  background: white;
}

.counter-values strong {
  color: #4338ca;
  font-size: 1.3rem;
}

button {
  padding: 9px 13px;
  border: 0;
  border-radius: 8px;
  background: #4f46e5;
  color: white;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 560px) {
  .counter-values {
    grid-template-columns: 1fr;
  }
}
</style>
