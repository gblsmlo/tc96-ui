import { SettingsNotificationChannel1 } from '@tc96/blocks/application/settings/notification-channel/settings-notification-channel-1'
import { PageFrame, ScrollArea, Text } from '@tc96/ui/web'
import type {
  NotificationChannel,
  NotificationEvent,
} from '../../domain/types.ts'
import { useNotificationSettings } from './use-notification-settings.ts'
import { categories, channels } from './vocabulary.ts'
import { settingsNotificationChannel1PtBr } from '../../texts/settings-notification-channel-1.ts'

export function PageNotificationSettings() {
  const { change, error, loading, preferences, retry } =
    useNotificationSettings()

  return (
    <PageFrame
      header={
        error ? (
          <Text
            className="mx-auto w-full max-w-3xl"
            foreground="destructive"
            role="alert"
            size="sm"
          >
            {error.message}
          </Text>
        ) : null
      }
    >
      <ScrollArea className="min-h-0 flex-1">
        <div className="px-1 pb-6">
          <SettingsNotificationChannel1
            categories={categories}
            channels={channels}
            error={!preferences && !loading}
            labels={{
              ...settingsNotificationChannel1PtBr.labels,
              categories: 'Grupos de avisos',
              errorTitle: 'Não foi possível carregar os avisos',
              event: 'Aviso',
              loading: 'Carregando avisos',
              title: 'Canais de aviso',
            }}
            matrix={preferences ?? {}}
            onChange={(event, channel, enabled) =>
              change({
                channel: channel as NotificationChannel,
                enabled,
                event: event as NotificationEvent,
              })
            }
            onRetry={retry}
            pending={loading}
          />
        </div>
      </ScrollArea>
    </PageFrame>
  )
}
