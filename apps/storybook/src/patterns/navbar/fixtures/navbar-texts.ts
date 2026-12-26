import type { NavbarLabels } from '@tc96/patterns/navbar/core'
import { headerLabels } from '../../shared/header-texts.ts'

export const navbarLabels: NavbarLabels = {
  ...headerLabels,
  actions: 'Mais ações',
  closeMenu: 'Fechar menu',
  menuTitle: 'Menu',
  navigation: 'Navegação principal',
  openMenu: 'Abrir menu de navegação',
  people: 'Pessoas nesta página',
  peopleOverflow: (count) =>
    count === 1 ? 'Mais 1 pessoa' : `Mais ${count} pessoas`,
}

export const navbarPtBr = { labels: navbarLabels }
