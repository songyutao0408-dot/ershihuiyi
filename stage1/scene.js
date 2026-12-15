import { earth } from './earth.js'
import { outbuildings } from './outbuildings.js'
import { Group } from 'three'
import { north, feet } from './north.js'
export function layers() {
  const scene = new Group()
  north(scene)
  feet(scene)
  outbuildings(scene)
  earth(scene)
  return scene
}

export function install(root) {
  for (const mesh of [...layers().children]) {
    const [site, part] = mesh.name.split('-')
    const host = root.getObjectByName(site === 'wall' ? mesh.name.replace(/-runnels$/, '') : site)
    if (/finish|coping|shrine|brick|runnels|latch|grout/.test(mesh.name)) {
      mesh.material.userData.scan = part === 'latch' ? 'oil' : site === 'wall' ? 'loess' : 'lime'
      mesh.material.userData.keep = true
    }
    if (!host) throw Error('Missing host ' + site)
    if (site === 'ground') {
      if (part === 'yard') {
        host.updateMatrix()
        const old = host.geometry
        host.geometry = mesh.geometry.applyMatrix4(host.matrix.clone().invert())
        host.material.vertexColors = true
        old.dispose()
        mesh.material.dispose()
      } else {
        host.updateWorldMatrix(true, false)
        host.attach(mesh)
      }
    } else if (part === 'coping') host.getObjectByName('roof').add(mesh)
    else {
      if (site === 'kitchen') {
        mesh.userData.cutaway = true
        mesh.visible = host.getObjectByName('outside').visible
      }
      host.add(mesh)
    }
  }
}
