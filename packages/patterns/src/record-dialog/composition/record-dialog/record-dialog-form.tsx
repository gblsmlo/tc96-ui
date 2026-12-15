'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from '@tc96/primitives/alert-dialog'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuCheckboxItem,
  MenuPopup,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { useEffect, useRef, useState } from 'react'
import {
  type RecordPropertyRawValue,
  RecordPropertyValue,
} from '../../../properties/composition/record-property-value/record-property-value'
import type { PersonPropertyOption } from '../../../properties/display/person/person-property'
import type { RecordPropertyIdOf } from '../../../properties/lib/record-properties-schema'
import { PropertySurface } from '../../../properties/shared/property-surface'
import { RecordGroupRow } from '../../../record-group/composition/record-group-row/record-group-row'
import type { RecordDialogFormProps } from '../../core'
import { useRecordDraft } from '../../hooks/use-record-draft'
import {
  defaultRecordDialogValue,
  type RecordDialogDefinition,
  type RecordDialogProperty,
  type RecordDialogValue,
  recordDialogMenuProperties,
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

type RuntimeOptions = Readonly<
  Record<string, readonly PersonPropertyOption[] | undefined>
>

type Draft = Record<string, RecordPropertyRawValue> & {
  description: string
  title: string
}

function draftOf<S extends RecordDialogDefinition>(
  schema: S,
  defaultValues: Partial<RecordDialogValue<S>> | undefined,
): Draft {
  return { ...defaultRecordDialogValue(schema), ...defaultValues } as Draft
}

/** The dialog of a record, built from a `defineRecordDialog` schema on `RecordDialog`, in its inline shell (values side by side at the foot of the body, under the headline and `children`), its row shell (one labeled row per property, its icon drawn inside the value) or its bar shell (values in a bar over `children`): the title and description headline when the schema has one, the properties shown first (`defaults`, or `defaultVisible`) as `RecordPropertyValue` displays, a menu that adds or removes the others, and the create-more switch when the schema asks for it. A schema with neither headline nor properties renders `children` alone, such as a rename input under `texts.description`. A required title left empty shows `texts.titleRequired` on submit. With `texts.discardTitle`, closing after a change (or while `dirty`) asks first in a COSS `AlertDialog` whose confirm button is destructive. It never saves and never fetches: `onCreate` receives the values, and a rejection shows its message in the dialog. */
export function RecordDialogForm<S extends RecordDialogDefinition>({
  actions,
  bodyWidth,
  children,
  className,
  defaultValues,
  defaultVisible,
  dirty = false,
  displayLabels,
  icons,
  layout = 'inline',
  locale,
  onCreate,
  onOpenChange,
  onVisibleChange,
  open,
  options,
  schema,
  size,
  submitOnModEnter = true,
  texts: textsProp,
  timeZone,
  title,
  titleAncestor,
  variant = schema.variant ?? 'badge',
}: Readonly<RecordDialogFormProps<S>>) {
  const { headline } = schema
  const texts = { ...schema.texts, ...textsProp }
  const {
    draft,
    latest,
    reset: resetDraft,
    update,
  } = useRecordDraft<Draft>(() => draftOf(schema, defaultValues))
  const seed = useRef({ defaultValues, schema })
  seed.current = { defaultValues, schema }
  const seedKey = JSON.stringify(defaultValues ?? null)
  const seededKey = useRef(seedKey)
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
  const [titleError, setTitleError] = useState(false)
  const [createMore, setCreateMore] = useState(false)
  const [confirmingDiscard, setConfirmingDiscard] = useState(false)
  const saved = useRef(false)

  useEffect(() => {
    seededKey.current = seedKey
    if (!open) return
    saved.current = false
    resetDraft(draftOf(seed.current.schema, seed.current.defaultValues))
  }, [open, seedKey, resetDraft])

  const reset = () => {
    resetDraft(draftOf(schema, defaultValues))
    setErrorMessage(null)
    setTitleError(false)
  }

  const toggle = (id: string, shown: boolean) => {
    const next = toggleRecordDialogProperty(visible, id, shown)
    setVisible(next)
    onVisibleChange?.(next as readonly RecordPropertyIdOf<S>[])
  }

  const shown = visibleRecordDialogProperties(schema, visible)

  const changed =
    dirty ||
    JSON.stringify(draft) !== JSON.stringify(draftOf(schema, defaultValues))

  const close = () => {
    onOpenChange(false)
    reset()
  }

  const headlineNode = headline ? (
    <div className="grid gap-1">
      <RecordDialogHeadline
        description={draft.description}
        descriptionLabel={headline.description?.label}
        descriptionMinHeight
        descriptionPlaceholder={headline.description?.placeholder}
        onDescriptionChange={(description) => update({ description })}
        onTitleChange={(title) => {
          setTitleError(false)
          update({ title })
        }}
        title={draft.title}
        titleLabel={headline.title.label}
        titlePlaceholder={headline.title.placeholder}
      />
      {titleError && texts.titleRequired ? (
        <p className="text-destructive-foreground text-sm" role="alert">
          {texts.titleRequired}
        </p>
      ) : null}
    </div>
  ) : undefined

  const propertyValue = (property: RecordDialogProperty) => (
    <RecordPropertyValue
      icons={icons}
      labels={displayLabels}
      locale={locale}
      onValueChange={(value) => update({ [property.id]: value })}
      options={(options as RuntimeOptions | undefined)?.[property.id]}
      property={property}
      showEmptyLabel
      showIcon
      timeZone={timeZone}
      value={draft[property.id] ?? null}
      variant={variant}
    />
  )

  const menu = texts.moreProperties ? (
    <Menu>
      <MenuTrigger
        render={
          <PropertySurface
            aria-label={texts.moreProperties}
            muted
            render={<button type="button" />}
          />
        }
      >
        <DotsThreeIcon aria-hidden />
      </MenuTrigger>
      <MenuPopup align="start">
        {recordDialogMenuProperties(schema, visible).map((property) => (
          <MenuCheckboxItem
            checked={visible.includes(property.id)}
            closeOnClick={false}
            key={property.id}
            onCheckedChange={(checked) => toggle(property.id, checked)}
          >
            {property.label}
          </MenuCheckboxItem>
        ))}
      </MenuPopup>
    </Menu>
  ) : null

  const lead =
    headlineNode || children ? (
      <>
        {headlineNode}
        {children}
      </>
    ) : undefined

  const values = shown.map((property) => (
    <div className="contents" key={property.id}>
      {propertyValue(property)}
    </div>
  ))

  const createMoreSwitch =
    schema.createMore && texts.createMore ? (
      <RecordDialogCreateMore
        checked={createMore}
        label={texts.createMore}
        onCheckedChange={setCreateMore}
      />
    ) : undefined

  const body = (() => {
    if (schema.properties.length === 0)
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
          {children}
        </RecordDialogBarShell>
      )
    }
    if (layout === 'row') {
      return (
        <RecordDialogRowShell headline={lead}>
          {shown.map((property) => (
            <RecordGroupRow key={property.id} label={property.label}>
              {propertyValue(property)}
            </RecordGroupRow>
          ))}
          <div className="flex">{menu}</div>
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
        description={texts.description}
        errorMessage={errorMessage}
        footerStart={createMoreSwitch}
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
          const values = headline
            ? {
                ...latest.current,
                description: latest.current.description.trim(),
                title: latest.current.title.trim(),
              }
            : latest.current
          if (headline?.title.required && values.title === '') {
            setTitleError(true)
            return false
          }
          try {
            await onCreate(values as unknown as RecordDialogValue<S>)
          } catch (error) {
            setErrorMessage(
              error instanceof Error && error.message
                ? error.message
                : (texts.saveFailed ?? null),
            )
            return false
          }
          if (createMore) reset()
          else saved.current = true
          return true
        }}
        open={open}
        size={size}
        stretchBody
        submitLabel={texts.submit}
        submitOnModEnter={submitOnModEnter}
        submittingLabel={texts.submitting}
        title={title ?? texts.title}
        titleAncestor={titleAncestor}
      >
        {body}
      </RecordDialog>
      {texts.discardTitle ? (
        <AlertDialog
          onOpenChange={setConfirmingDiscard}
          open={confirmingDiscard}
        >
          <AlertDialogPopup>
            <AlertDialogHeader>
              <AlertDialogTitle>{texts.discardTitle}</AlertDialogTitle>
              {texts.discardDescription ? (
                <AlertDialogDescription>
                  {texts.discardDescription}
                </AlertDialogDescription>
              ) : null}
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
                {texts.discardCancel}
              </AlertDialogClose>
              <AlertDialogClose
                onClick={close}
                render={<Button size="sm" variant="destructive" />}
              >
                {texts.discardConfirm}
              </AlertDialogClose>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialog>
      ) : null}
    </>
  )
}
