import { DotsThreeIcon, StarIcon } from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { propertyToneClassName } from '@tc96/core/property-tone'
import {
  settingsCatalog1Labels,
  settingsCatalog2Labels,
  settingsCatalog3Labels,
  settingsCatalog4Labels,
  settingsCatalog5Labels,
  settingsCatalog6Labels,
  settingsCatalog7Labels,
  settingsCatalog8Labels,
  settingsCatalog9Labels,
  settingsCatalog10Labels,
} from '@tc96/locales/pt-BR/blocks/settings/settings-catalog'
import {
  FlagProperty,
  IconLabelProperty,
  RecordDialog,
  RecordDialogHeadline,
  RecordGroupRow,
  SelectProperty,
  SettingsCollapsed,
  SettingsFields,
  SettingsRow,
  SettingsSection,
  SettingsSectionDescription,
  SettingsSectionHeader,
  SettingsSectionTitle,
} from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { Grid } from '@tc96/primitives/grid'
import { Group, GroupSeparator } from '@tc96/primitives/group'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { Stack } from '@tc96/primitives/stack'
import { Switch } from '@tc96/primitives/switch'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { withSettingsPage } from '../shared/settings-page.tsx'
import { tags } from './fixtures/settings-catalog-1.ts'
import {
  archivedCostCenters,
  costCenters,
} from './fixtures/settings-catalog-10.ts'
import { slaRules } from './fixtures/settings-catalog-3.ts'
import { funnelPhases } from './fixtures/settings-catalog-4.ts'
import { statusGroups } from './fixtures/settings-catalog-5.ts'
import { actionStages } from './fixtures/settings-catalog-6.ts'
import {
  archivedLossReasons,
  lossReasons,
} from './fixtures/settings-catalog-7.ts'
import { accounts, archivedAccounts } from './fixtures/settings-catalog-8.ts'
import {
  archivedCategories,
  categories,
  directionDots,
} from './fixtures/settings-catalog-9.ts'

/** Lists a workspace sets up for its records: tags, rules, stages, reasons, accounts and categories. */
const meta = preview.meta({
  component: SettingsSection,
  decorators: [withSettingsPage],
  parameters: { controls: { disable: true }, layout: 'padded' },
  title: 'Blocks/Settings/Catalog',
})

/** For the tags of a workspace, each with its subtags and how much it is used. */
export const SettingsCatalog1 = meta.story({
  args: {
    children: (
      <div>
        {tags.map((tag) => (
          <SettingsCollapsed
            actions={
              <Stack align="center" direction="row" gap="3">
                <Text foreground="muted" size="sm">
                  {settingsCatalog1Labels.usage(tag.leads, tag.tasks)}
                </Text>
                <Menu>
                  <MenuTrigger
                    aria-label={settingsCatalog1Labels.actions(tag.name)}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem onClick={fn()}>
                      {settingsCatalog1Labels.edit}
                    </MenuItem>
                    <MenuItem onClick={fn()}>
                      {settingsCatalog1Labels.addSubtag}
                    </MenuItem>
                    <MenuItem onClick={fn()} variant="destructive">
                      {settingsCatalog1Labels.delete}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              </Stack>
            }
            key={tag.id}
            nested
            title={
              <Stack align="center" direction="row" render={<span />}>
                <span
                  aria-hidden="true"
                  className={`size-3 rounded-full ${tag.colorClassName}`}
                />
                {tag.name}
              </Stack>
            }
          >
            {tag.subtags.map((subtag) => (
              <SettingsRow
                key={subtag.id}
                leading={
                  <span
                    aria-hidden="true"
                    className={`size-3 rounded-full ${subtag.colorClassName}`}
                  />
                }
                title={subtag.name}
                trailing={
                  <Stack align="center" direction="row" gap="3">
                    <Text foreground="muted" size="sm">
                      {settingsCatalog1Labels.usage(subtag.leads, subtag.tasks)}
                    </Text>
                    <Menu>
                      <MenuTrigger
                        aria-label={settingsCatalog1Labels.actions(subtag.name)}
                        render={<Button size="icon-sm" variant="ghost" />}
                      >
                        <DotsThreeIcon aria-hidden="true" />
                      </MenuTrigger>
                      <MenuPopup align="end">
                        <MenuItem onClick={fn()}>
                          {settingsCatalog1Labels.edit}
                        </MenuItem>
                        <MenuItem onClick={fn()} variant="destructive">
                          {settingsCatalog1Labels.delete}
                        </MenuItem>
                      </MenuPopup>
                    </Menu>
                  </Stack>
                }
              />
            ))}
          </SettingsCollapsed>
        ))}
      </div>
    ),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsCatalog1Labels.newTag}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsCatalog1Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsCatalog1Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsCatalog1',
})

