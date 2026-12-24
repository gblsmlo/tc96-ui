'use client'

import { WarningIcon } from '@phosphor-icons/react'
import { Alert, AlertDescription, AlertTitle } from '@tc96/primitives/alert'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { Sheet, SheetPopup } from '@tc96/primitives/sheet'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import { Tabs, TabsPanel, TabsPrimitive } from '@tc96/primitives/tabs'
import { cn } from '@tc96/utils'
import { type CSSProperties, type ReactNode, useMemo } from 'react'
import { InspectorHeader } from '../../components/inspector-header'
import { type FlowInspectorTab, flowInspectorTabs } from '../../core'
import { useInspectorDock } from '../../hooks/use-inspector-dock'
import { defaultFlowInspectorLabels } from '../../lib/labels'
import { FlowInspectorContext } from '../../store/flow-inspector-context'
import type { FlowInspectorLabels } from '../../types'

/** Props of `FlowInspector`. */
export interface FlowInspectorProps {
  /** Badge under the title. */
  badge?: ReactNode
  /** Content of the Build tab, usually `FlowInspectorDetails` or an edit form. */
  build?: ReactNode
  /** Footer content; the footer is omitted without it. */
  children?: ReactNode
  /** Class names for the panel. */
  className?: string
  /** Tabs that cannot be selected. */
  disabledTabs?: readonly FlowInspectorTab[]
  /** Actions shown before the close button. */
  headerActions?: ReactNode
  /** Icon of the step type. */
  icon?: ReactNode
  /** Overrides of the default texts. */
  labels?: Partial<FlowInspectorLabels>
  /** Content of the Logs tab, usually `FlowInspectorLogs`. */
  logs?: ReactNode
  /** Called by the close button and by the sheet dismissal. */
  onClose: () => void
  /** Called when the user picks another tab. */
  onTabChange: (tab: FlowInspectorTab) => void
  /** Whether the panel is open. */
  open: boolean
  /** Content of the Status tab, usually `FlowInspectorStatus`. */
  status?: ReactNode
  /** Active tab. */
  tab: FlowInspectorTab
  /** Heading of the panel. */
  title: ReactNode
  /** Shows the unconnected alert in the Build tab. */
  unconnected?: boolean
  /** Width of the docked panel, any CSS length. */
  width?: string
}

function isTab(value: unknown): value is FlowInspectorTab {
  return flowInspectorTabs.some((tab) => tab === value)
}

/** Side panel with the details of a flow step: header, tabs, scrollable content and footer. Docked from `md`, a sheet below it. */
export function FlowInspector({
  badge,
  build,
  children,
  className,
  disabledTabs = [],
  headerActions,
  icon,
  labels: labelOverrides,
  logs,
  onClose,
  onTabChange,
  open,
  status,
  tab,
  title,
  unconnected = false,
  width = '24rem',
}: FlowInspectorProps) {
  const docked = useInspectorDock()
  const labels = useMemo(
    () => ({ ...defaultFlowInspectorLabels, ...labelOverrides }),
    [labelOverrides],
  )
  const context = useMemo(() => ({ labels, onClose }), [labels, onClose])
  const panels: Record<FlowInspectorTab, ReactNode> = { build, logs, status }

  const body = (
    <div
      className="flex h-full min-h-0 w-full flex-col"
      data-slot="flow-inspector-body"
    >
      <InspectorHeader
        actions={headerActions}
        badge={badge}
        icon={icon}
        title={title}
      />
      <Tabs
        className="min-h-0 flex-1 gap-0"
        onValueChange={(value) => {
          if (isTab(value)) onTabChange(value)
        }}
        value={tab}
      >
        <div className="px-4">
          <TabsPrimitive.List
            aria-label={labels.tabsLabel}
            render={<SegmentedControl className="w-full" />}
          >
            {flowInspectorTabs.map((item) => (
              <TabsPrimitive.Tab
                disabled={disabledTabs.includes(item)}
                key={item}
                render={(tabProps, state) => (
                  <SegmentedControlItem
                    {...tabProps}
                    className="flex-1 text-foreground"
                    data-checked={state.active ? '' : undefined}
                  />
                )}
                value={item}
              >
                {labels.tabs[item]}
              </TabsPrimitive.Tab>
            ))}
          </TabsPrimitive.List>
        </div>
        <ScrollArea className="flex-1" scrollFade>
          {flowInspectorTabs.map((item) => (
            <TabsPanel
              className="flex flex-col gap-4 p-4"
              key={item}
              value={item}
            >
              {item === 'build' && unconnected ? (
                <Alert
                  className="[&>svg]:text-warning-foreground"
                  variant="warning"
                >
                  <WarningIcon aria-hidden="true" />
                  <AlertTitle>{labels.unconnectedTitle}</AlertTitle>
                  <AlertDescription>
                    {labels.unconnectedDescription}
                  </AlertDescription>
                </Alert>
              ) : null}
              {panels[item]}
            </TabsPanel>
          ))}
        </ScrollArea>
      </Tabs>
      {children ? (
        <footer
          className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t bg-muted/72 p-4"
          data-slot="flow-inspector-footer"
        >
          {children}
        </footer>
      ) : null}
    </div>
  )

  if (!docked) {
    return (
      <FlowInspectorContext.Provider value={context}>
        <Sheet
          onOpenChange={(next) => {
            if (!next) onClose()
          }}
          open={open}
        >
          <SheetPopup
            aria-label={labels.title}
            className="p-0"
            data-slot="flow-inspector"
            showCloseButton={false}
          >
            {body}
          </SheetPopup>
        </Sheet>
      </FlowInspectorContext.Provider>
    )
  }

  return (
    <FlowInspectorContext.Provider value={context}>
      <aside
        aria-label={labels.title}
        className={cn(
          'relative h-full shrink-0 overflow-hidden border-s bg-background transition-[width] duration-normal ease-in-out motion-reduce:transition-none',
          open ? 'w-(--flow-inspector-width)' : 'w-0 border-s-0',
          className,
        )}
        data-docked={open ? 'true' : 'false'}
        data-slot="flow-inspector"
        inert={!open}
        style={{ '--flow-inspector-width': width } as CSSProperties}
      >
        <div className="h-full w-(--flow-inspector-width)">{body}</div>
      </aside>
    </FlowInspectorContext.Provider>
  )
}
