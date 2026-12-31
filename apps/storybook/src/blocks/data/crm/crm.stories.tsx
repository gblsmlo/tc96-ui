import {
  AddressBookIcon,
  ArchiveIcon,
  ArrowRightIcon,
  ArrowsLeftRightIcon,
  BoxArrowUpIcon,
  BriefcaseIcon,
  BuildingsIcon,
  ChatCircleIcon,
  CircleIcon,
  FactoryIcon,
  FileTextIcon,
  HandshakeIcon,
  ListChecksIcon,
  MegaphoneIcon,
  PlusIcon,
  TagIcon,
  UserIcon,
} from '@phosphor-icons/react'
import {
  Amount,
  Collection,
  type CollectionCellProps,
  type CollectionKanbanGroupProps,
  CollectionListRow,
  type CollectionProps,
  type CollectionRecordProps,
  CollectionTitle,
  DateProperty,
  defineCollectionParts,
  initialCollectionState,
  KanbanCard,
  KanbanCardAction,
  KanbanCardActionButton,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
  PersonProperty,
  SelectProperty,
  TextProperty,
} from '@tc96/patterns'
import type { CollectionDefinition } from '@tc96/patterns/collection/core'
import { Button } from '@tc96/primitives/button'
import {
  propertyIcons,
  statusAppearance,
} from '@tc96/primitives/lib/vocabulary'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { type ComponentType, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  applyRecordsAction,
  type CollectionRules,
  pageOfRecords,
} from '../shared/collection-records.ts'
import { people, peopleCollection, peopleRules } from './fixtures/crm-1.ts'
import {
  type Lead,
  leadCatalogs,
  leadOrigins,
  leads,
  leadSavedViews,
  leadsCollection,
  leadsRules,
  leadStages,
  type LeadTotals,
  leadTotals,
} from './fixtures/crm-2.ts'
import {
  companies,
  companiesCollection,
  companiesRules,
  sectors,
} from './fixtures/crm-4.ts'
import { contactSavedViews, contactTags, crmOwners } from './fixtures/crm.ts'

function useCrmRecords<
  D extends CollectionDefinition,
  TRecord extends { readonly archived: boolean; readonly id: string },
>(
  definition: D,
  sample: readonly TRecord[],
  rules: CollectionRules<TRecord>,
  savedViews: readonly { readonly id: string; readonly settings: object }[],
) {
  const [initial] = useState(() => initialCollectionState(definition))
  const [state, setState] = useState(initial)
  const [records, setRecords] = useState(sample)
  const { page, ...shown } = pageOfRecords(records, state, rules)
  return {
    apply: (action: object) =>
      setRecords((current) => applyRecordsAction(current, action, rules)),
    changeState: (next: typeof state, { type }: { readonly type: string }) => {
      const { savedViewId } = next
      const view = savedViews.find(({ id }) => id === savedViewId)
      if (type === 'savedView')
        setState({ ...initial, ...view?.settings, savedViewId })
      else if (type === 'view')
        setState({ ...next, filters: initial.filters, sort: initial.sort })
      else setState(next)
    },
    setRecords,
    shown: {
      ...shown,
      counts: { all: records.filter(({ archived }) => !archived).length },
      state: { ...state, page },
    },
  }
}

function ContactName({
  archived,
  name,
}: Readonly<{ archived: string | null; name: string }>) {
  return (
    <Stack align="center" className="min-w-0" direction="row">
      <Text
        foreground="inherit"
        leading="none"
        size="sm"
        truncate
        weight="medium"
      >
        {name}
      </Text>
      {archived ? (
        <Text className="shrink-0" foreground="muted" size="sm">
          {archived}
        </Text>
      ) : null}
    </Stack>
  )
}

type PersonCell = CollectionCellProps<typeof peopleCollection>

