import { MathUtils } from 'three'
import { LOT } from './layout.js'
import { places, width, depth } from './ui/places.js'
import { plan } from './ui/plan.js'
import { landscape, icons } from './ui/illustration.js'

const $ = (selector) => document.querySelector(selector)
$('#village').innerHTML = landscape()
document.querySelectorAll('i').forEach((el) => {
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
  select = $('select')
viewport.innerHTML = plan()
const drawing = $('.plan')
for (const [id, p] of Object.entries(places)) select.add(new Option(p.name, id))
function inspect(id) {
  select.value = id
  $('#measureText').textContent = places[id].measure
  $('#note').textContent = places[id].note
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
  $('output').textContent = Math.round(100 * zoom) + '%'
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
