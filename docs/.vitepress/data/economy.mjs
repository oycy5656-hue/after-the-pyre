// 由 scripts/compute-economy.mjs 自动生成，请勿手改
export default {
  "unit": {
    "name": "D（当量）",
    "desc": "一名成年人维持一天基本生活所需的商品与劳务。全大陆通用，不依赖货币。"
  },
  "goods": [
    {
      "name": "玉米（1 石 ≈ 30 kg）",
      "value": 3.2,
      "note": "主粮基准，一切折算的锚"
    },
    {
      "name": "木薯 / 根茎（1 石）",
      "value": 2,
      "note": "热量低于玉米，耐贫瘠"
    },
    {
      "name": "棉布（1 匹 ≈ 6 m）",
      "value": 8.5,
      "note": "玛雅式的“准货币”，可当贡赋与聘礼"
    },
    {
      "name": "盐（1 斗）",
      "value": 5,
      "note": "内陆硬通货，产地垄断"
    },
    {
      "name": "黑曜石（1 块标准石核）",
      "value": 4,
      "note": "刃具原料，兼作仪式用"
    },
    {
      "name": "可可豆（100 粒）",
      "value": 0.6,
      "note": "小额支付与宴饮消耗"
    },
    {
      "name": "羽毛（1 束，格查尔）",
      "value": 22,
      "note": "身份物资，贵族与神庙专用"
    },
    {
      "name": "玉石（1 件）",
      "value": 60,
      "note": "祭祀与丧葬，价值由仪式定义而非重量"
    },
    {
      "name": "普通劳役（1 人·日）",
      "value": 1,
      "note": "记帐基准本身"
    },
    {
      "name": "工匠劳役（1 人·日）",
      "value": 2.4,
      "note": "烧陶、织造、石作"
    },
    {
      "name": "祭司劳役（1 人·日）",
      "value": 3,
      "note": "历法、祭祀、医病、记事"
    }
  ],
  "traits": [
    {
      "name": "贵族势力",
      "group": "社会",
      "desc": "本土贵族与国同寿，对政治有很高影响力。",
      "e": {
        "extraction": 0.05,
        "stability": -0.02
      }
    },
    {
      "name": "僧侣集团",
      "group": "社会",
      "desc": "有组织、有成文仪轨的宗教集团。",
      "e": {
        "ritual": 0.04,
        "yield": -0.02
      }
    },
    {
      "name": "军事兄弟会",
      "group": "社会",
      "desc": "听命于国王的常备军事组织。",
      "e": {
        "military": 0.08,
        "yield": -0.02
      }
    },
    {
      "name": "多元联合",
      "group": "社会",
      "desc": "多个民族组成的联合体，靠妥协运转。",
      "e": {
        "exchange": 0.08,
        "stability": -0.03
      }
    },
    {
      "name": "边民自治社群",
      "group": "社会",
      "desc": "边地社群以贡赋换实质自治。",
      "e": {
        "extraction": -0.04,
        "stability": 0.03
      }
    },
    {
      "name": "蜜獴",
      "group": "社会",
      "desc": "边地商队与猎团，游走于政权缝隙间。",
      "e": {
        "exchange": 0.03
      }
    },
    {
      "name": "圣地",
      "group": "社会",
      "desc": "公认的中立祭祀场所，庇护与朝圣之地。",
      "e": {
        "stability": 0.05,
        "exchange": 0.03
      }
    },
    {
      "name": "劳力制度",
      "group": "经济",
      "desc": "以无偿公共劳役为经济基石。",
      "e": {
        "labor": 0.12,
        "yield": 0.04,
        "stability": -0.03
      }
    },
    {
      "name": "神庙经济",
      "group": "经济",
      "desc": "经济附着一层宗教分配，神庙是仓储与再分配中心。",
      "e": {
        "ritual": 0.06,
        "exchange": 0.02,
        "yield": -0.01
      }
    },
    {
      "name": "以物易物",
      "group": "经济",
      "desc": "市场不依赖货币，靠实物交换。",
      "e": {
        "exchange": -0.1
      }
    },
    {
      "name": "贡献经济",
      "group": "经济",
      "desc": "属邦定期缴纳定额贡赋，手工制品与贵金属为主。",
      "e": {
        "extraction": 0.08,
        "yield": 0.02
      }
    },
    {
      "name": "社会等级",
      "group": "文化",
      "desc": "血统决定阶层，等级森严。",
      "e": {
        "yield": 0.03,
        "stability": -0.04
      }
    },
    {
      "name": "圣山",
      "group": "文化",
      "desc": "山与神灵相连，可敬可畏。",
      "e": {
        "stability": 0.04
      }
    },
    {
      "name": "巫鬼之风",
      "group": "文化",
      "desc": "以神祕仪式获取族群认可。",
      "e": {
        "yield": -0.05,
        "stability": -0.02
      }
    },
    {
      "name": "神化祖先",
      "group": "文化",
      "desc": "祖先进入神话，为统治提供合法性。",
      "e": {
        "stability": 0.05,
        "extraction": 0.02
      }
    },
    {
      "name": "众为一",
      "group": "文化",
      "desc": "分布范围广，彼此存在互助认同。",
      "e": {
        "yield": 0.05,
        "stability": 0.03
      }
    },
    {
      "name": "昭昭天命",
      "group": "文化",
      "desc": "向外扩张是不可违逆的天数。",
      "e": {
        "military": 0.06,
        "stability": 0.03,
        "extraction": 0.02
      }
    },
    {
      "name": "法师社会",
      "group": "文化",
      "desc": "法师组成学徒制行会，地位高于常人。",
      "e": {
        "yield": -0.03,
        "military": 0.05,
        "stability": -0.02
      }
    },
    {
      "name": "深奥能量",
      "group": "文化",
      "desc": "统治者借神圣能量证明正当性，须反复举行仪式。",
      "e": {
        "stability": 0.06,
        "ritual": 0.03,
        "yield": -0.02
      }
    },
    {
      "name": "依赖征召",
      "group": "军事",
      "desc": "动员体系依赖平民征召。",
      "e": {
        "military": 0.04,
        "labor": 0.04,
        "yield": -0.03
      }
    },
    {
      "name": "凹凸河岸",
      "group": "地理",
      "desc": "聚居点位于河曲环绕的平岛台地，被水系屏隔包围。",
      "e": {
        "yield": 0.08,
        "exchange": 0.05
      }
    }
  ],
  "countries": [
    {
      "name": "三叉戟",
      "slug": "三叉戟",
      "population": 504000,
      "populationText": "504K",
      "area": 123,
      "traits": [
        "凡俗之胎",
        "草木浮萍",
        "风中残烛",
        "贵族势力",
        "河谷灌溉",
        "依赖征召",
        "凹凸河岸",
        "粮食产地"
      ],
      "traitNames": 8,
      "mod": {
        "yield": 0.30322274881516587,
        "extraction": 0.028957345971563984,
        "ritual": 0,
        "exchange": 0.2774380529578362,
        "stability": -0.009478672985781991,
        "military": 0.047393364928909956,
        "labor": 0.02843601895734597
      },
      "gross": 1313648531,
      "perCapita": 2606,
      "extractionRate": 0.20895734597156398,
      "ritualRate": 0.06,
      "upkeep": 157637824,
      "extracted": 274496511,
      "ritual": 78818912,
      "surplus": 802695285,
      "perCapitaSurplus": 1593,
      "surplusRate": 0.611042654028436,
      "exchange": 0.7774380529578362,
      "radius": 70,
      "reserveMonths": 4.3,
      "levy": 10558,
      "score": 76
    },
    {
      "name": "莱塔尼亚",
      "slug": "莱塔尼亚",
      "population": 283000,
      "populationText": "283K",
      "area": 355,
      "traits": [
        "元素灵体",
        "草木浮萍",
        "一方霸主",
        "扩张习俗",
        "劳役制度",
        "调控主义",
        "河谷灌溉",
        "尚武传统",
        "生殖崇拜",
        "和谐劳作",
        "公共建设",
        "奇迹工匠",
        "诗人传统",
        "崇尚乐舞",
        "律法主义",
        "四角学派"
      ],
      "traitNames": 16,
      "mod": {
        "yield": 0.31042490685443513,
        "extraction": 0.022903225806451613,
        "ritual": 0.03225806451612903,
        "exchange": 0.2801891627265679,
        "stability": 0.09096774193548386,
        "military": 0.05161290322580645,
        "labor": 0.05161290322580645
      },
      "gross": 741700497,
      "perCapita": 2621,
      "extractionRate": 0.2029032258064516,
      "ritualRate": 0.09225806451612903,
      "upkeep": 89004060,
      "extracted": 150493423,
      "ritual": 68427852,
      "surplus": 433775162,
      "perCapitaSurplus": 1533,
      "surplusRate": 0.5848387096774194,
      "exchange": 0.7801891627265679,
      "radius": 110,
      "reserveMonths": 4.3,
      "levy": 5952,
      "score": 75
    },
    {
      "name": "普拉纳",
      "slug": "普拉纳",
      "population": 156000,
      "populationText": "156K",
      "area": 386,
      "traits": [
        "古龙后裔",
        "草木浮萍",
        "一方霸主",
        "佣兵经济",
        "圣猎",
        "文化孤岛",
        "边区民族",
        "生殖崇拜",
        "尚武传统",
        "家庭纽带",
        "崇尚乐舞"
      ],
      "traitNames": 11,
      "mod": {
        "yield": 0.171753979144554,
        "extraction": -0.03,
        "ritual": 0.01639344262295082,
        "exchange": 0.12553108086917655,
        "stability": 0.1219672131147541,
        "military": 0.10655737704918034,
        "labor": 0.03278688524590164
      },
      "gross": 365587241,
      "perCapita": 2344,
      "extractionRate": 0.15,
      "ritualRate": 0.07639344262295082,
      "upkeep": 43870469,
      "extracted": 54838086,
      "ritual": 27928468,
      "surplus": 238950218,
      "perCapitaSurplus": 1532,
      "surplusRate": 0.6536065573770492,
      "exchange": 0.6255310808691765,
      "radius": 101,
      "reserveMonths": 3.9,
      "levy": 3452,
      "score": 77
    },
    {
      "name": "白昀",
      "slug": "白昀",
      "population": 222000,
      "populationText": "222K",
      "area": 258,
      "traits": [
        "凡俗之胎",
        "草木浮萍",
        "风中残烛",
        "广场政治",
        "多元联合",
        "轮作公社",
        "大迁徙的记忆",
        "游耕传统",
        "家庭纽带",
        "尚武传统",
        "和谐协作",
        "哲人主义",
        "诗人传统",
        "优美诗歌",
        "崇尚乐舞",
        "眺望远方",
        "魅力非凡",
        "合众为一",
        "多元主义",
        "种族整合",
        "文化多元",
        "爱好闲适",
        "宴会传统",
        "依赖征召",
        "荒野灰丘"
      ],
      "traitNames": 25,
      "mod": {
        "yield": 0.16099879429545244,
        "extraction": -0.03,
        "ritual": 0.010050251256281407,
        "exchange": 0.3079225478474811,
        "stability": 0.10542713567839194,
        "military": 0.045226130653266326,
        "labor": 0.015075376884422108
      },
      "gross": 515483465,
      "perCapita": 2322,
      "extractionRate": 0.15,
      "ritualRate": 0.0700502512562814,
      "upkeep": 61858016,
      "extracted": 77322520,
      "ritual": 36109746,
      "surplus": 340193183,
      "perCapitaSurplus": 1532,
      "surplusRate": 0.6599497487437187,
      "exchange": 0.8079225478474811,
      "radius": 98,
      "reserveMonths": 3.9,
      "levy": 4641,
      "score": 80
    },
    {
      "name": "天朝",
      "slug": "天朝",
      "population": 1241600,
      "populationText": "1241.6K",
      "area": 20,
      "traits": [
        "地脉衍生",
        "草木浮萍",
        "野性精怪",
        "贵族势力",
        "利益集团",
        "派系倾轧",
        "贡赋经济",
        "以物易物",
        "人口兴旺",
        "家庭纽带",
        "慈善主义",
        "和谐劳作",
        "恪守祖训",
        "独特葬俗",
        "农耕传统",
        "文化孤岛",
        "依赖征召",
        "粮食产地",
        "凹凸河岸"
      ],
      "traitNames": 19,
      "mod": {
        "yield": 0.32495626822157436,
        "extraction": 0.05081632653061225,
        "ritual": 0.011661807580174929,
        "exchange": 0.2550145772594752,
        "stability": 0.07247813411078717,
        "military": 0.046647230320699715,
        "labor": 0.04081632653061225
      },
      "gross": 3290131405,
      "perCapita": 2650,
      "extractionRate": 0.23081632653061224,
      "ritualRate": 0.07166180758017493,
      "upkeep": 394815769,
      "extracted": 759416045,
      "ritual": 235776764,
      "surplus": 1900122828,
      "perCapitaSurplus": 1530,
      "surplusRate": 0.577521865889213,
      "exchange": 0.7550145772594752,
      "radius": 35,
      "reserveMonths": 4.3,
      "levy": 25990,
      "score": 73
    },
    {
      "name": "太一",
      "slug": "太一",
      "population": 211000,
      "populationText": "211K",
      "area": 109,
      "traits": [],
      "traitNames": 0,
      "mod": {
        "yield": 0.1795801516557251,
        "extraction": 0,
        "ritual": 0,
        "exchange": 0.2492652696350031,
        "stability": 0.02,
        "military": 0,
        "labor": 0
      },
      "gross": 497782824,
      "perCapita": 2359,
      "extractionRate": 0.18,
      "ritualRate": 0.06,
      "upkeep": 59733939,
      "extracted": 89600908,
      "ritual": 29866969,
      "surplus": 318581007,
      "perCapitaSurplus": 1510,
      "surplusRate": 0.64,
      "exchange": 0.7492652696350031,
      "radius": 65,
      "reserveMonths": 3.9,
      "levy": 4220,
      "score": 78
    },
    {
      "name": "南真",
      "slug": "南真",
      "population": 16000,
      "populationText": "16K",
      "area": 68,
      "traits": [
        "凡俗之胎",
        "草木浮萍",
        "风中残烛",
        "恐怖统治",
        "利益集团",
        "扩张习俗",
        "技术优势",
        "垂直游牧",
        "贡赋经济",
        "调控主义",
        "劳役制度",
        "文化孤岛",
        "四角学派",
        "鞍马为家",
        "尚武传统",
        "圣猎",
        "游耕传统",
        "大迁徙的记忆",
        "职业军团",
        "人海战术",
        "动物伙伴",
        "魔兽军团",
        "铁矿",
        "粮食产地"
      ],
      "traitNames": 24,
      "mod": {
        "yield": 0.1978579430346344,
        "extraction": 0.05167958656330749,
        "ritual": 0.005167958656330749,
        "exchange": 0.10158724897755027,
        "stability": -1.7929958408029012e-18,
        "military": 0.16,
        "labor": 0.06718346253229973
      },
      "gross": 38331454,
      "perCapita": 2396,
      "extractionRate": 0.23167958656330748,
      "ritualRate": 0.06516795865633075,
      "upkeep": 4599775,
      "extracted": 8880615,
      "ritual": 2497983,
      "surplus": 22353082,
      "perCapitaSurplus": 1397,
      "surplusRate": 0.5831524547803618,
      "exchange": 0.6015872489775502,
      "radius": 49,
      "reserveMonths": 3.8,
      "levy": 371,
      "score": 69
    },
    {
      "name": "江源",
      "slug": "江源",
      "population": 201000,
      "populationText": "201K",
      "area": 135,
      "traits": [],
      "traitNames": 0,
      "mod": {
        "yield": 0.15832108216679744,
        "extraction": 0.04,
        "ritual": 0,
        "exchange": 0.23909655158636986,
        "stability": 0.07,
        "military": 0,
        "labor": 0
      },
      "gross": 465645075,
      "perCapita": 2317,
      "extractionRate": 0.22,
      "ritualRate": 0.06,
      "upkeep": 55877409,
      "extracted": 102441917,
      "ritual": 27938705,
      "surplus": 279387045,
      "perCapitaSurplus": 1390,
      "surplusRate": 0.6,
      "exchange": 0.7390965515863699,
      "radius": 71,
      "reserveMonths": 3.7,
      "levy": 4020,
      "score": 74
    },
    {
      "name": "胡夏",
      "slug": "胡夏",
      "population": 15000,
      "populationText": "15K",
      "area": 82,
      "traits": [
        "凡俗之胎",
        "草木浮萍",
        "风中残烛",
        "广场政治",
        "寡头共治",
        "军事兄弟会",
        "游耕传统",
        "独特葬俗",
        "尚武传统",
        "议会传统",
        "神化祖先",
        "鞍马为家",
        "育马者",
        "长弓竞赛",
        "驯化大师",
        "动物伙伴",
        "粮食产地",
        "沼泽"
      ],
      "traitNames": 18,
      "mod": {
        "yield": 0.13455249490951124,
        "extraction": 0.018691588785046728,
        "ritual": 0.012461059190031152,
        "exchange": 0.09987978045160015,
        "stability": 0.037383177570093455,
        "military": 0.11838006230529595,
        "labor": 0
      },
      "gross": 34036575,
      "perCapita": 2269,
      "extractionRate": 0.19869158878504672,
      "ritualRate": 0.07246105919003115,
      "upkeep": 4084389,
      "extracted": 6762781,
      "ritual": 2466326,
      "surplus": 20723078,
      "perCapitaSurplus": 1382,
      "surplusRate": 0.6088473520249221,
      "exchange": 0.5998797804516002,
      "radius": 52,
      "reserveMonths": 3.6,
      "levy": 336,
      "score": 72
    },
    {
      "name": "维瑞亚帝国",
      "slug": "维瑞亚帝国",
      "population": 394000,
      "populationText": "394K",
      "area": null,
      "traits": [
        "凡俗之胎",
        "业障深重",
        "风中残烛",
        "寡头共治",
        "贵族势力",
        "利益集团",
        "派系倾轧",
        "军事兄弟会",
        "恐怖统治",
        "血海深仇",
        "劳役制度",
        "国家奴隶",
        "以物易物",
        "货币习俗",
        "手工业发达",
        "城市无产者",
        "贡赋经济",
        "佣兵经济",
        "家庭纽带",
        "生殖崇拜",
        "和谐劳作",
        "宴会传统",
        "优美诗歌",
        "献祭仪式",
        "文化孤岛",
        "职业军团",
        "人海战术",
        "军事精锐化",
        "战争法师",
        "常胜之军",
        "灰岩台地"
      ],
      "traitNames": 31,
      "mod": {
        "yield": 0.22877595818791874,
        "extraction": 0.06298013245033114,
        "ritual": 0.026490066225165566,
        "exchange": 0.12441501103752758,
        "stability": -0.039735099337748325,
        "military": 0.16,
        "labor": 0.11479028697571747
      },
      "gross": 968275455,
      "perCapita": 2458,
      "extractionRate": 0.24298013245033112,
      "ritualRate": 0.08649006622516556,
      "upkeep": 116193055,
      "extracted": 235271698,
      "ritual": 83746208,
      "surplus": 533064494,
      "perCapitaSurplus": 1353,
      "surplusRate": 0.5505298013245035,
      "exchange": 0.6244150110375276,
      "radius": 91,
      "reserveMonths": 3.8,
      "levy": 9141,
      "score": 66
    },
    {
      "name": "圣契丹",
      "slug": "圣契丹",
      "population": 12500,
      "populationText": "12.5K",
      "area": 72,
      "traits": [
        "凡俗之胎",
        "业障深重",
        "风中残烛",
        "血海深仇",
        "蛮族",
        "恐怖统治",
        "劳役制度",
        "垂直游牧",
        "国家奴隶",
        "游耕传统",
        "高原牧民",
        "圣猎",
        "家庭纽带",
        "尚武传统",
        "追求财富",
        "神化祖先",
        "长弓竞赛",
        "驯化大师",
        "猎首传统",
        "独特葬俗",
        "崇尚乐舞",
        "边区民族",
        "职业军团",
        "军事精锐化",
        "动物伙伴",
        "魔兽军团",
        "荒野灰丘"
      ],
      "traitNames": 27,
      "mod": {
        "yield": 0.15671978161092287,
        "extraction": 0.0293398533007335,
        "ritual": 0.029339853300733496,
        "exchange": 0.11057286530101561,
        "stability": 0.024889975550122245,
        "military": 0.16,
        "labor": 0.07334963325183375
      },
      "gross": 28917995,
      "perCapita": 2313,
      "extractionRate": 0.20933985330073349,
      "ritualRate": 0.08933985330073349,
      "upkeep": 3470159,
      "extracted": 6053689,
      "ritual": 2583529,
      "surplus": 16810617,
      "perCapitaSurplus": 1345,
      "surplusRate": 0.5813202933985331,
      "exchange": 0.6105728653010156,
      "radius": 50,
      "reserveMonths": 3.6,
      "levy": 290,
      "score": 70
    },
    {
      "name": "帕拉夏教团",
      "slug": "帕拉夏教团",
      "population": 488000,
      "populationText": "488K",
      "area": 184,
      "traits": [
        "元素灵体",
        "地毯孤儿",
        "一方霸王",
        "缓冲地带",
        "朝贡体系",
        "僧侣集团",
        "门阀习俗",
        "建国主义",
        "广场政治",
        "贵族势力",
        "佣兵经济",
        "狂信之众",
        "乐于接济",
        "文化孤岛",
        "爱好网络",
        "四海为家",
        "诗人传统",
        "尚武传统",
        "优秀诗歌",
        "边缘民族",
        "家庭纽带",
        "社会等级",
        "慈善主义",
        "通用语",
        "游语传统",
        "大迁徙的记忆",
        "浪漫主义",
        "依赖征召",
        "凹凸河岸"
      ],
      "traitNames": 29,
      "mod": {
        "yield": 0.18675496688741722,
        "extraction": 0.04415011037527595,
        "ritual": 0.03973509933774835,
        "exchange": 0.3521883806700058,
        "stability": 0.09947019867549671,
        "military": 0.0794701986754967,
        "labor": 0.030905077262693165
      },
      "gross": 1158272848,
      "perCapita": 2374,
      "extractionRate": 0.22415011037527593,
      "ritualRate": 0.09973509933774835,
      "upkeep": 138992742,
      "extracted": 259626987,
      "ritual": 115520458,
      "surplus": 644132662,
      "perCapitaSurplus": 1320,
      "surplusRate": 0.5561147902869756,
      "exchange": 0.8521883806700058,
      "radius": 87,
      "reserveMonths": 3.6,
      "levy": 10536,
      "score": 71
    },
    {
      "name": "伊瑟兰议邦",
      "slug": "伊瑟兰议邦",
      "population": 14900,
      "populationText": "14.9K",
      "area": 84,
      "traits": [
        "凡俗之胎",
        "业障深重",
        "风中残烛",
        "寡头共治",
        "广场政治",
        "文化辐射",
        "仲裁者",
        "公共建设",
        "哲人主义",
        "圣林",
        "家庭纽带",
        "诗人传统",
        "奇迹工匠",
        "宴会传统",
        "优美诗歌",
        "崇尚乐舞",
        "魅力非凡",
        "部族方言",
        "百里同音",
        "同文同种",
        "繁盛族裔",
        "凹凸河岸"
      ],
      "traitNames": 22,
      "mod": {
        "yield": 0.13423072011459433,
        "extraction": 0.041299435028248586,
        "ritual": 0.01694915254237288,
        "exchange": 0.28252478768540984,
        "stability": 0.09039548022598869,
        "military": 0.011299435028248588,
        "labor": 0
      },
      "gross": 33800075,
      "perCapita": 2268,
      "extractionRate": 0.2212994350282486,
      "ritualRate": 0.07694915254237288,
      "upkeep": 4056009,
      "extracted": 7479938,
      "ritual": 2600887,
      "surplus": 19663242,
      "perCapitaSurplus": 1320,
      "surplusRate": 0.5817514124293784,
      "exchange": 0.7825247876854098,
      "radius": 60,
      "reserveMonths": 3.5,
      "levy": 301,
      "score": 72
    },
    {
      "name": "安格烈",
      "slug": "安格烈",
      "population": 418000,
      "populationText": "418K",
      "area": 298,
      "traits": [
        "凡俗之胎",
        "草木浮萍",
        "风中残烛",
        "扩张习俗",
        "军功集团",
        "缓冲地带",
        "僧侣集团",
        "枢纽通衢",
        "劳役制度",
        "迁民垦殖",
        "军事殖民",
        "神庙经济",
        "调控主义",
        "河谷灌溉",
        "大迁徙的记忆",
        "爱好闯荡",
        "四海为家",
        "大流散",
        "圣猎",
        "巨石崇拜",
        "圣山",
        "祭祖主义",
        "巫鬼之风",
        "亡者文化",
        "独特葬俗",
        "尚武传统",
        "和谐劳作",
        "公共建设",
        "宴会传统",
        "奇迹工匠",
        "诗人传统",
        "崇尚乐舞",
        "优美诗歌",
        "眺望远方",
        "神化祖先",
        "献祭仪式",
        "猎首传统",
        "四角学派",
        "文化孤岛",
        "浪漫主义",
        "家庭纽带",
        "职业军团",
        "军事精锐化",
        "战争法师",
        "常胜之军"
      ],
      "traitNames": 45,
      "mod": {
        "yield": 0.2517664983359065,
        "extraction": 0.016181229773462785,
        "ritual": 0.09708737864077673,
        "exchange": 0.2858991962379088,
        "stability": 0.10737864077669905,
        "military": 0.18592233009708742,
        "labor": 0.03236245954692557
      },
      "gross": 1046476793,
      "perCapita": 2504,
      "extractionRate": 0.19618122977346278,
      "ritualRate": 0.1570873786407767,
      "upkeep": 125577215,
      "extracted": 205299104,
      "ritual": 164388296,
      "surplus": 551212177,
      "perCapitaSurplus": 1319,
      "surplusRate": 0.5267313915857605,
      "exchange": 0.7858991962379088,
      "radius": 103,
      "reserveMonths": 3.8,
      "levy": 9914,
      "score": 69
    },
    {
      "name": "罗讷瓦尼亚",
      "slug": "罗讷瓦尼亚",
      "population": 418000,
      "populationText": "418K",
      "area": 233,
      "traits": [
        "古龙后裔",
        "草木浮萍",
        "一方霸主",
        "强者为王",
        "利益集团",
        "派系倾轧",
        "复国主义",
        "贡赋经济",
        "文化孤岛",
        "崇尚乐舞",
        "多元主义",
        "诗人传统",
        "大迁徙的记忆",
        "公共建设",
        "依赖征召",
        "凹凸河岸"
      ],
      "traitNames": 16,
      "mod": {
        "yield": 0.1841555838528941,
        "extraction": 0.0734448160535117,
        "ritual": 0.013377926421404682,
        "exchange": 0.2671283713348377,
        "stability": 0.023244147157190632,
        "military": 0.08695652173913043,
        "labor": 0.020066889632107024
      },
      "gross": 989954068,
      "perCapita": 2368,
      "extractionRate": 0.2534448160535117,
      "ritualRate": 0.07337792642140469,
      "upkeep": 118794488,
      "extracted": 250898727,
      "ritual": 72640777,
      "surplus": 547620076,
      "perCapitaSurplus": 1310,
      "surplusRate": 0.5531772575250836,
      "exchange": 0.7671283713348377,
      "radius": 91,
      "reserveMonths": 3.6,
      "levy": 9087,
      "score": 69
    },
    {
      "name": "尼斯特",
      "slug": "尼斯特",
      "population": 304000,
      "populationText": "304K",
      "area": 196,
      "traits": [
        "凡俗之胎",
        "业障深重",
        "风中残烛",
        "贵族势力",
        "扩张习俗",
        "利益集团",
        "技术优势",
        "僧侣集团",
        "寡头共治",
        "多元联合",
        "边民自治社群",
        "域外商港",
        "货币习俗",
        "贡赋经济",
        "渔民传统",
        "爱好闯荡",
        "四海为家",
        "家庭纽带",
        "社会等级",
        "慈善主义",
        "尚武传统",
        "公共建设",
        "宴会传统",
        "浪漫主义",
        "哲人主义",
        "诗人传统",
        "优美诗歌",
        "追求财富",
        "崇尚乐舞",
        "眺望远方",
        "神化祖先",
        "魅力非凡",
        "海上人生",
        "四角学派",
        "多元主义",
        "依赖征召",
        "海军传统",
        "潮汐水道"
      ],
      "traitNames": 38,
      "mod": {
        "yield": 0.19811459413439203,
        "extraction": 0.07283018867924529,
        "ritual": 0.02641509433962264,
        "exchange": 0.4952494009801822,
        "stability": 0.045283018867924525,
        "military": 0.06415094339622641,
        "labor": 0.011320754716981133
      },
      "gross": 728453673,
      "perCapita": 2396,
      "extractionRate": 0.2528301886792453,
      "ritualRate": 0.08641509433962263,
      "upkeep": 87414441,
      "extracted": 184175080,
      "ritual": 62949393,
      "surplus": 393914760,
      "perCapitaSurplus": 1296,
      "surplusRate": 0.5407547169811322,
      "exchange": 0.95,
      "radius": 96,
      "reserveMonths": 3.6,
      "levy": 6470,
      "score": 70
    },
    {
      "name": "亚美",
      "slug": "亚美",
      "population": 201000,
      "populationText": "201K",
      "area": 46,
      "traits": [
        "凡俗之胎",
        "草木浮萍",
        "风中残烛",
        "贵族势力",
        "恐怖统治",
        "劳役制度",
        "亡者文化",
        "巫鬼之风",
        "社会等级",
        "神化祖先",
        "法师社会",
        "食人礼",
        "家庭纽带",
        "大迁徙的记忆",
        "圣猎",
        "四角学派",
        "首生之水",
        "动物伙伴",
        "传奇生物",
        "上古卷轴"
      ],
      "traitNames": 20,
      "mod": {
        "yield": 0.20246102385775952,
        "extraction": 0.046647230320699715,
        "ritual": 0.05830903790087463,
        "exchange": 0.26399533790170676,
        "stability": 0.01749271137026239,
        "military": 0.05830903790087463,
        "labor": 0.046647230320699715
      },
      "gross": 483389332,
      "perCapita": 2405,
      "extractionRate": 0.22664723032069972,
      "ritualRate": 0.11830903790087463,
      "upkeep": 58006720,
      "extracted": 109558853,
      "ritual": 57189327,
      "surplus": 258634432,
      "perCapitaSurplus": 1287,
      "surplusRate": 0.5350437317784256,
      "exchange": 0.7639953379017068,
      "radius": 47,
      "reserveMonths": 3.6,
      "levy": 4254,
      "score": 67
    },
    {
      "name": "遴选",
      "slug": "遴选",
      "population": 323000,
      "populationText": "323K",
      "area": 126,
      "traits": [
        "地脉衍生",
        "地脉宠儿",
        "一方霸主",
        "僧侣集团",
        "利益集团",
        "派系倾轧",
        "贵族势力",
        "贡赋经济",
        "尚武传统",
        "恪守祖训",
        "神化祖先",
        "社会等级",
        "公共建设",
        "和谐劳作",
        "优美诗歌",
        "崇尚乐舞",
        "凹凸河岸"
      ],
      "traitNames": 17,
      "mod": {
        "yield": 0.24224560383820318,
        "extraction": 0.08451612903225807,
        "ritual": 0.038709677419354833,
        "exchange": 0.34851300978998645,
        "stability": 0.09741935483870967,
        "military": 0.04516129032258065,
        "labor": 0
      },
      "gross": 802490660,
      "perCapita": 2484,
      "extractionRate": 0.2645161290322581,
      "ritualRate": 0.09870967741935482,
      "upkeep": 96298879,
      "extracted": 212271723,
      "ritual": 79213594,
      "surplus": 414706464,
      "perCapitaSurplus": 1284,
      "surplusRate": 0.5167741935483872,
      "exchange": 0.8485130097899864,
      "radius": 74,
      "reserveMonths": 3.8,
      "levy": 6752,
      "score": 67
    },
    {
      "name": "苇原中国",
      "slug": "苇原中国",
      "population": 302000,
      "populationText": "302K",
      "area": 286,
      "traits": [
        "元素灵体",
        "命运双生",
        "魔神之力",
        "寡头共治",
        "利益集团",
        "贡赋经济",
        "优美诗歌",
        "依赖征召",
        "凹凸河岸"
      ],
      "traitNames": 9,
      "mod": {
        "yield": 0.21393160275518333,
        "extraction": 0.10306306306306307,
        "ritual": 0.018018018018018018,
        "exchange": 0.26792730882228466,
        "stability": 0.04297297297297298,
        "military": 0.04504504504504504,
        "labor": 0.02702702702702702
      },
      "gross": 733214688,
      "perCapita": 2428,
      "extractionRate": 0.28306306306306306,
      "ritualRate": 0.07801801801801801,
      "upkeep": 87985763,
      "extracted": 207545995,
      "ritual": 57203957,
      "surplus": 380478973,
      "perCapitaSurplus": 1260,
      "surplusRate": 0.5189189189189191,
      "exchange": 0.7679273088222847,
      "radius": 99,
      "reserveMonths": 3.6,
      "levy": 6312,
      "score": 65
    },
    {
      "name": "德拉米共和国",
      "slug": "德拉米共和国",
      "population": 2760,
      "populationText": "2.76K",
      "area": 119,
      "traits": [
        "凡俗之胎",
        "业障深重",
        "风中残烛",
        "广场政治",
        "血海深仇",
        "利益集团",
        "贵族势力",
        "劳役制度",
        "调控主义",
        "河谷灌溉",
        "安土重迁",
        "圣林",
        "圣山",
        "社会等级",
        "独特葬俗",
        "浪漫主义",
        "奇迹工匠",
        "公共建设",
        "慈善主义",
        "家庭纽带",
        "哲人主义",
        "保守务实",
        "诗人传统",
        "优美诗歌",
        "崇尚乐舞",
        "眺望远方",
        "魅力非凡",
        "法师社会",
        "术胄统治",
        "四角学派",
        "其疾如风",
        "首生之水",
        "侵略如火",
        "不动如山",
        "动如雷震",
        "其徐如林",
        "孤立主义",
        "文化孤岛",
        "依赖征召",
        "职业军团",
        "战争法师",
        "潮汐水道"
      ],
      "traitNames": 42,
      "mod": {
        "yield": 0.1460095285353809,
        "extraction": 0.04439024390243902,
        "ritual": 0.04878048780487804,
        "exchange": 0.05540996468765444,
        "stability": 0.09059233449477351,
        "military": 0.10801393728222995,
        "labor": 0.045296167247386755
      },
      "gross": 6325973,
      "perCapita": 2292,
      "extractionRate": 0.224390243902439,
      "ritualRate": 0.10878048780487803,
      "upkeep": 759117,
      "extracted": 1419487,
      "ritual": 688142,
      "surplus": 3459227,
      "perCapitaSurplus": 1253,
      "surplusRate": 0.5468292682926831,
      "exchange": 0.5554099646876545,
      "radius": 58,
      "reserveMonths": 3.4,
      "levy": 61,
      "score": 66
    },
    {
      "name": "雅典",
      "slug": "雅典",
      "population": 142000,
      "populationText": "142K",
      "area": 117,
      "traits": [
        "元素灵体",
        "草木浮萍",
        "魔神之力",
        "寡头共治",
        "利益集团",
        "集团政治",
        "派系倾轧",
        "文化辐射",
        "圣地",
        "劳役制度",
        "贡赋经济",
        "大迁徙的记忆",
        "慈善主义",
        "公共建设",
        "哲人主义",
        "崇尚乐舞",
        "依赖征召",
        "灰岩台地"
      ],
      "traitNames": 18,
      "mod": {
        "yield": 0.2114888369466989,
        "extraction": 0.08421686746987951,
        "ritual": 0.04216867469879518,
        "exchange": 0.3528082534962529,
        "stability": 0.0019277108433734952,
        "military": 0.04216867469879518,
        "labor": 0.06626506024096385
      },
      "gross": 344062830,
      "perCapita": 2423,
      "extractionRate": 0.2642168674698795,
      "ritualRate": 0.10216867469879518,
      "upkeep": 41287540,
      "extracted": 90907203,
      "ritual": 35152443,
      "surplus": 176715644,
      "perCapitaSurplus": 1244,
      "surplusRate": 0.5136144578313253,
      "exchange": 0.8528082534962529,
      "radius": 72,
      "reserveMonths": 3.6,
      "levy": 2960,
      "score": 66
    },
    {
      "name": "玉海国",
      "slug": "玉海国",
      "population": 263000,
      "populationText": "263K",
      "area": 411,
      "traits": [
        "凡俗之胎",
        "草木浮萍",
        "风中残烛",
        "贵族势力",
        "僧侣集团",
        "军事兄弟会",
        "多元联合",
        "边民自治社群",
        "蛮族",
        "圣地",
        "劳役制度",
        "神庙经济",
        "以物易物",
        "贡赋经济",
        "社会等级",
        "圣山",
        "巫鬼之风",
        "神化祖先",
        "合众为一",
        "昭昭天命",
        "律法主义",
        "深奥能量",
        "依赖征召",
        "凹凸河岸"
      ],
      "traitNames": 24,
      "mod": {
        "yield": 0.25697582217549736,
        "extraction": 0.05134366925064599,
        "ritual": 0.09819121447028424,
        "exchange": 0.2765046180050641,
        "stability": 0.07684754521963824,
        "military": 0.07751937984496124,
        "labor": 0.05684754521963824
      },
      "gross": 661169282,
      "perCapita": 2514,
      "extractionRate": 0.23134366925064598,
      "ritualRate": 0.15819121447028422,
      "upkeep": 79340314,
      "extracted": 152957328,
      "ritual": 104591172,
      "surplus": 324280469,
      "perCapitaSurplus": 1233,
      "surplusRate": 0.49046511627906986,
      "exchange": 0.7765046180050641,
      "radius": 118,
      "reserveMonths": 3.7,
      "levy": 5668,
      "score": 64
    },
    {
      "name": "学城",
      "slug": "学城",
      "population": 1300,
      "populationText": "1.3K",
      "area": 93,
      "traits": [
        "元素灵体",
        "草木浮萍",
        "野性精怪",
        "寡头共治",
        "利益集团",
        "圣地",
        "派系倾轧",
        "缓冲地带",
        "朝秦暮楚",
        "以物易物",
        "轮作公社",
        "慈善主义",
        "浪漫主义",
        "法师社会",
        "术胄统治",
        "四角学派",
        "无分元素",
        "炼金学派",
        "文化孤岛",
        "哲人主义",
        "奇迹工匠",
        "公共建设",
        "凹凸河岸"
      ],
      "traitNames": 23,
      "mod": {
        "yield": 0.07439100866234755,
        "extraction": 0.025839793281653745,
        "ritual": 0.09201550387596899,
        "exchange": -0.010905856261135854,
        "stability": -0.005167958656330751,
        "military": 0.09167958656330749,
        "labor": 0
      },
      "gross": 2793417,
      "perCapita": 2149,
      "extractionRate": 0.20583979328165375,
      "ritualRate": 0.152015503875969,
      "upkeep": 335210,
      "extracted": 574996,
      "ritual": 424643,
      "surplus": 1458568,
      "perCapitaSurplus": 1122,
      "surplusRate": 0.5221447028423772,
      "exchange": 0.4890941437388642,
      "radius": 50,
      "reserveMonths": 3,
      "levy": 28,
      "score": 61
    },
    {
      "name": "恕瑞玛",
      "slug": "恕瑞玛",
      "population": 289000,
      "populationText": "289K",
      "area": 85,
      "traits": [
        "元素灵体",
        "草木浮萍",
        "风中残烛",
        "扩张习俗",
        "贵族势力",
        "劳役制度",
        "贡赋经济",
        "神庙经济",
        "奇迹工匠",
        "尚武传统",
        "亡者文化",
        "四角学派",
        "侵略如火",
        "职业军团",
        "战争法师",
        "常胜之军"
      ],
      "traitNames": 16,
      "mod": {
        "yield": 0.21935678309974382,
        "extraction": 0.09806451612903225,
        "ritual": 0.08387096774193549,
        "exchange": 0.29187315207305786,
        "stability": 0.07,
        "military": 0.16,
        "labor": 0.06451612903225806
      },
      "gross": 704788221,
      "perCapita": 2439,
      "extractionRate": 0.27806451612903227,
      "ritualRate": 0.14387096774193547,
      "upkeep": 84574586,
      "extracted": 195976596,
      "ritual": 101398563,
      "surplus": 322838475,
      "perCapitaSurplus": 1117,
      "surplusRate": 0.45806451612903226,
      "exchange": 0.7918731520730579,
      "radius": 61,
      "reserveMonths": 3.5,
      "levy": 6705,
      "score": 60
    },
    {
      "name": "脱欢兀鲁斯",
      "slug": "脱欢兀鲁斯",
      "population": 32400,
      "populationText": "32.4K",
      "area": 511,
      "traits": [
        "地脉衍生",
        "草木浮萍",
        "一方霸主",
        "寡头共治",
        "贵族势力",
        "扩张习俗",
        "利益集团",
        "多元联合",
        "僧侣集团",
        "军事兄弟会",
        "复国主义",
        "蛮族",
        "恐怖统治",
        "劳役制度",
        "神庙经济",
        "调控主义",
        "贡赋经济",
        "轮作公社",
        "边区民族",
        "圣猎",
        "家庭纽带",
        "社会等级",
        "慈善主义",
        "生殖崇拜",
        "尚武传统",
        "和谐劳作",
        "公共建设",
        "宴会传统",
        "保守务实",
        "诗人传统",
        "崇尚乐舞",
        "追求财富",
        "神化祖先",
        "海上人生",
        "四角学派",
        "文化孤岛",
        "多元主义",
        "大迁徙的记忆",
        "爱好闯荡",
        "四海为家",
        "大流散",
        "巫鬼之风",
        "依赖征召"
      ],
      "traitNames": 43,
      "mod": {
        "yield": 0.13402775341231826,
        "extraction": 0.10260296540362437,
        "ritual": 0.049423393739703454,
        "exchange": 0.15920403962573712,
        "stability": 0.10271828665568368,
        "military": 0.08237232289950576,
        "labor": 0.036243822075782535
      },
      "gross": 73484998,
      "perCapita": 2268,
      "extractionRate": 0.2826029654036244,
      "ritualRate": 0.10942339373970345,
      "upkeep": 8818200,
      "extracted": 20767078,
      "ritual": 8040978,
      "surplus": 35858742,
      "perCapitaSurplus": 1107,
      "surplusRate": 0.4879736408566722,
      "exchange": 0.6592040396257371,
      "radius": 118,
      "reserveMonths": 3.2,
      "levy": 701,
      "score": 60
    },
    {
      "name": "八菽之囿",
      "slug": "八菽之囿",
      "population": 412,
      "populationText": "0.412K",
      "area": 50,
      "traits": [
        "山岳泰坦",
        "业障深重",
        "一方霸主",
        "强者为王",
        "僧侣集团",
        "文书体系",
        "神庙经济",
        "以物易物",
        "圣猎",
        "社会等级",
        "巫鬼之风",
        "亡者文化",
        "独特葬俗",
        "浪漫主义",
        "诗人传统",
        "优美诗歌",
        "崇尚乐舞",
        "猎首传统",
        "灵魂学派",
        "孤立主义",
        "文化孤岛",
        "凹凸河岸"
      ],
      "traitNames": 22,
      "mod": {
        "yield": 0.05158895185944426,
        "extraction": 0.06824858757062147,
        "ritual": 0.12,
        "exchange": -0.09595459284782656,
        "stability": 0.1490960451977401,
        "military": 0.05084745762711864,
        "labor": 0
      },
      "gross": 866509,
      "perCapita": 2103,
      "extractionRate": 0.24824858757062146,
      "ritualRate": 0.18,
      "upkeep": 103981,
      "extracted": 215110,
      "ritual": 155972,
      "surplus": 391447,
      "perCapitaSurplus": 950,
      "surplusRate": 0.45175141242937855,
      "exchange": 0.4040454071521734,
      "radius": 37,
      "reserveMonths": 2.7,
      "levy": 9,
      "score": 53
    }
  ],
  "detail": [
    {
      "name": "玉海国",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 383478184,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 112398778,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 72728621,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 59505235,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 33058464,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "八菽之囿",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 502575,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 147307,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 95316,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 77986,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 43325,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "苇原中国",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 425264519,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 124646497,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 80653616,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 65989322,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 36660734,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "天朝",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 1908276215,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 559322339,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 361914455,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 296111826,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 164506570,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "遴选",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 465444583,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 136423412,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 88273973,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 72224159,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 40124533,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "德拉米共和国",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 3669064,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 1075415,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 695857,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 569338,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 316299,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "莱塔尼亚",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 430186288,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 126089084,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 81587055,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 66753045,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 37085025,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "安格烈",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 606956540,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 177901055,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 115112447,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 94182911,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 52323840,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "普拉纳",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 212040600,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 62149831,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 40214597,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 32902852,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 18279362,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "罗讷瓦尼亚",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 574173359,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 168292192,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 108894947,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 89095866,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 49497703,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "帕拉夏教团",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 671798252,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 196906384,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 127410013,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 104244556,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 57913642,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "伊瑟兰议邦",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 19604044,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 5746013,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 3718008,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 3042007,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 1690004,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "恕瑞玛",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 408777168,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 119813998,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 77526704,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 63430940,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 35239411,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "亚美",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 280365813,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 82176186,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 53172827,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 43505040,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 24169467,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "雅典",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 199556441,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 58490681,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 37846911,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 30965655,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 17203142,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "胡夏",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 19741214,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 5786218,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 3744023,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 3063292,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 1701829,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "南真",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 22232243,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 6516347,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 4216460,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 3449831,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 1916573,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "圣契丹",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 16772437,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 4916059,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 3180979,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 2602620,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 1445900,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "维瑞亚帝国",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 561599764,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 164606827,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 106510300,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 87144791,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 48413773,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "尼斯特",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 422503130,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 123837124,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 80129904,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 65560831,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 36422684,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "学城",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 1620182,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 474881,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 307276,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 251408,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 139671,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "三叉戟",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 761916148,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 223320250,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 144501338,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 118228368,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 65682427,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "白昀",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 298980410,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 87632189,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 56703181,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 46393512,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 25774173,
          "color": "#c9a24a"
        }
      ]
    },
    {
      "name": "脱欢兀鲁斯",
      "parts": [
        {
          "label": "谷物与根茎",
          "value": 42621299,
          "color": "#8fae6a"
        },
        {
          "label": "织物与陶器",
          "value": 12492450,
          "color": "#b08a4f"
        },
        {
          "label": "盐与黑曜石",
          "value": 8083350,
          "color": "#6f8ba8"
        },
        {
          "label": "贡赋与转输",
          "value": 6613650,
          "color": "#9c6f9c"
        },
        {
          "label": "朝圣与仪式",
          "value": 3674250,
          "color": "#c9a24a"
        }
      ]
    }
  ]
}
