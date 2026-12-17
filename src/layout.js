/**
 * 院子布局 —— 全项目唯一的尺寸/位置数据源（Single Source of Truth）
 *
 * 坐标约定（详见 CLAUDE.md）：
 *   1 单位 = 1 米
 *   +X = 东，-X = 西
 *   -Z = 北，+Z = 南
 *   +Y = 上，地面 y = 0
 *   原点 = 整个宅院（院墙围合范围）的中心
 *
 * 院子地面是裸露的黄土，没有砖铺的路。
 * 矩形一律用 { x0, x1, z0, z1 } 表示（x0 < x1，z0 < z1，即 z0 是北边、z1 是南边）。
 * 这个文件只放纯数据，不 import three，因此 Node 脚本（scripts/gen-plan.mjs）也能直接读取。
 * 修改尺寸：先改 docs/scene-spec.md，再改这里，然后 `npm run plan` 重新生成平面图。
 */

/** 宅院外边界：东西 15 m，南北 18 m（包含北屋进深） */
export const LOT = { x0: -7.5, x1: 7.5, z0: -9, z1: 9 };

/** 通用墙厚 */
export const WALL = {
  brick: 0.24, // 二四砖墙
  earth: 0.4, // 夯土墙
};

/** 北屋：一排两间平顶房，坐北朝南；西北屋东西 9 m、东北屋东西 6 m（第 11 轮用户更正：不是平分），南北都是 5 m */
export const ROOF_THICKNESS = 0.15
export const NORTH_HOUSE = {
  rect: { x0: -7.5, x1: 7.5, z0: -9, z1: -4 }, // 外轮廓，进深 5 m
  height: 3.5, // 地面到屋顶面
  parapet: 0.35, // 屋顶边沿砖砌檐口（女儿墙）高度
  plinth: 0.35, // 外墙根一圈抹水泥的勒脚高度（约三四十厘米）
  wall: WALL.brick,
  floor: 0.45, // 室内地坪 = 3 级台阶 × 0.15
  partitionX: 1.5, // 两间之间的隔墙中心线（西北屋 9 m、东北屋 6 m）
  // 两间屋的台阶连成一长溜：砖砌成台阶，外面抹石灰；x0..x1 为东西范围（西到厨房东墙那条线，东到菜地前）
  steps: { count: 3, rise: 0.15, run: 0.3, x0: -4.5, x1: 4.8 },
  // 台阶正中、两间屋中间的墙根下：天地神位（小神龛 + 香炉），立在最上一级台阶上
  shrine: { x: 1.5, width: 0.62, depth: 0.32, height: 1.15 }, // 跟着两间屋中间的墙走
  rooms: [
    {
      id: 'west',
      name: '西北屋',
      x0: -7.5,
      x1: 1.5,
      // 门、窗都开在南墙（z = -4）上；x 为洞口中心，sill 从室内地坪算起
      door: { x: -3.75, width: 0.9, height: 2.0, style: 'plank' }, // 老式木板门：竖木板 + 横穿带 + 木门闩（第 11 轮按用户照片）
      // 门西侧一扇窗（外屋）；门东侧里屋南墙上也有一扇（第 10 轮用户更正：当初记错了）
      // inner: true 的窗属于里屋，夜里不自动亮（里屋的灯要拉线开关自己开）
      windows: [
        { x: -5.8, width: 1.2, height: 1.2, sill: 0.8 },
        { x: 0, width: 1.0, height: 1.1, sill: 0.95, inner: true }, // 里屋南墙正中
      ],
    },
    {
      id: 'east',
      name: '东北屋',
      x0: 1.5,
      x1: 7.5,
      door: { x: 3.75, width: 0.9, height: 2.0, style: 'plank' }, // 和西北屋一样的老式木板门（第 12 轮）
      // 只在门东侧有窗，门西侧没有窗
      windows: [{ x: 5.8, width: 1.2, height: 1.2, sill: 0.8 }],
    },
  ],
};

/**
 * 西北屋室内（第 10、11 轮）：一道隔墙把西北屋分成两间——西边“外屋”（东西 6 m，堂屋）、东边“里屋”（东西 3 m）。
 * 坐标是室内坐标：原点 = 西北屋室内西北角（墙内侧）、地坪面；+x 东、+z 南、+y 上（见 src/interiors/README.md）。
 * 室内净空 8.64 m × 4.52 m × 2.9 m。进屋门在外屋南墙；隔墙上一个小门洞通里屋，门洞挂半截白布门帘。
 * 墙：刷大白，年深日久发黄发脏；墙根往上 0.55 m 抹水泥（外屋、里屋都是）。地面铺磨旧的淡红砖。
 * 里屋：北边一铺炕（东西两头都顶着墙），隔墙上拉线开关和几张女明星海报；南墙下西南角一口水缸，往东一排做蜡烛的器具，南墙被熏黑。
 */
