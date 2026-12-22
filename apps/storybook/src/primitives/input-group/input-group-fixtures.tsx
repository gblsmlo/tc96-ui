import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Field, FieldDescription, FieldLabel } from '@tc96/primitives/field'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from '@tc96/primitives/input-group'
import { type ComponentProps, type ComponentType, useId } from 'react'

export const InputGroupCanvas = (Story: ComponentType) => (
  <div className="w-80 max-w-full">
    <Story />
  </div>
)

export const SearchIcon = () => <MagnifyingGlassIcon aria-hidden="true" />

type GroupProps = ComponentProps<typeof InputGroup>

type SearchGroupProps = GroupProps & {
  addonAlign?: ComponentProps<typeof InputGroupAddon>['align']
  disabled?: boolean
  icon?: boolean
  inputSize?: ComponentProps<typeof InputGroupInput>['size']
  textAfter?: string
  textBefore?: string
}

export const SearchGroup = ({
  addonAlign,
  disabled,
  icon = true,
  inputSize,
  textAfter,
  textBefore,
  ...props
}: SearchGroupProps) => (
  <InputGroup {...props}>
    <InputGroupInput
      aria-label="Search"
      disabled={disabled}
      placeholder="Search"
      size={inputSize}
      type="search"
    />
    {icon || textBefore ? (
      <InputGroupAddon align={addonAlign}>
        {icon ? <SearchIcon /> : null}
        {textBefore ? <InputGroupText>{textBefore}</InputGroupText> : null}
      </InputGroupAddon>
    ) : null}
    {textAfter ? (
      <InputGroupAddon align="inline-end">
        <InputGroupText>{textAfter}</InputGroupText>
      </InputGroupAddon>
    ) : null}
  </InputGroup>
)

export const InvalidSearchGroup = (props: GroupProps) => {
  const errorId = useId()
  return (
    <div className="flex flex-col gap-2">
      <InputGroup {...props}>
        <InputGroupInput
          aria-describedby={errorId}
          aria-invalid
          aria-label="Search"
          defaultValue="??"
          type="search"
        />
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
      <p className="text-destructive-foreground text-sm" id={errorId}>
        Type at least one letter.
      </p>
    </div>
  )
}

export type SearchButtonArgs = { onSearch?: () => void }

export const SearchGroupWithButton = ({
  onSearch,
  ...props
}: GroupProps & SearchButtonArgs) => (
  <InputGroup {...props}>
    <InputGroupInput aria-label="Query" placeholder="Search" type="search" />
    <InputGroupAddon align="inline-end">
      <Button onClick={onSearch} size="sm" variant="secondary">
        Search
      </Button>
    </InputGroupAddon>
  </InputGroup>
)

export const TextareaGroup = (props: GroupProps) => (
  <InputGroup {...props}>
    <InputGroupTextarea aria-label="Comment" placeholder="Add a comment" />
    <InputGroupAddon align="block-end">
      <InputGroupText>Markdown</InputGroupText>
      <Button className="ml-auto" size="sm" variant="secondary">
        Send
      </Button>
    </InputGroupAddon>
  </InputGroup>
)

export const WebsiteField = (props: GroupProps) => (
  <Field>
    <FieldLabel>Website</FieldLabel>
    <InputGroup {...props}>
      <InputGroupInput className="*:[input]:ps-0!" type="text" />
      <InputGroupAddon>
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
    <FieldDescription>Shown on your public profile.</FieldDescription>
  </Field>
)

export const DisabledSearchBeforeNeighbour = (props: GroupProps) => (
  <div className="flex flex-col items-start gap-3">
    <SearchGroup {...props} disabled />
    <Button variant="outline">Next</Button>
  </div>
)

export const StackedSearchGroups = (props: GroupProps) => (
  <div className="flex flex-col gap-3">
    <InputGroup {...props}>
      <InputGroupInput aria-label="Above" type="search" />
      <InputGroupAddon align="block-start">
        <InputGroupText>Text above</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
    <InputGroup {...props}>
      <InputGroupInput aria-label="Below" type="search" />
      <InputGroupAddon align="block-end">
        <InputGroupText>Text below</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  </div>
)
