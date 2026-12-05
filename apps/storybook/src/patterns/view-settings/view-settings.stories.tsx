import type { Meta, StoryObj } from '@storybook/react-vite'
import { MenuItem } from '@tc96/ui/menu'
import {
  CollectionToolbar,
  ViewSettings,
  ViewSettingsFieldSection,
  ViewSettingsFilterSection,
  ViewSettingsMenu,
  ViewSettingsMenuButton,
  type ViewSettingsOption,
  ViewSettingsRadioMenu,
  ViewSettingsSection,
  ViewSettingsShowAllFields,
  ViewSettingsSubmenu,
} from '@tc96/ui/patterns'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { Slot } from '../../test-utils/anatomy-slot'
import { metaComponent } from '../../test-utils/meta-component'
import { ViewSettingsCanvas } from './view-settings-canvas.tsx'
import {
  type ViewSettingsControls,
  viewSettingsControlArgs,
  viewSettingsControlArgTypes,
} from './view-settings-controls.ts'
import { spreadsheetModes, viewModes } from './view-settings-data.tsx'
import {
  InlineModeTabsLayout,
  PropertySubmenusLayout,
  StackedModeTabsLayout,
} from './view-settings-layouts.tsx'

const meta = {
  args: viewSettingsControlArgs,
  argTypes: viewSettingsControlArgTypes,
  component: metaComponent(ViewSettingsMenu),
  decorators: [ViewSettingsCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <PropertySubmenusLayout {...args} />,
  subcomponents: {
    ViewSettings,
    ViewSettingsFieldSection,
    ViewSettingsFilterSection,
    ViewSettingsMenuButton,
    ViewSettingsRadioMenu,
    ViewSettingsSection,
    ViewSettingsShowAllFields,
    ViewSettingsSubmenu,
  },
  title: 'Patterns/ViewSettings',
} satisfies Meta<ViewSettingsControls>

export default meta

type Story = StoryObj<ViewSettingsControls>

const openMenu = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Exibição' }),
  )
  await screen.findByRole('menu')
}

const describe = (story: string) => ({ docs: { description: { story } } })

export const Default: Story = {
  parameters: describe(
    'The whole menu, shown open: the layout tabs, Organizado por with the density and the sort, Filtrado por with one submenu per property, Exibir with every field and its switch, the show-all item and the footer. Each submenu trigger shows the icon and label of its current option, and each option has its own icon and a check on the chosen one. For a single choice per property, such as the status, priority, assignee and dates of a task.',
  ),
  play: async (context) => {
    await openMenu(context)
    const menu = within(await screen.findByRole('menu'))
    await userEvent.click(menu.getByRole('menuitem', { name: /Status/ }))
    await screen.findByRole('menuitemradio', { name: 'Backlog' })
  },
}

export const InlineModeTabs: Story = {
  parameters: describe(
    'The same menu with up to three layout tabs in one row, each with its icon beside the label. For a collection shown in two or three layouts.',
  ),
  render: () => <InlineModeTabsLayout {...viewSettingsControlArgs} />,
  play: openMenu,
}

export const StackedModeTabs: Story = {
  parameters: describe(
    'The same menu with four or more layout tabs, each with its icon above the label, in a wider menu. For a collection shown in four layouts or more.',
  ),
  render: () => <StackedModeTabsLayout {...viewSettingsControlArgs} />,
  play: openMenu,
}

export const Anatomy: Story = {
  render: () => (
    <ViewSettings onClearFilters={() => undefined}>
      <Slot name="children" />
    </ViewSettings>
  ),
}

const onClearFilters = fn()
const onModeChange = fn()
const onReset = fn()
const onSavePreference = fn()

const closeMenu = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const expectMenuClosed = async () => {
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

const openSettings = async (canvasElement: HTMLElement, name = 'Exibição') => {
  await userEvent.click(within(canvasElement).getByRole('button', { name }))
  return within(await screen.findByRole('menu'))
}

export const TriggerIsAGhostToolbarButton: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={<PropertySubmenusLayout {...viewSettingsControlArgs} />}
    />
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Exibição',
    })
    await expect(trigger.closest('[role="toolbar"]')).not.toBeNull()
    await expect(trigger).toHaveClass('hover:bg-accent')
  },
}

