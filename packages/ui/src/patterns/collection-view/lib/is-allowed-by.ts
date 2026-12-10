import type { CollectionViewWhen } from '../types/definition'

export function isAllowedBy(
  when: CollectionViewWhen | undefined,
  record: object,
): boolean {
  throw new Error('not implemented')
}
