import type { WidgetLoadLabels } from '@tc96/patterns'

export const widgetLoadLabels: Pick<
  WidgetLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Verifique sua conexão e tente novamente.',
  retry: 'Tentar novamente',
}
