import {
  ChatCircleIcon,
  DotsThreeIcon,
  InfoIcon,
  ListNumbersIcon,
} from '@phosphor-icons/react'
import { Alert, AlertTitle } from '@tc96/ui/alert'
import { Button } from '@tc96/ui/button'
import { propertyIcons } from '@tc96/ui/lib/vocabulary'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/ui/menu'
import {
  FinanceAmountField,
  FinanceStageField,
  FinanceTextField,
  FinanceToneTextField,
} from '../finance-fields'
import {
  financeChargeAppearance,
  financeChargeStatuses,
  formatFinanceDay,
} from '../finance-options'
import { createReceivablesSelectionActions } from '../finance-selection-actions'
import type {
  FinanceChargeStatus,
  FinanceReceivable,
  FinanceReceivableColumnId,
  FinanceReceivableSort,
  FinanceReceivableView,
} from '../types'
import {
  type FinanceDefinition,
  type FinanceFieldContext,
  type FinanceStageOption,
  financeField,
  financeFixedStages,
} from './definition'

const field = financeField<FinanceReceivable>

const providerCharges: readonly FinanceChargeStatus[] = [
  'amount_mismatch',
  'paid_after_cancel',
]

const stagesForCharge = (
  item: FinanceReceivable,
  stages: readonly FinanceStageOption[],
) =>
  stages.filter(
    (stage) =>
      !providerCharges.some((charge) => charge === stage.id) ||
      stage.id === item.charge,
  )

export const financeReceivableColumns: readonly FinanceReceivableColumnId[] = [
  'title',
  'installment',
  'amount',
  'due',
  'lastContact',
  'charge',
]

function ChargeField({
  context,
  item,
  label,
}: Readonly<{
  context: FinanceFieldContext
  item: FinanceReceivable
  label: string
}>) {
  const { labels, locale } = context
  if (!item.charge && !item.chargeFailedOn)
    return <span className="text-muted-foreground">{labels.noCharge}</span>
  return (
    <span className="flex min-w-0 flex-wrap items-center gap-2">
      {item.charge ? (
        <FinanceStageField
          context={context}
          label={label}
          options={stagesForCharge(item, context.stages)}
          record={item}
          value={item.charge}
        />
      ) : null}
      {item.chargeFailedOn ? (
        <span
          className="text-destructive-foreground"
          data-slot="finance-charge-failed"
        >
          {labels.chargeFailed(formatFinanceDay(item.chargeFailedOn, locale))}
        </span>
      ) : null}
    </span>
  )
}

function RowActions({
  context,
  item,
}: Readonly<{ context: FinanceFieldContext; item: FinanceReceivable }>) {
  const { labels, onContact, onIssueCharge, onMarkCollected, onReissueCharge } =
    context
  return (
    <Menu>
      <MenuTrigger
        aria-label={labels.rowActions(item.title)}
        render={<Button size="icon-sm" type="button" variant="ghost" />}
      >
        <DotsThreeIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        {onContact ? (
          <MenuItem
            disabled={!item.canContact}
            onClick={() => onContact(item.id)}
          >
            <span className="grid">
              <span>{labels.contact}</span>
              {item.canContact ? null : (
                <span className="text-muted-foreground">{labels.noPhone}</span>
              )}
            </span>
          </MenuItem>
        ) : null}
        {onMarkCollected ? (
          <MenuItem onClick={() => onMarkCollected([item.id])}>
            {labels.markCollected}
          </MenuItem>
        ) : null}
        {onIssueCharge && item.chargeAction === 'issue' ? (
          <MenuItem onClick={() => onIssueCharge(item.id)}>
            {labels.issueCharge}
          </MenuItem>
        ) : null}
        {onReissueCharge && item.chargeAction === 'reissue' ? (
          <MenuItem onClick={() => onReissueCharge(item.id)}>
            {labels.reissueCharge}
          </MenuItem>
        ) : null}
      </MenuPopup>
    </Menu>
  )
}

export const financeReceivableDefinition: FinanceDefinition<
  FinanceReceivable,
  FinanceReceivableColumnId,
  FinanceReceivableView,
  FinanceReceivableSort
> = {
  canSelect: ({ onExportSelected, onMarkCollected }) =>
    Boolean(onExportSelected || onMarkCollected),
  columns: financeReceivableColumns,
  context: 'receivables',
  defaultVisibleColumns: financeReceivableColumns,
  fields: {
    amount: field(
      propertyIcons.amount,
      140,
      (item) => item.amountCents,
      (item, context, label) => (
        <FinanceAmountField
          cents={item.amountCents}
          context={context}
          label={label}
        />
      ),
    ),
    charge: field(
      propertyIcons.charge,
      260,
      (item) => item.charge,
      (item, context, label) => (
        <ChargeField context={context} item={item} label={label} />
      ),
      { interactive: true, skeleton: 'badge' },
    ),
    due: field(
      propertyIcons.due,
      160,
      (item) => item.due.label,
      (item) => <FinanceToneTextField value={item.due} />,
    ),
    installment: field(
      ListNumbersIcon,
      260,
      (item) => item.installment,
      (item) => <FinanceTextField value={item.installment} />,
    ),
    lastContact: field(
      ChatCircleIcon,
      150,
      (item) => item.lastContact,
      (item) => <FinanceTextField value={item.lastContact} />,
    ),
  },
  getStageId: (item) => item.charge,
  hasRowActions: ({
    onContact,
    onIssueCharge,
    onMarkCollected,
    onReissueCharge,
  }) =>
    Boolean(onContact || onIssueCharge || onMarkCollected || onReissueCharge),
  labels: (labels) => labels.contexts.receivables,
  notice: ({ extras, labels }) =>
    extras.truncated ? (
      <Alert variant="info">
        <InfoIcon aria-hidden="true" />
        <AlertTitle>{labels.truncated}</AlertTitle>
      </Alert>
    ) : null,
  rowActions: (item, context) => <RowActions context={context} item={item} />,
  selectionActions: createReceivablesSelectionActions,
  settingsColumns: ['installment', 'amount', 'due', 'lastContact', 'charge'],
  sorts: ['due', 'amount'],
  stageColumn: 'charge',
  stages: ({ labels }) =>
    financeFixedStages(
      financeChargeStatuses,
      labels.chargeStatuses,
      financeChargeAppearance,
    ),
  views: ['all'],
}
