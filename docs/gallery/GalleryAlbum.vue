<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { withBase } from 'vitepress'
import { albumUrl, artworkTitle, fileFormat, thumbnailFile, type Album, type Artwork } from './albums'
import './gallery.css'

const props = defineProps<{ album: Album }>()
const asset = (file: string) => albumUrl(props.album) + 'files/' + file
const fileSize = (bytes: number) => (bytes / 1024 ** 2).toFixed(2) + ' MiB'
const dialog = ref<HTMLDialogElement>()
const selected = ref<Artwork>()

async function preview(artwork: Artwork) {
  selected.value = artwork
  await nextTick()
  dialog.value?.showModal()
}
</script>

<template>
  <section :class="['gallery', album.slug]" aria-labelledby="gallery-title">
    <header class="gallery-header">
      <img class="cover" :src="withBase(album.cover)" alt="" fetchpriority="high" />
      <div class="hero-copy">
        <p class="eyebrow"><a :href="withBase('/gallery/')">画廊</a><span aria-hidden="true">/</span>{{ album.series }}</p>
        <h1 id="gallery-title" v-if="album.slug === 'rikka'">小鸟游<span>六花</span></h1>
        <h1 id="gallery-title" v-else>{{ album.name }}</h1>
        <p class="collection-name">{{ album.subtitle }}</p>
        <a class="pack" :href="asset(album.archive)" :download="album.archiveName">
          <span class="download-icon" aria-hidden="true"></span>下载整套 ZIP
        </a>
      </div>
    </header>

    <div class="collection-bar">
      <h2>相册作品</h2>
      <p class="spec">{{ album.artworks.length }} 张</p>
    </div>
    <div class="works">
      <figure v-for="art in album.artworks" :key="art.file">
        <a class="thumbnail" :href="asset(art.file)"
           :aria-label="'查看大图：' + artworkTitle(art)" aria-haspopup="dialog"
           @click.exact.prevent="preview(art)">
          <img :src="asset(thumbnailFile(art))" :alt="art.alt" :width="art.width" :height="art.height" loading="lazy" decoding="async" />
        </a>
        <figcaption>
          <div>
            <h3>{{ artworkTitle(art) }}</h3>
            <p class="file-meta">{{ art.width }} × {{ art.height }} · {{ fileFormat(art) }} · {{ fileSize(art.bytes) }}</p>
          </div>
          <a class="download" :href="asset(art.file)" :download="art.name"
             :aria-label="'下载原图：' + artworkTitle(art)"><span class="download-icon" aria-hidden="true"></span>下载原图</a>
        </figcaption>
      </figure>
    </div>

    <dialog ref="dialog" class="viewer" aria-labelledby="preview-title"
            @click.self="dialog?.close()" @close="selected = undefined">
      <div v-if="selected" class="preview">
        <div class="viewer-bar">
          <h2 id="preview-title">{{ artworkTitle(selected) }}</h2>
          <button type="button" autofocus @click="dialog?.close()">关闭</button>
        </div>
        <img :src="asset(selected.file)" :alt="selected.alt" :width="selected.width" :height="selected.height" />
        <a class="download" :href="asset(selected.file)" :download="selected.name">
          <span class="download-icon" aria-hidden="true"></span>下载原图 {{ fileFormat(selected) }} · {{ fileSize(selected.bytes) }}
        </a>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
