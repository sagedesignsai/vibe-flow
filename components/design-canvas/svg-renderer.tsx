'use client'

import { memo, useMemo } from 'react'
import type { DesignElement, ElementStyle } from '@/lib/types'

interface SVGRendererProps {
  element: DesignElement
  isSelected: boolean
  isHovered: boolean
  onSelect: (id: string, addToSelection?: boolean) => void
  onHover: (id: string | null) => void
}

function styleToSVG(style: ElementStyle): Record<string, string | number> {
  const svgStyle: Record<string, string | number> = {}
  
  if (style.fill) svgStyle.fill = style.fill
  if (style.stroke) svgStyle.stroke = style.stroke
  if (style.strokeWidth) svgStyle.strokeWidth = style.strokeWidth
  if (style.opacity !== undefined) svgStyle.opacity = style.opacity
  
  return svgStyle
}

function renderRectangle(element: DesignElement): JSX.Element {
  const { position, size, style, transform } = element
  const svgStyle = styleToSVG(style)
  
  return (
    <rect
      x={position.x}
      y={position.y}
      width={size.width}
      height={size.height}
      rx={style.borderRadius ?? 0}
      ry={style.borderRadius ?? 0}
      style={svgStyle}
      transform={`rotate(${transform.rotation} ${position.x + size.width / 2} ${position.y + size.height / 2})`}
    />
  )
}

function renderEllipse(element: DesignElement): JSX.Element {
  const { position, size, style, transform } = element
  const svgStyle = styleToSVG(style)
  const cx = position.x + size.width / 2
  const cy = position.y + size.height / 2
  
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={size.width / 2}
      ry={size.height / 2}
      style={svgStyle}
      transform={`rotate(${transform.rotation} ${cx} ${cy})`}
    />
  )
}

function renderText(element: DesignElement): JSX.Element {
  const { position, size, style, transform, content } = element
  const cx = position.x + size.width / 2
  const cy = position.y + size.height / 2
  
  return (
    <text
      x={position.x}
      y={position.y + (style.fontSize ?? 16)}
      width={size.width}
      height={size.height}
      style={{
        fill: style.fill ?? '#171717',
        fontSize: style.fontSize ?? 16,
        fontFamily: style.fontFamily ?? 'var(--font-plus-jakarta-sans), sans-serif',
        fontWeight: style.fontWeight ?? 400
      }}
      textAnchor={style.textAlign === 'center' ? 'middle' : style.textAlign === 'right' ? 'end' : 'start'}
      transform={`rotate(${transform.rotation} ${cx} ${cy})`}
    >
      {content ?? 'New Text'}
    </text>
  )
}

function renderButton(element: DesignElement): JSX.Element {
  const { position, size, style, transform, content } = element
  const svgStyle = styleToSVG(style)
  const cx = position.x + size.width / 2
  const cy = position.y + size.height / 2
  
  return (
    <g transform={`rotate(${transform.rotation} ${cx} ${cy})`}>
      <rect
        x={position.x}
        y={position.y}
        width={size.width}
        height={size.height}
        rx={style.borderRadius ?? 8}
        ry={style.borderRadius ?? 8}
        style={svgStyle}
      />
      <text
        x={cx}
        y={cy + 5}
        textAnchor="middle"
        style={{
          fill: '#ffffff',
          fontSize: style.fontSize ?? 14,
          fontFamily: 'var(--font-plus-jakarta-sans), sans-serif',
          fontWeight: 700
        }}
      >
        {content ?? 'Action'}
      </text>
    </g>
  )
}

function renderInput(element: DesignElement): JSX.Element {
  const { position, size, style, transform, content } = element
  const cx = position.x + size.width / 2
  const cy = position.y + size.height / 2
  const padding = typeof style.padding === 'number' ? style.padding : 12
  
  return (
    <g transform={`rotate(${transform.rotation} ${cx} ${cy})`}>
      <rect
        x={position.x}
        y={position.y}
        width={size.width}
        height={size.height}
        rx={style.borderRadius ?? 8}
        ry={style.borderRadius ?? 8}
        fill={style.fill ?? '#ffffff'}
        stroke={style.stroke ?? '#e5e5e5'}
        strokeWidth={style.strokeWidth ?? 1}
      />
      <text
        x={position.x + padding}
        y={cy + 5}
        style={{
          fill: content ? '#171717' : '#94a3b8',
          fontSize: style.fontSize ?? 14,
          fontFamily: 'var(--font-plus-jakarta-sans), sans-serif'
        }}
      >
        {content ?? 'Enter value...'}
      </text>
    </g>
  )
}

