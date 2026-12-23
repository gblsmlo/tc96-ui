import { Inbox1 } from '@tc96/blocks/data/inbox/inbox-1'
import { Button, PageFrame, Stack, Text } from '@tc96/ui/web'
import { InboxIndicators } from './inbox-indicators.tsx'
import { inboxDefinition, useInbox } from './use-inbox.ts'

export function PageInbox() {
  const inbox = useInbox()

  return (
    <PageFrame
      header={
        <>
          <h1 className="sr-only">Caixa de entrada</h1>
          {inbox.summaryFailed ? (
            <Stack align="center" direction="row">
              <Text foreground="destructive" role="alert" size="sm">
                Não foi possível carregar os indicadores.
              </Text>
              <Button onClick={inbox.retrySummary} size="sm" variant="outline">
                Recarregar indicadores
              </Button>
            </Stack>
          ) : (
            <InboxIndicators summary={inbox.summary} />
          )}
        </>
      }
    >
      <Inbox1
        counts={inbox.page?.counts}
        definition={inboxDefinition}
        error={inbox.error}
        filtered={Object.keys(inbox.state.filters).length > 0}
        markError={inbox.markFailed}
        onAction={inbox.onAction}
        onStateChange={inbox.onStateChange}
        pageCount={inbox.page?.pageCount}
        pending={inbox.pending}
        records={inbox.page?.records ?? []}
        state={inbox.state}
        total={inbox.page?.total}
      />
    </PageFrame>
  )
}
