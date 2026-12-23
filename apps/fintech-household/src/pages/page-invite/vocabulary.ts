import type { Signup6Labels } from '@tc96/blocks/application/auth/signup/signup-6'
import type { InviteView } from '../../api/auth.ts'
import { roleLabels } from '../../vocabulary.ts'
import { signup6PtBr } from '../../texts/signup-6.ts'

export const signupLabels = ({
  invitedByName,
  organizationName,
  role,
}: InviteView): Partial<Signup6Labels> => ({
  ...signup6PtBr.labels,
  description: `${invitedByName} convidou você para ${organizationName} com o papel ${roleLabels[role]}. Crie sua conta para entrar.`,
  email: 'E-mail do convite',
  submit: 'Aceitar convite',
  title: `Convite para ${organizationName}`,
})

export const closedInvite: Record<
  Exclude<InviteView['status'], 'pending'>,
  { description: string; title: string }
> = {
  accepted: {
    description: 'Entre com a sua conta para continuar.',
    title: 'Este convite já foi aceito',
  },
  expired: {
    description: 'Peça um novo convite a quem convidou você.',
    title: 'Este convite expirou',
  },
  revoked: {
    description: 'Peça um novo convite a quem convidou você.',
    title: 'Este convite foi cancelado',
  },
}
