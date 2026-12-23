import { Link } from '@tanstack/react-router'
import { Text } from '@tc96/ui/web'
import { formatCents } from '../../domain/format.ts'
import type { Session, Settlement } from '../../domain/types.ts'
import { splitModeLabels } from '../../vocabulary.ts'
import { Block } from './block.tsx'

interface SettlementSectionProps {
  members: Session['members']
  settlement: Settlement
}

const differenceOf = (cents: number) => {
  if (cents === 0) return 'Em dia'
  return cents > 0
    ? `Tem a receber ${formatCents(cents)}`
    : `Tem a pagar ${formatCents(-cents)}`
}

export function SettlementSection({
  members,
  settlement: { members: parts, mode, payments },
}: Readonly<SettlementSectionProps>) {
  const nameOf = (personId: string) =>
    members.find(({ id }) => id === personId)?.name ?? 'Alguém que saiu'
  const firstNameOf = (personId: string) => nameOf(personId).split(' ')[0]

  return (
    <Block title="Acerto">
      {payments.length ? (
        <ul aria-label="Pagamentos do acerto" className="grid gap-1">
          {payments.map(({ amountCents, fromId, toId }) => (
            <li key={`${fromId}-${toId}`}>
              <Text className="tabular-nums" size="lg" weight="semibold">
                {firstNameOf(fromId)} paga {formatCents(amountCents)} a{' '}
                {firstNameOf(toId)}
              </Text>
            </li>
          ))}
        </ul>
      ) : (
        <Text render={<p />} size="sm" weight="medium">
          Ninguém precisa acertar nada neste mês.
        </Text>
      )}
      <ul aria-label="Divisão por pessoa" className="grid gap-3">
        {parts.map(({ paidCents, personId, shareCents }) => (
          <li className="grid gap-0.5" key={personId}>
            <Text size="sm" weight="medium">
              {nameOf(personId)}
            </Text>
            <Text className="tabular-nums" foreground="muted" size="sm">
              Pagou {formatCents(paidCents)} · Parte {formatCents(shareCents)} ·{' '}
              {differenceOf(paidCents - shareCents)}
            </Text>
          </li>
        ))}
      </ul>
      <Text foreground="muted" render={<p />} size="xs">
        Divisão: {splitModeLabels[mode]}.{' '}
        <Link
          className="underline underline-offset-4"
          to="/settings/workspaces"
        >
          Mudar a divisão
        </Link>
        . O que foi pago com o dinheiro conjunto fica de fora.
      </Text>
    </Block>
  )
}
