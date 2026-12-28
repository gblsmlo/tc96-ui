import { useState } from 'react'
import { Button } from '../../components/button'
import { Text } from '../../components/text'
import { Composer, type ComposerProps } from './composer'

export const attachButton = (
  <Button aria-label="Attach a file" size="icon" variant="ghost">
    <Text foreground="inherit" size="xl">
      +
    </Text>
  </Button>
)

/** Keeps the draft and clears it when it is sent, as the caller does. */
export const Draft = ({
  onSubmit,
  value: initial = '',
  ...props
}: Partial<ComposerProps>) => {
  const [value, setValue] = useState(initial)
  return (
    <Composer
      aria-label="Message"
      onSubmit={(text) => {
        setValue('')
        onSubmit?.(text)
      }}
      onValueChange={setValue}
      placeholder="Write a message"
      submitLabel="Send"
      value={value}
      {...props}
    />
  )
}
