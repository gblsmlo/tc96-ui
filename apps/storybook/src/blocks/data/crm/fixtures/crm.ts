import type {
  CrmContactsOption,
  CrmContactsRecord,
} from '@tc96/blocks/data/crm/crm-1'
import type {
  CrmLead,
  CrmLeadsOption,
  CrmLeadsPerson,
  CrmLeadsStage,
} from '@tc96/blocks/data/crm/crm-2'
import type { StoredCollectionView } from '../../shared/collection-storage.ts'

export const tags: CrmContactsOption[] = [
  { id: 'cliente', label: 'Cliente' },
  { id: 'indicacao', label: 'Indicação' },
  { id: 'vip', label: 'VIP' },
  { id: 'inadimplente', label: 'Inadimplente' },
]

type ContactFields = Omit<
  CrmContactsRecord,
  'email' | 'kind' | 'ownerId' | 'relatedCounts' | 'stageId' | 'summary'
>

export const people: (ContactFields & Pick<CrmContactsRecord, 'email'>)[] = [
  {
    archived: false,
    document: '•••.•••.•••-37',
    email: 'helena.prado@gmail.com',
    id: 'person-101',
    name: 'Helena Prado',
    phone: '(11) 98765-4321',
    tagIds: ['cliente', 'vip'],
  },
  {
    archived: false,
    document: '•••.•••.•••-74',
    email: 'otavio.meireles@outlook.com',
    id: 'person-102',
    name: 'Otávio Meireles',
    phone: '(21) 99812-3344',
    tagIds: ['cliente'],
  },
  {
    archived: false,
    document: null,
    email: 'marina.couto@uol.com.br',
    id: 'person-103',
    name: 'Marina Couto',
    phone: null,
    tagIds: ['indicacao'],
  },
  {
    archived: false,
    document: '•••.•••.•••-14',
    email: null,
    id: 'person-104',
    name: 'Joaquim Albuquerque',
    phone: '(31) 98444-1020',
    tagIds: [],
  },
  {
    archived: true,
    document: '•••.•••.•••-51',
    email: 'lucia.meireles@gmail.com',
    id: 'person-105',
    name: 'Lúcia Meireles',
    phone: '(11) 97321-6655',
    tagIds: ['inadimplente'],
  },
  {
    archived: false,
    document: '•••.•••.•••-88',
    email: 'renato.fagundes@empresa.com.br',
    id: 'person-106',
    name: 'Renato Fagundes',
    phone: '(41) 99654-7788',
    tagIds: ['cliente'],
  },
  {
    archived: false,
    document: '•••.•••.•••-28',
    email: 'beatriz.lins@hotmail.com',
    id: 'person-107',
    name: 'Beatriz Lins',
    phone: '(51) 98123-9900',
    tagIds: ['vip'],
  },
  {
    archived: false,
    document: null,
    email: 'caio.toledo@gmail.com',
    id: 'person-108',
    name: 'Caio Toledo',
    phone: '(61) 99230-1144',
    tagIds: ['indicacao'],
  },
  {
    archived: false,
    document: '•••.•••.•••-65',
    email: 'patricia.nobrega@clinicavida.com.br',
    id: 'person-109',
    name: 'Patrícia Nóbrega',
    phone: '(85) 98877-2211',
    tagIds: ['cliente'],
  },
  {
    archived: true,
    document: '•••.•••.•••-05',
    email: null,
    id: 'person-110',
    name: 'Sérgio Bastos',
    phone: null,
    tagIds: [],
  },
  {
    archived: false,
    document: '•••.•••.•••-42',
    email: 'fernanda.queiroz@gmail.com',
    id: 'person-111',
    name: 'Fernanda Queiroz',
    phone: '(71) 99345-6677',
    tagIds: ['cliente', 'indicacao'],
  },
  {
    archived: false,
    document: '•••.•••.•••-79',
    email: 'gustavo.rezende@transvale.com.br',
    id: 'person-112',
    name: 'Gustavo Rezende',
    phone: '(19) 98210-4455',
    tagIds: [],
  },
]

