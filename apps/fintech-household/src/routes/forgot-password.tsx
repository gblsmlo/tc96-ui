import { createFileRoute } from '@tanstack/react-router'
import { PageForgotPassword } from '../pages/page-forgot-password/page-forgot-password.tsx'

export const Route = createFileRoute('/forgot-password')({
  component: PageForgotPassword,
  staticData: { title: 'Recuperar senha' },
})
