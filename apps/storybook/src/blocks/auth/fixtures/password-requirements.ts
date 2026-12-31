import { authNewPasswordLabels } from '@tc96/locales/pt-BR/blocks/auth/shared/auth'

export const passwordMinLength = 8

export const passwordRequirements = [
  {
    id: 'lowercase',
    label: authNewPasswordLabels.suggestionLowercase,
    pattern: /\p{Ll}/u,
  },
  {
    id: 'uppercase',
    label: authNewPasswordLabels.suggestionUppercase,
    pattern: /\p{Lu}/u,
  },
  {
    id: 'number',
    label: authNewPasswordLabels.suggestionNumber,
    pattern: /\p{Nd}/u,
  },
  {
    id: 'symbol',
    label: authNewPasswordLabels.suggestionSymbol,
    pattern: /[^\p{L}\p{N}\s]/u,
  },
]
