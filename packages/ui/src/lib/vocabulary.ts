import {
  ArchiveIcon,
  ArrowDownLeftIcon,
  ArrowsLeftRightIcon,
  ArrowUpRightIcon,
  BankIcon,
  BarcodeIcon,
  BuildingsIcon,
  CalendarBlankIcon,
  CalendarDotsIcon,
  CalendarIcon,
  CellSignalHighIcon,
  CellSignalLowIcon,
  CellSignalMediumIcon,
  ChartPieSliceIcon,
  ChatCircleTextIcon,
  CheckCircleIcon,
  CircleDashedIcon,
  CircleHalfIcon,
  CircleIcon,
  ClockCountdownIcon,
  ClockCounterClockwiseIcon,
  ColumnsIcon,
  CreditCardIcon,
  CubeIcon,
  CurrencyCircleDollarIcon,
  EnvelopeSimpleIcon,
  EyeIcon,
  FileIcon,
  FileTextIcon,
  FolderSimpleIcon,
  FunnelIcon,
  GavelIcon,
  GridFourIcon,
  GridNineIcon,
  HandCoinsIcon,
  HashIcon,
  InvoiceIcon,
  LinkIcon,
  MapPinIcon,
  MinusIcon,
  MoneyIcon,
  PackageIcon,
  PhoneIcon,
  PixLogoIcon,
  ProhibitIcon,
  RadioButtonIcon,
  ReceiptIcon,
  RobotIcon,
  RowsIcon,
  ShapesIcon,
  SignpostIcon,
  SortAscendingIcon,
  SquaresFourIcon,
  StackIcon,
  TableIcon,
  TagIcon,
  TextTIcon,
  TreeStructureIcon,
  UserCircleIcon,
  UserIcon,
  UserPlusIcon,
  UsersIcon,
  UsersThreeIcon,
  VaultIcon,
  VideoCameraIcon,
  WalletIcon,
  WarningCircleIcon,
  WaveformIcon,
  WebhooksLogoIcon,
  WhatsappLogoIcon,
  XCircleIcon,
  type IconWeight,
} from '@phosphor-icons/react'
import {
  type PropertyTone,
  propertyToneColor,
} from '@tc96/ui/lib/property-tone'
import type { ComponentType, SVGProps } from 'react'

export type { PropertyTone }

export interface VocabularyRegister {}

export type Registered<
  TKey extends string,
  TDefault extends string,
> = VocabularyRegister extends Record<TKey, infer TValue extends string>
  ? TValue
  : TDefault

export type VocabularyIcon = ComponentType<
  SVGProps<SVGSVGElement> & { weight?: IconWeight }
>

export interface VocabularyAppearance {
  icon: VocabularyIcon
  tone: PropertyTone
  weight?: IconWeight
}

export type DefaultStatusCategory =
  | 'backlog'
  | 'blocked'
  | 'canceled'
  | 'done'
  | 'in-progress'
  | 'in-review'
  | 'todo'

export type StatusCategory = Registered<'statusCategory', DefaultStatusCategory>

export const statusCategories: readonly StatusCategory[] = [
  'backlog',
  'todo',
  'in-progress',
  'in-review',
  'done',
  'canceled',
  'blocked',
]

export const statusAppearance = {
  backlog: { icon: CircleDashedIcon, tone: 'neutral' },
  blocked: { icon: ProhibitIcon, tone: 'danger' },
  canceled: { icon: XCircleIcon, tone: 'neutral' },
  done: { icon: CheckCircleIcon, tone: 'teal' },
  'in-progress': { icon: CircleHalfIcon, tone: 'purple' },
  'in-review': { icon: ChartPieSliceIcon, tone: 'warning' },
  todo: { icon: CircleIcon, tone: 'neutral' },
} as const satisfies Record<StatusCategory, VocabularyAppearance>

export function statusColor(category: StatusCategory): string {
  return propertyToneColor[statusAppearance[category].tone]
}

const textTone: Partial<Record<PropertyTone, PropertyTone>> = {
  teal: 'success',
}

export function statusTextColor(category: StatusCategory): string {
  const { tone } = statusAppearance[category]
  return propertyToneColor[textTone[tone] ?? tone]
}

