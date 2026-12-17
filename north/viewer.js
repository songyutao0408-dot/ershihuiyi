import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import shots from './cameras.json'
const $ = (s) => document.querySelector(s),
  mobile = matchMedia('(pointer:coarse)').matches
const options = new URLSearchParams(location.search)
const canvas = $('canvas'),
  loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(66, 1, 0.009, 100)
const renderer = new T.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: false,
})
renderer.toneMapping = T.AgXToneMapping
renderer.toneMappingExposure = 1.12
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFShadowMap
renderer.shadowMap.autoUpdate = false
const sky = new T.HemisphereLight(0xdceaff, 0xfde1c6, 1.38),
  sun = new T.DirectionalLight(0xffe8cd, 4.05)
scene.add(sky, sun, sun.target)
sun.target.position.set(0.16, 1.24, 0.5)
sun.position.set(-7.04, 6.16, 6.9)
sun.castShadow = true
Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 0.1, far: 26 })
sun.shadow.bias = -0.00014
sun.shadow.normalBias = 0.004
sun.shadow.radius = 2.45
sun.shadow.intensity = 0.89
// A physical scale gradient, independent of the orbit centre.
const dome = new T.Mesh(
  new T.SphereGeometry(55, 36, 24),
  new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    vertexShader: `varying vec3 ray; void main(){
  ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader: `varying vec3 ray; void main(){
  vec3 d=normalize(ray);float up=smoothstep(-.03,.7,d.y);
  gl_FragColor=vec4(mix(vec3(.99,.956,.84),vec3(.28,.54,.93),up),1.);
  #include <colorspace_fragment>
  }`,
  }),
)
scene.add(dome)
const control = new OrbitControls(camera, canvas)
control.enableDamping = true
control.dampingFactor = 0.35
control.minDistance = 0.105
control.maxDistance = 14
control.maxPolarAngle = Math.PI * 0.538
control.zoomToCursor = true
const degrees = Object.values(shots),
  vector = ([x, y, z]) => new T.Vector3(x, z, -y)
let selected = 1,
  model,
  mode,
  comparison = false,
  frame,
  epoch = 0,
  switched = false
function paint() {
  frame = null
  control.update()
  renderer.render(scene, camera)
}
function invalidate() {
  if (!frame) frame = requestAnimationFrame(paint)
}
control.addEventListener('change', invalidate)
const select = (name, i) =>
  [...$(name).children].forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
function resize() {
  let aspect = innerWidth / innerHeight
  camera.aspect = aspect
  const angle = degrees[selected][2]
  camera.fov = Math.min(
    104,
    (2 * Math.atan(Math.tan((angle * Math.PI) / 360) * Math.max(1, Math.min(1.34, 0.9 / aspect))) * 180) /
      Math.PI,
  )
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mode === 'detail' ? 1.65 : 1))
  renderer.setSize(innerWidth, innerHeight, false)
  invalidate()
}
function pose(i) {
  selected = i
  const [from, at] = degrees[i]
  control.enableDamping = false
  control.update()
  camera.position.copy(vector(from))
  control.target.copy(vector(at))
  control.update()
  control.enableDamping = true
  select('#camera', i)
  resize()
}
function release(root) {
  const used = new Set()
  root.traverse((o) => {
    if (!o.isMesh) return
    o.geometry.dispose()
    for (const m of [o.material].flat()) {
      for (const v of Object.values(m))
        if (v?.isTexture && !used.has(v)) {
          used.add(v)
          v.dispose()
          v.source.data?.close?.()
        }
      m.dispose()
    }
  })
}
const asset = (f) => window.EMBED?.[f] || f
function hint() {
  $('#hint').textContent = comparison
    ? '斜阳机位 · 旧版与 Cycles 为静态图'
    : '拖动旋转　' + (mobile ? '双指缩放与平移' : '滚轮缩放　右键平移') + '　点机位复位'
}
async function load(q) {
  if (q === mode && model && !switched) return
  const current = ++epoch,
    wait = $('#loading')
  const high = q === 'detail'
  switched = true
  wait.hidden = false
  wait.textContent = '正在载入' + (high ? '高清' : '流畅') + '模型…'
  const t0 = performance.now()
  try {
    const { scene: root } = await loader.loadAsync(asset(q + '.glb'), (e) => {
      if (current === epoch && e.total)
        wait.textContent = '正在载入北屋　' + Math.round((e.loaded * 100) / e.total) + '%'
    })
    if (current !== epoch) {
      release(root)
      return
    }
    root.traverse((o) => {
      if (!o.isMesh) return
      const m = o.material,
        k = m.name
      if (k === 'fired') m.color.multiplyScalar(1.12)
      if (k === 'glass') m.emissive.setRGB(0.048, 0.064, 0.075)
      o.castShadow = k !== 'glass'
      o.receiveShadow = true
      m.color.multiplyScalar({ fired: 2.29, lime: 1.53, oil: 1.54 }[k] || 1)
      if (k === 'glass') {
        m.depthWrite = false
        m.side = T.FrontSide
      }
      if (k === 'green') {
        m.emissive.setRGB(0.019, 0.029, 0.004)
        m.shadowSide = T.DoubleSide
      }
      for (const map of [m.map, m.normalMap, m.roughnessMap]) if (map) map.anisotropy = high ? 4 : 2
      // Reduce hemispherical fill progressively behind the jambs, while keeping the entry sunlit.
      m.onBeforeCompile = (s) => {
        s.vertexShader =
          'varying vec3 entryPoint;\n' +
          s.vertexShader.replace(
            '#include <worldpos_vertex>',
            '#include <worldpos_vertex>\nentryPoint=(modelMatrix*vec4(transformed,1.)).xyz;',
          )
        s.fragmentShader =
          'varying vec3 entryPoint;\n' +
          s.fragmentShader.replace(
            '#include <opaque_fragment>',
            `
     float recess=smoothstep(.016,.85,-entryPoint.z);
     float interior=smoothstep(.1,2.4,-entryPoint.z);
     outgoingLight-=reflectedLight.indirectDiffuse*(recess*.49+interior*.36);
     outgoingLight*=1.-.92*smoothstep(.55,2.65,-entryPoint.z);
     float underTree=1.-smoothstep(2.0,3.3,entryPoint.y);
     outgoingLight+=diffuseColor.rgb*vec3(.19,.141,.086)*underTree
       *smoothstep(-.64,-.1,entryPoint.z)*(1.-smoothstep(.4,2.1,entryPoint.z));
     #include <opaque_fragment>`,
          )
      }
    })
    if (model) {
      scene.remove(model)
      release(model)
    }
    mode = q
    model = root
    scene.add(model)
    sun.shadow.map?.dispose()
    sun.shadow.map = null
    sun.shadow.mapSize.setScalar(high ? 2048 : 1024)
    renderer.shadowMap.needsUpdate = true
    select('#quality', high ? 1 : 0)
    resize()
    paint()
    switched = false
    wait.hidden = true
    canvas.dataset.ms = Math.round(performance.now() - t0)
    canvas.dataset.ready = q
    canvas.dataset.triangles = renderer.info.render.triangles
    canvas.dataset.calls = renderer.info.render.calls
  } catch (e) {
    if (current !== epoch) return
    console.error(e)
    switched = false
    wait.textContent = '载入失败，点此重试'
    wait.onclick = () => load(q)
  }
}
function version(i) {
  select('#versions', i)
  $('figure').hidden = i === 2
  if (i !== 2) $('figure img').src = asset(i ? 'cycles.jpg' : 'old.jpg')
  if (i === 2) pose(1)
}
$('#compare').onclick = () => {
  comparison = !comparison
  $('#compare').textContent = comparison ? '回到院子' : '同机位对比'
  $('#camera').hidden = comparison
  $('#versions').hidden = !comparison
  $('#quality').hidden = comparison
  version(2)
  hint()
}
for (const [nav, fn] of [
  ['#versions', version],
  ['#camera', pose],
  ['#quality', (i) => load(i ? 'detail' : 'flow')],
])
  Array.from($(nav).children).forEach((button, i) => (button.onclick = () => fn(i)))
function clean(on) {
  $('.frame').hidden = on
  $('#show').hidden = !on
  clearTimeout(hideTimer)
  if (on) hideTimer = setTimeout(() => ($('#show').hidden = true), 1600)
}
$('#quiet').onclick = () => clean(true)
$('#show').onclick = () => clean(false)
let hideTimer
$('#show').addEventListener('pointerdown', () => clearTimeout(hideTimer))
canvas.addEventListener('pointerdown', () => {
  if ($('.frame').hidden) $('#show').hidden = false
})
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') clean(false)
})
addEventListener('resize', resize)
pose(Math.min(4, Math.max(0, parseInt(options.get('shot') || '2') - 1 || 0)))
hint()
load(
  ['flow', 'detail'].includes(options.get('quality')) ? options.get('quality') : mobile ? 'flow' : 'detail',
)
