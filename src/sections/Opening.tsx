import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { config } from '../config'
import { say } from '../lib/store'
import { play } from '../lib/sound'
import { CatArt, ElephantArt, TulipArt } from '../components/art'
import { Elise, Toast } from '../components/ui'

export function useHeadingSecret() {
  const clicks = useRef(0)
  return () => {
    if (++clicks.current % 4 === 0) say('Okay, yes. I really like you.')
  }
}

export function Opening({ onEnter }: { onEnter: () => void }) {
  const [refused, setRefused] = useState(false)
  const [opening, setOpening] = useState(false)
  const secret = useHeadingSecret()
  const enter = () => {
    play('paper')
    setOpening(true)
    window.setTimeout(onEnter, 1300)
  }

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-clip bg-blush px-4 py-10">
      <Toast />
      {['left-[3%] rotate-12', 'left-[14%] -rotate-6', 'right-[4%] -rotate-12', 'right-[16%] rotate-6'].map((pos, i) => (
        <TulipArt key={pos} className={`sway absolute -bottom-4 h-32 w-20 ${pos} ${i % 2 ? 'hidden sm:block' : ''}`} colour={i % 2 ? 'burgundy' : 'rose'} />
      ))}
      <motion.div
        className="card relative w-full max-w-3xl !p-6 text-center sm:!p-12"
        style={{ transformPerspective: 1200, originY: 0 }}
        animate={opening ? { rotateX: -100, opacity: 0, y: -40 } : { rotateX: 0, opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
      >
        <h1 className="cursor-default text-[length:var(--text-display)] text-burgundy" onClick={secret}>
          Two months with you.
          <br />
          And somehow, you’re still stuck with me.
        </h1>
        <p className="lead mx-auto mt-5">
          {config.herName ? `${config.herName}, ` : ''}60-ish days of questionable decisions, unnecessary teasing, accidental romance and one very excellent choice — me.
        </p>
        <p className="hand mt-4 -rotate-2 text-burgundy">Okay, fine. Us. Definitely us.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button type="button" className="btn" onClick={enter}>
            <BookOpen size={20} /> Enter our little world
          </button>
          <span className="relative">
            {refused && <CatArt className="pointer-events-none absolute -top-9 -right-6 w-16" />}
            <button type="button" className="btn btn-quiet relative" onClick={() => setRefused(true)}>
              I deserve better
            </button>
          </span>
        </div>
        {refused && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6" role="status">
            <p className="mx-auto">
              After careful investigation, we found no better alternatives. Sorry, <Elise>Elise</Elise> is unavailable.
            </p>
            <button type="button" className="btn mt-3" onClick={enter}>
              Fine, I’ll keep you
            </button>
          </motion.div>
        )}
      </motion.div>
      {opening && (
        <motion.div aria-hidden="true" className="fixed bottom-4 left-0 flex items-end gap-4" initial={{ x: '-40vw' }} animate={{ x: '110vw' }} transition={{ duration: 1.3, ease: 'linear' }}>
          <CatArt className="walking w-24" />
          <ElephantArt className="walking w-32" tulip />
        </motion.div>
      )}
    </main>
  )
}
