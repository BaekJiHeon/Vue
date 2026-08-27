<script setup>
import WeatherParent from '@/components/WeatherParent.vue'
</script>

<template>
  <main class="weather-components-page">
    <h1>Weather Component 분리 과제</h1>
    <p>Parent, DashboardCard, SearchBar, WeatherCard로 기능을 분리했습니다.</p>
    <WeatherParent />
  </main>
</template>

<style scoped>
.weather-components-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}
</style>
