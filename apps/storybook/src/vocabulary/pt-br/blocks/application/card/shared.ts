import type { CardLoadLabels } from '@tc96/blocks/application/card/shared/types'

export const cardLoadLabels: Pick<
  CardLoadLabels,
  'errorDescription' | 'retry'
> = {
  errorDescription: 'Verifique sua conexão e tente novamente.',
  retry: 'Tentar novamente',
}
