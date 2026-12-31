import {
  settingsNotificationChannel1Labels,
  settingsNotificationChannel2Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-notification-channel'
import {
  SettingsCollapsed,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/primitives/tabs'
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { withSettingsPage } from '../shared/settings-page.tsx'
import {
  channels,
  channelsByEvent,
  eventCategories,
} from './fixtures/settings-notification-channels.ts'

/** Where a person receives the notice of each event. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Notification Channel',
})

/** For many events, compared by channel in a table with a tab per category. */
export const SettingsNotificationChannel1 = meta.story({
  args: {
    children: (
      <Tabs defaultValue="leads">
        <TabsList
          aria-label={settingsNotificationChannel1Labels.categories}
          className="max-w-full justify-start overflow-x-auto"
          variant="underline"
        >
          {eventCategories.map((category) => (
            <TabsTab key={category.id} value={category.id}>
              {category.name}
            </TabsTab>
          ))}
        </TabsList>
        {eventCategories.map((category) => (
          <TabsPanel key={category.id} value={category.id}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    {settingsNotificationChannel1Labels.event}
                  </TableHead>
                  {channels.map((channel) => (
                    <TableHead className="text-center" key={channel.id}>
                      {channel.name}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {category.events.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      <Text render={<p />} size="sm" weight="semibold">
                        {event.name}
                      </Text>
                      {event.description ? (
                        <Text foreground="muted" render={<p />} size="sm">
                          {event.description}
                        </Text>
                      ) : null}
                    </TableCell>
                    {channels.map((channel) => (
                      <TableCell className="text-center" key={channel.id}>
                        <Checkbox
                          aria-label={settingsNotificationChannel1Labels.cell(
                            event.name,
                            channel.name,
                          )}
                          defaultChecked={channelsByEvent[event.id]?.includes(
                            channel.id,
                          )}
                        />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsPanel>
        ))}
      </Tabs>
    ),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsNotificationChannel1Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsNotificationChannel1Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsNotificationChannel1',
})

/** For a few events, one row each, with a toggle per channel. */
export const SettingsNotificationChannel2 = meta.story({
  name: 'SettingsNotificationChannel2',
  render: function Render() {
    const [enabled, setEnabled] = useState(channelsByEvent)

    return (
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsNotificationChannel2Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsNotificationChannel2Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <div>
          {eventCategories.map((category) => (
            <SettingsCollapsed key={category.id} title={category.name}>
              {category.events.map((event) => (
                <SettingsRow
                  description={event.description}
                  key={event.id}
                  title={event.name}
                  trailing={
                    <ToggleGroup
                      aria-label={settingsNotificationChannel2Labels.channels(
                        event.name,
                      )}
                      multiple
                      onValueChange={(next) =>
                        setEnabled({ ...enabled, [event.id]: next })
                      }
                      size="sm"
                      value={enabled[event.id]}
                    >
                      {channels.map((channel) => {
                        const on = enabled[event.id]?.includes(channel.id)
                        return (
                          <ToggleGroupItem
                            aria-label={settingsNotificationChannel2Labels.channel(
                              event.name,
                              channel.name,
                            )}
                            className={on ? undefined : 'text-muted-foreground'}
                            key={channel.id}
                            value={channel.id}
                          >
                            <channel.icon
                              aria-hidden="true"
                              weight={on ? 'fill' : 'regular'}
                            />
                            <span className="max-sm:hidden">
                              {channel.name}
                            </span>
                          </ToggleGroupItem>
                        )
                      })}
                    </ToggleGroup>
                  }
                />
              ))}
            </SettingsCollapsed>
          ))}
        </div>
      </SettingsSection>
    )
  },
})
