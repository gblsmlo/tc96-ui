import { DotsThreeIcon, LifebuoyIcon } from '@phosphor-icons/react'
import {
  settingsSecurity1Labels,
  settingsSecurity2Labels,
  settingsSecurity3Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-security'
import {
  SettingsFields,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import { Switch } from '@tc96/primitives/switch'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { withSettingsPage } from '../shared/settings-page.tsx'
import {
  dataExport,
  planControls,
  privacySchema,
} from './fixtures/settings-security-1.ts'
import {
  passkeys,
  passwordChangedAt,
  recoveryCodesLeft,
  twoFactorMethods,
} from './fixtures/settings-security-2.ts'
import {
  currentSession,
  otherSessions,
} from './fixtures/settings-security-3.ts'

/** Settings of how a person signs in and what the account shares. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Security',
})

/** For what the product collects and shares: switches, some tied to a plan, and one action. */
export const SettingsSecurity1 = meta.story({
  args: {
    children: (
      <>
        <SettingsFields onValueChange={fn()} schema={privacySchema} />
        {planControls.map((control) => (
          <SettingsRow
            description={control.description}
            key={control.id}
            title={control.title}
            trailing={
              <Stack align="center" direction="row" gap="3">
                <Badge variant="secondary">
                  {settingsSecurity1Labels[control.plan]}
                </Badge>
                <Switch
                  aria-label={control.title}
                  defaultChecked={control.checked}
                  onCheckedChange={fn()}
                />
              </Stack>
            }
          />
        ))}
        <SettingsRow
          description={dataExport.description}
          title={dataExport.title}
          trailing={
            <Button onClick={fn()} size="sm" variant="outline">
              {dataExport.action}
            </Button>
          }
        />
      </>
    ),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsSecurity1Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsSecurity1Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsSecurity1',
})

/** For how a person signs in: the password, the second step with its recovery codes, and the passkeys. */
export const SettingsSecurity2 = meta.story({
  name: 'SettingsSecurity2',
  render: () => (
    <Stack gap="8">
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsSecurity2Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsSecurity2Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <SettingsRow
          description={settingsSecurity2Labels.passwordChanged(
            passwordChangedAt,
          )}
          title={settingsSecurity2Labels.passwordTitle}
          trailing={
            <Button size="sm" variant="outline">
              {settingsSecurity2Labels.changePassword}
            </Button>
          }
        />
      </SettingsSection>
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsSecurity2Labels.twoFactorTitle}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsSecurity2Labels.twoFactorDescription}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {twoFactorMethods.map(({ icon: Icon, ...method }) => (
          <SettingsRow
            description={method.description}
            key={method.id}
            leading={
              <IconFrame shape="rounded">
                <Icon aria-hidden="true" />
              </IconFrame>
            }
            title={method.title}
            trailing={
              method.configured ? (
                <Stack align="center" direction="row" gap="3">
                  {method.preferred ? (
                    <Badge variant="outline">
                      {settingsSecurity2Labels.preferred}
                    </Badge>
                  ) : null}
                  <Menu>
                    <MenuTrigger
                      aria-label={settingsSecurity2Labels.actions(method.title)}
                      render={<Button size="icon-sm" variant="ghost" />}
                    >
                      <DotsThreeIcon aria-hidden="true" />
                    </MenuTrigger>
                    <MenuPopup align="end">
                      {method.preferred ? null : (
                        <MenuItem>
                          {settingsSecurity2Labels.makePreferred}
                        </MenuItem>
                      )}
                      <MenuItem variant="destructive">
                        {settingsSecurity2Labels.removeMethod}
                      </MenuItem>
                    </MenuPopup>
                  </Menu>
                </Stack>
              ) : (
                <Button
                  aria-label={settingsSecurity2Labels.setUpMethod(method.title)}
                  size="sm"
                  variant="outline"
                >
                  {settingsSecurity2Labels.setUp}
                </Button>
              )
            }
          />
        ))}
        <SettingsRow
          description={settingsSecurity2Labels.recoveryCodesLeft(
            recoveryCodesLeft,
          )}
          leading={
            <IconFrame shape="rounded">
              <LifebuoyIcon aria-hidden="true" />
            </IconFrame>
          }
          title={settingsSecurity2Labels.recoveryCodesTitle}
          trailing={
            <Menu>
              <MenuTrigger
                aria-label={settingsSecurity2Labels.actions(
                  settingsSecurity2Labels.recoveryCodesTitle,
                )}
                render={<Button size="icon-sm" variant="ghost" />}
              >
                <DotsThreeIcon aria-hidden="true" />
              </MenuTrigger>
              <MenuPopup align="end">
                <MenuItem>{settingsSecurity2Labels.viewCodes}</MenuItem>
                <MenuItem>{settingsSecurity2Labels.generateCodes}</MenuItem>
              </MenuPopup>
            </Menu>
          }
        />
      </SettingsSection>
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              <Button size="sm">{settingsSecurity2Labels.addPasskey}</Button>
            }
          >
            <SettingsSectionTitle>
              {settingsSecurity2Labels.passkeysTitle}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsSecurity2Labels.passkeysDescription}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {passkeys.map((passkey) => (
          <SettingsRow
            description={`${settingsSecurity2Labels.passkeyAdded(passkey.addedAt)} · ${
              passkey.lastUsed
                ? settingsSecurity2Labels.passkeyLastUsed(passkey.lastUsed)
                : settingsSecurity2Labels.passkeyNeverUsed
            }`}
            key={passkey.id}
            title={passkey.name}
            trailing={
              <Menu>
                <MenuTrigger
                  aria-label={settingsSecurity2Labels.actions(passkey.name)}
                  render={<Button size="icon-sm" variant="ghost" />}
                >
                  <DotsThreeIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuPopup align="end">
                  <MenuItem>{settingsSecurity2Labels.renamePasskey}</MenuItem>
                  <MenuItem variant="destructive">
                    {settingsSecurity2Labels.removePasskey}
                  </MenuItem>
                </MenuPopup>
              </Menu>
            }
          />
        ))}
      </SettingsSection>
    </Stack>
  ),
})

/** For the devices signed in to an account, with the way to sign out the ones that are not this one. */
export const SettingsSecurity3 = meta.story({
  args: {
    children: (
      <>
        <SettingsRow
          description={currentSession.location}
          leading={
            <IconFrame shape="rounded">
              <currentSession.icon aria-hidden="true" />
            </IconFrame>
          }
          title={settingsSecurity3Labels.sessionTitle(
            currentSession.browser,
            currentSession.system,
          )}
          trailing={
            <Badge variant="outline">{settingsSecurity3Labels.current}</Badge>
          }
        />
        {otherSessions.map(({ icon: Icon, ...session }) => {
          const title = settingsSecurity3Labels.sessionTitle(
            session.browser,
            session.system,
          )
          return (
            <SettingsRow
              description={`${session.location} · ${settingsSecurity3Labels.lastActive(session.lastActive)}`}
              key={session.id}
              leading={
                <IconFrame shape="rounded">
                  <Icon aria-hidden="true" />
                </IconFrame>
              }
              title={title}
              trailing={
                <Button
                  aria-label={settingsSecurity3Labels.revokeSession(title)}
                  onClick={fn()}
                  size="sm"
                  variant="outline"
                >
                  {settingsSecurity3Labels.revoke}
                </Button>
              }
            />
          )
        })}
      </>
    ),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm" variant="outline">
            {settingsSecurity3Labels.signOutOthers}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsSecurity3Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsSecurity3Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsSecurity3',
})
