'use client'

import {
  AddressBookIcon,
  ArchiveIcon,
  ArrowClockwiseIcon,
  BellIcon,
  BoxArrowUpIcon,
  BriefcaseIcon,
  BuildingsIcon,
  CalendarCheckIcon,
  CalendarXIcon,
  CaretDownIcon,
  ClockCounterClockwiseIcon,
  CoinsIcon,
  HandshakeIcon,
  HashIcon,
  HourglassIcon,
  ListBulletsIcon,
  QuotesIcon,
  ScalesIcon,
  StackIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  defineStatusAppearance,
  propertyIcons,
} from '@tc96/primitives/lib/vocabulary'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import {
  type CollectionPartsInput,
  type CollectionSlotProps,
  defineCollectionParts,
} from '@tc96/patterns/collection/parts'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { DataCollectionToolbarButton } from '../shared/collection/data-collection-toolbar-button'
import {
  LegalAmountField,
  LegalClientsCell,
  LegalDateField,
  LegalKanbanCard,
  LegalNumberCell,
  LegalOwnerCell,
  LegalPeopleField,
  LegalStageField,
  type LegalStageOption,
  LegalTagsCell,
  LegalTextField,
  LegalTitleCell,
  LegalToneTextField,
} from './legal-cells'
import {
  legalClientStatuses,
  legalContractStatuses,
  legalDeadlineStatuses,
  legalFeeStatuses,
  legalMatterKinds,
  legalMatterTakesPhase,
  legalMonitoringStates,
  legalMonitoringTakesState,
} from './legal-options'
import { legalViews } from './legal-views'
import type { LegalPartsOptions } from './types'

const legalIcons = {
  amount: propertyIcons.amount,
  archive: ArchiveIcon,
  archived: BoxArrowUpIcon,
  area: StackIcon,
  billing: CoinsIcon,
  case: propertyIcons.case,
  client: propertyIcons.client,
  contact: AddressBookIcon,
  contract: propertyIcons.contract,
  counterparty: HandshakeIcon,
  court: BuildingsIcon,
  date: propertyIcons.date,
  daysLeft: HourglassIcon,
  error: WarningCircleIcon,
  excerpt: QuotesIcon,
  fatalDate: CalendarXIcon,
  instance: BriefcaseIcon,
  internalDate: CalendarCheckIcon,
  lastChecked: ClockCounterClockwiseIcon,
  movement: ListBulletsIcon,
  number: HashIcon,
  person: propertyIcons.person,
  phase: propertyIcons.phase,
  pole: ScalesIcon,
  retry: ArrowClockwiseIcon,
  situation: ArchiveIcon,
  status: propertyIcons.status,
  tags: propertyIcons.tags,
  type: propertyIcons.type,
  unarchive: BoxArrowUpIcon,
  unread: BellIcon,
}

const defaultOptions: LegalPartsOptions = { currency: 'BRL', phases: [] }

type CellsOf<D> = CollectionPartsInput<D, LegalPartsOptions>['cells']

const deadlineAppearance = defineStatusAppearance({
  cancelled: 'canceled',
  done: 'done',
  drafting: 'drafting',
  filed: 'filed',
  missed: 'lost',
  no_action: 'noAction',
  open: 'open',
  proposed: 'proposed',
})

const contractAppearance = defineStatusAppearance({
  draft: 'draft',
  expired: 'expired',
  review: 'in-review',
  signed: 'signed',
})

const clientAppearance = defineStatusAppearance({
  active: 'active',
  defaulting: 'defaulting',
  inactive: 'inactive',
  prospect: 'prospect',
})

const feeAppearance = defineStatusAppearance({
  active: 'active',
  closed: 'closed',
})

const monitoringAppearance = defineStatusAppearance({
  active: 'active',
  failed: 'failed',
  off: 'off',
})

