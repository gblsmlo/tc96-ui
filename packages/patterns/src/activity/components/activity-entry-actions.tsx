'use client'

import { DotsThreeIcon } from '@phosphor-icons/react'
import { type ReactElement, useRef } from 'react'
import { RecordGroupActionMenu } from '../../record-group/composition/record-group-action-menu/record-group-action-menu'
import type { RecordGroupActionMenuItem } from '../../record-group/core'
import { rowActionMenuItems } from '../../record-group/lib/action-menu-items'
import type { ActivityEntryActionDetails } from '../core'

export interface ActivityEntryActionsProps {
  actions: readonly RecordGroupActionMenuItem[]
  disabled?: boolean
  label: string
  onAction: (actionId: string, details: ActivityEntryActionDetails) => void
}

export function ActivityEntryActions({
  actions,
  disabled,
  label,
  onAction,
}: Readonly<ActivityEntryActionsProps>): ReactElement {
  const trigger = useRef<HTMLButtonElement>(null)

  return (
    <RecordGroupActionMenu
      disabled={disabled}
      icon={DotsThreeIcon}
      items={rowActionMenuItems(actions)}
      label={label}
      onSelect={(actionId, value) =>
        onAction(actionId, { trigger: trigger.current, value })
      }
      selectOnClose
      triggerRef={trigger}
    />
  )
}
