<script setup>
const welcomeMessage = 'Welcome to Skala-Vue'
</script>

<template>
  <div class="practice-section">
    <h2>{{ welcomeMessage }}</h2>
    <p>{{ welcomeMessage.toUpperCase() }}</p>
    <p>{{ 'Random number: ' + Math.ceil(Math.random() * 100) }}</p>
  </div>
</template>

<style scoped>
.practice-section {
  max-width: 640px;
  margin: 0 auto;
  padding: 24px;
  border: 1px solid #d8dee9;
  border-radius: 12px;
}
</style>