/** For turning on a feature that has a single setting, such as the deadlines of the issues. */
export const SettingsCatalog2 = meta.story({
  args: {
    children: (
      <SettingsFields
        schema={{
          defaults: { enabled: true },
          fields: [
            {
              control: 'switch',
              description: settingsCatalog2Labels.description,
              id: 'enabled',
              title: settingsCatalog2Labels.enable,
            },
          ],
        }}
      />
    ),
    header: (
      <SettingsSectionHeader>
        <SettingsSectionTitle>
          {settingsCatalog2Labels.title}
        </SettingsSectionTitle>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsCatalog2',
})

/** For automation rules that read as a sentence: when this happens, then do that. */
export const SettingsCatalog3 = meta.story({
  args: {
    children: slaRules.map((rule) => (
      <Stack
        align="center"
        className="py-3"
        direction="row"
        gap="3"
        justify="between"
        key={rule.id}
      >
        <Grid className="min-w-0 grid-cols-[max-content_minmax(0,1fr)] items-center gap-x-3">
          <Text foreground="muted" size="sm">
            {settingsCatalog3Labels.whenLabel}
          </Text>
          <Group aria-label={settingsCatalog3Labels.condition}>
            <Badge variant="outline">{rule.field}</Badge>
            <GroupSeparator />
            <Badge variant="outline">{rule.operator}</Badge>
            <GroupSeparator />
            <Badge variant="outline">{rule.value}</Badge>
          </Group>
          <Text foreground="muted" size="sm">
            {settingsCatalog3Labels.thenLabel}
          </Text>
          <Text size="sm">{rule.action}</Text>
        </Grid>
        <Menu>
          <MenuTrigger
            aria-label={settingsCatalog3Labels.actions(
              rule.field,
              rule.operator,
              rule.value,
            )}
            render={<Button size="icon-sm" variant="ghost" />}
          >
            <DotsThreeIcon aria-hidden="true" />
          </MenuTrigger>
          <MenuPopup align="end">
            <MenuItem onClick={fn()}>{settingsCatalog3Labels.edit}</MenuItem>
            <MenuItem onClick={fn()} variant="destructive">
              {settingsCatalog3Labels.delete}
            </MenuItem>
          </MenuPopup>
        </Menu>
      </Stack>
    )),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsCatalog3Labels.addRule}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsCatalog3Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsCatalog3Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsCatalog3',
})

/** For the stages of a sales funnel, grouped by phase, with a dialog to create one. */
export const SettingsCatalog4 = meta.story({
  name: 'SettingsCatalog4',
  render: function Render() {
    const [open, setOpen] = useState(false)
    const [name, setName] = useState('')
    const [phaseId, setPhaseId] = useState('aberto')
    const taken = funnelPhases.some((phase) =>
      phase.stages.some(
        (stage) => stage.name.toLowerCase() === name.trim().toLowerCase(),
      ),
    )

    return (
      <>
        <SettingsSection
          header={
            <SettingsSectionHeader
              actions={
                <Button onClick={() => setOpen(true)} size="sm">
                  {settingsCatalog4Labels.newStage}
                </Button>
              }
            >
              <SettingsSectionTitle>
                {settingsCatalog4Labels.title}
              </SettingsSectionTitle>
              <SettingsSectionDescription>
                {settingsCatalog4Labels.description}
              </SettingsSectionDescription>
            </SettingsSectionHeader>
          }
        >
          <div>
            {funnelPhases.map((phase) => (
              <SettingsCollapsed key={phase.id} title={phase.label}>
                {phase.stages.map((stage, index) => (
                  <SettingsRow
                    description={settingsCatalog4Labels.stageDescription(
                      stage.leads,
                      phase.label,
                      phase.closed,
                    )}
                    key={stage.id}
                    leading={
                      <IconFrame
                        className={stage.toneClassName}
                        shape="rounded"
                      >
                        <stage.icon aria-hidden="true" className="size-4" />
                      </IconFrame>
                    }
                    title={stage.name}
                    trailing={
                      <Menu>
                        <MenuTrigger
                          aria-label={settingsCatalog4Labels.actions(
                            stage.name,
                          )}
                          render={<Button size="icon-sm" variant="ghost" />}
                        >
                          <DotsThreeIcon aria-hidden="true" />
                        </MenuTrigger>
                        <MenuPopup align="end">
                          <MenuItem>{settingsCatalog4Labels.edit}</MenuItem>
                          {stage.locked ? null : (
                            <>
                              <MenuItem disabled={index === 0}>
                                {settingsCatalog4Labels.moveUp}
                              </MenuItem>
                              <MenuItem
                                disabled={index === phase.stages.length - 1}
                              >
                                {settingsCatalog4Labels.moveDown}
                              </MenuItem>
                              <MenuItem variant="destructive">
                                {settingsCatalog4Labels.delete}
                              </MenuItem>
                            </>
                          )}
                        </MenuPopup>
                      </Menu>
                    }
                  />
                ))}
              </SettingsCollapsed>
            ))}
          </div>
        </SettingsSection>
        <RecordDialog
          cancelLabel={settingsCatalog4Labels.cancel}
          onOpenChange={(next) => {
            setOpen(next)
            if (next) return
            setName('')
            setPhaseId('aberto')
          }}
          onSubmit={() => true}
          open={open}
          size="small"
          submitDisabled={name.trim() === '' || taken}
          submitLabel={settingsCatalog4Labels.createStage}
          title={settingsCatalog4Labels.dialogTitle}
          titleAncestor={settingsCatalog4Labels.dialogAncestor}
        >
          <Stack gap="4">
            <RecordDialogHeadline
              onTitleChange={setName}
              title={name}
              titleLabel={settingsCatalog4Labels.stageName}
              titlePlaceholder={settingsCatalog4Labels.stageName}
            />
            <RecordGroupRow label={settingsCatalog4Labels.phase}>
              <SelectProperty
                ariaLabel={settingsCatalog4Labels.phase}
                onValueChange={(value) => {
                  if (value) setPhaseId(value)
                }}
                options={funnelPhases.map((phase) => ({
                  label: phase.label,
                  value: phase.id,
                }))}
                value={phaseId}
              />
            </RecordGroupRow>
          </Stack>
        </RecordDialog>
      </>
    )
  },
})

/** For the statuses a project goes through, grouped by open and closed. */
export const SettingsCatalog5 = meta.story({
  args: {
    children: (
      <div>
        {statusGroups.map((group) => (
          <SettingsCollapsed key={group.id} title={group.title}>
            {group.statuses.map((status) => (
              <SettingsRow
                description={
                  status.projects === undefined
                    ? undefined
                    : settingsCatalog5Labels.projects(status.projects)
                }
                key={status.id}
                leading={
                  <IconFrame
                    className={propertyToneClassName[status.tone]}
                    shape="rounded"
                  >
                    <status.icon aria-hidden="true" className="size-4" />
                  </IconFrame>
                }
                title={status.label}
                trailing={
                  <Menu>
                    <MenuTrigger
                      aria-label={settingsCatalog5Labels.actions(status.label)}
                      render={<Button size="icon-sm" variant="ghost" />}
                    >
                      <DotsThreeIcon aria-hidden="true" />
                    </MenuTrigger>
                    <MenuPopup align="end">
                      <MenuItem onClick={fn()}>
                        {settingsCatalog5Labels.edit}
                      </MenuItem>
                      <MenuItem onClick={fn()} variant="destructive">
                        {settingsCatalog5Labels.delete}
                      </MenuItem>
                    </MenuPopup>
                  </Menu>
                }
              />
            ))}
          </SettingsCollapsed>
        ))}
      </div>
    ),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsCatalog5Labels.newStatus}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsCatalog5Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsCatalog5Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsCatalog5',
})

/** For what a lead must complete before it leaves each stage, and whether that blocks the change. */
export const SettingsCatalog6 = meta.story({
  name: 'SettingsCatalog6',
  render: () => (
    <Stack gap="8">
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsCatalog6Labels.gatesTitle}
            </SettingsSectionTitle>
          </SettingsSectionHeader>
        }
      >
        <SettingsFields
          schema={{
            defaults: { blockStageChanges: false },
            fields: [
              {
                control: 'switch',
                description:
                  settingsCatalog6Labels.blockStageChangesDescription,
                id: 'blockStageChanges',
                title: settingsCatalog6Labels.blockStageChanges,
              },
            ],
          }}
        />
      </SettingsSection>
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              <Button size="sm">{settingsCatalog6Labels.newAction}</Button>
            }
          >
            <SettingsSectionTitle>
              {settingsCatalog6Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsCatalog6Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <div>
          {actionStages.map((stage) => (
            <SettingsCollapsed
              key={stage.id}
              title={settingsCatalog6Labels.leaving(stage.name)}
            >
              {stage.actions.length === 0 ? (
                <Text
                  className="py-3"
                  foreground="muted"
                  render={<p />}
                  size="sm"
                >
                  {settingsCatalog6Labels.emptyStage}
                </Text>
              ) : (
                stage.actions.map((action) => (
                  <SettingsRow
                    description={settingsCatalog6Labels.actionType(action.type)}
                    key={action.id}
                    leading={
                      <IconFrame shape="rounded">
                        <action.icon
                          aria-hidden="true"
                          className="size-4 text-muted-foreground"
                        />
                      </IconFrame>
                    }
                    title={action.title}
                    trailing={
                      <>
                        <Switch
                          aria-label={settingsCatalog6Labels.required(
                            action.title,
                          )}
                          defaultChecked={action.required}
                        />
                        <Menu>
                          <MenuTrigger
                            aria-label={settingsCatalog6Labels.actions(
                              action.title,
                            )}
                            render={<Button size="icon-sm" variant="ghost" />}
                          >
                            <DotsThreeIcon aria-hidden="true" />
                          </MenuTrigger>
                          <MenuPopup align="end">
                            <MenuItem>{settingsCatalog6Labels.edit}</MenuItem>
                            <MenuItem variant="destructive">
                              {settingsCatalog6Labels.delete}
                            </MenuItem>
                          </MenuPopup>
                        </Menu>
                      </>
                    }
                  />
                ))
              )}
            </SettingsCollapsed>
          ))}
        </div>
      </SettingsSection>
    </Stack>
  ),
})

