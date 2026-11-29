// 各国地理底账（由 FMG 存档统计得出：主导生物群系、平均海拔、河流密度、海岸占比）
// 由 .tools/geo.json 生成，供物产推导使用

export const GEO_ALIAS = {
  八菽之囿: '八薮之囿',
  白昀: '白韵',
  德拉米共和国: '德拉米',
  遴选: '遴选城',
  鸾尾花帝国: '鸾尾花',
  吉利卡斯至高国: '吉利卡斯',
  伊瑟兰议邦: '伊瑟兰'
}

export const GEO = {
  // 资料集 2026-11-16 新增，按地区描述推定
  帕拉夏教团: { h: 38, river: 26, coast: 12, biomes: [['热带草原', 58], ['温带落叶阔叶林', 24], ['湿地', 18]], inferred: true },
  天朝: { h: 29, river: 71, coast: 24, biomes: [['温带落叶阔叶林', 54], ['湿地', 26], ['亚热带常绿阔叶林带', 20]], inferred: true },
  维瑞亚帝国: { h: 46, river: 42, coast: 30, biomes: [['亚热带常绿阔叶林带', 70], ['温带落叶阔叶林', 30]], inferred: true },
  薪炎龙庭: { h: 58, river: 22, coast: 18, biomes: [['热带草原', 55], ['热带沙漠', 25], ['寒漠', 20]], inferred: true },
  玉海国: { h: 42, river: 12, coast: 60, biomes: [['湿地', 44], ['热带季雨林', 36], ['热带雨林', 12], ['温带落叶阔叶林', 4]] },
  普拉纳: { h: 25, river: 56, coast: 33, biomes: [['温带落叶阔叶林', 89], ['湿地', 11]] },
  吉利卡斯: { h: 55, river: 60, coast: 0, biomes: [['湿地', 60], ['温带落叶阔叶林', 40]] },
  罗讷瓦尼亚: { h: 35, river: 57, coast: 21, biomes: [['湿地', 57], ['温带落叶阔叶林', 43]] },
  昆云: { h: 28, river: 63, coast: 0, biomes: [['温带落叶阔叶林', 100]] },
  遴选城: { h: 33, river: 60, coast: 0, biomes: [['温带落叶阔叶林', 100]] },
  八薮之囿: { h: 24, river: 0, coast: 60, biomes: [['湿地', 100]] },
  苇原中国: { h: 33, river: 13, coast: 88, biomes: [['温带落叶阔叶林', 88], ['湿地', 13]] },
  白韵: { h: 42, river: 44, coast: 0, biomes: [['温带落叶阔叶林', 100]] },
  脱欢兀鲁斯: { h: 51, river: 45, coast: 9, biomes: [['亚寒带针叶林', 82], ['苔原', 18]] },
  莱塔尼亚: { h: 41, river: 38, coast: 0, biomes: [['温带落叶阔叶林', 75], ['湿地', 13], ['热带雨林', 13]] },
  德拉米: { h: 23, river: 75, coast: 63, biomes: [['温带落叶阔叶林', 100]] },
  奥克萨隆: { h: 41, river: 8, coast: 75, biomes: [['温带落叶阔叶林', 88], ['湿地', 13]] },
  安格烈: { h: 38, river: 18, coast: 55, biomes: [['温带落叶阔叶林', 91], ['湿地', 9]] },
  华国: { h: 34, river: 43, coast: 86, biomes: [['湿地', 57], ['温带落叶阔叶林', 43]] },
  泷: { h: 33, river: 50, coast: 0, biomes: [['温带落叶阔叶林', 100]] },
  炎: { h: 31, river: 57, coast: 10, biomes: [['温带落叶阔叶林', 95], ['湿地', 5]] },
  尼斯特: { h: 28, river: 64, coast: 64, biomes: [['亚热带常绿阔叶林带', 100]] },
  鸾尾花: { h: 26, river: 82, coast: 0, biomes: [['热带季雨林', 82], ['热带草原', 18]] },
  安茹: { h: 30, river: 40, coast: 40, biomes: [['亚热带常绿阔叶林带', 60], ['热带季雨林', 40]] },
  雅典: { h: 30, river: 57, coast: 0, biomes: [['热带雨林', 71], ['热带季雨林', 29]] },
  基尼格: { h: 45, river: 12, coast: 53, biomes: [['亚热带常绿阔叶林带', 100]] },
  哈巴哲: { h: 41, river: 20, coast: 40, biomes: [['亚热带常绿阔叶林带', 100]] },
  学城: { h: 34, river: 60, coast: 0, biomes: [['亚热带常绿阔叶林带', 100]] },
  斯皮格: { h: 57, river: 30, coast: 50, biomes: [['亚热带常绿阔叶林带', 100]] },
  蒙格王朝: { h: 49, river: 40, coast: 30, biomes: [['亚热带常绿阔叶林带', 100]] },
  佩克利菲亚: { h: 45, river: 26, coast: 39, biomes: [['亚热带常绿阔叶林带', 100]] },
  阿里斯特: { h: 41, river: 42, coast: 26, biomes: [['亚热带常绿阔叶林带', 100]] },
  伊瑟兰: { h: 31, river: 33, coast: 67, biomes: [['热带草原', 50], ['热带季雨林', 33], ['热带雨林', 17]] },
  赫奇顿: { h: 92, river: 0, coast: 0, biomes: [['亚热带常绿阔叶林带', 32], ['寒漠', 25], ['草原', 14], ['热带沙漠', 14]] },
  缇洛伦: { h: 29, river: 67, coast: 0, biomes: [['热带季雨林', 67], ['热带草原', 33]] },
  菲尔汀: { h: 33, river: 40, coast: 60, biomes: [['热带草原', 100]] },
  尤维尔: { h: 30, river: 67, coast: 0, biomes: [['热带季雨林', 67], ['热带沙漠', 33]] },
  希洛亚: { h: 33, river: 0, coast: 75, biomes: [['热带草原', 75], ['热带沙漠', 25]] },
  克洛斯: { h: 66, river: 100, coast: 0, biomes: [['热带季雨林', 100]] }
}

export function geoOf(countryName) {
  return GEO[countryName] || GEO[GEO_ALIAS[countryName]] || null
}

// ---- 新增政权地理（数据见 geography-extra.mjs）----
import { EXTRA_GEO, EXTRA_GEO_ALIAS } from './geography-extra.mjs'

for (const [k, v] of Object.entries(EXTRA_GEO)) {
  if (!GEO[k]) GEO[k] = v
}
for (const [k, v] of Object.entries(EXTRA_GEO_ALIAS)) {
  if (!GEO_ALIAS[k]) GEO_ALIAS[k] = v
}
