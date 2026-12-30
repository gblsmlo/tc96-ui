import {
  CalendarBlankIcon,
  ChatsCircleIcon,
  DatabaseIcon,
  GitBranchIcon,
  LightningIcon,
  UsersIcon,
} from '@phosphor-icons/react'
import { type FlowStepDockProps, groupStepTypes } from '@tc96/patterns'
import type { ReactNode } from 'react'
import { leadRoutingStepTypes } from '../../../blocks/application/flow/fixtures/lead-routing'

export const stepDockControls = {
  include: ['disabled'] satisfies (keyof FlowStepDockProps)[],
}

export const stepDockGroups = groupStepTypes(leadRoutingStepTypes)

export const stepDockGroupIcons: Record<string, ReactNode> = {
  Agenda: <CalendarBlankIcon aria-hidden="true" />,
  Comunicação: <ChatsCircleIcon aria-hidden="true" />,
  Dados: <UsersIcon aria-hidden="true" />,
  Database: <DatabaseIcon aria-hidden="true" />,
  Fluxo: <GitBranchIcon aria-hidden="true" />,
  Gatilhos: <LightningIcon aria-hidden="true" />,
}
