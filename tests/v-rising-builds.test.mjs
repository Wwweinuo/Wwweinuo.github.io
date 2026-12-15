// node --experimental-strip-types --test tests/v-rising-builds.test.mjs
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import test from 'node:test'
import { artifacts } from '../docs/games/v-rising/legendary.ts'
import { amulets, armour, builds, passives } from '../docs/games/v-rising/loadouts.ts'

test('每件传说武器都对应一套可单独访问的配装', () => {
  assert.equal(builds.length, 15)
  assert.equal(new Set(builds.map(b => b.name)).size, builds.length)
  assert.deepEqual(builds.map(b => b.weapon.icon).sort(), artifacts.map(a => a.icon).sort())
  assert.equal(new Set(builds.map(b => b.weapon.kind)).size, 14)
})

test('每套配装的法术点、五项被动、护符、套装和图标齐全', () => {
  const root = new URL('../docs/public/games/v-rising/', import.meta.url)
  const weapons = readdirSync(root)
  const icons = readdirSync(new URL('spells/', root))
  const schools = new Set()
  for (const build of builds) {
    const { name, skills, passive, set, amulet, weapon } = build
    assert.ok(weapons.includes(weapon.icon + '.webp'), name)
    assert.equal(skills.length, 4, name)
    assert.equal(new Set(skills.map(s => s.name)).size, 4, name)
    assert.notEqual(skills[0].source, skills[1].source, name)
    assert.ok(skills[2].icon.startsWith('VeilOf'), name)
    assert.match(skills[3].effect, /Ⅲ$/, name)
    for (const { icon, effect } of skills) {
      assert.ok(icons.includes(icon + '.webp'), icon)
      if (effect.includes(' ')) schools.add(effect.split(' ')[0])
    }
    assert.equal(passive.length, 5, name)
    assert.equal(new Set(passive).size, 5, name)
    assert.ok(passive.every(p => passives[p]), name)
    assert.ok(amulets[amulet] && armour[set]?.length === 3, name)
  }
  assert.deepEqual(schools, new Set(['血系', '混沌', '邪恶', '幻象', '冰霜', '雷暴']))
})
