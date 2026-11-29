import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroup, RecordGroupRow } from '@tc96/ui/patterns'
import { expect, within } from 'storybook/test'

const meta = {
  tags: ['!autodocs'],
  title: 'Patterns/Records/Group/Behavior',
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const rowOf = (label: HTMLElement) => {
  const row = label.closest<HTMLElement>('[data-slot="record-group-row"]')
  if (!row) throw new Error('row not found')
  return row
}

const rowValue = (row: HTMLElement) => {
  const value = row.querySelector<HTMLElement>(
    '[data-slot="record-group-row-value"]',
  )
  if (!value) throw new Error('row value not found')
  return value
}

export const LoadingRows: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroup
        footer={<button type="button">View history</button>}
        loading
        loadingLabel="Loading the details"
        title="Details"
      >
        <RecordGroupRow label="Type">Document request</RecordGroupRow>
        <RecordGroupRow label="Owner" loading={false}>
          Mariana Souza
        </RecordGroupRow>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: 'Details' })
    const busy = canvas.getByRole('status', { name: 'Loading the details' })
    const type = rowOf(canvas.getByText('Type'))
    const owner = rowOf(canvas.getByText('Owner'))

    await expect(group).toHaveAttribute('aria-busy', 'true')
    await expect(busy).toHaveAttribute('aria-busy', 'true')
    await expect(busy).toHaveAttribute('data-slot', 'record-group-loading')
    await expect(canvas.getByText('Type')).toBeVisible()
    await expect(type).toHaveAttribute('data-loading', 'true')
    await expect(rowValue(type)).toHaveAttribute('aria-busy', 'true')
    await expect(
      rowValue(type).querySelector('[data-slot="skeleton"]'),
    ).not.toBeNull()
    await expect(canvas.queryByText('Document request')).toBeNull()
    await expect(owner).not.toHaveAttribute('data-loading')
    await expect(canvas.getByText('Mariana Souza')).toBeVisible()
    await expect(
      group.querySelector('[data-slot="record-group-loading-row"]'),
    ).toBeNull()
    await expect(
      canvas.queryByRole('button', { name: 'View history' }),
    ).toBeNull()
  },
}

export const RowLoading: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroup title="Details">
        <RecordGroupRow label="Type">Document request</RecordGroupRow>
        <RecordGroupRow label="Owner" loading>
          Mariana Souza
        </RecordGroupRow>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const owner = rowOf(canvas.getByText('Owner'))

    await expect(
      canvas.getByRole('region', { name: 'Details' }),
    ).not.toHaveAttribute('aria-busy')
    await expect(canvas.queryByRole('status')).toBeNull()
    await expect(canvas.getByText('Document request')).toBeVisible()
    await expect(owner).toHaveAttribute('data-loading', 'true')
    await expect(rowValue(owner)).toHaveAttribute('aria-busy', 'true')
    await expect(canvas.queryByText('Mariana Souza')).toBeNull()
  },
}

export const LoadingPlaceholder: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroup
        collapsible={false}
        loading
        loadingLabel="Loading the record"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const busy = canvas.getByRole('status', { name: 'Loading the record' })
    const group = busy.closest<HTMLElement>('[data-slot="record-group"]')

    await expect(group).toHaveAttribute('aria-busy', 'true')
    await expect(
      group?.querySelectorAll('[data-slot="record-group-loading-row"]'),
    ).toHaveLength(3)
  },
}

export const LoadingDone: Story = {
  render: () => (
    <div className="w-96">
      <RecordGroup loadingLabel="Loading the details" title="Details">
        <RecordGroupRow label="Type">Document request</RecordGroupRow>
      </RecordGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(
      canvas.getByRole('region', { name: 'Details' }),
    ).not.toHaveAttribute('aria-busy')
    await expect(canvas.queryByRole('status')).toBeNull()
    await expect(canvas.getByText('Document request')).toBeVisible()
  },
}
