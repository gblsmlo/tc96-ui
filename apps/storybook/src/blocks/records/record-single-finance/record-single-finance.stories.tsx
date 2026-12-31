import {
  ArrowBendUpLeftIcon,
  ArrowUpIcon,
  AtIcon,
  DotsThreeIcon,
  PlusIcon,
} from '@phosphor-icons/react'
import { getInitials } from '@tc96/core/helpers/initials'
import { formatAmount } from '@tc96/core/helpers/format'
import { recordSingleLabels } from '@tc96/locales/pt-BR/blocks/records/shared/record-single'
import {
  recordSingleFinance1Labels,
  recordSingleFinance2Labels,
  recordSingleFinance3Labels,
  recordSingleFinance3Texts,
} from '@tc96/locales/pt-BR/blocks/records/record-single-finance'
import {
  type ActivityCommentEntry,
  ActivityComposer,
  type ActivityDefinition,
  type ActivityEntry,
  ActivityFeed,
  ActivityItem,
  type ActivityValue,
  Amount,
  AreaChart,
  Composer,
  ComposerActionGroup,
  ComposerActions,
  ComposerInput,
  ComposerItem,
  ComposerList,
  ComposerPopup,
  ComposerSubmit,
  type ComposerValue,
  defaultActivityValue,
  EditableText,
  getComposerText,
  RecordGroupActionMenu,
  RecordGroupItem,
  RecordGroupView,
  RecordProperties,
  RichTextEditor,
  SingleShell,
  SingleShellSections,
  StatList,
  useComposerContext,
  Widget,
} from '@tc96/patterns'
import { Avatar, AvatarFallback, AvatarImage } from '@tc96/primitives/avatar'
import { Button } from '@tc96/primitives/button'
import { paymentMethodIcons } from '@tc96/primitives/lib/vocabulary'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Separator } from '@tc96/primitives/separator'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { type KeyboardEvent, type Ref, useRef, useState } from 'react'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  activityMentions,
  activityNow,
  activityPeople,
  activitySeenAt,
  activityViewer,
  clientItems,
  clientSchema,
  recordOptions,
  recordSchema,
} from './fixtures/finance-page.ts'
import {
  entryActivityEntries,
  entryActivitySchema,
  entryAttentionItems,
  entryAttentionSchema,
  entryCaseItems,
  entryCaseSchema,
  entryChargeSchema,
  entryChargeValue,
  entryDocumentsItems,
  entryDocumentsSchema,
  entryExpectedItems,
  entryExpectedSchema,
  entryFees,
  entryIcons,
  entryInstallmentsItems,
  entryInstallmentsSchema,
  entryMoreActions,
  entryNotes,
  entryOptions,
  entryProperties,
  entryRecordValue,
  entrySchema,
  entrySettlements,
  entryTitle,
  feesActions,
  paidInstallment,
  paidWithCharges,
  recalculateAction,
} from './fixtures/record-single-finance-1.ts'
import {
  paymentActivityEntries,
  paymentActivitySchema,
  paymentAttentionItems,
  paymentAttentionSchema,
  paymentDocumentsItems,
  paymentDocumentsSchema,
  paymentIcons,
  paymentMoreActions,
  paymentNotes,
  paymentOptions,
  paymentProperties,
  paymentRecordValue,
  paymentReferences,
  paymentRefundSchema,
  paymentRefundValue,
  paymentSchema,
  paymentSplit,
  paymentSubtitle,
  paymentTitle,
  paymentTransactionSchema,
  paymentTransactionValue,
  receivedActions,
} from './fixtures/record-single-finance-2.tsx'
import {
  clientMoneyActivityEntries,
  clientMoneyActivitySchema,
  clientMoneyAttentionItems,
  clientMoneyAttentionSchema,
  clientMoneyBalanceHistory,
  clientMoneyCasesItems,
  clientMoneyCasesSchema,
  clientMoneyDocumentsItems,
  clientMoneyDocumentsSchema,
  clientMoneyIcons,
  clientMoneyMoreActions,
  clientMoneyMovementsItems,
  clientMoneyMovementsSchema,
  clientMoneyNotes,
  clientMoneyOptions,
  clientMoneyProperties,
  clientMoneyRecordValue,
  clientMoneySchema,
  clientMoneySubtitle,
  clientMoneyTitle,
  movementActions,
} from './fixtures/record-single-finance-3.ts'

