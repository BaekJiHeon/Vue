<script setup>
defineProps({
  query: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update-query'])

function updateQuery(event) {
  emit('update-query', event.target.value)
}
</script>

<template>
  <div class="search-bar">
    <label for="weather-search"> 도시 검색</label>
    <input id="weather-search" :value="query" placeholder="도시명을 입력하세요" @input="updateQuery" />
  </div>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
}

input {
  flex: 1;
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}
</style>
