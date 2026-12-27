import { Badge } from '../../components/badge'
import { Button } from '../../components/button'
import {
  RecordGroup,
  type RecordGroupProps,
  RecordGroupRow,
  type RecordGroupRowProps,
} from './record-group'

export interface TaskGroupProps extends RecordGroupProps {
  align?: RecordGroupRowProps['align']
}

export const TaskGroup = ({ align, children, ...props }: TaskGroupProps) => (
  <RecordGroup title="Properties" {...props}>
    {children === undefined ? (
      <>
        <RecordGroupRow align={align} label="Owner">
          Ana Souza
        </RecordGroupRow>
        <RecordGroupRow align={align} label="Status">
          <Badge variant="success">Done</Badge>
        </RecordGroupRow>
        <RecordGroupRow align={align} label="Notes">
          Repeat the first verse until the words come without reading.
        </RecordGroupRow>
      </>
    ) : (
      children
    )}
  </RecordGroup>
)

export const addAction = (
  <Button size="sm" variant="ghost">
    Add
  </Button>
)
