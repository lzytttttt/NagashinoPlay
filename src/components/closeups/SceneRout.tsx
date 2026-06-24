/** 特写10：溃退 —— 敗走兵抖动 + 尘烟滚动 + 丢弃旗摇摆 */
const ROUT_POSITIONS = [
  { x: 200, y: 400 }, { x: 320, y: 450 }, { x: 450, y: 380 },
  { x: 580, y: 460 }, { x: 250, y: 600 }, { x: 400, y: 620 },
  { x: 550, y: 590 }, { x: 700, y: 640 },
]

export default function SceneRout() {
  return (
    <g className="scene" style={{ opacity: 1 }}>
      <rect width="1600" height="1000" fill="var(--paper)" opacity=".9" />
      {/* 敗走兵散点（jitter 抖动） */}
      <g style={{ color: 'var(--takeda)' }}>
        {ROUT_POSITIONS.map((p, i) => (
          <use key={i} href="#u-defeat" x={p.x} y={p.y} width="70" height="94"
            className="jitter" style={{ animationDelay: `${i * 0.05}s` }} />
        ))}
      </g>
      {/* 尘烟滚动 */}
      <g filter="url(#smoke)" opacity=".4">
        <ellipse cx="400" cy="500" rx="300" ry="120" fill="var(--ink-mist)" />
      </g>
      {/* 东逃方向虚线 */}
      <g stroke="var(--ink-mid)" strokeWidth="2" fill="none" opacity=".5">
        <path d="M900 500 Q1100 500 1500 480" strokeDasharray="4 8" />
        <path d="M900 600 Q1100 620 1500 640" strokeDasharray="4 8" />
      </g>
      <text x="520" y="180" fontSize="36" fill="var(--ink-deep)" fontFamily="var(--serif)" fontWeight="bold" letterSpacing="10">総崩 · 酉刻潰走</text>
      <text x="540" y="230" fontSize="17" fill="var(--vermilion-dark)" fontFamily="var(--serif)" letterSpacing="3">死傷逾万 · 勝頼僅三千逃信濃</text>
    </g>
  )
}
