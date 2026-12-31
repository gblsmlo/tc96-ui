import { InfoIcon, WarningIcon } from '@phosphor-icons/react'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  recordDialogFinance8Labels,
  recordDialogFinance9Labels,
  recordDialogFinanceDisplayLabels,
  recordDialogFinanceLabels,
} from '@tc96/locales/pt-BR/blocks/records/record-dialog-finance'
import {
  Amount,
  RecordDialogForm,
  RecordGroup,
  RecordGroupRow,
  type RecordPropertyRawValue,
  RecordPropertyValue,
} from '@tc96/patterns'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { householdExpenseCategories } from './fixtures/household.ts'
import {
  incomeAccounts,
  incomeCases,
  incomeCategories,
  incomeClients,
  incomeContracts,
  incomeCostCenters,
  incomeOwners,
  incomeSchema,
  incomeValues,
} from './fixtures/record-dialog-finance-1.ts'
import {
  caseExpenseAccounts,
  caseExpenseCase,
  caseExpenseCategories,
  caseExpenseCostCenters,
  caseExpenseSchema,
  caseExpenseToday,
} from './fixtures/record-dialog-finance-2.ts'
import {
  alvaraAccounts,
  alvaraDivision,
  alvaraDivisionSchema,
  alvaraLawsuit,
  alvaraPayers,
  alvaraReimbursedDivision,
  alvaraSchema,
  alvaraToday,
  alvaraValues,
} from './fixtures/record-dialog-finance-3.ts'
import {
  clientMoneyAccounts,
  clientMoneyCases,
  clientMoneyClients,
  clientMoneyOwners,
  clientMoneySchema,
  clientMoneyToday,
  clientMoneyValues,
} from './fixtures/record-dialog-finance-4.ts'
import {
  paymentSchema,
  paymentToday,
  paymentValues,
} from './fixtures/record-dialog-finance-5.ts'
import {
  adjustmentAccounts,
  adjustmentCategories,
  adjustmentEntries,
  adjustmentSchema,
  adjustmentToday,
  adjustmentValues,
} from './fixtures/record-dialog-finance-6.ts'
import {
  transferCategories,
  transferDestinations,
  transferOrigins,
  transferSchema,
  transferToday,
  transferValues,
} from './fixtures/record-dialog-finance-7.ts'
import {
  expenseSchema,
  expenseValues,
  houseExpense,
  ownExpense,
} from './fixtures/record-dialog-finance-8.ts'
import {
  agreementPeople,
  agreementSchema,
  agreementValues,
} from './fixtures/record-dialog-finance-9.ts'

/** The dialogs that record money: an entry, an expense, a court payout, a payment, a transfer or the agreement of a house. */
const meta = preview.meta({
  args: {
    layout: 'row',
    onCreate: fn(),
    onOpenChange: fn(),
    open: true,
    variant: 'plain',
  },
  component: RecordDialogForm,
  parameters: { controls: { disable: true }, layout: 'padded' },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Dialog',
})

/** For the revenue of a law firm, in steps, tied to a contract or to a case, with the fee type once there is a contract. */
export const RecordDialogFinance1 = meta.story({
  args: {
    defaultValues: incomeValues,
    options: {
      accountId: incomeAccounts,
      caseId: incomeCases,
      categoryId: incomeCategories,
      clientId: incomeClients,
      contractId: incomeContracts,
      costCenterId: incomeCostCenters,
      ownerId: incomeOwners,
    },
    schema: incomeSchema,
    validate: ({ caseId, contractId }) =>
      caseId || contractId
        ? null
        : { caseId: recordDialogFinanceLabels.anchor },
  },
  name: 'RecordDialogFinance1',
})

/** For an expense paid for one case, which the client may reimburse, with its receipts attached. */
export const RecordDialogFinance2 = meta.story({
  args: {
    defaultValues: { accountId: 'itau', dueOn: caseExpenseToday },
    displayLabels: recordDialogFinanceDisplayLabels,
    options: {
      accountId: caseExpenseAccounts,
      categoryId: caseExpenseCategories,
      costCenterId: caseExpenseCostCenters,
    },
    schema: caseExpenseSchema,
    titleAncestor: caseExpenseCase,
    today: caseExpenseToday,
  },
  name: 'RecordDialogFinance2',
})