const peopleParts = defineCollectionParts(peopleCollection, {
  cells: {
    company: ({ labels, record, texts }: PersonCell) => (
      <TextProperty
        ariaLabel={labels.columns.company}
        labels={{ fallback: texts.noCompany }}
        value={record.company}
        variant="plain"
      />
    ),
    document: ({ labels, record, texts }: PersonCell) => (
      <TextProperty
        ariaLabel={labels.columns.document}
        copyable
        labels={{ copy: texts.copyDocument, fallback: texts.noDocument }}
        value={record.document}
        variant="plain"
      />
    ),
    email: ({ labels, record, texts }: PersonCell) => (
      <TextProperty
        ariaLabel={labels.columns.email}
        copyable
        labels={{ copy: texts.copyEmail, fallback: texts.noEmail }}
        value={record.email}
        variant="plain"
      />
    ),
    jobTitle: ({ labels, record, texts }: PersonCell) => (
      <TextProperty
        ariaLabel={labels.columns.jobTitle}
        labels={{ fallback: texts.noJobTitle }}
        value={record.jobTitle}
        variant="plain"
      />
    ),
    linkedin: ({ labels, record, texts }: PersonCell) => (
      <TextProperty
        ariaLabel={labels.columns.linkedin}
        copyable
        labels={{ copy: texts.copyLinkedin, fallback: texts.noLinkedin }}
        value={record.linkedin}
        variant="plain"
      />
    ),
    name: ({ record, texts }: PersonCell) => (
      <ContactName
        archived={record.archived ? texts.archived : null}
        name={record.name}
      />
    ),
    phone: ({ labels, record, texts }: PersonCell) => (
      <TextProperty
        ariaLabel={labels.columns.phone}
        copyable
        labels={{ copy: texts.copyPhone, fallback: texts.noPhone }}
        value={record.phone}
        variant="plain"
      />
    ),
  },
  icons: {
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    company: BuildingsIcon,
    email: propertyIcons.email,
    jobTitle: BriefcaseIcon,
    lead: HandshakeIcon,
    link: propertyIcons.link,
    phone: propertyIcons.phone,
    tags: TagIcon,
    unarchive: BoxArrowUpIcon,
  },
})

const ownerOptions = crmOwners.map(({ id, imageUrl, label }) => ({
  imageUrl,
  label,
  value: id,
}))

type LeadCell = CollectionCellProps<typeof leadsCollection, LeadTotals>

function LeadStageCell({ labels, record, report }: LeadCell) {
  const { archived, editable, id, stageId } = record
  return (
    <SelectProperty
      ariaLabel={labels.columns.stage}
      onValueChange={
        editable && !archived
          ? (value) => {
              if (value) report({ field: 'stageId', id, type: 'edit', value })
            }
          : undefined
      }
      options={leadStages
        .filter((stage) => !stage.inactive || stage.id === stageId)
        .map((stage) => ({
          ...statusAppearance[stage.category],
          label: stage.label,
          value: stage.id,
        }))}
      value={stageId}
      variant="plain"
    />
  )
}

function LeadOriginCell({ labels, record, report }: LeadCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.origin}
      onValueChange={
        record.editable
          ? (next) => {
              const value = leadOrigins.find((origin) => origin === next)
              if (value)
                report({ field: 'origin', id: record.id, type: 'edit', value })
            }
          : undefined
      }
      options={leadOrigins.map((origin) => ({
        label: labels.options.origin[origin],
        value: origin,
      }))}
      value={record.origin}
      variant="plain"
    />
  )
}

function LeadOwnerCell({ labels, record, report, texts }: LeadCell) {
  return (
    <PersonProperty
      ariaLabel={labels.columns.owner}
      onValueChange={
        record.editable
          ? (value) =>
              report({ field: 'ownerId', id: record.id, type: 'edit', value })
          : undefined
      }
      options={ownerOptions}
      placeholder={texts.unassigned}
      value={record.ownerId}
      variant="plain"
    />
  )
}

function LeadValueCell({ locale, record, texts }: LeadCell) {
  if (record.valueCents === null)
    return (
      <Text foreground="muted" size="sm">
        {texts.noValue}
      </Text>
    )
  return (
    <Amount
      className="text-sm"
      format={{ currency: 'BRL', locale }}
      value={record.valueCents / 100}
    />
  )
}

const relatedItems = [
  {
    create: 'createTask',
    icon: ListChecksIcon,
    kind: 'task',
    label: 'tasks',
    view: 'viewTasks',
  },
  {
    create: 'createComment',
    icon: ChatCircleIcon,
    kind: 'comment',
    label: 'comments',
    view: 'viewComments',
  },
  {
    create: 'createDocument',
    icon: FileTextIcon,
    kind: 'document',
    label: 'documents',
    view: 'viewDocuments',
  },
] as const

