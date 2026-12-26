import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { config } from '../config'
import { useStored } from '../lib/store'
import { play } from '../lib/sound'
import { CatArt } from '../components/art'
import { Tulip } from '../components/Tulip'
import { Section } from '../components/ui'

const colour = (i: number) => ({ background: `var(--color-brick-${i + 1})`, ['--stud' as string]: `var(--color-brick-${i + 1})`, color: i === 1 || i === 2 ? 'var(--color-ink)' : undefined })
const HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...']

export function Lego({ moving }: { moving: boolean }) {
  const [placed, setPlaced] = useStored<number[]>('bricks', [])
  const [latest, setLatest] = useState<number | null>(null)
  const [steal, setSteal] = useState(false)
  const done = placed.length === config.bricks.length

  // once there are a few bricks down, the cat has a go at one of the loose ones
  useEffect(() => {
    if (!moving || done || placed.length !== 3) return
    const go = window.setTimeout(() => (setSteal(true), play('purr')), 1800)
    const stop = window.setTimeout(() => setSteal(false), 5000)
    return () => (clearTimeout(go), clearTimeout(stop), setSteal(false))
  }, [moving, done, placed.length])

  const target = config.bricks.findIndex((_, i) => !placed.includes(i))
  const place = (i: number) => {
    play('snap')
    setLatest(i)
    setPlaced((p) => (p.includes(i) ? p : [...p, i]))
  }

  return (
    <Section id="bricks" title="Good things take building." sub="And I think we’re building something pretty special, one little brick at a time." className="bg-sage-light">
      <div className="grid items-end gap-12 md:grid-cols-2">
        <div>
          <p className="text-ink-2">{done ? 'All six are in.' : 'Tap a brick to snap it into place.'}</p>
          <ul className="mt-8 grid list-none grid-cols-1 gap-x-4 gap-y-6 p-0 sm:grid-cols-2">
            {config.bricks.map((b, i) => (
              <li key={b.name} className="relative">
                {steal && i === target && <CatArt className="pointer-events-none absolute -top-8 -right-2 z-20 w-20" />}
                <motion.button type="button" className="brick w-full" style={colour(i)} animate={steal && i === target ? { x: 28, rotate: 7 } : { x: 0, rotate: 0 }} whileTap={{ scale: 0.95 }} onClick={() => place(i)} aria-pressed={placed.includes(i)}>
                  {b.name}
                  {placed.includes(i) ? ' (placed)' : ''}
                </motion.button>
              </li>
            ))}
          </ul>
          {steal && <p className="hand mt-4" role="status">The cat is trying to steal a brick. Grab it.</p>}
        </div>
        <div className="relative">
          <Tulip id="bricks" className="right-2 -bottom-4" tilt={12} colour="burgundy" />
          <div aria-hidden="true" className="flex min-h-[26rem] flex-col-reverse items-center gap-[9px] border-b-8 border-sage pb-1">
            {placed.map((i, row) => (
              <motion.span key={i} layout initial={{ y: -200, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }} className="brick w-56 text-center" style={{ ...colour(i), x: (row % 2 ? 1 : -1) * 18 }}>
                {config.bricks[i].name}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
      <p className="card hand mt-8 min-h-20" aria-live="polite">
        {latest !== null ? `${config.bricks[latest].name}: ${config.bricks[latest].message}` : done ? 'Tap any brick to read it again.' : 'Each brick has something to say.'}
      </p>
      {done && (
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="mt-16 text-center">
          <div role="img" aria-label="A heart built from small bricks" className="mx-auto grid w-max grid-cols-7 gap-x-1 gap-y-2.5">
            {HEART.join('').split('').map((cell, i) => (
              <motion.span key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.025 }} className={`h-8 w-8 sm:h-10 sm:w-10 ${cell === '#' ? 'brick !min-h-0 !p-0 before:!hidden' : ''}`} style={cell === '#' ? colour(0) : undefined} />
            ))}
          </div>
          <h3 className="title mt-8 text-burgundy">Two months built. A lot more to go.</h3>
          <p className="hand mt-3">Warning: The architect is emotionally attached to this project.</p>
        </motion.div>
      )}
    </Section>
  )
}
