import { defaultTimesheetWidget3Labels } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-3/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const timesheetWidget3PtBr = {
  labels: {
    ...toPtBr(defaultTimesheetWidget3Labels, {
      Duration: 'Duração',
      'Write the duration as 1:30, 1h30, 90min or 1.5.':
        'Escreva a duração como 1:30, 1h30, 90min ou 1,5.',
      'Running time': 'Tempo correndo',
      Log: 'Registrar',
      Start: 'Iniciar',
      Stop: 'Parar',
      'Could not load the time': 'Não foi possível carregar o tempo',
      'Loading the time': 'Carregando o tempo',
      'of {estimate} estimated': 'de {estimate} estimadas',
      'Time against the estimate': 'Tempo em relação à estimativa',
    }),
    ...widgetLoadLabels,
  },
}
