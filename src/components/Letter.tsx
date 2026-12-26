import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Music, VolumeX, X } from 'lucide-react'
import { config } from '../config'
import { play, setMusic } from '../lib/sound'
import { CatArt, ElephantArt, TulipArt } from './art'
import { Tulip } from './Tulip'
import { Modal, withElise } from './ui'

export type LetterStage = 'bloom' | 'envelope' | 'letter'

export function LoveLetter({ start, onClose }: { start: LetterStage; onClose: () => void }) {
  const [stage, setStage] = useState(start)
  const [music, setMusicOn] = useState(false)
  const [bloomed, setBloomed] = useState(false)
  const { letter } = config

  useEffect(() => {
    if (stage !== 'bloom') return
    const open = window.setTimeout(() => setBloomed(true), 100)
    const next = window.setTimeout(() => setStage('envelope'), 2200)
    return () => (clearTimeout(open), clearTimeout(next))
  }, [stage])
  useEffect(() => () => setMusic(false), [])

  return (
    <Modal label="A love letter" onClose={onClose}>
      <div className="relative">
        <div className="mb-2 flex justify-end gap-2 text-paper">
          <button type="button" className="icon-btn px-3" aria-pressed={music} onClick={() => (setMusic(!music), setMusicOn(!music))}>
            {music ? <Music size={20} /> : <VolumeX size={20} />} {music ? 'Music on' : 'Play music'}
          </button>
          <form method="dialog">
            <button className="icon-btn" aria-label="Close the letter">
              <X />
            </button>
          </form>
        </div>

        {stage === 'bloom' && (
          <motion.div initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.4 }} className="flex h-[60dvh] items-center justify-center drop-shadow-[0_0_30px_var(--color-sun)]">
            <TulipArt className="h-72 w-44" colour="sun" bloom={bloomed} />
          </motion.div>
        )}

        {stage === 'envelope' && (
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex h-[60dvh] flex-col items-center justify-center">
            <div className="relative w-full max-w-md">
              <Tulip id="envelope" className="-top-14 right-8" tilt={18} />
              <CatArt asleep className="pointer-events-none absolute -top-16 left-6 z-20 w-28" />
              <button type="button" className="relative z-10 block aspect-[3/2] w-full cursor-pointer overflow-hidden rounded-xl border-0 bg-paper-3 p-0 shadow-2xl" onClick={() => (play('envelope'), setStage('letter'))}>
                <span className="absolute inset-x-0 top-0 block h-3/5 bg-blush [clip-path:polygon(0_0,100%_0,50%_100%)]" />
                <span className="absolute top-[52%] left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-burgundy text-paper">
                  <Heart fill="currentColor" />
                </span>
                <span className="hand absolute inset-x-0 bottom-4 text-burgundy">Open me</span>
              </button>
            </div>
          </motion.div>
        )}

        {stage === 'letter' && (
          <>
            <motion.article initial={{ y: 60, opacity: 0, rotate: -1.5 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ duration: 0.9 }} className="card max-h-[68dvh] overflow-y-auto !px-6 sm:!px-12" tabIndex={0}>
              <h2 className="hand !text-4xl text-burgundy">{letter.greeting}</h2>
              {letter.paragraphs.map((p, i) => (
                <motion.p key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="hand mt-4">
                  {withElise(p)}
                </motion.p>
              ))}
              <p className="mt-6 font-display text-3xl font-bold text-burgundy">{letter.closing}</p>
              <p className="hand mt-6">
                {letter.signature.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </motion.article>
            {/* the companions sit quietly while she reads */}
            <div aria-hidden="true" className="mt-2 flex items-end justify-center gap-4">
              <ElephantArt className="w-20" />
              <TulipArt className="h-12 w-7" />
              <CatArt asleep className="w-16" />
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}
