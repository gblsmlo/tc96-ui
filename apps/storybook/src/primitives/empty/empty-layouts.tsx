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

interface ComposedEmptyProps {
  actions?: boolean
  description?: string
  media?: boolean
  mediaVariant?: 'default' | 'icon'
  title?: string
}

export const ComposedEmpty = ({
  actions = true,
  description = 'Items you add show up here.',
  media = true,
  mediaVariant = 'default',
  title = 'No items yet',
}: Readonly<ComposedEmptyProps>) => (
  <Empty>
    <EmptyHeader>
      {media ? (
        <EmptyMedia variant={mediaVariant}>
          <TrayIcon aria-hidden="true" />
        </EmptyMedia>
      ) : null}
      {title ? <EmptyTitle>{title}</EmptyTitle> : null}
      {description ? <EmptyDescription>{description}</EmptyDescription> : null}
    </EmptyHeader>
    {actions ? (
      <EmptyContent>
        <Button size="sm">Add item</Button>
      </EmptyContent>
    ) : null}
  </Empty>
)

export const ActionRowEmpty = () => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia>
        <TrayIcon aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle>No items yet</EmptyTitle>
      <EmptyDescription>Items you add show up here.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <div className="flex gap-2">
        <Button size="sm">Add item</Button>
        <Button size="sm" variant="outline">
          Import items
        </Button>
      </div>
    </EmptyContent>
  </Empty>
)

export const LinkInDescriptionEmpty = () => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia>
        <TrayIcon aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle>No items yet</EmptyTitle>
      <EmptyDescription>
        Items you add show up here. <a href="#items">Learn about items</a>
      </EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button size="sm">Add item</Button>
    </EmptyContent>
  </Empty>
)

export const InputInContentEmpty = () => (
  <Empty>
    <EmptyHeader>
      <EmptyMedia>
        <TrayIcon aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle>No items yet</EmptyTitle>
      <EmptyDescription>Items you add show up here.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Input aria-label="Item name" placeholder="Item name" />
      <Button size="sm">Add item</Button>
    </EmptyContent>
  </Empty>
)
