import { defaultTimesheetWidget1Labels } from '@tc96/blocks/widgets/timesheet-widget/timesheet-widget-1/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const timesheetWidget1PtBr = {
  labels: {
    ...toPtBr(defaultTimesheetWidget1Labels, {
      Duration: 'Duração',
      'Write the duration as 1:30, 1h30, 90min or 1.5.':
        'Escreva a duração como 1:30, 1h30, 90min ou 1,5.',
      'Running time': 'Tempo correndo',
      Log: 'Registrar',
      Start: 'Iniciar',
      Stop: 'Parar',
      'Next week': 'Próxima semana',
      'Previous week': 'Semana anterior',
      Reopen: 'Reabrir',
      'Submit week': 'Enviar semana',
      Submitted: 'Enviada',
      'Days of the week': 'Dias da semana',
      'What are you working on?': 'No que você está trabalhando?',
      'No hours on this day': 'Nenhuma hora neste dia',
      'Duration of {entry}': 'Duração de {entry}',
      'Could not load the hours': 'Não foi possível carregar as horas',
      'Loading the hours': 'Carregando as horas',
      'of {target}': 'de {target}',
      Project: 'Projeto',
      'Entry removed': 'Registro removido',
      'Resume {entry}': 'Continuar {entry}',
      Undo: 'Desfazer',
      'No description': 'Sem descrição',
    }),
    ...widgetLoadLabels,
  },
}
