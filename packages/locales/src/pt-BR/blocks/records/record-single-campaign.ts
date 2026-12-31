import type { RecordSingleLabels } from '@tc96/blocks/records/shared/record-single/types'
import { recordSingleLabels } from './shared/record-single'
import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordSingleCampaign1Texts = {
  activity: {
    filters: {
      kind: {
        allLabel: 'Todos',
        label: vocabulary.property.type,
      },
      actor: {
        allLabel: 'Todos',
        label: 'Quem',
      },
    },
    groupBy: {
      label: 'Agrupar por',
      options: {
        none: {
          label: 'Nenhum',
        },
        day: {
          label: 'Dia',
        },
        actor: {
          label: 'Pessoa',
        },
        kind: {
          label: vocabulary.property.type,
        },
      },
    },
    sort: {
      label: 'Ordenar',
      options: {
        newest: {
          label: 'Mais recentes',
        },
        oldest: {
          label: 'Mais antigas',
        },
      },
    },
    connectors: {
      email: {
        label: vocabulary.property.email,
      },
    },
    connectorStates: {
      unanswered: {
        label: 'Sem resposta',
      },
      answered: {
        label: 'Respondido',
      },
    },
    labels: {
      clearFilters: 'Limpar filtros',
      commented: 'comentou',
      edited: 'editado',
      empty: 'Nenhuma atividade ainda',
      entryActions: 'Ações',
      filter: 'Filtrar, agrupar e ordenar',
      markEntryRead: 'Marcar como lida',
      markRead: 'Marcar todas como lidas',
      sending: 'Enviando…',
      title: 'Atividades',
      unreadCount: {
        one: '{count} nova',
        other: '{count} novas',
      },
      updates: '{count} atualizações de {actors}',
      filterSection: 'Filtrar',
      kind: {
        action: 'Mudanças',
        comment: 'Comentários',
        connector: 'E-mails',
      },
    },
  },
  groups: {
    budget: {
      fields: {
        budgetPeriod: {
          label: vocabulary.property.type,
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
          placeholder: 'Sem orçamento',
        },
      },
      labels: {
        loading: 'Carregando orçamento',
      },
      title: 'Orçamento',
    },
    destination: {
      fields: {
        destinationKind: {
          label: vocabulary.property.type,
          options: {
            landing_page: {
              label: 'Landing page',
            },
            lead_form: {
              label: 'Formulário',
            },
          },
          placeholder: 'Sem destino',
        },
        destinationUrl: {
          label: 'Endereço',
          placeholder: 'Sem endereço',
        },
        destinationFormId: {
          label: 'Formulário',
          placeholder: 'Sem formulário',
        },
      },
      labels: {
        empty: 'Sem destino',
        loading: 'Carregando destino',
      },
      title: 'Destino',
    },
    details: {
      fields: {
        code: {
          label: 'Código',
          placeholder: 'Sem código',
        },
        providerId: {
          label: 'ID na plataforma',
          placeholder: 'Não informado',
        },
      },
      labels: {
        loading: 'Carregando detalhes',
      },
      title: 'Detalhes',
    },
    record: {
      fields: {
        id: {
          label: vocabulary.property.id,
        },
        createdAt: {
          label: vocabulary.property.createdAt,
        },
        updatedAt: {
          label: vocabulary.property.updatedAt,
        },
        createdBy: {
          label: 'Criado por',
        },
      },
      labels: {
        loading: 'Carregando registro',
      },
      title: 'Registro',
    },
    structure: {
      actions: {
        edit: {
          label: 'Editar',
        },
        duplicate: {
          label: 'Duplicar',
        },
        activate: {
          label: 'Ativar',
        },
        pause: {
          label: 'Pausar',
        },
        archive: {
          label: 'Arquivar',
        },
      },
      add: {
        items: {
          adSet: {
            label: 'Novo conjunto de anúncios',
          },
          ad: {
            label: 'Novo anúncio',
          },
          form: {
            label: 'Novo formulário',
          },
        },
      },
      labels: {
        add: 'Adicionar conjunto, anúncio ou formulário',
        empty: 'Nenhum conjunto ou formulário ainda',
        itemEmpty: 'Nenhum anúncio ainda',
        loading: 'Carregando estrutura',
      },
      title: 'Estrutura',
    },
  },
  properties: {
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
  },
} satisfies TextTree

export const recordSingleCampaign1Labels: RecordSingleLabels =
  recordSingleLabels
