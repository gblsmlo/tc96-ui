import { createFileRoute } from '@tanstack/react-router'
import { PageSignup } from '../pages/page-signup/page-signup.tsx'

export const Route = createFileRoute('/signup')({
  component: PageSignup,
  staticData: { title: 'Criar conta' },
})
