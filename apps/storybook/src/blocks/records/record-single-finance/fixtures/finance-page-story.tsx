import {
  DotsThreeIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import {
  RecordSingleFinance1,
  type RecordSingleFinance1Props,
  RecordSingleFinance2,
  type RecordSingleFinance2Props,
  RecordSingleFinance3,
  type RecordSingleFinance3Props,
} from '@tc96/blocks/records/record-single'
import { recordGroupIcons } from '@tc96/blocks/records/shared/record-group/icons'
import { FinanceWidget4 } from '@tc96/blocks/widgets/finance-widget/finance-widget-4'
import { FinanceWidget9 } from '@tc96/blocks/widgets/finance-widget/finance-widget-9'
import { formatAmount } from '@tc96/core/helpers/format'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { Widget } from '@tc96/patterns/widgets/shared/widget'
import { widgetTextClassName } from '@tc96/patterns/widgets/shared/widget-scale'
import { Button } from '@tc96/primitives/button'
import { directionAppearance } from '@tc96/primitives/lib/vocabulary'
import { Separator } from '@tc96/primitives/separator'
import { useState } from 'react'
import {
  type PageArgs,
  RecordSingleCanvas,
  useRecordSingle,
} from '../../shared/record-single/record-single-story.tsx'
import { useRecordActivity } from '../../shared/record-single/use-record-activity.ts'
import { FeesWidget } from './fees-widget.tsx'
import { amountFormat, contractNumber } from './finance-record-data.ts'
import {
  feesSummary,
  installmentsOf,
  paidValues,
  settlementActivity,
} from './record-single-finance-1.ts'
import { PaymentReferences } from './payment-references.tsx'
import { paymentSplit, refund } from './record-single-finance-2.ts'
import { balanceHistory } from './record-single-finance-3.ts'
import {
  financeWidget4Labels,
  financeWidget9Labels,
} from '@tc96/locales/pt-BR/blocks/widgets/finance-widget'
import { recordSingleFinance3Schemas } from '@tc96/blocks/records/record-single-finance/record-single-finance-3'
import { withTexts } from '@tc96/core/texts'
import { recordSingleFinance3Texts } from '@tc96/locales/pt-BR/blocks/records/record-single-finance'

const recordSingleFinance3SchemasPtBr = withTexts(
  recordSingleFinance3Schemas,
  recordSingleFinance3Texts,
)

const { movements } = recordSingleFinance3SchemasPtBr.groups

const { boleto: BoletoIcon, pix: PixIcon } = recordGroupIcons

const movementIcons = {
  received: directionAppearance.in.icon,
  transfer: directionAppearance.out.icon,
}

const contractActions = [
  {
    icon: FileTextIcon,
    id: 'contract',
    label: `Abrir contrato ${contractNumber}`,
  },
  { icon: DownloadSimpleIcon, id: 'export', label: 'Exportar parcelas' },
]

const recalculateAction = {
  icon: recordGroupIcons.reissue,
  id: 'recalculate',
  label: 'Recalcular encargos',
}

const receivedActions = [
  { icon: EnvelopeSimpleIcon, id: 'receipt', label: 'Enviar recibo' },
  { icon: DownloadSimpleIcon, id: 'export', label: 'Exportar comprovante' },
]

const useFinancePage = (record: string, args: object) =>
  useRecordActivity(record, useRecordSingle(args as PageArgs))

const withActivity = (
  { activities = [], activityValue }: PageArgs,
  activity: ReturnType<typeof settlementActivity>,
) => {
  const people = activityValue?.filters.actor ?? []
  if (people.length > 0 && !people.includes(activity.actor.id))
    return activities
  return activityValue?.sort === 'oldest'
    ? [...activities, activity]
    : [activity, ...activities]
}

const changeProperties = (page: PageArgs, changes: object) =>
  page.onPropertiesChange?.(
    { ...page.properties, ...changes } as never,
    { id: 'status' } as never,
  )

function FeesCommands({
  onCharge,
  onPay,
  onUpdate,
  updated,
}: Readonly<{
  onCharge: (method: 'boleto' | 'pix') => void
  onPay: () => void
  onUpdate: () => void
  updated: boolean
}>) {
  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      <Button className="flex-auto max-sm:px-2" onClick={onPay} size="sm">
        Registrar pagamento
      </Button>
      {updated ? (
        <>
          <Button
            aria-label="Gerar boleto"
            className="flex-auto max-sm:px-2"
            onClick={() => onCharge('boleto')}
            size="sm"
            variant="secondary"
          >
            <BoletoIcon aria-hidden="true" className="max-sm:hidden" />
            Boleto
          </Button>
          <Button
            aria-label="Cobrar por Pix"
            className="flex-auto max-sm:px-2"
            onClick={() => onCharge('pix')}
            size="sm"
            variant="secondary"
          >
            <PixIcon aria-hidden="true" className="max-sm:hidden" />
            Pix
          </Button>
        </>
      ) : (
        <Button
          className="flex-auto max-sm:px-2"
          onClick={onUpdate}
          size="sm"
          variant="secondary"
        >
          Atualizar encargos
        </Button>
      )}
    </div>
  )
}

