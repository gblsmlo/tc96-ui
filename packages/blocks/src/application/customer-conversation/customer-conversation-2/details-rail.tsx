import { InfoIcon } from '@phosphor-icons/react'
import type {
  RecordPreviewContentProps,
  RecordPreviewDefinition,
  RecordPreviewTabIdOf,
} from '@tc96/patterns/record-preview/core'
import { SidePanel } from '@tc96/patterns/side-panel/components/side-panel'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Stack } from '@tc96/primitives/stack'
import type { ReactElement } from 'react'
import { IconButton } from '../shared/icon-button'
import { PanelToggle } from './panel-toggle'
import type { PanelOpen } from './use-panel-open'

const railSize = 64

const vocabularyIcons: RecordPreviewContentProps['icons'] = propertyIcons

/** The collapsed details: the icon of each tab in a narrow column, which expands the panel on that tab. */
export function DetailsRail<S extends RecordPreviewDefinition>({
  expandLabel,
  label,
  panel,
  preview,
}: Readonly<{
  expandLabel: string
  /** Names the list of tabs. */
  label: string
  panel: PanelOpen
  preview: RecordPreviewContentProps<S>
}>): ReactElement {
  const { icons, onTabChange, schema } = preview
  return (
    <SidePanel
      className="hidden @6xl/page-frame:flex"
      defaultSize={railSize}
      side="right"
    >
      <Stack align="center" gap="2">
        <PanelToggle
          aria-expanded={false}
          label={expandLabel}
          onClick={panel.onToggle}
          ref={panel.controlRef}
          side="right"
          tooltipSide="left"
        />
        {schema.display === 'tabs' ? (
          <Stack aria-label={label} gap="2" render={<ul />}>
            {schema.tabs.map((tab) => {
              const Icon = tab.icon
                ? (icons?.[tab.icon] ?? vocabularyIcons?.[tab.icon] ?? InfoIcon)
                : InfoIcon
              return (
                <li key={tab.id}>
                  <IconButton
                    label={tab.label}
                    onClick={() => {
                      onTabChange?.(tab.id as RecordPreviewTabIdOf<S>)
                      panel.onToggle()
                    }}
                    tooltipSide="left"
                  >
                    <Icon aria-hidden="true" />
                  </IconButton>
                </li>
              )
            })}
          </Stack>
        ) : null}
      </Stack>
    </SidePanel>
  )
}
