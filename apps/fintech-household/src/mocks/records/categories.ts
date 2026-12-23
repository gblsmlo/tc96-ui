import type { Category, CategoryDirection, Tag } from '../../domain/types.ts'

const categoriesOf = (
  workspaceId: string,
  direction: CategoryDirection,
  names: readonly [id: string, name: string, parentId?: string][],
): Category[] =>
  names.map(([id, name, parentId = null]) => ({
    archived: false,
    direction,
    id,
    name,
    parentId,
    workspaceId,
  }))

export const categories: Category[] = [
  ...categoriesOf('ws-casa', 'expense', [
    ['cat-housing', 'Moradia'],
    ['cat-rent', 'Aluguel', 'cat-housing'],
    ['cat-condo', 'Condomínio', 'cat-housing'],
    ['cat-market', 'Mercado'],
    ['cat-fair', 'Feira', 'cat-market'],
    ['cat-school', 'Educação'],
    ['cat-bills', 'Contas da casa'],
    ['cat-energy', 'Energia', 'cat-bills'],
    ['cat-water', 'Água', 'cat-bills'],
    ['cat-internet', 'Internet', 'cat-bills'],
    ['cat-health', 'Saúde'],
    ['cat-health-plan', 'Plano de saúde', 'cat-health'],
    ['cat-pharmacy', 'Farmácia', 'cat-health'],
    ['cat-leisure', 'Lazer'],
    ['cat-restaurants', 'Restaurantes', 'cat-leisure'],
    ['cat-streaming', 'Streaming', 'cat-leisure'],
    ['cat-transport', 'Transporte'],
    ['cat-appliances', 'Eletrodomésticos'],
    ['cat-travel', 'Viagens'],
    ['cat-gifts', 'Presentes'],
  ]),
  {
    archived: true,
    direction: 'expense',
    id: 'cat-pet',
    name: 'Pet',
    parentId: null,
    workspaceId: 'ws-casa',
  },
  ...categoriesOf('ws-casa', 'income', [
    ['cat-contributions', 'Contribuições'],
    ['cat-refunds', 'Reembolsos'],
  ]),
  ...categoriesOf('ws-helena', 'expense', [
    ['cat-helena-home', 'Contribuição para a casa'],
    ['cat-helena-food', 'Alimentação'],
    ['cat-helena-care', 'Bem-estar'],
    ['cat-helena-gym', 'Academia', 'cat-helena-care'],
    ['cat-helena-shopping', 'Compras'],
    ['cat-helena-courses', 'Cursos'],
  ]),
  ...categoriesOf('ws-helena', 'income', [['cat-helena-salary', 'Salário']]),
  ...categoriesOf('ws-caio', 'expense', [
    ['cat-caio-home', 'Contribuição para a casa'],
    ['cat-caio-sports', 'Esportes'],
    ['cat-caio-music', 'Música'],
  ]),
  ...categoriesOf('ws-caio', 'income', [['cat-caio-salary', 'Salário']]),
]

export const tags: Tag[] = [
  {
    colorClassName: 'bg-sky-700 dark:bg-sky-500',
    id: 'tag-trip',
    name: 'Viagem',
    workspaceId: 'ws-casa',
  },
  {
    colorClassName: 'bg-emerald-700 dark:bg-emerald-500',
    id: 'tag-christmas',
    name: 'Natal',
    workspaceId: 'ws-casa',
  },
  {
    colorClassName: 'bg-violet-700 dark:bg-violet-500',
    id: 'tag-bia',
    name: 'Bia',
    workspaceId: 'ws-casa',
  },
  {
    colorClassName: 'bg-amber-700 dark:bg-amber-500',
    id: 'tag-helena-work',
    name: 'Trabalho',
    workspaceId: 'ws-helena',
  },
]
