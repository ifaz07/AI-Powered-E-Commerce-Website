import { Link } from 'react-router-dom'
import { buttonMotion } from '../config/ui.js'

const variants = {
  primary: 'bg-accent text-white hover:bg-accent-strong shadow-xs',
  secondary: 'border border-line bg-surface text-ink hover:bg-hover',
}

// The one button style for the studio. "icon" is an optional react-icons component shown before the label. Pass "to" to make it a link.
function Button({ variant = 'primary', icon: Icon, to, className = '', children, ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold tracking-wide cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${buttonMotion} ${className}`
  const content = (
    <>
      {Icon && <Icon className='text-[20px]' aria-hidden='true' />}
      {children}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  return (
    <button type='button' className={classes} {...props}>
      {content}
    </button>
  )
}

export default Button
