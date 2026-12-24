import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  CollectionToolbar,
  defaultViewSettingsValue,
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
} from '@tc96/patterns'
import { MenuItem } from '@tc96/primitives/menu'
import type { ComponentType } from 'react'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'
import { ViewSettingsCanvas } from './view-settings-canvas.tsx'
import {
  type ViewSettingsControls,
  viewSettingsControlArgs,
  viewSettingsControlArgTypes,
} from './view-settings-controls.ts'
import { viewModes } from './view-settings-data.tsx'
import { PropertySubmenusLayout } from './view-settings-layouts.tsx'
import { tasksViewSettingsSchema } from './view-settings-schema-ui.ts'
import { statusLabels } from '../../vocabulary/pt-br/vocabulary.ts'
import {
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from '../../vocabulary/pt-br/patterns/collection.ts'

const meta = {
  args: viewSettingsControlArgs,
  argTypes: viewSettingsControlArgTypes,
  component: ViewSettingsMenu as unknown as ComponentType<ViewSettingsControls>,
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
  tags: ['!autodocs'],
  title: 'Patterns/ViewSettings/Behaviors',
} satisfies Meta<ViewSettingsControls>

export default meta

type Story = StoryObj<typeof meta>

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
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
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

export const PickingATabCallsOnModeChangeAndCloses: Story = {
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings
          {...viewSettingsPtBr}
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
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <>
          <ViewSettings {...viewSettingsPtBr} label="Sem salvar">
            <ViewSettingsSection label="Organizado por">
              <MenuItem>Densidade</MenuItem>
            </ViewSettingsSection>
          </ViewSettings>
          <ViewSettings
            {...viewSettingsPtBr}
            label="Com salvar"
            onSavePreference={onSavePreference}
          >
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
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings
          {...viewSettingsPtBr}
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

export const ClearFiltersKeepsTheMenuOpen: Story = {
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings
          {...viewSettingsPtBr}
          activeFilterCount={2}
          onClearFilters={onClearFilters}
        >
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
    {...collectionToolbarPtBr}
    right={<PropertySubmenusLayout {...viewSettingsControlArgs} />}
  />
)

const displayGroup = () => screen.getByRole('group', { name: /^Exibir \d+$/ })

export const VisibleAndHiddenFieldsShareOneGroup: Story = {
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
  { label: statusLabels.todo, value: 'todo' },
  { label: statusLabels['in-progress'], value: 'in-progress' },
]

function AllSubmenuToolbar() {
  const [value, setValue] = useState<string>()
  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettings {...viewSettingsPtBr}>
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
  render: () => <AllSubmenuToolbar />,
  play: async ({ canvasElement }) => {
    const menu = await openSettings(canvasElement)
    await userEvent.click(menu.getByRole('menuitem', { name: /Status/ }))
    const all = await screen.findByRole('menuitemradio', { name: 'Todos' })
    await expect(all).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(
      screen.getByRole('menuitemradio', { name: statusLabels.todo }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole('menuitemradio', { name: 'Todos' }),
      ).toHaveAttribute('aria-checked', 'false'),
    )
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Todos' }))
    await waitFor(() =>
      expect(
        screen.getByRole('menuitemradio', { name: statusLabels.todo }),
      ).toHaveAttribute('aria-checked', 'false'),
    )
    await userEvent.keyboard('{Escape}')
    await closeMenu()
  },
}

export const SubmenuTriggerFollowsTheCurrentOption: Story = {
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={<PropertySubmenusLayout {...viewSettingsControlArgs} />}
    />
  ),
  play: async ({ canvasElement }) => {
    const menu = await openSettings(canvasElement)
    await expect(
      menu.getByRole('menuitem', { name: /^Início/ }),
    ).toHaveTextContent('InícioQualquer')
    const status = menu.getByRole('menuitem', { name: /^Status/ })
    await expect(status).toHaveTextContent('StatusTodos')
    await userEvent.click(status)
    await userEvent.click(
      await screen.findByRole('menuitemradio', {
        name: statusLabels['in-progress'],
      }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole('menuitem', { name: /^Status/ }),
      ).toHaveTextContent(`Status${statusLabels['in-progress']}`),
    )
    await expect(
      screen
        .getByRole('menuitem', { name: /^Status/ })
        .querySelector('[data-slot="property-meta-icon"][data-tone="purple"]'),
    ).not.toBeNull()
    await userEvent.keyboard('{Escape}')
    await closeMenu()
  },
}

export const ResetComesBeforeSaveAndKeepsTheMenuOpen: Story = {
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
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
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <>
          <ViewSettings {...viewSettingsPtBr} label="Sem redefinir">
            <ViewSettingsSection label="Organizado por">
              <MenuItem>Densidade</MenuItem>
            </ViewSettingsSection>
          </ViewSettings>
          <ViewSettings
            {...viewSettingsPtBr}
            label="Com redefinir"
            onReset={onReset}
          >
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

const triggerButton = (canvasElement: HTMLElement, name: RegExp | string) =>
  within(canvasElement).getByRole('button', { hidden: true, name })

const menuItem = (name: RegExp | string) =>
  screen.getByRole('menuitem', { name })

const pickOption = async (trigger: RegExp, option: RegExp | string) => {
  await userEvent.click(menuItem(trigger))
  const radio = await screen.findByRole('menuitemradio', { name: option })
  await userEvent.click(radio)
  await waitFor(() => expect(radio).toHaveAttribute('aria-checked', 'true'))
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(radio).not.toBeVisible())
}

const switchTab = async (canvasElement: HTMLElement, tab: string) => {
  await userEvent.click(triggerButton(canvasElement, /^Exibição/))
  await userEvent.click(await screen.findByRole('menuitemradio', { name: tab }))
  await expectMenuClosed()
}

const openDisplay = async (canvasElement: HTMLElement) => {
  await userEvent.click(triggerButton(canvasElement, /^Exibição/))
  return within(await screen.findByRole('menu'))
}

const groupingOptions = async () => {
  await userEvent.click(menuItem(/^Agrupamento/))
  await screen.findByRole('menuitemradio', { name: 'Status' })
  return screen
    .getAllByRole('menuitemradio')
    .filter((radio) => !radio.matches('[data-slot="view-settings-mode-tab"]'))
    .map((radio) => radio.textContent)
    .sort()
}

export const SingleChoiceChecksItsOptionAndShowsItInTheTrigger: Story = {
  render: fullMenu,
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    await expect(menuItem(/^Densidade/)).toHaveTextContent(
      'DensidadeConfortável',
    )
    await pickOption(/^Densidade/, 'Compacta')
    await expect(menuItem(/^Densidade/)).toHaveTextContent('DensidadeCompacta')
    await expect(screen.getByRole('menu')).toBeVisible()
    await closeMenu()
  },
}

