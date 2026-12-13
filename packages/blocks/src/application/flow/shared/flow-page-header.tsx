'use client'

import {
  DotsThreeIcon,
  PlayIcon,
  PlusIcon,
  SparkleIcon,
} from '@phosphor-icons/react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@tc96/primitives/breadcrumb'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { FlowShortcutsPopover } from '@tc96/patterns/flow/canvas/components/flow-shortcuts-popover'
import { Spinner } from '@tc96/primitives/spinner'
import { Fragment, type ReactElement, type ReactNode } from 'react'
import type {
  FlowBreadcrumbItem,
  FlowPageLabels,
  FlowRenderLink,
} from './types'

export interface FlowPageActionsProps {
  /** Disables Adicionar passo, for a locked canvas. */
  addStepDisabled?: boolean
  /** Extra items of the Ações menu. */
  children?: ReactNode
  /** Resolved page labels. */
  labels: FlowPageLabels
  /** Called by Adicionar passo. */
  onAddStep?: () => void
  /** Called by Pergunte à IA; without it the button is not rendered. */
  onAskAi?: () => void
  /** Called by the run action. */
  onRun?: () => void
  /** Disables the run action and shows a spinner. */
  running?: boolean
}

export interface FlowPageHeaderProps extends FlowPageActionsProps {
  /** Breadcrumb trail before the name. */
  breadcrumbs?: FlowBreadcrumbItem[]
  /** Current page, shown last in the trail. */
  name: string
  /** Builds the element of each breadcrumb link. */
  renderLink: FlowRenderLink
}

/** In-page header of a flow page: breadcrumb trail, the page name and the actions. */
export function FlowPageHeader({
  addStepDisabled = false,
  breadcrumbs = [],
  children,
  labels,
  name,
  onAddStep,
  onAskAi,
  onRun,
  renderLink,
  running = false,
}: Readonly<FlowPageHeaderProps>): ReactElement {
  return (
    <header
      className="flex shrink-0 flex-wrap items-center gap-2 border-b px-4 py-2"
      data-slot="flow-page-header"
    >
      <Breadcrumb aria-label={labels.breadcrumb} className="min-w-0 flex-1">
        <BreadcrumbList>
          {breadcrumbs.map((item) => (
            <Fragment key={item.label}>
              <BreadcrumbItem className="hidden md:inline-flex">
                {item.href ? (
                  <BreadcrumbLink render={renderLink(item.href)}>
                    {item.label}
                  </BreadcrumbLink>
                ) : (
                  item.label
                )}
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:inline-flex" />
            </Fragment>
          ))}
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate">{name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <FlowPageActions
        addStepDisabled={addStepDisabled}
        labels={labels}
        onAddStep={onAddStep}
        onAskAi={onAskAi}
        onRun={onRun}
        running={running}
      >
        {children}
      </FlowPageActions>
    </header>
  )
}

/** Actions of a flow page (Atalhos, Pergunte à IA, Adicionar passo, run and the Ações menu), without the breadcrumb; rendered in an app header through a portal. */
export function FlowPageActions({
  addStepDisabled = false,
  children,
  labels,
  onAddStep,
  onAskAi,
  onRun,
  running = false,
}: Readonly<FlowPageActionsProps>): ReactElement {
  return (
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
  )
}
