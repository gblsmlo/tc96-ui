import { Button } from '@tc96/primitives/button'
import { Field, FieldDescription, FieldLabel } from '@tc96/primitives/field'
import { Fieldset, FieldsetLegend } from '@tc96/primitives/fieldset'
import { Input } from '@tc96/primitives/input'
import { Label } from '@tc96/primitives/label'
import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import type { ComponentProps, ComponentType } from 'react'

type FieldsetProps = ComponentProps<typeof Fieldset>

export const FieldsetCanvas = (Story: ComponentType) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

export const BillingFields = (props: FieldsetProps) => (
  <Fieldset {...props}>
    <FieldsetLegend>Billing details</FieldsetLegend>
    <Field>
      <FieldLabel>Company</FieldLabel>
      <Input type="text" />
      <FieldDescription>The name that appears on invoices.</FieldDescription>
    </Field>
    <Field>
      <FieldLabel>Tax ID</FieldLabel>
      <Input type="text" />
      <FieldDescription>
        Leave it empty if the company has none.
      </FieldDescription>
    </Field>
  </Fieldset>
)

export const NestedFields = (props: FieldsetProps) => (
  <Fieldset {...props}>
    <FieldsetLegend>Billing details</FieldsetLegend>
    <Field>
      <FieldLabel>Company</FieldLabel>
      <Input type="text" />
    </Field>
    <Fieldset>
      <FieldsetLegend>Address</FieldsetLegend>
      <Field>
        <FieldLabel>Street</FieldLabel>
        <Input type="text" />
      </Field>
      <Field>
        <FieldLabel>City</FieldLabel>
        <Input type="text" />
      </Field>
    </Fieldset>
  </Fieldset>
)

export const BillingCycle = (props: FieldsetProps) => (
  <Fieldset {...props}>
    <FieldsetLegend>Billing cycle</FieldsetLegend>
    <RadioGroup defaultValue="monthly">
      <Label>
        <Radio value="monthly" />
        Monthly
      </Label>
      <Label>
        <Radio value="yearly" />
        Yearly
      </Label>
    </RadioGroup>
  </Fieldset>
)

export const FieldsetBeforeNeighbour = (props: FieldsetProps) => (
  <div className="flex flex-col items-start gap-6">
    <NestedFields {...props} />
    <Button variant="outline">Next</Button>
  </div>
)
