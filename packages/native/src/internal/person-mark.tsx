import { getInitials } from '@tc96/core/helpers/initials'
import { cn } from '@tc96/utils'
import type * as React from 'react'
import { Image, View } from 'react-native'
import { Text } from '../components/text/text'

export interface Person {
  imageUrl?: string
  label: string
}

/** The photo of a person, or the initials without one. It is decorative: the text beside it says the name. */
export function PersonMark({
  person: { imageUrl, label },
  size = 'default',
}: {
  person: Person
  size?: 'default' | 'sm'
}): React.ReactElement {
  return (
    <View
      aria-hidden
      className={cn(
        'shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted',
        size === 'sm' ? 'size-6' : 'size-8',
      )}
    >
      {imageUrl ? (
        <Image className="size-full" source={{ uri: imageUrl }} />
      ) : (
        <Text
          allowFontScaling={false}
          className={size === 'sm' ? 'text-[10px]' : undefined}
          size="xs"
          weight="medium"
        >
          {getInitials(label)}
        </Text>
      )}
    </View>
  )
}
