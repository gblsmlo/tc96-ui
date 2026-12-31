import { DotsThreeIcon, PlusIcon } from '@phosphor-icons/react'
import { formatDate, parseDayOrInstant } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  agentMemory1Labels,
  agentMemory2Labels,
  agentMemory3Labels,
} from '@tc96/locales/pt-BR/blocks/ai-agents/agent-memory'
import {
  DataList,
  DataListRow,
  DataListRowAction,
  DataListRowBody,
  DataListRowDescription,
  DataListRowTitle,
  List,
  SettingsFields,
  SettingsSection,
  SettingsSectionHeader,
  SettingsSectionTitle,
  StateSurface,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Card } from '@tc96/primitives/card'
import { Field, FieldError } from '@tc96/primitives/field'
import { Grid } from '@tc96/primitives/grid'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import {
  Meter,
  MeterFooter,
  MeterIndicator,
  MeterTrack,
  MeterValue,
} from '@tc96/primitives/meter'
import { Radio, RadioGroup } from '@tc96/primitives/radio-group'
import { Stack } from '@tc96/primitives/stack'
import { Switch } from '@tc96/primitives/switch'
import { Text } from '@tc96/primitives/text'
import { Textarea } from '@tc96/primitives/textarea'
import { useState } from 'react'
import preview from '../../../../.storybook/preview'
import { addedMemory, savedMemories } from './fixtures/agent-memory-1.ts'
import {
  memoryTexts,
  newMemoryText,
  overLimitText,
} from './fixtures/agent-memory-2.ts'
import { memorySettings, memoryStrategies } from './fixtures/agent-memory-3.ts'

const dayText = (day: string) =>
  formatDate(parseDayOrInstant(day) ?? new Date(day), 'date', {
    locale: 'pt-BR',
  })

const countText = (count: number) =>
  formatAmount(count, { locale: 'pt-BR', style: 'decimal' })

/** What an agent remembers: the facts it saved, the texts it always carries and how it keeps a conversation. */
const meta = preview.meta({
  component: Stack,
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/AI & Agents/Agent Memory',
})

/** For the facts an agent saved from its conversations, which a person reviews, forgets or turns off. */
export const AgentMemory1 = meta.story({
  name: 'AgentMemory1',
  render: function Render() {
    const [enabled, setEnabled] = useState(true)
    const [memories, setMemories] = useState(savedMemories)
    const addButton = (
      <Button
        onClick={() =>
          setMemories([
            addedMemory,
            ...memories.filter(({ id }) => id !== addedMemory.id),
          ])
        }
        size="sm"
        variant="outline"
      >
        <PlusIcon aria-hidden="true" />
        {agentMemory1Labels.add}
      </Button>
    )
    return (
      <Stack
        gap="4"
        render={<section aria-labelledby="saved-memories-title" />}
      >
        <Stack gap="1">
          <Stack
            align="center"
            className="min-h-8"
            direction="row"
            gap="3"
            justify="between"
            wrap
          >
            <Stack align="center" direction="row" gap="3">
              <Text
                family="heading"
                id="saved-memories-title"
                render={<h2 />}
                size="xl"
                weight="semibold"
              >
                {agentMemory1Labels.title}
              </Text>
              <Switch
                aria-describedby={enabled ? undefined : 'saved-memories-off'}
                aria-label={agentMemory1Labels.enable}
                checked={enabled}
                onCheckedChange={setEnabled}
              />
            </Stack>
            {memories.length > 0 ? (
              <Stack align="center" direction="row">
                {addButton}
                <Menu>
                  <MenuTrigger
                    aria-label={agentMemory1Labels.listMenu}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem
                      onClick={() => setMemories([])}
                      variant="destructive"
                    >
                      {agentMemory1Labels.clearAll}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              </Stack>
            ) : null}
          </Stack>
          {enabled ? null : (
            <Text
              foreground="muted"
              id="saved-memories-off"
              render={<p />}
              size="sm"
            >
              {agentMemory1Labels.off}
            </Text>
          )}
        </Stack>
        {memories.length > 0 ? (
          <div className="overflow-x-auto">
            <DataList
              className="min-w-96"
              collection={{
                getKey: ({ id }) => id,
                getLabel: ({ text }) => text,
                groupings: [],
                records: memories,
              }}
              grouping={null}
              renderRecord={(memory) => (
                <DataListRow interactive={false}>
                  <DataListRowBody>
                    <DataListRowTitle>{memory.text}</DataListRowTitle>
                    <DataListRowDescription>
                      {memory.source ? (
                        <>
                          <button
                            className="cursor-pointer rounded-sm text-start underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                            type="button"
                          >
                            {memory.source}
                          </button>
                          <span aria-hidden="true"> · </span>
                        </>
                      ) : null}
                      <time dateTime={memory.savedAt}>
                        {dayText(memory.savedAt)}
                      </time>
                    </DataListRowDescription>
                  </DataListRowBody>
                  <DataListRowAction>
                    <Menu>
                      <MenuTrigger
                        aria-label={agentMemory1Labels.menu(memory.text)}
                        render={<Button size="icon-sm" variant="ghost" />}
                      >
                        <DotsThreeIcon aria-hidden="true" />
                      </MenuTrigger>
                      <MenuPopup align="end">
                        <MenuItem>{agentMemory1Labels.edit}</MenuItem>
                        <MenuItem
                          onClick={() =>
                            setMemories(
                              memories.filter(({ id }) => id !== memory.id),
                            )
                          }
                          variant="destructive"
                        >
                          {agentMemory1Labels.forget}
                        </MenuItem>
                      </MenuPopup>
                    </Menu>
                  </DataListRowAction>
                </DataListRow>
              )}
              separated
            />
          </div>
        ) : (
          <StateSurface
            actions={addButton}
            description={agentMemory1Labels.emptyDescription}
            kind="empty"
            title={agentMemory1Labels.emptyTitle}
          />
        )}
      </Stack>
    )
  },
})

