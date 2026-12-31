export const directionDots = {
  expense: 'bg-red-700 dark:bg-red-500',
  income: 'bg-green-700 dark:bg-green-500',
}

interface Category {
  direction: keyof typeof directionDots
  entries: number
  id: string
  name: string
}

export const categories: (Category & {
  subcategories: Omit<Category, 'direction'>[]
})[] = [
  {
    direction: 'income',
    entries: 48,
    id: 'cat-honorarios',
    name: 'Honorários',
    subcategories: [
      { entries: 12, id: 'cat-honorarios-consultas', name: 'Consultas' },
    ],
  },
  {
    direction: 'expense',
    entries: 21,
    id: 'cat-custas',
    name: 'Custas processuais',
    subcategories: [],
  },
  {
    direction: 'expense',
    entries: 1,
    id: 'cat-despesas',
    name: 'Despesas administrativas',
    subcategories: [
      { entries: 6, id: 'cat-despesas-aluguel', name: 'Aluguel' },
    ],
  },
]

export const archivedCategories: Category[] = [
  {
    direction: 'expense',
    entries: 0,
    id: 'cat-viagens',
    name: 'Viagens antigas',
  },
]