export const WEST_ROOM = {
  origin: { x: NORTH_HOUSE.rect.x0 + NORTH_HOUSE.wall, z: NORTH_HOUSE.rect.z0 + NORTH_HOUSE.wall }, // 室内原点的世界坐标
  size: { w: NORTH_HOUSE.rooms[0].x1 - NORTH_HOUSE.wall / 2 - (NORTH_HOUSE.rect.x0 + NORTH_HOUSE.wall), d: 4.52, h: NORTH_HOUSE.height - ROOF_THICKNESS - NORTH_HOUSE.floor }, // 净宽 8.64 m
  partition: { x: 5.76, thickness: 0.24 }, // 隔墙中线（世界 x = -1.5）：外屋东西 6 m（净宽 5.64 m）、里屋 3 m（净宽 2.76 m）
  innerDoor: { z: 2.55, width: 0.8, height: 1.9 }, // 隔墙上的小门洞（z 为中心）
  tv: { x: 3.45, y: 0.8, z: 0.67 },
  curtain: { drop: 0.78 }, // 白布门帘长度（门洞高的四成左右）
  dado: 0.55, // 墙根抹水泥的高度
  kang: { depth: 1.85, height: 0.62 }, // 炕：西顶隔墙、东顶东墙、北顶后墙；从北墙往南 1.85 m，高 0.62 m
  pullSwitch: { z: 1.45, y: 2.05, cordEnd: 1.2 }, // 拉线开关：装在隔墙东面（炕头这边），灯绳垂到离地 1.2 m
  bulb: { x: 7.26, z: 2.4, drop: 0.55 }, // 里屋正中 // 里屋顶上的灯泡（15 W 左右的白炽灯），吊下来 0.55 m
  // 隔墙东面（开关这面墙）挂的三张明星挂历（用户给的照片，第 20 轮换成新给的三张，宽高比约 0.69）：z 为中心、y 为中心高度；灯绳在第一、二张之间
  // 炕头两张（红毛衣“吉祥如意”、泳装），门洞南边一张（格子衬衫）
  posters: [
    { z: 0.45, y: 1.47, w: 0.54, h: 0.78 },
    { z: 1.78, y: 1.47, w: 0.54, h: 0.78 },
    { z: 3.55, y: 1.47, w: 0.54, h: 0.78 },
  ],
  vat: { height: 0.7, rimRadius: 0.27, bellyRadius: 0.33, baseRadius: 0.21 }, // 里屋西南角的水缸
  candles: { depth: 0.32, length: 0.8 }, // 水缸往东一排做蜡烛的器具（两台）
  // 第 17 轮按用户的图：里屋正对门洞（东墙）一个豆绿漆的大衣柜 + 一个碗柜（比图上窄一点，塞进炕和煤球炉之间）；z0 为北头，w 为南北宽
  cabinets: { wardrobe: { z0: 1.93, w: 0.86, d: 0.56, h: 1.86 }, sideboard: { z0: 2.83, w: 1.1, d: 0.46, h: 0.96 } },
  // —— 外屋（第 11 轮，用户描述）：x 0 .. partition.x - 0.12 ——
  outer: {
    kang: { width: 1.62, height: 0.6 }, // 西边一铺大木头炕，南北通长（顶住南北墙），从西墙往东 1.62 m（第 11 轮用户：比 1.8 m 再窄一点）
    // 第 17 轮按用户发的图：靠北墙一张翘头长条几（1.6 m），前面一张两开门的柜桌（1.2 m），柜桌两边各一把木椅子；
    // 电视放在柜桌上、座钟在条几左边、条几右边堆暖水壶、茶杯。x 为中心（外屋中间偏东、正对着屋门）
    desk: {
      x: 3.3,
      altar: { w: 1.6, d: 0.4, h: 0.98 }, // 条几：靠北墙
      cabinet: { w: 1.2, d: 0.58, h: 0.8, z0: 0.3 }, // 柜桌：z0 为离北墙面的距离（后半截塞在条几底下）
      chairs: { dx: 0.88, w: 0.44, d: 0.42, seat: 0.46, back: 0.92 }, // 椅子：中心离桌子中心 dx
    },
    // 第 17 轮：炕上挂一顶 90 年代的白纱蚊帐（四根竹竿撑着），朝外那面中间撩开、两边用钩子挂起来；open 为撩开处的 z 范围
    net: { top: 2.3, open: [1.5, 3.0] },
    table: { x: 2.5, z: 3.85, r: 0.4, h: 0.74 }, // 靠南墙的折叠圆桌（南窗和屋门之间）
    washstand: { x: 5.36, z: 4.2 }, // 进门右手边的旮旯里（外屋东南角，挨着隔墙）
    sewing: { z: 1.4, len: 0.92, depth: 0.46 }, // 隔墙边、里屋门洞往北一点的缝纫机（z 为中心，长边顺着隔墙）
  },
};

/**
 * 东北屋室内（第 12 轮）：当仓库用。室内坐标：原点 = 东北屋室内西北角（墙内侧）、地坪面；+x 东、+z 南。
 * 净空 5.64 m × 4.52 m × 2.9 m；墙面、地面和西北屋一样（旧大白 + 0.55 m 水泥墙裙、旧砖地）。
 * 进门左手边从西墙一直到北墙，一溜石灰大缸，装着收的粮食；南窗底下一张床（床头朝西）；墙角蛛网，墙上壁虎爬。
 */
