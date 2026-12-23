import {
  defineRecordDialog,
  ptBRPropertyLabels,
  RecordDialogForm,
} from '@tc96/ui/web'
import type { CardDetails } from '../../api/cards.ts'
import type { Account, Card } from '../../domain/types.ts'

const brands = ['Visa', 'Mastercard', 'Elo', 'American Express', 'Hipercard']

const cardSchema = defineRecordDialog({
  defaults: [
    'brand',
    'lastFour',
    'limitCents',
    'closingDay',
    'dueDay',
    'payingAccountId',
  ],
  headline: {
    title: {
      label: 'Nome do cartão',
      placeholder: 'Nome do cartão',
      required: true,
    },
  },
  key: 'card',
  properties: [
    {
      id: 'brand',
      kind: 'select',
      label: 'Bandeira',
      options: brands.map((brand) => ({ label: brand, value: brand })),
      required: true,
    },
    {
      id: 'lastFour',
      kind: 'text',
      label: 'Últimos 4 dígitos',
      pattern: '^\\d{4}$',
      placeholder: 'Informar dígitos',
      required: true,
    },
    {
      id: 'limitCents',
      kind: 'money',
      label: 'Limite',
      min: 1,
      required: true,
    },
    {
      id: 'closingDay',
      kind: 'number',
      label: 'Fecha no dia',
      max: 28,
      min: 1,
      placeholder: '1 a 28',
      required: true,
    },
    {
      id: 'dueDay',
      kind: 'number',
      label: 'Vence no dia',
      max: 28,
      min: 1,
      placeholder: '1 a 28',
      required: true,
    },
    {
      id: 'payingAccountId',
      kind: 'select',
      label: 'Conta que paga',
      required: true,
    },
  ],
  texts: {
    cancel: 'Cancelar',
    close: 'Fechar',
    emptyValue: 'Sem {property}',
    issues: {
      invalid: 'Informe um número válido.',
      pattern: 'Informe 4 dígitos.',
      range: 'Fora do intervalo aceito (dias vão de 1 a 28).',
      required: 'Preencha este campo.',
    },
    saveFailed: 'Não foi possível salvar o cartão. Tente de novo.',
    submit: 'Criar cartão',
    submitting: 'Salvando…',
    title: 'Novo cartão',
    titleRequired: 'Informe o nome do cartão.',
  },
})

interface CardDialogProps {
  accounts: readonly Account[]
  /** The card being edited; without it, the dialog creates one. */
  card?: Card
  onOpenChange: (open: boolean) => void
  onSave: (details: CardDetails) => Promise<unknown>
  open: boolean
}

export function CardDialog({
  accounts,
  card,
  onOpenChange,
  onSave,
  open,
}: Readonly<CardDialogProps>) {
  return (
    <RecordDialogForm
      defaultValues={
        card
          ? {
              brand: card.brand,
              closingDay: card.closingDay,
              dueDay: card.dueDay,
              lastFour: card.lastFour,
              limitCents: card.limitCents,
              payingAccountId: card.payingAccountId,
              title: card.name,
            }
          : { payingAccountId: accounts[0]?.id ?? null }
      }
      displayLabels={ptBRPropertyLabels}
      layout="row"
      locale="pt-BR"
      onCreate={async (values) => {
        // The dialog only submits once every required value is filled.
        await onSave({
          brand: values.brand ?? '',
          closingDay: values.closingDay ?? 0,
          dueDay: values.dueDay ?? 0,
          lastFour: values.lastFour ?? '',
          limitCents: values.limitCents ?? 0,
          name: values.title,
          payingAccountId: values.payingAccountId ?? '',
        })
      }}
      onOpenChange={onOpenChange}
      open={open}
      options={{
        payingAccountId: accounts.map(({ id, name }) => ({
          label: name,
          value: id,
        })),
      }}
      schema={cardSchema}
      texts={card ? { submit: 'Salvar', title: 'Editar cartão' } : undefined}
    />
  )
}
