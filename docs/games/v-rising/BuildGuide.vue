<script setup lang="ts">
import { onMounted, shallowRef } from 'vue'
import { withBase } from 'vitepress'
import { amulets, armour, builds, passives } from './loadouts'

const roles = ['法术一', '法术二', '位移', '终极']
const current = shallowRef(builds[0])

onMounted(() => {
  const id = new URLSearchParams(location.search).get('weapon')
  current.value = builds.find(build => build.weapon.icon === id) ?? builds[0]
})

function select(build: typeof builds[number]) {
  current.value = build
  const url = new URL(location.href)
  url.searchParams.set('weapon', build.weapon.icon)
  history.replaceState(history.state, '', url)
}
</script>

<template>
  <section class="builds" aria-label="流派配装速查">
    <fieldset>
      <legend>选流派 <span>武器图标对应后期传说，起步可用普通同类武器</span></legend>
      <div class="choices">
        <label v-for="build in builds" :key="build.weapon.icon" :class="{ chosen: current === build }">
          <input type="radio" name="build" :value="build.weapon.icon" :checked="current === build"
            :aria-label="build.name + ' · ' + build.weapon.kind" @change="select(build)" />
          <img :src="withBase('/games/v-rising/' + build.weapon.icon + '.webp')" alt="" width="38" height="38" />
          <span>{{ build.name }}<small>{{ build.weapon.kind }}</small></span>
        </label>
      </div>
    </fieldset>

    <div class="intro" aria-live="polite">
      <strong>{{ current.name }}</strong>
      <span>{{ current.use }}</span>
    </div>
    <div class="skills">
      <div v-for="(skill, index) in current.skills" :key="skill.name" class="skill">
        <img :src="withBase('/games/v-rising/spells/' + skill.icon + '.webp')" width="44" height="44" alt="" />
        <div><small>{{ roles[index] }}</small><b>{{ skill.name }}</b></div>
        <span>{{ skill.effect }}</span>
        <span>{{ skill.source.replace(/^(\d+) /, '$1 级 ') }}</span>
      </div>
    </div>

    <dl class="route">
      <dt>起步</dt><dd>{{ current.start }}</dd>
      <dt>成型</dt><dd>{{ current.ready }}</dd>
      <dt>循环</dt><dd>{{ current.loop }}</dd>
      <dt>换招</dt><dd>{{ current.swap }}</dd>
    </dl>

    <h3>配装优先级</h3>
    <dl>
      <dt>血型</dt><dd>{{ current.blood }}</dd>
      <dt>套装</dt><dd>{{ armour[current.set].join(' → ') }}</dd>
      <dt>护符</dt><dd>{{ amulets[current.amulet] }} · 无瑕{{ current.amulet }} × 4</dd>
      <dt>词条</dt><dd>{{ current.rolls }}</dd>
      <dt>珠宝</dt><dd>{{ current.jewel }}</dd>
      <dt>被动</dt>
      <dd class="passives">
        <span v-for="(name, i) in current.passive" :key="name">
          {{ i + 1 }}. {{ passives[name] }} <small lang="en">{{ name }}</small>
        </span>
      </dd>
    </dl>

    <div class="upgrade">
      <img :src="withBase('/games/v-rising/' + current.weapon.icon + '.webp')" alt="" width="58" height="58" />
      <div>
        <div class="weapon">
          <b>{{ current.weapon.name }} · {{ current.weapon.kind }}</b>
          <a :href="withBase('/games/v-rising/legendary-weapons?weapon=' + current.weapon.icon)">查获取与原料 →</a>
        </div>
        {{ current.upgrade }}
      </div>
    </div>
  </section>
</template>

<style scoped>
.builds {
  --muted: var(--vp-c-text-2);
  --accent: var(--vp-c-brand-1);
  --line: var(--vp-c-divider);
  font-size: 15px;
  line-height: 1.7;
  font-variant-numeric: tabular-nums;
}
fieldset { min-width: 0; border: 0; padding: 0; margin: 0; }
legend { padding: 0; font-weight: 600; font-size: 16px; }
legend span, small { font-size: 12px; color: var(--muted); font-weight: 400; }
legend span { margin-left: 10px; font-size: 13px; }
.choices {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 5px;
  margin: 9px 0 24px;
}
label {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  font-size: 14px;
  font-weight: 550;
  line-height: 1.45;
  cursor: pointer;
}
label small { display: block; }
input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
img { display: block; flex: none; border-radius: 5px; background: #19151f; }
label.chosen {
  background: var(--vp-c-brand-soft);
  box-shadow: inset 0 0 0 1.5px var(--accent);
  color: var(--accent);
}
label:has(:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
@media (hover:hover) {
  label:hover { color: var(--accent); background: var(--vp-c-brand-soft); }
}
.intro {
  display: flex;
  align-items: baseline;
  gap: 4px 14px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}
.intro strong { font-size: 23px; line-height: 1.45; letter-spacing: .03em; }
.intro span { color: var(--muted); font-size: 14px; }
.skills {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 15px 0;
  border-block: 1px solid var(--line);
}
.skill {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0 8px;
  padding-left: clamp(10px, 1.4vw, 20px);
  line-height: 1.55;
}
.skill:first-child { padding-left: 0; }
.skill + .skill { border-left: 1px solid var(--line); }
.skill b, .skill small { display: block; }
.skill span { grid-column: 1 / -1; font-size: 13px; color: var(--muted); }
.skill span:first-of-type { margin-top: 6px; color: var(--vp-c-text-1); }
.builds dl {
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: 9px 18px;
  margin: 14px 0 20px;
}
dt { color: var(--muted); }
dd { margin: 0; }
.route dt { font-weight: 600; color: var(--accent); }
.builds h3 { font-size: 18px; line-height: 1.5; margin: 0; border-top: 1px solid var(--line); padding-top: 18px; }
.passives { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 12px; }
.passives small { margin-left: 3px; font-size: 13px; }
.upgrade {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  margin-bottom: 22px;
  border-radius: 7px;
  background: var(--vp-c-bg-soft);
}
.weapon { display: flex; align-items: baseline; flex-wrap: wrap; gap: 2px 12px; margin-bottom: 4px; }
.weapon a { margin-left: auto; font-size: 14px; text-decoration: none; }
.weapon a:hover { text-decoration: underline; }
@media (max-width: 700px) {
  .choices { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; margin-bottom: 20px; }
  .skills { grid-template-columns: 1fr 1fr; gap: 12px 0; }
  .skill:nth-child(odd) { border: 0; padding: 0; }
  .skill:nth-child(even) { padding-left: 14px; }
  .passives { grid-template-columns: 1fr; }
  .builds dl { gap: 9px 12px; }
}
@media (max-width: 470px) {
  legend span { display: block; margin: 0; }
  label { gap: 5px; padding: 6px 4px; font-size: 13px; }
  label img { width: 32px; height: 32px; }
  .intro { display: grid; }
  .upgrade { display: block; padding: 12px; }
  .upgrade img { float: left; margin-right: 10px; width: 48px; height: 48px; }
  .weapon { display: grid; gap: 0; margin-bottom: 8px; }
  .weapon a { margin-left: 0; }
  .passives small { display: inline-block; }
}
@media (max-width: 359px) {
  label { flex-direction: column; gap: 3px; }
  label small { display: none; }
  .skill { font-size: 14px; gap: 0 4px; }
  .skill img { width: 36px; height: 36px; }
  .skill:nth-child(even) { padding-left: 7px; }
}
</style>
