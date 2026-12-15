import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { DETAIL, MODEL } from '../src/layout.js'
import { compose, shots, tour } from '../src/ui/tour.js'
import { fieldLayer } from '../src/audio/fields.js'

test('十镜由早到晚，减少动态时不移镜，暂停、跨镜、循环和触摸退出', () => {
  const ui = {}
  const canvas = new EventTarget()
  const position = new Vector3()
  const visited = []
  let frame, quiet
  globalThis.window = new EventTarget()
  globalThis.document = Object.assign(new EventTarget(), {
    body: { classList: { add() {}, remove() {} } },
    querySelector: (id) =>
      (ui[id] ??= {
        setAttribute() {},
        getAttribute() {
          return 'false'
        },
        style: { setProperty() {} },
      }),
  })
  globalThis.matchMedia = () => ({ matches: true })
  const lighting = {
    period: { id: 'dusk' },
    setTime(id) {
      this.period.id = id
    },
  }
  tour(
    {
      controls: { target: new Vector3() },
      renderer: { domElement: canvas },
      camera: { position },
      lighting,
      setFilm(fn) {
        frame = fn
      },
    },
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
  ui['#tour'].onclick()
  const initial = position.clone()
  const now = performance.now()
  assert.equal(lighting.period.id, 'dawn')
  frame(now + 100000)
  assert.ok(initial.equals(position))
  assert.equal(quiet, true)
  ui['#hold'].onclick()
  assert.equal(frame, null)
  ui['#prevShot'].onclick()
  assert.equal(lighting.period.id, 'night')
  ui['#nextShot'].onclick()
  assert.equal(lighting.period.id, 'dawn')
  ui['#hold'].onclick()
  const start = performance.now()
  for (let i = 1; i <= 340; i++) frame(start + i * 250)
  assert.deepEqual(visited.slice(2), [...shots.map((s) => s[0]), 'orbit'])
  assert.equal(new Set(visited).size, 10)
  canvas.dispatchEvent(new Event('pointerdown'))
  assert.equal(frame, null)
  assert.equal(quiet, false)
})

test('每镜从原取景出发，平稳起落，近景不贴到目标', () => {
  for (const shot of shots) {
    const preset = DETAIL.views[shot[0]]
    const start = new Vector3(...preset.position),
      target = new Vector3(...preset.target)
    const offset = start.clone().sub(target)
    const at = (t) => {
      const p = new Vector3()
      compose(p, offset, target, shot, t)
      return p
    }
    assert.ok(at(0).distanceTo(start) < 1e-9)
    assert.ok(at(0).distanceTo(at(1)) > 0.02)
    assert.ok(at(0.01).distanceTo(start) < 0.001)
    assert.ok(at(0.99).distanceTo(at(1)) < 0.001)
    for (let i = 0; i <= 50; i++) assert.ok(at(i / 50).distanceTo(target) > 0.8)
  }
})
test('风、晨鸟和秋虫循环首尾归零，留足混音余量', () => {
  for (const kind of ['wind', 'birds', 'crickets']) {
    const data = fieldLayer(kind)
    assert.ok(data[0] === 0 && data.at(-1) === 0)
    assert.ok(data.some((v) => Math.abs(v) > 0.004))
    assert.ok(data.every((v) => Math.abs(v) < 0.1))
  }
})
