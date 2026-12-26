import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shuffle } from 'lucide-react'
import { config } from '../config'
import { makeBag } from '../lib/bag'
import { play } from '../lib/sound'
import { CatArt } from '../components/art'
import { Tulip } from '../components/Tulip'
import { Section } from '../components/ui'

export function Timeline() {
  return (
    <Section id="story" title="Our little timeline">
      <ol className="relative mx-auto max-w-2xl list-none border-l-2 border-dashed border-rose p-0 pl-6 md:pl-10">
        {config.timeline.map((m, i) => (
          <motion.li key={m.title} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className={`card tape relative mb-12 ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>
            {i === 2 && <Tulip id="story" className="-right-3 -bottom-10" tilt={16} />}
            <h3 className="text-[length:var(--text-title)] text-burgundy">{m.title}</h3>
            {m.photo && <img src={m.photo} alt={m.memory || m.title} className="mt-4 rounded-md" loading="lazy" />}
            <p className="hand mt-3">{m.line}</p>
            {m.memory && <p className="mt-3 text-ink-2">{m.memory}</p>}
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}

export function Likes({ onGolden }: { onGolden: () => void }) {
  const [flipped, setFlipped] = useState<number[]>([])
  const [picked, setPicked] = useState<number | null>(null)
  const [draw] = useState(() => makeBag(config.likes.length))
  const shuffle = () => {
    const i = draw()
    play('paper')
    setPicked(i)
    setFlipped([i])
  }

  return (
    <Section id="likes" title="Things I like about you" sub="Tap a card to turn it over." className="torn bg-paper-3">
      <Tulip id="likes" className="top-10 right-3 md:right-12" tilt={-14} onPick={onGolden} />
      <ul className="grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {config.likes.map((like, i) => (
          <li key={like.front} className="relative">
            {i === 1 && <CatArt asleep className="pointer-events-none absolute -top-11 right-4 z-10 w-20" />}
            <button type="button" aria-pressed={flipped.includes(i)} className={`flip block h-full min-h-52 w-full cursor-pointer rounded-[var(--radius-card)] border-0 bg-transparent p-0 text-center ${picked === i ? 'ring-4 ring-sun' : ''}`} onClick={() => (play('paper'), setFlipped((f) => (f.includes(i) ? f.filter((n) => n !== i) : [...f, i])))}>
              <span>
                <span className="bg-paper" aria-hidden={flipped.includes(i)}>
                  <span className="font-display text-[length:var(--text-title)] font-bold text-burgundy">{like.front}</span>
                </span>
                <span className="bg-burgundy text-paper" aria-hidden={!flipped.includes(i)}>
                  <span className="hand">{like.back}</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center">
        <button type="button" className="btn" onClick={shuffle}>
          <Shuffle size={20} /> Give me another reason.
        </button>
      </p>
    </Section>
  )
}
