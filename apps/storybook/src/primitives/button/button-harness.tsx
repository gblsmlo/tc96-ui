import { Button, type ButtonProps } from '@tc96/primitives/button'
import { Input } from '@tc96/primitives/input'
import { useState } from 'react'

export const ButtonBeforeNeighbour = (props: ButtonProps) => (
  <div className="flex items-center gap-3">
    <Button {...props} />
    <Button variant="outline">Next</Button>
  </div>
)

export const ButtonThatLoadsOnClick = ({ onClick, ...props }: ButtonProps) => {
  const [loading, setLoading] = useState(false)
  return (
    <div className="flex items-center gap-3">
      <Button
        {...props}
        loading={loading}
        onClick={(event) => {
          onClick?.(event)
          setLoading(true)
        }}
      />
      <Button onClick={() => setLoading(false)} variant="outline">
        Finish
      </Button>
    </div>
  )
}

export const FormWithSubmitButton = (props: ButtonProps) => {
  const [sent, setSent] = useState(0)
  return (
    <form
      className="flex items-center gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setSent((current) => current + 1)
      }}
    >
      <Input aria-label="Project name" defaultValue="Website" />
      <Button {...props} type="submit" />
      <output className="whitespace-nowrap text-sm">Sent {sent} times</output>
    </form>
  )
}
