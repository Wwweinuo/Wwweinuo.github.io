import { artifacts } from './legendary.ts'

// 给出一条可行的选点路线。同一套的两项基础法术不能占用同一个首领的点数。
const basics = {
  腐化头骨: ['CorruptedSkull', '邪恶 Ⅰ', '27 戈雷斯温'],
  死亡骑士: ['DeathKnight', '邪恶 Ⅱ', '47 克雷格'],
  天谴守卫: ['WardOfTheDamned', '邪恶 Ⅰ', '27 戈雷斯温'],
  骸骨爆炸: ['BoneExplosion', '邪恶 Ⅰ', '27 戈雷斯温'],
  赤血狂怒: ['BloodRage', '血系 Ⅰ', '20 鲁弗斯'],
  血祭: ['BloodRite', '初始反击', '前期任务'],
  血劫缠绕: ['SanguineCoil', '血系 Ⅱ', '57 拉齐尔'],
  能量激涌: ['PowerSurge', '混沌 Ⅰ', '20 埃罗尔'],
  混沌连矢: ['ChaosVolley', '混沌 Ⅰ', '20 埃罗尔'],
  混沌之雨: ['RainofChaos', '混沌 Ⅱ', '30 克里夫'],
  虚空: ['Void', '混沌 Ⅱ', '30 克里夫'],
  幽灵狼: ['SpectralWolf', '幻象 Ⅰ', '27 格雷森'],
  幻影神盾: ['PhantomAegis', '幻象 Ⅰ', '35 波洛拉'],
  恶灵之矛: ['WraithSpear', '幻象 Ⅰ', '35 波洛拉'],
  冰霜蝙蝠: ['FrostBat', '冰霜 Ⅰ', '20 基利'],
  寒冰新星: ['IceNova', '冰霜 Ⅰ', '32 芬恩'],
  冰霜壁障: ['FrostBarrier', '冰霜 Ⅱ', '53 伊莲娜'],
  球状闪电: ['BallLightning', '雷暴 Ⅰ', '46 厄尔温'],
  旋风: ['Cyclone', '雷暴 Ⅰ', '46 厄尔温'],
  放电: ['Discharge', '雷暴 Ⅰ', '50 格雷特尔'],
} as const

const veils = {
  血之残影: ['VeilOfBlood', '命中吸血', '40 比阿特丽斯'],
  冰霜残影: ['VeilOfFrost', '命中得盾', '44 文森特'],
  骨之残影: ['VeilOfBones', '命中召骷髅', '50 贝恩'],
  暴风残影: ['VeilOfStorm', '攻速与静电', '50 梅雷迪斯'],
  混沌残影: ['VeilOfChaos', '命中可再闪', '57 贾德'],
  幻象残影: ['VeilOfIllusion', '可回原位', '65 西里尔'],
} as const

const ultimates = {
  亡灵大军: ['ArmyOfTheDead', '邪恶 Ⅲ', '35 尼古拉斯'],
  混沌珠弹: ['ChaosBarrage', '混沌 Ⅲ', '37 昆西'],
  碎心猛击: ['HeartStrike', '血系 Ⅲ', '44 特里斯坦'],
  猩红光束: ['CrimsonBeam', '血系 Ⅲ', '44 特里斯坦'],
  极寒飞跃: ['ArcticLeap', '冰霜 Ⅲ', '53 霜喉'],
  幽灵守护者: ['SpectralGuardian', '幻象 Ⅲ', '53 泰拉'],
  无尽风暴: ['RagingTempest', '雷暴 Ⅲ', '58 屋大维'],
} as const

export const spells = { ...basics, ...veils, ...ultimates }

export const armour = {
  法术: ['黑暗法师', '噩兆学者', '德古拉的噩兆战甲'],
  普攻: ['猩红骑士', '死亡骑士', '德古拉的死亡战甲'],
  战技: ['嗜血猎手', '恐惧板甲战士', '德古拉的恐惧战甲'],
  暴击: ['黄昏守卫', '影月', '德古拉的暗影战甲'],
} as const

export const amulets = {
  迷雾石: '大织法者护符 · 法术冷却速率 +6%',
  蓝宝石: '大术士护符 · 法术暴击率 +8%',
  黄玉: '剑圣护符 · 武器攻速 +7%',
  红宝石: '猩红指挥官护符 · 武器技能威力 +9%',
  翡翠: '不屈战士护符 · 移速 +4%',
  紫水晶: '邪恶先知的护符 · 法术吸血 +4%',
} as const

