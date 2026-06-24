import { TERRAIN, LANDMARKS } from '../../data/formations'

interface Props {
  idx: number          // 当前节点
}


/** 地形层：远山/连吾川/防马栅/城/砦/医王寺山/弹正山 + 节点状态控制显隐 */
export default function Terrain({ idx }: Props) {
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
        {/* 山間の流雲 */}
        <ellipse cx="300" cy="320" rx="90" ry="18" fill="var(--ink-mist)" opacity=".2" className="cloud-drift" style={{ animationDelay: '0s' }} />
        <ellipse cx="700" cy="350" rx="110" ry="20" fill="var(--ink-mist)" opacity=".15" className="cloud-drift-slow" style={{ animationDelay: '4s' }} />
        <ellipse cx="1050" cy="310" rx="80" ry="16" fill="var(--ink-mist)" opacity=".25" className="cloud-drift" style={{ animationDelay: '8s' }} />
        <ellipse cx="1350" cy="340" rx="100" ry="19" fill="var(--ink-mist)" opacity=".18" className="cloud-drift-slow" style={{ animationDelay: '12s' }} />
      </g>

      {/* 连吾川 */}
      <g>
        <path d={TERRAIN.river} fill="none" stroke="url(#riverGrad)" strokeWidth="14" filter="url(#inkBleed)" opacity=".7" />
        <path d={TERRAIN.river} fill="none" stroke="var(--river)" strokeWidth="3" opacity=".5" />
        <path d={TERRAIN.river} fill="none" stroke="var(--river)" strokeWidth="6" opacity=".4" className="river-flow" />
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
      <g style={{ cursor: 'pointer' }}>
        <title>長篠城 — 奥平信昌 約500兵 擮守</title>
        <use href="#castle" x={LANDMARKS.nagashinoCastle.x - 40} y={LANDMARKS.nagashinoCastle.y - 40} width="80" height="80" />
        <rect x={LANDMARKS.nagashinoCastle.x - 45} y={LANDMARKS.nagashinoCastle.y - 45} width="90" height="90" fill="transparent"
          className="landmark-highlight" stroke="var(--gold)" strokeWidth="0" rx="4" />
        <text x={LANDMARKS.nagashinoCastle.x - 50} y={LANDMARKS.nagashinoCastle.y + 55} fontSize="13" fill="var(--ink-deep)" fontFamily="var(--serif)" fontWeight="bold" letterSpacing="2">長篠城</text>
        {showSiege && (
          <ellipse cx={LANDMARKS.nagashinoCastle.x} cy={LANDMARKS.nagashinoCastle.y} rx="120" ry="70"
            fill="none" stroke="var(--takeda)" strokeWidth="2" strokeDasharray="6 5" opacity=".7"
            filter="url(#inkBleedSoft)"
            style={{ transition: 'rx 1.5s ease, ry 1.5s ease' }} />
        )}
      </g>

      {/* 鸢巢山砦 + 遭袭标记 */}
      <g style={{ cursor: 'pointer' }}>
        <title>鳶ヶ巣山砦 — 酒井忠次別働隊 奇襲目標</title>
        <use href="#fort" x={LANDMARKS.tonbiFort.x - 25} y={LANDMARKS.tonbiFort.y - 25} width="50" height="50" />
        <rect x={LANDMARKS.tonbiFort.x - 30} y={LANDMARKS.tonbiFort.y - 30} width="60" height="60" fill="transparent"
          className="landmark-highlight" stroke="var(--vermilion)" strokeWidth="0" rx="4" />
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
      <g filter="url(#inkBleedSoft)" style={{ cursor: 'pointer' }}>
        <title>医王寺山 — 武田勝頼 本陣</title>
        <path d="M1180 420 Q1250 380 1320 420 L1300 480 L1200 480 Z" fill="var(--ink-light)" opacity=".4" />
        <text x="1200" y="510" fontSize="12" fill="var(--ink-mid)" fontFamily="var(--serif)" letterSpacing="1">医王寺山</text>
      </g>
      {/* 弹正山（信长本阵山） */}
      <g filter="url(#inkBleedSoft)" style={{ cursor: 'pointer' }}>
        <title>弾正山 — 織田信長 本陣</title>
        <path d="M320 420 Q380 380 440 420 L420 480 L340 480 Z" fill="var(--ink-light)" opacity=".4" />
        <text x="330" y="510" fontSize="12" fill="var(--ink-mid)" fontFamily="var(--serif)" letterSpacing="1">弾正山</text>
      </g>
      {/* 草の揺れ */}
      <g className="grass-group">
        <path d="M200 820 L203 808 L206 820" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '0s' }} />
        <path d="M350 750 L354 736 L358 750" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '0.5s' }} />
        <path d="M500 870 L503 858 L506 870" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '1s' }} />
        <path d="M620 690 L624 675 L628 690" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '1.5s' }} />
        <path d="M750 830 L753 818 L756 830" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '2s' }} />
        <path d="M850 760 L854 746 L858 760" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '2.5s' }} />
        <path d="M1000 850 L1003 840 L1006 850" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '3s' }} />
        <path d="M1100 710 L1104 695 L1108 710" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '3.5s' }} />
        <path d="M1250 800 L1253 788 L1256 800" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '0.8s' }} />
        <path d="M1400 650 L1404 637 L1408 650" fill="var(--ink-mist)" opacity=".3" className="grass-sway" style={{ animationDelay: '1.8s' }} />
      </g>
    </g>
  )
}
