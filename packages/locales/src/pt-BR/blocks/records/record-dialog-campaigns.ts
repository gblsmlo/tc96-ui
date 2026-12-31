import type { TextTree } from '@tc96/core/texts'
import { campaignPeriodRecordDialogLabels } from './shared/record-dialog'
import { vocabulary } from '../../vocabulary'

export const recordDialogCampaigns1Texts = {
  headline: {
    title: {
      label: 'Nome',
      placeholder: 'Nome da campanha',
    },
  },
  properties: {
    platform: {
      label: 'Plataforma',
      options: {
        meta: {
          label: 'Meta',
        },
        google_ads: {
          label: 'Google Ads',
        },
        tiktok: {
          label: 'TikTok',
        },
        other: {
          label: 'Outra',
        },
      },
      placeholder: 'Escolher plataforma',
    },
    objective: {
      label: 'Objetivo',
      options: {
        awareness: {
          label: 'Reconhecimento',
        },
        traffic: {
          label: 'Tráfego',
        },
        engagement: {
          label: 'Engajamento',
        },
        leads: {
          label: 'Leads',
        },
        sales: {
          label: 'Vendas',
        },
        app_promotion: {
          label: 'Promoção de app',
        },
      },
      placeholder: 'Escolher objetivo',
    },
    status: {
      label: vocabulary.property.status,
      options: {
        draft: {
          label: vocabulary.state.draft,
        },
        active: {
          label: 'Ativa',
        },
        paused: {
          label: 'Pausada',
        },
        ended: {
          label: 'Encerrada',
        },
        archived: {
          label: 'Arquivada',
        },
      },
      placeholder: 'Escolher status',
    },
    code: {
      label: 'Código',
      placeholder: 'Ex.: divorcio-google-01',
    },
    providerId: {
      label: 'ID na plataforma',
      placeholder: 'Informe o ID',
    },
    startAt: {
      label: vocabulary.property.start,
      placeholder: 'Escolher início',
    },
    endAt: {
      label: vocabulary.property.end,
      placeholder: 'Sem término',
    },
    budgetPeriod: {
      label: 'Orçamento',
      options: {
        daily: {
          label: 'Diário',
        },
        lifetime: {
          label: 'Total',
        },
      },
      placeholder: 'Sem orçamento',
    },
    budgetCents: {
      label: vocabulary.property.amount,
    },
    destinationKind: {
      label: 'Destino',
      options: {
        landing_page: {
          label: 'Landing page',
        },
        lead_form: {
          label: 'Formulário',
        },
      },
      placeholder: 'Escolher destino',
    },
    destinationUrl: {
      label: 'Endereço',
      placeholder: 'https://',
    },
    destinationFormId: {
      label: 'Formulário',
      placeholder: 'Escolher formulário',
    },
  },
  groups: {
    identity: {
      label: 'Identificação',
    },
    budget: {
      label: 'Período e orçamento',
    },
    destination: {
      label: 'Destino',
    },
  },
  texts: {
    titleAncestor: 'Campanhas',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      invalid: 'Valor inválido.',
      pattern: 'Confira o formato deste campo.',
      range: 'O valor precisa ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Salvando…',
    submit: 'Criar campanha',
    title: 'Nova campanha',
    titleRequired: 'Dê um nome à campanha.',
  },
} satisfies TextTree

