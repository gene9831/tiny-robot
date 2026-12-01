type InputResult<Value> = { readonly value: Value } | undefined
type Options<Default> = { readonly defaultValue: Default }

function convertPrimitive<Value, Default>(
  input: unknown,
  convert: (input: unknown) => Value,
  options?: Options<Default>,
): InputResult<Value | Default> {
  if (input === undefined) return options && { value: options.defaultValue }
  if (input !== null && (typeof input === 'object' || typeof input === 'function')) return undefined
  return { value: convert(input) }
}

export function convertStringInput<Default extends string | undefined = string>(
  input: unknown,
  options?: Options<Default>,
): InputResult<string | Default> {
  return convertPrimitive(input, String, options)
}

export function convertBooleanInput<Default extends boolean | undefined = boolean>(
  input: unknown,
  options?: Options<Default>,
): InputResult<boolean | Default> {
  return convertPrimitive(input, Boolean, options)
}

export function validateCallbackInput<Callback>(input: Callback): InputResult<Callback> {
  return input === undefined || typeof input === 'function' ? { value: input } : undefined
}
