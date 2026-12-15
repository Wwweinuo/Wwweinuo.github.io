<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as games } from './guides.data'
import './games.css'

const { page, frontmatter } = useData()
const game = computed(() => games.find(g => page.value.relativePath.startsWith(g.url.slice(1))))
</script>

<template>
  <div v-if="game" class="guide-meta">
    <a :href="withBase(game.url)">← {{ game.name }}攻略</a>
    <span class="guide-label">{{ frontmatter.category }}</span>
    <span>{{ frontmatter.version }}</span>
    <time :datetime="frontmatter.date">{{ frontmatter.date }} 更新</time>
  </div>
</template>
