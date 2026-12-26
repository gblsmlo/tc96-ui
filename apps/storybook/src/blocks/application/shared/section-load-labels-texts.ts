import type { WidgetLoadLabels } from '@tc96/patterns'

export const sectionLoadLabels: Pick<
  WidgetLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Verifique sua conexão e tente novamente.',
  retry: 'Tentar novamente',
}
