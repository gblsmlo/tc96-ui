'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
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
import type { PropertyIcon } from '../../../properties/shared/property-catalog'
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

function iconOf(
  name: string | undefined,
  icons: RecordDialogFormProps['icons'],
): PropertyIcon | undefined {
  if (!name) return undefined
  return Object.hasOwn(propertyIcons, name)
    ? propertyIcons[name as keyof typeof propertyIcons]
    : icons?.[name]
}

function draftOf<S extends RecordDialogDefinition>(
  schema: S,
  defaultValues: Partial<RecordDialogValue<S>> | undefined,
): Draft {
  return { ...defaultRecordDialogValue(schema), ...defaultValues } as Draft
}

/** The create dialog of a record, built from a `defineRecordDialog` schema on `RecordDialog`, in its inline shell (values side by side) or its row shell (one labeled row per property, with the property icon): the title and description headline, the properties shown first (`defaults`, or `defaultVisible`) as `RecordPropertyValue` displays, a menu that adds or removes the others, and the create-more switch when the schema asks for it. A required title left empty shows `texts.titleRequired` on submit. It never saves and never fetches: `onCreate` receives the values, and a rejection shows its message in the dialog. */
export function RecordDialogForm<S extends RecordDialogDefinition>({
  actions,
  className,
  defaultValues,
  defaultVisible,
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
  timeZone,
  titleAncestor,
  variant = 'plain',
}: Readonly<RecordDialogFormProps<S>>) {
  const { headline, texts } = schema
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
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [titleError, setTitleError] = useState(false)
  const [createMore, setCreateMore] = useState(false)

  useEffect(() => {
    seededKey.current = seedKey
    if (!open) return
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

  const headlineNode = (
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
  )

  const propertyValue = (property: RecordDialogProperty) => (
    <RecordPropertyValue
      icons={icons}
      labels={displayLabels}
      locale={locale}
      onValueChange={(value) => update({ [property.id]: value })}
      options={(options as RuntimeOptions | undefined)?.[property.id]}
      property={property}
      timeZone={timeZone}
      value={draft[property.id] ?? null}
      variant={variant}
    />
  )

  const menu = (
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
  )

  return (
    <RecordDialog
      actions={actions}
      cancelLabel={texts.cancel}
      className={className}
      errorMessage={errorMessage}
      footerStart={
        schema.createMore && texts.createMore ? (
          <RecordDialogCreateMore
            checked={createMore}
            label={texts.createMore}
            onCheckedChange={setCreateMore}
          />
        ) : undefined
      }
      keepOpenOnSuccess={createMore}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) reset()
      }}
      onSubmit={async () => {
        setErrorMessage(null)
        const values = {
          ...latest.current,
          description: latest.current.description.trim(),
          title: latest.current.title.trim(),
        }
        if (headline.title.required && values.title === '') {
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
        return true
      }}
      open={open}
      stretchBody
      submitLabel={texts.submit}
      submitOnModEnter
      submittingLabel={texts.submitting}
      title={texts.title}
      titleAncestor={titleAncestor}
    >
      {layout === 'row' ? (
        <RecordDialogRowShell headline={headlineNode}>
          {shown.map((property) => {
            const Icon = iconOf(property.icon, icons)
            return (
              <RecordGroupRow
                key={property.id}
                label={property.label}
                leading={Icon ? <Icon aria-hidden="true" /> : undefined}
              >
                {propertyValue(property)}
              </RecordGroupRow>
            )
          })}
          <div className="flex">{menu}</div>
        </RecordDialogRowShell>
      ) : (
        <RecordDialogInlineShell headline={headlineNode}>
          {shown.map((property) => (
            <div className="contents" key={property.id}>
              {propertyValue(property)}
            </div>
          ))}
          {menu}
        </RecordDialogInlineShell>
      )}
    </RecordDialog>
  )
}
