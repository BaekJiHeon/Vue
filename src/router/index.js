import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/sample-two',
      name: 'sample-two',
      component: () => import('../components/practices/basic/SampleTwo.vue'),
    },
    {
      path: '/directives',
      name: 'directives',
      component: () => import('../views/DirectivesView.vue'),
    },
    {
      path: '/events',
      name: 'events',
      component: () => import('../views/EventHandlingView.vue'),
    },
    {
      path: '/forms',
      name: 'forms',
      component: () => import('../views/FormStyleView.vue'),
    },
    {
      path: '/weather',
      name: 'weather',
      component: () => import('../views/WeatherMockupView.vue'),
    },
    {
      path: '/composition',
      name: 'composition',
      component: () => import('../views/CompositionStateView.vue'),
    },
    {
      path: '/computed-watch',
      name: 'computed-watch',
      component: () => import('../views/ComputedWatchView.vue'),
    },
    {
      path: '/components',
      name: 'components',
      component: () => import('../views/ComponentLifecycleView.vue'),
    },
    {
      path: '/props-emits',
      name: 'props-emits',
      component: () => import('../views/PropsEmitsView.vue'),
    },
    {
      path: '/slots',
      name: 'slots',
      component: () => import('../views/SlotsView.vue'),
    },
    {
      path: '/weather-components',
      name: 'weather-components',
      component: () => import('../views/WeatherComponentsView.vue'),
    },
    {
      path: '/weather-router',
      name: 'weather-router',
      component: () => import('../views/WeatherHomeView.vue'),
    },
    {
      path: '/weather-router/about',
      name: 'weather-router-about',
      component: () => import('../views/WeatherAboutView.vue'),
    },
    {
      path: '/weather/:cityId',
      name: 'weather-detail',
      component: () => import('../views/WeatherDetailView.vue'),
    },
    {
      path: '/router-playground',
      name: 'router-playground',
      component: () => import('../views/RouterPlaygroundView.vue'),
    },
    {
      path: '/router-guard',
      name: 'router-guard',
      component: () => import('../views/RouterGuardView.vue'),
      meta: { isAuth: false },
    },
    {
      path: '/pinia',
      name: 'pinia',
      component: () => import('../views/PiniaView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/account',
      name: 'account',
      component: () => import('../views/AccountView.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/axios-weather',
      name: 'axios-weather',
      component: () => import('../views/AxiosWeatherView.vue'),
    },
    {
      path: '/axios-json',
      name: 'axios-json',
      component: () => import('../views/AxiosJsonView.vue'),
    },
    {
      path: '/ui-library',
      name: 'ui-library',
      component: () => import('../views/UiLibraryView.vue'),
    },
    {
      path: '/pixel-globe',
      name: 'pixel-globe',
      component: () => import('../views/PixelGlobeView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
})

// 193~194쪽: 전역 네비게이션 가드. 실습에서는 모든 이동을 허용하고
// 이동 전/후 로그를 남겨 to, from의 차이를 확인할 수 있게 했습니다.
router.beforeEach((to, from) => {
  console.log(`[beforeEach] ${from.fullPath} -> ${to.fullPath}`, {
    isAuth: to.meta.isAuth,
  })

  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.name === 'login' && authStore.isLoggedIn) {
    return { name: 'account' }
  }

  return true
})

router.afterEach((to, from) => {
  console.log(`[afterEach] ${from.fullPath} -> ${to.fullPath}`)
})

export default router
