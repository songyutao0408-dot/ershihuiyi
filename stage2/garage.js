import {CatmullRomCurve3} from 'three'
import {front} from '../stage1/relief.js'
import {Relief,tone,v,sin,cos,PI,tau,clamp,gauss,abs,max,mix,ring,sides,loop,skin,finish} from './form.js'
const F=front(0,0,0)
const circle=(b,x,y,z,r,w,c,n=32)=>b.tube(ring(a=>v(x+r*cos(a),y+r*sin(a),z),n),w,c,6)
function rivet(b,x,y,z,s,d){
 b.tube([v(x,y,z),v(x,y,z+s*d*.49),v(x,y,z+s*d*.62),v(x,y,z+s*d*.63)],[d,d,d*.86,.0001],0x7d7567,6)
 circle(b,x,y,z+s*.001,d*1.25,.0018,0x48382a,12)
}
function roadster(host){
 const m=new Relief(641),trim=new Relief(51),hide=new Relief(403),r=m.r
 const y=.3556
 for(const s of sides){
   const x=s*.55
   for(const d of sides){
     circle(m,x,y,d*.04,.029,.0024,0x766756,36)
     circle(m,x,y,d*.016,.309,.0022,0x978b75,64)
     circle(trim,x,y,d*.021,.332,.0013,0x43362a,80)
     rivet(m,x,y,d*.083,d,.012)
     const n=d>0?1:0
     for(let i=n;i<36;i+=2){
       const a=tau*i/36,angle=a+(i%4<2?.89:-.89)
       const hook=v(x+.029*cos(angle),y+.029*sin(angle),.037*d)
       m.oval(hook,.0035,.0035,.004,0x827864,5)
       m.tube([v(x+.288*cos(a),y+.288*sin(a),d*.002),v(x+.303*cos(a),y+.303*sin(a),d*.001)],[.0027,.0039],0x857253,6)
     }
     for(let j=0;j<147;j++){
       const a=r()*tau,w=.327+.018*r()
       trim.spot(F,x+w*cos(a),y+w*sin(a),d*.022,.001+.004*r(),.001+.003*r(),tone(0x71573e,.56+.45*r()),5)
     }
     for(let j=0;j<4;j++){
       const a=(s>0?1.06:.72)+j*.54
       m.oval(v(x+.378*cos(a),y+.378*sin(a),d*.018),.004,.004,.004,0x847461,5)
     }
     const z=d*.268
     for(let j=0;j<18;j++)m.tube(ring(a=>v(.163+j*.0068,1.091+j*.00028+.017*cos(a),z+.017*sin(a)),14),.00088,0x46362c,4)
     rivet(m,.329,1.068,d*.267,d,.006)
   }
 }
 // Tensioned saddle leather with a lowered seating area, curled welt and stitched lip.
 const profile=[[-.385,.018,.013],[-.367,.071,.026],[-.322,.097,.031],[-.281,.091,.032],[-.234,.064,.027],[-.186,.038,.021],[-.122,.031,.018],[-.097,.009,.012]]
 const axis=new CatmullRomCurve3(profile.map(p=>v(...p)))
 const surface=(t,u)=>{
   const {x,y:w,z:h}=axis.getPoint(t)
   const d=2*u-1
   const top=Math.sqrt(max(0,1-d*d))
   const y=1.069+h*top-.006*sin(t*3.36)+.004*d*d+.0011*sin(128*t+sin(d*7))*d**4
   return v(x,y,d*(w+.003))
 }
 hide.grid(28,78,(u,t)=>{
   const q=surface(t,u),a=abs(2*u-1),edge=.08+.38*a**4+.15*sin(t*71)*a**3
   return [q,tone(mix(0x201c18,0x956442,edge),.65+.48*r()),u,t]
 })
 for(const d of sides){
   const path=Array.from({length:66},(_,i)=>surface(i/65,(d+1)/2))
   trim.tube(path,.0023,0x5b4132,6)
   for(let i=1;i<42;i++)trim.tube([surface(i/43,.5+.475*d),surface((i+.61)/43,.5+.475*d)],.00077,0xbb9268,4)
   for(const t of [.146,.263,.37,.86]){
     const p=surface(t,.5+.494*d)
     rivet(m,p.x,p.y,p.z,d,.004)
   }
   circle(m,-.31,1.018,d*.056,.013,.0025,0x74543b,14)
   m.tube([v(-.837,.788,d*.075),v(-.826,.817,d*.075),v(-.799,.83,d*.075)],.0041,0x918273,7)
 }
 for(let j=0;j<160;j++){
   const x=-.55+.589*r(),z=.309+(r()-.56)*(.073+.069*(x+.54))
   trim.spot(F,x,z,.114,.001+.009*r()**3,.0006+.002*r(),j%3?0x5c442e:0xa18e76,5)
 }
 for(const [x,q] of [[-.545,.356],[-.198,.918],[.415,.777],[-.039,.307]]){
   for(const side of sides)circle(m,x,q,side*.021,.022,.0022,0x907144,25)
 }
 for(let i=0;i<4;i++)loop(m,v(.353,1.129+i*.003,.249),.033,.0012,i%2?0xaa9e82:0x5e543e)
 m.oval(v(.353,1.158,.249),.006,.003,.006,0x7e715a)
 // Clamp the front lamp to the fork and give its pressed glass a fluted face.
 m.tube([v(.426,.786,0),v(.461,.779,0),v(.466,.817,0)],.006,0x766957,7)
 for(let i=-6;i<=6;i++){
    const z=.006*i,a=Math.sqrt(.044**2-z*z)
    m.tube(Array.from({length:11},(_,j)=>v(.533+.009*Math.sqrt(max(0,1-(z*z+a*a*(j/5-1)**2)/.044**2)),.816+a*(j/5-1),z)),.00092,0xcfc2a7,4)
 }
 finish(host,m,'bike-metal',{roughness:.4,metalness:.57},'oxide')
 finish(host,trim,'bike-wear',{roughness:.76})
 finish(host,hide,'bike-seat',{roughness:.59},'oil')
}
function truck(host){
 const b=new Relief(165),t=new Relief(27),c=new Relief(43),r=b.r
 for(const [x,z,R,W] of [[-1.1,-.591,.355,.208],[-1.1,.591,.355,.208],[1.715,0,.31,.165]]){
   const f=R-W*.47-.004
   for(const d of sides){
     const h=z+d*W*.39,hub=R-W*.47*1.68
     const face=(a,l,o)=>v(x+l*cos(a),R+l*sin(a),h+d*o)
     for(let k=0;k<6;k++){
       const a=k*PI/3
       const p=face(a,hub*.42,.039)
       rivet(b,p.x,p.y,p.z,d,.011)
       const q=face(a+.52,hub*.753,.002)
       c.oval(q,.033,.033,.005,0x382f25,10)
       circle(b,q.x,q.y,q.z+d*.002,.032,.0031,0x918572)
     }
     for(let j=0;j<360;j++){
       const a=tau*r(),l=f+(r()-.5)*W*.6
       const u=.545*W*Math.sqrt(max(0,1-((l-f)/(W*.47))**2))
       const dz=z+d*(u+.0008)
       t.spot(F,x+l*cos(a),R+l*sin(a),dz,.002+.011*r()**2,.001+.008*r(),tone(0x816244,.48+.55*r()),5)
     }
     circle(t,x,R,z+d*W*.54,f,.0033,0x433d31,71)
     for(let i=0;i<88;i++){
       const a=tau*i/88
       const edge=face(a,f,.15*W)
       t.tube([edge,face(a+.023,f+.19*W,.118*W),face(a+.05,f+.34*W,-.012*W)],[.002,.0038,.0041],tone(0x473825,.69+.44*r()),4)
     }
   }
 }
 for(const d of sides){
   const S=(x,y,z)=>v(x,y,z*d)
   // Bent top rails, latch pins with keepers, pressed ribs and rope hooks at the bed.
   for(const x of [-1.85,-1.475,-.93,-.38,.016]){
     if(x!==-1.85&&x!==.016){
       for(const side of sides)b.block(S,x+side*.023,1.033,.75,.013,.395,.02,0x32558a)
       b.block(S,x,1.033,.755,.04,.395,.021,0x3d6fa4)
       for(const y of [.858,1.205])rivet(b,x,y,d*.756,d,.009)
     }
     b.tube([S(x-.043,.784,.754),S(x-.032,.726,.781),S(x,.714,.788),S(x+.032,.726,.781),S(x+.043,.784,.754)],.006,0x4f4637,6)
   }
   for(const x of [-2.03,.17]){
     b.tube([S(x,1.086,.774),S(x,1.18,.774),S(x+.047,1.18,.774)],.009,0x816349,8)
     circle(b,x,1.116,d*.783,.023,.0037,0x74654e,18)
     for(const y of [1.103,1.154])rivet(b,x,y,d*.768,d,.0067)
   }
   for(let i=0;i<1050;i++){
     const x=-2.05+r()*2.24,y=r()<.46?.776+r()*.035:1.238+r()*.035
     if(sin(28*x+12*y)+cos(56*x)<.14)continue
     t.spot(S,x,y,.748,.002+.019*r()**3,.001+.006*r(),r()<.66?0x83452a:0xaa8462,6)
   }
   // Seam piping, individual stitches and cushion folds.
   for(let j=0;j<2;j++){
     const x=j?.738:.344
     c.tube([v(x,1.014,-.62),v(x,1.014,.62)],.0051,0x594033,6)
     for(let k=0;k<86;k++)c.tube([v(x,1.037,-.578+.0134*k),v(x,1.037,-.57+.0134*k)],.001,0x8b6846,4)
   }
   const z=.622*d
   c.tube([v(.349,1.01,z),v(.722,1.01,z)],.0042,0x614438,6)
   for(let i=0;i<13;i++){
     const x=.365+.029*i
     c.tube([v(x,.941,z),v(x+.008,.974,z),v(x+.002,.998,z)],.0013,0x503c2e,4)
   }
 }
 for(let i=0;i<45;i++){
    const x=.324+.0098*i
    b.tube([v(x,.426,.577),v(x,.885,.577)],.0017,i%7?0x554734:0x80725a,4)
 }
 for(const x of [.307,.775])for(let j=0;j<4;j++)rivet(b,x,.426+.156*j,.589,1,.009)
 for(const x of [-1.93,-.05]){
    b.tube([v(x,.641,-.63),v(x,.641,.63)],.041,0x4d4334,6)
    for(const z of [-.56,.56]){
       b.tube([v(x,.635,z),v(x+.134,.714,z)],.019,0x6f5640,6)
    }
 }
 for(let i=0;i<165;i++){
    const x=-1.97+2.02*r(),z=1.31*(r()-.5),l=.04+.21*r()
    t.tube([v(x,.806,z),v(x+.46*l,.807,z+.004),v(Math.min(.136,x+l),.806,z+.004)],[.0005,.002+r()*.002,.0004],i%2?0x7a7261:0x6b412b,4)
 }
 finish(host,b,'truck-steel',{roughness:.66,metalness:.23},'oxide')
 finish(host,t,'truck-dust',{roughness:.93})
 finish(host,c,'truck-seat',{roughness:.61},'oil')
}
export function garage(root){
 roadster(root.getObjectByName('bicycle'))
 truck(root.getObjectByName('tricycle'))
}
