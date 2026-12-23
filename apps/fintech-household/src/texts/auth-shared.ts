import type {
  AuthCommonLabels,
  AuthNewPasswordLabels,
} from '@tc96/blocks/application/auth/shared/types'

export const authCommonLabels: AuthCommonLabels = {
  email: 'E-mail',
  errorTitle: 'Não foi possível continuar',
  hidePassword: 'Ocultar senha',
  password: 'Senha',
  providerContinue: (label) => `Continuar com ${label}`,
  providersGroup: 'Entrar com outro serviço',
  providersSeparator: 'ou continue com e-mail',
  showPassword: 'Mostrar senha',
}

export const authNewPasswordLabels: AuthNewPasswordLabels = {
  confirmPassword: 'Confirmar senha',
  passwordMismatch: 'As senhas não coincidem.',
  suggestionLowercase: 'minúscula',
  suggestionMet: 'atendida',
  suggestionMissing: 'faltando',
  suggestionNumber: 'número',
  suggestionSymbol: 'símbolo',
  suggestionUppercase: 'maiúscula',
}
