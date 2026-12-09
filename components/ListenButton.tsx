'use client'

import { useEffect, useRef, useState } from 'react'

const SPEEDS = [0.75, 1, 1.25, 1.5]

/** Split text into sentence-sized pieces. Long single utterances stop early in some browsers. */
function chunks(text: string) {
  const out: string[] = []
  for (const s of text.match(/[^.!?\n]+[.!?]*\s*/g) || []) {
    const t = s.trim()
    if (!t) continue
    if (out.length && (out[out.length - 1] + ' ' + t).length < 220) out[out.length - 1] += ' ' + t
    else out.push(t)
  }
  return out
}

/** The article body as plain text for reading aloud. Tables and code blocks are skipped. */
function articleText() {
  const src = document.querySelector('.doc-main .prose')
  if (!src) return ''
  const el = src.cloneNode(true) as HTMLElement
  el.querySelectorAll('pre, table, img, figure, script, style').forEach((n) => n.remove())
  el.querySelectorAll('h1, h2, h3, h4, li, p, aside').forEach((n) => {
    const t = (n.textContent || '').trim()
    if (t && !/[.!?:]$/.test(t)) n.append('.')
    n.append('\n')
  })
  const title = document.querySelector('.article-title')?.textContent?.trim()
  return [title ? title + '.' : '', el.textContent || ''].join('\n').replace(/[ \t]+/g, ' ')
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = speechSynthesis.getVoices()
  const lang = (navigator.language || 'en-GB').toLowerCase()
  const en = voices.filter((v) => v.lang.toLowerCase().startsWith('en'))
  const pool = en.length ? en : voices
  const score = (v: SpeechSynthesisVoice) =>
    (v.lang.toLowerCase() === lang ? 4 : 0) + (/natural|neural|google|premium|enhanced/i.test(v.name) ? 3 : 0) + (v.localService ? 0 : 1) + (v.default ? 1 : 0)
  return [...pool].sort((a, b) => score(b) - score(a))[0]
}

export function ListenButton() {
  const [supported, setSupported] = useState(false)
  const [state, setState] = useState<'idle' | 'playing' | 'paused'>('idle')
  const [speed, setSpeed] = useState(1)
  const [progress, setProgress] = useState(0)
  const parts = useRef<string[]>([])
  const index = useRef(0)
  const run = useRef(0)

  useEffect(() => {
    setSupported('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window)
    const saved = Number(localStorage.getItem('listen-speed'))
    if (SPEEDS.includes(saved)) setSpeed(saved)
    speechSynthesis?.getVoices()
    return () => {
      run.current++
      if ('speechSynthesis' in window) speechSynthesis.cancel()
    }
  }, [])

  function speakFrom(i: number, rate = speed) {
    const id = ++run.current
    speechSynthesis.cancel()
    const voice = pickVoice()
    const next = (k: number) => {
      if (id !== run.current) return
      if (k >= parts.current.length) {
        setState('idle')
        setProgress(1)
        index.current = 0
        return
      }
      index.current = k
      setProgress(k / parts.current.length)
      const u = new SpeechSynthesisUtterance(parts.current[k])
      if (voice) u.voice = voice
      u.lang = voice?.lang || 'en-GB'
      u.rate = rate
      u.onend = () => next(k + 1)
      u.onerror = (e) => {
        if (e.error !== 'interrupted' && e.error !== 'canceled') next(k + 1)
      }
      speechSynthesis.speak(u)
    }
    setState('playing')
    next(i)
  }

  function play() {
    if (state === 'paused') {
      // Resuming from the current sentence is more reliable across browsers than speechSynthesis.resume().
      speakFrom(index.current)
      return
    }
    parts.current = chunks(articleText())
    index.current = 0
    speakFrom(0)
  }

  function pause() {
    run.current++
    speechSynthesis.cancel()
    setState('paused')
  }

  function stop() {
    run.current++
    speechSynthesis.cancel()
    index.current = 0
    setProgress(0)
    setState('idle')
  }

  function changeSpeed(v: number) {
    setSpeed(v)
    localStorage.setItem('listen-speed', String(v))
    if (state === 'playing') speakFrom(index.current, v)
  }

  if (!supported) return null
  const active = state !== 'idle'

  return (
    <div className={`listen${active ? ' listen-active' : ''}`} role="group" aria-label="Listen to this article">
      <button type="button" className="listen-main" onClick={state === 'playing' ? pause : play} aria-label={state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : 'Listen to this article'}>
        <span className="listen-icon" aria-hidden="true">
          {state === 'playing' ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
          )}
        </span>
        <span>{state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : 'Listen to this article'}</span>
      </button>
      {active && (
        <>
          <span className="listen-bar" aria-hidden="true"><span style={{ width: `${Math.round(progress * 100)}%` }} /></span>
          <label className="listen-speed">
            <span className="sr-only">Reading speed</span>
            <select value={speed} onChange={(e) => changeSpeed(Number(e.target.value))}>
              {SPEEDS.map((s) => <option key={s} value={s}>{s}×</option>)}
            </select>
          </label>
          <button type="button" className="listen-stop" onClick={stop} aria-label="Stop reading">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2" /></svg>
          </button>
        </>
      )}
    </div>
  )
}
