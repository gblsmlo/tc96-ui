import type { BlockDragLabels } from './block-draggable'
import type { RichTextContentLabels, RichTextExtraBlock } from './extra-blocks'
import type { LinkButtonLabels } from './link-button'
import type { RichTextBlock, RichTextMark } from './plugins'
export { richTextEditor as defaultRichTextEditorTexts } from '@tc96/locales/en/patterns/rich-text-editor'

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
