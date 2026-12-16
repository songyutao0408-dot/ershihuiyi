import { scattering } from './scatter.js'
import { air } from './air.js'
import { AgXToneMapping, SRGBColorSpace, Fog, DirectionalLight, HemisphereLight, Color } from 'three'
import { DAYLIGHT } from '../layout.js'
import { firmament, direction } from './sky.js'
import { village } from './village.js'
import { lamps } from './lamps.js'
import { chimneySmoke } from './smoke.js'
import { ambient } from './ambient.js'

export function daylight(scene, root, renderer, sun, base, invalidate) {
  const hemi = new HemisphereLight()
  // Soft skylight from the open side of the yard. No second shadow pass.
  const skylight = new DirectionalLight(0xd8e6ff)
  skylight.position.set(-0.64, 3.9, 2.61)
  scene.add(skylight)
  const drift = air(scene)
  scene.add(hemi)
  renderer.toneMapping = AgXToneMapping
  renderer.toneMappingExposure = 1.18
  renderer.outputColorSpace = SRGBColorSpace
  const { sky, update, advance } = firmament(scene, renderer),
    outside = village(scene, root),
    smoke = chimneySmoke(scene),
    light = lamps(root),
    scatter = scattering(root)
  for (const o of [sky, outside, base]) o.userData.skipAO = true
  const params = new URLSearchParams(location.search)
  let compose
  const slider = document.querySelector('#time'),
    output = document.querySelector('#clock')
  const names = document.querySelector('#times')
  let period
  function setTime(id) {
    const p = (period = DAYLIGHT.find((t) => t.id === id) || DAYLIGHT[2])
    slider.value = String(DAYLIGHT.indexOf(p))
    output.textContent = p.clock
    slider.setAttribute('aria-valuetext', p.label + ' ' + p.clock)
    for (const b of names.children) b.setAttribute('aria-pressed', String(b.dataset.time === p.id))
    sun.position.copy(direction(p.bearing, p.lightAngle)).multiplyScalar(25)
    sun.color.set(p.sun)
    sun.intensity = p.power
    hemi.color.set(p.sky)
    hemi.groundColor.set(p.ground)
    hemi.intensity = p.fill * 0.94
    skylight.intensity = p.id === 'night' ? 0.035 : 0.34 * p.fill
    scatter(p)
    update(p)
    light(p.id === 'night', 0.72 * p.fill)
    renderer.shadowMap.needsUpdate = true
    invalidate()
  }
  for (const p of DAYLIGHT) {
    const button = document.createElement('button')
    button.dataset.time = p.id
    button.textContent = p.label
    button.onclick = () => setTime(p.id)
    names.append(button)
  }
  slider.oninput = () => setTime(DAYLIGHT[+slider.value].id)
  setTime(params.get('time'))
  const fog = new Fog(),
    paper = new Color()
  return {
    setAO(enabled) {
      if (enabled && !compose) compose = ambient(renderer, scene)
      if (!enabled && compose) {
        compose.dispose()
        compose = null
      }
    },
    setTime,
    get period() {
      return period
    },
    render(camera, view, seconds, roof) {
      const world = !!camera.isPerspectiveCamera
      drift(seconds, period.id, world)
      advance(seconds)
      sky.visible = outside.visible = world
      base.visible = !world
      sky.position.copy(camera.position)
      const near = view === 'orbit' ? Math.max(3, camera.position.length() - 6) : 8
      fog.near = near
      fog.far = near + period.range * (view === 'orbit' ? 0.56 : 0.71)
      fog.color.set(period.mist)
      scene.fog = world ? fog : null
      scene.background = world ? null : paper.set(period.id === 'night' ? 0x172338 : 0xf6f0e1)
      smoke.g.visible = roof && (world || view === 'kitchen')
      if (smoke.g.visible) smoke.advance(seconds, period)
      if (compose) compose(camera)
      else renderer.render(scene, camera)
    },
  }
}
