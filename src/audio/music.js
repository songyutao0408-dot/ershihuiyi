// The supplied master already has a short fade-in and a three-second fade-out.
export function music(track) {
  const toggle = document.querySelector('#music')
  const enter = document.querySelector('#enter')
  const audio = new Audio()
  audio.loop = true
  const key = 'ershihuiyi.music'
  let enabled = true,
    attempt = 0
  try {
    enabled = localStorage.getItem(key) !== 'off'
  } catch {
    /* Some file: origins disable storage. */
  }
  if (new URLSearchParams(location.search).get('music') === 'off') enabled = false

  async function sync() {
    const current = ++attempt
    enter.hidden = true
    toggle.setAttribute('aria-pressed', String(enabled))
    toggle.title = enabled ? '关闭音乐' : '开启音乐'
    if (!enabled || document.hidden) {
      audio.pause()
      return
    }
    if (!audio.src) audio.src = track
    try {
      await audio.play()
    } catch (error) {
      if (current !== attempt) return
      enter.textContent = error.name === 'NotAllowedError' ? '进入院子 ♪' : '重试音乐 ♪'
      enter.hidden = false
    }
  }
  function choose(on) {
    enabled = on
    try {
      localStorage.setItem(key, on ? 'on' : 'off')
    } catch {
      /* The switch still works for this session. */
    }
    sync()
  }
  toggle.onclick = () => choose(!enabled)
  enter.onclick = () => choose(true)
  document.addEventListener('visibilitychange', sync)
  toggle.disabled = false
  sync()
  return audio
}
