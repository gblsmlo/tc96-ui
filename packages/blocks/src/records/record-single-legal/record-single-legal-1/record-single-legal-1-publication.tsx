import { RecordGroup } from '@tc96/patterns/record-group/composition/record-group/record-group'
import { Button } from '@tc96/primitives/button'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Text } from '@tc96/primitives/text'
import type {
  RecordSingleLegal1Decision,
  RecordSingleLegal1Labels,
  RecordSingleLegal1Publication,
} from './types'

const decisions: readonly RecordSingleLegal1Decision[] = [
  'deadline',
  'hearing',
  'task',
  'history',
]

interface PublicationTextProps {
  labels: RecordSingleLegal1Labels
  onDecide?: (id: string, decision: RecordSingleLegal1Decision) => void
  pending: boolean
  publication?: RecordSingleLegal1Publication
  undecided: boolean
}

/** The whole text of a publication and, while nothing was decided about it, what it can become. */
export function PublicationText({
  labels,
  onDecide,
  pending,
  publication,
  undecided,
}: Readonly<PublicationTextProps>) {
  return (
    <>
      <RecordGroup
        collapsible={false}
        loading={pending}
        loadingLabel={labels.loading}
        title={labels.publicationText}
        variant="card"
      >
        <div className="flex flex-col gap-3 pb-1">
          {pending ? (
            <>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </>
          ) : (
            publication?.text.map((paragraph) => (
              <Text key={paragraph} leading="relaxed" render={<p />} size="sm">
                {paragraph}
              </Text>
            ))
          )}
        </div>
      </RecordGroup>
      {publication && !pending && undecided && onDecide ? (
        <RecordGroup collapsible={false} title={labels.decision} variant="card">
          <div className="flex flex-wrap gap-2 pb-1">
            {decisions.map((decision, index) => (
              <Button
                key={decision}
                onClick={() => onDecide(publication.id, decision)}
                size="sm"
                variant={index === 0 ? 'default' : 'outline'}
              >
                {labels.decisions[decision]}
              </Button>
            ))}
          </div>
        </RecordGroup>
      ) : null}
    </>
  )
}
