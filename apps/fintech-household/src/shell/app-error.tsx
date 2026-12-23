import { useRouter } from '@tanstack/react-router'
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@tc96/ui/web'

export function AppError() {
  const router = useRouter()

  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Não foi possível abrir o app</EmptyTitle>
          <EmptyDescription>
            Verifique sua conexão e tente novamente.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button onClick={() => void router.invalidate()}>
            Tentar novamente
          </Button>
        </EmptyContent>
      </Empty>
    </main>
  )
}
