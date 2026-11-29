// 补充登记档案：为「葬火之后」新增国家录入天赋档案（来源：文明登记档案截图 OCR 校订）
// 由 traits.mjs 末尾合并进 TRAITS_BY_COUNTRY / TRAIT_INDEX

const leader = (a, b, c) => [
  { section: '领袖', category: '出身', name: a.name, desc: '', points: a.points },
  { section: '领袖', category: '因果', name: b.name, desc: '', points: b.points },
  { section: '领袖', category: '实力', name: c.name, desc: '', points: c.points }
]

const LEADER_STD = () => leader({ name: '凡俗之胎', points: 0 }, { name: '草木浮萍', points: 0 }, { name: '风中残烛', points: 0 })

export const EXTRA_LEADER_TRAITS = LEADER_STD

export const EXTRA_TRAITS = {
  恕瑞玛: {
    source: 'shurima',
    archiveName: '恕瑞玛',
    region: '昉土',
    race: '人类',
    intro: [],
    leader: {
      title: '大术士',
      name: '莫提斯',
      background:
        '伟大的莫提斯，擅于炼金造物的炼金法师。在漫长的生命中，他掌握了一种名为“构造体”的战争机器的技艺，通过奇特的炼金术，他能以大理石之类的石材构建大型的战争机器。'
    },
    traits: [
      leader({ name: '元素灵体', points: -1 }, { name: '草木浮萍', points: 0 }, { name: '风中残烛', points: 0 })[0],
      leader({ name: '元素灵体', points: -1 }, { name: '草木浮萍', points: 0 }, { name: '风中残烛', points: 0 })[1],
      leader({ name: '元素灵体', points: -1 }, { name: '草木浮萍', points: 0 }, { name: '风中残烛', points: 0 })[2],
      ...['扩张习俗', '贵族势力', '劳役制度', '贡赋经济', '神庙经济', '奇迹工匠', '尚武传统', '亡者文化', '四角学派'].map((n) => ({ section: '文明', category: '', name: n, desc: '', points: 0 })),
      { section: '文明', category: '', name: '侵略如火', desc: '', points: -1 },
      { section: '文明', category: '', name: '职业军团', desc: '', points: -1 },
      { section: '文明', category: '', name: '战争法师', desc: '', points: -1 },
      { section: '文明', category: '', name: '常胜之军', desc: '', points: -1 }
    ]
  },
  三叉戟: {
    source: 'trident',
    archiveName: '三叉戟',
    region: '央土',
    race: '人类',
    intro: [],
    leader: { title: '王', name: '杰拉尔·屠龙者六世', background: '身材高大，性格豪爽，以骁勇善战而著称。' },
    traits: [
      ...LEADER_STD(),
      { section: '文明', category: '政治', name: '贵族势力', desc: '', points: 0 },
      { section: '文明', category: '经济', name: '河谷灌溉', desc: '', points: 0 },
      { section: '文明', category: '军事', name: '依赖征召', desc: '', points: 0 },
      { section: '文明', category: '地理', name: '凹凸河岸', desc: '', points: 0 },
      { section: '文明', category: '地理', name: '粮食产地', desc: '', points: -3 }
    ]
  },
  亚美: {
    source: 'yamei',
    archiveName: '亚美',
    region: '昉土',
    race: '血族',
    intro: [],
    leader: {
      title: '族长',
      name: '德古拉',
      background:
        '德古拉因抗拒死亡、追求永生而主动探寻并研习禁忌的黑暗知识。随后通过钻研黑魔法、秘术及死灵术，与黑暗势力缔结联盟，最终获得不死之身。'
    },
    traits: [
      ...LEADER_STD(),
      { section: '文明', category: '政治', name: '贵族势力', desc: '', points: 0 },
      { section: '文明', category: '政治', name: '恐怖统治', desc: '', points: 0 },
      { section: '文明', category: '经济', name: '劳役制度', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '亡者文化', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '巫鬼之风', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '社会等级', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '神化祖先', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '法师社会', desc: '', points: -1 },
      { section: '文明', category: '文化', name: '食人礼', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '家庭纽带', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '大迁徙的记忆', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '圣猎', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '四角学派', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '首生之水', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '动物伙伴', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '传奇生物', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '上古卷轴', desc: '', points: -1 }
    ]
  },
  圣契丹: {
    source: 'shengqidan',
    archiveName: '圣契丹',
    region: '昉土',
    race: '人类',
    intro: [],
    leader: {
      title: '可汗',
      name: '阿隼特',
      background: '阿隼特九岁便随父兄征战邻国，屡立战功；父兄先后战死后，他凭军中积攒的威望与战绩接掌部落，成为新任领袖。'
    },
    traits: [
      leader({ name: '凡俗之胎', points: 0 }, { name: '业障深重', points: 1 }, { name: '风中残烛', points: 0 })[0],
      leader({ name: '凡俗之胎', points: 0 }, { name: '业障深重', points: 1 }, { name: '风中残烛', points: 0 })[1],
      leader({ name: '凡俗之胎', points: 0 }, { name: '业障深重', points: 1 }, { name: '风中残烛', points: 0 })[2],
      { section: '文明', category: '政治', name: '血海深仇', desc: '', points: 1 },
      { section: '文明', category: '政治', name: '蛮族', desc: '', points: 0 },
      { section: '文明', category: '政治', name: '恐怖统治', desc: '', points: 0 },
      { section: '文明', category: '经济', name: '劳役制度', desc: '', points: 0 },
      { section: '文明', category: '经济', name: '垂直游牧', desc: '', points: 0 },
      { section: '文明', category: '经济', name: '国家奴隶', desc: '', points: -1 },
      { section: '文明', category: '文化', name: '游耕传统', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '高原牧民', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '圣猎', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '家庭纽带', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '尚武传统', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '追求财富', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '神化祖先', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '长弓竞赛', desc: '', points: -1 },
      { section: '文明', category: '文化', name: '驯化大师', desc: '', points: -1 },
      { section: '文明', category: '文化', name: '猎首传统', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '独特葬俗', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '崇尚乐舞', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '边区民族', desc: '', points: 0 },
      { section: '文明', category: '军事', name: '职业军团', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '军事精锐化', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '动物伙伴', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '魔兽军团', desc: '', points: -1 },
      { section: '文明', category: '地理', name: '荒野灰丘', desc: '', points: 0 }
    ]
  },
  南真: {
    source: 'nanzhen',
    archiveName: '南真',
    region: '昉土',
    race: '人类',
    intro: [],
    leader: { title: '可汗', name: '洪太吉', background: '' },
    traits: [
      ...LEADER_STD(),
      { section: '文明', category: '政治', name: '恐怖统治', desc: '', points: 0 },
      { section: '文明', category: '政治', name: '利益集团', desc: '', points: 0 },
      { section: '文明', category: '政治', name: '扩张习俗', desc: '', points: 0 },
      { section: '文明', category: '政治', name: '技术优势', desc: '', points: -1 },
      { section: '文明', category: '经济', name: '垂直游牧', desc: '', points: 0 },
      { section: '文明', category: '经济', name: '贡赋经济', desc: '', points: 0 },
      { section: '文明', category: '经济', name: '调控主义', desc: '', points: 0 },
      { section: '文明', category: '经济', name: '劳役制度', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '文化孤岛', desc: '', points: 2 },
      { section: '文明', category: '文化', name: '四角学派', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '鞍马为家', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '尚武传统', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '圣猎', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '游耕传统', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '大迁徙的记忆', desc: '', points: 0 },
      { section: '文明', category: '军事', name: '职业军团', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '人海战术', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '动物伙伴', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '魔兽军团', desc: '', points: -1 },
      { section: '文明', category: '地理', name: '铁矿', desc: '', points: -1 },
      { section: '文明', category: '地理', name: '粮食产地', desc: '', points: -1 }
    ]
  },
  胡夏: {
    source: 'huxia',
    archiveName: '胡夏',
    region: '昉土',
    race: '人类',
    intro: [],
    leader: {
      title: '大汗',
      name: '汗',
      background: '大汗是胡夏民族中最强悍或最尊崇的领袖；要成为大汗，必须以举世敬服的成就来证明自己。'
    },
    traits: [
      ...LEADER_STD(),
      { section: '文明', category: '政治', name: '广场政治', desc: '', points: 0 },
      { section: '文明', category: '政治', name: '寡头共治', desc: '', points: 0 },
      { section: '文明', category: '政治', name: '军事兄弟会', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '游耕传统', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '独特葬俗', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '尚武传统', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '议会传统', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '神化祖先', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '鞍马为家', desc: '', points: 0 },
      { section: '文明', category: '文化', name: '育马者', desc: '', points: -1 },
      { section: '文明', category: '文化', name: '长弓竞赛', desc: '', points: -1 },
      { section: '文明', category: '文化', name: '驯化大师', desc: '', points: -1 },
      { section: '文明', category: '军事', name: '动物伙伴', desc: '', points: -1 },
      { section: '文明', category: '地理', name: '粮食产地', desc: '', points: -1 },
      { section: '文明', category: '地理', name: '沼泽', desc: '', points: 0 }
    ]
  }
}