const isAnswered = (values: Readonly<Record<string, unknown>>) =>
  Object.entries(alvaraValues).every(([id, value]) => values[id] === value)

/** For a court payout whose last step shows the split the app calculated, which the person adjusts before confirming. */
export const RecordDialogFinance3 = meta.story({
  args: {
    defaultValues: alvaraValues,
    options: { accountId: alvaraAccounts, sucumbenciaPayerId: alvaraPayers },
    schema: alvaraSchema,
    submitDisabled: (values) => !isAnswered(values),
    titleAncestor: alvaraLawsuit,
    today: alvaraToday,
  },
  name: 'RecordDialogFinance3',
  render: function Render(args) {
    const [division, setDivision] =
      useState<Readonly<Record<string, RecordPropertyRawValue>>>(alvaraDivision)

    return (
      <RecordDialogForm {...args}>
        {(values) => (
          <RecordGroup
            collapsible={false}
            loading={!isAnswered(values)}
            loadingLabel={recordDialogFinanceLabels.division.loading}
            title={recordDialogFinanceLabels.division.heading}
          >
            {isAnswered(values)
              ? alvaraDivisionSchema.properties.map((property) => (
                  <RecordGroupRow key={property.id} label={property.label}>
                    <RecordPropertyValue
                      labels={{
                        select: {
                          emptyOption:
                            recordDialogFinanceLabels.division.noReimbursement,
                        },
                      }}
                      onValueChange={(value) => {
                        if (property.id !== 'reimbursement')
                          setDivision({ ...division, [property.id]: value })
                        else if (value) setDivision(alvaraReimbursedDivision)
                        else setDivision(alvaraDivision)
                      }}
                      property={property}
                      value={division[property.id] ?? null}
                      variant="plain"
                    />
                  </RecordGroupRow>
                ))
              : null}
          </RecordGroup>
        )}
      </RecordDialogForm>
    )
  },
})

/** For money received that belongs to a client, kept apart from the revenue of the firm. */
export const RecordDialogFinance4 = meta.story({
  args: {
    defaultValues: clientMoneyValues,
    options: {
      accountId: clientMoneyAccounts,
      caseId: clientMoneyCases,
      clientId: clientMoneyClients,
      ownerId: clientMoneyOwners,
    },
    schema: clientMoneySchema,
    today: clientMoneyToday,
  },
  name: 'RecordDialogFinance4',
})

/** For a payment noted by hand, which asks for the end of the card only when it was paid by card. */
export const RecordDialogFinance5 = meta.story({
  args: {
    defaultValues: paymentValues,
    schema: paymentSchema,
    today: paymentToday,
  },
  name: 'RecordDialogFinance5',
})

/** For a line that corrects the statement of an account, with its reason and the entry it answers to. */
export const RecordDialogFinance6 = meta.story({
  args: {
    defaultValues: adjustmentValues,
    options: {
      accountId: adjustmentAccounts,
      categoryId: adjustmentCategories,
      entryId: adjustmentEntries,
    },
    schema: adjustmentSchema,
    today: adjustmentToday,
  },
  name: 'RecordDialogFinance6',
})

/** For a transfer between two accounts of the same owner, with the amount as the title of the dialog. */
export const RecordDialogFinance7 = meta.story({
  args: {
    defaultValues: transferValues,
    options: {
      accountId: transferOrigins,
      categoryId: transferCategories,
      counterpartAccountId: transferDestinations,
    },
    schema: transferSchema,
    today: transferToday,
    validate: ({ accountId, counterpartAccountId }) =>
      counterpartAccountId && accountId === counterpartAccountId
        ? { counterpartAccountId: recordDialogFinanceLabels.sameAccount }
        : null,
  },
  name: 'RecordDialogFinance7',
})

