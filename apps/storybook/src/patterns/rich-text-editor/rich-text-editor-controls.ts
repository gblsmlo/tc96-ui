import { defaultMaxListDepth } from '@tc96/ui/patterns'

export const richTextLabelPresets = ['default', 'english'] as const

export type RichTextLabelPreset = (typeof richTextLabelPresets)[number]

export interface RichTextEditorControls {
  content: boolean
  draggableBlocks: boolean
  imagePicker: boolean
  labels: RichTextLabelPreset
  maxListDepth: number
  mentions: boolean
  placeholder: string
  title: boolean
  titleCounter: boolean
}

export const richTextEditorControlArgs: RichTextEditorControls = {
  content: false,
  draggableBlocks: false,
  imagePicker: false,
  labels: 'default',
  maxListDepth: defaultMaxListDepth,
  mentions: false,
  placeholder: 'Escreva sua nota, ou digite / para escolher um bloco',
  title: true,
  titleCounter: false,
}