/** For the reasons a salesperson can pick when a lead is lost, and when one is required. */
export const SettingsCatalog7 = meta.story({
  name: 'SettingsCatalog7',
  render: () => (
    <Stack gap="8">
      <SettingsSection
        header={
          <SettingsSectionHeader>
            <SettingsSectionTitle>
              {settingsCatalog7Labels.lostLeadsTitle}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsCatalog7Labels.lostLeadsDescription}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        <SettingsFields
          schema={{
            defaults: { allowCustomReason: true, requireReason: false },
            fields: [
              {
                control: 'switch',
                description: settingsCatalog7Labels.requireReasonDescription,
                id: 'requireReason',
                title: settingsCatalog7Labels.requireReason,
              },
              {
                control: 'switch',
                description:
                  settingsCatalog7Labels.allowCustomReasonDescription,
                id: 'allowCustomReason',
                title: settingsCatalog7Labels.allowCustomReason,
              },
            ],
          }}
        />
      </SettingsSection>
      <SettingsSection
        header={
          <SettingsSectionHeader
            actions={
              <Button size="sm">{settingsCatalog7Labels.newReason}</Button>
            }
          >
            <SettingsSectionTitle>
              {settingsCatalog7Labels.title}
            </SettingsSectionTitle>
            <SettingsSectionDescription>
              {settingsCatalog7Labels.description}
            </SettingsSectionDescription>
          </SettingsSectionHeader>
        }
      >
        {lossReasons.map((reason) => (
          <SettingsRow
            description={settingsCatalog7Labels.leadsLost(reason.leads)}
            key={reason.id}
            title={reason.name}
            trailing={
              <Menu>
                <MenuTrigger
                  aria-label={settingsCatalog7Labels.actions(reason.name)}
                  render={<Button size="icon-sm" variant="ghost" />}
                >
                  <DotsThreeIcon aria-hidden="true" />
                </MenuTrigger>
                <MenuPopup align="end">
                  <MenuItem>{settingsCatalog7Labels.edit}</MenuItem>
                  <MenuItem>{settingsCatalog7Labels.archive}</MenuItem>
                  <MenuItem variant="destructive">
                    {settingsCatalog7Labels.delete}
                  </MenuItem>
                </MenuPopup>
              </Menu>
            }
          />
        ))}
        <SettingsCollapsed
          className="mt-4"
          defaultOpen={false}
          title={settingsCatalog7Labels.archived}
        >
          {archivedLossReasons.map((reason) => (
            <SettingsRow
              description={settingsCatalog7Labels.leadsLost(reason.leads)}
              key={reason.id}
              title={reason.name}
              trailing={
                <Menu>
                  <MenuTrigger
                    aria-label={settingsCatalog7Labels.actions(reason.name)}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem>{settingsCatalog7Labels.restore}</MenuItem>
                    <MenuItem variant="destructive">
                      {settingsCatalog7Labels.delete}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              }
            />
          ))}
        </SettingsCollapsed>
      </SettingsSection>
    </Stack>
  ),
})

