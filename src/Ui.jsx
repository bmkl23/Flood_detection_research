import { useEffect, useRef, useState } from 'react'

export function Modal({ onClose, children, label, className }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])
  return (
    <dialog ref={ref} className={className} aria-label={label} onCancel={(e) => { e.preventDefault(); onClose?.() }}>
      {onClose && <button type="button" className="close" aria-label="Close" onClick={onClose}>×</button>}
      {children}
    </dialog>
  )
}

export function Logo() {
  return (
    <span className="logo">
      <Mark />
      <span>Flood<b>Study</b></span>
    </span>
  )
}

export function Waves() {
  return (
    <div className="waves" aria-hidden="true">
      {[1, 2].map((n) => (
        <svg key={n} className={`wave wave${n}`} viewBox="0 0 2880 100" preserveAspectRatio="none">
          <path d="M0 50Q360 0 720 50T1440 50T2160 50T2880 50V100H0Z" />
        </svg>
      ))}
    </div>
  )
}

export function Scenery() {
  return (
    <div className="scenery" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 83) % 100}%`, width: 10 + (i % 4) * 9, height: 10 + (i % 4) * 9, animationDelay: `-${i * 1.7}s`, animationDuration: `${12 + (i % 5) * 3}s` }} />
      ))}
      <Waves />
    </div>
  )
}

export function Credits() {
  const [list, setList] = useState([])
  useEffect(() => {
    fetch('/photos/credits.json').then((r) => r.json()).then(setList).catch(() => {})
  }, [])
  if (!list.length) return null
  return (
    <p className="credits">
      Photos:{' '}
      {[...new Map(list.map((c) => [c.author, c])).values()].map((c) => (
        <a key={c.name} href={c.url} target="_blank" rel="noreferrer">{c.author.split(' from ')[0]} ({c.license})</a>
      ))}
    </p>
  )
}

export function Mark() {
  return (
    <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
      <path d="M20 3C14 12 9 18 9 24a11 11 0 0 0 22 0c0-6-5-12-11-21z" fill="#19c3e6" />
      <path d="M10 25q5-4 10 0t10 0v2a11 11 0 0 1-20 0z" fill="#fff" opacity=".85" />
    </svg>
  )
}
