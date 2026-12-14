import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { DETAIL, MODEL } from '../src/layout.js'
import { tour } from '../src/ui/tour.js'

test('导览依次经过十个透视机位，循环后可触摸退出，减少动态时不移镜', () => {
  const play = { setAttribute() {} }
  const canvas = new EventTarget()
  const position = new Vector3()
  const visited = []
  let frame, quiet
  // This file runs in an isolated Node test process.
  globalThis.window = new EventTarget()
  globalThis.document = Object.assign(new EventTarget(), {
    body: { classList: { add() {}, remove() {} } },
    querySelector: () => play,
  })
  globalThis.matchMedia = () => ({ matches: true })
  globalThis.requestAnimationFrame = (fn) => {
    frame = fn
    return 1
  }
  globalThis.cancelAnimationFrame = () => {
    frame = null
  }
  tour(
    { controls: { target: new Vector3() }, renderer: { domElement: canvas }, camera: { position } },
    (name) => {
      const preset = DETAIL.views[name] || MODEL.cameras[name]
      assert.ok(preset.fov > 0)
      position.fromArray(preset.position)
      visited.push(name)
    },
    (on) => {
      quiet = on
    },
  )
  play.onclick()
  const now = performance.now()
  const initial = position.clone()
  frame(now + 4250)
  assert.ok(initial.equals(position))
  assert.equal(quiet, true)
  for (let i = 1; i <= 10; i++) frame(now + i * 8501)
  assert.equal(visited.length, 11)
  assert.equal(new Set(visited).size, 10)
  assert.equal(visited[0], 'orbit')
  assert.equal(visited[10], 'orbit')
  canvas.dispatchEvent(new Event('pointerdown'))
  assert.equal(frame, null)
  assert.equal(quiet, false)
})
