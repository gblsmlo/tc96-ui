import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  createRecordGroupDocuments2Catalog,
  RecordGroupDocuments2 as RecordGroupDocuments2Block,
} from '@tc96/ui/blocks/application/record-group/documents/record-group-documents-2'
import { useState } from 'react'
import { expect, within } from 'storybook/test'
import {
  briefCatalogLabels,
  compareVersions,
  initialVersions,
  versionFilters,
  versionSortOptions,
  versionStatusOf,
  versionsLabels,
} from '../../fixtures/brief.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'

const versionsCatalog = createRecordGroupDocuments2Catalog(briefCatalogLabels)

function Versions(controls: Readonly<ShellControls>) {
  const [openVersion, setOpenVersion] = useState<number | null>(null)
  const { filter, rows } = useStoryFilter({
    compare: compareVersions,
    fieldOf: versionStatusOf,
    filters: versionFilters,
    rows: controls.empty || controls.loading ? [] : initialVersions,
    sortOptions: versionSortOptions,
  })

  return (
    <RecordGroupDocuments2Block
      catalog={versionsCatalog}
      labels={versionsLabels}
      onOpenVersionChange={setOpenVersion}
      openVersion={openVersion}
      versions={rows}
      {...shellProps(controls, filter)}
    />
  )
}

const meta = {
  args: { ...shellArgs, add: false },
  argTypes: shellArgTypes,
  component: Versions,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Documents/RecordGroupDocuments2',
} satisfies Meta<typeof Versions>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupDocuments2: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Lists the history of a record: one row per version (icon, title, the save date muted and a status badge whose tone comes from the catalog) that opens that version in a read-only `RecordPreview`. The versions and the open version come in as props, every field of the preview is a read-only select, and opening or closing leaves through `onOpenVersionChange`. The objective and target options and the status vocabulary come from the catalog the block exports (`createRecordGroupDocuments2Catalog`). The header carries the count and the standard actions, each only with its prop: View all (`onViewAll`), the filter (`filter`) and add (`onAdd`, off here because versions are not created by hand). The block filters nothing: the story keeps the filter state and passes the visible versions.',
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Versões/ })
    const versions = within(group)

    await expect(group).toHaveAccessibleName('Versões 2')
    await expect(
      Array.from(
        group.querySelectorAll(
          '[data-slot="record-group-actions"] > [data-slot]',
        ),
        (action) => action.getAttribute('data-slot'),
      ),
    ).toEqual(['record-group-view-all', 'record-group-filter-trigger'])
    await expect(
      versions.getByRole('button', { name: /^Versão 2.*Rascunho$/ }),
    ).toBeVisible()
    await expect(
      versions.getByRole('button', { name: /^Versão 1.*Publicada$/ }),
    ).toBeVisible()
  },
}
