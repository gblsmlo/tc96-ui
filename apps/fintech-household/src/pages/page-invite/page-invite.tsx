import { Link } from '@tanstack/react-router'
import { Signup6 } from '@tc96/blocks/application/auth/signup/signup-6'
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  Skeleton,
  Text,
} from '@tc96/ui/web'
import type { ReactNode } from 'react'
import { AuthMedia } from '../../shell/auth-media.tsx'
import { useInvite } from './use-invite.ts'
import { closedInvite, signupLabels } from './vocabulary.ts'

export function PageInvite() {
  const page = useInvite()
  const { invite } = page
  const loginLink = (
    <Button render={<Link to="/login" />} variant="outline">
      Ir para entrar
    </Button>
  )

  if (page.loading)
    return (
      <main className="grid min-h-svh place-items-center p-6">
        <h1 className="sr-only">Convite</h1>
        <output
          aria-busy="true"
          aria-label="Carregando convite"
          className="grid w-full max-w-sm gap-4"
        >
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-48 w-full" />
        </output>
      </main>
    )

  if (page.notFound)
    return (
      <InviteMessage
        action={loginLink}
        description="Confira o endereço que você recebeu."
        title="Convite não encontrado"
      />
    )

  if (!invite)
    return (
      <InviteMessage
        action={<Button onClick={page.retry}>Tentar novamente</Button>}
        description="Verifique sua conexão e tente novamente."
        title="Não foi possível carregar o convite"
      />
    )

  if (invite.status !== 'pending')
    return <InviteMessage action={loginLink} {...closedInvite[invite.status]} />

  if (invite.signedInAs)
    return (
      <InviteMessage
        action={
          <>
            <Button loading={page.signingOut} onClick={page.signOut}>
              Sair e continuar
            </Button>
            {page.signOutError ? (
              <Text foreground="destructive" role="alert" size="sm">
                {page.signOutError}
              </Text>
            ) : null}
          </>
        }
        description={`Você está na conta ${invite.signedInAs}. Saia dela para aceitar o convite enviado para ${invite.email}.`}
        title="Você já está em uma conta"
      />
    )

  return (
    <Signup6
      email={invite.email}
      error={page.error}
      fieldErrors={page.fieldErrors}
      labels={signupLabels(invite)}
      loginHref="/login"
      media={<AuthMedia />}
      onSubmit={(values) => page.accept(values)}
      pending={page.accepting}
      renderLink={(href) => <Link to={href} />}
    />
  )
}

function InviteMessage({
  action,
  description,
  title,
}: Readonly<{ action: ReactNode; description: string; title: string }>) {
  return (
    <main className="grid min-h-svh place-items-center p-6">
      <Empty>
        <EmptyHeader>
          <EmptyTitle>
            <h1>{title}</h1>
          </EmptyTitle>
          <EmptyDescription>{description}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>{action}</EmptyContent>
      </Empty>
    </main>
  )
}