function LeadCard({
  fields,
  labels,
  onOpen,
  openLabel,
  record,
  report,
  rowMenu,
  texts,
  title,
}: CollectionRecordProps<typeof leadsCollection, LeadTotals>) {
  const { editable, id, ownerId, relatedCounts, summary } = record
  return (
    <KanbanCard interactive={onOpen !== undefined}>
      {onOpen ? (
        <KanbanCardOpenTrigger aria-label={openLabel} onClick={onOpen} />
      ) : null}
      <KanbanCardHeader>
        <KanbanCardTitle className="min-w-0 truncate">{title}</KanbanCardTitle>
        <KanbanCardDescription className="line-clamp-2">
          {summary}
        </KanbanCardDescription>
        {rowMenu ? <KanbanCardAction>{rowMenu}</KanbanCardAction> : null}
      </KanbanCardHeader>
      <KanbanCardBody className="[&_[data-slot=property-icon]]:hidden">
        {fields}
      </KanbanCardBody>
      <KanbanCardFooter>
        <KanbanCardControl className="min-w-0 flex-1">
          {relatedItems.map(({ create, icon: Icon, kind, label, view }) => (
            <Menu key={kind}>
              <MenuTrigger
                render={
                  <KanbanCardActionButton
                    aria-label={texts[label]
                      .replace('{label}', title)
                      .replace('{count}', String(relatedCounts[kind]))}
                  />
                }
              >
                <Icon aria-hidden="true" />
                <span className="tabular-nums">{relatedCounts[kind]}</span>
              </MenuTrigger>
              <MenuPopup align="start">
                <MenuItem
                  onClick={() =>
                    report({
                      event: 'createRelated',
                      payload: { id, kind },
                      type: 'event',
                    })
                  }
                >
                  {texts[create]}
                </MenuItem>
                <MenuItem
                  onClick={() =>
                    report({
                      event: 'viewRelated',
                      payload: { id, kind },
                      type: 'event',
                    })
                  }
                >
                  {texts[view]}
                </MenuItem>
              </MenuPopup>
            </Menu>
          ))}
        </KanbanCardControl>
        <KanbanCardControl className="ml-auto">
          <PersonProperty
            ariaLabel={labels.columns.owner}
            avatarSize="sm"
            display="avatar"
            onValueChange={
              editable
                ? (value) =>
                    report({ field: 'ownerId', id, type: 'edit', value })
                : undefined
            }
            options={ownerOptions}
            placeholder={texts.unassigned}
            value={ownerId}
            variant="plain"
          />
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  )
}

function LeadColumnHeader({
  group: { groupBy, value },
  locale,
  options: totals,
  report,
  texts,
}: CollectionKanbanGroupProps<typeof leadsCollection, LeadTotals>) {
  const total = totals[groupBy][value ?? 'none']
  const stage = leadStages.find(
    ({ id, inactive }) => groupBy === 'stage' && id === value && !inactive,
  )
  return (
    <>
      {total ? (
        <Text className="me-1" foreground="muted" size="xs">
          <Amount format={{ currency: 'BRL', locale }} value={total / 100} />
        </Text>
      ) : null}
      {stage ? (
        <Button
          aria-label={texts.createInStage.replace('{stage}', stage.label)}
          onClick={() =>
            report({ event: 'createInStage', payload: stage.id, type: 'event' })
          }
          size="icon-sm"
          variant="ghost"
        >
          <PlusIcon aria-hidden="true" />
        </Button>
      ) : null}
    </>
  )
}