export type DefaultDomainState =
  | 'active'
  | 'closed'
  | 'defaulting'
  | 'divergent'
  | 'draft'
  | 'drafting'
  | 'expired'
  | 'failed'
  | 'filed'
  | 'inactive'
  | 'lost'
  | 'noAction'
  | 'off'
  | 'open'
  | 'overdue'
  | 'paid'
  | 'pending'
  | 'proposed'
  | 'prospect'
  | 'published'
  | 'reconciled'
  | 'refunded'
  | 'renegotiated'
  | 'signed'
  | 'won'

export type DomainState = Registered<'domainState', DefaultDomainState>

export const domainStateCategory = {
  active: 'in-progress',
  closed: 'done',
  defaulting: 'blocked',
  divergent: 'blocked',
  draft: 'backlog',
  drafting: 'in-progress',
  expired: 'blocked',
  failed: 'blocked',
  filed: 'done',
  inactive: 'canceled',
  lost: 'blocked',
  noAction: 'canceled',
  off: 'canceled',
  open: 'todo',
  overdue: 'blocked',
  paid: 'done',
  pending: 'todo',
  proposed: 'backlog',
  prospect: 'backlog',
  published: 'done',
  reconciled: 'done',
  refunded: 'canceled',
  renegotiated: 'in-review',
  signed: 'done',
  won: 'done',
} as const satisfies Record<DomainState, StatusCategory>

export const domainStates = Object.keys(domainStateCategory) as DomainState[]


function isDomainState(
  value: StatusCategory | DomainState,
): value is DomainState {
  return value in domainStateCategory
}

function categoryOf(value: StatusCategory | DomainState): StatusCategory {
  return isDomainState(value) ? domainStateCategory[value] : value
}

export const domainStateAppearance = Object.fromEntries(
  domainStates.map((state): [string, VocabularyAppearance] => [
    state,
    statusAppearance[domainStateCategory[state]],
  ]),
) as Record<DomainState, VocabularyAppearance>

export function defineStatusAppearance<const TValue extends string>(
  categories: Readonly<Record<TValue, StatusCategory | DomainState>>,
): Record<TValue, VocabularyAppearance> {
  return Object.fromEntries(
    Object.entries<StatusCategory | DomainState>(categories).map(
      ([value, category]): [string, VocabularyAppearance] => [
        value,
        statusAppearance[categoryOf(category)],
      ],
    ),
  ) as Record<TValue, VocabularyAppearance>
}

export type Direction = 'in' | 'none' | 'out'

export const directionAppearance = {
  in: { icon: ArrowDownLeftIcon, tone: 'success' },
  none: { icon: ArrowsLeftRightIcon, tone: 'neutral' },
  out: { icon: ArrowUpRightIcon, tone: 'danger' },
} as const satisfies Record<Direction, VocabularyAppearance>

export type PaymentMethod = 'boleto' | 'card' | 'pix'

export const paymentMethodIcons = {
  boleto: BarcodeIcon,
  card: CreditCardIcon,
  pix: PixLogoIcon,
} as const satisfies Record<PaymentMethod, VocabularyIcon>

export type AccountType = 'bank' | 'cash' | 'credit_card' | 'other'

export const accountTypes: readonly AccountType[] = [
  'bank',
  'cash',
  'credit_card',
  'other',
]

export const accountTypeIcons = {
  bank: BankIcon,
  cash: MoneyIcon,
  credit_card: CreditCardIcon,
  other: VaultIcon,
} as const satisfies Record<AccountType, VocabularyIcon>

export type DefaultPriorityLevel = 'high' | 'low' | 'medium' | 'none' | 'urgent'

export type PriorityLevel = Registered<'priorityLevel', DefaultPriorityLevel>

export const priorityLevels: readonly PriorityLevel[] = [
  'urgent',
  'high',
  'medium',
  'low',
  'none',
]

export const priorityAppearance = {
  high: { icon: CellSignalHighIcon, tone: 'warning', weight: 'fill' },
  low: { icon: CellSignalLowIcon, tone: 'neutral', weight: 'fill' },
  medium: { icon: CellSignalMediumIcon, tone: 'info', weight: 'fill' },
  none: { icon: MinusIcon, tone: 'neutral' },
  urgent: { icon: WarningCircleIcon, tone: 'danger', weight: 'fill' },
} as const satisfies Record<PriorityLevel, VocabularyAppearance>

export const priorityRank = {
  high: 3,
  low: 1,
  medium: 2,
  none: 0,
  urgent: 4,
} as const satisfies Record<PriorityLevel, number>

