import { CopyIcon, DotsThreeIcon } from '@phosphor-icons/react'
import {
  settingsIntegration1Labels,
  settingsIntegration2Labels,
  settingsIntegration3Labels,
  settingsIntegration4Labels,
  settingsIntegration5Labels,
  settingsIntegration6Labels,
  settingsIntegration7Labels,
  settingsIntegration8Labels,
  settingsIntegration9Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-integration'
import {
  Amount,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
  StatusBadge,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Card, CardFooter, CardHeader } from '@tc96/primitives/card'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import { Switch } from '@tc96/primitives/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@tc96/primitives/table'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { withSettingsPage } from '../shared/settings-page.tsx'
import { webhookEndpoints } from './fixtures/settings-integration-1.ts'
import { connectedApps } from './fixtures/settings-integration-2.ts'
import { apiKeys } from './fixtures/settings-integration-3.ts'
import { connectionGroups } from './fixtures/settings-integration-4.ts'
import { eventApps } from './fixtures/settings-integration-5.ts'
import { galleryApps } from './fixtures/settings-integration-6.ts'
import { connectors } from './fixtures/settings-integration-7.ts'
import { apiIntegrations } from './fixtures/settings-integration-8.ts'
import { switchGroups } from './fixtures/settings-integration-9.ts'

/** Sections of a settings page for what connects to the product: apps, connectors, webhooks and API keys. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Integration',
})

/** For the webhooks of a workspace, with the last delivery of each address and a mark on the ones that fail. */
export const SettingsIntegration1 = meta.story({
  args: {
    children: webhookEndpoints.map((endpoint) => (
      <SettingsRow
        description={`${settingsIntegration1Labels.eventCount(endpoint.events)} · ${settingsIntegration1Labels.lastDelivery(endpoint.lastDelivery)}`}
        key={endpoint.id}
        title={endpoint.url}
        trailing={
          <Stack align="center" direction="row" gap="3">
            {endpoint.failing ? (
              <StatusBadge status="error">
                {settingsIntegration1Labels.failing}
              </StatusBadge>
            ) : null}
            <Switch
              aria-label={settingsIntegration1Labels.enable(endpoint.url)}
              checked={endpoint.enabled}
              onCheckedChange={fn()}
            />
            <Menu>
              <MenuTrigger
                aria-label={settingsIntegration1Labels.actions(endpoint.url)}
                render={<Button size="icon-sm" variant="ghost" />}
              >
                <DotsThreeIcon aria-hidden="true" />
              </MenuTrigger>
              <MenuPopup align="end">
                <MenuItem onClick={fn()}>
                  {settingsIntegration1Labels.edit}
                </MenuItem>
                <MenuItem onClick={fn()}>
                  {settingsIntegration1Labels.sendTest}
                </MenuItem>
                <MenuItem onClick={fn()} variant="destructive">
                  {settingsIntegration1Labels.delete}
                </MenuItem>
              </MenuPopup>
            </Menu>
          </Stack>
        }
      />
    )),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsIntegration1Labels.newEndpoint}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsIntegration1Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsIntegration1Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsIntegration1',
})

const connectionStates = {
  connected: {
    action: settingsIntegration2Labels.disconnectAction,
    actionLabel: settingsIntegration2Labels.disconnect,
    label: settingsIntegration2Labels.connected,
    status: 'success',
    variant: 'outline',
  },
  disconnected: {
    action: settingsIntegration2Labels.connectAction,
    actionLabel: settingsIntegration2Labels.connect,
    label: settingsIntegration2Labels.disconnected,
    status: 'default',
    variant: 'default',
  },
  error: {
    action: settingsIntegration2Labels.reconnectAction,
    actionLabel: settingsIntegration2Labels.reconnect,
    label: settingsIntegration2Labels.error,
    status: 'error',
    variant: 'outline',
  },
} as const

/** For a few apps with the state of each connection and the one action it asks for. */
export const SettingsIntegration2 = meta.story({
  args: {
    children: connectedApps.map((app) => {
      const state = connectionStates[app.status]

      return (
        <SettingsRow
          description={app.description}
          key={app.id}
          leading={
            <IconFrame shape="rounded" size="lg">
              <img alt="" className="size-6" src={app.logo} />
            </IconFrame>
          }
          title={app.name}
          trailing={
            <Stack align="center" direction="row" gap="3">
              <StatusBadge status={state.status}>{state.label}</StatusBadge>
              <Button
                aria-label={state.action(app.name)}
                onClick={fn()}
                size="sm"
                variant={state.variant}
              >
                {state.actionLabel}
              </Button>
            </Stack>
          }
        />
      )
    }),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsIntegration2Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsIntegration2Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsIntegration2',
})

/** For the API keys of an account, as a table with the token hidden and when each key was last used. */
export const SettingsIntegration3 = meta.story({
  args: {
    children: (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{settingsIntegration3Labels.columnName}</TableHead>
            <TableHead>{settingsIntegration3Labels.columnToken}</TableHead>
            <TableHead>{settingsIntegration3Labels.columnCreated}</TableHead>
            <TableHead>{settingsIntegration3Labels.columnLastUsed}</TableHead>
            <TableHead>{settingsIntegration3Labels.columnStatus}</TableHead>
            <TableHead>
              <span className="sr-only">
                {settingsIntegration3Labels.columnActions}
              </span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {apiKeys.map((key) => (
            <TableRow key={key.id}>
              <TableCell className="font-medium">{key.name}</TableCell>
              <TableCell>
                <Stack align="center" direction="row" gap="1">
                  <Text
                    family="mono"
                    foreground="muted"
                    render={<code />}
                    size="xs"
                  >
                    {key.maskedToken}
                  </Text>
                  <Button
                    aria-label={settingsIntegration3Labels.copy(key.name)}
                    onClick={fn()}
                    size="icon-sm"
                    variant="ghost"
                  >
                    <CopyIcon aria-hidden="true" />
                  </Button>
                </Stack>
              </TableCell>
              <TableCell>
                <Text foreground="muted" size="sm">
                  {key.createdAt}
                </Text>
              </TableCell>
              <TableCell>
                <Text foreground="muted" size="sm">
                  {key.lastUsed ?? settingsIntegration3Labels.neverUsed}
                </Text>
              </TableCell>
              <TableCell>
                <Switch
                  aria-label={settingsIntegration3Labels.status(key.name)}
                  checked={key.active}
                  onCheckedChange={fn()}
                />
              </TableCell>
              <TableCell className="text-end">
                <Menu>
                  <MenuTrigger
                    aria-label={settingsIntegration3Labels.actions(key.name)}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem onClick={fn()}>
                      {settingsIntegration3Labels.rotate}
                    </MenuItem>
                    <MenuItem onClick={fn()} variant="destructive">
                      {settingsIntegration3Labels.revoke}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsIntegration3Labels.newKey}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsIntegration3Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsIntegration3Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsIntegration3',
})

const reviewStates = {
  connected: { label: settingsIntegration4Labels.connected, status: 'success' },
  review: { label: settingsIntegration4Labels.review, status: 'warning' },
} as const

/** For many connections, in one card per type, with the state of each and the rest of the actions in a menu. */
export const SettingsIntegration4 = meta.story({
  args: {
    children: (
      <>
        <SettingsSectionHeader
          actions={
            <Button onClick={fn()} size="sm">
              {settingsIntegration4Labels.newConnection}
            </Button>
          }
        >
          <SettingsSectionTitle>
            {settingsIntegration4Labels.title}
          </SettingsSectionTitle>
          <SettingsSectionDescription>
            {settingsIntegration4Labels.description}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
        {connectionGroups.map((group) => (
          <SettingsSection
            header={
              <SettingsSectionHeader>
                <SettingsSectionTitle level={3}>
                  {group.title}
                </SettingsSectionTitle>
              </SettingsSectionHeader>
            }
            key={group.id}
          >
            {group.apps.map((app) => (
              <SettingsRow
                description={app.description}
                key={app.id}
                leading={
                  <IconFrame shape="rounded" size="lg">
                    <img alt="" className="size-6" src={app.logo} />
                  </IconFrame>
                }
                title={app.name}
                trailing={
                  <Stack align="center" direction="row" gap="3">
                    <StatusBadge status={reviewStates[app.status].status}>
                      {reviewStates[app.status].label}
                    </StatusBadge>
                    <Menu>
                      <MenuTrigger
                        aria-label={settingsIntegration4Labels.actions(
                          app.name,
                        )}
                        render={<Button size="icon-sm" variant="ghost" />}
                      >
                        <DotsThreeIcon aria-hidden="true" />
                      </MenuTrigger>
                      <MenuPopup align="end">
                        <MenuItem onClick={fn()}>
                          {settingsIntegration4Labels.sync}
                        </MenuItem>
                        <MenuItem onClick={fn()}>
                          {settingsIntegration4Labels.manage}
                        </MenuItem>
                        <MenuItem onClick={fn()} variant="destructive">
                          {settingsIntegration4Labels.disconnect}
                        </MenuItem>
                      </MenuPopup>
                    </Menu>
                  </Stack>
                }
              />
            ))}
          </SettingsSection>
        ))}
      </>
    ),
  },
  name: 'SettingsIntegration4',
  render: (args) => <Stack gap="6">{args.children}</Stack>,
})

/** For apps that receive events, with a switch per event under each connected app. */
export const SettingsIntegration5 = meta.story({
  args: {
    children: eventApps.map((app) => (
      <div key={app.id}>
        <SettingsRow
          description={app.description}
          leading={
            <IconFrame shape="rounded" size="lg">
              <img alt="" className="size-6" src={app.logo} />
            </IconFrame>
          }
          title={app.name}
          trailing={
            <Button
              aria-label={
                app.connected
                  ? settingsIntegration5Labels.disconnectAction(app.name)
                  : settingsIntegration5Labels.connectAction(app.name)
              }
              onClick={fn()}
              size="sm"
              variant={app.connected ? 'outline' : 'default'}
            >
              {app.connected
                ? settingsIntegration5Labels.disconnect
                : settingsIntegration5Labels.connect}
            </Button>
          }
        />
        {app.channels ? (
          <div className="ps-14">
            {app.channels.map((channel) => (
              <SettingsRow
                description={channel.description}
                key={channel.id}
                title={channel.label}
                trailing={
                  <Switch
                    aria-label={settingsIntegration5Labels.channelAction(
                      app.name,
                      channel.label,
                    )}
                    checked={channel.enabled}
                    onCheckedChange={fn()}
                  />
                }
              />
            ))}
          </div>
        ) : null}
      </div>
    )),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsIntegration5Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsIntegration5Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsIntegration5',
})

/** For a gallery of tools to discover, one card each, with a switch that pauses a connected one. */
export const SettingsIntegration6 = meta.story({
  args: {
    children: (
      <>
        <SettingsSectionHeader>
          <SettingsSectionTitle>
            {settingsIntegration6Labels.title}
          </SettingsSectionTitle>
          <SettingsSectionDescription>
            {settingsIntegration6Labels.description}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
        <Grid className="sm:grid-cols-2 lg:grid-cols-3" gap="4">
          {galleryApps.map((app) => (
            <Card key={app.id}>
              <CardHeader>
                <Stack align="center" direction="row" gap="3">
                  <IconFrame shape="rounded" size="lg">
                    <img alt="" className="size-6" src={app.logo} />
                  </IconFrame>
                  <Text render={<h3 />} size="sm" weight="medium">
                    {app.name}
                  </Text>
                </Stack>
                <Text foreground="muted" render={<p />} size="sm">
                  {app.description}
                </Text>
              </CardHeader>
              <CardFooter className="justify-between gap-3">
                <Button
                  aria-label={
                    app.connected
                      ? settingsIntegration6Labels.disconnectAction(app.name)
                      : settingsIntegration6Labels.connectAction(app.name)
                  }
                  onClick={fn()}
                  size="sm"
                  variant={app.connected ? 'outline' : 'default'}
                >
                  {app.connected
                    ? settingsIntegration6Labels.disconnect
                    : settingsIntegration6Labels.connect}
                </Button>
                <Switch
                  aria-label={settingsIntegration6Labels.enableAction(app.name)}
                  checked={app.enabled}
                  disabled={!app.connected}
                  onCheckedChange={fn()}
                />
              </CardFooter>
            </Card>
          ))}
        </Grid>
      </>
    ),
  },
  name: 'SettingsIntegration6',
  parameters: { container: 'lg' },
  render: (args) => (
    <Stack
      gap="3"
      render={<section aria-label={settingsIntegration6Labels.title} />}
    >
      {args.children}
    </Stack>
  ),
})

const availability = {
  available: {
    label: settingsIntegration7Labels.available,
    status: 'default',
    variant: 'default',
  },
  connected: {
    label: settingsIntegration7Labels.connected,
    status: 'success',
    variant: 'outline',
  },
  preview: {
    label: settingsIntegration7Labels.preview,
    status: 'plan',
    variant: 'default',
  },
} as const

/** For connectors to install or set up, with a button to build one of your own. */
export const SettingsIntegration7 = meta.story({
  args: {
    children: connectors.map((connector) => {
      const state = availability[connector.status]

      return (
        <SettingsRow
          description={connector.description}
          key={connector.id}
          leading={
            <IconFrame shape="rounded" size="lg">
              <img alt="" className="size-6" src={connector.logo} />
            </IconFrame>
          }
          title={connector.name}
          trailing={
            <Stack align="center" direction="row" gap="3">
              <StatusBadge status={state.status}>{state.label}</StatusBadge>
              <Button
                aria-label={settingsIntegration7Labels.action(
                  connector.name,
                  connector.actionLabel,
                )}
                onClick={fn()}
                size="sm"
                variant={state.variant}
              >
                {connector.actionLabel}
              </Button>
            </Stack>
          }
        />
      )
    }),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm" variant="outline">
            {settingsIntegration7Labels.build}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsIntegration7Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsIntegration7Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsIntegration7',
})

/** For the key and the daily use of many API integrations, with one switch that pauses them all. */
export const SettingsIntegration8 = meta.story({
  args: {
    children: (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              {settingsIntegration8Labels.integrationColumn}
            </TableHead>
            <TableHead>{settingsIntegration8Labels.keyColumn}</TableHead>
            <TableHead>{settingsIntegration8Labels.callsColumn}</TableHead>
            <TableHead className="text-end">
              {settingsIntegration8Labels.enabledColumn}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {apiIntegrations.items.map((integration) => (
            <TableRow key={integration.id}>
              <TableCell className="font-medium">
                <Stack align="center" direction="row" gap="3">
                  <IconFrame shape="rounded" size="lg">
                    <img alt="" className="size-6" src={integration.logo} />
                  </IconFrame>
                  {integration.name}
                </Stack>
              </TableCell>
              <TableCell>
                <Stack align="center" direction="row" gap="1">
                  <Text
                    family="mono"
                    foreground="muted"
                    render={<code />}
                    size="xs"
                  >
                    {integration.keyPreview}
                  </Text>
                  <Button
                    aria-label={settingsIntegration8Labels.copyAction(
                      integration.name,
                    )}
                    onClick={fn()}
                    size="icon-sm"
                    variant="ghost"
                  >
                    <CopyIcon aria-hidden="true" />
                  </Button>
                </Stack>
              </TableCell>
              <TableCell>
                <Text foreground="muted" size="sm">
                  <Amount
                    format={{ style: 'decimal' }}
                    value={integration.calls}
                  />
                </Text>
              </TableCell>
              <TableCell className="text-end">
                <Switch
                  aria-label={settingsIntegration8Labels.enableAction(
                    integration.name,
                  )}
                  checked={integration.enabled}
                  disabled={apiIntegrations.allPaused}
                  onCheckedChange={fn()}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    header: (
      <SettingsSectionHeader
        actions={
          <Stack align="center" direction="row">
            <Switch
              aria-labelledby="pause-all"
              checked={apiIntegrations.allPaused}
              onCheckedChange={fn()}
            />
            <Text id="pause-all" size="sm">
              {settingsIntegration8Labels.pauseAll}
            </Text>
          </Stack>
        }
      >
        <SettingsSectionTitle>
          {settingsIntegration8Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsIntegration8Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsIntegration8',
})

const problems = {
  error: { label: settingsIntegration9Labels.error, status: 'error' },
  review: { label: settingsIntegration9Labels.review, status: 'warning' },
} as const

/** For the same groups when each app is turned on and off by a switch, with a mark only on the ones that need attention. */
export const SettingsIntegration9 = meta.story({
  args: {
    children: (
      <>
        <SettingsSectionHeader
          actions={
            <Button onClick={fn()} size="sm">
              {settingsIntegration9Labels.newConnection}
            </Button>
          }
        >
          <SettingsSectionTitle>
            {settingsIntegration9Labels.title}
          </SettingsSectionTitle>
          <SettingsSectionDescription>
            {settingsIntegration9Labels.description}
          </SettingsSectionDescription>
        </SettingsSectionHeader>
        {switchGroups.map((group) => (
          <SettingsSection
            header={
              <SettingsSectionHeader>
                <SettingsSectionTitle level={3}>
                  {group.title}
                </SettingsSectionTitle>
              </SettingsSectionHeader>
            }
            key={group.id}
          >
            {group.apps.map((app) => (
              <SettingsRow
                description={app.description}
                key={app.id}
                leading={
                  <IconFrame shape="rounded" size="lg">
                    <img alt="" className="size-6" src={app.logo} />
                  </IconFrame>
                }
                title={app.name}
                trailing={
                  <Stack
                    align="end"
                    className="sm:flex-row sm:items-center sm:gap-3"
                  >
                    {app.status ? (
                      <StatusBadge status={problems[app.status].status}>
                        {problems[app.status].label}
                      </StatusBadge>
                    ) : null}
                    <Stack align="center" direction="row" gap="3">
                      <Switch
                        aria-label={settingsIntegration9Labels.connection(
                          app.name,
                        )}
                        checked={app.connected}
                        onCheckedChange={fn()}
                      />
                      <Menu>
                        <MenuTrigger
                          aria-label={settingsIntegration9Labels.actions(
                            app.name,
                          )}
                          render={<Button size="icon-sm" variant="ghost" />}
                        >
                          <DotsThreeIcon aria-hidden="true" />
                        </MenuTrigger>
                        <MenuPopup align="end">
                          <MenuItem onClick={fn()}>
                            {settingsIntegration9Labels.sync}
                          </MenuItem>
                          <MenuItem onClick={fn()}>
                            {settingsIntegration9Labels.manage}
                          </MenuItem>
                        </MenuPopup>
                      </Menu>
                    </Stack>
                  </Stack>
                }
              />
            ))}
          </SettingsSection>
        ))}
      </>
    ),
  },
  name: 'SettingsIntegration9',
  render: (args) => <Stack gap="6">{args.children}</Stack>,
})
