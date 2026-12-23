import { Navigate } from '@tanstack/react-router'
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Field,
  FieldError,
  FieldLabel,
  Form,
  Input,
  Label,
  Radio,
  RadioGroup,
  SingleShell,
  Skeleton,
  Text,
} from '@tc96/ui/web'
import { useId, useState } from 'react'
import type { OrganizationKind } from '../../domain/types.ts'
import { useWelcome } from './use-welcome.ts'
import { organizationChoices } from './vocabulary.ts'

export function PageWelcome() {
  const welcome = useWelcome()
  const [kind, setKind] = useState<OrganizationKind>('solo')
  const kindCaption = useId()

  if (welcome.signedOut)
    return <Navigate replace search={{ redirect: '/welcome' }} to="/login" />
  if (welcome.hasOrganization) return <Navigate replace to="/overview" />

  return (
    <main className="flex h-svh flex-col">
      <SingleShell
        className="max-w-3xl"
        header={
          <div className="flex flex-col gap-1">
            <h1 className="font-heading font-semibold text-2xl">Boas-vindas</h1>
            <Text foreground="muted" size="sm">
              Crie sua organização para começar.
            </Text>
          </div>
        }
      >
        {welcome.loading ? (
          <output
            aria-busy="true"
            aria-label="Carregando sua conta"
            className="grid gap-4"
          >
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-10 w-full" />
          </output>
        ) : welcome.loadFailed ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>Não foi possível carregar sua conta</EmptyTitle>
              <EmptyDescription>
                Verifique sua conexão e tente novamente.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button onClick={welcome.retry}>Tentar novamente</Button>
            </EmptyContent>
          </Empty>
        ) : (
          <Form
            aria-busy={welcome.creating}
            className="flex flex-col gap-6"
            onFormSubmit={(values) => {
              if (welcome.creating) return
              welcome.create({ kind, name: String(values.name ?? '') })
            }}
          >
            <div className="flex flex-col gap-3">
              <Text id={kindCaption} size="sm" weight="medium">
                Como você vai usar o app?
              </Text>
              <RadioGroup
                aria-labelledby={kindCaption}
                onValueChange={(value) => setKind(value as OrganizationKind)}
                value={kind}
              >
                {organizationChoices.map((choice) => (
                  <Label
                    className="flex items-start gap-3 rounded-lg border p-3 has-data-checked:bg-accent/50"
                    key={choice.kind}
                  >
                    <Radio value={choice.kind} />
                    <span className="flex flex-col gap-1">
                      {choice.label}
                      <span className="font-normal text-muted-foreground text-xs">
                        {choice.description}
                      </span>
                    </span>
                  </Label>
                ))}
              </RadioGroup>
            </div>
            <Field name="name">
              <FieldLabel>Nome da organização</FieldLabel>
              <Input autoComplete="off" required />
              <FieldError />
            </Field>
            {welcome.error ? (
              <Text foreground="destructive" role="alert" size="sm">
                {welcome.error}
              </Text>
            ) : null}
            <Button
              className="self-start"
              loading={welcome.creating}
              type="submit"
            >
              Criar organização
            </Button>
          </Form>
        )}
      </SingleShell>
    </main>
  )
}