export const EAST_ROOM = {
  origin: { x: NORTH_HOUSE.rooms[1].x0 + NORTH_HOUSE.wall / 2, z: NORTH_HOUSE.rect.z0 + NORTH_HOUSE.wall },
  size: { w: NORTH_HOUSE.rect.x1 - NORTH_HOUSE.wall - (NORTH_HOUSE.rooms[1].x0 + NORTH_HOUSE.wall / 2), d: 4.52, h: NORTH_HOUSE.height - ROOF_THICKNESS - NORTH_HOUSE.floor },
  vat: { r: 0.43, h: 0.95 }, // 石灰大缸：口沿外半径、高
  // 大缸：西墙一溜（从南往北）、西北角一口、北墙一溜（从西往东）
  // fill：缸里看得见的东西（corn 玉米 / wheat 麦子 / mungbean 绿豆 / sesame 芝麻 / rapeseed 油菜籽 / cotton 棉花 / lid 盖着木盖 / sack 上面压着麻袋）
  // label：第 17 轮用户要求，每口缸朝屋里贴一张红纸，写装的是什么（Claude 分配）
  vats: [
    { x: 0.47, z: 4.05, fill: 'wheat', label: '小麦' },
    { x: 0.47, z: 3.13, fill: 'lid', label: '花生' },
    { x: 0.47, z: 2.21, fill: 'corn', label: '玉米' },
    { x: 0.47, z: 1.34, fill: 'mungbean', label: '绿豆' },
    { x: 0.47, z: 0.47, fill: 'cotton', label: '棉花' },
    { x: 1.39, z: 0.47, fill: 'lid', label: '黄豆' },
    { x: 2.31, z: 0.47, fill: 'sesame', label: '芝麻' },
    { x: 3.23, z: 0.47, fill: 'sack', label: '谷子' },
    { x: 4.15, z: 0.47, fill: 'rapeseed', label: '油菜籽' },
    { x: 5.07, z: 0.47, fill: 'lid', label: '高粱' },
  ],
  bed: { x0: 3.15, length: 2.0, width: 1.5, height: 0.5 }, // 南窗底下的床：x0 为床头（西头），长 2 m 东西向、宽 1.5 m，靠南墙
  // 墙上的壁虎：wall 哪面墙（n/e/s），u 沿墙的起始位置（从西或从北量），v 离地高
  geckos: [
    { wall: 'n', u: 3.6, v: 2.2 },
    { wall: 'e', u: 2.2, v: 1.7 },
    { wall: 's', u: 5.0, v: 2.35 },
  ],
};

/** 厨房：院子西侧北段，与西北屋之间隔约 2 m 的空当 */
export const KITCHEN = {
  name: '厨房',
  rect: { x0: -7.5, x1: -4.5, z0: -2, z1: 3 }, // 东西 3 m × 南北 5 m
  height: 2.3, // ≈ 北屋的 2/3
  parapet: 0, // 第 15 轮起没有砖檐口；第 16 轮屋顶是一块往外挑的水泥顶板
  wall: WALL.brick,
  floor: 0.05,
  // 门、窗开在东墙（x = -4.5）上，朝院子；z 为洞口中心
  door: { z: -0.8, width: 0.9, height: 1.8 },
  windows: [{ z: 1.6, width: 0.8, height: 0.7, sill: 1.0 }],
  chimney: { x: -7.05, z: -1.55, size: 0.5, top: 3.4 }, // 西北角，烟囱顶高 3.4 m
  stove: { x0: -7.26, x1: -6.0, z0: -1.76, z1: -0.3, height: 0.8, wokFromSouth: 0.58 }, // 室内西北角灶台；烟囱在灶后，锅在灶前
  // 风箱（第 14 轮按用户照片）：顺着灶台南侧放在地上，拉杆朝东（灶口那头）；x0..x1 箱子东西范围，往里推进风、火变大
  bellows: { x0: -6.9, x1: -6.12, width: 0.34, height: 0.58, stroke: 0.3 },
  // 第 16 轮：外观按用户照片——旧砖墙，原先抹的泥灰皮大半掉了，只剩一块块（世界坐标：东立面 z0..z1，南/北立面 x0..x1；y0..y1 高度）
  outside: {
    plaster: {
      e: [
        { z0: -2.0, z1: 3.0, y0: 1.72, y1: 2.3 }, // 檐下一长条
        { z0: 2.1, z1: 3.0, y0: 0.85, y1: 1.85 }, // 南头，筛子后面
        { z0: -2.0, z1: -1.32, y0: 0.5, y1: 1.85 }, // 北头，辣椒那块
        { z0: 1.0, z1: 1.6, y0: 0.32, y1: 0.95 }, // 窗下
        { z0: -0.25, z1: 0.3, y0: 0.95, y1: 1.62 }, // 门窗之间
        { z0: 0.5, z1: 0.92, y0: 0.15, y1: 0.55 },
      ],
      s: [
        { x0: -7.5, x1: -4.5, y0: 1.78, y1: 2.3 },
        { x0: -5.3, x1: -4.5, y0: 0.6, y1: 1.85 },
        { x0: -7.4, x1: -6.5, y0: 0.25, y1: 1.1 },
      ],
      n: [
        { x0: -7.5, x1: -4.5, y0: 1.85, y1: 2.3 },
        { x0: -5.3, x1: -4.5, y0: 0.4, y1: 1.6 },
      ],
    },
    sieve: { z: 2.55, y: 1.45 }, // 墙上挂的圆筛子（窗户南边）
    chili: { z: -1.4, y: 1.95 }, // 门北边挂的一串红辣椒
    broom: { z: 1.45 }, // 窗下靠墙的扫帚
    jar: { z: 1.92 }, // 窗下一个小黑釉坛子
    crock: { z: 2.32 }, // 一口盖着布的大瓦缸
    woodpile: { z0: 2.6, z1: 3.0, depth: 0.45, height: 0.75 }, // 东南角码起来的劈柴，斜靠一架木梯子
    cornBasket: { x: -4.2, z: -1.58 }, // 门北边一筐玉米棒子
    stalks: { x: -4.1, z: -1.98 }, // 东北角一堆玉米秸
  },
  // 第 16 轮：内墙是抹的洋灰（上浅下深，墙根 1 m 一圈深灰墙裙），掉了几块露出砖（wall：n/s/w/e；a0..a1 沿墙的世界坐标，n/s 是 x、w/e 是 z）
  inside: {
    dado: 1.0,
    peel: [
      { wall: 'n', a0: -6.0, a1: -5.55, y0: 1.5, y1: 2.0 },
      { wall: 'w', a0: 0.3, a1: 1.15, y0: 1.2, y1: 1.9 },
      { wall: 'w', a0: 1.55, a1: 2.15, y0: 1.05, y1: 1.4 },
      { wall: 's', a0: -6.4, a1: -5.7, y0: 1.4, y1: 2.0 },
      { wall: 'e', a0: 0.0, a1: 0.6, y0: 1.55, y1: 2.0 },
      { wall: 'e', a0: 2.15, a1: 2.6, y0: 1.05, y1: 1.5 },
    ],
  },
  // 第 15 轮：厨房里照用户照片添的东西（世界坐标）
  shelf: { x1: -4.76, z0: 0.95, z1: 1.95, depth: 0.4, height: 0.78 }, // 窗下的木架子（两层）
  crock: { x: -5.25, z: -1.5 }, // 东北角一口盖着布的咸菜缸（离门远一点，门扇开着不碰）
  coal: { x: -5.7, z: -1.6 }, // 灶台东边北墙根一摞蜂窝煤
  cornBasket: { x: -5.6, z: 0.72 }, // 一筐玉米棒子
  flourSack: { x: -5.0, z: 0.65 }, // 一袋面粉
  fuel: {x:-6.84,z:2.38},
  sieve: {x:-5.56,y:1.33},
  skimmer: {x:-5.12,y:1.17},
  peppers: {z:1.07,y:1.75},
  stool: { x: -5.42, z: -0.95 }, // 灶前烧火坐的小板凳（第 16 轮：正对灶膛口，小女孩坐着烧火）
};

