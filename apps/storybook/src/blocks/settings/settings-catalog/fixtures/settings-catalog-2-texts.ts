import { settingsLoadLabels } from '../../shared/settings-texts.ts'
import type { SettingsCatalog2Labels } from '@tc96/blocks/settings/settings-catalog/settings-catalog-2/types'

const labels: SettingsCatalog2Labels = {
  ...settingsLoadLabels,
  errorTitle: 'Não foi possível carregar os SLAs',
  loading: 'Carregando SLAs',
  description:
    'Aplique prazos às issues que correspondem às regras de automação',
  enable: 'Ativar SLAs',
  title: 'SLAs',
}

export const settingsCatalog2PtBr = { labels }
