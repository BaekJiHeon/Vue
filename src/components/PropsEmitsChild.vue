<script setup>
defineProps({
  parentData: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update-request'])

function sendNotification() {
  emit('update-request', 'Child에서 가공한 새로운 데이터')
}
</script>

<template>
  <div class="child-container">
    <h3>하위 컴포넌트 (Child)</h3>
    <p>
      수신된 Props 데이터: <strong>{{ parentData }}</strong>
    </p>
    <button @click="sendNotification">상위 컴포넌트로 갱신 요청 (Emit)</button>
  </div>
</template>

<style scoped>
.child-container {
  padding: 16px;
  border: 1px solid #93c5fd;
  border-radius: 8px;
  background: #eff6ff;
}

button {
  padding: 8px 12px;
  border: 0;
  border-radius: 6px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
</style>
