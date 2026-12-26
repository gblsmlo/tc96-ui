import { sectionLoadLabels } from '../../shared/section-load-labels-texts.ts'
import type { Jobs1Labels } from '@tc96/blocks/application/jobs/jobs-1/types'

const labels: Jobs1Labels = {
  ...sectionLoadLabels,
  errorTitle: 'Não foi possível carregar as vagas',
  loading: 'Carregando vagas',
  apply: 'Candidatar-se',
  applyTo: (title, company) => `Candidatar-se a ${title} em ${company}`,
  emptyDescription: 'As vagas recomendadas para você aparecem aqui.',
  emptyTitle: 'Nenhuma vaga recomendada',
  salary: (min, max) => `${min} a ${max}`,
  save: (title) => `Salvar vaga ${title}`,
  title: 'Vagas recomendadas',
  unsave: (title) => `Remover ${title} das vagas salvas`,
  workModes: { hybrid: 'Híbrido', onsite: 'Presencial', remote: 'Remoto' },
}

export const jobs1PtBr = { labels }
