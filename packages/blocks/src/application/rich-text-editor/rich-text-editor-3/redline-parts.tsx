import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import type { ReactElement } from 'react'
import {
  type SuggestionChange,
  type SuggestionReviewLabels,
  SuggestionReviewList,
  type SuggestionView,
} from '../shared/suggestions'
import type { RichTextEditor3Labels } from './types'

export interface RedlineReviewPanelProps {
  /** Id of the change that is highlighted, if any. */
  activeId: string | null
  /** The pending changes, in document order. */
  changes: readonly SuggestionChange[]
  /** Formats the time of a change; defaults to a numeric date and time. */
  formatTime?: ((date: Date) => string) | undefined
  /** The texts of the block, already resolved with their defaults. */
  labels: RichTextEditor3Labels
  /** Called with the change id when its accept button is pressed. */
  onAccept: (id: string) => void
  /** Called when the accept-all action is confirmed. */
  onAcceptAll: () => void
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
  /** Shows the panel title row. */
  showTitle: boolean
  /**
   * The suggestion view in effect: all changes, the final text or the original text.
   */
  view: SuggestionView
}

const views: readonly SuggestionView[] = ['all', 'final', 'original']

/**
 * The review panel of `RichTextEditor3`: the change list with a view switch, previous and next, and the accept-all and reject-all actions.
 */
export function RedlineReviewPanel({
  activeId,
  changes,
  formatTime,
  labels,
  onAccept,
  onAcceptAll,
  onReject,
  onRejectAll,
  onSelect,
  onStep,
  onViewChange,
  showTitle,
  view,
}: Readonly<RedlineReviewPanelProps>): ReactElement {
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
          <h2 className="me-auto font-semibold text-base">
            {labels.reviewTitle}
          </h2>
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
        labels={review}
        onAccept={onAccept}
        onReject={onReject}
        onSelect={onSelect}
      />
    </div>
  )
}