export const recordDialogCampaigns2Texts = {
  headline: {
    title: {
      label: 'Nome',
      placeholder: 'Nome do conjunto',
    },
  },
  properties: {
    status: {
      label: vocabulary.property.status,
      options: {
        draft: {
          label: vocabulary.state.draft,
        },
        active: {
          label: vocabulary.state.active,
        },
        paused: {
          label: vocabulary.state.paused,
        },
        ended: {
          label: 'Encerrado',
        },
        archived: {
          label: 'Arquivado',
        },
      },
      placeholder: 'Escolher status',
    },
    providerId: {
      label: 'ID na plataforma',
      placeholder: 'Informe o ID',
    },
    startAt: {
      label: vocabulary.property.start,
      placeholder: 'O mesmo da campanha',
    },
    endAt: {
      label: vocabulary.property.end,
      placeholder: 'Sem término',
    },
    budgetPeriod: {
      label: 'Orçamento',
      options: {
        daily: {
          label: 'Diário',
        },
        lifetime: {
          label: 'Total',
        },
      },
      placeholder: 'Sem orçamento',
    },
    budgetCents: {
      label: vocabulary.property.amount,
    },
  },
  groups: {
    identity: {
      label: 'Identificação',
    },
    budget: {
      label: 'Período e orçamento',
    },
  },
  texts: {
    titleAncestor: 'Campanhas',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      invalid: 'Valor inválido.',
      pattern: 'Confira o formato deste campo.',
      range: 'O valor precisa ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Salvando…',
    submit: 'Criar conjunto',
    title: 'Novo conjunto de anúncios',
    titleRequired: 'Dê um nome ao conjunto.',
  },
} satisfies TextTree

export const recordDialogCampaigns3Texts = {
  headline: {
    title: {
      label: 'Nome',
      placeholder: 'Nome do anúncio',
    },
  },
  properties: {
    adSetId: {
      label: 'Conjunto',
      placeholder: 'Escolher conjunto',
    },
    status: {
      label: vocabulary.property.status,
      options: {
        draft: {
          label: vocabulary.state.draft,
        },
        active: {
          label: vocabulary.state.active,
        },
        paused: {
          label: vocabulary.state.paused,
        },
        ended: {
          label: 'Encerrado',
        },
        archived: {
          label: 'Arquivado',
        },
      },
      placeholder: 'Escolher status',
    },
    destinationUrl: {
      label: 'Endereço',
      placeholder: 'https://',
    },
    providerId: {
      label: 'ID na plataforma',
      placeholder: 'Informe o ID',
    },
  },
  texts: {
    titleAncestor: 'Campanhas',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      invalid: 'Valor inválido.',
      pattern: 'Confira o formato deste campo.',
      range: 'O valor precisa ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Salvando…',
    submit: 'Criar anúncio',
    title: 'Novo anúncio',
    titleRequired: 'Dê um nome ao anúncio.',
  },
} satisfies TextTree

export const recordDialogCampaigns4Texts = {
  headline: {
    title: {
      label: 'Nome',
      placeholder: 'Nome do formulário',
    },
  },
  properties: {
    kind: {
      label: vocabulary.property.type,
      options: {
        own_form: {
          label: 'Formulário próprio',
        },
        external_site: {
          label: 'Site externo',
        },
        native_form: {
          label: 'Formulário nativo da plataforma',
        },
      },
      placeholder: 'Escolher tipo',
    },
    status: {
      label: vocabulary.property.status,
      options: {
        active: {
          label: vocabulary.state.active,
        },
        archived: {
          label: 'Arquivado',
        },
      },
      placeholder: 'Escolher status',
    },
    providerId: {
      label: 'ID na plataforma',
      placeholder: 'Informe o ID',
    },
  },
  texts: {
    titleAncestor: 'Campanhas',
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      invalid: 'Valor inválido.',
      pattern: 'Confira o formato deste campo.',
      range: 'O valor precisa ser maior que zero.',
      required: 'Preencha este campo.',
    },
    next: 'Avançar',
    previous: 'Voltar',
    saveFailed: 'Não foi possível salvar.',
    stepCount: '{current} de {total}',
    submitting: 'Salvando…',
    submit: 'Criar formulário',
    title: 'Novo formulário',
    titleRequired: 'Dê um nome ao formulário.',
  },
} satisfies TextTree

export const recordDialogCampaigns1Labels = campaignPeriodRecordDialogLabels

export const recordDialogCampaigns2Labels = campaignPeriodRecordDialogLabels