const stageOptions = <T extends string>(
  statuses: readonly T[],
  labels: Readonly<Record<T, string>>,
  appearance: Readonly<Record<T, Omit<LegalStageOption, 'id' | 'label'>>>,
): LegalStageOption<T>[] =>
  statuses.map((id) => ({ ...appearance[id], id, label: labels[id] }))

const stageColumns = (stage: string) => ({ owner: 'owner', stage })

const mattersCells = {
  title: LegalTitleCell,
  kind: ({ record, texts }) => (
    <LegalTextField value={texts.kinds[record.kind]} />
  ),
  number: LegalNumberCell,
  phase: ({ labels, options, record, report }) => (
    <LegalStageField
      label={labels.columns.phase}
      onChange={
        record.readOnly
          ? undefined
          : (value) =>
              report({ field: 'phaseId', id: record.id, type: 'edit', value })
      }
      options={options.phases.filter((phase) =>
        legalMatterTakesPhase(record, phase),
      )}
      value={record.phaseId}
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  deadline: ({ record }) => <LegalToneTextField value={record.nextDeadline} />,
  area: ({ record, texts }) => (
    <LegalTextField value={record.area ? texts.areas[record.area] : null} />
  ),
  court: ({ record }) => <LegalTextField value={record.court} />,
  instance: ({ record }) => <LegalTextField value={record.instance} />,
  pole: ({ labels, record }) => (
    <LegalTextField
      value={record.pole ? labels.options.pole[record.pole] : null}
    />
  ),
  tags: LegalTagsCell,
} satisfies CellsOf<typeof legalViews.matters>

function LegalMattersCreate({
  report,
  state,
  texts,
}: CollectionSlotProps<typeof legalViews.matters, LegalPartsOptions>) {
  const { view } = state
  if (view === 'lawsuit' || view === 'matter')
    return (
      <DataCollectionToolbarButton
        onClick={() => report({ option: view, type: 'create' })}
        variant="default"
      >
        {texts.createKinds[view]}
      </DataCollectionToolbarButton>
    )
  return (
    <Menu>
      <MenuTrigger
        aria-label={texts.createName}
        render={<ToolbarButton render={<Button type="button" />} />}
      >
        {texts.createMenu}
        <CaretDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {legalMatterKinds.map((kind) => (
          <MenuItem
            key={kind}
            onClick={() => report({ option: kind, type: 'create' })}
          >
            <span className="grid gap-0.5">
              <span>{texts.kinds[kind]}</span>
              <span className="text-muted-foreground text-xs">
                {texts.kindHints[kind]}
              </span>
            </span>
          </MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

const mattersParts = defineCollectionParts<
  typeof legalViews.matters,
  LegalPartsOptions
>(legalViews.matters, {
  cells: mattersCells,
  icons: legalIcons,
  options: defaultOptions,
  records: {
    kanban: (props) => (
      <LegalKanbanCard
        {...props}
        cells={mattersCells}
        groupColumns={{ ...stageColumns('phase'), kind: 'kind' }}
      />
    ),
  },
  slots: { toolbarEnd: LegalMattersCreate },
})

const deadlinesCells = {
  title: LegalTitleCell,
  lawsuit: ({ record }) => <LegalTextField value={record.lawsuitTitle} />,
  number: LegalNumberCell,
  status: ({ labels, record, report }) => (
    <LegalStageField
      label={labels.columns.status}
      onChange={
        record.readOnly
          ? undefined
          : (value) =>
              report({ field: 'status', id: record.id, type: 'edit', value })
      }
      options={stageOptions(
        legalDeadlineStatuses,
        labels.options.stage,
        deadlineAppearance,
      )}
      value={record.status}
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  fatalDate: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.fatalDate}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.fatalDate}
    />
  ),
  internalDate: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.internalDate}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.internalDate}
    />
  ),
  daysLeft: ({ record }) => <LegalToneTextField value={record.daysLeft} />,
  kind: ({ record }) => <LegalTextField value={record.kind} />,
} satisfies CellsOf<typeof legalViews.deadlines>

const deadlinesParts = defineCollectionParts<
  typeof legalViews.deadlines,
  LegalPartsOptions
>(legalViews.deadlines, {
  cells: deadlinesCells,
  icons: legalIcons,
  options: defaultOptions,
  records: {
    kanban: (props) => (
      <LegalKanbanCard
        {...props}
        cells={deadlinesCells}
        groupColumns={stageColumns('status')}
      />
    ),
  },
})

const publicationsParts = defineCollectionParts<
  typeof legalViews.publications,
  LegalPartsOptions
>(legalViews.publications, {
  cells: {
    title: LegalTitleCell,
    lawsuit: ({ record }) => <LegalTextField value={record.lawsuitTitle} />,
    number: LegalNumberCell,
    tribunal: ({ record }) => <LegalTextField value={record.tribunal} />,
    availableOn: ({ labels, locale, record, texts, timeZone }) => (
      <LegalDateField
        label={labels.columns.availableOn}
        locale={locale}
        texts={texts}
        timeZone={timeZone}
        value={record.availableOn}
      />
    ),
    excerpt: ({ record }) => <LegalTextField value={record.excerpt} />,
    lawyers: ({ labels, record }) => (
      <LegalPeopleField label={labels.columns.lawyers} names={record.lawyers} />
    ),
    wait: ({ record }) => <LegalTextField value={record.wait} />,
  },
  icons: legalIcons,
  options: defaultOptions,
})

const monitoringCells = {
  title: LegalTitleCell,
  number: LegalNumberCell,
  state: ({ labels, record, report }) => (
    <LegalStageField
      label={labels.columns.state}
      onChange={
        record.readOnly
          ? undefined
          : (value) =>
              report({ field: 'state', id: record.id, type: 'edit', value })
      }
      options={stageOptions(
        legalMonitoringStates,
        labels.options.stage,
        monitoringAppearance,
      ).filter((option) => legalMonitoringTakesState(record, option.id))}
      value={record.state}
    />
  ),
  lastChecked: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.lastChecked}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.lastCheckedAt}
      withTime
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  court: ({ record }) => <LegalTextField value={record.court} />,
  retryAt: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.retryAt}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.retryAt}
      withTime
    />
  ),
  lastError: ({ record }) => <LegalTextField value={record.lastError} />,
  lastMovement: ({ record }) => <LegalTextField value={record.lastMovement} />,
  unread: ({ record }) => (
    <LegalTextField value={record.unreadMovements || null} />
  ),
} satisfies CellsOf<typeof legalViews.monitoring>

