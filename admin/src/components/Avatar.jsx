import { initials } from '../utils/format.js'

const tones = ['bg-accent-soft text-accent-ink', 'bg-info-soft text-info-ink', 'bg-terracotta-soft text-terracotta-ink', 'bg-neutral-soft text-ink']

// The same name always gets the same tint, so a row looks the same every time the table is drawn.
const toneFor = (name) => tones[[...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % tones.length]

function Avatar({ name, className = '' }) {
  return (
    <span aria-hidden='true' className={`w-11 h-11 shrink-0 rounded-md flex items-center justify-center font-display text-lg font-semibold ${toneFor(name)} ${className}`}>
      {initials(name)}
    </span>
  )
}

export default Avatar