export const NoTabsUseTheBaseWidth: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={<PropertySubmenusLayout {...viewSettingsControlArgs} modes={[]} />}
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openSettings(canvasElement)
    await expect(menu.queryAllByRole('menuitemradio')).toHaveLength(0)
    await expect(await screen.findByRole('menu')).toHaveClass('w-80')
    await closeMenu()
  },
}

export const PickingATabCallsOnModeChangeAndCloses: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={
        <ViewSettings
          mode="kanban"
          modes={viewModes}
          onModeChange={onModeChange}
        >
          <ViewSettingsSection label="Organizado por">
            <MenuItem>Densidade</MenuItem>
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    onModeChange.mockClear()
    const menu = await openSettings(canvasElement)
    await expect(
      menu.getByRole('menuitemradio', { name: 'Kanban' }),
    ).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(menu.getByRole('menuitemradio', { name: 'Lista' }))
    await expect(onModeChange).toHaveBeenCalledWith('list')
    await expectMenuClosed()
  },
}

export const SavePreferenceRendersOnlyWithItsHandler: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={
        <>
          <ViewSettings label="Sem salvar">
            <ViewSettingsSection label="Organizado por">
              <MenuItem>Densidade</MenuItem>
            </ViewSettingsSection>
          </ViewSettings>
          <ViewSettings label="Com salvar" onSavePreference={onSavePreference}>
            <ViewSettingsSection label="Organizado por">
              <MenuItem>Densidade</MenuItem>
            </ViewSettingsSection>
          </ViewSettings>
        </>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    onSavePreference.mockClear()
    let menu = await openSettings(canvasElement, 'Sem salvar')
    await expect(
      menu.queryByRole('menuitem', { name: 'Salvar preferência' }),
    ).toBeNull()
    await closeMenu()
    menu = await openSettings(canvasElement, 'Com salvar')
    await userEvent.click(
      menu.getByRole('menuitem', { name: 'Salvar preferência' }),
    )
    await expect(onSavePreference).toHaveBeenCalledTimes(1)
    await expectMenuClosed()
  },
}

export const ModeTabsComeBeforeTheSections: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={
        <ViewSettings
          mode="kanban"
          modes={viewModes}
          onClearFilters={() => undefined}
        >
          <ViewSettingsSection label="Organizado por">
            <MenuItem>Densidade</MenuItem>
          </ViewSettingsSection>
          <ViewSettingsSection label="Filtrado por">
            <MenuItem>Status</MenuItem>
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    const menu = within(await screen.findByRole('menu'))
    const [firstTab] = menu.getAllByRole('menuitemradio')
    await expect(
      firstTab?.closest('[data-slot="menu-radio-group"]')?.nextElementSibling,
    ).toHaveAttribute('data-slot', 'menu-group')
    for (const section of ['Organizado por', 'Filtrado por']) {
      await expect(menu.getByText(section)).toBeVisible()
    }
    await closeMenu()
  },
}

export const ThreeModesKeepTheirLabelsWhole: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={
        <PropertySubmenusLayout
          {...viewSettingsControlArgs}
          modes={spreadsheetModes}
        />
      }
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    const menu = within(await screen.findByRole('menu'))
    const tabs = menu.getAllByRole('menuitemradio')
    await expect(tabs).toHaveLength(3)
    for (const tab of tabs) {
      await expect(tab).toHaveAttribute('data-layout', 'inline')
      const label = tab.querySelector('.truncate')
      if (!(label instanceof HTMLElement))
        throw new Error('The mode tab did not render its label.')
      await waitFor(() =>
        expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth),
      )
    }
    await closeMenu()
  },
}

