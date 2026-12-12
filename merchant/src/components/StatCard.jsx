const iconTones = { accent: 'text-accent', tertiary: 'text-tertiary', terracotta: 'text-terracotta' }
const columns = { 2: 'lg:grid-cols-2', 4: 'lg:grid-cols-4' }

// One headline number: a label, the value, a short note and an icon. "badge" is a small change tag next to the value.
export function StatCard({ label, value, note, icon: Icon, tone = 'accent', badge }) {
  return (
    <div className='bg-surface rounded-lg border border-line p-6 shadow-xs hover:shadow-sm transition-shadow flex flex-col gap-3'>
      <div className='flex items-start justify-between gap-3'>
        <span className='text-xs font-medium uppercase tracking-widest text-muted'>{label}</span>
        {Icon && (
          <span className={`w-10 h-10 shrink-0 rounded-md bg-tonal flex items-center justify-center ${iconTones[tone]}`}>
            <Icon className='text-[22px]' aria-hidden='true' />
          </span>
        )}
      </div>
      <div className='flex items-baseline flex-wrap gap-x-2'>
        <span className='font-display text-4xl text-ink tracking-tight leading-none'>{value}</span>
        {badge && <span className='text-xs font-medium text-accent-ink bg-accent-soft px-1.5 py-0.5 rounded-sm'>{badge}</span>}
      </div>
      {note && <p className='text-sm text-muted'>{note}</p>}
    </div>
  )
}

// cards are StatCard props. The grid is 1 column on phones, 2 on tablets and "cols" (2 or 4) on desktops.
function StatGrid({ cards, cols = 4 }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${columns[cols]} gap-4`}>
      {cards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  )
}

export default StatGrid
