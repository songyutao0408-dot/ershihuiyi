import { tour } from './ui/tour.js'
import { MathUtils } from 'three'
import {
  LOT,
  NORTH_HOUSE,
  KITCHEN,
  WEST_ROOM,
  MODEL,
  animalViews,
  familyViews,
  neckViews,
  roomViews,
  gardenViews,
} from './layout.js'
import { places, width, depth } from './ui/places.js'
import { plan } from './ui/plan.js'
import { landscape, icons } from './ui/illustration.js'

import { createViewer } from './core/viewer.js'
let viewer
const $ = (selector) => document.querySelector(selector)
$('#village').innerHTML = landscape()
document.querySelectorAll('i[data-icon]').forEach((el) => {
  el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[el.dataset.icon]}"/></svg>`
})
$('#stats').innerHTML = [
  ['东西', width(LOT), 'm'],
  ['南北', depth(LOT), 'm'],
  ['占地', width(LOT) * depth(LOT), 'm²'],
]
  .map(([name, value, unit]) => `<div><dt>${name}</dt><dd>${value} <small>${unit}</small></dd></div>`)
  .join('')

const viewport = $('#viewport'),
  select = $('.details select')
viewport.innerHTML = plan()
const drawing = $('.plan')
for (const [id, p] of Object.entries(places)) select.add(new Option(p.name, id))
function dimensions(id) {
  const doorSize = (d) => d.width + ' × ' + d.height + ' 米'
  if (id === 'kitchen')
    return (
      '屋高 ' +
      KITCHEN.height +
      ' 米，净高约 ' +
      (KITCHEN.height - MODEL.slab - KITCHEN.floor).toFixed(1) +
      ' 米。东墙门洞 ' +
      doorSize(KITCHEN.door) +
      '。'
    )
  const room = NORTH_HOUSE.rooms.find((r) => r.id === id)
  if (room)
    return (
      '屋高 ' +
      NORTH_HOUSE.height +
      ' 米，南门洞 ' +
      doorSize(room.door) +
      '。' +
      (id === 'west'
        ? '里外屋之间的门洞 ' + doorSize(WEST_ROOM.innerDoor) + '。'
        : '西墙与西北屋隔开，窗在门东。')
    )
  return places[id].note
}
function inspect(id) {
  viewer?.highlight(id)
  select.value = id
  $('#measureText').textContent = places[id].measure
  $('#note').textContent = $('#model').hidden ? places[id].note : dimensions(id)
  $('.selected')?.classList.remove('selected')
  $(`[data-site="${id}"]`)?.classList.add('selected')
}
inspect('lot')
select.onchange = () => inspect(select.value)
for (const id of ['crowns', 'grid', 'measure']) {
  const toggle = $('#' + id)
  toggle.onchange = () =>
    drawing
      .querySelectorAll('.' + id)
      .forEach((layer) => layer.setAttribute('display', toggle.checked ? 'inline' : 'none'))
  toggle.onchange()
}
$('#download').onclick = () => {
  const svg = drawing.cloneNode(true)
  svg.removeAttribute('style')
  svg.querySelector('.selected')?.classList.remove('selected')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([svg.outerHTML], { type: 'image/svg+xml' }))
  a.download = '任县老家平面图.svg'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}

let zoom = 1,
  x = 0,
  y = 0
function render() {
  const boundX = ((zoom - 1) * viewport.clientWidth) / 2,
    boundY = ((zoom - 1) * viewport.clientHeight) / 2
  x = MathUtils.clamp(x, -boundX, boundX)
  y = MathUtils.clamp(y, -boundY, boundY)
  drawing.style.transform = `translate(${x}px,${y}px) scale(${zoom})`
  $('#planTools output').textContent = Math.round(100 * zoom) + '%'
  $('#out').disabled = zoom === 1
  $('#in').disabled = zoom === 5
}
function scale(next, dx = 0, dy = 0) {
  const prev = zoom
  zoom = MathUtils.clamp(next, 1, 5)
  x = dx + ((x - dx) * zoom) / prev
  y = dy + ((y - dy) * zoom) / prev
  render()
}
$('#in').onclick = () => scale(zoom * 1.3)
$('#out').onclick = () => scale(zoom / 1.3)
$('#reset').onclick = () => scale(1)
viewport.onwheel = (e) => {
  e.preventDefault()
  const b = viewport.getBoundingClientRect()
  scale(
    zoom * Math.exp(-e.deltaY * 0.002),
    e.clientX - b.left - b.width / 2,
    e.clientY - b.top - b.height / 2,
  )
}
window.addEventListener('resize', render)
let start = null
viewport.onpointerdown = (e) => {
  if (!e.isPrimary) return
  start = {
    x: e.clientX,
    y: e.clientY,
    left: x,
    top: y,
    id: e.target.closest('[data-site]')?.dataset.site || 'lot',
  }
  viewport.setPointerCapture(e.pointerId)
}
viewport.onpointermove = (e) => {
  if (!start || !e.isPrimary) return
  const dx = e.clientX - start.x,
    dy = e.clientY - start.y
  if (Math.hypot(dx, dy) > 5) start.drag = true
  if (start.drag) {
    x = start.left + dx
    y = start.top + dy
    render()
  }
}
viewport.onpointerup = (e) => {
  if (!e.isPrimary) return
  if (start && !start.drag) inspect(start.id)
  start = null
}
viewport.onpointercancel = () => {
  start = null
}
render()

