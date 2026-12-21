'use client'

import { renderAnchor } from '@tc96/primitives/render-anchor'
import type { ReactElement } from 'react'
import { createPortal } from 'react-dom'
import {
  FlowPageActions,
  type FlowPageActionsProps,
  FlowPageHeader,
} from '../../shared/flow-page-header'
import type { FlowBreadcrumbItem, FlowRenderLink } from '../../shared/types'
import { flow2Labels } from './flow-2-labels'

export interface Flow2ActionsProps extends Omit<
  FlowPageActionsProps,
  'labels'
> {
  /** Element that receives the actions through a portal; `undefined` keeps the in-page header, `null` renders nothing. */
  actionsContainer?: Element | null
  /** Breadcrumb trail of the in-page header. */
  breadcrumbs?: FlowBreadcrumbItem[]
  /** Page labels; defaults to the agent labels. */
  labels?: FlowPageActionsProps['labels']
  /** Name of the agent. */
  name: string
  /** Builds the element of each breadcrumb link. */
  renderLink?: FlowRenderLink
}

/** Page actions of `Flow2`: the in-page header when no container is given, or the actions portaled into an app header element. */
export function Flow2Actions({
  actionsContainer,
  breadcrumbs,
  labels = flow2Labels,
  name,
  renderLink = renderAnchor,
  ...rest
}: Readonly<Flow2ActionsProps>): ReactElement | null {
  if (actionsContainer === undefined) {
    return (
      <FlowPageHeader
        {...rest}
        labels={labels}
        breadcrumbs={breadcrumbs}
        name={name}
        renderLink={renderLink}
      />
    )
  }
  if (!actionsContainer) {
    return null
  }
  return createPortal(
    <FlowPageActions {...rest} labels={labels} />,
    actionsContainer,
  )
}
