type OutletModule = typeof import('../composition/collection-layout-outlet')

// bun test shares one module registry across every file of a run, and a
// `React.lazy` layout stays resolved once any test has loaded it, so a test
// that asserts the loading fallback needs layouts nobody has loaded yet. Bun
// evaluates a specifier with a new query string as a separate module.
export function importFreshOutlet(): Promise<OutletModule> {
  return import(
    `../composition/collection-layout-outlet.tsx?fresh=${crypto.randomUUID()}`
  )
}
