import Switch from '../Switch.jsx'

function SwitchRow({ title, detail, checked, onChange }) {
  return (
    <div className='flex items-center justify-between gap-4 p-4 rounded-md bg-inset'>
      <div className='min-w-0'>
        <div className='text-sm font-medium text-ink'>{title}</div>
        {detail && <div className='text-sm text-muted'>{detail}</div>}
      </div>
      <div className='flex items-center gap-3 shrink-0'>
        <span className='text-sm text-muted'>{checked ? 'On' : 'Off'}</span>
        <Switch checked={checked} onChange={onChange} label={title} />
      </div>
    </div>
  )
}

export default SwitchRow
