import { CARRIERS_PANEL } from '../../config/ordersContent.js'
import Avatar from '../Avatar.jsx'
import EmptyState from '../EmptyState.jsx'
import Panel from '../Panel.jsx'

function CarrierScorecards({ carriers, className }) {
  return (
    <Panel className={className}>
      <header>
        <p className='text-xs uppercase tracking-widest text-accent'>{CARRIERS_PANEL.eyebrow}</p>
        <h2 className='font-display text-3xl text-ink'>{CARRIERS_PANEL.title}</h2>
      </header>
      {carriers.length === 0 ? (
        <EmptyState {...CARRIERS_PANEL.empty} />
      ) : (
        <ul className='flex flex-col gap-3'>
          {carriers.map(({ id, name, detail, onTimeRate, note }) => (
            <li key={id} className='flex items-center justify-between gap-4 p-4 rounded-md bg-inset'>
              <div className='flex items-center gap-3 min-w-0'>
                <Avatar name={name} />
                <div className='min-w-0'>
                  <div className='text-ink font-medium truncate'>{name}</div>
                  <div className='text-xs text-outline'>{detail}</div>
                </div>
              </div>
              <div className='text-right shrink-0'>
                <div className='text-sm font-semibold text-accent'>{onTimeRate}% on time</div>
                {note && <div className='text-xs text-outline'>{note}</div>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  )
}

export default CarrierScorecards
