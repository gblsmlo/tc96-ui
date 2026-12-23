import { createFileRoute } from '@tanstack/react-router'
import { PageResetPassword } from '../pages/page-reset-password/page-reset-password.tsx'

export const Route = createFileRoute('/reset-password')({
  component: PageResetPassword,
  staticData: { title: 'Nova senha' },
})
