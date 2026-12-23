import { ArchiveIcon, PencilSimpleIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import {
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
  Text,
} from '@tc96/ui/web'
import { useId } from 'react'
import type { AccountOverview } from '../../api/accounts.ts'
import { Amount } from './amount.tsx'

interface AccountTileProps {
  canWrite: boolean
  onArchive: () => void
  onEdit: () => void
  overview: AccountOverview
}

export function AccountTile({
  canWrite,
  onArchive,
  onEdit,
  overview: { account, balanceCents, expectedBalanceCents },
}: Readonly<AccountTileProps>) {
  const titleId = useId()

  return (
    <Card render={<article aria-labelledby={titleId} />}>
      <CardHeader className="flex flex-row items-start justify-between gap-2">
        <div className="grid min-w-0 gap-1">
          <CardTitle className="text-base" render={<h3 id={titleId} />}>
            <Link
              className="underline-offset-4 hover:underline focus-visible:underline"
              params={{ accountId: account.id }}
              to="/accounts/$accountId"
            >
              {account.name}
            </Link>
          </CardTitle>
          <CardDescription>
            {account.institution ?? 'Sem instituição'}
          </CardDescription>
        </div>
        {canWrite ? (
          <div className="flex shrink-0 gap-1">
            <Button
              aria-label={`Editar ${account.name}`}
              onClick={onEdit}
              size="icon-sm"
              variant="ghost"
            >
              <PencilSimpleIcon aria-hidden="true" />
            </Button>
            <Button
              aria-label={`Arquivar ${account.name}`}
              onClick={onArchive}
              size="icon-sm"
              variant="ghost"
            >
              <ArchiveIcon aria-hidden="true" />
            </Button>
          </div>
        ) : null}
      </CardHeader>
      <CardPanel>
        <dl className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div>
            <Text foreground="muted" render={<dt />} size="sm">
              Saldo atual
            </Text>
            <dd>
              <Amount cents={balanceCents} size="2xl" />
            </dd>
          </div>
          <div className="text-end">
            <Text foreground="muted" render={<dt />} size="sm">
              Saldo previsto
            </Text>
            <dd>
              <Amount cents={expectedBalanceCents} size="base" />
            </dd>
          </div>
        </dl>
      </CardPanel>
    </Card>
  )
}
