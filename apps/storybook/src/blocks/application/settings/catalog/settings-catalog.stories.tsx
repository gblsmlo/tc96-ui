import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsCatalog1 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-1'
import { SettingsCatalog2 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-2'
import { SettingsCatalog3 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-3'
import { SettingsCatalog4 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-4'
import { SettingsCatalog5 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-5'
import { SettingsCatalog6 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-6'
import { SettingsCatalog7 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-7'
import { SettingsCatalog8 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-8'
import { SettingsCatalog9 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-9'
import { SettingsCatalog10 } from '@tc96/ui/blocks/application/settings/catalog/settings-catalog-10'
import { fn } from 'storybook/test'
import { rules } from '../fixtures/settings-catalog-3.ts'
import { phases, stages } from '../fixtures/settings-catalog-4.ts'
import { settingsCatalog5Groups } from '../fixtures/settings-catalog-5.ts'
import { settingsCatalog6Data } from '../fixtures/settings-catalog-6.ts'
import { settingsCatalog7Data } from '../fixtures/settings-catalog-7.ts'
import {
  settingsCatalog8Accounts,
  settingsCatalog8ArchivedAccounts,
  settingsCatalog8DefaultAccountId,
} from '../fixtures/settings-catalog-8.ts'
import {
  settingsCatalog9ArchivedCategories,
  settingsCatalog9Categories,
} from '../fixtures/settings-catalog-9.ts'
import {
  settingsCatalog10ArchivedCostCenters,
  settingsCatalog10CostCenters,
} from '../fixtures/settings-catalog-10.ts'
import { tags } from '../fixtures/tags.ts'

const meta = {
  args: { onCreate: fn(), onTagAction: fn(), tags },
  component: SettingsCatalog1,
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsCatalog2,
    SettingsCatalog3,
    SettingsCatalog4,
    SettingsCatalog5,
    SettingsCatalog6,
    SettingsCatalog7,
    SettingsCatalog8,
    SettingsCatalog9,
    SettingsCatalog10,
  },
  title: 'Blocks/Application/Settings/Catalog',
} satisfies Meta<typeof SettingsCatalog1>

export default meta

type Story = StoryObj<typeof meta>

export const Tags: Story = {}

export const Slas: Story = {
  parameters: { controls: { disable: true } },
  render: () => <SettingsCatalog2 enabled onEnabledChange={() => undefined} />,
}

export const AutomationRules: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog3
      onCreate={() => undefined}
      onRuleAction={() => undefined}
      rules={rules}
    />
  ),
}

export const FunnelStages: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog4
      onStageAction={() => undefined}
      onStageCreate={() => undefined}
      phases={phases}
      stages={stages}
    />
  ),
}

export const ProjectStatuses: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog5
      groups={settingsCatalog5Groups}
      onCreate={() => undefined}
      onStatusAction={() => undefined}
    />
  ),
}

export const NextActions: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog6
      blockStageChanges={settingsCatalog6Data.blockStageChanges}
      onBlockStageChangesChange={() => undefined}
      onCreate={() => undefined}
      onNextActionAction={() => undefined}
      onRequiredChange={() => undefined}
      stages={settingsCatalog6Data.stages}
    />
  ),
}

export const LostReasons: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog7
      allowCustomReason={settingsCatalog7Data.allowCustomReason}
      archivedReasons={settingsCatalog7Data.archivedReasons}
      onAllowCustomReasonChange={() => undefined}
      onCreate={() => undefined}
      onReasonAction={() => undefined}
      onRequireReasonChange={() => undefined}
      reasons={settingsCatalog7Data.reasons}
      requireReason={settingsCatalog7Data.requireReason}
    />
  ),
}

export const Accounts: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog8
      accounts={settingsCatalog8Accounts}
      archivedAccounts={settingsCatalog8ArchivedAccounts}
      defaultAccountId={settingsCatalog8DefaultAccountId}
      onAccountAction={() => undefined}
      onCreate={() => undefined}
    />
  ),
}

export const Categories: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog9
      archivedCategories={settingsCatalog9ArchivedCategories}
      categories={settingsCatalog9Categories}
      onCategoryAction={() => undefined}
      onCreate={() => undefined}
    />
  ),
}

export const CostCenters: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog10
      archivedCostCenters={settingsCatalog10ArchivedCostCenters}
      costCenters={settingsCatalog10CostCenters}
      onCostCenterAction={() => undefined}
      onCreate={() => undefined}
    />
  ),
}