export const MultiChoiceChecksEachOptionAndKeepsTheMenuOpen: Story = {
  render: fullMenu,
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    await userEvent.click(menuItem(/^Tags/))
    const frontend = await screen.findByRole('menuitemcheckbox', {
      name: 'Frontend',
    })
    const backend = screen.getByRole('menuitemcheckbox', { name: 'Backend' })
    const all = screen.getByRole('menuitemcheckbox', { name: 'Qualquer' })
    await expect(all).toHaveAttribute('aria-checked', 'true')
    await expect(frontend).toHaveAttribute('aria-checked', 'false')
    await userEvent.click(frontend)
    await userEvent.click(backend)
    await waitFor(() => {
      expect(frontend).toHaveAttribute('aria-checked', 'true')
      expect(backend).toHaveAttribute('aria-checked', 'true')
    })
    await expect(all).toHaveAttribute('aria-checked', 'false')
    await expect(frontend).toBeVisible()
    await userEvent.click(frontend)
    await waitFor(() =>
      expect(frontend).toHaveAttribute('aria-checked', 'false'),
    )
    await expect(backend).toHaveAttribute('aria-checked', 'true')
    await userEvent.keyboard('{Escape}')
    await closeMenu()
  },
}

export const KanbanOffersOnlyPriorityAndStatusAndEachLayoutKeepsItsGrouping: Story =
  {
    render: fullMenu,
    play: async ({ canvasElement }) => {
      await openSettings(canvasElement)
      await expect(await groupingOptions()).toEqual([
        'Prioridade',
        'Responsável',
        'Sem agrupamento',
        'Status',
      ])
      await userEvent.click(
        screen.getByRole('menuitemradio', { name: 'Responsável' }),
      )
      await userEvent.keyboard('{Escape}')
      await closeMenu()

      await switchTab(canvasElement, 'Kanban')
      await openSettings(canvasElement)
      await expect(menuItem(/^Agrupamento/)).toHaveTextContent(
        'AgrupamentoStatus',
      )
      await expect(await groupingOptions()).toEqual(['Prioridade', 'Status'])
      await userEvent.click(
        screen.getByRole('menuitemradio', { name: 'Prioridade' }),
      )
      await userEvent.keyboard('{Escape}')
      await closeMenu()

      await switchTab(canvasElement, 'Lista')
      await openSettings(canvasElement)
      await expect(menuItem(/^Agrupamento/)).toHaveTextContent(
        'AgrupamentoResponsável',
      )
      await expect(await groupingOptions()).toHaveLength(4)
      await userEvent.keyboard('{Escape}')
      await closeMenu()

      await switchTab(canvasElement, 'Kanban')
      await openSettings(canvasElement)
      await expect(menuItem(/^Agrupamento/)).toHaveTextContent(
        'AgrupamentoPrioridade',
      )
      await closeMenu()
    },
  }

