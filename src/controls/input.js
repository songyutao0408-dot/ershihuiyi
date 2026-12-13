import { MathUtils } from 'three'
import { VIEWS, WALK } from '../layout.js'
import { terrain } from './collision.js'

export function walking(root, camera, canvas, invalidate, interact) {
  const ground = terrain(root),
    held = new Set(),
    points = new Map(),
    stick = document.querySelector('#stick')
  let active = false,
    yaw,
    pitch,
    last,
    stickID,
    sx = 0,
    sy = 0,
    drag = false
  const pos = camera.position
  const pressed = (...codes) => Number(codes.some((code) => held.has(code)))
  function advance(now = performance.now()) {
    if (!active) return
    const dt = Math.max(0, (now - last) / 1000)
    last = Math.max(now, last)
    const f = pressed('KeyW', 'ArrowUp') - pressed('KeyS', 'ArrowDown') - sy
    const r = pressed('KeyD', 'ArrowRight') - pressed('KeyA', 'ArrowLeft') + sx
    const d =
      (dt * (pressed('ShiftLeft', 'ShiftRight') ? WALK.run : WALK.speed)) / Math.max(1, Math.hypot(f, r))
    if (f || r) {
      const c = Math.cos(yaw),
        s = Math.sin(yaw)
      pos.y = VIEWS.eyeHeight + ground.move(pos, d * (s * f + c * r), d * (-c * f + s * r))
    }
    camera.rotation.set(pitch, -yaw, 0, 'YXZ')
    camera.updateMatrixWorld()
    return !!(f || r)
  }
  function fov(value) {
    camera.fov = MathUtils.clamp(value, WALK.fov, WALK.wide)
    camera.updateProjectionMatrix()
    invalidate()
  }
  const codes = [
    'KeyW',
    'KeyS',
    'KeyD',
    'KeyA',
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ShiftLeft',
    'ShiftRight',
    'KeyE',
  ]
  for (const type of ['keydown', 'keyup'])
    window.addEventListener(type, (e) => {
      if (!active || !codes.includes(e.code) || e.ctrlKey || e.metaKey || e.altKey) return
      if ((e.target.id === 'time' || e.target.id === 'quality') && e.code.startsWith('Arrow')) return
      e.preventDefault()
      if (e.repeat) return
      advance()
      if (type === 'keydown') {
        held.add(e.code)
        if (e.code === 'KeyE') interact()
      } else held.delete(e.code)
      invalidate()
    })
  function stopStick() {
    sx = sy = 0
    stickID = null
    stick.firstElementChild.style.transform = ''
  }
  function reset() {
    held.clear()
    points.clear()
    stopStick()
  }
  window.addEventListener('blur', reset)
  document.addEventListener('visibilitychange', reset)
  function steer(e) {
    if (e.pointerId !== stickID) return
    advance()
    const rect = stick.getBoundingClientRect(),
      dx = e.clientX - rect.left - rect.width / 2,
      dy = e.clientY - rect.top - rect.height / 2
    const len = Math.max(rect.width * 0.32, Math.hypot(dx, dy))
    sx = dx / len
    sy = dy / len
    stick.firstElementChild.style.transform = 'translate(' + sx * 30 + 'px,' + sy * 30 + 'px)'
    invalidate()
  }
  stick.onpointerdown = (e) => {
    stickID = e.pointerId
    stick.setPointerCapture(stickID)
    steer(e)
  }
  stick.onpointermove = steer
  stick.onlostpointercapture = (e) => {
    if (stickID === e.pointerId) {
      advance()
      stopStick()
      invalidate()
    }
  }
  canvas.addEventListener(
    'wheel',
    (e) => {
      if (!active) return
      e.preventDefault()
      fov(camera.fov + e.deltaY * (e.deltaMode ? 2 : 0.06))
    },
    { passive: false },
  )
  function span() {
    const [a, b] = points.values()
    return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!active) return
    canvas.setPointerCapture(e.pointerId)
    drag = points.size > 0
    points.set(e.pointerId, { x: e.clientX, y: e.clientY, travel: 0 })
  })
  canvas.addEventListener('pointermove', (e) => {
    const a = points.get(e.pointerId)
    if (!a) return
    const multi = points.size > 1,
      old = multi ? span() : 0
    const dx = e.clientX - a.x,
      dy = e.clientY - a.y
    a.x = e.clientX
    a.y = e.clientY
    a.travel += Math.hypot(dx, dy)
    if (multi) {
      fov((camera.fov * old) / span())
      return
    }
    if (a.travel > 5) drag = true
    advance()
    yaw += dx * 0.005
    pitch = MathUtils.clamp(pitch - dy * 0.005, -1.42, 1.42)
    invalidate()
  })
  canvas.addEventListener('pointerup', (e) => {
    if (!points.delete(e.pointerId)) return
    if (!drag) interact(e)
  })
  canvas.addEventListener('pointercancel', (e) => points.delete(e.pointerId))
  return {
    advance,
    get angle() {
      return -yaw
    },
    fov,
    mode(on) {
      reset()
      active = on
      document.body.classList.toggle('walking', on)
      if (!on) return
      const { x, z, look } = VIEWS.walkStart
      yaw = Math.atan2(look[0], -look[1])
      pitch = 0
      pos.set(x, VIEWS.eyeHeight, z)
      last = performance.now()
      camera.zoom = 1
      fov(WALK.fov)
      advance()
    },
  }
}
