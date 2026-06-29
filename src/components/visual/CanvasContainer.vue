<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import * as THREE from 'three'
import { currentTrack, isPlaying, currentTime } from '@/stores/player'

const containerRef = ref<HTMLDivElement>()
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let renderer: THREE.WebGLRenderer
let particles: THREE.Points
let animFrameId = 0
let clock: THREE.Clock

const GRID = 64
const PCOUNT = GRID * GRID
const uniforms = {
  uTime: { value: 0 },
  uAlpha: { value: 1.0 },
  uBeat: { value: 0 },
  uColorA: { value: new THREE.Color('#6366f1') },
  uColorB: { value: new THREE.Color('#ec4899') },
  uPixel: { value: 1.0 },
}

function initScene() {
  if (!containerRef.value) return
  scene = new THREE.Scene()
  scene.background = null
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100)
  camera.position.set(0, 0.5, 6.6)
  renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.domElement.style.cssText = 'background:transparent;display:block;width:100%;height:100%'
  containerRef.value.appendChild(renderer.domElement)
  clock = new THREE.Clock()
  createParticleGrid()
}

function createParticleGrid() {
  const positions = new Float32Array(PCOUNT * 3)
  const randoms = new Float32Array(PCOUNT)
  const half = GRID / 2
  for (let i = 0; i < GRID; i++) {
    for (let j = 0; j < GRID; j++) {
      const idx = (i * GRID + j) * 3
      positions[idx] = (i - half) * 0.18
      positions[idx + 1] = (j - half) * 0.18
      positions[idx + 2] = 0
      randoms[i * GRID + j] = Math.random()
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1))

  const vs = `
    uniform float uTime;
    uniform float uBeat;
    uniform float uPixel;
    attribute float aRandom;
    varying float vAlpha;
    varying float vDist;
    void main() {
      vec3 pos = position;
      float wave = sin(pos.x * 2.0 + uTime * 0.8) * cos(pos.y * 2.0 + uTime * 0.6) * 0.5;
      pos.z += wave * (0.6 + uBeat * 0.8);
      pos.z += sin(aRandom * 6.28 + uTime * 1.2) * 0.15;
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mv;
      float size = (2.8 + uBeat * 2.0) * uPixel;
      gl_PointSize = size * (300.0 / -mv.z);
      vAlpha = 0.35 + wave * 0.3 + uBeat * 0.3;
      vDist = length(pos.xy) * 0.1;
    }
  `
  const fs = `
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform float uAlpha;
    varying float vAlpha;
    varying float vDist;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      if (d > 0.5) discard;
      float soft = 1.0 - smoothstep(0.2, 0.5, d);
      vec3 col = mix(uColorA, uColorB, vDist);
      gl_FragColor = vec4(col, soft * vAlpha * uAlpha);
    }
  `
  const mat = new THREE.ShaderMaterial({
    uniforms, vertexShader: vs, fragmentShader: fs,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  })
  particles = new THREE.Points(geo, mat)
  particles.frustumCulled = false
  scene.add(particles)
}

function animate() {
  animFrameId = requestAnimationFrame(animate)
  const dt = clock.getDelta()
  uniforms.uTime.value += dt
  if (isPlaying.value) {
    uniforms.uBeat.value *= 0.92
  }
  if (particles) {
    particles.rotation.z += dt * 0.02
  }
  renderer.render(scene, camera)
}

function onResize() {
  if (!renderer || !camera) return
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

function triggerBeat() {
  uniforms.uBeat.value = 1.0
}

watch(currentTrack, () => {
  if (currentTrack.value) triggerBeat()
})

onMounted(() => {
  initScene()
  animate()
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animFrameId)
  window.removeEventListener('resize', onResize)
  if (renderer) {
    renderer.dispose()
    renderer.domElement.remove()
  }
  if (particles) {
    particles.geometry.dispose()
    if (particles.material instanceof THREE.Material) particles.material.dispose()
  }
})
</script>

<template>
  <div ref="containerRef" class="canvas-container" />
</template>

<style scoped>
.canvas-container {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}
</style>
