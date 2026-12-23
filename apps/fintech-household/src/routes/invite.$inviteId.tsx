import { createFileRoute } from '@tanstack/react-router'
import { PageInvite } from '../pages/page-invite/page-invite.tsx'

export const Route = createFileRoute('/invite/$inviteId')({
  component: PageInvite,
  staticData: { title: 'Convite' },
})
