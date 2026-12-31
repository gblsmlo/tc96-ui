import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPropertiesCampaigns1Texts = {
  properties: {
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
    },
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
    },
    startAt: {
      label: vocabulary.property.start,
    },
    endAt: {
      label: vocabulary.property.end,
      placeholder: 'Sem término',
    },
  },
} satisfies TextTree
