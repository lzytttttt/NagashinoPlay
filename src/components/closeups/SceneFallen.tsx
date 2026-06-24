/** 特写9：宿将凋零 —— 6 面旗本依次倒下 + 墨溅扩散 */
const FALLEN = [
  { x: 150, y: 350, name: '山県昌景', delay: 0 },
  { x: 350, y: 380, name: '内藤昌豊', delay: 0.3 },
  { x: 550, y: 360, name: '土屋昌次', delay: 0.6 },
  { x: 780, y: 370, name: '馬場信春', delay: 0.9 },
  { x: 1000, y: 350, name: '原昌胤', delay: 1.2 },
  { x: 1220, y: 380, name: '真田信綱', delay: 1.5 },
]

export default function SceneFallen() {
  return (
    <g className="scene" style={{ opacity: 1 }}>
      <rect width="1600" height="1000" fill="var(--paper)" opacity=".92" />
      {/* 6 面旗本依次倒下 */}
      <g style={{ color: 'var(--takeda)' }}>
        {FALLEN.map((f, i) => (
          <g key={i}>
            <use href="#u-hatamoto" x={f.x} y={f.y} width="80" height="106"
              className="flag-fall"
              style={{ animationDelay: `${f.delay}s`, transformOrigin: `${f.x + 40}px ${f.y + 106}px` }} />
            {/* 墨溅 */}
            <ellipse cx={f.x + 40} cy={f.y + 130} rx="42" ry="26" fill="var(--vermilion-dark)"
              filter="url(#inkBleed)" opacity=".7"
              className="ink-spread"
              style={{ animationDelay: `${f.delay + 0.5}s`, transformOrigin: `${f.x + 40}px ${f.y + 130}px` }} />
            <text x={f.x + 40} y={f.y + 200} fontSize="18" fill="var(--ink-deep)" fontFamily="var(--serif)" letterSpacing="3" textAnchor="middle">
              {f.name}
            </text>
          </g>
        ))}
      </g>
      <text x="640" y="180" fontSize="34" fill="var(--ink-deep)" fontFamily="var(--serif)" fontWeight="bold" letterSpacing="10">宿将凋零</text>
      <text x="660" y="230" fontSize="16" fill="var(--text-mute)" fontFamily="var(--serif)" letterSpacing="3">信玄を支えた老臣たち、一日で戦場に倒る</text>
    </g>
  )
}
