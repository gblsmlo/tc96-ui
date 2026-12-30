'use client'

import type { Plugins } from '@dnd-kit/abstract'
import { Accessibility } from '@dnd-kit/dom'
import type { DragEndEvent } from '@dnd-kit/react'
import { useMemo } from 'react'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { type DragTexts, defaultDragTexts } from '../lib/texts'

export function useDragTexts(): DragTexts {
  return usePatternTexts('drag', defaultDragTexts)
}

/** The plugins of a `DragDropProvider` with the instructions and announcements in the language of the provider, since dnd-kit writes its own in English and reads the id of the item. */
export function useDragPlugins(): (defaults: Plugins) => Plugins {
  const texts = useDragTexts()
  return useMemo(() => {
    const configured = Accessibility.configure({
      announcements: {
        dragend: ({ canceled }: DragEndEvent) =>
          canceled ? texts.canceled : texts.dropped,
        dragstart: () => texts.pickedUp,
      },
      screenReaderInstructions: { draggable: texts.instructions },
    })
    return (defaults) =>
      defaults.map((plugin) => (plugin === Accessibility ? configured : plugin))
  }, [texts])
}
