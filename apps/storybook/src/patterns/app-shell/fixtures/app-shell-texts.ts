import type { ShellLabels } from '@tc96/patterns/app-shell/core'
import { headerLabels } from '../../shared/header-texts.ts'

export const shellLabels: ShellLabels = {
  ...headerLabels,
  backToApp: 'Voltar ao app',
  itemActions: (title) => `Ações de ${title}`,
  navigation: 'Navegação principal',
  projects: 'Projetos',
  searchEmpty: 'Nenhuma página encontrada.',
  searchPlaceholder: 'Buscar páginas…',
  sections: 'Seções',
  settingsNavigation: 'Navegação de configurações',
  switchWorkspace: 'Trocar workspace',
  toggleSidebar: 'Alternar barra lateral',
  workspaces: 'Workspaces',
}

export const appShellPtBr = { labels: shellLabels }