export function definePriorityAppearance<const TValue extends string>(
  levels: Readonly<Record<TValue, PriorityLevel>>,
): Record<TValue, VocabularyAppearance> {
  return Object.fromEntries(
    Object.entries<PriorityLevel>(levels).map(
      ([value, level]): [string, VocabularyAppearance] => [
        value,
        priorityAppearance[level],
      ],
    ),
  ) as Record<TValue, VocabularyAppearance>
}

export type AttachmentType = 'audio' | 'doc' | 'link' | 'pdf'

export type ReferencePropertyKind = 'account' | 'product' | 'record'

export const propertyIcons = {
  account: BankIcon,
  amount: CurrencyCircleDollarIcon,
  balance: WalletIcon,
  case: GavelIcon,
  category: FolderSimpleIcon,
  client: UsersIcon,
  contract: FileTextIcon,
  costCenter: TreeStructureIcon,
  date: CalendarDotsIcon,
  charge: InvoiceIcon,
  due: ClockCountdownIcon,
  dateRange: CalendarIcon,
  email: EnvelopeSimpleIcon,
  empty: CircleDashedIcon,
  feeType: ReceiptIcon,
  link: LinkIcon,
  location: MapPinIcon,
  meeting: UsersThreeIcon,
  method: HandCoinsIcon,
  person: UserIcon,
  personAdd: UserPlusIcon,
  phase: SignpostIcon,
  phone: PhoneIcon,
  priority: CellSignalHighIcon,
  schedule: CalendarBlankIcon,
  status: RadioButtonIcon,
  tags: TagIcon,
  type: ShapesIcon,
  video: VideoCameraIcon,
} as const satisfies Record<string, VocabularyIcon>

export type PropertyIconKey = keyof typeof propertyIcons

export const viewSettingsIcons = {
  archive: ArchiveIcon,
  calendar: CalendarDotsIcon,
  columns: ColumnsIcon,
  density: RowsIcon,
  eye: EyeIcon,
  filter: FunnelIcon,
  gallery: SquaresFourIcon,
  grid: GridNineIcon,
  group: StackIcon,
  kanban: GridFourIcon,
  list: RowsIcon,
  number: HashIcon,
  project: CubeIcon,
  recent: ClockCounterClockwiseIcon,
  sort: SortAscendingIcon,
  table: TableIcon,
  tag: TagIcon,
  text: TextTIcon,
  user: UserIcon,
  userCircle: UserCircleIcon,
} as const satisfies Record<string, VocabularyIcon>

export type ViewSettingsIconKey = keyof typeof viewSettingsIcons

export const activityIcons = {
  automation: RobotIcon,
  calendar: CalendarDotsIcon,
  comment: ChatCircleTextIcon,
  email: EnvelopeSimpleIcon,
  webhook: WebhooksLogoIcon,
  whatsapp: WhatsappLogoIcon,
} as const satisfies Record<string, VocabularyIcon>

export type ActivityIconKey = keyof typeof activityIcons

export const referenceKindIcons = {
  account: BuildingsIcon,
  product: PackageIcon,
  record: CubeIcon,
} as const satisfies Record<ReferencePropertyKind, VocabularyIcon>

export const attachmentTypeAppearance = {
  audio: { icon: WaveformIcon, tone: 'warning' },
  doc: { icon: FileIcon, tone: 'info' },
  link: { icon: LinkIcon, tone: 'neutral' },
  pdf: { icon: FileTextIcon, tone: 'danger' },
} as const satisfies Record<AttachmentType, VocabularyAppearance>

export type PropertyLabelKey =
  | 'account'
  | 'amount'
  | 'balance'
  | 'case'
  | 'category'
  | 'charge'
  | 'client'
  | 'contract'
  | 'costCenter'
  | 'createdAt'
  | 'due'
  | 'dueDate'
  | 'entryKind'
  | 'feeType'
  | 'lawsuit'
  | 'matter'
  | 'method'
  | 'owner'
  | 'phase'
  | 'priority'
  | 'stage'
  | 'status'
  | 'tags'
  | 'type'

export type AccountRole = 'counterpart' | 'destination' | 'origin'

