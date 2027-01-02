import { vocabulary } from '../../vocabulary'
import { flow1Texts } from '../data/flow'

export const recordSingleFlow1Labels = {
  closeList: 'Fechar lista',
  columnField: 'Campo',
  columnFormat: 'Formato',
  columnValue: 'Valor',
  copy: 'Copiar JSON',
  copyValue: (field: string) => `Copiar ${field}`,
  formats: {
    date: 'Data',
    empty: 'Vazio',
    list: 'Lista',
    number: 'Número',
    text: 'Texto',
  },
  mismatch: (received: string, expected: string) =>
    `${received}, esperado ${expected.toLocaleLowerCase('pt-BR')}`,
  noValue: 'Sem valor',
  properties: {
    duration: flow1Texts.labels.columns.duration,
    format: 'Formato',
    status: vocabulary.property.status,
    statusText: 'Status Text',
  },
  resizeList: 'Largura da lista de requisições',
  response: 'Corpo da resposta',
  statuses: flow1Texts.labels.options.status,
  view: 'Ver corpo como',
  views: { fields: 'Campos', json: 'JSON' },
}
