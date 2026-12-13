import { useMediaQuery } from '@tc96/primitives/hooks/use-media-query'

export function useInspectorDock() {
  return useMediaQuery('md')
}
