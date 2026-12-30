import {
  CollectionToolbar,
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
  tags: ['!autodocs'],
  title: 'Patterns/CollectionToolbar/Variants',
})

/** For a bar that stands alone and needs its own border and background. */
export const DefaultMode = meta.story({ args: { mode: 'default' } })
