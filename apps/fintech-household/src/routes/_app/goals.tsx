import { createFileRoute } from '@tanstack/react-router'
import { PageGoals } from '../../pages/page-goals/page-goals.tsx'

export const Route = createFileRoute('/_app/goals')({
  component: PageGoals,
  staticData: { title: 'Metas' },
})
