'use client'

import { memo, useMemo } from 'react'

interface CanvasGridProps {
  gridSize: number
  canvasWidth: number
  canvasHeight: number
  visible: boolean
}

export const CanvasGrid = memo(function CanvasGrid({
  gridSize,
  canvasWidth,
  canvasHeight,
  visible
}: CanvasGridProps) {
  const gridPattern = useMemo(() => {
    if (!visible) return null
    
    return (
      <defs>
        <pattern
          id="small-grid"
          width={gridSize}
          height={gridSize}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${gridSize} 0 L 0 0 0 ${gridSize}`}
            fill="none"
            stroke="rgba(0, 0, 0, 0.05)"
            strokeWidth="0.5"
          />
        </pattern>
        <pattern
          id="large-grid"
          width={gridSize * 10}
          height={gridSize * 10}
          patternUnits="userSpaceOnUse"
        >
          <rect
            width={gridSize * 10}
            height={gridSize * 10}
            fill="url(#small-grid)"
          />
          <path
            d={`M ${gridSize * 10} 0 L 0 0 0 ${gridSize * 10}`}
            fill="none"
            stroke="rgba(0, 0, 0, 0.1)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
    )
  }, [gridSize, visible])
  
  if (!visible) return null
  
  return (
    <g className="canvas-grid" style={{ pointerEvents: 'none' }}>
      {gridPattern}
      <rect
        x={0}
        y={0}
        width={canvasWidth}
        height={canvasHeight}
        fill="url(#large-grid)"
      />
    </g>
  )
})

interface CanvasRulerProps {
  orientation: 'horizontal' | 'vertical'
  size: number
  offset: number
  zoom: number
  visible: boolean
}

export const CanvasRuler = memo(function CanvasRuler({
  orientation,
  size,
  offset,
  zoom,
  visible
}: CanvasRulerProps) {
  const rulerSize = 20
  const tickInterval = 50
  const majorTickInterval = 100
  
  const ticks = useMemo(() => {
    if (!visible) return []
    
    const count = Math.ceil(size / (tickInterval * zoom)) + 1
    const startOffset = Math.floor(-offset / (tickInterval * zoom)) * tickInterval
    
    return Array.from({ length: count * 2 }, (_, i) => {
      const position = (startOffset + i * tickInterval) * zoom + offset
      const value = startOffset + i * tickInterval
      const isMajor = value % majorTickInterval === 0
      
      return { position, value, isMajor }
    }).filter(t => t.position >= 0 && t.position <= size)
  }, [size, offset, zoom, visible])
  
  if (!visible) return null
  
  const isHorizontal = orientation === 'horizontal'
  
  return (
    <div
      className="absolute bg-muted border-border"
      style={{
        [isHorizontal ? 'top' : 'left']: 0,
        [isHorizontal ? 'left' : 'top']: rulerSize,
        [isHorizontal ? 'width' : 'height']: `calc(100% - ${rulerSize}px)`,
        [isHorizontal ? 'height' : 'width']: rulerSize,
        borderBottom: isHorizontal ? '1px solid' : 'none',
        borderRight: !isHorizontal ? '1px solid' : 'none'
      }}
    >
      <svg
        width={isHorizontal ? '100%' : rulerSize}
        height={isHorizontal ? rulerSize : '100%'}
        className="overflow-visible"
      >
        {ticks.map((tick, idx) => (
          <g key={idx}>
            {isHorizontal ? (
              <>
                <line
                  x1={tick.position}
                  y1={tick.isMajor ? 0 : rulerSize - 6}
                  x2={tick.position}
                  y2={rulerSize}
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-muted-foreground"
                />
                {tick.isMajor && (
                  <text
                    x={tick.position + 3}
                    y={10}
                    fontSize="9"
                    fill="currentColor"
                    className="text-muted-foreground"
                  >
                    {tick.value}
                  </text>
                )}
              </>
            ) : (
              <>
                <line
                  x1={tick.isMajor ? 0 : rulerSize - 6}
                  y1={tick.position}
                  x2={rulerSize}
                  y2={tick.position}
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-muted-foreground"
                />
                {tick.isMajor && (
                  <text
                    x={2}
                    y={tick.position - 3}
                    fontSize="9"
                    fill="currentColor"
                    className="text-muted-foreground"
                    transform={`rotate(-90 2 ${tick.position - 3})`}
                  >
                    {tick.value}
                  </text>
                )}
              </>
            )}
          </g>
        ))}
      </svg>
    </div>
  )
})

interface CanvasGuideProps {
  axis: 'x' | 'y'
  position: number
  canvasOffset: { x: number; y: number }
  zoom: number
  onRemove: () => void
}

export const CanvasGuide = memo(function CanvasGuide({
  axis,
  position,
  canvasOffset,
  zoom,
  onRemove
}: CanvasGuideProps) {
  const screenPosition = position * zoom + (axis === 'x' ? canvasOffset.x : canvasOffset.y)
  
  return (
    <div
      className="absolute bg-primary"
      style={{
        [axis === 'x' ? 'left' : 'top']: screenPosition,
        [axis === 'x' ? 'width' : 'height']: 1,
        [axis === 'x' ? 'height' : 'width']: '100%',
        zIndex: 100,
        cursor: axis === 'x' ? 'ew-resize' : 'ns-resize'
      }}
      onDoubleClick={onRemove}
    >
      <div
        className="absolute bg-primary text-primary-foreground text-xs px-1 rounded"
        style={{
          [axis === 'x' ? 'top' : 'left']: 20,
          [axis === 'x' ? 'left' : 'top']: 2
        }}
      >
        {Math.round(position)}
      </div>
    </div>
  )
})
