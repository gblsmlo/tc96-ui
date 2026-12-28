import type { PropertyOption } from '@tc96/patterns/properties/core'
import type {
  RecordDialogLegal1FieldId,
  RecordDialogLegal1FormId,
  RecordDialogLegal1Instance,
  RecordDialogLegal1Kind,
  RecordDialogLegal1Labels,
  RecordDialogLegal1Option,
  RecordDialogLegal1Person,
  RecordDialogLegal1Pole,
  RecordDialogLegal1Props,
  RecordDialogLegal1Source,
  RecordDialogLegal1Values,
} from './types'

export interface RecordDialogLegal1Catalogs {
  actions: readonly PropertyOption[]
  clients: readonly RecordDialogLegal1Person[]
  contracts: readonly PropertyOption[]
  divisions: readonly string[]
  instances: readonly PropertyOption[]
  matterPhases: readonly PropertyOption[]
  owners: readonly RecordDialogLegal1Person[]
  partyPoles: readonly PropertyOption[]
  partyRoles: readonly PropertyOption[]
  phases: readonly PropertyOption[]
  poles: readonly PropertyOption[]
  subjects: readonly PropertyOption[]
  venues: readonly string[]
}

export const recordDialogLegal1Instances: readonly RecordDialogLegal1Instance[] =
  ['first', 'second', 'superior', 'stf', 'other']

export const recordDialogLegal1Poles: readonly RecordDialogLegal1Pole[] = [
  'plaintiff',
  'defendant',
]

export const emptyRecordDialogLegal1Values: RecordDialogLegal1Values = {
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
  options: readonly RecordDialogLegal1Option[] | undefined,
): readonly PropertyOption[] {
  return (options ?? []).map(({ id, label }) => ({ label, value: id }))
}

export function createRecordDialogLegal1Catalogs(
  props: Pick<
    RecordDialogLegal1Props,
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
  labels: RecordDialogLegal1Labels,
): RecordDialogLegal1Catalogs {
  return {
    actions: toPropertyOptions(props.actions),
    clients: props.clients,
    contracts: toPropertyOptions(props.contracts),
    divisions: props.divisions ?? [],
    instances: recordDialogLegal1Instances.map((value) => ({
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
    poles: recordDialogLegal1Poles.map((value) => ({
      label: labels.poles[value],
      value,
    })),
    subjects: toPropertyOptions(props.subjects),
    venues: props.venues ?? [],
  }
}

export function resolveRecordDialogLegal1Form(
  kind: RecordDialogLegal1Kind,
  source: RecordDialogLegal1Source,
): RecordDialogLegal1FormId {
  if (kind === 'matter') return 'matter'
  if (source === 'origin') return 'origin'
  if (source === 'oab' || source === 'number') return source
  return 'lawsuit'
}

/** The text of a picked value: the label of its option, or the value itself when it was typed. */
export function catalogLabel(
  catalog: RecordDialogLegal1Catalogs[keyof RecordDialogLegal1Catalogs],
  value: string,
): string {
  const option = catalog.find(
    (item) => typeof item !== 'string' && item.value === value,
  )
  return typeof option === 'object' ? option.label : value
}

export function isFilled(
  values: RecordDialogLegal1Values,
  id: RecordDialogLegal1FieldId | 'title',
) {
  const value = values[id]
  if (typeof value === 'boolean') return true
  if (typeof value === 'string') return value.trim() !== ''
  return value !== null
}
