import {
  BriefcaseIcon,
  BuildingsIcon,
  DotsThreeIcon,
  FileTextIcon,
} from '@phosphor-icons/react'
import {
  Menu,
  MenuCheckboxItem,
  MenuPopup,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { EmailProperty } from '@tc96/patterns/properties/display/email/email-property'
import { PhoneProperty } from '@tc96/patterns/properties/display/phone/phone-property'
import { SelectProperty } from '@tc96/patterns/properties/display/select/select-property'
import { TagsProperty } from '@tc96/patterns/properties/display/tags/tags-property'
import { TextProperty } from '@tc96/patterns/properties/display/text/text-property'
import { PropertySurface } from '@tc96/patterns/properties/shared/property-surface'
import { RecordDialog } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog'
import { RecordDialogCreateMore } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-create-more'
import { RecordDialogHeadline } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-headline'
import { RecordDialogInlineShell } from '@tc96/patterns/record-dialog/composition/record-dialog/record-dialog-shells'
import { useMemo, useState } from 'react'
import { CreatableProperty } from './creatable-property'
import { resolveRecordDialogContacts1Labels } from './labels'
import {
  createRecordDialogContacts1DocumentTypeOptions,
  createRecordDialogContacts1StageOptions,
  defaultRecordDialogContacts1TagOptions,
} from './options'
import type {
  RecordDialogContacts1DocumentType,
  RecordDialogContacts1OptionalProperty,
  RecordDialogContacts1Props,
  RecordDialogContacts1Stage,
  RecordDialogContacts1Tag,
  RecordDialogContacts1Values,
} from './types'
import { useRecordDialogContacts1Draft } from './use-record-dialog-contacts-1-draft'

const uniqueSorted = (items: readonly string[]) =>
  [...new Set(items)].sort((a, b) => a.localeCompare(b, 'en-US'))

/** The create dialog of a contact, built on `RecordDialog` and its inline shell: name headline, phone, email, stage, company and role pickers that take new items, tags, and a menu that adds optional properties. It never saves and never fetches: `onCreate` receives the values. */
export function RecordDialogContacts1({
  className,
  companies,
  documentTypeOptions: documentTypeOptionsProp,
  labels: labelsProp,
  onCreate,
  onOpenChange,
  open,
  roles,
  stageOptions: stageOptionsProp,
  tagOptions = defaultRecordDialogContacts1TagOptions,
}: Readonly<RecordDialogContacts1Props>) {
  const labels = useMemo(
    () => resolveRecordDialogContacts1Labels(labelsProp),
    [labelsProp],
  )
  const stageOptions = useMemo(
    () => stageOptionsProp ?? createRecordDialogContacts1StageOptions(labels),
    [labels, stageOptionsProp],
  )
  const documentTypeOptions = useMemo(
    () =>
      documentTypeOptionsProp ??
      createRecordDialogContacts1DocumentTypeOptions(labels),
    [documentTypeOptionsProp, labels],
  )
  const optionalProperties = useMemo(
    () =>
      [
        { key: 'stage', label: labels.stage },
        { key: 'tags', label: labels.tags },
        { key: 'company', label: labels.company },
        { key: 'role', label: labels.role },
      ] as const satisfies readonly {
        key: RecordDialogContacts1OptionalProperty
        label: string
      }[],
    [labels],
  )
  const {
    draft,
    latest,
    reset: resetDraft,
    update,
  } = useRecordDialogContacts1Draft(() => ({
    company: null as string | null,
    document: null as string | null,
    documentType: null as RecordDialogContacts1DocumentType | null,
    emails: [] as readonly string[],
    name: '',
    phones: [] as readonly string[],
    role: null as string | null,
    stage: 'none' as RecordDialogContacts1Stage,
    tags: [] as readonly RecordDialogContacts1Tag[],
  }))
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [createMore, setCreateMore] = useState(false)
  const [createdCompanies, setCreatedCompanies] = useState<string[]>([])
  const [createdRoles, setCreatedRoles] = useState<string[]>([])
  const [visible, setVisible] = useState<
    ReadonlySet<RecordDialogContacts1OptionalProperty>
  >(new Set())

  const reset = () => {
    resetDraft()
    setErrorMessage(null)
  }

  const setPropertyVisible = (
    key: RecordDialogContacts1OptionalProperty,
    shown: boolean,
  ) =>
    setVisible((current) => {
      const next = new Set(current)
      if (shown) next.add(key)
      else next.delete(key)
      return next
    })

  return (
    <RecordDialog
      cancelLabel={labels.cancel}
      closeLabel={labels.close}
      className={className}
      errorMessage={errorMessage}
      footerStart={
        <RecordDialogCreateMore
          checked={createMore}
          label={labels.createMore}
          onCheckedChange={setCreateMore}
        />
      }
      keepOpenOnSuccess={createMore}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) reset()
      }}
      onSubmit={async (event) => {
        setErrorMessage(null)
        const data = new FormData(event.currentTarget)
        const values = latest.current
        const parsed: RecordDialogContacts1Values = {
          company: values.company ?? '',
          description: String(data.get('description') ?? '').trim(),
          document: values.document ?? undefined,
          documentType: values.documentType ?? undefined,
          emails: [...values.emails],
          name: values.name.trim(),
          phones: [...values.phones],
          role: values.role ?? '',
          stage: values.stage,
          tags: [...values.tags],
        }
        if (parsed.name === '') return false
        try {
          await onCreate(parsed)
        } catch (error) {
          setErrorMessage(
            error instanceof Error ? error.message : labels.saveFailed,
          )
          return false
        }
        if (createMore) reset()
        return true
      }}
      open={open}
      size="default"
      stretchBody
      submitDisabled={draft.name.trim() === ''}
      submitLabel={labels.submit}
      submitOnModEnter
      submittingLabel={labels.submitting}
      title={labels.titleText}
      titleAncestor={labels.titleAncestor}
    >
      <RecordDialogInlineShell
        headline={
          <RecordDialogHeadline
            descriptionLabel={labels.description}
            descriptionMinHeight
            descriptionPlaceholder={labels.descriptionPlaceholder}
            onTitleChange={(name) => update({ name })}
            title={draft.name}
            titleLabel={labels.name}
            titlePlaceholder={labels.namePlaceholder}
          />
        }
      >
        <PhoneProperty
          ariaLabel={labels.phone}
          display="trigger"
          labels={labels.phoneLabels}
          onValueChange={(phones) => update({ phones })}
          placeholder={labels.phonePlaceholder}
          value={draft.phones}
          variant="badge"
        />
        <EmailProperty
          ariaLabel={labels.email}
          display="trigger"
          labels={labels.emailLabels}
          onValueChange={(emails) => update({ emails })}
          placeholder={labels.emailPlaceholder}
          value={draft.emails}
          variant="badge"
        />
        <SelectProperty
          ariaLabel={labels.documentTypeLabel}
          onValueChange={(value) =>
            update({
              documentType: value as RecordDialogContacts1DocumentType | null,
            })
          }
          options={documentTypeOptions}
          placeholder={labels.documentTypeLabel}
          value={draft.documentType}
        />
        <TextProperty
          ariaLabel={labels.document}
          icon={FileTextIcon}
          labels={{
            ...labels.text,
            add: labels.document,
            fallback: labels.document,
            inputPlaceholder:
              draft.documentType === 'cnpj'
                ? '00.000.000/0000-00'
                : '000.000.000-00',
          }}
          onCommit={(document) => update({ document })}
          value={draft.document}
        />
        {visible.has('stage') ? (
          <SelectProperty
            ariaLabel={labels.stage}
            onValueChange={(value) =>
              update({
                stage: (value as RecordDialogContacts1Stage | null) ?? 'none',
              })
            }
            options={stageOptions}
            value={draft.stage}
          />
        ) : null}
        {visible.has('tags') ? (
          <TagsProperty<RecordDialogContacts1Tag>
            ariaLabel={labels.tags}
            display="count"
            labels={labels.tagsLabels}
            onValueChange={(tags) => update({ tags })}
            options={tagOptions}
            placeholder={labels.tagPlaceholder}
            value={draft.tags}
            variant="badge"
          />
        ) : null}
        {visible.has('company') ? (
          <CreatableProperty
            ariaLabel={labels.company}
            icon={BuildingsIcon}
            items={uniqueSorted([...companies, ...createdCompanies])}
            labels={labels.companyLabels}
            onCreate={(created) => {
              setCreatedCompanies((current) => [...current, created])
              update({ company: created })
            }}
            onValueChange={(company) => update({ company })}
            value={draft.company}
          />
        ) : null}
        {visible.has('role') ? (
          <CreatableProperty
            ariaLabel={labels.role}
            icon={BriefcaseIcon}
            items={uniqueSorted([...roles, ...createdRoles])}
            labels={labels.roleLabels}
            onCreate={(created) => {
              setCreatedRoles((current) => [...current, created])
              update({ role: created })
            }}
            onValueChange={(role) => update({ role })}
            value={draft.role}
          />
        ) : null}
        <Menu>
          <MenuTrigger
            aria-label={labels.morePropertiesLabel}
            render={<PropertySurface muted render={<button type="button" />} />}
          >
            <DotsThreeIcon aria-hidden className="size-3.5" />
          </MenuTrigger>
          <MenuPopup align="start">
            {optionalProperties.map(({ key, label }) => (
              <MenuCheckboxItem
                checked={visible.has(key)}
                key={key}
                onCheckedChange={(shown) => setPropertyVisible(key, shown)}
                variant="switch"
              >
                {label}
              </MenuCheckboxItem>
            ))}
          </MenuPopup>
        </Menu>
      </RecordDialogInlineShell>
    </RecordDialog>
  )
}
