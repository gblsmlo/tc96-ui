import {
  ActionBar,
  type ActionBarContext,
  type ActionBarItem,
  type ActionBarProps,
} from '@tc96/patterns'
import {
  actionBarActions,
  type DraftRow,
  draftRows,
} from './action-bar-fixtures'
import { actionBarPtBr } from './fixtures/action-bar-texts.ts'

type ActionHandler = (
  action: string,
  context: ActionBarContext<DraftRow>,
) => void

export type ActionBarStoryArgs = ActionBarProps<DraftRow> & {
  onAction?: ActionHandler
}

export const actionBarArgs: ActionBarStoryArgs = {
  actions: actionBarActions,
  selectedCount: 1,
  selectedRows: draftRows(1),
}

const wireItem = (
  item: ActionBarItem<DraftRow>,
  onAction: ActionHandler,
): ActionBarItem<DraftRow> => {
  if (item.submenu) {
    return {
      ...item,
      submenu: item.submenu.map((group) => ({
        ...group,
        items: group.items.map((child) => wireItem(child, onAction)),
      })),
    }
  }
  return {
    ...item,
    onSelect: (context) => onAction(item.id ?? item.label, context),
  }
}

export const ComposedActionBar = ({
  actions,
  onAction,
  selectedCount,
  selectedRows,
  ...props
}: Readonly<ActionBarStoryArgs>) => {
  const rows = selectedRows ?? draftRows(selectedCount)

  return (
    <ActionBar
      {...actionBarPtBr}
      {...props}
      actions={
        onAction
          ? actions.map((group) => ({
              ...group,
              items: group.items.map((item) => wireItem(item, onAction)),
            }))
          : actions
      }
      selectedCount={selectedCount}
      selectedRows={rows}
    />
  )
}

export const NarrowActionBar = (args: Readonly<ActionBarStoryArgs>) => (
  <div className="flex w-96 flex-col items-center">
    <ComposedActionBar {...args} />
  </div>
)
