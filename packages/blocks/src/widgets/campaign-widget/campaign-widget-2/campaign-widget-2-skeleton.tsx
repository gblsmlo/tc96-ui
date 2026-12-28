import { RecordGroupMetrics } from '@tc96/patterns/record-group/composition/record-group-metrics/record-group-metrics'
import { Skeleton } from '@tc96/primitives/skeleton'

const cards = ['1', '2', '3', '4', '5', '6']

/** Placeholder shapes of `CampaignWidget2`, shown by its frame while `pending`. */
export function CampaignWidget2Skeleton() {
  return (
    <RecordGroupMetrics>
      {cards.map((card) => (
        <Skeleton className="h-20 w-full rounded-xl" key={card} />
      ))}
    </RecordGroupMetrics>
  )
}
