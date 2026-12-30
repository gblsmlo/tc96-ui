import {
  type DomainState,
  domainStateCategory,
  type PriorityLevel,
  priorityLabels,
  type StatusCategory,
  stateLabels,
  statusLabels,
} from '@tc96/primitives/lib/vocabulary'

export function statusSchemaOptions<const V extends StatusCategory>(
  values: readonly V[],
) {
  return values.map((value) => ({
    appearance: { kind: 'status', value },
    label: statusLabels[value],
    value,
  })) as readonly {
    readonly appearance: { readonly kind: 'status'; readonly value: V }
    readonly label: string
    readonly value: V
  }[]
}

export function stateSchemaOptions<const V extends DomainState>(
  values: readonly V[],
) {
  return values.map((value) => ({
    appearance: { kind: 'status', value: domainStateCategory[value] },
    label: stateLabels[value],
    value,
  })) as readonly {
    readonly appearance: { readonly kind: 'status'; readonly value: string }
    readonly label: string
    readonly value: V
  }[]
}

export function prioritySchemaOptions<const V extends PriorityLevel>(
  values: readonly V[],
) {
  return values.map((value) => ({
    appearance: { kind: 'priority', value },
    label: priorityLabels[value],
    value,
  })) as readonly {
    readonly appearance: { readonly kind: 'priority'; readonly value: V }
    readonly label: string
    readonly value: V
  }[]
}

/** The state of money that arrived, with the value the finance records give it. */
export const settledOption = {
  appearance: { kind: 'status', value: domainStateCategory.paid },
  label: stateLabels.paid,
  value: 'settled',
} as const
