import {
  Sheet,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@tc96/primitives/sheet'
import { type ComponentProps, type ReactElement, useState } from 'react'
import {
  ConversationList,
  type ConversationListProps,
} from './conversation-list'

/** The conversations in a sheet with its trigger, for a space with no room for their panel. Choosing one closes it. */
export function ConversationListSheet({
  children,
  list,
  render,
}: Readonly<{
  /** Content of the trigger. */
  children?: ComponentProps<typeof SheetTrigger>['children']
  list: ConversationListProps
  render: ComponentProps<typeof SheetTrigger>['render']
}>): ReactElement {
  const [open, setOpen] = useState(false)
  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger render={render}>{children}</SheetTrigger>
      <SheetPopup
        closeProps={{ 'aria-label': list.labels.closeList }}
        side="left"
      >
        <SheetHeader>
          <SheetTitle>{list.labels.title}</SheetTitle>
        </SheetHeader>
        <SheetPanel>
          <ConversationList
            {...list}
            onConversationSelect={(id) => {
              setOpen(false)
              list.onConversationSelect(id)
            }}
          />
        </SheetPanel>
      </SheetPopup>
    </Sheet>
  )
}
