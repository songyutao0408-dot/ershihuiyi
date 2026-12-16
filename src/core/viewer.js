import { tracking } from '../../stage4/follow.js'
import { upgrade } from '../../homestead/live.js'
import { roosterVoice } from '../audio/rooster.js'
import { characters } from '../characters/index.js'
import { kitchenInterior } from '../interiors/kitchen.js'
import { eastRoom } from '../interiors/east.js'
import { westRoom } from '../interiors/west.js'
import track from '../../assets/audio/bgm.mp3?url'
import { qualityControl } from './quality.js'
import { music } from '../audio/music.js'
import { activities } from '../controls/actions.js'
import { walking } from '../controls/input.js'
import { daylight } from '../lighting/day.js'
import { yardDetails } from '../yard/details.js'
import { breeze } from '../trees/foliage.js'
import {
  Scene,
  OrthographicCamera,
  WebGLRenderer,
  DirectionalLight,
  PerspectiveCamera,
  PCFShadowMap,
  Mesh,
  PlaneGeometry,
  ShadowMaterial,
  Box3,
  Vector3,
  Raycaster,
  MathUtils,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { architecture } from '../buildings/architecture.js'
import {
  DETAIL,
  MODEL,
  PLANTING,
  TREES,
  KITCHEN,
  NORTH_HOUSE,
  SCREEN_WALL,
  GATE,
  TOILET,
  PIGPEN,
  WELL,
} from '../layout.js'
import { mid } from './blocks.js'
import { shadeContacts } from './contact.js'
import { model } from '../yard/model.js'

const center = (r, y) => new Vector3(mid(r.x0, r.x1), y, mid(r.z0, r.z1))
const markers = [
  ...NORTH_HOUSE.rooms.map((room) => [
    room.id,
    room.name,
    center({ ...NORTH_HOUSE.rect, ...room }, NORTH_HOUSE.height),
  ]),
  ['kitchen', '厨房', center(KITCHEN.rect, KITCHEN.height)],
  ['gate', '大门', new Vector3(GATE.x, GATE.height, mid(GATE.z0, GATE.z1))],
  ['screen', '影背墙', center(SCREEN_WALL.rect, SCREEN_WALL.height)],
  ['toilet', '茅厕', center(TOILET.rect, TOILET.height)],
  ['pig', '猪圈', center(PIGPEN.rect, PIGPEN.wallH)],
  ['well', '压水井', new Vector3(WELL.x, PLANTING.pump.lever + WELL.platform.height, WELL.z)],
  ...TREES.map((t) => [t.id, t.name, new Vector3(t.x, t.height, t.z)]),
]

export function createViewer(container, inspect) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  const canvas = renderer.domElement
  canvas.setAttribute('aria-label', '拖动旋转院落，滚轮缩放，点选查看尺寸')
  container.prepend(canvas)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.shadowMap.autoUpdate = false
  const scene = new Scene(),
    root = model()
  shadeContacts(root)
  const tools = architecture(root)
  yardDetails(root, tools)
  const fire = kitchenInterior(root, tools, invalidate)
  const east = eastRoom(root, tools)
  const west = westRoom(root, tools, renderer, invalidate)
  const cast = characters(root, tools)
  const follow = tracking(root)
  const crow = roosterVoice()
  const rooster = root.getObjectByName('rooster').getWorldPosition(new Vector3())
  const lintels = []
  root.traverse((o) => {
    if (o.userData.lintel) lintels.push(o)
  })
  const perspective = new PerspectiveCamera(35, 1, 0.075, 320)
  const ortho = new OrthographicCamera(-1, 1, 1, -1, 0.05, 120)
  let camera = ortho
  const controls = new OrbitControls(camera, canvas)
  controls.maxPolarAngle = Math.PI / 2 - 0.035
  controls.minZoom = 0.65
  controls.maxZoom = 6
  const sun = new DirectionalLight(0xfff7e8, 2.32)
  sun.position.fromArray(MODEL.sun)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, {
    left: -13,
    right: 13,
    top: 14,
    bottom: -12,
    near: 0.1,
    far: 60,
  })
  sun.shadow.bias = -0.00016
  sun.shadow.normalBias = 0.012
  sun.shadow.radius = 2.25
  const base = new Mesh(
    new PlaneGeometry(100, 100),
    new ShadowMaterial({ color: 0x604629, opacity: 0.15 }),
  )
  // Fade the cast shadow into the paper margin on tight close-ups.
  base.material.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying vec2 clipPosition;\n' +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nclipPosition=gl_Position.xy;',
      )
    shader.fragmentShader =
      'varying vec2 clipPosition;\n' +
      shader.fragmentShader.replace(
        '#include <tonemapping_fragment>',
        'gl_FragColor.a *= 1.0-smoothstep(.76,1.0,max(abs(clipPosition.x),abs(clipPosition.y)));',
      )
  }
  base.rotation.x = -Math.PI / 2
  base.receiveShadow = true
  scene.add(root, sun, base)
  const labels = markers.map(([id, title, point]) => {
    const tag = document.createElement('button')
    tag.textContent = title
    tag.className = 'pin'
    tag.onclick = () => inspect(id)
    container.append(tag)
    return { tag, id, point }
  })
  let view,
    frame,
    raf,
    ready = false
  const config = () => DETAIL.views[view] || MODEL.cameras[view]
  const isolated = () => Boolean(config().only)
  const layer = (id) => document.getElementById(id).checked

  function positionLabels(w, h) {
    const taken = []
    for (const { tag, id, point } of labels) {
      tag.hidden = true
      if (!layer('pins') || config().width || view === 'mural' || view === 'walk') continue
      if (
        (view === 'north' && !['west', 'east'].includes(id)) ||
        (view === 'kitchen' && id !== 'kitchen')
      )
        continue
      const v = point.clone()
      if (!layer('canopy') && TREES.some((t) => t.id === id)) v.y = 0
      if (!layer('roof') && ['west', 'east', 'kitchen'].includes(id)) v.y = 0
      v.project(camera)
      const x = ((v.x + 1) * w) / 2,
        y = ((1 - v.y) * h) / 2
      const half = tag.textContent.length * 7 + 11
      if (
        x < half ||
        x > w - half ||
        y < 52 ||
        y > h - 8 ||
        taken.some((t) => Math.abs(y - t.y) < 42 && Math.abs(x - t.x) < half + t.half)
      )
        continue
      taken.push({ x, y, half })
      tag.hidden = false
      tag.style.left = x + 'px'
      tag.style.top = y + 'px'
    }
  }

  const lighting = daylight(scene, root, renderer, sun, base, invalidate)
  const acts = activities(root, perspective, canvas, renderer, invalidate, west, fire, cast)
  const walker = walking(root, perspective, canvas, invalidate, acts.interact)
  const kitchenCenter = center(KITCHEN.rect, 1)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  motion.addEventListener('change', invalidate)
  const refresh = upgrade(root, renderer, invalidate)
  const quality = qualityControl(scene, renderer, sun, lighting, invalidate, refresh)
  let film,
    timer,
    audio,
    lastShadow = 0
  document.addEventListener('visibilitychange', () => {
    quality.reset()
    if (!document.hidden) invalidate()
  })
  function draw() {
    clearTimeout(timer)
    raf = null
    // The model loader invalidates on completion or failure. Avoid compiling both sets of materials.
    if (!view || container.hidden || document.hidden || !canvas.dataset.bundle) return
    const filming = film?.(performance.now())
    const walk = view === 'walk'
    const moving = walk && walker.advance()
    const animation = acts.animate(walk, motion.matches)
    const seconds = performance.now() / 1000
    const petting = cast.update(seconds, motion.matches)
    const hearing = walk || view === 'rooster' || /^7[4-7]-/.test(view)
    crow(
      cast.crow,
      hearing && audio && !audio.paused && lighting.period.id !== 'night'
        ? Math.max(0, 1 - camera.position.distanceTo(rooster) / 7)
        : 0,
    )
    const burning = fire.update(
      performance.now() / 1000,
      motion.matches,
      view === 'hearth' ||
        view === 'firebox' ||
        view === '90-girl' ||
        view === '91-fire' ||
        (walk && camera.position.distanceToSquared(kitchenCenter) < 12),
    )
    const crawling = east(camera, performance.now() / 1000, motion.matches)
    if (!filming) follow.update(camera, controls.target)
    const indoor = west.update(camera, walk, quality.profile === 'high')
    const fullHeight = layer('roof') || controls.getPolarAngle() > 0.13
    for (const mesh of lintels) {
      if (mesh.userData.cutaway && view === 'hearth') {
        mesh.visible = false
        continue
      }
      if (mesh.visible !== fullHeight) renderer.shadowMap.needsUpdate = true
      mesh.visible = fullHeight
    }
    const wind =
      !motion.matches &&
      (layer('canopy') ||
        !isolated() ||
        config().only.some((id) => ['flowers', 'ginger', 'beds'].includes(id)))
    const dynamicShadows = petting || (!motion.matches && (walk || config().people || wind))
    // A slower shadow cadence in the low profile keeps the leaf shadows
    // moving without rebuilding a full depth map on every frame.
    if (dynamicShadows && seconds - lastShadow > (quality.profile === 'high' ? 0.15 : 0.48)) {
      renderer.shadowMap.needsUpdate = true
      lastShadow = seconds
    }
    breeze.value = wind ? performance.now() * 0.001 : 0
    lighting.render(camera, view, motion.matches ? 2.8 : performance.now() * 0.001, layer('roof'))
    const animated =
      petting ||
      burning ||
      crawling ||
      indoor ||
      animation ||
      wind ||
      (view === 'kitchen' && !motion.matches && layer('roof'))
    if (filming && motion.matches && !animated) {
      // Static cuts need only the progress indicator and the next cue.
      timer = setTimeout(invalidate, 160)
    } else if (moving || animated || filming) {
      const probing = quality.probe(performance.now(), moving || filming)
      if (moving || probing || filming) invalidate()
      else timer = setTimeout(invalidate, 50)
    } else quality.reset()
    positionLabels(container.clientWidth, container.clientHeight)
    document.querySelector('#needle').style.transform =
      'rotate(' + (walk ? walker.angle : controls.getAzimuthalAngle()) + 'rad)'
    document.querySelector('#modelZoom').textContent =
      Math.round(
        camera.zoom * 100 * (camera.isPerspectiveCamera ? frame.distance / controls.getDistance() : 1),
      ) + '%'
    if (!ready) {
      ready = true
      document.querySelector('#loading').hidden = true
      audio = music(track)
    }
  }
  function invalidate() {
    if (!raf) raf = requestAnimationFrame(draw)
  }
  function resize() {
    const w = container.clientWidth,
      h = container.clientHeight
    if (!w || !h || !frame) return
    renderer.setSize(w, h, false)
    if (camera.isPerspectiveCamera) {
      camera.aspect = w / h
      if (view !== 'walk')
        camera.fov = Math.min(
          108,
          (2 *
            Math.atan(
              Math.tan((config().fov * Math.PI) / 360) *
                Math.max(1, (view === 'orbit' ? 1.18 : 1.32) / camera.aspect),
            ) *
            180) /
            Math.PI,
        )
      // When the vertical FOV hits its limit, keep the family in the
      // portrait crop without moving the camera through the tricycle.
      if (view === 'homecoming' && camera.aspect < 0.6) {
        const shift = Math.min(h * 0.135, (0.6 * h - w) * 0.95)
        camera.setViewOffset(w, h, -shift, 0, w, h)
      } else camera.clearViewOffset()
      invalidate()
      return
    }
    const half = Math.max(frame.h, (frame.w * h) / w) / 2
    camera.top = half
    camera.bottom = -half
    camera.right = (half * w) / h
    camera.left = -camera.right
    camera.updateProjectionMatrix()
    invalidate()
  }
  function layers() {
    for (const child of root.children) child.visible = !isolated() || config().only.includes(child.name)
    root.traverse((obj) => {
      const key = obj.userData.layer
      if (key && key !== 'trunk') obj.visible = layer(key)
      if (obj.userData.cutaway) obj.visible = view !== 'hearth'
      if (obj.name === 'outside') obj.visible = view !== 'hearth'
    })
    renderer.shadowMap.needsUpdate = true
    invalidate()
  }
  // Fit the view to the projected building corners, including the removable lid.
  function preset(name) {
    quality.reset()
    view = name
    follow.enter(name)
    document.querySelector('#hint').textContent = [
      'companions',
      'petting',
      'dog',
      '68-dog',
      '84-companions',
    ].includes(name)
      ? '点大黄的头，看看它怎么蹭父亲的腿'
      : ['firebox', 'hearth', '51-hearth', '52-bellows'].includes(name)
        ? '点竖把手拉风箱，连点可连续鼓风'
        : ['television', 'desk', '57-screen'].includes(name)
          ? '点电视屏幕开关电视'
          : name === 'posters'
            ? '点两张挂历之间的白绳开关灯'
            : '拖动旋转　·　滚轮缩放　·　点选查看尺寸'
    controls.enabled = name !== 'walk'
    walker.mode(name === 'walk')
    document.querySelector('#roof').checked = !['top', 'hearth', 'mural', 'entrance'].includes(name)
    document.querySelector('#roof').disabled = ['hearth', 'mural', 'entrance'].includes(name)
    document.querySelector('#pins').disabled = !!config().width || name === 'mural'
    document.querySelector('#canopy').checked =
      name === 'orbit' ||
      config().people ||
      name === 'sky' ||
      name === 'walk' ||
      !!config().only?.some((id) => TREES.some((tree) => tree.id === id))
    document.querySelector('#canopy').disabled = isolated()
    layers()
    base.position.y = isolated() && !config().only.includes('ground') ? 0 : -MODEL.baseDepth
    for (const mesh of lintels) mesh.visible = !(view === 'hearth' && mesh.userData.cutaway)
    camera = config().fov ? perspective : ortho
    if (name === 'walk') {
      frame = { distance: 1 }
      resize()
      return
    }
    controls.object = camera
    controls.minDistance = config().closeUp
      ? 0.14
      : config().inside || config().people
        ? 0.32
        : name === 'sky'
          ? 2
          : 5
    controls.maxDistance = 46
    controls.maxPolarAngle = config().inside
      ? Math.PI * 0.92
      : name === 'sky' || config().skyward
        ? Math.PI * 0.78
        : Math.PI / 2 - 0.035
    const { position, target, width, height } = config()
    camera.position.fromArray(position)
    camera.zoom = 1
    controls.target.fromArray(target)
    controls.update()
    camera.updateMatrixWorld()
    if (camera.isPerspectiveCamera) {
      frame = { distance: controls.getDistance() }
      resize()
      return
    }
    if (width) {
      frame = { w: width, h: height }
      resize()
      return
    }
    const box = new Box3()
    root.updateMatrixWorld()
    // Reserve space for the roof even in cutaway presets.
    const lids = []
    root.traverse((o) => {
      if (o.userData.layer === 'roof' && !o.visible) {
        lids.push(o)
        o.visible = true
      }
    })
    root.traverseVisible((obj) => {
      if (!obj.isMesh) return
      if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox()
      const bounds = obj.geometry.boundingBox.clone()
      bounds.applyMatrix4(camera.matrixWorldInverse.clone().multiply(obj.matrixWorld))
      box.union(bounds)
    })
    for (const lid of lids) lid.visible = false
    const center = box.getCenter(new Vector3())
    const shift = new Vector3(center.x, center.y, 0).applyQuaternion(camera.quaternion)
    camera.position.add(shift)
    controls.target.add(shift)
    frame = {
      w: (box.max.x - box.min.x) * 1.12,
      h: (box.max.y - box.min.y) * 1.12,
    }
    controls.update()
    resize()
  }
  const ray = new Raycaster()
  let start
  canvas.addEventListener('pointerdown', (e) => {
    start = e.isPrimary ? [e.clientX, e.clientY] : null
  })
  canvas.addEventListener('pointerup', (e) => {
    if (view === 'walk' || !start || Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 5) return
    if ((config().inside || view === 'hearth') && acts.interact(e, true, camera)) return
    const b = canvas.getBoundingClientRect()
    ray.setFromCamera(
      {
        x: ((e.clientX - b.left) * 2) / b.width - 1,
        y: 1 - ((e.clientY - b.top) * 2) / b.height,
      },
      camera,
    )
    const visible = []
    root.traverseVisible((o) => {
      if (o.isMesh) visible.push(o)
    })
    const hit = ray.intersectObjects(visible, false)[0]
    let obj = hit?.object
    let site
    if (
      obj?.parent?.name === 'north' ||
      obj?.parent?.name.startsWith('north_') ||
      (obj?.parent?.name === 'roof' && obj.parent.parent.name === 'north')
    ) {
      site = hit.point.x < NORTH_HOUSE.partitionX ? 'west' : 'east'
    }
    while (obj && !site) {
      site = obj.userData.site
      obj = obj.parent
    }
    if (site || !isolated()) inspect(site || 'lot')
  })
  function highlight(id) {
    root.traverse((obj) => {
      if (!obj.isMesh) return
      let owner = obj
      while (owner && !owner.userData.site) owner = owner.parent
      if (obj.userData.litPane || !obj.userData.solid || Array.isArray(obj.material)) return
      if (!obj.userData.original) {
        obj.userData.original = obj.material
      }
      obj.material = obj.userData.original
      if (owner?.userData.site === id) {
        if (!obj.userData.accent) {
          obj.userData.accent = obj.material.clone()
          obj.userData.accent.onBeforeCompile = obj.material.onBeforeCompile
          obj.userData.accent.customProgramCacheKey = obj.material.customProgramCacheKey
          obj.userData.accent.emissive.setHex(0x170b02)
        }
        obj.material = obj.userData.accent
      }
    })
    invalidate()
  }
  function zoom(factor) {
    camera.zoom = MathUtils.clamp(camera.zoom * factor, controls.minZoom, controls.maxZoom)
    camera.updateProjectionMatrix()
    invalidate()
  }
  controls.addEventListener('change', invalidate)
  new ResizeObserver(resize).observe(container)
  return {
    setFilm(frame) {
      film = frame
      invalidate()
    },
    preset,
    leaveWalk: () => walker.mode(false),
    layers,
    zoom,
    highlight,
    lighting,
    quality,
    get audio() {
      return audio
    },
    get camera() {
      return camera
    },
    controls,
    scene,
    renderer,
  }
}
