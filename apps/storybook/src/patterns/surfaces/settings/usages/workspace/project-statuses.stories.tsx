import { DotsThreeIcon } from '@phosphor-icons/react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/ui/button'
import { IconFrame } from '@tc96/ui/icon-frame'
import {
  enVocabularyLabels,
  type StatusCategory,
  statusAppearance,
} from '@tc96/ui/lib/vocabulary'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/ui/menu'
import {
  SettingsCollapsed,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/ui/patterns'
import { PropertyMetaIcon } from '@tc96/ui/property-meta'
import { expect, within } from 'storybook/test'

const projectCounts: Partial<Record<StatusCategory, string>> = {
  backlog: '1 project',
  'in-progress': '6 projects',
  todo: '3 projects',
}

const groups = (
  ['backlog', 'todo', 'in-progress', 'done', 'canceled'] as const
).map((value) => ({
  statuses: [
    {
      label: enVocabularyLabels.status[value],
      meta: statusAppearance[value],
      projects: projectCounts[value],
    },
  ],
  title: enVocabularyLabels.status[value],
}))

function StatusesDemo() {
  return (
    <main className="mx-auto w-full max-w-2xl">
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={<Button size="sm">New status</Button>}
          >
            <SettingsSectionTitle>Project statuses</SettingsSectionTitle>
            <SettingsSectionDescription>
              Project statuses define the workflow that projects go through from
              start to completion
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <div>
          {groups.map(({ statuses, title }) => (
            <SettingsCollapsed key={title} title={title}>
              {statuses.map(({ label, meta, projects }) => (
                <SettingsRow
                  description={projects}
                  endSlot={
                    <Menu>
                      <MenuTrigger
                        aria-label={`Actions for ${label}`}
                        render={<Button size="icon-xs" variant="ghost" />}
                      >
                        <DotsThreeIcon aria-hidden="true" />
                      </MenuTrigger>
                      <MenuPopup align="end">
                        <MenuItem>Edit</MenuItem>
                        <MenuItem variant="destructive">Delete</MenuItem>
                      </MenuPopup>
                    </Menu>
                  }
                  key={label}
                  startSlot={
                    <IconFrame shape="rounded">
                      <PropertyMetaIcon className="size-4" meta={meta} />
                    </IconFrame>
                  }
                  title={label}
                />
              ))}
            </SettingsCollapsed>
          ))}
        </div>
      </SettingsSection>
    </main>
  )
}

const meta = {
  component: SettingsSection,
  decorators: [
    (Story) => (
      <div className="w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Surfaces/Settings/Usages/Workspace/Project statuses',
} satisfies Meta<typeof SettingsSection>

export default meta

type Story = StoryObj<typeof meta>

export const ProjectStatuses: Story = {
  name: 'Project Statuses',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(
      canvas.getByRole('heading', { level: 2, name: 'Project statuses' }),
    ).toBeVisible()
    await expect(canvas.getByRole('region', { name: 'Backlog' })).toBeVisible()
    await expect(canvas.getByRole('region', { name: 'Canceled' })).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'New status' }),
    ).toBeVisible()
  },
  render: () => <StatusesDemo />,
}