export const FourModesStackTheTabs: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={<StackedModeTabsLayout {...viewSettingsControlArgs} />}
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    const menu = within(await screen.findByRole('menu'))
    const tabs = menu.getAllByRole('menuitemradio')
    await expect(tabs).toHaveLength(4)
    for (const tab of tabs) {
      await expect(tab).toHaveAttribute('data-layout', 'stacked')
    }
    await closeMenu()
  },
}

export const ClearFiltersKeepsTheMenuOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={
        <ViewSettings activeFilterCount={2} onClearFilters={onClearFilters}>
          <ViewSettingsSection label="Filtrado por">
            <MenuItem>Status</MenuItem>
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    onClearFilters.mockClear()
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição (2)' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Limpar filtros' }),
    )
    await expect(onClearFilters).toHaveBeenCalledTimes(1)
    await expect(screen.getByRole('menu')).toBeVisible()
    await closeMenu()
  },
}

const fullMenu = () => (
  <CollectionToolbar
    right={<PropertySubmenusLayout {...viewSettingsControlArgs} />}
  />
)

const displayGroup = () => screen.getByRole('group', { name: /^Exibir \d+$/ })

export const VisibleAndHiddenFieldsShareOneGroup: Story = {
  tags: ['!dev', '!autodocs'],
  render: fullMenu,
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    const group = within(displayGroup())
    await expect(displayGroup()).toHaveAccessibleName('Exibir 8')
    await expect(
      group.getByRole('menuitemcheckbox', { name: /Status/ }),
    ).toHaveAttribute('aria-checked', 'true')
    await expect(
      group.getByRole('menuitemcheckbox', { name: /Estimativa/ }),
    ).toHaveAttribute('aria-checked', 'false')
    await expect(screen.queryByRole('group', { name: /^Visíveis/ })).toBeNull()
    await expect(screen.queryByRole('group', { name: /^Ocultos/ })).toBeNull()
    await closeMenu()
  },
}

export const FieldSwitchKeepsTheMenuOpenAndKeepsTheField: Story = {
  tags: ['!dev', '!autodocs'],
  render: fullMenu,
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    const status = () =>
      within(displayGroup()).getByRole('menuitemcheckbox', { name: /Status/ })
    await userEvent.click(status())
    await expect(screen.getByRole('menu')).toBeVisible()
    await expect(status()).toHaveAttribute('aria-checked', 'false')
    await expect(displayGroup()).toHaveAccessibleName('Exibir 8')
    await closeMenu()
  },
}

export const ShowAllFieldsTurnsEverySwitchOn: Story = {
  tags: ['!dev', '!autodocs'],
  render: fullMenu,
  play: async ({ canvasElement }) => {
    const menu = await openSettings(canvasElement)
    const showAll = menu.getByRole('menuitem', {
      name: 'Mostrar todos os campos',
    })
    await userEvent.click(showAll)
    await expect(screen.getByRole('menu')).toBeVisible()
    for (const field of within(displayGroup()).getAllByRole(
      'menuitemcheckbox',
    )) {
      await expect(field).toHaveAttribute('aria-checked', 'true')
    }
    await expect(showAll).toHaveAttribute('aria-disabled', 'true')
    await closeMenu()
  },
}

const statusFilterOptions: readonly ViewSettingsOption[] = [
  { label: 'A fazer', value: 'todo' },
  { label: 'Em andamento', value: 'doing' },
]

function AllSubmenuToolbar() {
  const [value, setValue] = useState<string>()
  return (
    <CollectionToolbar
      right={
        <ViewSettings>
          <ViewSettingsSection label="Filtrado por">
            <ViewSettingsSubmenu
              all={{ label: 'Todos', onSelect: () => setValue(undefined) }}
              label="Status"
              onValueChange={setValue}
              options={statusFilterOptions}
              value={value}
            />
          </ViewSettingsSection>
        </ViewSettings>
      }
    />
  )
}

