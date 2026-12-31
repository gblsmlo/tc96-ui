import { useLocaleTag } from '@tc96/primitives/lib/locale'
import {
  CaretDownIcon,
  CaretUpIcon,
  CodeIcon,
  CopyIcon,
} from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import type { ReactElement } from 'react'
import {
  type SuggestionChange,
  type SuggestionReviewLabels,
  SuggestionReviewList,
  type SuggestionView,
} from '../shared/suggestions'
import type { ContentEditor3ExportFormat, ContentEditor3Labels } from './types'

export interface RedlineReviewPanelProps {
  /** Id of the change that is highlighted, if any. */
  activeId: string | null
  /** The pending changes, in document order. */
  changes: readonly SuggestionChange[]
  /** Formats the time of a change; defaults to a numeric date and time. */
  formatTime?: ((date: Date) => string) | undefined
  /** BCP 47 locale of the default time format. Defaults to `en-US`. */
  locale?: string | undefined
  /** The texts of the block, already resolved with their defaults. */
  labels: ContentEditor3Labels
  /** Called with the change id when its accept button is pressed. */
  onAccept: (id: string) => void
  /** Called when the accept-all action is confirmed. */
  onAcceptAll: () => void
  /** Called with the format when an export action is chosen; without it the export actions are not rendered. */
  onExport?: ((format: ContentEditor3ExportFormat) => void) | undefined
  /** Called with the change id when its reject button is pressed. */
  onReject: (id: string) => void
  /** Called when the reject-all action is confirmed. */
  onRejectAll: () => void
  /**
   * Called with the change id when its card is selected, to scroll the editor to it.
   */
  onSelect: (id: string) => void
  /** Called with `1` or `-1` to move to the next or previous change. */
  onStep: (direction: 1 | -1) => void
  /** Called with the view the reader picked. */
  onViewChange: (view: SuggestionView) => void
  /** Shows the panel title and the change count. */
  showTitle: boolean
  /**
   * The suggestion view in effect: all changes, the final text or the original text.
   */
  view: SuggestionView
}

const views: readonly SuggestionView[] = ['all', 'final', 'original']

/**
 * The review panel of `ContentEditor3`: the change list with a view switch, previous and next, the accept-all and reject-all actions and the exports.
 */
export function RedlineReviewPanel({
  activeId,
  changes,
  formatTime,
  locale: localeProp,
  labels,
  onAccept,
  onAcceptAll,
  onExport,
  onReject,
  onRejectAll,
  onSelect,
  onStep,
  onViewChange,
  showTitle,
  view,
}: Readonly<RedlineReviewPanelProps>): ReactElement {
  const locale = useLocaleTag(localeProp)
  const review: SuggestionReviewLabels = labels.review
  const viewLabel: Record<SuggestionView, string> = {
    all: labels.viewAll,
    final: labels.viewFinal,
    original: labels.viewOriginal,
  }
  const stepDisabled = changes.length === 0 || view !== 'all'
  return (
    <div className="flex flex-col gap-3 p-4" data-slot="redline-review-panel">
      <div className="flex items-center gap-1">
        {showTitle ? (
          <div className="me-auto flex items-center gap-2">
            <h2 className="font-semibold text-base">{labels.reviewTitle}</h2>
            <Badge data-slot="redline-count" variant="secondary">
              {labels.count(changes.length)}
            </Badge>
          </div>
        ) : (
          <span className="me-auto" />
        )}
        <Button
          aria-label={labels.previous}
          disabled={stepDisabled}
          onClick={() => onStep(-1)}
          size="icon-sm"
          variant="ghost"
        >
          <CaretUpIcon aria-hidden="true" />
        </Button>
        <Button
          aria-label={labels.next}
          disabled={stepDisabled}
          onClick={() => onStep(1)}
          size="icon-sm"
          variant="ghost"
        >
          <CaretDownIcon aria-hidden="true" />
        </Button>
      </div>
      <ToggleGroup
        aria-label={labels.views}
        onValueChange={(next) => {
          const chosen = next[0] as SuggestionView | undefined
          if (chosen) onViewChange(chosen)
        }}
        size="sm"
        value={[view]}
        variant="outline"
      >
        {views.map((option) => (
          <ToggleGroupItem key={option} value={option}>
            {viewLabel[option]}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="flex gap-2">
        <Button
          disabled={changes.length === 0}
          onClick={onRejectAll}
          size="sm"
          variant="outline"
        >
          {labels.rejectAll}
        </Button>
        <Button disabled={changes.length === 0} onClick={onAcceptAll} size="sm">
          {labels.acceptAll}
        </Button>
      </div>
      <SuggestionReviewList
        activeId={activeId}
        changes={changes}
        {...(formatTime ? { formatTime } : {})}
        locale={locale}
        labels={review}
        onAccept={onAccept}
        onReject={onReject}
        onSelect={onSelect}
      />
      {onExport ? (
        <div
          className="flex flex-col items-start gap-1 border-t pt-3"
          data-slot="redline-exports"
        >
          <Button
            onClick={() => onExport('redline-html')}
            size="sm"
            variant="ghost"
          >
            <CodeIcon aria-hidden="true" />
            {labels.exportHtml}
          </Button>
          <Button
            onClick={() => onExport('final-text')}
            size="sm"
            variant="ghost"
          >
            <CopyIcon aria-hidden="true" />
            {labels.exportFinal}
          </Button>
          <Button
            onClick={() => onExport('original-text')}
            size="sm"
            variant="ghost"
          >
            <CopyIcon aria-hidden="true" />
            {labels.exportOriginal}
          </Button>
        </div>
      ) : null}
    </div>
  )
}
