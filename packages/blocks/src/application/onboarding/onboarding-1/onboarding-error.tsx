import { Alert, AlertDescription, AlertTitle } from '@tc96/primitives/alert'

interface OnboardingErrorProps {
  error?: string
  title: string
}

/**
 * An error `Alert` with a title; renders nothing without a message.
 */
export function OnboardingError({
  error,
  title,
}: Readonly<OnboardingErrorProps>) {
  if (!error) return null

  return (
    <Alert variant="error">
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{error}</AlertDescription>
    </Alert>
  )
}
