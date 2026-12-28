'use client'

import { NewspaperIcon } from '@phosphor-icons/react'
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { RecordDialogHeadline } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-headline'
import { useRecordDraft } from '@tc96/patterns/record-dialog/hooks/use-record-draft'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  DeadlineCount,
  DeadlineCountLoading,
  DeadlineNotice,
} from './deadline-count'
import {
  countRequestOf,
  type DeadlineDraft,
  deadlineOf,
  isSameRequest,
  kindOf,
  nameOf,
} from './deadline-draft'
import { deadlineChoices, DeadlineOrigin } from './deadline-origin'
import { DeadlineRows } from './deadline-rows'
import { resolveRecordDialogLegal2Labels } from './labels'
import type {
  RecordDialogLegal2Labels,
  RecordDialogLegal2Props,
  RecordDialogLegal2Publication,
} from './types'
import { recordDialogLegal2Variants } from './variants'

const INTERNAL_OFFSET_DAYS = 2

type DialogProps = Omit<RecordDialogLegal2Props, 'labels'> & {
  labels: RecordDialogLegal2Labels
}

function PublicationCard({
  labels,
  onOpen,
  publication,
}: Readonly<{
  labels: RecordDialogLegal2Labels['publication']
  onOpen?: (publicationId: string) => void
  publication: RecordDialogLegal2Publication
}>) {
  return (
    <section
      aria-label={labels.heading}
      className={recordDialogLegal2Variants({ part: 'publication' })}
    >
      <IconFrame shape="rounded" size="sm">
        <NewspaperIcon aria-hidden />
      </IconFrame>
      <div className={recordDialogLegal2Variants({ part: 'choiceBody' })}>
        <span className="font-medium">{publication.title}</span>
        {publication.excerpt ? (
          <span className="line-clamp-2 text-muted-foreground">
            {publication.excerpt}
          </span>
        ) : null}
      </div>
      {onOpen ? (
        <Button
          onClick={() => onOpen(publication.id)}
          size="sm"
          type="button"
          variant="ghost"
        >
          {labels.read}
        </Button>
      ) : null}
    </section>
  )
}

