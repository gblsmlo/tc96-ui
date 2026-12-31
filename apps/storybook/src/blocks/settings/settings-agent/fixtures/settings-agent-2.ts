export const agentExecution = {
  concurrency: '4',
  model: 'claude-sonnet-5-6',
  runtime: 'cloud-sandbox',
}

export const maxConcurrency = 10

export const agentModels = [
  { label: 'Claude Opus 5.6', value: 'claude-opus-5-6' },
  { label: 'Claude Sonnet 5.6', value: 'claude-sonnet-5-6' },
  { label: 'Claude Haiku 5.5', value: 'claude-haiku-5-5' },
]

export const agentRuntimes = [
  { label: 'Cloud Sandbox', value: 'cloud-sandbox' },
  { label: 'support-worker-01', value: 'support-worker-01' },
  { label: 'MacBook do Bruno', value: 'macbook-bruno' },
]
