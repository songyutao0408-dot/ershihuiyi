// A quiet four-part call. A pitch bend and a little vibrato carry the last note.
export function roosterVoice() {
  const Audio = globalThis.AudioContext || globalThis.webkitAudioContext
  let ctx,
    previous = 0
  function unlock() {
    if (!Audio || ctx) return
    try {
      ctx = new Audio()
      ctx.resume().catch(() => {})
    } catch {
      /* No audio output. */
    }
  }
  document.addEventListener('pointerdown', unlock, { once: true })
  document.addEventListener('keydown', unlock, { once: true })
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return
    if (document.hidden) ctx.suspend().catch(() => {})
    else ctx.resume().catch(() => {})
  })
  return (strength, volume) => {
    const start = previous < 0.44 && strength >= 0.44
    previous = strength
    if (!start || !volume || ctx?.state !== 'running') return
    const time = ctx.currentTime
    const voice = ctx.createOscillator(),
      gain = ctx.createGain()
    voice.setPeriodicWave(
      ctx.createPeriodicWave(new Float32Array(7), new Float32Array([0, 0.65, 1, 0.6, 0.36, 0.14, 0.05])),
    )
    const tremolo = ctx.createOscillator(),
      depth = ctx.createGain()
    tremolo.frequency.value = 24
    depth.gain.value = 11
    tremolo.connect(depth).connect(voice.frequency)
    for (const [at, hz, duration] of [
      [0, 415, 0.126],
      [0.13, 560, 0.14],
      [0.28, 490, 0.122],
      [0.41, 627, 0.76],
    ]) {
      const t = time + at
      voice.frequency.setValueAtTime(hz * 0.82, t)
      voice.frequency.exponentialRampToValueAtTime(hz, t + 0.048)
      voice.frequency.exponentialRampToValueAtTime(hz * 0.79, t + duration)
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.07 * volume, t + 0.034)
      gain.gain.linearRampToValueAtTime(0.056 * volume, t + duration * 0.74)
      gain.gain.linearRampToValueAtTime(0, t + duration)
    }
    voice.connect(gain).connect(ctx.destination)
    for (const osc of [voice, tremolo]) {
      osc.start(time)
      osc.stop(time + 1.2)
    }
  }
}
