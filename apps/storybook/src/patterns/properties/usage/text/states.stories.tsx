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
  title: 'Patterns/Properties/TextProperty/States',
})

/** No value yet; the fallback stands in for it. */
export const Empty = meta.story({ args: { icon: ShapesIcon, value: null } })
