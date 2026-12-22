/** Split a CMS text field into paragraphs on blank lines. */
export function paragraphs(value?: string | null): string[] {
  return (value ?? '')
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
}

/** Wrap the highlighted phrase when it actually appears in the heading. */
export function titleParts(title: string, highlight?: string | null) {
  if (!highlight || !title.includes(highlight)) return [{text: title, mark: false}]
  const index = title.indexOf(highlight)
  return [
    {text: title.slice(0, index), mark: false},
    {text: highlight, mark: true},
    {text: title.slice(index + highlight.length), mark: false},
  ].filter((part) => part.text.length > 0)
}
