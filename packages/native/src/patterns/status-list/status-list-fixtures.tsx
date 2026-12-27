import { Button } from '../../components/button'
import {
  RecordStatusItem,
  RecordStatusList,
  type RecordStatusListProps,
} from './status-list'

export const importArgs = { label: 'Songs to import' }

export const ImportList = (props: RecordStatusListProps) => (
  <RecordStatusList {...props}>
    <RecordStatusItem detail="42 lines" status="done" title="First song" />
    <RecordStatusItem
      detail="Reading the lyrics"
      status="running"
      title="Second song"
    />
    <RecordStatusItem
      action={
        <Button size="sm" variant="outline">
          Try again
        </Button>
      }
      detail="The link did not open"
      status="failed"
      title="Third song"
    />
    <RecordStatusItem
      detail="Already in the list"
      status="skipped"
      title="Fourth song"
    />
    <RecordStatusItem detail="Waiting" status="pending" title="Fifth song" />
  </RecordStatusList>
)
