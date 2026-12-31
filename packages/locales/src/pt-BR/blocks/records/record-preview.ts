import type { TextTree } from '@tc96/core/texts'
import { vocabulary } from '../../vocabulary'

export const recordPreview1CampaignTexts = {
  labels: {
    fallbackTitle: 'Campanha',
    loading: 'Carregando campanha',
  },
  sections: {
    campaign: {
      group: {
        fields: {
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
        labels: {
          loading: 'Carregando campanha',
        },
        title: 'Campanha',
      },
    },
    metrics: {
      group: {
        labels: {
          empty: 'Nenhum número ainda',
          loading: 'Carregando números',
        },
        metrics: {
          leads: {
            label: 'Leads recebidos',
          },
          contracts: {
            label: 'Contratos assinados',
          },
          conversion: {
            label: 'Conversão',
          },
          spend: {
            label: 'Valor gasto',
          },
          costPerLead: {
            label: 'Custo por lead',
          },
          costPerContract: {
            label: 'Custo por contrato assinado',
          },
        },
        title: 'Números',
      },
    },
    budget: {
      group: {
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
    },
    destination: {
      group: {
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
    },
    details: {
      group: {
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
    },
    info: {
      group: {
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
    },
  },
} satisfies TextTree

export const recordPreview1DetailsTexts = {
  sections: {
    properties: {
      group: {
        fields: {
          status: {
            label: vocabulary.property.status,
            placeholder: 'Sem status',
            options: {
              todo: {
                label: vocabulary.status.todo,
              },
              'in-progress': {
                label: vocabulary.status['in-progress'],
              },
              done: {
                label: vocabulary.status.done,
              },
              canceled: {
                label: vocabulary.status.canceled,
              },
            },
          },
          priority: {
            label: vocabulary.property.priority,
            placeholder: vocabulary.priority.none,
            options: {
              urgent: {
                label: vocabulary.priority.urgent,
              },
              high: {
                label: vocabulary.priority.high,
              },
              medium: {
                label: vocabulary.priority.medium,
              },
              low: {
                label: vocabulary.priority.low,
              },
            },
          },
          type: {
            label: vocabulary.property.type,
            placeholder: 'Sem tipo',
            options: {
              internal: {
                label: 'Atividade interna',
              },
              meeting: {
                label: 'Reunião',
              },
              call: {
                label: 'Ligação',
              },
            },
          },
          tags: {
            countLabel: {
              one: '{count} tag',
              other: '{count} tags',
            },
            label: vocabulary.property.tags,
            placeholder: 'Sem tags',
            options: {
              campaign: {
                label: 'Campanha',
              },
              proposal: {
                label: 'Proposta',
              },
              urgent: {
                label: vocabulary.priority.urgent,
              },
            },
          },
          owner: {
            label: vocabulary.property.owner,
            placeholder: 'Sem responsável',
          },
          visibility: {
            label: vocabulary.property.visibility,
            placeholder: 'Sem visibilidade',
            options: {
              public: {
                label: 'Público',
              },
              private: {
                label: 'Privado',
              },
              owner: {
                label: vocabulary.property.owner,
              },
              team: {
                label: vocabulary.property.team,
              },
              followers: {
                label: 'Seguidores',
              },
            },
          },
        },
        labels: {
          loading: 'Carregando propriedades',
        },
        title: 'Propriedades',
      },
    },
    details: {
      group: {
        fields: {
          birthDate: {
            label: 'Nascimento',
            placeholder: 'Sem nascimento',
          },
          cpf: {
            label: 'CPF',
            placeholder: 'Sem CPF',
          },
          occupation: {
            label: 'Profissão',
            placeholder: 'Sem profissão',
          },
          source: {
            label: vocabulary.property.source,
            placeholder: 'Sem origem',
            options: {
              instagram: {
                label: 'Instagram',
              },
              referral: {
                label: 'Indicação',
              },
              google: {
                label: 'Google',
              },
            },
          },
          owner: {
            label: vocabulary.property.owner,
            placeholder: 'Sem responsável',
          },
        },
        labels: {
          empty: 'Nenhuma informação ainda',
          loading: 'Carregando informações',
        },
        title: 'Mais informações',
      },
    },
    info: {
      group: {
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
    },
  },
} satisfies TextTree

export const recordPreview1FinanceTexts = {
  labels: {
    fallbackTitle: vocabulary.property.contract,
    loading: 'Carregando contrato',
  },
  sections: {
    fees: {
      group: {
        fields: {
          contracted: {
            label: 'Contratado',
          },
          received: {
            label: 'Recebido',
          },
          receivable: {
            label: 'A receber',
          },
          standing: {
            label: vocabulary.property.status,
          },
        },
        labels: {
          empty: 'Nenhum valor ainda',
          loading: 'Carregando valores',
        },
        title: 'Honorários',
      },
    },
    entries: {
      group: {
        actions: {
          pay: {
            label: 'Registrar pagamento',
          },
          edit: {
            label: 'Editar',
          },
          remove: {
            label: 'Excluir',
          },
        },
        filters: {
          status: {
            allLabel: 'Todos os status',
            label: vocabulary.property.status,
            options: {
              pending: {
                label: 'A vencer',
              },
              overdue: {
                label: vocabulary.state.overdue,
              },
              paid: {
                label: vocabulary.state.paid,
              },
            },
          },
        },
        labels: {
          add: 'Novo lançamento',
          empty: 'Nenhum lançamento ainda',
          loading: 'Carregando lançamentos',
        },
        title: 'Lançamentos',
      },
    },
    info: {
      group: {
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
    },
  },
} satisfies TextTree

export const recordPreview1MatterTexts = {
  labels: {
    fallbackTitle: vocabulary.property.lawsuit,
    loading: 'Carregando processo',
  },
  sections: {
    properties: {
      group: {
        fields: {
          number: {
            label: 'Número',
            placeholder: 'Sem número',
          },
          phase: {
            label: vocabulary.property.phase,
            placeholder: 'Sem fase',
          },
          area: {
            label: 'Área',
            options: {
              civil: {
                label: 'Cível',
              },
              consumer: {
                label: 'Consumidor',
              },
              corporate: {
                label: 'Societário',
              },
              labor: {
                label: 'Trabalhista',
              },
              tax: {
                label: 'Tributário',
              },
            },
            placeholder: 'Sem área',
          },
          contract: {
            label: vocabulary.property.contract,
            placeholder: 'Sem contrato',
          },
          client: {
            label: vocabulary.property.client,
            placeholder: 'Sem cliente',
          },
          owner: {
            label: vocabulary.property.owner,
            placeholder: 'Sem responsável',
          },
          dueDate: {
            label: vocabulary.property.dueDate,
            placeholder: 'Sem vencimento',
          },
          tags: {
            label: vocabulary.property.tags,
            placeholder: 'Sem tags',
          },
        },
        labels: {
          loading: 'Carregando propriedades',
        },
        title: 'Propriedades',
      },
    },
    parties: {
      group: {
        fields: {
          client: {
            label: vocabulary.property.client,
            placeholder: 'Sem cliente',
          },
          pole: {
            label: 'Polo',
            options: {
              plaintiff: {
                label: 'Polo ativo',
              },
              defendant: {
                label: 'Polo passivo',
              },
              third_party: {
                label: 'Terceiro',
              },
            },
            placeholder: 'Sem polo',
          },
          otherParty: {
            label: 'Outra parte',
            placeholder: 'Sem outra parte',
          },
        },
        labels: {
          loading: 'Carregando partes',
        },
        title: 'Partes',
      },
    },
    lawsuit: {
      group: {
        fields: {
          number: {
            label: 'Número',
            placeholder: 'Sem número',
          },
          justice: {
            label: 'Justiça',
            options: {
              state: {
                label: 'Estadual',
              },
              federal: {
                label: 'Federal',
              },
              labor: {
                label: 'Trabalhista',
              },
            },
            placeholder: 'Sem justiça',
          },
          court: {
            label: 'Tribunal',
            placeholder: 'Sem tribunal',
          },
          division: {
            label: 'Juízo',
            placeholder: 'Sem juízo',
          },
          venue: {
            label: 'Foro',
            placeholder: 'Sem foro',
          },
          actionClass: {
            label: 'Ação',
            placeholder: 'Sem ação',
          },
          subject: {
            label: 'Objeto',
            placeholder: 'Sem objeto',
          },
          instance: {
            label: 'Instância',
            options: {
              first: {
                label: '1º grau',
              },
              second: {
                label: '2º grau',
              },
              higher: {
                label: 'Tribunal superior',
              },
            },
            placeholder: 'Sem instância',
          },
          claimAmount: {
            label: vocabulary.property.amount,
            placeholder: 'Sem valor',
          },
        },
        labels: {
          loading: 'Carregando informações do processo',
        },
        title: 'Informações do processo',
      },
    },
    fees: {
      group: {
        fields: {
          contracted: {
            label: 'Contratado',
          },
          received: {
            label: 'Recebido',
          },
          receivable: {
            label: 'A receber',
          },
          standing: {
            label: vocabulary.property.status,
          },
        },
        labels: {
          empty: 'Nenhum valor ainda',
          loading: 'Carregando valores',
        },
        title: 'Honorários',
      },
    },
    documents: {
      group: {
        add: {
          items: {
            document: {
              label: 'Documento',
            },
            link: {
              label: 'Link',
            },
          },
        },
        labels: {
          add: 'Novo documento',
          empty: 'Nenhum documento ainda',
          loading: 'Carregando documentos',
        },
        title: 'Documentos',
        actions: {
          download: {
            label: 'Baixar',
          },
        },
        filters: {
          type: {
            allLabel: 'Todos',
            label: vocabulary.property.type,
            options: {
              pdf: {
                label: 'PDF',
              },
              image: {
                label: 'Imagem',
              },
              doc: {
                label: 'Texto',
              },
            },
          },
        },
      },
    },
    info: {
      group: {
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
    },
  },
} satisfies TextTree

export const recordPreview1TaskTexts = {
  labels: {
    fallbackTitle: 'Tarefa',
    loading: 'Carregando tarefa',
  },
  sections: {
    properties: {
      group: {
        fields: {
          status: {
            label: vocabulary.property.status,
            placeholder: 'Sem status',
            options: {
              todo: {
                label: vocabulary.status.todo,
              },
              'in-progress': {
                label: vocabulary.status['in-progress'],
              },
              done: {
                label: vocabulary.status.done,
              },
              canceled: {
                label: vocabulary.status.canceled,
              },
            },
          },
          priority: {
            label: vocabulary.property.priority,
            placeholder: vocabulary.priority.none,
            options: {
              urgent: {
                label: vocabulary.priority.urgent,
              },
              high: {
                label: vocabulary.priority.high,
              },
              medium: {
                label: vocabulary.priority.medium,
              },
              low: {
                label: vocabulary.priority.low,
              },
            },
          },
          type: {
            label: vocabulary.property.type,
            placeholder: 'Sem tipo',
            options: {
              internal: {
                label: 'Atividade interna',
              },
              meeting: {
                label: 'Reunião',
              },
              call: {
                label: 'Ligação',
              },
            },
          },
          tags: {
            countLabel: {
              one: '{count} tag',
              other: '{count} tags',
            },
            label: vocabulary.property.tags,
            placeholder: 'Sem tags',
            options: {
              campaign: {
                label: 'Campanha',
              },
              proposal: {
                label: 'Proposta',
              },
              urgent: {
                label: vocabulary.priority.urgent,
              },
            },
          },
          owner: {
            label: vocabulary.property.owner,
            placeholder: 'Sem responsável',
          },
          visibility: {
            label: vocabulary.property.visibility,
            placeholder: 'Sem visibilidade',
            options: {
              public: {
                label: 'Público',
              },
              private: {
                label: 'Privado',
              },
              owner: {
                label: vocabulary.property.owner,
              },
              team: {
                label: vocabulary.property.team,
              },
              followers: {
                label: 'Seguidores',
              },
            },
          },
        },
        labels: {
          loading: 'Carregando propriedades',
        },
        title: 'Propriedades',
      },
    },
    schedule: {
      group: {
        fields: {
          start: {
            label: vocabulary.property.start,
          },
          due: {
            label: vocabulary.property.due,
            placeholder: 'Sem vencimento',
          },
          repeat: {
            label: 'Repetição',
            placeholder: 'Sem repetição',
            options: {
              none: {
                label: 'Não repete',
              },
              daily: {
                label: 'Todo dia',
              },
              weekly: {
                label: 'Toda semana',
              },
              monthly: {
                label: 'Todo mês',
              },
            },
          },
          reminders: {
            countLabel: {
              one: '{count} lembrete',
              other: '{count} lembretes',
            },
            label: 'Lembretes',
            placeholder: 'Sem lembretes',
            options: {
              '10': {
                label: '10 minutos antes',
              },
              '30': {
                label: '30 minutos antes',
              },
              '60': {
                label: '1 hora antes',
              },
              '1440': {
                label: '1 dia antes',
              },
            },
          },
        },
        labels: {
          loading: 'Carregando agenda',
        },
        title: vocabulary.property.calendar,
      },
    },
    info: {
      group: {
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
    },
  },
} satisfies TextTree

export const recordPreview2MatterTexts = {
  labels: {
    fallbackTitle: vocabulary.property.lawsuit,
    loading: 'Carregando processo',
  },
  tabs: {
    summary: {
      label: 'Resumo',
      sections: {
        properties: {
          group: {
            fields: {
              number: {
                label: 'Número',
                placeholder: 'Sem número',
              },
              phase: {
                label: vocabulary.property.phase,
                placeholder: 'Sem fase',
              },
              area: {
                label: 'Área',
                options: {
                  civil: {
                    label: 'Cível',
                  },
                  consumer: {
                    label: 'Consumidor',
                  },
                  corporate: {
                    label: 'Societário',
                  },
                  labor: {
                    label: 'Trabalhista',
                  },
                  tax: {
                    label: 'Tributário',
                  },
                },
                placeholder: 'Sem área',
              },
              contract: {
                label: vocabulary.property.contract,
                placeholder: 'Sem contrato',
              },
              client: {
                label: vocabulary.property.client,
                placeholder: 'Sem cliente',
              },
              owner: {
                label: vocabulary.property.owner,
                placeholder: 'Sem responsável',
              },
              dueDate: {
                label: vocabulary.property.dueDate,
                placeholder: 'Sem vencimento',
              },
              tags: {
                label: vocabulary.property.tags,
                placeholder: 'Sem tags',
              },
            },
            labels: {
              loading: 'Carregando propriedades',
            },
            title: 'Propriedades',
          },
        },
        parties: {
          group: {
            fields: {
              client: {
                label: vocabulary.property.client,
                placeholder: 'Sem cliente',
              },
              pole: {
                label: 'Polo',
                options: {
                  plaintiff: {
                    label: 'Polo ativo',
                  },
                  defendant: {
                    label: 'Polo passivo',
                  },
                  third_party: {
                    label: 'Terceiro',
                  },
                },
                placeholder: 'Sem polo',
              },
              otherParty: {
                label: 'Outra parte',
                placeholder: 'Sem outra parte',
              },
            },
            labels: {
              loading: 'Carregando partes',
            },
            title: 'Partes',
          },
        },
        lawsuit: {
          group: {
            fields: {
              number: {
                label: 'Número',
                placeholder: 'Sem número',
              },
              justice: {
                label: 'Justiça',
                options: {
                  state: {
                    label: 'Estadual',
                  },
                  federal: {
                    label: 'Federal',
                  },
                  labor: {
                    label: 'Trabalhista',
                  },
                },
                placeholder: 'Sem justiça',
              },
              court: {
                label: 'Tribunal',
                placeholder: 'Sem tribunal',
              },
              division: {
                label: 'Juízo',
                placeholder: 'Sem juízo',
              },
              venue: {
                label: 'Foro',
                placeholder: 'Sem foro',
              },
              actionClass: {
                label: 'Ação',
                placeholder: 'Sem ação',
              },
              subject: {
                label: 'Objeto',
                placeholder: 'Sem objeto',
              },
              instance: {
                label: 'Instância',
                options: {
                  first: {
                    label: '1º grau',
                  },
                  second: {
                    label: '2º grau',
                  },
                  higher: {
                    label: 'Tribunal superior',
                  },
                },
                placeholder: 'Sem instância',
              },
              claimAmount: {
                label: vocabulary.property.amount,
                placeholder: 'Sem valor',
              },
            },
            labels: {
              loading: 'Carregando informações do processo',
            },
            title: 'Informações do processo',
          },
        },
      },
    },
    finance: {
      label: 'Financeiro',
      sections: {
        metrics: {
          group: {
            metrics: {
              leads: {
                label: 'Leads',
              },
              conversion: {
                label: 'Conversão',
              },
              success: {
                label: 'Êxito',
              },
              revenue: {
                label: 'Receita',
              },
            },
            labels: {
              empty: 'Nenhum indicador ainda',
              loading: 'Carregando indicadores',
            },
            title: 'Indicadores',
          },
        },
        fees: {
          group: {
            fields: {
              contracted: {
                label: 'Contratado',
              },
              received: {
                label: 'Recebido',
              },
              receivable: {
                label: 'A receber',
              },
              standing: {
                label: vocabulary.property.status,
              },
            },
            labels: {
              empty: 'Nenhum valor ainda',
              loading: 'Carregando valores',
            },
            title: 'Honorários',
          },
        },
        entries: {
          group: {
            actions: {
              pay: {
                label: 'Registrar pagamento',
              },
              edit: {
                label: 'Editar',
              },
              remove: {
                label: 'Excluir',
              },
            },
            filters: {
              status: {
                allLabel: 'Todos os status',
                label: vocabulary.property.status,
                options: {
                  pending: {
                    label: 'A vencer',
                  },
                  overdue: {
                    label: vocabulary.state.overdue,
                  },
                  paid: {
                    label: vocabulary.state.paid,
                  },
                },
              },
            },
            labels: {
              add: 'Novo lançamento',
              empty: 'Nenhum lançamento ainda',
              loading: 'Carregando lançamentos',
            },
            title: 'Lançamentos',
          },
        },
      },
    },
    documents: {
      label: 'Documentos',
      sections: {
        documents: {
          group: {
            add: {
              items: {
                document: {
                  label: 'Documento',
                },
                link: {
                  label: 'Link',
                },
              },
            },
            labels: {
              add: 'Novo documento',
              empty: 'Nenhum documento ainda',
              loading: 'Carregando documentos',
            },
            title: 'Documentos',
            actions: {
              download: {
                label: 'Baixar',
              },
            },
            filters: {
              type: {
                allLabel: 'Todos',
                label: vocabulary.property.type,
                options: {
                  pdf: {
                    label: 'PDF',
                  },
                  image: {
                    label: 'Imagem',
                  },
                  doc: {
                    label: 'Texto',
                  },
                },
              },
            },
          },
        },
      },
    },
    record: {
      label: 'Registro',
      sections: {
        info: {
          group: {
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
        },
      },
    },
  },
} satisfies TextTree

export const recordPreview2TaskTexts = {
  labels: {
    fallbackTitle: 'Tarefa',
    loading: 'Carregando tarefa',
  },
  tabs: {
    overview: {
      label: 'Visão geral',
      sections: {
        properties: {
          group: {
            fields: {
              status: {
                label: vocabulary.property.status,
                placeholder: 'Sem status',
                options: {
                  todo: {
                    label: vocabulary.status.todo,
                  },
                  'in-progress': {
                    label: vocabulary.status['in-progress'],
                  },
                  done: {
                    label: vocabulary.status.done,
                  },
                  canceled: {
                    label: vocabulary.status.canceled,
                  },
                },
              },
              priority: {
                label: vocabulary.property.priority,
                placeholder: vocabulary.priority.none,
                options: {
                  urgent: {
                    label: vocabulary.priority.urgent,
                  },
                  high: {
                    label: vocabulary.priority.high,
                  },
                  medium: {
                    label: vocabulary.priority.medium,
                  },
                  low: {
                    label: vocabulary.priority.low,
                  },
                },
              },
              type: {
                label: vocabulary.property.type,
                placeholder: 'Sem tipo',
                options: {
                  internal: {
                    label: 'Atividade interna',
                  },
                  meeting: {
                    label: 'Reunião',
                  },
                  call: {
                    label: 'Ligação',
                  },
                },
              },
              tags: {
                countLabel: {
                  one: '{count} tag',
                  other: '{count} tags',
                },
                label: vocabulary.property.tags,
                placeholder: 'Sem tags',
                options: {
                  campaign: {
                    label: 'Campanha',
                  },
                  proposal: {
                    label: 'Proposta',
                  },
                  urgent: {
                    label: vocabulary.priority.urgent,
                  },
                },
              },
              owner: {
                label: vocabulary.property.owner,
                placeholder: 'Sem responsável',
              },
              visibility: {
                label: vocabulary.property.visibility,
                placeholder: 'Sem visibilidade',
                options: {
                  public: {
                    label: 'Público',
                  },
                  private: {
                    label: 'Privado',
                  },
                  owner: {
                    label: vocabulary.property.owner,
                  },
                  team: {
                    label: vocabulary.property.team,
                  },
                  followers: {
                    label: 'Seguidores',
                  },
                },
              },
            },
            labels: {
              loading: 'Carregando propriedades',
            },
            title: 'Propriedades',
          },
        },
        schedule: {
          group: {
            fields: {
              start: {
                label: vocabulary.property.start,
              },
              due: {
                label: vocabulary.property.due,
                placeholder: 'Sem vencimento',
              },
              repeat: {
                label: 'Repetição',
                placeholder: 'Sem repetição',
                options: {
                  none: {
                    label: 'Não repete',
                  },
                  daily: {
                    label: 'Todo dia',
                  },
                  weekly: {
                    label: 'Toda semana',
                  },
                  monthly: {
                    label: 'Todo mês',
                  },
                },
              },
              reminders: {
                countLabel: {
                  one: '{count} lembrete',
                  other: '{count} lembretes',
                },
                label: 'Lembretes',
                placeholder: 'Sem lembretes',
                options: {
                  '10': {
                    label: '10 minutos antes',
                  },
                  '30': {
                    label: '30 minutos antes',
                  },
                  '60': {
                    label: '1 hora antes',
                  },
                  '1440': {
                    label: '1 dia antes',
                  },
                },
              },
            },
            labels: {
              loading: 'Carregando agenda',
            },
            title: vocabulary.property.calendar,
          },
        },
      },
    },
    activity: {
      label: 'Atividade',
    },
    record: {
      label: 'Registro',
      sections: {
        info: {
          group: {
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
        },
      },
    },
  },
} satisfies TextTree

export const recordPreview3DocumentDetailsTexts = {
  labels: {
    fallbackTitle: 'Documento',
    loading: 'Carregando documento',
  },
  sections: {
    details: {
      group: {
        fields: {
          birthDate: {
            label: 'Nascimento',
            placeholder: 'Sem nascimento',
          },
          cpf: {
            label: 'CPF',
            placeholder: 'Sem CPF',
          },
          occupation: {
            label: 'Profissão',
            placeholder: 'Sem profissão',
          },
          source: {
            label: vocabulary.property.source,
            placeholder: 'Sem origem',
            options: {
              instagram: {
                label: 'Instagram',
              },
              referral: {
                label: 'Indicação',
              },
              google: {
                label: 'Google',
              },
            },
          },
          owner: {
            label: vocabulary.property.owner,
            placeholder: 'Sem responsável',
          },
        },
        labels: {
          empty: 'Nenhuma informação ainda',
          loading: 'Carregando informações',
        },
        title: 'Mais informações',
      },
    },
    schedule: {
      group: {
        fields: {
          start: {
            label: vocabulary.property.start,
          },
          due: {
            label: vocabulary.property.due,
            placeholder: 'Sem vencimento',
          },
          repeat: {
            label: 'Repetição',
            placeholder: 'Sem repetição',
            options: {
              none: {
                label: 'Não repete',
              },
              daily: {
                label: 'Todo dia',
              },
              weekly: {
                label: 'Toda semana',
              },
              monthly: {
                label: 'Todo mês',
              },
            },
          },
          reminders: {
            countLabel: {
              one: '{count} lembrete',
              other: '{count} lembretes',
            },
            label: 'Lembretes',
            placeholder: 'Sem lembretes',
            options: {
              '10': {
                label: '10 minutos antes',
              },
              '30': {
                label: '30 minutos antes',
              },
              '60': {
                label: '1 hora antes',
              },
              '1440': {
                label: '1 dia antes',
              },
            },
          },
        },
        labels: {
          loading: 'Carregando agenda',
        },
        title: vocabulary.property.calendar,
      },
    },
    info: {
      group: {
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
    },
  },
} satisfies TextTree

export const recordPreview3DocumentTexts = {
  labels: {
    fallbackTitle: 'Documento',
    loading: 'Carregando documento',
  },
  sections: {
    properties: {
      group: {
        fields: {
          status: {
            label: vocabulary.property.status,
            placeholder: 'Sem status',
            options: {
              todo: {
                label: vocabulary.status.todo,
              },
              'in-progress': {
                label: vocabulary.status['in-progress'],
              },
              done: {
                label: vocabulary.status.done,
              },
              canceled: {
                label: vocabulary.status.canceled,
              },
            },
          },
          priority: {
            label: vocabulary.property.priority,
            placeholder: vocabulary.priority.none,
            options: {
              urgent: {
                label: vocabulary.priority.urgent,
              },
              high: {
                label: vocabulary.priority.high,
              },
              medium: {
                label: vocabulary.priority.medium,
              },
              low: {
                label: vocabulary.priority.low,
              },
            },
          },
          type: {
            label: vocabulary.property.type,
            placeholder: 'Sem tipo',
            options: {
              internal: {
                label: 'Atividade interna',
              },
              meeting: {
                label: 'Reunião',
              },
              call: {
                label: 'Ligação',
              },
            },
          },
          tags: {
            countLabel: {
              one: '{count} tag',
              other: '{count} tags',
            },
            label: vocabulary.property.tags,
            placeholder: 'Sem tags',
            options: {
              campaign: {
                label: 'Campanha',
              },
              proposal: {
                label: 'Proposta',
              },
              urgent: {
                label: vocabulary.priority.urgent,
              },
            },
          },
          owner: {
            label: vocabulary.property.owner,
            placeholder: 'Sem responsável',
          },
          visibility: {
            label: vocabulary.property.visibility,
            placeholder: 'Sem visibilidade',
            options: {
              public: {
                label: 'Público',
              },
              private: {
                label: 'Privado',
              },
              owner: {
                label: vocabulary.property.owner,
              },
              team: {
                label: vocabulary.property.team,
              },
              followers: {
                label: 'Seguidores',
              },
            },
          },
        },
        labels: {
          loading: 'Carregando propriedades',
        },
        title: 'Propriedades',
      },
    },
    schedule: {
      group: {
        fields: {
          start: {
            label: vocabulary.property.start,
          },
          due: {
            label: vocabulary.property.due,
            placeholder: 'Sem vencimento',
          },
          repeat: {
            label: 'Repetição',
            placeholder: 'Sem repetição',
            options: {
              none: {
                label: 'Não repete',
              },
              daily: {
                label: 'Todo dia',
              },
              weekly: {
                label: 'Toda semana',
              },
              monthly: {
                label: 'Todo mês',
              },
            },
          },
          reminders: {
            countLabel: {
              one: '{count} lembrete',
              other: '{count} lembretes',
            },
            label: 'Lembretes',
            placeholder: 'Sem lembretes',
            options: {
              '10': {
                label: '10 minutos antes',
              },
              '30': {
                label: '30 minutos antes',
              },
              '60': {
                label: '1 hora antes',
              },
              '1440': {
                label: '1 dia antes',
              },
            },
          },
        },
        labels: {
          loading: 'Carregando agenda',
        },
        title: vocabulary.property.calendar,
      },
    },
    info: {
      group: {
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
    },
  },
} satisfies TextTree