export const companies: ContactFields[] = [
  {
    archived: false,
    document: '••.•••.•••/••••-01',
    id: 'company-201',
    name: 'Moinho Santa Clara Ltda.',
    phone: '(11) 3456-7890',
    tagIds: ['cliente', 'vip'],
  },
  {
    archived: false,
    document: '••.•••.•••/••••-54',
    id: 'company-202',
    name: 'TransVale Logística S.A.',
    phone: '(19) 3232-1010',
    tagIds: ['cliente'],
  },
  {
    archived: false,
    document: '••.•••.•••/••••-10',
    id: 'company-203',
    name: 'Clínica Vida Plena',
    phone: '(85) 3021-4455',
    tagIds: ['indicacao'],
  },
  {
    archived: false,
    document: null,
    id: 'company-204',
    name: 'Padaria Pão de Ouro',
    phone: '(31) 3344-2211',
    tagIds: [],
  },
  {
    archived: true,
    document: '••.•••.•••/••••-63',
    id: 'company-205',
    name: 'Construtora Alicerce Ltda.',
    phone: null,
    tagIds: ['inadimplente'],
  },
  {
    archived: false,
    document: '••.•••.•••/••••-19',
    id: 'company-206',
    name: 'Agropecuária Campo Verde',
    phone: '(65) 3025-8800',
    tagIds: ['cliente'],
  },
  {
    archived: false,
    document: '••.•••.•••/••••-72',
    id: 'company-207',
    name: 'Nuvem Azul Tecnologia',
    phone: '(48) 3333-7070',
    tagIds: ['vip'],
  },
  {
    archived: false,
    document: '••.•••.•••/••••-28',
    id: 'company-208',
    name: 'Colégio Horizonte',
    phone: '(41) 3011-5566',
    tagIds: [],
  },
  {
    archived: false,
    document: '••.•••.•••/••••-81',
    id: 'company-209',
    name: 'Cooperativa de Crédito Serra',
    phone: '(54) 3222-9090',
    tagIds: ['cliente'],
  },
  {
    archived: false,
    document: '••.•••.•••/••••-37',
    id: 'company-210',
    name: 'Escritório Contábil Martins',
    phone: null,
    tagIds: ['indicacao'],
  },
  {
    archived: true,
    document: '••.•••.•••/••••-90',
    id: 'company-211',
    name: 'Prefeitura de Vale Alegre',
    phone: '(35) 3441-1000',
    tagIds: [],
  },
  {
    archived: false,
    document: '••.•••.•••/••••-46',
    id: 'company-212',
    name: 'Limpa Bem Serviços Gerais',
    phone: '(21) 3555-1212',
    tagIds: ['cliente'],
  },
]

export const savedViews: readonly StoredCollectionView[] = [
  {
    id: 'view-1',
    label: 'Clientes VIP',
    settings: { filters: { tags: ['vip'] } },
  },
  {
    id: 'view-2',
    label: 'Arquivados recentes',
    settings: {
      filters: { archived: 'only' },
      sort: { direction: 'desc', id: 'created' },
    },
  },
]

export const stages: CrmLeadsStage[] = [
  { id: 'novo', label: 'Novo contato', category: 'backlog' },
  { id: 'qualificacao', label: 'Qualificação', category: 'todo' },
  { id: 'reuniao', label: 'Reunião agendada', category: 'in-progress' },
  { id: 'proposta', label: 'Proposta enviada', category: 'in-review' },
  { id: 'negociacao', label: 'Negociação', category: 'in-review' },
  { id: 'contrato', label: 'Contrato', category: 'done' },
  { id: 'triagem', inactive: true, label: 'Triagem', category: 'backlog' },
]

export const owners: CrmLeadsPerson[] = [
  { id: 'marina', label: 'Marina Costa' },
  { id: 'joao', label: 'João Pereira' },
  { id: 'lucas', label: 'Lucas Almeida' },
  { id: 'ana', label: 'Ana Ribeiro' },
]

export const leadTags: CrmLeadsOption[] = [
  { id: 'quente', label: 'Quente' },
  { id: 'recorrente', label: 'Recorrente' },
  { id: 'grande-conta', label: 'Grande conta' },
  { id: 'parceiro', label: 'Parceiro' },
]

export const leadSavedViews: readonly StoredCollectionView[] = [
  {
    id: 'sv-quentes',
    label: 'Meus leads quentes',
    settings: { filters: { tags: ['quente'] } },
  },
  {
    id: 'sv-propostas',
    label: 'Propostas em aberto',
    settings: {
      filters: { stage: 'proposta' },
      groupBy: null,
      layout: 'list',
      sort: { direction: 'desc', id: 'value' },
    },
  },
]

