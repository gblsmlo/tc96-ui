import { Button } from '@tc96/primitives/button'
import { Checkbox } from '@tc96/primitives/checkbox'
import {
  CheckboxGroup,
  type CheckboxGroupPrimitive,
} from '@tc96/primitives/checkbox-group'
import {
  Field,
  FieldDescription,
  FieldItem,
  FieldLabel,
} from '@tc96/primitives/field'
import { Form } from '@tc96/primitives/form'
import { Label } from '@tc96/primitives/label'
import { type FormEvent, useId, useState } from 'react'

type CheckboxGroupProps = CheckboxGroupPrimitive.Props

export const checkboxGroupArgs = { defaultValue: ['next'] }

const frameworks = [
  { label: 'Next.js', value: 'next' },
  { label: 'Vite', value: 'vite' },
  { label: 'Astro', value: 'astro' },
]

const frameworkValues = frameworks.map(({ value }) => value)

type ComposedCheckboxGroupProps = CheckboxGroupProps & {
  disabledItem?: boolean
  parent?: boolean
}

export const ComposedCheckboxGroup = ({
  disabledItem,
  parent,
  ...props
}: Readonly<ComposedCheckboxGroupProps>) => {
  const labelId = useId()
  const group = (
    <CheckboxGroup
      allValues={parent ? frameworkValues : undefined}
      aria-labelledby={labelId}
      key={props.defaultValue?.join()}
      {...props}
    >
      {parent ? (
        <Label id={labelId}>
          <Checkbox parent />
          Frameworks
        </Label>
      ) : null}
      {frameworks.map(({ label, value }) => (
        <Label className={parent ? 'ms-6' : undefined} key={value}>
          <Checkbox
            disabled={disabledItem && value === 'astro'}
            value={value}
          />
          {label}
        </Label>
      ))}
    </CheckboxGroup>
  )

  if (parent) return group

  return (
    <div className="flex flex-col gap-3">
      <div
        className="font-medium text-base/4.5 text-foreground sm:text-sm/4"
        id={labelId}
      >
        Frameworks
      </div>
      {group}
    </div>
  )
}

export const CheckboxGroupBeforeNeighbour = (
  props: ComposedCheckboxGroupProps,
) => (
  <div className="flex flex-col items-start gap-4">
    <ComposedCheckboxGroup {...props} />
    <Button variant="outline">Next step</Button>
  </div>
)

export const FieldCheckboxGroup = (props: CheckboxGroupProps) => (
  <Field name="frameworks">
    <FieldLabel>Frameworks</FieldLabel>
    <CheckboxGroup {...props}>
      {frameworks.map(({ label, value }) => (
        <FieldItem key={value}>
          <FieldLabel>
            <Checkbox value={value} />
            {label}
          </FieldLabel>
        </FieldItem>
      ))}
    </CheckboxGroup>
    <FieldDescription>
      Pick every framework your team ships with.
    </FieldDescription>
  </Field>
)

export type FormArgs = { onSubmit?: (value: string[]) => void }

export const CheckboxGroupInForm = ({
  onSubmit,
  ...props
}: Omit<CheckboxGroupProps, 'onSubmit'> & FormArgs) => (
  <Form
    className="flex flex-col items-start gap-4"
    onSubmit={(event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      onSubmit?.(
        new FormData(event.currentTarget).getAll('frameworks').map(String),
      )
    }}
  >
    <FieldCheckboxGroup {...props} />
    <Button type="submit">Save</Button>
  </Form>
)

const mainPermissions = ['view-dashboard', 'access-reports', 'manage-users']

const userPermissions = [
  { label: 'Create users', value: 'create-users' },
  { label: 'Edit users', value: 'edit-users' },
  { label: 'Delete users', value: 'delete-users' },
  { label: 'Assign roles', value: 'assign-roles' },
]

const userPermissionValues = userPermissions.map(({ value }) => value)

export const NestedPermissions = () => {
  const captionId = useId()
  const usersCaptionId = useId()
  const [mainValue, setMainValue] = useState<string[]>(['view-dashboard'])
  const [usersValue, setUsersValue] = useState<string[]>([])

  const changeMain = (value: string[]) => {
    if (value.includes('manage-users')) {
      setUsersValue(userPermissionValues)
    } else if (usersValue.length === userPermissionValues.length) {
      setUsersValue([])
    }
    setMainValue(value)
  }

  const changeUsers = (value: string[]) => {
    setMainValue((current) =>
      value.length === userPermissionValues.length
        ? [...new Set([...current, 'manage-users'])]
        : current.filter((item) => item !== 'manage-users'),
    )
    setUsersValue(value)
  }

  return (
    <CheckboxGroup
      allValues={mainPermissions}
      aria-labelledby={captionId}
      onValueChange={changeMain}
      value={mainValue}
    >
      <Label id={captionId}>
        <Checkbox parent />
        Editor permissions
      </Label>
      <Label className="ms-6">
        <Checkbox value="view-dashboard" />
        View dashboard
      </Label>
      <Label className="ms-6">
        <Checkbox value="access-reports" />
        Access reports
      </Label>
      <CheckboxGroup
        allValues={userPermissionValues}
        aria-labelledby={usersCaptionId}
        className="ms-6"
        onValueChange={changeUsers}
        value={usersValue}
      >
        <Label id={usersCaptionId}>
          <Checkbox parent />
          Manage users
        </Label>
        {userPermissions.map(({ label, value }) => (
          <Label className="ms-6" key={value}>
            <Checkbox value={value} />
            {label}
          </Label>
        ))}
      </CheckboxGroup>
    </CheckboxGroup>
  )
}
