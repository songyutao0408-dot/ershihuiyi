// One short air rush on each stroke, with a wooden stop at each end.
// Create the context only in response to a gesture, including in offline mode.
let context, noise
export function soundBellows(delay, period) {
  const Audio = globalThis.AudioContext || globalThis.webkitAudioContext
  if (!Audio) return
  try {
    const ctx = (context ??= new Audio())
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    if (!noise) {
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
      const data = noise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    }
    function pulse(node, time, level, length) {
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.0001, time)
      gain.gain.linearRampToValueAtTime(level, time + length * 0.16)
      gain.gain.exponentialRampToValueAtTime(0.0001, time + length)
      node.connect(gain).connect(ctx.destination)
    }
    for (const i of [0, 1]) {
      const t = ctx.currentTime + delay + (i * period) / 2,
        end = t + period / 2 - 0.042
      const wind = ctx.createBufferSource(),
        filter = ctx.createBiquadFilter()
      wind.buffer = noise
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(i ? 490 : 270, t)
      filter.frequency.linearRampToValueAtTime(i ? 860 : 510, end)
      wind.connect(filter)
      pulse(filter, t, i ? 0.84 : 0.44, period * 0.54)
      wind.start(t, 0, period * 0.54)
      const knock = ctx.createOscillator()
      knock.frequency.setValueAtTime(i ? 275 : 206, end)
      knock.frequency.exponentialRampToValueAtTime(93, end + 0.062)
      pulse(knock, end, 0.105, 0.071)
      knock.start(end)
      knock.stop(end + 0.08)
    }
  } catch {
    // A browser without available audio output can still animate the bellows.
  }
}
