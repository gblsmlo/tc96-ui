import type { SettingsSecurity3Session } from '@tc96/blocks/settings/settings-security/settings-security-3'

export const settingsSecurity3Sessions: SettingsSecurity3Session[] = [
  {
    browser: 'Chrome',
    current: true,
    device: 'desktop',
    id: 'macbook',
    location: 'São Paulo, Brasil',
    system: 'macOS',
  },
  {
    browser: 'Safari',
    device: 'mobile',
    id: 'iphone',
    lastActive: 'há 2 horas',
    location: 'São Paulo, Brasil',
    system: 'iOS',
  },
  {
    browser: 'Firefox',
    device: 'desktop',
    id: 'windows',
    lastActive: 'em 18 dez 2026',
    location: 'Curitiba, Brasil',
    system: 'Windows',
  },
  {
    browser: 'Safari',
    device: 'tablet',
    id: 'ipad',
    lastActive: 'em 2 dez 2026',
    location: 'Lisboa, Portugal',
    system: 'iPadOS',
  },
]