/** 厨房与西北屋之间的空当（露天，约 2 m 宽） */
export const KITCHEN_GAP = { x0: -7.5, x1: -4.5, z0: -4, z1: -2 };

/** 院墙（夯土） */
export const EARTH_WALLS = [
  // 西侧：厨房与北屋之间空当的西端，封住院子
  { id: 'west-north', rect: { x0: -7.5, x1: -7.1, z0: -4, z1: -2 }, height: 2.2 },
  // 西侧：厨房南边约 2 m 的土墙，尽头接大门
  { id: 'west', rect: { x0: -7.5, x1: -7.1, z0: 3, z1: 5.4 }, height: 2.2 },
  // 西侧：大门南边的一小段，接南墙
  { id: 'west-south', rect: { x0: -7.5, x1: -7.1, z0: 7.6, z1: 9 }, height: 2.2 },
  // 南墙（实际是南邻居家的房子，为方便做成土墙）
  { id: 'south', rect: { x0: -7.5, x1: 7.5, z0: 8.6, z1: 9 }, height: 2.2 },
  // 东墙：从东南角一直连到北屋东头
  { id: 'east', rect: { x0: 7.1, x1: 7.5, z0: -4, z1: 9 }, height: 2.2 },
];

/** 大门：院子西南角，朝西开的双开铁门 */
export const GATE = {
  name: '大门',
  x: -7.3, // 门扇所在平面（西墙中线）
  z0: 5.4,
  z1: 7.6, // 门洞宽 2.2 m
  height: 2.0,
  posts: [], // 没有红砖门垛，铁门直接装在土墙门洞里（已确认）
};

/** 影背墙（照壁）：进门迎面，墙面朝西贴瓷砖画 */
export const SCREEN_WALL = {
  name: '影背墙',
  rect: { x0: -3.45, x1: -3.15, z0: 5.2, z1: 7.8 }, // 厚 0.3 m、宽 2.6 m，距大门约 3.7 m
  height: 2.4,
  muralFace: 'west', // 瓷砖画朝向大门
};

/** 茅厕：东南角，紧贴东土墙，无顶，门朝西 */
export const TOILET = {
  name: '茅厕',
  rect: { x0: 5.1, x1: 7.1, z0: 5.6, z1: 8.6 }, // 东西约 2 m
  height: 1.3, // 半人多高
  wall: WALL.brick,
  door: { side: 'west', z: 6.3, width: 0.7 },
};

/** 树：trunk 为树干中心，height 为总高，crown 为树冠半径（俯视） */
export const TREES = [
  { id: 'wutong-west', name: '梧桐（西）', kind: 'wutong', x: -2.9, z: -1.4, height: 10, crown: 5, trunkRadius: 0.3 },
  { id: 'wutong-east', name: '梧桐（东）', kind: 'wutong', x: 4.3, z: -1.4, height: 10, crown: 5, trunkRadius: 0.3 },
  { id: 'pomegranate', name: '石榴', kind: 'pomegranate', x: 1.6, z: -1.7, height: 3.0, crown: 1.4, trunkRadius: 0.08 },
  { id: 'jujube', name: '枣树', kind: 'jujube', x: 4.0, z: 4.6, height: 5.8, crown: 3.0, trunkRadius: 0.17 }, // 比较大，主干弯
];