export type ViewSettingsLabelKey =
  | 'anyValue'
  | 'clearFilters'
  | 'columns'
  | 'density'
  | 'display'
  | 'filterCount'
  | 'filters'
  | 'groupBy'
  | 'noGrouping'
  | 'organizeBy'
  | 'properties'
  | 'reset'
  | 'savePreference'
  | 'showAllColumns'
  | 'showSubRecords'
  | 'sortBy'
  | 'sortDescending'

export type ViewStatusLabelKey =
  | 'empty'
  | 'emptyColumn'
  | 'emptyFiltered'
  | 'emptyGroup'
  | 'errorDescription'
  | 'errorTitle'
  | 'loadingAppointment'
  | 'loadingCard'
  | 'loadingItem'
  | 'loadingRow'
  | 'retry'

export type ViewSwitcherLabelKey =
  | 'create'
  | 'delete'
  | 'duplicate'
  | 'empty'
  | 'modified'
  | 'options'
  | 'rename'
  | 'savedViews'
  | 'search'
  | 'searchPlaceholder'
  | 'trigger'
  | 'update'

export type CollectionLabelKey =
  | 'actions'
  | 'clearSelection'
  | 'collapseGroup'
  | 'collapseRecord'
  | 'create'
  | 'expandGroup'
  | 'expandRecord'
  | 'firstPage'
  | 'lastPage'
  | 'nextPage'
  | 'noGroupValue'
  | 'openRecord'
  | 'pageRange'
  | 'pageSize'
  | 'pagination'
  | 'previousPage'
  | 'recordActions'
  | 'reorderCancel'
  | 'reorderColumn'
  | 'reorderDrop'
  | 'reorderHandle'
  | 'reorderInstructions'
  | 'reorderOver'
  | 'reorderStart'
  | 'search'
  | 'selectAll'
  | 'selectRecord'
  | 'selectionActions'
  | 'toolbar'

export type CollectionCountLabelKey = 'selectedCount' | 'viewCount'

export type ViewLayoutLabelKey =
  | 'calendar'
  | 'datagrid'
  | 'datatable'
  | 'gallery'
  | 'kanban'
  | 'list'

export type ViewDensityLabelKey = 'comfortable' | 'compact' | 'medium'

export interface CountLabel {
  one: string
  other: string
}

export interface VocabularyLabels {
  accountRole: Record<AccountRole, (account: string) => string>
  accountType: Record<AccountType, string>
  collection: Record<CollectionLabelKey, string>
  collectionCount: Record<CollectionCountLabelKey, CountLabel>
  emptyValue: {
    display: (property: string) => string
    placeholder: (property: string) => string
  }
  paymentMethod: Record<PaymentMethod, string>
  priority: Record<PriorityLevel, string>
  property: Record<PropertyLabelKey, string>
  state: Record<DomainState, string>
  status: Record<StatusCategory, string>
  viewDensity: Record<ViewDensityLabelKey, string>
  viewLayout: Record<ViewLayoutLabelKey, string>
  viewSettings: Record<ViewSettingsLabelKey, string>
  viewStatus: Record<ViewStatusLabelKey, string>
  viewSwitcher: Record<ViewSwitcherLabelKey, string>
}

