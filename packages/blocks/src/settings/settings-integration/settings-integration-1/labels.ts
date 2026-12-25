import { defaultSettingsLoadLabels } from '../../shared/labels'
import type { SettingsIntegration1Labels } from './types'

export const defaultSettingsIntegration1Labels: SettingsIntegration1Labels = {
  ...defaultSettingsLoadLabels,
  errorTitle: 'Could not load the webhooks',
  loading: 'Loading webhooks',
  actions: (url) => `Actions for ${url}`,
  delete: 'Delete',
  description: 'Receive workspace events at URLs you control.',
  edit: 'Edit',
  emptyDescription: 'Create an endpoint to receive events over HTTP.',
  emptyTitle: 'No endpoints yet',
  enable: (url) => `Enable ${url}`,
  eventCount: (count) => `${count} ${count === 1 ? 'event' : 'events'}`,
  failing: 'Failing',
  failingDescription: (count) =>
    count === 1
      ? 'One endpoint is not receiving deliveries.'
      : `${count} endpoints are not receiving deliveries.`,
  failingTitle: 'Failed deliveries',
  lastDelivery: (value) => `Last delivery ${value}`,
  newEndpoint: 'New endpoint',
  sendTest: 'Send test',
  title: 'Webhooks',
}
