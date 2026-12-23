import type { RecordPreview1 } from '@tc96/blocks/application/record-preview/record-preview-1'
import type { ComponentProps } from 'react'

export const recordPreviewLabels: ComponentProps<
  typeof RecordPreview1
>['labels'] = {
  close: 'Fechar',
  errorTitle: 'Não foi possível carregar o registro',
  expand: 'Ampliar',
  fallbackTitle: 'Registro',
  loading: 'Carregando registro',
  more: 'Mais ações',
  notFoundTitle: 'Registro não encontrado',
  retry: 'Tentar novamente',
  tabs: 'Seções',
}
