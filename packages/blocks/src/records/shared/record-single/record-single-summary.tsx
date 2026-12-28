import type { ReactNode } from 'react'

/** The summary at one of its two places: the body when the page is narrow, the sidebar when it is wide. The page mounts both, because a sidebar cannot move into the body with CSS. */
export function RecordSingleSummary({
  children,
  place,
}: Readonly<{ children?: ReactNode; place: 'body' | 'sidebar' }>) {
  if (!children) return null

  return (
    <div
      className={
        place === 'body'
          ? '@4xl/page-frame:hidden'
          : 'hidden @4xl/page-frame:block'
      }
      data-slot={`record-single-summary-${place}`}
    >
      {children}
    </div>
  )
}
