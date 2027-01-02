'use client'

import { formatAmount } from '@tc96/core/helpers/format'
import { Button } from '@tc96/primitives/button'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import {
  type RecordPropertyRawValue,
  RecordPropertyValue,
} from '../../../../properties/composition/record-property-value/record-property-value'
import {
  moneyPlaceholder,
  parseNumberPropertyValue,
} from '../../../../properties/display/number/number-value'
import type { PersonPropertyOption } from '../../../../properties/display/person/person-property'
import type { RecordPropertyIdOf } from '../../../../properties/lib/record-properties-schema'
import {
  isRecordPropertyVisible,
  type RecordPropertyIssue,
  recordPropertyIssue,
  recordPropertyLabel,
} from '../../../../properties/lib/record-property-rules'
import { RecordGroup } from '../../../record-group/composition/record-group/record-group'
import { RecordGroupRow } from '../../../record-group/composition/record-group-row/record-group-row'
import { DiscardConfirmation } from '../../components/discard-confirmation'
import { MorePropertiesMenu } from '../../components/more-properties-menu'
import type { RecordDialogFormProps } from '../../core'
import { defaultRecordDialogTexts } from '../../lib/texts'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'
import { useRecordDraft } from '../../hooks/use-record-draft'
import {
  defaultRecordDialogValue,
  formatRecordDialogStepCount,
  type RecordDialogDefinition,
  type RecordDialogGroup,
  type RecordDialogProperty,
  type RecordDialogSlot,
  type RecordDialogValue,
  recordDialogMenuProperties,
  recordDialogStepProperties,
  recordDialogSteps,
  recordDialogTitleProperty,
  toggleRecordDialogProperty,
  visibleRecordDialogProperties,
} from '../../lib/record-dialog-schema'
import { RecordDialog } from './record-dialog'
import { RecordDialogCreateMore } from './record-dialog-create-more'
import { RecordDialogHeadline } from './record-dialog-headline'
import {
  RecordDialogBarShell,
  RecordDialogInlineShell,
  RecordDialogRowShell,
} from './record-dialog-shells'
import { useLocaleTag } from '@tc96/primitives/lib/locale'

type RuntimeOptions = Readonly<
  Record<string, readonly PersonPropertyOption[] | undefined>
>

type CreateOption = Readonly<
  Record<
    string,
    ((search: string) => string | null | Promise<string | null>) | undefined
  >
>

type Draft = Record<string, RecordPropertyRawValue>

const trimmed = (value: RecordPropertyRawValue | undefined) =>
  typeof value === 'string' ? value.trim() : value

function valuesOf(
  schema: RecordDialogDefinition,
  draft: Draft,
  { trim = true }: { trim?: boolean } = {},
): Draft {
  const empty = defaultRecordDialogValue(schema) as Draft
  const values: Draft = { ...draft }
  for (const property of schema.properties) {
    if (!isRecordPropertyVisible(property, draft)) {
      values[property.id] = empty[property.id] ?? null
    }
  }
  if (!schema.headline || !trim) return values
  if ('description' in draft)
    values.description = trimmed(draft.description) ?? ''
  if (schema.headline.title.kind !== 'money')
    values.title = trimmed(draft.title) ?? ''
  return values
}

function draftOf<S extends RecordDialogDefinition>(
  schema: S,
  defaultValues: Partial<RecordDialogValue<S>> | undefined,
): Draft {
  return {
    ...defaultRecordDialogValue(schema),
    ...defaultValues,
  } as unknown as Draft
}

