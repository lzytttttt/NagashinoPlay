import { TERRAIN, LANDMARKS } from '../../data/formations'

interface Props {
  idx: number          // 当前节点
  t: number            // 节点内进度
}

/** 地形层：远山/连吾川/防马栅/城/砦/医王寺山/弹正山 + 节点状态控制显隐 */
export default function Terrain({ idx, t }: Props) {
  const showPalisade = idx >= 4 && idx <= 10
  const showSiege = idx >= 1 && idx <= 2
  const showFortX = idx >= 5

  return (
    <g className="terrain">
      {/* 远山墨韵（墨分五色空气透视） */}
      <g filter="url(#inkBleedSoft)">
        <path d={TERRAIN.mountains[0]} fill="var(--ink-mist)" opacity=".4" className="mountain" />
        <path d={TERRAIN.mountains[1]} fill="var(--ink-light)" opacity=".5" className="mountain" />
        <path d={TERRAIN.mountains[2]} fill="var(--ink-mist)" opacity=".45" className="mountain" />
        <path d={TERRAIN.mountains[3]} fill="var(--ink-light)" opacity=".4" className="mountain" />
      </g>

      {/* 连吾川 */}
      <g>
        <path d={TERRAIN.river} fill="none" stroke="url(#riverGrad)" strokeWidth="14" filter="url(#inkBleed)" opacity=".7" />
        <path d={TERRAIN.river} fill="none" stroke="var(--river)" strokeWidth="3" opacity=".5" />
        <text x="835" y="180" fontSize="13" fill="var(--ink-mid)" fontFamily="var(--serif)" letterSpacing="2">連吾川</text>
      </g>

      {/* 三重防马栅（描绘入场） */}
      <g className={`palisade${showPalisade ? ' palisade-shown' : ''}`}>
        <g filter="url(#inkBleedSoft)">
          {TERRAIN.palisadeLines.map((x, i) => (
            <line key={i} className="palisade-line" x1={x} y1="60" x2={x} y2="940" stroke="var(--ink-deep)" strokeWidth="2.5" />
          ))}
          {/* 栅桩横档 */}
          {[120,200,280,360,440,520,600,680,760,840].map(y => (
            <g key={y} stroke="var(--ink-mid)" strokeWidth="1.8">
              <line x1="735" y1={y} x2="745" y2={y} className="palisade-line"/>
              <line x1="775" y1={y} x2="785" y2={y} className="palisade-line"/>
            </g>
          ))}
        </g>
        <text x="700" y="50" fontSize="12" fill="var(--ink-mid)" fontFamily="var(--serif)" letterSpacing="1">防馬柵（三重）</text>
      </g>

      {/* 长篠城 + 包围圈 */}
      <g>
        <use href="#castle" x={LANDMARKS.nagashinoCastle.x - 40} y={LANDMARKS.nagashinoCastle.y - 40} width="80" height="80" />
        <text x={LANDMARKS.nagashinoCastle.x - 50} y={LANDMARKS.nagashinoCastle.y + 55} fontSize="13" fill="var(--ink-deep)" fontFamily="var(--serif)" fontWeight="bold" letterSpacing="2">長篠城</text>
        {showSiege && (
          <ellipse cx={LANDMARKS.nagashinoCastle.x} cy={LANDMARKS.nagashinoCastle.y} rx="120" ry="70"
            fill="none" stroke="var(--takeda)" strokeWidth="2" strokeDasharray="6 5" opacity=".7"
            filter="url(#inkBleedSoft)"
            style={{ transition: 'rx 1.5s ease, ry 1.5s ease' }} />
        )}
      </g>

      {/* 鸢巢山砦 + 遭袭标记 */}
      <g>
        <use href="#fort" x={LANDMARKS.tonbiFort.x - 25} y={LANDMARKS.tonbiFort.y - 25} width="50" height="50" />
        <text x={LANDMARKS.tonbiFort.x - 37} y={LANDMARKS.tonbiFort.y + 40} fontSize="12" fill="var(--ink-deep)" fontFamily="var(--serif)" letterSpacing="1">鳶ヶ巣山砦</text>
        {showFortX && (
          <g stroke="var(--vermilion)" strokeWidth="4" strokeLinecap="round" filter="url(#glow)"
            style={{ transition: 'opacity 1s ease' }}>
            <line x1={LANDMARKS.tonbiFort.x - 25} y1={LANDMARKS.tonbiFort.y - 25} x2={LANDMARKS.tonbiFort.x + 25} y2={LANDMARKS.tonbiFort.y + 25} />
            <line x1={LANDMARKS.tonbiFort.x + 25} y1={LANDMARKS.tonbiFort.y - 25} x2={LANDMARKS.tonbiFort.x - 25} y2={LANDMARKS.tonbiFort.y + 25} />
          </g>
        )}
      </g>

      {/* 医王寺山/才神丘陵（武田本阵山） */}
      <g filter="url(#inkBleedSoft)">
        <path d="M1180 420 Q1250 380 1320 420 L1300 480 L1200 480 Z" fill="var(--ink-light)" opacity=".4" />
        <text x="1200" y="510" fontSize="12" fill="var(--ink-mid)" fontFamily="var(--serif)" letterSpacing="1">医王寺山</text>
      </g>
      {/* 弹正山（信长本阵山） */}
      <g filter="url(#inkBleedSoft)">
        <path d="M320 420 Q380 380 440 420 L420 480 L340 480 Z" fill="var(--ink-light)" opacity=".4" />
        <text x="330" y="510" fontSize="12" fill="var(--ink-mid)" fontFamily="var(--serif)" letterSpacing="1">弾正山</text>
      </g>
    </g>
  )
}
