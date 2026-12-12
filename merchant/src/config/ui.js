export const buttonMotion =
  'transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export const labelClass = 'text-xs font-semibold uppercase tracking-wider text-outline'

// The columns of a size row: name, measurement, an optional stock and the remove button. "wide" is the measurement's span,
// because on phones it drops to its own line.
export const sizeRowLayout = {
  withStock: { grid: 'grid grid-cols-[minmax(0,1fr)_5rem_2.5rem] sm:grid-cols-[6rem_minmax(0,1fr)_5rem_2.5rem] gap-2 items-center', wide: 'col-span-3 sm:col-span-1' },
  noStock: { grid: 'grid grid-cols-[minmax(0,1fr)_2.5rem] sm:grid-cols-[6rem_minmax(0,1fr)_2.5rem] gap-2 items-center', wide: 'col-span-2 sm:col-span-1' },
}
