<script setup lang="ts">
import { ref, onMounted } from 'vue'

const emit = defineEmits<{ done: [] }>()
const isReady = ref(false)
const isExiting = ref(false)

onMounted(() => {
  setTimeout(() => { isReady.value = true }, 5200)
})

function enter() {
  if (!isReady.value) return
  isExiting.value = true
  setTimeout(() => emit('done'), 1200)
}
</script>

<template>
  <div id="splash" :class="{ ready: isReady, exiting: isExiting }" @click="enter">
    <div class="splash-bg-noise"></div>
    <div class="splash-content">
      <div class="splash-wordmark">
        <span class="splash-word-mine">Mine</span>
        <span class="splash-word-radio">rad<span class="splash-word-i"></span><span class="splash-word-o">o</span></span>
      </div>
      <div class="splash-signal-line"></div>
      <div class="splash-sub">private visual radio</div>
      <div class="splash-enter">点击进入</div>
    </div>
  </div>
</template>

<style scoped>
#splash {
  position: fixed; inset: 0; z-index: 300;
  background: #010304;
  display: flex; align-items: center; justify-content: center;
  pointer-events: auto; opacity: 1; overflow: hidden;
  transition: opacity 1180ms cubic-bezier(.16,1,.3,1), transform 1180ms cubic-bezier(.16,1,.3,1);
  box-shadow: inset 0 0 180px rgba(0,0,0,.88);
}
#splash::before {
  content: '';
  position: absolute; inset: -8%; z-index: 0;
  background: linear-gradient(115deg, transparent 0%, rgba(255,83,103,.055) 24%, transparent 42%, rgba(244,210,138,.052) 62%, transparent 82%),
    repeating-linear-gradient(90deg, rgba(255,255,255,.030) 0 1px, transparent 1px 54px),
    linear-gradient(180deg, #020606 0%, #050607 42%, #000 100%);
  opacity: .90;
  animation: splash-breathe 7s ease-in-out infinite alternate;
  pointer-events: none;
}
#splash.exiting { pointer-events: none; opacity: 0; transform: scale(1.018); }
#splash.ready { cursor: pointer; }
.splash-bg-noise {
  position: absolute; inset: 0; z-index: 3; opacity: .038;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
  background-size: 180px 180px;
  mix-blend-mode: screen; pointer-events: none;
}
.splash-content {
  position: relative; z-index: 10;
  display: flex; flex-direction: column; align-items: center; gap: 16px;
  pointer-events: none;
  transform: translateY(4px);
}
.splash-wordmark {
  position: relative;
  display: flex; align-items: baseline; justify-content: center;
  height: clamp(70px, 12vw, 136px);
  min-width: min(74vw, 760px);
  font-size: clamp(52px, 8.8vw, 112px);
  line-height: .92; font-weight: 720;
  letter-spacing: -.055em;
  color: #f8f8f2;
  isolation: isolate;
}
.splash-word-mine, .splash-word-radio {
  position: absolute; top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  white-space: nowrap;
  will-change: opacity, transform;
}
.splash-word-mine {
  opacity: 0;
  animation: mine-in 5200ms cubic-bezier(.22,1,.36,1) forwards;
  text-shadow: -2px 0 0 rgba(255,83,103,.24), 2px 0 0 rgba(122,215,194,.18), 0 22px 72px rgba(0,0,0,.58);
}
.splash-word-radio {
  opacity: 0; letter-spacing: -.018em;
  background: linear-gradient(94deg, rgba(255,255,255,.06), #fff 26%, rgba(244,210,138,.98) 48%, rgba(122,215,194,.90) 68%, rgba(255,255,255,.82));
  background-size: 300% 100%;
  -webkit-background-clip: text; background-clip: text;
  color: transparent; -webkit-text-fill-color: transparent;
  animation: radio-in 5200ms cubic-bezier(.22,1,.36,1) forwards;
}
.splash-word-i {
  display: inline-block; position: relative;
  width: .24em; height: .86em;
  margin: 0 .022em; vertical-align: -.015em;
  color: transparent; -webkit-text-fill-color: transparent;
}
.splash-word-i::before {
  content: '';
  position: absolute; left: 50%; bottom: .015em;
  width: .108em; height: .565em;
  border-radius: .06em;
  background: linear-gradient(180deg, #f8edd1, #d8bd78);
  transform: translateX(-50%);
}
.splash-word-o { color: #d8c486; -webkit-text-fill-color: #d8c486; }
.splash-signal-line {
  position: relative; width: min(460px, 54vw); height: 2px;
  background: linear-gradient(90deg, transparent, rgba(122,215,194,.22), rgba(255,255,255,.78), rgba(244,210,138,.66), rgba(255,83,103,.22), transparent);
  opacity: 0; transform: scaleX(.12);
  animation: signal-line 4200ms cubic-bezier(.22,1,.36,1) forwards;
}
.splash-sub {
  font-size: 10px; font-weight: 600; letter-spacing: .22em;
  color: rgba(255,255,255,.34); text-transform: uppercase;
  opacity: 0;
  animation: sub-in 4200ms cubic-bezier(.22,1,.36,1) forwards;
}
.splash-enter {
  margin-top: 8px; font-size: 11px; font-weight: 700;
  letter-spacing: .24em; color: rgba(255,255,255,.62);
  text-transform: uppercase;
  opacity: 0; transform: translateY(10px);
  transition: opacity 620ms, transform 620ms;
}
#splash.ready .splash-enter {
  opacity: 1; transform: translateY(0);
  animation: enter-pulse 1800ms ease-in-out infinite alternate;
}
@keyframes splash-breathe { 0% { opacity: .72 } 100% { opacity: 1 } }
@keyframes mine-in {
  0% { opacity: 0; transform: translate(calc(-50% - 10px), -42%) skewX(-10deg) }
  26% { opacity: 1; transform: translate(-50%, -50%) skewX(0) }
  67% { opacity: 1; transform: translate(calc(-50% - clamp(66px,10.8vw,130px)), -50%) }
  100% { opacity: 1; transform: translate(calc(-50% - clamp(66px,10.8vw,130px)), -50%) }
}
@keyframes radio-in {
  0%,32% { opacity: 0; transform: translate(calc(-50% + clamp(78px,12vw,142px)), -50%) skewX(9deg) }
  66% { opacity: 1; transform: translate(calc(-50% + clamp(70px,11.4vw,136px)), -50%) }
  100% { opacity: 1; transform: translate(calc(-50% + clamp(70px,11.4vw,136px)), -50%) }
}
@keyframes signal-line {
  0%,28% { opacity: 0; transform: scaleX(.10) }
  44% { opacity: .98; transform: scaleX(1.05) }
  76% { opacity: 1; transform: scaleX(1.14) }
  100% { opacity: .30; transform: scaleX(.64) }
}
@keyframes sub-in { 0%,38% { opacity: 0 } 56% { opacity: .58 } 100% { opacity: .42 } }
@keyframes enter-pulse { 0% { opacity: .46 } 100% { opacity: .78 } }
</style>