function renderCard(element: DesignElement): JSX.Element {
  const { position, size, style, transform } = element
  const cx = position.x + size.width / 2
  const cy = position.y + size.height / 2
  
  return (
    <g transform={`rotate(${transform.rotation} ${cx} ${cy})`}>
      {/* Shadow - Flat Design usually avoids heavy shadows but we can keep subtle ones */}
      {style.shadow && (
        <rect
          x={position.x + style.shadow.offsetX}
          y={position.y + style.shadow.offsetY}
          width={size.width}
          height={size.height}
          rx={style.borderRadius ?? 12}
          ry={style.borderRadius ?? 12}
          fill={style.shadow.color}
          filter="url(#blur)"
          opacity={0.1}
        />
      )}
      {/* Card Body */}
      <rect
        x={position.x}
        y={position.y}
        width={size.width}
        height={size.height}
        rx={style.borderRadius ?? 12}
        ry={style.borderRadius ?? 12}
        fill={style.fill ?? '#ffffff'}
        stroke={style.stroke ?? '#f1f5f9'}
        strokeWidth={style.strokeWidth ?? 1}
      />
    </g>
  )
}

function renderContainer(element: DesignElement): JSX.Element {
  const { position, size, style, transform } = element
  const cx = position.x + size.width / 2
  const cy = position.y + size.height / 2
  
  return (
    <rect
      x={position.x}
      y={position.y}
      width={size.width}
      height={size.height}
      fill={style.fill ?? 'rgba(59, 130, 246, 0.05)'}
      stroke={style.stroke ?? '#3b82f6'}
      strokeWidth={1}
      strokeDasharray="4 4"
      transform={`rotate(${transform.rotation} ${cx} ${cy})`}
    />
  )
}

function renderImage(element: DesignElement): JSX.Element {
  const { position, size, style, transform, props } = element
  const cx = position.x + size.width / 2
  const cy = position.y + size.height / 2
  const imageUrl = props?.src as string | undefined
  
  if (imageUrl) {
    return (
      <g transform={`rotate(${transform.rotation} ${cx} ${cy})`}>
        <clipPath id={`clip-${element.id}`}>
          <rect
            x={position.x}
            y={position.y}
            width={size.width}
            height={size.height}
            rx={style.borderRadius ?? 0}
            ry={style.borderRadius ?? 0}
          />
        </clipPath>
        <image
          href={imageUrl}
          x={position.x}
          y={position.y}
          width={size.width}
          height={size.height}
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#clip-${element.id})`}
          style={{ opacity: style.opacity ?? 1 }}
        />
      </g>
    )
  }
  
  return (
    <g transform={`rotate(${transform.rotation} ${cx} ${cy})`}>
      <rect
        x={position.x}
        y={position.y}
        width={size.width}
        height={size.height}
        rx={style.borderRadius ?? 0}
        ry={style.borderRadius ?? 0}
        fill="#f8fafc"
        stroke="#e2e8f0"
      />
      <path 
        d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7m9 0h-6m6 0v6m0-6L12 12" 
        stroke="#94a3b8" 
        strokeWidth="2" 
        fill="none" 
        transform={`translate(${position.x + size.width/2 - 12}, ${position.y + size.height/2 - 12}) scale(1)`} 
      />
    </g>
  )
}

function renderIcon(element: DesignElement): JSX.Element {
  const { position, size, style, transform, props } = element
  const cx = position.x + size.width / 2
  const cy = position.y + size.height / 2
  
  // Render a Star icon path instead of a circle
  return (
    <g transform={`rotate(${transform.rotation} ${cx} ${cy})`}>
      <path
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
        fill={style.fill ?? '#1e293b'}
        transform={`translate(${position.x + size.width/2 - 12}, ${position.y + size.height/2 - 12}) scale(${Math.min(size.width, size.height) / 24})`}
        style={{ opacity: style.opacity ?? 1 }}
      />
    </g>
  )
}

