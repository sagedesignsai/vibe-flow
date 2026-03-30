import { UIElement } from '@/lib/types'

export function generateSVGFromElement(element: UIElement): string {
  const baseAttrs = `id="${element.id}" x="${element.x}" y="${element.y}" width="${element.width}" height="${element.height}"`

  switch (element.type) {
    case 'rect':
      return `<rect ${baseAttrs} fill="${element.fill || '#fff'}" stroke="${element.stroke || '#000'}" />`

    case 'text':
      return `<text ${baseAttrs} font-size="${element.fontSize || 16}" fill="${element.fill || '#000'}">${element.text || ''}</text>`

    case 'circle':
      return `<circle id="${element.id}" cx="${element.x}" cy="${element.y}" r="${(element.width || 0) / 2}" fill="${element.fill || '#fff'}" />`

    case 'image':
      return `<image ${baseAttrs} href="${element.src || ''}" />`

    case 'group':
      return `<g ${baseAttrs}></g>`

    default:
      return ''
  }
}

export function generateSVG(elements: UIElement[]): string {
  const width = Math.max(800, ...elements.map((e) => e.x + e.width))
  const height = Math.max(600, ...elements.map((e) => e.y + e.height))

  const svgContent = elements.map(generateSVGFromElement).join('\n')

  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  ${svgContent}
</svg>`
}

export function parseSVGToElements(svgString: string): UIElement[] {
  const elements: UIElement[] = []
  const parser = new DOMParser()
  const doc = parser.parseFromString(svgString, 'image/svg+xml')

  doc.querySelectorAll('[id]').forEach((el) => {
    const id = el.getAttribute('id') || `element-${Date.now()}`
    const x = parseFloat(el.getAttribute('x') || el.getAttribute('cx') || '0')
    const y = parseFloat(el.getAttribute('y') || el.getAttribute('cy') || '0')
    const width = parseFloat(el.getAttribute('width') || el.getAttribute('r') || '100') * 2
    const height = parseFloat(el.getAttribute('height') || el.getAttribute('r') || '100') * 2

    const element: UIElement = {
      id,
      type: el.tagName as any,
      x,
      y,
      width,
      height,
      fill: el.getAttribute('fill') || undefined,
      stroke: el.getAttribute('stroke') || undefined,
      text: el.textContent || undefined,
    }

    elements.push(element)
  })

  return elements
}

export function validateElementPosition(
  element: UIElement,
  canvasWidth: number,
  canvasHeight: number
): boolean {
  return (
    element.x >= 0 &&
    element.y >= 0 &&
    element.x + element.width <= canvasWidth &&
    element.y + element.height <= canvasHeight
  )
}

export function snapToGrid(value: number, gridSize: number = 10): number {
  return Math.round(value / gridSize) * gridSize
}
