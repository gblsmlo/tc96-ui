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
  render: (args) => (
    <RecordStatusList {...args}>
      <RecordStatusItem
        detail="3 publicações, 2 partes, tribunal e vara"
        status="done"
        title="DJEN"
      />
      <RecordStatusItem
        detail="buscando ação e objeto"
        status="running"
        title="DataJud"
      />
      <RecordStatusItem
        detail="sem consulta direta para o TJSP"
        status="skipped"
        title="Tribunal"
      />
    </RecordStatusList>
  ),
  subcomponents: { RecordStatusItem },
  tags: ['autodocs'],
  title: 'Patterns/StatusList',
})

export const Default = meta.story()
