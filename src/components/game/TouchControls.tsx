import { useEffect, useRef, useState, useCallback } from 'react'

type Dir = 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight'

interface Props {
  keysRef: React.MutableRefObject<Set<string>>
  onAbility: (slot: number) => void
  onToggle: (panel: 'inv' | 'shop' | 'map' | 'quest' | 'stats' | 'help' | 'pass' | 'craft') => void
  abilityCount?: number
}

/**
 * Mobile-only touch overlay: virtual joystick (left) + action buttons (right).
 * Detected by pointer/touch capability; doesn't render on desktop with mouse.
 */
export default function TouchControls({ keysRef, onAbility, onToggle, abilityCount = 4 }: Props) {
  const [isTouch, setIsTouch] = useState(false)
  const padRef = useRef<HTMLDivElement>(null)
  const activeKeys = useRef<Set<Dir>>(new Set())
  const pointerId = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)')
    const update = () => setIsTouch(mq.matches || 'ontouchstart' in window)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])

  const clearDirs = useCallback(() => {
    for (const k of activeKeys.current) keysRef.current.delete(k)
    activeKeys.current.clear()
  }, [keysRef])

  const setDirsFromOffset = useCallback((nx: number, ny: number) => {
    // Dead zone
    const r = Math.hypot(nx, ny)
    const newSet = new Set<Dir>()
    if (r > 0.22) {
      if (Math.abs(nx) > 0.35) newSet.add(nx < 0 ? 'ArrowLeft' : 'ArrowRight')
      if (Math.abs(ny) > 0.35) newSet.add(ny < 0 ? 'ArrowUp' : 'ArrowDown')
      // If only diagonal axis is near, still allow primary
      if (newSet.size === 0) {
        if (Math.abs(nx) >= Math.abs(ny)) newSet.add(nx < 0 ? 'ArrowLeft' : 'ArrowRight')
        else newSet.add(ny < 0 ? 'ArrowUp' : 'ArrowDown')
      }
    }
    // Remove dropped
    for (const k of activeKeys.current) {
      if (!newSet.has(k)) keysRef.current.delete(k)
    }
    for (const k of newSet) keysRef.current.add(k)
    activeKeys.current = newSet
  }, [keysRef])

  const onPointerDown = (e: React.PointerEvent) => {
    e.preventDefault()
    const pad = padRef.current
    if (!pad) return
    pointerId.current = e.pointerId
    pad.setPointerCapture(e.pointerId)
    const rect = pad.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const nx = (e.clientX - cx) / (rect.width / 2)
    const ny = (e.clientY - cy) / (rect.height / 2)
    setDirsFromOffset(nx, ny)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (pointerId.current !== e.pointerId) return
    const pad = padRef.current
    if (!pad) return
    const rect = pad.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const nx = (e.clientX - cx) / (rect.width / 2)
    const ny = (e.clientY - cy) / (rect.height / 2)
    setDirsFromOffset(nx, ny)
  }
  const onPointerUp = (e: React.PointerEvent) => {
    if (pointerId.current === e.pointerId) {
      pointerId.current = null
      clearDirs()
    }
  }

  if (!isTouch) return null

  const btn: React.CSSProperties = {
    width: 56, height: 56, borderRadius: 28,
    background: 'rgba(20,28,46,0.72)', border: '1px solid #2a3e64',
    color: '#e8d9b5', fontFamily: 'monospace', fontWeight: 700, fontSize: 16,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    touchAction: 'none', userSelect: 'none', WebkitUserSelect: 'none',
    boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
  }
  const sm: React.CSSProperties = { ...btn, width: 42, height: 42, fontSize: 12, borderRadius: 21 }

  const slots = Array.from({ length: abilityCount }, (_, i) => i)

  return (
    <div
      style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 50,
      }}
    >
      {/* Joystick */}
      <div
        ref={padRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          position: 'absolute', left: 18, bottom: 24,
          width: 140, height: 140, borderRadius: 70,
          background: 'radial-gradient(circle, rgba(40,55,90,0.45), rgba(10,15,30,0.55))',
          border: '2px solid rgba(80,120,200,0.4)',
          pointerEvents: 'auto', touchAction: 'none',
        }}
      >
        <div style={{
          position: 'absolute', left: '50%', top: '50%',
          width: 50, height: 50, marginLeft: -25, marginTop: -25,
          borderRadius: 25, background: 'rgba(120,160,220,0.35)',
          border: '1px solid rgba(180,200,255,0.5)',
        }} />
      </div>

      {/* Action buttons (abilities) — right side */}
      <div style={{
        position: 'absolute', right: 14, bottom: 24,
        display: 'grid', gridTemplateColumns: 'repeat(2,56px)', gap: 8,
        pointerEvents: 'auto',
      }}>
        {slots.map(i => (
          <button
            key={i}
            style={btn}
            onPointerDown={(e) => { e.preventDefault(); onAbility(i) }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Panel toggles — top right */}
      <div style={{
        position: 'absolute', right: 10, top: 10,
        display: 'flex', flexDirection: 'column', gap: 6,
        pointerEvents: 'auto',
      }}>
        {([
          ['inv', '🎒'],
          ['shop', '🛒'],
          ['map', '🗺'],
          ['quest', '📜'],
          ['stats', '📊'],
          ['help', '❓'],
        ] as const).map(([k, icon]) => (
          <button
            key={k}
            style={sm}
            onPointerDown={(e) => { e.preventDefault(); onToggle(k) }}
          >
            {icon}
          </button>
        ))}
      </div>
    </div>
  )
}