export const passives = {
  'Arcane Animator': '召唤物增伤',
  'Soul Drinker': '骷髅死亡回血',
  'Blood Spray': '物暴与暴击吸血',
  'Sanguine Mastery': '对吸血目标物理增伤',
  'Chaos Kindling': '点燃增伤与法术冷却',
  'Renewing Flames': '对点燃目标法术增伤',
  'Cold Soul': '对冰冷、冻结目标增伤',
  Chillweave: '护盾增强与破冰爆发',
  'Flowing Sorcery': '法术冷却与幻象保留',
  'Spiritual Infusion': '对虚弱目标法术增伤',
  'Lightning Fast Strikes': '普攻加速与静电增伤',
  'Enhanced Conductivity': '法术触发静电',
  'Hunger for Blood': '普攻吸血与对首领增伤',
  'Hunger for Power': '法术吸血与连续施法增伤',
  'Lethal Strikes': '物暴伤害与残血增伤',
  'Ravenous Strikes': '战技增伤与吸血',
  'Embrace Mayhem': '大招冷却与威力',
  'Dark Enchantment': '减伤与受重创得盾',
  'Wicked Power': '法术暴击',
  'Turbulent Velocity': '命中加移速',
  Rampage: '物暴后加攻速',
  Overpower: '武器冷却与充能',
} as const

type Passive = keyof typeof passives
interface Plan {
  name: string
  weapon: string
  use: string
  slots: [keyof typeof basics, keyof typeof basics, keyof typeof veils, keyof typeof ultimates]
  secondSource?: string
  blood: string
  set: keyof typeof armour
  amulet: keyof typeof amulets
  passive: [Passive, Passive, Passive, Passive, Passive]
  rolls: string
  jewel: string
  start: string
  ready: string
  loop: string
  swap: string
  upgrade: string
}

