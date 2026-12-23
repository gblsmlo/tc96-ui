import type { SettingsCatalog9 } from '@tc96/blocks/application/settings/catalog/settings-catalog-9'
import type { ComponentProps } from 'react'
import type { CategoryWithUsage } from '../../api/settings.ts'

type CatalogCategory = ComponentProps<
  typeof SettingsCatalog9
>['categories'][number]

const recordOf = ({
  direction,
  id,
  name,
  transactionCount,
}: CategoryWithUsage): CatalogCategory => ({
  direction,
  entries: transactionCount,
  id,
  name,
})

/** The active categories with their subcategories, and the archived ones. */
export function catalogOf(categories: readonly CategoryWithUsage[]) {
  const childrenOf = (parentId: string) =>
    categories.filter((category) => category.parentId === parentId)
  const roots = categories.filter(({ parentId }) => parentId === null)
  const active = roots
    .filter(({ archived }) => !archived)
    .map((root) => ({
      ...recordOf(root),
      subcategories: childrenOf(root.id)
        .filter(({ archived }) => !archived)
        .map(recordOf),
    }))
  const archived = roots.flatMap((root) => {
    const gone = childrenOf(root.id).filter((child) => child.archived)
    if (root.archived)
      return [{ ...recordOf(root), subcategories: gone.map(recordOf) }]
    // The block names no parent for a lone archived subcategory.
    return gone.map((child) => ({
      ...recordOf(child),
      name: `${child.name} (em ${root.name})`,
    }))
  })
  return { active, archived }
}
