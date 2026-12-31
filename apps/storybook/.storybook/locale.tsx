import type { Decorator } from '@storybook/react-vite'
import { ptBR } from '@tc96/locales/pt-BR'
import { LocaleProvider } from '@tc96/primitives/lib/locale'

export const withLocale: Decorator = (Story) => (
  <LocaleProvider locale={ptBR}>
    <Story />
  </LocaleProvider>
)
