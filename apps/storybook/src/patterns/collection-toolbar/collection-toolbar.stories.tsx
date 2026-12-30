import {
  CollectionToolbar,
  CollectionToolbarDescription,
  CollectionToolbarGroup,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
  ViewSettingsMenu,
  ViewSwitcher,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import preview from '../../../.storybook/preview'
import { documentSettings } from '../view-settings/view-settings-fixtures.tsx'
import {
  contactViews,
  formatContactCount,
  savedViews,
  viewCounts,
} from '../view-switcher/view-switcher-fixtures.tsx'
import {
  CollectionToolbarCanvas,
  collectionToolbarControls,
} from './collection-toolbar-fixtures.tsx'

const meta = preview.meta({
  args: { 'aria-label': 'Controles da coleção' },
  component: CollectionToolbar,
  decorators: [CollectionToolbarCanvas],
  parameters: { controls: collectionToolbarControls, layout: 'fullscreen' },
  render: (args) => (
    <CollectionToolbar
      {...args}
      left={
        <ViewSwitcher
          counts={viewCounts}
          formatCountLabel={formatContactCount}
          onAction={() => undefined}
          onCreate={() => undefined}
          onValueChange={() => undefined}
          schema={contactViews}
          views={savedViews}
        />
      }
      right={
        <>
          <ViewSettingsMenu
            onSavePreference={() => undefined}
            schema={documentSettings}
          />
          <ToolbarButton render={<Button type="button" variant="default" />}>
            Nova tarefa
          </ToolbarButton>
        </>
      }
    />
  ),
  subcomponents: {
    CollectionToolbarDescription,
    CollectionToolbarGroup,
    CollectionToolbarHeading,
    CollectionToolbarTitle,
  },
  tags: ['autodocs'],
  title: 'Patterns/CollectionToolbar',
})

export const Default = meta.story()
