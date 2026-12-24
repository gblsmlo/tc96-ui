import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  PageFrame,
  type PageFrameProps,
} from '../composition/page-frame/page-frame'

const slotsOf = (props: PageFrameProps) =>
  [
    ...renderToStaticMarkup(<PageFrame {...props} />).matchAll(
      /data-slot="(page-frame-[^"]+)"/g,
    ),
  ].map(([, slot]) => slot)

test('draws only the regions it is given', () => {
  expect(slotsOf({ children: 'Content' })).toEqual(['page-frame-content'])
  expect(
    slotsOf({
      children: 'Content',
      footer: 'Footer',
      header: 'Header',
      sidebar: 'Details',
    }),
  ).toEqual([
    'page-frame-header',
    'page-frame-content',
    'page-frame-sidebar',
    'page-frame-footer',
  ])
})

test('leaves the main landmark to the shell around it', () => {
  expect(renderToStaticMarkup(<PageFrame>Content</PageFrame>)).not.toContain(
    '<main',
  )
})