/** For an expense noted with two answers, how much and what for, which says what is still free and what each person of the house pays. */
export const RecordDialogFinance8 = meta.story({
  args: {
    children: ({ amountCents, owner }) => {
      if (amountCents !== expenseValues.amountCents) return null
      const { leftCents, parts } = owner === 'house' ? houseExpense : ownExpense
      return (
        <Stack gap="1">
          <Stack
            align="start"
            direction="row"
            gap="2"
            render={<p />}
            role="status"
          >
            <InfoIcon
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            />
            <Text size="sm">
              {recordDialogFinance8Labels.left.replace(
                '{amount}',
                formatAmount(leftCents / 100, {
                  currency: 'BRL',
                  locale: 'pt-BR',
                }),
              )}
            </Text>
          </Stack>
          {parts.length > 0 ? (
            <Text foreground="muted" render={<p />} role="status" size="sm">
              {parts
                .map((part) =>
                  recordDialogFinance8Labels.part
                    .replace('{name}', part.name)
                    .replace(
                      '{amount}',
                      formatAmount(part.amountCents / 100, {
                        currency: 'BRL',
                        locale: 'pt-BR',
                      }),
                    ),
                )
                .join(' · ')}
            </Text>
          ) : null}
        </Stack>
      )
    },
    defaultValues: expenseValues,
    options: { categoryId: householdExpenseCategories },
    schema: expenseSchema,
    submitDisabled: ({ amountCents, categoryId }) =>
      !amountCents || !categoryId,
  },
  name: 'RecordDialogFinance8',
})

const missingPercent = (values: Readonly<Record<string, unknown>>) =>
  values.mode === 'custom'
    ? agreementPeople.reduce(
        (missing, { id }) => missing - (Number(values[`part-${id}`]) || 0),
        100,
      )
    : 0

const isIncomeKnown = (values: Readonly<Record<string, unknown>>) =>
  values.mode !== 'income' ||
  agreementPeople.every(
    ({ id, incomeCents }) => values[`income-${id}`] === incomeCents,
  )

/** For the way a house splits its expenses, in equal parts, by income or by parts the people choose, with what each one pays of every hundred. */
export const RecordDialogFinance9 = meta.story({
  args: {
    children: (values) => {
      const missing = missingPercent(values)
      if (missing !== 0)
        return (
          <Stack
            align="start"
            direction="row"
            gap="2"
            render={<p />}
            role="status"
          >
            <WarningIcon
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-warning-foreground"
            />
            <Text size="sm">
              {recordDialogFinance9Labels[
                missing > 0 ? 'missing' : 'over'
              ].replace(
                '{percent}',
                formatAmount(Math.abs(missing) / 100, {
                  locale: 'pt-BR',
                  maximumFractionDigits: 0,
                  style: 'percent',
                }),
              )}
            </Text>
          </Stack>
        )
      if (!isIncomeKnown(values)) return null
      const title = recordDialogFinance9Labels.result.replace(
        '{amount}',
        formatAmount(100, {
          currency: 'BRL',
          locale: 'pt-BR',
          maximumFractionDigits: 0,
        }),
      )
      return (
        <Stack
          aria-label={title}
          className="mt-2 border-t py-4"
          gap="3"
          render={<section />}
        >
          <Text render={<p />} size="sm" weight="medium">
            {title}
          </Text>
          <Stack className="min-h-40" gap="1" render={<ul />}>
            {agreementPeople.map((person) => {
              const agreedShare =
                values.mode === 'income'
                  ? person.incomeShare
                  : person.equalShare
              const share =
                values.mode === 'custom'
                  ? Number(values[`part-${person.id}`])
                  : agreedShare
              return (
                <Stack
                  align="center"
                  className="min-h-11 basis-0 rounded-lg bg-secondary px-4 text-secondary-foreground"
                  direction="row"
                  gap="4"
                  justify="between"
                  key={person.id}
                  render={<li />}
                  style={{ flexGrow: share }}
                >
                  <Text foreground="inherit" size="sm" truncate weight="medium">
                    {person.name}
                  </Text>
                  <Text foreground="inherit" size="sm">
                    <Amount
                      format={{
                        currency: 'BRL',
                        maximumFractionDigits: 0,
                        style: 'currency',
                      }}
                      value={share}
                    />
                  </Text>
                </Stack>
              )
            })}
          </Stack>
        </Stack>
      )
    },
    defaultValues: agreementValues,
    schema: agreementSchema,
    submitDisabled: (values) =>
      missingPercent(values) !== 0 || !isIncomeKnown(values),
  },
  name: 'RecordDialogFinance9',
})
