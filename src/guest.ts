export const prefixes = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type Prefix = (typeof prefixes)[number];

/** The guest's name as shown on the invitation. Never contains the "Dear" greeting. */
export function getDisplayName(prefix: Prefix, guestName: string): string {
  const name = guestName.trim().replace(/\s+/g, ' ');
  if (!name) return '';
  if (prefix === 'Family') return `${name} and Family`;
  if (prefix === 'Dear') return name;
  return `${prefix} ${name}`;
}

/**
 * Encodes the name for use as a URL path. Also escapes characters that
 * encodeURIComponent leaves alone but chat apps cut off or treat as formatting.
 */
export function getInvitationLink(baseUrl: string, displayName: string): string {
  const slug = encodeURIComponent(displayName)
    .replace(/[!'()*_~]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase())
    .replace(/\.$/, '%2E');
  return `${baseUrl.replace(/\/$/, '')}/${slug}`;
}
