/** 特写4：栅前铁炮列阵 —— 火绳火星 + 兵卒呼吸式微动 */
export default function SceneTeppo() {
  const teppoPositions = [150,280,410,540,670,800,930,1060,1190,1320,1450]
  const yariPositions = [200,380,560,740,920,1100,1280]
  return (
    <g className="scene" style={{ opacity: 1 }}>
      <rect width="1600" height="1000" fill="var(--paper)" opacity=".88" />
      {/* 三重防马栅 */}
      <g filter="url(#inkBleedSoft)">
        <line x1="100" y1="700" x2="1500" y2="700" stroke="var(--ink-deep)" strokeWidth="3" className="palisade-line" />
        <line x1="100" y1="720" x2="1500" y2="720" stroke="var(--ink-deep)" strokeWidth="3" className="palisade-line" />
        <line x1="100" y1="740" x2="1500" y2="740" stroke="var(--ink-deep)" strokeWidth="3" className="palisade-line" />
      </g>
      {/* 鉄砲足軽横列（呼吸式微动） */}
      <g style={{ color: 'var(--oda)' }} className="breathe">
        {teppoPositions.map((x, i) => (
          <use key={i} href="#u-teppo" x={x} y={560} width="60" height="80" />
        ))}
      </g>
      {/* 火绳铳口火星（待发闪烁） */}
      {teppoPositions.map((x, i) => (
        <circle key={i} cx={x + 58} cy={600} r="3" fill="var(--vermilion-bright)" className="flicker" filter="url(#fireGlow)" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
      {/* 槍足軽二线 */}
      <g style={{ color: 'var(--oda)' }} opacity=".85">
        {yariPositions.map((x, i) => (
          <use key={i} href="#u-yari" x={x} y={760} width="50" height="68" />
        ))}
      </g>
      <text x="580" y="180" fontSize="34" fill="var(--ink-deep)" fontFamily="var(--serif)" fontWeight="bold" letterSpacing="8">柵前 · 鉄砲三段</text>
      <text x="580" y="230" fontSize="17" fill="var(--vermilion-dark)" fontFamily="var(--serif)" letterSpacing="3">約三千挺 · 集中運用</text>
      <text x="620" y="900" fontSize="14" fill="var(--text-mute)" fontFamily="var(--serif)" letterSpacing="2">「三段撃ち」通説（甫庵信長記）vs 信長公記は組織運用のみ記す</text>
    </g>
  )
}
