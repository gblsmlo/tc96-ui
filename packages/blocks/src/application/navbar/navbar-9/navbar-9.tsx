'use client'

import {
  GitBranchIcon,
  PlayIcon,
  RocketLaunchIcon,
  ShareNetworkIcon,
  TagIcon,
} from '@phosphor-icons/react'
import {
  Navbar,
  NavbarEnd,
  NavbarStart,
} from '@tc96/patterns/navbar/composition/navbar/navbar'
import { NavbarBrand } from '@tc96/patterns/navbar/composition/navbar-brand/navbar-brand'
import { NavbarBreadcrumb } from '@tc96/patterns/navbar/composition/navbar-breadcrumb/navbar-breadcrumb'
import { NavbarSwitcher } from '@tc96/patterns/navbar/composition/navbar-switcher/navbar-switcher'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import { defaultNavbar9Labels } from './labels'
import type { Navbar9BranchKind, Navbar9Props } from './types'

const kindOrder = [
  'branch',
  'tag',
  'deploy',
] as const satisfies Navbar9BranchKind[]

const kindIcon = {
  branch: GitBranchIcon,
  deploy: RocketLaunchIcon,
  tag: TagIcon,
} as const satisfies Record<Navbar9BranchKind, unknown>

/**
 * Repository header with the product name, a path breadcrumb, a
 * branch/tag/deploy picker grouped by ref kind, a run button and a share
 * button. It assembles the `navbar` pattern.
 */
export function Navbar9({
  branch = '',
  branches = [],
  labels: labelsProp,
  logo,
  name,
  onBranchChange,
  onRun,
  onShare,
  path,
  renderLink,
  running = false,
}: Readonly<Navbar9Props>): ReactElement {
  const labels = {
    ...defaultNavbar9Labels,
    ...labelsProp,
    kinds: { ...defaultNavbar9Labels.kinds, ...labelsProp?.kinds },
  }
  const groups = kindOrder
    .map((kind) => {
      const Icon = kindIcon[kind]
      return {
        label: labels.kinds[kind],
        options: branches
          .filter((item) => (item.kind ?? 'branch') === kind)
          .map((item) => ({
            badge: item.default ? (
              <Badge variant="secondary">{labels.defaultBadge}</Badge>
            ) : null,
            icon: <Icon aria-hidden="true" />,
            id: item.id,
            label: item.label,
          })),
      }
    })
    .filter((group) => group.options.length > 0)
  const current = branches.find((item) => item.id === branch)

  return (
    <Navbar labels={{ breadcrumb: labels.path }} renderLink={renderLink}>
      <NavbarStart>
        <NavbarBrand logo={logo} name={name} />
        <NavbarBreadcrumb items={path} />
      </NavbarStart>
      <NavbarEnd>
        {onShare ? (
          <Button onClick={onShare} size="sm" variant="ghost">
            <ShareNetworkIcon aria-hidden="true" />
            <span className="max-sm:sr-only">{labels.share}</span>
          </Button>
        ) : null}
        {onRun ? (
          <Button
            disabled={running}
            onClick={onRun}
            size="sm"
            variant="outline"
          >
            <PlayIcon aria-hidden="true" />
            {running ? labels.running : labels.run}
          </Button>
        ) : null}
        {groups.length > 0 && onBranchChange ? (
          <NavbarSwitcher
            groups={groups}
            icon={<GitBranchIcon aria-hidden="true" />}
            label={labels.branchTrigger(current?.label ?? branch)}
            onValueChange={onBranchChange}
            value={branch}
            variant="outline"
          />
        ) : null}
      </NavbarEnd>
    </Navbar>
  )
}
