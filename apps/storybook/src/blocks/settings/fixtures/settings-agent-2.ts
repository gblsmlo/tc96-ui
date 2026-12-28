import type { SettingsAgent2Props } from '@tc96/blocks/settings/settings-agent/settings-agent-2'

export const settingsAgent2Execution: Pick<
  SettingsAgent2Props,
  'concurrency' | 'maxConcurrency' | 'model' | 'models' | 'runtime' | 'runtimes'
> = {
  concurrency: 4,
  maxConcurrency: 10,
  model: 'claude-sonnet-5-6',
  models: [
    { label: 'Claude Opus 5.6', value: 'claude-opus-5-6' },
    { label: 'Claude Sonnet 5.6', value: 'claude-sonnet-5-6' },
    { label: 'Claude Haiku 5.5', value: 'claude-haiku-5-5' },
  ],
  runtime: 'cloud-sandbox',
  runtimes: [
    { label: 'Cloud Sandbox', value: 'cloud-sandbox' },
    { label: 'support-worker-01', value: 'support-worker-01' },
    { label: 'MacBook do Bruno', value: 'macbook-bruno' },
  ],
}
