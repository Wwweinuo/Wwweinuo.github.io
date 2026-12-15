<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { artifacts, floors, materials, type Start } from './legendary'

const target = ref('天启')
onMounted(() => {
  const id = new URLSearchParams(location.search).get('weapon')
  const match = artifacts.find(a => a.icon === id)
  if (match) target.value = match.name
})
const start = ref<Start>('raw')
const rooms = ref<(typeof floors[number])[]>([])
const item = computed(() => artifacts.find(a => a.name === target.value))
const sawGloomWood = ref(true)
const plan = computed(() => materials(target.value, start.value, rooms.value, sawGloomWood.value))
const stage = computed(() => start.value === 'raw' ? '暗银' : start.value === 'silver' ? '血劫' : '传说')
const sources = [
  ['银光山丘 · 神圣银矿', ['银矿石']],
  ['光明港 · 大教堂、广场', ['黄金珠宝']],
  ['幽腐之地 · 机械敌人、废料堆', ['科技废料', '充能完毕的电池']],
  ['幽腐之地 · 树木', ['幽暗木料']],
  ['幽腐之地 · 变异生物', ['变异油脂']],
  ['奥克维尔 · 腐蚀的橡树', ['腐蚀的橡木']],
  ['奥克维尔 · 毒刃堡垒西侧', ['金刚砂']],
  ['诅咒森林 · 幽灵水晶矿脉', ['幽灵水晶']],
  ['邓利农场 · 闹鬼铁矿、石英矿', ['铁矿石', '石英']],
  ['法尔班森林 · 强盗铜矿、硫磺采石场', ['铜矿石', '硫磺矿石']],
  ['墓地、矿脉和树林', ['骸骨', '石头', '木料']],
  ['有血液的生物', ['血液精华']],
  ['宝石矿脉 · 同色宝石可逐级合成', [...new Set(artifacts.map(a => '天然' + a.gem))]],
] as const

const shopping = computed(() => sources.map(([place, items]) => ({
  place, items: items.filter(key => plan.value.need[key]),
})).filter(group => group.items.length))

function format(n: number) {
  return n.toLocaleString('zh-CN')
}

function iconUrl(icon: string) {
  return withBase(`/games/v-rising/${icon}.webp`)
}
</script>

