import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { RecordPreviewCover } from './record-preview-cover'

test('shows the image when there is one, and the fallback when there is not', () => {
  const draw = (src?: string) =>
    renderToStaticMarkup(
      <RecordPreviewCover alt="Contract" fallback="No cover" src={src} />,
    )

  expect(draw('/cover.png')).toContain('alt="Contract"')
  expect(draw('/cover.png')).not.toContain('No cover')
  expect(draw()).toContain('No cover')
  expect(draw()).not.toContain('<img')
})
