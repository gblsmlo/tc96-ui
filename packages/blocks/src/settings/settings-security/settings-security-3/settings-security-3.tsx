import {
  DesktopIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
} from '@phosphor-icons/react'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { SettingsRow } from '@tc96/patterns/setting-surface/composition/settings-row/settings-row'
import { SettingsSection } from '@tc96/patterns/setting-surface/composition/settings-section/settings-section'
import {
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns/setting-surface/composition/settings-section/settings-section-header'
import { StateSurface } from '@tc96/patterns/state-surface/composition/state-surface/state-surface'
import { cn } from '@tc96/utils'
import { settingsLoadState } from '../../shared/settings-load-state'
import { defaultSettingsSecurity3Labels } from './labels'
import { SettingsSecurity3Skeleton } from './settings-security-3-skeleton'
import type {
  SettingsSecurity3Labels,
  SettingsSecurity3Props,
  SettingsSecurity3Session,
} from './types'

const deviceIcons = {
  desktop: DesktopIcon,
  mobile: DeviceMobileIcon,
  tablet: DeviceTabletIcon,
}

interface SessionRowProps {
  labels: SettingsSecurity3Labels
  onRevoke?: SettingsSecurity3Props['onRevoke']
  session: SettingsSecurity3Session
}

function SessionRow({ labels, onRevoke, session }: Readonly<SessionRowProps>) {
  const DeviceIcon = deviceIcons[session.device]
  const title = labels.sessionTitle(session.browser, session.system)
  const activity =
    !session.current &&
    session.lastActive &&
    labels.lastActive(session.lastActive)
  const description = [session.location, activity].filter(Boolean).join(' · ')
  const revoke = onRevoke ? (
    <Button
      aria-label={labels.revokeSession(title)}
      onClick={() => onRevoke(session.id)}
      size="sm"
      variant="outline"
    >
      {labels.revoke}
    </Button>
  ) : undefined

  return (
    <SettingsRow
      description={description || undefined}
      leading={
        <IconFrame shape="rounded">
          <DeviceIcon aria-hidden="true" />
        </IconFrame>
      }
      title={title}
      trailing={
        session.current ? (
          <Badge variant="outline">{labels.current}</Badge>
        ) : (
          revoke
        )
      }
    />
  )
}

/**
 * Active sessions: one row per device signed in, with a badge on this device
 * and a revoke button on the others, and one button that signs out every other
 * session. Composes `SettingsSection`, `SettingsRow`, `IconFrame`, `Badge`,
 * `Button` and `StateSurface`. It takes prepared data, calls the handlers and
 * never fetches, filters or stores anything.
 */
export function SettingsSecurity3({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  onRevoke,
  onSignOutOthers,
  sessions,
}: Readonly<SettingsSecurity3Props>) {
  const labels = { ...defaultSettingsSecurity3Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsSecurity3Skeleton />,
  })
  const hasOthers = sessions.some((session) => !session.current)

  return (
    <SettingsSection
      className={cn('w-full', className)}
      header={
        <SettingsSectionHeader
          actions={
            onSignOutOthers && !loadState && hasOthers ? (
              <Button onClick={onSignOutOthers} size="sm" variant="outline">
                {labels.signOutOthers}
              </Button>
            ) : undefined
          }
        >
          <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
          <SettingsSectionDescription>
            {labels.description}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
      }
    >
      {loadState ??
        (sessions.length === 0 ? (
          <StateSurface
            description={labels.emptyDescription}
            kind="empty"
            title={labels.emptyTitle}
          />
        ) : (
          sessions.map((session) => (
            <SessionRow
              key={session.id}
              labels={labels}
              onRevoke={onRevoke}
              session={session}
            />
          ))
        ))}
    </SettingsSection>
  )
}
