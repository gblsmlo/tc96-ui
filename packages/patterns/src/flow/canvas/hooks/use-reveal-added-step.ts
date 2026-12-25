import { useReactFlow } from '@xyflow/react'
import { type RefObject, useEffect, useRef } from 'react'
import type { FlowStep } from '../core'
import type { MeasuredSizes } from '../lib/to-react-flow'

export interface UseRevealAddedStepOptions {
  canvas: RefObject<HTMLElement | null>
  measured: MeasuredSizes
  steps: readonly FlowStep[]
}

export function useRevealAddedStep({
  canvas,
  measured,
  steps,
}: UseRevealAddedStepOptions) {
  const { fitView, flowToScreenPosition } = useReactFlow()
  const known = useRef(steps)
  const added = useRef<string | null>(null)

  useEffect(() => {
    const before = known.current
    if (before !== steps && before.length > 0) {
      const fresh = steps.filter(
        (step) => !before.some((item) => item.id === step.id),
      )
      if (fresh.length === 1) added.current = fresh[0]?.id ?? null
    }
    known.current = steps

    const step = steps.find((item) => item.id === added.current)
    const size = step && measured[step.id]
    const area = canvas.current?.getBoundingClientRect()
    if (!step || !size || !area) return
    added.current = null
    const start = flowToScreenPosition(step.position)
    const end = flowToScreenPosition({
      x: step.position.x + size.width,
      y: step.position.y + size.height,
    })
    const visible =
      start.x >= area.left &&
      start.y >= area.top &&
      end.x <= area.right &&
      end.y <= area.bottom
    if (!visible) void fitView({ duration: 200, padding: 0.2 })
  }, [canvas, fitView, flowToScreenPosition, measured, steps])
}
