import { Group } from 'three'
import { north,feet } from './north.js'
export function layers(){
 const scene=new Group()
 north(scene)
 feet(scene)
 return scene
}

export function install(root){
 for(const mesh of [...layers().children]){
  const [site,part]=mesh.name.split('-')
  const host=root.getObjectByName(site)
  if(!host)throw Error('Missing host '+site)
  if(part==='coping')host.getObjectByName('roof').add(mesh)
  else host.add(mesh)
 }
}
