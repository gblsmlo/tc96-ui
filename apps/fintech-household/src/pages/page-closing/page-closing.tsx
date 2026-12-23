import { getRouteApi, Link } from '@tanstack/react-router'
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  PageFrame,
  ScrollArea,
  Skeleton,
} from '@tc96/ui/web'
import { MonthSwitcher } from '../../shell/month-switcher.tsx'
import {
  useCanManage,
  useCanWrite,
  useFinancialMonth,
  useSession,
} from '../../shell/session.tsx'
import { Block } from './block.tsx'
import { Checklist } from './checklist.tsx'
import { CloseSection } from './close-section.tsx'
import { ClosedSection } from './closed-section.tsx'
import { HistorySection } from './history-section.tsx'
import { SettlementSection } from './settlement-section.tsx'
import { SummarySection } from './summary-section.tsx'
import { useClosing } from './use-closing.ts'

const route = getRouteApi('/_app/closing')

export function PageClosing() {
  const { month: asked } = route.useSearch()
  const navigate = route.useNavigate()
  const canWrite = useCanWrite()
  const canManage = useCanManage()
  const { members } = useSession()
  const { close, detail, list, month, reopen } = useClosing(asked)
  const shown = useFinancialMonth(month)
  const data = detail.data
  const history = list.data
  const failure = list.error ?? detail.error

  return (
    <PageFrame
      header={
        <div className="flex justify-end">
          <MonthSwitcher
            month={data?.financialMonth ?? shown}
            onMonthChange={(next) => void navigate({ search: { month: next } })}
          />
        </div>
      }
    >
      <ScrollArea className="min-h-0 flex-1">
        {data && history ? (
          !history.hasTransactions && !history.closed.length ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>Nada para fechar ainda</EmptyTitle>
                <EmptyDescription>
                  O fechamento começa quando há transações no workspace.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button
                  render={<Link to="/transactions">Ir para transações</Link>}
                />
              </EmptyContent>
            </Empty>
          ) : (
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-1 pb-1">
              <div className="grid items-start gap-4 lg:grid-cols-2">
                <div className="grid gap-4">
                  {data.closing ? (
                    <Block title="Mês fechado">
                      <ClosedSection
                        closing={data.closing}
                        error={reopen.error}
                        goals={data.goals}
                        isLatest={data.isLatestClosed}
                        key={data.closing.month}
                        members={members}
                        onReopen={
                          canManage
                            ? (done) =>
                                reopen.mutate(data.financialMonth.month, {
                                  onSuccess: done,
                                })
                            : undefined
                        }
                        onReset={reopen.reset}
                        pending={reopen.isPending}
                      />
                    </Block>
                  ) : (
                    <Block title="Conferência">
                      <Checklist detail={data} />
                      {canWrite ? (
                        <CloseSection
                          detail={data}
                          error={close.error}
                          key={data.financialMonth.month}
                          onClose={(body, done) =>
                            close.mutate(
                              { body, month: data.financialMonth.month },
                              { onSuccess: done },
                            )
                          }
                          onReset={close.reset}
                          pending={close.isPending}
                        />
                      ) : null}
                    </Block>
                  )}
                </div>
                <div className="grid gap-4">
                  <SummarySection detail={data} />
                  {data.settlement ? (
                    <SettlementSection
                      members={members}
                      settlement={data.settlement}
                    />
                  ) : null}
                </div>
              </div>
              <HistorySection closed={history.closed} />
            </div>
          )
        ) : failure ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>Não foi possível carregar o fechamento</EmptyTitle>
              <EmptyDescription>{failure.message}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                onClick={() => {
                  if (list.isError) void list.refetch()
                  if (detail.isError) void detail.refetch()
                }}
              >
                Tentar novamente
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <output
            aria-busy="true"
            aria-label="Carregando fechamento"
            className="mx-auto grid w-full max-w-5xl gap-4 px-1"
          >
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-64 w-full" />
          </output>
        )}
      </ScrollArea>
    </PageFrame>
  )
}
