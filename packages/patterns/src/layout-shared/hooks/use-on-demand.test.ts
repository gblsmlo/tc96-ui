import { expect, test } from 'bun:test'
import { onDemand } from './use-on-demand'

const settled = () => new Promise((resolve) => setTimeout(resolve, 0))

test('the code downloads once, only when it is asked for, and tells who waits', async () => {
  let downloads = 0
  let told = 0
  const part = onDemand(async () => {
    downloads += 1
    return 'part'
  })
  part.subscribe(() => {
    told += 1
  })

  expect(downloads).toBe(0)
  expect(part.getSnapshot()).toBeNull()

  part.request()
  part.request()
  await settled()
  part.request()

  expect(downloads).toBe(1)
  expect(told).toBe(1)
  expect(part.getSnapshot()).toBe('part')
})
