import type { RecordStatusContractName } from '@tc96/core/contracts/status-list'
import type * as React from 'react'
import { View } from 'react-native'
import { Spinner } from '../../components/spinner'

const ring = 'size-3.5 items-center justify-center rounded-full border-[1.5px]'

const marks: Record<RecordStatusContractName, React.ReactElement> = {
  done: (
    <View className={`${ring} border-success-foreground`}>
      <View className="-mt-0.5 h-1.5 w-1 rotate-45 border-success-foreground border-r-[1.5px] border-b-[1.5px]" />
    </View>
  ),
  failed: (
    <View className={`${ring} border-destructive-foreground`}>
      <View className="h-1.5 border-destructive-foreground border-l-[1.5px]" />
    </View>
  ),
  pending: <View className={`${ring} border-muted-foreground`} />,
  running: (
    <Spinner aria-hidden colorClassName="accent-muted-foreground" size="sm" />
  ),
  skipped: (
    <View className={`${ring} border-muted-foreground`}>
      <View className="w-1.5 border-muted-foreground border-t-[1.5px]" />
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
