import type { CollectionViewCatalogsOf } from '@tc96/ui/patterns/collection-view/parts'
import type { teamView } from './team-view'
import type { TeamMember } from './types'

const optionsOf = (labels: readonly string[]) =>
  [...new Set(labels)].map((label) => ({ id: label, label }))

/** The options of the Papel and Time filters: every role and team of `members`, in order of appearance. Pass every member, not only the page on screen. */
export function teamCatalogsOf(
  members: readonly TeamMember[],
): CollectionViewCatalogsOf<typeof teamView> {
  return {
    roles: optionsOf(members.map((member) => member.role.label)),
    teams: optionsOf(members.map((member) => member.team.name)),
  }
}
