import { test } from 'node:test'
import assert from 'node:assert/strict'
import { music } from '../src/audio/music.js'

function setup(t, search = '') {
  const enter = {},
    toggle = { setAttribute() {} }
  const doc = new EventTarget()
  doc.querySelector = (id) => (id === '#enter' ? enter : toggle)
  const storage = new Map()
  const globals = {
    document: doc,
    location: { search },
    localStorage: { getItem: (k) => storage.get(k), setItem: (k, v) => storage.set(k, v) },
    Audio: class {
      paused = true
      play() {
        this.paused = false
        return Promise.resolve()
      }
      pause() {
        this.paused = true
      }
    },
  }
  for (const [key, value] of Object.entries(globals)) {
    const old = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { value, configurable: true })
    t.after(() => {
      if (old) Object.defineProperty(globalThis, key, old)
      else delete globalThis[key]
    })
  }
  function hide(hidden) {
    doc.hidden = hidden
    doc.dispatchEvent(new Event('visibilitychange'))
  }
  return { enter, toggle, storage, hide }
}

test('配乐循环，后台暂停，回来尊重静音选择', (t) => {
  const { toggle, hide, storage } = setup(t)
  const a = music('bgm')
  assert.ok(a.loop && !a.paused)
  hide(true)
  assert.ok(a.paused)
  hide(false)
  assert.ok(!a.paused)
  toggle.onclick()
  hide(true)
  hide(false)
  assert.ok(a.paused)
  assert.equal(storage.get('ershihuiyi.music'), 'off')
  assert.ok(music('bgm').paused)
})

test('URL 临时静音不加载音频、不改偏好', (t) => {
  const { storage } = setup(t, '?music=off')
  const a = music('bgm')
  assert.equal(a.src, undefined)
  assert.equal(storage.size, 0)
})

test('自动播放受限时提示点击，后台的旧请求不能覆盖最新选择', async (t) => {
  const { enter, toggle, hide } = setup(t)
  const play = Audio.prototype.play
  Audio.prototype.play = () => Promise.reject(new DOMException('Blocked', 'NotAllowedError'))
  const a = music('bgm')
  await Promise.resolve()
  assert.equal(enter.hidden, false)
  Audio.prototype.play = play
  enter.onclick()
  assert.ok(enter.hidden && !a.paused)
  hide(true)
  a.play = () => Promise.reject(new Error('aborted'))
  hide(false)
  toggle.onclick()
  await Promise.resolve()
  assert.ok(enter.hidden && a.paused)
})
