<script setup>
import { storeToRefs } from 'pinia'
import { RouterLink, RouterView } from 'vue-router'
import UnitToggler from '@/components/UnitToggler.vue'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()
const { isLoggedIn, username } = storeToRefs(authStore)

function logout() {
  authStore.logout()
}
</script>

<template>
  <header class="app-header">
    <h1>SKALA-VUE Project</h1>
    <nav>
      <RouterLink to="/">SampleOne</RouterLink>
      <RouterLink to="/sample-two">SampleTwo</RouterLink>
      <RouterLink to="/directives">Directives</RouterLink>
      <RouterLink to="/events">Events</RouterLink>
      <RouterLink to="/forms">Forms & Style</RouterLink>
      <RouterLink to="/weather">Weather</RouterLink>
      <RouterLink to="/composition">Composition API</RouterLink>
      <RouterLink to="/computed-watch">Computed & Watch</RouterLink>
      <RouterLink to="/components">Components</RouterLink>
      <RouterLink to="/props-emits">Props & Emits</RouterLink>
      <RouterLink to="/slots">Slots</RouterLink>
      <RouterLink to="/weather-components">Weather Components</RouterLink>
      <RouterLink to="/weather-router">Weather Router</RouterLink>
      <RouterLink to="/router-playground">Router Playground</RouterLink>
      <RouterLink to="/router-guard">Navigation Guard</RouterLink>
      <RouterLink to="/pinia">Pinia</RouterLink>
      <RouterLink v-if="!isLoggedIn" to="/login">Login</RouterLink>
      <RouterLink v-else to="/account">{{ username }} 계정</RouterLink>
      <RouterLink to="/axios-weather">Axios Weather</RouterLink>
      <RouterLink to="/axios-json">Axios JSON</RouterLink>
      <RouterLink to="/ui-library">UI Library</RouterLink>
      <RouterLink to="/pixel-globe">Pixel Globe</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </nav>
    <div class="header-tools">
      <UnitToggler />
      <button v-if="isLoggedIn" type="button" @click="logout">로그아웃</button>
    </div>
  </header>

  <RouterView />
</template>

<style scoped>
.app-header {
  padding: 20px;
  text-align: center;
}

nav {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  max-width: 1200px;
  justify-content: center;
  gap: 10px;
  margin: 12px auto 0;
}

nav a {
  display: flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  padding: 8px;
  border: 2px solid transparent;
  border-radius: 8px;
  color: #42b883;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  text-decoration: none;
}

nav a.router-link-exact-active {
  border-color: #2563eb;
  color: #35495e;
}

.header-tools {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 14px;
}

.header-tools > button {
  padding: 7px 11px;
  border: 1px solid #fca5a5;
  border-radius: 8px;
  background: white;
  color: #b91c1c;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 900px) {
  nav {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
