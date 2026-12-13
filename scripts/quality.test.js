import { test } from 'node:test'
import assert from 'node:assert/strict'
import { BufferGeometry } from 'three'
import { initialQuality, frameMeter, prepareLeaves } from '../src/core/quality.js'

test('按设备选档，明确指定的画质优先', () => {
  const device = { hardwareConcurrency: 8, deviceMemory: 8 }
  const pick = (device, query) => initialQuality(new URLSearchParams(query), device)
  assert.equal(pick(device), 'high')
  assert.equal(pick({ ...device, maxTouchPoints: 5 }), 'low')
  assert.equal(pick({ ...device, deviceMemory: 4 }), 'low')
  assert.equal(pick({}, 'quality=high'), 'high')
  assert.equal(pick(device, 'quality=low'), 'low')
})

test('连续两秒慢帧才降档，28 帧、短暂抖动和后台停留不触发', () => {
  const meter = frameMeter()
  let now = 0
  function warm() {
    for (let i = 0; i < 4; i++) meter.sample((now += 300))
  }
  function second(n) {
    let result
    for (let i = 1; i <= n; i++) result = meter.sample(now + (i * 1000) / n)
    now += 1000
    return result
  }
  warm()
  assert.equal(second(27), 'watch')
  assert.equal(second(28), 'ok')
  assert.equal(second(18), 'watch')
  meter.reset()
  now += 60000
  warm()
  assert.equal(second(12), 'watch')
  assert.equal(second(10), 'lower')
})

test('流畅档均匀抽掉整片叶子，高清档所有三角形可还原', () => {
  for (const n of [6, 7, 8, 9000]) {
    const geo = new BufferGeometry()
    const indices = Array.from({ length: n * 12 }, (_, i) => i)
    geo.setIndex(indices)
    const count = prepareLeaves(geo)
    assert.equal(count, Math.floor((n * 2) / 3) * 12)
    const ordered = [...geo.index.array]
    for (let i = 0; i < count; i += 12) {
      assert.notEqual(ordered[i] % 36, 0)
      assert.equal(ordered[i + 11], ordered[i] + 11)
    }
    assert.deepEqual(
      ordered.sort((a, b) => a - b),
      indices,
    )
  }
})
