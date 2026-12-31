import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordDialogContacts1Texts = {
  headline: {
    title: {
      label: 'Nome',
      placeholder: 'Nome do contato',
    },
    description: {
      label: 'Descrição',
      placeholder: 'Adicionar descrição...',
    },
  },
  properties: {
    phones: {
      label: vocabulary.property.phone,
      placeholder: vocabulary.property.phone,
    },
    emails: {
      label: vocabulary.property.email,
      placeholder: vocabulary.property.email,
    },
    documentType: {
      label: 'Tipo de documento',
      options: {
        cpf: {
          label: 'CPF',
        },
        cnpj: {
          label: 'CNPJ',
        },
      },
      placeholder: 'Tipo de documento',
    },
    document: {
      label: 'Documento',
      placeholder: 'Documento',
    },
    stage: {
      label: vocabulary.property.stage,
      options: {
        none: {
          label: 'Sem etapa',
        },
        qualified: {
          label: 'Qualificado',
        },
        customer: {
          label: 'Cliente',
        },
        inactive: {
          label: vocabulary.state.inactive,
        },
      },
    },
    tags: {
      label: vocabulary.property.tags,
      options: {
        'decision-maker': {
          label: 'Decisor',
        },
        referral: {
          label: 'Indicação',
        },
        event: {
          label: 'Evento',
        },
        newsletter: {
          label: 'Newsletter',
        },
        vip: {
          label: 'VIP',
        },
      },
      placeholder: 'Adicionar uma tag',
    },
    company: {
      label: vocabulary.property.company,
      placeholder: vocabulary.property.company,
    },
    role: {
      label: 'Cargo',
      placeholder: 'Cargo',
    },
  },
  texts: {
    titleAncestor: 'Contatos',
    cancel: 'Cancelar',
    close: 'Fechar',
    createMore: 'Criar mais',
    moreProperties: 'Mais propriedades',
    saveFailed: 'Não foi possível salvar.',
    submit: 'Criar contato',
    submitting: 'Criando',
    title: 'Novo contato',
    titleRequired: 'Dê um nome ao contato.',
  },
} satisfies TextTree