/** 压水井：石榴树下，出水嘴朝南（+Z） */
export const WELL = {
  name: '压水井',
  x: 1.6,
  z: -0.8,
  platform: { width: 1.0, depth: 0.9, height: 0.2 }, // 水泥/砖井台
  spoutDir: 'south',
  bucket: { x: 1.6, z: -0.6 }, // 铁桶放在井台上、出水嘴正下方
  wetRadius: 1.3,
};

/** 菜地：东土墙下、北屋到猪圈之间（第 18 轮：南头让给猪圈，原来一直接到茅厕 z = 5.2） */
export const GARDEN = {
  name: '菜地',
  rect: { x0: 5.0, x1: 7.1, z0: -3.4, z1: 3.05 },
  // 菜畦（南北向分畦），trellis = 竹竿架子
  beds: [
    { crop: '丝瓜', z0: -3.4, z1: 0.8, trellis: true },
    { crop: '豆角', z0: 1.0, z1: 3.05, trellis: true },
  ],
};

/**
 * 猪圈（第 18 轮，用户要求）：菜地和茅厕之间，东靠东土墙、南接茅厕北墙；西、北两面矮砖墙，西墙上一扇小木栅门；
 * 东半边一个石棉瓦顶的矮棚子，西墙根一个石头食槽；里面养着两头黑猪。
 */
export const PIGPEN = {
  rect: { x0: 5.1, x1: 7.1, z0: 3.3, z1: 5.6 },
  wall: 0.24,
  wallH: 1.0,
  gate: { z: 4.15, width: 0.7 }, // 西墙上的小栅门（z 为中心）
  shed: { x0: 6.05, low: 1.45, high: 1.75 }, // 棚子从 x0 到东墙；檐口（西）高、靠墙（东）高
  trough: { x: 5.5, z0: 4.7, z1: 5.35 }, // 石食槽：顺着西墙内侧
  pigs: [
    { x: 6.22, z: 5.02, rot: -90, pose: 'eat' }, // 头冲着食槽（西）吃食
    { x: 6.45, z: 3.98, rot: -80, pose: 'lie' }, // 在棚子底下趴着，头也冲西
  ],
};

/**
 * 鸡（第 18 轮，用户要求）：一只五彩大公鸡站在东墙头上；十只小鸡散在院子里，各自在 home 点附近溜达、啄食
 */
export const CHICKENS = {
  rooster: { x: 7.3, z: 1.2, rot: -90, y: 2.2 }, // 东土墙顶（墙高 2.2 m），rot -90 = 面朝西看着院子
  chicks: [
    { x: 0.9, z: 0.9 }, { x: 1.25, z: 1.15 }, { x: 0.55, z: 1.25 }, // 母亲洗衣盆旁边
    { x: 2.4, z: 0.35 }, { x: 2.75, z: 0.6 }, // 井台东边
    { x: -2.3, z: 1.4 }, { x: -2.6, z: 1.8 }, // 西梧桐南边
    { x: 1.9, z: 4.6 }, // 秋千西边
    { x: -4.6, z: 4.3 }, { x: -4.2, z: 4.0 }, // 进大门往北
  ],
};

/** 大水缸：西北屋门口、西边那棵梧桐树下（门东侧，不挡进门的路） */
export const WATER_VAT = { x: -2.05, z: -2.35, height: 0.86, rimRadius: 0.36, bellyRadius: 0.43, baseRadius: 0.27 };

/** 影背墙和茅厕之间的空地 */
export const BACK_YARD = {
  // 洋姜（菊芋）：一片 2 米来高的洋姜，初秋开小黄花
  jerusalemArtichoke: { x0: -2.7, x1: 2.4, z0: 6.3, z1: 8.45 },
  // 凌乱放着的老青石板：1.8 m × 0.6 m × 0.12 m；rot 为绕竖轴转角（度，0 = 长边东西向）；y 为板底高度（叠放的那块垫高）
  slabs: [
    { x: -1.9, z: 5.25, rot: 8, y: 0 },
    { x: 0.35, z: 5.45, rot: -6, y: 0 },
    { x: 0.55, z: 5.6, rot: 17, y: 0.12 },
    { x: 3.45, z: 7.55, rot: 78, y: 0 },
  ],
  slabSize: { l: 1.8, w: 0.6, t: 0.12 },
};

/** 第 17 轮：院子里添的几样东西（用户要求） */
export const YARD_ITEMS = {
  // 指甲桃（凤仙花）：第 19 轮按用户的照片替换原来东梧桐下的那盆水仙；种在地上的一丛，
  // 东北屋门口台阶的东边、东北屋窗户底下往西一点（台阶东头 x = 4.8，窗户 x 5.2…6.4，屋墙 z = -4）
  impatiens: { x: 5.28, z: -3.7, r: 0.32 },
  // 时风三马车：停在当院（第 18 轮，原先停南墙边把茅厕挡住了）；x/z 为车身中心
  tricycle: { x: -0.8, z: 2.9, rot: 90 }, // 第 18 轮挪到当院：车头朝东、车尾朝西（rot 把车头局部 +z 转到朝东）
  // 二八自行车：支着车梯子停在厨房南墙根，车头朝东
  bicycle: { x: -5.85, z: 3.34, rot: 90 },
};

