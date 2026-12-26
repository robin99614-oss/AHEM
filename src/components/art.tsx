// Original SVG drawings. Colours come from tokens.css.
const c = (name: string) => `var(--color-${name})`

export function TulipArt({ className = '', colour = 'rose', bloom = false }: { className?: string; colour?: string; bloom?: boolean }) {
  return (
    <svg viewBox="0 0 40 72" className={className} aria-hidden="true" overflow="visible">
      <path d="M20 30V72" stroke={c('sage')} strokeWidth="4" fill="none" />
      <path d="M20 62C6 60 2 46 4 38c10 3 16 13 16 24zM20 66c13-2 17-14 16-22-9 3-16 11-16 22z" fill={c('sage')} />
      <g fill={c(colour)}>
        <path style={{ transformOrigin: '20px 32px', transform: bloom ? 'rotate(-26deg)' : 'none', transition: 'transform 1.2s' }} d="M20 34C9 32 4 20 7 5c8 5 13 15 13 29z" />
        <path style={{ transformOrigin: '20px 32px', transform: bloom ? 'rotate(26deg)' : 'none', transition: 'transform 1.2s' }} d="M20 34c11-2 16-14 13-29-8 5-13 15-13 29z" />
        <path d="M20 34c-8-4-10-18 0-32 10 14 8 28 0 32z" style={{ filter: 'brightness(1.12)' }} />
      </g>
    </svg>
  )
}

export function ElephantArt({ tulip = false, className = '' }: { tulip?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 130 92" className={className} aria-hidden="true" overflow="visible">
      <g className="legs" fill={c('elephant-dark')}>
        <rect x="26" y="62" width="13" height="28" rx="6" />
        <rect x="62" y="62" width="13" height="28" rx="6" />
      </g>
      <g className="body">
        <path d="M18 46c-9 2-12 9-11 16" stroke={c('elephant-dark')} strokeWidth="3" fill="none" />
        <ellipse cx="49" cy="50" rx="35" ry="29" fill={c('elephant')} />
        <circle cx="84" cy="39" r="24" fill={c('elephant')} />
        <ellipse cx="68" cy="38" rx="15" ry="20" fill={c('elephant-dark')} />
        <ellipse cx="68" cy="39" rx="9" ry="14" fill={c('blush')} />
        <circle cx="93" cy="33" r="3.2" fill={c('ink')} />
        <circle cx="94" cy="32" r="1" fill={c('paper')} />
        <circle cx="94" cy="45" r="4" fill={c('blush')} />
        <g className="trunk">
          <path d="M101 42c14 6 7 28 20 28 6 0 8-5 6-9" stroke={c('elephant')} strokeWidth="11" strokeLinecap="round" fill="none" />
          {tulip && <path d="M127 62V42m-7-11 3 5 4-8 4 8 3-5c2 10-1 14-7 14s-9-4-7-14z" stroke={c('sage')} strokeWidth="2" fill={c('rose')} />}
        </g>
      </g>
      <g className="legs" fill={c('elephant')}>
        <rect x="40" y="66" width="13" height="25" rx="6" />
        <rect x="74" y="56" width="12" height="35" rx="6" />
      </g>
    </svg>
  )
}

export function CatArt({ asleep = false, className = '' }: { asleep?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 110 90" className={className} aria-hidden="true" overflow="visible">
      <path className="tail" d="M28 62C6 62 6 40 14 30" stroke={c('cat-dark')} strokeWidth="9" strokeLinecap="round" fill="none" />
      <g className="legs" fill={c('cat-dark')}>
        <rect x="34" y="66" width="9" height="22" rx="4" />
        <rect x="68" y="66" width="9" height="22" rx="4" />
      </g>
      <g className="body">
        <ellipse cx="52" cy="62" rx="30" ry="19" fill={c('cat')} />
        <path d="M42 45l5 14m8-16 3 14" stroke={c('cat-dark')} strokeWidth="4" strokeLinecap="round" />
        <path d="M64 33 66 9l16 14M82 23 99 11l-2 25z" fill={c('cat')} />
        <path d="M69 25l1-9 8 8zM87 24l8-6-1 11z" fill={c('blush')} />
        <circle cx="81" cy="42" r="22" fill={c('cat')} />
        {asleep ? (
          <path d="M70 41q4 4 8 0m9 0q4 4 8 0" stroke={c('ink')} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        ) : (
          <g fill={c('ink')}>
            <ellipse cx="74" cy="39" rx="3.4" ry="4.6" />
            <ellipse cx="91" cy="39" rx="3.4" ry="4.6" />
          </g>
        )}
        <path d="M80 48h6l-3 4z" fill={c('burgundy')} />
        <path d="M83 52q-3 5-7 2m7-2q3 5 7 2M66 49l-13-2m13 7-12 3m46-8 11-2m-11 7 10 3" stroke={c('ink')} strokeWidth="1.3" fill="none" />
      </g>
      <g fill={c('cat')}>
        <rect x="43" y="68" width="9" height="21" rx="4" />
        <rect x="76" y="62" width="9" height="27" rx="4" />
      </g>
    </svg>
  )
}
