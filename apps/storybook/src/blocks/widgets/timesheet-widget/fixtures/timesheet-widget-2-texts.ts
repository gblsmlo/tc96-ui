import { defaultTimesheetWidget2Labels } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-2/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const timesheetWidget2PtBr = {
  labels: {
    ...toPtBr(defaultTimesheetWidget2Labels, {
      'Next week': 'Próxima semana',
      'Previous week': 'Semana anterior',
      Reopen: 'Reabrir',
      'Submit week': 'Enviar semana',
      Submitted: 'Enviada',
      Activity: 'Atividade',
      'Add activity': 'Adicionar atividade',
      'Total of the day': 'Total do dia',
      'No activity in this week': 'Nenhuma atividade nesta semana',
      'Could not load the week': 'Não foi possível carregar a semana',
      'Fill from last week': 'Completar com a semana anterior',
      'Loading the week': 'Carregando a semana',
    }),
    ...widgetLoadLabels,
  },
}