const plans: Plan[] = [
  {
    name: '骷髅召唤', weapon: '莫蒂拉的哀歌', use: '单刷首领，让骷髅分担追击',
    slots: ['腐化头骨', '死亡骑士', '骨之残影', '亡灵大军'],
    blood: '变异生物 60% · 召唤增伤，前期用学者', set: '法术', amulet: '迷雾石',
    passive: ['Arcane Animator', 'Soul Drinker', 'Flowing Sorcery', 'Embrace Mayhem', 'Dark Enchantment'],
    rolls: '法术威力、法术冷却速率、移速。骷髅不能暴击。',
    jewel: '腐化头骨选双弹，死亡骑士选延长存活或到期召唤骷髅法师。',
    start: '27 级戈雷斯温给的点先选腐化头骨。用弩保持距离，另一格带血祭。',
    ready: '47 级克雷格同时解锁死神镰刀和邪恶Ⅱ。点出死亡骑士后，就能交替补召唤物。',
    loop: '骑士放到首领背后 → 头骨命中补骷髅 → 镰刀 E 放在脚下。等第一批倒了再开大军。',
    swap: '首领频繁清场时，把死亡骑士换成天谴守卫，借连续飞弹重新召唤。',
    upgrade: '镰刀 E 能召骷髅，Q 会消耗身边最多 3 只换回血和增伤。小怪还在替你挡招时留住 Q。',
  },
  {
    name: '双斧狂怒', weapon: '红色双子', use: '贴身普攻，边清营地边回血',
    slots: ['赤血狂怒', '能量激涌', '血之残影', '碎心猛击'],
    blood: '蛮徒 30% · 普攻吸血与减伤', set: '普攻', amulet: '黄玉',
    passive: ['Sanguine Mastery', 'Hunger for Blood', 'Blood Spray', 'Rampage', 'Lightning Fast Strikes'],
    rolls: '物理威力、攻速、物理暴击率。',
    jewel: '赤血狂怒优先延时和物理威力，能量激涌选护盾或击杀续时。',
    start: '20 级鲁弗斯、埃罗尔各给一点，铜斧解锁 Q 就能起步。',
    ready: '拿到蛮徒Ⅱ，靠赤血狂怒给近身目标挂吸血，普攻能把小伤补回来。',
    loop: '斧 Q 命中触发狂乱 → 赤血狂怒接普攻 → 第一轮加速结束再开能量激涌追击。',
    swap: '遇到连续重击就用血祭换掉能量激涌，反击成功后再贴回去。',
    upgrade: 'E 多投两把斧并附加吸血，但失去交叉点控制。可以先用 E 挂状态再进场。',
  },
  {
    name: '长弓游击', weapon: '橡树之歌', use: '远程单刷，边走位边攒专注',
    slots: ['幽灵狼', '幻影神盾', '冰霜残影', '幽灵守护者'],
    blood: '无赖 60% · 残影冷却与物暴，低品质也能开荒', set: '暴击', amulet: '翡翠',
    passive: ['Blood Spray', 'Lethal Strikes', 'Turbulent Velocity', 'Hunger for Blood', 'Overpower'],
    rolls: '物理暴击率、物理暴击伤害、移速。',
    jewel: '幽灵狼选回弹治疗，幻影神盾选加移速或延长护盾。',
    start: '先用 27 级格雷森的点学幽灵狼，30 级莉迪亚解锁长弓，35 级波洛拉补盾。',
    ready: '铁长弓解锁 E。普攻命中攒到 3 层专注后，用 E 让箭多次折返。',
    loop: '狼先挂虚弱 → 横走蓄力 → 残影后普攻补盾 → 单体满专注放 E，敌人贴近改放 Q 击退。',
    swap: '需要打断施法就备一把铁弩，用弩 E 抢断，再换回长弓。',
    upgrade: 'Q 命中能回专注并挂静电。先用 Q 命中成群目标，再把专注交给 E。',
  },
  {
    name: '混沌法暴', weapon: '末日使者', use: '打大体型首领，趁停顿集中输出',
    slots: ['混沌连矢', '混沌之雨', '混沌残影', '混沌珠弹'],
    blood: '德拉库林 30% · 法术暴击，前期用学者', set: '法术', amulet: '蓝宝石',
    passive: ['Chaos Kindling', 'Wicked Power', 'Renewing Flames', 'Hunger for Power', 'Flowing Sorcery'],
    rolls: '法术暴击率、法术暴击伤害、法术威力。暴击主要强化普通法术。',
    jewel: '混沌连矢选减冷却或命中点燃目标回血，混沌之雨选中心追加陨石。',
    start: '20 级埃罗尔点连矢，30 级克里夫点混沌之雨。手枪解锁前用弩补伤害。',
    ready: '两个法术齐就能打。57 级贾德同时给手枪和混沌残影，缺防御时靠翻滚脱身。',
    loop: '等首领停下读条 → 雨放脚下 → 两发连矢 → 手枪 Q 补伤。残影后先普攻命中，再用第二段位移。',
    swap: '追着你跑的首领很难吃满陨石，把混沌之雨换成血祭，靠连矢消耗。',
    upgrade: 'Q 可直接点燃，E 命中后可再射一发。两发命中同一目标会立即引爆。',
  },
  {
    name: '冰盾反伤', weapon: '寒冬之手', use: '接正面连射，用连续冰刺反击',
    slots: ['冰霜壁障', '寒冰新星', '冰霜残影', '极寒飞跃'],
    blood: '学者 30% · 护盾效率与法术冷却', set: '法术', amulet: '迷雾石',
    passive: ['Chillweave', 'Cold Soul', 'Flowing Sorcery', 'Dark Enchantment', 'Hunger for Power'],
    rolls: '法术冷却速率、法术威力、最大生命值。',
    jewel: '冰霜壁障选格挡减冷却，寒冰新星选命中冰冷目标增伤或给友方套盾。',
    start: '先拿冰霜蝙蝠和寒冰新星，44 级文森特解锁冰霜残影。锤杖先做普通铁制。',
    ready: '53 级伊莲娜给冰霜Ⅱ，点壁障替换蝙蝠。迎面挡住连击，能连续生成冰刺。',
    loop: '面朝来弹开壁障 → 冰刺挂冰冷 → 新星冻结 → 锤杖 Q 砸下。地面持续伤害靠走位躲。',
    swap: '敌人很少打正面或只丢地圈时，换回冰霜蝙蝠主动挂冰冷。',
    upgrade: 'E 命中冰冷目标可冻结，Q 对冻结目标有额外伤害。免冻首领无法吃到这段冻结奖励。',
  },
  {
    name: '旋风骨爆', weapon: '亡语者', use: '清密集小怪，借敌人连射补骷髅',
    slots: ['天谴守卫', '骸骨爆炸', '骨之残影', '亡灵大军'],
    secondSource: '47 琳德拉',
    blood: '蛮徒 60% · 击杀回血，30% 先用普攻吸血', set: '战技', amulet: '红宝石',
    passive: ['Soul Drinker', 'Ravenous Strikes', 'Overpower', 'Arcane Animator', 'Dark Enchantment'],
    rolls: '武器技能威力、武器冷却速率、物理威力。',
    jewel: '骸骨爆炸优先找引爆友方骷髅。没出词条时，用命中骷髅回血并刷新存活时间的版本。',
    start: '戈雷斯温的邪恶Ⅰ先点天谴守卫，配剑 Q 清怪。35 级尼古拉斯给大军。',
    ready: '47 级琳德拉给第二个邪恶Ⅰ，点骸骨爆炸。找到引爆词条后才有连环骨爆。',
    loop: '举盾接连射召骷髅 → 再按一次打出波 → 骸骨爆炸同时覆盖骷髅和敌群 → 剑 Q 进场收尾。',
    swap: '没有可格挡的弹幕时，把天谴守卫换成腐化头骨，主动召骷髅。',
    upgrade: '旋风斩命中附加谴责，转圈期间每次击杀延长 1 秒，最多延长 3 次。优先卷进残血小怪。',
  },
  {
    name: '雷矛连击', weapon: '万钧雷动', use: '打站定目标，让多段物理伤害触发静电',
    slots: ['球状闪电', '能量激涌', '暴风残影', '无尽风暴'],
    blood: '战士 60% · 战技威力，30% 先拿武器冷却', set: '战技', amulet: '红宝石',
    passive: ['Lightning Fast Strikes', 'Ravenous Strikes', 'Overpower', 'Enhanced Conductivity', 'Hunger for Blood'],
    rolls: '武器技能威力、武器冷却速率、物理威力。',
    jewel: '球状闪电选每次电击增伤，能量激涌选物理增伤或护盾。',
    start: '铜矛 Q 配能量激涌。先用赤血狂怒过渡，等拿到雷暴Ⅰ再换。',
    ready: '46 级厄尔温给球状闪电。电球能覆盖目标时，矛 Q 连刺就能连续触发静电。',
    loop: '电球放在首领停步处 → 激涌 → Q 打满连刺 → 普攻。需要击退小怪才提前再按 Q。',
    swap: '目标频繁离开电球时换旋风，靠去程挂静电，回程拿风暴护盾。',
    upgrade: 'Q 自带小电球，E 会把自己拉向目标。打危险近身招时留住 E，也可把电球换成血祭。',
  },
  {
    name: '重剑战技', weapon: '天启', use: '抓招式后摇，用跳斩躲伤害',
    slots: ['混沌连矢', '血祭', '混沌残影', '碎心猛击'],
    blood: '战士 60% · 战技威力与满血目标增伤', set: '战技', amulet: '红宝石',
    passive: ['Ravenous Strikes', 'Overpower', 'Blood Spray', 'Lethal Strikes', 'Dark Enchantment'],
    rolls: '武器技能威力、物理威力、武器冷却速率。',
    jewel: '混沌连矢选减冷却，血祭选反击成功回血。',
    start: '20 级埃罗尔解锁连矢，配血祭和普通剑。37 级昆西解锁铁制装备。',
    ready: '44 级特里斯坦同时给大剑配方和血系Ⅲ。做出铁大剑，把 Q、E 分开用。',
    loop: '远处连矢点燃 → 空档用 Q 上挑 → 普攻。看见重击再用 E 跃起，落地后用血祭接追击。',
    swap: '熟悉招式后用能量激涌换血祭，先点燃再交两段战技。',
    upgrade: 'E 落地产生余波并点燃，Q 对点燃目标额外增伤。安全时改用 E 起手接 Q。',
  },
  {
    name: '幻术回刃', weapon: '幽灵之刃', use: '打成排敌人，靠走位让飞刀来回穿过目标',
    slots: ['幽灵狼', '恶灵之矛', '幻象残影', '幽灵守护者'],
    blood: '学者 30% · 法术冷却，60% 可用大招刷新法术', set: '法术', amulet: '迷雾石',
    passive: ['Flowing Sorcery', 'Spiritual Infusion', 'Overpower', 'Hunger for Power', 'Wicked Power'],
    rolls: '法术威力、武器冷却速率、法术冷却速率。',
    jewel: '幽灵狼选额外弹射，恶灵之矛选命中虚弱目标得盾或降低穿透衰减。',
    start: '27 级格雷森点狼，35 级波洛拉点矛。先用长弓把敌人引到一条线上。',
    ready: '50 级贝恩解锁匕首。Q 铺刀、E 收刀，配合幻象法术叠层缩短施法间隔。',
    loop: '狼弹射挂虚弱 → 匕首 Q 铺到敌人身后 → 恶灵之矛横移调角度 → E 让飞刀穿过敌人回手。',
    swap: '只打一个首领，狼弹不起来时换幻影神盾，贴近套盾后再拉开收刀。',
    upgrade: 'Q 按幻象层数增伤，E 每把回收的匕首都有机会加层。层数高时先打 Q。',
  },
  {
    name: '冰冻控场', weapon: '命运舞者', use: '分批冻结敌群，给自己和队友留出走位空间',
    slots: ['冰霜蝙蝠', '寒冰新星', '冰霜残影', '极寒飞跃'],
    blood: '学者 30% · 更快补第二轮控制', set: '法术', amulet: '蓝宝石',
    passive: ['Cold Soul', 'Chillweave', 'Flowing Sorcery', 'Wicked Power', 'Hunger for Power'],
    rolls: '法术冷却速率、法术威力、法术暴击率。',
    jewel: '蝙蝠选命中冰冷目标分裂，寒冰新星选二次施放。',
    start: '20 级基利先点蝙蝠，32 级芬恩补新星。先用弩，避免近身打碎刚冻住的小怪。',
    ready: '两种冰法交替命中就能冻结。55 级盖尤斯解锁双刃剑后，用回收的 Q 把怪拉到一起。',
    loop: 'Q 掷到怪群后方，等自动回收 → 蝙蝠挂冰冷 → 新星冻结。想留控制就先打旁边的目标。',
    swap: '免冻首领仍会受到尝试冻结的额外伤害。弹幕多时把新星换成冰霜壁障。',
    upgrade: 'Q 第一击挂冰冷，后续攻击能冻结冰冷目标。E 对冰冷或冻结的敌人增伤。',
  },
  {
    name: '大招刷新', weapon: '海妖之恸', use: '清裂隙怪群，开大前后连续打两轮法术',
    slots: ['骸骨爆炸', '虚空', '混沌残影', '混沌珠弹'],
    blood: '学者 60% · 核心门槛，放大招时重置法术冷却', set: '法术', amulet: '紫水晶',
    passive: ['Embrace Mayhem', 'Hunger for Power', 'Chaos Kindling', 'Renewing Flames', 'Wicked Power'],
    rolls: '法术威力、法术暴击率、法术冷却速率。大招本身不能暴击。',
    jewel: '虚空选爆炸碎片或地面余焰，骸骨爆炸选增伤或击杀减冷却。',
    start: '20 级鲁弗斯解锁弩，27 级戈雷斯温的邪恶Ⅰ可先点骸骨爆炸。30 级克里夫点虚空。',
    ready: '37 级昆西给混沌Ⅲ。再找一份 60% 以上学者血，确认第三条效果已亮。',
    loop: '虚空聚怪 → 骸骨爆炸挂谴责 → 混沌珠弹 → 再放虚空和骨爆。两格都进冷却再开大。',
    swap: '没有学者Ⅲ就按普通聚怪流打，弩 Q 挂标记后接普攻，大招留给下一波。',
    upgrade: '弩 Q 多两支箭，E 命中后向附近敌人分叉。消耗标记还能施加虚弱，减轻下一轮压力。',
  },
  {
    name: '风盾爪击', weapon: '巫妖之爪', use: '贴身绕背，靠环绕闪电和穿刺持续输出',
    slots: ['旋风', '放电', '暴风残影', '无尽风暴'],
    blood: '蛮徒 30% · 加速普攻，补足近身续航', set: '普攻', amulet: '黄玉',
    passive: ['Lightning Fast Strikes', 'Enhanced Conductivity', 'Hunger for Blood', 'Blood Spray', 'Rampage'],
    rolls: '攻速、物理威力、物理暴击率。',
    jewel: '旋风选返程额外风暴护盾，放电选每层风盾增加法术吸血。',
    start: '46 级厄尔温点旋风，50 级格雷特尔补放电。用斧练习接回程旋风。',
    ready: '53 级霜喉解锁爪斧。旋风返回和放电成功都能给风盾，贴身才能让环绕闪电命中。',
    loop: '旋风起手 → Q 命中再按一次 → 普攻打完第三下凑满穿刺 → 放电接反击。E 留作换位。',
    swap: '风盾负责伤害，不能抵消地面伤害。对手很少触发放电时换幻影神盾。',
    upgrade: '战技能召出延时爆炸的骷髅，消耗穿刺能回血。优先让同一目标叠满 3 层。',
  },
  {
    name: '残影暴击', weapon: '云端舞者', use: '短时切入，优先处理后排施法者',
    slots: ['旋风', '幻影神盾', '暴风残影', '无尽风暴'],
    blood: '无赖 60% · 残影后提高物理暴击率', set: '暴击', amulet: '黄玉',
    passive: ['Blood Spray', 'Rampage', 'Lethal Strikes', 'Lightning Fast Strikes', 'Overpower'],
    rolls: '物理暴击伤害、残影冷却速率、物理威力。',
    jewel: '旋风选回程追加风盾，幻影神盾选移速。保留敌人身上的静电给潜行一击。',
    start: '先用剑配幻影神盾。46 级厄尔温点旋风，50 级梅雷迪斯解锁暴风残影。',
    ready: '无赖Ⅲ配残影后的普攻就能打暴击。75 级贾奇拉解锁反手刃，再加入潜行。',
    loop: '先套盾 → 旋风挂静电 → 残影接普攻 → Q 穿过目标 → E 潜行后普攻。潜行中别先施法。',
    swap: '找不到无赖Ⅲ先用蛮徒，贴身时间短时用血祭替换神盾。',
    upgrade: 'Q 多冲一次，每击挂静电。E 后第一击能消耗静电增伤，先 Q 再 E。',
  },
  {
    name: '鲜血反击', weapon: '堕落之翼', use: '单挑连招密集的近战首领，反击后回血',
    slots: ['血祭', '赤血狂怒', '血之残影', '碎心猛击'],
    blood: '蛮徒 30% · 普攻吸血与减伤', set: '普攻', amulet: '紫水晶',
    passive: ['Sanguine Mastery', 'Dark Enchantment', 'Blood Spray', 'Hunger for Blood', 'Ravenous Strikes'],
    rolls: '残影冷却速率、物理威力、最大生命值。',
    jewel: '血祭优先反击回血，赤血狂怒选清除负面效果或延长持续时间。',
    start: '20 级鲁弗斯点赤血狂怒，配初始血祭和剑。40 级比阿特丽斯补血之残影。',
    ready: '反击触发后趁短暂虚体调整站位，再用普攻吸血。75 级贾奇拉后可换反手刃。',
    loop: '血祭挡第一击 → 绕到侧面开狂怒 → 普攻 → 留残影躲下一招。血祭没触发就后撤。',
    swap: '碰到持续地圈多的首领，换幽灵狼削弱伤害，靠残影脱离地圈。',
    upgrade: 'Q 产生小型血之喷泉，E 后普攻附加延迟吸血诅咒。打完可以退开等回血。',
  },
  {
    name: '治疗护盾', weapon: '晨星', use: '双人或小队推图，提前套盾再补血',
    slots: ['血劫缠绕', '幻影神盾', '幻象残影', '猩红光束'],
    blood: '学者 60% · 大招刷新治疗和护盾，30% 可起步', set: '法术', amulet: '迷雾石',
    passive: ['Flowing Sorcery', 'Dark Enchantment', 'Chillweave', 'Embrace Mayhem', 'Turbulent Velocity'],
    rolls: '法术威力、法术冷却速率、移速。',
    jewel: '血劫缠绕先找额外 1 次充能，再找友方治疗加成。幻影神盾选延长持续时间。',
    start: '35 级波洛拉点神盾，配赤血狂怒给队友群体回血。44 级特里斯坦给猩红光束。',
    ready: '57 级拉齐尔给血系Ⅱ，换上血劫缠绕。先用弩站后排，60 级多米娜后可换鞭。',
    loop: '队友接招前套盾 → 缠绕直接命中队友补血 → 侧移让光束同时穿过队友和敌人。留一次充能救急。',
    swap: '单人时缠绕打敌人也能吸血。压力小时把神盾换成幽灵狼，选回弹治疗。',
    upgrade: '鞭 Q 可附带持续伤害，E 用短晕和爆炸取代缠绕。需要长时间定身时保留普通鞭。',
  },
]

export const builds = plans.map(plan => {
  const weapon = artifacts.find(item => item.name === plan.weapon)
  if (!weapon) throw new Error(`缺少流派对应的传说武器：${plan.weapon}`)
  const skills = plan.slots.map((name, index) => {
    const [icon, effect, source] = spells[name]
    return { name, icon, effect, source: index === 1 && plan.secondSource ? plan.secondSource : source }
  })
  return { ...plan, weapon, skills }
})
