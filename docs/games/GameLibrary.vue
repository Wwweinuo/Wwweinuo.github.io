<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as games } from './guides.data'
import './games.css'

const { page } = useData()
const game = computed(() => games.find(g => page.value.relativePath === g.url.slice(1) + 'index.md'))
const recent = games.flatMap(g => g.guides.map(guide => ({ ...guide, game: g.name })))
  .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order)
  .slice(0, 5)
const categories = computed(() => [...new Set(game.value?.guides.map(guide => guide.category))])
const category = ref('')
const visible = computed(() => game.value
  ? game.value.guides.filter(guide => !category.value || guide.category === category.value)
  : recent)

function readCategory() {
  const value = new URLSearchParams(location.search).get('category')
  category.value = value && categories.value.includes(value) ? value : ''
}

function choose(value: string) {
  category.value = value
  const url = new URL(location.href)
  if (value) url.searchParams.set('category', value)
  else url.searchParams.delete('category')
  history.replaceState(history.state, '', url)
}

onMounted(() => {
  readCategory()
  window.addEventListener('popstate', readCategory)
})
onUnmounted(() => window.removeEventListener('popstate', readCategory))
</script>

<template>
  <section class="game-library" aria-labelledby="game-title">
    <template v-if="game">
      <a class="games-back" :href="withBase('/games/')">← 全部游戏</a>
      <div class="game-cover game-banner">
        <img :src="withBase(game.cover)" alt="" />
        <div>
          <p class="game-subtitle">{{ game.subtitle }}</p>
          <slot />
          <p>{{ game.guides.length }} 篇攻略 · {{ game.guides[0].date }} 更新</p>
        </div>
      </div>
      <div class="game-categories" role="group" aria-label="攻略分类">
        <button v-for="name in ['', ...categories]" :key="name" type="button"
          :aria-pressed="category === name" @click="choose(name)">
          {{ name || '全部' }}
        </button>
      </div>
    </template>
    <template v-else>
      <div class="games-title">
        <svg viewBox="0 0 36 25" width="38" height="27" aria-hidden="true" shape-rendering="crispEdges">
          <path fill="currentColor" d="M6 2h8v2h8V2h8v2h2v4h2v6h2v8h-2v2h-6v-2h-2v-2h-2v-2H12v2h-2v2H8v2H2v-2H0v-8h2V8h2V4h2Z"/>
          <path fill="var(--vp-c-bg)" d="M8 7h3v3h3v3h-3v3H8v-3H5v-3h3Zm14 5h3v3h-3Zm5-4h3v3h-3Z"/>
        </svg>
        <slot />
      </div>
      <div class="game-covers">
        <a v-for="item in games" :key="item.url" :href="withBase(item.url)" class="game-cover">
          <img :src="withBase(item.cover)" alt="" fetchpriority="high" />
          <div>
            <p class="game-subtitle">{{ item.subtitle }}</p>
            <h2>{{ item.name }}</h2>
            <p>{{ item.guides.length }} 篇攻略</p>
          </div>
          <span class="cover-arrow" aria-hidden="true">→</span>
        </a>
      </div>
      <h2 class="games-recent">最近更新</h2>
    </template>
    <ul class="game-guides" aria-live="polite">
      <li v-for="guide in visible" :key="guide.url">
        <a :href="withBase(guide.url)">
          <span class="guide-label">{{ 'game' in guide ? guide.game : guide.category }}</span>
          <strong>{{ guide.title }}</strong>
          <span v-if="!game" class="guide-category">{{ guide.category }}</span>
          <time :datetime="guide.date">{{ guide.date }}</time>
          <span class="guide-chevron" aria-hidden="true">›</span>
        </a>
      </li>
    </ul>
  </section>
</template>
