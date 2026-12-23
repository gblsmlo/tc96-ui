import { createFileRoute, Outlet, useMatches } from '@tanstack/react-router'
import { AppError } from '../shell/app-error.tsx'
import { AppFrame } from '../shell/app-frame.tsx'
import { requireSession } from '../shell/session.tsx'

export const Route = createFileRoute('/_app')({
  beforeLoad: ({ context: { queryClient }, location }) =>
    requireSession(queryClient, location.href),
  component: AppLayout,
  errorComponent: AppError,
})

function AppLayout() {
  const page = useMatches({ select: (matches) => matches.at(-1)?.staticData })

  return (
    <AppFrame parent={page?.parent} title={page?.title}>
      <Outlet />
    </AppFrame>
  )
}
