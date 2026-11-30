import { MdKeyboardArrowDown, MdOutlineVolumeOff, MdOutlineVolumeUp } from 'react-icons/md'
import { CONCIERGE } from '../../config/conciergeContent.js'
import { isVoiceOutputSupported } from '../../hooks/useVoiceOutput.js'
import ConciergeAvatar from './ConciergeAvatar.jsx'
import ConciergeComposer from './ConciergeComposer.jsx'
import ConciergeMessages from './ConciergeMessages.jsx'

const headerButtonClass =
  'h-10 w-10 flex items-center justify-center rounded text-muted hover:bg-surface-mid hover:text-accent transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'

// Opens and closes with a slow fade and rise. inert keeps a collapsed panel out of the tab order and away from screen readers.
const stateClass = {
  open: 'opacity-100 translate-y-0 scale-100',
  closed: 'invisible opacity-0 translate-y-4 scale-95 pointer-events-none',
}

function ConciergePanel({ open, messages, onSend, onClose, voiceReplies, onToggleVoiceReplies }) {
  const SpeakerIcon = voiceReplies ? MdOutlineVolumeUp : MdOutlineVolumeOff

  return (
    <section
      id='concierge-panel'
      role='dialog'
      aria-label={CONCIERGE.title}
      inert={!open}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      className={`absolute bottom-full left-0 mb-4 origin-bottom-left flex flex-col w-[calc(100vw-3rem)] sm:w-[400px] h-[min(560px,calc(100dvh-13rem))] bg-surface border border-line rounded-lg shadow-2xl shadow-black/15 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${open ? stateClass.open : stateClass.closed}`}
    >
      <header className='flex items-center justify-between gap-3 p-4 border-b border-line'>
        <div className='flex items-center gap-3 min-w-0'>
          <ConciergeAvatar className='h-12 w-12 shrink-0' />
          <div className='flex flex-col min-w-0'>
            <h2 className='font-display text-headline-sm text-ink'>{CONCIERGE.title}</h2>
            <p className='text-body-sm text-muted truncate'>{CONCIERGE.subtitle}</p>
          </div>
        </div>
        <div className='flex items-center gap-1 shrink-0'>
          <button
            type='button'
            onClick={onToggleVoiceReplies}
            disabled={!isVoiceOutputSupported}
            aria-pressed={voiceReplies}
            aria-label={voiceReplies ? 'Turn off spoken replies' : 'Turn on spoken replies'}
            className={headerButtonClass}
          >
            <SpeakerIcon className='text-[22px]' aria-hidden='true' />
          </button>
          <button type='button' onClick={onClose} aria-label='Collapse concierge' className={headerButtonClass}>
            <MdKeyboardArrowDown className='text-[26px]' aria-hidden='true' />
          </button>
        </div>
      </header>

      <ConciergeMessages messages={messages} />
      <ConciergeComposer open={open} onSend={onSend} />
    </section>
  )
}

export default ConciergePanel
