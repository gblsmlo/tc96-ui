export function textStartOf(element: Element): number {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent?.trim()) continue
    const range = document.createRange()
    range.selectNodeContents(node)
    const { left, width } = range.getBoundingClientRect()
    if (width > 0) return left
  }
  throw new Error('The element has no visible text.')
}

export const startOf = (element: Element) =>
  element.getBoundingClientRect().left

export const centerXOf = (element: Element) => {
  const { left, width } = element.getBoundingClientRect()
  return left + width / 2
}

export const centerYOf = (element: Element) => {
  const { top, height } = element.getBoundingClientRect()
  return top + height / 2
}

export const heightOf = (element: Element) =>
  Math.round(element.getBoundingClientRect().height)

export const gapBetween = (a: number, b: number) => Math.abs(a - b)
