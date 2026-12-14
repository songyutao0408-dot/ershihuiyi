// Each cut starts from a tested detail preset so the camera never flies through walls.
export function tour(viewer, switchTo, clearView) {
  const play = document.querySelector('#tour')
  const shots = [
    'orbit',
    'courtyard',
    'tricycle',
    'family',
    'companions',
    'boys',
    'girl',
    'chicks',
    'bicycle',
    'flywheel',
  ]
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let raf = 0,
    start = 0,
    shot = -1
  const { controls, renderer } = viewer
  const offset = viewer.camera.position.clone(),
    up = offset.clone().set(0, 1, 0)
  function stop() {
    if (shot < 0) return
    cancelAnimationFrame(raf)
    shot = -1
    play.textContent = '▶ 看一圈'
    play.setAttribute('aria-pressed', 'false')
    document.body.classList.remove('touring')
    clearView(false)
  }
  function next(now) {
    shot = (shot + 1) % shots.length
    start = now
    switchTo(shots[shot])
    clearView(true)
    offset.copy(viewer.camera.position).sub(controls.target)
    if (!still.matches) renderer.domElement.animate([{ opacity: 0.58 }, { opacity: 1 }], { duration: 640 })
  }
  function step(now) {
    if (now - start >= 8500) next(now)
    if (!still.matches) {
      const t = (now - start) / 8500,
        f = t * t * (3 - 2 * t)
      viewer.camera.position
        .copy(offset)
        .applyAxisAngle(up, f * (shot === 0 ? -0.55 : shot % 2 ? 0.105 : -0.09))
        .multiplyScalar(1 - 0.065 * f)
        .add(controls.target)
      controls.update()
    }
    raf = requestAnimationFrame(step)
  }
  play.onclick = () => {
    if (shot >= 0) return stop()
    document.body.classList.add('touring')
    play.textContent = 'Ⅱ 停止'
    play.setAttribute('aria-pressed', 'true')
    next(performance.now())
    raf = requestAnimationFrame(step)
  }
  for (const event of ['pointerdown', 'wheel'])
    renderer.domElement.addEventListener(event, stop, { passive: true })
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') stop()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
  })
}
