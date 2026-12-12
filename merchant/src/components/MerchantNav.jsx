import { NavLink } from 'react-router-dom'
import { MERCHANT_NAV } from '../config/merchantContent.js'

const itemClass = 'relative h-full px-1 text-sm uppercase tracking-wider whitespace-nowrap flex items-center transition-colors'

function MerchantNav({ className = '' }) {
  return (
    <nav aria-label='Main' className={`items-stretch gap-6 ${className}`}>
      {MERCHANT_NAV.map(({ id, label, to }) => (
        <NavLink key={id} to={to} end={to === '/'} className={({ isActive }) => `${itemClass} ${isActive ? 'text-accent font-medium' : 'text-muted hover:text-ink'}`}>
          {({ isActive }) => (
            <>
              {label}
              {isActive && <span className='absolute bottom-0 inset-x-0 h-0.5 bg-accent' />}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}

export default MerchantNav
