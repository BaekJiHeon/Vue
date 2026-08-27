<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'

const cities = [
  { id: 'seoul', name: 'Seoul', country: '대한민국', x: 75, y: 35, left: '75%', top: '35%', labelX: '18px', labelY: '-26px', weather: '맑음 · 28℃', lat: '37.5665° N', lon: '126.9780° E' },
  { id: 'tokyo', name: 'Tokyo', country: '일본', x: 78, y: 36, left: '78%', top: '36%', labelX: '18px', labelY: '15px', weather: '구름 · 25℃', lat: '35.6762° N', lon: '139.6503° E' },
  { id: 'london', name: 'London', country: '영국', x: 50, y: 30, left: '50%', top: '30%', labelX: '-76px', labelY: '-28px', weather: '비 · 17℃', lat: '51.5072° N', lon: '0.1276° W' },
  { id: 'new-york', name: 'New York', country: '미국', x: 35, y: 34, left: '35%', top: '34%', labelX: '-92px', labelY: '16px', weather: '맑음 · 21℃', lat: '40.7128° N', lon: '74.0060° W' },
  { id: 'paris', name: 'Paris', country: '프랑스', x: 51, y: 31, left: '51%', top: '31%', labelX: '18px', labelY: '13px', weather: '맑음 · 19℃', lat: '48.8566° N', lon: '2.3522° E' },
  { id: 'toronto', name: 'Toronto', country: '캐나다', x: 34, y: 33, left: '34%', top: '33%', labelX: '-84px', labelY: '-30px', weather: '흐림 · 16℃', lat: '43.6532° N', lon: '79.3832° W' },
  { id: 'dubai', name: 'Dubai', country: '아랍에미리트', x: 61, y: 40, left: '61%', top: '40%', labelX: '17px', labelY: '-25px', weather: '맑음 · 34℃', lat: '25.2048° N', lon: '55.2708° E' },
  { id: 'singapore', name: 'Singapore', country: '싱가포르', x: 71, y: 50, left: '71%', top: '50%', labelX: '17px', labelY: '15px', weather: '비 · 30℃', lat: '1.3521° N', lon: '103.8198° E' },
  { id: 'sydney', name: 'Sydney', country: '호주', x: 80, y: 63, left: '80%', top: '63%', labelX: '17px', labelY: '14px', weather: '바람 · 22℃', lat: '33.8688° S', lon: '151.2093° E' },
  { id: 'saopaulo', name: 'São Paulo', country: '브라질', x: 41, y: 59, left: '41%', top: '59%', labelX: '-99px', labelY: '14px', weather: '구름 · 23℃', lat: '23.5505° S', lon: '46.6333° W' },
]

const selectedCity = ref(cities[0])
const animationPhase = ref('idle')
const isRotating = ref(true)
const flightKey = ref(0)
let startTimer
let phaseTimer
let finishTimer

const isAnimating = computed(() => animationPhase.value !== 'idle')
const isShooting = computed(() => animationPhase.value === 'shooting')
const isSwinging = computed(() => animationPhase.value === 'swinging')

const swingPath = computed(() => {
  const target = selectedCity.value
  const controlX = Math.round((8 + target.x) / 2)
  const controlY = Math.max(7, Math.round(target.y * 0.16))
  return `M 8 0 Q ${controlX} ${controlY} ${target.x} ${target.y}`
})

const webRibs = computed(() => {
  const target = selectedCity.value
  const controlX = Math.round((8 + target.x) / 2)
  const controlY = Math.max(7, Math.round(target.y * 0.16))

  return [0.2, 0.34, 0.48, 0.62, 0.76, 0.88].map((progress, index) => {
    const inverse = 1 - progress
    const x = inverse * inverse * 8 + 2 * inverse * progress * controlX + progress * progress * target.x
    const y = 2 * inverse * progress * controlY + progress * progress * target.y
    const tangentX = 2 * inverse * (controlX - 8) + 2 * progress * (target.x - controlX)
    const tangentY = 2 * inverse * controlY + 2 * progress * (target.y - controlY)
    const tangentLength = Math.hypot(tangentX, tangentY) || 1
    const halfWidth = 0.75 + index * 0.07
    const normalX = (-tangentY / tangentLength) * halfWidth
    const normalY = (tangentX / tangentLength) * halfWidth

    return {
      d: `M ${x - normalX} ${y - normalY} L ${x + normalX} ${y + normalY}`,
      delay: `${0.18 + index * 0.065}s`,
    }
  })
})

const heroFlightStyle = computed(() => {
  const target = selectedCity.value
  return {
    '--target-left': target.left,
    '--target-top': target.top,
    '--swing-left': `${Math.round(8 + (target.x - 8) * 0.24)}%`,
    '--swing-top': `${Math.max(8, Math.round(target.y * 0.55))}%`,
    '--mid-left': `${Math.round(8 + (target.x - 8) * 0.58)}%`,
    '--mid-top': `${Math.max(14, Math.round(target.y * 0.2))}%`,
    '--swing-right': `${Math.round(8 + (target.x - 8) * 0.82)}%`,
    '--swing-right-top': `${Math.max(12, Math.round(target.y * 0.7))}%`,
  }
})