export const SVGElement = memo(function SVGElement({
  element,
  isSelected,
  isHovered,
  onSelect,
  onHover
}: SVGRendererProps) {
  const renderedElement = useMemo(() => {
    switch (element.type) {
      case 'rectangle':
        return renderRectangle(element)
      case 'ellipse':
        return renderEllipse(element)
      case 'text':
        return renderText(element)
      case 'button':
        return renderButton(element)
      case 'input':
        return renderInput(element)
      case 'card':
        return renderCard(element)
      case 'container':
        return renderContainer(element)
      case 'image':
        return renderImage(element)
      case 'icon':
        return renderIcon(element)
      default:
        return renderRectangle(element)
    }
  }, [element])
  
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSelect(element.id, e.shiftKey)
  }
  
  const handleMouseEnter = () => {
    onHover(element.id)
  }
  
  const handleMouseLeave = () => {
    onHover(null)
  }
  
  if (!element.visible) return null
  
  return (
    <g
      data-element-id={element.id}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ 
        cursor: element.locked ? 'not-allowed' : 'pointer',
        pointerEvents: element.locked ? 'none' : 'auto'
      }}
    >
      {renderedElement}
      
      {/* Selection outline - Professional Blue */}
      {isSelected && (
        <rect
          x={element.position.x - 2}
          y={element.position.y - 2}
          width={element.size.width + 4}
          height={element.size.height + 4}
          fill="none"
          stroke="#2563eb"
          strokeWidth={2}
          rx={(element.style.borderRadius ?? 0) + 2}
          ry={(element.style.borderRadius ?? 0) + 2}
          style={{ pointerEvents: 'none' }}
        />
      )}
      
      {/* Hover outline */}
      {isHovered && !isSelected && (
        <rect
          x={element.position.x - 1}
          y={element.position.y - 1}
          width={element.size.width + 2}
          height={element.size.height + 2}
          fill="none"
          stroke="#2563eb"
          strokeWidth={1}
          strokeDasharray="4 2"
          rx={(element.style.borderRadius ?? 0) + 1}
          ry={(element.style.borderRadius ?? 0) + 1}
          style={{ pointerEvents: 'none' }}
        />
      )}
    </g>
  )
})

// Selection handles component
interface SelectionHandlesProps {
  element: DesignElement
  onResize: (elementId: string, handle: string, dx: number, dy: number) => void
}

export const SelectionHandles = memo(function SelectionHandles({
  element,
  onResize
}: SelectionHandlesProps) {
  const { position, size } = element
  const handleSize = 8
  
  const handles = [
    { id: 'nw', x: position.x - handleSize / 2, y: position.y - handleSize / 2, cursor: 'nw-resize' },
    { id: 'n', x: position.x + size.width / 2 - handleSize / 2, y: position.y - handleSize / 2, cursor: 'n-resize' },
    { id: 'ne', x: position.x + size.width - handleSize / 2, y: position.y - handleSize / 2, cursor: 'ne-resize' },
    { id: 'e', x: position.x + size.width - handleSize / 2, y: position.y + size.height / 2 - handleSize / 2, cursor: 'e-resize' },
    { id: 'se', x: position.x + size.width - handleSize / 2, y: position.y + size.height - handleSize / 2, cursor: 'se-resize' },
    { id: 's', x: position.x + size.width / 2 - handleSize / 2, y: position.y + size.height - handleSize / 2, cursor: 's-resize' },
    { id: 'sw', x: position.x - handleSize / 2, y: position.y + size.height - handleSize / 2, cursor: 'sw-resize' },
    { id: 'w', x: position.x - handleSize / 2, y: position.y + size.height / 2 - handleSize / 2, cursor: 'w-resize' }
  ]
  
  return (
    <g className="selection-handles">
      {handles.map((handle) => (
        <rect
          key={handle.id}
          x={handle.x}
          y={handle.y}
          width={handleSize}
          height={handleSize}
          fill="#ffffff"
          stroke="#2563eb"
          strokeWidth={1.5}
          rx={2}
          ry={2}
          style={{ cursor: handle.cursor, shadow: '0 1px 3px rgba(0,0,0,0.1)' }}
          onMouseDown={(e) => {
            e.stopPropagation()
            // Handle resize start
          }}
        />
      ))}
    </g>
  )
})
