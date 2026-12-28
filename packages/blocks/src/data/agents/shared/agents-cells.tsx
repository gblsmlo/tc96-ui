import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  type AvatarSize,
} from '@tc96/primitives/avatar'
import { getInitials } from '@tc96/core/helpers/initials'
import { defineStatusAppearance } from '@tc96/primitives/lib/vocabulary'
import {
  DataSelect,
  dataSelectOptions,
} from '../../shared/properties/data-properties'
import { agentStatuses } from './agents-options'
import type { AgentBase, AgentStatus } from './types'

export const agentStatusAppearance = defineStatusAppearance<AgentStatus>({
  failed: 'failed',
  idle: 'idle',
  paused: 'paused',
  running: 'running',
})

/** The image of the agent, or its initials. The name is written beside it, so assistive technology skips it. */
export function AgentAvatar({
  agent,
  size,
}: Readonly<{
  agent: Pick<AgentBase, 'imageUrl' | 'name'>
  size?: AvatarSize
}>) {
  return (
    <Avatar aria-hidden="true" size={size}>
      {agent.imageUrl ? <AvatarImage alt="" src={agent.imageUrl} /> : null}
      <AvatarFallback>{getInitials(agent.name)}</AvatarFallback>
    </Avatar>
  )
}

/** The status of the agent, read-only. */
export function AgentStatusValue({
  ariaLabel,
  labels,
  status,
}: Readonly<{
  ariaLabel: string
  labels: Record<AgentStatus, string>
  status: AgentStatus
}>) {
  return (
    <DataSelect
      ariaLabel={ariaLabel}
      options={dataSelectOptions(agentStatuses, labels, agentStatusAppearance)}
      value={status}
    />
  )
}
