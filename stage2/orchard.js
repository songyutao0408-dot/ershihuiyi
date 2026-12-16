import {TREES,PLANTING,SWING,MODEL} from '../src/layout.js'
import {CatmullRomCurve3} from 'three'
import {Relief,tone,v,sin,cos,PI,tau,clamp,gauss,abs,max,mix,ring,sides,loop,skin,finish,remove} from './form.js'

function bark(parent,t,i){
 const date=t.kind==='jujube', small=t.kind==='pomegranate'
 const h=PLANTING[t.kind].fork,w=t.trunkRadius
 const b=new Relief(705+i),r=b.r
 const spine=new CatmullRomCurve3(date?[v(),v(.16,.61,.11),v(.23,1.14,.04),v(.06,1.52,-.025),v(0,1.75),v(0,h)]:[v(),v(.06*w,h*.15),v(-.25*w,h*.6,.19*w),v(0,h)])
 const ridges=date?32:19
 const shell=(a,y)=>{
   const u=clamp(y/h)
   const v0=a+.028*sin(6*y+3*a)+.019*sin(14*y+6*a)
   const f=cos(v0*ridges+sin(v0*5+y*8)*1.15)*.6+.25*cos(v0*47+y*4)+.15*sin(98*a+y*22)
   const foot=Math.exp(-max(y,0)/(.92*w))
   const radius=w*(1.055-.225*u+.029*sin(a*7+u*4)+.035*cos(a*3-u*8)+f*(date?.048:.019)+foot*(.35+.096*cos(9*a)))
   const p=spine.getPoint(u)
   p.y+=y-h*u
   return [p.add(v(cos(a)*radius,0,sin(a)*radius)),f,foot]
 }
 const base=date?0x644231:small?0x826046:0x948679
 b.grid(small?48:168,small?10:103,(u,t)=>{
   const a=tau*u,y=-.028+(h+.047)*t
   const [p,f,foot]=shell(a,y)
   const lichen=.53*sin(a*6+y*9)+.26*cos(a*24-y*12)+.19*sin(y*43+a*8)
   return [p,tone(mix(base,0x97965c,(lichen-.41)*1.48),(.92+f*(date?.51:.23)+.16*r())*(1-.45*foot)),u*2,y*.69]
 })
 for(let j=0;j<(small?9:13);j++){
   const a=j*2.4+.28*r(),l=w*(1.86+.96*r()),s=j%3?1:.67
   const path=new CatmullRomCurve3([v(0,w*1.28),v(cos(a)*w*.87,w*.47,sin(a)*w*.87),v(w*1.41*cos(a+.17),w*.097,w*1.41*sin(a+.17)),v(l*.87*cos(a),.005,l*.87*sin(a)),v(l*cos(a-.12),-.03,l*sin(a-.12))])
   const parts=Array.from({length:18},(_,i)=>path.getPoint(i/17))
   b.tube(parts,parts.map((_,i)=>w*s*(.43*(1-i/17)**2+.012)),(j,k)=>tone(base,.5+.18*cos(k*2.3+j*.33)+r()*.37),16)
   const start=parts[10]
   b.tube([start,start.clone().add(v(.27*w*cos(a+.92),-.012,.27*w*sin(a+.92))),parts[16].clone().add(v(w*.5*cos(a+1),0,w*.5*sin(a+1)))],[w*.082,w*.053,.001],tone(base,.62),8)
 }
 if(!small){
   // Patchy crustose lichen and lenticels follow the actual radius of the trunk.
   for(let k=0;k<39;k++){
     const a=tau*r(),y=.045+r()*(h-.11)
     for(let j=0;j<18;j++){
       const u=a+.13*(r()-.5),q=y+.13*(r()-.5),l=.002+.014*r()
       const [p]=shell(u,q)
       b.oval(p,l,l*(.22+.54*r()),l*.81,tone(j%3===0?0xbdb897:0x79795c,.65+.58*r()),4)
     }
   }
   for(let j=0;j<155;j++){
     const a=tau*r(),q=r()*h,l=.014+.18*r()
     const path=Array.from({length:8},(_,k)=>shell(a+(date?.016:.006)*sin(k*1.59+j),q+k*l/7)[0])
     if(q+l<h)b.tube(path,[.0003,.0018,.0028,.003,.0029,.0016,.001,.0002],date?0x35221c:0x594632,4)
   }
   for(let j=0;j<4;j++){
     const a=.78+j*2.4,q=(.18+.21*j)*h
     for(let l=0;l<5;l++)b.tube(ring(t=>shell(a+(.068+.018*l)*cos(t),q+(.026+l*.008)*sin(t))[0],21),.005,tone(l%2?0x635041:base,.6+l*.09),5)
   }
 }
 remove(parent,'bole')
 finish(parent,b,t.id,{},'bark')
}
function pomegranate(host,i){
 const b=new Relief(452+i),r=b.r
 const open=host.name==='split-pomegranate',s=.067+.013*r(),seed=r()*7
 const lips=Array.from({length:33},(_,k)=>[.08*sin(k*.48+seed)+.14*(r()-.5),.07*(r()-.5)])
 const point=(u,t,depth=0)=>{
   const a=t*PI,st=sin(a),ct=cos(a),[drift,rough]=lips[Math.round(t*32)]
   const gap=open?(.41+.095*sin(4*a+seed)+rough)*st**2.4:0
   const angle=gap+(tau-2*gap)*u+(open?drift*st:0)
   const radius=st*(1+.038*cos(angle*6)*st+.039*ct-.017*sin(9*a+angle*4))-depth*st
   return v(s*radius*sin(angle),s*(ct*(1-depth)*.98+.015*sin(3*angle)*st*st),s*radius*cos(angle))
 }
 const warm=0xf1ab4f,red=i%3===1?0x961827:0xb92b1b
 b.grid(52,32,(u,t)=>{
   const p=point(u,t),d=p.x/s,z=p.z/s
   const blush=.33-.49*d-.35*t+.15*sin(z*7+d*4+seed)+.078*r()+.1*cos(t*21+d*10)
   return [p,tone(mix(red,warm,blush),.75+.33*r()+.19*sin(t*PI)),u,t]
 })
 for(let j=0;j<(open?183:52);j++){
   const u=r(),t=.09+.78*r(),w=.00025+.00105*r()**2
   b.oval(point(u,t,-.003),w,w*.8,w,tone(r()<.52?0x7d281b:0xe8ad60,.68+.55*r()),3)
 }
 for(let j=0;j<7;j++){
   const a=j*tau/7,h=.14+.17*r()
   b.grid(6,6,(u,t)=>{
     const angle=a+(u-.5)*(1.1-.94*t),w=s*(.128+.105*t*t+.027*sin(PI*u))
     return [v(w*sin(angle),-s*(.91+t*h),w*cos(angle)),tone(0x863416,(.78+.33*r())*(1-t*.48))]
   })
 }
 loop(b,v(0,-.983*s,0),s*.124,.003,0x773318)
 if(open){
  const arils=new Relief(i+416)
  for(const side of [0,1]) b.grid(5,32,(u,t)=>[point(side,t,u*.192),tone(u<.2?0xe8ad62:0xffdd93,(.69+.27*r())*(1-.39*u))])
  skin(b,24,19,(a,q)=>[v(sin(a)*sin(q)*s*.87,cos(q)*s*.95,cos(a)*sin(q)*s*.845),tone(0xc58a53,.8+.18*r())])
  for(let j=-6;j<=6;j++){
    const t=.5+j*.041
    const left=point(1,t),right=point(0,t),w=right.x-left.x
    const count=max(1,Math.round(w/(s*.126)))
    for(let k=0;k<count;k++){
       const x=left.x+w*(k+.48+.17*(r()-.5))/count,y=left.y+.002*(r()-.5)
       const z=Math.sqrt(max(0,s*s-x*x-y*y))*(.91+r()*.043)
       const scale=.0041+.00117*r(), color=mix(0x8a071b,0xf13620,r()*.96)
       skin(arils,9,7,(a,q)=>{
         const f=sin(q)**.79
         return [v(x+scale*f*cos(a)*.92,y+scale*cos(q)*1.06,z+scale*f*sin(a)*1.32),tone(color,.7+.39*sin(q)+.34*cos(a)+.08*r())]
       })
    }
  }
  finish(host,arils,'arils'+i,{roughness:.235})
 }
 remove(host,'rind')
 finish(host,b,'rind'+i,{roughness:.49})
}
function dates(parent){
 const fruit=parent.getObjectByName('jujube-fruits')
 const {stems,centers,offsets}=parent.userData
 const b=new Relief(166),r=b.r
 for(const [i,p] of centers.entries()){
   offsets[i]=b.indices.length
   const w=.019+.006*r(),f=r()*tau
   b.tube([stems[i],p],.0017,0x786334,4)
   skin(b,12,10,(a,q)=>{
     const y=cos(q),width=w*sin(q)**.82*(1+.064*y+.026*sin(a*3+f))
     const t=i%5===0?.9:i%5===1?.43+.56*y+.105*cos(a*4+q*7):.05+.1*cos(f)
     return [p.clone().add(v(cos(a)*width,w*y*(1.35-.23*gauss(q/.29)),width*sin(a))),tone(mix(0x982216,0xb0c151,t),.72+.33*r()+.16*y)]
   })
   b.oval(p.clone().add(v(0,-1.312*w,0)),.003,.002,.003,0x624325,4)
 }
 // The action code keeps this BufferGeometry instance and removes one index range per fruit.
 const next=finish(parent,b,'dates',{roughness:.365})
 fruit.geometry.dispose()
 fruit.geometry.copy(next.geometry)
 fruit.material=next.material
 fruit.name=next.name
 next.removeFromParent()
}
function swing(host){
 const b=new Relief(400),r=b.r,drop=SWING.branchFrom-SWING.seatHeight
 for(const side of sides){
   const x=side*SWING.ropeGap/2
   for(const y of [-.13,-drop-.042]){
     for(let j=0;j<6;j++)loop(b,v(x,y-.016+j*.006,0),.021+.004*sin(j*.62),.0038,tone(j%2?0xb89459:0x89673e,.8+.32*r()),13)
     for(let j=0;j<24;j++){
       const a=tau*r(),k=v(x+.023*cos(a),y+.019*(r()-.5),.023*sin(a))
       b.tube([k,k.clone().add(v(.009*cos(a),-.013,.008*sin(a))),k.clone().add(v(.011*cos(a),-.016-.028*r(),.01*sin(a)))],[.0014,.00082,.00018],0xbaa474,4)
     }
   }
   for(let i=0;i<110;i++){
     const a=tau*r(),q=-.14-r()*(drop-.18)
     b.tube([v(x+.011*cos(a),q,.011*sin(a)),v(x+.016*cos(a),q+.007,.016*sin(a))],[.00056,.00013],0xb2956a,3)
   }
 }
 for(const side of sides)for(let i=0;i<74;i++){
   const x=.59*(r()-.5),l=.003+r()**3*.09,h=-drop+.05*(r()-.5)
   b.tube([v(x,h,side*.12),v(x*.61+(x<0?l:-l),h+.001,side*.1209)],[.00091,.00025],i%3?0x61412a:0xbc9364,3)
 }
 finish(host,b,'hemp',{roughness:.95})
}
export function orchard(root){
 root.updateMatrixWorld(true)
 for(const [i,t] of TREES.entries()){
   const tree=root.getObjectByName(t.id)
   bark(tree.getObjectByName('trunk'),t,i)
   const leaves=tree.getObjectByName('leaves-'+t.kind)
   const {position:p,color:c}=leaves.geometry.attributes
   for(let j=0;j<p.count;j+=6){
    const f=sin(j*2.23+p.getY(j)*2.6)
    for(let k=0;k<6;k++){
      const u=j+k
      c.setXYZ(u,c.getX(u)*(1.06+.33*f),c.getY(u)*(.88+.15*f),c.getZ(u)*(.79+.12*f))
      if(k===3||k===5)p.setY(u,p.getY(u)-PLANTING[t.kind].leaf*(.07+.062*f))
    }
   }
   leaves.geometry.computeVertexNormals()
   p.needsUpdate=c.needsUpdate=true
 }
 root.getObjectByName('pomegranate').getObjectByName('canopy').children.filter(o=>o.name==='split-pomegranate'||o.name==='pomegranate-fruit').forEach(pomegranate)
 dates(root.getObjectByName('dates'))
 swing(root.getObjectByName('swing-pivot'))
}
