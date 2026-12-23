import { getRouteApi } from '@tanstack/react-router'
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Grid,
  PageFrame,
  ScrollArea,
  Skeleton,
} from '@tc96/ui/web'
import { MonthSwitcher } from '../../shell/month-switcher.tsx'
import { useCanWrite, useFinancialMonth } from '../../shell/session.tsx'
import { AccountsSection } from './accounts-section.tsx'
import { BudgetSection } from './budget-section.tsx'
import { ClosingCallout } from './closing-callout.tsx'
import { DuesSection } from './dues-section.tsx'
import { Figures } from './figures.tsx'
import { FirstSteps } from './first-steps.tsx'
import { GoalsSection } from './goals-section.tsx'
import { InvoicesSection } from './invoices-section.tsx'
import { useOverview } from './use-overview.ts'

const route = getRouteApi('/_app/overview')
const halves = 'grid-cols-1 items-start lg:grid-cols-2'

export function PageOverview() {
  const { month: asked } = route.useSearch()
  const navigate = route.useNavigate()
  const canWrite = useCanWrite()
  const month = useFinancialMonth(asked)
  const query = useOverview(month.month)
  const overview = query.data

  return (
    <PageFrame
      header={
        <div className="flex justify-end">
          <MonthSwitcher
            month={month}
            onMonthChange={(next) => void navigate({ search: { month: next } })}
          />
        </div>
      }
    >
      <ScrollArea className="min-h-0 flex-1">
        {overview ? (
          overview.isEmpty ? (
            <FirstSteps canWrite={canWrite} month={month.month} />
          ) : (
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-1 pb-1">
              <Figures overview={overview} />
              <Grid className={halves} gap="4">
                <AccountsSection accounts={overview.accounts} />
                <InvoicesSection cards={overview.cards} />
              </Grid>
              <Grid className={halves} gap="4">
                <BudgetSection lines={overview.budget} month={month.month} />
                <DuesSection dues={overview.dues} />
              </Grid>
              <Grid className={halves} gap="4">
                <GoalsSection goals={overview.goals} />
                {overview.pendingClosing ? (
                  <ClosingCallout pending={overview.pendingClosing} />
                ) : null}
              </Grid>
            </div>
          )
        ) : query.isError ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>Não foi possível carregar a visão geral</EmptyTitle>
              <EmptyDescription>{query.error.message}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button onClick={() => void query.refetch()}>
                Tentar novamente
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <output
            aria-busy="true"
            aria-label="Carregando visão geral"
            className="mx-auto grid w-full max-w-6xl gap-4 px-1"
          >
            <Skeleton className="h-36 w-full" />
            <Skeleton className="h-72 w-full" />
          </output>
        )}
      </ScrollArea>
    </PageFrame>
  )
}
