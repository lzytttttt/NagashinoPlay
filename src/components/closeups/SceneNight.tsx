/** 特写5：鸢巢山夜袭 —— 火星飞溅 + 火把脉动 + 烟雾 */
export default function SceneNight() {
  return (
    <g className="scene" style={{ opacity: 1 }}>
      <rect width="1600" height="1000" fill="url(#nightRad)" />
      {/* 砦轮廓 */}
      <g opacity=".7" filter="url(#inkBleedSoft)">
        <use href="#fort" x="580" y="280" width="120" height="120" />
      </g>
      {/* 火光（脉动） */}
      <circle cx="500" cy="350" r="80" fill="url(#fireRad)" filter="url(#fireGlow)" className="flicker" />
      <circle cx="900" cy="400" r="60" fill="url(#fireRad)" filter="url(#fireGlow)" className="flicker" style={{ animationDelay: '.4s' }} />
      <circle cx="700" cy="500" r="100" fill="url(#fireRad)" filter="url(#fireGlow)" opacity=".8" className="flicker" style={{ animationDelay: '.8s' }} />
      {/* 烟雾 */}
      <g filter="url(#smoke)" opacity=".5">
        <ellipse cx="700" cy="380" rx="300" ry="120" fill="var(--ink-mid)" />
      </g>
      {/* 夜袭部队剪影 */}
      <g style={{ color: 'var(--tokugawa)' }} opacity=".85">
        <use href="#u-kiba" x="350" y="600" width="50" height="68" />
        <use href="#u-kiba" x="420" y="610" width="50" height="68" />
        <use href="#u-yari" x="300" y="650" width="40" height="54" />
        <use href="#u-teppo" x="380" y="660" width="40" height="54" />
      </g>
      <text x="540" y="180" fontSize="32" fill="#e85a3c" fontFamily="var(--serif)" fontWeight="bold" letterSpacing="8" filter="url(#glow)">鳶ヶ巣山夜襲</text>
      <text x="560" y="225" fontSize="16" fill="#f4ecd8" fontFamily="var(--serif)" letterSpacing="3" opacity=".85">酒井忠次別働隊 · 断武田退路</text>
    </g>
  )
}
