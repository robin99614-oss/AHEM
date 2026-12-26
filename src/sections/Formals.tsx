import { useState } from 'react'
import { motion } from 'framer-motion'
import { Gavel } from 'lucide-react'
import { config } from '../config'
import { play } from '../lib/sound'
import { Tulip } from '../components/Tulip'
import { Section } from '../components/ui'

export function Formals() {
  const [scores, setScores] = useState(() => config.ratings.map(() => 5))
  const [ruled, setRuled] = useState(false)
  const [appealed, setAppealed] = useState(false)
  const fade = (delay: number) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.6 } })

  return (
    <Section id="formals" title="The Formals Incident." sub="A highly scientific and completely unbiased review." className="torn bg-paper-2">
      <div className="grid gap-12 md:grid-cols-2">
        <form className="card relative" onSubmit={(e) => (e.preventDefault(), play('paper'), setRuled(true), setAppealed(false))}>
          <Tulip id="formals" className="-top-14 left-6" tilt={-12} />
          {config.ratings.map((name, i) => (
            <label key={name} className="mb-4 block font-semibold">
              <span className="flex justify-between gap-4">
                {name} <span className="num text-burgundy">{scores[i]}/10</span>
              </span>
              <input type="range" min="0" max="10" className="range" value={scores[i]} onChange={(e) => setScores(scores.map((s, n) => (n === i ? +e.target.value : s)))} />
            </label>
          ))}
          <button type="submit" className="btn">
            Submit ratings
          </button>
        </form>
        <div aria-live="polite" className="self-center">
          {!ruled && <p className="hand -rotate-2 text-muted">The judge is waiting. Rate the outfits.</p>}
          {ruled && (
            <>
              <motion.h3 {...fade(0)} className="title text-burgundy">
                Official verdict: Mehh.
              </motion.h3>
              <motion.p {...fade(2)} className="hand mt-6">
                Not because you didn’t look good. You did. But honestly, nothing looks better on you than your smile, your natural self and the way you are when you’re not trying to impress anyone.
              </motion.p>
              <motion.p {...fade(3)} className="mt-4 text-ink-2">
                Also, your formal outfits had an unfair advantage and I refuse to admit it.
              </motion.p>
              <motion.div {...fade(3.4)}>
                <button type="button" className="btn btn-quiet mt-6" onClick={() => (play('snap'), setAppealed(true))}>
                  <Gavel size={20} /> Appeal the verdict
                </button>
              </motion.div>
              {appealed && <p className="hand mt-4 text-burgundy">Appeal rejected. The judge is your boyfriend and is extremely biased.</p>}
            </>
          )}
        </div>
      </div>
    </Section>
  )
}
