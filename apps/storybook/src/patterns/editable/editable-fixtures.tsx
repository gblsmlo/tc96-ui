import type { Decorator } from '@storybook/react-vite'
import {
  Editable,
  EditableArea,
  EditableCancel,
  EditableField,
  type EditableFieldProps,
  EditableInput,
  EditableLabel,
  EditablePreview,
  type EditableProps,
  EditableSubmit,
  EditableToolbar,
  EditableTrigger,
} from '@tc96/patterns'

export const editableToolbarOrientations = ['horizontal', 'vertical'] as const

export type EditableToolbarOrientation =
  (typeof editableToolbarOrientations)[number]

export interface EditableControls {
  autosize: boolean
  disabled: boolean
  editing: boolean
  field: boolean
  invalid: boolean
  label: string
  multiline: boolean
  orientation: EditableToolbarOrientation
  placeholder: string
  readOnly: boolean
  required: boolean
  toolbar: boolean
  trigger: boolean
  value: string
}

type RootProps = Omit<
  EditableProps,
  | keyof EditableControls
  | 'children'
  | 'defaultEditing'
  | 'defaultValue'
  | 'value'
>

export interface ComposedEditableProps
  extends Partial<EditableControls>,
    RootProps {
  fieldProps?: EditableFieldProps
}

export const editableArgs = {
  label: 'Title',
  placeholder: 'Add a title',
  value: 'Quarterly report',
} as const

export const EditableCanvas: Decorator = (Story) => (
  <div className="w-sm max-w-full">
    <Story />
  </div>
)

const hiddenLabelText = 'Title'

export const ComposedEditable = ({
  autosize,
  disabled,
  editing,
  field,
  fieldProps,
  invalid,
  label,
  multiline,
  orientation,
  placeholder,
  readOnly,
  required,
  toolbar,
  trigger,
  value,
  ...rootProps
}: Readonly<Partial<ComposedEditableProps>>) => (
  <Editable
    {...rootProps}
    autosize={autosize}
    defaultEditing={editing && !field}
    defaultValue={value ?? editableArgs.value}
    disabled={disabled}
    invalid={invalid}
    key={[value, editing, field].join()}
    placeholder={placeholder ?? editableArgs.placeholder}
    readOnly={readOnly}
    required={required}
  >
    <EditableLabel className={label ? undefined : 'sr-only'}>
      {label || hiddenLabelText}
    </EditableLabel>
    {field ? (
      <EditableField multiline={multiline} {...fieldProps} />
    ) : (
      <>
        <EditableArea>
          <EditablePreview />
          <EditableInput />
        </EditableArea>
        {trigger === false ? null : <EditableTrigger>Edit</EditableTrigger>}
        {toolbar === false ? null : (
          <EditableToolbar orientation={orientation}>
            <EditableSubmit>Save</EditableSubmit>
            <EditableCancel>Cancel</EditableCancel>
          </EditableToolbar>
        )}
      </>
    )}
  </Editable>
)
