import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordDialogLeads1Texts = {
  headline: {
    title: {
      label: 'Título',
      placeholder: 'Título do lead',
    },
    description: {
      label: 'Descrição',
      placeholder: 'Adicionar descrição...',
    },
  },
  properties: {
    stage: {
      label: vocabulary.property.stage,
      options: {
        new: {
          label: 'Novo',
        },
        contacted: {
          label: 'Contatado',
        },
        qualified: {
          label: 'Qualificado',
        },
      },
    },
    source: {
      label: vocabulary.property.source,
      options: {
        referral: {
          label: 'Indicação',
        },
        website: {
          label: 'Site',
        },
        ads: {
          label: 'Anúncio',
        },
        event: {
          label: 'Evento',
        },
        outbound: {
          label: 'Prospecção ativa',
        },
      },
      placeholder: 'Adicionar origem',
    },
    ownerId: {
      label: vocabulary.property.owner,
      placeholder: 'Sem responsável',
    },
    nextAction: {
      label: 'Próxima ação',
      options: {
        call: {
          label: 'Ligar',
        },
        email: {
          label: 'Enviar e-mail',
        },
        meeting: {
          label: 'Agendar reunião',
        },
        proposal: {
          label: 'Enviar proposta',
        },
        'follow-up': {
          label: 'Fazer follow-up',
        },
      },
      placeholder: 'Adicionar próxima ação',
    },
  },
  texts: {
    titleAncestor: 'Leads',
    cancel: 'Cancelar',
    close: 'Fechar',
    createMore: 'Criar mais',
    saveFailed: 'Não foi possível salvar.',
    submit: 'Criar lead',
    submitting: 'Criando',
    title: 'Novo lead',
    titleRequired: 'Dê um título ao lead.',
  },
} satisfies TextTree