/** 枣树弯出来的那根枝干上绑的秋千：枝干从主干约 1.75 m 处朝 dir 方向伸出；秋千挂在离主干 hang 米处 */
export const SWING = { dir: [-0.8, -0.6], branchFrom: 1.75, branchLength: 2.2, hang: 1.35, seatHeight: 0.45, ropeGap: 0.46 };

/**
 * 人和狗：西边梧桐树下（树干在 (-2.9, -1.4)），面朝南。
 * 父亲：按正面照做的 3D 人物，身高约 1.72 m；x/z 为两脚中间，rot 为朝向（度，0 = 朝南，负数 = 往西偏，朝着狗）。
 * 大黄（中华田园犬）：坐在父亲右手边、面朝东（朝着他的腿）；x/z 为狗的身体位置，rot 为朝向（度，0 = 朝南，90 = 朝东），scale 为体型。
 */
export const CHARACTERS = {
  // 第 16 轮：整体往东挪 1.5 m（原 x -2.55 / -3.05），离厨房门远一点，不挡进厨房的路
  father: { x: -1.05, z: -0.3, rot: -18, height: 1.72 },
  dog: { x: -1.55, z: -0.25, rot: 100, scale: 1.1 },
  // 第 16 轮：灶前坐在小板凳上烧火的小女孩（10 岁左右，马尾辫、碎花裙子）；rot -90 = 面朝西（灶膛口），x/z 与 KITCHEN.stool 一致
  girl: { x: -5.42, z: -0.95, rot: -90, height: 1.38 },
  // 第 17 轮：母亲（40 岁左右、齐耳短发）坐在小板凳上洗衣服，在父亲和压水井中间；rot 0 = 面朝南，大盆在她面前
  mother: { x: 0.3, z: -0.45, rot: 10, height: 1.58 },
  // 第 17 轮：枣树下荡秋千的两个男孩：6 岁的坐在秋千上，8 岁的站在后面轻轻推（位置跟着秋千算，behind 为站在座板后面多远）
  boys: { rider: { height: 1.16 }, pusher: { height: 1.28, behind: 0.78 } },
};

/** 默认视角 */
export const VIEWS = {
  eyeHeight: 1.2, // 七八岁小孩视线高度
  walkStart: { x: -6.7, z: 6.5, look: [1, 0] }, // 站在大门口；look 为水平朝向 [dx, dz]，[1,0] = 面朝东（影背墙）
  orbitStart: { position: [17, 15, 21], target: [0, 1.5, 0] }, // 东南方斜上方
};

// 第二步白模。仅供检查体量的近似值与机位，不改变原平面坐标。
export const MODEL = {
  baseDepth: .42,
  slab: ROOF_THICKNESS,
  gateLeaf: { thickness:.08, angle:Math.atan2(.8,.6) },
  shedThickness:.08,
  seat:{ depth:.24, thickness:.06, rope:.018 },
  sun: [-10,18,9],
  cameras: {
    orbit:VIEWS.orbitStart,
    top:{position:[0,32,.001],target:[0,0,0]},
    north:{position:[6,18,7],target:[0,1.4,-6]},
    kitchen:{position:[6,19,4],target:[-6,1,.5]},
  },
}