const leadsParts = defineCollectionParts<typeof leadsCollection, LeadTotals>(
  leadsCollection,
  {
    cells: {
      closeDate: ({ labels, locale, record, texts }) => (
        <DateProperty
          ariaLabel={labels.columns.closeDate}
          isOverdue={record.closeDateOverdue}
          labels={{ fallback: texts.noCloseDate }}
          locale={locale}
          value={record.closeDate}
          variant="plain"
        />
      ),
      company: ({ labels, record, texts }) => (
        <TextProperty
          ariaLabel={labels.columns.company}
          labels={{ fallback: texts.noCompany }}
          value={record.company}
          variant="plain"
        />
      ),
      contact: ({ labels, record, texts }) => (
        <TextProperty
          ariaLabel={labels.columns.contact}
          labels={{ fallback: texts.noContact }}
          value={record.contact}
          variant="plain"
        />
      ),
      nextAction: ({ labels, record, texts }) => (
        <TextProperty
          ariaLabel={labels.columns.nextAction}
          labels={{ fallback: texts.noNextAction }}
          value={record.nextAction}
          variant="plain"
        />
      ),
      nextActionAt: ({ labels, locale, record, texts }) => (
        <DateProperty
          ariaLabel={labels.columns.nextActionAt}
          isOverdue={record.nextActionOverdue}
          labels={{ fallback: texts.noDeadline }}
          locale={locale}
          value={record.nextActionAt}
          variant="plain"
        />
      ),
      origin: LeadOriginCell,
      owner: LeadOwnerCell,
      stage: LeadStageCell,
      title: ({ record }) => <CollectionTitle title={record.title} />,
      value: LeadValueCell,
    },
    icons: {
      archive: ArchiveIcon,
      archived: ArchiveIcon,
      closeDate: propertyIcons.due,
      company: BuildingsIcon,
      contact: AddressBookIcon,
      date: propertyIcons.date,
      move: ArrowsLeftRightIcon,
      nextAction: ArrowRightIcon,
      origin: MegaphoneIcon,
      owner: UserIcon,
      stage: CircleIcon,
      tags: TagIcon,
      value: propertyIcons.amount,
    },
    options: leadTotals(leads),
    records: { kanban: LeadCard, list: CollectionListRow },
    slots: { kanbanGroup: LeadColumnHeader },
  },
)

type CompanyCell = CollectionCellProps<typeof companiesCollection>

function CompanyOwnerCell({ labels, record, report, texts }: CompanyCell) {
  return (
    <PersonProperty
      ariaLabel={labels.columns.owner}
      onValueChange={
        record.archived
          ? undefined
          : (value) =>
              report({ field: 'ownerId', id: record.id, type: 'edit', value })
      }
      options={ownerOptions}
      placeholder={texts.unassigned}
      value={record.ownerId}
      variant="plain"
    />
  )
}

function CompanySectorCell({ labels, record, report, texts }: CompanyCell) {
  return (
    <SelectProperty
      ariaLabel={labels.columns.sector}
      onValueChange={
        record.archived
          ? undefined
          : (value) =>
              report({ field: 'sectorId', id: record.id, type: 'edit', value })
      }
      options={sectors.map(({ id, label }) => ({ label, value: id }))}
      placeholder={texts.noSector}
      value={record.sectorId}
      variant="plain"
    />
  )
}

const companiesParts = defineCollectionParts(companiesCollection, {
  cells: {
    address: ({ labels, record, texts }: CompanyCell) => (
      <TextProperty
        ariaLabel={labels.columns.address}
        labels={{ fallback: texts.noAddress }}
        value={record.address}
        variant="plain"
      />
    ),
    document: ({ labels, record, texts }: CompanyCell) => (
      <TextProperty
        ariaLabel={labels.columns.document}
        copyable
        labels={{ copy: texts.copyDocument, fallback: texts.noDocument }}
        value={record.document}
        variant="plain"
      />
    ),
    linkedin: ({ labels, record, texts }: CompanyCell) => (
      <TextProperty
        ariaLabel={labels.columns.linkedin}
        copyable
        labels={{ copy: texts.copyLinkedin, fallback: texts.noLinkedin }}
        value={record.linkedin}
        variant="plain"
      />
    ),
    name: ({ record, texts }: CompanyCell) => (
      <ContactName
        archived={record.archived ? texts.archived : null}
        name={record.name}
      />
    ),
    owner: CompanyOwnerCell,
    phone: ({ labels, record, texts }: CompanyCell) => (
      <TextProperty
        ariaLabel={labels.columns.phone}
        copyable
        labels={{ copy: texts.copyPhone, fallback: texts.noPhone }}
        value={record.phone}
        variant="plain"
      />
    ),
    sector: CompanySectorCell,
    website: ({ labels, record, texts }: CompanyCell) => (
      <TextProperty
        ariaLabel={labels.columns.website}
        copyable
        labels={{ copy: texts.copyWebsite, fallback: texts.noWebsite }}
        value={record.website}
        variant="plain"
      />
    ),
  },
  icons: {
    address: propertyIcons.location,
    archive: ArchiveIcon,
    archived: ArchiveIcon,
    link: propertyIcons.link,
    owner: UserIcon,
    phone: propertyIcons.phone,
    sector: FactoryIcon,
    tags: TagIcon,
    unarchive: BoxArrowUpIcon,
  },
})

