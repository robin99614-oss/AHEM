import { motion } from 'framer-motion'
import { config, TULIP_IDS } from '../config'
import { say, useStored } from '../lib/store'
import { play } from '../lib/sound'
import { TulipArt } from './art'

export function useTulips() {
  const [stored, setFound] = useStored<string[]>('tulips', [])
  const found = stored.filter((id) => TULIP_IDS.includes(id))
  const find = (id: string) => {
    play('sparkle')
    let count = 0
    // functional update: two quick taps must not overwrite each other
    setFound((previous) => {
      const next = previous.includes(id) ? previous : [...previous, id]
      count = next.filter((n) => TULIP_IDS.includes(n)).length
      return next
    })
    say(count === TULIP_IDS.length ? config.allTulips : config.tulipMessages[Math.min(count - 1, config.tulipMessages.length - 1)])
  }
  return { found, find, all: found.length === TULIP_IDS.length }
}

type Props = { id: string; className?: string; colour?: string; tilt?: number; onPick?: () => void }

/** A hidden tulip. Peeks up when scrolled into view. `onPick` replaces the usual message (golden tulip). */
export function Tulip({ id, className = '', colour = 'rose', tilt = 0, onPick }: Props) {
  const { found, find } = useTulips()
  return (
    <motion.button
      type="button"
      className={`absolute z-10 cursor-pointer border-0 bg-transparent p-1 ${onPick ? 'hover:drop-shadow-[0_0_10px_var(--color-sun)] focus-visible:drop-shadow-[0_0_10px_var(--color-sun)]' : 'hover:drop-shadow-[0_0_6px_var(--color-sun)]'} ${className}`}
      style={{ rotate: tilt }}
      initial={{ y: 18 }}
      whileInView={{ y: 0 }}
      whileHover={{ scale: 1.12 }}
      aria-label={onPick ? 'A golden-tipped tulip' : found.includes(id) ? 'A tulip you already found' : 'A hidden tulip'}
      onClick={() => {
        find(id)
        onPick?.()
      }}
    >
      <TulipArt className="sway h-16 w-9" colour={onPick ? 'sun' : colour} />
    </motion.button>
  )
}