// 建筑构件局部尺寸和近景机位，米。门窗以洞口底边中点为原点，+Z 朝室外。
export {default as gardenViews} from '../stage2/views.json' with {type:'json'}
import roomViews from "../stage3/views.json" with {type:"json"}
import animalViews from '../stage4/views.json' with {type:'json'}
import familyViews from '../stage5/views.json' with {type:'json'}
import neckViews from '../stage5/nape.json' with {type:'json'}
export {roomViews,animalViews,familyViews,neckViews}
import studies from '../stage2/views.json' with {type:'json'}
export const DETAIL = {
  brick:[.25,.075], floorPitch:.125, sill:.12, lintel:.12, frame:.045, doorAngle:1.31,
  paperWidth:.173, bannerHeight:.19, glassDepth:.016,
  scrolls:[
    ['春回大地千山秀','日暖神州万物荣','万象更新'],
    ['天增岁月人增寿','春满乾坤福满门','四季平安']
  ],
  altar:{tray:.33, post:.065, ledge:.065, tile:.035, incense:.18},
  kitchen:{overhang:.13, step:.38, basketR:.23, ladder:2.45, ladderW:.42, ladderZ:2.79, cornR:.24, pot:.27,
    roofBricks:[[-6.8,.35],[-6.56,.39],[-5.1,2.28],[-5.85,-1.62]]},
  stove:{lip:.075,wokR:.43,wokDepth:.24, throat:.42,ash:.22,stick:.65},
  tile:{cols:11,rows:8,side:.2,center:1.24,cap:.09,base:.28},
  gate:{plate:1.14,bars:7,ring:.076,bar:.026},
  pen:{slats:6,cap:.054,troughWidth:.3,ridges:15,post:.1},
  // 近景视图的取景范围与镜头方向。仅影响观察，不移动场景。
  views:{
    ...Object.fromEntries(Object.entries({...familyViews,...neckViews}).map(([name,shot])=>[name,{...shot,inside:true,people:true,closeUp:true}])),
    ...Object.fromEntries(Object.entries(animalViews).map(([name,shot])=>[name,{...shot,inside:true,people:true,closeUp:true}])),
    ...Object.fromEntries(Object.entries(roomViews).map(([name,shot])=>[name,{...shot,inside:true,people:true,closeUp:true}])),
    ...Object.fromEntries(Object.entries(studies).map(([name,shot])=>[name,{...shot,people:true,closeUp:true,skyward:true}])),
    tricycle:{people:true,position:[0.84,1.89,6.04],target:[-.68,.83,2.9],fov:52},
    flywheel:{people:true,position:[-.52,1.44,.29],target:[-.96,.835,2.9],fov:69},
    bicycle:{people:true,position:[-5.41,1.04,5.01],target:[-5.84,.576,3.34],fov:50},
    threshold:{people:true,position:[-2.065,1.67,-2.145],target:[-3.89,1.53,-4.08],fov:66},
    kitchenWall:{people:true,position:[-2.04,1.26,1.15],target:[-4.53,1,-.086],fov:54},
    courtyard:{people:true,position:[3.18,1.44,1.965],target:[-1.22,1.12,-.24],fov:51},
    family:{people:true,position:[-.62,1.32,1.99],target:[-.48,.79,-.12],fov:61},
    companions:{people:true,inside:true,position:[-1.68,1.13,1.62],target:[-1.26,.887,-.26],fov:58},
    dog:{people:true,inside:true,position:[-.76,.96,.56],target:[-1.49,.61,-.26],fov:44},
    father:{people:true,inside:true,position:[-1.71,1.413,.20],target:[-1.172,1.473,-.19],fov:44},
    mother:{people:true,inside:true,position:[.013,.68,.738],target:[.382,.70,.105],fov:47},
    hands:{people:true,inside:true,position:[.22,.72,.732],target:[.41,.328,.2],fov:40},
    petting:{people:true,inside:true,position:[-2.105,1.335,.881],target:[-1.235,1.14,-.223],fov:51},
    washing:{people:true,position:[.03,1.32,2.08],target:[.34,.5,-.013],fov:46},
    girl:{people:true,inside:true,position:[-5.43,.822,.242],target:[-5.679,.591,-.924],fov:59},
    ropes:{people:true,position:[1.806,1.063,3.91],target:[3.03,.987,3.60],fov:40},
    boys:{people:true,position:[.804,1.17,4.13],target:[3.1,.771,3.64],fov:48},
    pigs:{people:true,position:[5.36,1.52,4.51],target:[6.024,.349,4.485],fov:66},
    rooster:{people:true,position:[6.37,2.58,2.16],target:[7.3,2.51,1.29],fov:40},
    chicks:{people:true,position:[.1,.29,1.92],target:[.908,.094,1.091],fov:49},
    firebox:{inside:true,position:[-5.01,.83,.33],target:[-6.25,.458,-.599],fov:54},
    pantry:{inside:true,position:[-7.14,1.4,.64],target:[-4.94,.64,1.21],fov:65},
    coal:{inside:true,position:[-5.79,1.19,.32],target:[-5.52,.80,-1.68],fov:67},
    fuel:{inside:true,position:[-5.48,1.23,1.09],target:[-6.82,.56,2.23],fov:53},
    granary:{inside:true,position:[5.62,2.06,-5.86],target:[2.86,1.04,-6.98],fov:65},
    grain:{inside:true,position:[3.59,2.25,-6.61],target:[2.11,1.21,-6.61],fov:57},
    jars:{inside:true,position:[4.82,2.14,-5.16],target:[4.96,1.04,-8.24],fov:59},
    bed:{inside:true,position:[3.29,1.93,-7.31],target:[5.62,1.19,-5.12],fov:59},
    gecko:{inside:true,position:[6.35,2.14,-6.56],target:[7.26,2.15,-6.56],fov:44},
    cobweb:{inside:true,position:[3.15,2.66,-7.25],target:[1.8,3.08,-8.51],fov:44},
    desk:{inside:true,position:[-3.93,1.7,-6.15],target:[-3.96,1.23,-8.25],fov:55},
    television:{inside:true,position:[-3.8,1.62,-7.15],target:[-3.86,1.49,-7.95],fov:44},
    net:{inside:true,position:[-2.35,1.94,-5.54],target:[-6.25,1.59,-6.65],fov:60},
    sewing:{inside:true,position:[-4.26,1.94,-6.05],target:[-1.84,1.39,-6.12],fov:67},
    table:{inside:true,position:[-3.75,2.08,-7.18],target:[-3.72,1.3,-4.36],fov:66},
    posters:{inside:true,position:[.59,1.97,-6.29],target:[-1.36,1.77,-6.72],fov:76},
    candles:{inside:true,position:[-.16,2,-6.67],target:[.06,1.44,-4.38],fov:65},
    cabinets:{inside:true,position:[-1.16,1.78,-6.19],target:[.94,1.42,-5.86],fov:65},
    well:{sun:[7,12,12],position:[-1.75,3.08,3.8],target:[1.62,.76,-.83],width:2.72,height:1.98,only:['ground','pump','pomegranate','north']},
    fruit:{position:[2.36,1.81,3.9],target:[1.6,1.56,-1.65],width:3.91,height:3.46,only:['pomegranate','pump','ground','north']},
    swing:{position:[-.7,3.17,9.4],target:[3.24,1.47,4.06],width:4.8,height:3.28,only:['jujube','ground','beds','wall-east','pigpen','north']},
    garden:{position:[-3,3.44,3.62],target:[6.02,.96,-.22],width:7.8,height:3.66,only:['ground','beds','wall-east','flowers','north','pigpen']},
    vines:{people:true,position:[4.39,1.19,.61],target:[5.55,1.27,-.29],fov:51},
    flowers:{position:[4.4,.74,-1.6],target:[5.28,.33,-3.7],width:1.29,height:.91,only:['flowers','ground','north']},
    ginger:{position:[1.4,2.92,1.61],target:[-.03,.92,6.87],width:6.51,height:3.27,only:['ground','ginger','stones','wall-south','screen','toilet']},
    vat:{sun:[10,9,8],position:[1.3,2.4,.15],target:[-2.05,.48,-2.35],width:2,height:1.44,only:['ground','north','vat','wutong-west']},
    trees:{position:[6,7,23],target:[.4,4.9,-1.4],width:19.2,height:11.7,only:['ground','wutong-west','wutong-east','pomegranate','pump','vat','north']},
    dates:{position:[-.5,4.4,10.7],target:[4,2.94,4.6],width:7.3,height:6.47,only:['jujube']},
    orbit:{position:[-6.8,13.7,23.8],target:[0,2.56,0],fov:44},
    walk:{fov:68},
    afterglow:{people:true,skyward:true,position:[1.15,3.4,1.44],target:[-6.5,4.68,3.46],fov:55},
    homecoming:{people:true,position:[1.72,1.69,2.17],target:[-.19,1.24,-3.75],fov:64},
    moonrise:{people:true,skyward:true,position:[-2.64,2.08,4.84],target:[2.96,4.12,9.31],fov:61},
    sky:{position:[1.1,1.85,3.12],target:[-5.7,3.78,.92],fov:67},
    north:{position:[3.6,5,12],target:[0,1.7,-6.5],only:['north']},
    kitchen:{sun:[8,14,11],position:[9,4,4],target:[-6,1,.5],only:['kitchen']},
    shrine:{position:[2,1.85,1],target:[1.5,1.04,-3.78],only:['north'],width:2.32,height:1.9},
    door:{position:[-.9,2.08,2],target:[-3.75,1.63,-4],only:['north'],width:5.95,height:3.48},
    hearth:{sun:[8,14,11],position:[-4.54,1.76,.32],target:[-6.49,.66,-.72],only:['kitchen'],width:2.92,height:2.23},
    mural:{position:[-6.8,1.56,6.78],target:[-3.3,1.2,6.5],only:['screen']},
    entrance:{position:[-.8,2.2,5.7],target:[-7.3,1,6.5],only:['gate','wall-west','wall-west-south'],width:5.8,height:3.36},
    corner:{position:[-2,6,3],target:[6,1,6],only:['pigpen','toilet','wall-east','wall-south'],width:6.9,height:4.2}
  }
}

