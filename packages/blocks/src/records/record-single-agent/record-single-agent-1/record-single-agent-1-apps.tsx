'use client'

import type { PropertyIcon } from '@tc96/patterns/properties/core'
import { RecordGroupView } from '@tc96/patterns/records/record-group/composition/record-group-view/record-group-view'
import type { RecordGroupViewProps } from '@tc96/patterns/records/record-group/core'
import { useMemo } from 'react'
import type { RecordSingleAgent1Schemas } from './schema-ui'
import type { RecordSingleAgent1App } from './types'

function appLogo(svg: string): PropertyIcon {
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  return function AppLogo() {
    return <img alt="" className="size-4 object-contain" src={src} />
  }
}

interface RecordSingleAgent1AppsProps extends Omit<
  RecordGroupViewProps<RecordSingleAgent1Schemas['groups']['apps']>,
  'value'
> {
  apps?: readonly RecordSingleAgent1App[]
}

/** The apps of the agent, each with its logo; one without a logo keeps the icon of the group. */
export function RecordSingleAgent1Apps({
  apps,
  icons,
  ...group
}: Readonly<RecordSingleAgent1AppsProps>) {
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