/** For the bank and cash accounts of a business, with the one new entries start in. */
export const SettingsCatalog8 = meta.story({
  args: {
    children: (
      <>
        {accounts.map((account) => (
          <SettingsRow
            description={settingsCatalog8Labels.opening(
              settingsCatalog8Labels.accountType(account.type),
              formatAmount(account.openingBalance, {
                currency: 'BRL',
                locale: 'pt-BR',
              }),
              formatDate(account.openingOn, 'date', { locale: 'pt-BR' }),
            )}
            key={account.id}
            leading={
              <IconFrame shape="rounded">
                <account.icon aria-hidden="true" className="size-4" />
              </IconFrame>
            }
            title={account.name}
            trailing={
              <Stack align="center" direction="row" gap="3">
                <FlagProperty
                  active={account.isDefault}
                  activeIcon={StarIcon}
                  label={settingsCatalog8Labels.default}
                />
                <Menu>
                  <MenuTrigger
                    aria-label={settingsCatalog8Labels.actions(account.name)}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem onClick={fn()}>
                      {settingsCatalog8Labels.edit}
                    </MenuItem>
                    {account.isDefault ? null : (
                      <>
                        <MenuItem onClick={fn()}>
                          {settingsCatalog8Labels.makeDefault}
                        </MenuItem>
                        <MenuItem onClick={fn()} variant="destructive">
                          {settingsCatalog8Labels.archive}
                        </MenuItem>
                      </>
                    )}
                  </MenuPopup>
                </Menu>
              </Stack>
            }
          />
        ))}
        <SettingsCollapsed
          className="mt-4"
          defaultOpen={false}
          title={settingsCatalog8Labels.archived}
        >
          {archivedAccounts.map((account) => (
            <SettingsRow
              description={settingsCatalog8Labels.opening(
                settingsCatalog8Labels.accountType(account.type),
                formatAmount(account.openingBalance, {
                  currency: 'BRL',
                  locale: 'pt-BR',
                }),
                formatDate(account.openingOn, 'date', { locale: 'pt-BR' }),
              )}
              key={account.id}
              leading={
                <IconFrame shape="rounded">
                  <account.icon aria-hidden="true" className="size-4" />
                </IconFrame>
              }
              title={account.name}
              trailing={
                <Menu>
                  <MenuTrigger
                    aria-label={settingsCatalog8Labels.actions(account.name)}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem onClick={fn()}>
                      {settingsCatalog8Labels.restore}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              }
            />
          ))}
        </SettingsCollapsed>
      </>
    ),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsCatalog8Labels.newAccount}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsCatalog8Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsCatalog8Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsCatalog8',
})

