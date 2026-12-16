<script setup lang="ts">
import { ref } from 'vue'
import SmIcon from './SmIcon.vue'

export interface UploadedImage {
  id: number
  name: string
  preview?: string
  accent: string
  status: 'uploading' | 'done'
}

const files = defineModel<UploadedImage[]>({
  default: () => [
    { id: 1, name: 'tea-room-01.jpg', accent: 'linear-gradient(145deg, #2F6E51, #1B4230)', status: 'done' },
    { id: 2, name: 'linen-card.png', accent: 'linear-gradient(145deg, #C4833F, #825220)', status: 'done' },
  ],
})

const props = withDefaults(
  defineProps<{
    maxCount?: number
  }>(),
  { maxCount: 6 },
)

const inputRef = ref<HTMLInputElement | null>(null)
let uid = 10

const addFiles = (list: FileList | null) => {
  if (!list) return
  const remaining = props.maxCount - files.value.length
  Array.from(list)
    .slice(0, Math.max(0, remaining))
    .forEach((f) => {
      const id = uid++
      const item: UploadedImage = {
        id,
        name: f.name,
        preview: typeof URL !== 'undefined' && URL.createObjectURL ? URL.createObjectURL(f) : undefined,
        accent: 'linear-gradient(145deg, #457780, #294A50)',
        status: 'uploading',
      }
      files.value = [...files.value, item]
      window.setTimeout(() => {
        files.value = files.value.map((x) => (x.id === id ? { ...x, status: 'done' } : x))
      }, 650)
    })
}

const remove = (id: number) => {
  files.value = files.value.filter((f) => f.id !== id)
}
</script>

<template>
  <div class="sm-up">
    <div v-for="img in files" :key="img.id" class="sm-up__tile" :style="{ background: img.accent }">
      <img v-if="img.preview" :src="img.preview" :alt="img.name" class="sm-up__img" />
      <span v-else class="sm-up__art">
        <SmIcon name="leaf-seal" :size="20" />
        <small>{{ img.name.slice(0, 10) }}</small>
      </span>
      <span v-if="img.status === 'uploading'" class="sm-up__mask">上传中…</span>
      <button type="button" class="sm-up__del" aria-label="删除图片" @click="remove(img.id)">
        <SmIcon name="x" :size="11" />
      </button>
    </div>

    <button
      v-if="files.length < maxCount"
      type="button"
      class="sm-up__add"
      @click="inputRef?.click()"
    >
      <input
        ref="inputRef"
        type="file"
        accept="image/*"
        multiple
        style="display: none"
        @change="(e) => addFiles((e.target as HTMLInputElement).files)"
      />
      <SmIcon name="plus" :size="20" />
      <span class="sg-num">{{ files.length }}/{{ maxCount }}</span>
    </button>
  </div>
</template>

<style scoped>
.sm-up {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.sm-up__tile {
  position: relative;
  aspect-ratio: 1;
  border-radius: 13px;
  overflow: hidden;
  color: #FCFCF9;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--sg-border-subtle);
  box-shadow: var(--sg-shadow-xs);
}

.sm-up__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sm-up__art {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 6px;
  text-align: center;
}
.sm-up__art small {
  font-size: 9.5px;
  opacity: 0.85;
}

.sm-up__mask {
  position: absolute;
  inset: 0;
  background: rgba(18, 28, 22, 0.56);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 600;
}

.sm-up__del {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 20px;
  height: 20px;
  padding: 0;
  border-radius: 50%;
  border: none;
  background: rgba(20, 26, 22, 0.65);
  color: #FCFCF9;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.sm-up__add {
  aspect-ratio: 1;
  border-radius: 13px;
  border: 1.5px dashed var(--sg-border-strong);
  background: var(--sg-bg-subtle);
  color: var(--sg-text-secondary);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 160ms, background-color 160ms;
}
.sm-up__add:active {
  background: var(--sg-primary-50);
  border-color: var(--sg-primary-500);
}
</style>
