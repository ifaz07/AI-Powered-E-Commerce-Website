import { useCallback, useEffect, useState } from 'react'

export const isVoiceOutputSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

// Reads replies aloud with the browser's own voice. It starts switched off, so the page is never noisy by surprise.
export function useVoiceOutput() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => () => window.speechSynthesis?.cancel(), [])

  const speak = useCallback(
    (text) => {
      if (!enabled || !isVoiceOutputSupported) return
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = navigator.language
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utterance)
    },
    [enabled],
  )

  const toggle = useCallback(() => {
    if (enabled) window.speechSynthesis.cancel()
    setEnabled(!enabled)
  }, [enabled])

  return { enabled, speak, toggle }
}