function selectCity(city) {
  selectedCity.value = city
  animationPhase.value = 'idle'
  clearFlightTimers()
  flightKey.value += 1

  startTimer = window.setTimeout(() => {
    animationPhase.value = 'shooting'
    phaseTimer = window.setTimeout(() => {
      animationPhase.value = 'swinging'
      finishTimer = window.setTimeout(finishSwing, 1900)
    }, 720)
  }, 40)
}

function finishSwing() {
  window.clearTimeout(finishTimer)
  animationPhase.value = 'idle'
}

function handleHeroAnimationEnd(event) {
  if (event.target === event.currentTarget && event.animationName === 'hero-swing') {
    finishSwing()
  }
}

function toggleRotation() {
  isRotating.value = !isRotating.value
}

function clearFlightTimers() {
  window.clearTimeout(startTimer)
  window.clearTimeout(phaseTimer)
  window.clearTimeout(finishTimer)
}

onBeforeUnmount(clearFlightTimers)
</script>

<template>
  <main class="pixel-globe-page">
    <section class="globe-intro">
      <div>
        <p class="eyebrow">PIXEL WEATHER ATLAS</p>
        <h1>지구본에서 도시를 선택하세요</h1>
        <p class="intro-copy">도시 핀을 누르면 픽셀 히어로가 웹을 타고 해당 도시로 이동합니다.</p>
      </div>
      <div class="live-status" aria-live="polite">
        <span class="status-dot"></span>
        <span>{{ selectedCity.name }} 연결됨</span>
      </div>
    </section>

    <section class="atlas-layout">
      <div class="globe-panel">
        <div class="panel-label">WORLD / 01</div>
        <div class="globe-toolbar">
          <span class="rotation-readout"><i></i> ROTATION 360° / LIVE</span>
          <button type="button" class="rotation-toggle" @click="toggleRotation">
            {{ isRotating ? 'PAUSE ROTATION' : 'RESUME ROTATION' }}
          </button>
        </div>
        <div class="globe-stage">
          <div class="star-field" aria-hidden="true"></div>
          <div class="orbit orbit-one"></div>
          <div class="orbit orbit-two"></div>
          <div class="satellite satellite-one" aria-hidden="true"><span></span></div>
          <div class="satellite satellite-two" aria-hidden="true"><span></span></div>

          <div class="globe" :class="{ paused: !isRotating }" aria-label="도시 선택용 3D 픽셀 지구본">
            <div class="atmosphere"></div>
            <div class="globe-surface">
              <div class="globe-latitudes">
                <span v-for="line in 5" :key="`latitude-${line}`" :style="{ top: `${line * 18}%` }"></span>
              </div>
              <div class="globe-longitudes">
                <span v-for="line in 7" :key="`longitude-${line}`" :style="{ left: `${line * 14}%` }"></span>
              </div>
              <div class="land land-one"></div>
              <div class="land land-two"></div>
              <div class="land land-three"></div>
              <div class="land land-four"></div>
              <div class="land land-five"></div>
              <div class="radar-sweep"></div>

              <button
                v-for="city in cities"
                :key="city.id"
                type="button"
                class="city-pin"
                :class="{ selected: selectedCity.id === city.id }"
                :style="{ left: city.left, top: city.top, '--label-x': city.labelX, '--label-y': city.labelY }"
                :aria-label="`${city.name} 선택`"
                @click="selectCity(city)"
              >
                <span class="pin-dot"></span>
                <span class="pin-label">{{ city.name }}</span>
              </button>
            </div>
          </div>

          <svg v-if="isAnimating" :key="flightKey" class="swing-web" :class="{ retracting: isSwinging }" viewBox="0 0 100 100" aria-hidden="true">
            <path :d="swingPath" class="web-glow" pathLength="1" />
            <path :d="swingPath" class="web-strand" pathLength="1" />
            <path v-for="(rib, index) in webRibs" :key="`web-rib-${index}`" :d="rib.d" class="web-rib" pathLength="1" :style="{ '--rib-delay': rib.delay }" />
            <g :transform="`translate(${selectedCity.x} ${selectedCity.y})`">
              <g class="web-anchor">
                <circle r="2.2" />
                <path d="M -3 0 H 3 M 0 -3 V 3 M -2.2 -2.2 L 2.2 2.2 M 2.2 -2.2 L -2.2 2.2" />
              </g>
            </g>
          </svg>

          <div
            v-if="isAnimating"
            :key="`hero-${flightKey}`"
            class="hero-flight"
            :class="{ shooting: isShooting, swinging: isSwinging }"
            :style="heroFlightStyle"
            @animationend="handleHeroAnimationEnd"
          >
            <span v-if="isShooting" class="web-shot-flash" aria-hidden="true"></span>
            <svg class="pixel-hero" viewBox="0 0 64 96" role="img" :aria-label="`${selectedCity.name}로 이동하는 픽셀 거미 히어로`" shape-rendering="geometricPrecision">
              <g class="hero-leg hero-leg-back">
                <path d="M35 61 L48 67 L57 82 L51 88 L40 77 L31 70 Z" fill="#0f172a" />
                <path d="M38 65 L47 70 L53 81 L49 83 L39 74 L33 69 Z" fill="#1d4ed8" />
                <path d="M50 80 L59 86 L55 92 L46 87 Z" fill="#dc2626" />
              </g>
              <g class="hero-arm hero-arm-back">
                <path d="M43 38 L53 23 L61 27 L54 45 L47 52 L39 47 Z" fill="#0f172a" />
                <path d="M45 39 L54 27 L58 29 L52 42 L46 48 L42 45 Z" fill="#dc2626" />
                <path d="M56 24 L63 20 L64 27 L59 31 Z" fill="#ef4444" />
              </g>
              <g class="hero-torso">
                <path d="M21 34 L43 34 L51 45 L48 63 L40 70 L23 68 L14 59 L13 44 Z" fill="#0f172a" />
                <path d="M24 37 L40 37 L46 46 L44 61 L38 66 L25 64 L18 57 L17 46 Z" fill="#dc2626" />
                <path d="M17 46 L25 40 L27 64 L23 64 L18 57 Z" fill="#1d4ed8" />
                <path d="M47 46 L40 40 L38 66 L44 61 Z" fill="#1d4ed8" />
                <path d="M31 40 L33 40 L33 57 L31 57 Z M27 47 L37 47 L37 49 L27 49 Z" fill="#111827" />
                <path d="M31 48 L27 52 L29 54 L32 52 L35 54 L37 52 L33 48 Z" fill="#020617" />
                <path d="M28 52 L24 55 M36 52 L40 55 M29 55 L25 59 M35 55 L39 59" fill="none" stroke="#020617" stroke-width="2" />
              </g>
              <g class="hero-leg hero-leg-front">
                <path d="M27 63 L30 72 L22 87 L13 84 L16 69 L20 62 Z" fill="#0f172a" />
                <path d="M25 66 L27 72 L20 83 L16 81 L19 70 L21 65 Z" fill="#1d4ed8" />
                <path d="M14 79 L22 85 L17 93 L7 88 Z" fill="#dc2626" />
              </g>
              <g class="hero-arm hero-arm-front">
                <path d="M21 38 L12 29 L5 42 L0 39 L7 22 L14 21 L27 41 Z" fill="#0f172a" />
                <path d="M20 40 L13 31 L7 42 L3 39 L9 25 L13 25 L24 42 Z" fill="#dc2626" />
                <path d="M1 36 L7 41 L3 47 L0 45 Z" fill="#ef4444" />
              </g>
              <g class="hero-head">
                <path d="M22 3 L42 3 L51 13 L49 28 L41 37 L24 37 L15 29 L13 14 Z" fill="#0f172a" />
                <path d="M24 7 L40 7 L47 15 L45 26 L39 33 L25 33 L19 27 L17 15 Z" fill="#dc2626" />
                <path d="M20 14 L29 12 L27 24 L20 21 Z" fill="#f8fafc" stroke="#020617" stroke-width="2" />
                <path d="M44 14 L35 12 L37 24 L44 21 Z" fill="#f8fafc" stroke="#020617" stroke-width="2" />
                <path d="M32 7 V33 M18 17 H46 M20 26 H44 M23 10 L18 17 L23 26 M41 10 L46 17 L41 26" fill="none" stroke="#7f1d1d" stroke-width="1.5" />
                <path d="M27 5 L32 9 L37 5" fill="none" stroke="#fb7185" stroke-width="2" />
              </g>
            </svg>
          </div>
          <div v-if="isSwinging" :key="`arrival-${flightKey}`" class="arrival-burst" :style="{ left: selectedCity.left, top: selectedCity.top }" aria-hidden="true"></div>
        </div>

        <div class="globe-footer">
          <span>CLICK TO TRAVEL</span>
          <span>LAT {{ selectedCity.lat }} / LON {{ selectedCity.lon }}</span>
        </div>
      </div>

      <aside class="city-panel">
        <div class="panel-label">SELECTED CITY</div>
        <p class="city-kicker">현재 선택</p>
        <h2>{{ selectedCity.name }}</h2>
        <p class="city-country">{{ selectedCity.country }}</p>

        <div class="city-weather">
          <span>WEATHER</span>
          <strong>{{ selectedCity.weather }}</strong>
        </div>

        <div class="city-list" aria-label="도시 목록">
          <button v-for="city in cities" :key="`list-${city.id}`" type="button" :class="{ selected: selectedCity.id === city.id }" @click="selectCity(city)">
            <span class="list-marker"></span>
            <span>{{ city.name }}</span>
            <span class="list-arrow">→</span>
          </button>
        </div>

        <p class="interaction-note">도시를 선택하면 웹 이동 애니메이션이 시작됨.</p>
      </aside>
    </section>
  </main>
