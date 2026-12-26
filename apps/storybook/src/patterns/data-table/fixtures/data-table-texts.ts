import { viewStatusLabels } from '../../../config/vocabulary.ts'

export const dataTablePtBr = {
  aggregationLabels: {
    count: 'Contagem',
    none: 'Nenhum',
    sum: 'Soma',
    trigger: 'Calcular',
  },
  getGroupToggleLabel: (group: string, collapsed: boolean) =>
    collapsed ? `Expandir ${group}` : `Recolher ${group}`,
  loadingLabel: viewStatusLabels.loadingRow,
  getResizeLabel: (columnLabel: string) =>
    `Redimensionar coluna ${columnLabel}`,
  getRowOpenLabel: () => 'Abrir registro',
}

export const dataTableColumnsSubmenuPtBr = {
  label: 'Colunas',
}
