import { defaultFinanceWidget17Labels } from '@tc96/blocks/widgets/finance-widget/finance-widget-17/labels'
import { toPtBr } from '../../../../config/translate.ts'
import { widgetLoadLabels } from '../../shared/widget-load-labels-texts.ts'

export const financeWidget17PtBr = {
  labels: {
    ...toPtBr(defaultFinanceWidget17Labels, {
      Against: 'Contra',
      'Buy now': 'Comprar agora',
      'Could not load the decision': 'Não foi possível carregar a decisão',
      Drop: 'Desistir',
      For: 'A favor',
      'Free this month': 'Livre neste mês',
      'Has not voted': 'Ainda não votou',
      'Loading the decision': 'Carregando a decisão',
      'The free money pays for it and {amount} stays free':
        'O dinheiro livre paga e ainda sobram {amount}',
      'Turn into a goal': 'Transformar em meta',
      'Votes of the house': 'Votos da casa',
      Wait: 'Esperar',
      'Your vote': 'Seu voto',
      'delays {goal}': 'atrasa {goal}',
      'saving {amount} a month': 'guardando {amount} por mês',
      '{amount} above the free money': '{amount} acima do dinheiro livre',
      '{count} month': '{count} mês',
      '{count} months': '{count} meses',
    }),
    ...widgetLoadLabels,
  },
}
