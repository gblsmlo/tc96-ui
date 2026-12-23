import { SettingsWorkspace2 } from '@tc96/blocks/application/settings/workspace/settings-workspace-2'
import { Link } from '@tanstack/react-router'
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  Button,
  PageFrame,
  RecordDialogForm,
  ScrollArea,
  StateSurface,
  Text,
} from '@tc96/ui/web'
import { useState } from 'react'
import {
  changeRole,
  createInvite,
  initialsOf,
  removeMember,
  resendInvite,
  revokeInvite,
} from '../../api/settings.ts'
import type { Invite } from '../../domain/types.ts'
import { useCanManage } from '../../shell/session.tsx'
import { InviteLink } from './invite-link.tsx'
import { inviteSchema, roleOptions } from './schema.ts'
import { sentText, statusText } from './sent-text.ts'
import { useMembers } from './use-members.ts'
import { membersLabels } from './vocabulary.ts'

interface Confirmation {
  action: string
  description: string
  run: () => Promise<unknown>
  title: string
}

export function PageMembers() {
  const { change, data, error, family, loading, retry, today } = useMembers()
  const canManage = useCanManage()
  const [inviting, setInviting] = useState(false)
  const [invited, setInvited] = useState<Invite | null>(null)
  const [confirming, setConfirming] = useState<Confirmation | null>(null)

  const askRemoval = (personId: string) => {
    const name = data?.members.find(({ id }) => id === personId)?.name
    setConfirming({
      action: 'Remover',
      description:
        'A pessoa perde o acesso e sai da divisão da casa. O workspace separado dela, com tudo o que está nele, sai junto. Isso não pode ser desfeito.',
      run: () => removeMember(personId),
      title: `Remover ${name} da família?`,
    })
  }

  const askRevocation = (inviteId: string) => {
    const email = data?.invites.find(({ id }) => id === inviteId)?.email
    setConfirming({
      action: 'Cancelar convite',
      description: 'O link deste convite deixa de funcionar.',
      run: () => revokeInvite(inviteId),
      title: `Cancelar o convite de ${email}?`,
    })
  }

  const content = () => {
    if (!family)
      return (
        <StateSurface
          actions={
            <Button render={<Link to="/settings/workspaces" />} size="sm">
              Ver Workspaces
            </Button>
          }
          description="Transforme a organização em família para convidar pessoas."
          kind="empty"
          title="Membros precisam de uma organização familiar"
        />
      )
    return (
      <SettingsWorkspace2
        error={!data && !loading}
        invitations={(data?.invites ?? []).map((invite) => ({
          email: invite.email,
          id: invite.id,
          role: invite.role,
          sent: sentText(invite, today),
          status: statusText(invite, today),
        }))}
        labels={membersLabels}
        members={(data?.members ?? []).map(({ email, id, name, role }) => ({
          email,
          id,
          initials: initialsOf(name),
          name,
          role,
        }))}
        onInvitationAction={
          canManage
            ? (inviteId, action) => {
                if (action === 'revoke') askRevocation(inviteId)
                else change(() => resendInvite(inviteId))
              }
            : undefined
        }
        onInvite={canManage && data ? () => setInviting(true) : undefined}
        onMemberAction={canManage ? askRemoval : undefined}
        onRetry={retry}
        onRoleChange={
          canManage
            ? (personId, role) =>
                change(() => changeRole(personId, role as Invite['role']))
            : undefined
        }
        pending={loading}
        roles={roleOptions}
      />
    )
  }

  return (
    <PageFrame
      header={
        error || invited ? (
          <div className="flex flex-col gap-2">
            {error ? (
              <Text
                className="mx-auto w-full max-w-2xl"
                foreground="destructive"
                role="alert"
                size="sm"
              >
                {error.message}
              </Text>
            ) : null}
            {invited ? <InviteLink {...invited} /> : null}
          </div>
        ) : null
      }
    >
      <ScrollArea className="min-h-0 flex-1">
        <div className="px-1 pb-6">{content()}</div>
      </ScrollArea>

      {inviting ? (
        <RecordDialogForm
          defaultValues={{ role: 'member' }}
          layout="row"
          onCreate={async ({ role, title }) => {
            const invite = await createInvite({
              email: title,
              role: role ?? 'member',
            })
            setInvited(invite)
            change(async () => {})
          }}
          onOpenChange={setInviting}
          open
          schema={inviteSchema}
        />
      ) : null}

      <AlertDialog
        onOpenChange={(open) => {
          if (!open) setConfirming(null)
        }}
        open={confirming !== null}
      >
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>{confirming?.title}</AlertDialogTitle>
            <AlertDialogDescription>
              {confirming?.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button size="sm" variant="ghost" />}>
              Voltar
            </AlertDialogClose>
            <AlertDialogClose
              onClick={() => {
                if (confirming) change(confirming.run)
              }}
              render={<Button size="sm" variant="destructive" />}
            >
              {confirming?.action}
            </AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </PageFrame>
  )
}