// 词表里还没有的天赋条目
export const EXTRA_INDEX = {
  食人礼: { name: '食人礼', category: '文化', desc: '在该民族眼中，人类的灵魂获赐神圣性光辉。人肉因此是神圣的，其存在就是用来享用，而非埋葬或火化。', points: 0 },
  传奇生物: { name: '传奇生物', category: '军事', desc: '与一个传奇生物签订了契约，它将守护该政权直至死亡。', points: -1 },
  上古卷轴: { name: '上古卷轴', category: '军事', desc: '有幸与最为强大的物种缔结契约，它将在危难之际现身相助。', points: -1 },
  高原牧民: { name: '高原牧民', category: '文化', desc: '该民族习惯于在高地和平原的定居点之间来回迁徙放牧。', points: 0 },
  驯化大师: { name: '驯化大师', category: '文化', desc: '该文化驯化了一种植被动植物，并围绕其形成了一套自己的生产体系。', points: -1 },
  议会传统: { name: '议会传统', category: '文化', desc: '该民族习惯于通过大型集会来商议部族与社会事务。', points: 0 },
  沼泽: { name: '沼泽', category: '地理', desc: '该政权控制着一片广袤的沼泽与湿地。', points: 0 },
  工程传统: { name: '工程传统', category: '军事', desc: '这个政权对战争兵器的了解登峰造极。', points: -1 }
}
