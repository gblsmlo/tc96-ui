import { TrayIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@tc96/primitives/empty'
import { Input } from '@tc96/primitives/input'
import type { ComponentType, ReactNode } from 'react'

export const EmptyCanvas = (Story: ComponentType) => (
  <div className="w-2xl max-w-full">
    <Story />
  </div>
)

const AddButton = () => <Button size="sm">Add item</Button>

type EmptyPartsProps = {
  actions?: ReactNode
  description?: ReactNode
  media?: boolean
  mediaVariant?: 'default' | 'icon'
  title?: string
}

export const EmptyParts = ({
  actions = <AddButton />,
  description = 'Items you add show up here.',
  media = true,
  mediaVariant,
  title = 'No items yet',
}: EmptyPartsProps) => (
  <>
    <EmptyHeader>
      {media ? (
        <EmptyMedia variant={mediaVariant}>
          <TrayIcon aria-hidden="true" />
        </EmptyMedia>
      ) : null}
      {title ? <EmptyTitle>{title}</EmptyTitle> : null}
      {description ? <EmptyDescription>{description}</EmptyDescription> : null}
    </EmptyHeader>
    {actions ? <EmptyContent>{actions}</EmptyContent> : null}
  </>
)

export const emptyArgs = { children: <EmptyParts /> }

export const actionPair = (
  <div className="flex gap-2">
    <AddButton />
    <Button size="sm" variant="outline">
      Import items
    </Button>
  </div>
)

export const inputAndAction = (
  <>
    <Input aria-label="Item name" placeholder="Item name" />
    <AddButton />
  </>
)

export const descriptionWithLink = (
  <>
    Items you add show up here. <a href="#items">Learn about items</a>
  </>
)

const TitledTile = ({
  className,
  title,
  variant,
}: {
  className?: string
  title: string
  variant?: 'default' | 'icon'
}) => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia className={className} variant={variant}>
        <TrayIcon aria-label={`${title} icon`} role="img" />
      </EmptyMedia>
      <EmptyTitle>{title}</EmptyTitle>
    </EmptyHeader>
  </Empty>
)

export const NamedMedia = () => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia aria-label="Empty tray" role="img" variant="icon">
        <TrayIcon aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle>No items yet</EmptyTitle>
    </EmptyHeader>
  </Empty>
)

export const TileComparison = () => (
  <div className="flex">
    <TitledTile title="Bare" />
    <TitledTile title="Tile" variant="icon" />
    <TitledTile className="size-12" title="Large tile" variant="icon" />
  </div>
)
