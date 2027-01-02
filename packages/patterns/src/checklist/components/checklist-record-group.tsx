'use client'

import { PlusIcon } from '@phosphor-icons/react'
import {
  type ReactElement,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { RecordGroup } from '../../records/record-group/composition/record-group/record-group'
import { RecordGroupAction } from '../../records/record-group/composition/record-group-action/record-group-action'
import { RecordGroupFilter } from '../../records/record-group/composition/record-group-filter/record-group-filter'
import type {
  RecordGroupFilterProps,
  RecordGroupProps,
} from '../../records/record-group/core'
import { ChecklistBody, type ChecklistBodyProps } from './checklist-body'
import { ChecklistCount } from './checklist-count'

export function ChecklistRecordGroup({
  actions,
  addLabel,
  autoFocusDraft = false,
  chevron,
  filter,
  showAddAction = true,
  title,
  ...body
}: Readonly<
  Omit<ChecklistBodyProps, 'draftInputRef' | 'frame'> & {
    actions?: ReactNode
    addLabel: string
    autoFocusDraft?: boolean
    chevron?: RecordGroupProps['chevron']
    filter?: RecordGroupFilterProps
    showAddAction?: boolean
    title: ReactNode
  }
>): ReactElement {
  const [open, setOpen] = useState(true)
  const [focusRequest, setFocusRequest] = useState(0)
  const pendingFocus = useRef(autoFocusDraft)
  const draftInput = useRef<HTMLInputElement | null>(null)
  const draftInputRef = useCallback((node: HTMLInputElement | null) => {
    draftInput.current = node
    if (node && pendingFocus.current) {
      pendingFocus.current = false
      node.focus()
    }
  }, [])
  const total = body.items.length
  const completed = body.items.filter((item) => item.completed).length

  useEffect(() => {
    if (focusRequest === 0 || !draftInput.current) return
    pendingFocus.current = false
    draftInput.current.focus()
  }, [focusRequest])

  return (
    <RecordGroup
      actions={
        <>
          {actions}
          {filter ? <RecordGroupFilter {...filter} /> : null}
          {showAddAction ? (
            <RecordGroupAction
              disabled={body.readOnly}
              icon={PlusIcon}
              label={addLabel}
              onClick={() => {
                pendingFocus.current = true
                setOpen(true)
                setFocusRequest((current) => current + 1)
              }}
            />
          ) : null}
        </>
      }
      chevron={chevron}
      onOpenChange={setOpen}
      open={open}
      title={
        <span className="inline-flex items-center gap-2">
          {title}
          {total > 0 ? (
            <ChecklistCount
              completed={completed}
              label={body.labels.progress(completed, total)}
              total={total}
            />
          ) : null}
        </span>
      }
      variant="plain"
    >
      <ChecklistBody {...body} draftInputRef={draftInputRef} frame="plain" />
    </RecordGroup>
  )
}
