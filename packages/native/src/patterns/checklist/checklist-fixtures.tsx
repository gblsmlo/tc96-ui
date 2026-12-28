import { useState } from 'react'
import { Button } from '../../components/button'
import { Text } from '../../components/text'
import { Checklist, type ChecklistItem, type ChecklistProps } from './checklist'

export const steps: ChecklistItem[] = [
  { completed: true, id: '1', title: 'Pick the song' },
  {
    completed: false,
    detail: 'Friday · Ana Lima',
    id: '2',
    title: 'Learn the chorus',
  },
  { completed: false, id: '3', title: 'Record the first take' },
]

export type StepsProps = Partial<ChecklistProps> & { removable?: boolean }

/** Keeps the items and the draft, as the caller does. */
export const Steps = ({
  items: initial = steps,
  removable = false,
  ...props
}: StepsProps) => {
  const [items, setItems] = useState(initial)
  const [draft, setDraft] = useState('')
  return (
    <Checklist
      ariaLabel="Steps"
      itemActions={
        removable
          ? ({ id, title }) => (
              <Button
                aria-label={`Delete ${title}`}
                onPress={() =>
                  setItems((all) => all.filter((item) => item.id !== id))
                }
                size="icon-sm"
                variant="ghost"
              >
                <Text foreground="inherit">✕</Text>
              </Button>
            )
          : undefined
      }
      items={items}
      newItemPlaceholder="Add a step"
      newItemTitle={draft}
      onCreate={(title, completed) => {
        setItems((all) => [
          ...all,
          { completed, id: String(Date.now()), title },
        ])
        setDraft('')
      }}
      onItemCompletionChange={(id, completed) =>
        setItems((all) =>
          all.map((item) => (item.id === id ? { ...item, completed } : item)),
        )
      }
      onNewItemTitleChange={setDraft}
      title="Steps"
      {...props}
    />
  )
}
