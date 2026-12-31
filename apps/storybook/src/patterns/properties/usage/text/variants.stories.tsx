import { ShapesIcon } from '@phosphor-icons/react'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import { TextProperty } from '@tc96/patterns'
import { vocabulary as ptBRVocabularyLabels } from '@tc96/locales/pt-BR/vocabulary'
import preview from '../../../../../.storybook/preview'
import { TextCanvas, textControls } from './text-fixtures'

const meta = preview.meta({
  args: {
    ariaLabel: ptBRVocabularyLabels.property.type,
    labels: ptBRPropertyLabels.text,
    value: 'Solicitação de documento',
  },
  component: TextProperty,
  decorators: [TextCanvas],
  parameters: { controls: textControls },
  tags: ['!autodocs'],
  title: 'Patterns/Properties/TextProperty/Variants',
})

/** The value with no fill, for a table cell or a list of details. */
export const Plain = meta.story({
  args: { icon: ShapesIcon, variant: 'plain' },
})

/** A copy button that shows on hover and turns into a check after a copy. */
export const Copyable = meta.story({
  args: {
    ariaLabel: 'E-mail',
    copyable: true,
    value: 'mariana@exemplo.com',
    variant: 'plain',
  },
})
