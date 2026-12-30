import type { StateSurfaceProps } from '@tc96/patterns'

export const stateSurfaceControls = {
  include: [
    'kind',
    'title',
    'description',
  ] satisfies (keyof StateSurfaceProps)[],
}
