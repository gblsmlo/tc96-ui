import {
  CameraIcon,
  CopyIcon,
  DotsThreeIcon,
  EyeIcon,
  EyeSlashIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import { copyToClipboard } from '@tc96/core/helpers/clipboard'
import {
  settingsAgent1Labels,
  settingsAgent2Labels,
  settingsAgent3Labels,
  settingsAgent4Labels,
  settingsAgent5Labels,
  settingsAgent6Labels,
  settingsAgent7Labels,
  settingsAgent8Labels,
  settingsAgent9Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-agent'
import {
  defineSettings,
  SettingsFields,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
  StatusBadge,
} from '@tc96/patterns'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Grid } from '@tc96/primitives/grid'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { visibilityIcons } from '@tc96/primitives/lib/vocabulary'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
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
import { Textarea } from '@tc96/primitives/textarea'
import { Fragment, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { withSettingsPage } from '../shared/settings-page.tsx'
import {
  agentIdentity,
  conversationStarters,
} from './fixtures/settings-agent-1.ts'
import {
  agentExecution,
  agentModels,
  agentRuntimes,
  maxConcurrency,
} from './fixtures/settings-agent-2.ts'
import {
  agentGrants,
  agentOwner,
  agentRoles,
} from './fixtures/settings-agent-3.ts'
import { agentVariables } from './fixtures/settings-agent-4.ts'
import { agentArguments, commandWords } from './fixtures/settings-agent-5.ts'
import {
  agentCapabilities,
  approvalModes,
} from './fixtures/settings-agent-6.ts'
import { agentSkills, skillSourceIcons } from './fixtures/settings-agent-7.ts'
import {
  mcpServers,
  serverBadges,
  transportIcons,
} from './fixtures/settings-agent-8.ts'
import { agentApps, appPermissions } from './fixtures/settings-agent-9.ts'

/** Settings of one agent: who it is, where it runs, who uses it and what it can reach. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Agent',
})

/** For who an agent is to the people who use it, and the sentences that start a conversation, in order. */
export const SettingsAgent1 = meta.story({
  name: 'SettingsAgent1',
  render: () => (
    <Stack gap="8">
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsAgent1Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsAgent1Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <SettingsFields
          schema={defineSettings({
            defaults: { name: agentIdentity.name },
            fields: [
              { control: 'slot', id: 'avatar' },
              {
                control: 'input',
                description: settingsAgent1Labels.nameDescription,
                id: 'name',
                title: settingsAgent1Labels.nameTitle,
              },
              { control: 'slot', id: 'description' },
            ],
          })}
          slots={{
            avatar: (
              <SettingsRow
                description={settingsAgent1Labels.avatarDescription}
                title={settingsAgent1Labels.avatarTitle}
                trailing={
                  <Avatar
                    aria-label={settingsAgent1Labels.uploadAvatar}
                    className="group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background"
                    render={<button type="button" />}
                    size="lg"
                  >
                    <AvatarFallback>{agentIdentity.initials}</AvatarFallback>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 z-20 flex items-center justify-center bg-foreground/64 text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <CameraIcon className="size-4" />
                    </span>
                  </Avatar>
                }
              />
            ),
            description: (
              <SettingsRow
                description={settingsAgent1Labels.descriptionDescription}
                title={settingsAgent1Labels.descriptionTitle}
                trailing={
                  <Textarea
                    aria-label={settingsAgent1Labels.descriptionTitle}
                    className="w-56 sm:w-80"
                    defaultValue={agentIdentity.description}
                  />
                }
              />
            ),
          }}
        />
      </SettingsSection>
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              <Button size="sm">{settingsAgent1Labels.addStarter}</Button>
            }
          >
            <SettingsSectionTitle>
              {settingsAgent1Labels.startersTitle}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsAgent1Labels.startersDescription}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {conversationStarters.map((starter, index) => (
          <SettingsRow
            key={starter.id}
            title={starter.text}
            trailing={
              <Menu>
                <MenuTrigger
                  aria-label={settingsAgent1Labels.starterActions(starter.text)}
                  render={<Button size="icon-sm" variant="ghost" />}
                >
                  <DotsThreeIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuPopup align="end">
                  <MenuItem>{settingsAgent1Labels.editStarter}</MenuItem>
                  <MenuItem disabled={index === 0}>
                    {settingsAgent1Labels.moveStarterUp}
                  </MenuItem>
                  <MenuItem
                    disabled={index === conversationStarters.length - 1}
                  >
                    {settingsAgent1Labels.moveStarterDown}
                  </MenuItem>
                  <MenuItem variant="destructive">
                    {settingsAgent1Labels.removeStarter}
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

/** For where an agent runs, the model it calls and how many tasks it takes at once. */
export const SettingsAgent2 = meta.story({
  name: 'SettingsAgent2',
  render: function Render() {
    const [execution, setExecution] = useState(agentExecution)
    const [refused, setRefused] = useState(false)

    return (
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsAgent2Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsAgent2Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <SettingsFields
          errors={{
            concurrency: refused
              ? settingsAgent2Labels.concurrencyInvalid(maxConcurrency)
              : undefined,
          }}
          onValueChange={(next, { id }) => {
            if (id === 'concurrency') {
              const tasks = Number(next.concurrency)
              const valid =
                Number.isInteger(tasks) && tasks >= 1 && tasks <= maxConcurrency
              setRefused(!valid)
              if (!valid) return
            }
            setExecution({ ...execution, [id]: next[id] })
          }}
          schema={defineSettings({
            defaults: agentExecution,
            fields: [
              {
                control: 'select',
                description: settingsAgent2Labels.runtimeDescription,
                id: 'runtime',
                options: agentRuntimes,
                title: settingsAgent2Labels.runtime,
              },
              {
                control: 'select',
                description: settingsAgent2Labels.modelDescription,
                id: 'model',
                options: agentModels,
                title: settingsAgent2Labels.model,
              },
              {
                control: 'input',
                description: settingsAgent2Labels.concurrencyDescription,
                id: 'concurrency',
                inputMode: 'numeric',
                title: settingsAgent2Labels.concurrency,
                unit: settingsAgent2Labels.concurrencyUnit,
              },
            ],
          })}
          value={execution}
        />
      </SettingsSection>
    )
  },
})

/** For who finds an agent, and what each person or team may do with it. */
export const SettingsAgent3 = meta.story({
  name: 'SettingsAgent3',
  render: function Render() {
    const [visibility, setVisibility] = useState('private')
    const visibilities = [
      { label: settingsAgent3Labels.private, value: 'private' },
      { label: settingsAgent3Labels.workspace, value: 'workspace' },
    ]

    return (
      <Stack gap="8">
        <SettingsSection
          header={
            <SettingsSectionHeader>
              <SettingsSectionTitle>
                {settingsAgent3Labels.title}
              </SettingsSectionTitle>
              <SettingsSectionDescription>
                {settingsAgent3Labels.description}
              </SettingsSectionDescription>
            </SettingsSectionHeader>
          }
        >
          <SettingsRow
            description={
              visibility === 'private'
                ? settingsAgent3Labels.privateDescription
                : settingsAgent3Labels.workspaceDescription
            }
            leading={
              <IconFrame size="sm">
                {visibility === 'private' ? (
                  <visibilityIcons.restricted aria-hidden="true" />
                ) : (
                  <visibilityIcons.workspace aria-hidden="true" />
                )}
              </IconFrame>
            }
            title={settingsAgent3Labels.visibility}
            trailing={
              <Select
                items={visibilities}
                onValueChange={(next) => {
                  if (next) setVisibility(next)
                }}
                value={visibility}
              >
                <SelectTrigger
                  aria-label={settingsAgent3Labels.visibility}
                  className="w-44"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup
                  listProps={{ 'aria-label': settingsAgent3Labels.visibility }}
                >
                  {visibilities.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            }
          />
        </SettingsSection>
        <SettingsSection
          header={
            <SettingsSectionHeader
              actions={<Button size="sm">{settingsAgent3Labels.add}</Button>}
            >
              <SettingsSectionTitle>
                {settingsAgent3Labels.grantsTitle}
              </SettingsSectionTitle>
              <SettingsSectionDescription>
                {settingsAgent3Labels.grantsDescription}
              </SettingsSectionDescription>
            </SettingsSectionHeader>
          }
        >
          <SettingsRow
            description={
              <span className="wrap-anywhere">{agentOwner.email}</span>
            }
            leading={
              <Avatar>
                <AvatarFallback>{agentOwner.initials}</AvatarFallback>
              </Avatar>
            }
            title={agentOwner.name}
            trailing={
              <>
                <Text className="w-44 px-3" foreground="muted" size="sm">
                  {settingsAgent3Labels.owner}
                </Text>
                <span aria-hidden="true" className="size-8 sm:size-7" />
              </>
            }
          />
          {agentGrants.map((grant) => (
            <SettingsRow
              description={
                <span className="wrap-anywhere">{grant.description}</span>
              }
              key={grant.id}
              leading={
                grant.initials ? (
                  <Avatar>
                    <AvatarFallback>{grant.initials}</AvatarFallback>
                  </Avatar>
                ) : (
                  <IconFrame size="sm">
                    <UsersThreeIcon aria-hidden="true" />
                  </IconFrame>
                )
              }
              title={grant.name}
              trailing={
                <>
                  <Select items={agentRoles} defaultValue={grant.role}>
                    <SelectTrigger
                      aria-label={settingsAgent3Labels.grantRole(grant.name)}
                      className="w-44"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectPopup
                      listProps={{
                        'aria-label': settingsAgent3Labels.grantRole(
                          grant.name,
                        ),
                      }}
                    >
                      {agentRoles.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectPopup>
                  </Select>
                  <Menu>
                    <MenuTrigger
                      aria-label={settingsAgent3Labels.actions(grant.name)}
                      render={<Button size="icon-sm" variant="ghost" />}
                    >
                      <DotsThreeIcon aria-hidden="true" />
                    </MenuTrigger>
                    <MenuPopup align="end">
                      <MenuItem variant="destructive">
                        {settingsAgent3Labels.remove}
                      </MenuItem>
                    </MenuPopup>
                  </Menu>
                </>
              }
            />
          ))}
        </SettingsSection>
      </Stack>
    )
  },
})

/** For the variables an agent starts with, where a secret stays hidden until someone reveals it. */
export const SettingsAgent4 = meta.story({
  name: 'SettingsAgent4',
  render: function Render() {
    const [revealed, setRevealed] = useState<string[]>([])

    return (
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={<Button size="sm">{settingsAgent4Labels.add}</Button>}
          >
            <SettingsSectionTitle>
              {settingsAgent4Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsAgent4Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{settingsAgent4Labels.columnKey}</TableHead>
              <TableHead>{settingsAgent4Labels.columnValue}</TableHead>
              <TableHead>
                <span className="sr-only">
                  {settingsAgent4Labels.columnActions}
                </span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agentVariables.map(({ id, key, secret, value }) => {
              const shown = !secret || revealed.includes(id)
              return (
                <TableRow key={id}>
                  <TableCell>
                    <Text
                      family="mono"
                      render={<code />}
                      size="xs"
                      weight="medium"
                    >
                      {key}
                    </Text>
                  </TableCell>
                  <TableCell className="w-full">
                    <Stack align="center" direction="row" gap="1">
                      <Text
                        className="min-w-0 whitespace-normal break-all"
                        family="mono"
                        foreground="muted"
                        render={<code />}
                        size="xs"
                      >
                        {shown ? (
                          value
                        ) : (
                          <>
                            <span
                              aria-hidden="true"
                              className="whitespace-nowrap"
                            >
                              ••••••••
                            </span>
                            <span className="sr-only">
                              {settingsAgent4Labels.hiddenValue}
                            </span>
                          </>
                        )}
                      </Text>
                      {secret ? (
                        <Button
                          aria-label={
                            shown
                              ? settingsAgent4Labels.hide(key)
                              : settingsAgent4Labels.reveal(key)
                          }
                          onClick={() =>
                            setRevealed(
                              shown
                                ? revealed.filter((item) => item !== id)
                                : [...revealed, id],
                            )
                          }
                          size="icon-sm"
                          variant="ghost"
                        >
                          {shown ? (
                            <EyeSlashIcon aria-hidden="true" />
                          ) : (
                            <EyeIcon aria-hidden="true" />
                          )}
                        </Button>
                      ) : null}
                      <Button
                        aria-label={settingsAgent4Labels.copy(key)}
                        onClick={() => void copyToClipboard(value)}
                        size="icon-sm"
                        variant="ghost"
                      >
                        <CopyIcon aria-hidden="true" />
                      </Button>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Menu>
                      <MenuTrigger
                        aria-label={settingsAgent4Labels.actions(key)}
                        render={<Button size="icon-sm" variant="ghost" />}
                      >
                        <DotsThreeIcon aria-hidden="true" />
                      </MenuTrigger>
                      <MenuPopup align="end">
                        <MenuItem>{settingsAgent4Labels.edit}</MenuItem>
                        <MenuItem variant="destructive">
                          {settingsAgent4Labels.remove}
                        </MenuItem>
                      </MenuPopup>
                    </Menu>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </SettingsSection>
    )
  },
})

/** For the arguments a runtime receives, in order, and the command they result in. */
export const SettingsAgent5 = meta.story({
  name: 'SettingsAgent5',
  render: () => (
    <Stack gap="8">
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={<Button size="sm">{settingsAgent5Labels.add}</Button>}
          >
            <SettingsSectionTitle>
              {settingsAgent5Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsAgent5Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {agentArguments.map((argument, index) => (
          <SettingsRow
            description={argument.description}
            key={argument.id}
            title={
              <Text
                className="break-words"
                family="mono"
                render={<code />}
                size="sm"
                weight="semibold"
              >
                {argument.text}
              </Text>
            }
            trailing={
              <Menu>
                <MenuTrigger
                  aria-label={settingsAgent5Labels.actions(argument.text)}
                  render={<Button size="icon-sm" variant="ghost" />}
                >
                  <DotsThreeIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuPopup align="end">
                  <MenuItem>{settingsAgent5Labels.edit}</MenuItem>
                  <MenuItem disabled={index === 0}>
                    {settingsAgent5Labels.moveUp}
                  </MenuItem>
                  <MenuItem disabled={index === agentArguments.length - 1}>
                    {settingsAgent5Labels.moveDown}
                  </MenuItem>
                  <MenuItem variant="destructive">
                    {settingsAgent5Labels.remove}
                  </MenuItem>
                </MenuPopup>
              </Menu>
            }
          />
        ))}
      </SettingsSection>
      <SettingsSection>
        <SettingsRow
          description={
            <Text family="mono" foreground="muted" render={<code />} size="sm">
              {commandWords.map((word) => (
                <Fragment key={word}>
                  <span className="inline-block max-w-full wrap-anywhere">
                    {word}
                  </span>{' '}
                </Fragment>
              ))}
            </Text>
          }
          title={settingsAgent5Labels.commandLine}
          trailing={
            <Button
              aria-label={settingsAgent5Labels.copyCommandLine}
              onClick={() => void copyToClipboard(commandWords.join(' '))}
              size="icon-sm"
              variant="ghost"
            >
              <CopyIcon aria-hidden="true" />
            </Button>
          }
        />
      </SettingsSection>
    </Stack>
  ),
})

/** For what an agent can do, and when it asks a person before doing it. */
export const SettingsAgent6 = meta.story({
  name: 'SettingsAgent6',
  render: function Render() {
    const [capabilities, setCapabilities] = useState(agentCapabilities)
    const change = (
      id: string,
      next: Partial<(typeof agentCapabilities)[number]>,
    ) =>
      setCapabilities(
        capabilities.map((item) =>
          item.id === id ? { ...item, ...next } : item,
        ),
      )

    return (
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsAgent6Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsAgent6Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {capabilities.map(({ icon: Icon, ...item }) => (
          <Grid
            className="grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]"
            gap="0"
            key={item.id}
          >
            <SettingsRow
              description={item.description}
              leading={
                <IconFrame size="sm">
                  <Icon aria-hidden="true" />
                </IconFrame>
              }
              title={item.title}
            />
            {item.enabled ? (
              <Select
                items={approvalModes}
                onValueChange={(next) => {
                  if (next) change(item.id, { approval: next })
                }}
                value={item.approval}
              >
                <SelectTrigger
                  aria-label={settingsAgent6Labels.approval(item.title)}
                  className="col-start-1 row-start-2 ms-11 mb-3 w-44 sm:col-start-2 sm:row-start-1 sm:ms-0 sm:mb-0"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup
                  listProps={{
                    'aria-label': settingsAgent6Labels.approval(item.title),
                  }}
                >
                  {approvalModes.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            ) : null}
            <Switch
              aria-label={item.title}
              checked={item.enabled}
              className="col-start-2 row-start-1 sm:col-start-3"
              onCheckedChange={(enabled) => change(item.id, { enabled })}
            />
          </Grid>
        ))}
      </SettingsSection>
    )
  },
})

/** For the skills an agent loads, where each one comes from and which have a new version. */
export const SettingsAgent7 = meta.story({
  args: {
    children: agentSkills.map((skill) => {
      const SourceIcon = skillSourceIcons[skill.source]
      return (
        <SettingsRow
          description={
            <span className="wrap-anywhere">
              {[
                skill.repository ?? settingsAgent7Labels.sources[skill.source],
                settingsAgent7Labels.version(skill.version),
                skill.updateVersion &&
                  settingsAgent7Labels.updateAvailable(skill.updateVersion),
              ]
                .filter(Boolean)
                .join(' · ')}
            </span>
          }
          key={skill.id}
          leading={
            <IconFrame size="sm">
              <SourceIcon aria-hidden="true" />
            </IconFrame>
          }
          title={skill.name}
          trailing={
            <>
              <Switch
                aria-label={skill.name}
                defaultChecked={skill.enabled}
                onCheckedChange={fn()}
              />
              <Menu>
                <MenuTrigger
                  aria-label={settingsAgent7Labels.actions(skill.name)}
                  render={<Button size="icon-sm" variant="ghost" />}
                >
                  <DotsThreeIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuPopup align="end">
                  {skill.updateVersion ? (
                    <MenuItem onClick={fn()}>
                      {settingsAgent7Labels.update(skill.updateVersion)}
                    </MenuItem>
                  ) : null}
                  <MenuItem onClick={fn()} variant="destructive">
                    {settingsAgent7Labels.remove}
                  </MenuItem>
                </MenuPopup>
              </Menu>
            </>
          }
        />
      )
    }),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsAgent7Labels.add}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsAgent7Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsAgent7Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsAgent7',
})

/** For the MCP servers that give an agent its tools, and whether each one answers. */
export const SettingsAgent8 = meta.story({
  args: {
    children: mcpServers.map((server) => {
      const TransportIcon = transportIcons[server.transport]
      return (
        <SettingsRow
          description={`${settingsAgent8Labels.transports[server.transport]} · ${settingsAgent8Labels.toolCount(server.tools)}`}
          key={server.id}
          leading={
            <IconFrame size="sm">
              <TransportIcon aria-hidden="true" />
            </IconFrame>
          }
          title={<span className="wrap-anywhere">{server.name}</span>}
          trailing={
            <Stack align="end" className="sm:flex-row sm:items-center sm:gap-3">
              <StatusBadge status={serverBadges[server.status]}>
                {settingsAgent8Labels.status[server.status]}
              </StatusBadge>
              <Stack align="center" direction="row">
                <Switch
                  aria-label={server.name}
                  defaultChecked={server.enabled}
                  onCheckedChange={fn()}
                />
                <Menu>
                  <MenuTrigger
                    aria-label={settingsAgent8Labels.actions(server.name)}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem onClick={fn()}>
                      {settingsAgent8Labels.edit}
                    </MenuItem>
                    <MenuItem onClick={fn()}>
                      {settingsAgent8Labels.reconnect}
                    </MenuItem>
                    <MenuItem onClick={fn()} variant="destructive">
                      {settingsAgent8Labels.remove}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              </Stack>
            </Stack>
          }
        />
      )
    }),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsAgent8Labels.add}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsAgent8Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsAgent8Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsAgent8',
})

/** For the connected apps an agent may use, and what it may do in each. */
export const SettingsAgent9 = meta.story({
  name: 'SettingsAgent9',
  render: function Render() {
    const [apps, setApps] = useState(agentApps)
    const change = (id: string, next: Partial<(typeof agentApps)[number]>) =>
      setApps(
        apps.map((item) => (item.id === id ? { ...item, ...next } : item)),
      )

    return (
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsAgent9Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsAgent9Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {apps.map((item) => (
          <Grid
            className="grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]"
            gap="0"
            key={item.id}
          >
            <SettingsRow
              description={item.description}
              leading={
                <IconFrame shape="rounded" size="lg">
                  <img
                    alt=""
                    className="size-6"
                    src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(item.logo.svg)}`}
                  />
                </IconFrame>
              }
              title={item.name}
            />
            {item.enabled ? (
              <Select
                items={appPermissions}
                onValueChange={(next) => {
                  if (next) change(item.id, { permission: next })
                }}
                value={item.permission}
              >
                <SelectTrigger
                  aria-label={settingsAgent9Labels.permission(item.name)}
                  className="col-start-1 row-start-2 ms-14 mb-3 w-44 sm:col-start-2 sm:row-start-1 sm:ms-0 sm:mb-0"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectPopup
                  listProps={{
                    'aria-label': settingsAgent9Labels.permission(item.name),
                  }}
                >
                  {appPermissions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectPopup>
              </Select>
            ) : null}
            <Switch
              aria-label={item.name}
              checked={item.enabled}
              className="col-start-2 row-start-1 sm:col-start-3"
              onCheckedChange={(enabled) => change(item.id, { enabled })}
            />
          </Grid>
        ))}
      </SettingsSection>
    )
  },
})
