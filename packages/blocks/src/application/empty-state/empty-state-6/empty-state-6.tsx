import { Button } from '@tc96/primitives/button'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@tc96/primitives/empty'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@tc96/primitives/tabs'
import { cn } from '@tc96/utils'
import { defaultEmptyState6Labels } from './labels'
import type { EmptyState6Props } from './types'

/** Tabbed empty states: each tab of an underline tab list shows its own icon, title, description and setup action. Composes `Tabs`, `Empty`, `Button` and `IconFrame`. It is controlled: the app owns the selected tab and handles the setup action. */
export function EmptyState6({
  className,
  labels: labelsProp,
  onSetup,
  onTabChange,
  tab,
  tabs,
}: Readonly<EmptyState6Props>) {
  const labels = { ...defaultEmptyState6Labels, ...labelsProp }

  return (
    <Tabs
      className={cn('w-full', className)}
      onValueChange={(value) => onTabChange(String(value))}
      value={tab}
    >
      <TabsList aria-label={labels.tabs} variant="underline">
        {tabs.map((item) => (
          <TabsTab key={item.id} value={item.id}>
            {item.label}
          </TabsTab>
        ))}
      </TabsList>
      {tabs.map((item) => {
        const Icon = item.icon

        return (
          <TabsPanel key={item.id} value={item.id}>
            <Empty>
              <EmptyHeader>
                <EmptyMedia>
                  <IconFrame shape="rounded" size="xl">
                    <Icon />
                  </IconFrame>
                </EmptyMedia>
                <EmptyTitle>{item.title}</EmptyTitle>
                <EmptyDescription>{item.description}</EmptyDescription>
              </EmptyHeader>
              <Button onClick={() => onSetup(item.id)} size="sm">
                {item.actionLabel}
              </Button>
            </Empty>
          </TabsPanel>
        )
      })}
    </Tabs>
  )
}
