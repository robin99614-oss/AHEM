import { useEffect, useId, useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { config } from '../config'
import { useToast } from '../lib/store'

export const Toast = () => {
  const message = useToast()
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[500] flex justify-center px-4">
      {message && (
        <motion.p key={message} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="hand card border-2 border-rose !py-3 text-center text-burgundy">
          {message}
        </motion.p>
      )}
    </div>
  )
}

export function Section({ id, title, sub, className = '', children }: { id: string; title: string; sub?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section id={id} data-section className={`relative py-24 md:py-32 ${className}`}>
      <div className="container">
        <h2 className="title">{title}</h2>
        {sub && <p className="lead mt-4">{sub}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

/** Native <dialog>: focus trapping and Escape come with it. */
export function Modal({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
  }, [])
  return (
    <dialog ref={ref} className="sheet" aria-label={label} onClose={onClose}>
      {children}
      <Toast />
    </dialog>
  )
}

/** Her favourite fictional person, with the competition tooltip. */
export function Elise({ children = config.favouriteCharacter }: { children?: ReactNode }) {
  const tip = useId()
  return (
    <span className="group relative inline-block cursor-help underline decoration-dotted underline-offset-4" tabIndex={0} aria-describedby={tip}>
      {children}
      <span id={tip} role="tooltip" className="hand pointer-events-none absolute bottom-full left-1/2 z-20 w-max -translate-x-1/2 rounded-lg bg-ink px-3 py-1 text-paper opacity-0 transition-opacity group-hover:opacity-100 group-hover:delay-700 group-focus:opacity-100 group-focus:delay-0">
        My fictional competition.
      </span>
    </span>
  )
}

export const withElise = (text: string) => {
  const parts = text.split(config.favouriteCharacter)
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && <Elise />}
    </span>
  ))
}
