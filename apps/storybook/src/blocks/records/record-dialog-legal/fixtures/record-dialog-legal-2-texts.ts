import { propertyLabels } from '../../../../config/vocabulary.ts'
import type { RecordDialogLegal2Labels } from '@tc96/blocks/records/record-dialog-legal/record-dialog-legal-2'

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`

const labels: RecordDialogLegal2Labels = {
  back: 'Voltar',
  cancel: 'Cancelar',
  close: 'Fechar',
  count: {
    byHand: 'Informar datas à mão',
    captions: {
      available: (day) => `Disponibilizado ${day}`,
      fatal: (day) => `Fatal ${day}`,
      published: (day) => `Publicado ${day}`,
    },
    counting: 'Contando os dias',
    days: (days, regime) =>
      regime === 'business'
        ? plural(days, 'dia útil', 'dias úteis')
        : plural(days, 'dia corrido', 'dias corridos'),
    fatal: 'Data fatal',
    heading: 'Contagem',
    incomplete: 'Informe os dias para ver as datas.',
    internal: 'Data interna',
    offset: (days) =>
      days === 0
        ? 'No mesmo dia'
        : `${plural(days, 'dia útil', 'dias úteis')} antes`,
    offsetLabel: 'Distância até a data fatal',
    overdue: (days) => `Já passou: venceu há ${plural(days, 'dia', 'dias')}`,
    skipped: (days) =>
      days === 1 ? '1 dia não conta' : `${days} dias não contam`,
    skippedDays: (days) => plural(days, 'dia', 'dias'),
  },
  custom: 'Personalizado',
  customDays: 'Dias',
  failed: 'Não foi possível criar o prazo.',
  fields: {
    availableOn: { fallback: 'Escolher data', label: 'Disponibilizado' },
    custom: { fallback: 'Dias', label: 'Contar' },
    doubled: { fallback: '', label: 'Em dobro' },
    doublingReason: {
      fallback: 'Fazenda Pública, procuradores diferentes…',
      label: 'Motivo da dobra',
    },
    fatalDate: { fallback: 'Escolher data', label: 'Data fatal' },
    internalDate: {
      fallback: '2 dias úteis antes da fatal',
      label: 'Data interna',
    },
    kind: { fallback: 'Escolher tipo', label: propertyLabels.type },
    manualReason: {
      fallback: 'Por que a data não foi contada',
      label: 'Motivo',
    },
    owner: { fallback: 'Escolher responsável', label: propertyLabels.owner },
  },
  manual: {
    back: 'Voltar para a contagem',
    notice: 'Sem contagem automática.',
  },
  name: { fallback: 'Dê um nome ao prazo', label: 'Nome do prazo' },
  origin: {
    active: 'Já tem prazo ativo',
    activeDeadline: (name, day) => `${name}, fatal ${day}`,
    empty: 'Nenhum processo encontrado.',
    lawsuits: 'Processos',
    publications: 'Publicações para decidir',
    results: 'De onde vem o prazo',
    search: 'Buscar processo pelo título ou número',
    submit: 'Continuar',
    submitting: 'Abrindo',
  },
  publication: { heading: 'Publicação', read: 'Ler inteira' },
  regime: 'Tipo de dia',
  regimes: { business: 'dias úteis', calendar: 'dias corridos' },
  required: 'Obrigatório',
  submit: 'Criar prazo',
  submitting: 'Criando',
  title: 'Novo prazo',
}

export const recordDialogLegal2PtBr = { labels }
