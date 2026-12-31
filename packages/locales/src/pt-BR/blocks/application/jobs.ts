export const jobs1Labels = {
  errorTitle: 'Não foi possível carregar as vagas',
  loading: 'Carregando vagas',
  apply: 'Candidatar-se',
  applyTo: (title: string, company: string) =>
    `Candidatar-se a ${title} em ${company}`,
  emptyDescription: 'As vagas recomendadas para você aparecem aqui.',
  emptyTitle: 'Nenhuma vaga recomendada',
  salary: (min: string, max: string) => `${min} a ${max}`,
  save: (title: string) => `Salvar vaga ${title}`,
  title: 'Vagas recomendadas',
  unsave: (title: string) => `Remover ${title} das vagas salvas`,
  workModes: { hybrid: 'Híbrido', onsite: 'Presencial', remote: 'Remoto' },
}
