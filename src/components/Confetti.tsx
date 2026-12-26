import { useMemo } from 'react'
import { Heart } from 'lucide-react'
import { TulipArt } from './art'

export function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        kind: i % 3,
        left: `${Math.random() * 100}%`,
        animationDuration: `${3 + Math.random() * 3}s`,
        animationDelay: `${Math.random() * 1.8}s`,
        '--dx': `${(Math.random() - 0.5) * 160}px`,
        '--spin': `${(Math.random() - 0.5) * 900}deg`,
      })),
    [],
  )
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-clip">
      {pieces.map(({ kind, ...style }, i) => (
        <span key={i} className="fall absolute top-0 opacity-90" style={style as React.CSSProperties}>
          {kind === 0 && <Heart className="text-rose" fill="currentColor" size={14 + (i % 4) * 5} />}
          {kind === 1 && <TulipArt className="h-9 w-5" colour={i % 2 ? 'blush' : 'sun'} />}
          {kind === 2 && <span className="brick !min-h-3 !w-8 !p-0" style={{ background: `var(--color-brick-${(i % 5) + 1})`, ['--stud' as string]: `var(--color-brick-${(i % 5) + 1})` }} />}
        </span>
      ))}
    </div>
  )
}
