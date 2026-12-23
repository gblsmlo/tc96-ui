import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { resetPassword } from '../../api/auth.ts'

export function useResetPassword() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: resetPassword,
    onSuccess: () => navigate({ to: '/login' }),
  })
}
