import { StateGuard } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'

type RegionState = 'data' | 'empty' | 'error' | 'loading'

const regionStates: readonly (readonly [RegionState, string])[] = [
  ['data', 'Loaded'],
  ['loading', 'Loading'],
  ['empty', 'Empty'],
  ['error', 'Failed'],
]

const contacts = [
  { name: 'Marina Costa', role: 'Head of operations' },
  { name: 'Rafael Nunes', role: 'Account executive' },
  { name: 'Beatriz Lima', role: 'Legal counsel' },
]

function ContactList() {
  return (
    <ul className="divide-y rounded-lg border text-sm">
      {contacts.map((contact) => (
        <li
          className="flex items-center justify-between px-4 py-3"
          key={contact.name}
        >
          <span className="font-medium">{contact.name}</span>
          <span className="text-muted-foreground">{contact.role}</span>
        </li>
      ))}
    </ul>
  )
}

export function ContactsRegion() {
  const [state, setState] = useState<RegionState>('data')

  return (
    <section aria-label="Contacts" className="flex flex-col gap-4">
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Status of the query</legend>
        {regionStates.map(([value, label]) => (
          <Button
            aria-pressed={state === value}
            key={value}
            onClick={() => setState(value)}
            size="sm"
            variant={state === value ? 'default' : 'outline'}
          >
            {label}
          </Button>
        ))}
      </fieldset>
      {state === 'data' ? (
        <StateGuard state="data">
          <ContactList />
        </StateGuard>
      ) : null}
      {state === 'loading' ? (
        <StateGuard
          state="loading"
          surface={{
            description: 'This takes a few seconds.',
            title: 'Loading contacts',
          }}
        >
          <ContactList />
        </StateGuard>
      ) : null}
      {state === 'empty' ? (
        <StateGuard
          state="empty"
          surface={{
            actions: <Button variant="outline">Add contact</Button>,
            description: 'Add a contact to start your list.',
            title: 'No contacts yet',
          }}
        >
          <ContactList />
        </StateGuard>
      ) : null}
      {state === 'error' ? (
        <StateGuard
          state="error"
          surface={{
            actions: <Button variant="outline">Try again</Button>,
            description: 'The contacts could not be loaded.',
            title: 'Something went wrong',
          }}
        >
          <ContactList />
        </StateGuard>
      ) : null}
    </section>
  )
}
