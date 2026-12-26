import type { WidgetLoadLabels } from '@tc96/patterns/widgets/shared/widget'

export const defaultSectionLoadLabels: Pick<
  WidgetLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Check your connection and try again.',
  retry: 'Try again',
}
