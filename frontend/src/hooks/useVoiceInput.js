import { useCallback, useEffect, useRef, useState } from 'react'
import { VOICE_ERRORS } from '../config/conciergeContent.js'

const Recognition = typeof window === 'undefined' ? undefined : window.SpeechRecognition || window.webkitSpeechRecognition

export const isVoiceInputSupported = Boolean(Recognition)

// Speech to text with the browser's own speech recognition. onInterim gets the words while the person is still
// speaking, onFinal gets the finished sentence once. Nothing is recorded or sent by this app.
export function useVoiceInput({ onInterim, onFinal }) {
  const recognitionRef = useRef(null)
  const handlersRef = useRef({ onInterim, onFinal })
  const [listening, setListening] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    handlersRef.current = { onInterim, onFinal }
  })

  useEffect(() => () => recognitionRef.current?.abort(), [])

  const start = useCallback(() => {
    const recognition = new Recognition()
    recognition.lang = navigator.language
    recognition.interimResults = true

    recognition.onresult = ({ results }) => {
      const transcript = Array.from(results, (result) => result[0].transcript).join('').trim()
      if (results[results.length - 1].isFinal) handlersRef.current.onFinal(transcript)
      else handlersRef.current.onInterim(transcript)
    }
    recognition.onerror = ({ error: code }) => setError(VOICE_ERRORS[code] ?? VOICE_ERRORS.default)
    recognition.onend = () => {
      recognitionRef.current = null
      setListening(false)
    }

    setError('')
    try {
      recognition.start()
      recognitionRef.current = recognition
      setListening(true)
    } catch {
      setError(VOICE_ERRORS.default)
    }
  }, [])

  const toggle = useCallback(() => {
    if (recognitionRef.current) recognitionRef.current.stop()
    else start()
  }, [start])

  const stop = useCallback(() => recognitionRef.current?.abort(), [])

  return { listening, error, toggle, stop }
}
