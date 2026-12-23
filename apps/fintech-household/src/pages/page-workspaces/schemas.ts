import { defineRecordDialog } from '@tc96/ui/web'
import type { SplitInput } from '../../api/settings.ts'
import type { Person, Split, SplitMode } from '../../domain/types.ts'
import { splitModeLabels } from '../../vocabulary.ts'

export const nameSchema = defineRecordDialog({
  defaults: [],
  headline: {
    title: { label: 'Nome', placeholder: 'Nome', required: true },
  },
  key: 'workspace-name',
  properties: [],
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    submit: 'Salvar',
    submitting: 'Salvando',
    title: 'Renomear',
    titleRequired: 'Informe um nome.',
  },
})

const joinsKey = (personId: string) => `joins:${personId}`
const incomeKey = (personId: string) => `income:${personId}`

type Members = readonly Pick<Person, 'id' | 'name'>[]

const firstName = (name: string) => name.split(' ')[0]

export const splitSchema = (members: Members) => {
  const properties = [
    {
      id: 'mode',
      kind: 'select' as const,
      label: 'Divisão',
      options: (Object.keys(splitModeLabels) as SplitMode[]).map((value) => ({
        label: splitModeLabels[value],
        value,
      })),
    },
    // The label column of the dialog is narrow, so people go by their first name.
    ...members.flatMap(({ id, name }) => [
      {
        id: joinsKey(id),
        kind: 'toggle' as const,
        label: `${firstName(name)} divide`,
      },
      {
        id: incomeKey(id),
        kind: 'money' as const,
        label: `Renda de ${firstName(name)}`,
        min: 0,
        visibleWhen: { equals: true, property: joinsKey(id) } as const,
      },
    ]),
  ]
  return defineRecordDialog({
    defaults: properties.map(({ id }) => id),
    key: 'home-split',
    properties,
    texts: {
      cancel: 'Cancelar',
      close: 'Fechar',
      emptyValue: 'Sem {property}',
      issues: { range: 'A renda não pode ser negativa.' },
      submit: 'Salvar divisão',
      submitting: 'Salvando',
      title: 'Divisão das despesas',
    },
  })
}

type SplitValues = Readonly<Record<string, unknown>>

export const splitValuesOf = (
  { mode, shares }: Split,
  members: Members,
): Record<string, SplitMode | boolean | number | null> => ({
  mode,
  ...Object.fromEntries(
    members.flatMap(({ id }) => {
      const share = shares.find(({ personId }) => personId === id)
      return [
        [joinsKey(id), Boolean(share)],
        [incomeKey(id), share?.incomeCents ?? null],
      ]
    }),
  ),
})

export const splitInputOf = (
  values: SplitValues,
  members: Members,
): SplitInput => ({
  mode: values.mode as SplitMode,
  shares: members
    .filter(({ id }) => values[joinsKey(id)] === true)
    .map(({ id }) => ({
      incomeCents: (values[incomeKey(id)] as number | null) ?? null,
      personId: id,
    })),
})

const percent = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 0,
  style: 'percent',
})

/** The part of each person, as a percentage of the expenses of the home. */
export function sharePreview({ mode, shares }: SplitInput) {
  const weights = shares.map(({ incomeCents }) =>
    mode === 'equal' ? 1 : (incomeCents ?? 0),
  )
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  return shares.map(({ personId }, index) => ({
    part: total ? percent.format((weights[index] ?? 0) / total) : '—',
    personId,
  }))
}
