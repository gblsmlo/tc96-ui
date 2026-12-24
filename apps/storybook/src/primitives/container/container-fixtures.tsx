import { Container, type ContainerProps } from '@tc96/primitives/container'
import type { ComponentType } from 'react'

const Block = () => (
  <div className="rounded-md border border-border bg-card px-3 py-2 text-card-foreground text-sm">
    Project overview
  </div>
)

export const containerArgs = { children: <Block /> }

export const ContainerCanvas = (Story: ComponentType) => (
  <div className="border border-border border-dashed py-4">
    <Story />
  </div>
)

const widths = [
  { name: 'Small', size: 'sm' },
  { name: 'Medium', size: 'md' },
  { name: 'Default', size: undefined },
  { name: 'Extra large', size: 'xl' },
  { name: 'Double extra large', size: '2xl' },
  { name: 'Full', size: 'full' },
] as const satisfies ReadonlyArray<{
  name: string
  size: ContainerProps['size']
}>

export const ContainerSizeColumn = (props: ContainerProps) => (
  <div aria-label="Page" className="grid w-400 gap-4" role="group">
    {widths.map(({ name, size }) => (
      <Container
        {...props}
        aria-label={name}
        key={name}
        role="group"
        size={size}
      />
    ))}
  </div>
)
