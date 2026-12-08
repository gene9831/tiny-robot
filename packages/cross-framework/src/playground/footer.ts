export function formatFooterWithCount(text: string, value: string): string {
  const count = `字数 ${Array.from(value).length}`
  return text ? `${text} · ${count}` : count
}