export const ResetStaysDisabledAfterOnlySwitchingTabs: Story = {
  render: fullMenu,
  play: async ({ canvasElement }) => {
    await switchTab(canvasElement, 'Kanban')
    await switchTab(canvasElement, 'Tabela')
    const menu = await openDisplay(canvasElement)
    await expect(
      menu.getByRole('menuitem', { name: 'Redefinir' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await expect(
      menu.getByRole('menuitem', { name: 'Salvar preferência' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await closeMenu()
  },
}

export const ResetResetsOnlyTheCurrentLayoutAndKeepsTheTab: Story = {
  render: fullMenu,
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    await pickOption(/^Densidade/, 'Compacta')
    await closeMenu()

    await switchTab(canvasElement, 'Kanban')
    await openSettings(canvasElement)
    await pickOption(/^Agrupamento/, 'Prioridade')
    await waitFor(() =>
      expect(menuItem('Redefinir')).not.toHaveAttribute(
        'aria-disabled',
        'true',
      ),
    )
    await userEvent.click(menuItem('Redefinir'))
    await expect(screen.getByRole('menu')).toBeVisible()
    await waitFor(() =>
      expect(menuItem(/^Agrupamento/)).toHaveTextContent('AgrupamentoStatus'),
    )
    await expect(menuItem('Redefinir')).toHaveAttribute('aria-disabled', 'true')
    await expect(
      screen.getByRole('menuitemradio', { name: 'Kanban' }),
    ).toHaveAttribute('aria-checked', 'true')
    await closeMenu()

    await switchTab(canvasElement, 'Lista')
    await openSettings(canvasElement)
    await expect(menuItem(/^Densidade/)).toHaveTextContent('DensidadeCompacta')
    await expect(menuItem('Redefinir')).not.toHaveAttribute(
      'aria-disabled',
      'true',
    )
    await closeMenu()
  },
}

export const ClearFiltersOnlyClearsFiltersAndTheTriggerCountFollows: Story = {
  render: fullMenu,
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    await expect(triggerButton(canvasElement, 'Exibição')).toBeInTheDocument()
    await expect(menuItem('Limpar filtros')).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    await pickOption(/^Densidade/, 'Compacta')
    await pickOption(/^Status/, statusLabels.todo)
    await waitFor(() =>
      expect(triggerButton(canvasElement, 'Exibição (1)')).toBeInTheDocument(),
    )
    await userEvent.click(menuItem('Limpar filtros'))
    await expect(screen.getByRole('menu')).toBeVisible()
    await waitFor(() =>
      expect(triggerButton(canvasElement, 'Exibição')).toBeInTheDocument(),
    )
    await expect(menuItem(/^Status/)).toHaveTextContent('StatusTodos')
    await expect(menuItem(/^Densidade/)).toHaveTextContent('DensidadeCompacta')
    await expect(menuItem('Limpar filtros')).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    await closeMenu()
  },
}

export const RuntimeOptionsAppearOnceTheyAreLoaded: Story = {
  render: fullMenu,
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    await userEvent.click(menuItem(/^Responsável/))
    await screen.findByRole('menuitemradio', { name: 'Ana Souza' })
    await expect(document.querySelector('[aria-busy="true"]')).toBeNull()
    await userEvent.keyboard('{Escape}')
    await closeMenu()
  },
}

const startingValue = defaultViewSettingsValue(tasksViewSettingsSchema)

export const FieldsInAnotherOrderAreNotAChange: Story = {
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <ViewSettingsMenu
          defaultValue={{
            ...startingValue,
            layouts: {
              ...startingValue.layouts,
              list: {
                ...startingValue.layouts.list,
                columns: ['due', 'assignee', 'status', 'title'],
              },
            },
          }}
          schema={tasksViewSettingsSchema}
        />
      }
    />
  ),
  play: async ({ canvasElement }) => {
    await openSettings(canvasElement)
    await expect(menuItem('Redefinir')).toHaveAttribute('aria-disabled', 'true')
    const status = () =>
      within(displayGroup()).getByRole('menuitemcheckbox', { name: /Status/ })
    await userEvent.click(status())
    await waitFor(() =>
      expect(menuItem('Redefinir')).not.toHaveAttribute(
        'aria-disabled',
        'true',
      ),
    )
    await userEvent.click(status())
    await waitFor(() =>
      expect(menuItem('Redefinir')).toHaveAttribute('aria-disabled', 'true'),
    )
    await closeMenu()
  },
}
