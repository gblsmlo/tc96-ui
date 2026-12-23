import { Link } from '@tanstack/react-router'
import { AssetList, AssetListItem, Text } from '@tc96/ui/web'
import type { OverviewAccount } from '../../api/overview.ts'
import { formatCents } from '../../domain/format.ts'
import { accountTypeLabels } from '../../vocabulary.ts'
import { linkClassName, Section } from './section.tsx'

export function AccountsSection({
  accounts,
}: Readonly<{ accounts: OverviewAccount[] }>) {
  return (
    <Section
      link={{ label: 'Ver contas', to: '/accounts' }}
      title="Saldo por conta"
    >
      {accounts.length ? (
        <AssetList aria-label="Saldo por conta">
          {accounts.map(({ account, balanceCents }) => (
            <AssetListItem
              key={account.id}
              meta={accountTypeLabels[account.type]}
              name={
                <Link
                  className={linkClassName}
                  params={{ accountId: account.id }}
                  to="/accounts/$accountId"
                >
                  {account.name}
                </Link>
              }
              value={formatCents(balanceCents)}
            />
          ))}
        </AssetList>
      ) : (
        <Text foreground="muted" render={<p />} size="sm">
          Nenhuma conta ainda.
        </Text>
      )}
    </Section>
  )
}
