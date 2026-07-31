const PALETTE = [
  { bg: 'bg-pine-soft', text: 'text-pine', ring: 'ring-pine/20' },
  { bg: 'bg-brass-soft', text: 'text-brass-dark', ring: 'ring-brass/25' },
  { bg: 'bg-brick-soft', text: 'text-brick', ring: 'ring-brick/20' },
  { bg: 'bg-ink/10', text: 'text-ink', ring: 'ring-ink/15' },
]

// Deterministic hash so the same department always gets the same color.
function hashString(input: string): number {
  let hash = 0
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0
  }
  return hash
}

export function departmentStyle(department: string) {
  const index = hashString(department) % PALETTE.length
  return PALETTE[index]
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}
