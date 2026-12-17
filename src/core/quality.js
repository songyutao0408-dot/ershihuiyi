// Two scene profiles. The final fallback changes only the drawing buffer.
export function initialQuality(params, device) {
  const choice = params.get('quality')
  if (choice === 'high' || choice === 'low') return choice
  return device.hardwareConcurrency >= 6 &&
    (device.deviceMemory ?? 8) >= 6 &&
    !(device.maxTouchPoints && device.hardwareConcurrency < 10)
    ? 'high'
    : 'low'
}

// Count consecutive animation frames only. Deliberate idle timers, hidden tabs
// and the first renders after a shader change must not count as slow frames.
export function frameMeter() {
  let start, frames, slow, warm
  function reset() {
    start = undefined
    frames = slow = 0
    warm = 3
  }
  reset()
  return {
    reset,
    sample(now) {
      if (warm > 0) {
        warm--
        return
      }
      if (start === undefined) {
        start = now
        return
      }
      frames++
      const elapsed = now - start
      if (elapsed < 1000) return
      slow = frames * 1000 < 28 * elapsed ? slow + 1 : 0
      start = now
      frames = 0
      if (slow === 2) return 'lower'
      return slow ? 'watch' : 'ok'
    },
  }
}

// Each leaf has four triangles. Put every third leaf at the end of the
// index buffer so thinning keeps foliage spread across the entire crown.
export function prepareLeaves(geometry) {
  const index = geometry.index
  const ordered = new index.array.constructor(index.count)
  let kept = 0,
    tail = index.count - Math.ceil(index.count / 36) * 12
  for (let i = 0; i < index.count; i += 12) {
    const skip = i % 36 === 0
    ordered.set(index.array.subarray(i, i + 12), skip ? tail : kept)
    if (skip) tail += 12
    else kept += 12
  }
  index.array.set(ordered)
  index.needsUpdate = true
  return kept
}

function sceneDetail(scene) {
  const leaves = new Map(),
    maps = new Map()
  scene.traverse((o) => {
    if (o.name.startsWith('leaves-') && !leaves.has(o.geometry))
      leaves.set(o.geometry, prepareLeaves(o.geometry))
    for (const m of [o.material].flat()) {
      for (const t of [m?.map, m?.bumpMap, m?.normalMap, m?.roughnessMap]) {
        if (t?.isCanvasTexture && !t.userData.dynamic && t.image.width >= 256) maps.set(t, t.image)
      }
    }
  })
  return (high) => {
    for (const [geo, count] of leaves) geo.setDrawRange(0, high ? geo.index.count : count)
    const scaled = new Map()
    for (const [t, image] of maps) {
      if (!high && !scaled.has(image)) {
        const small = document.createElement('canvas')
        small.width = image.width / 2
        small.height = image.height / 2
        small.getContext('2d').drawImage(image, 0, 0, small.width, small.height)
        scaled.set(image, small)
      }
      t.dispose()
      t.image = high ? image : scaled.get(image)
      t.needsUpdate = true
    }
  }
}

export function qualityControl(scene, renderer, sun, lighting, invalidate, refresh = () => {}) {
  const params = new URLSearchParams(location.search)
  const select = document.querySelector('#quality')
  const detail = sceneDetail(scene)
  const meter = frameMeter()
  let profile,
    reduced,
    auto,
    nextProbe = 0
  function apply(name, extra = false) {
    const high = name === 'high'
    const ratio = Math.min(devicePixelRatio, high ? 2 : 1) * (extra ? 0.75 : 1)
    if (profile !== name) {
      refresh(name)
      detail(high)
      const size = high ? 2048 : 1024
      sun.shadow.map?.dispose()
      sun.shadow.map = null
      sun.shadow.mapSize.set(size, size)
      renderer.shadowMap.needsUpdate = true
    }
    renderer.setPixelRatio(ratio)
    lighting.setAO(high)
    profile = name
    reduced = extra
    select.options[0].textContent = high ? '自动 · 高清' : '自动 · 流畅'
    select.value = auto ? 'auto' : name
    meter.reset()
    nextProbe = 0
    invalidate()
  }
  auto = params.get('autoperf') !== 'off'
  apply(initialQuality(params, navigator))
  select.onchange = () => {
    auto = select.value === 'auto'
    apply(auto ? initialQuality(new URLSearchParams(), navigator) : select.value)
  }
  return {
    get profile() {
      return profile
    },
    reset: meter.reset,
    probe(now, active) {
      if (!auto || reduced) return false
      if (!active && now < nextProbe) {
        meter.reset()
        return false
      }
      const result = meter.sample(now)
      if (result === 'lower') {
        apply('low', profile === 'low')
        return false
      }
      if (result === 'ok' && !active) {
        nextProbe = now + 20000
        meter.reset()
        return false
      }
      return true
    },
  }
}
