import { Skeleton } from '@tc96/primitives/skeleton'
import type { RecordDialogWeblinkPreviewState } from '../../shared/record-dialog/weblink-types'
import { weblinkSiteOf } from '../../shared/record-dialog/weblink-url'

export interface WeblinkPreviewProps {
  /** Accessible name of the skeleton. */
  loadingLabel: string
  /** The preview the app loaded; `idle` renders nothing. */
  state: RecordDialogWeblinkPreviewState
  /** The normalized address, whose site shows when the preview has no site name. */
  url: string
}

/** The preview card of `RecordDialogDocuments3`, under the address field: a skeleton while `loading`, the image, title, description and site when `ready`, and the site alone when `failed`. */
export function WeblinkPreview({
  loadingLabel,
  state,
  url,
}: Readonly<WeblinkPreviewProps>) {
  if (state.status === 'idle') return null
  if (state.status === 'loading') {
    return (
      <output
        aria-busy="true"
        aria-label={loadingLabel}
        className="flex gap-3 rounded-lg border p-3"
        data-slot="weblink-preview"
      >
        <Skeleton className="size-16 shrink-0" />
        <div className="grid flex-1 content-center gap-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-full" />
        </div>
      </output>
    )
  }
  const preview = state.status === 'ready' ? state.preview : null
  const site = preview?.siteName ?? weblinkSiteOf(url)
  return (
    <div
      className="flex gap-3 rounded-lg border p-3"
      data-slot="weblink-preview"
      data-status={state.status}
    >
      {preview?.imageUrl ? (
        <img
          alt=""
          className="size-16 shrink-0 rounded-md object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
          src={preview.imageUrl}
        />
      ) : null}
      <div className="grid min-w-0 flex-1 content-center gap-1">
        <p className="truncate font-medium text-sm">{preview?.title ?? site}</p>
        {preview?.description ? (
          <p className="line-clamp-2 text-muted-foreground text-xs">
            {preview.description}
          </p>
        ) : null}
        <p className="flex items-center gap-1.5 truncate text-muted-foreground text-xs">
          {preview?.faviconUrl ? (
            <img
              alt=""
              className="size-3.5"
              loading="lazy"
              referrerPolicy="no-referrer"
              src={preview.faviconUrl}
            />
          ) : null}
          <span className="truncate">{site}</span>
        </p>
      </div>
    </div>
  )
}
