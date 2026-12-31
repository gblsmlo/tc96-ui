import { PlusIcon } from '@phosphor-icons/react'
import { settingsModule1Labels } from '@tc96/locales/pt-BR/blocks/settings/settings-module'
import {
  SettingsRow,
  SettingsSection,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { withSettingsPage } from '../shared/settings-page.tsx'
import { modules } from './fixtures/settings-modules.ts'

/** Settings sections for the modules a workspace can turn on. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Module',
})

/** For the modules a person can still add, one row each with its add button. */
export const SettingsModule1 = meta.story({
  args: {
    children: modules.map(({ description, icon: Icon, id, name }) => (
      <SettingsRow
        description={description}
        key={id}
        leading={
          <IconFrame shape="rounded">
            <Icon aria-hidden="true" />
          </IconFrame>
        }
        title={name}
        trailing={
          <Button
            aria-label={settingsModule1Labels.add(name)}
            onClick={fn()}
            size="icon-sm"
            variant="outline"
          >
            <PlusIcon aria-hidden="true" />
          </Button>
        }
      />
    )),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm" variant="secondary">
            {settingsModule1Labels.browseMore}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsModule1Labels.title}
        </SettingsSectionTitle>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsModule1',
})
