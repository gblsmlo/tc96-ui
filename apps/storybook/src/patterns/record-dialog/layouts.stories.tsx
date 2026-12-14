import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  DescriptionOverBodyDialog,
  InlinePropertiesDialog,
  PropertyBarOverBodyDialog,
  ReadableDialog,
  RenameDocumentDialog,
  RowPropertiesDialog,
} from './record-dialog-layouts.tsx'

const meta = {
  parameters: {
    controls: { disable: true },
    docs: { story: { height: '640px', inline: false } },
  },
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/Layouts',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const InlineProperties: Story = {
  render: () => <InlinePropertiesDialog />,
}

export const RowProperties: Story = {
  render: () => <RowPropertiesDialog />,
}

export const PropertyBarOverBody: Story = {
  render: () => <PropertyBarOverBodyDialog />,
}

export const Readable: Story = {
  render: () => <ReadableDialog />,
}

export const DescriptionOverBody: Story = {
  render: () => <DescriptionOverBodyDialog />,
}

export const TitleAndDescription: Story = {
  render: () => <RenameDocumentDialog />,
}