<template>
  <div class="planner">
    <fieldset class="picker">
      <legend>选择传说武器</legend>
      <div class="artifacts">
        <label v-for="a in artifacts" :key="a.name" :title="a.name + ' · ' + a.kind">
          <input v-model="target" type="radio" name="artifact" :value="a.name" :aria-label="a.name + ' · ' + a.kind" />
          <img class="item-art" :src="iconUrl(a.icon)" width="52" height="52" alt="" />
          <span>{{ a.name }}</span>
        </label>
        <label title="全收集 · 15 件各一把">
          <input v-model="target" type="radio" name="artifact" value="全部" aria-label="全收集 · 15 件各一把" />
          <svg class="item-art" width="52" height="52" viewBox="0 0 52 52" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="11" y="11" width="12" height="12" rx="2" />
            <rect x="29" y="11" width="12" height="12" rx="2" />
            <rect x="11" y="29" width="12" height="12" rx="2" />
            <rect x="29" y="29" width="12" height="12" rx="2" />
          </svg>
          <span>全收集</span>
        </label>
      </div>
    </fieldset>
    <div class="options">
      <label>已有进度
        <select v-model="start">
          <option value="raw">从零备料</option>
          <option value="silver">已有暗银底材</option>
          <option value="sanguine">已有血劫底材</option>
        </select>
      </label>
      <fieldset class="rooms">
        <legend>已生效的地板加成</legend>
        <label v-for="floor in floors" :key="floor">
          <input v-model="rooms" type="checkbox" :value="floor" />{{ floor }}
        </label>
      </fieldset>
    </div>
    <div class="bill" aria-live="polite">
      <img v-if="item" class="item-art preview" :src="iconUrl(item.icon)" width="76" height="76" :alt="item.name" />
      <div>
        <strong>远古熔炉 · {{ item ? item.name + '碎片 × 1' : '15 种同名碎片各 1' }} ＋
          {{ item ? '血劫' + item.kind : '对应血劫底材' }} × {{ plan.n }} ＋ 玛瑙之泪 × {{ plan.tears }}</strong>
        <template v-if="item">
          商人选「{{ item.kind }}」<template v-if="item.kind === '反手刃'">，两种传说共用这一类</template>。
          <template v-if="start === 'raw'">暗银解锁 · {{ item.unlock }}。</template>
          <template v-if="start !== 'sanguine'">血劫配方 · {{ item.kind === '鞭' ? '西蒙·贝尔蒙特' : '阅览室' }}，无瑕{{ item.gem }} × 1。</template>
          <a :href="withBase('/games/v-rising/builds?weapon=' + item.icon)">查看对应流派 →</a>
        </template>
        <template v-else>反手刃需要两把。已选的起始进度应用于全部 15 件。</template>
      </div>
    </div>

    <details class="custom-block details">
      <summary>15 件对照表 · 名称、底材、无瑕宝石、暗银解锁</summary>
      <table class="catalog">
        <thead><tr><th>传说</th><th>底材类型</th><th>无瑕宝石</th><th>暗银解锁</th></tr></thead>
        <tbody>
          <tr v-for="a in artifacts" :key="a.name" :class="{ chosen: a === item }">
            <th scope="row">
              <span class="item-name"><img class="item-art" :src="iconUrl(a.icon)" width="34" height="34" alt="" />{{ a.name }}</span>
            </th>
            <td>{{ a.kind }}</td><td>{{ a.gem }}</td><td>{{ a.unlock }}</td>
          </tr>
        </tbody>
      </table>
      <p>血劫配方在阅览室研究，血劫鞭由西蒙·贝尔蒙特解锁。</p>
    </details>

    <details class="custom-block details">
      <summary>逐层配方 · 从{{ stage }}阶段开始，查看工作台和批次</summary>
      <ol class="recipes">
        <li v-for="step in plan.steps" :key="step.item">
          <div>
            <b>{{ step.item }} × {{ format(step.count) }}</b>
            <span>{{ step.station }} · {{ format(step.batches) }} 批</span>
          </div>
          每批出 {{ step.output }}<template v-if="step.item === '毒液树汁'">，另得木板 1</template><template v-if="step.item === '变异油脂'">，另得木板 4</template> ·
          {{ Object.entries(step.inputs).map(([name, qty]) => name + ' × ' + qty).join(' ＋ ') }}
          <small v-if="step.output * step.batches > step.count">余 {{ step.output * step.batches - step.count }} 个</small>
        </li>
      </ol>
    </details>

    <div class="list-title">原料合计 <span>默认倍率 · 不含建台与随机抽取费</span></div>
    <label class="grease"><input type="checkbox" v-model="sawGloomWood" />用幽暗木料加工变异油脂（取消则直接拾取）</label>
    <div v-for="group in shopping" :key="group.place" class="row">
      <span>{{ group.place }}</span>
      <div>
        <div v-for="key in group.items" :key="key">
          {{ key === '充能完毕的电池' ? '耗尽的电池' : key }}
          <b>× {{ format(plan.need[key]) }}</b>
        </div>
      </div>
    </div>
    <p class="notes">
      电池按消耗量列出。去幽腐之地北部闪电采集器，按十节一批备 {{ format(Math.ceil(plan.need.充能完毕的电池 / 10) * 10) }} 节。
      <template v-if="plan.reused">已抵扣锯木时产出的 {{ plan.reused }} 块木板。</template>
      <template v-if="start === 'raw'">原初血液精华也可改用 {{ (rooms.includes('炼金室') ? 3 : 4) * plan.n }} 颗精妙之心，省去全部血液精华。</template>
    </p>
  </div>
</template>

