import { Link } from '@tanstack/react-router'
import { AssetList, AssetListItem, Text } from '@tc96/ui/web'
import type { OverviewCard } from '../../api/overview.ts'
import { formatCents, formatShortDay } from '../../domain/format.ts'
import { linkClassName, Section } from './section.tsx'

export function InvoicesSection({
  cards,
}: Readonly<{ cards: OverviewCard[] }>) {
  return (
    <Section
      link={{ label: 'Ver cartões', to: '/cards' }}
      title="Fatura atual por cartão"
    >
      {cards.length ? (
        <AssetList aria-label="Fatura atual por cartão">
          {cards.map(({ card, current, unpaid }) => (
            <AssetListItem
              key={card.id}
              meta={`Fecha em ${formatShortDay(current.closesOn)}`}
              name={
                <Link
                  className={linkClassName}
                  params={{ cardId: card.id }}
                  to="/cards/$cardId"
                >
                  {card.name}
                </Link>
              }
              value={
                <span className="grid gap-0.5 whitespace-normal">
                  {formatCents(current.remainingCents)}
                  {unpaid.map((invoice) => (
                    <Link
                      className="font-normal text-muted-foreground underline underline-offset-4"
                      key={invoice.month}
                      params={{ cardId: card.id }}
                      search={{ invoice: invoice.month }}
                      to="/cards/$cardId"
                    >
                      {invoice.status === 'overdue'
                        ? `${formatCents(invoice.remainingCents)} venceu em ${formatShortDay(invoice.dueOn)}`
                        : `${formatCents(invoice.remainingCents)} aguarda pagamento até ${formatShortDay(invoice.dueOn)}`}
                    </Link>
                  ))}
                </span>
              }
            />
          ))}
        </AssetList>
      ) : (
        <Text foreground="muted" render={<p />} size="sm">
          Nenhum cartão ainda.
        </Text>
      )}
    </Section>
  )
}
