
export function isUrl(value: unknown): value is string {
    return (
        typeof value === 'string' 
        &&  /^https?:\/\/\S+$/i.test(value)
    )
}

export function hello(): string {
  return "Hello, TypeScript Tools!";
}