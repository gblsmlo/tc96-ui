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
import type { CollectionPartsInput } from '@tc96/patterns/collection/parts'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import type { LegalStageOption } from './legal-cells'
import type { LegalPartsOptions } from './types'

export const legalIcons = {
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

export const legalDefaultOptions: LegalPartsOptions = {
  currency: 'BRL',
  phases: [],
}

export type LegalCellsOf<D> = CollectionPartsInput<
  D,
  LegalPartsOptions
>['cells']

export const legalStageOptions = <T extends string>(
  statuses: readonly T[],
  labels: Readonly<Record<T, string>>,
  appearance: Readonly<Record<T, Omit<LegalStageOption, 'id' | 'label'>>>,
): LegalStageOption<T>[] =>
  statuses.map((id) => ({ ...appearance[id], id, label: labels[id] }))

export const legalStageColumns = (stage: string) => ({ owner: 'owner', stage })
