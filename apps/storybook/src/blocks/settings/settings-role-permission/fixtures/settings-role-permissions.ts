export const roles = [
  { label: 'Administrador', value: 'admin' },
  { label: 'Editor', value: 'editor' },
  { label: 'Leitor', value: 'viewer' },
]

export const capabilities = [
  {
    description: 'Convidar e remover pessoas do workspace.',
    id: 'manage-members',
    roles: ['admin'],
    title: 'Gerenciar membros',
  },
  {
    description: 'Alterar plano, cartão e notas fiscais.',
    id: 'manage-billing',
    roles: ['admin'],
    title: 'Gerenciar cobrança',
  },
  {
    description: 'Criar, editar e arquivar leads.',
    id: 'edit-leads',
    roles: ['admin', 'editor'],
    title: 'Editar leads',
  },
  {
    description: 'Baixar listas e relatórios em CSV.',
    id: 'export-data',
    roles: ['admin', 'editor'],
    title: 'Exportar dados',
  },
]
