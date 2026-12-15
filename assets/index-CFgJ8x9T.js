(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const kc="187",mo={ROTATE:0,DOLLY:1,PAN:2},fo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vu=0,N0=1,Wu=2,Ko=1,Xu=2,Vo=3,zs=0,wn=1,ln=2,yn=0,Jo=1,Vl=2,U0=3,z0=4,df=5,_i=100,qu=101,Yu=102,Zu=103,$u=104,Wo=200,Ku=201,Ju=202,ju=203,pf=204,mf=205,Wl=206,Qu=207,Xl=208,td=209,ed=210,nd=211,id=212,sd=213,od=214,ql=0,Yl=1,Zl=2,ir=3,$l=4,Kl=5,Jl=6,jl=7,gf=0,rd=1,ad=2,Wi=0,Hc=1,Gc=2,Vc=3,Fa=4,Wc=5,Xc=6,qc=7,xf=300,_o=301,sr=302,il=303,sl=304,hs=1e3,ki=1001,Ql=1002,tn=1003,ld=1004,wr=1005,Cn=1006,ol=1007,os=1008,Rn=1009,_f=1010,vf=1011,or=1012,Yc=1013,wi=1014,ni=1015,Ln=1016,Zc=1017,$c=1018,Os=1020,Mf=35902,yf=35899,Sf=1021,bf=1022,ii=1023,fs=1026,Hi=1027,Kc=1028,Jc=1029,Fs=1030,jc=1031,Qc=1033,ha=33776,fa=33777,ua=33778,da=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,oc=37492,rc=37496,ac=37488,lc=37489,Sa=37490,cc=37491,hc=37808,fc=37809,uc=37810,dc=37811,pc=37812,mc=37813,gc=37814,xc=37815,_c=37816,vc=37817,Mc=37818,yc=37819,Sc=37820,bc=37821,wc=36492,Ec=36494,Tc=36495,Ac=36283,Rc=36284,ba=36285,Pc=36286,cd=3200,hd=3201,wa=0,fd=1,is="",gn="srgb",Ea="srgb-linear",Ta="linear",Re="srgb",rl=7680,ud=519,dd=512,pd=513,md=514,wf=515,gd=516,xd=517,Ef=518,Tf=519,Af=35044,O0="300 es",si=2e3,rr=2001;function _d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vd(){const i=ar("canvas");return i.style.display="block",i}const F0={};function Aa(...i){const t="THREE."+i.shift();console.log(t,...i)}function Rf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=Rf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=Rf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pa(...i){const t=i.join(" ");t in F0||(F0[t]=!0,te(...i))}function Md(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const yd={[ql]:ql,[Zl]:Jl,[$l]:$l,[ir]:Kl,[Yl]:Yl,[Jl]:Zl,[jl]:jl,[Kl]:ir};class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let B0=1234567;const jo=Math.PI/180,lr=180/Math.PI;function Yi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function t0(i,t){return(i%t+t)%t}function Sd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bd(i,t,e){return i!==t?(e-i)/(t-i):0}function Qo(i,t,e){return(1-e)*i+e*t}function wd(i,t,e,n){return Qo(i,t,1-Math.exp(-e*n))}function Ed(i,t=1){return t-Math.abs(t0(i,t*2)-t)}function Td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ad(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Pd(i,t){return i+Math.random()*(t-i)}function Cd(i){return i*(.5-Math.random())}function Dd(i){i!==void 0&&(B0=i);let t=B0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ld(i){return i*jo}function Id(i){return i*lr}function Nd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ud(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zd(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),f=o((t-n)/2),d=r((t-n)/2),u=o((n-t)/2),p=r((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*u,a*l);break;case"YXY":i.set(c*u,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*u,a*h,a*l);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ba(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function e0(i,t){if(t.constructor===Float32Array)return i;const e=Ba(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function n0(i,t){if(t.constructor===Float32Array)return i;const e=Ba(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Te={DEG2RAD:jo,RAD2DEG:lr,generateUUID:Yi,clamp:ae,euclideanModulo:t0,mapLinear:Sd,inverseLerp:bd,lerp:Qo,damp:wd,pingpong:Ed,smoothstep:Td,smootherstep:Ad,randInt:Rd,randFloat:Pd,randFloatSpread:Cd,seededRandom:Dd,degToRad:Ld,radToDeg:Id,isPowerOfTwo:Nd,ceilPowerOfTwo:Ud,floorPowerOfTwo:Pf,setQuaternionFromProperEuler:zd,normalize:n0,denormalize:e0},v0=class v0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};v0.prototype.isVector2=!0;let mt=v0;class Ei{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=o[r+0],u=o[r+1],p=o[r+2],x=o[r+3];if(f!==x||c!==d||l!==u||h!==p){let m=c*d+l*u+h*p+f*x;m<0&&(d=-d,u=-u,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){const _=Math.acos(m),v=Math.sin(_);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v,c=c*g+d*a,l=l*g+u*a,h=h*g+p*a,f=f*g+x*a}else{c=c*g+d*a,l=l*g+u*a,h=h*g+p*a,f=f*g+x*a;const _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=o[r],d=o[r+1],u=o[r+2],p=o[r+3];return t[e]=a*p+h*f+c*u-l*d,t[e+1]=c*p+h*d+l*f-a*u,t[e+2]=l*p+h*u+a*d-c*f,t[e+3]=h*p-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(o/2),d=c(n/2),u=c(s/2),p=c(o/2);switch(r){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(o-l)*u,this._z=(r-s)*u}else if(n>a&&n>f){const u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-n-f);this._w=(o-l)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-n-a);this._w=(r-s)/u,this._x=(o+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,o=-o,r=-r,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+o*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+o*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const M0=class M0{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(k0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(k0.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),f=2*(o*n-r*e);return this.x=e+c*l+r*f-a*h,this.y=n+c*h+a*l-o*f,this.z=s+c*f+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};M0.prototype.isVector3=!0;let U=M0;const al=new U,k0=new Ei,y0=class y0{constructor(t,e,n,s,o,r,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],x=s[0],m=s[3],g=s[6],_=s[1],v=s[4],y=s[7],S=s[2],w=s[5],M=s[8];return o[0]=r*x+a*_+c*S,o[3]=r*m+a*v+c*w,o[6]=r*g+a*y+c*M,o[1]=l*x+h*_+f*S,o[4]=l*m+h*v+f*w,o[7]=l*g+h*y+f*M,o[2]=d*x+u*_+p*S,o[5]=d*m+u*v+p*w,o[8]=d*g+u*y+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*r-a*l,d=a*c-h*o,u=l*o-r*c,p=e*f+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*o-a*e)*x,t[6]=u*x,t[7]=(n*c-l*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return pa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ll.makeScale(t,e)),this}rotate(t){return pa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ll.makeRotation(-t)),this}translate(t,e){return pa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};y0.prototype.isMatrix3=!0;let ne=y0;const ll=new ne,H0=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G0=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){const i={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Re&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Re&&(s.r=go(s.r),s.g=go(s.g),s.b=go(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ea]:{primaries:t,whitePoint:n,transfer:Ta,toXYZ:H0,fromXYZ:G0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:H0,fromXYZ:G0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}const xe=Od();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Gs;class Fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=ar("canvas")),Gs.width=t.width,Gs.height=t.height;const s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Xi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bd=0;class i0{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(cl(s[r].image)):o.push(cl(s[r]))}else o=cl(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}let kd=0;const hl=new U;class fn extends ps{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,n=ki,s=ki,o=Cn,r=os,a=ii,c=Rn,l=fn.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Yi(),this.name="",this.source=new i0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=xf;fn.DEFAULT_ANISOTROPY=1;const S0=class S0{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,y=(u+1)/2,S=(g+1)/2,w=(h+d)/4,M=(f+x)/4,b=(p+m)/4;return v>y&&v>S?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=w/n,o=M/n):y>S?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=w/s,o=b/s):S<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(S),n=M/o,s=b/o),this.set(n,s,o,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};S0.prototype.isVector4=!0;let Ge=S0;class Hd extends ps{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=new fn({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new i0(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends Hd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cf extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gd extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Oa=class Oa{constructor(t,e,n,s,o,r,a,c,l,h,f,d,u,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,f,d,u,p,x,m)}set(t,e,n,s,o,r,a,c,l,h,f,d,u,p,x,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oa().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),o=1/Vs.setFromMatrixColumn(t,1).length(),r=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){const d=r*h,u=r*f,p=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+p*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=p+u*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d+x*a,e[4]=p*a-u,e[8]=r*l,e[1]=r*f,e[5]=r*h,e[9]=-a,e[2]=u*a-p,e[6]=x+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d-x*a,e[4]=-r*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*h,e[9]=x-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,u=r*f,p=a*h,x=a*f;e[0]=c*h,e[4]=p*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,u=r*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){const d=r*c,u=r*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=r*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vd,t,Wd)}lookAt(t,e,n){const s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Ji.crossVectors(n,In),Ji.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ji.crossVectors(n,In)),Ji.normalize(),Er.crossVectors(In,Ji),s[0]=Ji.x,s[4]=Er.x,s[8]=In.x,s[1]=Ji.y,s[5]=Er.y,s[9]=In.y,s[2]=Ji.z,s[6]=Er.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],v=n[7],y=n[11],S=n[15],w=s[0],M=s[4],b=s[8],E=s[12],A=s[1],T=s[5],C=s[9],L=s[13],D=s[2],N=s[6],H=s[10],z=s[14],K=s[3],W=s[7],X=s[11],G=s[15];return o[0]=r*w+a*A+c*D+l*K,o[4]=r*M+a*T+c*N+l*W,o[8]=r*b+a*C+c*H+l*X,o[12]=r*E+a*L+c*z+l*G,o[1]=h*w+f*A+d*D+u*K,o[5]=h*M+f*T+d*N+u*W,o[9]=h*b+f*C+d*H+u*X,o[13]=h*E+f*L+d*z+u*G,o[2]=p*w+x*A+m*D+g*K,o[6]=p*M+x*T+m*N+g*W,o[10]=p*b+x*C+m*H+g*X,o[14]=p*E+x*L+m*z+g*G,o[3]=_*w+v*A+y*D+S*K,o[7]=_*M+v*T+y*N+S*W,o[11]=_*b+v*C+y*H+S*X,o[15]=_*E+v*L+y*z+S*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=c*u-l*d,v=a*u-l*f,y=a*d-c*f,S=r*u-l*h,w=r*d-c*h,M=r*f-a*h;return e*(x*_-m*v+g*y)-n*(p*_-m*S+g*w)+s*(p*v-x*S+g*M)-o*(p*y-x*w+m*M)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[1],r=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-a*l)-n*(o*h-a*c)+s*(o*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*a-n*r,v=e*c-s*r,y=e*l-o*r,S=n*c-s*a,w=n*l-o*a,M=s*l-o*c,b=h*x-f*p,E=h*m-d*p,A=h*g-u*p,T=f*m-d*x,C=f*g-u*x,L=d*g-u*m,D=_*L-v*C+y*T+S*A-w*E+M*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/D;return t[0]=(a*L-c*C+l*T)*N,t[1]=(s*C-n*L-o*T)*N,t[2]=(x*M-m*w+g*S)*N,t[3]=(d*w-f*M-u*S)*N,t[4]=(c*A-r*L-l*E)*N,t[5]=(e*L-s*A+o*E)*N,t[6]=(m*y-p*M-g*v)*N,t[7]=(h*M-d*y+u*v)*N,t[8]=(r*C-a*A+l*b)*N,t[9]=(n*A-e*C-o*b)*N,t[10]=(p*w-x*y+g*_)*N,t[11]=(f*y-h*w-u*_)*N,t[12]=(a*E-r*T-c*b)*N,t[13]=(e*T-n*E+s*b)*N,t[14]=(x*v-p*S-m*_)*N,t[15]=(h*S-f*v+d*_)*N,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,f=a+a,d=o*l,u=o*h,p=o*f,x=r*h,m=r*f,g=a*f,_=c*l,v=c*h,y=c*f,S=n.x,w=n.y,M=n.z;return s[0]=(1-(x+g))*S,s[1]=(u+y)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(d+g))*w,s[6]=(m+_)*w,s[7]=0,s[8]=(p+v)*M,s[9]=(m-_)*M,s[10]=(1-(d+x))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let r=Vs.set(s[0],s[1],s[2]).length();const a=Vs.set(s[4],s[5],s[6]).length(),c=Vs.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Jn.copy(this);const l=1/r,h=1/a,f=1/c;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,e.setFromRotationMatrix(Jn),n.x=r,n.y=a,n.z=c,this}makePerspective(t,e,n,s,o,r,a=si,c=!1){const l=this.elements,h=2*o/(e-t),f=2*o/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let p,x;if(c)p=o/(r-o),x=r*o/(r-o);else if(a===si)p=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===rr)p=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=si,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s);let p,x;if(c)p=1/(r-o),x=r/(r-o);else if(a===si)p=-2/(r-o),x=-(r+o)/(r-o);else if(a===rr)p=-1/(r-o),x=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oa.prototype.isMatrix4=!0;let _e=Oa;const Vs=new U,Jn=new _e,Vd=new U(0,0,0),Wd=new U(1,1,1),Ji=new U,Er=new U,In=new U,V0=new _e,W0=new Ei;class us{constructor(t=0,e=0,n=0,s=us.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return V0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(V0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return W0.setFromEuler(this),this.setFromQuaternion(W0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}us.DEFAULT_ORDER="XYZ";class s0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Xd=0;const X0=new U,Ws=new Ei,Di=new _e,Tr=new U,Ao=new U,qd=new U,Yd=new Ei,q0=new U(1,0,0),Y0=new U(0,1,0),Z0=new U(0,0,1),$0={type:"added"},Zd={type:"removed"},Xs={type:"childadded",child:null},fl={type:"childremoved",child:null};class Ke extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();const t=new U,e=new us,n=new Ei,s=new U(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new ne}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new s0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(q0,t)}rotateY(t){return this.rotateOnAxis(Y0,t)}rotateZ(t){return this.rotateOnAxis(Z0,t)}translateOnAxis(t,e){return X0.copy(t).applyQuaternion(this.quaternion),this.position.add(X0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(q0,t)}translateY(t){return this.translateOnAxis(Y0,t)}translateZ(t){return this.translateOnAxis(Z0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ao,Tr,this.up):Di.lookAt(Tr,Ao,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Di),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($0),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zd),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($0),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*s,o[13]+=n-o[1]*e-o[5]*n-o[9]*s,o[14]+=s-o[2]*e-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ke.DEFAULT_UP=new U(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Gi extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $d={type:"move"};class ul{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($d)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Gi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=t0(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=dl(r,o,t+1/3),this.g=dl(r,o,t),this.b=dl(r,o,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function n(o){o!==void 0&&parseFloat(o)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){const n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=go(t.r),this.g=go(t.g),this.b=go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return xe.workingToColorSpace(mn.copy(this),t),Math.round(ae(mn.r*255,0,255))*65536+Math.round(ae(mn.g*255,0,255))*256+Math.round(ae(mn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(mn.copy(this),e);const n=mn.r,s=mn.g,o=mn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const f=r-a;switch(l=h<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=gn){xe.workingToColorSpace(mn.copy(this),t);const e=mn.r,n=mn.g,s=mn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(Ar);const n=Qo(ji.h,Ar.h,e),s=Qo(ji.s,Ar.s,e),o=Qo(ji.l,Ar.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Qt;Qt.NAMES=Df;class o0{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new o0(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Lf extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const jn=new U,Li=new U,pl=new U,Ii=new U,qs=new U,Ys=new U,K0=new U,ml=new U,gl=new U,xl=new U,_l=new Ge,vl=new Ge,Ml=new Ge;class Yn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){jn.subVectors(s,e),Li.subVectors(n,e),pl.subVectors(t,e);const r=jn.dot(jn),a=jn.dot(Li),c=jn.dot(pl),l=Li.dot(Li),h=Li.dot(pl),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,p=(r*h-a*c)*d;return o.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ii.x),c.addScaledVector(r,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return _l.setScalar(0),vl.setScalar(0),Ml.setScalar(0),_l.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,n),Ml.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(_l,o.x),r.addScaledVector(vl,o.y),r.addScaledVector(Ml,o.z),r}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Li.subVectors(t,e),jn.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),jn.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;qs.subVectors(s,n),Ys.subVectors(o,n),ml.subVectors(t,n);const c=qs.dot(ml),l=Ys.dot(ml);if(c<=0&&l<=0)return e.copy(n);gl.subVectors(t,s);const h=qs.dot(gl),f=Ys.dot(gl);if(h>=0&&f<=h)return e.copy(s);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),e.copy(n).addScaledVector(qs,r);xl.subVectors(t,o);const u=qs.dot(xl),p=Ys.dot(xl);if(p>=0&&u<=p)return e.copy(o);const x=u*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ys,a);const m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return K0.subVectors(o,s),a=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(K0,a);const g=1/(m+x+d);return r=x*g,a=d*g,e.copy(n).addScaledVector(qs,r).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ci{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Qn):Qn.fromBufferAttribute(o,r),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ro),Pr.subVectors(this.max,Ro),Zs.subVectors(t.a,Ro),$s.subVectors(t.b,Ro),Ks.subVectors(t.c,Ro),Qi.subVectors($s,Zs),ts.subVectors(Ks,$s),_s.subVectors(Zs,Ks);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-_s.z,_s.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,_s.z,0,-_s.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-_s.y,_s.x,0];return!yl(e,Zs,$s,Ks,Pr)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,Zs,$s,Ks,Pr))?!1:(Cr.crossVectors(Qi,ts),e=[Cr.x,Cr.y,Cr.z],yl(e,Zs,$s,Ks,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ni=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,Rr=new ci,Zs=new U,$s=new U,Ks=new U,Qi=new U,ts=new U,_s=new U,Ro=new U,Pr=new U,Cr=new U,vs=new U;function yl(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){vs.fromArray(i,o);const a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),c=t.dot(vs),l=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Ye=new U,Dr=new mt;let Kd=0;class ri extends ps{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=t!==void 0?Ba(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):e0(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):n0(t,this.array)}}class If extends ri{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nf extends ri{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fe extends ri{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Jd=new ci,Po=new U,Sl=new U;class bo{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Jd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);const e=Po.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(Sl)),this.expandByPoint(Po.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let jd=0;const Vn=new _e,bl=new Ke,Js=new U,Nn=new ci,Co=new ci,rn=new U;class We extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_d(t)?Nf:If)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ne().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Nn.min,Co.min),Nn.expandByPoint(rn),rn.addVectors(Nn.max,Co.max),Nn.expandByPoint(rn)):(Nn.expandByPoint(Co.min),Nn.expandByPoint(Co.max))}Nn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)rn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(Js.fromBufferAttribute(t,l),rn.add(Js)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new ri(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));const a=[],c=[],l=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new U,c[E]=new U;const h=new U,f=new U,d=new U,u=new mt,p=new mt,x=new mt,m=new U,g=new U;function _(E,A,T){l[E]=l[A]=l[T]=1,h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,T),u.fromBufferAttribute(o,E),p.fromBufferAttribute(o,A),x.fromBufferAttribute(o,T),f.sub(h),d.sub(h),p.sub(u),x.sub(u);const C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(C),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(C),a[E].add(m),a[A].add(m),a[T].add(m),c[E].add(g),c[A].add(g),c[T].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,A=v.length;E<A;++E){const T=v[E],C=T.start,L=T.count;for(let D=C,N=C+L;D<N;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new U,S=new U,w=new U,M=new U;function b(E){w.fromBufferAttribute(s,E),M.copy(w);const A=a[E];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(M,A);const C=S.dot(c[E])<0?-1:1;r.setXYZW(E,y.x,y.y,y.z,C)}for(let E=0,A=n.count;E<A;++E)l[E]&&b(E);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ri(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new U,o=new U,r=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(t)for(let d=0,u=t.count;d<u;d+=3){const p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,m),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let g=0;g<h;g++)d[p++]=l[u++]}return new ri(d,h,f)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new We,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],f=o[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Af,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=J0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=J0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function J0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const vn=new U;class Ra{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ba(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ri(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ra(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):e0(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):n0(t,this.data.array)}}const wl=new U,tp=new U,ep=new ne;class Oi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=wl.subVectors(n,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(wl),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ep.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let np=0;class Zi extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Jo,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pf,this.blendDst=mf,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Uf extends Zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let js;const Do=new U,Qs=new U,to=new U,eo=new mt,Lo=new mt,zf=new _e,Lr=new U,Io=new U,Ir=new U,j0=new mt,El=new mt,Q0=new mt;class ip extends Ke{constructor(t=new Uf){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new We;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qd(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Ra(n,3,0,!1)),js.setAttribute("uv",new Ra(n,2,3,!1))}this.geometry=js,this.material=t,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-to.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Nr(Lr.set(-.5,-.5,0),to,r,Qs,s,o),Nr(Io.set(.5,-.5,0),to,r,Qs,s,o),Nr(Ir.set(.5,.5,0),to,r,Qs,s,o),j0.set(0,0),El.set(1,0),Q0.set(1,1);let a=t.ray.intersectTriangle(Lr,Io,Ir,!1,Do);if(a===null&&(Nr(Io.set(-.5,.5,0),to,r,Qs,s,o),El.set(0,1),a=t.ray.intersectTriangle(Lr,Ir,Io,!1,Do),a===null))return;const c=t.ray.origin.distanceTo(Do);c<t.near||c>t.far||e.push({distance:c,point:Do.clone(),uv:Yn.getInterpolation(Do,Lr,Io,Ir,j0,El,Q0,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Nr(i,t,e,n,s,o){eo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Lo.x=o*eo.x-s*eo.y,Lo.y=s*eo.x+o*eo.y):Lo.copy(eo),i.copy(t),i.x+=Lo.x,i.y+=Lo.y,i.applyMatrix4(zf)}const Ui=new U,Tl=new U,Ur=new U,zr=new U;class ka{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tl.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),zr.copy(this.origin).sub(Tl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ur),a=zr.dot(this.direction),c=-zr.dot(Ur),l=zr.lengthSq(),h=Math.abs(1-r*r);let f,d,u,p;if(h>0)if(f=r*c-a,d=r*a-c,p=o*h,f>=0)if(d>=-p)if(d<=p){const x=1/h;f*=x,d*=x,u=f*(f+r*d+2*a)+d*(r*f+d+2*c)+l}else d=o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d=-o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-r*o+a)),d=f>0?-o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-o,-c),o),u=d*(d+2*c)+l):(f=Math.max(0,-(r*o+a)),d=f>0?o:Math.min(Math.max(-o,-c),o),u=-f*f+d*(d+2*c)+l);else d=r>0?-o:o,f=Math.max(0,-(r*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Tl).addScaledVector(Ur,d),u}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);const n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,o){const r=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-r.x,d=t.y-r.y,u=t.z-r.z,p=e.x-r.x,x=e.y-r.y,m=e.z-r.z,g=n.x-r.x,_=n.y-r.y,v=n.z-r.z,y=Math.abs(c),S=Math.abs(l),w=Math.abs(h);let M,b,E,A,T,C,L,D,N,H,z,K;if(y>=S&&y>=w?(E=c,C=f,N=p,K=g,c>=0?(M=l,b=h,A=d,T=u,L=x,D=m,H=_,z=v):(M=h,b=l,A=u,T=d,L=m,D=x,H=v,z=_)):S>=w?(E=l,C=d,N=x,K=_,l>=0?(M=h,b=c,A=u,T=f,L=m,D=p,H=v,z=g):(M=c,b=h,A=f,T=u,L=p,D=m,H=g,z=v)):(E=h,C=u,N=m,K=v,h>=0?(M=c,b=l,A=f,T=d,L=p,D=x,H=g,z=_):(M=l,b=c,A=d,T=f,L=x,D=p,H=_,z=g)),E===0)return null;const W=M/E,X=b/E,G=1/E,it=A-W*C,ct=T-X*C,V=L-W*N,lt=D-X*N,_t=H-W*K,ut=z-X*K,J=_t*lt-ut*V,xt=it*ut-ct*_t,Ft=V*ct-lt*it;if(s){if(J<0||xt<0||Ft<0)return null}else if((J<0||xt<0||Ft<0)&&(J>0||xt>0||Ft>0))return null;const yt=J+xt+Ft;if(yt===0)return null;const j=G*(J*C+xt*N+Ft*K);return(yt>0?j<0:j>0)?null:this.at(j/yt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Of extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const th=new _e,Ms=new ka,Or=new bo,eh=new U,Fr=new U,Br=new U,kr=new U,Al=new U,Hr=new U,nh=new U,Gr=new U;class Be extends Ke{constructor(t=new We,e=new Of){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Hr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],f=o[c];h!==0&&(Al.fromBufferAttribute(f,t),r?Hr.addScaledVector(Al,h):Hr.addScaledVector(Al.sub(e),h))}e.add(Hr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(o),Ms.copy(t.ray).recast(t.near),!(Or.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Or,eh)===null||Ms.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(o).invert(),Ms.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,d=o.groups,u=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const m=d[p],g=r[m.materialIndex],_=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,S=v;y<S;y+=3){const w=a.getX(y),M=a.getX(y+1),b=a.getX(y+2);s=Vr(this,g,t,n,l,h,f,w,M,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){const _=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Vr(this,r,t,n,l,h,f,_,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const m=d[p],g=r[m.materialIndex],_=Math.max(m.start,u.start),v=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,S=v;y<S;y+=3){const w=y,M=y+1,b=y+2;s=Vr(this,g,t,n,l,h,f,w,M,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const p=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=p,g=x;m<g;m+=3){const _=m,v=m+1,y=m+2;s=Vr(this,r,t,n,l,h,f,_,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function sp(i,t,e,n,s,o,r,a){let c;if(t.side===wn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===zs,a),c===null)return null;Gr.copy(a),Gr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Gr);return l<e.near||l>e.far?null:{distance:l,point:Gr.clone(),object:i}}function Vr(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Fr),i.getVertexPosition(c,Br),i.getVertexPosition(l,kr);const h=sp(i,t,e,n,Fr,Br,kr,nh);if(h){const f=new U;Yn.getBarycoord(nh,Fr,Br,kr,f),s&&(h.uv=Yn.getInterpolatedAttribute(s,a,c,l,f,new mt)),o&&(h.uv1=Yn.getInterpolatedAttribute(o,a,c,l,f,new mt)),r&&(h.normal=Yn.getInterpolatedAttribute(r,a,c,l,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new U,materialIndex:0};Yn.getNormal(Fr,Br,kr,d.normal),h.face=d,h.barycoord=f}return h}class Ha extends fn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=tn,h=tn,f,d){super(null,r,a,c,l,h,s,o,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ih extends ri{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const no=new _e,sh=new _e,Wr=[],oh=new ci,op=new _e,No=new Be,Uo=new bo;class Ff extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ih(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,op)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),oh.copy(t.boundingBox).applyMatrix4(no),this.boundingBox.union(oh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,no),Uo.copy(t.boundingSphere).applyMatrix4(no),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),t.ray.intersectsSphere(Uo)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,no),sh.multiplyMatrices(n,no),No.matrixWorld=sh,No.raycast(t,Wr);for(let r=0,a=Wr.length;r<a;r++){const c=Wr[r];c.instanceId=o,c.object=this,e.push(c)}Wr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ih(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,Kc,ni));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;return o[c]=a,o.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ys=new bo,rp=new mt(.5,.5),Xr=new U;class cr{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,o=new Oi,r=new Oi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){const s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],h=o[4],f=o[5],d=o[6],u=o[7],p=o[8],x=o[9],m=o[10],g=o[11],_=o[12],v=o[13],y=o[14],S=o[15];if(s[0].setComponents(l-r,u-h,g-p,S-_).normalize(),s[1].setComponents(l+r,u+h,g+p,S+_).normalize(),s[2].setComponents(l+a,u+f,g+x,S+v).normalize(),s[3].setComponents(l-a,u-f,g-x,S-v).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,u-d,g-m,S-y).normalize();else if(s[4].setComponents(l-c,u-d,g-m,S-y).normalize(),e===si)s[5].setComponents(l+c,u+d,g+m,S+y).normalize();else if(e===rr)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);const e=rp.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Xr.x=s.normal.x>0?t.max.x:t.min.x,Xr.y=s.normal.y>0?t.max.y:t.min.y,Xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const rh=new _e;class r0{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const o=e[s];rh.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new cr),n[s].setFromProjectionMatrix(rh,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new r0().copy(this)}}class Bf extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ah=new _e,Cc=new ka,qr=new bo,Yr=new U;class ap extends Ke{constructor(t=new We,e=new Bf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),qr.radius+=o,t.ray.intersectsSphere(qr)===!1)return;ah.copy(s).invert(),Cc.copy(t.ray).applyMatrix4(ah);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let p=d,x=u;p<x;p++){const m=l.getX(p);Yr.fromBufferAttribute(f,m),lh(Yr,m,c,s,t,e,this)}}else{const d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let p=d,x=u;p<x;p++)Yr.fromBufferAttribute(f,p),lh(Yr,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function lh(i,t,e,n,s,o,r){const a=Cc.distanceSqToPoint(i);if(a<e){const c=new U;Cc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class kf extends fn{constructor(t=[],e=_o,n,s,o,r,a,c,l,h){super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class a0 extends fn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Bs extends fn{constructor(t,e,n=wi,s,o,r,a=tn,c=tn,l,h=fs,f=1){if(h!==fs&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new i0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Hf extends Bs{constructor(t,e=wi,n=_o,s,o,r=tn,a=tn,c,l=fs){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,o,r,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Gf extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class hi extends We{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],f=[];let d=0,u=0;p("z","y","x",-1,-1,n,e,t,r,o,0),p("z","y","x",1,-1,n,e,-t,r,o,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,o,4),p("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2));function p(x,m,g,_,v,y,S,w,M,b,E){const A=y/M,T=S/b,C=y/2,L=S/2,D=w/2,N=M+1,H=b+1;let z=0,K=0;const W=new U;for(let X=0;X<H;X++){const G=X*T-L;for(let it=0;it<N;it++){const ct=it*A-C;W[x]=ct*_,W[m]=G*v,W[g]=D,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),f.push(it/M),f.push(1-X/b),z+=1}}for(let X=0;X<b;X++)for(let G=0;G<M;G++){const it=d+G+N*X,ct=d+G+N*(X+1),V=d+(G+1)+N*(X+1),lt=d+(G+1)+N*X;c.push(it,ct,lt),c.push(ct,V,lt),K+=6}a.addGroup(u,K,E),u+=K,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class l0 extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new U,h=new mt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=n+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new l0(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ti extends We{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],d=[],u=[];let p=0;const x=[],m=n/2;let g=0;_(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(u,2));function _(){const y=new U,S=new U;let w=0;const M=(e-t)/n;for(let b=0;b<=o;b++){const E=[],A=b/o,T=A*(e-t)+t;for(let C=0;C<=s;C++){const L=C/s,D=L*c+a,N=Math.sin(D),H=Math.cos(D);S.x=T*N,S.y=-A*n+m,S.z=T*H,f.push(S.x,S.y,S.z),y.set(N,M,H).normalize(),d.push(y.x,y.y,y.z),u.push(L,1-A),E.push(p++)}x.push(E)}for(let b=0;b<s;b++)for(let E=0;E<o;E++){const A=x[E][b],T=x[E+1][b],C=x[E+1][b+1],L=x[E][b+1];(t>0||E!==0)&&(h.push(A,T,L),w+=3),(e>0||E!==o-1)&&(h.push(T,C,L),w+=3)}l.addGroup(g,w,0),g+=w}function v(y){const S=p,w=new mt,M=new U;let b=0;const E=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,m*A,0),d.push(0,A,0),u.push(.5,.5),p++;const T=p;for(let C=0;C<=s;C++){const D=C/s*c+a,N=Math.cos(D),H=Math.sin(D);M.x=E*H,M.y=m*A,M.z=E*N,f.push(M.x,M.y,M.z),d.push(0,A,0),w.x=N*.5+.5,w.y=H*.5*A+.5,u.push(w.x,w.y),p++}for(let C=0;C<s;C++){const L=S+C,D=T+C;y===!0?h.push(D,D+1,L):h.push(D+1,D,L),b+=3}l.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ri{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,u=(r-h)/d;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new mt:new U);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],o=[],r=[],a=new U,c=new _e;for(let u=0;u<=t;u++){const p=u/t;s[u]=this.getTangentAt(p,new U)}o[0]=new U,r[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(ae(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(c.makeRotationAxis(a,p))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(ae(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(u=-u);for(let p=1;p<=t;p++)o[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class c0 extends Ri{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class lp extends c0{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function h0(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,h,f){let d=(r-o)/l-(a-o)/(l+h)+(a-r)/h,u=(a-r)/h-(c-r)/(h+f)+(c-a)/f;d*=h,u*=h,s(r,a,d,u)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const ch=new U,hh=new U,Rl=new h0,Pl=new h0,Cl=new h0;class yi extends Ri{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%o]:(hh.subVectors(s[0],s[1]).add(s[0]),l=hh);const f=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(ch.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=ch),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Rl.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,x,m),Pl.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,x,m),Cl.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Pl.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Cl.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Rl.calc(c),Pl.calc(c),Cl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function cp(i,t){const e=1-i;return e*e*t}function hp(i,t){return 2*(1-i)*i*t}function fp(i,t){return i*i*t}function tr(i,t,e,n){return cp(i,t)+hp(i,e)+fp(i,n)}function up(i,t){const e=1-i;return e*e*e*t}function dp(i,t){const e=1-i;return 3*e*e*i*t}function pp(i,t){return 3*(1-i)*i*i*t}function mp(i,t){return i*i*i*t}function er(i,t,e,n,s){return up(i,t)+dp(i,e)+pp(i,n)+mp(i,s)}class Vf extends Ri{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(er(t,s.x,o.x,r.x,a.x),er(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gp extends Ri{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(er(t,s.x,o.x,r.x,a.x),er(t,s.y,o.y,r.y,a.y),er(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Wf extends Ri{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xp extends Ri{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xf extends Ri{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(tr(t,s.x,o.x,r.x),tr(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qf extends Ri{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(tr(t,s.x,o.x,r.x),tr(t,s.y,o.y,r.y),tr(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yf extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(fh(a,c.x,l.x,h.x,f.x),fh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new mt().fromArray(s))}return this}}var Pa=Object.freeze({__proto__:null,ArcCurve:lp,CatmullRomCurve3:yi,CubicBezierCurve:Vf,CubicBezierCurve3:gp,EllipseCurve:c0,LineCurve:Wf,LineCurve3:xp,QuadraticBezierCurve:Xf,QuadraticBezierCurve3:qf,SplineCurve:Yf});class _p extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Pa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Dc extends _p{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Wf(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Xf(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Vf(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Yf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new c0(t,e,n,s,o,r,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ga extends Dc{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Dc().fromJSON(s))}return this}}function vp(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=Zf(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,c,l;if(n&&(o=wp(i,t,o,e)),i.length>80*e){a=i[0],c=i[1];let h=a,f=c;for(let d=e;d<s;d+=e){const u=i[d],p=i[d+1];u<a&&(a=u),p<c&&(c=p),u>h&&(h=u),p>f&&(f=p)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return hr(o,r,e,a,c,l,0),r}function Zf(i,t,e,n,s){let o;if(s===Up(i,t,e,n)>0)for(let r=t;r<e;r+=n)o=uh(r/n|0,i[r],i[r+1],o);else for(let r=e-n;r>=t;r-=n)o=uh(r/n|0,i[r],i[r+1],o);return o&&vo(o,o.next)&&(ur(o),o=o.next),o}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vo(e,e.next)||Ve(e.prev,e,e.next)===0)){if(ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hr(i,t,e,n,s,o,r){if(!i)return;!r&&o&&Pp(i,n,s,o);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(o?yp(i,n,s,o):Mp(i)){t.push(c.i,i.i,l.i),ur(i),i=l.next,a=l.next;continue}if(i=l,i===a){r?r===1?(i=Sp(ks(i),t),hr(i,t,e,n,s,o,2)):r===2&&bp(i,t,e,n,s,o):hr(ks(i),t,e,n,s,o,1);break}}}function Mp(i){const t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,o,r),f=Math.min(a,c,l),d=Math.max(s,o,r),u=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Xo(s,a,o,c,r,l,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function yp(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Ve(s,o,r)>=0)return!1;const a=s.x,c=o.x,l=r.x,h=s.y,f=o.y,d=r.y,u=Math.min(a,c,l),p=Math.min(h,f,d),x=Math.max(a,c,l),m=Math.max(h,f,d),g=Lc(u,p,t,e,n),_=Lc(x,m,t,e,n);let v=i.prevZ,y=i.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==r&&Xo(a,h,c,f,l,d,v.x,v.y)&&Ve(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=u&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==r&&Xo(a,h,c,f,l,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=u&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==r&&Xo(a,h,c,f,l,d,v.x,v.y)&&Ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=u&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==r&&Xo(a,h,c,f,l,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Sp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!vo(n,s)&&Kf(n,e,e.next,s)&&fr(n,s)&&fr(s,n)&&(t.push(n.i,e.i,s.i),ur(e),ur(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function bp(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Lp(r,a)){let c=Jf(r,a);r=ks(r,r.next),c=ks(c,c.next),hr(r,t,e,n,s,o,0),hr(c,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function wp(i,t,e,n){const s=[];for(let o=0,r=t.length;o<r;o++){const a=t[o]*n,c=o<r-1?t[o+1]*n:i.length,l=Zf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Dp(l))}s.sort(Ep);for(let o=0;o<s.length;o++)e=Tp(s[o],e);return e}function Ep(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Tp(i,t){const e=Ap(i,t);if(!e)return t;const n=Jf(e,i);return ks(n,n.next),ks(e,e.next)}function Ap(i,t){let e=t;const n=i.x,s=i.y;let o=-1/0,r;if(vo(i,e))return e;do{if(vo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>o&&(o=f,r=e.x<e.next.x?e:e.next,f===n))return r}e=e.next}while(e!==t);if(!r)return null;const a=r,c=r.x,l=r.y;let h=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&$f(s<l?n:o,s,c,l,s<l?o:n,s,e.x,e.y)){const f=Math.abs(s-e.y)/(n-e.x);fr(e,i)&&(f<h||f===h&&(e.x>r.x||e.x===r.x&&Rp(r,e)))&&(r=e,h=f)}e=e.next}while(e!==a);return r}function Rp(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function Pp(i,t,e,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cp(s)}function Cp(i){let t,e=1;do{let n=i,s;i=null;let o=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(s=n,n=n.nextZ,a--):(s=r,r=r.nextZ,c--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=r}o.nextZ=null,e*=2}while(t>1);return i}function Lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $f(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function Xo(i,t,e,n,s,o,r,a){return!(i===r&&t===a)&&$f(i,t,e,n,s,o,r,a)}function Lp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ip(i,t)&&(fr(i,t)&&fr(t,i)&&Np(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||vo(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vo(i,t){return i.x===t.x&&i.y===t.y}function Kf(i,t,e,n){const s=$r(Ve(i,t,e)),o=$r(Ve(i,t,n)),r=$r(Ve(e,n,i)),a=$r(Ve(e,n,t));return!!(s!==o&&r!==a||s===0&&Zr(i,e,t)||o===0&&Zr(i,n,t)||r===0&&Zr(e,i,n)||a===0&&Zr(e,t,n))}function Zr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $r(i){return i>0?1:i<0?-1:0}function Ip(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fr(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function Np(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jf(i,t){const e=Ic(i.i,i.x,i.y),n=Ic(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function uh(i,t,e,n){const s=Ic(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ic(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Up(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class zp{static triangulate(t,e,n=2){return vp(t,e,n)}}class uo{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return uo.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];dh(t),ph(n,t);let r=t.length;e.forEach(dh);for(let c=0;c<e.length;c++)s.push(r),r+=e[c].length,ph(n,e[c]);const a=zp.triangulate(n,s);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}}function dh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ph(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class _r extends We{constructor(t=new Ga([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];r(l)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(o,2)),this.computeVertexNormals();function r(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Op;let v,y=!1,S,w,M,b;if(g){v=g.getSpacedPoints(h),y=!0,d=!1;const Z=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,Z),w=new U,M=new U,b=new U}d||(m=0,u=0,p=0,x=0);const E=a.extractPoints(l);let A=E.shape;const T=E.holes;if(!uo.isClockWise(A)){A=A.reverse();for(let Z=0,ot=T.length;Z<ot;Z++){const tt=T[Z];uo.isClockWise(tt)&&(T[Z]=tt.reverse())}}function L(Z){const tt=10000000000000001e-36;let dt=Z[0];for(let pt=1;pt<=Z.length;pt++){const Bt=pt%Z.length,It=Z[Bt],Ot=It.x-dt.x,Xt=It.y-dt.y,se=Ot*Ot+Xt*Xt,F=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(dt.x),Math.abs(dt.y)),Ie=tt*F*F;if(se<=Ie){Z.splice(Bt,1),pt--;continue}dt=It}}L(A),T.forEach(L);const D=T.length,N=A;for(let Z=0;Z<D;Z++){const ot=T[Z];A=A.concat(ot)}function H(Z,ot,tt){return ot||ve("ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ot,tt)}const z=A.length;function K(Z,ot,tt){let dt,pt,Bt;const It=Z.x-ot.x,Ot=Z.y-ot.y,Xt=tt.x-Z.x,se=tt.y-Z.y,F=It*It+Ot*Ot,Ie=It*se-Ot*Xt;if(Math.abs(Ie)>Number.EPSILON){const Jt=Math.sqrt(F),be=Math.sqrt(Xt*Xt+se*se),At=ot.x-Ot/Jt,De=ot.y+It/Jt,Wt=tt.x-se/be,$t=tt.y+Xt/be,I=((Wt-At)*se-($t-De)*Xt)/(It*se-Ot*Xt);dt=At+It*I-Z.x,pt=De+Ot*I-Z.y;const R=dt*dt+pt*pt;if(R<=2)return new mt(dt,pt);Bt=Math.sqrt(R/2)}else{let Jt=!1;It>Number.EPSILON?Xt>Number.EPSILON&&(Jt=!0):It<-Number.EPSILON?Xt<-Number.EPSILON&&(Jt=!0):Math.sign(Ot)===Math.sign(se)&&(Jt=!0),Jt?(dt=-Ot,pt=It,Bt=Math.sqrt(F)):(dt=It,pt=Ot,Bt=Math.sqrt(F/2))}return new mt(dt/Bt,pt/Bt)}const W=[];for(let Z=0,ot=N.length,tt=ot-1,dt=Z+1;Z<ot;Z++,tt++,dt++)tt===ot&&(tt=0),dt===ot&&(dt=0),W[Z]=K(N[Z],N[tt],N[dt]);const X=[];let G,it=W.concat();for(let Z=0,ot=D;Z<ot;Z++){const tt=T[Z];G=[];for(let dt=0,pt=tt.length,Bt=pt-1,It=dt+1;dt<pt;dt++,Bt++,It++)Bt===pt&&(Bt=0),It===pt&&(It=0),G[dt]=K(tt[dt],tt[Bt],tt[It]);X.push(G),it=it.concat(G)}let ct;if(m===0)ct=uo.triangulateShape(N,T);else{const Z=[],ot=[];for(let tt=0;tt<m;tt++){const dt=tt/m,pt=u*Math.cos(dt*Math.PI/2),Bt=p*Math.sin(dt*Math.PI/2)+x;for(let It=0,Ot=N.length;It<Ot;It++){const Xt=H(N[It],W[It],Bt);xt(Xt.x,Xt.y,-pt),dt===0&&Z.push(Xt)}for(let It=0,Ot=D;It<Ot;It++){const Xt=T[It];G=X[It];const se=[];for(let F=0,Ie=Xt.length;F<Ie;F++){const Jt=H(Xt[F],G[F],Bt);xt(Jt.x,Jt.y,-pt),dt===0&&se.push(Jt)}dt===0&&ot.push(se)}}ct=uo.triangulateShape(Z,ot)}const V=ct.length,lt=p+x;for(let Z=0;Z<z;Z++){const ot=d?H(A[Z],it[Z],lt):A[Z];y?(M.copy(S.normals[0]).multiplyScalar(ot.x),w.copy(S.binormals[0]).multiplyScalar(ot.y),b.copy(v[0]).add(M).add(w),xt(b.x,b.y,b.z)):xt(ot.x,ot.y,0)}for(let Z=1;Z<=h;Z++)for(let ot=0;ot<z;ot++){const tt=d?H(A[ot],it[ot],lt):A[ot];y?(M.copy(S.normals[Z]).multiplyScalar(tt.x),w.copy(S.binormals[Z]).multiplyScalar(tt.y),b.copy(v[Z]).add(M).add(w),xt(b.x,b.y,b.z)):xt(tt.x,tt.y,f/h*Z)}for(let Z=m-1;Z>=0;Z--){const ot=Z/m,tt=u*Math.cos(ot*Math.PI/2),dt=p*Math.sin(ot*Math.PI/2)+x;for(let pt=0,Bt=N.length;pt<Bt;pt++){const It=H(N[pt],W[pt],dt);xt(It.x,It.y,f+tt)}for(let pt=0,Bt=T.length;pt<Bt;pt++){const It=T[pt];G=X[pt];for(let Ot=0,Xt=It.length;Ot<Xt;Ot++){const se=H(It[Ot],G[Ot],dt);y?xt(se.x,se.y+v[h-1].y,v[h-1].x+tt):xt(se.x,se.y,f+tt)}}}_t(),ut();function _t(){const Z=s.length/3;if(d){let ot=0,tt=z*ot;for(let dt=0;dt<V;dt++){const pt=ct[dt];Ft(pt[2]+tt,pt[1]+tt,pt[0]+tt)}ot=h+m*2,tt=z*ot;for(let dt=0;dt<V;dt++){const pt=ct[dt];Ft(pt[0]+tt,pt[1]+tt,pt[2]+tt)}}else{for(let ot=0;ot<V;ot++){const tt=ct[ot];Ft(tt[2],tt[1],tt[0])}for(let ot=0;ot<V;ot++){const tt=ct[ot];Ft(tt[0]+z*h,tt[1]+z*h,tt[2]+z*h)}}n.addGroup(Z,s.length/3-Z,0)}function ut(){const Z=s.length/3;let ot=0;J(N,ot),ot+=N.length;for(let tt=0,dt=T.length;tt<dt;tt++){const pt=T[tt];J(pt,ot),ot+=pt.length}n.addGroup(Z,s.length/3-Z,1)}function J(Z,ot){let tt=Z.length;for(;--tt>=0;){const dt=tt;let pt=tt-1;pt<0&&(pt=Z.length-1);for(let Bt=0,It=h+m*2;Bt<It;Bt++){const Ot=z*Bt,Xt=z*(Bt+1),se=ot+dt+Ot,F=ot+pt+Ot,Ie=ot+pt+Xt,Jt=ot+dt+Xt;yt(se,F,Ie,Jt)}}}function xt(Z,ot,tt){c.push(Z),c.push(ot),c.push(tt)}function Ft(Z,ot,tt){j(Z),j(ot),j(tt);const dt=s.length/3,pt=_.generateTopUV(n,s,dt-3,dt-2,dt-1);rt(pt[0]),rt(pt[1]),rt(pt[2])}function yt(Z,ot,tt,dt){j(Z),j(ot),j(dt),j(ot),j(tt),j(dt);const pt=s.length/3,Bt=_.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);rt(Bt[0]),rt(Bt[1]),rt(Bt[3]),rt(Bt[1]),rt(Bt[2]),rt(Bt[3])}function j(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function rt(Z){o.push(Z.x),o.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fp(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pa[s.type]().fromJSON(s)),new _r(n,t.options)}}const Op={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new mt(o,r),new mt(a,c),new mt(l,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],x=t[o*3],m=t[o*3+1],g=t[o*3+2];return Math.abs(a-h)<Math.abs(r-l)?[new mt(r,1-c),new mt(l,1-f),new mt(d,1-p),new mt(x,1-g)]:[new mt(a,1-c),new mt(h,1-f),new mt(u,1-p),new mt(m,1-g)]}};function Fp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Va extends We{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],h=1/e,f=new U,d=new mt,u=new U,p=new U,x=new U;let m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,u.x=g*1,u.y=-m,u.z=g*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(p)}for(let _=0;_<=e;_++){const v=n+_*h*s,y=Math.sin(v),S=Math.cos(v);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*y,f.y=t[w].y,f.z=t[w].x*S,r.push(f.x,f.y,f.z),d.x=_/e,d.y=w/(t.length-1),a.push(d.x,d.y);const M=c[3*w+0]*y,b=c[3*w+1],E=c[3*w+0]*S;l.push(M,b,E)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){const y=v+_*t.length,S=y,w=y+t.length,M=y+t.length+1,b=y+1;o.push(S,w,b),o.push(M,b,w)}this.setIndex(o),this.setAttribute("position",new fe(r,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Va(t.points,t.segments,t.phiStart,t.phiLength)}}class li extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],p=[],x=[],m=[];for(let g=0;g<h;g++){const _=g*d-r;for(let v=0;v<l;v++){const y=v*f-o;p.push(y,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){const v=_+l*g,y=_+l*(g+1),S=_+1+l*(g+1),w=_+1+l*g;u.push(v,y,w),u.push(y,S,w)}this.setIndex(u),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pi extends We{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],f=new U,d=new U,u=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){const _=[],v=g/n,y=r+v*a,S=t*Math.cos(y),w=Math.sqrt(t*t-S*S);let M=0;g===0&&r===0?M=.5/e:g===n&&c===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const E=b/e,A=s+E*o;f.x=-w*Math.cos(A),f.y=S,f.z=w*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(E+M,1-v),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const v=h[g][_+1],y=h[g][_],S=h[g+1][_],w=h[g+1][_+1];(g!==0||r>0)&&u.push(v,y,w),(g!==n-1||c<Math.PI)&&u.push(y,S,w)}this.setIndex(u),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wa extends We{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2,r=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o,thetaStart:r,thetaLength:a},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],f=[],d=new U,u=new U,p=new U;for(let x=0;x<=n;x++){const m=r+x/n*a;for(let g=0;g<=s;g++){const _=g/s*o;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),l.push(u.x,u.y,u.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){const g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,_,y),c.push(_,v,y)}this.setIndex(c),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Rs extends We{constructor(t=new qf(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new U,c=new U,l=new mt;let h=new U;const f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(u,2));function x(){for(let v=0;v<e;v++)m(v);m(o===!1?e:0),_(),g()}function m(v){h=t.getPointAt(v/e,h);const y=r.normals[v],S=r.binormals[v];for(let w=0;w<=s;w++){const M=w/s*Math.PI*2,b=Math.sin(M),E=-Math.cos(M);c.x=E*y.x+b*S.x,c.y=E*y.y+b*S.y,c.z=E*y.z+b*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){const S=(s+1)*(v-1)+(y-1),w=(s+1)*v+(y-1),M=(s+1)*v+y,b=(s+1)*(v-1)+y;p.push(S,w,b),p.push(w,M,b)}}function _(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)l.x=v/e,l.y=y/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Rs(new Pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Bp extends Zi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Mo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(mh(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(mh(s[0])){const o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][n]=o}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Mn(i){const t={};for(let e=0;e<i.length;e++){const n=Mo(i[e]);for(const s in n)t[s]=n[s]}return t}function mh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Fi={clone:Mo,merge:Mn};var Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mo(t.uniforms),this.uniformsGroups=kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Qf extends bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ae extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vp extends Zi{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class tu extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wp extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Dl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(gh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!gh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gh(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Xp{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const qp=new Xp;class f0{constructor(t){this.manager=t!==void 0?t:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}f0.DEFAULT_MATERIAL_NAME="__DEFAULT";const io=new WeakMap;class Yp extends f0{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Dl.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0);else{let f=io.get(r);f===void 0&&(f=[],io.set(r,f)),f.push({onLoad:e,onError:s})}return r}const a=ar("img");function c(){h(),e&&e(this);const f=io.get(this)||[];for(let d=0;d<f.length;d++){const u=f[d];u.onLoad&&u.onLoad(this)}io.delete(this),o.manager.itemEnd(t)}function l(f){h(),s&&s(f),Dl.remove(`image:${t}`);const d=io.get(this)||[];for(let u=0;u<d.length;u++){const p=d[u];p.onError&&p.onError(f)}io.delete(this),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Dl.add(`image:${t}`,a),o.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class Zp extends f0{constructor(t){super(t)}load(t,e,n,s){const o=new fn,r=new Yp(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class u0 extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class $p extends u0{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ll=new _e,xh=new U,_h=new U;class eu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(xh),_h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_h),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth);const o=this._frameExtents,r=s?s.z/o.x:1,a=s?s.w/o.y:1,c=s?s.x/o.x:0,l=s?s.y/o.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kr=new U,Jr=new Ei,fi=new U;class nu extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kr,Jr,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Jr,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Kr,Jr,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kr,Jr,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const es=new U,vh=new mt,Mh=new mt;class qn extends nu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,vh,Mh),e.subVectors(Mh,vh)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Kp extends eu{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class yo extends u0{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Xa extends nu{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Jp extends eu{constructor(){super(new Xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jp extends u0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Jp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const so=-90,oo=1;class Ca extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(so,oo,t,e);s.layers=this.layers,this.add(s);const o=new qn(so,oo,t,e);o.layers=this.layers,this.add(o);const r=new qn(so,oo,t,e);r.layers=this.layers,this.add(r);const a=new qn(so,oo,t,e);a.layers=this.layers,this.add(a);const c=new qn(so,oo,t,e);c.layers=this.layers,this.add(c);const l=new qn(so,oo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Qp extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class tm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=em.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function em(){this._document.hidden===!1&&this.reset()}const yh=new _e;class nm{constructor(t,e,n=0,s=1/0){this.ray=new ka(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new s0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yh),this}intersectObject(t,e=!0,n=[]){return Nc(t,this,n,e),n.sort(Sh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Nc(t[s],this,n,e);return n.sort(Sh),n}}function Sh(i,t){return i.distance-t.distance}function Nc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Nc(o[r],t,e,!0)}}class bh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class im extends ps{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function wh(i,t,e,n){const s=sm(n);switch(e){case Sf:return i*t;case Kc:return i*t/s.components*s.byteLength;case Jc:return i*t/s.components*s.byteLength;case Fs:return i*t*2/s.components*s.byteLength;case jc:return i*t*2/s.components*s.byteLength;case bf:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case Qc:return i*t*4/s.components*s.byteLength;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(i,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(i,8)*Math.max(t,8)/2;case sc:case oc:case ac:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rc:case Sa:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wc:case Ec:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ba:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sm(i){switch(i){case Rn:case _f:return{byteLength:1,components:1};case or:case vf:case Ln:return{byteLength:2,components:1};case Zc:case $c:return{byteLength:2,components:4};case wi:case Yc:case ni:return{byteLength:4,components:1};case Mf:case yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kc}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kc);function iu(){let i=null,t=!1,e=null,n=null;function s(o,r){n=i.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function om(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){const p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){const x=f[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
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
#endif`,i1=`uniform sampler2D dfgLUT;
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
}`,s1=`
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v1=`#if defined( USE_MORPHCOLORS )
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
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`#ifdef USE_MORPHTARGETS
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
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W1=`float getShadowMask() {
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
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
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
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform float backgroundBlurriness;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,pg=`#define DISTANCE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:fm,aomap_fragment:um,aomap_pars_fragment:dm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:xm,bsdfs:_m,iridescence_fragment:vm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:wm,color_fragment:Em,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Rm,common:Pm,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Lm,emissivemap_fragment:Im,emissivemap_pars_fragment:Nm,colorspace_fragment:Um,colorspace_pars_fragment:zm,envmap_fragment:Om,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Bm,envmap_pars_vertex:km,envmap_physical_pars_fragment:Jm,envmap_vertex:Hm,fog_vertex:Gm,fog_pars_vertex:Vm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:$m,lights_pars_begin:Km,lights_toon_fragment:jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:t1,lights_phong_pars_fragment:e1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:o1,lights_fragment_end:r1,lightprobes_pars_fragment:a1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:f1,map_fragment:u1,map_pars_fragment:d1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:x1,morphinstance_vertex:_1,morphcolor_vertex:v1,morphnormal_vertex:M1,morphtarget_pars_vertex:y1,morphtarget_vertex:S1,normal_fragment_begin:b1,normal_fragment_maps:w1,normal_pars_fragment:E1,normal_pars_vertex:T1,normal_vertex:A1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:C1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:L1,opaque_fragment:I1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:z1,dithering_fragment:O1,dithering_pars_fragment:F1,roughnessmap_fragment:B1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:H1,shadowmap_pars_vertex:G1,shadowmap_vertex:V1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:q1,skinning_vertex:Y1,skinnormal_vertex:Z1,specularmap_fragment:$1,specularmap_pars_fragment:K1,tonemapping_fragment:J1,tonemapping_pars_fragment:j1,transmission_fragment:Q1,transmission_pars_fragment:tg,uv_pars_fragment:eg,uv_pars_vertex:ng,uv_vertex:ig,worldpos_vertex:sg,background_vert:og,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:lg,cube_vert:cg,cube_frag:hg,depth_vert:fg,depth_frag:ug,distance_vert:dg,distance_frag:pg,equirect_vert:mg,equirect_frag:gg,linedashed_vert:xg,linedashed_frag:_g,meshbasic_vert:vg,meshbasic_frag:Mg,meshlambert_vert:yg,meshlambert_frag:Sg,meshmatcap_vert:bg,meshmatcap_frag:wg,meshnormal_vert:Eg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Rg,meshphysical_vert:Pg,meshphysical_frag:Cg,meshtoon_vert:Dg,meshtoon_frag:Lg,points_vert:Ig,points_frag:Ng,shadow_vert:Ug,shadow_frag:zg,sprite_vert:Og,sprite_frag:Fg},Ut={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},xi={basic:{uniforms:Mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Mn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Mn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Mn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Mn([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Mn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Mn([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Mn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Mn([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Mn([Ut.common,Ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Mn([Ut.lights,Ut.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};xi.physical={uniforms:Mn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const jr={r:0,b:0,g:0},Bg=new _e,su=new ne;su.set(-1,0,0,0,1,0,0,0,1);function kg(i,t,e,n,s,o){const r=new Qt(0);let a=s===!0?0:1,c,l,h=null,f=0,d=null;function u(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){const y=_.backgroundBlurriness>0;v=t.get(v,y)}return v}function p(_){let v=!1;const y=u(_);y===null?m(r,a):y&&y.isColor&&(m(y,1),v=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){const y=u(v);y&&y.isCubeTexture?(l===void 0&&(l=new Be(new hi(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Mo(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(su),l.material.toneMapped=xe.getTransfer(y.colorSpace)!==Re,(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Be(new li(2,2),new bn({name:"BackgroundMaterial",uniforms:Mo(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=xe.getTransfer(y.colorSpace)!==Re,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,v){_.getRGB(jr,jf(i)),e.buffers.color.setClear(jr.r,jr.g,jr.b,v,o)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(_,v=1){r.set(_),a=v,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(r,a)},render:p,addToRenderList:x,dispose:g}}function Hg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(T,C,L,D,N){let H=!1;const z=f(T,D,L,C);o!==z&&(o=z,l(o.object)),H=u(T,D,L,N),H&&p(T,D,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,y(T,C,L,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function f(T,C,L,D){const N=D.wireframe===!0;let H=n[C.id];H===void 0&&(H={},n[C.id]=H);const z=T.isInstancedMesh===!0?T.id:0;let K=H[z];K===void 0&&(K={},H[z]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let X=W[N];return X===void 0&&(X=d(c()),W[N]=X),X}function d(T){const C=[],L=[],D=[];for(let N=0;N<e;N++)C[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:D,object:T,attributes:{},index:null}}function u(T,C,L,D){const N=o.attributes,H=C.attributes;let z=0;const K=L.getAttributes();for(const W in K)if(K[W].location>=0){const G=N[W];let it=H[W];if(it===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(it=T.instanceColor)),G===void 0||G.attribute!==it||it&&G.data!==it.data)return!0;z++}return o.attributesNum!==z||o.index!==D}function p(T,C,L,D){const N={},H=C.attributes;let z=0;const K=L.getAttributes();for(const W in K)if(K[W].location>=0){let G=H[W];G===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(G=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(G=T.instanceColor));const it={};it.attribute=G,G&&G.data&&(it.data=G.data),N[W]=it,z++}o.attributes=N,o.attributesNum=z,o.index=D}function x(){const T=o.newAttributes;for(let C=0,L=T.length;C<L;C++)T[C]=0}function m(T){g(T,0)}function g(T,C){const L=o.newAttributes,D=o.enabledAttributes,N=o.attributeDivisors;L[T]=1,D[T]===0&&(i.enableVertexAttribArray(T),D[T]=1),N[T]!==C&&(i.vertexAttribDivisor(T,C),N[T]=C)}function _(){const T=o.newAttributes,C=o.enabledAttributes;for(let L=0,D=C.length;L<D;L++)C[L]!==T[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function v(T,C,L,D,N,H,z){z===!0?i.vertexAttribIPointer(T,C,L,N,H):i.vertexAttribPointer(T,C,L,D,N,H)}function y(T,C,L,D){x();const N=D.attributes,H=L.getAttributes(),z=C.defaultAttributeValues;for(const K in H){const W=H[K];if(W.location>=0){let X=N[K];if(X===void 0&&(K==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),K==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),X!==void 0){const G=X.normalized,it=X.itemSize,ct=t.get(X);if(ct===void 0)continue;const V=ct.buffer,lt=ct.type,_t=ct.bytesPerElement,ut=lt===i.INT||lt===i.UNSIGNED_INT||X.gpuType===Yc;if(X.isInterleavedBufferAttribute){const J=X.data,xt=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ft=X.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let yt=0;yt<W.locationSize;yt++)g(W.location+yt,J.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let yt=0;yt<W.locationSize;yt++)m(W.location+yt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let yt=0;yt<W.locationSize;yt++)v(W.location+yt,it/W.locationSize,lt,G,xt*_t,(Ft+it/W.locationSize*yt)*_t,ut)}else{if(X.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)g(W.location+J,X.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let J=0;J<W.locationSize;J++)m(W.location+J);i.bindBuffer(i.ARRAY_BUFFER,V);for(let J=0;J<W.locationSize;J++)v(W.location+J,it/W.locationSize,lt,G,it*_t,it/W.locationSize*J*_t,ut)}}else if(z!==void 0){const G=z[K];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(W.location,G);break;case 3:i.vertexAttrib3fv(W.location,G);break;case 4:i.vertexAttrib4fv(W.location,G);break;default:i.vertexAttrib1fv(W.location,G)}}}}_()}function S(){E();for(const T in n){const C=n[T];for(const L in C){const D=C[L];for(const N in D){const H=D[N];for(const z in H)h(H[z].object),delete H[z];delete D[N]}}delete n[T]}}function w(T){if(n[T.id]===void 0)return;const C=n[T.id];for(const L in C){const D=C[L];for(const N in D){const H=D[N];for(const z in H)h(H[z].object),delete H[z];delete D[N]}}delete n[T.id]}function M(T){for(const C in n){const L=n[C];for(const D in L){const N=L[D];if(N[T.id]===void 0)continue;const H=N[T.id];for(const z in H)h(H[z].object),delete H[z];delete N[T.id]}}}function b(T){for(const C in n){const L=n[C],D=T.isInstancedMesh===!0?T.id:0,N=L[D];if(N!==void 0){for(const H in N){const z=N[H];for(const K in z)h(z[K].object),delete z[K];delete N[H]}delete L[D],Object.keys(L).length===0&&delete n[C]}}}function E(){A(),r=!0,o!==s&&(o=s,l(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Gg(i,t,e){let n;function s(c){n=c}function o(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function r(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,n,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Vg(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==ii&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){const b=M===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Rn&&M!==ni&&!b&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(te("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,maxSamples:S,samples:w}}function Wg(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Oi,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||o&&!m)o?h(null):l();else{const _=o?0:n,v=_*4;let y=g.clippingState||null;c.value=y,y=h(p,d,v,u);for(let S=0;S!==v;++S)y[S]=e[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=c.value,p!==!0||m===null){const g=u+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,y=u;v!==x;++v,y+=4)r.copy(f[v]).applyMatrix4(_,a),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}class qa extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),o=new bn({name:"CubemapFromEquirect",uniforms:Mo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:yn});o.uniforms.tEquirect.value=e;const r=new Be(s,o),a=e.minFilter;return e.minFilter===os&&(e.minFilter=Cn),new Ca(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Eh=256,Xg=3,qg=20,ou=256,ru=16,Yg=3,Zg=new U,$g=new Qt;class Da{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new Be(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=Zg}=o,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor($g));const m=new Ca(n,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Eh,Pf(t))}_fromTexture(t,e){t.mapping===_o||t.mapping===sr?this._setSize(t.image.length===0?Eh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Th(t,!1,!1),n=Math.log2(t)-Xg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Th(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=t,o.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_o||t.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ah()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kg(),this._integrationMaterial=Jg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/ru);for(let r=0;r<=n;r++){const a=Da.lodToRoughness(r,n);if(r>n-Yg)o.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{const c=a>0?Math.log2(e)+.5*Math.log2(6/(ou*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jg());const n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(o,0,n)}}function Th(i,t,e){return new qa(i,{minFilter:os,generateMipmaps:t,type:Ln,colorSpace:Ea,depthBuffer:e})}function vr(i,t,e){return new bn({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:wn,blending:yn,depthTest:!1,depthWrite:!1})}function Kg(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ou}u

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
	`)}function Jg(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ru}},`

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
	`)}function jg(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qg}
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
	`)}function Ah(){return vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rh(){return vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?r(d):o(d)}function o(d){if(d&&d.isTexture){const u=d.mapping;if(u===il||u===sl)if(t.has(d)){const p=t.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new qa(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,p=u===il||u===sl,x=u===_o||u===sr;if(p||x){let m=e.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Da(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return p&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Da(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===il?d.mapping=_o:u===sl&&(d.mapping=sr),d}function c(d){let u=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&u++;return u===p}function l(d){const u=d.target;u.removeEventListener("dispose",l);const p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){const u=d.target;u.removeEventListener("dispose",h);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function t2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pa("WebGLRenderer: "+n+" extension not supported."),s}}}function e2(i,t,e,n){const s={},o=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],r.unregister(p);const x=o.get(p);x&&(t.remove(x),o.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),r.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(p){const x=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?Nf:If,y=new v(Math.ceil(_/3)*6,1),S=y.array;if(x!==null){const M=x.array;g=x.version;for(let b=0,E=0;b<_;b+=3){const A=M[b+0],T=M[b+1],C=M[b+2];S[E++]=A,S[E++]=T,S[E++]=T,S[E++]=C,S[E++]=C,S[E++]=A}}else{g=m.version;for(let M=0,b=0;M<_;M+=3){const E=M+0,A=M+1,T=M+2;S[b++]=E,S[b++]=A,S[b++]=A,S[b++]=T,S[b++]=T,S[b++]=E}}y.version=g;const w=o.get(p);w&&t.remove(w),o.set(p,y)}function d(p){const x=o.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return o.get(p)}function u(){for(const p in s){const x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function n2(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,d){i.drawElements(n,d,o,f*r),e.update(d,n,1)}function l(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,o,f*r,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,u);let x=0;for(let m=0;m<u;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function i2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:ve("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function s2(i,t,e){const n=new WeakMap,s=new Ge;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let A=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",A)};var u=A;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let S=a.attributes.position.count*y,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const M=new Float32Array(S*w*4*f),b=new Cf(M,S,w,f);b.type=ni,b.needsUpdate=!0;const E=y*4;for(let T=0;T<f;T++){const C=g[T],L=_[T],D=v[T],N=S*w*4*T;for(let H=0;H<C.count;H++){const z=H*E;p===!0&&(s.fromBufferAttribute(C,H),M[N+z+0]=s.x,M[N+z+1]=s.y,M[N+z+2]=s.z,M[N+z+3]=0),x===!0&&(s.fromBufferAttribute(L,H),M[N+z+4]=s.x,M[N+z+5]=s.y,M[N+z+6]=s.z,M[N+z+7]=0),m===!0&&(s.fromBufferAttribute(D,H),M[N+z+8]=s.x,M[N+z+9]=s.y,M[N+z+10]=s.z,M[N+z+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:b,size:new mt(S,w)},n.set(a,d),a.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];const x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function o2(i,t,e,n,s){let o=new WeakMap;function r(l){const h=s.render.frame,f=l.geometry,d=t.get(l,f);if(o.get(d)!==h&&(t.update(d),o.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,h))),l.isSkinnedMesh){const u=l.skeleton;o.get(u)!==h&&(u.update(),o.set(u,h))}return d}function a(){o=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const r2={[Hc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Fa]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function a2(i,t,e,n,s,o){const r=new Bn(t,e,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const h=new We;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));const f=new Qf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Be(h,f),u=new Xa(-1,1,1,-1,0,1);let p=null,x=null,m=!1,g,_=null,v=[],y=!1;this.setSize=function(S,w){r.setSize(S,w),a!==null&&a.setSize(S,w),c!==null&&c.setSize(S,w);for(let M=0;M<v.length;M++){const b=v[M];b.setSize&&b.setSize(S,w)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;const w=r.width,M=r.height;v.length>0&&a===null&&(a=new Bn(w,M,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),c=new Bn(w,M,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&v.some(E=>E.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&l===null&&(l=new Bs(w,M),o===!0&&(l.format=Hi,l.type=Os)),r.dispose(),r.depthTexture=b?l:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let E=0;E<v.length;E++){const A=v[E];A.setSize&&A.setSize(w,M),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(S,w){if(m||S.toneMapping===Wi&&v.length===0)return!1;if(_=w,w!==null){const M=w.width,b=w.height;(r.width!==M||r.height!==b)&&this.setSize(M,b)}return y===!1&&S.setRenderTarget(r),g=S.toneMapping,S.toneMapping=Wi,!0},this.hasRenderPass=function(){return y},this.end=function(S,w){S.toneMapping=g,m=!0;let M=r,b=a;for(let E=0;E<v.length;E++){const A=v[E];A.enabled!==!1&&(A.render(S,b,M,w),A.needsSwap!==!1&&(M=b,b=b===a?c:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},xe.getTransfer(p)===Re&&(f.defines.SRGB_TRANSFER="");const E=r2[x];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(_),S.render(d,u),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const au=new fn,lu=new Bs(1,1),cu=new Hf(1),hu=new Cf,fu=new Gd,uu=new kf,Ph=[],Ch=[],Dh=new Float32Array(16),Lh=new Float32Array(9),Ih=new Float32Array(4);function wo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Ph[s];if(o===void 0&&(o=new Float32Array(s),Ph[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ya(i,t){let e=Ch[t];e===void 0&&(e=new Int32Array(t),Ch[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function h2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function f2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function u2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Ih.set(n),i.uniformMatrix2fv(this.addr,!1,Ih),nn(e,n)}}function d2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),nn(e,n)}}function p2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),nn(e,n)}}function m2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function x2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function _2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function v2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function y2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function S2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Za(i){return i.version===0&&(i.compareFunction=Tf,i.needsUpdate=!0),i}function b2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=Za(lu):o=au,e.setTexture2D(t||o,s)}function w2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fu,s)}function E2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Za(cu):o=uu,e.setTextureCube(t||o,s)}function T2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function A2(i){switch(i){case 5126:return l2;case 35664:return c2;case 35665:return h2;case 35666:return f2;case 35674:return u2;case 35675:return d2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return x2;case 35669:case 35673:return _2;case 5125:return v2;case 36294:return M2;case 36295:return y2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return b2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return E2;case 36289:case 36303:case 36311:case 36292:return T2}}function R2(i,t){i.uniform1fv(this.addr,t)}function P2(i,t){const e=wo(t,this.size,2);i.uniform2fv(this.addr,e)}function C2(i,t){const e=wo(t,this.size,3);i.uniform3fv(this.addr,e)}function D2(i,t){const e=wo(t,this.size,4);i.uniform4fv(this.addr,e)}function L2(i,t){const e=wo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I2(i,t){const e=wo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N2(i,t){const e=wo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function U2(i,t){i.uniform1iv(this.addr,t)}function z2(i,t){i.uniform2iv(this.addr,t)}function O2(i,t){i.uniform3iv(this.addr,t)}function F2(i,t){i.uniform4iv(this.addr,t)}function B2(i,t){i.uniform1uiv(this.addr,t)}function k2(i,t){i.uniform2uiv(this.addr,t)}function H2(i,t){i.uniform3uiv(this.addr,t)}function G2(i,t){i.uniform4uiv(this.addr,t)}function V2(i,t,e){const n=this.cache,s=t.length,o=Ya(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));let r;this.type===i.SAMPLER_2D_SHADOW?r=Za(lu):r=au;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function W2(i,t,e){const n=this.cache,s=t.length,o=Ya(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||fu,o[r])}function X2(i,t,e){const n=this.cache,s=t.length,o=Ya(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Za(cu):r=uu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||r,o[a])}function q2(i,t,e){const n=this.cache,s=t.length,o=Ya(e,s);en(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||hu,o[r])}function Y2(i){switch(i){case 5126:return R2;case 35664:return P2;case 35665:return C2;case 35666:return D2;case 35674:return L2;case 35675:return I2;case 35676:return N2;case 5124:case 35670:return U2;case 35667:case 35671:return z2;case 35668:case 35672:return O2;case 35669:case 35673:return F2;case 5125:return B2;case 36294:return k2;case 36295:return H2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return V2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}class Z2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A2(e.type)}}class $2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y2(e.type)}}class K2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Il=/(\w+)(\])?(\[|\.)?/g;function Nh(i,t){i.seq.push(t),i.map[t.id]=t}function J2(i,t,e){const n=i.name,s=n.length;for(Il.lastIndex=0;;){const o=Il.exec(n),r=Il.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Nh(e,l===void 0?new Z2(a,i,t):new $2(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new K2(a),Nh(e,f)),e=f}}}class ma{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=t.getActiveUniform(e,r),c=t.getUniformLocation(e,a.name);J2(a,c,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Uh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const j2=37297;let Q2=0;function tx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const zh=new ne;function ex(i){xe._getMatrix(zh,xe.workingColorSpace,i);const t=`mat3( ${zh.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Ta:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Oh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+tx(i.getShaderSource(t),a)}else return o}function nx(i,t){const e=ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ix={[Hc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[Fa]:"ACESFilmic",[Xc]:"AgX",[qc]:"Neutral",[Wc]:"Custom"};function sx(i,t){const e=ix[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qr=new U;function ox(){xe.getLuminanceCoefficients(Qr);const i=Qr.x.toFixed(4),t=Qr.y.toFixed(4),e=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function ax(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function qo(i){return i!==""}function Fh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(i){return i.replace(cx,hx)}function hx(i,t){const e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uc(e)}const fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(fx,ux)}function ux(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Hh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const dx={[Ko]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function px(i){return dx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mx={[sr]:"ENVMAP_MODE_REFRACTION"};function gx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const xx={[gf]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function _x(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xx[i.combine]||"ENVMAP_BLENDING_NONE"}function vx(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=px(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gx(e),f=_x(e),d=rx(e),u=ax(o),p=s.createProgram();let x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qo).join(`
`),m.length>0&&(m+=`
`)):(x=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),m=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?ce.tonemapping_pars_fragment:"",e.toneMapping!==Wi?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),r=Uc(r),r=Fh(r,e),r=Bh(r,e),a=Uc(a),a=Fh(a,e),a=Bh(a,e),r=kh(r),a=kh(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===O0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===O0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+x+r,v=g+m+a,y=Uh(s,s.VERTEX_SHADER,_),S=Uh(s,s.FRAGMENT_SHADER,v);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){const T=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(S)||"",D=T.trim(),N=C.trim(),H=L.trim();let z=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{const W=Oh(s,y,"vertex"),X=Oh(s,S,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+W+`
`+X)}else D!==""?te("WebGLProgram: Program Info Log:",D):(N===""||H==="")&&(K=!1);K&&(A.diagnostics={runnable:z,programLog:D,vertexShader:{log:N,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(y),s.deleteShader(S),M=new ma(s,p),b=lx(s,p)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,j2)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}let Mx=0;class yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Sx(t),e.set(t,n)),n}}class Sx{constructor(t){this.id=Mx++,this.code=t,this.usedTimes=0}}function bx(i){return i===Fs||i===Sa||i===ba}function wx(i,t,e,n,s,o){const r=new s0,a=new yx,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,b,E,A,T,C){const L=A.fog,D=T.geometry,N=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?A.environment:null,H=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,z=t.get(M.envMap||N,H),K=d[M.type];let W=n.precision;M.precision!==null&&(W=n.getMaxPrecision(M.precision),W!==M.precision&&te("WebGLProgram.getParameters:",M.precision,"not supported, using",W,"instead."));const X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=X!==void 0?X.length:0;let it=0;D.morphAttributes.position!==void 0&&(it=1),D.morphAttributes.normal!==void 0&&(it=2),D.morphAttributes.color!==void 0&&(it=3);let ct,V,lt,_t;if(K){const Nt=xi[K];ct=Nt.vertexShader,V=Nt.fragmentShader}else{ct=M.vertexShader,V=M.fragmentShader;const Nt=a.getVertexShaderStage(M),Ce=a.getFragmentShaderStage(M);a.update(M,Nt,Ce),lt=Nt.id,_t=Ce.id}const ut=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),xt=T.isInstancedMesh===!0,Ft=T.isBatchedMesh===!0,yt=!!M.map,j=!!M.matcap,rt=!!z,Z=rt&&z.isPMREMTexture===!0,ot=!!M.aoMap,tt=!!M.lightMap,dt=!!M.bumpMap&&M.wireframe===!1,pt=!!M.normalMap,Bt=!!M.displacementMap,It=!!M.emissiveMap,Ot=!!M.metalnessMap,Xt=!!M.roughnessMap,se=M.anisotropy>0,F=M.clearcoat>0,Ie=M.diffuseRoughness>0,Jt=M.dispersion>0,be=M.retroreflectivity>0,At=M.iridescence>0,De=M.sheen>0,Wt=M.transmission>0,$t=se&&!!M.anisotropyMap,I=F&&!!M.clearcoatMap,R=F&&!!M.clearcoatNormalMap,q=F&&!!M.clearcoatRoughnessMap,vt=Ie&&!!M.diffuseRoughnessMap,ht=At&&!!M.iridescenceMap,wt=At&&!!M.iridescenceThicknessMap,Rt=De&&!!M.sheenColorMap,et=De&&!!M.sheenRoughnessMap,st=!!M.specularMap,Et=!!M.specularColorMap,O=!!M.specularIntensityMap,at=Wt&&!!M.transmissionMap,nt=Wt&&!!M.thicknessMap,Ct=!!M.gradientMap,Tt=!!M.alphaMap,Pt=M.alphaTest>0,qt=!!M.alphaHash,le=!!M.extensions;let St=Wi;M.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(St=i.toneMapping);const Zt=Z?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,re={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:ct,fragmentShader:V,defines:M.defines,customVertexShaderID:lt,customFragmentShaderID:_t,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:W,batching:Ft,batchingColor:Ft&&T._colorsTexture!==null,instancing:xt,instancingColor:xt&&T.instanceColor!==null,instancingMorph:xt&&T.morphTexture!==null,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:yt,matcap:j,envMap:rt,envMapMode:rt&&z.mapping,envMapPMREM:Z,envMapMaxLod:Z?Zt.length-1:null,envMapSize:Z?Zt[0].width:null,aoMap:ot,lightMap:tt,bumpMap:dt,normalMap:pt,displacementMap:Bt,emissiveMap:It,normalMapObjectSpace:pt&&M.normalMapType===fd,normalMapTangentSpace:pt&&M.normalMapType===wa,packedNormalMap:pt&&M.normalMapType===wa&&bx(M.normalMap.format),metalnessMap:Ot,roughnessMap:Xt,anisotropy:se,anisotropyMap:$t,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:q,diffuseRoughness:Ie,diffuseRoughnessMap:vt,dispersion:Jt,retroreflection:be,iridescence:At,iridescenceMap:ht,iridescenceThicknessMap:wt,sheen:De,sheenColorMap:Rt,sheenRoughnessMap:et,specularMap:st,specularColorMap:Et,specularIntensityMap:O,transmission:Wt,transmissionMap:at,thicknessMap:nt,gradientMap:Ct,opaque:M.transparent===!1&&M.blending===Jo&&M.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Pt,alphaHash:qt,combine:M.combine,mapUv:yt&&u(M.map.channel),aoMapUv:ot&&u(M.aoMap.channel),lightMapUv:tt&&u(M.lightMap.channel),bumpMapUv:dt&&u(M.bumpMap.channel),normalMapUv:pt&&u(M.normalMap.channel),displacementMapUv:Bt&&u(M.displacementMap.channel),emissiveMapUv:It&&u(M.emissiveMap.channel),metalnessMapUv:Ot&&u(M.metalnessMap.channel),roughnessMapUv:Xt&&u(M.roughnessMap.channel),anisotropyMapUv:$t&&u(M.anisotropyMap.channel),clearcoatMapUv:I&&u(M.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&u(M.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&u(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&u(M.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&u(M.sheenColorMap.channel),sheenRoughnessMapUv:et&&u(M.sheenRoughnessMap.channel),specularMapUv:st&&u(M.specularMap.channel),specularColorMapUv:Et&&u(M.specularColorMap.channel),specularIntensityMapUv:O&&u(M.specularIntensityMap.channel),transmissionMapUv:at&&u(M.transmissionMap.channel),thicknessMapUv:nt&&u(M.thicknessMap.channel),alphaMapUv:Tt&&u(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(pt||se),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(yt||Tt),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&pt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:J,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:it,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:yt&&M.map.isVideoTexture===!0&&xe.getTransfer(M.map.colorSpace)===Re,decodeVideoTextureEmissive:It&&M.emissiveMap.isVideoTexture===!0&&xe.getTransfer(M.emissiveMap.colorSpace)===Re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ln,flipSided:M.side===wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:le&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&M.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function x(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const E in M.defines)b.push(E),b.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function _(M){const b=d[M.type];let E;if(b){const A=xi[b];E=Fi.clone(A.uniforms)}else E=M.uniforms;return E}function v(M,b){let E=h.get(b);return E!==void 0?++E.usedTimes:(E=new vx(i,b,M,s),l.push(E),h.set(b,E)),E}function y(M){if(--M.usedTimes===0){const b=l.indexOf(M);l[b]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function S(M){a.remove(M)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:w}}function Ex(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vh(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,x,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=p,_.materialVariant=r(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function c(d,u,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);const v=a(d,u,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function l(d,u,p,x,m,g){const _=a(d,u,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,u){e.length>1&&e.sort(d||Tx),n.length>1&&n.sort(u||Gh),s.length>1&&s.sort(u||Gh)}function f(){for(let d=t,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:c,unshift:l,finish:f,sort:h}}function Ax(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Vh,i.set(n,[r])):s>=o.length?(r=new Vh,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Rx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Qt};break;case"SpotLight":e={position:new U,direction:new U,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Px(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cx=0;function Dx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lx(i){const t=new Rx,e=Px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,o=new _e,r=new _e;function a(l){let h=0,f=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,p=0,x=0,m=0,g=0,_=0,v=0,y=0,S=0,w=0,M=0,b=0,E=0,A=0;l.sort(Dx);for(let C=0,L=l.length;C<L;C++){const D=l[C],N=D.color,H=D.intensity,z=D.distance;let K=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Fs?K=D.shadow.map.texture:K=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=N.r*H,f+=N.g*H,d+=N.b*H;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],H);A++}else if(D.isSunLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,G=e.get(D);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=K;const it=X.getViewportCount();for(let ct=0;ct<it;ct++)n.sunShadowMatrix[x+ct]=X.getMatrix(ct),n.sunShadowCascade[x+ct]=X._cascadeData[ct];x+=it,p++}n.sun[u]=W,u++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,G=e.get(D);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=D.shadow.matrix,S++}n.directional[m]=W,m++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(N).multiplyScalar(H),W.distance=z,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[_]=W;const X=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,X.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[_]=X.matrix,D.castShadow){const G=e.get(D);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=K,M++}_++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(N).multiplyScalar(H),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=W,v++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const X=D.shadow,G=e.get(D);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=W,g++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(H),W.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[y]=W,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const T=n.hash;(T.sunLength!==u||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==v||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==S||T.numPointShadows!==w||T.numSpotShadows!==M||T.numSpotMaps!==b||T.numLightProbes!==A)&&(n.sun.length=u,n.directional.length=m,n.spot.length=_,n.rectArea.length=v,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,T.sunLength=u,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=v,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=S,T.numPointShadows=w,T.numSpotShadows=M,T.numSpotMaps=b,T.numLightProbes=A,n.version=Cx++)}function c(l,h){let f=0,d=0,u=0,p=0,x=0,m=0;const g=h.matrixWorldInverse;for(let _=0,v=l.length;_<v;_++){const y=l[_];if(y.isSunLight){const S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),f++}else if(y.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(y.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),r.identity(),o.copy(y.matrixWorld),o.premultiply(g),r.extractRotation(o),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),x++}else if(y.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Wh(i){const t=new Lx(i),e=[],n=[],s=[];function o(f){h.camera=f,e.length=0,n.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:a}}function Ix(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Wh(i),t.set(s,[a])):o>=r.length?(a=new Wh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`,zx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ox=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Xh=new _e,zo=new U,Nl=new U;function Fx(i,t,e){let n=new cr;const s=new mt,o=new mt,r=new Ge,a=new tu,c=new Wp,l={},h=e.maxTextureSize,f={[zs]:wn,[wn]:zs,[ln]:ln},d=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Nx,fragmentShader:Ux}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const p=new We;p.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Be(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let g=this.type;this.render=function(w,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Xu&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ko);const E=i.getRenderTarget(),A=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),C=i.state;C.setBlending(yn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=g!==this.type;L&&M.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=w.length;D<N;D++){const H=w[D],z=H.shadow;if(z===void 0){te("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const K=z.getFrameExtents();s.multiply(K),o.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/K.x),s.x=o.x*K.x,z.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/K.y),s.y=o.y*K.y,z.mapSize.y=o.y));const W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Vo){if(H.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Bn(s.x,s.y,{format:Fs,type:Ln,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new Bs(s.x,s.y,ni),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=fs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn}else H.isPointLight?(z.map=new qa(s.x),z.map.depthTexture=new Hf(s.x,wi)):(z.map=new Bn(s.x,s.y),z.map.depthTexture=new Bs(s.x,s.y,wi)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=fs,this.type===Ko?(z.map.depthTexture.compareFunction=W?Ef:wf,z.map.depthTexture.minFilter=Cn,z.map.depthTexture.magFilter=Cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const X=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,b);const G=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let it=0;it<X;it++){const ct=z.getCamera(it);if(H.isPointLight){const V=z.camera,lt=z.matrix,_t=H.distance||V.far;_t!==V.far&&(V.far=_t,V.updateProjectionMatrix()),zo.setFromMatrixPosition(H.matrixWorld),V.position.copy(zo),Nl.copy(V.position),Nl.add(zx[it]),V.up.copy(Ox[it]),V.lookAt(Nl),V.updateMatrixWorld(),lt.makeTranslation(-zo.x,-zo.y,-zo.z),Xh.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Xh,V.coordinateSystem,V.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,it),i.clear();else{it===0&&(i.setRenderTarget(z.map),i.clear());const V=z.getViewport(it);r.set(o.x*V.x,o.y*V.y,o.x*V.z,o.y*V.w),C.viewport(r)}n=z.getFrustum(it),y(M,b,ct,H,G,this.type)}z.isPointLightShadow!==!0&&this.type===Vo&&_(z,b),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(E,A,T)};function _(w,M){const b=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Bn(s.x,s.y,{format:Fs,type:Ln}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(M,null,b,d,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(M,null,b,u,x,null)}function v(w,M,b,E){let A=null;const T=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)A=T;else if(A=b.isPointLight===!0?c:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const C=A.uuid,L=M.uuid;let D=l[C];D===void 0&&(D={},l[C]=D);let N=D[L];N===void 0&&(N=A.clone(),D[L]=N,M.addEventListener("dispose",S)),A=N}if(A.visible=M.visible,A.wireframe=M.wireframe,E===Vo?A.side=M.shadowSide!==null?M.shadowSide:M.side:A.side=M.shadowSide!==null?M.shadowSide:f[M.side],A.alphaMap=M.alphaMap,A.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,A.map=M.map,A.clipShadows=M.clipShadows,A.clippingPlanes=M.clippingPlanes,A.clipIntersection=M.clipIntersection,A.displacementMap=M.displacementMap,A.displacementScale=M.displacementScale,A.displacementBias=M.displacementBias,A.wireframeLinewidth=M.wireframeLinewidth,A.linewidth=M.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const C=i.properties.get(A);C.light=b}return A}function y(w,M,b,E,A,T){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===Vo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const D=t.update(w),N=w.material;if(Array.isArray(N)){const H=D.groups;for(let z=0,K=H.length;z<K;z++){const W=H[z],X=N[W.materialIndex];if(X&&X.visible){const G=v(w,X,E,T);w.onBeforeShadow(i,w,M,b,D,G,W),i.renderBufferDirect(b,null,D,G,w,W),w.onAfterShadow(i,w,M,b,D,G,W)}}}else if(N.visible){const H=v(w,N,E,T);w.onBeforeShadow(i,w,M,b,D,H,null),i.renderBufferDirect(b,null,D,H,w,null),w.onAfterShadow(i,w,M,b,D,H,null)}}const L=w.children;for(let D=0,N=L.length;D<N;D++)y(L[D],M,b,E,A,T)}function S(w){w.target.removeEventListener("dispose",S);for(const b in l){const E=l[b],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function Bx(i,t){function e(){let O=!1;const at=new Ge;let nt=null;const Ct=new Ge(0,0,0,0);return{setMask:function(Tt){nt!==Tt&&!O&&(i.colorMask(Tt,Tt,Tt,Tt),nt=Tt)},setLocked:function(Tt){O=Tt},setClear:function(Tt,Pt,qt,le,St){St===!0&&(Tt*=le,Pt*=le,qt*=le),at.set(Tt,Pt,qt,le),Ct.equals(at)===!1&&(i.clearColor(Tt,Pt,qt,le),Ct.copy(at))},reset:function(){O=!1,nt=null,Ct.set(-1,0,0,0)}}}function n(){let O=!1,at=!1,nt=null,Ct=null,Tt=null;return{setReversed:function(Pt){if(at!==Pt){const qt=t.get("EXT_clip_control");Pt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),at=Pt;const le=Tt;Tt=null,this.setClear(le)}},getReversed:function(){return at},setTest:function(Pt){Pt?J(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Pt){nt!==Pt&&!O&&(i.depthMask(Pt),nt=Pt)},setFunc:function(Pt){if(at&&(Pt=yd[Pt]),Ct!==Pt){switch(Pt){case ql:i.depthFunc(i.NEVER);break;case Yl:i.depthFunc(i.ALWAYS);break;case Zl:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case Kl:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Pt}},setLocked:function(Pt){O=Pt},setClear:function(Pt){Tt!==Pt&&(Tt=Pt,at&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){O=!1,nt=null,Ct=null,Tt=null,at=!1}}}function s(){let O=!1,at=null,nt=null,Ct=null,Tt=null,Pt=null,qt=null,le=null,St=null;return{setTest:function(Zt){O||(Zt?J(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Zt){at!==Zt&&!O&&(i.stencilMask(Zt),at=Zt)},setFunc:function(Zt,re,Nt){(nt!==Zt||Ct!==re||Tt!==Nt)&&(i.stencilFunc(Zt,re,Nt),nt=Zt,Ct=re,Tt=Nt)},setOp:function(Zt,re,Nt){(Pt!==Zt||qt!==re||le!==Nt)&&(i.stencilOp(Zt,re,Nt),Pt=Zt,qt=re,le=Nt)},setLocked:function(Zt){O=Zt},setClear:function(Zt){St!==Zt&&(i.clearStencil(Zt),St=Zt)},reset:function(){O=!1,at=null,nt=null,Ct=null,Tt=null,Pt=null,qt=null,le=null,St=null}}}const o=new e,r=new n,a=new s;let c={};const l=new WeakMap;let h={},f={},d={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,y=null,S=null,w=null,M=null,b=new Qt(0,0,0),E=0,A=!1,T=null,C=null,L=null,D=null,N=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,K=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=K>=2);let X=null,G={};const it=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),V=new Ge().fromArray(it),lt=new Ge().fromArray(ct);function _t(O,at,nt,Ct){const Tt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(O,Pt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<nt;qt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(at+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Pt}const ut={};ut[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(i.DEPTH_TEST),r.setFunc(ir),dt(!1),pt(N0),J(i.CULL_FACE),ot(yn);function J(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function xt(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ft(O,at){return d[O]!==at?(i.bindFramebuffer(O,at),d[O]=at,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=at),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=at),!0):!1}function yt(O,at){let nt=p,Ct=!1;if(O){nt=u.get(at),nt===void 0&&(nt=[],u.set(at,nt));const Tt=O.textures;if(nt.length!==Tt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,qt=Tt.length;Pt<qt;Pt++)nt[Pt]=i.COLOR_ATTACHMENT0+Pt;nt.length=Tt.length,Ct=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(nt)}function j(O){return x!==O?(i.useProgram(O),x=O,!0):!1}const rt={[_i]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};rt[Zu]=i.MIN,rt[$u]=i.MAX;const Z={[Wo]:i.ZERO,[Ku]:i.ONE,[Ju]:i.SRC_COLOR,[pf]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Xl]:i.DST_COLOR,[Wl]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[mf]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(O,at,nt,Ct,Tt,Pt,qt,le,St,Zt){if(O===yn){m===!0&&(xt(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),O!==df){if(O!==g||Zt!==A){if((_!==_i||S!==_i)&&(i.blendEquation(i.FUNC_ADD),_=_i,S=_i),Zt)switch(O){case Jo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vl:i.blendFunc(i.ONE,i.ONE);break;case U0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case z0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",O);break}else switch(O){case Jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case U0:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case z0:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",O);break}v=null,y=null,w=null,M=null,b.set(0,0,0),E=0,g=O,A=Zt}return}Tt=Tt||at,Pt=Pt||nt,qt=qt||Ct,(at!==_||Tt!==S)&&(i.blendEquationSeparate(rt[at],rt[Tt]),_=at,S=Tt),(nt!==v||Ct!==y||Pt!==w||qt!==M)&&(i.blendFuncSeparate(Z[nt],Z[Ct],Z[Pt],Z[qt]),v=nt,y=Ct,w=Pt,M=qt),(le.equals(b)===!1||St!==E)&&(i.blendColor(le.r,le.g,le.b,St),b.copy(le),E=St),g=O,A=!1}function tt(O,at){O.side===ln?xt(i.CULL_FACE):J(i.CULL_FACE);let nt=O.side===wn;at&&(nt=!nt),dt(nt),O.blending===Jo&&O.transparent===!1?ot(yn):ot(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),o.setMask(O.colorWrite);const Ct=O.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),It(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(O){T!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),T=O)}function pt(O){O!==Vu?(J(i.CULL_FACE),O!==C&&(O===N0?i.cullFace(i.BACK):O===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),C=O}function Bt(O){O!==L&&(z&&i.lineWidth(O),L=O)}function It(O,at,nt){O?(J(i.POLYGON_OFFSET_FILL),(D!==at||N!==nt)&&(D=at,N=nt,r.getReversed()&&(at=-at,nt=-nt),i.polygonOffset(at,nt))):xt(i.POLYGON_OFFSET_FILL)}function Ot(O){O?J(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Xt(O){O===void 0&&(O=i.TEXTURE0+H-1),X!==O&&(i.activeTexture(O),X=O)}function se(O,at,nt){nt===void 0&&(X===null?nt=i.TEXTURE0+H-1:nt=X);let Ct=G[nt];Ct===void 0&&(Ct={type:void 0,texture:void 0},G[nt]=Ct),(Ct.type!==O||Ct.texture!==at)&&(X!==nt&&(i.activeTexture(nt),X=nt),i.bindTexture(O,at||ut[O]),Ct.type=O,Ct.texture=at)}function F(){const O=G[X];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function be(){try{i.texSubImage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function At(){try{i.texSubImage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function De(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function $t(){try{i.texStorage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function I(){try{i.texStorage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function R(){try{i.texImage2D(...arguments)}catch(O){ve("WebGLState:",O)}}function q(){try{i.texImage3D(...arguments)}catch(O){ve("WebGLState:",O)}}function vt(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function ht(O,at){f[O]!==at&&(i.pixelStorei(O,at),f[O]=at)}function wt(O){V.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),V.copy(O))}function Rt(O){lt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),lt.copy(O))}function et(O,at){let nt=l.get(at);nt===void 0&&(nt=new WeakMap,l.set(at,nt));let Ct=nt.get(O);Ct===void 0&&(Ct=i.getUniformBlockIndex(at,O.name),i.uniformBlockBinding(at,Ct,Ct),nt.set(O,Ct))}function st(O,at,nt){const Tt=l.get(at).get(O);c[Tt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,nt),c[Tt]=nt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,G={},d={},c={},u=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,y=null,S=null,w=null,M=null,b=new Qt(0,0,0),E=0,A=!1,T=null,C=null,L=null,D=null,N=null,V.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:J,disable:xt,bindFramebuffer:Ft,drawBuffers:yt,useProgram:j,setBlending:ot,setMaterial:tt,setFlipSided:dt,setCullFace:pt,setLineWidth:Bt,setPolygonOffset:It,setScissorTest:Ot,activeTexture:Xt,bindTexture:se,unbindTexture:F,compressedTexImage2D:Ie,compressedTexImage3D:Jt,texImage2D:R,texImage3D:q,pixelStorei:ht,getParameter:vt,updateUBOMapping:et,uniformBlockBinding:st,texStorage2D:$t,texStorage3D:I,texSubImage2D:be,texSubImage3D:At,compressedTexSubImage2D:De,compressedTexSubImage3D:Wt,scissor:wt,viewport:Rt,reset:Et}}function kx(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap,f=new Set;let d;const u=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return m?new OffscreenCanvas(I,R):ar("canvas")}function _(I,R,q){let vt=1;const ht=$t(I);if((ht.width>q||ht.height>q)&&(vt=q/Math.max(ht.width,ht.height)),vt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const wt=Math.floor(vt*ht.width),Rt=Math.floor(vt*ht.height);d===void 0&&(d=g(wt,Rt));const et=R?g(wt,Rt):d;return et.width=wt,et.height=Rt,et.getContext("2d").drawImage(I,0,0,wt,Rt),te("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+wt+"x"+Rt+")."),et}else return"data"in I&&te("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),I;return I}function v(I){return I.generateMipmaps}function y(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,R,q,vt,ht,wt=!1){if(I!==null){if(i[I]!==void 0)return i[I];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Rt;vt&&(Rt=t.get("EXT_texture_norm16"),Rt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=R;if(R===i.RED&&(q===i.FLOAT&&(et=i.R32F),q===i.HALF_FLOAT&&(et=i.R16F),q===i.UNSIGNED_BYTE&&(et=i.R8),q===i.UNSIGNED_SHORT&&Rt&&(et=Rt.R16_EXT),q===i.SHORT&&Rt&&(et=Rt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.R8UI),q===i.UNSIGNED_SHORT&&(et=i.R16UI),q===i.UNSIGNED_INT&&(et=i.R32UI),q===i.BYTE&&(et=i.R8I),q===i.SHORT&&(et=i.R16I),q===i.INT&&(et=i.R32I)),R===i.RG&&(q===i.FLOAT&&(et=i.RG32F),q===i.HALF_FLOAT&&(et=i.RG16F),q===i.UNSIGNED_BYTE&&(et=i.RG8),q===i.UNSIGNED_SHORT&&Rt&&(et=Rt.RG16_EXT),q===i.SHORT&&Rt&&(et=Rt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RG8UI),q===i.UNSIGNED_SHORT&&(et=i.RG16UI),q===i.UNSIGNED_INT&&(et=i.RG32UI),q===i.BYTE&&(et=i.RG8I),q===i.SHORT&&(et=i.RG16I),q===i.INT&&(et=i.RG32I)),R===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGB8UI),q===i.UNSIGNED_SHORT&&(et=i.RGB16UI),q===i.UNSIGNED_INT&&(et=i.RGB32UI),q===i.BYTE&&(et=i.RGB8I),q===i.SHORT&&(et=i.RGB16I),q===i.INT&&(et=i.RGB32I)),R===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),q===i.UNSIGNED_INT&&(et=i.RGBA32UI),q===i.BYTE&&(et=i.RGBA8I),q===i.SHORT&&(et=i.RGBA16I),q===i.INT&&(et=i.RGBA32I)),R===i.RGB&&(q===i.UNSIGNED_SHORT&&Rt&&(et=Rt.RGB16_EXT),q===i.SHORT&&Rt&&(et=Rt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),R===i.RGBA){const st=wt?Ta:xe.getTransfer(ht);q===i.FLOAT&&(et=i.RGBA32F),q===i.HALF_FLOAT&&(et=i.RGBA16F),q===i.UNSIGNED_BYTE&&(et=st===Re?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Rt&&(et=Rt.RGBA16_EXT),q===i.SHORT&&Rt&&(et=Rt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function M(I,R){let q;return I?R===null||R===wi||R===Os?q=i.DEPTH24_STENCIL8:R===ni?q=i.DEPTH32F_STENCIL8:R===or&&(q=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===wi||R===Os?q=i.DEPTH_COMPONENT24:R===ni?q=i.DEPTH_COMPONENT32F:R===or&&(q=i.DEPTH_COMPONENT16),q}function b(I,R){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==Cn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function E(I){const R=new WeakRef(I);n.get(I).__ref=R,p.add(R),x.register(I,R,R)}function A(I){const R=n.get(I).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function T(I){L(I.target)}function C(I){D(I.target)}function L(I){I.removeEventListener("dispose",T),A(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function D(I){I.removeEventListener("dispose",C),A(I),K(I)}function N(){for(const I of p){const R=I.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):L(R))}p.clear(),f.clear()}function H(I){const R=n.get(I);if(R.__webglInit===void 0)return;const q=I.source,vt=u.get(q);if(vt){const ht=vt[R.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&z(I),Object.keys(vt).length===0&&u.delete(q)}n.remove(I)}function z(I){const R=n.get(I);i.deleteTexture(R.__webglTexture);const q=I.source,vt=u.get(q);delete vt[R.__cacheKey],r.memory.textures--}function K(I){const R=n.get(I);R.__depthDisposeCallback&&R.__depthDisposeCallback();const q=I.depthTexture;if(q&&q.renderTarget===I&&L(q),I.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(R.__webglFramebuffer[ht]))for(let wt=0;wt<R.__webglFramebuffer[ht].length;wt++)i.deleteFramebuffer(R.__webglFramebuffer[ht][wt]);else i.deleteFramebuffer(R.__webglFramebuffer[ht]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ht])}else{if(Array.isArray(R.__webglFramebuffer))for(let ht=0;ht<R.__webglFramebuffer.length;ht++)i.deleteFramebuffer(R.__webglFramebuffer[ht]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ht=0;ht<R.__webglColorRenderbuffer.length;ht++)R.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ht]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const vt=I.textures;for(let ht=0,wt=vt.length;ht<wt;ht++){const Rt=n.get(vt[ht]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),r.memory.textures--),n.remove(vt[ht])}n.remove(I)}let W=0;function X(){W=0}function G(){return W}function it(I){W=I}function ct(){const I=W;return I>=s.maxTextures&&te("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function V(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function lt(I,R){const q=n.get(I);if(I.isVideoTexture&&De(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){const vt=I.image;if(vt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(q,I,R);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+R)}function _t(I,R){const q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){tt(q,I,R);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+R)}function ut(I,R){const q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){tt(q,I,R);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+R)}function J(I,R){const q=n.get(I);if(I.version>0&&q.__version!==I.version){dt(q,I,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+R)}const xt={[hs]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Ql]:i.MIRRORED_REPEAT},Ft={[tn]:i.NEAREST,[ld]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},yt={[dd]:i.NEVER,[Tf]:i.ALWAYS,[pd]:i.LESS,[wf]:i.LEQUAL,[md]:i.EQUAL,[Ef]:i.GEQUAL,[gd]:i.GREATER,[xd]:i.NOTEQUAL};function j(I,R){if(R.type===ni&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Cn||R.magFilter===ol||R.magFilter===wr||R.magFilter===os||R.minFilter===Cn||R.minFilter===ol||R.minFilter===wr||R.minFilter===os)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,xt[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,xt[R.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,xt[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ft[R.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ft[R.minFilter]),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,yt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===tn||R.minFilter!==wr&&R.minFilter!==os||R.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function rt(I,R){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",T),E(R));const vt=R.source;let ht=u.get(vt);ht===void 0&&(ht={},u.set(vt,ht));const wt=V(R);if(wt!==I.__cacheKey){ht[wt]===void 0&&(ht[wt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,q=!0),ht[wt].usedTimes++;const Rt=ht[I.__cacheKey];Rt!==void 0&&(ht[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&z(R)),I.__cacheKey=wt,I.__webglTexture=ht[wt].texture}return q}function Z(I,R,q){return Math.floor(Math.floor(I/q)/R)}function ot(I,R,q,vt){const wt=I.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,q,vt,R.data);else{wt.sort((O,at)=>O.start-at.start);let Rt=0;for(let O=1;O<wt.length;O++){const at=wt[Rt],nt=wt[O],Ct=at.start+at.count,Tt=Z(nt.start,R.width,4),Pt=Z(at.start,R.width,4);nt.start<=Ct+1&&Tt===Pt&&Z(nt.start+nt.count-1,R.width,4)===Tt?at.count=Math.max(at.count,nt.start+nt.count-at.start):(++Rt,wt[Rt]=nt)}wt.length=Rt+1;const et=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let O=0,at=wt.length;O<at;O++){const nt=wt[O],Ct=Math.floor(nt.start/4),Tt=Math.ceil(nt.count/4),Pt=Ct%R.width,qt=Math.floor(Ct/R.width),le=Tt,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,qt,le,St,q,vt,R.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function tt(I,R,q){let vt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(vt=i.TEXTURE_3D);const ht=rt(I,R),wt=R.source;e.bindTexture(vt,I.__webglTexture,i.TEXTURE0+q);const Rt=n.get(wt);if(wt.version!==Rt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const St=xe.getPrimaries(xe.workingColorSpace),Zt=R.colorSpace===is?null:xe.getPrimaries(R.colorSpace),re=R.colorSpace===is||St===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let st=_(R.image,!1,s.maxTextureSize);st=Wt(R,st);const Et=o.convert(R.format,R.colorSpace),O=o.convert(R.type);let at=w(R.internalFormat,Et,O,R.normalized,R.colorSpace,R.isVideoTexture);j(vt,R);let nt;const Ct=R.mipmaps,Tt=R.isVideoTexture!==!0,Pt=Rt.__version===void 0||ht===!0,qt=wt.dataReady,le=b(R,st);if(R.isDepthTexture)at=M(R.format===Hi,R.type),Pt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,at,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,at,st.width,st.height,0,Et,O,null));else if(R.isDataTexture)if(Ct.length>0){Tt&&Pt&&e.texStorage2D(i.TEXTURE_2D,le,at,Ct[0].width,Ct[0].height);for(let St=0,Zt=Ct.length;St<Zt;St++)nt=Ct[St],Tt?qt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,nt.width,nt.height,Et,O,nt.data):e.texImage2D(i.TEXTURE_2D,St,at,nt.width,nt.height,0,Et,O,nt.data);R.generateMipmaps=!1}else Tt?(Pt&&e.texStorage2D(i.TEXTURE_2D,le,at,st.width,st.height),qt&&ot(R,st,Et,O)):e.texImage2D(i.TEXTURE_2D,0,at,st.width,st.height,0,Et,O,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Tt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,at,Ct[0].width,Ct[0].height,st.depth);for(let St=0,Zt=Ct.length;St<Zt;St++)if(nt=Ct[St],R.format!==ii)if(Et!==null)if(Tt){if(qt)if(R.layerUpdates.size>0){const re=wh(nt.width,nt.height,R.format,R.type);for(const Nt of R.layerUpdates){const Ce=nt.data.subarray(Nt*re/nt.data.BYTES_PER_ELEMENT,(Nt+1)*re/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Nt,nt.width,nt.height,1,Et,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,nt.width,nt.height,st.depth,Et,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,at,nt.width,nt.height,st.depth,0,nt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,nt.width,nt.height,st.depth,Et,O,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,at,nt.width,nt.height,st.depth,0,Et,O,nt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Tt&&Pt&&e.texStorage2D(i.TEXTURE_2D,le,at,Ct[0].width,Ct[0].height);for(let St=0,Zt=Ct.length;St<Zt;St++)nt=Ct[St],R.format!==ii?Et!==null?Tt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,nt.width,nt.height,Et,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,St,at,nt.width,nt.height,0,nt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?qt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,nt.width,nt.height,Et,O,nt.data):e.texImage2D(i.TEXTURE_2D,St,at,nt.width,nt.height,0,Et,O,nt.data)}else if(R.isDataArrayTexture)if(Tt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,le,at,st.width,st.height,st.depth),qt)if(R.layerUpdates.size>0){const St=wh(st.width,st.height,R.format,R.type);for(const Zt of R.layerUpdates){const re=st.data.subarray(Zt*St/st.data.BYTES_PER_ELEMENT,(Zt+1)*St/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,st.width,st.height,1,Et,O,re)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Et,O,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,st.width,st.height,st.depth,0,Et,O,st.data);else if(R.isData3DTexture)Tt?(Pt&&e.texStorage3D(i.TEXTURE_3D,le,at,st.width,st.height,st.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Et,O,st.data)):e.texImage3D(i.TEXTURE_3D,0,at,st.width,st.height,st.depth,0,Et,O,st.data);else if(R.isFramebufferTexture){if(Pt)if(Tt)e.texStorage2D(i.TEXTURE_2D,le,at,st.width,st.height);else{let St=st.width,Zt=st.height;for(let re=0;re<le;re++)e.texImage2D(i.TEXTURE_2D,re,at,St,Zt,0,Et,O,null),St>>=1,Zt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){const St=i.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),st.parentNode!==St){St.appendChild(st),f.add(R),St.onpaint=Zt=>{const re=Zt.changedElements;for(const Nt of f)re.includes(Nt.image)&&(Nt.needsUpdate=!0)},St.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{const re=i.RGBA,Nt=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,re,Nt,Ce,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Tt&&Pt){const St=$t(Ct[0]);e.texStorage2D(i.TEXTURE_2D,le,at,St.width,St.height)}for(let St=0,Zt=Ct.length;St<Zt;St++)nt=Ct[St],Tt?qt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Et,O,nt):e.texImage2D(i.TEXTURE_2D,St,at,Et,O,nt);R.generateMipmaps=!1}else if(Tt){if(Pt){const St=$t(st);e.texStorage2D(i.TEXTURE_2D,le,at,St.width,St.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,O,st)}else e.texImage2D(i.TEXTURE_2D,0,at,Et,O,st);v(R)&&R.mipmapsAutoUpdate===!0&&y(vt),Rt.__version=wt.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function dt(I,R,q){if(R.image.length!==6)return;const vt=rt(I,R),ht=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);const wt=n.get(ht);if(ht.version!==wt.__version||vt===!0){e.activeTexture(i.TEXTURE0+q);const Rt=xe.getPrimaries(xe.workingColorSpace),et=R.colorSpace===is?null:xe.getPrimaries(R.colorSpace),st=R.colorSpace===is||Rt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const Et=R.isCompressedTexture||R.image[0].isCompressedTexture,O=R.image[0]&&R.image[0].isDataTexture,at=[];for(let Nt=0;Nt<6;Nt++)!Et&&!O?at[Nt]=_(R.image[Nt],!0,s.maxCubemapSize):at[Nt]=O?R.image[Nt].image:R.image[Nt],at[Nt]=Wt(R,at[Nt]);const nt=at[0],Ct=o.convert(R.format,R.colorSpace),Tt=o.convert(R.type);let Pt=w(R.internalFormat,Ct,Tt,R.normalized,R.colorSpace);const qt=R.isVideoTexture!==!0,le=wt.__version===void 0||vt===!0,St=ht.dataReady;let Zt=b(R,nt);j(i.TEXTURE_CUBE_MAP,R);let re;if(R.isDepthTexture){if(Pt=M(R.format===Hi,R.type),le)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,nt.width,nt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,nt.width,nt.height,0,Ct,Tt,null)}else if(Et){qt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Pt,nt.width,nt.height);for(let Nt=0;Nt<6;Nt++){re=at[Nt].mipmaps;for(let Ce=0;Ce<re.length;Ce++){const sn=re[Ce];R.format!==ii?Ct!==null?qt?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ce,0,0,sn.width,sn.height,Ct,sn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ce,Pt,sn.width,sn.height,0,sn.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ce,0,0,sn.width,sn.height,Ct,Tt,sn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ce,Pt,sn.width,sn.height,0,Ct,Tt,sn.data)}}}else{if(re=R.mipmaps,qt&&le){re.length>0&&Zt++;const Nt=$t(at[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Pt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(O){qt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,at[Nt].width,at[Nt].height,Ct,Tt,at[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,at[Nt].width,at[Nt].height,0,Ct,Tt,at[Nt].data);for(let Ce=0;Ce<re.length;Ce++){const $i=re[Ce].image[Nt].image;qt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ce+1,0,0,$i.width,$i.height,Ct,Tt,$i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ce+1,Pt,$i.width,$i.height,0,Ct,Tt,$i.data)}}else{qt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Ct,Tt,at[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,Ct,Tt,at[Nt]);for(let Ce=0;Ce<re.length;Ce++){const sn=re[Ce];qt?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ce+1,0,0,Ct,Tt,sn.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Ce+1,Pt,Ct,Tt,sn.image[Nt])}}}v(R)&&R.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),wt.__version=ht.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function pt(I,R,q,vt,ht,wt){const Rt=o.convert(q.format,q.colorSpace),et=o.convert(q.type),st=w(q.internalFormat,Rt,et,q.normalized,q.colorSpace),Et=n.get(R),O=n.get(q);if(O.__renderTarget=R,!Et.__hasExternalTextures){const at=Math.max(1,R.width>>wt),nt=Math.max(1,R.height>>wt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,wt,st,at,nt,R.depth,0,Rt,et,null):e.texImage2D(ht,wt,st,at,nt,0,Rt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),At(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ht,O.__webglTexture,0,be(R)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ht,O.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(I,R,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer){const vt=R.depthTexture,ht=vt&&vt.isDepthTexture?vt.type:null,wt=M(R.stencilBuffer,ht),Rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(R),wt,R.width,R.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(R),wt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,wt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,I)}else{const vt=R.textures;for(let ht=0;ht<vt.length;ht++){const wt=vt[ht],Rt=o.convert(wt.format,wt.colorSpace),et=o.convert(wt.type),st=w(wt.internalFormat,Rt,et,wt.normalized,wt.colorSpace);At(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(R),st,R.width,R.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(R),st,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,st,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(I,R,q){const vt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ht=n.get(R.depthTexture);ht.__renderTarget=R;const wt=vt?R.depthTexture.image[0]:R.depthTexture.image;(!ht.__webglTexture||wt.width!==R.width||wt.height!==R.height)&&(wt.width=R.width,wt.height=R.height,R.depthTexture.needsUpdate=!0),vt?J(R.depthTexture,0):lt(R.depthTexture,0);const Rt=ht.__webglTexture,et=be(R),st=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Et=R.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===fs)At(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,st,Rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Et,st,Rt,0);else if(R.depthTexture.format===Hi)At(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,st,Rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Et,st,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ot(I){const R=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const vt=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),vt){const ht=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,vt.removeEventListener("dispose",ht)};vt.addEventListener("dispose",ht),R.__depthDisposeCallback=ht}R.__boundDepthTexture=vt}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(q)for(let vt=0;vt<6;vt++)It(R.__webglFramebuffer[vt],I,vt);else I.texture.mipmaps.length>0?It(R.__webglFramebuffer[0],I,0):It(R.__webglFramebuffer,I,0);else if(q){R.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[vt]),R.__webglDepthbuffer[vt]===void 0)R.__webglDepthbuffer[vt]=i.createRenderbuffer(),Bt(R.__webglDepthbuffer[vt],I,!1);else{const ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,wt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Bt(R.__webglDepthbuffer,I,!1);else{const ht=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(I,R,q){const vt=n.get(I);R!==void 0&&pt(vt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ot(I)}function se(I){const R=I.texture,q=n.get(I),vt=n.get(R);I.addEventListener("dispose",C),E(I);const ht=I.textures,wt=I.isWebGLCubeRenderTarget===!0,Rt=ht.length>1;if(Rt||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=R.version,r.memory.textures++),wt){q.__webglFramebuffer=[];for(let et=0;et<6;et++)if(R.mipmaps.length>0){q.__webglFramebuffer[et]=[];for(let st=0;st<R.mipmaps.length;st++)q.__webglFramebuffer[et][st]=i.createFramebuffer()}else q.__webglFramebuffer[et]=i.createFramebuffer()}else{if(R.mipmaps.length>0){q.__webglFramebuffer=[];for(let et=0;et<R.mipmaps.length;et++)q.__webglFramebuffer[et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let et=0,st=ht.length;et<st;et++){const Et=n.get(ht[et]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&At(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let et=0;et<ht.length;et++){const st=ht[et];q.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[et]);const Et=o.convert(st.format,st.colorSpace),O=o.convert(st.type),at=w(st.internalFormat,Et,O,st.normalized,st.colorSpace,I.isXRRenderTarget===!0),nt=be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,at,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,q.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),j(i.TEXTURE_CUBE_MAP,R);for(let et=0;et<6;et++)if(R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)pt(q.__webglFramebuffer[et][st],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,st);else pt(q.__webglFramebuffer[et],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);v(R)?y(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let et=0,st=ht.length;et<st;et++){const Et=ht[et],O=n.get(Et);let at=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,O.__webglTexture),j(at,Et),pt(q.__webglFramebuffer,I,Et,i.COLOR_ATTACHMENT0+et,at,0),v(Et)&&y(at)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,vt.__webglTexture),j(et,R),R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)pt(q.__webglFramebuffer[st],I,R,i.COLOR_ATTACHMENT0,et,st);else pt(q.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,et,0);v(R)?y(et):R.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ot(I)}function F(I){const R=I.textures;for(let q=0,vt=R.length;q<vt;q++){const ht=R[q];if(v(ht)&&ht.mipmapsAutoUpdate===!0){const wt=S(I),Rt=n.get(ht).__webglTexture;e.bindTexture(wt,Rt),y(wt),e.unbindTexture()}}}const Ie=[];function Jt(I){if(I.samples>0){if(At(I)===!1){const R=I.textures,q=I.width,vt=I.height;let ht=i.COLOR_BUFFER_BIT;const wt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(I),et=R.length>1;if(et)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const O=n.get(R[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,q,vt,0,0,q,vt,ht,i.NEAREST),c===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ie.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);const O=n.get(R[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){const R=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function be(I){return Math.min(s.maxSamples,I.samples)}function At(I){const R=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function De(I){const R=r.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function Wt(I,R){const q=I.colorSpace,vt=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Ea&&q!==is&&(xe.getTransfer(q)===Re?(vt!==ii||ht!==Rn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",q)),R}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=ct,this.resetTextureUnits=X,this.getTextureUnits=G,this.setTextureUnits=it,this.setTexture2D=lt,this.setTexture2DArray=_t,this.setTexture3D=ut,this.setTextureCube=J,this.rebindTextures=Xt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=At,this.dispose=N}function Hx(i,t){function e(n,s=is){let o;const r=xe.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_f)return i.BYTE;if(n===vf)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Yc)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===bf)return i.RGB;if(n===ii)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===Fs)return i.RG;if(n===jc)return i.RG_INTEGER;if(n===Qc)return i.RGBA_INTEGER;if(n===ha||n===fa||n===ua||n===da)if(r===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ha)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ha)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===tc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===oc||n===rc||n===ac||n===lc||n===Sa||n===cc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===sc||n===oc)return r===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===rc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===ac)return o.COMPRESSED_R11_EAC;if(n===lc)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return o.COMPRESSED_RG11_EAC;if(n===cc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hc||n===fc||n===uc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===Mc||n===yc||n===Sc||n===bc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===hc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return r===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Ec||n===Tc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===wc)return r===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Rc||n===ba||n===Pc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ac)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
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

}`;class Wx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Gf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new bn({vertexShader:Gx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xx extends ps{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null;const x=typeof XRWebGLBinding<"u",m=new Wx,g={},_=e.getContextAttributes();let v=null,y=null;const S=[],w=[],M=new mt;let b=null,E=null;const A=new qn;A.viewport=new Ge;const T=new qn;T.viewport=new Ge;const C=[A,T],L=new Qp;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let lt=S[V];return lt===void 0&&(lt=new ul,S[V]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(V){let lt=S[V];return lt===void 0&&(lt=new ul,S[V]=lt),lt.getGripSpace()},this.getHand=function(V){let lt=S[V];return lt===void 0&&(lt=new ul,S[V]=lt),lt.getHandSpace()};function H(V){const lt=w.indexOf(V.inputSource);if(lt===-1)return;const _t=S[lt];_t!==void 0&&(_t.update(V.inputSource,V.frame,l||r),_t.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let V=0;V<S.length;V++){const lt=w[V];lt!==null&&(w[V]=null,S[V].disconnect(lt))}D=null,N=null,m.reset();for(const V in g)delete g[V];if(t.setRenderTarget(v),u=null,d=null,f=null,s=null,y=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),E!==null){const V=E.camera;V.fov=E.fov,V.zoom=E.zoom,V.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){o=V,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,ut=null,J=null;_.depth&&(J=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=_.stencil?Hi:fs,ut=_.stencil?Os:wi);const xt={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Bn(d.textureWidth,d.textureHeight,{format:ii,type:Rn,depthTexture:new Bs(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Bn(u.framebufferWidth,u.framebufferHeight,{format:ii,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(V){for(let lt=0;lt<V.removed.length;lt++){const _t=V.removed[lt],ut=w.indexOf(_t);ut>=0&&(w[ut]=null,S[ut].disconnect(_t))}for(let lt=0;lt<V.added.length;lt++){const _t=V.added[lt];let ut=w.indexOf(_t);if(ut===-1){for(let xt=0;xt<S.length;xt++)if(xt>=w.length){w.push(_t),ut=xt;break}else if(w[xt]===null){w[xt]=_t,ut=xt;break}if(ut===-1)break}const J=S[ut];J&&J.connect(_t)}}function W(V,lt){lt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(lt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let lt=V.near,_t=V.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),L.near=T.near=A.near=lt,L.far=T.far=A.far=_t,(D!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,N=L.far),L.layers.mask=V.layers.mask|6,A.layers.mask=L.layers.mask&-5,T.layers.mask=L.layers.mask&-3;const ut=V.parent,J=L.cameras;W(L,ut);for(let xt=0;xt<J.length;xt++)W(J[xt],ut);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&V.isPerspectiveCamera&&(E={camera:V,fov:V.fov,zoom:V.zoom}),X(V,L,ut)};function X(V,lt,_t){_t===null?V.matrix.copy(lt.matrixWorld):(V.matrix.copy(_t.matrixWorld),V.matrix.invert(),V.matrix.multiply(lt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(lt.projectionMatrix),V.projectionMatrixInverse.copy(lt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=lr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(V){return g[V]};let G=null;function it(V,lt){if(h=lt.getViewerPose(l||r),p=lt,h!==null){const _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let ut=!1;_t.length!==L.cameras.length&&(L.cameras.length=0,ut=!0);for(let yt=0;yt<_t.length;yt++){const j=_t[yt];let rt=null;if(u!==null)rt=u.getViewport(j);else{const ot=f.getViewSubImage(d,j);rt=ot.viewport,yt===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let Z=C[yt];Z===void 0&&(Z=new qn,Z.layers.enable(yt),Z.viewport=new Ge,C[yt]=Z),Z.matrix.fromArray(j.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(j.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(rt.x,rt.y,rt.width,rt.height),yt===0&&(L.matrix.copy(Z.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ut===!0&&L.cameras.push(Z)}const J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const yt=f.getDepthInformation(_t[0]);yt&&yt.isValid&&yt.texture&&m.init(yt,s.renderState)}if(J&&J.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let yt=0;yt<_t.length;yt++){const j=_t[yt].camera;if(j){let rt=g[j];rt||(rt=new Gf,g[j]=rt);const Z=f.getCameraImage(j);rt.sourceTexture=Z}}}}for(let _t=0;_t<S.length;_t++){const ut=w[_t],J=S[_t];ut!==null&&J!==void 0&&J.update(ut,lt,l||r)}G&&G(V,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),p=null}const ct=new iu;ct.setAnimationLoop(it),this.setAnimationLoop=function(V){G=V},this.dispose=function(){}}}const qx=new _e,du=new ne;du.set(-1,0,0,0,1,0,0,0,1);function Yx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,v,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(m,g):g.isMeshLambertMaterial?(o(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(m,g),f(m,g)):g.isMeshPhongMaterial?(o(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,y)):g.isMeshMatcapMaterial?(o(m,g),p(m,g)):g.isMeshDepthMaterial?o(m,g):g.isMeshDistanceMaterial?(o(m,g),x(m,g)):g.isMeshNormalMaterial?o(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,_,v):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===wn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===wn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=t.get(g),v=_.envMap,y=_.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(du),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){const _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zx(i,t,e,n){let s={},o={};function r(_,v){const y=v.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,v){let y=s[_.id];y===void 0&&(p(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",m));const S=v.program;n.updateUBOMapping(_,S);const w=t.render.frame;o[_.id]!==w&&(l(_),o[_.id]=w)}function c(_){const v=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(_){const v=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,M=y.length;w<M;w++){const b=y[w];if(Array.isArray(b))for(let E=0,A=b.length;E<A;E++)h(b[E],w,E,S);else h(b,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,y,S){if(d(_,v,y,S)===!0){const w=_.__offset,M=_.value;if(Array.isArray(M)){let b=0;for(let E=0;E<M.length;E++){const A=M[E],T=x(A,!0);f(A,_.__data,b),b+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else f(M,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function f(_,v,y){typeof _=="number"||typeof _=="boolean"?v[y]=_:_.isMatrix3?(v[y]=_.elements[0],v[y+1]=_.elements[1],v[y+2]=_.elements[2],v[y+3]=0,v[y+4]=_.elements[3],v[y+5]=_.elements[4],v[y+6]=_.elements[5],v[y+7]=0,v[y+8]=_.elements[6],v[y+9]=_.elements[7],v[y+10]=_.elements[8],v[y+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-y),y):_.toArray(v,y)}function d(_,v,y,S){const w=_.value,M=v+"_"+y;if(Array.isArray(w)){S[M]===void 0&&(S[M]=[]);const b=S[M];let E=!1;for(let A=0;A<w.length;A++)u(w[A],b,A)===!0&&(E=!0);return E}return u(w,S,M)}function u(_,v,y){if(v[y]===void 0)return typeof _=="number"||typeof _=="boolean"?v[y]=_:ArrayBuffer.isView(_)?v[y]=_.slice():v[y]=_.clone(),!0;{const S=v[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){const v=_.uniforms;let y=0;const S=16;for(let M=0,b=v.length;M<b;M++){const E=Array.isArray(v[M])?v[M]:[v[M]];for(let A=0,T=E.length;A<T;A++){const C=E[A],L=Array.isArray(C.value)?C.value:[C.value],D=Array.isArray(v[M])||Array.isArray(C.value);let N=y;for(let z=0,K=L.length;z<K;z++){const W=L[z],X=x(W,D),G=y%S,it=G%X.boundary,ct=G+it;y+=it,ct!==0&&S-ct<X.storage&&(y+=S-ct),z===0&&(N=y),y+=X.storage}const H=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new H((y-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}const w=y%S;return w>0&&(y+=S-w),_.__size=y,_.__cache={},this}function x(_,v){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):te("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){const v=_.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function g(){for(const _ in s)i.deleteBuffer(s[_]);s={},o={}}return{bind:r,update:a,dispose:g}}const $x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ui=null;function Kx(){return ui===null&&(ui=new Ha($x,16,16,Fs,Ln),ui.name="DFG_LUT",ui.minFilter=Cn,ui.magFilter=Cn,ui.wrapS=ki,ui.wrapT=ki,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}class Jx{constructor(t={}){const{canvas:e=vd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Rn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const x=u,m=new Set([Qc,jc,Jc]),g=new Set([Rn,wi,or,Os,Zc,$c]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let S=null,w=null;const M=[],b=[];let E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let T=!1,C=null,L=null,D=null,N=null;this._outputColorSpace=gn;let H=0,z=0,K=null,W=-1,X=null;const G=new Ge,it=new Ge;let ct=null;const V=new Qt(0);let lt=0,_t=e.width,ut=e.height,J=1,xt=null,Ft=null;const yt=new Ge(0,0,_t,ut),j=new Ge(0,0,_t,ut);let rt=!1;const Z=new cr,ot=new r0;let tt=!1,dt=!1;const pt=new _e,Bt=new U,It=new Ge,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function se(){return K===null?J:1}let F=n;function Ie(P,B){return e.getContext(P,B)}let Jt,be,At,De,Wt,$t,I,R,q,vt,ht,wt,Rt,et,st,Et,O,at,nt,Ct,Tt,Pt,qt;try{const P={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kc}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),F===null){const B="webgl2";if(F=Ie(B,P),F===null)throw Ie(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}le()}catch(P){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ve("WebGLRenderer: "+P.message),P}function le(){Jt=new t2(F),Jt.init(),Tt=new Hx(F,Jt),be=new Vg(F,Jt,t,Tt),At=new Bx(F,Jt),be.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),L=F.createFramebuffer(),D=F.createFramebuffer(),N=F.createFramebuffer(),De=new i2(F),Wt=new Ex,$t=new kx(F,Jt,At,Wt,be,Tt,De),I=new Qg(A),R=new om(F),Pt=new Hg(F,R),q=new e2(F,R,De,Pt),vt=new o2(F,q,R,Pt,De),at=new s2(F,be,$t),st=new Wg(Wt),ht=new wx(A,I,Jt,be,Pt,st),wt=new Yx(A,Wt),Rt=new Ax,et=new Ix(Jt),O=new kg(A,I,At,vt,p,c),Et=new Fx(A,vt,be),qt=new Zx(F,De,be,At),nt=new Gg(F,Jt,De),Ct=new n2(F,Jt,De),De.programs=ht.programs,A.capabilities=be,A.extensions=Jt,A.properties=Wt,A.renderLists=Rt,A.shadowMap=Et,A.state=At,A.info=De}x!==Rn&&(E=new a2(x,e.width,e.height,a,s,o));const St=new Xx(A,F);this.xr=St,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=Jt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Jt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(P){P!==void 0&&(J=P,this.setSize(_t,ut,!1))},this.getSize=function(P){return P.set(_t,ut)},this.setSize=function(P,B,Q=!0){if(St.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=P,ut=B,e.width=Math.floor(P*J),e.height=Math.floor(B*J),Q===!0&&(e.style.width=P+"px",e.style.height=B+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,B)},this.getDrawingBufferSize=function(P){return P.set(_t*J,ut*J).floor()},this.setDrawingBufferSize=function(P,B,Q){_t=P,ut=B,J=Q,e.width=Math.floor(P*Q),e.height=Math.floor(B*Q),this.setViewport(0,0,P,B)},this.setEffects=function(P){if(x===Rn){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let B=0;B<P.length;B++)if(P[B].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(G)},this.getViewport=function(P){return P.copy(yt)},this.setViewport=function(P,B,Q,Y){P.isVector4?yt.set(P.x,P.y,P.z,P.w):yt.set(P,B,Q,Y),At.viewport(G.copy(yt).multiplyScalar(se()).round())},this.getScissor=function(P){return P.copy(j)},this.setScissor=function(P,B,Q,Y){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,B,Q,Y),At.scissor(it.copy(j).multiplyScalar(se()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(P){At.setScissorTest(rt=P)},this.setOpaqueSort=function(P){xt=P},this.setTransparentSort=function(P){Ft=P},this.getClearColor=function(P){return P.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(P=!0,B=!0,Q=!0){let Y=0;if(P){let $=!1;if(K!==null){const Lt=K.texture.format;$=m.has(Lt)}if($){const Lt=K.texture.type,kt=g.has(Lt),Dt=O.getClearColor(),zt=O.getClearAlpha(),Vt=Dt.r,ie=Dt.g,me=Dt.b;kt?(_[0]=Vt,_[1]=ie,_[2]=me,_[3]=zt,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=Vt,v[1]=ie,v[2]=me,v[3]=zt,F.clearBufferiv(F.COLOR,0,v))}else Y|=F.COLOR_BUFFER_BIT}B&&(Y|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),O.dispose(),Rt.dispose(),et.dispose(),$t.dispose(),Wt.dispose(),I.dispose(),vt.dispose(),q.dispose(),Pt.dispose(),qt.dispose(),ht.dispose(),St.dispose(),St.removeEventListener("sessionstart",w0),St.removeEventListener("sessionend",E0),ms.stop()};function Zt(P){P.preventDefault(),Aa("WebGLRenderer: Context Lost."),T=!0}function re(){Aa("WebGLRenderer: Context Restored."),T=!1;const P=De.autoReset,B=Et.enabled,Q=Et.autoUpdate,Y=Et.needsUpdate,$=Et.type;le(),De.autoReset=P,Et.enabled=B,Et.autoUpdate=Q,Et.needsUpdate=Y,Et.type=$}function Nt(P){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ce(P){const B=P.target;B.removeEventListener("dispose",Ce),sn(B)}function sn(P){$i(P),Wt.remove(P)}function $i(P){const B=Wt.get(P).programs;B!==void 0&&(B.forEach(function(Q){ht.releaseProgram(Q)}),P.isShaderMaterial&&ht.releaseShaderCache(P))}this.renderBufferDirect=function(P,B,Q,Y,$,Lt){B===null&&(B=Ot);const kt=$.isMesh&&$.matrixWorld.determinantAffine()<0,Dt=ku(P,B,Q,Y,$);At.setMaterial(Y,kt);let zt=Q.index,Vt=1;if(Y.wireframe===!0){if(zt=q.getWireframeAttribute(Q),zt===void 0)return;Vt=2}const ie=Q.drawRange,me=Q.attributes.position;let Ht=ie.start*Vt,ge=(ie.start+ie.count)*Vt;Lt!==null&&(Ht=Math.max(Ht,Lt.start*Vt),ge=Math.min(ge,(Lt.start+Lt.count)*Vt)),zt!==null?(Ht=Math.max(Ht,0),ge=Math.min(ge,zt.count)):me!=null&&(Ht=Math.max(Ht,0),ge=Math.min(ge,me.count));const qe=ge-Ht;if(qe<0||qe===1/0)return;Pt.setup($,Y,Dt,Q,zt);let Fe,Ne=nt;if(zt!==null&&(Fe=R.get(zt),Ne=Ct,Ne.setIndex(Fe)),$.isMesh)Y.wireframe===!0?(At.setLineWidth(Y.wireframeLinewidth*se()),Ne.setMode(F.LINES)):Ne.setMode(F.TRIANGLES);else if($.isLine){let un=Y.linewidth;un===void 0&&(un=1),At.setLineWidth(un*se()),$.isLineSegments?Ne.setMode(F.LINES):$.isLineLoop?Ne.setMode(F.LINE_LOOP):Ne.setMode(F.LINE_STRIP)}else $.isPoints?Ne.setMode(F.POINTS):$.isSprite&&Ne.setMode(F.TRIANGLES);if($.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Ne.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const un=$._multiDrawStarts,Gt=$._multiDrawCounts,_n=$._multiDrawCount,we=zt?R.get(zt).bytesPerElement:1,gs=Wt.get(Y).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)gs.setValue(F,"_gl_DrawID",dn),Ne.render(un[dn]/we,Gt[dn])}else if($.isInstancedMesh)Ne.renderInstances(Ht,qe,$.count);else if(Q.isInstancedBufferGeometry){const un=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Gt=Math.min(Q.instanceCount,un);Ne.renderInstances(Ht,qe,Gt)}else Ne.render(Ht,qe)};function b0(P,B,Q,Y){C!==null&&P.isNodeMaterial&&C.setObject(Y,P),tt===!0&&st.setState(P,Q,!1),P.transparent===!0&&P.side===ln&&P.forceSinglePass===!1?(P.side=wn,P.needsUpdate=!0,To(P,B,Y),P.side=zs,P.needsUpdate=!0,To(P,B,Y),P.side=ln):To(P,B,Y)}this.compile=function(P,B,Q=null){Q===null&&(Q=P),C!==null&&C.renderStart(P,B,Q),w=et.get(Q),w.init(B),b.push(w),Q.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),P!==Q&&P.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),dt=this.localClippingEnabled,tt=st.init(this.clippingPlanes,dt),tt===!0&&st.setGlobalState(this.clippingPlanes,B),C!==null&&Et.render(w.state.shadowsArray,Q,B);const Y=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Lt=$.material;if(Lt)if(Array.isArray(Lt))for(let kt=0;kt<Lt.length;kt++){const Dt=Lt[kt];b0(Dt,Q,B,$),Y.add(Dt)}else b0(Lt,Q,B,$),Y.add(Lt)}),w=b.pop(),C!==null&&C.renderEnd(),Y},this.compileAsync=function(P,B,Q=null){const Y=this.compile(P,B,Q);return new Promise($=>{function Lt(){if(Y.forEach(function(kt){const zt=Wt.get(kt).currentProgram;(zt===void 0||zt.isReady())&&Y.delete(kt)}),Y.size===0){$(P);return}setTimeout(Lt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let el=null;function Fu(P){el&&el(P)}function w0(){ms.stop()}function E0(){ms.start()}const ms=new iu;ms.setAnimationLoop(Fu),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(P){el=P,St.setAnimationLoop(P),P===null?ms.stop():ms.start()},St.addEventListener("sessionstart",w0),St.addEventListener("sessionend",E0),this.render=function(P,B){if(B!==void 0&&B.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;C!==null&&C.renderStart(P,B);const Q=St.enabled===!0&&St.isPresenting===!0,Y=E!==null&&(K===null||Q)&&E.begin(A,K);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(B),B=St.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,B,K),w=et.get(P,b.length),w.init(B),w.state.textureUnits=$t.getTextureUnits(),b.push(w),pt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ot.setFromArrayCamera(B):Z.setFromProjectionMatrix(pt,si,B.reversedDepth),dt=this.localClippingEnabled,tt=st.init(this.clippingPlanes,dt),S=Rt.get(P,M.length),S.init(),M.push(S),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){const kt=A.xr.getDepthSensingMesh();kt!==null&&nl(kt,B,-1/0,A.sortObjects)}nl(P,B,0,A.sortObjects),S.finish(),C!==null&&C.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(xt,Ft),Xt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Xt&&O.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),tt===!0&&st.beginShadows();const $=w.state.shadowsArray;if(Et.render($,P,B),tt===!0&&st.endShadows(),(Y&&E.hasRenderPass())===!1){const kt=S.opaque,Dt=S.transmissive;if(w.setupLights(),B.isArrayCamera){const zt=B.cameras;if(Dt.length>0)for(let Vt=0,ie=zt.length;Vt<ie;Vt++){const me=zt[Vt];A0(kt,Dt,P,me)}Xt&&O.render(P);for(let Vt=0,ie=zt.length;Vt<ie;Vt++){const me=zt[Vt];T0(S,P,me,me.viewport)}}else Dt.length>0&&A0(kt,Dt,P,B),Xt&&O.render(P),T0(S,P,B)}K!==null&&z===0&&($t.updateMultisampleRenderTarget(K),$t.updateRenderTargetMipmap(K)),Y&&E.end(A),P.isScene===!0&&P.onAfterRender(A,P,B),Pt.resetDefaultState(),W=-1,X=null,b.pop(),b.length>0?(w=b[b.length-1],$t.setTextureUnits(w.state.textureUnits),tt===!0&&st.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,C!==null&&C.renderEnd()};function nl(P,B,Q,Y){if(P.visible===!1)return;if(P.layers.test(B.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(B);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){const kt=B.isArrayCamera?ot:Z;if(!P.frustumCulled||P.intersectsFrustum(kt)){Y&&It.setFromMatrixPosition(P.matrixWorld).applyMatrix4(pt);const Dt=vt.update(P),zt=P.material;zt.visible&&S.push(P,Dt,zt,Q,It.z,null,B)}}else if(P.isMesh||P.isLine||P.isPoints){const kt=B.isArrayCamera?ot:Z;if(!P.frustumCulled||P.intersectsFrustum(kt)){const Dt=vt.update(P),zt=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),It.copy(P.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),It.copy(Dt.boundingSphere.center)),It.applyMatrix4(P.matrixWorld).applyMatrix4(pt)),Array.isArray(zt)){const Vt=Dt.groups;for(let ie=0,me=Vt.length;ie<me;ie++){const Ht=Vt[ie],ge=zt[Ht.materialIndex];ge&&ge.visible&&S.push(P,Dt,ge,Q,It.z,Ht,B)}}else zt.visible&&S.push(P,Dt,zt,Q,It.z,null,B)}}}const Lt=P.children;for(let kt=0,Dt=Lt.length;kt<Dt;kt++)nl(Lt[kt],B,Q,Y)}function T0(P,B,Q,Y){const{opaque:$,transmissive:Lt,transparent:kt}=P;w.setupLightsView(Q),tt===!0&&st.setGlobalState(A.clippingPlanes,Q),Y&&At.viewport(G.copy(Y)),$.length>0&&Sr($,B,Q),Lt.length>0&&Sr(Lt,B,Q),kt.length>0&&Sr(kt,B,Q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function A0(P,B,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){const Ht=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Bn(1,1,{generateMipmaps:!0,type:Ht?Ln:Rn,minFilter:os,samples:Math.max(4,be.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}const Lt=w.state.transmissionRenderTarget[Y.id],kt=Y.viewport||G;Lt.setSize(kt.z*A.transmissionResolutionScale,kt.w*A.transmissionResolutionScale);const Dt=A.getRenderTarget(),zt=A.getActiveCubeFace(),Vt=A.getActiveMipmapLevel();A.setRenderTarget(Lt),A.getClearColor(V),lt=A.getClearAlpha(),lt<1&&A.setClearColor(16777215,.5),A.clear(),Xt&&O.render(Q);const ie=A.toneMapping;A.toneMapping=Wi;const me=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),tt===!0&&st.setGlobalState(A.clippingPlanes,Y),Sr(P,Q,Y),$t.updateMultisampleRenderTarget(Lt),$t.updateRenderTargetMipmap(Lt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ge=0,qe=B.length;ge<qe;ge++){const Fe=B[ge],{object:Ne,geometry:un,material:Gt,group:_n}=Fe;if(Gt.side===ln&&Ne.layers.test(Y.layers)){const we=Gt.side;Gt.side=wn,Gt.needsUpdate=!0,R0(Ne,Q,Y,un,Gt,_n),Gt.side=we,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&($t.updateMultisampleRenderTarget(Lt),$t.updateRenderTargetMipmap(Lt))}A.setRenderTarget(Dt,zt,Vt),A.setClearColor(V,lt),me!==void 0&&(Y.viewport=me),A.toneMapping=ie}function Sr(P,B,Q){const Y=B.isScene===!0?B.overrideMaterial:null;for(let $=0,Lt=P.length;$<Lt;$++){const kt=P[$],{object:Dt,geometry:zt,group:Vt}=kt;let ie=kt.material;ie.allowOverride===!0&&Y!==null&&(ie=Y),Dt.layers.test(Q.layers)&&R0(Dt,B,Q,zt,ie,Vt)}}function R0(P,B,Q,Y,$,Lt){C!==null&&$.isNodeMaterial&&C.setObject(P,$),P.onBeforeRender(A,B,Q,Y,$,Lt),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(A,B,Q,Y,P,Lt),$.transparent===!0&&$.side===ln&&$.forceSinglePass===!1?($.side=wn,$.needsUpdate=!0,A.renderBufferDirect(Q,B,Y,$,P,Lt),$.side=zs,$.needsUpdate=!0,A.renderBufferDirect(Q,B,Y,$,P,Lt),$.side=ln):A.renderBufferDirect(Q,B,Y,$,P,Lt),P.onAfterRender(A,B,Q,Y,$,Lt)}function P0(P){let B=0;for(const Q of P)Q.texture!==null&&B++;return B}function To(P,B,Q){B.isScene!==!0&&(B=Ot);const Y=Wt.get(P),$=w.state.lights,Lt=w.state.shadowsArray,kt=$.state.version,Dt=ht.getParameters(P,$.state,Lt,B,Q,w.state.lightProbeGridArray),zt=ht.getProgramCacheKey(Dt);let Vt=Y.programs;Y.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;const ie=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Y.envMap=I.get(P.envMap||Y.environment,ie),Y.envMapRotation=Y.environment!==null&&P.envMap===null?B.environmentRotation:P.envMapRotation,Vt===void 0&&(P.addEventListener("dispose",Ce),Vt=new Map,Y.programs=Vt,Y.programVariants=new Map);let me=Vt.get(zt);if(me!==void 0){if(Y.currentProgram===me&&Y.lightsStateVersion===kt)return D0(P,Dt),me}else Dt.uniforms=ht.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,Q,Dt),P.onBeforeCompile(Dt,A),me=ht.acquireProgram(Dt,zt),Vt.set(zt,me),Y.uniforms=Dt.uniforms;const Ht=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ht.clippingPlanes=st.uniform),D0(P,Dt),Y.needsLights=Gu(P),Y.lightsStateVersion=kt,Y.needsLights&&(Ht.ambientLightColor.value=$.state.ambient,Ht.lightProbe.value=$.state.probe,Ht.sunLights.value=$.state.sun,Ht.sunLightShadows.value=$.state.sunShadow,Ht.directionalLights.value=$.state.directional,Ht.directionalLightShadows.value=$.state.directionalShadow,Ht.spotLights.value=$.state.spot,Ht.spotLightShadows.value=$.state.spotShadow,Ht.rectAreaLights.value=$.state.rectArea,Ht.ltc_1.value=$.state.rectAreaLTC1,Ht.ltc_2.value=$.state.rectAreaLTC2,Ht.pointLights.value=$.state.point,Ht.pointLightShadows.value=$.state.pointShadow,Ht.hemisphereLights.value=$.state.hemi,Ht.sunShadowMatrix.value=$.state.sunShadowMatrix,Ht.sunShadowCascade.value=$.state.sunShadowCascade,Ht.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ht.spotLightMatrix.value=$.state.spotLightMatrix,Ht.spotLightMap.value=$.state.spotLightMap,Ht.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=P0(w.state.lightProbeGridArray),Y.currentProgram=me,Y.uniformsList=null,me}function Bu(P,B,Q,Y,$){const Lt=Wt.get(P),kt=Lt.currentProgram.id+","+Y+","+$;let Dt=Lt.programVariants.get(kt);return Dt===void 0?(Dt=To(P,B,Q),Lt.programVariants.set(kt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=Y,Lt.toneMapping=$),Dt}function C0(P){if(P.uniformsList===null){const B=P.currentProgram.getUniforms();P.uniformsList=ma.seqWithValue(B.seq,P.uniforms)}return P.uniformsList}function D0(P,B){const Q=Wt.get(P);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function ku(P,B,Q,Y,$){B.isScene!==!0&&(B=Ot),$t.resetTextureUnits();const Lt=B.fog,kt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Dt=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:xe.workingColorSpace,zt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Vt=I.get(Y.envMap||kt,zt),ie=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,me=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!Q.morphAttributes.position,ge=!!Q.morphAttributes.normal,qe=!!Q.morphAttributes.color;let Fe=Wi;Y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Fe=A.toneMapping);const Ne=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,un=Ne!==void 0?Ne.length:0,Gt=Wt.get(Y),_n=w.state.lights;if(tt===!0&&(dt===!0||P!==X)){const ke=P===X&&Y.id===W;st.setState(Y,P,ke)}let we=!1,gs=!1;Y.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==_n.state.version||$.isBatchedMesh&&Gt.batching===!1||!$.isBatchedMesh&&Gt.batching===!0||$.isBatchedMesh&&Gt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Gt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Gt.instancing===!1||!$.isInstancedMesh&&Gt.instancing===!0||$.isSkinnedMesh&&Gt.skinning===!1||!$.isSkinnedMesh&&Gt.skinning===!0||$.isInstancedMesh&&Gt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Gt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Gt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Gt.instancingMorph===!1&&$.morphTexture!==null||Gt.envMap!==Vt||Y.fog===!0&&Gt.fog!==Lt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==st.numPlanes||Gt.numIntersection!==st.numIntersection)||Gt.vertexAlphas!==ie||Gt.vertexTangents!==me||Gt.morphTargets!==Ht||Gt.morphNormals!==ge||Gt.morphColors!==qe||Gt.morphTargetsCount!==un||Gt.numLightProbeGrids!==P0(w.state.lightProbeGridArray)?we=!0:(Gt.outputColorSpace!==Dt||Gt.toneMapping!==Fe)&&(gs=!0):(we=!0,Gt.__version=Y.version);let dn=Gt.currentProgram;(we===!0||gs===!0)&&(dn=gs===!0?Bu(Y,B,$,Dt,Fe):To(Y,B,$),C&&Y.isNodeMaterial&&C.onUpdateProgram(Y,dn,Gt));let br=!1,Ki=!1,xs=!1;const Me=dn.getUniforms(),cn=Gt.uniforms;if(At.useProgram(dn.program)&&(br=!0,Ki=!0,xs=!0),Y.id!==W&&(W=Y.id,Ki=!0),br||X!==P){At.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Me.setValue(F,"projectionMatrix",P.projectionMatrix),Me.setValue(F,"viewMatrix",P.matrixWorldInverse);const on=Me.map.cameraPosition;on!==void 0&&on.setValue(F,Bt.setFromMatrixPosition(P.matrixWorld)),be.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),X!==P&&(X=P,Ki=!0,xs=!0)}if(Gt.needsLights&&(_n.state.sunShadowMap.length>0&&Me.setValue(F,"sunShadowMap",_n.state.sunShadowMap,$t),_n.state.directionalShadowMap.length>0&&Me.setValue(F,"directionalShadowMap",_n.state.directionalShadowMap,$t),_n.state.spotShadowMap.length>0&&Me.setValue(F,"spotShadowMap",_n.state.spotShadowMap,$t),_n.state.pointShadowMap.length>0&&Me.setValue(F,"pointShadowMap",_n.state.pointShadowMap,$t)),$.isSkinnedMesh){Me.setOptional(F,$,"bindMatrix"),Me.setOptional(F,$,"bindMatrixInverse");const ke=$.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Me.setValue(F,"boneTexture",ke.boneTexture,$t))}$.isBatchedMesh&&(Me.setOptional(F,$,"batchingTexture"),Me.setValue(F,"batchingTexture",$._matricesTexture,$t),Me.setOptional(F,$,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",$._indirectTexture,$t),Me.setOptional(F,$,"batchingColorTexture"),$._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",$._colorsTexture,$t));const Kn=Q.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&at.update($,Q,dn),(Ki||Gt.receiveShadow!==$.receiveShadow)&&(Gt.receiveShadow=$.receiveShadow,Me.setValue(F,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Kx()),Ki){if(Me.setValue(F,"toneMappingExposure",A.toneMappingExposure),Gt.needsLights&&Hu(cn,xs),Lt&&Y.fog===!0&&wt.refreshFogUniforms(cn,Lt),wt.refreshMaterialUniforms(cn,Y,J,ut,w.state.transmissionRenderTarget[P.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){const ke=y;let on=0;for(const Ci of w.state.lightProbeGridArray)Ci.texture!==null&&(ke.textures[on]=Ci.texture,ke.min[on]=Ci.boundingBox.min,ke.max[on]=Ci.boundingBox.max,ke.resolution[on]=Ci.resolution,on++);for(const Ci in ke)ke[Ci].length=on;cn.probesSH.value=ke.textures,cn.probesMin.value=ke.min,cn.probesMax.value=ke.max,cn.probesResolution.value=ke.resolution}ma.upload(F,C0(Gt),cn,$t)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ma.upload(F,C0(Gt),cn,$t),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(F,"center",$.center),Me.setValue(F,"modelViewMatrix",$.modelViewMatrix),Me.setValue(F,"normalMatrix",$.normalMatrix),Me.setValue(F,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){const ke=Y.uniformsGroups;for(let on=0,Ci=ke.length;on<Ci;on++){const I0=ke[on];qt.update(I0,dn),qt.bind(I0,dn)}}return dn}function Hu(P,B){P.ambientLightColor.needsUpdate=B,P.lightProbe.needsUpdate=B,P.sunLights.needsUpdate=B,P.sunLightShadows.needsUpdate=B,P.directionalLights.needsUpdate=B,P.directionalLightShadows.needsUpdate=B,P.pointLights.needsUpdate=B,P.pointLightShadows.needsUpdate=B,P.spotLights.needsUpdate=B,P.spotLightShadows.needsUpdate=B,P.rectAreaLights.needsUpdate=B,P.hemisphereLights.needsUpdate=B}function Gu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(P,B,Q){const Y=Wt.get(P);Y.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Wt.get(P.texture).__webglTexture=B,Wt.get(P.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,B){const Q=Wt.get(P);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(P,B=0,Q=0){K=P,H=B,z=Q;let Y=null,$=!1,Lt=!1;if(P){const Dt=Wt.get(P);if(Dt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(F.FRAMEBUFFER,Dt.__webglFramebuffer),G.copy(P.viewport),it.copy(P.scissor),ct=P.scissorTest,At.viewport(G),At.scissor(it),At.setScissorTest(ct),W=-1;return}else if(Dt.__webglFramebuffer===void 0)$t.setupRenderTarget(P);else if(Dt.__hasExternalTextures)$t.rebindTextures(P,Wt.get(P.texture).__webglTexture,Wt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ie=P.depthTexture;if(Dt.__boundDepthTexture!==ie){if(ie!==null&&Wt.has(ie)&&(P.width!==ie.image.width||P.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(P)}}const zt=P.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Lt=!0);const Vt=Wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Vt[B])?Y=Vt[B][Q]:Y=Vt[B],$=!0):P.samples>0&&$t.useMultisampledRTT(P)===!1?Y=Wt.get(P).__webglMultisampledFramebuffer:Array.isArray(Vt)?Y=Vt[Q]:Y=Vt,G.copy(P.viewport),it.copy(P.scissor),ct=P.scissorTest}else G.copy(yt).multiplyScalar(J).floor(),it.copy(j).multiplyScalar(J).floor(),ct=rt;if(Q!==0&&(Y=L),At.bindFramebuffer(F.FRAMEBUFFER,Y)&&At.drawBuffers(P,Y),At.viewport(G),At.scissor(it),At.setScissorTest(ct),$){const Dt=Wt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Dt.__webglTexture,Q)}else if(Lt){const Dt=B;for(let zt=0;zt<P.textures.length;zt++){const Vt=Wt.get(P.textures[zt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+zt,Vt.__webglTexture,Q,Dt)}}else if(P!==null&&Q!==0){const Dt=Wt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,Q)}W=-1};function L0(P){const B=Wt.get(P);return(B.__readFormat!==P.format||B.__readType!==P.type)&&(B.__readFormat=P.format,B.__readType=P.type,B.__formatReadable=be.textureFormatReadable(P.format),B.__typeReadable=be.textureTypeReadable(P.type)),B}this.readRenderTargetPixels=function(P,B,Q,Y,$,Lt,kt,Dt=0){if(!(P&&P.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt],Array.isArray(zt)&&(zt=zt[0])),zt){At.bindFramebuffer(F.FRAMEBUFFER,zt);try{const Vt=P.textures[Dt],ie=Vt.format,me=Vt.type;P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Dt);const Ht=L0(Vt);if(Ht.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ht.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=P.width-Y&&Q>=0&&Q<=P.height-$&&F.readPixels(B,Q,Y,$,Tt.convert(ie),Tt.convert(me),Lt)}finally{const Vt=K!==null?Wt.get(K).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(P,B,Q,Y,$,Lt,kt,Dt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt],Array.isArray(zt)&&(zt=zt[0])),zt)if(B>=0&&B<=P.width-Y&&Q>=0&&Q<=P.height-$){At.bindFramebuffer(F.FRAMEBUFFER,zt);const Vt=P.textures[Dt],ie=Vt.format,me=Vt.type;P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Dt);const Ht=L0(Vt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.bufferData(F.PIXEL_PACK_BUFFER,Lt.byteLength,F.STREAM_READ),F.readPixels(B,Q,Y,$,Tt.convert(ie),Tt.convert(me),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const qe=K!==null?Wt.get(K).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,qe);const Fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Md(F,Fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ge),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Lt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ge),F.deleteSync(Fe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,B=null,Q=0){const Y=Math.pow(2,-Q),$=Math.floor(P.image.width*Y),Lt=Math.floor(P.image.height*Y),kt=B!==null?B.x:0,Dt=B!==null?B.y:0;$t.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,Q,0,0,kt,Dt,$,Lt),At.unbindTexture()},this.copyTextureToTexture=function(P,B,Q=null,Y=null,$=0,Lt=0){let kt,Dt,zt,Vt,ie,me,Ht,ge,qe;const Fe=P.isCompressedTexture?P.mipmaps[Lt]:P.image;if(Q!==null)kt=Q.max.x-Q.min.x,Dt=Q.max.y-Q.min.y,zt=Q.isBox3?Q.max.z-Q.min.z:1,Vt=Q.min.x,ie=Q.min.y,me=Q.isBox3?Q.min.z:0;else{const Me=Math.pow(2,-$);kt=Math.floor(Fe.width*Me),Dt=Math.floor(Fe.height*Me),P.isDataArrayTexture?zt=Fe.depth:P.isData3DTexture?zt=Math.floor(Fe.depth*Me):zt=1,Vt=0,ie=0,me=0}Y!==null?(Ht=Y.x,ge=Y.y,qe=Y.z):(Ht=0,ge=0,qe=0);const Ne=Tt.convert(B.format),un=Tt.convert(B.type);let Gt;B.isData3DTexture?($t.setTexture3D(B,0),Gt=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?($t.setTexture2DArray(B,0),Gt=F.TEXTURE_2D_ARRAY):($t.setTexture2D(B,0),Gt=F.TEXTURE_2D),At.activeTexture(F.TEXTURE0),At.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),At.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),At.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);const _n=At.getParameter(F.UNPACK_ROW_LENGTH),we=At.getParameter(F.UNPACK_IMAGE_HEIGHT),gs=At.getParameter(F.UNPACK_SKIP_PIXELS),dn=At.getParameter(F.UNPACK_SKIP_ROWS),br=At.getParameter(F.UNPACK_SKIP_IMAGES);At.pixelStorei(F.UNPACK_ROW_LENGTH,Fe.width),At.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fe.height),At.pixelStorei(F.UNPACK_SKIP_PIXELS,Vt),At.pixelStorei(F.UNPACK_SKIP_ROWS,ie),At.pixelStorei(F.UNPACK_SKIP_IMAGES,me);const Ki=P.isDataArrayTexture||P.isData3DTexture,xs=B.isDataArrayTexture||B.isData3DTexture;if(P.isDepthTexture){const Me=Wt.get(P),cn=Wt.get(B),Kn=Wt.get(Me.__renderTarget),ke=Wt.get(cn.__renderTarget);At.bindFramebuffer(F.READ_FRAMEBUFFER,Kn.__webglFramebuffer),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let on=0;on<zt;on++)Ki&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(P).__webglTexture,$,me+on),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(B).__webglTexture,Lt,qe+on)),F.blitFramebuffer(Vt,ie,Vt+kt,ie+Dt,Ht,ge,Ht+kt,ge+Dt,F.DEPTH_BUFFER_BIT,F.NEAREST);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||Wt.has(P)){const Me=Wt.get(P),cn=Wt.get(B);At.bindFramebuffer(F.READ_FRAMEBUFFER,D),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,N);for(let Kn=0;Kn<zt;Kn++)Ki?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,$,me+Kn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,$),xs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,cn.__webglTexture,Lt,qe+Kn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,cn.__webglTexture,Lt),$!==0?F.blitFramebuffer(Vt,ie,Vt+kt,ie+Dt,Ht,ge,Ht+kt,ge+Dt,F.COLOR_BUFFER_BIT,F.NEAREST):xs?F.copyTexSubImage3D(Gt,Lt,Ht,ge,qe+Kn,Vt,ie,kt,Dt):F.copyTexSubImage2D(Gt,Lt,Ht,ge,Vt,ie,kt,Dt);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else xs?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(Gt,Lt,Ht,ge,qe,kt,Dt,zt,Ne,un,Fe.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(Gt,Lt,Ht,ge,qe,kt,Dt,zt,Ne,Fe.data):F.texSubImage3D(Gt,Lt,Ht,ge,qe,kt,Dt,zt,Ne,un,Fe):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Lt,Ht,ge,kt,Dt,Ne,un,Fe.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Lt,Ht,ge,Fe.width,Fe.height,Ne,Fe.data):F.texSubImage2D(F.TEXTURE_2D,Lt,Ht,ge,kt,Dt,Ne,un,Fe);At.pixelStorei(F.UNPACK_ROW_LENGTH,_n),At.pixelStorei(F.UNPACK_IMAGE_HEIGHT,we),At.pixelStorei(F.UNPACK_SKIP_PIXELS,gs),At.pixelStorei(F.UNPACK_SKIP_ROWS,dn),At.pixelStorei(F.UNPACK_SKIP_IMAGES,br),Lt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(Gt),At.unbindTexture()},this.initRenderTarget=function(P){Wt.get(P).__webglFramebuffer===void 0&&$t.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?$t.setTextureCube(P,0):P.isData3DTexture?$t.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?$t.setTexture2DArray(P,0):$t.setTexture2D(P,0),At.unbindTexture()},this.resetState=function(){H=0,z=0,K=null,At.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}function jx(i,t=22050){const e={wind:13,birds:17,crickets:11}[i],n=new Float32Array(e*t);let s=325;const o=()=>(s=s*16807%2147483647)/2147483647,r=2*Math.PI;function a(c,l,h,f,d){let u=0;for(let p=0;p<l*t;p++){const x=p/(l*t);u+=r*(h+f*Math.sin(x*3.8-1))/t,n[Math.floor(c*t)+p]+=d*Math.sin(u)*Math.sin(Math.PI*x)**2}}if(i==="wind"){let c=0,l=0;for(let h=0;h<n.length;h++){const f=h/t;c+=.21*(o()-.5-c),l+=.06*(c-l),n[h]=(c-l)*(.09+.028*Math.sin(f*1.6)+.021*Math.cos(f*3.3))}}else if(i==="birds")for(const c of[.55,3.8,9.4,10.65,15]){const l=1700+o()*740;a(c,.23,l,390,.029),a(c+.28,.14,l+270,-210,.023),o()>.4&&a(c+.48,.18,l,180,.016)}else for(let c=.14;c<10.4;c+=.5+o()*.58){const l=3730+o()*140;for(let h=0;h<4;h++)a(c+.049*h,.039,l,27,.012+.005*Math.sin(c))}for(let c=0;c<n.length;c++)n[c]*=Math.min(1,c/(t*.12),(n.length-1-c)/(t*.12));return n}function Qx(){let i,t;function e(){i?.close().catch(()=>{}),i=t=null}function n(s,o){if(!o)return e(),!0;try{if(!i){const a=globalThis.AudioContext||globalThis.webkitAudioContext;i=new a,i.resume().catch(()=>{}),t=["wind","birds","crickets"].map(c=>{const l=i.createBufferSource(),h=i.createGain(),f=jx(c);return l.buffer=i.createBuffer(1,f.length,22050),l.buffer.copyToChannel(f,0),l.loop=!0,h.gain.value=0,l.connect(h).connect(i.destination),l.start(),h.gain})}const r={dawn:[.64,1,0],noon:[1,.43,0],dusk:[.86,.22,.56],night:[.45,0,1]}[s];return t.forEach((a,c)=>a.setTargetAtTime(r[c],i.currentTime,.32)),!0}catch{return e(),!1}}return{mix:n,close:e}}const ro=[["orbit","dawn","村边初醒",-.31,.14,-.68],["courtyard","dawn","井边晨光",.073,.072,-.08],["chicks","noon","雏鸡觅食",-.094,.044,.038],["boys","noon","枣树秋千",.084,.052,.068],["petting","dusk","摸摸大黄",-.074,.066,-.041],["washing","dusk","搓衣板旁",.077,.055,-.087],["afterglow","dusk","屋脊晚霞",-.058,.029,.21],["homecoming","dusk","回望北屋",.034,.018,.05],["threshold","night","门前灯火",-.053,.087,-.036],["moonrise","night","枣树望月",.039,-.028,.13]],ta=8500,t_=new U(0,1,0);function e_(i,t,e,n,s){const o=s*s*s*(10+s*(-15+6*s));i.copy(t).applyAxisAngle(t_,n[3]*o).multiplyScalar(1-n[4]*o).add(e),i.y+=n[5]*o}function n_(i,t,e){const n=E=>document.querySelector("#"+E),s=n("tour"),o=n("hold"),r=n("field"),a=n("reel"),c=Qx(),l=matchMedia("(prefers-reduced-motion: reduce)"),{controls:h,renderer:f}=i,d=new U;let u=-1,p,x,m,g,_;function v(){c.mix(ro[u][1],g)||(r.disabled=!0,r.textContent="无音频",g=!1),r.setAttribute("aria-pressed",String(g))}function y(){u<0||(i.setFilm(null),_?.cancel(),c.close(),u=-1,s.textContent="▶ 看一圈",s.setAttribute("aria-pressed","false"),document.body.classList.remove("touring"),e(!1))}function S(){a.style.setProperty("--progress",(u+p/ta)/ro.length)}function w(E,A,T=0){u=(E+ro.length)%ro.length,p=T,x=A;const[C,L,D]=ro[u];t(C),i.lighting.period.id!==L&&i.lighting.setTime(L),e(!0),d.copy(i.camera.position).sub(h.target),n("sceneName").textContent=String(u+1).padStart(2,"0")+" · "+D,S(),v(),_?.cancel(),l.matches||(_=f.domElement.animate([{opacity:.72},{opacity:1}],{duration:460,easing:"ease-out"}))}function M(E){return m||u<0?!1:(p+=Math.max(0,Math.min(250,E-x)),x=E,p>=ta-1e-6&&w(u+1,E,Math.max(0,p-ta)),l.matches||(e_(i.camera.position,d,h.target,ro[u],p/ta),h.update()),S(),!0)}function b(E){m=E,x=performance.now(),o.textContent=E?"继续":"暂停",i.setFilm(E?null:M)}s.onclick=()=>{if(u>=0)return y();document.body.classList.add("touring"),s.textContent="退出",s.setAttribute("aria-pressed","true"),g=n("music").getAttribute("aria-pressed")==="true"&&!r.disabled,w(0,performance.now()),b(!1)},o.onclick=()=>b(!m),r.onclick=()=>{g=!g,v()},n("prevShot").onclick=()=>w(u-1,performance.now()),n("nextShot").onclick=()=>w(u+1,performance.now());for(const E of["pointerdown","wheel"])f.domElement.addEventListener(E,y,{passive:!0});window.addEventListener("keydown",E=>{E.key==="Escape"&&y()}),document.addEventListener("visibilitychange",()=>{document.hidden&&y()})}const He={x0:-7.5,x1:7.5,z0:-9,z1:9},d0={brick:.24},p0=.15,bt={rect:{x0:-7.5,x1:7.5,z0:-9,z1:-4},height:3.5,parapet:.35,plinth:.35,wall:d0.brick,floor:.45,partitionX:1.5,steps:{count:3,rise:.15,run:.3,x0:-4.5,x1:4.8},shrine:{x:1.5,width:.62,depth:.32,height:1.15},rooms:[{id:"west",name:"西北屋",x0:-7.5,x1:1.5,door:{x:-3.75,width:.9,height:2,style:"plank"},windows:[{x:-5.8,width:1.2,height:1.2,sill:.8},{x:0,width:1,height:1.1,sill:.95,inner:!0}]},{id:"east",name:"东北屋",x0:1.5,x1:7.5,door:{x:3.75,width:.9,height:2,style:"plank"},windows:[{x:5.8,width:1.2,height:1.2,sill:.8}]}]},Kt={origin:{x:bt.rect.x0+bt.wall,z:bt.rect.z0+bt.wall},size:{w:bt.rooms[0].x1-bt.wall/2-(bt.rect.x0+bt.wall),d:4.52,h:bt.height-p0-bt.floor},partition:{x:5.76,thickness:.24},innerDoor:{z:2.55,width:.8,height:1.9},tv:{x:3.45,y:.8,z:.67},curtain:{drop:.78},kang:{depth:1.85,height:.62},pullSwitch:{z:1.45,y:2.05,cordEnd:1.2},bulb:{x:7.26,z:2.4,drop:.55},posters:[{z:.45,y:1.47,w:.54,h:.78},{z:1.78,y:1.47,w:.54,h:.78},{z:3.55,y:1.47,w:.54,h:.78}],vat:{height:.7,rimRadius:.27,bellyRadius:.33,baseRadius:.21},candles:{depth:.32,length:.8},cabinets:{wardrobe:{z0:1.93,w:.86,d:.56,h:1.86},sideboard:{z0:2.83,w:1.1,d:.46,h:.96}},outer:{kang:{width:1.62,height:.6},desk:{x:3.3,altar:{w:1.6,d:.4,h:.98},cabinet:{w:1.2,d:.58,h:.8,z0:.3},chairs:{dx:.88,w:.44,d:.42,seat:.46,back:.92}},net:{top:2.3,open:[1.5,3]},table:{x:2.5,z:3.85,r:.4,h:.74},washstand:{x:5.36,z:4.2},sewing:{z:1.4,len:.92,depth:.46}}},Ze={origin:{x:bt.rooms[1].x0+bt.wall/2,z:bt.rect.z0+bt.wall},size:{w:bt.rect.x1-bt.wall-(bt.rooms[1].x0+bt.wall/2),d:4.52,h:bt.height-p0-bt.floor},vat:{r:.43,h:.95},vats:[{x:.47,z:4.05,fill:"wheat",label:"小麦"},{x:.47,z:3.13,fill:"lid",label:"花生"},{x:.47,z:2.21,fill:"corn",label:"玉米"},{x:.47,z:1.34,fill:"mungbean",label:"绿豆"},{x:.47,z:.47,fill:"cotton",label:"棉花"},{x:1.39,z:.47,fill:"lid",label:"黄豆"},{x:2.31,z:.47,fill:"sesame",label:"芝麻"},{x:3.23,z:.47,fill:"sack",label:"谷子"},{x:4.15,z:.47,fill:"rapeseed",label:"油菜籽"},{x:5.07,z:.47,fill:"lid",label:"高粱"}],bed:{x0:3.15,length:2,width:1.5,height:.5},geckos:[{wall:"n",u:3.6,v:2.2},{wall:"e",u:2.2,v:1.7},{wall:"s",u:5,v:2.35}]},gt={name:"厨房",rect:{x0:-7.5,x1:-4.5,z0:-2,z1:3},height:2.3,parapet:0,wall:d0.brick,floor:.05,door:{z:-.8,width:.9,height:1.8},windows:[{z:1.6,width:.8,height:.7,sill:1}],chimney:{x:-7.05,z:-1.55,size:.5,top:3.4},stove:{x0:-7.26,x1:-6,z0:-1.76,z1:-.3,height:.8,wokFromSouth:.58},bellows:{x0:-6.9,x1:-6.12,width:.34,height:.58,stroke:.3},outside:{plaster:{e:[{z0:-2,z1:3,y0:1.72,y1:2.3},{z0:2.1,z1:3,y0:.85,y1:1.85},{z0:-2,z1:-1.32,y0:.5,y1:1.85},{z0:1,z1:1.6,y0:.32,y1:.95},{z0:-.25,z1:.3,y0:.95,y1:1.62},{z0:.5,z1:.92,y0:.15,y1:.55}],s:[{x0:-7.5,x1:-4.5,y0:1.78,y1:2.3},{x0:-5.3,x1:-4.5,y0:.6,y1:1.85},{x0:-7.4,x1:-6.5,y0:.25,y1:1.1}],n:[{x0:-7.5,x1:-4.5,y0:1.85,y1:2.3},{x0:-5.3,x1:-4.5,y0:.4,y1:1.6}]},sieve:{z:2.55,y:1.45},chili:{z:-1.4,y:1.95},broom:{z:1.45},jar:{z:1.92},crock:{z:2.32},woodpile:{z0:2.6,z1:3,depth:.45,height:.75},cornBasket:{x:-4.2,z:-1.58},stalks:{x:-4.1,z:-1.98}},inside:{dado:1,peel:[{wall:"n",a0:-6,a1:-5.55,y0:1.5,y1:2},{wall:"w",a0:.3,a1:1.15,y0:1.2,y1:1.9},{wall:"w",a0:1.55,a1:2.15,y0:1.05,y1:1.4},{wall:"s",a0:-6.4,a1:-5.7,y0:1.4,y1:2},{wall:"e",a0:0,a1:.6,y0:1.55,y1:2},{wall:"e",a0:2.15,a1:2.6,y0:1.05,y1:1.5}]},shelf:{x1:-4.76,z0:.95,z1:1.95,depth:.4,height:.78},crock:{x:-5.25,z:-1.5},coal:{x:-5.7,z:-1.6},cornBasket:{x:-5.6,z:.72},flourSack:{x:-5,z:.65},fuel:{x:-6.84,z:2.38},sieve:{x:-5.56,y:1.33},skimmer:{x:-5.12,y:1.17},peppers:{z:1.07,y:1.75},stool:{x:-5.42,z:-.95}},i_={x0:-7.5,x1:-4.5,z0:-4,z1:-2},m0=[{id:"west-north",rect:{x0:-7.5,x1:-7.1,z0:-4,z1:-2},height:2.2},{id:"west",rect:{x0:-7.5,x1:-7.1,z0:3,z1:5.4},height:2.2},{id:"west-south",rect:{x0:-7.5,x1:-7.1,z0:7.6,z1:9},height:2.2},{id:"south",rect:{x0:-7.5,x1:7.5,z0:8.6,z1:9},height:2.2},{id:"east",rect:{x0:7.1,x1:7.5,z0:-4,z1:9},height:2.2}],Pe={x:-7.3,z0:5.4,z1:7.6,height:2},rs={rect:{x0:-3.45,x1:-3.15,z0:5.2,z1:7.8},height:2.4},ds={name:"茅厕",rect:{x0:5.1,x1:7.1,z0:5.6,z1:8.6},height:1.3,wall:d0.brick,door:{side:"west",z:6.3,width:.7}},Zn=[{id:"wutong-west",name:"梧桐（西）",kind:"wutong",x:-2.9,z:-1.4,height:10,crown:5,trunkRadius:.3},{id:"wutong-east",name:"梧桐（东）",kind:"wutong",x:4.3,z:-1.4,height:10,crown:5,trunkRadius:.3},{id:"pomegranate",name:"石榴",kind:"pomegranate",x:1.6,z:-1.7,height:3,crown:1.4,trunkRadius:.08},{id:"jujube",name:"枣树",kind:"jujube",x:4,z:4.6,height:5.8,crown:3,trunkRadius:.17}],En={x:1.6,z:-.8,platform:{width:1,depth:.9,height:.2},bucket:{x:1.6,z:-.6},wetRadius:1.3},Hs={rect:{x0:5,x1:7.1,z0:-3.4,z1:3.05},beds:[{crop:"丝瓜",z0:-3.4,z1:.8,trellis:!0},{crop:"豆角",z0:1,z1:3.05,trellis:!0}]},qi={rect:{x0:5.1,x1:7.1,z0:3.3,z1:5.6},wall:.24,wallH:1,gate:{z:4.15,width:.7},shed:{x0:6.05,low:1.45,high:1.75},trough:{x:5.5,z0:4.7,z1:5.35},pigs:[{x:6.22,z:5.02,rot:-90,pose:"eat"},{x:6.45,z:3.98,rot:-80,pose:"lie"}]},pu={rooster:{x:7.3,z:1.2,rot:-90,y:2.2},chicks:[{x:.9,z:.9},{x:1.25,z:1.15},{x:.55,z:1.25},{x:2.4,z:.35},{x:2.75,z:.6},{x:-2.3,z:1.4},{x:-2.6,z:1.8},{x:1.9,z:4.6},{x:-4.6,z:4.3},{x:-4.2,z:4}]},dr={x:-2.05,z:-2.35,height:.86,rimRadius:.36,bellyRadius:.43,baseRadius:.27},Ps={jerusalemArtichoke:{x0:-2.7,x1:2.4,z0:6.3,z1:8.45},slabs:[{x:-1.9,z:5.25,rot:8,y:0},{x:.35,z:5.45,rot:-6,y:0},{x:.55,z:5.6,rot:17,y:.12},{x:3.45,z:7.55,rot:78,y:0}],slabSize:{l:1.8,w:.6,t:.12}},$a={impatiens:{x:5.28,z:-3.7,r:.32},tricycle:{x:-.8,z:2.9,rot:90},bicycle:{x:-5.85,z:3.34,rot:90}},Vi={dir:[-.8,-.6],branchFrom:1.75,branchLength:2.2,hang:1.35,seatHeight:.45,ropeGap:.46},pr={father:{x:-1.05,z:-.3,rot:-18,height:1.72},dog:{x:-1.55,z:-.25,rot:100,scale:1.1},girl:{x:-5.42,z:-.95,rot:-90,height:1.38},mother:{x:.3,z:-.45,rot:10,height:1.58},boys:{rider:{height:1.16},pusher:{height:1.28,behind:.78}}},ga={eyeHeight:1.2,walkStart:{x:-6.7,z:6.5,look:[1,0]},orbitStart:{position:[17,15,21],target:[0,1.5,0]}},kn={slab:p0,gateLeaf:{thickness:.08,angle:Math.atan2(.8,.6)},shedThickness:.08,seat:{depth:.24,thickness:.06,rope:.018},sun:[-10,18,9],cameras:{orbit:ga.orbitStart,top:{position:[0,32,.001],target:[0,0,0]},north:{position:[6,18,7],target:[0,1.4,-6]},kitchen:{position:[6,19,4],target:[-6,1,.5]}}},Oe={brick:[.25,.075],floorPitch:.125,sill:.12,lintel:.12,frame:.045,paperWidth:.173,bannerHeight:.19,glassDepth:.016,scrolls:[["春回大地千山秀","日暖神州万物荣","万象更新"],["天增岁月人增寿","春满乾坤福满门","四季平安"]],altar:{tray:.33,post:.065,ledge:.065,tile:.035,incense:.18},kitchen:{overhang:.13,step:.38,basketR:.23,ladder:2.45,ladderW:.42,cornR:.24,pot:.27,roofBricks:[[-6.8,.35],[-6.56,.39],[-5.1,2.28],[-5.85,-1.62]]},stove:{lip:.075,wokR:.43,wokDepth:.24,throat:.42,ash:.22,stick:.65},tile:{cols:11,rows:8,side:.2,center:1.24,cap:.09,base:.28},gate:{plate:1.14,bars:7,ring:.076,bar:.026},pen:{slats:6,cap:.054,troughWidth:.3,ridges:15,post:.1},views:{tricycle:{people:!0,position:[.84,1.89,6.04],target:[-.68,.83,2.9],fov:52},flywheel:{people:!0,position:[-.52,1.44,.29],target:[-.96,.835,2.9],fov:69},bicycle:{people:!0,position:[-5.41,1.04,5.01],target:[-5.84,.576,3.34],fov:50},threshold:{people:!0,position:[-2.065,1.67,-2.145],target:[-3.89,1.53,-4.08],fov:66},kitchenWall:{people:!0,position:[-2.04,1.26,1.15],target:[-4.53,1,-.086],fov:54},courtyard:{people:!0,position:[3.18,1.44,1.965],target:[-1.22,1.12,-.24],fov:51},family:{people:!0,position:[-.62,1.32,1.99],target:[-.48,.79,-.12],fov:61},companions:{people:!0,inside:!0,position:[-1.68,1.13,1.62],target:[-1.26,.887,-.26],fov:58},dog:{people:!0,inside:!0,position:[-.76,.96,.56],target:[-1.49,.61,-.26],fov:44},father:{people:!0,inside:!0,position:[-1.71,1.413,.2],target:[-1.172,1.473,-.19],fov:44},mother:{people:!0,inside:!0,position:[.013,.68,.738],target:[.382,.7,.105],fov:47},hands:{people:!0,inside:!0,position:[.22,.72,.732],target:[.41,.328,.2],fov:40},petting:{people:!0,inside:!0,position:[-2.105,1.335,.881],target:[-1.235,1.14,-.223],fov:51},washing:{people:!0,position:[.03,1.32,2.08],target:[.34,.5,-.013],fov:46},girl:{people:!0,inside:!0,position:[-5.43,.822,.242],target:[-5.679,.591,-.924],fov:59},ropes:{people:!0,position:[1.806,1.063,3.91],target:[3.03,.987,3.6],fov:40},boys:{people:!0,position:[.804,1.17,4.13],target:[3.1,.771,3.64],fov:48},pigs:{people:!0,position:[5.36,1.52,4.51],target:[6.024,.349,4.485],fov:66},rooster:{people:!0,position:[6.37,2.58,2.16],target:[7.3,2.51,1.29],fov:40},chicks:{people:!0,position:[.1,.29,1.92],target:[.908,.094,1.091],fov:49},firebox:{inside:!0,position:[-5.01,.83,.33],target:[-6.25,.458,-.599],fov:54},pantry:{inside:!0,position:[-7.14,1.4,.64],target:[-4.94,.64,1.21],fov:65},coal:{inside:!0,position:[-5.79,1.19,.32],target:[-5.52,.8,-1.68],fov:67},fuel:{inside:!0,position:[-5.48,1.23,1.09],target:[-6.82,.56,2.23],fov:53},granary:{inside:!0,position:[5.62,2.06,-5.86],target:[2.86,1.04,-6.98],fov:65},grain:{inside:!0,position:[3.59,2.25,-6.61],target:[2.11,1.21,-6.61],fov:57},jars:{inside:!0,position:[4.82,2.14,-5.16],target:[4.96,1.04,-8.24],fov:59},bed:{inside:!0,position:[3.29,1.93,-7.31],target:[5.62,1.19,-5.12],fov:59},gecko:{inside:!0,position:[6.35,2.14,-6.56],target:[7.26,2.15,-6.56],fov:44},cobweb:{inside:!0,position:[3.15,2.66,-7.25],target:[1.8,3.08,-8.51],fov:44},desk:{inside:!0,position:[-3.93,1.7,-6.15],target:[-3.96,1.23,-8.25],fov:55},television:{inside:!0,position:[-3.8,1.62,-7.15],target:[-3.86,1.49,-7.95],fov:44},net:{inside:!0,position:[-2.35,1.94,-5.54],target:[-6.25,1.59,-6.65],fov:60},sewing:{inside:!0,position:[-4.26,1.94,-6.05],target:[-1.84,1.39,-6.12],fov:67},table:{inside:!0,position:[-3.75,2.08,-7.18],target:[-3.72,1.3,-4.36],fov:66},posters:{inside:!0,position:[.59,1.97,-6.29],target:[-1.36,1.77,-6.72],fov:76},candles:{inside:!0,position:[-.16,2,-6.67],target:[.06,1.44,-4.38],fov:65},cabinets:{inside:!0,position:[-1.16,1.78,-6.19],target:[.94,1.42,-5.86],fov:65},well:{sun:[7,12,12],position:[-1.75,3.08,3.8],target:[1.62,.76,-.83],width:2.72,height:1.98,only:["ground","pump","pomegranate","north"]},fruit:{position:[2.36,1.81,3.9],target:[1.6,1.56,-1.65],width:3.91,height:3.46,only:["pomegranate","pump","ground","north"]},swing:{position:[-.7,3.17,9.4],target:[3.24,1.47,4.06],width:4.8,height:3.28,only:["jujube","ground","beds","wall-east","pigpen","north"]},garden:{position:[-3,3.44,3.62],target:[6.02,.96,-.22],width:7.8,height:3.66,only:["ground","beds","wall-east","flowers","north","pigpen"]},vines:{people:!0,position:[4.39,1.19,.61],target:[5.55,1.27,-.29],fov:51},flowers:{position:[4.4,.74,-1.6],target:[5.28,.33,-3.7],width:1.29,height:.91,only:["flowers","ground","north"]},ginger:{position:[1.4,2.92,1.61],target:[-.03,.92,6.87],width:6.51,height:3.27,only:["ground","ginger","stones","wall-south","screen","toilet"]},vat:{sun:[10,9,8],position:[1.3,2.4,.15],target:[-2.05,.48,-2.35],width:2,height:1.44,only:["ground","north","vat","wutong-west"]},trees:{position:[6,7,23],target:[.4,4.9,-1.4],width:19.2,height:11.7,only:["ground","wutong-west","wutong-east","pomegranate","pump","vat","north"]},dates:{position:[-.5,4.4,10.7],target:[4,2.94,4.6],width:7.3,height:6.47,only:["jujube"]},orbit:{position:[-6.8,13.7,23.8],target:[0,2.56,0],fov:44},walk:{fov:68},afterglow:{people:!0,skyward:!0,position:[1.15,3.4,1.44],target:[-6.5,4.68,3.46],fov:55},homecoming:{people:!0,position:[1.72,1.69,2.17],target:[-.19,1.24,-3.75],fov:64},moonrise:{people:!0,skyward:!0,position:[-2.64,2.08,4.84],target:[2.96,4.12,9.31],fov:61},sky:{position:[1.1,1.85,3.12],target:[-5.7,3.78,.92],fov:67},north:{position:[3.6,5,12],target:[0,1.7,-6.5],only:["north"]},kitchen:{sun:[8,14,11],position:[9,4,4],target:[-6,1,.5],only:["kitchen"]},shrine:{position:[2,1.85,1],target:[1.5,1.04,-3.78],only:["north"],width:2.32,height:1.9},door:{position:[-.9,2.08,2],target:[-3.75,1.63,-4],only:["north"],width:5.95,height:3.48},hearth:{sun:[8,14,11],position:[-4.54,1.76,.32],target:[-6.49,.66,-.72],only:["kitchen"],width:2.92,height:2.23},mural:{position:[-6.8,1.56,6.78],target:[-3.3,1.2,6.5],only:["screen"]},entrance:{position:[-.8,2.2,5.7],target:[-7.3,1,6.5],only:["gate","wall-west","wall-west-south"],width:5.8,height:3.36},corner:{position:[-2,6,3],target:[6,1,6],only:["pigpen","toilet","wall-east","wall-south"],width:6.9,height:4.2}}},ai={wutong:{fork:3.5,limbs:18,leaf:.41,capsules:32},pomegranate:{fork:.09,limbs:3,leaf:.105,count:28,open:4,radius:.072},jujube:{fork:2.05,limbs:14,leaf:.117,count:260,radius:.023},trellis:{pitch:.5,height:1.96,halfWidth:.67,loofah:[.3,.45]},impatiens:{count:6,height:[.51,.68]},ginger:{clumps:4,stems:10,height:[1.65,2.12]},pump:{setback:.08,lever:1,angle:-.44,outlet:.59,flange:.137,bucketHeight:.32,rim:.15}},Oo=[{id:"dawn",label:"清晨",clock:"06:40",bearing:69,altitude:7,lightAngle:29,sun:16759953,power:3.26,sky:13820415,ground:16762268,fill:1.04,mist:15779767,range:52,smoke:.86,zenith:7376833,cloud:16759713},{id:"noon",label:"正午",clock:"12:00",bearing:0,altitude:48,lightAngle:48,sun:16774361,power:3.8,sky:13756671,ground:16768432,fill:1.16,mist:12441834,range:116,smoke:.26,zenith:4224700,cloud:16252159},{id:"dusk",label:"傍晚",clock:"17:00",bearing:-68,altitude:11,lightAngle:34,sun:16760694,power:4.48,sky:12114431,ground:16762261,fill:1.04,mist:15382158,range:72,smoke:1,zenith:5270945,cloud:16757372},{id:"night",label:"夜晚",clock:"21:00",bearing:45,altitude:29,lightAngle:33,sun:10338303,power:.86,sky:10140671,ground:7568293,fill:.66,mist:4282756,range:84,smoke:.045,zenith:858426,cloud:5728407}],s_=[{room:"west",bulb:[-4.5,2.68,-6.5],spill:[-3.75,1.52,-3.68],power:16},{room:"east",bulb:[4.5,2.68,-6.5],spill:[3.75,1.52,-3.68],power:14},{room:"kitchen",bulb:[-6,1.86,.5],spill:[-4.21,1.18,-.8],power:6}],Bi={speed:1.5,run:3,radius:.17,limit:25,fov:68,wide:105,reach:2.6,tolerance:90},Dn=i=>+(i.x1-i.x0).toFixed(2),Qe=i=>+(i.z1-i.z0).toFixed(2),o_=i=>Dn(i)+" × "+Qe(i)+" 米",ea=Kt.origin.x+Kt.partition.x,[qh,Yh]=bt.rooms,Zh=Zn.find(i=>i.kind==="jujube"),Ss={x:Zh.x+Vi.dir[0]*Vi.hang,z:Zh.z+Vi.dir[1]*Vi.hang},{steps:xa}=bt,Yo={...xa,z0:bt.rect.z1,z1:bt.rect.z1+xa.count*xa.run},ti=(i,t,e)=>({name:i,rect:t,note:e,measure:o_(t)}),Fo=(i,t,e)=>({name:i,note:e,measure:"X "+ +t.x.toFixed(2)+"  ·  Z "+ +t.z.toFixed(2)+" 米"}),Si={lot:ti("整座院子",He,"坐北朝南。南北进深含北屋，屋前露天部分约 "+(He.z1-bt.rect.z1)+" 米。"),west:ti(qh.name,{...bt.rect,...qh},"外屋在西，里屋在东，中间的小门挂着白布帘。"),east:ti(Yh.name,{...bt.rect,...Yh},"存粮的屋子，和西北屋之间是实墙。南窗开在门东。"),steps:ti("连通台阶",Yo,xa.count+" 级台阶，室内地坪高出院子 "+bt.floor+" 米。"),gap:ti("露天空当",i_,"厨房和西北屋之间，西头用土墙封住。"),kitchen:ti("厨房",gt.rect,"门窗朝东，灶台在西北角。"),gate:{name:"大门",measure:"门洞宽 "+Qe(Pe)+" 米",note:"院子西南角，朝西开，两扇铁门向院里半开。"},screen:ti("影背墙",rs.rect,"瓷砖画朝西，正对大门。"),garden:ti("菜地",Hs.rect,"贴着东土墙，北边种丝瓜，南边种豆角。"),pig:ti("猪圈",qi.rect,"东边搭棚，西边开小木栅门，南面挨着茅厕。"),toilet:ti("茅厕",ds.rect,"在院子东南角，门朝西，上面露天。"),ginger:ti("洋姜",Ps.jerusalemArtichoke,"南墙下的一片洋姜，初秋开小黄花。"),well:Fo("压水井",En,"石榴树下，出水嘴朝南。井台 "+En.platform.width+" × "+En.platform.depth+" 米。"),vat:Fo("大水缸",dr,"西北屋门东，西梧桐树下。"),swing:Fo("秋千",Ss,"挂在枣树伸向西北的枝上。"),flowers:Fo("指甲桃",$a.impatiens,"东北屋台阶东侧，窗下偏西。"),stone:{name:"老青石板",measure:Ps.slabSize.l+" × "+Ps.slabSize.w+" 米 / 块",note:"洋姜旁共四块，其中两块叠放。"},...Object.fromEntries(Zn.map(i=>[i.id,Fo(i.name,i,(i.kind==="wutong"?"当地叫梧桐，实际是泡桐。":"")+"树高约 "+i.height+" 米，树冠半径约 "+i.crown+" 米。")]))},Ue="#624a37",hn=(i,t)=>(i+t)/2,ss=(i,t)=>Array.from({length:i},(e,n)=>t(n)).join(""),$e=(i,t,e,n,s,o="none",r=.025)=>`<rect x="${i}" y="${t}" width="${e}" height="${n}" fill="${s}" stroke="${o}" stroke-width="${r}"/>`,as=(i,...t)=>$e(i.x0,i.z0,Dn(i),Qe(i),...t),Mi=(i,t,e,n,s=Ue,o=.025)=>`<path d="M${i} ${t}L${e} ${n}" stroke="${s}" stroke-width="${o}"/>`,mi=(i,t,e,n,s="none",o=.025)=>`<circle cx="${i}" cy="${t}" r="${e}" fill="${n}" stroke="${s}" stroke-width="${o}"/>`,Xe=(i,t,e,n=.36,s="#422f21",o="")=>`<text x="${i}" y="${t}" dy=".35em" font-size="${n}" fill="${s}" ${o}>${e}</text>`,an=(i,t,e,n)=>`<g transform="translate(${i} ${t}) rotate(${e})">${n}</g>`,Sn=(i,t)=>`<g data-site="${i}"><title>${Si[i].name} · ${Si[i].measure}</title>${t}</g>`,_a=i=>as(i,"url(#brick)",Ue,.035),mu=i=>+i.toFixed(2)+" m",ao=(i,t,e,n=!1)=>an(i,t,n?-90:0,Mi(0,0,e,0,"#85694b",.021)+[0,e].map(s=>Mi(s,-.15,s,.15)+Mi(s-.07,.08,s+.07,-.08,Ue,.045)).join("")+Xe(e/2,-.29,mu(e),.33,Ue)),r_=`<defs>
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
</defs>`;function Ul(i,t,e,n,s=0,o=2){const r=e/o;return an(i,t,s,$e(-e/2,-n-.02,e,n+.04,"#ffefcf")+ss(o,a=>`<g transform="scale(${a?-1:1} 1) translate(${-e/2} 0)">
      <path d="M0 0V${-r}A${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="#876744" stroke-width=".025" stroke-dasharray=".06 .04"/>
      ${Mi(0,0,0,-r,Ue,.065)}</g>`))}function $h(i,t,e,n,s=0){return an(i,t,s,$e(-e/2,-n,e,n,"#e8f2e9",Ue,.035)+Mi(-e/2,-n/2,e/2,-n/2))}function a_(){const{rect:i,wall:t,rooms:e,steps:n,shrine:s}=bt,{rect:o,wall:r}=gt,a=Kt.partition.thickness,c=(h,f,d,u,p)=>Xe(f,d,Si[h].name,.5,Ue,'class="title"')+Xe(f,d+.68,u+" × "+p+" m",.34,Ue,'class="measure"'),l=Kt.origin.z+Kt.innerDoor.z;return Sn("steps",ss(n.count,h=>$e(Yo.x0,i.z1+h*n.run,Dn(Yo),n.run,"#e6cfaf",Ue))+$e(s.x-s.width/2,i.z1,s.width,s.depth,"#a66147",Ue)+Xe(hn(Yo.x0,Yo.x1),i.z1+.47,"三级台阶",.28,Ue,'class="halo"'))+_a(i)+e.map(({id:h,x0:f,x1:d,door:u,windows:p},x)=>{const m=f+(x?t/2:t),g=d-(x?t:t/2),_=hn(f,x?d:ea),v=hn(i.z0,i.z1);return Sn(h,$e(m,i.z0+t,g-m,Qe(i)-2*t,"#f9e6cb",Ue)+c(h,_,v-.52,d-f,Qe(i))+(x?"":$e(ea-a/2,i.z0+t,a,Qe(i)-2*t,"url(#brick)",Ue)+$e(ea-a/2-.02,l-Kt.innerDoor.width/2,a+.04,Kt.innerDoor.width,"#f9e6cb")+Xe(hn(ea,d),v,"里屋",.4)+Xe(_,v+.89,"外屋",.34))+Ul(u.x,i.z1,u.width,t)+p.map(y=>$h(y.x,i.z1,y.width,t)).join(""))}).join("")+Sn("kitchen",_a(o)+$e(o.x0+r,o.z0+r,Dn(o)-r*2,Qe(o)-r*2,"#f9e6cb",Ue)+c("kitchen",hn(o.x0,o.x1),hn(o.z0,o.z1)-.3,Dn(o),Qe(o))+Ul(o.x1,gt.door.z,gt.door.width,r,-90,1)+gt.windows.map(h=>$h(o.x1,h.z,h.width,r,-90)).join(""))+Sn("gap",as(Si.gap.rect,"transparent")+Xe(hn(o.x0,o.x1)+.15,hn(o.z0,i.z1),'空当<tspan class="measure"> '+mu(o.z0-i.z1)+"</tspan>",.32))+[["pig",qi,qi.gate],["toilet",ds,ds.door]].map(([h,{rect:f,wall:d},u])=>Sn(h,_a(f)+$e(f.x0+d,f.z0+d,Dn(f)-d,Qe(f)-d,"#f3debe",Ue)+Ul(f.x0,u.z,u.width,d,90,1)+Xe(hn(f.x0,f.x1)+.1,hn(f.z0,f.z1)+.18,Si[h].name,.37))).join("")}function l_(){let i=73;const t=()=>(i=i*16807%2147483647)/2147483647,e=(l,h,f)=>ss(h,d=>{const u=d*2.4,p=l*Math.sqrt(1-d/h);return mi(+(p*Math.cos(u)).toFixed(3),+(p*Math.sin(u)).toFixed(3),+(l*(.18+.24*t())).toFixed(3),f[Math.floor(t()*f.length)],"#566637",.013)}),n=["#a1ac65","#9da459","#76864e","#859344","#b4b670"],s=Zn.map(l=>{const h=l.kind==="wutong",f=l.kind==="pomegranate",d=h?.83:f?.49:.64,[u,p]=h?[0,1.43]:f?[-1.21,-.22]:[0,1.17],x=e(d,40,h?n:["#93a45b","#748640","#b1b65f","#829346"]);return Sn(l.id,an(l.x,l.z,0,mi(.07,.12,d*1.25,"#59451732")+x+ss(7,m=>an(0,0,m*51,Mi(0,0,.02,d*.71,"#485329",.025)+(h?"":mi(.12,d*.76,.068,f?"#c45736":"#934027"))))+mi(0,0,l.trunkRadius,"#805b38","#523e22")+mi(0,0,.045,"#fff6ca")+Xe(u,p,l.name,.34,"#373f23",'class="halo"')))}).join(""),o=(l,h,f)=>ss(h,d=>{const u=Math.round(Dn(l)/.52),p=l.x0+(d%u+.5)*Dn(l)/u,x=l.z0+(Math.floor(d/u)+.5)*Qe(l)/Math.ceil(h/u);return an(+p.toFixed(3),+x.toFixed(3),Math.floor(t()*90),'<use href="#leaf"/>'+(f?mi(0,0,.065,"#ffce56","#ad8123",.015):""))}),r=Ps.jerusalemArtichoke,a=Hs.rect,c=$a.impatiens;return`<defs><g id="leaf">${ss(5,l=>an(0,0,72*l,`<path d="M0 0Q-.14 -.14 0 -.235Q.14 -.14 0 0" fill="${n[l]}" stroke="#566637" stroke-width=".014"/>`))}</g></defs>`+Sn("garden",as(a,"#c8bb7e","#938452")+Hs.beds.map(l=>o({...a,...l},4*Math.round(Qe(l)*2),!1)).join("")+an(hn(a.x0,a.x1),hn(a.z0,a.z1),0,$e(-.38,-.66,.76,1.32,"#f6f1d6")+Xe(0,-.26,"菜",.41)+Xe(0,.26,"地",.41)))+Sn("ginger",as(r,"#b7af6d","#938452")+o(r,40,!0)+an(hn(r.x0,r.x1),hn(r.z0,r.z1),0,$e(-.68,-.34,1.36,.68,"#f6f1d6")+Xe(0,0,"洋姜",.39)))+Sn("flowers",an(c.x,c.z,0,e(c.r*.7,15,n)+ss(5,l=>an(0,0,l*72,mi(.13,0,.065,"#c94435")))))+s}function c_(){const{x:i,z0:t,z1:e}=Pe,n=hn(t,e),s=Qe(Pe)/2,o=Si.screen.rect,r=dr,{platform:a}=En,{slabs:c,slabSize:l}=Ps,h=Zn.find(f=>f.kind==="jujube");return m0.map(f=>as(f.rect,"url(#soil)",Ue)).join("")+Sn("gate",$e(i-.22,t,s+.3,2*s,"transparent")+[1,-1].map(f=>`<g transform="translate(${i} ${n-f*s}) scale(1 ${f})">
      <path d="M0 ${s}A${s} ${s} 0 0 0 ${.8*s} ${.6*s}" fill="none" stroke="${Ue}" stroke-width=".023" stroke-dasharray=".07 .05"/>
      ${Mi(0,0,.8*s,.6*s,"#4f6253",.105)}</g>`).join("")+Xe(i+1.94,n-.35,"大门",.4)+Mi(i+1.36,n+.17,i+2.5,n+.17)+an(i+2.5,n+.17,0,'<path d="M0 0L-.27 -.09V.09Z" fill="#624a37"/>'))+Sn("screen",_a(o)+an(o.x0-.42,hn(o.z0,o.z1),0,ss(3,f=>Xe(0,(f-1)*.48,"影背墙"[f],.34))))+Sn("stone",c.map(f=>an(f.x,f.z,-f.rot,$e(-1.8/2,-.6/2,l.l,l.w,"url(#rock)","#68685b"))).join("")+Xe(hn(c[0].x,c[1].x),c[0].z-.62,"青石板",.32))+Sn("swing",Mi(h.x,h.z,Ss.x,Ss.z,Ue,.08)+an(Ss.x,Ss.z,37,$e(-.35,-.13,.7,.26,"#bb8757",Ue))+Xe(Ss.x-.5,Ss.z+.39,"秋千",.32))+l_()+Sn("vat",mi(r.x,r.z,r.rimRadius,"#845f40",Ue)+mi(r.x,r.z,r.rimRadius*.77,"#84aaad",Ue)+Xe(r.x+1.06,r.z,"水缸",.32,Ue,'class="halo"'))+Sn("well",an(En.x,En.z,0,$e(-a.width/2,-a.depth/2,a.width,a.depth,"#c1bcaa",Ue)+mi(0,0,.21,"#66999b","#385f62",.05)+Mi(0,0,0,.36,"#385f62",.09)+Xe(0,.82,"压水井",.34,Ue,'class="halo"')))}const di={x:He.x0-1.8,z:He.z0-1.75,w:Dn(He)+3.6,h:Qe(He)+2.65};function h_(){const{x0:i,x1:t,z0:e,z1:n}=He,s=bt.rect;return`<svg xmlns="http://www.w3.org/2000/svg" class="plan" lang="zh-CN" width="${di.w*60}" height="${di.h*60}" viewBox="${di.x} ${di.z} ${di.w} ${di.h}" role="img" aria-label="任县老家院落平面图，上北下南">
  ${r_}
  ${$e(di.x,di.z,di.w,di.h,"#f9f6ed")}
  ${$e(i+.1,e+.13,Dn(He),Qe(He),"#6d50252b")}
  ${as(He,"#f1deba")}
  <g class="grid">${as(He,"url(#meter)")}</g>
  ${a_()+c_()}
  <g pointer-events="none" opacity=".13" filter="url(#paper)">${as(He,"white")}</g>
  <g class="names">${Xe(0,1.87,"黄 土 院",.54,"#84663e",'class="title"')}</g>
  <g class="crowns" display="none" pointer-events="none">${Zn.map(o=>`<circle cx="${o.x}" cy="${o.z}" r="${o.crown}" fill="#6d8f4020" stroke="#546736" stroke-width=".04" stroke-dasharray=".14 .09"/>`).join("")}</g>
  <g class="measure">
  ${ao(i,e-.99,Dn(He))+bt.rooms.map(o=>ao(o.x0,e-.25,Dn(o))).join("")}
  ${ao(i-.94,n,Qe(He),!0)+ao(t+.69,s.z1,Qe(s),!0)+ao(t+.69,n,n-s.z1,!0)}
  ${ao(Pe.x-.44,Pe.z1,Qe(Pe),!0)}
  </g>
  ${an(t+1.16,e-.81,0,Xe(0,-.51,"北",.34)+'<path d="M0 -.27L-.26 .45L0 .28L.26 .45Z" fill="#4e5140"/><path d="M0 -.17V.22L.17 .34Z" fill="#faf6ed"/>')}
  ${an(i,n+.42,0,$e(0,0,1,.115,Ue)+$e(1,0,1,.115,"none",Ue)+Xe(2.55,0,"2 m",.31))}
  ${Xe(t-1.38,n+.45,"上北下南  ·  单位 米",.29,Ue)}
</svg>`}function f_(){let i=31;const t=()=>(i=i*16807%2147483647)/2147483647,e=(s,o)=>Array.from({length:s},(r,a)=>o(a)).join("");function n(s,o,r,a){return`<g transform="translate(${s} ${o}) scale(${r/80})" fill="${a}">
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
  </svg>`}const u_={roof:"M2 12L12 3L22 12M5 10V21H19V10M10 21V14H14V21",pin:"M12 22S4 14 4 10A8 8 0 0 1 20 10Q20 15 12 22M15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10",grid:"M3 3H21V21H3Z M3 9H21M3 15H21M9 3V21M15 3V21",ruler:"M2 16L16 2L22 8L8 22Z M6 12L9 15M10 8L12 10M14 4L17 7",tree:"M12 22V11M8 13L12 17L16 13M8 18C1 18 1 10 5 9C5 0 18 0 19 9C24 11 22 18 16 18",download:"M12 2V15M6 10L12 16L18 10M3 15V21H21V15",fit:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"};function d_(){const i=globalThis.AudioContext||globalThis.webkitAudioContext;let t,e=0;function n(){if(!(!i||t))try{t=new i,t.resume().catch(()=>{})}catch{}}return document.addEventListener("pointerdown",n,{once:!0}),document.addEventListener("keydown",n,{once:!0}),document.addEventListener("visibilitychange",()=>{t&&(document.hidden?t.suspend().catch(()=>{}):t.resume().catch(()=>{}))}),(s,o)=>{const r=e<.44&&s>=.44;if(e=s,!r||!o||t?.state!=="running")return;const a=t.currentTime,c=t.createOscillator(),l=t.createGain();c.setPeriodicWave(t.createPeriodicWave(new Float32Array(7),new Float32Array([0,.65,1,.6,.36,.14,.05])));const h=t.createOscillator(),f=t.createGain();h.frequency.value=24,f.gain.value=11,h.connect(f).connect(c.frequency);for(const[d,u,p]of[[0,415,.126],[.13,560,.14],[.28,490,.122],[.41,627,.76]]){const x=a+d;c.frequency.setValueAtTime(u*.82,x),c.frequency.exponentialRampToValueAtTime(u,x+.048),c.frequency.exponentialRampToValueAtTime(u*.79,x+p),l.gain.setValueAtTime(0,x),l.gain.linearRampToValueAtTime(.07*o,x+.034),l.gain.linearRampToValueAtTime(.056*o,x+p*.74),l.gain.linearRampToValueAtTime(0,x+p)}c.connect(l).connect(t.destination);for(const d of[c,h])d.start(a),d.stop(a+1.2)}}const p_=`
  vec2 portrait = vec2(vMapUv.x - .25, .5 - vMapUv.y) * 512.;
  vec2 eye = vec2(abs(portrait.x) - 29., portrait.y + 6.);
  float softEdge = clamp(.52 * length(fwidth(eye)), .38, 3.);
  if (abs(eye.x)<20. && abs(eye.y)<19.) {
    float u = eye.x/14.;
    float arch = max(0.,1.-u*u);
    float edge = 1.-smoothstep(13.-softEdge,15.+softEdge,abs(eye.x));
    float tilt = (opening < 9. ? .32 : -.72)*u;
    float bottom = tilt + (opening < 10. ? 3.6 : 4.1)*arch;
    float top = bottom - opening*(1.-expression.z)*arch*(1.+.09*u);
    float gap = min(eye.y-top,bottom-eye.y);
    float mask = smoothstep(-softEdge,softEdge,gap)*edge*(1.-expression.z*expression.z);
    vec2 point = eye - vec2(expression.x * sign(portrait.x)-.7,expression.y);
    float radius = length(point);
    vec3 iris = mix(vec3(.089,.039,.018),vec3(.009,.006,.005),smoothstep(4.2,6.,radius));
    iris *= .38+.62*smoothstep(2.,4.,radius);
    iris += (opening < 10. ? vec3(.53,.47,.4) : vec3(.72,.64,.51))*(1.-smoothstep(.35,1.4+softEdge,length(point-vec2(-2.1*sign(portrait.x),-1.4))));
    vec3 sclera = (opening < 10. ? vec3(.39,.337,.305) : vec3(.46,.394,.35))*(.66+.34*arch);
    float irisWidth = opening < 10. ? 7.6 : 7.25;
    vec3 eyeball = mix(iris,sclera,smoothstep(irisWidth-softEdge,irisWidth+softEdge,radius));
    eyeball *= .55+.45*smoothstep(0.,3.,eye.y-top);
    diffuseColor.rgb=mix(diffuseColor.rgb,eyeball,mask);
    diffuseColor.rgb *= 1.-.18*edge*exp(-.12*pow(abs(eye.y-bottom),2.));
    float lash = 1.-smoothstep(.25,1.55+softEdge,abs(eye.y-top+.43));
    float crease = 1.-smoothstep(.12,.98+softEdge,abs(eye.y-top-1.+5.2*arch));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.037,.014,.009),edge*(.79*lash+.19*crease));
  }
`;function gu(i,t){const e=new U,n={father:8.6,mother:10,girl:11.2,rider:9.3,pusher:9.8}[t];return i.onBeforeCompile=s=>{s.uniforms.expression={value:e},s.uniforms.opening={value:n},s.fragmentShader=s.fragmentShader.replace("void main() {",`uniform vec3 expression; uniform float opening;
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
`+p_)},e}const{smoothstep:po}=Te;function m_(i,t){const e=3.64+t*.19,n=(i+t*.89)%(e*3),s=n<e*.5?n:n<e*1.5?n-e:n-2*e-.41;return po(s,0,.064)*(1-po(s,.09,.213))}function g_(i){const t=i.getObjectByName("swing-pivot"),e=["father","mother","girl","rider","pusher"].map(n=>{const s=i.getObjectByName("head-"+n);return{head:s,rest:s.rotation.clone(),y:s.position.y}});return(n,s,o)=>{e.forEach(({head:r,rest:a,y:c},l)=>{const h=n*(1.54+l*.061)+l*1.9,f=Math.sin(h),d=po(Math.sin(.93*n+1.3*l),.58,.93),u=po(Math.sin(.93*n+1.3*l+.21),.56,.69),p=t.rotation.x;let x=0,m=0,g=0,_=0,v=0;switch(l){case 0:x=.068*d-.055*o,m=.024*f+.052*o,g=-.038*o,_=1.31*u-1.49,v=2.62+.32*o;break;case 1:x=.105*d,m=-.045*Math.cos(5.8*n-.48)+.014*f,_=2.05*u,v=2.3+.58*Math.cos(5.8*n);break;case 2:x=.11*d,m=.045*Math.cos(n*1.57-2.1)+.018*f,v=1.8,_=1.8*u;break;case 3:x=-.115*d,m=-.47*p-.024*f,g=.04*Math.sin(n*1.37),_=-1.68*u,v=-.38;break;case 4:x=-.074*d,m=.38*p+.02*f,v=1.42+1.1*p,_=-1.6*u}const y=r.children[0].morphTargetInfluences;y&&(l===0&&(y[0]=.18+.81*o),l===3&&(y[0]=.32+.64*po(p,-.08,.12)),l===4&&(y[0]=.09+.58*po(-p,-.06,.12))),r.rotation.copy(a),r.position.y=c,s||(r.rotation.x+=m,r.rotation.y+=x+.012*f,r.rotation.z+=g+.009*Math.sin(.71*h),r.position.y+=.0027*f),r.userData.expression.set(s?l===0?-1.42:l===4?1:0:_,s?l===3?-.34:l===0?2.62:1.9:v,s?0:m_(n,l))})}}function ee(i=19){return()=>(i=i*16807%2147483647)/2147483647}function ue(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e.getContext("2d",{willReadFrequently:!0})}function Je(i,t=!0){const e=new a0(i.canvas);return t&&(e.colorSpace=gn),e.wrapS=e.wrapT=hs,e.anisotropy=4,e}function ft(i,t,e=0,n=0,s=i.canvas.width,o=i.canvas.height){i.fillStyle=t,i.fillRect(e,n,s,o)}function Mt(i,t,e,n,s,o=s,r=0){i.beginPath(),i.ellipse(e,n,s,o,r,0,Math.PI*2),i.fillStyle=t,i.fill()}function jt(i,t,e,n){i.beginPath();for(const[s,o]of n)i.lineTo(s,o);i.strokeStyle=t,i.lineWidth=e,i.stroke()}function Yt(i,t,e,n,s,o="#37211200"){const r=i.createRadialGradient(t,e,0,t,e,n);r.addColorStop(0,s),r.addColorStop(1,o),ft(i,r,t-n,e-n,2*n,2*n)}function Hn(i,t=1,e=53){const n=ee(e),{width:s,height:o}=i.canvas;i.save(),i.globalCompositeOperation="overlay";for(const[r,a]of[[96,.26],[32,.17],[9,.12],[3,.13],[1,.18]]){const c=ue(Math.ceil(s/r),Math.ceil(o/r)),l=c.createImageData(c.canvas.width,c.canvas.height);for(let h=0;h<l.data.length;h+=4)l.data[h]=l.data[h+1]=l.data[h+2]=n()*255,l.data[h+3]=255;c.putImageData(l,0,0),i.globalAlpha=a*t,i.drawImage(c.canvas,0,0,s,o)}i.restore()}function Cs(i,t){const e=i.createLinearGradient(0,0,0,i.canvas.height);for(const[n,s]of t)e.addColorStop(n,s);ft(i,e)}function Mr(i,t,e,n,s){const o=[[e,n]];for(let r=0;r<s;r++)e+=t()*8-4,n+=t()*6,o.push([e,n]),t()<.045&&jt(i,"#3b302381",.9,[[e,n],[e+6,n+3],[e+12,n+16]]);jt(i,"#43312694",1.4,o)}const k=(i=0,t=0,e=0)=>new U(i,t,e),pe=Math.PI*2,de=(i,t,e=0)=>k(t*Math.cos(i),e,t*Math.sin(i)),oe=(i,t)=>new Qt(i).multiplyScalar(t);class he{points=[];colors=[];uv=[];indices=[];vertex(t,e,n,s){this.points.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b),this.uv.push(n,s)}tube(t,e,n,s=6){let o,r=0;const a=new Qt(typeof n=="function"?16777215:n);for(let c=0;c<t.length;c++){const l=t[c],h=t[Math.min(c+1,t.length-1)].clone().sub(t[Math.max(c-1,0)]).normalize();o||(o=Math.abs(h.x)<.9?k(1):k(0,0,1));const f=h.clone().cross(o).normalize();o=f.clone().cross(h);const d=typeof e=="number"?e:e[c];c&&(r+=l.distanceTo(t[c-1]));for(let u=0;u<=s;u++){const p=pe*u/s,x=this.points.length/3,m=l.clone().addScaledVector(o,d*Math.cos(p)).addScaledVector(f,d*Math.sin(p));this.vertex(m,typeof n=="function"?n(c,u):a,u/s,r),u&&c&&this.indices.push(x-s-2,x-s-1,x,x-s-2,x,x-1)}}}oval(t,e,n,s,o,r=7){const a=[],c=[];for(let h=0;h<=5;h++){const f=Math.PI*h/5;a.push(k(t.x,t.y-Math.cos(f)*n,t.z)),c.push(Math.sin(f)*e)}const l=this.points.length;this.tube(a,c,o,r);for(let h=l+2;h<this.points.length;h+=3)this.points[h]=t.z+(this.points[h]-t.z)*s/e}leaf(t,e,n,s,o,r,a=0){const c=de(e,Math.cos(o),Math.sin(o)),l=de(e+Math.PI/2,s/2).applyAxisAngle(c,a),h=c.clone().cross(l).multiplyScalar(-.16),f=this.points.length/3;for(let d=0;d<=1;d++){const u=t.clone().addScaledVector(c,n*d),p=r.clone().multiplyScalar(d?1.19:.71),x=h.clone().multiplyScalar(d?1.6:.24);this.vertex(u.clone().sub(l),p,0,d),this.vertex(u.clone().sub(x),p,.5,d),this.vertex(u.clone().add(l),p,1,d)}this.indices.push(f,f+1,f+3,f+3,f+1,f+4,f+1,f+2,f+4,f+4,f+2,f+5)}build(t,e,n={}){if(!this.points.length)return;const s=new We;for(const[r,a,c]of[["position",this.points,3],["color",this.colors,3],["uv",this.uv,2]])s.setAttribute(r,new fe(a,c));s.setIndex(this.indices),s.computeVertexNormals();const o=new Be(s,new Ae({vertexColors:!0,side:ln,...n}));return o.name=e,o.castShadow=o.receiveShadow=!0,t.add(o),o}}const x_={father:[[-108,0,63,63],[-105,23,79,34],[-98,41,85,11],[-86,57,86,-23],[-75,64,86,-40],[-60,69,88,-65],[-42,73,88,-84],[-21,76,88,-96],[-10,77,88,-102],[0,76,88,-104],[16,75,92,-106],[39,76,91,-105],[62,76,86,-99],[84,70,74,-85],[101,54,54,-64],[112,32,30,-40],[117,0,-6,-6]],rider:[[-84,0,59,59],[-81,19,71,33],[-74,37,76,6],[-62,53,79,-26],[-47,61,81,-49],[-30,67,82,-72],[-16,69,83,-86],[0,70,82,-94],[19,71,85,-99],[43,72,84,-99],[65,68,77,-91],[84,58,62,-74],[99,38,37,-48],[106,0,-8,-8]],pusher:[[-92,0,62,62],[-88,21,75,35],[-81,33,79,9],[-67,47,81,-23],[-53,56,82,-46],[-30,65,84,-70],[-16,68,85,-86],[0,69,85,-95],[20,70,87,-100],[43,72,85,-98],[66,68,78,-91],[86,57,61,-73],[100,38,36,-50],[107,0,-7,-7]]};function xu(i,t){let e=1;for(;e<i.length-1&&i[e][0]<t;)e++;const n=i[Math.max(0,e-2)],s=i[e-1],o=i[e],r=i[Math.min(i.length-1,e+1)],a=o[0]-s[0],c=(t-s[0])/a;return[1,2,3].map(l=>{const h=a*(o[l]-n[l])/(o[0]-n[0]),f=a*(r[l]-s[l])/(r[0]-s[0]);return s[l]+(o[l]-s[l])*c*c*(3-2*c)+c*(1-c)*(h*(1-c)-f*c)})}const{smoothstep:Es}=Te;function __(i){const t=i==="father",e=i==="rider";return{role:i,adult:t,young:e,eye:t?31:e?27:29,nose:t?43:e?30:34,mouth:t?64:e?48:53,lip:t?24:e?19:18,smile:t?4.8:e?4:1.9}}function v_(i,t,e){const{adult:n,young:s,eye:o,nose:r,mouth:a,lip:c,smile:l}=e,h=Math.abs(i),f=(w,M,b,E)=>Math.exp(-(((h-w)/b)**2+((t-M)/E)**2)),d=(h-o)/14,u=-a+l*(h/c)**2+.76*Math.sin(h*.39)*Math.exp(-((h/9)**2)),p=Math.max(0,1-d*d),x=-4.2*f(o,1,19,12)+2.1*f(o,0,12,6)+1.36*f(o,5*p,15,3.4)+.6*f(o,-4*p,15,2.85)+(n?3.2:1.5)*f(o,13,23,7),m=(s?4.3:3.15)*f(o+6,-24,25,22)-(n?.55:.06)*f(49,-51,15,21),g=(n?12:s?6:7.4)*f(0,-r*.49,10,r*.56),_=(n?14:s?8.4:10)*f(0,-r+7,11,8.4)+(n?7:5)*f(11,-r+3,6.1,5.2)-1.55*f(8,-r+.45,3,1.8)+2.3*f(0,-r,3.6,5.2),y=(1-Es(h,c*.36,c*1.18))*(2.15*f(h,u+2.6,1,3.1)+2.4*f(h,u-3.1,1,3.6)-1.12*f(h,u,1,1.12)),S=4.1*f(0,-a,35,20)+2.8*f(0,-a-22,21,11)-1.2*f(c,-a+l,4,4)-1*f(0,-a-10,14,3.5);return x+m+g+_+y+S}function M_(i){const{adult:t,young:e,eye:n,nose:s,mouth:o,lip:r,smile:a}=i,c=ue(1024),l=ee(140+o);ft(c,t?"#ca9a80":e?"#e2b495":"#d9a68a"),c.save(),c.translate(256,500),c.scale(58/n,2.8),c.lineCap="round";function h(f,d,u,p,x,m,g,_){c.beginPath(),c.moveTo(u,p),c.quadraticCurveTo(x,m,g,_),c.strokeStyle=f,c.lineWidth=d,c.stroke()}Yt(c,0,-35,60,"#ffe1b443"),Yt(c,0,o+31,24,"#68392d48"),Yt(c,0,o+9,11,"#78443867"),Yt(c,0,o+21,14,"#ffdcbe76"),t&&Yt(c,0,o+6,39,"#46404250");for(const f of[-1,1]){c.save(),c.scale(f,1),Yt(c,n+7,21,27,t?"#b0473440":"#cc473154"),Yt(c,n,-4,20,"#743a2861"),Yt(c,n+4,10,13,"#82352e33"),Yt(c,n+9,14,12,"#ffdfb753"),Yt(c,13,s-6,10,"#7c392e68"),Yt(c,8,s,6,"#5b292084"),Mt(c,"#58291882",8,s-.1,2.9,1.25,-.27),h("#7034296b",1.1,14,s-7,19,s,11,s+1),Yt(c,5,s-9,5,"#ffe1be65");const d=n-19,u=t?40:e?33:36,p=x=>-(t?16:14)-(t?1.9:4)*Math.sin(x*Math.PI)+x*(t?5:1.8)+f*.7;for(let x=0;x<(t?158:90);x++){const m=l(),g=d+m*u,_=p(m)+(l()-.5)*(t?6:4)*(1-.58*m);h(t&&x%8===0?"#aaa19781":t?"#34282592":"#4b322e8f",.45+l()*.72,g,_,g+2,_-3+3*m,g+l()*4+2,_-3+5*m)}if(h("#763b2d63",.9,n-12,4,n+1,9,n+13,3),Yt(c,r,o-a,4,"#77322497"),t){h("#7f4c3e4b",1.2,2,-15,5,-22,4,-28),h("#82544646",1.1,n-12,7,n,18,n+16,7),h("#f7c2a65e",1,n-9,9,n,19,n+10,11),h("#74392c68",1.2,n-14,4,n,15,n+14,5),h("#f3c4a566",.9,n-11,7,n,16,n+12,8),h("#8144316b",1.2,15,s-1,24,s+7,29,o+2);for(let x=0;x<3;x++){const m=-27-8*x;h("#81503f5c",.86,0,m,15,m+1,30+5*l(),m-3),h("#fbd4b64e",.74,0,m+1,15,m+2,31,m-2),h("#76362756",.86,n+13,x-2,n+17,x*3-3,n+24,x*5-4)}for(let x=0;x<185;x++)Mt(c,"#432b2538",l()*31,o-8+l()*36,.28,.44);for(let x=0;x<64;x++)Mt(c,"#69372c32",22+l()*35,l()*46,l()*.91)}c.restore()}for(let f=-r;f<r;f+=.3){const d=Math.abs(f)/r,u=1-d*d,p=o-a*d*d-.76*Math.sin(Math.abs(f)*.39)*Math.exp(-((f/9)**2));ft(c,t?"#884b40ac":"#af6457a2",f,p-3.75*u,.5,4*u),ft(c,t?"#ae6a5db1":"#c87970a0",f,p,.5,4.9*u),ft(c,"#582722ad",f,p-.45,.5,1+(.3+(e?2.2:0))*u),e&&u>.52&&ft(c,"#ffeed4ab",f,p-.15,.5,1.45*u)}return h("#ffd4bb93",.92,-7,o+3,0,o+4,7,o+3),c.restore(),Hn(c,.23),new Ae({map:Je(c),roughness:.84})}function y_(i,t,e,n){const s=__(e),o=x_[e],r=o.at(-1)[0],a=o[0][0],c=t.frame(i,"head-"+e,0,n,0),l=M_(s),h=t.cloth(c,l,(m,g)=>{const _=pe*(m-.5),v=r-(r-a)*g,[y,S,w]=xu(o,v),M=y*Math.sin(_),b=Math.cos(_),E=(S-w)*.5,A=S-E*(1-b)+(b>0?Es(b,0,.8)*(v_(M,v,s)+.004*M*M*E/90):0);return[M*.001,v*.001,A*.001]},132,144);h.name="sculpt-"+e;const{uv:f,position:d}=h.geometry.attributes;for(let m=0;m<f.count;m++){const g=(f.getX(m)-.5)*pe,_=Math.abs(g),v=d.getX(m)*1e3,y=_<1.56?v:Math.sign(g)*(Math.abs(v)+(_-1.56)*59);f.setXY(m,.25+29*y/s.eye/512,.5+(6+1.4*d.getY(m)*1e3)/512)}const u=h.geometry.clone(),p=u.attributes.position;for(let m=0;m<d.count;m++){const g=d.getX(m)*1e3,_=d.getY(m)*1e3,v=d.getZ(m)*1e3;if(v<35)continue;const y=Math.exp(-(((Math.abs(g)-s.lip)/13)**2+((_+s.mouth)/13)**2)),S=Math.exp(-(((Math.abs(g)-s.eye-6)/21)**2+((_+19)/14)**2)),w=Es(v,35,65)*(g>0?1:.85);p.setXYZ(m,(g+Math.sign(g)*y*w*1.45)*.001,(_+(y*2.9+S*1.85)*w)*.001,(v+(S*1.8-y*.64)*w)*.001)}u.computeVertexNormals(),h.geometry.morphAttributes.position=[p],h.geometry.morphAttributes.normal=[u.attributes.normal],h.updateMorphTargets(),c.userData.expression=gu(l,e);const x=t.oval3;for(const m of[-1,1]){const g=s.adult?76:69,_=t.frame(c,"ear",m*g*.001,-.012,.002,m*.74);x(_,s.adult?12223854:13538424,0,0,0,.014,.028,.01),x(_,s.adult?10246470:12284768,0,.003,.005,.009,.018,.0056),x(_,s.adult?11430998:13207408,m*.002,.006,.007,.006,.011,.004),x(_,8667189,-m*.004,-.002,.009,.0046,.0058,.0025),x(_,s.adult?13276793:14787459,-m*.004,-.004,.01,.005,.008,.003)}return S_(c,t,s,o,r),c}function S_(i,t,e,n,s){const o=ee(47+e.mouth),{adult:r,young:a}=e;function c(u){const p=Math.abs(u);return(r?59+7*Math.sin(u*3)**2:a?29+5*Math.sin(u*6+1)+5*u:46+3*Math.sin(u*3))*(1-Es(p,.53,1.13))+12*Es(p,.53,1.13)-18*Math.exp(-((p-1.27)**2)/.009)-49*Es(p,1.58,2.31)}function l(u,p,x=0){const m=s-(s-c(u))*p,[g,_,v]=xu(n,Math.min(s,m)),y=(r?5:a?7:5)*(1-p)+x,S=1+(y+1.9)/78,w=g*Math.sin(u),M=Math.cos(u),b=(_+v)/2+(_-v)/2*M*S+(M>0?.004*w*w*Es(M,0,.8)*(_-v)/180:0);return k(w*S,m+y,b).multiplyScalar(.001)}const h=ue(1024,512);ft(h,r?"#292728":"#181515");for(let u=0;u<3800;u++){const p=o()*1024;h.beginPath(),h.moveTo(p+25,0),h.quadraticCurveTo(p-30,365,p,512),h.strokeStyle=r&&o()<.15?"#95877c6e":o()<.5?"#090707a2":"#64564a60",h.lineWidth=.42+o()*.8,h.stroke()}const f=t.cloth(i,new Ae({map:Je(h),roughness:.79}),(u,p)=>l(pe*(u-.5),p).toArray(),96,28);f.name="crop-"+e.role;const d=new he;for(let u=0;u<420;u++){const p=(o()-.5)*3.95,x=(.21+o()*.63)*(Math.abs(p)>1.1?.37:1),m=(r?.19:a?-.46:.33)+.09*Math.sin(7*p),g=(r?.036:a?.096:.057)*o()*(Math.abs(p)>1?.24:1),_=r&&o()<.06+.26*Math.abs(p)?5985873:o()<.45?2564382:1381140,v=[],y=[];for(let S=0;S<=7;S++){const w=S/7,M=p+x*m*(1-w)+.012*Math.sin(9*p+3*w),b=1-x*(1-w)+g*w,E=l(M,Math.min(1,b),Math.sin(w*Math.PI)*(a?4:2.4));b>1&&(E.y-=(b-1)*.084,E.x+=(b-1)*(a?.048:-.019)),v.push(E),y.push((29e-5+.00122*Math.sin(Math.PI*w))*(S===7?.6:1))}d.tube(v,y,_,4)}d.build(i,"hair-"+e.role,{roughness:.88})}function b_(i){const t=i==="father",e=i==="mother",n=!t&&!e,s=ue(1024),o=ee(137+i.length);ft(s,t?"#bf8e76":e?"#dca990":"#dfad90"),s.save(),s.scale(2,2),s.translate(128,256),s.lineCap="round";function r(c,l,h,f,d,u,p,x){s.beginPath(),s.moveTo(h,f),s.quadraticCurveTo(d,u,p,x),s.lineWidth=l,s.strokeStyle=c,s.stroke()}Yt(s,0,-44,81,"#ffdda035"),Yt(s,0,119,50,"#703a324f"),Yt(s,0,57,30,t?"#4b433840":"#c55b4526"),Yt(s,0,25,9,"#ffdfbb7c"),Yt(s,0,42,7,"#803b3448"),Yt(s,0,82,20,"#f6c59669");for(const c of[-1,1]){s.save(),s.scale(c,1),Yt(s,39,26,36,n?"#db483359":"#be474237"),Yt(s,25,-13,28,"#66282252"),Yt(s,29,7,13,"#fff0d23a"),Yt(s,57,59,34,"#73372f50"),Yt(s,10,31,9,"#873e3266"),Yt(s,10,24,5,"#ffdfaa4a"),Mt(s,"#642b23a6",8.2,35,3.1,1.46,-.22),r("#67362d5a",1.1,12,28,16,34,10,37);const l=t?-26:e?-28:-25,h=f=>l-(t?2.3:4)*Math.sin(Math.PI*f)+(t?9*f-4:5*f-3)+c*1.2*f;r("#46282155",t?5:2.5,11,h(0),31,l-8,48,h(1));for(let f=0;f<(t?94:60);f++){const d=o(),u=10+34*d,p=h(d)+(o()-.4)*(t?8:5)*(1-.58*d);r(t&&f%10===0?"#a4917b84":"#2c1c1ab5",.6+o()*.95,u,p,u+3,p-3+4*d,u+3+o()*5,p-4+7*d)}if((t||e)&&(r(t?"#743b3157":"#81423834",1.25,14,3,29,14,43,3),r("#f4cbad5c",1,17,6,30,14,39,7),r(t?"#76383156":"#76383137",1.5,14,32,23,40,26,59),r("#f2c19b62",1.4,16,33,25,42,28,57)),t){for(let f=0;f<3;f++){const d=-49-11*f;r("#62372965",1.1,0,d,10,d+2,34+o()*6,d-4),r("#f8cca14a",.94,0,d+1.5,9,d+3.4,31,d-2),r("#642f2759",.93,41,-6+f,48,-7+f*3,53+o()*3,-13+f*7)}for(let f=0;f<68;f++)Mt(s,"#69392e30",32+o()*30,o()*55,o()*.86+.18);for(let f=0;f<115;f++)Mt(s,"#362b2642",o()*32,51+o()*37,.36,.66)}s.restore()}const a=i==="rider"?3:t?-1:e?0:1;Yt(s,0,62,15,"#b45f5061");for(const c of[-1,1])s.save(),s.scale(c,1),r(t?"#91473d99":"#a34a43d4",3.8,0,58,6,56,18,59-a),r("#c672609e",4.6,0,62,9,63,16,60-a),r("#612f28be",1.45,0,60,9,61,19,58-a),Yt(s,19,58-a,3,"#66312a99"),s.restore();return r("#f3ba9d9b",1.3,-6,63,0,65,6,63),s.restore(),Hn(s,.23),new Ae({map:Je(s),roughness:.86})}function w_(i,t){const e=i==="rider"||i==="pusher",n=i==="girl";if(t)return[[-.13,0],[-.09,.72],[0,.94],[.18,1],[.36,.97],[.61,.88],...e||n?[[.74,.86],[.76,.9],[.81,.89],[.82,.68,1],[.9,.66]]:[[.72,.85],[.81,.8],[.87,.86],[.92,.78]],[1,e||n?.65:.8],[1.08,e||n?.58:.81],[1.18,e||n?.63:.77],[1.33,e||n?.65:.8],...e||n?[[1.53,.53],[1.67,.42],[1.83,.36],[1.95,.38]]:[[1.5,.76],[1.7,.71],[1.79,.67],[1.84,.73],[1.89,.67],[1.94,.72],[1.96,.71],[1.965,.38,1]],[2,.36],[2.04,0]];const s=i==="father",o=i==="mother";return[[-.27,0],[-.24,.55],[-.16,.94],[-.04,1.11],[.11,1.17],[.27,1.12],[.39,1.06],...e||n?[[.47,1.04],[.49,1.09],[.56,1.06],[.565,.76,1],[.68,.77],[.84,.67]]:[[.54,1.03],[.7,.98],[.77,1.02],[.83,.91],[.89,1.02]],[1,e||n?.64:.93],...s?[[1.1,.98],[1.18,.9],[1.24,.97],[1.46,.9],[1.58,.86],[1.67,.91],[1.74,.84],[1.8,.91],[1.84,.71],[1.86,.75],[1.98,.73],[1.99,.48,1]]:[...o?[[1.05,1.04],[1.08,1],[1.1,1.07],[1.2,1.03],[1.21,.77,1]]:[[1.1,.69],[1.2,.73]],[1.32,.72],[1.48,.65],[1.72,.52],[1.91,.43]],[2,.46],[2.075,0]]}function Kh(i,t,e,n,s,o,r,a){const c=w_(e,s),l=20,h=l+1,f=new We,d=new fe(new Float32Array(c.length*h*3),3),u=[],p=[],x=[],m=[];let g=0;for(const[T,[C,L,D]]of c.entries()){D&&(g=T);for(let N=0;N<=l;N++){const H=N*pe/l,z=Math.cos(H)*n,K=C+.054*z+.025*Math.sin(3*H+n),W=Math.exp(-((C-1)**2)/.077)+.62*Math.exp(-((C-1.75)**2)/.042),X=!s&&e==="mother"&&C>=1.05&&C<=1.21,G=g?0:.028*Math.sin(5*H+2*C+n)+.013*Math.sin(9*H-3*C)+W*(.074*Math.sin(31*K)+.037*Math.cos(15*K+H*2)),it=g?1:(X?1.12:1)*(1+Math.min(0,G)*2.1)*(1-.13*Math.max(0,z)**36);m.push(it,it,it);const ct=o*L*(1+G);x.push([Math.cos(H)*ct*(s?.93:.91),Math.sin(H)*ct]),u.push(N/l*.5,1-.55*C);const V=T*h+N;N<l&&T<c.length-1&&p.push(V,V+1,V+h,V+1,V+h+1,V+h)}}f.setAttribute("position",d),f.setAttribute("color",new fe(m,3)),f.setAttribute("uv",new fe(u,2)),f.setIndex(p);const _=g*l*6;f.addGroup(0,_,0),f.addGroup(_,p.length-_,1);const v=(r.isMaterial?r:t.paint(r)).clone();v.vertexColors=!0,v.roughness=.94;const y=t.part(i,f,[v,t.paint(a)],0,0,0);y.name=(s?"leg-":"arm-")+e+(n<0?"-right":"-left");const S=[k(),k(),k()],w=k(),M=k(),b=k(),E=k(),A=new Ei;return(T,C,L)=>{if(S[0].equals(T)&&S[1].equals(C)&&S[2].equals(L))return;S[0].copy(T),S[1].copy(C),S[2].copy(L);const D=C.clone().sub(T).normalize(),N=L.clone().sub(C).normalize(),H=new Ei().setFromUnitVectors(D,N),z=k(1,0,0).addScaledVector(D,-D.x).normalize(),K=k().crossVectors(D,z),W=s?.29:.26,X=C.clone().lerp(T,W),G=C.clone().lerp(L,W);for(const[ct,[V]]of c.entries()){const lt=Math.min(1,Math.max(0,(V-1+W)/(2*W)));lt===0?w.lerpVectors(T,C,V):lt===1?w.lerpVectors(C,L,V-1):w.copy(X).multiplyScalar((1-lt)**2).addScaledVector(C,2*lt*(1-lt)).addScaledVector(G,lt*lt),A.identity().slerp(H,lt),M.copy(z).applyQuaternion(A),b.copy(K).applyQuaternion(A);for(let _t=0;_t<=l;_t++){const ut=ct*h+_t,[J,xt]=x[ut];E.copy(w).addScaledVector(M,J).addScaledVector(b,xt),d.setXYZ(ut,E.x,E.y,E.z)}}d.needsUpdate=!0,f.computeVertexNormals();const it=f.attributes.normal;for(let ct=0;ct<c.length;ct++){const V=ct*h;E.fromBufferAttribute(it,V).add(M.fromBufferAttribute(it,V+l)).normalize();for(const lt of[V,V+l])it.setXYZ(lt,E.x,E.y,E.z)}f.computeBoundingSphere()}}function E_(i,t,e,n,s){const o=t.frame(i,"hand-"+e+(n<0?"-right":"-left"),0,0,0),r=new he,a=e==="rider"||e==="girl"&&n<0,c=e==="father"?1:e==="mother"?.92:e==="rider"?.76:.82,l=oe(s,1),h=oe(s,.91),f=k(),d=[];function u(x,m){const g=x.map(([y,S,w])=>k(n*y,S,w));r.tube(g,m,s,10);const _=g.at(-1),v=m.at(-1);r.oval(_,v,v,v,l,9)}if(a){r.oval(k(n*.024,0,-.01),.017,.039,.034,l,12);for(let x=0;x<4;x++){const m=(x-1.5)*.017,g=[.019,.023,.021,.016][x];u([[.025,m,-.006],[.025,m,.011],[.013,m,.024],[-.006,m,.025],[-g,m+.002,.013],[-g-.001,m+.003,.002+x*.001]],[.01,.01,.009,.009,.008,.007])}u([[.023,.006,-.024],[.007,.024,-.027],[-.016,.028,-.016],[-.024,.022,.006]],[.016,.014,.011,.009]),f.set(n*.026,-.024,-.032),e==="girl"&&(o.rotation.x=Math.PI/2)}else{r.oval(k(0,.005,0),.039,.019,.052,l,14),r.oval(k(0,.006,-.039),.029,.021,.031,h,12);for(let x=0;x<4;x++){d.push(r.points.length/3);const m=(x-1.5)*.017,g=[.062,.069,.063,.048][x],_=(e==="father"?.03:.01)*[.93,1,1.08,1.15][x];u([[m,.006,.019],[m,.007,.035],[m*1.12,.004,.034+g*.43],[m*1.18,-_*.4,.035+g*.79],[m*1.15,-_,.033+g]],[.011,.01,.009,.008,.0068]),r.oval(k(n*m,.009,.032),.0109,.0095,.014,h,9),r.oval(k(n*m*1.16,.006-_*.78,.027+g),.005,.002,.006,oe(16107436,.9),7)}d.push(r.points.length/3),u([[-.019,0,-.025],[-.035,-.004,-.007],[-.049,-.012,.017],[-.051,-.014,.036]],[.018,.016,.012,.009]),f.set(0,.006,-.046),e==="mother"&&o.rotation.set(.716,-n*.12,0),e==="father"&&o.rotation.set(n<0?.42:1.54,n<0?-1.07:.1,n<0?.16:-.62),e==="pusher"&&o.rotation.set(-1.23,0,n*.12),e==="girl"&&(o.rotation.x=.21)}const p=r.build(o,"fingers-"+e,{roughness:.85});if(!a&&!(e==="father"&&n>0)&&e!=="girl"){const x=p.geometry,m=x.clone(),g=m.attributes.position;for(let _=0;_<4;_++){const v=[.76,.91,1,1.08][_]*(e==="mother"?.21:.53);for(let y=d[_];y<d[_+1];y++){const S=g.getZ(y)-.035;if(S<=0)continue;const w=v*Math.min(1,S/.058),M=g.getY(y)-.006;g.setY(y,.006+M*Math.cos(w)-S*Math.sin(w)),g.setZ(y,.035+S*Math.cos(w)+M*Math.sin(w))}}m.computeVertexNormals(),x.morphAttributes.position=[g],x.morphAttributes.normal=[m.attributes.normal],p.updateMorphTargets()}return o.scale.setScalar(c),f.multiplyScalar(c).applyEuler(o.rotation),(x,m=0)=>(p.morphTargetInfluences&&(p.morphTargetInfluences[0]=m),o.position.copy(x),x.clone().add(f))}const T_=new hi,Tn={chalk:16775663,floor:15060405,roof:15590873,wall:14203290,earth:15057559,wood:9794394,gate:7438456,stone:10726052,screen:14067082,step:15982537},xn=(i,t)=>(i+t)/2,La=(i,t,e,n)=>({x0:i,x1:t,z0:e,z1:n});function Le(i,t,e){const n=new Gi;return n.name=t,e&&(n.userData.site=e),i.add(n),n}function A_(i,t,e,n,s,o,r,a,c){const l=new Be(t,new Ae({color:e,roughness:1}));return l.position.set(n,s,o),l.scale.set(r,a,c),l.userData.solid=!0,l.castShadow=l.receiveShadow=!0,i.add(l),l}function ls(i,t,e,n,s,o,r,a){return A_(i,T_,t,e,n,s,o,r,a)}function cs(i,t,e,n,s=Tn.chalk){return ls(i,s,xn(t.x0,t.x1),xn(e,n),xn(t.z0,t.z1),t.x1-t.x0,n-e,t.z1-t.z0)}function _u(i,t,e,n,s){const o=Le(i,"interior-anchor-"+t);o.position.set(e.x,n,e.z),o.userData.size={...s}}function vu(i,{face:t},e,n,s){if(typeof document>"u")return;const o=ue(384),r=ee(67);for(let c=0;c<2600;c++){const l=r()*pe,h=Math.sqrt(r())*(131+14*Math.sin(l*5)+12*Math.sin(l*9));Mt(o,"#371c0b22",192+h*Math.cos(l),192+h*Math.sin(l),3+r()*18,3+r()*13)}for(let c=0;c<180;c++)Mt(o,"#321d1077",r()*384,r()*384,r()*2.3);const a=t(i,o,e,.002,n,s*2,s*2,.48);a.rotation.x=-Math.PI/2,a.material.opacity=.67,a.name="damp-earth"}function Ds(i,t=pe){return new Va(i.map(([e,n])=>new mt(e,n)),48,0,t)}const Ka=new Ae({color:6585464,metalness:.28,roughness:.14});function R_(i,t){const{drum:e,part:n,box:s,frame:o,paint:r,ring:a}=t,{x:c,z:l,platform:h,bucket:f,wetRadius:d}=En,{lever:u,outlet:p,flange:x,bucketHeight:m,rim:g}=ai.pump,_=Le(i,"pump","well");vu(_,t,c,l,d),s(_,"brick",c,.066,l,h.width-.04,.132,h.depth-.04).userData.solid=!0,s(_,"cement",c,(h.height+.132)/2,l,h.width,h.height-.132,h.depth).userData.solid=!0;const v=o(_,"cast-iron",c,h.height,l-ai.pump.setback),y=new Ae({color:9015954,roughness:.42,metalness:.32,side:ln}),S=4668204,w=n(v,Ds([[.117,0],[.117,.04],[.091,.066],[.078,.13],[.073,.7],[.092,.76],[.092,.81],[.075,.81],[.067,.73],[.06,.49],[0,.49]]),r("pump-green"),0,0,0);w.userData.solid=!0,e(v,"pump-green",0,.022,0,x,x,.044);for(let N=0;N<4;N++){const H=(N+.5)*pe/4;e(v,S,.113*Math.cos(H),.052,.113*Math.sin(H),.014,.016,.02,6)}for(const[N,H]of[[.081,.094],[.668,.081],[.766,.094],[.807,.096]])a(v,"pump-green",0,N,0,H,.008).rotation.x=Math.PI/2;const M=f.z-v.position.z,b=n(v,new Rs(new yi([k(0,.613,.045),k(0,.611,M*.62),k(0,p-.028,M*.91),k(0,p-.106,M)]),18,.033,18,!1),r("pump-green"),0,0,0);b.name="spout",a(v,"pump-green",0,p-.106,M,.033,.005).rotation.x=Math.PI/2,e(v,1974297,0,p-.099,M,.032,.032,.005),s(v,"pump-green",-.088,.81,0,.052,.215,.052),e(v,S,-.096,.896,0,.023,.023,.108).rotation.x=Math.PI/2;const E=o(v,"pump-handle",-.096,.896,0,ai.pump.angle);E.rotation.z=.47,s(E,"pump-green",u*.42,0,0,u*.84,.04,.028);const A=e(E,S,u*.91,0,0,.022,.024,u*.18);A.rotation.z=Math.PI/2,A.material=y,e(v,3486760,0,.763,0,.012,.012,.356).name="piston",e(E,S,.108,0,0,.019,.019,.064).rotation.x=Math.PI/2;const T=o(_,"zinc-bucket",f.x,h.height,f.z);n(T,Ds([[0,.005],[.11,.005],[g,m],[g-.004,m],[.107,.01],[0,.01]]),y,0,0,0);for(const N of[.04,.21,.8,1]){const H=a(T,6383716,0,m*N,0,.11+(g-.11)*N,.0048);H.rotation.x=Math.PI/2}const C=e(T,6588037,0,m*.5,0,(.11+g)/2-.004,.1,.002);C.name="bucket-water",C.material=Ka;for(const N of[.22,.42,.71]){const H=a(T,9546920,0,m*.5+.001,0,N*g,94e-5);H.name="ripple",H.rotation.x=Math.PI/2}const L=[];for(let N=0;N<=24;N++){const H=N*Math.PI/24;L.push(k((g+.004)*Math.cos(H),m*.88-.1*Math.sin(H),.164*Math.sin(H)))}n(T,new Rs(new yi(L),28,.0036,6),y,0,0,0);for(const N of[-1,1])e(T,S,N*g,m*.88,0,.013,.013,.014,8).rotation.z=Math.PI/2;const D=o(_,"gourd",c+.324,h.height+.003,l+.207,.67);n(D,Ds([[.11,0],[.105,.038],[.08,.071],[.046,.09],[0,.096]]),r(13272117),0,0,0),n(D,new Rs(new yi([k(0,.05,-.05),k(0,.033,-.13),k(.025,.047,-.232)]),12,.029,12),r(12617278),0,0,0)}const bi=12621390,ze=2565413,bs=15788242;function Ja(i){const{part:t,box:e,paint:n}=i,s=(l,h,f,d,u,p,x=p,m=p)=>{const g=t(l,new Pi(1,20,14),n(h),f,d,u);return g.scale.set(p,x,m),g};function o(l,h,f,...d){return t(l,new Rs(new yi(d.map(u=>new U(...u))),d.length*4,f,7),n(h),0,0,0)}function r(l,h,f,d,u,p){return t(l,Ds(p),n(h),f,d,u)}function a(l,h,f,d,u,p,x){const m=e(l,0,h,f,d,u,p,x);return m.visible=!1,m.userData.solid=!0,m}function c(l,h,f,d=40,u=20){const p=new li(1,1,d,u),{position:x,uv:m}=p.attributes;for(let _=0;_<x.count;_++)x.setXYZ(_,...f(m.getX(_),1-m.getY(_)));p.computeVertexNormals();const g=t(l,p,h,0,0,0);return g.material.side=ln,g.castShadow=!h.transparent,g.userData.skipAO=h.transparent,g}return{...i,ball:s,line:o,pot:r,solid:a,cloth:c}}function Se(i,t,e=.58){const n=ue(512);return ft(n,i),t(n,ee(87)),Hn(n,.44),new Ae({map:Je(n),roughness:e})}function Gn(i,t,e,n,s){for(let o=0;o<5;o++){const r=o*2*Math.PI/5;Mt(i,s,t+n*Math.cos(r),e+n*Math.sin(r),n*.86)}Mt(i,"#eac573",t,e,n*.55)}function Mu(i,t,e,n,s,{frame:o,drum:r,ring:a,face:c,box:l}){const h=o(i,"clock",t,e,n);r(h,10377517,0,0,-.04,s*1.15,s*1.15,.076,48).rotation.x=Math.PI/2,a(h,s>.1?13289663:bi,0,0,.004,s,.009);const f=ue(512);Mt(f,"#f9e8c6",256,256,255),f.translate(256,256),f.fillStyle="#291811",f.font="bold 54px serif",f.textAlign="center",f.textBaseline="middle";for(let u=1;u<=60;u++){const p=u*Math.PI/30,x=Math.sin(p),m=-Math.cos(p);jt(f,"#472b15",u%5?2:6,[[x*230,m*230],[x*246,m*246]]),u%5||f.fillText(u/5,x*191,m*191)}for(const u of[-1,1])Mt(f,"#25190b",u*82,68,10);c(h,f,0,0,.003,s*2,s*2);const d=[.49,.77,.86].map((u,p)=>{const x=o(h,"hand",0,0,.005+p*.001);return l(x,p===2?10567977:ze,0,u*s*.41,0,s*[.08,.05,.022][p],u*s,.001),x});return u=>{const p=u.getSeconds(),x=u.getMinutes()+p/60,m=[(u.getHours()+x/60)/12,x/60,p/60];d.forEach((g,_)=>g.rotation.z=-m[_]*Math.PI*2)}}const P_=k(0,1,0),C_=new Pi(1,24,18);function D_(i){const t=Ja(i),e=c=>c?.isMaterial?c:t.paint(c);function n(c,l,h,f,d,u,p=u,x=u){const m=t.part(c,C_,e(l),h,f,d);return m.scale.set(u,p,x),m}function s(c,l,h,f=h){const d=t.part(c,new Ti(f,h,1,20,14),e(l),0,0,0),u=d.geometry.attributes.position;for(let p=0;p<u.count;p++){const x=u.getY(p)+.5,m=l===Su||l?.isMaterial||l===1908003||l===1977152,g=Math.atan2(u.getX(p),u.getZ(p)),_=1+Math.sin(Math.PI*x)*.088+(m?.044*Math.sin(32*x+2*Math.cos(g))+.027*Math.cos(7*g):.056*Math.sin(2*Math.PI*x));u.setXYZ(p,u.getX(p)*_,u.getY(p),u.getZ(p)*_)}return d.geometry.computeVertexNormals(),(p,x)=>{d.position.lerpVectors(p,x,.5);const m=x.clone().sub(p);d.scale.y=m.length()+.002,d.quaternion.setFromUnitVectors(P_,m.normalize())}}function o(c,l,h=0,f=!1){const d=t.solid(c,0,.3,h,.01,.01,.01);Object.assign(d.userData,{radius:l,moving:f})}const r=ue(128);Yt(r,64,64,63,"#27160db5");function a(c,l,h,f,d,u=.004){const p=t.face(c,r,l,u,h,f,d);p.material.depthWrite=!1,p.rotation.x=-Math.PI/2}return{...t,oval3:n,bone:s,block:o,shade:a}}function Jh(i,t,e,n,s){const o=t.clone().sub(i),r=Math.max(o.length(),1e-6);o.normalize();const a=e.clone().addScaledVector(o,-o.dot(e)).normalize(),c=Math.min(r,Math.max(0,(n**2-s**2+r**2)/(2*r)));return i.clone().addScaledVector(o,c).addScaledVector(a,Math.sqrt(Math.max(0,n**2-c**2)))}const Bo=2235932,yu=14197643,Su=12236489;function L_(i,t,e,n){if(["father","rider","pusher"].includes(e))return y_(i,t,e,n);const{frame:s,oval3:o,line:r}=t,a=e==="father",c=e==="mother",l=e==="girl",h=a?.094:c?.084:e==="rider"?.085:.081,f=s(i,"head-"+e,0,n,0),d=a?12553846:yu,u=o(f,b_(e),0,0,0,h,a?.12:c?.114:.107,a?.106:.095),p=u.geometry=new Pi(1,104,80),x=p.attributes.position;for(let S=0;S<x.count;S++){const w=x.getX(S),M=x.getY(S),b=x.getZ(S),E=(C,L,D,N)=>Math.exp(-(((Math.abs(w)-C)/D)**2+((M-L)/N)**2)),A=Math.max(0,-M),T=(a?.055:.069)*E(.41,-.14,.285,.206)-.045*E(.34,.04,.235,.134)+.032*E(.31,.17,.28,.108)+(a?.124:.092)*E(0,-.048,.123,.242)+(a?.129:.108)*E(0,-.212,.139,.107)+.091*E(.113,-.203,.081,.067)-.03*E(.098,-.228,.046,.026)+.087*E(0,-.36,.32,.155)+.034*E(0,-.347,.19,.032)+.032*E(0,-.394,.15,.027)-.023*E(.223,-.349,.049,.051)+.186*E(0,-.624,.37,.172);x.setXYZ(S,w*(1-A*(a?-.046:c?.143:.09)-.045*Math.max(0,M)),M,b+Math.max(b,0)*(T+A*.24+.072*w*w)-A*.06)}p.computeVertexNormals(),f.userData.expression=gu(u.material,e);for(const S of[-1,1])o(f,d,S*h,.001,-.005,.012,.029,.017),o(f,11630950,S*(h+.009),0,.002,.008,.019,.01);const m=S=>{const w=Math.max(0,Math.cos(S));return 1.63+(l?.94:.78)*Math.max(0,-Math.cos(S))-(a?.744:c?.351:.41)*w+.013*Math.sin(22*S)+w*(.038*Math.sin(3*S)+(a?-.063*Math.sin(3*S)**2:.021*Math.sin(9*S)))};t.cloth(f,Se("#241d1b",(S,w)=>{for(let M=0;M<450;M++){const b=w()*512;jt(S,M%4?"#0d090852":"#91745851",.5+w()*1.5,[[b,0],[b+4,150],[b-4,376],[b+5,512]])}},.83),(S,w)=>{const M=S*pe,b=w*m(M);return[(h+.008)*Math.sin(b)*Math.sin(M),(a?.128:c?.123:.117)*Math.cos(b),(a?.115:.105)*Math.sin(b)*Math.cos(M)]},94,24);const g=new he,_=ee(174+e.length),v=a?.128:c?.123:.117,y=a?.115:.105;for(let S=0;S<120;S++){const w=(S/119-.5)*3.53,M=m(w)+_()*(a?.028:.076)+.028*Math.sin(13*w),b=.002+.004*_(),E=a&&_()<.025+.21*Math.abs(w)**2?4801347:_()<.36?3156263:1841432,A=[],T=[];if(Math.abs(w)>1.27){const D=M-.41;for(let N=0;N<=5;N++){const H=N/5,z=D+H*.41,K=w+Math.sign(w)*.095*(1-H);A.push(k((h+.009)*Math.sin(z)*Math.sin(K),(v+.001)*Math.cos(z),(y+.001)*Math.sin(z)*Math.cos(K))),T.push(38e-5+.00134*Math.sin(Math.PI*H))}g.tube(A,T,E,5);continue}const C=Math.sin(M)*Math.sin(w),L=Math.atan2(Math.sin(M)*Math.cos(w),Math.cos(M));for(let D=0;D<=9;D++){const N=D/9,H=1-N,z=b*Math.sin(Math.PI*N),K=C*(1-.18*H)+(1-C*C)*H*((a?.17:c?-.33:.26)+.053*Math.sin(6*w)),W=Math.sqrt(1-K*K),X=L*N-(a?.91:.33)*H+.03*Math.sin(5*N+w)*Math.sin(Math.PI*N);A.push(k((h+.008+z)*K,(v+z)*W*Math.cos(X),(y+z)*W*Math.sin(X))),T.push(49e-5+.00185*Math.sin(Math.PI*N)**.58)}g.tube(A,T,E,5)}if(c){for(let S=0;S<84;S++){const w=1.19+S/83*(pe-2.38),M=(b,E)=>k(Math.sin(w)*b,E,Math.cos(w)*b-.009);g.tube([M(.04,.105),M(.074,.085),M(.091,.057),M(.098,.029),M(.102,.002),M(.105,-.05),M(.093,-.092+.01*Math.sin(w*3)+.006*Math.sin(S))],[.004,.006,.007,.007,.008,.007,.001],S%4?Bo:3680547,7)}o(f,Bo,0,-.013,-.059,.084,.107,.052)}if(g.build(f,"hair-"+e,{roughness:.82}),l){o(f,Bo,0,.04,-.078,.062,.06,.052);const S=s(f,"ponytail",0,.061,-.121);S.rotation.x=-.54;const w=new he;for(let M=0;M<30;M++){const b=.024*Math.sin(M*2.4),E=.019*Math.cos(M*2.4);w.tube([k(b,0,.014),k(b,.004,-.042),k(b,-.026,-.085),k(b+.012,-.102,-.108),k(b+.02,-.204,-.094+E),k(b+.022,-.249-.016*Math.cos(M),-.066+E)],[.004,.009,.011,.011,.009,.001],M%3?Bo:3681314,7)}w.build(S,"tresses"),r(S,Bo,.027,[0,0,.012],[0,.002,-.058],[.011,-.092,-.104],[.012,-.236,-.084]),o(f,13116962,0,.056,-.13,.041,.042,.016)}return f}function Zo(i,t=()=>{}){return Se(i,(e,n)=>{t(e,n);for(let s=0;s<512;s+=3)ft(e,"#faf3e71a",0,s,512,.8),ft(e,"#2119291f",s,0,.82,512),ft(e,"#251a200c",0,s+1,512,.7);for(let s=0;s<5e3;s++)ft(e,n()>.5?"#ffefed20":"#1b121524",n()*512,n()*512,.7,1+3*n())},.96)}function I_(i){if(i==="girl")return Zo("#f3dfbd",(e,n)=>{for(let s=0;s<145;s++)Gn(e,n()*512,n()*512,3+n()*3,s%2?"#a93129":"#315784")});if(i==="pusher")return Zo("#eee9db",e=>{for(let n=0;n<512;n+=37)ft(e,"#193455",0,n,512,17)});if(i==="rider")return Zo("#ac3024");const t=i==="father";return Zo(t?"#1a2847":"#adcedf",e=>{const n=t?42:19;if(t)for(let s=0;s<512;s+=6)for(let o=0;o<512;o+=5)jt(e,"#b9c2cb31",1,[[o,s],[o+2,s+4],[o+4,s]]);for(let s=0;s<512;s+=n)for(const[o,r,a]of[[0,t?"#8390a690":"#4b89a6bd",2],[4,"#f4ead357",1]])ft(e,r,s+o,0,a,512),ft(e,r,0,s+o,512,a)})}function mr(i,t,e,n,s){const{frame:o,oval3:r,bone:a}=t,c=e==="father",l=e==="mother",h=e==="girl",f=e==="rider"||e==="pusher",d=c?Zo("#bcb7ca"):null,u=I_(e),p=c?12884096:e==="pusher"?14263946:e==="rider"?14857365:yu,x=o(i,"torso-"+e,0,s,0),m=n*.33-(f?.036:0),g=n*(f?.116:.112),_=[[.78,-.11],[.95,-.064],[.987,-.025],[.96,0],[.985,.048],[1,.085],[.941,.13],[.96,.17],[.926,.2],[.923,.25],[.913,.32],[.932,.39],[.96,.47],[.989,.55],[1,.624],[.99,.69],[1,.76],[1,.84],[.985,.89],[.88,.946],[.68,.977],[.38,1.02],[0,1.02]],v=[];for(let T=1;T<_.length;T++){const[C,L]=_[T-1],[D,N]=_[T],H=Math.ceil((N-L)*53);for(let z=0;z<H;z++)v.push([C+(D-C)*z/H,L+(N-L)*z/H])}v.push(_.at(-1));const y=t.pot(x,0,0,0,0,v),S=y.geometry.attributes.position;for(let T=0;T<S.count;T++){const C=S.getX(T),L=S.getY(T),D=S.getZ(T),N=Math.atan2(C,D),H=Math.exp(-((L-.19)**2)/.028),z=Math.exp(-((L-.64-.22*Math.abs(C))**2)/.022),K=.043*H*Math.sin(45*L+3*Math.cos(N*2)+C)+.019*Math.sin(14*N+L*3)*Math.sin(L*Math.PI)+.029*Math.sin(34*L+3*C)*Math.exp(-12*(L-.2)**2)+z*Math.abs(C)*.049*Math.sin(47*L-15*Math.abs(C)+2*D)+.028*Math.cos(9*N+6*L)*Math.exp(-15*(L-.45)**2),W=f?.061*Math.exp(-((L-.3)**2)/.066):0,X=f||c?.029*C*C*Math.max(0,(L-.74)/.26):0;S.setXYZ(T,C*(1+K),L-X,D*(1+K+W+(D>0&&l?.15*Math.sin(Math.PI*L):0)))}y.geometry.computeVertexNormals(),y.scale.set(g,m,g*.67),y.material=u.isMaterial?u:t.paint(u);const w=m+.053;if(c||f){const T=c?.055:.037,C=t.pot(x,p,0,m,0,[[T*1.34,-.019],[T*1.22,.006],[T*1.06,.025],[T,.047],[T*.96,.081],[T*1.03,.108],[T*1.1,.123]]),L=C.geometry.attributes.position;for(let D=0;D<L.count;D++){const N=L.getY(D);L.setZ(D,L.getZ(D)*.89+N*(c?.23:.16))}C.geometry.computeVertexNormals(),C.material=C.material.clone(),C.material.color.multiplyScalar(.76)}else t.drum(x,p,0,w,0,g*.232,g*.292,.144);if(c){const T=t.drum(x,Su,0,m+.018,0,.062,.081,.043);T.scale.z=1.05}const M=L_(x,t,e,m+(c?.158:f?.119:.145));if(M.position.z=c?.038:f?.013:.024,c){t.cloth(x,d,(T,C)=>[(T-.5)*.184*(1-C),m+.008-C*.241,g*.67*(1-.12*(2*T-1)**2*(1-C))+.003-.066*(1-C)**12],12,10);for(const T of[-1,1])t.line(x,1318971,.011,[T*.082,m+.008,.052],[T*.081,m-.038,.112],[T*.046,m-.105,.13],[0,m-.23,.131]),t.cloth(x,t.paint(13421018),(C,L)=>[T*((.006+.065*C)*(1-L)+.046*L),m+.037-.018*C-L*(.113-.018*C),.069+.085*(1-(1-L)**3)-.009*C],6,8);t.line(x,8814994,.002,[0,m-.028,.128],[0,m-.089,.135],[0,m-.195,.136]);for(const T of[.077,.145])r(x,15591905,0,m-T,.136,.006,.006,.003);for(let T=0;T<5;T++)r(x,10523257,0,.014+T*.072,g*.66-.004*Math.sin(T),.009,.009,.006);for(let T=0;T<6;T++)r(x,1056052,0,T*.008-.037,0,g*.96,.007,g*.65)}if(f){const T=e==="rider"?9250332:2438995,C=t.pot(x,T,0,m,0,[[.078,-.012],[.072,.001],[.063,.008],[.052,.012],[.046,.011],[.042,.006]]);C.scale.z=.82}if(l){const T=t.ring(x,7966361,0,m+.005,0,.06,.009);T.rotation.x=Math.PI/2,T.scale.y=.91;const C=t.drum(x,9022142,0,m+.009,0,.059,.079,.037);C.scale.z=.96;for(const L of[-1,1])t.cloth(x,t.paint(9745608),(D,N)=>[L*((.005+.076*D)*(1-N)+.061*N),m+.025-.019*D-N*(.11-.019*D),.05+.096*N+.018*Math.sin(N*Math.PI)-.021*D],8,10);for(let L=0;L<5;L++)r(x,14672603,0,m*(.2+L*.16),g*.692,.006,.006,.005)}if(h)for(const T of[-1,1])r(x,16775658,T*.038,m-.008,.071,.037,.048,.009).rotation.set(-.88,.19*T,.1*T);const b=c?1908003:l?1977152:e==="pusher"?1980461:1714242;r(i,h?u:b,0,s-.015,0,g*(h?.77:.92),g*(h?.48:.61),g*(h?.43:.63));const E=[],A=[];for(const T of[-1,1]){const C=c?d:u,L=Kh(i,t,e,T,!1,g*(f?.29:.329),C,p),D=E_(i,t,e,T,p);E.push((X,G=k(T*.53,-.34,-1),it=0)=>{const ct=k(T*g*.859,m*.865,0).applyEuler(x.rotation).add(x.position),V=D(X,it),lt=Jh(ct,V,G,n*.182,n*.157);L(ct,lt,V)});const N=Kh(i,t,e,T,!0,g*(f?.486:h?.433:.54),h?u:b,p),H=h?a(i,16446953,.033,.047):null,z=o(i,"shoe-"+e,0,0,0),K=n*.077,W=e==="rider";if(r(z,W?7488549:1644829,0,-.029,K*.31,.054,.019,K),r(z,W?p:2171173,0,-.004,K*.27,.052,.043,K*.94),W){for(const X of[-.003,.061])t.cloth(z,t.paint(7750954),(G,it)=>{const ct=(G-.5)*3.6;return[.054*Math.sin(ct),.003+.04*Math.cos(ct),X+.022*(it-.5)+.009*Math.sin(ct)*T]},18,3);r(z,12884311,T*.043,.028,.003,.007,.005,.01)}if(c)for(let X=0;X<3;X++)t.line(z,5460055,.003,[-.032,.031,.024+X*.023],[0,.039,.026+X*.023],[.032,.031,.024+X*.023]);A.push((X,G=k(0,0,1),it)=>{const ct=k(T*g*.49,s,0),V=it||Jh(ct,X,G,n*.239,n*.24);N(ct,V,X),H&&H(X,X.clone().lerp(V,.42)),z.position.copy(X),z.rotation.y=T*(f?.11:l?.33:.165),z.scale.x=f?.76:.95,z.rotation.x=e==="rider"?.24+.065*T:0})}return{torso:x,skull:M,arms:E,legs:A,suit:u}}function vi(i,t,e,n,s=!1,o=null){const r=new he,a=36,c=(e.length-1)*4,l=new yi(e.map(([f,d,u])=>k(f,d,u)),!1,"catmullrom"),h=new yi(e.map(([,,,f])=>k(f)),!1,"catmullrom");for(let f=0;f<=c;f++){const d=f/c,{x:u,y:p,z:x}=l.getPoint(d),m=h.getPoint(d).x;for(let g=0;g<=a;g++){const _=g/a,v=pe*_,y=-Math.cos(v),S=x*Math.sin(v),w=p+m*y,M=s?k(S,u,w):k(S,w,u),b=r.points.length/3;r.vertex(M,n(M,y,d),_,d),f&&g&&r.indices.push(b-a-2,b-a-1,b,b-a-2,b,b-1)}}return r.build(i,t,{map:o,roughness:.86})}function bu(i,t,e=!1){const n=new he;for(let s=0;s<=18;s++){const o=s/18,r=Math.sin(o*Math.PI);for(let a=0;a<=16;a++){const c=a/8-1,l=c*c,h=n.points.length/3,f=c*(1-.99*o)**.69,d=e?k(t*(.028+.058*o+f*(.072+.073*r)),.05*r-.203*o+.036*l*r,.02+.164*Math.sin(o*1.95)+.044*r*(1-l)):k(t*(.012*o+f*(.058+.019*r)),.128*o-.021*l*(1-o),.009-.026*o+.033*l*(1-o)+.012*r),u=e?oe(4274488,.74+.38*r-.28*l).lerp(oe(9920337,1),l**4*.53+o**8*.4):oe(6894624,.45+1.7*o).lerp(oe(15117670,1),Math.min(1,l**2*1.55+o**10));n.vertex(d,u,a/16,o),a&&s&&n.indices.push(h-18,h-17,h,h-18,h,h-1)}}return n.build(i,"ear-fold",{roughness:.82})}function jh(i,t,e,n,s,o,r){const a=ee(o);for(let c=0;c<n;c++){const l=a()*2-1,h=a()*pe,f=Math.sqrt(1-l*l),d=k(f*Math.sin(h),l,f*Math.cos(h)),u=d.clone().multiply(e).add(t),p=r(d);if(!p)continue;const x=k(.32*a()-.16,-.48,-.87),m=x.clone().cross(d).normalize(),g=u.clone().addScaledVector(d,s*(.3+.55*a())).addScaledVector(x,s*.66),_=u.addScaledVector(d,-s*.32),v=i.points.length/3;for(const y of[-1,1])i.vertex(_.clone().addScaledVector(m,y*s*.32),p,0,0);i.vertex(g,p.clone().multiplyScalar(1.1+.4*a()),.5,1),i.indices.push(v,v+1,v+2)}}const ns=15653552,ko=2365714;function N_(i,t){const{frame:e,oval3:n,line:s,block:o}=t,r=pr.father,a=pr.dog,c=e(i,"father",r.x,0,r.z,r.rot*Math.PI/180),l=mr(c,t,"father",r.height,.873);o(c,.19);for(const M of[-1,1])t.shade(c,M*.139,.04,.25,.43);for(const[M,b]of[-1,1].entries())l.legs[M](k(b*.139,.048,b*.032));n(c,13947853,.146,.829,.088,.018,.008,.004).rotation.z=.3,l.skull.rotation.set(.389,-.884,-.086,"YXZ");const h=e(i,"dog",a.x,0,a.z,a.rot*Math.PI/180);h.scale.setScalar(a.scale),o(h,.172),t.shade(h,0,.02,.81,1.04),t.shade(h,0,-.036,.57,.61);for(const M of[-1,1])t.shade(h,.071*M,.195,.18,.29);const f=Se("#f3e5cb",(M,b)=>{for(let E=0;E<12500;E++){const A=b()*512,T=b()*512;jt(M,E%2?"#61351236":"#fffbeb9a",1,[[A,T],[A+3*Math.sin(A*.08),T+7]])}}).map,d=M=>oe(13009468,1.15+.18*M);vi(h,"dog-chest",[[.015,-.076,.012,.015],[.05,-.076,.103,.132],[.16,-.065,.143,.176],[.29,-.018,.129,.159],[.392,.021,.148,.173],[.484,.064,.126,.128],[.554,.077,.093,.102],[.587,.082,.065,.066]],(M,b)=>d(b).lerp(oe(ns,1.19),Te.smoothstep(b,.62,.9)),!0,f);const u=[],p=[];for(const M of[-1,1]){const b=vi(h,"haunch",[[.009,-.084,.015,.018],[.044,-.081,.074,.115],[.118,-.05,.09,.157],[.184,-.034,.083,.138],[.264,-.066,.055,.068],[.292,-.075,.004,.004]],(A,T)=>d(T).multiplyScalar(.88),!0,f);b.position.x=M*.099,n(h,12023605,M*.12,.067,.002,.047,.053,.155),n(h,ns,M*.119,.041,.119,.048,.039,.086);const E=vi(h,"foreleg",[[.024,.173,.031,.035],[.084,.16,.031,.039],[.194,.138,.034,.039],[.255,.115,.041,.05],[.349,.094,.061,.081],[.406,.084,.05,.061],[.457,.078,.012,.022]],(A,T)=>d(T).lerp(oe(ns,1.15),1-Te.smoothstep(A.y,.087,.139)),!0,f);E.position.x=M*.074,n(h,ns,M*.073,.029,.199,.047,.029,.079);for(let A=-1;A<=1;A++)n(h,16115652,M*.073+A*.023,.025,.251,.016,.019,.031)}const x=vi(h,"throat",[[0,0,.086,.092],[.23,0,.132,.129],[.64,0,.119,.124],[1,0,.082,.086]],(M,b)=>d(b).lerp(oe(ns,1.17),Te.smoothstep(b,.6,.91)),!0,f),m=e(h,"dog-head",0,.652,.111);vi(m,"dog-profile",[[-.13,.003,.005,.005],[-.103,.006,.079,.087],[-.048,.003,.116,.122],[.014,0,.122,.121],[.073,-.008,.105,.091],[.102,-.018,.077,.056],[.139,-.024,.061,.041],[.178,-.028,.052,.04],[.202,-.028,.033,.026],[.206,-.028,.002,.002]],(M,b)=>d(b).lerp(oe(ns,1.16),Te.smoothstep(M.z-.072*b,.087,.164)),!1,f),n(m,ko,0,-.017,.198,.036,.026,.023);for(const M of[-1,1]){n(m,1052177,M*.021,-.013,.215,.008,.006,.006),n(m,16045216,M*.027,-.048,.15,.033,.02,.04);for(let b=0;b<3;b++)n(m,8544320,M*(.038+b*.008),-.039-b*.005,.194-.008*b,.0019);for(let b=0;b<3;b++){const E=.045+b*.005;s(m,10189134,46e-5,[M*E,-.044-b*.005,.18-b*.007],[M*(E+.032),-.048-b*.006,.186-b*.011],[M*(E+.059),-.058-b*.008,.179-b*.014])}n(m,14129739,M*.054,.056,.075,.023,.011,.017)}s(m,ko,.002,[0,-.028,.212],[0,-.054,.2],[0,-.067,.186]);const g=e(m,"pant",0,-.066,.062);n(g,ns,0,-.006,.055,.058,.027,.086),n(g,ko,0,.01,.066,.052,.016,.078),n(g,13001057,0,.008,.115,.031,.012,.057),s(g,10698050,.0014,[0,.019,.102],[0,.02,.123],[0,.016,.146]);for(const M of[-1,1]){const b=e(m,"dog-ear",M*.072,.089,-.031);b.rotation.z=-M*.31,bu(b,M),b.rotation.y=M*.34,u.push(b);const E=e(m,"dog-eye",M*.057,.034,.091);n(E,5714973,0,0,0,.02,.016,.012),n(E,ko,0,0,.006,.013,.012,.009),n(E,16774350,-.004,.006,.015,.003),E.rotation.y=M*.48,s(E,ko,.0025,[-.021,0,.001],[0,.015,.004],[.021,0,.001]),p.push(E)}const _=e(h,"wag",0,.127,-.152),v=new he,y=new yi([k(),k(0,.054,-.108),k(.01,.171,-.194),k(.018,.254,-.166),k(.014,.27,-.109),k(.009,.253,-.067),k(0,.204,-.045)]).getPoints(36);v.tube(y,y.map((M,b)=>.037+.014*Math.sin(Math.PI*b/36)-.036*(b/36)**5),M=>oe(12812598,1).lerp(oe(ns,1),Te.smoothstep(M,21,29)),14),v.build(_,"tail-coat",{map:f});let S=-5,w=0;return{get nuzzle(){return w},pet(M){S=M},targets(M,b){M.x<=gt.rect.x1&&M.z>=gt.rect.z0&&M.z<=gt.rect.z1||b("pet","摸摸大黄",m.getWorldPosition(k()),2.25)},update(M,b){const E=M-S,A=b?0:M,T=Te.smoothstep(E,0,.36)*(1-Te.smoothstep(E,3.2,4.15)),C=T*(.5-.5*Math.cos(E*6.4));w=.6*T+.4*C,m.position.set(-.066+.03*T,.648+.005*Math.sin(3*A)-.087*T-.031*C,.123+.043*C),m.rotation.set(-.59+.53*T+.16*C,-.18-.016*T,.09*C),x.position.set(0,.402,.045);const L=m.position.clone().sub(x.position);return x.scale.y=L.length(),x.quaternion.setFromUnitVectors(k(0,1),L.normalize()),g.rotation.x=.28+.104*Math.sin(8*A)-.19*T,p.forEach(D=>D.scale.y=1-.91*Math.max(T,Te.smoothstep(Math.cos(A*1.6+2),.984,1))),u.forEach((D,N)=>D.rotation.x=-.08-1.22*T-.17*(1-T)*Math.max(0,Math.sin(2*A+N))**36),_.rotation.y=.49*Math.sin(5*A)+T*.74*Math.sin(E*11),l.torso.rotation.set(.148+.145*T,-.053-.046*C,.098+.082*T),l.arms[0](c.worldToLocal(m.localToWorld(k(0,.121,.006))),k(-.61,-.23,-1),.16+.19*T+.59*C),l.arms[1](k(.143,.8,.04),k(.62,.04,-1)),E<4.2}}}function U_(i,t){const e=pr.mother,{frame:n,box:s,oval3:o,drum:r,ring:a}=t,c=n(i,"mother",e.x,0,e.z,e.rot*Math.PI/180),l=mr(c,t,"mother",e.height,.402);t.block(c,.239),s(c,"wood",0,.286,0,.413,.037,.26);for(const[v,y]of[-1,1].entries())s(c,"wood",y*.148,.14,0,.037,.28,.201),l.legs[v](k(.342*y,.05,.31),null,k(y*.283,.432,.237));const h=n(c,"washtub",0,0,.733);t.block(h,.408),t.shade(h,0,0,1.12,1.12),t.shade(c,0,.11,1.05,.79),t.shade(c,.64,.13,.53,.44);const f=t.pot(h,11514287,0,0,0,[[0,0],[.309,0],[.334,.023],[.398,.196],[.387,.202],[.324,.032],[0,.012]]);f.material=f.material.clone(),f.material.roughness=.27,a(h,12896199,0,.201,0,.399,.013).rotation.x=Math.PI/2;const d=r(h,9805728,0,.144,0,.365,.365,.011,64);d.material=d.material.clone(),d.material.roughness=.16;const u=[0,1,2].map(()=>{const v=a(h,14282215,0,.151,.012,.26,.002);return v.rotation.x=-Math.PI/2,v.material=v.material.clone(),v.material.transparent=!0,v.material.depthWrite=!1,v.userData.skipAO=!0,v.castShadow=!1,v}),p=n(c,"washboard",0,.317,.533);p.rotation.x=.716,s(p,"wood",0,0,0,.311,.034,.546,16768408);for(let v=-10;v<=10;v++)s(p,"wood",0,.02,.022*v,.267,.013,.012,16772514);for(const v of[-1,1])s(p,"wood",v*.148,.024,0,.017,.017,.52);const x=n(p,"laundry",0,.049,0),m=Se("#ccbda0",(v,y)=>{for(let S=0;S<512;S+=3)ft(v,"#fff8de4c",S,0,1,512),ft(v,"#725b472f",0,S,512,1);for(const S of[20,27,474,481])ft(v,"#728e96",0,S,512,3);for(const S of[-1,1]){const w=256+S*130;Yt(v,w,261,91,"#42251491");for(let M=-1.5;M<2;M++)Yt(v,w+M*31-S*12,349,49,"#57321769"),Yt(v,w+M*31-S*19,401,33,"#55301d65")}for(let S=0;S<1500;S++)ft(v,"#72584938",y()*512,y()*512,2,1)},.78);t.cloth(x,m,(v,y)=>{const S=2*v-1,w=2*y-1,M=15*S+1.1*Math.sin(4*w+5*S),b=.007*Math.cos(M)+.003*Math.sin(31*S-2*w),E=Math.exp(-((Math.abs(S)-.5)**2)/.072),A=.024+b*(1-.64*E)-.003*E+.005*Math.sin(6*w+4*S);return[.146*S*(1+.04*Math.sin(5*w+S)),A-.041*(S**14+w**12),.124*w+.009*Math.sin(9*S+w)]},56,28).name="wet-linen";const g=ee(64),_=new he;for(let v=0;v<126;v++){const y=g()*pe,S=.256+.087*g(),w=.006+g()*.015;_.oval(k(S*Math.cos(y),.155,S*Math.sin(y)),w,w*.61,w,15657433,6)}_.build(h,"suds",{roughness:.25});for(const[v,y]of[2507122,7938859,14272146].entries()){const S=1.05+v*2.02,w=t.paint(y).clone();w.roughness=.93;const M=(b,E,A,T,C,L,D,N)=>{const H=t.cloth(b,w,(z,K)=>{const W=z*pe,X=K*Math.PI,it=(1+.091*Math.sin(7*W+3*X)+.07*Math.cos(13*W-4*X))*Math.sin(X);return[C*it*Math.cos(W),L*Math.cos(X)+.01*it*Math.cos(5*W+2*X),D*it*Math.sin(W)+.014*Math.sin(X*4)]},44,20);H.position.set(E,A,T),H.rotation.y=N};M(h,.245*Math.sin(S),.15,.245*Math.cos(S),.1,.064,.107,v),M(c,.62,.046+v*.073,.147-.036*v,.144,.055,.157,.5*v)}return l.skull.rotation.set(-.014,-.133,.055),v=>{const y=.115*Math.cos(5.8*v);x.position.z=y,u.forEach((S,w)=>{const M=(v*1.846+w/3)%1;S.scale.setScalar(.39+.91*M),S.material.opacity=.69*Math.sin(M*Math.PI)}),l.torso.rotation.x=.615+y*.8;for(const[S,w]of[-1,1].entries()){const M=k(w*.074,.086,y).applyEuler(p.rotation).add(p.position);l.arms[S](M,k(w*.8,.17,-.6),.44+.36*Math.sin(5.8*v+w*.23))}}}function z_(i,t){const e=pr.girl,{frame:n,oval3:s,line:o}=t,r=n(i.getObjectByName("kitchen"),"girl",e.x,gt.floor,e.z,e.rot*Math.PI/180),a=mr(r,t,"girl",e.height,.323),c=a.suit.clone();c.map=a.suit.map.clone(),c.map.repeat.set(1.65,1);const l=t.cloth(r,c,(f,d)=>{const u=pe*f,p=Math.max(0,Math.sin(u)),x=Math.sin(Math.min(1,d*1.57)*Math.PI/2),m=.007*Math.sin(12*u+1.2*d)*x,g=Math.sin(d*Math.PI/2),_=.105+.14*x+m+.024*Math.max(0,-Math.sin(u))*x;return[(.135+.062*x+m)*Math.cos(u),.452-(.185-.014*p)*d**2.8-.047*g*(1-p)+.009*Math.cos(8*u)*d,.052+.115*x+_*Math.sin(u)-.008*d**4]},72,24);l.name="floral-skirt";for(const[f,d]of[-1,1].entries())a.legs[f](k(.092*d,.051,.302),null,k(d*.107,.343,.291)),s(a.torso,a.suit,d*.134,.378,0,.071,.074,.067);t.shade(r,0,.14,.64,.85),a.skull.rotation.set(.21,-.225,.022);const h=n(r,"fire-poker",0,0,0);o(h,8540209,.014,[0,0,-.082],[.035,-.027,.199],[.082,-.063,.419]);for(let f=0;f<4;f++)o(r,7095331,.017,[-.213-.024*f,.023,.05],[-.23-.026*f,.029,.23],[-.239-.018*f,.03,.39+.03*Math.sin(f)]);return f=>{const d=Math.max(0,Math.cos(1.57*f-2.1))**5;a.torso.rotation.x=.318+.136*d,a.arms[1](k(.111,.45,.264)),h.position.set(-.145,.465,.328+.119*d),a.arms[0](h.position)}}function O_(i,t){const e=i.getObjectByName("swing"),n=e.getObjectByName("swing-pivot"),{rider:s,pusher:o}=pr.boys,r=Vi.seatHeight-Vi.branchFrom+kn.seat.thickness/2,a=t.frame(n,"rider",0,r,0,Math.PI),c=mr(a,t,"rider",s.height,.07),l=t.frame(e,"pusher",Vi.hang,0,o.behind,Math.PI),h=mr(l,t,"pusher",o.height,.65);t.block(a,.175,0,!0),t.block(l,.159,0,!0),t.shade(l,0,0,.67,.59);for(const[f,d]of[-1,1].entries())h.legs[f](k(d*.117,.048,d*.105));return h.skull.rotation.set(-.038,-.115,-.06),c.skull.rotation.set(-.027,-.335,.048),()=>{const f=n.rotation.x,d=Math.max(0,Math.min(1,.56-f*10)),u=d*d*(3-2*d),p=Math.max(0,-Math.sin(f)*1.21-.17);l.position.z=o.behind+p,h.torso.rotation.set(.124+.36*u-.2*p,.092*(1-u),-.032),c.torso.rotation.set(-.075+.23*f,.064,.028);for(const[x,m]of[-1,1].entries()){c.arms[x](k(m*Vi.ropeGap/2,.417+.028*m,0),k(.38*m,-1,.24));const g=.38+f*.94+m*.116;c.legs[x](k(m*.091,-.222+.249*(1-Math.cos(g)),.246+.249*Math.sin(g)),null,k(m*.079,.026,.246));const _=l.worldToLocal(a.localToWorld(k(m*.089,.288,-.082))),v=k(m*.142,.696+m*.038,.235+m*.026).lerp(_,u);h.arms[x](v,k(m*.58,-1,-.12),.82*(1-u))}}}function F_(i,t){const e=i.getObjectByName("pigpen"),{frame:n,oval3:s,line:o,drum:r}=t,a=ee(422),c=new he,l=e.getObjectByName("trough");t.box(l,10126171,0,.115,0,.242,.025,.597);for(let u=0;u<220;u++){const p=5.42+a()*1.57,x=3.61+a()*1.85,m=p>qi.shed.x0?.039:.017;u%4===0&&m<.02?c.oval(k(p,m,x),.021,.002,.03,3613724):c.tube([k(p,m,x),k(p+.111*a()-.05,m+.004,x+a()*.11-.05)],.0028,u%3?13211219:9793860,3)}c.build(e,"pig-straw");for(const[u,p]of[[5.61,4.22],[5.84,4.55],[5.69,3.79]]){const x=s(e,5784633,u,.016,p,.185,.004,.114);x.material=x.material.clone(),x.material.roughness=.12}const h=Se("#332e2c",(u,p)=>{for(let x=0;x<4700;x++){const m=p()*512,g=p()*512;jt(u,x%3?"#0f0d0a83":"#7a6e6273",1,[[m,g],[m+4,g+7]])}}),f=Se("#382f2a",(u,p)=>{for(let x=0;x<240;x++)Mt(u,"#674a30b7",p()*512,514-265*p(),p()*18,p()*27)}),d=qi.pigs.map(({x:u,z:p,rot:x,pose:m})=>{const g=m==="lie",_=n(e,"pig-"+m,u,0,p,x*Math.PI/180),v=g?.266:.443,y=(A,T)=>oe(16775415,1.2+.47*T),S=vi(_,"pig-back",[[-.495,0,.01,.01],[-.457,.002,.124,.136],[-.318,.003,.214,.224],[-.114,0,.247,.258],[.068,-.014,.253,.264],[.234,-.004,.222,.224],[.346,.004,.175,.183],[.41,0,.082,.096],[.428,0,.002,.002]],y,!1,h.map);S.position.y=v;for(const A of[-1,1])for(const T of[-1,1]){const C=s(_,h,A*.132,v-.083,T*.261,.114,.195,.149),L=s(_,f,A*.144,g?.097:.182,T*.285,.071,g?.065:.168,g?.153:.078);g&&(C.rotation.x=-T*.59);for(const D of[-1,1])s(_,3287848,L.position.x+.032*D,.061,L.position.z+(g?.131:.025),.029,.042,.077).rotation.y=D*.09}const w=n(_,"snout-"+m,0,v+.009,.311);vi(w,"pig-face",[[-.117,0,.08,.096],[-.024,0,.179,.184],[.063,-.006,.19,.2],[.143,-.017,.175,.17],[.214,-.041,.131,.127],[.267,-.048,.099,.099],[.32,-.043,.079,.077],[.355,-.036,.073,.066]],y,!1,h.map);for(let A=0;A<3;A++){const T=.196+A*.023,C=.104-A*.02;o(w,4997434,.0045,[-.081,C-.028,T],[0,C,T+.005],[.081,C-.028,T])}s(w,10777450,0,-.036,.354,.085,.066,.027),o(w,2563613,.005,[-.074,-.081,.301],[0,-.118,.324],[.074,-.081,.301]);const M=[];for(const A of[-1,1]){s(w,8410445,A*.032,-.034,.376,.019,.028,.007),s(w,2431256,A*.032,-.034,.38,.013,.022,.006),s(w,1314316,A*.127,.025,.167,.012);const T=n(w,"floppy-ear",A*.105,.119,.034);bu(T,A,!0),M.push(T)}const b=n(_,"curled-tail",0,v+.095,-.431),E=Array.from({length:23},(A,T)=>[.044*Math.sin(T*pe/13),.044*(1-Math.cos(T*pe/13)),-T*.006]);return o(b,4863281,.011,...E),A=>{w.rotation.x=g?.102:.54+.114*Math.sin(3*A),w.rotation.y=g?-.11:.065*Math.sin(A*1.45),b.rotation.z=g?0:Math.sin(A*6)*.82,g&&(S.scale.y=.985+.027*Math.sin(A*2.1),M[0].rotation.x=-.58*Math.max(0,Math.sin(A*1.26))**28)}});return u=>d.forEach(p=>p(u))}const zc=14852147,Qh=12918548,B_=1195586;function wu(i,t,e){const n=[];for(const s of[-1,1]){const o=t.frame(i,"bird-foot",s*.043*e,0,0);o.scale.setScalar(e),t.drum(o,zc,0,.07,0,.014,.009,.134,10);const r=new he;for(let a=-1;a<2;a++)r.tube([k(0,.012,0),k(a*.032,.007,.057)],[.007,.002],zc,5);r.build(o,"claws"),n.push(o)}return n}function $o(i,t,e,n,s=!1){const o=new yi(t),r=(t.length-1)*5,a=o.getPoints(r),c=s?k(t[0].x,0,t[0].z-.027).normalize():k(Math.sign(t[0].x),0,0);for(let l=0;l<=r;l++){const h=Math.min(Math.floor(l/5),e.length-2),f=Te.lerp(e[h],e[h+1],l/5-h),d=a[Math.min(l+1,r)].clone().sub(a[Math.max(0,l-1)]).cross(c).normalize();for(const u of[-1,-.09,0,.09,1]){const p=i.points.length/3,x=a[l].clone().addScaledVector(d,u*f).addScaledVector(c,f*(.44-.72*Math.abs(u))),m=(u===0?1.56:u<0?.79:1.08)*(.57+.59*Math.sin(Math.PI*l/r));i.vertex(x,oe(n,m),u*.5+.5,l/r),l&&u!==-1&&i.indices.push(p-6,p-5,p,p-6,p,p-1)}}}function k_(){const i=ue(128,256),t=ee(792);ft(i,"#f7eee2");for(const e of[-1,1])for(let n=0;n<195;n++){const s=t()*290;jt(i,n%3?"#42231738":"#fffff79f",1+t(),[[64,s],[64+e*32,s-9],[64+e*64,s-20-t()*8]])}return jt(i,"#fffcea",4,[[64,0],[64,256]]),Je(i)}function H_(i,t){const e=k_(),{frame:n,oval3:s,drum:o}=t,r=pu.rooster,a=n(i,"rooster",r.x,r.y,r.z,r.rot*Math.PI/180);wu(a,t,1),vi(a,"breast",[[-.23,.321,.002,.002],[-.171,.286,.073,.085],[-.092,.247,.109,.116],[.012,.233,.118,.127],[.107,.239,.103,.107],[.166,.26,.071,.078],[.19,.284,.008,.011]],(m,g)=>oe(2762020,1+g*.28)),s(a,8465172,0,.297,-.039,.116,.093,.165);const c=new he,l=new he;for(const m of[-1,1]){s(a,7678227,.084*m,.267,-.037,.047,.087,.137).rotation.x=-.21,s(a,2695972,m*.047,.142,-.016,.032,.055,.051);for(let g=0;g<8;g++){const _=.307-g*.014;$o(c,[k(m*.112,_,.013),k(m*.139,_-.01,-.079),k(m*.121,_-.04,-.181+g*.006)],[.009,.015,.002],g>4?B_:g%2?10826773:13919007)}for(let g=0;g<3;g++)for(let _=0;_<7;_++){const v=.352-_*.018-g*.007,y=.078-g*.04,S=m*(.118+.024*Math.sin((_+1)*.39));$o(c,[k(S*.85,v,y),k(S+.005*m,v-.021,y-.042),k(S*1.01,v-.045,y-.082)],[.006,.019,.002],g===2?8791823:_%2?11221779:12800795)}for(let g=0;g<7;g++){const _=m*(.016+g*.009),v=.589-g*.033+.012*Math.cos(3*g+m),y=-.359+g*.011+.021*Math.sin(3*g+m);$o(l,[k(_,.31,-.105),k(_,.41-g*.021,-.192),k(_*1.33,v-.039,y+.094),k(_*1.42,v,y),k(_*1.52,v-.021,y-.08),k(_*1.6,v-.122,y-.139)],[.011,.02,.021,.016,.011,.001],g%2?1397074:1587784)}}c.build(a,"coverts",{map:e});const h=l.build(a,"sickle-feathers",{map:e,roughness:.29});h.geometry.translate(0,-.31,.105),h.position.set(0,.31,-.105);const f=n(a,"hackles",0,.301,.093);s(f,14190871,0,.058,.016,.074,.136,.075);const d=new he;for(let m=0;m<32;m++){const g=pe*m/32,_=Math.sin(g),v=Math.cos(g);$o(d,[k(.049*_,.149,.027+.05*v),k(.088*_,.082,.016+.087*v),k(.102*_,.01,.117*v),k(.113*_,-.051+.016*Math.sin(g*13),.117*v-.02)],[.007,.014,.013,.001],m%3?14915618:12937494,!0)}d.build(f,"golden-cape",{map:e});const u=n(f,"rooster-head",0,.182,.038);s(u,14062881,0,0,0,.058,.067,.067);const p=new he;for(let m=0;m<7;m++){const g=.048-m*.018,_=.082+Math.sin(m*.53)*.03;p.tube([k(0,.036,g*.78),k(0,.064,g),k(.003,_-.008,g-.011),k(.006,_,g-.014)],[.015,.014,.006,.001],v=>oe(Qh,.71+v*.25),10)}p.build(u,"comb");for(const m of[-1,1])s(u,Qh,m*.018,-.061,.048,.018,.051,.024),s(u,16774107,m*.054,-.014,-.01,.008,.018,.011),s(u,12268060,m*.045,.006,.031,.013,.021,.022),s(u,15242017,m*.057,.011,.031,.005,.011,.011),s(u,1774864,m*.06,.011,.031,.006),s(u,16771276,m*.065,.014,.033,.003);o(u,zc,0,0,.081,.002,.023,.059,12).rotation.x=Math.PI/2;const x=o(u,12875803,0,-.017,.08,.002,.015,.052,12);return m=>{const g=Math.max(0,Math.sin(.57*m-1.42))**9,_=Math.max(0,Math.cos(.51*m-1.39))**12;return h.rotation.x=.028*Math.sin(2.1*m)-.086*_,f.rotation.x=.09-g*.92-_*.31,f.scale.y=1+_*.37,u.rotation.y=.56*Math.sin(m*1.54)+g*2.38,u.rotation.x=g*.61-_*.26,x.rotation.x=Math.PI/2+_*.5,x.position.y=-.017-_*.011,_}}function G_(i,t,e,n){const s=t.frame(i,"chick",e.x,0,e.z),o=n===1||n===7,r=o?14326341:[16768121,16237396,16764779][n%3],a=wu(s,t,.354);t.shade(s,0,0,.164,.18);const c=t.frame(s,"peck",0,.073,.022);s.userData.striped=o;function l(d,u){const p=o&&u>.45&&(Math.abs(d)<.006||Math.abs(Math.abs(d)-.021)<.004);return oe(p?7815460:r,.92+.16*u).lerp(oe(16772028,1),Te.smoothstep(-u,.03,.89))}vi(s,"chick-body",[[-.066,.082,.002,.002],[-.051,.073,.021,.018],[-.026,.062,.038,.033],[.003,.062,.044,.04],[.033,.064,.036,.034],[.052,.067,.017,.02],[.055,.066,.001,.002]],(d,u)=>l(d.x,u)),vi(c,"chick-face",[[-.021,.035,.002,.002],[-.008,.035,.029,.031],[.016,.034,.036,.037],[.039,.033,.03,.029],[.053,.029,.013,.015],[.055,.028,.001,.001]],(d,u)=>l(d.x,u));const h=new he,f=new he;jh(h,k(0,.062,0),k(.044,.04,.052),950,.004,29+n,d=>l(d.x*.044,d.y)),jh(f,k(0,.034,.016),k(.036,.037,.038),660,.003,51+n,d=>d.z>.54?null:l(d.x*.036,d.y));for(const d of[-1,1]){t.oval3(c,2234382,d*.028,.04,.04,.0056),t.oval3(c,16775395,d*.031,.042,.044,.00145),t.oval3(s,r,d*.033,.065,-.01,.014,.02,.036);for(let u=0;u<5;u++){const p=.082-.007*u;$o(h,[k(d*.035,p,.01),k(d*(.041+.006*Math.sin(u*.8)),p,-.014),k(d*.03,p+.007,-.054+.003*u)],[.002,.007,5e-4],o?12220721:16768906)}}return h.build(s,"down"),f.build(c,"fluff"),t.drum(c,15237921,0,.025,.058,.001,.011,.021,9).rotation.x=Math.PI/2,d=>{const u=d*.32+n*.71,p=Math.floor(u),x=u-p,m=Math.min(1,x*1.88),g=Math.sin(Math.PI*m),_=p*2.06+n+m*2.06;s.position.set(e.x+.14*Math.sin(_),0,e.z+.14*Math.cos(_)),s.rotation.y=_+Math.PI/2+.32*Math.sin(u*10),c.rotation.x=m===1?1.41*Math.sin((x-.532)*13.42)**2:.1,c.rotation.z=.12*Math.sin(u*8)*(1-g),c.position.y=.073+.004*g*Math.sin(m*48),a.forEach((v,y)=>{const S=m*24+Math.PI*y;v.position.y=.012*g*Math.max(0,Math.sin(S)),v.position.z=-.016*g*Math.cos(S)})}}function V_(i,t){const e=H_(i.getObjectByName("wall-east"),t),n=pu.chicks.map((s,o)=>G_(i,t,s,o));return s=>(n.forEach(o=>o(s)),e(s))}function W_(i,t){const e=D_(t),n=e.frame(i,"family",0,0,0),s=N_(n,e),o=U_(n,e),r=z_(i,e),a=O_(i,e),c=F_(i,e),l=V_(i,e),h=g_(i);let f=0;function d(u,p){const x=p?0:u;o(x),r(x),a(),c(x),f=l(x);const m=s.update(u,p);return h(x,p,s.nuzzle),m}return d(0,!0),{update:d,get crow(){return f},pet:s.pet,targets:s.targets}}const Eu=1522019,Tu=12039853;function Au(i){for(const t of[121,377])for(let e=0;e<6;e++){const n=43+85*e;Mt(i,"#226b57",n-20,t+12,14,6,-.36),Mt(i,"#448559",n+16,t+16,13,7,.5),Gn(i,n,t,10,"#ae182c"),Gn(i,n+20,t-14,5,"#d43833")}}function tf(i,t,e){const n=t.pot(i,0,0,0,0,[[0,0],[.66,0],[.72,.08],[.96,.49],[1,.55],[.95,.55],[.67,.09],[0,.09]]);n.scale.setScalar(e),n.material=Se("#f7f2df",Au,.23),t.ring(i,Eu,0,.55*e,0,e,e*.038).rotation.x=Math.PI/2,t.drum(i,0,0,.093*e,0,e*.6,e*.6,.004,40).material=Se("#f7f2df",s=>{for(let o=0;o<6;o++)Mt(s,"#28704e",256+135*Math.cos(o),256+132*Math.sin(o),67,26,o+.45);Gn(s,260,268,65,"#a92b2d"),Gn(s,159,156,32,"#ca4439")},.27)}function X_(i,t){const n=t.pot(i,11150873,0,0,0,[[.066,0],[.075,.02],[.074,.269],[.064,.289],[.054,.306]]);n.material=Se("#a92119",(o,r)=>{for(let a=0;a<68;a++)Mt(o,"#48372e91",512*r(),512*r(),1+3*r(),3*r());for(const a of[36,206,376]){jt(o,"#e3bc6c",5,[[a,389],[a+88,221],[a+41,105]]);for(let c=0;c<6;c++)Mt(o,"#ddb25f",a+45+26*Math.sin(c*2.6),195+c*22,26,6,c%2?.45:-.45);Gn(o,a+62,157,21,"#f3ce93")}},.29);const s=t.pot(i,Tu,0,.292,0,[[.072,0],[.053,.026],[.046,.072],[.04,.078],[0,.078]]);s.material=s.material.clone(),s.material.roughness=.25;for(const o of[.014,.273,.296])t.ring(i,5785404,0,o,0,.073,.004).rotation.x=Math.PI/2;t.line(i,ze,.008,[-.07,.24,0],[-.113,.225,0],[-.117,.117,0],[-.072,.106,0]),t.line(i,4732977,.003,[0,.26,-.075],[.09,.3,-.05],[.096,.27,.04],[0,.26,.075])}function Ru(i,t,e){const n=t.pot(i,0,0,0,0,[[.62,0],[.76,.09],[.96,.81],[1,1.57],[.91,1.96],[.72,2.1],[.71,2.2],[.79,2.25],[0,2.25]]);n.scale.setScalar(e),n.material=Se("#45291b",(s,o)=>{ft(s,"#2a2624",0,0,512,201);for(let r=0;r<95;r++)Mt(s,"#74451966",o()*512,201,1+o()*6,o()*44)},.17),t.cloth(i,Se("#c5af89",s=>{for(let o=0;o<512;o+=7)ft(s,"#68564233",o,0,2,512)}),(s,o)=>{const r=s*2*Math.PI,a=Math.sin(13*r)+.45*Math.sin(23*r),c=(Math.min(1,o*1.7)*.81+Math.max(0,o-.68)*(.94+.11*a))*e,l=(2.4-o*.12-Math.max(o-.57,0)*(1.22+.09*a+.11*Math.cos(r*4)))*e;return[c*Math.cos(r),l,c*Math.sin(r)]},96,25);for(const s of[2.176,2.208])t.ring(i,8872252,0,s*e,0,.823*e,e*.023).rotation.x=Math.PI/2;for(const s of[-1,1])t.line(i,11108684,e*.018,[0,e*2.16,.84*e],[.12*s*e,e*1.93,.99*e],[.19*s*e,e*1.72,1.08*e])}function q_(i,t){const{frame:e,box:n,ring:s,solid:o,pot:r}=t,{x1:a,z0:c,z1:l,depth:h,height:f}=gt.shelf,d=l-c,u=e(i,"kitchen-shelf",a-h/2,0,(c+l)/2,-Math.PI/2);o(u,0,f/2,0,d,f,h);for(const y of[-1,1])for(const S of[-1,1])n(u,"wood",y*(d/2-.031),f/2,S*(h/2-.028),.046,f-.01,.047,12359283);for(const y of[.197,f]){for(const S of[-1,1])n(u,"wood",0,y-.044,S*(h/2-.038),d-.06,.055,.025,13211252);for(let S=-1;S<=1;S++)n(u,"plank",0,y-.013,S*h/3,d,.026,h/3-.003,15188896)}tf(e(u,"flower-basin",-.305,f,.004),t,.177),X_(e(u,"red-thermos",.025,f,-.078),t);const p=e(u,"enamel-mug",.095,f,.092);r(p,0,0,0,0,[[0,0],[.048,0],[.05,.107],[.046,.107],[.044,.007],[0,.007]]).material=Se("#fcf2d8",Au,.25),s(p,Eu,0,.107,0,.05,.004).rotation.x=Math.PI/2,s(p,bs,.056,.058,0,.032,.006),Ru(e(u,"small-jar",.337,f,-.026),t,.127);const x=e(u,"aluminium-pot",-.227,.197,0),m=r(x,Tu,0,0,0,[[.127,0],[.142,.025],[.142,.209],[.151,.219],[.134,.235],[.045,.251],[0,.251]]);m.material=m.material.clone(),m.material.roughness=.31;for(const y of[-1,1])s(x,5591371,.151*y,.162,0,.038,.007).rotation.y=Math.PI/2;s(x,7893610,0,.211,0,.146,.005).rotation.x=Math.PI/2,s(x,ze,0,.25,0,.023,.006),tf(e(u,"rice-bowl",.208,.197,.03),t,.083);const g=e(i,"flour-sack",gt.flourSack.x,0,gt.flourSack.z,Math.PI/2),_=r(g,0,0,0,0,[[.133,0],[.176,.023],[.191,.088],[.186,.153],[.17,.355],[.18,.456],[.153,.553],[.037,.638],[.03,.647],[.05,.687],[0,.687]]),v=_.geometry.attributes.position;for(let y=0;y<v.count;y++){const S=v.getX(y),w=v.getY(y),M=v.getZ(y);v.setXYZ(y,S*1.12+.01*Math.sin(w*15),w,M*(.94+.048*Math.cos(37*S+8*w))-.035*w)}_.geometry.computeVertexNormals(),_.material=Se("#e3ddcc",y=>{for(let S=0;S<512;S+=5)ft(y,"#786a5627",0,S,512,1),ft(y,"#63584a1e",S,0,1,512);y.font='bold 61px "Noto Serif CJK SC",serif',y.textAlign="center",y.fillStyle="#a23325",y.fillText("面粉",256,289),y.font="bold 31px serif",y.fillText("25公斤",256,337);for(const S of[211,357])ft(y,"#a23325",189,S,134,3)}),s(g,9723958,0,.641,-.022,.041,.005).rotation.x=Math.PI/2,Object.assign(_.userData,{solid:!0,radius:.205})}let Y_,na;function Z_(i,t){const e=globalThis.AudioContext||globalThis.webkitAudioContext;if(e)try{let o=function(r,a,c,l){const h=s.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(c,a+l*.16),h.gain.exponentialRampToValueAtTime(1e-4,a+l),r.connect(h).connect(s.destination)};var n=o;const s=Y_??=new e;if(s.state==="suspended"&&s.resume().catch(()=>{}),!na){na=s.createBuffer(1,s.sampleRate,s.sampleRate);const r=na.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1}for(const r of[0,1]){const a=s.currentTime+i+r*t/2,c=a+t/2-.042,l=s.createBufferSource(),h=s.createBiquadFilter();l.buffer=na,h.type="bandpass",h.frequency.setValueAtTime(r?490:270,a),h.frequency.linearRampToValueAtTime(r?860:510,c),l.connect(h),o(h,a,r?.84:.44,t*.54),l.start(a,0,t*.54);const f=s.createOscillator();f.frequency.setValueAtTime(r?275:206,c),f.frequency.exponentialRampToValueAtTime(93,c+.062),o(f,c,.105,.071),f.start(c),f.stop(c+.08)}}catch{}}const va=.86;function $_(){let i=-1/0,t=-1/0,e=0;return{pull(n){n>=t&&(e=Math.exp((t-n)*2.1),i=t=n);const s=t-n;return t+=va,s},sample(n){const s=n-i,o=n-t,r=o<0?s/va%1:0,a=Math.sin(r*Math.PI)**2,c=s>=va?1:e,l=o>=0?Math.exp(-o*2.1):c*(1-Te.smoothstep(r,0,.46))+Te.smoothstep(r,.5,.86)-.28*a;return{shift:a,heat:l,active:o<2.8}}}}function K_(i,t){const e=Ds([[.01,0],[.035,.14],[.032,.33],[.016,.65],[.007,.85],[0,1]]),n=[],s=e.attributes.position;for(let a=0;a<s.count;a++){const c=s.getY(a),l=new Qt(c<.36?16775078:c<.7?16753173:15480834);n.push(...l.multiplyScalar(c<.36?2:1.12).toArray()),s.setX(a,s.getX(a)+.019*Math.sin(c*6)*c)}e.setAttribute("color",new fe(n,3));const o=new Of({vertexColors:!0}),r=[];for(let a=0;a<9;a++){const c=t.part(i,e,o,(a-4)*.039,.282,-.055-a%3*.046);c.name="flame",c.castShadow=c.receiveShadow=!1,c.userData.skipAO=!0,r.push(c)}return r}function J_(i,t,e){const n=i.getObjectByName("stove"),s=i.getObjectByName("bellows-slide"),o=s.position.x,r=ee(471),a=$_(),c=new yo(16741406,0,1.85);c.name="firelight",c.position.set(0,.398,.106),n.add(c);const l=t.paint(4464918).clone();l.emissive.setHex(15020038);for(let d=0;d<44;d++){const u=t.drum(n,3220510,(d%8-3.5)*.048,.269+r()*.009,-.025-Math.floor(d/8)*.052,.02+r()*.012,.026,.029,7);u.rotation.z=r()-.5,d%3&&(u.material=l)}const h=K_(n,t);function f(d,u,p){const{heat:x,shift:m,active:g}=a.sample(d),_=u?0:d;return s.position.x=o+gt.bellows.stroke*m,c.intensity=(.43+x*1.12)*(1+.07*Math.sin(19*_)+.06*Math.sin(31*_)),l.emissiveIntensity=1.07+x*1.34,h.forEach((v,y)=>{const S=Math.sin(_*14+y*2.1);v.scale.y=(.149+x*.055)*(.86+.11*S+.09*Math.sin(22*_+y))*(1.13-.086*Math.abs(y-4)),v.rotation.z=S*.17,v.rotation.y=_*3+y}),g||p&&!u}return{update:f,pull(d){Z_(a.pull(d),va),e()},targets(d,u){if(!(d&&(d.x>gt.rect.x1-gt.wall||d.x<gt.rect.x0+gt.wall||d.z<gt.rect.z0+gt.wall||d.z>gt.rect.z1-gt.wall)))for(const p of[-.15,0,.15])u("bellows","拉风箱",s.localToWorld(new U(0,p,0)),1.84)}}}function Ia(i,t,e){const n=i.solid(t,0,.14,0,.01,.28,.01);n.userData.radius=e}function j_(i,t){const e=t.frame(i,"corn-basket",gt.cornBasket.x,0,gt.cornBasket.z),n=ee(411),s=new he;Ia(t,e,.22),t.drum(e,6635811,0,.138,0,.206,.165,.276,40);for(let r=0;r<23;r++){const a=[];for(let c=0;c<=160;c++){const l=c*pe/160,h=.17+.002*r+.004*Math.cos(l*20+r*Math.PI);a.push(k(h*Math.cos(l),.01+r*.012,h*Math.sin(l)))}s.tube(a,.0063,r%3?9921588:13079393,5)}for(let r=0;r<40;r++){const a=r*pe/40;s.tube([k(.17*Math.cos(a),0,.17*Math.sin(a)),k(.215*Math.cos(a),.287,.215*Math.sin(a))],.005,8803890)}s.build(e,"willow"),t.ring(e,8869166,0,.288,0,.216,.012).rotation.x=Math.PI/2;const o=Se("#a6590d",(r,a)=>{for(let c=0;c<14;c++)for(let l=0;l<25;l++){const h=18+c*512/14,f=10+l*512/25;Mt(r,a()<.45?"#ecac3a":"#ffc75c",h,f,17,9),Mt(r,"#ffe89ba0",h-4,f-2,8,4)}},.42);o.bumpMap=o.map,o.bumpScale=.003;for(let r=0;r<18;r++){const a=r*2.4,c=.038*Math.sqrt(r),l=t.pot(e,0,Math.cos(a)*c,.204+n()*.034,Math.sin(a)*c,[[.027,0],[.035,.05],[.034,.115],[.029,.161],[.022,.19],[0,.2]]);l.name="corn-cob",l.material=o,l.rotation.x=.39*Math.sin(a),l.rotation.z=-.39*Math.cos(a)}}function Q_(i,t){const{frame:e,ring:n,drum:s,box:o}=t,r=e(i,"pickle-crock",gt.crock.x,0,gt.crock.z);Ru(r,t,.202),Ia(t,r,.205);const a=Se("#34302c",d=>{for(let u=0;u<12;u++){const p=u*pe/8,x=u<8?174:80;Mt(d,"#676057",256+x*Math.cos(p),256+x*Math.sin(p),45),Mt(d,"#0d0b09",256+x*Math.cos(p),260+x*Math.sin(p),39)}});for(const[d,u,p]of[[0,0,5],[-.172,.027,3],[-.068,.167,2]]){const x=e(i,"coal-stack",gt.coal.x+d,0,gt.coal.z+u);Ia(t,x,.083);for(let m=0;m<p;m++)s(x,3552052,0,.058+.118*m,0,.079,.082,.116,36),s(x,0,0,.117+.118*m,0,.079,.079,.002,36).material=a}const c=gt.rect.z0+gt.wall,l=e(i,"bamboo-sieve",gt.sieve.x,gt.sieve.y,c+.059),h=e(i,"skimmer",gt.skimmer.x,gt.skimmer.y,c+.063),f=new he;for(let d=-20;d<=20;d++){const u=d*.011,p=Math.sqrt(.23**2-u*u);f.tube([k(u,-p,0),k(u,p,0)],.0046,11434050,4),f.tube([k(-p,u,.004),k(p,u,.004)],.0045,10315317,4)}f.build(l,"weave");for(let d=0;d<4;d++)n(l,8737065,0,0,d*.012,.23,.011);n(l,7229486,0,.235,0,.034,.004);for(let d=1;d<=10;d++)n(h,7827816,0,0,.037*(1-(d/10)**2),.011*d,.0026);for(let d=0;d<5;d++)o(h,6643020,0,0,.01,.0025,.217,.003).rotation.z=d*.628;s(h,6307111,0,.31,0,.012,.017,.406),n(h,5590341,0,.531,0,.019,.004);for(const[d,u]of[[l,.26],[h,.547]])s(d,4600618,0,u,-.025,.005,.005,.092).rotation.x=Math.PI/2}function tv(i,t){const e=ee(4311),n=t.frame(i,"split-logs",gt.fuel.x,0,gt.fuel.z);t.solid(n,0,.31,0,.74,.62,.66);for(let o=0;o<26;o++){const r=(o%6-2.5)*.112+.015*e(),a=.061+Math.floor(o/6)*.105,c=t.frame(n,"log",r,a,e()*.07-.035,.16*(e()-.5));c.rotation.z=e()*.36,c.rotation.x=.02-e()*.09;const l=.45+e()*.143;t.box(c,"wood",0,0,0,.097,.092,l,10713685),t.box(c,"plank",0,0,-l/2,.094,.088,.004,16767119)}const s=new he;for(let o=0;o<26;o++){const r=e()*.52-.26,a=e()*.21-.08,c=.61+e()*.79,l=k(r,.58*c,a),h=k(r+e()*.31-.155,c,a+.19+e()*.18);s.tube([k(r*.74,0,a-.02),l,h],[.024,.017,.007],o%2?6439977:9659445),s.tube([l,k(r+.08,c*.81,a+.09),k(r+.11+e()*.08,c*.95,a+.13*e())],[.011,.008,.003],7030057)}s.build(t.frame(n,"brushwood",.03,0,-.468),"branches"),t.solid(n,0,.4,-.48,.55,.8,.21)}function ev(i,t){const e=t.frame(i,"dried-peppers",gt.rect.x1-gt.wall-.072,gt.peppers.y,gt.peppers.z);e.userData.cutaway=!0;const n=new he;n.tube([k(0,0,0),k(0,-.56,0)],.004,9729351),n.tube([k(.07,0,0),k(-.01,0,0)],.006,5390645);for(let s=1;s<34;s++){const o=-.017*s,r=.05*Math.cos(s*2.4),a=.072*Math.sin(s*2.4);n.tube([k(0,o,0),k(r*.56,o-.015,a*.56)],.004,7364650),n.tube([k(r*.55,o-.015,a*.55),k(r*.9,o-.038,a*.96),k(r,o-.075,a),k(.67*r,o-.124,.71*a)],[.008,.015,.011,.001],s%3?10557965:13382688)}n.build(e,"chillies")}function nv(i,t,e){const n=Ja(t),s=i.getObjectByName("interior-anchor-kitchen"),o=n.frame(s,"kitchen-interior",-s.position.x,0,-s.position.z);q_(o,n),Q_(o,n),j_(o,n),ev(o,n),tv(o,n);const r=n.frame(o,"fire-stool",gt.stool.x,0,gt.stool.z);n.box(r,"wood",0,.233,0,.207,.036,.29),Ia(n,r,.128);for(const a of[-1,1])n.box(r,"wood",0,.109,.103*a,.158,.22,.032).rotation.x=-a*.12;return n.box(r,"wood",0,.115,0,.039,.034,.245),J_(i,n,e)}const Ho=new U;function Wn(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),c=Math.PI/4;Ho.copy(t),Ho[n]=0,Ho.normalize();const l=.5*r/(r+a),h=1-Ho.angleTo(i)/c;return Math.sign(Ho[e])===1?h*l:a/(r+a)+l+l*(1-h)}class oi extends hi{constructor(t=1,e=1,n=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:o},r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new U,l=new U,h=new U(t,e,n).divideScalar(2).subScalar(o),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,x=new U,m=.5/r;for(let g=0,_=0;g<f.length;g+=3,_+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[g+0]=h.x*Math.sign(c.x)+l.x*o,f[g+1]=h.y*Math.sign(c.y)+l.y*o,f[g+2]=h.z*Math.sign(c.z)+l.z*o,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),u[_+0]=Wn(x,l,"z","y",o,n),u[_+1]=1-Wn(x,l,"y","z",o,e);break;case 1:x.set(-1,0,0),u[_+0]=1-Wn(x,l,"z","y",o,n),u[_+1]=1-Wn(x,l,"y","z",o,e);break;case 2:x.set(0,1,0),u[_+0]=1-Wn(x,l,"x","z",o,t),u[_+1]=Wn(x,l,"z","x",o,n);break;case 3:x.set(0,-1,0),u[_+0]=1-Wn(x,l,"x","z",o,t),u[_+1]=1-Wn(x,l,"z","x",o,n);break;case 4:x.set(0,0,1),u[_+0]=1-Wn(x,l,"x","y",o,t),u[_+1]=1-Wn(x,l,"y","x",o,e);break;case 5:x.set(0,0,-1),u[_+0]=Wn(x,l,"x","y",o,t),u[_+1]=1-Wn(x,l,"y","x",o,e);break}}static fromJSON(t){return new oi(t.width,t.height,t.depth,t.segments,t.radius)}}const{r:ws,h:zn}=Ze.vat,iv={wheat:["#b18042","#dfb972",7,3],corn:["#c67b19","#ffbe35",8,6],mungbean:["#4b5a29","#909b43",5,3.7],sesame:["#b89567","#f6e2b8",3.7,2.1],rapeseed:["#31231e","#53453a",2.6,2.6],sack:["#ba812d","#edc368",3.6,3.2]},zl=[[0,0],[.34,0],[.36,.028],[.38,.19],[.397,.47],[.407,.76],[.402,zn-.085],[ws,zn-.054],[ws,zn-.012],[ws-.014,zn],[ws-.048,zn],[ws-.062,zn-.024],[.36,.72],[.31,.066],[0,.066]];function sv(){const i=ue(1024,512),t=ee(47);ft(i,"#d1cbbb");for(let n=0;n<105;n++){const s=t()*1024,o=t()*512;Yt(i,s,o,24+t()*73,"#715f4530"),Mt(i,"#91745428",s,o,2+t()*5,8+41*t(),.02)}for(let n=0;n<1800;n++){const s=t()*1024,o=512-t()**3*56;Mt(i,"#673e2459",s,o,1+t()*5,1+t()*6)}for(let n=0;n<6400;n++)Mt(i,"#56382044",t()*1024,t()*512,t()*1.2);Hn(i,.94);const e=Je(i);return new Ae({map:e,bumpMap:e,bumpScale:.003,roughness:.97})}function ov(i,t,e,n){const s=ue(160,400);ft(s,"#bc231b"),Hn(s,.72),s.font='bold 123px "STKaiti","KaiTi","Noto Serif CJK SC",serif',s.textAlign="center",s.textBaseline="middle",s.fillStyle="#22120e",[...t].forEach((c,l)=>{s.save(),s.translate(80,200+(l-(t.length-1)/2)*(t.length===2?148:119)),s.rotate((n()-.5)*.096),s.fillText(c,0,0,133),s.restore()});const o=new Ae({map:Je(s),roughness:.94}),r=(n()-.5)*.07,a=e.cloth(i,o,(c,l)=>{const h=.56+(.5-l)*.34+(c-.5)*r,f=.397+(h-.47)*.01/.29+.003+.004*l**9,d=(c-.5)*.355+(l-.5)*r;return[f*Math.sin(d),h,f*Math.cos(d)]},16,10);a.name="label-"+t,a.castShadow=!1}function rv(i,t){const e=t.frame(i,"wood-lid",0,zn+.015,0,.31);for(let n=-3;n<=3;n++){const s=n*.12;t.cloth(e,t.paint("plank",12884083),(r,a)=>{const c=s+.118*(a-.5);return[(2*r-1)*Math.sqrt(.426**2-c**2),.014,c]},2,16).geometry.attributes.uv.array.forEach((r,a,c)=>{a%2&&(c[a]=c[a]*.06+.5+s)})}t.drum(e,6832164,0,-.003,0,.426,.426,.031,48),t.box(e,"wood",0,.039,0,.048,.05,.285,9857859);for(const n of[-.104,.104])t.drum(e,4403490,0,.065,n,.006,.006,.003)}function av(i,t){const e=t.frame(i,"grain-scoop",.045,zn-.052,.024,-.65);e.rotation.z=.53;const n=t.pot(e,13207867,0,0,0,[[0,0],[.059,.014],[.082,.053],[.089,.1],[.08,.097],[.069,.053],[.052,.024],[0,.012]]);n.scale.x=1.3,t.line(e,11627305,.019,[.092,.061,0],[.156,.088,0],[.3,.126,0]),t.ball(e,12880967,.298,.125,0,.033,.022,.023)}function lv(i,t,e,n){const[s,o,r,a]=iv[e],c=Se(s,(p,x)=>{for(let m=0;m<Math.round(53e4/(r*a));m++){const g=512*x(),_=512*x(),v=Math.PI*x();Mt(p,"#30190777",g+1,_+1,r,a,v),Mt(p,o,g,_,r*.91,a*.9,v),Mt(p,"#ffffff49",g-1,_-1,r*.56,a*.22,v)}},.82),l=new l0(.367,64),h=t.part(i,l,c,0,zn-.067,0);h.rotation.x=-Math.PI/2,h.name="crop-"+e;const f=e==="rapeseed"||e==="sesame"?520:900,d=new Ff(new Pi(1,6,4),t.paint(16777215),f),u=new Ke;for(let p=0;p<f;p++){const x=p*2.4,m=.354*Math.sqrt(n());u.position.set(m*Math.cos(x),zn-.066+.029*(1-(m/.354)**2)*n(),m*Math.sin(x)),u.rotation.set(n(),n()*Math.PI,n()),u.scale.set(r*.0015,a*.0014,a*.0015),u.updateMatrix(),d.setMatrixAt(p,u.matrix),d.setColorAt(p,new Qt(o).lerp(new Qt(s),n()))}if(i.add(d),e==="sack"){const p=Se("#b79563",m=>{for(let g=0;g<512;g+=5)ft(m,"#56351877",g,0,1,512),ft(m,"#f4d49399",0,g,512,2);for(let g of[57,68,415,426])ft(m,"#67432d",g,0,5,512)}),x=t.frame(i,"grain-sack",0,zn+.036,0,-.27);for(const m of[-1,1]){const g=t.part(x,new oi(.55,.104,.42,4,.05),p,0,m*.045,0);g.rotation.y=m*.05}t.line(x,7492149,.006,[-.25,.068,.202],[0,.052,.216],[.24,.061,.201])}}function cv(i,t,e){const n=Se("#fff9e8",(s,o)=>{for(let r=0;r<2300;r++)Mt(s,"#94866b20",512*o(),512*o(),o()*7,2,o()*3)});for(let s=0;s<42;s++){const o=s*2.4,r=.31*Math.sqrt(s/42),a=t.ball(i,16777215,r*Math.cos(o),zn+.102-r*r*1.23+e()*.057,r*Math.sin(o),.087,.089,.082);a.material=n}}function hv(i,t){const e=ee(964),n=sv(),s=ue(128);Yt(s,64,64,63,"#221509cb");for(const{x:o,z:r,label:a,fill:c}of Ze.vats){const l=c==="cotton"?Math.PI/4:r<2*ws?0:Math.PI/2,h=t.frame(i,"vat-"+a,o,0,r,l),f=t.pot(h,0,0,0,0,zl);f.material=n,f.userData.solid=!0,f.userData.radius=ws,f.rotation.y=2*Math.PI*e();const d=f.geometry.attributes.uv;for(let p=0;p<d.count;p++)d.setY(p,zl[p%zl.length][1]/zn);const u=t.face(h,s,0,.004,0,1.12,1.12);if(u.rotation.x=-Math.PI/2,u.material.depthWrite=!1,ov(h,a,t,e),c==="lid"?rv(h,t):c==="cotton"?cv(h,t,e):lv(h,t,c,e),(c==="corn"||c==="wheat")&&av(h,t),c==="corn"||c==="sesame")for(let p=0;p<15;p++){const x=t.ball(h,14128166,(e()-.5)*.77,.006,.48+e()*.39,.008,.006,.011);x.rotation.y=e()*6}}}const fv={n:[[0,0],[-.5,.18],[-.3,-.22],[.33,-.08],[.16,.28]],e:[[0,0],[.32,.12],[.22,-.15],[-.29,-.19],[-.27,.18]],s:[[0,0],[-.49,.17],[-.92,-.06],[-.74,.27],[-.18,.23]]},ia=i=>Te.smoothstep(i,0,1);function uv({wall:i,u:t,v:e},n,s){const o=fv[i],r=3.85+.74*s,a=n/r,c=Math.floor(a)%o.length,l=a%1,h=y=>o[(c+y+o.length)%o.length],f=i==="s"?-1:1,d=(y,S)=>Math.atan2(S[1]-y[1],f*(S[0]-y[0])),u=d(h(-1),h(0)),p=d(h(0),h(1)),x=Math.atan2(Math.sin(p-u),Math.cos(p-u)),m=ia((l-.8)/.17),[g,_]=h(0).map((y,S)=>Te.lerp(y,h(1)[S],m)),v=Math.sin(Math.PI*m);return{u:t+g,v:e+_,heading:u+x*ia((l-.65)/.16),tilt:.32*Math.sin(Math.PI*ia((l-.25)/.31))+.42*Math.sign(x)*Math.sin(Math.PI*ia((l-.57)/.23)),flex:v*Math.sin(6*Math.PI*m),trail:v*Math.sin(6*Math.PI*m-1.2)}}function dv(i,t,e,n){const{wall:s}=e,o=t.frame(i,"gecko-"+s,0,0,0,s==="n"?0:s==="e"?-Math.PI/2:Math.PI),r=t.frame(o,"spine",0,0,0);t.ball(r,0,0,0,.009,.041,.014,.009).material=n;const a=t.frame(r,"head",.031,0,.009);t.ball(a,0,.015,0,0,.022,.016,.011).material=n,t.ball(a,11045732,.028,0,-.002,.012,.013,.008);const c=[];for(const f of[-1,1]){t.ball(a,13346137,.019,f*.013,.005,.005,.004,.005),t.ball(a,2628880,.019,f*.014,.008,.001,.0025,.0024);for(const d of[-1,1]){const u=t.frame(r,"leg",d*.023,f*.006,.008),p=new he;p.tube([k(),k(-d*.01,f*.015,.002),k(d*.009,f*.026,-.004),k(d*.013,f*.029,-.005)],[.005,.004,.003,.0025],9335634);for(let x=-2;x<=2;x++){const m=k(d*(.013+.009*Math.cos(x*.61+.6)),f*(.029+.009*Math.sin(x*.61+.6)),-.006);p.tube([k(d*.013,f*.029,-.005),m],[85e-5,55e-5],9598028,4),p.oval(m,.0015,.0015,8e-4,11900777,4)}p.build(u,"toes"),c.push([u,f*d])}}const l=t.frame(r,"tail",-.029,0,.008),h=new he;return h.tube([k(),k(-.021,.002,0),k(-.046,.014,-.002),k(-.067,.018,-.004),k(-.088,.013,-.005)],[.01,.008,.005,.003,6e-4],f=>oe(9533530,f%2?.8:1.1),10),h.build(l,"taper"),o.traverse(f=>{f.castShadow=!1}),(f,d)=>{const u=uv(e,f,d);s==="e"?o.position.set(Ze.size.w-.002,u.v,u.u):o.position.set(u.u,u.v,s==="s"?Ze.size.d-.002:.002),r.rotation.z=u.heading,a.rotation.z=u.tilt+.09*u.flex,l.rotation.z=.41*u.trail-.12*u.tilt;for(const[p,x]of c)p.rotation.z=x*.47*u.flex}}function pv(i,t){const e=Se("#91785a",(s,o)=>{for(let r=0;r<800;r++)Mt(s,r%3?"#503c2f88":"#eed9a8aa",512*o(),512*o(),1+o()*9,2+o()*5)}),n=Ze.geckos.map(s=>dv(i,t,s,e));return(s,o,r)=>{const{x:a,z:c}=s.position,l=s.isPerspectiveCamera&&a>=Ze.origin.x&&a<=Ze.origin.x+Ze.size.w&&c>=Ze.origin.z&&c<=Ze.origin.z+Ze.size.d+.6;return n.forEach((h,f)=>h(r?0:o,f)),l&&!r}}function mv(i,t){const{x0:e,length:n,width:s,height:o}=Ze.bed,r=t.frame(i,"east-bed",e+n/2,0,Ze.size.d-s/2-.033),a=(...f)=>t.box(r,"wood",...f,9986365);t.solid(r,0,o/2,0,n,o,s);for(const f of[-1,1]){const d=f<0?.92:.595,u=f*(n/2-.041);for(const p of[-1,1])a(u,d/2,p*(s/2-.05),.076,d,.076);a(u,(d+.38)/2,0,.05,d-.38,s-.125),a(u,d,0,.081,.043,s-.022),a(0,o-.067,f*(s/2-.035),n-.112,.126,.061);for(const p of[-.56,.56])t.drum(r,4731430,u+.028*f,.462,p,.011,.011,.009).rotation.z=Math.PI/2}a(0,o-.023,0,n-.1,.043,s-.08);const c=Se("#e1dbbd",f=>{for(let d=0;d<512;d+=4)ft(f,"#51362536",d,0,1,512),ft(f,"#fffbe688",0,d,512,1);for(let d=0;d<512;d+=85)for(const[u,p,x]of[[0,9,"#2e526690"],[12,2,"#274c6e"],[40,2,"#9f5543a6"],[68,2,"#2d5275"]])ft(f,x,0,d+u,512,p),ft(f,x,d+u,0,p,512)}),l=(f,d,u,p,x,m,g)=>t.part(r,new oi(x,m,g,4,.042),f,d,u,p);l(t.paint(12626825),0,o+.039,0,n-.136,.08,s-.062),l(c,0,o+.081,0,n-.13,.059,s-.022);const h=Se("#d1d9bf",f=>{for(let d=36;d<512;d+=72)for(let u=42;u<512;u+=88)Gn(f,d,u,10,"#708e9c")});l(h,-.675,o+.185,-.088,.385,.157,.72).rotation.y=.06;for(let f=0;f<2;f++){const d=Se(f?"#872b36":"#35664e",p=>{for(let x=0;x<7;x++)for(let m=0;m<5;m++)Gn(p,39+x*73,48+m*104,15,"#f7d79baa");for(const x of[12,490])ft(p,"#ecdfbca8",x,0,8,512)},.42),u=t.frame(r,"folded-quilt",.565,o+.194+f*.156,.053,.036-f*.065);t.part(u,new oi(.66,.157,1.06,4,.055),d,0,0,0),t.box(u,15590605,-.327,.005,0,.012,.066,.976),t.box(u,15325890,0,.005,-.53,.573,.057,.008)}}function gv(i,t){const{w:e,h:n,d:s}=Ze.size,o=ee(119);for(const[r,a,c,l]of[[0,n,0,.71],[e,n,0,.58],[e,n,s,.48],[0,n,s,.51],[0,1.65,0,.46]]){const h=ue(512),f=[];for(let p=0;p<=14;p++){const x=p*Math.PI/14,m=228+o()*24,g=[256+Math.cos(x)*m,12+Math.sin(x)*m*1.96];f.push(g),jt(h,"#ddd8c7bc",1.65,[[242,62],g])}for(let p=1;p<13;p++){let x;for(const[m,g]of f){const _=(p+o()*.55)/13,v=[242+(m-242)*_,62+(g-62)*_];x&&o()>.12&&jt(h,"#e1deceb8",1.36,[x,[(x[0]+v[0])/2,(x[1]+v[1])/2+8*o()],v]),o()<.27&&Mt(h,"#aca18fab",...v,o()*6,o()*11),x=v}}const d=new Ae({map:Je(h),transparent:!0,depthWrite:!1}),u=t.cloth(i,d,(p,x)=>{const m=(Math.max(0,p-.5)+.12*x+.02)*l,g=(Math.max(0,.5-p)+.12*x+.02)*l;return[r?r-m:m,a-.008-x*l*.74,c?c-g:g]},16,8);u.name="dust-web"}}function xv(i,t){const e=i.getObjectByName("interior-anchor-east"),n=Ja(t);hv(e,n),mv(e,n),gv(e,n);const s=n.box(e,"lime",Ze.size.w/2,Ze.size.h-.003,Ze.size.d/2,Ze.size.w,.006,Ze.size.d);return s.userData.layer="roof",pv(e,n)}function _v(i,{frame:t,box:e,part:n,cloth:s,ring:o,drum:r,line:a}){const{size:{d:c,w:l},outer:{net:h},innerDoor:f}=Kt,d=Kt.partition.x+Kt.partition.thickness/2,u=Se("#bd9b5d",(E,A)=>{for(let T=-1;T<66;T++)for(let C=0;C<32;C++){const L=8*T+8*(C%2);jt(E,A()<.5?"#ebd69a":"#d6bb78",6,[[C*16,L],[C*16+16,8*T+8*(1-C%2)]])}}),p=Se("#eee3cc",E=>{E.strokeStyle="#a44838",E.lineWidth=6,E.strokeRect(21,23,470,466),E.fillStyle="#b12a28",E.font="bold 160px serif",E.fillText("囍",176,310)}),x=["#813131","#437961","#c16a7a","#374d72","#bc372b"].map(E=>Se(E,A=>{for(let T=0;T<5;T++)for(let C=0;C<6;C++)Gn(A,44+85*C,50+T*102,12,"#ffe5b487")},.38));function m(E,A,T,C,L,D,N,H){const z=n(E,new oi(D,N,H,3,.048),A,T,C,L);z.rotation.y=Math.sin(C*54)*.038}for(const E of[!1,!0]){const A=t(i,E?"inner-kang":"wood-kang",E?d:0,0,E?0:c,E?0:Math.PI/2),T=E?l-d:c,C=E?Kt.kang.depth:Kt.outer.kang.width,L=E?Kt.kang.height:Kt.outer.kang.height;if(e(A,E?"lime":"plank",T/2,L/2,C/2,T,L,C,E?13288106:8737607).userData.solid=!0,!E)for(let N=.1;N<T;N+=.22)e(A,"wood",N,.29,C,.207,.52,.014,8803138);e(A,0,T/2,L,C/2,T,.018,C).material=u,e(A,"wood",T/2,L-.03,C,T,.093,.05,6763808);for(let N=0;N<5;N++)m(A,x[N],E?T-.62:T*.56,L+.083+N*.15,.44,.99,.147,.78),e(A,15721681,E?T-.62:T*.56,L+.074+N*.15,.84,.93,.048,.02);const D=E?2:4;for(let N=0;N<D;N++)m(A,p,E?(E?T-.62:T*.56)+(N-.5)*.48:(N+.5)*T/D,L+(E?.84:.086),E?.45:C-.29,E?.46:.59,.15,.35)}const g=h.top,_=Kt.outer.kang.width,v=new Ae({color:16775402,transparent:!0,opacity:.27,depthWrite:!1});for(const E of[.04,_])for(const A of[.05,c-.05])r(i,12554571,E,(g+.6)/2,A,.016,.02,g-.6);s(i,v,(E,A)=>[E*_,g-.055*Math.sin(E*Math.PI),A*c]),s(i,v,(E,A)=>[.03+.02*Math.sin(E*140),g-1.7*A,E*c]),e(i,16116181,_,g-.044,c/2,.026,.09,c);for(const E of[0,1]){const A=E?c-.045:.045,T=E?-1:1;e(i,16116181,_/2,g-.044,A,_,.09,.024),s(i,v,(L,D)=>[_*L,g-1.7*D,A+.02*Math.sin(54*L)]);const C=A+T*.42;s(i,v,(L,D)=>{const N=Math.sin(Math.min(1,D/.62)*Math.PI/2)**2*(1-.28*Math.max(0,D-.62)),H=E?c-h.open[1]:h.open[0];return[_+.046*Math.sin(L*74)*(1-.76*N),g-1.68*D,A+T*(L*H*(1-N)+(.36+L*.12)*N)]},94,32),o(i,bi,_,g-1.04,C,.086,.008).rotation.x=Math.PI/2,a(i,14534556,.009,[_,g,C],[_,g-1.04,C])}const y=f.z,S=f.height,w=Kt.partition.x-Kt.partition.thickness/2-.047;a(i,12751691,.013,[w,S+.04,y-.51],[w,S+.04,y+.51]);const M=t(i,"flower-curtain",w,S+.04,y),b=Se("#f5efd9",E=>{for(let A=0;A<7;A++)for(let T=0;T<7;T++){const C=30+A*73,L=26+T*72;jt(E,"#507248",4,[[C,L],[C+9,L+17],[C+18,L+9]]),Gn(E,C,L,7,"#bb2b36")}for(const A of[4,497,505])ft(E,"#bd6456",0,A,512,3)});return s(M,b,(E,A)=>[.022*Math.sin(62*E),-A*Kt.curtain.drop+.012*Math.cos(18*E)*A,(E-.5)*.86]),M}function vv(i,{box:t,frame:e,ring:n,part:s,drum:o}){const{x:r,y:a,z:c}=Kt.tv,l=e(i,"black-white-tv",r,a,c),h=new Ae({color:8546388,roughness:.46});s(l,new oi(.453,.334,.225,3,.023),h,0,.184,.046),s(l,new oi(.288,.242,.156,3,.035),h,-.032,.18,-.1);for(const v of[-.17,.17])t(l,ze,v,.013,.045,.044,.026,.19);t(l,11510667,.172,.183,.161,.085,.296,.007);for(let v=0;v<2;v++)o(l,ze,.18,.292-v*.064,.174,.023,.023,.021).rotation.x=Math.PI/2,n(l,11709860,.18,.292-v*.064,.186,.021,.002),t(l,14538933,.18,.301-v*.064,.187,.002,.014,.002);for(let v=0;v<15;v++)t(l,4012082,.172,.053+v*.007,.166,.07,.003,.004);for(let v=0;v<4;v++)o(l,ze,.145,.183+v*.037,.167,.006,.006,.006).rotation.x=Math.PI/2;const f=o(l,9053716,.145,.313,.167,.006,.006,.005);f.rotation.x=Math.PI/2,f.material=f.material.clone(),s(l,new oi(.344,.297,.052,4,.026),new Ae({color:2104602}),-.047,.184,.153);const d=ue(320,256),u=Je(d);u.generateMipmaps=!1,u.userData.dynamic=!0;const p=s(l,new oi(.31,.254,.058,5,.029),new Ae({map:u,emissiveMap:u,roughness:.62}),-.047,.184,.162);p.name="tv-screen";const x=new yo(12247039,0,1.8);x.position.set(-.05,.19,.54),l.add(x);const m=ue(320,256);ft(m,"#414141");for(let v=0;v<320;v+=16)ft(m,"#aaa",v,0,1,256);for(let v=0;v<256;v+=16)ft(m,"#aaa",0,v,320,1);Mt(m,"#eaeaea",160,128,111),Mt(m,"#202020",160,128,108);for(let v=0;v<8;v++)ft(m,"hsl(0,0%,"+(v*12+10)+"%)",64+24*v,88,24,35);for(let v=0;v<54;v++)ft(m,"#eee",54+v*4,135,1+v/34,26);jt(m,"#eee",2,[[160,15],[160,240]]),ft(m,"#eee",0,127,320,2),ft(m,"#ddd",91,177,138,12);const g=d.createImageData(320,256);function _(v){if(v<0)ft(d,"#425458"),Mt(d,"#b2d3d327",103,45,76,16,-.21);else{const y=v<1.15,S=g.data;for(let w=0;w<S.length;w+=4)S[w]=S[w+1]=S[w+2]=Math.random()*255,S[w+3]=y?255:42;d.putImageData(g,0,0),y||(d.globalCompositeOperation="destination-over",d.drawImage(m.canvas,0,0),d.globalCompositeOperation="source-over");for(let w=0;w<256;w+=3)ft(d,"#0003",0,w,320,1);if(ft(d,"#0004",0,v*65%300-40,320,40),v<.38){const w=Math.max(2,256*(v/.38)**2);ft(d,"#090d0c",0,0,320,128-w/2),ft(d,"#090d0c",0,128+w/2,320,128-w/2),ft(d,"#fff",0,128-w/2,320,w)}}f.material.emissive.setHex(v<0?0:16716288),p.material.emissive.setHex(v<0?0:15135743).multiplyScalar(1.25+.06*Math.sin(v*64)),x.intensity=v<0?0:.155+.018*Math.sin(v*42),u.needsUpdate=!0}return{screen:p,draw:_}}function Mv(i,t){const{frame:e,box:n,line:s,drum:o,ring:r,ball:a,solid:c,pot:l}=t,{x:h,altar:f,cabinet:d,chairs:u}=Kt.outer.desk,p=e(i,"altar-desk",h,0,0),x=(...g)=>n(p,"wood",...g,10185037);c(p,0,.38,.45,d.w,.76,.88),x(0,f.h-.033,.22,f.w,.066,f.d),x(0,.864,.39,1.51,.15,.056),x(0,.21,.09,1.5,.065,.064),x(0,d.h-.028,d.z0+d.d/2,d.w,.056,d.d),x(0,.42,.56,1.17,.67,.54),x(0,.115,.832,1.18,.082,.055);for(const g of[-1,1]){const _=g*.76;for(const y of[.065,.37])x(_,.46,y,.071,.92,.071);s(p,5515283,.035,[_-g*.1,.951,.224],[_,.976,.224],[_+g*.036,1.033,.224]),x(_,1.007,.22,.067,.054,.405);for(let y=0;y<3;y++)a(p,5450006,_-g*(.04+y*.035),.8+y*.021,.404,.044,.052,.024);x(g*.283,.44,.851,.55,.588,.043);for(const y of[.19,.69])x(g*.283,y,.879,.53,.035,.02);for(const y of[.046,.52])x(g*y,.44,.88,.032,.51,.018);s(p,bi,.009,[g*.073,.51,.878],[g*.073,.49,.915],[g*.073,.38,.915],[g*.073,.36,.878]),x(g*.55,.089,.792,.086,.178,.085);const v=u.dx*g;c(p,v,.23,.69,u.w,.46,u.d),x(v,u.seat,.69,u.w,.05,u.d);for(const y of[-1,1])x(v+y*.185,.225,.869,.05,.45,.05),x(v+y*.185,u.back/2,.507,.05,u.back,.05),x(v+y*.185,.19,.69,.035,.041,.38);x(v,.878,.507,.44,.075,.058),x(v,.17,.867,.38,.045,.032);for(let y=0;y<4;y++)x(v+(y-1.5)*.085,.666,.507,.032,.37,.03)}n(p,11492648,-.46,1.091,.207,.413,.22,.15),n(p,7418388,-.46,.996,.21,.45,.032,.189);for(const g of[-1,1]){n(p,10176804,-.46+g*.165,1.104,.29,.047,.205,.03);for(let _=0;_<8;_++)for(const v of[-1,1])n(p,15056774,-.46+g*.165+v*.009,1.03+_*.021,.307,.02,.005,.003).rotation.z=-v*.56}const m=Mu(p,-.46,1.126,.307,.122,t);for(const g of[0,1]){const _=.51+g*.147;l(p,2311495,_,.98,.14,[[.06,0],[.069,.025],[.062,.31],[.032,.376],[.032,.398],[0,.4]]).material=Se(g?"#287860":"#c22c28",v=>{for(let y=0;y<8;y++)Gn(v,32+y*64,238,15,"#ffeac4");for(const y of[60,374,460])ft(v,"#d9b966",0,y,512,6)},.28),o(p,13348996,_,1.387,.14,.032,.036,.033),s(p,ze,.007,[_,1.31,.193],[_,1.27,.241],[_,1.09,.207])}n(p,10299169,.48,.996,.316,.51,.027,.184),a(p,bs,.375,1.068,.31,.068,.062,.061),o(p,bs,.375,1.13,.31,.016,.042,.014),r(p,bs,.438,1.077,.31,.037,.009),s(p,bs,.013,[.35,1.056,.31],[.29,1.085,.31],[.273,1.114,.31]);for(let g=0;g<4;g++)l(p,bs,.52+g%2*.079,1.01,.277+Math.floor(g/2)*.08,[[0,0],[.023,0],[.034,.06],[.029,.06],[.018,.012],[0,.012]]);return o(p,4282691,.09,1.06,.172,.053,.053,.16),o(p,bi,.09,1.14,.172,.055,.055,.016),{tick:m,...vv(i,t)}}function yv(i,t){const{table:e,sewing:n,washstand:s}=Kt.outer,{frame:o,solid:r,drum:a,ring:c,box:l,line:h,pot:f,ball:d}=t,u=o(i,"folding-table",e.x,0,e.z);r(u,0,.37,0,.67,.74,.67),a(u,0,0,e.h-.025,0,e.r,e.r,.05,56).material=Se("#59341e",(g,_)=>{for(let v=0;v<600;v++)Mt(g,"#d68d502f",512*_(),512*_(),_()*19,_()*5);for(let v=0;v<100;v++){const y=512*_(),S=512*_();jt(g,"#ffc17864",.8,[[y,S],[y+56*_(),S+_()*25]])}for(const v of[150,298,321])g.strokeStyle="#f6e6ce99",g.lineWidth=3,g.beginPath(),g.arc(v,116+v%132,44,0,6),g.stroke()}),c(u,9788980,0,e.h-.021,0,.397,.012).rotation.x=Math.PI/2;for(const g of[-1,1])for(const _ of[-1,1])h(u,7816496,.017,[g*.26,.02,_*.19],[g*.01,.35,_*(.19+g*.016)],[-g*.23,.69,_*.19]);const p=o(i,"sewing-machine",Kt.partition.x-.12-n.depth/2,0,n.z,-Math.PI/2);r(p,0,.379,0,n.len,.76,n.depth),l(p,"wood",0,.746,0,n.len,.056,n.depth);for(const g of[-1,1]){for(const _ of[-1,1])h(p,ze,.022,[g*.34,.02,_*.205],[g*.34,.42,0],[g*.34,.72,_*.17]);c(p,ze,g*.34,.405,0,.097,.012).rotation.y=Math.PI/2}l(p,ze,0,.215,0,.71,.026,.034),l(p,ze,0,.11,.05,.36,.018,.19).rotation.x=.28;for(let g=-7;g<=7;g++)l(p,6512209,.022*g,.126,.05,.005,.013,.17).rotation.x=.28;for(const[g,_]of[[.365,.182],[.974,.081]]){c(p,ze,.289,g,0,_,.016).rotation.y=Math.PI/2;for(let v=0;v<5;v++)l(p,ze,.289,g,0,.017,.011,_*2).rotation.x=v*.628}for(const g of[-1,1])h(p,8143914,.005,[.289,.365,g*.181],[.289,.974,g*.081]);l(p,"wood",-.321,.674,0,.216,.092,.39,12351809),d(p,bi,-.32,.673,.202,.013),l(p,ze,0,.784,0,.52,.022,.205),h(p,1513239,.049,[.158,.808,0],[.157,.959,0],[.088,1,0],[-.168,.989,0]),h(p,bi,.004,[.158,.808,.05],[.157,.959,.05],[.088,1,.05],[-.168,.989,.05]),a(p,ze,-.177,.957,0,.056,.035,.153),a(p,12303283,-.177,.843,0,.004,.004,.096),a(p,12067098,.086,1.086,0,.022,.022,.078);for(let g=-3;g<=3;g++)d(p,bi,.044*g,.799,.079,.008,.003,.008);const x=o(i,"enamel-basin",s.x,0,s.z);r(x,0,.404,0,.425,.81,.425);const m=3039301;for(const g of[.17,.725])c(x,m,0,g,0,.213,.014).rotation.x=Math.PI/2;for(const g of[-1,1])h(x,m,.012,[g*.163,.01,.158],[g*.15,1.41,.15]);h(x,m,.012,[0,.01,-.22],[0,.727,-.21]),h(x,m,.014,[-.15,1.41,.15],[.15,1.41,.15]),l(x,12241087,0,1.22,.126,.229,.401,.035);for(const g of[1.055,1.073])l(x,3302019,0,g,.105,.228,.007,.006);f(x,0,0,.687,0,[[0,0],[.15,0],[.237,.137],[.229,.137],[.15,.01],[0,.01]]).material=Se("#fff7e5",g=>{g.font="bold 68px serif",g.fillStyle="#ac1919";for(let _=0;_<6;_++)g.fillText("囍",85*_,118,54),Gn(g,85*_+66,89,8,"#b51818")}),c(x,12261143,0,.826,0,.233,.011).rotation.x=Math.PI/2,a(x,0,0,.7,0,.15,.15,.002,48).material=Se("#fff7e5",g=>{for(let _=0;_<2;_++)Mt(g,"#c62b18",205,166,74,43,-.42),Mt(g,"#e74b1f",305,153,54,18,.37),Mt(g,"#e74b1f",295,115,47,19,-.66),Mt(g,"#161514",166,174,8),g.translate(512,512),g.rotate(Math.PI)}),a(x,0,0,.759,0,.185,.185,.003,36).material=Ka}function Sv(i,t){const{frame:e,solid:n,box:s,drum:o,ring:r,pot:a}=t;function c(f=!1){return Se("#83ac93",(d,u)=>{for(let p=0;p<45;p++){const x=p%2?512*u():u()*510,m=p%2?p%3?5:506:u()*512;Mt(d,"#eee1b9",x,m,2+u()*5,u()*4),Mt(d,"#83482d",x,m,u()*3,u()*2)}if(f){for(let p=0;p<4;p++){let x=250,m=345;for(let g=0;g<7;g++){const _=x+75*(u()-.15),v=m-u()*80;jt(d,"#3e2d1b",9-g,[[x,m],[_,v]]),g>1&&Gn(d,_,v,6,g%2?"#c53738":"#fff8da"),x=_,m=v}}Mt(d,"#26272c",228,287,47,22,-.55),Mt(d,"#f5f3da",238,290,31,13,-.55),Mt(d,"#161b20",259,254,16),jt(d,"#191929",13,[[209,290],[99,372]]),jt(d,"#16191a",5,[[266,251],[294,258]]),Mt(d,"#fff",263,252,3)}},.32)}const l=c();let h;for(const[f,{z0:d,w:u,h:p,d:x}]of Object.entries(Kt.cabinets)){const m=e(i,f,Kt.size.w,0,d+u/2,-Math.PI/2),g=(..._)=>{const v=s(m,0,..._);return v.material=l,v};n(m,0,p/2,x/2,u,p,x);for(const _ of[-1,1])g(_*(u/2-.022),p/2,x/2,.044,p,x),g(_*(u/2-.06),.065,x-.05,.071,.13,.073);if(g(0,p/2,.03,u,p-.12,.055),g(0,p-.026,x/2,u+.018,.052,x+.02),g(0,.1,x/2,u,.052,x),f==="wardrobe"){g(0,.68,x/2,u-.082,1.09,x),g(0,1.52,x/2,u-.082,.554,x).material=c(!0);for(const _ of[.25,1.1,1.4,1.68])s(m,bi,-.39,_,x,.032,.072,.018);for(const _ of[.93,1.36])o(m,bi,.31,_,x,.018,.018,.034).rotation.x=Math.PI/2}else{for(const _ of[-1,1])g(_*.25,.284,x/2,.49,.31,x),o(m,bi,_*.05,.36,x,.012,.012,.024).rotation.x=Math.PI/2,s(m,0,_*.246,.68,x,.495,.438,.006).material=new Ae({color:9621189,opacity:.22,transparent:!0,depthWrite:!1,roughness:.12});for(const _ of[.46,.689]){g(0,_-.012,x/2,u,.024,x);for(let v=0;v<5;v++){const y=(v-2)*.194,S=v===4?.046:.085;for(let w=0;w<(v%2?4:1);w++){const M=_+w*.023,b=v%2?.031:.086;a(m,bs,y,M,.317,[[0,0],[.032,0],[S,b],[S-.006,b],[.03,.009],[0,.009]]),r(m,v%2?3233670:11157560,y,M+b,.317,S,.003).rotation.x=Math.PI/2}}}h=Mu(m,.23,p+.09,.323,.083,t)}}return h}function bv(i,{frame:t,box:e,ball:n,drum:s,solid:o,line:r,pot:a,ring:c,face:l,paint:h}){const f=ee(748),d=16773072,{height:u,rimRadius:p,baseRadius:x,bellyRadius:m}=Kt.vat,g=t(i,"indoor-vat",6.24,0,4.125);o(g,0,u/2,0,.56,u,.56),a(g,"pottery",0,0,0,[[0,0],[x,0],[m,.44],[m-.011,.56],[p,u-.05],[p+.01,u],[p-.02,u],[p-.032,u-.064],[x,.08]]),s(g,0,0,.61,0,.261,.261,.002).material=Ka;for(let L=0;L<4;L++)e(g,"wood",0,.72,.041+L*.07,Math.sqrt(.089-(.041+L*.07)**2)*2,.027,.067);const{length:_,depth:v}=Kt.candles;for(const L of[7.01,7.83]){const D=t(i,"candle-mould",L,0,4.31);o(D,0,.41,0,_,.82,v);for(const z of[-.346,.346])for(const K of[-.12,.12])e(D,ze,z,.204,K,.041,.408,.036);for(const z of[.12,.345])e(D,ze,0,z,0,.773,.027,v);e(D,7559472,0,.578,.027,_-.012,.44,v-.06);const N=e(D,0,0,.578,-.142,_,.44,.015);N.rotation.x=-.113,N.material=Se("#916d30",(z,K)=>{for(let W=0;W<200;W++){const X=K()*512,G=K()**3*468;ft(z,"#53401d88",X-1,0,6,G+6),ft(z,"#fbeac388",X,0,4,G),Mt(z,"#fff2cdad",X+2,G,3,7)}},.35),e(D,L<7.5?12953434:5723209,0,.808,0,_,.032,v);const H=new Ff(new Ti(.009,.012,1,10),h(d),72);D.add(H),H.name="wax-heads";for(let z=0;z<72;z++){const K=.025+f()*.073;H.setMatrixAt(z,new _e().makeScale(1,K,1).setPosition((z%24-11.5)*.031,.822+K/2,(Math.floor(z/24)-1)*.078))}}r(i,ze,.013,[6.7,.73,4.25],[6.63,1.61,4.48],[6.58,1.77,4.49],[6.425,1.52,4.413],[6.5,1.056,4.45]),s(i,ze,6.59,1.756,4.47,.016,.016,.09).rotation.x=Math.PI/2;const y=t(i,"wax-stove",8.406,0,4.248);o(y,0,.27,0,.36,.54,.36),s(y,6240560,0,.25,0,.188,.178,.48);for(const L of[.058,.476])c(y,ze,0,L,0,.18,.017).rotation.x=Math.PI/2;e(y,ze,0,.132,-.178,.11,.103,.027),a(y,11314844,0,.491,0,[[0,0],[.145,0],[.193,.186],[.185,.186],[.131,.013],[0,.013]]),s(y,d,0,.618,0,.175,.175,.01);for(const L of[-1,1])c(y,ze,L*.18,.639,0,.04,.009);s(y,9536885,-.233,.093,-.356,.073,.097,.18),r(y,9536885,.018,[-.28,.066,-.356],[-.34,.125,-.356],[-.39,.24,-.356]),c(y,ze,-.145,.109,-.356,.063,.009);for(let L=0;L<18;L++)n(i,14996664,6.8+f()*1.45,.006,3.76+f()*.38,f()*.094,.007,f()*.06);const S=ue(512),{w,h:M,d:b}=Kt.size,E=Kt.partition.x+Kt.partition.thickness/2;for(let L=0;L<95;L++)Yt(S,f()*512,f()**2*421,88+100*f(),"#241e1624");Hn(S,.31);const A=bt.rooms[0].windows.find(L=>L.inner);S.clearRect((A.x-Kt.origin.x-A.width/2-E)/(w-E)*512,(1-(A.sill+A.height)/M)*512,A.width/(w-E)*512,A.height/M*512),l(i,S,(E+w)/2,M/2,b-.006,w-E,M);const T=ue(512);ft(T,"#e5dcc6");for(let L=0;L<52;L++)Yt(T,370+f()*160,f()*54,84,"#1e1b1936");const C=l(i,T,w/2,M-.003,b/2,w,b);C.rotation.x=Math.PI/2,C.userData.layer="roof"}const wv="/ershihuiyi/assets/cal-1-red-sweater-CC_IWcHr.jpg",Ev="/ershihuiyi/assets/cal-2-swimsuit-jjm0ZL72.jpg",Tv="/ershihuiyi/assets/cal-3-plaid-shirt-DZ-SNoDV.jpg";function Av(i,t,e){const n=new Zp;Kt.posters.forEach(({z:s,y:o,w:r,h:a},c)=>{const l=t.frame(i,"calendar",Kt.partition.x+Kt.partition.thickness/2+.014,o,s,Math.PI/2),h=n.load([wv,Ev,Tv][c],e);h.colorSpace=gn;const f=new Ae({map:h,color:16773068});t.cloth(l,f,(d,u)=>[(d-.5)*r,(.5-u)*a,.003+.028*u**8+.004*Math.sin(d*16)*u]),t.box(l,8748390,0,a/2,.007,r+.018,.019,.014),t.line(l,ze,.002,[-.17,a/2,0],[0,a/2+.096,0],[.17,a/2,0]),t.ball(l,ze,0,a/2+.096,0,.008)})}function Rv(i,t){const{pullSwitch:e,bulb:n,size:{h:s}}=Kt,o=Kt.partition.x+Kt.partition.thickness/2+.044;t.drum(i,15591118,o,e.y,e.z,.049,.049,.059).rotation.z=Math.PI/2;const r=t.frame(i,"pull-string",o+.018,e.y,e.z);t.line(r,16774620,.004,[0,0,0],[0,e.cordEnd-e.y,0]);const a=t.ball(r,11297330,0,e.cordEnd-e.y,0,.018,.038,.018);a.name="lamp-knob";for(const[d,u]of[[[o-.03,e.y,e.z],[o-.03,s-.016,e.z]],[[o-.03,s-.016,e.z],[n.x,s-.016,e.z]],[[n.x,s-.016,e.z],[n.x,s-.016,n.z]],[[n.x,s,n.z],[n.x,s-n.drop+.087,n.z]]])t.line(i,ze,.005,d,u);t.drum(i,ze,n.x,s-n.drop+.096,n.z,.028,.024,.078);const c=t.pot(i,0,n.x,s-n.drop,n.z,[[0,-.055],[.03,-.041],[.045,-.019],[.043,.014],[.022,.047],[.018,.064]]);c.material=new Ae({color:16773068}),c.castShadow=!1;const l=new yo(16757339,0,4.35);l.name="inner-light",l.position.set(n.x,s-n.drop-.095,n.z),l.shadow.mapSize.set(512,512),l.shadow.camera.near=.05,l.shadow.normalBias=.018,l.shadow.bias=-9e-4;const h=new yo(16756554,0,2.4);h.position.set(n.x,1.35,Kt.size.d+.42),i.add(l,h);let f;return i.parent.traverse(d=>{d.parent?.userData.inner&&d.material?.transparent&&(f=d)}),f&&(f.userData.litPane="manual"),{pull:r,knob:a,light:l,set(d){l.intensity=d?10:0,c.material.emissive.setHex(d?16756033:0).multiplyScalar(6),h.intensity=d?1.36:0,f?.material.emissive.setHex(d?16750381:0).multiplyScalar(2.6)}}}let pi,lo;function Pv(i){if(!window.AudioContext)return;pi??=new AudioContext;const t=pi.createOscillator(),e=pi.createGain(),n=pi.currentTime;if(t.type="triangle",t.frequency.setValueAtTime(1560,n),t.frequency.exponentialRampToValueAtTime(112,n+.056),e.gain.setValueAtTime(.16,n),e.gain.exponentialRampToValueAtTime(.001,n+.063),t.connect(e).connect(pi.destination),t.start(n),t.stop(n+.07),lo?.stop(),lo=null,i){const s=pi.createBuffer(1,pi.sampleRate,pi.sampleRate),o=s.getChannelData(0);for(let r=0;r<o.length;r++)o[r]=(Math.random()-.5)*.088*Math.min(1,(1-r/o.length)*6);lo=pi.createBufferSource(),lo.buffer=s,lo.connect(pi.destination),lo.start(n+.2)}}function Cv(i,t,e,n){const s=i.getObjectByName("interior-anchor-west"),o=Ja(t),r=_v(s,o),a=Mv(s,o);yv(s,o),bv(s,o);const c=Sv(s,o);Av(s,o,n);const l=Rv(s,o),h=new URLSearchParams(location.search);let f=h.get("lamp")==="on",d=h.get("tv")==="on",u=-2,p=-10,x=0;a.draw(d?2:-1),l.set(f);function m(){const S=new Date;a.tick(S),c(S)}m();let g=!1;setInterval(()=>{g&&!document.hidden&&!e.domElement.parentElement.hidden&&(m(),n())},1e3);function _(S,w){const{x:M,z:b}=s.worldToLocal(S.clone());if(!(b<0||b>Kt.size.d||M<0||M>Kt.size.w))if(M<Kt.partition.x)w("tv",d?"关电视":"开电视",a.screen.getWorldPosition(new U),2.45);else{const E=l.knob.getWorldPosition(new U);w("lamp",f?"拉绳关灯":"拉绳开灯",E,2.35),w("lamp",f?"拉绳关灯":"拉绳开灯",E.clone().setY(E.y+.43),2.35)}}function v(S){Pv(S==="tv"&&!d);const w=performance.now()/1e3;S==="lamp"?(p=w,f=!f,l.set(f),e.shadowMap.needsUpdate=!0):(d=!d,u=w,a.draw(d?0:-1)),n()}function y(S,w,M){const b=performance.now()/1e3,E=Math.min(.35,b-x);x=b;const A=s.worldToLocal(S.position.clone()),T=S.isPerspectiveCamera&&A.z>=0&&A.z<=Kt.size.d&&A.x>=0&&A.x<=Kt.size.w;T&&!g&&m(),g=T;const C=Math.hypot(A.x-Kt.partition.x,A.z-Kt.innerDoor.z),L=w?1.39*Te.smoothstep(1.12-C,0,.77):0;r.rotation.z=Te.damp(r.rotation.z,L,18,E),l.pull.scale.y=1+.12*Math.sin(Math.PI*Math.min(1,(b-p)/.3)),l.light.castShadow!==(f&&M)&&(l.light.castShadow=f&&M,e.shadowMap.needsUpdate=!0);const D=d&&T&&A.x<Kt.partition.x+.2;return D&&a.draw(b-u),D||b-p<.34||Math.abs(L-r.rotation.z)>.004}return{targets:_,toggle:v,update:y}}const Dv="/ershihuiyi/assets/bgm-BpmMbpJu.mp3";function ef(i,t){const e=i.get("quality");return e==="high"||e==="low"?e:t.hardwareConcurrency>=6&&(t.deviceMemory??8)>=6&&!(t.maxTouchPoints&&t.hardwareConcurrency<10)?"high":"low"}function Lv(){let i,t,e,n;function s(){i=void 0,t=e=0,n=3}return s(),{reset:s,sample(o){if(n>0){n--;return}if(i===void 0){i=o;return}t++;const r=o-i;if(!(r<1e3))return e=t*1e3<28*r?e+1:0,i=o,t=0,e===2?"lower":e?"watch":"ok"}}}function Iv(i){const t=i.index,e=new t.array.constructor(t.count);let n=0,s=t.count-Math.ceil(t.count/36)*12;for(let o=0;o<t.count;o+=12){const r=o%36===0;e.set(t.array.subarray(o,o+12),r?s:n),r?s+=12:n+=12}return t.array.set(e),t.needsUpdate=!0,n}function Nv(i){const t=new Map,e=new Map;return i.traverse(n=>{n.name.startsWith("leaves-")&&!t.has(n.geometry)&&t.set(n.geometry,Iv(n.geometry));for(const s of[n.material].flat())for(const o of[s?.map,s?.bumpMap,s?.normalMap,s?.roughnessMap])o?.isCanvasTexture&&!o.userData.dynamic&&o.image.width>=256&&e.set(o,o.image)}),n=>{for(const[o,r]of t)o.setDrawRange(0,n?o.index.count:r);const s=new Map;for(const[o,r]of e){if(!n&&!s.has(r)){const a=document.createElement("canvas");a.width=r.width/2,a.height=r.height/2,a.getContext("2d").drawImage(r,0,0,a.width,a.height),s.set(r,a)}o.dispose(),o.image=n?r:s.get(r),o.needsUpdate=!0}}}function Uv(i,t,e,n,s){const o=new URLSearchParams(location.search),r=document.querySelector("#quality"),a=Nv(i),c=Lv();let l,h,f,d=0;function u(p,x=!1){const m=p==="high",g=Math.min(devicePixelRatio,m?2:1)*(x?.75:1);if(l!==p){a(m);const _=m?2048:1024;e.shadow.map?.dispose(),e.shadow.map=null,e.shadow.mapSize.set(_,_),t.shadowMap.needsUpdate=!0}t.setPixelRatio(g),n.setAO(m),l=p,h=x,r.options[0].textContent=m?"自动 · 高清":"自动 · 流畅",r.value=f?"auto":p,c.reset(),d=0,s()}return f=o.get("autoperf")!=="off",u(ef(o,navigator)),r.onchange=()=>{f=r.value==="auto",u(f?ef(new URLSearchParams,navigator):r.value)},{get profile(){return l},reset:c.reset,probe(p,x){if(!f||h)return!1;if(!x&&p<d)return c.reset(),!1;const m=c.sample(p);return m==="lower"?(u("low",l==="low"),!1):m==="ok"&&!x?(d=p+2e4,c.reset(),!1):!0}}}function zv(i){const t=document.querySelector("#music"),e=document.querySelector("#enter"),n=new Audio;n.loop=!0;const s="ershihuiyi.music";let o=!0,r=0;try{o=localStorage.getItem(s)!=="off"}catch{}new URLSearchParams(location.search).get("music")==="off"&&(o=!1);async function a(){const l=++r;if(e.hidden=!0,t.setAttribute("aria-pressed",String(o)),t.title=o?"关闭音乐":"开启音乐",!o||document.hidden){n.pause();return}n.src||(n.src=i);try{await n.play()}catch(h){if(l!==r)return;e.textContent=h.name==="NotAllowedError"?"进入院子 ♪":"重试音乐 ♪",e.hidden=!1}}function c(l){o=l;try{localStorage.setItem(s,l?"on":"off")}catch{}a()}return t.onclick=()=>c(!o),e.onclick=()=>c(!0),document.addEventListener("visibilitychange",a),t.disabled=!1,a(),n}const co=(i=0,t=0,e=0)=>new U(i,t,e),sa=i=>Te.clamp(i,0,1),nf=()=>performance.now()/1e3;function Ov(i,t,e,n,s,o,r,a){const c=J=>i.getObjectByName(J),l=c("pump-handle"),h=c("piston"),f=c("bucket-water"),d=f.parent.children.filter(J=>J.name==="ripple"),u=c("swing-pivot"),p=c("swing-seat"),x=c("dates"),m=c("jujube-fruits").geometry,g=Zn.find(J=>J.kind==="jujube"),_=c("pomegranate").getObjectByName("canopy").children.filter(J=>J.name==="pomegranate-fruit"||J.name==="split-pomegranate"),v=c("spout"),y=v.localToWorld(v.geometry.parameters.path.getPoint(1)),S=new Be(new Ti(.013,.009,1,9),new Ae({color:10276564,transparent:!0,opacity:.75,roughness:.09,depthWrite:!1}));S.visible=!1,f.parent.add(S);const w=new Be(new Ti(.012,.023,1,9),new Ae({color:12882769}));w.visible=!1,x.add(w);const M=document.querySelector("#actions"),b=document.querySelector("#pocket"),E=document.querySelector("#feedback");let A=-1/0,T=-1/0,C=-1/0,L=.5,D=.5,N=0,H=0,z,K=[],W="",X=null;const G=J=>{E.textContent=J,clearTimeout(z),z=setTimeout(()=>E.textContent="",2350)};function it(){b.textContent="兜里　石榴 "+N+"　枣 "+H}it();function ct(){const J=t.position,xt=[];function Ft(yt,j,rt,Z,ot){const tt=rt.distanceTo(J);tt<=Z&&xt.push({id:yt,title:j,p:rt,d:tt,item:ot})}o.targets(J,Ft),r.targets(J,Ft),a.targets(J,Ft);for(const yt of[.1,.48,.88])Ft("pump","压水",l.localToWorld(co(yt)),2.05);for(const yt of _)yt.visible&&Ft("fruit","摘石榴",yt.getWorldPosition(co()),Bi.reach,yt);for(const yt of[0,.47,.92])Ft("swing","推秋千",p.localToWorld(co(0,yt)),2.08);return Math.hypot(J.x-g.x,J.z-g.z)<3.05&&J.x<5.1&&H<x.userData.centers.length&&xt.push({id:"date",title:"打枣",p:co(g.x,1.5,g.z),d:2.5}),xt.sort((yt,j)=>yt.d-j.d)}function V(J){if(!J)return;const xt=nf();if(J.id==="pet"){a.pet(xt),s();return}if(J.id==="bellows")return r.pull(xt);if(J.id==="tv"||J.id==="lamp"){o.toggle(J.id);return}if(J.id==="pump"){if(xt-A<3)return;A=xt,D=L,G("压水中 · 连压四下")}else if(J.id==="swing")T=xt,G("推了一把秋千");else if(J.id==="fruit")J.item.visible=!1,N++,n.shadowMap.needsUpdate=!0,G("摘下一个石榴");else{if(X)return;const{centers:Ft,offsets:yt}=x.userData,j=t.position.clone().add(t.getWorldDirection(co()).multiplyScalar(.48));j.y-=.36;let rt=-1,Z=1/0;if(Ft.forEach((tt,dt)=>{if(!tt||J.index!==void 0&&J.index!==dt)return;const Bt=x.localToWorld(tt.clone()).distanceTo(j);Bt<Z&&(rt=dt,Z=Bt)}),rt<0)return;const ot=x.localToWorld(Ft[rt].clone());X={source:j,end:ot,index:rt,ball:new Be(new Pi(.027,10,8),new Ae({color:11352089}))},x.add(X.ball),X.ball.visible=!1,C=xt,G("举起竹竿打枣")}it(),s()}function lt(J,xt=!1,Ft=t){const yt=[];if(Ft.isOrthographicCamera?r.targets(null,(tt,dt,pt)=>yt.push({id:tt,title:dt,p:pt})):yt.push(...ct().filter(tt=>!xt||["tv","lamp","bellows","pet"].includes(tt.id))),!J)return V(yt[0]);const j=yt.find(tt=>tt.id==="date");j&&x.userData.centers.forEach((tt,dt)=>{tt&&yt.push({...j,index:dt,p:x.localToWorld(tt.clone())})});const rt=e.getBoundingClientRect();let Z,ot=Bi.tolerance;for(const tt of yt){const dt=tt.p.clone().project(Ft);if(dt.z<-1||dt.z>1)continue;const pt=Math.hypot(rt.left+(dt.x+1)*rt.width/2-J.clientX,rt.top+(1-dt.y)*rt.height/2-J.clientY);pt<=ot&&(Z=tt,ot=pt)}return V(Z),!!Z}function _t(){const J=ct();K=J.filter((Ft,yt)=>J.findIndex(j=>j.id===Ft.id)===yt);const xt=K.map(Ft=>Ft.title).join(",");xt!==W&&(W=xt,M.replaceChildren(),K.forEach(({id:Ft,title:yt},j)=>{const rt=document.createElement("button");rt.textContent=yt,j===0&&rt.setAttribute("aria-keyshortcuts","E"),rt.dataset.action=Ft,rt.onclick=()=>V(ct().find(Z=>Z.id===Ft)),M.append(rt)}))}function ut(J,xt){const Ft=nf(),yt=Ft-A,j=Ft-C,rt=(xt?0:.054)+.54*Math.exp(-(Ft-T)/4.3);if(u.rotation.x=Math.sin(2.74*Ft)*rt,A!==-1/0){const Z=Math.sin(Math.PI*4*sa(yt/2.8))**2;l.rotation.z=yt>=2.8?.47:.47-.89*Z,h.position.y=.763-.092*Z,L=D+(.92-D)*sa((yt-.7)/2.25);const ot=ai.pump.bucketHeight*L;f.position.y=ot,f.scale.setScalar(1),f.scale.x=f.scale.z=(.106+.04*L)/.126;const tt=y.y-En.platform.height-ot;S.visible=yt>=.7&&yt<2.95,S.position.set(0,ot+tt/2,0),S.scale.y=tt,d.forEach((dt,pt)=>{dt.position.y=ot+.001,dt.scale.setScalar(S.visible?(.14+.78*((yt*1.7+pt/3)%1))/[.22,.42,.71][pt]:1)}),yt>=2.95&&(h.position.y=.763,A=-1/0,l.rotation.z=.47,G("水桶快满了"))}if(X){const{source:Z,end:ot,index:tt,ball:dt}=X,pt=.48,Bt=ot.clone();Bt.y-=.66*(1-sa(j/pt))+.55*sa((j-pt)*2);const It=x.worldToLocal(Z.clone()),Ot=x.worldToLocal(Bt);if(w.visible=j<.93,w.position.copy(It).lerp(Ot,.5),w.scale.y=It.distanceTo(Ot),w.quaternion.setFromUnitVectors(co(0,1,0),Ot.sub(It).normalize()),j>=pt){if(!dt.visible){const{offsets:se,centers:F}=x.userData;m.index.array.fill(0,se[tt],se[tt+1]??m.index.count),m.index.needsUpdate=!0,F[tt]=null,dt.visible=!0,n.shadowMap.needsUpdate=!0}const Xt=ot.clone();Xt.y=Math.max(.035,Xt.y-4.905*(j-pt)**2),dt.position.copy(x.worldToLocal(Xt)),j>pt+Math.sqrt(ot.y/4.905)+.17&&(x.remove(dt),dt.material.dispose(),dt.geometry.dispose(),X=null,H++,it(),G("捡到一颗枣"))}}return J&&_t(),!!X||A!==-1/0||Ft-T<18||!xt&&J}return{animate:ut,interact:lt}}const Fv=[...bt.rooms.map(i=>["z","x",bt.rect.z1,i.door.x]),["x","z",gt.rect.x1,gt.door.z],["x","z",Kt.origin.x+Kt.partition.x,Kt.origin.z+Kt.innerDoor.z],["x","z",Pe.x,(Pe.z0+Pe.z1)/2],["x","z",ds.rect.x0,ds.door.z]];function Bv(i){i.updateMatrixWorld(!0);const t=[],e=[];i.traverse(r=>{if(!r.userData.solid||!r.isMesh)return;if(r.userData.radius){const d=r.getWorldPosition(new U);t.push((u,p,x)=>(r.userData.moving&&r.getWorldPosition(d),Math.hypot(u-d.x,p-d.z)<r.userData.radius+x));return}if(r.geometry.type!=="BoxGeometry"||r.name==="swing-seat")return;const a=new ci().setFromObject(r);if(a.max.y<=0||a.min.y>1.87||r.userData.lintel)return;const c=r.matrixWorld.clone().invert(),l=new U,h=r.getWorldScale(new U),f=(d,u,p=0)=>(l.set(d,a.min.y,u).applyMatrix4(c),Math.abs(l.x)<=.5+p/h.x&&Math.abs(l.z)<=.5+p/h.z);a.max.y<=bt.floor+.001&&r.parent.name!=="pump"&&r.parent.name!=="bellows"?e.push({contains:f,y:a.max.y}):t.push(f)});for(const r of[...Zn,{...dr,trunkRadius:dr.bellyRadius}])t.push((a,c,l)=>Math.hypot(a-r.x,c-r.z)<l+r.trunkRadius+(r.kind==="jujube"?.12:0));for(const r of[gt.stove,Hs.rect,{x0:bt.shrine.x-bt.shrine.width/2,x1:bt.shrine.x+bt.shrine.width/2,z0:bt.rect.z1,z1:bt.rect.z1+bt.shrine.depth}])t.push((a,c,l)=>a>r.x0-l&&a<r.x1+l&&c>r.z0-l&&c<r.z1+l);function n(r,a){let c=0;for(const l of e)l.contains(r,a)&&(c=Math.max(c,l.y));return c}const s=(r,a,c=Bi.radius)=>Math.hypot(r-Te.clamp(r,He.x0,He.x1),a-Te.clamp(a,He.z0,He.z1))>Bi.limit||t.some(l=>l(r,a,c));function o(r,a,c){const l=Math.max(1,Math.ceil(Math.hypot(a,c)/.045));for(let h=0;h<l;h++){const f={x:a/l,z:c/l};for(const[d,u,p,x]of Fv){const m=p-r[d],g=x-r[u];Math.abs(m)<.86&&Math.abs(g)<.52&&Math.abs(f[d])>Math.abs(f[u])*1.5&&(m*f[d]>0||Math.abs(m)<.45)&&(f[u]+=Te.clamp(g,-Math.abs(f[d])*.78,Math.abs(f[d])*.78))}for(const d of["x","z"]){const u=r[d],p=n(r.x,r.z);r[d]+=f[d],(s(r.x,r.z)||n(r.x,r.z)>p+.17)&&(r[d]=u)}}return n(r.x,r.z)}return{height:n,move:o,blocked:s}}function kv(i,t,e,n,s){const o=Bv(i),r=new Set,a=new Map,c=document.querySelector("#stick");let l=!1,h,f,d,u,p=0,x=0,m=!1;const g=t.position,_=(...A)=>Number(A.some(T=>r.has(T)));function v(A=performance.now()){if(!l)return;const T=Math.max(0,(A-d)/1e3);d=Math.max(A,d);const C=_("KeyW","ArrowUp")-_("KeyS","ArrowDown")-x,L=_("KeyD","ArrowRight")-_("KeyA","ArrowLeft")+p,D=T*(_("ShiftLeft","ShiftRight")?Bi.run:Bi.speed)/Math.max(1,Math.hypot(C,L));if(C||L){const N=Math.cos(h),H=Math.sin(h);g.y=ga.eyeHeight+o.move(g,D*(H*C+N*L),D*(-N*C+H*L))}return t.rotation.set(f,-h,0,"YXZ"),t.updateMatrixWorld(),!!(C||L)}function y(A){t.fov=Te.clamp(A,Bi.fov,Bi.wide),t.updateProjectionMatrix(),n()}const S=["KeyW","KeyS","KeyD","KeyA","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","KeyE"];for(const A of["keydown","keyup"])window.addEventListener(A,T=>{!l||!S.includes(T.code)||T.ctrlKey||T.metaKey||T.altKey||(T.target.id==="time"||T.target.id==="quality")&&T.code.startsWith("Arrow")||(T.preventDefault(),!T.repeat&&(v(),A==="keydown"?(r.add(T.code),T.code==="KeyE"&&s()):r.delete(T.code),n()))});function w(){p=x=0,u=null,c.firstElementChild.style.transform=""}function M(){r.clear(),a.clear(),w()}window.addEventListener("blur",M),document.addEventListener("visibilitychange",M);function b(A){if(A.pointerId!==u)return;v();const T=c.getBoundingClientRect(),C=A.clientX-T.left-T.width/2,L=A.clientY-T.top-T.height/2,D=Math.max(T.width*.32,Math.hypot(C,L));p=C/D,x=L/D,c.firstElementChild.style.transform="translate("+p*30+"px,"+x*30+"px)",n()}c.onpointerdown=A=>{u=A.pointerId,c.setPointerCapture(u),b(A)},c.onpointermove=b,c.onlostpointercapture=A=>{u===A.pointerId&&(v(),w(),n())},e.addEventListener("wheel",A=>{l&&(A.preventDefault(),y(t.fov+A.deltaY*(A.deltaMode?2:.06)))},{passive:!1});function E(){const[A,T]=a.values();return Math.max(1,Math.hypot(A.x-T.x,A.y-T.y))}return e.addEventListener("pointerdown",A=>{l&&(e.setPointerCapture(A.pointerId),m=a.size>0,a.set(A.pointerId,{x:A.clientX,y:A.clientY,travel:0}))}),e.addEventListener("pointermove",A=>{const T=a.get(A.pointerId);if(!T)return;const C=a.size>1,L=C?E():0,D=A.clientX-T.x,N=A.clientY-T.y;if(T.x=A.clientX,T.y=A.clientY,T.travel+=Math.hypot(D,N),C){y(t.fov*L/E());return}T.travel>5&&(m=!0),v(),h+=D*.005,f=Te.clamp(f-N*.005,-1.42,1.42),n()}),e.addEventListener("pointerup",A=>{a.delete(A.pointerId)&&(m||s(A))}),e.addEventListener("pointercancel",A=>a.delete(A.pointerId)),{advance:v,get angle(){return-h},fov:y,mode(A){if(M(),l=A,document.body.classList.toggle("walking",A),!A)return;const{x:T,z:C,look:L}=ga.walkStart;h=Math.atan2(L[0],-0),f=0,g.set(T,ga.eyeHeight,C),d=performance.now(),t.zoom=1,y(Bi.fov),v()}}}const Hv=`
  uniform vec3 hazeLight;
  uniform float airDensity;
  uniform float bounce;
  #if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
    uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
  #endif
`,Gv=`
  #if defined(USE_FOG) && defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF) && NUM_DIR_LIGHT_SHADOWS > 0
    float rayLength = length(vViewPosition);
    vec3 eyeRay = -vViewPosition / max(.001, rayLength);
    float forwardLight = max(0.,dot(eyeRay,directionalLights[0].direction));
    vec3 worldNormal = normal * mat3(viewMatrix);
    // Sky-facing surfaces stay cooler than the earth-facing planes.
    float groundFacing = .5-.5*worldNormal.y;
    vec3 soilLight = vec3(1.,.58,.31) * groundFacing;
    outgoingLight += diffuseColor.rgb * soilLight * bounce;
    if (airDensity>0. && rayLength>.65 && rayLength<24.){
      vec3 start = (directionalShadowMatrix[0] * vec4(cameraPosition,1.)).xyz;
      vec3 span = vDirectionalShadowCoord[0].xyz - start;
      float jitter = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float lightPath = 0.;
      for(int i=0;i<8;i++){
        vec3 q = start+span*((float(i)+jitter)/8.);
        lightPath += texture(directionalShadowMap[0],q);
      }
      float veil = (lightPath/8.) * airDensity * min(rayLength,12.) *
        (.12+1.28*pow(forwardLight,5.)) * (1.-smoothstep(14.,24.,rayLength));
      outgoingLight = mix(outgoingLight,hazeLight,veil);
    }
  #endif
`;function Vv(i){const t={value:new Qt},e={value:0},n={value:0},s=new Set;return i.traverse(o=>{if(!(!o.isMesh||!o.receiveShadow||o.userData.skipAO))for(const r of[o.material].flat()){if(!r?.isMeshStandardMaterial||r.transparent||s.has(r))continue;s.add(r);const a=r.onBeforeCompile,c=r.customProgramCacheKey();r.onBeforeCompile=function(l,h){a.call(this,l,h),Object.assign(l.uniforms,{hazeLight:t,airDensity:e,bounce:n}),l.fragmentShader=l.fragmentShader.replace("void main() {",Hv+`
void main() {`).replace("#include <opaque_fragment>",Gv+`
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>c+"-yard-air"}}),o=>{t.value.set(o.sun),e.value=o.id==="dawn"?.015:o.id==="dusk"?.011:0,n.value=o.id==="night"?.048:o.id==="noon"?.098:.115}}function Wv(i){const t=ee(9251),e=[],n=ue(32);Yt(n,16,16,16,"#fffbe9ff","#fff6da00");for(let c=0;c<290;c++)e.push(t()*8-3.8,t()*4,t()*5-2.4);const s=new ap(new We().setAttribute("position",new fe(e,3)),new Bf({map:Je(n),size:.012,blending:Vl,transparent:!0,opacity:.35,depthWrite:!1,color:16768646}));s.userData.skipAO=!0,i.add(s);const o=new Ae({color:2306114,side:ln});function r(c,l){const h=new We;return h.setAttribute("position",new fe(c,3)),h.setIndex(l),h.computeVertexNormals(),new Be(h,o)}const a=[0,1,2].map(()=>{const c=new Gi;c.add(r([0,0,.13,-.043,0,0,.043,0,0,0,.036,.018,-.082,0,-.18,.082,0,-.18,0,0,-.074],[0,1,3,0,3,2,0,2,1,1,6,3,2,3,6,1,4,6,6,5,2]));for(const l of[-1,1])c.add(r([0,0,.06,0,0,-.038,l*.17,.015,.087,l*.166,.01,.02,l*.32,-.047,-.069],[0,1,2,1,3,2,2,3,4]));return i.add(c),c});return(c,l,h)=>{s.visible=h&&(l==="dusk"||l==="dawn"),s.position.set(.33*Math.sin(c*.38),.12*Math.cos(c*.77),.24*Math.sin(c*.54)),a.forEach((f,d)=>{f.visible=h&&l!=="night";const u=c*.244-d*.085;f.position.set(Math.sin(u)*18,9.8+d*.36+.87*Math.sin(u*3),-6-10*Math.cos(u)-d*.8),f.rotation.y=Math.atan2(18*Math.cos(u),10*Math.sin(u));const p=.21+.65*Math.sin(29*c+d)*Math.max(0,Math.sin(2*c+d));f.children[1].rotation.z=-p,f.children[2].rotation.z=p})}}class ja extends Be{constructor(){const t=ja.SkyShader,e=new bn({name:t.name,uniforms:Fi.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:wn,depthWrite:!1});super(new hi(1,1,1),e),this.isSky=!0}}ja.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};function Pu(i,t){const e=Te.degToRad(i),n=Te.degToRad(t);return new U(Math.sin(e)*Math.cos(n),Math.sin(n),Math.cos(e)*Math.cos(n))}const Xv=`
  float h = max(direction.y,0.);
  float toward = max(cosTheta,0.);
  float r = length(direction - vSunDirection);
  float low = 1.-smoothstep(.24,.6,vSunDirection.y);
  float aureole = exp(-r*5.);
  vec3 scattering = texColor / (1. + texColor);
  float heightMix = smoothstep(.035,.60,h);
  vec3 air = mix(horizon * .91,zenith,heightMix);
  air = mix(air, scattering, night ? 0. : .29);
  vec3 glow = mix(vec3(1.,.87,.67),sunTint,low);
  if(night){
    air = mix(horizon*.83,zenith,smoothstep(.0,.52,h));
    air += vec3(.14,.225,.45)*(exp(-r*7.)+.86*exp(-r*29.));
  } else {
    air += glow * (aureole * .91 + 2.4*exp(-r*31.)) * showSunDisc;
    air += glow * low * (.10 + .38*toward*toward) * exp(-5.2*h);
  }

  // Project the view ray to a gently curved cloud layer. Avoid a singular
  // horizon and keep the pattern anchored when orbiting or looking straight up.
  vec2 plane = direction.xz / sqrt(h*h+.021);
  vec2 wind = vec2(1.,.77)*time*.0023;
  vec2 uvLow = (plane-wind)*vec2(1.18,1.87)+vec2(8.92,-3.3);
  float field = fbm(uvLow, time*.0009)+noise(uvLow*13.7)*.076;
  float banks = noise(uvLow*.41);
  float density = field*.52 + banks*.26 + cloudCoverage;
  float cover = smoothstep(.41,.77,density) * smoothstep(.025,.2,h);
  float feather = smoothstep(.03,.63,fbm((plane-wind*.52)*vec2(.64,3.91),0.))*smoothstep(.03,.29,h);
  float edge = 4.*cover*(1.-cover);
  float backlight = pow(toward,6.);
  float silver = .18 + .42*backlight;
  vec3 shade = mix(zenith*.74,horizon*.63,1.-heightMix);
  vec3 sunlit = mix(vec3(1.48,1.68,1.81),cloudTint*(.99+backlight),low);
  vec3 cloud = mix(shade,sunlit,clamp(.64-.32*field+.26*banks,.18,.93));
  cloud += sunlit * edge * silver;
  if(night){
    cloud = air*.42+vec3(.012,.019,.034)*(.6+edge*3.*aureole);
    vec3 grid=direction*112.;
    vec3 cell=floor(grid);
    vec3 hash=fract(cell*vec3(.1031,.11369,.13787));
    hash+=dot(hash,hash.yzx+19.19);
    float seed=fract((hash.x+hash.y)*hash.z);
    vec3 center=.25+.5*fract(hash*hash.yzx);
    float dist=length(fract(grid)-center);
    float star=exp(-dist*dist*mix(225.,76.,seed))*step(.64,seed);
    air+=mix(vec3(.73,.82,1.),vec3(1.,.87,.68),seed)*star*(.28+3.*pow(seed,16.))*smoothstep(.08,.38,h)*showSunDisc;
  }
  air = mix(air,night?cloud:sunlit,feather*(night?.17:.24));
  air = mix(air,cloud,cover*(night?.72:.92));
  float disc = 1.-smoothstep(.014,.0165,r);
  vec3 discLight = night?vec3(2.3,2.9,3.4):vec3(9.,6.7,3.05);
  air += discLight*disc*showSunDisc*(1.-.96*cover)*(1.-.32*feather);
  gl_FragColor = vec4(mix(horizon,air,smoothstep(-.02,.085,direction.y)),1.);
`;function qv(i,t){const e=new ja,n=e.material,s=n.uniforms;e.scale.setScalar(300),e.frustumCulled=!1,e.renderOrder=-10,s.night={value:!1};for(const l of["horizon","zenith","sunTint","cloudTint"])s[l]={value:new Qt};const o=n.fragmentShader;n.fragmentShader=`uniform bool night; uniform vec3 horizon,zenith,sunTint,cloudTint;
`+o.slice(0,o.indexOf("// Clouds"))+Xv+o.slice(o.indexOf("#include <tonemapping_fragment>")),i.add(e);const r=new Lf,a=e.clone(!1);a.material=n,r.add(a);const c=new Map;return{sky:e,advance(l){s.time.value=l},update(l){const h=l.id==="night";if(s.night.value=h,s.sunPosition.value.copy(Pu(l.bearing,l.altitude)),s.horizon.value.set(l.mist),s.zenith.value.set(l.zenith),s.cloudTint.value.set(l.cloud),s.sunTint.value.set(l.sun),s.turbidity.value=l.id==="noon"?3:7,s.rayleigh.value=l.id==="noon"?1.8:2.7,s.cloudCoverage.value=h?.29:.44,!c.has(l.id)){const f=new qa(32,{type:Ln}),d=new Ca(.1,500,f),{value:u}=s.time;s.time.value=0,s.showSunDisc.value=0;const p=s.mieCoefficient.value;s.mieCoefficient.value=6e-4;try{d.update(t,r)}finally{s.mieCoefficient.value=p,s.showSunDisc.value=1,s.time.value=u}c.set(l.id,f)}i.environment=c.get(l.id).texture,i.environmentIntensity=h?.19:.26}}}function Yv(i,t){const e=new Gi,n=ee(814),s=t.getObjectByName("ground").material.clone();s.map=s.map.clone(),s.map.repeat.set(20,20),s.vertexColors=!1,s.bumpMap=s.roughnessMap=null,s.color.set(12166541);const o=new Be(new li(380,380),s);o.rotation.x=-Math.PI/2,o.position.y=-.025,o.receiveShadow=!0,e.add(o),Zv(e);for(let a=0;a<2;a++){const c=ue(2048,384);for(let d=0;d<67;d++){const u=n()*2048,p=96+n()*248,x=11+n()*22;ft(c,"#50463d",u,384-p,4,p);for(let m=0;m<75;m++){const g=n()*Math.PI*2,_=Math.sqrt(n());Mt(c,n()<.5?"#374336":"#4d5039",u+x*_*Math.cos(g),384-p*.62+p*.39*_*Math.sin(g),2+n()*9,4+n()*16)}}for(let d=0;d<9;d++){const u=n()*2048,p=92+n()*187,x=46+n()*41;ft(c,"#806653",u,384-x,p,x),c.fillStyle="#463c37",c.beginPath();for(const[m,g]of[[-14,0],[26,-19],[p-22,-19],[p+15,0]])c.lineTo(u+m,384-x+g);c.fill()}const l=new a0(c.canvas);l.colorSpace=gn;const h=new Ae({map:l,side:ln,alphaTest:.42}),f=48+a*15;for(let d=0;d<10;d++){const u=d*Math.PI/5+a*.32,p=6+a*2+n()*3,x=new Be(new li(f*.66,p),h);x.position.set(Math.sin(u)*f,p/2-.2,Math.cos(u)*f),x.rotation.y=u,e.add(x)}}const r=new Set;return e.traverse(a=>{if(!a.isMesh||r.has(a.material))return;const c=a.material;r.add(c);const l=c.onBeforeCompile,h=c.customProgramCacheKey();c.onBeforeCompile=function(f,d){l.call(this,f,d),f.vertexShader=`varying float fieldHeight;
`+f.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        fieldHeight=(modelMatrix*vec4(transformed,1.)).y;
      `),f.fragmentShader=`varying float fieldHeight;
`+f.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          float bank=1.-smoothstep(0.,7.5,fieldHeight);
          float edge=smoothstep(fogNear-3.,fogFar,vFogDepth*(1.+.31*bank));
          float veil=smoothstep(fogNear-3.,fogNear+14.,vFogDepth)*(.13+.30*bank);
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,edge+(1.-edge)*veil);
        #endif
      `)},c.customProgramCacheKey=()=>h+"-field-mist"}),i.add(e),e}function Zv(i){const t=ue(1024),e=ee(1468),n=new he;ft(t,"#a88b55");const s=["#99a45d","#bd994c","#b7a052","#88904e","#acaa68","#6e814b"];for(let h=0;h<1024;){const f=52+e()*105;for(let d=0;d<1024;){const u=60+e()*170;ft(t,s[Math.floor(e()*s.length)],d,h,u-4,f-3);for(let p=0;p<u-6;p+=4)ft(t,"#3c402533",d+p,h,1.4,f-3);d+=u}h+=f}ft(t,"#ccae7e",412,0,24,1024),ft(t,"#c3a670",0,590,1024,23);for(let h=0;h<1e3;h++)Yt(t,e()*1024,e()*1024,5+e()*48,h%2?"#ffe9a12a":"#202f1e39");for(let h=0;h<4100;h++){const f=pe*e(),d=1+e()*.26;Yt(t,512+d*Math.cos(f)*94,512+d*Math.sin(f)*105,4+e()*12,e()<.55?"#a9935252":"#79814542")}Hn(t,.88);const o=new Be(new li(112,112),new Ae({map:Je(t),roughness:1}));o.rotation.x=-Math.PI/2,o.position.y=-.018,o.receiveShadow=!0,i.add(o);const r=new he,a=ue(256,384);for(let h=0;h<140;h++){const f=e()*319+29,d=128+(e()-.5)*180*Math.sin(f*Math.PI/384)**.63;for(let u=0;u<58;u++){const p=e()*pe,x=e()**.68*21;Mt(a,u%2?"#efe7bd":"#b8c79f",d+Math.cos(p)*x,f+Math.sin(p)*x*1.36,1+e()*4,1+e()*4)}}const c=[k(-12,0,-5),k(15,0,-2),k(-9,0,-15),k(10,0,-17)];for(let h=0;h<46+c.length;h++){const f=e()*pe,d=c[h-46]||de(f,22+25*e());for(let u=0;u<4;u++){const p=d.clone().add(de(e()*pe,5*e())),x=3+e()*6;if(!(Math.abs(p.x)<(h<46?14:11)&&Math.abs(p.z)<(h<46?16:13))){n.tube([p,p.clone().add(k(.2,x*.62,0))],[.14,.046],7825493,7);for(let m=0;m<3;m++){const g=de(f+m*1.047,1+e()*1.2),_=r.points.length/3;for(let v=0;v<=1;v++)for(let y=0;y<=1;y++){const S=p.clone().addScaledVector(g,y*2-1);S.y=x*(.18+.81*v)+e()*.32,r.vertex(S,oe(h%5?6585422:11770454,.23+.75*v),y,v)}r.indices.push(_,_+1,_+2,_+1,_+3,_+2)}}}}for(let h=0;h<990;h++){const f=h%2?1:-1,d=h%4<2?k(e()*15,0,0):k(0,0,e()*18);if(h%4<2)d.x-=7.5,d.z=f*(9+e()**2*1.2);else if(d.z-=9,d.x=f*(7.5+e()**2*.9),f<0&&d.z>5.2&&d.z<7.8)continue;const u=.13+e()**2*.46;for(let p=0;p<7;p++)n.leaf(d,p*2.4,u*(.6+.76*e()),.028,.4+e(),oe(p%3?7832124:11376970,.54+e()))}const l=r.build(i,"distant-groves",{map:Je(a),alphaTest:.51,roughness:1});l.castShadow=!1,l.userData.skipAO=!0,l.material.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(mat3(viewMatrix)*vec3(.18,1.,.22));
    `)},n.build(i,"hedgerows").castShadow=!1}function $v(){const i=ue(192);return ft(i,"#9e754e"),Yt(i,106,79,117,"#fffbe5","#ffbc6c00"),Hn(i,.18),Je(i)}function Kv(i){const t=typeof document<"u"?$v():null,e=[],n=[];for(const{room:s,bulb:o,spill:r,power:a}of s_){const c=s==="kitchen"?gt:bt,l=i.getObjectByName(s),[h,f,d]=o,u=c.height-kn.slab-f,p=new Be(new Ti(.006,.006,u,7),new Ae({color:4074530}));p.position.set(h,f+u/2,d);const x=new Be(new Pi(.058,14,12),new Ae({color:16774356}));x.scale.y=1.31,x.position.set(h,f,d);const m=new yo(16756305,0,c===gt?3.1:4.5);m.position.set(h,f-.1,d);const g=new yo(16757338,0,c===gt?5.95:6.4);g.position.fromArray(r),l.add(p,x,m,g),e.push({light:m,glass:x,door:g,power:a})}return i.traverse(s=>{s.userData.litPane&&s.userData.litPane!=="manual"&&(s.material.emissiveMap=t,n.push(s))}),s=>{for(const{light:o,glass:r,door:a,power:c}of e)o.intensity=s?c:0,a.intensity=s?c*.31:0,r.material.emissive.set(s?16758355:0).multiplyScalar(7);for(const o of n)for(const r of new Set([o.material,o.userData.original,o.userData.accent]))r&&r.emissive.set(s?16752434:0).multiplyScalar(o.userData.litPane==="kitchen"?1.26:4.3)}}function Jv(i){const t=new Gi,e=ee(921),n=ue(128);for(let l=0;l<22;l++)Yt(n,44+e()*40,44+e()*40,23+e()*18,"#ffffff45","#ffffff00");const s=new a0(n.canvas),o=new Qt;for(let l=0;l<29;l++){const h=new ip(new Uf({map:s,transparent:!0,depthWrite:!1}));h.userData.skipAO=!0,t.add(h)}const{x:r,top:a,z:c}=gt.chimney;return t.position.set(r,a,c),i.add(t),{g:t,advance(l,h){o.set(h.mist),t.children.forEach((f,d)=>{const u=(l/9.5+d/t.children.length)%1,p=u*u*4.14;f.position.set(p+.29*u*Math.sin(18*u+l*.74),u*4.18+.095*u*Math.sin(d+l*.6),p*.77+.11*Math.sin(u*11)),f.scale.setScalar(.31+u*2.46+.21*Math.sin(d*4.6)*u),f.material.rotation=d+l*.13,f.material.color.set(9669764).lerp(o,Math.min(1,u*1.9)),f.material.opacity=h.smoke*.47*(1-u)**1.46*(.89+.11*Math.sin(d*2.41))})}}}const Ma={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Eo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jv=new Xa(-1,1,1,-1,0,1);class Qv extends We{constructor(){super(),this.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fe([0,2,0,0,2,0],2))}}const tM=new Qv;class g0{constructor(t){this._mesh=new Be(tM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,jv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class eM extends Eo{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof bn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Fi.clone(t.uniforms),this.material=new bn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new g0(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sf extends Eo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class nM extends Eo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class iM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new mt);this._width=n.width,this._height=n.height,e=new Bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eM(Ma),this.copyPass.material.blending=yn,this.timer=new tm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sf!==void 0&&(r instanceof sf?n=!0:r instanceof nM&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class sM extends Eo{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class oM extends Eo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fi.clone(oa.uniforms),this.material=new Qf({name:oa.name,uniforms:this.uniforms,vertexShader:oa.vertexShader,fragmentShader:oa.fragmentShader}),this._fsQuad=new g0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ra={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new mt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new _e},cameraProjectionMatrixInverse:{value:new _e},cameraWorldMatrix:{value:new _e},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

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
		}`},aa={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Ol={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function rM(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=aM(t),n=e.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){const a=e[r],c=2*Math.PI*a/n,l=new U(Math.cos(c),Math.sin(c),0).normalize();s[r*4]=(l.x*.5+.5)*255,s[r*4+1]=(l.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}const o=new Ha(s,t,t);return o.wrapS=hs,o.wrapT=hs,o.needsUpdate=!0,o}function aM(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),o=t-1;for(let r=1;r<=e;){if(s===-1&&o===t?(o=t-2,s=0):(o===t&&(o=0),s<0&&(s=t-1)),n[s*t+o]!==0){o-=2,s++;continue}else n[s*t+o]=r++;o++,s--}return n}const la={defines:{SAMPLES:16,SAMPLE_VECTORS:Cu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new mt},cameraProjectionMatrixInverse:{value:new _e},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Cu(i,t,e){const n=lM(i,t,e);let s="vec3[SAMPLES](";for(let o=0;o<i;o++){const r=n[o];s+=`vec3(${r.x}, ${r.y}, ${r.z})${o<i-1?",":")"}`}return s}function lM(i,t,e){const n=[];for(let s=0;s<i;s++){const o=2*Math.PI*t*s/i,r=Math.pow(s/(i-1),e);n.push(new U(Math.cos(o),Math.sin(o),r))}return n}class cM{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,o;const r=.5*(Math.sqrt(3)-1),a=(t+e)*r,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,f=(c+l)*h,d=c-f,u=l-f,p=t-d,x=e-u;let m,g;p>x?(m=1,g=0):(m=0,g=1);const _=p-m+h,v=x-g+h,y=p-1+2*h,S=x-1+2*h,w=c&255,M=l&255,b=this.perm[w+this.perm[M]]%12,E=this.perm[w+m+this.perm[M+g]]%12,A=this.perm[w+1+this.perm[M+1]]%12;let T=.5-p*p-x*x;T<0?n=0:(T*=T,n=T*T*this._dot(this.grad3[b],p,x));let C=.5-_*_-v*v;C<0?s=0:(C*=C,s=C*C*this._dot(this.grad3[E],_,v));let L=.5-y*y-S*S;return L<0?o=0:(L*=L,o=L*L*this._dot(this.grad3[A],y,S)),70*(n+s+o)}noise3d(t,e,n){let s,o,r,a;const l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),f=Math.floor(e+l),d=Math.floor(n+l),u=1/6,p=(h+f+d)*u,x=h-p,m=f-p,g=d-p,_=t-x,v=e-m,y=n-g;let S,w,M,b,E,A;_>=v?v>=y?(S=1,w=0,M=0,b=1,E=1,A=0):_>=y?(S=1,w=0,M=0,b=1,E=0,A=1):(S=0,w=0,M=1,b=1,E=0,A=1):v<y?(S=0,w=0,M=1,b=0,E=1,A=1):_<y?(S=0,w=1,M=0,b=0,E=1,A=1):(S=0,w=1,M=0,b=1,E=1,A=0);const T=_-S+u,C=v-w+u,L=y-M+u,D=_-b+2*u,N=v-E+2*u,H=y-A+2*u,z=_-1+3*u,K=v-1+3*u,W=y-1+3*u,X=h&255,G=f&255,it=d&255,ct=this.perm[X+this.perm[G+this.perm[it]]]%12,V=this.perm[X+S+this.perm[G+w+this.perm[it+M]]]%12,lt=this.perm[X+b+this.perm[G+E+this.perm[it+A]]]%12,_t=this.perm[X+1+this.perm[G+1+this.perm[it+1]]]%12;let ut=.6-_*_-v*v-y*y;ut<0?s=0:(ut*=ut,s=ut*ut*this._dot3(this.grad3[ct],_,v,y));let J=.6-T*T-C*C-L*L;J<0?o=0:(J*=J,o=J*J*this._dot3(this.grad3[V],T,C,L));let xt=.6-D*D-N*N-H*H;xt<0?r=0:(xt*=xt,r=xt*xt*this._dot3(this.grad3[lt],D,N,H));let Ft=.6-z*z-K*K-W*W;return Ft<0?a=0:(Ft*=Ft,a=Ft*Ft*this._dot3(this.grad3[_t],z,K,W)),32*(s+o+r+a)}noise4d(t,e,n,s){const o=this.grad4,r=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,f,d,u,p;const x=(t+e+n+s)*c,m=Math.floor(t+x),g=Math.floor(e+x),_=Math.floor(n+x),v=Math.floor(s+x),y=(m+g+_+v)*l,S=m-y,w=g-y,M=_-y,b=v-y,E=t-S,A=e-w,T=n-M,C=s-b,L=E>A?32:0,D=E>T?16:0,N=A>T?8:0,H=E>C?4:0,z=A>C?2:0,K=T>C?1:0,W=L+D+N+H+z+K,X=r[W][0]>=3?1:0,G=r[W][1]>=3?1:0,it=r[W][2]>=3?1:0,ct=r[W][3]>=3?1:0,V=r[W][0]>=2?1:0,lt=r[W][1]>=2?1:0,_t=r[W][2]>=2?1:0,ut=r[W][3]>=2?1:0,J=r[W][0]>=1?1:0,xt=r[W][1]>=1?1:0,Ft=r[W][2]>=1?1:0,yt=r[W][3]>=1?1:0,j=E-X+l,rt=A-G+l,Z=T-it+l,ot=C-ct+l,tt=E-V+2*l,dt=A-lt+2*l,pt=T-_t+2*l,Bt=C-ut+2*l,It=E-J+3*l,Ot=A-xt+3*l,Xt=T-Ft+3*l,se=C-yt+3*l,F=E-1+4*l,Ie=A-1+4*l,Jt=T-1+4*l,be=C-1+4*l,At=m&255,De=g&255,Wt=_&255,$t=v&255,I=a[At+a[De+a[Wt+a[$t]]]]%32,R=a[At+X+a[De+G+a[Wt+it+a[$t+ct]]]]%32,q=a[At+V+a[De+lt+a[Wt+_t+a[$t+ut]]]]%32,vt=a[At+J+a[De+xt+a[Wt+Ft+a[$t+yt]]]]%32,ht=a[At+1+a[De+1+a[Wt+1+a[$t+1]]]]%32;let wt=.6-E*E-A*A-T*T-C*C;wt<0?h=0:(wt*=wt,h=wt*wt*this._dot4(o[I],E,A,T,C));let Rt=.6-j*j-rt*rt-Z*Z-ot*ot;Rt<0?f=0:(Rt*=Rt,f=Rt*Rt*this._dot4(o[R],j,rt,Z,ot));let et=.6-tt*tt-dt*dt-pt*pt-Bt*Bt;et<0?d=0:(et*=et,d=et*et*this._dot4(o[q],tt,dt,pt,Bt));let st=.6-It*It-Ot*Ot-Xt*Xt-se*se;st<0?u=0:(st*=st,u=st*st*this._dot4(o[vt],It,Ot,Xt,se));let Et=.6-F*F-Ie*Ie-Jt*Jt-be*be;return Et<0?p=0:(Et*=Et,p=Et*Et*this._dot4(o[ht],F,Ie,Jt,be)),27*(h+f+d+u+p)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,o){return t[0]*e+t[1]*n+t[2]*s+t[3]*o}}class gi extends Eo{constructor(t,e,n=512,s=512,o,r,a){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=rM(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Bn(this.width,this.height,{type:Ln,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new bn({defines:Object.assign({},ra.defines),uniforms:Fi.clone(ra.uniforms),vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader,blending:yn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Vp,this.normalMaterial.blending=yn,this.pdMaterial=new bn({defines:Object.assign({},la.defines),uniforms:Fi.clone(la.uniforms),vertexShader:la.vertexShader,fragmentShader:la.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new bn({defines:Object.assign({},aa.defines),uniforms:Fi.clone(aa.uniforms),vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,blending:yn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new bn({uniforms:Fi.clone(Ma.uniforms),vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Xl,blendDst:Wo,blendEquation:_i,blendSrcAlpha:Wl,blendDstAlpha:Wo,blendEquationAlpha:_i}),this.blendMaterial=new bn({uniforms:Fi.clone(Ol.uniforms),vertexShader:Ol.vertexShader,fragmentShader:Ol.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:df,blendSrc:Xl,blendDst:Wo,blendEquation:_i,blendSrcAlpha:Wl,blendDstAlpha:Wo,blendEquationAlpha:_i}),this._fsQuad=new g0(null),this._originalClearColor=new Qt,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new Bs;s.format=Hi,s.type=Os,this.normalRenderTarget=new Bn(this.width,this.height,{minFilter:tn,magFilter:tn,type:Ln,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Cu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case gi.OUTPUT.Off:break;case gi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=yn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case gi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=yn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case gi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=yn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case gi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case gi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=yn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case gi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=yn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,o){t.getClearColor(this._originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(o||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_renderOverride(t,e,n,s,o){t.getClearColor(this._originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,o=e.clearAlpha||o,s!=null&&(t.setClearColor(s),t.setClearAlpha(o||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(r)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new cM,n=t*t*4,s=new Uint8Array(n);for(let r=0;r<t;r++)for(let a=0;a<t;a++){const c=r,l=a;s[(r*t+a)*4]=(e.noise(c,l)*.5+.5)*255,s[(r*t+a)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(r*t+a)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(r*t+a)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}const o=new Ha(s,t,t,ii,Rn);return o.wrapS=hs,o.wrapT=hs,o.needsUpdate=!0,o}}gi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};class hM extends gi{_overrideVisibility(){super._overrideVisibility(),this.scene.traverseVisible(t=>{(t.userData.skipAO||t.isSprite||t.material?.transparent)&&(this._visibilityCache.push(t),t.visible=!1)})}}function fM(i,t){const e=new iM(i),n=new sM(t,null),s=new oM;let o;function r(a){(!o||a!==o.camera)&&(o?(e.removePass(o),o.dispose()):e.addPass(n),n.camera=a,o=new hM(t,a,1,1),o.updateGtaoMaterial({radius:.38,thickness:.28,samples:8}),o.blendIntensity=.65,e.insertPass(o,1),e.passes.includes(s)||e.addPass(s));const{width:c,height:l}=i.domElement;(o.width!==c||o.height!==l)&&e.setSize(c/i.getPixelRatio(),l/i.getPixelRatio()),e.render()}return r.dispose=()=>{o?.dispose(),s.dispose(),e.dispose()},r}function uM(i,t,e,n,s,o){const r=new $p,a=Wv(i);i.add(r),e.toneMapping=Fa,e.outputColorSpace=gn;const{sky:c,update:l,advance:h}=qv(i,e),f=Yv(i,t),d=Jv(i),u=Kv(t),p=Vv(t);for(const b of[c,f,s])b.userData.skipAO=!0;const x=new URLSearchParams(location.search);let m;const g=document.querySelector("#time"),_=document.querySelector("#clock"),v=document.querySelector("#times");let y;function S(b){const E=y=Oo.find(A=>A.id===b)||Oo[2];g.value=String(Oo.indexOf(E)),_.textContent=E.clock,g.setAttribute("aria-valuetext",E.label+" "+E.clock);for(const A of v.children)A.setAttribute("aria-pressed",String(A.dataset.time===E.id));n.position.copy(Pu(E.bearing,E.lightAngle)).multiplyScalar(25),n.color.set(E.sun),n.intensity=E.power,r.color.set(E.sky),r.groundColor.set(E.ground),r.intensity=E.fill,p(E),l(E),u(E.id==="night"),e.shadowMap.needsUpdate=!0,o()}for(const b of Oo){const E=document.createElement("button");E.dataset.time=b.id,E.textContent=b.label,E.onclick=()=>S(b.id),v.append(E)}g.oninput=()=>S(Oo[+g.value].id),S(x.get("time"));const w=new o0,M=new Qt;return{setAO(b){b&&!m&&(m=fM(e,i)),!b&&m&&(m.dispose(),m=null)},setTime:S,get period(){return y},render(b,E,A,T){const C=!!b.isPerspectiveCamera;a(A,y.id,C),h(A),c.visible=f.visible=C,s.visible=!C,c.position.copy(b.position);const L=E==="orbit"?Math.max(3,b.position.length()-6):8;w.near=L,w.far=L+y.range*(E==="orbit"?.56:.71),w.color.set(y.mist),i.fog=C?w:null,i.background=C?null:M.set(y.id==="night"?1516344:16183521),d.g.visible=T&&(C||E==="kitchen"),d.g.visible&&d.advance(A,y),m?m(b):e.render(i,b)}}}const Xn=(i,t)=>Math.exp(-i*i-t*t);function dM(i,t,e){const{x:n,y:s,z:o}=t;if(i==="yard"&&e){const c=.84+.11*Math.sin(n*7+o*13)+.06*Math.cos(n*17-o*7),l=Xn((n-En.x)/1.04,(o-En.z-.36)/.94),h=Math.max(0,gt.rect.z0-o,o-gt.rect.z1),f=Xn((n-gt.rect.x1)/.26,h/.3)+Xn((o-bt.rect.z1)/.44,0),d=Xn((n-gt.rect.x1-.36)/.81,(o-gt.door.z)/.51)+Xn((n-Pe.x)/1.25,(o-(Pe.z0+Pe.z1)*.5)/.7);return 1+(.052*Math.sin(n*2+o*.5)*Math.cos(3.1*o-n*.73)+.031*Math.cos(n*7+o*3))+c*(.16*d-.38*l-.21*f)}if(i==="step"){const c=bt.steps,l=bt.rooms.reduce((h,{door:f})=>h+Xn((n-f.x)/.55,0),0);if(e){const h=bt.rect.z1+Math.round((bt.floor-s)/c.rise+1)*c.run-o;return .88+.15*l+.12*Xn(h/.045,0)}return .85-.26*Xn(s%c.rise/.047,0)}if(i!=="brick"||e||Math.abs(o-bt.rect.z1)>.005)return 1;let a=.97+.065*(Math.sin(n*3.4+s)*Math.cos(s*3.7-n*2))-.24*Xn((s-bt.floor)/.28,0)-.19*Xn((s-bt.height+.13)/.21,0);for(const c of bt.rooms)for(const l of c.windows){const h=bt.floor+l.sill-s;if(h<0||h>1.3)continue;const f=Math.abs(n-l.x),d=Xn((f-l.width*.5)/.088,h/.65);a-=d*(.25+.067*Math.sin(52*n+h*4))+.18*Xn(f/(l.width*.61),h/.26)}return a}function pM(i,{face:t}){const e=ee(624),n=[[gt.rect.x1+.51,gt.door.z,.16],[bt.rooms[0].door.x,-2.81,1.02],[bt.rooms[1].door.x,-2.78,-.68],[Pe.x+.86,6.54,-.22],[En.x-.24,En.z+1.42,.61],[.88,1.08,-.56]];for(const[s,o,r]of n){const a=ue(256);for(let l=0;l<20;l++){const h=64+e()*125,f=68+e()*120;Yt(a,h,f,18+e()*50,l%2?"#57331429":"#fff5c42c")}for(let l=0;l<6;l++){const h=53+e()*129,f=49+e()*120;a.save(),a.translate(h,f),a.rotate((e()-.5)*1.1);for(let d=0;d<15;d++){const u=e()*20,p=e()*16;jt(a,d%3?"#5c371948":"#ffe4ab7c",.6+2*e(),[[u,p],[u+6+e()*13,p+e()*2],[u+19+e()*25,p-2+e()*4]])}a.restore()}const c=t(i,a,s,.001,o,1.05,1.05);c.name="earth-scuff",c.rotation.set(-Math.PI/2,0,r),c.material.depthWrite=!1,c.material.opacity=.68,c.raycast=()=>{}}}function mM(i){const t=new he,e=ee(9273);function n(s){const o=e()*pe,r=.065+e()*.12,a=[11827240,14065207,9797684,8410407,14923347][Math.floor(e()*5)],c=(f,d,u)=>s.clone().add(de(o,f*r,d*r)).add(de(o+Math.PI/2,u*r)),l=t.points.length/3;t.vertex(c(.39,.095,0),oe(a,1.15),0,0);const h=[[0,0],[.04,-.33],[.24,-.31],[.38,-.52],[.56,-.32],[.61,-.18],[1,0],[.63,.18],[.48,.4],[.29,.31],[.1,.34]];h.forEach(([f,d],u)=>{t.vertex(c(f,e()*.052,d),oe(a,.67+.42*e()),0,0),t.indices.push(l,l+1+(u+1)%h.length,l+1+u)}),t.tube([c(-.32,.04,0),c(.38,.108,0),c(.96,.043,0)],[.0016,.0012,3e-4],15054947,4)}for(const s of Zn.slice(0,2))for(let o=0;o<57;o++){const r=de(e()*pe,.42+e()**1.6*3.45,.004).add(k(s.x,0,s.z));r.x>-4.24&&r.x<4.93&&r.z>-3.04&&n(r)}for(let s=0;s<445;s++){const o=k(-4.42+e()*9.4,.002,-3+e()*8.2),r=.005+e()**3*.02;t.oval(o,r,r*.32,r*.73,s%3?10255963:13941133,5)}for(const[s,o,r,a]of[[-4.38,.34,0,2.5],[-3.04,5.2,0,2.57],[4.97,3.31,0,2.26],[4.96,-3,0,5.86],[-2.5,8.47,5,0],[-6.99,3.15,0,2]])for(let c=0;c<30;c++){const l=k(s+r*e(),.001,o+a*e()),h=.04+e()**2*.21;for(let f=0;f<15;f++){const d=e()*pe,u=h*e(),p=l.clone().add(de(d,.09*e()));t.tube([p,p.clone().add(de(d,u*.26,u*.74)),p.clone().add(de(d,u*.83,u))],[.005,.006,2e-4],f%4?8949824:12755044,3)}}t.build(i,"autumn-litter")}function gM(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new We;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){const f=i[h];let d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const f=[];for(let d=0;d<i.length;++d){const u=i[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(const h in o){const f=of(o[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in r){const f=r[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let x=0;x<r[h].length;++x)u.push(r[h][x][d]);const p=of(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function of(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new ri(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){const x=h.getComponent(d,p);a.setComponent(d+f,p,x)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const xM=new U(0,1,0),Fl=i=>new U(...i),$n=[-1,1],Fn=(i,t=.44,e=.32,n=null)=>new Ae({color:i,roughness:t,metalness:e,map:n});function Du(i,t,e){const{x:n,z:s,rot:o}=$a[e],r=t.frame(i,e,n,0,s,(o-90)*Math.PI/180),a=new Map;function c(_,v,y,S,w){const M=new Be(v,_);return M.position.set(y,S,w),a.has(_)||a.set(_,[]),a.get(_).push(M),M}function l(_,v,y,S,w,M,b,E=0){return c(_,E?new oi(w,M,b,2,E):new hi(w,M,b),v,y,S)}function h(_,v,y,S,w,M,b){const E=c(_,new Pi(1,20,12),v,y,S);return E.scale.set(w,M,b),E}function f(_,v,y,S,w=10,M=S){const b=Fl(v),E=Fl(y),A=E.clone().sub(b),T=c(_,new Ti(M,S,A.length(),w),...b.lerp(E,.5).toArray());return T.quaternion.setFromUnitVectors(xM,A.normalize()),T}function d(_,v,y,S=24){return c(_,new Rs(new yi(v.map(Fl)),S,y,8),0,0,0)}function u(_,v,y,S,w,M,b=0,E=Math.PI*2){const A=c(_,new Wa(w,M,12,Math.ceil(52*E/(2*Math.PI)),E),v,y,S);return A.rotation.z=b,A}function p(_,v,y,S,w,M,b){const E=c(_,new li(w,M),v,y,S);b<0&&(E.rotation.y=Math.PI)}function x(_,v,y){const S=t.box(r,0,_,.6,0,v,1,y);S.name=e+"-bounds",S.visible=!1,S.userData.solid=!0}function m(_,v,y,S,w="#281809bc"){const M=ue(128);Yt(M,64,64,64,w);const b=t.face(r,M,_,.003,v,y,S);b.material.depthWrite=!1,b.rotation.x=-Math.PI/2}function g(){for(const[_,v]of a){const y=gM(v.map(w=>{w.updateMatrix();const M=w.geometry.applyMatrix4(w.matrix);return M.index?M.toNonIndexed():M})),S=t.part(r,y,_,0,0,0);S.name=_.name||e+"-parts"}return r}return{piece:c,box:l,oval:h,bar:f,bend:d,ring:u,panel:p,contact:m,obstacle:x,finish:g,chrome:Fn(13883342,.24,.42),iron:Fn(3880755,.68),rubber:Fn(2630692,.94,.01),leather:Fn(2169882,.56,.03)}}const Ls=.55,Is=28*.0254/2;function _M(i,t){const{ring:e,bar:n,chrome:s,black:o,rubber:r,contact:a}=i,c=t*Ls,l=Is;e(r,c,l,0,l-.022,.022),e(s,c,l,0,l-.049,.01).scale.z=1.5,n(s,[c,l,-.077],[c,l,.077],.022,24);for(const d of $n)e(s,c,l,d*.036,.029,.006),n(o,[c,l,d*.071],[c,l,d*.084],.013,6);for(let d=0;d<36;d++){const u=d*Math.PI/18,p=u+(d%4<2?.89:-.89);n(s,[c+.028*Math.cos(p),l+.028*Math.sin(p),d%2?.036:-.036],[c+.307*Math.cos(u),l+.307*Math.sin(u),0],.00156,5)}const h=t>0?.88:.58,f=t>0?3.74:3.42;e(o,c,l,0,.377,.009,h,f-h).scale.z=3.53;for(const d of $n)e(s,c,l,.029*d,.374,.002,h,f-h),n(s,[c,l,.055*d],[c-.362,l+.086,.027*d],.003);a(c,0,.42,.144)}function vM(i){const{bar:t,bend:e,chrome:n,black:s,gold:o}=i,r=[-.038,.307,0],a=[-.214,.938,0],c=[.388,.938,0],l=[.435,.737,0];for(const[h,f]of[[a,c],[r,a],[r,l],[l,c]]){t(s,h,f,.019,18);for(const d of $n)t(o,[h[0],h[1],d*.0188],[f[0],f[1],d*.0188],.00185,6)}for(const h of $n){const f=[-Ls,Is,.052*h];t(s,f,[-.045,.317,.034*h],.012),t(s,f,[-.211,.928,.015*h],.01),e(s,[[.432,.744,.013*h],[.447,.696,.048*h],[.501,.438,.055*h],[Ls,Is,.055*h]],.014),t(n,[-.55,.349,.049*h],[-.642,.018,.141*h],.008),t(s,[-.669,.012,.141*h],[-.617,.012,.141*h],.012);for(const d of[-.803,-.459])t(n,[-Ls,Is,.062*h],[d,.782,.076*h],.006);t(n,[-.841,.782,.076*h],[-.323,.782,.076*h],.007),t(n,[-.323,.782,.076*h],[-.205,.875,.026*h],.006)}for(let h=0;h<7;h++){const f=-.84+h*.086;t(n,[f,.782,-.076],[f,.782,.076],.0055)}e(n,[[-.777,.798,-.057],[-.52,.804,-.057],[-.475,.815,0],[-.52,.804,.057],[-.777,.798,.057]],.004)}function MM(i){const{bar:t,ring:e,bend:n,chrome:s,leather:o,oval:r,black:a,rubber:c}=i;t(s,[-.214,.93,0],[-.239,1.025,0],.015);for(const l of $n){const h=l*.056;t(s,[-.329,.991,h],[-.153,1.044,0],.005);const f=[];for(let d=0;d<=44;d++){const u=d*Math.PI/5;f.push([-.31+.023*Math.cos(u),.994+d*.00146,h+.023*Math.sin(u)])}n(s,f,.0036,60)}r(o,-.284,1.066,0,.099,.032,.094),r(o,-.195,1.067,0,.102,.024,.043),t(s,[.388,.928,0],[.361,1.066,0],.016),t(s,[.361,1.066,0],[.437,1.078,0],.014);for(const l of $n)n(s,[[.437,1.078,0],[.438,1.081,.125*l],[.401,1.105,.235*l],[.306,1.097,.266*l],[.185,1.091,.268*l]],.012),t(c,[.29,1.097,.266*l],[.161,1.09,.268*l],.017,16),n(s,[[.326,1.099,.258*l],[.335,1.058,.263*l],[.204,1.039,.267*l]],.005),n(a,[[.333,1.058,.262*l],[.512,.92,.182*l],[.515,.83,.067*l],[.449,.766,.035*l]],.003);t(a,[.353,1.093,.249],[.353,1.129,.249],.009),r(s,.353,1.135,.249,.034,.024,.034),e(a,.353,1.13,.249,.033,.003).rotation.x=Math.PI/2,t(a,[.353,1.127,.26],[.306,1.121,.244],.006),t(s,[.416,.816,0],[.532,.816,0],.037,24,.049),r(Fn(16771522),.532,.816,0,.009,.044,.044)}function yM(i){const{piece:t,bar:e,box:n,black:s,chrome:o,ring:r,gold:a,rubber:c}=i,l=new Ga,h=1.603,f=4.49;l.absarc(-Ls,Is,.057,h,f,!1),l.absarc(-.038,.307,.122,f,h+2*Math.PI,!1),l.closePath(),t(s,new _r(l,{depth:.033,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),0,0,.077),r(a,-Ls,Is,.114,.05,.0018,h,f-h),r(a,-.038,.307,.114,.115,.0018,f,2*Math.PI+h-f);for(const d of[h,f]){const u=(p,x,m)=>[p+Math.cos(d)*m,x+Math.sin(d)*m,.114];e(a,u(-Ls,Is,.05),u(-.038,.307,.115),.0018)}for(const d of $n){const u=-.038+.094*d,p=.307-.137*d;e(o,[-.038,.307,.124*d],[u,p,.124*d],.011),e(o,[u,p,.124*d],[u,p,.235*d],.008),n(c,u,p,.189*d,.072,.029,.1,.007)}}function SM(i,t){const e=Du(i,t,"bicycle");e.black=Fn(1644827,.3,.16),e.gold=Fn(14723911);for(const n of $n)_M(e,n);return vM(e),MM(e),yM(e),e.obstacle(0,1.83,.184),e.obstacle(.325,.325,.564),e.obstacle(-.04,.32,.452),e.contact(-.18,0,1.96,.51,"#301b0a61"),e.finish()}function Lu(i){const t=ue(1024,256),e=ee(i?235:724);if(ft(t,"#3867ae"),i){for(const s of[32,213])ft(t,"#f3ead2",18,s,988,6);t.fillStyle="#fff6de",t.font='bold 144px "Noto Sans CJK SC","Microsoft YaHei",sans-serif',t.textAlign="center",t.fillText("时",157,174),t.fillText("风",867,174)}for(let s=0;s<80;s++)Yt(t,e()*1024,220+e()*80,30+e()*116,"#bb885832");for(let s=0;s<330;s++){const o=e()*1024,r=s<130?e()*256:e()*21+(s%2?235:0),a=.5+e()**4*6;Mt(t,"#cab39188",o,r,a*1.8,a*.8),Mt(t,"#694029",o,r-.6,a*1.5,a*.64);for(let c=0;c<6;c++)Mt(t,"#914b29b3",o+(e()-.5)*a*5,r+(e()-.5)*a*2,e()*2)}Hn(t,i?.76:.52);const n=Fn(16777215,.74,.12,Je(t));return n.name=i?"shifeng":"faded-blue",n}function Iu(i,t,e,n,s){const{bar:o,ring:r,box:a,rubber:c,iron:l,rim:h,dust:f,contact:d}=i,u=s*.47,p=n-u-.004;r(c,t,n,e,p,u).scale.z=1.16;for(let m=0;m<40;m++){const g=m*Math.PI/20,_=a(f,t+(n-.011)*Math.cos(g),n+(n-.011)*Math.sin(g),e,.018,n*.109,s*.76);_.rotation.z=g,_.rotateX(m%2?.22:-.22)}const x=n-1.68*u;o(h,[t,n,e-s*.38],[t,n,e+s*.38],x,40);for(const m of $n){const g=e+m*s*.39;r(h,t,n,g,x*.94,.012),r(f,t,n,g,x*.73,.007),o(h,[t,n,g],[t,n,g+m*.026],x*.65,28,x*.52),o(l,[t,n,g+m*.025],[t,n,g+m*.05],x*.29,16);for(let _=0;_<6;_++){const v=_*Math.PI/3,y=t+x*.42*Math.cos(v),S=n+x*.42*Math.sin(v);o(l,[y,S,g+m*.025],[y,S,g+m*.039],.012,6)}}d(t,e,.85,.54)}function bM(i){const{box:t,bar:e,iron:n,blue:s,edge:o,panel:r,rubber:a}=i,c=Lu(!0);t(n,-.93,.704,0,2.23,.105,1.39),t(s,-.93,.778,0,2.24,.055,1.46),t(s,-2.03,1.03,0,.044,.49,1.42);for(const l of[.83,1.23])t(o,-2.06,l,0,.036,.042,1.46);for(const l of $n){t(s,-.93,1.03,.708*l,2.24,.49,.044),r(c,-.93,1.03,.733*l,2.23,.485,l);for(const h of[.795,1.255])t(o,-.93,h,.729*l,2.26,.039,.036);for(const h of[-2.03,.17])t(o,h,1.03,.737*l,.04,.5,.033),t(n,h,1.131,.757*l,.056,.12,.018);for(const h of[-1.81,-1.18,-.62,.02])t(s,h,.774,l*.742,.075,.105,.024),e(n,[h-.06,.771,l*.762],[h+.06,.771,l*.762],.018);t(n,-.37,.5,.426*l,3.49,.14,.092);for(const h of[-1.88,-.45])t(n,h,.602,.426*l,.08,.19,.082);t(a,-1.52,.42,.591*l,.025,.49,.263).rotation.z=.13,t(o,-1.1,.75,.569*l,.81,.035,.33),Iu(i,-1.1,.591*l,.355,.208)}e(n,[-1.1,.355,-.59],[-1.1,.355,.59],.066),t(s,.18,1.185,0,.058,.88,1.443,.028);for(const l of[.994,1.27,1.59])t(o,.145,l,0,.042,.045,1.446)}function wM(i){const{box:t,bar:e,bend:n,ring:s,iron:o,leather:r,rubber:a,chrome:c,dust:l}=i;t(o,.54,.68,0,.55,.58,.79),t(l,.54,.73,0,.39,.43,.86),t(r,.54,.974,0,.458,.138,1.245,.055),t(r,.254,1.109,0,.093,.305,1.224,.035).rotation.z=.09,t(a,.54,.657,.5,.48,.516,.135);for(let h=0;h<25;h++)t(o,.54,.427+h*.019,.572,.463,.006,.012);for(const h of[.303,.777])t(o,h,.657,.58,.024,.522,.022);for(let h=0;h<6;h++)t(l,.54,.51+h*.05,-.405,.375,.021,.082);s(o,.54,.66,-.502,.206,.04).scale.z=1.42,s(l,.54,.66,-.55,.209,.015);for(let h=0;h<6;h++){const f=h*Math.PI/3;e(o,[.54,.66,-.515],[.54+.2*Math.cos(f),.66+.2*Math.sin(f),-.515],.022)}e(l,[.54,.66,-.405],[.54,.66,-.586],.067,24),n(o,[[.429,.58,-.36],[.368,.54,-.667],[.306,.69,-.676],[.306,1.65,-.676]],.033),e(l,[.306,1,-.676],[.306,1.427,-.676],.058,16),e(o,[.306,1.64,-.676],[.306,1.659,-.676],.042,16);for(const h of $n){t(o,1.126,.389,h*.425,.711,.064,.442);for(let f=0;f<9;f++)for(let d=0;d<6;d++)t(l,.838+f*.071,.425,h*(.24+d*.064),.044,.009,.012).rotation.y=(f+d)%2?.72:-.72;e(c,[.856,.429,h*.382],[.94,.55,h*.382],.012),t(a,.94,.558,h*.382,.093,.023,.065)}}function EM(i){const{box:t,ring:e,oval:n,bar:s,bend:o,iron:r,chrome:a,rubber:c,blue:l,edge:h}=i;Iu(i,1.715,0,.31,.165),e(l,1.715,.31,0,.373,.022,-.19,Math.PI+.38).scale.z=5.4,t(l,1.351,.966,0,.139,.599,1.064,.062).rotation.z=.209,t(h,1.287,1.243,0,.15,.087,1.061,.042).rotation.z=.21,s(r,[1.37,1.059,0],[1.51,1.09,0],.151,36),s(a,[1.504,1.089,0],[1.544,1.098,0],.143,36),n(Fn(16772541,.18,.07),1.543,1.097,0,.04,.124,.124).rotation.z=.21,s(r,[1.16,.949,0],[1.16,1.29,0],.031);for(const f of $n){s(r,[1.715,.31,f*.141],[1.429,.957,f*.141],.042),s(a,[1.71,.31,f*.142],[1.57,.628,f*.142],.045),t(l,1.423,.652,f*.49,.29,.604,.071,.034).rotation.z=.209,o(a,[[1.16,1.28,0],[1.163,1.29,f*.21],[1.105,1.36,f*.343],[.936,1.363,f*.4]],.018),s(c,[1.061,1.36,f*.358],[.896,1.363,f*.415],.027),o(r,[[1.066,1.36,f*.354],[1.14,1.52,f*.515],[1.129,1.615,f*.59]],.012);const d=t(r,1.127,1.685,f*.591,.055,.211,.15,.026);d.rotation.x=f*.14,t(a,1.097,1.685,f*.591,.009,.187,.129,.004).rotation.x=f*.14,n(Fn(13994549),1.435,1.047,f*.411,.045,.05,.074)}}function TM(i,t){const e=Du(i,t,"tricycle");return Object.assign(e,{blue:Lu(!1),edge:Fn(3233927,.65),rim:Fn(13946036,.56),dust:Fn(5721413,.86,.08)}),bM(e),wM(e),EM(e),e.contact(-.35,0,5.3,2.3),e.obstacle(-.93,2.26,1.52),e.obstacle(.899,1.402,1.31),e.obstacle(1.84,.48,.32),e.finish()}const xo=new Map;function AM(i){if(xo.has(i))return xo.get(i);const t=ue(192,256),e=ee(319);t.translate(96,254),t.scale(1,-1),t.beginPath(),t.moveTo(0,0);for(const o of[1,-1]){if(t.save(),t.scale(o,1),i==="wutong"||i==="bean")t.bezierCurveTo(55,-15,102,26,i==="bean"?74:89,99),t.bezierCurveTo(75,172,18,201,0,253);else if(i==="loofah")for(const[r,a]of[[20,14],[53,5],[52,17],[65,13],[64,24],[76,34],[54,58],[45,77],[69,69],[67,78],[90,86],[82,92],[96,112],[89,115],[96,151],[75,133],[72,145],[56,133],[30,132],[29,176],[37,180],[29,204],[20,201],[19,227],[12,222],[0,254]])t.lineTo(r,a);else for(let r=0;r<=44;r++){const a=r/44;t.lineTo((i==="flowers"&&r%2?81:91)*Math.sin(Math.PI*a)**.8,252*a)}t.lineTo(0,0),t.restore()}const n=t.createLinearGradient(-96,0,96,0);n.addColorStop(0,"#c6c78e"),n.addColorStop(.47,"#eeedc4"),n.addColorStop(.54,"#d4dfa3"),n.addColorStop(1,"#f8f1bc"),t.fillStyle=n,t.fill(),t.clip();for(let o=0;o<28;o++)Yt(t,e()*188-94,e()*250,7+24*e(),o%4?"#374c202a":"#f8ba5966");for(let o=0;o<1400;o++)Mt(t,e()<.5?"#4c5a291b":"#ffffef25",192*e()-96,253*e(),1+e()*2,2);for(const o of[-1,1])for(let r=0;r<8;r++){const a=9+24*r;jt(t,"#ffffd685",1.15,[[0,a],[o*47,a+30],[o*84,a+71]])}if(["loofah","bean","wutong","jujube"].includes(i))for(const o of[-1,1])for(const[r,a]of i==="loofah"?[[72,34],[94,149],[31,204]]:[[79,151]]){jt(t,"#fff8bbbf",2.6,[[0,0],[o*r*.52,a*.37],[o*r,a]]);for(let c=2;c<9;c++){const l=c*.1;jt(t,"#fff4bb7c",1.3,[[o*r*l,a*l*.86],[o*(r*l+22),a*l*.9+8]])}}jt(t,"#ffffdabe",2.7,[[0,0],[0,246]]);const s=Je(t);return s.anisotropy=1,xo.set(i,s),s}const Nu={value:0};class Qa extends he{attach(t,e,n=.015){const s=this.build(t,"leaves-"+e,{alphaTest:.39,roughness:e==="pomegranate"?.39:.77});if(!s)return;s.userData.skipAO=!0,typeof document<"u"&&(s.material.map=AM(e));const o=r=>{r.uniforms.seconds=Nu,r.vertexShader=`uniform float seconds;
`+r.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float phase = position.x * 1.8 + position.z * 1.1 + position.y * 2.0;
        float gust = sin(seconds * 1.7 + phase) + 0.36 * sin(seconds * 3.4 - phase * 1.6);
        transformed += vec3(1.,0.34,0.28) * gust * uv.y * ${n.toFixed(4)};
      `)};return s.customDepthMaterial=new tu({depthPacking:hd}),s.customDepthMaterial.onBeforeCompile=o,s.customDepthMaterial.customProgramCacheKey=()=>"wind-depth-"+n,s.material.onBeforeCompile=r=>{o(r),r.fragmentShader=r.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        reflectedLight.indirectDiffuse += diffuseColor.rgb * irradiance * 0.044;
        #if NUM_DIR_LIGHTS > 0
          float through = max(0.,-dot(normal,directionalLights[0].direction));
          float forwardGlow=pow(max(0.,dot(-normalize(vViewPosition),directionalLights[0].direction)),4.);
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*directionalLights[0].color*vec3(1.,.91,.47)*through*(.036+.105*forwardGlow);
        #endif
      `)},s.material.customProgramCacheKey=()=>"breeze-"+n,s}}function Oc(i){if(typeof document>"u")return{};if(!xo.has("bark"+i)){const e=ue(512),n=ee(452),s=i==="jujube";ft(e,"#dad3c9");for(let r=0;r<22e3;r++){const a=n()*512,c=n()*512;Mt(e,n()<.5?"#574b3f40":"#fffbe633",a,c,n()*3,n()*9)}for(let r=0;r<(s?340:160);r++){let a=n()*512,c=n()*650-140;const l=Array.from({length:9},()=>[a+=n()*9-4.5,c+=n()*(s?31:9)]);jt(e,s?"#36291da8":"#4933283a",1+4*n(),l),jt(e,"#fff3d57a",1.1,l.map(([h,f])=>[h+3,f]))}for(let r=0;r<215;r++){let a=n()*512,c=n()*640-128;const l=Array.from({length:12},()=>[a+=n()*5-2.5,c+=3+n()*10]);jt(e,"#3723113d",2+n()*6,l),jt(e,"#fff9d666",1.6,l.map(([h,f])=>[h-2,f]))}const o=Je(e);xo.set("bark"+i,o)}const t=xo.get("bark"+i);return{map:t,bumpMap:t,bumpScale:i==="jujube"?.022:.007}}function Na(i,t,e,n,s){const o=s==="red"||s==="pink",r=o?9:s==="ginger"?13:5,a=de(e,.87,o?.39:.69).normalize(),c=de(e+Math.PI/2,1),l=c.clone().cross(a);for(let h=0;h<(o?3:1);h++)for(let f=0;f<r;f++){const d=f*pe/r+h*1.84,u=c.clone().multiplyScalar(Math.cos(d)).addScaledVector(l,Math.sin(d)),p=u.clone().cross(a),x=n*(1-h*.22)*(1+.11*Math.cos(d*3+h)),m=s==="ginger"?.16:s==="loofah"?.52:.43,g=s==="red"?15800628:s==="pink"?16738191:16758281;for(let _=0;_<=3;_++){const v=_/3;for(let y=-2;y<=2;y++){const S=y/2,w=v*(1-.18*S*S*v)+(y===0?-.046*v:0),M=m*S*[.04,.65,1,.74][_],b=v*(.14+h*.16+.21*S*S+.093*Math.sin(3*d+S*4))+.062*Math.sin(v*Math.PI),E=t.clone().addScaledVector(u,x*w).addScaledVector(p,x*M).addScaledVector(a,x*b+n*h*.119),A=i.points.length/3,T=oe(g,.34+.71*w+.08*h+.13*Math.sin(f*4+h));T.lerp(oe(o?16757164:16772485,1),v**4*(o?.13:.52)),i.vertex(E,T,v,S),_&&y>-2&&i.indices.push(A-6,A-5,A,A-6,A,A-1)}}}if(!o){const h=n*(s==="ginger"?.26:.19);i.oval(t.clone().addScaledVector(a,h*.44),h,h,h,s==="ginger"?10902284:15892751)}}const{pitch:rf,height:Go,halfWidth:af,loofah:[lf,RM]}=ai.trellis,zi=(Hs.rect.x0+Hs.rect.x1)/2;function PM(i){const t=Math.floor((i.z1-i.z0)/rf);return Array.from({length:t+1},(e,n)=>(i.z0+i.z1)/2+(n-t/2)*rf)}function CM(i,t,e,n,s,o,r){const a=[];for(let h=0;h<=32;h++){const f=i.clone().lerp(t,h/32).add(de(h*.91,.044));if(a.push(f),h%2||h<4)continue;const d=h*1.23+n()+i.z*2.7,u=f.clone().add(de(d,.112,.029));o.tube([f,u],.004,7771704,4);const p=.15+.092*n();for(let x=-1;x<=1;x++){const m=p*(e?.83:1.12);s.leaf(u,d+1.41*x,m,m*(e?.72:.99),n()*1.19-.87,oe(e?6525243:5539123,.56+.81*n()),n()*1.8-.9)}if(!e&&h%6===0){const x=u.clone().add(de(d,.064,.082));o.tube([u,x],.003,9607231,4),Na(o,x,d,.047,"loofah");const m=Array.from({length:25},(g,_)=>x.clone().add(k(.016*Math.sin(_),_*.005,.016*(1-Math.cos(_)))));o.tube(m,.0019,8758583,3)}}const c=[],l=i.x<zi?1:-1;for(let h=0;h<=16;h++){const f=h/16,d=f*pe+i.z,u=a.at(-1).clone().add(k(.12*Math.sin(d)*f,.053*Math.sin(f*5)-f*f*(.26+.19*Math.cos(i.z)),l*f*.46));if(c.push(u),h%2)continue;const p=(e?.15:.21)*(1.15-.52*f);for(const x of[-1,1])s.leaf(u,d*.53+x*1.48,p,p*(e?.75:.91),.28*Math.cos(d)-.43*f,oe(e?8562504:6787651,.81+f*.44),.52*Math.sin(d*3))}o.tube(c,.0036,8033580,4),o.tube(a,.005,6718770,4);for(const h of[12,21,28]){if(!e&&n()<.23)continue;const f=a[h+Math.round(2*Math.sin(i.z*13+h+i.x))],d=f.clone().add(de(i.x>zi?0:Math.PI,.235,.015));o.tube([f,d],.006,7704633,4);for(let u=0;u<(e?4:1);u++){const p=e?.21+n()*.22:lf+n()*(RM-lf),x=n()*.083-.044,m=n()*.117-.059,g=Array.from({length:7},(_,v)=>{const y=v/6;return d.clone().add(k(x*y+(e?.024:.045)*Math.cos(i.z*9+h)*Math.sin(y*3),-p*y,m*y))});if(e)r.tube(g,[.004,.008,.008,.008,.007,.006,.001],oe(11587416,.68+n()*.48),5);else{const _=.88+.14*Math.sin(i.z*14+h);r.tube(g,[.009,.019,.029,.034,.039,.037,.014].map(y=>y*_),(y,S)=>oe(y<2?5800751:8497740,(S%2?.72:1.13)*(.83+y*.045)),14);const v=g.at(-1);r.oval(v,.015*_,.009,.015*_,8954695),o.tube([v,v.clone().add(k(.004,-.017,.002)),v.clone().add(k(-.002,-.026,.006))],[.008,.005,.002],8869415,5)}}}}function DM(i,t){const e=Le(i,"beds","garden"),n=ee(370);for(const s of Hs.beds){const o=s.crop==="豆角",r=Le(e,o?"beans":"loofahs"),a=new he,c=new he,l=new Qa,h=new he,f=PM(s),d=s.z1-s.z0;for(const u of[-1,1]){const p=new he,x=ee(496),m=Math.ceil(d*18);for(let g=0;g<=m;g++)for(let _=0;_<=10;_++){const v=_/10,y=g/m,S=zi+u*af+(v-.5)*(.64+.08*x()),w=s.z0+y*d,M=(.114+.029*x())*Math.sin(v*Math.PI)**.64*Math.min(1,26*y+.45,26*(1-y)+.45);p.vertex(k(S,M,w),oe(9726018,.65+x()*.42),v*.44,y*d*.5);const b=g*11+_;_&&g&&p.indices.push(b-12,b-1,b,b-12,b,b-11)}p.build(r,"ridge",{map:t.paint("yard").map})}a.tube([k(zi,Go,s.z0-.05),k(zi,Go,s.z1+.05)],.026,13279587,9);for(const u of f){for(const p of[-1,1]){const x=k(zi+p*af,.08,u),m=k(zi-p*.065,Go+.18+n()*.09,u+p*.024);a.tube([x,m],[.026,.016],oe(13608537,n()*.39+.79),9);for(let g=1;g<9;g++){const _=x.clone().lerp(m,g/9);a.tube([_,_.clone().add(k(0,.014))],.029-.0011*g,9660469,7)}CM(x,m,o,n,l,c,h)}for(const p of[-.03,0,.03])a.tube([k(zi-.061,Go+p,u),k(zi+.061,Go+p,u)],.014,8544312)}a.build(r,"bamboo"),c.build(r,"vine"),l.attach(r,o?"bean":"loofah",.019),h.build(r,o?"pods":"gourds")}}function LM(i){const{x0:t,x1:e,z0:n,z1:s}=Ps.jerusalemArtichoke,{clumps:o,stems:r,height:[a,c]}=ai.ginger,l=Le(i,"ginger","ginger"),h=ee(847),f=new he,d=new Qa,u=new he;for(let p=0;p<o;p++)for(let x=0;x<r;x++){const m=x*2.4,g=k(t+(e-t)*(p+.5)/o,0,n+.5+h()*(s-n-.92)).add(de(m,.32*h())),_=a+h()*(c-a),v=.18+h()*.22,y=[];for(let S=0;S<=13;S++){const w=S/13,M=g.clone().add(de(m,v*w*w,w*_));if(y.push(M),S<3||S>12)continue;const b=S*2.48+m;for(let E=0;E<2;E++){const A=(.26+h()*.17)*(1.19-w*.61);d.leaf(M,b+E*Math.PI,A,A*.55,h()*1.31-.86,oe(6915895,h()*.7+.33+.37*w),h()-.5)}if(S===11&&h()>.44){const E=M.clone().add(de(b,.185,.212));f.tube([M,E],.005,7373366),Na(u,E,b,.069,"ginger")}}f.tube(y,y.map((S,w)=>.019-w*.001),S=>oe(S<5?9798456:6454574,1),7),Na(u,y.at(-1),h()*pe,.063+h()*.044,"ginger")}f.build(l,"stalks"),u.build(l,"sunflowers"),d.attach(l,"ginger",.028)}function IM(i,t){const{x:e,z:n,r:s}=$a.impatiens,{count:o,height:[r,a]}=ai.impatiens,c=Le(i,"flowers","flowers");vu(c,t,e,n,s*1.16);const l=new Qa,h=new he,f=new he,d=ee(256);for(let u=0;u<o;u++){const p=u*2.4,x=r+d()*(a-r),m=k(e,0,n).add(de(p,Math.sqrt(u/o)*s*.63)),g=[];for(let _=0;_<=16;_++){const v=m.clone().add(de(p+.12*Math.sin(_),.085*_/16,x*_/16));if(g.push(v),!(_<2)){for(let y=0;y<3;y++){const S=p+_*1.3+y*2.09,w=(.084+d()*.068)*(1-Math.max(0,_-12)*.14);l.leaf(v,S,w,.32*w,d()*.77-.59+(_/16)**3*.92,oe(6460213,.59+d()*.69),d()-.5)}if(_>=4){const y=p+_*2.39,S=v.clone().add(de(y,.04,.012));h.tube([v,S],.0024,7967794,4),d()<.22||_===16?h.oval(S,.007,.012,.007,9812807):Na(f,S,y,.021+d()*.012,d()<.21||_===10&&u===2?"pink":"red")}}}h.tube(g,g.map((_,v)=>.013-63e-5*v),_=>oe(11223088,.8).lerp(oe(9020491,1),Math.min(1,_/6)),9)}h.build(c,"balsam-stems"),f.build(c,"double-flowers"),l.attach(c,"flowers",.007)}function NM(i,{part:t,paint:e,frame:n,box:s,drum:o}){const{x:r,z:a,height:c,rimRadius:l,bellyRadius:h,baseRadius:f}=dr,d=Le(i,"vat","vat");d.position.set(r,0,a);const u=t(d,Ds([[0,0],[f,0],[f,.033],[h-.04,.28]]),e(11894098),0,0,0);u.userData.solid=!0;const p=e("pottery"),x=t(d,Ds([[h-.04,.28],[h-.012,.38],[h,.52],[h-.005,.61],[l-.012,c-.062],[l+.012,c-.038],[l+.012,c-.01],[l,c],[l-.031,c],[l-.043,c-.04],[h-.031,.58],[f,.06],[0,.06]]),p,0,0,0);x.userData.solid=!0,o(d,0,0,c-.094,0,l-.018,l-.018,.002,48).material=Ka;for(const m of[0,1]){const g=n(d,"half-lid",m?h+.015:0,m?l+.013:c+.01,0),_=new Ga;_.absarc(0,0,l+.013,Math.PI/2,1.5*Math.PI),_.closePath();const v=t(g,new _r(_,{depth:.027,bevelEnabled:!1}),e("plank"),0,0,0);v.rotation.x=-Math.PI/2;for(const y of[-.16,.16])s(g,"wood",-.164,.04,y,.279,.025,.033);m&&(g.rotation.z=1.87)}}function UM(i,t){for(const e of[R_,NM,DM,LM,IM,TM,SM,mM,pM])e(i,t);t.finish(i.getObjectByName("swing-seat"),"plank",11307363);for(const e of i.getObjectByName("stones").children)t.finish(e,"cement",7701905)}const cf={type:"change"},x0={type:"start"},Uu={type:"end"},ca=new ka,hf=new Oi,zM=Math.cos(70*Te.DEG2RAD),je=new U,An=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bl=1e-6;class OM extends im{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:mo.ROTATE,MIDDLE:mo.DOLLY,RIGHT:mo.PAN},this.touches={ONE:fo.ROTATE,TWO:fo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new Ei,this._lastTargetPosition=new U,this._quat=new Ei().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bh,this._sphericalDelta=new bh,this._scale=1,this._panOffset=new U,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new U,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=BM.bind(this),this._onPointerDown=FM.bind(this),this._onPointerUp=kM.bind(this),this._onContextMenu=YM.bind(this),this._onMouseWheel=VM.bind(this),this._onKeyDown=WM.bind(this),this._onTouchStart=XM.bind(this),this._onTouchMove=qM.bind(this),this._onMouseDown=HM.bind(this),this._onMouseMove=GM.bind(this),this._interceptControlDown=ZM.bind(this),this._interceptControlUp=$M.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ee.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cf),this.update(),this.state=Ee.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=An:n>Math.PI&&(n-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=je.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(ca.origin.copy(this.object.position),ca.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ca.direction))<zM?this.object.lookAt(this.target):(hf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ca.intersectPlane(hf,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Bl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bl||this._lastTargetPosition.distanceToSquared(this.target)>Bl?(this.dispatchEvent(cf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?An/60*this.autoRotateSpeed*t:An/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;je.copy(s).sub(this.target);let o=je.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(An*this._rotateDelta.x/e.clientHeight),this._rotateUp(An*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function FM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function BM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function kM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Uu),this.state=Ee.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function HM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case mo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ee.DOLLY;break;case mo.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}break;case mo.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(x0)}function GM(i){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function VM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(i.preventDefault(),this.dispatchEvent(x0),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Uu))}function WM(i){this.enabled!==!1&&this._handleKeyDown(i)}function XM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case fo.ROTATE:if(this.enableRotate===!1){this.state=Ee.NONE;break}this._handleTouchStartRotate(i),this.state=Ee.TOUCH_ROTATE;break;case fo.PAN:if(this.enablePan===!1){this.state=Ee.NONE;break}this._handleTouchStartPan(i),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case fo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ee.TOUCH_DOLLY_PAN;break;case fo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(x0)}function qM(i){switch(this._trackPointer(i),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ee.NONE}}function YM(i){this.enabled!==!1&&i.preventDefault()}function ZM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $M(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KM(i,{part:t}){const e=ee(118);for(const{id:n,height:s,rect:o}of m0){const r=[],a=[],c=Math.max(o.z1-o.z0,o.x1-o.x0);for(let h=0;h<c*12;h++){const f=o.x0+(o.x1-o.x0)*e(),d=o.z0+(o.z1-o.z0)*e();for(let u=0;u<11;u++){const p=f+.08*e()-.04,x=d+.08*e()-.04,m=new Qt([10787408,7041337,9138998,6447150][u%4]);r.push(p-.008,s,x,p+.008,s,x+.008,p+e()*.14-.07,s+.035+e()*.15,x+e()*.12-.06);for(const g of[.45,.5,1])a.push(m.r*g,m.g*g,m.b*g)}}const l=new We;l.setAttribute("position",new fe(r,3)),l.setAttribute("color",new fe(a,3)),l.computeVertexNormals(),t(i.getObjectByName("wall-"+n),l,new Ae({side:ln,vertexColors:!0}),0,0,0)}}function JM(i,t){const{width:e,height:n}=i.canvas,s=e/10,o=n/20,r=ee(706);ft(i,"#c9bda9"),ft(t,"#36fc00");for(let a=0;a<20;a++)for(let c=0;c<10;c++){const l=(c+a%2*.5)*s,h=a*o,f=r(),d=(r()-.5)*1.3,u=f<.13?"#bb8d79":f<.27?"#caa78c":f<.49?"#cda08d":f<.74?"#bf927e":"#c69c85",p=1.7+r(),x=1.5+r()*.7,m=o-1.4-r(),g=[[p,x+2+r()*3],[p+1,x],[.29*s,x+d],[.8*s,x],[s-3-r()*3,x+.6],[s-2,x+2],[s-2.2,m-1],[s-5,m],[.53*s,m-d],[p+2,m],[p,m-3]];for(const _ of l+s>e?[l,l-e]:[l])for(const v of[i,t]){v.save(),v.translate(_,h),v.beginPath();for(const y of g)v.lineTo(...y);v.closePath(),v.fillStyle=v===i?u:"rgb("+(158+f*35)+",232,0)",v.fill(),v.clip(),ft(v,v===i?"#ffebbf7a":"#92ec00",0,x,s,1.6),ft(v,v===i?"#622f2380":"#61f600",0,m-2.2,s,3),ft(v,v===i?"#6d463550":"#7ef900",p,0,2,o),v.restore()}for(let _=0;_<12;_++){const v=l+s*r(),y=h+(_%2?m:x),S=.5+r()**3*3.9;Mt(i,_%3?"#e2d3ba99":"#72493487",v,y,S*1.3,S*.77),Mt(t,"#4af900",v,y,S*1.3,S*.77)}for(let _=0;_<24;_++){const v=l+3+(s-6)*r(),y=h+4+(o-8)*r(),S=.4+r()**4*1.7;Mt(i,_%3?"#6c3b2d68":"#ffe6ba8c",v,y,S,S*.66),Mt(t,"#6ae900",v,y,S,S*.66)}r()<.24&&Yt(i,l+s*r(),h+o/2,o*.48,"#82524754"),r()<.12&&Mr(i,r,l+s*r(),h,3+r()*6)}}function jM(i,t){const{width:e,height:n}=i.canvas,s=e/5,o=ee(113);ft(t,"#99bd00");for(let c=0;c<5;c++){const l=s*c;ft(i,["#9c6538","#a57142","#8d5830","#a86e39","#956138"][c],l,0,s,n);const h=Array.from({length:3},(d,u)=>[l+s*(.17+.66*o()),(u+.25+.56*o())*n/3,4+7*o()]);for(let d=0;d<165;d++){const u=l+o()*s,p=o()*n-390,x=[];for(let g=0;g<54;g++){const _=p+g*8;let v=2.5*Math.sin(_*.016+u*.08)+Math.sin(_*.031+u*.032)+o();for(const[y,S,w]of h)v+=Math.sign(u-y)*w*1.6*Math.exp(-(((u-y)/(w*3))**2+((_-S)/(w*5))**2));x.push([u+v,_])}const m=.55+2*o()**3;jt(i,d%4?"#35190945":"#ffdfa257",m,x),jt(t,d%4?"#57990080":"#d5c00070",m,x)}for(const[d,u,p]of h)for(let x=5;x>0;x--)Mt(i,x%2?"#4926199a":"#bd7b4199",d,u,p*x*.23,p*x*.52,.06),Mt(t,x%2?"#69a100":"#9bb500",d,u,p*x*.23,p*x*.52,.06);const f=l+s;for(const d of[l,f]){ft(i,"#28160ec9",d-1.6,0,3.2,n),ft(t,"#39ef00",d-2,0,4,n);for(let u=0;u<65;u++){const p=o()*n;ft(i,u%3?"#44251069":"#ffd88b61",d+o()*7-4,p,o()*4,8+o()*82)}}for(let d=0;d<9;d++){const u=l+o()*s,p=n*o()**3*.26;jt(i,"#38201299",o()*2+.7,[[u,n],[u+2,n-p*.62],[u-2,n-p]])}}Cs(i,[[0,"#3619076a"],[.25,"#ffbf5020"],[.46,"#97552a00"],[.87,"#2e160e60"],[1,"#180e0bb0"]]);for(let c=0;c<180;c++){const l=o()*e,h=n-o()**3*n*.14;Mt(i,c%2?"#ebc28b59":"#2b160c62",l,h,1+o()*3,2+o()*8)}const r=e*.79,a=n*.52;Yt(i,r,a,98,"#edb06c83"),Yt(t,r,a,105,"#8d6e00");for(let c=0;c<70;c++){const l=o()*6.28,h=28+o()*32;Mt(i,c%2?"#38220f50":"#ffdc985c",r+Math.cos(l)*h,a+Math.sin(l)*h*.65,o()*5,o()+.2,l+1.57)}}function QM(i,t){const e=ee(190),n=i.canvas.width;ft(i,"#c5a675"),ft(t,"#8af500");for(let o=0;o<275;o++){const r=n*e(),a=n*e();Yt(i,r,a,7+e()*35,o%3?"#8559332c":"#fff0b73a")}for(let o=0;o<16500;o++){const r=n*e(),a=n*e(),c=.38+1.9*e()**4,l=e()*Math.PI;Mt(i,o%3?"#67432672":"#ffebbc93",r,a,c,c*.6,l),Mt(t,o%3?"#57f600":"#c7e600",r,a,c,c*.6,l)}for(let o=0;o<125;o++){const r=n*e(),a=n*e(),c=1+e()**3*3.4;Mt(i,"#62452f80",r+1,a+1,c*1.4,c),Mt(i,o%3?"#a38057":"#dec294",r,a,c*1.2,c*.8),Mt(t,"#d4df00",r,a,c*1.3,c),Mt(i,"#ffecc689",r-.5,a-c*.42,c*.77,c*.28)}function s(o,r,a,c){const l=[[o,r]];for(let h=0;h<c;h++){a+=e()*.95-.475;const f=3+e()*6;o+=f*Math.cos(a),r+=f*Math.sin(a),l.push([o,r]),h===5&&c>9&&s(o,r,a+1.18,6)}jt(i,"#ffe2a34a",3.4,l),jt(i,"#583a2691",1.5,l),jt(t,"#38fe00",1.8,l)}for(let o=0;o<9;o++){const r=120+(n-240)*e(),a=120+(n-240)*e(),c=e()*6.28;for(let l=0;l<3;l++)s(r,a,c+l*2.1,6+e()*9)}}function t3(i,t){const e=ee(431);ft(i,"#b99a71"),ft(t,"#98f300");for(let n=0;n<11;n++){const s=n*94,o=[];for(let a=0;a<=1028;a+=4)o.push([a,s+Math.sin(a/55+n)*3+Math.sin(a/13)*2+e()*5]);jt(i,"#68442242",3,o),jt(t,"#62f800",4,o);const r=o.concat([[1024,s+95],[0,s+95]]);i.beginPath();for(const a of r)i.lineTo(...a);i.fillStyle=n%2?"#67452315":"#fff5d513",i.fill()}for(let n=0;n<40;n++){let s=1024*e(),o=0;const r=7+65*e()**2,a=1+e()*5;Yt(i,s,o,24,"#553b2299");const c=[[s,0]];for(let l=0;l<r;l++)s+=(e()-.51)*7,o+=6+e()*6,c.push([s,o]);jt(i,"#7148202e",a*3,c),jt(i,"#5f411e50",a,c),jt(t,"#58ff00",a,c),jt(i,"#fbe9bb4a",1.7,c.map(([l,h])=>[l+a*.63,h])),n%4===0&&Mr(i,e,s,o,9+e()*23)}for(let n=0;n<6500;n++){const s=e()*1024,o=e()*1024;Mt(i,n%3?"#52391e79":"#f8e9b787",s,o,.4+e()**3*3,.6+e()*2),Mt(t,n%2?"#c6f600":"#53f000",s,o,1.3,2),n%13===0&&jt(i,"#f9da8d89",1.45,[[s,o],[s+9*e(),o+12*e()-6]])}Cs(i,[[0,"#482e1877"],[.2,"#60422900"],[.74,"#76502900"],[1,"#47311e91"]])}function ff(i,t=!1){const{width:e,height:n}=i.canvas,o=Math.floor((t?n:e)*.09),r=ue(t?e:o*2,t?o*2:n),a=r.canvas.width,c=r.canvas.height;r.drawImage(i.canvas,(e-a)/2,(n-c)/2,a,c,0,0,a,c),r.globalCompositeOperation="destination-in";const l=r.createLinearGradient(0,0,t?0:a,t?c:0);for(let h=0;h<=16;h++)l.addColorStop(h/16,"rgba(0,0,0,"+Math.sin(h*Math.PI/16)**2+")");ft(r,l),t?(i.drawImage(r.canvas,0,-o),i.drawImage(r.canvas,0,n-o)):(i.drawImage(r.canvas,-o,0),i.drawImage(r.canvas,e-o,0))}function e3(i){const t=ee(72),e=i.canvas.height/20,n=i.canvas.width/10;ft(i,"#887363");for(let s=0;s<20;s++)for(let o=-1;o<10;o++){const r=(o+s%2*.5)*n,a=s*e,c=t()*23-10;ft(i,`rgb(${193+c},${146+c+t()*12},${127+c+t()*13})`,r+1,a+1,n-2,e-2),ft(i,"#68362364",r+1,a+1,n-2,1.5),ft(i,"#fff6d661",r+1,a+e-2,n-2,1);for(let l=0;l<14;l++)Mt(i,t()<.65?"#f1e7ce88":"#6a534063",r+t()*n,a+(t()<.5?1:e-1),t()*4,t()*2);t()<.16&&Mr(i,t,r+t()*n,a,5)}}function kl(i,t){ft(i,"#966039");for(let e=0;e<1e3;e++){const n=t()*512,s=t()*1024,o=[];for(let r=0;r<21;r++)o.push([n+2*Math.sin((s+r*9)/52+n*.13)+t(),s+r*9]);jt(i,t()<.4?"#edbf7a40":"#341e133f",t()*2,o)}for(let e=0;e<15;e++){const n=t()*512,s=t()*1024;for(let o=6;o>0;o--)Mt(i,o%2?"#47251088":"#b9774580",n,s,1.6*o,4*o)}}function uf(i,t,e,n,s){const o=ee(35+t.charCodeAt(0)),{width:r,height:a}=i.canvas,c=t==="e"||t==="w",l=c?gt.rect.z0:gt.rect.x0,h=r/((c?gt.rect.z1:gt.rect.x1)-l),f=a/gt.height;for(let x=0;x<r;x+=h*n.w)for(let m=a;m>0;m-=f*n.h){const g=[x,m-f*n.h,h*n.w,f*n.h+.5];i.drawImage(n.map.image,...g),s&&s.drawImage(n.bumpMap.image,...g)}const d=ue(r,a);ft(d,e?"#bfc0c0":"#c4a987"),e&&ft(d,"#797d80",0,a-(gt.inside.dado+gt.floor)*f,r,f*(gt.inside.dado+gt.floor));for(let x=0;x<22;x++)Mr(d,o,o()*r,o()*a,9+o()*46);const u=ue(r,a),p=e?gt.inside.peel.filter(x=>x.wall===t):gt.outside.plaster[t]||gt.outside.plaster.e;for(const x of p){const m=((x.a0??x.z0??x.x0)-l)*h,g=a-x.y0*f,_=((x.a1??x.z1??x.x1)-l)*h,v=a-x.y1*f,y=(m+_)/2,S=(v+g)/2;if(!e){ft(u,"#fff",m,v,_-m,g-v);const w=2*(_-m+g-v);for(let M=0;M<w/8;M++){const b=o()<(_-m)/(_-m+g-v),E=b?m+o()*(_-m):o()<.5?m:_,A=b?o()<.5?v:g:v+o()*(g-v);if(E<1||E>r-1||A<1)continue;const T=3+o()**3*Math.min(31,(g-v)*.23);u.globalCompositeOperation=o()<.66?"destination-out":"source-over";for(let C=0;C<12;C++){const L=T*.9;Mt(u,"#fff",E+(o()-.5)*L*2,A+(o()-.5)*L*2,T*(.21+o()*.46),T*(.18+o()*.47),o()*3)}u.globalCompositeOperation="source-over";for(let C=0;C<4;C++)Mt(u,"#fff",E+(o()-.5)*T*4,A+(o()-.5)*T*4,1+o()*2)}continue}u.beginPath();for(let w=0;w<220;w++){const M=w*Math.PI/110,b=Math.cos(M),E=Math.sin(M),A=(.88+o()*.22+.08*Math.sin(7*M)+.07*Math.cos(13*M))/Math.pow(b**4+E**4,.25);u.lineTo(y+b*A*(_-m)/2,S+E*A*(g-v)/2)}u.fill()}if(e){u.globalCompositeOperation="source-in",ft(u,"#938675"),u.globalCompositeOperation="source-over";for(const[x,m]of[[-4,1],[2,-3],[0,4]])d.drawImage(u.canvas,x,m)}if(d.globalCompositeOperation=e?"destination-out":"destination-in",d.drawImage(u.canvas,0,0),s){const x=ue(r,a);x.drawImage(d.canvas,0,0),x.globalCompositeOperation="source-in",ft(x,"#e0f700"),s.drawImage(x.canvas,0,0)}if(i.save(),i.shadowColor=e?"#3b2b1a":"#44332491",i.shadowBlur=5,i.shadowOffsetY=e?4:2,i.drawImage(d.canvas,0,0),i.restore(),e&&(t==="n"||t==="w")){Yt(i,.64*h,f*.6,1.62*f,"#18120eef");for(let x=0;x<72;x++)Yt(i,h*(.27+o()*.96),f*o()*1.22,f*(.08+o()*.38),"#1a141132")}if(!e){Cs(i,[[0,"#21190fed"],[.25,"#36251525"],[.52,"#40231500"],[1,"#55392259"]]);for(let x=0;x<150;x++)ft(i,"#27181020",r*o(),0,o()*5,f*(.15+o()*.72))}}function n3(){const i=new Set(["yard","brick","soil","door-oil","step"]),t={};let e;function n(s,o,r,a,c,l,h=.006,f=.94){e=ee(Array.from(s).reduce((x,m)=>x*31%2147483647+m.charCodeAt(0),312));const d=ue(a,c),u=i.has(s)||s.startsWith("out")?ue(a,c):null;if(l(d,u),Hn(d,{wood:.55,"door-oil":.45,brick:.54,cement:.57,soil:.65,yard:.5,floor:.52}[s]??.78),u&&Hn(u,.29,736),s==="soil"||s==="yard")for(const x of[d,u])ff(x),s==="yard"&&ff(x,!0);const p=Je(u||d,!1);t[s]={w:o,h:r,map:Je(d),bumpMap:p,bumpScale:h,roughness:f,roughnessMap:p}}n("brick",Oe.brick[0]*10,Oe.brick[1]*20,1280,768,JM,.012),n("floor",Oe.brick[0]*10,Oe.floorPitch*20,768,768,e3),n("soil",4,2.2,1024,1024,t3,.019),n("door-oil",.405,2,640,1280,jM,.006,.89),n("wood",.52,2,512,1024,s=>kl(s,e)),n("ochre",.52,2,512,1024,s=>{kl(s,ee(683)),ft(s,"#c79956a6");for(let o=0;o<8;o++)Yt(s,64*o,520,60,"#53472d28")}),n("plank",.52,2,512,1024,s=>{kl(s,e),Cs(s,[[0,"#3b211550"],[.4,"#ffc95025"],[.8,"#32180f4a"],[1,"#110703ad"]])}),n("straw",1,1,384,384,s=>{ft(s,"#967349");for(let o=0;o<2400;o++){const r=e()*384,a=e()*384;jt(s,o%3?"#d6b972":"#654b2e",e()*3,[[r,a],[r+60*e()-30,a+60*e()-30]])}}),n("yard",3.25,3.25,1024,1024,QM,.011),n("cement",1.8,1.8,512,512,s=>{ft(s,"#b7afa1");for(let o=0;o<1800;o++)Mt(s,"#51433369",e()*512,e()*512,e()*1.6);for(let o=0;o<4;o++)Mr(s,e,e()*512,e()*512,16)}),n("lime",3,bt.height,768,896,s=>{ft(s,"#e1d7bd"),ft(s,"#9a978e",0,896*(1-(bt.floor+.55)/bt.height),768,400);for(let o=0;o<40;o++)Yt(s,e()*768,e()*896,77,"#90735555")}),n("plinth",2,bt.plinth,768,144,s=>{ft(s,"#aaa499");const o=ee(81);for(let r=0;r<100;r++){const a=o()*768,c=24+o()*59+Math.sin(a*.027)*17;Yt(s,a,c,4+o()*22,"#f8f1db61");for(let l=0;l<12;l++)Mt(s,"#fff9ec78",a+o()*21,c+o()*11,o()*3,o()*1.6)}for(let r=0;r<420;r++)Mt(s,r%2?"#624a3488":"#f7f3dc8c",e()*768,144-e()**2*135,e()*5,e()*3);Cs(s,[[0,"#45332700"],[1,"#4f392780"]])}),n("step",10,1.5,2560,384,(s,o)=>{const a=ue(2560,384);for(let c=0;c<4;c++)s.drawImage(t.brick.map.image,640*c,0,640,384),o.drawImage(t.brick.bumpMap.image,640*c,0,640,384);ft(a,"#c6b99e");for(let c=0;c<bt.steps.count;c++){const l=(c+1)*bt.steps.rise,h=bt.floor+Oe.brick[1]+c*bt.steps.run,f=384-l*256,d=384-h*256;ft(a,"#755c4247",0,f+1,2560,2),ft(a,"#fff2cf91",0,d-3,2560,3);for(let u=0;u<12;u++){const x=((u<6?bt.rooms[u%2].door.x+(e()-.5)*1.04:bt.steps.x0+e()*(bt.steps.x1-bt.steps.x0))+5)*256,m=6+42*e()**2;a.globalCompositeOperation="destination-out";for(let g=0;g<39;g++){const _=x+(e()-.5)*m,v=e()*5;Mt(a,"black",_,f+v,e()*5,e()*5),Mt(a,"black",_,d-v*.52,e()*4,e()*3)}a.globalCompositeOperation="source-over"}}s.drawImage(a.canvas,0,0),a.globalCompositeOperation="source-in",ft(a,"#d2ef00"),o.drawImage(a.canvas,0,0)}),n("rust",1.18,2,512,896,s=>{ft(s,"#33554b");for(let o=0;o<165;o++){const r=e()*512,a=e()*896;for(let c=0;c<80;c++)Mt(s,e()>.5?"#713b20b0":"#9e5436bd",r+25*e(),a+38*e(),7*e(),10*e())}Cs(s,[[0,"#55290900"],[.7,"#7d310e16"],[1,"#592006c0"]])},.009,.78),n("plastic",.8,.7,384,336,s=>{ft(s,"#d5d1b9");for(let o=0;o<38;o++){const r=e()*384;jt(s,"#ffffff66",2,[[r,0],[r+e()*12,125],[r-e()*11,336]])}},.014,.48);for(const s of"news")for(const o of[!0,!1]){const r=s==="e"||s==="w"?gt.rect.z1-gt.rect.z0:gt.rect.x1-gt.rect.x0,a=o?c=>uf(c,s,!0,t.brick):(c,l)=>uf(c,s,!1,t.brick,l);n((o?"in":"out")+s,r,gt.height,r*(o?198:256),o?460:590,a,o?.006:.014)}return n("pump-green",.63,1,384,512,s=>{ft(s,"#204d41");for(let o=0;o<105;o++){const r=384*e(),a=512*e();for(let c=0;c<21;c++)Mt(s,c%2?"#944422b9":"#67361dba",r+e()*19,a+e()*22,1+4*e(),1+6*e())}for(let o=0;o<130;o++)ft(s,"#e7d3aa64",e()*384,e()*512,1,e()*11)},.004,.67),n("pottery",1,1,256,384,s=>{ft(s,"#41281e");for(let o=0;o<140;o++)ft(s,"#eab78716",0,384*e(),256,1+e());for(let o=0;o<80;o++)Mt(s,"#1a0b0a26",256*e(),384*e(),e()*4,e()*25)},.002,.4),t}const i3=new hi;function s3(i){const t=new Map;function e(h,f=16777215,d=!1){const u=h+"-"+f+"-"+d;if(t.has(u))return t.get(u);const{w:p,h:x,...m}=i[h]||{},g=new Ae({...m,color:typeof h=="number"?h:f,vertexColors:d});return g.name=String(h),t.set(u,g),g}function n(h,f,d=16777215,u=!1){const p=h.geometry=h.geometry.clone(),{position:x,normal:m,uv:g,color:_}=p.attributes,v=new U,y=[];for(let S=0;S<x.count;S++){v.fromBufferAttribute(x,S),u?v.applyMatrix4(h.matrixWorld):v.multiply(h.scale);const w=m.getX(S),M=m.getY(S),b=m.getZ(S),E=typeof f=="function"?f(v,w,M,b):f;if(u&&_&&(M>0||w===0&&!M)){const C=dM(E,v,M>0);C!==1&&_.setXYZ(S,_.getX(S)*C,_.getY(S)*C,_.getZ(S)*C)}const A=i[E];if(A){let C=w?v.z:v.x,L=M?v.z:v.y;E==="step"&&u&&(C+=A.w/2,M&&(L=bt.floor+Oe.brick[1]+bt.rect.z1+bt.steps.count*bt.steps.run-v.z)),/^(out|in)[nesw]$/.test(E)&&(C-=w?gt.rect.z0:gt.rect.x0),u||(C+=A.w/2,L+=A.h/2),g.setXY(S,C/A.w,L/A.h)}const T=w?w>0?0:1:M?M>0?2:3:b>0?4:5;y[T]||(y[T]=e(E,d,!!_))}return h.material=y.every(S=>S===y[0])?y[0]:y,h}function s(h,f,d,u,p,x){const m=new Be(f,d);return m.position.set(u,p,x),m.castShadow=m.receiveShadow=!0,h.add(m),m}function o(h,f,d,u,p,x,m,g,_){const v=s(h,i3,e(f,_),d,u,p);return v.scale.set(x,m,g),i[f]&&n(v,f,_),v}function r(h,f,d,u,p,x,m,g,_=24){return s(h,new Ti(x,m,g,_),e(f),d,u,p)}function a(h,f,d,u,p,x,m){return s(h,new Wa(x,m,8,32),e(f),d,u,p)}function c(h,f,d,u,p,x,m,g=.84){const _=new Ae({map:Je(f),roughness:g,side:ln,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),v=s(h,new li(x,m),_,d,u,p);return v.castShadow=!1,v.userData.skipAO=!0,v}function l(h,f,d,u,p,x=0){const m=Le(h,f);return m.position.set(d,u,p),m.rotation.y=x,m}return{part:s,box:o,drum:r,ring:a,face:c,frame:l,finish:n,paint:e}}function o3(i,t,e,n,s){if(n)return"cement";const{rect:o}=i?gt:bt,r=e?t.x<(o.x0+o.x1)/2?"w":"e":t.z<(o.z0+o.z1)/2?"n":"s",a=Math.abs(e?t.x-(r==="e"?o.x1:o.x0):t.z-(r==="s"?o.z1:o.z0))<.001;return i?(a?"out":"in")+r:a?"brick":"lime"}function r3(i,{finish:t}){i.updateMatrixWorld();for(const e of i.children)e.traverse(n=>{if(!n.isMesh||n.geometry.type!=="BoxGeometry")return;const s=n.parent.name==="roof";let o;switch(e.name){case"north":case"kitchen":{const r=e.name==="kitchen";n.parent.name==="stairs"?o="step":s?o="brick":n.position.y===n.scale.y/2?o=(a,c,l)=>l>0?r?"cement":"floor":"brick":o=(...a)=>o3(r,...a);break}case"toilet":case"pigpen":case"screen":o="brick";break;case"wall-west":case"wall-west-south":case"wall-west-north":case"wall-south":case"wall-east":o="soil";break;case"ground":o="yard";break;case"stones":o="cement";break;default:return}s&&n.parent.children[0]===n&&(o="cement"),t(n,o,16777215,!0)})}function ya(i,t=!1){const n=i.length,s=ue(t?150:150*n,t?150*n:150);ft(s,"#ba3929"),s.strokeStyle="#d78948",s.lineWidth=4,s.strokeRect(7,7,s.canvas.width-14,s.canvas.height-14),s.fillStyle="#261b16",s.textAlign="center",s.textBaseline="middle",s.font='bold 116px "STKaiti","KaiTi","Noto Serif CJK SC",serif',Array.from(i).forEach((r,a)=>s.fillText(r,150*(.5+(t?0:a)),150*(.5+(t?a:0))));const o=ee();for(let r=0;r<80*n;r++)ft(s,"#ffe1bd40",s.canvas.width*o(),s.canvas.height*o(),o()*6,o()*4);return Hn(s,.72),s}const Ts=9726796;function a3(i,{width:t,height:e},n,{box:s,frame:o,face:r,ring:a,drum:c}){const l=Oe.frame,h=t/2-l;for(const f of[-1,1]){s(i,"wood",f*(t-l)/2,e/2,-l,l,e,2*l,Ts);const d=o(i,"door-leaf",f*h,0,-2*l,f*-1.31),u=o(d,"planks",-f*h/2,0,0);for(let _=0;_<5;_++){const v=s(u,"door-oil",(_-2)*h/5,(e-l)/2,0,h/5-.003,e-l,.038,_%2?15977889:16771263);v.userData.solid=!0;const{uv:y,position:S,normal:w}=v.geometry.attributes;for(let M=0;M<y.count;M++){const b=(_+.5+S.getX(M)*.98)/5;w.getY(M)||y.setXY(M,f<0?b:1-b,.002+.996*(S.getY(M)+.5))}}for(const _ of[e*.18,e*.8]){s(u,"wood",0,_,-.04,h,.085,.05,Ts);for(const v of[-.14,.14])s(u,4272168,v,_,-.068,.018,.018,.01)}f<0&&s(u,"wood",0,e*.5,-.041,h*.82,.054,.045);const p=-f*h*.29,x=e*.47+.041,m=c(u,5060132,p,x,.022,.032,.036,.006,20);m.rotation.x=Math.PI/2;const g=c(u,9462849,p,x,.033,.012,.009,.025,14);g.rotation.x=Math.PI/2,a(u,7688242,p,e*.47,.038,.04,.0075);for(const _ of[e*.18,e*.8])for(const v of[-h*.38,0,h*.38]){const y=c(u,4337959,v,_,.02,.006,.008,.004,9);y.rotation.x=Math.PI/2}n&&(r(u,ya("福"),0,e*.62,.021,.23,.23).rotation.z=Math.PI,r(i,ya(n[f===1?0:1],!0),f*(t/2+Oe.paperWidth*.65),e*.49,.008,Oe.paperWidth,e*.89))}s(i,"wood",0,e-l/2,-l,t,l,2*l,Ts),n&&r(i,ya(n[2]),0,e+Oe.lintel+Oe.bannerHeight*.6,.008,t*.96,Oe.bannerHeight)}function l3(i,{width:t,height:e},n,{box:s}){const o=Oe.frame;for(const h of[-1,1])s(i,"wood",h*(t-o)/2,e/2,-o,o,e,.086,Ts),s(i,"wood",0,e/2+h*(e-o)/2,-o,t,o,.086,Ts);const r=n?2:4,a=n?2:3;for(let h=1;h<r;h++){const f=n||h===2;s(i,"wood",t*(h/r-.5),f?e/2:e/3,-o,f?o:o*.63,f?e:2*e/3,.06,Ts)}for(let h=1;h<a;h++)s(i,"wood",0,e*h/a,-o,t,h===2?o:.026,.06,Ts);if(!n)for(const h of[-1,1])s(i,5585188,h*.04,e*.31,.006,.012,.086,.025);const c=s(i,n?"plastic":7705236,0,e/2,-.074,t-o,e-o,Oe.glassDepth);c.userData.solid=!0,c.castShadow=!1,c.userData.skipAO=!0,i.userData.inner||(c.userData.litPane=n?"kitchen":"north"),n||(c.material=new Ae({color:6984348,roughness:.16,transparent:!0,opacity:.46,depthWrite:!1}));const l=Math.round((t+.12)/Oe.floorPitch);for(let h=0;h<l;h++)s(i,"brick",(t+.12)/l*(h-(l-1)/2),-.12/2,.025,(t+.12)/l-.004,Oe.sill,.14)}function c3(i,t){const{frame:e,box:n}=t;for(const[r,a]of[...bt.rooms,gt].entries()){const c=a===gt,l=c?gt:bt,h=i.getObjectByName(c?"kitchen":a.id);for(const f of[a.door,...a.windows]){const d=e(h,f.sill?"window":"door",c?gt.rect.x1:f.x,l.floor+(f.sill||0),c?f.z:bt.rect.z1,c?Math.PI/2:0);c&&(d.userData.cutaway=!0);const u=n(d,"cement",0,f.height+Oe.lintel/2,.009,f.width+.28,Oe.lintel,.038);u.userData.lintel=!0,d.userData.inner=!!f.inner,f.sill?l3(d,f,c,t):a3(d,f,Oe.scrolls[r],t)}}const s=i.getObjectByName("north"),o=bt.rect;for(const r of[o.z0,o.z1])n(s,"plinth",0,bt.plinth/2,r,o.x1-o.x0,bt.plinth,.03);for(const r of[o.x0,o.x1])n(s,"plinth",r,bt.plinth/2,(o.z0+o.z1)/2,.03,bt.plinth,o.z1-o.z0)}function h3(i,{frame:t,box:e,face:n,drum:s,ring:o,part:r,paint:a}){const{x:c,width:l,height:h,depth:f}=bt.shrine,{post:d,tray:u,tile:p,ledge:x,incense:m}=Oe.altar,g=t(i.getObjectByName("north"),"shrine",c,bt.floor,bt.rect.z1);g.userData.site="steps",e(g,"step",0,u/2,f/2,l,u,f),e(g,"lime",0,h/2,.037,l,h-.12,.07);for(const S of[-1,1])e(g,"step",S*(l-d)/2,h/2,f*.36,d,h-.14,f*.7);for(const S of[u,h-.16])e(g,"cement",0,S,f/2,l+.06,x,f+.04);n(g,ya("天地神位",!0),0,(u+h-.09)/2,.074,.147,.48);const _=Math.ceil(l/(2*p)),v=(l+.08)/_;for(let S=0;S<_*2+1;S++){const w=S%2===0,M=w?v*.26:v*.56,b=a(w?5592915:4278603).clone();b.side=ln;const E=new Ti(M,M,f+.07,18,1,!0,w?Math.PI/2:-Math.PI/2,Math.PI),A=r(g,E,b,(S-_)*v/2,h-.084,f*.54);A.rotation.x=Math.PI/2+.21}const y=7888961;s(g,y,0,u+.103,f*.77,.077,.047,.12);for(const S of[-1,1])o(g,y,S*.078,u+.138,f*.77,.024,.006);s(g,10918530,0,u+.164,f*.77,.065,.065,.004),o(g,y,0,u+.16,f*.77,.075,.009).rotation.x=Math.PI/2;for(const S of[-1,0,1])s(g,10438954,S*.024,u+.16+m/2,f*.77,.003,.003,m).rotation.z=-S*.1,s(g,15172149,S*.033,u+.16+m,f*.77,.004,.004,.01)}function f3(){const{cols:i,rows:t}=Oe.tile,e=ue(i*100,t*100),n=ee(44),s=(r,a)=>{e.beginPath();for(const c of a)e.lineTo(...c);e.fillStyle=r,e.fill()};Cs(e,[[0,"#559ed0"],[.44,"#fff1cb"],[.455,"#a1cfc3"],[1,"#186494"]]);for(let r=0;r<11;r++){const a=n()*1100,c=50+n()*200;for(let l=0;l<19;l++)Mt(e,"#fffdf42a",a+n()*158,c-n()*17,5+n()*53,3+n()*16)}for(let r=0;r<3;r++){const a=[[0,370]];for(let c=0;c<=110;c++)a.push([c*10,247+r*38+Math.sin(c*.18+r*3)*24+Math.cos(c*.33)*11+n()*10]);s(["#81a6b7","#668e91","#49796a"][r],[...a,[1100,370]])}for(let r=0;r<1300;r++){const a=n()*1100,c=370+n()*430;ft(e,r%3?"#fffeca69":"#3058775b",a,c,n()*47,n()*2)}function o(r,a,c,l){e.save(),e.translate(r,a),e.scale(c,c);for(let h=0;h<l;h++){const f=60-h*4;ft(e,"#d08849",-f*.65,-44,f*1.3,44);for(let u=-2;u<=2;u++)ft(e,"#56352a",u*f*.27-4,-38,8,37);const d=[[-f,-52],[-f*.75,-46],[0,h===l-1?-76:-64],[f*.75,-46],[f,-52],[f*.83,-40],[-f*.83,-40]];s("#243f44",d),jt(e,"#fac666",2,d),h===l-1&&jt(e,"#483832",3,[[0,-70],[0,-96]]),e.translate(0,-54)}e.restore()}o(890,333,.54,6);for(const[r,a,c]of[[160,365,265],[933,364,230],[600,424,164]]){Mt(e,"#b0bb78",r,a+9,c,11);for(let l=0;l<130;l++){const h=n()*2-1;Mt(e,["#336a52","#406c40","#608c45","#90a84f"][l%4],r+h*c,a-37*n()*(1-h*h),5+n()*14,6+n()*18)}Mt(e,"#4c753e",r,a,c,7);for(let l=0;l<40;l++)ft(e,"#507b5849",r+(n()*2-1)*c,a+10+n()*29,42*n(),3)}o(597,405,1.14,1);for(let r=0;r<30;r++){const a=10+r*16,c=14+r*.09,l=[];for(let h=0;h<21;h++)l.push([a+Math.sin(h*.3)*18+h*3,c+h*(12+5*Math.sin(r*.8))-r*4]);jt(e,"#325f39",2,l);for(const[h,f]of l)Mt(e,r%2?"#407d40":"#78a541",h+4,f,4,13,.55)}jt(e,"#564730",16,[[0,85],[110,63],[212,12],[355,-10]]);for(const[r,a,c]of[[463,505,1],[564,525,-1]])e.save(),e.translate(r,a),e.scale(c,1),Mt(e,"#fefce7",0,0,31,12,-.12),e.beginPath(),e.moveTo(19,0),e.bezierCurveTo(30,-9,7,-42,34,-36),e.strokeStyle="#ffffed",e.lineWidth=7,e.stroke(),Mt(e,"white",34,-36,6,5),Mt(e,"black",35,-37,1.5),s("#dc671e",[[39,-38],[49,-33],[39,-33]]),ft(e,"#fff6e998",-34,14,66,2),e.restore();for(let r=0;r<115;r++){const a=n()*1100,c=600+n()*217,l=(c-480)/6,h=e.createLinearGradient(0,c-l,0,c+l);h.addColorStop(0,"#b5ce54"),h.addColorStop(1,"#116044"),Mt(e,h,a,c,l,l*.52);for(let f=0;f<9;f++)jt(e,"#ecf59969",1,[[a,c],[a+Math.cos(f*.7)*l*.88,c+Math.sin(f*.7)*l*.44]])}for(const[r,a,c]of[[93,567,.9],[251,650,1.2],[405,604,.74],[707,589,1.05],[945,485,1.22],[1020,652,1.48],[632,722,.8]]){e.save(),e.translate(r,a),e.scale(c,c),jt(e,"#4e782d",5,[[0,0],[-6,60],[0,143]]);for(let l=-3;l<=3;l++){e.save(),e.rotate(.41*l);const h=e.createLinearGradient(0,-54,0,0);h.addColorStop(0,"#d82165"),h.addColorStop(1,"#ffe7d5"),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(-23,-18,0,-54),e.quadraticCurveTo(23,-18,0,0),e.fillStyle=h,e.fill(),e.restore()}Mt(e,"#fbc145",0,-4,11,4),e.restore()}Hn(e,.26);for(let r=0;r<=i;r++)ft(e,"#fffcee",100*r-1.5,0,3,800);for(let r=0;r<=t;r++)ft(e,"#fffcee",0,100*r-1.5,1100,3);return e}function u3(i,{box:t,frame:e,face:n}){const{cols:s,rows:o,side:r,base:a,cap:c,center:l}=Oe.tile,{x0:h,x1:f,z0:d,z1:u}=rs.rect,p=e(i.getObjectByName("screen"),"mosaic",h,0,(d+u)/2,-Math.PI/2),x=u-d,m=f-h;t(p,"cement",0,rs.height-c/2,-m/2,x+.17,c,m+.14),t(p,"brick",0,a/2,-m/2,x+.16,a,m+.16);for(const g of[a,rs.height-c])t(p,"cement",0,g,-m/2,x+.12,c*.56,m+.1);t(p,"cement",0,l,.01,s*r+.07,o*r+.07,.033),n(p,f3(),0,l,.03,s*r,o*r,.19)}function d3(i,t){const{frame:e,box:n,ring:s,drum:o,part:r,paint:a,face:c}=t,l=i.getObjectByName("kitchen"),h=gt.stove,{lip:f,wokR:d,wokDepth:u,throat:p,ash:x,stick:m}=Oe.stove,g=h.z1-h.z0,_=h.x1-h.x0,v=h.height,y=e(l,"stove",h.x1,gt.floor,xn(h.z0,h.z1),Math.PI/2),S=3157033,w=(ut,J,xt,Ft,yt,j)=>n(y,"cement",ut,J,xt,Ft,yt,j,14732972),M=_*.46,b=(g-p)/2,E=v-u+.05;w(0,E/2,-(_+M)/2,g,E,_-M);for(const ut of[-1,1])w(ut*(g-b)/2,E/2,-M/2,b,E,M),w(ut*(p+x)/4,v*.13,-M/2,(p-x)/2,.26*v,M);w(0,v*.26,-M/2,p,.092,M),w(0,E-.04,-M/2,p,.08,M),n(y,2169107,0,v*.39,-M+.004,p,v*.78,.014),n(y,"yard",0,.019,-.11,x,.035,.45,6973800);const A=h.wokFromSouth-g/2,T=-_/2,C=new Ga;C.moveTo(-g/2,0),C.lineTo(g/2,0),C.lineTo(g/2,_),C.lineTo(-g/2,_),C.closePath();const L=new Dc;L.absarc(A,-T,d*.88,0,Math.PI*2,!0),C.holes.push(L);const D=r(y,new _r(C,{depth:v-E,bevelEnabled:!1,curveSegments:32}),a("cement",14732972),0,E,0);D.rotation.x=-Math.PI/2;const N=ee(41),H=ue(384);Yt(H,192,192,188,"#160e09e0");for(let ut=0;ut<600;ut++)Mt(H,"#130f0e39",110+N()*164,120+N()*144,N()*6);H.clearRect(192-192*p/.99,192-384*.04/.65,384*p/.99,384*(E-.08-v*.26-.046)/.65),c(y,H,0,E-.12,.002,.99,.65);const z=ue(256);Yt(z,120,120,115,"#53504dcf");for(let ut=0;ut<240;ut++)Mt(z,"#403b337d",45+N()*173,40+N()*170,N()*4);c(y,z,0,.002,.24,.7,.49).rotation.x=-Math.PI/2;for(const ut of[-1,1])w(0,v,-_/2+ut*(_-f)/2,g,f,f),w(ut*(g-f)/2,v,-_/2,f,f,_);const K=e(y,"wok",A,v+.072,T),W=Array.from({length:22},(ut,J)=>new mt(d*J/21,u*((J/21)**2-1))),X=a(S).clone();X.side=ln,X.roughness=.48,r(K,new Va(W,56),X,0,0,0),s(K,S,0,-.069,0,d*.88,.023).rotation.x=Math.PI/2,s(K,S,0,0,0,d,.013).rotation.x=Math.PI/2;for(const ut of[-1,1])s(K,S,ut*d,.047,0,.066,.015).rotation.y=Math.PI/2;for(let ut=-1;ut<=1;ut++){const J=o(y,5320989,ut*.092,v*.37,-.027,.035,.027,m);J.rotation.x=Math.PI/2+.038,J.rotation.z=ut*.11,J.name="fuel-stick"}const G=gt.bellows,it=G.x1-G.x0,ct=e(l,"bellows",xn(G.x0,G.x1),gt.floor,h.z1+G.width/2),V=15200214,lt=e(ct,"bellows-slide",it/2+.117,G.height/2,0),_t=G.stroke+.14;n(ct,"ochre",0,G.height/2,0,it,G.height,G.width,V).userData.solid=!0;for(const ut of[1,-1]){n(ct,"ochre",0,G.height,ut*G.width/4,it+.06,.035,G.width/2-.004,V);for(const xt of[1,-1])n(ct,"rust",ut*(it/2-.03),G.height/2,xt*G.width/2,.045,G.height,.012);n(ct,"ochre",it/2,G.height*.48,ut*G.width*.37,.04,G.height,.038),o(lt,S,0,ut*.165,0,.026,.026,.021);const J=ut*G.height*.23;o(ct,S,it/2+.008,G.height/2+J,0,.025,.025,.018).rotation.z=Math.PI/2,o(lt,S,-_t/2,J,0,.014,.014,_t).rotation.z=Math.PI/2,n(ct,"ochre",ut*(it/2-.05),G.height+.026,0,.044,.018,G.width,V);for(const xt of[-1,1])for(const Ft of[.05,G.height-.05])o(ct,S,ut*(it/2-.03),Ft,xt*(G.width/2+.008),.007,.007,.009).rotation.x=Math.PI/2}o(lt,6306848,0,0,0,.025,.025,G.height*.68).name="bellows-grip",n(ct,S,it/2+.001,G.height*.09,0,.012,.08,G.width*.51)}function p3(i,{box:t,frame:e,drum:n,ring:s,part:o,paint:r}){const a=i.getObjectByName("kitchen"),c=a.getObjectByName("roof"),l=gt.chimney,h=gt.rect,f=gt.outside,d=Oe.kitchen,u=ee(908),p=c.children[0];p.scale.x+=d.overhang*2,p.scale.z+=d.overhang*2;for(const[M,b]of d.roofBricks)t(c,"brick",M,gt.height+.036,b,.24,.072,.115).rotation.y=u()*.45;t(c,"cement",l.x,l.top-.072,l.z,l.size+.06,.144,l.size+.06,4538685),t(c,2695966,l.x,l.top,l.z,l.size*.72,.012,l.size*.72);for(const M of[-1,1])t(c,"cement",xn(h.x0,h.x1),gt.height-.073,xn(h.z0,h.z1)+M*p.scale.z/2,p.scale.x,.12,.013,7958092);t(c,"cement",h.x1+d.overhang,gt.height-.105,xn(h.z0,h.z1),.012,.078,p.scale.z,7499599);const x=e(a,"outside",h.x1,0,0,Math.PI/2),m=8936242;t(x,"cement",-gt.door.z,gt.floor/2,d.step/2,gt.door.width+.2,gt.floor,d.step);const g=e(x,"sieve",-f.sieve.z,1.45,.041);n(g,12357718,0,0,0,d.basketR,d.basketR,.026,48).rotation.x=Math.PI/2,s(g,m,0,0,.016,d.basketR,.021);for(let M=-11;M<=11;M++){const b=d.basketR*M/12,E=2*Math.sqrt(d.basketR**2-b*b);t(g,m,b,0,.015,.006,E,.005),t(g,m,0,b,.016,E,.006,.005)}const _=e(x,"chili",-f.chili.z,1.83,.06);for(let M=0;M<31;M++){const b=M*2.4,E=n(_,M%3?10693910:13320992,.064*Math.cos(b),-M*.018,.045*Math.sin(b),.026,.003,.131,10);E.rotation.z=.53*Math.cos(b)}const v=e(x,"ladder",-2.79,0,.97);v.rotation.x=-.33;for(const M of[-1,1])t(v,"wood",M*d.ladderW/2,d.ladder/2,0,.054,d.ladder,.057);for(let M=0;M<7;M++)t(v,"wood",0,.24+M*.32,0,d.ladderW,.044,.044);for(let M=0;M<15;M++){const b=n(x,M%2?7423784:10975305,-f.woodpile.z0-M%3*.12,.071+Math.floor(M/3)*.12,.26,.063,.073,.43+u()*.1,9);b.rotation.x=Math.PI/2}const y=new Pi(1,24,16),S=e(x,"broom",-f.broom.z,0,.29);S.rotation.x=-.19,S.rotation.z=-.13,n(S,m,0,.77,0,.017,.021,1.05),n(S,12225098,0,.21,0,.03,.147,.42);for(let M=0;M<32;M++){const b=n(S,M%2?9663299:12030035,(u()-.5)*.133,.187,.068+u()*.024,.003,.009,.37,6);b.rotation.z=b.position.x*5}for(let M=0;M<3;M++)s(S,7421989,0,.35-M*.027,0,.055+M*.007,.008).rotation.x=Math.PI/2;for(const[M,b]of[[f.jar.z,.135],[f.crock.z,d.pot]]){const E=o(x,y,r(b===d.pot?6309425:3352611),-M,b,b+.025);E.material=E.material.clone(),E.material.roughness=.22,E.scale.set(.84*b,b*1.15,.84*b),s(x,3219741,-M,b*1.94,b+.025,b*.65,.013).rotation.x=Math.PI/2,n(x,b===d.pot?14141098:3746849,-M,2*b,b+.025,.69*b,.62*b,.06)}const w=e(x,"corn",-f.cornBasket.z,0,f.cornBasket.x-h.x1);n(w,11632964,0,.144,0,d.cornR,.18,.285);for(let M=0;M<14;M++)s(w,M%3?9265200:12357197,0,.01+M*.021,0,.18+M*(d.cornR-.18)/13,.009).rotation.x=Math.PI/2;for(let M=0;M<24;M++){const b=2.4*M,E=n(w,M%2?15052100:13666596,.17*Math.cos(b),.32+u()*.06,.15*Math.sin(b),.024,.038,.19);E.rotation.z=u()-.5}for(let M=0;M<18;M++){const b=n(x,12820579,-f.stalks.z+u()*.14,.44,f.stalks.x-h.x1+u()*.21,.009,.019,.93,7);b.rotation.z=.1+u()*.25,b.rotation.x=-.48}}function m3(i){const{angle:t,thickness:e}=kn.gateLeaf,n=Le(i,"gate","gate"),s=(Pe.z1-Pe.z0)/2;for(const o of[1,-1]){const r=o===1?Pe.z0:Pe.z1,a=ls(n,Tn.gate,Pe.x+s*Math.sin(t)/2,Pe.height/2,r+o*s*Math.cos(t)/2,e,Pe.height,s);a.rotation.y=o*t}}function g3(i,{frame:t,box:e,drum:n,ring:s}){const o=i.getObjectByName("gate"),{plate:r,bars:a,ring:c,bar:l}=Oe.gate,h=(Pe.z1-Pe.z0)/2,{angle:f,thickness:d}=kn.gateLeaf,u=Pe.height;o.clear();for(const p of[1,-1]){const x=t(o,"pivot",Pe.x,0,p===1?Pe.z0:Pe.z1,p*f),m=t(x,"leaf",0,0,p*h/2,Math.PI/2);e(m,"rust",0,r/2,0,h,r,l).userData.solid=!0;for(const g of[r*.17,r*.84,r,u-.17])e(m,"rust",0,g,0,h,l*2,d);for(let g=0;g<=a;g++){const _=(g/a-.5)*(h-l);e(m,"rust",_,(u+r)/2-.045,0,l,u-r-.09,l).userData.solid=!0,n(m,4338732,_,u-.05,0,.001,l*.84,.1,6)}for(const g of[-1,1])e(m,"rust",-p*h*.36,r*.83,d*.6*g,l*3,l*3,l),s(m,12292182,-p*h*.36,r*.83-c,d*1.12*g,c,l*.4)}}function Pn(i,t,e,n,s,o,r,a,c=[],l=Tn.chalk){const h=(d,u,p,x)=>{if(u<=d||x<=p)return;const m=t==="x"?La(d,u,s,s+o):La(s,s+o,d,u);return cs(i,m,p,x,l)};let f=e;for(const d of[...c].sort((u,p)=>u[t]-p[t])){const u=d[t]-d.width/2,p=u+d.width,x=r+(d.sill??0);if(u<f||p>n||x+(d.height??0)>a)throw Error("开口超出墙体或相互重叠");h(f,u,r,a),h(u,p,r,x);const m=h(u,p,x+(d.height??a-r),a);m&&(m.userData.lintel=!0),f=p}h(f,n,r,a)}function zu(i,{rect:t,wall:e,height:n,parapet:s}){const o=Le(i,"roof");if(o.userData.layer="roof",cs(o,t,n-kn.slab,n,Tn.roof),s){for(const r of[t.z0,t.z1-e])Pn(o,"x",t.x0,t.x1,r,e,n,n+s);for(const r of[t.x0,t.x1-e])Pn(o,"z",t.z0+e,t.z1-e,r,e,n,n+s)}return o}function x3(i){const{rect:t,wall:e,gate:n,shed:s,wallH:o}=qi,r=Le(i,"pigpen","pig");Pn(r,"x",t.x0,t.x1,t.z0,e,0,o),Pn(r,"z",t.z0+e,t.z1,t.x0,e,0,o,[n]),ls(r,Tn.wood,t.x0+e/2,o/2,n.z,kn.gateLeaf.thickness,o,n.width);const a=Le(r,"shed");a.userData.layer="roof";const c=t.x1-s.x0,l=s.high-s.low,h=ls(a,Tn.stone,xn(s.x0,t.x1),xn(s.low,s.high),xn(t.z0,t.z1),Math.hypot(c,l),kn.shedThickness,t.z1-t.z0);h.rotation.z=Math.atan2(l,c);for(const f of[t.z0+e/2,t.z1-e/2])ls(a,Tn.wood,s.x0,s.low/2,f,e/2,s.low,e/2)}function _3(i,t){const{box:e,frame:n,drum:s}=t,o=i.getObjectByName("pigpen"),{rect:r,wall:a,gate:c,shed:l,wallH:h,trough:f}=qi,{slats:d,cap:u,troughWidth:p,ridges:x,post:m}=Oe.pen,g=o.children.find(D=>D.position.z===c.z);o.remove(g);const _=n(o,"wicket",r.x0+a/2,0,c.z,Math.PI/2);for(let D=0;D<d;D++)e(_,"wood",((D+.5)/d-.5)*c.width,h/2,0,.07,h,.04).userData.solid=!0;for(const D of[.22*h,.78*h])e(_,"wood",0,D,.04,c.width,.08,.05);for(const D of o.children.filter(N=>N.isMesh))e(o,"cement",D.position.x,h,D.position.z,D.scale.x+.024,u,D.scale.z+.024);const v=o.getObjectByName("shed");for(const D of v.children.slice(1))t.finish(D,"wood");const y=v.children[0],{x:S,y:w,z:M}=y.position,b=n(v,"corrugated",S,w,M);b.rotation.z=y.rotation.z;const E=y.scale.x,A=y.scale.z;e(b,"cement",0,0,0,E,u,A,8948617);for(let D=0;D<x;D++)s(b,7501685,0,0,A*((D+.5)/x-.5),.057,.057,E,20).rotation.z=Math.PI/2;for(const D of[-A*.27,A*.26])e(b,"brick",0,.09,D,.245,.072,.115);v.remove(y),e(v,"wood",l.x0,l.low-m,M,m,m,A);const T=r.x1-r.x0;e(o,"yard",r.x0+T/2,.007,M,T,.015,A,8679256),e(o,"straw",xn(l.x0,r.x1),.022,M,r.x1-l.x0,.03,A);const C=n(o,"trough",f.x,0,xn(f.z0,f.z1)),L=f.z1-f.z0;e(C,"cement",0,.036,0,p,.07,L,7828583);for(const D of[-1,1])e(C,"cement",D*p/2,.096,0,.035,.19,L),e(C,"cement",0,.096,D*L/2,p,.19,.038)}function v3(i){const t=s3(n3());for(const e of[r3,KM,c3,h3,u3,g3,_3,p3,d3])e(i,t);return t}function M3(i){i.updateMatrixWorld();const t=[],e=[];i.traverse(o=>{if(!o.isMesh||o.geometry.type!=="BoxGeometry")return;const r=new ci().setFromObject(o);let a=o,c=!1;for(;a.parent!==i;)a.userData.layer&&(c=!0),a=a.parent;const l={box:r,mesh:o,owner:a};t.push(l),!c&&!o.userData.lintel&&o.rotation.y===0&&e.push(l)});const n=new U,s=new U;for(const{mesh:o,box:r,owner:a}of t){const c=r.clone().expandByScalar(.6),l=["north","kitchen"].includes(a.name),h=e.filter(m=>m.mesh!==o&&(!l||m.owner===a)&&c.intersectsBox(m.box));if(!h.length)continue;const f=o.scale.toArray().map(m=>Math.ceil(m/.1)),d=new hi(1,1,1,...f),{position:u,normal:p}=d.attributes,x=new Float32Array(u.count*3);for(let m=0;m<u.count;m++){n.fromBufferAttribute(u,m).applyMatrix4(o.matrixWorld),s.fromBufferAttribute(p,m).transformDirection(o.matrixWorld);let g=1;for(const{box:{min:_,max:v}}of h){const y=Math.max((v.x-n.x)*s.x,(_.x-n.x)*s.x,(v.y-n.y)*s.y,(_.y-n.y)*s.y,(v.z-n.z)*s.z,(_.z-n.z)*s.z);if(y<.005)continue;const S=Math.max(0,_.x-n.x,n.x-v.x),w=Math.max(0,_.y-n.y,n.y-v.y),M=Math.max(0,_.z-n.z,n.z-v.z),b=S*S+w*w+M*M;b<.36&&(g=Math.min(g,1-.41*Math.min(1,y/.2)*Math.exp(-6*Math.sqrt(b))))}x.fill(g,m*3,m*3+3)}d.setAttribute("color",new ri(x,3)),o.geometry=d,o.material.vertexColors=!0}}function y3(i){const{rect:t,wall:e,floor:n,steps:s,rooms:o,partitionX:r}=bt,a=Le(i,"north"),c=bt.height-kn.slab,l=Le(a,"west","west"),h=Le(a,"east","east");o.forEach(({id:x,x0:m,x1:g,door:_,windows:v},y)=>{const S=y?h:l,w=y?Ze:Kt;cs(S,La(m,g,t.z0,t.z1),0,n,Tn.floor),Pn(S,"x",m,g,t.z0,e,n,c),Pn(S,"x",m,g,t.z1-e,e,n,c,[_,...v]),Pn(S,"z",t.z0+e,t.z1-e,y?g-e:m,e,n,c),_u(S,x,w.origin,n,w.size)}),Pn(a,"z",t.z0+e,t.z1-e,r-e/2,e,n,c);const{partition:f,origin:d,innerDoor:u}=Kt;Pn(l,"z",t.z0+e,t.z1-e,d.x+f.x-f.thickness/2,f.thickness,n,c,[{...u,z:d.z+u.z}]),zu(a,bt);const p=Le(a,"stairs","steps");for(let x=0;x<s.count;x++){const m=t.z1+x*s.run;cs(p,La(s.x0,s.x1,m,m+s.run),0,(s.count-x)*s.rise,Tn.step)}}function S3(i){const{rect:t,wall:e,floor:n,door:s,windows:o,chimney:r}=gt,a=Le(i,"kitchen","kitchen"),c=gt.height-kn.slab;cs(a,t,0,n,Tn.floor);for(const l of[t.z0,t.z1-e])Pn(a,"x",t.x0,t.x1,l,e,n,c);Pn(a,"z",t.z0+e,t.z1-e,t.x0,e,n,c),Pn(a,"z",t.z0+e,t.z1-e,t.x1-e,e,n,c,[s,...o]);for(const l of a.children)l.isMesh&&(l.position.x>t.x1-e||l.position.z>t.z1-e)&&(l.userData.cutaway=!0);_u(a,"kitchen",{x:t.x0+e,z:t.z0+e},n,{w:t.x1-t.x0-2*e,d:t.z1-t.z0-2*e,h:c-n}),ls(zu(a,gt),Tn.wall,r.x,(gt.height+r.top)/2,r.z,r.size,r.top-gt.height,r.size)}function b3(i){const{rect:t,wall:e,height:n,door:s}=ds,o=Le(i,"toilet","toilet");Pn(o,"x",t.x0,t.x1,t.z0,e,0,n),Pn(o,"z",t.z0+e,t.z1,t.x0,e,0,n,[s])}let Hl;function w3(){if(typeof document>"u")return null;if(!Hl){const i=ue(256),t=ee(395);ft(i,"#fff0d7");for(let e=0;e<68;e++)Yt(i,t()*256,t()*256,6+t()*46,e%3?"#bc50222d":"#ffdeb966");for(let e=0;e<2100;e++)Mt(i,e%3?"#92281960":"#ffffe397",t()*256,t()*256,.33+t(),.72);Hl=Je(i)}return Hl}function E3(i,t,e,n){const s=Le(i,e?"split-pomegranate":"pomegranate-fruit");s.position.copy(t);const o=new he,r=ai.pomegranate.radius*(.87+.24*n()),a=oe(14823961,.68+n()*.46);for(let c=0;c<=13;c++){const l=Math.PI*c/13,h=e?.49*Math.sin(l)**3:0;for(let f=0;f<=20;f++){const d=h+(pe-2*h)*f/20,u=Math.sin(d)*Math.sin(l),p=Math.cos(d)*Math.sin(l),x=a.clone().lerp(oe(16757824,1),.52*(.5+u*.5)*(1-c/14)),m=1+.027*Math.cos(d*6)*Math.sin(l)**2;o.vertex(k(u*m,Math.cos(l)*.97,p*m).multiplyScalar(r),x,f/20,c/13);const g=c*21+f;c&&f&&o.indices.push(g-22,g-1,g,g-22,g,g-21)}}if(e){o.oval(k(),r*.8,r*.92,r*.81,16764282,14);for(let c=-3;c<=3;c++){const l=3-Math.abs(c)*.64;for(let h=-Math.floor(l);h<=l;h++){const f=c*.17,d=h*.135;o.oval(k(d,f,Math.sqrt(1-f*f-d*d)*.93).multiplyScalar(r),.08*r,.095*r,.09*r,n()<.4?16728644:11798551)}}}for(let c=0;c<6;c++){const l=c*pe/6;o.tube([de(l,.12,-.89),de(l,.165,-1.06),de(l,.27,-1.22)].map(h=>h.multiplyScalar(r)),[r*.095,r*.084,0],9319958,5)}o.build(s,"rind",{map:w3(),roughness:.36})}function T3(i,t,e,n){const s=ai[t],o=new he;for(let r=e.length-1;r>0;r--){const a=Math.floor(n()*(r+1));[e[r],e[a]]=[e[a],e[r]]}if(t==="pomegranate"){const r=[];for(const a of e)if(r.every(c=>a.distanceTo(c)>.18)&&r.push(a),r.length===s.count)break;r.sort((a,c)=>c.z-a.z).forEach((a,c)=>{const l=a.clone().add(k(0,-.126,0));o.tube([a,l],.004,8413224),E3(i,l,c<s.open,n)})}if(t==="jujube"){const r=Le(i,"dates");r.userData.centers=[],r.userData.offsets=[];for(let a=0;a<s.count;a++){r.userData.offsets.push(o.indices.length);const c=e[a%e.length];let l;for(let d=0;d<32&&(l=c.clone().add(de(n()*pe,.079*n(),-.04-.128*n())),!r.userData.centers.every(u=>u.distanceTo(l)>.058));d++);const h=s.radius*(.82+.28*n());o.tube([c,l],.002,9007168,4);const f=a%5===0?11649092:a%5===1?12079641:10298385;o.oval(l,h,h*1.33,h,d=>oe(a%5===1&&d>=3?11909443:f,.78+d*.07)),r.userData.centers.push(l)}o.build(r,"jujube-fruits",{roughness:.41});return}if(t==="wutong")for(const r of e.slice(0,s.capsules)){const a=r.clone().add(k(.055,.32,.02));o.tube([r,a],[.009,.003],7360810);for(let c=0;c<6;c++){const l=r.clone().lerp(a,.14+c*.155),h=l.clone().add(de(c*2.4,.08,.018));o.tube([l,h],[.006,.003],7689519,4),o.oval(h,.028,.015,.028,6899499),o.tube([h,h.clone().add(k(0,.04)),h.clone().add(k(0,.103))],[.018,.032,.001],10977858)}}o.build(i,"fruit-stems")}function A3(i,t){const{dir:[e,n],branchFrom:s,branchLength:o,hang:r,ropeGap:a}=Vi,{depth:c,thickness:l,rope:h}=kn.seat,f=Le(i,"swing","swing");f.position.set(t.x,0,t.z),f.rotation.y=-Math.atan2(n,e);const d=new he;d.tube([k(0,s),k(.48,s+.045),k(.94,s),k(1.68,s),k(o,s+.29),k(o+.21,s+.67)],[.135,.12,.098,.082,.045,.006],6701356,13),d.build(f,"swing-limb",Oc(t.kind));const u=new he,p=Le(f,"swing-pivot");p.position.set(r,s,0);for(const m of[-1,1]){const g=m*a/2;for(let v=0;v<3;v++){const y=[];for(let S=0;S<=64;S++){const w=v*pe/3+S*.77;y.push(k(g+h*.31*Math.cos(w),-1.3*S/64,h*.31*Math.sin(w)))}u.tube(y,.0067,v===1?11173701:14071417,4)}const _=m>0?.093:.104;for(let v=-1;v<=1;v++)u.tube(Array.from({length:21},(y,S)=>k(g+.017*v,_*Math.cos(S*pe/20),_*Math.sin(S*pe/20))),.01,12622692);for(const v of[-.13,-1.3-.04])u.oval(k(g,v),.025,.026,.024,10057028)}u.build(p,"hemp");const x=ls(p,9724475,0,-1.3,0,a+.16,l,c);x.name="swing-seat"}function R3(i){for(const[o,r]of Zn.entries()){let D=function(G,it){const ct=Math.min(1,Math.max(0,.21+.58*G.y/T+.21*Math.sin(3*G.x+2*G.z)));return oe(L,it).lerp(oe(m?12171099:g?11775053:10202169,it),ct**3*.69).multiplyScalar(.66+.47*ct)},H=function(G,it){const ct=x.leaf*(m?.94:1.7+N()*1.26),V=G.clone().add(de(it,ct*.54,ct*(N()-.39))),lt=V.clone().add(de(it+.19,ct*.45,ct*(g?-.77:-.26)));M.tube([G,V,lt],[ct*.014,ct*.009,.0015],7300397,3);for(let _t=0;_t<(m?5:9);_t++){const ut=(_t+1)/(m?5:9),J=ut<.5?G.clone().lerp(V,2*ut):V.clone().lerp(lt,ut*2-1),xt=x.leaf*(.72+N()*.67);b.leaf(J,it+(_t%2?1:-1)*(.61+N()),xt,xt*(m?.92:_?.36:.6),N()*1.63-(g?1.24:.85),D(G,.42+N()*.79+.7*G.y/T),N()*2.4-1.2)}},z=function(G,it){E.push(G);for(let ct=0;ct<(g?5:_?2:1);ct++)H(G,it+2.4*ct+N());for(let ct=0;ct<(m?13:9);ct++){const V=it+2.4*ct+p()*.5,lt=x.leaf*(.56+p()*.73),_t=G.clone().add(de(V,lt*.23,(p()-.4)*lt*.85));M.tube([G,_t],lt*.013,7958581,3),b.leaf(_t,V,lt,lt*(m?.92:_?.33:.56),p()*1.72-1.07,D(G,(.53+G.y/T*.52)*(.63+.82*p())),p()*2.4-1.2)}},K=function(G,it,ct,V,lt,_t){const ut=it+(p()-.5)*.45,J=G.clone().add(de(ut,ct,V)),xt=G.clone().lerp(J,.53).add(de(ut+Math.PI/2,(p()-.5)*ct*.63,ct*(g?.22:.09))),Ft=lt*(_t?.59:.21),yt=G.clone().lerp(xt,.58).add(de(ut-1.55,ct*.12,-ct*.03));if(M.tube([G,yt,xt,J],[lt,lt*.88,lt*.75,Ft],A,_t>1?9:5),_t<=1&&(H(yt,ut+1.2),H(xt,ut-1.32),(g||m)&&H(J,ut-.7)),!_t){z(J,ut),p()<.64&&z(xt,ut+1.7);return}const j=_&&_t===3?5:_t===1?2:3;for(let rt=0;rt<j;rt++){const Z=(rt/(j-1)-.5)*(_t===3?2.8:2.12),ot=rt===0||rt===3,tt=_t===1&&g?-.08:(p()-.27)*(.14+.06*_t);K(ot?xt:J,ut+Z,d*(.096+.094*p())*_t**.62,T*tt,Ft,_t-1)}};var t=D,e=H,n=z,s=K;const{kind:a,id:c,x:l,z:h,height:f,crown:d,trunkRadius:u}=r,p=ee(7919+o*401),x=ai[a],m=a==="wutong",g=a==="jujube",_=a==="pomegranate",v=Le(i,c,c),y=Le(v,"trunk"),S=Le(v,"canopy");y.position.set(l,0,h),S.position.set(l,x.fork,h),S.userData.layer="canopy";const w=new he,M=new he,b=new Qa,E=[],A=g?6898734:m?9797998:7819838,T=f-x.fork,C=g?[k(),k(.16,.61,.11),k(.23,1.14,.04),k(.06,1.52,-.025),k(0,1.75),k(0,x.fork)]:[k(),k(.06*u,x.fork*.15),k(-.25*u,x.fork*.6,.19*u),k(0,x.fork)];w.tube(C,C.map((G,it)=>u*(it===0?1.38:1.06-.24*it/(C.length-1))),A,22);for(let G=0;G<7;G++){const it=G*2.4;w.tube([k(0,u*1.63),de(it,u,u*.45),de(it,u*(1.6+p()),.002)],[u*.73,u*.38,.003],A,8)}w.build(y,"bole",Oc(a)).userData.solid=!0,g&&A3(v,r);const L=m?7841868:g?8889669:5538613,N=ee(853+o);_||M.tube([k(),k(-.18*u,T*.24),k(.35*u,T*.49),k(0,T*.73)],[.83*u,.59*u,.39*u,.018],A,16);for(let G=0;G<x.limbs;G++){const it=G*2.4+o+.32*p(),ct=G/x.limbs,V=_?de(it,.284,.89+p()*.18):k(0,T*ct*.59);_&&M.tube([k(),de(it+.44,.124,.29),de(it-.19,.173,.637),V],[.063,.053,.05,.045],A,11),K(V,it,d*(_?.28:.56-ct*.34)*(.78+p()*.36),T*(_?.235:.21+p()*.17),u*(_?.56:.43-.25*ct),_?3:2)}M.build(S,"branches",Oc(a)),b.attach(S,a,m?.052:.014),T3(S,a,E,p);const W=new ci().setFromObject(S),X=W.getSize(k());S.scale.set(2*d/X.x,T/(W.max.y-x.fork),2*d/X.z)}}function P3(i){const{slabs:t,slabSize:e}=Ps,n=Le(i,"stones","stone");for(const s of t)ls(n,Tn.stone,s.x,s.y+e.t/2,s.z,e.l,e.t,e.w).rotation.y=s.rot*Math.PI/180}function C3(){const i=new Gi;cs(i,He,-.42,0,Tn.earth).name="ground";for(const t of m0)cs(Le(i,"wall-"+t.id),t.rect,0,t.height,Tn.wall).name="earth";cs(Le(i,"screen","screen"),rs.rect,0,rs.height,Tn.screen);for(const t of[y3,S3,m3,x3,b3,R3,P3])t(i);return i}const ho=(i,t)=>new U(xn(i.x0,i.x1),t,xn(i.z0,i.z1)),D3=[...bt.rooms.map(i=>[i.id,i.name,ho({...bt.rect,...i},bt.height)]),["kitchen","厨房",ho(gt.rect,gt.height)],["gate","大门",new U(Pe.x,Pe.height,xn(Pe.z0,Pe.z1))],["screen","影背墙",ho(rs.rect,rs.height)],["toilet","茅厕",ho(ds.rect,ds.height)],["pig","猪圈",ho(qi.rect,qi.wallH)],["well","压水井",new U(En.x,ai.pump.lever+En.platform.height,En.z)],...Zn.map(i=>[i.id,i.name,new U(i.x,i.height,i.z)])];function L3(i,t){const e=new Jx({antialias:!0,alpha:!0}),n=e.domElement;n.setAttribute("aria-label","拖动旋转院落，滚轮缩放，点选查看尺寸"),i.prepend(n),e.shadowMap.enabled=!0,e.shadowMap.type=Ko,e.shadowMap.autoUpdate=!1;const s=new Lf,o=C3();M3(o);const r=v3(o);UM(o,r);const a=nv(o,r,V),c=xv(o,r),l=Cv(o,r,e,V),h=W_(o,r),f=d_(),d=o.getObjectByName("rooster").getWorldPosition(new U),u=[];o.traverse(j=>{j.userData.lintel&&u.push(j)});const p=new qn(35,1,.075,320),x=new Xa(-1,1,1,-1,.05,120);let m=x;const g=new OM(m,n);g.maxPolarAngle=Math.PI/2-.035,g.minZoom=.65,g.maxZoom=6;const _=new jp(16775144,2.32);_.position.fromArray(kn.sun),_.castShadow=!0,Object.assign(_.shadow.camera,{left:-13,right:13,top:14,bottom:-12,near:.1,far:60}),_.shadow.bias=-16e-5,_.shadow.normalBias=.012,_.shadow.radius=2.25;const v=new Be(new li(100,100),new Bp({color:6309417,opacity:.15}));v.material.onBeforeCompile=j=>{j.vertexShader=`varying vec2 clipPosition;
`+j.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
clipPosition=gl_Position.xy;`),j.fragmentShader=`varying vec2 clipPosition;
`+j.fragmentShader.replace("#include <tonemapping_fragment>","gl_FragColor.a *= 1.0-smoothstep(.76,1.0,max(abs(clipPosition.x),abs(clipPosition.y)));")},v.rotation.x=-Math.PI/2,v.receiveShadow=!0,s.add(o,_,v);const y=D3.map(([j,rt,Z])=>{const ot=document.createElement("button");return ot.textContent=rt,ot.className="pin",ot.onclick=()=>t(j),i.append(ot),{tag:ot,id:j,point:Z}});let S,w,M,b=!1;const E=()=>Oe.views[S]||kn.cameras[S],A=()=>!!E().only,T=j=>document.getElementById(j).checked;function C(j,rt){const Z=[];for(const{tag:ot,id:tt,point:dt}of y){if(ot.hidden=!0,!T("pins")||E().width||S==="mural"||S==="walk"||S==="north"&&!["west","east"].includes(tt)||S==="kitchen"&&tt!=="kitchen")continue;const pt=dt.clone();!T("canopy")&&Zn.some(Xt=>Xt.id===tt)&&(pt.y=0),!T("roof")&&["west","east","kitchen"].includes(tt)&&(pt.y=0),pt.project(m);const Bt=(pt.x+1)*j/2,It=(1-pt.y)*rt/2,Ot=ot.textContent.length*7+11;Bt<Ot||Bt>j-Ot||It<52||It>rt-8||Z.some(Xt=>Math.abs(It-Xt.y)<42&&Math.abs(Bt-Xt.x)<Ot+Xt.half)||(Z.push({x:Bt,y:It,half:Ot}),ot.hidden=!1,ot.style.left=Bt+"px",ot.style.top=It+"px")}}const L=uM(s,o,e,_,v,V),D=Ov(o,p,n,e,V,l,a,h),N=kv(o,p,n,V,D.interact),H=ho(gt.rect,1),z=matchMedia("(prefers-reduced-motion: reduce)");z.addEventListener("change",V);const K=Uv(s,e,_,L,V);let W,X,G,it=0;document.addEventListener("visibilitychange",()=>{K.reset(),document.hidden||V()});function ct(){if(clearTimeout(X),M=null,!S||i.hidden||document.hidden)return;const j=W?.(performance.now()),rt=S==="walk",Z=rt&&N.advance(),ot=D.animate(rt,z.matches),tt=performance.now()/1e3,dt=h.update(tt,z.matches),pt=rt||S==="rooster";f(h.crow,pt&&G&&!G.paused&&L.period.id!=="night"?Math.max(0,1-m.position.distanceTo(d)/7):0);const Bt=a.update(performance.now()/1e3,z.matches,S==="hearth"||S==="firebox"||rt&&m.position.distanceToSquared(H)<12),It=c(m,performance.now()/1e3,z.matches),Ot=l.update(m,rt,K.profile==="high"),Xt=T("roof")||g.getPolarAngle()>.13;for(const Jt of u){if(Jt.userData.cutaway&&S==="hearth"){Jt.visible=!1;continue}Jt.visible!==Xt&&(e.shadowMap.needsUpdate=!0),Jt.visible=Xt}const se=!z.matches&&(T("canopy")||!A()||E().only.some(Jt=>["flowers","ginger","beds"].includes(Jt)));(dt||!z.matches&&(rt||E().people||se))&&tt-it>(K.profile==="high"?.15:.48)&&(e.shadowMap.needsUpdate=!0,it=tt),Nu.value=se?performance.now()*.001:0,L.render(m,S,z.matches?2.8:performance.now()*.001,T("roof"));const Ie=dt||Bt||It||Ot||ot||se||S==="kitchen"&&!z.matches&&T("roof");if(j&&z.matches&&!Ie)X=setTimeout(V,160);else if(Z||Ie||j){const Jt=K.probe(performance.now(),Z||j);Z||Jt||j?V():X=setTimeout(V,50)}else K.reset();C(i.clientWidth,i.clientHeight),document.querySelector("#needle").style.transform="rotate("+(rt?N.angle:g.getAzimuthalAngle())+"rad)",document.querySelector("#modelZoom").textContent=Math.round(m.zoom*100*(m.isPerspectiveCamera?w.distance/g.getDistance():1))+"%",b||(b=!0,document.querySelector("#loading").hidden=!0,G=zv(Dv))}function V(){M||(M=requestAnimationFrame(ct))}function lt(){const j=i.clientWidth,rt=i.clientHeight;if(!j||!rt||!w)return;if(e.setSize(j,rt,!1),m.isPerspectiveCamera){if(m.aspect=j/rt,S!=="walk"&&(m.fov=Math.min(108,2*Math.atan(Math.tan(E().fov*Math.PI/360)*Math.max(1,(S==="orbit"?1.18:1.32)/m.aspect))*180/Math.PI)),S==="homecoming"&&m.aspect<.6){const ot=Math.min(rt*.135,(.6*rt-j)*.95);m.setViewOffset(j,rt,-ot,0,j,rt)}else m.clearViewOffset();V();return}const Z=Math.max(w.h,w.w*rt/j)/2;m.top=Z,m.bottom=-Z,m.right=Z*j/rt,m.left=-m.right,m.updateProjectionMatrix(),V()}function _t(){for(const j of o.children)j.visible=!A()||E().only.includes(j.name);o.traverse(j=>{const rt=j.userData.layer;rt&&rt!=="trunk"&&(j.visible=T(rt)),j.userData.cutaway&&(j.visible=S!=="hearth"),j.name==="outside"&&(j.visible=S!=="hearth")}),e.shadowMap.needsUpdate=!0,V()}function ut(j){K.reset(),S=j,document.querySelector("#hint").textContent=j==="companions"||j==="petting"||j==="dog"?"点大黄的头，看看它怎么蹭父亲的腿":j==="firebox"||j==="hearth"?"点竖把手拉风箱，连点可连续鼓风":j==="television"||j==="desk"?"点电视屏幕开关电视":j==="posters"?"点两张挂历之间的白绳开关灯":"拖动旋转　·　滚轮缩放　·　点选查看尺寸",g.enabled=j!=="walk",N.mode(j==="walk"),document.querySelector("#roof").checked=!["top","hearth","mural","entrance"].includes(j),document.querySelector("#roof").disabled=["hearth","mural","entrance"].includes(j),document.querySelector("#pins").disabled=!!E().width||j==="mural",document.querySelector("#canopy").checked=j==="orbit"||E().people||j==="sky"||j==="walk"||!!E().only?.some(Ot=>Zn.some(Xt=>Xt.id===Ot)),document.querySelector("#canopy").disabled=A(),_t(),v.position.y=A()&&!E().only.includes("ground")?0:-.42;for(const Ot of u)Ot.visible=!(S==="hearth"&&Ot.userData.cutaway);if(m=E().fov?p:x,j==="walk"){w={distance:1},lt();return}g.object=m,g.minDistance=E().inside||E().people?.32:j==="sky"?2:5,g.maxDistance=46,g.maxPolarAngle=E().inside?Math.PI*.92:j==="sky"||E().skyward?Math.PI*.78:Math.PI/2-.035;const{position:rt,target:Z,width:ot,height:tt}=E();if(m.position.fromArray(rt),m.zoom=1,g.target.fromArray(Z),g.update(),m.updateMatrixWorld(),m.isPerspectiveCamera){w={distance:g.getDistance()},lt();return}if(ot){w={w:ot,h:tt},lt();return}const dt=new ci;o.updateMatrixWorld();const pt=[];o.traverse(Ot=>{Ot.userData.layer==="roof"&&!Ot.visible&&(pt.push(Ot),Ot.visible=!0)}),o.traverseVisible(Ot=>{if(!Ot.isMesh)return;Ot.geometry.boundingBox||Ot.geometry.computeBoundingBox();const Xt=Ot.geometry.boundingBox.clone();Xt.applyMatrix4(m.matrixWorldInverse.clone().multiply(Ot.matrixWorld)),dt.union(Xt)});for(const Ot of pt)Ot.visible=!1;const Bt=dt.getCenter(new U),It=new U(Bt.x,Bt.y,0).applyQuaternion(m.quaternion);m.position.add(It),g.target.add(It),w={w:(dt.max.x-dt.min.x)*1.12,h:(dt.max.y-dt.min.y)*1.12},g.update(),lt()}const J=new nm;let xt;n.addEventListener("pointerdown",j=>{xt=j.isPrimary?[j.clientX,j.clientY]:null}),n.addEventListener("pointerup",j=>{if(S==="walk"||!xt||Math.hypot(j.clientX-xt[0],j.clientY-xt[1])>5||(E().inside||S==="hearth")&&D.interact(j,!0,m))return;const rt=n.getBoundingClientRect();J.setFromCamera({x:(j.clientX-rt.left)*2/rt.width-1,y:1-(j.clientY-rt.top)*2/rt.height},m);const Z=[];o.traverseVisible(pt=>{pt.isMesh&&Z.push(pt)});const ot=J.intersectObjects(Z,!1)[0];let tt=ot?.object,dt;for((tt?.parent?.name==="north"||tt?.parent?.name==="roof"&&tt.parent.parent.name==="north")&&(dt=ot.point.x<bt.partitionX?"west":"east");tt&&!dt;)dt=tt.userData.site,tt=tt.parent;(dt||!A())&&t(dt||"lot")});function Ft(j){o.traverse(rt=>{if(!rt.isMesh)return;let Z=rt;for(;Z&&!Z.userData.site;)Z=Z.parent;rt.userData.litPane||!rt.userData.solid||Array.isArray(rt.material)||(rt.userData.original||(rt.userData.original=rt.material),rt.material=rt.userData.original,Z?.userData.site===j&&(rt.userData.accent||(rt.userData.accent=rt.material.clone(),rt.userData.accent.onBeforeCompile=rt.material.onBeforeCompile,rt.userData.accent.customProgramCacheKey=rt.material.customProgramCacheKey,rt.userData.accent.emissive.setHex(1510146)),rt.material=rt.userData.accent))}),V()}function yt(j){m.zoom=Te.clamp(m.zoom*j,g.minZoom,g.maxZoom),m.updateProjectionMatrix(),V()}return g.addEventListener("change",V),new ResizeObserver(lt).observe(i),{setFilm(j){W=j,V()},preset:ut,leaveWalk:()=>N.mode(!1),layers:_t,zoom:yt,highlight:Ft,lighting:L,quality:K,get audio(){return G},get camera(){return m},controls:g,scene:s,renderer:e}}let ei;const ye=i=>document.querySelector(i);ye("#village").innerHTML=f_();document.querySelectorAll("i[data-icon]").forEach(i=>{i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${u_[i.dataset.icon]}"/></svg>`});ye("#stats").innerHTML=[["东西",Dn(He),"m"],["南北",Qe(He),"m"],["占地",Dn(He)*Qe(He),"m²"]].map(([i,t,e])=>`<div><dt>${i}</dt><dd>${t} <small>${e}</small></dd></div>`).join("");const Ai=ye("#viewport"),gr=ye(".details select");Ai.innerHTML=h_();const _0=ye(".plan");for(const[i,t]of Object.entries(Si))gr.add(new Option(t.name,i));function I3(i){const t=n=>n.width+" × "+n.height+" 米";if(i==="kitchen")return"屋高 "+gt.height+" 米，净高约 "+(gt.height-kn.slab-gt.floor).toFixed(1)+" 米。东墙门洞 "+t(gt.door)+"。";const e=bt.rooms.find(n=>n.id===i);return e?"屋高 "+bt.height+" 米，南门洞 "+t(e.door)+"。"+(i==="west"?"里外屋之间的门洞 "+t(Kt.innerDoor)+"。":"西墙与西北屋隔开，窗在门东。"):Si[i].note}function xr(i){ei?.highlight(i),gr.value=i,ye("#measureText").textContent=Si[i].measure,ye("#note").textContent=ye("#model").hidden?Si[i].note:I3(i),ye(".selected")?.classList.remove("selected"),ye(`[data-site="${i}"]`)?.classList.add("selected")}xr("lot");gr.onchange=()=>xr(gr.value);for(const i of["crowns","grid","measure"]){const t=ye("#"+i);t.onchange=()=>_0.querySelectorAll("."+i).forEach(e=>e.setAttribute("display",t.checked?"inline":"none")),t.onchange()}ye("#download").onclick=()=>{const i=_0.cloneNode(!0);i.removeAttribute("style"),i.querySelector(".selected")?.classList.remove("selected");const t=document.createElement("a");t.href=URL.createObjectURL(new Blob([i.outerHTML],{type:"image/svg+xml"})),t.download="任县老家平面图.svg",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)};let On=1,Ns=0,Us=0;function yr(){const i=(On-1)*Ai.clientWidth/2,t=(On-1)*Ai.clientHeight/2;Ns=Te.clamp(Ns,-i,i),Us=Te.clamp(Us,-t,t),_0.style.transform=`translate(${Ns}px,${Us}px) scale(${On})`,ye("#planTools output").textContent=Math.round(100*On)+"%",ye("#out").disabled=On===1,ye("#in").disabled=On===5}function tl(i,t=0,e=0){const n=On;On=Te.clamp(i,1,5),Ns=t+(Ns-t)*On/n,Us=e+(Us-e)*On/n,yr()}ye("#in").onclick=()=>tl(On*1.3);ye("#out").onclick=()=>tl(On/1.3);ye("#reset").onclick=()=>tl(1);Ai.onwheel=i=>{i.preventDefault();const t=Ai.getBoundingClientRect();tl(On*Math.exp(-i.deltaY*.002),i.clientX-t.left-t.width/2,i.clientY-t.top-t.height/2)};window.addEventListener("resize",yr);let Un=null;Ai.onpointerdown=i=>{i.isPrimary&&(Un={x:i.clientX,y:i.clientY,left:Ns,top:Us,id:i.target.closest("[data-site]")?.dataset.site||"lot"},Ai.setPointerCapture(i.pointerId))};Ai.onpointermove=i=>{if(!Un||!i.isPrimary)return;const t=i.clientX-Un.x,e=i.clientY-Un.y;Math.hypot(t,e)>5&&(Un.drag=!0),Un.drag&&(Ns=Un.left+t,Us=Un.top+e,yr())};Ai.onpointerup=i=>{i.isPrimary&&(Un&&!Un.drag&&xr(Un.id),Un=null)};Ai.onpointercancel=()=>{Un=null};yr();const nr=[...document.querySelectorAll("[data-view]")],Ou={...Object.fromEntries(["desk","television","net","sewing","table","posters","candles","cabinets"].map(i=>[i,"west"])),...Object.fromEntries(["granary","grain","jars","bed","gecko","cobweb"].map(i=>[i,"east"])),tricycle:"lot",flywheel:"lot",bicycle:"lot",courtyard:"lot",family:"lot",companions:"lot",dog:"lot",father:"lot",mother:"lot",hands:"lot",petting:"lot",washing:"lot",girl:"kitchen",boys:"swing",ropes:"swing",pigs:"pig",rooster:"lot",chicks:"lot",sky:"lot",afterglow:"lot",homecoming:"lot",moonrise:"lot",well:"well",fruit:"pomegranate",swing:"swing",garden:"garden",vines:"garden",flowers:"flowers",ginger:"ginger",trees:"wutong-west",vat:"vat",dates:"jujube",door:"west",threshold:"west",kitchenWall:"kitchen",shrine:"steps",entrance:"gate",mural:"screen",corner:"pig",...Object.fromEntries(["hearth","firebox","pantry","coal","fuel"].map(i=>[i,"kitchen"])),north:"west",kitchen:"kitchen"},Fc=ye("#quiet"),Bc=ye("#panel");function Ua(i){document.body.classList.toggle("quiet",i),Fc.setAttribute("aria-pressed",String(i)),Fc.textContent=i?"显示菜单":"净景"}Fc.onclick=()=>Ua(!document.body.classList.contains("quiet"));function za(i){document.body.classList.toggle("reading",i),Bc.setAttribute("aria-expanded",String(i)),Bc.querySelector("small").textContent=i?"收起资料":"院落资料"}Bc.onclick=()=>za(!document.body.classList.contains("reading"));window.addEventListener("keydown",i=>{i.key==="Escape"&&(Ua(!1),za(!1))});const As=ye("#detail");As.onchange=()=>So(As.value);function So(i){As.value=nr.some(e=>e.dataset.view===i)?"":i,As.classList.toggle("active",!!As.value);const t=i==="plan";document.body.classList.toggle("scenic",!t&&i!=="walk"),Ua(!1),za(!1);for(const e of["planTools","planLayers","viewport"])ye("#"+e).hidden=!t;for(const e of["modelTools","modelLayers","model","needle","quality","hint"])ye("#"+e).hidden=t;for(const e of nr)e.setAttribute("aria-pressed",String(e.dataset.view===i));ye("h2").textContent=t?"院落平面图":"老家院落";for(const e of gr.options)e.disabled=i==="north"?!["west","east","steps"].includes(e.value):i==="kitchen"&&e.value!=="kitchen";if(t)ye("#compass").hidden=!ei,ei?.leaveWalk(),yr();else{if(ye("#compass").hidden=!1,!ei)try{ei=L3(ye("#model"),e=>{xr(e),e!=="lot"&&!document.body.classList.contains("quiet")&&za(!0)}),window.__app=ei,n_(ei,So,Ua)}catch(e){console.error(e),ye("#error").hidden=!1,As.disabled=!0,nr.filter(n=>n.dataset.view!=="plan").forEach(n=>n.disabled=!0),So("plan");return}ei.preset(i)}xr(Ou[i]||"lot")}for(const i of nr)i.onclick=()=>So(i.dataset.view);for(const i of["roof","canopy","pins"])ye("#"+i).onchange=()=>ei.layers();ye("#closer").onclick=()=>ei.zoom(1.25);ye("#further").onclick=()=>ei.zoom(.8);ye("#home").onclick=()=>So(As.value||ye("nav [aria-pressed=true]").dataset.view);const Gl=new URLSearchParams(location.search).get("view");So(nr.some(i=>i.dataset.view===Gl)||Object.hasOwn(Ou,Gl)?Gl:"orbit");
