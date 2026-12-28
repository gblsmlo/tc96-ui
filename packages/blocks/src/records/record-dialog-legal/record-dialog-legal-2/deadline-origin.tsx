import { NewspaperIcon, ScalesIcon } from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Input } from '@tc96/primitives/input'
import { RadioGroup, RadioPrimitive } from '@tc96/primitives/radio-group'
import { type ReactNode, useId } from 'react'
import { dayText } from './deadline-days'
import { matchesLawsuit } from './deadline-draft'
import type {
  RecordDialogLegal2Labels,
  RecordDialogLegal2Lawsuit,
  RecordDialogLegal2Publication,
} from './types'
import { recordDialogLegal2Variants } from './variants'

export interface DeadlineChoice {
  id: string
  lawsuit: RecordDialogLegal2Lawsuit
  publication: RecordDialogLegal2Publication | null
}

/** What the search leaves to choose from: the publications to decide first, then the lawsuits. */
export function deadlineChoices(
  lawsuits: readonly RecordDialogLegal2Lawsuit[],
  publications: readonly RecordDialogLegal2Publication[],
  query: string,
): DeadlineChoice[] {
  const found = lawsuits.filter((lawsuit) => matchesLawsuit(lawsuit, query))
  return [
    ...publications.flatMap((publication) => {
      const lawsuit = found.find(({ id }) => id === publication.lawsuitId)
      return lawsuit
        ? [{ id: `publication:${publication.id}`, lawsuit, publication }]
        : []
    }),
    ...found.map((lawsuit) => ({
      id: `lawsuit:${lawsuit.id}`,
      lawsuit,
      publication: null,
    })),
  ]
}

interface DeadlineOriginProps {
  choices: readonly DeadlineChoice[]
  labels: RecordDialogLegal2Labels['origin']
  locale: string
  onChosenChange: (id: string) => void
  onQueryChange: (query: string) => void
  query: string
  chosen: string | null
}

/** The first step of `RecordDialogLegal2`: the publication or the lawsuit the deadline comes from. Internal to `RecordDialogLegal2`. */
export function DeadlineOrigin({
  choices,
  chosen,
  labels,
  locale,
  onChosenChange,
  onQueryChange,
  query,
}: Readonly<DeadlineOriginProps>) {
  const headingId = useId()

  const choice = (
    { id, lawsuit, publication }: DeadlineChoice,
    icon: ReactNode,
  ) => {
    const active = publication ? undefined : lawsuit.activeDeadline
    const detail = active
      ? labels.activeDeadline(
          active.name,
          dayText(active.fatalDate, 'day', locale),
        )
      : lawsuit.court
    return (
      <RadioPrimitive.Root
        className={recordDialogLegal2Variants({ part: 'choice' })}
        key={id}
        value={id}
      >
        <IconFrame shape="rounded" size="sm">
          {icon}
        </IconFrame>
        <span className={recordDialogLegal2Variants({ part: 'choiceBody' })}>
          <span className="truncate font-medium">
            {publication?.title ?? lawsuit.title}
          </span>
          <span className="truncate text-muted-foreground">
            {publication ? lawsuit.title : detail}
          </span>
        </span>
        {publication ? (
          <span className={recordDialogLegal2Variants({ part: 'hint' })}>
            {dayText(publication.availableOn, 'day', locale)}
          </span>
        ) : null}
        {active ? <Badge variant="warning">{labels.active}</Badge> : null}
      </RadioPrimitive.Root>
    )
  }

  const group = (
    id: string,
    heading: string,
    items: readonly DeadlineChoice[],
    icon: ReactNode,
  ) =>
    items.length === 0 ? null : (
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- a fieldset cannot sit inside the radiogroup without its own form semantics
      <div
        aria-labelledby={id}
        className={recordDialogLegal2Variants({ part: 'choiceList' })}
        role="group"
      >
        <span
          className={recordDialogLegal2Variants({
            className: 'px-2',
            part: 'hint',
          })}
          id={id}
        >
          {heading}
        </span>
        {items.map((item) => choice(item, icon))}
      </div>
    )

  return (
    <div className={recordDialogLegal2Variants({ part: 'body' })}>
      <Input
        aria-label={labels.search}
        autoFocus
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder={labels.search}
        type="search"
        value={query}
      />
      {choices.length === 0 ? (
        <p
          className={recordDialogLegal2Variants({
            className: 'px-2 py-4',
            part: 'muted',
          })}
          role="status"
        >
          {labels.empty}
        </p>
      ) : (
        <RadioGroup
          aria-label={labels.results}
          className="gap-4"
          onValueChange={(id) => onChosenChange(String(id))}
          value={chosen}
        >
          {group(
            `${headingId}-publications`,
            labels.publications,
            choices.filter(({ publication }) => publication),
            <NewspaperIcon aria-hidden />,
          )}
          {group(
            `${headingId}-lawsuits`,
            labels.lawsuits,
            choices.filter(({ publication }) => !publication),
            <ScalesIcon aria-hidden />,
          )}
        </RadioGroup>
      )}
    </div>
  )
}
