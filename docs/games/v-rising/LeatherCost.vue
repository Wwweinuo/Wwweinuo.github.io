<script setup lang="ts">
import { computed, ref } from 'vue'

const count = ref<number | string>(8)
const build = ref(true)
const floor = ref(false)
const cost = computed(() => floor.value ? 12 : 16)
const valid = computed(() => Number.isSafeInteger(count.value) && Number(count.value) > 0 && Number(count.value) <= 9999)
</script>

<template>
  <fieldset class="leather-cost">
    <legend>皮革备料计算</legend>
    <label>还差多少张皮革
      <input v-model.number="count" type="number" min="1" max="9999" step="1" inputmode="numeric" />
    </label>
    <label><input v-model="build" type="checkbox" /> 还要建一台制革机</label>
    <label><input v-model="floor" type="checkbox" /> 裁缝室地板加成已生效</label>
    <output aria-live="polite">
      <template v-if="valid">
        需要 <b>{{ Number(count) * cost + (build ? 160 : 0) }}</b> 张硬兽皮{{ build ? '和 8 块木板' : '' }}
        <small>硬兽皮用量为 {{ count }} × {{ cost }}{{ build ? ' + 160（建机）' : '' }}</small>
      </template>
      <template v-else>请输入 1 到 9999 之间的整数。</template>
    </output>
  </fieldset>
</template>

<style scoped>
.leather-cost {
  min-inline-size: 0;
  padding: 12px 20px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
legend { font-weight: 600; padding-inline: 6px; }
label { display: flex; gap: 10px; align-items: center; min-height: 42px; font-size: 15px; cursor: pointer; }
input[type=number] {
  width: 82px;
  padding: 4px 8px;
  font-size: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 5px;
}
input[type=checkbox] { width: 17px; height: 17px; accent-color: var(--vp-c-brand-1); }
input:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
output { display: block; margin-top: 8px; padding: 12px 14px; background: var(--vp-c-brand-soft); border-radius: 6px; }
small { display: block; margin-top: 4px; color: var(--vp-c-text-2); }
</style>
