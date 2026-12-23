import { createFileRoute } from '@tanstack/react-router'
import { PageLogin } from '../pages/page-login/page-login.tsx'
import { redirectSearch } from './-search.ts'

export const Route = createFileRoute('/login')({
  component: PageLogin,
  staticData: { title: 'Entrar' },
  validateSearch: redirectSearch,
})
