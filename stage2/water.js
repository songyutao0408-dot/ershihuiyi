import {WELL,PLANTING,WATER_VAT} from '../src/layout.js'
import {front} from '../stage1/relief.js'
import {Relief,tone,v,sin,cos,PI,tau,clamp,gauss,abs,max,mix,ring,sides,loop,skin,finish} from './form.js'

function scoop(pump){
 const b=new Relief(1331),r=b.r
 const A=.67
 const F=(x,y,z)=>v(WELL.x+.324+x*cos(A)+z*sin(A),.203+y,WELL.z+.207+z*cos(A)-x*sin(A))
 const point=(u,t)=>{
    const z=.113-.366*t
    const w=.112*gauss((t-.301)/.258)+.033*gauss((t-.944)/.18)
    const radius=w*clamp(5.5*t)**.41*clamp((1-t)*13)**.44*(.992+.032*cos(u*9+t*3)+.027*cos(3*u+t*6))
    const x=radius*cos(u)+.021*t*t*t
    const y=.87*radius*sin(u)+.007+.004*cos(17*t)+.021*t**4
    return F(x,y,z)
 }
 b.grid(48,84,(u,t)=>{
   const a=u*PI, stain=.245+.15*sin(14*a+t*23)+.09*cos(34*a-t*9)+.16*r()+.35*gauss((t-.69)/.12)
   return [point(a,t),tone(mix(0xe6a549,0x875223,stain),.89+.15*r()+.12*sin(a)),u,t]
 })
 for(let j=0;j<440;j++){
   const p=point(r()*PI,r()),d=.00054+r()**4*.0028
   b.oval(p,d,d*.79,d,tone(j%3?0x85502b:0xf0c277,.76+.39*r()),4)
 }
 for(const a of [0,PI]){
   const edge=Array.from({length:63},(_,i)=>point(a,i/62))
   b.tube(edge,.0031,0xcd9646,6)
 }
 const end=point(1,1)
 b.tube([end,end.clone().add(v(.003,.018,-.008)),end.clone().add(v(.012,.023,-.016))],[.011,.007,.004],0x675130,7)
 finish(pump,b,'calabash',{roughness:.61},'oil')
}
function zinc(pump){
 const b=new Relief(86),r=b.r
 const {x,z}=WELL.bucket,y=WELL.platform.height
 const {rim,bucketHeight:h}=PLANTING.pump
 const P=(a,t,d=0)=>{
   const R=.11+(rim-.11)*t+.0012*sin(11*a+t*4)+.0007*cos(18*a-t*6)-.004*gauss((a-.83)/.22)*gauss((t-.56)/.18)+d
   return v(x+cos(a)*R,y+.004+(h-.004)*t,z+sin(a)*R)
 }
 for(const d of [0,-.003])b.grid(108,63,(u,t)=>{
   const a=u*tau,f=.57+.25*r()+.114*sin(7*a+t*3)+.13*cos(41*a+cos(t*16))+.17*cos(t*36+sin(18*a))
   const rust=.63*gauss(t/.075)+.185*sin(23*a)*gauss(t/.19)+.33*gauss((t-.986)/.024)
   return [P(a,t,d),tone(mix(0xb0b5b0,0x804927,rust),f*(d&&t<.55?.44:1)),u,t]
 })
 for(let j=0;j<6;j++){
   const a=.3+.003*j,pts=Array.from({length:32},(_,i)=>P(a,i/31,.0023))
   b.tube(pts,.0013,j<2?0x6a6054:0xafada3,5)
 }
 for(let j=0;j<360;j++){
   const a=r()*tau,t=j%4?r()**3*.2:1-r()**2*.061
   const w=.0004+r()**2*.0027
   b.oval(P(a,t,.00024),w,w*.68,w,tone(j%3?0x825436:0xa89981,.76+.44*r()),3)
 }
 for(const t of [.027,.83,.975])b.tube(ring(a=>P(a,t,.0008),68),.0018,0x696e68,6)
 finish(pump,b,'zinc',{roughness:.46,metalness:.51},'oxide')
}
function ironwork(pump){
 const b=new Relief(301),r=b.r
 const {x,z,platform:{height:y}}=WELL
 const P=(a,h,w)=>v(x+w*cos(a),y+h,z-PLANTING.pump.setback+w*sin(a))
 for(const a of [0,PI,PI*1.5,PI*.5]){
   const edges=[P(a,.034,.13),P(a,.057,.12),P(a,.135,.079),P(a,.218,.078)]
   b.tube(edges,[.013,.016,.009,.003],0x31473b,9)
 }
 for(const h of [.153,.61]){
   loop(b,P(0,h,0),h<.2?.079:.076,.0043,0x31453c,36)
   loop(b,P(0,h-.004,0),h<.2?.078:.075,.0026,0x65452b,36)
 }
 for(let i=0;i<800;i++){
   const h=.145+.48*r(),a=r()*tau
   const streak=sin(9*a+8*h)+.6*cos(35*a-31*h)
   if(streak<.63&&r()<.68)continue
   const d=.0006+.0051*r()**3
   b.oval(P(a,h,.0786-.0085*(h-.13)),d,d*(1+.81*r()),d,tone(i%3?0x744321:0xb27540,.66+.43*r()),4)
 }
 for(const side of sides){
   const x0=1.504
   b.tube([v(x0,1.096,-.88+side*.055),v(x0,1.096,-.88+side*.063)],.025,0x77604a,6)
 }
 loop(b,v(x,.682,-.6),.035,.0032,0x916446)
 finish(pump,b,'casting',{roughness:.65,metalness:.31},'oxide')
 const handle=pump.getObjectByName('pump-handle'),g=new Relief(475)
 for(let i=0;i<8;i++){
   g.tube(ring(a=>v(.824+.024*i,.0228*cos(a),.0228*sin(a)),16),.0015,i%7===0?0x463424:0x918164,5)
 }
 for(let i=0;i<88;i++){
   const x=.11+.689*r()
   g.oval(v(x,.019,.013),r()*.004+.0002,.0017,.0018,i%4?0x87562e:0xa39986,3)
 }
 finish(handle,g,'grip',{roughness:.32,metalness:.58},'oxide')
}
function plinth(pump){
 const b=new Relief(427),r=b.r
 const {x,z,platform:p}=WELL
 for(let i=0;i<4;i++){
   const side=i%2?p.depth:p.width,d=(i%2?p.width:p.depth)/2,F=front(x,0,z,i*PI/2)
   for(let j=0;j<2;j++){
     const n=4+j
     const pitch=(side-.04)/n
     for(let k=0;k<n;k++)b.block(F,(k-(n-1)/2)*pitch,.032+.065*j,d-.013,pitch-.005,.059,.035,tone(0x956147,.68+.42*r()),.004)
   }
   for(let j=0;j<124;j++){
     const a=(side-.01)*(r()-.5)
     b.spot(F,a,.139+r()*.052,d+.001,.001+.005*r(),.001+.005*r(),j%3?0x65503a:0xa59785,6)
   }
 }
 for(let j=0;j<430;j++){
   const a=r()*tau,w=.14+.33*r()
   const P=v(x+w*cos(a),.2,z+.03+w*.78*sin(a))
   b.oval(P,.001+.007*r(),.0016,.001+.005*r(),j%4?0x695646:0xbfb29a,4)
 }
 finish(pump,b,'brick',{roughness:.96},'lime')
}
function vessel(parent){
 const b=new Relief(873),clay=new Relief(703),r=b.r
 const {height:h,bellyRadius:W}=WATER_VAT
 const profile=[[.27,0],[.275,.05],[.305,.103],[.354,.181],[.39,.28],[.422,.41],[W,.52],[.424,.61],[.404,.683],[.37,.763],[.343,.793],[.346,.811],[.365,.815],[.372,.825],[.373,.849],[.365,h],[.332,h],[.317,.85],[.319,.81],[.346,.737],[.385,.65],[.388,.48],[.247,.041]]
 const form=(w,y,a)=>v(cos(a)*w,y,sin(a)*w)
 // Throwing grooves turn around the belly and the dark glaze ends in uneven runs.
 const shade=(a,y)=>.84+.12*cos(7*a+y*3)+.064*sin(a*33-y)+.078*r()+.13*cos(221*y+sin(a*2))
 const boundary=a=>.299+.014*sin(3*a)+.011*cos(6*a)+.005*sin(29*a)-.051*max(0,cos(21*a))**17
 const radius=(w,a,y)=>w*(1+.007*sin(4*a)+.003*cos(7*a+y))+.0013*cos(221*y+sin(a*2))
 for(let j=0;j<profile.length-1;j++){
   const [w0,y0]=profile[j],[w1,y1]=profile[j+1],earth=j<4
   const n=1+Math.ceil(abs(y1-y0)*134)
   ;(earth?clay:b).grid(156,n,(u,t)=>{
     const a=tau*u,weight=j===3?t:j===4?1-t:0,delta=weight*(boundary(a)-.28)
     const y=y0+t*(y1-y0)+delta,w=radius(w0+t*(w1-w0)+delta*.3,a,y)
     const worn=gauss((y-.852)/.018)*max(0,cos(6*a))*.56
     const col=earth?mix(0xb0764e,0x58412f,gauss(y/.086)):mix(0x421e10,0x965933,worn+.15*cos(17*a))
     return [form(w,y,a),tone(col,shade(a,y)*(j>16?.67:1)),u*2,y]
   })
 }
 for(let j=0;j<600;j++){
   const a=tau*r(),y=r()*.145,d=.001+r()**3*.006
   const w=y<.05?.27+y*.1:y<.103?.275+.566*(y-.05):.305+.628*(y-.103)
   clay.oval(form(radius(w,a,y),y,a),d,d*.68,d,tone(j%4?0x694132:0xd48d5e,.68+.46*r()),3)
 }
 for(let j=0;j<100;j++){
   const a=tau*r(),w=.334+r()*.029
   b.oval(form(w,h,a),.001+.003*r(),.0017,.003,j%4?0x955e33:0xcd9261,4)
 }
 finish(parent,b,'glaze',{roughness:.27,metalness:.04})
 finish(parent,clay,'pottery',{},'lime')
 const board=new Relief(93)
 for(const [i,lid] of parent.children.filter(o=>o.name==='half-lid').entries()){
   const cover=new Relief(13+i)
   for(let k=0;k<7;k++){
      const x0=-.373+.373*k/7
      const c=tone(0x81603f,.78+.34*r())
      const loc=(u,t,y)=>{
        const x=x0+.0013+u*(.373/7-.0026)
        return v(x,y,(2*t-1)*Math.sqrt(.373**2-x*x))
      }
      for(const y of [0,.027])cover.grid(7,23,(u,t)=>{
        const p=loc(u,t,y)
        p.y+=.00095*cos(46*u+sin(t*6))
        return [p,tone(c,.78+.15*r()+.19*sin(31*u+sin(t*5))),p.x*3,p.z]
      })
      for(const edge of [0,1]){
        cover.grid(14,1,(t,v0)=>[loc(edge,t,.027*v0),tone(c,.49)])
        cover.grid(7,1,(u,v0)=>[loc(u,edge,.027*v0),tone(c,.63)])
      }
   }
   for(const s of sides)for(let j=0;j<3;j++){
      const x=-.266+.099*j,z=s*.16
      cover.tube([v(x,.05,z),v(x,.055,z)],.006,0x392c23,8)
      cover.oval(v(x,.055,z),.006,.001,.006,0x856141,6)
   }
   finish(lid,cover,'lid'+i,{},'oil')
 }
 board.tube(ring(a=>v(.322*cos(a),.7675,.322*sin(a)),68),.00088,0x7d8475,4)
 finish(parent,board,'meniscus',{roughness:.16})
}
export function waterWork(root){
 const pump=root.getObjectByName('pump'),vat=root.getObjectByName('vat')
 const g=pump.getObjectByName('gourd')
 for(const o of [g,pump.getObjectByName('zinc-bucket')?.children[0],...vat.children.filter(o=>o.userData.solid),...vat.children.filter(o=>o.name==='half-lid').map(o=>o.children[0])]){
    if(o)o.removeFromParent()
 }
 scoop(pump); zinc(pump);ironwork(pump);plinth(pump);vessel(vat)
}
