import {
  AppWindowIcon,
  ChatCircleTextIcon,
  CpuIcon,
  HardDrivesIcon,
  LightningIcon,
  PlugsConnectedIcon,
  PuzzlePieceIcon,
  StackIcon,
  UsersThreeIcon,
} from '@phosphor-icons/react'
import type { PropertyIcon } from '@tc96/patterns/properties/core'

export const recordSingleAgents1Icons: Readonly<Record<string, PropertyIcon>> =
  {
    app: AppWindowIcon,
    concurrency: StackIcon,
    conversation: ChatCircleTextIcon,
    event: LightningIcon,
    mcpServer: PlugsConnectedIcon,
    model: CpuIcon,
    runtime: HardDrivesIcon,
    skill: PuzzlePieceIcon,
    team: UsersThreeIcon,
  }
