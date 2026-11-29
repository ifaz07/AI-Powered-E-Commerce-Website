import { buttonMotion } from '../config/ui.js'

// An on/off switch. Without onChange it only shows the state (for example "storefront is live").
function Switch({ checked, onChange, label }) {
  const track = `w-10 h-[22px] rounded-md relative inline-flex items-center px-0.5 ${checked ? 'bg-accent' : 'bg-switch-off'}`
  const knob = <span className={`w-[18px] h-[18px] bg-white rounded-md shadow-xs transition-transform ${checked ? 'translate-x-[18px]' : ''}`} />

  if (!onChange) {
    return (
      <span role='img' aria-label={label} className={`${track} ${checked ? '' : 'opacity-60'}`}>
        {knob}
      </span>
    )
  }

  return (
    <button type='button' role='switch' aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className={`${track} cursor-pointer ${buttonMotion}`}>
      {knob}
    </button>
  )
}

export default Switch
