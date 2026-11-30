import { useState } from 'react'
import { CONCIERGE } from '../../config/conciergeContent.js'
import { buttonMotion } from '../../config/ui.js'
import { useConcierge } from '../../hooks/useConcierge.js'
import { useVoiceOutput } from '../../hooks/useVoiceOutput.js'
import ConciergeAvatar from './ConciergeAvatar.jsx'
import ConciergePanel from './ConciergePanel.jsx'

// The round badge at the bottom left of every page. It opens and collapses the concierge panel.
// The panel stays mounted so it can animate both ways, and so the conversation survives a collapse.
function ConciergeWidget() {
  const [open, setOpen] = useState(false)
  const { enabled: voiceReplies, speak, toggle: toggleVoiceReplies } = useVoiceOutput()
  const { messages, send } = useConcierge(speak)

  return (
    <div className='fixed bottom-6 left-6 sm:bottom-10 sm:left-10 z-40'>
      <ConciergePanel
        open={open}
        messages={messages}
        onSend={send}
        onClose={() => setOpen(false)}
        voiceReplies={voiceReplies}
        onToggleVoiceReplies={toggleVoiceReplies}
      />
      <button
        type='button'
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls='concierge-panel'
        aria-label={open ? `Collapse ${CONCIERGE.title.toLowerCase()}` : `Open ${CONCIERGE.title.toLowerCase()}`}
        title={CONCIERGE.title}
        className={`block h-[72px] w-[72px] rounded-full shadow-lg shadow-black/25 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 cursor-pointer ${buttonMotion}`}
      >
        <ConciergeAvatar className='h-full w-full' />
      </button>
    </div>
  )
}

export default ConciergeWidget
