import { expect } from 'vitest'
import { page } from 'vitest/browser'

/** Every page of the app, by the address a person opens and the title the shell shows. */
export const appPages = [
  { path: '/overview', title: 'Visão geral' },
  { path: '/transactions', title: 'Transações' },
  { path: '/accounts', title: 'Contas' },
  { path: '/accounts/acc-joint', title: 'Conta' },
  { path: '/cards', title: 'Cartões' },
  { path: '/cards/card-nubank', title: 'Cartão' },
  { path: '/budget', title: 'Orçamento' },
  { path: '/goals', title: 'Metas' },
  { path: '/closing', title: 'Fechamento do mês' },
  { path: '/notifications', title: 'Notificações' },
  { path: '/settings/profile', title: 'Perfil' },
  { path: '/settings/workspaces', title: 'Workspaces' },
  { path: '/settings/members', title: 'Membros' },
  { path: '/settings/categories', title: 'Categorias' },
  { path: '/settings/tags', title: 'Tags' },
  { path: '/settings/notifications', title: 'Avisos' },
] as const

/** Resolves when the page has its title and nothing on it is still loading. */
export async function pageLoaded(title: string) {
  await expect
    .element(page.getByRole('heading', { level: 1, name: title }))
    .toBeInTheDocument()
  await expect
    .poll(
      () =>
        document.querySelector('[aria-busy="true"], [data-slot="skeleton"]'),
      { timeout: 10_000 },
    )
    .toBeNull()
}
