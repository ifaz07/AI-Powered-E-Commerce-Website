export const formatCount = (value) => value.toLocaleString('en-BD')

export const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

const DAY_MS = 86_400_000
const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()

// Whole calendar days between a date and today, so "today" means since midnight and a future date counts as today.
export const daysSince = (iso) => Math.max(0, Math.round((startOfDay(new Date()) - startOfDay(new Date(iso))) / DAY_MS))

export const dateDaysAgo = (days) => {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date
}

// One decimal place, or null when there is nothing to divide by (shown as a dash).
export const percentOf = (part, whole) => (whole === 0 ? null : Math.round((part / whole) * 1000) / 10)

export const orDash = (value, format = (v) => v) => (value === null || value === undefined ? '—' : format(value))

const timeFormat = new Intl.DateTimeFormat('en-BD', { hour: 'numeric', minute: '2-digit' })
const dayFormat = new Intl.DateTimeFormat('en-BD', { day: 'numeric', month: 'short' })

// "Today, 11:24 am", "Yesterday, 6:40 pm" or "28 Nov, 2:15 pm".
export function formatPlaced(iso) {
  const days = daysSince(iso)
  const day = days === 0 ? 'Today' : days === 1 ? 'Yesterday' : dayFormat.format(new Date(iso))
  return `${day}, ${timeFormat.format(new Date(iso))}`
}
