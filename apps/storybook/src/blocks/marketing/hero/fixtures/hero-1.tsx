import { CodeIcon, PlugsConnectedIcon } from '@phosphor-icons/react'
import type {
  Hero1Action,
  Hero1Announcement,
  Hero1Highlight,
} from '@tc96/blocks/marketing/hero/hero-1'

export const hero1Announcement: Hero1Announcement = {
  href: '#novidades',
  label: 'A versão 2 está no ar',
}

export const hero1Highlights: Hero1Highlight[] = [
  {
    icon: <CodeIcon aria-hidden="true" className="size-5" />,
    id: 'source',
    label: 'Instalado como código-fonte',
  },
  {
    icon: <PlugsConnectedIcon aria-hidden="true" className="size-5" />,
    id: 'agents',
    label: 'Pronto para agentes',
  },
]

export const hero1Actions: Hero1Action[] = [
  { href: '#planos', id: 'start', label: 'Começar agora' },
  { href: '#blocks', id: 'browse', label: 'Ver os blocks' },
]

const bars = ['h-10', 'h-16', 'h-12', 'h-20', 'h-14', 'h-24', 'h-18']

export const hero1Media = (
  <div
    aria-hidden="true"
    className="bg-linear-to-br from-primary/70 via-primary/30 to-muted p-6 sm:p-10"
  >
    <div className="grid gap-4 rounded-xl border bg-card p-5 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="h-3 w-28 rounded-full bg-muted-foreground/40" />
        <div className="h-6 w-20 rounded-md bg-muted" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {['a', 'b', 'c'].map((id) => (
          <div className="grid gap-2 rounded-lg border p-3" key={id}>
            <div className="h-2 w-12 rounded-full bg-muted-foreground/30" />
            <div className="h-4 w-16 rounded-full bg-foreground/70" />
          </div>
        ))}
      </div>
      <div className="flex h-28 items-end gap-2 rounded-lg border p-3">
        {bars.map((height) => (
          <div
            className={`flex-1 rounded-sm bg-primary/60 ${height}`}
            key={height}
          />
        ))}
      </div>
    </div>
  </div>
)