export const leads: CrmLead[] = [
  {
    archived: false,
    contact: 'Carla Mendes · Padaria Pão Dourado',
    id: 'lead-201',
    kind: 'person',
    nextAction: 'Ligar para entender o volume de notas',
    nextActionAt: '2026-11-27',
    origin: 'referral',
    ownerId: 'marina',
    relatedCounts: { comment: 1, document: 0, task: 1 },
    stageId: 'qualificacao',
    status: 'open',
    summary:
      'Padaria com três lojas que emite notas à mão. Quer um ERP para juntar vendas, estoque e financeiro.',
    tagIds: ['quente'],
    title: 'Implantação de ERP na Padaria Pão Dourado',
    valueCents: 1_850_000,
  },
  {
    archived: false,
    contact: 'Renato Faria · Clínica Sorriso Leve',
    id: 'lead-202',
    kind: 'person',
    nextAction: 'Enviar a proposta revisada',
    nextActionAt: '2026-11-20',
    nextActionOverdue: true,
    origin: 'website',
    ownerId: 'joao',
    relatedCounts: { comment: 2, document: 1, task: 2 },
    stageId: 'proposta',
    status: 'open',
    summary:
      'Clínica com seis dentistas. Pediu o plano anual com desconto e suporte no horário comercial.',
    tagIds: ['recorrente'],
    title: 'Plano anual para a Clínica Sorriso Leve',
    valueCents: 960_000,
  },
  {
    archived: false,
    contact: 'TransVale Logística S.A.',
    id: 'lead-203',
    kind: 'company',
    nextAction: 'Reunião com o financeiro',
    nextActionAt: '2026-12-02',
    origin: 'existing-client',
    ownerId: 'lucas',
    relatedCounts: { comment: 3, document: 2, task: 3 },
    stageId: 'negociacao',
    status: 'open',
    summary:
      'Cliente há dois anos. Quer passar de 40 para 120 licenças e incluir a filial de Santos.',
    tagIds: ['grande-conta', 'recorrente'],
    title: 'Expansão de licenças da TransVale',
    valueCents: 4_200_000,
  },
  {
    archived: false,
    contact: 'Beatriz Lima · Café Serra Azul',
    id: 'lead-204',
    kind: 'person',
    nextAction: null,
    nextActionAt: null,
    origin: 'social-media',
    ownerId: 'marina',
    relatedCounts: { comment: 4, document: 0, task: 0 },
    stageId: 'novo',
    status: 'open',
    summary:
      'Cafeteria nova que quer atrair clientes do bairro. Ainda não definiu quanto pode investir.',
    tagIds: [],
    title: 'Consultoria de marketing para o Café Serra Azul',
    valueCents: null,
  },
  {
    archived: false,
    contact: 'Construtora Horizonte',
    id: 'lead-205',
    kind: 'company',
    nextAction: 'Confirmar a pauta da reunião',
    nextActionAt: '2026-11-26',
    origin: 'event',
    ownerId: 'ana',
    relatedCounts: { comment: 0, document: 1, task: 1 },
    stageId: 'reuniao',
    status: 'open',
    summary:
      'Equipe de 25 pessoas que começou a usar o sistema. Quer dois dias de treinamento no escritório.',
    tagIds: ['quente'],
    title: 'Treinamento da equipe da Construtora Horizonte',
    valueCents: 1_200_000,
  },
  {
    archived: false,
    contact: 'Paulo Henrique · Ótica Visão Clara',
    id: 'lead-206',
    kind: 'person',
    nextAction: 'Pedir a planilha de clientes atual',
    nextActionAt: '2026-11-18',
    nextActionOverdue: true,
    origin: 'paid-ads',
    ownerId: 'joao',
    relatedCounts: { comment: 1, document: 2, task: 2 },
    stageId: 'qualificacao',
    status: 'open',
    summary:
      'Ótica que guarda os clientes em planilhas. Precisa migrar os dados sem parar as vendas.',
    tagIds: [],
    title: 'Migração de dados da Ótica Visão Clara',
    valueCents: 380_000,
  },
  {
    archived: false,
    contact: 'Loja Bela Casa',
    editable: false,
    id: 'lead-207',
    kind: 'company',
    nextAction: 'Aguardar o retorno do sócio',
    nextActionAt: '2026-11-29',
    origin: 'referral',
    ownerId: 'lucas',
    relatedCounts: { comment: 2, document: 0, task: 3 },
    stageId: 'proposta',
    status: 'open',
    summary:
      'Loja de decoração que vende em dois marketplaces. Quer o estoque atualizado em um só lugar.',
    tagIds: ['parceiro'],
    title: 'Integração com marketplace da Loja Bela Casa',
    valueCents: 2_750_000,
  },
  {
    archived: false,
    contact: 'Fernanda Rocha · Escola Pequeno Saber',
    id: 'lead-208',
    kind: 'person',
    nextAction: 'Enviar o contrato para assinatura',
    nextActionAt: '2026-11-28',
    origin: 'website',
    ownerId: 'ana',
    relatedCounts: { comment: 3, document: 1, task: 0 },
    stageId: 'contrato',
    status: 'open',
    summary:
      'Escola que já usa o produto. Quer um contato fixo para o período de matrículas.',
    tagIds: ['recorrente'],
    title: 'Suporte dedicado para a Escola Pequeno Saber',
    valueCents: 640_000,
  },
  {
    archived: false,
    contact: 'Rede Farmavida',
    id: 'lead-209',
    kind: 'company',
    nextAction: 'Apresentar o piloto à diretoria',
    nextActionAt: '2026-12-04',
    origin: 'event',
    ownerId: 'marina',
    relatedCounts: { comment: 4, document: 2, task: 1 },
    stageId: 'negociacao',
    status: 'open',
    summary:
      'Rede com 60 farmácias. Quer testar os painéis em cinco lojas antes de levar às outras.',
    tagIds: ['grande-conta', 'quente'],
    title: 'Piloto de BI para a Rede Farmavida',
    valueCents: 5_100_000,
  },
  {
    archived: false,
    contact: 'Academia Movimento',
    id: 'lead-210',
    kind: 'company',
    nextAction: null,
    nextActionAt: null,
    origin: 'existing-client',
    ownerId: null,
    relatedCounts: { comment: 0, document: 0, task: 2 },
    stageId: 'novo',
    status: 'open',
    summary:
      'Contrato termina no próximo mês. A academia quer manter o plano e rever o preço.',
    tagIds: ['recorrente'],
    title: 'Renovação da Academia Movimento',
    valueCents: 720_000,
  },
  {
    archived: true,
    contact: 'Hotel Mar Azul',
    id: 'lead-211',
    kind: 'company',
    nextAction: null,
    nextActionAt: null,
    origin: 'other',
    ownerId: 'joao',
    relatedCounts: { comment: 1, document: 1, task: 3 },
    stageId: 'qualificacao',
    status: 'lost',
    summary:
      'Pediu um site com reservas e fechou com outro fornecedor pelo prazo.',
    tagIds: [],
    title: 'Site institucional do Hotel Mar Azul',
    valueCents: 290_000,
  },
  {
    archived: false,
    contact: 'Ricardo Alves · Distribuidora Norte',
    id: 'lead-212',
    kind: 'person',
    nextAction: null,
    nextActionAt: null,
    origin: 'referral',
    ownerId: 'lucas',
    relatedCounts: { comment: 2, document: 2, task: 0 },
    stageId: 'triagem',
    status: 'lost',
    summary:
      'Distribuidora que cobra os clientes por telefone. Adiou o projeto por falta de verba.',
    tagIds: [],
    title: 'Automação de cobranças da Distribuidora Norte',
    valueCents: 3_300_000,
  },
]

export const isOnTheBoard = (lead: CrmLead) =>
  lead.status === 'open' && !lead.archived

export const stageValuesOf = (items: readonly CrmLead[]) =>
  items.reduce<Record<string, number>>((values, lead) => {
    values[lead.stageId] = (values[lead.stageId] ?? 0) + (lead.valueCents ?? 0)
    return values
  }, {})

export const boardLeads = leads.filter(isOnTheBoard)

export const stageValues = stageValuesOf(boardLeads)

export const leadCounts = {
  all: leads.filter((lead) => !lead.archived).length,
}