export const AllIsCheckedUntilAFilterValueIsPicked: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <AllSubmenuToolbar />,
  play: async ({ canvasElement }) => {
    const menu = await openSettings(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /Status/ }))
    const all = await screen.findByRole('menuitemradio', { name: 'Todos' })
    await expect(all).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(
      screen.getByRole('menuitemradio', { name: 'A fazer' }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole('menuitemradio', { name: 'Todos' }),
      ).toHaveAttribute('aria-checked', 'false'),
    )
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Todos' }))
    await waitFor(() =>
      expect(
        screen.getByRole('menuitemradio', { name: 'A fazer' }),
      ).toHaveAttribute('aria-checked', 'false'),
    )
    await userEvent.keyboard('{Escape}')
    await closeMenu()
  },
}

export const SubmenuTriggerFollowsTheCurrentOption: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={<PropertySubmenusLayout {...viewSettingsControlArgs} />}
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openSettings(canvasElement)
    await expect(
      menu.getByRole('menuitem', { name: /Início/ }),
    ).toHaveTextContent(/^Início$/)
    const status = menu.getByRole('menuitem', { name: /Status/ })
    await expect(status).toHaveTextContent('StatusA fazer')
    await userEvent.click(status)
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Em andamento' }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole('menuitem', { name: /Status/ }),
      ).toHaveTextContent('StatusEm andamento'),
    )
    await expect(
      screen
        .getByRole('menuitem', { name: /Status/ })
        .querySelector('[data-slot="property-meta-icon"][data-tone="purple"]'),
    ).not.toBeNull()
    await userEvent.keyboard('{Escape}')
    await closeMenu()
  },
}

export const ResetComesBeforeSaveAndKeepsTheMenuOpen: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={<PropertySubmenusLayout {...viewSettingsControlArgs} />}
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openSettings(canvasElement)
    const footer = menu
      .getAllByRole('menuitem')
      .map((item) => item.textContent)
      .slice(-2)
    await expect(footer).toEqual(['Redefinir', 'Salvar preferência'])
    const reset = menu.getByRole('menuitem', { name: 'Redefinir' })
    await expect(reset).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(menu.getByRole('menuitem', { name: /Densidade/ }))
    await userEvent.click(
      await screen.findByRole('menuitemradio', { name: 'Compacta' }),
    )
    await userEvent.keyboard('{Escape}')
    await waitFor(() =>
      expect(
        screen.getByRole('menuitem', { name: 'Redefinir' }),
      ).not.toHaveAttribute('aria-disabled', 'true'),
    )
    await userEvent.click(screen.getByRole('menuitem', { name: 'Redefinir' }))
    await expect(screen.getByRole('menu')).toBeVisible()
    await waitFor(() =>
      expect(
        screen.getByRole('menuitem', { name: /Densidade/ }),
      ).toHaveTextContent('DensidadeConfortável'),
    )
    await expect(
      screen.getByRole('menuitem', { name: 'Redefinir' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await closeMenu()
  },
}

export const ResetRendersOnlyWithItsHandler: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <CollectionToolbar
      right={
        <>
          <ViewSettings label="Sem redefinir">
            <ViewSettingsSection label="Organizado por">
              <MenuItem>Densidade</MenuItem>
            </ViewSettingsSection>
          </ViewSettings>
          <ViewSettings label="Com redefinir" onReset={onReset}>
            <ViewSettingsSection label="Organizado por">
              <MenuItem>Densidade</MenuItem>
            </ViewSettingsSection>
          </ViewSettings>
        </>
      }
    />
  ),
  play: async ({ canvasElement }) => {
    onReset.mockClear()
    let menu = await openSettings(canvasElement, 'Sem redefinir')
    await expect(menu.queryByRole('menuitem', { name: 'Redefinir' })).toBeNull()
    await closeMenu()
    menu = await openSettings(canvasElement, 'Com redefinir')
    await userEvent.click(menu.getByRole('menuitem', { name: 'Redefinir' }))
    await expect(onReset).toHaveBeenCalledTimes(1)
    await expect(screen.getByRole('menu')).toBeVisible()
    await closeMenu()
  },
}
