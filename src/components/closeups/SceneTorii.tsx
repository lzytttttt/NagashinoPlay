/** 特写2：鸟居磔刑 —— 夕天色相微移 + 火光摇曳 + 十字架描绘 */
export default function SceneTorii() {
  return (
    <g className="scene" style={{ opacity: 1 }}>
      <rect width="1600" height="1000" fill="url(#duskRad)" opacity=".92" className="dusk-shift" />
      <g filter="url(#inkBleed)">
        <rect x="700" y="250" width="200" height="500" fill="none" stroke="var(--ink-deep)" strokeWidth="6" opacity=".6" />
        <line x1="800" y1="250" x2="800" y2="750" stroke="var(--ink-deep)" strokeWidth="6" />
        <line x1="700" y1="400" x2="900" y2="400" stroke="var(--ink-deep)" strokeWidth="5" />
        <ellipse cx="800" cy="320" rx="22" ry="26" fill="var(--ink-deep)" opacity=".85" />
        <path d="M780 360 L820 360 L825 470 L775 470 Z" fill="var(--ink-deep)" opacity=".8" />
      </g>
      {/* 远城廓墨韵飘动 */}
      <path d="M850 280 Q950 250 1050 200 Q1150 180 1250 160" fill="none" stroke="var(--ink-mid)" strokeWidth="2" opacity=".5" filter="url(#inkBleedSoft)" />
      {/* 火光摇曳 */}
      <circle cx="820" cy="380" r="25" fill="url(#fireRad)" className="flicker" filter="url(#fireGlow)" />
      <text x="780" y="820" fontSize="26" fill="#f4ecd8" fontFamily="var(--serif)" fontWeight="bold" letterSpacing="6" filter="url(#glow)">援軍、間もなく到着す</text>
      <text x="820" y="870" fontSize="15" fill="#f4ecd8" fontFamily="var(--serif)" letterSpacing="3" opacity=".8">鳥居強右衛門 · 磔刑前高呼</text>
    </g>
  )
}
