import {
  textLeadingNames,
  textSizeNames,
  textWeightNames,
} from '@tc96/core/contracts/text'
import { View } from 'react-native'
import { Text, type TextProps } from './text'

export const textArgs = { children: 'Quarterly revenue report' }

export const paragraph =
  'Revenue grew in every region this quarter, led by new subscriptions and by renewals that closed ahead of plan.'

export const TextSizeColumn = (props: TextProps) => (
  <View className="gap-3">
    {textSizeNames.map((size) => (
      <Text {...props} key={size} size={size} />
    ))}
  </View>
)

export const TextWeightColumn = (props: TextProps) => (
  <View className="gap-3">
    {textWeightNames.map((weight) => (
      <Text {...props} key={weight} weight={weight}>
        {weight}
      </Text>
    ))}
  </View>
)

export const TextLeadingColumn = (props: TextProps) => (
  <View className="gap-6">
    {textLeadingNames.map((leading) => (
      <Text {...props} key={leading} leading={leading}>
        {`${leading}: ${paragraph}`}
      </Text>
    ))}
  </View>
)

export const HeadingHierarchy = () => (
  <View className="gap-4">
    <Text
      family="heading"
      role="heading"
      size="3xl"
      tracking="tight"
      weight="bold"
    >
      Annual report
    </Text>
    <Text family="heading" role="heading" size="2xl" weight="semibold">
      Revenue
    </Text>
    <Text role="heading" size="lg" weight="semibold">
      Subscriptions
    </Text>
    <Text>Renewals closed ahead of plan.</Text>
    <Text foreground="muted" size="sm">
      Figures are not audited.
    </Text>
  </View>
)
