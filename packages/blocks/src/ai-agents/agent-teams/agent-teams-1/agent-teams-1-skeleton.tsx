import { Card, CardFooter, CardHeader, CardPanel } from '@tc96/primitives/card'
import { Skeleton } from '@tc96/primitives/skeleton'
import { Stack } from '@tc96/primitives/stack'

/** Loading placeholder of `AgentTeams1`, shaped like its loaded cards. Rendered by the block while `pending`; it never fetches. */
export function AgentTeams1Skeleton({
  label,
}: Readonly<{
  /** Accessible name announced while the skeleton is busy. */
  label: string
}>) {
  return (
    <output
      aria-busy="true"
      aria-label={label}
      className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3"
      data-slot="agent-teams-1-skeleton"
    >
      {['a', 'b', 'c'].map((id) => (
        <Card density="medium" key={id}>
          <CardHeader>
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-10 w-full" />
          </CardHeader>
          <CardPanel>
            <Stack gap="3">
              {['lead', 'first', 'second'].map((row) => (
                <Stack align="center" direction="row" gap="3" key={row}>
                  <Skeleton className="size-8 rounded-full" />
                  <Skeleton className="h-4 w-40" />
                </Stack>
              ))}
            </Stack>
          </CardPanel>
          <CardFooter className="justify-between gap-3">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-4 w-16" />
          </CardFooter>
        </Card>
      ))}
    </output>
  )
}
