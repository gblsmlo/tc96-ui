import type { RecordStatusContractName } from '@tc96/core/contracts/status-list'
import type * as React from 'react'
import { View } from 'react-native'
import { Spinner } from '../../components/spinner'

const ring = 'size-4 items-center justify-center rounded-full border-2'

const marks: Record<RecordStatusContractName, React.ReactElement> = {
  done: (
    <View className="-mt-1 h-3 w-1.5 rotate-45 border-success-foreground border-r-2 border-b-2" />
  ),
  failed: (
    <View className={`${ring} border-destructive-foreground`}>
      <View className="h-1.5 w-0.5 rounded-full bg-destructive-foreground" />
    </View>
  ),
  pending: <View className={`${ring} border-muted-foreground`} />,
  running: (
    <Spinner aria-hidden colorClassName="accent-muted-foreground" size="sm" />
  ),
  skipped: (
    <View className={`${ring} border-muted-foreground`}>
      <View className="h-0.5 w-1.5 rounded-full bg-muted-foreground" />
    </View>
  ),
}

/** The decorative sign of a status: the detail of the row says what it means. */
export const StatusMark = ({
  status,
}: {
  status: RecordStatusContractName
}) => (
  <View aria-hidden className="h-5 w-4 items-center justify-center">
    {marks[status]}
  </View>
)