const tabs = [...document.querySelectorAll('[data-view]')]
const focusSites = {
  ...Object.fromEntries(
    Object.entries({ ...gardenViews, ...roomViews, ...animalViews, ...familyViews, ...neckViews }).map(
      ([name, shot]) => [name, shot.site],
    ),
  ),
  ...Object.fromEntries(
    ['desk', 'television', 'net', 'sewing', 'table', 'posters', 'candles', 'cabinets'].map((id) => [
      id,
      'west',
    ]),
  ),
  ...Object.fromEntries(
    ['granary', 'grain', 'jars', 'bed', 'gecko', 'cobweb'].map((id) => [id, 'east']),
  ),
  tricycle: 'lot',
  flywheel: 'lot',
  bicycle: 'lot',
  courtyard: 'lot',
  family: 'lot',
  companions: 'lot',
  dog: 'lot',
  father: 'lot',
  mother: 'lot',
  hands: 'lot',
  petting: 'lot',
  washing: 'lot',
  girl: 'kitchen',
  boys: 'swing',
  ropes: 'swing',
  pigs: 'pig',
  rooster: 'lot',
  chicks: 'lot',
  sky: 'lot',
  afterglow: 'lot',
  homecoming: 'lot',
  moonrise: 'lot',
  well: 'well',
  fruit: 'pomegranate',
  swing: 'swing',
  garden: 'garden',
  vines: 'garden',
  flowers: 'flowers',
  ginger: 'ginger',
  trees: 'wutong-west',
  vat: 'vat',
  dates: 'jujube',
  door: 'west',
  threshold: 'west',
  kitchenWall: 'kitchen',
  shrine: 'steps',
  entrance: 'gate',
  mural: 'screen',
  corner: 'pig',
  ...Object.fromEntries(['hearth', 'firebox', 'pantry', 'coal', 'fuel'].map((id) => [id, 'kitchen'])),
  north: 'west',
  kitchen: 'kitchen',
}
const quiet = $('#quiet'),
  panel = $('#panel')
function clearView(on) {
  document.body.classList.toggle('quiet', on)
  quiet.setAttribute('aria-pressed', String(on))
  quiet.textContent = on ? '显示菜单' : '净景'
}
quiet.onclick = () => clearView(!document.body.classList.contains('quiet'))
function showPanel(on) {
  document.body.classList.toggle('reading', on)
  panel.setAttribute('aria-expanded', String(on))
  panel.querySelector('small').textContent = on ? '收起资料' : '院落资料'
}
panel.onclick = () => showPanel(!document.body.classList.contains('reading'))
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    clearView(false)
    showPanel(false)
  }
})
const detail = $('#detail')
const closeups = document.createElement('optgroup')
closeups.label = '树下与井边 · 第二阶段'
for (const [name, shot] of Object.entries(gardenViews)) closeups.append(new Option(shot.label, name))
detail.insertBefore(closeups, detail.options[1])
const rooms = document.createElement('optgroup')
rooms.label = '灶火与北屋 · 第三阶段'
for (const [name, shot] of Object.entries(roomViews)) rooms.append(new Option(shot.label, name))
detail.insertBefore(rooms, detail.options[1].parentNode)
const animals = document.createElement('optgroup')
animals.label = '大黄和院里的小生命 · 第四阶段'
for (const [name, shot] of Object.entries(animalViews)) animals.append(new Option(shot.label, name))
detail.insertBefore(animals, rooms)
const family = document.createElement('optgroup')
family.label = '一家人 · 第五阶段'
for (const [name, shot] of Object.entries({ ...familyViews, ...neckViews })) family.append(new Option(shot.label, name))
detail.insertBefore(family, animals)
detail.onchange = () => switchTo(detail.value)
function switchTo(name) {
  detail.value = tabs.some((t) => t.dataset.view === name) ? '' : name
  detail.classList.toggle('active', !!detail.value)
  const planMode = name === 'plan'
  document.body.classList.toggle('scenic', !planMode && name !== 'walk')
  clearView(false)
  showPanel(false)
  for (const el of ['planTools', 'planLayers', 'viewport']) $('#' + el).hidden = !planMode
  for (const el of ['modelTools', 'modelLayers', 'model', 'needle', 'quality', 'hint'])
    $('#' + el).hidden = planMode
  for (const t of tabs) t.setAttribute('aria-pressed', String(t.dataset.view === name))
  $('h2').textContent = planMode ? '院落平面图' : '老家院落'
  for (const opt of select.options) {
    opt.disabled =
      name === 'north'
        ? !['west', 'east', 'steps'].includes(opt.value)
        : name === 'kitchen' && opt.value !== 'kitchen'
  }
  if (planMode) {
    $('#compass').hidden = !viewer
    viewer?.leaveWalk()
    render()
  } else {
    $('#compass').hidden = false
    if (!viewer) {
      try {
        viewer = createViewer($('#model'), (id) => {
          inspect(id)
          if (id !== 'lot' && !document.body.classList.contains('quiet')) showPanel(true)
        })
        window.__app = viewer
        tour(viewer, switchTo, clearView)
      } catch (error) {
        console.error(error)
        $('#error').hidden = false
        detail.disabled = true
        tabs.filter((t) => t.dataset.view !== 'plan').forEach((t) => (t.disabled = true))
        switchTo('plan')
        return
      }
    }
    viewer.preset(name)
  }
  inspect(focusSites[name] || 'lot')
}
for (const t of tabs) t.onclick = () => switchTo(t.dataset.view)
for (const id of ['roof', 'canopy', 'pins']) $('#' + id).onchange = () => viewer.layers()
$('#closer').onclick = () => viewer.zoom(1.25)
$('#further').onclick = () => viewer.zoom(0.8)
$('#home').onclick = () => switchTo(detail.value || $('nav [aria-pressed=true]').dataset.view)
const initial = new URLSearchParams(location.search).get('view')
switchTo(
  tabs.some((t) => t.dataset.view === initial) || Object.hasOwn(focusSites, initial) ? initial : 'orbit',
)
