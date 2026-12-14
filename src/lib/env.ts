export function requiredEnv(name: string): string {
  const value = import.meta.env[name] as string | undefined
  if (!value) throw new Error(`Missing environment variable: ${name}`)
  return value
}

export function optionalEnv(name: string): string | undefined {
  return (import.meta.env[name] as string | undefined) || undefined
}

