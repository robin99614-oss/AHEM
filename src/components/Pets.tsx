import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { play } from '../lib/sound'
import { CatArt, ElephantArt, TulipArt } from './art'
import { useTulips } from './Tulip'

const DESKTOP = '(min-width: 48rem)'
const random = (min: number, max: number) => min + Math.random() * Math.max(0, max - min)

/** The two companions. Only the animals themselves take clicks, and they stay on a thin strip at the bottom. */
export function Pets({ moving }: { moving: boolean }) {
  const [desktop, setDesktop] = useState(() => matchMedia(DESKTOP).matches)
  const [pos, setPos] = useState({ ele: 8, eleDir: 1, cat: 90, catDir: 1, time: 0 })
  const [speech, setSpeech] = useState<'ele' | 'cat' | null>(null)
  const [bubbles, setBubbles] = useState(0)
  const [knocked, setKnocked] = useState(false)
  const [walking, setWalking] = useState(false)
  const { find } = useTulips()

  useEffect(() => {
    const q = matchMedia(DESKTOP)
    const change = () => setDesktop(q.matches)
    q.addEventListener('change', change)
    return () => q.removeEventListener('change', change)
  }, [])

  useEffect(() => {
    if (!moving) {
      setPos({ ele: 8, eleDir: 1, cat: desktop ? 130 : 84, catDir: 1, time: 0 })
      setWalking(false)
      return
    }
    let chased: 'cat' | 'ele' = 'cat'
    const step = () => {
      setPos((p) => {
        // phones: shuffle about in the bottom-left corner only
        const max = desktop ? window.innerWidth - 260 : 20
        let ele = random(4, max)
        let cat = desktop ? random(4, max) : random(76, 100)
        if (desktop && Math.random() < 0.4) {
          // a chase: one runs off, the other follows; they swap roles next time
          if (chased === 'cat') ele = cat > max / 2 ? cat - 140 : cat + 140
          else cat = ele > max / 2 ? ele - 120 : ele + 150
          chased = chased === 'cat' ? 'ele' : 'cat'
        }
        const time = desktop ? Math.min(3.5, 0.8 + Math.abs(ele - p.ele) / 260) : 1.2
        return { ele, eleDir: ele >= p.ele ? 1 : -1, cat, catDir: cat >= p.cat ? 1 : -1, time }
      })
      setWalking(true)
      play('steps')
      window.setTimeout(() => setWalking(false), 2200)
    }
    const first = window.setTimeout(step, 1500)
    const loop = window.setInterval(step, 7000)
    return () => (clearTimeout(first), clearInterval(loop))
  }, [moving, desktop])

  const talk = (who: 'ele' | 'cat') => {
    setSpeech(who)
    window.setTimeout(() => setSpeech((s) => (s === who ? null : s)), 3500)
  }
  const travel = { duration: pos.time, ease: 'easeInOut' as const }
  const bubble = (text: string, x: number) => (
    <p role="status" className={`hand pointer-events-none absolute bottom-full w-52 rounded-xl border-2 border-rose bg-paper px-3 py-2 text-ink ${x > window.innerWidth / 2 ? 'right-0' : 'left-0'}`}>
      {text}
    </p>
  )

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[320] h-0">
      <motion.div className="absolute bottom-1 left-0 w-[76px] md:w-[124px]" animate={{ x: pos.ele }} transition={travel}>
        {speech === 'ele' && bubble('I may be small, but I carry big love.', pos.ele)}
        <div className={`pointer-events-auto relative ${walking ? 'walking' : ''}`} style={{ scale: `${pos.eleDir} 1` }}>
          <button type="button" className="block w-full cursor-pointer border-0 bg-transparent p-0" aria-label="The little elephant" onClick={() => talk('ele')}>
            <ElephantArt tulip className="w-full" />
          </button>
          <button type="button" className="absolute top-1/3 -right-1 h-2/3 w-1/4 cursor-pointer rounded-full border-0 bg-transparent" aria-label="The elephant’s trunk: blow bubbles" onClick={() => (setBubbles((n) => n + 1), play('sparkle'))}>
            {bubbles > 0 &&
              Array.from({ length: 6 }, (_, i) => (
                <span key={`${bubbles}-${i}`} className={`rise absolute top-0 rounded-full border-2 ${i % 3 ? 'h-3 w-3 border-elephant-dark' : 'h-4 w-4 border-rose bg-blush'}`} style={{ left: i * 4, animationDelay: `${i * 0.12}s`, ['--dx' as string]: `${(i - 2) * 14}px` }} />
              ))}
          </button>
        </div>
        <button type="button" className="pointer-events-auto absolute -top-6 right-0 cursor-pointer border-0 bg-transparent p-1" aria-label="The tulip the elephant brought you" onClick={() => find('elephant')}>
          <TulipArt className="sway h-9 w-5" colour="burgundy" />
        </button>
      </motion.div>

      <motion.div className="absolute bottom-1 left-0 w-[62px] md:w-[96px]" animate={{ x: pos.cat }} transition={travel}>
        {speech === 'cat' && bubble('I am supervising this relationship.', pos.cat)}
        <button
          type="button"
          className={`pointer-events-auto block w-full cursor-pointer border-0 bg-transparent p-0 ${walking ? 'walking' : ''}`}
          style={{ scale: `${pos.catDir} 1` }}
          aria-label="The little cat"
          onClick={() => {
            talk('cat')
            play('purr')
            setKnocked(true)
            window.setTimeout(() => setKnocked(false), 2600)
          }}
        >
          <CatArt className="w-full" />
        </button>
        {/* the decorative thing the cat knocks over */}
        <motion.span aria-hidden="true" className="absolute bottom-0 left-full block" style={{ originX: 1, originY: 1 }} animate={{ rotate: knocked ? 95 : 0 }}>
          {knocked && <span className="block h-6 w-4 rounded-b-md border-t-4 border-burgundy bg-rose" />}
        </motion.span>
      </motion.div>
    </div>
  )
}
