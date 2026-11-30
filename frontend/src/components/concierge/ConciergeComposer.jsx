import { useEffect, useRef, useState } from 'react'
import { MdArrowForward, MdMic, MdOutlineMic } from 'react-icons/md'
import { CONCIERGE, VOICE_UNSUPPORTED } from '../../config/conciergeContent.js'
import { buttonMotion } from '../../config/ui.js'
import { isVoiceInputSupported, useVoiceInput } from '../../hooks/useVoiceInput.js'

const iconButtonClass = `h-11 w-11 shrink-0 flex items-center justify-center rounded cursor-pointer ${buttonMotion}`

function ConciergeComposer({ open, onSend }) {
  const inputRef = useRef(null)
  const [text, setText] = useState('')

  const submit = (value) => {
    onSend(value)
    setText('')
  }

  const { listening, error, toggle, stop } = useVoiceInput({ onInterim: setText, onFinal: submit })

  useEffect(() => {
    if (open) inputRef.current?.focus()
    else stop()
  }, [open, stop])

  const status = listening ? 'Listening, speak now.' : error || (isVoiceInputSupported ? '' : VOICE_UNSUPPORTED)

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit(text)
      }}
      className='flex flex-col gap-2 p-4 border-t border-line bg-surface-low'
    >
      <div className='flex items-center gap-2'>
        <input
          ref={inputRef}
          type='text'
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={CONCIERGE.maxLength}
          placeholder={CONCIERGE.placeholder}
          aria-label='Message to the concierge'
          className='h-11 min-w-0 flex-1 px-4 rounded border border-line bg-surface text-ink text-body-md placeholder:text-outline hover:border-outline focus:outline-none focus:border-accent transition-colors'
        />
        <button
          type='button'
          onClick={toggle}
          disabled={!isVoiceInputSupported}
          aria-label={listening ? 'Stop listening' : 'Speak your message'}
          aria-pressed={listening}
          className={`${iconButtonClass} disabled:opacity-50 disabled:cursor-not-allowed ${
            listening ? 'bg-accent text-white' : 'bg-surface border border-line text-muted hover:border-accent hover:text-accent'
          }`}
        >
          {listening ? <MdMic className='text-[20px]' aria-hidden='true' /> : <MdOutlineMic className='text-[20px]' aria-hidden='true' />}
        </button>
        <button
          type='submit'
          disabled={!text.trim()}
          aria-label='Send message'
          className={`${iconButtonClass} bg-accent text-white hover:bg-accent-strong enabled:hover:-translate-y-0.5 enabled:active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          <MdArrowForward className='text-[20px]' aria-hidden='true' />
        </button>
      </div>
      <p role='status' className='min-h-5 text-body-sm text-muted'>
        {status}
      </p>
    </form>
  )
}

export default ConciergeComposer
