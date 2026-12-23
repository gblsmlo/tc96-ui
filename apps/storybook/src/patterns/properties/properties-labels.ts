import ptBRCountryNames from 'react-phone-number-input/locale/pt-BR.json'
import { propertyLabels } from '../../vocabulary/pt-br/vocabulary.ts'

export const ptBRPhoneCountries = {
  countryNames: ptBRCountryNames,
  sortLocale: 'pt-BR',
}

export { ptBRPropertyLabels } from '@tc96/patterns'

export const ptBRPropertyAriaLabels = {
  assigned: propertyLabels.owner,
  email: 'E-mails',
  people: 'Pessoas',
  phone: 'Telefones',
}

export const ptBRPropertyPlaceholders = {
  assigned: 'Sem responsável',
  email: 'Sem e-mail',
  people: 'Adicionar pessoa',
  person: 'Sem responsável',
  phone: 'Sem telefone',
  tags: 'Adicionar uma tag',
}
