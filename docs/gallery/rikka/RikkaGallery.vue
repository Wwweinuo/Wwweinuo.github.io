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
      <img class="cover" src="./rooftop-dusk.webp" alt="" width="2021" height="778" fetchpriority="high" />
      <div class="hero-copy">
        <p class="eyebrow"><span aria-hidden="true">✦</span> 中二病也要谈恋爱！</p>
        <h1 id="gallery-title">小鸟游<span>六花</span></h1>
        <p class="collection-name">邪王真眼 · 头像画廊</p>
        <a class="pack" :href="asset('rikka-avatars.zip')" download="六花头像.zip">
          <span class="download-icon" aria-hidden="true"></span>下载整套 ZIP
        </a>
      </div>
    </header>

    <div class="collection-bar">
      <h2>头像原图</h2>
      <p class="spec">{{ artworks.length }} 张 <span aria-hidden="true">/</span> 1254 × 1254 px</p>
    </div>
    <div class="works">
      <figure v-for="art in artworks" :key="art.slug">
        <a class="thumbnail" :href="asset(art.slug + '.png')"
           :aria-label="'查看大图：' + art.title" aria-haspopup="dialog"
           @click.exact.prevent="preview(art)">
          <img :src="asset(art.slug + '.webp')" :alt="art.alt" width="640" height="640" />
        </a>
        <figcaption>
          <div>
            <h3>{{ art.title }}</h3>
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
  --gallery-bg: #efedf7;
  --gallery-tint: #ddd8ee;
  --card-bg: #faf8ff;
  --ink: #302847;
  --muted: #645974;
  --edge: #cac1d8;
  --accent: #674368;
  --starlight: #a491b7;
  --metal: #95713d;
  --vp-c-bg: var(--gallery-bg);
  --vp-c-bg-alt: var(--card-bg);
  --vp-c-bg-soft: var(--gallery-tint);
  --vp-c-bg-elv: var(--card-bg);
  --vp-c-text-1: var(--ink);
  --vp-c-text-2: var(--muted);
  --vp-c-divider: var(--edge);
  --vp-c-gutter: var(--edge);
  --vp-nav-bg-color: var(--gallery-bg);
  --vp-c-brand-1: var(--accent);
  --gold: #ffdfa4;
  --display-font: "Noto Serif CJK SC", "Songti SC", "STSong", "SimSun", serif;
  background: var(--gallery-bg);
}
:global(.dark .rikka-gallery-page) {
  --gallery-bg: #101124;
  --gallery-tint: #29233e;
  --card-bg: #1e1d34;
  --ink: #f3efff;
  --muted: #c0b6d2;
  --edge: #48415d;
  --accent: #efce8e;
  --starlight: #706383;
  --metal: #c0a37c;
}
:global(.rikka-gallery-page .VPContent) {
  background:
    radial-gradient(circle at 22px 42px, var(--starlight) .65px, transparent 1.2px) 0 0 / 179px 147px,
    radial-gradient(circle at 71px 19px, var(--starlight) .7px, transparent 1.2px) 0 0 / 113px 211px,
    radial-gradient(ellipse at 70% 54%, var(--gallery-tint), transparent 76%), var(--gallery-bg);
}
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
.spec span { margin: 0 4px; color: var(--metal); }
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
  width: min(1254px, calc(100vw - 28px), max(160px, calc(100dvh - 132px)));
  height: auto;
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
  .hero-copy { padding: 4px var(--gutter) 24px; }
  h1 { margin: 6px 0; }
  .pack { margin-top: 14px; }
}
</style>