/** The dialog of a record, built from a `defineRecordDialog` schema on `RecordDialog`, in its inline shell (values side by side at the foot of the body, under the headline and `children`), its row shell (one labeled row per property, its icon drawn inside the value) or its bar shell (values in a bar over `children`): the title and description headline when the schema has one, the properties shown first (`defaults`, or `defaultVisible`) as `RecordPropertyValue` displays, a menu that adds or removes the others, and the create-more switch when the schema asks for it. A schema with neither headline nor properties renders `children` alone, such as a rename input under `texts.description`. A required title left empty shows `texts.titleRequired` on submit. A money title (`headline.title.kind: 'money'`) takes an amount, shows it in `currency` once it loses focus, checks `min` and `max` on submit and reaches `onCreate` under its `id` (such as `amountCents`) in cents, with no `title`; without a placeholder it shows zero in `currency` (`R$ 0,00`). With `texts.discardTitle`, closing after a change (or while `dirty`) asks first in a COSS `AlertDialog` whose confirm button is destructive. It never saves and never fetches: `onCreate` receives the values, and a rejection shows its message in the dialog. */
export function RecordDialogForm<S extends RecordDialogDefinition>({
  actions,
  bodyWidth,
  children,
  className,
  defaultValues,
  defaultVisible,
  dirty = false,
  displayLabels,
  footerStart,
  icons,
  layout = 'inline',
  locale: localeProp,
  notice,
  onCreate,
  onCreateOption,
  onOpenChange,
  onValuesChange,
  onVisibleChange,
  open,
  options,
  schema,
  size,
  slots,
  submitDisabled,
  submitOnModEnter = true,
  texts: textsProp,
  timeZone,
  titleAncestor,
  today,
  validate,
  values: valuesProp,
  variant = schema.variant ?? 'badge',
}: Readonly<RecordDialogFormProps<S>>) {
  const locale = useLocaleTag(localeProp)
  const { headline } = schema
  const moneyTitle = recordDialogTitleProperty(headline)
  const titleCurrency =
    moneyTitle?.kind === 'money' ? (moneyTitle.currency ?? 'BRL') : 'BRL'
  const titleKey = moneyTitle?.id ?? 'title'
  const [typedTitle, setTypedTitle] = useState<string | null>(null)
  const steps = recordDialogSteps(schema)
  const [step, setStep] = useState(0)
  const [attempted, setAttempted] = useState(false)
  const texts = { ...schema.texts, ...textsProp }
  const defaultTexts = usePatternTexts('recordDialog', defaultRecordDialogTexts)
  const issueTexts = { ...defaultTexts.issues, ...texts.issues }
  const {
    draft,
    latest,
    reset: resetDraft,
    update,
  } = useRecordDraft<Draft>(() => draftOf(schema, defaultValues))
  const seed = useRef({ defaultValues, schema })
  const seedKey = JSON.stringify(defaultValues ?? null)
  const [visible, setVisible] = useState<readonly string[]>(() =>
    visibleRecordDialogProperties(schema, defaultVisible).map(
      (property) => property.id,
    ),
  )
  const visibleKey = defaultVisible?.join('\n')
  const [seenVisibleKey, setSeenVisibleKey] = useState(visibleKey)
  if (seenVisibleKey !== visibleKey) {
    setSeenVisibleKey(visibleKey)
    setVisible(
      visibleRecordDialogProperties(schema, defaultVisible).map(
        (property) => property.id,
      ),
    )
  }
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [titleError, setTitleError] = useState<string | null>(null)
  const [createMore, setCreateMore] = useState(false)
  const [confirmingDiscard, setConfirmingDiscard] = useState(false)
  const saved = useRef(false)
  const [saving, setSaving] = useState(false)
  const given = useRef(valuesProp)
  const givenKey = JSON.stringify(valuesProp ?? null)

  useEffect(() => {
    seed.current = { defaultValues, schema }
    given.current = valuesProp
  })

  useEffect(() => {
    if (open) setStep(0)
  }, [open])

  useEffect(() => {
    if (!open) return
    saved.current = false
    setAttempted(false)
    setTypedTitle(null)
    resetDraft(draftOf(seed.current.schema, seed.current.defaultValues))
  }, [open, seedKey, resetDraft])

  useEffect(() => {
    if (!open) return
    const patch = Object.fromEntries(
      Object.entries((given.current ?? {}) as Draft).filter(
        ([id, value]) =>
          JSON.stringify(latest.current[id]) !== JSON.stringify(value),
      ),
    )
    if (Object.keys(patch).length === 0) return
    if (titleKey in patch) setTypedTitle(null)
    update(patch)
  }, [open, givenKey, latest, titleKey, update])

  const reset = () => {
    resetDraft(draftOf(schema, defaultValues))
    setErrorMessage(null)
    setTitleError(null)
    setTypedTitle(null)
    setStep(0)
    setAttempted(false)
  }

  const currentValues = () =>
    valuesOf(schema, latest.current) as unknown as RecordDialogValue<S>

  const change = (patch: Draft) => {
    if (saving) return
    update(patch)
    onValuesChange?.(
      valuesOf(schema, latest.current, {
        trim: false,
      }) as unknown as RecordDialogValue<S>,
    )
  }

  const issuesOf = (
    properties: readonly RecordDialogProperty[],
    values: Draft,
  ): Readonly<Record<string, string>> => {
    const messages: Record<string, string> = {}
    const crossed = (validate?.(
      valuesOf(schema, values) as unknown as RecordDialogValue<S>,
    ) ?? {}) as Readonly<Record<string, string | undefined>>
    for (const property of properties) {
      if (!isRecordPropertyVisible(property, values)) continue
      const issue: RecordPropertyIssue | null = recordPropertyIssue(
        property,
        values[property.id],
        { today },
      )
      const message = issue ? issueTexts[issue] : crossed[property.id]
      if (message) messages[property.id] = message
    }
    return messages
  }

  const toggle = (id: string, shown: boolean) => {
    const next = toggleRecordDialogProperty(visible, id, shown)
    setVisible(next)
    onVisibleChange?.(next as readonly RecordPropertyIdOf<S>[])
  }

  const { sections } = schema
  const grouped = steps.length > 0 || sections !== undefined
  const currentGroup = steps[Math.min(step, steps.length - 1)]
  const lastStep = step >= steps.length - 1
  const shown = (
    currentGroup
      ? recordDialogStepProperties(schema, currentGroup)
      : sections
        ? schema.properties
        : visibleRecordDialogProperties(schema, visible)
  ).filter((property) => isRecordPropertyVisible(property, draft))
  const draftIssues = issuesOf(shown, draft)
  const shownIssues = Object.fromEntries(
    Object.entries(draftIssues).filter(([id]) => {
      if (attempted) return true
      const issue = recordPropertyIssue(
        shown.find((property) => property.id === id) as RecordDialogProperty,
        draft[id],
        { today },
      )
      return issue !== null && issue !== 'required'
    }),
  )

  const changed =
    dirty ||
    JSON.stringify(draft) !== JSON.stringify(draftOf(schema, defaultValues))

  const close = () => {
    onOpenChange(false)
    reset()
  }

  const parseTitle = (text: string) =>
    parseNumberPropertyValue(text, { fractionDigits: 2, locale })

  const formatTitle = (cents: number) =>
    formatAmount(cents / 100, { currency: titleCurrency, locale })

  const shownTitle = (() => {
    const value = draft[titleKey]
    if (!moneyTitle) return typeof value === 'string' ? value : ''
    if (typedTitle !== null) return typedTitle
    return typeof value === 'number' && !Number.isNaN(value)
      ? formatTitle(value)
      : ''
  })()

  const titleIssueOf = (
    value: RecordPropertyRawValue | undefined,
  ): string | null => {
    if (moneyTitle) {
      const issue = recordPropertyIssue(moneyTitle, value ?? null, { today })
      if (issue === null) return null
      return issue === 'required'
        ? (texts.titleRequired ?? issueTexts.required)
        : issueTexts[issue]
    }
    return headline?.title.required && value === ''
      ? (texts.titleRequired ?? '')
      : null
  }

  const headlineFields = headline ? (
    <div className="grid gap-1">
      <RecordDialogHeadline
        description={
          typeof draft.description === 'string' ? draft.description : ''
        }
        descriptionLabel={headline.description?.label}
        descriptionMinHeight
        descriptionPlaceholder={headline.description?.placeholder}
        onDescriptionChange={(description) => change({ description })}
        onTitleBlur={
          moneyTitle
            ? () => {
                if (typedTitle === null) return
                const parsed = parseTitle(typedTitle)
                if (!Number.isNaN(parsed)) setTypedTitle(null)
              }
            : undefined
        }
        onTitleChange={(title) => {
          setTitleError(null)
          if (!moneyTitle) return change({ title })
          setTypedTitle(title)
          change({ [titleKey]: parseTitle(title) })
        }}
        readOnly={saving}
        title={shownTitle}
        titleInputMode={moneyTitle ? 'decimal' : undefined}
        titleLabel={headline.title.label}
        titlePlaceholder={
          headline.title.placeholder ??
          (moneyTitle ? moneyPlaceholder(titleCurrency, locale) : undefined)
        }
      />
      {titleError ? (
        <p className="text-destructive-foreground text-sm" role="alert">
          {titleError}
        </p>
      ) : null}
    </div>
  ) : undefined

  const headlineNode = notice ? (
    <div className="grid gap-4">
      {notice}
      {headlineFields}
    </div>
  ) : (
    headlineFields
  )

  const createOptionOf = (id: string) => {
    const create = (onCreateOption as CreateOption | undefined)?.[id]
    return create
      ? async (search: string) => {
          const value = await create(search)
          if (value !== null) change({ [id]: value })
        }
      : undefined
  }

  const propertyValue = (property: RecordDialogProperty) => (
    <RecordPropertyValue
      today={today}
      icons={icons}
      labels={displayLabels}
      locale={locale}
      onCreate={createOptionOf(property.id)}
      onValueChange={(value) => change({ [property.id]: value })}
      options={(options as RuntimeOptions | undefined)?.[property.id]}
      property={property}
      readOnly={saving}
      showEmptyLabel={texts.emptyValue ?? true}
      showIcon
      timeZone={timeZone}
      value={draft[property.id] ?? null}
      variant={variant}
    />
  )

  const menu =
    texts.moreProperties &&
    !grouped &&
    schema.properties.length > schema.defaults.length ? (
      <MorePropertiesMenu
        label={texts.moreProperties}
        onToggle={toggle}
        properties={recordDialogMenuProperties(schema, visible)}
        visible={visible}
      />
    ) : null

  const extra =
    typeof children === 'function'
      ? children(valuesOf(schema, draft) as unknown as RecordDialogValue<S>)
      : children
  const lead =
    headlineNode || (extra && !grouped) ? (
      <>
        {headlineNode}
        {grouped ? null : extra}
      </>
    ) : undefined

  const row = (property: RecordDialogProperty) => {
    const message = shownIssues[property.id]
    const messageId = `${schema.key}-${property.id}-issue`
    return (
      <RecordGroupRow
        key={property.id}
        label={recordPropertyLabel(property, draft)}
      >
        <div
          aria-describedby={message ? messageId : undefined}
          className="flex min-w-0 flex-col items-start gap-1"
        >
          {propertyValue(property)}
          {message ? (
            <p
              className="text-destructive-foreground text-sm"
              id={messageId}
              role="alert"
            >
              {message}
            </p>
          ) : null}
        </div>
      </RecordGroupRow>
    )
  }

  const slotRow = ({ id, label }: RecordDialogSlot) => {
    const content = (
      slots as Readonly<Record<string, ReactNode>> | undefined
    )?.[id]
    if (content === undefined || content === null || content === false)
      return []
    return label ? (
      <RecordGroupRow key={id} label={label}>
        {content}
      </RecordGroupRow>
    ) : (
      <div data-slot="record-dialog-slot" key={id}>
        {content}
      </div>
    )
  }

  const rowsOf = (group: RecordDialogGroup) =>
    group.properties.flatMap((id) => {
      const property = shown.find((item) => item.id === id)
      if (property) return row(property)
      const slot = schema.slots?.find((item) => item.id === id)
      return slot ? slotRow(slot) : []
    })

  const groupNode = (group: RecordDialogGroup) => {
    const rows = rowsOf(group)
    return rows.length > 0 ? (
      <RecordGroup collapsible={false} key={group.id} title={group.label}>
        {rows}
      </RecordGroup>
    ) : null
  }

  const values = shown.map((property) => (
    <div className="contents" key={property.id}>
      {propertyValue(property)}
    </div>
  ))

  const previousButton =
    step > 0 && texts.previous ? (
      <Button
        onClick={() => {
          setAttempted(false)
          setStep(step - 1)
        }}
        size="sm"
        type="button"
        variant="ghost"
      >
        {texts.previous}
      </Button>
    ) : undefined

  const createMoreSwitch =
    lastStep && schema.createMore && texts.createMore ? (
      <RecordDialogCreateMore
        checked={createMore}
        label={texts.createMore}
        onCheckedChange={setCreateMore}
      />
    ) : undefined

  const body = (() => {
    if (schema.properties.length === 0 && !grouped)
      return headlineNode ? <RecordDialogInlineShell headline={lead} /> : lead
    if (layout === 'bar') {
      return (
        <RecordDialogBarShell
          bar={
            <>
              {values}
              {menu}
            </>
          }
          headline={headlineNode}
        >
          {extra}
        </RecordDialogBarShell>
      )
    }
    if (currentGroup) {
      return (
        <RecordDialogRowShell headline={lead}>
          {groupNode(currentGroup)}
          {lastStep ? extra : null}
        </RecordDialogRowShell>
      )
    }
    if (sections) {
      return (
        <RecordDialogRowShell headline={lead}>
          <div className="grid gap-4">
            {sections.map(groupNode)}
            {extra}
          </div>
        </RecordDialogRowShell>
      )
    }
    if (layout === 'row') {
      return (
        <RecordDialogRowShell headline={lead}>
          <RecordGroup collapsible={false}>{shown.map(row)}</RecordGroup>
          {menu ? <div className="flex">{menu}</div> : null}
        </RecordDialogRowShell>
      )
    }
    return (
      <RecordDialogInlineShell headline={lead}>
        {values}
        {menu}
      </RecordDialogInlineShell>
    )
  })()

  return (
    <>
      <RecordDialog
        actions={actions}
        bodyWidth={bodyWidth}
        cancelLabel={texts.cancel}
        className={className}
        closeLabel={texts.close}
        description={texts.description}
        errorMessage={errorMessage}
        footerStart={
          footerStart || previousButton || createMoreSwitch ? (
            <>
              {footerStart}
              {previousButton}
              {createMoreSwitch}
            </>
          ) : undefined
        }
        footerStatus={
          texts.stepCount && steps.length > 1
            ? formatRecordDialogStepCount(
                texts.stepCount,
                step + 1,
                steps.length,
              )
            : undefined
        }
        keepOpenOnSuccess={createMore}
        onOpenChange={(next) => {
          if (next) return onOpenChange(next)
          if (texts.discardTitle && changed && !saved.current) {
            setConfirmingDiscard(true)
            return
          }
          close()
        }}
        onSubmit={async () => {
          setErrorMessage(null)
          const values = currentValues() as unknown as Draft
          const titleIssue = headline ? titleIssueOf(values[titleKey]) : null
          if (titleIssue !== null) {
            setTitleError(titleIssue)
            return false
          }
          if (Object.keys(issuesOf(shown, latest.current)).length > 0) {
            setAttempted(true)
            return false
          }
          if (!lastStep) {
            setAttempted(false)
            setStep(step + 1)
            return false
          }
          const pending = steps.findIndex(
            (group) =>
              Object.keys(
                issuesOf(
                  recordDialogStepProperties(schema, group),
                  latest.current,
                ),
              ).length > 0,
          )
          if (pending !== -1) {
            setStep(pending)
            setAttempted(true)
            return false
          }
          setSaving(true)
          try {
            await onCreate(values as unknown as RecordDialogValue<S>)
          } catch (error) {
            setErrorMessage(
              error instanceof Error && error.message
                ? error.message
                : (texts.saveFailed ?? null),
            )
            return false
          } finally {
            setSaving(false)
          }
          if (createMore) reset()
          else saved.current = true
          return true
        }}
        open={open}
        size={size}
        stretchBody
        submitDisabled={
          lastStep && submitDisabled
            ? submitDisabled(
                valuesOf(schema, draft) as unknown as RecordDialogValue<S>,
              )
            : undefined
        }
        submitLabel={lastStep ? texts.submit : (texts.next ?? texts.submit)}
        submitOnModEnter={submitOnModEnter}
        submittingLabel={texts.submitting}
        title={texts.title}
        titleAncestor={titleAncestor ?? texts.titleAncestor}
      >
        {body}
      </RecordDialog>
      {texts.discardTitle ? (
        <DiscardConfirmation
          onDiscard={close}
          onOpenChange={setConfirmingDiscard}
          open={confirmingDiscard}
          texts={texts}
        />
      ) : null}
    </>
  )
}
