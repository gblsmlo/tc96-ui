import { Fragment, type ReactElement, type ReactNode } from 'react'

export interface CollectionCaptionProps {
  /** The parts of the caption, in order. */
  parts: readonly ReactNode[]
}

/** Short facts of a record on one line, with a dot between them that assistive technology does not read. */
export function CollectionCaption({
  parts,
}: Readonly<CollectionCaptionProps>): ReactElement {
  return (
    <>
      {parts.map((part, index) => (
        // oxlint-disable-next-line react/no-array-index-key -- the parts have no id and two of them can be the same text
        <Fragment key={index}>
          {index > 0 ? <span aria-hidden="true">{' · '}</span> : null}
          <span>{part}</span>
        </Fragment>
      ))}
    </>
  )
}

/** What a `caption` prop draws: a list becomes a `CollectionCaption`, and an empty one draws nothing. */
export function captionContentOf(caption: ReactNode): ReactNode {
  if (!Array.isArray(caption)) return caption || null
  return caption.length === 0 ? null : <CollectionCaption parts={caption} />
}
