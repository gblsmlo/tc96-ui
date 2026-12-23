import { inviteStatus } from '../../domain/access.ts'
import { formatDay } from '../../domain/format.ts'
import type { Day, Invite } from '../../domain/types.ts'

export const sentText = (invite: Invite, today: Day): string => {
  const validity =
    inviteStatus(invite, today) === 'expired' ? 'expirado em' : 'vale até'
  return `em ${formatDay(invite.sentOn)}, ${validity} ${formatDay(invite.expiresOn)}`
}

export const statusText = (invite: Invite, today: Day): string =>
  inviteStatus(invite, today) === 'expired' ? 'Expirado' : 'Pendente'
