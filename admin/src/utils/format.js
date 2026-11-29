export const formatCount = (value) => value.toLocaleString('en-BD')

export const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

const DAY_MS = 86_400_000

export const daysSince = (iso) => Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / DAY_MS))

export const daysAgo = (iso) => {
  const days = daysSince(iso)
  if (days === 0) return 'today'
  return days === 1 ? '1 day ago' : `${days} days ago`
}

// One decimal place, or null when there is nothing to divide by (shown as a dash).
export const percentOf = (part, whole) => (whole === 0 ? null : Math.round((part / whole) * 1000) / 10)

export const orDash = (value, format = (v) => v) => (value === null || value === undefined ? '—' : format(value))

// A chat link from a phone number. Local Bangladesh numbers start with 0; the link needs the country code instead.
export const whatsappLink = (phone) => {
  const digits = phone.replace(/\D/g, '')
  return digits ? `https://wa.me/${digits.startsWith('0') ? `880${digits.slice(1)}` : digits}` : ''
}
