import type { ExpandableListProps } from '@tc96/patterns'

const orders = Array.from(
  { length: 12 },
  (_, index) => `Order #${4821 - index}`,
)

export const expandableListArgs = {
  children: (shown) => (
    <ul className="divide-y divide-border/40">
      {shown.map((order) => (
        <li className="py-3 text-sm" key={String(order)}>
          {String(order)}
        </li>
      ))}
    </ul>
  ),
  items: orders,
} satisfies ExpandableListProps<unknown>
