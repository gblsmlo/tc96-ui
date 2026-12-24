import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  KanbanCard,
  KanbanCardBody,
  KanbanCardDescription,
  KanbanCardFooter,
  KanbanCardHeader,
  type KanbanCardProps,
  KanbanCardTitle,
} from './kanban-card'

const draw = (props: KanbanCardProps = {}) =>
  renderToStaticMarkup(
    <KanbanCard {...props}>
      <KanbanCardHeader>
        <KanbanCardTitle id="title">Launch the site</KanbanCardTitle>
        <KanbanCardDescription id="description">
          Publish it
        </KanbanCardDescription>
      </KanbanCardHeader>
      <KanbanCardBody id="body">Fields</KanbanCardBody>
      <KanbanCardFooter id="footer">Counts</KanbanCardFooter>
    </KanbanCard>,
  )

const isHidden = (html: string, id: string) => {
  const tag = new RegExp(`<[^>]*id="${id}"[^>]*>`).exec(html)?.[0]
  if (!tag) throw new Error(`The card did not draw ${id}.`)
  return / hidden=""/.test(tag)
}

test('the card is an article', () => {
  expect(draw()).toMatch(/^<article /)
})

test('minimal keeps the title and hides the description, body and footer', () => {
  const minimal = draw({ display: 'minimal' })
  const full = draw()

  expect(isHidden(minimal, 'title')).toBe(false)
  for (const id of ['description', 'body', 'footer']) {
    expect(isHidden(minimal, id)).toBe(true)
    expect(isHidden(full, id)).toBe(false)
  }
})
