import { describe, expect, test } from 'bun:test'
import type { FlowConnection, FlowStep } from '../core'
import {
  centeredStepPosition,
  connectionAt,
  connectionMiddle,
} from './drop-target'

const steps: FlowStep[] = [
  { id: 'a', name: 'A', position: { x: 0, y: 0 }, type: 'form' },
  { id: 'b', name: 'B', position: { x: 320, y: 0 }, type: 'mail' },
  { id: 'c', name: 'C', position: { x: 640, y: 200 }, type: 'mail' },
]
const first: FlowConnection = { id: 'a-b', source: 'a', target: 'b' }
const second: FlowConnection = { id: 'b-c', source: 'b', target: 'c' }
const options = {
  connections: [first, second],
  direction: 'horizontal',
  steps,
} as const

describe('connectionMiddle', () => {
  test('is halfway between the output and the input of the steps', () => {
    expect(connectionMiddle(first, options)).toEqual({ x: 288, y: 50 })
    expect(
      connectionMiddle(first, { ...options, direction: 'vertical' }),
    ).toEqual({ x: 288, y: 50 })
  })

  test('follows the measured size of a step', () => {
    expect(
      connectionMiddle(first, {
        ...options,
        measured: { a: { height: 60, width: 200 } },
      }),
    ).toEqual({ x: 260, y: 40 })
  })

  test('is null when a step of the connection is missing', () => {
    expect(
      connectionMiddle({ id: 'x', source: 'a', target: 'gone' }, options),
    ).toBeNull()
  })
})

describe('connectionAt', () => {
  test('finds the nearest connection within reach', () => {
    expect(connectionAt({ x: 300, y: 60 }, options)).toBe(first)
    expect(connectionAt({ x: 600, y: 140 }, options)).toBe(second)
  })

  test('is null away from every connection', () => {
    expect(connectionAt({ x: 288, y: 400 }, options)).toBeNull()
  })
})

describe('centeredStepPosition', () => {
  test('puts the middle of the step on the point', () => {
    expect(centeredStepPosition({ x: 128, y: 50 })).toEqual({ x: 0, y: 0 })
  })

  test('snaps the corner of the step to the grid', () => {
    expect(centeredStepPosition({ x: 135, y: 61 }, [16, 16])).toEqual({
      x: 0,
      y: 16,
    })
  })
})
