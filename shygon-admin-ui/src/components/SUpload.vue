<script setup lang="ts">
import { ref } from 'vue'
import SIcon from './SIcon.vue'
import SProgress from './SProgress.vue'

interface UploadItem {
  id: number
  name: string
  size: string
  progress: number
}

const files = ref<UploadItem[]>([
  { id: 1, name: 'shygon-tokens-v1.json', size: '18.4 KB', progress: 100 },
])
const dragging = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)
let uid = 2

const formatSize = (bytes: number) =>
  bytes < 1024 ? `${bytes} B` : bytes < 1048576 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / 1048576).toFixed(1)} MB`

const simulateUpload = (list: FileList | null) => {
  if (!list) return
  Array.from(list).forEach((f) => {
    const item: UploadItem = {
      id: uid++,
      name: f.name,
      size: formatSize(f.size),
      progress: 12,
    }
    files.value.unshift(item)
    const timer = window.setInterval(() => {
      const target = files.value.find((x) => x.id === item.id)
      if (!target) {
        window.clearInterval(timer)
        return
      }
      target.progress = Math.min(100, target.progress + 24)
      if (target.progress >= 100) window.clearInterval(timer)
    }, 180)
  })
}

const onDrop = (e: DragEvent) => {
  dragging.value = false
  simulateUpload(e.dataTransfer?.files ?? null)
}

const remove = (id: number) => {
  files.value = files.value.filter((f) => f.id !== id)
}
</script>

<template>
  <div class="s-up">
    <div
      class="s-up__drop"
      :class="{ 'is-drag': dragging }"
      @dragover.prevent="dragging = true"
      @dragleave="dragging = false"
      @drop.prevent="onDrop"
      @click="inputRef?.click()"
    >
      <input
        ref="inputRef"
        type="file"
        multiple
        style="display: none"
        @change="(e) => simulateUpload((e.target as HTMLInputElement).files)"
      />
      <span class="s-up__icon">
        <SIcon name="upload" :size="20" />
      </span>
      <strong>点击或拖拽文件至此上传</strong>
      <small>支持 JSON、PNG、SVG、PDF 等设计资源（演示模拟上传进度）</small>
    </div>

    <div v-if="files.length" class="s-up__list">
      <div v-for="f in files" :key="f.id" class="s-up__item">
        <span class="s-up__file-icon"><SIcon name="file" :size="16" /></span>
        <div class="s-up__meta">
          <div class="s-up__top">
            <strong>{{ f.name }}</strong>
            <span class="sg-num">{{ f.size }}</span>
          </div>
          <SProgress
            :value="f.progress"
            :show-value="false"
            :tone="f.progress === 100 ? 'moss' : 'primary'"
            :height="4"
          />
        </div>
        <button type="button" class="s-up__del" aria-label="移除文件" @click="remove(f.id)">
          <SIcon name="x" :size="13" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.s-up {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.s-up__drop {
  padding: 24px 18px;
  border-radius: var(--sg-radius-lg);
  border: 1.5px dashed var(--sg-border-strong);
  background: var(--sg-bg-subtle);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
  cursor: pointer;
  transition: border-color 180ms, background-color 180ms, transform 180ms var(--sg-ease-tactile);
}
.s-up__drop:hover,
.s-up__drop.is-drag {
  border-color: var(--sg-primary-500);
  background: var(--sg-primary-50);
  transform: translateY(-1px);
}
.s-up__icon {
  width: 42px;
  height: 42px;
  border-radius: 13px;
  background: var(--sg-bg-elevated);
  color: var(--sg-primary-500);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
}
.s-up__drop strong { font-size: 13.5px; }
.s-up__drop small { font-size: 12px; color: var(--sg-text-tertiary); }

.s-up__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.s-up__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--sg-radius-md);
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-subtle);
}

.s-up__file-icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: var(--sg-primary-soft);
  color: var(--sg-primary-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.s-up__meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.s-up__top {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.5px;
}
.s-up__top strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.s-up__top span {
  font-size: 11.5px;
  color: var(--sg-text-tertiary);
}

.s-up__del {
  width: 24px;
  height: 24px;
  border-radius: 7px;
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  cursor: pointer;
}
.s-up__del:hover {
  background: var(--sg-clay-soft);
  color: var(--sg-clay-500);
}
</style>
