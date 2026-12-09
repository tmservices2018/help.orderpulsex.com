'use client'

import { useEffect, useRef, useState } from 'react'

type Recognition = {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null
  onend: (() => void) | null
  onerror: ((e: { error: string }) => void) | null
  start: () => void
  stop: () => void
  abort: () => void
}
type RecognitionCtor = new () => Recognition

/** Speech to text with the browser's own speech recognition (Chrome, Edge, Safari). Nothing is sent to our server. */
export function useVoiceInput(onText: (text: string, final: boolean) => void) {
  const [supported, setSupported] = useState(false)
  const [listening, setListening] = useState(false)
  const [error, setError] = useState('')
  const rec = useRef<Recognition | null>(null)
  const cb = useRef(onText)
  cb.current = onText

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
    setSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition))
    return () => rec.current?.abort()
  }, [])

  function start() {
    const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition
    if (!Ctor) return
    rec.current?.abort()
    const r = new Ctor()
    r.lang = navigator.language || 'en-GB'
    r.interimResults = true
    r.maxAlternatives = 1
    r.onresult = (e) => {
      let text = ''
      let final = false
      for (let i = 0; i < e.results.length; i++) {
        text += e.results[i][0].transcript
        if (e.results[i].isFinal) final = true
      }
      cb.current(text.trim(), final)
    }
    r.onerror = (e) => {
      setError(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Allow microphone access to search by voice.' : e.error === 'no-speech' ? 'Didn’t catch that. Try again.' : '')
    }
    r.onend = () => setListening(false)
    rec.current = r
    setError('')
    setListening(true)
    r.start()
  }

  function stop() {
    rec.current?.stop()
  }

  return { supported, listening, error, start, stop }
}
