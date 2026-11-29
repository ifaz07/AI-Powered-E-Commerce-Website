import { labelClass } from '../../config/ui.js'
import TextInput from '../TextInput.jsx'
import AdminTeam from './AdminTeam.jsx'
import NumberField from './NumberField.jsx'
import SwitchRow from './SwitchRow.jsx'

const columns = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3' }

function Section({ section, form }) {
  const { values, errors, setValue } = form

  if (section.kind === 'fields') {
    return (
      <div className={`grid grid-cols-1 gap-4 ${columns[section.cols]}`}>
        {section.fields.map((field) => (
          <NumberField key={field.id} field={field} value={values[field.id]} error={errors[field.id]} onChange={setValue} />
        ))}
      </div>
    )
  }

  if (section.kind === 'select') {
    return (
      <TextInput as='select' label={section.label} value={values[section.id]} onChange={(e) => setValue(section.id, e.target.value)}>
        <option value=''>{section.placeholder}</option>
        {section.options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </TextInput>
    )
  }

  return (
    <div className='flex flex-col gap-3'>
      {section.heading && <h3 className={labelClass}>{section.heading}</h3>}
      {section.items.map(({ id, title, detail }) => (
        <SwitchRow key={id} title={title} detail={detail} checked={values[id]} onChange={(checked) => setValue(id, checked)} />
      ))}
    </div>
  )
}

// One block of the settings page, drawn from its entry in SETTINGS_MODULES.
function SettingsModule({ module, form }) {
  const { id, tag, title, text, icon: Icon, currency, sections, team } = module

  return (
    <section id={id} className='bg-surface rounded-lg border border-line shadow-xs overflow-hidden'>
      <header className='flex items-start justify-between gap-4 p-6 lg:p-8 bg-inset'>
        <div>
          <div className='flex flex-wrap items-center gap-3'>
            <span className='px-2 py-0.5 rounded-sm bg-tonal text-xs uppercase tracking-wider text-muted'>{tag}</span>
            <h2 className='font-display text-3xl text-ink'>{title}</h2>
          </div>
          <p className='text-sm text-muted mt-1'>{text}</p>
        </div>
        <Icon className='text-[28px] text-accent shrink-0' aria-hidden='true' />
      </header>

      <div className='p-6 lg:p-8 grid grid-cols-1 md:grid-cols-2 gap-6'>
        {currency && (
          <div className='md:col-span-2 flex items-center justify-between gap-3 p-4 rounded-md bg-inset'>
            <div>
              <div className={labelClass}>{currency.label}</div>
              <div className='text-ink mt-1'>{currency.value}</div>
            </div>
            <span className='px-2 py-1 rounded-sm bg-surface text-xs uppercase tracking-wider text-muted'>{currency.tag}</span>
          </div>
        )}
        {sections.map((section, index) => (
          <div key={index} className={section.half ? '' : 'md:col-span-2'}>
            <Section section={section} form={form} />
          </div>
        ))}
        {team && (
          <div className='md:col-span-2'>
            <AdminTeam {...team} />
          </div>
        )}
      </div>
    </section>
  )
}

export default SettingsModule
