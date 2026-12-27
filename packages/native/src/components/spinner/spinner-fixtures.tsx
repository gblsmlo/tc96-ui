import { spinnerSizeNames } from '@tc96/core/contracts/spinner'
import { View } from 'react-native'
import { Text } from '../text'
import { Spinner } from './spinner'

export const spinnerArgs = { 'aria-label': 'Loading tasks' } as const

export const SpinnerSizeRow = () => (
  <View className="flex-row items-center gap-4">
    {spinnerSizeNames.map((size) => (
      <Spinner aria-label={`Loading (${size})`} key={size} size={size} />
    ))}
  </View>
)

export const SpinnerBesideText = () => (
  <View className="flex-row items-center gap-2">
    <Spinner aria-hidden size="sm" />
    <Text size="sm">Loading tasks</Text>
  </View>
)
