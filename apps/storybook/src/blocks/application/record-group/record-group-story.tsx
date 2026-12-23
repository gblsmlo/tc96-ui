import type { ArgTypes, Decorator } from '@storybook/react-vite'
import type { RecordGroupFilterValues } from '@tc96/patterns'
import { type ComponentType, type ReactElement, useState } from 'react'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import { recordGroupLabels } from '../../../vocabulary/pt-br/blocks/application/record-group/shared.ts'

export const recordGroupDecorators: Decorator[] = [
  (Story) => (
    <div className="w-105 max-w-full">
      <Story />
    </div>
  ),
]

export const recordGroupArgs = {
  actionsAlign: 'between',
  collapsible: true,
  defaultOpen: true,
  displayLabels: ptBRPropertyLabels,
  error: '',
  labels: recordGroupLabels,
  loading: false,
  locale: 'pt-BR',
  onFilterValuesChange: fn(),
  onOpenChange: fn(),
  onSortChange: fn(),
  onValueChange: fn(),
  variant: 'plain',
} as const

export const recordGroupArgTypes: Partial<ArgTypes> = {
  actionsAlign: { control: 'inline-radio', options: ['between', 'start'] },
  calendarLocale: { control: false },
  displayLabels: { control: false },
  error: { control: 'text' },
  schema: { control: false },
  variant: { control: 'inline-radio', options: ['plain', 'card', 'inset'] },
}

interface StatefulArgs {
  defaultOpen?: boolean
  error?: string
  onFilterValuesChange?: (values: RecordGroupFilterValues) => void
  onSortChange?: (value: string) => void
  onValueChange?: (next: unknown, details: unknown) => void
  schema: { readonly sortOptions?: readonly { readonly value: string }[] }
  value?: unknown
}

interface StatefulRecordGroupProps<P extends object> {
  args: P
  block: ComponentType<P>
}

/** Mounts the block with its value, filters and sort kept in state. */
export function StatefulRecordGroup<P extends object>({
  args,
  block,
}: StatefulRecordGroupProps<P>): ReactElement {
  const stateful = args as unknown as StatefulArgs
  return (
    <Stateful
      args={stateful}
      block={block as unknown as ComponentType<StatefulArgs>}
      key={`${JSON.stringify(stateful.value)}-${stateful.defaultOpen}`}
    />
  )
}

function Stateful({
  args,
  block: Block,
}: StatefulRecordGroupProps<StatefulArgs>) {
  const [value, setValue] = useState(args.value)
  const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>({})
  const [sortValue, setSortValue] = useState(
    args.schema.sortOptions?.[0]?.value,
  )
  const props = {
    ...args,
    error: args.error || undefined,
    filterValues,
    onFilterValuesChange: (next: RecordGroupFilterValues) => {
      setFilterValues(next)
      args.onFilterValuesChange?.(next)
    },
    onSortChange: (next: string) => {
      setSortValue(next)
      args.onSortChange?.(next)
    },
    onValueChange: (next: unknown, details: unknown) => {
      setValue(next)
      args.onValueChange?.(next, details)
    },
    sortValue,
    value,
  }

  return <Block {...props} />
}
