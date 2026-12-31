/** The schema with its money in reais: the currency is data of the app, so the texts of a language leave it as it is. */
export function inReais<T>(schema: T): T {
  if (Array.isArray(schema)) return schema.map(inReais) as T
  if (
    typeof schema !== 'object' ||
    schema === null ||
    Object.getPrototypeOf(schema) !== Object.prototype
  )
    return schema
  return Object.fromEntries(
    Object.entries(schema).map(([key, value]) => [
      key,
      key === 'currency' ? 'BRL' : inReais(value),
    ]),
  ) as T
}
