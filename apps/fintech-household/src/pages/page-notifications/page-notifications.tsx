import {
  Button,
  PageFrame,
  ScrollArea,
  Skeleton,
  StateSurface,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import { useNotifications } from '../../shell/notifications.ts'
import { useSession } from '../../shell/session.tsx'
import { NotificationDays } from './notification-days.tsx'

const filters = [
  {
    emptyDescription: 'Os avisos de faturas, orçamento e metas aparecem aqui.',
    emptyTitle: 'Nenhuma notificação ainda',
    label: 'Todas',
    value: 'all',
  },
  {
    emptyDescription: 'Você já viu tudo o que chegou.',
    emptyTitle: 'Nenhuma notificação não lida',
    label: 'Não lidas',
    value: 'unread',
  },
] as const

type Filter = (typeof filters)[number]['value']

export function PageNotifications() {
  const { error, mark, markAllRead, open, query } = useNotifications()
  const { today, workspaces } = useSession()
  const [filter, setFilter] = useState<Filter>('all')
  const notifications = query.data ?? []
  const unread = notifications.filter(({ read }) => !read)

  const content = () => {
    if (query.isPending)
      return (
        <output
          aria-busy="true"
          aria-label="Carregando notificações"
          className="grid gap-2"
        >
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </output>
      )
    if (!query.data)
      return (
        <StateSurface
          actions={
            <Button onClick={() => void query.refetch()} size="sm">
              Tentar novamente
            </Button>
          }
          description="Verifique sua conexão e tente novamente."
          kind="error"
          title="Não foi possível carregar as notificações"
        />
      )
    return filters.map(({ emptyDescription, emptyTitle, value }) => {
      const shown = value === 'all' ? notifications : unread
      return (
        <TabsPanel key={value} value={value}>
          {shown.length ? (
            <NotificationDays
              notifications={shown}
              onMarkRead={({ id }) => mark({ id, read: true })}
              onOpen={open}
              today={today}
              workspaceName={(id) =>
                workspaces.find((workspace) => workspace.id === id)?.name
              }
            />
          ) : (
            <StateSurface
              description={emptyDescription}
              kind="empty"
              title={emptyTitle}
            />
          )}
        </TabsPanel>
      )
    })
  }

  return (
    <PageFrame
      header={
        error ? (
          <Text
            className="mx-auto w-full max-w-3xl"
            foreground="destructive"
            role="alert"
            size="sm"
          >
            {error.message}
          </Text>
        ) : null
      }
    >
      <Tabs
        className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col gap-4"
        onValueChange={(value) => setFilter(value as Filter)}
        value={filter}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <TabsList aria-label="Filtro das notificações">
            {filters.map(({ label, value }) => (
              <TabsTab key={value} value={value}>
                {label}
              </TabsTab>
            ))}
          </TabsList>
          {unread.length ? (
            <Button onClick={markAllRead} size="sm" variant="outline">
              Marcar todas como lidas
            </Button>
          ) : null}
        </div>
        <ScrollArea className="min-h-0 flex-1">
          <div className="px-1 pb-6">{content()}</div>
        </ScrollArea>
      </Tabs>
    </PageFrame>
  )
}
