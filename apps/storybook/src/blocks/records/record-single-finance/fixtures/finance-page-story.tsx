import {
  CheckCircleIcon,
  DotsThreeIcon,
  DownloadSimpleIcon,
  FileTextIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import {
  RecordSingleFinance1,
  type RecordSingleFinance1Props,
} from '@tc96/blocks/records/record-single-finance/record-single-finance-1'
import {
  RecordSingleFinance2,
  type RecordSingleFinance2Props,
} from '@tc96/blocks/records/record-single-finance/record-single-finance-2'
import {
  RecordSingleFinance3,
  type RecordSingleFinance3Props,
} from '@tc96/blocks/records/record-single-finance/record-single-finance-3'
import { FinanceWidget3 } from '@tc96/blocks/widgets/finance-widget/finance-widget-3'
import { FinanceWidget4 } from '@tc96/blocks/widgets/finance-widget/finance-widget-4'
import { FinanceWidget9 } from '@tc96/blocks/widgets/finance-widget/finance-widget-9'
import { formatAmount } from '@tc96/core/helpers/format'
import { RecordGroupActionMenu } from '@tc96/patterns/record-group/composition/record-group-action-menu/record-group-action-menu'
import { StatList } from '@tc96/patterns/widgets/shared/stat-list'
import { Button } from '@tc96/primitives/button'
import { directionAppearance } from '@tc96/primitives/lib/vocabulary'
import { useState } from 'react'
import { financeWidget3PtBr } from '../../../widgets/finance-widget/fixtures/finance-widget-3-texts.ts'
import { financeWidget4PtBr } from '../../../widgets/finance-widget/fixtures/finance-widget-4-texts.ts'
import { financeWidget9PtBr } from '../../../widgets/finance-widget/fixtures/finance-widget-9-texts.ts'
import {
  type PageArgs,
  RecordSingleCanvas,
  useRecordSingle,
} from '../../shared/record-single/record-single-story.tsx'
import { useRecordActivity } from '../../shared/record-single/use-record-activity.ts'
import { amountFormat, contractNumber } from './finance-record-data.ts'
import {
  contractStatuses,
  installmentsOf,
  movementsOf,
} from './record-single-finance-1.ts'
import { paymentSplit, refund } from './record-single-finance-2.ts'
import { balanceHistory } from './record-single-finance-3.ts'
import { recordSingleFinance3SchemasPtBr } from './record-single-finance-3-texts.ts'

const { movements } = recordSingleFinance3SchemasPtBr.groups

const movementIcons = {
  received: directionAppearance.in.icon,
  transfer: directionAppearance.out.icon,
}

const contractActions = [
  { icon: CheckCircleIcon, id: 'settle', label: 'Registrar pagamento' },
  {
    icon: FileTextIcon,
    id: 'contract',
    label: `Abrir contrato ${contractNumber}`,
  },
  { icon: DownloadSimpleIcon, id: 'export', label: 'Exportar parcelas' },
]

const useFinancePage = (record: string, args: object) =>
  useRecordActivity(record, useRecordSingle(args as PageArgs))

const changeProperties = (page: PageArgs, changes: object) =>
  page.onPropertiesChange?.(
    { ...page.properties, ...changes } as never,
    { id: 'status' } as never,
  )

export function EntryPage(args: Readonly<RecordSingleFinance1Props>) {
  const page = useFinancePage('entry', args)
  const [title, setTitle] = useState(args.title)
  const settled = page.properties?.status === 'settled'
  const pay = () => changeProperties(page, { status: 'settled' })

  return (
    <RecordSingleCanvas
      block={RecordSingleFinance1}
      props={{
        ...page,
        attention: settled ? [] : page.attention,
        groups: {
          ...page.groups,
          installments: installmentsOf(settled),
          movements: movementsOf(settled),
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
          <FinanceWidget3
            action={
              page.pending ? undefined : (
                <RecordGroupActionMenu
                  icon={DotsThreeIcon}
                  items={contractActions.filter(
                    ({ id }) => id !== 'settle' || !settled,
                  )}
                  label="Opções dos honorários"
                  onSelect={(id) => {
                    if (id === 'settle') pay()
                    args.onMoreAction?.(id)
                  }}
                />
              )
            }
            format={amountFormat}
            labels={{
              ...financeWidget3PtBr.labels,
              count: (count) =>
                count === 1 ? '1 parcela' : `${count} parcelas`,
              total: 'no contrato',
            }}
            pending={page.pending}
            statuses={contractStatuses(settled)}
            title="Honorários"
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
        summary: refunded ? undefined : (
          <FinanceWidget4
            action={
              page.pending ? undefined : (
                <Button
                  onClick={() => args.onMoreAction?.('receipt')}
                  size="sm"
                >
                  Enviar recibo
                </Button>
              )
            }
            labels={financeWidget4PtBr.labels}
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
            labels={financeWidget9PtBr.labels}
            pending={page.pending}
            title="Saldo em custódia"
            value={balance}
          />
        ),
      }}
    />
  )
}
