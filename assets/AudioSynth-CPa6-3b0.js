import{t as B}from"./locale-CgdvcXRp.js";const _h=new WeakMap,Bd="scrap.motel.volume";let nr=1;try{const s=Number(localStorage.getItem(Bd)??1);s>=0&&s<=1&&(nr=s)}catch{}function at(s){let e=_h.get(s);return e||(e=s.createGain(),e.gain.value=nr,e.connect(s.destination),_h.set(s,e)),e}function MT(){return nr}function ST(s,e){nr=Math.min(1,Math.max(0,e)),s&&(at(s).gain.value=nr);try{localStorage.setItem(Bd,String(nr))}catch{}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xo="188",Fm=0,yh=1,km=2,Aa=1,Bm=2,Hr=3,di=0,Yt=1,En=2,ir=0,Kr=1,ka=2,Mh=3,Sh=4,zm=5,er=100,Vm=101,Gm=102,Hm=103,Wm=104,qm=200,Xm=201,Ym=202,Km=203,zd=204,Vd=205,$m=206,Zm=207,Jm=208,Qm=209,jm=210,e0=211,t0=212,n0=213,i0=214,_c=0,yc=1,Mc=2,to=3,Sc=4,bc=5,Tc=6,wc=7,wu=0,s0=1,r0=2,Di=0,Gd=1,Hd=2,Wd=3,qd=4,Xd=5,Yd=6,Kd=7,bh="attached",o0="detached",$d=300,Ji=301,ps=302,Ea=303,Ra=304,ms=1e3,ci=1001,Ba=1002,Ut=1003,Ca=1004,Ac=1005,Jt=1006,Zd=1007,Qi=1008,Rn=1009,Jd=1010,Qd=1011,no=1012,Au=1013,pi=1014,yn=1015,mi=1016,Eu=1017,Ru=1018,or=1020,jd=35902,ep=35899,tp=1021,np=1022,Kn=1023,Oi=1026,Ri=1027,Cu=1028,Pu=1029,gs=1030,Lu=1031,Iu=1033,Pa=33776,La=33777,Ia=33778,Na=33779,Ec=35840,Rc=35841,Cc=35842,Pc=35843,Lc=36196,Ic=37492,Nc=37496,Dc=37488,Uc=37489,za=37490,Oc=37491,Fc=37808,kc=37809,Bc=37810,zc=37811,Vc=37812,Gc=37813,Hc=37814,Wc=37815,qc=37816,Xc=37817,Yc=37818,Kc=37819,$c=37820,Zc=37821,Jc=36492,Qc=36494,jc=36495,eu=36283,tu=36284,Va=36285,nu=36286,io=2300,so=2301,vl=2302,Th=2303,wh=2400,Ah=2401,Eh=2402,a0=2500,l0=0,ip=1,iu=2,c0=3200,ro=0,u0=1,Ci="",Pt="srgb",Ln="srgb-linear",Ga="linear",Mt="srgb",xl=7680,h0=7681,bT=517,f0=519,d0=512,p0=513,m0=514,sp=515,g0=516,v0=517,rp=518,op=519,ap=35044,TT=35048,Rh="300 es",$n=2e3,oo=2001;function x0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ao(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function y0(){const s=ao("canvas");return s.style.display="block",s}const Ch={};function Ha(...s){const e="THREE."+s.shift();console.log(e,...s)}function lp(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function qe(...s){s=lp(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Ze(...s){s=lp(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Zn(...s){const e=s.join(" ");e in Ch||(Ch[e]=!0,qe(...s))}function M0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const S0={[_c]:_c,[Mc]:Tc,[Sc]:Sc,[to]:bc,[yc]:yc,[Tc]:Mc,[wc]:wc,[bc]:to};class _s{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ph=1234567;const $r=Math.PI/180,ar=180/Math.PI;function Qn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function je(s,e,t){return Math.max(e,Math.min(t,s))}function Nu(s,e){return(s%e+e)%e}function b0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function T0(s,e,t){return s!==e?(t-s)/(e-s):0}function Zr(s,e,t){return(1-t)*s+t*e}function w0(s,e,t,n){return Zr(s,e,1-Math.exp(-t*n))}function A0(s,e=1){return e-Math.abs(Nu(s,e*2)-e)}function E0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function R0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function C0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function P0(s,e){return s+Math.random()*(e-s)}function L0(s){return s*(.5-Math.random())}function I0(s){s!==void 0&&(Ph=s);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function N0(s){return s*$r}function D0(s){return s*ar}function U0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function O0(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Wa(s){return Math.pow(2,Math.floor(Math.log2(s)))}function F0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*u,a*c);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ol(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Du(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Uu(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=ol(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const it={DEG2RAD:$r,RAD2DEG:ar,generateUUID:Qn,clamp:je,euclideanModulo:Nu,mapLinear:b0,inverseLerp:T0,lerp:Zr,damp:w0,pingpong:A0,smoothstep:E0,smootherstep:R0,randInt:C0,randFloat:P0,randFloatSpread:L0,seededRandom:I0,degToRad:N0,radToDeg:D0,isPowerOfTwo:U0,ceilPowerOfTwo:O0,floorPowerOfTwo:Wa,setQuaternionFromProperEuler:F0,normalize:Uu,denormalize:Du};class re{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const x=Math.acos(m),M=Math.sin(x);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a;const x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _l=new I,Lh=new Mn;class nt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=i[0],m=i[3],g=i[6],x=i[1],M=i[4],y=i[7],b=i[2],T=i[5],_=i[8];return r[0]=o*v+a*x+l*b,r[3]=o*m+a*M+l*T,r[6]=o*g+a*y+l*_,r[1]=c*v+u*x+h*b,r[4]=c*m+u*M+h*T,r[7]=c*g+u*y+h*_,r[2]=f*v+d*x+p*b,r[5]=f*m+d*M+p*T,r[8]=f*g+d*y+p*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=f*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yl=new nt,Ih=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){const s={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ci?Ga:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ln]:{primaries:e,whitePoint:n,transfer:Ga,toXYZ:Ih,fromXYZ:Nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Ih,fromXYZ:Nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),s}const dt=k0();function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function sr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ms;class B0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=ao("canvas")),Ms.width=e.width,Ms.height=e.height;const i=Ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ao("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ui(t[n]/255)*255):t[n]=Ui(t[n]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let z0=0;class Ou{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ml(i[o].image)):r.push(Ml(i[o]))}else r=Ml(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?B0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let V0=0;const Sl=new I;class Kt extends _s{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=ci,i=ci,r=Jt,o=Qi,a=Kn,l=Rn,c=Kt.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Qn(),this.name="",this.source=new Ou(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=$d;Kt.DEFAULT_ANISOTROPY=1;class mt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=je(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,y=(d+1)/2,b=(g+1)/2,T=(u+f)/4,_=(h+v)/4,w=(p+m)/4;return M>y&&M>b?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=_/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=w/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=_/r,i=w/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class G0 extends _s{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ou(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends G0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cp extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class H0 extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ve{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,p,v,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){const f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,q0)}lookAt(e,t,n){const i=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Vi.crossVectors(n,bn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Vi.crossVectors(n,bn)),Vi.normalize(),To.crossVectors(bn,Vi),i[0]=Vi.x,i[4]=To.x,i[8]=bn.x,i[1]=Vi.y,i[5]=To.y,i[9]=bn.y,i[2]=Vi.z,i[6]=To.z,i[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],x=n[3],M=n[7],y=n[11],b=n[15],T=i[0],_=i[4],w=i[8],A=i[12],S=i[1],R=i[5],C=i[9],L=i[13],D=i[2],F=i[6],V=i[10],z=i[14],Q=i[3],G=i[7],J=i[11],ce=i[15];return r[0]=o*T+a*S+l*D+c*Q,r[4]=o*_+a*R+l*F+c*G,r[8]=o*w+a*C+l*V+c*J,r[12]=o*A+a*L+l*z+c*ce,r[1]=u*T+h*S+f*D+d*Q,r[5]=u*_+h*R+f*F+d*G,r[9]=u*w+h*C+f*V+d*J,r[13]=u*A+h*L+f*z+d*ce,r[2]=p*T+v*S+m*D+g*Q,r[6]=p*_+v*R+m*F+g*G,r[10]=p*w+v*C+m*V+g*J,r[14]=p*A+v*L+m*z+g*ce,r[3]=x*T+M*S+y*D+b*Q,r[7]=x*_+M*R+y*F+b*G,r[11]=x*w+M*C+y*V+b*J,r[15]=x*A+M*L+y*z+b*ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],x=l*d-c*f,M=a*d-c*h,y=a*f-l*h,b=o*d-c*u,T=o*f-l*u,_=o*h-a*u;return t*(v*x-m*M+g*y)-n*(p*x-m*b+g*T)+i*(p*M-v*b+g*_)-r*(p*y-v*T+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],x=t*a-n*o,M=t*l-i*o,y=t*c-r*o,b=n*l-i*a,T=n*c-r*a,_=i*c-r*l,w=u*v-h*p,A=u*m-f*p,S=u*g-d*p,R=h*m-f*v,C=h*g-d*v,L=f*g-d*m,D=x*L-M*C+y*R+b*S-T*A+_*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/D;return e[0]=(a*L-l*C+c*R)*F,e[1]=(i*C-n*L-r*R)*F,e[2]=(v*_-m*T+g*b)*F,e[3]=(f*T-h*_-d*b)*F,e[4]=(l*S-o*L-c*A)*F,e[5]=(t*L-i*S+r*A)*F,e[6]=(m*y-p*_-g*M)*F,e[7]=(u*_-f*y+d*M)*F,e[8]=(o*C-a*S+c*w)*F,e[9]=(n*S-t*C-r*w)*F,e[10]=(p*T-v*y+g*x)*F,e[11]=(h*y-u*T-d*x)*F,e[12]=(a*A-o*R-l*w)*F,e[13]=(t*R-n*A+i*w)*F,e[14]=(v*M-p*b-m*x)*F,e[15]=(u*b-h*M+f*x)*F,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,v=o*u,m=o*h,g=a*h,x=l*c,M=l*u,y=l*h,b=n.x,T=n.y,_=n.z;return i[0]=(1-(v+g))*b,i[1]=(d+y)*b,i[2]=(p-M)*b,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+g))*T,i[6]=(m+x)*T,i[7]=0,i[8]=(p+M)*_,i[9]=(m-x)*_,i[10]=(1-(f+v))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ss.set(i[0],i[1],i[2]).length();const a=Ss.set(i[4],i[5],i[6]).length(),l=Ss.set(i[8],i[9],i[10]).length();r<0&&(o=-o),zn.copy(this);const c=1/o,u=1/a,h=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=$n,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===$n)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===oo)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=$n,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===$n)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===oo)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ss=new I,zn=new Ve,W0=new I(0,0,0),q0=new I(1,1,1),Vi=new I,To=new I,bn=new I,Dh=new Ve,Uh=new Mn;class Fi{constructor(e=0,t=0,n=0,i=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Fu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let X0=0;const Oh=new I,bs=new Mn,_i=new Ve,wo=new I,_r=new I,Y0=new I,K0=new Mn,Fh=new I(1,0,0),kh=new I(0,1,0),Bh=new I(0,0,1),zh={type:"added"},$0={type:"removed"},Ts={type:"childadded",child:null},bl={type:"childremoved",child:null};let Tl=!0,wl=!0;class Gt extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new I,t=new Fi,n=new Mn,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new nt}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=Tl,this.matrixWorldAutoUpdate=wl,this.matrixWorldNeedsUpdate=!1,this.layers=new Fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Fh,e)}rotateY(e){return this.rotateOnAxis(kh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fh,e)}translateY(e){return this.translateOnAxis(kh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wo.copy(e):wo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(_r,wo,this.up):_i.lookAt(wo,_r,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(_i),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),bl.child=e,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zh),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,K0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl=e}}Gt.DEFAULT_UP=new I(0,1,0);class xn extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z0={type:"move"};class Al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function El(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=Nu(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=El(o,r,e+1/3),this.g=El(o,r,e),this.b=El(o,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){const n=up[e.toLowerCase()];return n!==void 0?this.setHex(n,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return dt.workingToColorSpace(hn.copy(this),e),Math.round(je(hn.r*255,0,255))*65536+Math.round(je(hn.g*255,0,255))*256+Math.round(je(hn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(hn.copy(this),t);const n=hn.r,i=hn.g,r=hn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Pt){dt.workingToColorSpace(hn.copy(this),e);const t=hn.r,n=hn.g,i=hn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(ns),Vn.s===0&&(Vn.h=ns.h),ns.s===0&&(ns.h=Vn.h);const n=Zr(Vn.h,ns.h,t),i=Zr(Vn.s,ns.s,t),r=Zr(Vn.l,ns.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Ue;Ue.NAMES=up;class hp{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new hp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wT extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Gn=new I,yi=new I,Rl=new I,Mi=new I,ws=new I,As=new I,Vh=new I,Cl=new I,Pl=new I,Ll=new I,Il=new mt,Nl=new mt,Dl=new mt;class vn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gn.subVectors(e,t),i.cross(Gn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Gn.subVectors(i,t),yi.subVectors(n,t),Rl.subVectors(e,t);const o=Gn.dot(Gn),a=Gn.dot(yi),l=Gn.dot(Rl),c=yi.dot(yi),u=yi.dot(Rl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Il.setScalar(0),Nl.setScalar(0),Dl.setScalar(0),Il.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Il,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(Dl,r.z),o}static isFrontFacing(e,t,n,i){return Gn.subVectors(n,t),yi.subVectors(e,t),Gn.cross(yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Gn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return vn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ws.subVectors(i,n),As.subVectors(r,n),Cl.subVectors(e,n);const l=ws.dot(Cl),c=As.dot(Cl);if(l<=0&&c<=0)return t.copy(n);Pl.subVectors(e,i);const u=ws.dot(Pl),h=As.dot(Pl);if(u>=0&&h<=u)return t.copy(i);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ws,o);Ll.subVectors(e,r);const d=ws.dot(Ll),p=As.dot(Ll);if(p>=0&&d<=p)return t.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(As,a);const m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Vh.subVectors(r,i),a=(h-u)/(h-u+(d-p)),t.copy(i).addScaledVector(Vh,a);const g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(ws,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ht{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(e.matrixWorld),this.union(Ao)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(yr),Eo.subVectors(this.max,yr),Es.subVectors(e.a,yr),Rs.subVectors(e.b,yr),Cs.subVectors(e.c,yr),!Ul(J0,Es,Rs,Cs,Eo)))return!1;Gi.subVectors(Rs,Es),Hi.subVectors(Cs,Rs),is.subVectors(Es,Cs);let t=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-is.z,is.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,is.z,0,-is.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-is.y,is.x,0];return Ul(t,Es,Rs,Cs,Eo)?(Ro.crossVectors(Gi,Hi),t=[Ro.x,Ro.y,Ro.z],Ul(t,Es,Rs,Cs,Eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Si=[new I,new I,new I,new I,new I,new I,new I,new I],Hn=new I,Ao=new Ht,Es=new I,Rs=new I,Cs=new I,Gi=new I,Hi=new I,is=new I,yr=new I,Eo=new I,Ro=new I,ss=new I,J0=[1,0,0,0,1,0,0,0,1];function Ul(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ss.fromArray(s,r);const a=i.x*Math.abs(ss.x)+i.y*Math.abs(ss.y)+i.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),u=n.dot(ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const qt=new I,Co=new re;let Q0=0;class Ot extends _s{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ap,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?ol(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Du(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uu(e,this.array)}}class fp extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class dp extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}}const j0=new Ht,Mr=new I,Ol=new I;class gi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):j0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);const t=Mr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Ol)),this.expandByPoint(Mr.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let eg=0;const In=new Ve,Fl=new Gt,Ps=new I,Tn=new Ht,Sr=new Ht,ni=new I,Po=new I,Lo=new I;class Et extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(x0(e)?dp:fp)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ht);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,Tn.min),Lo.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Po.addVectors(Tn.min,Sr.min),Lo.addVectors(Tn.max,Sr.max),Tn.expandByPoint(Po),Tn.expandByPoint(Lo)):(Tn.expandByPoint(Sr.min),Tn.expandByPoint(Sr.max))}Tn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)ni.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(ni));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ni.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(e,c),ni.add(Ps)),i=Math.max(i,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new I,l[A]=new I;const u=new I,h=new I,f=new I,d=new re,p=new re,v=new re,m=new I,g=new I;function x(A,S,R){c[A]=c[S]=c[R]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,S),v.fromBufferAttribute(r,R),h.sub(u),f.sub(u),p.sub(d),v.sub(d);const C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(C),a[A].add(m),a[S].add(m),a[R].add(m),l[A].add(g),l[S].add(g),l[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,S=M.length;A<S;++A){const R=M[A],C=R.start,L=R.count;for(let D=C,F=Math.min(e.count,C+L);D<F;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new I,b=new I,T=new I,_=new I;function w(A){T.fromBufferAttribute(i,A),_.copy(T);const S=a[A];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),b.crossVectors(_,S);const C=b.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,S=n.count;A<S;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new Ot(f,u,h)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ap,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Gh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Gh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Qn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const mn=new I;class lo{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ol(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new lo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Du(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uu(e,this.data.array)}}const kl=new I,tg=new I,ng=new nt;class Yn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=kl.subVectors(n,t).cross(tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(kl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ng.getNormalMatrix(e),i=this.coplanarPoint(kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ig=0;class Cn extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Kr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zd,this.blendDst=Vd,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=f0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class sg extends Cn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ls;const br=new I,Is=new I,Ns=new I,Ds=new re,Tr=new re,mp=new Ve,Io=new I,wr=new I,No=new I,Hh=new re,Bl=new re,Wh=new re;class AT extends Gt{constructor(e=new sg){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Et;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pp(t,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new lo(n,3,0,!1)),Ls.setAttribute("uv",new lo(n,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),mp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ns.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Do(Io.set(-.5,-.5,0),Ns,o,Is,i,r),Do(wr.set(.5,-.5,0),Ns,o,Is,i,r),Do(No.set(.5,.5,0),Ns,o,Is,i,r),Hh.set(0,0),Bl.set(1,0),Wh.set(1,1);let a=e.ray.intersectTriangle(Io,wr,No,!1,br);if(a===null&&(Do(wr.set(-.5,.5,0),Ns,o,Is,i,r),Bl.set(0,1),a=e.ray.intersectTriangle(Io,No,wr,!1,br),a===null))return;const l=e.ray.origin.distanceTo(br);l<e.near||l>e.far||t.push({distance:l,point:br.clone(),uv:vn.getInterpolation(br,Io,wr,No,Hh,Bl,Wh,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Do(s,e,t,n,i,r){Ds.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Tr.x=r*Ds.x-i*Ds.y,Tr.y=i*Ds.x+r*Ds.y):Tr.copy(Ds),s.copy(e),s.x+=Tr.x,s.y+=Tr.y,s.applyMatrix4(mp)}const bi=new I,zl=new I,Uo=new I,Oo=new I;class ys{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){zl.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(zl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=Oo.dot(this.direction),l=-Oo.dot(Uo),c=Oo.lengthSq(),u=Math.abs(1-o*o);let h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(zl).addScaledVector(Uo,f),d}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);const n=bi.dot(this.direction),i=bi.dot(bi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,i,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,x=n.y-o.y,M=n.z-o.z,y=Math.abs(l),b=Math.abs(c),T=Math.abs(u);let _,w,A,S,R,C,L,D,F,V,z,Q;if(y>=b&&y>=T?(A=l,C=h,F=p,Q=g,l>=0?(_=c,w=u,S=f,R=d,L=v,D=m,V=x,z=M):(_=u,w=c,S=d,R=f,L=m,D=v,V=M,z=x)):b>=T?(A=c,C=f,F=v,Q=x,c>=0?(_=u,w=l,S=d,R=h,L=m,D=p,V=M,z=g):(_=l,w=u,S=h,R=d,L=p,D=m,V=g,z=M)):(A=u,C=d,F=m,Q=M,u>=0?(_=l,w=c,S=h,R=f,L=p,D=v,V=g,z=x):(_=c,w=l,S=f,R=h,L=v,D=p,V=x,z=g)),A===0)return null;const G=_/A,J=w/A,ce=1/A,ge=S-G*C,Pe=R-J*C,K=L-G*F,fe=D-J*F,Le=V-G*Q,He=z-J*Q,Se=Le*fe-He*K,We=ge*He-Pe*Le,yt=K*Pe-fe*ge;if(i){if(Se<0||We<0||yt<0)return null}else if((Se<0||We<0||yt<0)&&(Se>0||We>0||yt>0))return null;const Xe=Se+We+yt;if(Xe===0)return null;const et=ce*(Se*C+We*F+yt*Q);return(Xe>0?et<0:et>0)?null:this.at(et/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ui extends Cn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qh=new Ve,rs=new ys,Fo=new gi,Xh=new I,ko=new I,Bo=new I,zo=new I,Yh=new I,Kh=new I,$h=new I,Vo=new re,Go=new re,Ho=new re,Vl=new mt,Wo=new mt,Zh=new I,qo=new I;class At extends Gt{constructor(e=new Et,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(o&&l){Wo.setScalar(0);for(let c=0,u=o.length;c<u;c++){const h=l[c];h!==0&&(Vl.fromBufferAttribute(o[c],t),a?Wo.addScaledVector(Vl,h):Wo.addScaledVector(Vl.sub(n),h))}n.add(Wo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Fo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Fo,Xh)===null||rs.origin.distanceToSquared(Xh)>(e.far-e.near)**2))&&(qh.copy(r).invert(),rs.copy(e.ray).applyMatrix4(qh),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,b=M;y<b;y+=3){const T=a.getX(y),_=a.getX(y+1),w=a.getX(y+2);i=Xo(this,g,e,n,c,u,h,T,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const x=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=Xo(this,o,e,n,c,u,h,x,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,b=M;y<b;y+=3){const T=y,_=y+1,w=y+2;i=Xo(this,g,e,n,c,u,h,T,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const x=m,M=m+1,y=m+2;i=Xo(this,o,e,n,c,u,h,x,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function rg(s,e,t,n,i,r,o,a){let l;if(e.side===Yt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===di,a),l===null)return null;qo.copy(a),qo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:s}}function Xo(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,ko),s.getVertexAttribute("position",l,Bo),s.getVertexAttribute("position",c,zo);const u=rg(s,e,t,n,ko,Bo,zo,Zh);if(u){const h=new I;vn.getBarycoord(Zh,ko,Bo,zo,h),i&&(s.getVertexAttribute("uv",a,Vo),s.getVertexAttribute("uv",l,Go),s.getVertexAttribute("uv",c,Ho),u.uv=new re().addScaledVector(Vo,h.x).addScaledVector(Go,h.y).addScaledVector(Ho,h.z)),r&&(s.getVertexAttribute("uv1",a,Vo),s.getVertexAttribute("uv1",l,Go),s.getVertexAttribute("uv1",c,Ho),u.uv1=new re().addScaledVector(Vo,h.x).addScaledVector(Go,h.y).addScaledVector(Ho,h.z)),o&&(s.getVertexAttribute("normal",a,Yh),s.getVertexAttribute("normal",l,Kh),s.getVertexAttribute("normal",c,$h),u.normal=new I().addScaledVector(Yh,h.x).addScaledVector(Kh,h.y).addScaledVector($h,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};vn.getNormal(ko,Bo,zo,f.normal),u.face=f,u.barycoord=h}return u}const Ar=new mt,Jh=new mt,Qh=new mt,jh=new mt,Er=new mt,Yo=new I,Gl=new gi,ef=new Ve,Hl=new ys;class co extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ht),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingBox.expandByPoint(Yo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingSphere.expandByPoint(Yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gl.copy(this.boundingSphere),Gl.applyMatrix4(i),e.ray.intersectsSphere(Gl)!==!1&&(ef.copy(i).invert(),Hl.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&Hl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Er.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Er),n.x=Er.x,n.y=Er.y,n.z=Er.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===o0?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Jh.fromBufferAttribute(i.attributes.skinIndex,e),Qh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ar.copy(t),t.set(0,0,0,0)):(Ar.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ar.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Qh.getComponent(r);if(o!==0){const a=Jh.getComponent(r);jh.copy(Ar).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(jh,o)}}return t.isVector4&&(t.w=Ar.w),t.applyMatrix4(this.bindMatrixInverse)}}class ku extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Bu extends Kt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ut,u=Ut,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const tf=new Ve,og=new Ve;class _o{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:og;tf.multiplyMatrices(a,t[r]),tf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new _o(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Bu(t,e,e,Kn,yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(qe("Skeleton: No bone found with UUID:",r),o=new ku),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class qa extends Ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Us=new Ve,nf=new Ve,Ko=[],sf=new Ht,ag=new Ve,Rr=new At,Cr=new gi;class lg extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ag)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ht),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),sf.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(sf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Cr.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),e.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Us),nf.multiplyMatrices(n,Us),Rr.matrixWorld=nf,Rr.raycast(e,Ko);for(let o=0,a=Ko.length;o<a;o++){const l=Ko[o];l.instanceId=r,l.object=this,t.push(l)}Ko.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bu(new Float32Array(i*this.count),i,this.count,Cu,yn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const os=new gi,cg=new re(.5,.5),$o=new I;class uo{constructor(e=new Yn,t=new Yn,n=new Yn,i=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],M=r[13],y=r[14],b=r[15];if(i[0].setComponents(c-o,d-u,g-p,b-x).normalize(),i[1].setComponents(c+o,d+u,g+p,b+x).normalize(),i[2].setComponents(c+a,d+h,g+v,b+M).normalize(),i[3].setComponents(c-a,d-h,g-v,b-M).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,d-f,g-m,b-y).normalize();else if(i[4].setComponents(c-l,d-f,g-m,b-y).normalize(),t===$n)i[5].setComponents(c+l,d+f,g+m,b+y).normalize();else if(t===oo)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const t=cg.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if($o.x=i.normal.x>0?e.max.x:e.min.x,$o.y=i.normal.y>0?e.max.y:e.min.y,$o.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const rf=new Ve;class zu{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new uo),n[i].setFromProjectionMatrix(rf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new uo),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new zu().copy(this)}}class gp extends Cn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Xa=new I,Ya=new I,of=new Ve,Pr=new ys,Zo=new gi,Wl=new I,af=new I;class Vu extends Gt{constructor(e=new Et,t=new gp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Xa.fromBufferAttribute(t,i-1),Ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xa.distanceTo(Ya);e.setAttribute("lineDistance",new st(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(i),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;of.copy(i).invert(),Pr.copy(e.ray).applyMatrix4(of);const a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){const g=u.getX(v),x=u.getX(v+1),M=Jo(this,e,Pr,l,g,x,v);M&&t.push(M)}if(this.isLineLoop){const v=u.getX(p-1),m=u.getX(d),g=Jo(this,e,Pr,l,v,m,p-1);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){const g=Jo(this,e,Pr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Jo(this,e,Pr,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Jo(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Xa.fromBufferAttribute(a,i),Ya.fromBufferAttribute(a,r),t.distanceSqToSegment(Xa,Ya,Wl,af)>n)return;Wl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Wl);if(!(c<e.near||c>e.far))return{distance:c,point:af.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const lf=new I,cf=new I;class ug extends Vu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)lf.fromBufferAttribute(t,i),cf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+lf.distanceTo(cf);e.setAttribute("lineDistance",new st(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hg extends Vu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Gu extends Cn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const uf=new Ve,su=new ys,Qo=new gi,jo=new I;class vp extends Gt{constructor(e=new Et,t=new Gu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(i),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;uf.copy(i).invert(),su.copy(e.ray).applyMatrix4(uf);const a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const m=c.getX(p);jo.fromBufferAttribute(h,m),hf(jo,m,l,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,v=d;p<v;p++)jo.fromBufferAttribute(h,p),hf(jo,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function hf(s,e,t,n,i,r,o){const a=su.distanceSqToPoint(s);if(a<t){const l=new I;su.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ET extends Kt{constructor(e,t,n,i,r=Jt,o=Jt,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class xp extends Kt{constructor(e=[],t=Ji,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vi extends Kt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lr extends Kt{constructor(e,t,n=pi,i,r,o,a=Ut,l=Ut,c,u=Oi,h=1){if(u!==Oi&&u!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ou(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _p extends lr{constructor(e,t=pi,n=Ji,i,r,o=Ut,a=Ut,l,c=Oi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class yp extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fi extends Et{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function p(v,m,g,x,M,y,b,T,_,w,A){const S=y/_,R=b/w,C=y/2,L=b/2,D=T/2,F=_+1,V=w+1;let z=0,Q=0;const G=new I;for(let J=0;J<V;J++){const ce=J*R-L;for(let ge=0;ge<F;ge++){const Pe=ge*S-C;G[v]=Pe*x,G[m]=ce*M,G[g]=D,c.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[g]=T>0?1:-1,u.push(G.x,G.y,G.z),h.push(ge/_),h.push(1-J/w),z+=1}}for(let J=0;J<w;J++)for(let ce=0;ce<_;ce++){const ge=f+ce+F*J,Pe=f+ce+F*(J+1),K=f+(ce+1)+F*(J+1),fe=f+(ce+1)+F*J;l.push(ge,Pe,fe),l.push(Pe,K,fe),Q+=6}a.addGroup(d,Q,A),d+=Q,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Mp extends Et{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=n*2+r,v=i+1,m=new I,g=new I;for(let x=0;x<=p;x++){let M=0,y=0,b=0,T=0;if(x<=n){const A=x/n,S=A*Math.PI/2;y=-u-e*Math.cos(S),b=e*Math.sin(S),T=-e*Math.cos(S),M=A*h}else if(x<=n+r){const A=(x-n)/r;y=-u+A*t,b=e,T=0,M=h+A*f}else{const A=(x-n-r)/n,S=A*Math.PI/2;y=u+e*Math.sin(S),b=e*Math.cos(S),T=e*Math.sin(S),M=h+f+A*h}const _=Math.max(0,Math.min(1,M/d));let w=0;x===0?w=-.5/i:x===p&&(w=.5/i);for(let A=0;A<=i;A++){const S=A/i,R=S*Math.PI*2,C=Math.sin(R),L=Math.cos(R);g.x=-b*L,g.y=y,g.z=b*C,a.push(g.x,g.y,g.z),m.set(-b*L,T,b*C),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+w,_)}if(x>0){const A=(x-1)*v;for(let S=0;S<i;S++){const R=A+S,C=A+S+1,L=x*v+S,D=x*v+S+1;o.push(R,C,L),o.push(C,D,L)}}}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Sp extends Et{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new I,u=new re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class al extends Et{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],f=[],d=[];let p=0;const v=[],m=n/2;let g=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function x(){const y=new I,b=new I;let T=0;const _=(t-e)/n;for(let w=0;w<=r;w++){const A=[],S=w/r,R=S*(t-e)+e;for(let C=0;C<=i;C++){const L=C/i,D=L*l+a,F=Math.sin(D),V=Math.cos(D);b.x=R*F,b.y=-S*n+m,b.z=R*V,h.push(b.x,b.y,b.z),y.set(F,_,V).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-S),A.push(p++)}v.push(A)}for(let w=0;w<i;w++)for(let A=0;A<r;A++){const S=v[A][w],R=v[A+1][w],C=v[A+1][w+1],L=v[A][w+1];(e>0||A!==0)&&(u.push(S,R,L),T+=3),(t>0||A!==r-1)&&(u.push(R,C,L),T+=3)}c.addGroup(g,T,0),g+=T}function M(y){const b=p,T=new re,_=new I;let w=0;const A=y===!0?e:t,S=y===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),p++;const R=p;for(let C=0;C<=i;C++){const D=C/i*l+a,F=Math.cos(D),V=Math.sin(D);_.x=A*V,_.y=m*S,_.z=A*F,h.push(_.x,_.y,_.z),f.push(0,S,0),T.x=F*.5+.5,T.y=V*.5*S+.5,d.push(T.x,T.y),p++}for(let C=0;C<i;C++){const L=b+C,D=R+C;y===!0?u.push(D,D+1,L):u.push(D+1,D,L),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bp extends al{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new bp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new re:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],r=[],o=[],a=new I,l=new Ve;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(je(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(je(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Hu extends xi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new re){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class fg extends Hu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const ff=new I,df=new I,ql=new Wu,Xl=new Wu,Yl=new Wu;class Tp extends xi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(df.subVectors(i[0],i[1]).add(i[0]),c=df);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ff.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ff),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ql.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,m),Xl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,m),Yl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Xl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Yl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(ql.calc(l),Xl.calc(l),Yl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pf(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function dg(s,e){const t=1-s;return t*t*e}function pg(s,e){return 2*(1-s)*s*e}function mg(s,e){return s*s*e}function Jr(s,e,t,n){return dg(s,e)+pg(s,t)+mg(s,n)}function gg(s,e){const t=1-s;return t*t*t*e}function vg(s,e){const t=1-s;return 3*t*t*s*e}function xg(s,e){return 3*(1-s)*s*s*e}function _g(s,e){return s*s*s*e}function Qr(s,e,t,n,i){return gg(s,e)+vg(s,t)+xg(s,n)+_g(s,i)}class wp extends xi{constructor(e=new re,t=new re,n=new re,i=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,i.x,r.x,o.x,a.x),Qr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yg extends xi{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(e,i.x,r.x,o.x,a.x),Qr(e,i.y,r.y,o.y,a.y),Qr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ap extends xi{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mg extends xi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ep extends xi{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,i.x,r.x,o.x),Jr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rp extends xi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,i.x,r.x,o.x),Jr(e,i.y,r.y,o.y),Jr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cp extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(pf(a,l.x,c.x,u.x,h.x),pf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new re().fromArray(i))}return this}}var Ka=Object.freeze({__proto__:null,ArcCurve:fg,CatmullRomCurve3:Tp,CubicBezierCurve:wp,CubicBezierCurve3:yg,EllipseCurve:Hu,LineCurve:Ap,LineCurve3:Mg,QuadraticBezierCurve:Ep,QuadraticBezierCurve3:Rp,SplineCurve:Cp});class Sg extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ka[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class mf extends Sg{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ap(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Ep(this.currentPoint.clone(),new re(e,t),new re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new wp(this.currentPoint.clone(),new re(e,t),new re(n,i),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Cp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Hu(e,t,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Pp extends mf{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new mf().fromJSON(i))}return this}}function bg(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Lp(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Rg(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,h=l;for(let f=t;f<i;f+=t){const d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ho(r,o,t,a,l,c,0),o}function Lp(s,e,t,n,i){let r;if(i===Bg(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=gf(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=gf(o/n|0,s[o],s[o+1],r);return r&&cr(r,r.next)&&(po(r),r=r.next),r}function vs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(cr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(po(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Ng(s,n,i,r);let a=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?wg(s,n,i,r):Tg(s)){e.push(l.i,s.i,c.i),po(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Ag(vs(s),e),ho(s,e,t,n,i,r,2)):o===2&&Eg(s,e,t,n,i,r):ho(vs(s),e,t,n,i,r,1);break}}}function Tg(s){const e=s.prev,t=s,n=s.next;if(Ft(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Wr(i,a,r,l,o,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wg(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Ft(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),v=Math.max(a,l,c),m=Math.max(u,h,f),g=ru(d,p,e,t,n),x=ru(v,m,e,t,n);let M=s.prevZ,y=s.nextZ;for(;M&&M.z>=g&&y&&y.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Wr(a,u,l,h,c,f,M.x,M.y)&&Ft(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Wr(a,u,l,h,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Wr(a,u,l,h,c,f,M.x,M.y)&&Ft(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Wr(a,u,l,h,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ag(s,e){let t=s;do{const n=t.prev,i=t.next.next;!cr(n,i)&&Np(n,t,t.next,i)&&fo(n,i)&&fo(i,n)&&(e.push(n.i,t.i,i.i),po(t),po(t.next),t=s=i),t=t.next}while(t!==s);return vs(t)}function Eg(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Og(o,a)){let l=Dp(o,a);o=vs(o,o.next),l=vs(l,l.next),ho(o,e,t,n,i,r,0),ho(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Rg(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Lp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ug(c))}i.sort(Cg);for(let r=0;r<i.length;r++)t=Pg(i[r],t);return t}function Cg(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Pg(s,e){const t=Lg(s,e);if(!t)return e;const n=Dp(t,s);return vs(n,n.next),vs(t,t.next)}function Lg(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(cr(s,t))return t;do{if(cr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ip(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);fo(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Ig(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Ig(s,e){return Ft(s.prev,s,e.prev)<0&&Ft(e.next,s,s.next)<0}function Ng(s,e,t,n){let i=s;do i.z===0&&(i.z=ru(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Dg(i)}function Dg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ru(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ug(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ip(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Wr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Ip(s,e,t,n,i,r,o,a)}function Og(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Fg(s,e)&&(fo(s,e)&&fo(e,s)&&kg(s,e)&&(Ft(s.prev,s,e.prev)||Ft(s,e.prev,e))||cr(s,e)&&Ft(s.prev,s,s.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function cr(s,e){return s.x===e.x&&s.y===e.y}function Np(s,e,t,n){const i=ta(Ft(s,e,t)),r=ta(Ft(s,e,n)),o=ta(Ft(t,n,s)),a=ta(Ft(t,n,e));return!!(i!==r&&o!==a||i===0&&ea(s,t,e)||r===0&&ea(s,n,e)||o===0&&ea(t,s,n)||a===0&&ea(t,e,n))}function ea(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ta(s){return s>0?1:s<0?-1:0}function Fg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Np(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function fo(s,e){return Ft(s.prev,s,s.next)<0?Ft(s,e,s.next)>=0&&Ft(s,s.prev,e)>=0:Ft(s,e,s.prev)<0||Ft(s,s.next,e)<0}function kg(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Dp(s,e){const t=ou(s.i,s.x,s.y),n=ou(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gf(s,e,t,n){const i=ou(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function po(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ou(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class zg{static triangulate(e,t,n=2){return bg(e,t,n)}}class Ii{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Ii.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];vf(e),xf(n,e);let o=e.length;t.forEach(vf);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,xf(n,t[l]);const a=zg.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function vf(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function xf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Up extends Et{constructor(e=new Pp([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Vg;let M,y=!1,b,T,_,w;if(g){M=g.getSpacedPoints(u),y=!0,f=!1;const ie=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(u,ie),T=new I,_=new I,w=new I}f||(m=0,d=0,p=0,v=0);const A=a.extractPoints(c);let S=A.shape;const R=A.holes;!Ii.isClockWise(S)&&(S=S.reverse());for(let ie=0,xe=R.length;ie<xe;ie++){const q=R[ie];Ii.isClockWise(q)&&(R[ie]=q.reverse())}function L(ie){const q=10000000000000001e-36;let ue=ie[0];for(let j=1;j<=ie.length;j++){const Ie=j%ie.length,ye=ie[Ie],_e=ye.x-ue.x,pe=ye.y-ue.y,Ae=_e*_e+pe*pe,U=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(ue.x),Math.abs(ue.y)),tt=q*U*U;if(Ae<=tt){ie.splice(Ie,1),j--;continue}ue=ye}}L(S),R.forEach(L);const D=R.length,F=S;for(let ie=0;ie<D;ie++){const xe=R[ie];S=S.concat(xe)}function V(ie,xe,q){return xe||Ze("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(xe,q)}const z=S.length;function Q(ie,xe,q){let ue,j,Ie;const ye=ie.x-xe.x,_e=ie.y-xe.y,pe=q.x-ie.x,Ae=q.y-ie.y,U=ye*ye+_e*_e,tt=ye*Ae-_e*pe;if(Math.abs(tt)>Number.EPSILON){const De=Math.sqrt(U),Ye=Math.sqrt(pe*pe+Ae*Ae),le=xe.x-_e/De,Dt=xe.y+ye/De,Ge=q.x-Ae/Ye,$e=q.y+pe/Ye,N=((Ge-le)*Ae-($e-Dt)*pe)/(ye*Ae-_e*pe);ue=le+ye*N-ie.x,j=Dt+_e*N-ie.y;const E=ue*ue+j*j;if(E<=2)return new re(ue,j);Ie=Math.sqrt(E/2)}else{let De=!1;ye>Number.EPSILON?pe>Number.EPSILON&&(De=!0):ye<-Number.EPSILON?pe<-Number.EPSILON&&(De=!0):Math.sign(_e)===Math.sign(Ae)&&(De=!0),De?(ue=-_e,j=ye,Ie=Math.sqrt(U)):(ue=ye,j=_e,Ie=Math.sqrt(U/2))}return new re(ue/Ie,j/Ie)}const G=[];for(let ie=0,xe=F.length,q=xe-1,ue=ie+1;ie<xe;ie++,q++,ue++)q===xe&&(q=0),ue===xe&&(ue=0),G[ie]=Q(F[ie],F[q],F[ue]);const J=[];let ce,ge=G.concat();for(let ie=0,xe=D;ie<xe;ie++){const q=R[ie];ce=[];for(let ue=0,j=q.length,Ie=j-1,ye=ue+1;ue<j;ue++,Ie++,ye++)Ie===j&&(Ie=0),ye===j&&(ye=0),ce[ue]=Q(q[ue],q[Ie],q[ye]);J.push(ce),ge=ge.concat(ce)}let Pe;if(m===0)Pe=Ii.triangulateShape(F,R);else{const ie=[],xe=[];for(let q=0;q<m;q++){const ue=q/m,j=d*Math.cos(ue*Math.PI/2),Ie=p*Math.sin(ue*Math.PI/2)+v;for(let ye=0,_e=F.length;ye<_e;ye++){const pe=V(F[ye],G[ye],Ie);We(pe.x,pe.y,-j),ue===0&&ie.push(pe)}for(let ye=0,_e=D;ye<_e;ye++){const pe=R[ye];ce=J[ye];const Ae=[];for(let U=0,tt=pe.length;U<tt;U++){const De=V(pe[U],ce[U],Ie);We(De.x,De.y,-j),ue===0&&Ae.push(De)}ue===0&&xe.push(Ae)}}Pe=Ii.triangulateShape(ie,xe)}const K=Pe.length,fe=p+v;for(let ie=0;ie<z;ie++){const xe=f?V(S[ie],ge[ie],fe):S[ie];y?(_.copy(b.normals[0]).multiplyScalar(xe.x),T.copy(b.binormals[0]).multiplyScalar(xe.y),w.copy(M[0]).add(_).add(T),We(w.x,w.y,w.z)):We(xe.x,xe.y,0)}for(let ie=1;ie<=u;ie++)for(let xe=0;xe<z;xe++){const q=f?V(S[xe],ge[xe],fe):S[xe];y?(_.copy(b.normals[ie]).multiplyScalar(q.x),T.copy(b.binormals[ie]).multiplyScalar(q.y),w.copy(M[ie]).add(_).add(T),We(w.x,w.y,w.z)):We(q.x,q.y,h/u*ie)}for(let ie=m-1;ie>=0;ie--){const xe=ie/m,q=d*Math.cos(xe*Math.PI/2),ue=p*Math.sin(xe*Math.PI/2)+v;for(let j=0,Ie=F.length;j<Ie;j++){const ye=V(F[j],G[j],ue);We(ye.x,ye.y,h+q)}for(let j=0,Ie=R.length;j<Ie;j++){const ye=R[j];ce=J[j];for(let _e=0,pe=ye.length;_e<pe;_e++){const Ae=V(ye[_e],ce[_e],ue);y?We(Ae.x,Ae.y+M[u-1].y,M[u-1].x+q):We(Ae.x,Ae.y,h+q)}}}Le(),He();function Le(){const ie=i.length/3;if(f){let xe=0,q=z*xe;for(let ue=0;ue<K;ue++){const j=Pe[ue];yt(j[2]+q,j[1]+q,j[0]+q)}xe=u+m*2,q=z*xe;for(let ue=0;ue<K;ue++){const j=Pe[ue];yt(j[0]+q,j[1]+q,j[2]+q)}}else{for(let xe=0;xe<K;xe++){const q=Pe[xe];yt(q[2],q[1],q[0])}for(let xe=0;xe<K;xe++){const q=Pe[xe];yt(q[0]+z*u,q[1]+z*u,q[2]+z*u)}}n.addGroup(ie,i.length/3-ie,0)}function He(){const ie=i.length/3;let xe=0;Se(F,xe),xe+=F.length;for(let q=0,ue=R.length;q<ue;q++){const j=R[q];Se(j,xe),xe+=j.length}n.addGroup(ie,i.length/3-ie,1)}function Se(ie,xe){let q=ie.length;for(;--q>=0;){const ue=q;let j=q-1;j<0&&(j=ie.length-1);for(let Ie=0,ye=u+m*2;Ie<ye;Ie++){const _e=z*Ie,pe=z*(Ie+1),Ae=xe+ue+_e,U=xe+j+_e,tt=xe+j+pe,De=xe+ue+pe;Xe(Ae,U,tt,De)}}}function We(ie,xe,q){l.push(ie),l.push(xe),l.push(q)}function yt(ie,xe,q){et(ie),et(xe),et(q);const ue=i.length/3,j=x.generateTopUV(n,i,ue-3,ue-2,ue-1);ft(j[0]),ft(j[1]),ft(j[2])}function Xe(ie,xe,q,ue){et(ie),et(xe),et(ue),et(xe),et(q),et(ue);const j=i.length/3,Ie=x.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);ft(Ie[0]),ft(Ie[1]),ft(Ie[3]),ft(Ie[1]),ft(Ie[2]),ft(Ie[3])}function et(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function ft(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ka[i.type]().fromJSON(i)),new Up(n,e.options)}}const Vg={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new re(r,o),new re(a,l),new re(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new re(o,1-l),new re(c,1-h),new re(f,1-p),new re(v,1-g)]:[new re(a,1-l),new re(u,1-h),new re(d,1-p),new re(m,1-g)]}};function Gg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Op extends Et{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=je(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new I,f=new re,d=new I,p=new I,v=new I;let m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=t;x++){const M=n+x*u*i,y=Math.sin(M),b=Math.cos(M);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*y,h.y=e[T].y,h.z=e[T].x*b,o.push(h.x,h.y,h.z),f.x=x/t,f.y=T/(e.length-1),a.push(f.x,f.y);const _=l[3*T+0]*y,w=l[3*T+1],A=l[3*T+0]*b;c.push(_,w,A)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const y=M+x*e.length,b=y,T=y+e.length,_=y+e.length+1,w=y+1;r.push(b,T,w),r.push(_,w,T)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Op(e.points,e.segments,e.phiStart,e.phiLength)}}class Zi extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){const x=g*f-o;for(let M=0;M<c;M++){const y=M*h-r;p.push(y,-x,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){const M=x+c*g,y=x+c*(g+1),b=x+1+c*(g+1),T=x+1+c*g;d.push(M,y,T),d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fp extends Et{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let h=e;const f=(t-e)/i,d=new I,p=new re;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<i;v++){const m=v*(n+1);for(let g=0;g<n;g++){const x=g+m,M=x,y=x+n+1,b=x+n+2,T=x+1;a.push(M,y,T),a.push(y,b,T)}}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kp extends Et{constructor(e=new Pp([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new st(i,3)),this.setAttribute("normal",new st(r,3)),this.setAttribute("uv",new st(o,2));function c(u){const h=i.length/3,f=u.extractPoints(t);let d=f.shape;const p=f.holes;Ii.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){const x=p[m];Ii.isClockWise(x)===!0&&(p[m]=x.reverse())}const v=Ii.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){const x=p[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){const x=d[m];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){const x=v[m],M=x[0]+h,y=x[1]+h,b=x[2]+h;n.push(M,y,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Hg(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new kp(n,e.curveSegments)}}function Hg(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Bp extends Et{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new I,f=new I,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const x=[],M=g/n,y=o+M*a,b=e*Math.cos(y),T=Math.sqrt(e*e-b*b);let _=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){const A=w/t,S=i+A*r;h.x=-T*Math.cos(S),h.y=b,h.z=T*Math.sin(S),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(A+_,1-M),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const M=u[g][x+1],y=u[g][x],b=u[g+1][x],T=u[g+1][x+1];(g!==0||o>0)&&d.push(M,y,T),(g!==n-1||l<Math.PI)&&d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class qu extends Et{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],u=[],h=[],f=new I,d=new I,p=new I;for(let v=0;v<=n;v++){const m=o+v/n*a;for(let g=0;g<=i;g++){const x=g/i*r;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/i),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const g=(i+1)*v+m-1,x=(i+1)*(v-1)+m-1,M=(i+1)*(v-1)+m,y=(i+1)*v+m;l.push(g,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qu(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Xu extends Et{constructor(e=new Rp(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,c=new re;let u=new I;const h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),x(),g()}function m(M){u=e.getPointAt(M/t,u);const y=o.normals[M],b=o.binormals[M];for(let T=0;T<=i;T++){const _=T/i*Math.PI*2,w=Math.sin(_),A=-Math.cos(_);l.x=A*y.x+w*b.x,l.y=A*y.y+w*b.y,l.z=A*y.z+w*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=i;y++){const b=(i+1)*(M-1)+(y-1),T=(i+1)*M+(y-1),_=(i+1)*M+y,w=(i+1)*(M-1)+y;p.push(b,T,w),p.push(T,_,w)}}function x(){for(let M=0;M<=t;M++)for(let y=0;y<=i;y++)c.x=M/t,c.y=y/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Xu(new Ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function ur(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(_f(i))i.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(_f(i[0])){const r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function gn(s){const e={};for(let t=0;t<s.length;t++){const n=ur(s[t]);for(const i in n)e[i]=n[i]}return e}function _f(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function zp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const qg={clone:ur,merge:gn};var Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends Cn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new re().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Kg extends Sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ll extends Cn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jn extends ll{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class RT extends Cn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ue(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class CT extends Cn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=wu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $g extends Cn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zg extends Cn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Yi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Jg(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function yf(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Qg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class fr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class jg extends fr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:r=e,a=2*t-n;break;case Eh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:o=e,l=2*n-t;break;case Eh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let b=0;b!==a;++b)r[b]=g*o[u+b]+x*o[c+b]+M*o[l+b]+y*o[h+b];return r}}class ev extends fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}}class tv extends fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class nv extends fr{interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){const p=(n-t)/(i-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}const f=a*2,d=e-1;for(let p=0;p!==a;++p){const v=o[c+p],m=o[l+p],g=d*f+p*2,x=h[g],M=h[g+1],y=e*f+p*2,b=u[y],T=u[y+1],_=sv(n,t,x,b,i);r[p]=Vp(_,v,M,T,m)}return r}}function Vp(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function iv(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function sv(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){const a=Vp(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;const l=iv(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class ei{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yi(t,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yi(e.times,Array),values:Yi(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),qr(e.settings)&&(n.settings={inTangents:Yi(e.settings.inTangents,Array),outTangents:Yi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ev(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new nv(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case Th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return Th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;qr(this.settings)&&(Mf(this.settings.inTangents,e),Mf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;qr(this.settings)&&(Sf(this.settings.inTangents,e),Sf(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&_0(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===vl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{const h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){const v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,qr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function Mf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Sf(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=so;class dr extends ei{constructor(e,t,n){super(e,t,n)}}dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=io;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;class Gp extends ei{constructor(e,t,n,i){super(e,t,n,i)}}Gp.prototype.ValueTypeName="color";class mo extends ei{constructor(e,t,n,i){super(e,t,n,i)}}mo.prototype.ValueTypeName="number";class rv extends fr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}}class go extends ei{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new rv(this.times,this.values,this.getValueSize(),e)}}go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;class pr extends ei{constructor(e,t,n){super(e,t,n)}}pr.prototype.ValueTypeName="string";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=io;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;class $a extends ei{constructor(e,t,n,i){super(e,t,n,i)}}$a.prototype.ValueTypeName="vector";class ov{constructor(e="",t=-1,n=[],i=a0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(lv(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ei.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=Jg(l);l=yf(l,1,u),c=yf(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new mo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function av(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mo;case"vector":case"vector2":case"vector3":case"vector4":return $a;case"color":return Gp;case"quaternion":return go;case"bool":case"boolean":return dr;case"string":return pr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function lv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=av(s.type);if(s.times===void 0){const n=[],i=[];Qg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),qr(s.settings)&&(t.settings={inTangents:Yi(s.settings.inTangents,Float32Array),outTangents:Yi(s.settings.outTangents,Float32Array)}),t}const Ni={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(bf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!bf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function bf(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class cv{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const uv=new cv;class mr{constructor(e){this.manager=e!==void 0?e:uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}mr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ti={};class hv extends Error{constructor(e,t){super(e),this.response=t}}class Hp extends mr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:i});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Ti[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let v=0;const m=new ReadableStream({start(g){x();function x(){h.read().then(({done:M,value:y})=>{if(M)g.close();else{v+=y.byteLength;const b=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let T=0,_=u.length;T<_;T++){const w=u[T];w.onProgress&&w.onProgress(b)}g.enqueue(y),x()}},M=>{g.error(M)})}}});return new Response(m)}else throw new hv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ni.add(`file:${e}`,c);const u=Ti[e];delete Ti[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=Ti[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ti[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Os=new WeakMap;class fv extends mr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ni.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Os.get(o);h===void 0&&(h=[],Os.set(o,h)),h.push({onLoad:t,onError:i})}return o}const a=ao("img");function l(){u(),t&&t(this);const h=Os.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}Os.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Ni.remove(`image:${e}`);const f=Os.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(h)}Os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Za extends mr{constructor(e){super(e)}load(e,t,n,i){const r=new Kt,o=new fv(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class cl extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class PT extends cl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Kl=new Ve,Tf=new I,wf=new I;class Yu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Tf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Kl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Kl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===oo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const na=new I,ia=new Mn,ii=new I;class Wp extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(na,ia,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(na,ia,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,ii.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const Wi=new I,Af=new re,Ef=new re;class An extends Wp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Ef),t.subVectors(Ef,Af)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($r*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class dv extends Yu{constructor(){super(new An(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ar*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class pv extends cl{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class mv extends Yu{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}}class gv extends cl{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new mv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ku extends Wp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vv extends Yu{constructor(){super(new Ku(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xv extends cl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new vv}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class jr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class LT extends Et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const $l=new WeakMap;class _v extends mr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ni.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{$l.has(o)===!0?(i&&i($l.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),$l.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Fs=-90,ks=1;class $u extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new An(Fs,ks,e,t);i.layers=this.layers,this.add(i);const r=new An(Fs,ks,e,t);r.layers=this.layers,this.add(r);const o=new An(Fs,ks,e,t);o.layers=this.layers,this.add(o);const a=new An(Fs,ks,e,t);a.layers=this.layers,this.add(a);const l=new An(Fs,ks,e,t);l.layers=this.layers,this.add(l);const c=new An(Fs,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class yv extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Zu="\\[\\]\\.:\\/",Mv=new RegExp("["+Zu+"]","g"),Ju="[^"+Zu+"]",Sv="[^"+Zu.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",Ju),Tv=/(WCOD+)?/.source.replace("WCOD",Sv),wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),Av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),Ev=new RegExp("^"+bv+Tv+wv+Av+"$"),Rv=["material","materials","bones","map"],sa=["__proto__","constructor","prototype"];class Cv{constructor(e,t,n){const i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class bt{constructor(e,t,n){this.path=t,this.parsedPath=n||bt.parseTrackName(t),this.node=bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new bt.Composite(e,t,n):new bt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mv,"")}static parseTrackName(e){const t=Ev.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Rv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(sa.includes(n)||sa.includes(t.objectIndex)||sa.includes(i)||sa.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}bt.Composite=Cv;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Rf=new Ve;class Pv{constructor(e,t,n=0,i=1/0){this.ray=new ys(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Fu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rf),this}intersectObject(e,t=!0,n=[]){return au(e,this,n,t),n.sort(Cf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)au(e[i],this,n,t);return n.sort(Cf),n}}function Cf(s,e){return s.distance-e.distance}function au(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)au(r[o],e,t,!0)}}const Pf=new I,ra=new I,Bs=new I,zs=new I,Zl=new I,Lv=new I,Iv=new I;class ki{constructor(e=new I,t=new I){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Pf.subVectors(e,this.start),ra.subVectors(this.end,this.start);const n=ra.dot(ra);if(n===0)return 0;let r=ra.dot(Pf)/n;return t&&(r=je(r,0,1)),r}closestPointToPoint(e,t,n){const i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Lv,n=Iv){const i=10000000000000001e-32;let r,o;const a=this.start,l=e.start,c=this.end,u=e.end;Bs.subVectors(c,a),zs.subVectors(u,l),Zl.subVectors(a,l);const h=Bs.dot(Bs),f=zs.dot(zs),d=zs.dot(Zl);if(h<=i&&f<=i)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(h<=i)r=0,o=d/f,o=je(o,0,1);else{const p=Bs.dot(Zl);if(f<=i)o=0,r=je(-p/h,0,1);else{const v=Bs.dot(zs),m=h*f-v*v;m!==0?r=je((v*d-p*f)/m,0,1):r=0,o=(v*r+d)/f,o<0?(o=0,r=je(-p/h,0,1)):o>1&&(o=1,r=je((v-p)/h,0,1))}}return t.copy(a).addScaledVector(Bs,r),n.copy(l).addScaledVector(zs,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Lf(s,e,t,n){const i=Nv(n);switch(t){case tp:return s*e;case Cu:return s*e/i.components*i.byteLength;case Pu:return s*e/i.components*i.byteLength;case gs:return s*e*2/i.components*i.byteLength;case Lu:return s*e*2/i.components*i.byteLength;case np:return s*e*3/i.components*i.byteLength;case Kn:return s*e*4/i.components*i.byteLength;case Iu:return s*e*4/i.components*i.byteLength;case Pa:case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ia:case Na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Pc:return Math.max(s,16)*Math.max(e,8)/4;case Ec:case Cc:return Math.max(s,8)*Math.max(e,8)/2;case Lc:case Ic:case Dc:case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Nc:case za:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Jc:case Qc:case jc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case eu:case tu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Va:case nu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nv(s){switch(s){case Rn:case Jd:return{byteLength:1,components:1};case no:case Qd:case mi:return{byteLength:2,components:1};case Eu:case Ru:return{byteLength:2,components:4};case pi:case Au:case yn:return{byteLength:4,components:1};case jd:case ep:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xo}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qp(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Dv(s){const e=new WeakMap;function t(l,c){const u=l.array,h=l.usage,f=u.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){const h=c.array,f=c.updateRanges;if(s.bindBuffer(u,l),f.length===0)s.bufferSubData(u,0,h);else{f.sort(i);let d=0;for(let p=1;p<f.length;p++){const v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){const m=f[p];s.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Uv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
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
#endif`,Fv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hv=`#ifdef USE_BATCHING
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
#endif`,Wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kv=`#ifdef USE_IRIDESCENCE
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
#endif`,$v=`#ifdef USE_BUMPMAP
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sx=`#define PI 3.141592653589793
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
} // validated`,rx=`vec3 transformedNormal = objectNormal;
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
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ux="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ax=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lx=`PhysicalMaterial material;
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
#endif`,Ix=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Nx=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wx=`#if defined( USE_POINTS_UV )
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
#endif`,qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,$x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i_=`#ifdef USE_NORMALMAP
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
#endif`,s_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,__=`float getShadowMask() {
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
}`,y_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,S_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,T_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R_=`#ifdef USE_TRANSMISSION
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
#endif`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const D_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U_=`uniform sampler2D t2D;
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`#include <common>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
}`,G_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`uniform float scale;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,K_=`#include <common>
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
}`,$_=`uniform vec3 diffuse;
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
}`,Z_=`#define LAMBERT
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
}`,J_=`#define LAMBERT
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
}`,Q_=`#define MATCAP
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
}`,j_=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,ty=`#define NORMAL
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
}`,ny=`#define PHONG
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
}`,iy=`#define PHONG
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
}`,sy=`#define STANDARD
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
}`,ry=`#define STANDARD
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
}`,oy=`#define TOON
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
}`,ay=`#define TOON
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
}`,ly=`uniform float size;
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,hy=`uniform vec3 color;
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
}`,fy=`uniform float rotation;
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
}`,dy=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Uv,alphahash_pars_fragment:Ov,alphamap_fragment:Fv,alphamap_pars_fragment:kv,alphatest_fragment:Bv,alphatest_pars_fragment:zv,aomap_fragment:Vv,aomap_pars_fragment:Gv,batching_pars_vertex:Hv,batching_vertex:Wv,begin_vertex:qv,beginnormal_vertex:Xv,bsdfs:Yv,iridescence_fragment:Kv,bumpmap_pars_fragment:$v,clipping_planes_fragment:Zv,clipping_planes_pars_fragment:Jv,clipping_planes_pars_vertex:Qv,clipping_planes_vertex:jv,color_fragment:ex,color_pars_fragment:tx,color_pars_vertex:nx,color_vertex:ix,common:sx,defaultnormal_vertex:rx,displacementmap_pars_vertex:ox,displacementmap_vertex:ax,emissivemap_fragment:lx,emissivemap_pars_fragment:cx,colorspace_fragment:ux,colorspace_pars_fragment:hx,envmap_fragment:fx,envmap_common_pars_fragment:dx,envmap_pars_fragment:px,envmap_pars_vertex:mx,envmap_physical_pars_fragment:Ax,envmap_vertex:gx,fog_vertex:vx,fog_pars_vertex:xx,fog_fragment:_x,fog_pars_fragment:yx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:Sx,lights_lambert_fragment:bx,lights_lambert_pars_fragment:Tx,lights_pars_begin:wx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Rx,lights_phong_fragment:Cx,lights_phong_pars_fragment:Px,lights_physical_fragment:Lx,lights_physical_pars_fragment:Ix,lights_fragment_begin:Nx,lights_fragment_maps:Dx,lights_fragment_end:Ux,lightprobes_pars_fragment:Ox,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:kx,logdepthbuf_pars_vertex:Bx,logdepthbuf_vertex:zx,map_fragment:Vx,map_pars_fragment:Gx,map_particle_fragment:Hx,map_particle_pars_fragment:Wx,metalnessmap_fragment:qx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:Yx,morphcolor_vertex:Kx,morphnormal_vertex:$x,morphtarget_pars_vertex:Zx,morphtarget_vertex:Jx,normal_fragment_begin:Qx,normal_fragment_maps:jx,normal_pars_fragment:e_,normal_pars_vertex:t_,normal_vertex:n_,normalmap_pars_fragment:i_,clearcoat_normal_fragment_begin:s_,clearcoat_normal_fragment_maps:r_,clearcoat_pars_fragment:o_,iridescence_pars_fragment:a_,opaque_fragment:l_,packing:c_,premultiplied_alpha_fragment:u_,project_vertex:h_,dithering_fragment:f_,dithering_pars_fragment:d_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:m_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:v_,shadowmap_vertex:x_,shadowmask_pars_fragment:__,skinbase_vertex:y_,skinning_pars_vertex:M_,skinning_vertex:S_,skinnormal_vertex:b_,specularmap_fragment:T_,specularmap_pars_fragment:w_,tonemapping_fragment:A_,tonemapping_pars_fragment:E_,transmission_fragment:R_,transmission_pars_fragment:C_,uv_pars_fragment:P_,uv_pars_vertex:L_,uv_vertex:I_,worldpos_vertex:N_,background_vert:D_,background_frag:U_,backgroundCube_vert:O_,backgroundCube_frag:F_,cube_vert:k_,cube_frag:B_,depth_vert:z_,depth_frag:V_,distance_vert:G_,distance_frag:H_,equirect_vert:W_,equirect_frag:q_,linedashed_vert:X_,linedashed_frag:Y_,meshbasic_vert:K_,meshbasic_frag:$_,meshlambert_vert:Z_,meshlambert_frag:J_,meshmatcap_vert:Q_,meshmatcap_frag:j_,meshnormal_vert:ey,meshnormal_frag:ty,meshphong_vert:ny,meshphong_frag:iy,meshphysical_vert:sy,meshphysical_frag:ry,meshtoon_vert:oy,meshtoon_frag:ay,points_vert:ly,points_frag:cy,shadow_vert:uy,shadow_frag:hy,sprite_vert:fy,sprite_frag:dy};class Qu extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xp(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fi(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:ir});r.uniforms.tEquirect.value=t;const o=new At(i,r),a=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Jt),new $u(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Xp{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $u(1,10,null),this._boxMesh=new At(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ji||e.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ja(s,e,t){return new Qu(s,{minFilter:Qi,generateMipmaps:e,type:mi,colorSpace:Ln,depthBuffer:t})}function gr(s,e,t){return new Sn({name:s,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Yt,blending:ir,depthTest:!1,depthWrite:!1})}function If(s){return gr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nf(s){return gr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const py=256,Df=256,my=512;class gy{constructor(e){this._cubeMapGenerator=new Xp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Wa(6/r),16),py),a=Math.min(2*o,Df),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ja(o,!1,!1),n.texture.minFilter=Jt);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vy());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,i=e.mapping===Ji||e.mapping===ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wa(i),Df),my);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ja(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function vy(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Re={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},li={basic:{uniforms:gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:gn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:gn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:gn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:gn([Re.points,Re.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:gn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:gn([Re.common,Re.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:gn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:gn([Re.sprite,Re.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:gn([Re.common,Re.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:gn([Re.lights,Re.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};li.physical={uniforms:gn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const oa={r:0,b:0,g:0},xy=new Ve,Yp=new nt;Yp.set(-1,0,0,0,1,0,0,0,1);function _y(s,e,t,n,i,r){const o=new Ue(0);let a=i===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){const _=T.mapping;(_===Ji||_===ps||_===Ea||_===Ra)&&b.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(b):T=e.get(T)}return T}function m(b){const T=b.background;let _=d.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(b,_));const w=b.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==w){const A=T.image;if(!(A&&(T.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new gy(s)),_.renderTarget=p.fromTexture(T,w,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(b){let T=!1;const _=v(b);_===null?M(o,a):_&&_.isColor&&(M(_,1),T=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,T){const _=v(T);_&&_.isCubeTexture?(c===void 0&&(c=new At(new fi(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:ur(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=dt.getTransfer(_.colorSpace)!==Mt,(u!==_||h!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new At(new Zi(2,2),new Sn({name:"BackgroundMaterial",uniforms:ur(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=dt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function M(b,T){b.getRGB(oa,zp(s)),t.buffers.color.setClear(oa.r,oa.g,oa.b,T,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),a=T,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,M(o,a)},render:g,addToRenderList:x,dispose:y}}function yy(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(R,C,L,D,F){let V=!1;const z=h(R,D,L,C);r!==z&&(r=z,c(r.object)),V=d(R,D,L,F),V&&p(R,D,L,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(R,C,L,D),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function u(R){return s.deleteVertexArray(R)}function h(R,C,L,D){const F=D.wireframe===!0;let V=n[C.id];V===void 0&&(V={},n[C.id]=V);const z=R.isInstancedMesh===!0?R.id:0;let Q=V[z];Q===void 0&&(Q={},V[z]=Q);let G=Q[L.id];G===void 0&&(G={},Q[L.id]=G);let J=G[F];return J===void 0&&(J=f(l()),G[F]=J),J}function f(R){const C=[],L=[],D=[];for(let F=0;F<t;F++)C[F]=0,L[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:D,object:R,attributes:{},index:null}}function d(R,C,L,D){const F=r.attributes,V=C.attributes;let z=0;const Q=L.getAttributes();for(const G in Q)if(Q[G].location>=0){const ce=F[G];let ge=V[G];if(ge===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ge=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ge=R.instanceColor)),ce===void 0||ce.attribute!==ge||ge&&ce.data!==ge.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(R,C,L,D){const F={},V=C.attributes;let z=0;const Q=L.getAttributes();for(const G in Q)if(Q[G].location>=0){let ce=V[G];ce===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ce=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ce=R.instanceColor));const ge={};ge.attribute=ce,ce&&ce.data&&(ge.data=ce.data),F[G]=ge,z++}r.attributes=F,r.attributesNum=z,r.index=D}function v(){const R=r.newAttributes;for(let C=0,L=R.length;C<L;C++)R[C]=0}function m(R){g(R,0)}function g(R,C){const L=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;L[R]=1,D[R]===0&&(s.enableVertexAttribArray(R),D[R]=1),F[R]!==C&&(s.vertexAttribDivisor(R,C),F[R]=C)}function x(){const R=r.newAttributes,C=r.enabledAttributes;for(let L=0,D=C.length;L<D;L++)C[L]!==R[L]&&(s.disableVertexAttribArray(L),C[L]=0)}function M(R,C,L,D,F,V,z){z===!0?s.vertexAttribIPointer(R,C,L,F,V):s.vertexAttribPointer(R,C,L,D,F,V)}function y(R,C,L,D){v();const F=D.attributes,V=L.getAttributes(),z=C.defaultAttributeValues;for(const Q in V){const G=V[Q];if(G.location>=0){let J=F[Q];if(J===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){const ce=J.normalized,ge=J.itemSize,Pe=e.get(J);if(Pe===void 0)continue;const K=Pe.buffer,fe=Pe.type,Le=Pe.bytesPerElement,He=fe===s.INT||fe===s.UNSIGNED_INT||J.gpuType===Au;if(J.isInterleavedBufferAttribute){const Se=J.data,We=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,yt=J.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Xe=0;Xe<G.locationSize;Xe++)g(G.location+Xe,Se.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Xe=0;Xe<G.locationSize;Xe++)m(G.location+Xe);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Xe=0;Xe<G.locationSize;Xe++)M(G.location+Xe,ge/G.locationSize,fe,ce,We*Le,(yt+ge/G.locationSize*Xe)*Le,He)}else{if(J.isInstancedBufferAttribute){for(let Se=0;Se<G.locationSize;Se++)g(G.location+Se,J.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Se=0;Se<G.locationSize;Se++)m(G.location+Se);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Se=0;Se<G.locationSize;Se++)M(G.location+Se,ge/G.locationSize,fe,ce,ge*Le,ge/G.locationSize*Se*Le,He)}}else if(z!==void 0){const ce=z[Q];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(G.location,ce);break;case 3:s.vertexAttrib3fv(G.location,ce);break;case 4:s.vertexAttrib4fv(G.location,ce);break;default:s.vertexAttrib1fv(G.location,ce)}}}}x()}function b(){A();for(const R in n){const C=n[R];for(const L in C){const D=C[L];for(const F in D){const V=D[F];for(const z in V)u(V[z].object),delete V[z];delete D[F]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;const C=n[R.id];for(const L in C){const D=C[L];for(const F in D){const V=D[F];for(const z in V)u(V[z].object),delete V[z];delete D[F]}}delete n[R.id]}function _(R){for(const C in n){const L=n[C];for(const D in L){const F=L[D];if(F[R.id]===void 0)continue;const V=F[R.id];for(const z in V)u(V[z].object),delete V[z];delete F[R.id]}}}function w(R){for(const C in n){const L=n[C],D=R.isInstancedMesh===!0?R.id:0,F=L[D];if(F!==void 0){for(const V in F){const z=F[V];for(const Q in z)u(z[Q].object),delete z[Q];delete F[V]}delete L[D],Object.keys(L).length===0&&delete n[C]}}}function A(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function My(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Sy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Kn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const w=_===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Rn&&_!==yn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:T}}function by(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Yn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=s.get(h);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{const x=r?0:n,M=x*4;let y=g.clippingState||null;l.value=y,y=u(p,f,M,d);for(let b=0;b!==M;++b)y[b]=t[b];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const Uf=256,Ty=3,wy=20,Kp=256,$p=16,Ay=3,Ey=new I,Ry=new Ue;class Qa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Ey}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ry));const m=new $u(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Uf,Wa(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===ps?this._setSize(e.image.length===0?Uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ja(e,!1,!1),n=Math.log2(e)-Ty;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ja(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cy(),this._integrationMaterial=Py());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$p);for(let o=0;o<=n;o++){const a=Qa.lodToRoughness(o,n);if(o>n-Ay)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(Kp*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ly());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function Cy(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kp}u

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
	`)}function Py(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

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
	`)}function Ly(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wy}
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
	`)}function Iy(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Ea||d===Ra)if(e.has(f)){const p=e.get(f).texture;return a(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Qu(p.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Ea||d===Ra,v=d===Ji||d===ps;if(p||v){let m=t.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Qa(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const x=f.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Qa(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Ea?f.mapping=Ji:d===Ra&&(f.mapping=ps),f}function l(f){let d=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function Ny(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Zn("WebGLRenderer: "+n+" extension not supported."),i}}}function Dy(s,e,t,n){const i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){const v=p.attributes;for(const m in v)e.update(v[m],s.ARRAY_BUFFER)}function h(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const x=v!==null?v.count:m.count-1,M=m.count>=65535?dp:fp,y=new M(Math.ceil(x/3)*6,1),b=y.array;if(v!==null){const _=v.array;g=v.version;for(let w=0,A=0;w<x;w+=3){const S=_[w+0],R=_[w+1],C=_[w+2];b[A++]=S,b[A++]=R,b[A++]=R,b[A++]=C,b[A++]=C,b[A++]=S}}else{g=m.version;for(let _=0,w=0;_<x;_+=3){const A=_+0,S=_+1,R=_+2;b[w++]=A,b[w++]=S,b[w++]=S,b[w++]=R,b[w++]=R,b[w++]=A}}y.version=g;const T=r.get(p);T&&e.remove(T),r.set(p,y)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Uy(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Oy(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Ze("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Fy(s,e,t){const n=new WeakMap,i=new mt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let A=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*b*4*h),_=new cp(T,y,b,h);_.type=yn,_.needsUpdate=!0;const w=M*4;for(let S=0;S<h;S++){const R=m[S],C=g[S],L=x[S],D=y*b*4*S;for(let F=0;F<R.count;F++){const V=F*w;d===!0&&(i.fromBufferAttribute(R,F),T[D+V+0]=i.x,T[D+V+1]=i.y,T[D+V+2]=i.z,T[D+V+3]=0),p===!0&&(i.fromBufferAttribute(C,F),T[D+V+4]=i.x,T[D+V+5]=i.y,T[D+V+6]=i.z,T[D+V+7]=0),v===!0&&(i.fromBufferAttribute(L,F),T[D+V+8]=i.x,T[D+V+9]=i.y,T[D+V+10]=i.z,T[D+V+11]=L.itemSize===4?i.w:1)}}f={count:h,texture:_,size:new re(y,b)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function ky(s,e,t,n,i){let r=new WeakMap;function o(c){const u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const By={[Gd]:"LINEAR_TONE_MAPPING",[Hd]:"REINHARD_TONE_MAPPING",[Wd]:"CINEON_TONE_MAPPING",[qd]:"ACES_FILMIC_TONE_MAPPING",[Yd]:"AGX_TONE_MAPPING",[Kd]:"NEUTRAL_TONE_MAPPING",[Xd]:"CUSTOM_TONE_MAPPING"};function zy(s,e,t,n,i,r){const o=new hi(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Et;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));const h=new Kg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new At(u,h),d=new Ku(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,x=null,M=[],y=!1,b=performance.now();this.setSize=function(T,_){o.setSize(T,_),a!==null&&a.setSize(T,_),l!==null&&l.setSize(T,_);for(let w=0;w<M.length;w++){const A=M[w];A.setSize&&A.setSize(T,_)}},this.setEffects=function(T){M=T,y=M.length>0&&M[0].isRenderPass===!0;const _=o.width,w=o.height;M.length>0&&a===null&&(a=new hi(_,w,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new hi(_,w,{type:mi,depthBuffer:!1,stencilBuffer:!1}));const A=i===!0&&M.some(S=>S.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new lr(_,w),r===!0&&(c.format=Ri,c.type=or)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let S=0;S<M.length;S++){const R=M[S];R.setSize&&R.setSize(_,w),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,_){if(m||T.toneMapping===Di&&M.length===0)return!1;if(x=_,_!==null){const w=_.width,A=_.height;(o.width!==w||o.height!==A)&&this.setSize(w,A)}return y===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Di,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=g,m=!0;const _=performance.now(),w=(_-b)/1e3;b=_;let A=o,S=a;for(let R=0;R<M.length;R++){const C=M[R];C.enabled!==!1&&(C.render(T,S,A,w),C.needsSwap!==!1&&(A=S,S=S===a?l:a))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,h.defines={},dt.getTransfer(p)===Mt&&(h.defines.SRGB_TRANSFER="");const R=By[v];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(x),T.render(f,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const Zp=new Kt,Jp=new lr(1,1),Qp=new _p(1),jp=new cp,em=new H0,tm=new xp,Of=[],Ff=[],kf=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function vr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Of[i];if(r===void 0&&(r=new Float32Array(i),Of[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function en(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function tn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ul(s,e){let t=Ff[e];t===void 0&&(t=new Int32Array(e),Ff[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Vy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Gy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2fv(this.addr,e),tn(t,e)}}function Hy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;s.uniform3fv(this.addr,e),tn(t,e)}}function Wy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4fv(this.addr,e),tn(t,e)}}function qy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;zf.set(n),s.uniformMatrix2fv(this.addr,!1,zf),tn(t,n)}}function Xy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Bf.set(n),s.uniformMatrix3fv(this.addr,!1,Bf),tn(t,n)}}function Yy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;kf.set(n),s.uniformMatrix4fv(this.addr,!1,kf),tn(t,n)}}function Ky(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function $y(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2iv(this.addr,e),tn(t,e)}}function Zy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;s.uniform3iv(this.addr,e),tn(t,e)}}function Jy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4iv(this.addr,e),tn(t,e)}}function Qy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function jy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;s.uniform2uiv(this.addr,e),tn(t,e)}}function e1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;s.uniform3uiv(this.addr,e),tn(t,e)}}function t1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;s.uniform4uiv(this.addr,e),tn(t,e)}}function hl(s){return s.version===0&&(s.compareFunction=op,s.needsUpdate=!0),s}function n1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hl(Jp):r=Zp,t.setTexture2D(e||r,i)}function i1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||em,i)}function s1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hl(Qp):r=tm,t.setTextureCube(e||r,i)}function r1(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jp,i)}function o1(s){switch(s){case 5126:return Vy;case 35664:return Gy;case 35665:return Hy;case 35666:return Wy;case 35674:return qy;case 35675:return Xy;case 35676:return Yy;case 5124:case 35670:return Ky;case 35667:case 35671:return $y;case 35668:case 35672:return Zy;case 35669:case 35673:return Jy;case 5125:return Qy;case 36294:return jy;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return s1;case 36289:case 36303:case 36311:case 36292:return r1}}function a1(s,e){s.uniform1fv(this.addr,e)}function l1(s,e){const t=vr(e,this.size,2);s.uniform2fv(this.addr,t)}function c1(s,e){const t=vr(e,this.size,3);s.uniform3fv(this.addr,t)}function u1(s,e){const t=vr(e,this.size,4);s.uniform4fv(this.addr,t)}function h1(s,e){const t=vr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function f1(s,e){const t=vr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function d1(s,e){const t=vr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function p1(s,e){s.uniform1iv(this.addr,e)}function m1(s,e){s.uniform2iv(this.addr,e)}function g1(s,e){s.uniform3iv(this.addr,e)}function v1(s,e){s.uniform4iv(this.addr,e)}function x1(s,e){s.uniform1uiv(this.addr,e)}function _1(s,e){s.uniform2uiv(this.addr,e)}function y1(s,e){s.uniform3uiv(this.addr,e)}function M1(s,e){s.uniform4uiv(this.addr,e)}function S1(s,e,t){const n=this.cache,i=e.length,r=ul(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=hl(Jp):o=Zp;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function b1(s,e,t){const n=this.cache,i=e.length,r=ul(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||em,r[o])}function T1(s,e,t){const n=this.cache,i=e.length,r=ul(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=hl(Qp):o=tm;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function w1(s,e,t){const n=this.cache,i=e.length,r=ul(t,i);en(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||jp,r[o])}function A1(s){switch(s){case 5126:return a1;case 35664:return l1;case 35665:return c1;case 35666:return u1;case 35674:return h1;case 35675:return f1;case 35676:return d1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return v1;case 5125:return x1;case 36294:return _1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return w1}}class E1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o1(t.type)}}class R1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A1(t.type)}}class C1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Jl=/(\w+)(\])?(\[|\.)?/g;function Vf(s,e){s.seq.push(e),s.map[e.id]=e}function P1(s,e,t){const n=s.name,i=n.length;for(Jl.lastIndex=0;;){const r=Jl.exec(n),o=Jl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Vf(t,c===void 0?new E1(a,s,e):new R1(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new C1(a),Vf(t,h)),t=h}}}class Da{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);P1(a,l,this)}const i=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Gf(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const L1=37297;let I1=0;function N1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Hf=new nt;function D1(s){dt._getMatrix(Hf,dt.workingColorSpace,s);const e=`mat3( ${Hf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case Ga:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Wf(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+N1(s.getShaderSource(e),a)}else return r}function U1(s,e){const t=D1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const O1={[Gd]:"Linear",[Hd]:"Reinhard",[Wd]:"Cineon",[qd]:"ACESFilmic",[Yd]:"AgX",[Kd]:"Neutral",[Xd]:"Custom"};function F1(s,e){const t=O1[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const aa=new I;function k1(){dt.getLuminanceCoefficients(aa);const s=aa.x.toFixed(4),e=aa.y.toFixed(4),t=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function z1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Xr(s){return s!==""}function qf(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(s){return s.replace(G1,H1)}function H1(s,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lu(t)}const W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(s){return s.replace(W1,q1)}function q1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Kf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const X1={[Aa]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function Y1(s){return X1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const K1={[ps]:"ENVMAP_MODE_REFRACTION"};function $1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Z1={[wu]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function J1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Z1[s.combine]||"ENVMAP_BLENDING_NONE"}function Q1(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$1(t),h=J1(t),f=B1(t),d=z1(r),p=i.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Xr).join(`
`),m.length>0&&(m+=`
`)):(v=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),m=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?ct.tonemapping_pars_fragment:"",t.toneMapping!==Di?F1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,U1("linearToOutputTexel",t.outputColorSpace),k1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),o=lu(o),o=qf(o,t),o=Xf(o,t),a=lu(a),a=qf(a,t),a=Xf(a,t),o=Yf(o),a=Yf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=g+v+o,M=g+m+a,y=Gf(i,i.VERTEX_SHADER,x),b=Gf(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,b),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(S){if(s.debug.checkShaderErrors){const R=i.getProgramInfoLog(p)||"",C=i.getShaderInfoLog(y)||"",L=i.getShaderInfoLog(b)||"",D=R.trim(),F=C.trim(),V=L.trim();let z=!0,Q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,b);else{const G=Wf(i,y,"vertex"),J=Wf(i,b,"fragment");Ze("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+D+`
`+G+`
`+J)}else D!==""?qe("WebGLProgram: Program Info Log:",D):(F===""||V==="")&&(Q=!1);Q&&(S.diagnostics={runnable:z,programLog:D,vertexShader:{log:F,prefix:v},fragmentShader:{log:V,prefix:m}})}i.deleteShader(y),i.deleteShader(b),_=new Da(i,p),w=V1(i,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,L1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}let j1=0;class eM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new tM(e),t.set(e,n)),n}}class tM{constructor(e){this.id=j1++,this.code=e,this.usedTimes=0}}function nM(s){return s===gs||s===za||s===Va}function iM(s,e,t,n,i,r){const o=new Fu,a=new eM,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,A,S,R,C){const L=S.fog,D=R.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?S.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||F,V),Q=f[_.type];let G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&qe("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));const J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ce=J!==void 0?J.length:0;let ge=0;D.morphAttributes.position!==void 0&&(ge=1),D.morphAttributes.normal!==void 0&&(ge=2),D.morphAttributes.color!==void 0&&(ge=3);let Pe,K,fe,Le;if(Q){const Ee=li[Q];Pe=Ee.vertexShader,K=Ee.fragmentShader}else{Pe=_.vertexShader,K=_.fragmentShader;const Ee=a.getVertexShaderStage(_),lt=a.getFragmentShaderStage(_);a.update(_,Ee,lt),fe=Ee.id,Le=lt.id}const He=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),We=R.isInstancedMesh===!0,yt=R.isBatchedMesh===!0,Xe=!!_.map,et=!!_.matcap,ft=!!z,ie=ft&&z.isPMREMTexture===!0,xe=!!_.aoMap,q=!!_.lightMap,ue=!!_.bumpMap&&_.wireframe===!1,j=!!_.normalMap,Ie=!!_.displacementMap,ye=!!_.emissiveMap,_e=!!_.metalnessMap,pe=!!_.roughnessMap,Ae=_.anisotropy>0,U=_.clearcoat>0,tt=_.diffuseRoughness>0,De=_.dispersion>0,Ye=_.retroreflectivity>0,le=_.iridescence>0,Dt=_.sheen>0,Ge=_.transmission>0,$e=Ae&&!!_.anisotropyMap,N=U&&!!_.clearcoatMap,E=U&&!!_.clearcoatNormalMap,H=U&&!!_.clearcoatRoughnessMap,oe=tt&&!!_.diffuseRoughnessMap,ne=le&&!!_.iridescenceMap,me=le&&!!_.iridescenceThicknessMap,ve=Dt&&!!_.sheenColorMap,ee=Dt&&!!_.sheenRoughnessMap,te=!!_.specularMap,de=!!_.specularColorMap,Ne=!!_.specularIntensityMap,O=Ge&&!!_.transmissionMap,$=Ge&&!!_.thicknessMap,se=!!_.gradientMap,he=!!_.alphaMap,Me=_.alphaTest>0,we=!!_.alphaHash,Je=!!_.extensions;let ae=Di;_.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ae=s.toneMapping);const ot=ie?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ze={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Pe,fragmentShader:K,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:Le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:yt,batchingColor:yt&&R._colorsTexture!==null,instancing:We,instancingColor:We&&R.instanceColor!==null,instancingMorph:We&&R.morphTexture!==null,outputColorSpace:He===null?s.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xe,matcap:et,envMap:ft,envMapMode:ft&&z.mapping,envMapPMREM:ie,envMapMaxLod:ie?ot.length-1:null,envMapSize:ie?ot[0].width:null,aoMap:xe,lightMap:q,bumpMap:ue,normalMap:j,displacementMap:Ie,emissiveMap:ye,normalMapObjectSpace:j&&_.normalMapType===u0,normalMapTangentSpace:j&&_.normalMapType===ro,packedNormalMap:j&&_.normalMapType===ro&&nM(_.normalMap.format),metalnessMap:_e,roughnessMap:pe,anisotropy:Ae,anisotropyMap:$e,clearcoat:U,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:tt,diffuseRoughnessMap:oe,dispersion:De,retroreflection:Ye,iridescence:le,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:Dt,sheenColorMap:ve,sheenRoughnessMap:ee,specularMap:te,specularColorMap:de,specularIntensityMap:Ne,transmission:Ge,transmissionMap:O,thicknessMap:$,gradientMap:se,opaque:_.transparent===!1&&_.blending===Kr&&_.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:we,combine:_.combine,mapUv:Xe&&d(_.map.channel),aoMapUv:xe&&d(_.aoMap.channel),lightMapUv:q&&d(_.lightMap.channel),bumpMapUv:ue&&d(_.bumpMap.channel),normalMapUv:j&&d(_.normalMap.channel),displacementMapUv:Ie&&d(_.displacementMap.channel),emissiveMapUv:ye&&d(_.emissiveMap.channel),metalnessMapUv:_e&&d(_.metalnessMap.channel),roughnessMapUv:pe&&d(_.roughnessMap.channel),anisotropyMapUv:$e&&d(_.anisotropyMap.channel),clearcoatMapUv:N&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(_.sheenRoughnessMap.channel),specularMapUv:te&&d(_.specularMap.channel),specularColorMapUv:de&&d(_.specularColorMap.channel),specularIntensityMapUv:Ne&&d(_.specularIntensityMap.channel),transmissionMapUv:O&&d(_.transmissionMap.channel),thicknessMapUv:$&&d(_.thicknessMap.channel),alphaMapUv:he&&d(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(j||Ae),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(Xe||he),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&j===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ge,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:Xe&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:ye&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===En,flipSided:_.side===Yt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)w.push(A),w.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){const w=f[_.type];let A;if(w){const S=li[w];A=qg.clone(S.uniforms)}else A=_.uniforms;return A}function M(_,w){let A=u.get(w);return A!==void 0?++A.usedTimes:(A=new Q1(s,w,_,i),c.push(A),u.set(w,A)),A}function y(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:T}}function sM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function rM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function $f(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zf(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let x=s[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},s[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=g),e++,x}function l(f,d,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);const M=a(f,d,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(f,d,p,v,m,g){const x=a(f,d,p,v,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||rM),n.length>1&&n.sort(d||$f),i.length>1&&i.sort(d||$f)}function h(){for(let f=e,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function oM(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Zf,s.set(n,[o])):i>=r.length?(o=new Zf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function aM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ue};break;case"SpotLight":t={position:new I,direction:new I,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function lM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let cM=0;function uM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function hM(s){const e=new aM,t=lM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,r=new Ve,o=new Ve;function a(c){let u=0,h=0,f=0,d=0,p=0,v=0,m=0,g=0,x=0,M=0,y=0,b=0,T=0,_=0,w=0,A=0;c.sort(uM);for(let R=0,C=c.length;R<C;R++){const L=c[R],D=L.color,F=L.intensity,V=L.distance;let z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===gs?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=D.r*F,h+=D.g*F,f+=D.b*F;else if(L.isSunLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,J=t.get(L);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=z;const ce=G.getViewportCount();for(let ge=0;ge<ce;ge++)n.sunShadowMatrix[v+ge]=G.getMatrix(ge),n.sunShadowCascade[v+ge]=G._cascadeData[ge];v+=ce,p++}n.sun[d]=Q,d++}else if(L.isDirectionalLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,J=t.get(L);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=Q,m++}else if(L.isSpotLight){const Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(D).multiplyScalar(F),Q.distance=V,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[x]=Q;const G=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,G.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=G.matrix,L.castShadow){const J=t.get(L);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=z,_++}x++}else if(L.isRectAreaLight){const Q=e.get(L);Q.color.copy(D).multiplyScalar(F),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=Q,M++}else if(L.isPointLight){const Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){const G=L.shadow,J=t.get(L);J.shadowIntensity=G.intensity,J.shadowBias=G.bias,J.shadowNormalBias=G.normalBias,J.shadowRadius=G.radius,J.shadowMapSize=G.mapSize,J.shadowCameraNear=G.camera.near,J.shadowCameraFar=G.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=Q,g++}else if(L.isHemisphereLight){const Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(F),Q.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[y]=Q,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const S=n.hash;(S.sunLength!==d||S.directionalLength!==m||S.pointLength!==g||S.spotLength!==x||S.rectAreaLength!==M||S.hemiLength!==y||S.numSunShadows!==p||S.numDirectionalShadows!==b||S.numPointShadows!==T||S.numSpotShadows!==_||S.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,S.sunLength=d,S.directionalLength=m,S.pointLength=g,S.spotLength=x,S.rectAreaLength=M,S.hemiLength=y,S.numSunShadows=p,S.numDirectionalShadows=b,S.numPointShadows=T,S.numSpotShadows=_,S.numSpotMaps=w,n.version=cM++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0;const g=u.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){const y=c[x];if(y.isSunLight){const b=n.sun[h];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),h++}else if(y.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),f++}else if(y.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),p++}else if(y.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Jf(s){const e=new hM(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function fM(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Jf(s),e.set(i,[a])):r>=o.length?(a=new Jf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const dM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,mM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],gM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Qf=new Ve,Lr=new I,Ql=new I;function vM(s,e,t){let n=new uo;const i=new re,r=new re,o=new mt,a=new $g,l=new Zg,c={},u=t.maxTextureSize,h={[di]:Yt,[Yt]:di,[En]:En},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:dM,fragmentShader:pM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Et;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new At(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let g=this.type;this.render=function(T,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Bm&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Aa);const A=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),C=s.state;C.setBlending(ir),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const L=g!==this.type;L&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=T.length;D<F;D++){const V=T[D],z=V.shadow;if(z===void 0){qe("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const Q=z.getFrameExtents();i.multiply(Q),r.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,z.mapSize.y=r.y));const G=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hr){if(V.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new hi(i.x,i.y,{format:gs,type:mi,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new lr(i.x,i.y,yn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=Oi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut}else V.isPointLight?(z.map=new Qu(i.x),z.map.depthTexture=new _p(i.x,pi)):(z.map=new hi(i.x,i.y),z.map.depthTexture=new lr(i.x,i.y,pi)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=Oi,this.type===Aa?(z.map.depthTexture.compareFunction=G?rp:sp,z.map.depthTexture.minFilter=Jt,z.map.depthTexture.magFilter=Jt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);const J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,w);const ce=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let ge=0;ge<J;ge++){const Pe=z.getCamera(ge);if(V.isPointLight){const K=z.camera,fe=z.matrix,Le=V.distance||K.far;Le!==K.far&&(K.far=Le,K.updateProjectionMatrix()),Lr.setFromMatrixPosition(V.matrixWorld),K.position.copy(Lr),Ql.copy(K.position),Ql.add(mM[ge]),K.up.copy(gM[ge]),K.lookAt(Ql),K.updateMatrixWorld(),fe.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Qf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Qf,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,ge),s.clear();else{ge===0&&(s.setRenderTarget(z.map),s.clear());const K=z.getViewport(ge);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),C.viewport(o)}n=z.getFrustum(ge),y(_,w,Pe,V,ce,this.type)}z.isPointLightShadow!==!0&&this.type===Hr&&x(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(A,S,R)};function x(T,_){const w=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new hi(i.x,i.y,{format:gs,type:mi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,w,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,w,d,v,null)}function M(T,_,w,A){let S=null;const R=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)S=R;else if(S=w.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const C=S.uuid,L=_.uuid;let D=c[C];D===void 0&&(D={},c[C]=D);let F=D[L];F===void 0&&(F=S.clone(),D[L]=F,_.addEventListener("dispose",b)),S=F}if(S.visible=_.visible,S.wireframe=_.wireframe,A===Hr?S.side=_.shadowSide!==null?_.shadowSide:_.side:S.side=_.shadowSide!==null?_.shadowSide:h[_.side],S.alphaMap=_.alphaMap,S.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,S.map=_.map,S.clipShadows=_.clipShadows,S.clippingPlanes=_.clippingPlanes,S.clipIntersection=_.clipIntersection,S.displacementMap=_.displacementMap,S.displacementScale=_.displacementScale,S.displacementBias=_.displacementBias,S.wireframeLinewidth=_.wireframeLinewidth,S.linewidth=_.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const C=s.properties.get(S);C.light=w}return S}function y(T,_,w,A,S,R){if(T.visible===!1)return;if(T.layers.test(S)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Hr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const D=e.update(T),F=T.material;if(Array.isArray(F)){const V=D.groups;for(let z=0,Q=V.length;z<Q;z++){const G=V[z],J=F[G.materialIndex];if(J&&J.visible){const ce=M(T,J,A,R);T.onBeforeShadow(s,T,_,w,D,ce,G),s.renderBufferDirect(w,null,D,ce,T,G),T.onAfterShadow(s,T,_,w,D,ce,G)}}}else if(F.visible){const V=M(T,F,A,R);T.onBeforeShadow(s,T,_,w,D,V,null),s.renderBufferDirect(w,null,D,V,T,null),T.onAfterShadow(s,T,_,w,D,V,null)}}const L=T.children;for(let D=0,F=L.length;D<F;D++)y(L[D],_,w,A,S,R)}function b(T){T.target.removeEventListener("dispose",b);for(const w in c){const A=c[w],S=T.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}function xM(s,e){function t(){let O=!1;const $=new mt;let se=null;const he=new mt(0,0,0,0);return{setMask:function(Me){se!==Me&&!O&&(s.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){O=Me},setClear:function(Me,we,Je,ae,ot){ot===!0&&(Me*=ae,we*=ae,Je*=ae),$.set(Me,we,Je,ae),he.equals($)===!1&&(s.clearColor(Me,we,Je,ae),he.copy($))},reset:function(){O=!1,se=null,he.set(-1,0,0,0)}}}function n(){let O=!1,$=!1,se=null,he=null,Me=null;return{setReversed:function(we){if($!==we){const Je=e.get("EXT_clip_control");we?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),$=we;const ae=Me;Me=null,this.setClear(ae)}},getReversed:function(){return $},setTest:function(we){we?Se(s.DEPTH_TEST):We(s.DEPTH_TEST)},setMask:function(we){se!==we&&!O&&(s.depthMask(we),se=we)},setFunc:function(we){if($&&(we=S0[we]),he!==we){switch(we){case _c:s.depthFunc(s.NEVER);break;case yc:s.depthFunc(s.ALWAYS);break;case Mc:s.depthFunc(s.LESS);break;case to:s.depthFunc(s.LEQUAL);break;case Sc:s.depthFunc(s.EQUAL);break;case bc:s.depthFunc(s.GEQUAL);break;case Tc:s.depthFunc(s.GREATER);break;case wc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=we}},setLocked:function(we){O=we},setClear:function(we){Me!==we&&(Me=we,$&&(we=1-we),s.clearDepth(we))},reset:function(){O=!1,se=null,he=null,Me=null,$=!1}}}function i(){let O=!1,$=null,se=null,he=null,Me=null,we=null,Je=null,ae=null,ot=null;return{setTest:function(ze){O||(ze?Se(s.STENCIL_TEST):We(s.STENCIL_TEST))},setMask:function(ze){$!==ze&&!O&&(s.stencilMask(ze),$=ze)},setFunc:function(ze,Ee,lt){(se!==ze||he!==Ee||Me!==lt)&&(s.stencilFunc(ze,Ee,lt),se=ze,he=Ee,Me=lt)},setOp:function(ze,Ee,lt){(we!==ze||Je!==Ee||ae!==lt)&&(s.stencilOp(ze,Ee,lt),we=ze,Je=Ee,ae=lt)},setLocked:function(ze){O=ze},setClear:function(ze){ot!==ze&&(s.clearStencil(ze),ot=ze)},reset:function(){O=!1,$=null,se=null,he=null,Me=null,we=null,Je=null,ae=null,ot=null}}}const r=new t,o=new n,a=new i;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,M=null,y=null,b=null,T=null,_=null,w=new Ue(0,0,0),A=0,S=!1,R=null,C=null,L=null,D=null,F=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Q=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=Q>=2);let J=null,ce={};const ge=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),K=new mt().fromArray(ge),fe=new mt().fromArray(Pe);function Le(O,$,se,he){const Me=new Uint8Array(4),we=s.createTexture();s.bindTexture(O,we),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<se;Je++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D($+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return we}const He={};He[s.TEXTURE_2D]=Le(s.TEXTURE_2D,s.TEXTURE_2D,1),He[s.TEXTURE_CUBE_MAP]=Le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[s.TEXTURE_2D_ARRAY]=Le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),He[s.TEXTURE_3D]=Le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(s.DEPTH_TEST),o.setFunc(to),j(!1),Ie(yh),Se(s.CULL_FACE),q(ir);function Se(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function We(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function yt(O,$){return O===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===$&&f[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),f[s.DRAW_FRAMEBUFFER]=$,f[s.READ_FRAMEBUFFER]=$,!0):f[O]===$?!1:(s.bindFramebuffer(O,$),f[O]=$,!0)}function Xe(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),f[O]||null}function et(O,$){let se=p,he=!1;if(O){se=d.get($),se===void 0&&(se=[],d.set($,se));const Me=O.textures;if(se.length!==Me.length||se[0]!==s.COLOR_ATTACHMENT0){for(let we=0,Je=Me.length;we<Je;we++)se[we]=s.COLOR_ATTACHMENT0+we;se.length=Me.length,he=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,he=!0);he&&s.drawBuffers(se)}function ft(O){return v!==O?(s.useProgram(O),v=O,!0):!1}const ie={[er]:s.FUNC_ADD,[Vm]:s.FUNC_SUBTRACT,[Gm]:s.FUNC_REVERSE_SUBTRACT};ie[Hm]=s.MIN,ie[Wm]=s.MAX;const xe={[qm]:s.ZERO,[Xm]:s.ONE,[Ym]:s.SRC_COLOR,[zd]:s.SRC_ALPHA,[jm]:s.SRC_ALPHA_SATURATE,[Jm]:s.DST_COLOR,[$m]:s.DST_ALPHA,[Km]:s.ONE_MINUS_SRC_COLOR,[Vd]:s.ONE_MINUS_SRC_ALPHA,[Qm]:s.ONE_MINUS_DST_COLOR,[Zm]:s.ONE_MINUS_DST_ALPHA,[e0]:s.CONSTANT_COLOR,[t0]:s.ONE_MINUS_CONSTANT_COLOR,[n0]:s.CONSTANT_ALPHA,[i0]:s.ONE_MINUS_CONSTANT_ALPHA};function q(O,$,se,he,Me,we,Je,ae,ot,ze){if(O===ir){m===!0&&(We(s.BLEND),m=!1);return}if(m===!1&&(Se(s.BLEND),m=!0),O!==zm){if(O!==g||ze!==S){if((x!==er||b!==er)&&(s.blendEquation(s.FUNC_ADD),x=er,b=er),ze)switch(O){case Kr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ka:s.blendFunc(s.ONE,s.ONE);break;case Mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ze("WebGLState: Invalid blending: ",O);break}else switch(O){case Kr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ka:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Mh:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",O);break}M=null,y=null,T=null,_=null,w.set(0,0,0),A=0,g=O,S=ze}return}Me=Me||$,we=we||se,Je=Je||he,($!==x||Me!==b)&&(s.blendEquationSeparate(ie[$],ie[Me]),x=$,b=Me),(se!==M||he!==y||we!==T||Je!==_)&&(s.blendFuncSeparate(xe[se],xe[he],xe[we],xe[Je]),M=se,y=he,T=we,_=Je),(ae.equals(w)===!1||ot!==A)&&(s.blendColor(ae.r,ae.g,ae.b,ot),w.copy(ae),A=ot),g=O,S=!1}function ue(O,$){O.side===En?We(s.CULL_FACE):Se(s.CULL_FACE);let se=O.side===Yt;$&&(se=!se),j(se),O.blending===Kr&&O.transparent===!1?q(ir):q(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const he=O.stencilWrite;a.setTest(he),he&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),_e(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):We(s.SAMPLE_ALPHA_TO_COVERAGE)}function j(O){R!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),R=O)}function Ie(O){O!==Fm?(Se(s.CULL_FACE),O!==C&&(O===yh?s.cullFace(s.BACK):O===km?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):We(s.CULL_FACE),C=O}function ye(O){O!==L&&(z&&s.lineWidth(O),L=O)}function _e(O,$,se){O?(Se(s.POLYGON_OFFSET_FILL),(D!==$||F!==se)&&(D=$,F=se,o.getReversed()&&($=-$,se=-se),s.polygonOffset($,se))):We(s.POLYGON_OFFSET_FILL)}function pe(O){O?Se(s.SCISSOR_TEST):We(s.SCISSOR_TEST)}function Ae(O){O===void 0&&(O=s.TEXTURE0+V-1),J!==O&&(s.activeTexture(O),J=O)}function U(O,$,se){se===void 0&&(J===null?se=s.TEXTURE0+V-1:se=J);let he=ce[se];he===void 0&&(he={type:void 0,texture:void 0},ce[se]=he),(he.type!==O||he.texture!==$)&&(J!==se&&(s.activeTexture(se),J=se),s.bindTexture(O,$||He[O]),he.type=O,he.texture=$)}function tt(){const O=ce[J];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function De(){try{s.compressedTexImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function Ye(){try{s.compressedTexImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function le(){try{s.texSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function Dt(){try{s.texSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function Ge(){try{s.compressedTexSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function $e(){try{s.compressedTexSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function N(){try{s.texStorage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function E(){try{s.texStorage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function H(){try{s.texImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function oe(){try{s.texImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function ne(O){return h[O]!==void 0?h[O]:s.getParameter(O)}function me(O,$){h[O]!==$&&(s.pixelStorei(O,$),h[O]=$)}function ve(O){K.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function ee(O){fe.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),fe.copy(O))}function te(O,$){let se=c.get($);se===void 0&&(se=new WeakMap,c.set($,se));let he=se.get(O);he===void 0&&(he=s.getUniformBlockIndex($,O.name),s.uniformBlockBinding($,he,he),se.set(O,he))}function de(O,$,se){const Me=c.get($).get(O);l[Me]!==se&&(s.bindBufferBase(s.UNIFORM_BUFFER,Me,se),l[Me]=se)}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,ce={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,x=null,M=null,y=null,b=null,T=null,_=null,w=new Ue(0,0,0),A=0,S=!1,R=null,C=null,L=null,D=null,F=null,K.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:We,bindFramebuffer:yt,getBoundFramebuffer:Xe,drawBuffers:et,useProgram:ft,setBlending:q,setMaterial:ue,setFlipSided:j,setCullFace:Ie,setLineWidth:ye,setPolygonOffset:_e,setScissorTest:pe,activeTexture:Ae,bindTexture:U,unbindTexture:tt,compressedTexImage2D:De,compressedTexImage3D:Ye,texImage2D:H,texImage3D:oe,pixelStorei:me,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:de,texStorage2D:N,texStorage3D:E,texSubImage2D:le,texSubImage3D:Dt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:$e,scissor:ve,viewport:ee,reset:Ne}}function _M(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,u=new WeakMap,h=new Set;let f;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(N=>p.delete(N));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,E){return m?new OffscreenCanvas(N,E):ao("canvas")}function x(N,E,H){let oe=1;const ne=$e(N);if((ne.width>H||ne.height>H)&&(oe=H/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const me=Math.floor(oe*ne.width),ve=Math.floor(oe*ne.height);f===void 0&&(f=g(me,ve));const ee=E?g(me,ve):f;return ee.width=me,ee.height=ve,ee.getContext("2d").drawImage(N,0,0,me,ve),qe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+ve+")."),ee}else return"data"in N&&qe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),N;return N}function M(N){return N.type===yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){s.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,E,H,oe,ne,me=!1){if(N!==null){if(s[N]!==void 0)return s[N];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=E;if(E===s.RED&&(H===s.FLOAT&&(ee=s.R32F),H===s.HALF_FLOAT&&(ee=s.R16F),H===s.UNSIGNED_BYTE&&(ee=s.R8),H===s.UNSIGNED_SHORT&&ve&&(ee=ve.R16_EXT),H===s.SHORT&&ve&&(ee=ve.R16_SNORM_EXT)),E===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.R8UI),H===s.UNSIGNED_SHORT&&(ee=s.R16UI),H===s.UNSIGNED_INT&&(ee=s.R32UI),H===s.BYTE&&(ee=s.R8I),H===s.SHORT&&(ee=s.R16I),H===s.INT&&(ee=s.R32I)),E===s.RG&&(H===s.FLOAT&&(ee=s.RG32F),H===s.HALF_FLOAT&&(ee=s.RG16F),H===s.UNSIGNED_BYTE&&(ee=s.RG8),H===s.UNSIGNED_SHORT&&ve&&(ee=ve.RG16_EXT),H===s.SHORT&&ve&&(ee=ve.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.RG8UI),H===s.UNSIGNED_SHORT&&(ee=s.RG16UI),H===s.UNSIGNED_INT&&(ee=s.RG32UI),H===s.BYTE&&(ee=s.RG8I),H===s.SHORT&&(ee=s.RG16I),H===s.INT&&(ee=s.RG32I)),E===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),H===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),H===s.UNSIGNED_INT&&(ee=s.RGB32UI),H===s.BYTE&&(ee=s.RGB8I),H===s.SHORT&&(ee=s.RGB16I),H===s.INT&&(ee=s.RGB32I)),E===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),H===s.UNSIGNED_INT&&(ee=s.RGBA32UI),H===s.BYTE&&(ee=s.RGBA8I),H===s.SHORT&&(ee=s.RGBA16I),H===s.INT&&(ee=s.RGBA32I)),E===s.RGB&&(H===s.UNSIGNED_SHORT&&ve&&(ee=ve.RGB16_EXT),H===s.SHORT&&ve&&(ee=ve.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),E===s.RGBA){const te=me?Ga:dt.getTransfer(ne);H===s.FLOAT&&(ee=s.RGBA32F),H===s.HALF_FLOAT&&(ee=s.RGBA16F),H===s.UNSIGNED_BYTE&&(ee=te===Mt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ve&&(ee=ve.RGBA16_EXT),H===s.SHORT&&ve&&(ee=ve.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(N,E){let H;return N?E===null||E===pi||E===or?H=s.DEPTH24_STENCIL8:E===yn?H=s.DEPTH32F_STENCIL8:E===no&&(H=s.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pi||E===or?H=s.DEPTH_COMPONENT24:E===yn?H=s.DEPTH_COMPONENT32F:E===no&&(H=s.DEPTH_COMPONENT16),H}function w(N,E){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ut&&N.minFilter!==Jt?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function A(N){const E=new WeakRef(N);n.get(N).__ref=E,p.add(E),v.register(N,E,E)}function S(N){const E=n.get(N).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function R(N){L(N.target)}function C(N){D(N.target)}function L(N){N.removeEventListener("dispose",R),S(N),V(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function D(N){N.removeEventListener("dispose",C),S(N),Q(N)}function F(){for(const N of p){const E=N.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):L(E))}p.clear(),h.clear()}function V(N){const E=n.get(N);if(E.__webglInit===void 0)return;const H=N.source,oe=d.get(H);if(oe){const ne=oe[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(N),Object.keys(oe).length===0&&d.delete(H)}n.remove(N)}function z(N){const E=n.get(N);s.deleteTexture(E.__webglTexture);const H=N.source,oe=d.get(H);delete oe[E.__cacheKey],o.memory.textures--}function Q(N){const E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=N.depthTexture;if(H&&H.renderTarget===N&&L(H),N.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(E.__webglFramebuffer[ne]))for(let me=0;me<E.__webglFramebuffer[ne].length;me++)s.deleteFramebuffer(E.__webglFramebuffer[ne][me]);else s.deleteFramebuffer(E.__webglFramebuffer[ne]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ne])}else{if(Array.isArray(E.__webglFramebuffer))for(let ne=0;ne<E.__webglFramebuffer.length;ne++)s.deleteFramebuffer(E.__webglFramebuffer[ne]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ne=0;ne<E.__webglColorRenderbuffer.length;ne++)E.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ne]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const oe=N.textures;for(let ne=0,me=oe.length;ne<me;ne++){const ve=n.get(oe[ne]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(oe[ne])}n.remove(N)}let G=0;function J(){G=0}function ce(){return G}function ge(N){G=N}function Pe(){const N=G;return N>=i.maxTextures&&qe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,N}function K(N){const E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function fe(N,E){const H=n.get(N);if(N.isVideoTexture&&Dt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&H.__version!==N.version){const oe=N.image;if(oe===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,N,E);return}}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+E)}function Le(N,E){const H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){q(H,N,E);return}else N.isExternalTexture&&(H.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+E)}function He(N,E){const H=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){q(H,N,E);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+E)}function Se(N,E){const H=n.get(N);if(N.version>0&&H.__version!==N.version){ue(H,N,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+E)}const We={[ms]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[Ba]:s.MIRRORED_REPEAT},yt={[Ut]:s.NEAREST,[Ca]:s.NEAREST_MIPMAP_NEAREST,[Ac]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[Zd]:s.LINEAR_MIPMAP_NEAREST,[Qi]:s.LINEAR_MIPMAP_LINEAR},Xe={[d0]:s.NEVER,[op]:s.ALWAYS,[p0]:s.LESS,[sp]:s.LEQUAL,[m0]:s.EQUAL,[rp]:s.GEQUAL,[g0]:s.GREATER,[v0]:s.NOTEQUAL};function et(N,E){let H=E.magFilter,oe=E.minFilter;if(E.type===yn&&E.format!==Oi&&E.format!==Ri&&e.has("OES_texture_float_linear")===!1&&((H!==Ut||oe!==Ut&&oe!==Ca)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ut,oe=oe!==Ut&&oe!==Jt&&E.mipmaps.length>0?Ca:Ut),s.texParameteri(N,s.TEXTURE_WRAP_S,We[E.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,We[E.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,We[E.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,yt[H]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,yt[oe]),E.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ut||E.minFilter!==Ac&&E.minFilter!==Qi||E.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ft(N,E){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",R),A(E));const oe=E.source;let ne=d.get(oe);ne===void 0&&(ne={},d.set(oe,ne));const me=K(E);if(me!==N.__cacheKey){ne[me]===void 0&&(ne[me]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[me].usedTimes++;const ve=ne[N.__cacheKey];ve!==void 0&&(ne[N.__cacheKey].usedTimes--,ve.usedTimes===0&&z(E)),N.__cacheKey=me,N.__webglTexture=ne[me].texture}return H}function ie(N,E,H){return Math.floor(Math.floor(N/H)/E)}function xe(N,E,H,oe){const me=N.updateRanges;if(me.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,H,oe,E.data);else{me.sort((Ne,O)=>Ne.start-O.start);let ve=0;for(let Ne=1;Ne<me.length;Ne++){const O=me[ve],$=me[Ne],se=O.start+O.count,he=ie($.start,E.width,4),Me=ie(O.start,E.width,4);$.start<=se+1&&he===Me&&ie($.start+$.count-1,E.width,4)===he?O.count=Math.max(O.count,$.start+$.count-O.start):(++ve,me[ve]=$)}me.length=ve+1;const ee=t.getParameter(s.UNPACK_ROW_LENGTH),te=t.getParameter(s.UNPACK_SKIP_PIXELS),de=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let Ne=0,O=me.length;Ne<O;Ne++){const $=me[Ne],se=Math.floor($.start/4),he=Math.ceil($.count/4),Me=se%E.width,we=Math.floor(se/E.width),Je=he,ae=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,we),t.texSubImage2D(s.TEXTURE_2D,0,Me,we,Je,ae,H,oe,E.data)}N.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ee),t.pixelStorei(s.UNPACK_SKIP_PIXELS,te),t.pixelStorei(s.UNPACK_SKIP_ROWS,de)}}function q(N,E,H){let oe=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=s.TEXTURE_3D);const ne=ft(N,E),me=E.source;t.bindTexture(oe,N.__webglTexture,s.TEXTURE0+H);const ve=n.get(me);if(me.version!==ve.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ae=dt.getPrimaries(dt.workingColorSpace),ot=E.colorSpace===Ci?null:dt.getPrimaries(E.colorSpace),ze=E.colorSpace===Ci||ae===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let te=x(E.image,!1,i.maxTextureSize);te=Ge(E,te);const de=r.convert(E.format,E.colorSpace),Ne=r.convert(E.type);let O=T(E.internalFormat,de,Ne,E.normalized,E.colorSpace,E.isVideoTexture);et(oe,E);let $;const se=E.mipmaps,he=E.isVideoTexture!==!0,Me=ve.__version===void 0||ne===!0,we=me.dataReady,Je=w(E,te);if(E.isDepthTexture)O=_(E.format===Ri,E.type),Me&&(he?t.texStorage2D(s.TEXTURE_2D,1,O,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,O,te.width,te.height,0,de,Ne,null));else if(E.isDataTexture)if(se.length>0){he&&Me&&t.texStorage2D(s.TEXTURE_2D,Je,O,se[0].width,se[0].height);for(let ae=0,ot=se.length;ae<ot;ae++)$=se[ae],he?we&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,$.width,$.height,de,Ne,$.data):t.texImage2D(s.TEXTURE_2D,ae,O,$.width,$.height,0,de,Ne,$.data);E.generateMipmaps=!1}else he?(Me&&t.texStorage2D(s.TEXTURE_2D,Je,O,te.width,te.height),we&&xe(E,te,de,Ne)):t.texImage2D(s.TEXTURE_2D,0,O,te.width,te.height,0,de,Ne,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,O,se[0].width,se[0].height,te.depth);for(let ae=0,ot=se.length;ae<ot;ae++)if($=se[ae],E.format!==Kn)if(de!==null)if(he){if(we)if(E.layerUpdates.size>0){const ze=Lf($.width,$.height,E.format,E.type);for(const Ee of E.layerUpdates){const lt=$.data.subarray(Ee*ze/$.data.BYTES_PER_ELEMENT,(Ee+1)*ze/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,Ee,$.width,$.height,1,de,lt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,te.depth,de,$.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,O,$.width,$.height,te.depth,0,$.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?we&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,te.depth,de,Ne,$.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,O,$.width,$.height,te.depth,0,de,Ne,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&Me&&t.texStorage2D(s.TEXTURE_2D,Je,O,se[0].width,se[0].height);for(let ae=0,ot=se.length;ae<ot;ae++)$=se[ae],E.format!==Kn?de!==null?he?we&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,$.width,$.height,de,$.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,O,$.width,$.height,0,$.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?we&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,$.width,$.height,de,Ne,$.data):t.texImage2D(s.TEXTURE_2D,ae,O,$.width,$.height,0,de,Ne,$.data)}else if(E.isDataArrayTexture)if(he){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Je,O,te.width,te.height,te.depth),we)if(E.layerUpdates.size>0){const ae=Lf(te.width,te.height,E.format,E.type);for(const ot of E.layerUpdates){const ze=te.data.subarray(ot*ae/te.data.BYTES_PER_ELEMENT,(ot+1)*ae/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,te.width,te.height,1,de,Ne,ze)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,Ne,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,te.width,te.height,te.depth,0,de,Ne,te.data);else if(E.isData3DTexture)he?(Me&&t.texStorage3D(s.TEXTURE_3D,Je,O,te.width,te.height,te.depth),we&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,Ne,te.data)):t.texImage3D(s.TEXTURE_3D,0,O,te.width,te.height,te.depth,0,de,Ne,te.data);else if(E.isFramebufferTexture){if(Me)if(he)t.texStorage2D(s.TEXTURE_2D,Je,O,te.width,te.height);else{let ae=te.width,ot=te.height;for(let ze=0;ze<Je;ze++)t.texImage2D(s.TEXTURE_2D,ze,O,ae,ot,0,de,Ne,null),ae>>=1,ot>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const ae=s.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ae){ae.appendChild(te),h.add(E),ae.onpaint=lt=>{const Wt=lt.changedElements;for(const kn of h)Wt.includes(kn.image)&&(kn.needsUpdate=!0)},ae.requestPaint();return}let ot;try{ot=ae.getElementImageDefaultSize(te)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ae.requestPaint();return}const ze=Math.ceil(ot.width),Ee=Math.ceil(ot.height);if(ze===0||Ee===0)return;(Me||N.__width!==ze||N.__height!==Ee)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,ze,Ee,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=ze,N.__height=Ee),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,te,{width:ze,height:Ee}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(se.length>0){if(he&&Me){const ae=$e(se[0]);t.texStorage2D(s.TEXTURE_2D,Je,O,ae.width,ae.height)}for(let ae=0,ot=se.length;ae<ot;ae++)$=se[ae],he?we&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,de,Ne,$):t.texImage2D(s.TEXTURE_2D,ae,O,de,Ne,$);E.generateMipmaps=!1}else if(he){if(Me){const ae=$e(te);t.texStorage2D(s.TEXTURE_2D,Je,O,ae.width,ae.height)}we&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de,Ne,te)}else t.texImage2D(s.TEXTURE_2D,0,O,de,Ne,te);M(E)&&E.mipmapsAutoUpdate===!0&&y(oe),ve.__version=me.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ue(N,E,H){if(E.image.length!==6)return;const oe=ft(N,E),ne=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+H);const me=n.get(ne);if(ne.version!==me.__version||oe===!0){t.activeTexture(s.TEXTURE0+H);const ve=dt.getPrimaries(dt.workingColorSpace),ee=E.colorSpace===Ci?null:dt.getPrimaries(E.colorSpace),te=E.colorSpace===Ci||ve===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const de=E.isCompressedTexture||E.image[0].isCompressedTexture,Ne=E.image[0]&&E.image[0].isDataTexture,O=[];for(let Ee=0;Ee<6;Ee++)!de&&!Ne?O[Ee]=x(E.image[Ee],!0,i.maxCubemapSize):O[Ee]=Ne?E.image[Ee].image:E.image[Ee],O[Ee]=Ge(E,O[Ee]);const $=O[0],se=r.convert(E.format,E.colorSpace),he=r.convert(E.type);let Me=T(E.internalFormat,se,he,E.normalized,E.colorSpace);const we=E.isVideoTexture!==!0,Je=me.__version===void 0||oe===!0,ae=ne.dataReady;let ot=w(E,$);et(s.TEXTURE_CUBE_MAP,E);let ze;if(E.isDepthTexture){if(Me=_(E.format===Ri,E.type),Je)if(we)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Me,$.width,$.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,$.width,$.height,0,se,he,null)}else if(de){we&&Je&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Me,$.width,$.height);for(let Ee=0;Ee<6;Ee++){ze=O[Ee].mipmaps;for(let lt=0;lt<ze.length;lt++){const Wt=ze[lt];E.format!==Kn?se!==null?we?ae&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,0,0,Wt.width,Wt.height,se,Wt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,Me,Wt.width,Wt.height,0,Wt.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,0,0,Wt.width,Wt.height,se,he,Wt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt,Me,Wt.width,Wt.height,0,se,he,Wt.data)}}}else{if(ze=E.mipmaps,we&&Je){ze.length>0&&ot++;const Ee=$e(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Me,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ne){we?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,O[Ee].width,O[Ee].height,se,he,O[Ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,O[Ee].width,O[Ee].height,0,se,he,O[Ee].data);for(let lt=0;lt<ze.length;lt++){const kn=ze[lt].image[Ee].image;we?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,0,0,kn.width,kn.height,se,he,kn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,Me,kn.width,kn.height,0,se,he,kn.data)}}else{we?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,se,he,O[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,se,he,O[Ee]);for(let lt=0;lt<ze.length;lt++){const Wt=ze[lt];we?ae&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,0,0,se,he,Wt.image[Ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,lt+1,Me,se,he,Wt.image[Ee])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),me.__version=ne.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function j(N,E,H,oe,ne,me){const ve=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),te=T(H.internalFormat,ve,ee,H.normalized,H.colorSpace),de=n.get(E),Ne=n.get(H);if(Ne.__renderTarget=E,!de.__hasExternalTextures){const O=Math.max(1,E.width>>me),$=Math.max(1,E.height>>me);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,me,te,O,$,E.depth,0,ve,ee,null):t.texImage2D(ne,me,te,O,$,0,ve,ee,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),le(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,ne,Ne.__webglTexture,0,Ye(E)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,ne,Ne.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ie(N,E,H){if(s.bindRenderbuffer(s.RENDERBUFFER,N),E.depthBuffer){const oe=E.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,me=_(E.stencilBuffer,ne),ve=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;le(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye(E),me,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye(E),me,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,me,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,N)}else{const oe=E.textures;for(let ne=0;ne<oe.length;ne++){const me=oe[ne],ve=r.convert(me.format,me.colorSpace),ee=r.convert(me.type),te=T(me.internalFormat,ve,ee,me.normalized,me.colorSpace);le(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye(E),te,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye(E),te,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,te,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(N,E,H){const oe=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(E.depthTexture);ne.__renderTarget=E;const me=oe?E.depthTexture.image[0]:E.depthTexture.image;(!ne.__webglTexture||me.width!==E.width||me.height!==E.height)&&(me.width=E.width,me.height=E.height,E.depthTexture.needsUpdate=!0),oe?Se(E.depthTexture,0):fe(E.depthTexture,0);const ve=ne.__webglTexture,ee=Ye(E),te=oe?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,de=E.depthTexture.format===Ri?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Oi)le(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,te,ve,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,de,te,ve,0);else if(E.depthTexture.format===Ri)le(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,de,te,ve,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,de,te,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(N){const E=n.get(N),H=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){const oe=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){const ne=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),E.__depthDisposeCallback=ne}E.__boundDepthTexture=oe}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let oe=0;oe<6;oe++)ye(E.__webglFramebuffer[oe],N,oe);else N.texture.mipmaps.length>0?ye(E.__webglFramebuffer[0],N,0):ye(E.__webglFramebuffer,N,0);else if(H){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=s.createRenderbuffer(),Ie(E.__webglDepthbuffer[oe],N,!1);else{const ne=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,me)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ie(E.__webglDepthbuffer,N,!1);else{const ne=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(N,E,H){const oe=n.get(N);E!==void 0&&j(oe.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&_e(N)}function Ae(N){const E=N.texture,H=n.get(N),oe=n.get(E);N.addEventListener("dispose",C),A(N);const ne=N.textures,me=N.isWebGLCubeRenderTarget===!0,ve=ne.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=E.version,o.memory.textures++),me){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let te=0;te<E.mipmaps.length;te++)H.__webglFramebuffer[ee][te]=s.createFramebuffer()}else H.__webglFramebuffer[ee]=s.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<E.mipmaps.length;ee++)H.__webglFramebuffer[ee]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ve)for(let ee=0,te=ne.length;ee<te;ee++){const de=n.get(ne[ee]);de.__webglTexture===void 0&&(de.__webglTexture=s.createTexture(),o.memory.textures++)}if(N.samples>0&&le(N)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){const te=ne[ee];H.__webglColorRenderbuffer[ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);const de=r.convert(te.format,te.colorSpace),Ne=r.convert(te.type),O=T(te.internalFormat,de,Ne,te.normalized,te.colorSpace,N.isXRRenderTarget===!0),$=Ye(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,O,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ie(H.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),et(s.TEXTURE_CUBE_MAP,E);for(let ee=0;ee<6;ee++)if(E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)j(H.__webglFramebuffer[ee][te],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else j(H.__webglFramebuffer[ee],N,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ee=0,te=ne.length;ee<te;ee++){const de=ne[ee],Ne=n.get(de);let O=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,Ne.__webglTexture),et(O,de),j(H.__webglFramebuffer,N,de,s.COLOR_ATTACHMENT0+ee,O,0),M(de)&&y(O)}t.unbindTexture()}else{let ee=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ee=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),et(ee,E),E.mipmaps.length>0)for(let te=0;te<E.mipmaps.length;te++)j(H.__webglFramebuffer[te],N,E,s.COLOR_ATTACHMENT0,ee,te);else j(H.__webglFramebuffer,N,E,s.COLOR_ATTACHMENT0,ee,0);M(E)?y(ee):E.mipmaps.length>0&&s.texParameteri(ee,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&_e(N)}function U(N){const E=N.textures;for(let H=0,oe=E.length;H<oe;H++){const ne=E[H];if(M(ne)&&ne.mipmapsAutoUpdate===!0){const me=b(N),ve=n.get(ne).__webglTexture;t.bindTexture(me,ve),y(me),t.unbindTexture()}}}const tt=[];function De(N){if(N.samples>0){if(le(N)===!1){const E=N.textures,H=N.width,oe=N.height;let ne=s.COLOR_BUFFER_BIT;const me=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(N),ee=E.length>1;if(ee)for(let de=0;de<E.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let de=0;de<E.length;de++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),ee){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[de]);const Ne=n.get(E[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ne,0)}s.blitFramebuffer(0,0,H,oe,0,0,H,oe,ne,s.NEAREST),l===!0&&(tt.length=0,tt.push(s.COLOR_ATTACHMENT0+de),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&tt.push(me),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ee)for(let de=0;de<E.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,ve.__webglColorRenderbuffer[de]);const Ne=n.get(E[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,Ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const E=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ye(N){return Math.min(i.maxSamples,N.samples)}function le(N){const E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Dt(N){const E=o.render.frame;u.get(N)!==E&&(u.set(N,E),N.update())}function Ge(N,E){const H=N.colorSpace,oe=N.format,ne=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==Ln&&H!==Ci&&(dt.getTransfer(H)===Mt?(oe!==Kn||ne!==Rn)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",H)),E}function $e(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=J,this.getTextureUnits=ce,this.setTextureUnits=ge,this.setTexture2D=fe,this.setTexture2DArray=Le,this.setTexture3D=He,this.setTextureCube=Se,this.rebindTextures=pe,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=j,this.useMultisampledRTT=le,this.dispose=F}function yM(s,e){function t(n,i=Ci){let r;const o=dt.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===Eu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ru)return s.UNSIGNED_SHORT_5_5_5_1;if(n===jd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ep)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jd)return s.BYTE;if(n===Qd)return s.SHORT;if(n===no)return s.UNSIGNED_SHORT;if(n===Au)return s.INT;if(n===pi)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===mi)return s.HALF_FLOAT;if(n===tp)return s.ALPHA;if(n===np)return s.RGB;if(n===Kn)return s.RGBA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Ri)return s.DEPTH_STENCIL;if(n===Cu)return s.RED;if(n===Pu)return s.RED_INTEGER;if(n===gs)return s.RG;if(n===Lu)return s.RG_INTEGER;if(n===Iu)return s.RGBA_INTEGER;if(n===Pa||n===La||n===Ia||n===Na)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Rc||n===Cc||n===Pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Ic||n===Nc||n===Dc||n===Uc||n===za||n===Oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Ic)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dc)return r.COMPRESSED_R11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===kc||n===Bc||n===zc||n===Vc||n===Gc||n===Hc||n===Wc||n===qc||n===Xc||n===Yc||n===Kc||n===$c||n===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===Qc||n===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eu||n===tu||n===Va||n===nu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===eu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SM=`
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

}`;class bM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new yp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Sn({vertexShader:MM,fragmentShader:SM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class TM extends _s{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",m=new bM,g={},x=t.getContextAttributes();let M=null,y=null;const b=[],T=[],_=new re;let w=null,A=null;const S=new An;S.viewport=new mt;const R=new An;R.viewport=new mt;const C=[S,R],L=new yv;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=b[K];return fe===void 0&&(fe=new Al,b[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=b[K];return fe===void 0&&(fe=new Al,b[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=b[K];return fe===void 0&&(fe=new Al,b[K]=fe),fe.getHandSpace()};function V(K){const fe=T.indexOf(K.inputSource);if(fe===-1)return;const Le=b[fe];Le!==void 0&&(Le.update(K.inputSource,K.frame,c||o),Le.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Q);for(let K=0;K<b.length;K++){const fe=T[K];fe!==null&&(T[K]=null,b[K].disconnect(fe))}D=null,F=null,m.reset();for(const K in g)delete g[K];if(e.setRenderTarget(M),d=null,f=null,h=null,i=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),A!==null){const K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,He=null,Se=null;x.depth&&(Se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=x.stencil?Ri:Oi,He=x.stencil?or:pi);const We={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(We),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new hi(f.textureWidth,f.textureHeight,{format:Kn,type:Rn,depthTexture:new lr(f.textureWidth,f.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new hi(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let fe=0;fe<K.removed.length;fe++){const Le=K.removed[fe],He=T.indexOf(Le);He>=0&&(T[He]=null,b[He].disconnect(Le))}for(let fe=0;fe<K.added.length;fe++){const Le=K.added[fe];let He=T.indexOf(Le);if(He===-1){for(let We=0;We<b.length;We++)if(We>=T.length){T.push(Le),He=We;break}else if(T[We]===null){T[We]=Le,He=We;break}if(He===-1)break}const Se=b[He];Se&&Se.connect(Le)}}function G(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let fe=K.near,Le=K.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),L.near=R.near=S.near=fe,L.far=R.far=S.far=Le,(D!==L.near||F!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,F=L.far),L.layers.mask=K.layers.mask|6,S.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;const He=K.parent,Se=L.cameras;G(L,He);for(let We=0;We<Se.length;We++)G(Se[We],He);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),J(K,L,He)};function J(K,fe,Le){Le===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(Le.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ar*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return g[K]};let ce=null;function ge(K,fe){if(u=fe.getViewerPose(c||o),p=fe,u!==null){const Le=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let He=!1;Le.length!==L.cameras.length&&(L.cameras.length=0,He=!0);for(let Xe=0;Xe<Le.length;Xe++){const et=Le[Xe];let ft=null;if(d!==null)ft=d.getViewport(et);else{const xe=h.getViewSubImage(f,et);ft=xe.viewport,Xe===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let ie=C[Xe];ie===void 0&&(ie=new An,ie.layers.enable(Xe),ie.viewport=new mt,C[Xe]=ie),ie.matrix.fromArray(et.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(et.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ft.x,ft.y,ft.width,ft.height),Xe===0&&(L.matrix.copy(ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),He===!0&&L.cameras.push(ie)}const Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const Xe=h.getDepthInformation(Le[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,i.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let Xe=0;Xe<Le.length;Xe++){const et=Le[Xe].camera;if(et){let ft=g[et];ft||(ft=new yp,g[et]=ft);const ie=h.getCameraImage(et);ft.sourceTexture=ie}}}}for(let Le=0;Le<b.length;Le++){const He=T[Le],Se=b[Le];He!==null&&Se!==void 0&&Se.update(He,fe,c||o)}ce&&ce(K,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}const Pe=new qp;Pe.setAnimationLoop(ge),this.setAnimationLoop=function(K){ce=K},this.dispose=function(){}}}const wM=new Ve,nm=new nt;nm.set(-1,0,0,0,1,0,0,0,1);function AM(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,zp(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,x,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Yt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Yt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const x=e.get(g),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function EM(s,e,t,n){let i={},r={};function o(x,M){const y=M.program;n.uniformBlockBinding(x,y,i[x.id])}function a(x,M){let y=i[x.id];y===void 0&&(p(x),y=l(x),i[x.id]=y,x.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(x,b);const T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){const M=s.createBuffer(),y=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(x){const M=i[x.id],y=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,_=y.length;T<_;T++){const w=y[T];if(Array.isArray(w))for(let A=0,S=w.length;A<S;A++)u(w[A],T,A,b);else u(w,T,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,M,y,b){if(f(x,M,y,b)===!0){const T=x.__offset,_=x.value;if(Array.isArray(_)){let w=0;for(let A=0;A<_.length;A++){const S=_[A],R=v(S,!0);h(S,x.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function h(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function f(x,M,y,b){const T=x.value,_=M+"_"+y;if(Array.isArray(T)){b[_]===void 0&&(b[_]=[]);const w=b[_];let A=!1;for(let S=0;S<T.length;S++)d(T[S],w,S)===!0&&(A=!0);return A}return d(T,b,_)}function d(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{const b=M[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){const M=x.uniforms;let y=0;const b=16;for(let _=0,w=M.length;_<w;_++){const A=Array.isArray(M[_])?M[_]:[M[_]];for(let S=0,R=A.length;S<R;S++){const C=A[S],L=Array.isArray(C.value)?C.value:[C.value],D=Array.isArray(M[_])||Array.isArray(C.value);let F=y;for(let z=0,Q=L.length;z<Q;z++){const G=L[z],J=v(G,D),ce=y%b,ge=ce%J.boundary,Pe=ce+ge;y+=ge,Pe!==0&&b-Pe<J.storage&&(y+=b-Pe),z===0&&(F=y),y+=J.storage}const V=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new V((y-F)/Float32Array.BYTES_PER_ELEMENT),C.__offset=F}}const T=y%b;return T>0&&(y+=b-T),x.__size=y,x.__cache={},this}function v(x,M){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){const M=x.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(const x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:o,update:a,dispose:g}}const RM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let si=null;function CM(){return si===null&&(si=new Bu(RM,16,16,gs,mi),si.name="DFG_LUT",si.minFilter=Jt,si.magFilter=Jt,si.wrapS=ci,si.wrapT=ci,si.generateMipmaps=!1,si.needsUpdate=!0),si}class IT{constructor(e={}){const{canvas:t=y0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=d,m=new Set([Iu,Lu,Pu]),g=new Set([Rn,pi,no,or,Eu,Ru]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,T=null;const _=[],w=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let R=!1,C=null,L=null,D=null,F=null;this._outputColorSpace=Pt;let V=0,z=0,Q=null,G=-1,J=null;const ce=new mt,ge=new mt;let Pe=null;const K=new Ue(0);let fe=0,Le=t.width,He=t.height,Se=1,We=null,yt=null;const Xe=new mt(0,0,Le,He),et=new mt(0,0,Le,He);let ft=!1;const ie=new uo,xe=new zu;let q=!1,ue=!1;const j=new Ve,Ie=new I,ye=new mt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function Ae(){return Q===null?Se:1}let U=n;function tt(P,k){return t.getContext(P,k)}let De,Ye,le,Dt,Ge,$e,N,E,H,oe,ne,me,ve,ee,te,de,Ne,O,$,se,he,Me,we;try{const P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xo}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),U===null){const k="webgl2";if(U=tt(k,P),U===null)throw tt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(P){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ze("WebGLRenderer: "+P.message),P}function Je(){De=new Ny(U),De.init(),he=new yM(U,De),Ye=new Sy(U,De,e,he),le=new xM(U,De),Ye.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),L=U.createFramebuffer(),D=U.createFramebuffer(),F=U.createFramebuffer(),Dt=new Oy(U),Ge=new sM,$e=new _M(U,De,le,Ge,Ye,he,Dt),N=new Iy(S),E=new Dv(U),Me=new yy(U,E),H=new Dy(U,E,Dt,Me),oe=new ky(U,H,E,Me,Dt),O=new Fy(U,Ye,$e),te=new by(Ge),ne=new iM(S,N,De,Ye,Me,te),me=new AM(S,Ge),ve=new oM,ee=new fM(De),Ne=new _y(S,N,le,oe,p,l),de=new vM(S,oe,Ye),we=new EM(U,Dt,Ye,le),$=new My(U,De,Dt),se=new Uy(U,De,Dt),Dt.programs=ne.programs,S.capabilities=Ye,S.extensions=De,S.properties=Ge,S.renderLists=ve,S.shadowMap=de,S.state=le,S.info=Dt}v!==Rn&&(A=new zy(v,t.width,t.height,a,i,r));const ae=new TM(S,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=De.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=De.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(P){P===void 0||P===Se||(Se=P,this.setSize(Le,He,!1))},this.getSize=function(P){return P.set(Le,He)},this.setSize=function(P,k,Z=!0){if(ae.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=P,He=k,t.width=Math.floor(P*Se),t.height=Math.floor(k*Se),Z===!0&&(t.style.width=P+"px",t.style.height=k+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,k)},this.getDrawingBufferSize=function(P){return P.set(Le*Se,He*Se).floor()},this.setDrawingBufferSize=function(P,k,Z){Le=P,He=k,Se=Z,t.width=Math.floor(P*Z),t.height=Math.floor(k*Z),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,k)},this.setEffects=function(P){if(v===Rn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let k=0;k<P.length;k++)if(P[k].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ce)},this.getViewport=function(P){return P.copy(Xe)},this.setViewport=function(P,k,Z,W){P.isVector4?Xe.set(P.x,P.y,P.z,P.w):Xe.set(P,k,Z,W),le.viewport(ce.copy(Xe).multiplyScalar(Ae()).round())},this.getScissor=function(P){return P.copy(et)},this.setScissor=function(P,k,Z,W){P.isVector4?et.set(P.x,P.y,P.z,P.w):et.set(P,k,Z,W),le.scissor(ge.copy(et).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(P){le.setScissorTest(ft=P)},this.setOpaqueSort=function(P){We=P},this.setTransparentSort=function(P){yt=P},this.getClearColor=function(P){return P.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(P=!0,k=!0,Z=!0){let W=0;if(P){let X=!1;if(Q!==null){const be=Q.texture.format;X=m.has(be)}if(X){const be=Q.texture.type,Oe=g.has(be),Te=Ne.getClearColor(),Ce=Ne.getClearAlpha(),Ke=Te.r,Qe=Te.g,pt=Te.b;Oe?(x[0]=Ke,x[1]=Qe,x[2]=pt,x[3]=Ce,U.clearBufferuiv(U.COLOR,0,x)):(M[0]=Ke,M[1]=Qe,M[2]=pt,M[3]=Ce,U.clearBufferiv(U.COLOR,0,M))}else W|=U.COLOR_BUFFER_BIT}k&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),A!==null&&A.dispose(),Ne.dispose(),ve.dispose(),ee.dispose(),$e.dispose(),Ge.dispose(),N.dispose(),oe.dispose(),H.dispose(),Me.dispose(),we.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ch),ae.removeEventListener("sessionend",uh),ji.stop()};function ot(P){P.preventDefault(),Ha("WebGLRenderer: Context Lost."),R=!0}function ze(){Ha("WebGLRenderer: Context Restored."),R=!1;const P=Dt.autoReset,k=de.enabled,Z=de.autoUpdate,W=de.needsUpdate,X=de.type;Je(),Dt.autoReset=P,de.enabled=k,de.autoUpdate=Z,de.needsUpdate=W,de.type=X}function Ee(P){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function lt(P){const k=P.target;k.removeEventListener("dispose",lt),Wt(k)}function Wt(P){kn(P),Ge.remove(P)}function kn(P){const k=Ge.get(P).programs;k!==void 0&&(k.forEach(function(Z){ne.releaseProgram(Z)}),(P.isShaderMaterial||P.isNodeMaterial)&&ne.releaseShaderCache(P))}this.renderBufferDirect=function(P,k,Z,W,X,be){k===null&&(k=_e);const Oe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Te=Dm(P,k,Z,W,X);le.setMaterial(W,Oe);let Ce=Z.index,Ke=1;if(W.wireframe===!0){if(Ce=H.getWireframeAttribute(Z),Ce===void 0)return;Ke=2}const Qe=Z.drawRange,pt=Z.attributes.position;let Be=Qe.start*Ke,ht=(Qe.start+Qe.count)*Ke;be!==null&&(Be=Math.max(Be,be.start*Ke),ht=Math.min(ht,(be.start+be.count)*Ke)),Ce!==null?(Be=Math.max(Be,0),ht=Math.min(ht,Ce.count)):pt!=null&&(Be=Math.max(Be,0),ht=Math.min(ht,pt.count));const Bt=ht-Be;if(Bt<0||Bt===1/0)return;Me.setup(X,W,Te,Z,Ce);let Lt,Rt=$;if(Ce!==null&&(Lt=E.get(Ce),Rt=se,Rt.setIndex(Lt)),X.isMesh)W.wireframe===!0?(le.setLineWidth(W.wireframeLinewidth*Ae()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(X.isLine){let ln=W.linewidth;ln===void 0&&(ln=1),le.setLineWidth(ln*Ae()),X.isLineSegments?Rt.setMode(U.LINES):X.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else X.isPoints?Rt.setMode(U.POINTS):X.isSprite&&Rt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Rt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ln=X._multiDrawStarts,Fe=X._multiDrawCounts,pn=X._multiDrawCount,vt=Ce?E.get(Ce).bytesPerElement:1,es=Ge.get(W).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)es.setValue(U,"_gl_DrawID",cn),Rt.render(ln[cn]/vt,Fe[cn])}else if(X.isInstancedMesh)Rt.renderInstances(Be,Bt,X.count);else if(Z.isInstancedBufferGeometry){const ln=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Fe=Math.min(Z.instanceCount,ln);Rt.renderInstances(Be,Bt,Fe)}else Rt.render(Be,Bt)};function lh(P,k,Z,W){C!==null&&P.isNodeMaterial&&C.setObject(W,P),q===!0&&te.setState(P,Z,!1),P.transparent===!0&&P.side===En&&P.forceSinglePass===!1?(P.side=Yt,P.needsUpdate=!0,xr(P,k,W),P.side=di,P.needsUpdate=!0,xr(P,k,W),P.side=En):xr(P,k,W)}this.compile=function(P,k,Z=null){Z===null&&(Z=P),C!==null&&C.renderStart(P,k,Z),T=ee.get(Z),T.init(k),w.push(T),Z.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),P!==Z&&P.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),ue=this.localClippingEnabled,q=te.init(this.clippingPlanes,ue),q===!0&&te.setGlobalState(this.clippingPlanes,k),C!==null&&de.render(T.state.shadowsArray,Z,k);const W=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const be=X.material;if(be)if(Array.isArray(be))for(let Oe=0;Oe<be.length;Oe++){const Te=be[Oe];lh(Te,Z,k,X),W.add(Te)}else lh(be,Z,k,X),W.add(be)}),T=w.pop(),C!==null&&C.renderEnd(),W},this.compileAsync=function(P,k,Z=null){const W=this.compile(P,k,Z);return new Promise(X=>{function be(){if(W.forEach(function(Oe){const Ce=Ge.get(Oe).currentProgram;(Ce===void 0||Ce.isReady())&&W.delete(Oe)}),W.size===0){X(P);return}setTimeout(be,10)}De.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ml=null;function Im(P){ml&&ml(P)}function ch(){ji.stop()}function uh(){ji.start()}const ji=new qp;ji.setAnimationLoop(Im),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(P){ml=P,ae.setAnimationLoop(P),P===null?ji.stop():ji.start()},ae.addEventListener("sessionstart",ch),ae.addEventListener("sessionend",uh),this.render=function(P,k){if(k!==void 0&&k.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(P,k);const Z=ae.enabled===!0&&ae.isPresenting===!0,W=A!==null&&(Q===null||Z)&&A.begin(S,Q);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(S,P,k,Q),T=ee.get(P,w.length),T.init(k),T.state.textureUnits=$e.getTextureUnits(),w.push(T),j.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?xe.setFromArrayCamera(k):ie.setFromProjectionMatrix(j,$n,k.reversedDepth),ue=this.localClippingEnabled,q=te.init(this.clippingPlanes,ue),b=ve.get(P,_.length),b.init(),_.push(b),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Oe=S.xr.getDepthSensingMesh();Oe!==null&&gl(Oe,k,-1/0,S.sortObjects)}gl(P,k,0,S.sortObjects),b.finish(),C!==null&&C.updateLights(T.state.lightsArray),S.sortObjects===!0&&b.sort(We,yt),pe=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,pe&&Ne.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),q===!0&&te.beginShadows();const X=T.state.shadowsArray;if(de.render(X,P,k),q===!0&&te.endShadows(),(W&&A.hasRenderPass())===!1){const Oe=b.opaque,Te=b.transmissive;if(T.setupLights(),k.isArrayCamera){const Ce=k.cameras;if(Te.length>0)for(let Ke=0,Qe=Ce.length;Ke<Qe;Ke++){const pt=Ce[Ke];fh(Oe,Te,P,pt)}pe&&Ne.render(P);for(let Ke=0,Qe=Ce.length;Ke<Qe;Ke++){const pt=Ce[Ke];hh(b,P,pt,pt.viewport)}}else Te.length>0&&fh(Oe,Te,P,k),pe&&Ne.render(P),hh(b,P,k)}Q!==null&&z===0&&($e.updateMultisampleRenderTarget(Q),$e.updateRenderTargetMipmap(Q)),W&&A.end(S),P.isScene===!0&&P.onAfterRender(S,P,k),Me.resetDefaultState(),G=-1,J=null,w.pop(),w.length>0?(T=w[w.length-1],$e.setTextureUnits(T.state.textureUnits),q===!0&&te.setGlobalState(S.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,C!==null&&C.renderEnd()};function gl(P,k,Z,W){if(P.visible===!1)return;if(P.layers.test(k.layers)){if(P.isGroup)Z=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(k);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){const Oe=k.isArrayCamera?xe:ie;if(!P.frustumCulled||P.intersectsFrustum(Oe)){W&&ye.setFromMatrixPosition(P.matrixWorld).applyMatrix4(j);const Te=oe.update(P),Ce=P.material;Ce.visible&&b.push(P,Te,Ce,Z,ye.z,null,k)}}else if(P.isMesh||P.isLine||P.isPoints){const Oe=k.isArrayCamera?xe:ie;if(!P.frustumCulled||P.intersectsFrustum(Oe)){const Te=oe.update(P),Ce=P.material;if(W&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ye.copy(P.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ye.copy(Te.boundingSphere.center)),ye.applyMatrix4(P.matrixWorld).applyMatrix4(j)),Array.isArray(Ce)){const Ke=Te.groups;for(let Qe=0,pt=Ke.length;Qe<pt;Qe++){const Be=Ke[Qe],ht=Ce[Be.materialIndex];ht&&ht.visible&&b.push(P,Te,ht,Z,ye.z,Be,k)}}else Ce.visible&&b.push(P,Te,Ce,Z,ye.z,null,k)}}}const be=P.children;for(let Oe=0,Te=be.length;Oe<Te;Oe++)gl(be[Oe],k,Z,W)}function hh(P,k,Z,W){const{opaque:X,transmissive:be,transparent:Oe}=P;T.setupLightsView(Z),q===!0&&te.setGlobalState(S.clippingPlanes,Z),W&&le.viewport(ce.copy(W)),X.length>0&&So(X,k,Z),be.length>0&&So(be,k,Z),Oe.length>0&&So(Oe,k,Z),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function fh(P,k,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){const Be=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new hi(1,1,{generateMipmaps:!0,type:Be?mi:Rn,minFilter:Qi,samples:Math.max(4,Ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const be=T.state.transmissionRenderTarget[W.id],Oe=W.viewport||ce;be.setSize(Oe.z*S.transmissionResolutionScale,Oe.w*S.transmissionResolutionScale);const Te=S.getRenderTarget(),Ce=S.getActiveCubeFace(),Ke=S.getActiveMipmapLevel();S.setRenderTarget(be),S.getClearColor(K),fe=S.getClearAlpha(),fe<1&&S.setClearColor(16777215,.5),S.clear(),pe&&Ne.render(Z);const Qe=S.toneMapping;S.toneMapping=Di;const pt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),q===!0&&te.setGlobalState(S.clippingPlanes,W),So(P,Z,W),$e.updateMultisampleRenderTarget(be),$e.updateRenderTargetMipmap(be),De.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ht=0,Bt=k.length;ht<Bt;ht++){const Lt=k[ht],{object:Rt,geometry:ln,material:Fe,group:pn}=Lt;if(Fe.side===En&&Rt.layers.test(W.layers)){const vt=Fe.side;Fe.side=Yt,Fe.needsUpdate=!0,dh(Rt,Z,W,ln,Fe,pn),Fe.side=vt,Fe.needsUpdate=!0,Be=!0}}Be===!0&&($e.updateMultisampleRenderTarget(be),$e.updateRenderTargetMipmap(be))}S.setRenderTarget(Te,Ce,Ke),S.setClearColor(K,fe),pt!==void 0&&(W.viewport=pt),S.toneMapping=Qe}function So(P,k,Z){const W=k.isScene===!0?k.overrideMaterial:null;for(let X=0,be=P.length;X<be;X++){const Oe=P[X],{object:Te,geometry:Ce,group:Ke}=Oe;let Qe=Oe.material;Qe.allowOverride===!0&&W!==null&&(Qe=W),Te.layers.test(Z.layers)&&dh(Te,k,Z,Ce,Qe,Ke)}}function dh(P,k,Z,W,X,be){C!==null&&X.isNodeMaterial&&C.setObject(P,X),P.onBeforeRender(S,k,Z,W,X,be),P.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(S,k,Z,W,P,be),X.transparent===!0&&X.side===En&&X.forceSinglePass===!1?(X.side=Yt,X.needsUpdate=!0,S.renderBufferDirect(Z,k,W,X,P,be),X.side=di,X.needsUpdate=!0,S.renderBufferDirect(Z,k,W,X,P,be),X.side=En):S.renderBufferDirect(Z,k,W,X,P,be),P.onAfterRender(S,k,Z,W,X,be)}function ph(P){let k=0;for(const Z of P)Z.texture!==null&&k++;return k}function xr(P,k,Z){k.isScene!==!0&&(k=_e);const W=Ge.get(P),X=T.state.lights,be=T.state.shadowsArray,Oe=X.state.version,Te=ne.getParameters(P,X.state,be,k,Z,T.state.lightProbeGridArray),Ce=ne.getProgramCacheKey(Te);let Ke=W.programs;W.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;const Qe=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;W.envMap=N.get(P.envMap||W.environment,Qe),W.envMapRotation=W.environment!==null&&P.envMap===null?k.environmentRotation:P.envMapRotation,Ke===void 0&&(P.addEventListener("dispose",lt),Ke=new Map,W.programs=Ke,W.programVariants=new Map);let pt=Ke.get(Ce);if(pt!==void 0){if(W.currentProgram===pt&&W.lightsStateVersion===Oe)return gh(P,Te),pt}else Te.uniforms=ne.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,Z,Te),P.onBeforeCompile(Te,S),pt=ne.acquireProgram(Te,Ce),Ke.set(Ce,pt),W.uniforms=Te.uniforms;const Be=W.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Be.clippingPlanes=te.uniform),gh(P,Te),W.needsLights=Om(P),W.lightsStateVersion=Oe,W.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.sunLights.value=X.state.sun,Be.sunLightShadows.value=X.state.sunShadow,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.sunShadowMatrix.value=X.state.sunShadowMatrix,Be.sunShadowCascade.value=X.state.sunShadowCascade,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=ph(T.state.lightProbeGridArray),W.currentProgram=pt,W.uniformsList=null,pt}function Nm(P,k,Z,W,X){const be=Ge.get(P),Oe=be.currentProgram.id+","+W+","+X;let Te=be.programVariants.get(Oe);return Te===void 0?(Te=xr(P,k,Z),be.programVariants.set(Oe,Te)):(be.currentProgram=Te,be.uniformsList=null,be.outputColorSpace=W,be.toneMapping=X),Te}function mh(P){if(P.uniformsList===null){const k=P.currentProgram.getUniforms();P.uniformsList=Da.seqWithValue(k.seq,P.uniforms)}return P.uniformsList}function gh(P,k){const Z=Ge.get(P);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Dm(P,k,Z,W,X){k.isScene!==!0&&(k=_e),$e.resetTextureUnits();const be=k.fog,Oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,Te=Q===null?S.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:dt.workingColorSpace,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ke=N.get(W.envMap||Oe,Ce),Qe=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pt=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!Z.morphAttributes.position,ht=!!Z.morphAttributes.normal,Bt=!!Z.morphAttributes.color;let Lt=Di;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Lt=S.toneMapping);const Rt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ln=Rt!==void 0?Rt.length:0,Fe=Ge.get(W),pn=T.state.lights;if(q===!0&&(ue===!0||P!==J)){const Nt=P===J&&W.id===G;te.setState(W,P,Nt)}let vt=!1,es=!1;W.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==pn.state.version||X.isBatchedMesh&&Fe.batching===!1||!X.isBatchedMesh&&Fe.batching===!0||X.isBatchedMesh&&Fe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Fe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Fe.instancing===!1||!X.isInstancedMesh&&Fe.instancing===!0||X.isSkinnedMesh&&Fe.skinning===!1||!X.isSkinnedMesh&&Fe.skinning===!0||X.isInstancedMesh&&Fe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Fe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Fe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Fe.instancingMorph===!1&&X.morphTexture!==null||Fe.envMap!==Ke||W.fog===!0&&Fe.fog!==be||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==te.numPlanes||Fe.numIntersection!==te.numIntersection)||Fe.vertexAlphas!==Qe||Fe.vertexTangents!==pt||Fe.morphTargets!==Be||Fe.morphNormals!==ht||Fe.morphColors!==Bt||Fe.morphTargetsCount!==ln||Fe.numLightProbeGrids!==ph(T.state.lightProbeGridArray)?vt=!0:(Fe.outputColorSpace!==Te||Fe.toneMapping!==Lt)&&(es=!0):(vt=!0,Fe.__version=W.version);let cn=Fe.currentProgram;(vt===!0||es===!0)&&(cn=es===!0?Nm(W,k,X,Te,Lt):xr(W,k,X),C&&W.isNodeMaterial&&C.onUpdateProgram(W,cn,Fe));let bo=!1,zi=!1,ts=!1;const gt=cn.getUniforms(),nn=Fe.uniforms;if(le.useProgram(cn.program)&&(bo=!0,zi=!0,ts=!0),W.id!==G&&(G=W.id,zi=!0),bo||J!==P){le.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),gt.setValue(U,"projectionMatrix",P.projectionMatrix),gt.setValue(U,"viewMatrix",P.matrixWorldInverse);const $t=gt.map.cameraPosition;$t!==void 0&&$t.setValue(U,Ie.setFromMatrixPosition(P.matrixWorld)),Ye.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&gt.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),J!==P&&(J=P,zi=!0,ts=!0)}if(Fe.needsLights&&(pn.state.sunShadowMap.length>0&&gt.setValue(U,"sunShadowMap",pn.state.sunShadowMap,$e),pn.state.directionalShadowMap.length>0&&gt.setValue(U,"directionalShadowMap",pn.state.directionalShadowMap,$e),pn.state.spotShadowMap.length>0&&gt.setValue(U,"spotShadowMap",pn.state.spotShadowMap,$e),pn.state.pointShadowMap.length>0&&gt.setValue(U,"pointShadowMap",pn.state.pointShadowMap,$e)),X.isSkinnedMesh){gt.setOptional(U,X,"bindMatrix"),gt.setOptional(U,X,"bindMatrixInverse");const Nt=X.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),gt.setValue(U,"boneTexture",Nt.boneTexture,$e))}X.isBatchedMesh&&(gt.setOptional(U,X,"batchingTexture"),gt.setValue(U,"batchingTexture",X._matricesTexture,$e),gt.setOptional(U,X,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",X._indirectTexture,$e),gt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",X._colorsTexture,$e));const Bn=Z.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&O.update(X,Z,cn),(zi||Fe.receiveShadow!==X.receiveShadow)&&(Fe.receiveShadow=X.receiveShadow,gt.setValue(U,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(nn.envMapIntensity.value=k.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=CM()),zi){if(gt.setValue(U,"toneMappingExposure",S.toneMappingExposure),Fe.needsLights&&Um(nn,ts),be&&W.fog===!0&&me.refreshFogUniforms(nn,be),me.refreshMaterialUniforms(nn,W,Se,He,T.state.transmissionRenderTarget[P.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Nt=y;let $t=0;for(const ti of T.state.lightProbeGridArray)ti.texture!==null&&(Nt.textures[$t]=ti.texture,Nt.min[$t]=ti.boundingBox.min,Nt.max[$t]=ti.boundingBox.max,Nt.resolution[$t]=ti.resolution,Nt.intensity[$t]=ti.intensity,$t++);for(const ti in Nt)Nt[ti].length=$t;nn.probesSH.value=Nt.textures,nn.probesMin.value=Nt.min,nn.probesMax.value=Nt.max,nn.probesResolution.value=Nt.resolution,nn.probesIntensity.value=Nt.intensity}Da.upload(U,mh(Fe),nn,$e)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Da.upload(U,mh(Fe),nn,$e),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&gt.setValue(U,"center",X.center),gt.setValue(U,"modelViewMatrix",X.modelViewMatrix),gt.setValue(U,"normalMatrix",X.normalMatrix),gt.setValue(U,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const Nt=W.uniformsGroups;for(let $t=0,ti=Nt.length;$t<ti;$t++){const xh=Nt[$t];we.update(xh,cn),we.bind(xh,cn)}}return cn}function Um(P,k){P.ambientLightColor.needsUpdate=k,P.sunLights.needsUpdate=k,P.sunLightShadows.needsUpdate=k,P.directionalLights.needsUpdate=k,P.directionalLightShadows.needsUpdate=k,P.pointLights.needsUpdate=k,P.pointLightShadows.needsUpdate=k,P.spotLights.needsUpdate=k,P.spotLightShadows.needsUpdate=k,P.rectAreaLights.needsUpdate=k,P.hemisphereLights.needsUpdate=k}function Om(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(P,k,Z){const W=Ge.get(P);W.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ge.get(P.texture).__webglTexture=k,Ge.get(P.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,k){const Z=Ge.get(P);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(P,k=0,Z=0){Q=P,V=k,z=Z;let W=null,X=!1,be=!1;if(P){const Te=Ge.get(P);if(Te.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(U.FRAMEBUFFER,Te.__webglFramebuffer),ce.copy(P.viewport),ge.copy(P.scissor),Pe=P.scissorTest,le.viewport(ce),le.scissor(ge),le.setScissorTest(Pe),G=-1;return}else if(Te.__webglFramebuffer===void 0)$e.setupRenderTarget(P);else if(Te.__hasExternalTextures)$e.rebindTextures(P,Ge.get(P.texture).__webglTexture,Ge.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Qe=P.depthTexture;if(Te.__boundDepthTexture!==Qe){if(Qe!==null&&Ge.has(Qe)&&(P.width!==Qe.image.width||P.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(P)}}const Ce=P.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(be=!0);const Ke=Ge.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ke[k])?W=Ke[k][Z]:W=Ke[k],X=!0):P.samples>0&&$e.useMultisampledRTT(P)===!1?W=Ge.get(P).__webglMultisampledFramebuffer:Array.isArray(Ke)?W=Ke[Z]:W=Ke,ce.copy(P.viewport),ge.copy(P.scissor),Pe=P.scissorTest}else ce.copy(Xe).multiplyScalar(Se).round(),ge.copy(et).multiplyScalar(Se).round(),Pe=ft;if(Z!==0&&(W=L),le.bindFramebuffer(U.FRAMEBUFFER,W)&&le.drawBuffers(P,W),le.viewport(ce),le.scissor(ge),le.setScissorTest(Pe),X){const Te=Ge.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Te.__webglTexture,Z)}else if(be){const Te=k;for(let Ce=0;Ce<P.textures.length;Ce++){const Ke=Ge.get(P.textures[Ce]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ce,Ke.__webglTexture,Z,Te)}}else if(P!==null&&Z!==0){const Te=Ge.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Te.__webglTexture,Z)}G=-1};function vh(P){const k=Ge.get(P);return(k.__readFormat!==P.format||k.__readType!==P.type)&&(k.__readFormat=P.format,k.__readType=P.type,k.__formatReadable=Ye.textureFormatReadable(P.format),k.__typeReadable=Ye.textureTypeReadable(P.type)),k}this.readRenderTargetPixels=function(P,k,Z,W,X,be,Oe,Te=0){if(!(P&&P.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ge.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){const Ke=le.getBoundFramebuffer(U.READ_FRAMEBUFFER);le.bindFramebuffer(U.READ_FRAMEBUFFER,Ce);try{const Qe=P.textures[Te],pt=Qe.format,Be=Qe.type;P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Te);const ht=vh(Qe);if(ht.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=P.width-W&&Z>=0&&Z<=P.height-X&&U.readPixels(k,Z,W,X,he.convert(pt),he.convert(Be),be)}finally{le.bindFramebuffer(U.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(P,k,Z,W,X,be,Oe,Te=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ge.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(k>=0&&k<=P.width-W&&Z>=0&&Z<=P.height-X){const Ke=le.getBoundFramebuffer(U.READ_FRAMEBUFFER);le.bindFramebuffer(U.READ_FRAMEBUFFER,Ce);const Qe=P.textures[Te],pt=Qe.format,Be=Qe.type;P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Te);const ht=vh(Qe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.bufferData(U.PIXEL_PACK_BUFFER,be.byteLength,U.STREAM_READ),U.readPixels(k,Z,W,X,he.convert(pt),he.convert(Be),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(U.READ_FRAMEBUFFER,Ke);const Lt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await M0(U,Lt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,be),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Bt),U.deleteSync(Lt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,k=null,Z=0){const W=Math.pow(2,-Z),X=Math.floor(P.image.width*W),be=Math.floor(P.image.height*W),Oe=k!==null?k.x:0,Te=k!==null?k.y:0;$e.setTexture2D(P,0),le.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,Oe,Te,X,be),le.unbindTexture()},this.copyTextureToTexture=function(P,k,Z=null,W=null,X=0,be=0){let Oe,Te,Ce,Ke,Qe,pt,Be,ht,Bt;const Lt=P.isCompressedTexture?P.mipmaps[be]:P.image;if(Z!==null)Oe=Z.max.x-Z.min.x,Te=Z.max.y-Z.min.y,Ce=Z.isBox3?Z.max.z-Z.min.z:1,Ke=Z.min.x,Qe=Z.min.y,pt=Z.isBox3?Z.min.z:0;else{const gt=Math.pow(2,-X);Oe=Math.floor(P.width*gt),Te=Math.floor(P.height*gt),P.isDataArrayTexture?Ce=Lt.depth:P.isData3DTexture?Ce=Math.floor(Lt.depth*gt):Ce=1,Ke=0,Qe=0,pt=0}W!==null?(Be=W.x,ht=W.y,Bt=W.z):(Be=0,ht=0,Bt=0);const Rt=he.convert(k.format),ln=he.convert(k.type);let Fe;k.isData3DTexture?($e.setTexture3D(k,0),Fe=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($e.setTexture2DArray(k,0),Fe=U.TEXTURE_2D_ARRAY):($e.setTexture2D(k,0),Fe=U.TEXTURE_2D),le.activeTexture(U.TEXTURE0),le.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),le.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),le.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const pn=le.getParameter(U.UNPACK_ROW_LENGTH),vt=le.getParameter(U.UNPACK_IMAGE_HEIGHT),es=le.getParameter(U.UNPACK_SKIP_PIXELS),cn=le.getParameter(U.UNPACK_SKIP_ROWS),bo=le.getParameter(U.UNPACK_SKIP_IMAGES);le.pixelStorei(U.UNPACK_ROW_LENGTH,Lt.width),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Lt.height),le.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),le.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),le.pixelStorei(U.UNPACK_SKIP_IMAGES,pt);const zi=P.isDataArrayTexture||P.isData3DTexture,ts=k.isDataArrayTexture||k.isData3DTexture;if(P.isDepthTexture){const gt=Ge.get(P),nn=Ge.get(k),Bn=Ge.get(gt.__renderTarget),Nt=Ge.get(nn.__renderTarget);le.bindFramebuffer(U.READ_FRAMEBUFFER,Bn.__webglFramebuffer),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let $t=0;$t<Ce;$t++)zi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(P).__webglTexture,X,pt+$t),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(k).__webglTexture,be,Bt+$t)),U.blitFramebuffer(Ke,Qe,Ke+Oe,Qe+Te,Be,ht,Be+Oe,ht+Te,U.DEPTH_BUFFER_BIT,U.NEAREST);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Ge.has(P)){const gt=Ge.get(P),nn=Ge.get(k);le.bindFramebuffer(U.READ_FRAMEBUFFER,D),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,F);for(let Bn=0;Bn<Ce;Bn++)zi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.__webglTexture,X,pt+Bn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,X),ts?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nn.__webglTexture,be,Bt+Bn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nn.__webglTexture,be),X!==0?U.blitFramebuffer(Ke,Qe,Ke+Oe,Qe+Te,Be,ht,Be+Oe,ht+Te,U.COLOR_BUFFER_BIT,U.NEAREST):ts?U.copyTexSubImage3D(Fe,be,Be,ht,Bt+Bn,Ke,Qe,Oe,Te):U.copyTexSubImage2D(Fe,be,Be,ht,Ke,Qe,Oe,Te);le.bindFramebuffer(U.READ_FRAMEBUFFER,null),le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ts?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Fe,be,Be,ht,Bt,Oe,Te,Ce,Rt,ln,Lt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Fe,be,Be,ht,Bt,Lt.width,Lt.height,Ce,Rt,Lt.data):U.texSubImage3D(Fe,be,Be,ht,Bt,Oe,Te,Ce,Rt,ln,Lt):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,be,Be,ht,Oe,Te,Rt,ln,Lt.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,be,Be,ht,Lt.width,Lt.height,Rt,Lt.data):U.texSubImage2D(U.TEXTURE_2D,be,Be,ht,Oe,Te,Rt,ln,Lt);le.pixelStorei(U.UNPACK_ROW_LENGTH,pn),le.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),le.pixelStorei(U.UNPACK_SKIP_PIXELS,es),le.pixelStorei(U.UNPACK_SKIP_ROWS,cn),le.pixelStorei(U.UNPACK_SKIP_IMAGES,bo),be===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&U.generateMipmap(Fe),le.unbindTexture()},this.initRenderTarget=function(P){Ge.get(P).__webglFramebuffer===void 0&&$e.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?$e.setTextureCube(P,0):P.isData3DTexture?$e.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?$e.setTexture2DArray(P,0):$e.setTexture2D(P,0),le.unbindTexture()},this.resetState=function(){V=0,z=0,Q=null,le.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const Ir=new I;function Nn(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ir.copy(e),Ir[n]=0,Ir.normalize();const c=.5*o/(o+a),u=1-Ir.angleTo(s)/l;return Math.sign(Ir[t])===1?u*c:a/(o+a)+c+c*(1-u)}class ju extends fi{constructor(e=1,t=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new I,c=new I,u=new I(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,v=new I,m=.5/o;for(let g=0,x=0;g<h.length;g+=3,x+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[x+0]=Nn(v,c,"z","y",r,n),d[x+1]=1-Nn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[x+0]=1-Nn(v,c,"z","y",r,n),d[x+1]=1-Nn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[x+0]=1-Nn(v,c,"x","z",r,e),d[x+1]=Nn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[x+0]=1-Nn(v,c,"x","z",r,e),d[x+1]=1-Nn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[x+0]=1-Nn(v,c,"x","y",r,e),d[x+1]=1-Nn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[x+0]=Nn(v,c,"x","y",r,e),d[x+1]=1-Nn(v,c,"y","x",r,t);break}}static fromJSON(e){return new ju(e.width,e.height,e.depth,e.segments,e.radius)}}function cu(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Et;l.morphTargetsRelative=a;let c=0;for(let u=0;u<s.length;++u){const h=s[u];let f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const h=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=s[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=jf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const p=jf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function jf(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=u.isInterleavedBufferAttribute?yn:u.gpuType;if(i===-1&&(i=h),i!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Ot(o,t,n);let l=0;for(let c=0;c<s.length;++c){const u=s[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){const v=u.getComponent(f,p);a.setComponent(f+h,p,v)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}const PM=new Float64Array(1);new Int32Array(PM.buffer);function ed(s,e){if(e===l0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===iu||e===ip){let t=s.getIndex();if(t===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===iu)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const LM=""+new URL("Driver-BgFVSzgs.bin",import.meta.url).href,IM=""+new URL("Carry-DxSJujXV.bin",import.meta.url).href,St=I,NM=new Ve().makeRotationX(Math.PI/2),jl=[{proximal:33.7,middle:24.75,hinge:[-4.52,-10.16,-6.54]},{proximal:33.4,middle:24.54,hinge:[-4.8,-11.1,-6.86]},{proximal:32.8,middle:24.31,hinge:[-5.16,-10.75,-7.53]},{proximal:31.1,middle:20.65,hinge:[-4,-11.1,-5.91]},{proximal:27,middle:20,hinge:[8.6,.43,-2.29]}],hr={};let la,ec;async function td(s){const e=await fetch(s);if(!e.ok)throw Error(`Hand mesh ${s}: HTTP ${e.status}`);return new Uint8Array(await e.arrayBuffer())}function NT(s=!0){return la??=td(IM).then(e=>{hr.carry=e},e=>{throw la=void 0,e}),s?(ec??=td(LM).then(e=>{hr.driver=e},e=>{throw ec=void 0,e}),Promise.all([la,ec]).then(()=>{})):la}const DT=(s=!0)=>!!hr.carry&&(!s||!!hr.driver);function DM(s){if(!s)throw Error("Hand meshes are not loaded; await loadHandMeshes() first");const[e,t]=new Uint32Array(s.buffer,s.byteOffset,2);if(8+36*e+t*2!==s.length)throw Error("Invalid hand mesh");const n=new Et,i=new DataView(s.buffer,s.byteOffset,s.byteLength);function r(o,a,l){const c=new Float32Array(e*a);for(let u=0;u<e;u++)for(let h=0;h<a;h++)c[u*a+h]=l(8+36*u,h);n.setAttribute(o,new Ot(c,a))}return r("position",3,(o,a)=>i.getInt16(o+a*2,!0)/256),r("digit",1,o=>i.getInt16(o+6,!0)/256),r("detail",3,(o,a)=>i.getInt16(o+8+a*2,!0)/256),r("restPoint",3,(o,a)=>i.getInt16(o+14+a*2,!0)/256),r("paint",3,(o,a)=>a===2?s[o+27]/127:i.getUint16(o+20+a*2,!0)/65535),r("normal",3,(o,a)=>i.getInt8(o+24+a)/127),r("skinIndex",4,(o,a)=>s[o+28+a]),r("skinWeight",4,(o,a)=>s[o+32+a]/255),n.setAttribute("fabric",new Ot(new Float32Array(e),1)),n.setIndex(new Ot(new Uint16Array(s.buffer,s.byteOffset+8+36*e,t).slice(),1)),n}const nd=["Index","Middle","Ring","Little","Thumb"],ja=new St(74,-33,28),im=new St(69,-40,26),sm=new St(53,-33,16),id=[-21,-7,7,21],UM=["MCP","Proximal","PIP","Middle","DIP","Distal","Pad","Tuft","Tip"];function uu(s=!1){const e=[];function t(u,h,f){return e.push({name:u,parent:h,at:f})-1}t("Wrist",-1,new St);const n=id.map((u,h)=>t(nd[h]+"Metacarpal",0,new St(u,41,0))),i=t("PalmHeel",0,new St(6,15,-12)),r=t("Hypothenar",0,new St(19,17,-8)),o=t("CarpalArch",0,new St(0,20,0)),a=t("ThumbCMC",0,new St(-28,24,0)),l=nd.map((u,h)=>{let f=h===4?a:n[h];return UM.map((d,p)=>{const v=h===4?new St(-36-p*5,24,0):new St(id[h],47+p*5,0);return f=t(u+(h===4&&p===4?"IP":h===4&&p===2?"ProximalRoll":d),f,v),f})});return{g:DM(s?hr.driver:hr.carry),joints:e,rays:n,digits:l,thumb:a,arch:o,heel:i,outer:r}}class rm{constructor(e,t,n,i,r=!1){this.template=e,this.grip=i,this.articulated=r;const{g:o,joints:a}=e;this.mesh=new co(o,t),this.ink=new co(o,n),this.frames=a.map(()=>new Ve),this.bones=a.map(({name:c})=>{const u=new ku;return u.name=c,u}),this.bones.forEach((c,u)=>{const{parent:h,at:f}=a[u];c.position.copy(f),h>=0&&c.position.sub(a[h].at),(h<0?this.mesh:this.bones[h]).add(c)}),this.mesh.updateMatrixWorld(!0);const l=new _o(this.bones);this.openBind=l.boneInverses;for(const c of[this.mesh,this.ink])c.bind(l,new Ve),c.frustumCulled=!1}mesh;ink;frames;bones;openBind;bindGrip(e){return this.configure(e,!0,new Mn,!1,!0),this.alignShafts(),this.frames.map(t=>t.clone().invert())}alignShafts(){const e=new St,t=new St,n=new St,i=new St;this.template.digits.forEach((r,o)=>{for(const a of[1,3]){const l=this.frames[r[a]];i.setFromMatrixPosition(this.frames[r[a-1]]),e.setFromMatrixPosition(this.frames[r[a+1]]).sub(i).normalize(),t.setFromMatrixColumn(l,o===4?2:0).projectOnPlane(e).normalize(),n.crossVectors(t,e),l.makeBasis(t,e,n).setPosition(i.addScaledVector(e,(a===1?jl[o].proximal:jl[o].middle)/2))}})}pose(e,t,n,i){this.mesh.geometry=this.ink.geometry=t?this.grip.g:this.template.g,this.mesh.skeleton.boneInverses=t?this.grip.inverses??=this.bindGrip(e):this.openBind,this.configure(e,t,n,i),t&&this.alignShafts(),this.applyFrames()}configure(e,t,n,i,r=!1){const{joints:o,rays:a,digits:l,thumb:c,arch:u,heel:h,outer:f}=this.template,d=(A,S)=>{const C=(r?e[A][S].rest:e[A][S].point).clone();if(!this.articulated&&!t&&A<4&&S>=1&&S<=4){const L=[0,.38,.84,1,.65][S];C.y+=L*[-.4,.9,2.7,4.7][A],C.x+=L*[0,0,-1.7,-3.3][A];const D=(i?[1.8,2.4,.6,-2]:[3.6,5.1,2.4,-.9])[A],F=(i?[-4,-3,-1,2]:[-6,-5,-3,1])[A],V=[0,.35,1,.68,.22][S];C.x-=F*V*.84,C.y+=V*(i?[1,1,1,0]:[5,5,5,5])[A];const z=S===4?1:S===3?.45:0;C.y+=z*(i?[1,2,2,2]:[5,3,2,1])[A],C.z+=D*V+z*[4.2,4.8,4.1,2.8][A]}return t&&A===4&&S<=5&&(C.x-=[0,4,3,-1,-3.2,-1][S],C.y-=[0,9,9,5,.5,0][S],C.z+=[0,4,3,2,1,0][S]),C},p=(A,S)=>{const R=d(A,S);if(!this.articulated&&(!t||A===4)&&S>=2&&S<=7){const C=d(A,S-1).lerp(d(A,S+1),.5);R.lerp(C,!t&&A<4&&(S===3||S===5)?.72:A===4&&t&&S<5?.24:A===4&&S<5?.46:.17)}return R},v=t?sm:i?im:ja,m=new St(-.82,.57,0).normalize(),g=new St(0,0,t?-1:1),M=m.clone().cross(g).clone(),y=g.clone();t?(M.applyQuaternion(n).multiplyScalar(1.13),m.applyQuaternion(n),y.applyQuaternion(n).multiplyScalar(1.38)):this.articulated&&(M.applyQuaternion(n).multiplyScalar(.92),m.applyQuaternion(n),y.applyQuaternion(n)),this.frames[0].makeBasis(M,m,y).setPosition(v);const b=p(3,2).sub(p(0,2)).normalize(),T=g.clone().cross(b).normalize(),_=b.clone().cross(T);if(a.forEach((A,S)=>{const R=p(S,2).addScaledVector(T,t?-9:this.articulated?-6:-1);this.frames[A].makeBasis(b,T,_).setPosition(R)}),!t){const A=p(1,2).lerp(p(2,2),.5).lerp(v,.49);this.frames[u].makeBasis(b,T,_).scale(new St(1.05,1,1.17)).setPosition(A),this.frames[h].copy(this.frames[u]),this.frames[h].setPosition(o[h].at.clone().sub(o[u].at).applyMatrix4(this.frames[u])),this.frames[f].copy(this.frames[u]).setPosition(o[f].at.clone().sub(o[u].at).applyMatrix4(this.frames[u]))}const w=p(4,1);t?this.frames[c].makeBasis(new St(0,-1,0),new St(0,0,1),new St(-1,0,0)).setPosition(w):this.frames[c].makeBasis(b,T,_).setPosition(w),l.forEach((A,S)=>{const R=(S===4?T:b).clone(),C=S===4?b.clone().negate():T.clone(),L=new Mn,D=p(S,9).sub(p(S,7)).normalize(),F=p(S,8);if(A.forEach((V,z)=>{const Q=z+2,G=t&&z>=5,J=G||this.articulated&&z>=5?D.clone():p(S,Math.min(10,Q+1)).sub(p(S,Q-1)).normalize();if(R.applyQuaternion(L.setFromUnitVectors(C,J)),S===4&&!t&&z>=3){const Pe=new St(-.42,-.65,1),K=new St().crossVectors(J,Pe).normalize();R.lerp(K,it.smoothstep(z,2,6)*.48).normalize()}if(S===4&&t){const Pe=new St(-.13,.46,1);R.crossVectors(J,Pe).normalize()}const ce=R.clone().cross(J).normalize();R.crossVectors(J,ce).normalize(),C.copy(J),S===4?this.frames[V].makeBasis(J.negate(),R,ce):this.frames[V].makeBasis(R,J,ce);const ge=p(S,Q);if(G){const Pe=e[S],K=[-Pe[8].length,0,Pe[9].length,Pe[9].length+Pe[10].length][z-5];ge.copy(F).addScaledVector(D,K),ge.addScaledVector(ce,[.35,.42,.28,-.45][z-5])}if(t&&S!==4&&z<=4&&ge.addScaledVector(ce,[.25,1,1.15,.68,.25][z]),t){const Pe=S===4?[1.82,1.63,1.58,1.41,1.5,1.44,1.38,1.27,1.06][z]:[1,1.04,1.38,1.1,1.53,1.26,1.14,1.04,.9][z];this.frames[V].scale(new St(S===4?1:Pe,S===4?Pe:1,S===4?[1.41,1.24,1.31,1.12,1.23,.95,.89,.83,.78][z]:[1.04,.85,1.07,.86,1.08,.95,.88,.81,.78][z]))}!this.articulated&&!t&&S===4&&this.frames[V].scale(new St(1,[1.33,1.19,1.08,1.01,1.09,1.09,1.06,1.03,1][z],1.07)),!this.articulated&&!t&&S<4&&z<4&&this.frames[V].scale(new St([1.13,1.15,1.18,1.14][z],1,1.08)),this.frames[V].setPosition(ge)}),t){const V=jl[S],z=this.frames[A[5]],Q=new St().setFromMatrixPosition(z),G=new St;for(let J=0;J<3;J++)Q.addScaledVector(G.setFromMatrixColumn(z,J).normalize(),V.hinge[J]);this.frames[A[4]].setPosition(Q);for(const J of[2,0]){const ce=this.frames[A[J]],ge=J===2?V.middle:V.proximal;G.setFromMatrixPosition(ce).sub(Q).normalize(),ce.setPosition(Q.addScaledVector(G,ge))}if(S===4)for(const J of A)this.frames[J].multiply(NM)}})}applyFrames(){const{joints:e}=this.template;this.bones.forEach((t,n)=>{const i=e[n].parent;i<0?t.matrix.copy(this.frames[n]):t.matrix.copy(this.frames[i]).invert().multiply(this.frames[n]),t.matrix.decompose(t.position,t.quaternion,t.scale),t.matrixAutoUpdate=!1,t.matrixWorldNeedsUpdate=!0})}}const eh=`
vec3 inkSample(vec4 texel){
#ifdef LINEAR_PORTRAIT
  return sRGBTransferOETF(texel).rgb;
#else
  return texel.rgb;
#endif
}
vec3 inkFace(sampler2D picture,vec3 src,vec2 st,float mask){
  // Average four subpixels with a finer mip level to retain the eyelids
  // through mouth motion, camera approach and small head movements.
  vec2 dx=dFdx(st),dy=dFdy(st);
  float lod=max(0.,log2(max(length(dx*vec2(textureSize(picture,0))),length(dy*vec2(textureSize(picture,0)))))-1.);
  if(mask<=0.)return src;
  vec2 a=(dx+dy)*.25,b=(dx-dy)*.25;
  vec3 fine=.25*(inkSample(textureLod(picture,st+a,lod))+inkSample(textureLod(picture,st-a,lod))+
                 inkSample(textureLod(picture,st+b,lod))+inkSample(textureLod(picture,st-b,lod)));
  vec3 broad=inkSample(textureLod(picture,st,lod+2.35));
  vec3 weights=vec3(.32,.54,.14);
  float y=dot(broad,weights);
  float shade=1.-smoothstep(.33,.395,y);
  float tone=.246+.206*(1.-shade)+.172*smoothstep(.494,.56,y)+.16*smoothstep(.676,.73,y);
  vec3 skin=mix(fine,src,.16)+clamp(dot(fine-broad,weights)*.21,-.032,.032);
  skin+=clamp(tone-y,-.105,.105)*.43;
  skin=mix(skin,vec3(.235,.154,.282),.22*shade);
  return mix(src,clamp(skin,0.,1.),mask);
}

vec3 inkBands(vec3 src,vec3 cloth,float mask){
  float y=dot(cloth,vec3(.39,.46,.15));
  float halfLight=smoothstep(.248,.282,y);
  float key=smoothstep(.413,.448,y);
  float rim=smoothstep(.60,.66,y);
  float band=.17+.165*halfLight+.181*key+.19*rim;
  vec3 litColour=cloth*band/max(y,.09);
  vec3 violet=vec3(.18,.137,.245);
  vec3 shade=mix(litColour,violet,(1.-halfLight)*.39);
  shade+=vec3(.009,.002,.048)*(1.-key);
  mask*=smoothstep(.055,.15,y);
  return mix(src,shade,.72*mask);
}

vec3 inkFabric(sampler2D picture,vec3 src,vec2 st,float mask){
  vec3 soft=inkSample(texture2D(picture,st,1.8));
  return inkBands(src,mix(src,soft,.55),mask);
}

`,OM=`
#define LINEAR_PORTRAIT
${eh}
vec3 suitColour(sampler2D art,vec4 texel,vec2 st,vec2 eyes){
  vec3 src=inkSample(texel);
  float face=1.-smoothstep(.82,1.08,length((st-eyes+vec2(0.,.011))/vec2(.107,.067)));
  vec3 colour=inkFabric(art,src,st,1.-face);
  colour=inkFace(art,colour,st,face);
  return sRGBTransferEOTF(vec4(colour,1.)).rgb;
}
`,FM={"./assets/guests/full_kostya.png":0,"./assets/guests/full_marta.png":1,"./assets/guests/full_mimic.png":2,"./assets/guests/full_oleg.png":3,"./assets/guests/full_andrey.png":0};function UT(s,e){s.uLeftEye.value.set(...e.faceRig.leftEye),s.uRightEye.value.set(...e.faceRig.rightEye),s.uEyeStyle.value=FM[e.portraitUrl]}const hu=.086,om=.135;function kM(s){return 1-it.smoothstep(Math.abs(s),.022,s<0?hu:om)}function OT(s){return kM(s*(hu+om)-hu)}const BM=`
uniform int uEyeStyle;

// Portrait pixels, y down. x points to screen right for both irises.
// Only the eyelid curves use a mirrored coordinate towards the outer corner.
vec3 paintEyes(vec3 base, vec2 uv, vec2 gradX, vec2 gradY, vec2 look, vec2 opening) {
  const vec2 size=vec2(768.,1365.);
  bool left=uv.x<.5*(uLeftEye.x+uRightEye.x);
  float side=left?-1.:1.;
  vec2 face=vec2(uv.x,1.-uv.y)*size;
  bool marta=uEyeStyle==1, lev=uEyeStyle==2, oleg=uEyeStyle==3;
  vec4 eye=left?uLeftEye:uRightEye;
  vec2 centre=vec2(eye.x,1.-eye.y)*size;
  vec2 d=face-centre;
  if(uLeftEye.x<0. || abs(d.x)>19. || abs(d.y)>20.)return base;
  const mat2 tilt=mat2(.97,.243,-.243,.97);
  if(lev)d=tilt*d;
  float width=eye.z*size.x;
  float x=side*d.x/width;
  float a=abs(x);
  float bow=max(0.,1.-x*x);
  float slant=marta?-1.35:lev?-.28:oleg?-1.6:.66;
  float y=d.y-x*slant;
  float aa=clamp(.65*max(length(gradX*size),length(gradY*size)),.46,2.);
  float soft=.54+.69*aa;
  float blink=clamp(uBlink,0.,1.);
  float widen=clamp(opening.x+side*.11*opening.y,-.75,1.);
  float upper=eye.w*size.y;
  float lower=lev?7.25:marta?4.25:oleg?4.7:4.85;
  // Measure the screen target in the same frame as the tilted sockets.
  // Limit both eyes together. At a diagonal, a rectangular clamp would let
  // the pupil slide under the lash where it meets the corner.
  vec2 gaze=look*vec2(2.36,-1.47);
  if(lev)gaze=tilt*gaze;
  vec2 reach=vec2(.35*width,gaze.y<0. ? (lev?2.45:2.) : 4.65);
  gaze/=max(1.,length(gaze/reach));
  float follow=.45*gaze.y+.36*min(0.,gaze.y+.7);
  float rise=(lev?2.55:marta?3.14:3.39)*widen-follow;
  // The peak is off centre. The inner corner has a short, flatter return.
  float duct=1.-smoothstep(-.91,-.57,x);
  float seam=(2.38+.44*x)*bow;
  float top=mix(-(upper+rise)*bow*(1.-.19*x-.04*x*x-.21*duct),seam,blink);
  float bottom=mix((lower+.83*widen+.14*gaze.y)*bow*(1.+.16*x+.22*duct),seam,blink);
  float inside=min(y-top,bottom-y);
  float corners=1.-smoothstep(.88,1.065,a);
  float edge=smoothstep(-aa,aa,inside)*corners*smoothstep(.02,1.3,bottom-top);

  // The old ink must stay covered even at mid-blink. Blend into the local
  // socket outside the painted whites, keeping the cheek folds and brow.
  float original=min(y+(upper+1.25)*bow*(1.-.19*x), (lower+.8)*bow-y);
  float cover=(1.-smoothstep(.91,1.16,a))*smoothstep(-2.8,-.25,original);
  vec2 stepUV=vec2(1.,-1.)/size;
  // Extend the socket's painted half-tone into the folding lid. Sample on
  // the cheek side of the lower outline, away from the original eyeball.
  vec2 offset=vec2(0.,lower+4.+.16*y-x*.76);
  if(lev)offset=vec2(.243,.97)*offset.y;
  vec2 lidUv=(centre+offset+vec2(d.x,lev?-.25*d.x:0.))*stepUV+vec2(0.,1.);
  vec3 foldInk=inkSample(textureLod(uMap,lidUv,.94));
  vec3 skin=lev?vec3(.485,.339,.349):marta?vec3(.633,.407,.323):oleg?vec3(.616,.407,.312):vec3(.633,.405,.392);
  skin=mix(skin,foldInk,.39);
  skin+=vec3(.095,.094,.084)*bow*(1.-.45*smoothstep(0.,7.,abs(y)));
  skin*=.75+.25*smoothstep(-9.,.7,y);
  skin*=.66+.34*smoothstep(-.92,.17,x);
  skin*=.85+.15*smoothstep(.35,2.4,abs(y-top));
  vec3 ink=vec3(.113,.059,.106);
  vec3 col=mix(base,sRGBTransferEOTF(vec4(skin,1.)).rgb*uVisualTint,cover);
  // One iris throughout, including neutral and startled poses. The upper lid
  // masks the pupil and the catchlight together as it rolls down the cornea.
  float radius=lev?6.32:marta?6.12:oleg?5.45:5.81;
  if(oleg)gaze.x-=2.62;
  vec2 iris=d-vec2(-.43*side,lev?-1.32:oleg?-2.3:-1.79+.61*widen)-gaze;
  float r=length(iris);
  // Recover the visible brown / grey sector from the portrait. The pupil
  // itself stays round even when the eyelid crosses the highlight.
  vec2 src=centre+vec2(oleg?-4.3:-.23*side,oleg?-1.4:-2.5);
  vec2 irisUV=(src+iris)*stepUV+vec2(0.,1.);
  vec3 source=inkSample(textureLod(uMap,irisUV,0.));
  vec3 irisTone=marta?vec3(.452,.296,.174):vec3(.408,.312,.267);
  vec3 colour=mix(vec3(.12,.076,.112),irisTone,smoothstep(-1.3,4.35,iris.y));
  colour=mix(colour,source,.69*(1.-smoothstep(.76*radius,radius,r))*smoothstep(-2.,1.,iris.y));
  colour*=1.-.61*smoothstep(radius-1.82,radius-.16,r);
  colour=mix(vec3(.064,.046,.078),colour,smoothstep(2.32-.33*soft,3.34+.5*soft,r));
  if(lev)colour=mix(vec3(.104,.063,.133),vec3(.166,.112,.171),smoothstep(.2,5.7,iris.y));
  float glint=length((iris+vec2(1.67,1.51)+gaze*.17)*vec2(.97,1.14));
  if(!lev)colour=mix(colour,vec3(.985,.902,.831),.83*(1.-smoothstep(.14,1.19+aa,glint)));
  vec3 white=lev?vec3(.918,.836,.745):vec3(.956,.934,.913);
  vec3 sclera=mix(vec3(.582,.382,.387),white,smoothstep(-.43,2.78,inside));
  sclera*=1.-.135*smoothstep(.22,.96,a);
  sclera=mix(sclera,skin*vec3(.98,.77,.73),duct*.64);
  vec3 globe=mix(colour,sclera,smoothstep(radius-soft,radius+soft,r));
  // A soft violet cast shadow under the lash grounds the iris in the socket.
  globe*=mix(vec3(.494,.463,.59),vec3(1.),smoothstep(-.8,4.76,y-top+.32*x));
  col=mix(col,sRGBTransferEOTF(vec4(globe,1.)).rgb*uVisualTint,edge);
  // Tapered strokes meet in one curve. The crease fades into the socket.
  float lash=(marta?1.32:1.04)*(.91+.3*x)*(.47+.53*bow);
  float line=(1.-smoothstep(lash-.65*soft,lash+soft,abs(y-top+.44)))*corners;
  float rim=(1.-smoothstep(.18,1.+soft,abs(y-bottom-.51)))*corners*(1.-blink);
  rim*=.52+.22*x+.13*smoothstep(-.45,.12,x);
  float fold=top-(3.83+blink*1.63)*bow;
  float crease=(1.-smoothstep(.02,1.17+soft,abs(y-fold)))*bow*(.55-.17*x-.26*blink);
  // A short lower crease catches the light on the outside as the eye shuts.
  float tuck=(1.-smoothstep(.1,.82+soft,abs(y-bottom-.75-3.*bow)))*blink*corners*.43*smoothstep(-.53,.61,x);
  col*=1.-tuck;
  if(marta){
    // Extend the dark outer sweep of her lashes into the painted corners.
    float wing=1.-smoothstep(.18,1.5+soft,abs(y+1.6*(x-.77)+.89));
    wing*=smoothstep(.78,.97,x)*(1.-smoothstep(1.,1.23,x));
    line=max(line,wing*.94);
  }
  return mix(col,sRGBTransferEOTF(vec4(ink,1.)).rgb*uVisualTint,max(line,max(rim,crease)));
}
`;function zM(s){const e=new Map,t=new Map,n=s.clone();return am(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function am(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)am(s.children[n],e.children[n],t)}class VM extends mr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new XM(t)}),this.register(function(t){return new YM(t)}),this.register(function(t){return new KM(t)}),this.register(function(t){return new iS(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new ZM(t)}),this.register(function(t){return new JM(t)}),this.register(function(t){return new QM(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new qM(t)}),this.register(function(t){return new eS(t)}),this.register(function(t){return new $M(t)}),this.register(function(t){return new nS(t)}),this.register(function(t){return new tS(t)}),this.register(function(t){return new HM(t)}),this.register(function(t){return new sd(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sd(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new oS(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=jr.extractUrlBase(e);o=jr.resolveURL(c,this.path)}else o=jr.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Hp(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===lm){try{o[ut.KHR_BINARY_GLTF]=new aS(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new yS(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ut.KHR_MATERIALS_UNLIT:o[h]=new WM;break;case ut.KHR_DRACO_MESH_COMPRESSION:o[h]=new lS(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:o[h]=new cS;break;case ut.KHR_MESH_QUANTIZATION:o[h]=new uS;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function GM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function kt(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class HM{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Ue(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ln);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new xv(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new gv(u),c.distance=h;break;case"spot":c=new pv(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class WM{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return ui}extendParams(e,t,n){const i=[];e.color=new Ue(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ln),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(i)}}class qM{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class XM{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(r,r)}return Promise.all(i)}}class YM{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class KM{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class $M{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class ZM{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Pt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class JM{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class QM{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],Ln),Promise.all(i)}}class jM{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class eS{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],Ln),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Pt)),Promise.all(i)}}class tS{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class nS{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return kt(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){const n=kt(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class iS{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class sS{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class rS{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class sd{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class oS{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Un.TRIANGLES&&c.mode!==Un.TRIANGLE_STRIP&&c.mode!==Un.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const p of h){const v=new Ve,m=new I,g=new Mn,x=new I(1,1,1),M=new lg(p.geometry,p.material,f);for(let b=0;b<f;b++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,b),l.SCALE&&x.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,v.compose(m,g,x));let y=null;for(const b in l)if(b==="_COLOR_0"){const T=l[b];M.instanceColor=new qa(T.array,T.itemSize,T.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(y===null){const _=M.geometry;y=new Et,y.name=_.name;for(const w in _.attributes)y.setAttribute(w,_.attributes[w]);for(const w in _.morphAttributes)y.morphAttributes[w]=_.morphAttributes[w];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(const w of _.groups)y.addGroup(w.start,w.count,w.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),M.geometry=y}const T=l[b];y.setAttribute(b,new qa(T.array,T.itemSize,T.normalized))}Gt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const lm="glTF",Nr=12,rd={JSON:1313821514,BIN:5130562};class aS{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Nr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Nr,r=new DataView(e,Nr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===rd.JSON){const c=new Uint8Array(e,Nr+o,a);this.content=n.decode(c)}else if(l===rd.BIN){const c=Nr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class lS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const h=fu[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=fu[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=rr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const p in d.attributes){const v=d.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}h(d)},a,c,Ln,f)})})}}class cS{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class uS{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}}class cm extends fr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,v=p-c,m=-2*d+3*f,g=d-f,x=1-m,M=g-f+h;for(let y=0;y!==a;y++){const b=o[v+y+a],T=o[v+y+l]*u,_=o[p+y+a],w=o[p+y]*u;r[y]=x*b+M*T+m*_+g*w}return r}}const hS=new Mn;class fS extends cm{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return hS.fromArray(r).normalize().toArray(r),r}}const Un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},od={9728:Ut,9729:Jt,9984:Ca,9985:Zd,9986:Ac,9987:Qi},ad={33071:ci,33648:Ba,10497:ms},tc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dS={CUBICSPLINE:void 0,LINEAR:so,STEP:io},nc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ll({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),s.DefaultMaterial}function as(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function gS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vS(s){let e;const t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ic(t.attributes):e=s.indices+":"+ic(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ic(s.targets[n]);return e}function ic(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function du(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function xS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const _S=new Ve;class yS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new GM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Za(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new _v(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hp(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return as(r,a,i),oi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(jr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=tc[i.type],a=rr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ot(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=tc[i.type],c=rr[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,m;if(d&&d!==h){const g=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let M=t.cache.get(x);M||(v=new c(a,g*d,i.count*d/u),M=new pp(v,d/u),t.cache.add(x,M)),m=new lo(M,l,f%d/u,p)}else a===null?v=new c(i.count*l):v=new c(a,f,i.count*l),m=new Ot(v,l,p);if(i.sparse!==void 0){const g=tc.SCALAR,x=rr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,b=new x(o[1],M,i.sparse.count*g),T=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new Ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,w=b.length;_<w;_++){const A=b[_];if(m.setX(A,T[_*l]),l>=2&&m.setY(A,T[_*l+1]),l>=3&&m.setZ(A,T[_*l+2]),l>=4&&m.setW(A,T[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=od[f.magFilter]||Jt,u.minFilter=od[f.minFilter]||Qi,u.wrapS=ad[f.wrapS]||ms,u.wrapT=ad[f.wrapT]||ms,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ut&&u.minFilter!==Jt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){const g=new Kt(m);g.needsUpdate=!0,d(g)}),t.load(jr.resolveURL(f,r.path),v,void 0,p)})})}const h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),oi(f,o),f.userData.mimeType=o.mimeType||xS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Gu,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new gp,Cn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ll}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){const h=i[ut.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ln),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=En);const u=r.alphaMode||nc.OPAQUE;if(u===nc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===nc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ui&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==ui&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ui){const h=r.emissiveFactor;a.emissive=new Ue().setRGB(h[0],h[1],h[2],Ln)}return r.emissiveTexture!==void 0&&o!==ui&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),oi(h,r),t.associations.set(h,{materials:e}),r.extensions&&as(i,h,r),h})}createUniqueName(e){const t=bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ld(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=vS(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=ld(new Et,c,t),c.mode===Un.TRIANGLE_STRIP?f=f.then(d=>ed(d,ip)):c.mode===Un.TRIANGLE_FAN&&(f=f.then(d=>ed(d,iu))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?pS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){const v=u[d],m=o[d];let g;const x=c[d];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0){const M=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new co(v,x):new At(v,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Un.LINES)g=new ug(v,x);else if(m.mode===Un.LINE_STRIP)g=new Vu(v,x);else if(m.mode===Un.LINE_LOOP)g=new hg(v,x);else if(m.mode===Un.POINTS)g=new vp(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&gS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),oi(g,r),m.extensions&&as(i,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&as(i,h[0],r),h[0];const f=new xn;r.extensions&&as(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new An(it.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ku(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const h=o[c];if(h){a.push(h);const f=new Ve;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _o(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],p=i.samplers[d.sampler],v=d.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,x=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],p=h[2],v=h[3],m=h[4],g=[];for(let M=0,y=f.length;M<y;M++){const b=f[M],T=d[M],_=p[M],w=v[M],A=m[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const S=n._createAnimationTracks(b,T,_,w,A);if(S)for(let R=0;R<S.length;R++)g.push(S[R])}const x=new ov(r,void 0,g);return oi(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,_S)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){const d=u.userData.pivot,p=h[0];u.pivot=new I().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new ku:c.length>1?u=new xn:c.length===1?u=c[0]:u=new Gt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),oi(u,r),r.extensions&&as(n,u,r),r.matrix!==void 0){const h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new xn;n.name&&(r.name=i.createUniqueName(n.name)),oi(r,n),n.extensions&&as(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){const f=l[u];f.parent!==null?r.add(zM(f)):r.add(f)}const c=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof Cn||f instanceof Kt)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}qi[r.path]===qi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(qi[r.path]){case qi.weights:u=mo;break;case qi.rotation:u=go;break;case qi.translation:case qi.scale:u=$a;break;default:switch(n.itemSize){case 1:u=mo;break;case 2:case 3:default:u=$a;break}break}const h=i.interpolation!==void 0?dS[i.interpolation]:so,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const v=new u(l[d]+"."+qi[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=du(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof go?fS:cm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function MS(s,e,t){const n=e.attributes,i=new Ht;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){const u=du(rr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new I,l=new I;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const v=du(rr[f.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new gi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ld(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=fu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return dt.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),oi(s,e),MS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?mS(s,e.targets,t):s})}const SS=`
float pendantBeam(vec3 toLamp, vec3 tilt){
  float offset=dot(normalize(toLamp),tilt);
  return 1.-.72*clamp(offset*8.5,-1.,1.);
}
`,Y={v_kostya:{name:"Stranger #1 («Kostya»)",claimedCallsign:"SB-14",greeting:"“Check the tray. Storm’s got me pinned, I’m out of oxygen. Take the RM-4 beacon or let me stay the night!”",radioAnswer:"“The code? OMEGA-4, damn it! My hands are shaking, just let me warm up…”",radioOriginAnswer:"“That beacon’s mine, from Sector 4! SB-14 on the casing. I carried it for six months before the battery died.”",radioCorridorAnswer:"“Someone in a blue suit in passage three. Facing the wall for ten minutes, dead still… I barely dared breathe as I passed.”",radioCorridorClueNote:"Kostya saw someone in a blue suit standing perfectly still facing the wall in passage three.",cabinOpening:"“Thanks for letting me in… Nearly died out in the hall. Does the kettle work?”",cabinAskDevice:"“The RM-4 is mine. Works fine, just a dead battery. SB-14 stamped right on the case.”",cabinAskOthers:"“Heard the D6 crew’s back in orbit looking for scrap. All kinds of filth wash up here after storms. Check those visors carefully.”",cabinWarnLooter:"“Listen… while you closed the door, that guy Oleg was testing the latch on your cash drawer. I wouldn’t sleep with him around.”",cabinWarnMimic:"“That engineer gives me the creeps… A minute ago he was repeating your radio call in the dark. Your voice, word for word.”",cabinCheckEyes:"Tired eyes with dark circles. His pupils respond normally to the lamp.",cabinExpelLine:"“Are you serious?! Back into the cold?! My fault for trusting you…”",nightGratitudeNote:"Kostya weathered the storm and left a calibration fuse on the table at dawn as thanks (+25 ¤)."},v_oleg:{name:"Stranger #2 («Oleg»)",claimedCallsign:"SB-22",greeting:"“Evening, boss. Left a rare counter in the tray. Got a bunk for me? I’m quiet… Is that your cash drawer?”",radioAnswer:"“OMEGA-4, by the book. Relax, I’m human. Strong lock on that workbench?”",radioOriginAnswer:"“The counter? Found it in the hall. Whose? No idea, serial’s gone. Who cares if the Company pays?”",radioCorridorAnswer:"“Only some guy in orange panicking. Do you always work nights alone? No partner?”",radioCorridorClueNote:"Oleg asked whether the operator works alone and where the cash is kept.",cabinOpening:"“Cozy place… Just you on duty? Fuses out in the hall?”",cabinAskDevice:"“Where’d I get it? Found it. Filed-off serial? Rust did that. Mind your own business.”",cabinAskOthers:"“Neighbors? Who cares? Where’s the emergency exit and where do you keep the takings?”",cabinWarnMimic:"“Boss, I’ve seen a lot, but that engineer in blue gives me chills. Hasn’t blinked once in five minutes.”",cabinCheckEyes:"His eyes dart between the door locks, locker and your belt.",cabinExpelLine:"“Tsk… Clever one. Small station, though. See you around.”"},v_mimic:{name:"Stranger #3 («Engineer»)",claimedCallsign:"TECH-02",greeting:"“…open up. something’s following me. take the device from the tray. open up.”",radioAnswer:"“…OMEGA-3. All clear. Open the airlock. Something’s following me. All clear.”",radioOriginAnswer:"“Where’s it from? …Where’s it from? It’s warm. Take it from the tray. Open the airlock.”",radioCorridorAnswer:"“Quiet in the hall. So warm in the hall. I came alone… alone… alone.”",radioCorridorClueNote:"The engineer gave OMEGA-3 and called the freezing hall “so warm.”",cabinOpening:"“Did you open my box? I told you, it’s just an old counter. Come closer.”",cabinAskDevice:"“The device is warm. It sings. It wants to stay on your table.”",cabinAskOthers:"“The others… sleeping. Breathing so quietly. I listen to their breathing to learn.”",cabinCheckEyes:"Fixed pupils. No blinking. The visor is completely dry.",cabinExpelLine:"“…open up… open up… open up…”"},v_marta:{name:"Stranger #4 («Marta»)",claimedCallsign:"SB-29",greeting:"“Last run! Got a seat for me till morning? I put my ticket punch in the tray.”",radioAnswer:"“OMEGA-4. Finished my shift fair and square, then the storm hit the lock. Let me in or buy the beacon?”",radioOriginAnswer:"“It’s from my shuttle. Chewed up a ticket at the last stop. I had to poke holes with a pencil.”",radioCorridorAnswer:"“Guy in gray and ocher lurking by my locker at the bulkhead. My PS-9 is gone. If someone brings one with the tag filed off, don’t take it!”",radioCorridorClueNote:"Marta’s PS-9 was stolen. Suspect in gray and ocher, possibly a filed-off tag.",cabinOpening:"“Finally, some quiet. Nice place. Keep your ears open tonight.”",cabinAskDevice:"“I pulled the ticket out but the pin stayed down. Half my shift, everyone rode on the same ticket.”",cabinAskOthers:"“At least the storm should ease by morning. If we get through tonight, I’ll leave a little extra.”",cabinWarnLooter:"“Wait… the guy at the locker! HE was hanging around my compartment! He’s got my missing PS-9! Don’t let him stay!”",cabinWarnMimic:"“Hear that silence? The engineer isn’t even breathing. I don’t think he’s human…”",cabinCheckEyes:"Steady gaze, even breathing, a trace of moisture inside the visor.",cabinExpelLine:"“Got it. No hard feelings. I’ll wait by the bulkhead.”",nightGratitudeNote:"Marta rode out the storm and left payment for her bunk on the table (+20 ¤)."},v2_pavel:{name:"Stranger #5 («Old Pavel»)",claimedCallsign:"SB-07",greeting:"“Ahem… Pavel from comms. Take a tape recorder for a bunk? My helmet valve’s icing up.”",radioAnswer:"“DELTA-9! Ahem… filter’s iced up, can barely talk. Code changed at six. Scratched it on my cuff.”",radioOriginAnswer:"“From relay B-7. I used it to record messages home. Hear that motor humming? Tape’s not moving.”",radioCorridorAnswer:"“Around the corner someone was shouting ‘OMEGA-4, open up!’ Like they didn’t know the shift ended. Don’t fall for yesterday’s code!”",radioCorridorClueNote:"Pavel heard someone shouting yesterday’s code OMEGA-4 in the hall.",cabinOpening:"“So warm… Thanks, son. Pipes are singing out there. Worse than yesterday.”",cabinAskDevice:"“Belt’s probably snapped. If you get it running, let me hear the rest. My wife laughs right at the end.”",cabinAskOthers:"“Never trust a code alone on a night like this. The clever ones learned to listen in on the radio.”",cabinWarnLooter:"“Wait… Viktor from maintenance! They kicked him off D6 for breaking into lockers and selling stolen counters. Don’t let him stay!”",cabinWarnMimic:"“Son, take a look at our neighbor. Cold enough to see your breath, but that visor’s bone dry. Doesn’t blink either.”",cabinCheckEyes:"Eyes watering from the cold, frequent blinking, warm ragged breath.",cabinExpelLine:"“So that’s how it is… No hard feelings. I’ll make it to airlock four…”",nightGratitudeNote:"Pavel waited out the storm, tightened the panel terminals and left +35 ¤ on the table."},v2_kira_mimic:{name:"Stranger #6 («Kira»)",claimedCallsign:"SB-31",greeting:"“Good evening, operator. Landing radar in the tray. Shift code DELTA-9. Let me warm up.”",radioAnswer:"“DELTA-9. Correct. I’m human, operator. Open the door before the storm gets worse.”",radioOriginAnswer:"“From the tower. I was guiding a ship in. The screen went dark. The ship is still on approach.”",radioCorridorAnswer:"“Storm’s got me pinned, I’m out of oxygen. Take the RM-4 beacon or let me stay the night! Nobody else out there.”",radioCorridorClueNote:"Kira repeated Kostya’s words about the RM-4 from yesterday. She brought a radar.",cabinOpening:"“I can hear every breath you take here. I’ll sit here. Leave the lamp on.”",cabinAskDevice:"“The screen’s dark. I can still see the blip. It’s right outside the door.”",cabinAskOthers:"“The others talk too fast. I’m learning new words. DELTA-9.”",cabinCheckEyes:"Wide eyes don’t follow the lamp. Not a single blink.",cabinExpelLine:"“…DELTA-9… DELTA-9… open up…”"},v2_viktor:{name:"Stranger #7 («Viktor»)",claimedCallsign:"TECH-19",greeting:"“Hey, a fellow trader! Assayer’s scales for thirty-five. Or trade me a bunk till shift change.”",radioAnswer:"“DELTA-9, no problem! Is the workbench breaker accessible from the bunks or only from the console?”",radioOriginAnswer:"“The salvage office wrote them off. Knocked the seal off on the doorframe. Have to carry everything sideways in here.”",radioCorridorAnswer:"“Saw an old man coughing and someone in orange. Do you keep the takings in a safe or in the desk?”",radioCorridorClueNote:"Viktor asked 35 ¤ for scales with a broken seal. He wanted to know where I keep the takings.",cabinOpening:"“Great, I’ll sleep by the locker. Get some rest, I’ll latch up.”",cabinAskDevice:"“Sensor’s shot. Put a lump of lead on there and got zero. Buyer nearly cried.”",cabinAskOthers:"“Don’t listen to that chatterbox of an old man. Strange girl, though. Never takes her eyes off the door.”",cabinWarnMimic:"“Look, I’m no saint but I won’t sleep next to that… whatever it is. Doesn’t breathe at all.”",cabinCheckEyes:"Responsive pupils, but he keeps glancing at the locker lock and your pockets.",cabinExpelLine:"“To hell with your shelter! Deal with the storm yourself!”"},v2_echo_kostya:{name:"Stranger #8 («Kostya?»)",claimedCallsign:"SB-14",greeting:"“Hi… it’s me, Kostya. I’m back. Kettle still working? I brought a tape player.”",radioAnswer:"“Code? OMEGA-4… no… DELTA-9. My hands are shaking, just let me warm up. Kettle still working?”",radioOriginAnswer:"“My player. SB-14. It’s warm. It sings. Just open up, I nearly died in the hall.”",radioCorridorAnswer:"“Nobody there. So warm out there. I waited all shift. Open up.”",radioCorridorClueNote:"“Kostya?” gave yesterday’s code OMEGA-4 first and called the hall warm.",cabinOpening:"“Thanks for letting me in… Kettle working? I learned to smile like yesterday. Look.”",cabinAskDevice:"“SB-14. It’s warm. It calls the others to the lock.”",cabinAskOthers:"“They’ll all sleep soon. So quiet.”",cabinCheckEyes:"Familiar face, dead stare. No blinking or breathing.",cabinExpelLine:"“…the kettle’s cold… open up… open up…”"},dev2_rm4m:{name:"Reel-to-reel recorder",ownerName:"Old Pavel",trayNote:"A tape recorder sits in the tray. The label on one reel has faded.",description:"The motor spins freely. The drive belt has snapped.",anomalyNote:"There are a few family recordings on the tape."},dev2_echo_rm4:{name:"Portable cassette player",ownerName:"Kostya?",trayNote:"A tape player sits in the tray. SB-14 is scratched into the paint. The casing is hot.",description:"The playback head is broken. A steady hum comes through the casing.",anomalyNote:"UV light reveals a foreign module. Remove it for 120 ¤."},dev_rm4:{name:"RM-4 radio beacon",ownerName:"Kostya",trayNote:"Tray: battered RM-4. SB-14 stamped on the case.",description:"Emergency beacon. Dead battery, frequency out of tune.",anomalyNote:"Clean device. No anomalies."},dev_stolen:{name:"PS-9 counter",ownerName:"Oleg “Raven”",trayNote:"Tray: PS-9 counter. Fresh file marks where the factory tag should be.",description:"Serial plate filed down.",anomalyNote:"No anomaly, but this stolen scrap is flagged!"},dev_ps9:{name:"PS-9 field counter",ownerName:"Engineer",trayNote:"Tray: PS-9. Unnaturally clean, no dust or scratches.",description:"A faint rhythmic hum under the cover. Warm to the touch.",anomalyNote:"DORMANT ECHO CORE DETECTED! Purge for a bounty (+95 ¤)!"},dev_krot:{name:"Ticket punch",ownerName:"Marta",trayNote:"A shuttle ticket punch sits in the tray. A scrap of ticket sticks out of the slot.",description:"The punch pin is jammed. A ticket won’t fit in the slot.",anomalyNote:"Only the fare is legible on the ticket scrap."},dev2_kira_ps9:{name:"Landing radar",ownerName:"Kira",trayNote:"A landing radar sits in the tray. Dark screen, faint vibration in the casing.",description:"The screen has gone dark. Something clicks at regular intervals inside the case.",anomalyNote:"UV light reveals a foreign module. Remove it for 110 ¤."},dev2_stolen_ps9:{name:"Assayer’s scales",ownerName:"Viktor",trayNote:"Scales in the tray, seal missing. TECH-19 is still legible under the scratches.",description:"The load cell is broken. The reading stays at zero under load.",anomalyNote:"Stolen Company scrap. Penalty on sale!"}};function yo(s,e,t,n,i,r){const o=(a,l)=>[a/768,1-l/1365,i/768,r/1365];return{leftEye:o(s,e),rightEye:o(t,n)}}const um=yo(369.3,210.1,429.7,210.1,13.8,5.35),hm=yo(356.25,210.8,413,210.8,12.85,5.25),fm=yo(289.3,214.65,344.7,200.8,13.15,8.45),dm=yo(368,205.3,422,206,14,2.75),FT={"./assets/guests/full_kostya.png":[1,.205,.664],"./assets/guests/full_mimic.png":[-1,.738,.653],"./assets/guests/full_oleg.png":null,"./assets/guests/full_andrey.png":null,"./assets/guests/full_marta.png":null},kT={id:"v_andrey",portraitUrl:"./assets/guests/full_andrey.png",faceRig:{...yo(366.5,210,418,210,12.6,6.2),mouth:[.51,.806,.029,.006],neckY:.77,headPivot:[.505,.79],eyeBehavior:"human"}},bS=180,TS=220,BT=90,pm=6,mm=5,cd=2;function zT(s){return s===2?TS:bS}function VT(s){return s===2?mm:pm}function wS(s){return s===2?`
      <div class="dossier-row"><strong>${B("СМЕНА:","SHIFT:")}</strong> ${B("НОЧЬ 2 (ШТОРМ)","NIGHT 2 (STORM)")}</div>
      <div class="dossier-row"><strong>${B("КОД СМЕНЫ:","SHIFT CODE:")}</strong> ${B("ДЕЛЬТА-9","DELTA-9")}</div>
      <div class="dossier-row"><strong>${B("ЛИМИТ ВЕРСТАКА:","BENCH LIMIT:")}</strong> ${cd} ${B("прибора · ЗАРЯД:","devices · CHARGE:")} ${mm}</div>
      <div class="dossier-row"><strong>${B("ПРИМЕЧАНИЕ:","NOTE:")}</strong><br/>
        ${B("Вчерашний код ОМЕГА-4 аннулирован. При перебоях питания сверяйте приборы в лотке и поведение за стеклом.","Yesterday’s code OMEGA-4 has expired. During blackouts, check the device in the tray and watch the visitor behind the glass.")}
      </div>
    `:`
    <div class="dossier-row"><strong>${B("СМЕНА:","SHIFT:")}</strong> ${B("НОЧЬ 1","NIGHT 1")}</div>
    <div class="dossier-row"><strong>${B("КОД СМЕНЫ:","SHIFT CODE:")}</strong> ${B("ОМЕГА-4","OMEGA-4")}</div>
    <div class="dossier-row"><strong>${B("ЛИМИТ ВЕРСТАКА:","BENCH LIMIT:")}</strong> ${cd} ${B("прибора · ЗАРЯД:","devices · CHARGE:")} ${pm}</div>
    <div class="dossier-row"><strong>${B("ПОРЯДОК ПРИЁМКИ:","INTAKE PROCEDURE:")}</strong><br/>
      ${B("Сверяйте код по рации, осматривайте прибор в лотке и проверяйте гостя перед открытием двери.","Verify the code by radio, inspect the device in the tray and check the visitor before opening the door.")}
    </div>
  `}wS(1);const AS=[{id:"v_kostya",name:B("Незнакомец #1 («Костя»)",Y.v_kostya.name),claimedCallsign:B("СБ-14",Y.v_kostya.claimedCallsign),portraitUrl:"./assets/guests/full_kostya.png",cabinPortraitUrl:"./assets/guests/cabin_guest.jpg",faceRig:{...um,mouth:[.52,.802,.028,.007],neckY:.765,headPivot:[.52,.78],eyeBehavior:"human"},threat:"safe_human",isMimic:!1,suitColor:15104844,hasBreathFog:!0,pupilsReactToUv:!0,uvStaticOverlay:!1,greeting:B("«Глянь в лоток. Буря прижала, кислород на нуле — забирай маяк РМ-4 или пусти переночевать!»",Y.v_kostya.greeting),radioAnswer:B("«Код? Да ОМЕГА-4, чёрт побери! Руки дрожат, просто впусти в тепло…»",Y.v_kostya.radioAnswer),radioOriginAnswer:B("«Маяк мой, с Сектора 4! Там бирка СБ-14 на корпусе — я его полгода таскал, пока батарея не села.»",Y.v_kostya.radioOriginAnswer),radioCorridorAnswer:B("«В третьем пролёте видел кого-то в синем скафандре. Стоял лицом к стене минут десять и не шевелился… Я даже дышать боялся, пока мимо шёл.»",Y.v_kostya.radioCorridorAnswer),radioCorridorClueNote:B("Костя: кто-то в синем скафандре неподвижно стоял лицом к стене в 3-м пролёте.",Y.v_kostya.radioCorridorClueNote),uvObservation:"",scopeClue:"",cabinOpening:B("«Спасибо, что впустил… Я чуть не сдох там в коридоре. Чайник у вас хоть работает?»",Y.v_kostya.cabinOpening),cabinAskDevice:B("«РМ-4 мой, рабочий, только батарея сдохла. Номер СБ-14 прямо на корпусе выбит.»",Y.v_kostya.cabinAskDevice),cabinAskOthers:B("«Слыхал, экипаж D6 опять на орбиту ушёл за ломом. Говорят, после бурь в коридорах приюта всякая дрянь прибивается — проверяй визоры получше.»",Y.v_kostya.cabinAskOthers),cabinWarnLooter:B("«Слушай… пока ты дверь закрывал, этот тип — Олег — крутился у твоего ящика с кассой и щупал защёлку. Я б с ним спать не ложился.»",Y.v_kostya.cabinWarnLooter),cabinWarnMimic:B("«Мне не по себе от этого инженера… Минуту назад он стоял в темноте и повторял твои слова из рации. Тем же голосом, слово в слово.»",Y.v_kostya.cabinWarnMimic),cabinCheckEyes:B("Уставший взгляд, зрачки спокойно реагируют на свет лампы, под глазами тёмные круги.",Y.v_kostya.cabinCheckEyes),cabinExpelLine:B("«Эй, ты серьёзно?! На мороз?! Ладно, сам виноват, что поверил…»",Y.v_kostya.cabinExpelLine),nightGratitudeTip:25,nightGratitudeNote:B("Костя переждал бурю и на рассвете оставил на столе калибровочный предохранитель и благодарность (+25 ¤).",Y.v_kostya.nightGratitudeNote),device:{id:"dev_rm4",archetype:"radio_beacon",name:B("Радиомаяк РМ-4",Y.dev_rm4.name),ownerName:B("Костя",Y.dev_rm4.ownerName),hasAnomaly:!1,trayNote:B("В лотке: потёртый РМ-4. На корпусе выбит номер СБ-14.",Y.dev_rm4.trayNote),buyPrice:40,baseSellValue:60,repairedSellValue:120,anomalyPurgeBounty:0,anomalyPenaltyIfSold:0,caseColor:15914670,accentColor:15049795,description:B("Аварийный радиомаяк. Села батарея, сбита настройка частоты.",Y.dev_rm4.description),anomalyNote:B("Чистый прибор без аномалий.",Y.dev_rm4.anomalyNote)}},{id:"v_oleg",name:B("Незнакомец #2 («Олег»)",Y.v_oleg.name),claimedCallsign:B("СБ-22",Y.v_oleg.claimedCallsign),portraitUrl:"./assets/guests/full_oleg.png",cabinPortraitUrl:"./assets/guests/cabin_guest.jpg",faceRig:{...dm,mouth:[.52,.808,.032,.007],neckY:.77,headPivot:[.51,.79],eyeBehavior:"shifty"},threat:"dangerous_human",isMimic:!1,suitColor:14256696,hasBreathFog:!0,pupilsReactToUv:!0,uvStaticOverlay:!1,greeting:B("«Вечер добрый, хозяин. Кинул в лоток редкий счётчик. Пустишь на койку? Я тихий… а касса у тебя тут же?»",Y.v_oleg.greeting),radioAnswer:B("«ОМЕГА-4, всё по уставу. Не нервничай, я человек. У вас тут, кстати, замок на верстаке крепкий?»",Y.v_oleg.radioAnswer),radioOriginAnswer:B("«Счётчик? Да… подобрал в коридоре. Чей был? Не знаю, там номер стёрт. Какая тебе разница, если платит Компания?»",Y.v_oleg.radioOriginAnswer),radioCorridorAnswer:B("«Никого, кроме паникёра в оранжевом. Слушай, а ты тут ночами вообще один дежуришь? Напарника не прислали?»",Y.v_oleg.radioCorridorAnswer),radioCorridorClueNote:B("Олег выспрашивал, один ли диспетчер на посту и где стоит касса.",Y.v_oleg.radioCorridorClueNote),uvObservation:"",scopeClue:"",cabinOpening:B("«Уютно тут у тебя в приюте… Слушай, а ты один на весь пост? Предохранители в коридоре?»",Y.v_oleg.cabinOpening),cabinAskDevice:B("«Откуда счётчик? Да… нашёл. Спиленный номер? От ржавчины стёрлось, не лезь куда не просят.»",Y.v_oleg.cabinAskDevice),cabinAskOthers:B("«Соседи? Да плевать мне на них. Главное — где у тебя тут запасной выход и ящик с выручкой?»",Y.v_oleg.cabinAskOthers),cabinWarnMimic:B("«Эй, хозяин… я многое видел, но от этого синего инженера у меня мороз по коже. Он за пять минут ни разу не моргнул.»",Y.v_oleg.cabinWarnMimic),cabinCheckEyes:B("Взгляд бегает по замкам двери, шкафчику и твоему поясу.",Y.v_oleg.cabinCheckEyes),cabinExpelLine:B("«Тц… хитрый попался. Ну ничего, станция тесная, ещё свидимся.»",Y.v_oleg.cabinExpelLine),device:{id:"dev_stolen",archetype:"field_counter",name:B("Счётчик ПС-9",Y.dev_stolen.name),ownerName:B("Олег «Ворон»",Y.dev_stolen.ownerName),hasAnomaly:!1,isStolenContraband:!0,trayNote:B("В лотке: счётчик ПС-9. На месте заводской бирки свежие царапины от напильника.",Y.dev_stolen.trayNote),buyPrice:45,baseSellValue:40,repairedSellValue:75,anomalyPurgeBounty:0,anomalyPenaltyIfSold:55,caseColor:7027244,accentColor:14910532,description:B("Серийная бирка на корпусе затёрта напильником.",Y.dev_stolen.description),anomalyNote:B("Не аномалия, но меченый краденый лом!",Y.dev_stolen.anomalyNote)}},{id:"v_mimic",name:B("Незнакомец #3 («Инженер»)",Y.v_mimic.name),claimedCallsign:B("ТЕХ-02",Y.v_mimic.claimedCallsign),portraitUrl:"./assets/guests/full_mimic.png",cabinPortraitUrl:"./assets/guests/cabin_guest.jpg",faceRig:{...fm,mouth:[.431,.808,.027,.011],neckY:.775,headPivot:[.42,.79],eyeBehavior:"mimic"},threat:"mimic",isMimic:!0,suitColor:6976130,hasBreathFog:!1,pupilsReactToUv:!1,uvStaticOverlay:!0,greeting:B("«…открой. за мной что-то идёт. забери прибор из лотка. открой.»",Y.v_mimic.greeting),radioAnswer:B("«…ОМЕГА-3. Всё в норме. Открой шлюз. За мной что-то идёт. Всё в норме.»",Y.v_mimic.radioAnswer),radioOriginAnswer:B("«Откуда прибор? …Откуда прибор? Он тёплый. Забери из лотка. Открой шлюз.»",Y.v_mimic.radioOriginAnswer),radioCorridorAnswer:B("«В коридоре тихо. В коридоре очень тепло. Я шёл сюда один… один… один.»",Y.v_mimic.radioCorridorAnswer),radioCorridorClueNote:B("Инженер назвал код «ОМЕГА-3» и сказал, что в замёрзшем коридоре «очень тепло».",Y.v_mimic.radioCorridorClueNote),uvObservation:"",scopeClue:"",cabinOpening:B("«Ты вскрыл мой ящик? Я же говорил — это просто старый счётчик. Подойди ближе.»",Y.v_mimic.cabinOpening),cabinAskDevice:B("«Прибор тёплый. Он поёт. Он хочет остаться на твоём столе.»",Y.v_mimic.cabinAskDevice),cabinAskOthers:B("«Соседи… спят. Очень тихо дышат. Я слушаю, как они дышат, чтобы научиться.»",Y.v_mimic.cabinAskOthers),cabinCheckEyes:B("Зрачки абсолютно неподвижны. Он не моргает, и стекло визора совершенно сухое.",Y.v_mimic.cabinCheckEyes),cabinExpelLine:B("«…открой… открой… открой…»",Y.v_mimic.cabinExpelLine),device:{id:"dev_ps9",archetype:"field_counter",name:B("Счётчик поля ПС-9",Y.dev_ps9.name),ownerName:B("Инженер",Y.dev_ps9.ownerName),hasAnomaly:!0,trayNote:B("В лотке: ПС-9. Корпус неестественно чистый, без пыли и царапин.",Y.dev_ps9.trayNote),buyPrice:35,baseSellValue:75,repairedSellValue:135,anomalyPurgeBounty:95,anomalyPenaltyIfSold:90,caseColor:4543046,accentColor:8110728,description:B("Из-под крышки доносится тихий ритмичный гул. Корпус тёплый на ощупь.",Y.dev_ps9.description),anomalyNote:B("ОБНАРУЖЕНО СПЯЩЕЕ ЭХО-ЯДРО! Сбрось в утилизатор ради премии (+95 ¤)!",Y.dev_ps9.anomalyNote)}},{id:"v_marta",name:B("Незнакомка #4 («Марта»)",Y.v_marta.name),claimedCallsign:B("СБ-29",Y.v_marta.claimedCallsign),portraitUrl:"./assets/guests/full_marta.png",cabinPortraitUrl:"./assets/guests/cabin_guest.jpg",faceRig:{...hm,mouth:[.502,.804,.026,.007],neckY:.765,headPivot:[.5,.78],eyeBehavior:"human"},threat:"safe_human",isMimic:!1,suitColor:11683894,hasBreathFog:!0,pupilsReactToUv:!0,uvStaticOverlay:!1,greeting:B("«Последний рейс! У тебя до утра местечко есть? Я компостер в лоток положила.»",Y.v_marta.greeting),radioAnswer:B("«ОМЕГА-4. Я честно сдала смену, просто на шлюз буря села — пустишь или выкупишь прибор?»",Y.v_marta.radioAnswer),radioOriginAnswer:B("«С моей развозки. На последней остановке он билет зажевал. Пришлось дырки карандашом тыкать.»",Y.v_marta.radioOriginAnswer),radioCorridorAnswer:B("«На переборке какой-то тип в серо-охристом комбезе тёрся у моего шкафчика. Пропал мой счётчик ПС-9 — если принесёт кто с затёртой биркой, не бери!»",Y.v_marta.radioCorridorAnswer),radioCorridorClueNote:B("Марта: у неё украли счётчик ПС-9 (тип в серо-охристом скафандре), могли спилить бирку.",Y.v_marta.radioCorridorClueNote),uvObservation:"",scopeClue:"",cabinOpening:B("«Фух, наконец-то тишина. Хороший у тебя приют, только держи ухо востро ночью.»",Y.v_marta.cabinOpening),cabinAskDevice:B("«Билет вытащила, а пуансон так внизу и остался. У меня полсмены народ ездил по одному билету.»",Y.v_marta.cabinAskDevice),cabinAskOthers:B("«Хорошо хоть буря к утру стихает. Если ночь переживём спокойно — оставлю тебе надбавку за приют.»",Y.v_marta.cabinAskOthers),cabinWarnLooter:B("«Подожди… тот мужик у шкафчика — это ОН тёрся у моего отсека! У него мой пропавший ПС-9! Не оставляй его здесь на ночь!»",Y.v_marta.cabinWarnLooter),cabinWarnMimic:B("«Слышишь, как тихо стало? Этот инженер даже не дышит. Мне кажется, он не человек…»",Y.v_marta.cabinWarnMimic),cabinCheckEyes:B("Спокойный прямой взгляд, ровное дыхание, лёгкая испарина на внутренней стороне визора.",Y.v_marta.cabinCheckEyes),cabinExpelLine:B("«Поняла, без обид — пережду в переборке.»",Y.v_marta.cabinExpelLine),nightGratitudeTip:20,nightGratitudeNote:B("Марта спокойно переждала бурю и оставила плату за койку на столе (+20 ¤).",Y.v_marta.nightGratitudeNote),device:{id:"dev_krot",repair:"punch",archetype:"radio_beacon",name:B("Билетный компостер",Y.dev_krot.name),ownerName:B("Марта",Y.dev_krot.ownerName),hasAnomaly:!1,trayNote:B("В лотке компостер с развозки. В щели застрял уголок билета.",Y.dev_krot.trayNote),buyPrice:45,baseSellValue:65,repairedSellValue:120,anomalyPurgeBounty:0,anomalyPenaltyIfSold:0,caseColor:7027244,accentColor:14910532,description:B("Пуансон заклинило. Билет не проходит в щель.",Y.dev_krot.description),anomalyNote:B("На обрывке билета видна только цена проезда.",Y.dev_krot.anomalyNote)}}],ES=[{id:"v2_pavel",name:B("Незнакомец #5 («Дед Павел»)",Y.v2_pavel.name),claimedCallsign:B("СБ-07",Y.v2_pavel.claimedCallsign),portraitUrl:"./assets/guests/full_oleg.png",cabinPortraitUrl:"./assets/guests/cabin_guest.jpg",visualTint:[.88,.94,1.04],faceRig:{...dm,mouth:[.52,.808,.032,.007],neckY:.77,headPivot:[.51,.79],eyeBehavior:"human"},threat:"safe_human",isMimic:!1,suitColor:9347250,hasBreathFog:!0,pupilsReactToUv:!0,uvStaticOverlay:!1,greeting:B("«Кхе… Павел со связи. Магнитофон возьмёшь за ночлег? У меня клапан в шлеме обмерзает.»",Y.v2_pavel.greeting),radioAnswer:B("«ДЕЛЬТА-9! Кхе… фильтр обледенел, еле говорю. Код сменили в шесть утра, я его на манжете нацарапал.»",Y.v2_pavel.radioAnswer),radioOriginAnswer:B("«С ретранслятора Б-7. Я на нём приветы домой записывал. Слышишь, мотор жужжит? А плёнка стоит.»",Y.v2_pavel.radioOriginAnswer),radioCorridorAnswer:B('«За поворотом кто-то звал диспетчера… кричал "ОМЕГА-4, открой", будто не знает, что смена кончилась. Не ведись на вчерашний код!»',Y.v2_pavel.radioCorridorAnswer),radioCorridorClueNote:B("Павел: в коридоре кто-то выкрикивал вчерашний код ОМЕГА-4.",Y.v2_pavel.radioCorridorClueNote),uvObservation:"",scopeClue:"",cabinOpening:B("«Ох, тепло-то как… Спасибо, сынок. Снаружи труба совсем звенит — буря сильнее вчерашней.»",Y.v2_pavel.cabinOpening),cabinAskDevice:B("«Пассик, поди, лопнул. Если запустишь, дай дослушать. Там под конец жена смеётся.»",Y.v2_pavel.cabinAskDevice),cabinAskOthers:B("«В такую ночь главное — не верить одному только коду. Умные твари научились подслушивать рацию.»",Y.v2_pavel.cabinAskOthers),cabinWarnLooter:B("«Постой… этот Виктор из техбригады! Его выгнали с D6 за слив чужих счётчиков и взлом ящиков — не оставляй его здесь на ночь!»",Y.v2_pavel.cabinWarnLooter),cabinWarnMimic:B("«Сынок, приглядись к соседу… В каюте пар изо рта идёт, а у него стекло сухое как кость. И не моргает.»",Y.v2_pavel.cabinWarnMimic),cabinCheckEyes:B("Слезящиеся от холода глаза, часто моргает, дыхание сбитое и тёплое.",Y.v2_pavel.cabinCheckEyes),cabinExpelLine:B("«Вот так, значит… Ну, не поминай лихом, дотяну до 4-го шлюза…»",Y.v2_pavel.cabinExpelLine),nightGratitudeTip:35,nightGratitudeNote:B("Дед Павел переждал шторм, подтянул клеммы на щите и оставил на столе +35 ¤.",Y.v2_pavel.nightGratitudeNote),device:{id:"dev2_rm4m",repair:"tape",archetype:"radio_beacon",name:B("Катушечный магнитофон",Y.dev2_rm4m.name),ownerName:B("Дед Павел",Y.dev2_rm4m.ownerName),hasAnomaly:!1,trayNote:B("В лотке магнитофон. На одной катушке выцвела наклейка.",Y.dev2_rm4m.trayNote),buyPrice:45,baseSellValue:70,repairedSellValue:135,anomalyPurgeBounty:0,anomalyPenaltyIfSold:0,caseColor:15127220,accentColor:15049795,description:B("Мотор работает вхолостую. Оборван приводной пассик.",Y.dev2_rm4m.description),anomalyNote:B("На плёнке несколько домашних записей.",Y.dev2_rm4m.anomalyNote)}},{id:"v2_kira_mimic",name:B("Незнакомка #6 («Кира»)",Y.v2_kira_mimic.name),claimedCallsign:B("СБ-31",Y.v2_kira_mimic.claimedCallsign),portraitUrl:"./assets/guests/full_marta.png",cabinPortraitUrl:"./assets/guests/cabin_guest.jpg",visualTint:[.86,.9,1.06],faceRig:{...hm,mouth:[.502,.804,.026,.007],neckY:.765,headPivot:[.5,.78],eyeBehavior:"mimic"},threat:"mimic",isMimic:!0,suitColor:7505046,hasBreathFog:!1,pupilsReactToUv:!1,uvStaticOverlay:!0,greeting:B("«Добрый вечер, диспетчер. В лотке посадочный радар. Код смены ДЕЛЬТА-9. Впусти меня в тепло.»",Y.v2_kira_mimic.greeting),radioAnswer:B("«ДЕЛЬТА-9. Всё верно. Я человек, диспетчер. Открой дверь, пока буря не усилилась.»",Y.v2_kira_mimic.radioAnswer),radioOriginAnswer:B("«С вышки. Я вела корабль на посадку. Экран погас. Корабль всё ещё на подходе.»",Y.v2_kira_mimic.radioOriginAnswer),radioCorridorAnswer:B("«Буря прижала, кислород на нуле — забирай маяк РМ-4 или пусти переночевать! Там больше никого нет.»",Y.v2_kira_mimic.radioCorridorAnswer),radioCorridorClueNote:B("Кира повторила вчерашние слова Кости про РМ-4. Сама принесла радар.",Y.v2_kira_mimic.radioCorridorClueNote),uvObservation:"",scopeClue:"",cabinOpening:B("«Здесь так хорошо слышно, как ты дышишь. Я посижу здесь. Не выключай лампу.»",Y.v2_kira_mimic.cabinOpening),cabinAskDevice:B("«Экран тёмный. А я всё равно вижу метку. Она уже у самых дверей.»",Y.v2_kira_mimic.cabinAskDevice),cabinAskOthers:B("«Соседи говорят слишком быстро. Я запоминаю новые слова. ДЕЛЬТА-9.»",Y.v2_kira_mimic.cabinAskOthers),cabinCheckEyes:B("Глаза широко открыты и не следят за лампой. Ни одного моргания.",Y.v2_kira_mimic.cabinCheckEyes),cabinExpelLine:B("«…ДЕЛЬТА-9… ДЕЛЬТА-9… открой…»",Y.v2_kira_mimic.cabinExpelLine),device:{id:"dev2_kira_ps9",repair:"radar",archetype:"field_counter",name:B("Посадочный радар",Y.dev2_kira_ps9.name),ownerName:B("Кира",Y.dev2_kira_ps9.ownerName),hasAnomaly:!0,trayNote:B("В лотке радар с вышки. Экран тёмный, корпус слегка дрожит.",Y.dev2_kira_ps9.trayNote),buyPrice:40,baseSellValue:80,repairedSellValue:145,anomalyPurgeBounty:110,anomalyPenaltyIfSold:95,caseColor:4082762,accentColor:8110728,description:B("Экран погас. Из корпуса через равные промежутки доносятся щелчки.",Y.dev2_kira_ps9.description),anomalyNote:B("Под УФ виден чужой модуль. Извлечение принесёт 110 ¤.",Y.dev2_kira_ps9.anomalyNote)}},{id:"v2_viktor",name:B("Незнакомец #7 («Виктор»)",Y.v2_viktor.name),claimedCallsign:B("ТЕХ-19",Y.v2_viktor.claimedCallsign),portraitUrl:"./assets/guests/full_mimic.png",cabinPortraitUrl:"./assets/guests/cabin_guest.jpg",visualTint:[1.08,.96,.86],faceRig:{...fm,mouth:[.422,.806,.026,.007],neckY:.775,headPivot:[.42,.79],eyeBehavior:"shifty"},threat:"dangerous_human",isMimic:!1,suitColor:9073750,hasBreathFog:!0,pupilsReactToUv:!0,uvStaticOverlay:!1,greeting:B("«Здорово, коллега! Весы оценщика за тридцать пять. Или давай за койку, я до пересменки.»",Y.v2_viktor.greeting),radioAnswer:B("«ДЕЛЬТА-9, без вопросов! Слушай, у тебя рубильник на верстак из приюта доступен или только с пульта?»",Y.v2_viktor.radioAnswer),radioOriginAnswer:B("«Списали на приёмке. Пломбу об косяк сшиб. Тут у вас любой груз боком протаскивать надо.»",Y.v2_viktor.radioOriginAnswer),radioCorridorAnswer:B("«Видел старика с кашлем и кого-то в оранжевом. Кстати, ты выручку в сейфе держишь или прямо в столе?»",Y.v2_viktor.radioCorridorAnswer),radioCorridorClueNote:B("Виктор просил 35 ¤ за весы без пломбы. Спрашивал, где лежит выручка.",Y.v2_viktor.radioCorridorClueNote),uvObservation:"",scopeClue:"",cabinOpening:B("«Отлично, переночую у шкафчика. Ты иди отдыхай, я тихий — сам закрою защёлку.»",Y.v2_viktor.cabinOpening),cabinAskDevice:B("«Датчик там сдох. Я на них кусок свинца положил, а они мне ноль. Покупатель чуть не заплакал.»",Y.v2_viktor.cabinAskDevice),cabinAskOthers:B("«Дед болтливый попался, не слушай его. А вот девка эта странная — глаз не сводит с двери.»",Y.v2_viktor.cabinAskOthers),cabinWarnMimic:B("«Слушай, я сам не святой, но рядом с этим… кем бы он ни был… спать не буду. У него дыхания вообще нет.»",Y.v2_viktor.cabinWarnMimic),cabinCheckEyes:B("Живые зрачки, но взгляд постоянно соскальзывает на замок шкафчика и твои карманы.",Y.v2_viktor.cabinCheckEyes),cabinExpelLine:B("«Да пошёл ты со своим приютом! Сам разбирайся со штормом!»",Y.v2_viktor.cabinExpelLine),device:{id:"dev2_stolen_ps9",repair:"scale",archetype:"field_counter",name:B("Весы оценщика",Y.dev2_stolen_ps9.name),ownerName:B("Виктор",Y.dev2_stolen_ps9.ownerName),hasAnomaly:!1,isStolenContraband:!0,trayNote:B("В лотке весы без пломбы. Под царапинами ещё читается «ТЕХ-19».",Y.dev2_stolen_ps9.trayNote),buyPrice:35,baseSellValue:45,repairedSellValue:80,anomalyPurgeBounty:0,anomalyPenaltyIfSold:65,caseColor:7027244,accentColor:14910532,description:B("Сломан датчик веса. Даже под нагрузкой показания остаются на нуле.",Y.dev2_stolen_ps9.description),anomalyNote:B("Краденый корпоративный лом — штраф при сдаче!",Y.dev2_stolen_ps9.anomalyNote)}},{id:"v2_echo_kostya",name:B("Незнакомец #8 («Костя?»)",Y.v2_echo_kostya.name),claimedCallsign:B("СБ-14",Y.v2_echo_kostya.claimedCallsign),portraitUrl:"./assets/guests/full_kostya.png",cabinPortraitUrl:"./assets/guests/cabin_guest.jpg",visualTint:[.84,.88,1.06],faceRig:{...um,mouth:[.52,.802,.028,.007],neckY:.765,headPivot:[.52,.78],eyeBehavior:"mimic"},threat:"mimic",isMimic:!0,suitColor:13658952,hasBreathFog:!1,pupilsReactToUv:!1,uvStaticOverlay:!0,greeting:B("«Привет… это я, Костя. Я вернулся. Чайник у вас ещё работает? Я плеер принёс.»",Y.v2_echo_kostya.greeting),radioAnswer:B("«Код? ОМЕГА-4… нет… ДЕЛЬТА-9. Руки дрожат, просто впусти в тепло. Чайник ещё работает?»",Y.v2_echo_kostya.radioAnswer),radioOriginAnswer:B("«Мой плеер. СБ-14. Он тёплый. Он поёт. Просто открой дверь, я чуть не сдох в коридоре.»",Y.v2_echo_kostya.radioOriginAnswer),radioCorridorAnswer:B("«Там никого нет. Там очень тепло. Я ждал тебя всю смену. Открой.»",Y.v2_echo_kostya.radioCorridorAnswer),radioCorridorClueNote:B("«Костя?» сначала назвал вчерашний код ОМЕГА-4 и говорил про «тёплый коридор».",Y.v2_echo_kostya.radioCorridorClueNote),uvObservation:"",scopeClue:"",cabinOpening:B("«Спасибо, что впустил… Чайник работает? Я научился улыбаться, как вчера. Посмотри.»",Y.v2_echo_kostya.cabinOpening),cabinAskDevice:B("«СБ-14. Он тёплый. Он зовёт остальных к шлюзу.»",Y.v2_echo_kostya.cabinAskDevice),cabinAskOthers:B("«Они все скоро заснут. Очень тихо.»",Y.v2_echo_kostya.cabinAskOthers),cabinCheckEyes:B("Лицо знакомое, но взгляд мёртво застыл в одной точке. Ни моргания, ни дыхания.",Y.v2_echo_kostya.cabinCheckEyes),cabinExpelLine:B("«…чайник остыл… открой… открой…»",Y.v2_echo_kostya.cabinExpelLine),device:{id:"dev2_echo_rm4",repair:"cassette",archetype:"field_counter",name:B("Кассетный плеер",Y.dev2_echo_rm4.name),ownerName:B("Костя?",Y.dev2_echo_rm4.ownerName),hasAnomaly:!0,trayNote:B("В лотке плеер. На краске нацарапано «СБ-14». Корпус горячий.",Y.dev2_echo_rm4.trayNote),buyPrice:40,baseSellValue:85,repairedSellValue:150,anomalyPurgeBounty:120,anomalyPenaltyIfSold:100,caseColor:5391960,accentColor:12745712,description:B("Сломана воспроизводящая головка. Сквозь корпус слышен ровный гул.",Y.dev2_echo_rm4.description),anomalyNote:B("Под УФ виден чужой модуль. Извлечение принесёт 120 ¤.",Y.dev2_echo_rm4.anomalyNote)}}];function GT(s){return s===2?ES:AS}const RS=`
#include <common>
#ifdef USE_COLOR
varying vec3 vPaint;
#endif
#include <skinning_pars_vertex>
#ifdef COUNTER_FINISH
uniform mat4 uCounterSpace;
varying vec3 vPanelPos,vBench;
#endif
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec2 vUv;

void main() {
  #ifdef USE_COLOR
    vPaint = color.rgb;
  #endif
  #ifdef COUNTER_FINISH
    vPanelPos = position;
  #endif
  vUv = uv;
  vec3 objectNormal = normal;
  vec3 transformed = position;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 wp = modelMatrix * vec4(transformed, 1.0);
  #ifdef COUNTER_FINISH
    vBench=(uCounterSpace*wp).xyz;
  #endif
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,CS=`
precision highp float;

uniform vec3 uBaseColor;
#ifdef USE_COLOR
varying vec3 vPaint;
#endif
uniform vec3 uShadowColor;
uniform vec3 uWarmLight;
uniform vec3 uKeyDir;
uniform vec3 uLampPos;
uniform vec3 uLampColor;
uniform float uLampRange;
uniform float uLampStrength;
uniform vec3 uEmissive;
uniform float uGloss;
uniform float uMetallic;
uniform float uUvStrength;
uniform float uMoodDark;
uniform float uDoorClip;
uniform sampler2D uMap;
uniform float uHasMap;
uniform sampler2D uAoMap;
uniform float uHasAoMap;
#ifdef COUNTER_FINISH
uniform sampler2D uWear;
uniform vec4 uCounterBounce, uCounterSignals;
#ifdef TRANSFER_CASE
uniform vec3 uCarriage;
#endif
#ifdef TRANSFER_CARRIAGE
uniform vec2 uTrayState;
#endif
varying vec3 vPanelPos,vBench;
// Signed distance outside the footprint of a casting, in desk coordinates.
float gap(vec2 pos,vec2 origin,vec2 halfSize) {
  vec2 q=abs(pos-origin)-halfSize;
  return max(q.x,q.y);
}
#endif
varying vec3 vWorldNormal;
varying vec3 vWorldPos;
varying vec2 vUv;

float halftoneDot(vec2 fragCoord, float coverage) {
  float s = 0.70710678;
  vec2 rot = vec2(
    fragCoord.x * s - fragCoord.y * s,
    fragCoord.x * s + fragCoord.y * s
  );
  vec2 cell = fract(rot / 5.5) - 0.5;
  return smoothstep(coverage - 0.06, coverage + 0.06, length(cell));
}

void main() {
  if (uDoorClip > 0.5 && vWorldPos.x < -0.82) discard;
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(cameraPosition - vWorldPos);

  vec3 albedo = uBaseColor;
  #ifdef USE_COLOR
    albedo *= vPaint;
  #endif
  if (uHasMap > 0.5) {
    albedo *= texture2D(uMap, vUv).rgb;
  }

  // Cycles-baked Ambient Occlusion (R channel, Non-Color)
  float ao = 1.0;
  if (uHasAoMap > 0.5) {
    ao = texture2D(uAoMap, vUv).r;
  }

  // Combine subtle directional ambient fill + real physical local desk/airlock lamp
  vec3 toLamp = uLampPos - vWorldPos;
  float lampDist = length(toLamp);
  vec3 L = normalize(toLamp);
  float atten = clamp(1.0 - (lampDist / max(uLampRange, 0.1)), 0.0, 1.0);
  atten = atten * atten;

  float lampNdl = dot(N, L) * 0.5 + 0.5;
  float dirNdl = dot(N, normalize(uKeyDir)) * 0.5 + 0.5;
  float lightVal = mix(dirNdl * 0.55, lampNdl * (0.30 + 0.90 * atten), clamp(uLampStrength, 0.0, 1.0));

  // Push Cycles-occluded recesses/joints smoothly into the cel shadow band!
  lightVal *= mix(0.46, 1.04, smoothstep(0.18, 0.92, ao));

  // Crisp 3-band K-06 cel quantization + subtle 45-degree comic halftone ONLY on shadow edge
  float shadowEdge = smoothstep(0.30, 0.41, lightVal);
  float inTrans = smoothstep(0.25, 0.33, lightVal) * (1.0 - smoothstep(0.38, 0.46, lightVal));
  float dotMask = halftoneDot(gl_FragCoord.xy, 0.25);
  float bandShadow = mix(shadowEdge, shadowEdge * mix(0.78, 1.0, dotMask), inTrans * 0.65);

  float bandLit = smoothstep(0.58, 0.68, lightVal);

  // Rich K-06 plum-violet shadow -> warm midtone -> honey-lit enamel
  float darkMul = mix(1.0, 0.50, uMoodDark);
  vec3 deepShadow = albedo * uShadowColor * darkMul * (0.52 + 0.48 * atten);
  vec3 midTone = albedo * vec3(0.92, 0.85, 0.86) * mix(1.0, 0.80, uMoodDark) * (0.68 + 0.32 * atten);
  vec3 litTone = albedo * uWarmLight * mix(vec3(1.0), uLampColor, 0.45);

  vec3 col = mix(deepShadow, midTone, bandShadow);
  col = mix(col, litTone, bandLit);

  // Plum-violet crevice ink darkening from baked AO (adds huge sculptural depth to bolts & seams!)
  float aoCrevice = smoothstep(0.20, 0.78, ao);
  col = mix(col * uShadowColor * 0.62, col, mix(0.38, 1.0, aoCrevice));

  // Crisp Kettle-style enamel specular reflection patch (suppressed inside AO cavities)
  vec3 H = normalize(L + V);
  float ndh = max(dot(N, H), 0.0);
  float specThresh = mix(0.96, 0.88, uGloss);
  float specBand = smoothstep(specThresh, specThresh + 0.016, ndh) * bandLit * (0.4 + 0.6 * atten) * aoCrevice;
  vec3 specCol = mix(vec3(1.0, 0.97, 0.90), albedo + vec3(0.35), uMetallic);
  col += specCol * specBand * mix(0.18, 0.48, uGloss);

  // Delicate silhouette rim light
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
  float rimMask = smoothstep(0.48, 0.68, fresnel) * (0.3 + 0.7 * atten) * (0.45 + 0.55 * aoCrevice);
  vec3 rimColor = mix(vec3(0.98, 0.82, 0.60), vec3(0.60, 0.46, 1.0), uUvStrength);
  col += rimColor * rimMask * 0.22;

  // UV inspection lamp shift
  if (uUvStrength > 0.01) {
    float uvPool = clamp(atten * 1.15, 0.15, 1.0);
    vec3 uvTint = mix(vec3(0.28, 0.18, 0.62), vec3(0.68, 0.56, 1.0), uvPool);
    col = mix(col, col * uvTint * 1.45 + vec3(0.04, 0.02, 0.12) * uvPool, uUvStrength * 0.84);
  }

  #ifdef COUNTER_FINISH
    // Object-space grain travels with the drawer. Rub through the bevels first.
    vec2 p = vec2(vPanelPos.x+.61*vPanelPos.y,vPanelPos.z+.86*vPanelPos.y);
    float grain=texture2D(uWear,p*vec2(.88,1.65)).r;
    float scuff=texture2D(uWear,p*vec2(1.6,4.2)).r;
    float top=smoothstep(.35,.91,N.y);
    float bevel=1.-smoothstep(.84,1.,max(max(abs(N.x),abs(N.y)),abs(N.z)));
    float wear=smoothstep(.574,.757,grain*.63+scuff*.37);
    float shine=bevel*wear;
    float key=smoothstep(.32,.89,N.y+.33*N.z+.21*N.x);
    float rub=texture2D(uWear,p*vec2(.33,.56)).r;
    float chipped=smoothstep(.569,.624,.45*rub+.33*grain+.22*scuff);
    float polish=bevel*(.12+.78*wear)*(.26+.74*key);
    #if COUNTER_FINISH == 4
      // Recessed gunmetal around the window. Keep the centre clear.
      float x=abs(vPanelPos.x),y=vPanelPos.y;
      float gasket=1.-smoothstep(.895,.918,x);
      float rolled=exp(-abs(x-.9)*89.);
      float scuffed=smoothstep(.55,.664,rub+.14*(grain-.5));
      float lower=(1.-smoothstep(.91,1.53,y))*(1.-smoothstep(.95,1.36,x));
      col*=.67+.34*grain+.13*scuffed;
      col+=uLampStrength*vec3(.041,.032,.048)*(.16+.51*scuffed)*(.26+.54*key)*bevel;
      col+=uLampStrength*vec3(.037,.022,.028)*rolled*(.13+.84*scuffed);
      col+=lower*mix(vec3(.003,.011,.014)*uCounterBounce.y,vec3(.033,.014,.006)*uCounterBounce.x,step(0.,vPanelPos.x))*(1.-gasket*.83);
      col*=.6+.4*smoothstep(.002,.021,abs(x-.986));
      col*=vec3(.4,.59,.78);
      col+=vec3(.032,.086,.146)*uLampStrength*bevel*rolled*(.42+.58*scuffed);
      shine*=.06;
    #elif COUNTER_FINISH == 3
      // Dark lacquer, plated edges and bare metal exposed on high points.
      float value=max(albedo.r,albedo.b);
      col=max(col,albedo*vec3(.225,.155,.209)*uLampStrength);
      col*=.67+.1*grain+.26*rub;
      float foot=smoothstep(.008,.066,vBench.y);
      col*=.67+.33*foot;
      col*=1.-.39*bevel*(1.-key);
      col+=vec3(.19,.109,.051)*key*bevel*smoothstep(.41,.57,rub)*uLampStrength;
      col*=.64+.36*smoothstep(-.43,.13,N.y);
      col=mix(col,vec3(.063,.033,.03),chipped*(.071+.39*bevel)*smoothstep(.06,.27,value));
      col+=vec3(.153,.113,.079)*polish*smoothstep(.035,.19,value);
      col+=vec3(.025,.013,.008)*smoothstep(.65,.77,scuff)*top*smoothstep(.24,.62,value);
      shine*=.23;
    #elif COUNTER_FINISH == 1
      // Enamel wings: localized contact shadows, especially under the
      // raised switch deck. No shadow planes above the pickable controls.
      vec2 q=vPanelPos.xz;
      float edge=min(.935-abs(q.x),abs(q.x)-.329);
      float contact=gap(q,vec2(.602,.009),vec2(.247,.178));
      contact=min(contact,gap(q,vec2(-.711,.197),vec2(.153,.082)));
      contact=min(contact,gap(q,vec2(-.437,-.019),vec2(.106,.092)));
      contact=min(contact,gap(q,vec2(-.433,.2),vec2(.078,.06)));
      contact=min(contact,gap(q,vec2(-.747,-.02),vec2(.175,.083)));
      float seating=(.23+.77*smoothstep(-.005,.014,contact))
                   *(.46+.54*smoothstep(.0,.072,contact));
      seating*=.38+.62*smoothstep(.001,.036,edge);
      float abrasion=1.-smoothstep(.003,.051,min(edge,abs(q.y-.222)));
      float palm=min(length((q-vec2(.598,.219))*vec2(4.3,17.)),
                     length((q-vec2(-.69,.195))*vec2(5.,11.)));
      float worn=top*(1.-smoothstep(.26,1.18,palm+.38*(grain-.5)));
      float flake=smoothstep(.625,.669,.60*rub+.31*grain+.09*scuff+.031*abrasion);
      col*=mix(vec3(.098,.071,.135),vec3(.67,.474,.306),top)*(.69+.19*grain+.36*rub);
      col+=vec3(.092,.048,.019)*worn*(.4+rub)*uLampStrength;
      col=mix(col,vec3(.089,.043,.027),flake*(.14+.52*abrasion+.21*bevel));
      col*=mix(1.,seating,top);
      shine*=.38;
    #else
      col*=mix(vec3(.22,.15,.235),vec3(.44,.34,.33),top)*(.58+.42*grain+.32*rub);
      col+=vec3(.052,.031,.023)*smoothstep(.71,.81,scuff)*top;
      col+=vec3(.18,.115,.062)*polish;
      shine*=.32;
      #ifdef SWITCH_DECK
        // Local footprints on the tilted casting. Socket, indicator bank,
        // pivot plate and legends remain seated when their lights go out.
        vec2 q=vPanelPos.xz;
        float seat=length(q-vec2(.5,-.02))-.063;
        seat=min(seat,gap(q,vec2(.627,-.02),vec2(.029,.086)));
        seat=min(seat,gap(q,vec2(.76,-.02),vec2(.0825,.0875)));
        seat=min(seat,gap(q,vec2(.5,.119),vec2(.112,.047)));
        seat=min(seat,gap(q,vec2(.76,.119),vec2(.1,.047)));
        col*=.16+.84*smoothstep(-.003,.024,seat);
        col*=.62+.38*smoothstep(.001,.066,seat);
      #endif
    #endif
    // Let the emitted light from the instruments survive the room cutout.
    col*=mix(vec3(.095,.12,.20),vec3(1.),uCounterBounce.w);
    #if COUNTER_FINISH != 4
      // Soft spill from the two displays. Unlike the finish itself, the
      // bounce stays fixed in space when the knobs or carriage move.
      vec3 scope=(vBench-vec3(-.761,.155,.058))*vec3(3.9,4.7,5.6);
      vec3 crt=(vBench-vec3(.991,.19,-.142))*vec3(3.18,3.8,3.2);
      vec3 cold=vec3(.003,.053,.064)*exp(-dot(scope,scope));
      vec3 gold=vec3(.18,.066,.013)*exp(-dot(crt,crt));
      float edgeLight=.19+.6*max(N.y,0.)+.55*bevel;
      col+=(cold*uCounterBounce.y+gold*uCounterBounce.x)*edgeLight*(.32+.94*albedo);
      // The enamel picks up colour from the nearest active control. Cut
      // the falloff at its socket so the opposite bank stays unlit.
      vec3 lamp=vec3(0.);
      if(vBench.x>.32){
        vec3 permit=(vBench-vec3(.485,.16,.012))*vec3(7.7,10.,7.1);
        vec3 reject=(vBench-vec3(.716,.131,.142))*vec3(7.5,12.,11.);
        lamp+=vec3(.012,.43,.39)*uCounterSignals.z*max(0.,1.-dot(permit,permit));
        lamp+=vec3(.27,.042,.005)*uCounterSignals.w*max(0.,1.-dot(reject,reject));
      }else if(vBench.x<-.31){
        vec3 violet=(vBench-vec3(-.487,.145,-.038))*vec3(10.,7.,8.);
        vec3 radio=(vBench-vec3(-.387,.145,-.038))*vec3(12.,7.,8.);
        lamp+=vec3(.133,.055,.52)*uCounterSignals.x*max(0.,1.-dot(violet,violet));
        lamp+=vec3(.007,.31,.23)*uCounterSignals.y*max(0.,1.-dot(radio,radio));
      }
      col+=lamp*edgeLight*(.17+.8*albedo);
      col+=uLampStrength*vec3(.103,.061,.025)*bevel*key*(.06+.88*chipped);
      #ifdef TRANSFER_CASE
        // The channel and the hood share a local origin. Shade the sill
        // separately from the contact of the sliding pan and its two shoes.
        vec3 q=vec3(abs(vPanelPos.x),vPanelPos.yz);
        float toward=1.-smoothstep(.20,.57,abs(q.z-.167));
        float wing=smoothstep(.285,.3,q.x);
        float back=1.-smoothstep(-.32,-.21,q.z);
        vec2 rel=vec2(q.y,q.z-uCarriage.z);
        float pan=gap(rel,vec2(-.013,.064),vec2(.055,.218));
        float under=1.-smoothstep(-.11,.157,q.z);
        float touched=1.-smoothstep(-.024,.055,pan);
        float rail=1.-smoothstep(.032,.086,abs(q.x-.206));
        float shade=mix(.56,.93,max(wing,rail))*touched*(1.-smoothstep(.05,.178,q.y));
        col*=1.-.77*shade;
        col*=1.-.72*under*(1.-smoothstep(.06,.13,q.y));
        if(q.y>.091 && q.y<.28){
          float lip=abs(q.y-.107);
          float panel=smoothstep(.014,.059,lip)*(1.-smoothstep(.19,.265,q.y));
          float stroke=smoothstep(.38,.67,rub+.14*(grain-.5));
          float cheek=wing*(1.-top)*panel*toward;
          col+=uLampStrength*vec3(.099,.051,.035)*cheek*(.34+.67*stroke);
          col*=1.-.43*wing*(1.-smoothstep(.001,.012,lip));
          col+=uLampStrength*vec3(.107,.071,.04)*bevel*wing*stroke*panel;
          // Wear along the folded cover in front of the window, under its shadow.
          float cover=back*top*(1.-smoothstep(.16,.18,q.y));
          col*=1.-.69*cover*smoothstep(.196,.278,q.x);
          float patina=(.24+.76*stroke)*smoothstep(-1.04,-.73,q.z);
          col+=cover*vec3(.066,.035,.021)*patina*uLampStrength*(1.-smoothstep(.16,.28,q.x));
        }
      #endif
      #ifdef TRANSFER_CARRIAGE
        // Shadow of the stationary lip moves across the pan during delivery.
        float clear=smoothstep(-.19,.084,vBench.z);
        col*=.24+.76*clear;
        if(vPanelPos.y<-.02 && abs(vPanelPos.x)>.135 && abs(vPanelPos.x)<.232){
          float rail=abs(fract((abs(vPanelPos.x)-.146)/.018+.5)-.5);
          float oil=texture2D(uWear,vPanelPos.xz*vec2(16.,.23)).r;
          float run=top*(1.-smoothstep(.131,.159,abs(vPanelPos.z-.05)));
          col*=1.-.58*run*smoothstep(.08,.38,rail);
          col+=vec3(.21,.125,.061)*run*(1.-smoothstep(.04,.16,rail))*smoothstep(.36,.64,oil)*uLampStrength;
        }
        if(uTrayState.y>0. && vPanelPos.y<-.02){
          vec2 offset=vPanelPos.xz-vec2(.004,uTrayState.y+.006);
          vec2 box=mat2(.93,.37,-.37,.93)*offset;
          float occlusion=1.-smoothstep(-.008,.049,gap(box,vec2(0.),vec2(.083,.064)));
          col*=1.-.86*occlusion*top;
        }
        vec3 strip=(vec3(abs(vPanelPos.x),vPanelPos.yz)-vec3(.174,.012,.309))*vec3(10.,19.,21.);
        col+=vec3(.206,.074,.009)*uTrayState.x*max(0.,1.-dot(strip,strip))*(.21+bevel);
      #endif
    #endif
    col+=uLampStrength*vec3(.19,.132,.076)*shine;
  #endif
  #ifdef BAKELITE
    // Polished resin carries a sharp reflection and a softer edge highlight.
    float spec=clamp(dot(N,normalize(V+vec3(.39,.75,.32))),0.,1.);
    float rim=1.-smoothstep(.0,.34,abs(dot(N,V)));
    col+=uLampStrength*vec3(1.,.79,.53)*(.65*pow(spec,128.)+.092*pow(spec,15.)+.09*rim);
  #endif
  col += uEmissive;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,gm=`
#include <common>
#include <skinning_pars_vertex>
attribute vec3 aSmoothNormal;
uniform float uOutlineWidth;
varying vec3 vWorldPos;
void main() {
  vec3 objectNormal = normalize(aSmoothNormal);
  vec3 transformed = position;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  transformed += normalize(objectNormal) * uOutlineWidth;
  vec4 wp = modelMatrix * vec4(transformed, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,vm=`
precision mediump float;
uniform vec3 uOutlineColor;
uniform float uDoorClip;
varying vec3 vWorldPos;
void main() {
  if (uDoorClip > 0.5 && vWorldPos.x < -0.82) discard;
  gl_FragColor = vec4(uOutlineColor, 1.0);
}
`,ud=new WeakMap;function pu(s){const e=ud.get(s);if(e)return e;const t=s.getAttribute("position"),n=s.getAttribute("normal");if(!t||!n)return s;const i=new Map,r=new Array(t.count);for(let l=0;l<t.count;l++){const c=Math.round(t.getX(l)*5e3),u=Math.round(t.getY(l)*5e3),h=Math.round(t.getZ(l)*5e3),f=`${c},${u},${h}`;r[l]=f;const d=i.get(f);d?(d[0]+=n.getX(l),d[1]+=n.getY(l),d[2]+=n.getZ(l)):i.set(f,[n.getX(l),n.getY(l),n.getZ(l)])}const o=new Float32Array(t.count*3);for(let l=0;l<t.count;l++){const c=i.get(r[l]),u=Math.hypot(c[0],c[1],c[2])||1;o[l*3]=c[0]/u,o[l*3+1]=c[1]/u,o[l*3+2]=c[2]/u}const a=s.clone();return a.setAttribute("aSmoothNormal",new Ot(o,3)),ud.set(s,a),a}function HT(){return{uvStrength:{value:0},moodDark:{value:.28},doorClip:{value:0},keyDir:{value:new I(.35,.82,.58).normalize()},lampPos:{value:new I(.34,1.46,.86)},lampColor:{value:new Ue(16773330)},lampRange:{value:2.35},lampStrength:{value:.92}}}function Yr(s,e,t={}){const n=new Ue(s),i=new Ue(t.shadowColor??6441606),r=new Ue(t.emissive??0);return new Sn({vertexShader:RS,fragmentShader:CS,uniforms:{uBaseColor:{value:n},uShadowColor:{value:i},uWarmLight:{value:new Ue(1.06,1,.92)},uKeyDir:e.keyDir,uLampPos:e.lampPos,uLampColor:e.lampColor,uLampRange:e.lampRange,uLampStrength:e.lampStrength,uEmissive:{value:r},uGloss:{value:t.gloss??.35},uMetallic:{value:t.metallic??0},uUvStrength:e.uvStrength,uMoodDark:e.moodDark,uDoorClip:e.doorClip,uMap:{value:t.map??null},uHasMap:{value:t.map?1:0},uAoMap:{value:t.aoMap??null},uHasAoMap:{value:t.aoMap?1:0}}})}function hd(s,e=.0016,t=1379106){const n=new Sn({vertexShader:gm,fragmentShader:vm,uniforms:{uOutlineWidth:{value:e},uOutlineColor:{value:new Ue(t)},uDoorClip:{value:0}},side:Yt}),i=new At(pu(s.geometry),n);i.name=`${s.name}_InkOutline`,i.userData.isInkOutline=!0,i.raycast=()=>{},s.add(i)}function PS(s,e,t={}){const n=t.outlineWidth??.0016,i=t.skipOutlineNames??[],r=new Sn({vertexShader:gm,fragmentShader:vm,uniforms:{uOutlineWidth:{value:n},uOutlineColor:{value:new Ue(1379106)},uDoorClip:e.doorClip},side:Yt}),o=[];s.traverse(a=>{a.isMesh&&o.push(a)});for(const a of o){if(a.userData.isInkOutline)continue;const l=a.material;if(!l||!l.color)continue;let c=l.color.clone();if(t.overrideColors){for(const[g,x]of Object.entries(t.overrideColors))if(a.name.includes(g)||l.name.includes(g)){c=x;break}}let u=l.map??null;if(t.overrideMaps){for(const[g,x]of Object.entries(t.overrideMaps))if(a.name.includes(g)||l.name.includes(g)){u=x;break}}const h=l.aoMap??null;h&&(h.anisotropy=8);const f=l.metalness??0,d=Math.max(.18,1-(l.roughness??.5)),p=l.emissive?l.emissive.clone().multiplyScalar(l.emissiveIntensity??1):new Ue(0),v=Yr(c,e,{gloss:d,metallic:f,emissive:p,map:u,aoMap:h});if(v.name=l.name,a.material=v,!(n<=0||i.some(g=>a.name.includes(g)||l.name.includes(g))))if(a.isSkinnedMesh){const g=a;g.frustumCulled=!1;const x=new co(pu(g.geometry),r);x.name=`${g.name}_InkOutline`,x.userData.isInkOutline=!0,x.frustumCulled=!1,x.raycast=()=>{},x.position.copy(g.position),x.quaternion.copy(g.quaternion),x.scale.copy(g.scale),x.bind(g.skeleton,g.bindMatrix),(g.parent??s).add(x)}else{const g=new At(pu(a.geometry),r);g.name=`${a.name}_InkOutline`,g.userData.isInkOutline=!0,g.raycast=()=>{},a.add(g)}}}function LS(){const s=document.createElement("canvas");s.width=1024,s.height=640;const e=s.getContext("2d");e.fillStyle="#24313a",e.fillRect(0,0,1024,640);const t=e.createRadialGradient(512,330,40,512,330,380);t.addColorStop(0,"rgba(65, 92, 104, 0.32)"),t.addColorStop(1,"rgba(18, 22, 32, 0.35)"),e.fillStyle=t,e.fillRect(0,0,1024,640),e.strokeStyle="rgba(130, 186, 190, 0.14)",e.lineWidth=1.5;for(let r=48;r<=976;r+=32)e.beginPath(),e.moveTo(r,40),e.lineTo(r,600),e.stroke();for(let r=40;r<=600;r+=32)e.beginPath(),e.moveTo(48,r),e.lineTo(976,r),e.stroke();e.strokeStyle="rgba(235, 211, 179, 0.32)",e.lineWidth=2.5,e.strokeRect(48,40,928,560),e.strokeStyle="rgba(235, 211, 179, 0.45)",e.setLineDash([12,8]),e.strokeRect(272,136,480,368),e.setLineDash([]),e.strokeStyle="#e5a443",e.lineWidth=4;const n=[[272,136,1,1],[752,136,-1,1],[272,504,1,-1],[752,504,-1,-1]];for(const[r,o,a,l]of n)e.beginPath(),e.moveTo(r,o+l*24),e.lineTo(r,o),e.lineTo(r+a*24,o),e.stroke();e.fillStyle="rgba(235, 211, 179, 0.65)",e.font='bold 20px "Segoe UI", Consolas, sans-serif',e.fillText(B("ЗОНА ПРИЁМКИ И ПРОВЕРКИ // ПОСТ 04","INTAKE & INSPECTION // POST 04"),66,76),e.fillStyle="rgba(229, 164, 67, 0.72)",e.font="bold 16px Consolas, monospace",e.fillText(B("КЛАСС ДОПУСКА: К-06","CLEARANCE: K-06"),760,75),e.fillStyle="rgba(138, 198, 198, 0.48)",e.fillText(`0    50   100  150  200  250  300 ${B("мм","mm")}`,274,532),e.strokeStyle="rgba(230, 238, 240, 0.10)",e.lineWidth=1.2;for(let r=0;r<24;r++){const o=240+Math.random()*540,a=140+Math.random()*340;e.beginPath(),e.moveTo(o,a),e.lineTo(o+(Math.random()-.5)*48,a+(Math.random()-.5)*24),e.stroke()}const i=new vi(s);return i.colorSpace=Pt,i.anisotropy=8,i}function IS(){const s=document.createElement("canvas");s.width=512,s.height=512;const e=s.getContext("2d");e.fillStyle="#3c344d",e.fillRect(0,0,512,512),e.strokeStyle="#241d31",e.lineWidth=4,e.strokeRect(4,4,504,504),e.beginPath(),e.moveTo(256,0),e.lineTo(256,512),e.stroke(),e.fillStyle="#292238";for(const[n,i]of[[24,24],[232,24],[280,24],[488,24],[24,488],[488,488]])e.beginPath(),e.arc(n,i,6,0,Math.PI*2),e.fill();e.strokeStyle="rgba(235, 211, 179, 0.08)",e.lineWidth=2;for(let n=0;n<18;n++){const i=Math.random()*512,r=Math.random()*512;e.beginPath(),e.moveTo(i,r),e.lineTo(i+30+Math.random()*50,r+(Math.random()-.5)*14),e.stroke()}const t=new vi(s);return t.wrapS=t.wrapT=ms,t.repeat.set(3,1.5),t.colorSpace=Pt,t.anisotropy=8,t}function NS(){const s=document.createElement("canvas");s.width=1024,s.height=512;const e=s.getContext("2d");e.fillStyle="#272036",e.fillRect(0,0,1024,512),e.fillStyle="#312942";for(let i=24;i<1e3;i+=248)e.fillRect(i,28,224,456),e.strokeStyle="#181124",e.lineWidth=4,e.strokeRect(i,28,224,456);e.fillStyle="#1b1428";for(let i=296;i<720;i+=22)for(let r=120;r<340;r+=22)e.beginPath(),e.arc(i,r,3.2,0,Math.PI*2),e.fill();e.fillStyle="#1b1428",e.strokeStyle="#110a1c",e.lineWidth=3;const t=(i,r,o,a,l)=>{e.fillStyle="#5a556b",e.fillRect(i-o*.25,r,o*.5,a),e.strokeRect(i-o*.25,r,o*.5,a),e.fillStyle=l,e.fillRect(i-o*.5,r+a*.55,o,a*.45),e.strokeRect(i-o*.5,r+a*.55,o,a*.45)};t(340,130,22,135,"#d95b26"),t(420,125,28,148,"#e5a443"),t(610,132,24,132,"#54b0aa"),t(676,126,26,142,"#d95b26"),e.fillStyle="#ebd3b3",e.fillRect(272,54,480,38),e.strokeStyle="#181124",e.lineWidth=3,e.strokeRect(272,54,480,38),e.fillStyle="#231b30",e.font='bold 21px "Segoe UI", Consolas, sans-serif',e.fillText(B("МАСТЕРСКАЯ ШЛЮЗА · ПОСТ 04","AIRLOCK WORKSHOP · POST 04"),344,80),e.fillStyle="#c88c38",e.fillRect(0,412,1024,14),e.fillStyle="#181124",e.fillRect(0,410,1024,3),e.fillRect(0,426,1024,3);const n=new vi(s);return n.colorSpace=Pt,n.anisotropy=8,n}function DS(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d"),t=e.createRadialGradient(128,128,18,128,128,120);t.addColorStop(0,"rgba(14, 8, 26, 0.82)"),t.addColorStop(.6,"rgba(18, 10, 32, 0.45)"),t.addColorStop(1,"rgba(18, 10, 32, 0.0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const n=new vi(s);return n.colorSpace=Pt,n}function WT(){const s=document.createElement("canvas");s.width=1024,s.height=680;const e=s.getContext("2d");e.clearRect(0,0,1024,680),e.strokeStyle="rgba(20, 11, 34, 0.55)",e.lineWidth=4,e.strokeRect(20,20,984,640),e.fillStyle="#ebd3b3",e.font='bold 22px "Segoe UI", Consolas, sans-serif',e.textAlign="center",e.fillStyle="#e5a443",e.fillRect(464,34,96,36),e.strokeStyle="#150b22",e.lineWidth=3,e.strokeRect(464,34,96,36),e.fillStyle="#1e162b",e.font="bold 23px Consolas, monospace",e.fillText(B("РМ-4","RM-4"),512,60),e.fillStyle="#e2d6ea",e.font="bold 19px Consolas, monospace",e.fillText(B("СЕТЬ","POWER"),544,364);const t=774,n=492;e.strokeStyle="#ebd3b3",e.fillStyle="#ebd3b3",e.lineWidth=3.5;for(let r=0;r<=10;r++){const o=-Math.PI*1.12+r/10*Math.PI*1.24,a=128,l=r%2===0?148:138;e.beginPath(),e.moveTo(t+Math.cos(o)*a,n+Math.sin(o)*a),e.lineTo(t+Math.cos(o)*l,n+Math.sin(o)*l),e.stroke()}e.fillStyle="rgba(235, 211, 179, 0.35)";for(const[r,o,a]of[[44,620,4],[966,78,3],[488,636,3.5],[156,355,2.5]])e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill();const i=new vi(s);return i.colorSpace=Pt,i.anisotropy=8,i}function qT(){const s=document.createElement("canvas");s.width=512,s.height=320;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,0,320);t.addColorStop(0,"#5bb9b2"),t.addColorStop(.22,"#8ce6dc"),t.addColorStop(1,"#6ec9c2"),e.fillStyle=t,e.fillRect(0,0,512,320);const n=e.createLinearGradient(0,0,0,48);n.addColorStop(0,"rgba(22, 14, 38, 0.45)"),n.addColorStop(1,"rgba(22, 14, 38, 0)"),e.fillStyle=n,e.fillRect(0,0,512,48);const i=256,r=285;e.strokeStyle="#1c152e",e.lineWidth=4,e.beginPath(),e.arc(i,r,178,-Math.PI*.8,-Math.PI*.2),e.stroke(),e.strokeStyle="#1f9e4c",e.lineWidth=16,e.beginPath(),e.arc(i,r,178,-Math.PI*.42,-Math.PI*.32),e.stroke(),e.strokeStyle="#1c152e",e.fillStyle="#1c152e",e.font="bold 20px Consolas, monospace",e.textAlign="center";const o=["-20","","-10","","0","","+3","",B("МАКС","MAX")];for(let l=0;l<=8;l++){const c=-Math.PI*.8+l/8*Math.PI*.6,u=l%2===0;e.lineWidth=u?4:2.5,e.beginPath(),e.moveTo(i+Math.cos(c)*162,r+Math.sin(c)*162),e.lineTo(i+Math.cos(c)*(u?198:188),r+Math.sin(c)*(u?198:188)),e.stroke(),o[l]&&e.fillText(o[l],i+Math.cos(c)*136,r+Math.sin(c)*136+6)}e.fillStyle="#176e36",e.font="bold 18px Consolas, monospace",e.fillText(B("ЗАХВАТ","LOCK"),330,128),e.fillStyle="rgba(28, 21, 46, 0.72)",e.font="bold 18px Consolas, monospace",e.fillText(B("S-МЕТР · РМ-4","S-METER · RM-4"),256,250);const a=new vi(s);return a.colorSpace=Pt,a.anisotropy=8,a}function XT(){const s=document.createElement("canvas");s.width=256,s.height=160;const e=s.getContext("2d");e.fillStyle="#f3dab2",e.fillRect(0,0,256,160),e.strokeStyle="#251c35",e.lineWidth=6,e.strokeRect(8,8,240,144),e.fillStyle="#251c35",e.font="bold 20px Consolas, monospace",e.textAlign="left",e.fillText("9V",20,34),e.fillStyle="#4c435d",e.fillRect(216,16,14,7);const t=new vi(s);return t.colorSpace=Pt,t.anisotropy=8,t}function US(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256),e.save(),e.beginPath(),e.moveTo(108,0),e.lineTo(148,0),e.lineTo(256,256),e.lineTo(0,256),e.closePath(),e.clip();const t=e.createLinearGradient(0,0,0,256);t.addColorStop(0,"rgba(255, 240, 200, 0.72)"),t.addColorStop(.35,"rgba(255, 215, 145, 0.26)"),t.addColorStop(1,"rgba(255, 200, 120, 0.0)"),e.fillStyle=t,e.fillRect(0,0,256,256),e.globalCompositeOperation="destination-in";const n=e.createRadialGradient(128,95,22,128,128,128);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.75,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,256,256),e.restore();const i=new vi(s);return i.colorSpace=Pt,i}function OS(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(255, 255, 255, 1)"),t.addColorStop(.4,"rgba(255, 230, 150, 0.85)"),t.addColorStop(1,"rgba(255, 160, 40, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new vi(s);return n.colorSpace=Pt,n}function YT(s,e){const t=new xn;s.add(t);const n=Yr(16777215,e,{map:IS(),gloss:.22}),i=Yr(16777215,e,{map:LS(),gloss:.16}),r=Yr(16777215,e,{map:NS(),gloss:.15}),o=Yr(15914928,e,{gloss:.42}),a=new At(new fi(2.6,.08,1.25),n);a.position.set(0,.72,.56),t.add(a);const l=new At(new fi(2.62,.036,.045),o);l.position.set(0,.752,1.18),hd(l,.002),t.add(l);const c=new At(new fi(1.18,.012,.72),i);c.position.set(0,.766,.58),hd(c,.0018),t.add(c);const u=new At(new Zi(.62,.34),new ui({map:DS(),transparent:!0,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,.774,.56),t.add(u);const h=new At(new Zi(2.4,1.2),r);h.position.set(0,1.32,.02),t.add(h);const f=new ui({map:US(),color:16765580,transparent:!0,opacity:.28,depthWrite:!1,blending:ka,side:En}),d=new Zi(.84,.62);d.translate(0,-.31,0);const p=new At(d,f);p.position.set(.34,1.18,.44),p.rotation.z=-.58,p.renderOrder=3,t.add(p);const v=28,m=new Float32Array(v*3),g=new Float32Array(v*3),x=new Float32Array(v);for(let S=0;S<v;S++)m[S*3+1]=-99,x[S]=0;const M=new Et;M.setAttribute("position",new Ot(m,3));const y=new Gu({map:OS(),color:16764782,size:.042,transparent:!0,opacity:.95,depthWrite:!1,blending:ka}),b=new vp(M,y);b.renderOrder=6,t.add(b);let T=null,_=!0;const w=new Ue(16765580),A=new Ue(10121983);return{group:t,attachPropsGlb(S){t.add(S),S.traverse(R=>{R.name==="SM_WBP_SpareBattery"&&(T=R,T.visible=_)})},setSpareBatteryVisible(S){_=S,T&&(T.visible=S)},spawnSparkBurst(S,R=16764782){y.color.setHex(R);const C=t.worldToLocal(S.clone());for(let L=0;L<v;L++){m[L*3]=C.x+(Math.random()-.5)*.05,m[L*3+1]=C.y+(Math.random()-.5)*.05,m[L*3+2]=C.z+(Math.random()-.5)*.05;const D=Math.random()*Math.PI*2,F=.25+Math.random()*.55;g[L*3]=Math.cos(D)*F,g[L*3+1]=.35+Math.random()*.65,g[L*3+2]=Math.sin(D)*F,x[L]=.45+Math.random()*.35}M.getAttribute("position").needsUpdate=!0},update(S,R,C){f.color.copy(w).lerp(A,C),f.opacity=(.26+.14*C)*(.96+Math.sin(R*9)*.04);let L=!1;for(let D=0;D<v;D++)x[D]>0&&(L=!0,x[D]-=S,g[D*3+1]-=1.8*S,m[D*3]+=g[D*3]*S,m[D*3+1]+=g[D*3+1]*S,m[D*3+2]+=g[D*3+2]*S,x[D]<=0&&(m[D*3+1]=-99));L&&(M.getAttribute("position").needsUpdate=!0)}}}const KT=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,$T=`
precision highp float;
uniform sampler2D uMap;
uniform float uTime;
uniform float uLampFlicker;
uniform float uLampSwing;
uniform float uUvStrength;
uniform vec2 uParallax;
uniform float uDreadShadow;
uniform float uStormMode;
uniform float uWarmSpill;
varying vec2 vUv;

void main() {
  // 1-point perspective tunnel depth: near=1.0 at outer walls/floor/ceiling, far=0.04 at central hatch (0.50, 0.44)
  vec2 fromVanish = (vUv - vec2(0.50, 0.44)) * vec2(1.45, 1.75);
  float tunnelDepth = clamp(length(fromVanish), 0.05, 1.0);
  // Bold 2.5D depth-map parallax displacement (foreground icicle walls shift noticeably more than distant hatch!)
  vec2 uv = vUv + uParallax * (tunnelDepth - 0.35) * vec2(0.052, 0.032);
  uv = clamp(uv, vec2(0.008), vec2(0.992));

  vec3 col = texture2D(uMap, uv).rgb;

  // Night 2 storm mood: colder deep indigo-violet corridor shadow grade + subtle distant red emergency strobe!
  if (uStormMode > 0.01) {
    col *= mix(vec3(1.0), vec3(0.76, 0.80, 1.04), uStormMode * 0.72);
    float farRed = (0.5 + 0.5 * sin(uTime * 3.8)) * exp(-distance(uv, vec2(0.50, 0.56)) * 4.8) * uStormMode;
    col += vec3(0.36, 0.04, 0.06) * farRed * 0.65;
  }

  // Dynamic swinging warm-amber glow cone sweeping across the corridor walls & grates
  vec2 lampPos = vec2(0.50 + uLampSwing * 0.065, 0.80);
  float dLamp = distance(uv * vec2(1.12, 1.0), lampPos * vec2(1.12, 1.0));
  float lampCone = exp(-dLamp * dLamp * 3.4) * uLampFlicker;
  float beamDir = smoothstep(0.84, 0.10, uv.y) * exp(-pow((uv.x - (0.50 + uLampSwing * 0.15)) * 2.1, 2.0));
  col *= (0.64 + lampCone * 0.48 + beamDir * 0.28 * uLampFlicker);
  col += vec3(0.11, 0.068, 0.016) * (lampCone + beamDir * 0.36 * uLampFlicker);

  // Warm station interior light spilling in from the offscreen left entry vestibule when admitting a guest!
  if (uWarmSpill > 0.01) {
    float leftGlow = smoothstep(0.52, 0.0, uv.x) * smoothstep(0.04, 0.25, uv.y) * smoothstep(0.96, 0.68, uv.y);
    col += vec3(0.42, 0.24, 0.06) * leftGlow * uWarmSpill;
  }

  // Ominous distant corridor shadow walking past the far hatch + faint red bulkhead emergency strobe!
  if (uDreadShadow > 0.01) {
    float sx = 0.49 + sin(uTime * 0.85) * 0.08;
    vec2 sd = (uv - vec2(sx, 0.43)) / vec2(0.040, 0.115);
    float sil = exp(-dot(sd, sd) * 1.9) * uDreadShadow;
    col = mix(col, vec3(0.01, 0.005, 0.02), sil * 0.92);
    float redPulse = (0.5 + 0.5 * sin(uTime * 4.5)) * exp(-distance(uv, vec2(0.50, 0.49)) * 7.5) * uDreadShadow;
    col += vec3(0.45, 0.05, 0.07) * redPulse;
  }

  // Rolling floor mist inside the corridor perspective
  float mistBand = smoothstep(0.56, 0.14, uv.y) * smoothstep(0.02, 0.16, uv.y);
  float wave1 = sin(uv.x * 7.5 + uTime * 0.48) * 0.5 + 0.5;
  float wave2 = sin(uv.x * 13.0 - uTime * 0.31 + uv.y * 5.0) * 0.5 + 0.5;
  float mist = mistBand * (0.35 + 0.65 * wave1 * wave2) * 0.13;
  col = mix(col, vec3(0.32, 0.37, 0.50), mist);

  // UV floodlight wash through the airlock glass
  if (uUvStrength > 0.01) {
    vec3 uvCol = col * vec3(0.54, 0.44, 1.25) + vec3(0.03, 0.015, 0.09);
    col = mix(col, uvCol, uUvStrength * 0.82);
  }

  // Deep viewport edge vignette for glass tunnel depth
  vec2 c = vUv * 2.0 - 1.0;
  float vig = 1.0 - dot(c * vec2(0.62, 0.68), c * vec2(0.62, 0.68)) * 0.58;
  col *= clamp(vig, 0.32, 1.0);

  #ifdef MOTEL
    float halo=length((uv-vec2(.5,.81))*vec2(1.84,1.));
    col=col*vec3(.24,.205,.174)*(.45+.55*vig)+vec3(.58,.27,.059)*exp(-halo*16.)+texture2D(uMap, uv).rgb*.8*exp(-halo*9.)*uLampFlicker;
  #endif
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`,ZT=`
precision highp float;
uniform float uTime;
uniform float uSpeed;
uniform float uOpacity;
uniform float uUvStrength;
varying vec2 vUv;

void main() {
  float t = uTime * uSpeed;
  float n1 = sin(vUv.x * 6.0 + t) * 0.5 + 0.5;
  float n2 = sin(vUv.x * 11.5 - t * 0.72 + vUv.y * 4.5) * 0.5 + 0.5;
  float n3 = sin(vUv.x * 19.0 + t * 1.3 - vUv.y * 7.0) * 0.5 + 0.5;
  float wisps = pow(n1 * 0.5 + n2 * 0.35 + n3 * 0.15, 1.5);
  float yMask = smoothstep(0.0, 0.25, vUv.y) * smoothstep(0.95, 0.18, vUv.y);
  float xMask = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
  vec3 col = mix(vec3(0.55, 0.62, 0.76), vec3(0.54, 0.46, 0.92), uUvStrength * 0.7);
  gl_FragColor = vec4(col, wisps * yMask * xMask * uOpacity);
}
`,FS=`
#ifdef MOTEL
uniform vec2 uTurn;
uniform float uProfile;
#ifdef BOOTH
uniform float uRearStride;
#ifdef REAR_WALK
uniform vec4 uLeftBoot, uRightBoot;
#endif
#endif
uniform float uLookAway;
uniform vec4 uArm;
uniform vec3 uElbow;
#endif
uniform float uBreath;
uniform float uHeadTilt;
uniform float uHeadNod;
uniform float uNeckY;
uniform vec2 uHeadPivot;
uniform float uStepBob;
uniform float uStepSway;
uniform float uLegCycle;
uniform float uKnockJolt;
#ifdef NIGHT_GUEST
  uniform vec3 uNightStride; // local heel offsets, shoulder lead
#endif

varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec3 pos = position;

  // Smooth mask splitting torso/legs from helmet/head around collar line uNeckY (~0.765 in full-body 9:16)
  float headMask = smoothstep(uNeckY - 0.03, uNeckY + 0.04, uv.y);
  float torsoMask = smoothstep(0.45, 0.56, uv.y) * (1.0 - headMask);

  // 1. Torso/chest organic breathing heave (humans breathe; mimics stay statue-frozen!)
  float chestCenter = exp(-pow((uv.y - (uNeckY - 0.12)) * 9.0, 2.0));
  pos.x *= 1.0 + uBreath * 0.030 * torsoMask * (0.35 + 0.65 * chestCenter);
  pos.y += uBreath * 0.022 * smoothstep(0.46, uNeckY, uv.y);

  // 2. Independent head/helmet rotation & slight nod around exact full-body neck pivot
  vec2 pivotLocal = vec2((uHeadPivot.x - 0.5) * 1.18, uHeadPivot.y * 2.10 - 0.04);
  vec2 rel = pos.xy - pivotLocal;
  float ca = cos(uHeadTilt * headMask);
  float sa = sin(uHeadTilt * headMask);
  vec2 rotRel = vec2(rel.x * ca - rel.y * sa, rel.x * sa + rel.y * ca);
  pos.xy = pivotLocal + rotRel;
  pos.y += uHeadNod * 0.024 * headMask;

  #ifdef REAR_WALK
    // Keep every vertex below the ankle on the same foot transform.
    // The knee moves forward when the boot lifts, the hips take the load.
    vec4 boot = uv.x < 255./540. ? uLeftBoot : uRightBoot;
    float shin = 1.-smoothstep(.21,.455,uv.y);
    float knee = smoothstep(.20,.31,uv.y)*(1.-smoothstep(.31,.43,uv.y));
    pos.xyz += boot.xyz * shin;
    pos.z -= knee * (.76 * boot.y + .032 * abs(boot.z));
    pos.y += uStepBob * .068 * (1.-shin);
  #else
    // 3. Smooth unified alternating lower-leg stride below waist (v < 0.46, ZERO seam/split!)
    float lowerMask = smoothstep(0.48, 0.08, uv.y);
    float leftLeg = smoothstep(0.55, 0.42, uv.x) * lowerMask;
    float rightLeg = smoothstep(0.45, 0.58, uv.x) * lowerMask;
    pos.y += (max(0.0, uLegCycle) * leftLeg + max(0.0, -uLegCycle) * rightLeg) * 0.085;
    pos.x += uLegCycle * (leftLeg - rightLeg) * 0.028;

    // 4. Whole-body walking gait bob + shoulder weight sway + glass-knock lunge
    #ifdef BOOTH
      pos.y += uStepBob * .068 * smoothstep(.04,.44,uv.y);
    #else
      pos.y += uStepBob * 0.068;
    #endif
  #endif
  float swayMask = smoothstep(.05,.90,uv.y);
  #ifdef BOOTH
    swayMask = mix(swayMask,smoothstep(.21,.58,uv.y),uRearStride);
  #endif
  pos.x += uStepSway * .042 * swayMask;
  pos.z += uKnockJolt * 0.055 * smoothstep(0.45, 0.85, uv.y);
  #ifdef NIGHT_GUEST
    // Transfer the hips over the planted sole. Keep the painted knee bent
    // on the swinging side, with a much smaller follow-through at the belt.
    float boot = mix(uNightStride.x, uNightStride.y, smoothstep(.47,.56,uv.x));
    float shin = 1.-smoothstep(.085,.458,uv.y);
    float knee = smoothstep(.055,.22,uv.y)*(1.-smoothstep(.22,.424,uv.y));
    pos.z += boot*shin + (abs(uLegCycle)*.086 + .062*uNightStride.z)*knee;
    pos.z += uNightStride.z*.169*smoothstep(.43,.88,uv.y);
  #endif

  #ifdef MOTEL
    #ifdef FOREARM
      // Rigid bone in grip space, including idle movement.
      pos=position;
    #else
      // Bend the underlying sleeve toward the same elbow as the cuff.
      float outer=(uv.x-uArm.z)*uArm.x;
      float sleeveWeight=(1.-smoothstep(.032,.132,outer))*smoothstep(.36,.6,uv.y)*(1.-smoothstep(.64,.756,uv.y));
      if(uArm.x!=0. && uElbow.z>0.){
        float bend=1.-smoothstep(.04,.74,uArm.y);
        float anchor=(uArm.z-.5)*1.18+uArm.x*.018;
        if(uArm.x>0.){
          float weight=smoothstep(.39,.55,uv.y)*(1.-smoothstep(.61,.74,uv.y))*(1.-smoothstep(.035,.128,outer));
          pos.x+=(-.051+.047*uArm.y)*weight;
        }else pos.x+=(uElbow.x-anchor)*sleeveWeight*bend;
      }
      // Keep the same painted silhouette throughout the turn. Compress the
      // far side and lead with the helmet before the shoulders follow.
      float helmet=smoothstep(.652,.815,uv.y);
      // A glance away from the lamp stays in the light. Only uTurn shades the exit.
      float turn=mix(uTurn.y,uTurn.x + uLookAway,helmet);
      float dx=pos.x-pivotLocal.x;
      float side=smoothstep(-.13,.14,dx);
      pos.x-=turn*(dx*mix(mix(.29,.11,side),.035,helmet)+mix(.056,.076,helmet));
      pos.y-=turn*(.027*helmet-.08*dx);
      pos.z+=turn*dx*mix(.33,.045,helmet);
      // Let the two sleeves counter-swing below the shoulders on the way out.
      #ifdef TURN_SHEET
        // Weights follow the drawn sleeve, independent of how far the hips sway.
        dx=mix(dx,(uv.x-.48)*1.18,uRearStride);
      #endif
      float armWeight=smoothstep(.15,.256,abs(dx))*(1.-smoothstep(.45,.72,uv.y))*smoothstep(.31,.49,uv.y);
      pos.x+=armWeight*uTurn.y*sign(dx)*uLegCycle*.067;
      #ifdef NIGHT_GUEST
        // The gloved arm has its own elbow. Swing the other sleeve from
        // the shoulder, and counter-rotate the chest on the landing.
        float roll=uNightStride.z*uLegCycle;
        pos.z+=roll*(armWeight*sign(dx)*.172 + dx*.20*torsoMask);
        pos.y+=roll*dx*.087*torsoMask;
      #endif
      // The near sleeve runs through the centre of the side drawing.
      float sleeve=(1.-smoothstep(.084,.19,abs(uv.x-.52)))*smoothstep(.35,.44,uv.y);
      pos.x+=uProfile*sleeve*uLegCycle*.024*clamp((.69-uv.y)*4.,0.,1.);
      #ifdef BOOTH
        // Shoulder counter-rotation and the trailing glove follow the load.
        float swing=uRearStride*uLegCycle;
        pos.z+=swing*(armWeight*sign(dx)*.165+dx*.22*torsoMask);
        pos.x+=swing*armWeight*.038;
        pos.y+=swing*(armWeight*(sign(dx)*.037+.027*swing)+dx*.06*torsoMask);
        pos.y-=uRearStride*uStepSway*dx*.078*torsoMask;
      #endif
    #endif
  #endif
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,kS=`
precision highp float;
#ifdef MOTEL
uniform vec2 uTurn;
uniform vec4 uArm;
uniform vec3 uElbow;
#endif
uniform sampler2D uMap;
#ifdef BOOTH
uniform vec4 uExpression; // inner brow, asymmetry, eye opening, mouth corners
uniform sampler2D uRelief;
uniform float uFreeSleeve;
uniform float uPresence;
uniform float uMistFigure;
#ifdef FRONT_VISOR
uniform sampler2D uVisorArt;
#endif
#ifdef TURN_SHEET
uniform float uPoseBlend, uHelmetBlend;
#ifdef REAR_WALK
uniform vec4 uLeftBoot, uRightBoot;
#endif
uniform sampler2D uNextMap, uNextRelief;
uniform vec3 uFrom[4], uTo[4];
vec3 sectionAt(vec3 guides[4],float y){
  vec3 sleeve=mix(guides[3],guides[2],smoothstep(.49,.604,y));
  sleeve=mix(sleeve,guides[1],smoothstep(.604,.688,y));
  return mix(sleeve,guides[0],smoothstep(.73,.81,y));
}
float remapSeam(float x,vec3 guide,vec3 source,float radius){
  // Translate the whole sleeve at this height. Only the cloth outside
  // the sleeve changes width as the arm passes in front of the chest.
  float dx=x-guide.y;
  float span=dx<0. ? guide.y-guide.x : guide.z-guide.y;
  float src=dx<0. ? source.y-source.x : source.z-source.y;
  // A narrow strip outside the cuff may be smaller than the protected
  // band. An unchanged drawing must still map to itself.
  float stretch=clamp(1.+(src-span)/max(span-radius,.05),.64,1.65);
  return source.y+dx+sign(dx)*max(0.,abs(dx)-radius)*(stretch-1.);
}
#endif
#ifdef GLANCE
uniform sampler2D uPortrait;
uniform vec2 uGaze;
uniform float uGlance;
#endif
uniform mat4 uBooth;
${SS}
uniform vec4 uPendant;
uniform bool uSuitLight;
#endif
uniform float uLampFlicker;
uniform float uLampSwing;
uniform float uUvStrength;
uniform float uApproach;
uniform float uCondensation;
uniform vec4 uLeftEye;   // (u, v, rx, ry)
uniform vec4 uRightEye;  // (u, v, rx, ry)
uniform vec4 uMouth;     // (u, v, rx, ry)
uniform float uBlink;    // 0 = open, 1 = closed
uniform vec2 uEyeLook;   // shared gaze, positive right and up
uniform float uLipSlope;
uniform float uRound;
uniform bool uParted;
uniform float uTalk;     // 0..1 radio lip-sync openness
#ifdef BOOTH
uniform float uVerdict;
#endif
uniform float uDoorOpen; // 0..1 warm amber light spilling from offscreen left vestibule
uniform float uDoorClip; // 1 when walking out left into vestibule -> soft fade at bulkhead edge!
uniform vec3 uVisualTint;

varying vec2 vUv;
varying vec3 vWorldPos;

${OM}
${BM}
#ifdef BOOTH
// Deform the brows and lip corners only. The lids have their own fixed anchors.
vec2 expressionUv(vec2 uv) {
  const vec2 px=vec2(768.,-1365.);
  bool left=uv.x<.5*(uLeftEye.x+uRightEye.x);
  vec2 eye=(uv-(left?uLeftEye.xy:uRightEye.xy))*px;
  float side=left?-1.:1.;
  float outwards=side*eye.x;
  float tilt=uLipSlope!=0.?-.23:0.;
  float y=eye.y-tilt*eye.x;
  vec2 delta=vec2(0.);
  float ask=side*uExpression.y;

  if(abs(eye.x)<27. && abs(y)<45.){
    float reach=1.-smoothstep(14.,27.,abs(eye.x));
    float inner=1.-smoothstep(-15.,16.,outwards);
    float shift=clamp(uExpression.x*(.7+9.4*inner)+4.8*ask,-6.,12.)*reach;
    float line=(uParted?-19.:-15.)+(uParted?.19:-.1)*outwards-shift;
    float brow=smoothstep(-44.,line-2.,y)*(1.-smoothstep(min(line+2.,-10.),-6.,y));
    delta.x=side*brow*inner*reach*abs(uExpression.x)*1.8;
    delta.y=brow*shift;
  }
  vec2 lip=(uv-uMouth.xy)/uMouth.zw;
  if(abs(lip.x)<1.9 && abs(lip.y)<2.1){
    float corner=smoothstep(.15,.94,abs(lip.x))*(1.-smoothstep(1.,1.85,abs(lip.x)));
    float height=1.-smoothstep(.4,1.58,abs(lip.y-uLipSlope*lip.x*uMouth.z/uMouth.w));
    delta.y+=6.*corner*height*uExpression.w*(1.-.3*uTalk);
  }
  return uv+delta/px;
}

#endif

void main() {
  vec2 uv = vUv;
  float elbowInk=0.;
  // Derivatives must come from the continuous mesh, before mirroring UVs.
  // Otherwise mip filtering draws a horizontal line at the shoulder.
  vec2 artDx=dFdx(vUv),artDy=dFdy(vUv);
  #ifdef MOTEL
    #ifndef FOREARM
      #ifdef BOOTH
        // The animated forearm replaces the painted one from the elbow
        // down. Follow the negative space between sleeve and harness.
        if (uFreeSleeve > .5) {
          vec2 px=vec2(uv.x,1.-uv.y)*vec2(788.,1400.);
          float inside=(uFreeSleeve>1.5 ? 522. : 561.)+21.*smoothstep(545.,650.,px.y);
          float seam=548.-.004*pow(abs(px.x-inside-51.),2.);
          if (px.x>inside && px.y>seam) discard;
        }
      #endif
      // The upper sleeve stays continuous for the whole gesture.
      vec2 d=vec2((uv.x-uArm.z)*uArm.x,uv.y-uArm.w);
      if(uArm.x!=0. && d.x<.117 && uv.y>.36){
        if(d.y>.103){
          if(d.x<.106)discard;
        }else{
          // Register the spare sleeve at the painted armpit. Its inner
          // boundary follows the harness instead of cutting through the patch.
          float axis=uArm.x<0. ? .451 : 363./700.;
          bool hip=d.x>.057 && uv.y<.58 && textureGrad(uMap,uv,artDx,artDy).a>.5;
          if(uArm.x>0.){
            float y=(1.-uv.y)*1246.-152.;
            float inside=222.+18.*smoothstep(153.,242.,y)-12.*smoothstep(269.,296.,y);
            hip=uv.x*700.>inside || hip;
          }
          if(!hip){
            // The same upper sleeve is visible throughout the gesture.
            // Trace its lower edge relative to the moving elbow.
            if(uElbow.z>0.){
              float inset=smoothstep(.018,.116,d.x);
              float edge=uElbow.y-.14+.111*inset;
              if(uArm.x>0.){
                float along=clamp((uv.x*700.-147.)/81.,0.,1.);
                float pit=(1.-(152.+293.)/1246.)*2.1-.04;
                float outside=1.-smoothstep(142.,174.,uv.x*700.);
                edge=mix(uElbow.y-.072,pit,pow(along,1.17+2.6*uArm.y));
                edge+=.091*outside*(1.-smoothstep(.06,.45,uArm.y));
                #ifdef NIGHT_GUEST
                  // Tuck the spare cloth inside the rounded elbow as the
                  // wrist lifts across the chest, including on the downbeat.
                  edge+=.062*(1.-smoothstep(.05,.87,along))*smoothstep(.09,.47,uArm.y);
                #endif
              }
              float seam=uv.y*2.1-.04-edge;
              if(seam<0.)discard;
              elbowInk=1.-smoothstep(.002,.011,seam);
            }
            uv.x=2.*axis-uv.x;
          }
        }
      }
    #endif
  #endif

  #ifdef BOOTH
    if(uLeftEye.x>0. && uv.y>.75 && uv.y<.91) uv=expressionUv(uv);
  #endif
  vec2 sampleUv = uv;
  #ifdef NIGHT_GUEST
    float fear=uParted ? uExpression.z : 0.;
    vec2 face=vec2(uv.x,1.-uv.y)*vec2(768.,1365.);
    // Lower lip and chin tense together, leaving the helmet ring fixed.
    vec2 jaw=(face-vec2(399.,281.))/vec2(29.,12.);
    sampleUv.y+=fear*(1.-smoothstep(.15,1.,length(jaw)))*(.6+1.6*uTalk)/1365.;
  #endif

  // Expressive comic lip-sync mouth opening when speaking on radio/intercom
  float mouthDark = 0.0;
  vec3 cavityColour = vec3(0.11, 0.05, 0.09);
  #ifdef MOTEL
  // Local coordinates in painted mouth radii. The seal below Lev's chin
  // must not stretch with his lip. Kostya already has teeth painted in.
  vec2 lip = (uv-uMouth.xy)/uMouth.zw;
  if (abs(lip.x)<1.9 && abs(lip.y)<2.1 && (uParted || uTalk>.001 || abs(uRound)>.001)) {
    float local = 1.-smoothstep(.42,1.66,length(lip*vec2(.93,1.08)));
    float x = lip.x*(1.+uRound*.48*local);
    float seam = uParted ? .14-.32*x*x : uLipSlope!=0. ? uLipSlope*lip.x*uMouth.z/uMouth.w-.20*x*x : .21-.07*x*x;
    float y = seam-lip.y;
    float bow = 1.-smoothstep(.08,1.04,abs(x));
    float gap = uTalk*(uLipSlope!=0. ? .92 : 1.15)*bow;
    float top = -.25*gap, bottom = .75*gap;
    float lower = smoothstep(top-.055,bottom+.055,y);
    float painted = uParted ? .34*bow : 0.;
    float offset = mix(top+painted,bottom-painted,lower);
    float reach = uLipSlope!=0. ? 1.04 : 1.85;
    sampleUv.y += uMouth.w*offset*(1.-smoothstep(.65,reach,abs(y)));
    sampleUv.x += uMouth.z*(x-lip.x);
    float edge = min(y-top,bottom-y);
    float ink = (uParted ? .096 : .039)*smoothstep(0.,.32,bow);
    mouthDark = smoothstep(-.075,.07,edge+ink)*smoothstep(0.,.13,bow);
    float depth = (y-top)/max(gap,.06);
    float tongue = smoothstep(.5,.91,depth-.39*x*x)*smoothstep(.24,.86,gap);
    float teeth = (1.-smoothstep(.18,.36,depth+.16*x*x)) * smoothstep(.015,.095,edge);
    teeth *= (1.-smoothstep(.46,.79,abs(x)))*smoothstep(.08,.38,gap)*(1.-.91*max(0.,uRound));
    cavityColour = vec3(.034,.009,.021)+vec3(.24,.049,.043)*tongue+vec3(.34,.28,.25)*teeth;
    cavityColour *= uVisualTint;
  }
  #else
  if (uTalk > 0.03) {
    vec2 md = (uv - uMouth.xy) / uMouth.zw;
    float mr2 = dot(md, md);
    if (mr2 < 1.35) {
      float mArea = smoothstep(1.18, 0.38, mr2);
      float lowerLip = smoothstep(0.22, -0.85, md.y);
      sampleUv.y += uTalk * 0.0095 * lowerLip * mArea;
      float cavity = exp(-pow(md.y * (2.6 - uTalk * 1.3), 2.0)) * smoothstep(0.95, 0.20, abs(md.x));
      mouthDark = cavity * uTalk * 0.90;
    }
  }

  #endif
  #ifdef TURN_SHEET
    float collar=.758+.071*smoothstep(.062,.164,abs(vUv.x-.5));
    float phase=vUv.y>collar ? uHelmetBlend : uPoseBlend;
    if(phase<0.) discard;
    vec3 a=sectionAt(uFrom,vUv.y), b=sectionAt(uTo,vUv.y);
    vec3 guide=mix(a,b,phase);
    vec2 nextUv=sampleUv;
    float fit=smoothstep(.33,.445,vUv.y);
    float radius=.063*(1.-smoothstep(.69,.78,vUv.y));
    nextUv.x=mix(sampleUv.x,remapSeam(sampleUv.x,guide,b,radius),fit);
    sampleUv.x=mix(sampleUv.x,remapSeam(sampleUv.x,guide,a,radius),fit);
    #ifdef REAR_WALK
      // The rear sheet contains one planted heel and one upturned sole.
      // Reuse both below the calf, reflecting only the opposite boot.
      const float midBoot=255./540.;
      bool right=vUv.x>=midBoot;
      if(vUv.y<.31 && uMistFigure==0.){
        float roll=right ? uRightBoot.w : uLeftBoot.w;
        sampleUv.x=midBoot-abs(vUv.x-midBoot);
        nextUv.x=midBoot+abs(vUv.x-midBoot);
        nextUv.y-=21./960.*(1.-smoothstep(.10,.24,vUv.y));
        phase=mix(roll,right?1.:0.,smoothstep(.213,.31,vUv.y));
      }
    #endif
    uv=sampleUv;
    vec4 nextTex=textureGrad(uNextMap,nextUv,artDx,artDy);
    // Do not superimpose two shoulder patches or cuffs on a moving arm.
    float sleeveBand=1.-smoothstep(.70,.77,vUv.y);
    float width=mix(.19,.012,sleeveBand);
    float inkMix=smoothstep(.5-width,.5+width,phase);
    #ifdef REAR_WALK
      inkMix=smoothstep(.04,.96,phase);
    #endif
  #endif
  vec4 tex = textureGrad(uMap,sampleUv,artDx,artDy);
  #ifdef TURN_SHEET
    // Resolve a single opaque contour, even where an arm occludes the torso.
    if(mix(tex.a,nextTex.a,phase)<.5) discard;
    if(tex.a<.5) inkMix=1.;
    if(nextTex.a<.5) inkMix=0.;
  #endif
  tex.rgb*=1.-elbowInk*.78;
  #ifdef PASSPORT_CUTOUT
    // The ink pass reads alpha as the guest layer ID. Fractional coverage
    // on a depth-writing glove would cast a second outline on the suit.
    if (tex.a < .5) discard;
    tex.a = 1.;
  #endif
  #ifndef TURN_SHEET
    if (tex.a < 0.04) discard;
  #endif
  #ifdef BOOTH
    #ifdef REAR_WALK
      // Only the rear view blends over the dark floor, after the lamp has fallen off.
      if(uPresence<=0.) discard;
    #else
      if (uPresence < 1. && fract(52.982*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715)))) >= uPresence) discard;
    #endif
  #endif
  // Cleanly clip guest past the 90-deg 3D left door plane (x = -0.82, hidden behind 3D front door jamb!)
  if (uDoorClip > 0.5 && vWorldPos.x < -0.82) discard;
  vec3 col = suitColour(uMap,tex,sampleUv,(uLeftEye.xy+uRightEye.xy)*.5)*uVisualTint;

  #ifdef TURN_SHEET
    col=mix(col,suitColour(uNextMap,nextTex,nextUv,vec2(-1.))*uVisualTint,inkMix);
    tex=mix(tex,nextTex,inkMix);
    #ifdef REAR_WALK
      tex.a=uPresence;
    #else
      tex.a=1.;
    #endif
  #endif
  #ifdef GLANCE
    // Keep the side helmet and its reflections. The face is seen only
    // through the recessed, foreshortened window of the visor.
    if (uGlance > 0.) {
      vec2 lens=(uv-vec2(.467,.844))/vec2(.088,.046);
      float windowMask=1.-smoothstep(.72,1.,length(lens));
      vec2 faceUV=uGaze+vec2(lens.x*.104+.011*lens.y*lens.y+.009,lens.y*.048-.009);
      // A narrow squint as the gaze settles behind the visor.
      vec2 eye=vec2(abs(faceUV.x-uGaze.x)-.041,faceUV.y-uGaze.y);
      float lids=1.-smoothstep(.42,1.,length(eye/vec2(.032,.016)));
      faceUV.y+=eye.y*.44*lids*uGlance;
      vec4 portrait=textureGrad(uPortrait,faceUV,artDx,artDy);
      vec3 faceInk=suitColour(uPortrait,portrait,faceUV,uGaze);
      float shade=.47+.53*smoothstep(-.86,.13,lens.x);
      col+=faceInk*shade*uGlance*windowMask*vec3(.44,.40,.41);
    }
  #endif
  vec2 opening=vec2(0.);
  #ifdef BOOTH
    opening=uExpression.zy;
  #endif
  col=paintEyes(col,vUv,artDx,artDy,uEyeLook,opening);
  if (mouthDark > 0.01) {
    col = mix(col, cavityColour, mouthDark);
  }

  // Matched swinging overhead corridor ceiling lamp sweep across full-body helmet, suit & boots!
  float topLight = smoothstep(0.18, 0.94, vUv.y);
  float lampCenter = 0.50 + uLampSwing * 0.22;
  float sweepLight = exp(-pow((vUv.x - lampCenter) * 1.9, 2.0));
  vec3 ambientLit = col * mix(vec3(0.42, 0.36, 0.54), vec3(1.10, 0.98, 0.84), topLight * (0.45 + 0.55 * sweepLight)) * (0.82 + 0.22 * uLampFlicker);

  #ifdef BOOTH
  if(uSuitLight){
    vec4 shape=texture2D(uRelief,vec2(uv.x,1.-uv.y));
    #ifdef TURN_SHEET
      vec4 nextShape=texture2D(uNextRelief,vec2(nextUv.x,1.-nextUv.y));
      #ifdef REAR_WALK
        if(vUv.y<.31 && uMistFigure==0.){
          if(right) shape.r=256./255.-shape.r;
          else nextShape.r=256./255.-nextShape.r;
        }
      #endif
      shape=mix(shape,nextShape,phase);
    #endif
    vec2 xy=(shape.rg*255.-128.)/125.;
    vec3 n=normalize(vec3(xy,sqrt(max(.065,1.-dot(xy,xy)))));
    vec3 point=(uBooth*vec4(vWorldPos,1.)).xyz;
    point.z+=.6375*shape.b-.12;
    // Fixed cage light behind the glass and moving pendant on the clerk's side.
    vec3 rear=vec3(0.,2.44,-6.38)-point;
    vec3 front=uPendant.xyz-point;
    float bounce=uLampFlicker*min(.76,2.4/(.92+dot(rear,rear)));
    float rimLight=smoothstep(-.4,.46,dot(n,normalize(rear)));
    float power=uPendant.w*min(1.25,6./(1.+dot(front,front)));
    power*=pendantBeam(front,vec3(uLampSwing,0.,0.));
    float facing=smoothstep(.02,.98,dot(n,normalize(front)));
    float visor=smoothstep(.745,.81,vUv.y);
    float glint=pow(max(0.,dot(n,normalize(normalize(front)+vec3(0.,0.,1.)))),68.);
    vec3 fill=vec3(.29,.32,.49)+bounce*vec3(.26,.17,.08);
    vec3 warm=vec3(1.,.72,.4)*(bounce*rimLight*1.28+power*(.065+.67*facing));
    // The inspection lamp is on the operator side, above the switches.
    // Follow the suit relief, leaving the skin behind the glass protected.
    vec3 uvRay=vec3(-.69,1.58,-4.24)-point;
    float uvKey=uUvStrength*shape.a*smoothstep(.04,.94,dot(n,normalize(uvRay)))
      *min(1.,2.8/(1.+dot(uvRay,uvRay)));
    float gasket=1.-smoothstep(.085,.15,abs(uv.x-.5));
    float face=gasket*smoothstep(.76,.81,uv.y)*(1.-smoothstep(.87,.91,uv.y));
    warm*=1.-.39*uvKey;
    fill+=vec3(.11,.35,.82)*uvKey*(1.-.75*face);
    float edgeUV=uvKey*(1.-face)*smoothstep(.24,.76,abs(n.x));
    fill+=vec3(.04,.23,.47)*edgeUV;
    ambientLit=col*(fill+warm)+vec3(1.,.76,.46)*power*glint*mix(.011,.026,visor)*shape.a;
    #ifdef REAR_WALK
      // A low, cool reflection on the leather as each heel rolls off the steel.
      float soleEdge=(1.-smoothstep(.19,.28,vUv.y))*smoothstep(.16,.88,abs(n.x));
      ambientLit+=vec3(.012,.017,.024)*bounce*soleEdge*shape.a;
    #endif
    if(abs(uVerdict)>0.){
      // An overhead reflection retains the lamp colour even on orange fabric.
      vec3 signal=uVerdict>0.?vec3(.035,1.,.38):vec3(1.,.042,.016);
      vec3 halfRay=normalize(normalize(rear)+vec3(0.,0.,1.));
      float sheen=max(0.,dot(n,halfRay));
      float lobe=pow(sheen,mix(9.,32.,visor));
      float up=smoothstep(.04,.82,n.y);
      // Catch the painted contour and raised seams outside the coarse relief.
      vec2 lift=vec2(-.006*n.x,.009);
      vec4 above=textureGrad(uMap,sampleUv+lift,artDx,artDy);
      #ifdef TURN_SHEET
        above=mix(above,textureGrad(uNextMap,nextUv+lift,artDx,artDy),inkMix);
      #endif
      float ridge=max(0.,tex.r-above.r*above.a);
      float edge=(1.-above.a)*smoothstep(.46,.79,uv.y);
      float highlight=shape.a*(.68*up+.56*lobe+.23*rimLight+.13)+.6*edge+.72*ridge;
      float strength=abs(uVerdict)*sqrt(uVisualTint.r)*(1.-.94*face)*smoothstep(.29,.64,uv.y);
      float paint=smoothstep(.025,.33,tex.r);
      float reflection=strength*min(1.,highlight)*(.18+.82*paint);
      ambientLit=ambientLit*(1.-.86*reflection)+signal*reflection*mix(.67,.84,visor);
    }
  }
  #endif
  // Stepping out of pitch-dark corridor gloom toward the warm ceiling lamp at the glass!
  vec3 gloomSilhouette = col * vec3(0.08, 0.07, 0.14) + vec3(0.02, 0.025, 0.045) * topLight;
  #ifdef BOOTH
    col = ambientLit;
  #else
    col = mix(gloomSilhouette, ambientLit, smoothstep(0.10, 0.92, uApproach));
  #endif

  // Warm amber station light spilling from the OPEN 3D left doorway onto the guest's left flank!
  #ifdef MOTEL
    float helmet=smoothstep(.74,.8,vUv.y);
    float turn=mix(uTurn.y,uTurn.x,helmet);
    float flank=1.-smoothstep(.29,.56,vUv.x+.045*turn);
    float rim=1.-textureGrad(uMap,sampleUv-vec2(.018,.006),artDx,artDy).a;
    #ifndef BOOTH
    float shade=smoothstep(.01,.39,turn)*smoothstep(.10,.52,vUv.x+.34*turn);
    col*=mix(vec3(1.),vec3(.23,.27,.39),shade);
    #endif
    // As the visor turns away, lose facial detail in the reflected glass.
    float glass=helmet*smoothstep(.18,.74,turn)*(1.-smoothstep(.89,.94,vUv.y));
    #ifdef BOOTH
      // Only the recessed visor loses facial detail. Leave the shell in the light.
      glass=0.;
      #ifdef FRONT_VISOR
        if(turn>0. && vUv.y>.75 && vUv.y<.93){
          // The face sits behind the visor. Sweep its reflection across the eyes
          // while the rim and the helmet continue to take the signal light.
          vec2 centre=(uLeftEye.xy+uRightEye.xy)*.5-vec2(.004,.009);
          vec2 lens=(vUv-centre)/vec2(.112,.059);
          float pane=1.-smoothstep(.80,1.04,length(lens));
          float cover=smoothstep(.025,.96,turn+.11*lens.x);
          vec2 at=vec2(.466,.841)+lens*vec2(.091,.045);
          at.x+=.014*(1.-turn);
          vec3 reflection=textureGrad(uVisorArt,at,artDx,artDy).rgb;
          col=mix(col,reflection*(.35+.40*uLampFlicker)+.12*col,cover*pane);
        }
      #endif
    #endif
    col=mix(col,vec3(.006,.004,.014)+col*.068,glass);
    #ifdef TURN_SHEET
      rim=mix(rim,1.-textureGrad(uNextMap,nextUv-vec2(.018,.006),artDx,artDy).a,inkMix);
    #endif
    col+=uDoorOpen*vec3(.58,.305,.088)*(flank*.37+rim*.78)*(1.-smoothstep(.5,.8,vUv.x));
  #else
  if (uDoorOpen > 0.01) {
    float leftSide = smoothstep(0.75, 0.08, vUv.x);
    float nearDoor = smoothstep(0.25, -0.78, vWorldPos.x);
    col += vec3(0.55, 0.34, 0.10) * uDoorOpen * (0.28 * leftSide + 0.52 * nearDoor);
    if (uDoorClip > 0.5) {
      float jambFade = smoothstep(-0.82, -0.68, vWorldPos.x);
      col *= (0.45 + 0.55 * jambFade);
    }
  }

  #endif
  #ifndef BOOTH
  // UV floodlight response
  if (uUvStrength > 0.01) {
    vec3 uvTint = vec3(0.58, 0.76, 1.25);
    col = mix(col, col * uvTint + vec3(0.03, 0.02, 0.08), uUvStrength * 0.78);
  }

  #endif
  #ifdef MOTEL
    float value = dot(col,vec3(.28,.6,.12));
    // Compress reflected fill, keeping the key light on the visor and eyes.
    float tone = .57 + .25*smoothstep(.05,.085,value) + .18*smoothstep(.17,.24,value);
    col = pow(max(col,vec3(0.)),vec3(1.04,1.09,1.08))*mix(.83,1.,tone)*vec3(.94,.91,.94);
    float overhead = smoothstep(.66,.88,vUv.y);
    col *= mix(vec3(.89,.84,.93),vec3(1.,.98,.96),overhead);
    col += vec3(.0018,.001,.0035)*(1.-smoothstep(.01,.12,value));
  #endif
  // Moisture on the inside of the visor follows the helmet, independent of lip motion.
  if (uCondensation > 0.0) {
    vec2 p = (vUv - uMouth.xy) / vec2(.098, .022);
    float pane = 1.0 - smoothstep(.62, .96, length(vec2(p.x, (p.y - .48) * .86)));
    float mist = 1.0 - smoothstep(.22, 1.0, length(p) / (.72 + .35 * uCondensation));
    col = mix(col, vec3(.54, .69, .79), pane * mist * uCondensation * (.095 + .15 * uUvStrength));
  }
  #ifdef BOOTH
    // The upper rim finds the lamp first. Attenuate even visor mist and UV
    // in the unlit passage, so neither floats in front of the silhouette.
    // Top edge, lamp-side sleeve, then the recessed visor and lower folds.
    // These are overlapping light pools, without a moving horizontal cut.
    float crown = smoothstep(.87,.94,vUv.y);
    float shoulder = smoothstep(.52,.78,vUv.y)*(1.-smoothstep(.31,.53,vUv.x));
    float cloth = smoothstep(.11,.68,vUv.y);
    float early = max(crown, shoulder*.68);
    float visorRecess = (1.-smoothstep(.07,.15,abs(vUv.x-.5)))
                       * smoothstep(.74,.82,vUv.y)*(1.-smoothstep(.87,.916,vUv.y));
    float delay = .22 - .075*cloth - .14*early + .108*visorRecess;
    float exposure = .15*smoothstep(delay,delay+.32,uApproach)
                   + .85*smoothstep(.39-.10*early,.98,uApproach);
    col = mix(vec3(.001,.0006,.002), col, exposure);
    if (uMistFigure > 0.) {
      float haze = 1. - smoothstep(.015,.36,vUv.y + .024*sin(vUv.x*13.));
      float edge = 1. - texture2D(uMap, sampleUv + vec2(-.011,.013)).a;
      float sleeve = shoulder * (1.-smoothstep(.76,.82,vUv.y));
      col += uMistFigure * (vec3(.009,.015,.025)*haze + vec3(.023,.036,.054)*edge*sleeve);
    }
  #endif
  #ifdef NIGHT_GUEST
    tex.a = .72; // Preserve the suit lighting through the corridor haze pass.
  #endif
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), tex.a);
}
`;function JT(s,e,t){return it.damp(s,e,e>s?6:2.5,t)}function QT(){return new Sn({vertexShader:FS,fragmentShader:kS,transparent:!0,depthWrite:!1,uniforms:{uMap:{value:null},uElbow:{value:new I},uArm:{value:new mt(0,0,0,0)},uFreeSleeve:{value:0},uPresence:{value:1},uMistFigure:{value:0},uPoseBlend:{value:0},uHelmetBlend:{value:0},uProfile:{value:0},uRearStride:{value:0},uTurn:{value:new re},uLookAway:{value:0},uLampFlicker:{value:1},uLampSwing:{value:0},uUvStrength:{value:0},uCondensation:{value:0},uApproach:{value:0},uBreath:{value:0},uHeadTilt:{value:0},uHeadNod:{value:0},uNeckY:{value:.765},uHeadPivot:{value:new re(.52,.78)},uStepBob:{value:0},uStepSway:{value:0},uLegCycle:{value:0},uKnockJolt:{value:0},uEyeStyle:{value:0},uLeftEye:{value:new mt(.482,.846,.022,.01)},uRightEye:{value:new mt(.56,.847,.022,.01)},uMouth:{value:new mt(.52,.802,.032,.008)},uBlink:{value:0},uEyeLook:{value:new re(0,0)},uExpression:{value:new mt(0,0,0,0)},uLipSlope:{value:0},uRound:{value:0},uParted:{value:!1},uTalk:{value:0},uDoorOpen:{value:0},uDoorClip:{value:0},uVisualTint:{value:new Ue(1,1,1)}}})}const wt=3154742,Pi=4668232,wn=15115358,xs=16767900,sn=13544865,Li=15291432;function xm(s,e,t,n,i){return s.add(e),e.position.set(t,n,i),e}function It(s,e=0,t=0,n=0,i=""){const r=xm(s,new xn,e,t,n);return r.name=i,r}function Mo(s,e,t,n,i,r){return xm(s,new At(e,new ll({color:t,roughness:.65})),n,i,r)}function ke(s,e,t,n,i,r,o,a,l=2){return Mo(s,l?new ju(r,o,a,2,l):new fi(r,o,a),e,t,n,i)}function xt(s,e,t,n,i,r,o){const a=Mo(s,new al(r,r,o,48),e,t,n,i);return a.rotation.x=Math.PI/2,a}function mu(s,e,t,n,i,r,o){return Mo(s,new qu(r,o,8,64),e,t,n,i)}function vo(s,e,t,n){const i=new Tp(n.map(([r,o,a])=>new I(r,o,a)));return Mo(s,new Xu(i,40,t,8),e,0,0,0)}function el(s,e,t,n,i,r,o,a){const l=document.createElement("canvas");l.width=i*4,l.height=r*4;const c=l.getContext("2d");c.scale(4,4),c.fillStyle=o,c.fillRect(0,0,i,r),a(c);let u=71;const h=()=>(u=u*16807%2147483647)/2147483647;for(let p=0;p<i*3;p++){const v=h()*i,m=h()*r;c.fillStyle=h()<.52?"#59283859":"#ffe6b762",c.fillRect(v,m,h()*3,.25+h()*.65),p%4===0&&c.fillRect(v,p%8?0:r-2,h()*6,h()*2)}const f=Mo(s,new Zi(i,r),16777215,e,t,n),d=new vi(l);return d.colorSpace=Pt,d.anisotropy=4,f.material.map=d,f.name="Print",f}function fn(s,e,t,n,i,r,o,a="#302637",l="#ffdb9c"){return el(s,e,t,n,i,r,a,c=>{c.font="bold "+r*.73+"px monospace",c.textAlign="center",c.fillStyle=l,c.fillText(o,i/2,r*.75,i-4)})}function _m(s,e,t,n){const i=It(s,e,t,0);xt(i,wt,0,0,9,n+3,10),xt(i,Pi,0,0,17,n,10),xt(i,sn,0,0,23,n-3,3),ke(i,wt,0,n*.5,25,2,n*.65,2,0);for(let r=0;r<11;r++){const o=It(s,e,t,5);o.rotation.z=(r-5)*.4,ke(o,wt,0,n+8,0,1.3,r%5?3:6,1,0).name="Print"}return i}function BS(s){const e=It(s,-31,10,7);xt(e,wt,0,0,2,88,10),mu(e,5862773,0,0,11,81,6),xt(e,1518386,0,0,10,76,6);const t=It(e,0,0,14);t.visible=!1;for(let i=1;i<=4;i++)mu(t,7728814,0,0,0,17*i,.48).name="Print";for(let i=0;i<4;i++)ke(t,6467219,0,0,0,144,.7,1,0).rotation.z=i*Math.PI/4;const n=It(t);ke(n,11534210,0,34,2,2,68,1,0);for(const[i,r]of[[-21,31],[38,7],[-13,-49]])xt(t,15400859,i,r,2,3,2);fn(t,-21,40,2,31,9,"07","#172b32","#afff82");for(const i of[55,-7])_m(s,90,i,18);fn(s,83,-48,5,75,15,"АЗИМУТ");for(let i=0;i<6;i++)ke(s,wt,-35+i*13,-91,6,8,7,3);for(const i of[-1,1])ke(s,3362896,144*i,0,-12,18,139,41,7);return i=>{t.visible=!0,n.rotation.z=-i*1.9}}function zS(s){const e=It(s,-45,15,0);xt(e,wt,0,0,10,80,10),xt(e,sn,0,0,19,76,12);for(let r=0;r<4;r++)mu(e,9532033,0,0,25,68-r*8,1);const t=It(e,0,0,25);xt(t,wn,0,0,15,29,30),xt(t,wt,0,0,31,18,3),xt(t,wn,0,0,37,12,10),fn(t,0,0,42.4,17,9,"500");const n=It(s,77,30,0);xt(n,wt,0,0,10,48,11),xt(n,xs,0,0,16,43,4);for(let r=-10;r<=10;r++){const o=It(n);o.rotation.z=r*.19,ke(o,wt,0,36,19,1,r%5?4:9,1,0)}const i=It(n,0,0,22);i.rotation.z=1.9,ke(i,Li,0,14,0,3,34,2),xt(n,wt,0,0,24,5,4),fn(n,0,-21,19,30,11,"г"),fn(s,73,-39,6,76,23,"ТЕХ-19");for(let r=0;r<4;r++)ke(s,sn,56+r*8,-39,7,23,.9,1,0).rotation.z=.7;return fn(s,-47,-82,6,102,18,"0 — 1000 г"),_m(s,57,-79,14),r=>{i.rotation.z=1.9*Math.exp(-4*r)*Math.cos(12*r),e.position.z=-Math.min(4,r*18)}}function VS(s){ke(s,wt,0,26,10,216,125,14,7),ke(s,9194568,0,26,18,205,114,7,4),fn(s,0,59,22,178,27,"А   /   60    ▷","#eed3aa","#493743"),ke(s,Pi,0,17,24,164,43,5),fn(s,0,15,27,51,13,"▏▏▏▏▏");const e=[-57,57].map(t=>{const n=It(s,t,17,27);xt(n,xs,0,0,0,18,4),xt(n,wt,0,0,3,11,3);for(let i=0;i<3;i++)ke(n,xs,0,0,6,4,26,2,0).rotation.z=i*Math.PI/3;return xt(n,Pi,0,0,8,6,2),n});fn(s,-68,-78,5,88,21,"СБ-14","#632f3f","#ffd6ab").rotation.z=.08;for(let t=0;t<5;t++)ke(s,t===4?Li:sn,3+t*21,-77,14,18,30,18);for(let t=-3;t<=3;t++)ke(s,wt,121,t*10+20,7,9,4,3);return vo(s,Pi,4,[[-138,55,-11],[-166,52,1],[-174,-102,11],[-118,-133,19],[-100,-121,22]]),t=>{for(const n of e)n.rotation.z=-t*4}}function GS(s){ke(s,wt,-29,13,12,173,110,19,8),ke(s,9716791,-29,36,24,165,57,14,5),fn(s,-29,37,32,118,28,"0 0 0 8"),ke(s,sn,-29,-24,24,160,20,11),ke(s,wt,-29,-22,30,142,8,3);const e=It(s,-29,-56,34);el(e,0,0,0,94,69,"#ffe0a2",i=>{i.fillStyle="#75322c",i.font="bold 14px monospace",i.fillText("БИЛЕТ",20,24),i.font="12px monospace",i.fillText("034 628",20,41),i.setLineDash([3,3]),i.strokeRect(4,4,86,60)});const t=xt(e,wt,28,-19,1,5,1);t.visible=!1,ke(s,wt,96,12,13,32,120,14,8);const n=It(s,96,48,38);ke(n,sn,0,17,0,13,46,14,4),ke(n,Li,0,0,0,47,26,28,8);for(let i=-2;i<=2;i++)ke(n,8990243,i*7,0,15,2,17,2,0);return fn(s,63,-74,6,58,18,"ПУСК"),i=>{n.position.y=48-72*Math.sin(Math.min(i*4,Math.PI)),t.visible=i>.36,e.position.y=-56-Math.min(25,Math.max(0,i-.4)*50)}}const HS={punch:[GS,8468529,"#ce6944","БК"],radar:[BS,3490905,"#688e87","РЛ"],scale:[zS,2971988,"#a4b388","ВТ"],cassette:[VS,6960712,"#ce835a","МК"]};function fd(s,e,t){const n=It(s);if(e==="radar"){ke(n,sn,0,0,0,105,46,7,3),ke(n,3563620,0,0,4,94,38,5);for(let i=-4;i<=4;i++)ke(n,wn,i*6,-25,0,4,8,2,0);t&&vo(n,xs,1,[[22,18,8],[6,5,8],[10,-5,8],[-15,-18,8]])}else if(e==="punch"){ke(n,sn,-22,0,0,65,21,14);for(let i=0;i<8;i++)ke(n,wn,-43+i*5,0,1,3,31,16);ke(n,sn,27,t?-4:0,0,48,14,9).rotation.z=t?-.22:0}else if(e==="scale"){ke(n,sn,0,0,0,109,33,10,5);for(const i of[-1,1])xt(n,wt,40*i,0,6,8,3);fn(n,0,0,6,46,19,"1 kg"),vo(n,Li,2,[[-25,12,7],[-10,19,7],[t?1:26,14,7]])}else{ke(n,wn,0,0,0,109,27,4),ke(n,sn,0,0,6,55,42,15,7),ke(n,wt,0,0,14,36,23,3);for(const i of[-1,1])ke(n,t?10372136:xs,8*i,0,16,6,21,2).rotation.z=t?i*.37:0}return n}function WS(s,e,t=!1){const n=new xn;n.scale.setScalar(.00145);const i=It(n),r=It(i,0,0,45,"lid"),[o,a,l,c]=HS[s],u=s==="punch"?272:s==="scale"?308:290,h=s==="cassette"?218:232;ke(i,a,0,0,-15,u,h,49,14),ke(i,wt,0,0,7,u-9,h-9,8,4);for(const A of[-1,1])ke(i,a,A*(u/2-7),0,21,14,h-14,32,5),ke(i,a,0,A*(h/2-7),21,u-14,14,32,5);ke(r,a,0,0,-6,u,h,14,7),ke(r,xs,0,0,1,u-15,h-15,6,3),el(r,0,0,4.2,u-20,h-20,l,A=>{A.strokeStyle="#583644",A.lineWidth=1.1,A.strokeRect(2,2,u-24,h-24),A.beginPath(),A.moveTo(2,h-75),A.lineTo(u-22,h-75),A.stroke()});const f=o(r),d=[-1,1].map((A,S)=>{const R=It(r,A*(u/2-21),h/2-21,6,"screw"+S);return xt(R,wt,0,0,0,12,4),xt(R,sn,0,0,4,10,5),ke(R,wt,0,0,7,16,2,1,0).rotation.z=.7*A,R}),p=It(r,u/2-22,-78,9,"test");xt(p,wt,0,0,0,11,8);const v=xt(p,Li,0,0,6,8,6),m=It(i,0,0,19,"dirt"),g=It(i,75,60,22,"module"),x=It(i,0,0,17,"socket"),M=It(i,0,0,27,"old"),y=It(i,0,0,27,"spare"),b=[],T=It(i,226,0,0,"tray");if(!t){ke(i,2581592,0,0,11,u-32,h-32,5);const A={radar:"#3a6176",cassette:"#795044",scale:"#657148",punch:"#794c37"};el(i,0,0,14,u-38,h-38,A[s],S=>{S.strokeStyle="#ac995a",S.lineWidth=1;for(let R=0;R<16;R++){const C=6+R*7;S.beginPath(),S.moveTo(C,4),S.lineTo(C,50+R*2),S.lineTo(C+85,135+R*2),S.lineTo(C+85,h-42),S.stroke()}S.strokeStyle="#e3c88a",S.lineWidth=.6,S.font="bold 6px monospace",S.fillStyle="#ffe2a8";for(const R of[-1,1]){S.save(),S.translate(u/2-19,h/2-19),S.scale(R,R),S.strokeRect(70,-33,44,66),S.fillText("IC "+(R+2),71,-36);for(let C=0;C<7;C++)S.beginPath(),S.moveTo(112,24-C*8),S.lineTo(120,24-C*8),S.lineTo(120,37+C*3),S.lineTo(94-C*4,37+C*3),S.stroke();S.restore()}});for(const S of[-1,1]){ke(i,wt,92*S,0,19,29,60,8);for(let R=-3;R<=3;R++)ke(i,sn,92*S,R*8,18,40,3,4,0);for(let R=0;R<(S<0?1:4);R++){const C=(-100+R*22)*S,L=-74*S;xt(i,Pi,C,L,23,9,17),xt(i,sn,C,L,32,8,2);for(const D of[-1,1])ke(i,Pi,C,L,33.2,12,1,1,0).rotation.z=D*.8}vo(i,S>0?Li:wn,3,[[105*S,42*S,18],[110*S,76*S,20],[34*S,86*S,19],[15*S,63*S,18]])}if(s==="cassette"){xt(i,Pi,-65,62,20,26,10),xt(i,sn,-65,62,28,21,6),xt(i,wn,-65,62,33,8,5);for(let S=0;S<8;S++){const R=It(i,-65,62,31);R.rotation.z=S*Math.PI/4,ke(R,wt,0,15,0,3,7,2)}}else if(s==="punch"){ke(i,wt,-64,58,24,94,32,15);for(let S=0;S<11;S++)ke(i,wn,-96+6*S,58,26,4,36,19)}else{ke(i,Pi,-65,60,21,81,39,10),fn(i,-65,60,26.5,73,20,s==="scale"?"ADC • 24":"RF / 03");for(let S=0;S<10;S++)ke(i,wn,-96+7*S,38,19,3,9,5,0)}fn(i,0,42,15,77,13,c+" / 12V"),ke(x,Pi,0,0,0,122,55,5);for(const S of[-1,1])for(let R=-2;R<=2;R++)ke(x,wn,43*S,R*8,4,18,5,3);fd(M,s,!0),fd(y,s,!1),ke(T,sn,0,0,7,143,102,12,6),ke(T,6574180,0,0,13,134,93,4),fn(T,0,-36,16,80,13,c+" / 01");for(const S of s==="radar"||s==="cassette"?[-1,1]:[1]){const R=It(i,59*S,0,34,"lock"+b.length);if(b.push(R),s==="cassette")xt(R,wn,0,0,0,12,4),xt(R,sn,0,0,4,8,7);else if(s==="punch")ke(R,sn,0,0,0,7,51,6),ke(R,Li,0,19,3,22,12,10);else if(s==="scale"){vo(R,Li,2,[[1,0,0],[16,8,-2],[18,33,-7],[5,46,-12]]),ke(R,xs,0,0,0,25,26,12);for(let C=-1;C<=1;C++)ke(R,wn,0,C*7,7,15,3,2)}else{ke(R,Li,0,0,0,18,38,10);for(let C=-1;C<=1;C++)ke(R,wt,C*4,0,6,2,23,1,0)}}for(let S=-3;S<=3;S++)ke(i,wn,S*10,-53,18,8,21,6);for(let S=0;S<40;S++)xt(m,[8540215,6858119,3766371,12357725][S%4],Math.sin(S*17)*32,-53+Math.cos(S*13)*8,4+S*.1,3+S%6,3).name="Print";ke(g,wt,0,0,0,35,28,12),fn(g,0,0,6.2,32,22,"◈","#9220ae","#fff")}PS(n,e,{outlineWidth:.88,skipOutlineNames:["Print"]});const _=new Set;return n.traverse(A=>{if(!(A instanceof At))return;_.add(A.geometry),_.add(A.material);const S=A.material.uniforms?.uMap?.value;S&&_.add(S)}),{root:n,base:i,lid:r,screws:d,run:f,old:M,spare:y,dirt:m,module:g,bulb:v,locks:b,tray:T,lamp:p,dispose:()=>{for(const A of _)A.dispose();v.material.dispose()}}}const qS={punch:B("Пуансон","Punch pin"),scale:B("Датчик веса","Load cell"),radar:B("Экран","Display"),cassette:B("Головка","Tape head")},dd=B("Тест · красная кнопка справа внизу","Test · red button at bottom right"),XS={radar:[B("Раздвиньте красные защёлки","Slide red clips apart"),B("Сдвиньте защёлки к экрану","Slide clips toward screen")],scale:[B("Вытяните белый штекер вправо","Pull white plug right"),B("Вставьте штекер влево","Push plug left")],punch:[B("Потяните красный шплинт вверх","Pull red pin up"),B("Опустите шплинт","Push pin down")],cassette:[B("Паяльник · прогрейте обе точки движением","Iron · rub both joints to melt"),B("Паяльник · залудите оба вывода","Iron · rub to solder both leads")]},YS={radar:B("Развёртка есть. На экране три метки.","Sweep restored. Three contacts."),scale:B("Контрольная гиря · 500 г. Стрелка в норме.","Reference weight · 500 g. Reading correct."),punch:B("Проверочный билет пробит. Рычаг вернулся.","Test ticket punched. Lever released."),cassette:B("Лента движется. Головка считывает обе дорожки.","Tape advances. Both tracks readable.")},pd=B("Снять панель","Lift panel"),KS=B("Вернуть панель","Refit panel");function fl(s){const e='<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><g stroke="#281d30" stroke-width="2" stroke-linejoin="round" fill="#dfc5a6">'+s+"</g></svg>";return'url("data:image/svg+xml,'+encodeURIComponent(e)+'") 5 58, pointer'}const $S=fl('<path d="M2 62l4-9 24-24 5 5-24 24Z"/><path fill="#dc6234" d="M20 32l6-9 5-1L49 4q12-1 11 11L42 33l-1 5-9 6Z"/><path d="M32 29l19-19m-14 24 18-18M26 25l13 13"/>'),ZS=fl('<path fill="#ffdb8d" d="M3 62L1 46l12-10 15 15-10 10-1-6-4 6-1-8-3 9Z"/><path d="M9 38l9-10 17 17-9 10Z"/><path fill="#619589" d="M18 28l7-1L49 4q11-1 11 11L37 39l-2 6Z"/>'),JS=fl('<path d="M2 56l10-17L51 3q12-3 10 10L24 52 7 62l14-15 28-35-32 31Z"/><path d="M30 25l6 6m-2-10 6 6"/>'),QS=fl('<path fill="#ffa040" d="M2 62l5-12 15-15 7 7-15 15Z"/><path d="M12 43l18-18 9 9-18 18Z"/><path fill="#559087" d="M21 27L46 2l16 16-25 25Z"/><path d="M18 26l20 20M29 22l13 13m-9-17 13 13"/>');class jT{constructor(e,t){this.spec=e;const n=e.repair;if(!n||n==="tape")throw new Error("Unsupported device");this.kind=n,this.part=qS[n],this.hasActiveAnomaly=e.hasAnomaly,this.model=WS(n,t),this.root=this.model.root,this.root.rotation.set(-.29,-.25,0),this.root.position.y=.045,this.model.tray.removeFromParent(),this.model.module.removeFromParent(),this.model.spare.removeFromParent()}model;root;part;kind;loose=[!1,!1];opened=!1;slide=0;grime=110;removed=!1;fitted=!1;assembling=!1;dragging=!1;clock=0;uv=!1;progress=[0,0];travel=[0,0];get secured(){return this.model.locks.every((e,t)=>this.travel[t]===(this.fitted?0:1))}isFullyRepaired=!1;anomalyRevealed=!1;hasActiveAnomaly;get statusSummary(){return this.isFullyRepaired?B("Исправен · тест пройден","Working · test passed"):this.opened?this.grime?B("Щётка · потрите контакты","Brush · scrub contacts"):this.secured?this.removed?this.fitted?KS:this.part+B(" · перетащите справа в гнездо"," · drag from right into socket"):this.part+B(" · снять пинцетом"," · lift with tweezers"):XS[this.kind][Number(this.fitted)]:this.loose.every(Boolean)&&!this.assembling?pd:this.assembling&&!this.loose.some(Boolean)?dd:B("Отвёртка · тяните ","Screwdriver · drag ")+(this.assembling?B("вправо","right"):B("влево","left"))+" · "+this.loose.filter(e=>e!==this.assembling).length+"/2"}target(e){for(;e&&e!==this.root;){if(e.name&&e.name!=="Print")return e.name;e=e.parent}return""}cursor(e){const t=this.target(e);return t.startsWith("screw")&&!this.opened?$S:t==="dirt"?ZS:t==="module"||t==="old"||t==="spare"?JS:t.startsWith("lock")&&this.spec.repair==="cassette"?QS:t?"pointer":"grab"}getHoverLabel(e){const t=this.target(e);return t==="test"&&!this.opened?this.isFullyRepaired?this.statusSummary:dd:t==="module"?B("Извлечь чужой модуль","Extract foreign module"):t==="spare"||t==="old"||t==="socket"?this.statusSummary:t==="dirt"?B("Окисел · щётка","Oxidation · brush"):t==="lid"&&!this.opened&&this.loose.every(Boolean)?pd:this.statusSummary}rotateBy(e,t){this.root.rotation.y=it.clamp(this.root.rotation.y+e*.008,-1.15,1.15),this.root.rotation.x=it.clamp(this.root.rotation.x+t*.008,-1.25,.7)}handleDragOnPart(e,t,n){const i=this.target(e);if(i.startsWith("lock")&&this.opened&&!this.grime&&(!this.removed||this.fitted)){const r=Number(i.at(-1)),o=this.model.locks[r],a=Math.sign(o.position.x),l=this.spec.repair,c=l==="punch"?-n:l==="cassette"?Math.hypot(t,n)*(this.fitted?-1:1):t*a,u=this.travel[r],h=this.travel[r]=it.clamp(u+c/45,0,1);return l==="punch"?o.position.y=35*h:l==="cassette"?o.scale.setScalar(1-.55*h):o.position.x=a*(59+h*19),{consumed:!0,tick:u!==h&&(h===0||h===1)}}if(i.startsWith("screw")&&!this.opened&&this.slide===0){this.assembling&&!this.loose.some(Boolean)&&t<0&&(this.assembling=!1,this.isFullyRepaired=!1,this.clock=0,this.model.bulb.material.dispose(),this.model.bulb.material=new ui({color:15291432}));const r=Number(i.at(-1));if(this.loose[r]===this.assembling){const o=this.progress[r],a=this.progress[r]=it.clamp(o+(this.assembling?t:-t)/68,0,1),l=this.assembling?1-a:a,c=this.model.screws[r];return c.rotation.z=-l*3*Math.PI,c.position.z=6+l*13,a===1&&(this.loose[r]=!this.assembling,this.progress[r]=0),{consumed:!0,tick:Math.floor(a*6)!==Math.floor(o*6)}}return{consumed:!0}}if(i==="dirt"&&this.opened&&this.grime){const r=this.grime;return this.grime=Math.max(0,this.grime-Math.hypot(t,n)),this.model.dirt.children.forEach((o,a)=>o.scale.setScalar(Math.max(.001,Math.min(1,this.grime/2.8-a+2)))),this.grime||this.model.dirt.removeFromParent(),{consumed:!0,tick:!this.grime||Math.floor(r/30)!==Math.floor(this.grime/30)}}return{consumed:!1}}moveSpare(e,t,n){if(this.target(e)!=="spare"||this.fitted||!this.opened)return!1;const{spare:i,base:r}=this.model,o=new Pv;return o.setFromCamera(t,n),o.ray.applyMatrix4(r.matrixWorld.clone().invert()),o.ray.intersectPlane(new Yn(new I(0,0,1),-44),i.position),this.dragging=!0,!0}release(e){if(!this.dragging)return;this.dragging=!1;const t=this.model.spare.position;return this.fitted=!e&&Math.hypot(t.x,t.y)<38,this.fitted&&this.model.tray.removeFromParent(),t.set(this.fitted?0:226,0,27),this.fitted?"battery":"latch"}handleTapHit(e){const t=this.target(e),n=()=>({event:"knob",message:this.statusSummary});if(this.isFullyRepaired)return n();if(t==="test"&&!this.opened)return this.fitted?!this.assembling||this.loose.some(Boolean)?n():(this.isFullyRepaired=!0,this.model.bulb.material.dispose(),this.model.bulb.material=new ui({color:9043902}),{event:"node_fixed",message:YS[this.kind],sparkColor:6545326}):{event:"switch",message:this.spec.description};if(!this.opened&&t==="lid"&&this.loose.every(Boolean))return this.opened=!0,this.root.rotation.set(-.39,0,0),{event:"latch",message:this.statusSummary};if(this.opened&&this.slide===1){if(t==="module"&&this.uv&&this.hasActiveAnomaly)return this.hasActiveAnomaly=!1,this.model.module.removeFromParent(),{event:"crystal_extracted",message:B("Чужой модуль снят.","Foreign module removed.")};if((t==="old"||t==="socket")&&!this.grime&&!this.removed&&this.secured)return this.removed=!0,this.model.old.removeFromParent(),this.model.base.add(this.model.spare,this.model.tray),this.model.spare.position.x=226,{event:"tube",message:this.statusSummary};if(this.fitted&&this.secured&&(t==="lid"||t==="test"||t.startsWith("screw")))return this.opened=!1,this.assembling=!0,this.model.module.removeFromParent(),{event:"latch",message:this.statusSummary}}return n()}update(e,t,n){this.uv=n;const{base:i,lid:r,module:o,run:a}=this.model;this.slide=it.clamp(this.slide+(this.opened?1:-1)*e*2.7,0,1);const l=this.slide**2*(3-2*this.slide);if(i.position.x=43*l,r.position.set(-307*l,0,45+Math.sin(l*Math.PI)*55),this.root.scale.setScalar(.00145-33e-5*l),this.isFullyRepaired&&a(this.clock+=e),this.opened&&n&&this.hasActiveAnomaly&&this.slide===1){if(o.parent||i.add(o),!this.anomalyRevealed)return this.anomalyRevealed=!0,{newlyFoundAnomaly:!0}}else o.removeFromParent();return{}}}const rt=I,fs=Mn,ym=["Index","Middle","Ring","Little","Thumb"],jS=`
float grain(vec3 p) {
  vec3 q = fract(p*.1031);
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
// Interpolate pigment across strokes in the undeformed skin. The long
// axis follows the tendons on the back and the thumb arc on the palm.
float pigment(vec2 p) {
  vec2 i=floor(p), t=fract(p);
  t=t*t*(3.-2.*t);
  vec2 a=mix(vec2(grain(vec3(i,1.)),grain(vec3(i+vec2(0,1),1.))),
             vec2(grain(vec3(i+vec2(1,0),1.)),grain(vec3(i+1.,1.))),t.x);
  return mix(a.x,a.y,t.y)-.5;
}
`;function md(s,e,t){return s.colorSpace=Ci,s.anisotropy=4,new Sn({uniforms:{knuckles:{value:[1,1.04,.99,.88,1.14].flatMap(i=>(t?[7.6,6.9,6.1,5.2]:[8.6,8.2,7.3,5.8]).map(r=>new mt(0,0,0,r*i)))},metacarpals:{value:[]},heel:{value:new rt},back:{value:t},skin:{value:s},lampPos:e.lampPos,lampStrength:e.lampStrength,uvStrength:e.uvStrength},vertexShader:`
      #include <skinning_pars_vertex>
      attribute vec3 _grip;
      uniform vec3 lampPos;
      uniform vec4 knuckles[20];
      uniform bool back;
      uniform vec3 heel, metacarpals[4];
      varying vec3 finger;
      varying float shadeContact, relief;
      varying vec2 st;
      varying vec3 normalView, toLamp, eye;
      void main(){
        st=uv;
        finger=_grip;
        #include <skinbase_vertex>
        #include <beginnormal_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        // Soft contact shade from the neighbouring phalanges. Measure in
        // hand space so the falloff stays constant as the wrist turns.
        vec3 n=normalize(objectNormal);
        float shade=0., well=0.;
        for(int i=0;i<5;i++){
          for(int k=0;k<3;k++){
            vec4 a=knuckles[i*4+k], b=knuckles[i*4+k+1];
            vec3 ab=b.xyz-a.xyz;
            float t=clamp(dot(transformed-a.xyz,ab)/max(dot(ab,ab),.001),0.,1.);
            vec4 joint=mix(a,b,t);
            vec3 v=joint.xyz-transformed;
            float d2=max(dot(v,v),.001);
            float facing=dot(n,v)*inversesqrt(d2);
            float reach=1.-smoothstep(.88,2.38,d2/(joint.w*joint.w));
            shade=max(shade,reach*smoothstep(-.43,.68,facing));
            // The tips cast a single soft shadow along the fold of the palm.
            // Span adjacent pads so their silhouettes merge on the thenar roll.
            if (!back && i<3 && k==2) {
              vec3 across=knuckles[i*4+7].xyz-b.xyz;
              vec3 p=transformed-b.xyz-vec3(0.,0.,1.4);
              float u=clamp(dot(p,across)/max(dot(across,across),.001),0.,1.);
              vec3 gap=(p-u*across)*vec3(1.,.86,.59);
              float shadePad=1.-smoothstep(2.1,13.4,length(gap));
              well=max(well,shadePad*(i==2 ? 1.-.24*u : 1.));
            }
          }
        }
        // Follow each knuckle back to the wrist. The grooves and the
        // narrow highlight stay anchored to the dorsum as the palm closes.
        relief=0.;
        if(back) {
          for(int k=0;k<4;k++){
            vec3 mcp=metacarpals[k];
            vec2 v=normalize(heel.xy-mcp.xy+vec2(0.,(float(k)-1.5)*7.));
            vec2 diff=position.xy-mcp.xy;
            float t=dot(diff,v), u=dot(diff,vec2(-v.y,v.x));
            float cap=exp(-.025*(t-1.6)*(t-1.6)-.041*u*u);
            float ridge=exp(-.0047*(t-14.)*(t-14.));
            float shape=.082*cap+ridge*(.062*exp(-.10*u*u)-.062*exp(-.073*(u-4.9)*(u-4.9)));
            relief+=shape*smoothstep(1.,6.,position.z-mcp.z);
          }
        }
        if(!back) {
          float receiver=1.-smoothstep(.06,.68,abs(_grip.x));
          shade=max(shade,well*receiver);
          // The heel of the palm turns into the shadow of the lower collar.
          // In the closed bind the handle runs up Y, centred at 99 mm.
          vec3 toGrip=vec3(0.,max(-30.,transformed.y),0.)-transformed;
          float d=max(.01,length(toGrip));
          float occlusion=(1.-smoothstep(14.,31.,d))*smoothstep(.05,.81,dot(n,toGrip)/d);
          shade=max(shade,occlusion*receiver);
        }
        shadeContact=shade;
        normalView=normalMatrix*objectNormal;
        vec4 p=modelViewMatrix*vec4(transformed,1.);
        eye=-p.xyz;
        toLamp=(viewMatrix*vec4(lampPos,1.)-p).xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      ${eh}
      uniform bool back;
      uniform sampler2D skin;
      uniform float lampStrength, uvStrength;
      varying vec3 finger;
      varying float shadeContact, relief;
      varying vec2 st;
      varying vec3 normalView, toLamp, eye;
      void main(){
        vec3 n=normalize(normalView);
        // Both atlases already carry the creases and nail beds. Keep the
        // painted planes intact as the light moves over the bent fingers.
        vec3 paint=texture2D(skin,st).rgb;
        vec3 c=inkFace(skin,paint,st,.48);
        float key=max(0.,dot(n,normalize(toLamp)));
        float soft=max(0.,dot(n,normalize(vec3(-.4,.48,.78))));
        if(!back) {
          float roll=smoothstep(.03,.94,finger.z*finger.z);
          float curl=smoothstep(.35,1.,abs(finger.x));
          float edge=1.-smoothstep(.055,.37,dot(n,normalize(eye)));
          c*=.84+.352*soft-.111*roll-.032*curl;
          c*=1.-edge*(.24+.16*curl);
          // The contacting side of the thenar roll stays in the hollow.
          float hollow=smoothstep(.46,1.,shadeContact)*(1.-curl);
          c=mix(c,vec3(.35,.17,.14),.36*hollow);
        } else {
          c=c*(.671+.304*soft)+relief*vec3(.86,.64,.41);
        }
        c*=1.-shadeContact*(back?vec3(.451,.518,.451):vec3(.448,.504,.425));
        float power=clamp(lampStrength,0.,1.);
        c*=mix(vec3(.30,.34,.50),vec3(.97,.94,.91)+.19*key,power);
        c+=vec3(.052,.036,.019)*pow(key,8.)*power;
        c=mix(c,c*vec3(.57,.48,.96)+vec3(.12,.06,.24)*key,uvStrength*.82);
        c*=.64+.36*smoothstep(.03,.32,dot(n,normalize(eye)));
        gl_FragColor=vec4(c,1.);
      }`})}function Mm(s,e){const t=new co(s.geometry,e);t.frustumCulled=!1,t.raycast=()=>{},t.visible=!1;const n=s.skeleton.bones,i=n.map(h=>h.clone(!1));n.forEach((h,f)=>(i[n.indexOf(h.parent)]??t).add(i[f])),t.bind(new _o(i,s.skeleton.boneInverses),new Ve);const r=s.skeleton.boneInverses.map(h=>h.clone().invert()),o=i[0],a=o.quaternion.clone(),l=ym.map(h=>i.filter(f=>f.name.startsWith(h+"_")).map((f,d,p)=>{const v=r[i.indexOf(f)],m=new rt().setFromMatrixPosition(v),g=p[d+1],x=g?new rt().setFromMatrixPosition(r[i.indexOf(g)]).sub(m).normalize():new rt;return{bone:f,origin:m,axis:x,local:f.quaternion.clone(),rotation:new fs().setFromRotationMatrix(v)}}));e.uniforms.heel.value.setFromMatrixPosition(r[0]),e.uniforms.metacarpals.value=l.slice(0,4).map(h=>h[1].origin);const c=new rt,u=e.uniforms.knuckles.value;return t.onBeforeRender=()=>{for(let h=0;h<l.length;h++){const f=l[h];for(let d=0;d<4;d++){const{bone:p}=f[d+f.length-4];c.setFromMatrixPosition(p.matrixWorld).applyMatrix4(t.bindMatrixInverse);const v=u[h*4+d];v.set(c.x,c.y,c.z,v.w)}}},{mesh:t,wrist:o,base:a,fingers:l}}function eb(s,e){const{mesh:t,wrist:n,base:i,fingers:r}=Mm(s,e),o=new fs,a=new fs,l=new fs,c=new fs,u=n.position.clone(),h=new fs,f=new rt,d=new rt,p=new rt,v=new rt,m=r.map(q=>q.map(()=>new rt)),g=r.map(q=>q.slice(1).map((ue,j)=>ue.origin.distanceTo(q[j].origin))),x=[new rt(-.91,.42,0),new rt(-.79,.61,0),new rt(-.66,.75,0),new rt(-.55,.84,0)],M=[new rt,new rt(5.4,.2,2),new rt(4,-2.2,4.7),new rt(1,-2,7)],y=[new rt(-.5,-.8,4),new rt(.4,.4,4),new rt(.8,.5,2),new rt(1.4,1.5,1)],b=[new rt,new rt(13,14,7),new rt(29,24,15),new rt(40,30,13)];let T=0;const _=[1.67,1.5,1.39,1.33],w=it.smoothstep,A=[[.4,6.6,1],[.7,6.5,2],[1,6.2,2.8],[1.32,6,3],[1.66,5.75,2.7],[2,5.5,2.2],[2.32,5.2,1.4],[2.6,4.7,.4],[2.86,4,0]],S=[[.4,6.6,0],[.7,6.2,0],[1,6,0],[1.3,5.9,0],[1.58,5.5,0],[1.84,4.4,0]],R=r.map((q,ue)=>(ue===4?S:A).map(([j,Ie,ye])=>({center:new rt,segment:1+Math.floor(j),u:j%1,depth:ye*(ue===3?.06:.12),radius:Ie*[1.045,1.05,.99,.87,1.24][ue]})));for(const q of[1,2])R[q].push({center:new rt,segment:3,u:1.04,depth:0,radius:5.25});const C=new rt,L=new rt;function D(q,ue){const j=m[q],Ie=q===4;C.crossVectors(f,d).normalize();for(const _e of R[q]){const pe=_e.segment;_e.center.lerpVectors(j[pe],j[pe+1],_e.u),Ie||(v.subVectors(j[pe+1],j[pe]).normalize(),p.crossVectors(C,v),_e.center.addScaledVector(p,-_e.depth).addScaledVector(C,q===0?-.3:-.9))}if(q===0)return;Ie?C.set(0,-1,0):ue?C.set(.23,.97,0).normalize():C.set(.61,.79,0).normalize();let ye=0;for(let _e=0;_e<q;_e++)for(const pe of R[q])for(const Ae of R[_e]){L.subVectors(pe.center,Ae.center);const U=L.dot(C),tt=pe.radius+Ae.radius;if(U+ye>=tt)continue;const De=L.lengthSq()-U*U;if(De>=tt*tt)continue;const Ye=Math.sqrt(tt*tt-De);U+ye>-Ye&&(ye=Math.max(ye,Ye-U))}if(ye>0){for(let _e=1;_e<j.length;_e++)j[_e].addScaledVector(C,ye);for(const _e of R[q])_e.center.addScaledVector(C,ye)}}const F=r.map(()=>new rt),V=new rt,z=new rt;let Q,G=0;function J(q,ue,j,Ie){const ye=!ue&&Q&&(!q.contact||Q.tree===q.contact.tree);Q=ue||j>=.99?void 0:q.contact??Q;for(let _e=0;_e<5;_e++){if(z.copy(q.chains[_e][10].point),!ue&&q.contact?.precision&&j>0&&(_e===0||_e===4)){if(_e===0){const Ae=w(j,.27,.94);V.set(-6+2.7*Math.sin(Math.PI*j)-9*Ae,6+3*Ae,4+28*j-9*Ae)}else V.set(-6-5*j,-11-15*j,1.8+16.2*j);z.lerp(V,w(j,.015,.27+.27*T))}const pe=F[_e];if(!ye)pe.copy(z);else if(_e===0||_e===4){L.subVectors(z,pe);const Ae=1-Math.exp(-Ie*42);G>.96?L.clampLength(0,Ie*170):q.contact?.precision&&L.clampLength(0,Ie*420),pe.addScaledVector(L,Math.min(1,Ae+Ie*135/Math.max(L.length(),1e-5)))}else L.subVectors(z,pe),L.multiplyScalar(1-Math.exp(-Ie*(37-4*_e))),pe.add(L.clampLength(0,Ie*(185+80*j)))}}function ce(q,ue,j,Ie,ye){const _e=m[q],pe=q===4,Ae=_e[1],U=_e[_e.length-1],tt=!j&&q>0&&!pe,[,De,Ye,le=0]=g[q],Dt=De+Ye+le;if(Ae.copy(ue[pe?3:2].point),U.copy(F[q]),ye&&U.add(ye),pe){const $=j?1-w(U.distanceTo(Ae),22,34):0;Ae.y-=8*$,Ae.z-=3.5*$}else{const $=1-w(Ie,.02+q*.036,.78+q*.046),se=y[q];if(Ae.x+=se.x,Ae.y+=se.y,Ae.z+=(j?1:$)*se.z,j&&q===2){const he=Math.min(F[1].z,F[3].z)-U.z,Me=U.x-F[3].x,we=w(he,0,4)*w(Me,0,5);U.x-=Me*we,U.z+=he*we}if(tt){const he=Math.max(F[Math.max(1,q-1)].z,F[Math.min(3,q+1)].z);U.z+=Math.max(0,he-14-U.z)*.82;const Me=w(U.z-Ae.z,-18,0);U.addScaledVector(M[q],$*(1-Me)),U.lerp(b[q],T*$)}}f.subVectors(U,Ae);const Ge=f.length();Ge<1e-6?f.set(0,0,-1):f.normalize();const $e=pe?0:.56+(q>=2?.045:.12)*w(Dt-Ge,0,20),N=$=>De*De+Ye*Ye+le*le+2*(De*Ye*Math.cos($)+Ye*le*Math.cos($e*$)+De*le*Math.cos((1+$e)*$));let E=pe?1.04-.42*G:1.67;tt&&(E=_[q]-.74*w(f.z,-.62,.06));const H=Math.sqrt(N(E)),oe=Math.sqrt(N(j?.3:.14)),ne=pe&&!j?H+ge(Ge-H)-ge(Ge-oe):it.clamp(Ge,H,oe),me=Ge-ne;let ve=1;tt&&me<0&&(ve=.29),j&&!pe&&q>0&&(ve=q===3?.44:.78),Ae.addScaledVector(f,me*ve),U.addScaledVector(f,me*(ve-1));let ee=.14,te=E;for(let $=0;$<12;$++){const se=(ee+te)*.5;N(se)>ne*ne?ee=se:te=se}const de=(ee+te)*.5,Ne=de*(1+$e),O=Math.atan2(Ye*Math.sin(de)+le*Math.sin(Ne),De+Ye*Math.cos(de)+le*Math.cos(Ne));pe?d.set(-.08,-.46-.1*G,1-.16*G):(d.copy(x[q]).multiplyScalar(-f.z),d.z=x[q].dot(f)),d.addScaledVector(f,-d.dot(f)),d.lengthSq()<1e-8&&d.set(0,0,1).addScaledVector(f,-f.z),d.normalize(),p.subVectors(ue[6].point,Ae),p.addScaledVector(f,-p.dot(f)).clampLength(0,5),d.addScaledVector(p,.042).normalize(),_e[2].copy(Ae).addScaledVector(f,De*Math.cos(O)).addScaledVector(d,De*Math.sin(O)),pe||_e[3].copy(_e[2]).addScaledVector(f,Ye*Math.cos(O-de)).addScaledVector(d,Ye*Math.sin(O-de))}function ge(q){return q>=3.8?q:q<=-3.8?0:(q+3.8)*(q+3.8)/(4*3.8)}const Pe=new rt,K=new rt,fe=new rt,Le=[[.37,4.4],[.57,3.98],[.79,3.3]],He=[[.63,5.85],[.79,4.93],[.92,3.36]];function Se(q){const ue=r[q],j=ue[ue.length-2],Ie=t.skeleton.bones.indexOf(j.bone),{position:ye,skinWeight:_e,skinIndex:pe}=t.geometry.attributes,Ae=new Map;for(let U=0;U<ye.count;U++)for(let tt=0;tt<4;tt++){if(pe.getComponent(U,tt)!==Ie||_e.getComponent(U,tt)<.8)continue;const De=new rt().fromBufferAttribute(ye,U).sub(j.origin),Ye=Math.round(De.x)+128*Math.round(De.y)+16384*Math.round(De.z);Ae.set(Ye,De)}return Array.from(Ae.values())}const We=Se(0),yt=Se(4);function Xe(q,ue){const j=r[q][ue].axis;v.subVectors(m[q][ue+1],m[q][ue]).normalize(),ue<=1?l.setFromUnitVectors(j,v):(p.copy(j).applyQuaternion(l),l.premultiply(c.setFromUnitVectors(p,v))),q===4&&ue===1&&G>0&&l.premultiply(c.setFromAxisAngle(v,.59*G))}const et=new rt,ft=new rt,ie=new rt;function xe(q,ue,j,Ie){const ye=m[q],_e=ye.length-1,pe=ue.contact;if(!pe||j>=.54)return;let Ae=-1/0;for(const[De,Ye]of q===0?Le:He){K.lerpVectors(ye[_e-1],ye[_e],De);const le=pe.distance(K,Ye+6,fe)-Ye;-le>Ae&&(Pe.copy(fe),ft.copy(K).addScaledVector(fe,-le-Ye),Ae=-le)}if(Ae<=-6)return;const U=(1-w(j,.04,.54))*(1-w(-Ae,3.8,6));if(Ie){for(let Ye=1;Ye<_e;Ye++)Xe(q,Ye);et.copy(Pe).negate();let De=-1/0;for(const Ye of q===0?We:yt){if(K.copy(Ye).applyQuaternion(l).add(ye[_e-1]),L.subVectors(K,ft).dot(Pe)>2.5-Ae||L.lengthSq()>64)continue;K.addScaledVector(Pe,4.5);const le=pe.cast(K,et);le&&(De=Math.max(De,4.5-K.distanceTo(le)))}De>-6&&(Ae=De-.205)}const tt=pe.precision&&Ae<0?1-w(j,.01,.19):1;ie.copy(Pe).multiplyScalar(it.clamp(Ae,-4.5,4.5)*U*tt),ce(q,ue.chains[q],!1,j,ie)}return{mesh:t,innerEdge(q){const ue=Math.sign(q.scale.x);let j=1/0;for(const Ie of R)for(const{center:ye,radius:_e}of Ie){const pe=K.copy(ye).applyMatrix4(q.matrix).x;j=Math.min(j,ue*pe-q.scale.z*_e)}return ue*j},solve(q,ue,j,Ie,ye,_e){G=_e?1-w(Ie,.06,.86):0,T=_e&&q.contact?.precision?w(Math.abs(q.up.x),.14,.79):0,J(q,j,Ie,ye),n.position.copy(ue.position),h.identity().slerp(ue.quaternion,.43),n.quaternion.copy(h).multiply(i);for(let pe=0;pe<5;pe++){m[pe][0].subVectors(r[pe][0].origin,u).applyQuaternion(h).add(n.position),ce(pe,q.chains[pe],j,Ie),!j&&(pe===0||pe===4)&&xe(pe,q,Ie,_e);const Ae=m[pe];if(T&&pe>0&&pe<4){const U=T*[0,2.4,6.35,5.1][pe];for(let tt=1;tt<Ae.length;tt++)Ae[tt].addScaledVector(q.up,U)}D(pe,j),v.subVectors(Ae[0],Ae[1]).setLength(g[pe][0]),Ae[0].copy(Ae[1]).add(v)}r.forEach((pe,Ae)=>{o.copy(n.quaternion).invert();for(let U=0;U<pe.length-1;U++){const{bone:tt,rotation:De}=pe[U],Ye=m[Ae][U];Xe(Ae,U),a.multiplyQuaternions(l,De);const le=U?m[Ae][U-1]:n.position;tt.position.subVectors(Ye,le).applyQuaternion(o),tt.quaternion.multiplyQuaternions(o,a),o.copy(a).invert()}})}}}async function tb(s){const e=await new VM().loadAsync(new URL(""+new URL("RepairRig-DGlBljjs.glb",import.meta.url).href,import.meta.url).href),t=e.scene.getObjectByName("Carry"),n=e.scene.getObjectByName("Twist"),i=[0,1].map(()=>eb(t,md(t.material.map,s,!0))),r=md(n.material.map,s,!1),o=Mm(n,r),a=new rt(0,0,1),l=new fs,c={Index:{open:.45,close:.657,curl:[.041,.164,.085],spread:.027},Middle:{open:.478,close:.616,curl:[.011,.036,.012],spread:0},Ring:{open:.609,close:.724,curl:[.004,.011,.021],spread:0},Little:{open:.501,close:.716,curl:[.023,.052,.076],spread:-.027},Thumb:{open:.4295,close:.676,curl:[.066,-.071],spread:.095}},u=new rt(0,1,0),h=o.fingers.map(([p,v,,m],g)=>{const x=ym[g],M=x==="Thumb"?u.clone():m.origin.clone().sub(v.origin).cross(u);M.normalize().applyQuaternion(p.rotation.clone().invert());const y=x==="Little"?.042:x==="Index"?.038:0;return{...c[x],axis:M,lead:y}}),f=it.smoothstep,d=(p,v,m,g)=>f(p,v-g,v+.19-g)-f(p,m+g,m+.212+g);return{pair:i,driver:o,regrip(p){o.fingers.forEach((v,m)=>{const{open:g,close:x,curl:M,spread:y,axis:b,lead:T}=h[m];for(let _=0;_<M.length;_++){const{bone:w,local:A}=v[_+1],S=d(p,g,x,_*.017);w.quaternion.copy(A).multiply(l.setFromAxisAngle(a,-S*M[_]))}if(y){const _=d(p,g,x,T);v[1].bone.quaternion.premultiply(l.setFromAxisAngle(b,_*y))}})},dispose(){for(const{mesh:p}of[...i,o])p.removeFromParent(),p.skeleton.dispose(),p.material.dispose();for(const p of[t,n])p.skeleton.dispose(),p.geometry.dispose(),p.material.map.dispose(),p.material.dispose()}}}const nb=""+new URL("Driver-DLAFFick.png",import.meta.url).href,Sm=""+new URL("Carry-TqDgeGNv.png",import.meta.url).href,bm=0,ib=1,sb=2,gd=2,sc=1.25,vd=1,Pn=32,Xt=Pn/4,Tm=65535,Ua=Math.pow(2,-24),th=Symbol("SKIP_GENERATION"),wm={strategy:bm,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[th]:!1};function zt(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function gu(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){const i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function xd(s,e,t){for(let n=0;n<3;n++){const i=e[s+2*n],r=e[s+2*n+1],o=i-r,a=i+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function rc(s){const e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}function Vt(s,e){return e[s+15]===Tm}function rn(s,e){return e[s+6]}function dn(s,e){return e[s+14]}function Qt(s){return s+Xt}function jt(s,e){const t=e[s+6];return s+t*Xt}function nh(s,e){return e[s+7]}function oc(s,e,t,n,i){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,p=-1/0,v=-1/0,m=-1/0;const g=s.offset||0;for(let x=(e-g)*6,M=(e+t-g)*6;x<M;x+=6){const y=s[x+0],b=s[x+1],T=y-b,_=y+b;T<r&&(r=T),_>l&&(l=_),y<h&&(h=y),y>p&&(p=y);const w=s[x+2],A=s[x+3],S=w-A,R=w+A;S<o&&(o=S),R>c&&(c=R),w<f&&(f=w),w>v&&(v=w);const C=s[x+4],L=s[x+5],D=C-L,F=C+L;D<a&&(a=D),F>u&&(u=F),C<d&&(d=C),C>m&&(m=C)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,i[0]=h,i[1]=f,i[2]=d,i[3]=p,i[4]=v,i[5]=m}const ai=8,ih=8,ac=new Int32Array(ai),ri=new Float32Array(ai*6),Vs=new Float32Array(ai*6),Wn=new Float32Array(6),ca=new Float32Array(6),Xi=new Int32Array(ih),_d=new Float32Array(ih*6);function rb(s,e,t,n){for(let i=0;i<3;i++){const r=e[s+2*i],o=e[s+2*i+1],a=r-o,l=r+o;a<t[n+i]&&(t[n+i]=a),l>t[n+i+3]&&(t[n+i+3]=l)}}function yd(s,e){const t=s[e+3]-s[e],n=s[e+4]-s[e+1],i=s[e+5]-s[e+2];return 2*(t*n+n*i+i*t)}function ob(s,e,t,n,i,r){let o=-1,a=0;if(r===bm)o=gu(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===ib)o=gu(s),o!==-1&&(a=ab(t,n,i,o));else if(r===sb){const l=rc(s);let c=sc*i;const u=t.offset||0,h=(n-u)*6,f=(n+i-u)*6;for(let d=0;d<3;d++){const p=e[d],g=(e[d+3]-p)/ai;if(i<ih){for(let x=0;x<i;x++){const M=h+x*6,y=t[M+2*d];let b=x;for(;b>0&&t[Xi[b-1]+2*d]>y;)Xi[b]=Xi[b-1],b--;Xi[b]=M}for(let x=0;x<3;x++)Wn[x]=1/0,Wn[x+3]=-1/0,ca[x]=1/0,ca[x+3]=-1/0;for(let x=i-1;x>=0;x--)xd(Xi[x],t,ca),_d.set(ca,x*6);for(let x=0;x<i-1;x++){xd(Xi[x],t,Wn);const M=t[Xi[x+1]+2*d];if(t[Xi[x]+2*d]===M)continue;const y=x+1,b=i-y,T=rc(Wn)/l,_=yd(_d,y*6)/l,w=vd+sc*(T*y+_*b);w<c&&(o=d,c=w,a=M)}}else{for(let y=0;y<ai;y++){ac[y]=0;for(let b=0;b<3;b++)ri[y*6+b]=1/0,ri[y*6+b+3]=-1/0}for(let y=h;y<f;y+=6){let _=~~((t[y+2*d]-p)/g);_>=ai&&(_=ai-1),ac[_]++,rb(y,t,ri,_*6)}const x=(ai-1)*6;for(let y=0;y<6;y++)Vs[x+y]=ri[x+y];for(let y=ai-2;y>=0;y--){const b=y*6,T=b+6;for(let _=0;_<3;_++)Vs[b+_]=Math.min(ri[b+_],Vs[T+_]),Vs[b+_+3]=Math.max(ri[b+_+3],Vs[T+_+3])}let M=0;for(let y=0;y<ai-1;y++){const b=y*6,T=ac[y];if(T!==0)for(let R=0;R<3;R++)M===0?(Wn[R]=ri[b+R],Wn[R+3]=ri[b+R+3]):(Wn[R]=Math.min(Wn[R],ri[b+R]),Wn[R+3]=Math.max(Wn[R+3],ri[b+R+3]));M+=T;let _=0,w=0;M!==0&&(_=rc(Wn)/l);const A=i-M;A!==0&&(w=yd(Vs,b+6)/l);const S=vd+sc*(_*M+w*A);S<c&&(o=d,c=S,a=p+g+y*g)}}}}else typeof r=="function"?{axis:o,pos:a}=r(s,e,t,n,i,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function ab(s,e,t,n){let i=0;const r=s.offset;for(let o=e,a=e+t;o<a;o++)i+=s[(o-r)*6+n*2];return i/t}function lb(s,e,t,n,i,r){let o=n,a=n+i-1;const l=r.pos,c=r.axis*2,u=t.offset||0;for(;;){for(;o<=a&&t[(o-u)*6+c]<l;)o++;for(;o<=a&&t[(a-u)*6+c]>=l;)a--;if(o<a){for(let h=0;h<e;h++){let f=s[o*e+h];s[o*e+h]=s[a*e+h],s[a*e+h]=f}for(let h=0;h<6;h++){const f=o-u,d=a-u,p=t[f*6+h];t[f*6+h]=t[d*6+h],t[d*6+h]=p}o++,a--}else return o}}const cb=Math.pow(2,32),Gs=new Float32Array(6),ua=new Float32Array(6);function ub(s,e,t,n,i,r){const{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:h,useSharedArrayBuffer:f=!1}=i,d=s.primitiveBuffer,p=s.primitiveBufferStride,v=f?SharedArrayBuffer:ArrayBuffer,m=new v(Pn*Math.max(1,2*Math.ceil(n)-1)),g=new Float32Array(m),x=new Uint32Array(m),M=new Uint16Array(m);let y=0,b=!1;return oc(e,t,n,Gs,ua),w(t,n,0),m.slice(0,y*Pn);function T(A){h&&h((A-r.offset)/r.count)}function _(A,S,R){const C=A*2;x[A+6]=S,M[C+14]=R,M[C+15]=Tm,T(S+R)}function w(A,S,R){const C=y++,L=C*Xt;g.set(Gs,L),!b&&R>=o&&(b=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const D=S>c;if(S<=l&&!D||R>=o){_(L,A,S);return}const F=ob(Gs,ua,e,A,S,u);let V=F.axis===-1?-1:lb(d,p,e,A,S,F);if(F.axis===-1||V===A||V===A+S){if(!D){_(L,A,S);return}F.axis=Math.max(0,gu(Gs)),V=A+Math.max(1,Math.floor(S/2))}x[L+7]=F.axis;const z=V-A;oc(e,A,z,Gs,ua),w(A,z,R+1);const Q=y-C;if(Q>cb)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");x[L+6]=Q;const G=S-z;oc(e,V,G,Gs,ua),w(V,G,R+1)}}function hb(s,e){const t=s.getRootRanges(e.range),n=t[0],i=t[t.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,o),s._roots=t.map(a=>ub(s,o,a.offset,a.count,e,r))}class sh{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){const e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}}class fb{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const e=[];let t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}}const Tt=new fb;let $i,tr;const Hs=[],ha=new sh(()=>new Ht);function db(s,e,t,n,i,r){$i=ha.getPrimitive(),tr=ha.getPrimitive(),Hs.push($i,tr),Tt.setBuffer(s._roots[e]);const o=vu(0,s.geometry,t,n,i,r);Tt.clearBuffer(),ha.releasePrimitive($i),ha.releasePrimitive(tr),Hs.pop(),Hs.pop();const a=Hs.length;return a>0&&(tr=Hs[a-1],$i=Hs[a-2]),o}function vu(s,e,t,n,i=null,r=0,o=0){const{float32Array:a,uint16Array:l,uint32Array:c}=Tt;let u=s*2;if(Vt(u,l)){const f=rn(s,c),d=dn(u,l);return zt(s,a,$i),n(f,d,!1,o,r+s/Xt,$i)}else{let S=function(C){const{uint16Array:L,uint32Array:D}=Tt;let F=C*2;for(;!Vt(F,L);)C=Qt(C),F=C*2;return rn(C,D)},R=function(C){const{uint16Array:L,uint32Array:D}=Tt;let F=C*2;for(;!Vt(F,L);)C=jt(C,D),F=C*2;return rn(C,D)+dn(F,L)};const f=Qt(s),d=jt(s,c);let p=f,v=d,m,g,x,M;if(i&&(x=$i,M=tr,zt(p,a,x),zt(v,a,M),m=i(x),g=i(M),g<m)){p=d,v=f;const C=m;m=g,g=C,x=M}x||(x=$i,zt(p,a,x));const y=Vt(p*2,l),b=t(x,y,m,o+1,r+p/Xt);let T;if(b===gd){const C=S(p),D=R(p)-C;T=n(C,D,!0,o+1,r+p/Xt,x)}else T=b&&vu(p,e,t,n,i,r,o+1);if(T)return!0;M=tr,zt(v,a,M);const _=Vt(v*2,l),w=t(M,_,g,o+1,r+v/Xt);let A;if(w===gd){const C=S(v),D=R(v)-C;A=n(C,D,!0,o+1,r+v/Xt,M)}else A=w&&vu(v,e,t,n,i,r,o+1);return!!A}}const eo=new Tt.constructor,tl=new Tt.constructor,Ki=new sh(()=>new Ht),Ws=new Ht,qs=new Ht,lc=new Ht,cc=new Ht;let uc=!1;function pb(s,e,t,n){if(uc)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");uc=!0;const i=s._roots,r=e._roots;let o,a=0,l=0;const c=new Ve().copy(t).invert();for(let u=0,h=i.length;u<h;u++){eo.setBuffer(i[u]),l=0;const f=Ki.getPrimitive();zt(0,eo.float32Array,f),f.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(tl.setBuffer(r[d]),o=Xn(0,0,t,c,n,a,l,0,0,f),tl.clearBuffer(),l+=r[d].byteLength/Pn,!o);d++);if(Ki.releasePrimitive(f),eo.clearBuffer(),a+=i[u].byteLength/Pn,o)break}return uc=!1,o}function Xn(s,e,t,n,i,r=0,o=0,a=0,l=0,c=null,u=!1){let h,f;u?(h=tl,f=eo):(h=eo,f=tl);const d=h.float32Array,p=h.uint32Array,v=h.uint16Array,m=f.float32Array,g=f.uint32Array,x=f.uint16Array,M=s*2,y=e*2,b=Vt(M,v),T=Vt(y,x);let _=!1;if(T&&b)u?_=i(rn(e,g),dn(e*2,x),rn(s,p),dn(s*2,v),l,o+e/Xt,a,r+s/Xt):_=i(rn(s,p),dn(s*2,v),rn(e,g),dn(e*2,x),a,r+s/Xt,l,o+e/Xt);else if(T){const w=Ki.getPrimitive();zt(e,m,w),w.applyMatrix4(t);const A=Qt(s),S=jt(s,p);zt(A,d,Ws),zt(S,d,qs);const R=w.intersectsBox(Ws),C=w.intersectsBox(qs);_=R&&Xn(e,A,n,t,i,o,r,l,a+1,w,!u)||C&&Xn(e,S,n,t,i,o,r,l,a+1,w,!u),Ki.releasePrimitive(w)}else{const w=Qt(e),A=jt(e,g);zt(w,m,lc),zt(A,m,cc);const S=c.intersectsBox(lc),R=c.intersectsBox(cc);if(S&&R)_=Xn(s,w,t,n,i,r,o,a,l+1,c,u)||Xn(s,A,t,n,i,r,o,a,l+1,c,u);else if(S)if(b)_=Xn(s,w,t,n,i,r,o,a,l+1,c,u);else{const C=Ki.getPrimitive();C.copy(lc).applyMatrix4(t);const L=Qt(s),D=jt(s,p);zt(L,d,Ws),zt(D,d,qs);const F=C.intersectsBox(Ws),V=C.intersectsBox(qs);_=F&&Xn(w,L,n,t,i,o,r,l,a+1,C,!u)||V&&Xn(w,D,n,t,i,o,r,l,a+1,C,!u),Ki.releasePrimitive(C)}else if(R)if(b)_=Xn(s,A,t,n,i,r,o,a,l+1,c,u);else{const C=Ki.getPrimitive();C.copy(cc).applyMatrix4(t);const L=Qt(s),D=jt(s,p);zt(L,d,Ws),zt(D,d,qs);const F=C.intersectsBox(Ws),V=C.intersectsBox(qs);_=F&&Xn(A,L,n,t,i,o,r,l,a+1,C,!u)||V&&Xn(A,D,n,t,i,o,r,l,a+1,C,!u),Ki.releasePrimitive(C)}}return _}const hc=new class{constructor(){let s=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=s=r._roots[o],this.uint16Array=t=new Uint16Array(s),this.uint32Array=e=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!Vt(o,t);)r=Qt(r),o=r*2;return rn(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!Vt(o,t);)r=jt(r,e),o=r*2;return rn(r,e)+dn(o,t)};const i=(r,o,a)=>{const l=o*2,c=Vt(l,t);if(!r(a,c,o)&&!c){const h=Qt(o),f=jt(o,e);i(r,h,a+1),i(r,f,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){const c=l*2,u=e[l+6],h=t[c+14];return r(o,a,new Float32Array(s,l*4,6),u,h)}else{const c=nh(l,e);return r(o,a,new Float32Array(s,l*4,6),c)}})}}},mb="0.10.1",Md=new Ht,Xs=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=mb);class gb{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...wm,...e},hb(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let h=e,f=e+t;h<f;h++){this.writePrimitiveBounds(h,Xs,0);const[d,p,v,m,g,x]=Xs;d<r&&(r=d),m>l&&(l=m),p<o&&(o=p),g>c&&(c=g),v<a&&(a=v),x>u&&(u=x)}return n[i+0]=r,n[i+1]=o,n[i+2]=a,n[i+3]=l,n[i+4]=c,n[i+5]=u,n}computePrimitiveBounds(e,t,n){const i=n.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,Xs,0);const[a,l,c,u,h,f]=Xs,d=(a+u)/2,p=(l+h)/2,v=(c+f)/2,m=(u-a)/2,g=(h-l)/2,x=(f-c)/2,M=(r-i)*6;n[M+0]=d,n[M+1]=m+(Math.abs(d)+m)*Ua,n[M+2]=p,n[M+3]=g+(Math.abs(p)+g)*Ua,n[M+4]=v,n[M+5]=x+(Math.abs(v)+x)*Ua}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(n=>n+e>=2**16)){const n=t.buffer.constructor;t=new Uint32Array(new n(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,i=t.length;n<i;n++)t[n]+=e}else{const n=this._roots;for(let i=0;i<n.length;i++){const r=n[i],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/Pn;for(let c=0;c<l;c++){const u=Xt*c,h=2*u;Vt(h,a)&&(o[u+6]+=e)}}}}traverse(e,t=0){hc.setBVH(this,t),hc.traverse(e),hc.reset()}refit(){const e=this._roots;for(let t=0,n=e.length;t<n;t++){const i=e[t],r=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),l=i.byteLength/Pn;for(let c=l-1;c>=0;c--){const u=c*Xt,h=u*2;if(Vt(h,o)){const d=rn(u,r),p=dn(h,o);this.writePrimitiveRangeBounds(d,p,Xs,0),a.set(Xs,u)}else{const d=Qt(u),p=jt(u,r);for(let v=0;v<3;v++){const m=a[d+v],g=a[d+v+3],x=a[p+v],M=a[p+v+3];a[u+v]=m<x?m:x,a[u+v+3]=g>M?g:M}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{zt(0,new Float32Array(n),Md),e.union(Md)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(i&&r){const h=i;i=(f,d,p,v,m)=>h(f,d,p,v,m)?!0:a(f,d,this,r,p,v,o)}else i||(r?i=(h,f,d,p)=>a(h,f,this,r,d,p,o):i=(h,f,d)=>d);let l=!1,c=0;const u=this._roots;for(let h=0,f=u.length;h<f;h++){const d=u[h];if(l=db(this,h,n,i,t,c),l)break;c+=d.byteLength/Pn}return l}bvhcast(e,t,n){let{intersectsRanges:i}=n;return pb(this,e,t,i)}}function vb(){return typeof SharedArrayBuffer<"u"}function rh(s){return s.index?s.index.count:s.attributes.position.count}function dl(s){return rh(s)/3}function xb(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function _b(s,e){if(!s.index){const t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=xb(t,n);s.setIndex(new Ot(i,1));for(let r=0;r<t;r++)i[r]=r}}function yb(s,e,t){const n=rh(s)/t,i=e||s.drawRange,r=i.start/t,o=(i.start+i.count)/t,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function Mb(s,e){return s.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function Sd(s,e,t){const n=yb(s,e,t),i=Mb(s,t);if(!i.length)return[n];const r=[],o=n.offset,a=n.offset+n.count,l=rh(s)/t,c=[];for(const f of i){const{offset:d,count:p}=f,v=d,m=isFinite(p)?p:l-d,g=d+m;v<a&&g>o&&(c.push({pos:Math.max(o,v),isStart:!0}),c.push({pos:Math.min(a,g),isStart:!1}))}c.sort((f,d)=>f.pos!==d.pos?f.pos-d.pos:f.type==="end"?-1:1);let u=0,h=null;for(const f of c){const d=f.pos;u!==0&&d!==h&&r.push({offset:h,count:d-h}),u+=f.isStart?1:-1,h=d}return r}function Sb(s,e){const t=s[s.length-1],n=t.offset+t.count>2**16,i=s.reduce((c,u)=>c+u.count,0),r=n?4:2,o=e?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),a=n?new Uint32Array(o):new Uint16Array(o);let l=0;for(let c=0;c<s.length;c++){const{offset:u,count:h}=s[c];for(let f=0;f<h;f++)a[l+f]=u+f;l+=h}return a}class bb extends gb{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!vb())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...wm,...t},t[th]||this.init(t)}init(e){const{geometry:t,primitiveStride:n}=this;if(e.indirect){const i=Sd(t,e.range,n),r=Sb(i,e.useSharedArrayBuffer);this._indirectBuffer=r}else _b(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ht))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Sd(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class Bi{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){const l=e[r][t];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){const a=t[r],l=e.dot(a);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}}Bi.prototype.setFromBox=(function(){const s=new I;return function(t,n){const i=n.min,r=n.max;let o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){s.x=i.x*l+r.x*(1-l),s.y=i.y*c+r.y*(1-c),s.z=i.z*u+r.z*(1-u);const h=t.dot(s);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();const Tb=(function(){const s=new I,e=new I,t=new I;return function(i,r,o){const a=i.start,l=s,c=r.start,u=e;t.subVectors(a,c),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);const h=t.dot(u),f=u.dot(l),d=u.dot(u),p=t.dot(l),m=l.dot(l)*d-f*f;let g,x;m!==0?g=(h*f-p*d)/m:g=0,x=(h+g*f)/d,o.x=g,o.y=x}})(),oh=(function(){const s=new re,e=new I,t=new I;return function(i,r,o,a){Tb(i,r,s);let l=s.x,c=s.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=i.start:u=i.end;let h;c<0?h=r.start:h=r.end;const f=e,d=t;if(i.closestPointToPoint(h,!0,e),r.closestPointToPoint(u,!0,t),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),wb=(function(){const s=new I,e=new I,t=new Yn,n=new ki;return function(r,o){const{radius:a,center:l}=r,{a:c,b:u,c:h}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a||(n.start=c,n.end=h,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a))return!0;const v=o.getPlane(t);if(Math.abs(v.distanceToPoint(l))<=a){const g=v.projectPoint(l,e);if(o.containsPoint(g))return!0}return!1}})(),Ab=["x","y","z"],Ei=1e-15,bd=Ei*Ei;function Dn(s){return Math.abs(s)<Ei}class Jn extends vn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new I),this.satBounds=new Array(4).fill().map(()=>new Bi),this.points=[this.a,this.b,this.c],this.plane=new Yn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new ki,this.needsUpdate=!0}intersectsSphere(e){return wb(e,this)}update(){const e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,i);const c=r[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,i);const h=r[2],f=o[2];h.subVectors(t,n),f.setFromPoints(h,i);const d=r[3],p=o[3];d.subVectors(n,e),p.setFromPoints(d,i);const v=c.length(),m=h.length(),g=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,v<Ei?m<Ei||g<Ei?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<Ei?g<Ei?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<Ei&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}}Jn.prototype.closestPointToSegment=(function(){const s=new I,e=new I,t=new ki;return function(i,r=null,o=null){this.needsUpdate&&this.update();const{start:a,end:l}=i,c=this.points;let u,h=1/0;const f=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(f*d<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),o&&o.copy(s),0;for(let p=0;p<3;p++){const v=(p+1)%3;t.start.copy(c[p]),t.end.copy(c[v]),oh(t,i,s,e),u=s.distanceToSquared(e),u<h&&(h=u,r&&r.copy(s),o&&o.copy(e))}return this.closestPointToPoint(a,s),u=a.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(l,s),u=l.distanceToSquared(s),u<h&&(h=u,r&&r.copy(s),o&&o.copy(l)),Math.sqrt(h)}})();Jn.prototype.intersectsTriangle=(function(){const s=new Jn,e=new Bi,t=new Bi,n=new I,i=new I,r=new I,o=new I,a=new ki,l=new ki,c=new I,u=new re,h=new re;function f(M,y,b,T){const _=n;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?_.copy(M.plane.normal):_.copy(y.plane.normal);const w=M.satBounds,A=M.satAxes;for(let C=1;C<4;C++){const L=w[C],D=A[C];if(e.setFromPoints(D,y.points),L.isSeparated(e)||(o.copy(_).cross(D),e.setFromPoints(o,M.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}const S=y.satBounds,R=y.satAxes;for(let C=1;C<4;C++){const L=S[C],D=R[C];if(e.setFromPoints(D,M.points),L.isSeparated(e)||(o.crossVectors(_,D),e.setFromPoints(o,M.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}return b&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(M,y,b,T,_,w,A,S,R,C,L){let D=A/(A-S);C.x=T+(_-T)*D,L.start.subVectors(y,M).multiplyScalar(D).add(M),D=A/(A-R),C.y=T+(w-T)*D,L.end.subVectors(b,M).multiplyScalar(D).add(M)}function p(M,y,b,T,_,w,A,S,R,C,L){if(_>0)d(M.c,M.a,M.b,T,y,b,R,A,S,C,L);else if(w>0)d(M.b,M.a,M.c,b,y,T,S,A,R,C,L);else if(S*R>0||A!=0)d(M.a,M.b,M.c,y,b,T,A,S,R,C,L);else if(S!=0)d(M.b,M.a,M.c,b,y,T,S,A,R,C,L);else if(R!=0)d(M.c,M.a,M.b,T,y,b,R,A,S,C,L);else return!0;return!1}function v(M,y,b,T){const _=y.degenerateSegment,w=M.plane.distanceToPoint(_.start),A=M.plane.distanceToPoint(_.end);return Dn(w)?Dn(A)?f(M,y,b,T):(b&&(b.start.copy(_.start),b.end.copy(_.start)),M.containsPoint(_.start)):Dn(A)?(b&&(b.start.copy(_.end),b.end.copy(_.end)),M.containsPoint(_.end)):M.plane.intersectLine(_,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),M.containsPoint(n)):!1}function m(M,y,b){const T=y.a;return Dn(M.plane.distanceToPoint(T))&&M.containsPoint(T)?(b&&(b.start.copy(T),b.end.copy(T)),!0):!1}function g(M,y,b){const T=M.degenerateSegment,_=y.a;return T.closestPointToPoint(_,!0,n),_.distanceToSquared(n)<bd?(b&&(b.start.copy(_),b.end.copy(_)),!0):!1}function x(M,y,b,T){if(M.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){const _=M.degenerateSegment,w=y.degenerateSegment,A=i,S=r;_.delta(A),w.delta(S);const R=n.subVectors(w.start,_.start),C=A.x*S.y-A.y*S.x;if(Dn(C))return!1;const L=(R.x*S.y-R.y*S.x)/C,D=-(A.x*R.y-A.y*R.x)/C;if(L<0||L>1||D<0||D>1)return!1;const F=_.start.z+A.z*L,V=w.start.z+S.z*D;return Dn(F-V)?(b&&(b.start.copy(_.start).addScaledVector(A,L),b.end.copy(_.start).addScaledVector(A,L)),!0):!1}else return y.isDegenerateIntoPoint?g(M,y,b):v(y,M,b,T);else{if(M.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(M.a)<bd?(b&&(b.start.copy(M.a),b.end.copy(M.a)),!0):!1:y.isDegenerateIntoSegment?g(y,M,b):m(y,M,b);if(y.isDegenerateIntoPoint)return m(M,y,b);if(y.isDegenerateIntoSegment)return v(M,y,b,T)}}return function(y,b=null,T=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(s.copy(y),s.update(),y=s);const _=x(this,y,b,T);if(_!==void 0)return _;const w=this.plane,A=y.plane;let S=A.distanceToPoint(this.a),R=A.distanceToPoint(this.b),C=A.distanceToPoint(this.c);Dn(S)&&(S=0),Dn(R)&&(R=0),Dn(C)&&(C=0);const L=S*R,D=S*C;if(L>0&&D>0)return!1;let F=w.distanceToPoint(y.a),V=w.distanceToPoint(y.b),z=w.distanceToPoint(y.c);Dn(F)&&(F=0),Dn(V)&&(V=0),Dn(z)&&(z=0);const Q=F*V,G=F*z;if(Q>0&&G>0)return!1;i.copy(w.normal),r.copy(A.normal);const J=i.cross(r);let ce=0,ge=Math.abs(J.x);const Pe=Math.abs(J.y);Pe>ge&&(ge=Pe,ce=1),Math.abs(J.z)>ge&&(ce=2);const fe=Ab[ce],Le=this.a[fe],He=this.b[fe],Se=this.c[fe],We=y.a[fe],yt=y.b[fe],Xe=y.c[fe];if(p(this,Le,He,Se,L,D,S,R,C,u,a))return f(this,y,b,T);if(p(y,We,yt,Xe,Q,G,F,V,z,h,l))return f(this,y,b,T);if(u.y<u.x){const et=u.y;u.y=u.x,u.x=et,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(h.y<h.x){const et=h.y;h.y=h.x,h.x=et,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<h.x||h.y<u.x?!1:(b&&(h.x>u.x?b.start.copy(l.start):b.start.copy(a.start),h.y<u.y?b.end.copy(l.end):b.end.copy(a.end)),!0)}})();Jn.prototype.distanceToPoint=(function(){const s=new I;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();Jn.prototype.distanceToTriangle=(function(){const s=new I,e=new I,t=["a","b","c"],n=new ki,i=new ki;return function(o,a=null,l=null){const c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let h=0;h<3;h++){let f;const d=t[h],p=o[d];this.closestPointToPoint(p,s),f=p.distanceToSquared(s),f<u&&(u=f,a&&a.copy(s),l&&l.copy(p));const v=this[d];o.closestPointToPoint(v,s),f=v.distanceToSquared(s),f<u&&(u=f,a&&a.copy(v),l&&l.copy(s))}for(let h=0;h<3;h++){const f=t[h],d=t[(h+1)%3];n.set(this[f],this[d]);for(let p=0;p<3;p++){const v=t[p],m=t[(p+1)%3];i.set(o[v],o[m]),oh(n,i,s,e);const g=s.distanceToSquared(e);g<u&&(u=g,a&&a.copy(s),l&&l.copy(e))}}return Math.sqrt(u)}})();class _n{constructor(e,t,n){this.isOrientedBox=!0,this.min=new I,this.max=new I,this.matrix=new Ve,this.invMatrix=new Ve,this.points=new Array(8).fill().map(()=>new I),this.satAxes=new Array(3).fill().map(()=>new I),this.satBounds=new Array(3).fill().map(()=>new Bi),this.alignedSatBounds=new Array(3).fill().map(()=>new Bi),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}}_n.prototype.update=(function(){return function(){const e=this.matrix,t=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){const f=1*c|2*u|4*h,d=i[f];d.x=c?n.x:t.x,d.y=u?n.y:t.y,d.z=h?n.z:t.z,d.applyMatrix4(e)}const r=this.satBounds,o=this.satAxes,a=i[0];for(let c=0;c<3;c++){const u=o[c],h=r[c],f=1<<c,d=i[f];u.subVectors(a,d),h.setFromPoints(u,i)}const l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();_n.prototype.intersectsBox=(function(){const s=new Bi;return function(t){this.needsUpdate&&this.update();const n=t.min,i=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let l=0;l<3;l++){const c=o[l],u=r[l];if(s.setFromBox(c,t),u.isSeparated(s))return!1}return!0}})();_n.prototype.intersectsTriangle=(function(){const s=new Jn,e=new Array(3),t=new Bi,n=new Bi,i=new I;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);const a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){const d=a[f],p=l[f];if(t.setFromPoints(p,e),d.isSeparated(t))return!1}const c=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){const d=c[f],p=u[f];if(t.setFromPoints(p,h),d.isSeparated(t))return!1}for(let f=0;f<3;f++){const d=l[f];for(let p=0;p<4;p++){const v=u[p];if(i.crossVectors(d,v),t.setFromPoints(i,e),n.setFromPoints(i,h),t.isSeparated(n))return!1}}return!0}})();_n.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();_n.prototype.distanceToPoint=(function(){const s=new I;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();_n.prototype.distanceToBox=(function(){const s=["x","y","z"],e=new Array(12).fill().map(()=>new ki),t=new Array(12).fill().map(()=>new ki),n=new I,i=new I;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.clampPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;const u=a*a,h=o.min,f=o.max,d=this.points;let p=1/0;for(let m=0;m<8;m++){const g=d[m];i.copy(g).clamp(h,f);const x=g.distanceToSquared(i);if(x<p&&(p=x,l&&l.copy(g),c&&c.copy(i),x<u))return Math.sqrt(x)}let v=0;for(let m=0;m<3;m++)for(let g=0;g<=1;g++)for(let x=0;x<=1;x++){const M=(m+1)%3,y=(m+2)%3,b=g<<M|x<<y,T=1<<m|g<<M|x<<y,_=d[b],w=d[T];e[v].set(_,w);const S=s[m],R=s[M],C=s[y],L=t[v],D=L.start,F=L.end;D[S]=h[S],D[R]=g?h[R]:f[R],D[C]=x?h[C]:f[C],F[S]=f[S],F[R]=g?h[R]:f[R],F[C]=x?h[C]:f[C],v++}for(let m=0;m<=1;m++)for(let g=0;g<=1;g++)for(let x=0;x<=1;x++){i.x=m?f.x:h.x,i.y=g?f.y:h.y,i.z=x?f.z:h.z,this.closestPointToPoint(i,n);const M=i.distanceToSquared(n);if(M<p&&(p=M,l&&l.copy(n),c&&c.copy(i),M<u))return Math.sqrt(M)}for(let m=0;m<12;m++){const g=e[m];for(let x=0;x<12;x++){const M=t[x];oh(g,M,n,i);const y=n.distanceToSquared(i);if(y<p&&(p=y,l&&l.copy(n),c&&c.copy(i),y<u))return Math.sqrt(y)}}return Math.sqrt(p)}})();class Eb extends sh{constructor(){super(()=>new Jn)}}const On=new Eb,Dr=new I,fc=new I;function Rb(s,e,t={},n=0,i=1/0){const r=n*n,o=i*i;let a=1/0,l=null;if(s.shapecast({boundsTraverseOrder:u=>(Dr.copy(e).clamp(u.min,u.max),Dr.distanceToSquared(e)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Dr);const f=e.distanceToSquared(Dr);return f<a&&(fc.copy(Dr),a=f,l=h),f<r}}),a===1/0)return null;const c=Math.sqrt(a);return t.point?t.point.copy(fc):t.point=fc.clone(),t.distance=c,t.faceIndex=l,t}const fa=parseInt(xo)>=169,Cb=parseInt(xo)<=161,ls=new I,cs=new I,us=new I,da=new re,pa=new re,ma=new re,Td=new I,wd=new I,Ad=new I,Ur=new I;function Pb(s,e,t,n,i,r,o,a){let l;if(r===Yt?l=s.intersectTriangle(n,t,e,!0,i):l=s.intersectTriangle(e,t,n,r!==En,i),l===null)return null;const c=s.origin.distanceTo(i);return c<o||c>a?null:{distance:c,point:i.clone()}}function Ed(s,e,t,n,i,r,o,a,l,c,u){ls.fromBufferAttribute(e,r),cs.fromBufferAttribute(e,o),us.fromBufferAttribute(e,a);const h=Pb(s,ls,cs,us,Ur,l,c,u);if(h){if(n){da.fromBufferAttribute(n,r),pa.fromBufferAttribute(n,o),ma.fromBufferAttribute(n,a),h.uv=new re;const d=vn.getInterpolation(Ur,ls,cs,us,da,pa,ma,h.uv);fa||(h.uv=d)}if(i){da.fromBufferAttribute(i,r),pa.fromBufferAttribute(i,o),ma.fromBufferAttribute(i,a),h.uv1=new re;const d=vn.getInterpolation(Ur,ls,cs,us,da,pa,ma,h.uv1);fa||(h.uv1=d),Cb&&(h.uv2=h.uv1)}if(t){Td.fromBufferAttribute(t,r),wd.fromBufferAttribute(t,o),Ad.fromBufferAttribute(t,a),h.normal=new I;const d=vn.getInterpolation(Ur,ls,cs,us,Td,wd,Ad,h.normal);h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1),fa||(h.normal=d)}const f={a:r,b:o,c:a,normal:new I,materialIndex:0};if(vn.getNormal(ls,cs,us,f.normal),h.face=f,h.faceIndex=r,fa){const d=new I;vn.getBarycoord(Ur,ls,cs,us,d),h.barycoord=d}}return h}function Rd(s){return s&&s.isMaterial?s.side:s}function pl(s,e,t,n,i,r,o){const a=n*3;let l=a+0,c=a+1,u=a+2;const{index:h,groups:f}=s;s.index&&(l=h.getX(l),c=h.getX(c),u=h.getX(u));const{position:d,normal:p,uv:v,uv1:m}=s.attributes;if(Array.isArray(e)){const g=n*3;for(let x=0,M=f.length;x<M;x++){const{start:y,count:b,materialIndex:T}=f[x];if(g>=y&&g<y+b){const _=Rd(e[T]),w=Ed(t,d,p,v,m,l,c,u,_,r,o);if(w)if(w.faceIndex=n,w.face.materialIndex=T,i)i.push(w);else return w}}}else{const g=Rd(e),x=Ed(t,d,p,v,m,l,c,u,g,r,o);if(x)if(x.faceIndex=n,x.face.materialIndex=0,i)i.push(x);else return x}return null}function on(s,e,t,n){const i=s.a,r=s.b,o=s.c;let a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function Lb(s,e,t,n,i,r,o,a){const{geometry:l,_indirectBuffer:c}=s;for(let u=n,h=n+i;u<h;u++)pl(l,e,t,u,r,o,a)}function Ib(s,e,t,n,i,r,o){const{geometry:a,_indirectBuffer:l}=s;let c=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=pl(a,e,t,h,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Nb(s,e,t,n,i,r,o){const{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=s,h=e+s;u<h;u++){let f;if(f=u,on(o,f*3,l,c),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function Db(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let r,o,a,l,c=0;const u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(f,d,p=!1){const v=f*2;if(Vt(v,a)){const m=rn(f,o),g=dn(v,a);let x=1/0,M=1/0,y=1/0,b=-1/0,T=-1/0,_=-1/0;for(let w=3*m,A=3*(m+g);w<A;w++){let S=n[w];const R=i.getX(S),C=i.getY(S),L=i.getZ(S);R<x&&(x=R),R>b&&(b=R),C<M&&(M=C),C>T&&(T=C),L<y&&(y=L),L>_&&(_=L)}return l[f+0]!==x||l[f+1]!==M||l[f+2]!==y||l[f+3]!==b||l[f+4]!==T||l[f+5]!==_?(l[f+0]=x,l[f+1]=M,l[f+2]=y,l[f+3]=b,l[f+4]=T,l[f+5]=_,!0):!1}else{const m=Qt(f),g=jt(f,o);let x=p,M=!1,y=!1;if(e){if(!x){const S=m/Xt+d/Pn,R=g/Xt+d/Pn;M=e.has(S),y=e.has(R),x=!M&&!y}}else M=!0,y=!0;const b=x||M,T=x||y;let _=!1;b&&(_=h(m,d,x));let w=!1;T&&(w=h(g,d,x));const A=_||w;if(A)for(let S=0;S<3;S++){const R=m+S,C=g+S,L=l[R],D=l[R+3],F=l[C],V=l[C+3];l[f+S]=L<F?L:F,l[f+S+3]=D>V?D:V}return A}}}function Fn(s,e,t,n,i){let r,o,a,l,c,u;const h=1/t.direction.x,f=1/t.direction.y,d=1/t.direction.z,p=t.origin.x,v=t.origin.y,m=t.origin.z;let g=e[s],x=e[s+3],M=e[s+1],y=e[s+3+1],b=e[s+2],T=e[s+3+2];return h>=0?(r=(g-p)*h,o=(x-p)*h):(r=(x-p)*h,o=(g-p)*h),f>=0?(a=(M-v)*f,l=(y-v)*f):(a=(y-v)*f,l=(M-v)*f),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(b-m)*d,u=(T-m)*d):(c=(T-m)*d,u=(b-m)*d),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=i&&o>=n)}function Ub(s,e,t,n,i,r,o,a){const{geometry:l,_indirectBuffer:c}=s;for(let u=n,h=n+i;u<h;u++){let f=c?c[u]:u;pl(l,e,t,f,r,o,a)}}function Ob(s,e,t,n,i,r,o){const{geometry:a,_indirectBuffer:l}=s;let c=1/0,u=null;for(let h=n,f=n+i;h<f;h++){let d;d=pl(a,e,t,l?l[h]:h,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Fb(s,e,t,n,i,r,o){const{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=s,h=e+s;u<h;u++){let f;if(f=t.resolveTriangleIndex(u),on(o,f*3,l,c),o.needsUpdate=!0,n(o,f,i,r))return!0}return!1}function kb(s,e,t,n,i,r,o){Tt.setBuffer(s._roots[e]),Fn(0,Tt.float32Array,n,r,o)&&xu(0,s,t,n,i,r,o),Tt.clearBuffer()}function xu(s,e,t,n,i,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=Tt,u=s*2;if(Vt(u,l)){const f=rn(s,c),d=dn(u,l);Lb(e,t,n,f,d,i,r,o)}else{const f=Qt(s);Fn(f,a,n,r,o)&&xu(f,e,t,n,i,r,o);const d=jt(s,c);Fn(d,a,n,r,o)&&xu(d,e,t,n,i,r,o)}}const Bb=["x","y","z"];function zb(s,e,t,n,i,r){Tt.setBuffer(s._roots[e]);let o=null;return Fn(0,Tt.float32Array,n,i,r)&&(o=_u(0,s,t,n,i,r)),Tt.clearBuffer(),o}function _u(s,e,t,n,i,r){const{float32Array:o,uint16Array:a,uint32Array:l}=Tt;let c=s*2;if(Vt(c,a)){const h=rn(s,l),f=dn(c,a);return Ib(e,t,n,h,f,i,r)}else{const h=nh(s,l),f=Bb[h],p=n.direction[f]>=0;let v,m;p?(v=Qt(s),m=jt(s,l)):(v=jt(s,l),m=Qt(s));const x=Fn(v,o,n,i,r)?_u(v,e,t,n,i,r):null;if(x){const b=x.point[f];if(p?b<=o[m+h]:b>=o[m+h+3])return x}const y=Fn(m,o,n,i,r)?_u(m,e,t,n,i,r):null;return x&&y?x.distance<=y.distance?x:y:x||y||null}}const ga=new Ht,Ys=new Jn,Ks=new Jn,Or=new Ve,Cd=new _n,va=new _n;function Vb(s,e,t,n){Tt.setBuffer(s._roots[e]);const i=yu(0,s,t,n);return Tt.clearBuffer(),i}function yu(s,e,t,n,i=null){const{float32Array:r,uint16Array:o,uint32Array:a}=Tt;let l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Cd.set(t.boundingBox.min,t.boundingBox.max,n),i=Cd),Vt(l,o)){const u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,p=t.attributes.position,v=rn(s,a),m=dn(l,o);if(Or.copy(n).invert(),t.boundsTree)return zt(s,r,va),va.matrix.copy(Or),va.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>va.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let M=v*3,y=(m+v)*3;M<y;M+=3)if(on(Ks,M,h,f),Ks.needsUpdate=!0,x.intersectsTriangle(Ks))return!0;return!1}});{const g=dl(t);for(let x=v*3,M=(m+v)*3;x<M;x+=3){on(Ys,x,h,f),Ys.a.applyMatrix4(Or),Ys.b.applyMatrix4(Or),Ys.c.applyMatrix4(Or),Ys.needsUpdate=!0;for(let y=0,b=g*3;y<b;y+=3)if(on(Ks,y,d,p),Ks.needsUpdate=!0,Ys.intersectsTriangle(Ks))return!0}}}else{const u=Qt(s),h=jt(s,a);return zt(u,r,ga),!!(i.intersectsBox(ga)&&yu(u,e,t,n,i)||(zt(h,r,ga),i.intersectsBox(ga)&&yu(h,e,t,n,i)))}}const xa=new Ve,dc=new _n,Fr=new _n,Gb=new I,Hb=new I,Wb=new I,qb=new I;function Xb(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),dc.set(e.boundingBox.min,e.boundingBox.max,t),dc.needsUpdate=!0;const a=s.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,f=On.getPrimitive(),d=On.getPrimitive();let p=Gb,v=Hb,m=null,g=null;i&&(m=Wb,g=qb);let x=1/0,M=null,y=null;return xa.copy(t).invert(),Fr.matrix.copy(xa),s.shapecast({boundsTraverseOrder:b=>dc.distanceToBox(b),intersectsBounds:(b,T,_)=>_<x&&_<o?(T&&(Fr.min.copy(b.min),Fr.max.copy(b.max),Fr.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:w=>Fr.distanceToBox(w),intersectsBounds:(w,A,S)=>S<x&&S<o,intersectsRange:(w,A)=>{for(let S=w,R=w+A;S<R;S++){on(d,3*S,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let C=b,L=b+T;C<L;C++){on(f,3*C,c,l),f.needsUpdate=!0;const D=f.distanceToTriangle(d,p,m);if(D<x&&(v.copy(p),g&&g.copy(m),x=D,M=C,y=S),D<r)return!0}}}});{const _=dl(e);for(let w=0,A=_;w<A;w++){on(d,3*w,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let S=b,R=b+T;S<R;S++){on(f,3*S,c,l),f.needsUpdate=!0;const C=f.distanceToTriangle(d,p,m);if(C<x&&(v.copy(p),g&&g.copy(m),x=C,M=S,y=w),C<r)return!0}}}}}),On.releasePrimitive(f),On.releasePrimitive(d),x===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=x,n.faceIndex=M,i&&(i.point?i.point.copy(g):i.point=g.clone(),i.point.applyMatrix4(xa),v.applyMatrix4(xa),i.distance=v.sub(i.point).length(),i.faceIndex=y),n)}function Yb(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));const t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position;let r,o,a,l,c=0;const u=s._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(f,d,p=!1){const v=f*2;if(Vt(v,a)){const m=rn(f,o),g=dn(v,a);let x=1/0,M=1/0,y=1/0,b=-1/0,T=-1/0,_=-1/0;for(let w=m,A=m+g;w<A;w++){const S=3*s.resolveTriangleIndex(w);for(let R=0;R<3;R++){let C=S+R;C=n?n[C]:C;const L=i.getX(C),D=i.getY(C),F=i.getZ(C);L<x&&(x=L),L>b&&(b=L),D<M&&(M=D),D>T&&(T=D),F<y&&(y=F),F>_&&(_=F)}}return l[f+0]!==x||l[f+1]!==M||l[f+2]!==y||l[f+3]!==b||l[f+4]!==T||l[f+5]!==_?(l[f+0]=x,l[f+1]=M,l[f+2]=y,l[f+3]=b,l[f+4]=T,l[f+5]=_,!0):!1}else{const m=Qt(f),g=jt(f,o);let x=p,M=!1,y=!1;if(e){if(!x){const S=m/Xt+d/Pn,R=g/Xt+d/Pn;M=e.has(S),y=e.has(R),x=!M&&!y}}else M=!0,y=!0;const b=x||M,T=x||y;let _=!1;b&&(_=h(m,d,x));let w=!1;T&&(w=h(g,d,x));const A=_||w;if(A)for(let S=0;S<3;S++){const R=m+S,C=g+S,L=l[R],D=l[R+3],F=l[C],V=l[C+3];l[f+S]=L<F?L:F,l[f+S+3]=D>V?D:V}return A}}}function Kb(s,e,t,n,i,r,o){Tt.setBuffer(s._roots[e]),Fn(0,Tt.float32Array,n,r,o)&&Mu(0,s,t,n,i,r,o),Tt.clearBuffer()}function Mu(s,e,t,n,i,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=Tt,u=s*2;if(Vt(u,l)){const f=rn(s,c),d=dn(u,l);Ub(e,t,n,f,d,i,r,o)}else{const f=Qt(s);Fn(f,a,n,r,o)&&Mu(f,e,t,n,i,r,o);const d=jt(s,c);Fn(d,a,n,r,o)&&Mu(d,e,t,n,i,r,o)}}const $b=["x","y","z"];function Zb(s,e,t,n,i,r){Tt.setBuffer(s._roots[e]);let o=null;return Fn(0,Tt.float32Array,n,i,r)&&(o=Su(0,s,t,n,i,r)),Tt.clearBuffer(),o}function Su(s,e,t,n,i,r){const{float32Array:o,uint16Array:a,uint32Array:l}=Tt;let c=s*2;if(Vt(c,a)){const h=rn(s,l),f=dn(c,a);return Ob(e,t,n,h,f,i,r)}else{const h=nh(s,l),f=$b[h],p=n.direction[f]>=0;let v,m;p?(v=Qt(s),m=jt(s,l)):(v=jt(s,l),m=Qt(s));const x=Fn(v,o,n,i,r)?Su(v,e,t,n,i,r):null;if(x){const b=x.point[f];if(p?b<=o[m+h]:b>=o[m+h+3])return x}const y=Fn(m,o,n,i,r)?Su(m,e,t,n,i,r):null;return x&&y?x.distance<=y.distance?x:y:x||y||null}}const _a=new Ht,$s=new Jn,Zs=new Jn,kr=new Ve,Pd=new _n,ya=new _n;function Jb(s,e,t,n){Tt.setBuffer(s._roots[e]);const i=bu(0,s,t,n);return Tt.clearBuffer(),i}function bu(s,e,t,n,i=null){const{float32Array:r,uint16Array:o,uint32Array:a}=Tt;let l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Pd.set(t.boundingBox.min,t.boundingBox.max,n),i=Pd),Vt(l,o)){const u=e.geometry,h=u.index,f=u.attributes.position,d=t.index,p=t.attributes.position,v=rn(s,a),m=dn(l,o);if(kr.copy(n).invert(),t.boundsTree)return zt(s,r,ya),ya.matrix.copy(kr),ya.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:x=>ya.intersectsBox(x),intersectsTriangle:x=>{x.a.applyMatrix4(n),x.b.applyMatrix4(n),x.c.applyMatrix4(n),x.needsUpdate=!0;for(let M=v,y=m+v;M<y;M++)if(on(Zs,3*e.resolveTriangleIndex(M),h,f),Zs.needsUpdate=!0,x.intersectsTriangle(Zs))return!0;return!1}});{const g=dl(t);for(let x=v,M=m+v;x<M;x++){const y=e.resolveTriangleIndex(x);on($s,3*y,h,f),$s.a.applyMatrix4(kr),$s.b.applyMatrix4(kr),$s.c.applyMatrix4(kr),$s.needsUpdate=!0;for(let b=0,T=g*3;b<T;b+=3)if(on(Zs,b,d,p),Zs.needsUpdate=!0,$s.intersectsTriangle(Zs))return!0}}}else{const u=Qt(s),h=jt(s,a);return zt(u,r,_a),!!(i.intersectsBox(_a)&&bu(u,e,t,n,i)||(zt(h,r,_a),i.intersectsBox(_a)&&bu(h,e,t,n,i)))}}const Ma=new Ve,pc=new _n,Br=new _n,Qb=new I,jb=new I,eT=new I,tT=new I;function nT(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),pc.set(e.boundingBox.min,e.boundingBox.max,t),pc.needsUpdate=!0;const a=s.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,f=On.getPrimitive(),d=On.getPrimitive();let p=Qb,v=jb,m=null,g=null;i&&(m=eT,g=tT);let x=1/0,M=null,y=null;return Ma.copy(t).invert(),Br.matrix.copy(Ma),s.shapecast({boundsTraverseOrder:b=>pc.distanceToBox(b),intersectsBounds:(b,T,_)=>_<x&&_<o?(T&&(Br.min.copy(b.min),Br.max.copy(b.max),Br.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(e.boundsTree){const _=e.boundsTree;return _.shapecast({boundsTraverseOrder:w=>Br.distanceToBox(w),intersectsBounds:(w,A,S)=>S<x&&S<o,intersectsRange:(w,A)=>{for(let S=w,R=w+A;S<R;S++){const C=_.resolveTriangleIndex(S);on(d,3*C,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let L=b,D=b+T;L<D;L++){const F=s.resolveTriangleIndex(L);on(f,3*F,c,l),f.needsUpdate=!0;const V=f.distanceToTriangle(d,p,m);if(V<x&&(v.copy(p),g&&g.copy(m),x=V,M=L,y=S),V<r)return!0}}}})}else{const _=dl(e);for(let w=0,A=_;w<A;w++){on(d,3*w,h,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let S=b,R=b+T;S<R;S++){const C=s.resolveTriangleIndex(S);on(f,3*C,c,l),f.needsUpdate=!0;const L=f.distanceToTriangle(d,p,m);if(L<x&&(v.copy(p),g&&g.copy(m),x=L,M=S,y=w),L<r)return!0}}}}}),On.releasePrimitive(f),On.releasePrimitive(d),x===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=x,n.faceIndex=M,i&&(i.point?i.point.copy(g):i.point=g.clone(),i.point.applyMatrix4(Ma),v.applyMatrix4(Ma),i.distance=v.sub(i.point).length(),i.faceIndex=y),n)}function Ld(s,e,t){return s===null?null:(s.point.applyMatrix4(e.matrixWorld),s.distance=s.point.distanceTo(t.ray.origin),s.object=e,s)}const Sa=new _n,ba=new ys,Id=new I,Nd=new Ve,Dd=new I,mc=["getX","getY","getZ"];class nl extends bb{static serialize(e,t={}){t={cloneBuffers:!0,...t};const n=e.geometry,i=e._roots,r=e._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=i.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};const{index:i,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));const a=new nl(t,{...n,[th]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){const c=t.getIndex();if(c===null){const u=new Ot(e.index,1,!1);t.setIndex(u)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){const h=c[u],f=new Uint32Array(h),d=new Uint16Array(h);for(let p=0,v=h.byteLength/Pn;p<v;p++){const m=Xt*p,g=2*m;Vt(g,d)||(f[m+6]=f[m+6]/Xt-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){const i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=(r?r[e]:e)*3;let u=c+0,h=c+1,f=c+2;a&&(u=a[u],h=a[h],f=a[f]);for(let d=0;d<3;d++){const p=o[mc[d]](u),v=o[mc[d]](h),m=o[mc[d]](f);let g=p;v<g&&(g=v),m<g&&(g=m);let x=p;v>x&&(x=v),m>x&&(x=m),t[n+d]=g,t[n+d+3]=x}return t}computePrimitiveBounds(e,t,n){const i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=o.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const c=o.array,u=o.offset||0;let h=3;o.isInterleavedBufferAttribute&&(h=o.data.stride);const f=["getX","getY","getZ"],d=n.offset;for(let p=e,v=e+t;p<v;p++){const g=(r?r[p]:p)*3,x=(p-d)*6;let M=g+0,y=g+1,b=g+2;a&&(M=a[M],y=a[y],b=a[b]),l||(M=M*h+u,y=y*h+u,b=b*h+u);for(let T=0;T<3;T++){let _,w,A;l?(_=o[f[T]](M),w=o[f[T]](y),A=o[f[T]](b)):(_=c[M+T],w=c[y+T],A=c[b+T]);let S=_;w<S&&(S=w),A<S&&(S=A);let R=_;w>R&&(R=w),A>R&&(R=A);const C=(R-S)/2,L=T*2;n[x+L+0]=S+C,n[x+L+1]=C+(Math.abs(S)+C)*Ua}}return n}raycastObject3D(e,t,n=[]){const{material:i}=e;if(i===void 0)return;Nd.copy(e.matrixWorld).invert(),ba.copy(t.ray).applyMatrix4(Nd),Dd.setFromMatrixScale(e.matrixWorld),Id.copy(ba.direction).multiply(Dd);const r=Id.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(ba,i,o,a);l=Ld(l,e,t),l&&n.push(l)}else{const l=this.raycast(ba,i,o,a);for(let c=0,u=l.length;c<u;c++){const h=Ld(l[c],e,t);h&&n.push(h)}}return n}refit(e=null){return(this.indirect?Yb:Db)(this,e)}raycast(e,t=di,n=0,i=1/0){const r=this._roots,o=[],a=this.indirect?Kb:kb;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,n,i);return o}raycastFirst(e,t=di,n=0,i=1/0){const r=this._roots;let o=null;const a=this.indirect?Zb:zb;for(let l=0,c=r.length;l<c;l++){const u=a(this,l,t,e,n,i);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(e,t){let n=!1;const i=this._roots,r=this.indirect?Jb:Vb;for(let o=0,a=i.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){const t=On.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?Fb:Nb});return On.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n;const o=On.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=On.getPrimitive(),u=e.geometry.index,h=e.geometry.attributes.position;if(r){if(!(e instanceof nl))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const f=(d,p,v,m,g,x,M,y)=>{for(let b=v,T=v+m;b<T;b++){const _=e.resolveTriangleIndex(b);on(c,_*3,u,h),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let w=d,A=d+p;w<A;w++){const S=this.resolveTriangleIndex(w);if(on(o,S*3,a,l),o.needsUpdate=!0,r(o,c,S,_,g,x,M,y))return!0}}return!1};if(i){const d=i;i=function(p,v,m,g,x,M,y,b){return d(p,v,m,g,x,M,y,b)?!0:f(p,v,m,g,x,M,y,b)}}else i=f}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return Sa.set(e.min,e.max,t),Sa.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Sa.intersectsBox(n),intersectsTriangle:n=>Sa.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,o=1/0){return(this.indirect?nT:Xb)(this,e,t,n,i,r,o)}closestPointToPoint(e,t={},n=0,i=1/0){return Rb(this,e,t,n,i)}}const Ud=new WeakMap;function il(s){let e=Ud.get(s);return e||(e=new Am(s),Ud.set(s,e)),e}class iT{constructor(e){this.tool=e}cached=new WeakMap;tiles=new Map;installed=[];get(e,t){const n=[];for(const i of e.children){if(!i.visible||i===t||i===this.tool||i instanceof At&&i.material.side===Yt)continue;i.updateMatrix();let r=this.cached.get(i);(!r||r.face!==e||!r.pose.equals(i.matrix))&&(r={face:e,pose:i.matrix.clone(),map:new Am(e,i)},this.cached.set(i,r)),r.map.bounds.isEmpty()||n.push(r.map)}if(n.length===this.installed.length&&n.every((i,r)=>this.installed[r]===i))return this;this.installed=n,this.tiles.clear();for(const i of n){const{min:r,max:o}=i.bounds;for(let a=Math.floor((r.y-1)/16);a<=Math.floor((o.y+1)/16);a++)for(let l=Math.floor((r.x-1)/16);l<=Math.floor((o.x+1)/16);l++){const c=a*1024+l;let u=this.tiles.get(c);u||this.tiles.set(c,u=[]),u.push(i)}}return this}hit={point:new I,distance:0,faceIndex:0};separate(e,t){for(const n of this.installed){if(n.bounds.distanceToPoint(e)>=t)continue;const i=n.volume.closestPointToPoint(e,this.hit,0,t);i&&i.distance>1e-5&&e.addScaledVector(i.point.sub(e),1-t/i.distance)}}top(e,t){const n=this.tiles.get(Math.floor(t/16)*1024+Math.floor(e/16));let i=-1/0;if(n)for(const r of n)r.bounds.max.z>i&&(i=Math.max(i,r.top(e,t)));return i}}class Am{tree;points;get volume(){if(!this.tree){const e=new Et;e.setAttribute("position",new Ot(this.points,3)),this.tree=new nl(e),this.points=void 0}return this.tree}depth;width;height;origin=new I;density;bounds=new Ht;constructor(e,t=e){const n=[];t.updateWorldMatrix(!0,!0);const i=e.matrixWorld.clone().invert();t.traverseVisible(h=>{h instanceof At&&h.geometry.hasAttribute("pigment")&&h.material.side!==Yt&&n.push(h)});const r=n.map(h=>{const f=i.clone().multiply(h.matrixWorld),d=h.geometry.getAttribute("position").clone().applyMatrix4(f);return this.bounds.union(new Ht().setFromBufferAttribute(d)),{points:d,index:h.geometry.index}});this.points=new Float32Array(r.reduce((h,f)=>h+(f.index?.count??f.points.count)*3,0));let o=0;for(const{points:h,index:f}of r)if(!f)this.points.set(h.array,o),o+=h.count*3;else for(let d=0;d<f.count;d++){const p=f.getX(d);this.points[o++]=h.getX(p),this.points[o++]=h.getY(p),this.points[o++]=h.getZ(p)}const a=this.bounds.getSize(new I);this.density=Math.min(5,(t===e?480:900)/Math.max(1,a.x,a.y)),this.origin.copy(this.bounds.min),this.width=Math.ceil(a.x*this.density)+1,this.height=Math.ceil(a.y*this.density)+1,this.depth=new Float32Array(this.width*this.height).fill(-1/0);const l=new I,c=new I,u=new I;for(const{points:h,index:f}of r){const d=(p,v)=>(p.fromBufferAttribute(h,f?f.getX(v):v),p.x=(p.x-this.origin.x)*this.density,p.y=(p.y-this.origin.y)*this.density,p);for(let p=0;p<(f?.count??h.count);p+=3){d(l,p),d(c,p+1),d(u,p+2);const v=Math.ceil(Math.min(l.x,c.x,u.x)),m=Math.floor(Math.max(l.x,c.x,u.x)),g=Math.ceil(Math.min(l.y,c.y,u.y)),x=Math.floor(Math.max(l.y,c.y,u.y));c.sub(l),u.sub(l);const M=c.x*u.y-u.x*c.y;if(!(Math.abs(M)<1e-7))for(let y=g;y<=x;y++)for(let b=v;b<=m;b++){const T=((b-l.x)*u.y-(y-l.y)*u.x)/M,_=((y-l.y)*c.x-(b-l.x)*c.y)/M;if(T<-1e-5||_<-1e-5||T+_>1.00001)continue;const w=y*this.width+b;this.depth[w]=Math.max(this.depth[w],l.z+c.z*T+u.z*_)}}}}top(e,t){const n=Math.floor((e-this.origin.x)*this.density),i=Math.floor((t-this.origin.y)*this.density);if(n<-1||i<-1||n>=this.width||i>=this.height)return-1/0;const r=Math.max(0,n),o=Math.min(n+1,this.width-1),a=Math.max(0,i)*this.width,l=Math.min(i+1,this.height-1)*this.width;return Math.max(this.depth[a+r],this.depth[a+o],this.depth[l+r],this.depth[l+o])}}const Js=48,Qs=-16;class Od{poses=[];fixed=[];constructor(e){const t=u=>e.getAttribute(u),n=t("baseJoint"),i=t("middleJoint"),r=t("bendAxis"),o=new I,a=o.clone(),l=o.clone(),c=o.clone();for(let u=0;u<n.count;u++)n.getW(u)===0&&o.fromBufferAttribute(t("position"),u).toArray(this.fixed,this.fixed.length);for(let u=0;u<5;u++){const h=[];for(let d=0;d<n.count;d++)t("digit").getX(d)===u&&n.getW(d)>0&&h.push(d);const f=[];for(let d=Qs;d<=Js;d++){const p=new Float32Array(h.length*3);h.forEach((v,m)=>{a.fromBufferAttribute(n,v),l.fromBufferAttribute(i,v),c.fromBufferAttribute(r,v),o.fromBufferAttribute(t("position"),v).sub(l).applyAxisAngle(c,i.getW(v)*d/Js).add(l).sub(a).applyAxisAngle(c,n.getW(v)*d/Js).add(a).toArray(p,m*3)}),f.push(p)}this.poses.push(f)}}fit(e,t,n,i){const r=il(e);t.updateWorldMatrix(!0,!1);const a=e.matrixWorld.clone().invert().multiply(t.matrixWorld).elements,l=t.matrix.elements,c=.28*Math.hypot(a[2],a[6],a[10]);for(let u=0;u<5;u++){const h=d=>{const p=this.poses[u][d-Qs];for(let v=0;v<p.length;v+=3){const m=p[v],g=p[v+1],x=p[v+2];if(gc(i,l,m,g,x)>0||r.top(a[0]*m+a[4]*g+a[8]*x+a[12],a[1]*m+a[5]*g+a[9]*x+a[13])+c>a[2]*m+a[6]*g+a[10]*x+a[14])return!0}return!1};let f=Js;for(;f>Qs;){const d=Math.max(Qs,f-6);if(h(d)){for(;f>d+1&&!h(f-1);)f--;break}f=d}n[u]=f===Qs?[-.06,-.12,-.19,-.24,-.08][u]:f/Js}}lift(e,t,n,i,r){e.updateWorldMatrix(!0,!1);const o=e.matrix.elements,a=r&&il(r),l=r?.matrixWorld.clone().invert(),c=l?.clone().multiply(e.matrixWorld).elements,u=l?.multiply(e.parent.matrixWorld).elements[10]??0;let h=0;const f=(d,p,v)=>{h=Math.max(h,gc(i,o,d,p,v)),a&&c&&u>.1&&(h=Math.max(h,gc(a,c,d,p,v)/u))};for(let d=0;d<this.fixed.length;d+=3)f(this.fixed[d],this.fixed[d+1],this.fixed[d+2]);for(let d=0;d<5;d++){const p=this.flexion(d,t,n),v=this.poses[d][Math.floor(p)],m=this.poses[d][Math.ceil(p)],g=p%1;for(let x=0;x<v.length;x+=3)f(v[x]+(m[x]-v[x])*g,v[x+1]+(m[x+1]-v[x+1])*g,v[x+2]+(m[x+2]-v[x+2])*g)}return h}flexion(e,t,n){const i=[.04,0,.07,.14,.17][e];return it.lerp(t[e],1,it.smoothstep(n,i,.82+i))*Js-Qs}}function gc(s,e,t,n,i){return s.top(e[0]*t+e[4]*n+e[8]*i+e[12],e[1]*t+e[5]*n+e[9]*i+e[13])+.32*Math.hypot(e[2],e[6],e[10])-(e[2]*t+e[6]*n+e[10]*i+e[14])}const Ct=I,Oa=16,qn=it.smoothstep,an=new Ct,Zt=new Ct,Fd=new Ct,hs=new Ct,vc=new Ct,zr=new Ct,sT=new Mn,kd={point:new Ct,distance:0,faceIndex:0};class rT{constructor(e,t){this.start=t;const n=i=>e.getAttribute(i);for(let i=0;i<Oa;i++)this.rest.add(Zt.fromBufferAttribute(n("position"),t+i));this.rest.multiplyScalar(1/Oa);for(let i=0;i<Oa;i++)this.radius=Math.max(this.radius,Zt.fromBufferAttribute(n("position"),t+i).distanceTo(this.rest));this.axis.fromBufferAttribute(n("bendAxis"),t),this.base.fromBufferAttribute(n("baseJoint"),t),this.middle.fromBufferAttribute(n("middleJoint"),t),this.proximal=n("baseJoint").getW(t),this.distal=n("middleJoint").getW(t)}rest=new Ct;pose=new Ct;point=new Ct;goal=new Ct;radius=0;length=0;axis=new Ct;base=new Ct;middle=new Ct;proximal;distal;flex(e){this.pose.copy(this.rest).sub(this.middle).applyAxisAngle(this.axis,e*this.distal).add(this.middle).sub(this.base).applyAxisAngle(this.axis,e*this.proximal).add(this.base),this.goal.copy(this.pose),this.point.copy(this.pose)}}class oT{probe=new ys;lift;precision;into=new Ve;out=new Ve;radius;tree;constructor(e,t){const n=il(e);this.tree=n.volume;const i=n.bounds.getSize(new Ct);this.precision=Math.max(i.x,i.y)<18,this.into.copy(e.matrixWorld).invert().multiply(t.matrixWorld),this.out.copy(this.into).invert(),this.lift=new Ct().setFromMatrixPosition(this.out).applyMatrix4(t.matrix).z-(e.userData.seatZ??0),this.radius=this.into.getMaxScaleOnAxis()}cast(e,t){return this.probe.origin.copy(e).applyMatrix4(this.into),this.probe.direction.copy(t).transformDirection(this.into),this.tree.raycastFirst(this.probe,En)?.point.applyMatrix4(this.out)}distance(e,t,n){if(an.copy(e).applyMatrix4(this.into),!this.tree.closestPointToPoint(an,kd,0,this.radius*t))return 1/0;Fd.copy(kd.point).applyMatrix4(this.out),n.subVectors(e,Fd);const i=n.length();return i<1e-6?1/0:(n.multiplyScalar(1/i),i)}resolve(e,t){const n=this.distance(e,t,Zt);n<t&&e.addScaledVector(Zt,t-n)}}class Fa{constructor(e){this.source=e;for(let t=0;t<5;t++){const n=[],i=e.getAttribute("digit");for(let r=0;r<i.count;r+=Oa)if(i.getX(r)===t){const o=new rT(e,r);n.length&&(o.length=o.rest.distanceTo(n[n.length-1].rest)),n.push(o)}this.chains.push(n)}}chains=[];contact;up=new Ct;root=new Ve;inverse=new Ve;update(e,t,n,i,r,o,a,l,c=!1,u=0){e.updateWorldMatrix(!0,!1),this.root.copy(e.matrix),this.inverse.copy(this.root).invert(),this.up.set(0,0,1).transformDirection(this.inverse);const h=t&&new oT(t,e);this.contact=h;const f=1-qn(r,.02,.72);for(let p=0;p<5;p++){const v=this.chains[p],m=this.source.getAttribute("bendAxis").getW(v[0].start),g=it.lerp(i[p],1,qn(r,m,m+.82)),x=!c&&!o&&p>0&&p<4&&h?.precision?qn(h.lift,12,52)*f*(.05+.054*p):0;for(const M of v)M.flex(g-x);h&&f>0&&!c&&this.aim(v,p,h,f,o,n,u)}const d=c?23:14;for(let p=0;p<d;p++)for(let v=0;v<5;v++){const m=this.chains[v];for(let x=3;x<=9;x++){const M=m[x];p<11&&M.point.add(Zt.subVectors(M.goal,M.point).multiplyScalar(.44).clampLength(0,2.4))}for(let x=9;x>=2;x--){const M=m[x],y=m[x-1];Zt.subVectors(M.point,y.point);const b=Zt.length(),T=x===2?1:.54;Zt.multiplyScalar((b-M.length)/Math.max(.001,b)),M.point.addScaledVector(Zt,-T),y.point.addScaledVector(Zt,1-T)}for(let x=3;x<=9;x++){const M=m[x];for(let b=0;b<v;b++)if(!(v!==4&&b!==v-1))for(let T=3;T<=9;T++){const _=this.chains[b][T];Zt.subVectors(M.point,_.point);const w=(M.radius+_.radius)*.94;Zt.lengthSq()<w*w&&M.point.addScaledVector(Zt,w/Math.max(.001,Zt.length())-1)}if(h&&x>=(c?3:4)&&(h.resolve(M.point,M.radius+(x===9?1.06:.6)),p>=10)){const b=m[x-1];vc.lerpVectors(b.point,M.point,.5),zr.copy(vc),h.resolve(zr,(M.radius+b.radius)*.5+.55),zr.sub(vc),b.point.add(zr),M.point.add(zr)}an.copy(M.point).applyMatrix4(this.root),p>=8&&p<=11&&(n.separate(an,(M.radius+.25)*e.scale.z),M.point.copy(an).applyMatrix4(this.inverse));const y=n.top(an.x,an.y);y>an.z-M.radius*e.scale.z&&(hs.set(0,0,1).applyQuaternion(sT.copy(e.quaternion).invert()),hs.x*=Math.sign(e.scale.x),M.point.addScaledVector(hs,(y-an.z)/e.scale.z+M.radius+.2)),h&&p>=12&&h.resolve(M.point,M.radius+(x===9?1.12:.45))}const g=m[10];g.point.copy(m[9].point).addScaledVector(Zt.subVectors(m[9].point,m[8].point).normalize(),g.length)}for(let p=0;p<5;p++){const v=this.chains[p];if(c)for(let m=9;m>0;m--){const g=v[m],x=v[m-1];Zt.subVectors(x.point,g.point),Zt.lengthSq()<1e-12&&Zt.subVectors(x.rest,g.rest),x.point.copy(g.point).addScaledVector(Zt.normalize(),g.length)}an.copy(v[8].point).applyMatrix4(e.matrixWorld),a[l+p].set(an.x,an.y,an.z,1/(e.matrixWorld.getMaxScaleOnAxis()*(p===4?14:12)))}}aim(e,t,n,i,r,o,a){const l=e[8],c=l.goal;if(r&&t===4){let h=-1/0;for(let m=12;m>=-24;m-=1.5){const g=n.cast(new Ct(55,-23,m),new Ct(-1,0,0));g&&(h=Math.max(h,g.x))}if(h<-20||h>17)return;const f=n.cast(new Ct(h-6,-23,-90),new Ct(0,0,1));if(!f)return;const d=Math.max(-22,f.z-l.radius);an.set(h-3,-23,d).applyMatrix4(this.root);const v=qn(an.z-o.top(an.x,an.y),4,17)*qn(n.lift,8,26)*qn(i,.43,1);for(let m=3;m<=9;m++){const g=e[m],x=(m-2)/6,M=h+it.lerp([22,18,14,12,10,9,8][m-3],[19,15,12,9,6,-2,-7][m-3],qn(v,.42,1)),y=new Ct(M,it.lerp(-20,-23,x)-6*Math.sin(Math.PI*Math.min(1,x)),it.lerp(18,it.lerp(2,d,qn(v,0,.68)),qn(x,0,.91)));g.goal.lerp(y,i),g.point.copy(g.goal)}}else if(!r&&(t===0||t===4)){const u=t===0?1:-1,h=n.cast(new Ct(0,u*34,0),new Ct(0,-u,0));if(!h||Math.abs(h.y)>19)return;const f=h.add(new Ct(0,u*l.radius,0));hs.subVectors(f,c).clampLength(0,14);for(let d=4;d<=9;d++)e[d].goal.addScaledVector(hs,qn(d,3,8)*i)}else{let u;if(r&&t===3)for(let h=-6;h>=-14&&!u;h-=2)u=n.cast(new Ct(h,l.pose.y,45),new Ct(0,0,-1));hs.subVectors(e[8].pose,e[6].pose).normalize();for(let h=5;h<=9;h++){const f=i*qn(h,4,8);if(e[h].goal.addScaledVector(hs,f*3.2),r){const d=a*f;if(e[h].goal.z-=d*(2+t*2),e[h].goal.y-=d*t*1.3,e[h].goal.x+=d*2,u&&Math.abs(u.z-l.pose.z)<22){const p=e[h].goal;p.x=it.lerp(p.x,u.x+(9-h)*2.4,f),h===9&&(p.y-=f*2.8),p.z=it.lerp(p.z,u.z+l.radius+.6,f)}}!r&&t>=2&&(e[h].goal.z-=f*(t===3?10:5),e[h].goal.x+=f*(t===3?4:2))}}}}const wi=it.smoothstep,ds=it.lerp,aT=[[27.5,-.4,28.9],[33.6,12.4,31.2],[42.2,23.2,29],[52.3,30.4,24.3]],lT=[[20.4,13.2,11.6],[22.9,15,12],[21,14.3,11.7],[16.4,10.1,10.3]],cT=[5.82,6.01,5.57,4.67,7.32],Vr=(s,e,t)=>Math.exp(-(((s-e)/t)**2)),uT=[1.12,.94,.94,.84,.82,.77,.77,.68,.14],hT=[1.15,.95,.89,.78,.74,.66,.64,.57,.12],fT=[1.05,1,.84,.92,.74,.79,.84,.73,.13];function xc(s,e){const t=Math.min(7,Math.floor(e)),n=e-t;return ds(s[t],s[t+1],t===7?n*n:n)}function dT(s){const{position:e,digit:t,detail:n,restPoint:i}=s.attributes,r=new Map;for(let c=0;c<e.count;c++){const u=e.getX(c),h=e.getY(c),f=e.getZ(c),d=u+"/"+h+"/"+f,p=r.get(d);p?p.push(c):r.set(d,[c]);const v=Math.round(t.getX(c));if(v<0||Math.abs(v-t.getX(c))>.1)continue;const m=v===4,g=(m?-36-u:h-47)/5;if(g<0||g>=8)continue;const x=m?h-24:u-(-21+v*14),M=Math.hypot(x,f);if(M<.05)continue;const y=x/M,b=f/M,T=cT[v],_=Vr(g,2,.37),w=Vr(g,4,.31),A=m?w:_+.72*w,S=(m?0:Vr(g,2.26,.17))+.72*Vr(g,4.27,.16),R=wi(g,4.96,5.65)*(1-wi(g,6.8,7.76)),C=b>0?2.47+.44*R:2.18,L=(Math.abs(y)**C+Math.abs(b)**C)**(-1/C),D=T*xc(uT,g)+.58*A+(m?1.65*(1-wi(g,0,3.9)):0),F=b>0?T*xc(hT,g)+.79*A+.34*R*(1-wi(Math.abs(y),.48,.72)):T*xc(fT,g)-.78*S,V=wi(g,0,m?1.46:.97)*(1-wi(g,7.45,8)),z=v<2?1.21*Vr(g,.06,.48)*wi((1-2*v)*y,.36,.86):0,Q=ds(x,y*L*D,V)-y*z,G=ds(f,b*L*F,V);e.setXYZ(c,m?u:u+Q-x,m?h+Q-x:h,G),i.setZ(c,G),n.setX(c,ds(n.getX(c),y*1.31,V))}s.computeVertexNormals();const o=s.attributes.normal,a=new I,l=new I;for(const c of r.values())if(!(c.length<2)){a.setScalar(0);for(const u of c)a.add(l.fromBufferAttribute(o,u));a.normalize();for(const u of c)o.setXYZ(u,a.x,a.y,a.z)}}function Gr(s,e,t,n,i,r){const o=s[e].point,a=s[t].point,l=r*Math.cos(i);a.set(-l*Math.cos(n),l*Math.sin(n),-r*Math.sin(i)).add(o);for(let c=e+1;c<t;c++)s[c].point.lerpVectors(o,a,t===10?[.27,.6,.84][c-7]:(c-e)/(t-e))}function pT(s,e,t,n){const i=wi(t,.028*(3-e),.9+.034*(3-e)),r=wi(n,0,1);if(e===4){s[1].point.set(40,-15+3*i,20-3*i),s[2].point.set(30,-21+9*i-3*r,17.6-4.8*i),Gr(s,2,6,-.24+.38*i-.19*r,.42+.17*i,18.1),Gr(s,6,10,.16+.53*i-.19*r,.18-.14*r+.09*i,15);return}const[o,a,l]=lT[e],c=s[2].point.fromArray(aT[e]);c.z-=r*[2.4,4.2,2.8,.7][e]+i*[0,.4,1.7,3.2][e],s[1].point.lerpVectors(s[0].rest,c,.58);const u=.598+(e-1.4)*(.064+r*.087-.055*i),h=Math.asin((c.z-10.4)/(o+a+l)),f=ds(.137+.055*e+.55*i,h-.1,r),d=f+ds(.31+.038*e+.86*i,.14,r),p=d+ds(.178+.016*e+.42*i,.12,r);Gr(s,2,4,u,f,o),Gr(s,4,6,u+(.52-u)*.19,d,a),Gr(s,6,10,u+(.54-u)*.4,p,l)}const _t=I,ah=13731162,mT=12875348,js=11947300,Ai=5587001,Ta=6894114,gT={strap:[-1.6,.34],film:[-.65,.08],belt:[.35,.55],pcb:[.35,.78],frame:[.35,.78],P1:[-.08,.97,17],P2:[-1.35,.97,14],M1:[-.09,.1,7],M2:[-.09,.1,7],motor:[.1,.78],volume:[-.15,.08],flyL:[-.4,.32],flyR:[-.4,.32]},Em=`
#include <common>
#include <skinning_pars_vertex>
#ifdef DOOR_WEB
attribute vec3 webOffset;
#endif
`,Rm=`
#include <skinbase_vertex>
#include <beginnormal_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
#ifdef DOOR_WEB
transformed+=webOffset;
#endif
`,vT=`
${Em}

// Paint follows the relaxed mesh. This keeps the brush marks and tendons
// attached to the skin when the solver curls the fingers.
uniform vec3 lampPos;
uniform float toolGrip;
attribute vec3 restPoint;
attribute float digit;
varying vec3 rest;
varying float fingerId;
varying vec2 gripStroke;
varying vec3 localN;
attribute vec3 detail;
attribute vec3 paint;
attribute float fabric;
varying vec3 N, P, colour, toLamp;

varying float mask;
varying vec3 skinUV;
void main(){
  ${Rm}
  gripStroke=vec2(position.x-.33*position.y,position.y+.24*position.x+.32*position.z);
  rest=restPoint;fingerId=digit;localN=normalize(objectNormal);
  toLamp=(viewMatrix*vec4(lampPos,1.)-modelViewMatrix*vec4(transformed,1.)).xyz;
  N=normalize(normalMatrix*localN);
  skinUV=detail;
  P = transformed;
  mask = fabric;
  colour = paint;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed,1.);
}`,xT=`
${eh}
uniform sampler2D skinArt;
uniform vec4 knuckles[15];
uniform float toolGrip, strain, lampStrength, uvStrength;
varying vec3 rest,localN;
varying float fingerId;
varying vec2 gripStroke;
varying vec3 N, P, colour, toLamp;

varying float mask;
varying vec3 skinUV;
${jS}
void main(){
  vec3 n=normalize(N);
  vec3 q=rest;
  vec2 uv=skinUV.xy;
  float dry=grain(floor(q*2.1))-.5;
  float brush=grain(floor(vec3(q.x*.26+q.y*.18,q.y*.83,q.z*.36)))-.5;
  float l=dot(n,normalize(vec3(-.54,.71,.53)))+.052*brush+.017*dry;
  float light=.48+.18*smoothstep(-.19,-.10,l)+.19*smoothstep(.15,.23,l)+.16*smoothstep(.47,.53,l)+.09*smoothstep(.8,.87,l);
  vec3 c=inkBands(colour*light,colour*light,mask);
  if(mask>.5){
    // Worn canvas and a double row of stitching at the cuff.
    float lengthwise=dot(q.xy,vec2(.84,-.54));
    float crosswise=dot(q.xy,vec2(.54,.84));
    float phi=atan(q.z-28.,crosswise-3.);
    float rib=pow(.5+.5*cos(31.*phi+lengthwise*.065),3.);
    if(lengthwise<94. && colour.r<.47){
      c=mix(vec3(.135,.095,.135),vec3(.414,.304,.256),smoothstep(-.7,.95,l))*(.78+.46*rib);
      c*=.77+.23*smoothstep(69.,76.,lengthwise);
    }
    float hem=abs(lengthwise-111.+1.45*sin(phi*4.));
    float thread=step(.16,cos(57.*phi));
    c*=1.-.52*(1.-smoothstep(.42,1.43,hem));
    c+=vec3(.34,.21,.12)*thread*(1.-smoothstep(.31,.77,abs(hem-2.6)));
    float folds=smoothstep(102.,118.,lengthwise)*(1.-smoothstep(137.,177.,lengthwise));
    c+=vec3(.095,.052,.022)*smoothstep(.7,1.,sin(4.*phi+lengthwise*.16))*folds;
    float seam=abs(lengthwise-99.);
    float stitch=smoothstep(.05,.32,sin(q.z*1.42+q.y*1.27));
    c*=.81+.14*smoothstep(77.,113.,lengthwise)+.085*brush;
    c+=vec3(.29,.16,.075)*stitch*(1.-smoothstep(.26,.66,seam));
    #ifdef OWNER_MEND
      // Three hand-sewn crosses above the left cuff, fixed to the rest mesh.
      float around=(phi-1.42)*30.;
      vec2 patchUV=vec2(lengthwise-122.-.11*around,around-10.*clamp(floor(around*.1+.5),-1.,1.));
      vec2 ends=abs(patchUV);
      float threadEdge=max(abs(ends.x-ends.y)-.92,max(ends.x,ends.y)-3.65);
      c=mix(c,vec3(.19,.084,.085),1.-smoothstep(.44,1.3,threadEdge));
      c=mix(c,vec3(.99,.74,.36)*light,1.-smoothstep(-.46,.46,threadEdge));
    #endif
    float wear=grain(floor(vec3(q.xy*.79,q.z*.42)));
    c+=vec3(.134,.078,.044)*smoothstep(.955,.997,wear)*smoothstep(91.,96.,lengthwise);
    c+=vec3(.15,.057,.014)*smoothstep(.65,.94,l);
    c+=vec3(.036,.024,.085)*(1.-smoothstep(-.45,.14,l));
  } else {
    // Occlusion in the webs and where a bent finger meets the palm.
    float shade=0.;
    for(int k=0;k<15;k++){
      if(abs(floor(float(k)/3.)-fingerId)<.4)continue;
      vec3 v=knuckles[k].xyz-P;
      float d=length(v);
      shade+=max(0.,dot(localN,v)/max(.001,d)+.22)*(1.-smoothstep(knuckles[k].w,knuckles[k].w+9.,d));
    }
    float back=(1.-toolGrip)*smoothstep(1.,8.,q.z)*(1.-smoothstep(48.,55.,q.y));
    float basin=0., crest=0., joint=0.;
    if(back>.0){
      // Fan the four extensor tendons from the cuff to the metacarpals.
      for(int k=0;k<4;k++){
        vec2 head=vec2(-21.+14.*float(k),43.);
        vec2 ray=normalize(head-vec2(0.,-13.));
        vec2 r=q.xy-head;
        float u=dot(ray,r),v=dot(vec2(ray.y,-ray.x),r);
        float lane=smoothstep(-34.+3.*float(k),-15.,u)*(1.-smoothstep(-6.,4.,u));
        crest=max(crest,lane*exp(-.10*v*v));
        basin=max(basin,lane*exp(-.082*(v-4.)*(v-4.)));
        joint=max(joint,exp(-.021*dot(r,r)));
      }
    }
    float pressure=clamp(strain,0.,1.);
    float palmFace=(1.-toolGrip)*(1.-smoothstep(-9.,-2.,q.z))*(1.-smoothstep(39.,50.,q.y));
    vec2 stroke=vec2(q.x*(1.-.006*q.y)+.36*q.z,q.y+.24*q.x);
    vec2 arch=vec2(q.y+.014*q.x*q.x+.31*q.z,q.x-.22*q.y);
    stroke=mix(stroke,arch,palmFace);
    if(fingerId>3.5) stroke=vec2(q.y+.29*q.z,q.x-.3*q.y);
    // Keep brush strokes continuous across the saddle's UV seam.
    if(toolGrip>.5) stroke=gripStroke;
    float wash=pigment(stroke/vec2(5.,8.));
    stroke.x+=wash*3.4;
    float daub=pigment(stroke/vec2(1.45,5.6));
    float fibre=pigment(stroke/vec2(.55,3.8));
    float scumble=pigment(vec2(stroke.y+.43*stroke.x,stroke.x-.43*stroke.y)/vec2(1.7,4.6));
    float bristle=pigment(vec2(stroke.x+.024*stroke.y*stroke.y,stroke.y)/vec2(.34,2.1));
    float paint=(.069*wash+.067*daub+.043*fibre+.071*scumble+.052*bristle)*(1.-.33*toolGrip);
    float plane=l+paint;
    float value=.52+.31*plane+.13*smoothstep(-.4,.02,plane)
      +.15*smoothstep(.12,.52,plane)+.1*smoothstep(.53,.91,plane);
    value+=paint*.48;
    // Small broken highlights on the crests of the finger joints.
    value+=.074*skinUV.z*smoothstep(-.05,.31,scumble+.5*bristle)*smoothstep(.15,.86,n.z);
    // Keep the shadows between metacarpals soft as they fan into the web.
    float valley=abs(mod(q.x+7.,14.)-7.);
    value-=.145*back*exp(-.10*valley*valley)*smoothstep(27.,45.,q.y);
    // A continuous warm half-tone from the heel into the wrist.
    value+=.03*palmFace*smoothstep(-9.,9.,q.x);
    value+=back*((.056+.016*pressure)*crest-.061*basin+.09*joint);
    value-=min(.31,.195*shade)+.175*(1.-smoothstep(0.,.39,n.z));
    value-=.135*(1.-smoothstep(-3.,12.,q.y));
    value+=.021*brush+.011*dry;
    // Follow the muscle from the thumb into the heel in hand space.
    vec2 pad=(P.xy-vec2(18.,-4.))/vec2(23.,31.);
    float thenar=toolGrip*smoothstep(14.,27.,P.z)*(1.-smoothstep(.72,1.32,length(pad)));
    float fan=pad.x-.32*pad.y-.32*pad.y*pad.y+.04*wash;
    float arcLength=1.-smoothstep(.28,.92,abs(pad.y+.1));
    float hollow=exp(-19.*(fan+.42)*(fan+.42))*arcLength;
    float crown=exp(-4.*(fan-.11)*(fan-.11)-1.9*pad.y*pad.y);
    value=mix(value,.83+.16*pad.y+.26*crown-.52*hollow+paint+.055*scumble,.76*thenar);
    float curl=toolGrip*smoothstep(-.4,.15,fingerId)*(1.-smoothstep(3.,3.7,fingerId));
    value-=curl*.27*smoothstep(-3.,.7,uv.y);
    value+=toolGrip*.12*smoothstep(3.5,4.,fingerId)*smoothstep(-6.,-1.,uv.y);
    value-=toolGrip*.16*(1.-smoothstep(3.,16.,P.x))*smoothstep(21.,29.,P.z)*(1.-smoothstep(-10.,5.,P.y));
    value-=toolGrip*.16*smoothstep(11.,23.,P.z)*(1.-smoothstep(4.,17.,P.x))*(1.-smoothstep(-22.,-9.,P.y));
    c=mix(vec3(.197,.09,.115),vec3(.64,.305,.154),smoothstep(.08,.72,value));
    c=mix(c,vec3(.945,.589,.321),smoothstep(.61,1.24,value));
    c+=vec3(.072,.078,.073)*smoothstep(.96,1.27,value);
    c+=vec3(.059,.009,.006)*joint*back;
    // Rosier knuckles, cooler valleys and broken brush strokes on the ridge.
    c-=vec3(.016,.054,.03)*joint*back;
    c+=vec3(.029,.020,.014)*back*crest*smoothstep(-.4,.22,brush);
    c+=vec3(.005,.008,.022)*back*basin;
    // Broken transverse lines over each joint, curved around the tendon.
    float knuckleArc=abs(q.y-45.+.095*pow(abs(mod(q.x+28.,14.)-7.),2.));
    c*=1.-.24*joint*back*(1.-smoothstep(.06,.48,knuckleArc))*smoothstep(-.4,.15,brush);
    float nick=length(vec2((q.x+11.)*.19,(q.y-.53*q.x-36.)*2.7));
    c+=vec3(.112,.075,.061)*(1.-smoothstep(.33,1.,nick))*back;

    float lineOfLife=abs(q.x+14.+.032*(q.y-20.)*(q.y-20.));
    float sweep=abs(q.y-29.-.25*q.x+.018*q.x*q.x);
    float padArc=q.x-3.+.022*(q.y-16.)*(q.y-16.)+wash;
    float edgeLight=exp(-.095*pow(abs(padArc-5.),2.));
    c*=1.-palmFace*(.105*exp(-.046*padArc*padArc)+.09*exp(-.15*pow(abs(q.y-9.+.24*q.x+wash),2.)));
    c+=palmFace*vec3(.055,.041,.016)*edgeLight;
    c+=vec3(.065,.049,.024)*smoothstep(.16,.42,daub+.28*fibre)*smoothstep(.52,.98,value);
    c+=vec3(.05,.022,-.014)*wash;
    float palmFolds=1.-smoothstep(.15,.83,min(lineOfLife,sweep));
    c*=1.-.32*palmFace*palmFolds*smoothstep(-.4,.14,brush)*smoothstep(6.,16.,q.y);
    c+=vec3(.038,.03,.067)*smoothstep(.62,.95,-n.x-n.y*.54);
    c*=1.-vec3(.046,.146,.094)*skinUV.z*(1.-thenar);
    float furrow=abs(fan+.42+.028*fibre);
    c*=1.-thenar*arcLength*(.185+.16*brush)*(1.-smoothstep(.012,.065,furrow));
    // Wrist folds follow the rim of the cuff across the heel.
    float heel=toolGrip*smoothstep(12.,24.,P.z)*smoothstep(20.,36.,P.x)*(1.-smoothstep(-16.,-4.,P.y));
    float flex=.82*P.x-.57*P.y+.014*(P.y+23.)*(P.y+23.)+.45*wash;
    c*=1.-heel*(.19*exp(-.08*(flex-60.)*(flex-60.))+.16*exp(-1.6*(flex-51.)*(flex-51.)));
    c+=heel*vec3(.09,.058,.032)*exp(-.7*(flex-49.)*(flex-49.))*(.62+brush);
    // Broken cross folds below the bending joint, with a warm raised rim.
    float foldY=uv.y+2.17+.28*uv.x*uv.x+.039*wash;
    float bend=toolGrip*smoothstep(-.4,.15,fingerId);
    float sideFold=bend*(1.-smoothstep(.42,1.29,abs(uv.x+.2)))*(.74+.46*daub);
    c*=1.-sideFold*(.19*exp(-24.*foldY*foldY)+.13*exp(-94.*(foldY+.32)*(foldY+.32)));
    c+=sideFold*vec3(.09,.051,.035)*exp(-21.*(foldY-.27)*(foldY-.27));
    // The top plane breaks into a narrower side plane below each knuckle.
    // Use bind-space coordinates so the facets follow the finger as it rolls.
    float knuckle=exp(-2.2*foldY*foldY)+exp(-1.7*pow(abs(uv.y+5.),2.));
    float edge=abs(uv.x+.11+.035*wash);
    float flank=smoothstep(.57,.84,edge);
    float ridge=(1.-smoothstep(.15,.55,abs(edge-.57)))*smoothstep(.1,2.1,q.z);
    float shaft=bend*smoothstep(-8.3,-6.8,uv.y)*(1.-smoothstep(-1.3,-.67,uv.y));
    c*=1.-shaft*(.15*flank+.069*(1.-knuckle));
    c+=shaft*ridge*(.65+.5*daub)*vec3(.17,.115,.066)*(.52+knuckle);
    // A transverse pair of fine folds breaks the highlight at the middle joint.
    float foldP=uv.y+5.0-.33*uv.x*uv.x+.062*wash;
    float foldMask=shaft*(1.-smoothstep(.42,.93,edge))*(.8+.4*brush);
    c*=1.-foldMask*(.30*exp(-37.*foldP*foldP)+.18*exp(-46.*pow(abs(foldP+.39),2.)));
    c+=foldMask*vec3(.118,.079,.047)*exp(-25.*pow(abs(foldP-.23),2.));
    // Cast the shadow across the trailing plane of a bent knuckle,
    // leaving a broad light plane on the shaft between the joints.
    float turn=uv.y+2.32+.17*uv.x*uv.x+.07*daub;
    float facet=curl*(1.-smoothstep(.38,1.12,abs(uv.x+.14)));
    c*=1.-facet*(.29*exp(-11.*turn*turn)+.17*exp(-4.*pow(abs(foldP-.62),2.)));
    c+=facet*vec3(.118,.076,.044)*(.84+.37*brush)
      *(exp(-9.*pow(abs(turn+.47),2.))+exp(-3.*pow(abs(foldP+.15),2.)));
    // Short work-worn nails. Shade only the root and one side wall, letting
    // the opposite edge merge into the finger as on the kitchen portraits.
    float u=uv.x+.055*uv.y;
    float v=uv.y+.025;
    // Warm cuticle and a narrow, slightly tilted free edge.
    v+=.09*u*u+.035*u;
    float bed=length(vec2(1.23*u*u,1.48*v*v));
    float face=smoothstep(.85,2.38,q.z);
    float plate=(1.-smoothstep(.76,1.05,bed))*face;
    float wall=(1.-smoothstep(.04,.44,abs(bed-1.)))*face;
    c*=1.-wall*(.045+.165*(1.-smoothstep(-.65,.16,v-.42*u)));
    vec3 horn=c*vec3(.83,.82,.87)+vec3(.157,.136,.107)*(.87+.22*l);
    c=mix(c,horn,plate*(1.-.61*curl));
    c+=vec3(.103,.061,.032)*plate*(1.-smoothstep(.035,.14,abs(v-.48+.095*u*u)));
    c-=vec3(.026,.048,.036)*wall*(1.-smoothstep(-.55,-.2,v));
    c+=vec3(.136,.102,.069)*plate*smoothstep(.32,.68,v+.14*u);
    c+=vec3(.116,.083,.061)*plate*(1.-smoothstep(.04,.24,abs(u+.34+.3*v)))*smoothstep(-.6,.02,v);
    float crease=abs(uv.y+1.71+.23*uv.x*uv.x);
    float fold=abs(uv.y+4.96+.34*uv.x*uv.x);
    float patchiness=smoothstep(-.47,.14,brush+.14*uv.x);
    float line=(1.-thenar*.4)*(1.-smoothstep(.12,1.17,abs(uv.x+.14)))*(.38+.62*patchiness);
    c*=1.-line*(.25*(1.-smoothstep(.03,.16,crease))+.26*(1.-smoothstep(.03,.17,fold)));
    // A broken ochre rim above the bend, without a dark ring around the finger.
    c+=vec3(.102,.062,.032)*line*(1.-smoothstep(.06,.26,abs(uv.y+5.32+.31*uv.x*uv.x)));
  }
  if(mask<.5) {
    vec4 pigmentSample = texture2D(skinArt,colour.xy,-.74);
    vec3 painted=inkBands(pigmentSample.rgb,pigmentSample.rgb,0.);
    c=mix(c,painted*(.96+.16*smoothstep(-.65,.85,l)),pigmentSample.a*colour.z*.93);
#ifdef CLOSE_HAND
    // Break the wash at the knuckles and cuticle, in bind coordinates.
    // Creases stay with the skin as the pad turns towards the lens.
    float shaft=smoothstep(-.25,.04,fingerId)*smoothstep(-9.,-7.5,skinUV.y);
    float side=abs(skinUV.x);
    float dorsal=smoothstep(.04,2.52,q.z);
    float bedY=skinUV.y+.025+.103*skinUV.x*skinUV.x-.032*skinUV.x;
    float nailD=length(vec2(1.46*skinUV.x*skinUV.x,1.63*bedY*bedY));
    float nail=dorsal*(1.-smoothstep(.75,1.04,nailD));
    float lineY=skinUV.y+.26*side*side+.043*brush;
    float jointD=min(abs(lineY+(fingerId>3.5?1.86:2.13)),fingerId>3.5?8.:abs(lineY+5.));
    float hinge=(1.-smoothstep(.08,.98,side))*(.87+.33*brush);
    c*=1.-shaft*(.125*smoothstep(.72,1.25,side)+hinge*(.17*exp(-49.*jointD*jointD)+.094*exp(-86.*pow(abs(jointD-.32),2.))));
    float ridge=exp(-.111*pow(abs(mod(q.x+14.,14.)-7.),2.));
    float flow=smoothstep(12.,33.,q.y)*(1.-smoothstep(41.,54.,q.y))*dorsal;
    c*=1.-flow*(1.-ridge)*(.11+.061*brush);
    c+=vec3(.09,.041,.016)*ridge*flow*(.72+.35*brush);
    c+=shaft*vec3(.078,.042,.032)*hinge*exp(-56.*pow(abs(jointD-.17),2.));
    c*=1.-.26*dorsal*(1.-smoothstep(.025,.25,abs(nailD-.94)))*(1.-smoothstep(-.28,.6,bedY+.23*skinUV.x));
    c=mix(c,c*vec3(.82,.87,.94)+vec3(.161,.144,.118),nail*.68);
    c+=nail*vec3(.118,.095,.073)*smoothstep(.41,.6,bedY);
#endif
  }
  // Common ink grade first, then the actual workbench light on the posed mesh.
  float key=clamp(dot(n,normalize(toLamp)),0.,1.);
  float power=clamp(lampStrength,0.,1.);
  vec3 fill=vec3(.30,.34,.50);
  c*=mix(fill,vec3(.968,.935,.90)+vec3(.19,.21,.23)*key,power);
  c+=mix(vec3(.052,.036,.019),vec3(.074,.05,.024),mask)*pow(key,8.)*power*(1.-.6*mask);
  c=mix(c,c*vec3(.57,.48,.96)+vec3(.12,.06,.24)*key,uvStrength*.82);
  gl_FragColor=vec4(c+.014*dry,1.);
#ifdef LINEAR_ROOM
  gl_FragColor=sRGBTransferEOTF(gl_FragColor);
#endif
}`;function sl(s,e,t=!1,n=new _t(0,0,1)){const i=[],r=[],o=[],a=[],l=s.map(([d,p,v])=>new _t(d,p,v)),c=new Ue,u=t?32:16;let h;s.forEach(([,,,d,p=d,v=e],m)=>{c.setHex(v).convertLinearToSRGB();const g=l[Math.min(l.length-1,m+1)].clone().sub(l[Math.max(0,m-1)]).normalize(),x=new _t().crossVectors(g,n);x.lengthSq()<.01&&x.crossVectors(g,new _t(0,1,0)),x.normalize(),h&&h.dot(x)<0&&x.negate(),h=x;const M=new _t().crossVectors(x,g);for(let y=0;y<u;y++){const b=2*Math.PI*y/u,T=Math.cos(4*b+m*.68)+.58*Math.sin(7*b-m*.4),_=t?1+(v===Ai?.014:.052)*T-(v===Ai?.005:.028)*Math.max(0,-T)**2:1,w=l[m].clone().addScaledVector(x,Math.cos(b)*d*_).addScaledVector(M,Math.sin(b)*p*_);if(i.push(w.x,w.y,w.z),o.push(c.r,c.g,c.b),a.push(+t),m){const A=m*u+y,S=m*u+(y+1)%u;r.push(A-u,A,S,S,S-u,A-u)}}});const f=new Et;f.setAttribute("position",new st(i,3)),f.setAttribute("paint",new st(o,3)),f.setAttribute("fabric",new st(a,1)),f.setAttribute("digit",new Ot(new Float32Array(i.length/3).fill(-1),1));for(const d of["baseJoint","middleJoint","bendAxis"])f.setAttribute(d,new Ot(new Float32Array(i.length/3*4),4));f.setAttribute("detail",new Ot(new Float32Array(i.length).fill(6),3));for(let d=0;d<i.length/3;d++)f.getAttribute("detail").setZ(d,0);return f.setIndex(r),f.computeVertexNormals(),f}function Cm(){return[sl([[46,-24,24,.3,.3],[51,-28,25,8,6],[57,-32,26,11,8],[66,-37,27,15,11],[75,-41,28,16,13]],ah),sl([[58,-33,27,9,7,Ai],[58,-33,27,18,15,Ai],[59,-34,27,21,18,Ai],[60,-35,27,23,20,Ai],[70,-41,28,23,20,Ai],[75,-44,29,24,21,Ai],[77,-45.2,29.3,24,21,Ai],[77.6,-45.56,29.4,25,22,Ta],[80,-47,30,29,25,Ta],[81,-47.6,30.2,30,26,js],[86,-50.6,31.2,31,27,js],[94,-55.4,32.8,32,29,js],[95,-56,33,32.5,29.5,Ta],[98,-57.8,33.6,32,29,Ta],[99,-58.4,33.8,31,28,js],[108,-64,34,30,26,js],[118,-70,38,39,34],[127,-78,39,39,35],[140,-86,41,32,28],[149,-92,44,43,38],[166,-105,47,38,36],[190,-126,51,43,39],[245,-170,58,47,45],[520,-420,105,66,61]],js,!0)]}function rl(s,e,t=!1){const n=e===4,i=t?new _t(0,-1,0):new _t(.45,.88,0).normalize(),r=n?new _t(0,t?.35:.68,t?-1:1).normalize():i,o=sl(s,n?mT:ah,!1,n?new _t(0,0,1):i),a=o.getAttribute("position");for(let p=2;p<s.length;p++){const v=new _t(...s[p].slice(0,3)),m=n?4:8,g=new _t().fromBufferAttribute(a,p*16+m).sub(v).normalize(),x=new _t().fromBufferAttribute(a,p*16+(m+4)%16).sub(v).normalize();for(let M=0;M<16;M++){const y=p*16+M,b=new _t().fromBufferAttribute(a,y).sub(v),T=b.dot(g),_=b.dot(x),w=p>=7;b.addScaledVector(g,-Math.max(0,T-s[p][3]*(w?.48:.63))*(w?.48:.24)),b.addScaledVector(x,_*(p===3||p===5?-.09:p===4?.035:0)),b.add(v),a.setXYZ(y,b.x,b.y,b.z)}}o.computeVertexNormals();const l=s[2],c=s[4],u=o.getAttribute("position").count/s.length,h=n?t?.34:.51:t?.105:.36+e*.048,f=n?t?.18:.24:t?[.39,.21,.08,.04][e]:.46,d=t?[.035,.12,.2,.25,0][e]:[.04,0,.07,.14,.17][e];return s.forEach((p,v)=>{for(let m=0;m<u;m++){const g=v*u+m;o.getAttribute("digit").setX(g,e),o.getAttribute("baseJoint").setXYZW(g,l[0],l[1],l[2],h*it.smoothstep(v,1,3)),o.getAttribute("middleJoint").setXYZW(g,c[0],c[1],c[2],f*it.smoothstep(v,3,5)),o.getAttribute("bendAxis").setXYZW(g,r.x,r.y,r.z,d)}}),o}function _T(){const s=[];for(let e=0;e<4;e++){const t=16-15.45*e+(e===3?2.5:0),n=[-1.2,-.85,.68,1.61][e],i=7.6-e*.41,r=[1,2,1,0][e],o=[9,6,3,0][e];s.push(rl([[33,t*.72-5,-9,i],[27,t-9-o*.6,-13,i+1.2],[6,t-18-o,-35,i+1],[-11,t-20-o,-29,i*.86],[-24+n,t-26-o*.45,-1,i*.96],[-22+n,t-16-o*.3,12,i*.88],[-14+n,t-5,18,i*.85],[-4+n+r*.45,t+2,22,i*.82],[5+n+r,t+6,21,i*.78],[9+n+r,t+8,18,i*.56],[11+n+r,t+9,15,.1]],e,!0))}return s.push(rl([[37,-8,2,12],[34,2,19,14],[34,15,21,12],[29,24,25,11],[21,31,30,10],[11,34,34,9],[4,35,36,9],[-2,33,36,8.4],[-8,30,35,7.3],[-12,28,34,5],[-15,26,33,.1]],4,!0)),s}function Tu(s){const e=[sl([[32,10,23,11,4],[35,7,23,21,8],[38,4,23,24,10],[42,0,23,26,11],[47,-6,24,26,12],[53,-14,25,24,12],[59,-23,26,20,11],[64,-30,26,17,11],[70,-37,25,16,11]],ah),rl([[50,-13,22,8],[39,-17,20,11,9],[30,-21,19,10,8.5],[23,-22,15,8.4],[16,-20,12,8.6],[12,-18,10,7.2],[8,-15,8,7.5],[5,-13,7,6.6],[1,-10,5,5.9],[-3,-7,4,4],[-5,-6,4,.4]],4)],t=[[[23,-5,24],[10,3,20],[-1,6,12],[-4,5,4]],[[30,7,26],[18,16,24],[6,19,17],[2,17,8]],[[40,16,25],[30,27,23],[18,30,16],[13,28,8]],[[50,20,22],[43,33,19],[36,38,13],[30,37,6]]];for(let n=0;n<4;n++){const[i,r,o,a]=t[n].map(f=>new _t(...f));s?(r.x-=3,o.x-=7,o.y+=[-2,-2,2,3][n],a.y+=[-5,-5,3,1][n],a.x-=[13,19,19,22][n],r.z-=5,o.z-=n===2?1:3,a.y+=n*1.12+(n>=2?(n-1)*1.65:0),n>=2&&(o.y+=(n-1)*1.65,a.x-=(n-1)*2.5),r.z+=[3,4,3,2][n],n===3&&(i.x-=7,r.x-=5,r.y-=1,r.z-=2,o.x-=2,o.y+=1,o.z+=1,a.y+=2,a.x+=1)):n>0&&(n===3&&(a.y-=4,a.z+=2,o.x-=5,o.y+=3,o.z+=4),r.x+=3,o.x+=2,a.x+=2+n*.6,r.y+=[0,-1,1,1][n],o.y+=[-1,-2,-2,0][n],a.y+=[0,0,2,3][n],n===3&&(r.x+=2,o.x+=1),a.y-=2,o.z+=1.3,a.z+=2);const l=[6.9,7.25,6.55,5.25][n],c=(f,d)=>[f.x,f.y,f.z,d,d*.91],u=i.clone().lerp(new _t(53,-8,25),.59),h=a.clone().sub(o).normalize();e.push(rl([c(u,l*.78),c(i.clone().lerp(u,.46),l+2.15),c(i.clone().add(new _t(0,0,1.3)),l+1.2),c(i.clone().lerp(r,.58),l*.81),c(r.clone().lerp(i.clone().lerp(o,.5),.22),l*.94),c(r.clone().lerp(o,.53),l*.77),c(o.clone().lerp(r.clone().lerp(a,.5),.24),l*.79),c(o.clone().lerp(a,.47),l*.71),c(a,l*.68),c(a.clone().addScaledVector(h,2.4),l*.48),c(a.clone().addScaledVector(h,3.8),.12)],n))}return e}function Pm(){return new Sn({vertexShader:vT,fragmentShader:xT,uniforms:{knuckles:{value:Array.from({length:15},()=>new mt)},strain:{value:0},toolGrip:{value:0}}})}function Lm(){return new Sn({side:Yt,vertexShader:`
${Em}
attribute vec3 detail;attribute float digit;void main(){
${Rm}
float w=digit<0.? .31 : .04+.31*smoothstep(-7.,-4.,detail.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed+normalize(objectNormal)*w,1.);}`,fragmentShader:`
      uniform float lampStrength;
      void main(){
        gl_FragColor=vec4(.174,.102,.15,1.);
        #ifdef LINEAR_ROOM
          vec3 ink=mix(vec3(.045,.037,.086),gl_FragColor.rgb,clamp(lampStrength,0.,1.));
          gl_FragColor=sRGBTransferEOTF(vec4(ink,1.));
        #endif
      }`})}function ew(s=!0,e=!1){const t=uu();e&&dT(t.g);const n=new Za().load(Sm),i=cu(Tu(!1)),r=cu(Cm().slice(e?1:0));r.setAttribute("restPoint",r.getAttribute("position").clone());const o={value:new _t},a={value:1};return{pair:[-1,1].map(c=>{const u=Pm(),h=Lm();s&&(u.defines.LINEAR_ROOM=1),c<0&&(u.defines.OWNER_MEND=1),e&&(u.defines.CLOSE_HAND=1),s&&e&&(h.defines.LINEAR_ROOM=1,h.uniforms.lampStrength=a),Object.assign(u.uniforms,{skinArt:{value:n},lampStrength:a,lampPos:o,uvStrength:{value:0}});const f=new rm(t,u,h,t,e);f.mesh.castShadow=!0;const d=new Fa(i),p=new xn,v=new xn;v.position.copy(ja);for(const b of[u,h]){const T=new At(r,b);T.castShadow=b===u,T.position.set(-62,36,-27),v.add(T)}p.add(v,f.mesh,f.ink),p.traverse(b=>{b.raycast=()=>{}});let m=Number.NaN,g=Number.NaN,x=!1;const M=new Mn;function y(b,T,_){!_&&!x&&b===m&&T===g&&(!e||M.equals(v.quaternion))||(M.copy(v.quaternion),x=!!_,m=b,g=T,d.chains.forEach((w,A)=>{const S=1-it.smoothstep(b,.04*A,.8+.04*A);if(e)pT(w,A,b,T);else for(const[R,C]of w.entries()){C.flex(.32+.68*S);const L=it.smoothstep(R,2,8);if(A===4?(C.point.y-=L*b*5,C.point.z+=L*b*4):(C.point.y+=L*b*(8-A),C.point.z-=L*b*(4+A)),T&&A<4&&R>=2){const D=w[2].rest,F=.57+.115*(A-1.5),V=(R-2)*[5.5,5.9,5.4,4.7][A];C.point.x=it.lerp(C.point.x,D.x-V*Math.cos(F),T),C.point.y=it.lerp(C.point.y,D.y+V*Math.sin(F),T),C.point.z=it.lerp(C.point.z,14-6*it.smoothstep(R,2,7),T)}else T&&(C.point.z=it.lerp(C.point.z,8,T*L))}_?.(w,A);for(let R=0;R<3;R++){const{point:C,radius:L}=w[2+3*R];u.uniforms.knuckles.value[3*A+R].set(C.x,C.y,C.z,L)}}),u.uniforms.strain.value=b*.44,f.pose(d.chains,!1,v.quaternion,!1))}return{side:c,root:p,wrist:v,grasp:y}}),lampPos:o,lampStrength:a}}function wa(s){s.traverse(e=>{if(!(e instanceof At))return;const t=e.material;t.stencilWrite=!0,t.stencilRef=1,t.stencilZPass=h0})}class tw{constructor(e,t,n,i){this.parent=e,this.pads=t,wa(n);for(const r of this.hands)wa(r.root),Object.assign(r.surface.uniforms,{skinArt:{value:this.carryPaint},lampStrength:i.lampStrength,lampPos:i.lampPos,uvStrength:i.uvStrength});new URLSearchParams(location.search).get("grip")!=="legacy"&&tb(i).then(r=>{if(this.disposed)return r.dispose();this.artRig=r,this.hands[1].root.add(r.driver.mesh),r.pair.forEach(({mesh:o},a)=>{this.hands[a].root.add(o),wa(o)}),wa(r.driver.mesh)}).catch(console.error),this.bench=new iT(n);for(const r of this.hands)e.add(r.root)}driverPaint=new Za().load(nb);carryPaint=new Za().load(Sm);surface=Pm();line=Lm();geometries=[];combine(e){const t=cu(e);return this.geometries.push(t),t}sleeveMesh(){const e=this.combine(Cm());e.setAttribute("restPoint",e.getAttribute("position").clone());const t=new xn;return t.add(new At(e,this.surface),new At(e,this.line)),t.traverse(n=>{n.raycast=()=>{}}),t}forearm=this.sleeveMesh();driverEnvelope=this.combine(_T());compactEnvelope=this.combine(Tu(!1));broadEnvelope=this.combine(Tu(!0));compactSweep=new Od(this.compactEnvelope);broadSweep=new Od(this.broadEnvelope);template=uu();grip={g:uu(!0).g};hands=[-1,1].map(e=>{const t=new xn,n=new Fa(this.compactEnvelope),i=new Fa(this.broadEnvelope),r=new Fa(this.driverEnvelope),o=new xn;o.position.copy(ja);const a=this.forearm.clone();a.position.set(-62,36,-27),o.add(a);const l=new rm(this.template,this.surface,this.line,this.grip);t.add(o,l.mesh,l.ink),t.scale.set(e,1,1),t.visible=!1;const c={value:1},u={value:new Float32Array(5)},h=this.surface.clone(),f=this.line.clone();return t.traverse(d=>{d instanceof At&&(d.material=d.material===this.surface?h:f),d.raycast=()=>{}}),{surface:h,line:f,opening:c,stops:u,root:t,wrist:o,driving:!1,model:l,wide:!1,pinch:!1,wideRig:i,narrowRig:n,driverRig:r,active:!1,effort:0,release:0,automatic:!1,held:void 0}});artRig;padOffset=new _t;disposed=!1;bench;begin(){for(const e of this.hands)e.active=!1}hold(e,t,n=0,i=!1,r=!1,o){const a=this.hands[e<0?0:1];a.stops.value.fill(0),a.automatic=o===void 0,o!==void 0?a.opening.value=o:(!a.root.visible||a.release>0)&&(a.opening.value=1),a.active=!0,a.effort=0,a.held=void 0,a.release=0,a.root.visible=!0,a.root.position.copy(t),a.root.rotation.set(0,0,n),a.wrist.position.copy(i?sm:r?im:ja),this.artRig&&!i&&(a.wrist.position.x-=r?6:8,a.wrist.position.y+=r?4:5),a.wrist.quaternion.identity(),a.wrist.scale.setScalar(1),a.root.scale.set(e,1,1),a.driving=i,a.wide=r,a.pinch=!1}driver(e,t,n){this.artRig&&e.quaternion.setFromUnitVectors(new _t(0,0,1),new _t(.55,.835,.55).normalize());const i=new _t(0,0,99).applyQuaternion(e.quaternion).add(e.position),r=t/Math.PI%1,o=it.smoothstep,a=o(r,.48,.68)-o(r,.8,1),l=o(r,0,.54)-o(r,.58,.94),c=new _t(0,0,1).applyQuaternion(e.quaternion);i.addScaledVector(c,.6*a),this.hold(1,i,0,!0,!1,a*.5);const u=e.children[0],h=n*l*.265,f=Math.floor(t/Math.PI)+o(r,0,.54);u.rotation.z=.6+(this.artRig?n*f*.265:h),u.updateWorldMatrix(!0,!0),this.hands[1].held=u;const d=this.hands[1].root;d.quaternion.setFromUnitVectors(new _t(0,1,0),c);const p=c.x<0?-c.x*1.07:(c.x-.36)*.85;d.rotateY(this.artRig?h+.18:p+.035+h);const v=new _t(458,-384,78).normalize(),m=new _t(.78,-.72,.04).normalize().applyQuaternion(d.quaternion.clone().invert()),g=this.hands[1].wrist;this.artRig&&(this.artRig.regrip(r),g.position.copy(this.artRig.driver.wrist.position).addScaledVector(m,-7),g.scale.setScalar(1.12)),g.quaternion.setFromUnitVectors(v,m)}openingAt(e){return this.hands.find(n=>n.held===e&&n.root.visible&&n.release<.4)?.opening.value??1}carry(e,t,n,i=0,r=0,o,a=1,l=0){t==="cover"&&(a*=.87);const c=il(e),{min:u,max:h}=c.bounds,f=["cover","deck","controls","frame","pcb","film","strap","belt","bank"].includes(t),d=["cover","deck","controls","frame","pcb","left","right","speaker","flyL","flyR","bank"].includes(t),p=["left","right","flyL","flyR","speaker"].includes(t);e.updateWorldMatrix(!0,!1),this.parent.updateWorldMatrix(!0,!1);const v=this.parent.matrixWorld.clone().invert().multiply(e.matrixWorld),m=new _t().setFromMatrixPosition(v),g=new _t().setFromMatrixScale(v),x=this.bench.get(this.parent.parent,e),M=y=>{let b=0,T=0;if(t==="strap")b=y*78,T=-161;else if(t==="film")b=y*32,T=-1;else if(t==="belt")b=y*108,T=43;else if(d){const Pe=t==="pcb"||t==="frame"?20*(1-it.smoothstep(m.z,-14,22)):0;b=(y>0?h.x:u.x)-y*Pe}else t==="volume"&&(T=5);const _=new _t(b,T,0).applyMatrix4(v);p&&(_.copy(m),_.x+=y*(h.x-u.x)*.5*g.x);const w=v.clone().invert(),A=new _t;let S=-1/0;for(let Pe=-2;Pe<=2;Pe++)for(let K=-2;K<=2;K++){A.copy(_),A.x+=y*Pe*a*3,A.y+=K*a*3,A.applyMatrix4(w);const fe=c.top(A.x,A.y);Number.isFinite(fe)&&(S=Math.max(S,A.setZ(fe).applyMatrix4(v).z))}Number.isFinite(S)||(S=m.z+h.z*g.z),_.x+=y*a*(p?-2:d?1.4:1.6),_.y+=a*(d?-4:1.7),_.z=S-a*(d?5:5.2);const R=1-it.smoothstep(S,-10,48),[C,L,D=0]=gT[t]??[-.08,.09+.91*R],F=m.z-(e.userData.seatZ??0),V=1-it.smoothstep(F,8,t==="P1"||t==="P2"?123:63),z=Math.sin(i*Math.PI),Q=r+(t==="cover"?.085:0)+it.lerp(-.08,C,V)-.22*i;t==="P2"&&(_.x-=6*V,_.y+=4*V),t==="power"&&(_.y+=10*V),this.hold(y,_,y*Q,!1,d,o);const G=this.hands[y<0?0:1];G.held=e,G.pinch=!f&&!d,G.effort=l,G.root.scale.multiplyScalar(a);const J=it.lerp(.09,L,V)+.15*z;G.root.rotateY(-y*J);const ce=d?(.29-.14*l)*it.smoothstep(S,38,86):0;G.root.rotateX(ce),G.wrist.rotation.set(-.04-.11*z-ce,J*.48-.21*l,-Q*.42+.17*l),t==="strap"&&(G.wrist.rotation.y-=.33*V,G.wrist.rotation.z+=.36*V);const ge=new _t(y*(d?-17:0),0,5).multiplyScalar(a);D&&o&&(G.root.position.z+=a*V*D*it.smoothstep(o,.04,.67)),G.root.position.add(ge).sub(ge.clone().applyQuaternion(G.root.quaternion)),G.root.position.x+=a*y*i*205,G.root.position.y-=a*(i*175+z*18),G.root.position.z+=a*(i*65+z*36),(d?this.broadSweep:this.compactSweep).fit(e,G.root,G.stops.value,x)};f?(M(-1),M(1)):M(n)}end(e){for(const t of this.hands)if(t.active)t.automatic&&(t.opening.value=Math.max(0,t.opening.value-e*5.5));else if(t.root.visible){if(t.driving){t.root.visible=!1;continue}if(t.release+=e*3,t.effort=Math.max(0,t.effort-e*7),t.opening.value=Math.max(t.opening.value,it.smoothstep(t.release,0,.65)),t.wrist.rotateY(e*.55),t.release<.4)continue;const n=(t.release-.4)*1.8;t.root.position.x+=t.root.scale.x*e*2250*n,t.root.position.y-=e*1920*n,t.root.position.z+=e*325,t.root.rotateZ(-Math.sign(t.root.scale.x)*e*n),t.release>=1&&(t.root.visible=!1)}this.pads.forEach(t=>t.w=0),this.hands.forEach((t,n)=>{if(!t.root.visible)return;const i=(t.active||t.release<.4)&&t.held?.parent?t.held:void 0;i?.updateWorldMatrix(!0,!1);const r=this.bench.get(this.parent.parent,i);if(t.driving)t.driverRig.update(t.root,i,r,t.stops.value,t.opening.value,!1,this.pads,n*5,!0);else{const a=t.wide?this.broadSweep:this.compactSweep;t.root.position.z+=a.lift(t.root,t.stops.value,t.opening.value,r,i),(t.wide?t.wideRig:t.narrowRig).update(t.root,i,r,t.stops.value,t.opening.value,t.wide,this.pads,n*5,!1,t.effort)}const o=t.driving?t.driverRig:t.wide?t.wideRig:t.narrowRig;if(this.artRig){const{pair:a,driver:l}=this.artRig;n===1&&(l.mesh.visible=t.driving),a[n].mesh.visible=!t.driving,t.model.mesh.visible=t.model.ink.visible=!1,t.driving||a[n].solve(o,t.wrist,t.wide,t.opening.value,e,t.pinch)}else t.model.pose(o.chains,t.driving,t.wrist.quaternion,t.wide);t.surface.uniforms.skinArt.value=t.driving?this.driverPaint:this.carryPaint,t.surface.uniforms.strain.value=t.effort,t.surface.uniforms.toolGrip.value=t.driving?1:0,o.chains.forEach((a,l)=>{for(let c=0;c<3;c++){const{point:u,radius:h}=a[2+3*c];t.surface.uniforms.knuckles.value[3*l+c].set(u.x,u.y,u.z,h)}})}),this.separateHands()}separateHands(){const[e,t]=this.hands;if(!this.artRig||!e.root.visible||!t.root.visible||e.driving||t.driving||!e.held||e.held!==t.held)return;const[n,i]=this.artRig.pair,r=n.innerEdge(e.root)-i.innerEdge(t.root);if(r<=0)return;const o=r*.5;e.root.position.x-=o,t.root.position.x+=o;const a=this.padOffset.setFromMatrixColumn(this.parent.matrixWorld,0).multiplyScalar(o);for(let l=0;l<10;l++){const c=this.pads[l],u=l<5?-1:1;c.x+=a.x*u,c.y+=a.y*u,c.z+=a.z*u}}dispose(){this.disposed=!0,this.artRig?.dispose();for(const e of this.hands)this.parent.remove(e.root),e.model.mesh.skeleton.dispose(),e.surface.dispose(),e.line.dispose();this.driverPaint.dispose(),this.carryPaint.dispose(),this.template.g.dispose(),this.grip.g.dispose();for(const e of this.geometries)e.dispose();this.surface.dispose(),this.line.dispose()}}class nw{ctx=null;unlocked=!1;focusBus;background=null;tuneGain=null;tuneOsc=null;tuneNoiseGain=null;ambFilter=null;ambGain=null;windGain=null;createContext(){const e=window.AudioContext||window.webkitAudioContext;return e?new e:null}prepare(){if(!this.ctx)try{this.ctx=this.createContext(),this.ctx?.suspend().catch(()=>{})}catch{}}buildBed(e){return this.background||(this.background=e.createGain(),this.startAmbientHum()),this.background}prepareMixer(e){!this.unlocked&&this.ctx?.state==="suspended"&&e(this.ctx,this.buildBed(this.ctx))}unlock(){if(this.unlocked){this.ctx?.state==="suspended"&&this.ctx.resume();return}this.ctx?this.ctx.resume():this.ctx=this.createContext(),this.ctx&&(this.unlocked=!0,this.focusBus=this.ctx.createGain(),this.buildBed(this.ctx).connect(this.focusBus).connect(at(this.ctx)))}listenAtDoor(e){this.focusBus&&this.ctx&&this.focusBus.gain.setTargetAtTime(e?.43:1,this.ctx.currentTime,e?.15:.24)}get context(){return this.unlocked?this.ctx:null}get ambience(){return this.unlocked?this.background:null}corridorBed(e){if(!this.ctx||!this.ambGain||!this.windGain)return;const t=this.ctx.currentTime;this.ambGain.gain.setTargetAtTime(e?.006:.036,t,.18),this.windGain.gain.setTargetAtTime(e?0:.018,t,.18)}startAmbientHum(){if(!this.ctx)return;const e=this.ctx.createOscillator(),t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();e.type="sawtooth",e.frequency.value=46,t.type="triangle",t.frequency.value=69.5,n.type="lowpass",n.frequency.value=115,i.gain.value=.036,e.connect(n),t.connect(n),n.connect(i),i.connect(this.background),e.start(),t.start(),this.ambFilter=n,this.ambGain=i;const r=this.ctx.sampleRate*2,o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let h=0;h<r;h++)a[h]=(Math.random()*2-1)*.25;const l=this.ctx.createBufferSource();l.buffer=o,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=280,c.Q.value=2.2;const u=this.ctx.createGain();u.gain.value=.018,l.connect(c).connect(u).connect(this.background),l.start(),this.windGain=u}setAmbientScene(e){if(!this.ctx||!this.ambFilter||!this.ambGain||!this.windGain)return;const t=this.ctx.currentTime;e==="NIGHT"?(this.ambFilter.frequency.setTargetAtTime(125,t,.4),this.ambGain.gain.setTargetAtTime(.042,t,.4),this.windGain.gain.setTargetAtTime(.032,t,.4)):e==="CABIN"?(this.ambFilter.frequency.setTargetAtTime(92,t,.4),this.ambGain.gain.setTargetAtTime(.032,t,.4),this.windGain.gain.setTargetAtTime(.022,t,.4)):e==="SLEEP"?(this.ambFilter.frequency.setTargetAtTime(68,t,.5),this.ambGain.gain.setTargetAtTime(.052,t,.5),this.windGain.gain.setTargetAtTime(.038,t,.5)):(this.ambFilter.frequency.setTargetAtTime(140,t,.4),this.ambGain.gain.setTargetAtTime(.022,t,.4),this.windGain.gain.setTargetAtTime(.008,t,.4))}setRadioTuningAudio(e,t,n){if(!this.ctx)return;const i=this.ctx.currentTime;if(e&&!this.tuneOsc){const a=this.ctx.createOscillator();a.type="sine",a.frequency.value=440;const l=this.ctx.createGain();l.gain.value=1e-4,a.connect(l).connect(at(this.ctx)),a.start();const c=this.ctx.sampleRate,u=this.ctx.createBuffer(1,c,this.ctx.sampleRate),h=u.getChannelData(0);for(let v=0;v<c;v++)h[v]=(Math.random()*2-1)*.4;const f=this.ctx.createBufferSource();f.buffer=u,f.loop=!0;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.value=1400;const p=this.ctx.createGain();p.gain.value=1e-4,f.connect(d).connect(p).connect(at(this.ctx)),f.start(),this.tuneOsc=a,this.tuneGain=l,this.tuneNoiseGain=p}if(!this.tuneOsc||!this.tuneGain||!this.tuneNoiseGain)return;if(!e){this.tuneGain.gain.setTargetAtTime(1e-4,i,.08),this.tuneNoiseGain.gain.setTargetAtTime(1e-4,i,.08);return}const r=260+n*560,o=t>.75?523.25:r;this.tuneOsc.frequency.setTargetAtTime(o,i,.04),this.tuneGain.gain.setTargetAtTime(.015+t*.065,i,.05),this.tuneNoiseGain.gain.setTargetAtTime((1-t*.85)*.055,i,.05)}playBeaconBurst(){const e=this.context;if(!e)return;const t=e.currentTime,n=e.createOscillator(),i=e.createGain();n.type="triangle";for(let r=0;r<36;r++){const o=t+r*.009;n.frequency.setValueAtTime(445009>>r%19&1?1430:930,o),i.gain.setValueAtTime(r%12<10?.037:.001,o)}i.gain.linearRampToValueAtTime(0,t+.33),n.connect(i).connect(at(e)),n.start(t),n.stop(t+.34)}playSwitch(e=1){if(!this.ctx)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(620*e,t),n.frequency.exponentialRampToValueAtTime(140*e,t+.045),i.gain.setValueAtTime(.12,t),i.gain.exponentialRampToValueAtTime(.001,t+.055),n.connect(i).connect(at(this.ctx)),n.start(t),n.stop(t+.06)}playLatchPop(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(340,e),t.frequency.exponentialRampToValueAtTime(920,e+.035),t.frequency.exponentialRampToValueAtTime(160,e+.09),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.11),t.connect(n).connect(at(this.ctx)),t.start(e),t.stop(e+.12)}playContinuity(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.frequency.value=1280,n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(.035,e+.008),n.gain.setValueAtTime(.035,e+.12),n.gain.linearRampToValueAtTime(0,e+.14),t.connect(n).connect(at(this.ctx)),t.start(e),t.stop(e+.15)}playKnobTick(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(950,e),t.frequency.exponentialRampToValueAtTime(420,e+.018),n.gain.setValueAtTime(.045,e),n.gain.exponentialRampToValueAtTime(.001,e+.02),t.connect(n).connect(at(this.ctx)),t.start(e),t.stop(e+.025)}playVisorImpact(){const e=this.ctx;if(e?.state!=="running")return;const t=e.currentTime,n=t+.12,i=e.createGain();i.gain.value=.67,i.connect(at(e));const r=e.createBuffer(1,Math.ceil(e.sampleRate*.36),e.sampleRate),o=r.getChannelData(0);for(let u=0;u<o.length;u++)o[u]=Math.random()*2-1;const a=e.createBufferSource();a.buffer=r;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(340,t),l.frequency.exponentialRampToValueAtTime(1900,n),l.frequency.exponentialRampToValueAtTime(420,n+.18);const c=e.createGain();c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(.14,n-.004),c.gain.linearRampToValueAtTime(.38,n),c.gain.exponentialRampToValueAtTime(.001,n+.21),a.connect(l).connect(c).connect(i),a.start(t);for(const[u,h,f,d]of[[155,52,.45,.43],[352,215,.15,.19],[927,876,.074,.32]]){const p=e.createOscillator();p.frequency.setValueAtTime(u,n),p.frequency.exponentialRampToValueAtTime(h,n+.09);const v=e.createGain();v.gain.setValueAtTime(0,n),v.gain.linearRampToValueAtTime(f,n+.003),v.gain.exponentialRampToValueAtTime(1e-4,n+d),p.connect(v).connect(i),p.start(n),p.stop(n+d)}}playGlassKnock(e=2){if(this.ctx)for(let t=0;t<e;t++){const n=this.ctx.currentTime+t*.24,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="sine",i.frequency.setValueAtTime(135-t*8,n),i.frequency.exponentialRampToValueAtTime(42,n+.14),r.gain.setValueAtTime(.26,n),r.gain.exponentialRampToValueAtTime(.001,n+.16),i.connect(r).connect(at(this.ctx)),i.start(n),i.stop(n+.17)}}playFootstep(e=.5){if(!this.ctx)return;const t=this.ctx.currentTime,n=.06+e*.14,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(92+Math.random()*18,t),i.frequency.exponentialRampToValueAtTime(34,t+.11),r.gain.setValueAtTime(n,t),r.gain.exponentialRampToValueAtTime(.001,t+.13),i.connect(r).connect(at(this.ctx)),i.start(t),i.stop(t+.14);const o=Math.floor(this.ctx.sampleRate*.06),a=this.ctx.createBuffer(1,o,this.ctx.sampleRate),l=a.getChannelData(0);for(let f=0;f<o;f++)l[f]=(Math.random()*2-1)*.35;const c=this.ctx.createBufferSource();c.buffer=a;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=1100+e*450;const h=this.ctx.createGain();h.gain.setValueAtTime(n*.45,t),h.gain.exponentialRampToValueAtTime(.001,t+.06),c.connect(u).connect(h).connect(at(this.ctx)),c.start(t)}playSteamHiss(){if(!this.ctx)return;const e=this.ctx.currentTime,t=.85,n=Math.floor(this.ctx.sampleRate*t),i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=i.getChannelData(0);for(let c=0;c<n;c++)r[c]=(Math.random()*2-1)*.25;const o=this.ctx.createBufferSource();o.buffer=i;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(2800,e),a.frequency.exponentialRampToValueAtTime(1400,e+t),a.Q.value=1.6;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,e),l.gain.linearRampToValueAtTime(.042,e+.1),l.gain.exponentialRampToValueAtTime(.001,e+t),o.connect(a).connect(l).connect(at(this.ctx)),o.start(e)}playMimicTwitch(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(180,e),t.frequency.exponentialRampToValueAtTime(52,e+.06),n.gain.setValueAtTime(.055,e),n.gain.exponentialRampToValueAtTime(.001,e+.07),t.connect(n).connect(at(this.ctx)),t.start(e),t.stop(e+.075)}playDoorOpen(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="square",t.frequency.setValueAtTime(240,e),t.frequency.exponentialRampToValueAtTime(75,e+.08),n.gain.setValueAtTime(.18,e),n.gain.exponentialRampToValueAtTime(.001,e+.09),t.connect(n).connect(at(this.ctx)),t.start(e),t.stop(e+.1);const i=.72,r=Math.floor(this.ctx.sampleRate*i),o=this.ctx.createBuffer(1,r,this.ctx.sampleRate),a=o.getChannelData(0);for(let p=0;p<r;p++)a[p]=(Math.random()*2-1)*.35;const l=this.ctx.createBufferSource();l.buffer=o;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(1800,e+.08),c.frequency.exponentialRampToValueAtTime(650,e+.08+i),c.Q.value=1.2;const u=this.ctx.createGain();u.gain.setValueAtTime(.001,e+.08),u.gain.linearRampToValueAtTime(.11,e+.16),u.gain.exponentialRampToValueAtTime(.001,e+.08+i),l.connect(c).connect(u).connect(at(this.ctx)),l.start(e+.08);const h=this.ctx.createOscillator(),f=this.ctx.createGain();h.type="sawtooth",h.frequency.setValueAtTime(72,e+.12),h.frequency.linearRampToValueAtTime(98,e+.65),f.gain.setValueAtTime(.06,e+.12),f.gain.exponentialRampToValueAtTime(.001,e+.78);const d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=220,h.connect(d).connect(f).connect(at(this.ctx)),h.start(e+.12),h.stop(e+.8)}playDoorClose(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.value=210;const i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(94,e),t.frequency.linearRampToValueAtTime(64,e+.42),i.gain.setValueAtTime(.065,e),i.gain.exponentialRampToValueAtTime(.001,e+.46),t.connect(n).connect(i).connect(at(this.ctx)),t.start(e),t.stop(e+.48);const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(125,e+.4),r.frequency.exponentialRampToValueAtTime(34,e+.58),o.gain.setValueAtTime(.24,e+.4),o.gain.exponentialRampToValueAtTime(.001,e+.62),r.connect(o).connect(at(this.ctx)),r.start(e+.4),r.stop(e+.64)}playUvFlash(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.linearRampToValueAtTime(240,e+.08),t.frequency.setValueAtTime(120,e+.1),n.gain.setValueAtTime(.08,e),n.gain.exponentialRampToValueAtTime(.001,e+.32),t.connect(n).connect(at(this.ctx)),t.start(e),t.stop(e+.34)}playRadioVoice(e=!1){if(!this.ctx)return;const t=this.ctx.currentTime,n=Math.floor(this.ctx.sampleRate*.14),i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=i.getChannelData(0);for(let f=0;f<n;f++)r[f]=(Math.random()*2-1)*.35;const o=this.ctx.createBufferSource();o.buffer=i;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=e?900:1650;const l=this.ctx.createGain();l.gain.setValueAtTime(.09,t),l.gain.exponentialRampToValueAtTime(.001,t+.14),o.connect(a).connect(l).connect(at(this.ctx)),o.start(t);const c=this.ctx.createOscillator(),u=this.ctx.createGain();c.type=e?"sine":"triangle";const h=e?190:260;if(c.frequency.setValueAtTime(h,t+.05),c.frequency.linearRampToValueAtTime(e?h:h+70,t+.16),c.frequency.linearRampToValueAtTime(e?h-4:h-45,t+.28),u.gain.setValueAtTime(.07,t+.05),u.gain.exponentialRampToValueAtTime(.001,t+.32),c.connect(u).connect(at(this.ctx)),c.start(t+.05),c.stop(t+.34),e){const f=this.ctx.createOscillator(),d=this.ctx.createGain();f.type="sine",f.frequency.setValueAtTime(192,t+.16),f.frequency.linearRampToValueAtTime(188,t+.44),d.gain.setValueAtTime(.042,t+.16),d.gain.exponentialRampToValueAtTime(.001,t+.48),f.connect(d).connect(at(this.ctx)),f.start(t+.16),f.stop(t+.5)}}playHeartbeat(e=.7){if(!this.ctx)return;const t=this.ctx.currentTime;for(const[n,i,r]of[[0,62,.22*e],[.19,52,.15*e]]){const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(i,t+n),o.frequency.exponentialRampToValueAtTime(28,t+n+.14),a.gain.setValueAtTime(r,t+n),a.gain.exponentialRampToValueAtTime(.001,t+n+.16),o.connect(a).connect(at(this.ctx)),o.start(t+n),o.stop(t+n+.18)}}playHullCreak(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(58+Math.random()*14,e),t.frequency.exponentialRampToValueAtTime(34,e+1.35),n.type="lowpass",n.frequency.setValueAtTime(180,e),n.frequency.exponentialRampToValueAtTime(75,e+1.35),i.gain.setValueAtTime(.001,e),i.gain.linearRampToValueAtTime(.075,e+.25),i.gain.exponentialRampToValueAtTime(.001,e+1.45),t.connect(n).connect(i).connect(at(this.ctx)),t.start(e),t.stop(e+1.5)}playLampBuzz(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),i=this.ctx.createGain();t.type="sawtooth",t.frequency.value=100,n.type="bandpass",n.frequency.value=420,i.gain.setValueAtTime(.032,e),i.gain.exponentialRampToValueAtTime(.001,e+.14),t.connect(n).connect(i).connect(at(this.ctx)),t.start(e),t.stop(e+.15)}playPaperRustle(){if(!this.ctx)return;const e=this.ctx.currentTime,t=.11,n=Math.floor(this.ctx.sampleRate*t),i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=i.getChannelData(0);for(let c=0;c<n;c++)r[c]=(Math.random()*2-1)*.3;const o=this.ctx.createBufferSource();o.buffer=i;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(2200,e),a.frequency.exponentialRampToValueAtTime(900,e+t);const l=this.ctx.createGain();l.gain.setValueAtTime(.07,e),l.gain.exponentialRampToValueAtTime(.001,e+t),o.connect(a).connect(l).connect(at(this.ctx)),o.start(e)}playTrayInspect(e=!1){if(!this.ctx)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();if(n.type="triangle",n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(190,t+.075),i.gain.setValueAtTime(.11,t),i.gain.exponentialRampToValueAtTime(.001,t+.085),n.connect(i).connect(at(this.ctx)),n.start(t),n.stop(t+.09),e){const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(58,t+.05),r.frequency.linearRampToValueAtTime(54,t+.65),o.gain.setValueAtTime(.001,t+.05),o.gain.linearRampToValueAtTime(.065,t+.18),o.gain.exponentialRampToValueAtTime(.001,t+.72),r.connect(o).connect(at(this.ctx)),r.start(t+.05),r.stop(t+.75)}}playNightIncident(e){if(!this.ctx)return;const t=this.ctx.currentTime;if(e==="safe"){const o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(587.33,t+.15),a.gain.setValueAtTime(.07,t+.15),a.gain.exponentialRampToValueAtTime(.001,t+.85),o.connect(a).connect(at(this.ctx)),o.start(t+.15),o.stop(t+.9);return}if(e==="theft"){for(const o of[.1,.28,.42]){const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(1600,t+o),a.frequency.exponentialRampToValueAtTime(480,t+o+.03),l.gain.setValueAtTime(.11,t+o),l.gain.exponentialRampToValueAtTime(.001,t+o+.04),a.connect(l).connect(at(this.ctx)),a.start(t+o),a.stop(t+o+.05)}window.setTimeout(()=>this.playFootstep(.65),650),window.setTimeout(()=>this.playFootstep(.35),1020);return}const n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(52,t),n.frequency.exponentialRampToValueAtTime(28,t+1.4);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=140,i.gain.setValueAtTime(.001,t),i.gain.linearRampToValueAtTime(.2,t+.35),i.gain.exponentialRampToValueAtTime(.001,t+1.5),n.connect(r).connect(i).connect(at(this.ctx)),n.start(t),n.stop(t+1.55),window.setTimeout(()=>this.playGlassKnock(3),550)}playShutterSlam(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(115,e),t.frequency.exponentialRampToValueAtTime(30,e+.34),n.gain.setValueAtTime(.24,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n).connect(at(this.ctx)),t.start(e),t.stop(e+.4)}playScrewTurn(){if(!this.ctx)return;const e=this.ctx.currentTime;for(let t=0;t<3;t++){const n=e+t*.045,i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(880+t*110,n),i.frequency.exponentialRampToValueAtTime(320,n+.03),r.gain.setValueAtTime(.09,n),r.gain.exponentialRampToValueAtTime(.001,n+.035),i.connect(r).connect(at(this.ctx)),i.start(n),i.stop(n+.04)}}playScrub(){if(!this.ctx)return;const e=this.ctx.currentTime,t=Math.floor(this.ctx.sampleRate*.09),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),i=n.getChannelData(0);for(let l=0;l<t;l++)i[l]=(Math.random()*2-1)*.3;const r=this.ctx.createBufferSource();r.buffer=n;const o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.value=1800;const a=this.ctx.createGain();a.gain.setValueAtTime(.07,e),a.gain.exponentialRampToValueAtTime(.001,e+.09),r.connect(o).connect(a).connect(at(this.ctx)),r.start(e)}playAnomalyPulse(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createOscillator(),i=this.ctx.createGain(),r=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(92,e),t.frequency.exponentialRampToValueAtTime(54,e+.55),n.frequency.value=14,i.gain.value=18,n.connect(i).connect(t.frequency),r.gain.setValueAtTime(.18,e),r.gain.exponentialRampToValueAtTime(.001,e+.6),t.connect(r).connect(at(this.ctx)),t.start(e),n.start(e),t.stop(e+.62),n.stop(e+.62)}playGeigerClick(e=!1){if(!this.ctx)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator(),i=this.ctx.createGain();n.type="square",n.frequency.setValueAtTime(e?2600:1900,t),n.frequency.exponentialRampToValueAtTime(420,t+.012),i.gain.setValueAtTime(e?.085:.045,t),i.gain.exponentialRampToValueAtTime(.001,t+.016),n.connect(i).connect(at(this.ctx)),n.start(t),n.stop(t+.018)}playTubePop(){if(!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sine",t.frequency.setValueAtTime(480,e),t.frequency.exponentialRampToValueAtTime(1180,e+.045),t.frequency.exponentialRampToValueAtTime(320,e+.12),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.14),t.connect(n).connect(at(this.ctx)),t.start(e),t.stop(e+.15);const i=this.ctx.createOscillator(),r=this.ctx.createGain();i.type="triangle",i.frequency.setValueAtTime(220,e+.08),i.frequency.linearRampToValueAtTime(330,e+.34),r.gain.setValueAtTime(.055,e+.08),r.gain.exponentialRampToValueAtTime(.001,e+.38),i.connect(r).connect(at(this.ctx)),i.start(e+.08),i.stop(e+.4)}playCashChime(){if(!this.ctx)return;const e=this.ctx.currentTime;[523.25,659.25,783.99].forEach((n,i)=>{if(!this.ctx)return;const r=e+i*.065,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(n,r),a.gain.setValueAtTime(.09,r),a.gain.exponentialRampToValueAtTime(.001,r+.22),o.connect(a).connect(at(this.ctx)),o.start(r),o.stop(r+.24)})}}export{ES as $,Ni as A,fi as B,vi as C,En as D,SS as E,di as F,xn as G,Bu as H,_v as I,Jt as J,Ve as K,Op as L,At as M,eh as N,zd as O,Zi as P,Vd as Q,ju as R,Pt as S,qu as T,n0 as U,I as V,kM as W,zm as X,Kr as Y,Mn as Z,AS as _,Et as a,ZT as a$,kT as a0,BT as a1,ms as a2,Gt as a3,Fi as a4,Pp as a5,mf as a6,Up as a7,lg as a8,Pv as a9,lr as aA,HT as aB,PS as aC,WT as aD,qT as aE,QT as aF,UT as aG,FT as aH,JT as aI,KT as aJ,bp as aK,Ku as aL,DT as aM,ew as aN,pT as aO,yg as aP,Rp as aQ,LS as aR,Sg as aS,Mg as aT,Qi as aU,nw as aV,ki as aW,IT as aX,Di as aY,hp as aZ,$T as a_,gi as aa,hi as ab,An as ac,uo as ad,vp as ae,ka as af,ET as ag,wT as ah,Gu as ai,Yt as aj,xv as ak,PT as al,CT as am,Ht as an,ct as ao,Cu as ap,RT as aq,hd as ar,AT as as,sg as at,Yn as au,JS as av,$S as aw,kp as ax,vn as ay,Fp as az,Ot as b,YT as b0,WS as b1,OT as b2,OM as b3,BM as b4,XT as b5,tw as b6,bT as b7,VT as b8,jT as b9,cd as ba,GT as bb,wS as bc,zT as bd,TT as be,nt as bf,Wp as bg,co as bh,wp as bi,LT as bj,qa as bk,al as c,it as d,re as e,ll as f,ui as g,Tp as h,Xu as i,Ue as j,Bp as k,Mp as l,cu as m,st as n,at as o,Sn as p,gv as q,mt as r,Sp as s,NT as t,ST as u,MT as v,VM as w,Kt as x,jr as y,Za as z};
