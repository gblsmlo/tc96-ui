import { expect, within } from 'storybook/test'

export async function expectActionsInOrder(
  group: HTMLElement,
  names: readonly (string | RegExp)[],
) {
  const buttons = names.map((name) =>
    within(group).getByRole('button', { name }),
  )
  for (const [index, button] of buttons.entries()) {
    const next = buttons[index + 1]
    if (next)
      await expect(
        button.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy()
  }
}
