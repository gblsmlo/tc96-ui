import {
  CaretDownIcon,
  LockSimpleIcon,
  WrenchIcon,
} from '@phosphor-icons/react'
import {
  agentTools1Labels,
  agentTools2Labels,
} from '@tc96/locales/pt-BR/blocks/ai-agents/agent-tools'
import {
  PageFrame,
  RecordGroup,
  RecordGroupItem,
  SidePanel,
  StatusBadge,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Card } from '@tc96/primitives/card'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@tc96/primitives/collapsible'
import { IconFrame } from '@tc96/primitives/icon-frame'
import {
  RadioGroupPrimitive,
  RadioPrimitive,
} from '@tc96/primitives/radio-group'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@tc96/primitives/select'
import {
  Sheet,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@tc96/primitives/sheet'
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
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import {
  permissionTools,
  toolPermissions,
  toolSources,
} from './fixtures/agent-tools-1.ts'
import { inspectedTools } from './fixtures/agent-tools-2.ts'

/** The tools of an agent: what it may do alone, and what each tool does as the model reads it. */
const meta = preview.meta({
  component: Stack,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/AI & Agents/Agent Tools',
})

/** For what an agent may do alone, tool by tool or for a whole source at once. */
export const AgentTools1 = meta.story({
  name: 'AgentTools1',
  render: function Render() {
    const [tools, setTools] = useState(permissionTools)
    return (
      <Stack
        className="@container"
        gap="4"
        render={<section aria-labelledby="tool-permissions-title" />}
      >
        <Text
          family="heading"
          id="tool-permissions-title"
          render={<h2 />}
          size="xl"
          weight="semibold"
        >
          {agentTools1Labels.title}
        </Text>
        {toolSources.map(({ icon: SourceIcon, id: sourceId, name }) => {
          const sourceTools = tools.filter((tool) => tool.sourceId === sourceId)
          const [permission, ...others] = new Set(
            sourceTools.map((tool) => tool.permission),
          )
          return (
            <Card key={sourceId}>
              <Collapsible defaultOpen>
                <Stack
                  align="center"
                  className="px-4 py-3"
                  direction="row"
                  gap="3"
                  justify="between"
                >
                  <h3 className="min-w-0 flex-1">
                    <CollapsibleTrigger
                      className="group/source -ms-2 max-w-full"
                      render={<Button variant="ghost" />}
                    >
                      <CaretDownIcon
                        aria-hidden="true"
                        className="-rotate-90 transition-transform group-data-panel-open/source:rotate-0"
                      />
                      <IconFrame shape="rounded" size="xs">
                        <SourceIcon />
                      </IconFrame>
                      <span className="truncate" id={`source-${sourceId}`}>
                        {name}
                      </span>
                    </CollapsibleTrigger>
                  </h3>
                  <Select
                    items={toolPermissions}
                    onValueChange={(next) => {
                      if (next)
                        setTools(
                          tools.map((tool) =>
                            tool.sourceId === sourceId && !tool.lockedReason
                              ? { ...tool, permission: next }
                              : tool,
                          ),
                        )
                    }}
                    value={others.length === 0 ? (permission ?? null) : null}
                  >
                    <SelectTrigger
                      aria-label={agentTools1Labels.sourcePermission(name)}
                      className="w-40 shrink-0 @2xl:w-44"
                    >
                      <SelectValue placeholder={agentTools1Labels.mixed} />
                    </SelectTrigger>
                    <SelectPopup
                      listProps={{
                        'aria-label': agentTools1Labels.sourcePermission(name),
                      }}
                    >
                      {toolPermissions.map(({ label, value }) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectPopup>
                  </Select>
                </Stack>
                <CollapsiblePanel>
                  <ul
                    aria-labelledby={`source-${sourceId}`}
                    className="divide-y border-t"
                  >
                    {sourceTools.map((tool) => (
                      <Stack
                        className="px-4 py-3 @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:gap-6"
                        gap="3"
                        key={tool.id}
                        render={<li />}
                      >
                        <Stack className="min-w-0" gap="1">
                          <Text
                            id={`${tool.id}-name`}
                            render={<p />}
                            size="sm"
                            weight="medium"
                          >
                            {tool.name}
                          </Text>
                          <Text foreground="muted" render={<p />} size="sm">
                            {tool.description}
                          </Text>
                          {tool.lockedReason ? (
                            <Stack
                              align="start"
                              className="gap-1.5"
                              direction="row"
                              gap="0"
                              id={`${tool.id}-reason`}
                              render={<p />}
                            >
                              <LockSimpleIcon
                                aria-hidden="true"
                                className="mt-0.5 size-4 shrink-0"
                              />
                              <Text size="sm">{tool.lockedReason}</Text>
                            </Stack>
                          ) : null}
                        </Stack>
                        <div className="max-w-full shrink-0 overflow-x-auto">
                          <SegmentedControl
                            render={
                              <RadioGroupPrimitive
                                aria-describedby={
                                  tool.lockedReason
                                    ? `${tool.id}-reason`
                                    : undefined
                                }
                                aria-labelledby={`${tool.id}-name`}
                                disabled={Boolean(tool.lockedReason)}
                                onValueChange={(next: string) =>
                                  setTools(
                                    tools.map((item) =>
                                      item.id === tool.id
                                        ? { ...item, permission: next }
                                        : item,
                                    ),
                                  )
                                }
                                value={tool.permission}
                              />
                            }
                            size="sm"
                          >
                            {toolPermissions.map(
                              ({ icon: PermissionIcon, label, value }) => (
                                <SegmentedControlItem
                                  key={value}
                                  render={<RadioPrimitive.Root value={value} />}
                                >
                                  <PermissionIcon aria-hidden="true" />
                                  {label}
                                </SegmentedControlItem>
                              ),
                            )}
                          </SegmentedControl>
                        </div>
                      </Stack>
                    ))}
                  </ul>
                </CollapsiblePanel>
              </Collapsible>
            </Card>
          )
        })}
      </Stack>
    )
  },
})

function ToolList({
  onSelect,
  selectedId,
}: Readonly<{ onSelect: (toolId: string) => void; selectedId: string }>) {
  return (
    <RecordGroup>
      <Stack aria-label={agentTools2Labels.title} gap="1" render={<ul />}>
        {inspectedTools.map(({ id, name, source }) => (
          <li key={id}>
            <RecordGroupItem
              active={id === selectedId}
              className="py-1.5"
              onClick={() => onSelect(id)}
              render={
                <button
                  aria-current={id === selectedId ? 'true' : undefined}
                  type="button"
                />
              }
              title={
                <>
                  <Text className="block" family="mono" size="sm" truncate>
                    {name}
                  </Text>
                  <Text className="block" foreground="muted" size="sm" truncate>
                    {source}
                  </Text>
                </>
              }
            />
          </li>
        ))}
      </Stack>
    </RecordGroup>
  )
}

/** For reading a tool as the model does: its description, how it behaves and its parameters, with the switch that gives it to the agent. */
export const AgentTools2 = meta.story({
  decorators: [
    (Story) => (
      <div className="flex h-svh flex-col">
        <Story />
      </div>
    ),
  ],
  name: 'AgentTools2',
  parameters: { layout: 'fullscreen' },
  render: function Render() {
    const [tools, setTools] = useState(inspectedTools)
    const [selectedId, setSelectedId] = useState('search-invoices')
    const [listOpen, setListOpen] = useState(false)
    const selected = tools.find(({ id }) => id === selectedId)
    return (
      <Stack
        className="h-full min-h-0 min-w-0 flex-1"
        gap="0"
        render={<section aria-labelledby="agent-tools-title" />}
      >
        <PageFrame
          className="gap-0"
          header={
            <Stack
              align="center"
              className="min-h-14 border-b px-4 py-2"
              direction="row"
              gap="3"
              justify="between"
            >
              <Text
                family="heading"
                id="agent-tools-title"
                render={<h2 />}
                size="xl"
                weight="semibold"
              >
                {agentTools2Labels.title}
              </Text>
              <Sheet onOpenChange={setListOpen} open={listOpen}>
                <SheetTrigger
                  className="shrink-0 @4xl/page-frame:hidden"
                  render={<Button size="sm" variant="outline" />}
                >
                  <WrenchIcon aria-hidden="true" />
                  {agentTools2Labels.choose}
                </SheetTrigger>
                <SheetPopup
                  closeProps={{ 'aria-label': agentTools2Labels.closeList }}
                  side="left"
                >
                  <SheetHeader>
                    <SheetTitle>{agentTools2Labels.title}</SheetTitle>
                  </SheetHeader>
                  <SheetPanel>
                    <ToolList
                      onSelect={(toolId) => {
                        setSelectedId(toolId)
                        setListOpen(false)
                      }}
                      selectedId={selectedId}
                    />
                  </SheetPanel>
                </SheetPopup>
              </Sheet>
            </Stack>
          }
        >
          <Stack className="min-h-0 flex-1" direction="row" gap="0">
            <SidePanel
              className="hidden @4xl/page-frame:flex"
              defaultSize={288}
              resize={{ label: agentTools2Labels.title, maxSize: 400 }}
              side="left"
            >
              <ToolList onSelect={setSelectedId} selectedId={selectedId} />
            </SidePanel>
            {selected ? (
              <ScrollArea className="min-w-0 flex-1" key={selected.id}>
                <Stack
                  className="max-w-3xl p-6"
                  gap="8"
                  render={<section aria-labelledby="tool-name" />}
                >
                  <Stack gap="4">
                    <Stack
                      align="center"
                      direction="row"
                      gap="4"
                      justify="between"
                    >
                      <Text
                        className="wrap-anywhere min-w-0"
                        family="mono"
                        id="tool-name"
                        render={<h3 />}
                        size="lg"
                        weight="semibold"
                      >
                        {selected.name}
                      </Text>
                      <Switch
                        aria-label={agentTools2Labels.enable(selected.name)}
                        checked={selected.enabled}
                        onCheckedChange={(enabled) =>
                          setTools(
                            tools.map((tool) =>
                              tool.id === selectedId
                                ? { ...tool, enabled }
                                : tool,
                            ),
                          )
                        }
                      />
                    </Stack>
                    <Text leading="relaxed" render={<p />}>
                      {selected.description}
                    </Text>
                    <Stack
                      aria-label={agentTools2Labels.hints}
                      direction="row"
                      render={<ul />}
                      wrap
                    >
                      {selected.hints.map(({ attention, id, label }) => (
                        <li className="flex" key={id}>
                          {attention ? (
                            <StatusBadge status="warning">{label}</StatusBadge>
                          ) : (
                            <Badge variant="outline">{label}</Badge>
                          )}
                        </li>
                      ))}
                    </Stack>
                  </Stack>
                  <Stack>
                    <Text id="tool-parameters" render={<h4 />} weight="medium">
                      {agentTools2Labels.parameters}
                    </Text>
                    {selected.parameters.length === 0 ? (
                      <Text foreground="muted" render={<p />} size="sm">
                        {agentTools2Labels.noParameters}
                      </Text>
                    ) : (
                      <Table
                        aria-labelledby="tool-parameters"
                        render={
                          <section
                            aria-labelledby="tool-parameters"
                            // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a container that scrolls must be reachable by keyboard (axe scrollable-region-focusable)
                            tabIndex={0}
                          />
                        }
                      >
                        <TableHeader>
                          <TableRow>
                            <TableHead>
                              {agentTools2Labels.parameterName}
                            </TableHead>
                            <TableHead>
                              {agentTools2Labels.parameterType}
                            </TableHead>
                            <TableHead>
                              {agentTools2Labels.parameterRequired}
                            </TableHead>
                            <TableHead>
                              {agentTools2Labels.parameterDescription}
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {selected.parameters.map((parameter) => (
                            <TableRow key={parameter.name}>
                              <TableHead scope="row">
                                <Text family="mono" size="sm" weight="medium">
                                  {parameter.name}
                                </Text>
                              </TableHead>
                              <TableCell>
                                <Text
                                  family="mono"
                                  foreground="muted"
                                  size="sm"
                                >
                                  {parameter.type}
                                </Text>
                              </TableCell>
                              <TableCell>
                                {parameter.required
                                  ? agentTools2Labels.required
                                  : agentTools2Labels.optional}
                              </TableCell>
                              <TableCell className="w-full min-w-56 whitespace-normal leading-snug">
                                {parameter.description}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </Stack>
                </Stack>
              </ScrollArea>
            ) : null}
          </Stack>
        </PageFrame>
      </Stack>
    )
  },
})