export function EntryPage(args: Readonly<RecordSingleFinance1Props>) {
  const page = useFinancePage('entry', args)
  const [title, setTitle] = useState(args.title)
  const settled = page.properties?.status === 'settled'
  const [updated, setUpdated] = useState(false)
  const pay = () =>
    changeProperties(page, { status: 'settled', ...paidValues(updated) })

  return (
    <RecordSingleCanvas
      block={RecordSingleFinance1}
      props={{
        ...page,
        activities: settled
          ? withActivity(page, settlementActivity(updated))
          : page.activities,
        attention: page.attention?.filter(
          ({ id }) => id !== 'overdue' || !settled,
        ),
        groups: {
          ...page.groups,
          installments: installmentsOf(settled),
        },
        onAttentionAction: (id: string, action: string) => {
          if (action === 'pay') pay()
          page.onAttentionAction?.(id, action)
        },
        onItemAction: (group: string, id: string, action: string) => {
          if (id === 'installment-4' && action === 'settle') pay()
          args.onItemAction?.(group as 'installments', id, action)
        },
        onTitleChange: (next: string) => {
          setTitle(next)
          args.onTitleChange?.(next)
        },
        title,
        summary: (
          <FeesWidget
            {...feesSummary(settled, updated)}
            action={
              page.pending ? undefined : (
                <RecordGroupActionMenu
                  icon={DotsThreeIcon}
                  items={
                    updated && !settled
                      ? [recalculateAction, ...contractActions]
                      : contractActions
                  }
                  label="Opções dos honorários"
                  onSelect={(id) => args.onMoreAction?.(id)}
                />
              )
            }
            footer={
              settled ? undefined : (
                <FeesCommands
                  onCharge={(method) => args.onMoreAction?.(method)}
                  onPay={pay}
                  onUpdate={() => setUpdated(true)}
                  updated={updated}
                />
              )
            }
            pending={page.pending}
          />
        ),
      }}
    />
  )
}

export function PaymentPage(args: Readonly<RecordSingleFinance2Props>) {
  const page = useFinancePage('payment', args)
  const refunded = page.properties?.status === 'refunded'

  return (
    <RecordSingleCanvas
      block={RecordSingleFinance2}
      props={{
        ...page,
        attention: refunded ? [] : page.attention,
        groups: refunded ? { ...page.groups, refund } : page.groups,
        moreActions: args.moreActions?.filter(
          ({ id }) => id !== 'refund' || !refunded,
        ),
        onMoreAction: (id: string) => {
          if (id === 'refund') changeProperties(page, { status: 'refunded' })
          args.onMoreAction?.(id)
        },
        summary: refunded ? (
          <Widget title="Referente a">
            <PaymentReferences />
          </Widget>
        ) : (
          <FinanceWidget4
            action={
              page.pending ? undefined : (
                <RecordGroupActionMenu
                  icon={DotsThreeIcon}
                  items={receivedActions}
                  label="Opções do valor recebido"
                  onSelect={(id) => args.onMoreAction?.(id)}
                />
              )
            }
            labels={financeWidget4Labels}
            locale="pt-BR"
            pending={page.pending}
            segments={[
              { id: 'net', label: 'Líquido', value: paymentSplit.net },
              { id: 'fee', label: 'Taxa', value: paymentSplit.fee },
            ]}
            title="Valor recebido"
          >
            <StatList
              stats={[
                {
                  id: 'net',
                  label: 'Líquido',
                  value: formatAmount(paymentSplit.net, amountFormat),
                },
                {
                  id: 'fee',
                  label: 'Taxa do cartão',
                  value: formatAmount(paymentSplit.fee, amountFormat),
                },
              ]}
            />
            <Separator />
            <div className="grid gap-1">
              <p className={widgetTextClassName.label}>Referente a</p>
              <PaymentReferences />
            </div>
          </FinanceWidget4>
        ),
      }}
    />
  )
}

export function ClientMoneyPage(args: Readonly<RecordSingleFinance3Props>) {
  const page = useFinancePage('client-money', args)
  const balance = balanceHistory.at(-1)?.value ?? 0

  return (
    <RecordSingleCanvas
      block={RecordSingleFinance3}
      props={{
        ...page,
        summary: (
          <FinanceWidget9
            action={
              page.pending ? undefined : (
                <RecordGroupActionMenu
                  icon={PlusIcon}
                  items={movements.add.items.map((item) => ({
                    ...item,
                    icon: movementIcons[item.id],
                  }))}
                  label={movements.labels.add}
                  onSelect={(kind) => args.onAdd?.('movements', kind)}
                />
              )
            }
            data={balanceHistory}
            format={amountFormat}
            labels={{
              ...financeWidget9Labels,
              change: 'nos últimos 6 meses',
              chart: 'Saldo por mês',
            }}
            pending={page.pending}
            title="Saldo em custódia"
            value={balance}
          />
        ),
      }}
    />
  )
}
