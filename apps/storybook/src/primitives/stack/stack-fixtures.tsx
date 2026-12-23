import type { ArgTypes } from '@storybook/react-vite'
import { Stack, type StackProps } from '@tc96/primitives/stack'
import type { ComponentType, ReactNode } from 'react'

const Item = ({
  children,
  className = 'py-2 text-sm',
}: {
  children: ReactNode
  className?: string
}) => (
  <div
    className={`rounded-md border border-border bg-card px-3 text-card-foreground ${className}`}
  >
    {children}
  </div>
)

export const stackArgs = {
  children: (
    <>
      <Item>Plan</Item>
      <Item className="py-6 text-lg">Build</Item>
      <Item>Release</Item>
    </>
  ),
}

export const listItems = (
  <>
    <li>
      <Item>Plan</Item>
    </li>
    <li>
      <Item>Build</Item>
    </li>
    <li>
      <Item>Release</Item>
    </li>
  </>
)

export const manyItems = ['Plan', 'Build', 'Test', 'Release'].map((name) => (
  <Item className="w-24 py-2 text-sm" key={name}>
    {name}
  </Item>
))

export const NarrowCanvas = (Story: ComponentType) => (
  <div className="w-72 max-w-full border border-border border-dashed p-2">
    <Story />
  </div>
)

export const gaps = [
  '0',
  '1',
  '2',
  '3',
  '4',
  '6',
  '8',
] as const satisfies ReadonlyArray<NonNullable<StackProps['gap']>>

export const StackGapList = (props: StackProps) => (
  <div className="grid gap-4">
    {gaps.map((gap) => (
      <Stack
        {...props}
        aria-label={`Gap: ${gap}`}
        direction="row"
        gap={gap === '2' ? undefined : gap}
        key={gap}
        role="group"
      />
    ))}
  </div>
)

export const aligns = [
  'start',
  'center',
  'end',
  'stretch',
  'baseline',
] as const satisfies ReadonlyArray<NonNullable<StackProps['align']>>

export const StackAlignList = (props: StackProps) => (
  <div className="grid gap-4">
    {aligns.map((align) => (
      <Stack
        {...props}
        align={align}
        aria-label={`Align: ${align}`}
        className="h-28"
        direction="row"
        key={align}
        role="group"
      />
    ))}
  </div>
)

const justifies = [
  'start',
  'center',
  'end',
  'between',
] as const satisfies ReadonlyArray<NonNullable<StackProps['justify']>>

export const StackJustifyList = (props: StackProps) => (
  <div className="grid w-md gap-4">
    {justifies.map((justify) => (
      <Stack
        {...props}
        aria-label={`Justify: ${justify}`}
        direction="row"
        justify={justify}
        key={justify}
        role="group"
      />
    ))}
  </div>
)

export const stackControls = {
  include: ['direction', 'gap', 'align', 'justify', 'wrap'],
}

export const stackArgTypes = {
  align: { control: 'inline-radio', options: aligns },
  direction: { control: 'inline-radio', options: ['column', 'row'] },
  gap: { control: 'inline-radio', options: gaps },
  justify: { control: 'inline-radio', options: justifies },
  render: { control: false },
  wrap: { control: 'boolean' },
} satisfies Partial<ArgTypes<StackProps>>
