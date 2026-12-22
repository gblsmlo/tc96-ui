import { PlusIcon } from '@phosphor-icons/react'
import { Button } from '@tc96/primitives/button'
import { Group, GroupSeparator, GroupText } from '@tc96/primitives/group'
import { Input } from '@tc96/primitives/input'
import { Fragment } from 'react'

const SeparatedButtons = ({
  orientation,
}: {
  orientation: 'horizontal' | 'vertical'
}) =>
  ['Image', 'Video', 'Link'].map((action, index) => (
    <Fragment key={action}>
      {index > 0 ? <GroupSeparator orientation={orientation} /> : null}
      <Button variant="outline">{action}</Button>
    </Fragment>
  ))

export const groupArgs = {
  'aria-label': 'Insert',
  children: <SeparatedButtons orientation="vertical" />,
}

export const stackedButtons = <SeparatedButtons orientation="horizontal" />

export const textAndButtons = (
  <>
    <GroupText>Insert</GroupText>
    <GroupSeparator />
    <SeparatedButtons orientation="vertical" />
  </>
)

export const buttonAndPlainText = (
  <>
    <Button variant="outline">Image</Button>
    <span className="inline-flex items-center rounded-lg border px-3 text-sm">
      Draft
    </span>
  </>
)

export const AddItemInput = ({ onAdd }: { onAdd?: () => void }) => (
  <Group aria-label="Add item">
    <Button aria-label="Add" onClick={onAdd} size="icon" variant="outline">
      <PlusIcon aria-hidden />
    </Button>
    <GroupSeparator />
    <Input aria-label="Item name" placeholder="Enter item name" type="text" />
  </Group>
)

export const PriceInput = () => (
  <Group aria-label="Price input">
    <Input
      aria-label="Enter the amount"
      className="text-right"
      defaultValue="100"
      id="price-amount"
      inputMode="decimal"
      type="text"
    />
    <GroupSeparator />
    <GroupText render={<label aria-label="Currency" htmlFor="price-amount" />}>
      USD
    </GroupText>
  </Group>
)

export const NestedGroupPair = () => (
  <Group aria-label="Outer group">
    <Group aria-label="First group">
      <Button variant="outline">One</Button>
      <GroupSeparator />
      <Button variant="outline">Two</Button>
    </Group>
    <Group aria-label="Second group">
      <Button variant="outline">Three</Button>
      <GroupSeparator />
      <Button variant="outline">Four</Button>
    </Group>
  </Group>
)
