import type { PatternTexts } from '@tc96/patterns/locale/types'

export const richTextEditor: PatternTexts['richTextEditor'] = {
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
