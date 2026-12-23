import { createFileRoute } from '@tanstack/react-router'
import { settingsQuery } from '../../api/settings.ts'
import { PageSettings } from '../../pages/page-settings/page-settings.tsx'

export const Route = createFileRoute('/_app/settings')({
  component: PageSettings,
  loader: ({ context: { queryClient } }) => {
    void queryClient.prefetchQuery(settingsQuery)
  },
  staticData: { body: 'fill', title: 'Configurações' },
})
