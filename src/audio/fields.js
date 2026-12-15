// All layers loop independently. Taper both ends to keep the seams quiet.
export function fieldLayer(kind, rate = 22050) {
  const length = { wind: 13, birds: 17, crickets: 11 }[kind]
  const data = new Float32Array(length * rate)
  let seed = 325
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const tau = 2 * Math.PI
  function call(at, duration, hz, bend, level) {
    let phase = 0
    for (let i = 0; i < duration * rate; i++) {
      const f = i / (duration * rate)
      phase += (tau * (hz + bend * Math.sin(f * 3.8 - 1))) / rate
      data[Math.floor(at * rate) + i] += level * Math.sin(phase) * Math.sin(Math.PI * f) ** 2
    }
  }
  if (kind === 'wind') {
    let a = 0,
      b = 0
    for (let i = 0; i < data.length; i++) {
      const t = i / rate
      a += 0.21 * (random() - 0.5 - a)
      b += 0.06 * (a - b)
      data[i] = (a - b) * (0.09 + 0.028 * Math.sin(t * 1.6) + 0.021 * Math.cos(t * 3.3))
    }
  } else if (kind === 'birds') {
    for (const at of [0.55, 3.8, 9.4, 10.65, 15]) {
      const hz = 1700 + random() * 740
      call(at, 0.23, hz, 390, 0.029)
      call(at + 0.28, 0.14, hz + 270, -210, 0.023)
      if (random() > 0.4) call(at + 0.48, 0.18, hz, 180, 0.016)
    }
  } else {
    for (let t = 0.14; t < 10.4; t += 0.5 + random() * 0.58) {
      const hz = 3730 + random() * 140
      for (let i = 0; i < 4; i++) call(t + 0.049 * i, 0.039, hz, 27, 0.012 + 0.005 * Math.sin(t))
    }
  }
  for (let i = 0; i < data.length; i++)
    data[i] *= Math.min(1, i / (rate * 0.12), (data.length - 1 - i) / (rate * 0.12))
  return data
}

export function fieldSound() {
  let ctx, layers
  function close() {
    ctx?.close().catch(() => {})
    ctx = layers = null
  }
  function mix(period, enabled) {
    if (!enabled) {
      close()
      return true
    }
    try {
      if (!ctx) {
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext
        ctx = new Audio()
        ctx.resume().catch(() => {})
        layers = ['wind', 'birds', 'crickets'].map((kind) => {
          const source = ctx.createBufferSource(),
            gain = ctx.createGain()
          const samples = fieldLayer(kind)
          source.buffer = ctx.createBuffer(1, samples.length, 22050)
          source.buffer.copyToChannel(samples, 0)
          source.loop = true
          gain.gain.value = 0
          source.connect(gain).connect(ctx.destination)
          source.start()
          return gain.gain
        })
      }
      const levels = {
        dawn: [0.64, 1, 0],
        noon: [1, 0.43, 0],
        dusk: [0.86, 0.22, 0.56],
        night: [0.45, 0, 1],
      }[period]
      layers.forEach((gain, i) => gain.setTargetAtTime(levels[i], ctx.currentTime, 0.32))
      return true
    } catch {
      close()
      return false
    }
  }
  return { mix, close }
}
