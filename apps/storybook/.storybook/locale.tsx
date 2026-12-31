import type { Decorator } from '@storybook/react-vite'
import { en } from '@tc96/locales/en'
import { ptBR } from '@tc96/locales/pt-BR'
import { LocaleProvider } from '@tc96/primitives/lib/locale'

/** The stories of the primitives are written in English, the ones of the patterns and the blocks in Portuguese. */
export const withLocale: Decorator = (Story, { title }) => (
  <LocaleProvider locale={title.startsWith('Primitives/') ? en : ptBR}>
    <Story />
  </LocaleProvider>
)
