import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@tc96/primitives/breadcrumb'
import { Button } from '@tc96/primitives/button'
import {
  Menu,
  MenuItem,
  MenuLinkItem,
  MenuPopup,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { type ComponentProps, Fragment } from 'react'

interface Level {
  href: string
  label: string
}

const rootLevel: Level = { href: '#/', label: 'Home' }

const hiddenLevels: readonly Level[] = [
  { href: '#/documents', label: 'Documents' },
  { href: '#/documents/finance', label: 'Finance' },
]

const parentLevel: Level = {
  href: '#/documents/finance/reports',
  label: 'Reports',
}

type Navigate = (href: string) => void

const LevelLink = ({
  level,
  onNavigate,
}: Readonly<{ level: Level; onNavigate?: Navigate }>) =>
  onNavigate ? (
    <BreadcrumbLink
      onClick={() => onNavigate(level.href)}
      render={(props) => <button {...props} type="button" />}
    >
      {level.label}
    </BreadcrumbLink>
  ) : (
    <BreadcrumbLink href={level.href}>{level.label}</BreadcrumbLink>
  )

const CollapsedMenu = ({ onNavigate }: Readonly<{ onNavigate?: Navigate }>) => (
  <Menu>
    <MenuTrigger
      aria-label={`Show ${hiddenLevels.length} more levels`}
      render={<Button size="icon-sm" variant="ghost" />}
    >
      <BreadcrumbEllipsis />
    </MenuTrigger>
    <MenuPopup align="start">
      {hiddenLevels.map((level) =>
        onNavigate ? (
          <MenuItem key={level.href} onClick={() => onNavigate(level.href)}>
            {level.label}
          </MenuItem>
        ) : (
          <MenuLinkItem href={level.href} key={level.href}>
            {level.label}
          </MenuLinkItem>
        ),
      )}
    </MenuPopup>
  </Menu>
)

export type BreadcrumbTrailProps = ComponentProps<typeof Breadcrumb> & {
  collapsed?: 'ellipsis' | 'menu'
  onNavigate?: Navigate
  page?: string
  separator?: string
}

export const BreadcrumbTrail = ({
  collapsed,
  onNavigate,
  page = 'Annual report',
  separator,
  ...props
}: Readonly<BreadcrumbTrailProps>) => {
  const divider = () => <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>

  return (
    <Breadcrumb {...props}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <LevelLink level={rootLevel} onNavigate={onNavigate} />
        </BreadcrumbItem>
        {divider()}
        {collapsed ? (
          <>
            <BreadcrumbItem>
              {collapsed === 'ellipsis' ? (
                <BreadcrumbEllipsis />
              ) : (
                <CollapsedMenu onNavigate={onNavigate} />
              )}
            </BreadcrumbItem>
            {divider()}
          </>
        ) : (
          hiddenLevels.map((level) => (
            <Fragment key={level.href}>
              <BreadcrumbItem>
                <LevelLink level={level} onNavigate={onNavigate} />
              </BreadcrumbItem>
              {divider()}
            </Fragment>
          ))
        )}
        <BreadcrumbItem>
          <LevelLink level={parentLevel} onNavigate={onNavigate} />
        </BreadcrumbItem>
        {page ? (
          <>
            {divider()}
            <BreadcrumbItem>
              <BreadcrumbPage>{page}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        ) : null}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export const NarrowBreadcrumbTrail = (
  props: Readonly<BreadcrumbTrailProps>,
) => (
  <div className="w-48">
    <BreadcrumbTrail {...props} />
  </div>
)
