import { Mesh, MeshStandardMaterial, CylinderGeometry, SphereGeometry, Vector3, MathUtils } from 'three'
import { WALK, WELL, PLANTING, TREES } from '../layout.js'
const v = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
const clamp = (t) => MathUtils.clamp(t, 0, 1)
const clock = () => performance.now() / 1000

export function activities(root, camera, canvas, renderer, invalidate, west, fire, cast) {
  const find = (name) => root.getObjectByName(name)
  const handle = find('pump-handle'),
    piston = find('piston'),
    water = find('bucket-water')
  const ripples = water.parent.children.filter((o) => o.name === 'ripple')
  const pivot = find('swing-pivot'),
    seat = find('swing-seat')
  const dates = find('dates'),
    cluster = find('jujube-fruits').geometry
  const tree = TREES.find((t) => t.kind === 'jujube')
  const fruit = find('pomegranate')
    .getObjectByName('canopy')
    .children.filter((o) => o.name === 'pomegranate-fruit' || o.name === 'split-pomegranate')
  const pump = find('spout'),
    outlet = pump.localToWorld(pump.geometry.parameters.path.getPoint(1))
  const stream = new Mesh(
    new CylinderGeometry(0.013, 0.009, 1, 9),
    new MeshStandardMaterial({
      color: 0x9cced4,
      transparent: true,
      opacity: 0.75,
      roughness: 0.09,
      depthWrite: false,
    }),
  )
  stream.visible = false
  water.parent.add(stream)
  const pole = new Mesh(
    new CylinderGeometry(0.012, 0.023, 1, 9),
    new MeshStandardMaterial({ color: 0xc49351 }),
  )
  pole.visible = false
  dates.add(pole)
  const panel = document.querySelector('#actions'),
    pocket = document.querySelector('#pocket'),
    message = document.querySelector('#feedback')
  let start = -Infinity,
    push = -Infinity,
    strike = -Infinity,
    level = 0.5,
    initial = 0.5,
    pomegranates = 0,
    count = 0,
    timeout,
    choices = [],
    key = ''
  let fallen = null
  const show = (text) => {
    message.textContent = text
    clearTimeout(timeout)
    timeout = setTimeout(() => (message.textContent = ''), 2350)
  }
  function tally() {
    pocket.textContent = '兜里　石榴 ' + pomegranates + '　枣 ' + count
  }
  tally()
  function targets() {
    const pos = camera.position,
      list = []
    function add(id, title, p, range, item) {
      const d = p.distanceTo(pos)
      if (d <= range) list.push({ id, title, p, d, item })
    }
    west.targets(pos, add)
    fire.targets(pos, add)
    cast.targets(pos, add)
    for (const x of [0.1, 0.48, 0.88]) add('pump', '压水', handle.localToWorld(v(x)), 2.05)
    for (const o of fruit) if (o.visible) add('fruit', '摘石榴', o.getWorldPosition(v()), WALK.reach, o)
    for (const h of [0, 0.47, 0.92]) add('swing', '推秋千', seat.localToWorld(v(0, h)), 2.08)
    if (
      Math.hypot(pos.x - tree.x, pos.z - tree.z) < 3.05 &&
      pos.x < 5.1 &&
      count < dates.userData.centers.length
    ) {
      list.push({ id: 'date', title: '打枣', p: v(tree.x, 1.5, tree.z), d: 2.5 })
    }
    return list.sort((a, b) => a.d - b.d)
  }
  function execute(target) {
    if (!target) return
    const t = clock()
    if (target.id === 'pet') {
      cast.pet(t)
      invalidate()
      return
    }
    if (target.id === 'bellows') return fire.pull(t)
    if (target.id === 'tv' || target.id === 'lamp') {
      west.toggle(target.id)
      return
    }
    if (target.id === 'pump') {
      if (t - start < 3) return
      start = t
      initial = level
      show('压水中 · 连压四下')
    } else if (target.id === 'swing') {
      push = t
      show('推了一把秋千')
    } else if (target.id === 'fruit') {
      target.item.visible = false
      pomegranates++
      renderer.shadowMap.needsUpdate = true
      show('摘下一个石榴')
    } else {
      if (fallen) return
      const { centers, offsets } = dates.userData
      const source = camera.position.clone().add(camera.getWorldDirection(v()).multiplyScalar(0.48))
      source.y -= 0.36
      let index = -1,
        score = Infinity
      centers.forEach((p, i) => {
        if (!p || (target.index !== undefined && target.index !== i)) return
        const point = dates.localToWorld(p.clone())
        const cost = point.distanceTo(source)
        if (cost < score) {
          index = i
          score = cost
        }
      })
      if (index < 0) return
      const end = dates.localToWorld(centers[index].clone())
      fallen = {
        source,
        end,
        index,
        ball: new Mesh(new SphereGeometry(0.027, 10, 8), new MeshStandardMaterial({ color: 0xad3819 })),
      }
      dates.add(fallen.ball)
      fallen.ball.visible = false
      strike = t
      show('举起竹竿打枣')
    }
    tally()
    invalidate()
  }
  function interact(e, indoor = false, lens = camera) {
    const options = []
    if (lens.isOrthographicCamera) {
      fire.targets(null, (id, title, p) => options.push({ id, title, p }))
    } else {
      options.push(...targets().filter((o) => !indoor || ['tv', 'lamp', 'bellows', 'pet'].includes(o.id)))
    }
    if (!e) return execute(options[0])
    const dateTarget = options.find((o) => o.id === 'date')
    if (dateTarget) {
      dates.userData.centers.forEach((p, index) => {
        if (p) options.push({ ...dateTarget, index, p: dates.localToWorld(p.clone()) })
      })
    }
    const rect = canvas.getBoundingClientRect()
    let nearest,
      dist = WALK.tolerance
    for (const o of options) {
      const q = o.p.clone().project(lens)
      if (q.z < -1 || q.z > 1) continue
      const d = Math.hypot(
        rect.left + ((q.x + 1) * rect.width) / 2 - e.clientX,
        rect.top + ((1 - q.y) * rect.height) / 2 - e.clientY,
      )
      if (d <= dist) {
        nearest = o
        dist = d
      }
    }
    execute(nearest)
    return !!nearest
  }
  function updateActions() {
    const list = targets()
    choices = list.filter((o, i) => list.findIndex((t) => t.id === o.id) === i)
    const next = choices.map((o) => o.title).join(',')
    if (next === key) return
    key = next
    panel.replaceChildren()
    choices.forEach(({ id, title }, i) => {
      const button = document.createElement('button')
      button.textContent = title
      if (i === 0) button.setAttribute('aria-keyshortcuts', 'E')
      button.dataset.action = id
      button.onclick = () => execute(targets().find((o) => o.id === id))
      panel.append(button)
    })
  }
  function animate(walk, reduced) {
    const t = clock(),
      a = t - start,
      b = t - strike
    const amp = (reduced ? 0 : 0.054) + 0.54 * Math.exp(-(t - push) / 4.3)
    pivot.rotation.x = Math.sin(2.74 * t) * amp
    if (start !== -Infinity) {
      const k = Math.sin(Math.PI * 4 * clamp(a / 2.8)) ** 2
      handle.rotation.z = a >= 2.8 ? 0.47 : 0.47 - 0.89 * k
      piston.position.y = 0.763 - 0.092 * k
      level = initial + (0.92 - initial) * clamp((a - 0.7) / 2.25)
      const h = PLANTING.pump.bucketHeight * level
      water.position.y = h
      water.scale.setScalar(1)
      water.scale.x = water.scale.z = (0.106 + 0.04 * level) / 0.126
      const len = outlet.y - WELL.platform.height - h
      stream.visible = a >= 0.7 && a < 2.95
      stream.position.set(0, h + len / 2, 0)
      stream.scale.y = len
      ripples.forEach((o, i) => {
        o.position.y = h + 0.001
        o.scale.setScalar(
          stream.visible ? (0.14 + 0.78 * ((a * 1.7 + i / 3) % 1)) / [0.22, 0.42, 0.71][i] : 1,
        )
      })
      if (a >= 2.95) {
        piston.position.y = 0.763
        start = -Infinity
        handle.rotation.z = 0.47
        show('水桶快满了')
      }
    }
    if (fallen) {
      const { source, end, index, ball } = fallen
      const impact = 0.48
      const tip = end.clone()
      tip.y -= 0.66 * (1 - clamp(b / impact)) + 0.55 * clamp((b - impact) * 2)
      const from = dates.worldToLocal(source.clone()),
        to = dates.worldToLocal(tip)
      pole.visible = b < 0.93
      pole.position.copy(from).lerp(to, 0.5)
      pole.scale.y = from.distanceTo(to)
      pole.quaternion.setFromUnitVectors(v(0, 1, 0), to.sub(from).normalize())
      if (b >= impact) {
        if (!ball.visible) {
          const { offsets, centers } = dates.userData
          cluster.index.array.fill(0, offsets[index], offsets[index + 1] ?? cluster.index.count)
          cluster.index.needsUpdate = true
          centers[index] = null
          ball.visible = true
          renderer.shadowMap.needsUpdate = true
        }
        const p = end.clone()
        p.y = Math.max(0.035, p.y - 4.905 * (b - impact) ** 2)
        ball.position.copy(dates.worldToLocal(p))
        if (b > impact + Math.sqrt(end.y / 4.905) + 0.17) {
          dates.remove(ball)
          ball.material.dispose()
          ball.geometry.dispose()
          fallen = null
          count++
          tally()
          show('捡到一颗枣')
        }
      }
    }
    if (walk) updateActions()
    return !!fallen || start !== -Infinity || t - push < 18 || (!reduced && walk)
  }
  return { animate, interact }
}
