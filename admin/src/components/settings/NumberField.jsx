import { NUMBER_KINDS } from '../../config/settingsContent.js'
import { cleanNumber } from '../../hooks/useSettingsForm.js'

// A boxed number setting with its unit shown inside the box. Letters and extra decimals are dropped while typing.
function NumberField({ field, value, error, onChange }) {
  const { id, kind, label, tag, hint } = field
  const { suffix, decimals } = NUMBER_KINDS[kind]

  return (
    <div className='p-4 rounded-md bg-inset flex flex-col gap-3'>
      <div className='flex items-start justify-between gap-2'>
        <label htmlFor={id} className='text-sm font-medium text-ink'>
          {label}
        </label>
        {tag && <span className='text-xs uppercase tracking-wider text-outline shrink-0'>{tag}</span>}
      </div>
      <div className='relative'>
        <input
          id={id}
          type='text'
          inputMode='decimal'
          autoComplete='off'
          placeholder='Not set'
          aria-invalid={error ? true : undefined}
          value={value}
          onChange={(e) => onChange(id, cleanNumber(e.target.value, decimals))}
          className={`w-full h-12 pl-4 pr-14 rounded-md bg-surface border font-display text-xl text-ink placeholder:text-outline/60 placeholder:text-base placeholder:font-sans focus:outline-none focus:border-accent ${error ? 'border-danger' : 'border-line'}`}
        />
        <span className='absolute right-4 top-1/2 -translate-y-1/2 text-sm text-outline pointer-events-none'>{suffix}</span>
      </div>
      {error ? (
        <p role='alert' className='text-sm text-danger'>
          {error}
        </p>
      ) : (
        hint && <p className='text-sm text-muted'>{hint}</p>
      )}
    </div>
  )
}

export default NumberField
