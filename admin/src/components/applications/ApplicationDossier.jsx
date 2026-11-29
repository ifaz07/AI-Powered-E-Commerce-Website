import { MdCheckCircle, MdOutlinePrint, MdVerified } from 'react-icons/md'
import { DOCUMENT_STATES, DOSSIER } from '../../config/applicationsContent.js'
import { NOT_AVAILABLE } from '../../config/adminContent.js'
import { labelClass } from '../../config/ui.js'
import { useAuth } from '../../hooks/useAuth.js'
import Badge from '../Badge.jsx'
import Button from '../Button.jsx'
import EmptyState from '../EmptyState.jsx'
import Panel from '../Panel.jsx'
import TextInput from '../TextInput.jsx'

function Row({ label, value, mono }) {
  if (!value) return null
  return (
    <div className='flex justify-between items-center gap-3 text-sm'>
      <dt className='text-outline'>{label}</dt>
      <dd className={`text-ink text-right break-all ${mono ? 'font-mono' : 'font-medium'}`}>{value}</dd>
    </div>
  )
}

// The side panel for the application being reviewed. Every block is drawn only when the application has that information.
// Decisions stay switched off until the review service exists.
function ApplicationDossier({ application, className }) {
  const { user } = useAuth()

  if (!application) {
    return (
      <Panel className={className}>
        <EmptyState {...DOSSIER.empty} />
      </Panel>
    )
  }

  const { reference, name, applicant, hub, priority, phone, email, credentials = {}, documents = [], samples = [] } = application
  const checked = documents.filter(({ state }) => state === 'verified' || state === 'matched').length
  const hasCredentials = credentials.tradeLicense || credentials.tin || credentials.workshop

  return (
    <Panel className={className}>
      <div className='flex items-start justify-between gap-4'>
        <div className='min-w-0'>
          <p className='text-xs font-medium uppercase tracking-widest text-accent'>
            {DOSSIER.eyebrow}
            {priority === 'urgent' && <span className='text-terracotta'> • {DOSSIER.urgent}</span>}
          </p>
          <h2 className='font-display text-3xl text-ink mt-1'>{name}</h2>
          <p className='text-sm text-muted mt-1'>
            {applicant && `Applicant: ${applicant}`}
            {applicant && hub && ' • '}
            {hub}
          </p>
          {reference && <p className='text-xs text-outline font-mono mt-1'>{reference}</p>}
        </div>
        <button
          type='button'
          aria-label={DOSSIER.print}
          title={DOSSIER.print}
          onClick={() => window.print()}
          className='p-2.5 rounded-md bg-tonal text-muted hover:text-ink transition-colors cursor-pointer'
        >
          <MdOutlinePrint className='text-[20px]' aria-hidden='true' />
        </button>
      </div>

      {(hasCredentials || phone || email) && (
        <dl className='p-4 rounded-md bg-inset flex flex-col gap-3'>
          {hasCredentials && (
            <>
              <dt className={labelClass}>{DOSSIER.credentials}</dt>
              <Row label={DOSSIER.tradeLicense} value={credentials.tradeLicense} mono />
              <Row label={DOSSIER.tin} value={credentials.tin} mono />
              <Row label={DOSSIER.workshop} value={credentials.workshop} />
            </>
          )}
          <Row label={DOSSIER.owner} value={applicant} />
          <Row label={DOSSIER.phone} value={phone} mono />
          <Row label={DOSSIER.email} value={email} />
        </dl>
      )}

      {documents.length > 0 && (
        <section className='flex flex-col gap-3'>
          <div className='flex items-baseline justify-between'>
            <h3 className={labelClass}>{DOSSIER.matrix}</h3>
            <span className='text-xs font-medium text-accent'>
              {checked} of {documents.length} validated
            </span>
          </div>
          <ul className='flex flex-col gap-2'>
            {documents.map(({ label, detail, state }) => (
              <li key={label} className='flex items-center justify-between gap-3 p-3 rounded-md bg-inset text-sm'>
                <span className='flex items-center gap-2.5 text-ink'>
                  <MdCheckCircle className='text-[20px] text-accent shrink-0' aria-hidden='true' />
                  <span>
                    {label}
                    {detail && <span className='block text-xs text-outline'>{detail}</span>}
                  </span>
                </span>
                <Badge tone={DOCUMENT_STATES[state].tone}>{DOCUMENT_STATES[state].label}</Badge>
              </li>
            ))}
          </ul>
        </section>
      )}

      {samples.length > 0 && (
        <section className='flex flex-col gap-3'>
          <div className='flex items-baseline justify-between'>
            <h3 className={labelClass}>{DOSSIER.samples}</h3>
            <span className='text-xs text-outline'>{samples.length} captures</span>
          </div>
          <ul className='grid grid-cols-3 gap-2'>
            {samples.map(({ src, caption }) => (
              <li key={src} className='relative aspect-square overflow-hidden rounded-md bg-tonal'>
                <img src={src} alt={caption} loading='lazy' className='w-full h-full object-cover' />
                <span className='absolute inset-x-0 bottom-0 p-1.5 text-[11px] uppercase tracking-wide text-white bg-black/50 truncate'>{caption}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className='flex flex-col gap-1.5'>
        <TextInput as='textarea' rows={3} label={DOSSIER.notes} placeholder={DOSSIER.notePlaceholder} />
        {user && <p className='text-xs text-outline text-right'>Signed: {user.name}</p>}
      </div>

      <div className='flex flex-col gap-2.5'>
        <Button icon={MdVerified} disabled title={NOT_AVAILABLE} className='w-full'>
          {DOSSIER.approve}
        </Button>
        <div className='grid grid-cols-2 gap-2.5'>
          <Button variant='secondary' disabled title={NOT_AVAILABLE}>
            {DOSSIER.requestInfo}
          </Button>
          <Button variant='danger' disabled title={NOT_AVAILABLE}>
            {DOSSIER.decline}
          </Button>
        </div>
        <p className='text-xs text-outline'>{NOT_AVAILABLE}</p>
      </div>
    </Panel>
  )
}

export default ApplicationDossier
