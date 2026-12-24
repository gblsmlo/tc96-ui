import { expect, test } from 'bun:test'

await import('./test/dom')

const { renderToString } = await import('react-dom/server')
const { Command, CommandGroup, CommandGroupLabel, CommandItem, CommandList } =
  await import('./command')

test('lists the commands on the page, each group named by its label', () => {
  const root = document.createElement('div')
  root.innerHTML = renderToString(
    <Command>
      <CommandList>
        <CommandGroup>
          <CommandGroupLabel>Settings</CommandGroupLabel>
          <CommandItem value="profile">Profile</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>,
  )

  expect(root.querySelector('[role="listbox"]')).not.toBeNull()
  expect(root.querySelector('[role="group"]')?.textContent).toBe(
    'SettingsProfile',
  )
  expect(root.querySelector('[role="dialog"]')).toBeNull()
})
