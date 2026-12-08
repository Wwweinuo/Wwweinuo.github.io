<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { withBase } from 'vitepress'

const artworks = [
  { title: '镜海逆流', slug: 'mirror-sea', bytes: 2819780, alt: '六花伸手触碰月光下的镜海，镜面从指尖裂开' },
  { title: '绯焰钟楼', slug: 'crimson-clocktower', bytes: 2848194, alt: '六花手持黑伞回望，夕阳穿过钟楼破碎的彩窗' },
  { title: '极光裂界', slug: 'aurora-rift', bytes: 2845815, alt: '极光下的冰原裂开，六花的金瞳和掌心的火星同时亮起' },
]
type Artwork = typeof artworks[number]

const asset = (filename: string) => withBase('/gallery/rikka/files/' + filename)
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
  <section class="gallery" aria-labelledby="gallery-title">
    <header class="gallery-header">
      <img class="cover" :src="asset('aurora-rift.webp')" alt="" width="640" height="640" />
      <div class="orbit" aria-hidden="true"></div>
      <div class="hero-copy">
        <p class="eyebrow"><span aria-hidden="true">✦</span> 头像画廊</p>
        <h1 id="gallery-title">小鸟游<span>六花</span></h1>
        <p class="spec">{{ artworks.length }} 张原图 <span aria-hidden="true">/</span> 1254 × 1254 px</p>
        <a class="pack" :href="asset('rikka-avatars.zip')" download="六花头像.zip">
          <span class="download-icon" aria-hidden="true"></span>下载整套 ZIP
        </a>
      </div>
    </header>

    <div class="works">
      <figure v-for="art in artworks" :key="art.slug">
        <a class="thumbnail" :href="asset(art.slug + '.png')"
           :aria-label="'查看大图：' + art.title" aria-haspopup="dialog"
           @click.exact.prevent="preview(art)">
          <img :src="asset(art.slug + '.webp')" :alt="art.alt" width="640" height="640" />
        </a>
        <figcaption>
          <div>
            <h2>{{ art.title }}</h2>
            <p class="file-meta">PNG · {{ fileSize(art.bytes) }}</p>
          </div>
          <a class="download" :href="asset(art.slug + '.png')" :download="art.title + '.png'"
             :aria-label="'下载原图：' + art.title"><span class="download-icon" aria-hidden="true"></span>下载原图</a>
        </figcaption>
      </figure>
    </div>

    <dialog ref="dialog" class="viewer" aria-labelledby="preview-title"
            @click.self="dialog?.close()" @close="selected = undefined">
      <div v-if="selected" class="preview">
        <div class="viewer-bar">
          <h2 id="preview-title">{{ selected.title }}</h2>
          <button type="button" autofocus @click="dialog?.close()">关闭</button>
        </div>
        <img :src="asset(selected.slug + '.png')" :alt="selected.alt" width="1254" height="1254" />
        <a class="download" :href="asset(selected.slug + '.png')" :download="selected.title + '.png'">
          <span class="download-icon" aria-hidden="true"></span>下载原图 PNG · {{ fileSize(selected.bytes) }}
        </a>
      </div>
    </dialog>
  </section>
</template>

