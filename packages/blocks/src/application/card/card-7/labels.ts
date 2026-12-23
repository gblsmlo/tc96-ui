import { defaultCardLoadLabels } from '../shared/labels'
import type { Card7Labels } from './types'

export const defaultCard7Labels: Card7Labels = {
  ...defaultCardLoadLabels,
  action: 'Send proposal',
  errorTitle: 'Could not load the contact',
  items: 'Deals',
  loading: 'Loading contact',
  stats: 'Summary',
}
