import { MeshStandardMaterial, PointLight, TextureLoader, SRGBColorSpace, Vector3, MathUtils } from 'three'
import { WEST_ROOM as W } from '../layout.js'
import { craft, black } from './craft.js'
import { bedding } from './bedding.js'
import { desk } from './desk.js'
import { outer } from './outer.js'
import { cupboard } from './cupboard.js'
import { workshop } from './candles.js'
import first from '../../assets/west-room-inner/calendars/cal-1-red-sweater.jpg'
import second from '../../assets/west-room-inner/calendars/cal-2-swimsuit.jpg'
import third from '../../assets/west-room-inner/calendars/cal-3-plaid-shirt.jpg'

function calendars(root, k, invalidate) {
  const loader = new TextureLoader()
  W.posters.forEach(({ z, y, w, h }, i) => {
    const g = k.frame(root, 'calendar', W.partition.x + W.partition.thickness / 2 + 0.014, y, z, Math.PI / 2)
    const map = loader.load([first, second, third][i], invalidate)
    map.colorSpace = SRGBColorSpace
    const paper = new MeshStandardMaterial({ map, color: 0xffefcc })
    k.cloth(g, paper, (u, v) => [
      (u - 0.5) * w,
      (0.5 - v) * h,
      0.003 + 0.028 * v ** 8 + 0.004 * Math.sin(u * 16) * v,
    ])
    k.box(g, 0x857d66, 0, h / 2, 0.007, w + 0.018, 0.019, 0.014)
    k.line(g, black, 0.002, [-0.17, h / 2, 0], [0, h / 2 + 0.096, 0], [0.17, h / 2, 0])
    k.ball(g, black, 0, h / 2 + 0.096, 0, 0.008)
  })
}
function lamp(root, k) {
  const {
    pullSwitch: s,
    bulb: b,
    size: { h },
  } = W
  const x = W.partition.x + W.partition.thickness / 2 + 0.044
  k.drum(root, 0xede6ce, x, s.y, s.z, 0.049, 0.049, 0.059).rotation.z = Math.PI / 2
  const pull = k.frame(root, 'pull-string', x + 0.018, s.y, s.z)
  k.line(pull, 0xfff5dc, 0.004, [0, 0, 0], [0, s.cordEnd - s.y, 0])
  const knob = k.ball(pull, 0xac6232, 0, s.cordEnd - s.y, 0, 0.018, 0.038, 0.018)
  knob.name = 'lamp-knob'
  for (const [a, c] of [
    [
      [x - 0.03, s.y, s.z],
      [x - 0.03, h - 0.016, s.z],
    ],
    [
      [x - 0.03, h - 0.016, s.z],
      [b.x, h - 0.016, s.z],
    ],
    [
      [b.x, h - 0.016, s.z],
      [b.x, h - 0.016, b.z],
    ],
    [
      [b.x, h, b.z],
      [b.x, h - b.drop + 0.087, b.z],
    ],
  ])
    k.line(root, black, 0.005, a, c)
  k.drum(root, black, b.x, h - b.drop + 0.096, b.z, 0.028, 0.024, 0.078)
  const bulb = k.pot(root, 0, b.x, h - b.drop, b.z, [
    [0, -0.055],
    [0.03, -0.041],
    [0.045, -0.019],
    [0.043, 0.014],
    [0.022, 0.047],
    [0.018, 0.064],
  ])
  bulb.material = new MeshStandardMaterial({ color: 0xffefcc })
  bulb.castShadow = false
  const light = new PointLight(0xffb25b, 0, 4.35)
  light.name = 'inner-light'
  light.position.set(b.x, h - b.drop - 0.095, b.z)
  light.shadow.mapSize.set(512, 512)
  light.shadow.camera.near = 0.05
  light.shadow.normalBias = 0.018
  light.shadow.bias = -0.0009
  const spill = new PointLight(0xffaf4a, 0, 2.4)
  spill.position.set(b.x, 1.35, W.size.d + 0.42)
  root.add(light, spill)
  let pane
  root.parent.traverse((o) => {
    if (o.parent?.userData.inner && o.material?.transparent) pane = o
  })
  if (pane) pane.userData.litPane = 'manual'
  return {
    pull,
    knob,
    light,
    set(on) {
      light.intensity = on ? 10 : 0
      bulb.material.emissive.setHex(on ? 0xffad41 : 0).multiplyScalar(6)
      spill.intensity = on ? 1.36 : 0
      pane?.material.emissive.setHex(on ? 0xff972d : 0).multiplyScalar(2.6)
    },
  }
}

