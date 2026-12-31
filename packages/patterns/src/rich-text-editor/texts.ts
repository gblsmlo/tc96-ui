import type { BlockDragLabels } from './block-draggable'
import type { RichTextContentLabels, RichTextExtraBlock } from './extra-blocks'
import type { LinkButtonLabels } from './link-button'
import type { RichTextBlock, RichTextMark } from './plugins'

export interface RichTextEditorTexts {
  blockDrag: BlockDragLabels
  blockType: string
  blocks: Record<RichTextBlock, string>
  content: RichTextContentLabels
  extraBlocks: Record<RichTextExtraBlock, string>
  link: LinkButtonLabels
  marks: Record<RichTextMark, string>
  noBlocks: string
  noPeople: string
  paragraph: string
  people: string
  slashMenu: string
  title: string
  toolbar: string
}

export const defaultRichTextEditorTexts: RichTextEditorTexts = {
  blockDrag: { handle: 'Move block', selection: 'Selected blocks' },
  blockType: 'Block type',
  blocks: {
    blockquote: 'Quote',
    h2: 'Section heading',
    h3: 'Subheading',
    ol: 'Numbered list',
    ul: 'Bulleted list',
  },
  content: { resizeColumn: 'Resize column', todo: 'Completed' },
  extraBlocks: {
    callout: 'Callout',
    code: 'Code block',
    date: "Today's date",
    hr: 'Divider',
    image: 'Image',
    table: 'Table',
    todo: 'To-do list',
  },
  link: {
    apply: 'Apply',
    button: 'Link',
    remove: 'Remove',
    url: 'Link address',
  },
  marks: {
    bold: 'Bold',
    code: 'Code',
    highlight: 'Highlight',
    italic: 'Italic',
    strikethrough: 'Strikethrough',
    underline: 'Underline',
  },
  noBlocks: 'No blocks with that name',
  noPeople: 'Nobody with that name',
  paragraph: 'Text',
  people: 'People',
  slashMenu: 'Blocks',
  title: 'Title',
  toolbar: 'Formatting',
}
