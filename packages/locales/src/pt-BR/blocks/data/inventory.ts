import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const inventory1Texts = {
  labels: {
    columns: {
      product: 'Produto',
      category: vocabulary.property.category,
      price: 'Preço',
      stock: 'Estoque',
      status: vocabulary.property.status,
      visible: 'Visível',
    },
    filters: {
      status: vocabulary.property.status,
    },
    options: {
      status: {
        active: vocabulary.state.active,
        draft: vocabulary.state.draft,
        archived: 'Arquivado',
      },
    },
    anyValue: {
      status: 'Todos',
    },
    actions: {
      edit: 'Editar detalhes',
      duplicate: 'Duplicar',
      archive: 'Arquivar',
    },
  },
  texts: {
    allSaved: 'Todas as alterações salvas',
    changed: 'Alterado',
    create: 'Adicionar produto',
    discard: 'Descartar',
    empty: 'Nenhum produto para exibir.',
    emptyFiltered: 'Nenhum produto com esses filtros.',
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível carregar os produtos',
    loading: 'Carregando produtos',
    lowStock: 'Estoque baixo',
    pagination: 'Paginação da tabela',
    priceInvalid: 'Informe um preço válido.',
    priceNegative: 'O preço não pode ser negativo.',
    retry: 'Tentar novamente',
    save: 'Salvar alterações',
    search: 'Buscar produtos',
    stockNegative: 'O estoque não pode ser negativo.',
    stockNotInteger: 'Use um número inteiro.',
    title: 'Inventário de produtos',
    toolbar: 'Controles do inventário',
    unsavedChanges: {
      one: '{count} alteração não salva',
      other: '{count} alterações não salvas',
    },
    visibleFor: 'Mostrar {label} na loja',
  },
} satisfies TextTree
