import { onDemand } from '../hooks/use-on-demand'

/** The code that drags rows, with the library under it: only a table that reorders asks for it. */
export const rowDrag = onDemand(() => import('./row-drag'))
