/** The words of this product, shared by its pages. */

import type {
  AccountType,
  CategoryDirection,
  InviteStatus,
  InvoiceStatus,
  OrganizationKind,
  Role,
  SplitMode,
  TransactionKind,
  TransactionStatus,
  WorkspaceKind,
} from './domain/types.ts'

export const organizationKindLabels: Record<OrganizationKind, string> = {
  family: 'Família',
  solo: 'Solo',
}

export const workspaceKindLabels: Record<WorkspaceKind, string> = {
  home: 'Casa',
  separate: 'Separada',
}

export const roleLabels: Record<Role, string> = {
  member: 'Membro',
  owner: 'Responsável',
  viewer: 'Leitura',
}

export const inviteStatusLabels: Record<InviteStatus, string> = {
  accepted: 'Aceito',
  expired: 'Expirado',
  pending: 'Pendente',
  revoked: 'Cancelado',
}

export const splitModeLabels: Record<SplitMode, string> = {
  equal: 'Partes iguais',
  income: 'Proporcional à renda',
}

export const accountTypeLabels: Record<AccountType, string> = {
  cash: 'Carteira',
  checking: 'Conta corrente',
  investment: 'Investimento',
  savings: 'Poupança',
}

export const categoryDirectionLabels: Record<CategoryDirection, string> = {
  expense: 'Despesa',
  income: 'Receita',
}

export const transactionKindLabels: Record<TransactionKind, string> = {
  expense: 'Despesa',
  income: 'Receita',
  invoice_payment: 'Pagamento de fatura',
  transfer: 'Transferência',
}

export const transactionStatusLabels: Record<TransactionStatus, string> = {
  expected: 'Previsto',
  settled: 'Efetivado',
}

export const invoiceStatusLabels: Record<InvoiceStatus, string> = {
  closed: 'Fechada',
  future: 'Futura',
  open: 'Aberta',
  overdue: 'Vencida',
  paid: 'Paga',
  partial: 'Paga em parte',
}