</template>

<style scoped>
.pixel-globe-page {
  max-width: 1180px;
  margin: 0 auto;
  padding: 34px 24px 60px;
  color: #dbeafe;
  background: #07111f;
}

.globe-intro,
.atlas-layout,
.globe-footer,
.city-weather,
.city-list button,
.live-status,
.rotation-toggle {
  border: 1px solid #28415c;
}

.globe-intro {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  background: #0b1728;
}

.eyebrow,
.panel-label,
.city-kicker,
.globe-footer,
.city-weather span {
  color: #5eead4;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

h1,
h2,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 8px;
  color: #f8fafc;
  font-size: clamp(1.8rem, 4vw, 3.2rem);
  letter-spacing: -0.04em;
}

.eyebrow,
.city-kicker {
  margin-bottom: 9px;
}

.intro-copy {
  max-width: 560px;
  margin-bottom: 0;
  color: #94a3b8;
}

.live-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  padding: 10px 12px;
  color: #a7f3d0;
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.status-dot {
  width: 8px;
  height: 8px;
  background: #34d399;
  box-shadow: 0 0 0 3px rgb(52 211 153 / 16%);
}

.atlas-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(270px, 0.65fr);
  margin-top: 18px;
  background: #081424;
}

.globe-panel {
  min-width: 0;
  padding: 20px;
  border-right: 1px solid #28415c;
}

