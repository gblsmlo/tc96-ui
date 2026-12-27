import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import type { ChatAction } from './types'

export interface ChatActionsProps {
  /** Actions in display order. */
  actions: readonly ChatAction[]
  /** Accessible name of the list. */
  label: string
  /** Called with the action the user picks. */
  onPick: (action: ChatAction) => void
}

/** The actions of the platform under the composer, one button each. Renders nothing without an action. */
export function ChatActions({
  actions,
  label,
  onPick,
}: Readonly<ChatActionsProps>): ReactElement | null {
  if (actions.length === 0) return null

  return (
    <ul aria-label={label} className="mt-4 flex flex-wrap gap-2">
      {actions.map((action) => (
        <li key={action.id}>
          <Button onClick={() => onPick(action)} size="sm" variant="ghost">
            {action.icon}
            {action.label}
          </Button>
        </li>
      ))}
    </ul>
  )
}
