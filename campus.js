(()=>{var hn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zc=0,Zl=1,kc=2;var Mr=1,so=2,us=3,un=0,Yt=1,ai=2,Tn=0,ds=1,Jl=2,Kl=3,$l=4,Gc=5;var En=100,Vc=101,Hc=102,Wc=103,Xc=104,qc=200,Yc=201,Zc=202,Jc=203,jl=204,Ql=205,Kc=206,$c=207,jc=208,Qc=209,eu=210,tu=211,iu=212,nu=213,su=214,ya=0,_a=1,xa=2,$n=3,va=4,wa=5,Ma=6,Sa=7,eh=0,ru=1,au=2,Ai=0,th=1,ih=2,nh=3,Sr=4,sh=5,rh=6,ah=7;var oh=300,An=301,fs=302,ro=303,ao=304,ba=1e3,Mi=1001,Ta=1002,Lt=1003,ou=1004;var br=1005;var Xt=1006,oo=1007;var Xi=1008;var Kt=1009,lh=1010,hh=1011,ps=1012,lo=1013,yi=1014,ui=1015,_i=1016,ho=1017,co=1018,Rn=1020,ch=35902,uh=35899,dh=1021,fh=1022,xi=1023,ki=1026,qi=1027,uo=1028,fo=1029,dn=1030,po=1031;var mo=1033,Tr=33776,Er=33777,Ar=33778,Rr=33779,go=35840,yo=35841,_o=35842,xo=35843,vo=36196,wo=37492,Mo=37496,So=37488,bo=37489,Cr=37490,To=37491,Eo=37808,Ao=37809,Ro=37810,Co=37811,Po=37812,Io=37813,Lo=37814,Do=37815,No=37816,Uo=37817,Fo=37818,Oo=37819,Bo=37820,zo=37821,ko=36492,Go=36494,Vo=36495,Ho=36283,Wo=36284,Pr=36285,Xo=36286;var Os=2300,Ea=2301,ma=2302,Fl=2303,Ol=2400,Bl=2401,zl=2402;var lu=3200;var qo=0,hu=1,Yi="",kt="srgb",Bs="srgb-linear",zs="linear",ot="srgb";var ga=7680;var cu=519,uu=512,du=513,fu=514,ph=515,pu=516,mu=517,mh=518,gh=519,yh=35044;var _h="300 es",hi=2e3,jn=2001;function Ed(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ad(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gu(){let n=ks("canvas");return n.style.display="block",n}var ec={},Qn=null;function Gs(...n){let e="THREE."+n.shift();Qn?Qn("log",e,...n):console.log(e,...n)}function yu(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Fe(...n){n=yu(n);let e="THREE."+n.shift();if(Qn)Qn("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=yu(n);let e="THREE."+n.shift();if(Qn)Qn("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ls(...n){let e=n.join(" ");e in ec||(ec[e]=!0,Fe(...n))}function _u(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var xu={[ya]:ya,[xa]:Ma,[va]:va,[$n]:wa,[_a]:_a,[Ma]:xa,[Sa]:Sa,[wa]:$n},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tc=1234567,Ds=Math.PI/180,es=180/Math.PI;function Zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function qe(n,e,t){return Math.max(e,Math.min(t,n))}function xh(n,e){return(n%e+e)%e}function Rd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cd(n,e,t){return n!==e?(t-n)/(e-n):0}function Ns(n,e,t){return(1-t)*n+t*e}function Pd(n,e,t,i){return Ns(n,e,1-Math.exp(-t*i))}function Id(n,e=1){return e-Math.abs(xh(n,e*2)-e)}function Ld(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Dd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Nd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ud(n,e){return n+Math.random()*(e-n)}function Fd(n){return n*(.5-Math.random())}function Od(n){n!==void 0&&(tc=n);let e=tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bd(n){return n*Ds}function zd(n){return n*es}function kd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Gd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vd(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),c=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*c,l*f,l*u,o*h);break;case"YZY":n.set(l*u,o*c,l*f,o*h);break;case"ZXZ":n.set(l*f,l*u,o*c,o*h);break;case"XZX":n.set(o*c,l*g,l*d,o*h);break;case"YXY":n.set(l*d,o*c,l*g,o*h);break;case"ZYZ":n.set(l*g,l*d,o*c,o*h);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yo(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wh(n,e){if(e.constructor===Float32Array)return n;let t=Yo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Mh(n,e){if(e.constructor===Float32Array)return n;let t=Yo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ms={DEG2RAD:Ds,RAD2DEG:es,generateUUID:Zi,clamp:qe,euclideanModulo:xh,mapLinear:Rd,inverseLerp:Cd,lerp:Ns,damp:Pd,pingpong:Id,smoothstep:Ld,smootherstep:Dd,randInt:Nd,randFloat:Ud,randFloatSpread:Fd,seededRandom:Od,degToRad:Bd,radToDeg:zd,isPowerOfTwo:kd,ceilPowerOfTwo:Gd,floorPowerOfTwo:vh,setQuaternionFromProperEuler:Vd,normalize:Mh,denormalize:wh},te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],g=r[a+2],M=r[a+3];if(f!==M||l!==u||h!==d||c!==g){let p=l*u+h*d+c*g+f*M;p<0&&(u=-u,d=-d,g=-g,M=-M,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+u*o,h=h*m+d*o,c=c*m+g*o,f=f*m+M*o}else{l=l*m+u*o,h=h*m+d*o,c=c*m+g*o,f=f*m+M*o;let v=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=v,h*=v,c*=v,f*=v}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+c*f+l*d-h*u,e[t+1]=l*g+c*u+h*f-o*d,e[t+2]=h*g+c*d+o*u-l*f,e[t+3]=c*g-o*f-l*u-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*c*f+h*d*g,this._y=h*d*f-u*c*g,this._z=h*c*g+u*d*f,this._w=h*c*f-u*d*g;break;case"YXZ":this._x=u*c*f+h*d*g,this._y=h*d*f-u*c*g,this._z=h*c*g-u*d*f,this._w=h*c*f+u*d*g;break;case"ZXY":this._x=u*c*f-h*d*g,this._y=h*d*f+u*c*g,this._z=h*c*g+u*d*f,this._w=h*c*f-u*d*g;break;case"ZYX":this._x=u*c*f-h*d*g,this._y=h*d*f+u*c*g,this._z=h*c*g-u*d*f,this._w=h*c*f+u*d*g;break;case"YZX":this._x=u*c*f+h*d*g,this._y=h*d*f+u*c*g,this._z=h*c*g-u*d*f,this._w=h*c*f-u*d*g;break;case"XZY":this._x=u*c*f-h*d*g,this._y=h*d*f-u*c*g,this._z=h*c*g+u*d*f,this._w=h*c*f+u*d*g;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ic.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),c=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*h+a*f-o*c,this.y=i+l*c+o*h-r*f,this.z=s+l*f+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ul.copy(this).projectOnVector(e),this.sub(ul)}reflect(e){return this.sub(ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new I,ic=new ti,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],f=i[7],u=i[2],d=i[5],g=i[8],M=s[0],p=s[3],m=s[6],v=s[1],b=s[4],w=s[7],A=s[2],E=s[5],y=s[8];return r[0]=a*M+o*v+l*A,r[3]=a*p+o*b+l*E,r[6]=a*m+o*w+l*y,r[1]=h*M+c*v+f*A,r[4]=h*p+c*b+f*E,r[7]=h*m+c*w+f*y,r[2]=u*M+d*v+g*A,r[5]=u*p+d*b+g*E,r[8]=u*m+d*w+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],f=c*a-o*h,u=o*l-c*r,d=h*r-a*l,g=t*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=f*M,e[1]=(s*h-c*i)*M,e[2]=(o*i-s*a)*M,e[3]=u*M,e[4]=(c*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(i*l-h*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(e,t)),this}rotate(e){return Ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-e)),this}translate(e,t){return Ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dl=new ke,nc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){let n={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bs]:{primaries:e,whitePoint:i,transfer:zs,toXYZ:nc,fromXYZ:sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:nc,fromXYZ:sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),n}var tt=Hd();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Kn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ln,Aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ln===void 0&&(Ln=ks("canvas")),Ln.width=e.width,Ln.height=e.height;let s=Ln.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ln}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ks("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wd=0,ts=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fl(s[a].image)):r.push(fl(s[a]))}else r=fl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Xd=0,pl=new I,qt=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=Xt,a=Xi,o=xi,l=Kt,h=n.DEFAULT_ANISOTROPY,c=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Zi(),this.name="",this.source=new ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=oh;qt.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],g=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+M)<.1&&Math.abs(g+p)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(h+1)/2,w=(d+1)/2,A=(m+1)/2,E=(c+u)/4,y=(f+M)/4,S=(g+p)/4;return b>w&&b>A?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=E/i,r=y/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=E/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=y/r,s=S/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(f-M)*(f-M)+(u-c)*(u-c));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(f-M)/v,this.z=(u-c)/v,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ts(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Ra{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vs=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,h,c,f,u,d,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,c,f,u,d,g,M,p)}set(e,t,i,s,r,a,o,l,h,c,f,u,d,g,M,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Dn.setFromMatrixColumn(e,0).length(),r=1/Dn.setFromMatrixColumn(e,1).length(),a=1/Dn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*c,d=a*f,g=o*c,M=o*f;t[0]=l*c,t[4]=-l*f,t[8]=h,t[1]=d+g*h,t[5]=u-M*h,t[9]=-o*l,t[2]=M-u*h,t[6]=g+d*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*c,d=l*f,g=h*c,M=h*f;t[0]=u+M*o,t[4]=g*o-d,t[8]=a*h,t[1]=a*f,t[5]=a*c,t[9]=-o,t[2]=d*o-g,t[6]=M+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*c,d=l*f,g=h*c,M=h*f;t[0]=u-M*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*c,t[9]=M-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*c,d=a*f,g=o*c,M=o*f;t[0]=l*c,t[4]=g*h-d,t[8]=u*h+M,t[1]=l*f,t[5]=M*h+u,t[9]=d*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*h,g=o*l,M=o*h;t[0]=l*c,t[4]=M-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=d*f+g,t[10]=u-M*f}else if(e.order==="XZY"){let u=a*l,d=a*h,g=o*l,M=o*h;t[0]=l*c,t[4]=-f,t[8]=h*c,t[1]=u*f+M,t[5]=a*c,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*c,t[10]=M*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qd,e,Yd)}lookAt(e,t,i){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),ji.crossVectors(i,jt),ji.lengthSq()===0&&(Math.abs(i.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),ji.crossVectors(i,jt)),ji.normalize(),Gr.crossVectors(jt,ji),s[0]=ji.x,s[4]=Gr.x,s[8]=jt.x,s[1]=ji.y,s[5]=Gr.y,s[9]=jt.y,s[2]=ji.z,s[6]=Gr.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],f=i[5],u=i[9],d=i[13],g=i[2],M=i[6],p=i[10],m=i[14],v=i[3],b=i[7],w=i[11],A=i[15],E=s[0],y=s[4],S=s[8],U=s[12],R=s[1],D=s[5],F=s[9],H=s[13],P=s[2],k=s[6],W=s[10],G=s[14],ie=s[3],X=s[7],j=s[11],ee=s[15];return r[0]=a*E+o*R+l*P+h*ie,r[4]=a*y+o*D+l*k+h*X,r[8]=a*S+o*F+l*W+h*j,r[12]=a*U+o*H+l*G+h*ee,r[1]=c*E+f*R+u*P+d*ie,r[5]=c*y+f*D+u*k+d*X,r[9]=c*S+f*F+u*W+d*j,r[13]=c*U+f*H+u*G+d*ee,r[2]=g*E+M*R+p*P+m*ie,r[6]=g*y+M*D+p*k+m*X,r[10]=g*S+M*F+p*W+m*j,r[14]=g*U+M*H+p*G+m*ee,r[3]=v*E+b*R+w*P+A*ie,r[7]=v*y+b*D+w*k+A*X,r[11]=v*S+b*F+w*W+A*j,r[15]=v*U+b*H+w*G+A*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],f=e[6],u=e[10],d=e[14],g=e[3],M=e[7],p=e[11],m=e[15],v=l*d-h*u,b=o*d-h*f,w=o*u-l*f,A=a*d-h*c,E=a*u-l*c,y=a*f-o*c;return t*(M*v-p*b+m*w)-i*(g*v-p*A+m*E)+s*(g*b-M*A+m*y)-r*(g*w-M*E+p*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(a*c-o*h)-i*(r*c-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],f=e[9],u=e[10],d=e[11],g=e[12],M=e[13],p=e[14],m=e[15],v=t*o-i*a,b=t*l-s*a,w=t*h-r*a,A=i*l-s*o,E=i*h-r*o,y=s*h-r*l,S=c*M-f*g,U=c*p-u*g,R=c*m-d*g,D=f*p-u*M,F=f*m-d*M,H=u*m-d*p,P=v*H-b*F+w*D+A*R-E*U+y*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return e[0]=(o*H-l*F+h*D)*k,e[1]=(s*F-i*H-r*D)*k,e[2]=(M*y-p*E+m*A)*k,e[3]=(u*E-f*y-d*A)*k,e[4]=(l*R-a*H-h*U)*k,e[5]=(t*H-s*R+r*U)*k,e[6]=(p*w-g*y-m*b)*k,e[7]=(c*y-u*w+d*b)*k,e[8]=(a*F-o*R+h*S)*k,e[9]=(i*R-t*F-r*S)*k,e[10]=(g*E-M*w+m*v)*k,e[11]=(f*w-c*E-d*v)*k,e[12]=(o*U-a*D-l*S)*k,e[13]=(t*D-i*U+s*S)*k,e[14]=(M*b-g*A-p*v)*k,e[15]=(c*A-f*b+u*v)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,f=o+o,u=r*h,d=r*c,g=r*f,M=a*c,p=a*f,m=o*f,v=l*h,b=l*c,w=l*f,A=i.x,E=i.y,y=i.z;return s[0]=(1-(M+m))*A,s[1]=(d+w)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(d-w)*E,s[5]=(1-(u+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+b)*y,s[9]=(p-v)*y,s[10]=(1-(u+M))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Dn.set(s[0],s[1],s[2]).length(),o=Dn.set(s[4],s[5],s[6]).length(),l=Dn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let h=1/a,c=1/o,f=1/l;return fi.elements[0]*=h,fi.elements[1]*=h,fi.elements[2]*=h,fi.elements[4]*=c,fi.elements[5]*=c,fi.elements[6]*=c,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,t.setFromRotationMatrix(fi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=hi,l=!1){let h=this.elements,c=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===hi)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===jn)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=hi,l=!1){let h=this.elements,c=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===hi)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===jn)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=g,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Dn=new I,fi=new rt,qd=new I(0,0,0),Yd=new I(1,1,1),ji=new I,Gr=new I,jt=new I,rc=new rt,ac=new ti,Gi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ac.setFromEuler(this),this.setFromQuaternion(ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zd=0,oc=new I,Nn=new ti,Li=new rt,Vr=new I,ws=new I,Jd=new I,Kd=new ti,lc=new I(1,0,0),hc=new I(0,1,0),cc=new I(0,0,1),uc={type:"added"},$d={type:"removed"},Un={type:"childadded",child:null},ml={type:"childremoved",child:null},Tt=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Gi,i=new ti,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ke}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nn.setFromAxisAngle(e,t),this.quaternion.multiply(Nn),this}rotateOnWorldAxis(e,t){return Nn.setFromAxisAngle(e,t),this.quaternion.premultiply(Nn),this}rotateX(e){return this.rotateOnAxis(lc,e)}rotateY(e){return this.rotateOnAxis(hc,e)}rotateZ(e){return this.rotateOnAxis(cc,e)}translateOnAxis(e,t){return oc.copy(e).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lc,e)}translateY(e){return this.translateOnAxis(hc,e)}translateZ(e){return this.translateOnAxis(cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vr.copy(e):Vr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(ws,Vr,this.up):Li.lookAt(Vr,ws,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Nn.setFromRotationMatrix(Li),this.quaternion.premultiply(Nn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uc),Un.child=e,this.dispatchEvent(Un),Un.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($d),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uc),Un.child=e,this.dispatchEvent(Un),Un.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tt.DEFAULT_UP=new I(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bi=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,i),m=this._getHandJoint(h,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,g=.005;h.inputState.pinching&&u>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function gl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=xh(e,1),t=qe(t,0,1),i=qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=gl(a,r,e+1/3),this.g=gl(a,r,e),this.b=gl(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function i(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let i=vu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Kn(e.r),this.g=Kn(e.g),this.b=Kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return tt.workingToColorSpace(zt.copy(this),e),Math.round(qe(zt.r*255,0,255))*65536+Math.round(qe(zt.g*255,0,255))*256+Math.round(qe(zt.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(zt.copy(this),t);let i=zt.r,s=zt.g,r=zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=kt){tt.workingToColorSpace(zt.copy(this),e);let t=zt.r,i=zt.g,s=zt.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Hr);let i=Ns(Qi.h,Hr.h,t),s=Ns(Qi.s,Hr.s,t),r=Ns(Qi.l,Hr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Ge;Ge.NAMES=vu;var Hs=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ws=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new I,Di=new I,yl=new I,Ni=new I,Fn=new I,On=new I,dc=new I,_l=new I,xl=new I,vl=new I,wl=new yt,Ml=new yt,Sl=new yt,Oi=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),Di.subVectors(i,t),yl.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(Di),l=pi.dot(yl),h=Di.dot(Di),c=Di.dot(yl),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(h*l-o*c)*u,g=(a*c-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return wl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),wl.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,i),Sl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wl,r.x),a.addScaledVector(Ml,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),Di.subVectors(e,t),pi.cross(Di).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),pi.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Fn.subVectors(s,i),On.subVectors(r,i),_l.subVectors(e,i);let l=Fn.dot(_l),h=On.dot(_l);if(l<=0&&h<=0)return t.copy(i);xl.subVectors(e,s);let c=Fn.dot(xl),f=On.dot(xl);if(c>=0&&f<=c)return t.copy(s);let u=l*f-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(i).addScaledVector(Fn,a);vl.subVectors(e,r);let d=Fn.dot(vl),g=On.dot(vl);if(g>=0&&d<=g)return t.copy(r);let M=d*h-l*g;if(M<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(On,o);let p=c*g-d*f;if(p<=0&&f-c>=0&&d-g>=0)return dc.subVectors(r,s),o=(f-c)/(f-c+(d-g)),t.copy(s).addScaledVector(dc,o);let m=1/(p+M+u);return a=M*m,o=u*m,t.copy(i).addScaledVector(Fn,a).addScaledVector(On,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wr.copy(i.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),Xr.subVectors(this.max,Ms),Bn.subVectors(e.a,Ms),zn.subVectors(e.b,Ms),kn.subVectors(e.c,Ms),en.subVectors(zn,Bn),tn.subVectors(kn,zn),_n.subVectors(Bn,kn);let t=[0,-en.z,en.y,0,-tn.z,tn.y,0,-_n.z,_n.y,en.z,0,-en.x,tn.z,0,-tn.x,_n.z,0,-_n.x,-en.y,en.x,0,-tn.y,tn.x,0,-_n.y,_n.x,0];return!bl(t,Bn,zn,kn,Xr)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,Bn,zn,kn,Xr))?!1:(qr.crossVectors(en,tn),t=[qr.x,qr.y,qr.z],bl(t,Bn,zn,kn,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new I,new I,new I,new I,new I,new I,new I,new I],mi=new I,Wr=new bi,Bn=new I,zn=new I,kn=new I,en=new I,tn=new I,_n=new I,Ms=new I,Xr=new I,qr=new I,xn=new I;function bl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xn.fromArray(n,r);let o=s.x*Math.abs(xn.x)+s.y*Math.abs(xn.y)+s.z*Math.abs(xn.z),l=e.dot(xn),h=t.dot(xn),c=i.dot(xn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var bt=new I,Yr=new te,Qd=0,ci=class extends gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=yh,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?Yo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.array)}};var Xs=class extends ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qs=class extends ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends ci{constructor(e,t,i){super(new Float32Array(e),t,i)}},ef=new bi,Ss=new I,Tl=new I,Vi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ef.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ss,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(Tl)),this.expandByPoint(Ss.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tf=0,li=new rt,El=new Tt,Gn=new I,Qt=new bi,bs=new bi,It=new I,Ut=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?qs:Xs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gn).negate(),this.translate(Gn.x,Gn.y,Gn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(Qt.min,bs.min),Qt.expandByPoint(It),It.addVectors(Qt.max,bs.max),Qt.expandByPoint(It)):(Qt.expandByPoint(bs.min),Qt.expandByPoint(bs.max))}Qt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)It.fromBufferAttribute(o,h),l&&(Gn.fromBufferAttribute(e,h),It.add(Gn)),s=Math.max(s,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ci(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new I,l[U]=new I;let c=new I,f=new I,u=new I,d=new te,g=new te,M=new te,p=new I,m=new I;function v(U,R,D){h[U]=h[R]=h[D]=1,c.fromBufferAttribute(i,U),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,R),M.fromBufferAttribute(r,D),f.sub(c),u.sub(c),g.sub(d),M.sub(d);let F=1/(g.x*M.y-M.x*g.y);isFinite(F)&&(p.copy(f).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(F),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-M.x).multiplyScalar(F),o[U].add(p),o[R].add(p),o[D].add(p),l[U].add(m),l[R].add(m),l[D].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,R=b.length;U<R;++U){let D=b[U],F=D.start,H=D.count;for(let P=F,k=F+H;P<k;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let w=new I,A=new I,E=new I,y=new I;function S(U){E.fromBufferAttribute(s,U),y.copy(E);let R=o[U];w.copy(R),w.sub(E.multiplyScalar(E.dot(R))).normalize(),A.crossVectors(y,R);let F=A.dot(l[U])<0?-1:1;a.setXYZW(U,w.x,w.y,w.z,F)}for(let U=0,R=i.count;U<R;++U)h[U]&&S(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ci(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,h=new I,c=new I,f=new I;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),M=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),h.fromBufferAttribute(i,p),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,f=o.normalized,u=new h.constructor(l.length*c),d=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*c;for(let m=0;m<c;m++)u[g++]=h[d++]}return new ci(u,c,f)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){let u=h[c],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];c.push(d.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yh,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function fc(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ht=new I,Ys=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Yo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Gs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ci(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Gs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.data.array)}},Al=new I,nf=new I,sf=new ke,ei=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Al.subVectors(i,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sf.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rf=0,Ti=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=ds,this.side=un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=En,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=$n,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ss=class extends Ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vn,Ts=new I,Hn=new I,Wn=new I,Xn=new te,Es=new te,wu=new rt,Zr=new I,As=new I,Jr=new I,pc=new te,Rl=new te,mc=new te,Zs=class extends Tt{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",Vn===void 0){Vn=new Ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pa(t,5);Vn.setIndex([0,1,2,0,2,3]),Vn.setAttribute("position",new Ys(i,3,0,!1)),Vn.setAttribute("uv",new Ys(i,2,3,!1))}this.geometry=Vn,this.material=e,this.center=new te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Be('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hn.setFromMatrixScale(this.matrixWorld),wu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hn.multiplyScalar(-Wn.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Kr(Zr.set(-.5,-.5,0),Wn,a,Hn,s,r),Kr(As.set(.5,-.5,0),Wn,a,Hn,s,r),Kr(Jr.set(.5,.5,0),Wn,a,Hn,s,r),pc.set(0,0),Rl.set(1,0),mc.set(1,1);let o=e.ray.intersectTriangle(Zr,As,Jr,!1,Ts);if(o===null&&(Kr(As.set(-.5,.5,0),Wn,a,Hn,s,r),Rl.set(0,1),o=e.ray.intersectTriangle(Zr,Jr,As,!1,Ts),o===null))return;let l=e.ray.origin.distanceTo(Ts);l<e.near||l>e.far||t.push({distance:l,point:Ts.clone(),uv:Oi.getInterpolation(Ts,Zr,As,Jr,pc,Rl,mc,new te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Kr(n,e,t,i,s,r){Xn.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Es.x=r*Xn.x-s*Xn.y,Es.y=s*Xn.x+r*Xn.y):Es.copy(Xn),n.copy(e),n.x+=Es.x,n.y+=Es.y,n.applyMatrix4(wu)}var Fi=new I,Cl=new I,$r=new I,jr=new I,sn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Cl.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),jr.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot($r),o=jr.dot(this.direction),l=-jr.dot($r),h=jr.lengthSq(),c=Math.abs(1-a*a),f,u,d,g;if(c>0)if(f=a*l-o,u=a*o-l,g=r*c,f>=0)if(u>=-g)if(u<=g){let M=1/c;f*=M,u*=M,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+h}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cl).addScaledVector($r,u),d}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,M=t.y-a.y,p=t.z-a.z,m=i.x-a.x,v=i.y-a.y,b=i.z-a.z,w=Math.abs(l),A=Math.abs(h),E=Math.abs(c),y,S,U,R,D,F,H,P,k,W,G,ie;if(w>=A&&w>=E?(U=l,F=f,k=g,ie=m,l>=0?(y=h,S=c,R=u,D=d,H=M,P=p,W=v,G=b):(y=c,S=h,R=d,D=u,H=p,P=M,W=b,G=v)):A>=E?(U=h,F=u,k=M,ie=v,h>=0?(y=c,S=l,R=d,D=f,H=p,P=g,W=b,G=m):(y=l,S=c,R=f,D=d,H=g,P=p,W=m,G=b)):(U=c,F=d,k=p,ie=b,c>=0?(y=l,S=h,R=f,D=u,H=g,P=M,W=m,G=v):(y=h,S=l,R=u,D=f,H=M,P=g,W=v,G=m)),U===0)return null;let X=y/U,j=S/U,ee=1/U,Se=R-X*F,Ue=D-j*F,Y=H-X*k,ye=P-j*k,be=W-X*ie,Le=G-j*ie,_e=be*ye-Le*Y,De=Se*Le-Ue*be,mt=Y*Ue-ye*Se;if(s){if(_e<0||De<0||mt<0)return null}else if((_e<0||De<0||mt<0)&&(_e>0||De>0||mt>0))return null;let Oe=_e+De+mt;if(Oe===0)return null;let Ze=ee*(_e*F+De*k+mt*ie);return(Oe>0?Ze<0:Ze>0)?null:this.at(Ze/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ia=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gc=new rt,vn=new sn,Qr=new Vi,yc=new I,ea=new I,ta=new I,ia=new I,Pl=new I,na=new I,_c=new I,sa=new I,wt=class extends Tt{constructor(e=new Ut,t=new Ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){na.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],f=r[l];c!==0&&(Pl.fromBufferAttribute(f,e),a?na.addScaledVector(Pl,c):na.addScaledVector(Pl.sub(t),c))}t.add(na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(r),vn.copy(e.ray).recast(e.near),!(Qr.containsPoint(vn.origin)===!1&&(vn.intersectSphere(Qr,yc)===null||vn.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(gc.copy(r).invert(),vn.copy(e.ray).applyMatrix4(gc),!(i.boundingBox!==null&&vn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,A=b;w<A;w+=3){let E=o.getX(w),y=o.getX(w+1),S=o.getX(w+2);s=ra(this,m,e,i,h,c,f,E,y,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let p=g,m=M;p<m;p+=3){let v=o.getX(p),b=o.getX(p+1),w=o.getX(p+2);s=ra(this,a,e,i,h,c,f,v,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let p=u[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let w=v,A=b;w<A;w+=3){let E=w,y=w+1,S=w+2;s=ra(this,m,e,i,h,c,f,E,y,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=g,m=M;p<m;p+=3){let v=p,b=p+1,w=p+2;s=ra(this,a,e,i,h,c,f,v,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function af(n,e,t,i,s,r,a,o){let l;if(e.side===Yt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===un,o),l===null)return null;sa.copy(o),sa.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(sa);return h<t.near||h>t.far?null:{distance:h,point:sa.clone(),object:n}}function ra(n,e,t,i,s,r,a,o,l,h){n.getVertexPosition(o,ea),n.getVertexPosition(l,ta),n.getVertexPosition(h,ia);let c=af(n,e,t,i,ea,ta,ia,_c);if(c){let f=new I;Oi.getBarycoord(_c,ea,ta,ia,f),s&&(c.uv=Oi.getInterpolatedAttribute(s,o,l,h,f,new te)),r&&(c.uv1=Oi.getInterpolatedAttribute(r,o,l,h,f,new te)),a&&(c.normal=Oi.getInterpolatedAttribute(a,o,l,h,f,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new I,materialIndex:0};Oi.getNormal(ea,ta,ia,u.normal),c.face=u,c.barycoord=f}return c}var Js=class extends qt{constructor(e=null,t=1,i=1,s,r,a,o,l,h=Lt,c=Lt,f,u){super(null,a,o,l,h,c,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends ci{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qn=new rt,xc=new rt,aa=[],vc=new bi,of=new rt,Rs=new wt,Cs=new Vi,$s=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,of)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qn),vc.copy(e.boundingBox).applyMatrix4(qn),this.boundingBox.union(vc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qn),Cs.copy(e.boundingSphere).applyMatrix4(qn),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(i),e.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qn),xc.multiplyMatrices(i,qn),Rs.matrixWorld=xc,Rs.raycast(e,aa);for(let a=0,o=aa.length;a<o;a++){let l=aa[a];l.instanceId=r,l.object=this,t.push(l)}aa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(s*this.count),s,this.count,uo,ui));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wn=new Vi,lf=new te(.5,.5),oa=new I,rn=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,r=new ei,a=new ei){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],f=r[5],u=r[6],d=r[7],g=r[8],M=r[9],p=r[10],m=r[11],v=r[12],b=r[13],w=r[14],A=r[15];if(s[0].setComponents(h-a,d-c,m-g,A-v).normalize(),s[1].setComponents(h+a,d+c,m+g,A+v).normalize(),s[2].setComponents(h+o,d+f,m+M,A+b).normalize(),s[3].setComponents(h-o,d-f,m-M,A-b).normalize(),i)s[4].setComponents(l,u,p,w).normalize(),s[5].setComponents(h-l,d-u,m-p,A-w).normalize();else if(s[4].setComponents(h-l,d-u,m-p,A-w).normalize(),t===hi)s[5].setComponents(h+l,d+u,m+p,A+w).normalize();else if(t===jn)s[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wn)}intersectsSprite(e){wn.center.set(0,0,0);let t=lf.distanceTo(e.center);return wn.radius=.7071067811865476+t,wn.applyMatrix4(e.matrixWorld),this.intersectsSphere(wn)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(oa.x=s.normal.x>0?e.max.x:e.min.x,oa.y=s.normal.y>0?e.max.y:e.min.y,oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wc=new rt,La=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rn),i[s].setFromProjectionMatrix(wc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rn),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var rs=class extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Da=new I,Na=new I,Mc=new rt,Ps=new sn,la=new Vi,Il=new I,Sc=new I,Ua=class extends Tt{constructor(e=new Ut,t=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Da.fromBufferAttribute(t,s-1),Na.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Da.distanceTo(Na);e.setAttribute("lineDistance",new pt(i,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;Mc.copy(s).invert(),Ps.copy(e.ray).applyMatrix4(Mc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let M=d,p=g-1;M<p;M+=h){let m=c.getX(M),v=c.getX(M+1),b=ha(this,e,Ps,l,m,v,M);b&&t.push(b)}if(this.isLineLoop){let M=c.getX(g-1),p=c.getX(d),m=ha(this,e,Ps,l,M,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let M=d,p=g-1;M<p;M+=h){let m=ha(this,e,Ps,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){let M=ha(this,e,Ps,l,g-1,d,g-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ha(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Da.fromBufferAttribute(o,s),Na.fromBufferAttribute(o,r),t.distanceSqToSegment(Da,Na,Il,Sc)>i)return;Il.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Il);if(!(h<e.near||h>e.far))return{distance:h,point:Sc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var js=class extends Ua{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var Qs=class extends qt{constructor(e=[],t=An,i,s,r,a,o,l,h,c){super(e,t,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},er=class extends qt{constructor(e,t,i,s,r,a,o,l,h){super(e,t,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends qt{constructor(e,t,i=yi,s,r,a,o=Lt,l=Lt,h,c=ki,f=1){if(c!==ki&&c!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tr=class extends Hi{constructor(e,t=yi,i=An,s,r,a=Lt,o=Lt,l,h=ki){let c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,s,r,a,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ir=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wi=class n extends Ut{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(f,2));function g(M,p,m,v,b,w,A,E,y,S,U){let R=w/y,D=A/S,F=w/2,H=A/2,P=E/2,k=y+1,W=S+1,G=0,ie=0,X=new I;for(let j=0;j<W;j++){let ee=j*D-H;for(let Se=0;Se<k;Se++){let Ue=Se*R-F;X[M]=Ue*v,X[p]=ee*b,X[m]=P,h.push(X.x,X.y,X.z),X[M]=0,X[p]=0,X[m]=E>0?1:-1,c.push(X.x,X.y,X.z),f.push(Se/y),f.push(1-j/S),G+=1}}for(let j=0;j<S;j++)for(let ee=0;ee<y;ee++){let Se=u+ee+k*j,Ue=u+ee+k*(j+1),Y=u+(ee+1)+k*(j+1),ye=u+(ee+1)+k*j;l.push(Se,Ue,ye),l.push(Ue,Y,ye),ie+=6}o.addGroup(d,ie,U),d+=ie,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var nr=class n extends Ut{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],u=[],d=[],g=0,M=[],p=i/2,m=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(d,2));function v(){let w=new I,A=new I,E=0,y=(t-e)/i;for(let S=0;S<=r;S++){let U=[],R=S/r,D=R*(t-e)+e;for(let F=0;F<=s;F++){let H=F/s,P=H*l+o,k=Math.sin(P),W=Math.cos(P);A.x=D*k,A.y=-R*i+p,A.z=D*W,f.push(A.x,A.y,A.z),w.set(k,y,W).normalize(),u.push(w.x,w.y,w.z),d.push(H,1-R),U.push(g++)}M.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let R=M[U][S],D=M[U+1][S],F=M[U+1][S+1],H=M[U][S+1];(e>0||U!==0)&&(c.push(R,D,H),E+=3),(t>0||U!==r-1)&&(c.push(D,F,H),E+=3)}h.addGroup(m,E,0),m+=E}function b(w){let A=g,E=new te,y=new I,S=0,U=w===!0?e:t,R=w===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let P=F/s*l+o,k=Math.cos(P),W=Math.sin(P);y.x=U*W,y.y=p*R,y.z=U*k,f.push(y.x,y.y,y.z),u.push(0,R,0),E.x=k*.5+.5,E.y=W*.5*R+.5,d.push(E.x,E.y),g++}for(let F=0;F<s;F++){let H=A+F,P=D+F;w===!0?c.push(P,P+1,H):c.push(P+1,P,H),S+=3}h.addGroup(m,S,w===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fa=class n extends Ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),c(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new I,w=new I,A=new I;for(let E=0;E<t.length;E+=3)d(t[E+0],b),d(t[E+1],w),d(t[E+2],A),l(b,w,A,v)}function l(v,b,w,A){let E=A+1,y=[];for(let S=0;S<=E;S++){y[S]=[];let U=v.clone().lerp(w,S/E),R=b.clone().lerp(w,S/E),D=E-S;for(let F=0;F<=D;F++)F===0&&S===E?y[S][F]=U:y[S][F]=U.clone().lerp(R,F/D)}for(let S=0;S<E;S++)for(let U=0;U<2*(E-S)-1;U++){let R=Math.floor(U/2);U%2===0?(u(y[S][R+1]),u(y[S+1][R]),u(y[S][R])):(u(y[S][R+1]),u(y[S+1][R+1]),u(y[S+1][R]))}}function h(v){let b=new I;for(let w=0;w<r.length;w+=3)b.x=r[w+0],b.y=r[w+1],b.z=r[w+2],b.normalize().multiplyScalar(v),r[w+0]=b.x,r[w+1]=b.y,r[w+2]=b.z}function c(){let v=new I;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let w=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(w,1-A)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){let b=a[v+0],w=a[v+2],A=a[v+4],E=Math.max(b,w,A),y=Math.min(b,w,A);E>.9&&y<.1&&(b<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,b){let w=v*3;b.x=e[w+0],b.y=e[w+1],b.z=e[w+2]}function g(){let v=new I,b=new I,w=new I,A=new I,E=new te,y=new te,S=new te;for(let U=0,R=0;U<r.length;U+=9,R+=6){v.set(r[U+0],r[U+1],r[U+2]),b.set(r[U+3],r[U+4],r[U+5]),w.set(r[U+6],r[U+7],r[U+8]),E.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),A.copy(v).add(b).add(w).divideScalar(3);let D=p(A);M(E,R+0,v,D),M(y,R+2,b,D),M(S,R+4,w,D)}}function M(v,b,w,A){A<0&&v.x===1&&(a[b]=v.x-1),w.x===0&&w.z===0&&(a[b]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let c=i[s],u=i[s+1]-c,d=(a-c)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new te:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new rt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},as=class extends ni{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new te){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oa=class extends as{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+f)+(l-o)/f;u*=c,d*=c,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var bc=new I,Tc=new I,Ll=new Sh,Dl=new Sh,Nl=new Sh,Ba=class extends ni{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(Tc.subVectors(s[0],s[1]).add(s[0]),h=Tc);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=bc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(f),d),M=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(c),d);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),Ll.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,g,M,p),Dl.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,g,M,p),Nl.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,g,M,p)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),Dl.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),Nl.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return i.set(Ll.calc(l),Dl.calc(l),Nl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ec(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function hf(n,e){let t=1-n;return t*t*e}function cf(n,e){return 2*(1-n)*n*e}function uf(n,e){return n*n*e}function Us(n,e,t,i){return hf(n,e)+cf(n,t)+uf(n,i)}function df(n,e){let t=1-n;return t*t*t*e}function ff(n,e){let t=1-n;return 3*t*t*n*e}function pf(n,e){return 3*(1-n)*n*n*e}function mf(n,e){return n*n*n*e}function Fs(n,e,t,i,s){return df(n,e)+ff(n,t)+pf(n,i)+mf(n,s)}var sr=class extends ni{constructor(e=new te,t=new te,i=new te,s=new te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new te){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fs(e,s.x,r.x,a.x,o.x),Fs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends ni{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Fs(e,s.x,r.x,a.x,o.x),Fs(e,s.y,r.y,a.y,o.y),Fs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rr=class extends ni{constructor(e=new te,t=new te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends ni{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends ni{constructor(e=new te,t=new te,i=new te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new te){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Us(e,s.x,r.x,a.x),Us(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends ni{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Us(e,s.x,r.x,a.x),Us(e,s.y,r.y,a.y),Us(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new te){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Ec(o,l.x,h.x,c.x,f.x),Ec(o,l.y,h.y,c.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new te().fromArray(s))}return this}},kl=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:Ba,CubicBezierCurve:sr,CubicBezierCurve3:za,EllipseCurve:as,LineCurve:rr,LineCurve3:ka,QuadraticBezierCurve:ar,QuadraticBezierCurve3:Ga,SplineCurve:or}),Va=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new kl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},lr=class extends Va{constructor(e){super(),this.type="Path",this.currentPoint=new te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new rr(this.currentPoint.clone(),new te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ar(this.currentPoint.clone(),new te(e,t),new te(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new sr(this.currentPoint.clone(),new te(e,t),new te(i,s),new te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new or(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let h=new as(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mn=class extends lr{constructor(e){super(e),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new lr().fromJSON(s))}return this}};function gf(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Mu(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=wf(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let c=o,f=l;for(let u=t;u<s;u+=t){let d=n[u],g=n[u+1];d<o&&(o=d),g<l&&(l=g),d>c&&(c=d),g>f&&(f=g)}h=Math.max(c-o,f-l),h=h!==0?32767/h:0}return hr(r,a,t,o,l,h,0),a}function Mu(n,e,t,i,s){let r;if(s===Lf(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Ac(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Ac(a/i|0,n[a],n[a+1],r);return r&&os(r,r.next)&&(ur(r),r=r.next),r}function Sn(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(os(t,t.next)||xt(t.prev,t,t.next)===0)){if(ur(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function hr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ef(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,h=n.next;if(r?_f(n,i,s,r):yf(n)){e.push(l.i,n.i,h.i),ur(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=xf(Sn(n),e),hr(n,e,t,i,s,r,2)):a===2&&vf(n,e,t,i,s,r):hr(Sn(n),e,t,i,s,r,1);break}}}function yf(n){let e=n.prev,t=n,i=n.next;if(xt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,h=i.y,c=Math.min(s,r,a),f=Math.min(o,l,h),u=Math.max(s,r,a),d=Math.max(o,l,h),g=i.next;for(;g!==e;){if(g.x>=c&&g.x<=u&&g.y>=f&&g.y<=d&&Is(s,o,r,l,a,h,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _f(n,e,t,i){let s=n.prev,r=n,a=n.next;if(xt(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,f=r.y,u=a.y,d=Math.min(o,l,h),g=Math.min(c,f,u),M=Math.max(o,l,h),p=Math.max(c,f,u),m=Gl(d,g,e,t,i),v=Gl(M,p,e,t,i),b=n.prevZ,w=n.nextZ;for(;b&&b.z>=m&&w&&w.z<=v;){if(b.x>=d&&b.x<=M&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Is(o,c,l,f,h,u,b.x,b.y)&&xt(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=d&&w.x<=M&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&Is(o,c,l,f,h,u,w.x,w.y)&&xt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=M&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&Is(o,c,l,f,h,u,b.x,b.y)&&xt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=v;){if(w.x>=d&&w.x<=M&&w.y>=g&&w.y<=p&&w!==s&&w!==a&&Is(o,c,l,f,h,u,w.x,w.y)&&xt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function xf(n,e){let t=n;do{let i=t.prev,s=t.next.next;!os(i,s)&&bu(i,t,t.next,s)&&cr(i,s)&&cr(s,i)&&(e.push(i.i,t.i,s.i),ur(t),ur(t.next),t=n=s),t=t.next}while(t!==n);return Sn(t)}function vf(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cf(a,o)){let l=Tu(a,o);a=Sn(a,a.next),l=Sn(l,l.next),hr(a,e,t,i,s,r,0),hr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function wf(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,h=Mu(n,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(Rf(h))}s.sort(Mf);for(let r=0;r<s.length;r++)t=Sf(s[r],t);return t}function Mf(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Sf(n,e){let t=bf(n,e);if(!t)return e;let i=Tu(t,n);return Sn(i,i.next),Sn(t,t.next)}function bf(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(os(n,t))return t;do{if(os(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Su(s<h?i:r,s,l,h,s<h?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);cr(t,n)&&(f<c||f===c&&(t.x>a.x||t.x===a.x&&Tf(a,t)))&&(a=t,c=f)}t=t.next}while(t!==o);return a}function Tf(n,e){return xt(n.prev,n,e.prev)<0&&xt(e.next,n,n.next)<0}function Ef(n,e,t,i){let s=n;do s.z===0&&(s.z=Gl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Af(s)}function Af(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Gl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Rf(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Su(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Is(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Su(n,e,t,i,s,r,a,o)}function Cf(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Pf(n,e)&&(cr(n,e)&&cr(e,n)&&If(n,e)&&(xt(n.prev,n,e.prev)||xt(n,e.prev,e))||os(n,e)&&xt(n.prev,n,n.next)>0&&xt(e.prev,e,e.next)>0)}function xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function os(n,e){return n.x===e.x&&n.y===e.y}function bu(n,e,t,i){let s=ua(xt(n,e,t)),r=ua(xt(n,e,i)),a=ua(xt(t,i,n)),o=ua(xt(t,i,e));return!!(s!==r&&a!==o||s===0&&ca(n,t,e)||r===0&&ca(n,i,e)||a===0&&ca(t,n,i)||o===0&&ca(t,e,i))}function ca(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ua(n){return n>0?1:n<0?-1:0}function Pf(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&bu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function cr(n,e){return xt(n.prev,n,n.next)<0?xt(n,e,n.next)>=0&&xt(n,n.prev,e)>=0:xt(n,e,n.prev)<0||xt(n,n.next,e)<0}function If(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Tu(n,e){let t=Vl(n.i,n.x,n.y),i=Vl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ac(n,e,t,i){let s=Vl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lf(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Hl=class{static triangulate(e,t,i=2){return gf(e,t,i)}},Si=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Rc(e),Cc(i,e);let a=e.length;t.forEach(Rc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Cc(i,t[l]);let o=Hl.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rc(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var dr=class n extends Ut{constructor(e=new Mn([new te(.5,.5),new te(-.5,.5),new te(-.5,-.5),new te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Df,b,w=!1,A,E,y,S;if(m){b=m.getSpacedPoints(c),w=!0,u=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(c,Q),E=new I,y=new I,S=new I}u||(p=0,d=0,g=0,M=0);let U=o.extractPoints(h),R=U.shape,D=U.holes;if(!Si.isClockWise(R)){R=R.reverse();for(let Q=0,he=D.length;Q<he;Q++){let ae=D[Q];Si.isClockWise(ae)&&(D[Q]=ae.reverse())}}function H(Q){let ae=10000000000000001e-36,Me=Q[0];for(let ge=1;ge<=Q.length;ge++){let He=ge%Q.length,Ce=Q[He],$e=Ce.x-Me.x,je=Ce.y-Me.y,nt=$e*$e+je*je,N=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(Me.x),Math.abs(Me.y)),Mt=ae*N*N;if(nt<=Mt){Q.splice(He,1),ge--;continue}Me=Ce}}H(R),D.forEach(H);let P=D.length,k=R;for(let Q=0;Q<P;Q++){let he=D[Q];R=R.concat(he)}function W(Q,he,ae){return he||Be("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(he,ae)}let G=R.length;function ie(Q,he,ae){let Me,ge,He,Ce=Q.x-he.x,$e=Q.y-he.y,je=ae.x-Q.x,nt=ae.y-Q.y,N=Ce*Ce+$e*$e,Mt=Ce*nt-$e*je;if(Math.abs(Mt)>Number.EPSILON){let Je=Math.sqrt(N),ct=Math.sqrt(je*je+nt*nt),fe=he.x-$e/Je,vt=he.y+Ce/Je,Ne=ae.x-nt/ct,ze=ae.y+je/ct,T=((Ne-fe)*nt-(ze-vt)*je)/(Ce*nt-$e*je);Me=fe+Ce*T-Q.x,ge=vt+$e*T-Q.y;let _=Me*Me+ge*ge;if(_<=2)return new te(Me,ge);He=Math.sqrt(_/2)}else{let Je=!1;Ce>Number.EPSILON?je>Number.EPSILON&&(Je=!0):Ce<-Number.EPSILON?je<-Number.EPSILON&&(Je=!0):Math.sign($e)===Math.sign(nt)&&(Je=!0),Je?(Me=-$e,ge=Ce,He=Math.sqrt(N)):(Me=Ce,ge=$e,He=Math.sqrt(N/2))}return new te(Me/He,ge/He)}let X=[];for(let Q=0,he=k.length,ae=he-1,Me=Q+1;Q<he;Q++,ae++,Me++)ae===he&&(ae=0),Me===he&&(Me=0),X[Q]=ie(k[Q],k[ae],k[Me]);let j=[],ee,Se=X.concat();for(let Q=0,he=P;Q<he;Q++){let ae=D[Q];ee=[];for(let Me=0,ge=ae.length,He=ge-1,Ce=Me+1;Me<ge;Me++,He++,Ce++)He===ge&&(He=0),Ce===ge&&(Ce=0),ee[Me]=ie(ae[Me],ae[He],ae[Ce]);j.push(ee),Se=Se.concat(ee)}let Ue;if(p===0)Ue=Si.triangulateShape(k,D);else{let Q=[],he=[];for(let ae=0;ae<p;ae++){let Me=ae/p,ge=d*Math.cos(Me*Math.PI/2),He=g*Math.sin(Me*Math.PI/2)+M;for(let Ce=0,$e=k.length;Ce<$e;Ce++){let je=W(k[Ce],X[Ce],He);De(je.x,je.y,-ge),Me===0&&Q.push(je)}for(let Ce=0,$e=P;Ce<$e;Ce++){let je=D[Ce];ee=j[Ce];let nt=[];for(let N=0,Mt=je.length;N<Mt;N++){let Je=W(je[N],ee[N],He);De(Je.x,Je.y,-ge),Me===0&&nt.push(Je)}Me===0&&he.push(nt)}}Ue=Si.triangulateShape(Q,he)}let Y=Ue.length,ye=g+M;for(let Q=0;Q<G;Q++){let he=u?W(R[Q],Se[Q],ye):R[Q];w?(y.copy(A.normals[0]).multiplyScalar(he.x),E.copy(A.binormals[0]).multiplyScalar(he.y),S.copy(b[0]).add(y).add(E),De(S.x,S.y,S.z)):De(he.x,he.y,0)}for(let Q=1;Q<=c;Q++)for(let he=0;he<G;he++){let ae=u?W(R[he],Se[he],ye):R[he];w?(y.copy(A.normals[Q]).multiplyScalar(ae.x),E.copy(A.binormals[Q]).multiplyScalar(ae.y),S.copy(b[Q]).add(y).add(E),De(S.x,S.y,S.z)):De(ae.x,ae.y,f/c*Q)}for(let Q=p-1;Q>=0;Q--){let he=Q/p,ae=d*Math.cos(he*Math.PI/2),Me=g*Math.sin(he*Math.PI/2)+M;for(let ge=0,He=k.length;ge<He;ge++){let Ce=W(k[ge],X[ge],Me);De(Ce.x,Ce.y,f+ae)}for(let ge=0,He=D.length;ge<He;ge++){let Ce=D[ge];ee=j[ge];for(let $e=0,je=Ce.length;$e<je;$e++){let nt=W(Ce[$e],ee[$e],Me);w?De(nt.x,nt.y+b[c-1].y,b[c-1].x+ae):De(nt.x,nt.y,f+ae)}}}be(),Le();function be(){let Q=s.length/3;if(u){let he=0,ae=G*he;for(let Me=0;Me<Y;Me++){let ge=Ue[Me];mt(ge[2]+ae,ge[1]+ae,ge[0]+ae)}he=c+p*2,ae=G*he;for(let Me=0;Me<Y;Me++){let ge=Ue[Me];mt(ge[0]+ae,ge[1]+ae,ge[2]+ae)}}else{for(let he=0;he<Y;he++){let ae=Ue[he];mt(ae[2],ae[1],ae[0])}for(let he=0;he<Y;he++){let ae=Ue[he];mt(ae[0]+G*c,ae[1]+G*c,ae[2]+G*c)}}i.addGroup(Q,s.length/3-Q,0)}function Le(){let Q=s.length/3,he=0;_e(k,he),he+=k.length;for(let ae=0,Me=D.length;ae<Me;ae++){let ge=D[ae];_e(ge,he),he+=ge.length}i.addGroup(Q,s.length/3-Q,1)}function _e(Q,he){let ae=Q.length;for(;--ae>=0;){let Me=ae,ge=ae-1;ge<0&&(ge=Q.length-1);for(let He=0,Ce=c+p*2;He<Ce;He++){let $e=G*He,je=G*(He+1),nt=he+Me+$e,N=he+ge+$e,Mt=he+ge+je,Je=he+Me+je;Oe(nt,N,Mt,Je)}}}function De(Q,he,ae){l.push(Q),l.push(he),l.push(ae)}function mt(Q,he,ae){Ze(Q),Ze(he),Ze(ae);let Me=s.length/3,ge=v.generateTopUV(i,s,Me-3,Me-2,Me-1);Ke(ge[0]),Ke(ge[1]),Ke(ge[2])}function Oe(Q,he,ae,Me){Ze(Q),Ze(he),Ze(Me),Ze(he),Ze(ae),Ze(Me);let ge=s.length/3,He=v.generateSideWallUV(i,s,ge-6,ge-3,ge-2,ge-1);Ke(He[0]),Ke(He[1]),Ke(He[3]),Ke(He[1]),Ke(He[2]),Ke(He[3])}function Ze(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Ke(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Nf(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kl[s.type]().fromJSON(s)),new n(i,e.options)}},Df={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[s*3],c=e[s*3+1];return[new te(r,a),new te(o,l),new te(h,c)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],c=e[i*3+1],f=e[i*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],M=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new te(a,1-l),new te(h,1-f),new te(u,1-g),new te(M,1-m)]:[new te(o,1-l),new te(c,1-f),new te(d,1-g),new te(p,1-m)]}};function Nf(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fr=class n extends Fa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var bn=class n extends Ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,f=e/o,u=t/l,d=[],g=[],M=[],p=[];for(let m=0;m<c;m++){let v=m*u-a;for(let b=0;b<h;b++){let w=b*f-r;g.push(w,-v,0),M.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+h*m,w=v+h*(m+1),A=v+1+h*(m+1),E=v+1+h*m;d.push(b,w,E),d.push(w,A,E)}this.setIndex(d),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ls=class n extends Ut{constructor(e=new Mn([new te(0,.5),new te(-.5,-.5),new te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(r,3)),this.setAttribute("uv",new pt(a,2));function h(c){let f=s.length/3,u=c.extractPoints(t),d=u.shape,g=u.holes;Si.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];Si.isClockWise(v)===!0&&(g[p]=v.reverse())}let M=Si.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){let v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=M.length;p<m;p++){let v=M[p],b=v[0]+f,w=v[1]+f,A=v[2]+f;i.push(b,w,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Uf(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Uf(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function Cn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Pc(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gt(n){let e={};for(let t=0;t<n.length;t++){let i=Cn(n[t]);for(let s in i)e[s]=i[s]}return e}function Pc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ff(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Eu={clone:Cn,merge:Gt},Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ei=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cn(e.uniforms),this.uniformsGroups=Ff(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(s.value);break;case"v2":this.uniforms[i].value=new te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends Ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},si=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wa=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yn(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function da(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var an=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends an{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bl:r=e,o=2*t-i;break;case zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bl:a=e,l=2*i-t;break;case zl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),M=g*g,p=M*g,m=-u*p+2*u*M-u*g,v=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*g+1,b=(-1-d)*p+(1.5+d)*M+.5*g,w=d*p-d*M;for(let A=0;A!==o;++A)r[A]=m*a[c+A]+v*a[h+A]+b*a[l+A]+w*a[f+A];return r}},Ya=class extends an{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(s-t),f=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*f+a[l+u]*c;return r}},Za=class extends an{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends an{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this.inTangents,f=this.outTangents;if(!c||!f){let g=(i-t)/(s-t),M=1-g;for(let p=0;p!==o;++p)r[p]=a[h+p]*M+a[l+p]*g;return r}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let M=a[h+g],p=a[l+g],m=d*u+g*2,v=f[m],b=f[m+1],w=e*u+g*2,A=c[w],E=c[w+1],y=kf(i,t,v,A,s);r[g]=Au(y,M,b,E,p)}return r}};function Au(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function zf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function kf(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Au(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=zf(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yn(t,this.TimeBufferType),this.values=Yn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yn(e.times,Array),values:Yn(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),da(e.settings)&&(i.settings={inTangents:Yn(e.settings.inTangents,Array),outTangents:Yn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case ma:t=this.InterpolantFactoryMethodSmooth;break;case Fl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Fe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;da(this.settings)&&(Ic(this.settings.inTangents,e),Ic(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;da(this.settings)&&(Lc(this.settings.inTangents,e),Lc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ad(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Be("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ma,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let M=t[f+g];if(M!==t[u+g]||M!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ic(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lc(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Ea;var on=class extends ri{constructor(e,t,i){super(e,t,i)}};on.prototype.ValueTypeName="bool";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=Os;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};Ka.prototype.ValueTypeName="color";var $a=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};$a.prototype.ValueTypeName="number";var ja=class extends an{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)ti.slerpFlat(r,0,a,h-o,a,h,l);return r}},pr=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var ln=class extends ri{constructor(e,t,i){super(e,t,i)}};ln.prototype.ValueTypeName="string";ln.prototype.ValueBufferType=Array;ln.prototype.DefaultInterpolation=Os;ln.prototype.InterpolantFactoryMethodLinear=void 0;ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends ri{constructor(e,t,i,s){super(e,t,i,s)}};Qa.prototype.ValueTypeName="vector";var eo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],g=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ru=new eo,to=class{constructor(e){this.manager=e!==void 0?e:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},gr=class extends mr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ul=new rt,Dc=new I,Nc=new I,io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rn,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dc),Nc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ul,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===jn||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(Ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fa=new I,pa=new ti,wi=new I,yr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fa,pa,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(fa,pa,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nn=new I,Uc=new te,Fc=new te,Wt=class extends yr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nn.x,nn.y).multiplyScalar(-e/nn.z),nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nn.x,nn.y).multiplyScalar(-e/nn.z)}getViewSize(e,t){return this.getViewBounds(e,Uc,Fc),t.subVectors(Fc,Uc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _r=class extends yr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wl=class extends io{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Wl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zn=-90,Jn=1,hs=class extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Zn,Jn,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Zn,Jn,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Zn,Jn,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Zn,Jn,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Zn,Jn,e,t);l.layers=this.layers,this.add(l);let h=new Wt(Zn,Jn,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jn)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(f,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},no=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",Gf=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",Vf="[^"+Th.replace("\\.","")+"]",Hf=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Wf=/(WCOD+)?/.source.replace("WCOD",Vf),Xf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),qf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Yf=new RegExp("^"+Hf+Wf+Xf+qf+"$"),Zf=["material","materials","bones","map"],Xl=class{constructor(e,t,i){let s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gf,"")}static parseTrackName(e){let t=Yf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Xl;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o2=new Float32Array(1);var Oc=new rt,vr=class{constructor(e,t,i=0,s=1/0){this.ray=new sn(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Oc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Oc),this}intersectObject(e,t=!0,i=[]){return ql(e,this,i,t),i.sort(Bc),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ql(e[s],this,i,t);return i.sort(Bc),i}};function Bc(n,e){return n.distance-e.distance}function ql(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ql(r[a],e,t,!0)}}var cs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};var wr=class extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ah(n,e,t,i){let s=Jf(i);switch(t){case dh:return n*e;case uo:return n*e/s.components*s.byteLength;case fo:return n*e/s.components*s.byteLength;case dn:return n*e*2/s.components*s.byteLength;case po:return n*e*2/s.components*s.byteLength;case fh:return n*e*3/s.components*s.byteLength;case xi:return n*e*4/s.components*s.byteLength;case mo:return n*e*4/s.components*s.byteLength;case Tr:case Er:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ar:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:case xo:return Math.max(n,16)*Math.max(e,8)/4;case go:case _o:return Math.max(n,8)*Math.max(e,8)/2;case vo:case wo:case So:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mo:case Cr:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Po:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Do:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ko:case Go:case Vo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ho:case Wo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pr:case Xo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jf(n){switch(n){case Kt:case lh:return{byteLength:1,components:1};case ps:case hh:case _i:return{byteLength:2,components:1};case ho:case co:return{byteLength:2,components:4};case yi:case lo:case ui:return{byteLength:4,components:1};case ch:case uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ku(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $f(n){let e=new WeakMap;function t(o,l){let h=o.array,c=o.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,h,c),o.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,h){let c=l.array,f=l.updateRanges;if(n.bindBuffer(h,o),f.length===0)n.bufferSubData(h,0,c);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],M=f[d];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++u,f[u]=M)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let M=f[d];n.bufferSubData(h,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,Jp=`uniform sampler2D dfgLUT;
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
}`,Kp=`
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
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
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform float backgroundBlurriness;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,r1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define MATCAP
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
}`,g1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,x1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,b1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,R1=`uniform vec3 color;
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
}`,C1=`uniform float rotation;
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
}`,P1=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:jf,alphahash_pars_fragment:Qf,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:ip,alphatest_pars_fragment:np,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:hp,bsdfs:cp,iridescence_fragment:up,bumpmap_pars_fragment:dp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:yp,color_pars_fragment:_p,color_pars_vertex:xp,color_vertex:vp,common:wp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:bp,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ep,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Hp,envmap_vertex:Dp,fog_vertex:Np,fog_pars_vertex:Up,fog_fragment:Fp,fog_pars_fragment:Op,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:zp,lights_lambert_fragment:kp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Vp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Zp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Kp,lights_fragment_maps:$p,lights_fragment_end:jp,lightprobes_pars_fragment:Qp,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:nm,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:lm,metalnessmap_pars_fragment:hm,morphinstance_vertex:cm,morphcolor_vertex:um,morphnormal_vertex:dm,morphtarget_pars_vertex:fm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:ym,normal_pars_vertex:_m,normal_vertex:xm,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:bm,opaque_fragment:Tm,packing:Em,premultiplied_alpha_fragment:Am,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Pm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Nm,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:km,specularmap_fragment:Gm,specularmap_pars_fragment:Vm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:Km,background_vert:$m,background_frag:jm,backgroundCube_vert:Qm,backgroundCube_frag:e1,cube_vert:t1,cube_frag:i1,depth_vert:n1,depth_frag:s1,distance_vert:r1,distance_frag:a1,equirect_vert:o1,equirect_frag:l1,linedashed_vert:h1,linedashed_frag:c1,meshbasic_vert:u1,meshbasic_frag:d1,meshlambert_vert:f1,meshlambert_frag:p1,meshmatcap_vert:m1,meshmatcap_frag:g1,meshnormal_vert:y1,meshnormal_frag:_1,meshphong_vert:x1,meshphong_frag:v1,meshphysical_vert:w1,meshphysical_frag:M1,meshtoon_vert:S1,meshtoon_frag:b1,points_vert:T1,points_frag:E1,shadow_vert:A1,shadow_frag:R1,sprite_vert:C1,sprite_frag:P1},ve={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Ci={basic:{uniforms:Gt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Gt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Gt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Gt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Gt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Gt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Gt([ve.points,ve.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Gt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Gt([ve.common,ve.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Gt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Gt([ve.sprite,ve.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Gt([ve.common,ve.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Gt([ve.lights,ve.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ci.physical={uniforms:Gt([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Zo={r:0,b:0,g:0},I1=new rt,$u=new ke;$u.set(-1,0,0,0,1,0,0,0,1);function L1(n,e,t,i,s,r){let a=new Ge(0),o=s===!0?0:1,l,h,c=null,f=0,u=null;function d(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let w=v.backgroundBlurriness>0;b=e.get(b,w)}return b}function g(v){let b=!1,w=d(v);w===null?p(a,o):w&&w.isColor&&(p(w,1),b=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(v,b){let w=d(b);w&&w.isCubeTexture?(h===void 0&&(h=new wt(new Wi(1,1,1),new Ei({name:"BackgroundCubeMaterial",uniforms:Cn(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=w,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(b.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply($u),h.material.toneMapped=tt.getTransfer(w.colorSpace)!==ot,(c!==w||f!==w.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,c=w,f=w.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new wt(new bn(2,2),new Ei({name:"BackgroundMaterial",uniforms:Cn(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=tt.getTransfer(w.colorSpace)!==ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(c!==w||f!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=w,f=w.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB(Zo,bh(n)),t.buffers.color.setClear(Zo.r,Zo.g,Zo.b,b,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:g,addToRenderList:M,dispose:m}}function D1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,F,H,P,k){let W=!1,G=f(D,P,H,F);r!==G&&(r=G,h(r.object)),W=d(D,P,H,k),W&&g(D,P,H,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,w(D,F,H,P),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function h(D){return n.bindVertexArray(D)}function c(D){return n.deleteVertexArray(D)}function f(D,F,H,P){let k=P.wireframe===!0,W=i[F.id];W===void 0&&(W={},i[F.id]=W);let G=D.isInstancedMesh===!0?D.id:0,ie=W[G];ie===void 0&&(ie={},W[G]=ie);let X=ie[H.id];X===void 0&&(X={},ie[H.id]=X);let j=X[k];return j===void 0&&(j=u(l()),X[k]=j),j}function u(D){let F=[],H=[],P=[];for(let k=0;k<t;k++)F[k]=0,H[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:P,object:D,attributes:{},index:null}}function d(D,F,H,P){let k=r.attributes,W=F.attributes,G=0,ie=H.getAttributes();for(let X in ie)if(ie[X].location>=0){let ee=k[X],Se=W[X];if(Se===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Se=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Se=D.instanceColor)),ee===void 0||ee.attribute!==Se||Se&&ee.data!==Se.data)return!0;G++}return r.attributesNum!==G||r.index!==P}function g(D,F,H,P){let k={},W=F.attributes,G=0,ie=H.getAttributes();for(let X in ie)if(ie[X].location>=0){let ee=W[X];ee===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor));let Se={};Se.attribute=ee,ee&&ee.data&&(Se.data=ee.data),k[X]=Se,G++}r.attributes=k,r.attributesNum=G,r.index=P}function M(){let D=r.newAttributes;for(let F=0,H=D.length;F<H;F++)D[F]=0}function p(D){m(D,0)}function m(D,F){let H=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;H[D]=1,P[D]===0&&(n.enableVertexAttribArray(D),P[D]=1),k[D]!==F&&(n.vertexAttribDivisor(D,F),k[D]=F)}function v(){let D=r.newAttributes,F=r.enabledAttributes;for(let H=0,P=F.length;H<P;H++)F[H]!==D[H]&&(n.disableVertexAttribArray(H),F[H]=0)}function b(D,F,H,P,k,W,G){G===!0?n.vertexAttribIPointer(D,F,H,k,W):n.vertexAttribPointer(D,F,H,P,k,W)}function w(D,F,H,P){M();let k=P.attributes,W=H.getAttributes(),G=F.defaultAttributeValues;for(let ie in W){let X=W[ie];if(X.location>=0){let j=k[ie];if(j===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let ee=j.normalized,Se=j.itemSize,Ue=e.get(j);if(Ue===void 0)continue;let Y=Ue.buffer,ye=Ue.type,be=Ue.bytesPerElement,Le=ye===n.INT||ye===n.UNSIGNED_INT||j.gpuType===lo;if(j.isInterleavedBufferAttribute){let _e=j.data,De=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,mt=j.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Oe=0;Oe<X.locationSize;Oe++)m(X.location+Oe,_e.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Oe=0;Oe<X.locationSize;Oe++)p(X.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Oe=0;Oe<X.locationSize;Oe++)b(X.location+Oe,Se/X.locationSize,ye,ee,De*be,(mt+Se/X.locationSize*Oe)*be,Le)}else{if(j.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e,j.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let _e=0;_e<X.locationSize;_e++)p(X.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let _e=0;_e<X.locationSize;_e++)b(X.location+_e,Se/X.locationSize,ye,ee,Se*be,Se/X.locationSize*_e*be,Le)}}else if(G!==void 0){let ee=G[ie];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(X.location,ee);break;case 3:n.vertexAttrib3fv(X.location,ee);break;case 4:n.vertexAttrib4fv(X.location,ee);break;default:n.vertexAttrib1fv(X.location,ee)}}}}v()}function A(){U();for(let D in i){let F=i[D];for(let H in F){let P=F[H];for(let k in P){let W=P[k];for(let G in W)c(W[G].object),delete W[G];delete P[k]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let H in F){let P=F[H];for(let k in P){let W=P[k];for(let G in W)c(W[G].object),delete W[G];delete P[k]}}delete i[D.id]}function y(D){for(let F in i){let H=i[F];for(let P in H){let k=H[P];if(k[D.id]===void 0)continue;let W=k[D.id];for(let G in W)c(W[G].object),delete W[G];delete k[D.id]}}}function S(D){for(let F in i){let H=i[F],P=D.isInstancedMesh===!0?D.id:0,k=H[P];if(k!==void 0){for(let W in k){let G=k[W];for(let ie in G)c(G[ie].object),delete G[ie];delete k[W]}delete H[P],Object.keys(H).length===0&&delete i[F]}}}function U(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function N1(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,c){c!==0&&(n.drawArraysInstanced(i,l,h,c),t.update(h,i,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==xi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Kt&&y!==ui&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(Fe("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:w,maxSamples:A,samples:E}}function F1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ei,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=c(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,M=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?c(null):h();else{let v=r?0:i,b=v*4,w=m.clippingState||null;l.value=w,w=c(g,u,b,d);for(let A=0;A!==b;++A)w[A]=t[A];m.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,u,d,g){let M=f!==null?f.length:0,p=null;if(M!==0){if(p=l.value,g!==!0||p===null){let m=d+M*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,w=d;b!==M;++b,w+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var Dr=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wi(5,5,5),r=new Ei({name:"CubemapFromEquirect",uniforms:Cn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Tn});r.uniforms.tEquirect.value=t;let a=new wt(s,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Xt),new hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Cu=256,O1=3,B1=20,ju=256,Qu=16,z1=3,k1=new I,G1=new Ge,Ko=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hs(1,10,null),this._boxMesh=new wt(new Wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=k1}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(G1));let p=new hs(i,s,c);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=M,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cu,vh(e))}_fromTexture(e,t){e.mapping===An||e.mapping===fs?this._setSize(e.image.length===0?Cu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Pu(e,!1,!1),i=Math.log2(e)-O1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===An||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Iu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V1(),this._integrationMaterial=H1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qu);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-z1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ju*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Pu(n,e,t){return new Dr(n,{minFilter:Xi,generateMipmaps:e,type:_i,colorSpace:Bs,depthBuffer:t})}function Nr(n,e,t){return new Ei({name:n,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Yt,blending:Tn,depthTest:!1,depthWrite:!1})}function V1(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ju}u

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
	`)}function H1(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qu}},`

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
	`)}function W1(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B1}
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
	`)}function Iu(){return Nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lu(){return Nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function X1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ro||d===ao)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new Dr(g.height);return M.fromEquirectangularTexture(n,u),e.set(u,M),u.addEventListener("dispose",h),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===ro||d===ao,M=d===An||d===fs;if(g||M){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ko(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new Ko(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function o(u,d){return d===ro?u.mapping=An:d===ao&&(u.mapping=fs),u}function l(u){let d=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&d++;return d===g}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function q1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ls("WebGLRenderer: "+i+" extension not supported."),s}}}function Y1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function c(g){let M=g.attributes;for(let p in M)e.update(M[p],n.ARRAY_BUFFER)}function f(g){let M=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=M!==null?M.array.length:p.array.length/3-1,b=p.count>=65535?qs:Xs,w=new b(Math.ceil(v/3)*6,1),A=w.array;if(M!==null){let y=M.array;m=M.version;for(let S=0,U=0;S<v;S+=3){let R=y[S+0],D=y[S+1],F=y[S+2];A[U++]=R,A[U++]=D,A[U++]=D,A[U++]=F,A[U++]=F,A[U++]=R}}else{m=p.version;for(let y=0,S=0;y<v;y+=3){let U=y+0,R=y+1,D=y+2;A[S++]=U,A[S++]=R,A[S++]=R,A[S++]=D,A[S++]=D,A[S++]=U}}w.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,w)}function u(g){let M=r.get(g);if(M){let p=g.index;p!==null&&M.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:h,update:c,getWireframeAttribute:u,dispose:d}}function Z1(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function h(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function c(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let M=0;for(let p=0;p<d;p++)M+=u[p];t.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function J1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function K1(n,e,t){let i=new WeakMap,s=new yt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==f){let U=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),M===!0&&(b=3);let w=o.attributes.position.count*b,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let E=new Float32Array(w*A*4*f),y=new Vs(E,w,A,f);y.type=ui,y.needsUpdate=!0;let S=b*4;for(let R=0;R<f;R++){let D=p[R],F=m[R],H=v[R],P=w*A*4*R;for(let k=0;k<D.count;k++){let W=k*S;d===!0&&(s.fromBufferAttribute(D,k),E[P+W+0]=s.x,E[P+W+1]=s.y,E[P+W+2]=s.z,E[P+W+3]=0),g===!0&&(s.fromBufferAttribute(F,k),E[P+W+4]=s.x,E[P+W+5]=s.y,E[P+W+6]=s.z,E[P+W+7]=0),M===!0&&(s.fromBufferAttribute(H,k),E[P+W+8]=s.x,E[P+W+9]=s.y,E[P+W+10]=s.z,E[P+W+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:y,size:new te(w,A)},i.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let M=0;M<h.length;M++)d+=h[M];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function $1(n,e,t,i,s){let r=new WeakMap;function a(h){let c=s.render.frame,f=h.geometry,u=e.get(h,f);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}var j1={[th]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[Sr]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function Q1(n,e,t,i,s,r){let a=new ii(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Ut;c.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new pt([0,2,0,0,2,0],2));let f=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new wt(c,f),d=new _r(-1,1,1,-1,0,1),g=null,M=null,p=!1,m,v=null,b=[],w=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),l!==null&&l.setSize(A,E);for(let y=0;y<b.length;y++){let S=b[y];S.setSize&&S.setSize(A,E)}},this.setEffects=function(A){b=A,w=b.length>0&&b[0].isRenderPass===!0;let E=a.width,y=a.height;b.length>0&&o===null&&(o=new ii(E,y,{type:_i,depthBuffer:!1,stencilBuffer:!1}),l=new ii(E,y,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(U=>U.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&h===null&&(h=new Hi(E,y),r===!0&&(h.format=qi,h.type=Rn)),a.dispose(),a.depthTexture=S?h:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let U=0;U<b.length;U++){let R=b[U];R.setSize&&R.setSize(E,y),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(h)}},this.begin=function(A,E){if(p||A.toneMapping===Ai&&b.length===0)return!1;if(v=E,E!==null){let y=E.width,S=E.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return w===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Ai,!0},this.hasRenderPass=function(){return w},this.end=function(A,E){A.toneMapping=m,p=!0;let y=a,S=o;for(let U=0;U<b.length;U++){let R=b[U];R.enabled!==!1&&(R.render(A,S,y,E),R.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(g!==A.outputColorSpace||M!==A.toneMapping){g=A.outputColorSpace,M=A.toneMapping,f.defines={},tt.getTransfer(g)===ot&&(f.defines.SRGB_TRANSFER="");let U=j1[M];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,A.setRenderTarget(v),A.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var ed=new qt,td=new Hi(1,1),id=new tr(1),nd=new Vs,sd=new Ca,rd=new Qs,Du=[],Nu=[],Uu=new Float32Array(16),Fu=new Float32Array(9),Ou=new Float32Array(4);function ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function jo(n,e){let t=Nu[e];t===void 0&&(t=new Int32Array(e),Nu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function e0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function t0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function n0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function s0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;Ou.set(i),n.uniformMatrix2fv(this.addr,!1,Ou),At(t,i)}}function r0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;Fu.set(i),n.uniformMatrix3fv(this.addr,!1,Fu),At(t,i)}}function a0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;Uu.set(i),n.uniformMatrix4fv(this.addr,!1,Uu),At(t,i)}}function o0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function l0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function h0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function c0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function u0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function d0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function f0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function p0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function Qo(n){return n.version===0&&(n.compareFunction=gh,n.needsUpdate=!0),n}function m0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Qo(td):r=ed,t.setTexture2D(e||r,s)}function g0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||sd,s)}function y0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Qo(id):r=rd,t.setTextureCube(e||r,s)}function _0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nd,s)}function x0(n){switch(n){case 5126:return e0;case 35664:return t0;case 35665:return i0;case 35666:return n0;case 35674:return s0;case 35675:return r0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return h0;case 35669:case 35673:return c0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return _0}}function v0(n,e){n.uniform1fv(this.addr,e)}function w0(n,e){let t=ys(e,this.size,2);n.uniform2fv(this.addr,t)}function M0(n,e){let t=ys(e,this.size,3);n.uniform3fv(this.addr,t)}function S0(n,e){let t=ys(e,this.size,4);n.uniform4fv(this.addr,t)}function b0(n,e){let t=ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function T0(n,e){let t=ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function E0(n,e){let t=ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function A0(n,e){n.uniform1iv(this.addr,e)}function R0(n,e){n.uniform2iv(this.addr,e)}function C0(n,e){n.uniform3iv(this.addr,e)}function P0(n,e){n.uniform4iv(this.addr,e)}function I0(n,e){n.uniform1uiv(this.addr,e)}function L0(n,e){n.uniform2uiv(this.addr,e)}function D0(n,e){n.uniform3uiv(this.addr,e)}function N0(n,e){n.uniform4uiv(this.addr,e)}function U0(n,e,t){let i=this.cache,s=e.length,r=jo(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Qo(td):a=ed;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function F0(n,e,t){let i=this.cache,s=e.length,r=jo(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sd,r[a])}function O0(n,e,t){let i=this.cache,s=e.length,r=jo(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Qo(id):a=rd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function B0(n,e,t){let i=this.cache,s=e.length,r=jo(t,s);Et(i,r)||(n.uniform1iv(this.addr,r),At(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nd,r[a])}function z0(n){switch(n){case 5126:return v0;case 35664:return w0;case 35665:return M0;case 35666:return S0;case 35674:return b0;case 35675:return T0;case 35676:return E0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}var Ph=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x0(t.type)}},Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},Lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Rh=/(\w+)(\])?(\[|\.)?/g;function Bu(n,e){n.seq.push(e),n.map[e.id]=e}function k0(n,e,t){let i=n.name,s=i.length;for(Rh.lastIndex=0;;){let r=Rh.exec(i),a=Rh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Bu(t,h===void 0?new Ph(o,n,e):new Ih(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Lh(o),Bu(t,f)),t=f}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);k0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function zu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var G0=37297,V0=0;function H0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ku=new ke;function W0(n){tt._getMatrix(ku,tt.workingColorSpace,n);let e=`mat3( ${ku.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case zs:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+H0(n.getShaderSource(e),o)}else return r}function X0(n,e){let t=W0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q0={[th]:"Linear",[ih]:"Reinhard",[nh]:"Cineon",[Sr]:"ACESFilmic",[rh]:"AgX",[ah]:"Neutral",[sh]:"Custom"};function Y0(n,e){let t=q0[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new I;function Z0(){tt.getLuminanceCoefficients(Jo);let n=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function K0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Lr(n){return n!==""}function Vu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(n){return n.replace(j0,Q0)}function Q0(n,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dh(t)}var e3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(n){return n.replace(e3,t3)}function t3(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var i3={[Mr]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function n3(n){return i3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s3={[fs]:"ENVMAP_MODE_REFRACTION"};function r3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":s3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var a3={[eh]:"ENVMAP_BLENDING_MULTIPLY",[ru]:"ENVMAP_BLENDING_MIX",[au]:"ENVMAP_BLENDING_ADD"};function o3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":a3[n.combine]||"ENVMAP_BLENDING_NONE"}function l3(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=n3(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=r3(t),f=o3(t),u=J0(t),d=K0(r),g=s.createProgram(),M,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Lr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Lr).join(`
`),p.length>0&&(p+=`
`)):(M=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),p=[Xu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Ai?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,X0("linearToOutputTexel",t.outputColorSpace),Z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Dh(a),a=Vu(a,t),a=Hu(a,t),o=Dh(o),o=Vu(o,t),o=Hu(o,t),a=Wu(a),o=Wu(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+M+a,b=m+p+o,w=zu(s,s.VERTEX_SHADER,v),A=zu(s,s.FRAGMENT_SHADER,b);s.attachShader(g,w),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(w)||"",H=s.getShaderInfoLog(A)||"",P=D.trim(),k=F.trim(),W=H.trim(),G=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,A);else{let X=Gu(s,w,"vertex"),j=Gu(s,A,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+X+`
`+j)}else P!==""?Fe("WebGLProgram: Program Info Log:",P):(k===""||W==="")&&(ie=!1);ie&&(R.diagnostics={runnable:G,programLog:P,vertexShader:{log:k,prefix:M},fragmentShader:{log:W,prefix:p}})}s.deleteShader(w),s.deleteShader(A),y=new gs(s,g),S=$0(s,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,G0)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}var h3=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uh(e),t.set(e,i)),i}},Uh=class{constructor(e){this.id=h3++,this.code=e,this.usedTimes=0}};function c3(n){return n===dn||n===Cr||n===Pr}function u3(n,e,t,i,s,r){let a=new is,o=new Nh,l=new Set,h=[],c=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,U,R,D,F){let H=R.fog,P=D.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||k,W),ie=u[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&Fe("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ee=j!==void 0?j.length:0,Se=0;P.morphAttributes.position!==void 0&&(Se=1),P.morphAttributes.normal!==void 0&&(Se=2),P.morphAttributes.color!==void 0&&(Se=3);let Ue,Y,ye,be;if(ie){let xe=Ci[ie];Ue=xe.vertexShader,Y=xe.fragmentShader}else{Ue=y.vertexShader,Y=y.fragmentShader;let xe=o.getVertexShaderStage(y),lt=o.getFragmentShaderStage(y);o.update(y,xe,lt),ye=xe.id,be=lt.id}let Le=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),De=D.isInstancedMesh===!0,mt=D.isBatchedMesh===!0,Oe=!!y.map,Ze=!!y.matcap,Ke=!!G,Q=Ke&&G.isPMREMTexture===!0,he=!!y.aoMap,ae=!!y.lightMap,Me=!!y.bumpMap&&y.wireframe===!1,ge=!!y.normalMap,He=!!y.displacementMap,Ce=!!y.emissiveMap,$e=!!y.metalnessMap,je=!!y.roughnessMap,nt=y.anisotropy>0,N=y.clearcoat>0,Mt=y.diffuseRoughness>0,Je=y.dispersion>0,ct=y.retroreflectivity>0,fe=y.iridescence>0,vt=y.sheen>0,Ne=y.transmission>0,ze=nt&&!!y.anisotropyMap,T=N&&!!y.clearcoatMap,_=N&&!!y.clearcoatNormalMap,B=N&&!!y.clearcoatRoughnessMap,ne=Mt&&!!y.diffuseRoughnessMap,$=fe&&!!y.iridescenceMap,oe=fe&&!!y.iridescenceThicknessMap,pe=vt&&!!y.sheenColorMap,Z=vt&&!!y.sheenRoughnessMap,J=!!y.specularMap,ce=!!y.specularColorMap,C=!!y.specularIntensityMap,K=Ne&&!!y.transmissionMap,q=Ne&&!!y.thicknessMap,ue=!!y.gradientMap,re=!!y.alphaMap,le=y.alphaTest>0,Pe=!!y.alphaHash,Xe=!!y.extensions,se=Ai;y.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(se=n.toneMapping);let Ie=Q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,We={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:Ue,fragmentShader:Y,defines:y.defines,customVertexShaderID:ye,customFragmentShaderID:be,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:mt,batchingColor:mt&&D._colorsTexture!==null,instancing:De,instancingColor:De&&D.instanceColor!==null,instancingMorph:De&&D.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Oe,matcap:Ze,envMap:Ke,envMapMode:Ke&&G.mapping,envMapPMREM:Q,envMapMaxLod:Q?Ie.length-1:null,envMapSize:Q?Ie[0].width:null,aoMap:he,lightMap:ae,bumpMap:Me,normalMap:ge,displacementMap:He,emissiveMap:Ce,normalMapObjectSpace:ge&&y.normalMapType===hu,normalMapTangentSpace:ge&&y.normalMapType===qo,packedNormalMap:ge&&y.normalMapType===qo&&c3(y.normalMap.format),metalnessMap:$e,roughnessMap:je,anisotropy:nt,anisotropyMap:ze,clearcoat:N,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:B,diffuseRoughness:Mt,diffuseRoughnessMap:ne,dispersion:Je,retroreflection:ct,iridescence:fe,iridescenceMap:$,iridescenceThicknessMap:oe,sheen:vt,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ce,specularIntensityMap:C,transmission:Ne,transmissionMap:K,thicknessMap:q,gradientMap:ue,opaque:y.transparent===!1&&y.blending===ds&&y.alphaToCoverage===!1,alphaMap:re,alphaTest:le,alphaHash:Pe,combine:y.combine,mapUv:Oe&&d(y.map.channel),aoMapUv:he&&d(y.aoMap.channel),lightMapUv:ae&&d(y.lightMap.channel),bumpMapUv:Me&&d(y.bumpMap.channel),normalMapUv:ge&&d(y.normalMap.channel),displacementMapUv:He&&d(y.displacementMap.channel),emissiveMapUv:Ce&&d(y.emissiveMap.channel),metalnessMapUv:$e&&d(y.metalnessMap.channel),roughnessMapUv:je&&d(y.roughnessMap.channel),anisotropyMapUv:ze&&d(y.anisotropyMap.channel),clearcoatMapUv:T&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(y.sheenRoughnessMap.channel),specularMapUv:J&&d(y.specularMap.channel),specularColorMapUv:ce&&d(y.specularColorMap.channel),specularIntensityMapUv:C&&d(y.specularIntensityMap.channel),transmissionMapUv:K&&d(y.transmissionMap.channel),thicknessMapUv:q&&d(y.thicknessMap.channel),alphaMapUv:re&&d(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ge||nt),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Oe||re),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&ge===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:Oe&&y.map.isVideoTexture===!0&&tt.getTransfer(y.map.colorSpace)===ot,decodeVideoTextureEmissive:Ce&&y.emissiveMap.isVideoTexture===!0&&tt.getTransfer(y.emissiveMap.colorSpace)===ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ai,flipSided:y.side===Yt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&y.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function M(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)S.push(U),S.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(p(S,y),m(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function p(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function m(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=u[y.type],U;if(S){let R=Ci[S];U=Eu.clone(R.uniforms)}else U=y.uniforms;return U}function b(y,S){let U=c.get(S);return U!==void 0?++U.usedTimes:(U=new l3(n,S,y,s),h.push(U),c.set(S,U)),U}function w(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),c.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:v,acquireProgram:b,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:E}}function d3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function f3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,M,p,m){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:m},n[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=g,v.materialVariant=a(u),v.groupOrder=M,v.renderOrder=u.renderOrder,v.z=p,v.group=m),e++,v}function l(u,d,g,M,p,m,v){v.reversedDepth===!0&&(p=-p);let b=o(u,d,g,M,p,m);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function h(u,d,g,M,p,m){let v=o(u,d,g,M,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function c(u,d){t.length>1&&t.sort(u||f3),i.length>1&&i.sort(d||qu),s.length>1&&s.sort(d||qu)}function f(){for(let u=e,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:f,sort:c}}function p3(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Yu,n.set(i,[a])):s>=r.length?(a=new Yu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function m3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ge};break;case"SpotLight":t={position:new I,direction:new I,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function g3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var y3=0;function _3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function x3(n){let e=new m3,t=g3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let s=new I,r=new rt,a=new rt;function o(h){let c=0,f=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let d=0,g=0,M=0,p=0,m=0,v=0,b=0,w=0,A=0,E=0,y=0,S=0,U=0,R=0;h.sort(_3);for(let F=0,H=h.length;F<H;F++){let P=h[F],k=P.color,W=P.intensity,G=P.distance,ie=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===dn?ie=P.shadow.map.texture:ie=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=k.r*W,f+=k.g*W,u+=k.b*W;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],W);R++}else if(P.isSunLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,ee=t.get(P);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[g]=ee,i.sunShadowMap[g]=ie;let Se=j.getViewportCount();for(let Ue=0;Ue<Se;Ue++)i.sunShadowMatrix[M+Ue]=j.getMatrix(Ue),i.sunShadowCascade[M+Ue]=j._cascadeData[Ue];M+=Se,g++}i.sun[d]=X,d++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,ee=t.get(P);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,i.directionalShadow[p]=ee,i.directionalShadowMap[p]=ie,i.directionalShadowMatrix[p]=P.shadow.matrix,A++}i.directional[p]=X,p++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(k).multiplyScalar(W),X.distance=G,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[v]=X;let j=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,j.updateMatrices(P),P.castShadow&&U++),i.spotLightMatrix[v]=j.matrix,P.castShadow){let ee=t.get(P);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,i.spotShadow[v]=ee,i.spotShadowMap[v]=ie,y++}v++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(k).multiplyScalar(W),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=X,b++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let j=P.shadow,ee=t.get(P);ee.shadowIntensity=j.intensity,ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,ee.shadowCameraNear=j.camera.near,ee.shadowCameraFar=j.camera.far,i.pointShadow[m]=ee,i.pointShadowMap[m]=ie,i.pointShadowMatrix[m]=P.shadow.matrix,E++}i.point[m]=X,m++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(W),X.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[w]=X,w++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=u;let D=i.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==b||D.hemiLength!==w||D.numSunShadows!==g||D.numDirectionalShadows!==A||D.numPointShadows!==E||D.numSpotShadows!==y||D.numSpotMaps!==S||D.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=b,i.point.length=m,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-U,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=R,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=b,D.hemiLength=w,D.numSunShadows=g,D.numDirectionalShadows=A,D.numPointShadows=E,D.numSpotShadows=y,D.numSpotMaps=S,D.numLightProbes=R,i.version=y3++)}function l(h,c){let f=0,u=0,d=0,g=0,M=0,p=0,m=c.matrixWorldInverse;for(let v=0,b=h.length;v<b;v++){let w=h[v];if(w.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),f++}else if(w.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(w.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let A=i.rectArea[M];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Zu(n){let e=new x3(n),t=[],i=[],s=[];function r(f){c.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function h(f){e.setupView(t,f)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function v3(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Zu(n),e.set(s,[o])):r>=a.length?(o=new Zu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var w3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M3=`uniform sampler2D shadow_pass;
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
}`,S3=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],b3=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ju=new rt,Ir=new I,Ch=new I;function T3(n,e,t){let i=new rn,s=new te,r=new te,a=new yt,o=new Wa,l=new Xa,h={},c=t.maxTextureSize,f={[un]:Yt,[Yt]:un,[ai]:ai},u=new Ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:w3,fragmentShader:M3}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new wt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let m=this.type;this.render=function(E,y,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===so&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let U=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Tn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=m!==this.type;H&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=E.length;P<k;P++){let W=E[P],G=W.shadow;if(G===void 0){Fe("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ie=G.getFrameExtents();s.multiply(ie),r.copy(G.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ie.x),s.x=r.x*ie.x,G.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ie.y),s.y=r.y*ie.y,G.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||H===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===us){if(W.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ii(s.x,s.y,{format:dn,type:_i,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new Hi(s.x,s.y,ui),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=ki,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Lt,G.map.depthTexture.magFilter=Lt}else W.isPointLight?(G.map=new Dr(s.x),G.map.depthTexture=new tr(s.x,yi)):(G.map=new ii(s.x,s.y),G.map.depthTexture=new Hi(s.x,s.y,yi)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=ki,this.type===Mr?(G.map.depthTexture.compareFunction=X?mh:ph,G.map.depthTexture.minFilter=Xt,G.map.depthTexture.magFilter=Xt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Lt,G.map.depthTexture.magFilter=Lt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,S);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let Se=0;Se<j;Se++){let Ue=G.getCamera(Se);if(W.isPointLight){let Y=G.camera,ye=G.matrix,be=W.distance||Y.far;be!==Y.far&&(Y.far=be,Y.updateProjectionMatrix()),Ir.setFromMatrixPosition(W.matrixWorld),Y.position.copy(Ir),Ch.copy(Y.position),Ch.add(S3[Se]),Y.up.copy(b3[Se]),Y.lookAt(Ch),Y.updateMatrixWorld(),ye.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Ju.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ju,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(G.map),n.clear());let Y=G.getViewport(Se);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}i=G.getFrustum(Se),w(y,S,Ue,W,ee,this.type)}G.isPointLightShadow!==!0&&this.type===us&&v(G,S),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(U,R,D)};function v(E,y){let S=e.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new ii(s.x,s.y,{format:dn,type:_i}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,S,u,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,S,d,M,null)}function b(E,y,S,U){let R=null,D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,H=y.uuid,P=h[F];P===void 0&&(P={},h[F]=P);let k=P[H];k===void 0&&(k=R.clone(),P[H]=k,y.addEventListener("dispose",A)),R=k}if(R.visible=y.visible,R.wireframe=y.wireframe,U===us?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=S}return R}function w(E,y,S,U,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===us)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let P=e.update(E),k=E.material;if(Array.isArray(k)){let W=P.groups;for(let G=0,ie=W.length;G<ie;G++){let X=W[G],j=k[X.materialIndex];if(j&&j.visible){let ee=b(E,j,U,D);E.onBeforeShadow(n,E,y,S,P,ee,X),n.renderBufferDirect(S,null,P,ee,E,X),E.onAfterShadow(n,E,y,S,P,ee,X)}}}else if(k.visible){let W=b(E,k,U,D);E.onBeforeShadow(n,E,y,S,P,W,null),n.renderBufferDirect(S,null,P,W,E,null),E.onAfterShadow(n,E,y,S,P,W,null)}}let H=E.children;for(let P=0,k=H.length;P<k;P++)w(H[P],y,S,U,R,D)}function A(E){E.target.removeEventListener("dispose",A);for(let S in h){let U=h[S],R=E.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function E3(n,e){function t(){let C=!1,K=new yt,q=null,ue=new yt(0,0,0,0);return{setMask:function(re){q!==re&&!C&&(n.colorMask(re,re,re,re),q=re)},setLocked:function(re){C=re},setClear:function(re,le,Pe,Xe,se){se===!0&&(re*=Xe,le*=Xe,Pe*=Xe),K.set(re,le,Pe,Xe),ue.equals(K)===!1&&(n.clearColor(re,le,Pe,Xe),ue.copy(K))},reset:function(){C=!1,q=null,ue.set(-1,0,0,0)}}}function i(){let C=!1,K=!1,q=null,ue=null,re=null;return{setReversed:function(le){if(K!==le){let Pe=e.get("EXT_clip_control");le?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),K=le;let Xe=re;re=null,this.setClear(Xe)}},getReversed:function(){return K},setTest:function(le){le?_e(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(le){q!==le&&!C&&(n.depthMask(le),q=le)},setFunc:function(le){if(K&&(le=xu[le]),ue!==le){switch(le){case ya:n.depthFunc(n.NEVER);break;case _a:n.depthFunc(n.ALWAYS);break;case xa:n.depthFunc(n.LESS);break;case $n:n.depthFunc(n.LEQUAL);break;case va:n.depthFunc(n.EQUAL);break;case wa:n.depthFunc(n.GEQUAL);break;case Ma:n.depthFunc(n.GREATER);break;case Sa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=le}},setLocked:function(le){C=le},setClear:function(le){re!==le&&(re=le,K&&(le=1-le),n.clearDepth(le))},reset:function(){C=!1,q=null,ue=null,re=null,K=!1}}}function s(){let C=!1,K=null,q=null,ue=null,re=null,le=null,Pe=null,Xe=null,se=null;return{setTest:function(Ie){C||(Ie?_e(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Ie){K!==Ie&&!C&&(n.stencilMask(Ie),K=Ie)},setFunc:function(Ie,We,xe){(q!==Ie||ue!==We||re!==xe)&&(n.stencilFunc(Ie,We,xe),q=Ie,ue=We,re=xe)},setOp:function(Ie,We,xe){(le!==Ie||Pe!==We||Xe!==xe)&&(n.stencilOp(Ie,We,xe),le=Ie,Pe=We,Xe=xe)},setLocked:function(Ie){C=Ie},setClear:function(Ie){se!==Ie&&(n.clearStencil(Ie),se=Ie)},reset:function(){C=!1,K=null,q=null,ue=null,re=null,le=null,Pe=null,Xe=null,se=null}}}let r=new t,a=new i,o=new s,l={},h=new WeakMap,c={},f={},u={},d=new WeakMap,g=[],M=null,p=!1,m=null,v=null,b=null,w=null,A=null,E=null,y=null,S=new Ge(0,0,0),U=0,R=!1,D=null,F=null,H=null,P=null,k=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ie=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=ie>=1):X.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=ie>=2);let j=null,ee={},Se=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),Y=new yt().fromArray(Se),ye=new yt().fromArray(Ue);function be(C,K,q,ue){let re=new Uint8Array(4),le=n.createTexture();n.bindTexture(C,le),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<q;Pe++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(K+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return le}let Le={};Le[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc($n),Me(!1),ge(Zl),_e(n.CULL_FACE),he(Tn);function _e(C){c[C]!==!0&&(n.enable(C),c[C]=!0)}function De(C){c[C]!==!1&&(n.disable(C),c[C]=!1)}function mt(C,K){return u[C]!==K?(n.bindFramebuffer(C,K),u[C]=K,C===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=K),C===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Oe(C,K){let q=g,ue=!1;if(C){q=d.get(K),q===void 0&&(q=[],d.set(K,q));let re=C.textures;if(q.length!==re.length||q[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Pe=re.length;le<Pe;le++)q[le]=n.COLOR_ATTACHMENT0+le;q.length=re.length,ue=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ue=!0);ue&&n.drawBuffers(q)}function Ze(C){return M!==C?(n.useProgram(C),M=C,!0):!1}let Ke={[En]:n.FUNC_ADD,[Vc]:n.FUNC_SUBTRACT,[Hc]:n.FUNC_REVERSE_SUBTRACT};Ke[Wc]=n.MIN,Ke[Xc]=n.MAX;let Q={[qc]:n.ZERO,[Yc]:n.ONE,[Zc]:n.SRC_COLOR,[jl]:n.SRC_ALPHA,[eu]:n.SRC_ALPHA_SATURATE,[jc]:n.DST_COLOR,[Kc]:n.DST_ALPHA,[Jc]:n.ONE_MINUS_SRC_COLOR,[Ql]:n.ONE_MINUS_SRC_ALPHA,[Qc]:n.ONE_MINUS_DST_COLOR,[$c]:n.ONE_MINUS_DST_ALPHA,[tu]:n.CONSTANT_COLOR,[iu]:n.ONE_MINUS_CONSTANT_COLOR,[nu]:n.CONSTANT_ALPHA,[su]:n.ONE_MINUS_CONSTANT_ALPHA};function he(C,K,q,ue,re,le,Pe,Xe,se,Ie){if(C===Tn){p===!0&&(De(n.BLEND),p=!1);return}if(p===!1&&(_e(n.BLEND),p=!0),C!==Gc){if(C!==m||Ie!==R){if((v!==En||A!==En)&&(n.blendEquation(n.FUNC_ADD),v=En,A=En),Ie)switch(C){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jl:n.blendFunc(n.ONE,n.ONE);break;case Kl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $l:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",C);break}else switch(C){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kl:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",C);break}b=null,w=null,E=null,y=null,S.set(0,0,0),U=0,m=C,R=Ie}return}re=re||K,le=le||q,Pe=Pe||ue,(K!==v||re!==A)&&(n.blendEquationSeparate(Ke[K],Ke[re]),v=K,A=re),(q!==b||ue!==w||le!==E||Pe!==y)&&(n.blendFuncSeparate(Q[q],Q[ue],Q[le],Q[Pe]),b=q,w=ue,E=le,y=Pe),(Xe.equals(S)===!1||se!==U)&&(n.blendColor(Xe.r,Xe.g,Xe.b,se),S.copy(Xe),U=se),m=C,R=!1}function ae(C,K){C.side===ai?De(n.CULL_FACE):_e(n.CULL_FACE);let q=C.side===Yt;K&&(q=!q),Me(q),C.blending===ds&&C.transparent===!1?he(Tn):he(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ue=C.stencilWrite;o.setTest(ue),ue&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ce(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(C){D!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),D=C)}function ge(C){C!==zc?(_e(n.CULL_FACE),C!==F&&(C===Zl?n.cullFace(n.BACK):C===kc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),F=C}function He(C){C!==H&&(G&&n.lineWidth(C),H=C)}function Ce(C,K,q){C?(_e(n.POLYGON_OFFSET_FILL),(P!==K||k!==q)&&(P=K,k=q,a.getReversed()&&(K=-K,q=-q),n.polygonOffset(K,q))):De(n.POLYGON_OFFSET_FILL)}function $e(C){C?_e(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function je(C){C===void 0&&(C=n.TEXTURE0+W-1),j!==C&&(n.activeTexture(C),j=C)}function nt(C,K,q){q===void 0&&(j===null?q=n.TEXTURE0+W-1:q=j);let ue=ee[q];ue===void 0&&(ue={type:void 0,texture:void 0},ee[q]=ue),(ue.type!==C||ue.texture!==K)&&(j!==q&&(n.activeTexture(q),j=q),n.bindTexture(C,K||Le[C]),ue.type=C,ue.texture=K)}function N(){let C=ee[j];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Mt(){try{n.compressedTexImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Je(){try{n.compressedTexImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function ct(){try{n.texSubImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function fe(){try{n.texSubImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function vt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function ze(){try{n.texStorage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function T(){try{n.texStorage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function _(){try{n.texImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function B(){try{n.texImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function ne(C){return f[C]!==void 0?f[C]:n.getParameter(C)}function $(C,K){f[C]!==K&&(n.pixelStorei(C,K),f[C]=K)}function oe(C){Y.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function pe(C){ye.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ye.copy(C))}function Z(C,K){let q=h.get(K);q===void 0&&(q=new WeakMap,h.set(K,q));let ue=q.get(C);ue===void 0&&(ue=n.getUniformBlockIndex(K,C.name),n.uniformBlockBinding(K,ue,ue),q.set(C,ue))}function J(C,K,q){let re=h.get(K).get(C);l[re]!==q&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,q),l[re]=q)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},j=null,ee={},u={},l={},d=new WeakMap,g=[],M=null,p=!1,m=null,v=null,b=null,w=null,A=null,E=null,y=null,S=new Ge(0,0,0),U=0,R=!1,D=null,F=null,H=null,P=null,k=null,Y.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:De,bindFramebuffer:mt,drawBuffers:Oe,useProgram:Ze,setBlending:he,setMaterial:ae,setFlipSided:Me,setCullFace:ge,setLineWidth:He,setPolygonOffset:Ce,setScissorTest:$e,activeTexture:je,bindTexture:nt,unbindTexture:N,compressedTexImage2D:Mt,compressedTexImage3D:Je,texImage2D:_,texImage3D:B,pixelStorei:$,getParameter:ne,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:ze,texStorage3D:T,texSubImage2D:ct,texSubImage3D:fe,compressedTexSubImage2D:vt,compressedTexSubImage3D:Ne,scissor:oe,viewport:pe,reset:ce}}function A3(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new te,c=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,M=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,_){return p?new OffscreenCanvas(T,_):ks("canvas")}function v(T,_,B){let ne=1,$=ze(T);if(($.width>B||$.height>B)&&(ne=B/Math.max($.width,$.height)),ne<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let oe=Math.floor(ne*$.width),pe=Math.floor(ne*$.height);u===void 0&&(u=m(oe,pe));let Z=_?m(oe,pe):u;return Z.width=oe,Z.height=pe,Z.getContext("2d").drawImage(T,0,0,oe,pe),Fe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+oe+"x"+pe+")."),Z}else return"data"in T&&Fe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function b(T){return T.generateMipmaps}function w(T){n.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(T,_,B,ne,$,oe=!1){if(T!==null){if(n[T]!==void 0)return n[T];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pe;ne&&(pe=e.get("EXT_texture_norm16"),pe||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8),B===n.UNSIGNED_SHORT&&pe&&(Z=pe.R16_EXT),B===n.SHORT&&pe&&(Z=pe.R16_SNORM_EXT)),_===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),_===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8),B===n.UNSIGNED_SHORT&&pe&&(Z=pe.RG16_EXT),B===n.SHORT&&pe&&(Z=pe.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(B===n.UNSIGNED_SHORT&&pe&&(Z=pe.RGB16_EXT),B===n.SHORT&&pe&&(Z=pe.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){let J=oe?zs:tt.getTransfer($);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=J===ot?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&pe&&(Z=pe.RGBA16_EXT),B===n.SHORT&&pe&&(Z=pe.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(T,_){let B;return T?_===null||_===yi||_===Rn?B=n.DEPTH24_STENCIL8:_===ui?B=n.DEPTH32F_STENCIL8:_===ps&&(B=n.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===yi||_===Rn?B=n.DEPTH_COMPONENT24:_===ui?B=n.DEPTH_COMPONENT32F:_===ps&&(B=n.DEPTH_COMPONENT16),B}function S(T,_){return b(T)===!0||T.isFramebufferTexture&&T.minFilter!==Lt&&T.minFilter!==Xt?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function U(T){let _=new WeakRef(T);i.get(T).__ref=_,g.add(_),M.register(T,_,_)}function R(T){let _=i.get(T).__ref;_!==void 0&&(g.delete(_),M.unregister(_))}function D(T){H(T.target)}function F(T){P(T.target)}function H(T){T.removeEventListener("dispose",D),R(T),W(T),T.isVideoTexture&&c.delete(T),T.isHTMLTexture&&f.delete(T)}function P(T){T.removeEventListener("dispose",F),R(T),ie(T)}function k(){for(let T of g){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):H(_))}g.clear(),f.clear()}function W(T){let _=i.get(T);if(_.__webglInit===void 0)return;let B=T.source,ne=d.get(B);if(ne){let $=ne[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(T),Object.keys(ne).length===0&&d.delete(B)}i.remove(T)}function G(T){let _=i.get(T);n.deleteTexture(_.__webglTexture);let B=T.source,ne=d.get(B);delete ne[_.__cacheKey],a.memory.textures--}function ie(T){let _=i.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let B=T.depthTexture;if(B&&B.renderTarget===T&&H(B),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let oe=0;oe<_.__webglFramebuffer[$].length;oe++)n.deleteFramebuffer(_.__webglFramebuffer[$][oe]);else n.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)n.deleteFramebuffer(_.__webglFramebuffer[$]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ne=T.textures;for(let $=0,oe=ne.length;$<oe;$++){let pe=i.get(ne[$]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(ne[$])}i.remove(T)}let X=0;function j(){X=0}function ee(){return X}function Se(T){X=T}function Ue(){let T=X;return T>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function Y(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function ye(T,_){let B=i.get(T);if(T.isVideoTexture&&vt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let ne=T.image;if(ne===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(B,T,_);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+_)}function be(T,_){let B=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){ae(B,T,_);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+_)}function Le(T,_){let B=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){ae(B,T,_);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+_)}function _e(T,_){let B=i.get(T);if(T.version>0&&B.__version!==T.version){Me(B,T,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+_)}let De={[ba]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[Ta]:n.MIRRORED_REPEAT},mt={[Lt]:n.NEAREST,[ou]:n.NEAREST_MIPMAP_NEAREST,[br]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[oo]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Oe={[uu]:n.NEVER,[gh]:n.ALWAYS,[du]:n.LESS,[ph]:n.LEQUAL,[fu]:n.EQUAL,[mh]:n.GEQUAL,[pu]:n.GREATER,[mu]:n.NOTEQUAL};function Ze(T,_){if(_.type===ui&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Xt||_.magFilter===oo||_.magFilter===br||_.magFilter===Xi||_.minFilter===Xt||_.minFilter===oo||_.minFilter===br||_.minFilter===Xi)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,De[_.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,De[_.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,De[_.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,mt[_.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,mt[_.minFilter]),_.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Oe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Lt||_.minFilter!==br&&_.minFilter!==Xi||_.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Ke(T,_){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",D),U(_));let ne=_.source,$=d.get(ne);$===void 0&&($={},d.set(ne,$));let oe=Y(_);if(oe!==T.__cacheKey){$[oe]===void 0&&($[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[oe].usedTimes++;let pe=$[T.__cacheKey];pe!==void 0&&($[T.__cacheKey].usedTimes--,pe.usedTimes===0&&G(_)),T.__cacheKey=oe,T.__webglTexture=$[oe].texture}return B}function Q(T,_,B){return Math.floor(Math.floor(T/B)/_)}function he(T,_,B,ne){let oe=T.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,B,ne,_.data);else{oe.sort((C,K)=>C.start-K.start);let pe=0;for(let C=1;C<oe.length;C++){let K=oe[pe],q=oe[C],ue=K.start+K.count,re=Q(q.start,_.width,4),le=Q(K.start,_.width,4);q.start<=ue+1&&re===le&&Q(q.start+q.count-1,_.width,4)===re?K.count=Math.max(K.count,q.start+q.count-K.start):(++pe,oe[pe]=q)}oe.length=pe+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let C=0,K=oe.length;C<K;C++){let q=oe[C],ue=Math.floor(q.start/4),re=Math.ceil(q.count/4),le=ue%_.width,Pe=Math.floor(ue/_.width),Xe=re,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,le,Pe,Xe,se,B,ne,_.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function ae(T,_,B){let ne=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ne=n.TEXTURE_3D);let $=Ke(T,_),oe=_.source;t.bindTexture(ne,T.__webglTexture,n.TEXTURE0+B);let pe=i.get(oe);if(oe.version!==pe.__version||$===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let se=tt.getPrimaries(tt.workingColorSpace),Ie=_.colorSpace===Yi?null:tt.getPrimaries(_.colorSpace),We=_.colorSpace===Yi||se===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let J=v(_.image,!1,s.maxTextureSize);J=Ne(_,J);let ce=r.convert(_.format,_.colorSpace),C=r.convert(_.type),K=E(_.internalFormat,ce,C,_.normalized,_.colorSpace,_.isVideoTexture);Ze(ne,_);let q,ue=_.mipmaps,re=_.isVideoTexture!==!0,le=pe.__version===void 0||$===!0,Pe=oe.dataReady,Xe=S(_,J);if(_.isDepthTexture)K=y(_.format===qi,_.type),le&&(re?t.texStorage2D(n.TEXTURE_2D,1,K,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,K,J.width,J.height,0,ce,C,null));else if(_.isDataTexture)if(ue.length>0){re&&le&&t.texStorage2D(n.TEXTURE_2D,Xe,K,ue[0].width,ue[0].height);for(let se=0,Ie=ue.length;se<Ie;se++)q=ue[se],re?Pe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,q.width,q.height,ce,C,q.data):t.texImage2D(n.TEXTURE_2D,se,K,q.width,q.height,0,ce,C,q.data);_.generateMipmaps=!1}else re?(le&&t.texStorage2D(n.TEXTURE_2D,Xe,K,J.width,J.height),Pe&&he(_,J,ce,C)):t.texImage2D(n.TEXTURE_2D,0,K,J.width,J.height,0,ce,C,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){re&&le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,K,ue[0].width,ue[0].height,J.depth);for(let se=0,Ie=ue.length;se<Ie;se++)if(q=ue[se],_.format!==xi)if(ce!==null)if(re){if(Pe)if(_.layerUpdates.size>0){let We=Ah(q.width,q.height,_.format,_.type);for(let xe of _.layerUpdates){let lt=q.data.subarray(xe*We/q.data.BYTES_PER_ELEMENT,(xe+1)*We/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,xe,q.width,q.height,1,ce,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,J.depth,ce,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,K,q.width,q.height,J.depth,0,q.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,J.depth,ce,C,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,K,q.width,q.height,J.depth,0,ce,C,q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{re&&le&&t.texStorage2D(n.TEXTURE_2D,Xe,K,ue[0].width,ue[0].height);for(let se=0,Ie=ue.length;se<Ie;se++)q=ue[se],_.format!==xi?ce!==null?re?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,q.width,q.height,ce,q.data):t.compressedTexImage2D(n.TEXTURE_2D,se,K,q.width,q.height,0,q.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Pe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,q.width,q.height,ce,C,q.data):t.texImage2D(n.TEXTURE_2D,se,K,q.width,q.height,0,ce,C,q.data)}else if(_.isDataArrayTexture)if(re){if(le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,K,J.width,J.height,J.depth),Pe)if(_.layerUpdates.size>0){let se=Ah(J.width,J.height,_.format,_.type);for(let Ie of _.layerUpdates){let We=J.data.subarray(Ie*se/J.data.BYTES_PER_ELEMENT,(Ie+1)*se/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,J.width,J.height,1,ce,C,We)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,C,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,ce,C,J.data);else if(_.isData3DTexture)re?(le&&t.texStorage3D(n.TEXTURE_3D,Xe,K,J.width,J.height,J.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,C,J.data)):t.texImage3D(n.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,ce,C,J.data);else if(_.isFramebufferTexture){if(le)if(re)t.texStorage2D(n.TEXTURE_2D,Xe,K,J.width,J.height);else{let se=J.width,Ie=J.height;for(let We=0;We<Xe;We++)t.texImage2D(n.TEXTURE_2D,We,K,se,Ie,0,ce,C,null),se>>=1,Ie>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let se=n.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),J.parentNode!==se){se.appendChild(J),f.add(_),se.onpaint=Ie=>{let We=Ie.changedElements;for(let xe of f)We.includes(xe.image)&&(xe.needsUpdate=!0)},se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let We=n.RGBA,xe=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,We,xe,lt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(re&&le){let se=ze(ue[0]);t.texStorage2D(n.TEXTURE_2D,Xe,K,se.width,se.height)}for(let se=0,Ie=ue.length;se<Ie;se++)q=ue[se],re?Pe&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ce,C,q):t.texImage2D(n.TEXTURE_2D,se,K,ce,C,q);_.generateMipmaps=!1}else if(re){if(le){let se=ze(J);t.texStorage2D(n.TEXTURE_2D,Xe,K,se.width,se.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,C,J)}else t.texImage2D(n.TEXTURE_2D,0,K,ce,C,J);b(_)&&_.mipmapsAutoUpdate===!0&&w(ne),pe.__version=oe.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Me(T,_,B){if(_.image.length!==6)return;let ne=Ke(T,_),$=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+B);let oe=i.get($);if($.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+B);let pe=tt.getPrimaries(tt.workingColorSpace),Z=_.colorSpace===Yi?null:tt.getPrimaries(_.colorSpace),J=_.colorSpace===Yi||pe===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=_.isCompressedTexture||_.image[0].isCompressedTexture,C=_.image[0]&&_.image[0].isDataTexture,K=[];for(let xe=0;xe<6;xe++)!ce&&!C?K[xe]=v(_.image[xe],!0,s.maxCubemapSize):K[xe]=C?_.image[xe].image:_.image[xe],K[xe]=Ne(_,K[xe]);let q=K[0],ue=r.convert(_.format,_.colorSpace),re=r.convert(_.type),le=E(_.internalFormat,ue,re,_.normalized,_.colorSpace),Pe=_.isVideoTexture!==!0,Xe=oe.__version===void 0||ne===!0,se=$.dataReady,Ie=S(_,q);Ze(n.TEXTURE_CUBE_MAP,_);let We;if(_.isDepthTexture){if(le=y(_.format===qi,_.type),Xe)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,le,q.width,q.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,q.width,q.height,0,ue,re,null)}else if(ce){Pe&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,le,q.width,q.height);for(let xe=0;xe<6;xe++){We=K[xe].mipmaps;for(let lt=0;lt<We.length;lt++){let Ct=We[lt];_.format!==xi?ue!==null?Pe?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,0,0,Ct.width,Ct.height,ue,Ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,le,Ct.width,Ct.height,0,Ct.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,0,0,Ct.width,Ct.height,ue,re,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt,le,Ct.width,Ct.height,0,ue,re,Ct.data)}}}else{if(We=_.mipmaps,Pe&&Xe){We.length>0&&Ie++;let xe=ze(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,le,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(C){Pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,K[xe].width,K[xe].height,ue,re,K[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,K[xe].width,K[xe].height,0,ue,re,K[xe].data);for(let lt=0;lt<We.length;lt++){let Ki=We[lt].image[xe].image;Pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,0,0,Ki.width,Ki.height,ue,re,Ki.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,le,Ki.width,Ki.height,0,ue,re,Ki.data)}}else{Pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ue,re,K[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,le,ue,re,K[xe]);for(let lt=0;lt<We.length;lt++){let Ct=We[lt];Pe?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,0,0,ue,re,Ct.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,lt+1,le,ue,re,Ct.image[xe])}}}b(_)&&_.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),oe.__version=$.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ge(T,_,B,ne,$,oe){let pe=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=E(B.internalFormat,pe,Z,B.normalized,B.colorSpace),ce=i.get(_),C=i.get(B);if(C.__renderTarget=_,!ce.__hasExternalTextures){let K=Math.max(1,_.width>>oe),q=Math.max(1,_.height>>oe);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,oe,J,K,q,_.depth,0,pe,Z,null):t.texImage2D($,oe,J,K,q,0,pe,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),fe(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,$,C.__webglTexture,0,ct(_)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,$,C.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(T,_,B){if(n.bindRenderbuffer(n.RENDERBUFFER,T),_.depthBuffer){let ne=_.depthTexture,$=ne&&ne.isDepthTexture?ne.type:null,oe=y(_.stencilBuffer,$),pe=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(_),oe,_.width,_.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(_),oe,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,oe,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,T)}else{let ne=_.textures;for(let $=0;$<ne.length;$++){let oe=ne[$],pe=r.convert(oe.format,oe.colorSpace),Z=r.convert(oe.type),J=E(oe.internalFormat,pe,Z,oe.normalized,oe.colorSpace);fe(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(_),J,_.width,_.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(_),J,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,J,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(T,_,B){let ne=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(_.depthTexture);$.__renderTarget=_;let oe=ne?_.depthTexture.image[0]:_.depthTexture.image;(!$.__webglTexture||oe.width!==_.width||oe.height!==_.height)&&(oe.width=_.width,oe.height=_.height,_.depthTexture.needsUpdate=!0),ne?_e(_.depthTexture,0):ye(_.depthTexture,0);let pe=$.__webglTexture,Z=ct(_),J=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,ce=_.depthTexture.format===qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===ki)fe(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,pe,0);else if(_.depthTexture.format===qi)fe(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(T){let _=i.get(T),B=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let ne=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ne){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ne.removeEventListener("dispose",$)};ne.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=ne}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(B)for(let ne=0;ne<6;ne++)Ce(_.__webglFramebuffer[ne],T,ne);else T.texture.mipmaps.length>0?Ce(_.__webglFramebuffer[0],T,0):Ce(_.__webglFramebuffer,T,0);else if(B){_.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ne]),_.__webglDepthbuffer[ne]===void 0)_.__webglDepthbuffer[ne]=n.createRenderbuffer(),He(_.__webglDepthbuffer[ne],T,!1);else{let $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=_.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,oe)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),He(_.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(T,_,B){let ne=i.get(T);_!==void 0&&ge(ne.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&$e(T)}function nt(T){let _=T.texture,B=i.get(T),ne=i.get(_);T.addEventListener("dispose",F),U(T);let $=T.textures,oe=T.isWebGLCubeRenderTarget===!0,pe=$.length>1;if(pe||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=_.version,a.memory.textures++),oe){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<_.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=n.createFramebuffer()}else B.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(_.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)B.__webglFramebuffer[Z]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(pe)for(let Z=0,J=$.length;Z<J;Z++){let ce=i.get($[Z]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&fe(T)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<$.length;Z++){let J=$[Z];B.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let ce=r.convert(J.format,J.colorSpace),C=r.convert(J.type),K=E(J.internalFormat,ce,C,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),q=ct(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,K,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),He(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)ge(B.__webglFramebuffer[Z][J],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else ge(B.__webglFramebuffer[Z],T,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(_)?w(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Z=0,J=$.length;Z<J;Z++){let ce=$[Z],C=i.get(ce),K=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,C.__webglTexture),Ze(K,ce),ge(B.__webglFramebuffer,T,ce,n.COLOR_ATTACHMENT0+Z,K,0),b(ce)&&w(K)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),Ze(Z,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)ge(B.__webglFramebuffer[J],T,_,n.COLOR_ATTACHMENT0,Z,J);else ge(B.__webglFramebuffer,T,_,n.COLOR_ATTACHMENT0,Z,0);b(_)?w(Z):_.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&$e(T)}function N(T){let _=T.textures;for(let B=0,ne=_.length;B<ne;B++){let $=_[B];if(b($)&&$.mipmapsAutoUpdate===!0){let oe=A(T),pe=i.get($).__webglTexture;t.bindTexture(oe,pe),w(oe),t.unbindTexture()}}}let Mt=[];function Je(T){if(T.samples>0){if(fe(T)===!1){let _=T.textures,B=T.width,ne=T.height,$=n.COLOR_BUFFER_BIT,oe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(T),Z=_.length>1;if(Z)for(let ce=0;ce<_.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ce=0;ce<_.length;ce++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ce]);let C=i.get(_[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,C,0)}n.blitFramebuffer(0,0,B,ne,0,0,B,ne,$,n.NEAREST),l===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Mt.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ce=0;ce<_.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ce]);let C=i.get(_[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,C,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ct(T){return Math.min(s.maxSamples,T.samples)}function fe(T){let _=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function vt(T){let _=a.render.frame;c.get(T)!==_&&(c.set(T,_),T.update())}function Ne(T,_){let B=T.colorSpace,ne=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==Bs&&B!==Yi&&(tt.getTransfer(B)===ot?(ne!==xi||$!==Kt)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",B)),_}function ze(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=Ue,this.resetTextureUnits=j,this.getTextureUnits=ee,this.setTextureUnits=Se,this.setTexture2D=ye,this.setTexture2DArray=be,this.setTexture3D=Le,this.setTextureCube=_e,this.rebindTextures=je,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=fe,this.dispose=k}function R3(n,e){function t(i,s=Yi){let r,a=tt.getTransfer(s);if(i===Kt)return n.UNSIGNED_BYTE;if(i===ho)return n.UNSIGNED_SHORT_4_4_4_4;if(i===co)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lh)return n.BYTE;if(i===hh)return n.SHORT;if(i===ps)return n.UNSIGNED_SHORT;if(i===lo)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===_i)return n.HALF_FLOAT;if(i===dh)return n.ALPHA;if(i===fh)return n.RGB;if(i===xi)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===uo)return n.RED;if(i===fo)return n.RED_INTEGER;if(i===dn)return n.RG;if(i===po)return n.RG_INTEGER;if(i===mo)return n.RGBA_INTEGER;if(i===Tr||i===Er||i===Ar||i===Rr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===go||i===yo||i===_o||i===xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vo||i===wo||i===Mo||i===So||i===bo||i===Cr||i===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vo||i===wo)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===So)return r.COMPRESSED_R11_EAC;if(i===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Cr)return r.COMPRESSED_RG11_EAC;if(i===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ao)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Po)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Do)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===No)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Uo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ko||i===Go||i===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ko)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ho||i===Wo||i===Pr||i===Xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var C3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P3=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ei({vertexShader:C3,fragmentShader:P3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends gi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,g=null,M=typeof XRWebGLBinding<"u",p=new Fh,m={},v=t.getContextAttributes(),b=null,w=null,A=[],E=[],y=new te,S=null,U=null,R=new Wt;R.viewport=new yt;let D=new Wt;D.viewport=new yt;let F=[R,D],H=new no,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ye=A[Y];return ye===void 0&&(ye=new ns,A[Y]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Y){let ye=A[Y];return ye===void 0&&(ye=new ns,A[Y]=ye),ye.getGripSpace()},this.getHand=function(Y){let ye=A[Y];return ye===void 0&&(ye=new ns,A[Y]=ye),ye.getHandSpace()};function W(Y){let ye=E.indexOf(Y.inputSource);if(ye===-1)return;let be=A[ye];be!==void 0&&(be.update(Y.inputSource,Y.frame,h||a),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ie);for(let Y=0;Y<A.length;Y++){let ye=E[Y];ye!==null&&(E[Y]=null,A[Y].disconnect(ye))}P=null,k=null,p.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(b),d=null,u=null,f=null,s=null,w=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),U!==null){let Y=U.camera;Y.fov=U.fov,Y.zoom=U.zoom,Y.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Le=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=v.stencil?qi:ki,Le=v.stencil?Rn:yi);let De={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(De),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new ii(u.textureWidth,u.textureHeight,{format:xi,type:Kt,depthTexture:new Hi(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new ii(d.framebufferWidth,d.framebufferHeight,{format:xi,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ie(Y){for(let ye=0;ye<Y.removed.length;ye++){let be=Y.removed[ye],Le=E.indexOf(be);Le>=0&&(E[Le]=null,A[Le].disconnect(be))}for(let ye=0;ye<Y.added.length;ye++){let be=Y.added[ye],Le=E.indexOf(be);if(Le===-1){for(let De=0;De<A.length;De++)if(De>=E.length){E.push(be),Le=De;break}else if(E[De]===null){E[De]=be,Le=De;break}if(Le===-1)break}let _e=A[Le];_e&&_e.connect(be)}}function X(Y,ye){ye===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ye.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ye=Y.near,be=Y.far;p.texture!==null&&(p.depthNear>0&&(ye=p.depthNear),p.depthFar>0&&(be=p.depthFar)),H.near=D.near=R.near=ye,H.far=D.far=R.far=be,(P!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),P=H.near,k=H.far),H.layers.mask=Y.layers.mask|6,R.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let Le=Y.parent,_e=H.cameras;X(H,Le);for(let De=0;De<_e.length;De++)X(_e[De],Le);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&Y.isPerspectiveCamera&&(U={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,H,Le)};function j(Y,ye,be){be===null?Y.matrix.copy(ye.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ye.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ye.projectionMatrix),Y.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=es*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(Y){return m[Y]};let ee=null;function Se(Y,ye){if(c=ye.getViewerPose(h||a),g=ye,c!==null){let be=c.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Le=!1;be.length!==H.cameras.length&&(H.cameras.length=0,Le=!0);for(let Oe=0;Oe<be.length;Oe++){let Ze=be[Oe],Ke=null;if(d!==null)Ke=d.getViewport(Ze);else{let he=f.getViewSubImage(u,Ze);Ke=he.viewport,Oe===0&&(e.setRenderTargetTextures(w,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(w))}let Q=F[Oe];Q===void 0&&(Q=new Wt,Q.layers.enable(Oe),Q.viewport=new yt,F[Oe]=Q),Q.matrix.fromArray(Ze.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ze.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Oe===0&&(H.matrix.copy(Q.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Le===!0&&H.cameras.push(Q)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();let Oe=f.getDepthInformation(be[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,s.renderState)}if(_e&&_e.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let Oe=0;Oe<be.length;Oe++){let Ze=be[Oe].camera;if(Ze){let Ke=m[Ze];Ke||(Ke=new ir,m[Ze]=Ke);let Q=f.getCameraImage(Ze);Ke.sourceTexture=Q}}}}for(let be=0;be<A.length;be++){let Le=E[be],_e=A[be];Le!==null&&_e!==void 0&&_e.update(Le,ye,h||a)}ee&&ee(Y,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),g=null}let Ue=new Ku;Ue.setAnimationLoop(Se),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}},I3=new rt,ad=new ke;ad.set(-1,0,0,0,1,0,0,0,1);function L3(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,bh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,b,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Yt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Yt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),b=v.envMap,w=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(I3.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ad),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function D3(n,e,t,i){let s={},r={};function a(v,b){let w=b.program;i.uniformBlockBinding(v,w,s[v.id])}function o(v,b){let w=s[v.id];w===void 0&&(g(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",p));let A=b.program;i.updateUBOMapping(v,A);let E=e.render.frame;r[v.id]!==E&&(h(v),r[v.id]=E)}function l(v){let b=n.createBuffer(),w=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function h(v){let b=s[v.id],w=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,y=w.length;E<y;E++){let S=w[E];if(Array.isArray(S))for(let U=0,R=S.length;U<R;U++)c(S[U],E,U,A);else c(S,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(v,b,w,A){if(u(v,b,w,A)===!0){let E=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let U=0;U<y.length;U++){let R=y[U],D=M(R,!0);f(R,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function f(v,b,w){typeof v=="number"||typeof v=="boolean"?b[w]=v:v.isMatrix3?(b[w]=v.elements[0],b[w+1]=v.elements[1],b[w+2]=v.elements[2],b[w+3]=0,b[w+4]=v.elements[3],b[w+5]=v.elements[4],b[w+6]=v.elements[5],b[w+7]=0,b[w+8]=v.elements[6],b[w+9]=v.elements[7],b[w+10]=v.elements[8],b[w+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-w),w):v.toArray(b,w)}function u(v,b,w,A){let E=v.value,y=b+"_"+w;if(Array.isArray(E)){A[y]===void 0&&(A[y]=[]);let S=A[y],U=!1;for(let R=0;R<E.length;R++)d(E[R],S,R)===!0&&(U=!0);return U}return d(E,A,y)}function d(v,b,w){if(b[w]===void 0)return typeof v=="number"||typeof v=="boolean"?b[w]=v:ArrayBuffer.isView(v)?b[w]=v.slice():b[w]=v.clone(),!0;{let A=b[w];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return b[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let b=v.uniforms,w=0,A=16;for(let y=0,S=b.length;y<S;y++){let U=Array.isArray(b[y])?b[y]:[b[y]];for(let R=0,D=U.length;R<D;R++){let F=U[R],H=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(b[y])||Array.isArray(F.value),k=w;for(let G=0,ie=H.length;G<ie;G++){let X=H[G],j=M(X,P),ee=w%A,Se=ee%j.boundary,Ue=ee+Se;w+=Se,Ue!==0&&A-Ue<j.storage&&(w+=A-Ue),G===0&&(k=w),w+=j.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((w-k)/Float32Array.BYTES_PER_ELEMENT),F.__offset=k}}let E=w%A;return E>0&&(w+=A-E),v.__size=w,v.__cache={},this}function M(v,b){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(v){let b=v.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var N3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function U3(){return Ri===null&&(Ri=new Js(N3,16,16,dn,_i),Ri.name="DFG_LUT",Ri.minFilter=Xt,Ri.magFilter=Xt,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var $o=class{constructor(e={}){let{canvas:t=gu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Kt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let M=d,p=new Set([mo,po,fo]),m=new Set([Kt,yi,ps,Rn,ho,co]),v=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},A=null,E=null,y=[],S=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,H=null,P=null,k=null;this._outputColorSpace=kt;let W=0,G=0,ie=null,X=-1,j=null,ee=new yt,Se=new yt,Ue=null,Y=new Ge(0),ye=0,be=t.width,Le=t.height,_e=1,De=null,mt=null,Oe=new yt(0,0,be,Le),Ze=new yt(0,0,be,Le),Ke=!1,Q=new rn,he=new La,ae=!1,Me=!1,ge=new rt,He=new I,Ce=new yt,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function nt(){return ie===null?_e:1}let N=i;function Mt(x,L){return t.getContext(x,L)}let Je,ct,fe,vt,Ne,ze,T,_,B,ne,$,oe,pe,Z,J,ce,C,K,q,ue,re,le,Pe;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",xe,!1),N===null){let L="webgl2";if(N=Mt(L,x),N===null)throw Mt(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(x){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Be("WebGLRenderer: "+x.message),x}function Xe(){Je=new q1(N),Je.init(),re=new R3(N,Je),ct=new U1(N,Je,e,re),fe=new E3(N,Je),ct.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),H=N.createFramebuffer(),P=N.createFramebuffer(),k=N.createFramebuffer(),vt=new J1(N),Ne=new d3,ze=new A3(N,Je,fe,Ne,ct,re,vt),T=new X1(R),_=new $f(N),le=new D1(N,_),B=new Y1(N,_,vt,le),ne=new $1(N,B,_,le,vt),K=new K1(N,ct,ze),J=new F1(Ne),$=new u3(R,T,Je,ct,le,J),oe=new L3(R,Ne),pe=new p3,Z=new v3(Je),C=new L1(R,T,fe,ne,g,l),ce=new T3(R,ne,ct),Pe=new D3(N,vt,ct,fe),q=new N1(N,Je,vt),ue=new Z1(N,Je,vt),vt.programs=$.programs,R.capabilities=ct,R.extensions=Je,R.properties=Ne,R.renderLists=pe,R.shadowMap=ce,R.state=fe,R.info=vt}M!==Kt&&(U=new Q1(M,t.width,t.height,o,s,r));let se=new Oh(R,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let x=Je.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Je.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(x){x!==void 0&&(_e=x,this.setSize(be,Le,!1))},this.getSize=function(x){return x.set(be,Le)},this.setSize=function(x,L,V=!0){if(se.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=x,Le=L,t.width=Math.floor(x*_e),t.height=Math.floor(L*_e),V===!0&&(t.style.width=x+"px",t.style.height=L+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(be*_e,Le*_e).floor()},this.setDrawingBufferSize=function(x,L,V){be=x,Le=L,_e=V,t.width=Math.floor(x*V),t.height=Math.floor(L*V),this.setViewport(0,0,x,L)},this.setEffects=function(x){if(M===Kt){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let L=0;L<x.length;L++)if(x[L].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ee)},this.getViewport=function(x){return x.copy(Oe)},this.setViewport=function(x,L,V,O){x.isVector4?Oe.set(x.x,x.y,x.z,x.w):Oe.set(x,L,V,O),fe.viewport(ee.copy(Oe).multiplyScalar(nt()).round())},this.getScissor=function(x){return x.copy(Ze)},this.setScissor=function(x,L,V,O){x.isVector4?Ze.set(x.x,x.y,x.z,x.w):Ze.set(x,L,V,O),fe.scissor(Se.copy(Ze).multiplyScalar(nt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(x){fe.setScissorTest(Ke=x)},this.setOpaqueSort=function(x){De=x},this.setTransparentSort=function(x){mt=x},this.getClearColor=function(x){return x.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(x=!0,L=!0,V=!0){let O=0;if(x){let z=!1;if(ie!==null){let me=ie.texture.format;z=p.has(me)}if(z){let me=ie.texture.type,Te=m.has(me),de=C.getClearColor(),we=C.getClearAlpha(),Re=de.r,Ve=de.g,Qe=de.b;Te?(v[0]=Re,v[1]=Ve,v[2]=Qe,v[3]=we,N.clearBufferuiv(N.COLOR,0,v)):(b[0]=Re,b[1]=Ve,b[2]=Qe,b[3]=we,N.clearBufferiv(N.COLOR,0,b))}else O|=N.COLOR_BUFFER_BIT}L&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),F=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),C.dispose(),pe.dispose(),Z.dispose(),ze.dispose(),Ne.dispose(),T.dispose(),ne.dispose(),B.dispose(),le.dispose(),Pe.dispose(),$.dispose(),se.dispose(),se.removeEventListener("sessionstart",Wh),se.removeEventListener("sessionend",Xh),mn.stop()};function Ie(x){x.preventDefault(),Gs("WebGLRenderer: Context Lost."),D=!0}function We(){Gs("WebGLRenderer: Context Restored."),D=!1;let x=vt.autoReset,L=ce.enabled,V=ce.autoUpdate,O=ce.needsUpdate,z=ce.type;Xe(),vt.autoReset=x,ce.enabled=L,ce.autoUpdate=V,ce.needsUpdate=O,ce.type=z}function xe(x){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function lt(x){let L=x.target;L.removeEventListener("dispose",lt),Ct(L)}function Ct(x){Ki(x),Ne.remove(x)}function Ki(x){let L=Ne.get(x).programs;L!==void 0&&(L.forEach(function(V){$.releaseProgram(V)}),x.isShaderMaterial&&$.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,V,O,z,me){L===null&&(L=$e);let Te=z.isMesh&&z.matrixWorld.determinantAffine()<0,de=Sd(x,L,V,O,z);fe.setMaterial(O,Te);let we=V.index,Re=1;if(O.wireframe===!0){if(we=B.getWireframeAttribute(V),we===void 0)return;Re=2}let Ve=V.drawRange,Qe=V.attributes.position,Ee=Ve.start*Re,et=(Ve.start+Ve.count)*Re;me!==null&&(Ee=Math.max(Ee,me.start*Re),et=Math.min(et,(me.start+me.count)*Re)),we!==null?(Ee=Math.max(Ee,0),et=Math.min(et,we.count)):Qe!=null&&(Ee=Math.max(Ee,0),et=Math.min(et,Qe.count));let St=et-Ee;if(St<0||St===1/0)return;le.setup(z,O,de,V,we);let ft,ut=q;if(we!==null&&(ft=_.get(we),ut=ue,ut.setIndex(ft)),z.isMesh)O.wireframe===!0?(fe.setLineWidth(O.wireframeLinewidth*nt()),ut.setMode(N.LINES)):ut.setMode(N.TRIANGLES);else if(z.isLine){let Ft=O.linewidth;Ft===void 0&&(Ft=1),fe.setLineWidth(Ft*nt()),z.isLineSegments?ut.setMode(N.LINES):z.isLineLoop?ut.setMode(N.LINE_LOOP):ut.setMode(N.LINE_STRIP)}else z.isPoints?ut.setMode(N.POINTS):z.isSprite&&ut.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))ut.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ft=z._multiDrawStarts,Ae=z._multiDrawCounts,Vt=z._multiDrawCount,st=we?_.get(we).bytesPerElement:1,gn=Ne.get(O).currentProgram.getUniforms();for(let Ot=0;Ot<Vt;Ot++)gn.setValue(N,"_gl_DrawID",Ot),ut.render(Ft[Ot]/st,Ae[Ot])}else if(z.isInstancedMesh)ut.renderInstances(Ee,St,z.count);else if(V.isInstancedBufferGeometry){let Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ae=Math.min(V.instanceCount,Ft);ut.renderInstances(Ee,St,Ae)}else ut.render(Ee,St)};function Hh(x,L,V,O){F!==null&&x.isNodeMaterial&&F.setObject(O,x),ae===!0&&J.setState(x,V,!1),x.transparent===!0&&x.side===ai&&x.forceSinglePass===!1?(x.side=Yt,x.needsUpdate=!0,vs(x,L,O),x.side=un,x.needsUpdate=!0,vs(x,L,O),x.side=ai):vs(x,L,O)}this.compile=function(x,L,V=null){V===null&&(V=x),F!==null&&F.renderStart(x,L,V),E=Z.get(V),E.init(L),S.push(E),V.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),x!==V&&x.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),Me=this.localClippingEnabled,ae=J.init(this.clippingPlanes,Me),ae===!0&&J.setGlobalState(this.clippingPlanes,L),F!==null&&ce.render(E.state.shadowsArray,V,L);let O=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let me=z.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let de=me[Te];Hh(de,V,L,z),O.add(de)}else Hh(me,V,L,z),O.add(me)}),E=S.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(x,L,V=null){let O=this.compile(x,L,V);return new Promise(z=>{function me(){if(O.forEach(function(Te){let we=Ne.get(Te).currentProgram;(we===void 0||we.isReady())&&O.delete(Te)}),O.size===0){z(x);return}setTimeout(me,10)}Je.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let hl=null;function wd(x){hl&&hl(x)}function Wh(){mn.stop()}function Xh(){mn.start()}let mn=new Ku;mn.setAnimationLoop(wd),typeof self<"u"&&mn.setContext(self),this.setAnimationLoop=function(x){hl=x,se.setAnimationLoop(x),x===null?mn.stop():mn.start()},se.addEventListener("sessionstart",Wh),se.addEventListener("sessionend",Xh),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(x,L);let V=se.enabled===!0&&se.isPresenting===!0,O=U!==null&&(ie===null||V)&&U.begin(R,ie);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(L),L=se.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,L,ie),E=Z.get(x,S.length),E.init(L),E.state.textureUnits=ze.getTextureUnits(),S.push(E),ge.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?he.setFromArrayCamera(L):Q.setFromProjectionMatrix(ge,hi,L.reversedDepth),Me=this.localClippingEnabled,ae=J.init(this.clippingPlanes,Me),A=pe.get(x,y.length),A.init(),y.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Te=R.xr.getDepthSensingMesh();Te!==null&&cl(Te,L,-1/0,R.sortObjects)}cl(x,L,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(De,mt),je=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,je&&C.addToRenderList(A,x),this.info.autoReset===!0&&this.info.reset(),ae===!0&&J.beginShadows();let z=E.state.shadowsArray;if(ce.render(z,x,L),ae===!0&&J.endShadows(),(O&&U.hasRenderPass())===!1){let Te=A.opaque,de=A.transmissive;if(E.setupLights(),L.isArrayCamera){let we=L.cameras;if(de.length>0)for(let Re=0,Ve=we.length;Re<Ve;Re++){let Qe=we[Re];Yh(Te,de,x,Qe)}je&&C.render(x);for(let Re=0,Ve=we.length;Re<Ve;Re++){let Qe=we[Re];qh(A,x,Qe,Qe.viewport)}}else de.length>0&&Yh(Te,de,x,L),je&&C.render(x),qh(A,x,L)}ie!==null&&G===0&&(ze.updateMultisampleRenderTarget(ie),ze.updateRenderTargetMipmap(ie)),O&&U.end(R),x.isScene===!0&&x.onAfterRender(R,x,L),le.resetDefaultState(),X=-1,j=null,S.pop(),S.length>0?(E=S[S.length-1],ze.setTextureUnits(E.state.textureUnits),ae===!0&&J.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,F!==null&&F.renderEnd()};function cl(x,L,V,O){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)E.pushLight(x),x.castShadow&&E.pushShadow(x);else if(x.isSprite){let Te=L.isArrayCamera?he:Q;if(!x.frustumCulled||x.intersectsFrustum(Te)){O&&Ce.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ge);let de=ne.update(x),we=x.material;we.visible&&A.push(x,de,we,V,Ce.z,null,L)}}else if(x.isMesh||x.isLine||x.isPoints){let Te=L.isArrayCamera?he:Q;if(!x.frustumCulled||x.intersectsFrustum(Te)){let de=ne.update(x),we=x.material;if(O&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ce.copy(x.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ce.copy(de.boundingSphere.center)),Ce.applyMatrix4(x.matrixWorld).applyMatrix4(ge)),Array.isArray(we)){let Re=de.groups;for(let Ve=0,Qe=Re.length;Ve<Qe;Ve++){let Ee=Re[Ve],et=we[Ee.materialIndex];et&&et.visible&&A.push(x,de,et,V,Ce.z,Ee,L)}}else we.visible&&A.push(x,de,we,V,Ce.z,null,L)}}}let me=x.children;for(let Te=0,de=me.length;Te<de;Te++)cl(me[Te],L,V,O)}function qh(x,L,V,O){let{opaque:z,transmissive:me,transparent:Te}=x;E.setupLightsView(V),ae===!0&&J.setGlobalState(R.clippingPlanes,V),O&&fe.viewport(ee.copy(O)),z.length>0&&zr(z,L,V),me.length>0&&zr(me,L,V),Te.length>0&&zr(Te,L,V),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Yh(x,L,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let Ee=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new ii(1,1,{generateMipmaps:!0,type:Ee?_i:Kt,minFilter:Xi,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let me=E.state.transmissionRenderTarget[O.id],Te=O.viewport||ee;me.setSize(Te.z*R.transmissionResolutionScale,Te.w*R.transmissionResolutionScale);let de=R.getRenderTarget(),we=R.getActiveCubeFace(),Re=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(Y),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),je&&C.render(V);let Ve=R.toneMapping;R.toneMapping=Ai;let Qe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),ae===!0&&J.setGlobalState(R.clippingPlanes,O),zr(x,V,O),ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let et=0,St=L.length;et<St;et++){let ft=L[et],{object:ut,geometry:Ft,material:Ae,group:Vt}=ft;if(Ae.side===ai&&ut.layers.test(O.layers)){let st=Ae.side;Ae.side=Yt,Ae.needsUpdate=!0,Zh(ut,V,O,Ft,Ae,Vt),Ae.side=st,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(ze.updateMultisampleRenderTarget(me),ze.updateRenderTargetMipmap(me))}R.setRenderTarget(de,we,Re),R.setClearColor(Y,ye),Qe!==void 0&&(O.viewport=Qe),R.toneMapping=Ve}function zr(x,L,V){let O=L.isScene===!0?L.overrideMaterial:null;for(let z=0,me=x.length;z<me;z++){let Te=x[z],{object:de,geometry:we,group:Re}=Te,Ve=Te.material;Ve.allowOverride===!0&&O!==null&&(Ve=O),de.layers.test(V.layers)&&Zh(de,L,V,we,Ve,Re)}}function Zh(x,L,V,O,z,me){F!==null&&z.isNodeMaterial&&F.setObject(x,z),x.onBeforeRender(R,L,V,O,z,me),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(R,L,V,O,x,me),z.transparent===!0&&z.side===ai&&z.forceSinglePass===!1?(z.side=Yt,z.needsUpdate=!0,R.renderBufferDirect(V,L,O,z,x,me),z.side=un,z.needsUpdate=!0,R.renderBufferDirect(V,L,O,z,x,me),z.side=ai):R.renderBufferDirect(V,L,O,z,x,me),x.onAfterRender(R,L,V,O,z,me)}function Jh(x){let L=0;for(let V of x)V.texture!==null&&L++;return L}function vs(x,L,V){L.isScene!==!0&&(L=$e);let O=Ne.get(x),z=E.state.lights,me=E.state.shadowsArray,Te=z.state.version,de=$.getParameters(x,z.state,me,L,V,E.state.lightProbeGridArray),we=$.getProgramCacheKey(de),Re=O.programs;O.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,O.fog=L.fog;let Ve=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;O.envMap=T.get(x.envMap||O.environment,Ve),O.envMapRotation=O.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,Re===void 0&&(x.addEventListener("dispose",lt),Re=new Map,O.programs=Re,O.programVariants=new Map);let Qe=Re.get(we);if(Qe!==void 0){if(O.currentProgram===Qe&&O.lightsStateVersion===Te)return $h(x,de),Qe}else de.uniforms=$.getUniforms(x),F!==null&&x.isNodeMaterial&&F.build(x,V,de),x.onBeforeCompile(de,R),Qe=$.acquireProgram(de,we),Re.set(we,Qe),O.uniforms=de.uniforms;let Ee=O.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ee.clippingPlanes=J.uniform),$h(x,de),O.needsLights=Td(x),O.lightsStateVersion=Te,O.needsLights&&(Ee.ambientLightColor.value=z.state.ambient,Ee.lightProbe.value=z.state.probe,Ee.sunLights.value=z.state.sun,Ee.sunLightShadows.value=z.state.sunShadow,Ee.directionalLights.value=z.state.directional,Ee.directionalLightShadows.value=z.state.directionalShadow,Ee.spotLights.value=z.state.spot,Ee.spotLightShadows.value=z.state.spotShadow,Ee.rectAreaLights.value=z.state.rectArea,Ee.ltc_1.value=z.state.rectAreaLTC1,Ee.ltc_2.value=z.state.rectAreaLTC2,Ee.pointLights.value=z.state.point,Ee.pointLightShadows.value=z.state.pointShadow,Ee.hemisphereLights.value=z.state.hemi,Ee.sunShadowMatrix.value=z.state.sunShadowMatrix,Ee.sunShadowCascade.value=z.state.sunShadowCascade,Ee.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ee.spotLightMatrix.value=z.state.spotLightMatrix,Ee.spotLightMap.value=z.state.spotLightMap,Ee.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Jh(E.state.lightProbeGridArray),O.currentProgram=Qe,O.uniformsList=null,Qe}function Md(x,L,V,O,z){let me=Ne.get(x),Te=me.currentProgram.id+","+O+","+z,de=me.programVariants.get(Te);return de===void 0?(de=vs(x,L,V),me.programVariants.set(Te,de)):(me.currentProgram=de,me.uniformsList=null,me.outputColorSpace=O,me.toneMapping=z),de}function Kh(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=gs.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function $h(x,L){let V=Ne.get(x);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Sd(x,L,V,O,z){L.isScene!==!0&&(L=$e),ze.resetTextureUnits();let me=L.fog,Te=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?L.environment:null,de=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:tt.workingColorSpace,we=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Re=T.get(O.envMap||Te,we),Ve=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Qe=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ee=!!V.morphAttributes.position,et=!!V.morphAttributes.normal,St=!!V.morphAttributes.color,ft=Ai;O.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ft=R.toneMapping);let ut=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ft=ut!==void 0?ut.length:0,Ae=Ne.get(O),Vt=E.state.lights;if(ae===!0&&(Me===!0||x!==j)){let _t=x===j&&O.id===X;J.setState(O,x,_t)}let st=!1,gn=!1;O.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Vt.state.version||z.isBatchedMesh&&Ae.batching===!1||!z.isBatchedMesh&&Ae.batching===!0||z.isBatchedMesh&&Ae.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ae.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ae.instancing===!1||!z.isInstancedMesh&&Ae.instancing===!0||z.isSkinnedMesh&&Ae.skinning===!1||!z.isSkinnedMesh&&Ae.skinning===!0||z.isInstancedMesh&&Ae.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ae.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ae.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ae.instancingMorph===!1&&z.morphTexture!==null||Ae.envMap!==Re||O.fog===!0&&Ae.fog!==me||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==Ve||Ae.vertexTangents!==Qe||Ae.morphTargets!==Ee||Ae.morphNormals!==et||Ae.morphColors!==St||Ae.morphTargetsCount!==Ft||Ae.numLightProbeGrids!==Jh(E.state.lightProbeGridArray)?st=!0:(Ae.outputColorSpace!==de||Ae.toneMapping!==ft)&&(gn=!0):(st=!0,Ae.__version=O.version);let Ot=Ae.currentProgram;(st===!0||gn===!0)&&(Ot=gn===!0?Md(O,L,z,de,ft):vs(O,L,z),F&&O.isNodeMaterial&&F.onUpdateProgram(O,Ot,Ae));let kr=!1,$i=!1,yn=!1,it=Ot.getUniforms(),Nt=Ae.uniforms;if(fe.useProgram(Ot.program)&&(kr=!0,$i=!0,yn=!0),O.id!==X&&(X=O.id,$i=!0),kr||j!==x){fe.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),it.setValue(N,"projectionMatrix",x.projectionMatrix),it.setValue(N,"viewMatrix",x.matrixWorldInverse);let Pt=it.map.cameraPosition;Pt!==void 0&&Pt.setValue(N,He.setFromMatrixPosition(x.matrixWorld)),ct.logarithmicDepthBuffer&&it.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&it.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),j!==x&&(j=x,$i=!0,yn=!0)}if(Ae.needsLights&&(Vt.state.sunShadowMap.length>0&&it.setValue(N,"sunShadowMap",Vt.state.sunShadowMap,ze),Vt.state.directionalShadowMap.length>0&&it.setValue(N,"directionalShadowMap",Vt.state.directionalShadowMap,ze),Vt.state.spotShadowMap.length>0&&it.setValue(N,"spotShadowMap",Vt.state.spotShadowMap,ze),Vt.state.pointShadowMap.length>0&&it.setValue(N,"pointShadowMap",Vt.state.pointShadowMap,ze)),z.isSkinnedMesh){it.setOptional(N,z,"bindMatrix"),it.setOptional(N,z,"bindMatrixInverse");let _t=z.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),it.setValue(N,"boneTexture",_t.boneTexture,ze))}z.isBatchedMesh&&(it.setOptional(N,z,"batchingTexture"),it.setValue(N,"batchingTexture",z._matricesTexture,ze),it.setOptional(N,z,"batchingIdTexture"),it.setValue(N,"batchingIdTexture",z._indirectTexture,ze),it.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&it.setValue(N,"batchingColorTexture",z._colorsTexture,ze));let di=V.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&K.update(z,V,Ot),($i||Ae.receiveShadow!==z.receiveShadow)&&(Ae.receiveShadow=z.receiveShadow,it.setValue(N,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&L.environment!==null&&(Nt.envMapIntensity.value=L.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=U3()),$i){if(it.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&bd(Nt,yn),me&&O.fog===!0&&oe.refreshFogUniforms(Nt,me),oe.refreshMaterialUniforms(Nt,O,_e,Le,E.state.transmissionRenderTarget[x.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let _t=w,Pt=0;for(let Ii of E.state.lightProbeGridArray)Ii.texture!==null&&(_t.textures[Pt]=Ii.texture,_t.min[Pt]=Ii.boundingBox.min,_t.max[Pt]=Ii.boundingBox.max,_t.resolution[Pt]=Ii.resolution,Pt++);for(let Ii in _t)_t[Ii].length=Pt;Nt.probesSH.value=_t.textures,Nt.probesMin.value=_t.min,Nt.probesMax.value=_t.max,Nt.probesResolution.value=_t.resolution}gs.upload(N,Kh(Ae),Nt,ze)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(gs.upload(N,Kh(Ae),Nt,ze),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&it.setValue(N,"center",z.center),it.setValue(N,"modelViewMatrix",z.modelViewMatrix),it.setValue(N,"normalMatrix",z.normalMatrix),it.setValue(N,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let _t=O.uniformsGroups;for(let Pt=0,Ii=_t.length;Pt<Ii;Pt++){let Qh=_t[Pt];Pe.update(Qh,Ot),Pe.bind(Qh,Ot)}}return Ot}function bd(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.sunLights.needsUpdate=L,x.sunLightShadows.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function Td(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(x,L,V){let O=Ne.get(x);O.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ne.get(x.texture).__webglTexture=L,Ne.get(x.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,L){let V=Ne.get(x);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(x,L=0,V=0){ie=x,W=L,G=V;let O=null,z=!1,me=!1;if(x){let de=Ne.get(x);if(de.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,de.__webglFramebuffer),ee.copy(x.viewport),Se.copy(x.scissor),Ue=x.scissorTest,fe.viewport(ee),fe.scissor(Se),fe.setScissorTest(Ue),X=-1;return}else if(de.__webglFramebuffer===void 0)ze.setupRenderTarget(x);else if(de.__hasExternalTextures)ze.rebindTextures(x,Ne.get(x.texture).__webglTexture,Ne.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ve=x.depthTexture;if(de.__boundDepthTexture!==Ve){if(Ve!==null&&Ne.has(Ve)&&(x.width!==Ve.image.width||x.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(x)}}let we=x.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(me=!0);let Re=Ne.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Re[L])?O=Re[L][V]:O=Re[L],z=!0):x.samples>0&&ze.useMultisampledRTT(x)===!1?O=Ne.get(x).__webglMultisampledFramebuffer:Array.isArray(Re)?O=Re[V]:O=Re,ee.copy(x.viewport),Se.copy(x.scissor),Ue=x.scissorTest}else ee.copy(Oe).multiplyScalar(_e).floor(),Se.copy(Ze).multiplyScalar(_e).floor(),Ue=Ke;if(V!==0&&(O=H),fe.bindFramebuffer(N.FRAMEBUFFER,O)&&fe.drawBuffers(x,O),fe.viewport(ee),fe.scissor(Se),fe.setScissorTest(Ue),z){let de=Ne.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,V)}else if(me){let de=L;for(let we=0;we<x.textures.length;we++){let Re=Ne.get(x.textures[we]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+we,Re.__webglTexture,V,de)}}else if(x!==null&&V!==0){let de=Ne.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,V)}X=-1};function jh(x){let L=Ne.get(x);return(L.__readFormat!==x.format||L.__readType!==x.type)&&(L.__readFormat=x.format,L.__readType=x.type,L.__formatReadable=ct.textureFormatReadable(x.format),L.__typeReadable=ct.textureTypeReadable(x.type)),L}this.readRenderTargetPixels=function(x,L,V,O,z,me,Te,de=0){if(!(x&&x.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Te!==void 0&&(we=we[Te],Array.isArray(we)&&(we=we[0])),we){fe.bindFramebuffer(N.FRAMEBUFFER,we);try{let Re=x.textures[de],Ve=Re.format,Qe=Re.type;x.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ee=jh(Re);if(Ee.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-O&&V>=0&&V<=x.height-z&&N.readPixels(L,V,O,z,re.convert(Ve),re.convert(Qe),me)}finally{let Re=ie!==null?Ne.get(ie).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(x,L,V,O,z,me,Te,de=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Te!==void 0&&(we=we[Te],Array.isArray(we)&&(we=we[0])),we)if(L>=0&&L<=x.width-O&&V>=0&&V<=x.height-z){fe.bindFramebuffer(N.FRAMEBUFFER,we);let Re=x.textures[de],Ve=Re.format,Qe=Re.type;x.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+de);let Ee=jh(Re);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.bufferData(N.PIXEL_PACK_BUFFER,me.byteLength,N.STREAM_READ),N.readPixels(L,V,O,z,re.convert(Ve),re.convert(Qe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let St=ie!==null?Ne.get(ie).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,St);let ft=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await _u(N,ft,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,me),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(et),N.deleteSync(ft),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,L=null,V=0){let O=Math.pow(2,-V),z=Math.floor(x.image.width*O),me=Math.floor(x.image.height*O),Te=L!==null?L.x:0,de=L!==null?L.y:0;ze.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,Te,de,z,me),fe.unbindTexture()},this.copyTextureToTexture=function(x,L,V=null,O=null,z=0,me=0){let Te,de,we,Re,Ve,Qe,Ee,et,St,ft=x.isCompressedTexture?x.mipmaps[me]:x.image;if(V!==null)Te=V.max.x-V.min.x,de=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,Re=V.min.x,Ve=V.min.y,Qe=V.isBox3?V.min.z:0;else{let it=Math.pow(2,-z);Te=Math.floor(ft.width*it),de=Math.floor(ft.height*it),x.isDataArrayTexture?we=ft.depth:x.isData3DTexture?we=Math.floor(ft.depth*it):we=1,Re=0,Ve=0,Qe=0}O!==null?(Ee=O.x,et=O.y,St=O.z):(Ee=0,et=0,St=0);let ut=re.convert(L.format),Ft=re.convert(L.type),Ae;L.isData3DTexture?(ze.setTexture3D(L,0),Ae=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(ze.setTexture2DArray(L,0),Ae=N.TEXTURE_2D_ARRAY):(ze.setTexture2D(L,0),Ae=N.TEXTURE_2D),fe.activeTexture(N.TEXTURE0),fe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),fe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),fe.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Vt=fe.getParameter(N.UNPACK_ROW_LENGTH),st=fe.getParameter(N.UNPACK_IMAGE_HEIGHT),gn=fe.getParameter(N.UNPACK_SKIP_PIXELS),Ot=fe.getParameter(N.UNPACK_SKIP_ROWS),kr=fe.getParameter(N.UNPACK_SKIP_IMAGES);fe.pixelStorei(N.UNPACK_ROW_LENGTH,ft.width),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft.height),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Re),fe.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe);let $i=x.isDataArrayTexture||x.isData3DTexture,yn=L.isDataArrayTexture||L.isData3DTexture;if(x.isDepthTexture){let it=Ne.get(x),Nt=Ne.get(L),di=Ne.get(it.__renderTarget),_t=Ne.get(Nt.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,di.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Pt=0;Pt<we;Pt++)$i&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(x).__webglTexture,z,Qe+Pt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(L).__webglTexture,me,St+Pt)),N.blitFramebuffer(Re,Ve,Re+Te,Ve+de,Ee,et,Ee+Te,et+de,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||Ne.has(x)){let it=Ne.get(x),Nt=Ne.get(L);fe.bindFramebuffer(N.READ_FRAMEBUFFER,P),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let di=0;di<we;di++)$i?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,it.__webglTexture,z,Qe+di):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,it.__webglTexture,z),yn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Nt.__webglTexture,me,St+di):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Nt.__webglTexture,me),z!==0?N.blitFramebuffer(Re,Ve,Re+Te,Ve+de,Ee,et,Ee+Te,et+de,N.COLOR_BUFFER_BIT,N.NEAREST):yn?N.copyTexSubImage3D(Ae,me,Ee,et,St+di,Re,Ve,Te,de):N.copyTexSubImage2D(Ae,me,Ee,et,Re,Ve,Te,de);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else yn?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(Ae,me,Ee,et,St,Te,de,we,ut,Ft,ft.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ae,me,Ee,et,St,Te,de,we,ut,ft.data):N.texSubImage3D(Ae,me,Ee,et,St,Te,de,we,ut,Ft,ft):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,me,Ee,et,Te,de,ut,Ft,ft.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,me,Ee,et,ft.width,ft.height,ut,ft.data):N.texSubImage2D(N.TEXTURE_2D,me,Ee,et,Te,de,ut,Ft,ft);fe.pixelStorei(N.UNPACK_ROW_LENGTH,Vt),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,st),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,gn),fe.pixelStorei(N.UNPACK_SKIP_ROWS,Ot),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,kr),me===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&N.generateMipmap(Ae),fe.unbindTexture()},this.initRenderTarget=function(x){Ne.get(x).__webglFramebuffer===void 0&&ze.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?ze.setTextureCube(x,0):x.isData3DTexture?ze.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?ze.setTexture2DArray(x,0):ze.setTexture2D(x,0),fe.unbindTexture()},this.resetState=function(){W=0,G=0,ie=null,fe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var od={type:"change"},zh={type:"start"},hd={type:"end"},el=new sn,ld=new ei,O3=Math.cos(70*ms.DEG2RAD),Rt=new I,$t=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bh=1e-6,tl=class extends wr{constructor(e,t=null){super(e,t),this.state=at.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hn.ROTATE,MIDDLE:hn.DOLLY,RIGHT:hn.PAN},this.touches={ONE:cn.ROTATE,TWO:cn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new ti,this._lastTargetPosition=new I,this._quat=new ti().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cs,this._sphericalDelta=new cs,this._scale=1,this._panOffset=new I,this._rotateStart=new te,this._rotateEnd=new te,this._rotateDelta=new te,this._panStart=new te,this._panEnd=new te,this._panDelta=new te,this._dollyStart=new te,this._dollyEnd=new te,this._dollyDelta=new te,this._dollyDirection=new I,this._mouse=new te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z3.bind(this),this._onPointerDown=B3.bind(this),this._onPointerUp=k3.bind(this),this._onContextMenu=Y3.bind(this),this._onMouseWheel=H3.bind(this),this._onKeyDown=W3.bind(this),this._onTouchStart=X3.bind(this),this._onTouchMove=q3.bind(this),this._onMouseDown=G3.bind(this),this._onMouseMove=V3.bind(this),this._interceptControlDown=Z3.bind(this),this._interceptControlUp=J3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=at.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(od),this.update(),this.state=at.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$t:i>Math.PI&&(i-=$t),s<-Math.PI?s+=$t:s>Math.PI&&(s-=$t),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Rt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new I(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(el.origin.copy(this.object.position),el.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(el.direction))<O3?this.object.lookAt(this.target):(ld.setFromNormalAndCoplanarPoint(this.object.up,this.target),el.intersectPlane(ld,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bh||this._lastTargetPosition.distanceToSquared(this.target)>Bh?(this.dispatchEvent(od),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$t/60*this.autoRotateSpeed*e:$t/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Rt.copy(s).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function B3(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function z3(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function k3(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hd),this.state=at.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function G3(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=at.DOLLY;break;case hn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}break;case hn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(zh)}function V3(n){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function H3(n){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(n.preventDefault(),this.dispatchEvent(zh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(hd))}function W3(n){this.enabled!==!1&&this._handleKeyDown(n)}function X3(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case cn.ROTATE:if(this.enableRotate===!1){this.state=at.NONE;break}this._handleTouchStartRotate(n),this.state=at.TOUCH_ROTATE;break;case cn.PAN:if(this.enablePan===!1){this.state=at.NONE;break}this._handleTouchStartPan(n),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case cn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=at.TOUCH_DOLLY_PAN;break;case cn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(zh)}function q3(n){switch(this._trackPointer(n),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=at.NONE}}function Y3(n){this.enabled!==!1&&n.preventDefault()}function Z3(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function J3(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Pi={schemaVersion:1,source:"OpenStreetMap API, NCKU relation 6038644 and campus-area building ways",retrievedAt:"2026-12-24T01:04:26.011Z",license:"Open Database License (ODbL) 1.0",attribution:"\xA9 OpenStreetMap contributors \u2014 https://www.openstreetmap.org/copyright",projection:{type:"local equirectangular approximation",origin:{lat:22.99884,lon:120.218},axes:"x east, z south",units:"metres"},campusBoundary:{osmRelation:"relation/6038644",outer:[[[-298.2,-532.51],[62.32,-472.22],[48.8,-271.4],[34.74,-258.35],[-112.34,-274.21],[-332.68,-307.03],[-298.2,-532.51]],[[70.85,-259.68],[73.32,-252.28],[301.21,-241.46],[346.23,-238.34],[350.66,-238.11],[424.01,-232.73],[429.38,-239],[434.19,-308.27],[434.45,-312.05],[438.14,-363.86],[441.1,-408.01],[257.45,-441.19],[82.28,-471.56],[70.85,-259.68]],[[469.43,-403.12],[660.15,-372.19],[647.62,-215.08],[460.83,-228.4],[469.43,-403.12]],[[443.37,576.01],[448.28,570.75],[474.19,576.68],[480.25,578.01],[485.08,579.53],[508.51,584.01],[508.46,588.85],[516.09,590.43],[515.84,594.91],[519.87,602.85],[529.03,610.61],[538.95,615.6],[558.52,616.58],[566.14,613.23],[567.57,590.76],[580.16,591.42],[586.08,596.21],[576.09,733],[525.17,727.68],[518.38,726.44],[475.52,722.93],[463.65,683.59],[453.81,656.29],[443.37,576.01]],[[400.97,501.37],[545.13,511.01],[543.79,531.44],[572.71,534.54],[568.36,587.03],[590.39,589.07],[596.08,514.32],[646.78,-167.17],[451.82,-181.69],[400.97,501.37]],[[173.5,725.84],[238.53,732.57],[240.52,697.64],[299.3,670],[348.73,670.35],[349.15,632.93],[346.57,612.19],[343.37,592.91],[342.15,565.97],[280.5,567.13],[278.5,460.6],[205.85,455.38],[210.58,315.09],[22.99,301.91],[10.45,552.76],[82.73,580.75],[166,589.16],[187.1,591.79],[182.23,640.51],[177.18,687.35],[173.84,722.31],[173.5,725.84]],[[65.94,-215.3],[427.45,-188.85],[391.53,302.07],[30.02,275.62],[65.94,-215.3]],[[-426.64,139.38],[-427.02,141.59],[-433.72,188.45],[-435.13,197.79],[-430.2,202.86],[-327.45,219.68],[-319.26,221],[6.04,274.29],[45.21,-215.52],[-335.77,-263.47],[-341.9,-264.24],[-344.56,-252],[-371.51,-128.14],[-380.13,-88.56],[-381.03,-84.41],[-384.02,-70.58],[-385.99,-61.46],[-404.47,23.27],[-405.15,26.42],[-405.77,29.28],[-420.88,104.96],[-424.59,125.34],[-425.86,134.03],[-426.26,136.68],[-426.64,139.38]]],inner:[]},buildings:[{id:"way/1281916238",name:"",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[268.68,-248.46],[268.31,-241.01],[270.14,-239.55],[271.96,-239.55],[273.52,-240.9],[273.83,-248.3],[272.32,-250.11],[270.03,-250.11],[268.68,-248.46]]},{id:"way/1363486356",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[369.61,-15.4],[368.34,.36],[403.1,3.15],[404.37,-12.6],[369.61,-15.4]]},{id:"way/1363486358",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[382.46,-46.13],[403.28,-44.94],[402.33,-28.45],[381.52,-29.64],[382.46,-46.13]]},{id:"way/1363486359",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[406.03,-79.04],[404.94,-63.79],[373.66,-66.04],[374.77,-81.29],[406.03,-79.04]]},{id:"way/1363486360",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[373.5,-79.04],[372.71,-66.45],[350.25,-67.87],[351.05,-80.45],[373.5,-79.04]]},{id:"way/1363486363",name:"",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[438.68,50.46],[438.47,53.06],[441.13,53.28],[441.34,50.68],[438.68,50.46]]},{id:"way/1363486378",name:"",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[383.07,232.55],[382.87,235.7],[386.88,235.95],[387.08,232.8],[383.07,232.55]]},{id:"way/1363613840",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[108.78,-395.79],[109.29,-404.18],[106.66,-404.34],[101.87,-404.63],[95.92,-404.98],[92.88,-354.36],[98.78,-354.02],[106.25,-353.57],[107.55,-375.24],[108.78,-395.79]]},{id:"way/1363613841",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[108.78,-395.79],[107.55,-375.24],[106.25,-353.57],[125.87,-351.99],[137.93,-350.96],[139.25,-366.34],[134.37,-366.75],[135.09,-375.12],[138.74,-374.8],[140.32,-393.3],[108.78,-395.79]]},{id:"way/1381195853",name:"",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[3.77,187.44],[3.47,190],[5.85,190.28],[6.15,187.72],[3.77,187.44]]},{id:"way/1387750974",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[562.88,-228.76],[562.36,-222.35],[566.68,-222.02],[567.09,-227.23],[567.16,-228.09],[566.46,-228.15],[566.83,-232.79],[565.56,-232.89],[564.42,-232.98],[564.09,-228.67],[562.88,-228.76]]},{id:"way/1389586257",name:"",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[498.72,301.9],[498.34,306.32],[502.46,306.66],[502.83,302.26],[498.72,301.9]]},{id:"way/1448561781",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[466.87,-179.56],[468.15,-171.38],[465.26,-163.74],[474.46,-165.49],[483.48,-162.15],[482.15,-170.61],[484.81,-178.51],[476.38,-176.95],[466.87,-179.56]]},{id:"way/1448561785",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[564.71,-130.43],[605.17,-127.54],[607.86,-165.2],[567.42,-168.09],[564.71,-130.43]]},{id:"way/1448565631",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-257.15,-432.14],[-259.97,-417.07],[-236.17,-412.63],[-230.97,-411.66],[-193.01,-404.57],[-190.2,-419.65],[-205.5,-422.52],[-209.31,-423.22],[-228.47,-426.8],[-233.36,-427.71],[-257.15,-432.14]]},{id:"way/1448565632",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-254.86,-377.58],[-257.19,-365.74],[-245.5,-363.45],[-240.26,-362.38],[-233.31,-361.02],[-230.97,-372.84],[-237.81,-374.2],[-242.75,-375.18],[-254.86,-377.58]]},{id:"way/1448565633",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-260.33,-363.58],[-260.79,-361.36],[-268.68,-362.98],[-270.56,-353.92],[-262.75,-352.32],[-263.85,-346.95],[-246.21,-343.31],[-230.57,-340.08],[-227.14,-356.75],[-240.85,-359.57],[-246.08,-360.64],[-260.33,-363.58]]},{id:"way/1448565634",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-264.68,-404.87],[-267.62,-389.41],[-241.03,-384.34],[-236.07,-383.4],[-203.23,-377.14],[-200.29,-392.61],[-233.37,-398.92],[-238.55,-399.89],[-264.68,-404.87]]},{id:"way/1448565635",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-236.17,-412.63],[-238.55,-399.89],[-233.37,-398.92],[-230.97,-411.66],[-236.17,-412.63]]},{id:"way/1448565636",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-242.75,-375.18],[-241.03,-384.34],[-236.07,-383.4],[-237.81,-374.2],[-242.75,-375.18]]},{id:"way/1448565637",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-162.15,-475.87],[-164.03,-465.4],[-180.58,-468.37],[-183.9,-468.96],[-196.38,-471.18],[-200.19,-471.9],[-201.86,-472.19],[-199.98,-482.66],[-162.15,-475.87]]},{id:"way/1448565638",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-198.91,-457.69],[-200.71,-448.04],[-181.35,-444.42],[-170.88,-442.46],[-169.08,-452.12],[-183.08,-454.73],[-186.4,-455.34],[-198.91,-457.69]]},{id:"way/1448565639",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-200.19,-471.9],[-196.38,-471.18],[-198.91,-457.69],[-200.71,-448.04],[-205.5,-422.52],[-209.31,-423.22],[-200.19,-471.9]]},{id:"way/1448565640",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-237.45,-457.71],[-239.41,-448.11],[-229.72,-446.13],[-230.47,-442.46],[-227.79,-441.93],[-225.59,-441.47],[-219.55,-440.25],[-217.79,-448.83],[-223.12,-449.91],[-222.16,-454.6],[-237.45,-457.71]]},{id:"way/1448565641",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-230.47,-442.46],[-227.79,-441.93],[-225.59,-441.47],[-228.47,-426.8],[-233.36,-427.71],[-230.47,-442.46]]},{id:"way/1448565648",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-307.31,-422.99],[-281.3,-418.26],[-279.27,-429.49],[-292.18,-431.84],[-290.95,-438.61],[-304.04,-440.98],[-307.31,-422.99]]},{id:"way/1448565649",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-302.41,-449.65],[-303.82,-442.31],[-291.8,-440],[-290.39,-447.35],[-302.41,-449.65]]},{id:"way/1448565656",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-245.5,-363.45],[-246.08,-360.64],[-240.85,-359.57],[-240.26,-362.38],[-245.5,-363.45]]},{id:"way/1448565657",name:"",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-257.9,-294.27],[-253.89,-293.61],[-253.04,-298.72],[-257.05,-299.37],[-257.9,-294.27]]},{id:"way/1448565658",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-258,-301.34],[-259.11,-294.72],[-270.35,-296.59],[-269.24,-303.21],[-258,-301.34]]},{id:"way/1448567915",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-186.4,-455.34],[-183.9,-468.96],[-180.58,-468.37],[-183.08,-454.73],[-186.4,-455.34]]},{id:"way/1451046458",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-171.32,-298.48],[-173.89,-282.43],[-138.82,-276.81],[-136.25,-292.87],[-171.32,-298.48]]},{id:"way/1459175358",name:"",building:"apartments",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[487.07,607.64],[486.25,619.48],[498.28,620.38],[499.18,608.5],[487.07,607.64]]},{id:"way/1459175359",name:"",building:"apartments",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[499.18,608.5],[498.28,620.38],[510.01,621.28],[510.91,609.39],[499.18,608.5]]},{id:"way/1459434179",name:"",building:"apartments",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[488.63,590],[487.75,601.6],[500.15,602.53],[501.03,590.93],[488.63,590]]},{id:"way/1459434180",name:"",building:"apartments",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[501.03,590.93],[500.15,602.53],[511.35,603.38],[512.23,591.78],[501.03,590.93]]},{id:"way/1465116761",name:"",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[510.9,-158.27],[513.94,-158.05],[513.66,-154.24],[510.63,-154.47],[510.9,-158.27]]},{id:"way/1469333483",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[90.54,-51.62],[89.12,-26.42],[105.63,-25.48],[107.04,-50.68],[90.54,-51.62]]},{id:"way/1478525652",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[382.46,42.46],[384.35,40.45],[386.24,40.62],[386.48,44.41],[382.57,44.03],[382.52,43.19],[382.46,42.46]]},{id:"way/1491373708",name:"",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[187.81,-445.51],[186.96,-438.14],[191.77,-437.59],[192.62,-444.96],[187.81,-445.51]]},{id:"way/1491373709",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[199.54,-421.1],[208.91,-420.44],[208.4,-413.03],[203.74,-413.35],[199.02,-413.69],[199.54,-421.1]]},{id:"way/1549824810",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[37.78,-329.67],[40.48,-329.46],[46.15,-329.02],[50.25,-328.69],[51.26,-341.44],[46.39,-341.83],[36.97,-342.58],[37.67,-351.35],[33.65,-351.67],[28.95,-352.04],[27.91,-338.99],[27.25,-330.51],[37.78,-329.67]]},{id:"way/1549824811",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-38.89,-316.73],[-39.34,-311.01],[-40.2,-299.36],[-31.48,-298.69],[-18.05,-297.67],[-12.74,-297.26],[-11.94,-308.62],[-11.51,-314.02],[-18.78,-314.6],[-18.99,-311.97],[-24.15,-312.38],[-29.07,-312.76],[-28.83,-315.94],[-38.89,-316.73]]},{id:"way/1582237158",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-368.62,-72.66],[-371.72,-71.01],[-373.02,-68.81],[-372.61,-66.96],[-371.16,-64.06],[-355.78,-61.16],[-354.12,-69.91],[-368.62,-72.66]]},{id:"way/537588635",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[566.49,718.25],[565.56,732.35],[576.82,733.09],[577.75,718.99],[566.49,718.25]]},{id:"way/537588636",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[555.03,717.48],[554.09,731.61],[565.56,732.35],[566.49,718.25],[555.03,717.48]]},{id:"way/537588637",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[567.15,699.62],[566.23,713.73],[577.48,714.47],[578.41,700.37],[567.15,699.62]]},{id:"way/537588638",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[555.69,698.86],[554.75,712.98],[566.23,713.73],[567.15,699.62],[555.69,698.86]]},{id:"way/537588639",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[568.11,675.4],[567.19,689.49],[578.44,690.24],[579.37,676.14],[568.11,675.4]]},{id:"way/537588640",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[556.65,674.62],[555.71,688.76],[567.19,689.49],[568.11,675.4],[556.65,674.62]]},{id:"way/537588641",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[568.88,656.74],[567.96,670.84],[579.21,671.58],[580.14,657.48],[568.88,656.74]]},{id:"way/537588642",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[557.41,655.96],[556.48,670.1],[567.96,670.84],[568.88,656.74],[557.41,655.96]]},{id:"way/537588643",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[541.77,655.01],[540.83,669.11],[552.1,669.85],[553.03,655.75],[541.77,655.01]]},{id:"way/537588644",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[530.3,654.24],[529.37,668.37],[540.83,669.11],[541.77,655.01],[530.3,654.24]]},{id:"way/537588645",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[540.8,673.47],[539.87,687.57],[551.13,688.31],[552.07,674.21],[540.8,673.47]]},{id:"way/537588646",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[529.34,672.7],[528.4,686.83],[539.87,687.57],[540.8,673.47],[529.34,672.7]]},{id:"way/537588647",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[540.42,698.09],[539.49,712.19],[550.75,712.93],[551.68,698.83],[540.42,698.09]]},{id:"way/537588648",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[528.96,697.32],[528.03,711.45],[539.49,712.19],[540.42,698.09],[528.96,697.32]]},{id:"way/537588649",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[539.27,716.17],[538.33,730.27],[549.6,731.01],[550.53,716.91],[539.27,716.17]]},{id:"way/537588650",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[527.8,715.4],[526.87,729.52],[538.33,730.27],[539.27,716.17],[527.8,715.4]]},{id:"way/537588651",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[570.61,625.96],[569.69,640.07],[580.94,640.8],[581.87,626.71],[570.61,625.96]]},{id:"way/537588652",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[559.15,625.2],[558.21,639.32],[569.69,640.07],[570.61,625.96],[559.15,625.2]]},{id:"way/537588653",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[543.69,623.85],[542.76,637.95],[554.02,638.69],[554.94,624.59],[543.69,623.85]]},{id:"way/537588654",name:"",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[532.23,623.08],[531.29,637.21],[542.76,637.95],[543.69,623.85],[532.23,623.08]]},{id:"way/601728089",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[254.5,-190.08],[253.94,-184.49],[259.13,-183.98],[259.67,-189.57],[254.5,-190.08]]},{id:"way/601728090",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[127.76,-196.57],[127.29,-186.23],[140.16,-185.64],[140.63,-195.99],[127.76,-196.57]]},{id:"way/633395542",name:"",building:"dormitory",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[94.42,460.39],[92.79,481.37],[110.22,482.38],[111.82,461.69],[94.42,460.39]]},{id:"way/633395544",name:"",building:"apartments",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[216.66,438.31],[215.83,448.93],[229.16,448.93],[229.36,454.98],[218.33,453.11],[217.7,455.81],[237.26,458.81],[239.17,443.71],[230.19,443.31],[230.19,440.39],[227.07,438.1],[216.66,438.31]]},{id:"way/633395547",name:"",building:"residential",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[239.17,443.71],[237.26,458.81],[242.68,459.63],[244.15,443.93],[239.17,443.71]]},{id:"way/633395550",name:"",building:"residential",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[244.57,440.39],[244.15,443.93],[242.68,459.63],[245.33,460.03],[247.69,460.4],[248.1,458.32],[249.3,440.89],[244.57,440.39]]},{id:"way/633395557",name:"",building:"residential",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[258.53,446.03],[256.43,458.73],[256.65,461.02],[261.04,461.57],[262.65,446.42],[258.53,446.03]]},{id:"way/633395560",name:"",building:"residential",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[262.65,446.42],[261.04,461.57],[266.8,462.28],[267.27,446.85],[262.65,446.42]]},{id:"way/633395562",name:"",building:"apartments",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[267.27,446.85],[266.8,462.28],[276.86,463.51],[277.06,460.4],[287.15,459.06],[287.15,452.88],[287.2,448.93],[287.26,443.99],[275.81,444.77],[275.19,440.19],[271.86,439.36],[271.64,444.77],[267.27,444.98],[267.27,446.85]]},{id:"way/633395574",name:"",building:"residential",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[277.06,460.4],[276.86,463.51],[277.48,468.51],[279.97,468.31],[281.64,469.35],[293.72,469.56],[295.6,469.35],[294.35,458.1],[287.15,459.06],[277.06,460.4]]},{id:"way/633395601",name:"",building:"yes",levels:1,height:3.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[215.49,471.65],[215.21,483.24],[212.65,483.17],[212.56,486.81],[221,487.02],[221.27,476.07],[218.45,476],[218.55,471.72],[215.49,471.65]]},{id:"way/633395602",name:"",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[226.08,468.28],[226.06,469.45],[225.68,470.55],[224.98,471.48],[223.95,472.19],[222.75,472.51],[221.51,472.42],[220.36,471.93],[219.45,471.1],[218.86,469.99],[218.66,468.77],[218.88,467.54],[219.48,466.45],[220.42,465.63],[221.56,465.16],[222.8,465.09],[224,465.44],[225.02,466.15],[225.74,467.17],[226.08,468.28]]},{id:"way/683948907",name:"",building:"roof",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[17.56,479.29],[30.37,480.26],[25.97,539.04],[13.16,538.08],[17.56,479.29]]},{id:"way/881530952",name:"",building:"university",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-246.26,-222.42],[-249.13,-205.54],[-252.67,-206.14],[-252.96,-204.47],[-269.3,-207.24],[-268.95,-209.33],[-271.85,-209.83],[-271.35,-212.71],[-273.16,-213.01],[-276.08,-213.51],[-274.3,-224.03],[-273.77,-227.09],[-271.67,-226.75],[-270.65,-226.57],[-268.8,-226.26],[-249.51,-222.97],[-246.26,-222.42]]},{id:"way/251630471",name:"\u5927\u5730\u5DE5\u7A0B\u9928",building:"university",levels:8,height:15,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[402.48,-92.69],[344.86,-97.16],[346.23,-114.76],[375.91,-112.44],[377.03,-126.86],[347.76,-129.14],[348.89,-143.73],[406.09,-139.27],[402.48,-92.69]]},{id:"way/321959793",name:"\u5DE5\u7A0B\u79D1\u5B78\u7CFB\u65B0\u9928",building:"university",levels:7,height:25,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[319.38,268.84],[319.08,272.13],[325.21,273.15],[323.87,274.25],[323.06,276.44],[323.67,278.73],[326.05,280.43],[326.22,282.67],[340.66,283.72],[340.54,281.6],[365.52,283.64],[368.38,283.61],[371.75,280.89],[372.08,276.56],[370.49,274.18],[366.54,272.85],[367.8,258.15],[368.14,254.13],[366.27,254.03],[366.39,251.55],[351.43,250.4],[350.48,266.48],[341.94,266.11],[337.94,267.95],[330.97,269.74],[319.38,268.84]]},{id:"way/251634980",name:"\u5DE5\u696D\u8A2D\u8A08\u7CFB\u4E8C\u9928",building:"university",levels:4,height:14,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-317.83,-181.07],[-321.49,-161.01],[-266.61,-150.99],[-262.91,-171.2],[-288.59,-175.9],[-288.08,-178.67],[-290.1,-179.04],[-292.27,-179.44],[-292.81,-176.5],[-317.83,-181.07]]},{id:"way/251634981",name:"\u5DE5\u696D\u8A2D\u8A08\u7CFB\u9928\uFF5C\u5927\u6210\u9928",building:"university",levels:2,height:7,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-247.87,-108.59],[-251.37,-89.08],[-207.04,-81.12],[-207.37,-79.32],[-199.34,-77.87],[-199.01,-79.72],[-154.58,-71.73],[-151.01,-91.57],[-191.54,-98.85],[-191.12,-101.19],[-206.14,-103.88],[-206.62,-101.18],[-247.87,-108.59]]},{id:"way/251630463",name:"\u5DE5\u5B78\u9662\u53CA\u7CFB\u7D71\u7CFB\u9928",building:"university",levels:8,height:15,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[545.41,307.14],[553.24,307.63],[553.37,305.76],[567.3,306.65],[567.08,310.09],[592.55,311.74],[592.78,308.43],[596.08,308.66],[596.91,296.28],[592.8,296],[594.44,271.97],[597.17,272.16],[597.87,262.1],[594.66,261.88],[594.92,258.33],[586.5,257.73],[586.36,259.67],[580.36,259.22],[580.57,256.26],[556.74,254.5],[548.85,253.92],[548,265.4],[551.27,265.63],[550.94,270.02],[549.23,269.9],[546.52,280.33],[547.77,291.38],[549.64,291.49],[549.1,300.1],[545.88,299.9],[545.41,307.14]]},{id:"way/251597253",name:"\u4E2D\u6B63\u5802",building:"university",levels:2,height:7,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-22.7,257.26],[-30.77,258.81],[-37.97,260.14],[-46.25,260.92],[-54.67,260.77],[-62.83,259.8],[-70.24,258.3],[-77.01,256.24],[-84.01,253.52],[-91.08,250.07],[-100.57,244.55],[-90.69,192.56],[-87.99,191.78],[-80.42,190.01],[-72.72,188.94],[-64.97,188.59],[-57.21,188.93],[-49.51,190],[-42.49,191.6],[-35.64,193.8],[-28.99,196.57],[-22.61,199.89],[-16.01,203.9],[-12.95,205.88],[-22.7,257.26]]},{id:"way/296604441",name:"\u516D\u4E5DKV\u8B8A\u96FB\u7AD9",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[458.07,-160.4],[486.94,-158.07],[486.13,-148.08],[457.27,-150.4],[458.07,-160.4]]},{id:"way/251595850",name:"\u5316\u5B78\u5DE5\u7A0B\u7CFB\u9928",building:"university",levels:13,height:30,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[442.92,93.95],[493.53,98.21],[491.28,125],[490.29,136.79],[494.14,137.11],[493.08,149.73],[490.21,149.49],[489.89,153.35],[441.64,149.3],[443.51,127.08],[441.34,126.9],[442.18,116.92],[446.64,117.3],[447.1,111.82],[441.46,111.35],[442.92,93.95]]},{id:"way/252079980",name:"\u5316\u5B78\u7CFB",building:"university",levels:2,height:8,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[145.71,81.58],[142.83,119.64],[131,118.78],[133.99,78.68],[130.19,78.39],[131.21,64.84],[138.99,65.43],[138.88,66.87],[218.68,72.97],[218.79,71.67],[227.29,72.32],[226.25,85.84],[222.17,85.53],[219.01,126.57],[213.18,126.18],[207.3,125.75],[208.13,114.31],[210.31,86.62],[181.19,84.41],[180.71,90.9],[173.8,90.38],[174.3,83.73],[145.71,81.58]]},{id:"way/251634979",name:"\u592A\u5B50\u5B78\u820D",building:"dormitory",levels:14,height:49,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[100.24,384.67],[88.77,383.76],[89.47,376.54],[82.43,375.79],[78.86,376.58],[64.27,377.44],[52.84,375.49],[44.26,372.35],[43.7,380.36],[37.97,379.6],[38.34,372.15],[26.82,370.86],[24.81,394.66],[36.65,395.58],[35.32,409.92],[86.73,414.15],[88.08,399.18],[98.84,399.98],[100.24,384.67]]},{id:"way/251630473",name:"\u6C34\u5229\u7CFB",building:"university",levels:4,height:15,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[288.5,-166.77],[325.28,-163.67],[343.07,-162.17],[357.3,-160.98],[362.57,-160.53],[364.5,-183.5],[290.43,-189.72],[289.15,-174.52],[288.5,-166.77]]},{id:"way/587401989",name:"\u6C34\u5229\u7CFB\u65B0\u9928",building:"university",levels:7,height:24.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[373.19,-184.2],[370.23,-157.47],[372.99,-157.17],[394,-154.83],[395.7,-154.65],[396.73,-163.85],[419.6,-161.31],[421.59,-179.21],[400.98,-181.51],[401.39,-185.16],[389.43,-186.48],[373.19,-184.2]]},{id:"way/252083018",name:"\u7259\u91AB\u7CFB",building:"university",levels:4,height:15,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[157.18,-200.36],[156.17,-186.58],[170.34,-185.55],[167.36,-183.77],[168.74,-182.3],[175.93,-181.79],[176.16,-184.94],[193.5,-183.7],[193.17,-179.08],[195.01,-177.02],[196.85,-178.67],[204.57,-178.03],[204.3,-174.61],[235.67,-172.07],[237.64,-174.24],[235.49,-176.19],[236.83,-194.53],[157.18,-200.36]]},{id:"way/255784236",name:"\u53F0\u6587\u7CFB",building:"university",levels:1,height:3.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-242.75,-375.18],[-254.86,-377.58],[-257.19,-365.74],[-245.5,-363.45],[-246.08,-360.64],[-260.33,-363.58],[-260.79,-361.36],[-268.68,-362.98],[-270.56,-353.92],[-262.75,-352.32],[-263.85,-346.95],[-246.21,-343.31],[-230.57,-340.08],[-227.14,-356.75],[-240.85,-359.57],[-240.26,-362.38],[-233.31,-361.02],[-230.97,-372.84],[-237.81,-374.2],[-236.07,-383.4],[-203.23,-377.14],[-200.29,-392.61],[-233.37,-398.92],[-230.97,-411.66],[-193.01,-404.57],[-190.2,-419.65],[-205.5,-422.52],[-200.71,-448.04],[-181.35,-444.42],[-170.88,-442.46],[-169.08,-452.12],[-183.08,-454.73],[-186.4,-455.34],[-198.91,-457.69],[-196.38,-471.18],[-183.9,-468.96],[-180.58,-468.37],[-164.03,-465.4],[-162.15,-475.87],[-199.98,-482.66],[-201.86,-472.19],[-200.19,-471.9],[-209.31,-423.22],[-228.47,-426.8],[-225.59,-441.47],[-219.55,-440.25],[-217.79,-448.83],[-223.12,-449.91],[-222.16,-454.6],[-237.45,-457.71],[-239.41,-448.11],[-229.72,-446.13],[-230.47,-442.46],[-233.36,-427.71],[-257.15,-432.14],[-259.97,-417.07],[-236.17,-412.63],[-238.55,-399.89],[-264.68,-404.87],[-267.62,-389.41],[-241.03,-384.34],[-242.75,-375.18]]},{id:"way/1448567914",name:"\u53F0\u6587\u8B1B\u5802",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-184.88,-393.56],[-163.08,-389.75],[-160.47,-404.66],[-182.27,-408.48],[-184.88,-393.56]]},{id:"way/739608786",name:"\u53F0\u7063\u534A\u5C0E\u9AD4\u7814\u7A76\u4E2D\u5FC3\u53F0\u5357\u57FA\u5730",building:"university",levels:8,height:28,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-324.74,-328.35],[-327.85,-310.23],[-303.96,-306.13],[-295.51,-304.68],[-294.86,-308.41],[-275.22,-305.05],[-273.51,-315.04],[-293.71,-318.51],[-292.97,-322.91],[-324.74,-328.35]]},{id:"way/251595455",name:"\u672A\u4F86\u9928",building:"university",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[175.74,395.65],[177.12,376.87],[190.75,377.88],[191.92,362.05],[177.49,360.99],[126.93,357.26],[125.78,372.82],[162.1,375.49],[161.43,384.5],[160.7,394.55],[169.84,395.22],[175.74,395.65]]},{id:"way/712450405",name:"\u751F\u79D1\u5927\u6A13",building:"university",levels:12,height:42,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-151.5,-497.37],[-82.47,-487.4],[-85.37,-467.35],[-89.62,-467.97],[-85.36,-445.86],[-87.44,-433.27],[-153.54,-420.56],[-152.63,-434.27],[-107.46,-443.23],[-101.78,-450.6],[-105.17,-462.69],[-104.03,-470.58],[-106.52,-470.94],[-154.32,-477.84],[-151.5,-497.37]]},{id:"way/319257645",name:"\u751F\u91AB\u5353\u7FA4\u5927\u6A13",building:"university",levels:11,height:38.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[355.71,-411.92],[410.44,-407.82],[423.29,-406.86],[422.47,-395.89],[422.25,-392.99],[422.01,-389.71],[413.45,-390.34],[412.77,-381.12],[421.45,-380.47],[420.8,-370.94],[420.33,-365.45],[352.6,-370.52],[353.53,-382.4],[355.71,-411.92]]},{id:"way/251595731",name:"\u5149\u5FA9\u7B2C\u4E00\u5BBF\u820D",building:"dormitory",levels:10,height:35,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-376.28,-14.36],[-376.66,-11.7],[-379.44,-12.1],[-380.05,-7.97],[-377.94,-7.66],[-378.35,-4.86],[-374.34,-4.27],[-374.55,-2.86],[-373.23,-2.67],[-372.89,-1.41],[-358.8,1.46],[-359.28,3.78],[-355.62,6.67],[-352.83,5.64],[-348.02,18.79],[-346.66,18.29],[-346.14,19.71],[-344.7,19.18],[-343.37,22.79],[-341.56,22.11],[-342.02,20.88],[-338.43,19.53],[-337.87,21.02],[-335.85,20.25],[-337.03,17.14],[-334.92,16.34],[-335.45,14.95],[-333.89,14.35],[-339.07,.98],[-337.15,.23],[-336.83,-4.88],[-338.4,-6.36],[-335.71,-9.21],[-327.96,-17.41],[-328.71,-18.55],[-327.68,-19.83],[-329.2,-21.04],[-327.14,-23.61],[-328.74,-24.89],[-333,-28.31],[-334.27,-29.32],[-336.34,-26.73],[-338.02,-28.07],[-338.88,-27.01],[-340.49,-26.95],[-348.38,-17.87],[-347.52,-16.71],[-348.37,-16.07],[-352.31,-18.53],[-356.35,-17.01],[-356.4,-12.91],[-357.31,-14.03],[-368.4,-15.85],[-369.93,-15.5],[-372.08,-15.82],[-372.38,-13.79],[-376.28,-14.36]]},{id:"way/251595447",name:"\u5149\u5FA9\u7B2C\u4E8C\u5BBF\u820D",building:"dormitory",levels:10,height:35,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-339.51,-65.87],[-340.09,-62.45],[-340.95,-57.41],[-338.64,-57.02],[-339.18,-53.8],[-335.23,-53.12],[-335.75,-50.05],[-316.74,-46.81],[-314.61,-41.51],[-311.69,-34.2],[-307.31,-23.25],[-305.77,-23.87],[-304.92,-21.72],[-303.95,-19.26],[-290.67,-24.51],[-291.67,-27.03],[-292.87,-30.07],[-291.47,-30.62],[-299.1,-49.93],[-298.87,-52.29],[-285.5,-68.56],[-286.67,-69.53],[-283.62,-73.24],[-292.04,-80.16],[-294.93,-76.64],[-296.8,-78.18],[-310.07,-62.05],[-312.15,-61.21],[-339.51,-65.87]]},{id:"way/251630482",name:"\u5149\u5FA9\u7B2C\u4E09\u5BBF\u820D",building:"dormitory",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-369.23,-101.91],[-370.36,-95.46],[-366.57,-94.79],[-367.52,-89.37],[-354.05,-87],[-354.44,-84.76],[-349.27,-83.85],[-344.3,-82.97],[-343.94,-85.06],[-325.97,-81.9],[-323.86,-93.93],[-369.23,-101.91]]},{id:"way/321973950",name:"\u6210\u5927\u6536\u4FE1\u5BA4",building:"college",levels:1,height:4,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[109.99,264.72],[122.26,265.45],[121.48,278.5],[109.21,277.77],[109.99,264.72]]},{id:"way/555782023",name:"\u6210\u5927\u5275\u610F\u57FA\u5730 C-Hub",building:"university",levels:6,height:21,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-338.92,-250.96],[-335.42,-260.54],[-314.34,-257.08],[-314.05,-260.21],[-308.34,-259.21],[-296.3,-257.09],[-290.4,-256.07],[-285.19,-252.4],[-288.31,-242.34],[-291.31,-242.93],[-338.92,-250.96]]},{id:"way/643644123",name:"\u6210\u5927\u65B0\u5EFA\u6E38\u6CF3\u6C60\u66A8\u7403\u985E\u5834\u9928",building:"sports_hall",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[61.13,476.45],[63.84,433.11],[20.85,430.61],[18.42,476.26],[61.13,476.45]]},{id:"way/252925606",name:"\u6210\u5927\u6703\u9928",building:"apartments",levels:14,height:49,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[29.11,322.94],[28.79,327.36],[29.85,329.95],[28.84,344.75],[40.87,346.02],[40.26,352.37],[58.06,354.12],[57.66,359.02],[74,359.79],[81.5,361.59],[87.39,363.72],[88.22,350.82],[98.71,351.63],[100.8,324.87],[42.51,320.3],[40.56,318.75],[37.68,317.77],[33.77,318.23],[30.74,320.28],[29.11,322.94]]},{id:"way/278190077",name:"\u6210\u529F\u5927\u5B78\u8CC7\u8A0A\u65B0\u9928",building:"university",levels:12,height:40,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[325.24,172.88],[327.46,174.81],[358.32,185.46],[357.02,201.92],[344.1,201.58],[343.88,205.37],[351.79,205.36],[351.9,206.63],[361.83,206.73],[361.65,208.24],[373.26,207.97],[375.27,174.96],[373.07,172.58],[367.41,170.53],[363.78,169.63],[330.16,157.3],[326.4,158.88],[325.24,172.88]]},{id:"way/1012728637",name:"\u6210\u529F\u5275\u65B0\u4E2D\u5FC3 \u65FA\u5B8F\u9928",building:"school",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[126.27,388.93],[125.99,391.96],[124.45,409.79],[130.28,410.3],[128.23,433.86],[198.66,439.98],[200.42,418.3],[157.49,414.57],[148.6,413.8],[149.51,403.99],[150.69,391.06],[126.27,388.93]]},{id:"way/255652339",name:"\u6210\u529F\u5EF3",building:"university",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-248.08,74.35],[-248.52,76.89],[-251.58,94.69],[-259.42,93.34],[-259.75,95.31],[-253.16,96.45],[-254,101.31],[-258.11,100.61],[-258.8,104.69],[-255.23,105.3],[-256,109.86],[-261.43,108.94],[-261.89,111.64],[-256.54,112.56],[-259.41,129.32],[-257.74,129.6],[-258.16,132],[-225.38,137.61],[-222.12,118.51],[-220.41,118.81],[-219.7,114.72],[-215.52,115.43],[-211.7,93.03],[-223.77,90.96],[-222.41,83.06],[-214.87,84.35],[-214.37,81.4],[-221.84,80.12],[-221.49,78.09],[-222.83,77.86],[-222.54,76.12],[-224.91,75.72],[-224.55,73.57],[-223.73,73.72],[-222.61,67.16],[-243.33,63.61],[-244.28,69.12],[-242.94,69.35],[-243.66,73.52],[-246.54,73.03],[-246.79,74.57],[-248.08,74.35]]},{id:"way/776926205",name:"\u8003\u53E4\u5B78\u7814\u7A76\u6240",building:"university",levels:2,height:7,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-283.68,-389.4],[-285.28,-378.88],[-315.21,-383.42],[-313.61,-393.94],[-283.68,-389.4]]},{id:"way/1031062650",name:"\u8003\u53E4\u5B78\u7814\u7A76\u6240(\u88AB\u670D\u5EAB)",building:"university",levels:2.5,height:8.75,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-316.39,-360.19],[-293.47,-356.77],[-295.04,-344.75],[-318.15,-347.99],[-316.39,-360.19]]},{id:"way/251597090",name:"\u6750\u6599\u7CFB",building:"university",levels:3,height:8,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[329.06,57.78],[330.01,44.82],[289.81,41.85],[290.06,38.58],[284.89,38.21],[285.89,24.62],[291.19,25.01],[291.47,21.34],[331.74,24.31],[332.59,12.75],[273.04,8.35],[269.72,53.39],[329.06,57.78]]},{id:"way/313792803",name:"\u6750\u6599\u79D1\u5B78\u53CA\u5DE5\u7A0B\u5B78\u7CFB\u5927\u6A13",building:"university",levels:12,height:40,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[340.83,9.63],[338.7,10.22],[337.07,11.53],[336.28,13.66],[332.82,59.63],[344.06,60.6],[345.99,31.75],[368.63,38.74],[367.24,43.07],[365.3,43.4],[363.92,45.74],[362.45,65.57],[357.69,79.64],[361.07,84.04],[358.04,94.97],[360.29,99.6],[357.85,111.23],[376.34,105.87],[382.67,107.79],[382.71,104.91],[383.72,84.88],[387.77,81.52],[386.48,44.41],[382.57,44.03],[375.38,43.34],[375.55,41.46],[380.05,42.37],[382.46,42.46],[384.35,40.45],[385.27,36.6],[385.73,30.45],[384.96,26.53],[382.1,24.58],[340.83,9.63]]},{id:"way/1449552085",name:"\u7CFB\u7D71\u5DE5\u4F5C\u5BA4",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[574.39,-316.92],[573.48,-308.09],[550.84,-310.42],[551.74,-319.24],[574.39,-316.92]]},{id:"way/251595921",name:"\u5947\u7F8E\u5927\u6A13/\u96FB\u6A5F\u5DE5\u7A0B\u7CFB",building:"university",levels:11,height:32,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[455.88,267.48],[469.91,268.13],[477.4,268.47],[483.79,268.76],[482.89,288.17],[481.44,288.11],[480.97,298.45],[478.69,300.1],[476.7,300],[475.04,298.86],[474.29,297.3],[467.07,296.78],[466.94,298.47],[434.73,296.17],[434.89,293.9],[432.17,293.7],[430.26,291.73],[429.81,289.53],[430.5,287.36],[431.95,285.96],[433.84,285.34],[433.93,283.63],[433.99,282.25],[431.92,282.16],[432.28,274.5],[436.17,274.68],[436.23,273.32],[451.76,274.04],[451.97,269.19],[455.78,269.37],[455.88,267.48]]},{id:"way/1459444644",name:"\u6771\u5BE7\u5B78\u751F\u5BBF\u820D",building:"dormitory",levels:9,height:31.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[452.53,586.82],[478.6,586.42],[479.44,619.74],[478.49,635.98],[470.81,636.48],[471.11,648.55],[515.64,649.26],[515.74,659.31],[518.79,659.33],[518.97,666.35],[515.52,666.26],[515.83,669.52],[481.22,669.26],[482.4,679.79],[483.57,677.97],[484.92,675.66],[487.48,676.08],[487.88,678.66],[487,682.6],[512.8,689.85],[512.16,692.27],[520,694.29],[518.81,700.5],[520.43,701.62],[518.36,712.6],[472.22,699.7],[474.09,693.59],[470.58,690.68],[459,657.47],[457.81,649.75],[456.25,637.54],[451.97,606],[452.53,586.82]]},{id:"way/251639577",name:"\u6CBB\u7642\u7CFB",building:"university",levels:4,height:14,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[351.53,-303.47],[350.12,-289],[375.04,-286.59],[373.2,-267.68],[399.21,-265.16],[400.9,-282.62],[388.27,-283.84],[389.11,-292.52],[379.9,-293.41],[380.6,-300.66],[351.53,-303.47]]},{id:"way/252925607",name:"\u793E\u79D1\u9662",building:"university",levels:9,height:31.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-156.27,-342.33],[-159.4,-323.42],[-109.69,-315.2],[-108.18,-324.33],[-102.6,-323.41],[-100.85,-334.02],[-120.31,-337.23],[-117.09,-356.68],[-101.43,-354.09],[-98.6,-371.14],[-120.11,-374.7],[-138.3,-377.71],[-141.13,-360.51],[-121.83,-357.31],[-125.16,-337.19],[-156.27,-342.33]]},{id:"way/1285078800",name:"\u7A7A\u8ABF\u6A5F\u623F",building:"service",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[1.19,269.88],[1.98,271.08],[3.14,271.93],[4.52,272.34],[5.95,272.26],[7.28,271.68],[8.32,270.69],[8.96,269.41],[9.12,267.97],[8.79,266.58],[7.99,265.38],[6.83,264.52],[5.46,264.11],[4.03,264.2],[2.71,264.76],[1.66,265.75],[3.83,252.06],[-7.76,250.2],[-11.02,270.43],[.88,272],[1.19,269.88]]},{id:"way/252925615",name:"\u82B8\u9752\u8ED2\u5B78\u751F\u6D3B\u52D5\u4E2D\u5FC3",building:"university",levels:2,height:7,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[164.15,470.52],[202.43,473.6],[201.53,484.73],[197.51,484.41],[196.94,491.6],[178.37,490.11],[177.37,502.51],[198.69,504.24],[197.86,514.52],[158.4,511.34],[159.23,500.96],[171.34,501.94],[173.04,480.86],[163.38,480.08],[164.15,470.52]]},{id:"way/1363613856",name:"\u8FD1\u6D77\u6C34\u6587\u4E2D\u5FC3",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[471,-327.78],[470.3,-315.84],[520.45,-312.91],[521.15,-324.84],[471,-327.78]]},{id:"way/340925670",name:"\u9580\u8A3A\u5927\u6A13",building:"hospital",levels:8,height:28,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-70.09,-313.41],[-68.34,-335.8],[-62.49,-335.33],[-62.15,-339.63],[-61.85,-343.46],[-57.43,-343.1],[-56.33,-357.07],[-53.53,-356.85],[-52.35,-371.79],[-46.29,-371.31],[29.99,-365.31],[29.11,-354.14],[28.95,-352.04],[27.91,-338.99],[27.25,-330.51],[37.78,-329.67],[37.37,-324.43],[34.98,-324.62],[33.45,-305.06],[-11.94,-308.62],[-11.51,-314.02],[-18.78,-314.6],[-18.99,-311.97],[-24.15,-312.38],[-29.07,-312.76],[-28.83,-315.94],[-38.89,-316.73],[-39.34,-311.01],[-70.09,-313.41]]},{id:"way/251634982",name:"\u5EFA\u7BC9\u7CFB\u9928",building:"university",levels:3,height:10.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-344.86,-227.59],[-345.22,-225.52],[-350.42,-198.24],[-339.71,-196.05],[-337.16,-195.56],[-335.02,-195.26],[-334.22,-199.94],[-333.65,-203.28],[-330.93,-219.1],[-329.46,-228.07],[-324.36,-227.23],[-327.02,-211.45],[-323.47,-210.85],[-323.79,-209.05],[-315.49,-207.61],[-309.01,-206.49],[-308.77,-208.8],[-306.15,-208.35],[-304.99,-215.03],[-301.48,-214.41],[-298.31,-213.87],[-298.74,-211.44],[-296.02,-210.97],[-296.49,-208.18],[-281.4,-205.61],[-281.08,-207.5],[-277.35,-206.87],[-276.08,-213.51],[-274.3,-224.03],[-277.45,-224.55],[-277.13,-226.46],[-293.05,-229.11],[-293.86,-227.27],[-295.78,-227.57],[-297.51,-227.84],[-291.31,-242.93],[-338.92,-250.96],[-341.82,-251.62],[-345.19,-233.32],[-345.4,-230.66],[-344.86,-227.59]]},{id:"way/252925612",name:"\u5EFA\u7BC9\u79D1\u6280\u5927\u6A13",building:"yes",levels:7,height:24.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-358.88,-142.42],[-359.99,-136.85],[-362.1,-137.05],[-363.97,-132.54],[-365.43,-126.94],[-366.08,-120.93],[-365.82,-115.04],[-363.77,-114.1],[-364.84,-109.96],[-330.68,-103.65],[-324.56,-136.58],[-339.9,-139.19],[-353.64,-141.53],[-358.88,-142.42]]},{id:"way/251630476",name:"\u79D1\u6280\u5927\u6A13",building:"university",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[468.06,440.56],[463.98,487.96],[453.02,487.01],[453.56,480.71],[446.29,480.08],[439.02,479.46],[420.5,477.86],[424.04,436.78],[468.06,440.56]]},{id:"way/252404220",name:"\u8ECD\u8A13\u5927\u6A13",building:"university",levels:2,height:7,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-208.73,28.83],[-210.78,39.84],[-212.73,50.33],[-236.44,45.92],[-256.73,42.15],[-252.74,20.65],[-232.45,24.42],[-208.73,28.83]]},{id:"way/251597477",name:"\u4FEE\u9F4A\u5927\u6A13 (\u6587\u5B78\u9662\u4FEE\u9F4A\u5927\u6A13)",building:"university",levels:9,height:31.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-61.32,-217.91],[-65.11,-197.21],[-60.02,-196.28],[-61.64,-187.43],[-33.36,-182.24],[-30.45,-198.07],[-25.75,-197.21],[-26.88,-191.03],[-22.92,-190.3],[-18.57,-189.5],[-17.53,-195.16],[-15.19,-194.72],[-14.77,-197.04],[-12.09,-196.56],[-11.1,-202.01],[11.64,-197.92],[10.75,-193.01],[39.73,-187.79],[42.05,-200.71],[39.99,-201.09],[41.41,-208.87],[9.23,-214.7],[8.56,-210.94],[-26.8,-217.37],[-27.78,-211.95],[-30.97,-212.54],[-30.29,-216.25],[-56.98,-221.15],[-57.7,-217.24],[-61.32,-217.91]]},{id:"way/1037047335",name:"\u5BB6\u5BF6\u91AB\u5B78\u7814\u7A76\u5BA4",building:"university",levels:3,height:10.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-298.26,-370.41],[-290.57,-369.09],[-292.33,-357.33],[-300.03,-358.65],[-298.26,-370.41]]},{id:"way/251662678",name:"\u683C\u81F4\u5802",building:"university",levels:2,height:8,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[161.04,181.72],[160.39,190.71],[163.68,190.96],[162.58,205.79],[159.58,205.57],[159.12,211.85],[181.95,213.53],[182.43,206.98],[178.13,206.65],[179.2,192.12],[183.02,192.39],[183.69,183.39],[161.04,181.72]]},{id:"way/296604304",name:"\u5065\u8EAB\u623F",building:"grandstand",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-420.88,104.96],[-418.61,105.49],[-417.69,100.37],[-411.52,101.51],[-409.51,101.89],[-411.18,111.7],[-409.98,111.88],[-410.66,116.13],[-411.11,118.62],[-411.81,122.6],[-413.12,122.41],[-414.9,131.99],[-417.01,131.65],[-423.22,130.63],[-422.16,125.68],[-424.59,125.34],[-420.88,104.96]]},{id:"way/199351780",name:"\u570B\u7ACB\u6210\u529F\u5927\u5B78\u535A\u7269\u9928",building:"university",levels:2,height:8,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[122.07,223.01],[163.26,226.47],[163.61,222.42],[171.05,223.04],[170.75,226.56],[212.93,230.11],[211.78,243.75],[168.41,240.09],[167.88,246.42],[162.54,245.97],[163.04,240.02],[120.94,236.48],[122.07,223.01]]},{id:"way/976403805",name:"\u555F\u7AEF\u9928",building:"university",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[485.56,162.89],[482.79,196.25],[437.48,192.49],[438.4,181.42],[440.25,159.13],[485.56,162.89]]},{id:"way/1306265772",name:"\u6559\u8077\u54E1\u5BBF\u820D",building:"apartments",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[594.02,534.75],[551.3,531.41],[552.25,519.16],[594.97,522.5],[594.02,534.75]]},{id:"way/251630469",name:"\u7406\u5316\u5BE6\u9A57\u5927\u6A13",building:"university",levels:7,height:15,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[44.5,97.12],[42.85,118.22],[95.66,122.34],[97.31,101.23],[78.74,99.79],[76.13,99.59],[73.42,99.38],[44.5,97.12]]},{id:"way/712450406",name:"\u7406\u5B78\u6559\u5B78\u5927\u6A13",building:"university",levels:9,height:31.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[72.45,-208.34],[66.94,-147.04],[91.68,-146.5],[90.8,-136.62],[90.58,-134.13],[65.29,-131.38],[64.48,-100.32],[114.77,-103.35],[118.34,-160.23],[98,-161.89],[99.1,-184.15],[123.02,-182.23],[124.94,-203.94],[72.45,-208.34]]},{id:"way/1449552082",name:"\u7522\u5B78\u5275\u65B0\u5927\u6A13",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[575.19,538.07],[590.13,539.46],[586.6,577.43],[571.65,576.04],[575.19,538.07]]},{id:"way/251597489",name:"\u7B2C\u4E00\u5B78\u751F\u6D3B\u52D5\u4E2D\u5FC3",building:"university",levels:5,height:17.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-189.28,84.65],[-191.73,86.44],[-195.23,85.88],[-198.74,79.72],[-209.16,77.96],[-211.7,93.03],[-215.52,115.43],[-202.08,117.72],[-200.38,107.64],[-196.81,108.24],[-199.03,121.42],[-188.94,123.12],[-175.13,125.45],[-162.79,114.19],[-134.07,118.96],[-134.01,118.57],[-133,112.48],[-125.57,113.71],[-124.79,108.96],[-132.55,107.68],[-130.84,97.36],[-143.26,95.3],[-141.81,86.56],[-149.55,85.28],[-149.99,87.93],[-156.73,92.69],[-174.4,90.07],[-174.99,87.14],[-183.69,88.89],[-189.28,84.65]]},{id:"way/251597222",name:"\u898F\u5283\u8A2D\u8A08\u5927\u6A13 (\u8010\u9707\u5927\u6A13)",building:"university",levels:6,height:21,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-350.79,-185.57],[-341.74,-183.88],[-339.16,-183.39],[-337.05,-182.99],[-337.45,-180.87],[-337.8,-178.97],[-342.19,-155.55],[-342.7,-152.86],[-343.22,-150.07],[-345.25,-150.45],[-356.96,-152.65],[-350.79,-185.57]]},{id:"way/251595453",name:"\u52DD\u4E00\u820D",building:"dormitory",levels:4,height:14,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[48.97,551.31],[47.98,562.02],[180.18,574.23],[181.17,563.51],[48.97,551.31]]},{id:"way/252079983",name:"\u52DD\u4E5D\u820D",building:"dormitory",levels:4,height:14,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[232.88,598.59],[231.9,611.5],[326.46,618.59],[327.43,605.67],[232.88,598.59]]},{id:"way/251597252",name:"\u52DD\u4E8C\u820D",building:"dormitory",levels:4,height:14,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[220.68,504.51],[220.3,509.16],[217.32,508.91],[217.13,511.28],[219.72,511.5],[219.4,515.33],[275.89,520.01],[276.15,516.9],[278.66,517.11],[278.93,513.89],[277.04,513.73],[277.42,509.22],[220.68,504.51]]},{id:"way/252079986",name:"\u52DD\u516B\u820D\u5317\u68DF",building:"dormitory",levels:10,height:35,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[243.3,536.37],[242.74,545.23],[245.39,545.4],[245.05,550.69],[268.95,552.18],[269.27,546.83],[271.99,547],[272.5,538.77],[269.78,538.6],[270.08,533.63],[246.58,532.17],[246.3,536.56],[243.3,536.37]]},{id:"way/252079985",name:"\u52DD\u516B\u820D\u5357\u68DF",building:"dormitory",levels:10,height:35,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[240.34,574.19],[239.54,583.04],[242.72,583.32],[242.27,588.28],[265.85,590.4],[266.3,585.41],[268.54,585.61],[269.3,577.19],[267.19,577],[267.69,571.45],[243.29,569.26],[242.83,574.41],[240.34,574.19]]},{id:"way/251597231",name:"\u52DD\u4E09\u820D",building:"dormitory",levels:4,height:14,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[225.91,463.94],[225.74,467.17],[226.08,468.28],[226.06,469.45],[225.68,470.55],[224.98,471.48],[225.31,475.63],[275.97,479.41],[276.71,468.07],[255.86,466.16],[255.71,462.22],[247.54,461.88],[245.33,461.79],[244.78,465.46],[225.91,463.94]]},{id:"way/252925605",name:"\u52DD\u516D\u820D\u5317\u68DF",building:"dormitory",levels:10,height:35,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[89.2,445.91],[88.86,450.36],[86.9,450.2],[86.48,455.84],[88.59,456],[88.41,458.24],[92.06,458.52],[91.93,460.2],[94.42,460.39],[111.82,461.69],[121.07,462.39],[121.53,456.23],[118.98,456.03],[119.32,451.5],[122.05,451.71],[122.32,448.19],[117.27,447.81],[117.41,445.88],[93.22,444.06],[93.06,446.2],[89.2,445.91]]},{id:"way/252925604",name:"\u52DD\u516D\u820D\u5357\u68DF",building:"dormitory",levels:10,height:35,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[86.89,481.02],[86.72,483.77],[84.14,483.62],[83.8,489.35],[85.82,489.46],[85.5,494.88],[99.41,495.7],[99.61,492.23],[103.89,492.48],[103.67,496.22],[118.9,497.11],[119.25,491.2],[117.46,491.1],[117.63,488.34],[119.5,488.45],[119.82,482.95],[110.22,482.38],[92.79,481.37],[86.89,481.02]]},{id:"way/251630477",name:"\u52DD\u56DB\u820D",building:"dormitory",levels:2,height:7,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[121.44,527.9],[119.57,547.24],[129.36,548.17],[129.99,541.69],[177.19,546.22],[176.68,551.66],[185.6,552.51],[187.35,534.25],[121.44,527.9]]},{id:"way/279047634",name:"\u52DD\u5229\u5065\u5EB7\u4F11\u9591\u4E2D\u5FC3",building:"university",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[211.44,531.14],[238.94,532.79],[236.09,580.07],[208.61,578.42],[211.44,531.14]]},{id:"way/254834700",name:"\u6E2C\u91CF\u7CFB\u6559\u5BA4",building:"university",levels:2,height:8,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[112.42,-16.6],[140.03,-14.55],[138.96,-.09],[111.35,-2.14],[112.42,-16.6]]},{id:"way/251630484",name:"\u6E2C\u91CF\u7CFB\u9928",building:"university",levels:3,height:12,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[175.46,9.75],[175.04,16.82],[174.65,22.24],[174.07,29.79],[203.19,31.82],[203.82,22.82],[210.24,23.27],[210.36,21.51],[233.91,23.13],[235.3,3.26],[211.76,1.63],[211.99,-1.74],[204.52,-2.26],[203.56,11.7],[175.46,9.75]]},{id:"way/251639575",name:"\u7D71\u4E00\u5065\u5EB7\u5927\u6A13",building:"university",levels:6,height:21,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[12.45,-456.1],[9.87,-424.53],[16.78,-423.96],[15.95,-413.74],[11.85,-414.08],[11.05,-404.21],[28.23,-402.81],[29.13,-413.73],[25.67,-414.02],[26.38,-422.68],[48.13,-420.9],[50.76,-452.96],[12.45,-456.1]]},{id:"way/252925610",name:"\u656C\u696D\u4E09\u820D\u5317\u68DF",building:"dormitory",levels:14,height:49,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[470.41,-383.2],[469.84,-376.55],[470.96,-376.46],[470.76,-374.05],[471.97,-373.95],[471.84,-372.39],[473.24,-372.27],[472.97,-368.98],[479.04,-368.45],[487.64,-367.72],[503.47,-366.42],[503.98,-372.42],[503.28,-372.48],[503.44,-374.46],[502.3,-374.55],[502.47,-376.5],[500.87,-376.63],[501.2,-380.6],[487.89,-381.73],[480.17,-382.37],[471.49,-383.11],[470.41,-383.2]]},{id:"way/252925609",name:"\u656C\u696D\u4E09\u820D\u5357\u68DF",building:"dormitory",levels:12,height:42,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[468.84,-350.27],[467.83,-350.36],[467.31,-343.92],[468.35,-343.83],[467.84,-337.67],[476.69,-336.94],[509.07,-334.31],[509.52,-339.85],[508.64,-339.92],[508.81,-342.05],[508.1,-342.11],[508.31,-344.59],[507.72,-344.65],[507.92,-347.07],[486.09,-348.87],[477.7,-349.54],[468.84,-350.27]]},{id:"way/252925611",name:"\u656C\u696D\u6821\u5340\u6559\u8077\u54E1\u55AE\u820D",building:"dormitory",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[514.81,-377.64],[512.95,-357.54],[521.1,-356.79],[520.62,-351.56],[529.62,-350.72],[530.08,-355.72],[535.83,-355.19],[536.56,-363.07],[547.22,-362.09],[546.54,-354.79],[553.05,-354.19],[552.46,-347.87],[563.21,-346.88],[563.83,-353.56],[570.49,-352.95],[572.28,-372.33],[514.81,-377.64]]},{id:"way/252925608",name:"\u656C\u696D\u7B2C\u4E8C\u5BBF\u820D",building:"dormitory",levels:3,height:10.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[466.92,-296.13],[465.76,-282.78],[504.33,-279.41],[505.49,-292.78],[466.92,-296.13]]},{id:"way/601728086",name:"\u65B0\u5712",building:"college",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[63.48,-3.97],[62.85,4.82],[64.18,4.92],[63.96,7.84],[71.72,8.4],[71.83,6.9],[87.06,8.02],[87.7,-.73],[89.77,-.58],[89.91,-2.65],[91.13,-2.56],[91.52,-7.84],[86.42,-8.2],[86.55,-9.97],[71.75,-11.05],[71.51,-7.76],[65.86,-8.17],[65.54,-3.83],[63.48,-3.97]]},{id:"way/587433017",name:"\u65B0K\u9928",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[480.17,-382.37],[480.54,-386.94],[471.86,-387.64],[471.49,-383.11],[470.96,-376.46],[470.76,-374.05],[470.04,-365.06],[468.84,-350.27],[468.35,-343.83],[467.84,-337.67],[467.62,-335.11],[476.47,-334.39],[476.69,-336.94],[477.7,-349.54],[486.09,-348.87],[487.64,-367.72],[479.04,-368.45],[480.17,-382.37]]},{id:"way/251597136",name:"\u7167\u5764\u7CBE\u5BC6\u5100\u5668\u5927\u6A13",building:"university",levels:11,height:38.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[560.16,89.02],[558.66,111.85],[558.07,120.89],[561.34,121.11],[572.75,121.85],[572.87,120.28],[597.61,121.91],[597.47,124.07],[606.36,124.66],[608.42,93.14],[600.92,92.65],[600.82,94.2],[574.34,92.46],[574.51,89.97],[563.21,89.22],[560.16,89.02]]},{id:"way/378626227",name:"\u8CC7\u5DE5\u7CFB",building:"university",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[320.11,204.07],[343.88,205.37],[344.1,201.58],[343.33,194.11],[341.69,194.02],[341.78,192.49],[338.25,192.29],[336.79,192.21],[336.85,191],[320.92,190.08],[320.11,204.07]]},{id:"way/251630468",name:"\u8CC7\u8A0A\u5927\u6A13",building:"university",levels:9,height:30,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[51,54.26],[50.65,58.32],[48.4,58.12],[46.12,84.38],[48.69,84.6],[48.4,88.01],[63.05,89.28],[63.36,85.71],[66.39,85.97],[66.53,84.28],[66.74,81.96],[66.97,79.4],[68.69,59.62],[65.22,59.31],[65.55,55.53],[51,54.26]]},{id:"way/319262002",name:"\u8CC7\u6E90\u7CFB",building:"university",levels:4,height:40,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[382.67,107.79],[376.34,105.87],[357.85,111.23],[328.55,119.75],[326.66,126.99],[331.34,133.32],[360.87,123.64],[361.31,126.04],[358.59,133.39],[359.38,139.87],[357.7,146.4],[356.85,149.68],[357.88,155.6],[358.08,160.6],[363.77,168.47],[367.55,169.05],[377.81,169.75],[378.87,156.18],[380.4,154.27],[382.11,152.15],[381.23,126.06],[367.33,124.58],[366.77,121.93],[373.72,120.56],[377.56,119.2],[379.31,117.61],[379.24,114.41],[381.28,114.62],[381.97,111.9],[382.67,107.79]]},{id:"way/1449552083",name:"\u8CC7\u6E90\u7CFB\u5132\u5B58\u5BA4",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[303,133.09],[302.5,139.55],[322.25,141.09],[322.75,134.63],[303,133.09]]},{id:"way/587396029",name:"\u8CC7\u6E90\u8CC7\u5DE5\u7A7A\u6A4B",building:"university",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[367.55,169.05],[367.41,170.53],[363.78,169.63],[363.77,168.47],[367.55,169.05]]},{id:"way/251597133",name:"\u96FB\u6A5F\u5DE5\u7A0B\u7CFB\u9928",building:"university",levels:13,height:35,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[436.43,197.64],[433.83,243.75],[431.89,243.63],[431.31,253.82],[469.63,255.97],[477.11,256.44],[481.73,256.68],[484.39,209.49],[480.5,209.27],[480.94,201.49],[442.39,199.31],[442.46,197.98],[436.43,197.64]]},{id:"way/505873699",name:"\u9756\u6CE2\u9580",building:"gatehouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[15.74,-87.26],[16.27,-83.17],[16.86,-78.71],[21.05,-79.26],[25.01,-79.78],[24.44,-84.15],[23.9,-88.33],[20.27,-87.85],[15.74,-87.26]]},{id:"way/251630465",name:"\u7D9C\u5408\u5927\u6A13(\u5149\u96FB\u7CFB)",building:"university",levels:4,height:24,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[36.62,237.58],[34.66,263.92],[44.9,264.69],[45.13,261.75],[47.63,261.92],[47.55,263.04],[76.26,265.16],[76.35,263.93],[78.67,264.1],[78.38,267.9],[88.75,268.67],[90.75,241.69],[80.41,240.92],[80.18,243.94],[77.65,243.75],[77.76,242.29],[48.81,240.13],[48.73,241.23],[46.83,241.1],[47.03,238.36],[36.62,237.58]]},{id:"way/319252632",name:"\u7DA0\u8272\u9B54\u6CD5\u5B78\u6821",building:"university",levels:4,height:14,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-221.69,-324.52],[-182.05,-318.3],[-176.09,-317.36],[-180.86,-286.97],[-226.45,-294.13],[-224.06,-309.32],[-221.69,-324.52]]},{id:"way/251623477",name:"\u6578\u5B78\u7CFB\u9928",building:"university",levels:5,height:15,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[112.18,6.39],[110.95,23.89],[136.37,25.67],[136.05,30.17],[150.8,31.2],[151.04,27.59],[170.91,28.98],[171.4,22.01],[174.65,22.24],[175.04,16.82],[173.21,16.69],[173.53,12.21],[171.94,10.59],[112.18,6.39]]},{id:"way/1549824814",name:"\u99D0\u885B\u8B66\u5BDF\u968A",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-18.78,-314.6],[-11.51,-314.02],[-11.11,-318.61],[-18.47,-319.18],[-18.78,-314.6]]},{id:"way/251597128",name:"\u5B78\u751F\u656C\u696D\u7B2C\u4E00\u5BBF\u820D",building:"dormitory",levels:16,height:56,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[511.35,-260.34],[555.99,-257.77],[554.83,-237.79],[554.65,-234.57],[534.52,-235.73],[527.23,-236.15],[510.02,-237.14],[511.35,-260.34]]},{id:"way/251596055",name:"\u6A5F\u68B0\u5DE5\u7A0B\u7CFB\u9928",building:"university",levels:12,height:42,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[601.17,215.57],[550.16,211.93],[553.03,171.73],[555.29,171.9],[555.96,162.56],[559.47,162.81],[560.03,155.07],[565.22,155.44],[605.26,158.3],[601.17,215.57]]},{id:"way/555897894",name:"\u6B77\u53F2\u6587\u7269\u9928",building:"yes",levels:1,height:3.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-14.28,-141.65],[-1.9,-139.56],[-7.18,-108.41],[-12.81,-109.37],[-19.57,-110.52],[-14.28,-141.65]]},{id:"way/251597380",name:"\u6B77\u53F2\u7CFB\u9928\uFF5C\u820A\u6587\u5B78\u9662\u5927\u6A13",building:"university",levels:2,height:7,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-106.43,-84.02],[-109.8,-65.5],[-65.71,-57.49],[-66.25,-54.54],[-58.07,-53.04],[-57.54,-55.98],[-13.86,-48.03],[-12.21,-58.4],[-10.46,-66.76],[-50.26,-74.01],[-49.76,-76.78],[-65.2,-79.58],[-65.75,-76.62],[-106.43,-84.02]]},{id:"way/251596111",name:"\u7E3D\u5716\u66F8\u9928",building:"university",levels:5,height:20,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[158.38,-152.25],[156.82,-129.63],[160.28,-126.26],[158.02,-95.56],[176.39,-94.18],[179.17,-91.87],[182.26,-90],[185.66,-88.6],[190.72,-87.39],[195.62,-87.53],[200.65,-88.59],[204.56,-90.26],[207.08,-91.82],[218.64,-91.09],[218.88,-94.21],[223.94,-93.84],[224.45,-100.87],[228.79,-100.54],[230.02,-117.48],[231.83,-142.39],[228.29,-142.65],[228.44,-144.74],[222.64,-145.15],[222.84,-148.11],[219.26,-148.36],[219.4,-150.49],[182.98,-153.02],[182.81,-150.56],[158.38,-152.25]]},{id:"way/251630474",name:"\u8077\u52D9\u5BBF\u820D",building:"dormitory",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[542.93,460.35],[542.14,493.59],[576.85,494.43],[577.65,461.2],[542.93,460.35]]},{id:"way/1306265766",name:"\u91AB\u5E2B\u5BBF\u820DA\u68DF",building:"apartments",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[586.14,-234.75],[597.04,-234.24],[596.89,-231.09],[632.47,-229.42],[632.63,-232.57],[644.95,-231.99],[644.46,-221.75],[626.76,-222.58],[626.63,-219.87],[600.97,-221.07],[601.11,-223.79],[592.35,-224.2],[585.66,-224.51],[585.74,-226.07],[586.14,-234.75]]},{id:"way/1306265768",name:"\u91AB\u5E2B\u5BBF\u820DB\u68DF",building:"apartments",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[577.26,-252.72],[577.69,-263.62],[603.22,-262.59],[602.78,-251.69],[577.26,-252.72]]},{id:"way/1306265767",name:"\u91AB\u5E2B\u5BBF\u820DC\u68DF",building:"apartments",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[626.37,-286.11],[625.64,-273.81],[629.4,-273.59],[629.22,-270.39],[619.47,-270.96],[618.88,-260.98],[631.59,-260.22],[631.78,-263.37],[635.24,-263.17],[634.71,-254.2],[644.2,-253.64],[644.89,-265.53],[640.66,-265.78],[640.86,-269.12],[649.36,-268.62],[650,-279.45],[639.47,-280.07],[639.29,-276.94],[635.27,-277.18],[635.76,-285.56],[626.37,-286.11]]},{id:"way/340925763",name:"\u91AB\u5B78\u9662",building:"university",levels:12,height:42,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[277.11,-309.14],[276.2,-298.47],[285.91,-297.65],[287.26,-313.44],[306.04,-311.84],[310.15,-358.31],[300.63,-359.21],[301.82,-371.81],[311.35,-370.91],[323.5,-370.02],[324.8,-384.27],[327.14,-412.73],[267.84,-417.78],[264.15,-374.46],[219.99,-378.22],[218.75,-363.57],[272.89,-358.97],[269.92,-323.95],[215.06,-328.61],[213.78,-313.57],[223.96,-312.79],[222.97,-281.06],[247.88,-279.06],[255.63,-311.09],[268.34,-309.88],[277.11,-309.14]]},{id:"way/251639574",name:"\u91AB\u8B77\u5927\u6A13",building:"university",levels:12,height:42,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-53.36,-461.28],[-51.72,-478.29],[-19.91,-475.2],[-20.8,-465.9],[-2.02,-464.07],[-7.35,-409],[-30.31,-411.22],[-31.16,-402.56],[-57.93,-405.16],[-56.49,-420.04],[-37.13,-418.17],[-33.13,-459.31],[-53.36,-461.28]]},{id:"way/252925613",name:"\u85DD\u7814\u6240\uFF5C\u79AE\u8CE2\u6A13",building:"university",levels:2,height:7,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-321.5,-134.51],[-324.6,-117.48],[-279.53,-109.28],[-276.55,-125.72],[-285.22,-127.29],[-284.85,-129.35],[-292.36,-130.71],[-292.65,-129.14],[-306.21,-131.61],[-305.92,-133.17],[-313.33,-134.52],[-313.58,-133.06],[-321.5,-134.51]]},{id:"way/1151171797",name:"\u8607\u96EA\u6797\u6545\u5C45",building:"house",levels:1,height:3.5,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[180.96,648.25],[180.22,658.54],[198.68,661.13],[199.55,648.25],[191.12,648.86],[180.96,648.25]]},{id:"way/498007890",name:"\u8B66\u885B\u5BA4",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-122.26,236.83],[-111.56,238.69],[-112.24,244.05],[-123.16,242.1],[-122.26,236.83]]},{id:"way/555897895",name:"\u8B66\u885B\u5BA4",building:"guardhouse",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-103.48,-229.96],[-104.02,-226.6],[-101.2,-226.16],[-100.66,-229.52],[-103.48,-229.96]]},{id:"way/251639578",name:"\u8B77\u7406\u7CFB",building:"university",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[292.46,-303.85],[290.99,-284.93],[290.6,-279.81],[295.46,-274.78],[300.86,-274.44],[316.99,-273.39],[317.61,-283.1],[306.27,-283.83],[304.22,-287.93],[305.38,-302.85],[292.46,-303.85]]},{id:"way/1449552084",name:"\u9AD4\u80B2\u5BA4",building:"yes",levels:null,height:null,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[490.73,-158.93],[489.81,-148.01],[495.79,-147.52],[495.45,-143.46],[508.93,-142.33],[510.48,-160.8],[498.09,-161.84],[497.8,-158.34],[490.73,-158.93]]},{id:"way/255176311",name:"\u9AD4\u80B2\u5BA4\u3001\u53F8\u4EE4\u770B\u53F0",building:"university",levels:2,height:7,roofShape:null,roofMaterial:null,facadeMaterial:null,footprint:[[-302.15,112.11],[-310.55,158.58],[-297.79,160.88],[-295.03,145.58],[-290.21,146.45],[-287.46,131.2],[-292.09,130.37],[-289.22,114.45],[-302.15,112.11]]}],grounds:[{id:"way/161170764",name:"\u5149\u5FA9\u7DB2\u7403\u9AD8\u5834",kind:"pitch",outline:[[-142.37,187.42],[-149.38,225.46],[-178.83,220.04],[-171.82,182],[-142.37,187.42]]},{id:"way/161170770",name:"",kind:"swimming_pool",outline:[[35.42,486.3],[60.28,488.36],[56.1,538.59],[31.25,536.52],[35.42,486.3]]},{id:"way/255784239",name:"",kind:"park",outline:[[-286.04,-7.68],[-290.4,-11.38],[-295.69,-13.54],[-301.4,-13.96],[-306.95,-12.6],[-312.24,-9.22],[-316.06,-4.23],[-317.98,1.75],[-317.75,8.02],[-315.42,13.85],[-311.25,18.55],[-305.74,21.54],[-299.53,22.51],[-293.38,21.31],[-287.98,18.1],[-284.28,13.74],[-282.1,8.45],[-281.67,2.75],[-283.03,-2.82],[-286.04,-7.68]]},{id:"way/278183578",name:"\u5149\u5FA9\u6392\u7403\u4F4E\u5834",kind:"pitch",outline:[[-290.49,156.68],[-228.41,167.69],[-233.79,198.05],[-295.88,187.03],[-290.49,156.68]]},{id:"way/278184262",name:"\u5149\u5FA9\u7C43\u7403\u4F4E\u5834",kind:"pitch",outline:[[-295.79,188.82],[-301.6,222.6],[-239.48,233.28],[-233.67,199.51],[-295.79,188.82]]},{id:"way/278184841",name:"\u5149\u5FA9\u7C43\u7403\u9AD8\u5834",kind:"pitch",outline:[[-224.6,199.82],[-230.23,231.42],[-188.88,238.79],[-183.24,207.2],[-224.6,199.82]]},{id:"way/278185383",name:"\u5149\u5FA9\u6392\u7403\u9AD8\u5834",kind:"pitch",outline:[[-217.94,176.32],[-222.13,199.71],[-181.45,207],[-177.26,183.6],[-217.94,176.32]]},{id:"way/601736044",name:"",kind:"grass",outline:[[-188.83,9.5],[-159.89,15.18],[-158,19.67],[-152.83,23.96],[-147.53,24.98],[-141.35,23.05],[-137.84,19.63],[-109.64,25.28],[-119.46,76],[-198.04,59.87],[-188.83,9.5]]},{id:"way/737952353",name:"",kind:"grass",outline:[[-184.01,220.95],[-139.88,229.52],[-143.15,248.12],[-187.96,239.73],[-184.01,220.95]]},{id:"way/1274476749",name:"",kind:"grass",outline:[[-404.52,167.93],[-336.2,180.83],[-335.27,175.92],[-317.32,80.87],[-316.54,76.76],[-384.87,63.85],[-385.63,67.88],[-403.44,162.23],[-404.52,167.93]]},{id:"way/322240190",name:"\u81EA\u5F37\u58D8\u7403\u5834",kind:"pitch",outline:[[553.45,-45.1],[555.53,-71.04],[606.16,-66.99],[613.47,-59.58],[609.4,-5.55],[574.58,-8.18],[559.53,-23.6],[553.45,-45.1]]},{id:"way/331237596",name:"",kind:"grass",outline:[[113.7,-50.57],[111.28,-18.35],[142.71,-15.99],[141.32,2.67],[198.56,6.97],[199.5,-5.51],[239.69,-2.48],[241.89,-31.75],[236.31,-30.95],[230.84,-32.31],[227.05,-34.82],[223.51,-39.75],[222.28,-44.74],[200.91,-49],[194.95,-44.95],[179.21,-46.36],[173.3,-51.17],[113.7,-50.57]]},{id:"way/369609603",name:"\u96E8\u8C46\u6A39\u516C\u5712",kind:"park",outline:[[204.83,47.98],[234.91,50.02],[236.55,25.78],[206.47,23.74],[204.83,47.98]]},{id:"way/376489312",name:"\u8CC7\u5DE5\u7CFB\u6C60\u5858",kind:"water",outline:[[287.51,177.61],[288.87,176.89],[290.74,176.89],[293.56,177.92],[294.19,180],[293.04,180.95],[289.71,180.95],[288.61,180.78],[286.89,180.53],[286.37,178.76],[287.51,177.61]]},{id:"way/544726695",name:"\u81EA\u5F37\u516C\u5712",kind:"park",outline:[[529.98,292.1],[498.1,289.74],[496.53,287.95],[495.83,284.62],[512.05,70.96],[516.91,66.42],[548.11,69.01],[550.74,70.91],[552.31,74.61],[534.54,289.78],[532.58,291.14],[529.98,292.1]]},{id:"way/601728091",name:"",kind:"grass",outline:[[145.71,81.58],[142.83,119.64],[150,120.16],[150.73,110.14],[208.13,114.31],[210.31,86.62],[181.19,84.41],[180.71,90.9],[173.8,90.38],[174.3,83.73],[145.71,81.58]]},{id:"way/734377926",name:"",kind:"grassland",outline:[[285.08,96.61],[284.51,103.39],[289.77,103.83],[289.32,109.28],[283.21,108.77],[282.54,116.83],[313.84,119.41],[315.52,99.14],[285.08,96.61]]},{id:"way/734378444",name:"\u8CC7\u8A0A\u7CFB\u4E2D\u5EAD",kind:"grassland",outline:[[278.77,170.12],[278.48,173.45],[282.38,173.79],[281.24,186.63],[277.57,186.31],[277.27,189.74],[308.16,192.47],[309.89,172.87],[278.77,170.12]]},{id:"way/734386984",name:"\u8CC7\u8A0A\u7CFB\u65B0\u9928\u4E2D\u5EAD",kind:"grassland",outline:[[319.26,173.77],[318.85,186.47],[354.21,196.96],[357.71,185.18],[319.26,173.77]]},{id:"way/1012728636",name:"",kind:"construction",outline:[[114.01,378.27],[109.73,431.52],[156.94,443.28],[203.19,445.66],[206.68,401.48],[153.59,395.91],[154.55,380.49],[114.01,378.27]]},{id:"way/1106759215",name:"\u6771\u5BE7\u5B78\u4EBA\u5BBF\u820D",kind:"residential",outline:[[483.13,634.59],[521.94,635.48],[522.77,680.4],[524.81,706.95],[525.17,727.68],[576.09,733],[586.08,596.21],[580.16,591.42],[567.57,590.76],[566.14,613.23],[558.52,616.58],[538.95,615.6],[529.03,610.61],[519.87,602.85],[515.84,594.91],[516.09,590.43],[508.46,588.85],[508.51,584.01],[485.08,579.53],[482.64,582.4],[483.13,634.59]]},{id:"way/1448561779",name:"",kind:"pitch",outline:[[603.82,51.98],[577.03,48.15],[580.13,18.25],[606.46,20.64],[603.82,51.98]]},{id:"way/1448561780",name:"\u570B\u7ACB\u6210\u529F\u5927\u5B78\u6A44\u6B16\u7403\u5834",kind:"pitch",outline:[[464.29,-83.62],[539.87,-77.2],[528.86,52.6],[453.25,46.18],[464.29,-83.62]]},{id:"way/1462824735",name:"",kind:"pitch",outline:[[166,589.16],[165.79,591.11],[163.91,609.38],[151.78,720.15],[173.84,722.31],[187.1,591.79],[166,589.16]]},{id:"way/1478525631",name:"",kind:"grass",outline:[[168.31,337.14],[168.07,335.24],[167.21,333.54],[165.83,332.23],[164.08,331.47],[162.18,331.33],[160.34,331.84],[158.91,332.82],[157.85,334.2],[157.26,335.83],[157.21,337.57],[157.69,339.24],[158.66,340.67],[160.03,341.74],[161.65,342.34],[163.56,342.39],[165.38,341.8],[166.87,340.62],[167.9,339],[168.31,337.14]]},{id:"way/255778961",name:"\u6995\u5712",kind:"park",outline:[[-236.7,-209.55],[-117.61,-187],[-127.87,-122.17],[-132.02,-117.11],[-139.18,-115.37],[-251.83,-137.77],[-236.7,-209.55]]},{id:"way/679182085",name:"\u90FD\u8A08\u4E2D\u5EAD\u8349\u76AE",kind:"grass",outline:[[-267.36,-234.35],[-268.3,-228.82],[-249.13,-225.55],[-248.71,-228.01],[-248.19,-231.09],[-267.36,-234.35]]},{id:"way/1274476731",name:"",kind:"grass",outline:[[-300.03,-111.09],[-302.95,-95.4],[-267.84,-88.69],[-265.58,-106.97],[-267.04,-111.69],[-270.03,-113.95],[-276.42,-115.15],[-278.21,-107.17],[-300.03,-111.09]]},{id:"way/1274476732",name:"",kind:"grass",outline:[[-324.96,-115.55],[-327.89,-99.85],[-305.81,-96],[-302.75,-111.42],[-324.96,-115.55]]},{id:"way/1429455458",name:"",kind:"water",outline:[[-329.22,-196.18],[-331.31,-199.35],[-330.74,-202.71],[-329.87,-207.86],[-328.01,-218.6],[-330.93,-219.1],[-333.65,-203.28],[-334.22,-199.94],[-335.02,-195.26],[-336.04,-189.28],[-330.56,-188.33],[-329.22,-196.18]]},{id:"way/1429455515",name:"",kind:"grassland",outline:[[-292.91,-205.46],[-294.87,-203.43],[-282.53,-191.56],[-274.49,-196.71],[-273.65,-202.81],[-292.91,-205.46]]},{id:"way/1453604137",name:"",kind:"grass",outline:[[-29.12,-292.95],[-30.67,-268.94],[-22.43,-268.4],[-20.88,-292.42],[-29.12,-292.95]]},{id:"way/1530662781",name:"",kind:"park",outline:[[-36.12,-99.05],[-34.1,-101.59],[-29.24,-125.4],[-23.18,-165.64],[-23.22,-171.61],[-27.6,-174.23],[-70.94,-181.5],[-97.78,-185.63],[-101.61,-168.2],[-105.72,-149.77],[-107.73,-137.77],[-109.6,-124.32],[-110.69,-120.04],[-110.34,-116.32],[-107.49,-112.07],[-105.05,-110.33],[-99.24,-108.67],[-80.04,-104.81],[-55.98,-101.07],[-48.43,-99.41],[-40.76,-98.36],[-36.12,-99.05]]},{id:"way/108071699",name:"\u81EA\u5F37\u7C43\u7403\u5834",kind:"pitch",outline:[[526.34,-171.04],[567.42,-168.09],[607.86,-165.2],[605.17,-127.54],[564.71,-130.43],[523.65,-133.37],[526.34,-171.04]]},{id:"way/108071729",name:"\u81EA\u5F37\u7DB2\u7403\u5834",kind:"pitch",outline:[[474.95,-123.38],[620.93,-110.44],[617.83,-75.65],[471.86,-88.62],[474.95,-123.38]]},{id:"way/1012728638",name:"\u8001\u4EBA\u91AB\u9662",kind:"construction",outline:[[589.88,-378.69],[582.96,-302.81],[650.47,-298.48],[657.11,-369.75],[589.88,-378.69]]},{id:"way/1281916239",name:"",kind:"grass",outline:[[270.82,-290.76],[265.77,-291.22],[262.85,-289.49],[261.74,-286.65],[259.06,-274.26],[260.16,-270.94],[263.39,-269.36],[270.74,-268.82],[273.34,-269.92],[275.39,-272.2],[275,-286.09],[273.58,-289.25],[270.82,-290.76]]},{id:"way/1448561784",name:"\u81EA\u5F37\u6392\u7403\u5834",kind:"pitch",outline:[[643.46,-162.64],[607.86,-165.2],[605.17,-127.54],[640.75,-124.99],[643.46,-162.64]]},{id:"way/1448561786",name:"\u81EA\u5F37\u7C43\u7403\u5834",kind:"pitch",outline:[[528.52,-139.24],[530.73,-166.39],[545.38,-165.2],[543.18,-138.05],[528.52,-139.24]]},{id:"way/1448561787",name:"\u81EA\u5F37\u7C43\u7403\u5834",kind:"pitch",outline:[[547.06,-137.56],[549.28,-164.71],[563.93,-163.52],[561.73,-136.37],[547.06,-137.56]]},{id:"way/1448561788",name:"\u81EA\u5F37\u7C43\u7403\u5834",kind:"pitch",outline:[[585.83,-133.97],[588.03,-161.12],[602.7,-159.93],[600.48,-132.78],[585.83,-133.97]]},{id:"way/1448561789",name:"\u81EA\u5F37\u7C43\u7403\u5834",kind:"pitch",outline:[[567.28,-135.64],[569.5,-162.79],[584.15,-161.6],[581.95,-134.45],[567.28,-135.64]]},{id:"way/1448561790",name:"",kind:"pitch",outline:[[607.49,-154.99],[606.05,-137.26],[615.77,-136.47],[617.22,-154.2],[607.49,-154.99]]},{id:"way/1448561791",name:"",kind:"pitch",outline:[[620.14,-153.89],[618.69,-136.17],[628.42,-135.38],[629.86,-153.1],[620.14,-153.89]]},{id:"way/1448561792",name:"",kind:"pitch",outline:[[632.57,-153],[631.13,-135.26],[640.86,-134.47],[642.3,-152.21],[632.57,-153]]}],routes:[{id:"way/251640720",name:"",highway:"service",points:[[-116.92,175.74],[-194.92,162.14],[-223.08,156.91],[-273.95,146.86],[-279.16,141.84]]},{id:"way/251640721",name:"",highway:"service",points:[[-263.37,-80.24],[-132.65,-56.55],[-5.219999999999999,-32.06]]},{id:"way/251640722",name:"",highway:"service",points:[[-269.78,-9.04],[-200.5,3.9399999999999995],[-153.7,12.7]]},{id:"way/251640724",name:"",highway:"service",points:[[-266.67,49.15],[-244.6,53.61],[-237.99,54.95],[-211.54,60.1],[-202.73,61.83],[-197.83,62.93]]},{id:"way/251662082",name:"",highway:"service",points:[[46.98923998202051,43.70075467779768],[104.27,48.45]]},{id:"way/253327878",name:"",highway:"service",points:[[-116.92,175.74],[-108.48,174.27],[-4.200000000000003,192.57],[.7000000000000002,192.69]]},{id:"way/255779281",name:"",highway:"service",points:[[-266.67,49.15],[-314.61,39.16],[-327.08,31.83],[-345.74,26.91],[-388.58,21.07],[-381.04,-26.71]]},{id:"way/296604496",name:"",highway:"footway",points:[[-315.93,45.57],[-323.97,41.68],[-337.06,34.42],[-350.4,31.83],[-360.41,30.92],[-372.43,32.48],[-392.87,28.8],[-401.33,27.16],[-405.15,26.42]]},{id:"way/402805090",name:"",highway:"service",points:[[82.78,429.18],[18.689999999999998,425.94],[16.79421931024312,425.85031786487355]]},{id:"way/403676498",name:"",highway:"service",points:[[271.16,616.08],[230.44,613.94],[232.41,589.51],[232.77,584.99],[213.92,584.01],[207.47,579.84],[83.31,579.45],[43.58,563.46],[46.35,548.69],[73.9,549.06],[206.49,557.62]]},{id:"way/505873697",name:"",highway:"footway",points:[[-4.04,45.65],[.5999999999999996,15.5],[1.09,-5.859999999999999],[.12,-19.45],[-5.22,-32.06],[-4.24,-48.56],[-4.02,-56.87],[-3.91,-60.91],[-3.86,-81.39]]},{id:"way/505873705",name:"",highway:"service",points:[[-195.47,23.53],[-202.73,61.83]]},{id:"way/585345526",name:"",highway:"footway",points:[[-291.76,50.36],[-315.93,45.57],[-314.61,39.16]]},{id:"way/585345528",name:"",highway:"footway",points:[[-264.74,54.83],[-291.76,50.36],[-302.53,109.98],[-322.38,215.36]]},{id:"way/585345531",name:"",highway:"footway",points:[[-279.16,141.84],[-284.53,152.22],[-293.43,150.62],[-305.98,220.1],[-318.8,218.11]]},{id:"way/601728073",name:"\u96F2\u5E73\u5927\u9053",highway:"pedestrian",points:[[-91.47,26.44],[-100.83,82.67],[-101.35,86.57],[-106.85,123.38],[-114.21,160.98],[-116.92,175.74]]},{id:"way/601728074",name:"",highway:"pedestrian",points:[[-116.35,79.89],[-117.05,83.66],[-101.35,86.57],[-85.67,89.49],[-74.69,30.120000000000005],[-91.47,26.44],[-105.85,23.28],[-116.35,79.89]]},{id:"way/601728075",name:"",highway:"service",points:[[-140.73,15.62],[-105.85,23.28],[-91.47,26.44],[-74.69,30.12],[-4.040000000000006,45.65]]},{id:"way/601728076",name:"",highway:"service",points:[[-147.85,21.63],[-149.85,21.18],[-151.62,20.15],[-152.99,18.62],[-153.84,16.75],[-154.09,14.72],[-153.7,12.7],[-152.98,11.28],[-150.16,8.86],[-148.08,8.3],[-145.94,8.43],[-143.94,9.23],[-142.3,10.62],[-141.01,12.96],[-140.73,15.62],[-141.25,17.61],[-142.34,19.35],[-143.91,20.67],[-145.81,21.46],[-147.85,21.63]]},{id:"way/601728077",name:"",highway:"service",points:[[-126.66,-108.68],[-132.25,-76.69],[-130.56,-67.99]]},{id:"way/601728078",name:"",highway:"service",points:[[-130.56,-67.99],[-122.99,-75.91],[-117.14,-106.72]]},{id:"way/601728080",name:"",highway:"service",points:[[-279.16,141.84],[-278.7,131.2],[-275.5,114.79],[-264.74,54.83],[-266.67,49.15],[-269.78,-9.04],[-267.91,-29.76],[-263.37,-80.24]]},{id:"way/601728082",name:"",highway:"service",points:[[36.77,230.38],[104.83000000000001,235.51]]},{id:"way/601736007",name:"",highway:"pedestrian",points:[[28.84,344.75],[27.45,362.8],[26.82,370.86],[38.34,372.15],[37.97,379.6],[43.7,380.36],[44.26,372.35],[52.84,375.49],[64.27,377.44],[78.86,376.58],[82.43,375.79],[89.47,376.54],[96.19,372.38],[96.67,370.02],[96.63,369.04],[91.81,365.5],[87.39,363.72],[81.5,361.59],[74,359.79],[57.66,359.02],[58.06,354.12],[40.26,352.37],[40.87,346.02],[28.84,344.75]]},{id:"way/607315951",name:"",highway:"footway",points:[[29.524261863584183,302.369094681817],[24.25,362.47],[21.6,392.78],[18.69,425.94]]},{id:"way/607315952",name:"",highway:"footway",points:[[24.25,362.47],[27.45,362.8],[96.67,370.02]]},{id:"way/607315964",name:"",highway:"footway",points:[[12.351792104043794,514.7165750159979],[18.69,425.94]]},{id:"way/1231862336",name:"",highway:"service",points:[[.7,192.69],[4.46,126.68]]},{id:"way/1231862337",name:"",highway:"service",points:[[.7,192.69],[-12.03,266.09]]},{id:"way/1231862338",name:"",highway:"service",points:[[.7,192.69],[-2.9299999999999997,185.95],[-107.91,167.63],[-116.92,175.74]]},{id:"way/1231862339",name:"",highway:"service",points:[[.7,192.69],[12.433250818438756,194.34416943121042]]},{id:"way/1274476713",name:"",highway:"footway",points:[[-236.5985438705298,234.5414355891161],[-223.08,156.91]]},{id:"way/1274476718",name:"",highway:"footway",points:[[-275.5,114.79],[-302.53,109.98]]},{id:"way/1274476719",name:"\u96F2\u5E73\u5927\u9053",highway:"service",points:[[-116.92,175.74],[-126.21,231.32],[-127.79,240.75],[-128.43090079074528,252.2612440727365]]},{id:"way/1274476720",name:"",highway:"pedestrian",points:[[-197.83,62.93],[-180.31,66.85],[-116.35,79.89],[-100.83,82.67]]},{id:"way/1274476721",name:"",highway:"footway",points:[[-134.01,118.57],[-106.85,123.38]]},{id:"way/1274476722",name:"",highway:"footway",points:[[-186.87,109.59],[-134.01,118.57]]},{id:"way/1274476723",name:"",highway:"footway",points:[[-188.94,123.12],[-190.88,135.78],[-193.92,155.57],[-194.92,162.14]]},{id:"way/1274476724",name:"",highway:"footway",points:[[-183.69,88.89],[-186.87,109.59],[-188.94,123.12]]},{id:"way/1274476725",name:"",highway:"footway",points:[[-180.31,66.85],[-183.69,88.89]]},{id:"way/1274476737",name:"",highway:"footway",points:[[-354.22,-55.79],[-327.79,-33.93]]},{id:"way/1274476739",name:"",highway:"footway",points:[[-313.45,-18.33],[-320.1,-27.51],[-323.67,-30.61]]},{id:"way/1274476740",name:"",highway:"footway",points:[[-323.67,-30.61],[-327.79,-33.93]]},{id:"way/1274476741",name:"",highway:"footway",points:[[-291.67,-27.03],[-280.01,-30.7],[-267.91,-29.76]]},{id:"way/1274476742",name:"",highway:"footway",points:[[-304.92,-21.72],[-291.67,-27.03]]},{id:"way/1274476743",name:"",highway:"steps",points:[[-306.74,-20.99],[-304.92,-21.72]]},{id:"way/1274476744",name:"",highway:"service",points:[[-327.08,31.83],[-322.96,23.56],[-326.75,-2.969999999999999],[-313.45,-18.33],[-306.74,-20.99]]},{id:"way/1274476745",name:"",highway:"footway",points:[[-400.28,21.6],[-388.58,21.07]]},{id:"way/1274476746",name:"",highway:"steps",points:[[-401.33,27.16],[-400.28,21.6]]},{id:"way/1274476748",name:"",highway:"footway",points:[[-392.87,28.8],[-413.25,138.34],[-422.18,186.39],[-400.93,206.87],[-340.3,216.71],[-322.38,215.36]]},{id:"way/1363500408",name:"",highway:"footway",points:[[18.453267928077864,392.6627304817917],[21.6,392.78]]},{id:"way/1363613814",name:"",highway:"path",points:[[-12.21,-58.4],[-4.02,-56.87]]},{id:"way/1363613816",name:"",highway:"steps",points:[[32.40950178546792,-55.45331553587032],[23.92,-60.83]]},{id:"way/1363613817",name:"",highway:"steps",points:[[20.28,-63.13],[18.59,-64.21]]},{id:"way/1363613818",name:"",highway:"footway",points:[[23.92,-60.83],[20.28,-63.13]]},{id:"way/1363613819",name:"",highway:"path",points:[[18.59,-64.21],[-3.91,-60.91]]},{id:"way/1381329266",name:"",highway:"footway",points:[[-12.03,266.09],[-12.69,270],[-12.891170248160554,271.1887332845851]]},{id:"way/1381329273",name:"",highway:"footway",points:[[-318.8,218.11],[-319.26,221]]},{id:"way/1381329274",name:"",highway:"footway",points:[[-322.38,215.36],[-318.8,218.11]]},{id:"way/1381329332",name:"",highway:"service",points:[[-426.26,136.68],[-413.25,138.34]]},{id:"way/1425966934",name:"",highway:"footway",points:[[-236.44,45.92],[-236.16,44.37],[-232.8,26.34],[-232.45,24.42]]},{id:"way/1425966935",name:"",highway:"footway",points:[[-236.44,45.92],[-237.99,54.95]]},{id:"way/1425966936",name:"",highway:"path",points:[[-226.13,15.77],[-226.47,14.04],[-227.36,12.51],[-228.71,11.37],[-230.36,10.72],[-232.08,10.65],[-233.73,11.13],[-235.14,12.12],[-236.16,13.51],[-236.68,15.16],[-236.65,16.89],[-236.05,18.5],[-234.98,19.85],[-233.53,20.78],[-231.85,21.2],[-230.09,21.04],[-228.48,20.32],[-227.19,19.1],[-226.38,17.53],[-226.13,15.77]]},{id:"way/1425966938",name:"",highway:"footway",points:[[-232.45,24.42],[-231.85,21.2]]},{id:"way/1425966939",name:"",highway:"footway",points:[[-254.04,36.75],[-254.69,40.85]]},{id:"way/1425966940",name:"",highway:"footway",points:[[-254.69,40.85],[-236.16,44.37],[-214.06,48.57]]},{id:"way/1425966941",name:"",highway:"footway",points:[[-210.86,30.42],[-212.45,39.49],[-214.06,48.57]]},{id:"way/1425966942",name:"",highway:"footway",points:[[-251.13,22.93],[-232.8,26.34],[-210.86,30.42]]},{id:"way/1425966943",name:"",highway:"footway",points:[[-200.5,3.94],[-207.69,40.52],[-211.54,60.1]]},{id:"way/1425966944",name:"",highway:"footway",points:[[-212.45,39.49],[-210.78,39.84]]},{id:"way/1425966945",name:"",highway:"footway",points:[[-210.78,39.84],[-207.69,40.52]]},{id:"way/1430504983",name:"",highway:"service",points:[[-130.56,-67.99],[-132.65,-56.55]]},{id:"way/1430504984",name:"",highway:"service",points:[[-132.65,-56.55],[-145.94,8.429999999999993]]},{id:"way/1465120946",name:"",highway:"service",points:[[38.28,180.44],[108.66,185.63]]},{id:"way/1465120947",name:"",highway:"service",points:[[46.33,125.09],[112.96,129.64]]},{id:"way/1465120955",name:"",highway:"footway",points:[[36.99028925414444,180.35679285510608],[38.28,180.44]]},{id:"way/1465120956",name:"",highway:"service",points:[[-248.52,76.89],[-251.78,74.26],[-247.81,62.81],[-244.6,53.61]]},{id:"way/1465120957",name:"",highway:"footway",points:[[-260.21,67.05],[-247.81,62.81]]},{id:"way/1465120958",name:"",highway:"footway",points:[[-273.09,133.76],[-260.21,67.05],[-258.52,58.32]]},{id:"way/1465120959",name:"",highway:"footway",points:[[-273.09,133.76],[-263.87,135.55],[-265.11,142.29]]},{id:"way/1465120960",name:"",highway:"footway",points:[[-265.11,142.29],[-193.92,155.57]]},{id:"way/1465120961",name:"",highway:"footway",points:[[-174.64,159.57],[-124.92,169.04]]},{id:"way/1465120962",name:"",highway:"footway",points:[[-174.64,159.57],[-190.88,135.78]]},{id:"way/1469333485",name:"",highway:"steps",points:[[55.69,-26.98],[52.18310558959503,-27.28400323062334]]},{id:"way/1478525650",name:"",highway:"service",points:[[-4.04,45.65],[24.245217074160852,46.63880329091839]]},{id:"way/1491159662",name:"",highway:"footway",points:[[-381.04,-26.71],[-378.26,-44.29],[-374.12,-68.7]]},{id:"way/1491159666",name:"",highway:"footway",points:[[-381.73,-70.14],[-383.35,-62.12]]},{id:"way/1491159667",name:"",highway:"steps",points:[[-381.73,-70.14],[-379.41,-69.7],[-378.55,-69.54]]},{id:"way/1491159668",name:"",highway:"footway",points:[[-378.55,-69.54],[-374.12,-68.7],[-352.67,-64.61],[-340.09,-62.45]]},{id:"way/1491159670",name:"",highway:"footway",points:[[-354.22,-55.79],[-353.27,-61.18],[-352.67,-64.61],[-350.24,-78.4],[-349.27,-83.85]]},{id:"way/1491159671",name:"",highway:"footway",points:[[-384.02,-70.58],[-381.73,-70.14]]},{id:"way/1491238991",name:"",highway:"service",points:[[-381.04,-26.71],[-371.43,-24.99],[-350.49,-21.26]]},{id:"way/160312857",name:"\u6771\u5BE7\u8DEF93\u5DF7",highway:"service",points:[[522.2424697917345,727.145370035604],[522.39,724.62],[521.13,692.4],[520.04,637.13],[518.25,637.11],[481.12,636.63],[481.22,587.11],[480.94,585.63],[481.09,580.58],[481.1590011338782,578.2960624686325]]},{id:"way/199432631",name:"\u5DE5\u5B78\u5927\u9053",highway:"service",points:[[230.79,266.71],[232.44,246.3],[235.37,210.19],[241.2,138.13],[246.7,70.27],[247.5,60.32],[253.05,-8.300000000000004],[255.19,-34.69],[257.37,-61.47],[259.28,-85.16],[261.72,-115.34],[264.81,-153.43],[265.59,-162.98],[265.72,-164.66],[266.71,-176.87],[268.62179009249957,-200.47071907292573]]},{id:"way/251597228",name:"",highway:"service",points:[[556.17,66.52],[552.51,111.51],[551.51,123.53],[549.52,147.73],[543.17,225.07],[541.96,239.78],[538.7,279.76],[537.33,296.55]]},{id:"way/251597268",name:"",highway:"service",points:[[493.64,293.06],[492.07,304.5],[491.46,313.96],[490.67,325.03]]},{id:"way/251662084",name:"",highway:"service",points:[[104.27,48.45],[108.44,2.1199999999999974],[110.73,-23.44],[113.66,-56.11999999999999],[113.99,-59.76],[124.31,-174.72],[127.54974999132091,-210.79230204622158]]},{id:"way/279051971",name:"",highway:"service",points:[[407.35936159023345,415.5427172502484],[482.3,418.95],[590.86,424.63]]},{id:"way/301736444",name:"",highway:"service",points:[[60.59232351742349,304.5519245373402],[60.39,317.05],[99.51,319.12],[100.01488058230044,307.3217379715055]]},{id:"way/313088253",name:"",highway:"service",points:[[434.0571748559725,56.915218149054446],[435.39,57.02],[444.11,57.71],[508.18,62.75],[556.17,66.52],[564.58,67.18],[616.92,71.3]]},{id:"way/313794309",name:"",highway:"service",points:[[82.78,429.18],[102.43,431.38],[109.47,433.3],[155.8,444.9]]},{id:"way/319262000",name:"",highway:"footway",points:[[235.37,210.19],[362.82,220.18]]},{id:"way/319262001",name:"",highway:"path",points:[[241.2,138.13],[331.52,145.97],[357.7,146.4]]},{id:"way/319263737",name:"\u7406\u5B78\u9662\u8DEF",highway:"service",points:[[119.1,49.77],[116.35,85.54],[112.96,129.64],[108.66,185.63],[104.83,235.51],[104.7,237.21],[101.33889644759543,280.8380708999444]]},{id:"way/331237595",name:"",highway:"path",points:[[113.66,-56.12],[156.95,-52.83],[190.9,-57.32],[231.13,-51.43]]},{id:"way/340705933",name:"",highway:"footway",points:[[108.44,2.12],[173.64,8.08],[172,29.049999999999997],[170.21,31.45],[168.86,53.8]]},{id:"way/402805089",name:"",highway:"service",points:[[207.47,579.84],[206.49,557.62],[207.56,522.85],[209.26,466.92],[209.60316093094966,455.6496696498219]]},{id:"way/402805092",name:"",highway:"service",points:[[109.47,433.3],[112.63,390.89],[113.06,385.12],[113.98,371.03],[116.08,350.34]]},{id:"way/402805093",name:"",highway:"service",points:[[209.26,466.92],[155.09,462.41]]},{id:"way/402805095",name:"",highway:"service",points:[[207.56,522.85],[152.85,517.67],[155.09,462.41],[155.8,444.9]]},{id:"way/443219956",name:"",highway:"service",points:[[213.44,645.76],[286.49,650.73],[306.87,652]]},{id:"way/444934432",name:"",highway:"service",points:[[493.64,293.06],[492.8,286.06],[494.28,264.51],[503.81,126.13999999999999],[507.52,72.21],[508.18,62.75]]},{id:"way/444934436",name:"",highway:"service",points:[[632.85,-117.58],[619.72,40.17999999999999],[616.92,71.3]]},{id:"way/444934438",name:"",highway:"service",points:[[537.33,296.55],[493.64,293.06]]},{id:"way/444934440",name:"",highway:"service",points:[[444.11,57.71],[451.08,-32.15],[458.79,-131.47]]},{id:"way/497987157",name:"",highway:"service",points:[[213.44,645.76],[215.38,612.97],[207.47,579.84]]},{id:"way/505873701",name:"",highway:"service",points:[[246.7,70.27],[357.48,74.66]]},{id:"way/505873704",name:"",highway:"service",points:[[616.92,71.3],[615.76,87.76],[611.02,155.2],[606.22,223.36],[600.19,309.15],[596.68,316.2],[535.87,311.36],[537.33,296.55]]},{id:"way/505873709",name:"\u6771\u5BE7\u8DEF93\u5DF7",highway:"service",points:[[578.7421775706096,696.6845475591914],[521.13,692.4]]},{id:"way/536831318",name:"\u5927\u5B78\u8DEF",highway:"tertiary",points:[[414.5781007359262,318.57453709573724],[416.45,318.65],[466.12,322.36],[482.61,324.46],[490.67,325.03],[512.28,327.16],[609.4429483257809,334.7003618434642]]},{id:"way/537588633",name:"",highway:"service",points:[[594.73,349.5],[590.86,424.63],[586.32,513.6]]},{id:"way/537588634",name:"",highway:"service",points:[[490.67,325.03],[489.7,334.13],[489.55,337.03],[488.22,341.17],[482.3,418.95]]},{id:"way/551418932",name:"",highway:"footway",points:[[113.99,-59.76],[84.26,-60.55],[54.6745298781683,-61.33439331264994]]},{id:"way/583985424",name:"",highway:"service",points:[[232.41,589.51],[334.92,595.97]]},{id:"way/583985425",name:"",highway:"service",points:[[306.39,634.42],[306.87,652]]},{id:"way/583985426",name:"",highway:"service",points:[[73.9,549.06],[82.78,429.18]]},{id:"way/601728084",name:"",highway:"service",points:[[119.1,49.77],[168.86,53.8],[247.5,60.32]]},{id:"way/601728085",name:"\u5357\u6995\u5EE3\u5834",highway:"pedestrian",points:[[228.88465506842832,290.16999896699934],[229.38,284.14],[230.79,266.71],[232.44,246.3],[168.41,240.09],[167.88,246.42],[162.54,245.97],[163.04,240.02],[104.7,237.21],[101.33889644759543,280.8380708999444]]},{id:"way/607315944",name:"",highway:"footway",points:[[414.1078187148374,324.8917610352646],[416.45,318.65],[416.53,310.1]]},{id:"way/607315946",name:"",highway:"footway",points:[[416.53,310.1],[415.2178427816526,309.98098347225874]]},{id:"way/607315947",name:"",highway:"footway",points:[[405.7714832160833,107.431109675957],[403.15,138.84],[401.09,163.23],[395.48,230.11]]},{id:"way/607315948",name:"",highway:"footway",points:[[435.15,60.37],[434.89,63.72],[428.88,144.25],[427.83,158.41],[419.81,266.99],[418.65,282.65],[417.71,294.76],[416.53,310.1]]},{id:"way/607315949",name:"",highway:"footway",points:[[494.96,314.17],[610.0668295960385,326.31438853246084]]},{id:"way/607315950",name:"",highway:"footway",points:[[494.06,334.33],[608.7826657428033,343.575627671342]]},{id:"way/734380620",name:"",highway:"service",points:[[209.62,702.15],[240.15369445367506,704.0696747402666]]},{id:"way/849481910",name:"\u7A7F\u8D8A\u9053",highway:"service",points:[[357.48,74.66],[389.49,75.93]]},{id:"way/1348421624",name:"",highway:"footway",points:[[483.02,318.73],[482.61,324.46],[482.2,330.15]]},{id:"way/1363349118",name:"",highway:"service",points:[[629.63,40.79],[631.2972794223829,40.94280564970923]]},{id:"way/1363486354",name:"",highway:"service",points:[[387.44,17.3],[406.36,18.5],[407.99,18.61],[412.2500707574518,18.888008456340426]]},{id:"way/1363486355",name:"",highway:"path",points:[[410.72,5.37],[367.69,1.9699999999999998]]},{id:"way/1363486357",name:"",highway:"service",points:[[253.05,-8.3],[363.38,-.96],[367.69,1.9699999999999998]]},{id:"way/1363486362",name:"",highway:"footway",points:[[433.5576889418229,63.624733360834725],[434.89,63.72]]},{id:"way/1363486364",name:"",highway:"path",points:[[389.49,75.93],[401.96,76.43],[408.02241385554686,76.66755540186313]]},{id:"way/1363486365",name:"",highway:"service",points:[[382.72,137.42],[395,138.27],[398.15,138.49],[403.15,138.84],[403.47170417769115,138.86227686770164]]},{id:"way/1363486366",name:"",highway:"path",points:[[387.03,105.25],[405.82282386595546,106.72943507029862]]},{id:"way/1363486367",name:"",highway:"path",points:[[382.71,104.91],[386.14,105.18]]},{id:"way/1363486368",name:"",highway:"steps",points:[[386.14,105.18],[387.03,105.25]]},{id:"way/1363486369",name:"",highway:"path",points:[[393.24,167.02],[394.82,165.02],[395.63,162.59],[395.58,160.03],[394.68,157.65],[393.02,155.7],[390.81,154.42],[388.28,153.96],[385.76,154.37],[383.53,155.6],[381.92,157.38],[380.96,159.57],[380.73,161.95],[381.27,164.27],[382.51,166.32],[384.32,167.87],[386.53,168.77],[388.92,168.93],[391.24,168.33],[393.24,167.02]]},{id:"way/1363486370",name:"",highway:"path",points:[[395.63,162.59],[401.09,163.23]]},{id:"way/1363486371",name:"",highway:"path",points:[[401.09,163.23],[401.6842364450846,163.29166604618803]]},{id:"way/1363486372",name:"",highway:"elevator",points:[[380.25,220.93],[388.37,221.47],[387.86,228.95],[379.76,228.41],[380.25,220.93]]},{id:"way/1363486373",name:"",highway:"footway",points:[[394.72,240.7],[393.53,259.6],[390.8554419663006,302.0206457359648]]},{id:"way/1363486374",name:"",highway:"footway",points:[[395.48,230.11],[395.35,232.01],[394.99,237.02],[394.72,240.7]]},{id:"way/1363486375",name:"",highway:"service",points:[[391.14,218.41],[386.51,217.33],[381.14,218.11],[377.07,221.32],[375.4,225.29],[376.02,229.59],[377.86,232.58],[379.8,233.35]]},{id:"way/1363486376",name:"",highway:"service",points:[[396.65085898715284,232.08302633705233],[395.35,232.01],[389.57,231.82],[382.96,231.61],[379.8,233.35]]},{id:"way/1363486377",name:"",highway:"service",points:[[379.8,233.35],[382.56,236.51],[390.48,236.83],[394.99,237.02],[396.2847500806516,237.0866506237895]]},{id:"way/1363500405",name:"",highway:"path",points:[[367.8,258.15],[393.53,259.6],[394.6312372710674,259.6852727975384]]},{id:"way/1363613795",name:"",highway:"path",points:[[257.37,-61.47],[245.43,-62.19],[238.85,-61.11],[233.94,-57.64],[231.13,-51.43],[232.38,-44.96],[235.55,-40.38],[239.85,-36.13],[255.19,-34.69]]},{id:"way/1363613800",name:"",highway:"path",points:[[190.85,-66.05],[190.9,-57.32]]},{id:"way/1363613801",name:"",highway:"steps",points:[[190.83,-68.86],[190.85,-66.05]]},{id:"way/1363613802",name:"",highway:"path",points:[[190.72,-87.39],[184.57,-87.05],[177.22,-89.32],[159.76,-90.89],[156.4,-74.47],[142.31,-75.58],[133.11,-73.3]]},{id:"way/1363613803",name:"",highway:"path",points:[[383.53,155.6],[380.4,154.27]]},{id:"way/1363613804",name:"",highway:"path",points:[[380.4,154.27],[357.7,146.4]]},{id:"way/1389586253",name:"",highway:"footway",points:[[416.53,310.1],[420.23,310],[483.4,313.51],[486.53,313.66]]},{id:"way/1389586254",name:"",highway:"footway",points:[[413.8026277458458,328.99134300732646],[481.94,333.6],[486.03,333.95]]},{id:"way/1389586255",name:"",highway:"footway",points:[[486.53,313.66],[491.46,313.96],[494.96,314.17]]},{id:"way/1389586256",name:"",highway:"footway",points:[[486.03,333.95],[489.7,334.13],[494.06,334.33]]},{id:"way/1389586258",name:"",highway:"footway",points:[[482.2,330.15],[481.94,333.6]]},{id:"way/1389586259",name:"",highway:"footway",points:[[483.02,318.73],[483.4,313.51]]},{id:"way/1448561753",name:"",highway:"steps",points:[[554.86,111.68],[558.66,111.85]]},{id:"way/1448561754",name:"",highway:"footway",points:[[558.66,111.85],[561.87,112.08],[565.27,112.3]]},{id:"way/1448561755",name:"",highway:"footway",points:[[554.86,111.68],[552.51,111.51]]},{id:"way/1448561756",name:"",highway:"footway",points:[[563.21,89.22],[561.87,112.08],[561.34,121.11]]},{id:"way/1448561757",name:"",highway:"footway",points:[[564.34,70.02],[564.02,75.41]]},{id:"way/1448561758",name:"",highway:"footway",points:[[564.02,75.41],[563.28,88.19],[563.21,89.22]]},{id:"way/1448561759",name:"",highway:"footway",points:[[564.34,70.02],[564.58,67.18]]},{id:"way/1448561760",name:"",highway:"footway",points:[[563.28,88.19],[612.49,92.45]]},{id:"way/1448561761",name:"",highway:"service",points:[[590.52,85.89],[615.76,87.76]]},{id:"way/1448561762",name:"",highway:"footway",points:[[620.53,155.74],[611.02,155.2]]},{id:"way/1448561763",name:"",highway:"steps",points:[[620.53,155.74],[622.748059832313,155.85814408041531]]},{id:"way/1448561765",name:"",highway:"steps",points:[[597.62,144.24],[602,144.55]]},{id:"way/1448561766",name:"",highway:"footway",points:[[602,144.55],[611.02,155.2]]},{id:"way/1448561767",name:"",highway:"footway",points:[[593.27,143.99],[597.62,144.24]]},{id:"way/1448561768",name:"",highway:"footway",points:[[557.34,123.88],[562.2,124.28],[573.45,125.22]]},{id:"way/1448561769",name:"",highway:"footway",points:[[593.6,136.44],[572.89,134.49]]},{id:"way/1448561770",name:"",highway:"footway",points:[[573.45,125.22],[572.89,134.49]]},{id:"way/1448561771",name:"",highway:"footway",points:[[593.27,143.99],[593.6,136.44]]},{id:"way/1448561772",name:"",highway:"steps",points:[[554.11,123.67],[557.34,123.88]]},{id:"way/1448561773",name:"",highway:"footway",points:[[554.11,123.67],[551.51,123.53]]},{id:"way/1448561774",name:"",highway:"footway",points:[[572.89,134.49],[572.48,141.49]]},{id:"way/1448561775",name:"",highway:"footway",points:[[572.48,141.49],[565.6,148.95]]},{id:"way/1448561776",name:"",highway:"footway",points:[[565.6,148.95],[565.22,155.44]]},{id:"way/1448561777",name:"",highway:"footway",points:[[565.6,148.95],[560.29,148.55],[549.52,147.73]]},{id:"way/1448561793",name:"",highway:"footway",points:[[562.2,124.28],[560.29,148.55]]},{id:"way/1448561794",name:"",highway:"footway",points:[[561.34,121.11],[562.2,124.28]]},{id:"way/1448561795",name:"",highway:"footway",points:[[615.09,223.92],[610.28,223.62],[606.22,223.36]]},{id:"way/1448561796",name:"",highway:"steps",points:[[617.6722932454511,224.0846563344689],[615.09,223.92]]},{id:"way/1448561816",name:"",highway:"footway",points:[[557.81,241.05],[541.96,239.78]]},{id:"way/1448561817",name:"",highway:"footway",points:[[558.99,226.25],[543.17,225.07]]},{id:"way/1448561818",name:"",highway:"footway",points:[[559.69,217.5],[558.99,226.25],[557.81,241.05]]},{id:"way/1448561819",name:"",highway:"footway",points:[[557.81,241.05],[556.74,254.5]]},{id:"way/1448561820",name:"",highway:"footway",points:[[550.63,280.63],[554.75,280.93]]},{id:"way/1448561821",name:"",highway:"steps",points:[[546.52,280.33],[550.63,280.63]]},{id:"way/1448561822",name:"",highway:"footway",points:[[546.52,280.33],[538.7,279.76]]},{id:"way/1448561823",name:"",highway:"footway",points:[[482.32,124.16],[491.28,125]]},{id:"way/1448561824",name:"",highway:"footway",points:[[491.28,125],[503.81,126.14]]},{id:"way/1452773051",name:"",highway:"service",points:[[619.72,40.18],[629.63,40.79]]},{id:"way/1453604150",name:"",highway:"service",points:[[207.31905197504233,729.3399572473019],[209.62,702.15],[213.44,645.76]]},{id:"way/1460785271",name:"",highway:"service",points:[[333.94,653.97],[333.38,664.32],[333.0522818838874,670.2389904644823]]},{id:"way/1460785272",name:"",highway:"service",points:[[286.49,650.73],[285.14,667.61]]},{id:"way/1460785273",name:"",highway:"service",points:[[342.78,636.93],[306.39,634.42]]},{id:"way/1460785274",name:"",highway:"service",points:[[343.72,654.64],[342.78,636.93]]},{id:"way/1460785275",name:"",highway:"service",points:[[275.39,632.3],[306.39,634.42]]},{id:"way/1460785276",name:"",highway:"service",points:[[306.87,652],[333.94,653.97],[343.72,654.64]]},{id:"way/1460785277",name:"",highway:"service",points:[[306.87,652],[307.16,663.28]]},{id:"way/1460785279",name:"\u5DE5\u5B78\u5927\u9053",highway:"service",points:[[228.88465506842832,290.16999896699934],[229.38,284.14],[230.79,266.71]]},{id:"way/1460785280",name:"",highway:"path",points:[[190.72,-87.39],[190.83,-68.86]]},{id:"way/1460785281",name:"",highway:"service",points:[[230.79,266.71],[217.29,277.95],[216.34089734862295,289.2522307401485]]},{id:"way/1465116808",name:"",highway:"steps",points:[[178.72,347.11],[177.49,360.99]]},{id:"way/1465120949",name:"",highway:"footway",points:[[66.74,81.96],[77.49,82.73]]},{id:"way/1465120950",name:"",highway:"footway",points:[[77.49,82.73],[76.13,99.59]]},{id:"way/1465120951",name:"",highway:"footway",points:[[77.49,82.73],[105.61,84.77]]},{id:"way/1465120952",name:"",highway:"footway",points:[[108.62,84.98],[111.63,85.2],[116.35,85.54]]},{id:"way/1465120953",name:"",highway:"steps",points:[[105.61,84.77],[108.62,84.98]]},{id:"way/1465120954",name:"",highway:"steps",points:[[77.49,82.73],[78.18,74.03]]},{id:"way/1469033644",name:"",highway:"service",points:[[104.27,48.45],[119.1,49.77]]},{id:"way/1469333486",name:"",highway:"footway",points:[[55.69,-26.98],[110.73,-23.44]]},{id:"way/1469333487",name:"",highway:"footway",points:[[84.26,-60.55],[82.94,-35.82]]},{id:"way/1469333494",name:"",highway:"steps",points:[[441.44,-32.69],[451.08,-32.15]]},{id:"way/1469333495",name:"",highway:"service",points:[[432.51,158.7],[427.83,158.41],[426.5075815568583,158.32770976936783]]},{id:"way/1469333496",name:"",highway:"service",points:[[432.51,158.7],[430.23,188.69]]},{id:"way/1469333498",name:"",highway:"service",points:[[433.15,144.56],[428.88,144.25],[427.5630640858074,144.14958005011604]]},{id:"way/1469333499",name:"",highway:"service",points:[[444.11,57.71],[443.35,67.54],[434.55,181.03],[428.38,260.58]]},{id:"way/1469333500",name:"",highway:"service",points:[[428.38,260.58],[494.28,264.51]]},{id:"way/1469333502",name:"",highway:"service",points:[[507.52,72.21],[443.35,67.54]]},{id:"way/1469333504",name:"",highway:"footway",points:[[454.0433288779075,-181.52441354479268],[451.63893596299624,-179.25779545495027]]},{id:"way/1469333504/1",name:"",highway:"footway",points:[[448.0706607719737,-131.32571970313364],[441.44,-32.69],[435.68,52.91]]},{id:"way/1469333505",name:"",highway:"footway",points:[[435.68,52.91],[435.39,57.02],[435.15,60.37]]},{id:"way/1469333506",name:"",highway:"service",points:[[433.15,144.56],[438.66,67.6]]},{id:"way/1469333507",name:"",highway:"service",points:[[438.66,67.6],[434.89,63.72],[433.6280202871513,62.67998353310589]]},{id:"way/1469333511",name:"",highway:"steps",points:[[413.2242818144423,5.573429054954696],[410.72,5.37]]},{id:"way/1469333513",name:"",highway:"service",points:[[409.11,1.5],[410.95,-20.99],[414.68,-66.42]]},{id:"way/1469333518",name:"",highway:"service",points:[[411.88,-79.63],[411.77,-78.41],[410.74,-66.78],[414.68,-66.42],[415.48,-66.35],[416.53,-77.99],[411.77,-78.41]]},{id:"way/1469333520",name:"",highway:"service",points:[[410.95,-20.99],[412.83,-20.85],[415.1447292969056,-20.673399399691128]]},{id:"way/1472120759",name:"",highway:"service",points:[[434.55,181.03],[438.4,181.42]]},{id:"way/1478525634",name:"",highway:"service",points:[[163.96830417752352,311.8150804896837],[163.3,325.03]]},{id:"way/1478525653",name:"",highway:"footway",points:[[391.62,44.04],[410.2839135748062,45.75955311403494]]},{id:"way/1478525654",name:"",highway:"footway",points:[[382.52,43.19],[389.57,43.85]]},{id:"way/1478525655",name:"",highway:"steps",points:[[389.57,43.85],[391.62,44.04]]},{id:"way/1495455498",name:"",highway:"footway",points:[[422.55,282.91],[425.29,285.49],[426.1,289.25],[425.44,292.57],[424.21,295.35],[424.64,299.32],[425.53,301.67],[427.96,302.75],[437.44,303.78]]},{id:"way/1495455499",name:"",highway:"footway",points:[[418.65,282.65],[421.45,282.83]]},{id:"way/1495455500",name:"",highway:"steps",points:[[421.45,282.83],[422.55,282.91]]},{id:"way/1495455501",name:"",highway:"footway",points:[[424.21,295.35],[417.71,294.76]]},{id:"way/1495455502",name:"",highway:"footway",points:[[416.53,310.1],[425.53,301.67]]},{id:"way/1495455503",name:"",highway:"footway",points:[[433.93,283.63],[425.29,285.49]]},{id:"way/1495455504",name:"",highway:"service",points:[[418.4255040481262,266.89297748056947],[419.81,266.99],[426.99,267.49],[428.68,271.3],[443.47,271.85]]},{id:"way/1549546889",name:"",highway:"footway",points:[[480.94,585.63],[504.24,587.76],[508.97,590.24],[514.11,591.5],[514.26,600.5],[519.15,609.31],[518.43,631.4],[518.25,637.11]]},{id:"way/1549546890",name:"",highway:"footway",points:[[491.47,631.3],[518.43,631.4]]},{id:"way/1549546891",name:"",highway:"footway",points:[[518.43,631.4],[525.96,631.65],[526.23,643.79],[582.2388102595487,648.806230690324]]},{id:"way/1550249215",name:"",highway:"footway",points:[[481.09,580.58],[449.23,575.87],[446.63,578.55],[449.27,602.21],[451.63,622.71],[453.3,635.16],[456.09,656.08],[468.35,693.16],[472.14,703.66]]},{id:"way/1550249216",name:"",highway:"footway",points:[[453.3,635.16],[481.12,636.63]]},{id:"way/1561716383",name:"",highway:"footway",points:[[96.67,370.02],[108.81,370.73],[113.98,371.03]]},{id:"way/1561716384",name:"",highway:"service",points:[[116.08,350.34],[107.51,349.69],[110.63693877076213,308.0680396236401]]},{id:"way/1561716385",name:"",highway:"footway",points:[[157.49,414.57],[157.33,417.31],[155.8,444.9]]},{id:"way/1561716386",name:"",highway:"footway",points:[[157.33,417.31],[202.38,420.92]]},{id:"way/1561716387",name:"",highway:"footway",points:[[157.38,397.92],[157.41,404.63],[157.49,414.57]]},{id:"way/1561716388",name:"",highway:"steps",points:[[149.51,403.99],[157.41,404.63]]},{id:"way/1561716389",name:"",highway:"footway",points:[[157.38,397.92],[153.07,386.71]]},{id:"way/1561716390",name:"",highway:"footway",points:[[125.77,384.63],[153.07,386.71]]},{id:"way/1561716391",name:"",highway:"footway",points:[[153.07,386.71],[153.26,384.14],[161.43,384.5]]},{id:"way/1561716392",name:"",highway:"footway",points:[[125.77,384.63],[121.58,382.22],[118.27,376.4],[113.98,371.03]]},{id:"way/1561716393",name:"",highway:"footway",points:[[157.41,404.63],[169.12,405.58],[176.56,406.18]]},{id:"way/1561716394",name:"",highway:"footway",points:[[169.84,395.22],[169.12,405.58]]},{id:"way/1561716395",name:"",highway:"footway",points:[[176.56,406.18],[183.96,406.07],[185.8,405.28],[194.48,402.11]]},{id:"way/1561716396",name:"",highway:"footway",points:[[179.43,389.31],[185.8,405.28]]},{id:"way/1561716397",name:"",highway:"footway",points:[[208.05027319525436,390.1207343420223],[205.8,390.56],[196.97,395.99],[194.48,402.11],[202.19,407.43],[207.4444812535806,408.08829279813483]]},{id:"way/1561716398",name:"",highway:"service",points:[[125.99,391.96],[112.63,390.89]]},{id:"way/251640718",name:"",highway:"service",points:[[-80.25,-376.43],[-81.72,-362.98],[-89.54,-276.72],[-87.99551648727316,-271.58487416024036]]},{id:"way/251662071",name:"",highway:"service",points:[[-336.81,-145.25],[-322.1,-142.28],[-261.49,-131.15]]},{id:"way/251662072",name:"",highway:"service",points:[[-113.71,-190.5],[-240.22,-216.09]]},{id:"way/251662074",name:"",highway:"service",points:[[-240.22,-216.09],[-243.69,-200.74],[-249.38,-173.92],[-256.86,-135.53]]},{id:"way/253328134",name:"",highway:"footway",points:[[105.86,-349.09],[75.7800480434111,-351.06920205056383]]},{id:"way/253328134/1",name:"",highway:"footway",points:[[54.25898082262427,-352.4852462129739],[29.11,-354.14]]},{id:"way/315394918",name:"",highway:"footway",points:[[-73.58,-99.48],[-65.52,-124.97]]},{id:"way/319252633",name:"",highway:"service",points:[[-250.48424713573954,-294.7868094353951],[-250.37,-295.71],[-245.83,-329.37]]},{id:"way/340705932",name:"",highway:"footway",points:[[-322.1,-142.28],[-330.21,-98.6],[-321.36,-97.15],[-325.74,-73.69]]},{id:"way/369609602",name:"",highway:"service",points:[[46.15,-329.02],[47.32,-319.39],[50.17,-312.66],[51.367046563516226,-309.5297552429977]]},{id:"way/505873688",name:"",highway:"service",points:[[-85.64326548250241,-271.3312251193397],[-83.39,-278.58],[-81.34,-298.91],[-71.86,-319.5],[-70.33,-352.42],[-73.13,-357.58],[-75.9,-362.54],[-81.72,-362.98]]},{id:"way/505873689",name:"",highway:"service",points:[[-80.25,-376.43],[-77.06,-380.05],[-70.03,-381.73],[-52.68,-380.61],[-48.52,-377.21],[-46.29,-371.31]]},{id:"way/505873707",name:"",highway:"service",points:[[-104.53852207785667,-234.36729285955494],[-106.48,-232.86]]},{id:"way/551108586",name:"",highway:"service",points:[[-229.74,-332.19],[-221.99,-372.86],[-196.13,-368.73]]},{id:"way/551108587",name:"",highway:"service",points:[[-255.36,-509.07],[-258.34,-491.93],[-261.29,-474.92],[-284.65,-340.8]]},{id:"way/551108588",name:"",highway:"footway",points:[[-88,-375.78],[-119.16,-380.28],[-159.99,-386.18],[-191.83,-390.78]]},{id:"way/555782019",name:"",highway:"service",points:[[-96.42,-231.02],[-98.33548422818485,-233.5865808408354]]},{id:"way/555782022",name:"",highway:"service",points:[[-324.35,-188.3],[-315.3,-186.71],[-289.63,-182.09],[-278.96,-180.15],[-254.81,-175.14],[-249.38,-173.92]]},{id:"way/555782024",name:"",highway:"service",points:[[-259.55,-127.86],[-260.53,-128.73],[-261.2,-129.87],[-261.49,-131.15],[-261.32,-132.58],[-260.67,-133.87],[-259.62,-134.86],[-258.3,-135.44],[-256.86,-135.53],[-255.57,-135.16],[-254.47,-134.43],[-253.66,-133.37],[-253.22,-132.11],[-253.2,-130.79],[-253.63,-129.47],[-254.46,-128.35],[-255.62,-127.58],[-256.97,-127.23],[-258.35,-127.34],[-259.55,-127.86]]},{id:"way/555782025",name:"",highway:"service",points:[[-6.25,-87.91],[-16.05,-90.04],[-33,-92.96],[-73.58,-99.48],[-117.14,-106.72],[-126.66,-108.68],[-176.7,-117.08],[-209.73,-123.59],[-253.2,-130.79]]},{id:"way/555782026",name:"",highway:"service",points:[[-258.35,-127.34],[-263.37,-80.24]]},{id:"way/555897890",name:"",highway:"service",points:[[-106.48,-232.86],[-108.4,-221.01],[-109.45,-214.61],[-110.54,-207.89],[-113.71,-190.5],[-126.66,-108.68]]},{id:"way/555897891",name:"",highway:"service",points:[[-117.14,-106.72],[-103.53,-188.88],[-100.05,-209.23],[-99.22,-214.19],[-98.42,-219],[-96.42,-231.02]]},{id:"way/562670563",name:"",highway:"service",points:[[-229.74,-332.19],[-187.78,-325.25]]},{id:"way/562754533",name:"",highway:"footway",points:[[-332.51728929854187,-308.09403738296925],[-328.47,-307.29]]},{id:"way/562770760",name:"",highway:"footway",points:[[-298.62621810155747,-529.7227709530401],[-294.19,-529.26]]},{id:"way/562770771",name:"",highway:"footway",points:[[-38.846065897713494,-489.1380686590845],[-38.87,-488.69]]},{id:"way/562770772",name:"",highway:"footway",points:[[-187.1850836282183,-513.9449015087798],[-187.33,-512.98]]},{id:"way/763533618",name:"",highway:"footway",points:[[-335.77,-263.47],[-342.69,-251.53],[-345.98,-235.17],[-346.54,-231.88],[-347.5,-227.48],[-345.22,-225.52]]},{id:"way/780327025",name:"",highway:"footway",points:[[-96.23108971891939,-272.47293638116713],[-93.6,-305.46],[-91.55,-331.23],[-88,-375.78]]},{id:"way/780327026",name:"",highway:"footway",points:[[-88,-375.78],[-86.27,-397.55],[-84.21,-423.52],[-81.49,-432.07],[-78.03,-460.95],[-74.4,-491.96],[-74.04,-494.45]]},{id:"way/780327027",name:"",highway:"footway",points:[[-80.25,-376.43],[-79.61,-388.36]]},{id:"way/780327028",name:"",highway:"service",points:[[-79.61,-388.36],[-68.88,-493.59]]},{id:"way/780327029",name:"",highway:"footway",points:[[-187.78,-325.25],[-100.29,-310.37]]},{id:"way/881530944",name:"",highway:"footway",points:[[-287.93,-191.1],[-283.83,-186.08],[-278.96,-180.15]]},{id:"way/881530945",name:"",highway:"steps",points:[[-268.51,-197.38],[-254.81,-175.14]]},{id:"way/881530946",name:"",highway:"footway",points:[[-328.22,-185.49],[-327.68,-188.64],[-326.47,-195.66]]},{id:"way/881530947",name:"",highway:"service",points:[[-19.13,-174.03],[-103.53,-188.88],[-113.71,-190.5]]},{id:"way/881530948",name:"",highway:"steps",points:[[-282.45,-253.31],[-283.01,-250.18]]},{id:"way/881530949",name:"",highway:"footway",points:[[-283.01,-250.18],[-284.66,-241.88],[-290.01,-240.28],[-293.55,-231.69],[-295.78,-227.57]]},{id:"way/881530950",name:"",highway:"footway",points:[[-245.41,-227.44],[-244.13,-227.17],[-246.8,-213.79],[-240.22,-216.09]]},{id:"way/881530951",name:"",highway:"footway",points:[[-270.19,-235.8],[-273.72,-236.43],[-273.13,-239.93],[-284.66,-241.88]]},{id:"way/881530953",name:"",highway:"footway",points:[[-293.55,-231.69],[-271.5,-227.76]]},{id:"way/902361422",name:"",highway:"footway",points:[[-294.19,-529.26],[-295.63,-526.83],[-328.37,-309.6],[-328.47,-307.29],[-327.28799004458114,-306.2268513808802]]},{id:"way/1120837503",name:"",highway:"footway",points:[[.41576916774284456,-482.57228580072336],[-38.86999999999999,-488.69],[-68.88,-493.59],[-74.04,-494.45],[-78.09,-495.12],[-154.16,-507.55],[-187.33,-512.98],[-294.19,-529.26]]},{id:"way/1176538646",name:"",highway:"footway",points:[[-65.52,-124.97],[-64.1,-137.2]]},{id:"way/1176539486",name:"",highway:"service",points:[[-13.19,-190.44],[-15.7,-175.86],[-19.13,-174.03]]},{id:"way/1176539487",name:"",highway:"steps",points:[[-19.13,-174.03],[-22.92,-190.3]]},{id:"way/1274476714",name:"",highway:"service",points:[[-209.73,-123.59],[-200.98,-107.6],[-188.13,-104.55],[-176.7,-117.08]]},{id:"way/1274476715",name:"",highway:"footway",points:[[-273.16,-213.01],[-270.65,-226.57],[-270.46,-227.58]]},{id:"way/1274476716",name:"",highway:"footway",points:[[-245.41,-227.44],[-247.11,-227.76],[-247.67,-223.89],[-270.46,-227.58],[-271.5,-227.76]]},{id:"way/1274476717",name:"",highway:"footway",points:[[-270.19,-235.8],[-268.98,-235.63],[-246.46,-231.53],[-246.59,-230.82],[-247.11,-227.76]]},{id:"way/1274476726",name:"",highway:"service",points:[[-371.51,-128.14],[-366.99,-126.96]]},{id:"way/1274476730",name:"",highway:"footway",points:[[-305.85,-88.01],[-301.23,-112.02]]},{id:"way/1274476733",name:"",highway:"footway",points:[[-376.48,-83.49],[-372.21,-82.63]]},{id:"way/1274476734",name:"",highway:"steps",points:[[-381.03,-84.41],[-376.48,-83.49]]},{id:"way/1363613790",name:"",highway:"footway",points:[[-294.19,-529.26],[-293.9845920565598,-531.805054518723]]},{id:"way/1363613806",name:"",highway:"path",points:[[-12.81,-109.37],[-16.05,-90.04]]},{id:"way/1363613807",name:"",highway:"service",points:[[-6.25,-87.91],[-3.42,-113.7]]},{id:"way/1363613808",name:"",highway:"footway",points:[[24.44,-84.15],[34.84480053588317,-85.90605183765463]]},{id:"way/1363613809",name:"",highway:"footway",points:[[-3.86,-81.39],[16.27,-83.17]]},{id:"way/1363613810",name:"",highway:"footway",points:[[16.27,-83.17],[24.44,-84.15]]},{id:"way/1363613811",name:"",highway:"service",points:[[-3.86,-81.39],[-6.25,-87.91]]},{id:"way/1363613820",name:"",highway:"service",points:[[-133.29,-216.7],[-109.45,-214.61]]},{id:"way/1363613821",name:"",highway:"service",points:[[-110.54,-207.89],[-134.12,-211.5]]},{id:"way/1363613822",name:"",highway:"service",points:[[-100.05,-209.23],[-85.71,-206.98]]},{id:"way/1363613823",name:"",highway:"service",points:[[-85.43,-212.01],[-99.22,-214.19]]},{id:"way/1363613827",name:"",highway:"footway",points:[[34.01,-355.34],[43.93,-354.63],[50.31,-354.16],[54.35215667197173,-353.86923837761555]]},{id:"way/1363613828",name:"",highway:"service",points:[[47.32,-319.39],[45.92,-310.16],[46.94,-305.12],[47.39,-302.57],[46.48,-298.09],[44.35,-295.6],[41.32,-293.46],[25.49,-292.96],[22.63,-293.78],[16.97,-293.73]]},{id:"way/1363613831",name:"",highway:"service",points:[[16.97,-293.73],[20.77,-290.77],[41.65,-289.3],[49.926364630694,-288.1305136934889]]},{id:"way/1363613834",name:"",highway:"service",points:[[19.39,-286.4],[49.772084220818485,-285.8389018657372]]},{id:"way/1363613835",name:"",highway:"service",points:[[55.00836584036728,-363.61627426498205],[51.89,-361.22],[50.54,-356.79],[50.31,-354.16],[49.93,-349.28],[49.71,-346.26],[46.39,-341.83]]},{id:"way/1363613836",name:"",highway:"service",points:[[46.39,-341.83],[46.29,-337.43],[46.15,-329.02]]},{id:"way/1363613837",name:"",highway:"service",points:[[51.89,-361.22],[44.21,-357.19],[43.95,-355.01],[43.93,-354.63],[43.57,-346.64],[46.39,-341.83]]},{id:"way/1381195850",name:"",highway:"service",points:[[90.8,-136.62],[65.15,-133.81],[59.942260597634096,-133.32866850196362]]},{id:"way/1428213393",name:"",highway:"service",points:[[-284.65,-340.8],[-254.23,-335.34]]},{id:"way/1429455446",name:"",highway:"service",points:[[-336.81,-145.25],[-339.9,-139.19]]},{id:"way/1429455447",name:"",highway:"steps",points:[[-342.7,-152.86],[-338.46,-152.05]]},{id:"way/1429455448",name:"",highway:"steps",points:[[-333.6,-180.16],[-331.43,-179.75]]},{id:"way/1429455449",name:"",highway:"service",points:[[-338.46,-152.05],[-335.66,-151.48]]},{id:"way/1429455450",name:"",highway:"footway",points:[[-301.48,-214.41],[-300.77,-206.77]]},{id:"way/1429455451",name:"",highway:"steps",points:[[-300.77,-206.77],[-298.28,-203.73],[-296.88,-202.01]]},{id:"way/1429455452",name:"",highway:"path",points:[[-290.1,-179.04],[-289.63,-182.09]]},{id:"way/1429455453",name:"",highway:"footway",points:[[-339.16,-183.39],[-339.55,-181.27],[-344.73,-153.27],[-345.25,-150.45]]},{id:"way/1429455454",name:"",highway:"footway",points:[[-339.16,-183.39],[-339.05,-184.26],[-337.16,-195.56]]},{id:"way/1429455456",name:"",highway:"footway",points:[[-337.16,-195.56],[-335.84,-203.67],[-331.4,-230.88]]},{id:"way/1429455457",name:"",highway:"footway",points:[[-331.4,-230.88],[-299.76,-225.49]]},{id:"way/1429455459",name:"",highway:"service",points:[[-336.81,-145.25],[-335.66,-151.48],[-335.16,-154.13],[-330.8,-177.64],[-330.44,-179.56],[-329.55,-184.51]]},{id:"way/1429455460",name:"",highway:"footway",points:[[-326.89,-218.24],[-328.35,-209.86],[-328.74,-207.67]]},{id:"way/1429455461",name:"",highway:"footway",points:[[-295.47,-200.29],[-302.54,-195.9]]},{id:"way/1429455462",name:"",highway:"footway",points:[[-302.54,-195.9],[-302.79,-194.39],[-306.44,-195.07]]},{id:"way/1429455463",name:"",highway:"footway",points:[[-306.44,-195.07],[-314.85,-188.87]]},{id:"way/1429455464",name:"",highway:"footway",points:[[-314.85,-188.87],[-315.3,-186.71]]},{id:"way/1429455465",name:"",highway:"footway",points:[[-331.25,-181.01],[-330.7,-184.62]]},{id:"way/1429455466",name:"",highway:"footway",points:[[-336.08,-183.62],[-339.05,-184.26]]},{id:"way/1429455467",name:"",highway:"service",points:[[-329.55,-184.51],[-328.22,-185.49],[-324.35,-188.3]]},{id:"way/1429455468",name:"",highway:"steps",points:[[-337.45,-180.87],[-334.87,-180.39]]},{id:"way/1429455469",name:"",highway:"footway",points:[[-334.87,-180.39],[-333.6,-180.16]]},{id:"way/1429455470",name:"",highway:"footway",points:[[-337.45,-180.87],[-339.55,-181.27]]},{id:"way/1429455471",name:"",highway:"footway",points:[[-342.7,-152.86],[-344.73,-153.27]]},{id:"way/1429455472",name:"",highway:"steps",points:[[-332.71,-178.01],[-337.8,-178.97]]},{id:"way/1429455473",name:"",highway:"service",points:[[-330.8,-177.64],[-332.71,-178.01]]},{id:"way/1429455474",name:"",highway:"footway",points:[[-332.51,-184.99],[-333.6,-180.16]]},{id:"way/1429455475",name:"",highway:"footway",points:[[-330.7,-184.62],[-332.51,-184.99]]},{id:"way/1429455476",name:"",highway:"footway",points:[[-334.87,-180.39],[-334.03,-185.3]]},{id:"way/1429455477",name:"",highway:"footway",points:[[-334.03,-185.3],[-335.66,-185.65]]},{id:"way/1429455478",name:"",highway:"footway",points:[[-335.66,-185.65],[-336.08,-183.62]]},{id:"way/1429455479",name:"",highway:"footway",points:[[-331.43,-179.75],[-331.25,-181.01]]},{id:"way/1429455480",name:"",highway:"service",points:[[-331.43,-179.75],[-330.44,-179.56]]},{id:"way/1429455481",name:"",highway:"service",points:[[-335.16,-154.13],[-336.92,-154.49]]},{id:"way/1429455482",name:"",highway:"steps",points:[[-336.92,-154.49],[-342.19,-155.55]]},{id:"way/1429455483",name:"",highway:"footway",points:[[-345.25,-150.45],[-345.36,-149.75]]},{id:"way/1429455484",name:"",highway:"footway",points:[[-354.38,-151.41],[-345.36,-149.75]]},{id:"way/1429455485",name:"",highway:"footway",points:[[-354.38,-151.41],[-354.55,-150.54]]},{id:"way/1429455486",name:"",highway:"footway",points:[[-354.55,-150.54],[-342.41,-148.29]]},{id:"way/1429455487",name:"",highway:"service",points:[[-342.41,-148.29],[-336.81,-145.25]]},{id:"way/1429455488",name:"",highway:"service",points:[[-336.81,-145.25],[-352.34,-148.12]]},{id:"way/1429455489",name:"",highway:"service",points:[[-352.34,-148.12],[-353.64,-141.53]]},{id:"way/1429455491",name:"",highway:"footway",points:[[-283.83,-186.08],[-268.51,-197.38]]},{id:"way/1429455492",name:"",highway:"footway",points:[[-296.88,-202.01],[-295.47,-200.29],[-293.47,-197.85]]},{id:"way/1429455493",name:"",highway:"footway",points:[[-292.35,-196.48],[-290.55,-194.29],[-289.43,-192.92]]},{id:"way/1429455494",name:"",highway:"steps",points:[[-289.43,-192.92],[-287.93,-191.1]]},{id:"way/1429455495",name:"",highway:"steps",points:[[-293.47,-197.85],[-292.35,-196.48]]},{id:"way/1429455496",name:"",highway:"footway",points:[[-273.16,-213.01],[-273.2,-208.72]]},{id:"way/1429455497",name:"",highway:"steps",points:[[-273.2,-208.72],[-271.17,-205.39]]},{id:"way/1429455498",name:"",highway:"footway",points:[[-271.17,-205.39],[-247.52,-201.4],[-243.69,-200.74]]},{id:"way/1429455499",name:"",highway:"service",points:[[-33,-92.96],[-19.13,-174.03]]},{id:"way/1429455500",name:"",highway:"footway",points:[[-271.17,-205.39],[-268.51,-197.38]]},{id:"way/1429455504",name:"",highway:"footway",points:[[-281.90490278334306,-256.6905590541795],[-282.45,-253.31]]},{id:"way/1429455505",name:"",highway:"steps",points:[[-296.043901178693,-258.4700880925989],[-296.3,-257.09]]},{id:"way/1429455507",name:"",highway:"footway",points:[[-292.5980094925886,-258.0363894565847],[-291.38,-257.28],[-296.3,-257.09]]},{id:"way/1429455508",name:"",highway:"service",points:[[-308.18743666498807,-259.99846891722973],[-308.34,-259.21]]},{id:"way/1429455513",name:"",highway:"pedestrian",points:[[-331.31,-199.35],[-329.22,-196.18],[-326.47,-195.66],[-323.8,-195.14],[-322.37,-202.88],[-322.79,-206.65],[-328.74,-207.67],[-329.87,-207.86],[-330.74,-202.71],[-331.31,-199.35]]},{id:"way/1429455514",name:"",highway:"footway",points:[[-326.89,-218.24],[-327.01,-226.3]]},{id:"way/1429455740",name:"",highway:"footway",points:[[-333.65,-203.28],[-330.74,-202.71]]},{id:"way/1429455741",name:"",highway:"footway",points:[[-333.65,-203.28],[-335.84,-203.67]]},{id:"way/1448565642",name:"",highway:"footway",points:[[-246.21,-343.31],[-227.79,-441.93]]},{id:"way/1448565643",name:"",highway:"service",points:[[-258.34,-491.93],[-207.95,-483.35]]},{id:"way/1448565644",name:"",highway:"service",points:[[-216.83,-432.58],[-210.9,-466.5],[-207.95,-483.35]]},{id:"way/1448565645",name:"",highway:"service",points:[[-210.9,-466.5],[-261.29,-474.92]]},{id:"way/1448565646",name:"",highway:"service",points:[[-255.36,-509.07],[-183.99,-496.98]]},{id:"way/1448565647",name:"",highway:"service",points:[[-187.78,-325.25],[-181.97,-328.65],[-176.25,-328.93]]},{id:"way/1448565651",name:"",highway:"service",points:[[-254.23,-335.34],[-245.83,-329.37]]},{id:"way/1448565652",name:"",highway:"service",points:[[-254.23,-335.34],[-244.62,-340.26]]},{id:"way/1448565653",name:"",highway:"service",points:[[-245.83,-329.37],[-234.3,-331.39],[-229.74,-332.19]]},{id:"way/1448565654",name:"",highway:"service",points:[[-244.62,-340.26],[-234.3,-331.39]]},{id:"way/1448565655",name:"",highway:"steps",points:[[-246.21,-343.31],[-244.62,-340.26]]},{id:"way/1448567916",name:"",highway:"service",points:[[-181.35,-444.42],[-191.83,-390.78]]},{id:"way/1448567917",name:"",highway:"service",points:[[-191.83,-390.78],[-196.13,-368.73]]},{id:"way/1453604134",name:"",highway:"service",points:[[-19.68905300385037,-264.2192193407742],[-18.05,-297.67]]},{id:"way/1453604135",name:"",highway:"service",points:[[-18.05,-297.67],[-24.37,-306.37],[-31.48,-298.69]]},{id:"way/1453604136",name:"",highway:"service",points:[[-31.48,-298.69],[-33.781379565096756,-265.7388297518523]]},{id:"way/1465116739",name:"",highway:"service",points:[[-154.02343604881912,-508.39925707140605],[-154.16,-507.55],[-154.98,-502.41],[-155.8,-497.28]]},{id:"way/1465116741",name:"",highway:"service",points:[[-78.00207455321944,-495.6861540963431],[-78.09,-495.12],[-78.49,-492.52],[-79.5,-486]]},{id:"way/1489338904",name:"",highway:"footway",points:[[-270.46,-227.58],[-269.15,-234.66],[-268.98,-235.63]]},{id:"way/1491159661",name:"",highway:"service",points:[[-341.4,-76.71],[-325.74,-73.69],[-321.9,-75.22],[-305.85,-88.01],[-263.37,-80.24]]},{id:"way/1491159669",name:"",highway:"footway",points:[[-372.21,-82.63],[-350.24,-78.4],[-341.4,-76.71]]},{id:"way/1491237649",name:"",highway:"steps",points:[[-303.96,-306.13],[-308.33,-305.36],[-308.63683798606036,-303.4487320627326]]},{id:"way/1491237650",name:"",highway:"footway",points:[[-103.02281383016623,-273.2053047820671],[-102.11,-285.65],[-100.29,-310.37],[-98.81,-330.32]]},{id:"way/1491237653",name:"",highway:"footway",points:[[-98.81,-330.32],[-91.55,-331.23]]},{id:"way/1546530200",name:"",highway:"footway",points:[[-87.74,-462.35],[-105.46,-464.88]]},{id:"way/1546530201",name:"",highway:"footway",points:[[-87.74,-462.35],[-78.03,-460.95]]},{id:"way/1546530202",name:"",highway:"service",points:[[-84.21,-423.52],[-110.94,-421.71],[-120.87,-424.46]]},{id:"way/1546530203",name:"",highway:"footway",points:[[-112.01,-444.08],[-113.41,-427.19]]},{id:"way/1546530204",name:"",highway:"footway",points:[[-113.41,-427.19],[-114.22,-417.17]]},{id:"way/1546530205",name:"",highway:"footway",points:[[-105.46,-464.88],[-112.01,-444.08]]},{id:"way/1546530206",name:"",highway:"footway",points:[[-112.01,-444.08],[-145.03,-437.87]]},{id:"way/1546530207",name:"",highway:"footway",points:[[-106.52,-470.94],[-105.46,-464.88]]},{id:"way/1546530208",name:"",highway:"footway",points:[[-114.22,-417.17],[-115.46,-402],[-116.56,-388.7]]},{id:"way/1546530209",name:"",highway:"footway",points:[[-151.45,-407.7],[-129.92,-404.2],[-115.46,-402],[-86.27,-397.55]]},{id:"way/1546530210",name:"",highway:"footway",points:[[-116.56,-388.7],[-119.16,-380.28]]},{id:"way/1546530211",name:"",highway:"steps",points:[[-119.16,-380.28],[-120.11,-374.7]]},{id:"way/1546530212",name:"",highway:"footway",points:[[-146.91,-418.99],[-129.92,-404.2]]},{id:"way/1546530213",name:"",highway:"footway",points:[[-154.18,-418.99],[-151.45,-407.7]]},{id:"way/1546530214",name:"",highway:"footway",points:[[-151.45,-407.7],[-159.99,-386.18]]},{id:"way/1549824812",name:"",highway:"footway",points:[[-24.15,-312.38],[-24.37,-306.37]]},{id:"way/1549824813",name:"",highway:"footway",points:[[46.29,-337.43],[35.81,-338.32],[27.91,-338.99]]},{id:"way/1549824815",name:"",highway:"footway",points:[[40.48,-329.46],[38.03,-301.68]]},{id:"way/1549824816",name:"",highway:"footway",points:[[38.03,-301.68],[-24.370000000000005,-306.37]]},{id:"way/1549824817",name:"",highway:"footway",points:[[33.13,-343.44],[35.81,-338.32],[40.48,-329.46]]},{id:"way/1549824818",name:"",highway:"footway",points:[[33.65,-351.67],[33.13,-343.44]]},{id:"way/1549824819",name:"",highway:"footway",points:[[33.65,-351.67],[34.01,-355.34],[34.96,-364.97]]},{id:"way/161409449",name:"",highway:"service",points:[[271.43,-258.49],[278.43,-257.97],[295.02,-256.5],[326.84,-255.51],[338.5,-254.68],[376.4,-251.95],[416.55,-248.41],[421.3,-249.85],[424.89,-255.75],[426.01,-268.86],[428.49,-305.97],[432.03,-346.72],[427.97,-356.81],[424.69,-359.46],[351.59,-364.02]]},{id:"way/161409450",name:"",highway:"service",points:[[72.390407394472,-288.23481353812167],[75.72,-288.12],[80.01,-287.42],[93.89,-291.51],[97.89,-296.33],[98.33,-341.8]]},{id:"way/161409494",name:"",highway:"service",points:[[198.30194683482773,-451.44476037350165],[198.2,-450.41],[197.68,-445.15],[195.83,-426.58],[214.49,-424.72],[216.28,-442.71],[216.73,-447.31],[216.8215120749228,-448.23394119018434]]},{id:"way/161409497",name:"",highway:"service",points:[[271.43,-258.49],[255.89,-259.44],[209.45,-262.31]]},{id:"way/206352213",name:"",highway:"service",points:[[75.51166875585423,-346.0942061233941],[85.22,-348.28],[93.42,-352.28],[98.78,-354.02],[101.87,-404.63],[93.07,-415.7],[89.3,-418.47],[80.49,-421.01],[79.5600542206225,-421.1398677397634]]},{id:"way/251597227",name:"",highway:"service",points:[[458.79,-131.47],[514.87,-126.46],[632.85,-117.58]]},{id:"way/251610154",name:"",highway:"service",points:[[514.87,-126.46],[517.76,-158.39],[519.404214099268,-176.65654293844187]]},{id:"way/444931203",name:"",highway:"service",points:[[98.33,-341.8],[91.07,-342.38],[84.45,-341.74],[82.31,-337.48],[80.82,-328.75],[80.01,-287.42]]},{id:"way/551108583",name:"",highway:"service",points:[[464.8649358806883,-310.3748833806814],[467.27,-310.23],[528.82,-306.37]]},{id:"way/551108584",name:"",highway:"service",points:[[580.4768835449297,-385.11098097711476],[579.54,-342.62],[549.31,-344.7]]},{id:"way/551108585",name:"",highway:"service",points:[[316.8,-336.92],[315.01,-308.13],[342.79,-306.65],[347.09,-306.42],[347.49,-312.13],[349.45,-336.89]]},{id:"way/551418933",name:"",highway:"service",points:[[259.28,-85.16],[339.41,-80.96],[342.8,-86.65],[385.5,-83.87],[385.71,-87.95],[408.33,-86.11]]},{id:"way/562770761",name:"",highway:"footway",points:[[318.0609948083985,-430.23942658457577],[286.09,-435.41],[280.39,-436.46],[275.72,-437.32],[216.73,-447.31],[198.2,-450.41],[146.11,-459.55],[84.91,-470.02]]},{id:"way/562770766",name:"",highway:"footway",points:[[286.11059472517115,-436.01189745177686],[286.09,-435.41]]},{id:"way/562770767",name:"",highway:"footway",points:[[275.7548295851283,-437.88287097394743],[275.72,-437.32]]},{id:"way/570589406",name:"",highway:"footway",points:[[84.91,-470.02],[82.96,-468.21],[80.94,-431.7],[80.49,-421.01],[78.48,-392.44],[77.53,-378.08],[76.72952171310038,-368.6697690788897]]},{id:"way/1012728640",name:"",highway:"footway",points:[[276.82,-290.49],[277.14,-284.01],[277.39,-278.95],[278.06,-265.56],[278.43,-257.97]]},{id:"way/1012728641",name:"",highway:"footway",points:[[268.71,-293.72],[268.34,-309.88]]},{id:"way/1012728642",name:"",highway:"footway",points:[[277.14,-284.01],[290.99,-284.93]]},{id:"way/1120837494",name:"",highway:"service",points:[[280.39,-436.46],[280.43258386349424,-437.0377422674068]]},{id:"way/1120837504",name:"",highway:"footway",points:[[82.96,-468.21],[82.09739882629505,-468.1750886540153]]},{id:"way/1271680526",name:"",highway:"service",points:[[410.44,-407.82],[410.814889950193,-413.48160332944514]]},{id:"way/1281916235",name:"",highway:"service",points:[[271.43,-258.49],[267.52,-251.02],[266.8391512999947,-243.09189513771582]]},{id:"way/1281916236",name:"",highway:"service",points:[[275.37912283024764,-242.68642542883288],[274.55,-250.35],[271.43,-258.49]]},{id:"way/1281936900",name:"",highway:"path",points:[[269.48,-276.82],[270.19,-277.57],[270.63,-278.5],[270.7,-279.17],[270.74,-279.52],[270.52,-280.53],[270,-281.42],[269.23,-282.08],[268.28,-282.49],[267.81,-282.52],[267.19,-282.55],[266.15,-282.25],[265.26,-281.62],[264.64,-280.73],[264.36,-279.67],[264.44,-278.59],[264.88,-277.59],[265.64,-276.8],[266.55,-276.33],[267.24,-276.23],[267.56,-276.17],[268.58,-276.34],[269.48,-276.82]]},{id:"way/1281936901",name:"",highway:"path",points:[[267.81,-282.52],[268.71,-293.72]]},{id:"way/1281936902",name:"",highway:"path",points:[[267.24,-276.23],[266.55,-266.48]]},{id:"way/1281936903",name:"",highway:"footway",points:[[278.06,-265.56],[266.55,-266.48],[255.56,-267.65]]},{id:"way/1281936904",name:"",highway:"path",points:[[264.36,-279.67],[258.16,-280.17]]},{id:"way/1281936905",name:"",highway:"path",points:[[270.7,-279.17],[277.39,-278.95]]},{id:"way/1281936906",name:"",highway:"footway",points:[[277.14,-284.01],[281.76,-279.44]]},{id:"way/1281936907",name:"",highway:"footway",points:[[281.76,-279.44],[295.3,-261.32]]},{id:"way/1363486379",name:"",highway:"service",points:[[423.51868106954817,-135.12051533025044],[420.95,-135.33]]},{id:"way/1363486384",name:"",highway:"service",points:[[413.62,-140.89],[419.47,-143.49],[421.12,-147.55],[420.8,-152.02],[418.54,-155.06],[414.02,-156.44],[408.09,-154.47]]},{id:"way/1363500409",name:"",highway:"service",points:[[420.8,-370.94],[437.78,-369.43],[438.509055823374,-369.36466709525774]]},{id:"way/1363613794",name:"",highway:"path",points:[[230.02,-117.48],[230.81,-116.04],[229.89,-100.71],[227.54,-86.66],[205.07,-87.52],[194.18,-85.72],[190.72,-87.39]]},{id:"way/1363613796",name:"",highway:"path",points:[[235.04,-117.16],[244.23,-116.51],[244.12,-111.6],[253.8,-111.06],[254.88,-115.55],[261.72,-115.34]]},{id:"way/1363613797",name:"",highway:"path",points:[[244.23,-116.51],[244.59,-120.46],[254.16,-120.21],[254.88,-115.55]]},{id:"way/1363613798",name:"",highway:"path",points:[[230.02,-117.48],[232.3,-117.33]]},{id:"way/1363613799",name:"",highway:"steps",points:[[232.3,-117.33],[235.04,-117.16]]},{id:"way/1363613842",name:"",highway:"steps",points:[[78.48,-392.44],[88.46,-391.72]]},{id:"way/1363613843",name:"",highway:"steps",points:[[77.53,-378.08],[87.63,-377.3]]},{id:"way/1363613844",name:"",highway:"footway",points:[[89.42,-405.55],[88.46,-391.72],[87.63,-377.3],[86.07,-352.73]]},{id:"way/1363613845",name:"",highway:"footway",points:[[86.07,-352.73],[93.42,-352.28],[103.4,-351.72]]},{id:"way/1363613846",name:"",highway:"service",points:[[93.42,-352.28],[90.53,-354.84],[93.53,-405.17],[93.07,-415.7]]},{id:"way/1363613847",name:"",highway:"footway",points:[[80.94,-431.7],[86.57,-425.83],[101.7,-416.14],[106.66,-404.34],[105.05,-375.58],[103.4,-351.72]]},{id:"way/1363613848",name:"",highway:"footway",points:[[107.55,-375.24],[105.05,-375.58]]},{id:"way/1363613851",name:"",highway:"footway",points:[[75.1412823585336,-339.22828575031497],[80.65,-343.58],[92.85,-346.68],[103.4,-351.72]]},{id:"way/1363613853",name:"",highway:"service",points:[[209.45,-262.31],[198.7,-262.98],[135.55,-268.89]]},{id:"way/1363613860",name:"",highway:"service",points:[[428.49,-305.97],[347.49,-312.13]]},{id:"way/1387750966",name:"",highway:"service",points:[[530.57,-225.23],[530.4503580245598,-223.43537036839695]]},{id:"way/1387750967",name:"",highway:"service",points:[[530.57,-225.23],[530.89,-230.77]]},{id:"way/1387750968",name:"",highway:"steps",points:[[527.23,-236.15],[530.89,-230.77]]},{id:"way/1387750969",name:"",highway:"steps",points:[[534.52,-235.73],[530.89,-230.77]]},{id:"way/1387750970",name:"",highway:"service",points:[[560.75,-228.6],[530.89,-230.77],[506.1,-232.21]]},{id:"way/1387750973",name:"",highway:"service",points:[[564.88,-281.35],[563.41,-259.54],[560.75,-228.6],[560.22,-222.64],[560.1118657359285,-221.32020744363956]]},{id:"way/1387750975",name:"",highway:"service",points:[[554.83,-237.79],[557.57,-240.16],[558.65,-251.67]]},{id:"way/1387750976",name:"",highway:"service",points:[[558.65,-251.67],[559.12,-257.29],[563.41,-259.54]]},{id:"way/1387750978",name:"",highway:"service",points:[[592.35,-224.2],[592.062435481129,-219.0418114427505]]},{id:"way/1387750983",name:"",highway:"footway",points:[[583.63,-226.16],[583.3557415207288,-219.6626860267889]]},{id:"way/1387750984",name:"",highway:"service",points:[[578.9360279102281,-219.97785592502683],[579.4,-226.48]]},{id:"way/1387750985",name:"",highway:"service",points:[[579.4,-226.48],[580.6,-243.56]]},{id:"way/1387751002",name:"",highway:"service",points:[[489.6959346848165,-399.8333737426522],[488.2,-385.49]]},{id:"way/1387751003",name:"",highway:"service",points:[[488.2,-385.49],[507.34,-383.45],[577.17,-376.02]]},{id:"way/1387751004",name:"",highway:"service",points:[[506.5,-369.65],[507.34,-383.45]]},{id:"way/1387751005",name:"",highway:"footway",points:[[506.73,-331.1],[466.54,-334.32],[466.04542570922297,-334.3580441762136]]},{id:"way/1387751006",name:"",highway:"pedestrian",points:[[487.64,-367.72],[486.09,-348.87],[507.92,-347.07],[509.47,-365.92],[503.47,-366.42],[487.64,-367.72]]},{id:"way/1387751007",name:"",highway:"footway",points:[[470.04,-365.06],[467.56712336468763,-365.27327840444417]]},{id:"way/1387751008",name:"",highway:"steps",points:[[487.89,-381.73],[487.79,-379.85]]},{id:"way/1387751009",name:"",highway:"footway",points:[[487.89,-381.73],[488.2,-385.49]]},{id:"way/1429455510",name:"",highway:"footway",points:[[84.88130234009493,-471.1090006732392],[84.91,-470.02]]},{id:"way/1448561783",name:"",highway:"service",points:[[420.95,-135.33],[413.62,-140.89]]},{id:"way/1453604128",name:"",highway:"service",points:[[118.05,-252],[118.0474500460597,-250.15638330116124]]},{id:"way/1453604129",name:"",highway:"footway",points:[[255.56,-267.65],[258.16,-280.17],[260.38,-290.92]]},{id:"way/1453604130",name:"",highway:"footway",points:[[260.38,-290.92],[268.71,-293.72],[276.82,-290.49]]},{id:"way/1453604131",name:"",highway:"footway",points:[[255.89,-259.44],[255.56,-267.65]]},{id:"way/1453604132",name:"",highway:"service",points:[[118.05,-252],[118.08,-285.64]]},{id:"way/1453604133",name:"",highway:"service",points:[[209.45,-262.31],[206.59,-283.84]]},{id:"way/1460955887",name:"",highway:"footway",points:[[251.33,-165.69],[124.31,-174.72]]},{id:"way/1462189093",name:"",highway:"service",points:[[577.17,-376.02],[576,-354.32],[571.46,-350.4],[565.49,-350.75]]},{id:"way/1465116762",name:"",highway:"footway",points:[[413.62,-140.89],[405.91,-144.42],[399.74,-148.36]]},{id:"way/1465116763",name:"",highway:"footway",points:[[350.34,-157.04],[342.67,-157.57],[333.58,-158.22],[324.96,-158.82],[314.61,-159.54],[295.91,-160.86],[285.8,-161.57],[275.81,-162.27],[265.59,-162.98]]},{id:"way/1465116764",name:"",highway:"steps",points:[[394,-154.83],[380.3,-151.77]]},{id:"way/1465116765",name:"",highway:"footway",points:[[399.74,-148.36],[400.53,-160.77]]},{id:"way/1465116766",name:"",highway:"footway",points:[[400.53,-160.77],[420.5,-160.06]]},{id:"way/1465116767",name:"",highway:"footway",points:[[366.66,-154.17],[368.77,-182.52]]},{id:"way/1465116768",name:"",highway:"steps",points:[[357.3,-160.98],[357.03,-155.86]]},{id:"way/1465116769",name:"",highway:"footway",points:[[350.34,-157.04],[349.48,-145.48]]},{id:"way/1465116770",name:"",highway:"footway",points:[[342.67,-157.57],[343.07,-162.17]]},{id:"way/1465116771",name:"",highway:"footway",points:[[399.74,-148.36],[380.3,-151.77],[370.13,-153.57],[366.66,-154.17],[357.03,-155.86],[350.34,-157.04]]},{id:"way/1465116772",name:"",highway:"footway",points:[[332.63,-142.71],[333.58,-158.22]]},{id:"way/1465116774",name:"",highway:"footway",points:[[314.12,-153.14],[314.61,-159.54]]},{id:"way/1465116775",name:"",highway:"footway",points:[[324.96,-158.82],[325.28,-163.67]]},{id:"way/1465116776",name:"",highway:"footway",points:[[294.86,-145.38],[295.91,-160.86]]},{id:"way/1465116777",name:"",highway:"footway",points:[[285.8,-161.57],[289.15,-174.52]]},{id:"way/1465116779",name:"",highway:"service",points:[[178.5,-158.62],[264.81,-153.43]]},{id:"way/1465116780",name:"",highway:"footway",points:[[275.81,-162.27],[270.17,-88.5]]},{id:"way/1465116781",name:"",highway:"footway",points:[[279.3030978649932,-199.6892176190726],[280.47,-180.44],[275.81,-162.27]]},{id:"way/1465116783",name:"",highway:"steps",points:[[289.15,-174.52],[280.47,-180.44]]},{id:"way/1465116784",name:"",highway:"service",points:[[266.71,-176.87],[243.61,-178.2]]},{id:"way/1469333491",name:"",highway:"service",points:[[462.114954964739,-254.5055036557211],[464.23,-253.6]]},{id:"way/1469333492",name:"",highway:"service",points:[[464.23,-253.6],[463.16,-234.12]]},{id:"way/1469333493",name:"",highway:"service",points:[[463.27,-164.61],[453.15,-165.33],[450.61566260508744,-165.51232643128867]]},{id:"way/1469333508",name:"",highway:"service",points:[[408.33,-86.11],[412.38,-136.76],[413.62,-140.89]]},{id:"way/1469333509",name:"",highway:"service",points:[[408.33,-86.11],[418.4,-85.23],[419.8591296894432,-85.10528806073135]]},{id:"way/1469333514",name:"",highway:"service",points:[[417.85,-79.2],[415.2,-79.39],[411.88,-79.63]]},{id:"way/1469333517",name:"",highway:"service",points:[[419.4799452209972,-79.9229595738294],[417.85,-79.2]]},{id:"way/1469333519",name:"",highway:"footway",points:[[411.88,-79.63],[411.03,-81.17],[408.33,-86.11]]},{id:"way/1491373705",name:"",highway:"service",points:[[195.83,-426.58],[119.88,-431.49]]},{id:"way/1491373707",name:"",highway:"service",points:[[195.83,-426.58],[196.37,-417.68],[204.02,-417.03],[212.07,-416.33],[214.49,-424.72]]},{id:"way/1491373710",name:"",highway:"footway",points:[[204.02,-417.03],[203.74,-413.35]]},{id:"way/1491373712",name:"",highway:"service",points:[[214.49,-424.72],[231,-426.66]]},{id:"way/1491373713",name:"",highway:"service",points:[[146.154155640717,-460.4858542740848],[146.11,-459.55],[145.71,-451.3],[145.58,-448.37]]},{id:"way/1491373714",name:"",highway:"footway",points:[[427.2357638706733,-410.5148481065672],[426.89,-405.78],[425.73,-389.84],[425.09,-381.17]]},{id:"way/1491373715",name:"",highway:"footway",points:[[440.6800169911383,-401.7457264049851],[426.89,-405.78]]},{id:"way/1491373716",name:"",highway:"footway",points:[[425.73,-389.84],[440.0691171342542,-392.63382482341973]]},{id:"way/1491373717",name:"",highway:"footway",points:[[425.09,-381.17],[439.1902534520824,-379.5250979423778]]},{id:"way/1491373719",name:"",highway:"footway",points:[[413.7,-393.62],[422.25,-392.99]]},{id:"way/1491373720",name:"",highway:"footway",points:[[422.25,-392.99],[425.73,-389.84]]},{id:"way/1496967860",name:"",highway:"service",points:[[349.45,-336.89],[351.41,-361.7],[351.59,-364.02],[347.4,-369.77],[350.38,-411.04],[335.85,-412.26]]},{id:"way/1504020695",name:"",highway:"footway",points:[[342.79,-306.65],[338.5,-254.68]]},{id:"way/1504020696",name:"\u56DB\u6A13\u6A4B",highway:"footway",points:[[324.8,-384.27],[353.53,-382.4]]},{id:"way/1504020698",name:"",highway:"footway",points:[[310.76,-364.65],[340.24,-362.51],[351.41,-361.7]]}],trees:[{id:"node/13437893351",point:[-144.81,138.42],species:null,height:null},{id:"node/5717988446",point:[516.34,80.03],species:null,height:null},{id:"node/6359792634",point:[153.77,505.97],species:null,height:null},{id:"node/12016149223",point:[392.71,275.21],species:null,height:null},{id:"node/13290321522",point:[508.68,199.05],species:null,height:null},{id:"node/13290321523",point:[532,215.72],species:null,height:null},{id:"node/13290321524",point:[521.62,224.82],species:null,height:null},{id:"node/13290321525",point:[529.19,239.04],species:null,height:null},{id:"node/13475283293",point:[407.03,2.69],species:null,height:null},{id:"node/5361759657",point:[-257.77,-130.27],species:null,height:null},{id:"node/5361759658",point:[-213.87,-150.29],species:"Ficus microcarpa",height:null},{id:"node/5361759659",point:[-185.51,-144.78],species:"Ficus microcarpa",height:20},{id:"node/5361759660",point:[-146,-141.64],species:"Ficus microcarpa",height:null},{id:"node/5361759661",point:[-247.91,-150.42],species:null,height:null},{id:"node/5361759662",point:[-244.49,-168.2],species:null,height:null},{id:"node/5361759663",point:[-239.34,-193.72],species:null,height:null},{id:"node/5361759664",point:[-143.04,-186.45],species:null,height:null},{id:"node/5361759665",point:[-161.47,-189.67],species:null,height:null},{id:"node/5361759666",point:[-180.54,-193.31],species:null,height:null},{id:"node/5361759667",point:[-220.85,-200.39],species:null,height:null},{id:"node/5361759668",point:[-124.17,-185.16],species:null,height:null},{id:"node/5361759669",point:[-125.03,-179.16],species:null,height:null},{id:"node/5361759670",point:[-125.89,-172.51],species:null,height:null},{id:"node/5361759671",point:[-131.68,-146.15],species:null,height:null},{id:"node/5361759672",point:[-133.82,-133.72],species:null,height:null},{id:"node/5361759673",point:[-135.74,-124.71],species:null,height:null},{id:"node/5361759674",point:[-143.46,-121.07],species:null,height:null},{id:"node/6359811319",point:[-278.81,-231.66],species:null,height:null},{id:"node/6359813907",point:[-70.45,-149.46],species:null,height:null},{id:"node/13140491550",point:[-89.69,-152.66],species:null,height:null},{id:"node/13436973782",point:[-302.83,-500.23],species:null,height:null},{id:"node/13436978105",point:[-308.41,-463.9],species:null,height:null},{id:"node/12617587720",point:[478.12,-392.71],species:null,height:null},{id:"node/12625951274",point:[249.14,-115.43],species:null,height:null},{id:"node/12846595708",point:[497.91,-391.98],species:null,height:null},{id:"node/13277061138",point:[74.73,-142.21],species:null,height:null},{id:"node/13437878290",point:[402.35,-158.01],species:null,height:null},{id:"node/14208237030",point:[530.2,-348.98],species:null,height:null},{id:"node/14208237031",point:[533.22,-306.92],species:null,height:null},{id:"node/14208237032",point:[469.73,-234.64],species:null,height:null},{id:"node/14208237033",point:[492.26,-238.76],species:null,height:null}]};var Dt=new Ws;Dt.background=new Ge(11455440);Dt.fog=new Hs(11455440,1250,2800);var kh=52,cd=44,dt=new Wt(kh,innerWidth/innerHeight,.5,5e3);dt.position.set(0,820,680);var Jt=new $o({antialias:!0,alpha:!1});Jt.setPixelRatio(Math.min(devicePixelRatio,1.7));Jt.setSize(innerWidth,innerHeight);Jt.shadowMap.enabled=!0;Jt.shadowMap.type=so;Jt.outputColorSpace=kt;Jt.toneMapping=Sr;Jt.toneMappingExposure=1.12;document.body.append(Jt.domElement);Dt.add(new gr(15135472,7630948,2));var Ji=new xr(16773336,3.2);Ji.position.set(-420,720,-300);Ji.castShadow=!0;Ji.shadow.mapSize.set(2048,2048);Ji.shadow.camera.left=-900;Ji.shadow.camera.right=900;Ji.shadow.camera.top=900;Ji.shadow.camera.bottom=-900;Ji.shadow.bias=-25e-5;Dt.add(Ji);var ht=new tl(dt,Jt.domElement);ht.target.set(0,0,80);ht.enableDamping=!0;ht.dampingFactor=.065;ht.minDistance=55;ht.maxDistance=1800;ht.maxPolarAngle=Math.PI*.49;var al=new wt(new bn(2200,2200),new si({color:6717799,roughness:1}));al.rotation.x=-Math.PI/2;al.position.y=-.15;al.receiveShadow=!0;Dt.add(al);var Pn={university:12236201,school:13090994,dormitory:12889746,apartments:12103844,yes:11184543,industrial:11184538,concrete:12039339,stone:12169888,brick:11110263,glass:7440004,metal:9605771,wood:10518624},$3=new Map,j3=new Map,Gh=[];function ud(n,e,t){return n.has(e)||n.set(e,new si({color:e,roughness:t})),n.get(e)}function Vh(n){let e=new Mn;e.moveTo(n[0][0],-n[0][1]);for(let[t,i]of n.slice(1))e.lineTo(t,-i);return e.closePath(),e}function xs(n){let e=n.slice(0,-1);return e.reduce((t,i)=>[t[0]+i[0]/e.length,t[1]+i[1]/e.length],[0,0])}function yd(n,e,t,i=1){let s=document.createElement("canvas");s.width=1024,s.height=192;let r=s.getContext("2d");r.fillStyle="#16352fe8",r.beginPath(),r.roundRect(8,8,1008,176,28),r.fill(),r.strokeStyle="#d8cfaa",r.lineWidth=5,r.stroke(),r.fillStyle="#fff7dd",r.font="600 82px system-ui",r.textAlign="center",r.textBaseline="middle",r.fillText(n,512,96,970);let a=new er(s);a.colorSpace=kt;let o=new Zs(new ss({map:a,transparent:!0,depthTest:!1}));o.position.set(e,Math.max(11,i*1.3),t),o.scale.set(Math.max(30,Math.min(115,n.length*5.5)),Math.max(6,Math.min(22,n.length*1.05)),1),o.userData.campusLabel=!0,Dt.add(o)}var pn=Pi.buildings,ol=new Map;for(let n of pn){let e=n.height||n.levels*3.5||8,t=Pn[n.facadeMaterial]||Pn[n.building]||Pn.yes,i=new Ge(t),s=Number(n.id.match(/\d+$/)?.[0]||1);i.offsetHSL((s%9-4)*.004,0,(s%13-6)*.008);let r=i.getHex(),a=new dr(Vh(n.footprint),{depth:e,bevelEnabled:!1,curveSegments:1});a.rotateX(-Math.PI/2),a.computeVertexNormals();let o=Pn[n.roofMaterial]||new Ge(r).multiplyScalar(.79).getHex(),l=new wt(a,[ud($3,r,.82),ud(j3,o,.92)]);l.position.y=.1,l.castShadow=!0,l.receiveShadow=!0,l.userData={buildingId:n.id,name:n.name,height:e,levels:n.levels},Dt.add(l),ol.set(n.id,l);let h=n.levels&&e/n.levels>=2.4&&e/n.levels<=4.5?n.levels:Math.max(1,Math.round(e/3.4)),c=e/h,f=xs(n.footprint);for(let u=1;u<n.footprint.length;u++){let[d,g]=n.footprint[u-1],[M,p]=n.footprint[u],m=M-d,v=p-g,b=Math.hypot(m,v);if(b<7)continue;let w={x:m/b,z:v/b},A=v/b,E=-m/b,y=(d+M)/2,S=(g+p)/2;(y-f[0])*A+(S-f[1])*E<0&&(A=-A,E=-E);let U=Math.floor(b/4.1);if(!U)continue;let R=Math.atan2(-w.z,w.x),D=Math.min(1.55,b/U*.55),F=Math.min(1.25,c*.48);for(let H=0;H<h;H++)for(let P=0;P<U;P++){let k=(P+.5)/U,W=new Tt;W.position.set(d+m*k+A*.045,H*c+c*.55,g+v*k+E*.045),W.rotation.y=R,W.scale.set(D,F,.11),W.updateMatrix(),Gh.push(W.matrix.clone())}}if(n.name){let[u,d]=xs(n.footprint);yd(n.name,u,d,e)}}var Or=new $s(new Wi(1,1,1),new si({color:6323067,roughness:.3,metalness:.12}),Gh.length);Gh.forEach((n,e)=>Or.setMatrixAt(e,n));Or.castShadow=!0;Dt.add(Or);var Q3={grass:7442537,park:8427117,forest:7506283,recreation_ground:9081971,reservoir:7380128,water:7380128,swimming_pool:6524825,pitch:7834982,meadow:8689004,construction:9798507,residential:9144699};for(let n of Pi.grounds){let e=n.kind==="grassland"?"meadow":n.kind,t=Vh(n.outline),i=new wt(new ls(t),new si({color:Q3[e]||7833706,roughness:.96}));if(i.rotation.x=-Math.PI/2,i.position.y=.02,i.receiveShadow=!0,Dt.add(i),n.name){let[s,r]=xs(n.outline);yd(n.name,s,r,2)}}var il=new Map;for(let n of Pi.routes){let e=n.highway==="service"?3.6:n.highway==="residential"?5.4:n.highway==="tertiary"?6.2:n.highway==="footway"||n.highway==="path"?1.65:n.highway==="steps"?1.3:2.6,i=["primary","secondary","tertiary","residential","service","unclassified","living_street"].includes(n.highway)?7829874:n.highway==="steps"?11838860:13090470;il.has(i)||il.set(i,{vertices:[],indices:[]});let s=il.get(i);for(let r=1;r<n.points.length;r++){let[a,o]=n.points[r-1],[l,h]=n.points[r],c=l-a,f=h-o,u=Math.hypot(c,f);if(u<.35||u>170)continue;let d=-f/u*e/2,g=c/u*e/2,M=s.vertices.length/3;s.vertices.push(a+d,.035,o+g,a-d,.035,o-g,l-d,.035,h-g,l+d,.035,h+g),s.indices.push(M,M+1,M+2,M,M+2,M+3)}}for(let[n,e]of il){let t=new Ut;t.setAttribute("position",new pt(e.vertices,3)),t.setIndex(e.indices),t.computeVertexNormals();let i=new wt(t,new si({color:n,side:ai,roughness:1}));i.receiveShadow=!0,Dt.add(i)}var dd=[5272657,5994834,6848342,4614474].map(n=>new si({color:n,roughness:1}));for(let n of Pi.trees){let[e,t]=n.point,i=n.height?Math.max(2.1,n.height*.12):2.6,s=n.height||8,r=new wt(new nr(.18,.28,s*.68,7),new si({color:6837317,roughness:1}));r.position.set(e,s*.34,t),r.castShadow=!0,Dt.add(r);let a=Number(n.id.match(/\d+$/)?.[0]||0);for(let o=0;o<4;o++){let l=new wt(new fr(i*(.72+(a+o*7)%5*.055),1),dd[(a+o)%dd.length]);l.position.set(e+Math.sin(a+o*4)*i*.36,s*(.78+o%2*.09),t+Math.cos(a+o*5)*i*.36),l.scale.set(1.08,.78,.98),l.castShadow=!0,Dt.add(l)}}var e2=new rs({color:15129774,transparent:!0,opacity:.9});for(let n of Pi.campusBoundary.outer){let e=new js(new Ut().setFromPoints(n.map(([t,i])=>new I(t,.48,i))),e2);Dt.add(e)}var Ur=document.querySelector("#labels");Ur.onclick=()=>{let n=Ur.dataset.visible!=="true";Ur.dataset.visible=String(n),Ur.textContent=n?"\u96B1\u85CF\u5EFA\u7269\u540D":"\u986F\u793A\u5EFA\u7269\u540D";for(let e of Dt.children)e.userData.campusLabel&&(e.visible=n)};Ur.dataset.visible="false";for(let n of Dt.children)n.userData.campusLabel&&(n.visible=!1);var Zt=!1,vi=!1,nl=0,oi=new Set,t2=new I(0,1,0),fd=document.querySelector("#walk"),Br=document.querySelector("#enter-building"),ll=document.querySelector("#exit-building"),fn=null,In=null,sl=null;function rl(n,e,t){let i=!1,s=1/0;for(let r=0,a=n.length-1;r<n.length;a=r++){let[o,l]=n[r],[h,c]=n[a];l>t!=c>t&&e<(h-o)*(t-l)/(c-l)+o&&(i=!i);let f=h-o,u=c-l,d=f*f+u*u,g=d?ms.clamp(((e-o)*f+(t-l)*u)/d,0,1):0;s=Math.min(s,Math.hypot(e-(o+f*g),t-(l+u*g)))}return{inside:i,distance:s}}function i2(n){let[e,t]=xs(n),i=rl(n,e,t);if(i.inside&&i.distance>.8)return[e,t];let s=n.map(l=>l[0]),r=n.map(l=>l[1]),a=Math.max(.5,Math.min(2,Math.max(Math.max(...s)-Math.min(...s),Math.max(...r)-Math.min(...r))/24)),o=null;for(let l=Math.min(...s)+a/2;l<Math.max(...s);l+=a)for(let h=Math.min(...r)+a/2;h<Math.max(...r);h+=a){let c=rl(n,l,h);c.inside&&(!o||c.distance>o.distance)&&(o={x:l,z:h,distance:c.distance})}return o?[o.x,o.z]:[e,t]}function n2(n,e,t){let i=n.footprint,[s,r]=xs(i),a=null;for(let o=1;o<i.length;o++){let[l,h]=i[o-1],[c,f]=i[o],u=c-l,d=f-h,g=u*u+d*d,M=g?ms.clamp(((e-l)*u+(t-h)*d)/g,0,1):0,p=l+u*M,m=h+d*M,v=Math.hypot(e-p,t-m);if(!a||v<a.distance){let b=p-s,w=m-r,A=Math.hypot(b,w)||1;a={distance:v,x:p+b/A*2,z:m+w/A*2}}}return a?{x:a.x,z:a.z}:{x:e,z:t}}function s2(n,e){if(fn){let t=rl(fn.footprint,n,e);return!t.inside||t.distance<.7}return pn.some(t=>{let i=rl(t.footprint,n,e);return i.inside||i.distance<.85})}function _d(n){if(!Zt||vi||fn)return;let e=ol.get(n.id);if(!e)return;sl=n2(n,dt.position.x,dt.position.z),fn=n;let[t,i]=i2(n.footprint),s=n.height||n.levels*3.5||8,r=Math.max(2.8,Math.min(4.2,s));In=new Bi;let a=new wt(new ls(Vh(n.footprint)),new si({color:12038303,roughness:.95}));a.rotation.x=-Math.PI/2,a.position.y=.12,In.add(a);let o=new Ge(Pn[n.facadeMaterial]||Pn[n.building]||Pn.yes).multiplyScalar(.82).getHex(),l=new si({color:o,roughness:.9,side:ai});for(let h=1;h<n.footprint.length;h++){let[c,f]=n.footprint[h-1],[u,d]=n.footprint[h],g=u-c,M=d-f,p=Math.hypot(g,M);if(p<1.2)continue;let m=new wt(new Wi(p,r,.24),l);m.position.set((c+u)/2,r/2,(f+d)/2),m.rotation.y=-Math.atan2(M,g),In.add(m)}Dt.add(In),e.visible=!1,Or.visible=!1,dt.position.set(t,1.7,i),ht.target.set(t,1.7,i-4),document.body.dataset.interior="true",Br.hidden=!0,ll.hidden=!1,document.querySelector("#status").textContent=`${n.name||"\u5EFA\u7269"}\uFF5C\u5BA4\u5167\u7C97\u6A21\uFF0C\u50C5\u6709\u5730\u677F\u8207\u5916\u7246\uFF5CWASD \u79FB\u52D5\uFF0C\u6309\u300C\u96E2\u958B\u5EFA\u7269\u300D\u8FD4\u56DE`,ht.update()}function xd(){if(!fn)return;ol.get(fn.id).visible=!0,Dt.remove(In),In.traverse(t=>{t.geometry&&t.geometry.dispose()}),In=null,fn=null,Or.visible=!0;let n=sl?.x??dt.position.x,e=sl?.z??dt.position.z;dt.position.set(n,1.7,e),ht.target.set(n,1.7,e-4),sl=null,document.body.dataset.interior="false",ll.hidden=!0,Br.hidden=Zt,document.querySelector("#status").textContent="\u6B65\u884C\u6F2B\u904A\uFF5CWASD \u79FB\u52D5\uFF0C\u62D6\u66F3\u8F49\u5411\uFF0CShift \u5FEB\u8D70\uFF1B\u96D9\u64CA\u7A7A\u767D\u9375\u8D77\u98DB\uFF1B\u9EDE\u9078\u5EFA\u7269\u53EF\u9032\u5165\u7C97\u7565\u5BA4\u5167",ht.update()}fd.onclick=()=>{Zt=!Zt,vi=!1,nl=0,Zt||xd(),document.body.dataset.walking=String(Zt),document.body.dataset.flying="false",fd.textContent=Zt?"\u96E2\u958B\u6B65\u884C":"\u6B65\u884C\u6F2B\u904A",Br.hidden=!Zt,ll.hidden=!0,ht.enableZoom=!Zt,ht.enablePan=!Zt,Zt?(dt.fov=cd,dt.updateProjectionMatrix(),document.body.dataset.fov=String(cd),dt.position.set(0,1.7,0),ht.target.set(0,1.7,-24),ht.minPolarAngle=Math.PI/2-.43,ht.maxPolarAngle=Math.PI/2+.43,document.querySelector("#status").textContent="\u6B65\u884C\u6F2B\u904A\uFF5CWASD \u79FB\u52D5\uFF0C\u62D6\u66F3\u8F49\u5411\uFF0CShift \u5FEB\u8D70\uFF1B\u96D9\u64CA\u7A7A\u767D\u9375\u8D77\u98DB\uFF1B\u9EDE\u9078\u5EFA\u7269\u53EF\u9032\u5165\u7C97\u7565\u5BA4\u5167"):(dt.fov=kh,dt.updateProjectionMatrix(),document.body.dataset.fov=String(kh),ht.minPolarAngle=0,ht.maxPolarAngle=Math.PI*.49,ht.target.set(0,0,0),dt.position.set(0,480,390),document.querySelector("#status").textContent=`\u6821\u672C\u90E8\u7BC4\u570D\uFF5C${pn.length} \u68DF OSM \u5EFA\u7269\uFF5C${Pi.routes.length} \u689D\u9053\u8DEF/\u6B65\u9053\uFF5C${Pi.trees.length} \u7B46\u6A39\u6728\u4F4D\u7F6E`),ht.update()};Br.onclick=()=>{let n=pn.find(e=>e.id===Fr.value);n&&_d(n)};ll.onclick=xd;window.addEventListener("keydown",n=>{if(n.code==="Space"&&Zt){if(n.preventDefault(),n.repeat)return;oi.add("Space");let e=performance.now();e-nl<600?(vi=!vi,document.body.dataset.flying=String(vi),vi||(dt.position.y=1.7,ht.target.y=1.7),document.querySelector("#status").textContent=vi?"\u5275\u9020\u6A21\u5F0F\uFF5CWASD \u98DB\u884C\uFF0C\u7A7A\u767D\u9375\u4E0A\u5347\uFF0CShift \u4E0B\u964D\uFF1B\u9023\u6309\u5169\u4E0B\u7A7A\u767D\u9375\u843D\u5730":"\u6B65\u884C\u6F2B\u904A\uFF5CWASD \u79FB\u52D5\uFF0C\u62D6\u66F3\u8F49\u5411\uFF0CShift \u5FEB\u8D70\uFF1B\u9023\u6309\u5169\u4E0B\u7A7A\u767D\u9375\u8D77\u98DB",nl=0):nl=e;return}["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(n.code)&&n.preventDefault(),oi.add(n.code)});window.addEventListener("keyup",n=>oi.delete(n.code));window.addEventListener("blur",()=>oi.clear());var Fr=document.querySelector("#places"),r2=pn.filter(n=>n.name).slice(0,120);for(let n of r2){let e=new Option(n.name,n.id);Fr.add(e)}Fr.onchange=()=>{let n=pn.find(s=>s.id===Fr.value);if(!n)return;if(Zt){Br.hidden=!1,document.querySelector("#status").textContent=`\u5DF2\u9078\u53D6 ${n.name||"\u5EFA\u7269"}\uFF5C\u6309\u300C\u9032\u5165\u5EFA\u7269\u300D\u67E5\u770B\u5BA4\u5167\u7C97\u6A21`;return}let[e,t]=xs(n.footprint),i=n.height||n.levels*3.5||8;ht.target.set(e,0,t),dt.position.set(e+i*1.8,Math.max(90,i*2.2),t+i*1.7),ht.update(),Fr.value=""};var _s=null,pd=new vr,md=new te;Jt.domElement.addEventListener("pointerdown",n=>{_s=[n.clientX,n.clientY]});Jt.domElement.addEventListener("pointerup",n=>{if(!Zt||vi||fn||!_s||Math.hypot(n.clientX-_s[0],n.clientY-_s[1])>5){_s=null;return}_s=null;let e=Jt.domElement.getBoundingClientRect();md.set((n.clientX-e.left)/e.width*2-1,-(n.clientY-e.top)/e.height*2+1),pd.setFromCamera(md,dt);let t=pd.intersectObjects([...ol.values()].filter(s=>s.visible),!1)[0],i=t&&pn.find(s=>s.id===t.object.userData.buildingId);i&&_d(i)});window.addEventListener("resize",()=>{dt.aspect=innerWidth/innerHeight,dt.updateProjectionMatrix(),Jt.setPixelRatio(Math.min(devicePixelRatio,1.7)),Jt.setSize(innerWidth,innerHeight)});var gd=performance.now();function vd(n=performance.now()){requestAnimationFrame(vd);let e=Math.min(.05,(n-gd)/1e3);if(gd=n,Zt){let t=new I().subVectors(ht.target,dt.position).setY(0).normalize(),i=new I().crossVectors(t,t2).normalize(),s=new I;if(oi.has("KeyW")&&s.add(t),oi.has("KeyS")&&s.sub(t),oi.has("KeyD")&&s.add(i),oi.has("KeyA")&&s.sub(i),s.lengthSq()){s.normalize().multiplyScalar(e*(vi?18:oi.has("ShiftLeft")||oi.has("ShiftRight")?22:8));let r=dt.position.x+s.x,a=dt.position.z+s.z;(vi||!s2(r,a))&&(dt.position.x=r,dt.position.z=a,ht.target.x+=s.x,ht.target.z+=s.z)}if(vi){let r=(oi.has("Space")?1:0)-(oi.has("ShiftLeft")||oi.has("ShiftRight")?1:0);if(r){let a=r*e*14;dt.position.y=Math.max(1.7,dt.position.y+a),ht.target.y=Math.max(1.7,ht.target.y+a)}}}ht.update(),Jt.render(Dt,dt)}vd();var a2=document.querySelector("#status");a2.textContent=`\u6821\u672C\u90E8\u7BC4\u570D\uFF5C${pn.length} \u68DF OSM \u5EFA\u7269\uFF5C${Pi.routes.length} \u689D\u9053\u8DEF/\u6B65\u9053\uFF5C${Pi.trees.length} \u7B46\u6A39\u6728\u4F4D\u7F6E`;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
