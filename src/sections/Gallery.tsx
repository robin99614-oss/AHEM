import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, EyeOff } from 'lucide-react'
import { config } from '../config'
import { play } from '../lib/sound'
import { CatArt } from '../components/art'
import { Tulip } from '../components/Tulip'
import { Section } from '../components/ui'

const BLURS = ['from-rose via-sun to-blush', 'from-sage via-blush to-rose', 'from-sun via-rose to-sage', 'from-blush via-sage to-sun']
const QUIPS = ['Nice try, though.', 'Did you really think it would be that easy?', 'Your memories will have to work overtime.', 'This is an exclusive, picture-free exhibition.']

export function Gallery() {
  const [tries, setTries] = useState(0)
  const [answer, setAnswer] = useState('')
  const attempt = (reply = '') => {
    play(reply ? 'snap' : 'paper')
    setTries((n) => n + 1)
    setAnswer(reply)
  }

  return (
    <Section id="gallery" title="Our gallery." sub="Because every great love story deserves pictures, right?" className="bg-blush">
      <div className="relative grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
        <Tulip id="gallery" className="-top-12 right-4 !z-0" tilt={10} colour="burgundy" />
        {config.galleryCaptions.map((caption, i) => (
          <motion.button key={caption} type="button" aria-label={`Blurred photograph: ${caption}. Reveal it`} className={`tape relative z-10 cursor-pointer border-0 bg-paper p-2 pb-3 shadow-xl ${i % 2 ? 'rotate-3' : '-rotate-3'}`} whileHover={{ rotate: 0 }} animate={tries ? { x: [0, -8, 8, -4, 0] } : {}} onClick={() => attempt()}>
            <span className={`flex aspect-[4/5] items-center justify-center bg-gradient-to-br ${BLURS[i % BLURS.length]}`}>
              {tries ? <EyeOff size={40} className="text-burgundy" /> : <span className="h-1/2 w-1/2 rounded-full bg-burgundy/40 blur-2xl" />}
            </span>
            <span className="hand mt-2 block">{caption}</span>
          </motion.button>
        ))}
      </div>
      <div className="mt-12 text-center" aria-live="polite">
        <span className="relative inline-block">
          {tries >= 3 && <CatArt asleep className="pointer-events-none absolute -top-12 left-1/2 z-10 w-24 -translate-x-1/2" />}
          <button type="button" className="btn" onClick={() => attempt()}>
            <Camera size={20} /> Reveal photos
          </button>
        </span>
        {tries > 0 && (
          <>
            <motion.h3 initial={{ scale: 2.4, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: -2 }} transition={{ type: 'spring', damping: 11 }} className="title mt-10 text-burgundy">
              NO, you are not getting any pics from me.
            </motion.h3>
            <ul className="hand mt-6 list-none p-0">
              {QUIPS.map((q, i) => (
                <motion.li key={q} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.6 }}>
                  {q}
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-quiet" onClick={() => attempt('Still no.')}>
                Pretty please?
              </button>
              <button type="button" className="btn btn-quiet" onClick={() => attempt('Absolutely not. The management has made its decision.')}>
                One picture?
              </button>
            </div>
            {answer && <p className="mt-4 font-display text-2xl font-bold text-burgundy">{answer}</p>}
            <p className="card hand mx-auto mt-10 max-w-xl rotate-1">Besides, some of my favourite things about you are moments a photograph could never properly capture.</p>
          </>
        )}
      </div>
    </Section>
  )
}
