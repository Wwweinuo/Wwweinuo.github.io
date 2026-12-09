<script setup lang="ts">
import { withBase } from 'vitepress'
import { albums, albumUrl } from './albums'
import './gallery.css'
</script>

<template>
  <section class="album-index" aria-labelledby="gallery-title">
    <h1 id="gallery-title">画廊</h1>
    <p class="source-note">画廊里有些图片是我收藏的他人作品，因为喜欢，想和大家分享。</p>
    <div class="albums">
      <a v-for="album in albums" :key="album.slug" :href="albumUrl(album)" :class="['album', album.slug]">
        <div class="album-cover">
          <img :src="withBase(album.cover)" alt="" />
          <div class="caption">
            <p>{{ album.series }}</p>
            <h2>{{ album.name }}</h2>
            <span>{{ album.artworks.length }} 张作品</span>
          </div>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.album-index {
  max-width: 1244px;
  margin: auto;
  padding: clamp(32px, 5vw, 72px) clamp(18px, 4vw, 32px);
}
h1, h2 { font-family: var(--display-font); font-weight: 700; line-height: 1.15; }
h1 { color: var(--ink); font-size: clamp(36px, 5vw, 60px); }
.source-note {
  margin-block: 8px 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.7;
}
.albums { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(16px, 2vw, 28px); margin-top: 24px; }
.album-cover {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: clamp(280px, 32vw, 420px);
  overflow: hidden;
  isolation: isolate;
  border: 1px solid var(--metal);
  border-radius: 4px;
  color: #fff9f2;
  background: #1b1930;
}
.album img { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; }
.rikka img { object-position: 72% center; }
.keqing img { object-position: center 15%; }
.album-cover::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(0deg, #141223f2, #14122388 26%, transparent 62%);
  content: "";
}
.caption { padding: clamp(20px, 3vw, 36px); }
.caption p { color: var(--gold); font-size: 13px; letter-spacing: .1em; }
.caption h2 { margin: 5px 0 8px; font-size: clamp(27px, 3vw, 40px); }
.caption span { font-size: 14px; }
.album:hover h2 { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; }
.album:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .album-cover { transition: transform 200ms ease-out, box-shadow 200ms ease-out; }
  .album:hover .album-cover {
    transform: translateY(-5px);
    box-shadow: 0 10px 24px #14122333;
  }
}
@media (max-width: 640px) {
  .albums { grid-template-columns: 1fr; }
  .album-cover { min-height: clamp(240px, 70vw, 320px); }
}
</style>
