import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupDetails1 as RecordGroupDetails1Block } from '@tc96/ui/blocks/application/record-group/details/record-group-details-1'
import { useState } from 'react'
import { expect, within } from 'storybook/test'
import {
  contactDetails,
  detailsFields,
  detailsLabels,
} from '../../fixtures/details.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
} from '../../fixtures/shell.tsx'

const expectWholeLabels = async (
  scope: HTMLElement,
  labels: readonly string[],
) => {
  for (const label of labels) {
    const text = within(scope).getByText(label, {
      selector: '[data-slot="record-group-row-label"] > span',
    })
    await expect(text.scrollWidth).toBeLessThanOrEqual(text.clientWidth)
  }
}

function ContactDetails(controls: Readonly<ShellControls>) {
  const [values, setValues] = useState(contactDetails)

  return (
    <RecordGroupDetails1Block
      fields={detailsFields(values)}
      labels={detailsLabels}
      locale="pt-BR"
      onFieldChange={(id, value) =>
        setValues((current) => ({ ...current, [id]: value }))
      }
      timeZone="UTC"
      {...shellProps(controls, undefined)}
    />
  )
}

const meta = {
  args: { ...shellArgs, add: false, filter: false, viewAll: false },
  argTypes: {
    ...shellArgTypes,
    empty: { table: { disable: true } },
    filter: { table: { disable: true } },
  },
  component: ContactDetails,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Details/RecordGroupDetails1',
} satisfies Meta<typeof ContactDetails>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupDetails1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The secondary data of a record in a property group with no count: a list of typed fields, each a row with an optional Phosphor icon as its leading and a property edited in place, a date, an inline text that can be copyable, a select or a person, chosen by the `type` of the field. Every field carries its `id`, `label`, `value`, an optional `placeholder` for the empty value and `readOnly`, and every change leaves through `onFieldChange(id, value)`. The block holds no state: the story keeps the values and rebuilds the fields. The header actions are off here and each comes back with its prop; use the controls to switch the variant and the loading and error states.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('region', {
      name: 'Mais informações',
    })
    const details = within(group)

    await expectWholeLabels(group, [
      'Nascimento',
      'CPF',
      'Profissão',
      'Origem',
      'Responsável',
    ])
    await expect(details.getByRole('textbox', { name: 'CPF' })).toHaveValue(
      '123.456.789-09',
    )
    await expect(
      details.getByRole('button', { name: 'Copiar CPF' }),
    ).toBeVisible()
    await expect(
      details.getByRole('textbox', { name: 'Profissão' }),
    ).toHaveAttribute('placeholder', 'Sem profissão')
    await expect(details.getByText('Gabriel Melo')).toBeVisible()
    await expect(
      group.querySelector('[data-slot="record-group-actions"]'),
    ).toBeNull()
  },
}
