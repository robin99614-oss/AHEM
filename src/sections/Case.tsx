import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Pin, Search } from 'lucide-react'
import { config } from '../config'
import { play } from '../lib/sound'
import { Tulip } from '../components/Tulip'
import { Section, withElise } from '../components/ui'

export function Case() {
  const { facts, steps } = config.caseFile
  const [open, setOpen] = useState<number[]>([])
  const [step, setStep] = useState(-1) // -1 idle, steps.length = verdict
  const [stamp, setStamp] = useState(false)
  const running = step >= 0 && step < steps.length

  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => (play('paper'), setStep(step + 1)), 1100)
    return () => clearTimeout(t)
  }, [running, step])

  return (
    <Section id="case" title="A case worth investigating" sub="Case file: The Curious Case of Two Months Together." className="torn bg-burgundy-deep text-paper">
      <button type="button" className="hand absolute top-10 right-4 -rotate-12 cursor-pointer rounded-md border-4 border-double border-sun bg-transparent px-4 py-1 text-sun md:right-16" aria-label="Case file stamp" onClick={() => (setStamp(!stamp), play('sparkle'))}>
        {stamp ? <Heart fill="currentColor" size={22} /> : 'Still open'}
      </button>
      <div className="relative grid gap-8 md:grid-cols-4">
        {/* the red thread */}
        <svg aria-hidden="true" className="absolute top-0 left-0 hidden h-16 w-full md:block" viewBox="0 0 100 10" preserveAspectRatio="none">
          <path d="M12 1Q25 9 37 2T63 3T88 1" fill="none" stroke="var(--color-brick-1)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        {facts.map((fact, i) => (
          <div key={fact.label} className="relative">
            {i === 1 && <Tulip id="case" className="-top-12 right-3 !z-0" tilt={14} />}
            <button type="button" aria-expanded={open.includes(i)} className={`card relative z-10 h-full w-full cursor-pointer border-0 text-left ${i % 2 ? 'md:rotate-2' : 'md:-rotate-2'}`} onClick={() => (play('paper'), setOpen((o) => (o.includes(i) ? o.filter((n) => n !== i) : [...o, i])))}>
              <Pin aria-hidden="true" className="absolute -top-3 left-1/2 -translate-x-1/2 text-rose" fill="currentColor" />
              <span className="block text-muted">{fact.label}</span>
              <span className="mt-2 block font-display text-[length:var(--text-title)] font-bold text-burgundy">{fact.value}</span>
              {open.includes(i) ? (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="hand mt-4 block border-t border-dashed border-rose pt-3">
                  {fact.reveal}
                </motion.span>
              ) : (
                <span className="hand mt-4 block text-muted">tap for the evidence</span>
              )}
            </button>
          </div>
        ))}
      </div>
      <p className="lead mt-8">
        Person of interest on file: {withElise(config.favouriteCharacter)}
      </p>
      <div className="mt-8 text-center">
        <button type="button" className="btn !border-sun !bg-sun !text-ink" disabled={running} onClick={() => setStep(0)}>
          <Search size={20} /> Run relationship investigation
        </button>
        <div aria-live="polite" className="mt-8 min-h-24">
          {running && (
            <motion.p key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="lead mx-auto">
              {steps[step]}
            </motion.p>
          )}
          {step === steps.length && (
            <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card mx-auto max-w-2xl">
              <h3 className="text-[length:var(--text-title)] text-burgundy">Guilty of stealing my attention, my peace of mind and a surprisingly large part of my heart.</h3>
              <p className="hand mt-4">No actual arrest required. Just stay with me.</p>
            </motion.div>
          )}
        </div>
      </div>
    </Section>
  )
}
