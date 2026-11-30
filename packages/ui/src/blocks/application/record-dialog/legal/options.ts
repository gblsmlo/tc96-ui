import type { PropertyOption } from '@tc96/ui/patterns/properties/core'
import type {
  LegalRecordDialogFieldId,
  LegalRecordDialogFormId,
  LegalRecordDialogInstance,
  LegalRecordDialogKind,
  LegalRecordDialogLabels,
  LegalRecordDialogOption,
  LegalRecordDialogPerson,
  LegalRecordDialogPole,
  LegalRecordDialogProps,
  LegalRecordDialogSource,
  LegalRecordDialogValues,
} from './types'

export interface LegalRecordDialogCatalogs {
  actions: readonly PropertyOption[]
  clients: readonly LegalRecordDialogPerson[]
  contracts: readonly PropertyOption[]
  divisions: readonly string[]
  instances: readonly PropertyOption[]
  matterPhases: readonly PropertyOption[]
  owners: readonly LegalRecordDialogPerson[]
  partyPoles: readonly PropertyOption[]
  partyRoles: readonly PropertyOption[]
  phases: readonly PropertyOption[]
  poles: readonly PropertyOption[]
  subjects: readonly PropertyOption[]
  venues: readonly string[]
}

export const legalRecordDialogInstances: readonly LegalRecordDialogInstance[] =
  ['first', 'second', 'superior', 'stf', 'other']

export const legalRecordDialogPoles: readonly LegalRecordDialogPole[] = [
  'plaintiff',
  'defendant',
]

export const emptyLegalRecordDialogValues: LegalRecordDialogValues = {
  action: null,
  client: null,
  contract: null,
  description: null,
  division: null,
  instance: 'first',
  monitor: true,
  number: null,
  owner: null,
  parties: [],
  phase: null,
  pole: 'plaintiff',
  subject: null,
  title: null,
  tribunal: null,
  venue: null,
}

export function toPropertyOptions(
  options: readonly LegalRecordDialogOption[] | undefined,
): readonly PropertyOption[] {
  return (options ?? []).map(({ id, label }) => ({ label, value: id }))
}

export function createLegalRecordDialogCatalogs(
  props: Pick<
    LegalRecordDialogProps,
    | 'actions'
    | 'clients'
    | 'contracts'
    | 'divisions'
    | 'matterPhases'
    | 'owners'
    | 'phases'
    | 'subjects'
    | 'venues'
  >,
  labels: LegalRecordDialogLabels,
): LegalRecordDialogCatalogs {
  return {
    actions: toPropertyOptions(props.actions),
    clients: props.clients,
    contracts: toPropertyOptions(props.contracts),
    divisions: props.divisions ?? [],
    instances: legalRecordDialogInstances.map((value) => ({
      label: labels.instances[value],
      value,
    })),
    matterPhases: toPropertyOptions(props.matterPhases ?? props.phases),
    owners: props.owners,
    partyPoles: (['plaintiff', 'defendant', 'third_party'] as const).map(
      (value) => ({ label: labels.partyPoles[value], value }),
    ),
    partyRoles: (['client', 'opposing'] as const).map((value) => ({
      label: labels.parties.roles[value],
      value,
    })),
    phases: toPropertyOptions(props.phases),
    poles: legalRecordDialogPoles.map((value) => ({
      label: labels.poles[value],
      value,
    })),
    subjects: toPropertyOptions(props.subjects),
    venues: props.venues ?? [],
  }
}

export function resolveLegalRecordDialogForm(
  kind: LegalRecordDialogKind,
  source: LegalRecordDialogSource,
): LegalRecordDialogFormId {
  if (kind === 'matter') return 'matter'
  if (source === 'origin') return 'origin'
  if (source === 'oab' || source === 'number') return source
  return 'lawsuit'
}

export function isFilled(
  values: LegalRecordDialogValues,
  id: LegalRecordDialogFieldId | 'title',
) {
  const value = values[id]
  if (typeof value === 'boolean') return true
  if (typeof value === 'string') return value.trim() !== ''
  return value !== null
}
