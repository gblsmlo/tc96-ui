import type { ArgTypes, Decorator } from '@storybook/react-vite'
import type { RecordGroupFilterValues } from '@tc96/ui/patterns'
import { type ComponentType, type ReactElement, useState } from 'react'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'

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
  loading: false,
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

export function statefulRender<P extends object>(
  Component: ComponentType<P>,
): (args: P) => ReactElement {
  const Render = Component as unknown as ComponentType<StatefulArgs>

  function Stateful(args: StatefulArgs) {
    const [value, setValue] = useState(args.value)
    const [filterValues, setFilterValues] = useState<RecordGroupFilterValues>(
      {},
    )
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

    return <Render {...props} />
  }

  return (args) => {
    const stateful = args as unknown as StatefulArgs
    return (
      <Stateful
        {...stateful}
        key={`${JSON.stringify(stateful.value)}-${stateful.defaultOpen}`}
      />
    )
  }
}
