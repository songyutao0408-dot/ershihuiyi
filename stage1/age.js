import {Vector3} from 'three'
import {sin,cos,max,min,abs,gauss} from './relief.js'

// Darkening is continuous across individual bricks. Run before parenting to the roof
// and discard the source as usual when a different quality level is selected.
export function seepage(name,u,y){
 const stains=sin(u*2.6+sin(u*12))**6+.25*cos(19*u)
 if(name==='north_02'||name==='north_roof'){
   const drip=gauss((y-3.33)/.39)+gauss((y-3.81)/.19)
   const splash=gauss((y-.34)/.38)
   let under=0
   for(const x of [-5.8,0,5.8]){
      const sill=x===0?1.28:1.13
      if(y<sill)under+=gauss((abs(u-x)-(x===0?.51:.61))/.078)*gauss((y-sill)/.48)
   }
   return 1.03-.16*under-(.13+.19*stains)*drip-(.17+.16*stains)*splash
 }
 if(name.startsWith('kitchen_'))return 1.06-(.14+.24*stains)*gauss((y-2.15)/.36)-(.21+.14*stains)*gauss(y/.32)
 if(name.endsWith('_mud'))return .99-.17*max(0,stains)*gauss((y-1.85)/.63)-.21*gauss(y/.34)
 if(name==='north_12')return .92+.23*gauss((abs(u)-3.75)/.39)-.12*gauss((u-1.5)/.37)
 return 1
}
export function weather(scene){
 scene.updateMatrixWorld(true)
 const p=new Vector3()
 scene.traverse(o=>{
   if(!o.isMesh)return
   const a=o.geometry.attributes.position,c=o.geometry.attributes.color
   if(!c||!/^(north_(02|roof|12)|kitchen_[ensw]_|wall-)/.test(o.name))return
   for(let i=0;i<a.count;i++){
     p.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld)
     const k=seepage(o.name,p.x+.71*(o.name.startsWith("north_")?0:p.z),p.y)
     const f=o.name.startsWith('north_0')?1.044:1
     c.setXYZ(i,min(1,c.getX(i)*k),min(1,c.getY(i)*k*f),min(1,c.getZ(i)*k*f))
   }
   c.needsUpdate=true
 })
}
