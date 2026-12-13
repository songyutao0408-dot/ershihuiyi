(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const wc="187",cr={ROTATE:0,DOLLY:1,PAN:2},ar={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_f=0,v0=1,vf=2,kr=1,Mf=2,Ur=3,Is=0,yn=1,an=2,vn=0,Hr=1,M0=2,S0=3,y0=4,Yh=5,mi=100,Sf=101,yf=102,bf=103,wf=104,Or=200,Ef=201,Tf=202,Af=203,$h=204,Zh=205,Dl=206,Rf=207,Ll=208,Cf=209,Pf=210,Df=211,Lf=212,If=213,Nf=214,Il=0,Nl=1,Ul=2,Yr=3,Ol=4,zl=5,Fl=6,Bl=7,Kh=0,Uf=1,Of=2,Oi=0,Ec=1,Tc=2,Ac=3,Ea=4,Rc=5,Cc=6,Pc=7,Jh=300,dr=301,$r=302,Wa=303,Xa=304,is=1e3,Ii=1001,kl=1002,Ze=1003,zf=1004,go=1005,Rn=1006,qa=1007,Ji=1008,Tn=1009,jh=1010,Qh=1011,Zr=1012,Dc=1013,vi=1014,Kn=1015,Pn=1016,Lc=1017,Ic=1018,Ns=1020,tu=35902,eu=35899,nu=1021,iu=1022,Jn=1023,ss=1026,Ni=1027,Nc=1028,Uc=1029,Us=1030,Oc=1031,zc=1033,Qo=33776,ta=33777,ea=33778,na=33779,Hl=35840,Gl=35841,Vl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,$l=37488,Zl=37489,ua=37490,Kl=37491,Jl=37808,jl=37809,Ql=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,lc=37819,cc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,fa=36285,gc=36286,Ff=3200,da=0,Bf=1,Zi="",dn="srgb",pa="srgb-linear",ma="linear",Me="srgb",Ya=7680,kf=519,Hf=512,Gf=513,Vf=514,su=515,Wf=516,Xf=517,ru=518,ou=519,au=35044,b0="300 es",jn=2e3,Kr=2001;function qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yf(){const i=Jr("canvas");return i.style.display="block",i}const w0={};function ga(...i){const t="THREE."+i.shift();console.log(t,...i)}function lu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=lu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=lu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ia(...i){const t=i.join(" ");t in w0||(w0[t]=!0,Kt(...i))}function $f(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Zf={[Il]:Il,[Ul]:Fl,[Ol]:Ol,[Yr]:zl,[Nl]:Nl,[Fl]:Ul,[Bl]:Bl,[zl]:Yr};class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let E0=1234567;const Gr=Math.PI/180,jr=180/Math.PI;function Bi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Fc(i,t){return(i%t+t)%t}function Kf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jf(i,t,e){return i!==t?(e-i)/(t-i):0}function Vr(i,t,e){return(1-e)*i+e*t}function jf(i,t,e,n){return Vr(i,t,1-Math.exp(-e*n))}function Qf(i,t=1){return t-Math.abs(Fc(i,t*2)-t)}function td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ed(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function id(i,t){return i+Math.random()*(t-i)}function sd(i){return i*(.5-Math.random())}function rd(i){i!==void 0&&(E0=i);let t=E0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function od(i){return i*Gr}function ad(i){return i*jr}function ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ta(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bc(i,t){if(t.constructor===Float32Array)return i;const e=Ta(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function kc(i,t){if(t.constructor===Float32Array)return i;const e=Ta(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Be={DEG2RAD:Gr,RAD2DEG:jr,generateUUID:Bi,clamp:ie,euclideanModulo:Fc,mapLinear:Kf,inverseLerp:Jf,lerp:Vr,damp:jf,pingpong:Qf,smoothstep:td,smootherstep:ed,randInt:nd,randFloat:id,randFloatSpread:sd,seededRandom:rd,degToRad:od,radToDeg:ad,isPowerOfTwo:ld,ceilPowerOfTwo:cd,floorPowerOfTwo:cu,setQuaternionFromProperEuler:hd,normalize:kc,denormalize:Bc},s0=class s0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};s0.prototype.isVector2=!0;let dt=s0;class rs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||c!==f||l!==d||h!==p){let g=c*f+l*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){const v=Math.acos(g),M=Math.sin(v);m=Math.sin(m*v)/M,a=Math.sin(a*v)/M,c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+x*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+p*a,u=u*m+x*a;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const r0=class r0{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(T0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(T0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $a.copy(this).projectOnVector(t),this.sub($a)}reflect(t){return this.sub($a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};r0.prototype.isVector3=!0;let N=r0;const $a=new N,T0=new rs,o0=class o0{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],v=s[1],M=s[4],S=s[7],y=s[2],b=s[5],_=s[8];return r[0]=o*x+a*v+c*y,r[3]=o*g+a*M+c*b,r[6]=o*m+a*S+c*_,r[1]=l*x+h*v+u*y,r[4]=l*g+h*M+u*b,r[7]=l*m+h*S+u*_,r[2]=f*x+d*v+p*y,r[5]=f*g+d*M+p*b,r[8]=f*m+d*S+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ia("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Za.makeScale(t,e)),this}rotate(t){return ia("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Za.makeRotation(-t)),this}translate(t,e){return ia("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};o0.prototype.isMatrix3=!0;let Qt=o0;const Za=new Qt,A0=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),R0=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){const i={enabled:!0,workingColorSpace:pa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pa]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:A0,fromXYZ:R0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:A0,fromXYZ:R0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const ce=ud();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bs;class fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=Jr("canvas")),Bs.width=t.width,Bs.height=t.height;const s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dd=0;class Hc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ka(s[o].image)):r.push(Ka(s[o]))}else r=Ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let pd=0;const Ja=new N;class ln extends ls{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=Ii,s=Ii,r=Rn,o=Ji,a=Jn,c=Tn,l=ln.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Bi(),this.name="",this.source=new Hc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ja).x}get height(){return this.source.getSize(Ja).y}get depth(){return this.source.getSize(Ja).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Jh;ln.DEFAULT_ANISOTROPY=1;const a0=class a0{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,S=(d+1)/2,y=(m+1)/2,b=(h+f)/4,_=(u+x)/4,w=(p+g)/4;return M>S&&M>y?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=_/n):S>y?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=w/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=_/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};a0.prototype.isVector4=!0;let ze=a0;class md extends ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends md{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class hu extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gd extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const wa=class wa{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wa().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,_d)}lookAt(t,e,n){const s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Vi.crossVectors(n,Dn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Vi.crossVectors(n,Dn)),Vi.normalize(),xo.crossVectors(Dn,Vi),s[0]=Vi.x,s[4]=xo.x,s[8]=Dn.x,s[1]=Vi.y,s[5]=xo.y,s[9]=Dn.y,s[2]=Vi.z,s[6]=xo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],M=n[7],S=n[11],y=n[15],b=s[0],_=s[4],w=s[8],T=s[12],E=s[1],C=s[5],L=s[9],I=s[13],P=s[2],U=s[6],V=s[10],B=s[14],et=s[3],k=s[7],W=s[11],G=s[15];return r[0]=o*b+a*E+c*P+l*et,r[4]=o*_+a*C+c*U+l*k,r[8]=o*w+a*L+c*V+l*W,r[12]=o*T+a*I+c*B+l*G,r[1]=h*b+u*E+f*P+d*et,r[5]=h*_+u*C+f*U+d*k,r[9]=h*w+u*L+f*V+d*W,r[13]=h*T+u*I+f*B+d*G,r[2]=p*b+x*E+g*P+m*et,r[6]=p*_+x*C+g*U+m*k,r[10]=p*w+x*L+g*V+m*W,r[14]=p*T+x*I+g*B+m*G,r[3]=v*b+M*E+S*P+y*et,r[7]=v*_+M*C+S*U+y*k,r[11]=v*w+M*L+S*V+y*W,r[15]=v*T+M*I+S*B+y*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],v=c*d-l*f,M=a*d-l*u,S=a*f-c*u,y=o*d-l*h,b=o*f-c*h,_=o*u-a*h;return e*(x*v-g*M+m*S)-n*(p*v-g*y+m*b)+s*(p*M-x*y+m*_)-r*(p*S-x*b+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=e*a-n*o,M=e*c-s*o,S=e*l-r*o,y=n*c-s*a,b=n*l-r*a,_=s*l-r*c,w=h*x-u*p,T=h*g-f*p,E=h*m-d*p,C=u*g-f*x,L=u*m-d*x,I=f*m-d*g,P=v*I-M*L+S*C+y*E-b*T+_*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/P;return t[0]=(a*I-c*L+l*C)*U,t[1]=(s*L-n*I-r*C)*U,t[2]=(x*_-g*b+m*y)*U,t[3]=(f*b-u*_-d*y)*U,t[4]=(c*E-o*I-l*T)*U,t[5]=(e*I-s*E+r*T)*U,t[6]=(g*S-p*_-m*M)*U,t[7]=(h*_-f*S+d*M)*U,t[8]=(o*L-a*E+l*w)*U,t[9]=(n*E-e*L-r*w)*U,t[10]=(p*b-x*S+m*v)*U,t[11]=(u*S-h*b-d*v)*U,t[12]=(a*T-o*C-c*w)*U,t[13]=(e*C-n*T+s*w)*U,t[14]=(x*M-p*y-g*v)*U,t[15]=(h*y-u*M+f*v)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=c*l,M=c*h,S=c*u,y=n.x,b=n.y,_=n.z;return s[0]=(1-(x+m))*y,s[1]=(d+S)*y,s[2]=(p-M)*y,s[3]=0,s[4]=(d-S)*b,s[5]=(1-(f+m))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(p+M)*_,s[9]=(g-v)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ks.set(s[0],s[1],s[2]).length();const a=ks.set(s[4],s[5],s[6]).length(),c=ks.set(s[8],s[9],s[10]).length();r<0&&(o=-o),qn.copy(this);const l=1/o,h=1/a,u=1/c;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=jn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===jn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Kr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=jn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===jn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Kr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wa.prototype.isMatrix4=!0;let fe=wa;const ks=new N,qn=new fe,xd=new N(0,0,0),_d=new N(1,1,1),Vi=new N,xo=new N,Dn=new N,C0=new fe,P0=new rs;class os{constructor(t=0,e=0,n=0,s=os.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return C0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(C0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return P0.setFromEuler(this),this.setFromQuaternion(P0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}os.DEFAULT_ORDER="XYZ";class Gc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vd=0;const D0=new N,Hs=new rs,Ei=new fe,_o=new N,Mr=new N,Md=new N,Sd=new rs,L0=new N(1,0,0),I0=new N(0,1,0),N0=new N(0,0,1),U0={type:"added"},yd={type:"removed"},Gs={type:"childadded",child:null},ja={type:"childremoved",child:null};class Ke extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new N,e=new os,n=new rs,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Qt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(L0,t)}rotateY(t){return this.rotateOnAxis(I0,t)}rotateZ(t){return this.rotateOnAxis(N0,t)}translateOnAxis(t,e){return D0.copy(t).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(L0,t)}translateY(t){return this.translateOnAxis(I0,t)}translateZ(t){return this.translateOnAxis(N0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_o.copy(t):_o.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Mr,_o,this.up):Ei.lookAt(_o,Mr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(U0),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(U0),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ke.DEFAULT_UP=new N(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ji extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bd={type:"move"};class Qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ji;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},vo={h:0,s:0,l:0};function tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=Fc(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=tl(o,r,t+1/3),this.g=tl(o,r,t),this.b=tl(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ce.workingToColorSpace(fn.copy(this),t),Math.round(ie(fn.r*255,0,255))*65536+Math.round(ie(fn.g*255,0,255))*256+Math.round(ie(fn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(fn.copy(this),e);const n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=dn){ce.workingToColorSpace(fn.copy(this),t);const e=fn.r,n=fn.g,s=fn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(vo);const n=Vr(Wi.h,vo.h,e),s=Vr(Wi.s,vo.s,e),r=Vr(Wi.l,vo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Jt;Jt.NAMES=uu;class Vc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new Vc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fu extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Yn=new N,Ti=new N,el=new N,Ai=new N,Vs=new N,Ws=new N,O0=new N,nl=new N,il=new N,sl=new N,rl=new ze,ol=new ze,al=new ze;class Vn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),Ti.subVectors(n,e),el.subVectors(t,e);const o=Yn.dot(Yn),a=Yn.dot(Ti),c=Yn.dot(el),l=Ti.dot(Ti),h=Ti.dot(el),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,n),al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),Ti.subVectors(t,e),Yn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Yn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Vn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Vs.subVectors(s,n),Ws.subVectors(r,n),nl.subVectors(t,n);const c=Vs.dot(nl),l=Ws.dot(nl);if(c<=0&&l<=0)return e.copy(n);il.subVectors(t,s);const h=Vs.dot(il),u=Ws.dot(il);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Vs,o);sl.subVectors(t,r);const d=Vs.dot(sl),p=Ws.dot(sl);if(p>=0&&d<=p)return e.copy(r);const x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ws,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return O0.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(O0,a);const m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Vs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ri{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),So.subVectors(this.max,Sr),Xs.subVectors(t.a,Sr),qs.subVectors(t.b,Sr),Ys.subVectors(t.c,Sr),Xi.subVectors(qs,Xs),qi.subVectors(Ys,qs),ps.subVectors(Xs,Ys);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ps.z,ps.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ps.z,0,-ps.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ps.y,ps.x,0];return!ll(e,Xs,qs,Ys,So)||(e=[1,0,0,0,1,0,0,0,1],!ll(e,Xs,qs,Ys,So))?!1:(yo.crossVectors(Xi,qi),e=[yo.x,yo.y,yo.z],ll(e,Xs,qs,Ys,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ri=[new N,new N,new N,new N,new N,new N,new N,new N],$n=new N,Mo=new ri,Xs=new N,qs=new N,Ys=new N,Xi=new N,qi=new N,ps=new N,Sr=new N,So=new N,yo=new N,ms=new N;function ll(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);const a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=t.dot(ms),l=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const We=new N,bo=new dt;let wd=0;class ti extends ls{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?Ta(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):kc(t,this.array)}}class du extends ti{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class pu extends ti{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends ti{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Ed=new ri,yr=new N,cl=new N;class lo{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ed.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);const e=yr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(cl)),this.expandByPoint(yr.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Td=0;const kn=new fe,hl=new Ke,$s=new N,Ln=new ri,br=new ri,nn=new N;class Qe extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qf(t)?pu:du)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return hl.lookAt(t),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Ln.min,br.min),Ln.expandByPoint(nn),nn.addVectors(Ln.max,br.max),Ln.expandByPoint(nn)):(Ln.expandByPoint(br.min),Ln.expandByPoint(br.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)nn.fromBufferAttribute(a,l),c&&($s.fromBufferAttribute(t,l),nn.add($s)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ti(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new N,c[T]=new N;const h=new N,u=new N,f=new N,d=new dt,p=new dt,x=new dt,g=new N,m=new N;function v(T,E,C){l[T]=l[E]=l[C]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),x.sub(d);const L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(L),a[T].add(g),a[E].add(g),a[C].add(g),c[T].add(m),c[E].add(m),c[C].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,E=M.length;T<E;++T){const C=M[T],L=C.start,I=C.count;for(let P=L,U=L+I;P<U;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const S=new N,y=new N,b=new N,_=new N;function w(T){b.fromBufferAttribute(s,T),_.copy(b);const E=a[T];S.copy(E),S.sub(b.multiplyScalar(b.dot(E))).normalize(),y.crossVectors(_,E);const L=y.dot(c[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,L)}for(let T=0,E=n.count;T<E;++T)l[T]&&w(T);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ti(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new ti(f,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ad{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=Bi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=z0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=z0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function z0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const xn=new N;class xa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ta(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ti(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bc(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):kc(t,this.data.array)}}const ul=new N,Rd=new N,Cd=new Qt;class Pi{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ul.subVectors(n,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cd.getNormalMatrix(t),s=this.coplanarPoint(ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Pd=0;class cs extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Bi(),this.name="",this.type="Material",this.blending=Hr,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Zh,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class mu extends cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Zs;const wr=new N,Ks=new N,Js=new N,js=new dt,Er=new dt,gu=new fe,wo=new N,Tr=new N,Eo=new N,F0=new dt,fl=new dt,B0=new dt;class Dd extends Ke{constructor(t=new mu){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ad(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new xa(n,3,0,!1)),Zs.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),gu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Js.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;To(wo.set(-.5,-.5,0),Js,o,Ks,s,r),To(Tr.set(.5,-.5,0),Js,o,Ks,s,r),To(Eo.set(.5,.5,0),Js,o,Ks,s,r),F0.set(0,0),fl.set(1,0),B0.set(1,1);let a=t.ray.intersectTriangle(wo,Tr,Eo,!1,wr);if(a===null&&(To(Tr.set(-.5,.5,0),Js,o,Ks,s,r),fl.set(0,1),a=t.ray.intersectTriangle(wo,Eo,Tr,!1,wr),a===null))return;const c=t.ray.origin.distanceTo(wr);c<t.near||c>t.far||e.push({distance:c,point:wr.clone(),uv:Vn.getInterpolation(wr,wo,Tr,Eo,F0,fl,B0,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function To(i,t,e,n,s,r){js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Er.x=r*js.x-s*js.y,Er.y=s*js.x+r*js.y):Er.copy(js),i.copy(t),i.x+=Er.x,i.y+=Er.y,i.applyMatrix4(gu)}const Ci=new N,dl=new N,Ao=new N,Ro=new N;class Wc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dl.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Ro.copy(this.origin).sub(dl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ao),a=Ro.dot(this.direction),c=-Ro.dot(Ao),l=Ro.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dl).addScaledVector(Ao,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);const n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,v=n.y-o.y,M=n.z-o.z,S=Math.abs(c),y=Math.abs(l),b=Math.abs(h);let _,w,T,E,C,L,I,P,U,V,B,et;if(S>=y&&S>=b?(T=c,L=u,U=p,et=m,c>=0?(_=l,w=h,E=f,C=d,I=x,P=g,V=v,B=M):(_=h,w=l,E=d,C=f,I=g,P=x,V=M,B=v)):y>=b?(T=l,L=f,U=x,et=v,l>=0?(_=h,w=c,E=d,C=u,I=g,P=p,V=M,B=m):(_=c,w=h,E=u,C=d,I=p,P=g,V=m,B=M)):(T=h,L=d,U=g,et=M,h>=0?(_=c,w=l,E=u,C=f,I=p,P=x,V=m,B=v):(_=l,w=c,E=f,C=u,I=x,P=p,V=v,B=m)),T===0)return null;const k=_/T,W=w/T,G=1/T,ft=E-k*L,pt=C-W*L,H=I-k*U,ct=P-W*U,xt=V-k*et,at=B-W*et,K=xt*ct-at*H,_t=ft*at-pt*xt,Ot=H*pt-ct*ft;if(s){if(K<0||_t<0||Ot<0)return null}else if((K<0||_t<0||Ot<0)&&(K>0||_t>0||Ot>0))return null;const X=K+_t+Ot;if(X===0)return null;const lt=G*(K*L+_t*U+Ot*et);return(X>0?lt<0:lt>0)?null:this.at(lt/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xu extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const k0=new fe,gs=new Wc,Co=new lo,H0=new N,Po=new N,Do=new N,Lo=new N,pl=new N,Io=new N,G0=new N,No=new N;class ke extends Ke{constructor(t=new Qe,e=new xu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(pl.fromBufferAttribute(u,t),o?Io.addScaledVector(pl,h):Io.addScaledVector(pl.sub(e),h))}e.add(Io)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Co.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Co,H0)===null||gs.origin.distanceToSquared(H0)>(t.far-t.near)**2))&&(k0.copy(r).invert(),gs.copy(t.ray).applyMatrix4(k0),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,y=M;S<y;S+=3){const b=a.getX(S),_=a.getX(S+1),w=a.getX(S+2);s=Uo(this,m,t,n,l,h,u,b,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const v=a.getX(g),M=a.getX(g+1),S=a.getX(g+2);s=Uo(this,o,t,n,l,h,u,v,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let S=v,y=M;S<y;S+=3){const b=S,_=S+1,w=S+2;s=Uo(this,m,t,n,l,h,u,b,_,w),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const v=g,M=g+1,S=g+2;s=Uo(this,o,t,n,l,h,u,v,M,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Ld(i,t,e,n,s,r,o,a){let c;if(t.side===yn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Is,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(No);return l<e.near||l>e.far?null:{distance:l,point:No.clone(),object:i}}function Uo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Po),i.getVertexPosition(c,Do),i.getVertexPosition(l,Lo);const h=Ld(i,t,e,n,Po,Do,Lo,G0);if(h){const u=new N;Vn.getBarycoord(G0,Po,Do,Lo,u),s&&(h.uv=Vn.getInterpolatedAttribute(s,a,c,l,u,new dt)),r&&(h.uv1=Vn.getInterpolatedAttribute(r,a,c,l,u,new dt)),o&&(h.normal=Vn.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new N,materialIndex:0};Vn.getNormal(Po,Do,Lo,f.normal),h.face=f,h.barycoord=u}return h}class Aa extends ln{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ze,h=Ze,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class V0 extends ti{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Qs=new fe,W0=new fe,Oo=[],X0=new ri,Id=new fe,Ar=new ke,Rr=new lo;class _u extends ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new V0(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Id)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),X0.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(X0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Rr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),W0.multiplyMatrices(n,Qs),Ar.matrixWorld=W0,Ar.raycast(t,Oo);for(let o=0,a=Oo.length;o<a;o++){const c=Oo[o];c.instanceId=r,c.object=this,e.push(c)}Oo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new V0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(s*this.count),s,this.count,Nc,Kn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xs=new lo,Nd=new dt(.5,.5),zo=new N;class Qr{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,o=new Pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],M=r[13],S=r[14],y=r[15];if(s[0].setComponents(l-o,d-h,m-p,y-v).normalize(),s[1].setComponents(l+o,d+h,m+p,y+v).normalize(),s[2].setComponents(l+a,d+u,m+x,y+M).normalize(),s[3].setComponents(l-a,d-u,m-x,y-M).normalize(),n)s[4].setComponents(c,f,g,S).normalize(),s[5].setComponents(l-c,d-f,m-g,y-S).normalize();else if(s[4].setComponents(l-c,d-f,m-g,y-S).normalize(),e===jn)s[5].setComponents(l+c,d+f,m+g,y+S).normalize();else if(e===Kr)s[5].setComponents(c,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);const e=Nd.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(zo.x=s.normal.x>0?t.max.x:t.min.x,zo.y=s.normal.y>0?t.max.y:t.min.y,zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const q0=new fe;class Xc{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];q0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qr),n[s].setFromProjectionMatrix(q0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Xc().copy(this)}}class vu extends ln{constructor(t=[],e=dr,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qc extends ln{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Os extends ln{constructor(t,e,n=vi,s,r,o,a=Ze,c=Ze,l,h=ss,u=1){if(h!==ss&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Mu extends Os{constructor(t,e=vi,n=dr,s,r,o=Ze,a=Ze,c,l=ss){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Su extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class oi extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function p(x,g,m,v,M,S,y,b,_,w,T){const E=S/_,C=y/w,L=S/2,I=y/2,P=b/2,U=_+1,V=w+1;let B=0,et=0;const k=new N;for(let W=0;W<V;W++){const G=W*C-I;for(let ft=0;ft<U;ft++){const pt=ft*E-L;k[x]=pt*v,k[g]=G*M,k[m]=P,l.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=b>0?1:-1,h.push(k.x,k.y,k.z),u.push(ft/_),u.push(1-W/w),B+=1}}for(let W=0;W<w;W++)for(let G=0;G<_;G++){const ft=f+G+U*W,pt=f+G+U*(W+1),H=f+(G+1)+U*(W+1),ct=f+(G+1)+U*W;c.push(ft,pt,ct),c.push(pt,H,ct),et+=6}a.addGroup(d,et,T),d+=et,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Yc extends Qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new N,h=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Mi extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],g=n/2;let m=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function v(){const S=new N,y=new N;let b=0;const _=(e-t)/n;for(let w=0;w<=r;w++){const T=[],E=w/r,C=E*(e-t)+t;for(let L=0;L<=s;L++){const I=L/s,P=I*c+a,U=Math.sin(P),V=Math.cos(P);y.x=C*U,y.y=-E*n+g,y.z=C*V,u.push(y.x,y.y,y.z),S.set(U,_,V).normalize(),f.push(S.x,S.y,S.z),d.push(I,1-E),T.push(p++)}x.push(T)}for(let w=0;w<s;w++)for(let T=0;T<r;T++){const E=x[T][w],C=x[T+1][w],L=x[T+1][w+1],I=x[T][w+1];(t>0||T!==0)&&(h.push(E,C,I),b+=3),(e>0||T!==r-1)&&(h.push(C,L,I),b+=3)}l.addGroup(m,b,0),m+=b}function M(S){const y=p,b=new dt,_=new N;let w=0;const T=S===!0?t:e,E=S===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),p++;const C=p;for(let L=0;L<=s;L++){const P=L/s*c+a,U=Math.cos(P),V=Math.sin(P);_.x=T*V,_.y=g*E,_.z=T*U,u.push(_.x,_.y,_.z),f.push(0,E,0),b.x=U*.5+.5,b.y=V*.5*E+.5,d.push(b.x,b.y),p++}for(let L=0;L<s;L++){const I=y+L,P=C+L;S===!0?h.push(P,P+1,I):h.push(P+1,P,I),w+=3}l.addGroup(m,w,S===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new N,s=[],r=[],o=[],a=new N,c=new fe;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class $c extends bi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ud extends $c{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Zc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Y0=new N,$0=new N,ml=new Zc,gl=new Zc,xl=new Zc;class Es extends bi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($0.subVectors(s[0],s[1]).add(s[0]),l=$0);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Y0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Y0),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ml.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),gl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),xl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),gl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),xl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ml.calc(c),gl.calc(c),xl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Z0(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Od(i,t){const e=1-i;return e*e*t}function zd(i,t){return 2*(1-i)*i*t}function Fd(i,t){return i*i*t}function Wr(i,t,e,n){return Od(i,t)+zd(i,e)+Fd(i,n)}function Bd(i,t){const e=1-i;return e*e*e*t}function kd(i,t){const e=1-i;return 3*e*e*i*t}function Hd(i,t){return 3*(1-i)*i*i*t}function Gd(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return Bd(i,t)+kd(i,e)+Hd(i,n)+Gd(i,s)}class yu extends bi{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vd extends bi{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y),Xr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class bu extends bi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wd extends bi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wu extends bi{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eu extends bi{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y),Wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tu extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Z0(a,c.x,l.x,h.x,u.x),Z0(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new dt().fromArray(s))}return this}}var _a=Object.freeze({__proto__:null,ArcCurve:Ud,CatmullRomCurve3:Es,CubicBezierCurve:yu,CubicBezierCurve3:Vd,EllipseCurve:$c,LineCurve:bu,LineCurve3:Wd,QuadraticBezierCurve:wu,QuadraticBezierCurve3:Eu,SplineCurve:Tu});class Xd extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _a[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new _a[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class xc extends Xd{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new bu(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new wu(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new yu(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Tu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new $c(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ra extends xc{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new xc().fromJSON(s))}return this}}function qd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Au(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Jd(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){const d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return to(r,o,e,a,c,l,0),o}function Au(i,t,e,n,s){let r;if(s===lp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=K0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=K0(o/n|0,i[o],i[o+1],r);return r&&pr(r,r.next)&&(no(r),r=r.next),r}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function to(i,t,e,n,s,r,o){if(!i)return;!o&&r&&np(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?$d(i,n,s,r):Yd(i)){t.push(c.i,i.i,l.i),no(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Zd(zs(i),t),to(i,t,e,n,s,r,2)):o===2&&Kd(i,t,e,n,s,r):to(zs(i),t,e,n,s,r,1);break}}}function Yd(i){const t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&zr(s,a,r,c,o,l,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $d(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Fe(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),m=_c(d,p,t,e,n),v=_c(x,g,t,e,n);let M=i.prevZ,S=i.nextZ;for(;M&&M.z>=m&&S&&S.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&zr(a,h,c,u,l,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&zr(a,h,c,u,l,f,S.x,S.y)&&Fe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==o&&zr(a,h,c,u,l,f,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&zr(a,h,c,u,l,f,S.x,S.y)&&Fe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Zd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!pr(n,s)&&Cu(n,e,e.next,s)&&eo(n,s)&&eo(s,n)&&(t.push(n.i,e.i,s.i),no(e),no(e.next),e=i=s),e=e.next}while(e!==i);return zs(e)}function Kd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rp(o,a)){let c=Pu(o,a);o=zs(o,o.next),c=zs(c,c.next),to(o,t,e,n,s,r,0),to(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Jd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Au(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(sp(l))}s.sort(jd);for(let r=0;r<s.length;r++)e=Qd(s[r],e);return e}function jd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Qd(i,t){const e=tp(i,t);if(!e)return t;const n=Pu(e,i);return zs(n,n.next),zs(e,e.next)}function tp(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(pr(i,e))return e;do{if(pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ru(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);eo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ep(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ep(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function np(i,t,e,n){let s=i;do s.z===0&&(s.z=_c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ip(s)}function ip(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function _c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ru(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function zr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ru(i,t,e,n,s,r,o,a)}function rp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!op(i,t)&&(eo(i,t)&&eo(t,i)&&ap(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||pr(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function Cu(i,t,e,n){const s=Bo(Fe(i,t,e)),r=Bo(Fe(i,t,n)),o=Bo(Fe(e,n,i)),a=Bo(Fe(e,n,t));return!!(s!==r&&o!==a||s===0&&Fo(i,e,t)||r===0&&Fo(i,n,t)||o===0&&Fo(e,i,n)||a===0&&Fo(e,t,n))}function Fo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function op(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function eo(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function ap(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pu(i,t){const e=vc(i.i,i.x,i.y),n=vc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function K0(i,t,e,n){const s=vc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function no(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class cp{static triangulate(t,e,n=2){return qd(t,e,n)}}class lr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return lr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];J0(t),j0(n,t);let o=t.length;e.forEach(J0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,j0(n,e[c]);const a=cp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function J0(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function j0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class co extends Qe{constructor(t=new Ra([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:hp;let M,S=!1,y,b,_,w;if(m){M=m.getSpacedPoints(h),S=!0,f=!1;const Z=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(h,Z),b=new N,_=new N,w=new N}f||(g=0,d=0,p=0,x=0);const T=a.extractPoints(l);let E=T.shape;const C=T.holes;if(!lr.isClockWise(E)){E=E.reverse();for(let Z=0,rt=C.length;Z<rt;Z++){const nt=C[Z];lr.isClockWise(nt)&&(C[Z]=nt.reverse())}}function I(Z){const nt=10000000000000001e-36;let ut=Z[0];for(let ht=1;ht<=Z.length;ht++){const Ft=ht%Z.length,vt=Z[Ft],Vt=vt.x-ut.x,jt=vt.y-ut.y,Zt=Vt*Vt+jt*jt,z=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(ut.x),Math.abs(ut.y)),Ne=nt*z*z;if(Zt<=Ne){Z.splice(Ft,1),ht--;continue}ut=vt}}I(E),C.forEach(I);const P=C.length,U=E;for(let Z=0;Z<P;Z++){const rt=C[Z];E=E.concat(rt)}function V(Z,rt,nt){return rt||ue("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(rt,nt)}const B=E.length;function et(Z,rt,nt){let ut,ht,Ft;const vt=Z.x-rt.x,Vt=Z.y-rt.y,jt=nt.x-Z.x,Zt=nt.y-Z.y,z=vt*vt+Vt*Vt,Ne=vt*Zt-Vt*jt;if(Math.abs(Ne)>Number.EPSILON){const ee=Math.sqrt(z),ge=Math.sqrt(jt*jt+Zt*Zt),wt=rt.x-Vt/ee,be=rt.y+vt/ee,Wt=nt.x-Zt/ge,Yt=nt.y+jt/ge,D=((Wt-wt)*Zt-(Yt-be)*jt)/(vt*Zt-Vt*jt);ut=wt+vt*D-Z.x,ht=be+Vt*D-Z.y;const A=ut*ut+ht*ht;if(A<=2)return new dt(ut,ht);Ft=Math.sqrt(A/2)}else{let ee=!1;vt>Number.EPSILON?jt>Number.EPSILON&&(ee=!0):vt<-Number.EPSILON?jt<-Number.EPSILON&&(ee=!0):Math.sign(Vt)===Math.sign(Zt)&&(ee=!0),ee?(ut=-Vt,ht=vt,Ft=Math.sqrt(z)):(ut=vt,ht=Vt,Ft=Math.sqrt(z/2))}return new dt(ut/Ft,ht/Ft)}const k=[];for(let Z=0,rt=U.length,nt=rt-1,ut=Z+1;Z<rt;Z++,nt++,ut++)nt===rt&&(nt=0),ut===rt&&(ut=0),k[Z]=et(U[Z],U[nt],U[ut]);const W=[];let G,ft=k.concat();for(let Z=0,rt=P;Z<rt;Z++){const nt=C[Z];G=[];for(let ut=0,ht=nt.length,Ft=ht-1,vt=ut+1;ut<ht;ut++,Ft++,vt++)Ft===ht&&(Ft=0),vt===ht&&(vt=0),G[ut]=et(nt[ut],nt[Ft],nt[vt]);W.push(G),ft=ft.concat(G)}let pt;if(g===0)pt=lr.triangulateShape(U,C);else{const Z=[],rt=[];for(let nt=0;nt<g;nt++){const ut=nt/g,ht=d*Math.cos(ut*Math.PI/2),Ft=p*Math.sin(ut*Math.PI/2)+x;for(let vt=0,Vt=U.length;vt<Vt;vt++){const jt=V(U[vt],k[vt],Ft);_t(jt.x,jt.y,-ht),ut===0&&Z.push(jt)}for(let vt=0,Vt=P;vt<Vt;vt++){const jt=C[vt];G=W[vt];const Zt=[];for(let z=0,Ne=jt.length;z<Ne;z++){const ee=V(jt[z],G[z],Ft);_t(ee.x,ee.y,-ht),ut===0&&Zt.push(ee)}ut===0&&rt.push(Zt)}}pt=lr.triangulateShape(Z,rt)}const H=pt.length,ct=p+x;for(let Z=0;Z<B;Z++){const rt=f?V(E[Z],ft[Z],ct):E[Z];S?(_.copy(y.normals[0]).multiplyScalar(rt.x),b.copy(y.binormals[0]).multiplyScalar(rt.y),w.copy(M[0]).add(_).add(b),_t(w.x,w.y,w.z)):_t(rt.x,rt.y,0)}for(let Z=1;Z<=h;Z++)for(let rt=0;rt<B;rt++){const nt=f?V(E[rt],ft[rt],ct):E[rt];S?(_.copy(y.normals[Z]).multiplyScalar(nt.x),b.copy(y.binormals[Z]).multiplyScalar(nt.y),w.copy(M[Z]).add(_).add(b),_t(w.x,w.y,w.z)):_t(nt.x,nt.y,u/h*Z)}for(let Z=g-1;Z>=0;Z--){const rt=Z/g,nt=d*Math.cos(rt*Math.PI/2),ut=p*Math.sin(rt*Math.PI/2)+x;for(let ht=0,Ft=U.length;ht<Ft;ht++){const vt=V(U[ht],k[ht],ut);_t(vt.x,vt.y,u+nt)}for(let ht=0,Ft=C.length;ht<Ft;ht++){const vt=C[ht];G=W[ht];for(let Vt=0,jt=vt.length;Vt<jt;Vt++){const Zt=V(vt[Vt],G[Vt],ut);S?_t(Zt.x,Zt.y+M[h-1].y,M[h-1].x+nt):_t(Zt.x,Zt.y,u+nt)}}}xt(),at();function xt(){const Z=s.length/3;if(f){let rt=0,nt=B*rt;for(let ut=0;ut<H;ut++){const ht=pt[ut];Ot(ht[2]+nt,ht[1]+nt,ht[0]+nt)}rt=h+g*2,nt=B*rt;for(let ut=0;ut<H;ut++){const ht=pt[ut];Ot(ht[0]+nt,ht[1]+nt,ht[2]+nt)}}else{for(let rt=0;rt<H;rt++){const nt=pt[rt];Ot(nt[2],nt[1],nt[0])}for(let rt=0;rt<H;rt++){const nt=pt[rt];Ot(nt[0]+B*h,nt[1]+B*h,nt[2]+B*h)}}n.addGroup(Z,s.length/3-Z,0)}function at(){const Z=s.length/3;let rt=0;K(U,rt),rt+=U.length;for(let nt=0,ut=C.length;nt<ut;nt++){const ht=C[nt];K(ht,rt),rt+=ht.length}n.addGroup(Z,s.length/3-Z,1)}function K(Z,rt){let nt=Z.length;for(;--nt>=0;){const ut=nt;let ht=nt-1;ht<0&&(ht=Z.length-1);for(let Ft=0,vt=h+g*2;Ft<vt;Ft++){const Vt=B*Ft,jt=B*(Ft+1),Zt=rt+ut+Vt,z=rt+ht+Vt,Ne=rt+ht+jt,ee=rt+ut+jt;X(Zt,z,Ne,ee)}}}function _t(Z,rt,nt){c.push(Z),c.push(rt),c.push(nt)}function Ot(Z,rt,nt){lt(Z),lt(rt),lt(nt);const ut=s.length/3,ht=v.generateTopUV(n,s,ut-3,ut-2,ut-1);Tt(ht[0]),Tt(ht[1]),Tt(ht[2])}function X(Z,rt,nt,ut){lt(Z),lt(rt),lt(ut),lt(rt),lt(nt),lt(ut);const ht=s.length/3,Ft=v.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);Tt(Ft[0]),Tt(Ft[1]),Tt(Ft[3]),Tt(Ft[1]),Tt(Ft[2]),Tt(Ft[3])}function lt(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Tt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return up(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _a[s.type]().fromJSON(s)),new co(n,t.options)}}const hp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-u),new dt(f,1-p),new dt(x,1-m)]:[new dt(a,1-c),new dt(h,1-u),new dt(d,1-p),new dt(g,1-m)]}};function up(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ca extends Qe{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new N,f=new dt,d=new N,p=new N,x=new N;let g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=e;v++){const M=n+v*h*s,S=Math.sin(M),y=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*S,u.y=t[b].y,u.z=t[b].x*y,o.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),a.push(f.x,f.y);const _=c[3*b+0]*S,w=c[3*b+1],T=c[3*b+0]*y;l.push(_,w,T)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){const S=M+v*t.length,y=S,b=S+t.length,_=S+t.length+1,w=S+1;r.push(y,b,w),r.push(_,w,b)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.points,t.segments,t.phiStart,t.phiLength)}}class Si extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const v=m*f-o;for(let M=0;M<l;M++){const S=M*u-r;p.push(S,-v,0),x.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){const M=v+l*m,S=v+l*(m+1),y=v+1+l*(m+1),b=v+1+l*m;d.push(M,S,b),d.push(S,y,b)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.width,t.height,t.widthSegments,t.heightSegments)}}class ki extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new N,f=new N,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const v=[],M=m/n,S=o+M*a,y=t*Math.cos(S),b=Math.sqrt(t*t-y*y);let _=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const T=w/e,E=s+T*r;u.x=-b*Math.cos(E),u.y=y,u.z=b*Math.sin(E),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+_,1-M),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){const M=h[m][v+1],S=h[m][v],y=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&d.push(M,S,b),(m!==n-1||c<Math.PI)&&d.push(S,y,b)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pa extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],u=[],f=new N,d=new N,p=new N;for(let x=0;x<=n;x++){const g=o+x/n*a;for(let m=0;m<=s;m++){const v=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){const m=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,S=(s+1)*x+g;c.push(m,v,S),c.push(v,M,S)}this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Ts extends Qe{constructor(t=new Eu(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,c=new N,l=new dt;let h=new N;const u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function x(){for(let M=0;M<e;M++)g(M);g(r===!1?e:0),v(),m()}function g(M){h=t.getPointAt(M/e,h);const S=o.normals[M],y=o.binormals[M];for(let b=0;b<=s;b++){const _=b/s*Math.PI*2,w=Math.sin(_),T=-Math.cos(_);c.x=T*S.x+w*y.x,c.y=T*S.y+w*y.y,c.z=T*S.z+w*y.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let S=1;S<=s;S++){const y=(s+1)*(M-1)+(S-1),b=(s+1)*M+(S-1),_=(s+1)*M+S,w=(s+1)*(M-1)+S;p.push(y,b,w),p.push(b,_,w)}}function v(){for(let M=0;M<=e;M++)for(let S=0;S<=s;S++)l.x=M/e,l.y=S/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ts(new _a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class fp extends cs{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function mr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Q0(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Q0(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){const t={};for(let e=0;e<i.length;e++){const n=mr(i[e]);for(const s in n)t[s]=n[s]}return t}function Q0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function dp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Di={clone:mr,merge:_n};var pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mr(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Lu extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ce extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gp extends cs{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class xp extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _p extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _l={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(th(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!th(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function th(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class vp{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Mp=new vp;class Kc{constructor(t){this.manager=t!==void 0?t:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";const tr=new WeakMap;class Sp extends Kc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=_l.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=tr.get(o);u===void 0&&(u=[],tr.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Jr("img");function c(){h(),e&&e(this);const u=tr.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}tr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),_l.remove(`image:${t}`);const f=tr.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(u)}tr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_l.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class yp extends Kc{constructor(t){super(t)}load(t,e,n,s){const r=new ln,o=new Sp(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Jc extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class bp extends Jc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const vl=new fe,eh=new N,nh=new N;class Iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vl,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Kr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ko=new N,Ho=new rs,ai=new N;class Nu extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Ho,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ko,Ho,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Yi=new N,ih=new dt,sh=new dt;class Gn extends Nu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,ih,sh),e.subVectors(sh,ih)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class wp extends Iu{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0}}class gr extends Jc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Da extends Nu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ep extends Iu{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tp extends Jc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Ep}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const er=-90,nr=1;class va extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gn(er,nr,t,e);s.layers=this.layers,this.add(s);const r=new Gn(er,nr,t,e);r.layers=this.layers,this.add(r);const o=new Gn(er,nr,t,e);o.layers=this.layers,this.add(o);const a=new Gn(er,nr,t,e);a.layers=this.layers,this.add(a);const c=new Gn(er,nr,t,e);c.layers=this.layers,this.add(c);const l=new Gn(er,nr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ap extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Rp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Cp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Cp(){this._document.hidden===!1&&this.reset()}const rh=new fe;class Pp{constructor(t,e,n=0,s=1/0){this.ray=new Wc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rh),this}intersectObject(t,e=!0,n=[]){return Mc(t,this,n,e),n.sort(oh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mc(t[s],this,n,e);return n.sort(oh),n}}function oh(i,t){return i.distance-t.distance}function Mc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Mc(r[o],t,e,!0)}}class ah{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Dp extends ls{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function lh(i,t,e,n){const s=Lp(n);switch(e){case nu:return i*t;case Nc:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case Us:return i*t*2/s.components*s.byteLength;case Oc:return i*t*2/s.components*s.byteLength;case iu:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case zc:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Wl:return Math.max(i,16)*Math.max(t,8)/4;case Hl:case Vl:return Math.max(i,8)*Math.max(t,8)/2;case Xl:case ql:case $l:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yl:case ua:case Kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uc:case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fa:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lp(i){switch(i){case Tn:case jh:return{byteLength:1,components:1};case Zr:case Qh:case Pn:return{byteLength:2,components:1};case Lc:case Ic:return{byteLength:2,components:4};case vi:case Dc:case Kn:return{byteLength:4,components:1};case tu:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wc}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wc);function Uu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ip(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$p=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,im=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Em=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Dm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Im=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_g=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Gg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,t1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,e1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,s1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,l1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,u1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,re={alphahash_fragment:Np,alphahash_pars_fragment:Up,alphamap_fragment:Op,alphamap_pars_fragment:zp,alphatest_fragment:Fp,alphatest_pars_fragment:Bp,aomap_fragment:kp,aomap_pars_fragment:Hp,batching_pars_vertex:Gp,batching_vertex:Vp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:Yp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:jp,color_fragment:Qp,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:om,emissivemap_fragment:am,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Em,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:Sm,lights_lambert_fragment:ym,lights_lambert_pars_fragment:bm,lights_pars_begin:wm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Pm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Lm,lights_fragment_maps:Im,lights_fragment_end:Nm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Fm,logdepthbuf_vertex:Bm,map_fragment:km,map_pars_fragment:Hm,map_particle_fragment:Gm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:$m,morphtarget_pars_vertex:Zm,morphtarget_vertex:Km,normal_fragment_begin:Jm,normal_fragment_maps:jm,normal_pars_fragment:Qm,normal_pars_vertex:tg,normal_vertex:eg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:_g,skinbase_vertex:vg,skinning_pars_vertex:Mg,skinning_vertex:Sg,skinnormal_vertex:yg,specularmap_fragment:bg,specularmap_pars_fragment:wg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Tg,transmission_fragment:Ag,transmission_pars_fragment:Rg,uv_pars_fragment:Cg,uv_pars_vertex:Pg,uv_vertex:Dg,worldpos_vertex:Lg,background_vert:Ig,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Og,cube_vert:zg,cube_frag:Fg,depth_vert:Bg,depth_frag:kg,distance_vert:Hg,distance_frag:Gg,equirect_vert:Vg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:Yg,meshbasic_frag:$g,meshlambert_vert:Zg,meshlambert_frag:Kg,meshmatcap_vert:Jg,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:t1,meshphong_vert:e1,meshphong_frag:n1,meshphysical_vert:i1,meshphysical_frag:s1,meshtoon_vert:r1,meshtoon_frag:o1,points_vert:a1,points_frag:l1,shadow_vert:c1,shadow_frag:h1,sprite_vert:u1,sprite_frag:f1},It={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},di={basic:{uniforms:_n([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:_n([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:_n([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:_n([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:_n([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Jt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:_n([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:_n([It.points,It.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:_n([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:_n([It.common,It.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:_n([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:_n([It.sprite,It.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:_n([It.common,It.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:_n([It.lights,It.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};di.physical={uniforms:_n([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Go={r:0,b:0,g:0},d1=new fe,Ou=new Qt;Ou.set(-1,0,0,0,1,0,0,0,1);function p1(i,t,e,n,s,r){const o=new Jt(0);let a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const S=v.backgroundBlurriness>0;M=t.get(M,S)}return M}function p(v){let M=!1;const S=d(v);S===null?g(o,a):S&&S.isColor&&(g(S,1),M=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){const S=d(M);S&&S.isCubeTexture?(l===void 0&&(l=new ke(new oi(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:mr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d1.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ou),l.material.toneMapped=ce.getTransfer(S.colorSpace)!==Me,(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ke(new Si(2,2),new Sn({name:"BackgroundMaterial",uniforms:mr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ce.getTransfer(S.colorSpace)!==Me,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,M){v.getRGB(Go,Du(i)),e.buffers.color.setClear(Go.r,Go.g,Go.b,M,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:p,addToRenderList:x,dispose:m}}function m1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(C,L,I,P,U){let V=!1;const B=u(C,P,I,L);r!==B&&(r=B,l(r.object)),V=d(C,P,I,U),V&&p(C,P,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(C,L,I,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,L,I,P){const U=P.wireframe===!0;let V=n[L.id];V===void 0&&(V={},n[L.id]=V);const B=C.isInstancedMesh===!0?C.id:0;let et=V[B];et===void 0&&(et={},V[B]=et);let k=et[I.id];k===void 0&&(k={},et[I.id]=k);let W=k[U];return W===void 0&&(W=f(c()),k[U]=W),W}function f(C){const L=[],I=[],P=[];for(let U=0;U<e;U++)L[U]=0,I[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:P,object:C,attributes:{},index:null}}function d(C,L,I,P){const U=r.attributes,V=L.attributes;let B=0;const et=I.getAttributes();for(const k in et)if(et[k].location>=0){const G=U[k];let ft=V[k];if(ft===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(ft=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(ft=C.instanceColor)),G===void 0||G.attribute!==ft||ft&&G.data!==ft.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function p(C,L,I,P){const U={},V=L.attributes;let B=0;const et=I.getAttributes();for(const k in et)if(et[k].location>=0){let G=V[k];G===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(G=C.instanceColor));const ft={};ft.attribute=G,G&&G.data&&(ft.data=G.data),U[k]=ft,B++}r.attributes=U,r.attributesNum=B,r.index=P}function x(){const C=r.newAttributes;for(let L=0,I=C.length;L<I;L++)C[L]=0}function g(C){m(C,0)}function m(C,L){const I=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;I[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),U[C]!==L&&(i.vertexAttribDivisor(C,L),U[C]=L)}function v(){const C=r.newAttributes,L=r.enabledAttributes;for(let I=0,P=L.length;I<P;I++)L[I]!==C[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function M(C,L,I,P,U,V,B){B===!0?i.vertexAttribIPointer(C,L,I,U,V):i.vertexAttribPointer(C,L,I,P,U,V)}function S(C,L,I,P){x();const U=P.attributes,V=I.getAttributes(),B=L.defaultAttributeValues;for(const et in V){const k=V[et];if(k.location>=0){let W=U[et];if(W===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){const G=W.normalized,ft=W.itemSize,pt=t.get(W);if(pt===void 0)continue;const H=pt.buffer,ct=pt.type,xt=pt.bytesPerElement,at=ct===i.INT||ct===i.UNSIGNED_INT||W.gpuType===Dc;if(W.isInterleavedBufferAttribute){const K=W.data,_t=K.isInterleavedBuffer===!0?K.stride:K.itemSize,Ot=W.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let X=0;X<k.locationSize;X++)m(k.location+X,K.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let X=0;X<k.locationSize;X++)g(k.location+X);i.bindBuffer(i.ARRAY_BUFFER,H);for(let X=0;X<k.locationSize;X++)M(k.location+X,ft/k.locationSize,ct,G,_t*xt,(Ot+ft/k.locationSize*X)*xt,at)}else{if(W.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)m(k.location+K,W.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);i.bindBuffer(i.ARRAY_BUFFER,H);for(let K=0;K<k.locationSize;K++)M(k.location+K,ft/k.locationSize,ct,G,ft*xt,ft/k.locationSize*K*xt,at)}}else if(B!==void 0){const G=B[et];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(k.location,G);break;case 3:i.vertexAttrib3fv(k.location,G);break;case 4:i.vertexAttrib4fv(k.location,G);break;default:i.vertexAttrib1fv(k.location,G)}}}}v()}function y(){T();for(const C in n){const L=n[C];for(const I in L){const P=L[I];for(const U in P){const V=P[U];for(const B in V)h(V[B].object),delete V[B];delete P[U]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;const L=n[C.id];for(const I in L){const P=L[I];for(const U in P){const V=P[U];for(const B in V)h(V[B].object),delete V[B];delete P[U]}}delete n[C.id]}function _(C){for(const L in n){const I=n[L];for(const P in I){const U=I[P];if(U[C.id]===void 0)continue;const V=U[C.id];for(const B in V)h(V[B].object),delete V[B];delete U[C.id]}}}function w(C){for(const L in n){const I=n[L],P=C.isInstancedMesh===!0?C.id:0,U=I[P];if(U!==void 0){for(const V in U){const B=U[V];for(const et in B)h(B[et].object),delete B[et];delete U[V]}delete I[P],Object.keys(I).length===0&&delete n[L]}}}function T(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function g1(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function x1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Tn&&_!==Kn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:y,samples:b}}function _1(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Pi,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{const v=r?0:n,M=v*4;let S=m.clippingState||null;c.value=S,S=h(p,f,M,d);for(let y=0;y!==M;++y)S[y]=e[y];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,p!==!0||g===null){const m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,S=d;M!==x;++M,S+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class La extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new oi(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:vn});r.uniforms.tEquirect.value=e;const o=new ke(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Rn),new va(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const ch=256,v1=3,M1=20,zu=256,Fu=16,S1=3,y1=new N,b1=new Jt;class Ma{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new va(1,10,null),this._boxMesh=new ke(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=y1}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(b1));const g=new va(n,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ch,cu(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===$r?this._setSize(t.image.length===0?ch:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=hh(t,!1,!1),n=Math.log2(t)-v1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w1(),this._integrationMaterial=E1());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fu);for(let o=0;o<=n;o++){const a=Ma.lodToRoughness(o,n);if(o>n-S1)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(zu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=T1());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function hh(i,t,e){return new La(i,{minFilter:Ji,generateMipmaps:t,type:Pn,colorSpace:pa,depthBuffer:e})}function ho(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:yn,blending:vn,depthTest:!1,depthWrite:!1})}function w1(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E1(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T1(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function uh(){return ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function fh(){return ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function A1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Wa||d===Xa)if(t.has(f)){const p=t.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const x=new La(p.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Wa||d===Xa,x=d===dr||d===$r;if(p||x){let g=e.get(f);const m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Ma(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const v=f.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Ma(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Wa?f.mapping=dr:d===Xa&&(f.mapping=$r),f}function c(f){let d=0;const p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){const d=f.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function R1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ia("WebGLRenderer: "+n+" extension not supported."),s}}}function C1(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const v=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?pu:du,S=new M(Math.ceil(v/3)*6,1),y=S.array;if(x!==null){const _=x.array;m=x.version;for(let w=0,T=0;w<v;w+=3){const E=_[w+0],C=_[w+1],L=_[w+2];y[T++]=E,y[T++]=C,y[T++]=C,y[T++]=L,y[T++]=L,y[T++]=E}}else{m=g.version;for(let _=0,w=0;_<v;_+=3){const T=_+0,E=_+1,C=_+2;y[w++]=T,y[w++]=E,y[w++]=E,y[w++]=C,y[w++]=C,y[w++]=T}}S.version=m;const b=r.get(p);b&&t.remove(b),r.set(p,S)}function f(p){const x=r.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in s){const x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function P1(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function D1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function L1(i,t,e){const n=new WeakMap,s=new ze;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let E=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var d=E;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let S=0;p===!0&&(S=1),x===!0&&(S=2),g===!0&&(S=3);let y=a.attributes.position.count*S,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const _=new Float32Array(y*b*4*u),w=new hu(_,y,b,u);w.type=Kn,w.needsUpdate=!0;const T=S*4;for(let C=0;C<u;C++){const L=m[C],I=v[C],P=M[C],U=y*b*4*C;for(let V=0;V<L.count;V++){const B=V*T;p===!0&&(s.fromBufferAttribute(L,V),_[U+B+0]=s.x,_[U+B+1]=s.y,_[U+B+2]=s.z,_[U+B+3]=0),x===!0&&(s.fromBufferAttribute(I,V),_[U+B+4]=s.x,_[U+B+5]=s.y,_[U+B+6]=s.z,_[U+B+7]=0),g===!0&&(s.fromBufferAttribute(P,V),_[U+B+8]=s.x,_[U+B+9]=s.y,_[U+B+10]=s.z,_[U+B+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new dt(y,b)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function I1(i,t,e,n,s){let r=new WeakMap;function o(l){const h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const N1={[Ec]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Ea]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function U1(i,t,e,n,s,r){const o=new zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const h=new Qe;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));const u=new Lu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ke(h,u),d=new Da(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,v=null,M=[],S=!1;this.setSize=function(y,b){o.setSize(y,b),a!==null&&a.setSize(y,b),c!==null&&c.setSize(y,b);for(let _=0;_<M.length;_++){const w=M[_];w.setSize&&w.setSize(y,b)}},this.setEffects=function(y){M=y,S=M.length>0&&M[0].isRenderPass===!0;const b=o.width,_=o.height;M.length>0&&a===null&&(a=new zn(b,_,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new zn(b,_,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&M.some(T=>T.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Os(b,_),r===!0&&(l.format=Ni,l.type=Ns)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let T=0;T<M.length;T++){const E=M[T];E.setSize&&E.setSize(b,_),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(y,b){if(g||y.toneMapping===Oi&&M.length===0)return!1;if(v=b,b!==null){const _=b.width,w=b.height;(o.width!==_||o.height!==w)&&this.setSize(_,w)}return S===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Oi,!0},this.hasRenderPass=function(){return S},this.end=function(y,b){y.toneMapping=m,g=!0;let _=o,w=a;for(let T=0;T<M.length;T++){const E=M[T];E.enabled!==!1&&(E.render(y,w,_,b),E.needsSwap!==!1&&(_=w,w=w===a?c:a))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,u.defines={},ce.getTransfer(p)===Me&&(u.defines.SRGB_TRANSFER="");const T=N1[x];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(v),y.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Bu=new ln,ku=new Os(1,1),Hu=new Mu(1),Gu=new hu,Vu=new gd,Wu=new vu,dh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),xh=new Float32Array(4);function xr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=ph[t];e===void 0&&(e=new Int32Array(t),ph[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function F1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function B1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function k1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;xh.set(n),i.uniformMatrix2fv(this.addr,!1,xh),je(e,n)}}function H1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;gh.set(n),i.uniformMatrix3fv(this.addr,!1,gh),je(e,n)}}function G1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;mh.set(n),i.uniformMatrix4fv(this.addr,!1,mh),je(e,n)}}function V1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function X1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Y1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Z1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function K1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Na(i){return i.version===0&&(i.compareFunction=ou,i.needsUpdate=!0),i}function J1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Na(ku):r=Bu,e.setTexture2D(t||r,s)}function j1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vu,s)}function Q1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Na(Hu):r=Wu,e.setTextureCube(t||r,s)}function tx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gu,s)}function ex(i){switch(i){case 5126:return O1;case 35664:return z1;case 35665:return F1;case 35666:return B1;case 35674:return k1;case 35675:return H1;case 35676:return G1;case 5124:case 35670:return V1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return q1;case 5125:return Y1;case 36294:return $1;case 36295:return Z1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(i,t){i.uniform1fv(this.addr,t)}function ix(i,t){const e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function sx(i,t){const e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function rx(i,t){const e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function ox(i,t){const e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ax(i,t){const e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lx(i,t){const e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cx(i,t){i.uniform1iv(this.addr,t)}function hx(i,t){i.uniform2iv(this.addr,t)}function ux(i,t){i.uniform3iv(this.addr,t)}function fx(i,t){i.uniform4iv(this.addr,t)}function dx(i,t){i.uniform1uiv(this.addr,t)}function px(i,t){i.uniform2uiv(this.addr,t)}function mx(i,t){i.uniform3uiv(this.addr,t)}function gx(i,t){i.uniform4uiv(this.addr,t)}function xx(i,t,e){const n=this.cache,s=t.length,r=Ia(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Na(ku):o=Bu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function _x(i,t,e){const n=this.cache,s=t.length,r=Ia(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vu,r[o])}function vx(i,t,e){const n=this.cache,s=t.length,r=Ia(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Na(Hu):o=Wu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Mx(i,t,e){const n=this.cache,s=t.length,r=Ia(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gu,r[o])}function Sx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return Mx}}class yx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}}class bx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}}class wx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ml=/(\w+)(\])?(\[|\.)?/g;function _h(i,t){i.seq.push(t),i.map[t.id]=t}function Ex(i,t,e){const n=i.name,s=n.length;for(Ml.lastIndex=0;;){const r=Ml.exec(n),o=Ml.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_h(e,l===void 0?new yx(a,i,t):new bx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new wx(a),_h(e,u)),e=u}}}class sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Ex(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function vh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Tx=37297;let Ax=0;function Rx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Mh=new Qt;function Cx(i){ce._getMatrix(Mh,ce.workingColorSpace,i);const t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(t),a)}else return r}function Px(i,t){const e=Cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Dx={[Ec]:"Linear",[Tc]:"Reinhard",[Ac]:"Cineon",[Ea]:"ACESFilmic",[Cc]:"AgX",[Pc]:"Neutral",[Rc]:"Custom"};function Lx(i,t){const e=Dx[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vo=new N;function Ix(){ce.getLuminanceCoefficients(Vo);const i=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function Ux(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ox(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fr(i){return i!==""}function yh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(zx,Fx)}function Fx(i,t){const e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(e)}const Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(i){return i.replace(Bx,kx)}function kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Hx={[kr]:"SHADOWMAP_TYPE_PCF",[Ur]:"SHADOWMAP_TYPE_VSM"};function Gx(i){return Hx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Vx={[$r]:"ENVMAP_MODE_REFRACTION"};function Wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Xx={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Of]:"ENVMAP_BLENDING_ADD"};function qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xx[i.combine]||"ENVMAP_BLENDING_NONE"}function Yx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Gx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wx(e),u=qx(e),f=Nx(e),d=Ux(r),p=s.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fr).join(`
`),g.length>0&&(g+=`
`)):(x=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),g=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?re.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Px("linearToOutputTexel",e.outputColorSpace),Ix(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),o=Sc(o),o=yh(o,e),o=bh(o,e),a=Sc(a),a=yh(a,e),a=bh(a,e),o=wh(o),a=wh(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===b0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===b0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=m+x+o,M=m+g+a,S=vh(s,s.VERTEX_SHADER,v),y=vh(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,y),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(E){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(y)||"",P=C.trim(),U=L.trim(),V=I.trim();let B=!0,et=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,y);else{const k=Sh(s,S,"vertex"),W=Sh(s,y,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+k+`
`+W)}else P!==""?Kt("WebGLProgram: Program Info Log:",P):(U===""||V==="")&&(et=!1);et&&(E.diagnostics={runnable:B,programLog:P,vertexShader:{log:U,prefix:x},fragmentShader:{log:V,prefix:g}})}s.deleteShader(S),s.deleteShader(y),_=new sa(s,p),w=Ox(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,Tx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ax++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=y,this}let $x=0;class Zx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Kx(t),e.set(t,n)),n}}class Kx{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}}function Jx(i){return i===Us||i===ua||i===fa}function jx(i,t,e,n,s,r){const o=new Gc,a=new Zx,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,w,T,E,C,L){const I=E.fog,P=C.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||U,V),et=f[_.type];let k=n.precision;_.precision!==null&&(k=n.getMaxPrecision(_.precision),k!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,G=W!==void 0?W.length:0;let ft=0;P.morphAttributes.position!==void 0&&(ft=1),P.morphAttributes.normal!==void 0&&(ft=2),P.morphAttributes.color!==void 0&&(ft=3);let pt,H,ct,xt;if(et){const Lt=di[et];pt=Lt.vertexShader,H=Lt.fragmentShader}else{pt=_.vertexShader,H=_.fragmentShader;const Lt=a.getVertexShaderStage(_),ye=a.getFragmentShaderStage(_);a.update(_,Lt,ye),ct=Lt.id,xt=ye.id}const at=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),_t=C.isInstancedMesh===!0,Ot=C.isBatchedMesh===!0,X=!!_.map,lt=!!_.matcap,Tt=!!B,Z=Tt&&B.isPMREMTexture===!0,rt=!!_.aoMap,nt=!!_.lightMap,ut=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,Ft=!!_.displacementMap,vt=!!_.emissiveMap,Vt=!!_.metalnessMap,jt=!!_.roughnessMap,Zt=_.anisotropy>0,z=_.clearcoat>0,Ne=_.diffuseRoughness>0,ee=_.dispersion>0,ge=_.retroreflectivity>0,wt=_.iridescence>0,be=_.sheen>0,Wt=_.transmission>0,Yt=Zt&&!!_.anisotropyMap,D=z&&!!_.clearcoatMap,A=z&&!!_.clearcoatNormalMap,q=z&&!!_.clearcoatRoughnessMap,mt=Ne&&!!_.diffuseRoughnessMap,ot=wt&&!!_.iridescenceMap,St=wt&&!!_.iridescenceThicknessMap,Et=be&&!!_.sheenColorMap,Q=be&&!!_.sheenRoughnessMap,it=!!_.specularMap,yt=!!_.specularColorMap,O=!!_.specularIntensityMap,st=Wt&&!!_.transmissionMap,tt=Wt&&!!_.thicknessMap,Rt=!!_.gradientMap,bt=!!_.alphaMap,At=_.alphaTest>0,Xt=!!_.alphaHash,se=!!_.extensions;let Mt=Oi;_.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Mt=i.toneMapping);const qt=Z?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,ne={shaderID:et,shaderType:_.type,shaderName:_.name,vertexShader:pt,fragmentShader:H,defines:_.defines,customVertexShaderID:ct,customFragmentShaderID:xt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Ot,batchingColor:Ot&&C._colorsTexture!==null,instancing:_t,instancingColor:_t&&C.instanceColor!==null,instancingMorph:_t&&C.morphTexture!==null,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:X,matcap:lt,envMap:Tt,envMapMode:Tt&&B.mapping,envMapPMREM:Z,envMapMaxLod:Z?qt.length-1:null,envMapSize:Z?qt[0].width:null,aoMap:rt,lightMap:nt,bumpMap:ut,normalMap:ht,displacementMap:Ft,emissiveMap:vt,normalMapObjectSpace:ht&&_.normalMapType===Bf,normalMapTangentSpace:ht&&_.normalMapType===da,packedNormalMap:ht&&_.normalMapType===da&&Jx(_.normalMap.format),metalnessMap:Vt,roughnessMap:jt,anisotropy:Zt,anisotropyMap:Yt,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:Ne,diffuseRoughnessMap:mt,dispersion:ee,retroreflection:ge,iridescence:wt,iridescenceMap:ot,iridescenceThicknessMap:St,sheen:be,sheenColorMap:Et,sheenRoughnessMap:Q,specularMap:it,specularColorMap:yt,specularIntensityMap:O,transmission:Wt,transmissionMap:st,thicknessMap:tt,gradientMap:Rt,opaque:_.transparent===!1&&_.blending===Hr&&_.alphaToCoverage===!1,alphaMap:bt,alphaTest:At,alphaHash:Xt,combine:_.combine,mapUv:X&&d(_.map.channel),aoMapUv:rt&&d(_.aoMap.channel),lightMapUv:nt&&d(_.lightMap.channel),bumpMapUv:ut&&d(_.bumpMap.channel),normalMapUv:ht&&d(_.normalMap.channel),displacementMapUv:Ft&&d(_.displacementMap.channel),emissiveMapUv:vt&&d(_.emissiveMap.channel),metalnessMapUv:Vt&&d(_.metalnessMap.channel),roughnessMapUv:jt&&d(_.roughnessMap.channel),anisotropyMapUv:Yt&&d(_.anisotropyMap.channel),clearcoatMapUv:D&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(_.sheenRoughnessMap.channel),specularMapUv:it&&d(_.specularMap.channel),specularColorMapUv:yt&&d(_.specularColorMap.channel),specularIntensityMapUv:O&&d(_.specularIntensityMap.channel),transmissionMapUv:st&&d(_.transmissionMap.channel),thicknessMapUv:tt&&d(_.thicknessMap.channel),alphaMapUv:bt&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ht||Zt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(X||bt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ft,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:X&&_.map.isVideoTexture===!0&&ce.getTransfer(_.map.colorSpace)===Me,decodeVideoTextureEmissive:vt&&_.emissiveMap.isVideoTexture===!0&&ce.getTransfer(_.emissiveMap.colorSpace)===Me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:se&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&_.extensions.multiDraw===!0||Ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)w.push(T),w.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){const w=f[_.type];let T;if(w){const E=di[w];T=Di.clone(E.uniforms)}else T=_.uniforms;return T}function M(_,w){let T=h.get(w);return T!==void 0?++T.usedTimes:(T=new Yx(i,w,_,s),l.push(T),h.set(w,T)),T}function S(_){if(--_.usedTimes===0){const w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function y(_){a.remove(_)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:y,programs:l,dispose:b}}function Qx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Th(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ah(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,g,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function c(f,d,p,x,g,m,v){v.reversedDepth===!0&&(g=-g);const M=a(f,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(f,d,p,x,g,m){const v=a(f,d,p,x,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||t_),n.length>1&&n.sort(d||Th),s.length>1&&s.sort(d||Th)}function u(){for(let f=t,d=i.length;f<d;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function e_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Ah,i.set(n,[o])):s>=r.length?(o=new Ah,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function n_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Jt};break;case"SpotLight":e={position:new N,direction:new N,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function i_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let s_=0;function r_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function o_(i){const t=new n_,e=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,r=new fe,o=new fe;function a(l){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,M=0,S=0,y=0,b=0,_=0,w=0,T=0,E=0;l.sort(r_);for(let L=0,I=l.length;L<I;L++){const P=l[L],U=P.color,V=P.intensity,B=P.distance;let et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Us?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=U.r*V,u+=U.g*V,f+=U.b*V;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],V);E++}else if(P.isSunLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=et;const ft=W.getViewportCount();for(let pt=0;pt<ft;pt++)n.sunShadowMatrix[x+pt]=W.getMatrix(pt),n.sunShadowCascade[x+pt]=W._cascadeData[pt];x+=ft,p++}n.sun[d]=k,d++}else if(P.isDirectionalLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const W=P.shadow,G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=et,n.directionalShadowMatrix[g]=P.shadow.matrix,y++}n.directional[g]=k,g++}else if(P.isSpotLight){const k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(U).multiplyScalar(V),k.distance=B,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[v]=k;const W=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,W.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[v]=W.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=et,_++}v++}else if(P.isRectAreaLight){const k=t.get(P);k.color.copy(U).multiplyScalar(V),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=k,M++}else if(P.isPointLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const W=P.shadow,G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=et,n.pointShadowMatrix[m]=P.shadow.matrix,b++}n.point[m]=k,m++}else if(P.isHemisphereLight){const k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(V),k.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[S]=k,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==S||C.numSunShadows!==p||C.numDirectionalShadows!==y||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,C.sunLength=d,C.directionalLength=g,C.pointLength=m,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=S,C.numSunShadows=p,C.numDirectionalShadows=y,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=E,n.version=s_++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){const S=l[v];if(S.isSunLight){const y=n.sun[u];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),u++}else if(S.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const y=n.rectArea[x];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Rh(i){const t=new o_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function a_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Rh(i),t.set(s,[a])):r>=o.length?(a=new Rh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],u_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ch=new fe,Cr=new N,Sl=new N;function f_(i,t,e){let n=new Qr;const s=new dt,r=new dt,o=new ze,a=new xp,c=new _p,l={},h=e.maxTextureSize,u={[Is]:yn,[yn]:Is,[an]:an},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Qe;p.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ke(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let m=this.type;this.render=function(b,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Mf&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);const T=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),L=i.state;L.setBlending(vn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=m!==this.type;I&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=b.length;P<U;P++){const V=b[P],B=V.shadow;if(B===void 0){Kt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const et=B.getFrameExtents();s.multiply(et),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,B.mapSize.y=r.y));const k=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ur){if(V.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new zn(s.x,s.y,{format:Us,type:Pn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Os(s.x,s.y,Kn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=ss,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ze,B.map.depthTexture.magFilter=Ze}else V.isPointLight?(B.map=new La(s.x),B.map.depthTexture=new Mu(s.x,vi)):(B.map=new zn(s.x,s.y),B.map.depthTexture=new Os(s.x,s.y,vi)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=ss,this.type===kr?(B.map.depthTexture.compareFunction=k?ru:su,B.map.depthTexture.minFilter=Rn,B.map.depthTexture.magFilter=Rn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ze,B.map.depthTexture.magFilter=Ze);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,w);const G=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let ft=0;ft<W;ft++){const pt=B.getCamera(ft);if(V.isPointLight){const H=B.camera,ct=B.matrix,xt=V.distance||H.far;xt!==H.far&&(H.far=xt,H.updateProjectionMatrix()),Cr.setFromMatrixPosition(V.matrixWorld),H.position.copy(Cr),Sl.copy(H.position),Sl.add(h_[ft]),H.up.copy(u_[ft]),H.lookAt(Sl),H.updateMatrixWorld(),ct.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Ch.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ch,H.coordinateSystem,H.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(B.map),i.clear());const H=B.getViewport(ft);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),L.viewport(o)}n=B.getFrustum(ft),S(_,w,pt,V,G,this.type)}B.isPointLightShadow!==!0&&this.type===Ur&&v(B,w),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,E,C)};function v(b,_){const w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new zn(s.x,s.y,{format:Us,type:Pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,w,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,w,d,x,null)}function M(b,_,w,T){let E=null;const C=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=w.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=E.uuid,I=_.uuid;let P=l[L];P===void 0&&(P={},l[L]=P);let U=P[I];U===void 0&&(U=E.clone(),P[I]=U,_.addEventListener("dispose",y)),E=U}if(E.visible=_.visible,E.wireframe=_.wireframe,T===Ur?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const L=i.properties.get(E);L.light=w}return E}function S(b,_,w,T,E,C){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Ur)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const P=t.update(b),U=b.material;if(Array.isArray(U)){const V=P.groups;for(let B=0,et=V.length;B<et;B++){const k=V[B],W=U[k.materialIndex];if(W&&W.visible){const G=M(b,W,T,C);b.onBeforeShadow(i,b,_,w,P,G,k),i.renderBufferDirect(w,null,P,G,b,k),b.onAfterShadow(i,b,_,w,P,G,k)}}}else if(U.visible){const V=M(b,U,T,C);b.onBeforeShadow(i,b,_,w,P,V,null),i.renderBufferDirect(w,null,P,V,b,null),b.onAfterShadow(i,b,_,w,P,V,null)}}const I=b.children;for(let P=0,U=I.length;P<U;P++)S(I[P],_,w,T,E,C)}function y(b){b.target.removeEventListener("dispose",y);for(const w in l){const T=l[w],E=b.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function d_(i,t){function e(){let O=!1;const st=new ze;let tt=null;const Rt=new ze(0,0,0,0);return{setMask:function(bt){tt!==bt&&!O&&(i.colorMask(bt,bt,bt,bt),tt=bt)},setLocked:function(bt){O=bt},setClear:function(bt,At,Xt,se,Mt){Mt===!0&&(bt*=se,At*=se,Xt*=se),st.set(bt,At,Xt,se),Rt.equals(st)===!1&&(i.clearColor(bt,At,Xt,se),Rt.copy(st))},reset:function(){O=!1,tt=null,Rt.set(-1,0,0,0)}}}function n(){let O=!1,st=!1,tt=null,Rt=null,bt=null;return{setReversed:function(At){if(st!==At){const Xt=t.get("EXT_clip_control");At?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),st=At;const se=bt;bt=null,this.setClear(se)}},getReversed:function(){return st},setTest:function(At){At?K(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(At){tt!==At&&!O&&(i.depthMask(At),tt=At)},setFunc:function(At){if(st&&(At=Zf[At]),Rt!==At){switch(At){case Il:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case Ul:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=At}},setLocked:function(At){O=At},setClear:function(At){bt!==At&&(bt=At,st&&(At=1-At),i.clearDepth(At))},reset:function(){O=!1,tt=null,Rt=null,bt=null,st=!1}}}function s(){let O=!1,st=null,tt=null,Rt=null,bt=null,At=null,Xt=null,se=null,Mt=null;return{setTest:function(qt){O||(qt?K(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(qt){st!==qt&&!O&&(i.stencilMask(qt),st=qt)},setFunc:function(qt,ne,Lt){(tt!==qt||Rt!==ne||bt!==Lt)&&(i.stencilFunc(qt,ne,Lt),tt=qt,Rt=ne,bt=Lt)},setOp:function(qt,ne,Lt){(At!==qt||Xt!==ne||se!==Lt)&&(i.stencilOp(qt,ne,Lt),At=qt,Xt=ne,se=Lt)},setLocked:function(qt){O=qt},setClear:function(qt){Mt!==qt&&(i.clearStencil(qt),Mt=qt)},reset:function(){O=!1,st=null,tt=null,Rt=null,bt=null,At=null,Xt=null,se=null,Mt=null}}}const r=new e,o=new n,a=new s;let c={};const l=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,S=null,y=null,b=null,_=null,w=new Jt(0,0,0),T=0,E=!1,C=null,L=null,I=null,P=null,U=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,et=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=et>=1):k.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=et>=2);let W=null,G={};const ft=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),H=new ze().fromArray(ft),ct=new ze().fromArray(pt);function xt(O,st,tt,Rt){const bt=new Uint8Array(4),At=i.createTexture();i.bindTexture(O,At),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<tt;Xt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(st+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return At}const at={};at[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Yr),ut(!1),ht(v0),K(i.CULL_FACE),rt(vn);function K(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function _t(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ot(O,st){return f[O]!==st?(i.bindFramebuffer(O,st),f[O]=st,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=st),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=st),!0):!1}function X(O,st){let tt=p,Rt=!1;if(O){tt=d.get(st),tt===void 0&&(tt=[],d.set(st,tt));const bt=O.textures;if(tt.length!==bt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Xt=bt.length;At<Xt;At++)tt[At]=i.COLOR_ATTACHMENT0+At;tt.length=bt.length,Rt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(tt)}function lt(O){return x!==O?(i.useProgram(O),x=O,!0):!1}const Tt={[mi]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[yf]:i.FUNC_REVERSE_SUBTRACT};Tt[bf]=i.MIN,Tt[wf]=i.MAX;const Z={[Or]:i.ZERO,[Ef]:i.ONE,[Tf]:i.SRC_COLOR,[$h]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Ll]:i.DST_COLOR,[Dl]:i.DST_ALPHA,[Af]:i.ONE_MINUS_SRC_COLOR,[Zh]:i.ONE_MINUS_SRC_ALPHA,[Cf]:i.ONE_MINUS_DST_COLOR,[Rf]:i.ONE_MINUS_DST_ALPHA,[Df]:i.CONSTANT_COLOR,[Lf]:i.ONE_MINUS_CONSTANT_COLOR,[If]:i.CONSTANT_ALPHA,[Nf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(O,st,tt,Rt,bt,At,Xt,se,Mt,qt){if(O===vn){g===!0&&(_t(i.BLEND),g=!1);return}if(g===!1&&(K(i.BLEND),g=!0),O!==Yh){if(O!==m||qt!==E){if((v!==mi||y!==mi)&&(i.blendEquation(i.FUNC_ADD),v=mi,y=mi),qt)switch(O){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case M0:i.blendFunc(i.ONE,i.ONE);break;case S0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case y0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",O);break}else switch(O){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case M0:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case S0:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case y0:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",O);break}M=null,S=null,b=null,_=null,w.set(0,0,0),T=0,m=O,E=qt}return}bt=bt||st,At=At||tt,Xt=Xt||Rt,(st!==v||bt!==y)&&(i.blendEquationSeparate(Tt[st],Tt[bt]),v=st,y=bt),(tt!==M||Rt!==S||At!==b||Xt!==_)&&(i.blendFuncSeparate(Z[tt],Z[Rt],Z[At],Z[Xt]),M=tt,S=Rt,b=At,_=Xt),(se.equals(w)===!1||Mt!==T)&&(i.blendColor(se.r,se.g,se.b,Mt),w.copy(se),T=Mt),m=O,E=!1}function nt(O,st){O.side===an?_t(i.CULL_FACE):K(i.CULL_FACE);let tt=O.side===yn;st&&(tt=!tt),ut(tt),O.blending===Hr&&O.transparent===!1?rt(vn):rt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Rt=O.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),vt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(O){C!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),C=O)}function ht(O){O!==_f?(K(i.CULL_FACE),O!==L&&(O===v0?i.cullFace(i.BACK):O===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),L=O}function Ft(O){O!==I&&(B&&i.lineWidth(O),I=O)}function vt(O,st,tt){O?(K(i.POLYGON_OFFSET_FILL),(P!==st||U!==tt)&&(P=st,U=tt,o.getReversed()&&(st=-st,tt=-tt),i.polygonOffset(st,tt))):_t(i.POLYGON_OFFSET_FILL)}function Vt(O){O?K(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function jt(O){O===void 0&&(O=i.TEXTURE0+V-1),W!==O&&(i.activeTexture(O),W=O)}function Zt(O,st,tt){tt===void 0&&(W===null?tt=i.TEXTURE0+V-1:tt=W);let Rt=G[tt];Rt===void 0&&(Rt={type:void 0,texture:void 0},G[tt]=Rt),(Rt.type!==O||Rt.texture!==st)&&(W!==tt&&(i.activeTexture(tt),W=tt),i.bindTexture(O,st||at[O]),Rt.type=O,Rt.texture=st)}function z(){const O=G[W];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ne(){try{i.compressedTexImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function ge(){try{i.texSubImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function wt(){try{i.texSubImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function be(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function Yt(){try{i.texStorage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function D(){try{i.texStorage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function A(){try{i.texImage2D(...arguments)}catch(O){ue("WebGLState:",O)}}function q(){try{i.texImage3D(...arguments)}catch(O){ue("WebGLState:",O)}}function mt(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function ot(O,st){u[O]!==st&&(i.pixelStorei(O,st),u[O]=st)}function St(O){H.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),H.copy(O))}function Et(O){ct.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ct.copy(O))}function Q(O,st){let tt=l.get(st);tt===void 0&&(tt=new WeakMap,l.set(st,tt));let Rt=tt.get(O);Rt===void 0&&(Rt=i.getUniformBlockIndex(st,O.name),i.uniformBlockBinding(st,Rt,Rt),tt.set(O,Rt))}function it(O,st,tt){const bt=l.get(st).get(O);c[bt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,tt),c[bt]=tt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,G={},f={},c={},d=new WeakMap,p=[],x=null,g=!1,m=null,v=null,M=null,S=null,y=null,b=null,_=null,w=new Jt(0,0,0),T=0,E=!1,C=null,L=null,I=null,P=null,U=null,H.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:_t,bindFramebuffer:Ot,drawBuffers:X,useProgram:lt,setBlending:rt,setMaterial:nt,setFlipSided:ut,setCullFace:ht,setLineWidth:Ft,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:jt,bindTexture:Zt,unbindTexture:z,compressedTexImage2D:Ne,compressedTexImage3D:ee,texImage2D:A,texImage3D:q,pixelStorei:ot,getParameter:mt,updateUBOMapping:Q,uniformBlockBinding:it,texStorage2D:Yt,texStorage3D:D,texSubImage2D:ge,texSubImage3D:wt,compressedTexSubImage2D:be,compressedTexSubImage3D:Wt,scissor:St,viewport:Et,reset:yt}}function p_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return g?new OffscreenCanvas(D,A):Jr("canvas")}function v(D,A,q){let mt=1;const ot=Yt(D);if((ot.width>q||ot.height>q)&&(mt=q/Math.max(ot.width,ot.height)),mt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const St=Math.floor(mt*ot.width),Et=Math.floor(mt*ot.height);f===void 0&&(f=m(St,Et));const Q=A?m(St,Et):f;return Q.width=St,Q.height=Et,Q.getContext("2d").drawImage(D,0,0,St,Et),Kt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+St+"x"+Et+")."),Q}else return"data"in D&&Kt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),D;return D}function M(D){return D.generateMipmaps}function S(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,A,q,mt,ot,St=!1){if(D!==null){if(i[D]!==void 0)return i[D];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Et;mt&&(Et=t.get("EXT_texture_norm16"),Et||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8),q===i.UNSIGNED_SHORT&&Et&&(Q=Et.R16_EXT),q===i.SHORT&&Et&&(Q=Et.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),A===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8),q===i.UNSIGNED_SHORT&&Et&&(Q=Et.RG16_EXT),q===i.SHORT&&Et&&(Q=Et.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&Et&&(Q=Et.RGB16_EXT),q===i.SHORT&&Et&&(Q=Et.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),A===i.RGBA){const it=St?ma:ce.getTransfer(ot);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=it===Me?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Et&&(Q=Et.RGBA16_EXT),q===i.SHORT&&Et&&(Q=Et.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(D,A){let q;return D?A===null||A===vi||A===Ns?q=i.DEPTH24_STENCIL8:A===Kn?q=i.DEPTH32F_STENCIL8:A===Zr&&(q=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===vi||A===Ns?q=i.DEPTH_COMPONENT24:A===Kn?q=i.DEPTH_COMPONENT32F:A===Zr&&(q=i.DEPTH_COMPONENT16),q}function w(D,A){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ze&&D.minFilter!==Rn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){const A=new WeakRef(D);n.get(D).__ref=A,p.add(A),x.register(D,A,A)}function E(D){const A=n.get(D).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function C(D){I(D.target)}function L(D){P(D.target)}function I(D){D.removeEventListener("dispose",C),E(D),V(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function P(D){D.removeEventListener("dispose",L),E(D),et(D)}function U(){for(const D of p){const A=D.deref();A!==void 0&&(A.isRenderTarget===!0?P(A):I(A))}p.clear(),u.clear()}function V(D){const A=n.get(D);if(A.__webglInit===void 0)return;const q=D.source,mt=d.get(q);if(mt){const ot=mt[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&B(D),Object.keys(mt).length===0&&d.delete(q)}n.remove(D)}function B(D){const A=n.get(D);i.deleteTexture(A.__webglTexture);const q=D.source,mt=d.get(q);delete mt[A.__cacheKey],o.memory.textures--}function et(D){const A=n.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();const q=D.depthTexture;if(q&&q.renderTarget===D&&I(q),D.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let St=0;St<A.__webglFramebuffer[ot].length;St++)i.deleteFramebuffer(A.__webglFramebuffer[ot][St]);else i.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)i.deleteFramebuffer(A.__webglFramebuffer[ot]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const mt=D.textures;for(let ot=0,St=mt.length;ot<St;ot++){const Et=n.get(mt[ot]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(mt[ot])}n.remove(D)}let k=0;function W(){k=0}function G(){return k}function ft(D){k=D}function pt(){const D=k;return D>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,D}function H(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function ct(D,A){const q=n.get(D);if(D.isVideoTexture&&be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){const mt=D.image;if(mt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(q,D,A);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function xt(D,A){const q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){nt(q,D,A);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function at(D,A){const q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){nt(q,D,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function K(D,A){const q=n.get(D);if(D.version>0&&q.__version!==D.version){ut(q,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}const _t={[is]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[kl]:i.MIRRORED_REPEAT},Ot={[Ze]:i.NEAREST,[zf]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},X={[Hf]:i.NEVER,[ou]:i.ALWAYS,[Gf]:i.LESS,[su]:i.LEQUAL,[Vf]:i.EQUAL,[ru]:i.GEQUAL,[Wf]:i.GREATER,[Xf]:i.NOTEQUAL};function lt(D,A){if(A.type===Kn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Rn||A.magFilter===qa||A.magFilter===go||A.magFilter===Ji||A.minFilter===Rn||A.minFilter===qa||A.minFilter===go||A.minFilter===Ji)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,_t[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,_t[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,_t[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ot[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ot[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,X[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ze||A.minFilter!==go&&A.minFilter!==Ji||A.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Tt(D,A){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",C),T(A));const mt=A.source;let ot=d.get(mt);ot===void 0&&(ot={},d.set(mt,ot));const St=H(A);if(St!==D.__cacheKey){ot[St]===void 0&&(ot[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ot[St].usedTimes++;const Et=ot[D.__cacheKey];Et!==void 0&&(ot[D.__cacheKey].usedTimes--,Et.usedTimes===0&&B(A)),D.__cacheKey=St,D.__webglTexture=ot[St].texture}return q}function Z(D,A,q){return Math.floor(Math.floor(D/q)/A)}function rt(D,A,q,mt){const St=D.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,mt,A.data);else{St.sort((O,st)=>O.start-st.start);let Et=0;for(let O=1;O<St.length;O++){const st=St[Et],tt=St[O],Rt=st.start+st.count,bt=Z(tt.start,A.width,4),At=Z(st.start,A.width,4);tt.start<=Rt+1&&bt===At&&Z(tt.start+tt.count-1,A.width,4)===bt?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++Et,St[Et]=tt)}St.length=Et+1;const Q=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let O=0,st=St.length;O<st;O++){const tt=St[O],Rt=Math.floor(tt.start/4),bt=Math.ceil(tt.count/4),At=Rt%A.width,Xt=Math.floor(Rt/A.width),se=bt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,At,Xt,se,Mt,q,mt,A.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function nt(D,A,q){let mt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(mt=i.TEXTURE_3D);const ot=Tt(D,A),St=A.source;e.bindTexture(mt,D.__webglTexture,i.TEXTURE0+q);const Et=n.get(St);if(St.version!==Et.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Mt=ce.getPrimaries(ce.workingColorSpace),qt=A.colorSpace===Zi?null:ce.getPrimaries(A.colorSpace),ne=A.colorSpace===Zi||Mt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let it=v(A.image,!1,s.maxTextureSize);it=Wt(A,it);const yt=r.convert(A.format,A.colorSpace),O=r.convert(A.type);let st=b(A.internalFormat,yt,O,A.normalized,A.colorSpace,A.isVideoTexture);lt(mt,A);let tt;const Rt=A.mipmaps,bt=A.isVideoTexture!==!0,At=Et.__version===void 0||ot===!0,Xt=St.dataReady,se=w(A,it);if(A.isDepthTexture)st=_(A.format===Ni,A.type),At&&(bt?e.texStorage2D(i.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,yt,O,null));else if(A.isDataTexture)if(Rt.length>0){bt&&At&&e.texStorage2D(i.TEXTURE_2D,se,st,Rt[0].width,Rt[0].height);for(let Mt=0,qt=Rt.length;Mt<qt;Mt++)tt=Rt[Mt],bt?Xt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,tt.width,tt.height,yt,O,tt.data):e.texImage2D(i.TEXTURE_2D,Mt,st,tt.width,tt.height,0,yt,O,tt.data);A.generateMipmaps=!1}else bt?(At&&e.texStorage2D(i.TEXTURE_2D,se,st,it.width,it.height),Xt&&rt(A,it,yt,O)):e.texImage2D(i.TEXTURE_2D,0,st,it.width,it.height,0,yt,O,it.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){bt&&At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,st,Rt[0].width,Rt[0].height,it.depth);for(let Mt=0,qt=Rt.length;Mt<qt;Mt++)if(tt=Rt[Mt],A.format!==Jn)if(yt!==null)if(bt){if(Xt)if(A.layerUpdates.size>0){const ne=lh(tt.width,tt.height,A.format,A.type);for(const Lt of A.layerUpdates){const ye=tt.data.subarray(Lt*ne/tt.data.BYTES_PER_ELEMENT,(Lt+1)*ne/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Lt,tt.width,tt.height,1,yt,ye)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,tt.width,tt.height,it.depth,yt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,st,tt.width,tt.height,it.depth,0,tt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,tt.width,tt.height,it.depth,yt,O,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,st,tt.width,tt.height,it.depth,0,yt,O,tt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{bt&&At&&e.texStorage2D(i.TEXTURE_2D,se,st,Rt[0].width,Rt[0].height);for(let Mt=0,qt=Rt.length;Mt<qt;Mt++)tt=Rt[Mt],A.format!==Jn?yt!==null?bt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,tt.width,tt.height,yt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,st,tt.width,tt.height,0,tt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Xt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,tt.width,tt.height,yt,O,tt.data):e.texImage2D(i.TEXTURE_2D,Mt,st,tt.width,tt.height,0,yt,O,tt.data)}else if(A.isDataArrayTexture)if(bt){if(At&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,st,it.width,it.height,it.depth),Xt)if(A.layerUpdates.size>0){const Mt=lh(it.width,it.height,A.format,A.type);for(const qt of A.layerUpdates){const ne=it.data.subarray(qt*Mt/it.data.BYTES_PER_ELEMENT,(qt+1)*Mt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,it.width,it.height,1,yt,O,ne)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,O,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,yt,O,it.data);else if(A.isData3DTexture)bt?(At&&e.texStorage3D(i.TEXTURE_3D,se,st,it.width,it.height,it.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,O,it.data)):e.texImage3D(i.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,yt,O,it.data);else if(A.isFramebufferTexture){if(At)if(bt)e.texStorage2D(i.TEXTURE_2D,se,st,it.width,it.height);else{let Mt=it.width,qt=it.height;for(let ne=0;ne<se;ne++)e.texImage2D(i.TEXTURE_2D,ne,st,Mt,qt,0,yt,O,null),Mt>>=1,qt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){const Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),it.parentNode!==Mt){Mt.appendChild(it),u.add(A),Mt.onpaint=qt=>{const ne=qt.changedElements;for(const Lt of u)ne.includes(Lt.image)&&(Lt.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,it);else{const ne=i.RGBA,Lt=i.RGBA,ye=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,Lt,ye,it)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(bt&&At){const Mt=Yt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,se,st,Mt.width,Mt.height)}for(let Mt=0,qt=Rt.length;Mt<qt;Mt++)tt=Rt[Mt],bt?Xt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,yt,O,tt):e.texImage2D(i.TEXTURE_2D,Mt,st,yt,O,tt);A.generateMipmaps=!1}else if(bt){if(At){const Mt=Yt(it);e.texStorage2D(i.TEXTURE_2D,se,st,Mt.width,Mt.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,O,it)}else e.texImage2D(i.TEXTURE_2D,0,st,yt,O,it);M(A)&&A.mipmapsAutoUpdate===!0&&S(mt),Et.__version=St.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ut(D,A,q){if(A.image.length!==6)return;const mt=Tt(D,A),ot=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);const St=n.get(ot);if(ot.version!==St.__version||mt===!0){e.activeTexture(i.TEXTURE0+q);const Et=ce.getPrimaries(ce.workingColorSpace),Q=A.colorSpace===Zi?null:ce.getPrimaries(A.colorSpace),it=A.colorSpace===Zi||Et===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const yt=A.isCompressedTexture||A.image[0].isCompressedTexture,O=A.image[0]&&A.image[0].isDataTexture,st=[];for(let Lt=0;Lt<6;Lt++)!yt&&!O?st[Lt]=v(A.image[Lt],!0,s.maxCubemapSize):st[Lt]=O?A.image[Lt].image:A.image[Lt],st[Lt]=Wt(A,st[Lt]);const tt=st[0],Rt=r.convert(A.format,A.colorSpace),bt=r.convert(A.type);let At=b(A.internalFormat,Rt,bt,A.normalized,A.colorSpace);const Xt=A.isVideoTexture!==!0,se=St.__version===void 0||mt===!0,Mt=ot.dataReady;let qt=w(A,tt);lt(i.TEXTURE_CUBE_MAP,A);let ne;if(A.isDepthTexture){if(At=_(A.format===Ni,A.type),se)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,At,tt.width,tt.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,At,tt.width,tt.height,0,Rt,bt,null)}else if(yt){Xt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,At,tt.width,tt.height);for(let Lt=0;Lt<6;Lt++){ne=st[Lt].mipmaps;for(let ye=0;ye<ne.length;ye++){const tn=ne[ye];A.format!==Jn?Rt!==null?Xt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye,0,0,tn.width,tn.height,Rt,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye,At,tn.width,tn.height,0,tn.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye,0,0,tn.width,tn.height,Rt,bt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye,At,tn.width,tn.height,0,Rt,bt,tn.data)}}}else{if(ne=A.mipmaps,Xt&&se){ne.length>0&&qt++;const Lt=Yt(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,At,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(O){Xt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,st[Lt].width,st[Lt].height,Rt,bt,st[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,At,st[Lt].width,st[Lt].height,0,Rt,bt,st[Lt].data);for(let ye=0;ye<ne.length;ye++){const Hi=ne[ye].image[Lt].image;Xt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye+1,0,0,Hi.width,Hi.height,Rt,bt,Hi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye+1,At,Hi.width,Hi.height,0,Rt,bt,Hi.data)}}else{Xt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Rt,bt,st[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,At,Rt,bt,st[Lt]);for(let ye=0;ye<ne.length;ye++){const tn=ne[ye];Xt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye+1,0,0,Rt,bt,tn.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ye+1,At,Rt,bt,tn.image[Lt])}}}M(A)&&A.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),St.__version=ot.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ht(D,A,q,mt,ot,St){const Et=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),it=b(q.internalFormat,Et,Q,q.normalized,q.colorSpace),yt=n.get(A),O=n.get(q);if(O.__renderTarget=A,!yt.__hasExternalTextures){const st=Math.max(1,A.width>>St),tt=Math.max(1,A.height>>St);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,St,it,st,tt,A.depth,0,Et,Q,null):e.texImage2D(ot,St,it,st,tt,0,Et,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ot,O.__webglTexture,0,ge(A)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ot,O.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(D,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){const mt=A.depthTexture,ot=mt&&mt.isDepthTexture?mt.type:null,St=_(A.stencilBuffer,ot),Et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(A),St,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(A),St,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,St,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,D)}else{const mt=A.textures;for(let ot=0;ot<mt.length;ot++){const St=mt[ot],Et=r.convert(St.format,St.colorSpace),Q=r.convert(St.type),it=b(St.internalFormat,Et,Q,St.normalized,St.colorSpace);wt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(A),it,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(A),it,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,it,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(D,A,q){const mt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ot=n.get(A.depthTexture);ot.__renderTarget=A;const St=mt?A.depthTexture.image[0]:A.depthTexture.image;(!ot.__webglTexture||St.width!==A.width||St.height!==A.height)&&(St.width=A.width,St.height=A.height,A.depthTexture.needsUpdate=!0),mt?K(A.depthTexture,0):ct(A.depthTexture,0);const Et=ot.__webglTexture,Q=ge(A),it=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,yt=A.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ss)wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,it,Et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,yt,it,Et,0);else if(A.depthTexture.format===Ni)wt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,it,Et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,yt,it,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(D){const A=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const mt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),mt){const ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,mt.removeEventListener("dispose",ot)};mt.addEventListener("dispose",ot),A.__depthDisposeCallback=ot}A.__boundDepthTexture=mt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let mt=0;mt<6;mt++)vt(A.__webglFramebuffer[mt],D,mt);else D.texture.mipmaps.length>0?vt(A.__webglFramebuffer[0],D,0):vt(A.__webglFramebuffer,D,0);else if(q){A.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[mt]),A.__webglDepthbuffer[mt]===void 0)A.__webglDepthbuffer[mt]=i.createRenderbuffer(),Ft(A.__webglDepthbuffer[mt],D,!1);else{const ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,St)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ft(A.__webglDepthbuffer,D,!1);else{const ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(D,A,q){const mt=n.get(D);A!==void 0&&ht(mt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Vt(D)}function Zt(D){const A=D.texture,q=n.get(D),mt=n.get(A);D.addEventListener("dispose",L),T(D);const ot=D.textures,St=D.isWebGLCubeRenderTarget===!0,Et=ot.length>1;if(Et||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=A.version,o.memory.textures++),St){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let it=0;it<A.mipmaps.length;it++)q.__webglFramebuffer[Q][it]=i.createFramebuffer()}else q.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)q.__webglFramebuffer[Q]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Et)for(let Q=0,it=ot.length;Q<it;Q++){const yt=n.get(ot[Q]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&wt(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<ot.length;Q++){const it=ot[Q];q.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);const yt=r.convert(it.format,it.colorSpace),O=r.convert(it.type),st=b(it.internalFormat,yt,O,it.normalized,it.colorSpace,D.isXRRenderTarget===!0),tt=ge(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,st,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),lt(i.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)ht(q.__webglFramebuffer[Q][it],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,it);else ht(q.__webglFramebuffer[Q],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(A)?S(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let Q=0,it=ot.length;Q<it;Q++){const yt=ot[Q],O=n.get(yt);let st=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,O.__webglTexture),lt(st,yt),ht(q.__webglFramebuffer,D,yt,i.COLOR_ATTACHMENT0+Q,st,0),M(yt)&&S(st)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,mt.__webglTexture),lt(Q,A),A.mipmaps.length>0)for(let it=0;it<A.mipmaps.length;it++)ht(q.__webglFramebuffer[it],D,A,i.COLOR_ATTACHMENT0,Q,it);else ht(q.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,Q,0);M(A)?S(Q):A.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Vt(D)}function z(D){const A=D.textures;for(let q=0,mt=A.length;q<mt;q++){const ot=A[q];if(M(ot)&&ot.mipmapsAutoUpdate===!0){const St=y(D),Et=n.get(ot).__webglTexture;e.bindTexture(St,Et),S(St),e.unbindTexture()}}}const Ne=[];function ee(D){if(D.samples>0){if(wt(D)===!1){const A=D.textures,q=D.width,mt=D.height;let ot=i.COLOR_BUFFER_BIT;const St=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(D),Q=A.length>1;if(Q)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const O=n.get(A[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,q,mt,0,0,q,mt,ot,i.NEAREST),c===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+yt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ne.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const O=n.get(A[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){const A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ge(D){return Math.min(s.maxSamples,D.samples)}function wt(D){const A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function be(D){const A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function Wt(D,A){const q=D.colorSpace,mt=D.format,ot=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==pa&&q!==Zi&&(ce.getTransfer(q)===Me?(mt!==Jn||ot!==Tn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",q)),A}function Yt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=pt,this.resetTextureUnits=W,this.getTextureUnits=G,this.setTextureUnits=ft,this.setTexture2D=ct,this.setTexture2DArray=xt,this.setTexture3D=at,this.setTextureCube=K,this.rebindTextures=jt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=wt,this.dispose=U}function m_(i,t){function e(n,s=Zi){let r;const o=ce.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===Jn)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===Oc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Gl||n===Vl||n===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===ua||n===Kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xl||n===ql)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===fa||n===gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class __{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Su(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Sn({vertexShader:g_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v_ extends ls{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",g=new __,m={},v=e.getContextAttributes();let M=null,S=null;const y=[],b=[],_=new dt;let w=null,T=null;const E=new Gn;E.viewport=new ze;const C=new Gn;C.viewport=new ze;const L=[E,C],I=new Ap;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ct=y[H];return ct===void 0&&(ct=new Qa,y[H]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(H){let ct=y[H];return ct===void 0&&(ct=new Qa,y[H]=ct),ct.getGripSpace()},this.getHand=function(H){let ct=y[H];return ct===void 0&&(ct=new Qa,y[H]=ct),ct.getHandSpace()};function V(H){const ct=b.indexOf(H.inputSource);if(ct===-1)return;const xt=y[ct];xt!==void 0&&(xt.update(H.inputSource,H.frame,l||o),xt.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",et);for(let H=0;H<y.length;H++){const ct=b[H];ct!==null&&(b[H]=null,y[H].disconnect(ct))}P=null,U=null,g.reset();for(const H in m)delete m[H];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,S=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),T!==null){const H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,at=null,K=null;v.depth&&(K=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=v.stencil?Ni:ss,at=v.stencil?Ns:vi);const _t={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(_t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new zn(f.textureWidth,f.textureHeight,{format:Jn,type:Tn,depthTexture:new Os(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const xt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new zn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(H){for(let ct=0;ct<H.removed.length;ct++){const xt=H.removed[ct],at=b.indexOf(xt);at>=0&&(b[at]=null,y[at].disconnect(xt))}for(let ct=0;ct<H.added.length;ct++){const xt=H.added[ct];let at=b.indexOf(xt);if(at===-1){for(let _t=0;_t<y.length;_t++)if(_t>=b.length){b.push(xt),at=_t;break}else if(b[_t]===null){b[_t]=xt,at=_t;break}if(at===-1)break}const K=y[at];K&&K.connect(xt)}}function k(H,ct){ct===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ct.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ct=H.near,xt=H.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),I.near=C.near=E.near=ct,I.far=C.far=E.far=xt,(P!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,U=I.far),I.layers.mask=H.layers.mask|6,E.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;const at=H.parent,K=I.cameras;k(I,at);for(let _t=0;_t<K.length;_t++)k(K[_t],at);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),W(H,I,at)};function W(H,ct,xt){xt===null?H.matrix.copy(ct.matrixWorld):(H.matrix.copy(xt.matrixWorld),H.matrix.invert(),H.matrix.multiply(ct.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ct.projectionMatrix),H.projectionMatrixInverse.copy(ct.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=jr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(H){c=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(H){return m[H]};let G=null;function ft(H,ct){if(h=ct.getViewerPose(l||o),p=ct,h!==null){const xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let at=!1;xt.length!==I.cameras.length&&(I.cameras.length=0,at=!0);for(let X=0;X<xt.length;X++){const lt=xt[X];let Tt=null;if(d!==null)Tt=d.getViewport(lt);else{const rt=u.getViewSubImage(f,lt);Tt=rt.viewport,X===0&&(t.setRenderTargetTextures(S,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(S))}let Z=L[X];Z===void 0&&(Z=new Gn,Z.layers.enable(X),Z.viewport=new ze,L[X]=Z),Z.matrix.fromArray(lt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(lt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),X===0&&(I.matrix.copy(Z.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),at===!0&&I.cameras.push(Z)}const K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const X=u.getDepthInformation(xt[0]);X&&X.isValid&&X.texture&&g.init(X,s.renderState)}if(K&&K.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let X=0;X<xt.length;X++){const lt=xt[X].camera;if(lt){let Tt=m[lt];Tt||(Tt=new Su,m[lt]=Tt);const Z=u.getCameraImage(lt);Tt.sourceTexture=Z}}}}for(let xt=0;xt<y.length;xt++){const at=b[xt],K=y[xt];at!==null&&K!==void 0&&K.update(at,ct,l||o)}G&&G(H,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}const pt=new Uu;pt.setAnimationLoop(ft),this.setAnimationLoop=function(H){G=H},this.dispose=function(){}}}const M_=new fe,Xu=new Qt;Xu.set(-1,0,0,0,1,0,0,0,1);function S_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Du(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const v=t.get(m),M=v.envMap,S=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,t,e,n){let s={},r={};function o(v,M){const S=M.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,M){let S=s[v.id];S===void 0&&(p(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",g));const y=M.program;n.updateUBOMapping(v,y);const b=t.render.frame;r[v.id]!==b&&(l(v),r[v.id]=b)}function c(v){const M=i.createBuffer(),S=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,y),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(v){const M=s[v.id],S=v.uniforms,y=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,_=S.length;b<_;b++){const w=S[b];if(Array.isArray(w))for(let T=0,E=w.length;T<E;T++)h(w[T],b,T,y);else h(w,b,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,S,y){if(f(v,M,S,y)===!0){const b=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let T=0;T<_.length;T++){const E=_[T],C=x(E,!0);u(E,v.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function f(v,M,S,y){const b=v.value,_=M+"_"+S;if(Array.isArray(b)){y[_]===void 0&&(y[_]=[]);const w=y[_];let T=!1;for(let E=0;E<b.length;E++)d(b[E],w,E)===!0&&(T=!0);return T}return d(b,y,_)}function d(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{const y=M[S];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function p(v){const M=v.uniforms;let S=0;const y=16;for(let _=0,w=M.length;_<w;_++){const T=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,C=T.length;E<C;E++){const L=T[E],I=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(M[_])||Array.isArray(L.value);let U=S;for(let B=0,et=I.length;B<et;B++){const k=I[B],W=x(k,P),G=S%y,ft=G%W.boundary,pt=G+ft;S+=ft,pt!==0&&y-pt<W.storage&&(S+=y-pt),B===0&&(U=S),S+=W.storage}const V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((S-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}const b=S%y;return b>0&&(S+=y-b),v.__size=S,v.__cache={},this}function x(v,M){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){const M=v.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}const b_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let li=null;function w_(){return li===null&&(li=new Aa(b_,16,16,Us,Pn),li.name="DFG_LUT",li.minFilter=Rn,li.magFilter=Rn,li.wrapS=Ii,li.wrapT=Ii,li.generateMipmaps=!1,li.needsUpdate=!0),li}class E_{constructor(t={}){const{canvas:e=Yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=d,g=new Set([zc,Oc,Uc]),m=new Set([Tn,vi,Zr,Ns,Lc,Ic]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let y=null,b=null;const _=[],w=[];let T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,L=null,I=null,P=null,U=null;this._outputColorSpace=dn;let V=0,B=0,et=null,k=-1,W=null;const G=new ze,ft=new ze;let pt=null;const H=new Jt(0);let ct=0,xt=e.width,at=e.height,K=1,_t=null,Ot=null;const X=new ze(0,0,xt,at),lt=new ze(0,0,xt,at);let Tt=!1;const Z=new Qr,rt=new Xc;let nt=!1,ut=!1;const ht=new fe,Ft=new N,vt=new ze,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Zt(){return et===null?K:1}let z=n;function Ne(R,F){return e.getContext(R,F)}let ee,ge,wt,be,Wt,Yt,D,A,q,mt,ot,St,Et,Q,it,yt,O,st,tt,Rt,bt,At,Xt;try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wc}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){const F="webgl2";if(z=Ne(F,R),z===null)throw Ne(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(R){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ue("WebGLRenderer: "+R.message),R}function se(){ee=new R1(z),ee.init(),bt=new m_(z,ee),ge=new x1(z,ee,t,bt),wt=new d_(z,ee),ge.reversedDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),I=z.createFramebuffer(),P=z.createFramebuffer(),U=z.createFramebuffer(),be=new D1(z),Wt=new Qx,Yt=new p_(z,ee,wt,Wt,ge,bt,be),D=new A1(E),A=new Ip(z),At=new m1(z,A),q=new C1(z,A,be,At),mt=new I1(z,q,A,At,be),st=new L1(z,ge,Yt),it=new _1(Wt),ot=new jx(E,D,ee,ge,At,it),St=new S_(E,Wt),Et=new e_,Q=new a_(ee),O=new p1(E,D,wt,mt,p,c),yt=new f_(E,mt,ge),Xt=new y_(z,be,ge,wt),tt=new g1(z,ee,be),Rt=new P1(z,ee,be),be.programs=ot.programs,E.capabilities=ge,E.extensions=ee,E.properties=Wt,E.renderLists=Et,E.shadowMap=yt,E.state=wt,E.info=be}x!==Tn&&(T=new U1(x,e.width,e.height,a,s,r));const Mt=new v_(E,z);this.xr=Mt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(xt,at,!1))},this.getSize=function(R){return R.set(xt,at)},this.setSize=function(R,F,J=!0){if(Mt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=R,at=F,e.width=Math.floor(R*K),e.height=Math.floor(F*K),J===!0&&(e.style.width=R+"px",e.style.height=F+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(xt*K,at*K).floor()},this.setDrawingBufferSize=function(R,F,J){xt=R,at=F,K=J,e.width=Math.floor(R*J),e.height=Math.floor(F*J),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(x===Tn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(G)},this.getViewport=function(R){return R.copy(X)},this.setViewport=function(R,F,J,Y){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,F,J,Y),wt.viewport(G.copy(X).multiplyScalar(Zt()).round())},this.getScissor=function(R){return R.copy(lt)},this.setScissor=function(R,F,J,Y){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,F,J,Y),wt.scissor(ft.copy(lt).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(R){wt.setScissorTest(Tt=R)},this.setOpaqueSort=function(R){_t=R},this.setTransparentSort=function(R){Ot=R},this.getClearColor=function(R){return R.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,J=!0){let Y=0;if(R){let $=!1;if(et!==null){const Pt=et.texture.format;$=g.has(Pt)}if($){const Pt=et.texture.type,Bt=m.has(Pt),Ct=O.getClearColor(),Nt=O.getClearAlpha(),Gt=Ct.r,te=Ct.g,ae=Ct.b;Bt?(v[0]=Gt,v[1]=te,v[2]=ae,v[3]=Nt,z.clearBufferuiv(z.COLOR,0,v)):(M[0]=Gt,M[1]=te,M[2]=ae,M[3]=Nt,z.clearBufferiv(z.COLOR,0,M))}else Y|=z.COLOR_BUFFER_BIT}F&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),O.dispose(),Et.dispose(),Q.dispose(),Yt.dispose(),Wt.dispose(),D.dispose(),mt.dispose(),q.dispose(),At.dispose(),Xt.dispose(),ot.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",c0),Mt.removeEventListener("sessionend",h0),us.stop()};function qt(R){R.preventDefault(),ga("WebGLRenderer: Context Lost."),C=!0}function ne(){ga("WebGLRenderer: Context Restored."),C=!1;const R=be.autoReset,F=yt.enabled,J=yt.autoUpdate,Y=yt.needsUpdate,$=yt.type;se(),be.autoReset=R,yt.enabled=F,yt.autoUpdate=J,yt.needsUpdate=Y,yt.type=$}function Lt(R){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ye(R){const F=R.target;F.removeEventListener("dispose",ye),tn(F)}function tn(R){Hi(R),Wt.remove(R)}function Hi(R){const F=Wt.get(R).programs;F!==void 0&&(F.forEach(function(J){ot.releaseProgram(J)}),R.isShaderMaterial&&ot.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,J,Y,$,Pt){F===null&&(F=Vt);const Bt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ct=mf(R,F,J,Y,$);wt.setMaterial(Y,Bt);let Nt=J.index,Gt=1;if(Y.wireframe===!0){if(Nt=q.getWireframeAttribute(J),Nt===void 0)return;Gt=2}const te=J.drawRange,ae=J.attributes.position;let kt=te.start*Gt,le=(te.start+te.count)*Gt;Pt!==null&&(kt=Math.max(kt,Pt.start*Gt),le=Math.min(le,(Pt.start+Pt.count)*Gt)),Nt!==null?(kt=Math.max(kt,0),le=Math.min(le,Nt.count)):ae!=null&&(kt=Math.max(kt,0),le=Math.min(le,ae.count));const Ve=le-kt;if(Ve<0||Ve===1/0)return;At.setup($,Y,Ct,J,Nt);let De,Ee=tt;if(Nt!==null&&(De=A.get(Nt),Ee=Rt,Ee.setIndex(De)),$.isMesh)Y.wireframe===!0?(wt.setLineWidth(Y.wireframeLinewidth*Zt()),Ee.setMode(z.LINES)):Ee.setMode(z.TRIANGLES);else if($.isLine){let cn=Y.linewidth;cn===void 0&&(cn=1),wt.setLineWidth(cn*Zt()),$.isLineSegments?Ee.setMode(z.LINES):$.isLineLoop?Ee.setMode(z.LINE_LOOP):Ee.setMode(z.LINE_STRIP)}else $.isPoints?Ee.setMode(z.POINTS):$.isSprite&&Ee.setMode(z.TRIANGLES);if($.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const cn=$._multiDrawStarts,Ht=$._multiDrawCounts,gn=$._multiDrawCount,xe=Nt?A.get(Nt).bytesPerElement:1,fs=Wt.get(Y).currentProgram.getUniforms();for(let hn=0;hn<gn;hn++)fs.setValue(z,"_gl_DrawID",hn),Ee.render(cn[hn]/xe,Ht[hn])}else if($.isInstancedMesh)Ee.renderInstances(kt,Ve,$.count);else if(J.isInstancedBufferGeometry){const cn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ht=Math.min(J.instanceCount,cn);Ee.renderInstances(kt,Ve,Ht)}else Ee.render(kt,Ve)};function l0(R,F,J,Y){L!==null&&R.isNodeMaterial&&L.setObject(Y,R),nt===!0&&it.setState(R,J,!1),R.transparent===!0&&R.side===an&&R.forceSinglePass===!1?(R.side=yn,R.needsUpdate=!0,vr(R,F,Y),R.side=Is,R.needsUpdate=!0,vr(R,F,Y),R.side=an):vr(R,F,Y)}this.compile=function(R,F,J=null){J===null&&(J=R),L!==null&&L.renderStart(R,F,J),b=Q.get(J),b.init(F),w.push(b),J.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),R!==J&&R.traverseVisible(function($){$.isLight&&$.layers.test(F.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),ut=this.localClippingEnabled,nt=it.init(this.clippingPlanes,ut),nt===!0&&it.setGlobalState(this.clippingPlanes,F),L!==null&&yt.render(b.state.shadowsArray,J,F);const Y=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Pt=$.material;if(Pt)if(Array.isArray(Pt))for(let Bt=0;Bt<Pt.length;Bt++){const Ct=Pt[Bt];l0(Ct,J,F,$),Y.add(Ct)}else l0(Pt,J,F,$),Y.add(Pt)}),b=w.pop(),L!==null&&L.renderEnd(),Y},this.compileAsync=function(R,F,J=null){const Y=this.compile(R,F,J);return new Promise($=>{function Pt(){if(Y.forEach(function(Bt){const Nt=Wt.get(Bt).currentProgram;(Nt===void 0||Nt.isReady())&&Y.delete(Bt)}),Y.size===0){$(R);return}setTimeout(Pt,10)}ee.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ga=null;function df(R){Ga&&Ga(R)}function c0(){us.stop()}function h0(){us.start()}const us=new Uu;us.setAnimationLoop(df),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(R){Ga=R,Mt.setAnimationLoop(R),R===null?us.stop():us.start()},Mt.addEventListener("sessionstart",c0),Mt.addEventListener("sessionend",h0),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(R,F);const J=Mt.enabled===!0&&Mt.isPresenting===!0,Y=T!==null&&(et===null||J)&&T.begin(E,et);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(F),F=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,F,et),b=Q.get(R,w.length),b.init(F),b.state.textureUnits=Yt.getTextureUnits(),w.push(b),ht.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?rt.setFromArrayCamera(F):Z.setFromProjectionMatrix(ht,jn,F.reversedDepth),ut=this.localClippingEnabled,nt=it.init(this.clippingPlanes,ut),y=Et.get(R,_.length),y.init(),_.push(y),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){const Bt=E.xr.getDepthSensingMesh();Bt!==null&&Va(Bt,F,-1/0,E.sortObjects)}Va(R,F,0,E.sortObjects),y.finish(),L!==null&&L.updateLights(b.state.lightsArray),E.sortObjects===!0&&y.sort(_t,Ot),jt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,jt&&O.addToRenderList(y,R),this.info.autoReset===!0&&this.info.reset(),nt===!0&&it.beginShadows();const $=b.state.shadowsArray;if(yt.render($,R,F),nt===!0&&it.endShadows(),(Y&&T.hasRenderPass())===!1){const Bt=y.opaque,Ct=y.transmissive;if(b.setupLights(),F.isArrayCamera){const Nt=F.cameras;if(Ct.length>0)for(let Gt=0,te=Nt.length;Gt<te;Gt++){const ae=Nt[Gt];f0(Bt,Ct,R,ae)}jt&&O.render(R);for(let Gt=0,te=Nt.length;Gt<te;Gt++){const ae=Nt[Gt];u0(y,R,ae,ae.viewport)}}else Ct.length>0&&f0(Bt,Ct,R,F),jt&&O.render(R),u0(y,R,F)}et!==null&&B===0&&(Yt.updateMultisampleRenderTarget(et),Yt.updateRenderTargetMipmap(et)),Y&&T.end(E),R.isScene===!0&&R.onAfterRender(E,R,F),At.resetDefaultState(),k=-1,W=null,w.pop(),w.length>0?(b=w[w.length-1],Yt.setTextureUnits(b.state.textureUnits),nt===!0&&it.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?y=_[_.length-1]:y=null,L!==null&&L.renderEnd()};function Va(R,F,J,Y){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){const Bt=F.isArrayCamera?rt:Z;if(!R.frustumCulled||R.intersectsFrustum(Bt)){Y&&vt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ht);const Ct=mt.update(R),Nt=R.material;Nt.visible&&y.push(R,Ct,Nt,J,vt.z,null,F)}}else if(R.isMesh||R.isLine||R.isPoints){const Bt=F.isArrayCamera?rt:Z;if(!R.frustumCulled||R.intersectsFrustum(Bt)){const Ct=mt.update(R),Nt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),vt.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),vt.copy(Ct.boundingSphere.center)),vt.applyMatrix4(R.matrixWorld).applyMatrix4(ht)),Array.isArray(Nt)){const Gt=Ct.groups;for(let te=0,ae=Gt.length;te<ae;te++){const kt=Gt[te],le=Nt[kt.materialIndex];le&&le.visible&&y.push(R,Ct,le,J,vt.z,kt,F)}}else Nt.visible&&y.push(R,Ct,Nt,J,vt.z,null,F)}}}const Pt=R.children;for(let Bt=0,Ct=Pt.length;Bt<Ct;Bt++)Va(Pt[Bt],F,J,Y)}function u0(R,F,J,Y){const{opaque:$,transmissive:Pt,transparent:Bt}=R;b.setupLightsView(J),nt===!0&&it.setGlobalState(E.clippingPlanes,J),Y&&wt.viewport(G.copy(Y)),$.length>0&&po($,F,J),Pt.length>0&&po(Pt,F,J),Bt.length>0&&po(Bt,F,J),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function f0(R,F,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){const kt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new zn(1,1,{generateMipmaps:!0,type:kt?Pn:Tn,minFilter:Ji,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const Pt=b.state.transmissionRenderTarget[Y.id],Bt=Y.viewport||G;Pt.setSize(Bt.z*E.transmissionResolutionScale,Bt.w*E.transmissionResolutionScale);const Ct=E.getRenderTarget(),Nt=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(Pt),E.getClearColor(H),ct=E.getClearAlpha(),ct<1&&E.setClearColor(16777215,.5),E.clear(),jt&&O.render(J);const te=E.toneMapping;E.toneMapping=Oi;const ae=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),nt===!0&&it.setGlobalState(E.clippingPlanes,Y),po(R,J,Y),Yt.updateMultisampleRenderTarget(Pt),Yt.updateRenderTargetMipmap(Pt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let le=0,Ve=F.length;le<Ve;le++){const De=F[le],{object:Ee,geometry:cn,material:Ht,group:gn}=De;if(Ht.side===an&&Ee.layers.test(Y.layers)){const xe=Ht.side;Ht.side=yn,Ht.needsUpdate=!0,d0(Ee,J,Y,cn,Ht,gn),Ht.side=xe,Ht.needsUpdate=!0,kt=!0}}kt===!0&&(Yt.updateMultisampleRenderTarget(Pt),Yt.updateRenderTargetMipmap(Pt))}E.setRenderTarget(Ct,Nt,Gt),E.setClearColor(H,ct),ae!==void 0&&(Y.viewport=ae),E.toneMapping=te}function po(R,F,J){const Y=F.isScene===!0?F.overrideMaterial:null;for(let $=0,Pt=R.length;$<Pt;$++){const Bt=R[$],{object:Ct,geometry:Nt,group:Gt}=Bt;let te=Bt.material;te.allowOverride===!0&&Y!==null&&(te=Y),Ct.layers.test(J.layers)&&d0(Ct,F,J,Nt,te,Gt)}}function d0(R,F,J,Y,$,Pt){L!==null&&$.isNodeMaterial&&L.setObject(R,$),R.onBeforeRender(E,F,J,Y,$,Pt),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(E,F,J,Y,R,Pt),$.transparent===!0&&$.side===an&&$.forceSinglePass===!1?($.side=yn,$.needsUpdate=!0,E.renderBufferDirect(J,F,Y,$,R,Pt),$.side=Is,$.needsUpdate=!0,E.renderBufferDirect(J,F,Y,$,R,Pt),$.side=an):E.renderBufferDirect(J,F,Y,$,R,Pt),R.onAfterRender(E,F,J,Y,$,Pt)}function p0(R){let F=0;for(const J of R)J.texture!==null&&F++;return F}function vr(R,F,J){F.isScene!==!0&&(F=Vt);const Y=Wt.get(R),$=b.state.lights,Pt=b.state.shadowsArray,Bt=$.state.version,Ct=ot.getParameters(R,$.state,Pt,F,J,b.state.lightProbeGridArray),Nt=ot.getProgramCacheKey(Ct);let Gt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,Y.fog=F.fog;const te=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=D.get(R.envMap||Y.environment,te),Y.envMapRotation=Y.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Gt===void 0&&(R.addEventListener("dispose",ye),Gt=new Map,Y.programs=Gt,Y.programVariants=new Map);let ae=Gt.get(Nt);if(ae!==void 0){if(Y.currentProgram===ae&&Y.lightsStateVersion===Bt)return g0(R,Ct),ae}else Ct.uniforms=ot.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,J,Ct),R.onBeforeCompile(Ct,E),ae=ot.acquireProgram(Ct,Nt),Gt.set(Nt,ae),Y.uniforms=Ct.uniforms;const kt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=it.uniform),g0(R,Ct),Y.needsLights=xf(R),Y.lightsStateVersion=Bt,Y.needsLights&&(kt.ambientLightColor.value=$.state.ambient,kt.lightProbe.value=$.state.probe,kt.sunLights.value=$.state.sun,kt.sunLightShadows.value=$.state.sunShadow,kt.directionalLights.value=$.state.directional,kt.directionalLightShadows.value=$.state.directionalShadow,kt.spotLights.value=$.state.spot,kt.spotLightShadows.value=$.state.spotShadow,kt.rectAreaLights.value=$.state.rectArea,kt.ltc_1.value=$.state.rectAreaLTC1,kt.ltc_2.value=$.state.rectAreaLTC2,kt.pointLights.value=$.state.point,kt.pointLightShadows.value=$.state.pointShadow,kt.hemisphereLights.value=$.state.hemi,kt.sunShadowMatrix.value=$.state.sunShadowMatrix,kt.sunShadowCascade.value=$.state.sunShadowCascade,kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,kt.spotLightMatrix.value=$.state.spotLightMatrix,kt.spotLightMap.value=$.state.spotLightMap,kt.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=p0(b.state.lightProbeGridArray),Y.currentProgram=ae,Y.uniformsList=null,ae}function pf(R,F,J,Y,$){const Pt=Wt.get(R),Bt=Pt.currentProgram.id+","+Y+","+$;let Ct=Pt.programVariants.get(Bt);return Ct===void 0?(Ct=vr(R,F,J),Pt.programVariants.set(Bt,Ct)):(Pt.currentProgram=Ct,Pt.uniformsList=null,Pt.outputColorSpace=Y,Pt.toneMapping=$),Ct}function m0(R){if(R.uniformsList===null){const F=R.currentProgram.getUniforms();R.uniformsList=sa.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function g0(R,F){const J=Wt.get(R);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function mf(R,F,J,Y,$){F.isScene!==!0&&(F=Vt),Yt.resetTextureUnits();const Pt=F.fog,Bt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?F.environment:null,Ct=et===null?E.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ce.workingColorSpace,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Gt=D.get(Y.envMap||Bt,Nt),te=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ae=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),kt=!!J.morphAttributes.position,le=!!J.morphAttributes.normal,Ve=!!J.morphAttributes.color;let De=Oi;Y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(De=E.toneMapping);const Ee=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,cn=Ee!==void 0?Ee.length:0,Ht=Wt.get(Y),gn=b.state.lights;if(nt===!0&&(ut===!0||R!==W)){const Ue=R===W&&Y.id===k;it.setState(Y,R,Ue)}let xe=!1,fs=!1;Y.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==gn.state.version||$.isBatchedMesh&&Ht.batching===!1||!$.isBatchedMesh&&Ht.batching===!0||$.isBatchedMesh&&Ht.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ht.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ht.instancing===!1||!$.isInstancedMesh&&Ht.instancing===!0||$.isSkinnedMesh&&Ht.skinning===!1||!$.isSkinnedMesh&&Ht.skinning===!0||$.isInstancedMesh&&Ht.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ht.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ht.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ht.instancingMorph===!1&&$.morphTexture!==null||Ht.envMap!==Gt||Y.fog===!0&&Ht.fog!==Pt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==it.numPlanes||Ht.numIntersection!==it.numIntersection)||Ht.vertexAlphas!==te||Ht.vertexTangents!==ae||Ht.morphTargets!==kt||Ht.morphNormals!==le||Ht.morphColors!==Ve||Ht.morphTargetsCount!==cn||Ht.numLightProbeGrids!==p0(b.state.lightProbeGridArray)?xe=!0:(Ht.outputColorSpace!==Ct||Ht.toneMapping!==De)&&(fs=!0):(xe=!0,Ht.__version=Y.version);let hn=Ht.currentProgram;(xe===!0||fs===!0)&&(hn=fs===!0?pf(Y,F,$,Ct,De):vr(Y,F,$),L&&Y.isNodeMaterial&&L.onUpdateProgram(Y,hn,Ht));let mo=!1,Gi=!1,ds=!1;const de=hn.getUniforms(),rn=Ht.uniforms;if(wt.useProgram(hn.program)&&(mo=!0,Gi=!0,ds=!0),Y.id!==k&&(k=Y.id,Gi=!0),mo||W!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),de.setValue(z,"projectionMatrix",R.projectionMatrix),de.setValue(z,"viewMatrix",R.matrixWorldInverse);const en=de.map.cameraPosition;en!==void 0&&en.setValue(z,Ft.setFromMatrixPosition(R.matrixWorld)),ge.logarithmicDepthBuffer&&de.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&de.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,Gi=!0,ds=!0)}if(Ht.needsLights&&(gn.state.sunShadowMap.length>0&&de.setValue(z,"sunShadowMap",gn.state.sunShadowMap,Yt),gn.state.directionalShadowMap.length>0&&de.setValue(z,"directionalShadowMap",gn.state.directionalShadowMap,Yt),gn.state.spotShadowMap.length>0&&de.setValue(z,"spotShadowMap",gn.state.spotShadowMap,Yt),gn.state.pointShadowMap.length>0&&de.setValue(z,"pointShadowMap",gn.state.pointShadowMap,Yt)),$.isSkinnedMesh){de.setOptional(z,$,"bindMatrix"),de.setOptional(z,$,"bindMatrixInverse");const Ue=$.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),de.setValue(z,"boneTexture",Ue.boneTexture,Yt))}$.isBatchedMesh&&(de.setOptional(z,$,"batchingTexture"),de.setValue(z,"batchingTexture",$._matricesTexture,Yt),de.setOptional(z,$,"batchingIdTexture"),de.setValue(z,"batchingIdTexture",$._indirectTexture,Yt),de.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&de.setValue(z,"batchingColorTexture",$._colorsTexture,Yt));const Xn=J.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&st.update($,J,hn),(Gi||Ht.receiveShadow!==$.receiveShadow)&&(Ht.receiveShadow=$.receiveShadow,de.setValue(z,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=w_()),Gi){if(de.setValue(z,"toneMappingExposure",E.toneMappingExposure),Ht.needsLights&&gf(rn,ds),Pt&&Y.fog===!0&&St.refreshFogUniforms(rn,Pt),St.refreshMaterialUniforms(rn,Y,K,at,b.state.transmissionRenderTarget[R.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){const Ue=S;let en=0;for(const wi of b.state.lightProbeGridArray)wi.texture!==null&&(Ue.textures[en]=wi.texture,Ue.min[en]=wi.boundingBox.min,Ue.max[en]=wi.boundingBox.max,Ue.resolution[en]=wi.resolution,en++);for(const wi in Ue)Ue[wi].length=en;rn.probesSH.value=Ue.textures,rn.probesMin.value=Ue.min,rn.probesMax.value=Ue.max,rn.probesResolution.value=Ue.resolution}sa.upload(z,m0(Ht),rn,Yt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(sa.upload(z,m0(Ht),rn,Yt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&de.setValue(z,"center",$.center),de.setValue(z,"modelViewMatrix",$.modelViewMatrix),de.setValue(z,"normalMatrix",$.normalMatrix),de.setValue(z,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){const Ue=Y.uniformsGroups;for(let en=0,wi=Ue.length;en<wi;en++){const _0=Ue[en];Xt.update(_0,hn),Xt.bind(_0,hn)}}return hn}function gf(R,F){R.ambientLightColor.needsUpdate=F,R.lightProbe.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function xf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(R,F,J){const Y=Wt.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Wt.get(R.texture).__webglTexture=F,Wt.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){const J=Wt.get(R);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,J=0){et=R,V=F,B=J;let Y=null,$=!1,Pt=!1;if(R){const Ct=Wt.get(R);if(Ct.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(z.FRAMEBUFFER,Ct.__webglFramebuffer),G.copy(R.viewport),ft.copy(R.scissor),pt=R.scissorTest,wt.viewport(G),wt.scissor(ft),wt.setScissorTest(pt),k=-1;return}else if(Ct.__webglFramebuffer===void 0)Yt.setupRenderTarget(R);else if(Ct.__hasExternalTextures)Yt.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const te=R.depthTexture;if(Ct.__boundDepthTexture!==te){if(te!==null&&Wt.has(te)&&(R.width!==te.image.width||R.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(R)}}const Nt=R.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Pt=!0);const Gt=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?Y=Gt[F][J]:Y=Gt[F],$=!0):R.samples>0&&Yt.useMultisampledRTT(R)===!1?Y=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[J]:Y=Gt,G.copy(R.viewport),ft.copy(R.scissor),pt=R.scissorTest}else G.copy(X).multiplyScalar(K).floor(),ft.copy(lt).multiplyScalar(K).floor(),pt=Tt;if(J!==0&&(Y=I),wt.bindFramebuffer(z.FRAMEBUFFER,Y)&&wt.drawBuffers(R,Y),wt.viewport(G),wt.scissor(ft),wt.setScissorTest(pt),$){const Ct=Wt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,J)}else if(Pt){const Ct=F;for(let Nt=0;Nt<R.textures.length;Nt++){const Gt=Wt.get(R.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,Gt.__webglTexture,J,Ct)}}else if(R!==null&&J!==0){const Ct=Wt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ct.__webglTexture,J)}k=-1};function x0(R){const F=Wt.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=ge.textureFormatReadable(R.format),F.__typeReadable=ge.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,J,Y,$,Pt,Bt,Ct=0){if(!(R&&R.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){wt.bindFramebuffer(z.FRAMEBUFFER,Nt);try{const Gt=R.textures[Ct],te=Gt.format,ae=Gt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);const kt=x0(Gt);if(kt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-Y&&J>=0&&J<=R.height-$&&z.readPixels(F,J,Y,$,bt.convert(te),bt.convert(ae),Pt)}finally{const Gt=et!==null?Wt.get(et).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,F,J,Y,$,Pt,Bt,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Nt=Nt[Bt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(F>=0&&F<=R.width-Y&&J>=0&&J<=R.height-$){wt.bindFramebuffer(z.FRAMEBUFFER,Nt);const Gt=R.textures[Ct],te=Gt.format,ae=Gt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ct);const kt=x0(Gt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const le=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.bufferData(z.PIXEL_PACK_BUFFER,Pt.byteLength,z.STREAM_READ),z.readPixels(F,J,Y,$,bt.convert(te),bt.convert(ae),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Ve=et!==null?Wt.get(et).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Ve);const De=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await $f(z,De,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,le),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(le),z.deleteSync(De),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,J=0){const Y=Math.pow(2,-J),$=Math.floor(R.image.width*Y),Pt=Math.floor(R.image.height*Y),Bt=F!==null?F.x:0,Ct=F!==null?F.y:0;Yt.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Bt,Ct,$,Pt),wt.unbindTexture()},this.copyTextureToTexture=function(R,F,J=null,Y=null,$=0,Pt=0){let Bt,Ct,Nt,Gt,te,ae,kt,le,Ve;const De=R.isCompressedTexture?R.mipmaps[Pt]:R.image;if(J!==null)Bt=J.max.x-J.min.x,Ct=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,te=J.min.y,ae=J.isBox3?J.min.z:0;else{const de=Math.pow(2,-$);Bt=Math.floor(De.width*de),Ct=Math.floor(De.height*de),R.isDataArrayTexture?Nt=De.depth:R.isData3DTexture?Nt=Math.floor(De.depth*de):Nt=1,Gt=0,te=0,ae=0}Y!==null?(kt=Y.x,le=Y.y,Ve=Y.z):(kt=0,le=0,Ve=0);const Ee=bt.convert(F.format),cn=bt.convert(F.type);let Ht;F.isData3DTexture?(Yt.setTexture3D(F,0),Ht=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Yt.setTexture2DArray(F,0),Ht=z.TEXTURE_2D_ARRAY):(Yt.setTexture2D(F,0),Ht=z.TEXTURE_2D),wt.activeTexture(z.TEXTURE0),wt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),wt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),wt.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);const gn=wt.getParameter(z.UNPACK_ROW_LENGTH),xe=wt.getParameter(z.UNPACK_IMAGE_HEIGHT),fs=wt.getParameter(z.UNPACK_SKIP_PIXELS),hn=wt.getParameter(z.UNPACK_SKIP_ROWS),mo=wt.getParameter(z.UNPACK_SKIP_IMAGES);wt.pixelStorei(z.UNPACK_ROW_LENGTH,De.width),wt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,De.height),wt.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),wt.pixelStorei(z.UNPACK_SKIP_ROWS,te),wt.pixelStorei(z.UNPACK_SKIP_IMAGES,ae);const Gi=R.isDataArrayTexture||R.isData3DTexture,ds=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){const de=Wt.get(R),rn=Wt.get(F),Xn=Wt.get(de.__renderTarget),Ue=Wt.get(rn.__renderTarget);wt.bindFramebuffer(z.READ_FRAMEBUFFER,Xn.__webglFramebuffer),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let en=0;en<Nt;en++)Gi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,$,ae+en),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(F).__webglTexture,Pt,Ve+en)),z.blitFramebuffer(Gt,te,Gt+Bt,te+Ct,kt,le,kt+Bt,le+Ct,z.DEPTH_BUFFER_BIT,z.NEAREST);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Wt.has(R)){const de=Wt.get(R),rn=Wt.get(F);wt.bindFramebuffer(z.READ_FRAMEBUFFER,P),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Xn=0;Xn<Nt;Xn++)Gi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.__webglTexture,$,ae+Xn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,de.__webglTexture,$),ds?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,rn.__webglTexture,Pt,Ve+Xn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,rn.__webglTexture,Pt),$!==0?z.blitFramebuffer(Gt,te,Gt+Bt,te+Ct,kt,le,kt+Bt,le+Ct,z.COLOR_BUFFER_BIT,z.NEAREST):ds?z.copyTexSubImage3D(Ht,Pt,kt,le,Ve+Xn,Gt,te,Bt,Ct):z.copyTexSubImage2D(Ht,Pt,kt,le,Gt,te,Bt,Ct);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ds?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ht,Pt,kt,le,Ve,Bt,Ct,Nt,Ee,cn,De.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ht,Pt,kt,le,Ve,Bt,Ct,Nt,Ee,De.data):z.texSubImage3D(Ht,Pt,kt,le,Ve,Bt,Ct,Nt,Ee,cn,De):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Pt,kt,le,Bt,Ct,Ee,cn,De.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Pt,kt,le,De.width,De.height,Ee,De.data):z.texSubImage2D(z.TEXTURE_2D,Pt,kt,le,Bt,Ct,Ee,cn,De);wt.pixelStorei(z.UNPACK_ROW_LENGTH,gn),wt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe),wt.pixelStorei(z.UNPACK_SKIP_PIXELS,fs),wt.pixelStorei(z.UNPACK_SKIP_ROWS,hn),wt.pixelStorei(z.UNPACK_SKIP_IMAGES,mo),Pt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Ht),wt.unbindTexture()},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&Yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Yt.setTextureCube(R,0):R.isData3DTexture?Yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Yt.setTexture2DArray(R,0):Yt.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){V=0,B=0,et=null,wt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const Oe={x0:-7.5,x1:7.5,z0:-9,z1:9},jc={brick:.24},Qc=.15,zt={rect:{x0:-7.5,x1:7.5,z0:-9,z1:-4},height:3.5,parapet:.35,plinth:.35,wall:jc.brick,floor:.45,partitionX:1.5,steps:{count:3,rise:.15,run:.3,x0:-4.5,x1:4.8},shrine:{x:1.5,width:.62,depth:.32,height:1.15},rooms:[{id:"west",name:"西北屋",x0:-7.5,x1:1.5,door:{x:-3.75,width:.9,height:2,style:"plank"},windows:[{x:-5.8,width:1.2,height:1.2,sill:.8},{x:0,width:1,height:1.1,sill:.95,inner:!0}]},{id:"east",name:"东北屋",x0:1.5,x1:7.5,door:{x:3.75,width:.9,height:2,style:"plank"},windows:[{x:5.8,width:1.2,height:1.2,sill:.8}]}]},$t={origin:{x:zt.rect.x0+zt.wall,z:zt.rect.z0+zt.wall},size:{w:zt.rooms[0].x1-zt.wall/2-(zt.rect.x0+zt.wall),d:4.52,h:zt.height-Qc-zt.floor},partition:{x:5.76,thickness:.24},innerDoor:{z:2.55,width:.8,height:1.9},tv:{x:3.45,y:.8,z:.67},curtain:{drop:.78},kang:{depth:1.85,height:.62},pullSwitch:{z:1.45,y:2.05,cordEnd:1.2},bulb:{x:7.26,z:2.4,drop:.55},posters:[{z:.45,y:1.47,w:.54,h:.78},{z:1.78,y:1.47,w:.54,h:.78},{z:3.55,y:1.47,w:.54,h:.78}],vat:{height:.7,rimRadius:.27,bellyRadius:.33,baseRadius:.21},candles:{depth:.32,length:.8},cabinets:{wardrobe:{z0:1.93,w:.86,d:.56,h:1.86},sideboard:{z0:2.83,w:1.1,d:.46,h:.96}},outer:{kang:{width:1.62,height:.6},desk:{x:3.3,altar:{w:1.6,d:.4,h:.98},cabinet:{w:1.2,d:.58,h:.8,z0:.3},chairs:{dx:.88,w:.44,d:.42,seat:.46,back:.92}},net:{top:2.3,open:[1.5,3]},table:{x:2.5,z:3.85,r:.4,h:.74},washstand:{x:5.36,z:4.2},sewing:{z:1.4,len:.92,depth:.46}}},Xe={origin:{x:zt.rooms[1].x0+zt.wall/2,z:zt.rect.z0+zt.wall},size:{w:zt.rect.x1-zt.wall-(zt.rooms[1].x0+zt.wall/2),d:4.52,h:zt.height-Qc-zt.floor},vat:{r:.43,h:.95},vats:[{x:.47,z:4.05,fill:"wheat",label:"小麦"},{x:.47,z:3.13,fill:"lid",label:"花生"},{x:.47,z:2.21,fill:"corn",label:"玉米"},{x:.47,z:1.34,fill:"mungbean",label:"绿豆"},{x:.47,z:.47,fill:"cotton",label:"棉花"},{x:1.39,z:.47,fill:"lid",label:"黄豆"},{x:2.31,z:.47,fill:"sesame",label:"芝麻"},{x:3.23,z:.47,fill:"sack",label:"谷子"},{x:4.15,z:.47,fill:"rapeseed",label:"油菜籽"},{x:5.07,z:.47,fill:"lid",label:"高粱"}],bed:{x0:3.15,length:2,width:1.5,height:.5},geckos:[{wall:"n",u:3.6,v:2.2},{wall:"e",u:2.2,v:1.7},{wall:"s",u:5,v:2.35}]},gt={name:"厨房",rect:{x0:-7.5,x1:-4.5,z0:-2,z1:3},height:2.3,parapet:0,wall:jc.brick,floor:.05,door:{z:-.8,width:.9,height:1.8},windows:[{z:1.6,width:.8,height:.7,sill:1}],chimney:{x:-7.05,z:-1.55,size:.5,top:3.4},stove:{x0:-7.26,x1:-6,z0:-1.76,z1:-.3,height:.8,wokFromSouth:.58},bellows:{x0:-6.9,x1:-6.12,width:.34,height:.58,stroke:.3},outside:{plaster:{e:[{z0:-2,z1:3,y0:1.72,y1:2.3},{z0:2.1,z1:3,y0:.85,y1:1.85},{z0:-2,z1:-1.32,y0:.5,y1:1.85},{z0:1,z1:1.6,y0:.32,y1:.95},{z0:-.25,z1:.3,y0:.95,y1:1.62},{z0:.5,z1:.92,y0:.15,y1:.55}],s:[{x0:-7.5,x1:-4.5,y0:1.78,y1:2.3},{x0:-5.3,x1:-4.5,y0:.6,y1:1.85},{x0:-7.4,x1:-6.5,y0:.25,y1:1.1}],n:[{x0:-7.5,x1:-4.5,y0:1.85,y1:2.3},{x0:-5.3,x1:-4.5,y0:.4,y1:1.6}]},sieve:{z:2.55,y:1.45},chili:{z:-1.4,y:1.95},broom:{z:1.45},jar:{z:1.92},crock:{z:2.32},woodpile:{z0:2.6,z1:3,depth:.45,height:.75},cornBasket:{x:-4.2,z:-1.58},stalks:{x:-4.1,z:-1.98}},inside:{dado:1,peel:[{wall:"n",a0:-6,a1:-5.55,y0:1.5,y1:2},{wall:"w",a0:.3,a1:1.15,y0:1.2,y1:1.9},{wall:"w",a0:1.55,a1:2.15,y0:1.05,y1:1.4},{wall:"s",a0:-6.4,a1:-5.7,y0:1.4,y1:2},{wall:"e",a0:0,a1:.6,y0:1.55,y1:2},{wall:"e",a0:2.15,a1:2.6,y0:1.05,y1:1.5}]},shelf:{x1:-4.76,z0:.95,z1:1.95,depth:.4,height:.78},crock:{x:-5.25,z:-1.5},coal:{x:-5.7,z:-1.6},cornBasket:{x:-5.6,z:.72},flourSack:{x:-5,z:.65},fuel:{x:-6.84,z:2.38},sieve:{x:-5.56,y:1.33},skimmer:{x:-5.12,y:1.17},peppers:{z:1.07,y:1.75},stool:{x:-5.42,z:-.95}},T_={x0:-7.5,x1:-4.5,z0:-4,z1:-2},t0=[{id:"west-north",rect:{x0:-7.5,x1:-7.1,z0:-4,z1:-2},height:2.2},{id:"west",rect:{x0:-7.5,x1:-7.1,z0:3,z1:5.4},height:2.2},{id:"west-south",rect:{x0:-7.5,x1:-7.1,z0:7.6,z1:9},height:2.2},{id:"south",rect:{x0:-7.5,x1:7.5,z0:8.6,z1:9},height:2.2},{id:"east",rect:{x0:7.1,x1:7.5,z0:-4,z1:9},height:2.2}],Le={x:-7.3,z0:5.4,z1:7.6,height:2},Qi={rect:{x0:-3.45,x1:-3.15,z0:5.2,z1:7.8},height:2.4},as={name:"茅厕",rect:{x0:5.1,x1:7.1,z0:5.6,z1:8.6},height:1.3,wall:jc.brick,door:{side:"west",z:6.3,width:.7}},ii=[{id:"wutong-west",name:"梧桐（西）",kind:"wutong",x:-2.9,z:-1.4,height:10,crown:5,trunkRadius:.3},{id:"wutong-east",name:"梧桐（东）",kind:"wutong",x:4.3,z:-1.4,height:10,crown:5,trunkRadius:.3},{id:"pomegranate",name:"石榴",kind:"pomegranate",x:1.6,z:-1.7,height:3,crown:1.4,trunkRadius:.08},{id:"jujube",name:"枣树",kind:"jujube",x:4,z:4.6,height:5.8,crown:3,trunkRadius:.17}],ei={x:1.6,z:-.8,platform:{width:1,depth:.9,height:.2},bucket:{x:1.6,z:-.6},wetRadius:1.3},Fs={rect:{x0:5,x1:7.1,z0:-3.4,z1:3.05},beds:[{crop:"丝瓜",z0:-3.4,z1:.8,trellis:!0},{crop:"豆角",z0:1,z1:3.05,trellis:!0}]},Fi={rect:{x0:5.1,x1:7.1,z0:3.3,z1:5.6},wall:.24,wallH:1,gate:{z:4.15,width:.7},shed:{x0:6.05,low:1.45,high:1.75},trough:{x:5.5,z0:4.7,z1:5.35},pigs:[{x:6.22,z:5.02,rot:-90,pose:"eat"},{x:6.45,z:3.98,rot:-80,pose:"lie"}]},qu={rooster:{x:7.3,z:1.2,rot:-90,y:2.2},chicks:[{x:.9,z:.9},{x:1.25,z:1.15},{x:.55,z:1.25},{x:2.4,z:.35},{x:2.75,z:.6},{x:-2.3,z:1.4},{x:-2.6,z:1.8},{x:1.9,z:4.6},{x:-4.6,z:4.3},{x:-4.2,z:4}]},io={x:-2.05,z:-2.35,height:.86,rimRadius:.36,bellyRadius:.43,baseRadius:.27},As={jerusalemArtichoke:{x0:-2.7,x1:2.4,z0:6.3,z1:8.45},slabs:[{x:-1.9,z:5.25,rot:8,y:0},{x:.35,z:5.45,rot:-6,y:0},{x:.55,z:5.6,rot:17,y:.12},{x:3.45,z:7.55,rot:78,y:0}],slabSize:{l:1.8,w:.6,t:.12}},Ua={impatiens:{x:5.28,z:-3.7,r:.32},tricycle:{x:-.8,z:2.9,rot:90},bicycle:{x:-5.85,z:3.34,rot:90}},Ui={dir:[-.8,-.6],branchFrom:1.75,branchLength:2.2,hang:1.35,seatHeight:.45,ropeGap:.46},so={father:{x:-1.05,z:-.3,rot:-18,height:1.72},dog:{x:-1.55,z:-.25,rot:100,scale:1.1},girl:{x:-5.42,z:-.95,rot:-90,height:1.38},mother:{x:.3,z:-.45,rot:10,height:1.58},boys:{rider:{height:1.16},pusher:{height:1.28,behind:.78}}},ra={eyeHeight:1.2,walkStart:{x:-6.7,z:6.5,look:[1,0]},orbitStart:{position:[17,15,21],target:[0,1.5,0]}},Fn={slab:Qc,gateLeaf:{thickness:.08,angle:Math.atan2(.8,.6)},shedThickness:.08,seat:{depth:.24,thickness:.06,rope:.018},sun:[-10,18,9],cameras:{orbit:ra.orbitStart,top:{position:[0,32,.001],target:[0,0,0]},north:{position:[6,18,7],target:[0,1.4,-6]},kitchen:{position:[6,19,4],target:[-6,1,.5]}}},Ie={brick:[.25,.075],floorPitch:.125,sill:.12,lintel:.12,frame:.045,paperWidth:.173,bannerHeight:.19,glassDepth:.016,scrolls:[["春回大地千山秀","日暖神州万物荣","万象更新"],["天增岁月人增寿","春满乾坤福满门","四季平安"]],altar:{tray:.33,post:.065,ledge:.065,tile:.035,incense:.18},kitchen:{overhang:.13,step:.38,basketR:.23,ladder:2.45,ladderW:.42,cornR:.24,pot:.27,roofBricks:[[-6.8,.35],[-6.56,.39],[-5.1,2.28],[-5.85,-1.62]]},stove:{lip:.075,wokR:.43,wokDepth:.24,throat:.42,ash:.22,stick:.65},tile:{cols:11,rows:8,side:.2,center:1.24,cap:.09,base:.28},gate:{plate:1.14,bars:7,ring:.076,bar:.026},pen:{slats:6,cap:.054,troughWidth:.3,ridges:15,post:.1},views:{tricycle:{people:!0,position:[.84,1.89,6.04],target:[-.68,.83,2.9],fov:52},flywheel:{people:!0,position:[-.52,1.44,.29],target:[-.96,.835,2.9],fov:69},bicycle:{people:!0,position:[-5.41,1.04,5.01],target:[-5.84,.576,3.34],fov:50},family:{people:!0,position:[-.62,1.32,1.99],target:[-.48,.79,-.12],fov:61},companions:{people:!0,inside:!0,position:[-1.68,1.13,1.62],target:[-1.26,.887,-.26],fov:58},washing:{people:!0,position:[.03,1.32,2.08],target:[.34,.5,-.013],fov:46},girl:{people:!0,inside:!0,position:[-5.43,.822,.242],target:[-5.679,.591,-.924],fov:59},boys:{people:!0,position:[.804,1.17,4.13],target:[3.1,.771,3.64],fov:48},pigs:{people:!0,position:[5.36,1.52,4.51],target:[6.024,.349,4.485],fov:66},rooster:{people:!0,position:[6.37,2.58,2.16],target:[7.3,2.51,1.29],fov:40},chicks:{people:!0,position:[.1,.29,1.92],target:[.908,.094,1.091],fov:49},firebox:{inside:!0,position:[-5.01,.83,.33],target:[-6.25,.458,-.599],fov:54},pantry:{inside:!0,position:[-7.14,1.4,.64],target:[-4.94,.64,1.21],fov:65},coal:{inside:!0,position:[-5.79,1.19,.32],target:[-5.52,.8,-1.68],fov:67},fuel:{inside:!0,position:[-5.48,1.23,1.09],target:[-6.82,.56,2.23],fov:53},granary:{inside:!0,position:[5.62,2.06,-5.86],target:[2.86,1.04,-6.98],fov:65},grain:{inside:!0,position:[3.59,2.25,-6.61],target:[2.11,1.21,-6.61],fov:57},jars:{inside:!0,position:[4.82,2.14,-5.16],target:[4.96,1.04,-8.24],fov:59},bed:{inside:!0,position:[3.29,1.93,-7.31],target:[5.62,1.19,-5.12],fov:59},gecko:{inside:!0,position:[6.35,2.14,-6.56],target:[7.26,2.15,-6.56],fov:44},cobweb:{inside:!0,position:[3.15,2.66,-7.25],target:[1.8,3.08,-8.51],fov:44},desk:{inside:!0,position:[-3.93,1.7,-6.15],target:[-3.96,1.23,-8.25],fov:55},television:{inside:!0,position:[-3.8,1.62,-7.15],target:[-3.86,1.49,-7.95],fov:44},net:{inside:!0,position:[-2.35,1.94,-5.54],target:[-6.25,1.59,-6.65],fov:60},sewing:{inside:!0,position:[-4.26,1.94,-6.05],target:[-1.84,1.39,-6.12],fov:67},table:{inside:!0,position:[-3.75,2.08,-7.18],target:[-3.72,1.3,-4.36],fov:66},posters:{inside:!0,position:[.59,1.97,-6.29],target:[-1.36,1.77,-6.72],fov:76},candles:{inside:!0,position:[-.16,2,-6.67],target:[.06,1.44,-4.38],fov:65},cabinets:{inside:!0,position:[-1.16,1.78,-6.19],target:[.94,1.42,-5.86],fov:65},well:{sun:[7,12,12],position:[-1.75,3.08,3.8],target:[1.62,.76,-.83],width:2.72,height:1.98,only:["ground","pump","pomegranate","north"]},fruit:{position:[2.36,1.81,3.9],target:[1.6,1.56,-1.65],width:3.91,height:3.46,only:["pomegranate","pump","ground","north"]},swing:{position:[-.7,3.17,9.4],target:[3.24,1.47,4.06],width:4.8,height:3.28,only:["jujube","ground","beds","wall-east","pigpen","north"]},garden:{position:[-3,3.44,3.62],target:[6.02,.96,-.22],width:7.8,height:3.66,only:["ground","beds","wall-east","flowers","north","pigpen"]},flowers:{position:[4.4,.74,-1.6],target:[5.28,.33,-3.7],width:1.29,height:.91,only:["flowers","ground","north"]},ginger:{position:[1.4,2.92,1.61],target:[-.03,.92,6.87],width:6.51,height:3.27,only:["ground","ginger","stones","wall-south","screen","toilet"]},vat:{sun:[10,9,8],position:[1.3,2.4,.15],target:[-2.05,.48,-2.35],width:2,height:1.44,only:["ground","north","vat","wutong-west"]},trees:{position:[6,7,23],target:[.4,4.9,-1.4],width:19.2,height:11.7,only:["ground","wutong-west","wutong-east","pomegranate","pump","vat","north"]},dates:{position:[-.5,4.4,10.7],target:[4,2.94,4.6],width:7.3,height:6.47,only:["jujube"]},orbit:{position:[10,11,22],target:[0,2.05,0],fov:46},walk:{fov:68},sky:{position:[1.1,1.85,3.12],target:[-5.7,3.78,.92],fov:67},north:{position:[3.6,5,12],target:[0,1.7,-6.5],only:["north"]},kitchen:{sun:[8,14,11],position:[9,4,4],target:[-6,1,.5],only:["kitchen"]},shrine:{position:[2,1.85,1],target:[1.5,1.04,-3.78],only:["north"],width:2.32,height:1.9},door:{position:[-.9,2.08,2],target:[-3.75,1.63,-4],only:["north"],width:5.95,height:3.48},hearth:{sun:[8,14,11],position:[-4.54,1.76,.32],target:[-6.49,.66,-.72],only:["kitchen"],width:2.92,height:2.23},mural:{position:[-6.8,1.56,6.78],target:[-3.3,1.2,6.5],only:["screen"]},entrance:{position:[-.8,2.2,5.7],target:[-7.3,1,6.5],only:["gate","wall-west","wall-west-south"],width:5.8,height:3.36},corner:{position:[-2,6,3],target:[6,1,6],only:["pigpen","toilet","wall-east","wall-south"],width:6.9,height:4.2}}},ni={wutong:{fork:3.5,limbs:18,leaf:.41,capsules:32},pomegranate:{fork:.09,limbs:3,leaf:.105,count:28,open:4,radius:.072},jujube:{fork:2.05,limbs:14,leaf:.117,count:260,radius:.023},trellis:{pitch:.5,height:1.96,halfWidth:.67,loofah:[.3,.45]},impatiens:{count:6,height:[.51,.68]},ginger:{clumps:4,stems:10,height:[1.65,2.12]},pump:{setback:.08,lever:1,angle:-.44,outlet:.59,flange:.137,bucketHeight:.32,rim:.15}},Pr=[{id:"dawn",label:"清晨",clock:"06:40",bearing:69,altitude:7,lightAngle:27,sun:16761748,power:2.55,sky:16772072,ground:16763044,fill:1.03,mist:16240314,range:62,smoke:.86},{id:"noon",label:"正午",clock:"12:00",bearing:0,altitude:48,lightAngle:48,sun:16774620,power:3.4,sky:14808063,ground:16770242,fill:1.25,mist:12769248,range:128,smoke:.26},{id:"dusk",label:"傍晚",clock:"17:00",bearing:-68,altitude:11,lightAngle:31,sun:16759136,power:3.05,sky:16772571,ground:15907982,fill:.94,mist:16303243,range:94,smoke:1},{id:"night",label:"夜晚",clock:"21:00",bearing:45,altitude:29,lightAngle:33,sun:9551359,power:.68,sky:9022719,ground:5466799,fill:.51,mist:3491958,range:93,smoke:.045}],A_=[{room:"west",bulb:[-4.5,2.68,-6.5],spill:[-3.75,1.52,-3.68],power:16},{room:"east",bulb:[4.5,2.68,-6.5],spill:[3.75,1.52,-3.68],power:14},{room:"kitchen",bulb:[-6,1.86,.5],spill:[-4.21,1.18,-.8],power:6}],Li={speed:1.5,run:3,radius:.17,limit:25,fov:68,wide:105,reach:2.6,tolerance:90},Cn=i=>+(i.x1-i.x0).toFixed(2),$e=i=>+(i.z1-i.z0).toFixed(2),R_=i=>Cn(i)+" × "+$e(i)+" 米",Wo=$t.origin.x+$t.partition.x,[Ph,Dh]=zt.rooms,Lh=ii.find(i=>i.kind==="jujube"),Ms={x:Lh.x+Ui.dir[0]*Ui.hang,z:Lh.z+Ui.dir[1]*Ui.hang},{steps:oa}=zt,Br={...oa,z0:zt.rect.z1,z1:zt.rect.z1+oa.count*oa.run},Zn=(i,t,e)=>({name:i,rect:t,note:e,measure:R_(t)}),Dr=(i,t,e)=>({name:i,note:e,measure:"X "+ +t.x.toFixed(2)+"  ·  Z "+ +t.z.toFixed(2)+" 米"}),xi={lot:Zn("整座院子",Oe,"坐北朝南。南北进深含北屋，屋前露天部分约 "+(Oe.z1-zt.rect.z1)+" 米。"),west:Zn(Ph.name,{...zt.rect,...Ph},"外屋在西，里屋在东，中间的小门挂着白布帘。"),east:Zn(Dh.name,{...zt.rect,...Dh},"存粮的屋子，和西北屋之间是实墙。南窗开在门东。"),steps:Zn("连通台阶",Br,oa.count+" 级台阶，室内地坪高出院子 "+zt.floor+" 米。"),gap:Zn("露天空当",T_,"厨房和西北屋之间，西头用土墙封住。"),kitchen:Zn("厨房",gt.rect,"门窗朝东，灶台在西北角。"),gate:{name:"大门",measure:"门洞宽 "+$e(Le)+" 米",note:"院子西南角，朝西开，两扇铁门向院里半开。"},screen:Zn("影背墙",Qi.rect,"瓷砖画朝西，正对大门。"),garden:Zn("菜地",Fs.rect,"贴着东土墙，北边种丝瓜，南边种豆角。"),pig:Zn("猪圈",Fi.rect,"东边搭棚，西边开小木栅门，南面挨着茅厕。"),toilet:Zn("茅厕",as.rect,"在院子东南角，门朝西，上面露天。"),ginger:Zn("洋姜",As.jerusalemArtichoke,"南墙下的一片洋姜，初秋开小黄花。"),well:Dr("压水井",ei,"石榴树下，出水嘴朝南。井台 "+ei.platform.width+" × "+ei.platform.depth+" 米。"),vat:Dr("大水缸",io,"西北屋门东，西梧桐树下。"),swing:Dr("秋千",Ms,"挂在枣树伸向西北的枝上。"),flowers:Dr("指甲桃",Ua.impatiens,"东北屋台阶东侧，窗下偏西。"),stone:{name:"老青石板",measure:As.slabSize.l+" × "+As.slabSize.w+" 米 / 块",note:"洋姜旁共四块，其中两块叠放。"},...Object.fromEntries(ii.map(i=>[i.id,Dr(i.name,i,(i.kind==="wutong"?"当地叫梧桐，实际是泡桐。":"")+"树高约 "+i.height+" 米，树冠半径约 "+i.crown+" 米。")]))},Te="#624a37",on=(i,t)=>(i+t)/2,Ki=(i,t)=>Array.from({length:i},(e,n)=>t(n)).join(""),qe=(i,t,e,n,s,r="none",o=.025)=>`<rect x="${i}" y="${t}" width="${e}" height="${n}" fill="${s}" stroke="${r}" stroke-width="${o}"/>`,ts=(i,...t)=>qe(i.x0,i.z0,Cn(i),$e(i),...t),gi=(i,t,e,n,s=Te,r=.025)=>`<path d="M${i} ${t}L${e} ${n}" stroke="${s}" stroke-width="${r}"/>`,ui=(i,t,e,n,s="none",r=.025)=>`<circle cx="${i}" cy="${t}" r="${e}" fill="${n}" stroke="${s}" stroke-width="${r}"/>`,He=(i,t,e,n=.36,s="#422f21",r="")=>`<text x="${i}" y="${t}" dy=".35em" font-size="${n}" fill="${s}" ${r}>${e}</text>`,sn=(i,t,e,n)=>`<g transform="translate(${i} ${t}) rotate(${e})">${n}</g>`,Mn=(i,t)=>`<g data-site="${i}"><title>${xi[i].name} · ${xi[i].measure}</title>${t}</g>`,aa=i=>ts(i,"url(#brick)",Te,.035),Yu=i=>+i.toFixed(2)+" m",ir=(i,t,e,n=!1)=>sn(i,t,n?-90:0,gi(0,0,e,0,"#85694b",.021)+[0,e].map(s=>gi(s,-.15,s,.15)+gi(s-.07,.08,s+.07,-.08,Te,.045)).join("")+He(e/2,-.29,Yu(e),.33,Te)),C_=`<defs>
  <pattern id="brick" width=".18" height=".18" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
    <rect width=".18" height=".18" fill="#bc8264"/><path d="M0 0V.18" stroke="#885944" stroke-width=".04"/>
  </pattern>
  <pattern id="soil" width=".22" height=".22" patternUnits="userSpaceOnUse">
    <rect width=".22" height=".22" fill="#b8976b"/><circle cx=".11" cy=".11" r=".027" fill="#806045"/>
  </pattern>
  <pattern id="meter" width="1" height="1" patternUnits="userSpaceOnUse">
    <path d="M0 1V0H1" fill="none" stroke="#946939" stroke-width=".033" opacity=".36"/>
  </pattern>
  <pattern id="rock" width=".3" height=".3" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
    <rect width=".3" height=".3" fill="#a3aaa1"/><path d="M.06 0V.18" stroke="#7d817a" stroke-width=".025"/>
  </pattern>
  <filter id="paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="10" numOctaves="3" stitchTiles="stitch"/></filter>
  <style>
    .plan text {text-anchor:middle;font-family:'Noto Sans CJK SC','PingFang SC','Microsoft YaHei',sans-serif;font-weight:500}
    .plan .halo {paint-order:stroke; stroke:#f5e7c9;stroke-width:.105;stroke-linejoin:round}
    .plan .title {font-family:'Noto Serif CJK SC','Songti SC',serif;font-weight:bold;letter-spacing:.04px}
    .plan .measure text {font-family:Georgia,serif;font-weight:normal}
  </style>
</defs>`;function yl(i,t,e,n,s=0,r=2){const o=e/r;return sn(i,t,s,qe(-e/2,-n-.02,e,n+.04,"#ffefcf")+Ki(r,a=>`<g transform="scale(${a?-1:1} 1) translate(${-e/2} 0)">
      <path d="M0 0V${-o}A${o} ${o} 0 0 1 ${o} 0" fill="none" stroke="#876744" stroke-width=".025" stroke-dasharray=".06 .04"/>
      ${gi(0,0,0,-o,Te,.065)}</g>`))}function Ih(i,t,e,n,s=0){return sn(i,t,s,qe(-e/2,-n,e,n,"#e8f2e9",Te,.035)+gi(-e/2,-n/2,e/2,-n/2))}function P_(){const{rect:i,wall:t,rooms:e,steps:n,shrine:s}=zt,{rect:r,wall:o}=gt,a=$t.partition.thickness,c=(h,u,f,d,p)=>He(u,f,xi[h].name,.5,Te,'class="title"')+He(u,f+.68,d+" × "+p+" m",.34,Te,'class="measure"'),l=$t.origin.z+$t.innerDoor.z;return Mn("steps",Ki(n.count,h=>qe(Br.x0,i.z1+h*n.run,Cn(Br),n.run,"#e6cfaf",Te))+qe(s.x-s.width/2,i.z1,s.width,s.depth,"#a66147",Te)+He(on(Br.x0,Br.x1),i.z1+.47,"三级台阶",.28,Te,'class="halo"'))+aa(i)+e.map(({id:h,x0:u,x1:f,door:d,windows:p},x)=>{const g=u+(x?t/2:t),m=f-(x?t:t/2),v=on(u,x?f:Wo),M=on(i.z0,i.z1);return Mn(h,qe(g,i.z0+t,m-g,$e(i)-2*t,"#f9e6cb",Te)+c(h,v,M-.52,f-u,$e(i))+(x?"":qe(Wo-a/2,i.z0+t,a,$e(i)-2*t,"url(#brick)",Te)+qe(Wo-a/2-.02,l-$t.innerDoor.width/2,a+.04,$t.innerDoor.width,"#f9e6cb")+He(on(Wo,f),M,"里屋",.4)+He(v,M+.89,"外屋",.34))+yl(d.x,i.z1,d.width,t)+p.map(S=>Ih(S.x,i.z1,S.width,t)).join(""))}).join("")+Mn("kitchen",aa(r)+qe(r.x0+o,r.z0+o,Cn(r)-o*2,$e(r)-o*2,"#f9e6cb",Te)+c("kitchen",on(r.x0,r.x1),on(r.z0,r.z1)-.3,Cn(r),$e(r))+yl(r.x1,gt.door.z,gt.door.width,o,-90,1)+gt.windows.map(h=>Ih(r.x1,h.z,h.width,o,-90)).join(""))+Mn("gap",ts(xi.gap.rect,"transparent")+He(on(r.x0,r.x1)+.15,on(r.z0,i.z1),'空当<tspan class="measure"> '+Yu(r.z0-i.z1)+"</tspan>",.32))+[["pig",Fi,Fi.gate],["toilet",as,as.door]].map(([h,{rect:u,wall:f},d])=>Mn(h,aa(u)+qe(u.x0+f,u.z0+f,Cn(u)-f,$e(u)-f,"#f3debe",Te)+yl(u.x0,d.z,d.width,f,90,1)+He(on(u.x0,u.x1)+.1,on(u.z0,u.z1)+.18,xi[h].name,.37))).join("")}function D_(){let i=73;const t=()=>(i=i*16807%2147483647)/2147483647,e=(l,h,u)=>Ki(h,f=>{const d=f*2.4,p=l*Math.sqrt(1-f/h);return ui(+(p*Math.cos(d)).toFixed(3),+(p*Math.sin(d)).toFixed(3),+(l*(.18+.24*t())).toFixed(3),u[Math.floor(t()*u.length)],"#566637",.013)}),n=["#a1ac65","#9da459","#76864e","#859344","#b4b670"],s=ii.map(l=>{const h=l.kind==="wutong",u=l.kind==="pomegranate",f=h?.83:u?.49:.64,[d,p]=h?[0,1.43]:u?[-1.21,-.22]:[0,1.17],x=e(f,40,h?n:["#93a45b","#748640","#b1b65f","#829346"]);return Mn(l.id,sn(l.x,l.z,0,ui(.07,.12,f*1.25,"#59451732")+x+Ki(7,g=>sn(0,0,g*51,gi(0,0,.02,f*.71,"#485329",.025)+(h?"":ui(.12,f*.76,.068,u?"#c45736":"#934027"))))+ui(0,0,l.trunkRadius,"#805b38","#523e22")+ui(0,0,.045,"#fff6ca")+He(d,p,l.name,.34,"#373f23",'class="halo"')))}).join(""),r=(l,h,u)=>Ki(h,f=>{const d=Math.round(Cn(l)/.52),p=l.x0+(f%d+.5)*Cn(l)/d,x=l.z0+(Math.floor(f/d)+.5)*$e(l)/Math.ceil(h/d);return sn(+p.toFixed(3),+x.toFixed(3),Math.floor(t()*90),'<use href="#leaf"/>'+(u?ui(0,0,.065,"#ffce56","#ad8123",.015):""))}),o=As.jerusalemArtichoke,a=Fs.rect,c=Ua.impatiens;return`<defs><g id="leaf">${Ki(5,l=>sn(0,0,72*l,`<path d="M0 0Q-.14 -.14 0 -.235Q.14 -.14 0 0" fill="${n[l]}" stroke="#566637" stroke-width=".014"/>`))}</g></defs>`+Mn("garden",ts(a,"#c8bb7e","#938452")+Fs.beds.map(l=>r({...a,...l},4*Math.round($e(l)*2),!1)).join("")+sn(on(a.x0,a.x1),on(a.z0,a.z1),0,qe(-.38,-.66,.76,1.32,"#f6f1d6")+He(0,-.26,"菜",.41)+He(0,.26,"地",.41)))+Mn("ginger",ts(o,"#b7af6d","#938452")+r(o,40,!0)+sn(on(o.x0,o.x1),on(o.z0,o.z1),0,qe(-.68,-.34,1.36,.68,"#f6f1d6")+He(0,0,"洋姜",.39)))+Mn("flowers",sn(c.x,c.z,0,e(c.r*.7,15,n)+Ki(5,l=>sn(0,0,l*72,ui(.13,0,.065,"#c94435")))))+s}function L_(){const{x:i,z0:t,z1:e}=Le,n=on(t,e),s=$e(Le)/2,r=xi.screen.rect,o=io,{platform:a}=ei,{slabs:c,slabSize:l}=As,h=ii.find(u=>u.kind==="jujube");return t0.map(u=>ts(u.rect,"url(#soil)",Te)).join("")+Mn("gate",qe(i-.22,t,s+.3,2*s,"transparent")+[1,-1].map(u=>`<g transform="translate(${i} ${n-u*s}) scale(1 ${u})">
      <path d="M0 ${s}A${s} ${s} 0 0 0 ${.8*s} ${.6*s}" fill="none" stroke="${Te}" stroke-width=".023" stroke-dasharray=".07 .05"/>
      ${gi(0,0,.8*s,.6*s,"#4f6253",.105)}</g>`).join("")+He(i+1.94,n-.35,"大门",.4)+gi(i+1.36,n+.17,i+2.5,n+.17)+sn(i+2.5,n+.17,0,'<path d="M0 0L-.27 -.09V.09Z" fill="#624a37"/>'))+Mn("screen",aa(r)+sn(r.x0-.42,on(r.z0,r.z1),0,Ki(3,u=>He(0,(u-1)*.48,"影背墙"[u],.34))))+Mn("stone",c.map(u=>sn(u.x,u.z,-u.rot,qe(-1.8/2,-.6/2,l.l,l.w,"url(#rock)","#68685b"))).join("")+He(on(c[0].x,c[1].x),c[0].z-.62,"青石板",.32))+Mn("swing",gi(h.x,h.z,Ms.x,Ms.z,Te,.08)+sn(Ms.x,Ms.z,37,qe(-.35,-.13,.7,.26,"#bb8757",Te))+He(Ms.x-.5,Ms.z+.39,"秋千",.32))+D_()+Mn("vat",ui(o.x,o.z,o.rimRadius,"#845f40",Te)+ui(o.x,o.z,o.rimRadius*.77,"#84aaad",Te)+He(o.x+1.06,o.z,"水缸",.32,Te,'class="halo"'))+Mn("well",sn(ei.x,ei.z,0,qe(-a.width/2,-a.depth/2,a.width,a.depth,"#c1bcaa",Te)+ui(0,0,.21,"#66999b","#385f62",.05)+gi(0,0,0,.36,"#385f62",.09)+He(0,.82,"压水井",.34,Te,'class="halo"')))}const ci={x:Oe.x0-1.8,z:Oe.z0-1.75,w:Cn(Oe)+3.6,h:$e(Oe)+2.65};function I_(){const{x0:i,x1:t,z0:e,z1:n}=Oe,s=zt.rect;return`<svg xmlns="http://www.w3.org/2000/svg" class="plan" lang="zh-CN" width="${ci.w*60}" height="${ci.h*60}" viewBox="${ci.x} ${ci.z} ${ci.w} ${ci.h}" role="img" aria-label="任县老家院落平面图，上北下南">
  ${C_}
  ${qe(ci.x,ci.z,ci.w,ci.h,"#f9f6ed")}
  ${qe(i+.1,e+.13,Cn(Oe),$e(Oe),"#6d50252b")}
  ${ts(Oe,"#f1deba")}
  <g class="grid">${ts(Oe,"url(#meter)")}</g>
  ${P_()+L_()}
  <g pointer-events="none" opacity=".13" filter="url(#paper)">${ts(Oe,"white")}</g>
  <g class="names">${He(0,1.87,"黄 土 院",.54,"#84663e",'class="title"')}</g>
  <g class="crowns" display="none" pointer-events="none">${ii.map(r=>`<circle cx="${r.x}" cy="${r.z}" r="${r.crown}" fill="#6d8f4020" stroke="#546736" stroke-width=".04" stroke-dasharray=".14 .09"/>`).join("")}</g>
  <g class="measure">
  ${ir(i,e-.99,Cn(Oe))+zt.rooms.map(r=>ir(r.x0,e-.25,Cn(r))).join("")}
  ${ir(i-.94,n,$e(Oe),!0)+ir(t+.69,s.z1,$e(s),!0)+ir(t+.69,n,n-s.z1,!0)}
  ${ir(Le.x-.44,Le.z1,$e(Le),!0)}
  </g>
  ${sn(t+1.16,e-.81,0,He(0,-.51,"北",.34)+'<path d="M0 -.27L-.26 .45L0 .28L.26 .45Z" fill="#4e5140"/><path d="M0 -.17V.22L.17 .34Z" fill="#faf6ed"/>')}
  ${sn(i,n+.42,0,qe(0,0,1,.115,Te)+qe(1,0,1,.115,"none",Te)+He(2.55,0,"2 m",.31))}
  ${He(t-1.38,n+.45,"上北下南  ·  单位 米",.29,Te)}
</svg>`}function N_(){let i=31;const t=()=>(i=i*16807%2147483647)/2147483647,e=(s,r)=>Array.from({length:s},(o,a)=>r(a)).join("");function n(s,r,o,a){return`<g transform="translate(${s} ${r}) scale(${o/80})" fill="${a}">
      ${e(95,()=>{const c=t()*Math.PI*2,l=Math.sqrt(t());return`<circle cx="${(19*l*Math.cos(c)).toFixed(1)}" cy="${(-53+24*l*Math.sin(c)).toFixed(1)}" r="${(t()*5+.8).toFixed(1)}" opacity=".7"/>`})}
      <path d="M-1 0L0 -69L2 0M0 -35L-14 -60L0 -39L13 -56L0 -34" fill="#51583a"/>
    </g>`}return`<svg viewBox="0 0 340 104" width="100%" aria-hidden="true">
    <circle cx="237" cy="43" r="26" fill="#d8764f"/>
    <path d="M0 80Q65 41 105 67T205 66Q254 46 291 59T340 41V104H0" fill="#e5dcc0"/>
    <path d="M144 29q6 -2 9 3q2 -6 9 -7M168 19q5 -1 7 3q1 -5 7 -6M188 36q4 -1 6 2q2 -4 6 -5" stroke="#6a6352" fill="none"/>
    ${e(18,s=>n(s*21,95,16+t()*22,"#b4b18d"))}
    ${n(297,91,64,"#9b9f75")+n(324,94,86,"#818966")+n(80,94,69,"#adb07e")+n(43,95,89,"#899069")}
    <path d="M0 86H55V71H117V90H186V70H274V88H340V104H0" fill="#c4a77d"/>
    <path d="M101 96V57H210V97" fill="#e6c297"/><path d="M210 57H229V96H210" fill="#ae805e"/>
    <path d="M96 56H232V61H96M101 53H229V55H101M51 70H116V74H51M225 68H279V72H225" fill="#715942"/>
    ${e(3,s=>`<g transform="translate(${111+s*35},69)" fill="#685541"><path d="M0 0H20V${s===1?27:16}H0"/><path d="M10 0V16M0 6H20" stroke="#d8b98f"/></g>`)}
    <path d="M0 83L116 90V98H196V87L340 81V104H0" fill="#ac916a"/>
    ${n(5,100,76,"#676f4f")+n(262,96,49,"#828755")}
    <path d="M0 94Q30 89 83 96T240 94T340 91V104H0" fill="#92905d"/>
    ${e(140,s=>`<path d="M${s*2.5} 104l${(t()-.5)*9} ${-t()*14}" stroke="#6f7446" stroke-width="1.5"/>`)}
  </svg>`}const U_={roof:"M2 12L12 3L22 12M5 10V21H19V10M10 21V14H14V21",pin:"M12 22S4 14 4 10A8 8 0 0 1 20 10Q20 15 12 22M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10",grid:"M3 3H21V21H3Z M3 9H21M3 15H21M9 3V21M15 3V21",ruler:"M2 16L16 2L22 8L8 22Z M6 12L9 15M10 8L12 10M14 4L17 7",tree:"M12 22V11M8 13L12 17L16 13M8 18C1 18 1 10 5 9C5 0 18 0 19 9C24 11 22 18 16 18",download:"M12 2V15M6 10L12 16L18 10M3 15V21H21V15",fit:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"};function O_(){const i=globalThis.AudioContext||globalThis.webkitAudioContext;let t,e=0;function n(){if(!(!i||t))try{t=new i,t.resume().catch(()=>{})}catch{}}return document.addEventListener("pointerdown",n,{once:!0}),document.addEventListener("keydown",n,{once:!0}),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.suspend().catch(()=>{}):t.resume().catch(()=>{}))}),(s,r)=>{const o=e<.44&&s>=.44;if(e=s,!o||!r||t?.state!=="running")return;const a=t.currentTime,c=t.createOscillator(),l=t.createGain();c.setPeriodicWave(t.createPeriodicWave(new Float32Array(7),new Float32Array([0,.65,1,.6,.36,.14,.05])));const h=t.createOscillator(),u=t.createGain();h.frequency.value=24,u.gain.value=11,h.connect(u).connect(c.frequency);for(const[f,d,p]of[[0,415,.126],[.13,560,.14],[.28,490,.122],[.41,627,.76]]){const x=a+f;c.frequency.setValueAtTime(d*.82,x),c.frequency.exponentialRampToValueAtTime(d,x+.048),c.frequency.exponentialRampToValueAtTime(d*.79,x+p),l.gain.setValueAtTime(0,x),l.gain.linearRampToValueAtTime(.07*r,x+.034),l.gain.linearRampToValueAtTime(.056*r,x+p*.74),l.gain.linearRampToValueAtTime(0,x+p)}c.connect(l).connect(t.destination);for(const f of[c,h])f.start(a),f.stop(a+1.2)}}function me(i=19){return()=>(i=i*16807%2147483647)/2147483647}function Pe(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d",{willReadFrequently:!0})}function si(i,t=!0){const e=new qc(i.canvas);return t&&(e.colorSpace=dn),e.wrapS=e.wrapT=is,e.anisotropy=4,e}function Dt(i,t,e=0,n=0,s=i.canvas.width,r=i.canvas.height){i.fillStyle=t,i.fillRect(e,n,s,r)}function Ut(i,t,e,n,s,r=s,o=0){i.beginPath(),i.ellipse(e,n,s,r,o,0,Math.PI*2),i.fillStyle=t,i.fill()}function oe(i,t,e,n){i.beginPath();for(const[s,r]of n)i.lineTo(s,r);i.strokeStyle=t,i.lineWidth=e,i.stroke()}function wn(i,t,e,n,s,r="#37211200"){const o=i.createRadialGradient(t,e,0,t,e,n);o.addColorStop(0,s),o.addColorStop(1,r),Dt(i,o,t-n,e-n,2*n,2*n)}function hs(i,t=1,e=53){const n=me(e),{width:s,height:r}=i.canvas;i.save(),i.globalCompositeOperation="overlay";for(const[o,a]of[[96,.26],[32,.17],[9,.12],[3,.13],[1,.18]]){const c=Pe(Math.ceil(s/o),Math.ceil(r/o)),l=c.createImageData(c.canvas.width,c.canvas.height);for(let h=0;h<l.data.length;h+=4)l.data[h]=l.data[h+1]=l.data[h+2]=n()*255,l.data[h+3]=255;c.putImageData(l,0,0),i.globalAlpha=a*t,i.drawImage(c.canvas,0,0,s,r)}i.restore()}function ur(i,t){const e=i.createLinearGradient(0,0,0,i.canvas.height);for(const[n,s]of t)e.addColorStop(n,s);Dt(i,e)}function Oa(i,t,e,n,s){const r=[[e,n]];for(let o=0;o<s;o++)e+=t()*8-4,n+=t()*6,r.push([e,n]),t()<.045&&oe(i,"#3b302381",.9,[[e,n],[e+6,n+3],[e+12,n+16]]);oe(i,"#43312694",1.4,r)}const j=(i=0,t=0,e=0)=>new N(i,t,e),Ge=Math.PI*2,Se=(i,t,e=0)=>j(t*Math.cos(i),e,t*Math.sin(i)),pn=(i,t)=>new Jt(i).multiplyScalar(t);class Re{points=[];colors=[];uv=[];indices=[];vertex(t,e,n,s){this.points.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.uv.push(n,s)}tube(t,e,n,s=6){let r,o=0;const a=new Jt(typeof n=="function"?16777215:n);for(let c=0;c<t.length;c++){const l=t[c],h=t[Math.min(c+1,t.length-1)].clone().sub(t[Math.max(c-1,0)]).normalize();r||(r=Math.abs(h.x)<.9?j(1):j(0,0,1));const u=h.clone().cross(r).normalize();r=u.clone().cross(h);const f=typeof e=="number"?e:e[c];c&&(o+=l.distanceTo(t[c-1]));for(let d=0;d<=s;d++){const p=Ge*d/s,x=this.points.length/3,g=l.clone().addScaledVector(r,f*Math.cos(p)).addScaledVector(u,f*Math.sin(p));this.vertex(g,typeof n=="function"?n(c,d):a,d/s,o),d&&c&&this.indices.push(x-s-2,x-s-1,x,x-s-2,x,x-1)}}}oval(t,e,n,s,r,o=7){const a=[],c=[];for(let h=0;h<=5;h++){const u=Math.PI*h/5;a.push(j(t.x,t.y-Math.cos(u)*n,t.z)),c.push(Math.sin(u)*e)}const l=this.points.length;this.tube(a,c,r,o);for(let h=l+2;h<this.points.length;h+=3)this.points[h]=t.z+(this.points[h]-t.z)*s/e}leaf(t,e,n,s,r,o,a=0){const c=Se(e,Math.cos(r),Math.sin(r)),l=Se(e+Math.PI/2,s/2).applyAxisAngle(c,a),h=c.clone().cross(l).multiplyScalar(-.16),u=this.points.length/3;for(let f=0;f<=1;f++){const d=t.clone().addScaledVector(c,n*f);this.vertex(d.clone().sub(l),o,0,f),this.vertex(d.clone().sub(h),o,.5,f),this.vertex(d.clone().add(l),o,1,f)}this.indices.push(u,u+1,u+3,u+3,u+1,u+4,u+1,u+2,u+4,u+4,u+2,u+5)}build(t,e,n={}){if(!this.points.length)return;const s=new Qe;for(const[o,a,c]of[["position",this.points,3],["color",this.colors,3],["uv",this.uv,2]])s.setAttribute(o,new he(a,c));s.setIndex(this.indices),s.computeVertexNormals();const r=new ke(s,new Ce({vertexColors:!0,side:an,...n}));return r.name=e,r.castShadow=r.receiveShadow=!0,t.add(r),r}}const z_=new oi,bn={chalk:16775663,floor:15060405,roof:15590873,wall:14203290,earth:15057559,wood:9794394,gate:7438456,stone:10726052,screen:14067082,step:15982537},mn=(i,t)=>(i+t)/2,Sa=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n});function we(i,t,e){const n=new ji;return n.name=t,e&&(n.userData.site=e),i.add(n),n}function F_(i,t,e,n,s,r,o,a,c){const l=new ke(t,new Ce({color:e,roughness:1}));return l.position.set(n,s,r),l.scale.set(o,a,c),l.userData.solid=!0,l.castShadow=l.receiveShadow=!0,i.add(l),l}function es(i,t,e,n,s,r,o,a){return F_(i,z_,t,e,n,s,r,o,a)}function ns(i,t,e,n,s=bn.chalk){return es(i,s,mn(t.x0,t.x1),mn(e,n),mn(t.z0,t.z1),t.x1-t.x0,n-e,t.z1-t.z0)}function $u(i,t,e,n,s){const r=we(i,"interior-anchor-"+t);r.position.set(e.x,n,e.z),r.userData.size={...s}}function Zu(i,{face:t},e,n,s){if(typeof document>"u")return;const r=Pe(384),o=me(67);for(let c=0;c<2600;c++){const l=o()*Ge,h=Math.sqrt(o())*(131+14*Math.sin(l*5)+12*Math.sin(l*9));Ut(r,"#371c0b22",192+h*Math.cos(l),192+h*Math.sin(l),3+o()*18,3+o()*13)}for(let c=0;c<180;c++)Ut(r,"#321d1077",o()*384,o()*384,o()*2.3);const a=t(i,r,e,.002,n,s*2,s*2,.48);a.rotation.x=-Math.PI/2,a.material.opacity=.67,a.name="damp-earth"}function Rs(i,t=Ge){return new Ca(i.map(([e,n])=>new dt(e,n)),48,0,t)}const za=new Ce({color:6585464,metalness:.28,roughness:.14});function B_(i,t){const{drum:e,part:n,box:s,frame:r,paint:o,ring:a}=t,{x:c,z:l,platform:h,bucket:u,wetRadius:f}=ei,{lever:d,outlet:p,flange:x,bucketHeight:g,rim:m}=ni.pump,v=we(i,"pump","well");Zu(v,t,c,l,f),s(v,"brick",c,.066,l,h.width-.04,.132,h.depth-.04).userData.solid=!0,s(v,"cement",c,(h.height+.132)/2,l,h.width,h.height-.132,h.depth).userData.solid=!0;const M=r(v,"cast-iron",c,h.height,l-ni.pump.setback),S=new Ce({color:9015954,roughness:.42,metalness:.32,side:an}),y=4668204,b=n(M,Rs([[.117,0],[.117,.04],[.091,.066],[.078,.13],[.073,.7],[.092,.76],[.092,.81],[.075,.81],[.067,.73],[.06,.49],[0,.49]]),o("pump-green"),0,0,0);b.userData.solid=!0,e(M,"pump-green",0,.022,0,x,x,.044);for(let U=0;U<4;U++){const V=(U+.5)*Ge/4;e(M,y,.113*Math.cos(V),.052,.113*Math.sin(V),.014,.016,.02,6)}for(const[U,V]of[[.081,.094],[.668,.081],[.766,.094],[.807,.096]])a(M,"pump-green",0,U,0,V,.008).rotation.x=Math.PI/2;const _=u.z-M.position.z,w=n(M,new Ts(new Es([j(0,.613,.045),j(0,.611,_*.62),j(0,p-.028,_*.91),j(0,p-.106,_)]),18,.033,18,!1),o("pump-green"),0,0,0);w.name="spout",a(M,"pump-green",0,p-.106,_,.033,.005).rotation.x=Math.PI/2,e(M,1974297,0,p-.099,_,.032,.032,.005),s(M,"pump-green",-.088,.81,0,.052,.215,.052),e(M,y,-.096,.896,0,.023,.023,.108).rotation.x=Math.PI/2;const T=r(M,"pump-handle",-.096,.896,0,ni.pump.angle);T.rotation.z=.47,s(T,"pump-green",d*.42,0,0,d*.84,.04,.028);const E=e(T,y,d*.91,0,0,.022,.024,d*.18);E.rotation.z=Math.PI/2,E.material=S,e(M,3486760,0,.763,0,.012,.012,.356).name="piston",e(T,y,.108,0,0,.019,.019,.064).rotation.x=Math.PI/2;const C=r(v,"zinc-bucket",u.x,h.height,u.z);n(C,Rs([[0,.005],[.11,.005],[m,g],[m-.004,g],[.107,.01],[0,.01]]),S,0,0,0);for(const U of[.04,.21,.8,1]){const V=a(C,6383716,0,g*U,0,.11+(m-.11)*U,.0048);V.rotation.x=Math.PI/2}const L=e(C,6588037,0,g*.5,0,(.11+m)/2-.004,.1,.002);L.name="bucket-water",L.material=za;for(const U of[.22,.42,.71]){const V=a(C,9546920,0,g*.5+.001,0,U*m,94e-5);V.name="ripple",V.rotation.x=Math.PI/2}const I=[];for(let U=0;U<=24;U++){const V=U*Math.PI/24;I.push(j((m+.004)*Math.cos(V),g*.88-.1*Math.sin(V),.164*Math.sin(V)))}n(C,new Ts(new Es(I),28,.0036,6),S,0,0,0);for(const U of[-1,1])e(C,y,U*m,g*.88,0,.013,.013,.014,8).rotation.z=Math.PI/2;const P=r(v,"gourd",c+.324,h.height+.003,l+.207,.67);n(P,Rs([[.11,0],[.105,.038],[.08,.071],[.046,.09],[0,.096]]),o(13272117),0,0,0),n(P,new Ts(new Es([j(0,.05,-.05),j(0,.033,-.13),j(.025,.047,-.232)]),12,.029,12),o(12617278),0,0,0)}const _i=12621390,Ae=2565413,Ss=15788242;function Fa(i){const{part:t,box:e,paint:n}=i,s=(l,h,u,f,d,p,x=p,g=p)=>{const m=t(l,new ki(1,20,14),n(h),u,f,d);return m.scale.set(p,x,g),m};function r(l,h,u,...f){return t(l,new Ts(new Es(f.map(d=>new N(...d))),f.length*4,u,7),n(h),0,0,0)}function o(l,h,u,f,d,p){return t(l,Rs(p),n(h),u,f,d)}function a(l,h,u,f,d,p,x){const g=e(l,0,h,u,f,d,p,x);return g.visible=!1,g.userData.solid=!0,g}function c(l,h,u,f=40,d=20){const p=new Si(1,1,f,d),{position:x,uv:g}=p.attributes;for(let v=0;v<x.count;v++)x.setXYZ(v,...u(g.getX(v),1-g.getY(v)));p.computeVertexNormals();const m=t(l,p,h,0,0,0);return m.material.side=an,m.castShadow=!h.transparent,m.userData.skipAO=h.transparent,m}return{...i,ball:s,line:r,pot:o,solid:a,cloth:c}}function pe(i,t,e=.58){const n=Pe(512);return Dt(n,i),t(n,me(87)),hs(n,.44),new Ce({map:si(n),roughness:e})}function Bn(i,t,e,n,s){for(let r=0;r<5;r++){const o=r*2*Math.PI/5;Ut(i,s,t+n*Math.cos(o),e+n*Math.sin(o),n*.86)}Ut(i,"#eac573",t,e,n*.55)}function Ku(i,t,e,n,s,{frame:r,drum:o,ring:a,face:c,box:l}){const h=r(i,"clock",t,e,n);o(h,10377517,0,0,-.04,s*1.15,s*1.15,.076,48).rotation.x=Math.PI/2,a(h,s>.1?13289663:_i,0,0,.004,s,.009);const u=Pe(512);Ut(u,"#f9e8c6",256,256,255),u.translate(256,256),u.fillStyle="#291811",u.font="bold 54px serif",u.textAlign="center",u.textBaseline="middle";for(let d=1;d<=60;d++){const p=d*Math.PI/30,x=Math.sin(p),g=-Math.cos(p);oe(u,"#472b15",d%5?2:6,[[x*230,g*230],[x*246,g*246]]),d%5||u.fillText(d/5,x*191,g*191)}for(const d of[-1,1])Ut(u,"#25190b",d*82,68,10);c(h,u,0,0,.003,s*2,s*2);const f=[.49,.77,.86].map((d,p)=>{const x=r(h,"hand",0,0,.005+p*.001);return l(x,p===2?10567977:Ae,0,d*s*.41,0,s*[.08,.05,.022][p],d*s,.001),x});return d=>{const p=d.getSeconds(),x=d.getMinutes()+p/60,g=[(d.getHours()+x/60)/12,x/60,p/60];f.forEach((m,v)=>m.rotation.z=-g[v]*Math.PI*2)}}const k_=j(0,1,0),H_=new ki(1,24,18);function G_(i){const t=Fa(i),e=c=>c?.isMaterial?c:t.paint(c);function n(c,l,h,u,f,d,p=d,x=d){const g=t.part(c,H_,e(l),h,u,f);return g.scale.set(d,p,x),g}function s(c,l,h,u=h){const f=t.part(c,new Mi(u,h,1,18),e(l),0,0,0);return(d,p)=>{f.position.lerpVectors(d,p,.5);const x=p.clone().sub(d);f.scale.y=x.length()+.002,f.quaternion.setFromUnitVectors(k_,x.normalize())}}function r(c,l,h=0,u=!1){const f=t.solid(c,0,.3,h,.01,.01,.01);Object.assign(f.userData,{radius:l,moving:u})}const o=Pe(128);wn(o,64,64,63,"#27160db5");function a(c,l,h,u,f,d=.004){const p=t.face(c,o,l,d,h,u,f);p.material.depthWrite=!1,p.rotation.x=-Math.PI/2}return{...t,oval3:n,bone:s,block:r,shade:a}}function Nh(i,t,e,n,s){const r=t.clone().sub(i),o=Math.max(r.length(),1e-6);r.normalize();const a=e.clone().addScaledVector(r,-r.dot(e)).normalize(),c=Math.min(o,Math.max(0,(n**2-s**2+o**2)/(2*o)));return i.clone().addScaledVector(r,c).addScaledVector(a,Math.sqrt(Math.max(0,n**2-c**2)))}const _s=2104090,Ju=14459770,Lr=12236489;function V_(i){const t=i==="father",e=!t&&i!=="mother";return pe(t?"#ca8d66":"#e1a882",n=>{n.translate(128,256);for(const s of[-1,1])n.save(),n.scale(s,1),Ut(n,"#ba55402d",45,26,21,14),oe(n,"#392421",t?7:4,[[11,-25],[24,-31],[38,-31],[46,-26]]),Ut(n,"#4a2a20",28,-6,14,e?7:5),Ut(n,"#f3d9be",28,-5,12,e?5:3),Ut(n,"#2f2019",27,-6,6,e?7:5),Ut(n,"#fff9dd",25,-8,1.7),t&&(oe(n,"#875138",1.8,[[16,3],[30,6],[42,3]]),oe(n,"#9f5f41",2,[[14,24],[23,34],[28,50]]),oe(n,"#844933",1,[[42,-6],[51,-10]])),n.restore();if(t)for(const s of[-51,-62,-72])oe(n,"#995839ac",1.7,[[-38,s],[0,s+4],[38,s]]);oe(n,"#853d30",4,[[-18,43],[-10,47],[1,48],[13,46],[19,42]]),oe(n,"#b96653",2,[[-9,51],[3,53],[11,50]])})}function W_(i,t,e,n){const{frame:s,oval3:r,line:o}=t,a=e==="father",c=e==="mother",l=e==="girl",h=a?.111:c?.097:.091,u=s(i,"head-"+e,0,n,0),f=a?13207906:Ju;r(u,V_(e),0,0,0,h,.126,.111),r(u,f,0,-.006,.109,.014,.028,.011),r(u,f,0,-.018,.118,.018,.013,.012);for(const d of[-1,1])r(u,f,d*h,.001,-.005,.016,.033,.019),r(u,11034440,d*(h+.009),0,.002,.008,.019,.01);if(t.cloth(u,new Ce({color:_s,roughness:.66}),(d,p)=>{const x=d*Ge,g=Math.max(0,Math.cos(x)),m=1.63+.6*Math.max(0,-Math.cos(x))-(a?.83:.52)*g+.03*Math.sin(22*x),v=p*m;return[(h+.008)*Math.sin(v)*Math.sin(x),.137*Math.cos(v),.121*Math.sin(v)*Math.cos(x)]},50,18),a)for(let d=-5;d<=5;d++){const p=d*.014,x=.086-.007*Math.abs(d);o(u,d%3?_s:4405558,.008,[p,.088,x],[p*.96,.132-.003*Math.abs(d),.015],[p*.96,.107,-.05])}else for(let d=-6;d<=6;d++){const p=d*.012;r(u,_s,p,.072,.084-.031*(d/6)**2,.017,.042+(c||l?0:.012*Math.sin(d)),.017).rotation.x=-.3}if(c){r(u,_s,0,-.012,-.061,.107,.138,.077);for(const d of[-1,1])r(u,_s,d*.09,-.026,-.005,.027,.108,.074)}if(l){const d=s(u,"ponytail",0,.063,-.126);d.rotation.x=-.66,o(d,_s,.027,[0,0,.012],[0,.002,-.058],[.011,-.092,-.104],[.012,-.236,-.084]),r(d,_s,.012,-.22,-.086,.028,.058,.029),r(u,13116962,0,.056,-.13,.041,.042,.016)}return u}function X_(i){if(i==="girl")return pe("#f3dfbd",(e,n)=>{for(let s=0;s<145;s++)Bn(e,n()*512,n()*512,3+n()*3,s%2?"#a93129":"#315784")});if(i==="pusher")return pe("#eee9db",e=>{for(let n=0;n<512;n+=37)Dt(e,"#193455",0,n,512,17)});if(i==="rider")return 11806493;const t=i==="father";return pe(t?"#1a2847":"#adcedf",e=>{const n=t?42:19;for(let s=0;s<512;s+=n)for(const[r,o,a]of[[0,t?"#8390a690":"#4b89a6bd",2],[4,"#f4ead357",1]])Dt(e,o,s+r,0,a,512),Dt(e,o,0,s+r,512,a)})}function ro(i,t,e,n,s){const{frame:r,oval3:o,bone:a}=t,c=e==="father",l=e==="mother",h=e==="girl",u=e==="rider"||e==="pusher",f=X_(e),d=c?13207906:Ju,p=r(i,"torso-"+e,0,s,0),x=n*.33-(u?.036:0),g=n*.112,m=t.pot(p,0,0,0,0,[[.78,-.11],[.92,.02],[.87,.28],[.99,.69],[1,.88],[.9,.96],[.38,1.02],[0,1.02]]);m.scale.set(g,x,g*.67),m.material=f.isMaterial?f:t.paint(f);const v=x+.043;t.drum(p,d,0,v,0,.051,.056,.13);const M=W_(p,t,e,x+.146);if(M.position.z=c?.043:.024,c){t.cloth(p,t.paint(Lr),(_,w)=>[(_-.5)*.184*(1-w),x-.008-w*.225,g*.67*(1-.12*(2*_-1)**2*(1-w))+.003],12,10);for(const _ of[-1,1])t.line(p,1318971,.011,[_*.092,x,.112],[_*.046,x-.105,.13],[0,x-.23,.131]),o(p,Lr,_*.047,x-.006,.112,.035,.035,.018).rotation.z=_*.46;for(let _=0;_<5;_++)o(p,10523257,0,.014+_*.072,g*.66-.004*Math.sin(_),.009,.009,.006);for(let _=0;_<6;_++)o(p,1056052,0,_*.008-.037,0,g*.96,.007,g*.65)}if(h)for(const _ of[-1,1])o(p,16775398,_*.041,x-.006,.076,.041,.035,.025);const S=c?1908003:l?1977152:e==="pusher"?1980461:1714242;o(i,h?f:S,0,s-.015,0,g*.92,g*.61,g*.63);const y=[],b=[];for(const _ of[-1,1]){const w=c?Lr:f,T=g*.32,E=a(i,w,T*1.1,T*.87),C=a(i,c?Lr:d,T*.9,T*.6),L=u||h?a(i,d,T*.84,T*.81):null,I=o(i,w,0,0,0,T*1.13,T*1.2,T*1.1),P=o(i,c?Lr:d,0,0,0,T*.89),U=l||c?a(i,w,T*.94,T*.93):null,V=r(i,"hand-"+e+(_<0?"-right":"-left"),0,0,0);o(V,d,0,0,0,.033,.027,.05),o(V,d,-_*.028,0,.013,.015,.018,.03);for(let H=-1;H<3;H++)o(V,d,(H-.5)*.014,-.004,.038,.008,.013,.026-Math.abs(H)*.003);y.push((H,ct=j(_*.53,-.34,-1))=>{const xt=j(_*g*.95,x*.877,0).applyEuler(p.rotation).add(p.position),at=Nh(xt,H,ct,n*.184,n*.18);if(I.position.copy(xt),P.position.copy(at),L){const K=xt.clone().lerp(at,.57);E(xt,K),L(K,at)}else E(xt,at);C(at,H),U&&U(at.clone().lerp(H,l?.03:.86),at.clone().lerp(H,l?.23:1)),V.position.copy(H),V.quaternion.setFromUnitVectors(j(0,0,1),H.clone().sub(at).normalize())});const B=a(i,h?f:S,g*.5,g*.39),et=a(i,u||h?d:S,g*.378,g*(u||h?.23:.32)),k=o(i,u||h?d:S,0,0,0,g*.38),W=h?a(i,16446953,.039,.049):null,G=r(i,"shoe-"+e,0,0,0),ft=n*.078,pt=e==="rider";if(o(G,pt?7488549:1644829,0,-.029,ft*.31,.054,.019,ft),o(G,pt?d:2171173,0,-.004,ft*.27,.052,.043,ft*.94),pt)for(const H of[0,.064])o(G,6896160,0,.012,H,.054,.036,.02);if(c)for(let H=0;H<3;H++)t.line(G,5460055,.003,[-.032,.031,.024+H*.023],[0,.039,.026+H*.023],[.032,.031,.024+H*.023]);b.push((H,ct=j(0,0,1),xt)=>{const at=j(_*g*.49,s,0),K=xt||Nh(at,H,ct,n*.239,n*.24);B(at,K),et(K,H),k.position.copy(K),W&&W(H,H.clone().lerp(K,.42)),G.position.copy(H)})}return{torso:p,skull:M,arms:y,legs:b,suit:f}}const vs=15653552,bl=2365714;function q_(i,t){const{frame:e,oval3:n,line:s,block:r}=t,o=so.father,a=so.dog,c=e(i,"father",o.x,0,o.z,o.rot*Math.PI/180),l=ro(c,t,"father",o.height,.873);r(c,.19);for(const M of[-1,1])t.shade(c,M*.139,.04,.25,.43);for(const[M,S]of[-1,1].entries())l.legs[M](j(S*.139,.048,S*.032));n(c,13947853,.121,.697,.102,.018,.008,.004).rotation.z=.3,l.skull.rotation.set(.42,-.49,.09);const h=e(i,"dog",a.x,0,a.z,a.rot*Math.PI/180);h.scale.setScalar(a.scale),r(h,.172),t.shade(h,0,.02,.62,.81);const u=pe("#bb7936",(M,S)=>{for(let y=0;y<4200;y++){const b=S()*512,_=S()*512;oe(M,y%3?"#64381b33":"#fbe99757",1.2,[[b,_],[b+4,_+11]])}});n(h,u,0,.304,-.006,.146,.267,.163).rotation.x=.35,n(h,vs,0,.316,.094,.114,.225,.096).rotation.x=.19;const f=[],d=[];for(const M of[-1,1]){n(h,u,M*.106,.134,-.062,.092,.132,.156),n(h,u,M*.12,.067,.002,.047,.053,.155),n(h,vs,M*.119,.041,.119,.048,.039,.086),n(h,u,M*.072,.22,.137,.046,.191,.046).rotation.x=-.09,n(h,vs,M*.073,.066,.159,.036,.067,.04),n(h,vs,M*.073,.029,.199,.047,.029,.079);for(let S=-1;S<=1;S++)n(h,16115652,M*.073+S*.023,.025,.251,.016,.019,.031)}const p=t.bone(h,u,.115,.088),x=e(h,"dog-head",0,.652,.111);n(x,u,0,0,0,.121,.13,.127),n(x,vs,0,-.027,.106,.074,.05,.102),n(x,bl,0,-.017,.198,.041,.032,.023);const g=e(x,"pant",0,-.066,.062);n(g,vs,0,-.006,.055,.058,.027,.086),n(g,bl,0,.01,.066,.052,.016,.078),n(g,13001057,0,.008,.115,.031,.012,.057);for(const M of[-1,1]){const S=e(x,"dog-ear",M*.072,.089,-.031);S.rotation.z=-M*.31;const y=t.drum(S,12220469,0,.051,0,.005,.062,.136,18);y.scale.z=.51;const b=t.drum(S,8472878,0,.049,.016,.002,.039,.094,18);b.scale.z=.38,f.push(S);const _=e(x,"dog-eye",M*.057,.034,.105);n(_,bl,0,0,0,.018,.015,.011),n(_,16774350,-.004,.006,.009,.004),d.push(_),s(x,8933671,.006,[M*.036,.058,.103],[M*.067,.063,.087],[M*.083,.055,.077])}const m=e(h,"wag",0,.127,-.152);s(m,12154673,.041,[0,0,0],[0,.054,-.108],[0,.171,-.194],[0,.254,-.166],[0,.27,-.109]),s(m,vs,.033,[0,.269,-.111],[0,.253,-.064],[0,.206,-.056]);let v=-5;return{pet(M){v=M},targets(M,S){M.x<=gt.rect.x1&&M.z>=gt.rect.z0&&M.z<=gt.rect.z1||S("pet","摸摸大黄",x.getWorldPosition(j()),2.25)},update(M,S){const y=M-v,b=S?0:M,_=Be.smoothstep(y,0,.36)*(1-Be.smoothstep(y,3.2,4.15)),w=_*(.5-.5*Math.cos(y*6.4));return x.position.set(-.066+.03*_,.648+.005*Math.sin(3*b)-.087*_-.031*w,.123+.043*w),x.rotation.set(-.59+.53*_+.16*w,-.18-.016*_,.09*w),p(j(0,.421,.052),x.position),g.rotation.x=.28+.104*Math.sin(8*b)-.19*_,d.forEach(T=>T.scale.y=1-.91*Math.max(_,Be.smoothstep(Math.cos(b*1.6+2),.984,1))),f.forEach(T=>T.rotation.x=-.08-1.22*_),m.rotation.y=.49*Math.sin(5*b)+_*.74*Math.sin(y*11),l.torso.rotation.set(.122+.16*_,0,.114+.085*_),l.arms[0](c.worldToLocal(x.localToWorld(j(0,.121,.006))),j(-.61,-.23,-1)),l.arms[1](j(.13,.824,.042),j(.62,.04,-1)),y<4.2}}}function Y_(i,t){const e=so.mother,{frame:n,box:s,oval3:r,drum:o,ring:a}=t,c=n(i,"mother",e.x,0,e.z,e.rot*Math.PI/180),l=ro(c,t,"mother",e.height,.402);t.block(c,.239),s(c,"wood",0,.286,0,.413,.037,.26);for(const[m,v]of[-1,1].entries())s(c,"wood",v*.148,.14,0,.037,.28,.201),l.legs[m](j(.342*v,.05,.31),null,j(v*.283,.432,.237));const h=n(c,"washtub",0,0,.733);t.block(h,.408),t.shade(h,0,0,1.12,1.12),t.shade(c,0,.11,1.05,.79),t.shade(c,.64,.13,.53,.44);const u=t.pot(h,11514287,0,0,0,[[0,0],[.309,0],[.334,.023],[.398,.196],[.387,.202],[.324,.032],[0,.012]]);u.material=u.material.clone(),u.material.roughness=.27,a(h,12896199,0,.201,0,.399,.013).rotation.x=Math.PI/2;const f=o(h,9805728,0,.144,0,.365,.365,.011,64);f.material=f.material.clone(),f.material.roughness=.16;const d=n(c,"washboard",0,.317,.533);d.rotation.x=.716,s(d,"wood",0,0,0,.311,.034,.546,16768408);for(let m=-10;m<=10;m++)s(d,"wood",0,.02,.022*m,.267,.013,.012,16772514);for(const m of[-1,1])s(d,"wood",m*.148,.024,0,.017,.017,.52);const p=n(d,"laundry",0,.049,0);for(let m=-3;m<=3;m++)r(p,15062967,m*.037,0,Math.sin(m)*.014,.038,.026,.092).rotation.y=m*.08;const x=me(64),g=new Re;for(let m=0;m<126;m++){const v=x()*Ge,M=.256+.087*x(),S=.006+x()*.015;g.oval(j(M*Math.cos(v),.155,M*Math.sin(v)),S,S*.61,S,15657433,6)}g.build(h,"suds",{roughness:.25});for(const[m,v]of[2507122,7938859,14272146].entries()){const M=1.05+m*2.02;for(let S=0;S<4;S++)r(h,v,.261*Math.sin(M)+.028*S-.042,.143,.257*Math.cos(M),.049,.05+x()*.03,.071),r(c,v,.596+.024*S,.057+m*.068,.13-.05*m,.084,.065,.145).rotation.y=.52*m}return l.skull.rotation.x=.22,m=>{const v=.115*Math.cos(5.8*m);p.position.z=v,l.torso.rotation.x=.615+v*.8;for(const[M,S]of[-1,1].entries()){const y=j(S*.087,.089,v).applyEuler(d.rotation).add(d.position);l.arms[M](y,j(S*.8,.17,-.6))}}}function $_(i,t){const e=so.girl,{frame:n,oval3:s,line:r}=t,o=n(i.getObjectByName("kitchen"),"girl",e.x,gt.floor,e.z,e.rot*Math.PI/180),a=ro(o,t,"girl",e.height,.323),c=t.cloth(o,a.suit,(h,u)=>{const f=Ge*h;return[(.146+.042*u+.008*Math.sin(f*12))*Math.cos(f),.386-.14*u+.127*Math.sin(u*Math.PI),.15+.191*Math.sin(f)+.024*u]},60,16);c.name="floral-skirt";for(const[h,u]of[-1,1].entries())a.legs[h](j(.092*u,.051,.302),null,j(u*.107,.343,.291)),s(a.torso,a.suit,u*.144,.386,0,.075,.085,.077);t.shade(o,0,.14,.64,.85),a.skull.rotation.x=.32;const l=n(o,"fire-poker",0,0,0);r(l,8540209,.014,[0,0,-.082],[.035,-.027,.199],[.082,-.063,.419]);for(let h=0;h<4;h++)r(o,7095331,.017,[-.213-.024*h,.023,.05],[-.23-.026*h,.029,.23],[-.239-.018*h,.03,.39+.03*Math.sin(h)]);return h=>{const u=Math.max(0,Math.cos(1.57*h-2.1))**5;a.torso.rotation.x=.318+.136*u,a.arms[1](j(.111,.396,.264)),l.position.set(-.106,.42,.328+.119*u),a.arms[0](l.position)}}function Z_(i,t){const e=i.getObjectByName("swing"),n=e.getObjectByName("swing-pivot"),{rider:s,pusher:r}=so.boys,o=Ui.seatHeight-Ui.branchFrom+Fn.seat.thickness/2,a=t.frame(n,"rider",0,o,0,Math.PI),c=ro(a,t,"rider",s.height,.07),l=t.frame(e,"pusher",Ui.hang,0,r.behind,Math.PI),h=ro(l,t,"pusher",r.height,.65);t.block(a,.175,0,!0),t.block(l,.159,0,!0),t.shade(l,0,0,.67,.59);for(const[u,f]of[-1,1].entries())c.arms[u](j(f*Ui.ropeGap/2,.416,0),j(.44*f,-1,.33)),h.legs[u](j(f*.117,.048,f*.105));return h.skull.rotation.x=.24,()=>{const u=n.rotation.x,f=Math.max(0,Math.min(1,.56-u*10)),d=Math.max(0,-Math.sin(u)*1.21-.17);l.position.z=r.behind+d,h.torso.rotation.x=.14+.362*f-.2*d;for(const[p,x]of[-1,1].entries()){const g=.39+u*.94;c.legs[p](j(x*.077,-.222+.249*(1-Math.cos(g)),.246+.249*Math.sin(g)),null,j(x*.079,.026,.246));const m=l.worldToLocal(a.localToWorld(j(x*.089,.288,-.082))),v=j(x*.149,.687,.235).lerp(m,f);h.arms[p](v,j(x*.58,-1,-.12))}}}function K_(i,t){const e=i.getObjectByName("pigpen"),{frame:n,oval3:s,line:r,drum:o}=t,a=me(422),c=new Re,l=e.getObjectByName("trough");t.box(l,10126171,0,.115,0,.242,.025,.597);for(let d=0;d<220;d++){const p=5.42+a()*1.57,x=3.61+a()*1.85,g=p>Fi.shed.x0?.039:.017;d%4===0&&g<.02?c.oval(j(p,g,x),.021,.002,.03,3613724):c.tube([j(p,g,x),j(p+.111*a()-.05,g+.004,x+a()*.11-.05)],.0028,d%3?13211219:9793860,3)}c.build(e,"pig-straw");for(const[d,p]of[[5.61,4.22],[5.84,4.55],[5.69,3.79]]){const x=s(e,5784633,d,.016,p,.185,.004,.114);x.material=x.material.clone(),x.material.roughness=.12}const h=pe("#332e2c",(d,p)=>{for(let x=0;x<4700;x++){const g=p()*512,m=p()*512;oe(d,x%3?"#0f0d0a83":"#7a6e6273",1,[[g,m],[g+4,m+7]])}}),u=pe("#382f2a",(d,p)=>{for(let x=0;x<240;x++)Ut(d,"#674a30b7",p()*512,514-265*p(),p()*18,p()*27)}),f=Fi.pigs.map(({x:d,z:p,rot:x,pose:g})=>{const m=g==="lie",v=n(e,"pig-"+g,d,0,p,x*Math.PI/180),M=m?.266:.443,S=s(v,h,0,M,-.029,.251,.25,.465);s(v,h,0,M-.083,.036,.227,.185,.336);for(const T of[-1,1])for(const E of[-1,1]){const C=s(v,h,T*.132,M-.083,E*.261,.114,.195,.149),L=s(v,u,T*.144,m?.097:.182,E*.285,.071,m?.065:.168,m?.153:.078);m&&(C.rotation.x=-E*.59),s(v,2827042,L.position.x,.062,L.position.z+(m?.131:.021),.064,.044,.077)}const y=n(v,"snout-"+g,0,M+.009,.311);s(y,h,0,0,.041,.188,.189,.215),s(y,h,0,-.035,.21,.099,.111,.166),s(y,11960695,0,-.036,.353,.082,.064,.028);const b=[];for(const T of[-1,1]){s(y,2431256,T*.032,-.034,.38,.013,.022,.006),s(y,1314316,T*.127,.025,.167,.012);const E=n(y,"floppy-ear",T*.105,.119,.034);s(E,2629663,T*.045,-.062,.071,.093,.143,.045).rotation.x=-.65,s(E,3485229,T*.051,-.126,.113,.066,.081,.027).rotation.z=T*.32,b.push(E)}const _=n(v,"curled-tail",0,M+.095,-.431),w=Array.from({length:23},(T,E)=>[.044*Math.sin(E*Ge/13),.044*(1-Math.cos(E*Ge/13)),-E*.006]);return r(_,4863281,.011,...w),T=>{y.rotation.x=m?.102:.54+.114*Math.sin(3*T),_.rotation.z=m?0:Math.sin(T*6)*.82,m&&(S.scale.y=.243+.008*Math.sin(T*2.1),b[0].rotation.x=-.58*Math.max(0,Math.sin(T*1.26))**28)}});return d=>f.forEach(p=>p(d))}const yc=14852147,Uh=12918548,J_=1195586;function ju(i,t,e){const n=[];for(const s of[-1,1]){const r=t.frame(i,"bird-foot",s*.043*e,0,0);r.scale.setScalar(e),t.drum(r,yc,0,.07,0,.014,.009,.134,10);const o=new Re;for(let a=-1;a<2;a++)o.tube([j(0,.012,0),j(a*.032,.007,.057)],[.007,.002],yc,5);o.build(r,"claws"),n.push(r)}return n}function wl(i,t,e,n){const s=new Es(t),r=(t.length-1)*5;i.tube(s.getPoints(r),Array.from({length:r+1},(o,a)=>{const c=Math.min(Math.floor(a/5),e.length-2);return Be.lerp(e[c],e[c+1],a/5-c)}),n,8)}function j_(i,t){const{frame:e,oval3:n,drum:s}=t,r=qu.rooster,o=e(i,"rooster",r.x,r.y,r.z,r.rot*Math.PI/180);ju(o,t,1),n(o,2237222,0,.236,-.013,.118,.147,.176),n(o,8465172,0,.297,-.039,.116,.093,.165);const a=new Re;for(const f of[-1,1]){n(o,9251857,.09*f,.267,-.037,.053,.095,.137).rotation.x=-.21;for(let d=0;d<8;d++){const p=.307-d*.014;wl(a,[j(f*.112,p,.013),j(f*.139,p-.01,-.079),j(f*.121,p-.04,-.181+d*.006)],[.009,.015,.002],d>4?J_:d%2?10826773:13919007)}for(let d=0;d<7;d++){const p=f*(.016+d*.009),x=.589-d*.033,g=-.359+d*.011;wl(a,[j(p,.31,-.105),j(p,.41-d*.021,-.192),j(p*1.33,x-.039,g+.094),j(p*1.42,x,g),j(p*1.52,x-.021,g-.08),j(p*1.6,x-.122,g-.139)],[.011,.022,.024,.019,.012,.001],d%2?1397074:1320504)}}a.build(o,"sickle-feathers",{roughness:.3});const c=e(o,"hackles",0,.301,.093);n(c,14190871,0,.058,.016,.083,.136,.087);const l=new Re;for(let f=0;f<32;f++){const d=Ge*f/32,p=Math.sin(d),x=Math.cos(d);wl(l,[j(.049*p,.149,.027+.05*x),j(.081*p,.082,.016+.076*x),j(.102*p,.01,.117*x),j(.113*p,-.051+.016*Math.sin(d*13),.117*x-.02)],[.006,.012,.009,.001],f%3?14915618:12937494)}l.build(c,"golden-cape");const h=e(c,"rooster-head",0,.182,.038);n(h,14062881,0,0,0,.058,.067,.067);for(let f=0;f<6;f++)n(h,Uh,0,.067,-.067+f*.023,.013,.034+.017*Math.sin(f*.61),.023).rotation.x=-.34;for(const f of[-1,1])n(h,Uh,f*.018,-.061,.048,.018,.051,.024),n(h,16774107,f*.054,-.014,-.01,.009,.021,.016),n(h,1774864,f*.05,.011,.031,.009),n(h,16771276,f*.057,.014,.033,.003);s(h,yc,0,0,.081,.002,.023,.059,12).rotation.x=Math.PI/2;const u=s(h,12875803,0,-.017,.08,.002,.015,.052,12);return f=>{const d=Math.max(0,Math.sin(.57*f-1.42))**9,p=Math.max(0,Math.cos(.51*f-1.39))**12;return c.rotation.x=.09-d*.92-p*.31,c.scale.y=1+p*.37,h.rotation.y=.56*Math.sin(f*1.54)+d*2.38,h.rotation.x=d*.61-p*.26,u.rotation.x=Math.PI/2+p*.5,u.position.y=-.017-p*.011,p}}function Q_(i,t,e,n){const s=t.frame(i,"chick",e.x,0,e.z),r=n===1||n===7?13800504:16767606,o=ju(s,t,.313);t.shade(s,0,0,.164,.18);const a=t.frame(s,"peck",0,.07,.022);t.oval3(s,r,0,.057,0,.043,.043,.055),t.oval3(a,r,0,.034,.017,.036,.037,.038);const c=me(29+n),l=new Re;for(let h=0;h<135;h++){const u=c()*Ge,f=c()*2-1,d=Math.sqrt(1-f*f),p=j(d*Math.cos(u)*.043,f*.043,d*Math.sin(u)*.055);l.tube([p.clone().multiplyScalar(.9).add(j(0,.057,0)),p.multiplyScalar(1.12).add(j(0,.057,0))],[.003,2e-4],r,3)}if(r!==16767606){s.userData.striped=!0;for(const h of[-.019,0,.019])l.tube([j(h,.075,-.045),j(h,.092,-.025),j(h,.101,.005),j(h,.091,.024)],.006,7948324)}l.build(s,"down");for(const h of[-1,1])t.oval3(a,2236185,h*.025,.041,.042,.005),t.oval3(s,r,h*.032,.062,-.01,.015,.023,.036);return t.drum(a,15237921,0,.025,.058,.001,.011,.021,9).rotation.x=Math.PI/2,h=>{const u=h*.32+n*.71,f=Math.floor(u),d=u-f,p=Math.min(1,d*1.88),x=Math.sin(Math.PI*p),g=f*2.06+n+p*2.06;s.position.set(e.x+.14*Math.sin(g),.007*x*Math.abs(Math.sin(p*19)),e.z+.14*Math.cos(g)),s.rotation.y=g+Math.PI/2+.32*Math.sin(u*10),a.rotation.x=p===1?1.41*Math.sin((d-.532)*13.42)**2:.1,o.forEach((m,v)=>m.position.y=.015*x*Math.max(0,Math.sin(p*24+Math.PI*v)))}}function tv(i,t){const e=j_(i.getObjectByName("wall-east"),t),n=qu.chicks.map((s,r)=>Q_(i,t,s,r));return s=>(n.forEach(r=>r(s)),e(s))}function ev(i,t){const e=G_(t),n=e.frame(i,"family",0,0,0),s=q_(n,e),r=Y_(n,e),o=$_(i,e),a=Z_(i,e),c=K_(i,e),l=tv(i,e);let h=0;function u(f,d){const p=d?0:f;return r(p),o(p),a(),c(p),h=l(p),s.update(f,d)}return u(0,!0),{update:u,get crow(){return h},pet:s.pet,targets:s.targets}}const Qu=1522019,tf=12039853;function ef(i){for(const t of[121,377])for(let e=0;e<6;e++){const n=43+85*e;Ut(i,"#226b57",n-20,t+12,14,6,-.36),Ut(i,"#448559",n+16,t+16,13,7,.5),Bn(i,n,t,10,"#ae182c"),Bn(i,n+20,t-14,5,"#d43833")}}function Oh(i,t,e){const n=t.pot(i,0,0,0,0,[[0,0],[.66,0],[.72,.08],[.96,.49],[1,.55],[.95,.55],[.67,.09],[0,.09]]);n.scale.setScalar(e),n.material=pe("#f7f2df",ef,.23),t.ring(i,Qu,0,.55*e,0,e,e*.038).rotation.x=Math.PI/2,t.drum(i,0,0,.093*e,0,e*.6,e*.6,.004,40).material=pe("#f7f2df",s=>{for(let r=0;r<6;r++)Ut(s,"#28704e",256+135*Math.cos(r),256+132*Math.sin(r),67,26,r+.45);Bn(s,260,268,65,"#a92b2d"),Bn(s,159,156,32,"#ca4439")},.27)}function nv(i,t){const n=t.pot(i,11150873,0,0,0,[[.066,0],[.075,.02],[.074,.269],[.064,.289],[.054,.306]]);n.material=pe("#a92119",(r,o)=>{for(let a=0;a<68;a++)Ut(r,"#48372e91",512*o(),512*o(),1+3*o(),3*o());for(const a of[36,206,376]){oe(r,"#e3bc6c",5,[[a,389],[a+88,221],[a+41,105]]);for(let c=0;c<6;c++)Ut(r,"#ddb25f",a+45+26*Math.sin(c*2.6),195+c*22,26,6,c%2?.45:-.45);Bn(r,a+62,157,21,"#f3ce93")}},.29);const s=t.pot(i,tf,0,.292,0,[[.072,0],[.053,.026],[.046,.072],[.04,.078],[0,.078]]);s.material=s.material.clone(),s.material.roughness=.25;for(const r of[.014,.273,.296])t.ring(i,5785404,0,r,0,.073,.004).rotation.x=Math.PI/2;t.line(i,Ae,.008,[-.07,.24,0],[-.113,.225,0],[-.117,.117,0],[-.072,.106,0]),t.line(i,4732977,.003,[0,.26,-.075],[.09,.3,-.05],[.096,.27,.04],[0,.26,.075])}function nf(i,t,e){const n=t.pot(i,0,0,0,0,[[.62,0],[.76,.09],[.96,.81],[1,1.57],[.91,1.96],[.72,2.1],[.71,2.2],[.79,2.25],[0,2.25]]);n.scale.setScalar(e),n.material=pe("#45291b",(s,r)=>{Dt(s,"#2a2624",0,0,512,201);for(let o=0;o<95;o++)Ut(s,"#74451966",r()*512,201,1+r()*6,r()*44)},.17),t.cloth(i,pe("#c5af89",s=>{for(let r=0;r<512;r+=7)Dt(s,"#68564233",r,0,2,512)}),(s,r)=>{const o=s*2*Math.PI,a=Math.sin(13*o)+.45*Math.sin(23*o),c=(Math.min(1,r*1.7)*.81+Math.max(0,r-.68)*(.94+.11*a))*e,l=(2.4-r*.12-Math.max(r-.57,0)*(1.22+.09*a+.11*Math.cos(o*4)))*e;return[c*Math.cos(o),l,c*Math.sin(o)]},96,25);for(const s of[2.176,2.208])t.ring(i,8872252,0,s*e,0,.823*e,e*.023).rotation.x=Math.PI/2;for(const s of[-1,1])t.line(i,11108684,e*.018,[0,e*2.16,.84*e],[.12*s*e,e*1.93,.99*e],[.19*s*e,e*1.72,1.08*e])}function iv(i,t){const{frame:e,box:n,ring:s,solid:r,pot:o}=t,{x1:a,z0:c,z1:l,depth:h,height:u}=gt.shelf,f=l-c,d=e(i,"kitchen-shelf",a-h/2,0,(c+l)/2,-Math.PI/2);r(d,0,u/2,0,f,u,h);for(const S of[-1,1])for(const y of[-1,1])n(d,"wood",S*(f/2-.031),u/2,y*(h/2-.028),.046,u-.01,.047,12359283);for(const S of[.197,u]){for(const y of[-1,1])n(d,"wood",0,S-.044,y*(h/2-.038),f-.06,.055,.025,13211252);for(let y=-1;y<=1;y++)n(d,"plank",0,S-.013,y*h/3,f,.026,h/3-.003,15188896)}Oh(e(d,"flower-basin",-.305,u,.004),t,.177),nv(e(d,"red-thermos",.025,u,-.078),t);const p=e(d,"enamel-mug",.095,u,.092);o(p,0,0,0,0,[[0,0],[.048,0],[.05,.107],[.046,.107],[.044,.007],[0,.007]]).material=pe("#fcf2d8",ef,.25),s(p,Qu,0,.107,0,.05,.004).rotation.x=Math.PI/2,s(p,Ss,.056,.058,0,.032,.006),nf(e(d,"small-jar",.337,u,-.026),t,.127);const x=e(d,"aluminium-pot",-.227,.197,0),g=o(x,tf,0,0,0,[[.127,0],[.142,.025],[.142,.209],[.151,.219],[.134,.235],[.045,.251],[0,.251]]);g.material=g.material.clone(),g.material.roughness=.31;for(const S of[-1,1])s(x,5591371,.151*S,.162,0,.038,.007).rotation.y=Math.PI/2;s(x,7893610,0,.211,0,.146,.005).rotation.x=Math.PI/2,s(x,Ae,0,.25,0,.023,.006),Oh(e(d,"rice-bowl",.208,.197,.03),t,.083);const m=e(i,"flour-sack",gt.flourSack.x,0,gt.flourSack.z,Math.PI/2),v=o(m,0,0,0,0,[[.133,0],[.176,.023],[.191,.088],[.186,.153],[.17,.355],[.18,.456],[.153,.553],[.037,.638],[.03,.647],[.05,.687],[0,.687]]),M=v.geometry.attributes.position;for(let S=0;S<M.count;S++){const y=M.getX(S),b=M.getY(S),_=M.getZ(S);M.setXYZ(S,y*1.12+.01*Math.sin(b*15),b,_*(.94+.048*Math.cos(37*y+8*b))-.035*b)}v.geometry.computeVertexNormals(),v.material=pe("#e3ddcc",S=>{for(let y=0;y<512;y+=5)Dt(S,"#786a5627",0,y,512,1),Dt(S,"#63584a1e",y,0,1,512);S.font='bold 61px "Noto Serif CJK SC",serif',S.textAlign="center",S.fillStyle="#a23325",S.fillText("面粉",256,289),S.font="bold 31px serif",S.fillText("25公斤",256,337);for(const y of[211,357])Dt(S,"#a23325",189,y,134,3)}),s(m,9723958,0,.641,-.022,.041,.005).rotation.x=Math.PI/2,Object.assign(v.userData,{solid:!0,radius:.205})}let sv,Xo;function rv(i,t){const e=globalThis.AudioContext||globalThis.webkitAudioContext;if(e)try{let r=function(o,a,c,l){const h=s.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(c,a+l*.16),h.gain.exponentialRampToValueAtTime(1e-4,a+l),o.connect(h).connect(s.destination)};var n=r;const s=sv??=new e;if(s.state==="suspended"&&s.resume().catch(()=>{}),!Xo){Xo=s.createBuffer(1,s.sampleRate,s.sampleRate);const o=Xo.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=Math.random()*2-1}for(const o of[0,1]){const a=s.currentTime+i+o*t/2,c=a+t/2-.042,l=s.createBufferSource(),h=s.createBiquadFilter();l.buffer=Xo,h.type="bandpass",h.frequency.setValueAtTime(o?490:270,a),h.frequency.linearRampToValueAtTime(o?860:510,c),l.connect(h),r(h,a,o?.84:.44,t*.54),l.start(a,0,t*.54);const u=s.createOscillator();u.frequency.setValueAtTime(o?275:206,c),u.frequency.exponentialRampToValueAtTime(93,c+.062),r(u,c,.105,.071),u.start(c),u.stop(c+.08)}}catch{}}const la=.86;function ov(){let i=-1/0,t=-1/0,e=0;return{pull(n){n>=t&&(e=Math.exp((t-n)*2.1),i=t=n);const s=t-n;return t+=la,s},sample(n){const s=n-i,r=n-t,o=r<0?s/la%1:0,a=Math.sin(o*Math.PI)**2,c=s>=la?1:e,l=r>=0?Math.exp(-r*2.1):c*(1-Be.smoothstep(o,0,.46))+Be.smoothstep(o,.5,.86)-.28*a;return{shift:a,heat:l,active:r<2.8}}}}function av(i,t){const e=Rs([[.01,0],[.035,.14],[.032,.33],[.016,.65],[.007,.85],[0,1]]),n=[],s=e.attributes.position;for(let a=0;a<s.count;a++){const c=s.getY(a),l=new Jt(c<.36?16775078:c<.7?16753173:15480834);n.push(...l.multiplyScalar(c<.36?2:1.12).toArray()),s.setX(a,s.getX(a)+.019*Math.sin(c*6)*c)}e.setAttribute("color",new he(n,3));const r=new xu({vertexColors:!0}),o=[];for(let a=0;a<9;a++){const c=t.part(i,e,r,(a-4)*.039,.282,-.055-a%3*.046);c.name="flame",c.castShadow=c.receiveShadow=!1,c.userData.skipAO=!0,o.push(c)}return o}function lv(i,t,e){const n=i.getObjectByName("stove"),s=i.getObjectByName("bellows-slide"),r=s.position.x,o=me(471),a=ov(),c=new gr(16741406,0,1.85);c.name="firelight",c.position.set(0,.398,.106),n.add(c);const l=t.paint(4464918).clone();l.emissive.setHex(15020038);for(let f=0;f<44;f++){const d=t.drum(n,3220510,(f%8-3.5)*.048,.269+o()*.009,-.025-Math.floor(f/8)*.052,.02+o()*.012,.026,.029,7);d.rotation.z=o()-.5,f%3&&(d.material=l)}const h=av(n,t);function u(f,d,p){const{heat:x,shift:g,active:m}=a.sample(f),v=d?0:f;return s.position.x=r+gt.bellows.stroke*g,c.intensity=(.43+x*1.12)*(1+.07*Math.sin(19*v)+.06*Math.sin(31*v)),l.emissiveIntensity=1.07+x*1.34,h.forEach((M,S)=>{const y=Math.sin(v*14+S*2.1);M.scale.y=(.149+x*.055)*(.86+.11*y+.09*Math.sin(22*v+S))*(1.13-.086*Math.abs(S-4)),M.rotation.z=y*.17,M.rotation.y=v*3+S}),m||p&&!d}return{update:u,pull(f){rv(a.pull(f),la),e()},targets(f,d){if(!(f&&(f.x>gt.rect.x1-gt.wall||f.x<gt.rect.x0+gt.wall||f.z<gt.rect.z0+gt.wall||f.z>gt.rect.z1-gt.wall)))for(const p of[-.15,0,.15])d("bellows","拉风箱",s.localToWorld(new N(0,p,0)),1.84)}}}function ya(i,t,e){const n=i.solid(t,0,.14,0,.01,.28,.01);n.userData.radius=e}function cv(i,t){const e=t.frame(i,"corn-basket",gt.cornBasket.x,0,gt.cornBasket.z),n=me(411),s=new Re;ya(t,e,.22),t.drum(e,6635811,0,.138,0,.206,.165,.276,40);for(let o=0;o<23;o++){const a=[];for(let c=0;c<=160;c++){const l=c*Ge/160,h=.17+.002*o+.004*Math.cos(l*20+o*Math.PI);a.push(j(h*Math.cos(l),.01+o*.012,h*Math.sin(l)))}s.tube(a,.0063,o%3?9921588:13079393,5)}for(let o=0;o<40;o++){const a=o*Ge/40;s.tube([j(.17*Math.cos(a),0,.17*Math.sin(a)),j(.215*Math.cos(a),.287,.215*Math.sin(a))],.005,8803890)}s.build(e,"willow"),t.ring(e,8869166,0,.288,0,.216,.012).rotation.x=Math.PI/2;const r=pe("#a6590d",(o,a)=>{for(let c=0;c<14;c++)for(let l=0;l<25;l++){const h=18+c*512/14,u=10+l*512/25;Ut(o,a()<.45?"#ecac3a":"#ffc75c",h,u,17,9),Ut(o,"#ffe89ba0",h-4,u-2,8,4)}},.42);r.bumpMap=r.map,r.bumpScale=.003;for(let o=0;o<18;o++){const a=o*2.4,c=.038*Math.sqrt(o),l=t.pot(e,0,Math.cos(a)*c,.204+n()*.034,Math.sin(a)*c,[[.027,0],[.035,.05],[.034,.115],[.029,.161],[.022,.19],[0,.2]]);l.name="corn-cob",l.material=r,l.rotation.x=.39*Math.sin(a),l.rotation.z=-.39*Math.cos(a)}}function hv(i,t){const{frame:e,ring:n,drum:s,box:r}=t,o=e(i,"pickle-crock",gt.crock.x,0,gt.crock.z);nf(o,t,.202),ya(t,o,.205);const a=pe("#34302c",f=>{for(let d=0;d<12;d++){const p=d*Ge/8,x=d<8?174:80;Ut(f,"#676057",256+x*Math.cos(p),256+x*Math.sin(p),45),Ut(f,"#0d0b09",256+x*Math.cos(p),260+x*Math.sin(p),39)}});for(const[f,d,p]of[[0,0,5],[-.172,.027,3],[-.068,.167,2]]){const x=e(i,"coal-stack",gt.coal.x+f,0,gt.coal.z+d);ya(t,x,.083);for(let g=0;g<p;g++)s(x,3552052,0,.058+.118*g,0,.079,.082,.116,36),s(x,0,0,.117+.118*g,0,.079,.079,.002,36).material=a}const c=gt.rect.z0+gt.wall,l=e(i,"bamboo-sieve",gt.sieve.x,gt.sieve.y,c+.059),h=e(i,"skimmer",gt.skimmer.x,gt.skimmer.y,c+.063),u=new Re;for(let f=-20;f<=20;f++){const d=f*.011,p=Math.sqrt(.23**2-d*d);u.tube([j(d,-p,0),j(d,p,0)],.0046,11434050,4),u.tube([j(-p,d,.004),j(p,d,.004)],.0045,10315317,4)}u.build(l,"weave");for(let f=0;f<4;f++)n(l,8737065,0,0,f*.012,.23,.011);n(l,7229486,0,.235,0,.034,.004);for(let f=1;f<=10;f++)n(h,7827816,0,0,.037*(1-(f/10)**2),.011*f,.0026);for(let f=0;f<5;f++)r(h,6643020,0,0,.01,.0025,.217,.003).rotation.z=f*.628;s(h,6307111,0,.31,0,.012,.017,.406),n(h,5590341,0,.531,0,.019,.004);for(const[f,d]of[[l,.26],[h,.547]])s(f,4600618,0,d,-.025,.005,.005,.092).rotation.x=Math.PI/2}function uv(i,t){const e=me(4311),n=t.frame(i,"split-logs",gt.fuel.x,0,gt.fuel.z);t.solid(n,0,.31,0,.74,.62,.66);for(let r=0;r<26;r++){const o=(r%6-2.5)*.112+.015*e(),a=.061+Math.floor(r/6)*.105,c=t.frame(n,"log",o,a,e()*.07-.035,.16*(e()-.5));c.rotation.z=e()*.36,c.rotation.x=.02-e()*.09;const l=.45+e()*.143;t.box(c,"wood",0,0,0,.097,.092,l,10713685),t.box(c,"plank",0,0,-l/2,.094,.088,.004,16767119)}const s=new Re;for(let r=0;r<26;r++){const o=e()*.52-.26,a=e()*.21-.08,c=.61+e()*.79,l=j(o,.58*c,a),h=j(o+e()*.31-.155,c,a+.19+e()*.18);s.tube([j(o*.74,0,a-.02),l,h],[.024,.017,.007],r%2?6439977:9659445),s.tube([l,j(o+.08,c*.81,a+.09),j(o+.11+e()*.08,c*.95,a+.13*e())],[.011,.008,.003],7030057)}s.build(t.frame(n,"brushwood",.03,0,-.468),"branches"),t.solid(n,0,.4,-.48,.55,.8,.21)}function fv(i,t){const e=t.frame(i,"dried-peppers",gt.rect.x1-gt.wall-.072,gt.peppers.y,gt.peppers.z);e.userData.cutaway=!0;const n=new Re;n.tube([j(0,0,0),j(0,-.56,0)],.004,9729351),n.tube([j(.07,0,0),j(-.01,0,0)],.006,5390645);for(let s=1;s<34;s++){const r=-.017*s,o=.05*Math.cos(s*2.4),a=.072*Math.sin(s*2.4);n.tube([j(0,r,0),j(o*.56,r-.015,a*.56)],.004,7364650),n.tube([j(o*.55,r-.015,a*.55),j(o*.9,r-.038,a*.96),j(o,r-.075,a),j(.67*o,r-.124,.71*a)],[.008,.015,.011,.001],s%3?10557965:13382688)}n.build(e,"chillies")}function dv(i,t,e){const n=Fa(t),s=i.getObjectByName("interior-anchor-kitchen"),r=n.frame(s,"kitchen-interior",-s.position.x,0,-s.position.z);iv(r,n),hv(r,n),cv(r,n),fv(r,n),uv(r,n);const o=n.frame(r,"fire-stool",gt.stool.x,0,gt.stool.z);n.box(o,"wood",0,.233,0,.207,.036,.29),ya(n,o,.128);for(const a of[-1,1])n.box(o,"wood",0,.109,.103*a,.158,.22,.032).rotation.x=-a*.12;return n.box(o,"wood",0,.115,0,.039,.034,.245),lv(i,n,e)}const Ir=new N;function Hn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ir.copy(t),Ir[n]=0,Ir.normalize();const l=.5*o/(o+a),h=1-Ir.angleTo(i)/c;return Math.sign(Ir[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Qn extends oi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new N,l=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new N,g=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[v+0]=Hn(x,l,"z","y",r,n),d[v+1]=1-Hn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-Hn(x,l,"z","y",r,n),d[v+1]=1-Hn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-Hn(x,l,"x","z",r,t),d[v+1]=Hn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Hn(x,l,"x","z",r,t),d[v+1]=1-Hn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Hn(x,l,"x","y",r,t),d[v+1]=1-Hn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=Hn(x,l,"x","y",r,t),d[v+1]=1-Hn(x,l,"y","x",r,e);break}}static fromJSON(t){return new Qn(t.width,t.height,t.depth,t.segments,t.radius)}}const{r:ys,h:Nn}=Xe.vat,pv={wheat:["#b18042","#dfb972",7,3],corn:["#c67b19","#ffbe35",8,6],mungbean:["#4b5a29","#909b43",5,3.7],sesame:["#b89567","#f6e2b8",3.7,2.1],rapeseed:["#31231e","#53453a",2.6,2.6],sack:["#ba812d","#edc368",3.6,3.2]},El=[[0,0],[.34,0],[.36,.028],[.38,.19],[.397,.47],[.407,.76],[.402,Nn-.085],[ys,Nn-.054],[ys,Nn-.012],[ys-.014,Nn],[ys-.048,Nn],[ys-.062,Nn-.024],[.36,.72],[.31,.066],[0,.066]];function mv(){const i=Pe(1024,512),t=me(47);Dt(i,"#d1cbbb");for(let n=0;n<105;n++){const s=t()*1024,r=t()*512;wn(i,s,r,24+t()*73,"#715f4530"),Ut(i,"#91745428",s,r,2+t()*5,8+41*t(),.02)}for(let n=0;n<1800;n++){const s=t()*1024,r=512-t()**3*56;Ut(i,"#673e2459",s,r,1+t()*5,1+t()*6)}for(let n=0;n<6400;n++)Ut(i,"#56382044",t()*1024,t()*512,t()*1.2);hs(i,.94);const e=si(i);return new Ce({map:e,bumpMap:e,bumpScale:.003,roughness:.97})}function gv(i,t,e,n){const s=Pe(160,400);Dt(s,"#bc231b"),hs(s,.72),s.font='bold 123px "STKaiti","KaiTi","Noto Serif CJK SC",serif',s.textAlign="center",s.textBaseline="middle",s.fillStyle="#22120e",[...t].forEach((c,l)=>{s.save(),s.translate(80,200+(l-(t.length-1)/2)*(t.length===2?148:119)),s.rotate((n()-.5)*.096),s.fillText(c,0,0,133),s.restore()});const r=new Ce({map:si(s),roughness:.94}),o=(n()-.5)*.07,a=e.cloth(i,r,(c,l)=>{const h=.56+(.5-l)*.34+(c-.5)*o,u=.397+(h-.47)*.01/.29+.003+.004*l**9,f=(c-.5)*.355+(l-.5)*o;return[u*Math.sin(f),h,u*Math.cos(f)]},16,10);a.name="label-"+t,a.castShadow=!1}function xv(i,t){const e=t.frame(i,"wood-lid",0,Nn+.015,0,.31);for(let n=-3;n<=3;n++){const s=n*.12;t.cloth(e,t.paint("plank",12884083),(o,a)=>{const c=s+.118*(a-.5);return[(2*o-1)*Math.sqrt(.426**2-c**2),.014,c]},2,16).geometry.attributes.uv.array.forEach((o,a,c)=>{a%2&&(c[a]=c[a]*.06+.5+s)})}t.drum(e,6832164,0,-.003,0,.426,.426,.031,48),t.box(e,"wood",0,.039,0,.048,.05,.285,9857859);for(const n of[-.104,.104])t.drum(e,4403490,0,.065,n,.006,.006,.003)}function _v(i,t){const e=t.frame(i,"grain-scoop",.045,Nn-.052,.024,-.65);e.rotation.z=.53;const n=t.pot(e,13207867,0,0,0,[[0,0],[.059,.014],[.082,.053],[.089,.1],[.08,.097],[.069,.053],[.052,.024],[0,.012]]);n.scale.x=1.3,t.line(e,11627305,.019,[.092,.061,0],[.156,.088,0],[.3,.126,0]),t.ball(e,12880967,.298,.125,0,.033,.022,.023)}function vv(i,t,e,n){const[s,r,o,a]=pv[e],c=pe(s,(p,x)=>{for(let g=0;g<Math.round(53e4/(o*a));g++){const m=512*x(),v=512*x(),M=Math.PI*x();Ut(p,"#30190777",m+1,v+1,o,a,M),Ut(p,r,m,v,o*.91,a*.9,M),Ut(p,"#ffffff49",m-1,v-1,o*.56,a*.22,M)}},.82),l=new Yc(.367,64),h=t.part(i,l,c,0,Nn-.067,0);h.rotation.x=-Math.PI/2,h.name="crop-"+e;const u=e==="rapeseed"||e==="sesame"?520:900,f=new _u(new ki(1,6,4),t.paint(16777215),u),d=new Ke;for(let p=0;p<u;p++){const x=p*2.4,g=.354*Math.sqrt(n());d.position.set(g*Math.cos(x),Nn-.066+.029*(1-(g/.354)**2)*n(),g*Math.sin(x)),d.rotation.set(n(),n()*Math.PI,n()),d.scale.set(o*.0015,a*.0014,a*.0015),d.updateMatrix(),f.setMatrixAt(p,d.matrix),f.setColorAt(p,new Jt(r).lerp(new Jt(s),n()))}if(i.add(f),e==="sack"){const p=pe("#b79563",g=>{for(let m=0;m<512;m+=5)Dt(g,"#56351877",m,0,1,512),Dt(g,"#f4d49399",0,m,512,2);for(let m of[57,68,415,426])Dt(g,"#67432d",m,0,5,512)}),x=t.frame(i,"grain-sack",0,Nn+.036,0,-.27);for(const g of[-1,1]){const m=t.part(x,new Qn(.55,.104,.42,4,.05),p,0,g*.045,0);m.rotation.y=g*.05}t.line(x,7492149,.006,[-.25,.068,.202],[0,.052,.216],[.24,.061,.201])}}function Mv(i,t,e){const n=pe("#fff9e8",(s,r)=>{for(let o=0;o<2300;o++)Ut(s,"#94866b20",512*r(),512*r(),r()*7,2,r()*3)});for(let s=0;s<42;s++){const r=s*2.4,o=.31*Math.sqrt(s/42),a=t.ball(i,16777215,o*Math.cos(r),Nn+.102-o*o*1.23+e()*.057,o*Math.sin(r),.087,.089,.082);a.material=n}}function Sv(i,t){const e=me(964),n=mv(),s=Pe(128);wn(s,64,64,63,"#221509cb");for(const{x:r,z:o,label:a,fill:c}of Xe.vats){const l=c==="cotton"?Math.PI/4:o<2*ys?0:Math.PI/2,h=t.frame(i,"vat-"+a,r,0,o,l),u=t.pot(h,0,0,0,0,El);u.material=n,u.userData.solid=!0,u.userData.radius=ys,u.rotation.y=2*Math.PI*e();const f=u.geometry.attributes.uv;for(let p=0;p<f.count;p++)f.setY(p,El[p%El.length][1]/Nn);const d=t.face(h,s,0,.004,0,1.12,1.12);if(d.rotation.x=-Math.PI/2,d.material.depthWrite=!1,gv(h,a,t,e),c==="lid"?xv(h,t):c==="cotton"?Mv(h,t,e):vv(h,t,c,e),(c==="corn"||c==="wheat")&&_v(h,t),c==="corn"||c==="sesame")for(let p=0;p<15;p++){const x=t.ball(h,14128166,(e()-.5)*.77,.006,.48+e()*.39,.008,.006,.011);x.rotation.y=e()*6}}}const yv={n:[[0,0],[-.5,.18],[-.3,-.22],[.33,-.08],[.16,.28]],e:[[0,0],[.32,.12],[.22,-.15],[-.29,-.19],[-.27,.18]],s:[[0,0],[-.49,.17],[-.92,-.06],[-.74,.27],[-.18,.23]]},qo=i=>Be.smoothstep(i,0,1);function bv({wall:i,u:t,v:e},n,s){const r=yv[i],o=3.85+.74*s,a=n/o,c=Math.floor(a)%r.length,l=a%1,h=S=>r[(c+S+r.length)%r.length],u=i==="s"?-1:1,f=(S,y)=>Math.atan2(y[1]-S[1],u*(y[0]-S[0])),d=f(h(-1),h(0)),p=f(h(0),h(1)),x=Math.atan2(Math.sin(p-d),Math.cos(p-d)),g=qo((l-.8)/.17),[m,v]=h(0).map((S,y)=>Be.lerp(S,h(1)[y],g)),M=Math.sin(Math.PI*g);return{u:t+m,v:e+v,heading:d+x*qo((l-.65)/.16),tilt:.32*Math.sin(Math.PI*qo((l-.25)/.31))+.42*Math.sign(x)*Math.sin(Math.PI*qo((l-.57)/.23)),flex:M*Math.sin(6*Math.PI*g),trail:M*Math.sin(6*Math.PI*g-1.2)}}function wv(i,t,e,n){const{wall:s}=e,r=t.frame(i,"gecko-"+s,0,0,0,s==="n"?0:s==="e"?-Math.PI/2:Math.PI),o=t.frame(r,"spine",0,0,0);t.ball(o,0,0,0,.009,.041,.014,.009).material=n;const a=t.frame(o,"head",.031,0,.009);t.ball(a,0,.015,0,0,.022,.016,.011).material=n,t.ball(a,11045732,.028,0,-.002,.012,.013,.008);const c=[];for(const u of[-1,1]){t.ball(a,13346137,.019,u*.013,.005,.005,.004,.005),t.ball(a,2628880,.019,u*.014,.008,.001,.0025,.0024);for(const f of[-1,1]){const d=t.frame(o,"leg",f*.023,u*.006,.008),p=new Re;p.tube([j(),j(-f*.01,u*.015,.002),j(f*.009,u*.026,-.004),j(f*.013,u*.029,-.005)],[.005,.004,.003,.0025],9335634);for(let x=-2;x<=2;x++){const g=j(f*(.013+.009*Math.cos(x*.61+.6)),u*(.029+.009*Math.sin(x*.61+.6)),-.006);p.tube([j(f*.013,u*.029,-.005),g],[85e-5,55e-5],9598028,4),p.oval(g,.0015,.0015,8e-4,11900777,4)}p.build(d,"toes"),c.push([d,u*f])}}const l=t.frame(o,"tail",-.029,0,.008),h=new Re;return h.tube([j(),j(-.021,.002,0),j(-.046,.014,-.002),j(-.067,.018,-.004),j(-.088,.013,-.005)],[.01,.008,.005,.003,6e-4],u=>pn(9533530,u%2?.8:1.1),10),h.build(l,"taper"),r.traverse(u=>{u.castShadow=!1}),(u,f)=>{const d=bv(e,u,f);s==="e"?r.position.set(Xe.size.w-.002,d.v,d.u):r.position.set(d.u,d.v,s==="s"?Xe.size.d-.002:.002),o.rotation.z=d.heading,a.rotation.z=d.tilt+.09*d.flex,l.rotation.z=.41*d.trail-.12*d.tilt;for(const[p,x]of c)p.rotation.z=x*.47*d.flex}}function Ev(i,t){const e=pe("#91785a",(s,r)=>{for(let o=0;o<800;o++)Ut(s,o%3?"#503c2f88":"#eed9a8aa",512*r(),512*r(),1+r()*9,2+r()*5)}),n=Xe.geckos.map(s=>wv(i,t,s,e));return(s,r,o)=>{const{x:a,z:c}=s.position,l=s.isPerspectiveCamera&&a>=Xe.origin.x&&a<=Xe.origin.x+Xe.size.w&&c>=Xe.origin.z&&c<=Xe.origin.z+Xe.size.d+.6;return n.forEach((h,u)=>h(o?0:r,u)),l&&!o}}function Tv(i,t){const{x0:e,length:n,width:s,height:r}=Xe.bed,o=t.frame(i,"east-bed",e+n/2,0,Xe.size.d-s/2-.033),a=(...u)=>t.box(o,"wood",...u,9986365);t.solid(o,0,r/2,0,n,r,s);for(const u of[-1,1]){const f=u<0?.92:.595,d=u*(n/2-.041);for(const p of[-1,1])a(d,f/2,p*(s/2-.05),.076,f,.076);a(d,(f+.38)/2,0,.05,f-.38,s-.125),a(d,f,0,.081,.043,s-.022),a(0,r-.067,u*(s/2-.035),n-.112,.126,.061);for(const p of[-.56,.56])t.drum(o,4731430,d+.028*u,.462,p,.011,.011,.009).rotation.z=Math.PI/2}a(0,r-.023,0,n-.1,.043,s-.08);const c=pe("#e1dbbd",u=>{for(let f=0;f<512;f+=4)Dt(u,"#51362536",f,0,1,512),Dt(u,"#fffbe688",0,f,512,1);for(let f=0;f<512;f+=85)for(const[d,p,x]of[[0,9,"#2e526690"],[12,2,"#274c6e"],[40,2,"#9f5543a6"],[68,2,"#2d5275"]])Dt(u,x,0,f+d,512,p),Dt(u,x,f+d,0,p,512)}),l=(u,f,d,p,x,g,m)=>t.part(o,new Qn(x,g,m,4,.042),u,f,d,p);l(t.paint(12626825),0,r+.039,0,n-.136,.08,s-.062),l(c,0,r+.081,0,n-.13,.059,s-.022);const h=pe("#d1d9bf",u=>{for(let f=36;f<512;f+=72)for(let d=42;d<512;d+=88)Bn(u,f,d,10,"#708e9c")});l(h,-.675,r+.185,-.088,.385,.157,.72).rotation.y=.06;for(let u=0;u<2;u++){const f=pe(u?"#872b36":"#35664e",p=>{for(let x=0;x<7;x++)for(let g=0;g<5;g++)Bn(p,39+x*73,48+g*104,15,"#f7d79baa");for(const x of[12,490])Dt(p,"#ecdfbca8",x,0,8,512)},.42),d=t.frame(o,"folded-quilt",.565,r+.194+u*.156,.053,.036-u*.065);t.part(d,new Qn(.66,.157,1.06,4,.055),f,0,0,0),t.box(d,15590605,-.327,.005,0,.012,.066,.976),t.box(d,15325890,0,.005,-.53,.573,.057,.008)}}function Av(i,t){const{w:e,h:n,d:s}=Xe.size,r=me(119);for(const[o,a,c,l]of[[0,n,0,.71],[e,n,0,.58],[e,n,s,.48],[0,n,s,.51],[0,1.65,0,.46]]){const h=Pe(512),u=[];for(let p=0;p<=14;p++){const x=p*Math.PI/14,g=228+r()*24,m=[256+Math.cos(x)*g,12+Math.sin(x)*g*1.96];u.push(m),oe(h,"#ddd8c7bc",1.65,[[242,62],m])}for(let p=1;p<13;p++){let x;for(const[g,m]of u){const v=(p+r()*.55)/13,M=[242+(g-242)*v,62+(m-62)*v];x&&r()>.12&&oe(h,"#e1deceb8",1.36,[x,[(x[0]+M[0])/2,(x[1]+M[1])/2+8*r()],M]),r()<.27&&Ut(h,"#aca18fab",...M,r()*6,r()*11),x=M}}const f=new Ce({map:si(h),transparent:!0,depthWrite:!1}),d=t.cloth(i,f,(p,x)=>{const g=(Math.max(0,p-.5)+.12*x+.02)*l,m=(Math.max(0,.5-p)+.12*x+.02)*l;return[o?o-g:g,a-.008-x*l*.74,c?c-m:m]},16,8);d.name="dust-web"}}function Rv(i,t){const e=i.getObjectByName("interior-anchor-east"),n=Fa(t);Sv(e,n),Tv(e,n),Av(e,n);const s=n.box(e,"lime",Xe.size.w/2,Xe.size.h-.003,Xe.size.d/2,Xe.size.w,.006,Xe.size.d);return s.userData.layer="roof",Ev(e,n)}function Cv(i,{frame:t,box:e,part:n,cloth:s,ring:r,drum:o,line:a}){const{size:{d:c,w:l},outer:{net:h},innerDoor:u}=$t,f=$t.partition.x+$t.partition.thickness/2,d=pe("#bd9b5d",(T,E)=>{for(let C=-1;C<66;C++)for(let L=0;L<32;L++){const I=8*C+8*(L%2);oe(T,E()<.5?"#ebd69a":"#d6bb78",6,[[L*16,I],[L*16+16,8*C+8*(1-L%2)]])}}),p=pe("#eee3cc",T=>{T.strokeStyle="#a44838",T.lineWidth=6,T.strokeRect(21,23,470,466),T.fillStyle="#b12a28",T.font="bold 160px serif",T.fillText("囍",176,310)}),x=["#813131","#437961","#c16a7a","#374d72","#bc372b"].map(T=>pe(T,E=>{for(let C=0;C<5;C++)for(let L=0;L<6;L++)Bn(E,44+85*L,50+C*102,12,"#ffe5b487")},.38));function g(T,E,C,L,I,P,U,V){const B=n(T,new Qn(P,U,V,3,.048),E,C,L,I);B.rotation.y=Math.sin(L*54)*.038}for(const T of[!1,!0]){const E=t(i,T?"inner-kang":"wood-kang",T?f:0,0,T?0:c,T?0:Math.PI/2),C=T?l-f:c,L=T?$t.kang.depth:$t.outer.kang.width,I=T?$t.kang.height:$t.outer.kang.height;if(e(E,T?"lime":"plank",C/2,I/2,L/2,C,I,L,T?13288106:8737607).userData.solid=!0,!T)for(let U=.1;U<C;U+=.22)e(E,"wood",U,.29,L,.207,.52,.014,8803138);e(E,0,C/2,I,L/2,C,.018,L).material=d,e(E,"wood",C/2,I-.03,L,C,.093,.05,6763808);for(let U=0;U<5;U++)g(E,x[U],T?C-.62:C*.56,I+.083+U*.15,.44,.99,.147,.78),e(E,15721681,T?C-.62:C*.56,I+.074+U*.15,.84,.93,.048,.02);const P=T?2:4;for(let U=0;U<P;U++)g(E,p,T?(T?C-.62:C*.56)+(U-.5)*.48:(U+.5)*C/P,I+(T?.84:.086),T?.45:L-.29,T?.46:.59,.15,.35)}const m=h.top,v=$t.outer.kang.width,M=new Ce({color:16775402,transparent:!0,opacity:.27,depthWrite:!1});for(const T of[.04,v])for(const E of[.05,c-.05])o(i,12554571,T,(m+.6)/2,E,.016,.02,m-.6);s(i,M,(T,E)=>[T*v,m-.055*Math.sin(T*Math.PI),E*c]),s(i,M,(T,E)=>[.03+.02*Math.sin(T*140),m-1.7*E,T*c]),e(i,16116181,v,m-.044,c/2,.026,.09,c);for(const T of[0,1]){const E=T?c-.045:.045,C=T?-1:1;e(i,16116181,v/2,m-.044,E,v,.09,.024),s(i,M,(I,P)=>[v*I,m-1.7*P,E+.02*Math.sin(54*I)]);const L=E+C*.42;s(i,M,(I,P)=>{const U=Math.sin(Math.min(1,P/.62)*Math.PI/2)**2*(1-.28*Math.max(0,P-.62)),V=T?c-h.open[1]:h.open[0];return[v+.046*Math.sin(I*74)*(1-.76*U),m-1.68*P,E+C*(I*V*(1-U)+(.36+I*.12)*U)]},94,32),r(i,_i,v,m-1.04,L,.086,.008).rotation.x=Math.PI/2,a(i,14534556,.009,[v,m,L],[v,m-1.04,L])}const S=u.z,y=u.height,b=$t.partition.x-$t.partition.thickness/2-.047;a(i,12751691,.013,[b,y+.04,S-.51],[b,y+.04,S+.51]);const _=t(i,"flower-curtain",b,y+.04,S),w=pe("#f5efd9",T=>{for(let E=0;E<7;E++)for(let C=0;C<7;C++){const L=30+E*73,I=26+C*72;oe(T,"#507248",4,[[L,I],[L+9,I+17],[L+18,I+9]]),Bn(T,L,I,7,"#bb2b36")}for(const E of[4,497,505])Dt(T,"#bd6456",0,E,512,3)});return s(_,w,(T,E)=>[.022*Math.sin(62*T),-E*$t.curtain.drop+.012*Math.cos(18*T)*E,(T-.5)*.86]),_}function Pv(i,{box:t,frame:e,ring:n,part:s,drum:r}){const{x:o,y:a,z:c}=$t.tv,l=e(i,"black-white-tv",o,a,c),h=new Ce({color:8546388,roughness:.46});s(l,new Qn(.453,.334,.225,3,.023),h,0,.184,.046),s(l,new Qn(.288,.242,.156,3,.035),h,-.032,.18,-.1);for(const M of[-.17,.17])t(l,Ae,M,.013,.045,.044,.026,.19);t(l,11510667,.172,.183,.161,.085,.296,.007);for(let M=0;M<2;M++)r(l,Ae,.18,.292-M*.064,.174,.023,.023,.021).rotation.x=Math.PI/2,n(l,11709860,.18,.292-M*.064,.186,.021,.002),t(l,14538933,.18,.301-M*.064,.187,.002,.014,.002);for(let M=0;M<15;M++)t(l,4012082,.172,.053+M*.007,.166,.07,.003,.004);for(let M=0;M<4;M++)r(l,Ae,.145,.183+M*.037,.167,.006,.006,.006).rotation.x=Math.PI/2;const u=r(l,9053716,.145,.313,.167,.006,.006,.005);u.rotation.x=Math.PI/2,u.material=u.material.clone(),s(l,new Qn(.344,.297,.052,4,.026),new Ce({color:2104602}),-.047,.184,.153);const f=Pe(320,256),d=si(f);d.generateMipmaps=!1,d.userData.dynamic=!0;const p=s(l,new Qn(.31,.254,.058,5,.029),new Ce({map:d,emissiveMap:d,roughness:.62}),-.047,.184,.162);p.name="tv-screen";const x=new gr(12247039,0,1.8);x.position.set(-.05,.19,.54),l.add(x);const g=Pe(320,256);Dt(g,"#414141");for(let M=0;M<320;M+=16)Dt(g,"#aaa",M,0,1,256);for(let M=0;M<256;M+=16)Dt(g,"#aaa",0,M,320,1);Ut(g,"#eaeaea",160,128,111),Ut(g,"#202020",160,128,108);for(let M=0;M<8;M++)Dt(g,"hsl(0,0%,"+(M*12+10)+"%)",64+24*M,88,24,35);for(let M=0;M<54;M++)Dt(g,"#eee",54+M*4,135,1+M/34,26);oe(g,"#eee",2,[[160,15],[160,240]]),Dt(g,"#eee",0,127,320,2),Dt(g,"#ddd",91,177,138,12);const m=f.createImageData(320,256);function v(M){if(M<0)Dt(f,"#425458"),Ut(f,"#b2d3d327",103,45,76,16,-.21);else{const S=M<1.15,y=m.data;for(let b=0;b<y.length;b+=4)y[b]=y[b+1]=y[b+2]=Math.random()*255,y[b+3]=S?255:42;f.putImageData(m,0,0),S||(f.globalCompositeOperation="destination-over",f.drawImage(g.canvas,0,0),f.globalCompositeOperation="source-over");for(let b=0;b<256;b+=3)Dt(f,"#0003",0,b,320,1);if(Dt(f,"#0004",0,M*65%300-40,320,40),M<.38){const b=Math.max(2,256*(M/.38)**2);Dt(f,"#090d0c",0,0,320,128-b/2),Dt(f,"#090d0c",0,128+b/2,320,128-b/2),Dt(f,"#fff",0,128-b/2,320,b)}}u.material.emissive.setHex(M<0?0:16716288),p.material.emissive.setHex(M<0?0:15135743).multiplyScalar(1.25+.06*Math.sin(M*64)),x.intensity=M<0?0:.155+.018*Math.sin(M*42),d.needsUpdate=!0}return{screen:p,draw:v}}function Dv(i,t){const{frame:e,box:n,line:s,drum:r,ring:o,ball:a,solid:c,pot:l}=t,{x:h,altar:u,cabinet:f,chairs:d}=$t.outer.desk,p=e(i,"altar-desk",h,0,0),x=(...m)=>n(p,"wood",...m,10185037);c(p,0,.38,.45,f.w,.76,.88),x(0,u.h-.033,.22,u.w,.066,u.d),x(0,.864,.39,1.51,.15,.056),x(0,.21,.09,1.5,.065,.064),x(0,f.h-.028,f.z0+f.d/2,f.w,.056,f.d),x(0,.42,.56,1.17,.67,.54),x(0,.115,.832,1.18,.082,.055);for(const m of[-1,1]){const v=m*.76;for(const S of[.065,.37])x(v,.46,S,.071,.92,.071);s(p,5515283,.035,[v-m*.1,.951,.224],[v,.976,.224],[v+m*.036,1.033,.224]),x(v,1.007,.22,.067,.054,.405);for(let S=0;S<3;S++)a(p,5450006,v-m*(.04+S*.035),.8+S*.021,.404,.044,.052,.024);x(m*.283,.44,.851,.55,.588,.043);for(const S of[.19,.69])x(m*.283,S,.879,.53,.035,.02);for(const S of[.046,.52])x(m*S,.44,.88,.032,.51,.018);s(p,_i,.009,[m*.073,.51,.878],[m*.073,.49,.915],[m*.073,.38,.915],[m*.073,.36,.878]),x(m*.55,.089,.792,.086,.178,.085);const M=d.dx*m;c(p,M,.23,.69,d.w,.46,d.d),x(M,d.seat,.69,d.w,.05,d.d);for(const S of[-1,1])x(M+S*.185,.225,.869,.05,.45,.05),x(M+S*.185,d.back/2,.507,.05,d.back,.05),x(M+S*.185,.19,.69,.035,.041,.38);x(M,.878,.507,.44,.075,.058),x(M,.17,.867,.38,.045,.032);for(let S=0;S<4;S++)x(M+(S-1.5)*.085,.666,.507,.032,.37,.03)}n(p,11492648,-.46,1.091,.207,.413,.22,.15),n(p,7418388,-.46,.996,.21,.45,.032,.189);for(const m of[-1,1]){n(p,10176804,-.46+m*.165,1.104,.29,.047,.205,.03);for(let v=0;v<8;v++)for(const M of[-1,1])n(p,15056774,-.46+m*.165+M*.009,1.03+v*.021,.307,.02,.005,.003).rotation.z=-M*.56}const g=Ku(p,-.46,1.126,.307,.122,t);for(const m of[0,1]){const v=.51+m*.147;l(p,2311495,v,.98,.14,[[.06,0],[.069,.025],[.062,.31],[.032,.376],[.032,.398],[0,.4]]).material=pe(m?"#287860":"#c22c28",M=>{for(let S=0;S<8;S++)Bn(M,32+S*64,238,15,"#ffeac4");for(const S of[60,374,460])Dt(M,"#d9b966",0,S,512,6)},.28),r(p,13348996,v,1.387,.14,.032,.036,.033),s(p,Ae,.007,[v,1.31,.193],[v,1.27,.241],[v,1.09,.207])}n(p,10299169,.48,.996,.316,.51,.027,.184),a(p,Ss,.375,1.068,.31,.068,.062,.061),r(p,Ss,.375,1.13,.31,.016,.042,.014),o(p,Ss,.438,1.077,.31,.037,.009),s(p,Ss,.013,[.35,1.056,.31],[.29,1.085,.31],[.273,1.114,.31]);for(let m=0;m<4;m++)l(p,Ss,.52+m%2*.079,1.01,.277+Math.floor(m/2)*.08,[[0,0],[.023,0],[.034,.06],[.029,.06],[.018,.012],[0,.012]]);return r(p,4282691,.09,1.06,.172,.053,.053,.16),r(p,_i,.09,1.14,.172,.055,.055,.016),{tick:g,...Pv(i,t)}}function Lv(i,t){const{table:e,sewing:n,washstand:s}=$t.outer,{frame:r,solid:o,drum:a,ring:c,box:l,line:h,pot:u,ball:f}=t,d=r(i,"folding-table",e.x,0,e.z);o(d,0,.37,0,.67,.74,.67),a(d,0,0,e.h-.025,0,e.r,e.r,.05,56).material=pe("#59341e",(m,v)=>{for(let M=0;M<600;M++)Ut(m,"#d68d502f",512*v(),512*v(),v()*19,v()*5);for(let M=0;M<100;M++){const S=512*v(),y=512*v();oe(m,"#ffc17864",.8,[[S,y],[S+56*v(),y+v()*25]])}for(const M of[150,298,321])m.strokeStyle="#f6e6ce99",m.lineWidth=3,m.beginPath(),m.arc(M,116+M%132,44,0,6),m.stroke()}),c(d,9788980,0,e.h-.021,0,.397,.012).rotation.x=Math.PI/2;for(const m of[-1,1])for(const v of[-1,1])h(d,7816496,.017,[m*.26,.02,v*.19],[m*.01,.35,v*(.19+m*.016)],[-m*.23,.69,v*.19]);const p=r(i,"sewing-machine",$t.partition.x-.12-n.depth/2,0,n.z,-Math.PI/2);o(p,0,.379,0,n.len,.76,n.depth),l(p,"wood",0,.746,0,n.len,.056,n.depth);for(const m of[-1,1]){for(const v of[-1,1])h(p,Ae,.022,[m*.34,.02,v*.205],[m*.34,.42,0],[m*.34,.72,v*.17]);c(p,Ae,m*.34,.405,0,.097,.012).rotation.y=Math.PI/2}l(p,Ae,0,.215,0,.71,.026,.034),l(p,Ae,0,.11,.05,.36,.018,.19).rotation.x=.28;for(let m=-7;m<=7;m++)l(p,6512209,.022*m,.126,.05,.005,.013,.17).rotation.x=.28;for(const[m,v]of[[.365,.182],[.974,.081]]){c(p,Ae,.289,m,0,v,.016).rotation.y=Math.PI/2;for(let M=0;M<5;M++)l(p,Ae,.289,m,0,.017,.011,v*2).rotation.x=M*.628}for(const m of[-1,1])h(p,8143914,.005,[.289,.365,m*.181],[.289,.974,m*.081]);l(p,"wood",-.321,.674,0,.216,.092,.39,12351809),f(p,_i,-.32,.673,.202,.013),l(p,Ae,0,.784,0,.52,.022,.205),h(p,1513239,.049,[.158,.808,0],[.157,.959,0],[.088,1,0],[-.168,.989,0]),h(p,_i,.004,[.158,.808,.05],[.157,.959,.05],[.088,1,.05],[-.168,.989,.05]),a(p,Ae,-.177,.957,0,.056,.035,.153),a(p,12303283,-.177,.843,0,.004,.004,.096),a(p,12067098,.086,1.086,0,.022,.022,.078);for(let m=-3;m<=3;m++)f(p,_i,.044*m,.799,.079,.008,.003,.008);const x=r(i,"enamel-basin",s.x,0,s.z);o(x,0,.404,0,.425,.81,.425);const g=3039301;for(const m of[.17,.725])c(x,g,0,m,0,.213,.014).rotation.x=Math.PI/2;for(const m of[-1,1])h(x,g,.012,[m*.163,.01,.158],[m*.15,1.41,.15]);h(x,g,.012,[0,.01,-.22],[0,.727,-.21]),h(x,g,.014,[-.15,1.41,.15],[.15,1.41,.15]),l(x,12241087,0,1.22,.126,.229,.401,.035);for(const m of[1.055,1.073])l(x,3302019,0,m,.105,.228,.007,.006);u(x,0,0,.687,0,[[0,0],[.15,0],[.237,.137],[.229,.137],[.15,.01],[0,.01]]).material=pe("#fff7e5",m=>{m.font="bold 68px serif",m.fillStyle="#ac1919";for(let v=0;v<6;v++)m.fillText("囍",85*v,118,54),Bn(m,85*v+66,89,8,"#b51818")}),c(x,12261143,0,.826,0,.233,.011).rotation.x=Math.PI/2,a(x,0,0,.7,0,.15,.15,.002,48).material=pe("#fff7e5",m=>{for(let v=0;v<2;v++)Ut(m,"#c62b18",205,166,74,43,-.42),Ut(m,"#e74b1f",305,153,54,18,.37),Ut(m,"#e74b1f",295,115,47,19,-.66),Ut(m,"#161514",166,174,8),m.translate(512,512),m.rotate(Math.PI)}),a(x,0,0,.759,0,.185,.185,.003,36).material=za}function Iv(i,t){const{frame:e,solid:n,box:s,drum:r,ring:o,pot:a}=t;function c(u=!1){return pe("#83ac93",(f,d)=>{for(let p=0;p<45;p++){const x=p%2?512*d():d()*510,g=p%2?p%3?5:506:d()*512;Ut(f,"#eee1b9",x,g,2+d()*5,d()*4),Ut(f,"#83482d",x,g,d()*3,d()*2)}if(u){for(let p=0;p<4;p++){let x=250,g=345;for(let m=0;m<7;m++){const v=x+75*(d()-.15),M=g-d()*80;oe(f,"#3e2d1b",9-m,[[x,g],[v,M]]),m>1&&Bn(f,v,M,6,m%2?"#c53738":"#fff8da"),x=v,g=M}}Ut(f,"#26272c",228,287,47,22,-.55),Ut(f,"#f5f3da",238,290,31,13,-.55),Ut(f,"#161b20",259,254,16),oe(f,"#191929",13,[[209,290],[99,372]]),oe(f,"#16191a",5,[[266,251],[294,258]]),Ut(f,"#fff",263,252,3)}},.32)}const l=c();let h;for(const[u,{z0:f,w:d,h:p,d:x}]of Object.entries($t.cabinets)){const g=e(i,u,$t.size.w,0,f+d/2,-Math.PI/2),m=(...v)=>{const M=s(g,0,...v);return M.material=l,M};n(g,0,p/2,x/2,d,p,x);for(const v of[-1,1])m(v*(d/2-.022),p/2,x/2,.044,p,x),m(v*(d/2-.06),.065,x-.05,.071,.13,.073);if(m(0,p/2,.03,d,p-.12,.055),m(0,p-.026,x/2,d+.018,.052,x+.02),m(0,.1,x/2,d,.052,x),u==="wardrobe"){m(0,.68,x/2,d-.082,1.09,x),m(0,1.52,x/2,d-.082,.554,x).material=c(!0);for(const v of[.25,1.1,1.4,1.68])s(g,_i,-.39,v,x,.032,.072,.018);for(const v of[.93,1.36])r(g,_i,.31,v,x,.018,.018,.034).rotation.x=Math.PI/2}else{for(const v of[-1,1])m(v*.25,.284,x/2,.49,.31,x),r(g,_i,v*.05,.36,x,.012,.012,.024).rotation.x=Math.PI/2,s(g,0,v*.246,.68,x,.495,.438,.006).material=new Ce({color:9621189,opacity:.22,transparent:!0,depthWrite:!1,roughness:.12});for(const v of[.46,.689]){m(0,v-.012,x/2,d,.024,x);for(let M=0;M<5;M++){const S=(M-2)*.194,y=M===4?.046:.085;for(let b=0;b<(M%2?4:1);b++){const _=v+b*.023,w=M%2?.031:.086;a(g,Ss,S,_,.317,[[0,0],[.032,0],[y,w],[y-.006,w],[.03,.009],[0,.009]]),o(g,M%2?3233670:11157560,S,_+w,.317,y,.003).rotation.x=Math.PI/2}}}h=Ku(g,.23,p+.09,.323,.083,t)}}return h}function Nv(i,{frame:t,box:e,ball:n,drum:s,solid:r,line:o,pot:a,ring:c,face:l,paint:h}){const u=me(748),f=16773072,{height:d,rimRadius:p,baseRadius:x,bellyRadius:g}=$t.vat,m=t(i,"indoor-vat",6.24,0,4.125);r(m,0,d/2,0,.56,d,.56),a(m,"pottery",0,0,0,[[0,0],[x,0],[g,.44],[g-.011,.56],[p,d-.05],[p+.01,d],[p-.02,d],[p-.032,d-.064],[x,.08]]),s(m,0,0,.61,0,.261,.261,.002).material=za;for(let I=0;I<4;I++)e(m,"wood",0,.72,.041+I*.07,Math.sqrt(.089-(.041+I*.07)**2)*2,.027,.067);const{length:v,depth:M}=$t.candles;for(const I of[7.01,7.83]){const P=t(i,"candle-mould",I,0,4.31);r(P,0,.41,0,v,.82,M);for(const B of[-.346,.346])for(const et of[-.12,.12])e(P,Ae,B,.204,et,.041,.408,.036);for(const B of[.12,.345])e(P,Ae,0,B,0,.773,.027,M);e(P,7559472,0,.578,.027,v-.012,.44,M-.06);const U=e(P,0,0,.578,-.142,v,.44,.015);U.rotation.x=-.113,U.material=pe("#916d30",(B,et)=>{for(let k=0;k<200;k++){const W=et()*512,G=et()**3*468;Dt(B,"#53401d88",W-1,0,6,G+6),Dt(B,"#fbeac388",W,0,4,G),Ut(B,"#fff2cdad",W+2,G,3,7)}},.35),e(P,I<7.5?12953434:5723209,0,.808,0,v,.032,M);const V=new _u(new Mi(.009,.012,1,10),h(f),72);P.add(V),V.name="wax-heads";for(let B=0;B<72;B++){const et=.025+u()*.073;V.setMatrixAt(B,new fe().makeScale(1,et,1).setPosition((B%24-11.5)*.031,.822+et/2,(Math.floor(B/24)-1)*.078))}}o(i,Ae,.013,[6.7,.73,4.25],[6.63,1.61,4.48],[6.58,1.77,4.49],[6.425,1.52,4.413],[6.5,1.056,4.45]),s(i,Ae,6.59,1.756,4.47,.016,.016,.09).rotation.x=Math.PI/2;const S=t(i,"wax-stove",8.406,0,4.248);r(S,0,.27,0,.36,.54,.36),s(S,6240560,0,.25,0,.188,.178,.48);for(const I of[.058,.476])c(S,Ae,0,I,0,.18,.017).rotation.x=Math.PI/2;e(S,Ae,0,.132,-.178,.11,.103,.027),a(S,11314844,0,.491,0,[[0,0],[.145,0],[.193,.186],[.185,.186],[.131,.013],[0,.013]]),s(S,f,0,.618,0,.175,.175,.01);for(const I of[-1,1])c(S,Ae,I*.18,.639,0,.04,.009);s(S,9536885,-.233,.093,-.356,.073,.097,.18),o(S,9536885,.018,[-.28,.066,-.356],[-.34,.125,-.356],[-.39,.24,-.356]),c(S,Ae,-.145,.109,-.356,.063,.009);for(let I=0;I<18;I++)n(i,14996664,6.8+u()*1.45,.006,3.76+u()*.38,u()*.094,.007,u()*.06);const y=Pe(512),{w:b,h:_,d:w}=$t.size,T=$t.partition.x+$t.partition.thickness/2;for(let I=0;I<95;I++)wn(y,u()*512,u()**2*421,88+100*u(),"#241e1624");hs(y,.31);const E=zt.rooms[0].windows.find(I=>I.inner);y.clearRect((E.x-$t.origin.x-E.width/2-T)/(b-T)*512,(1-(E.sill+E.height)/_)*512,E.width/(b-T)*512,E.height/_*512),l(i,y,(T+b)/2,_/2,w-.006,b-T,_);const C=Pe(512);Dt(C,"#e5dcc6");for(let I=0;I<52;I++)wn(C,370+u()*160,u()*54,84,"#1e1b1936");const L=l(i,C,b/2,_-.003,w/2,b,w);L.rotation.x=Math.PI/2,L.userData.layer="roof"}const Uv="/ershihuiyi/assets/cal-1-red-sweater-CC_IWcHr.jpg",Ov="/ershihuiyi/assets/cal-2-swimsuit-jjm0ZL72.jpg",zv="/ershihuiyi/assets/cal-3-plaid-shirt-DZ-SNoDV.jpg";function Fv(i,t,e){const n=new yp;$t.posters.forEach(({z:s,y:r,w:o,h:a},c)=>{const l=t.frame(i,"calendar",$t.partition.x+$t.partition.thickness/2+.014,r,s,Math.PI/2),h=n.load([Uv,Ov,zv][c],e);h.colorSpace=dn;const u=new Ce({map:h,color:16773068});t.cloth(l,u,(f,d)=>[(f-.5)*o,(.5-d)*a,.003+.028*d**8+.004*Math.sin(f*16)*d]),t.box(l,8748390,0,a/2,.007,o+.018,.019,.014),t.line(l,Ae,.002,[-.17,a/2,0],[0,a/2+.096,0],[.17,a/2,0]),t.ball(l,Ae,0,a/2+.096,0,.008)})}function Bv(i,t){const{pullSwitch:e,bulb:n,size:{h:s}}=$t,r=$t.partition.x+$t.partition.thickness/2+.044;t.drum(i,15591118,r,e.y,e.z,.049,.049,.059).rotation.z=Math.PI/2;const o=t.frame(i,"pull-string",r+.018,e.y,e.z);t.line(o,16774620,.004,[0,0,0],[0,e.cordEnd-e.y,0]);const a=t.ball(o,11297330,0,e.cordEnd-e.y,0,.018,.038,.018);a.name="lamp-knob";for(const[f,d]of[[[r-.03,e.y,e.z],[r-.03,s-.016,e.z]],[[r-.03,s-.016,e.z],[n.x,s-.016,e.z]],[[n.x,s-.016,e.z],[n.x,s-.016,n.z]],[[n.x,s,n.z],[n.x,s-n.drop+.087,n.z]]])t.line(i,Ae,.005,f,d);t.drum(i,Ae,n.x,s-n.drop+.096,n.z,.028,.024,.078);const c=t.pot(i,0,n.x,s-n.drop,n.z,[[0,-.055],[.03,-.041],[.045,-.019],[.043,.014],[.022,.047],[.018,.064]]);c.material=new Ce({color:16773068}),c.castShadow=!1;const l=new gr(16757339,0,4.35);l.name="inner-light",l.position.set(n.x,s-n.drop-.095,n.z),l.shadow.mapSize.set(512,512),l.shadow.camera.near=.05,l.shadow.normalBias=.018,l.shadow.bias=-9e-4;const h=new gr(16756554,0,2.4);h.position.set(n.x,1.35,$t.size.d+.42),i.add(l,h);let u;return i.parent.traverse(f=>{f.parent?.userData.inner&&f.material?.transparent&&(u=f)}),u&&(u.userData.litPane="manual"),{pull:o,knob:a,light:l,set(f){l.intensity=f?10:0,c.material.emissive.setHex(f?16756033:0).multiplyScalar(6),h.intensity=f?1.36:0,u?.material.emissive.setHex(f?16750381:0).multiplyScalar(2.6)}}}let hi,sr;function kv(i){if(!window.AudioContext)return;hi??=new AudioContext;const t=hi.createOscillator(),e=hi.createGain(),n=hi.currentTime;if(t.type="triangle",t.frequency.setValueAtTime(1560,n),t.frequency.exponentialRampToValueAtTime(112,n+.056),e.gain.setValueAtTime(.16,n),e.gain.exponentialRampToValueAtTime(.001,n+.063),t.connect(e).connect(hi.destination),t.start(n),t.stop(n+.07),sr?.stop(),sr=null,i){const s=hi.createBuffer(1,hi.sampleRate,hi.sampleRate),r=s.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=(Math.random()-.5)*.088*Math.min(1,(1-o/r.length)*6);sr=hi.createBufferSource(),sr.buffer=s,sr.connect(hi.destination),sr.start(n+.2)}}function Hv(i,t,e,n){const s=i.getObjectByName("interior-anchor-west"),r=Fa(t),o=Cv(s,r),a=Dv(s,r);Lv(s,r),Nv(s,r);const c=Iv(s,r);Fv(s,r,n);const l=Bv(s,r),h=new URLSearchParams(location.search);let u=h.get("lamp")==="on",f=h.get("tv")==="on",d=-2,p=-10,x=0;a.draw(f?2:-1),l.set(u);function g(){const y=new Date;a.tick(y),c(y)}g();let m=!1;setInterval(()=>{m&&!document.hidden&&!e.domElement.parentElement.hidden&&(g(),n())},1e3);function v(y,b){const{x:_,z:w}=s.worldToLocal(y.clone());if(!(w<0||w>$t.size.d||_<0||_>$t.size.w))if(_<$t.partition.x)b("tv",f?"关电视":"开电视",a.screen.getWorldPosition(new N),2.45);else{const T=l.knob.getWorldPosition(new N);b("lamp",u?"拉绳关灯":"拉绳开灯",T,2.35),b("lamp",u?"拉绳关灯":"拉绳开灯",T.clone().setY(T.y+.43),2.35)}}function M(y){kv(y==="tv"&&!f);const b=performance.now()/1e3;y==="lamp"?(p=b,u=!u,l.set(u),e.shadowMap.needsUpdate=!0):(f=!f,d=b,a.draw(f?0:-1)),n()}function S(y,b,_){const w=performance.now()/1e3,T=Math.min(.35,w-x);x=w;const E=s.worldToLocal(y.position.clone()),C=y.isPerspectiveCamera&&E.z>=0&&E.z<=$t.size.d&&E.x>=0&&E.x<=$t.size.w;C&&!m&&g(),m=C;const L=Math.hypot(E.x-$t.partition.x,E.z-$t.innerDoor.z),I=b?1.39*Be.smoothstep(1.12-L,0,.77):0;o.rotation.z=Be.damp(o.rotation.z,I,18,T),l.pull.scale.y=1+.12*Math.sin(Math.PI*Math.min(1,(w-p)/.3)),l.light.castShadow!==(u&&_)&&(l.light.castShadow=u&&_,e.shadowMap.needsUpdate=!0);const P=f&&C&&E.x<$t.partition.x+.2;return P&&a.draw(w-d),P||w-p<.34||Math.abs(I-o.rotation.z)>.004}return{targets:v,toggle:M,update:S}}const Gv="/ershihuiyi/assets/bgm-BpmMbpJu.mp3";function zh(i,t){const e=i.get("quality");return e==="high"||e==="low"?e:t.hardwareConcurrency>=6&&(t.deviceMemory??8)>=6&&!(t.maxTouchPoints&&t.hardwareConcurrency<10)?"high":"low"}function Vv(){let i,t,e,n;function s(){i=void 0,t=e=0,n=3}return s(),{reset:s,sample(r){if(n>0){n--;return}if(i===void 0){i=r;return}t++;const o=r-i;if(!(o<1e3))return e=t*1e3<28*o?e+1:0,i=r,t=0,e===2?"lower":e?"watch":"ok"}}}function Wv(i){const t=i.index,e=new t.array.constructor(t.count);let n=0,s=t.count-Math.ceil(t.count/36)*12;for(let r=0;r<t.count;r+=12){const o=r%36===0;e.set(t.array.subarray(r,r+12),o?s:n),o?s+=12:n+=12}return t.array.set(e),t.needsUpdate=!0,n}function Xv(i){const t=new Map,e=new Map;return i.traverse(n=>{n.name.startsWith("leaves-")&&!t.has(n.geometry)&&t.set(n.geometry,Wv(n.geometry));for(const s of[n.material].flat())for(const r of[s?.map,s?.bumpMap,s?.normalMap,s?.roughnessMap])r?.isCanvasTexture&&!r.userData.dynamic&&r.image.width>=256&&e.set(r,r.image)}),n=>{for(const[r,o]of t)r.setDrawRange(0,n?r.index.count:o);const s=new Map;for(const[r,o]of e){if(!n&&!s.has(o)){const a=document.createElement("canvas");a.width=o.width/2,a.height=o.height/2,a.getContext("2d").drawImage(o,0,0,a.width,a.height),s.set(o,a)}r.dispose(),r.image=n?o:s.get(o),r.needsUpdate=!0}}}function qv(i,t,e,n,s){const r=new URLSearchParams(location.search),o=document.querySelector("#quality"),a=Xv(i),c=Vv();let l,h,u,f=0;function d(p,x=!1){const g=p==="high",m=Math.min(devicePixelRatio,g?2:1)*(x?.75:1);if(l!==p){a(g);const v=g?2048:1024;e.shadow.map?.dispose(),e.shadow.map=null,e.shadow.mapSize.set(v,v),t.shadowMap.needsUpdate=!0}t.setPixelRatio(m),n.setAO(g),l=p,h=x,o.options[0].textContent=g?"自动 · 高清":"自动 · 流畅",o.value=u?"auto":p,c.reset(),f=0,s()}return u=r.get("autoperf")!=="off",d(zh(r,navigator)),o.onchange=()=>{u=o.value==="auto",d(u?zh(new URLSearchParams,navigator):o.value)},{get profile(){return l},reset:c.reset,probe(p,x){if(!u||h)return!1;if(!x&&p<f)return c.reset(),!1;const g=c.sample(p);return g==="lower"?(d("low",l==="low"),!1):g==="ok"&&!x?(f=p+2e4,c.reset(),!1):!0}}}function Yv(i){const t=document.querySelector("#music"),e=document.querySelector("#enter"),n=new Audio;n.loop=!0;const s="ershihuiyi.music";let r=!0,o=0;try{r=localStorage.getItem(s)!=="off"}catch{}new URLSearchParams(location.search).get("music")==="off"&&(r=!1);async function a(){const l=++o;if(e.hidden=!0,t.setAttribute("aria-pressed",String(r)),t.title=r?"关闭音乐":"开启音乐",!r||document.hidden){n.pause();return}n.src||(n.src=i);try{await n.play()}catch(h){if(l!==o)return;e.textContent=h.name==="NotAllowedError"?"进入院子 ♪":"重试音乐 ♪",e.hidden=!1}}function c(l){r=l;try{localStorage.setItem(s,l?"on":"off")}catch{}a()}return t.onclick=()=>c(!r),e.onclick=()=>c(!0),document.addEventListener("visibilitychange",a),t.disabled=!1,a(),n}const rr=(i=0,t=0,e=0)=>new N(i,t,e),Yo=i=>Be.clamp(i,0,1),Fh=()=>performance.now()/1e3;function $v(i,t,e,n,s,r,o,a){const c=K=>i.getObjectByName(K),l=c("pump-handle"),h=c("piston"),u=c("bucket-water"),f=u.parent.children.filter(K=>K.name==="ripple"),d=c("swing-pivot"),p=c("swing-seat"),x=c("dates"),g=c("jujube-fruits").geometry,m=ii.find(K=>K.kind==="jujube"),v=c("pomegranate").getObjectByName("canopy").children.filter(K=>K.name==="pomegranate-fruit"||K.name==="split-pomegranate"),M=c("spout"),S=M.localToWorld(M.geometry.parameters.path.getPoint(1)),y=new ke(new Mi(.013,.009,1,9),new Ce({color:10276564,transparent:!0,opacity:.75,roughness:.09,depthWrite:!1}));y.visible=!1,u.parent.add(y);const b=new ke(new Mi(.012,.023,1,9),new Ce({color:12882769}));b.visible=!1,x.add(b);const _=document.querySelector("#actions"),w=document.querySelector("#pocket"),T=document.querySelector("#feedback");let E=-1/0,C=-1/0,L=-1/0,I=.5,P=.5,U=0,V=0,B,et=[],k="",W=null;const G=K=>{T.textContent=K,clearTimeout(B),B=setTimeout(()=>T.textContent="",2350)};function ft(){w.textContent="兜里　石榴 "+U+"　枣 "+V}ft();function pt(){const K=t.position,_t=[];function Ot(X,lt,Tt,Z,rt){const nt=Tt.distanceTo(K);nt<=Z&&_t.push({id:X,title:lt,p:Tt,d:nt,item:rt})}r.targets(K,Ot),o.targets(K,Ot),a.targets(K,Ot);for(const X of[.1,.48,.88])Ot("pump","压水",l.localToWorld(rr(X)),2.05);for(const X of v)X.visible&&Ot("fruit","摘石榴",X.getWorldPosition(rr()),Li.reach,X);for(const X of[0,.47,.92])Ot("swing","推秋千",p.localToWorld(rr(0,X)),2.08);return Math.hypot(K.x-m.x,K.z-m.z)<3.05&&K.x<5.1&&V<x.userData.centers.length&&_t.push({id:"date",title:"打枣",p:rr(m.x,1.5,m.z),d:2.5}),_t.sort((X,lt)=>X.d-lt.d)}function H(K){if(!K)return;const _t=Fh();if(K.id==="pet"){a.pet(_t),s();return}if(K.id==="bellows")return o.pull(_t);if(K.id==="tv"||K.id==="lamp"){r.toggle(K.id);return}if(K.id==="pump"){if(_t-E<3)return;E=_t,P=I,G("压水中 · 连压四下")}else if(K.id==="swing")C=_t,G("推了一把秋千");else if(K.id==="fruit")K.item.visible=!1,U++,n.shadowMap.needsUpdate=!0,G("摘下一个石榴");else{if(W)return;const{centers:Ot,offsets:X}=x.userData,lt=t.position.clone().add(t.getWorldDirection(rr()).multiplyScalar(.48));lt.y-=.36;let Tt=-1,Z=1/0;if(Ot.forEach((nt,ut)=>{if(!nt||K.index!==void 0&&K.index!==ut)return;const Ft=x.localToWorld(nt.clone()).distanceTo(lt);Ft<Z&&(Tt=ut,Z=Ft)}),Tt<0)return;const rt=x.localToWorld(Ot[Tt].clone());W={source:lt,end:rt,index:Tt,ball:new ke(new ki(.027,10,8),new Ce({color:11352089}))},x.add(W.ball),W.ball.visible=!1,L=_t,G("举起竹竿打枣")}ft(),s()}function ct(K,_t=!1,Ot=t){const X=[];if(Ot.isOrthographicCamera?o.targets(null,(nt,ut,ht)=>X.push({id:nt,title:ut,p:ht})):X.push(...pt().filter(nt=>!_t||["tv","lamp","bellows","pet"].includes(nt.id))),!K)return H(X[0]);const lt=X.find(nt=>nt.id==="date");lt&&x.userData.centers.forEach((nt,ut)=>{nt&&X.push({...lt,index:ut,p:x.localToWorld(nt.clone())})});const Tt=e.getBoundingClientRect();let Z,rt=Li.tolerance;for(const nt of X){const ut=nt.p.clone().project(Ot);if(ut.z<-1||ut.z>1)continue;const ht=Math.hypot(Tt.left+(ut.x+1)*Tt.width/2-K.clientX,Tt.top+(1-ut.y)*Tt.height/2-K.clientY);ht<=rt&&(Z=nt,rt=ht)}return H(Z),!!Z}function xt(){const K=pt();et=K.filter((Ot,X)=>K.findIndex(lt=>lt.id===Ot.id)===X);const _t=et.map(Ot=>Ot.title).join(",");_t!==k&&(k=_t,_.replaceChildren(),et.forEach(({id:Ot,title:X},lt)=>{const Tt=document.createElement("button");Tt.textContent=X,lt===0&&Tt.setAttribute("aria-keyshortcuts","E"),Tt.dataset.action=Ot,Tt.onclick=()=>H(pt().find(Z=>Z.id===Ot)),_.append(Tt)}))}function at(K,_t){const Ot=Fh(),X=Ot-E,lt=Ot-L,Tt=(_t?0:.054)+.54*Math.exp(-(Ot-C)/4.3);if(d.rotation.x=Math.sin(2.74*Ot)*Tt,E!==-1/0){const Z=Math.sin(Math.PI*4*Yo(X/2.8))**2;l.rotation.z=X>=2.8?.47:.47-.89*Z,h.position.y=.763-.092*Z,I=P+(.92-P)*Yo((X-.7)/2.25);const rt=ni.pump.bucketHeight*I;u.position.y=rt,u.scale.setScalar(1),u.scale.x=u.scale.z=(.106+.04*I)/.126;const nt=S.y-ei.platform.height-rt;y.visible=X>=.7&&X<2.95,y.position.set(0,rt+nt/2,0),y.scale.y=nt,f.forEach((ut,ht)=>{ut.position.y=rt+.001,ut.scale.setScalar(y.visible?(.14+.78*((X*1.7+ht/3)%1))/[.22,.42,.71][ht]:1)}),X>=2.95&&(h.position.y=.763,E=-1/0,l.rotation.z=.47,G("水桶快满了"))}if(W){const{source:Z,end:rt,index:nt,ball:ut}=W,ht=.48,Ft=rt.clone();Ft.y-=.66*(1-Yo(lt/ht))+.55*Yo((lt-ht)*2);const vt=x.worldToLocal(Z.clone()),Vt=x.worldToLocal(Ft);if(b.visible=lt<.93,b.position.copy(vt).lerp(Vt,.5),b.scale.y=vt.distanceTo(Vt),b.quaternion.setFromUnitVectors(rr(0,1,0),Vt.sub(vt).normalize()),lt>=ht){if(!ut.visible){const{offsets:Zt,centers:z}=x.userData;g.index.array.fill(0,Zt[nt],Zt[nt+1]??g.index.count),g.index.needsUpdate=!0,z[nt]=null,ut.visible=!0,n.shadowMap.needsUpdate=!0}const jt=rt.clone();jt.y=Math.max(.035,jt.y-4.905*(lt-ht)**2),ut.position.copy(x.worldToLocal(jt)),lt>ht+Math.sqrt(rt.y/4.905)+.17&&(x.remove(ut),ut.material.dispose(),ut.geometry.dispose(),W=null,V++,ft(),G("捡到一颗枣"))}}return K&&xt(),!!W||E!==-1/0||Ot-C<18||!_t&&K}return{animate:at,interact:ct}}const Zv=[...zt.rooms.map(i=>["z","x",zt.rect.z1,i.door.x]),["x","z",gt.rect.x1,gt.door.z],["x","z",$t.origin.x+$t.partition.x,$t.origin.z+$t.innerDoor.z],["x","z",Le.x,(Le.z0+Le.z1)/2],["x","z",as.rect.x0,as.door.z]];function Kv(i){i.updateMatrixWorld(!0);const t=[],e=[];i.traverse(o=>{if(!o.userData.solid||!o.isMesh)return;if(o.userData.radius){const f=o.getWorldPosition(new N);t.push((d,p,x)=>(o.userData.moving&&o.getWorldPosition(f),Math.hypot(d-f.x,p-f.z)<o.userData.radius+x));return}if(o.geometry.type!=="BoxGeometry"||o.name==="swing-seat")return;const a=new ri().setFromObject(o);if(a.max.y<=0||a.min.y>1.87||o.userData.lintel)return;const c=o.matrixWorld.clone().invert(),l=new N,h=o.getWorldScale(new N),u=(f,d,p=0)=>(l.set(f,a.min.y,d).applyMatrix4(c),Math.abs(l.x)<=.5+p/h.x&&Math.abs(l.z)<=.5+p/h.z);a.max.y<=zt.floor+.001&&o.parent.name!=="pump"&&o.parent.name!=="bellows"?e.push({contains:u,y:a.max.y}):t.push(u)});for(const o of[...ii,{...io,trunkRadius:io.bellyRadius}])t.push((a,c,l)=>Math.hypot(a-o.x,c-o.z)<l+o.trunkRadius+(o.kind==="jujube"?.12:0));for(const o of[gt.stove,Fs.rect,{x0:zt.shrine.x-zt.shrine.width/2,x1:zt.shrine.x+zt.shrine.width/2,z0:zt.rect.z1,z1:zt.rect.z1+zt.shrine.depth}])t.push((a,c,l)=>a>o.x0-l&&a<o.x1+l&&c>o.z0-l&&c<o.z1+l);function n(o,a){let c=0;for(const l of e)l.contains(o,a)&&(c=Math.max(c,l.y));return c}const s=(o,a,c=Li.radius)=>Math.hypot(o-Be.clamp(o,Oe.x0,Oe.x1),a-Be.clamp(a,Oe.z0,Oe.z1))>Li.limit||t.some(l=>l(o,a,c));function r(o,a,c){const l=Math.max(1,Math.ceil(Math.hypot(a,c)/.045));for(let h=0;h<l;h++){const u={x:a/l,z:c/l};for(const[f,d,p,x]of Zv){const g=p-o[f],m=x-o[d];Math.abs(g)<.86&&Math.abs(m)<.52&&Math.abs(u[f])>Math.abs(u[d])*1.5&&(g*u[f]>0||Math.abs(g)<.45)&&(u[d]+=Be.clamp(m,-Math.abs(u[f])*.78,Math.abs(u[f])*.78))}for(const f of["x","z"]){const d=o[f],p=n(o.x,o.z);o[f]+=u[f],(s(o.x,o.z)||n(o.x,o.z)>p+.17)&&(o[f]=d)}}return n(o.x,o.z)}return{height:n,move:r,blocked:s}}function Jv(i,t,e,n,s){const r=Kv(i),o=new Set,a=new Map,c=document.querySelector("#stick");let l=!1,h,u,f,d,p=0,x=0,g=!1;const m=t.position,v=(...E)=>Number(E.some(C=>o.has(C)));function M(E=performance.now()){if(!l)return;const C=Math.max(0,(E-f)/1e3);f=Math.max(E,f);const L=v("KeyW","ArrowUp")-v("KeyS","ArrowDown")-x,I=v("KeyD","ArrowRight")-v("KeyA","ArrowLeft")+p,P=C*(v("ShiftLeft","ShiftRight")?Li.run:Li.speed)/Math.max(1,Math.hypot(L,I));if(L||I){const U=Math.cos(h),V=Math.sin(h);m.y=ra.eyeHeight+r.move(m,P*(V*L+U*I),P*(-U*L+V*I))}return t.rotation.set(u,-h,0,"YXZ"),t.updateMatrixWorld(),!!(L||I)}function S(E){t.fov=Be.clamp(E,Li.fov,Li.wide),t.updateProjectionMatrix(),n()}const y=["KeyW","KeyS","KeyD","KeyA","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyE"];for(const E of["keydown","keyup"])window.addEventListener(E,C=>{!l||!y.includes(C.code)||C.ctrlKey||C.metaKey||C.altKey||(C.target.id==="time"||C.target.id==="quality")&&C.code.startsWith("Arrow")||(C.preventDefault(),!C.repeat&&(M(),E==="keydown"?(o.add(C.code),C.code==="KeyE"&&s()):o.delete(C.code),n()))});function b(){p=x=0,d=null,c.firstElementChild.style.transform=""}function _(){o.clear(),a.clear(),b()}window.addEventListener("blur",_),document.addEventListener("visibilitychange",_);function w(E){if(E.pointerId!==d)return;M();const C=c.getBoundingClientRect(),L=E.clientX-C.left-C.width/2,I=E.clientY-C.top-C.height/2,P=Math.max(C.width*.32,Math.hypot(L,I));p=L/P,x=I/P,c.firstElementChild.style.transform="translate("+p*30+"px,"+x*30+"px)",n()}c.onpointerdown=E=>{d=E.pointerId,c.setPointerCapture(d),w(E)},c.onpointermove=w,c.onlostpointercapture=E=>{d===E.pointerId&&(M(),b(),n())},e.addEventListener("wheel",E=>{l&&(E.preventDefault(),S(t.fov+E.deltaY*(E.deltaMode?2:.06)))},{passive:!1});function T(){const[E,C]=a.values();return Math.max(1,Math.hypot(E.x-C.x,E.y-C.y))}return e.addEventListener("pointerdown",E=>{l&&(e.setPointerCapture(E.pointerId),g=a.size>0,a.set(E.pointerId,{x:E.clientX,y:E.clientY,travel:0}))}),e.addEventListener("pointermove",E=>{const C=a.get(E.pointerId);if(!C)return;const L=a.size>1,I=L?T():0,P=E.clientX-C.x,U=E.clientY-C.y;if(C.x=E.clientX,C.y=E.clientY,C.travel+=Math.hypot(P,U),L){S(t.fov*I/T());return}C.travel>5&&(g=!0),M(),h+=P*.005,u=Be.clamp(u-U*.005,-1.42,1.42),n()}),e.addEventListener("pointerup",E=>{a.delete(E.pointerId)&&(g||s(E))}),e.addEventListener("pointercancel",E=>a.delete(E.pointerId)),{advance:M,get angle(){return-h},fov:S,mode(E){if(_(),l=E,document.body.classList.toggle("walking",E),!E)return;const{x:C,z:L,look:I}=ra.walkStart;h=Math.atan2(I[0],-0),u=0,m.set(C,ra.eyeHeight,L),f=performance.now(),t.zoom=1,S(Li.fov),M()}}}class Ba extends ke{constructor(){const t=Ba.SkyShader,e=new Sn({name:t.name,uniforms:Di.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:yn,depthWrite:!1});super(new oi(1,1,1),e),this.isSky=!0}}Ba.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new N},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function sf(i,t){const e=Be.degToRad(i),n=Be.degToRad(t);return new N(Math.sin(e)*Math.cos(n),Math.sin(n),Math.cos(e)*Math.cos(n))}function jv(i,t){const e=new Ba,n=e.material,s=n.uniforms;e.scale.setScalar(300),e.frustumCulled=!1,e.renderOrder=-10,s.night={value:!1},s.horizon={value:new Jt},s.tint={value:new Jt},n.fragmentShader=`uniform bool night; uniform vec3 horizon,tint;
`+n.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );",`
   // Limit the low sun's white halo while keeping the disc luminous.
   vec3 diffuse = texColor/(1.0+.52*texColor);
   texColor = diffuse*tint + sundiscColor;
   if (vSunDirection.y < .25 && !night) {
     float glow=(1.-smoothstep(.0,.55,direction.y))*.42;
     texColor=mix(texColor,horizon*1.24,glow);
   }
   if(night){
     texColor=mix(vec3(.046,.077,.18),vec3(.002,.006,.029),smoothstep(.0,.54,direction.y));
     vec3 s=direction*95.;
     vec3 cell=floor(s);
     float seed=fract(sin(dot(cell,vec3(23.12,46.65,112.1)))*4375.37);
     float radius=length(fract(s)-.5);
     float star=(1.-smoothstep(.008,.065+.106*seed,radius))*step(.67,seed);
     texColor+=vec3(.78,.88,1.)*star*(.5+4.*pow(seed,14.));
     texColor+=vec3(.24,.32,.54)*pow(max(cosTheta,0.),110.)+vec3(3.)*smoothstep(.99975,.99984,cosTheta);
   }
   texColor=mix(horizon,texColor,smoothstep(-.025,.13,direction.y));
   gl_FragColor=vec4(texColor,1.);

 `).replace("#include <colorspace_fragment>",`
 #include <colorspace_fragment>
 gl_FragColor.rgb=mix(linearToOutputTexel(vec4(horizon,1.)).rgb,gl_FragColor.rgb,smoothstep(-.03,.04,direction.y));
 `),i.add(e);const r=new fu,o=e.clone(!1);o.material=n,r.add(o);const a=new Map;return{sky:e,update(c){const l=c.id==="night";if(s.night.value=l,s.sunPosition.value.copy(sf(c.bearing,c.altitude)),s.horizon.value.set(c.mist),s.tint.value.set(c.id==="dawn"?16762837:c.id==="dusk"?16766368:16777215),s.turbidity.value=c.id==="noon"?3:7,s.rayleigh.value=c.id==="noon"?1.8:2.7,s.cloudCoverage.value=l?0:.46,!a.has(c.id)){const h=new La(32,{type:Pn}),u=new va(.1,500,h);s.showSunDisc.value=0;const f=s.mieCoefficient.value;s.mieCoefficient.value=6e-4,u.update(t,r),s.mieCoefficient.value=f,s.showSunDisc.value=1,a.set(c.id,h)}i.environment=a.get(c.id).texture,i.environmentIntensity=l?.21:.29}}}function Qv(i,t){const e=new ji,n=me(814),s=t.getObjectByName("ground").material.clone();s.map=s.map.clone(),s.map.repeat.set(20,20),s.vertexColors=!1,s.bumpMap=s.roughnessMap=null,s.color.set(12166541);const r=new ke(new Si(380,380),s);r.rotation.x=-Math.PI/2,r.position.y=-.025,r.receiveShadow=!0,e.add(r);for(let o=0;o<2;o++){const a=Pe(2048,384);for(let u=0;u<67;u++){const f=n()*2048,d=96+n()*248,p=11+n()*22;Dt(a,"#50463d",f,384-d,4,d);for(let x=0;x<75;x++){const g=n()*Math.PI*2,m=Math.sqrt(n());Ut(a,n()<.5?"#374336":"#4d5039",f+p*m*Math.cos(g),384-d*.62+d*.39*m*Math.sin(g),2+n()*9,4+n()*16)}}for(let u=0;u<9;u++){const f=n()*2048,d=92+n()*187,p=46+n()*41;Dt(a,"#806653",f,384-p,d,p),a.fillStyle="#463c37",a.beginPath();for(const[x,g]of[[-14,0],[26,-19],[d-22,-19],[d+15,0]])a.lineTo(f+x,384-p+g);a.fill()}const c=new qc(a.canvas);c.colorSpace=dn;const l=new Ce({map:c,side:an,alphaTest:.42}),h=48+o*15;for(let u=0;u<10;u++){const f=u*Math.PI/5+o*.32,d=6+o*2+n()*3,p=new ke(new Si(h*.66,d),l);p.position.set(Math.sin(f)*h,d/2-.2,Math.cos(f)*h),p.rotation.y=f,e.add(p)}}return i.add(e),e}function t2(i){const t=[],e=[];for(const{room:n,bulb:s,spill:r,power:o}of A_){const a=n==="kitchen"?gt:zt,c=i.getObjectByName(n),[l,h,u]=s,f=a.height-Fn.slab-h,d=new ke(new Mi(.006,.006,f,7),new Ce({color:4074530}));d.position.set(l,h+f/2,u);const p=new ke(new ki(.058,14,12),new Ce({color:16774356}));p.scale.y=1.31,p.position.set(l,h,u);const x=new gr(16756305,0,a===gt?3.1:4.5);x.position.set(l,h-.1,u);const g=new gr(16755782,0,3.15);g.position.fromArray(r),c.add(d,p,x,g),t.push({light:x,glass:p,door:g,power:o})}return i.traverse(n=>{n.userData.litPane&&n.userData.litPane!=="manual"&&e.push(n)}),n=>{for(const{light:s,glass:r,door:o,power:a}of t)s.intensity=n?a:0,o.intensity=n?a*.32:0,r.material.emissive.set(n?16758355:0).multiplyScalar(7);for(const s of e)for(const r of new Set([s.material,s.userData.original,s.userData.accent]))r&&r.emissive.set(n?16752434:0).multiplyScalar(s.userData.litPane==="kitchen"?.68:2.8)}}function e2(i){const t=new ji,e=me(921),n=Pe(128);for(let c=0;c<22;c++)wn(n,44+e()*40,44+e()*40,23+e()*18,"#ffffff45","#ffffff00");const s=new qc(n.canvas);for(let c=0;c<29;c++){const l=new Dd(new mu({map:s,transparent:!0,depthWrite:!1}));l.userData.skipAO=!0,t.add(l)}const{x:r,top:o,z:a}=gt.chimney;return t.position.set(r,o,a),i.add(t),{g:t,advance(c,l){t.children.forEach((h,u)=>{const f=(c/8+u/t.children.length)%1,d=f*f*3.25;h.position.set(d+.22*f*Math.sin(13*f+c),f*3.85,d*.77+.11*Math.sin(f*11)),h.scale.setScalar(.38+f*2.5),h.material.rotation=u+c*.13,h.material.color.set(l.id==="night"?9607592:9997185),h.material.opacity=l.smoke*.61*(1-f)**1.55})}}}const ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class _r{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const n2=new Da(-1,1,1,-1,0,1);class i2 extends Qe{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const s2=new i2;class e0{constructor(t){this._mesh=new ke(s2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,n2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class r2 extends _r{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Sn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Di.clone(t.uniforms),this.material=new Sn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new e0(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Bh extends _r{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class o2 extends _r{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class a2{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new r2(ca),this.copyPass.material.blending=vn,this.timer=new Rp}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Bh!==void 0&&(o instanceof Bh?n=!0:o instanceof o2&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class l2 extends _r{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Jt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const $o={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class c2 extends _r{constructor(){super(),this.isOutputPass=!0,this.uniforms=Di.clone($o.uniforms),this.material=new Lu({name:$o.name,uniforms:this.uniforms,vertexShader:$o.vertexShader,fragmentShader:$o.fragmentShader}),this._fsQuad=new e0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ec?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Tc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Rc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Zo={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new dt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new fe},cameraProjectionMatrixInverse:{value:new fe},cameraWorldMatrix:{value:new fe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new N(-1,-1,-1)},sceneBoxMax:{value:new N(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ko={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Tl={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function h2(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=u2(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=e[o],c=2*Math.PI*a/n,l=new N(Math.cos(c),Math.sin(c),0).normalize();s[o*4]=(l.x*.5+.5)*255,s[o*4+1]=(l.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}const r=new Aa(s,t,t);return r.wrapS=is,r.wrapT=is,r.needsUpdate=!0,r}function u2(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}const Jo={defines:{SAMPLES:16,SAMPLE_VECTORS:rf(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new dt},cameraProjectionMatrixInverse:{value:new fe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function rf(i,t,e){const n=f2(i,t,e);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function f2(i,t,e){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new N(Math.cos(r),Math.sin(r),o))}return n}class d2{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r;const o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,f=c-u,d=l-u,p=t-f,x=e-d;let g,m;p>x?(g=1,m=0):(g=0,m=1);const v=p-g+h,M=x-m+h,S=p-1+2*h,y=x-1+2*h,b=c&255,_=l&255,w=this.perm[b+this.perm[_]]%12,T=this.perm[b+g+this.perm[_+m]]%12,E=this.perm[b+1+this.perm[_+1]]%12;let C=.5-p*p-x*x;C<0?n=0:(C*=C,n=C*C*this._dot(this.grad3[w],p,x));let L=.5-v*v-M*M;L<0?s=0:(L*=L,s=L*L*this._dot(this.grad3[T],v,M));let I=.5-S*S-y*y;return I<0?r=0:(I*=I,r=I*I*this._dot(this.grad3[E],S,y)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a;const l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),f=Math.floor(n+l),d=1/6,p=(h+u+f)*d,x=h-p,g=u-p,m=f-p,v=t-x,M=e-g,S=n-m;let y,b,_,w,T,E;v>=M?M>=S?(y=1,b=0,_=0,w=1,T=1,E=0):v>=S?(y=1,b=0,_=0,w=1,T=0,E=1):(y=0,b=0,_=1,w=1,T=0,E=1):M<S?(y=0,b=0,_=1,w=0,T=1,E=1):v<S?(y=0,b=1,_=0,w=0,T=1,E=1):(y=0,b=1,_=0,w=1,T=1,E=0);const C=v-y+d,L=M-b+d,I=S-_+d,P=v-w+2*d,U=M-T+2*d,V=S-E+2*d,B=v-1+3*d,et=M-1+3*d,k=S-1+3*d,W=h&255,G=u&255,ft=f&255,pt=this.perm[W+this.perm[G+this.perm[ft]]]%12,H=this.perm[W+y+this.perm[G+b+this.perm[ft+_]]]%12,ct=this.perm[W+w+this.perm[G+T+this.perm[ft+E]]]%12,xt=this.perm[W+1+this.perm[G+1+this.perm[ft+1]]]%12;let at=.6-v*v-M*M-S*S;at<0?s=0:(at*=at,s=at*at*this._dot3(this.grad3[pt],v,M,S));let K=.6-C*C-L*L-I*I;K<0?r=0:(K*=K,r=K*K*this._dot3(this.grad3[H],C,L,I));let _t=.6-P*P-U*U-V*V;_t<0?o=0:(_t*=_t,o=_t*_t*this._dot3(this.grad3[ct],P,U,V));let Ot=.6-B*B-et*et-k*k;return Ot<0?a=0:(Ot*=Ot,a=Ot*Ot*this._dot3(this.grad3[xt],B,et,k)),32*(s+r+o+a)}noise4d(t,e,n,s){const r=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,u,f,d,p;const x=(t+e+n+s)*c,g=Math.floor(t+x),m=Math.floor(e+x),v=Math.floor(n+x),M=Math.floor(s+x),S=(g+m+v+M)*l,y=g-S,b=m-S,_=v-S,w=M-S,T=t-y,E=e-b,C=n-_,L=s-w,I=T>E?32:0,P=T>C?16:0,U=E>C?8:0,V=T>L?4:0,B=E>L?2:0,et=C>L?1:0,k=I+P+U+V+B+et,W=o[k][0]>=3?1:0,G=o[k][1]>=3?1:0,ft=o[k][2]>=3?1:0,pt=o[k][3]>=3?1:0,H=o[k][0]>=2?1:0,ct=o[k][1]>=2?1:0,xt=o[k][2]>=2?1:0,at=o[k][3]>=2?1:0,K=o[k][0]>=1?1:0,_t=o[k][1]>=1?1:0,Ot=o[k][2]>=1?1:0,X=o[k][3]>=1?1:0,lt=T-W+l,Tt=E-G+l,Z=C-ft+l,rt=L-pt+l,nt=T-H+2*l,ut=E-ct+2*l,ht=C-xt+2*l,Ft=L-at+2*l,vt=T-K+3*l,Vt=E-_t+3*l,jt=C-Ot+3*l,Zt=L-X+3*l,z=T-1+4*l,Ne=E-1+4*l,ee=C-1+4*l,ge=L-1+4*l,wt=g&255,be=m&255,Wt=v&255,Yt=M&255,D=a[wt+a[be+a[Wt+a[Yt]]]]%32,A=a[wt+W+a[be+G+a[Wt+ft+a[Yt+pt]]]]%32,q=a[wt+H+a[be+ct+a[Wt+xt+a[Yt+at]]]]%32,mt=a[wt+K+a[be+_t+a[Wt+Ot+a[Yt+X]]]]%32,ot=a[wt+1+a[be+1+a[Wt+1+a[Yt+1]]]]%32;let St=.6-T*T-E*E-C*C-L*L;St<0?h=0:(St*=St,h=St*St*this._dot4(r[D],T,E,C,L));let Et=.6-lt*lt-Tt*Tt-Z*Z-rt*rt;Et<0?u=0:(Et*=Et,u=Et*Et*this._dot4(r[A],lt,Tt,Z,rt));let Q=.6-nt*nt-ut*ut-ht*ht-Ft*Ft;Q<0?f=0:(Q*=Q,f=Q*Q*this._dot4(r[q],nt,ut,ht,Ft));let it=.6-vt*vt-Vt*Vt-jt*jt-Zt*Zt;it<0?d=0:(it*=it,d=it*it*this._dot4(r[mt],vt,Vt,jt,Zt));let yt=.6-z*z-Ne*Ne-ee*ee-ge*ge;return yt<0?p=0:(yt*=yt,p=yt*yt*this._dot4(r[ot],z,Ne,ee,ge)),27*(h+u+f+d+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}}class fi extends _r{constructor(t,e,n=512,s=512,r,o,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=h2(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new zn(this.width,this.height,{type:Pn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Sn({defines:Object.assign({},Zo.defines),uniforms:Di.clone(Zo.uniforms),vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,blending:vn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new gp,this.normalMaterial.blending=vn,this.pdMaterial=new Sn({defines:Object.assign({},Jo.defines),uniforms:Di.clone(Jo.uniforms),vertexShader:Jo.vertexShader,fragmentShader:Jo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Sn({defines:Object.assign({},Ko.defines),uniforms:Di.clone(Ko.uniforms),vertexShader:Ko.vertexShader,fragmentShader:Ko.fragmentShader,blending:vn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Sn({uniforms:Di.clone(ca.uniforms),vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ll,blendDst:Or,blendEquation:mi,blendSrcAlpha:Dl,blendDstAlpha:Or,blendEquationAlpha:mi}),this.blendMaterial=new Sn({uniforms:Di.clone(Tl.uniforms),vertexShader:Tl.vertexShader,fragmentShader:Tl.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Yh,blendSrc:Ll,blendDst:Or,blendEquation:mi,blendSrcAlpha:Dl,blendDstAlpha:Or,blendEquationAlpha:mi}),this._fsQuad=new e0(null),this._originalClearColor=new Jt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new Os;s.format=Ni,s.type=Ns,this.normalRenderTarget=new zn(this.width,this.height,{minFilter:Ze,magFilter:Ze,type:Pn,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=rf(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case fi.OUTPUT.Off:break;case fi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case fi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case fi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case fi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case fi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case fi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=vn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);const o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new d2,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){const c=o,l=a;s[(o*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}const r=new Aa(s,t,t,Jn,Tn);return r.wrapS=is,r.wrapT=is,r.needsUpdate=!0,r}}fi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};class p2 extends fi{_overrideVisibility(){super._overrideVisibility(),this.scene.traverseVisible(t=>{(t.userData.skipAO||t.isSprite||t.material?.transparent)&&(this._visibilityCache.push(t),t.visible=!1)})}}function m2(i,t){const e=new a2(i),n=new l2(t,null),s=new c2;let r;function o(a){(!r||a!==r.camera)&&(r?(e.removePass(r),r.dispose()):e.addPass(n),n.camera=a,r=new p2(t,a,1,1),r.updateGtaoMaterial({radius:.38,thickness:.28,samples:8}),r.blendIntensity=.65,e.insertPass(r,1),e.passes.includes(s)||e.addPass(s));const{width:c,height:l}=i.domElement;(r.width!==c||r.height!==l)&&e.setSize(c/i.getPixelRatio(),l/i.getPixelRatio()),e.render()}return o.dispose=()=>{r?.dispose(),s.dispose(),e.dispose()},o}function g2(i,t,e,n,s,r){const o=new bp;i.add(o),e.toneMapping=Ea,e.outputColorSpace=dn;const{sky:a,update:c}=jv(i,e),l=Qv(i,t),h=e2(i),u=t2(t);for(const y of[a,l,s])y.userData.skipAO=!0;const f=new URLSearchParams(location.search);let d;const p=document.querySelector("#time"),x=document.querySelector("#clock"),g=document.querySelector("#times");let m;function v(y){const b=m=Pr.find(_=>_.id===y)||Pr[2];p.value=String(Pr.indexOf(b)),x.textContent=b.clock,p.setAttribute("aria-valuetext",b.label+" "+b.clock);for(const _ of g.children)_.setAttribute("aria-pressed",String(_.dataset.time===b.id));n.position.copy(sf(b.bearing,b.lightAngle)).multiplyScalar(25),n.color.set(b.sun),n.intensity=b.power,o.color.set(b.sky),o.groundColor.set(b.ground),o.intensity=b.fill,c(b),u(b.id==="night"),e.shadowMap.needsUpdate=!0,r()}for(const y of Pr){const b=document.createElement("button");b.dataset.time=y.id,b.textContent=y.label,b.onclick=()=>v(y.id),g.append(b)}p.oninput=()=>v(Pr[+p.value].id),v(f.get("time"));const M=new Vc,S=new Jt;return{setAO(y){y&&!d&&(d=m2(e,i)),!y&&d&&(d.dispose(),d=null)},get period(){return m},render(y,b,_,w){const T=!!y.isPerspectiveCamera;a.visible=l.visible=T,s.visible=!T,a.position.copy(y.position);const E=b==="orbit"?y.position.length()+3:13;M.near=E,M.far=E+m.range*.68,M.color.set(m.mist),i.fog=T?M:null,i.background=T?null:S.set(m.id==="night"?1516344:16183521),h.g.visible=w&&(T||b==="kitchen"),h.g.visible&&h.advance(_,m),d?d(y):e.render(i,y)}}}function x2(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Qe;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=kh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const p=kh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function kh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ti(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const _2=new N(0,1,0),Al=i=>new N(...i),Wn=[-1,1],On=(i,t=.44,e=.32,n=null)=>new Ce({color:i,roughness:t,metalness:e,map:n});function of(i,t,e){const{x:n,z:s,rot:r}=Ua[e],o=t.frame(i,e,n,0,s,(r-90)*Math.PI/180),a=new Map;function c(v,M,S,y,b){const _=new ke(M,v);return _.position.set(S,y,b),a.has(v)||a.set(v,[]),a.get(v).push(_),_}function l(v,M,S,y,b,_,w,T=0){return c(v,T?new Qn(b,_,w,2,T):new oi(b,_,w),M,S,y)}function h(v,M,S,y,b,_,w){const T=c(v,new ki(1,20,12),M,S,y);return T.scale.set(b,_,w),T}function u(v,M,S,y,b=10,_=y){const w=Al(M),T=Al(S),E=T.clone().sub(w),C=c(v,new Mi(_,y,E.length(),b),...w.lerp(T,.5).toArray());return C.quaternion.setFromUnitVectors(_2,E.normalize()),C}function f(v,M,S,y=24){return c(v,new Ts(new Es(M.map(Al)),y,S,8),0,0,0)}function d(v,M,S,y,b,_,w=0,T=Math.PI*2){const E=c(v,new Pa(b,_,12,Math.ceil(52*T/(2*Math.PI)),T),M,S,y);return E.rotation.z=w,E}function p(v,M,S,y,b,_,w){const T=c(v,new Si(b,_),M,S,y);w<0&&(T.rotation.y=Math.PI)}function x(v,M,S){const y=t.box(o,0,v,.6,0,M,1,S);y.name=e+"-bounds",y.visible=!1,y.userData.solid=!0}function g(v,M,S,y,b="#281809bc"){const _=Pe(128);wn(_,64,64,64,b);const w=t.face(o,_,v,.003,M,S,y);w.material.depthWrite=!1,w.rotation.x=-Math.PI/2}function m(){for(const[v,M]of a){const S=x2(M.map(b=>{b.updateMatrix();const _=b.geometry.applyMatrix4(b.matrix);return _.index?_.toNonIndexed():_})),y=t.part(o,S,v,0,0,0);y.name=v.name||e+"-parts"}return o}return{piece:c,box:l,oval:h,bar:u,bend:f,ring:d,panel:p,contact:g,obstacle:x,finish:m,chrome:On(13883342,.24,.42),iron:On(3880755,.68),rubber:On(2630692,.94,.01),leather:On(2169882,.56,.03)}}const Cs=.55,Ps=28*.0254/2;function v2(i,t){const{ring:e,bar:n,chrome:s,black:r,rubber:o,contact:a}=i,c=t*Cs,l=Ps;e(o,c,l,0,l-.022,.022),e(s,c,l,0,l-.049,.01).scale.z=1.5,n(s,[c,l,-.077],[c,l,.077],.022,24);for(const f of Wn)e(s,c,l,f*.036,.029,.006),n(r,[c,l,f*.071],[c,l,f*.084],.013,6);for(let f=0;f<36;f++){const d=f*Math.PI/18,p=d+(f%4<2?.89:-.89);n(s,[c+.028*Math.cos(p),l+.028*Math.sin(p),f%2?.036:-.036],[c+.307*Math.cos(d),l+.307*Math.sin(d),0],.00156,5)}const h=t>0?.88:.58,u=t>0?3.74:3.42;e(r,c,l,0,.377,.009,h,u-h).scale.z=3.53;for(const f of Wn)e(s,c,l,.029*f,.374,.002,h,u-h),n(s,[c,l,.055*f],[c-.362,l+.086,.027*f],.003);a(c,0,.42,.144)}function M2(i){const{bar:t,bend:e,chrome:n,black:s,gold:r}=i,o=[-.038,.307,0],a=[-.214,.938,0],c=[.388,.938,0],l=[.435,.737,0];for(const[h,u]of[[a,c],[o,a],[o,l],[l,c]]){t(s,h,u,.019,18);for(const f of Wn)t(r,[h[0],h[1],f*.0188],[u[0],u[1],f*.0188],.00185,6)}for(const h of Wn){const u=[-Cs,Ps,.052*h];t(s,u,[-.045,.317,.034*h],.012),t(s,u,[-.211,.928,.015*h],.01),e(s,[[.432,.744,.013*h],[.447,.696,.048*h],[.501,.438,.055*h],[Cs,Ps,.055*h]],.014),t(n,[-.55,.349,.049*h],[-.642,.018,.141*h],.008),t(s,[-.669,.012,.141*h],[-.617,.012,.141*h],.012);for(const f of[-.803,-.459])t(n,[-Cs,Ps,.062*h],[f,.782,.076*h],.006);t(n,[-.841,.782,.076*h],[-.323,.782,.076*h],.007),t(n,[-.323,.782,.076*h],[-.205,.875,.026*h],.006)}for(let h=0;h<7;h++){const u=-.84+h*.086;t(n,[u,.782,-.076],[u,.782,.076],.0055)}e(n,[[-.777,.798,-.057],[-.52,.804,-.057],[-.475,.815,0],[-.52,.804,.057],[-.777,.798,.057]],.004)}function S2(i){const{bar:t,ring:e,bend:n,chrome:s,leather:r,oval:o,black:a,rubber:c}=i;t(s,[-.214,.93,0],[-.239,1.025,0],.015);for(const l of Wn){const h=l*.056;t(s,[-.329,.991,h],[-.153,1.044,0],.005);const u=[];for(let f=0;f<=44;f++){const d=f*Math.PI/5;u.push([-.31+.023*Math.cos(d),.994+f*.00146,h+.023*Math.sin(d)])}n(s,u,.0036,60)}o(r,-.284,1.066,0,.099,.032,.094),o(r,-.195,1.067,0,.102,.024,.043),t(s,[.388,.928,0],[.361,1.066,0],.016),t(s,[.361,1.066,0],[.437,1.078,0],.014);for(const l of Wn)n(s,[[.437,1.078,0],[.438,1.081,.125*l],[.401,1.105,.235*l],[.306,1.097,.266*l],[.185,1.091,.268*l]],.012),t(c,[.29,1.097,.266*l],[.161,1.09,.268*l],.017,16),n(s,[[.326,1.099,.258*l],[.335,1.058,.263*l],[.204,1.039,.267*l]],.005),n(a,[[.333,1.058,.262*l],[.512,.92,.182*l],[.515,.83,.067*l],[.449,.766,.035*l]],.003);t(a,[.353,1.093,.249],[.353,1.129,.249],.009),o(s,.353,1.135,.249,.034,.024,.034),e(a,.353,1.13,.249,.033,.003).rotation.x=Math.PI/2,t(a,[.353,1.127,.26],[.306,1.121,.244],.006),t(s,[.416,.816,0],[.532,.816,0],.037,24,.049),o(On(16771522),.532,.816,0,.009,.044,.044)}function y2(i){const{piece:t,bar:e,box:n,black:s,chrome:r,ring:o,gold:a,rubber:c}=i,l=new Ra,h=1.603,u=4.49;l.absarc(-Cs,Ps,.057,h,u,!1),l.absarc(-.038,.307,.122,u,h+2*Math.PI,!1),l.closePath(),t(s,new co(l,{depth:.033,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),0,0,.077),o(a,-Cs,Ps,.114,.05,.0018,h,u-h),o(a,-.038,.307,.114,.115,.0018,u,2*Math.PI+h-u);for(const f of[h,u]){const d=(p,x,g)=>[p+Math.cos(f)*g,x+Math.sin(f)*g,.114];e(a,d(-Cs,Ps,.05),d(-.038,.307,.115),.0018)}for(const f of Wn){const d=-.038+.094*f,p=.307-.137*f;e(r,[-.038,.307,.124*f],[d,p,.124*f],.011),e(r,[d,p,.124*f],[d,p,.235*f],.008),n(c,d,p,.189*f,.072,.029,.1,.007)}}function b2(i,t){const e=of(i,t,"bicycle");e.black=On(1644827,.3,.16),e.gold=On(14723911);for(const n of Wn)v2(e,n);return M2(e),S2(e),y2(e),e.obstacle(0,1.83,.184),e.obstacle(.325,.325,.564),e.obstacle(-.04,.32,.452),e.contact(-.18,0,1.96,.51,"#301b0a61"),e.finish()}function af(i){const t=Pe(1024,256),e=me(i?235:724);if(Dt(t,"#3867ae"),i){for(const s of[32,213])Dt(t,"#f3ead2",18,s,988,6);t.fillStyle="#fff6de",t.font='bold 144px "Noto Sans CJK SC","Microsoft YaHei",sans-serif',t.textAlign="center",t.fillText("时",157,174),t.fillText("风",867,174)}for(let s=0;s<80;s++)wn(t,e()*1024,220+e()*80,30+e()*116,"#bb885832");for(let s=0;s<330;s++){const r=e()*1024,o=s<130?e()*256:e()*21+(s%2?235:0),a=.5+e()**4*6;Ut(t,"#cab39188",r,o,a*1.8,a*.8),Ut(t,"#694029",r,o-.6,a*1.5,a*.64);for(let c=0;c<6;c++)Ut(t,"#914b29b3",r+(e()-.5)*a*5,o+(e()-.5)*a*2,e()*2)}hs(t,i?.76:.52);const n=On(16777215,.74,.12,si(t));return n.name=i?"shifeng":"faded-blue",n}function lf(i,t,e,n,s){const{bar:r,ring:o,box:a,rubber:c,iron:l,rim:h,dust:u,contact:f}=i,d=s*.47,p=n-d-.004;o(c,t,n,e,p,d).scale.z=1.16;for(let g=0;g<40;g++){const m=g*Math.PI/20,v=a(u,t+(n-.011)*Math.cos(m),n+(n-.011)*Math.sin(m),e,.018,n*.109,s*.76);v.rotation.z=m,v.rotateX(g%2?.22:-.22)}const x=n-1.68*d;r(h,[t,n,e-s*.38],[t,n,e+s*.38],x,40);for(const g of Wn){const m=e+g*s*.39;o(h,t,n,m,x*.94,.012),o(u,t,n,m,x*.73,.007),r(h,[t,n,m],[t,n,m+g*.026],x*.65,28,x*.52),r(l,[t,n,m+g*.025],[t,n,m+g*.05],x*.29,16);for(let v=0;v<6;v++){const M=v*Math.PI/3,S=t+x*.42*Math.cos(M),y=n+x*.42*Math.sin(M);r(l,[S,y,m+g*.025],[S,y,m+g*.039],.012,6)}}f(t,e,.85,.54)}function w2(i){const{box:t,bar:e,iron:n,blue:s,edge:r,panel:o,rubber:a}=i,c=af(!0);t(n,-.93,.704,0,2.23,.105,1.39),t(s,-.93,.778,0,2.24,.055,1.46),t(s,-2.03,1.03,0,.044,.49,1.42);for(const l of[.83,1.23])t(r,-2.06,l,0,.036,.042,1.46);for(const l of Wn){t(s,-.93,1.03,.708*l,2.24,.49,.044),o(c,-.93,1.03,.733*l,2.23,.485,l);for(const h of[.795,1.255])t(r,-.93,h,.729*l,2.26,.039,.036);for(const h of[-2.03,.17])t(r,h,1.03,.737*l,.04,.5,.033),t(n,h,1.131,.757*l,.056,.12,.018);for(const h of[-1.81,-1.18,-.62,.02])t(s,h,.774,l*.742,.075,.105,.024),e(n,[h-.06,.771,l*.762],[h+.06,.771,l*.762],.018);t(n,-.37,.5,.426*l,3.49,.14,.092);for(const h of[-1.88,-.45])t(n,h,.602,.426*l,.08,.19,.082);t(a,-1.52,.42,.591*l,.025,.49,.263).rotation.z=.13,t(r,-1.1,.75,.569*l,.81,.035,.33),lf(i,-1.1,.591*l,.355,.208)}e(n,[-1.1,.355,-.59],[-1.1,.355,.59],.066),t(s,.18,1.185,0,.058,.88,1.443,.028);for(const l of[.994,1.27,1.59])t(r,.145,l,0,.042,.045,1.446)}function E2(i){const{box:t,bar:e,bend:n,ring:s,iron:r,leather:o,rubber:a,chrome:c,dust:l}=i;t(r,.54,.68,0,.55,.58,.79),t(l,.54,.73,0,.39,.43,.86),t(o,.54,.974,0,.458,.138,1.245,.055),t(o,.254,1.109,0,.093,.305,1.224,.035).rotation.z=.09,t(a,.54,.657,.5,.48,.516,.135);for(let h=0;h<25;h++)t(r,.54,.427+h*.019,.572,.463,.006,.012);for(const h of[.303,.777])t(r,h,.657,.58,.024,.522,.022);for(let h=0;h<6;h++)t(l,.54,.51+h*.05,-.405,.375,.021,.082);s(r,.54,.66,-.502,.206,.04).scale.z=1.42,s(l,.54,.66,-.55,.209,.015);for(let h=0;h<6;h++){const u=h*Math.PI/3;e(r,[.54,.66,-.515],[.54+.2*Math.cos(u),.66+.2*Math.sin(u),-.515],.022)}e(l,[.54,.66,-.405],[.54,.66,-.586],.067,24),n(r,[[.429,.58,-.36],[.368,.54,-.667],[.306,.69,-.676],[.306,1.65,-.676]],.033),e(l,[.306,1,-.676],[.306,1.427,-.676],.058,16),e(r,[.306,1.64,-.676],[.306,1.659,-.676],.042,16);for(const h of Wn){t(r,1.126,.389,h*.425,.711,.064,.442);for(let u=0;u<9;u++)for(let f=0;f<6;f++)t(l,.838+u*.071,.425,h*(.24+f*.064),.044,.009,.012).rotation.y=(u+f)%2?.72:-.72;e(c,[.856,.429,h*.382],[.94,.55,h*.382],.012),t(a,.94,.558,h*.382,.093,.023,.065)}}function T2(i){const{box:t,ring:e,oval:n,bar:s,bend:r,iron:o,chrome:a,rubber:c,blue:l,edge:h}=i;lf(i,1.715,0,.31,.165),e(l,1.715,.31,0,.373,.022,-.19,Math.PI+.38).scale.z=5.4,t(l,1.351,.966,0,.139,.599,1.064,.062).rotation.z=.209,t(h,1.287,1.243,0,.15,.087,1.061,.042).rotation.z=.21,s(o,[1.37,1.059,0],[1.51,1.09,0],.151,36),s(a,[1.504,1.089,0],[1.544,1.098,0],.143,36),n(On(16772541,.18,.07),1.543,1.097,0,.04,.124,.124).rotation.z=.21,s(o,[1.16,.949,0],[1.16,1.29,0],.031);for(const u of Wn){s(o,[1.715,.31,u*.141],[1.429,.957,u*.141],.042),s(a,[1.71,.31,u*.142],[1.57,.628,u*.142],.045),t(l,1.423,.652,u*.49,.29,.604,.071,.034).rotation.z=.209,r(a,[[1.16,1.28,0],[1.163,1.29,u*.21],[1.105,1.36,u*.343],[.936,1.363,u*.4]],.018),s(c,[1.061,1.36,u*.358],[.896,1.363,u*.415],.027),r(o,[[1.066,1.36,u*.354],[1.14,1.52,u*.515],[1.129,1.615,u*.59]],.012);const f=t(o,1.127,1.685,u*.591,.055,.211,.15,.026);f.rotation.x=u*.14,t(a,1.097,1.685,u*.591,.009,.187,.129,.004).rotation.x=u*.14,n(On(13994549),1.435,1.047,u*.411,.045,.05,.074)}}function A2(i,t){const e=of(i,t,"tricycle");return Object.assign(e,{blue:af(!1),edge:On(3233927,.65),rim:On(13946036,.56),dust:On(5721413,.86,.08)}),w2(e),E2(e),T2(e),e.contact(-.35,0,5.3,2.3),e.obstacle(-.93,2.26,1.52),e.obstacle(.899,1.402,1.31),e.obstacle(1.84,.48,.32),e.finish()}const fr=new Map;function R2(i){if(fr.has(i))return fr.get(i);const t=Pe(192,256),e=me(319);t.translate(96,254),t.scale(1,-1),t.beginPath(),t.moveTo(0,0);for(const r of[1,-1]){if(t.save(),t.scale(r,1),i==="wutong"||i==="bean")t.bezierCurveTo(46,-14,104,29,89,99),t.bezierCurveTo(75,172,18,201,0,253);else if(i==="loofah")for(const[o,a]of[[42,4],[76,34],[47,73],[96,151],[49,146],[30,132],[29,176],[0,254]])t.lineTo(o,a);else for(let o=0;o<=44;o++){const a=o/44;t.lineTo((i==="flowers"&&o%2?81:91)*Math.sin(Math.PI*a)**.8,252*a)}t.lineTo(0,0),t.restore()}const n=t.createLinearGradient(-96,0,96,0);n.addColorStop(0,"#c6c78e"),n.addColorStop(.47,"#eeedc4"),n.addColorStop(.54,"#d4dfa3"),n.addColorStop(1,"#f8f1bc"),t.fillStyle=n,t.fill(),t.clip();for(let r=0;r<1400;r++)Ut(t,e()<.5?"#4c5a291b":"#ffffef25",192*e()-96,253*e(),1+e()*2,2);for(const r of[-1,1])for(let o=0;o<8;o++){const a=9+24*o;oe(t,"#ffffd685",1.15,[[0,a],[r*47,a+30],[r*84,a+71]])}oe(t,"#ffffdabe",2.7,[[0,0],[0,246]]);const s=si(t);return s.anisotropy=1,fr.set(i,s),s}const cf={value:0};class ka extends Re{attach(t,e,n=.015){const s=this.build(t,"leaves-"+e,{alphaTest:.39,roughness:e==="pomegranate"?.39:.77});if(s)return s.userData.skipAO=!0,typeof document<"u"&&(s.material.map=R2(e)),s.material.onBeforeCompile=r=>{r.uniforms.seconds=cf,r.vertexShader=`uniform float seconds;
`+r.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase = position.x * 1.8 + position.z * 1.1 + position.y * 2.0;
        float gust = sin(seconds * 1.7 + phase) + 0.36 * sin(seconds * 3.4 - phase * 1.6);
        transformed += vec3(1.,0.34,0.28) * gust * uv.y * ${n.toFixed(4)};
      `)},s.material.customProgramCacheKey=()=>"breeze-"+n,s}}function bc(i){if(typeof document>"u")return{};if(!fr.has("bark"+i)){const e=Pe(512),n=me(452),s=i==="jujube";Dt(e,"#dad3c9");for(let o=0;o<22e3;o++){const a=n()*512,c=n()*512;Ut(e,n()<.5?"#574b3f40":"#fffbe633",a,c,n()*3,n()*9)}for(let o=0;o<(s?340:160);o++){let a=n()*512,c=n()*650-140;const l=Array.from({length:9},()=>[a+=n()*9-4.5,c+=n()*(s?31:9)]);oe(e,s?"#36291da8":"#4933283a",1+4*n(),l),oe(e,"#fff3d57a",1.1,l.map(([h,u])=>[h+3,u]))}const r=si(e);fr.set("bark"+i,r)}const t=fr.get("bark"+i);return{map:t,bumpMap:t,bumpScale:i==="jujube"?.022:.007}}function ba(i,t,e,n,s){const r=s==="red"||s==="pink",o=r?9:s==="ginger"?13:5,a=Se(e,.87,r?.39:.69).normalize(),c=Se(e+Math.PI/2,1),l=c.clone().cross(a);for(let h=0;h<(r?3:1);h++)for(let u=0;u<o;u++){const f=u*Ge/o+h*1.84,d=c.clone().multiplyScalar(Math.cos(f)).addScaledVector(l,Math.sin(f)),p=d.clone().cross(a),x=n*(1-h*.22)*(1+.11*Math.cos(f*3+h)),g=s==="ginger"?.16:s==="loofah"?.52:.43,m=s==="red"?15800628:s==="pink"?16738191:16758281,v=i.points.length/3;for(const[M,S,y]of[[0,0,0],[.65,g,.26],[.71,0,.02],[.66,-g,.24],[.97,g*.58,.35],[1,-g*.62,.33]]){const b=t.clone().addScaledVector(d,x*M).addScaledVector(p,x*S).addScaledVector(a,x*y+n*h*.17);i.vertex(b,pn(m,.51+M*.71+h*.13),M,S)}for(const M of[0,1,2,0,2,3,2,1,4,2,4,5,2,5,3])i.indices.push(v+M)}if(!r){const h=n*(s==="ginger"?.26:.19);i.oval(t.clone().addScaledVector(a,h*.44),h,h,h,s==="ginger"?10902284:15892751)}}const{pitch:Hh,height:Nr,halfWidth:Gh,loofah:[Vh,C2]}=ni.trellis,$i=(Fs.rect.x0+Fs.rect.x1)/2;function P2(i){const t=Math.floor((i.z1-i.z0)/Hh);return Array.from({length:t+1},(e,n)=>(i.z0+i.z1)/2+(n-t/2)*Hh)}function D2(i,t,e,n,s,r,o){const a=[];for(let c=0;c<=32;c++){const l=i.clone().lerp(t,c/32).add(Se(c*.91,.044));if(a.push(l),c%2||c<4)continue;const h=c*1.23+n(),u=l.clone().add(Se(h,.112,.029));r.tube([l,u],.004,7771704,4);const f=.15+.092*n();for(let d=-1;d<=1;d++){const p=f*(e?.64:.98);s.leaf(u,h+1.41*d,p,p*(e?.72:.99),n()*1.19-.87,pn(e?6525243:5539123,.56+.81*n()),n()*1.8-.9)}if(!e&&c%6===0){const d=u.clone().add(Se(h,.064,.082));r.tube([u,d],.003,9607231,4),ba(r,d,h,.047,"loofah");const p=Array.from({length:25},(x,g)=>d.clone().add(j(.016*Math.sin(g),g*.005,.016*(1-Math.cos(g)))));r.tube(p,.0019,8758583,3)}}r.tube(a,.005,6718770,4);for(const c of[12,21,28]){if(!e&&n()<.23)continue;const l=a[c],h=l.clone().add(Se(i.x>$i?0:Math.PI,.235,.015));r.tube([l,h],.006,7704633,4);for(let u=0;u<(e?4:1);u++){const f=e?.21+n()*.22:Vh+n()*(C2-Vh),d=n()*.083-.044,p=n()*.117-.059,x=Array.from({length:7},(g,m)=>{const v=m/6;return h.clone().add(j(d*v+.031*Math.sin(v*3),-f*v,p*v))});e?o.tube(x,[.004,.008,.008,.008,.007,.006,.001],pn(11587416,.68+n()*.48),5):o.tube(x,[.009,.024,.032,.038,.041,.037,.012],(g,m)=>pn(8694082,m%2?.73:1.24),14)}}}function L2(i,t){const e=we(i,"beds","garden"),n=me(370);for(const s of Fs.beds){const r=s.crop==="豆角",o=we(e,r?"beans":"loofahs"),a=new Re,c=new Re,l=new ka,h=new Re,u=P2(s),f=s.z1-s.z0;for(const d of[-1,1]){const p=new Re,x=me(496),g=Math.ceil(f*18);for(let m=0;m<=g;m++)for(let v=0;v<=10;v++){const M=v/10,S=m/g,y=$i+d*Gh+(M-.5)*(.64+.08*x()),b=s.z0+S*f,_=(.114+.029*x())*Math.sin(M*Math.PI)**.64*Math.min(1,26*S+.45,26*(1-S)+.45);p.vertex(j(y,_,b),pn(9726018,.65+x()*.42),M*.44,S*f*.5);const w=m*11+v;v&&m&&p.indices.push(w-12,w-1,w,w-12,w,w-11)}p.build(o,"ridge",{map:t.paint("yard").map})}a.tube([j($i,Nr,s.z0-.05),j($i,Nr,s.z1+.05)],.026,13279587,9);for(const d of u){for(const p of[-1,1]){const x=j($i+p*Gh,.08,d),g=j($i-p*.065,Nr+.18+n()*.09,d+p*.024);a.tube([x,g],[.026,.016],pn(13608537,n()*.39+.79),9);for(let m=1;m<9;m++){const v=x.clone().lerp(g,m/9);a.tube([v,v.clone().add(j(0,.014))],.029-.0011*m,9660469,7)}D2(x,g,r,n,l,c,h)}for(const p of[-.03,0,.03])a.tube([j($i-.061,Nr+p,d),j($i+.061,Nr+p,d)],.014,8544312)}a.build(o,"bamboo"),c.build(o,"vine"),l.attach(o,r?"bean":"loofah",.019),h.build(o,r?"pods":"gourds")}}function I2(i){const{x0:t,x1:e,z0:n,z1:s}=As.jerusalemArtichoke,{clumps:r,stems:o,height:[a,c]}=ni.ginger,l=we(i,"ginger","ginger"),h=me(847),u=new Re,f=new ka,d=new Re;for(let p=0;p<r;p++)for(let x=0;x<o;x++){const g=x*2.4,m=j(t+(e-t)*(p+.5)/r,0,n+.5+h()*(s-n-.92)).add(Se(g,.32*h())),v=a+h()*(c-a),M=.18+h()*.22,S=[];for(let y=0;y<=13;y++){const b=y/13,_=m.clone().add(Se(g,M*b*b,b*v));if(S.push(_),y<3||y>12)continue;const w=y*2.48+g;for(let T=0;T<2;T++){const E=(.26+h()*.17)*(1.19-b*.61);f.leaf(_,w+T*Math.PI,E,E*.55,h()*1.31-.86,pn(6915895,h()*.7+.33+.37*b),h()-.5)}if(y===11&&h()>.44){const T=_.clone().add(Se(w,.185,.212));u.tube([_,T],.005,7373366),ba(d,T,w,.069,"ginger")}}u.tube(S,S.map((y,b)=>.019-b*.001),y=>pn(y<5?9798456:6454574,1),7),ba(d,S.at(-1),h()*Ge,.063+h()*.044,"ginger")}u.build(l,"stalks"),d.build(l,"sunflowers"),f.attach(l,"ginger",.028)}function N2(i,t){const{x:e,z:n,r:s}=Ua.impatiens,{count:r,height:[o,a]}=ni.impatiens,c=we(i,"flowers","flowers");Zu(c,t,e,n,s*1.16);const l=new ka,h=new Re,u=new Re,f=me(256);for(let d=0;d<r;d++){const p=d*2.4,x=o+f()*(a-o),g=j(e,0,n).add(Se(p,Math.sqrt(d/r)*s*.63)),m=[];for(let v=0;v<=16;v++){const M=g.clone().add(Se(p+.12*Math.sin(v),.061*v/16,x*v/16));if(m.push(M),!(v<2)){for(let S=0;S<3;S++){const y=p+v*1.3+S*2.09,b=(.084+f()*.068)*(1-Math.max(0,v-12)*.14);l.leaf(M,y,b,.32*b,f()*.77-.59+(v/16)**3*.92,pn(6460213,.59+f()*.69),f()-.5)}if(v>=4){const S=p+v*2.39,y=M.clone().add(Se(S,.03,.012));h.tube([M,y],.0024,7967794,4),f()<.22||v===16?h.oval(y,.007,.012,.007,9812807):ba(u,y,S,.019+f()*.011,f()<.21||v===10&&d===2?"pink":"red")}}}h.tube(m,m.map((v,M)=>.013-63e-5*M),v=>pn(v<4?11223088:9020491,.73+v*.02),9)}h.build(c,"balsam-stems"),u.build(c,"double-flowers"),l.attach(c,"flowers",.007)}function U2(i,{part:t,paint:e,frame:n,box:s,drum:r}){const{x:o,z:a,height:c,rimRadius:l,bellyRadius:h,baseRadius:u}=io,f=we(i,"vat","vat");f.position.set(o,0,a);const d=t(f,Rs([[0,0],[u,0],[u,.033],[h-.04,.28]]),e(11894098),0,0,0);d.userData.solid=!0;const p=e("pottery"),x=t(f,Rs([[h-.04,.28],[h-.012,.38],[h,.52],[h-.005,.61],[l-.012,c-.062],[l+.012,c-.038],[l+.012,c-.01],[l,c],[l-.031,c],[l-.043,c-.04],[h-.031,.58],[u,.06],[0,.06]]),p,0,0,0);x.userData.solid=!0,r(f,0,0,c-.094,0,l-.018,l-.018,.002,48).material=za;for(const g of[0,1]){const m=n(f,"half-lid",g?h+.015:0,g?l+.013:c+.01,0),v=new Ra;v.absarc(0,0,l+.013,Math.PI/2,1.5*Math.PI),v.closePath();const M=t(m,new co(v,{depth:.027,bevelEnabled:!1}),e("plank"),0,0,0);M.rotation.x=-Math.PI/2;for(const S of[-.16,.16])s(m,"wood",-.164,.04,S,.279,.025,.033);g&&(m.rotation.z=1.87)}}function O2(i,t){for(const e of[B_,U2,L2,I2,N2,A2,b2])e(i,t);t.finish(i.getObjectByName("swing-seat"),"plank",11307363);for(const e of i.getObjectByName("stones").children)t.finish(e,"cement",7701905)}const Wh={type:"change"},n0={type:"start"},hf={type:"end"},jo=new Wc,Xh=new Pi,z2=Math.cos(70*Be.DEG2RAD),Ye=new N,En=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Rl=1e-6;class F2 extends Dp{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cr.ROTATE,MIDDLE:cr.DOLLY,RIGHT:cr.PAN},this.touches={ONE:ar.ROTATE,TWO:ar.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new rs,this._lastTargetPosition=new N,this._quat=new rs().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ah,this._sphericalDelta=new ah,this._scale=1,this._panOffset=new N,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new N,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=k2.bind(this),this._onPointerDown=B2.bind(this),this._onPointerUp=H2.bind(this),this._onContextMenu=$2.bind(this),this._onMouseWheel=W2.bind(this),this._onKeyDown=X2.bind(this),this._onTouchStart=q2.bind(this),this._onTouchMove=Y2.bind(this),this._onMouseDown=G2.bind(this),this._onMouseMove=V2.bind(this),this._interceptControlDown=Z2.bind(this),this._interceptControlUp=K2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_e.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wh),this.update(),this.state=_e.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ye.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(jo.origin.copy(this.object.position),jo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jo.direction))<z2?this.object.lookAt(this.target):(Xh.setFromNormalAndCoplanarPoint(this.object.up,this.target),jo.intersectPlane(Xh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Rl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Rl||this._lastTargetPosition.distanceToSquared(this.target)>Rl?(this.dispatchEvent(Wh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function B2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function k2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function H2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hf),this.state=_e.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function G2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_e.DOLLY;break;case cr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}break;case cr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(n0)}function V2(i){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function W2(i){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(i.preventDefault(),this.dispatchEvent(n0),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(hf))}function X2(i){this.enabled!==!1&&this._handleKeyDown(i)}function q2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ar.ROTATE:if(this.enableRotate===!1){this.state=_e.NONE;break}this._handleTouchStartRotate(i),this.state=_e.TOUCH_ROTATE;break;case ar.PAN:if(this.enablePan===!1){this.state=_e.NONE;break}this._handleTouchStartPan(i),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case ar.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_e.TOUCH_DOLLY_PAN;break;case ar.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(n0)}function Y2(i){switch(this._trackPointer(i),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_e.NONE}}function $2(i){this.enabled!==!1&&i.preventDefault()}function Z2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function J2(i,{part:t}){const e=me(118);for(const{id:n,height:s,rect:r}of t0){const o=[],a=[],c=Math.max(r.z1-r.z0,r.x1-r.x0);for(let h=0;h<c*12;h++){const u=r.x0+(r.x1-r.x0)*e(),f=r.z0+(r.z1-r.z0)*e();for(let d=0;d<11;d++){const p=u+.08*e()-.04,x=f+.08*e()-.04,g=new Jt([10787408,7041337,9138998,6447150][d%4]);o.push(p-.008,s,x,p+.008,s,x+.008,p+e()*.14-.07,s+.035+e()*.15,x+e()*.12-.06);for(const m of[.45,.5,1])a.push(g.r*m,g.g*m,g.b*m)}}const l=new Qe;l.setAttribute("position",new he(o,3)),l.setAttribute("color",new he(a,3)),l.computeVertexNormals(),t(i.getObjectByName("wall-"+n),l,new Ce({side:an,vertexColors:!0}),0,0,0)}}function qh(i,t=!1){const e=me(72),n=i.canvas.height/20,s=i.canvas.width/10;Dt(i,t?"#887363":"#cec5b4");for(let r=0;r<20;r++)for(let o=-1;o<10;o++){const a=(o+r%2*.5)*s,c=r*n,l=e()*23-10;Dt(i,`rgb(${193+l},${146+l+e()*12},${127+l+e()*13})`,a+1,c+1,s-2,n-2),Dt(i,"#68362364",a+1,c+1,s-2,1.5),Dt(i,"#fff6d661",a+1,c+n-2,s-2,1);for(let h=0;h<14;h++)Ut(i,e()<.65?"#f1e7ce88":"#6a534063",a+e()*s,c+(e()<.5?1:n-1),e()*4,e()*2);e()<.16&&Oa(i,e,a+e()*s,c,5)}}function Cl(i,t){Dt(i,"#966039");for(let e=0;e<1e3;e++){const n=t()*512,s=t()*1024,r=[];for(let o=0;o<21;o++)r.push([n+2*Math.sin((s+o*9)/52+n*.13)+t(),s+o*9]);oe(i,t()<.4?"#edbf7a40":"#341e133f",t()*2,r)}for(let e=0;e<15;e++){const n=t()*512,s=t()*1024;for(let r=6;r>0;r--)Ut(i,r%2?"#47251088":"#b9774580",n,s,1.6*r,4*r)}}function j2(i,t){Dt(i,"#b29672");for(let e=0;e<10;e++){const n=e*102.4;Dt(i,e%2?"#6745231a":"#fff5d50a",0,n,1024,102),oe(i,"#60481b36",2,Array.from({length:80},(s,r)=>[r*13,n+t()*6]))}for(let e=0;e<95;e++){const n=t()*1024,s=t()*38;wn(i,n,s,24,"#62412766"),Dt(i,"#693b2429",n,s,2+t()*6,60+t()*420),e%6===0&&Oa(i,t,n,s,15+t()*55)}for(let e=0;e<4600;e++){const n=t()*1024,s=t()*1024;oe(i,e%2?"#fff0b660":"#62422378",1.4,[[n,s],[n+8*t(),s+5*t()-2]])}ur(i,[[0,"#402b1966"],[.12,"#52311800"],[.76,"#75350000"],[1,"#4d342684"]])}function Q2(i,t,e,n){const s=me(35+t.charCodeAt(0)),{width:r,height:o}=i.canvas,a=t==="e"||t==="w",c=a?gt.rect.z0:gt.rect.x0,l=r/((a?gt.rect.z1:gt.rect.x1)-c),h=o/gt.height;for(let p=0;p<r;p+=l*n.w)for(let x=o;x>0;x-=h*n.h)i.drawImage(n.map.image,p,x-h*n.h,l*n.w,h*n.h);const u=Pe(r,o);Dt(u,e?"#bfc0c0":"#c4a987"),e&&Dt(u,"#797d80",0,o-(gt.inside.dado+gt.floor)*h,r,h*(gt.inside.dado+gt.floor));for(let p=0;p<22;p++)Oa(u,s,s()*r,s()*o,9+s()*46);const f=Pe(r,o),d=e?gt.inside.peel.filter(p=>p.wall===t):gt.outside.plaster[t]||gt.outside.plaster.e;for(const p of d){const x=((p.a0??p.z0??p.x0)-c)*l,g=o-p.y0*h,m=((p.a1??p.z1??p.x1)-c)*l,v=o-p.y1*h,M=(x+m)/2,S=(v+g)/2;f.beginPath();for(let y=0;y<220;y++){const b=y*Math.PI/110,_=Math.cos(b),w=Math.sin(b),T=(.88+s()*.22+.08*Math.sin(7*b)+.07*Math.cos(13*b))/Math.pow(_**4+w**4,.25);f.lineTo(M+_*T*(m-x)/2,S+w*T*(g-v)/2)}f.fill()}if(e){f.globalCompositeOperation="source-in",Dt(f,"#938675"),f.globalCompositeOperation="source-over";for(const[p,x]of[[-4,1],[2,-3],[0,4]])u.drawImage(f.canvas,p,x)}if(u.globalCompositeOperation=e?"destination-out":"destination-in",u.drawImage(f.canvas,0,0),i.save(),i.shadowColor="#3b2b1a",i.shadowBlur=5,i.shadowOffsetY=4,i.drawImage(u.canvas,0,0),i.restore(),e&&(t==="n"||t==="w")){wn(i,.64*l,h*.6,1.62*h,"#18120eef");for(let p=0;p<72;p++)wn(i,l*(.27+s()*.96),h*s()*1.22,h*(.08+s()*.38),"#1a141132")}if(!e){ur(i,[[0,"#21190fed"],[.25,"#36251525"],[.52,"#40231500"],[1,"#55392259"]]);for(let p=0;p<150;p++)Dt(i,"#27181020",r*s(),0,s()*5,h*(.15+s()*.72))}}function tM(){const i={},t=me(312);function e(n,s,r,o,a,c,l=.006,h=.94){const u=Pe(o,a);c(u),hs(u,{wood:.55,brick:.54,cement:.57,soil:.65,yard:.5,floor:.52}[n]??.78);const f=si(u,!1);i[n]={w:s,h:r,map:si(u),bumpMap:f,bumpScale:l,roughness:h,roughnessMap:f}}e("brick",Ie.brick[0]*10,Ie.brick[1]*20,1024,640,n=>qh(n)),e("floor",Ie.brick[0]*10,Ie.floorPitch*20,768,768,n=>qh(n,!0)),e("soil",4,2.2,1024,1024,n=>j2(n,t),.018),e("wood",.52,2,512,1024,n=>Cl(n,t)),e("ochre",.52,2,512,1024,n=>{Cl(n,me(683)),Dt(n,"#c79956a6");for(let s=0;s<8;s++)wn(n,64*s,520,60,"#53472d28")}),e("plank",.52,2,512,1024,n=>{Cl(n,t),ur(n,[[0,"#3b211550"],[.4,"#ffc95025"],[.8,"#32180f4a"],[1,"#110703ad"]])}),e("straw",1,1,384,384,n=>{Dt(n,"#967349");for(let s=0;s<2400;s++){const r=t()*384,o=t()*384;oe(n,s%3?"#d6b972":"#654b2e",t()*3,[[r,o],[r+60*t()-30,o+60*t()-30]])}}),e("yard",8,8,1024,1024,n=>{Dt(n,"#c4a577");for(let s=0;s<10500;s++)Ut(n,s%3?"#70563c65":"#ffddaf79",t()*1024,t()*1024,t()*1.5,t(),t()*3)},.015),e("cement",1.8,1.8,512,512,n=>{Dt(n,"#b7afa1");for(let s=0;s<1800;s++)Ut(n,"#51433369",t()*512,t()*512,t()*1.6);for(let s=0;s<4;s++)Oa(n,t,t()*512,t()*512,16)}),e("lime",3,zt.height,768,896,n=>{Dt(n,"#e1d7bd"),Dt(n,"#9a978e",0,896*(1-(zt.floor+.55)/zt.height),768,400);for(let s=0;s<40;s++)wn(n,t()*768,t()*896,77,"#90735555")}),e("plinth",2,zt.plinth,768,144,n=>{Dt(n,"#aaa499");for(let s=0;s<420;s++)Ut(n,s%2?"#624a3488":"#f7f3dc8c",t()*768,144-t()**2*135,t()*5,t()*3);ur(n,[[0,"#45332700"],[1,"#4f392780"]])}),e("step",2.5,.9,1024,384,n=>{n.drawImage(i.brick.map.image,0,0,1024,384);const s=Pe(1024,384);Dt(s,"#ccc0a7"),s.globalCompositeOperation="destination-out";for(let r=0;r<25;r++){const o=t()*1024,a=Math.round(t()*6)*64;for(let c=0;c<55;c++)Ut(s,"black",o+t()*70,a+t()*14,8*t(),8*t())}n.drawImage(s.canvas,0,0)}),e("rust",1.18,2,512,896,n=>{Dt(n,"#33554b");for(let s=0;s<165;s++){const r=t()*512,o=t()*896;for(let a=0;a<80;a++)Ut(n,t()>.5?"#713b20b0":"#9e5436bd",r+25*t(),o+38*t(),7*t(),10*t())}ur(n,[[0,"#55290900"],[.7,"#7d310e16"],[1,"#592006c0"]])},.009,.78),e("plastic",.8,.7,384,336,n=>{Dt(n,"#d5d1b9");for(let s=0;s<38;s++){const r=t()*384;oe(n,"#ffffff66",2,[[r,0],[r+t()*12,125],[r-t()*11,336]])}},.014,.48);for(const n of"news")for(const s of[!0,!1]){const r=n==="e"||n==="w"?gt.rect.z1-gt.rect.z0:gt.rect.x1-gt.rect.x0;e((s?"in":"out")+n,r,gt.height,r*198,460,o=>Q2(o,n,s,i.brick))}return e("pump-green",.63,1,384,512,n=>{Dt(n,"#204d41");for(let s=0;s<105;s++){const r=384*t(),o=512*t();for(let a=0;a<21;a++)Ut(n,a%2?"#944422b9":"#67361dba",r+t()*19,o+t()*22,1+4*t(),1+6*t())}for(let s=0;s<130;s++)Dt(n,"#e7d3aa64",t()*384,t()*512,1,t()*11)},.004,.67),e("pottery",1,1,256,384,n=>{Dt(n,"#41281e");for(let s=0;s<140;s++)Dt(n,"#eab78716",0,384*t(),256,1+t());for(let s=0;s<80;s++)Ut(n,"#1a0b0a26",256*t(),384*t(),t()*4,t()*25)},.002,.4),i}const eM=new oi;function nM(i){const t=new Map;function e(h,u=16777215,f=!1){const d=h+"-"+u+"-"+f;if(t.has(d))return t.get(d);const{w:p,h:x,...g}=i[h]||{},m=new Ce({...g,color:typeof h=="number"?h:u,vertexColors:f});return m.name=String(h),t.set(d,m),m}function n(h,u,f=16777215,d=!1){const p=h.geometry=h.geometry.clone(),{position:x,normal:g,uv:m,color:v}=p.attributes,M=new N,S=[];for(let y=0;y<x.count;y++){M.fromBufferAttribute(x,y),d?M.applyMatrix4(h.matrixWorld):M.multiply(h.scale);const b=g.getX(y),_=g.getY(y),w=g.getZ(y),T=typeof u=="function"?u(M,b,_,w):u,E=i[T];if(E){let L=b?M.z:M.x,I=_?M.z:M.y;/^(out|in)[nesw]$/.test(T)&&(L-=b?gt.rect.z0:gt.rect.x0),d||(L+=E.w/2,I+=E.h/2),m.setXY(y,L/E.w,I/E.h)}const C=b?b>0?0:1:_?_>0?2:3:w>0?4:5;S[C]||(S[C]=e(T,f,!!v))}return h.material=S.every(y=>y===S[0])?S[0]:S,h}function s(h,u,f,d,p,x){const g=new ke(u,f);return g.position.set(d,p,x),g.castShadow=g.receiveShadow=!0,h.add(g),g}function r(h,u,f,d,p,x,g,m,v){const M=s(h,eM,e(u,v),f,d,p);return M.scale.set(x,g,m),i[u]&&n(M,u,v),M}function o(h,u,f,d,p,x,g,m,v=24){return s(h,new Mi(x,g,m,v),e(u),f,d,p)}function a(h,u,f,d,p,x,g){return s(h,new Pa(x,g,8,32),e(u),f,d,p)}function c(h,u,f,d,p,x,g,m=.84){const v=new Ce({map:si(u),roughness:m,side:an,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),M=s(h,new Si(x,g),v,f,d,p);return M.castShadow=!1,M.userData.skipAO=!0,M}function l(h,u,f,d,p,x=0){const g=we(h,u);return g.position.set(f,d,p),g.rotation.y=x,g}return{part:s,box:r,drum:o,ring:a,face:c,frame:l,finish:n,paint:e}}function iM(i,t,e,n,s){if(n)return"cement";const{rect:r}=i?gt:zt,o=e?t.x<(r.x0+r.x1)/2?"w":"e":t.z<(r.z0+r.z1)/2?"n":"s",a=Math.abs(e?t.x-(o==="e"?r.x1:r.x0):t.z-(o==="s"?r.z1:r.z0))<.001;return i?(a?"out":"in")+o:a?"brick":"lime"}function sM(i,{finish:t}){i.updateMatrixWorld();for(const e of i.children)e.traverse(n=>{if(!n.isMesh||n.geometry.type!=="BoxGeometry")return;const s=n.parent.name==="roof";let r;switch(e.name){case"north":case"kitchen":{const o=e.name==="kitchen";n.parent.name==="stairs"?r="step":s?r="brick":n.position.y===n.scale.y/2?r=(a,c,l)=>l>0?o?"cement":"floor":"brick":r=(...a)=>iM(o,...a);break}case"toilet":case"pigpen":case"screen":r="brick";break;case"wall-west":case"wall-west-south":case"wall-west-north":case"wall-south":case"wall-east":r="soil";break;case"ground":r="yard";break;case"stones":r="cement";break;default:return}s&&n.parent.children[0]===n&&(r="cement"),t(n,r,16777215,!0)})}function ha(i,t=!1){const n=i.length,s=Pe(t?150:150*n,t?150*n:150);Dt(s,"#ba3929"),s.strokeStyle="#d78948",s.lineWidth=4,s.strokeRect(7,7,s.canvas.width-14,s.canvas.height-14),s.fillStyle="#261b16",s.textAlign="center",s.textBaseline="middle",s.font='bold 116px "STKaiti","KaiTi","Noto Serif CJK SC",serif',Array.from(i).forEach((o,a)=>s.fillText(o,150*(.5+(t?0:a)),150*(.5+(t?a:0))));const r=me();for(let o=0;o<80*n;o++)Dt(s,"#ffe1bd40",s.canvas.width*r(),s.canvas.height*r(),r()*6,r()*4);return hs(s,.72),s}const bs=9726796;function rM(i,{width:t,height:e},n,{box:s,frame:r,face:o,ring:a}){const c=Ie.frame,l=t/2-c;for(const h of[-1,1]){s(i,"wood",h*(t-c)/2,e/2,-c,c,e,2*c,bs);const u=r(i,"door-leaf",h*l,0,-2*c,h*-1.31),f=r(u,"planks",-h*l/2,0,0);for(let d=0;d<5;d++){const p=s(f,"plank",(d-2)*l/5,(e-c)/2,0,l/5-.003,e-c,.038,d%2?15977889:16771263);p.userData.solid=!0;const x=p.geometry.attributes.uv;for(let g=0;g<x.count;g++)x.setX(g,x.getX(g)+d*.163)}for(const d of[e*.18,e*.8]){s(f,"wood",0,d,-.04,l,.085,.05,bs);for(const p of[-.14,.14])s(f,4272168,p,d,-.068,.018,.018,.01)}h<0&&s(f,"wood",0,e*.5,-.041,l*.82,.054,.045),a(f,6767910,-h*l*.29,e*.47,.041,.04,.009),n&&(o(f,ha("福"),0,e*.62,.021,.23,.23).rotation.z=Math.PI,o(i,ha(n[h===1?0:1],!0),h*(t/2+Ie.paperWidth*.65),e*.49,.008,Ie.paperWidth,e*.89))}s(i,"wood",0,e-c/2,-c,t,c,2*c,bs),n&&o(i,ha(n[2]),0,e+Ie.lintel+Ie.bannerHeight*.6,.008,t*.96,Ie.bannerHeight)}function oM(i,{width:t,height:e},n,{box:s}){const r=Ie.frame;for(const h of[-1,1])s(i,"wood",h*(t-r)/2,e/2,-r,r,e,.086,bs),s(i,"wood",0,e/2+h*(e-r)/2,-r,t,r,.086,bs);const o=n?2:4,a=n?2:3;for(let h=1;h<o;h++){const u=n||h===2;s(i,"wood",t*(h/o-.5),u?e/2:e/3,-r,u?r:r*.63,u?e:2*e/3,.06,bs)}for(let h=1;h<a;h++)s(i,"wood",0,e*h/a,-r,t,h===2?r:.026,.06,bs);if(!n)for(const h of[-1,1])s(i,5585188,h*.04,e*.31,.006,.012,.086,.025);const c=s(i,n?"plastic":7705236,0,e/2,-.074,t-r,e-r,Ie.glassDepth);c.userData.solid=!0,c.castShadow=!1,c.userData.skipAO=!0,i.userData.inner||(c.userData.litPane=n?"kitchen":"north"),n||(c.material=new Ce({color:6984348,roughness:.16,transparent:!0,opacity:.46,depthWrite:!1}));const l=Math.round((t+.12)/Ie.floorPitch);for(let h=0;h<l;h++)s(i,"brick",(t+.12)/l*(h-(l-1)/2),-.12/2,.025,(t+.12)/l-.004,Ie.sill,.14)}function aM(i,t){const{frame:e,box:n}=t;for(const[o,a]of[...zt.rooms,gt].entries()){const c=a===gt,l=c?gt:zt,h=i.getObjectByName(c?"kitchen":a.id);for(const u of[a.door,...a.windows]){const f=e(h,u.sill?"window":"door",c?gt.rect.x1:u.x,l.floor+(u.sill||0),c?u.z:zt.rect.z1,c?Math.PI/2:0);c&&(f.userData.cutaway=!0);const d=n(f,"cement",0,u.height+Ie.lintel/2,.009,u.width+.28,Ie.lintel,.038);d.userData.lintel=!0,f.userData.inner=!!u.inner,u.sill?oM(f,u,c,t):rM(f,u,Ie.scrolls[o],t)}}const s=i.getObjectByName("north"),r=zt.rect;for(const o of[r.z0,r.z1])n(s,"plinth",0,zt.plinth/2,o,r.x1-r.x0,zt.plinth,.03);for(const o of[r.x0,r.x1])n(s,"plinth",o,zt.plinth/2,(r.z0+r.z1)/2,.03,zt.plinth,r.z1-r.z0)}function lM(i,{frame:t,box:e,face:n,drum:s,ring:r,part:o,paint:a}){const{x:c,width:l,height:h,depth:u}=zt.shrine,{post:f,tray:d,tile:p,ledge:x,incense:g}=Ie.altar,m=t(i.getObjectByName("north"),"shrine",c,zt.floor,zt.rect.z1);m.userData.site="steps",e(m,"step",0,d/2,u/2,l,d,u),e(m,"lime",0,h/2,.037,l,h-.12,.07);for(const y of[-1,1])e(m,"step",y*(l-f)/2,h/2,u*.36,f,h-.14,u*.7);for(const y of[d,h-.16])e(m,"cement",0,y,u/2,l+.06,x,u+.04);n(m,ha("天地神位",!0),0,(d+h-.09)/2,.074,.147,.48);const v=Math.ceil(l/(2*p)),M=(l+.08)/v;for(let y=0;y<v*2+1;y++){const b=y%2===0,_=b?M*.26:M*.56,w=a(b?5592915:4278603).clone();w.side=an;const T=new Mi(_,_,u+.07,18,1,!0,b?Math.PI/2:-Math.PI/2,Math.PI),E=o(m,T,w,(y-v)*M/2,h-.084,u*.54);E.rotation.x=Math.PI/2+.21}const S=7888961;s(m,S,0,d+.103,u*.77,.077,.047,.12);for(const y of[-1,1])r(m,S,y*.078,d+.138,u*.77,.024,.006);s(m,10918530,0,d+.164,u*.77,.065,.065,.004),r(m,S,0,d+.16,u*.77,.075,.009).rotation.x=Math.PI/2;for(const y of[-1,0,1])s(m,10438954,y*.024,d+.16+g/2,u*.77,.003,.003,g).rotation.z=-y*.1,s(m,15172149,y*.033,d+.16+g,u*.77,.004,.004,.01)}function cM(){const{cols:i,rows:t}=Ie.tile,e=Pe(i*100,t*100),n=me(44),s=(o,a)=>{e.beginPath();for(const c of a)e.lineTo(...c);e.fillStyle=o,e.fill()};ur(e,[[0,"#559ed0"],[.44,"#fff1cb"],[.455,"#a1cfc3"],[1,"#186494"]]);for(let o=0;o<11;o++){const a=n()*1100,c=50+n()*200;for(let l=0;l<19;l++)Ut(e,"#fffdf42a",a+n()*158,c-n()*17,5+n()*53,3+n()*16)}for(let o=0;o<3;o++){const a=[[0,370]];for(let c=0;c<=110;c++)a.push([c*10,247+o*38+Math.sin(c*.18+o*3)*24+Math.cos(c*.33)*11+n()*10]);s(["#81a6b7","#668e91","#49796a"][o],[...a,[1100,370]])}for(let o=0;o<1300;o++){const a=n()*1100,c=370+n()*430;Dt(e,o%3?"#fffeca69":"#3058775b",a,c,n()*47,n()*2)}function r(o,a,c,l){e.save(),e.translate(o,a),e.scale(c,c);for(let h=0;h<l;h++){const u=60-h*4;Dt(e,"#d08849",-u*.65,-44,u*1.3,44);for(let d=-2;d<=2;d++)Dt(e,"#56352a",d*u*.27-4,-38,8,37);const f=[[-u,-52],[-u*.75,-46],[0,h===l-1?-76:-64],[u*.75,-46],[u,-52],[u*.83,-40],[-u*.83,-40]];s("#243f44",f),oe(e,"#fac666",2,f),h===l-1&&oe(e,"#483832",3,[[0,-70],[0,-96]]),e.translate(0,-54)}e.restore()}r(890,333,.54,6);for(const[o,a,c]of[[160,365,265],[933,364,230],[600,424,164]]){Ut(e,"#b0bb78",o,a+9,c,11);for(let l=0;l<130;l++){const h=n()*2-1;Ut(e,["#336a52","#406c40","#608c45","#90a84f"][l%4],o+h*c,a-37*n()*(1-h*h),5+n()*14,6+n()*18)}Ut(e,"#4c753e",o,a,c,7);for(let l=0;l<40;l++)Dt(e,"#507b5849",o+(n()*2-1)*c,a+10+n()*29,42*n(),3)}r(597,405,1.14,1);for(let o=0;o<30;o++){const a=10+o*16,c=14+o*.09,l=[];for(let h=0;h<21;h++)l.push([a+Math.sin(h*.3)*18+h*3,c+h*(12+5*Math.sin(o*.8))-o*4]);oe(e,"#325f39",2,l);for(const[h,u]of l)Ut(e,o%2?"#407d40":"#78a541",h+4,u,4,13,.55)}oe(e,"#564730",16,[[0,85],[110,63],[212,12],[355,-10]]);for(const[o,a,c]of[[463,505,1],[564,525,-1]])e.save(),e.translate(o,a),e.scale(c,1),Ut(e,"#fefce7",0,0,31,12,-.12),e.beginPath(),e.moveTo(19,0),e.bezierCurveTo(30,-9,7,-42,34,-36),e.strokeStyle="#ffffed",e.lineWidth=7,e.stroke(),Ut(e,"white",34,-36,6,5),Ut(e,"black",35,-37,1.5),s("#dc671e",[[39,-38],[49,-33],[39,-33]]),Dt(e,"#fff6e998",-34,14,66,2),e.restore();for(let o=0;o<115;o++){const a=n()*1100,c=600+n()*217,l=(c-480)/6,h=e.createLinearGradient(0,c-l,0,c+l);h.addColorStop(0,"#b5ce54"),h.addColorStop(1,"#116044"),Ut(e,h,a,c,l,l*.52);for(let u=0;u<9;u++)oe(e,"#ecf59969",1,[[a,c],[a+Math.cos(u*.7)*l*.88,c+Math.sin(u*.7)*l*.44]])}for(const[o,a,c]of[[93,567,.9],[251,650,1.2],[405,604,.74],[707,589,1.05],[945,485,1.22],[1020,652,1.48],[632,722,.8]]){e.save(),e.translate(o,a),e.scale(c,c),oe(e,"#4e782d",5,[[0,0],[-6,60],[0,143]]);for(let l=-3;l<=3;l++){e.save(),e.rotate(.41*l);const h=e.createLinearGradient(0,-54,0,0);h.addColorStop(0,"#d82165"),h.addColorStop(1,"#ffe7d5"),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(-23,-18,0,-54),e.quadraticCurveTo(23,-18,0,0),e.fillStyle=h,e.fill(),e.restore()}Ut(e,"#fbc145",0,-4,11,4),e.restore()}hs(e,.26);for(let o=0;o<=i;o++)Dt(e,"#fffcee",100*o-1.5,0,3,800);for(let o=0;o<=t;o++)Dt(e,"#fffcee",0,100*o-1.5,1100,3);return e}function hM(i,{box:t,frame:e,face:n}){const{cols:s,rows:r,side:o,base:a,cap:c,center:l}=Ie.tile,{x0:h,x1:u,z0:f,z1:d}=Qi.rect,p=e(i.getObjectByName("screen"),"mosaic",h,0,(f+d)/2,-Math.PI/2),x=d-f,g=u-h;t(p,"cement",0,Qi.height-c/2,-g/2,x+.17,c,g+.14),t(p,"brick",0,a/2,-g/2,x+.16,a,g+.16);for(const m of[a,Qi.height-c])t(p,"cement",0,m,-g/2,x+.12,c*.56,g+.1);t(p,"cement",0,l,.01,s*o+.07,r*o+.07,.033),n(p,cM(),0,l,.03,s*o,r*o,.19)}function uM(i,t){const{frame:e,box:n,ring:s,drum:r,part:o,paint:a,face:c}=t,l=i.getObjectByName("kitchen"),h=gt.stove,{lip:u,wokR:f,wokDepth:d,throat:p,ash:x,stick:g}=Ie.stove,m=h.z1-h.z0,v=h.x1-h.x0,M=h.height,S=e(l,"stove",h.x1,gt.floor,mn(h.z0,h.z1),Math.PI/2),y=3157033,b=(at,K,_t,Ot,X,lt)=>n(S,"cement",at,K,_t,Ot,X,lt,14732972),_=v*.46,w=(m-p)/2,T=M-d+.05;b(0,T/2,-(v+_)/2,m,T,v-_);for(const at of[-1,1])b(at*(m-w)/2,T/2,-_/2,w,T,_),b(at*(p+x)/4,M*.13,-_/2,(p-x)/2,.26*M,_);b(0,M*.26,-_/2,p,.092,_),b(0,T-.04,-_/2,p,.08,_),n(S,2169107,0,M*.39,-_+.004,p,M*.78,.014),n(S,"yard",0,.019,-.11,x,.035,.45,6973800);const E=h.wokFromSouth-m/2,C=-v/2,L=new Ra;L.moveTo(-m/2,0),L.lineTo(m/2,0),L.lineTo(m/2,v),L.lineTo(-m/2,v),L.closePath();const I=new xc;I.absarc(E,-C,f*.88,0,Math.PI*2,!0),L.holes.push(I);const P=o(S,new co(L,{depth:M-T,bevelEnabled:!1,curveSegments:32}),a("cement",14732972),0,T,0);P.rotation.x=-Math.PI/2;const U=me(41),V=Pe(384);wn(V,192,192,188,"#160e09e0");for(let at=0;at<600;at++)Ut(V,"#130f0e39",110+U()*164,120+U()*144,U()*6);V.clearRect(192-192*p/.99,192-384*.04/.65,384*p/.99,384*(T-.08-M*.26-.046)/.65),c(S,V,0,T-.12,.002,.99,.65);const B=Pe(256);wn(B,120,120,115,"#53504dcf");for(let at=0;at<240;at++)Ut(B,"#403b337d",45+U()*173,40+U()*170,U()*4);c(S,B,0,.002,.24,.7,.49).rotation.x=-Math.PI/2;for(const at of[-1,1])b(0,M,-v/2+at*(v-u)/2,m,u,u),b(at*(m-u)/2,M,-v/2,u,u,v);const et=e(S,"wok",E,M+.072,C),k=Array.from({length:22},(at,K)=>new dt(f*K/21,d*((K/21)**2-1))),W=a(y).clone();W.side=an,W.roughness=.48,o(et,new Ca(k,56),W,0,0,0),s(et,y,0,-.069,0,f*.88,.023).rotation.x=Math.PI/2,s(et,y,0,0,0,f,.013).rotation.x=Math.PI/2;for(const at of[-1,1])s(et,y,at*f,.047,0,.066,.015).rotation.y=Math.PI/2;for(let at=-1;at<=1;at++){const K=r(S,5320989,at*.092,M*.37,-.027,.035,.027,g);K.rotation.x=Math.PI/2+.038,K.rotation.z=at*.11,K.name="fuel-stick"}const G=gt.bellows,ft=G.x1-G.x0,pt=e(l,"bellows",mn(G.x0,G.x1),gt.floor,h.z1+G.width/2),H=15200214,ct=e(pt,"bellows-slide",ft/2+.117,G.height/2,0),xt=G.stroke+.14;n(pt,"ochre",0,G.height/2,0,ft,G.height,G.width,H).userData.solid=!0;for(const at of[1,-1]){n(pt,"ochre",0,G.height,at*G.width/4,ft+.06,.035,G.width/2-.004,H);for(const _t of[1,-1])n(pt,"rust",at*(ft/2-.03),G.height/2,_t*G.width/2,.045,G.height,.012);n(pt,"ochre",ft/2,G.height*.48,at*G.width*.37,.04,G.height,.038),r(ct,y,0,at*.165,0,.026,.026,.021);const K=at*G.height*.23;r(pt,y,ft/2+.008,G.height/2+K,0,.025,.025,.018).rotation.z=Math.PI/2,r(ct,y,-xt/2,K,0,.014,.014,xt).rotation.z=Math.PI/2,n(pt,"ochre",at*(ft/2-.05),G.height+.026,0,.044,.018,G.width,H);for(const _t of[-1,1])for(const Ot of[.05,G.height-.05])r(pt,y,at*(ft/2-.03),Ot,_t*(G.width/2+.008),.007,.007,.009).rotation.x=Math.PI/2}r(ct,6306848,0,0,0,.025,.025,G.height*.68).name="bellows-grip",n(pt,y,ft/2+.001,G.height*.09,0,.012,.08,G.width*.51)}function fM(i,{box:t,frame:e,drum:n,ring:s,part:r,paint:o}){const a=i.getObjectByName("kitchen"),c=a.getObjectByName("roof"),l=gt.chimney,h=gt.rect,u=gt.outside,f=Ie.kitchen,d=me(908),p=c.children[0];p.scale.x+=f.overhang*2,p.scale.z+=f.overhang*2;for(const[_,w]of f.roofBricks)t(c,"brick",_,gt.height+.036,w,.24,.072,.115).rotation.y=d()*.45;t(c,"cement",l.x,l.top-.072,l.z,l.size+.06,.144,l.size+.06,4538685),t(c,2695966,l.x,l.top,l.z,l.size*.72,.012,l.size*.72);for(const _ of[-1,1])t(c,"cement",mn(h.x0,h.x1),gt.height-.073,mn(h.z0,h.z1)+_*p.scale.z/2,p.scale.x,.12,.013,7958092);t(c,"cement",h.x1+f.overhang,gt.height-.105,mn(h.z0,h.z1),.012,.078,p.scale.z,7499599);const x=e(a,"outside",h.x1,0,0,Math.PI/2),g=8936242;t(x,"cement",-gt.door.z,gt.floor/2,f.step/2,gt.door.width+.2,gt.floor,f.step);const m=e(x,"sieve",-u.sieve.z,1.45,.041);n(m,12357718,0,0,0,f.basketR,f.basketR,.026,48).rotation.x=Math.PI/2,s(m,g,0,0,.016,f.basketR,.021);for(let _=-11;_<=11;_++){const w=f.basketR*_/12,T=2*Math.sqrt(f.basketR**2-w*w);t(m,g,w,0,.015,.006,T,.005),t(m,g,0,w,.016,T,.006,.005)}const v=e(x,"chili",-u.chili.z,1.83,.06);for(let _=0;_<31;_++){const w=_*2.4,T=n(v,_%3?10693910:13320992,.064*Math.cos(w),-_*.018,.045*Math.sin(w),.026,.003,.131,10);T.rotation.z=.53*Math.cos(w)}const M=e(x,"ladder",-2.79,0,.97);M.rotation.x=-.33;for(const _ of[-1,1])t(M,"wood",_*f.ladderW/2,f.ladder/2,0,.054,f.ladder,.057);for(let _=0;_<7;_++)t(M,"wood",0,.24+_*.32,0,f.ladderW,.044,.044);for(let _=0;_<15;_++){const w=n(x,_%2?7423784:10975305,-u.woodpile.z0-_%3*.12,.071+Math.floor(_/3)*.12,.26,.063,.073,.43+d()*.1,9);w.rotation.x=Math.PI/2}const S=new ki(1,24,16),y=e(x,"broom",-u.broom.z,0,.29);y.rotation.x=-.19,y.rotation.z=-.13,n(y,g,0,.77,0,.017,.021,1.05),n(y,12225098,0,.21,0,.03,.147,.42);for(let _=0;_<32;_++){const w=n(y,_%2?9663299:12030035,(d()-.5)*.133,.187,.068+d()*.024,.003,.009,.37,6);w.rotation.z=w.position.x*5}for(let _=0;_<3;_++)s(y,7421989,0,.35-_*.027,0,.055+_*.007,.008).rotation.x=Math.PI/2;for(const[_,w]of[[u.jar.z,.135],[u.crock.z,f.pot]]){const T=r(x,S,o(w===f.pot?6309425:3352611),-_,w,w+.025);T.material=T.material.clone(),T.material.roughness=.22,T.scale.set(.84*w,w*1.15,.84*w),s(x,3219741,-_,w*1.94,w+.025,w*.65,.013).rotation.x=Math.PI/2,n(x,w===f.pot?14141098:3746849,-_,2*w,w+.025,.69*w,.62*w,.06)}const b=e(x,"corn",-u.cornBasket.z,0,u.cornBasket.x-h.x1);n(b,11632964,0,.144,0,f.cornR,.18,.285);for(let _=0;_<14;_++)s(b,_%3?9265200:12357197,0,.01+_*.021,0,.18+_*(f.cornR-.18)/13,.009).rotation.x=Math.PI/2;for(let _=0;_<24;_++){const w=2.4*_,T=n(b,_%2?15052100:13666596,.17*Math.cos(w),.32+d()*.06,.15*Math.sin(w),.024,.038,.19);T.rotation.z=d()-.5}for(let _=0;_<18;_++){const w=n(x,12820579,-u.stalks.z+d()*.14,.44,u.stalks.x-h.x1+d()*.21,.009,.019,.93,7);w.rotation.z=.1+d()*.25,w.rotation.x=-.48}}function dM(i){const{angle:t,thickness:e}=Fn.gateLeaf,n=we(i,"gate","gate"),s=(Le.z1-Le.z0)/2;for(const r of[1,-1]){const o=r===1?Le.z0:Le.z1,a=es(n,bn.gate,Le.x+s*Math.sin(t)/2,Le.height/2,o+r*s*Math.cos(t)/2,e,Le.height,s);a.rotation.y=r*t}}function pM(i,{frame:t,box:e,drum:n,ring:s}){const r=i.getObjectByName("gate"),{plate:o,bars:a,ring:c,bar:l}=Ie.gate,h=(Le.z1-Le.z0)/2,{angle:u,thickness:f}=Fn.gateLeaf,d=Le.height;r.clear();for(const p of[1,-1]){const x=t(r,"pivot",Le.x,0,p===1?Le.z0:Le.z1,p*u),g=t(x,"leaf",0,0,p*h/2,Math.PI/2);e(g,"rust",0,o/2,0,h,o,l).userData.solid=!0;for(const m of[o*.17,o*.84,o,d-.17])e(g,"rust",0,m,0,h,l*2,f);for(let m=0;m<=a;m++){const v=(m/a-.5)*(h-l);e(g,"rust",v,(d+o)/2-.045,0,l,d-o-.09,l).userData.solid=!0,n(g,4338732,v,d-.05,0,.001,l*.84,.1,6)}for(const m of[-1,1])e(g,"rust",-p*h*.36,o*.83,f*.6*m,l*3,l*3,l),s(g,12292182,-p*h*.36,o*.83-c,f*1.12*m,c,l*.4)}}function An(i,t,e,n,s,r,o,a,c=[],l=bn.chalk){const h=(f,d,p,x)=>{if(d<=f||x<=p)return;const g=t==="x"?Sa(f,d,s,s+r):Sa(s,s+r,f,d);return ns(i,g,p,x,l)};let u=e;for(const f of[...c].sort((d,p)=>d[t]-p[t])){const d=f[t]-f.width/2,p=d+f.width,x=o+(f.sill??0);if(d<u||p>n||x+(f.height??0)>a)throw Error("开口超出墙体或相互重叠");h(u,d,o,a),h(d,p,o,x);const g=h(d,p,x+(f.height??a-o),a);g&&(g.userData.lintel=!0),u=p}h(u,n,o,a)}function uf(i,{rect:t,wall:e,height:n,parapet:s}){const r=we(i,"roof");if(r.userData.layer="roof",ns(r,t,n-Fn.slab,n,bn.roof),s){for(const o of[t.z0,t.z1-e])An(r,"x",t.x0,t.x1,o,e,n,n+s);for(const o of[t.x0,t.x1-e])An(r,"z",t.z0+e,t.z1-e,o,e,n,n+s)}return r}function mM(i){const{rect:t,wall:e,gate:n,shed:s,wallH:r}=Fi,o=we(i,"pigpen","pig");An(o,"x",t.x0,t.x1,t.z0,e,0,r),An(o,"z",t.z0+e,t.z1,t.x0,e,0,r,[n]),es(o,bn.wood,t.x0+e/2,r/2,n.z,Fn.gateLeaf.thickness,r,n.width);const a=we(o,"shed");a.userData.layer="roof";const c=t.x1-s.x0,l=s.high-s.low,h=es(a,bn.stone,mn(s.x0,t.x1),mn(s.low,s.high),mn(t.z0,t.z1),Math.hypot(c,l),Fn.shedThickness,t.z1-t.z0);h.rotation.z=Math.atan2(l,c);for(const u of[t.z0+e/2,t.z1-e/2])es(a,bn.wood,s.x0,s.low/2,u,e/2,s.low,e/2)}function gM(i,t){const{box:e,frame:n,drum:s}=t,r=i.getObjectByName("pigpen"),{rect:o,wall:a,gate:c,shed:l,wallH:h,trough:u}=Fi,{slats:f,cap:d,troughWidth:p,ridges:x,post:g}=Ie.pen,m=r.children.find(P=>P.position.z===c.z);r.remove(m);const v=n(r,"wicket",o.x0+a/2,0,c.z,Math.PI/2);for(let P=0;P<f;P++)e(v,"wood",((P+.5)/f-.5)*c.width,h/2,0,.07,h,.04).userData.solid=!0;for(const P of[.22*h,.78*h])e(v,"wood",0,P,.04,c.width,.08,.05);for(const P of r.children.filter(U=>U.isMesh))e(r,"cement",P.position.x,h,P.position.z,P.scale.x+.024,d,P.scale.z+.024);const M=r.getObjectByName("shed");for(const P of M.children.slice(1))t.finish(P,"wood");const S=M.children[0],{x:y,y:b,z:_}=S.position,w=n(M,"corrugated",y,b,_);w.rotation.z=S.rotation.z;const T=S.scale.x,E=S.scale.z;e(w,"cement",0,0,0,T,d,E,8948617);for(let P=0;P<x;P++)s(w,7501685,0,0,E*((P+.5)/x-.5),.057,.057,T,20).rotation.z=Math.PI/2;for(const P of[-E*.27,E*.26])e(w,"brick",0,.09,P,.245,.072,.115);M.remove(S),e(M,"wood",l.x0,l.low-g,_,g,g,E);const C=o.x1-o.x0;e(r,"yard",o.x0+C/2,.007,_,C,.015,E,8679256),e(r,"straw",mn(l.x0,o.x1),.022,_,o.x1-l.x0,.03,E);const L=n(r,"trough",u.x,0,mn(u.z0,u.z1)),I=u.z1-u.z0;e(L,"cement",0,.036,0,p,.07,I,7828583);for(const P of[-1,1])e(L,"cement",P*p/2,.096,0,.035,.19,I),e(L,"cement",0,.096,P*I/2,p,.19,.038)}function xM(i){const t=nM(tM());for(const e of[sM,J2,aM,lM,hM,pM,gM,fM,uM])e(i,t);return t}function _M(i){i.updateMatrixWorld();const t=[],e=[];i.traverse(r=>{if(!r.isMesh||r.geometry.type!=="BoxGeometry")return;const o=new ri().setFromObject(r);let a=r,c=!1;for(;a.parent!==i;)a.userData.layer&&(c=!0),a=a.parent;const l={box:o,mesh:r,owner:a};t.push(l),!c&&!r.userData.lintel&&r.rotation.y===0&&e.push(l)});const n=new N,s=new N;for(const{mesh:r,box:o,owner:a}of t){const c=o.clone().expandByScalar(.6),l=["north","kitchen"].includes(a.name),h=e.filter(g=>g.mesh!==r&&(!l||g.owner===a)&&c.intersectsBox(g.box));if(!h.length)continue;const u=r.scale.toArray().map(g=>Math.ceil(g/.1)),f=new oi(1,1,1,...u),{position:d,normal:p}=f.attributes,x=new Float32Array(d.count*3);for(let g=0;g<d.count;g++){n.fromBufferAttribute(d,g).applyMatrix4(r.matrixWorld),s.fromBufferAttribute(p,g).transformDirection(r.matrixWorld);let m=1;for(const{box:{min:v,max:M}}of h){const S=Math.max((M.x-n.x)*s.x,(v.x-n.x)*s.x,(M.y-n.y)*s.y,(v.y-n.y)*s.y,(M.z-n.z)*s.z,(v.z-n.z)*s.z);if(S<.005)continue;const y=Math.max(0,v.x-n.x,n.x-M.x),b=Math.max(0,v.y-n.y,n.y-M.y),_=Math.max(0,v.z-n.z,n.z-M.z),w=y*y+b*b+_*_;w<.36&&(m=Math.min(m,1-.41*Math.min(1,S/.2)*Math.exp(-6*Math.sqrt(w))))}x.fill(m,g*3,g*3+3)}f.setAttribute("color",new ti(x,3)),r.geometry=f,r.material.vertexColors=!0}}function vM(i){const{rect:t,wall:e,floor:n,steps:s,rooms:r,partitionX:o}=zt,a=we(i,"north"),c=zt.height-Fn.slab,l=we(a,"west","west"),h=we(a,"east","east");r.forEach(({id:x,x0:g,x1:m,door:v,windows:M},S)=>{const y=S?h:l,b=S?Xe:$t;ns(y,Sa(g,m,t.z0,t.z1),0,n,bn.floor),An(y,"x",g,m,t.z0,e,n,c),An(y,"x",g,m,t.z1-e,e,n,c,[v,...M]),An(y,"z",t.z0+e,t.z1-e,S?m-e:g,e,n,c),$u(y,x,b.origin,n,b.size)}),An(a,"z",t.z0+e,t.z1-e,o-e/2,e,n,c);const{partition:u,origin:f,innerDoor:d}=$t;An(l,"z",t.z0+e,t.z1-e,f.x+u.x-u.thickness/2,u.thickness,n,c,[{...d,z:f.z+d.z}]),uf(a,zt);const p=we(a,"stairs","steps");for(let x=0;x<s.count;x++){const g=t.z1+x*s.run;ns(p,Sa(s.x0,s.x1,g,g+s.run),0,(s.count-x)*s.rise,bn.step)}}function MM(i){const{rect:t,wall:e,floor:n,door:s,windows:r,chimney:o}=gt,a=we(i,"kitchen","kitchen"),c=gt.height-Fn.slab;ns(a,t,0,n,bn.floor);for(const l of[t.z0,t.z1-e])An(a,"x",t.x0,t.x1,l,e,n,c);An(a,"z",t.z0+e,t.z1-e,t.x0,e,n,c),An(a,"z",t.z0+e,t.z1-e,t.x1-e,e,n,c,[s,...r]);for(const l of a.children)l.isMesh&&(l.position.x>t.x1-e||l.position.z>t.z1-e)&&(l.userData.cutaway=!0);$u(a,"kitchen",{x:t.x0+e,z:t.z0+e},n,{w:t.x1-t.x0-2*e,d:t.z1-t.z0-2*e,h:c-n}),es(uf(a,gt),bn.wall,o.x,(gt.height+o.top)/2,o.z,o.size,o.top-gt.height,o.size)}function SM(i){const{rect:t,wall:e,height:n,door:s}=as,r=we(i,"toilet","toilet");An(r,"x",t.x0,t.x1,t.z0,e,0,n),An(r,"z",t.z0+e,t.z1,t.x0,e,0,n,[s])}function yM(i,t,e,n){const s=we(i,e?"split-pomegranate":"pomegranate-fruit");s.position.copy(t);const r=new Re,o=ni.pomegranate.radius*(.87+.24*n()),a=pn(14823961,.68+n()*.46);for(let c=0;c<=13;c++){const l=Math.PI*c/13,h=e?.49*Math.sin(l)**3:0;for(let u=0;u<=20;u++){const f=h+(Ge-2*h)*u/20,d=Math.sin(f)*Math.sin(l),p=Math.cos(f)*Math.sin(l),x=a.clone().lerp(pn(16750628,1),.36*d*d*(1-c/14));r.vertex(j(d,Math.cos(l)*.97,p).multiplyScalar(o),x,u/20,c/13);const g=c*21+u;c&&u&&r.indices.push(g-22,g-1,g,g-22,g,g-21)}}if(e){r.oval(j(),o*.8,o*.92,o*.81,16764282,14);for(let c=-3;c<=3;c++){const l=3-Math.abs(c)*.64;for(let h=-Math.floor(l);h<=l;h++){const u=c*.17,f=h*.135;r.oval(j(f,u,Math.sqrt(1-u*u-f*f)*.93).multiplyScalar(o),.08*o,.095*o,.09*o,n()<.4?16728644:11798551)}}}for(let c=0;c<6;c++){const l=c*Ge/6;r.tube([Se(l,.12,-.89),Se(l,.165,-1.06),Se(l,.27,-1.22)].map(h=>h.multiplyScalar(o)),[o*.095,o*.084,0],9319958,5)}r.build(s,"rind",{roughness:.43})}function bM(i,t,e,n){const s=ni[t],r=new Re;for(let o=e.length-1;o>0;o--){const a=Math.floor(n()*(o+1));[e[o],e[a]]=[e[a],e[o]]}if(t==="pomegranate"){const o=[];for(const a of e)if(o.every(c=>a.distanceTo(c)>.18)&&o.push(a),o.length===s.count)break;o.sort((a,c)=>c.z-a.z).forEach((a,c)=>{const l=a.clone().add(j(0,-.126,0));r.tube([a,l],.004,8413224),yM(i,l,c<s.open,n)})}if(t==="jujube"){const o=we(i,"dates");o.userData.centers=[],o.userData.offsets=[];for(let a=0;a<s.count;a++){o.userData.offsets.push(r.indices.length);const c=e[a%e.length];let l;for(let f=0;f<32&&(l=c.clone().add(Se(n()*Ge,.079*n(),-.04-.128*n())),!o.userData.centers.every(d=>d.distanceTo(l)>.058));f++);const h=s.radius*(.82+.28*n());r.tube([c,l],.002,9007168,4);const u=a%5===0?11649092:a%5===1?12079641:10298385;r.oval(l,h,h*1.33,h,f=>pn(a%5===1&&f>=3?11909443:u,.78+f*.07)),o.userData.centers.push(l)}r.build(o,"jujube-fruits",{roughness:.41});return}if(t==="wutong")for(const o of e.slice(0,s.capsules)){const a=o.clone().add(j(.055,.32,.02));r.tube([o,a],[.009,.003],7360810);for(let c=0;c<6;c++){const l=o.clone().lerp(a,.14+c*.155),h=l.clone().add(Se(c*2.4,.08,.018));r.tube([l,h],[.006,.003],7689519,4),r.oval(h,.028,.015,.028,6899499),r.tube([h,h.clone().add(j(0,.04)),h.clone().add(j(0,.103))],[.018,.032,.001],10977858)}}r.build(i,"fruit-stems")}function wM(i,t){const{dir:[e,n],branchFrom:s,branchLength:r,hang:o,ropeGap:a}=Ui,{depth:c,thickness:l,rope:h}=Fn.seat,u=we(i,"swing","swing");u.position.set(t.x,0,t.z),u.rotation.y=-Math.atan2(n,e);const f=new Re;f.tube([j(0,s),j(.48,s+.045),j(.94,s),j(1.68,s),j(r,s+.29),j(r+.21,s+.67)],[.135,.12,.098,.082,.045,.006],6701356,13),f.build(u,"swing-limb",bc(t.kind));const d=new Re,p=we(u,"swing-pivot");p.position.set(o,s,0);for(const g of[-1,1]){const m=g*a/2;for(let M=0;M<3;M++){const S=[];for(let y=0;y<=64;y++){const b=M*Ge/3+y*.77;S.push(j(m+h*.31*Math.cos(b),-1.3*y/64,h*.31*Math.sin(b)))}d.tube(S,.0067,M===1?11173701:14071417,4)}const v=g>0?.093:.104;for(let M=-1;M<=1;M++)d.tube(Array.from({length:21},(S,y)=>j(m+.017*M,v*Math.cos(y*Ge/20),v*Math.sin(y*Ge/20))),.01,12622692);for(const M of[-.13,-1.3-.04])d.oval(j(m,M),.025,.026,.024,10057028)}d.build(p,"hemp");const x=es(p,9724475,0,-1.3,0,a+.16,l,c);x.name="swing-seat"}function EM(i){for(const[s,r]of ii.entries()){let P=function(k,W){const G=p.leaf*(x?.94:1.7+I()*1.26),ft=k.clone().add(Se(W,G*.54,G*(I()-.39))),pt=ft.clone().add(Se(W+.19,G*.45,G*(g?-.77:-.26)));b.tube([k,ft,pt],[G*.014,G*.009,.0015],7300397,3);for(let H=0;H<(x?5:9);H++){const ct=(H+1)/(x?5:9),xt=ct<.5?k.clone().lerp(ft,2*ct):ft.clone().lerp(pt,ct*2-1),at=p.leaf*(.72+I()*.67);_.leaf(xt,W+(H%2?1:-1)*(.61+I()),at,at*(x?.92:m?.36:.6),I()*1.63-(g?1.24:.85),pn(L,.53+I()*.69+.29*k.y/E),I()*2.4-1.2)}},U=function(k,W){w.push(k);for(let G=0;G<(g?5:m?2:1);G++)P(k,W+2.4*G+I());for(let G=0;G<(x?13:9);G++){const ft=W+2.4*G+d()*.5,pt=p.leaf*(.56+d()*.73),H=k.clone().add(Se(ft,pt*.23,(d()-.4)*pt*.85));b.tube([k,H],pt*.013,7958581,3),_.leaf(H,ft,pt,pt*(x?.92:m?.33:.56),d()*1.72-1.07,pn(L,(.53+k.y/E*.52)*(.63+.82*d())),d()*2.4-1.2)}},V=function(k,W,G,ft,pt,H){const ct=W+(d()-.5)*.45,xt=k.clone().add(Se(ct,G,ft)),at=k.clone().lerp(xt,.53).add(Se(ct+Math.PI/2,(d()-.5)*G*.63,G*(g?.22:.09))),K=pt*(H?.59:.21),_t=k.clone().lerp(at,.58).add(Se(ct-1.55,G*.12,-G*.03));if(b.tube([k,_t,at,xt],[pt,pt*.88,pt*.75,K],T,H>1?9:5),H<=1&&(P(_t,ct+1.2),P(at,ct-1.32),(g||x)&&P(xt,ct-.7)),!H){U(xt,ct),d()<.64&&U(at,ct+1.7);return}const Ot=m&&H===3?5:H===1?2:3;for(let X=0;X<Ot;X++){const lt=(X/(Ot-1)-.5)*(H===3?2.8:2.12),Tt=X===0||X===3,Z=H===1&&g?-.08:(d()-.27)*(.14+.06*H);V(Tt?at:xt,ct+lt,u*(.096+.094*d())*H**.62,E*Z,K,H-1)}};var t=P,e=U,n=V;const{kind:o,id:a,x:c,z:l,height:h,crown:u,trunkRadius:f}=r,d=me(7919+s*401),p=ni[o],x=o==="wutong",g=o==="jujube",m=o==="pomegranate",v=we(i,a,a),M=we(v,"trunk"),S=we(v,"canopy");M.position.set(c,0,l),S.position.set(c,p.fork,l),S.userData.layer="canopy";const y=new Re,b=new Re,_=new ka,w=[],T=g?6898734:x?9797998:7819838,E=h-p.fork,C=g?[j(),j(.16,.61,.11),j(.23,1.14,.04),j(.06,1.52,-.025),j(0,1.75),j(0,p.fork)]:[j(),j(.06*f,p.fork*.15),j(-.25*f,p.fork*.6,.19*f),j(0,p.fork)];y.tube(C,C.map((k,W)=>f*(W===0?1.38:1.06-.24*W/(C.length-1))),T,22);for(let k=0;k<7;k++){const W=k*2.4;y.tube([j(0,f*1.63),Se(W,f,f*.45),Se(W,f*(1.6+d()),.002)],[f*.73,f*.38,.003],T,8)}y.build(M,"bole",bc(o)).userData.solid=!0,g&&wM(v,r);const L=x?7443271:g?7901749:5538613,I=me(853+s);m||b.tube([j(),j(-.18*f,E*.24),j(.35*f,E*.49),j(0,E*.73)],[.83*f,.59*f,.39*f,.018],T,16);for(let k=0;k<p.limbs;k++){const W=k*2.4+s+.32*d(),G=k/p.limbs,ft=m?Se(W,.284,.89+d()*.18):j(0,E*G*.59);m&&b.tube([j(),Se(W+.44,.124,.29),Se(W-.19,.173,.637),ft],[.063,.053,.05,.045],T,11),V(ft,W,u*(m?.28:.56-G*.34)*(.78+d()*.36),E*(m?.235:.21+d()*.17),f*(m?.56:.43-.25*G),m?3:2)}b.build(S,"branches",bc(o)),_.attach(S,o,x?.052:.014),bM(S,o,w,d);const B=new ri().setFromObject(S),et=B.getSize(j());S.scale.set(2*u/et.x,E/(B.max.y-p.fork),2*u/et.z)}}function TM(i){const{slabs:t,slabSize:e}=As,n=we(i,"stones","stone");for(const s of t)es(n,bn.stone,s.x,s.y+e.t/2,s.z,e.l,e.t,e.w).rotation.y=s.rot*Math.PI/180}function AM(){const i=new ji;ns(i,Oe,-.42,0,bn.earth).name="ground";for(const t of t0)ns(we(i,"wall-"+t.id),t.rect,0,t.height,bn.wall).name="earth";ns(we(i,"screen","screen"),Qi.rect,0,Qi.height,bn.screen);for(const t of[vM,MM,dM,mM,SM,EM,TM])t(i);return i}const or=(i,t)=>new N(mn(i.x0,i.x1),t,mn(i.z0,i.z1)),RM=[...zt.rooms.map(i=>[i.id,i.name,or({...zt.rect,...i},zt.height)]),["kitchen","厨房",or(gt.rect,gt.height)],["gate","大门",new N(Le.x,Le.height,mn(Le.z0,Le.z1))],["screen","影背墙",or(Qi.rect,Qi.height)],["toilet","茅厕",or(as.rect,as.height)],["pig","猪圈",or(Fi.rect,Fi.wallH)],["well","压水井",new N(ei.x,ni.pump.lever+ei.platform.height,ei.z)],...ii.map(i=>[i.id,i.name,new N(i.x,i.height,i.z)])];function CM(i,t){const e=new E_({antialias:!0,alpha:!0}),n=e.domElement;n.setAttribute("aria-label","拖动旋转院落，滚轮缩放，点选查看尺寸"),i.prepend(n),e.shadowMap.enabled=!0,e.shadowMap.type=kr,e.shadowMap.autoUpdate=!1;const s=new fu,r=AM();_M(r);const o=xM(r);O2(r,o);const a=dv(r,o,pt),c=Rv(r,o),l=Hv(r,o,e,pt),h=ev(r,o),u=O_(),f=r.getObjectByName("rooster").getWorldPosition(new N),d=[];r.traverse(X=>{X.userData.lintel&&d.push(X)});const p=new Gn(35,1,.075,320),x=new Da(-1,1,1,-1,.05,120);let g=x;const m=new F2(g,n);m.maxPolarAngle=Math.PI/2-.035,m.minZoom=.65,m.maxZoom=6;const v=new Tp(16775144,2.32);v.position.fromArray(Fn.sun),v.castShadow=!0,Object.assign(v.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.1,far:60}),v.shadow.bias=-16e-5,v.shadow.normalBias=.018,v.shadow.radius=4;const M=new ke(new Si(100,100),new fp({color:6309417,opacity:.15}));M.material.onBeforeCompile=X=>{X.vertexShader=`varying vec2 clipPosition;
`+X.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
clipPosition=gl_Position.xy;`),X.fragmentShader=`varying vec2 clipPosition;
`+X.fragmentShader.replace("#include <tonemapping_fragment>","gl_FragColor.a *= 1.0-smoothstep(.76,1.0,max(abs(clipPosition.x),abs(clipPosition.y)));")},M.rotation.x=-Math.PI/2,M.receiveShadow=!0,s.add(r,v,M);const S=RM.map(([X,lt,Tt])=>{const Z=document.createElement("button");return Z.textContent=lt,Z.className="pin",Z.onclick=()=>t(X),i.append(Z),{tag:Z,id:X,point:Tt}});let y,b,_,w=!1;const T=()=>Ie.views[y]||Fn.cameras[y],E=()=>!!T().only,C=X=>document.getElementById(X).checked;function L(X,lt){const Tt=[];for(const{tag:Z,id:rt,point:nt}of S){if(Z.hidden=!0,!C("pins")||T().width||y==="mural"||y==="walk"||y==="north"&&!["west","east"].includes(rt)||y==="kitchen"&&rt!=="kitchen")continue;const ut=nt.clone();!C("canopy")&&ii.some(Vt=>Vt.id===rt)&&(ut.y=0),!C("roof")&&["west","east","kitchen"].includes(rt)&&(ut.y=0),ut.project(g);const ht=(ut.x+1)*X/2,Ft=(1-ut.y)*lt/2,vt=Z.textContent.length*7+11;ht<vt||ht>X-vt||Ft<52||Ft>lt-8||Tt.some(Vt=>Math.abs(Ft-Vt.y)<42&&Math.abs(ht-Vt.x)<vt+Vt.half)||(Tt.push({x:ht,y:Ft,half:vt}),Z.hidden=!1,Z.style.left=ht+"px",Z.style.top=Ft+"px")}}const I=g2(s,r,e,v,M,pt),P=$v(r,p,n,e,pt,l,a,h),U=Jv(r,p,n,pt,P.interact),V=or(gt.rect,1),B=matchMedia("(prefers-reduced-motion: reduce)");B.addEventListener("change",pt);const et=qv(s,e,v,I,pt);let k,W,G=0;document.addEventListener("visibilitychange",()=>{et.reset(),document.hidden||pt()});function ft(){if(clearTimeout(k),_=null,!y||i.hidden||document.hidden)return;const X=y==="walk",lt=X&&U.advance(),Tt=P.animate(X,B.matches),Z=performance.now()/1e3,rt=h.update(Z,B.matches),nt=X||y==="rooster";u(h.crow,nt&&W&&!W.paused&&I.period.id!=="night"?Math.max(0,1-g.position.distanceTo(f)/7):0),(rt||!B.matches&&(X||T().people))&&et.profile==="high"&&Z-G>.15&&(e.shadowMap.needsUpdate=!0,G=Z);const ut=a.update(performance.now()/1e3,B.matches,y==="hearth"||y==="firebox"||X&&g.position.distanceToSquared(V)<12),ht=c(g,performance.now()/1e3,B.matches),Ft=l.update(g,X,et.profile==="high"),vt=C("roof")||m.getPolarAngle()>.13;for(const Zt of d){if(Zt.userData.cutaway&&y==="hearth"){Zt.visible=!1;continue}Zt.visible!==vt&&(e.shadowMap.needsUpdate=!0),Zt.visible=vt}const Vt=!B.matches&&(C("canopy")||!E()||T().only.some(Zt=>["flowers","ginger","beds"].includes(Zt)));cf.value=Vt?performance.now()*.001:0,I.render(g,y,B.matches?2.8:performance.now()*.001,C("roof"));const jt=rt||ut||ht||Ft||Tt||Vt||y==="kitchen"&&!B.matches&&C("roof");if(lt||jt){const Zt=et.probe(performance.now(),lt);lt||Zt?pt():k=setTimeout(pt,50)}else et.reset();L(i.clientWidth,i.clientHeight),document.querySelector("#needle").style.transform="rotate("+(X?U.angle:m.getAzimuthalAngle())+"rad)",document.querySelector("#modelZoom").textContent=Math.round(g.zoom*100*(g.isPerspectiveCamera?b.distance/m.getDistance():1))+"%",w||(w=!0,document.querySelector("#loading").hidden=!0,W=Yv(Gv))}function pt(){_||(_=requestAnimationFrame(ft))}function H(){const X=i.clientWidth,lt=i.clientHeight;if(!X||!lt||!b)return;if(e.setSize(X,lt,!1),g.isPerspectiveCamera){g.aspect=X/lt,y!=="walk"&&(g.fov=Math.min(108,2*Math.atan(Math.tan(T().fov*Math.PI/360)*Math.max(1,1.32/g.aspect))*180/Math.PI)),g.updateProjectionMatrix(),pt();return}const Tt=Math.max(b.h,b.w*lt/X)/2;g.top=Tt,g.bottom=-Tt,g.right=Tt*X/lt,g.left=-g.right,g.updateProjectionMatrix(),pt()}function ct(){for(const X of r.children)X.visible=!E()||T().only.includes(X.name);r.traverse(X=>{const lt=X.userData.layer;lt&&lt!=="trunk"&&(X.visible=C(lt)),X.userData.cutaway&&(X.visible=y!=="hearth"),X.name==="outside"&&(X.visible=y!=="hearth")}),e.shadowMap.needsUpdate=!0,pt()}function xt(X){et.reset(),y=X,document.querySelector("#hint").textContent=X==="companions"?"点大黄的头，看看它怎么蹭父亲的腿":X==="firebox"||X==="hearth"?"点竖把手拉风箱，连点可连续鼓风":X==="television"||X==="desk"?"点电视屏幕开关电视":X==="posters"?"点两张挂历之间的白绳开关灯":"拖动旋转　·　滚轮缩放　·　点选查看尺寸",m.enabled=X!=="walk",U.mode(X==="walk"),document.querySelector("#roof").checked=!["top","hearth","mural","entrance"].includes(X),document.querySelector("#roof").disabled=["hearth","mural","entrance"].includes(X),document.querySelector("#pins").disabled=!!T().width||X==="mural",document.querySelector("#canopy").checked=X==="orbit"||T().people||X==="sky"||X==="walk"||!!T().only?.some(vt=>ii.some(Vt=>Vt.id===vt)),document.querySelector("#canopy").disabled=E(),ct(),M.position.y=E()&&!T().only.includes("ground")?0:-.42;for(const vt of d)vt.visible=!(y==="hearth"&&vt.userData.cutaway);if(g=T().fov?p:x,X==="walk"){b={distance:1},H();return}m.object=g,m.minDistance=T().inside||T().people?.32:X==="sky"?2:5,m.maxDistance=46,m.maxPolarAngle=T().inside?Math.PI*.92:X==="sky"?Math.PI*.78:Math.PI/2-.035;const{position:lt,target:Tt,width:Z,height:rt}=T();if(g.position.fromArray(lt),g.zoom=1,m.target.fromArray(Tt),m.update(),g.updateMatrixWorld(),g.isPerspectiveCamera){b={distance:m.getDistance()},H();return}if(Z){b={w:Z,h:rt},H();return}const nt=new ri;r.updateMatrixWorld();const ut=[];r.traverse(vt=>{vt.userData.layer==="roof"&&!vt.visible&&(ut.push(vt),vt.visible=!0)}),r.traverseVisible(vt=>{if(!vt.isMesh)return;vt.geometry.boundingBox||vt.geometry.computeBoundingBox();const Vt=vt.geometry.boundingBox.clone();Vt.applyMatrix4(g.matrixWorldInverse.clone().multiply(vt.matrixWorld)),nt.union(Vt)});for(const vt of ut)vt.visible=!1;const ht=nt.getCenter(new N),Ft=new N(ht.x,ht.y,0).applyQuaternion(g.quaternion);g.position.add(Ft),m.target.add(Ft),b={w:(nt.max.x-nt.min.x)*1.12,h:(nt.max.y-nt.min.y)*1.12},m.update(),H()}const at=new Pp;let K;n.addEventListener("pointerdown",X=>{K=X.isPrimary?[X.clientX,X.clientY]:null}),n.addEventListener("pointerup",X=>{if(y==="walk"||!K||Math.hypot(X.clientX-K[0],X.clientY-K[1])>5||(T().inside||y==="hearth")&&P.interact(X,!0,g))return;const lt=n.getBoundingClientRect();at.setFromCamera({x:(X.clientX-lt.left)*2/lt.width-1,y:1-(X.clientY-lt.top)*2/lt.height},g);const Tt=[];r.traverseVisible(ut=>{ut.isMesh&&Tt.push(ut)});const Z=at.intersectObjects(Tt,!1)[0];let rt=Z?.object,nt;for((rt?.parent?.name==="north"||rt?.parent?.name==="roof"&&rt.parent.parent.name==="north")&&(nt=Z.point.x<zt.partitionX?"west":"east");rt&&!nt;)nt=rt.userData.site,rt=rt.parent;(nt||!E())&&t(nt||"lot")});function _t(X){r.traverse(lt=>{if(!lt.isMesh)return;let Tt=lt;for(;Tt&&!Tt.userData.site;)Tt=Tt.parent;lt.userData.litPane||!lt.userData.solid||Array.isArray(lt.material)||(lt.userData.original||(lt.userData.original=lt.material),lt.material=lt.userData.original,Tt?.userData.site===X&&(lt.userData.accent||(lt.userData.accent=lt.material.clone(),lt.userData.accent.emissive.setHex(1510146)),lt.material=lt.userData.accent))}),pt()}function Ot(X){g.zoom=Be.clamp(g.zoom*X,m.minZoom,m.maxZoom),g.updateProjectionMatrix(),pt()}return m.addEventListener("change",pt),new ResizeObserver(H).observe(i),{preset:xt,leaveWalk:()=>U.mode(!1),layers:ct,zoom:Ot,highlight:_t,lighting:I,quality:et,get audio(){return W},get camera(){return g},controls:m,scene:s,renderer:e}}let pi;const ve=i=>document.querySelector(i);ve("#village").innerHTML=N_();document.querySelectorAll("i[data-icon]").forEach(i=>{i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${U_[i.dataset.icon]}"/></svg>`});ve("#stats").innerHTML=[["东西",Cn(Oe),"m"],["南北",$e(Oe),"m"],["占地",Cn(Oe)*$e(Oe),"m²"]].map(([i,t,e])=>`<div><dt>${i}</dt><dd>${t} <small>${e}</small></dd></div>`).join("");const yi=ve("#viewport"),oo=ve(".details select");yi.innerHTML=I_();const i0=ve(".plan");for(const[i,t]of Object.entries(xi))oo.add(new Option(t.name,i));function PM(i){const t=n=>n.width+" × "+n.height+" 米";if(i==="kitchen")return"屋高 "+gt.height+" 米，净高约 "+(gt.height-Fn.slab-gt.floor).toFixed(1)+" 米。东墙门洞 "+t(gt.door)+"。";const e=zt.rooms.find(n=>n.id===i);return e?"屋高 "+zt.height+" 米，南门洞 "+t(e.door)+"。"+(i==="west"?"里外屋之间的门洞 "+t($t.innerDoor)+"。":"西墙与西北屋隔开，窗在门东。"):xi[i].note}function ao(i){pi?.highlight(i),oo.value=i,ve("#measureText").textContent=xi[i].measure,ve("#note").textContent=ve("#model").hidden?xi[i].note:PM(i),ve(".selected")?.classList.remove("selected"),ve(`[data-site="${i}"]`)?.classList.add("selected")}ao("lot");oo.onchange=()=>ao(oo.value);for(const i of["crowns","grid","measure"]){const t=ve("#"+i);t.onchange=()=>i0.querySelectorAll("."+i).forEach(e=>e.setAttribute("display",t.checked?"inline":"none")),t.onchange()}ve("#download").onclick=()=>{const i=i0.cloneNode(!0);i.removeAttribute("style"),i.querySelector(".selected")?.classList.remove("selected");const t=document.createElement("a");t.href=URL.createObjectURL(new Blob([i.outerHTML],{type:"image/svg+xml"})),t.download="任县老家平面图.svg",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)};let Un=1,Ds=0,Ls=0;function uo(){const i=(Un-1)*yi.clientWidth/2,t=(Un-1)*yi.clientHeight/2;Ds=Be.clamp(Ds,-i,i),Ls=Be.clamp(Ls,-t,t),i0.style.transform=`translate(${Ds}px,${Ls}px) scale(${Un})`,ve("#planTools output").textContent=Math.round(100*Un)+"%",ve("#out").disabled=Un===1,ve("#in").disabled=Un===5}function Ha(i,t=0,e=0){const n=Un;Un=Be.clamp(i,1,5),Ds=t+(Ds-t)*Un/n,Ls=e+(Ls-e)*Un/n,uo()}ve("#in").onclick=()=>Ha(Un*1.3);ve("#out").onclick=()=>Ha(Un/1.3);ve("#reset").onclick=()=>Ha(1);yi.onwheel=i=>{i.preventDefault();const t=yi.getBoundingClientRect();Ha(Un*Math.exp(-i.deltaY*.002),i.clientX-t.left-t.width/2,i.clientY-t.top-t.height/2)};window.addEventListener("resize",uo);let In=null;yi.onpointerdown=i=>{i.isPrimary&&(In={x:i.clientX,y:i.clientY,left:Ds,top:Ls,id:i.target.closest("[data-site]")?.dataset.site||"lot"},yi.setPointerCapture(i.pointerId))};yi.onpointermove=i=>{if(!In||!i.isPrimary)return;const t=i.clientX-In.x,e=i.clientY-In.y;Math.hypot(t,e)>5&&(In.drag=!0),In.drag&&(Ds=In.left+t,Ls=In.top+e,uo())};yi.onpointerup=i=>{i.isPrimary&&(In&&!In.drag&&ao(In.id),In=null)};yi.onpointercancel=()=>{In=null};uo();const qr=[...document.querySelectorAll("[data-view]")],ff={...Object.fromEntries(["desk","television","net","sewing","table","posters","candles","cabinets"].map(i=>[i,"west"])),...Object.fromEntries(["granary","grain","jars","bed","gecko","cobweb"].map(i=>[i,"east"])),tricycle:"lot",flywheel:"lot",bicycle:"lot",family:"lot",companions:"lot",washing:"lot",girl:"kitchen",boys:"swing",pigs:"pig",rooster:"lot",chicks:"lot",sky:"lot",well:"well",fruit:"pomegranate",swing:"swing",garden:"garden",flowers:"flowers",ginger:"ginger",trees:"wutong-west",vat:"vat",dates:"jujube",door:"west",shrine:"steps",entrance:"gate",mural:"screen",corner:"pig",...Object.fromEntries(["hearth","firebox","pantry","coal","fuel"].map(i=>[i,"kitchen"])),north:"west",kitchen:"kitchen"},ws=ve("#detail");ws.onchange=()=>fo(ws.value);function fo(i){ws.value=qr.some(e=>e.dataset.view===i)?"":i,ws.classList.toggle("active",!!ws.value);const t=i==="plan";for(const e of["planTools","planLayers","viewport"])ve("#"+e).hidden=!t;for(const e of["modelTools","modelLayers","model","needle","quality","hint"])ve("#"+e).hidden=t;for(const e of qr)e.setAttribute("aria-pressed",String(e.dataset.view===i));ve("h2").textContent=t?"院落平面图":"老家院落";for(const e of oo.options)e.disabled=i==="north"?!["west","east","steps"].includes(e.value):i==="kitchen"&&e.value!=="kitchen";if(t)ve("#compass").hidden=!pi,pi?.leaveWalk(),uo();else{if(ve("#compass").hidden=!1,!pi)try{pi=CM(ve("#model"),ao),window.__app=pi}catch(e){console.error(e),ve("#error").hidden=!1,ws.disabled=!0,qr.filter(n=>n.dataset.view!=="plan").forEach(n=>n.disabled=!0),fo("plan");return}pi.preset(i)}ao(ff[i]||"lot")}for(const i of qr)i.onclick=()=>fo(i.dataset.view);for(const i of["roof","canopy","pins"])ve("#"+i).onchange=()=>pi.layers();ve("#closer").onclick=()=>pi.zoom(1.25);ve("#further").onclick=()=>pi.zoom(.8);ve("#home").onclick=()=>fo(ws.value||ve("nav [aria-pressed=true]").dataset.view);const Pl=new URLSearchParams(location.search).get("view");fo(qr.some(i=>i.dataset.view===Pl)||Object.hasOwn(ff,Pl)?Pl:"orbit");