/** The whole page of one record: its properties, what waits for the person, the activity and, at the side, what is linked to it. */
const meta = preview.meta({
  component: SingleShell,
  decorators: [
    (Story) => (
      <Stack className="h-dvh" gap="0" render={<main />}>
        <ScrollArea className="min-h-0 flex-1">
          <Story />
        </ScrollArea>
      </Stack>
    ),
  ],
  parameters: {
    controls: { disable: true },
    docs: { source: { inlineLimit: 700 } },
    layout: 'fullscreen',
  },
  tags: ['!autodocs'],
  title: 'Blocks/Records/Record Single',
})

const blurOnEnter = (event: KeyboardEvent<HTMLElement>) => {
  if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
  event.preventDefault()
  if (event.target instanceof HTMLElement) event.target.blur()
}

function EntryTitle() {
  const [title, setTitle] = useState(entryTitle)
  return (
    <Text
      className="min-w-0 flex-1"
      family="heading"
      onKeyDown={blurOnEnter}
      render={
        <h1>
          <EditableText
            ariaLabel={recordSingleFinance1Labels.title}
            multiline
            onCommit={(next) => next && setTitle(next)}
            revertWhenEmpty
            size="lg"
            value={title}
          />
        </h1>
      }
      size="2xl"
      tracking="tight"
      weight="semibold"
    />
  )
}

const BoletoIcon = paymentMethodIcons.boleto
const PixIcon = paymentMethodIcons.pix

interface FeesRowsProps {
  rows: readonly {
    amount: number
    color?: string
    detail?: string
    id: string
    label: string
  }[]
}

function FeesRows({ rows }: Readonly<FeesRowsProps>) {
  return (
    <Stack gap="3" render={<ul />}>
      {rows.map(({ amount, color, detail, id, label }) => (
        <Stack
          align="center"
          className="min-w-0"
          direction="row"
          gap="3"
          key={id}
          render={<li />}
        >
          {color ? (
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: color }}
            />
          ) : null}
          <Text className="min-w-0 flex-1" size="sm" truncate>
            {label}
            {detail ? (
              <Text className="ms-2 tabular-nums" foreground="muted" size="xs">
                {detail}
              </Text>
            ) : null}
          </Text>
          <Text className="shrink-0" weight="medium">
            <Amount format={{ currency: 'BRL' }} value={amount} />
          </Text>
        </Stack>
      ))}
    </Stack>
  )
}

interface ShareBarProps {
  parts: readonly { color: string; id: string; label: string; share: number }[]
}

function ShareBar({ parts }: Readonly<ShareBarProps>) {
  return (
    <Stack className="min-w-0 gap-0.5" direction="row" gap="0" render={<ul />}>
      {parts.map(({ color, id, label, share }) => (
        <li
          className="flex flex-col"
          key={id}
          style={{ flex: `${share} 1 0%` }}
        >
          <div className="h-8 border-border/40 border-s ps-2" />
          <div
            aria-hidden="true"
            className="h-7 rounded-md"
            style={{ backgroundColor: color }}
          />
          <span className="sr-only">
            {label}: <Amount format={{ style: 'percent' }} value={share} />
          </span>
        </li>
      ))}
    </Stack>
  )
}

interface EntryFeesProps {
  onPay: () => void
  onUpdate: () => void
  status: keyof typeof entryFees
}

