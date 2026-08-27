<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '입력값',
  },
})

defineEmits(['update:modelValue'])
</script>

<template>
  <label class="base-input">
    {{ label }}
    <input :value="modelValue" @input="$emit('update:modelValue', $event.target.value)" />
  </label>
</template>

<style scoped>
.base-input {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 6px;
}

input {
  padding: 7px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}
</style>