export const ptBRVocabularyLabels: VocabularyLabels = {
  accountRole: {
    counterpart: (account) => `${account} de contrapartida`,
    destination: (account) => `${account} de destino`,
    origin: (account) => `${account} de origem`,
  },
  accountType: {
    bank: 'Banco',
    cash: 'Caixa',
    credit_card: 'Cartão de crédito',
    other: 'Outra',
  },
  collection: {
    actions: 'Ações',
    clearSelection: 'Limpar seleção',
    collapseGroup: 'Recolher {group}',
    collapseRecord: 'Recolher {label}',
    create: 'Novo',
    expandGroup: 'Expandir {group}',
    expandRecord: 'Expandir {label}',
    firstPage: 'Primeira página',
    lastPage: 'Última página',
    nextPage: 'Próxima página',
    noGroupValue: 'Sem {grouping}',
    openRecord: 'Abrir {label}',
    pageRange: '{first}–{last} de {total}',
    pageSize: 'Linhas por página',
    pagination: 'Paginação',
    previousPage: 'Página anterior',
    recordActions: 'Ações de {label}',
    reorderCancel: 'Movimento de {label} cancelado.',
    reorderColumn: 'Reordenar',
    reorderDrop: 'Soltou {label} na posição {position} de {total}.',
    reorderHandle: 'Arrastar para reordenar {label}',
    reorderInstructions:
      'Pressione espaço para pegar o item, use as setas para mover, espaço para soltar e Esc para cancelar.',
    reorderOver: '{label} sobre a posição {position} de {total}.',
    reorderStart: 'Pegou {label} na posição {position} de {total}.',
    search: 'Buscar',
    selectAll: 'Selecionar todos',
    selectRecord: 'Selecionar {label}',
    selectionActions: 'Ações dos itens selecionados',
    toolbar: 'Controles da coleção',
  },
  collectionCount: {
    selectedCount: {
      one: '{count} selecionado',
      other: '{count} selecionados',
    },
    viewCount: {
      one: '{label}, {count} registro',
      other: '{label}, {count} registros',
    },
  },
  emptyValue: {
    display: (property) => `Sem ${property.toLocaleLowerCase('pt-BR')}`,
    placeholder: (property) => `Escolher ${property.toLocaleLowerCase('pt-BR')}`,
  },
  paymentMethod: { boleto: 'Boleto', card: 'Cartão', pix: 'Pix' },
  priority: {
    high: 'Alta',
    low: 'Baixa',
    medium: 'Média',
    none: 'Sem prioridade',
    urgent: 'Urgente',
  },
  property: {
    account: 'Conta',
    amount: 'Valor',
    balance: 'Saldo',
    case: 'Caso ou processo',
    category: 'Categoria',
    charge: 'Cobrança',
    client: 'Cliente',
    contract: 'Contrato',
    costCenter: 'Centro de custo',
    createdAt: 'Criado em',
    due: 'Vencimento',
    dueDate: 'Prazo',
    entryKind: 'Tipo de lançamento',
    feeType: 'Tipo de honorário',
    lawsuit: 'Processo',
    matter: 'Caso',
    method: 'Forma de pagamento',
    owner: 'Responsável',
    phase: 'Fase',
    priority: 'Prioridade',
    stage: 'Etapa',
    status: 'Status',
    tags: 'Tags',
    type: 'Tipo',
  },
  state: {
    active: 'Ativo',
    closed: 'Encerrado',
    defaulting: 'Inadimplente',
    divergent: 'Divergente',
    draft: 'Rascunho',
    drafting: 'Em elaboração',
    expired: 'Expirado',
    failed: 'Falhou',
    filed: 'Protocolado',
    inactive: 'Inativo',
    lost: 'Perdido',
    noAction: 'Sem providência',
    off: 'Desligado',
    open: 'Em aberto',
    overdue: 'Vencido',
    paid: 'Pago',
    pending: 'Pendente',
    proposed: 'Proposto',
    prospect: 'Prospecto',
    published: 'Publicado',
    reconciled: 'Conciliada',
    refunded: 'Estornado',
    renegotiated: 'Renegociado',
    signed: 'Assinado',
    won: 'Ganho',
  },
  status: {
    backlog: 'Backlog',
    blocked: 'Bloqueado',
    canceled: 'Cancelado',
    done: 'Concluído',
    'in-progress': 'Em andamento',
    'in-review': 'Em revisão',
    todo: 'A fazer',
  },
  viewDensity: {
    comfortable: 'Confortável',
    compact: 'Compacta',
    medium: 'Padrão',
  },
  viewLayout: {
    calendar: 'Calendário',
    datagrid: 'Grade de dados',
    datatable: 'Tabela',
    gallery: 'Galeria',
    kanban: 'Kanban',
    list: 'Lista',
  },
  viewSettings: {
    anyValue: 'Qualquer',
    clearFilters: 'Limpar filtros',
    columns: 'Colunas',
    density: 'Altura das linhas',
    display: 'Exibição',
    filterCount: '{label} ({count})',
    filters: 'Filtrado por',
    groupBy: 'Agrupamento',
    noGrouping: 'Sem agrupamento',
    organizeBy: 'Organizado por',
    properties: 'Propriedades',
    reset: 'Redefinir',
    savePreference: 'Salvar preferência',
    showAllColumns: 'Mostrar todas',
    showSubRecords: 'Mostrar sub-registros',
    sortBy: 'Ordenação',
    sortDescending: 'Ordem decrescente',
  },
  viewStatus: {
    empty: 'Nenhum registro para exibir.',
    emptyColumn: 'Nenhum item nesta coluna.',
    emptyFiltered: 'Nenhum registro corresponde aos filtros.',
    emptyGroup: 'Nenhum item neste grupo.',
    errorDescription: 'Verifique sua conexão e tente novamente.',
    errorTitle: 'Não foi possível carregar os registros.',
    loadingAppointment: 'Carregando compromisso',
    loadingCard: 'Carregando card',
    loadingItem: 'Carregando registro',
    loadingRow: 'Carregando linha',
    retry: 'Tentar novamente',
  },
  viewSwitcher: {
    create: 'Nova visualização',
    delete: 'Excluir',
    duplicate: 'Duplicar',
    empty: 'Nenhuma visualização encontrada.',
    modified: '{label} (alterada)',
    options: 'Opções de {label}',
    rename: 'Renomear',
    savedViews: 'Visualizações salvas',
    search: 'Buscar visualização',
    searchPlaceholder: 'Buscar…',
    trigger: 'Visualizações',
    update: 'Atualizar {label}',
  },
}

