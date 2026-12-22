'use client'

import {
  DotsThreeIcon,
  PlayIcon,
  PlusIcon,
  SparkleIcon,
} from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { FlowShortcutsPopover } from '@tc96/patterns/flow/canvas/components/flow-shortcuts-popover'
import { Spinner } from '@tc96/primitives/spinner'
import type { ReactElement, ReactNode } from 'react'
import type { FlowPageLabels } from './types'

export interface FlowPageHeaderProps {
  /** Disables Adicionar passo, for a locked canvas. */
  addStepDisabled?: boolean
  /** Extra items of the Ações menu. */
  children?: ReactNode
  /** Resolved page labels. */
  labels: FlowPageLabels
  /** Name of the workflow or agent. */
  name: string
  /** Called by Adicionar passo. */
  onAddStep?: () => void
  /** Called by Pergunte à IA; without it the button is not rendered. */
  onAskAi?: () => void
  /** Called by the run action. */
  onRun?: () => void
  /** Disables the run action and shows a spinner. */
  running?: boolean
}

/** Bar of a flow page: the name of the flow and its actions (Atalhos, Pergunte à IA, Adicionar passo, run and the Ações menu). */
export function FlowPageHeader({
  addStepDisabled = false,
  children,
  labels,
  name,
  onAddStep,
  onAskAi,
  onRun,
  running = false,
}: Readonly<FlowPageHeaderProps>): ReactElement {
  return (
    <header
      className="flex shrink-0 flex-wrap items-center gap-2 border-b px-4 py-2"
      data-slot="flow-page-header"
    >
      <h2 className="min-w-0 flex-1 truncate font-medium text-sm">{name}</h2>
      <div className="flex items-center gap-2">
        <FlowShortcutsPopover labels={labels.shortcuts} />
        {onAskAi ? (
          <Button aria-label={labels.askAi} onClick={onAskAi} variant="outline">
            <SparkleIcon aria-hidden="true" />
            <span className="max-sm:sr-only">{labels.askAi}</span>
          </Button>
        ) : null}
        {onAddStep ? (
          <Button
            aria-label={labels.addStep}
            disabled={addStepDisabled}
            onClick={onAddStep}
            variant="outline"
          >
            <PlusIcon aria-hidden="true" />
            <span className="max-sm:sr-only">{labels.addStep}</span>
          </Button>
        ) : null}
        {onRun ? (
          <Button aria-label={labels.run} disabled={running} onClick={onRun}>
            {running ? (
              <Spinner aria-hidden="true" />
            ) : (
              <PlayIcon aria-hidden="true" />
            )}
            <span className="max-sm:sr-only">{labels.run}</span>
          </Button>
        ) : null}
        {children ? (
          <Menu>
            <MenuTrigger
              render={
                <Button
                  aria-label={labels.actions}
                  size="icon"
                  variant="outline"
                />
              }
            >
              <DotsThreeIcon aria-hidden="true" />
            </MenuTrigger>
            <MenuPopup align="end">{children}</MenuPopup>
          </Menu>
        ) : null}
      </div>
    </header>
  )
}
