export const editableToolbarOrientations = ['horizontal', 'vertical'] as const

export type EditableToolbarOrientation =
  (typeof editableToolbarOrientations)[number]

export interface EditableControls {
  autosize: boolean
  disabled: boolean
  editing: boolean
  field: boolean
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

export const editableControlArgs: EditableControls = {
  autosize: false,
  disabled: false,
  editing: false,
  field: false,
  label: 'Title',
  multiline: false,
  orientation: 'horizontal',
  placeholder: 'Add a title',
  readOnly: false,
  required: false,
  toolbar: true,
  trigger: true,
  value: 'Quarterly report',
}
