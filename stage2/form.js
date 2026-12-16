import {Color,Group} from 'three'
import {Relief,tone,v,sin,cos,PI,tau,clamp,gauss,abs,min,max} from '../stage1/relief.js'
export {Color,Group,Relief,tone,v,sin,cos,PI,tau,clamp,gauss,abs,min,max}
export const mix=(a,b,f)=>tone(a).lerp(tone(b),clamp(f))
export const ring=(f,n=32)=>Array.from({length:n+1},(_,j)=>f(j*tau/n))
export const sides=[-1,1]
export const loop=(b,p,r,w,c,n=26)=>b.tube(ring(a=>p.clone().add(v(r*cos(a),0,r*sin(a))),n),w,c,6)
// A spherical patch with a single apex at each end, rounded facets and consistent UVs.
export function skin(b,n,m,fn){
 b.grid(n,m,(u,t,i,j)=>fn(u*tau,PI*(.0005+.999*t),i,j))
}
export function finish(parent,b,name,params={},texture){
 const obj=b.flush(parent,'autumn_'+name,params)
 if(texture){obj.material.userData.scan=texture;obj.material.userData.keep=true}
 return obj
}
export function remove(owner,name){
 const mesh=owner.getObjectByName(name)
 if(!mesh)throw Error(name)
 mesh.removeFromParent()
 mesh.geometry.dispose()
}