export const enVocabularyLabels: VocabularyLabels = {
  accountRole: {
    counterpart: (account) => `Counterpart ${account.toLocaleLowerCase('en')}`,
    destination: (account) => `Destination ${account.toLocaleLowerCase('en')}`,
    origin: (account) => `Source ${account.toLocaleLowerCase('en')}`,
  },
  accountType: {
    bank: 'Bank',
    cash: 'Cash',
    credit_card: 'Credit card',
    other: 'Other',
  },
  collection: {
    actions: 'Actions',
    clearSelection: 'Clear selection',
    collapseGroup: 'Collapse {group}',
    collapseRecord: 'Collapse {label}',
    create: 'New',
    expandGroup: 'Expand {group}',
    expandRecord: 'Expand {label}',
    firstPage: 'First page',
    lastPage: 'Last page',
    nextPage: 'Next page',
    noGroupValue: 'No {grouping}',
    openRecord: 'Open {label}',
    pageRange: '{first}–{last} of {total}',
    pageSize: 'Rows per page',
    pagination: 'Pagination',
    previousPage: 'Previous page',
    recordActions: 'Actions for {label}',
    reorderCancel: 'Move of {label} canceled.',
    reorderColumn: 'Reorder',
    reorderDrop: 'Dropped {label} at position {position} of {total}.',
    reorderHandle: 'Drag to reorder {label}',
    reorderInstructions:
      'Press space to pick the item up, use the arrow keys to move it, space to drop it and Esc to cancel.',
    reorderOver: '{label} over position {position} of {total}.',
    reorderStart: 'Picked up {label} at position {position} of {total}.',
    search: 'Search',
    selectAll: 'Select all',
    selectRecord: 'Select {label}',
    selectionActions: 'Selected items actions',
    toolbar: 'Collection controls',
  },
  collectionCount: {
    selectedCount: {
      one: '{count} selected',
      other: '{count} selected',
    },
    viewCount: {
      one: '{label}, {count} record',
      other: '{label}, {count} records',
    },
  },
  emptyValue: {
    display: (property) => `No ${property.toLocaleLowerCase('en')}`,
    placeholder: (property) => `Choose ${property.toLocaleLowerCase('en')}`,
  },
  paymentMethod: { boleto: 'Boleto', card: 'Card', pix: 'Pix' },
  priority: {
    high: 'High',
    low: 'Low',
    medium: 'Medium',
    none: 'No priority',
    urgent: 'Urgent',
  },
  property: {
    account: 'Account',
    amount: 'Amount',
    balance: 'Balance',
    case: 'Case or lawsuit',
    category: 'Category',
    charge: 'Charge',
    client: 'Client',
    contract: 'Contract',
    costCenter: 'Cost center',
    createdAt: 'Created',
    due: 'Payment due',
    dueDate: 'Due date',
    entryKind: 'Entry type',
    feeType: 'Fee type',
    lawsuit: 'Lawsuit',
    matter: 'Matter',
    method: 'Payment method',
    owner: 'Owner',
    phase: 'Phase',
    priority: 'Priority',
    stage: 'Stage',
    status: 'Status',
    tags: 'Tags',
    type: 'Type',
  },
  state: {
    active: 'Active',
    closed: 'Closed',
    defaulting: 'Defaulting',
    divergent: 'Divergent',
    draft: 'Draft',
    drafting: 'Drafting',
    expired: 'Expired',
    failed: 'Failed',
    filed: 'Filed',
    inactive: 'Inactive',
    lost: 'Lost',
    noAction: 'No action',
    off: 'Off',
    open: 'Open',
    overdue: 'Overdue',
    paid: 'Paid',
    pending: 'Pending',
    proposed: 'Proposed',
    prospect: 'Prospect',
    published: 'Published',
    reconciled: 'Reconciled',
    refunded: 'Refunded',
    renegotiated: 'Renegotiated',
    signed: 'Signed',
    won: 'Won',
  },
  status: {
    backlog: 'Backlog',
    blocked: 'Blocked',
    canceled: 'Canceled',
    done: 'Done',
    'in-progress': 'In progress',
    'in-review': 'In review',
    todo: 'To do',
  },
  viewDensity: {
    comfortable: 'Comfortable',
    compact: 'Compact',
    medium: 'Default',
  },
  viewLayout: {
    calendar: 'Calendar',
    datagrid: 'Data grid',
    datatable: 'Table',
    gallery: 'Gallery',
    kanban: 'Kanban',
    list: 'List',
  },
  viewSettings: {
    anyValue: 'Any',
    clearFilters: 'Clear filters',
    columns: 'Columns',
    density: 'Row height',
    display: 'Display',
    filterCount: '{label} ({count})',
    filters: 'Filtered by',
    groupBy: 'Grouping',
    noGrouping: 'No grouping',
    organizeBy: 'Organized by',
    properties: 'Properties',
    reset: 'Reset',
    savePreference: 'Save preference',
    showAllColumns: 'Show all',
    showSubRecords: 'Show sub-records',
    sortBy: 'Sorting',
    sortDescending: 'Descending order',
  },
  viewStatus: {
    empty: 'No records to show.',
    emptyColumn: 'No items in this column.',
    emptyFiltered: 'No records match the filters.',
    emptyGroup: 'No items in this group.',
    errorDescription: 'Check your connection and try again.',
    errorTitle: 'Could not load the records.',
    loadingAppointment: 'Loading appointment',
    loadingCard: 'Loading card',
    loadingItem: 'Loading record',
    loadingRow: 'Loading row',
    retry: 'Try again',
  },
  viewSwitcher: {
    create: 'New view',
    delete: 'Delete',
    duplicate: 'Duplicate',
    empty: 'No views found.',
    modified: '{label} (edited)',
    options: '{label} options',
    rename: 'Rename',
    savedViews: 'Saved views',
    search: 'Search views',
    searchPlaceholder: 'Search…',
    trigger: 'Views',
    update: 'Update {label}',
  },
}

