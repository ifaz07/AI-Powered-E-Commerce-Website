import { MdArrowForward, MdOutlineCheckCircle, MdOutlinePerson } from 'react-icons/md'
import { APPLICATION_STAGES, PRIORITIES } from '../../config/applicationsContent.js'
import { buttonMotion } from '../../config/ui.js'
import { daysAgo } from '../../utils/format.js'
import Badge from '../Badge.jsx'

// One application in the queue. Selecting it opens its dossier. The checks row shows only on the chosen card.
function ApplicationCard({ application, selected, onSelect }) {
  const { reference, name, applicant, craft, hub, submittedAt, priority, stage, note, checks = [] } = application

  return (
    <li>
      <button
        type='button'
        aria-pressed={selected}
        onClick={onSelect}
        className={`w-full text-left p-5 rounded-lg bg-surface border border-line shadow-xs hover:shadow-sm cursor-pointer flex flex-col gap-3 ${buttonMotion} ${selected ? 'shadow-[inset_4px_0_0_var(--color-accent)]' : ''}`}
      >
        <div className='flex flex-wrap items-start justify-between gap-3'>
          <div className='flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-outline'>
            <Badge tone={PRIORITIES[priority].tone}>{PRIORITIES[priority].label}</Badge>
            <span className='font-mono'>{reference}</span>
            <span>Submitted {daysAgo(submittedAt)}</span>
          </div>
          <Badge tone={APPLICATION_STAGES[stage].tone}>{APPLICATION_STAGES[stage].label}</Badge>
        </div>

        <div className='flex flex-wrap items-end justify-between gap-x-4'>
          <div>
            <h3 className='font-display text-2xl text-ink'>{name}</h3>
            <p className='flex flex-wrap items-center gap-x-2 text-sm text-muted'>
              <MdOutlinePerson className='text-[18px] text-outline' aria-hidden='true' />
              <span className='text-ink font-medium'>{applicant}</span>
              {craft && <span className='text-outline'>| Craft: {craft}</span>}
            </p>
          </div>
          <span className='text-sm text-outline'>{hub}</span>
        </div>

        {selected && checks.length > 0 ? (
          <div className='flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 rounded-md bg-inset text-sm text-accent'>
            <span className='flex flex-wrap gap-x-5 gap-y-1'>
              {checks.map((check) => (
                <span key={check} className='inline-flex items-center gap-1.5'>
                  <MdOutlineCheckCircle className='text-[18px]' aria-hidden='true' />
                  {check}
                </span>
              ))}
            </span>
            <span className='inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest'>
              Active dossier <MdArrowForward aria-hidden='true' />
            </span>
          </div>
        ) : (
          note && <p className='text-sm italic text-muted'>{note}</p>
        )}
      </button>
    </li>
  )
}

export default ApplicationCard
