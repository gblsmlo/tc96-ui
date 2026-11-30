import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupDetails3 as RecordGroupDetails3Block } from '@tc96/ui/blocks/application/record-group/details/record-group-details-3'
import { expect, within } from 'storybook/test'
import { registerLabels, registerValues } from '../../fixtures/register.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
} from '../../fixtures/shell.tsx'

function Register(controls: Readonly<ShellControls>) {
  return (
    <RecordGroupDetails3Block
      labels={registerLabels}
      {...registerValues}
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
  component: Register,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Details/RecordGroupDetails3',
} satisfies Meta<typeof Register>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupDetails3: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'The register of a record, read only: the ID with a copy button, the creation and update timestamps and the author. The block takes ISO timestamps with `locale` and `timeZone` and formats them with the date formats of `@tc96/ui/helpers/date`, so the consumer passes raw values instead of prepared strings. The rows are `RecordGroupRow` with the `properties` displays in `readOnly` and `plain`, because `RecordPreviewRegister` renders its own `RecordGroup`. The group shows no count, and while it loads the labels stay and the values become skeletons.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Registro/ })

    await expect(group).toHaveAccessibleName('Registro')

    const rows = Array.from(
      group.querySelectorAll('[data-slot="record-group-row"]'),
    )
    await expect(
      rows.map(
        (row) =>
          row.querySelector('[data-slot="record-group-row-label"]')
            ?.textContent,
      ),
    ).toEqual(['ID', 'Criado em', 'Atualizado em', 'Autor'])

    const cellOf = (row: Element) =>
      row.querySelector('[data-slot="record-group-row-value"]')?.textContent
    await expect(cellOf(rows[0])).toContain('lead_01JH8Q2X4V')
    await expect(cellOf(rows[1])).toMatch(/9 de setembro de 2026/)
    await expect(cellOf(rows[2])).toMatch(/12 de novembro de 2026/)
    await expect(cellOf(rows[3])).toContain('Gabriel Melo')
    await expect(canvas.getByRole('button', { name: 'Copiar' })).toBeVisible()
  },
}