export const statusLabels = ptBRVocabularyLabels.status

export const priorityLabels = ptBRVocabularyLabels.priority

export const propertyLabels = ptBRVocabularyLabels.property

export const stateLabels = ptBRVocabularyLabels.state

export const paymentMethodLabels = ptBRVocabularyLabels.paymentMethod

export const accountRoleLabels = ptBRVocabularyLabels.accountRole

export const accountTypeLabels = ptBRVocabularyLabels.accountType

export const emptyValueLabels = ptBRVocabularyLabels.emptyValue

export const viewSettingsLabels = ptBRVocabularyLabels.viewSettings

export const viewStatusLabels = ptBRVocabularyLabels.viewStatus

export interface VocabularyOption<TValue extends string = string>
  extends VocabularyAppearance {
  label: string
  value: TValue
}

export function createVocabularyOptions<TValue extends string>(
  values: readonly TValue[],
  appearance: Readonly<Record<TValue, VocabularyAppearance>>,
  labels: Readonly<Record<TValue, string>>,
): VocabularyOption<TValue>[] {
  return values.map((value) => ({
    ...appearance[value],
    label: labels[value],
    value,
  }))
}

export function createStatusOptions<TValue extends StatusCategory>(
  values: readonly TValue[],
  labels: Readonly<Record<TValue, string>> = statusLabels,
): VocabularyOption<TValue>[] {
  return createVocabularyOptions(values, statusAppearance, labels)
}

export function createPriorityOptions<TValue extends PriorityLevel>(
  values: readonly TValue[],
  labels: Readonly<Record<TValue, string>> = priorityLabels,
): VocabularyOption<TValue>[] {
  return createVocabularyOptions(values, priorityAppearance, labels)
}
