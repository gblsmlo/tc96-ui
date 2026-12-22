import { CheckIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@tc96/primitives/input-group'
import { Spinner } from '@tc96/primitives/spinner'
import type { ComponentProps } from 'react'

export const SpinnerBesideText = (props: ComponentProps<typeof Spinner>) => (
  <p className="flex items-center gap-2 text-sm">
    <Spinner {...props} aria-hidden="true" />
    Loading invoices
  </p>
)

export const SpinnerInInputAddon = (props: ComponentProps<typeof Spinner>) => (
  <div className="w-80">
    <InputGroup>
      <InputGroupInput aria-label="Search invoices" type="search" />
      <InputGroupAddon align="inline-end">
        <Spinner {...props} />
      </InputGroupAddon>
    </InputGroup>
  </div>
)

export const SpinnerInPlaceOfContent = (
  props: ComponentProps<typeof Spinner>,
) => (
  <div className="flex h-40 w-80 items-center justify-center rounded-lg border">
    <Spinner {...props} />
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
