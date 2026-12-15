// node --experimental-strip-types --test tests/v-rising-materials.test.mjs
import assert from 'node:assert/strict'
import test from 'node:test'
import { artifacts, floors, materials } from '../docs/games/v-rising/legendary.ts'

test('天启：无地板，从零开始，腐蚀的橡木副产 32 块木板', () => {
  const { need, reused, tears } = materials('天启', 'raw', [])
  assert.equal(tears, 4)
  assert.equal(reused, 32)
  assert.deepEqual(need, {
    黄金珠宝: 112, 充能完毕的电池: 32, 科技废料: 960, 变异油脂: 64,
    金刚砂: 320, 银矿石: 240, 幽灵水晶: 384, 石头: 3456, 骸骨: 3072,
    血液精华: 1600, 腐蚀的橡木: 640, 硫磺矿石: 1840, 石英: 1280,
    铁矿石: 960, 铜矿石: 480, 天然蓝宝石: 16,
  })
})

test('全套：反手刃计两份，先合并需求再按批次向上取整', () => {
  assert.equal(new Set(artifacts.map(item => item.name)).size, 15)
  assert.equal(new Set(artifacts.map(item => item.kind)).size, 14)
  const { need, steps, tears } = materials('全部', 'raw', floors, true)
  assert.equal(tears, 45)
  assert.equal(need.天然紫水晶, 36)
  assert.equal(steps.find(step => step.item === '能量核心').batches, 68)
  assert.equal(need.幽暗木料, 4590)
  assert.equal(need.木料, undefined)
  assert.equal(need.变异油脂, undefined)
})

test('每件、整套、三种起点和所有地板组合都只留下正整数的原料需求', () => {
  for (const name of [...artifacts.map(item => item.name), '全部']) {
    for (const start of ['raw', 'silver', 'sanguine']) {
      for (let mask = 0; mask < 2 ** floors.length; mask++) {
        const rooms = floors.filter((_, index) => mask & (1 << index))
        for (const wood of [true, false]) {
          const { need, n, tears, steps } = materials(name, start, rooms, wood)
          assert.equal(tears, (rooms.includes('锻造室') ? 3 : 4) * n)
          assert.equal(Boolean(need.银矿石), start === 'raw')
          assert.equal(Boolean(need.幽暗木料), wood)
          assert.equal(Boolean(need.变异油脂), !wood)
          assert.equal(Object.keys(need).some(k => k.startsWith('天然')), start !== 'sanguine')
          for (const [key, count] of Object.entries(need)) {
            assert.ok(Number.isInteger(count) && count > 0, key)
            assert.ok(!steps.some(step => step.item === key), key)
          }
        }
      }
    }
  }
})
