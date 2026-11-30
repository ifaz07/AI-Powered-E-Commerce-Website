import { useEffect, useRef } from 'react'

function ConciergeMessages({ messages }) {
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  return (
    <div role='log' aria-live='polite' className='flex-1 min-h-0 overflow-y-auto flex flex-col gap-4 p-4'>
      {messages.map(({ id, role, text }) => (
        <p
          key={id}
          className={`max-w-[85%] px-4 py-3 rounded text-body-md ${
            role === 'user' ? 'self-end bg-ink text-white' : 'self-start bg-surface-low border border-line text-ink'
          }`}
        >
          {text}
        </p>
      ))}
      <div ref={endRef} />
    </div>
  )
}

export default ConciergeMessages
