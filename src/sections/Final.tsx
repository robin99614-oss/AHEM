import { useState } from 'react'
import { Heart, Mail, RotateCcw } from 'lucide-react'
import { config } from '../config'
import { restart } from '../lib/store'
import { play } from '../lib/sound'
import { CatArt, ElephantArt, TulipArt } from '../components/art'
import { Confetti } from '../components/Confetti'
import { Tulip, useTulips } from '../components/Tulip'
import { Modal } from '../components/ui'
import { useHeadingSecret } from './Opening'

export function Final({ onLetter }: { onLetter: () => void }) {
  const [kept, setKept] = useState(false)
  const secret = useHeadingSecret()
  const { found, all } = useTulips()

  return (
    <section id="forever" data-section className="relative bg-blush pt-24 pb-36 text-center md:pt-32">
      <Tulip id="final" className="bottom-24 left-2 md:left-16" tilt={-10} colour="burgundy" />
      <div className="container">
        <h2 className="title mx-auto max-w-4xl cursor-default text-burgundy" onClick={secret}>
          To two months. And to whatever beautiful thing we build next.
        </h2>
        <p className="lead mx-auto mt-6">{config.herName}, thank you for being my favourite person to talk to, laugh with, tease and love.</p>
        <div id="companions" aria-hidden="true" className="mt-10 flex items-end justify-center gap-3">
          <ElephantArt className="w-32" />
          <TulipArt className="sway h-24 w-14" />
          <CatArt className="w-24" />
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn" onClick={() => (play('confetti'), setKept(true))}>
            <Heart size={20} /> I’m keeping you
          </button>
          <button type="button" className="btn btn-quiet" onClick={onLetter}>
            <Mail size={20} /> Read the letter again
          </button>
          <button type="button" className="btn btn-quiet" onClick={restart}>
            <RotateCcw size={20} /> Restart our little story
          </button>
        </div>
        <p className={`mt-10 mx-auto ${all ? 'card hand max-w-xl' : 'num text-ink-2'}`} role="status">
          {all ? config.allTulips : `Tulips found: ${found.length}`}
        </p>
      </div>
      {kept && (
        <Modal label="Keeping you" onClose={() => setKept(false)}>
          <Confetti />
          <div className="card relative text-center">
            <h2 className="title text-burgundy">Good. I wasn’t planning on going anywhere, {config.herName}.</h2>
            <p className="hand mt-6 -rotate-2">Also, no pictures.</p>
            <form method="dialog" className="mt-8">
              <button className="btn">Back to us</button>
            </form>
          </div>
        </Modal>
      )}
    </section>
  )
}
