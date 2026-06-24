import type { Formation } from '../types'

/**
 * 布阵数据：每支部队在 12 个节点(0..11)中的状态。
 * 未列出的节点沿用最近的前一个有定义的状态。
 * 位置(x,y)对应地图 viewBox 0 0 1600 1000。
 * 节点间过渡由 useUnitMovement 在 states[idx]→states[idx+1] 间按 t 插值。
 */
export const FORMATIONS: Formation[] = [
  // ============ 联军（西岸 x<740） ============
  {
    id: 'tokugawa-right', faction: 'tokugawa', commander: '徳川家康', troops: 8000,
    units: [{ type:'yari',count:4 }, { type:'teppo',count:2 }],
    states: {
      0: { x:560, y:280, casualty:0, routed:false },   // 序章未到
      3: { x:560, y:280, casualty:0, routed:false },   // 出阵到位
      7: { x:560, y:280, casualty:0.05, routed:false },// 山县突击时承受冲击
      8: { x:560, y:280, casualty:0.1, routed:false },
      11:{ x:560, y:280, casualty:0.12, routed:false },
    },
  },
  {
    id: 'oda-center', faction: 'oda', commander: '織田中央', troops: 15000,
    units: [{ type:'teppo',count:7 }, { type:'yari',count:4 }, { type:'yumi',count:1 }],
    states: {
      0: { x:560, y:500, casualty:0, routed:false },
      3: { x:560, y:500, casualty:0, routed:false },
      7: { x:560, y:500, casualty:0.02, routed:false },
      11:{ x:560, y:500, casualty:0.05, routed:false },
    },
  },
  {
    id: 'oda-left', faction: 'oda', commander: '左翼', troops: 7000,
    units: [{ type:'yari',count:3 }, { type:'teppo',count:1 }],
    states: {
      0: { x:560, y:720, casualty:0, routed:false },
      3: { x:560, y:720, casualty:0, routed:false },
      11:{ x:560, y:720, casualty:0.04, routed:false },
    },
  },
  {
    id: 'oda-honjin', faction: 'oda', commander: '信長本陣', troops: 4000,
    units: [{ type:'hatamoto',count:1 }],
    states: {
      0: { x:380, y:470, casualty:0, routed:false },
      3: { x:380, y:470, casualty:0, routed:false },
      11:{ x:380, y:470, casualty:0, routed:false },
    },
  },
  {
    id: 'oda-reserve', faction: 'oda', commander: '御堂山予備', troops: 4000,
    units: [{ type:'yari',count:2 }],
    states: {
      0: { x:180, y:470, casualty:0, routed:false },
      3: { x:180, y:470, casualty:0, routed:false },
      11:{ x:180, y:470, casualty:0, routed:false },
    },
  },
  // 栅后铁炮横列（主力，固定位置）
  {
    id: 'oda-teppo-line', faction: 'oda', commander: '柵後鉄砲', troops: 3000,
    units: [{ type:'teppo',count:8 }],
    states: {
      4: { x:685, y:500, casualty:0, routed:false },
      7: { x:685, y:500, casualty:0.03, routed:false },
      11:{ x:685, y:500, casualty:0.08, routed:false },
    },
  },

  // ============ 武田（东岸 x>820） ============
  {
    id: 'takeda-honjin', faction: 'takeda', commander: '勝頼本陣', troops: 3000,
    units: [{ type:'hatamoto',count:1 }],
    states: {
      0: { x:1250, y:470, casualty:0, routed:false },
      6: { x:1250, y:470, casualty:0, routed:false },
      10:{ x:1280, y:470, casualty:0.3, routed:false }, // 开始东退
      11:{ x:1450, y:470, casualty:0.6, routed:false }, // 退向信浓
    },
  },
  // 山县赤备（前锋北）—— v2.0 核心：节点6→7 冲锋，节点7 中弹倒伏
  {
    id: 'takeda-front', faction: 'takeda', commander: '山県赤備', troops: 2000,
    units: [{ type:'kiba',count:4 }, { type:'yari',count:2 }],
    states: {
      0: { x:1080, y:280, casualty:0, routed:false },
      6: { x:1080, y:280, casualty:0, routed:false },   // 卯刻进兵出发点
      7: { x:780, y:290, casualty:0.6, routed:true },   // 冲到栅前 + 中弹倒伏
      8: { x:780, y:290, casualty:0.8, routed:true },
      11:{ x:780, y:290, casualty:0.9, routed:true },
    },
  },
  // 内藤/马场（中央）—— 节点8 推进，节点9 倒伏
  {
    id: 'takeda-mid', faction: 'takeda', commander: '内藤・馬場', troops: 2500,
    units: [{ type:'kiba',count:2 }, { type:'yari',count:2 }, { type:'yumi',count:1 }],
    states: {
      0: { x:1080, y:500, casualty:0, routed:false },
      6: { x:1080, y:500, casualty:0, routed:false },
      8: { x:820, y:510, casualty:0.4, routed:false },   // 推进到河岸
      9: { x:820, y:510, casualty:0.7, routed:true },    // 名将陨落倒伏
      11:{ x:820, y:510, casualty:0.85, routed:true },
    },
  },
  // 小幡/信丰（南）—— 节点8 推进，节点10 溃退
  {
    id: 'takeda-south', faction: 'takeda', commander: '小幡・信豊', troops: 2500,
    units: [{ type:'yari',count:3 }, { type:'kiba',count:1 }],
    states: {
      0: { x:1080, y:720, casualty:0, routed:false },
      6: { x:1080, y:720, casualty:0, routed:false },
      8: { x:900, y:730, casualty:0.3, routed:false },   // 推进
      10:{ x:1200, y:730, casualty:0.6, routed:true },   // 溃退东逃
      11:{ x:1400, y:730, casualty:0.75, routed:true },
    },
  },
]

/** 地形 path 数据常量 */
export const TERRAIN = {
  river: 'M820 0 Q810 250 800 500 Q790 750 780 1000',
  mountains: [
    'M0 120 Q200 80 400 110 Q600 70 820 100 Q1000 75 1200 105 Q1400 80 1600 115 L1600 0 L0 0 Z',
    'M0 160 Q250 120 500 150 Q750 110 1000 145 Q1250 115 1600 155 L1600 120 L0 120 Z',
    'M0 880 Q300 920 600 890 Q900 930 1200 895 Q1400 910 1600 885 L1600 1000 L0 1000 Z',
    'M0 920 Q350 950 700 925 Q1050 955 1400 930 L1600 940 L1600 1000 L0 1000 Z',
  ],
  palisadeLines: [740, 760, 780],  // 三重防马栅 x 坐标
}

/** 各节点关键地标状态 */
export const LANDMARKS = {
  nagashinoCastle: { x:950, y:90 },
  tonbiFort: { x:1445, y:175 },
  ioujiyama: { x:1250, y:450 },   // 武田本阵山
  danjyoyama: { x:380, y:450 },   // 信长本阵山
}
