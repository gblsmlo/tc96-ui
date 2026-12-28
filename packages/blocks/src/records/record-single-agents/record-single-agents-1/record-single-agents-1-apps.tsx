'use client'

import type { PropertyIcon } from '@tc96/patterns/properties/core'
import { RecordGroupView } from '@tc96/patterns/record-group/composition/record-group-view/record-group-view'
import type { RecordGroupViewProps } from '@tc96/patterns/record-group/core'
import { useMemo } from 'react'
import type { RecordSingleAgents1Schemas } from './schema-ui'
import type { RecordSingleAgents1App } from './types'

function appLogo(svg: string): PropertyIcon {
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  return function AppLogo() {
    return <img alt="" className="size-4 object-contain" src={src} />
  }
}

interface RecordSingleAgents1AppsProps extends Omit<
  RecordGroupViewProps<RecordSingleAgents1Schemas['groups']['apps']>,
  'value'
> {
  apps?: readonly RecordSingleAgents1App[]
}

/** The apps of the agent, each with its logo; one without a logo keeps the icon of the group. */
export function RecordSingleAgents1Apps({
  apps,
  icons,
  ...group
}: Readonly<RecordSingleAgents1AppsProps>) {
  const logos = useMemo(
    () =>
      Object.fromEntries(
        (apps ?? []).flatMap(({ id, logo }) =>
          logo ? [[`logo:${id}`, appLogo(logo.svg)]] : [],
        ),
      ),
    [apps],
  )

  return (
    <RecordGroupView
      {...group}
      icons={{ ...icons, ...logos }}
      value={apps?.map(({ logo, ...app }) =>
        logo ? { ...app, icon: `logo:${app.id}` } : app,
      )}
    />
  )
}
