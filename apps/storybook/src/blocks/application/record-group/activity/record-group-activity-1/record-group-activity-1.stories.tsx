import type { Meta, StoryObj } from '@storybook/react-vite'
import { RecordGroupActivity1 as RecordGroupActivity1Block } from '@tc96/ui/blocks/application/record-group/activity/record-group-activity-1'
import { expect, screen, userEvent, within } from 'storybook/test'
import {
  activityEntries,
  activityFilters,
  activityKindOf,
  activityLabels,
  activitySortOptions,
  compareActivity,
} from '../../fixtures/activity.ts'
import {
  type ShellControls,
  shellArgs,
  shellArgTypes,
  shellDecorators,
  shellProps,
  useStoryFilter,
} from '../../fixtures/shell.tsx'

function Activity(controls: Readonly<ShellControls>) {
  const { filter, rows } = useStoryFilter({
    compare: compareActivity,
    filters: activityFilters,
    rows: controls.empty || controls.loading ? [] : activityEntries,
    sortOptions: activitySortOptions,
    fieldOf: activityKindOf,
  })

  return (
    <RecordGroupActivity1Block
      entries={rows}
      labels={activityLabels}
      {...shellProps(controls, filter)}
    />
  )
}

const meta = {
  args: { ...shellArgs, add: false },
  argTypes: shellArgTypes,
  component: Activity,
  decorators: shellDecorators,
  parameters: { layout: 'centered' },
  tags: ['!autodocs'],
  title: 'Blocks/Application/Record Group/Activity/RecordGroupActivity1',
} satisfies Meta<typeof Activity>

export default meta

type Story = StoryObj<typeof meta>

export const RecordGroupActivity1: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'What changed on the record: each entry is the actor (a 24px avatar, or a robot `IconFrame` when `system`), a sentence with the names in ink and the verb and preposition muted, and a `time` whose `title` holds the absolute date. The header carries the count and the three standard actions, each only with its prop: View all (`onViewAll`), the filter (`filter`, the `ViewSettings` popover: a submenu per field, the sort submenu with its current value and Clear filters) and add (`onAdd`). The block filters nothing: the story keeps the filter state and passes the visible entries. Use the controls to switch the variant, the actions and the loading, empty and error states.',
      },
    },
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    const group = canvas.getByRole('region', { name: /^Atividade/ })

    await expect(group).toHaveAccessibleName('Atividade 3')
    await expect(
      Array.from(
        group.querySelectorAll(
          '[data-slot="record-group-actions"] > [data-slot]',
        ),
        (action) => action.getAttribute('data-slot'),
      ),
    ).toEqual(['record-group-view-all', 'record-group-filter-trigger'])

    await userEvent.click(canvas.getByRole('button', { name: 'Ver tudo' }))
    await expect(args.onViewAll).toHaveBeenCalledOnce()

    await userEvent.click(canvas.getByRole('button', { name: 'Filtrar' }))
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Tipo' }))
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Criação' }),
    )
    await expect(group).toHaveAccessibleName('Atividade 1')
    await expect(
      canvas.getByRole('button', { name: 'Filtrar (1)' }),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}{Escape}')

    await userEvent.click(canvas.getByRole('button', { name: 'Filtrar (1)' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(group).toHaveAccessibleName('Atividade 3')
    await userEvent.keyboard('{Escape}')
  },
}
