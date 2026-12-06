'use client'

import { useState } from 'react'
import {
  type ActivityDefinition,
  type ActivityValue,
  defaultActivityValue,
} from '../lib/activity-schema'

export function useActivityValue<D extends ActivityDefinition>(
  schema: D,
  controlled: ActivityValue<D> | undefined,
  defaultValue: ActivityValue<D> | undefined,
  onValueChange: ((next: ActivityValue<D>) => void) | undefined,
): readonly [ActivityValue<D>, (next: ActivityValue<D>) => void] {
  const [uncontrolled, setUncontrolled] = useState<ActivityValue<D>>(
    () => defaultValue ?? defaultActivityValue(schema),
  )
  const isControlled = controlled !== undefined
  const set = (next: ActivityValue<D>) => {
    if (!isControlled) setUncontrolled(next)
    onValueChange?.(next)
  }
  return [isControlled ? controlled : uncontrolled, set]
}