<style scoped>
.planner { font-size: 14px; line-height: 1.65; font-variant-numeric: tabular-nums; }
fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
.picker legend { color: var(--vp-c-text-1); font-size: 16px; font-weight: 600; margin: 4px 0 12px; }
.artifacts { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 14px 4px; }
.artifacts label { position: relative; display: flex; align-items: center; flex-direction: column; gap: 6px; cursor: pointer; }
.artifacts label span { font-size: 12px; text-align: center; line-height: 1.4; }
.artifacts input { position: absolute; inset: 0; margin: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.item-art { display: block; flex: none; object-fit: contain; background: #19151f; border-radius: 7px; }
.artifacts svg { color: #f4bb74; }
.artifacts input:checked + .item-art { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.artifacts input:checked ~ span { color: var(--vp-c-brand-1); font-weight: 650; }
.artifacts input:focus-visible ~ span { text-decoration: underline 2px; text-underline-offset: 3px; }
.artifacts label:has(:focus-visible) { outline: 2px solid var(--vp-c-brand-1); outline-offset: 1px; border-radius: 6px; }
@media (hover: hover) {
  .artifacts label:hover .item-art { background: #382837; }
  .artifacts label:hover span { color: var(--vp-c-brand-1); }
}
.options { display: grid; grid-template-columns: minmax(165px, 1fr) 2fr; gap: 22px; margin: 20px 0 14px; }
.options > label { display: grid; gap: 4px; min-width: 0; color: var(--vp-c-text-2); font-size: 13px; }
select {
  width: 100%;
  padding: 9px 10px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font: inherit;
  font-size: 16px;
  appearance: auto;
}
.rooms { display: flex; align-items: center; flex-wrap: wrap; gap: 0 18px; }
.grease { margin-bottom: 6px; font-size: 13px; }
.rooms label, .grease { display: flex; align-items: center; gap: 6px; min-height: 38px; cursor: pointer; }
legend, .row > span, .list-title span, .recipes span, .notes { color: var(--vp-c-text-2); font-size: 13px; font-weight: 400; }
input { flex: none; width: 16px; height: 16px; accent-color: var(--vp-c-brand-1); }
:is(select, input):focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.bill { display: flex; align-items: center; gap: 14px; background: var(--vp-c-brand-soft); padding: 14px 16px; border-radius: 6px; }
.bill strong { display: block; font-size: 16px; margin-bottom: 5px; }
.planner details { margin: 10px 0; }
.catalog { width: 100%; display: table; font-size: 14px; }
.catalog :is(th, td) { padding: 7px 9px; font-size: inherit; }
.catalog tbody th { background: transparent; font-weight: 500; }
.item-name { display: flex; align-items: center; gap: 8px; }
.catalog .chosen { background: var(--vp-c-brand-soft); }
.recipes { list-style: none; padding: 0; font-size: 14px; margin: 0; }
.recipes li { padding: 9px 0; margin: 0; border-top: 1px solid var(--vp-c-divider); line-height: inherit; }
.recipes li > div, .list-title { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 3px 10px; }
.recipes small { margin-left: 8px; color: var(--vp-c-brand-1); }
.list-title { font-size: 18px; font-weight: 600; margin: 24px 0 10px; align-items: baseline; }
.row { display: grid; grid-template-columns: 45% 1fr; border-top: 1px solid var(--vp-c-divider); padding-block: 8px; align-items: center; }
.row > div > div { display: flex; justify-content: space-between; gap: 8px; }
.notes { line-height: 1.7; }
@media (max-width: 675px) {
  .artifacts { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px 4px; }
  .artifacts .item-art { width: 46px; height: 46px; }
  .options { grid-template-columns: 1fr; gap: 10px; }
  .options > label { grid-template-columns: 64px 1fr; align-items: center; }
  .rooms { gap: 0 10px; }
  .rooms label { min-height: 44px; font-size: 13px; }
  .bill { display: flow-root; }
  .preview { float: left; width: 54px; height: 54px; margin: 0 12px 5px 0; }
}
@media (max-width: 600px) {
  .row { grid-template-columns: 1fr; gap: 3px; }
  .catalog { table-layout: fixed; font-size: 12px; }
  .catalog :is(th, td) { padding: 6px 3px; overflow-wrap: anywhere; }
  .catalog thead th:first-child { width: 35%; }
  .item-name { flex-direction: column; text-align: center; gap: 2px; }
}
@media (max-width: 350px) {
  .rooms { display: grid; grid-template-columns: 1fr 1fr; }
}
</style>
