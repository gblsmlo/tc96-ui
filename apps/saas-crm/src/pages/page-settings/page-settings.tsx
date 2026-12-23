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
  Text,
} from '@tc96/ui/web'
import { DetailsSection, PreferencesSection } from './settings-sections.tsx'
import { useSettings } from './use-settings.ts'

export function PageSettings() {
  const { error, retry, save, saving, settings, writeFailed } = useSettings()

  return (
    <PageFrame
      header={
        writeFailed ? (
          <Text
            className="mx-auto w-full max-w-3xl"
            foreground="destructive"
            role="alert"
            size="sm"
          >
            Não foi possível salvar a mudança. Tente de novo.
          </Text>
        ) : null
      }
    >
      <ScrollArea className="min-h-0 flex-1">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-1">
          {settings ? (
            <>
              <DetailsSection
                onSave={(details) => save({ details })}
                saved={settings.details}
                saving={saving}
              />
              <PreferencesSection
                onSave={(preferences) => save({ preferences })}
                saved={settings.preferences}
                saving={saving}
              />
            </>
          ) : error ? (
            <Empty>
              <EmptyHeader>
                <EmptyTitle>
                  Não foi possível carregar as configurações
                </EmptyTitle>
                <EmptyDescription>
                  Verifique sua conexão e tente novamente.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={retry}>Tentar novamente</Button>
              </EmptyContent>
            </Empty>
          ) : (
            <output
              aria-busy="true"
              aria-label="Carregando configurações"
              className="grid gap-4"
            >
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-48 w-full" />
            </output>
          )}
        </div>
      </ScrollArea>
    </PageFrame>
  )
}
