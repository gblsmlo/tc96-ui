import { RecordStatusItem, RecordStatusList } from '@tc96/patterns'
import preview from '../../../.storybook/preview'
import { StatusListCanvas, statusListControls } from './status-list-fixtures'

const meta = preview.meta({
  args: {
    label: 'Fontes consultadas',
  },
  component: RecordStatusList,
  decorators: [StatusListCanvas],
  parameters: { controls: statusListControls },
  tags: ['!autodocs'],
  title: 'Patterns/StatusList/Variants',
})

/** For work that waits for its turn. */
export const ItemPending = meta.story({
  render: (args) => (
    <RecordStatusList {...args}>
      <RecordStatusItem
        detail="3 publicações, 2 partes, tribunal e vara"
        status="done"
        title="DJEN"
      />
      <RecordStatusItem detail="na fila" status="pending" title="DataJud" />
      <RecordStatusItem
        detail="sem consulta direta para o TJSP"
        status="skipped"
        title="Tribunal"
      />
    </RecordStatusList>
  ),
})

/** For work that went wrong and the user may have to start again. */
export const ItemFailed = meta.story({
  render: (args) => (
    <RecordStatusList {...args}>
      <RecordStatusItem
        detail="3 publicações, 2 partes, tribunal e vara"
        status="done"
        title="DJEN"
      />
      <RecordStatusItem
        detail="não respondeu"
        status="failed"
        title="DataJud"
      />
      <RecordStatusItem
        detail="sem consulta direta para o TJSP"
        status="skipped"
        title="Tribunal"
      />
    </RecordStatusList>
  ),
})
