import type {
  SettingsAccount5AutoReload,
  SettingsAccount5Grant,
} from '@tc96/blocks/settings/settings-account/settings-account-5'

export const settingsAccount5AutoReload: SettingsAccount5AutoReload = {
  enabled: true,
  target: 500,
  threshold: 50,
}

export const settingsAccount5Grants: SettingsAccount5Grant[] = [
  {
    amount: 450,
    date: '2 dez 2026',
    expiresAt: '2 dez 2027',
    id: 'grant-2026-12',
    remaining: 312.4,
  },
  {
    amount: 450,
    date: '14 out 2026',
    expiresAt: '14 out 2027',
    id: 'grant-2026-10',
    remaining: 0,
  },
  {
    amount: 200,
    date: '20 nov 2025',
    expired: true,
    expiresAt: '20 nov 2026',
    id: 'grant-2025-11',
    remaining: 18.75,
  },
]
