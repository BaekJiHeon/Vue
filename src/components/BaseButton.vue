<script setup>
defineProps({
  label: {
    type: String,
    default: '버튼',
  },
})

defineEmits(['click'])
</script>

<template>
  <button class="base-button" @click="$emit('click')">
    <slot>{{ label }}</slot>
  </button>
</template>

<style scoped>
.base-button {
  margin: 6px;
  padding: 8px 14px;
  border: 0;
  border-radius: 6px;
  background: #42b883;
  color: white;
  cursor: pointer;
}
</style>
