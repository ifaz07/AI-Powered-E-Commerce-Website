import { NavLink } from 'react-router-dom'
import { ADMIN_NAV } from '../config/adminContent.js'
import { formatCount } from '../utils/format.js'

const itemClass = 'relative h-full px-1 text-sm uppercase tracking-wider whitespace-nowrap flex items-center gap-2 transition-colors'

// The main tabs. A tab with a number shows it only when there is something to count.
function AdminNav({ counts, className = '' }) {
  return (
    <nav aria-label='Main' className={`items-stretch gap-6 ${className}`}>
      {ADMIN_NAV.map(({ id, label, to, count, alert }) => {
        const total = count ? counts[count] : 0
        return (
          <NavLink key={id} to={to} end={to === '/'} className={({ isActive }) => `${itemClass} ${isActive ? 'text-accent font-medium' : 'text-muted hover:text-ink'}`}>
            {({ isActive }) => (
              <>
                {label}
                {total > 0 && (
                  <span className={`px-1.5 py-0.5 text-xs rounded-sm normal-case tracking-normal ${alert ? 'bg-terracotta-soft text-terracotta-ink font-medium' : 'bg-tonal text-muted'}`}>
                    {formatCount(total)}
                  </span>
                )}
                {isActive && <span className='absolute bottom-0 inset-x-0 h-0.5 bg-accent' />}
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}

export default AdminNav
