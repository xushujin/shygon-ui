<script setup lang="ts">
import { ref, computed } from 'vue'
import { SmCard, SmTag, SmLikeButton, SmIcon, SmSheet, SmButton } from '@/components'
import { useMobileToast } from '@/composables/useMobileToast'

const { show } = useMobileToast()

const query = ref('')
const activeCat = ref('all')
const cats = [
  { id: 'all', label: '全部灵感' },
  { id: 'flat', label: '扁平 2.0' },
  { id: 'motion', label: '动效曲线' },
  { id: 'color', label: '暖茶配色' },
]

const stories = [
  {
    id: 's1',
    title: '晨露亚麻 · 纸感画布',
    sub: '比纯白温柔 10 倍的阅读底色',
    bg: 'linear-gradient(145deg, #3D7351 0%, #244832 100%)',
    accent: '#E3C08A',
  },
  {
    id: 's2',
    title: '暖杉琥珀 · 情绪点缀',
    sub: '木质焦糖色调平衡森系理性',
    bg: 'linear-gradient(145deg, #B57636 0%, #7F4E1E 100%)',
    accent: '#F7E7CF',
  },
  {
    id: 's3',
    title: '远山青雾 · 静谧留白',
    sub: '恰到好处的低饱和信息层级',
    bg: 'linear-gradient(145deg, #4B7880 0%, #2D4E55 100%)',
    accent: '#DCEFF2',
  },
]

const articles = ref([
  {
    id: 'a1',
    cat: 'flat',
    tag: '扁平 2.0',
    tone: 'primary' as const,
    title: '同心圆角：如何让移动端卡片瞬间显贵？',
    excerpt: '当外层卡片为 22px 圆角、内边距为 10px 时，内部按钮或图片采用 12px 圆角，曲率自然并行。',
    liked: false,
    likes: 76,
    saved: true,
  },
  {
    id: 'a2',
    cat: 'motion',
    tag: '动效曲线',
    tone: 'amber' as const,
    title: '为什么移动端需要 300ms 轻过冲弹簧？',
    excerpt: '人手指离开屏幕的瞬间，略带阻尼回弹的反馈会让界面拥有「回应感」而非机械滑动。',
    liked: true,
    likes: 112,
    saved: false,
  },
  {
    id: 'a3',
    cat: 'color',
    tag: '暖茶配色',
    tone: 'moss' as const,
    title: '告别死黑：暮林松烟暗色模式设计笔记',
    excerpt: '以 #151814 深松木炭为底，叠加柔和嫩茶绿主色，夜间浏览依然温和不刺眼。',
    liked: false,
    likes: 64,
    saved: false,
  },
])

const filtered = computed(() =>
  articles.value.filter((a) => {
    const matchCat = activeCat.value === 'all' || a.cat === activeCat.value
    const q = query.value.trim().toLowerCase()
    const matchQ = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
    return matchCat && matchQ
  }),
)

const readingItem = ref<(typeof articles.value)[0] | null>(null)
const sheetOpen = ref(false)

const openArticle = (item: (typeof articles.value)[0]) => {
  readingItem.value = item
  sheetOpen.value = true
}

const toggleSave = (item: (typeof articles.value)[0]) => {
  item.saved = !item.saved
  show(item.saved ? '已收藏至设计灵感夹' : '已取消收藏', item.saved ? 'forest' : 'amber')
}
</script>