/** The people, the leads and the companies of a CRM, each in the collection a sales team works from. */
const meta = preview.meta({
  component: Collection as ComponentType<{ locale?: string }>,
  decorators: [
    (Story) => (
      <div className="h-[calc(100dvh-2rem)]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 800 } },
    layout: 'padded',
  },
  title: 'Blocks/Data/CRM',
})

/** For the people of a CRM, with how to reach each one, the company they work at and their job title. */
export const Crm1 = meta
  .type<{ args: CollectionProps<typeof peopleCollection> }>()
  .story({
    args: {
      catalogs: { tags: contactTags },
      definition: peopleCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: peopleParts,
      records: people,
      savedViews: contactSavedViews,
    },
    name: 'Crm1',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, changeState, shown } = useCrmRecords(
        peopleCollection,
        args.records,
        peopleRules,
        contactSavedViews,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            changeState(next, change)
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })

/** For a sales pipeline moved by hand, on a board by stage with the value of each column, in a table or in a list. */
export const Crm2 = meta
  .type<{ args: CollectionProps<typeof leadsCollection, LeadTotals> }>()
  .story({
    args: {
      definition: leadsCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: leadsParts,
      records: leads,
      savedViews: leadSavedViews,
    },
    name: 'Crm2',
    parameters: { docs: { source: { inlineLimit: 1200 } } },
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, changeState, setRecords, shown } = useCrmRecords(
        leadsCollection,
        args.records,
        leadsRules,
        leadSavedViews,
      )
      const addRelated = (id: string, kind: keyof Lead['relatedCounts']) =>
        setRecords((current) =>
          current.map((lead) => {
            const { relatedCounts } = lead
            const count = relatedCounts[kind] + 1
            return lead.id === id
              ? { ...lead, relatedCounts: { ...relatedCounts, [kind]: count } }
              : lead
          }),
        )
      const isInactive = (stageId: string | null) =>
        leadStages.some(({ id, inactive }) => inactive && id === stageId)
      return (
        <Collection
          {...args}
          {...shown}
          catalogs={leadCatalogs(shown.records)}
          onAction={(action) => {
            if (action.type === 'move' && isInactive(action.to)) return
            if (action.type === 'event' && action.event === 'createRelated')
              addRelated(action.payload.id, action.payload.kind)
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            changeState(next, change)
            onStateChange?.(next, change)
          }}
          parts={{ ...leadsParts, options: leadTotals(shown.records) }}
        />
      )
    },
  })

/** For the companies of a CRM, with the site, the owner and the industry of each one, changed in the row or for the selected ones. */
export const Crm4 = meta
  .type<{ args: CollectionProps<typeof companiesCollection> }>()
  .story({
    args: {
      catalogs: { owners: crmOwners, sectors, tags: contactTags },
      definition: companiesCollection,
      locale: 'pt-BR',
      onAction: fn(),
      onStateChange: fn(),
      parts: companiesParts,
      records: companies,
      savedViews: contactSavedViews,
    },
    name: 'Crm4',
    render: function Render({ onAction, onStateChange, ...args }) {
      const { apply, changeState, shown } = useCrmRecords(
        companiesCollection,
        args.records,
        companiesRules,
        contactSavedViews,
      )
      return (
        <Collection
          {...args}
          {...shown}
          onAction={(action) => {
            apply(action)
            onAction?.(action)
          }}
          onStateChange={(next, change) => {
            changeState(next, change)
            onStateChange?.(next, change)
          }}
        />
      )
    },
  })
