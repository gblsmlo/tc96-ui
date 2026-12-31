import { CardsIcon } from '@phosphor-icons/react'
import github from '@thesvg/icons/github'
import google from '@thesvg/icons/google'
import type { ReactNode } from 'react'

const logoUrl = (svg: string) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

export const brand = { icon: CardsIcon, name: 'Acme' }

export interface Provider {
  icon?: ReactNode
  id: string
  label: string
}

export const providers: Provider[] = [
  {
    icon: <img alt="" className="size-4 shrink-0" src={logoUrl(google.svg)} />,
    id: 'google',
    label: 'Google',
  },
  {
    icon: (
      <span
        aria-hidden="true"
        className="size-4 shrink-0 bg-current"
        style={{
          mask: `url("${logoUrl(github.variants.mono)}") center / contain no-repeat`,
        }}
      />
    ),
    id: 'github',
    label: 'GitHub',
  },
]
