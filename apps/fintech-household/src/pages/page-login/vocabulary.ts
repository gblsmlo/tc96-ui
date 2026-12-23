import type { Login6Labels } from '@tc96/blocks/application/auth/login/login-6'
import { login6PtBr } from '../../texts/login-6.ts'

export const loginLabels: Partial<Login6Labels> = {
  ...login6PtBr.labels,
  description:
    'Demonstração: entre com helena@souzalima.example, caio@souzalima.example ou lucia@souzalima.example e qualquer senha.',
}
