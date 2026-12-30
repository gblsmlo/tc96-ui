import { StateSurface } from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import preview from '../../../.storybook/preview'
import { stateSurfaceControls } from './state-surface-fixtures.tsx'

const meta = preview.meta({
  args: {
    actions: <Button variant="outline">Add contact</Button>,
    description: 'Add a contact to start your list.',
    kind: 'empty',
    title: 'No contacts yet',
  },
  component: StateSurface,
  parameters: { controls: stateSurfaceControls, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Patterns/StateSurface/States',
})

/** There are records, and the search or the filters match none. */
export const NoResult = meta.story({
  args: {
    actions: <Button variant="outline">Clear filters</Button>,
    description: 'Try another name or clear the filters.',
    kind: 'no-result',
    title: 'No contacts found',
  },
})

/** The record of the address does not exist. */
export const NotFound = meta.story({
  args: {
    actions: <Button variant="outline">Back to contacts</Button>,
    description: 'It may have been deleted or moved.',
    kind: 'not-found',
    title: 'Contact not found',
  },
})

/** The data exists and this person cannot see it. */
export const NoPermission = meta.story({
  args: {
    actions: <Button variant="outline">Request access</Button>,
    description: 'Ask an admin for access to the contacts.',
    kind: 'permission',
    title: 'You do not have access',
  },
})

/** The data did not load. */
export const Failed = meta.story({
  args: {
    actions: <Button variant="outline">Try again</Button>,
    description: 'The contacts could not be loaded.',
    kind: 'error',
    title: 'Something went wrong',
  },
})
