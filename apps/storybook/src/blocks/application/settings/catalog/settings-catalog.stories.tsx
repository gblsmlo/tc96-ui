import type { Meta, StoryObj } from '@storybook/react-vite'
import { SettingsCatalog1 as SettingsCatalog1Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-1'
import { SettingsCatalog2 as SettingsCatalog2Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-2'
import { SettingsCatalog3 as SettingsCatalog3Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-3'
import { SettingsCatalog4 as SettingsCatalog4Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-4'
import { SettingsCatalog5 as SettingsCatalog5Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-5'
import { SettingsCatalog6 as SettingsCatalog6Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-6'
import { SettingsCatalog7 as SettingsCatalog7Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-7'
import { SettingsCatalog8 as SettingsCatalog8Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-8'
import { SettingsCatalog9 as SettingsCatalog9Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-9'
import { SettingsCatalog10 as SettingsCatalog10Block } from '@tc96/blocks/application/settings/catalog/settings-catalog-10'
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
import { settingsCatalog1PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-1.ts'
import { settingsCatalog10PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-10.ts'
import { settingsCatalog2PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-2.ts'
import { settingsCatalog3PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-3.ts'
import { settingsCatalog4PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-4.ts'
import { settingsCatalog5PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-5.ts'
import { settingsCatalog6PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-6.ts'
import { settingsCatalog7PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-7.ts'
import { settingsCatalog8PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-8.ts'
import { settingsCatalog9PtBr } from '../../../../vocabulary/pt-br/blocks/application/settings/catalog/settings-catalog-9.ts'

const meta = {
  args: { onCreate: fn(), onTagAction: fn(), tags },
  component: SettingsCatalog1Block,
  parameters: { layout: 'padded' },
  subcomponents: {
    SettingsCatalog2: SettingsCatalog2Block,
    SettingsCatalog3: SettingsCatalog3Block,
    SettingsCatalog4: SettingsCatalog4Block,
    SettingsCatalog5: SettingsCatalog5Block,
    SettingsCatalog6: SettingsCatalog6Block,
    SettingsCatalog7: SettingsCatalog7Block,
    SettingsCatalog8: SettingsCatalog8Block,
    SettingsCatalog9: SettingsCatalog9Block,
    SettingsCatalog10: SettingsCatalog10Block,
  },
  title: 'Blocks/Application/Settings/Catalog',
} satisfies Meta<typeof SettingsCatalog1Block>

export default meta

type Story = StoryObj<typeof meta>

export const SettingsCatalog1: Story = {
  args: { ...settingsCatalog1PtBr },
  name: 'SettingsCatalog1',
}

export const SettingsCatalog2: Story = {
  name: 'SettingsCatalog2',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog2Block
      {...settingsCatalog2PtBr}
      enabled
      onEnabledChange={() => undefined}
    />
  ),
}

export const SettingsCatalog3: Story = {
  name: 'SettingsCatalog3',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog3Block
      {...settingsCatalog3PtBr}
      onCreate={() => undefined}
      onRuleAction={() => undefined}
      rules={rules}
    />
  ),
}

export const SettingsCatalog4: Story = {
  name: 'SettingsCatalog4',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog4Block
      {...settingsCatalog4PtBr}
      onStageAction={() => undefined}
      onStageCreate={() => undefined}
      phases={phases}
      stages={stages}
    />
  ),
}

export const SettingsCatalog5: Story = {
  name: 'SettingsCatalog5',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog5Block
      {...settingsCatalog5PtBr}
      groups={settingsCatalog5Groups}
      onCreate={() => undefined}
      onStatusAction={() => undefined}
    />
  ),
}

export const SettingsCatalog6: Story = {
  name: 'SettingsCatalog6',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog6Block
      {...settingsCatalog6PtBr}
      blockStageChanges={settingsCatalog6Data.blockStageChanges}
      onBlockStageChangesChange={() => undefined}
      onCreate={() => undefined}
      onNextActionAction={() => undefined}
      onRequiredChange={() => undefined}
      stages={settingsCatalog6Data.stages}
    />
  ),
}

export const SettingsCatalog7: Story = {
  name: 'SettingsCatalog7',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog7Block
      {...settingsCatalog7PtBr}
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

export const SettingsCatalog8: Story = {
  name: 'SettingsCatalog8',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog8Block
      {...settingsCatalog8PtBr}
      locale="pt-BR"
      accounts={settingsCatalog8Accounts}
      archivedAccounts={settingsCatalog8ArchivedAccounts}
      defaultAccountId={settingsCatalog8DefaultAccountId}
      onAccountAction={() => undefined}
      onCreate={() => undefined}
    />
  ),
}

export const SettingsCatalog9: Story = {
  name: 'SettingsCatalog9',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog9Block
      {...settingsCatalog9PtBr}
      archivedCategories={settingsCatalog9ArchivedCategories}
      categories={settingsCatalog9Categories}
      onCategoryAction={() => undefined}
      onCreate={() => undefined}
    />
  ),
}

export const SettingsCatalog10: Story = {
  name: 'SettingsCatalog10',
  parameters: { controls: { disable: true } },
  render: () => (
    <SettingsCatalog10Block
      {...settingsCatalog10PtBr}
      archivedCostCenters={settingsCatalog10ArchivedCostCenters}
      costCenters={settingsCatalog10CostCenters}
      onCostCenterAction={() => undefined}
      onCreate={() => undefined}
    />
  ),
}
