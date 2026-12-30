/**
 * Writes text to the system clipboard through the async Clipboard API.
 *
 * @param value - The text to copy, or the promise of one that still loads.
 * @returns The pending write, or `undefined` when the browser exposes no
 * clipboard (insecure context or unsupported environment).
 */
export function copyToClipboard(
  value: string | Promise<string>,
): Promise<void> | undefined {
  const { clipboard } = navigator
  if (!clipboard) return undefined
  if (typeof value === 'string') return clipboard.writeText(value)
  if (typeof ClipboardItem === 'undefined')
    return value.then((text) => clipboard.writeText(text))
  // Safari lets only the click itself write, so the text that still loads goes as a promise.
  const text = value.then(
    (loaded) => new Blob([loaded], { type: 'text/plain' }),
  )
  return clipboard.write([new ClipboardItem({ 'text/plain': text })])
}
