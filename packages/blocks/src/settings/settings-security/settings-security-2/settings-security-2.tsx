import {
  ChatTextIcon,
  DeviceMobileIcon,
  KeyIcon,
  LifebuoyIcon,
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
import { SettingsRowActions } from '../../shared/settings-row-actions'
import { defaultSettingsSecurity2Labels } from './labels'
import { SettingsSecurity2Skeleton } from './settings-security-2-skeleton'
import type {
  SettingsSecurity2Labels,
  SettingsSecurity2Method,
  SettingsSecurity2MethodAction,
  SettingsSecurity2PasskeyAction,
  SettingsSecurity2Props,
  SettingsSecurity2RecoveryAction,
} from './types'

const methodIcons = {
  app: DeviceMobileIcon,
  key: KeyIcon,
  sms: ChatTextIcon,
}

interface MethodRowProps {
  labels: SettingsSecurity2Labels
  method: SettingsSecurity2Method
  onMethodAction?: SettingsSecurity2Props['onMethodAction']
  onMethodSetup?: SettingsSecurity2Props['onMethodSetup']
}

function MethodRow({
  labels,
  method,
  onMethodAction,
  onMethodSetup,
}: Readonly<MethodRowProps>) {
  const MethodIcon = methodIcons[method.kind]
  const badge = method.preferred ? (
    <Badge variant="outline">{labels.preferred}</Badge>
  ) : null
  const menu = onMethodAction ? (
    <SettingsRowActions
      actions={[
        ...(method.preferred
          ? []
          : [{ id: 'prefer', label: labels.makePreferred }]),
        { destructive: true, id: 'remove', label: labels.removeMethod },
      ]}
      label={labels.actions(method.title)}
      onAction={(action) =>
        onMethodAction(method.id, action as SettingsSecurity2MethodAction)
      }
    />
  ) : null
  const setUp = onMethodSetup ? (
    <Button
      aria-label={labels.setUpMethod(method.title)}
      onClick={() => onMethodSetup(method.id)}
      size="sm"
      variant="outline"
    >
      {labels.setUp}
    </Button>
  ) : undefined
  const configured =
    badge || menu ? (
      <div className="flex items-center gap-3">
        {badge}
        {menu}
      </div>
    ) : undefined

  return (
    <SettingsRow
      description={method.description}
      leading={
        <IconFrame shape="rounded">
          <MethodIcon aria-hidden="true" />
        </IconFrame>
      }
      title={method.title}
      trailing={method.configured ? configured : setUp}
    />
  )
}

/**
 * Sign-in security: the password, the two-factor methods with the recovery
 * codes, and the passkeys, in three sections. Each two-factor row says whether
 * its method is set up, so the section has no status of its own. Composes
 * `SettingsSection`, `SettingsRow`, `IconFrame`, `Badge`, `Button` and
 * `StateSurface`. It takes prepared data, calls the handlers and never fetches,
 * filters or stores anything.
 */
export function SettingsSecurity2({
  error,
  onRetry,
  pending,
  className,
  labels: labelsProp,
  methods,
  onAddPasskey,
  onChangePassword,
  onMethodAction,
  onMethodSetup,
  onPasskeyAction,
  onRecoveryCodesAction,
  passkeys,
  passwordChangedAt,
  recoveryCodesLeft,
}: Readonly<SettingsSecurity2Props>) {
  const labels = { ...defaultSettingsSecurity2Labels, ...labelsProp }
  const loadState = settingsLoadState({
    error,
    labels,
    onRetry,
    pending,
    skeleton: <SettingsSecurity2Skeleton />,
  })

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>{labels.title}</SettingsSectionTitle>
            <SettingsSectionDescription>
              {labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {loadState ?? (
          <SettingsRow
            description={
              passwordChangedAt
                ? labels.passwordChanged(passwordChangedAt)
                : undefined
            }
            title={labels.passwordTitle}
            trailing={
              onChangePassword ? (
                <Button onClick={onChangePassword} size="sm" variant="outline">
                  {labels.changePassword}
                </Button>
              ) : undefined
            }
          />
        )}
      </SettingsSection>
      {loadState ? null : (
        <>
          <SettingsSection
            header={
              <SettingsSectionHeader>
                <SettingsSectionTitle>
                  {labels.twoFactorTitle}
                </SettingsSectionTitle>
                <SettingsSectionDescription>
                  {labels.twoFactorDescription}
                </SettingsSectionDescription>
              </SettingsSectionHeader>
            }
          >
            {methods.map((method) => (
              <MethodRow
                key={method.id}
                labels={labels}
                method={method}
                onMethodAction={onMethodAction}
                onMethodSetup={onMethodSetup}
              />
            ))}
            {recoveryCodesLeft === undefined ? null : (
              <SettingsRow
                description={labels.recoveryCodesLeft(recoveryCodesLeft)}
                leading={
                  <IconFrame shape="rounded">
                    <LifebuoyIcon aria-hidden="true" />
                  </IconFrame>
                }
                title={labels.recoveryCodesTitle}
                trailing={
                  onRecoveryCodesAction ? (
                    <SettingsRowActions
                      actions={[
                        { id: 'view', label: labels.viewCodes },
                        { id: 'generate', label: labels.generateCodes },
                      ]}
                      label={labels.actions(labels.recoveryCodesTitle)}
                      onAction={(action) =>
                        onRecoveryCodesAction(
                          action as SettingsSecurity2RecoveryAction,
                        )
                      }
                    />
                  ) : undefined
                }
              />
            )}
          </SettingsSection>
          <SettingsSection
            header={
              <SettingsSectionHeader
                actions={
                  onAddPasskey ? (
                    <Button onClick={onAddPasskey} size="sm">
                      {labels.addPasskey}
                    </Button>
                  ) : undefined
                }
              >
                <SettingsSectionTitle>
                  {labels.passkeysTitle}
                </SettingsSectionTitle>
                <SettingsSectionDescription>
                  {labels.passkeysDescription}
                </SettingsSectionDescription>
              </SettingsSectionHeader>
            }
          >
            {passkeys.length === 0 ? (
              <StateSurface
                description={labels.emptyDescription}
                kind="empty"
                title={labels.emptyTitle}
              />
            ) : (
              passkeys.map((passkey) => (
                <SettingsRow
                  description={`${labels.passkeyAdded(passkey.addedAt)} · ${
                    passkey.lastUsed
                      ? labels.passkeyLastUsed(passkey.lastUsed)
                      : labels.passkeyNeverUsed
                  }`}
                  key={passkey.id}
                  title={passkey.name}
                  trailing={
                    onPasskeyAction ? (
                      <SettingsRowActions
                        actions={[
                          { id: 'rename', label: labels.renamePasskey },
                          {
                            destructive: true,
                            id: 'remove',
                            label: labels.removePasskey,
                          },
                        ]}
                        label={labels.actions(passkey.name)}
                        onAction={(action) =>
                          onPasskeyAction(
                            passkey.id,
                            action as SettingsSecurity2PasskeyAction,
                          )
                        }
                      />
                    ) : undefined
                  }
                />
              ))
            )}
          </SettingsSection>
        </>
      )}
    </div>
  )
}
