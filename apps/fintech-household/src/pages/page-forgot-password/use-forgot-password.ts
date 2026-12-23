import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { forgotPassword } from '../../api/auth.ts'

const resendWaitSeconds = 30

export function useForgotPassword() {
  const [destination, setDestination] = useState<string>()
  const [resendIn, setResendIn] = useState(0)
  const request = useMutation({
    mutationFn: forgotPassword,
    onSuccess: ({ email }) => {
      setDestination(email)
      setResendIn(resendWaitSeconds)
    },
  })

  useEffect(() => {
    if (resendIn === 0) return
    const timer = setTimeout(() => setResendIn(resendIn - 1), 1000)
    return () => clearTimeout(timer)
  }, [resendIn])

  return {
    destination,
    error: request.error?.message,
    pending: request.isPending,
    resend: () => destination && request.mutate(destination),
    resendIn,
    send: (email: string) => request.mutate(email),
  }
}
