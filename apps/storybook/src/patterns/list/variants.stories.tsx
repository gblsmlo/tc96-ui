import {
  DotsThreeIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  PencilSimpleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { List } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import preview from '../../../.storybook/preview'
import { ListCanvas, listControls, reports } from './list-fixtures.tsx'

const meta = preview.meta({
  args: {
    actions: (
      <>
        <Button
          aria-label="Download Quarterly report"
          size="icon-sm"
          variant="ghost"
        >
          <DownloadSimpleIcon aria-hidden="true" />
        </Button>
        <Menu>
          <MenuTrigger
            aria-label="More actions for Quarterly report"
            render={<Button size="icon-sm" variant="ghost" />}
          >
            <DotsThreeIcon aria-hidden="true" />
          </MenuTrigger>
          <MenuPopup align="end">
            <MenuItem>
              <PencilSimpleIcon aria-hidden="true" />
              Rename
            </MenuItem>
            <MenuItem variant="destructive">
              <TrashIcon aria-hidden="true" />
              Delete
            </MenuItem>
          </MenuPopup>
        </Menu>
      </>
    ),
    description: 'Updated 2 hours ago by Anna',
    icon: <FileTextIcon aria-hidden="true" />,
    title: 'Quarterly report',
  },
  component: List,
  decorators: [ListCanvas],
  parameters: { controls: listControls },
  tags: ['!autodocs'],
  title: 'Patterns/List/Variants',
})

/** For a row inside a list or card that already draws the border. */
export const Plain = meta.story({ args: { variant: 'plain' } })

/** For rows that belong together: one frame, with a line between them. */
export const Grouped = meta.story({
  args: { variant: 'grouped' },
  parameters: { controls: { include: ['iconColor', 'variant'] } },
  render: (args) => (
    <Stack gap="0" render={<ul aria-label="Reports" />}>
      {reports.map((report) => (
        <List
          {...args}
          actions={
            <>
              <Button
                aria-label={`Download ${report.title}`}
                size="icon-sm"
                variant="ghost"
              >
                <DownloadSimpleIcon aria-hidden="true" />
              </Button>
              <Menu>
                <MenuTrigger
                  aria-label={`More actions for ${report.title}`}
                  render={<Button size="icon-sm" variant="ghost" />}
                >
                  <DotsThreeIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuPopup align="end">
                  <MenuItem>
                    <PencilSimpleIcon aria-hidden="true" />
                    Rename
                  </MenuItem>
                  <MenuItem variant="destructive">
                    <TrashIcon aria-hidden="true" />
                    Delete
                  </MenuItem>
                </MenuPopup>
              </Menu>
            </>
          }
          description={report.description}
          key={report.title}
          render={<li />}
          title={report.title}
        />
      ))}
    </Stack>
  ),
})
