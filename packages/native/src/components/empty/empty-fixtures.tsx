import type { EmptyMediaVariant } from '@tc96/core/contracts/empty'
import { Button } from '../button'
import { Text } from '../text'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  type EmptyProps,
  EmptyTitle,
} from './empty'

export interface SampleEmptyProps extends EmptyProps {
  action?: boolean
  media?: EmptyMediaVariant | 'none'
}

export const SampleEmpty = ({
  action = true,
  media = 'icon',
  ...props
}: SampleEmptyProps) => (
  <Empty {...props}>
    <EmptyHeader>
      {media === 'none' ? null : (
        <EmptyMedia variant={media}>
          <Text aria-hidden leading="none" size="xl">
            +
          </Text>
        </EmptyMedia>
      )}
      <EmptyTitle>No items yet</EmptyTitle>
      <EmptyDescription>Items you add show up here.</EmptyDescription>
    </EmptyHeader>
    {action ? (
      <EmptyContent>
        <Button className="self-center" size="sm">
          Add item
        </Button>
      </EmptyContent>
    ) : null}
  </Empty>
)
