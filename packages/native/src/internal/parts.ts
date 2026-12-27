import * as React from 'react'

/** Whether a child is an element of this component: the direct children tell a container which parts it has. */
export const isPart = (child: React.ReactNode, part: React.ElementType) =>
  React.isValidElement(child) && child.type === part
