import { SettingsCollapsed } from '@tc96/patterns/setting-surface/composition/settings-collapsed/settings-collapsed'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsNotificationChannel2Labels } from './labels'
import { SettingsNotificationChannel2Skeleton } from './settings-notification-channel-2-skeleton'
import type {
  SettingsNotificationChannel2Channel,
  SettingsNotificationChannel2Event,
  SettingsNotificationChannel2Labels,
  SettingsNotificationChannel2Props,
} from './types'

interface EventRowProps {
  channels: SettingsNotificationChannel2Channel[]
  enabled: Readonly<Record<string, boolean>>
  event: SettingsNotificationChannel2Event
  labels: SettingsNotificationChannel2Labels
  onChange?: SettingsNotificationChannel2Props['onChange']
}

function EventRow({
  channels,
  enabled,
  event,
  labels,
  onChange,
}: Readonly<EventRowProps>) {
  return (
    <SettingsRow
      description={event.description}
      title={event.name}
      trailing={
        <ToggleGroup
          aria-label={labels.channels(event.name)}
          disabled={!onChange}
          multiple
          onValueChange={(next) => {
            for (const { id } of channels) {
              const on = next.includes(id)
              if (on !== (enabled[id] ?? false)) onChange?.(event.id, id, on)
            }
          }}
          size="sm"
          value={channels.filter(({ id }) => enabled[id]).map(({ id }) => id)}
        >
          {channels.map(({ icon: ChannelIcon, id, name }) => (
            <ToggleGroupItem
              aria-label={labels.channel(event.name, name)}
              key={id}
              value={id}
            >
              <span
                className={cn(
                  'flex items-center gap-2',
                  !enabled[id] && 'text-muted-foreground',
                )}
              >
                <ChannelIcon
                  aria-hidden="true"
                  weight={enabled[id] ? 'fill' : 'regular'}
                />
                <span className="max-sm:hidden">{name}</span>
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      }
    />
  )
}

/**
 * Notification channels section: a collapsible group per category and one row
 * per event, with a toggle for each channel. Composes `SettingsSection`,
 * `SettingsCollapsed`, `SettingsRow` and `ToggleGroup`. It takes prepared data,
 * calls the handlers and never fetches, filters or stores anything.
 */
export function SettingsNotificationChannel2({
  error,
  onRetry,
  pending,
  categories,
  channels,
  className,
  labels: labelsProp,
  matrix,
  onChange,
}: Readonly<SettingsNotificationChannel2Props>) {
  const labels = { ...defaultSettingsNotificationChannel2Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsNotificationChannel2Skeleton />,
  })

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader>
          <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
          <SettingsSectionDescription>
            {labels.description}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      }
    >
      {loadState ??
        (categories.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          <div>
            {categories.map((category) => (
              <SettingsCollapsed key={category.id} title={category.name}>
                {category.events.map((event) => (
                  <EventRow
                    channels={channels}
                    enabled={matrix[event.id] ?? {}}
                    event={event}
                    key={event.id}
                    labels={labels}
                    onChange={onChange}
                  />
                ))}
              </SettingsCollapsed>
            ))}
          </div>
        ))}
    </SettingsSection>
  )
}