const monitoringParts = defineCollectionParts<
  typeof legalViews.monitoring,
  LegalPartsOptions
>(legalViews.monitoring, {
  cells: monitoringCells,
  icons: legalIcons,
  options: defaultOptions,
  records: {
    kanban: (props) => (
      <LegalKanbanCard
        {...props}
        cells={monitoringCells}
        groupColumns={stageColumns('state')}
      />
    ),
  },
})

const contractsCells = {
  title: LegalTitleCell,
  code: ({ labels, record, texts }) => (
    <LegalNumberCell
      labels={{ columns: { number: labels.columns.code } }}
      record={{ number: record.code }}
      texts={texts}
    />
  ),
  status: ({ labels, record, report }) => (
    <LegalStageField
      label={labels.columns.status}
      onChange={
        record.readOnly
          ? undefined
          : (value) =>
              report({ field: 'status', id: record.id, type: 'edit', value })
      }
      options={stageOptions(
        legalContractStatuses,
        labels.options.stage,
        contractAppearance,
      )}
      value={record.status}
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  counterparty: ({ record }) => <LegalTextField value={record.counterparty} />,
  type: ({ record, texts }) => (
    <LegalTextField
      value={record.type ? texts.contractTypes[record.type] : null}
    />
  ),
  endsOn: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.endsOn}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.endsOn}
    />
  ),
  amount: ({ locale, options, record }) => (
    <LegalAmountField
      currency={options.currency}
      locale={locale}
      value={record.amountCents}
    />
  ),
} satisfies CellsOf<typeof legalViews.contracts>

