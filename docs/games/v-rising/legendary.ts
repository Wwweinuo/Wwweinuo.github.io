// Each entry is a distinct 1.1 artifact. The two slashers use different shards.
export const artifacts = [
  ['亡语者', '剑', '蓝宝石', '铁砧自带', 'gravecaller'],
  ['红色双子', '斧', '红宝石', '铁砧自带', 'red-twins'],
  ['寒冬之手', '锤杖', '黄玉', '铁砧自带', 'hand-of-winter'],
  ['万钧雷动', '矛', '翡翠', '铁砧自带', 'thousand-storms'],
  ['云端舞者', '反手刃', '紫水晶', '贾奇拉', 'cloud-dancers'],
  ['堕落之翼', '反手刃', '紫水晶', '贾奇拉', 'wings-of-the-fallen'],
  ['天启', '大剑', '蓝宝石', '特里斯坦', 'apocalypse'],
  ['莫蒂拉的哀歌', '死神镰刀', '迷雾石', '克雷格', 'mortiras-lament'],
  ['末日使者', '手枪', '红宝石', '贾德', 'endbringers'],
  ['海妖之恸', '弩', '黄玉', '鲁弗斯', 'sirens-wail'],
  ['橡树之歌', '长弓', '紫水晶', '莉迪亚', 'oaksong'],
  ['幽灵之刃', '匕首', '紫水晶', '贝恩', 'wraithblades'],
  ['命运舞者', '双刃剑', '蓝宝石', '盖尤斯', 'fate-dancers'],
  ['巫妖之爪', '爪斧', '红宝石', '霜喉', 'talons-of-the-lich-beast'],
  ['晨星', '鞭', '迷雾石', '多米娜', 'morning-star'],
].map(([name, kind, gem, unlock, icon]) => ({ name, kind, gem, unlock, icon }))

export const floors = ['锻造室', '工坊', '炼金室', '珠宝室'] as const
type Floor = typeof floors[number]
export type Start = 'raw' | 'silver' | 'sanguine'
type Amounts = Record<string, number>

// Process consumers before ingredients so shared stock is rounded once per batch.
// Inputs that cost one unit keep that cost on matching floors.
export function materials(target: string, start: Start, rooms: readonly Floor[], sawGloomWood = false) {
  const selected = artifacts.filter(item => target === '全部' || item.name === target)
  const n = selected.length
  const need: Amounts = {}
  const steps: { item: string, count: number, station: string, batches: number, output: number, inputs: Amounts }[] = []
  function add(item: string, count: number) {
    need[item] = (need[item] ?? 0) + count
  }
  function craft(item: string, output: number, station: string, room: Floor, base: Amounts) {
    const count = need[item]
    if (!count) return 0
    delete need[item]
    const batches = Math.ceil(count / output)
    const inputs: Amounts = {}
    for (const [key, qty] of Object.entries(base)) {
      inputs[key] = rooms.includes(room) ? Math.ceil(qty * 0.75) : qty
      add(key, inputs[key] * batches)
    }
    steps.push({ item, count, station, batches, output, inputs })
    return batches
  }

  add('传说成品', n)
  craft('传说成品', 1, '远古熔炉', '锻造室', { 同名碎片: 1, 血劫底材: 1, 玛瑙之泪: 4 })
  if (start !== 'sanguine') {
    craft('血劫底材', 1, '铁砧', '锻造室', { 暗银底材: 1, 金锭: 12, 无瑕宝石: 1 })
    delete need.无瑕宝石
    for (const { gem } of selected) add('无瑕' + gem, 1)
  }
  if (start === 'raw') {
    craft('暗银底材', 1, '铁砧', '锻造室', { 暗银锭: 12, 加固木板: 8, 原初血液精华: 1 })
  }
  const tears = need.玛瑙之泪
  craft('玛瑙之泪', 1, '铁砧', '锻造室', { 金锭: 4, 能量核心: 4, 余烬玻璃: 4 })
  craft('金锭', 1, '高级熔炉', '锻造室', { 黄金珠宝: 4, 硫磺: 1 })
  craft('能量核心', 2, '制造器', '锻造室', { 充能完毕的电池: 4, 镭合金: 8 })
  craft('镭合金', 4, '熔炉', '锻造室', { 充满淤泥的罐子: 1, 硫磺: 4, 科技废料: 60 })
  craft('充满淤泥的罐子', 1, '制造器', '锻造室', { 铁锭: 1, 玻璃: 4, 变异油脂: 4 })
  craft('余烬玻璃', 1, '高级熔炉', '锻造室', { 毒液树汁: 8, 金刚砂: 20 })
  craft('暗银锭', 1, '高级熔炉', '锻造室', { 银矿石: 20, 幽灵粉末: 4 })
  craft('幽灵粉末', 4, '高级粉碎机', '工坊', { 天灾石: 1, 幽灵水晶: 32 })
  craft('天灾石', 1, '熔炉', '锻造室', { 油石: 4, 坟墓粉末: 4 })
  craft('油石', 2, '熔炉', '锻造室', { 铜锭: 1, 石头粉末: 12 })
  craft('石头粉末', 1, '粉碎机', '工坊', { 石头: 12 })
  craft('坟墓粉末', 1, '粉碎机', '工坊', { 骸骨: 64 })
  craft('原初血液精华', 1, '高级炼血器', '炼金室', { 优质血液精华: 8 })
  craft('优质血液精华', 1, '炼血器', '炼金室', { 血液精华: 200 })
  craft('加固木板', 1, '锯木机', '工坊', { 木板: 4, 铁锭: 4 })
  const oakBatches = craft('毒液树汁', 4, '高级锯木机', '工坊', { 腐蚀的橡木: 20 })
  const gloomBatches = sawGloomWood ? craft('变异油脂', 2, '锯木机', '工坊', { 幽暗木料: 40 }) : 0
  // Use planks from both recipes before ordering regular wood.
  const reused = Math.min(need.木板 ?? 0, oakBatches + 4 * gloomBatches)
  if (reused) add('木板', -reused)
  if (!need.木板) delete need.木板
  craft('木板', 1, '锯木机', '工坊', { 木料: 20 })
  craft('硫磺', 1, '熔炉', '锻造室', { 硫磺矿石: 20 })
  craft('玻璃', 1, '熔炉', '锻造室', { 石英: 20 })
  craft('铁锭', 1, '熔炉', '锻造室', { 铁矿石: 20 })
  craft('铜锭', 1, '熔炉', '锻造室', { 铜矿石: 20 })
  for (const gem of new Set(selected.map(item => item.gem))) {
    craft('无瑕' + gem, 1, '宝石切割台', '珠宝室', { ['普通' + gem]: 4 })
    craft('普通' + gem, 1, '宝石切割台', '珠宝室', { ['天然' + gem]: 4 })
  }
  delete need.同名碎片
  delete need.暗银底材
  delete need.血劫底材
  return { n, tears, steps, reused, need }
}
