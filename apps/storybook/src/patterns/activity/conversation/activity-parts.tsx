import { ArrowUpIcon, AtIcon } from '@phosphor-icons/react'
import {
  ActivityFeed,
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  type ComposerLayout,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
  type ComposerValue,
  getComposerText,
  SingleShell,
  StateSurface,
  useComposerContext,
} from '@tc96/patterns'
import { getInitials } from '@tc96/core/helpers/initials'
import { Avatar, AvatarFallback } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { Text } from '@tc96/primitives/text'
import { toastManager } from '@tc96/primitives/toast'
import { type ReactNode, type Ref, useState } from 'react'
import {
  singleShellArgs,
  TaskBody,
  TaskChecklistGroup,
} from '../../page/single-shell/single-shell-fixtures.tsx'
import { activityArgs } from '../activity-fixtures.tsx'
import { type ActivityCommand, me } from './activity-api.ts'
import type { ReadyActivity, RecordActivity } from './use-record-activity.ts'

export const feedProps = {
  locale: 'pt-BR',
  now: activityArgs.now,
  schema: activityArgs.schema,
  timeZone: activityArgs.timeZone,
} as const

const { people } = activityArgs

const mentions = [
  {
    character: '@',
    items: people
      .filter(({ id }) => id !== me.id)
      .map((person) => ({ ...person, kind: 'person' })),
  },
]

const mentionPattern = new RegExp(
  `(${people.map(({ label }) => `@${label}`).join('|')})`,
)

export function PersonAvatar({ name }: Readonly<{ name: string }>) {
  return (
    <Avatar aria-hidden="true">
      <AvatarFallback>{getInitials(name)}</AvatarFallback>
    </Avatar>
  )
}

export function CommentText({ body }: Readonly<{ body: string }>) {
  let start = 0
  return (
    <p>
      {body.split(mentionPattern).map((part) => {
        const key = start
        start += part.length
        return mentionPattern.test(part) ? (
          <span className="font-medium text-info-foreground" key={key}>
            {part}
          </span>
        ) : (
          part
        )
      })}
    </p>
  )
}

/** Sends a command that has no field of its own to show the failure beside. */
export async function sendOrWarn(
  send: ReadyActivity['send'],
  command: ActivityCommand,
) {
  const sent = await send(command)
  if (!sent)
    toastManager.add({
      description: 'Nada foi alterado. Tente novamente.',
      title: 'Não foi possível salvar',
      type: 'error',
    })
  return sent
}

function MentionButton() {
  const { insertTrigger } = useComposerContext()
  return (
    <Button
      aria-label="Mencionar pessoa"
      onClick={() => insertTrigger('@')}
      size="icon-sm"
      variant="ghost"
    >
      <AtIcon aria-hidden="true" />
    </Button>
  )
}

export interface CommentComposerProps {
  readonly inputRef?: Ref<HTMLDivElement>
  readonly label?: string
  readonly layout?: ComposerLayout
  readonly onSend: (body: string) => Promise<boolean>
  readonly placeholder: string
}

/** The field of a comment. It empties at once, and gets the text back when the send fails. */
export function CommentComposer({
  inputRef,
  label = 'Comentário',
  layout,
  onSend,
  placeholder,
}: CommentComposerProps) {
  const [draft, setDraft] = useState<ComposerValue>([])
  const [failed, setFailed] = useState(false)

  const submit = async (value: ComposerValue) => {
    setDraft([])
    setFailed(false)
    const sent = await onSend(getComposerText(value).trim())
    if (sent) return
    setDraft((current) => (current.length === 0 ? value : current))
    setFailed(true)
  }

  return (
    <div className="flex flex-col gap-2">
      <Composer
        layout={layout}
        onSubmit={(value) => void submit(value)}
        onValueChange={setDraft}
        triggers={mentions}
        value={draft}
      >
        <ComposerInput
          aria-label={label}
          placeholder={placeholder}
          ref={inputRef}
        />
        <ComposerPopup>
          <ComposerList>
            {(item) => (
              <ComposerItem key={item.id} value={item}>
                {item.label}
              </ComposerItem>
            )}
          </ComposerList>
        </ComposerPopup>
        <ComposerActions>
          <ComposerActionGroup>
            <MentionButton />
          </ComposerActionGroup>
          <ComposerActionGroup align="end">
            <ComposerSubmit
              render={
                <Button aria-label="Comentar" size="icon-sm">
                  <ArrowUpIcon aria-hidden="true" />
                </Button>
              }
            />
          </ComposerActionGroup>
        </ComposerActions>
      </Composer>
      {failed ? (
        <Text foreground="destructive" render={<p role="alert" />} size="sm">
          Não foi possível enviar. O texto continua aqui: tente novamente.
        </Text>
      ) : null}
    </div>
  )
}

/** The feed while it loads or after it fails, then the activity. */
export function ActivityGate({
  children,
  record,
}: Readonly<{
  children: (ready: ReadyActivity) => ReactNode
  record: RecordActivity
}>) {
  const { activity, isError, pendingIds, refetch, send } = record
  if (activity) return children({ activity, pendingIds, send })
  if (isError)
    return (
      <StateSurface
        actions={
          <Button onClick={() => void refetch()} size="sm" variant="outline">
            Tentar novamente
          </Button>
        }
        description="Tente novamente em instantes."
        kind="error"
        title="Não foi possível carregar a atividade"
      />
    )
  return <ActivityFeed {...feedProps} entries={[]} loading />
}

/** The page of a task with the activity in its footer. */
export function TaskPage({ footer }: Readonly<{ footer: ReactNode }>) {
  return (
    <SingleShell
      footer={
        <div className="flex max-w-2xl flex-col gap-6 border-t pt-4">
          {footer}
        </div>
      }
      header={singleShellArgs.header}
      sidebar={singleShellArgs.sidebar}
    >
      <TaskBody />
      <div className="pt-4">
        <TaskChecklistGroup />
      </div>
    </SingleShell>
  )
}