const contractsParts = defineCollectionParts<
  typeof legalViews.contracts,
  LegalPartsOptions
>(legalViews.contracts, {
  cells: contractsCells,
  icons: legalIcons,
  options: defaultOptions,
  records: {
    kanban: (props) => (
      <LegalKanbanCard
        {...props}
        cells={contractsCells}
        groupColumns={stageColumns('status')}
      />
    ),
  },
})

const feesCells = {
  title: LegalTitleCell,
  status: ({ labels, record, report }) => (
    <LegalStageField
      label={labels.columns.status}
      onChange={
        record.readOnly
          ? undefined
          : (value) =>
              report({ field: 'status', id: record.id, type: 'edit', value })
      }
      options={stageOptions(
        legalFeeStatuses,
        labels.options.stage,
        feeAppearance,
      )}
      value={record.status}
    />
  ),
  clients: LegalClientsCell,
  owner: LegalOwnerCell,
  billingModel: ({ record, texts }) => (
    <LegalTextField
      value={
        record.billingModel ? texts.billingModels[record.billingModel] : null
      }
    />
  ),
  amount: ({ locale, options, record }) => (
    <LegalAmountField
      currency={options.currency}
      locale={locale}
      value={record.amountCents}
    />
  ),
} satisfies CellsOf<typeof legalViews.fees>

const feesParts = defineCollectionParts<
  typeof legalViews.fees,
  LegalPartsOptions
>(legalViews.fees, {
  cells: feesCells,
  icons: legalIcons,
  options: defaultOptions,
  records: {
    kanban: (props) => (
      <LegalKanbanCard
        {...props}
        cells={feesCells}
        groupColumns={stageColumns('status')}
      />
    ),
  },
})

const clientsCells = {
  title: LegalTitleCell,
  status: ({ labels, record, report }) => (
    <LegalStageField
      label={labels.columns.status}
      onChange={
        record.readOnly
          ? undefined
          : (value) =>
              report({ field: 'status', id: record.id, type: 'edit', value })
      }
      options={stageOptions(
        legalClientStatuses,
        labels.options.stage,
        clientAppearance,
      )}
      value={record.status}
    />
  ),
  owner: LegalOwnerCell,
  kind: ({ record, texts }) => (
    <LegalTextField value={texts.clientKinds[record.kind]} />
  ),
  contact: ({ record }) =>
    record.contact ? (
      <span className="grid min-w-0">
        <span className="truncate">{record.contact.name}</span>
        <span className="truncate text-muted-foreground">
          {record.contact.email}
        </span>
      </span>
    ) : null,
  cases: ({ record }) => (
    <span className="tabular-nums">{record.activeCases}</span>
  ),
  contracts: ({ record }) => (
    <span className="tabular-nums">{record.contracts}</span>
  ),
  since: ({ labels, locale, record, texts, timeZone }) => (
    <LegalDateField
      label={labels.columns.since}
      locale={locale}
      texts={texts}
      timeZone={timeZone}
      value={record.clientSince}
    />
  ),
} satisfies CellsOf<typeof legalViews.clients>

const clientsParts = defineCollectionParts<
  typeof legalViews.clients,
  LegalPartsOptions
>(legalViews.clients, {
  cells: clientsCells,
  icons: legalIcons,
  options: defaultOptions,
  records: {
    kanban: (props) => (
      <LegalKanbanCard
        {...props}
        cells={clientsCells}
        groupColumns={stageColumns('status')}
      />
    ),
  },
})

export const legalParts = {
  clients: clientsParts,
  contracts: contractsParts,
  deadlines: deadlinesParts,
  fees: feesParts,
  matters: mattersParts,
  monitoring: monitoringParts,
  publications: publicationsParts,
}