<style scoped>
/* Keep the gallery palette local to this route, including its page margins. */
:global(.rikka-gallery-page) {
  --gallery-bg: #f3f0f6;
  --gallery-tint: #eae3f1;
  --card-bg: #fcfafc;
  --ink: #30293d;
  --muted: #665e72;
  --edge: #d9d0e1;
  --accent: #6e485e;
  --vp-c-brand-1: var(--accent);
  --gold: #f1d59c;
  --display-font: "Noto Serif CJK SC", "Songti SC", "STSong", "SimSun", serif;
  background: var(--gallery-bg);
}
:global(.dark .rikka-gallery-page) {
  --gallery-bg: #100f19;
  --gallery-tint: #231d32;
  --card-bg: #201d2c;
  --ink: #f4edf8;
  --muted: #b6aec4;
  --edge: #433b51;
  --accent: #e8c997;
}
:global(.rikka-gallery-page .VPContent) {
  background: radial-gradient(ellipse at 55% 0%, var(--gallery-tint), transparent 70%), var(--gallery-bg);
}
.gallery {
  max-width: 1280px;
  margin: auto;
  padding: clamp(18px, 3vw, 42px) clamp(16px, 4vw, 54px) clamp(40px, 6vw, 76px);
  color: var(--ink);
}
.gallery-header {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 1px solid #52455c;
  border-radius: 8px;
  color: #fff7f2;
  background: radial-gradient(ellipse at 30% 115%, #3b294d, transparent 69%), #151323;
}
.cover {
  position: absolute;
  inset: 0 0 0 auto;
  width: 69%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 46%;
  mask-image: linear-gradient(to right, transparent, #000 37%);
}
.orbit {
  position: absolute;
  pointer-events: none;
  top: -38%;
  left: 1%;
  width: 44%;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid #dfba8136;
  outline: 1px solid #dfba812b;
  outline-offset: 8px;
  transform: rotate(-24deg);
}
.orbit::before, .orbit::after {
  content: "";
  position: absolute;
  border-radius: 50%;
}
.orbit::before { inset: 8%; border: 1px dashed #dfba813b; }
.orbit::after {
  left: 49%;
  bottom: -3px;
  width: 5px;
  height: 5px;
  background: var(--gold);
  box-shadow: 0 0 10px 2px #e2af6d80;
}
.hero-copy {
  position: relative;
  width: fit-content;
  padding: clamp(36px, 4.5vw, 62px) clamp(24px, 4.3vw, 62px);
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
h1, h2 { font-family: var(--display-font); }
h1 {
  margin: 14px 0;
  font-size: clamp(44px, 5.4vw, 76px);
  font-weight: 700;
  letter-spacing: .035em;
  line-height: 1.1;
}
h1 span { color: var(--gold); }
.spec { color: #e0d8e6; font-size: 14px; }
.spec span { margin: 0 6px; color: #c4a1a0; }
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
  border-radius: 4px;
  background: var(--gold);
  color: #302333;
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
  margin-top: clamp(20px, 2.5vw, 34px);
}
figure {
  min-width: 0;
  margin: 0;
  border: 1px solid var(--edge);
  border-radius: 7px;
  background: var(--card-bg);
}
.thumbnail { display: block; overflow: hidden; border-radius: 6px 6px 0 0; cursor: zoom-in; }
.thumbnail img { display: block; width: 100%; height: auto; }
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
h2 { font-size: 22px; font-weight: 700; letter-spacing: .05em; line-height: 1.35; }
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
  border: 1px solid var(--edge);
  border-radius: 8px;
  background: var(--card-bg);
  color: var(--ink);
  max-width: calc(100vw - 24px);
  max-height: calc(100dvh - 24px);
  overflow: auto;
}
.viewer::backdrop { background: #0c0a17e8; }
.viewer-bar { padding: 4px 12px 4px 16px; }
.viewer-bar button { min-height: 44px; padding: 0 10px; color: var(--muted); }
.preview img {
  display: block;
  width: min(1254px, calc(100vw - 28px), max(160px, calc(100dvh - 132px)));
  height: auto;
}
.preview > .download { margin: 2px 16px; }
@media (max-width: 640px) {
  .gallery { padding-inline: 16px; }
  .gallery-header { display: flex; align-items: end; min-height: 360px; }
  .cover {
    width: 100%;
    height: 76%;
    object-position: 50% 64%;
    mask-image: linear-gradient(to bottom, #000 52%, transparent);
  }
  .gallery-header::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, #141021 2%, #141021eb 20%, transparent 70%);
    pointer-events: none;
  }
  .orbit { display: none; }
  .hero-copy { z-index: 1; padding: 22px; }
  h1 { margin: 6px 0; }
  .pack { margin-top: 14px; }
}
</style>
