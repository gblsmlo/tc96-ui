import {
  DesktopIcon,
  DeviceMobileIcon,
  DeviceTabletIcon,
} from '@phosphor-icons/react'

export const currentSession = {
  browser: 'Chrome',
  icon: DesktopIcon,
  location: 'São Paulo, Brasil',
  system: 'macOS',
}

export const otherSessions = [
  {
    browser: 'Safari',
    icon: DeviceMobileIcon,
    id: 'iphone',
    lastActive: 'há 2 horas',
    location: 'São Paulo, Brasil',
    system: 'iOS',
  },
  {
    browser: 'Firefox',
    icon: DesktopIcon,
    id: 'windows',
    lastActive: 'em 18 dez 2026',
    location: 'Curitiba, Brasil',
    system: 'Windows',
  },
  {
    browser: 'Safari',
    icon: DeviceTabletIcon,
    id: 'ipad',
    lastActive: 'em 2 dez 2026',
    location: 'Lisboa, Portugal',
    system: 'iPadOS',
  },
]
