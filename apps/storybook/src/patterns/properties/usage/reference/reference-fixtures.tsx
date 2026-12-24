import { type ArgTypes, type Decorator } from '@storybook/react-vite'
import {
  type PropertyVariant,
  ReferenceProperty,
  type ReferencePropertyKind,
} from '@tc96/patterns'

const referenceKinds = [
  'account',
  'product',
  'record',
] as const satisfies readonly ReferencePropertyKind[]

const referenceVariants = [
  'badge',
  'plain',
] as const satisfies readonly PropertyVariant[]

export interface ReferenceControls {
  ariaLabel: string
  kind: ReferencePropertyKind
  label: string
  variant: PropertyVariant
}

export const referenceArgs: ReferenceControls = {
  ariaLabel: '',
  kind: 'record',
  label: 'Lead autorizado',
  variant: 'badge',
}

export const referenceArgTypes: Partial<ArgTypes<ReferenceControls>> = {
  ariaLabel: {
    control: 'text',
    description:
      'The `ariaLabel` of `ReferenceProperty`: with text, the chip reads as one image named `<ariaLabel>: <label>`; empty passes nothing.',
  },
  kind: {
    control: 'inline-radio',
    description: 'The `kind` of `ReferenceProperty`: picks the icon.',
    options: referenceKinds,
  },
  label: {
    control: 'text',
    description: 'The `label` of `ReferenceProperty`.',
  },
  variant: {
    control: 'inline-radio',
    description: 'The `variant` of `ReferenceProperty`.',
    options: referenceVariants,
  },
}

export const ComposedReference = ({
  ariaLabel,
  ...props
}: Readonly<ReferenceControls>) => (
  <ReferenceProperty {...props} ariaLabel={ariaLabel || undefined} />
)

export const ReferenceCanvas: Decorator = (Story) => (
  <div className="flex items-start p-4">
    <Story />
  </div>
)
