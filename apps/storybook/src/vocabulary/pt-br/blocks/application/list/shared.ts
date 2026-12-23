import type { ListLoadLabels } from '@tc96/blocks/application/list/shared/types'

export const listLoadLabels: Pick<
  ListLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Verifique sua conexão e tente novamente.',
  retry: 'Tentar novamente',
}
