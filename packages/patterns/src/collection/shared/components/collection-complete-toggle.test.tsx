import { expect, test } from 'bun:test'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  KanbanCard,
  KanbanCardHeader,
} from '../../../kanban-card/components/kanban-card'
import { CollectionCompleteToggle } from './collection-complete-toggle'

const toggle = (
  <CollectionCompleteToggle done label="Complete" onDoneChange={() => {}} />
)

test('draws a pressed button outside a kanban card', () => {
  const html = renderToStaticMarkup(toggle)
  expect(html).toContain('aria-label="Complete"')
  expect(html).toContain('aria-pressed="true"')
})

test('draws nothing on a kanban card', () => {
  expect(
    renderToStaticMarkup(
      <KanbanCard>
        <KanbanCardHeader>{toggle}</KanbanCardHeader>
      </KanbanCard>,
    ),
  ).not.toContain('<button')
})
