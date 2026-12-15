import {KITCHEN as K, GATE, DETAIL, MODEL, EARTH_WALLS} from '../src/layout.js'
import {Relief,front,tone,v,PI,sin,cos,gauss,abs,min,max,clamp} from './relief.js'
import {joinery} from './north.js'

// Shallow forks split out of the wider rammed-earth fissures.
function check(b,F,u,y,d,span,c,radius=.0025){
 const r=b.r
 for(let i=0;i<10;i++){
   const x=u+(r()-.47)*span*.129,h=y-span*(.06+r()*.066)
   b.line(F,c,[radius*(1-i*.08),radius*(.93-i*.08)],[u,y,d],[x,h,d])
   if(i===3||i===6)b.line(F,c,[radius*.6,.00055],[x,h,d],[x+(i===3?1:-1)*span*.085,h-span*.068])
   u=x;y=h
 }
}
function kitchen(s){
 const a=new Relief(401),roof=new Relief(12),iron=new Relief(35),film=new Relief(22),r=a.r
 const F=front(K.rect.x1,0,0,PI/2)
 for(const o of [K.door,...K.windows])joinery(front(-4.5,K.floor+(o.sill||0),o.z,PI/2),o,true,a,iron,film)
 // Exposed lime and straw plaster. Torn lips have thickness and a shaded return.
 for(const [u,h,len,depth] of [[-2.97,1.8,1.91,.085],[-1.14,1.79,.88,.12],[1.35,1.84,.63,.102],[-.19,1.58,.49,.094],[-1.052,.49,1.44,.07],[-2.96,.866,.79,.12]]){
   const n=Math.floor(len*76)
   const lips=Array.from({length:n+1},(_,j)=>h+depth*(.26*sin(11*j/n)+.23*cos(42*j/n)+.33*r()-.54))
   a.grid(n,4,(t,q,i,j)=>{
      const x=u+t*len,y=lips[i]*(1-q)+(h+.061)*q
      return [F(x,y,[.01,.024,.025,.023,.013][j]+.001*r()),tone(0xb9a38a,(.86+.25*r())*[.46,.7,1.05,1,.98][j]),x,y]
   })
   for(let i=0;i<n*2;i++){
     const x=u+r()*len
     a.spot(F,x,h+.011+r()*.04,.025,.001+.006*r(),.001+.003*r(),r()<.45?0x91816e:0xdac4a5,5)
   }
 }
 for(const [x,h,l] of [[-.63,2.135,.31],[1.59,2.14,.62],[-2.73,1.65,.48],[-.021,1.993,.24],[-.43,.96,.42]])check(a,F,x,h,.021,l,0x665443)
 for(let i=0;i<730;i++){
   const x=r()*4.95-2.98
   if(x>.32&&x<1.28)continue
   const y=.015+.22*r()**2
   a.spot(F,x,y,.010,.001+.009*r(),.001+.005*r(),r()<.36?0xceb48e:0x745642,5)
 }
 // Break the slab silhouette with a projecting drip and patches of damp moss.
 for(const [E,l] of [[front(-4.37,0,.5,PI/2),5.26],[front(-6,0,3.13),3.26],[front(-6,0,-2.13,PI),3.26],[front(-7.63,0,.5,-PI/2),5.26]]){
   roof.grid(Math.round(l*50),8,(u,t)=>{
     const x=(u-.5)*l
     const f=.67+.26*r()+.14*sin(11*x+t)+.24*t
     return [E(x,2.153+t*.145+.003*cos(x*26),.008+.003*r()+.006*gauss((t-.78)/.24)),tone(0x85755f,f),x,t*.14]
   })
   for(let i=0;i<500;i++){
     const x=(r()-.5)*l
     if(sin(9*x)+cos(15*x)<.2)continue
     roof.spot(E,x,2.285-.034*r(),.018,.004+.018*r(),.002+.008*r(),r()<.4?0x776939:0x575334)
   }
   roof.block(E,0,2.17,.021,l,.016,.029,0x534a39)
 }
 const {x,z,size}=K.chimney
 for(let i=0;i<4;i++){
   const C=front(x,0,z,i*PI/2)
   for(let row=0;row<13;row++){
      const ends=row%2?[-.25,-.125,.125,.25]:[-.25,0,.25]
      for(let j=1;j<ends.length;j++){
        const w=ends[j]-ends[j-1],u=(ends[j]+ends[j-1])/2
        roof.block(C,u,2.337+row*.073,.258,w-.007,.068,.014,tone(0xb17961,(.83+r()*.37)*(1-.73*(row/13)**3)))
      }
   }
   roof.block(C,0,3.369,.288,.576,.07,.11,0x443930)
   for(let j=0;j<2;j++)roof.block(C,(j-.5)*.258,3.408,.267,.253,.027,.091,tone(0x43342a,.8+.4*r()))
   for(let j=0;j<55;j++)roof.spot(C,r()*.51-.255,3.38-.041*r(),.289,r()*.013,r()*.016,0x282320)
 }
 a.flush(s,'kitchen-finish')
 iron.flush(s,'kitchen-iron',{roughness:.62,metalness:.45})
 film.flush(s,'kitchen-film',{roughness:.79,transparent:true,opacity:.38,depthWrite:false})
 roof.flush(s,'kitchen-coping')
}
function gate(s){
 const b=new Relief(512),r=b.r
 const L=(GATE.z1-GATE.z0)*.5
 for(const dir of [-1,1]){
   const F=front(GATE.x,0,dir===1?GATE.z0:GATE.z1,PI/2+dir*MODEL.gateLeaf.angle)
   for(const side of [1,-1]){
     const S=(x,y,d)=>F(-dir*x,y,side*d)
     for(const h of [.19,.96,1.14,1.83]){
       b.block(S,.108,h,.047,.22,.081,.019,0x463129)
       for(const x of [.033,.155,.202])b.dome(S,x,h,.048,.009,0xa97546)
     }
     for(let i=0;i<=7;i++){
       const x=.013+(L-.026)*i/7
       for(const y of [1.14,1.83]){
         b.dome(S,x,y,.042,.009,0x9b6137)
         b.block(S,x,y+.035,.026,.041,.023,.023,0x374a40)
       }
     }
     b.block(S,L*.47,.052,.019,L*.94,.076,.018,0x3b4741)
     for(let i=0;i<440;i++){
       const x=r()*(L-.016),y=.018+1.096*r()**2
       if(sin(x*27+cos(y*35))+cos(26*y)<.72&&y>.145)continue
       b.spot(S,x,y,y<.09?.021:.016,.005+.019*r(),.004+.014*r(),r()<.4?0x954827:0x653b28)
     }
     for(let j=0;j<9;j++)b.dome(S,(j+.5)*L/9,.05,.022,.008,0x78543c)
   }
   for(const h of [.25,1.55]){
     b.line(F,0x382820,.026,[0,h-.13,0],[0,h+.13,0])
     for(const y of [h-.105,h+.105]){
       b.line(F,0x785138,.037,[0,y-.021,0],[0,y+.021,0])
       b.tube([F(0,y,0),v(GATE.x,y,(dir===1?GATE.z0:GATE.z1)-dir*.14)],.02,0x483429,9)
     }
   }
 }
 b.flush(s,'gate-hardware',{roughness:.76,metalness:.31})
}
function walls(s){
 for(const {id,rect:q} of EARTH_WALLS){
   const b=new Relief(100+id.length),r=b.r
   const east=id==='east',south=id==='south'
   const F=south?front(0,0,8.6,PI):front(east?q.x0:q.x1,0,(q.z1+q.z0)/2,east?-PI/2:PI/2)
   const l=south?15:q.z1-q.z0
   for(let i=0;i<l*2;i++){
      const x=(r()-.5)*(l-.22)
      const h=.3+r()**2*1.47
      const pts=Array.from({length:17},(_,i)=>x+.02*sin(i*.42+x*7)+.014*r())
      b.grid(6,16,(u,t,j,k)=>{
        const w=(.023+.026*r())*(1.2-t*.76)
        const f=sin(u*PI)
        return [F(pts[k]+(u-.5)*w*2,2.185-t*h,.009+.021*f+.005*r()),tone(0x91633d,.72+.11*cos(u*PI*2)+.33*r()+t*.24)]
      })
      if(i%2===0)check(b,F,x,2.195,.03,h*.54,0x765033)
   }
   b.flush(s,'wall-'+id+'-runnels')
 }
}
function small(s){
 const b=new Relief(803),r=b.r
 // Set grout strips just proud of the original hand-painted 11 × 8 mural.
 const W=front(-3.45,0,6.5,-PI/2)
 for(let i=0;i<=11;i++)b.block(W,(i-5.5)*.2,1.24,.032,.003,1.601,.004,0xd6cdb7,.0006)
 for(let i=0;i<=8;i++)b.block(W,0,.44+i*.2,.032,2.2,.003,.004,0xd6cdb7,.0006)
 for(const side of [-1,1]){
    b.block(W,1.128*side,1.24,.036,.037,1.68,.041,0xb1a690)
    b.block(W,0,1.24+.82*side,.036,2.218,.04,.039,0xbeb39b)
 }
 for(let i=0;i<106;i++)b.spot(W,(r()-.5)*2.55,2.32+r()*.076,.072,r()*.014,r()*.006,0x7f7666)
 b.flush(s,'screen-grout')
 const a=new Relief(15),A=front(1.5,.45,-4)
 for(const side of [-1,1]){
    a.block(A,.278*side,.664,.231,.058,.588,.019,0x9c8167)
    for(const y of [.4,.95])a.block(A,side*.278,y,.247,.084,.031,.068,0x80664c)
 }
 a.block(A,0,.336,.346,.683,.019,.045,0x80674d)
 a.block(A,0,.997,.346,.684,.021,.032,0x625040)
 for(let i=0;i<125;i++){
   const t=r()*PI*2,w=.061*Math.sqrt(r())
   a.oval(A(w*cos(t),.496+.003*r(),.246+w*sin(t)),.002,.002,.003,i%4?0x8c7964:0x413933,4)
 }
 for(let j=0;j<=10;j++){
    const u=(j-5)*.07
    a.line(A,0x393733,.004,[u-.018,1.023,.36],[u,1.042,.366],[u+.018,1.023,.36])
 }
 a.flush(s,'north-shrine')
 const p=new Relief(303),T=front(5.1,0,4.15,-PI/2)
 // Wicket crosspieces, hinge straps and nail heads face into the yard.
 for(const h of [.22,.78]){
   p.block(T,0,h,-.093,.707,.069,.042,0x815335)
   p.block(T,-.289,h,-.089,.153,.043,.009,0x4e3e2d)
   for(let j=0;j<6;j++)p.dome(T,(j-2.5)*.7/6,h,-.087,.009,0x68503b)
   p.line(T,0x493227,.013,[-.353,h-.069,-.096],[-.353,h+.069,-.096])
 }
 p.line(T,0x77543c,.019,[-.317,.244,-.109],[.31,.757,-.109])
 p.block(T,.295,.69,-.065,.156,.027,.044,0x624f3b)
 p.flush(s,'pigpen-latch')
 const q=new Relief(612),U=front(5.1,0,6.3,-PI/2)
 for(const [lo,hi] of [[-.7,-.35],[.35,2.3]]){
    const n=Math.ceil((hi-lo)/.123)
    for(let j=0;j<n;j++)q.block(U,lo+(hi-lo)*(j+.5)/n,1.271,.013,(hi-lo)/n-.005,.058,.244,tone(0xb78873,.73+.44*r()))
 }
 for(const side of [-1,1]){
   const R=front(5.22,0,6.3+side*.35,side===1?PI:0)
   for(let i=0;i<17;i++)q.block(R,0,.038+.075*i,.006,.237,.069,.015,tone(0xc08a74,.74+.39*r()))
 }
 q.flush(s,'toilet-brick')
}
export function outbuildings(s){kitchen(s);gate(s);walls(s);small(s)}
