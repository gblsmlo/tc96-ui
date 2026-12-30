import type { Decorator } from '@storybook/react-vite'
import type { PageFrameProps } from '@tc96/patterns'

export const inCanvas = () => window.parent === window.top

export const regionOutlines = [
  '*:data-[slot=page-frame-header]:rounded-md *:data-[slot=page-frame-header]:border *:data-[slot=page-frame-header]:border-dashed *:data-[slot=page-frame-header]:border-muted-foreground/40 *:data-[slot=page-frame-header]:p-2',
  '*:data-[slot=page-frame-content]:rounded-md *:data-[slot=page-frame-content]:border *:data-[slot=page-frame-content]:border-dashed *:data-[slot=page-frame-content]:border-muted-foreground/40 *:data-[slot=page-frame-content]:p-2',
  '*:data-[slot=page-frame-sidebar]:rounded-md *:data-[slot=page-frame-sidebar]:border *:data-[slot=page-frame-sidebar]:border-dashed *:data-[slot=page-frame-sidebar]:border-muted-foreground/40 *:data-[slot=page-frame-sidebar]:p-2',
  '*:data-[slot=page-frame-footer]:rounded-md *:data-[slot=page-frame-footer]:border *:data-[slot=page-frame-footer]:border-dashed *:data-[slot=page-frame-footer]:border-muted-foreground/40 *:data-[slot=page-frame-footer]:p-2',
].join(' ')

export const pageFrameControls = {
  include: [
    'container',
    'headerSpan',
    'sidebarSide',
    'sidebarWhenNarrow',
  ] satisfies (keyof PageFrameProps)[],
}

export const pageFrameParameters = {
  docs: { story: { height: '24rem', inline: false } },
  layout: 'fullscreen' as const,
}

export const mobile = { viewport: { isRotated: false, value: 'mobile2' } }

export const tablet = { viewport: { isRotated: false, value: 'tablet' } }

export const PageFrameCanvas: Decorator = (Story) => (
  <main className="flex h-dvh flex-col p-4">
    <Story />
  </main>
)
