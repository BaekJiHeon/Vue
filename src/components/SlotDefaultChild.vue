<template>
  <div class="base-card">
    <slot>
      <p>기본 콘텐츠 영역입니다.</p>
    </slot>
  </div>
</template>

<style scoped>
.base-card {
  margin: 10px 0;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}
</style>
