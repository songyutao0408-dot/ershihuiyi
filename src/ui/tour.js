import { Vector3 } from 'three'
import { fieldSound } from '../audio/fields.js'

// View, period, title, arc (radians), fractional push, vertical drift (m).
export const shots = [
  ['orbit', 'dawn', '村边初醒', -0.31, 0.14, -0.68],
  ['courtyard', 'dawn', '井边晨光', 0.073, 0.072, -0.08],
  ['chicks', 'noon', '雏鸡觅食', -0.094, 0.044, 0.038],
  ['boys', 'noon', '枣树秋千', 0.084, 0.052, 0.068],
  ['petting', 'dusk', '摸摸大黄', -0.074, 0.066, -0.041],
  ['washing', 'dusk', '搓衣板旁', 0.077, 0.055, -0.087],
  ['afterglow', 'dusk', '屋脊晚霞', -0.058, 0.029, 0.21],
  ['homecoming', 'dusk', '回望北屋', 0.034, 0.018, 0.05],
  ['threshold', 'night', '门前灯火', -0.053, 0.087, -0.036],
  ['moonrise', 'night', '枣树望月', 0.039, -0.028, 0.13],
]
const duration = 8500
const up = new Vector3(0, 1, 0)
export function compose(position, offset, target, shot, t) {
  const f = t * t * t * (10 + t * (-15 + 6 * t))
  position
    .copy(offset)
    .applyAxisAngle(up, shot[3] * f)
    .multiplyScalar(1 - shot[4] * f)
    .add(target)
  position.y += shot[5] * f
}
export function tour(viewer, switchTo, clearView) {
  const $ = (id) => document.querySelector('#' + id)
  const play = $('tour'),
    hold = $('hold'),
    field = $('field'),
    reel = $('reel')
  const sound = fieldSound()
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const { controls, renderer } = viewer
  const offset = new Vector3()
  let shot = -1,
    elapsed,
    last,
    paused,
    enabled,
    transition
  function mix() {
    if (!sound.mix(shots[shot][1], enabled)) {
      field.disabled = true
      field.textContent = '无音频'
      enabled = false
    }
    field.setAttribute('aria-pressed', String(enabled))
  }
  function stop() {
    if (shot < 0) return
    viewer.setFilm(null)
    transition?.cancel()
    sound.close()
    shot = -1
    play.textContent = '▶ 看一圈'
    play.setAttribute('aria-pressed', 'false')
    document.body.classList.remove('touring')
    clearView(false)
  }
  function progress() {
    reel.style.setProperty('--progress', (shot + elapsed / duration) / shots.length)
  }
  function cut(index, now, carry = 0) {
    shot = (index + shots.length) % shots.length
    elapsed = carry
    last = now
    const [name, period, title] = shots[shot]
    switchTo(name)
    if (viewer.lighting.period.id !== period) viewer.lighting.setTime(period)
    clearView(true)
    offset.copy(viewer.camera.position).sub(controls.target)
    $('sceneName').textContent = String(shot + 1).padStart(2, '0') + ' · ' + title
    progress()
    mix()
    transition?.cancel()
    if (!still.matches)
      transition = renderer.domElement.animate([{ opacity: 0.72 }, { opacity: 1 }], {
        duration: 460,
        easing: 'ease-out',
      })
  }
  function frame(now) {
    if (paused || shot < 0) return false
    // Don't skip a whole scene on a slow shader compilation.
    elapsed += Math.max(0, Math.min(250, now - last))
    last = now
    if (elapsed >= duration - 1e-6) cut(shot + 1, now, Math.max(0, elapsed - duration))
    if (!still.matches) {
      compose(viewer.camera.position, offset, controls.target, shots[shot], elapsed / duration)
      controls.update()
    }
    progress()
    return true
  }
  function pause(on) {
    paused = on
    last = performance.now()
    hold.textContent = on ? '继续' : '暂停'
    viewer.setFilm(on ? null : frame)
  }
  play.onclick = () => {
    if (shot >= 0) return stop()
    document.body.classList.add('touring')
    play.textContent = '退出'
    play.setAttribute('aria-pressed', 'true')
    enabled = $('music').getAttribute('aria-pressed') === 'true' && !field.disabled
    cut(0, performance.now())
    pause(false)
  }
  hold.onclick = () => pause(!paused)
  field.onclick = () => {
    enabled = !enabled
    mix()
  }
  $('prevShot').onclick = () => cut(shot - 1, performance.now())
  $('nextShot').onclick = () => cut(shot + 1, performance.now())
  for (const event of ['pointerdown', 'wheel'])
    renderer.domElement.addEventListener(event, stop, { passive: true })
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') stop()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
  })
}
