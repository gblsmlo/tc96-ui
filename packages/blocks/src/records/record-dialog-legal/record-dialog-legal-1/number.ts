const NUMBER_DIGITS = 20

export function formatLegalRecordNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, NUMBER_DIGITS)
  const parts = [
    digits.slice(0, 7),
    digits.slice(7, 9),
    digits.slice(9, 13),
    digits.slice(13, 14),
    digits.slice(14, 16),
    digits.slice(16, 20),
  ]
  const [lawsuit, check, year, branch, court, origin] = parts
  let text = lawsuit ?? ''
  if (check) text += `-${check}`
  if (year) text += `.${year}`
  if (branch) text += `.${branch}`
  if (court) text += `.${court}`
  if (origin) text += `.${origin}`
  return text
}

/**
 * Checks the shape and the check digits of a CNJ lawsuit number
 * (`0000000-00.0000.0.00.0000`), without asking any server.
 *
 * @param value - The number, masked or not.
 * @returns `true` when the number has 20 digits and its check digits match.
 */
export function isValidLegalRecordNumber(value: string): boolean {
  const digits = value.replace(/\D/g, '')
  if (digits.length !== NUMBER_DIGITS) return false
  const base = `${digits.slice(0, 7)}${digits.slice(9)}00`
  const check = 98n - (BigInt(base) % 97n)
  return Number(check) === Number(digits.slice(7, 9))
}
