/** Builds the `wa.me` link of a phone number, keeping only its digits. */
export function whatsappHref(phone: string): string {
  return `https://wa.me/${phone.replace(/\D/g, '')}`
}
