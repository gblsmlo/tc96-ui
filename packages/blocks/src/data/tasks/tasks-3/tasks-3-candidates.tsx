import { resolveInitials } from '@tc96/core/helpers/initials'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { cn } from '@tc96/utils'
import type { DataPerson } from '../../shared/properties/types'
import type { TaskProposal, UnassignedTask } from './types'

interface TaskCandidatesTexts {
  load: string
  noCandidates: string
  propose: string
  proposed: string
  withdraw: string
}

function CandidateAvatar({ person }: Readonly<{ person: DataPerson }>) {
  return (
    <Avatar aria-hidden="true" size="sm">
      {person.imageUrl ? <AvatarImage alt="" src={person.imageUrl} /> : null}
      <AvatarFallback>{resolveInitials(person)}</AvatarFallback>
    </Avatar>
  )
}

/** The people suggested for a task, each a button that proposes it with the reason and the load in view; after that, who it waits for. */
export function TaskCandidates({
  locale,
  record,
  report,
  texts,
}: Readonly<{
  /** BCP 47 locale of the percentages. */
  locale: string
  record: UnassignedTask
  /** Called with the proposal, or with the one to take back. */
  report: (
    action:
      | { event: 'propose'; payload: TaskProposal; type: 'event' }
      | { event: 'withdraw'; payload: TaskProposal; type: 'event' },
  ) => void
  /** The definition texts the cell reads. */
  texts: TaskCandidatesTexts
}>) {
  const proposed = record.candidates.find(
    ({ person }) => person.id === record.proposedTo,
  )
  if (proposed)
    return (
      <div className="flex items-center gap-2" data-slot="task-proposed">
        <CandidateAvatar person={proposed.person} />
        <span className="truncate">
          {texts.proposed.replace('{name}', proposed.person.label)}
        </span>
        <Button
          onClick={() =>
            report({
              event: 'withdraw',
              payload: { personId: proposed.person.id, taskId: record.id },
              type: 'event',
            })
          }
          size="sm"
          type="button"
          variant="ghost"
        >
          {texts.withdraw}
        </Button>
      </div>
    )
  if (record.candidates.length === 0)
    return <span className="text-muted-foreground">{texts.noCandidates}</span>

  return (
    <div className="flex gap-2" data-slot="task-candidates">
      {record.candidates.map(({ load, person, reason }) => {
        const busy = texts.load.replace(
          '{percent}',
          new Intl.NumberFormat(locale, { style: 'percent' }).format(load),
        )
        return (
          <Button
            aria-label={texts.propose
              .replace('{task}', record.title)
              .replace('{name}', person.label)
              .replace('{reason}', reason)
              .replace('{load}', busy)}
            className="h-auto min-w-0 max-w-56 justify-start gap-2 py-1.5 text-start sm:h-auto"
            key={person.id}
            onClick={() =>
              report({
                event: 'propose',
                payload: { personId: person.id, taskId: record.id },
                type: 'event',
              })
            }
            type="button"
            variant="outline"
          >
            <CandidateAvatar person={person} />
            <span className="grid min-w-0 font-normal text-xs">
              <span className="flex gap-1.5">
                <span className="truncate font-medium leading-5">
                  {person.label}
                </span>
                <span
                  className={cn(
                    'shrink-0 tabular-nums',
                    load > 1
                      ? 'text-destructive-foreground'
                      : 'text-muted-foreground',
                  )}
                >
                  {busy}
                </span>
              </span>
              <span className="truncate text-muted-foreground">{reason}</span>
            </span>
          </Button>
        )
      })}
    </div>
  )
}
