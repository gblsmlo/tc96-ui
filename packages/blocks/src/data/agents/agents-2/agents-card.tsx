'use client'

import { ChatCircleIcon, PushPinIcon } from '@phosphor-icons/react'
import type { CollectionRecordProps } from '@tc96/patterns/collection/parts'
import { Button } from '@tc96/primitives/button'
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
import { Toggle } from '@tc96/primitives/toggle'
import { AgentAvatar } from '../shared/agents-cells'
import type { agents2Definition } from './agents-2-definition'
import {
  MyAgentLastConversationCell,
  MyAgentModelCell,
  MyAgentStatusCell,
} from './agents-cells'

/** An agent as a gallery card: who made it, what it does, its model and last conversation, with the pin and the button that starts a conversation. The name opens the agent only when the record sets `openable`. */
export function MyAgentCard({
  labels,
  locale,
  record,
  report,
  rowMenu,
  texts,
  timeZone,
}: CollectionRecordProps<typeof agents2Definition>) {
  return (
    <Card
      className="h-full min-h-52"
      density="compact"
      render={<article aria-label={record.name} />}
    >
      <CardHeader>
        <div className="flex min-w-0 items-center gap-3">
          <AgentAvatar agent={record} size="lg" />
          <div className="grid min-w-0 gap-1">
            <CardTitle
              className="flex min-w-0 text-sm leading-5"
              render={(heading) => <h3 {...heading} />}
            >
              {record.openable ? (
                <button
                  aria-label={texts.openRecord.replace('{label}', record.name)}
                  className="min-w-0 truncate rounded-sm text-start outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => report({ id: record.id, type: 'open' })}
                  type="button"
                >
                  {record.name}
                </button>
              ) : (
                <span className="min-w-0 truncate">{record.name}</span>
              )}
            </CardTitle>
            <CardDescription className="truncate">
              {record.sharedBy
                ? texts.sharedBy.replace('{name}', record.sharedBy.label)
                : texts.createdByMe}
            </CardDescription>
          </div>
        </div>
        <CardAction className="items-center gap-1">
          <Toggle
            aria-label={texts.pinRecord.replace('{label}', record.name)}
            onPressedChange={(pinned) =>
              report({
                event: 'pin',
                payload: { id: record.id, pinned },
                type: 'event',
              })
            }
            pressed={record.pinned}
            size="sm"
          >
            <PushPinIcon
              aria-hidden="true"
              weight={record.pinned ? 'fill' : 'regular'}
            />
          </Toggle>
          {rowMenu}
        </CardAction>
      </CardHeader>
      <CardPanel className="grid content-start gap-3 text-sm">
        <p className="line-clamp-2">{record.description}</p>
        <p className="flex min-w-0 items-center gap-1 text-muted-foreground">
          <MyAgentModelCell record={record} />
          <span aria-hidden="true">·</span>
          <MyAgentLastConversationCell
            locale={locale}
            record={record}
            texts={texts}
            timeZone={timeZone}
          />
        </p>
      </CardPanel>
      <CardFooter className="flex-wrap justify-between gap-3">
        <MyAgentStatusCell labels={labels} record={record} />
        <Button
          aria-label={texts.startConversationWith.replace(
            '{label}',
            record.name,
          )}
          onClick={() =>
            report({
              event: 'startConversation',
              payload: record.id,
              type: 'event',
            })
          }
          size="sm"
          variant="outline"
        >
          <ChatCircleIcon aria-hidden="true" />
          {texts.startConversation}
        </Button>
      </CardFooter>
    </Card>
  )
}