.gallery {
  --gutter: max(clamp(18px, 5vw, 64px), calc((100% - 1180px) / 2));
  padding-bottom: clamp(40px, 5vw, 72px);
  color: var(--ink);
}
.gallery-header {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  min-height: clamp(350px, 35vw, 600px);
  padding: 42px var(--gutter);
  border-bottom: 1px solid var(--metal);
  color: #fff9f2;
  background: #151729;
}
.cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 66% 43%;
}
.keqing .gallery-header { background: linear-gradient(108deg, #1c1830, #463358); }
.keqing .cover {
  left: auto;
  width: 66%;
  object-position: 50% 13%;
  mask-image: linear-gradient(90deg, transparent, #000 35%);
}
.gallery-header::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(90deg, #141528b8, transparent 59%), linear-gradient(0deg, #101124a8, transparent 28%);
}
.hero-copy {
  position: relative;
  z-index: 1;
  text-shadow: 0 2px 18px #10102699;
}
.eyebrow, .spec, .file-meta { margin: 0; }
.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--gold);
  font-size: 13px;
  letter-spacing: .18em;
}
.eyebrow::after { content: ""; width: 42px; height: 1px; background: #eac89180; }
.eyebrow a:hover { text-decoration: underline; }
h1, h2, h3, .collection-name { font-family: var(--display-font); }
h1 {
  margin: 14px 0;
  font-size: clamp(44px, 5.6vw, 84px);
  font-weight: 700;
  letter-spacing: .035em;
  line-height: 1.1;
}
h1 span { color: var(--gold); }
.collection-name { margin: 0; font-size: clamp(16px, 1.5vw, 21px); letter-spacing: .12em; }
.collection-bar, .works { margin-inline: var(--gutter); }
.collection-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: clamp(26px, 3vw, 40px);
}
.collection-bar::after {
  content: "";
  order: 1;
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, var(--metal), var(--edge));
}
.spec { order: 2; color: var(--muted); font-size: 13px; }
.pack, .download {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 44px;
  font-size: 14px;
  font-weight: 600;
}
.pack {
  margin-top: 24px;
  padding: 0 19px;
  border-radius: 3px;
  background: var(--gold);
  color: #302333;
  text-shadow: none;
}
.pack:hover { background: #ffe9bd; }
.download-icon {
  position: relative;
  width: 14px;
  height: 15px;
  border-bottom: 1.5px solid currentColor;
}
.download-icon::before, .download-icon::after { content: ""; position: absolute; }
.download-icon::before { left: 6px; top: 0; height: 10px; border-left: 1.5px solid; }
.download-icon::after {
  left: 3.5px;
  top: 5px;
  width: 6.5px;
  height: 6.5px;
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
}
.works {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr));
  gap: clamp(16px, 2vw, 26px);
  margin-top: 15px;
}
figure {
  min-width: 0;
  margin: 0;
  border: 1px solid var(--edge);
  border-radius: 4px;
  background: var(--card-bg);
  box-shadow: 0 7px 24px #14122615;
}
.thumbnail { display: block; overflow: hidden; border-radius: 3px 3px 0 0; border-bottom: 1px solid var(--metal); cursor: zoom-in; }
.thumbnail { aspect-ratio: 1; background: var(--gallery-tint); }
.keqing .thumbnail { aspect-ratio: 1 / 2; }
.thumbnail img { display: block; width: 100%; height: 100%; object-fit: contain; }
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .thumbnail img { transition: transform .35s ease; }
  .thumbnail:hover img { transform: scale(1.025); }
}
figcaption, .viewer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
figcaption { flex-wrap: wrap; padding: 14px clamp(12px, 1.4vw, 20px); }
h2, h3 { font-size: 22px; font-weight: 700; letter-spacing: .05em; line-height: 1.35; }
.file-meta {
  margin-top: 4px;
  color: var(--muted);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  line-height: 1.5;
}
.download { color: var(--accent); }
.download:hover, .viewer-bar button:hover { text-decoration: underline; text-underline-offset: 4px; }
.gallery :focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.pack:focus-visible { outline-color: #fff; }
.viewer {
  margin: auto;
  padding: 0;
  border: 1px solid var(--metal);
  border-radius: 4px;
  background: var(--card-bg);
  color: var(--ink);
  max-width: calc(100vw - 24px);
  max-height: calc(100dvh - 24px);
  overflow: auto;
}
.viewer::backdrop { background: #0e1020eb; }
.viewer-bar { padding: 4px 12px 4px 16px; }
.viewer-bar button { min-height: 44px; padding: 0 10px; color: var(--muted); }
.preview img {
  display: block;
  width: auto;
  height: auto;
  max-width: calc(100vw - 28px);
  max-height: max(160px, calc(100dvh - 132px));
  margin-inline: auto;
}
.preview > .download { margin: 2px 16px; }
@media (max-width: 640px) {
  .gallery-header { display: block; min-height: 0; padding: 0; }
  .cover {
    position: relative;
    display: block;
    object-position: 80% center;
    height: clamp(220px, 65vw, 320px);
    mask-image: linear-gradient(#000 86%, transparent);
  }
  .gallery-header::after { display: none; }
  .keqing .cover {
    width: 100%;
    mask-image: linear-gradient(#000 86%, transparent);
  }
  .hero-copy { padding: 4px var(--gutter) 24px; }
  h1 { margin: 6px 0; }
  .pack { margin-top: 14px; }
}
</style>
