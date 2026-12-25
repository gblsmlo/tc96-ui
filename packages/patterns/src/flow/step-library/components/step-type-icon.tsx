import { CubeIcon, GitBranchIcon, LightningIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/primitives/icon-frame'
import type { ReactElement, ReactNode } from 'react'
import type { FlowStepType } from '../../canvas/core'

const kindIcons = {
  action: CubeIcon,
  condition: GitBranchIcon,
  trigger: LightningIcon,
} as const

export function StepTypeIcon({
  icon,
  type,
}: Readonly<{ icon?: ReactNode; type: FlowStepType }>): ReactElement {
  const KindIcon = kindIcons[type.kind ?? 'action']
  return (
    <IconFrame shape="rounded" size="sm">
      {icon ?? <KindIcon aria-hidden="true" />}
    </IconFrame>
  )
}
