'use client'

import { Button } from '@tc96/primitives/button'
import {
  Popover,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@tc96/primitives/popover'
import { Toolbar, ToolbarButton } from '@tc96/primitives/toolbar'
import { cn } from '@tc96/utils'
import { type ReactElement, useRef, useState } from 'react'
import type { FlowStepType } from '../../../canvas/core'
import { StepTypeGlyph } from '../../../step-library/components/step-type-icon'
import { FlowStepLibraryItem } from '../../../step-library/composition/step-library-item/step-library-item'
import { flowStepLibraryItemsVariants } from '../../../step-library/lib/variants'
import { defaultFlowStepDockLabels } from '../../core'
import {
  flowStepDockClassName,
  flowStepDockPopupClassName,
  flowStepDockTriggerClassName,
  flowStepDockTriggerLabelClassName,
} from '../../lib/variants'
import type { FlowStepDockProps } from '../../types'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'

/** Bar at the side of a canvas with one trigger per group of step types: a trigger opens the pieces of its group, to drag to the canvas or to click and then place. Render it inside `FlowCanvas`, or inside any positioned element. */
export function FlowStepDock({
  className,
  disabled = false,
  groupIcons,
  groups,
  icons,
  labels,
  onPick,
}: Readonly<FlowStepDockProps>): ReactElement | null {
  const texts = usePatternTexts('flowStepDock', defaultFlowStepDockLabels)
  const text = { ...texts, ...labels }
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const picked = useRef(false)

  if (groups.length === 0) return null

  const pick = (type: FlowStepType) => {
    picked.current = true
    setOpenGroup(null)
    onPick(type)
  }

  return (
    <Toolbar
      aria-label={text.title}
      className={cn(flowStepDockClassName, className)}
      data-slot="flow-step-dock"
      orientation="vertical"
    >
      {groups.map(({ label, types }) => (
        <Popover
          key={label}
          onOpenChange={(open) => {
            if (open) picked.current = false
            setOpenGroup((current) => {
              if (open) return label
              return current === label ? null : current
            })
          }}
          open={openGroup === label}
        >
          <PopoverTrigger
            disabled={disabled}
            render={
              <ToolbarButton
                render={
                  <Button
                    className={flowStepDockTriggerClassName}
                    variant="ghost"
                  />
                }
              />
            }
          >
            {groupIcons?.[label] ?? (
              <StepTypeGlyph icon={icons?.[types[0]?.id]} type={types[0]} />
            )}
            <span className={flowStepDockTriggerLabelClassName}>{label}</span>
          </PopoverTrigger>
          <PopoverPopup
            className={flowStepDockPopupClassName}
            data-dragging={dragging ? '' : undefined}
            finalFocus={() => !picked.current}
            onDragEnd={() => {
              setDragging(false)
              setOpenGroup(null)
            }}
            // Chrome cancels a drag whose source stops taking the pointer during `dragstart`.
            onDragStart={() => requestAnimationFrame(() => setDragging(true))}
            portalProps={{
              className: dragging ? 'pointer-events-none' : undefined,
            }}
            side="right"
            sideOffset={12}
          >
            <PopoverTitle className="pb-3 text-sm">{label}</PopoverTitle>
            <div className={flowStepLibraryItemsVariants({ layout: 'grid' })}>
              {types.map((type) => (
                <FlowStepLibraryItem
                  icon={icons?.[type.id]}
                  key={type.id}
                  onAdd={pick}
                  type={type}
                />
              ))}
            </div>
          </PopoverPopup>
        </Popover>
      ))}
    </Toolbar>
  )
}
