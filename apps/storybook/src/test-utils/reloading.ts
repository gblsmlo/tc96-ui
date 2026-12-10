import { expect, waitFor, within } from 'storybook/test'

const reloadingSelector = '[data-slot="collection-layout-reloading"]'
const skeletonSelector = '[data-slot="data-collection-skeleton"]'

export async function expectRecordsStayWhileReloading(
  canvasElement: HTMLElement,
  recordText: string,
  loadingLabel: string,
) {
  await waitFor(() =>
    expect(canvasElement.querySelector(reloadingSelector)).not.toBeNull(),
  )
  const region = canvasElement.querySelector<HTMLElement>(reloadingSelector)
  if (!region) throw new Error('The reloading region is missing')
  await expect(region).toHaveAttribute('aria-busy', 'true')
  await expect(region).toHaveAttribute('inert')
  await expect(region).toHaveClass('pointer-events-none')
  await expect(canvasElement.querySelector(skeletonSelector)).toBeNull()
  await expect(
    (await within(region).findAllByText(recordText)).length,
  ).toBeGreaterThan(0)
  await expect(within(canvasElement).getByRole('status')).toHaveTextContent(
    loadingLabel,
  )
  await waitFor(() => expect(region).toHaveAttribute('data-reloading'))
  await expect(region).toHaveClass('opacity-60')
}

export async function expectNoReloadingAnnouncement(
  canvasElement: HTMLElement,
) {
  const status = canvasElement.querySelector(
    '[data-slot="collection-layout-reloading-status"]',
  )
  await expect(status).not.toBeNull()
  await expect(status).toBeEmptyDOMElement()
}

export async function expectBulkActionsDisabled(
  canvasElement: HTMLElement,
  toolbarName: string,
  clearSelectionLabel: string,
) {
  const toolbar = await within(canvasElement).findByRole('toolbar', {
    name: toolbarName,
  })
  const actions = within(toolbar)
    .getAllByRole('button')
    .filter(
      (button) => button.getAttribute('aria-label') !== clearSelectionLabel,
    )
  await expect(actions.length).toBeGreaterThan(0)
  for (const action of actions) await expect(action).toBeDisabled()
}

export async function expectSkeletonWhilePending(canvasElement: HTMLElement) {
  const collection = await waitFor(() => {
    const node = canvasElement.querySelector<HTMLElement>(
      '[data-slot="data-collection"], [data-slot="collection-view-body"]',
    )
    if (!node) throw new Error('The collection is not on screen while pending')
    return node
  })
  await waitFor(() =>
    expect(
      collection.querySelectorAll('output[aria-busy="true"]').length,
    ).toBeGreaterThan(0),
  )
  await expect(canvasElement.querySelector(skeletonSelector)).toBeNull()
  await expect(
    canvasElement.querySelector(reloadingSelector),
  ).not.toHaveAttribute('aria-busy')
}

export const reloadingA11y = {
  config: {
    rules: [
      {
        enabled: false,
        id: 'color-contrast',
        selector: `${reloadingSelector}, ${reloadingSelector} *`,
      },
    ],
  },
}
