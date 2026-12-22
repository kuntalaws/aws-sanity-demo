/** Attributes for a CMS href. External addresses open in a new tab. */
export function linkAttrs(href: string): {target?: string; rel?: string} {
  if (/^https?:/i.test(href)) return {target: '_blank', rel: 'noopener noreferrer'}
  return {}
}
