import {CatmullRomCurve3,Color} from 'three'
import {GARDEN,PLANTING} from '../src/layout.js'
import {rows} from '../src/garden/trellis.js'
import {Relief,tone,v,sin,cos,PI,tau,clamp,gauss,abs,max,mix,ring,sides,loop,skin,finish,remove} from './form.js'

function cane(row,bed,bean){
 const b=new Relief(bean?823:262),r=b.r
 const x=(GARDEN.rect.x0+GARDEN.rect.x1)*.5
 const {height:h,halfWidth:w}=PLANTING.trellis
 const X=rows(bed)
 for(const z of X){
   for(const side of sides){
     // Split culm at the open end. Raised collars and dark bud scars at each node.
     const a=v(x+w*side,.08,z),d=v(x-.065*side,h+.218,z+side*.024)
     const angle=.21+r()*.61
     const stem=t=>a.clone().lerp(d,t)
     const rings=Array.from({length:8},(_,i)=>(i+.74+r()*.2)/9)
     b.grid(14,50,(u,t)=>{
       const rad=.025-.008*t+.00045*cos(31*u+.3*sin(t*8))
       const f=1-.45*gauss(t/.12)+.12*cos(8*t+angle)+.21*cos(28*u+angle)+.1*r()
       const p=stem(t).add(v(rad*cos(tau*u),rad*cos(tau*u)*side*.34,rad*sin(tau*u)))
       return [p,tone(mix(0xbd984e,0x858040,angle),f),u,t]
     })
     for(const t of rings){
       const p=stem(t),w=.026-.008*t
       for(let j=0;j<2;j++)b.tube(ring(a=>p.clone().add(v(w*cos(a),.33*side*w*cos(a)+j*.005,w*sin(a))),12),.0029,j?0xdac085:0x775730,4)
       b.oval(p.clone().add(v(-w,.003,.004)),.004,.007,.005,0x72562f,4)
     }
     loop(b,d,.014,.003,0xebd4a4,12)
     b.oval(d,.013,.001,.013,0x715839,6)
     for(let j=0;j<10;j++){
       const t=.08+r()*.81,p=stem(t)
       const c=Array.from({length:31},(_,i)=>{
         const l=i/30
         return p.clone().add(v(-.097*l+.014*sin(l*21),.133*l+.011*cos(21*l)-.011,.054*sin(l*3)))
       })
       b.tube(c,.00097,j%4?0x9caa4e:0x977541,3)
     }
   }
   for(let j=0;j<5;j++){
     b.tube(ring(a=>v(x+.065*cos(a),h+.05*sin(a),z+(j-2)*.008+.023*sin(a)),22),.0043,tone(0x8d6037,.79+.37*r()),5)
   }
   for(let j=0;j<8;j++){
     const t=r()*.041
     b.tube([v(x-.061,h,z),v(x-.079,h-.049,z+t),v(x-.056,h-.118+t,z+.02+t)],[.003,.002,.0003],0xac8651,4)
   }
 }
 b.tube([v(x,h,bed.z0-.05),v(x,h,bed.z1+.05)],.026,0xa58144,13)
 for(let z=bed.z0;z<bed.z1;z+=.27)b.tube(ring(a=>v(x+.027*cos(a),h+.027*sin(a),z),13),.0035,0x6c4926,5)
 remove(row,'bamboo')
 finish(row,b,'trellis'+Number(bean),{},'oil')
 const soil=new Relief(190)
 for(const s of sides)for(let i=0;i<370;i++){
    const u=.6*(r()-.5),z=bed.z0+(bed.z1-bed.z0)*r(),d=.003+r()**2*.022
    const y=.128*max(0,cos(PI*u/.67))**.64+.011*sin(8*z)
    const p=v(x+w*s+u,y-.006,z)
    soil.oval(p,d*1.31,d*.73,d,tone(0x886041,.53+.71*r()),4)
    if(i%5===0)soil.tube([p,p.clone().add(v(.074*r(),.007,r()*.046))],[.003,.001],i%3?0xc7a562:0x866734,3)
 }
 finish(row,soil,'clods'+Number(bean),{},'loess')
}
function harvest(row,bean){
 const name=bean?'pods':'gourds',crop=row.getObjectByName(name)
 const b=new Relief(bean?801:234),r=b.r
 for(const spine of crop.userData.spines){
   const path=new CatmullRomCurve3(spine)
   const phase=r()*tau,size=.82+.22*r()
   const width=t=>size*(bean?.0079*(.9+.11*sin(t*69+phase))*clamp(.08+(1-t)*9)*clamp(.47+t*7):(.008+.031*sin(t*1.93)**1.6)*clamp(.32+(1-t)*10))
   const n=bean?9:40,m=bean?33:26
   const line=Array.from({length:m+1},(_,i)=>path.getPoint(i/m))
   b.grid(n,m,(u,t,i,j)=>{
     const a=tau*u+.69*t+phase
     const sides=bean?1+.095*cos(2*a):1+.096*cos(tau*10*u)
     const w=width(t)*sides
     const k=bean?.92+.15*cos(a*2)+.14*r():.91+.23*cos(tau*10*u)+.19*r()+.06*cos(39*a)
     const c=mix(bean?0x568737:0x385e28,bean?0xa1bd54:0x73983c,.13+.85*sin(2.2*t))
     return [line[j].clone().add(v(w*cos(a),0,w*sin(a))),tone(c,k),u,t]
   })
   const tip=spine.at(-1)
   if(!bean)for(let i=0;i<6;i++){
     const a=i*tau/6
     b.tube([tip.clone().add(v(.012*cos(a),.002,.012*sin(a))),tip.clone().add(v(.006*cos(a),-.006,.006*sin(a))),tip.clone().add(v(.008*cos(a+.7),-.016,.008*sin(a+.7)))],[.005,.004,.0004],tone(0x765026,.72+.41*r()),5)
   }
   else b.tube([tip,tip.clone().add(v(.003,-.014,.002))],[.0016,.0001],0x817137,4)
 }
 remove(row,name)
 finish(row,b,name,{roughness:.58})
}
// Reuse stalk attachment axes, then build each blade with a curved centre and serrated rim.
function blades(parent,kind){
 const host=parent.getObjectByName('leaves-'+kind)
 const {position:p,color:c}=host.geometry.attributes
 const b=new Relief(669),r=b.r
 const leaf=i=>v().fromBufferAttribute(p,i)
 const loofah=kind==='loofah',bean=kind==='bean',long=kind==='flowers'
 const rows=loofah?12:long?10:7
 for(let i=0;i<p.count;i+=6){
   const start=leaf(i).lerp(leaf(i+2),.5),tip=leaf(i+4)
   const a=leaf(i+2).sub(leaf(i)).multiplyScalar(.5),e=leaf(i+5).sub(leaf(i+3)).multiplyScalar(.5)
   const up=a.clone().cross(tip.clone().sub(start)).normalize()
   const color=new Color().fromBufferAttribute(c,i).multiplyScalar(1.21)
   const age=r(),phase=tau*r(),l=a.length()
   const point=(u,t,j)=>{
     const shape=loofah?[.14,.55,.85,.6,.81,.99,.84,.58,.63,.57,.349,.18,.018][j]:.019+sin(t**(bean?.8:1)*PI)**(long?.83:.59)*(j%2?.82:.99)
     const mid=start.clone().lerp(tip,t)
     const curl=sin(PI*t)*(.13+.22*u*u+.069*cos(t*12+phase)*u)-.14*t*t
     return mid.addScaledVector(a.clone().lerp(e,t),shape*u).addScaledVector(up,l*curl)
   }
   b.grid(4,rows,(q,t,k,j)=>{
      const u=2*q-1
      const yell=age>.87?(age-.87)*5.2*(.43+t):0
      const pigment=mix(color,0xb49439,yell)
      return [point(u,t,j),tone(pigment,(.68+.35*t+.22*r())*(k===2?1.36:1)),q,t]
   })
   if(loofah||i%18===0){
     // Use UV.y along the entire rib to keep it locked to the wind animation.
     b.grid(1,rows,(q,t,k,j)=>[point((q-.5)*.028,t,j).addScaledVector(up,.00045),tone(0xabb869,.68+.33*r()),q,t])
   }
 }
 const m=finish(parent,b,'blade-'+kind,{roughness:.68})
 m.material.onBeforeCompile=host.material.onBeforeCompile
 m.material.customProgramCacheKey=host.material.customProgramCacheKey
 m.customDepthMaterial=host.customDepthMaterial
 remove(parent,host.name)
}
function centers(parent,name){
 const source=parent.getObjectByName(name),b=new Relief(832),r=b.r
 for(const {p,forward,radius,angle,kind} of source.userData.blooms){
    const side=v(-sin(angle),0,cos(angle)),up=side.clone().cross(forward)
    const double=kind==='pink'||kind==='red'
    if(double){
      b.tube([p,p.clone().addScaledVector(forward,-.015).add(v(0,-.012,0)),p.clone().addScaledVector(forward,-.019).add(v(0,-.018,.005))],[.0046,.002,.00028],0xab4242,5)
    }
    const h=radius*(double?.23:.34)
    const count=double?10:kind==='ginger'?59:11
    for(let j=0;j<count;j++){
      const a=j*2.39996,w=radius*(double?.16:.26)*Math.sqrt(j/count)
      const q=p.clone().addScaledVector(side,w*cos(a)).addScaledVector(up,w*sin(a)).addScaledVector(forward,h*(1.05-.23*j/count))
      b.tube([q,q.clone().addScaledVector(forward,radius*(.061+.063*r()))],[radius*.036,radius*.016],tone(j<count*.54&&!double?0x81350d:0xffb633,.62+.52*r()),4)
    }
 }
 finish(parent,b,'pollen-'+name)
}
export function gardenWork(root){
 const g=root.getObjectByName('beds')
 for(const [i,bed] of GARDEN.beds.entries()){
   const row=g.getObjectByName(i?'beans':'loofahs')
   cane(row,bed,!!i)
   harvest(row,!!i)
   blades(row,i?'bean':'loofah')
   if(!i)centers(row,'vine')
 }
 for(const [kind,name] of [['flowers','double-flowers'],['ginger','sunflowers']]){
   const parent=root.getObjectByName(kind)
   blades(parent,kind)
   centers(parent,name)
 }
}
