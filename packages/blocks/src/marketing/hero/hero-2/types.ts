import type { ReactNode } from 'react'
import type { HeroActionProps } from '../shared/types'

export type { HeroAction as Hero2Action } from '../shared/types'

export interface Hero2Feature {
  id: string
  label: string
}

export interface Hero2Integration {
  id: string
  /** The mark of the tool, drawn on its tile; decorative, since `name` is announced. */
  logo: ReactNode
  /** Announced name of the tool. */
  name: string
}

/** Texts of `Hero2`; every key has an English default. */
export interface Hero2Labels {
  /** Accessible name of the list of integrations. */
  integrations: string
}

/** Props of `Hero2`; the visible texts are content the app passes. */
export interface Hero2Props extends HeroActionProps {
  /** Text laid on the grid under the tiles. */
  caption?: string
  /** Extra classes merged into the root element. */
  className?: string
  /** Paragraph under the title. */
  description?: string
  /** Pill above the title. */
  eyebrow?: string
  /** Short guarantees listed with a check mark under the actions. */
  features?: readonly Hero2Feature[]
  /** Tools the product connects to, one tile each; the grid shows the first eight. */
  integrations?: readonly Hero2Integration[]
  /** Texts of the block; any key left out keeps its English default. */
  labels?: Partial<Hero2Labels>
  /** The page heading, rendered as the only `h1`. */
  title: string
}
