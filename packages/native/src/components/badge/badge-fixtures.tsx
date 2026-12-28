import { badgeVariantNames } from '@tc96/core/contracts/badge'
import { View } from 'react-native'
import { Badge } from './badge'

export const badgeArgs = { children: 'Active' }

export const BadgeVariantRow = () => (
  <View className="flex-row flex-wrap gap-2">
    {badgeVariantNames.map((variant) => (
      <Badge key={variant} variant={variant}>
        {variant}
      </Badge>
    ))}
  </View>
)
