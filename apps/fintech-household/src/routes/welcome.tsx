import { createFileRoute } from '@tanstack/react-router'
import { PageWelcome } from '../pages/page-welcome/page-welcome.tsx'

export const Route = createFileRoute('/welcome')({
  component: PageWelcome,
  staticData: { title: 'Boas-vindas' },
})
