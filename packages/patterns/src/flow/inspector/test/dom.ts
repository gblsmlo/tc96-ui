import { JSDOM } from 'jsdom'

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost',
})

const { window } = dom

class ObserverStub {
  disconnect() {}
  observe() {}
  unobserve() {}
}

window.Element.prototype.getAnimations = () => []

const viewport = { docked: true }

export const setDocked = (docked: boolean) => {
  viewport.docked = docked
}

window.matchMedia = ((query: string) => ({
  addEventListener: () => undefined,
  matches: viewport.docked,
  media: query,
  removeEventListener: () => undefined,
})) as unknown as typeof window.matchMedia

Object.assign(globalThis, {
  window,
  document: window.document,
  Document: window.Document,
  navigator: window.navigator,
  HTMLElement: window.HTMLElement,
  Element: window.Element,
  Node: window.Node,
  Event: window.Event,
  CustomEvent: window.CustomEvent,
  PointerEvent: window.PointerEvent ?? window.MouseEvent,
  getComputedStyle: window.getComputedStyle.bind(window),
  requestAnimationFrame: (callback: FrameRequestCallback) =>
    window.setTimeout(() => callback(Date.now()), 16),
  cancelAnimationFrame: (handle: number) => window.clearTimeout(handle),
  MutationObserver: window.MutationObserver,
  ResizeObserver: ObserverStub,
  IntersectionObserver: ObserverStub,
  IS_REACT_ACT_ENVIRONMENT: true,
})