/** For the texts an agent carries into every conversation, edited in place, each within its limit of characters. */
export const AgentMemory2 = meta.story({
  name: 'AgentMemory2',
  render: function Render() {
    const [texts, setTexts] = useState(memoryTexts)
    const addButton = (
      <Button
        onClick={() =>
          setTexts(
            texts.some(({ id }) => id === newMemoryText.id)
              ? texts
              : [...texts, newMemoryText],
          )
        }
        size="sm"
        variant="outline"
      >
        <PlusIcon aria-hidden="true" />
        {agentMemory2Labels.add}
      </Button>
    )
    return (
      <Stack
        className="@container"
        gap="4"
        render={<section aria-labelledby="memory-texts-title" />}
      >
        <Stack
          align="center"
          className="min-h-8"
          direction="row"
          gap="3"
          justify="between"
          wrap
        >
          <Text
            family="heading"
            id="memory-texts-title"
            render={<h2 />}
            size="xl"
            weight="semibold"
          >
            {agentMemory2Labels.title}
          </Text>
          {texts.length > 0 ? addButton : null}
        </Stack>
        {texts.length > 0 ? (
          <Card>
            <ul aria-labelledby="memory-texts-title" className="divide-y">
              {texts.map((text) => {
                const isOverLimit = text.value.length > text.limit
                const usage = agentMemory2Labels.usage(
                  countText(text.value.length),
                  countText(text.limit),
                )
                return (
                  <Grid
                    className="grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-3 p-4 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] @3xl:gap-x-6"
                    gap="0"
                    key={text.id}
                    render={<li />}
                  >
                    <Stack className="min-w-0" gap="1">
                      <Text
                        className="wrap-anywhere"
                        id={`${text.id}-label`}
                        render={<h3 />}
                        weight="semibold"
                      >
                        {text.label}
                      </Text>
                      <Text foreground="muted" render={<p />} size="sm">
                        {text.description}
                      </Text>
                      {text.updatedBy && text.updatedAt ? (
                        <Text foreground="muted" render={<p />} size="xs">
                          {agentMemory2Labels.updated(
                            text.updatedBy,
                            dayText(text.updatedAt),
                          )}
                        </Text>
                      ) : null}
                    </Stack>
                    <div className="@3xl:col-start-3 @3xl:row-start-1">
                      <Menu>
                        <MenuTrigger
                          aria-label={agentMemory2Labels.menu(text.label)}
                          render={<Button size="icon-sm" variant="ghost" />}
                        >
                          <DotsThreeIcon aria-hidden="true" />
                        </MenuTrigger>
                        <MenuPopup align="end">
                          <MenuItem
                            onClick={() =>
                              setTexts(texts.filter(({ id }) => id !== text.id))
                            }
                            variant="destructive"
                          >
                            {agentMemory2Labels.delete}
                          </MenuItem>
                        </MenuPopup>
                      </Menu>
                    </div>
                    <Stack
                      className="col-span-2 min-w-0 @3xl:col-span-1 @3xl:col-start-2 @3xl:row-start-1"
                      gap="3"
                    >
                      <Field invalid={isOverLimit}>
                        {text.readOnly ? (
                          <Text
                            className="wrap-anywhere whitespace-pre-wrap"
                            render={<p />}
                            size="sm"
                          >
                            {text.value}
                          </Text>
                        ) : (
                          <Textarea
                            aria-labelledby={`${text.id}-label`}
                            onChange={(event) => {
                              const { value } = event.currentTarget
                              setTexts(
                                texts.map((item) =>
                                  item.id === text.id
                                    ? { ...item, value }
                                    : item,
                                ),
                              )
                            }}
                            value={text.value}
                          />
                        )}
                        {isOverLimit ? (
                          <FieldError match role="alert">
                            {overLimitText}
                          </FieldError>
                        ) : null}
                      </Field>
                      <Meter
                        aria-label={agentMemory2Labels.usageOf(text.label)}
                        getAriaValueText={() => usage}
                        max={text.limit}
                        value={text.value.length}
                      >
                        <MeterTrack>
                          <MeterIndicator />
                        </MeterTrack>
                        <MeterFooter>
                          <MeterValue variant="caption">
                            {() => usage}
                          </MeterValue>
                        </MeterFooter>
                      </Meter>
                    </Stack>
                  </Grid>
                )
              })}
            </ul>
          </Card>
        ) : (
          <StateSurface
            actions={addButton}
            description={agentMemory2Labels.emptyDescription}
            kind="empty"
            title={agentMemory2Labels.emptyTitle}
          />
        )}
      </Stack>
    )
  },
})

