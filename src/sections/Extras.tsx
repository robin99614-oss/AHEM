import { useState } from 'react'
import { motion } from 'framer-motion'
import { Dices, Heart } from 'lucide-react'
import { config } from '../config'
import { makeBag } from '../lib/bag'
import { useStored } from '../lib/store'
import { play } from '../lib/sound'
import { Tulip } from '../components/Tulip'
import { Section, withElise } from '../components/ui'

export function Dates() {
  const [saved, setSaved] = useStored<string[]>('dates', [])
  const [pick, setPick] = useState('')
  const [draw] = useState(() => makeBag(config.dates.length))

  return (
    <Section id="dates" title="What should we do next?" sub="Tap a heart to keep the ones you like." className="bg-sage-light">
      <Tulip id="dates" className="top-12 right-3 md:right-16" tilt={8} />
      <button type="button" className="btn" onClick={() => (play('sparkle'), setPick(config.dates[draw()]))}>
        <Dices size={20} /> Surprise me
      </button>
      <p className="hand mt-4 min-h-10 text-burgundy" aria-live="polite">
        {pick && `Our next plan: ${pick}`}
      </p>
      <ul className="mt-6 grid list-none gap-4 p-0 md:grid-cols-3">
        {config.dates.map((idea) => {
          const on = saved.includes(idea)
          return (
            <li key={idea} className={`card flex items-center justify-between gap-3 !py-3 !pr-2 ${pick === idea ? 'ring-4 ring-sun' : ''}`}>
              <span>{idea}</span>
              <button type="button" className="icon-btn shrink-0 text-burgundy" aria-pressed={on} aria-label={`Save: ${idea}`} onClick={() => (play('snap'), setSaved(on ? saved.filter((s) => s !== idea) : [...saved, idea]))}>
                <Heart fill={on ? 'currentColor' : 'none'} />
              </button>
            </li>
          )
        })}
      </ul>
      {saved.length > 0 && <p className="hand mt-6">Saved for us: {saved.length}. I’m holding you to it.</p>}
    </Section>
  )
}

export function Quiz() {
  const [at, setAt] = useState(0)
  const [reply, setReply] = useState('')
  const q = config.quiz[at]

  return (
    <Section id="quiz" title="How well do you know us?" sub="No scoring. Only judgement.">
      <div className="card mx-auto max-w-2xl text-center" aria-live="polite">
        {q ? (
          <motion.div key={at} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}>
            <p className="num mx-auto text-muted">
              Question {at + 1} of {config.quiz.length}
            </p>
            <h3 className="mt-3 text-[length:var(--text-title)] text-burgundy">{q.q}</h3>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {q.options.map(([label, response]) => (
                <button key={label} type="button" className="btn btn-quiet" aria-pressed={reply === response} onClick={() => (play('snap'), setReply(response))}>
                  {label}
                </button>
              ))}
            </div>
            {reply && (
              <>
                <p className="hand mx-auto mt-6">{withElise(reply)}</p>
                <button type="button" className="btn mt-6" onClick={() => (setAt(at + 1), setReply(''))}>
                  {at + 1 === config.quiz.length ? 'See the result' : 'Next question'}
                </button>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <h3 className="title text-burgundy">100% certified as my favourite person to annoy.</h3>
            <button type="button" className="btn btn-quiet mt-6" onClick={() => setAt(0)}>
              Take it again
            </button>
          </motion.div>
        )}
      </div>
    </Section>
  )
}

export function Reasons() {
  const [count, setCount] = useState(0)
  const all = count === config.reasons.length

  return (
    <Section id="reasons" title="Why you should keep me." className="torn bg-burgundy text-paper">
      <ol className="list-decimal pl-6" aria-live="polite">
        {config.reasons.slice(0, count).map((r) => (
          <motion.li key={r} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="hand mb-3">
            {r}
          </motion.li>
        ))}
      </ol>
      {all ? (
        <p className="lead mt-8 font-semibold text-sun">Terms and conditions apply. Lifetime subscription preferred.</p>
      ) : (
        <button type="button" className="btn mt-4 !border-sun !bg-sun !text-ink" onClick={() => (play('snap'), setCount(count + 1))}>
          {count ? 'Another reason' : 'Tell me one'}
        </button>
      )}
    </Section>
  )
}
