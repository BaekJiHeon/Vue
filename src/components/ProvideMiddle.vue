<script setup>
import ProvideGrandChild from './ProvideGrandChild.vue'
</script>

<template>
  <div class="middle">
    <p>중간 컴포넌트: 테마 데이터를 전달받지 않아도 됩니다.</p>
    <ProvideGrandChild />
  </div>
</template>

<style scoped>
.middle {
  padding: 12px;
  border: 1px dashed #94a3b8;
}
</style>