/** For how an agent remembers: one strategy among a few, then the settings of the chosen one. */
export const AgentMemory3 = meta.story({
  name: 'AgentMemory3',
  render: function Render() {
    const [strategyId, setStrategyId] = useState('recent')
    const [settings, setSettings] = useState(memorySettings)
    const fields =
      memoryStrategies.find(({ id }) => id === strategyId)?.fields ?? []
    return (
      <Stack
        className="@container"
        gap="4"
        render={<section aria-labelledby="memory-strategy-title" />}
      >
        <Text
          family="heading"
          id="memory-strategy-title"
          render={<h2 />}
          size="xl"
          weight="semibold"
        >
          {agentMemory3Labels.title}
        </Text>
        <Stack gap="6">
          <RadioGroup
            aria-labelledby="memory-strategy-title"
            className="grid @2xl:grid-cols-2"
            onValueChange={setStrategyId}
            value={strategyId}
          >
            {memoryStrategies.map(({ description, icon: Icon, id, title }) => (
              <List
                actions={<Radio id={`strategy-${id}`} value={id} />}
                description={description}
                icon={<Icon aria-hidden="true" />}
                key={id}
                render={(label) => (
                  <label {...label} htmlFor={`strategy-${id}`} />
                )}
                title={title}
              />
            ))}
          </RadioGroup>
          {fields.length > 0 ? (
            <SettingsSection
              header={
                <SettingsSectionHeader>
                  <SettingsSectionTitle level={3}>
                    {agentMemory3Labels.settings}
                  </SettingsSectionTitle>
                </SettingsSectionHeader>
              }
            >
              <SettingsFields
                key={strategyId}
                onValueChange={(next, { id }) =>
                  setSettings({ ...settings, [id]: next[id] })
                }
                schema={{ defaults: memorySettings, fields }}
                value={settings}
              />
            </SettingsSection>
          ) : null}
        </Stack>
      </Stack>
    )
  },
})
