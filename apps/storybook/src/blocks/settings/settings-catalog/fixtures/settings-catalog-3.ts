import { vocabulary } from '@tc96/locales/pt-BR/vocabulary'

export const slaRules = [
  {
    action: 'Adicionar SLA de 2 dias úteis',
    field: vocabulary.property.stage,
    id: 'rule-proposta',
    operator: 'é igual a',
    value: 'Proposta',
  },
  {
    action: 'Adicionar SLA de 1 dia útil',
    field: vocabulary.property.priority,
    id: 'rule-prioridade-alta',
    operator: 'é',
    value: 'Alta',
  },
  {
    action: 'Remover SLA',
    field: 'Tag',
    id: 'rule-cliente-inativo',
    operator: 'contém',
    value: 'Cliente inativo',
  },
]
