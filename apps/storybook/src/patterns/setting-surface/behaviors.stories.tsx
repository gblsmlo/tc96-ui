import {
  SettingsCollapsed,
  SettingsFields,
  SettingsRow,
  SettingsSection,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  generalSettings,
  settingsIcons,
  SettingSurfaceCanvas,
  settingsParameters,
} from './setting-surface-fixtures.tsx'
import { generalHeader } from './setting-surface-harness.tsx'

type BehaviorsArgs = {
  onAction: () => void
  onValueChange: (next: unknown, details: { id: string }) => void
}

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  args: { onAction: fn(), onValueChange: fn() },
  decorators: [SettingSurfaceCanvas],
  parameters: settingsParameters,
  render: ({ onValueChange }) => (
    <SettingsSection header={generalHeader}>
      <SettingsFields
        icons={settingsIcons}
        onValueChange={onValueChange}
        schema={generalSettings}
      />
    </SettingsSection>
  ),
  tags: ['!autodocs'],
  title: 'Patterns/SettingSurface/Behaviors',
})

const saved = (next: Readonly<Record<string, unknown>>) => ({
  ...generalSettings.defaults,
  ...next,
})

export const SwitchReportsAtOnce = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const email = canvas.getByRole('switch', { name: 'Email notifications' })
    await userEvent.click(email)
    await expect(email).not.toBeChecked()
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith(
      saved({ email: false }),
      { id: 'email' },
    )
  },
})

export const InputReportsOnceOnEnterAndBlur = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const name = canvas.getByRole('textbox', { name: 'Workspace name' })
    await userEvent.clear(name)
    await userEvent.type(name, 'Acme Partners')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await userEvent.keyboard('{Enter}')
    await userEvent.tab()
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith(
      saved({ name: 'Acme Partners' }),
      { id: 'name' },
    )
  },
})

export const EscapeRestoresTheInput = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const name = canvas.getByRole('textbox', { name: 'Workspace name' })
    await userEvent.type(name, ' Draft')
    await userEvent.keyboard('{Escape}')
    await expect(name).toHaveValue('Acme Legal')
    await userEvent.tab()
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const SelectReportsOnlyAnotherOption = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const language = canvas.getByRole('combobox', { name: 'Language' })
    const pick = async (option: string) => {
      await userEvent.click(language)
      await userEvent.click(await screen.findByRole('option', { name: option }))
      await waitFor(() => expect(screen.queryByRole('listbox')).toBeNull())
    }
    await pick('English')
    await expect(args.onValueChange).not.toHaveBeenCalled()
    await pick('Español')
    await expect(language).toHaveTextContent('Español')
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith(
      saved({ language: 'es' }),
      { id: 'language' },
    )
  },
})

export const GroupFoldsAndKeepsItsActions = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Open' })
    const add = canvas.getByRole('button', { name: 'Add stage' })
    await userEvent.click(add)
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => expect(canvas.queryByText('Proposal')).toBeNull())
    await expect(add).toBeVisible()
  },
  render: ({ onAction }) => (
    <SettingsSection header={generalHeader}>
      <div>
        <SettingsCollapsed
          actions={
            <Button onClick={onAction} size="sm" variant="ghost">
              Add stage
            </Button>
          }
          title="Open"
        >
          <SettingsRow title="Proposal" />
        </SettingsCollapsed>
      </div>
    </SettingsSection>
  ),
})
