/** 特写7：铁炮齐射 × 赤备冲锋（主镜头）
 *  火舌闪烁 + 硝烟翻涌 + 赤备骑兵冲锋 + 中弹倒地 */
export default function SceneVolley() {
  return (
    <g className="scene" style={{ opacity: 1 }}>
      <rect width="1600" height="1000" fill="var(--paper)" opacity=".9" />
      {/* 远景连吾川 */}
      <path d="M0 200 Q400 180 800 200 Q1200 220 1600 200" fill="none" stroke="var(--river)" strokeWidth="8" opacity=".4" filter="url(#inkBleed)" />
      {/* 前景三重防马栅 */}
      <g filter="url(#inkBleedSoft)">
        <line x1="0" y1="780" x2="1600" y2="780" stroke="var(--ink-deep)" strokeWidth="4" />
        <line x1="0" y1="800" x2="1600" y2="800" stroke="var(--ink-deep)" strokeWidth="4" />
        <line x1="0" y1="820" x2="1600" y2="820" stroke="var(--ink-deep)" strokeWidth="4" />
      </g>
      {/* 铁炮足轻齐射（4 挺） */}
      <g style={{ color: 'var(--oda)' }}>
        {[100, 230, 360, 490].map((x, i) => (
          <use key={i} href="#u-teppo" x={x} y={640} width="70" height="94" />
        ))}
      </g>
      {/* 火舌闪烁（铁炮口） */}
      <g filter="url(#fireGlow)">
        {[165, 295, 425, 555].map((x, i) => (
          <g key={i}>
            <line x1={x} y1={680} x2={x - 45} y2={600}
              stroke="var(--vermilion-bright)" strokeWidth="4" strokeLinecap="round"
              className="muzzle-flash" style={{ animationDelay: `${i * 0.1}s` }} />
            <circle cx={x - 25} cy={620} r="30" fill="url(#fireRad)" className="flicker" style={{ animationDelay: `${i * 0.1}s` }} />
          </g>
        ))}
      </g>
      {/* 硝烟翻涌 */}
      <g filter="url(#smoke)" opacity=".45">
        <ellipse cx="330" cy="560" rx="280" ry="80" fill="var(--ink-mist)" />
      </g>
      {/* 赤备骑兵冲锋（5 骑，从右→左，用 transform 模拟冲锋位移） */}
      <g style={{ color: 'var(--takeda)' }} filter="url(#glow)">
        {[900, 1020, 1140, 1260, 1380].map((x, i) => (
          <g key={i} style={{
            transform: `translateX(${-i * 5}px)`,
            transition: 'transform 0.3s linear',
          }}>
            <use href="#u-kiba" x={x} y={430 + (i % 2) * 20} width="90" height="120" />
          </g>
        ))}
      </g>
      {/* 冲锋尘烟 */}
      <g filter="url(#smoke)" opacity=".35">
        <ellipse cx="1200" cy="620" rx="350" ry="60" fill="var(--ink-light)" />
      </g>
      {/* 中弹倒地（栅前 2 骑倒伏） */}
      <g style={{ color: 'var(--takeda)' }} opacity=".3">
        <use href="#u-defeat" x="680" y="700" width="80" height="106" transform="rotate(-80 720 750)" />
        <use href="#u-defeat" x="750" y="710" width="80" height="106" transform="rotate(-70 790 760)" />
      </g>
      <text x="500" y="150" fontSize="36" fill="var(--ink-deep)" fontFamily="var(--serif)" fontWeight="bold" letterSpacing="10" filter="url(#glow)">斉射 × 赤備突撃</text>
      <text x="540" y="200" fontSize="18" fill="var(--vermilion-dark)" fontFamily="var(--serif)" letterSpacing="4">山県昌景 · 朱具足戦死柵前</text>
    </g>
  )
}