function DeadlineDialog({
  className,
  count,
  currentUserId,
  kinds,
  labels,
  lawsuitId,
  lawsuits,
  locale = 'en-US',
  onCountRequest,
  onCreate,
  onLawsuitChoose,
  onOpenChange,
  onPublicationOpen,
  open,
  owners,
  publicationId,
  publications = [],
  today,
}: Readonly<DialogProps>) {
  const publicationOf = (id: string | null | undefined) =>
    publications.find((publication) => publication.id === id)
  const emptyDraft = (availableOn: string): DeadlineDraft => ({
    availableOn,
    customDays: null,
    doubled: false,
    doublingReason: null,
    fatalDate: null,
    internalDate: null,
    internalOffsetDays: INTERNAL_OFFSET_DAYS,
    kindId: null,
    manual: false,
    manualReason: null,
    name: null,
    ownerId: currentUserId ?? owners[0]?.value ?? null,
    regime: 'business',
  })

  const given = publicationOf(publicationId)
  const givenLawsuitId = given?.lawsuitId ?? lawsuitId
  const opensOnOrigin = givenLawsuitId === undefined
  const [origin, setOrigin] = useState(
    opensOnOrigin
      ? null
      : { lawsuitId: givenLawsuitId, publicationId: given?.id ?? null },
  )
  const [choosing, setChoosing] = useState(opensOnOrigin)
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const { draft, latest, reset, update } = useRecordDraft(() =>
    emptyDraft(given?.availableOn ?? today),
  )

  const choices = deadlineChoices(lawsuits, publications, query)
  const chosen =
    choices.find(({ id }) => id === picked) ??
    (query.trim() === '' ? undefined : choices[0])

  const request =
    choosing || origin === null
      ? null
      : countRequestOf(draft, kinds, origin.lawsuitId)
  const requestKey = request ? JSON.stringify(request) : null
  const ask = useRef(() => {})
  useEffect(() => {
    ask.current = () => {
      if (request) onCountRequest(request)
    }
  })
  useEffect(() => {
    if (requestKey !== null) ask.current()
  }, [requestKey])

  const settle = async (action: () => Promise<void> | void) => {
    setErrorMessage(null)
    try {
      await action()
      return true
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : labels.failed)
      return false
    }
  }

  const choose = async () => {
    if (!chosen) return false
    const next = {
      lawsuitId: chosen.lawsuit.id,
      publicationId: chosen.publication?.id ?? null,
    }
    const isOther =
      origin?.lawsuitId !== next.lawsuitId ||
      origin.publicationId !== next.publicationId
    if (isOther && !(await settle(() => onLawsuitChoose?.(next.lawsuitId))))
      return false
    if (isOther) reset(emptyDraft(chosen.publication?.availableOn ?? today))
    setOrigin(next)
    setChoosing(false)
    return false
  }

  const create = async () => {
    const deadline = origin && deadlineOf(latest.current, kinds, origin, count)
    return deadline ? settle(() => onCreate(deadline)) : false
  }

  if (choosing || origin === null)
    return (
      <RecordDialog
        cancelLabel={labels.cancel}
        className={className}
        closeLabel={labels.close}
        errorMessage={errorMessage}
        onOpenChange={onOpenChange}
        onSubmit={choose}
        open={open}
        submitDisabled={!chosen}
        submitLabel={labels.origin.submit}
        submittingLabel={labels.origin.submitting}
        title={labels.title}
      >
        <DeadlineOrigin
          choices={choices}
          chosen={chosen?.id ?? null}
          labels={labels.origin}
          locale={locale}
          onChosenChange={setPicked}
          onQueryChange={(next) => {
            setQuery(next)
            setPicked(null)
          }}
          query={query}
        />
      </RecordDialog>
    )

  const publication = publicationOf(origin.publicationId)
  const enterByHand = () => update({ manual: true })

  const result = () => {
    if (draft.manual)
      return (
        <DeadlineNotice
          action={labels.manual.back}
          onAction={() => update({ manual: false })}
        >
          {labels.manual.notice}
        </DeadlineNotice>
      )
    if (request === null)
      return (
        <DeadlineNotice action={labels.count.byHand} onAction={enterByHand}>
          {labels.count.incomplete}
        </DeadlineNotice>
      )
    const answered =
      count !== undefined && isSameRequest(count.request, request)
    if (count?.status === 'refused' && answered)
      return (
        <DeadlineNotice action={labels.count.byHand} onAction={enterByHand}>
          {count.message}
        </DeadlineNotice>
      )
    if (
      count?.status !== 'counted' ||
      count.request.lawsuitId !== origin.lawsuitId
    )
      return <DeadlineCountLoading label={labels.count.counting} />
    return (
      <DeadlineCount
        busy={!answered}
        dates={count.dates}
        first={count.request.availableOn}
        labels={labels.count}
        locale={locale}
        onManual={enterByHand}
        onOffsetChange={
          kindOf(draft, kinds)
            ? undefined
            : (internalOffsetDays) => update({ internalOffsetDays })
        }
        today={today}
      />
    )
  }

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      className={recordDialogLegal2Variants({ className, part: 'backAtStart' })}
      closeLabel={labels.close}
      errorMessage={errorMessage}
      footerStart={
        opensOnOrigin ? (
          <Button
            onClick={() => {
              setErrorMessage(null)
              setChoosing(true)
            }}
            type="button"
            variant="ghost"
          >
            {labels.back}
          </Button>
        ) : undefined
      }
      onOpenChange={onOpenChange}
      onSubmit={create}
      open={open}
      submitDisabled={deadlineOf(draft, kinds, origin, count) === null}
      submitLabel={labels.submit}
      submittingLabel={labels.submitting}
      title={labels.title}
      titleAncestor={lawsuits.find(({ id }) => id === origin.lawsuitId)?.title}
    >
      <div className={recordDialogLegal2Variants({ part: 'body' })}>
        <RecordDialogHeadline
          key={draft.manual ? 'manual' : 'counted'}
          onTitleChange={(name) => update({ name })}
          title={nameOf(draft, kinds)}
          titleLabel={labels.name.label}
          titlePlaceholder={labels.name.fallback}
        />
        {publication ? (
          <PublicationCard
            labels={labels.publication}
            onOpen={onPublicationOpen}
            publication={publication}
          />
        ) : null}
        <DeadlineRows
          draft={draft}
          kinds={kinds}
          labels={labels}
          locale={locale}
          onChange={update}
          owners={owners}
        />
        {result()}
      </div>
    </RecordDialog>
  )
}

/** The dialog that creates the deadline of a lawsuit. It opens on the choice of the publication or the lawsuit, or straight on the form with `lawsuitId` or `publicationId`. The form asks what the count needs and shows the dates large, with the days that led to them; a deadline with no automatic count takes both dates by hand. It never counts, fetches or saves: `onCountRequest` asks the app, which answers in `count`, and `onCreate` receives the deadline. */
export function RecordDialogLegal2({
  labels: labelsProp,
  open,
  ...props
}: Readonly<RecordDialogLegal2Props>) {
  const labels = useMemo(
    () => resolveRecordDialogLegal2Labels(labelsProp),
    [labelsProp],
  )
  return (
    <DeadlineDialog
      {...props}
      key={open ? 'open' : 'closed'}
      labels={labels}
      open={open}
    />
  )
}
