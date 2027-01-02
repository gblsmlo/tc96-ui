import { spawnSync } from 'node:child_process'
import { files } from './files'

for (const path of [
  'activity',
  'app-shell',
  'calendar-view',
  'chat/assistant',
  'chat/chats-panel',
  'chat/conversation',
  'charts',
  'checkbox-card',
  'checklist',
  'collection',
  'collection-toolbar',
  'data-grid',
  'data-table',
  'editable',
  'flow/canvas',
  'flow/inspector',
  'flow/step-library',
  'flow/step-dock',
  'gallery',
  'header-shared',
  'kanban',
  'list',
  'navbar',
  'data-list',
  'page',
  'properties',
  'records/record-dialog',
  'records/record-group',
  'records/record-preview',
  'records/record-properties',
  'rich-text-editor',
  'search-input',
  'setting-surface',
  'side-panel',
  'state-surface',
  'status-list',
  'widgets',
  'wizard',
]) {
  if (
    !(await files(`packages/patterns/src/${path}`)).some((file) =>
      /\.test\.(ts|tsx)$/.test(file),
    )
  )
    continue
  const result = spawnSync(
    process.execPath,
    ['test', '--isolate', `packages/patterns/src/${path}`],
    { stdio: 'inherit' },
  )
  if (result.status !== 0) process.exit(result.status ?? 1)
}
