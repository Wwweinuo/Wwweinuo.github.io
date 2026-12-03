<script setup lang="ts">
import Giscus from '@giscus/vue'
import { useData } from 'vitepress'
import { computed } from 'vue'

const { page, frontmatter, isDark } = useData()

const discussionTerm = computed(() => {
  const { relativePath, isNotFound } = page.value
  const isBlogPost = relativePath.startsWith('blog/') && relativePath !== 'blog/index.md'
  const { comments, commentId } = frontmatter.value
  const commentsEnabled = comments === true || (isBlogPost && comments !== false)
  if (isNotFound || !commentsEnabled) {
    return null
  }

  const customTerm = typeof commentId === 'string' ? commentId.trim() : ''
  return customTerm || relativePath.replace(/\.md$/, '')
})
</script>

<template>
  <section v-if="discussionTerm" id="comments" class="blog-comments" aria-labelledby="comments-title">
    <h2 id="comments-title">评论</h2>
    <Giscus
      :key="discussionTerm"
      repo="Wwweinuo/Wwweinuo.github.io"
      repo-id="R_kgDOSk6Crw"
      category="Announcements"
      category-id="DIC_kwDOSk6Cr84DMiFA"
      mapping="specific"
      :term="discussionTerm"
      strict="1"
      reactions-enabled="1"
      input-position="top"
      :theme="isDark ? 'dark' : 'light'"
      lang="zh-CN"
      loading="lazy"
    />
  </section>
</template>

<style scoped>
.blog-comments {
  margin-block: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-divider);
}

.blog-comments h2 {
  margin-bottom: 16px;
  color: var(--vp-c-text-1);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
}
</style>
