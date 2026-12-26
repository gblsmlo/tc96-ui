import type { ReactNode } from 'react'

/** A titled part of the body of a dialog, under its fields, with the heading of a property group. */
export function DialogSection({
  children,
  title,
}: Readonly<{ children: ReactNode; title: string }>) {
  return (
    <section aria-label={title} className="mt-2 grid gap-3 border-t py-4">
      <p className="font-medium text-sm">{title}</p>
      {children}
    </section>
  )
}
