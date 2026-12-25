import { CubeIcon, GitBranchIcon, LightningIcon } from '@phosphor-icons/react'
import { IconFrame } from '@tc96/primitives/icon-frame'
import type { ReactElement, ReactNode } from 'react'
import type { FlowStepType } from '../../canvas/core'

const kindIcons = {
  action: CubeIcon,
  condition: GitBranchIcon,
  trigger: LightningIcon,
} as const

interface StepTypeIconProps {
  icon?: ReactNode
  type?: FlowStepType
}

export function StepTypeGlyph({
  icon,
  type,
}: Readonly<StepTypeIconProps>): ReactNode {
  const KindIcon = kindIcons[type?.kind ?? 'action']
  return icon ?? <KindIcon aria-hidden="true" />
}

export function StepTypeIcon(props: Readonly<StepTypeIconProps>): ReactElement {
  return (
    <IconFrame shape="rounded" size="sm">
      <StepTypeGlyph {...props} />
    </IconFrame>
  )
}
