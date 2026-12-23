import { createFileRoute, Outlet, useMatches } from '@tanstack/react-router'
import { AppFrame } from '../shell/app-frame.tsx'

export const Route = createFileRoute('/_app')({ component: AppLayout })

function AppLayout() {
  const page = useMatches({ select: (matches) => matches.at(-1)?.staticData })

  return (
    <AppFrame body={page?.body} parent={page?.parent} title={page?.title}>
      <Outlet />
    </AppFrame>
  )
}
