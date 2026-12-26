import { useCallback, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Heart, PawPrint, Pause, Volume2, VolumeX } from 'lucide-react'
import { config } from './config'
import { makeBag } from './lib/bag'
import { say, useStored } from './lib/store'
import { play, setSound } from './lib/sound'
import { LoveLetter, type LetterStage } from './components/Letter'
import { Pets } from './components/Pets'
import { Toast } from './components/ui'
import { Case } from './sections/Case'
import { Dates, Quiz, Reasons } from './sections/Extras'
import { Final } from './sections/Final'
import { Formals } from './sections/Formals'
import { Gallery } from './sections/Gallery'
import { Lego } from './sections/Lego'
import { Opening } from './sections/Opening'
import { Likes, Timeline } from './sections/Story'

const SECTIONS = ['case', 'bricks', 'formals', 'gallery', 'story', 'likes', 'dates', 'quiz', 'reasons', 'forever']
const NAV = [
  ['case', 'Case'], ['bricks', 'Bricks'], ['formals', 'Formals'], ['gallery', 'Gallery'], ['story', 'Story'],
  ['likes', 'You'], ['dates', 'Dates'], ['quiz', 'Quiz'], ['reasons', 'Me'], ['forever', 'Forever'],
]

const counter = () => {
  const start = Date.parse(`${config.startDate}T00:00`) // local midnight, not UTC
  return Number.isNaN(start) ? 'Two months in' : `Day ${Math.floor((Date.now() - start) / 86_400_000) + 1}`
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [letter, setLetter] = useState<LetterStage | null>(null)
  const [sound, setSoundOn] = useState(false)
  const [petsOn, setPetsOn] = useStored('pets', true)
  const [seen, setSeen] = useStored<string[]>('seen', [])
  const [unlocked, setUnlocked] = useStored('letter', false)
  const [companions, setCompanions] = useState(false)
  const [compliment] = useState(() => makeBag(config.compliments.length))
  const [hearts, setHearts] = useState(0)
  const reduced = useReducedMotion()
  const moving = petsOn && !reduced
  const progress = seen.filter((s) => SECTIONS.includes(s)).length / SECTIONS.length

  useEffect(() => {
    if (!entered) return
    // a section counts as explored once it reaches the middle of the screen
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setSeen((s) => (s.includes(e.target.id) ? s : [...s, e.target.id]))), { rootMargin: '-45% 0px -45% 0px' })
    document.querySelectorAll('[data-section]').forEach((el) => io.observe(el))
    // the roaming pets step aside once the two sitting ones are on screen
    const end = new IntersectionObserver(([e]) => setCompanions(e.isIntersecting))
    end.observe(document.getElementById('companions')!)
    return () => (io.disconnect(), end.disconnect())
  }, [entered]) // eslint-disable-line

  const golden = useCallback(() => {
    setUnlocked(true)
    setLetter('bloom')
  }, [setUnlocked])

  if (!entered) return <Opening onEnter={() => (window.scrollTo(0, 0), setEntered(true))} />

  return (
    <>
      <a href="#case" className="btn absolute -top-24 left-4 z-[600] focus-visible:top-2">
        Skip to the story
      </a>
      <header className="sticky top-0 z-[300] border-b border-rule bg-paper">
        <div className="container flex items-center justify-between gap-2 py-1">
          <button type="button" className="icon-btn shrink-0 px-2 font-display font-bold text-burgundy" onClick={() => say('And I’m still choosing you.')}>
            <Heart size={18} fill="currentColor" /> <span className="num">{counter()}</span>
          </button>
          <div className="flex shrink-0 text-burgundy">
            {unlocked && (
              <button type="button" className="icon-btn px-2" onClick={() => setLetter('letter')}>
                Letter
              </button>
            )}
            <button type="button" className="icon-btn" aria-pressed={!petsOn} aria-label={petsOn ? 'Pause the pets' : 'Let the pets move'} onClick={() => setPetsOn(!petsOn)}>
              {petsOn ? <Pause size={20} /> : <PawPrint size={20} />}
            </button>
            <button type="button" className="icon-btn" aria-pressed={sound} aria-label={sound ? 'Turn sound off' : 'Turn sound on'} onClick={() => (setSound(!sound), setSoundOn(!sound), play('sparkle'))}>
              {sound ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
          </div>
        </div>
        <nav aria-label="Sections" className="container overflow-x-auto [scrollbar-width:none]">
          <ul className="m-0 flex w-max list-none gap-1 p-0 md:mx-auto">
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="icon-btn px-3 no-underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div role="progressbar" aria-label="How much you have explored" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} className="h-1 bg-blush">
          <div className="h-full origin-left bg-burgundy transition-transform duration-500" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
        <Case />
        <Lego moving={moving} />
        <Formals />
        <Gallery />
        <Timeline />
        <Likes onGolden={golden} />
        <Dates />
        <Quiz />
        <Reasons />
        <Final onLetter={() => (setUnlocked(true), setLetter('letter'))} />
      </motion.main>

      {!letter && !companions && <Pets moving={moving} />}
      <div className="fixed right-3 bottom-3 z-[330]">
        {hearts > 0 &&
          Array.from({ length: 7 }, (_, i) => (
            <Heart key={`${hearts}-${i}`} aria-hidden="true" fill="currentColor" size={18} className="rise pointer-events-none absolute right-1/2 bottom-full text-rose" style={{ animationDelay: `${i * 0.08}s`, ['--dx' as string]: `${(i - 5) * 18}px` }} />
          ))}
        <button type="button" className="btn !px-4 shadow-lg" onClick={() => (play('sparkle'), setHearts((n) => n + 1), say(config.compliments[compliment()]))}>
          <Heart size={18} className="shrink-0" /> <span className="leading-tight max-sm:w-24 max-sm:text-sm">Emergency Compliment</span>
        </button>
      </div>
      <Toast />
      {letter && <LoveLetter start={letter} onClose={() => setLetter(null)} />}
    </>
  )
}
