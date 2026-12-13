import type { FlowRunStatus, FlowStepType } from '../canvas/core'

/** A labeled group of step types. */
export interface FlowStepGroup {
  label: string
  types: FlowStepType[]
}

/** Texts of `FlowStepLibrary`. */
export interface FlowStepLibraryLabels {
  title: string
  hint: string
  empty: string
}

/** Texts of `FlowRunCard`. */
export interface FlowRunCardLabels {
  statuses: Record<FlowRunStatus, string>
  summary: string
  title: string
}

/** Default pt-BR texts of `FlowStepLibrary`. */
export const defaultFlowStepLibraryLabels: FlowStepLibraryLabels = {
  empty: 'Nenhum passo disponível',
  hint: 'Arraste um passo para o canvas ou clique para adicionar',
  title: 'Passos',
}

/** Default pt-BR texts of `FlowRunCard`. */
export const defaultFlowRunCardLabels: FlowRunCardLabels = {
  statuses: {
    failed: 'Falhou',
    idle: 'Pronta',
    'not-run': 'Não executada',
    running: 'Executando',
    skipped: 'Ignorada',
    success: 'Concluída',
  },
  summary: '{completed} de {total} passos concluídos',
  title: 'Última execução',
}

/** Groups step types by their `group`, in order of first appearance. */
export function groupStepTypes(
  types: readonly FlowStepType[],
): FlowStepGroup[] {
  const groups = new Map<string, FlowStepType[]>()
  for (const type of types) {
    const bucket = groups.get(type.group)
    if (bucket) bucket.push(type)
    else groups.set(type.group, [type])
  }
  return [...groups].map(([label, grouped]) => ({ label, types: grouped }))
}
