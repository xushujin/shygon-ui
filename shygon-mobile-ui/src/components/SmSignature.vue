<script setup lang="ts">
import { ref, onMounted } from 'vue'
import SmButton from './SmButton.vue'

const emit = defineEmits<{ save: [dataUrl: string] }>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const hasInk = ref(false)
const previewUrl = ref('')
let drawing = false
let ctx: CanvasRenderingContext2D | null = null

const initCanvas = () => {
  const c = canvasRef.value
  if (!c) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const rect = c.getBoundingClientRect()
  c.width = Math.max(260, rect.width) * dpr
  c.height = 140 * dpr
  ctx = c.getContext('2d')
  if (!ctx) return
  ctx.scale(dpr, dpr)
  ctx.lineWidth = 2.6
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const ink =
    typeof window !== 'undefined'
      ? getComputedStyle(document.documentElement).getPropertyValue('--sg-primary-600').trim()
      : ''
  ctx.strokeStyle = ink || '#245840'
}

const getPt = (e: PointerEvent) => {
  const c = canvasRef.value!
  const r = c.getBoundingClientRect()
  return { x: e.clientX - r.left, y: e.clientY - r.top }
}

const onDown = (e: PointerEvent) => {
  if (!ctx || !canvasRef.value) return
  drawing = true
  hasInk.value = true
  canvasRef.value.setPointerCapture(e.pointerId)
  const p = getPt(e)
  ctx.beginPath()
  ctx.moveTo(p.x, p.y)
}

const onMove = (e: PointerEvent) => {
  if (!drawing || !ctx) return
  const p = getPt(e)
  ctx.lineTo(p.x, p.y)
  ctx.stroke()
}

const onUp = () => {
  drawing = false
}

const clear = () => {
  const c = canvasRef.value
  if (!c || !ctx) return
  ctx.clearRect(0, 0, c.width, c.height)
  hasInk.value = false
  previewUrl.value = ''
}

const save = () => {
  const c = canvasRef.value
  if (!c || !hasInk.value) return
  const url = c.toDataURL('image/png')
  previewUrl.value = url
  emit('save', url)
}

onMounted(initCanvas)
</script>

<template>
  <div class="sm-sig">
    <div class="sm-sig__pad">
      <canvas
        ref="canvasRef"
        class="sm-sig__canvas"
        @pointerdown="onDown"
        @pointermove="onMove"
        @pointerup="onUp"
        @pointercancel="onUp"
      />
      <span v-if="!hasInk" class="sm-sig__hint">在此处手写签名（松烟茶墨笔迹）</span>
    </div>

    <div class="sm-sig__acts">
      <SmButton size="sm" variant="secondary" block @click="clear">重写</SmButton>
      <SmButton size="sm" variant="primary" block :disabled="!hasInk" @click="save">
        确认签名
      </SmButton>
    </div>

    <div v-if="previewUrl" class="sm-sig__preview">
      <span>已生成签章预览：</span>
      <img :src="previewUrl" alt="手写签名预览" />
    </div>
  </div>
</template>

<style scoped>
.sm-sig {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sm-sig__pad {
  position: relative;
  height: 140px;
  border-radius: 16px;
  background: var(--sg-bg-elevated);
  border: 1.5px dashed var(--sg-border-strong);
  box-shadow: inset 0 2px 6px rgba(45, 39, 27, 0.06), 0 1px 0 var(--sg-rim-light);
  overflow: hidden;
  touch-action: none;
}

.sm-sig__canvas {
  width: 100%;
  height: 140px;
  display: block;
  cursor: crosshair;
}

.sm-sig__hint {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12.5px;
  color: var(--sg-text-disabled);
  pointer-events: none;
}

.sm-sig__acts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.sm-sig__preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--sg-primary-50);
  font-size: 12px;
  color: var(--sg-primary-600);
}
.sm-sig__preview img {
  height: 36px;
  background: #FCFBF7;
  border-radius: 6px;
  padding: 2px 6px;
}
</style>