/** For how entries are classified as income or expense, with subcategories. */
export const SettingsCatalog9 = meta.story({
  args: {
    children: (
      <div>
        {categories.map((category) => (
          <SettingsCollapsed
            actions={
              <Grid
                className="grid-cols-[auto_6rem_auto] items-center justify-items-end"
                gap="3"
              >
                <Text foreground="muted" size="sm">
                  {settingsCatalog9Labels.entries(category.entries)}
                </Text>
                <IconLabelProperty
                  label={settingsCatalog9Labels.direction(category.direction)}
                  leading={
                    <span
                      aria-hidden="true"
                      className={`size-2 rounded-full ${directionDots[category.direction]}`}
                    />
                  }
                />
                <Menu>
                  <MenuTrigger
                    aria-label={settingsCatalog9Labels.actions(category.name)}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem onClick={fn()}>
                      {settingsCatalog9Labels.edit}
                    </MenuItem>
                    <MenuItem onClick={fn()}>
                      {settingsCatalog9Labels.addSubcategory}
                    </MenuItem>
                    <MenuItem onClick={fn()} variant="destructive">
                      {settingsCatalog9Labels.archive}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              </Grid>
            }
            key={category.id}
            nested
            title={category.name}
          >
            {category.subcategories.map((subcategory) => (
              <SettingsRow
                key={subcategory.id}
                title={subcategory.name}
                trailing={
                  <Grid
                    className="grid-cols-[auto_6rem_auto] items-center justify-items-end"
                    gap="3"
                  >
                    <Text foreground="muted" size="sm">
                      {settingsCatalog9Labels.entries(subcategory.entries)}
                    </Text>
                    <span aria-hidden="true" />
                    <Menu>
                      <MenuTrigger
                        aria-label={settingsCatalog9Labels.actions(
                          subcategory.name,
                        )}
                        render={<Button size="icon-sm" variant="ghost" />}
                      >
                        <DotsThreeIcon aria-hidden="true" />
                      </MenuTrigger>
                      <MenuPopup align="end">
                        <MenuItem onClick={fn()}>
                          {settingsCatalog9Labels.edit}
                        </MenuItem>
                        <MenuItem onClick={fn()} variant="destructive">
                          {settingsCatalog9Labels.archive}
                        </MenuItem>
                      </MenuPopup>
                    </Menu>
                  </Grid>
                }
              />
            ))}
          </SettingsCollapsed>
        ))}
        <SettingsCollapsed
          defaultOpen={false}
          title={settingsCatalog9Labels.archived}
        >
          {archivedCategories.map((category) => (
            <SettingsRow
              key={category.id}
              title={category.name}
              trailing={
                <Grid
                  className="grid-cols-[auto_6rem_auto] items-center justify-items-end"
                  gap="3"
                >
                  <Text foreground="muted" size="sm">
                    {settingsCatalog9Labels.entries(category.entries)}
                  </Text>
                  <IconLabelProperty
                    label={settingsCatalog9Labels.direction(category.direction)}
                    leading={
                      <span
                        aria-hidden="true"
                        className={`size-2 rounded-full ${directionDots[category.direction]}`}
                      />
                    }
                  />
                  <Menu>
                    <MenuTrigger
                      aria-label={settingsCatalog9Labels.actions(category.name)}
                      render={<Button size="icon-sm" variant="ghost" />}
                    >
                      <DotsThreeIcon aria-hidden="true" />
                    </MenuTrigger>
                    <MenuPopup align="end">
                      <MenuItem onClick={fn()}>
                        {settingsCatalog9Labels.restore}
                      </MenuItem>
                    </MenuPopup>
                  </Menu>
                </Grid>
              }
            />
          ))}
        </SettingsCollapsed>
      </div>
    ),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsCatalog9Labels.newCategory}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsCatalog9Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsCatalog9Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsCatalog9',
})