<template>
  <div class="m-exp">
    <header class="sg-stagger-in" style="--sg-index: 0">
      <h1 class="m-exp__title">发现与视觉志</h1>
      <div class="m-search">
        <SmIcon name="search" :size="17" class="m-search__icon" />
        <input v-model="query" type="text" placeholder="搜索设计灵感、动效或配色…" />
      </div>
    </header>

    <!-- Category Pills -->
    <div class="m-cats sg-stagger-in" style="--sg-index: 1">
      <button
        v-for="c in cats"
        :key="c.id"
        type="button"
        class="m-cat"
        :class="{ 'is-active': activeCat === c.id }"
        @click="activeCat = c.id"
      >
        {{ c.label }}
      </button>
    </div>

    <!-- Horizontal Editorial Carousel -->
    <div class="m-carousel sg-stagger-in" style="--sg-index: 2">
      <article
        v-for="s in stories"
        :key="s.id"
        class="m-story"
        :style="{ background: s.bg }"
        @click="show(`已浏览「${s.title}」`, 'forest')"
      >
        <span class="m-story__seal" :style="{ color: s.accent }">
          <SmIcon name="leaf-seal" :size="20" />
        </span>
        <div>
          <h3>{{ s.title }}</h3>
          <p>{{ s.sub }}</p>
        </div>
      </article>
    </div>

    <!-- Articles -->
    <div class="m-articles sg-stagger-in" style="--sg-index: 3">
      <SmCard
        v-for="art in filtered"
        :key="art.id"
        padding="md"
        pressable
        @click="openArticle(art)"
      >
        <div class="art-head">
          <SmTag :tone="art.tone">{{ art.tag }}</SmTag>
          <button
            type="button"
            class="art-save"
            :class="{ 'is-saved': art.saved }"
            aria-label="收藏"
            @click.stop="toggleSave(art)"
          >
            <SmIcon name="bookmark" :size="17" :filled="art.saved" />
          </button>
        </div>
        <h4 class="art-title">{{ art.title }}</h4>
        <p class="art-excerpt">{{ art.excerpt }}</p>
        <div class="art-foot">
          <span class="art-read">点击展开阅读</span>
          <SmLikeButton v-model="art.liked" :count="art.likes" />
        </div>
      </SmCard>
    </div>

    <!-- Article Preview Bottom Sheet -->
    <SmSheet
      v-model="sheetOpen"
      :title="readingItem?.title"
      :subtitle="readingItem?.tag"
    >
      <p v-if="readingItem" class="sheet-copy">
        {{ readingItem.excerpt }}
        <br /><br />
        Shygon Mobile UI 延续「暖茶森绿 × 亚麻浅沙」基因，优先保障拇指热区可达性，并针对触摸反馈定制了按压缩放与下拉手势阻尼。你可以向下拖动顶部短横条关闭此面板。
      </p>
      <SmButton
        variant="primary"
        block
        style="margin-top: 16px"
        @click="
          sheetOpen = false;
          show('已标记为已读灵感', 'forest')
        "
      >
        记入灵感手账
      </SmButton>
    </SmSheet>
  </div>
</template>

<style scoped>
.m-exp {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.m-exp__title {
  margin: 0 0 12px;
  font-size: 22px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.m-search {
  display: flex;
  align-items: center;
  gap: 9px;
  height: 44px;
  padding: 0 14px;
  border-radius: 15px;
  background: var(--sg-bg-elevated);
  border: 1px solid var(--sg-border-default);
  box-shadow: inset 0 1.5px 3px rgba(45, 39, 27, 0.055), 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
}
.m-search__icon {
  color: var(--sg-text-tertiary);
}
.m-search input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--sg-font-sans);
  font-size: 14px;
  color: var(--sg-text-primary);
}
.m-search input::placeholder {
  color: var(--sg-text-disabled);
}

.m-cats {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: 2px;
}
.m-cats::-webkit-scrollbar { display: none; }

.m-cat {
  padding: 7px 14px;
  border-radius: var(--sg-radius-pill);
  border: 1px solid var(--sg-border-default);
  background: var(--sg-elevated-grad);
  color: var(--sg-text-secondary);
  font-family: var(--sg-font-sans);
  font-size: 12.5px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: inset 0 1px 0 var(--sg-rim-light), var(--sg-shadow-xs);
  transition: background-color 180ms, color 180ms, transform 150ms;
}
.m-cat.is-active {
  background: var(--sg-primary-gradient);
  border-color: transparent;
  color: var(--sg-text-on-primary);
  box-shadow: inset 0 1px 0 var(--sg-rim-primary), var(--sg-shadow-primary);
}

.m-carousel {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  margin: 0 -16px;
  padding: 2px 16px 6px;
}
.m-carousel::-webkit-scrollbar { display: none; }

.m-story {
  flex: 0 0 236px;
  scroll-snap-align: start;
  height: 136px;
  padding: 16px;
  border-radius: 22px;
  color: #F7F3EA;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.2),
    0 12px 24px -10px rgba(24, 42, 30, 0.36);
  cursor: pointer;
  transition: transform 180ms var(--sg-ease-spring);
}
.m-story:active {
  transform: scale(0.97);
}
.m-story h3 {
  margin: 0 0 3px;
  font-size: 15px;
  font-weight: 700;
}
.m-story p {
  margin: 0;
  font-size: 11.5px;
  opacity: 0.82;
}

.m-articles {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.art-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 9px;
}

.art-save {
  border: none;
  background: transparent;
  color: var(--sg-text-tertiary);
  padding: 4px;
  cursor: pointer;
  transition: color 180ms, transform 220ms var(--sg-ease-spring);
}
.art-save.is-saved {
  color: var(--sg-amber-500);
  transform: scale(1.12);
}

.art-title {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.4;
}

.art-excerpt {
  margin: 0 0 13px;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--sg-text-secondary);
}

.art-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.art-read {
  font-size: 12px;
  font-weight: 600;
  color: var(--sg-primary-600);
}

.sheet-copy {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.72;
  color: var(--sg-text-secondary);
}
</style>
