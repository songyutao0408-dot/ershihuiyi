// Exercise the local gallery, including its three-volume download, without a network.
import { readFileSync, createReadStream, existsSync } from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const html = readFileSync('remake/album.html', 'utf8')
const code = html.split('<script>')[1].split('</script>')[0]
const nav = {
  list: [],
  append(n) {
    this.list.push(n)
  },
}
let clicked = 0
const elem = () => ({
  classList: { toggle() {} },
  append() {},
  setAttribute() {},
  click() {
    clicked++
  },
  remove() {},
})
const ids = {}
const ctx = vm.createContext({
  URL,
  Blob,
  crypto,
  Uint8Array,
  setTimeout: () => {},
  location: { protocol: 'file:' },
  Image: class {},
  document: {
    getElementById: (id) => (ids[id] ??= elem()),
    querySelector: () => nav,
    createElement: elem,
    body: elem(),
  },
  fetch: async (url) => new Response(createReadStream('remake/blender/' + url.split('/').at(-1))),
})
vm.runInContext(code, ctx)
assert.ok(nav.list.length >= 16)
let comparisons = 0
for (const item of nav.list) {
  item.onclick()
  const photo = ids.photo.src
  assert.ok(existsSync('remake/' + photo), photo)
  if (!ids.compare.hidden) {
    comparisons++
    ids.compare.onclick()
    assert.notEqual(ids.photo.src, photo)
    assert.ok(existsSync('remake/' + ids.photo.src), ids.photo.src)
    ids.compare.onclick()
    assert.equal(ids.photo.src, photo)
  }
  ids.next.onclick()
}
assert.equal(comparisons, 11)
assert.equal(ids.name.textContent, '灶间碗架')
await ids.save.onclick()
assert.equal(clicked, 1)
console.log(nav.list.length, comparisons, ids.status.textContent)
ctx.fetch = async () => new Response('corrupt')
await ids.save.onclick()
assert.equal(clicked, 1)
assert.equal(ids.save.disabled, false)
console.log(ids.status.textContent)
