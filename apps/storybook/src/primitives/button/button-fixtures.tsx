import { ArrowRightIcon, PlusIcon } from '@phosphor-icons/react'
import { Button, type ButtonProps } from '@tc96/primitives/button'
import { Input } from '@tc96/primitives/input'
import { useState } from 'react'

export const buttonArgs = { children: 'Save' }

export const buttonVariantNames = [
  'default',
  'secondary',
  'outline',
  'destructive',
  'destructive-outline',
  'ghost',
  'link',
] as const satisfies ReadonlyArray<NonNullable<ButtonProps['variant']>>

export const buttonTextSizes = [
  'sm',
  'default',
  'lg',
  'xl',
] as const satisfies ReadonlyArray<NonNullable<ButtonProps['size']>>

export const buttonIconSizes = [
  'icon-sm',
  'icon',
  'icon-lg',
  'icon-xl',
] as const satisfies ReadonlyArray<NonNullable<ButtonProps['size']>>

export const AddIcon = () => <PlusIcon />

export const LabelWithIconBefore = () => (
  <>
    <PlusIcon />
    Add member
  </>
)

export const LabelWithIconAfter = () => (
  <>
    Continue
    <ArrowRightIcon />
  </>
)

export const ButtonVariantRow = (props: ButtonProps) => (
  <div className="flex flex-wrap items-center gap-3">
    {buttonVariantNames.map((variant) => (
      <Button {...props} key={variant} variant={variant}>
        {variant}
      </Button>
    ))}
  </div>
)

export const ButtonSizeRow = (props: ButtonProps) => (
  <div className="flex flex-wrap items-center gap-3">
    {buttonTextSizes.map((size) => (
      <Button {...props} key={size} size={size}>
        {size}
      </Button>
    ))}
    {buttonIconSizes.map((size) => (
      <Button {...props} aria-label={`Add (${size})`} key={size} size={size}>
        <PlusIcon />
      </Button>
    ))}
  </div>
)

export const LinkBesideDefaultButton = (props: ButtonProps) => (
  <div className="flex items-center gap-3">
    <Button {...props}>{buttonArgs.children}</Button>
    <Button {...props} aria-label="Save as a link" variant="link">
      {buttonArgs.children}
    </Button>
  </div>
)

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
