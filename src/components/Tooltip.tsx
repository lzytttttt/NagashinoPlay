import { useState, useEffect, useCallback, useRef } from 'react'

interface TooltipData {
  x: number
  y: number
  name: string
  faction?: string
  detail?: string
  factionColor?: string
}

/** 全局地图 tooltip：鼠标跟随，部队/地标 hover 显示 */
export function useMapTooltip() {
  const [tip, setTip] = useState<TooltipData | null>(null)
  const elRef = useRef<HTMLDivElement>(null)

  const show = useCallback((data: TooltipData | null) => setTip(data), [])
  const hide = useCallback(() => setTip(null), [])
  const move = useCallback((e: React.MouseEvent) => {
    setTip(prev => prev ? { ...prev, x: e.clientX + 14, y: e.clientY - 10 } : null)
  }, [])

  const Tooltip = useCallback(() => {
    if (!tip) return null
    const factionLabel: Record<string, string> = {
      oda: '織田', tokugawa: '徳川', takeda: '武田',
    }
    return (
      <div
        ref={elRef}
        className="map-tooltip"
        style={{ left: tip.x, top: tip.y }}
      >
        <span className="tt-name">{tip.name}</span>
        {tip.faction && (
          <span className="tt-faction" style={{ background: tip.factionColor }}>
            {factionLabel[tip.faction] ?? tip.faction}
          </span>
        )}
        {tip.detail && <div className="tt-detail">{tip.detail}</div>}
      </div>
    )
  }, [tip])

  return { show, hide, move, Tooltip }
}