/** For the areas, offices or projects a cost is recorded in. */
export const SettingsCatalog10 = meta.story({
  args: {
    children: (
      <>
        {costCenters.map((costCenter) => (
          <SettingsRow
            key={costCenter.id}
            title={costCenter.name}
            trailing={
              <Stack align="center" direction="row" gap="3">
                <Text foreground="muted" size="sm">
                  {settingsCatalog10Labels.entries(costCenter.entries)}
                </Text>
                <Menu>
                  <MenuTrigger
                    aria-label={settingsCatalog10Labels.actions(
                      costCenter.name,
                    )}
                    render={<Button size="icon-sm" variant="ghost" />}
                  >
                    <DotsThreeIcon aria-hidden="true" />
                  </MenuTrigger>
                  <MenuPopup align="end">
                    <MenuItem onClick={fn()}>
                      {settingsCatalog10Labels.edit}
                    </MenuItem>
                    <MenuItem onClick={fn()} variant="destructive">
                      {settingsCatalog10Labels.archive}
                    </MenuItem>
                  </MenuPopup>
                </Menu>
              </Stack>
            }
          />
        ))}
        <SettingsCollapsed
          className="mt-4"
          defaultOpen={false}
          title={settingsCatalog10Labels.archived}
        >
          {archivedCostCenters.map((costCenter) => (
            <SettingsRow
              key={costCenter.id}
              title={costCenter.name}
              trailing={
                <Stack align="center" direction="row" gap="3">
                  <Text foreground="muted" size="sm">
                    {settingsCatalog10Labels.entries(costCenter.entries)}
                  </Text>
                  <Menu>
                    <MenuTrigger
                      aria-label={settingsCatalog10Labels.actions(
                        costCenter.name,
                      )}
                      render={<Button size="icon-sm" variant="ghost" />}
                    >
                      <DotsThreeIcon aria-hidden="true" />
                    </MenuTrigger>
                    <MenuPopup align="end">
                      <MenuItem onClick={fn()}>
                        {settingsCatalog10Labels.restore}
                      </MenuItem>
                    </MenuPopup>
                  </Menu>
                </Stack>
              }
            />
          ))}
        </SettingsCollapsed>
      </>
    ),
    header: (
      <SettingsSectionHeader
        actions={
          <Button onClick={fn()} size="sm">
            {settingsCatalog10Labels.newCostCenter}
          </Button>
        }
      >
        <SettingsSectionTitle>
          {settingsCatalog10Labels.title}
        </SettingsSectionTitle>
        <SettingsSectionDescription>
          {settingsCatalog10Labels.description}
        </SettingsSectionDescription>
      </SettingsSectionHeader>
    ),
  },
  name: 'SettingsCatalog10',
})