function EntryFees({ onPay, onUpdate, status }: Readonly<EntryFeesProps>) {
  const { due, label, lateCharges, parts } = entryFees[status]
  return (
    <Widget
      action={
        <RecordGroupActionMenu
          icon={DotsThreeIcon}
          items={
            status === 'updated'
              ? [recalculateAction, ...feesActions]
              : feesActions
          }
          label="Opções dos honorários"
          onSelect={() => {}}
        />
      }
      title="Honorários"
    >
      <Amount
        density="comfortable"
        dimFraction
        format={{ currency: 'BRL' }}
        label={label}
        value={due}
      />
      {lateCharges.length > 0 ? <FeesRows rows={lateCharges} /> : null}
      <ShareBar parts={parts} />
      <FeesRows rows={parts} />
      {status === 'settled' ? null : (
        <Stack className="gap-1.5 sm:gap-2" direction="row" gap="0" wrap>
          <Button className="flex-auto max-sm:px-2" onClick={onPay} size="sm">
            Registrar pagamento
          </Button>
          {status === 'updated' ? (
            <>
              <Button
                aria-label="Gerar boleto"
                className="flex-auto max-sm:px-2"
                size="sm"
                variant="secondary"
              >
                <BoletoIcon aria-hidden="true" className="max-sm:hidden" />
                Boleto
              </Button>
              <Button
                aria-label="Cobrar por Pix"
                className="flex-auto max-sm:px-2"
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
        </Stack>
      )}
    </Widget>
  )
}

function PaymentReferences() {
  return (
    <ul aria-label="Referente a">
      {paymentReferences.map(({ href, icon, id, title }) => (
        <li key={id}>
          <RecordGroupItem href={href} leading={icon} title={title} />
        </li>
      ))}
    </ul>
  )
}

function PaymentReceived() {
  return (
    <Widget
      action={
        <RecordGroupActionMenu
          icon={DotsThreeIcon}
          items={receivedActions}
          label="Opções do valor recebido"
          onSelect={() => {}}
        />
      }
      title="Valor recebido"
    >
      <ShareBar parts={paymentSplit} />
      <StatList
        stats={paymentSplit.map(({ amount, id, statLabel }) => ({
          id,
          label: statLabel,
          value: <Amount format={{ currency: 'BRL' }} value={amount} />,
        }))}
      />
      <Separator />
      <Stack gap="1">
        <Text foreground="muted" render={<p />} size="sm">
          Referente a
        </Text>
        <PaymentReferences />
      </Stack>
    </Widget>
  )
}

function ClientMoneyProperties() {
  const [value, setValue] = useState(clientMoneyProperties)
  return (
    <RecordProperties
      ariaLabel={recordSingleLabels.properties}
      icons={clientMoneyIcons}
      onValueChange={setValue}
      options={clientMoneyOptions}
      schema={clientMoneySchema}
      timeZone="America/Sao_Paulo"
      value={value}
    />
  )
}

function CustodyBalance({ onAdd }: Readonly<{ onAdd: () => void }>) {
  return (
    <Widget
      action={
        <RecordGroupActionMenu
          icon={PlusIcon}
          items={movementActions}
          label={recordSingleFinance3Texts.groups.movements.labels.add}
          onSelect={onAdd}
        />
      }
      title="Saldo em custódia"
    >
      <Amount
        density="comfortable"
        dimFraction
        format={{ currency: 'BRL' }}
        value={13900}
      />
      <AreaChart
        ariaLabel="Saldo por mês"
        baseline="data"
        data={clientMoneyBalanceHistory}
        formatValue={(value) =>
          formatAmount(value, { currency: 'BRL', locale: 'pt-BR' })
        }
        height={160}
        series={[
          {
            color: 'var(--chart-1)',
            id: 'balance',
            label: 'Saldo por mês',
            value: (month) => month.value,
          },
        ]}
        showValueAxis={false}
        x={(month) => month.label}
      />
    </Widget>
  )
}

interface RecordHeadingProps {
  subtitle: string
  title: string
}

function RecordHeading({ subtitle, title }: Readonly<RecordHeadingProps>) {
  return (
    <Stack className="min-w-0 flex-1" gap="1">
      <Text
        family="heading"
        render={<h1 />}
        size="2xl"
        tracking="tight"
        weight="semibold"
      >
        {title}
      </Text>
      <Text foreground="muted" render={<p />} size="sm">
        {subtitle}
      </Text>
    </Stack>
  )
}

const focusField = (field: HTMLDivElement | null) => field?.focus()

function MentionButton() {
  const { insertTrigger } = useComposerContext()
  return (
    <Button
      aria-label={recordSingleLabels.mention}
      onClick={() => insertTrigger('@')}
      size="icon-sm"
      variant="ghost"
    >
      <AtIcon aria-hidden="true" />
    </Button>
  )
}

interface CommentFieldProps {
  inputRef?: Ref<HTMLDivElement>
  label: string
  onSend: (body: string) => void
  placeholder: string
}

function CommentField({
  inputRef,
  label,
  onSend,
  placeholder,
}: Readonly<CommentFieldProps>) {
  const [draft, setDraft] = useState<ComposerValue>([])
  return (
    <Composer
      onSubmit={(value) => {
        const body = getComposerText(value).trim()
        if (!body) return
        setDraft([])
        onSend(body)
      }}
      onValueChange={setDraft}
      triggers={[{ character: '@', items: activityMentions }]}
      value={draft}
    >
      <ComposerInput
        aria-label={label}
        placeholder={placeholder}
        ref={inputRef}
      />
      <ComposerPopup>
        <ComposerList>
          {(item) => (
            <ComposerItem key={item.id} value={item}>
              {item.label}
            </ComposerItem>
          )}
        </ComposerList>
      </ComposerPopup>
      <ComposerActions>
        <ComposerActionGroup>
          <MentionButton />
        </ComposerActionGroup>
        <ComposerActionGroup align="end">
          <ComposerSubmit
            render={
              <Button aria-label={recordSingleLabels.commentSubmit} size="icon">
                <ArrowUpIcon aria-hidden="true" />
              </Button>
            }
          />
        </ComposerActionGroup>
      </ComposerActions>
    </Composer>
  )
}

const written = (id: string, body: string): ActivityCommentEntry => ({
  id,
  actor: activityViewer,
  at: activityNow.toISOString(),
  body,
  kind: 'comment',
})

interface RecordActivityProps {
  entries: readonly ActivityEntry[]
  latest?: ActivityEntry
  schema: ActivityDefinition
}

function RecordActivity({
  entries: initialEntries,
  latest,
  schema,
}: Readonly<RecordActivityProps>) {
  const [entries, setEntries] = useState(initialEntries)
  const [readIds, setReadIds] = useState<readonly string[]>([])
  const [seenAt, setSeenAt] = useState(activitySeenAt)
  const [view, setView] = useState<ActivityValue>(defaultActivityValue(schema))
  const [replyingTo, setReplyingTo] = useState<string>()
  const replyTrigger = useRef<HTMLElement>(null)
  const { actor: actors = [], kind: kinds = [] } = view.filters
  const shown = [...(latest ? [latest] : []), ...entries].filter(
    (entry) =>
      (kinds.length === 0 || kinds.includes(entry.kind)) &&
      (actors.length === 0 ||
        ('actor' in entry &&
          'id' in entry.actor &&
          actors.includes(entry.actor.id))),
  )

  return (
    <ActivityFeed
      collapsible
      composer={
        <ActivityComposer
          leading={
            <Avatar aria-hidden="true" size="sm">
              <AvatarImage alt="" src={activityViewer.imageUrl} />
              <AvatarFallback>
                {getInitials(activityViewer.label)}
              </AvatarFallback>
            </Avatar>
          }
        >
          <CommentField
            label={recordSingleLabels.comment}
            onSend={(body) =>
              setEntries((current) => [
                written(`comment-${current.length + 1}`, body),
                ...current,
              ])
            }
            placeholder={recordSingleLabels.commentPlaceholder}
          />
        </ActivityComposer>
      }
      defaultOpen={false}

      entries={view.sort === 'oldest' ? [...shown].reverse() : shown}
      entryActions={(entry) =>
        entry.kind === 'comment' && entries.some(({ id }) => id === entry.id)
          ? [
              {
                id: 'reply',
                icon: ArrowBendUpLeftIcon,
                label: recordSingleLabels.replyTo(entry.actor.label),
              },
            ]
          : undefined
      }
      now={activityNow}
      onEntryAction={(entry, _actionId, { trigger }) => {
        replyTrigger.current = trigger
        setReplyingTo(entry.id)
      }}
      onMarkEntryRead={({ id }) => setReadIds((current) => [...current, id])}
      onMarkRead={() => setSeenAt(activityNow.toISOString())}
      onValueChange={setView}
      people={activityPeople}
      readIds={readIds}
      renderReply={(comment) =>
        replyingTo === comment.id ? (
          <ActivityItem kind="comment" person={activityViewer}>
            <CommentField
              inputRef={focusField}
              label={recordSingleLabels.replyTo(comment.actor.label)}
              onSend={(body) => {
                setEntries((current) =>
                  current.map((entry) =>
                    entry.id === comment.id && entry.kind === 'comment'
                      ? {
                          ...entry,
                          replies: [
                            ...(entry.replies ?? []),
                            {
                              ...written(
                                `${entry.id}-${(entry.replies?.length ?? 0) + 1}`,
                                body,
                              ),
                              verb: 'respondeu',
                            },
                          ],
                        }
                      : entry,
                  ),
                )
                replyTrigger.current?.focus()
                setReplyingTo(undefined)
              }}
              placeholder={recordSingleLabels.replyPlaceholder}
            />
          </ActivityItem>
        ) : undefined
      }
      schema={schema}
      seenAt={seenAt}
      timeZone="America/Sao_Paulo"
      value={view}
      viewerId={activityViewer.id}
    />
  )
}

/** For one entry of the finances: whether the money came in, what is late and the other installments. */
export const RecordSingleFinance1 = meta.story({
  args: {
    'aria-label': entryTitle,
    children: (
      <RichTextEditor
        aria-label={recordSingleFinance1Labels.notes}
        defaultValue={entryNotes}
        onValueChange={fn()}
        placeholder={recordSingleFinance1Labels.notesPlaceholder}
      />
    ),
    header: (
      <Stack align="start" direction="row" gap="3">
        <EntryTitle />
        <RecordGroupActionMenu
          icon={DotsThreeIcon}
          items={entryMoreActions}
          label={recordSingleFinance1Labels.moreActions}
          onSelect={fn()}
        />
      </Stack>
    ),
    sidebar: (
      <>
        <RecordGroupView
          count={false}
          defaultOpen={false}
          onAdd={fn()}
          schema={clientSchema}
          value={clientItems}
          variant="card"
        />
        <RecordGroupView
          count={false}
          defaultOpen={false}
          onAdd={fn()}
          schema={entryCaseSchema}
          value={entryCaseItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          schema={entryChargeSchema}
          slots={{
            contract: (
              <Button
                render={<a href="/contratos/2026-031" />}
                size="sm"
                variant="link"
              >
                2026/031
              </Button>
            ),
          }}
          value={entryChargeValue}
          variant="card"
        />
        <RecordGroupView
          count={false}
          defaultOpen={false}
          onItemOpen={fn()}
          schema={entryExpectedSchema}
          value={entryExpectedItems}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleFinance1',
  render: function Render({ children, sidebar, ...args }) {
    const [value, setValue] = useState(entryProperties)
    const [updated, setUpdated] = useState(false)
    const settled = value.status === 'settled'
    const attention = entryAttentionItems.filter(
      ({ id }) => id !== 'overdue' || !settled,
    )
    const pay = () =>
      setValue({
        ...value,
        ...(updated ? paidWithCharges : {}),
        status: 'settled',
      })
    const fees = (
      <EntryFees
        onPay={pay}
        onUpdate={() => setUpdated(true)}
        status={settled ? 'settled' : updated ? 'updated' : 'overdue'}
      />
    )
    return (
      <SingleShell
        {...args}
        sidebar={
          <>
            <div className="hidden @4xl/page-frame:block">{fees}</div>
            {sidebar}
            <RecordGroupView
              defaultOpen={false}
              icons={entryIcons}
              onItemAction={(id, action) => {
                if (id === 'installment-4' && action === 'settle') pay()
              }}
              onItemOpen={() => {}}
              schema={entryInstallmentsSchema}
              value={entryInstallmentsItems.map((item) =>
                settled && item.id === 'installment-4'
                  ? { ...item, ...paidInstallment }
                  : item,
              )}
              variant="card"
            />
            <RecordGroupView
              defaultOpen={false}
              icons={entryIcons}
              onAdd={() => {}}
              onItemAction={() => {}}
              onItemOpen={() => {}}
              schema={entryDocumentsSchema}
              value={entryDocumentsItems}
              variant="card"
            />
            <RecordGroupView
              defaultOpen={false}
              options={recordOptions}
              schema={recordSchema}
              timeZone="America/Sao_Paulo"
              value={entryRecordValue}
              variant="card"
            />
          </>
        }
      >
        <RecordProperties
          ariaLabel={recordSingleFinance1Labels.properties}
          icons={entryIcons}
          onValueChange={setValue}
          options={entryOptions}
          schema={entrySchema}
          timeZone="America/Sao_Paulo"
          value={value}
        />
        <Separator />
        {children}
        <SingleShellSections>
          <RecordGroupView
            chevron="start"
            count={recordSingleFinance1Labels.attentionCount(attention.length)}
            icons={entryIcons}
            onItemAction={(_id, action) => {
              if (action === 'pay') pay()
            }}
            onItemOpen={() => {}}
            schema={entryAttentionSchema}
            value={attention}
          />
          <div className="@4xl/page-frame:hidden">{fees}</div>
          <RecordActivity
            entries={entryActivityEntries}
            latest={
              settled
                ? entrySettlements[updated ? 'updated' : 'overdue']
                : undefined
            }
            schema={entryActivitySchema}
          />
        </SingleShellSections>
      </SingleShell>
    )
  },
})

/** For one payment: whether it went through, what it paid and the fee it left. */
export const RecordSingleFinance2 = meta.story({
  args: {
    'aria-label': paymentTitle,
    children: (
      <RichTextEditor
        aria-label={recordSingleFinance2Labels.notes}
        defaultValue={paymentNotes}
        onValueChange={fn()}
        placeholder={recordSingleFinance2Labels.notesPlaceholder}
      />
    ),
    header: <RecordHeading subtitle={paymentSubtitle} title={paymentTitle} />,
    sidebar: (
      <>
        <RecordGroupView
          count={false}
          defaultOpen={false}
          onAdd={fn()}
          schema={clientSchema}
          value={clientItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          schema={paymentTransactionSchema}
          value={paymentTransactionValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleFinance2',
  render: function Render({ children, header, sidebar, ...args }) {
    const [value, setValue] = useState(paymentProperties)
    const refunded = value.status === 'refunded'
    const received = refunded ? (
      <Widget title="Referente a">
        <PaymentReferences />
      </Widget>
    ) : (
      <PaymentReceived />
    )
    return (
      <SingleShell
        {...args}
        header={
          <Stack align="start" direction="row" gap="3">
            {header}
            <RecordGroupActionMenu
              icon={DotsThreeIcon}
              items={paymentMoreActions.filter(
                ({ id }) => id !== 'refund' || !refunded,
              )}
              label={recordSingleFinance2Labels.moreActions}
              onSelect={(id) => {
                if (id === 'refund') setValue({ ...value, status: 'refunded' })
              }}
            />
          </Stack>
        }
        sidebar={
          <>
            <div className="hidden @4xl/page-frame:block">{received}</div>
            {sidebar}
            {refunded ? (
              <RecordGroupView
                defaultOpen={false}
                schema={paymentRefundSchema}
                timeZone="America/Sao_Paulo"
                value={paymentRefundValue}
                variant="card"
              />
            ) : null}
            <RecordGroupView
              defaultOpen={false}
              icons={paymentIcons}
              onAdd={() => {}}
              onItemOpen={() => {}}
              schema={paymentDocumentsSchema}
              value={paymentDocumentsItems}
              variant="card"
            />
            <RecordGroupView
              defaultOpen={false}
              options={recordOptions}
              schema={recordSchema}
              timeZone="America/Sao_Paulo"
              value={paymentRecordValue}
              variant="card"
            />
          </>
        }
      >
        <RecordProperties
          ariaLabel={recordSingleFinance2Labels.properties}
          icons={paymentIcons}
          onValueChange={setValue}
          options={paymentOptions}
          schema={paymentSchema}
          timeZone="America/Sao_Paulo"
          value={value}
        />
        <Separator />
        {children}
        <SingleShellSections>
          {refunded ? null : (
            <RecordGroupView
              chevron="start"
              count={recordSingleFinance2Labels.attentionCount(1)}
              icons={paymentIcons}
              onItemAction={() => {}}
              onItemOpen={() => {}}
              schema={paymentAttentionSchema}
              value={paymentAttentionItems}
            />
          )}
          <div className="@4xl/page-frame:hidden">{received}</div>
          <RecordActivity
            entries={paymentActivityEntries}
            schema={paymentActivitySchema}
          />
        </SingleShellSections>
      </SingleShell>
    )
  },
})

/** For the money held for one client: the balance, where to send it and every movement. */
export const RecordSingleFinance3 = meta.story({
  args: {
    'aria-label': clientMoneyTitle,
    children: (
      <>
        <ClientMoneyProperties />
        <Separator />
        <RichTextEditor
          aria-label={recordSingleFinance3Labels.notes}
          defaultValue={clientMoneyNotes}
          onValueChange={fn()}
          placeholder={recordSingleFinance3Labels.notesPlaceholder}
        />
        <SingleShellSections>
          <RecordGroupView
            chevron="start"
            count={recordSingleFinance3Labels.attentionCount(1)}
            icons={clientMoneyIcons}
            onItemAction={fn()}
            onItemOpen={fn()}
            schema={clientMoneyAttentionSchema}
            value={clientMoneyAttentionItems}
          />
          <div className="@4xl/page-frame:hidden">
            <CustodyBalance onAdd={fn()} />
          </div>
          <RecordActivity
            entries={clientMoneyActivityEntries}
            schema={clientMoneyActivitySchema}
          />
        </SingleShellSections>
      </>
    ),
    header: (
      <Stack align="start" direction="row" gap="3">
        <RecordHeading
          subtitle={clientMoneySubtitle}
          title={clientMoneyTitle}
        />
        <RecordGroupActionMenu
          icon={DotsThreeIcon}
          items={clientMoneyMoreActions}
          label={recordSingleFinance3Labels.moreActions}
          onSelect={fn()}
        />
      </Stack>
    ),
    sidebar: (
      <>
        <div className="hidden @4xl/page-frame:block">
          <CustodyBalance onAdd={fn()} />
        </div>
        <RecordGroupView
          defaultOpen={false}
          onAdd={fn()}
          schema={clientMoneyCasesSchema}
          value={clientMoneyCasesItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          icons={clientMoneyIcons}
          onAdd={fn()}
          schema={clientMoneyMovementsSchema}
          value={clientMoneyMovementsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          icons={clientMoneyIcons}
          onAdd={fn()}
          onItemOpen={fn()}
          schema={clientMoneyDocumentsSchema}
          value={clientMoneyDocumentsItems}
          variant="card"
        />
        <RecordGroupView
          defaultOpen={false}
          options={recordOptions}
          schema={recordSchema}
          timeZone="America/Sao_Paulo"
          value={clientMoneyRecordValue}
          variant="card"
        />
      </>
    ),
  },
  name: 'RecordSingleFinance3',
})
