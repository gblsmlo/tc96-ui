import { phoneInputControlArgs } from './phone-input-controls.ts'
import { LabelOverFieldPhoneInput } from './phone-input-layouts.tsx'

export const ContactMobile = () => (
  <LabelOverFieldPhoneInput
    {...phoneInputControlArgs}
    ariaLabel="Celular"
    message="Usado para lembretes por WhatsApp e SMS."
    placeholder="(11) 91234-5678"
  />
)

export const LisbonOffice = () => (
  <LabelOverFieldPhoneInput
    {...phoneInputControlArgs}
    ariaLabel="Escritório em Lisboa"
    defaultCountry="PT"
    value="+351912345678"
  />
)

export const RejectedNumber = () => (
  <LabelOverFieldPhoneInput
    {...phoneInputControlArgs}
    ariaLabel="Telefone comercial"
    invalid
    message="Informe um telefone válido."
    value="+55119876"
  />
)