// 第四步，枝干分叉高度、结果量、种植和井台细部。世界坐标仍取上方平面数据。
export const PLANTING = {
  wutong: { fork:3.5, limbs:18, leaf:.41, capsules:32 },
  pomegranate: { fork:.09, limbs:3, leaf:.105, count:28, open:4, radius:.072 },
  jujube: { fork:2.05, limbs:14, leaf:.117, count:260, radius:.023 },
  trellis:{pitch:.5,height:1.96,halfWidth:.67,loofah:[.30,.45]},
  impatiens:{count:6, height:[.51,.68]},
  ginger:{clumps:4, stems:10, height:[1.65,2.12]},
  pump:{setback:.08, lever:1, angle:-.44, outlet:.59, flange:.137, bucketHeight:.32, rim:.15},
}

// 第五步。时段的方位角从正南向东为正，单位为度。
export const DAYLIGHT = [
  { id:'dawn',label:'清晨',clock:'06:40',bearing:69,altitude:7,lightAngle:29,sun:0xffbc91,power:3.26,sky:0xd2e1ff,ground:0xffc59c,fill:1.04,mist:0xf0c7b7,range:52,smoke:.86,zenith:0x708fc1,cloud:0xffbba1 },
  { id:'noon',label:'正午',clock:'12:00',bearing:0,altitude:48,lightAngle:48,sun:0xfff4d9,power:3.8,sky:0xd1e8ff,ground:0xffddb0,fill:1.16,mist:0xbdd8ea,range:116,smoke:.26,zenith:0x4076bc,cloud:0xf7fcff },
  { id:'dusk',label:'傍晚',clock:'17:00',bearing:-68,altitude:11,lightAngle:34,sun:0xffbf76,power:4.48,sky:0xb8d9ff,ground:0xffc595,fill:1.04,mist:0xeab68e,range:72,smoke:1,zenith:0x506da1,cloud:0xffb27c },
  { id:'night',label:'夜晚',clock:'21:00',bearing:45,altitude:29,lightAngle:33,sun:0x9dbfff,power:.86,sky:0x9abbff,ground:0x737ba5,fill:.66,mist:0x415984,range:84,smoke:.045,zenith:0x0d193a,cloud:0x576897 }
]
export const LIGHTS = [
  {room:'west',bulb:[-4.5,2.68,-6.5],spill:[-3.75,1.52,-3.68],power:16},
  {room:'east',bulb:[4.5,2.68,-6.5],spill:[3.75,1.52,-3.68],power:14},
  {room:'kitchen',bulb:[-6,1.86,.5],spill:[-4.21,1.18,-.8],power:6}
]

export const WALK = {speed:1.5,run:3,radius:.17,limit:25,fov:68,wide:105,reach:2.6,tolerance:90}
