export function getByPath(value: unknown, path: string): unknown {
  if (!path.trim()) {
    return undefined
  }

  for (const key of path.split('.')) {
    if (!key || value === null || typeof value !== 'object' || !Object.hasOwn(value, key)) {
      return undefined
    }

    value = (value as Record<string, unknown>)[key]
  }

  return value
}
