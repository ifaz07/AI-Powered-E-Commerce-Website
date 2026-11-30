import { useCallback, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CONCIERGE, resolveIntent } from '../config/conciergeContent.js'

// The conversation and the page jumps. There is no answering service behind it yet, so a message either matches a
// page (and opens it) or gets the honest fallback reply. speak reads the reply aloud when voice output is on.
export function useConcierge(speak) {
  const navigate = useNavigate()
  const nextId = useRef(1)
  const [messages, setMessages] = useState([{ id: 0, role: 'concierge', text: CONCIERGE.welcome }])

  const send = useCallback(
    (raw) => {
      const text = raw.trim().slice(0, CONCIERGE.maxLength)
      if (!text) return

      const intent = resolveIntent(text)
      const reply = intent ? intent.reply : CONCIERGE.fallback
      const userId = nextId.current++
      const replyId = nextId.current++

      setMessages((current) => [...current, { id: userId, role: 'user', text }, { id: replyId, role: 'concierge', text: reply }])
      speak(reply)
      if (intent) navigate(intent.path)
    },
    [navigate, speak],
  )

  return { messages, send }
}