.panel-label {
  margin-bottom: 18px;
}

.globe-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: -6px 0 12px;
}

.rotation-readout {
  color: #64748b;
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.12em;
}

.rotation-readout i {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: 5px;
  background: #34d399;
  box-shadow: 0 0 0 3px rgb(52 211 153 / 15%);
}

.rotation-toggle {
  padding: 7px 9px;
  background: #0b1728;
  color: #5eead4;
  font: inherit;
  font-size: 0.62rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  cursor: pointer;
}

.globe-stage {
  position: relative;
  display: grid;
  min-height: 560px;
  place-items: center;
  overflow: hidden;
  background: linear-gradient(rgb(30 64 175 / 10%) 1px, transparent 1px), linear-gradient(90deg, rgb(30 64 175 / 10%) 1px, transparent 1px), #081424;
  background-size: 32px 32px;
}

.star-field {
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(circle at 12% 18%, #fef08a 0 1px, transparent 1.5px), radial-gradient(circle at 24% 75%, #67e8f9 0 1px, transparent 1.5px),
    radial-gradient(circle at 79% 22%, #fef08a 0 1px, transparent 1.5px), radial-gradient(circle at 87% 76%, #67e8f9 0 1px, transparent 1.5px),
    radial-gradient(circle at 66% 12%, #f8fafc 0 1px, transparent 1.5px), radial-gradient(circle at 43% 84%, #f8fafc 0 1px, transparent 1.5px);
  opacity: 0.65;
  animation: stars-drift 8s steps(4, end) infinite;
}

.globe-stage::after {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 45%, transparent 35%, #081424 82%);
  content: '';
  pointer-events: none;
}

.globe {
  position: relative;
  z-index: 1;
  width: min(72vw, 470px);
  aspect-ratio: 1;
  border: 2px solid #38bdf8;
  border-radius: 50% !important;
  background: radial-gradient(circle at 34% 28%, #164e63 0, #0e7490 20%, #075985 42%, #0c2340 75%);
  box-shadow:
    inset -34px -22px 55px rgb(2 6 23 / 78%),
    inset 16px 10px 32px rgb(125 211 252 / 25%),
    0 0 35px rgb(14 165 233 / 22%);
  transform: perspective(900px) rotateX(8deg);
}

.globe::before {
  position: absolute;
  z-index: 5;
  inset: -12px;
  border: 1px solid rgb(103 232 249 / 35%);
  border-radius: 50% !important;
  box-shadow: 0 0 18px rgb(34 211 238 / 22%);
  content: '';
  pointer-events: none;
  animation: atmosphere-pulse 3s ease-in-out infinite;
}

.globe::after {
  position: absolute;
  z-index: -1;
  right: 8%;
  bottom: -54px;
  left: 8%;
  height: 42px;
  border-radius: 50% !important;
  background: #020617;
  box-shadow: 0 0 24px rgb(2 6 23 / 75%);
  content: '';
  filter: blur(8px);
  opacity: 0.8;
}

.globe.paused .globe-surface,
.globe.paused .atmosphere,
.globe.paused .radar-sweep,
.globe.paused .city-pin.selected .pin-dot {
  animation-play-state: paused;
}

.atmosphere {
  position: absolute;
  z-index: 2;
  inset: 0;
  border-radius: 50% !important;
  background: linear-gradient(112deg, transparent 20%, rgb(125 211 252 / 22%) 38%, transparent 53%);
  mix-blend-mode: screen;
  pointer-events: none;
  animation: atmosphere-sweep 5s linear infinite;
}

.globe-surface {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 50% !important;
  transform-style: preserve-3d;
  animation: globe-turn 12s ease-in-out infinite;
}

.globe-latitudes,
.globe-longitudes {
  position: absolute;
  inset: 0;
  opacity: 0.52;
}

.globe-longitudes {
  animation: meridian-spin 7s linear infinite;
}

.globe-latitudes span,
.globe-longitudes span {
  position: absolute;
  display: block;
  border: 1px solid rgb(125 211 252 / 34%);
}

.globe-latitudes span {
  right: -8%;
  left: -8%;
  height: 23%;
  border-radius: 50% !important;
}

.globe-longitudes span {
  top: -8%;
  bottom: -8%;
  width: 24%;
  border-radius: 50% !important;
}

.land {
  position: absolute;
  background: #155e75;
  box-shadow: 0 0 0 1px rgb(45 212 191 / 14%);
  opacity: 0.9;
}

.land-one {
  top: 19%;
  left: 7%;
  width: 31%;
  height: 30%;
  clip-path: polygon(5% 10%, 34% 1%, 60% 8%, 78% 22%, 94% 47%, 78% 56%, 69% 77%, 48% 67%, 35% 91%, 21% 70%, 4% 64%, 16% 42%);
  animation: land-drift 11s ease-in-out infinite;
}

.land-two {
  top: 18%;
  right: 5%;
  width: 52%;
  height: 28%;
  clip-path: polygon(2% 33%, 13% 19%, 25% 26%, 36% 8%, 50% 15%, 59% 3%, 74% 18%, 90% 20%, 99% 42%, 89% 55%, 77% 53%, 67% 75%, 51% 62%, 41% 88%, 27% 68%, 14% 73%, 9% 53%);
  transform: rotate(24deg);
  animation: land-drift-reverse 13s ease-in-out infinite;
}

.land-three {
  top: 48%;
  left: 22%;
  width: 22%;
  height: 38%;
  clip-path: polygon(42% 0, 65% 14%, 82% 34%, 69% 48%, 78% 64%, 57% 76%, 53% 100%, 35% 85%, 27% 66%, 8% 47%, 20% 25%);
  transform: rotate(8deg);
  animation: land-drift 15s ease-in-out infinite;
}

.land-four {
  top: 43%;
  left: 47%;
  width: 18%;
  height: 34%;
  clip-path: polygon(28% 0, 71% 12%, 91% 34%, 76% 51%, 84% 72%, 60% 95%, 39% 82%, 21% 100%, 14% 69%, 1% 49%, 15% 25%);
  transform: rotate(-8deg);
  animation: land-drift-reverse 12s ease-in-out infinite;
}

.land-five {
  right: 5%;
  bottom: 18%;
  width: 23%;
  height: 21%;
  clip-path: polygon(4% 37%, 28% 15%, 49% 27%, 78% 17%, 97% 43%, 77% 62%, 65% 86%, 36% 77%, 15% 95%);
  transform: rotate(20deg);
  animation: land-drift 14s ease-in-out infinite;
}

.city-pin {
  position: absolute;
  z-index: 3;
  display: grid;
  align-items: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 1px solid rgb(125 211 252 / 42%);
  background: rgb(2 6 23 / 72%);
  color: #e0f2fe;
  font: inherit;
  font-size: 0.72rem;
  font-weight: 800;
  cursor: pointer;
  place-items: center;
  transform: translate(-50%, -50%);
}

.city-pin:hover,
.city-pin.selected {
  border-color: #fef08a;
  background: rgb(15 23 42 / 92%);
  color: #fef08a;
  box-shadow:
    0 0 0 4px rgb(254 240 138 / 14%),
    0 0 18px rgb(254 240 138 / 28%);
}

.pin-dot,
.list-marker {
  display: block;
  width: 8px;
  height: 8px;
  border: 2px solid #fef08a;
  background: #ef4444;
  box-shadow: 0 0 0 3px rgb(239 68 68 / 18%);
}

.city-pin.selected .pin-dot {
  animation: pin-pulse 1s steps(2, end) infinite;
}

.city-pin.selected .pin-dot::after {
  position: absolute;
  width: 22px;
  height: 22px;
  border: 1px solid #fef08a;
  content: '';
  transform: translate(-9px, -9px);
  animation: pin-ripple 1.4s ease-out infinite;
}

.pin-label {
  position: absolute;
  top: var(--label-y);
  left: var(--label-x);
  padding: 4px 6px;
  border: 1px solid rgb(125 211 252 / 24%);
  background: rgb(2 6 23 / 88%);
  color: #e0f2fe;
  font-size: 0.67rem;
  line-height: 1;
  text-shadow: 1px 1px 0 #020617;
  white-space: nowrap;
}

.city-pin:hover .pin-label,
.city-pin.selected .pin-label {
  border-color: #fef08a;
  color: #fef08a;
}

.orbit {
  position: absolute;
  z-index: 0;
  width: 74%;
  height: 18%;
  border: 1px solid rgb(94 234 212 / 24%);
  border-radius: 50% !important;
  transform: rotate(-18deg);
}

.orbit-one {
  animation: orbit-drift 8s linear infinite;
}

.orbit-two {
  width: 86%;
  height: 26%;
  border-color: rgb(56 189 248 / 18%);
  transform: rotate(27deg);
}

.satellite {
  position: absolute;
  z-index: 2;
  width: 9px;
  height: 9px;
  border: 2px solid #fef08a;
  background: #ef4444;
  box-shadow: 0 0 0 4px rgb(239 68 68 / 15%);
}

.satellite::before,
.satellite::after {
  position: absolute;
  top: 2px;
  width: 13px;
  height: 3px;
  border-top: 1px solid #5eead4;
  border-bottom: 1px solid #5eead4;
  content: '';
}

.satellite::before {
  right: 5px;
}

.satellite::after {
  left: 5px;
}

.satellite span {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 3px;
  height: 3px;
  background: #fef08a;
}

.satellite-one {
  animation: satellite-orbit-one 9s linear infinite;
}

.satellite-two {
  animation: satellite-orbit-two 13s linear infinite reverse;
}

.radar-sweep {
  position: absolute;
  z-index: 2;
  top: -15%;
  bottom: -15%;
  left: 48%;
  width: 2px;
  background: linear-gradient(transparent, #5eead4, transparent);
  box-shadow: 0 0 12px #5eead4;
  opacity: 0.7;
  animation: radar-sweep 4s linear infinite;
  pointer-events: none;
}

.swing-web {
  position: absolute;
  z-index: 4;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.swing-web > path {
  fill: none;
  stroke: #f8fafc;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  stroke-linecap: round;
  animation: web-draw 0.62s cubic-bezier(0.22, 0.7, 0.2, 1) 0.08s both;
}

.swing-web .web-glow {
  stroke: #67e8f9;
  stroke-width: 1.35;
  opacity: 0.28;
  filter: drop-shadow(0 0 3px #67e8f9);
}

.swing-web .web-strand {
  stroke: #f8fafc;
  stroke-width: 0.48;
}

.swing-web .web-rib {
  stroke: #bae6fd;
  stroke-width: 0.3;
  animation-delay: var(--rib-delay);
}

.swing-web.retracting > path {
  animation: web-retract 1.05s cubic-bezier(0.6, 0, 0.8, 0.35) both;
}

.web-anchor {
  opacity: 0;
  animation: web-anchor-stick 0.32s steps(3, end) 0.52s both;
  transform-box: fill-box;
  transform-origin: center;
}

.web-anchor circle {
  fill: rgb(248 250 252 / 18%);
  stroke: #f8fafc;
  stroke-width: 0.45;
}

.web-anchor path {
  stroke: #f8fafc;
  stroke-dasharray: none;
  stroke-width: 0.38;
  animation: none;
}

.swing-web.retracting .web-anchor {
  animation: web-anchor-release 0.3s steps(3, end) 0.75s both;
}

.hero-flight {
  position: absolute;
  z-index: 5;
  top: 0;
  left: 8%;
  width: 76px;
  height: 110px;
  transform-origin: 50% 0;
  pointer-events: none;
}

.hero-flight.shooting {
  animation: hero-shoot-pose 0.72s steps(6, end) both;
}

.hero-flight.swinging {
  animation: hero-swing 1.85s cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

.hero-flight::before,
.hero-flight::after {
  position: absolute;
  width: 5px;
  height: 24px;
  background: #ef4444;
  content: '';
  opacity: 0.35;
  transform: rotate(24deg);
}

.hero-flight::before {
  top: 44px;
  left: 3px;
  box-shadow: 8px 10px 0 rgb(37 99 235 / 45%);
}

.hero-flight::after {
  top: 52px;
  left: 29px;
  transform: rotate(-28deg);
  box-shadow: -8px 8px 0 rgb(37 99 235 / 45%);
}

.web-shot-flash {
  position: absolute;
  z-index: 3;
  top: 19px;
  right: 7px;
  width: 13px;
  height: 13px;
  border: 1px solid #fef08a;
  background: #f8fafc;
  box-shadow:
    0 -9px 0 -4px #f8fafc,
    8px -5px 0 -4px #67e8f9,
    8px 5px 0 -4px #f8fafc,
    0 9px 0 -4px #67e8f9,
    -8px 5px 0 -4px #f8fafc,
    -8px -5px 0 -4px #67e8f9;
  animation: web-muzzle 0.42s steps(4, end) 0.08s both;
}

.pixel-hero {
  position: relative;
  z-index: 1;
  width: 76px;
  height: 108px;
  image-rendering: pixelated;
  filter: drop-shadow(4px 4px 0 #020617) drop-shadow(0 0 8px rgb(220 38 38 / 28%));
  animation: hero-body-bob 0.42s ease-in-out infinite alternate;
}

.pixel-hero .hero-arm,
.pixel-hero .hero-leg,
.pixel-hero .hero-head,
.pixel-hero .hero-torso {
  transform-box: fill-box;
}

.pixel-hero .hero-arm-front {
  transform-origin: 90% 18%;
  animation: arm-front-action 0.42s ease-in-out infinite alternate;
}

.pixel-hero .hero-arm-back {
  transform-origin: 10% 70%;
  animation: arm-back-action 0.42s ease-in-out infinite alternate;
}

.pixel-hero .hero-leg-front {
  transform-origin: 70% 5%;
  animation: leg-front-action 0.42s ease-in-out infinite alternate;
}

.pixel-hero .hero-leg-back {
  transform-origin: 20% 5%;
  animation: leg-back-action 0.42s ease-in-out infinite alternate;
}

.pixel-hero .hero-head {
  transform-origin: 50% 100%;
  animation: head-look 0.84s ease-in-out infinite alternate;
}

.pixel-hero .hero-torso {
  transform-origin: 50% 50%;
  animation: torso-twist 0.42s ease-in-out infinite alternate;
}

.arrival-burst {
  position: absolute;
  z-index: 4;
  width: 44px;
  height: 44px;
  border: 2px solid #fef08a;
  background: rgb(254 240 138 / 14%);
  transform: translate(-50%, -50%);
  animation: arrival-burst 0.7s steps(5, end) 1.2s both;
  pointer-events: none;
}

.globe-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
  padding: 10px 12px;
  color: #64748b;
  font-size: 0.67rem;
}

.city-panel {
  padding: 20px;
  background: #0b1728;
}

.city-panel h2 {
  margin-bottom: 3px;
  color: #f8fafc;
  font-size: 2.6rem;
  letter-spacing: -0.06em;
}

.city-country {
  margin-bottom: 24px;
  color: #94a3b8;
}

.city-weather {
  display: grid;
  gap: 6px;
  margin-bottom: 22px;
  padding: 14px;
  background: #0f2238;
}

.city-weather strong {
  color: #fef08a;
  font-size: 1.05rem;
}

.city-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  border-top: 1px solid #28415c;
}

.city-list button {
  display: grid;
  grid-template-columns: 12px 1fr auto;
  align-items: center;
  gap: 9px;
  padding: 12px 0;
  border-width: 0 0 1px;
  background: transparent;
  color: #94a3b8;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.city-list button:hover,
.city-list button.selected {
  color: #f8fafc;
}

.city-list button.selected .list-marker {
  background: #5eead4;
}

.list-marker {
  width: 7px;
  height: 7px;
  border: 0;
  background: #334155;
  box-shadow: none;
}

.list-arrow {
  color: #5eead4;
  font-size: 1.1rem;
}

.interaction-note {
  margin: 24px 0 0;
  padding-top: 14px;
  border-top: 1px solid #28415c;
  color: #64748b;
  font-size: 0.78rem;
  line-height: 1.6;
}

@keyframes globe-turn {
  from {
    transform: perspective(900px) rotateY(-12deg) rotateX(1deg);
  }

  50% {
    transform: perspective(900px) rotateY(12deg) rotateX(-1deg);
  }

  to {
    transform: perspective(900px) rotateY(-12deg) rotateX(1deg);
  }
}

@keyframes meridian-spin {
  from {
    transform: translateX(-8%);
  }

  50% {
    transform: translateX(8%) scaleX(0.86);
  }

  to {
    transform: translateX(-8%);
  }
}

@keyframes land-drift {
  50% {
    margin-left: 4%;
    filter: brightness(1.25);
  }
}

@keyframes land-drift-reverse {
  50% {
    margin-right: 4%;
    filter: brightness(1.3);
  }
}

@keyframes atmosphere-pulse {
  50% {
    opacity: 0.45;
    transform: scale(1.03);
  }
}

@keyframes atmosphere-sweep {
  from {
    transform: translateX(-130%);
  }

  to {
    transform: translateX(130%);
  }
}

@keyframes stars-drift {
  50% {
    transform: translate(8px, -5px);
    opacity: 0.35;
  }
}

@keyframes pin-ripple {
  to {
    opacity: 0;
    transform: translate(-9px, -9px) scale(1.8);
  }
}

@keyframes satellite-orbit-one {
  from {
    transform: translate(-230px, -90px) rotate(0deg);
  }

  50% {
    transform: translate(220px, 45px) rotate(180deg);
  }

  to {
    transform: translate(-230px, -90px) rotate(360deg);
  }
}

@keyframes satellite-orbit-two {
  from {
    transform: translate(230px, 100px) rotate(0deg);
  }

  50% {
    transform: translate(-220px, -40px) rotate(180deg);
  }

  to {
    transform: translate(230px, 100px) rotate(360deg);
  }
}

@keyframes radar-sweep {
  from {
    transform: translateX(-180px) rotate(0deg);
  }

  to {
    transform: translateX(180px) rotate(0deg);
  }
}

@keyframes orbit-drift {
  from {
    transform: rotate(-18deg) scaleX(1);
  }

  50% {
    transform: rotate(-18deg) scaleX(0.88);
  }

  to {
    transform: rotate(-18deg) scaleX(1);
  }
}

@keyframes pin-pulse {
  50% {
    transform: scale(1.45);
  }
}

@keyframes web-draw {
  from {
    stroke-dashoffset: 1;
  }

  to {
    stroke-dashoffset: 0;
  }
}

@keyframes web-retract {
  from {
    opacity: 1;
    stroke-dashoffset: 0;
  }

  to {
    opacity: 0;
    stroke-dashoffset: -1;
  }
}

@keyframes web-anchor-stick {
  from {
    opacity: 0;
    transform: scale(0.25) rotate(0deg);
  }

  to {
    opacity: 1;
    transform: scale(1) rotate(45deg);
  }
}

@keyframes web-anchor-release {
  from {
    opacity: 1;
    transform: scale(1) rotate(45deg);
  }

  to {
    opacity: 0;
    transform: scale(1.8) rotate(90deg);
  }
}

@keyframes web-muzzle {
  0%,
  55% {
    opacity: 0;
    transform: scale(0.3);
  }

  70% {
    opacity: 1;
    transform: scale(1.2);
  }

  100% {
    opacity: 0;
    transform: scale(0.7);
  }
}

@keyframes hero-shoot-pose {
  0% {
    top: 0%;
    left: 8%;
    opacity: 0;
    transform: translate(-14px, 8px) rotate(-24deg) scale(0.7);
  }

  20%,
  72% {
    top: 0%;
    left: 8%;
    opacity: 1;
    transform: translate(0, 4px) rotate(-10deg) scale(0.88);
  }

  100% {
    top: 0%;
    left: 8%;
    opacity: 1;
    transform: translate(0, 0) rotate(-4deg) scale(0.9);
  }
}

@keyframes hero-body-bob {
  to {
    transform: translate(2px, 3px) rotate(3deg) scale(1.03);
  }
}

@keyframes arm-front-action {
  from {
    transform: rotate(-8deg) translate(-1px, 1px);
  }

  to {
    transform: rotate(18deg) translate(2px, -2px);
  }
}

@keyframes arm-back-action {
  from {
    transform: rotate(12deg) translate(1px, 1px);
  }

  to {
    transform: rotate(-16deg) translate(-2px, -2px);
  }
}

@keyframes leg-front-action {
  from {
    transform: rotate(8deg);
  }

  to {
    transform: rotate(-14deg) translate(-1px, 2px);
  }
}

@keyframes leg-back-action {
  from {
    transform: rotate(-10deg);
  }

  to {
    transform: rotate(15deg) translate(2px, -1px);
  }
}

@keyframes head-look {
  from {
    transform: rotate(-3deg);
  }

  to {
    transform: rotate(5deg) translateY(-1px);
  }
}

@keyframes torso-twist {
  from {
    transform: skewX(-2deg);
  }

  to {
    transform: skewX(3deg) scaleY(1.02);
  }
}

@keyframes arrival-burst {
  from {
    opacity: 1;
    transform: translate(-50%, -50%) scale(0.35) rotate(0deg);
  }

  to {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1.8) rotate(45deg);
  }
}

@keyframes hero-swing {
  0% {
    top: 0%;
    left: 8%;
    opacity: 0;
    transform: rotate(-32deg) scale(0.58);
  }

  10% {
    opacity: 1;
  }

  24% {
    top: var(--swing-top);
    left: var(--swing-left);
    transform: rotate(38deg) scale(0.86);
  }

  46% {
    top: var(--mid-top);
    left: var(--mid-left);
    transform: rotate(-18deg) scale(1.08);
  }

  70% {
    top: var(--swing-right-top);
    left: var(--swing-right);
    transform: rotate(25deg) scale(1.14);
  }

  90% {
    top: var(--target-top);
    left: var(--target-left);
    opacity: 1;
    transform: translate(-4px, -8px) rotate(-8deg) scale(1.08);
  }

  100% {
    top: var(--target-top);
    left: var(--target-left);
    opacity: 0;
    transform: translate(-4px, -8px) rotate(12deg) scale(0.08);
  }
}

@media (max-width: 800px) {
  .globe-intro,
  .globe-footer {
    display: block;
  }

  .live-status {
    margin-top: 18px;
  }

  .atlas-layout {
    grid-template-columns: 1fr;
  }

  .globe-panel {
    border-right: 0;
    border-bottom: 1px solid #28415c;
  }

  .globe-footer span {
    display: block;
    margin-top: 6px;
  }

  .city-list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .pixel-globe-page {
    padding: 20px 14px 40px;
  }

  .globe-intro,
  .globe-panel,
  .city-panel {
    padding: 16px;
  }

  .globe-stage {
    min-height: 390px;
  }

  .globe {
    width: min(88vw, 360px);
  }

  .city-pin {
    font-size: 0.6rem;
  }

  .globe-footer {
    font-size: 0.58rem;
  }

  .globe-toolbar {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (prefers-reduced-motion: reduce) {
  .globe-surface,
  .globe-longitudes,
  .star-field,
  .atmosphere,
  .satellite,
  .radar-sweep,
  .land,
  .city-pin.selected .pin-dot {
    animation-play-state: paused;
  }
}
</style>
