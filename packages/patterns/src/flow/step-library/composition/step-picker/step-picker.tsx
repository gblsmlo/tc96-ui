'use client'

import {
  Command,
  CommandCollection,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
} from '@tc96/patterns/command/command'
import { Popover, PopoverPopup } from '@tc96/primitives/popover'
import { type ReactElement, useMemo } from 'react'
import type { FlowStepType } from '../../../canvas/core'
import { StepTypeIcon } from '../../components/step-type-icon'
import { defaultFlowStepPickerLabels, matchesStepType } from '../../core'
import {
  flowStepLibraryItemDescriptionClassName,
  flowStepPickerClassName,
  flowStepPickerPlaceClassName,
} from '../../lib/variants'
import type { FlowStepPickerProps } from '../../types'
import { usePatternTexts } from '../../../../locale/use-pattern-texts'

interface PickerGroup {
  items: FlowStepType[]
  value: string
}

/** Search of step types in a popup beside the place where the step will go. */
export function FlowStepPicker({
  align = 'start',
  anchor,
  groups,
  icons,
  labels,
  onOpenChange,
  onPick,
  open,
  place,
  side = 'right',
}: Readonly<FlowStepPickerProps>): ReactElement {
  const texts = usePatternTexts('flowStepPicker', defaultFlowStepPickerLabels)
  const text = { ...texts, ...labels }
  const items = useMemo<PickerGroup[]>(
    () => groups.map(({ label, types }) => ({ items: types, value: label })),
    [groups],
  )

  return (
    <Popover onOpenChange={onOpenChange} open={open}>
      <PopoverPopup
        align={align}
        anchor={anchor}
        aria-label={text.title}
        className={flowStepPickerClassName}
        side={side}
        sideOffset={8}
      >
        <Command
          filter={(item, query) => matchesStepType(item as FlowStepType, query)}
          items={items}
          itemToStringValue={(item) => (item as FlowStepType).label}
        >
          <CommandInput aria-label={text.search} placeholder={text.search} />
          {place ? (
            <p
              className={flowStepPickerPlaceClassName}
              data-slot="flow-step-picker-place"
            >
              {place}
            </p>
          ) : null}
          <CommandEmpty>{text.empty}</CommandEmpty>
          <CommandList>
            {(group: PickerGroup) => (
              <CommandGroup items={group.items} key={group.value}>
                <CommandGroupLabel>{group.value}</CommandGroupLabel>
                <CommandCollection>
                  {(type: FlowStepType) => (
                    <CommandItem
                      className="gap-3"
                      key={type.id}
                      onClick={() => onPick(type)}
                      value={type}
                    >
                      <StepTypeIcon icon={icons?.[type.id]} type={type} />
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate font-medium">
                          {type.label}
                        </span>
                        {type.description ? (
                          <span
                            className={flowStepLibraryItemDescriptionClassName}
                          >
                            {type.description}
                          </span>
                        ) : null}
                      </span>
                    </CommandItem>
                  )}
                </CommandCollection>
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverPopup>
    </Popover>
  )
}
