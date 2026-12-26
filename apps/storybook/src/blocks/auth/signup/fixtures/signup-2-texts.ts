import {
  authCommonLabels,
  authNewPasswordLabels,
} from '../../shared/auth-texts.ts'
import type { Signup2Labels } from '@tc96/blocks/auth/signup/signup-2/types'

const labels: Signup2Labels = {
  ...authNewPasswordLabels,
  description: 'Preencha os dados para começar.',
  email: authCommonLabels.email,
  errorTitle: authCommonLabels.errorTitle,
  hidePassword: authCommonLabels.hidePassword,
  name: 'Nome',
  password: authCommonLabels.password,
  showPassword: authCommonLabels.showPassword,
  submit: 'Criar conta',
  title: 'Criar conta',
}

export const signup2PtBr = { labels }