let audio
let staticNoise
function click(tuning) {
  if (!window.AudioContext) return
  audio ??= new AudioContext()
  const osc = audio.createOscillator(),
    gain = audio.createGain(),
    t = audio.currentTime
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(1560, t)
  osc.frequency.exponentialRampToValueAtTime(112, t + 0.056)
  gain.gain.setValueAtTime(0.16, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.063)
  osc.connect(gain).connect(audio.destination)
  osc.start(t)
  osc.stop(t + 0.07)
  staticNoise?.stop()
  staticNoise = null
  if (tuning) {
    const buffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++)
      samples[i] = (Math.random() - 0.5) * 0.088 * Math.min(1, (1 - i / samples.length) * 6)
    staticNoise = audio.createBufferSource()
    staticNoise.buffer = buffer
    staticNoise.connect(audio.destination)
    staticNoise.start(t + 0.2)
  }
}
export function westRoom(yard, tools, renderer, invalidate) {
  const root = yard.getObjectByName('interior-anchor-west'),
    k = craft(tools)
  const curtain = bedding(root, k)
  const tv = desk(root, k)
  outer(root, k)
  workshop(root, k)
  const alarm = cupboard(root, k)
  calendars(root, k, invalidate)
  const lampKit = lamp(root, k)
  const params = new URLSearchParams(location.search)
  let lit = params.get('lamp') === 'on',
    playing = params.get('tv') === 'on',
    start = -2,
    pulled = -10,
    last = 0
  tv.draw(playing ? 2 : -1)
  lampKit.set(lit)
  function tick() {
    const now = new Date()
    tv.tick(now)
    alarm(now)
  }
  tick()
  let nearby = false
  setInterval(() => {
    if (nearby && !document.hidden && !renderer.domElement.parentElement.hidden) {
      tick()
      invalidate()
    }
  }, 1000)
  function targets(pos, add) {
    const { x, z } = root.worldToLocal(pos.clone())
    if (z < 0 || z > W.size.d || x < 0 || x > W.size.w) return
    if (x < W.partition.x)
      add('tv', playing ? '关电视' : '开电视', tv.screen.getWorldPosition(new Vector3()), 2.45)
    else {
      const p = lampKit.knob.getWorldPosition(new Vector3())
      add('lamp', lit ? '拉绳关灯' : '拉绳开灯', p, 2.35)
      add('lamp', lit ? '拉绳关灯' : '拉绳开灯', p.clone().setY(p.y + 0.43), 2.35)
    }
  }
  function toggle(id) {
    click(id === 'tv' && !playing)
    const t = performance.now() / 1000
    if (id === 'lamp') {
      pulled = t
      lit = !lit
      lampKit.set(lit)
      renderer.shadowMap.needsUpdate = true
    } else {
      playing = !playing
      start = t
      tv.draw(playing ? 0 : -1)
    }
    invalidate()
  }
  function update(camera, walk, high) {
    const t = performance.now() / 1000,
      dt = Math.min(0.35, t - last)
    last = t
    const pos = root.worldToLocal(camera.position.clone())
    const inside =
      camera.isPerspectiveCamera && pos.z >= 0 && pos.z <= W.size.d && pos.x >= 0 && pos.x <= W.size.w
    if (inside && !nearby) tick()
    nearby = inside
    const dist = Math.hypot(pos.x - W.partition.x, pos.z - W.innerDoor.z)
    const angle = walk ? 1.39 * MathUtils.smoothstep(1.12 - dist, 0, 0.77) : 0
    curtain.rotation.z = MathUtils.damp(curtain.rotation.z, angle, 18, dt)
    lampKit.pull.scale.y = 1 + 0.12 * Math.sin(Math.PI * Math.min(1, (t - pulled) / 0.3))
    if (lampKit.light.castShadow !== (lit && high)) {
      lampKit.light.castShadow = lit && high
      renderer.shadowMap.needsUpdate = true
    }
    const watch = playing && inside && pos.x < W.partition.x + 0.2
    if (watch) tv.draw(t - start)
    return watch || t - pulled < 0.34 || Math.abs(angle - curtain.rotation.z) > 0.004
  }
  return { targets, toggle, update }
}
