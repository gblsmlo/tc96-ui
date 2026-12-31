import type { WidgetAction, WidgetProps } from '@tc96/patterns'

export const delivery = {
  address: 'Av. Paulista, 1578 - São Paulo, SP',
  addressTag: 'Casa',
  duration: '37 min 23 s',
  notes:
    'O entregador confirmou a entrega na portaria principal; a foto foi anexada ao pedido.',
  tracking: '#BR-54321-SP',
  trackingStatus: 'Rastreio ao vivo',
  updatedAt: 'há 24 min',
}

export const deliveryActions = [
  { id: 'copy', label: 'Copiar rastreio' },
  { id: 'support', label: 'Falar com o suporte' },
] satisfies WidgetAction[]

export const deliveryControls = {
  include: [
    'density',
    'variant',
    'pending',
    'error',
  ] satisfies (keyof WidgetProps)[],
}
