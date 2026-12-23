import { CheckIcon } from '@phosphor-icons/react'
import type { ArgTypes } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'
import {
  Spinner,
  type SpinnerProps,
  spinnerSizes,
} from '@tc96/primitives/spinner'

export const spinnerControls = {
  include: ['size', 'weight', 'color'],
}

export const spinnerArgTypes = {
  size: { control: 'inline-radio', options: spinnerSizes },
  weight: {
    control: 'inline-radio',
    options: ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'],
  },
} satisfies Partial<ArgTypes<SpinnerProps>>

export const SpinnerBesideText = (props: SpinnerProps) => (
  <p className="flex items-center gap-2 text-sm">
    <Spinner {...props} aria-hidden="true" />
    Loading invoices
  </p>
)

export const SpinnerInInputAddon = (props: SpinnerProps) => (
  <div className="w-80">
    <InputGroup>
      <InputGroupInput aria-label="Search invoices" type="search" />
      <InputGroupAddon align="inline-end">
        <Spinner {...props} />
      </InputGroupAddon>
    </InputGroup>
  </div>
)

export const SpinnerInPlaceOfContent = (props: SpinnerProps) => (
  <div className="flex h-40 w-80 items-center justify-center rounded-lg border">
    <Spinner {...props} />
  </div>
)

export const spinnerSizeRows = [
  { pixels: 16, size: 'sm' },
  { pixels: 24, size: 'default' },
  { pixels: 32, size: 'lg' },
] as const satisfies ReadonlyArray<{
  pixels: number
  size: SpinnerProps['size']
}>

export const SpinnerSizeRow = () => (
  <div className="flex items-center gap-4">
    {spinnerSizeRows.map(({ size }) => (
      <Spinner aria-label={size} key={size} size={size} />
    ))}
  </div>
)

export const LoadingButtonBesideIconButton = () => (
  <div className="flex gap-2">
    <Button loading type="button">
      Save invoice
    </Button>
    <Button type="button" variant="outline">
      <CheckIcon aria-hidden="true" />
      Saved
    </Button>
  </div>
)
