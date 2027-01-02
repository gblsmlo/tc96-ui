'use client'

import { WarningIcon } from '@phosphor-icons/react'
import { RecordPreview } from '@tc96/patterns/records/record-preview/composition/record-preview/record-preview'
import { Alert, AlertDescription, AlertTitle } from '@tc96/primitives/alert'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/primitives/segmented-control'
import { Tabs, TabsPanel, TabsPrimitive } from '@tc96/primitives/tabs'
import { type ReactNode, useMemo } from 'react'
import { type FlowInspectorTab, flowInspectorTabs } from '../../core'
import { defaultFlowInspectorLabels } from '../../lib/labels'
import { FlowInspectorContext } from '../../store/flow-inspector-context'
import type { FlowInspectorLabels } from '../../types'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'

/** Props of `FlowInspector`. */
export interface FlowInspectorProps {
  /** Short text under the title, which describes the sheet. */
  badge?: ReactNode
  /** Content of the Build tab, usually `FlowInspectorDetails` or an edit form. */
  build?: ReactNode
  /** Footer content; the footer is omitted without it. */
  children?: ReactNode
  /** Class names for the popup. */
  className?: string
  /** Tabs that cannot be selected. */
  disabledTabs?: readonly FlowInspectorTab[]
  /** Overrides of the default texts. */
  labels?: Partial<FlowInspectorLabels>
  /** Content of the Logs tab, usually `FlowInspectorLogs`. */
  logs?: ReactNode
  /** Called by the close button, by Escape and by an outside press. */
  onClose: () => void
  /** Called when the user picks another tab. */
  onTabChange: (tab: FlowInspectorTab) => void
  /** Whether the sheet is open. */
  open: boolean
  /** Content of the Status tab, usually `FlowInspectorStatus`. */
  status?: ReactNode
  /** Active tab. */
  tab: FlowInspectorTab
  /** Heading of the sheet, which names the dialog. */
  title: ReactNode
  /** Shows the unconnected alert in the Build tab. */
  unconnected?: boolean
}

function isTab(value: unknown): value is FlowInspectorTab {
  return flowInspectorTabs.some((tab) => tab === value)
}

/** A `RecordPreview` of a flow step: the title, a description, the Build, Status and Logs tabs and an optional footer. */
export function FlowInspector({
  badge,
  build,
  children,
  className,
  disabledTabs = [],
  labels: labelOverrides,
  logs,
  onClose,
  onTabChange,
  open,
  status,
  tab,
  title,
  unconnected = false,
}: FlowInspectorProps) {
  const texts = usePatternTexts('flowInspector', defaultFlowInspectorLabels)
  const labels = useMemo(
    () => ({ ...texts, ...labelOverrides }),
    [labelOverrides, texts],
  )
  const panels: Record<FlowInspectorTab, ReactNode> = { build, logs, status }

  return (
    <FlowInspectorContext.Provider value={labels}>
      <RecordPreview
        className={className}
        closeLabel={labels.close}
        description={badge}
        footer={children}
        onOpenChange={(next) => {
          if (!next) onClose()
        }}
        open={open}
        title={title}
      >
        <Tabs
          className="gap-4"
          onValueChange={(value) => {
            if (isTab(value)) onTabChange(value)
          }}
          value={tab}
        >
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
          {flowInspectorTabs.map((item) => (
            <TabsPanel className="flex flex-col gap-4" key={item} value={item}>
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
        </Tabs>
      </RecordPreview>
    </FlowInspectorContext.Provider>
  )
}
