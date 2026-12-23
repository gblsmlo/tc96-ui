import {
  Button,
  Label,
  Radio,
  RadioGroup,
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
  Text,
} from '@tc96/ui/web'
import { useId, useState } from 'react'
import {
  type CloseMonth,
  type ClosingDetail,
  monthName,
} from '../../api/closing.ts'
import { formatCents, formatDay } from '../../domain/format.ts'
import { ConfirmDialog } from './confirm-dialog.tsx'

interface ChoiceProps {
  items: { label: string; value: string }[]
  label: string
  onChange: (value: string) => void
  value: string
}

function Choice({ items, label, onChange, value }: Readonly<ChoiceProps>) {
  return (
    <div className="grid gap-1.5">
      <Text size="sm">{label}</Text>
      <Select
        items={items}
        onValueChange={(next) => {
          if (next) onChange(next)
        }}
        value={value}
      >
        <SelectTrigger aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup listProps={{ 'aria-label': label }}>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  )
}

interface CloseSectionProps {
  detail: ClosingDetail
  error: Error | null
  onClose: (body: CloseMonth, done: () => void) => void
  onReset: () => void
  pending: boolean
}

export function CloseSection({
  detail: {
    accounts,
    financialMonth: { end, month, start },
    goals,
    issues,
    openBefore,
    summary: { surplusCents },
  },
  error,
  onClose,
  onReset,
  pending,
}: Readonly<CloseSectionProps>) {
  const captionId = useId()
  const reasonId = useId()
  const [kind, setKind] = useState<'goal' | 'keep'>('keep')
  const [chosenGoal, setGoal] = useState('')
  const [chosenAccount, setAccount] = useState('')
  const [confirming, setConfirming] = useState(false)
  const open = goals.filter(({ reached }) => !reached).map(({ goal }) => goal)
  const goal = open.find(({ id }) => id === chosenGoal) ?? open[0]
  const account = accounts.find(({ id }) => id === chosenAccount) ?? accounts[0]
  const blocked = issues.length > 0 || openBefore !== null
  const reason = issues.some(({ type }) => type === 'not_ended')
    ? `O mês só pode ser fechado depois de ${formatDay(end)}.`
    : 'Resolva as pendências para fechar o mês.'
  const saving = surplusCents > 0 && kind === 'goal' && goal && account

  return (
    <div className="grid gap-4">
      {!blocked && surplusCents > 0 ? (
        <div className="grid gap-3">
          <Text id={captionId} size="sm" weight="medium">
            Para onde vai a sobra de {formatCents(surplusCents)}?
          </Text>
          <RadioGroup
            aria-labelledby={captionId}
            onValueChange={(value) => setKind(value as 'goal' | 'keep')}
            value={kind}
          >
            <Label className="flex items-center gap-3">
              <Radio value="keep" />
              Deixar nas contas
            </Label>
            <Label className="flex items-center gap-3">
              <Radio disabled={!goal || !account} value="goal" />
              Guardar em uma meta
            </Label>
          </RadioGroup>
          {!goal || !account ? (
            <Text foreground="muted" render={<p />} size="xs">
              Para guardar, é preciso uma conta e uma meta em andamento.
            </Text>
          ) : null}
          {saving ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <Choice
                items={open.map(({ id, name }) => ({
                  label: name,
                  value: id,
                }))}
                label="Meta"
                onChange={setGoal}
                value={goal.id}
              />
              <Choice
                items={accounts.map(({ id, name }) => ({
                  label: name,
                  value: id,
                }))}
                label="Conta que guarda"
                onChange={setAccount}
                value={account.id}
              />
            </div>
          ) : null}
        </div>
      ) : null}
      <div className="grid gap-2">
        <Button
          aria-describedby={blocked ? reasonId : undefined}
          className="justify-self-start"
          disabled={blocked}
          onClick={() => {
            onReset()
            setConfirming(true)
          }}
        >
          Fechar mês
        </Button>
        {blocked ? (
          <Text foreground="muted" id={reasonId} render={<p />} size="sm">
            {reason}
          </Text>
        ) : null}
      </div>
      <ConfirmDialog
        action="Fechar mês"
        error={error}
        onConfirm={() =>
          onClose(
            saving
              ? {
                  accountId: account.id,
                  destination: { goalId: goal.id, type: 'goal' },
                }
              : { destination: { type: 'keep' } },
            () => setConfirming(false),
          )
        }
        onOpenChange={setConfirming}
        open={confirming}
        pending={pending}
        title={`Fechar ${monthName(month)}?`}
      >
        Enquanto o mês estiver fechado, nenhuma transação de {formatDay(start)}{' '}
        a {formatDay(end)} pode ser criada, alterada ou excluída.
        {saving
          ? ` A sobra de ${formatCents(surplusCents)} vai para a meta ${goal.name}.`
          : surplusCents > 0
            ? ` A sobra de ${formatCents(surplusCents)} fica nas contas.`
            : ''}
      </ConfirmDialog>
    </div>
  )
}
