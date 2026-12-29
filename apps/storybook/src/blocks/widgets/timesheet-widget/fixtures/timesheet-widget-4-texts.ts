import { defaultTimesheetWidget4Labels } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-4/labels'
import { toPtBr } from '../../../../config/translate.ts'

export const timesheetWidget4PtBr = {
  labels: {
    ...toPtBr(defaultTimesheetWidget4Labels, {
      'Running time': 'Tempo correndo',
      'Timer unavailable': 'Cronômetro indisponível',
      'Loading the timer': 'Carregando o cronômetro',
      'No task': 'Sem tarefa',
      'Try again': 'Tentar novamente',
      'Start {task}': 'Iniciar {task}',
      'Stop {task}': 'Parar {task}',
      Timer: 'Cronômetro',
    }),
  },
}
