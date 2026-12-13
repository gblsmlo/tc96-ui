'use client'

import { useEffect, useRef } from 'react'
import type { OnboardingBaseProps, OnboardingStep } from './types'

type FlowProps = Pick<
  OnboardingBaseProps,
  'onComplete' | 'onContinue' | 'onStepChange' | 'step' | 'steps'
>

/** The position and moves of an onboarding, derived from the controlled step. */
export interface OnboardingFlow {
  /** Moves to the previous step. */
  back: () => void
  /** The step matching `step`, if any. */
  current: OnboardingStep | undefined
  /** Moves to the next step, or completes on the last one; `onContinue` can block it. */
  forward: () => void
  /** Zero-based index of the current step; `-1` when `step` is unknown. */
  index: number
  /** Whether the current step is the first. */
  isFirst: boolean
  /** Whether the current step is the last. */
  isLast: boolean
  /** Number of steps. */
  total: number
}

/**
 * Derives the current step and the back and forward moves from the controlled `step`.
 * Forward asks `onContinue` first and calls `onComplete` on the last step; it holds no state.
 */
export function useOnboardingFlow({
  onComplete,
  onContinue,
  onStepChange,
  step,
  steps,
}: Readonly<FlowProps>): OnboardingFlow {
  const index = steps.findIndex((item) => item.id === step)
  const isFirst = index <= 0
  const isLast = index === steps.length - 1

  return {
    back: () => {
      const previous = steps[index - 1]
      if (previous) onStepChange(previous.id)
    },
    current: steps[index],
    forward: () => {
      if (index < 0 || onContinue?.(step) === false) return
      const next = steps[index + 1]
      if (next) onStepChange(next.id)
      else onComplete?.()
    },
    index,
    isFirst,
    isLast,
    total: steps.length,
  }
}

/**
 * Returns a ref that takes focus whenever `key` changes after the first render.
 */
export function useFocusOnChange<T extends HTMLElement>(key: string) {
  const ref = useRef<T>(null)
  const rendered = useRef(key)

  useEffect(() => {
    if (rendered.current === key) return
    rendered.current = key
    ref.current?.focus()
  }, [key])

  return ref
}
