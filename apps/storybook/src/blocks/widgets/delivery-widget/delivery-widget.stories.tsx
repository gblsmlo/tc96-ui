import { ClockIcon, PackageIcon } from '@phosphor-icons/react'
import { deliveryWidget1Labels as labels } from '@tc96/locales/pt-BR/blocks/widgets/delivery-widget'
import { Widget } from '@tc96/patterns'
import { Badge } from '@tc96/primitives/badge'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'
import { Text } from '@tc96/primitives/text'
import { fn } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import {
  delivery,
  deliveryActions,
  deliveryControls,
} from './fixtures/delivery.ts'

const LocationIcon = propertyIcons.location

/** One delivery at a glance: where it goes, how long it took, its tracking and the notes. */
const meta = preview.meta({
  args: {
    actions: deliveryActions,
    actionsLabel: labels.more,
    children: (
      <Stack className="gap-5" gap="0">
        <Stack gap="4" render={<dl />}>
          <Stack align="center" direction="row" gap="3">
            <Text foreground="muted" render={<dt />}>
              <span className="sr-only">{labels.address}</span>
              <LocationIcon />
            </Text>
            <Stack
              align="center"
              className="min-w-0"
              direction="row"
              render={<dd />}
              wrap
            >
              <Text size="sm">{delivery.address}</Text>
              <Badge variant="secondary">{delivery.addressTag}</Badge>
            </Stack>
          </Stack>
          <Stack align="center" direction="row" gap="3">
            <Text foreground="muted" render={<dt />}>
              <span className="sr-only">{labels.duration}</span>
              <ClockIcon />
            </Text>
            <Stack
              align="center"
              className="min-w-0"
              direction="row"
              render={<dd />}
              wrap
            >
              <Text size="sm">{delivery.duration}</Text>
              <Text foreground="muted" size="sm">
                {delivery.updatedAt}
              </Text>
            </Stack>
          </Stack>
          <Stack align="center" direction="row" gap="3">
            <Text foreground="muted" render={<dt />}>
              <span className="sr-only">{labels.tracking}</span>
              <PackageIcon />
            </Text>
            <Stack
              align="center"
              className="min-w-0"
              direction="row"
              render={<dd />}
              wrap
            >
              <Text size="sm">{delivery.tracking}</Text>
              <Text foreground="muted" size="sm">
                {delivery.trackingStatus}
              </Text>
            </Stack>
          </Stack>
        </Stack>
        <Stack gap="1">
          <Text render={<h3 />} size="sm" weight="medium">
            {labels.notes}
          </Text>
          <Text foreground="muted" render={<p />} size="sm">
            {delivery.notes}
          </Text>
        </Stack>
      </Stack>
    ),
    density: 'medium',
    labels,
    onActionSelect: fn(),
    onRetry: fn(),
    skeleton: (
      <Stack>
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-12 w-full" />
      </Stack>
    ),
    title: (
      <Stack align="center" direction="row" render={<span />}>
        <IconFrame shape="rounded" size="sm">
          <PackageIcon />
        </IconFrame>
        {labels.title}
      </Stack>
    ),
  },
  component: Widget,
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-md">
        <Story />
      </div>
    ),
  ],
  parameters: { controls: deliveryControls, layout: 'padded' },
  title: 'Blocks/Widgets/Delivery',
})

/** For following one delivery beside other cards: where it goes, how long it took and its tracking. */
export const DeliveryWidget1 = meta.story({ name: 'DeliveryWidget1' })

/** For the same delivery when the title sits on a frame around the card. */
export const DeliveryWidget2 = meta.story({
  args: { variant: 'frame' },
  name: 'DeliveryWidget2',
})
