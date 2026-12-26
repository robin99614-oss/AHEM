// Every sound is synthesised with WebAudio: no audio files to host or license.
let ctx: AudioContext | undefined
let enabled = false
let musicTimer = 0
let musicOut: GainNode | undefined

const audio = () => {
  ctx ??= new AudioContext()
  void ctx.resume()
  return ctx
}

function tone(freq: number, at = 0, length = 0.12, volume = 0.08, type: OscillatorType = 'sine', out?: AudioNode) {
  const a = audio()
  const osc = a.createOscillator()
  const gain = a.createGain()
  const t = a.currentTime + at
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(volume, t + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
  osc.connect(gain).connect(out ?? a.destination)
  osc.start(t)
  osc.stop(t + length + 0.02)
}

function rustle(length: number, volume: number, cutoff: number) {
  const a = audio()
  const buffer = a.createBuffer(1, a.sampleRate * length, a.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length)
  const src = a.createBufferSource()
  const filter = a.createBiquadFilter()
  const gain = a.createGain()
  src.buffer = buffer
  filter.type = 'bandpass'
  filter.frequency.value = cutoff
  gain.gain.value = volume
  src.connect(filter).connect(gain).connect(a.destination)
  src.start()
}

const effects = {
  snap: () => (tone(190, 0, 0.07, 0.18, 'square'), tone(520, 0.035, 0.05, 0.08, 'square')),
  paper: () => rustle(0.4, 0.18, 2600),
  envelope: () => (rustle(0.55, 0.16, 1400), tone(392, 0.3, 0.4, 0.04)),
  sparkle: () => [1319, 1568, 2093].forEach((f, i) => tone(f, i * 0.07, 0.25, 0.04)),
  steps: () => [0, 0.16, 0.32].forEach((at) => tone(95, at, 0.09, 0.12, 'triangle')),
  purr: () => Array.from({ length: 18 }, (_, i) => tone(52 + (i % 2) * 6, i * 0.045, 0.06, 0.12, 'sawtooth')),
  confetti: () => (rustle(0.8, 0.14, 4200), [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.45, 0.06, 'triangle'))),
}

export const setSound = (on: boolean) => {
  enabled = on
  if (on) audio()
}
export const play = (name: keyof typeof effects) => {
  if (enabled) effects[name]()
}

/** Soft music-box loop (I, V, vi, IV in C), only ever started by an explicit button. */
export function setMusic(on: boolean) {
  clearInterval(musicTimer)
  musicOut?.disconnect()
  musicOut = undefined
  if (!on) return
  const a = audio()
  musicOut = a.createGain()
  musicOut.connect(a.destination)
  const chords = [[262, 330, 392, 523], [196, 294, 392, 494], [220, 330, 440, 523], [175, 262, 349, 440]]
  let bar = 0
  const playBar = () => {
    const c = chords[bar++ % chords.length]
    ;[c[0], c[1], c[2], c[3], c[2], c[1]].forEach((f, i) => tone(f * 2, i * 0.5, 1.4, 0.035, 'sine', musicOut))
    tone(c[0], 0, 2.8, 0.04, 'triangle', musicOut)
  }
  playBar()
  musicTimer = window.setInterval(playBar, 3000)
}
