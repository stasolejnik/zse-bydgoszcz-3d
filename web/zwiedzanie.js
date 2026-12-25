(()=>{var Wp=0,Th=1,Xp=2;var ta=1,qp=2,Br=3,dn=0,nn=1,Mt=2,Cn=0,kr=1,Eh=2,Ah=3,Rh=4,na=5;var Ws=100,Kp=101,jp=102,Yp=103,Zp=104,Jp=200,Hr=201,$p=202,Qp=203,Ch=204,ia=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,om=212,am=213,lm=214,Rl=0,Cl=1,Pl=2,us=3,Il=4,Ll=5,Nl=6,Dl=7,Ph=0,cm=1,um=2,Qn=0,Ih=1,Lh=2,Nh=3,Dh=4,Uh=5,Fh=6,zh=7,fh="attached",hm="detached",Oh=300,$i=301,ps=302,sa=303,ra=304,Fn=1e3,jn=1001,yr=1002,$e=1003,Gr=1004;var oa=1005;var pt=1006,$l=1007;var Pn=1008;var Kt=1009,Bh=1010,kh=1011,Vr=1012,Ql=1013,In=1014,Gt=1015,pn=1016,ec=1017,tc=1018,Xs=1020,Hh=35902,Gh=35899,Vh=1021,Wh=1022,sn=1023,yi=1026,Ei=1027,ms=1028,nc=1029,gs=1030,ic=1031;var sc=1033,aa=33776,la=33777,ca=33778,ua=33779,rc=35840,oc=35841,ac=35842,lc=35843,cc=36196,uc=37492,hc=37496,fc=37488,dc=37489,ha=37490,pc=37491,mc=37808,gc=37809,xc=37810,vc=37811,_c=37812,yc=37813,Sc=37814,Mc=37815,bc=37816,wc=37817,Tc=37818,Ec=37819,Ac=37820,Rc=37821,Cc=36492,Pc=36494,Ic=36495,Lc=36283,Nc=36284,fa=36285,Dc=36286;var Fs=2300,zs=2301,El=2302,dh=2303,ph=2400,mh=2401,gh=2402,fm=2500;var Xh=0,da=1,Wr=2,dm=3200;var Uc=0,pm=1,hi="",Xt="srgb",Qt="srgb-linear",Lo="linear",ft="srgb";var Al=7680;var mm=519,gm=512,xm=513,vm=514,pa=515,_m=516,ym=517,qh=518,Kh=519,jh=35044;var fi="300 es",Yn=2e3,Sr=2001;function ux(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var hx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hx.Float16Array=Float16Array);function fx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Sm(){let s=Mr("canvas");return s.style.display="block",s}var Zd={},br=null;function No(...s){let e="THREE."+s.shift();br?br("log",e,...s):console.log(e,...s)}function Mm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ce(...s){s=Mm(s);let e="THREE."+s.shift();if(br)br("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function De(...s){s=Mm(s);let e="THREE."+s.shift();if(br)br("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Zn(...s){let e=s.join(" ");e in Zd||(Zd[e]=!0,Ce(...s))}function bm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wm={[Rl]:Rl,[Pl]:Nl,[Il]:Il,[us]:Ll,[Cl]:Cl,[Nl]:Pl,[Dl]:Dl,[Ll]:us},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jd=1234567,Po=Math.PI/180,Os=180/Math.PI;function Ai(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function He(s,e,t){return Math.max(e,Math.min(t,s))}function Yh(s,e){return(s%e+e)%e}function dx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function px(s,e,t){return s!==e?(t-s)/(e-s):0}function Io(s,e,t){return(1-t)*s+t*e}function mx(s,e,t,n){return Io(s,e,1-Math.exp(-t*n))}function gx(s,e=1){return e-Math.abs(Yh(s,e*2)-e)}function xx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function vx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _x(s,e){return s+Math.floor(Math.random()*(e-s+1))}function yx(s,e){return s+Math.random()*(e-s)}function Sx(s){return s*(.5-Math.random())}function Mx(s){s!==void 0&&(Jd=s);let e=Jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bx(s){return s*Po}function wx(s){return s*Os}function Tx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Ex(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ma(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ax(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*f,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*f,a*c);break;case"ZXZ":s.set(l*f,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*u,a*c);break;default:Ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Fc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Jh(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var On={DEG2RAD:Po,RAD2DEG:Os,generateUUID:Ai,clamp:He,euclideanModulo:Yh,mapLinear:dx,inverseLerp:px,lerp:Io,damp:mx,pingpong:gx,smoothstep:xx,smootherstep:vx,randInt:_x,randFloat:yx,randFloatSpread:Sx,seededRandom:Mx,degToRad:bx,radToDeg:wx,isPowerOfTwo:Tx,ceilPowerOfTwo:Ex,floorPowerOfTwo:ma,setQuaternionFromProperEuler:Ax,normalize:Jh,denormalize:Zh},Ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==h||c!==d||u!==p){let m=l*h+c*d+u*p+f*v;m<0&&(h=-h,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+v*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+p*a,f=f*g+v*a;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-a*d,e[t+2]=c*p+u*d+a*h-l*f,e[t+3]=u*p-a*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(r/2),h=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=i+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fu=new N,$d=new Mn,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],v=i[0],m=i[3],g=i[6],_=i[1],M=i[4],y=i[7],S=i[2],b=i[5],x=i[8];return r[0]=o*v+a*_+l*S,r[3]=o*m+a*M+l*b,r[6]=o*g+a*y+l*x,r[1]=c*v+u*_+f*S,r[4]=c*m+u*M+f*b,r[7]=c*g+u*y+f*x,r[2]=h*v+d*_+p*S,r[5]=h*m+d*M+p*b,r[8]=h*g+d*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,p=t*f+n*h+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=h*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zu.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zu.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zu=new Ve,Qd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ep=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rx(){let s={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ft&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Lo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qt]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:Qd,fromXYZ:ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Qd,fromXYZ:ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),s}var Ye=Rx();function Vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function _r(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ir,Ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=Mr("canvas")),ir.width=e.width,ir.height=e.height;let i=ir.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cx=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ou(i[o].image)):r.push(Ou(i[o]))}else r=Ou(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ou(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ul.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var Px=0,Bu=new N,Ht=class s extends Si{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=jn,i=jn,r=pt,o=Pn,a=sn,l=Kt,c=s.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Ai(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bu).x}get height(){return this.source.getSize(Bu).y}get depth(){return this.source.getSize(Bu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Oh;Ht.DEFAULT_ANISOTROPY=1;var it=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=He(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,S=(g+1)/2,b=(u+h)/4,x=(f+v)/4,w=(p+m)/4;return M>y&&M>S?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):y>S?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=w/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=x/r,i=w/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Fl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Do=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bs=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Uo=class extends en{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Bs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ee=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,f,h,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,f,h,d,p,v,m)}set(e,t,n,i,r,o,a,l,c,u,f,h,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h-v*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,v=a*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ix,e,Lx)}lookAt(e,t,n){let i=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),rs.crossVectors(n,Dn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),rs.crossVectors(n,Dn)),rs.normalize(),Ya.crossVectors(Dn,rs),i[0]=rs.x,i[4]=Ya.x,i[8]=Dn.x,i[1]=rs.y,i[5]=Ya.y,i[9]=Dn.y,i[2]=rs.z,i[6]=Ya.z,i[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],S=n[15],b=i[0],x=i[4],w=i[8],R=i[12],A=i[1],I=i[5],P=i[9],L=i[13],F=i[2],U=i[6],k=i[10],B=i[14],$=i[3],W=i[7],Z=i[11],se=i[15];return r[0]=o*b+a*A+l*F+c*$,r[4]=o*x+a*I+l*U+c*W,r[8]=o*w+a*P+l*k+c*Z,r[12]=o*R+a*L+l*B+c*se,r[1]=u*b+f*A+h*F+d*$,r[5]=u*x+f*I+h*U+d*W,r[9]=u*w+f*P+h*k+d*Z,r[13]=u*R+f*L+h*B+d*se,r[2]=p*b+v*A+m*F+g*$,r[6]=p*x+v*I+m*U+g*W,r[10]=p*w+v*P+m*k+g*Z,r[14]=p*R+v*L+m*B+g*se,r[3]=_*b+M*A+y*F+S*$,r[7]=_*x+M*I+y*U+S*W,r[11]=_*w+M*P+y*k+S*Z,r[15]=_*R+M*L+y*B+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*d-c*h,M=a*d-c*f,y=a*h-l*f,S=o*d-c*u,b=o*h-l*u,x=o*f-a*u;return t*(v*_-m*M+g*y)-n*(p*_-m*S+g*b)+i*(p*M-v*S+g*x)-r*(p*y-v*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*o,M=t*l-i*o,y=t*c-r*o,S=n*l-i*a,b=n*c-r*a,x=i*c-r*l,w=u*v-f*p,R=u*m-h*p,A=u*g-d*p,I=f*m-h*v,P=f*g-d*v,L=h*g-d*m,F=_*L-M*P+y*I+S*A-b*R+x*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/F;return e[0]=(a*L-l*P+c*I)*U,e[1]=(i*P-n*L-r*I)*U,e[2]=(v*x-m*b+g*S)*U,e[3]=(h*b-f*x-d*S)*U,e[4]=(l*A-o*L-c*R)*U,e[5]=(t*L-i*A+r*R)*U,e[6]=(m*y-p*x-g*M)*U,e[7]=(u*x-h*y+d*M)*U,e[8]=(o*P-a*A+c*w)*U,e[9]=(n*A-t*P-r*w)*U,e[10]=(p*b-v*y+g*_)*U,e[11]=(f*y-u*b-d*_)*U,e[12]=(a*R-o*I-l*w)*U,e[13]=(t*I-n*R+i*w)*U,e[14]=(v*M-p*S-m*_)*U,e[15]=(u*S-f*M+h*_)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,p=r*f,v=o*u,m=o*f,g=a*f,_=l*c,M=l*u,y=l*f,S=n.x,b=n.y,x=n.z;return i[0]=(1-(v+g))*S,i[1]=(d+y)*S,i[2]=(p-M)*S,i[3]=0,i[4]=(d-y)*b,i[5]=(1-(h+g))*b,i[6]=(m+_)*b,i[7]=0,i[8]=(p+M)*x,i[9]=(m-_)*x,i[10]=(1-(h+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=sr.set(i[0],i[1],i[2]).length(),a=sr.set(i[4],i[5],i[6]).length(),l=sr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),oi.copy(this);let c=1/o,u=1/a,f=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=u,oi.elements[5]*=u,oi.elements[6]*=u,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,t.setFromRotationMatrix(oi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Yn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Yn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Sr)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Yn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Yn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===Sr)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new N,oi=new Ee,Ix=new N(0,0,0),Lx=new N(1,1,1),rs=new N,Ya=new N,Dn=new N,tp=new Ee,np=new Mn,Wi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return np.setFromEuler(this),this.setFromQuaternion(np,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nx=0,ip=new N,rr=new Mn,Fi=new Ee,Za=new N,yo=new N,Dx=new N,Ux=new Mn,sp=new N(1,0,0),rp=new N(0,1,0),op=new N(0,0,1),ap={type:"added"},Fx={type:"removed"},or={type:"childadded",child:null},ku={type:"childremoved",child:null},Hu=!0,Gu=!0,Ft=class s extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new Wi,n=new Mn,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Ve}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Hu,this.matrixWorldAutoUpdate=Gu,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(sp,e)}rotateY(e){return this.rotateOnAxis(rp,e)}rotateZ(e){return this.rotateOnAxis(op,e)}translateOnAxis(e,t){return ip.copy(e).applyQuaternion(this.quaternion),this.position.add(ip.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sp,e)}translateY(e){return this.translateOnAxis(rp,e)}translateZ(e){return this.translateOnAxis(op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(yo,Za,this.up):Fi.lookAt(Za,yo,this.up),this.quaternion.setFromRotationMatrix(Fi),i&&(Fi.extractRotation(i.matrixWorld),rr.setFromRotationMatrix(Fi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ap),or.child=e,this.dispatchEvent(or),or.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fx),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ap),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,Dx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,Ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gu=e}};Ft.DEFAULT_UP=new N(0,1,0);var ui=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},zx={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Vu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Yh(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Vu(o,r,e+1/3),this.g=Vu(o,r,e),this.b=Vu(o,r,e-1/3)}return Ye.colorSpaceToWorking(this,i),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Tm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return Ye.workingToColorSpace(hn.copy(this),e),Math.round(He(hn.r*255,0,255))*65536+Math.round(He(hn.g*255,0,255))*256+Math.round(He(hn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(hn.copy(this),t);let n=hn.r,i=hn.g,r=hn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Xt){Ye.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,i=hn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Is),ai.s===0&&(ai.h=Is.h),Is.s===0&&(Is.h=ai.h);let n=Io(ai.h,Is.h,t),i=Io(ai.s,Is.s,t),r=Io(ai.l,Is.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ze;ze.NAMES=Tm;var Xi=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new N,zi=new N,Wu=new N,Oi=new N,ar=new N,lr=new N,lp=new N,Xu=new N,qu=new N,Ku=new N,ju=new it,Yu=new it,Zu=new it,zn=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),li.subVectors(e,t),i.cross(li);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){li.subVectors(i,t),zi.subVectors(n,t),Wu.subVectors(e,t);let o=li.dot(li),a=li.dot(zi),l=li.dot(Wu),c=zi.dot(zi),u=zi.dot(Wu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,p=(o*u-a*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return ju.setScalar(0),Yu.setScalar(0),Zu.setScalar(0),ju.fromBufferAttribute(e,t),Yu.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ju,r.x),o.addScaledVector(Yu,r.y),o.addScaledVector(Zu,r.z),o}static isFrontFacing(e,t,n,i){return li.subVectors(n,t),zi.subVectors(e,t),li.cross(zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),li.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ar.subVectors(i,n),lr.subVectors(r,n),Xu.subVectors(e,n);let l=ar.dot(Xu),c=lr.dot(Xu);if(l<=0&&c<=0)return t.copy(n);qu.subVectors(e,i);let u=ar.dot(qu),f=lr.dot(qu);if(u>=0&&f<=u)return t.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ar,o);Ku.subVectors(e,r);let d=ar.dot(Ku),p=lr.dot(Ku);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(lr,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return lp.subVectors(r,i),a=(f-u)/(f-u+(d-p)),t.copy(i).addScaledVector(lp,a);let g=1/(m+v+h);return o=v*g,a=h*g,t.copy(n).addScaledVector(ar,o).addScaledVector(lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ot=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ci):ci.fromBufferAttribute(r,o),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(So),$a.subVectors(this.max,So),cr.subVectors(e.a,So),ur.subVectors(e.b,So),hr.subVectors(e.c,So),!Ju(Ox,cr,ur,hr,$a)))return!1;os.subVectors(ur,cr),as.subVectors(hr,ur),Ls.subVectors(cr,hr);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Ls.z,Ls.y,os.z,0,-os.x,as.z,0,-as.x,Ls.z,0,-Ls.x,-os.y,os.x,0,-as.y,as.x,0,-Ls.y,Ls.x,0];return Ju(t,cr,ur,hr,$a)?(Qa.crossVectors(os,as),t=[Qa.x,Qa.y,Qa.z],Ju(t,cr,ur,hr,$a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new N,new N,new N,new N,new N,new N,new N,new N],ci=new N,Ja=new ot,cr=new N,ur=new N,hr=new N,os=new N,as=new N,Ls=new N,So=new N,$a=new N,Qa=new N,Ns=new N,Ox=[1,0,0,0,1,0,0,0,1];function Ju(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ns.fromArray(s,r);let a=i.x*Math.abs(Ns.x)+i.y*Math.abs(Ns.y)+i.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),u=n.dot(Ns);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var kt=new N,el=new Ie,Bx=0,nt=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=jh,this.updateRanges=[],this.gpuType=Gt,this.version=0,this._normalizationScale=e!==void 0?Fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jh(e,this.array)}};var Ar=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rr=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Sn=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kx=new ot,Mo=new N,$u=new N,tn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mo.subVectors(e,this.center);let t=Mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Mo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mo.copy(e.center).add($u)),this.expandByPoint(Mo.copy(e.center).sub($u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hx=0,Kn=new Ee,Qu=new Ft,fr=new N,Un=new ot,bo=new ot,xi=new N,tl=new N,nl=new N,Pt=class s extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ux(e)?Rr:Ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Qu.lookAt(e),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Sn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(tl.addVectors(this.boundingBox.min,Un.min),nl.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(tl),this.boundingBox.expandByPoint(nl)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(tl.addVectors(Un.min,bo.min),nl.addVectors(Un.max,bo.max),Un.expandByPoint(tl),Un.expandByPoint(nl)):(Un.expandByPoint(bo.min),Un.expandByPoint(bo.max))}Un.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)xi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(xi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xi.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(e,c),xi.add(fr)),i=Math.max(i,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new N,l[R]=new N;let u=new N,f=new N,h=new N,d=new Ie,p=new Ie,v=new Ie,m=new N,g=new N;function _(R,A,I){c[R]=c[A]=c[I]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,I),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,I),f.sub(u),h.sub(u),p.sub(d),v.sub(d);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(P),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(P),a[R].add(m),a[A].add(m),a[I].add(m),l[R].add(g),l[A].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,A=M.length;R<A;++R){let I=M[R],P=I.start,L=I.count;for(let F=P,U=Math.min(e.count,P+L);F<U;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new N,S=new N,b=new N,x=new N;function w(R){b.fromBufferAttribute(i,R),x.copy(b);let A=a[R];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),S.crossVectors(x,A);let P=S.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,P)}for(let R=0,A=n.count;R<A;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,f=new N;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xi.fromBufferAttribute(e,t),xi.normalize(),e.setXYZ(t,xi.x,xi.y,xi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[d++]}return new nt(h,u,f)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ai()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var _n=new N,Pr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Fc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jh(e,this.data.array)}},eh=new N,Gx=new N,Vx=new Ve,yn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=eh.subVectors(n,t).cross(Gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(eh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vx.getNormalMatrix(e),i=this.coplanarPoint(eh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wx=0,An=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=kr,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=ia,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ki=new N,th=new N,il=new N,sl=new N,Jn=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){th.copy(e).add(t).multiplyScalar(.5),il.copy(t).sub(e).normalize(),sl.copy(this.origin).sub(th);let r=e.distanceTo(t)*.5,o=-this.direction.dot(il),a=sl.dot(this.direction),l=-sl.dot(il),c=sl.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*l-a,h=o*a-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(th).addScaledVector(il,h),d}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),i=ki.dot(ki)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(l),S=Math.abs(c),b=Math.abs(u),x,w,R,A,I,P,L,F,U,k,B,$;if(y>=S&&y>=b?(R=l,P=f,U=p,$=g,l>=0?(x=c,w=u,A=h,I=d,L=v,F=m,k=_,B=M):(x=u,w=c,A=d,I=h,L=m,F=v,k=M,B=_)):S>=b?(R=c,P=h,U=v,$=_,c>=0?(x=u,w=l,A=d,I=f,L=m,F=p,k=M,B=g):(x=l,w=u,A=f,I=d,L=p,F=m,k=g,B=M)):(R=u,P=d,U=m,$=M,u>=0?(x=l,w=c,A=f,I=h,L=p,F=v,k=g,B=_):(x=c,w=l,A=h,I=f,L=v,F=p,k=_,B=g)),R===0)return null;let W=x/R,Z=w/R,se=1/R,pe=A-W*P,Oe=I-Z*P,q=L-W*U,re=F-Z*U,_e=k-W*$,Se=B-Z*$,le=_e*re-Se*q,ke=pe*Se-Oe*_e,_t=q*Oe-re*pe;if(i){if(le<0||ke<0||_t<0)return null}else if((le<0||ke<0||_t<0)&&(le>0||ke>0||_t>0))return null;let Pe=le+ke+_t;if(Pe===0)return null;let Ne=se*(le*P+ke*U+_t*$);return(Pe>0?Ne<0:Ne>0)?null:this.at(Ne/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},up=new Ee,Ds=new Jn,rl=new tn,hp=new N,ol=new N,al=new N,ll=new N,fp=new N,dp=new N,pp=new N,cl=new Ie,ul=new Ie,hl=new Ie,nh=new it,fl=new it,mp=new N,dl=new N,zt=class extends Ft{constructor(e=new Pt,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){fl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(nh.fromBufferAttribute(o[c],t),a?fl.addScaledVector(nh,f):fl.addScaledVector(nh.sub(n),f))}n.add(fl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(rl.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(rl,hp)===null||Ds.origin.distanceToSquared(hp)>(e.far-e.near)**2))&&(up.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(up),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,S=M;y<S;y+=3){let b=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);i=pl(this,g,e,n,c,u,f,b,x,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=pl(this,o,e,n,c,u,f,_,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,S=M;y<S;y+=3){let b=y,x=y+1,w=y+2;i=pl(this,g,e,n,c,u,f,b,x,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,M=m+1,y=m+2;i=pl(this,o,e,n,c,u,f,_,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Xx(s,e,t,n,i,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===dn,a),l===null)return null;dl.copy(a),dl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(dl);return c<t.near||c>t.far?null:{distance:c,point:dl.clone(),object:s}}function pl(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,ol),s.getVertexAttribute("position",l,al),s.getVertexAttribute("position",c,ll);let u=Xx(s,e,t,n,ol,al,ll,mp);if(u){let f=new N;zn.getBarycoord(mp,ol,al,ll,f),i&&(s.getVertexAttribute("uv",a,cl),s.getVertexAttribute("uv",l,ul),s.getVertexAttribute("uv",c,hl),u.uv=new Ie().addScaledVector(cl,f.x).addScaledVector(ul,f.y).addScaledVector(hl,f.z)),r&&(s.getVertexAttribute("uv1",a,cl),s.getVertexAttribute("uv1",l,ul),s.getVertexAttribute("uv1",c,hl),u.uv1=new Ie().addScaledVector(cl,f.x).addScaledVector(ul,f.y).addScaledVector(hl,f.z)),o&&(s.getVertexAttribute("normal",a,fp),s.getVertexAttribute("normal",l,dp),s.getVertexAttribute("normal",c,pp),u.normal=new N().addScaledVector(fp,f.x).addScaledVector(dp,f.y).addScaledVector(pp,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new N,materialIndex:0};zn.getNormal(ol,al,ll,h.normal),u.face=h,u.barycoord=f}return u}var wo=new it,gp=new it,xp=new it,vp=new it,To=new it,ml=new N,ih=new tn,_p=new Ee,sh=new Jn,Fo=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fh,this.bindMatrix=new Ee,this.bindMatrixInverse=new Ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ot),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ml),this.boundingBox.expandByPoint(ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ml),this.boundingSphere.expandByPoint(ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(i),e.ray.intersectsSphere(ih)!==!1&&(_p.copy(i).invert(),sh.copy(e.ray).applyMatrix4(_p),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(To.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,To),n.x=To.x,n.y=To.y,n.z=To.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ce("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;gp.fromBufferAttribute(i.attributes.skinIndex,e),xp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(wo.copy(t),t.set(0,0,0,0)):(wo.set(t.x,t.y,t.z,1),t.set(0,0,0)),wo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=xp.getComponent(r);if(o!==0){let a=gp.getComponent(r);vp.copy(wo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(vp,o)}}return t.isVector4&&(t.w=wo.w),t.applyMatrix4(this.bindMatrixInverse)}},Ir=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends Ht{constructor(e=null,t=1,n=1,i,r,o,a,l,c=$e,u=$e,f,h){super(null,o,a,l,c,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yp=new Ee,qx=new Ee,zo=class s{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ce("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ee)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ee;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:qx;yp.multiplyMatrices(a,t[r]),yp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bi(t,e,e,sn,Gt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ce("Skeleton: No bone found with UUID:",r),o=new Ir),this.bones.push(o),this.boneInverses.push(new Ee().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},fn=class extends nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},dr=new Ee,Sp=new Ee,gl=[],Mp=new ot,Kx=new Ee,Eo=new zt,Ao=new tn,ks=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ot),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),Mp.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Mp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),Ao.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),e.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,dr),Sp.multiplyMatrices(n,dr),Eo.matrixWorld=Sp,Eo.raycast(e,gl);for(let o=0,a=gl.length;o<a;o++){let l=gl[o];l.instanceId=r,l.object=this,t.push(l)}gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(i*this.count),i,this.count,ms,Gt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new tn,jx=new Ie(.5,.5),xl=new N,hs=class{constructor(e=new yn,t=new yn,n=new yn,i=new yn,r=new yn,o=new yn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],M=r[13],y=r[14],S=r[15];if(i[0].setComponents(c-o,d-u,g-p,S-_).normalize(),i[1].setComponents(c+o,d+u,g+p,S+_).normalize(),i[2].setComponents(c+a,d+f,g+v,S+M).normalize(),i[3].setComponents(c-a,d-f,g-v,S-M).normalize(),n)i[4].setComponents(l,h,m,y).normalize(),i[5].setComponents(c-l,d-h,g-m,S-y).normalize();else if(i[4].setComponents(c-l,d-h,g-m,S-y).normalize(),t===Yn)i[5].setComponents(c+l,d+h,g+m,S+y).normalize();else if(t===Sr)i[5].setComponents(l,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=jx.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(xl.x=i.normal.x>0?e.max.x:e.min.x,xl.y=i.normal.y>0?e.max.y:e.min.y,xl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bp=new Ee,zl=class s{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];bp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new hs),n[i].setFromProjectionMatrix(bp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new hs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Lr=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ol=new N,Bl=new N,wp=new Ee,Ro=new Jn,vl=new tn,rh=new N,Tp=new N,Hs=class extends Ft{constructor(e=new Pt,t=new Lr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ol.fromBufferAttribute(t,i-1),Bl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ol.distanceTo(Bl);e.setAttribute("lineDistance",new Sn(n,1))}else Ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(i),vl.radius+=r,e.ray.intersectsSphere(vl)===!1)return;wp.copy(i).invert(),Ro.copy(e.ray).applyMatrix4(wp);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=u.getX(v),_=u.getX(v+1),M=_l(this,e,Ro,l,g,_,v);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(d),g=_l(this,e,Ro,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=_l(this,e,Ro,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=_l(this,e,Ro,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _l(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Ol.fromBufferAttribute(a,i),Bl.fromBufferAttribute(a,r),t.distanceSqToSegment(Ol,Bl,rh,Tp)>n)return;rh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(rh);if(!(c<e.near||c>e.far))return{distance:c,point:Tp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Ep=new N,Ap=new N,Oo=class extends Hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ep.fromBufferAttribute(t,i),Ap.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ep.distanceTo(Ap);e.setAttribute("lineDistance",new Sn(n,1))}else Ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bo=class extends Hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Nr=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rp=new Ee,xh=new Jn,yl=new tn,Sl=new N,Gs=class extends Ft{constructor(e=new Pt,t=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=r,e.ray.intersectsSphere(yl)===!1)return;Rp.copy(i).invert(),xh.copy(e.ray).applyMatrix4(Rp);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=h,v=d;p<v;p++){let m=c.getX(p);Sl.fromBufferAttribute(f,m),Cp(Sl,m,l,i,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,v=d;p<v;p++)Sl.fromBufferAttribute(f,p),Cp(Sl,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cp(s,e,t,n,i,r,o){let a=xh.distanceSqToPoint(s);if(a<t){let l=new N;xh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ko=class extends Ht{constructor(e=[],t=$i,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var $n=class extends Ht{constructor(e,t,n=In,i,r,o,a=$e,l=$e,c,u=yi,f=1){if(u!==yi&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ho=class extends $n{constructor(e,t=In,n=$i,i,r,o=$e,a=$e,l,c=yi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Go=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Dr=class s extends Pt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Sn(c,3)),this.setAttribute("normal",new Sn(u,3)),this.setAttribute("uv",new Sn(f,2));function p(v,m,g,_,M,y,S,b,x,w,R){let A=y/x,I=S/w,P=y/2,L=S/2,F=b/2,U=x+1,k=w+1,B=0,$=0,W=new N;for(let Z=0;Z<k;Z++){let se=Z*I-L;for(let pe=0;pe<U;pe++){let Oe=pe*A-P;W[v]=Oe*_,W[m]=se*M,W[g]=F,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=b>0?1:-1,u.push(W.x,W.y,W.z),f.push(pe/x),f.push(1-Z/w),B+=1}}for(let Z=0;Z<w;Z++)for(let se=0;se<x;se++){let pe=h+se+U*Z,Oe=h+se+U*(Z+1),q=h+(se+1)+U*(Z+1),re=h+(se+1)+U*Z;l.push(pe,Oe,re),l.push(Oe,q,re),$+=6}a.addGroup(d,$,R),d+=$,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var kl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,d=(o-u)/h;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Ie:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],o=[],a=new N,l=new Ee;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(He(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(He(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function $h(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,i(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Pp=new N,Ip=new N,oh=new $h,ah=new $h,lh=new $h,Vo=class extends kl{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Ip.subVectors(i[0],i[1]).add(i[0]),c=Ip);let f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Pp.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Pp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),oh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,v,m),ah.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,v,m),lh.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),ah.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),lh.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(oh.calc(l),ah.calc(l),lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Wo=class s extends Pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=e/a,h=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*h-o;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-_,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,y=_+c*(g+1),S=_+1+c*(g+1),b=_+1+c*g;d.push(M,y,b),d.push(y,S,b)}this.setIndex(d),this.setAttribute("position",new Sn(p,3)),this.setAttribute("normal",new Sn(v,3)),this.setAttribute("uv",new Sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};function qs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Lp(i))i.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Lp(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function mn(s){let e={};for(let t=0;t<s.length;t++){let n=qs(s[t]);for(let i in n)e[i]=n[i]}return e}function Lp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Yx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Qh(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Em={clone:qs,merge:mn},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=Jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Yx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new it().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hl=class extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vs=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends Vs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Gl=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vl=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Co(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function $x(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Np(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Qx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var wi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends wi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:r=e,a=2*t-n;break;case gh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:o=e,l=2*n-t;break;case gh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,_=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+_*o[c+S]+M*o[l+S]+y*o[f+S];return r}},Xl=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},ql=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Kl=class extends wi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(i-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*h+p*2,_=f[g],M=f[g+1],y=e*h+p*2,S=u[y],b=u[y+1],x=tv(n,t,_,S,i);r[p]=Am(x,v,M,b,m)}return r}};function Am(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function ev(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function tv(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Am(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=ev(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Co(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case zs:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth;break;case dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return zs;case this.InterpolantFactoryMethodSmooth:return El;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Co(this.settings)&&(Dp(this.settings.inTangents,e),Dp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Co(this.settings)&&(Up(this.settings.inTangents,e),Up(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){De("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&fx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===El,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Co(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Dp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Up(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=zs;var qi=class extends Rn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Fs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};Xo.prototype.ValueTypeName="color";var Ki=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};Ki.prototype.ValueTypeName="number";var jl=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ji=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Fs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};fs.prototype.ValueTypeName="vector";var qo=class{constructor(e="",t=-1,n=[],i=fm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(iv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=$x(l);l=Np(l,1,u),c=Np(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ki(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let f=u[1],h=i[f];h||(i[f]=h=[]),h.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function nv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return fs;case"color":return Xo;case"quaternion":return ji;case"bool":case"boolean":return qi;case"string":return Yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function iv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=nv(s.type);if(s.times===void 0){let n=[],i=[];Qx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Co(s.settings)&&(t.settings={inTangents:cs(s.settings.inTangents,Float32Array),outTangents:cs(s.settings.outTangents,Float32Array)}),t}var _i={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Fp(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Fp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Fp(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Yl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rm=new Yl,Ti=class{constructor(e){this.manager=e!==void 0?e:Rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},vh=class extends Error{constructor(e,t){super(e),this.response=t}},Ur=class extends Ti{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:i});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ce("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Hi[e],f=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,v=0,m=new ReadableStream({start(g){_();function _(){f.read().then(({done:M,value:y})=>{if(M)g.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let b=0,x=u.length;b<x;b++){let w=u[b];w.onProgress&&w.onProgress(S)}g.enqueue(y),_()}},M=>{g.error(M)})}}});return new Response(m)}else throw new vh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{_i.add(`file:${e}`,c);let u=Hi[e];delete Hi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Hi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=new WeakMap,Zl=class extends Ti{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=pr.get(o);f===void 0&&(f=[],pr.set(o,f)),f.push({onLoad:t,onError:i})}return o}let a=Mr("img");function l(){u(),t&&t(this);let f=pr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}pr.delete(this),r.manager.itemEnd(e)}function c(f){u(),i&&i(f),_i.remove(`image:${e}`);let h=pr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ko=class extends Ti{constructor(e){super(e)}load(e,t,n,i){let r=new Ht,o=new Zl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Fr=class extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var ch=new Ee,zp=new N,Op=new N,zr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zp.setFromMatrixPosition(e.matrixWorld),t.position.copy(zp),Op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Op),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ml=new N,bl=new Mn,vi=new N,jo=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ml,bl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ml,bl,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,vi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ls=new N,Bp=new Ie,kp=new Ie,qt=class extends jo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Bp,kp),t.subVectors(kp,Bp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Po*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_h=class extends zr{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Os*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Yo=class extends Fr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new _h}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},yh=class extends zr{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0}},Zo=class extends Fr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zi=class extends jo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends zr{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jo=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$o=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var uh=new WeakMap,Qo=class extends Ti{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ce("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ce("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_i.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{uh.has(o)===!0?(i&&i(uh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),uh.set(l,c),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=-90,gr=1,ds=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(mr,gr,e,t);i.layers=this.layers,this.add(i);let r=new qt(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new qt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new qt(mr,gr,e,t);a.layers=this.layers,this.add(a);let l=new qt(mr,gr,e,t);l.layers=this.layers,this.add(l);let c=new qt(mr,gr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Jl=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ef="\\[\\]\\.:\\/",sv=new RegExp("["+ef+"]","g"),tf="[^"+ef+"]",rv="[^"+ef.replace("\\.","")+"]",ov=/((?:WC+[\/:])*)/.source.replace("WC",tf),av=/(WCOD+)?/.source.replace("WCOD",rv),lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),uv=new RegExp("^"+ov+av+lv+cv+"$"),hv=["material","materials","bones","map"],wl=["__proto__","constructor","prototype"],Mh=class{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sv,"")}static parseTrackName(e){let t=uv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);hv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(wl.includes(n)||wl.includes(t.objectIndex)||wl.includes(i)||wl.includes(r)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;De("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Mh;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fw=new Float32Array(1);var Hp=new Ee,ea=class{constructor(e,t,n=0,i=1/0){this.ray=new Jn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hp),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(Gp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)bh(e[i],this,n,t);return n.sort(Gp),n}};function Gp(s,e){return s.distance-e.distance}function bh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)bh(r[o],e,t,!0)}}var wh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};var Vp=new N,Tl=new N,xr=new N,vr=new N,hh=new N,fv=new N,dv=new N,wn=class{constructor(e=new N,t=new N){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Vp.subVectors(e,this.start),Tl.subVectors(this.end,this.start);let n=Tl.dot(Tl);if(n===0)return 0;let r=Tl.dot(Vp)/n;return t&&(r=He(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=fv,n=dv){let i=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,u=e.end;xr.subVectors(c,a),vr.subVectors(u,l),hh.subVectors(a,l);let f=xr.dot(xr),h=vr.dot(vr),d=vr.dot(hh);if(f<=i&&h<=i)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(f<=i)r=0,o=d/h,o=He(o,0,1);else{let p=xr.dot(hh);if(h<=i)o=0,r=He(-p/f,0,1);else{let v=xr.dot(vr),m=f*h-v*v;m!==0?r=He((v*d-p*h)/m,0,1):r=0,o=(v*r+d)/h,o<0?(o=0,r=He(-p/f,0,1)):o>1&&(o=1,r=He((v-p)/f,0,1))}}return t.copy(a).addScaledVector(xr,r),n.copy(l).addScaledVector(vr,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Gi=pv();function pv(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function mv(s){Math.abs(s)>65504&&Ce("DataUtils.toHalfFloat(): Value out of range."),s=He(s,-65504,65504),Gi.floatView[0]=s;let e=Gi.uint32View[0],t=e>>23&511;return Gi.baseTable[t]+((e&8388607)>>Gi.shiftTable[t])}function gv(s){let e=s>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[e]+(s&1023)]+Gi.exponentTable[e],Gi.floatView[0]}var Or=class{static toHalfFloat(e){return mv(e)}static fromHalfFloat(e){return gv(e)}};function nf(s,e,t,n){let i=xv(n);switch(t){case Vh:return s*e;case ms:return s*e/i.components*i.byteLength;case nc:return s*e/i.components*i.byteLength;case gs:return s*e*2/i.components*i.byteLength;case ic:return s*e*2/i.components*i.byteLength;case Wh:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case sc:return s*e*4/i.components*i.byteLength;case aa:case la:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ca:case ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oc:case lc:return Math.max(s,16)*Math.max(e,8)/4;case rc:case ac:return Math.max(s,8)*Math.max(e,8)/2;case cc:case uc:case fc:case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hc:case ha:case pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Pc:case Ic:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Lc:case Nc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case fa:case Dc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xv(s){switch(s){case Kt:case Bh:return{byteLength:1,components:1};case Vr:case kh:case pn:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case In:case Ql:case Gt:return{byteLength:4,components:1};case Hh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zm(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function vv(s){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=s.HALF_FLOAT;else if(u instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=s.SHORT;else if(u instanceof Uint32Array)p=s.UNSIGNED_INT;else if(u instanceof Int32Array)p=s.INT;else if(u instanceof Int8Array)p=s.BYTE;else if(u instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(s.bindBuffer(u,l),h.length===0)s.bufferSubData(u,0,f);else{h.sort(i);let d=0;for(let p=1;p<h.length;p++){let v=h[d],m=h[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let m=h[p];s.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var _v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yv=`#ifdef USE_ALPHAHASH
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
#endif`,Sv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tv=`#ifdef USE_AOMAP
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
#endif`,Ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Av=`#ifdef USE_BATCHING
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
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lv=`#ifdef USE_IRIDESCENCE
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
#endif`,Nv=`#ifdef USE_BUMPMAP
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
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gv=`#define PI 3.141592653589793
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
} // validated`,Vv=`vec3 transformedNormal = objectNormal;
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
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u_=`#ifdef USE_ANISOTROPY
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
#endif`,h_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m_=`PhysicalMaterial material;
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
#endif`,g_=`uniform sampler2D dfgLUT;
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
}`,x_=`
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L_=`#if defined( USE_MORPHCOLORS )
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
#endif`,N_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`#ifdef USE_MORPHTARGETS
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
#endif`,U_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iy=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform float backgroundBlurriness;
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,Ay=`#define DISTANCE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Dy=`#define LAMBERT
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
}`,Uy=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,zy=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,Hy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Vy=`#define STANDARD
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
}`,Wy=`#define TOON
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
}`,Xy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Yy=`uniform vec3 color;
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
}`,Zy=`uniform float rotation;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:_v,alphahash_pars_fragment:yv,alphamap_fragment:Sv,alphamap_pars_fragment:Mv,alphatest_fragment:bv,alphatest_pars_fragment:wv,aomap_fragment:Tv,aomap_pars_fragment:Ev,batching_pars_vertex:Av,batching_vertex:Rv,begin_vertex:Cv,beginnormal_vertex:Pv,bsdfs:Iv,iridescence_fragment:Lv,bumpmap_pars_fragment:Nv,clipping_planes_fragment:Dv,clipping_planes_pars_fragment:Uv,clipping_planes_pars_vertex:Fv,clipping_planes_vertex:zv,color_fragment:Ov,color_pars_fragment:Bv,color_pars_vertex:kv,color_vertex:Hv,common:Gv,defaultnormal_vertex:Vv,displacementmap_pars_vertex:Wv,displacementmap_vertex:Xv,emissivemap_fragment:qv,emissivemap_pars_fragment:Kv,colorspace_fragment:jv,colorspace_pars_fragment:Yv,envmap_fragment:Zv,envmap_common_pars_fragment:Jv,envmap_pars_fragment:$v,envmap_pars_vertex:Qv,envmap_physical_pars_fragment:u_,envmap_vertex:e_,fog_vertex:t_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:o_,lights_lambert_fragment:a_,lights_lambert_pars_fragment:l_,lights_pars_begin:c_,lights_toon_fragment:h_,lights_toon_pars_fragment:f_,lights_phong_fragment:d_,lights_phong_pars_fragment:p_,lights_physical_fragment:m_,lights_physical_pars_fragment:g_,lights_fragment_begin:x_,lights_fragment_maps:v_,lights_fragment_end:__,lightprobes_pars_fragment:y_,logdepthbuf_fragment:S_,logdepthbuf_pars_fragment:M_,logdepthbuf_pars_vertex:b_,logdepthbuf_vertex:w_,map_fragment:T_,map_pars_fragment:E_,map_particle_fragment:A_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:P_,morphinstance_vertex:I_,morphcolor_vertex:L_,morphnormal_vertex:N_,morphtarget_pars_vertex:D_,morphtarget_vertex:U_,normal_fragment_begin:F_,normal_fragment_maps:z_,normal_pars_fragment:O_,normal_pars_vertex:B_,normal_vertex:k_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:V_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:q_,packing:K_,premultiplied_alpha_fragment:j_,project_vertex:Y_,dithering_fragment:Z_,dithering_pars_fragment:J_,roughnessmap_fragment:$_,roughnessmap_pars_fragment:Q_,shadowmap_pars_fragment:ey,shadowmap_pars_vertex:ty,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:oy,skinnormal_vertex:ay,specularmap_fragment:ly,specularmap_pars_fragment:cy,tonemapping_fragment:uy,tonemapping_pars_fragment:hy,transmission_fragment:fy,transmission_pars_fragment:dy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:xy,background_vert:vy,background_frag:_y,backgroundCube_vert:yy,backgroundCube_frag:Sy,cube_vert:My,cube_frag:by,depth_vert:wy,depth_frag:Ty,distance_vert:Ey,distance_frag:Ay,equirect_vert:Ry,equirect_frag:Cy,linedashed_vert:Py,linedashed_frag:Iy,meshbasic_vert:Ly,meshbasic_frag:Ny,meshlambert_vert:Dy,meshlambert_frag:Uy,meshmatcap_vert:Fy,meshmatcap_frag:zy,meshnormal_vert:Oy,meshnormal_frag:By,meshphong_vert:ky,meshphong_frag:Hy,meshphysical_vert:Gy,meshphysical_frag:Vy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Ky,shadow_vert:jy,shadow_frag:Yy,sprite_vert:Zy,sprite_frag:Jy},xs=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ko(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dr(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Cn});r.uniforms.tEquirect.value=t;let o=new zt(i,r),a=t.minFilter;return t.minFilter===Pn&&(t.minFilter=pt),new ds(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ds(1,10,null),this._boxMesh=new zt(new Dr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$i||e.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kc(s,e,t){return new xs(s,{minFilter:Pn,generateMipmaps:e,type:pn,colorSpace:Qt,depthBuffer:t})}function qr(s,e,t){return new Jt({name:s,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:nn,blending:Cn,depthTest:!1,depthWrite:!1})}function Cm(s){return qr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pm(s){return qr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $y=256,Im=256,Qy=512,of=class{constructor(e){this._cubeMapGenerator=new Bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(ma(6/r),16),$y),a=Math.min(2*o,Im),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=kc(o,!1,!1),n.texture.minFilter=pt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eS());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===$i||e.mapping===ps?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ma(i),Im),Qy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function eS(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Ci={basic:{uniforms:mn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:mn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:mn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:mn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:mn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ze(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:mn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:mn([xe.points,xe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:mn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:mn([xe.common,xe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:mn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:mn([xe.sprite,xe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:mn([xe.common,xe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:mn([xe.lights,xe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ci.physical={uniforms:mn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var zc={r:0,b:0,g:0},tS=new Ee,Jm=new Ve;Jm.set(-1,0,0,0,1,0,0,0,1);function nS(s,e,t,n,i,r){let o=new ze(0),a=i===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function v(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===$i||x===ps||x===sa||x===ra)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(S):b=e.get(b)}return b}function m(S){let b=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==w){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new of(s)),x.renderTarget=p.fromTexture(b,w,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(S){let b=!1,x=v(S);x===null?M(o,a):x&&x.isColor&&(M(x,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(S,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new zt(new Dr(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:qs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tS.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jm),c.material.toneMapped=Ye.getTransfer(x.colorSpace)!==ft,(u!==x||f!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new zt(new Wo(2,2),new Jt({name:"BackgroundMaterial",uniforms:qs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(zc,Qh(s)),t.buffers.color.setClear(zc.r,zc.g,zc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:g,addToRenderList:_,dispose:y}}function iS(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(I,P,L,F,U){let k=!1,B=f(I,F,L,P);r!==B&&(r=B,c(r.object)),k=d(I,F,L,U),k&&p(I,F,L,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(I,P,L,F),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function u(I){return s.deleteVertexArray(I)}function f(I,P,L,F){let U=F.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let B=I.isInstancedMesh===!0?I.id:0,$=k[B];$===void 0&&($={},k[B]=$);let W=$[L.id];W===void 0&&(W={},$[L.id]=W);let Z=W[U];return Z===void 0&&(Z=h(l()),W[U]=Z),Z}function h(I){let P=[],L=[],F=[];for(let U=0;U<t;U++)P[U]=0,L[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:F,object:I,attributes:{},index:null}}function d(I,P,L,F){let U=r.attributes,k=P.attributes,B=0,$=L.getAttributes();for(let W in $)if($[W].location>=0){let se=U[W],pe=k[W];if(pe===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor)),se===void 0||se.attribute!==pe||pe&&se.data!==pe.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function p(I,P,L,F){let U={},k=P.attributes,B=0,$=L.getAttributes();for(let W in $)if($[W].location>=0){let se=k[W];se===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(se=I.instanceColor));let pe={};pe.attribute=se,se&&se.data&&(pe.data=se.data),U[W]=pe,B++}r.attributes=U,r.attributesNum=B,r.index=F}function v(){let I=r.newAttributes;for(let P=0,L=I.length;P<L;P++)I[P]=0}function m(I){g(I,0)}function g(I,P){let L=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;L[I]=1,F[I]===0&&(s.enableVertexAttribArray(I),F[I]=1),U[I]!==P&&(s.vertexAttribDivisor(I,P),U[I]=P)}function _(){let I=r.newAttributes,P=r.enabledAttributes;for(let L=0,F=P.length;L<F;L++)P[L]!==I[L]&&(s.disableVertexAttribArray(L),P[L]=0)}function M(I,P,L,F,U,k,B){B===!0?s.vertexAttribIPointer(I,P,L,U,k):s.vertexAttribPointer(I,P,L,F,U,k)}function y(I,P,L,F){v();let U=F.attributes,k=L.getAttributes(),B=P.defaultAttributeValues;for(let $ in k){let W=k[$];if(W.location>=0){let Z=U[$];if(Z===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let se=Z.normalized,pe=Z.itemSize,Oe=e.get(Z);if(Oe===void 0)continue;let q=Oe.buffer,re=Oe.type,_e=Oe.bytesPerElement,Se=re===s.INT||re===s.UNSIGNED_INT||Z.gpuType===Ql;if(Z.isInterleavedBufferAttribute){let le=Z.data,ke=le.isInterleavedBuffer===!0?le.stride:le.itemSize,_t=Z.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Pe=0;Pe<W.locationSize;Pe++)g(W.location+Pe,le.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Pe=0;Pe<W.locationSize;Pe++)m(W.location+Pe);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Pe=0;Pe<W.locationSize;Pe++)M(W.location+Pe,pe/W.locationSize,re,se,ke*_e,(_t+pe/W.locationSize*Pe)*_e,Se)}else{if(Z.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)g(W.location+le,Z.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let le=0;le<W.locationSize;le++)m(W.location+le);s.bindBuffer(s.ARRAY_BUFFER,q);for(let le=0;le<W.locationSize;le++)M(W.location+le,pe/W.locationSize,re,se,pe*_e,pe/W.locationSize*le*_e,Se)}}else if(B!==void 0){let se=B[$];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(W.location,se);break;case 3:s.vertexAttrib3fv(W.location,se);break;case 4:s.vertexAttrib4fv(W.location,se);break;default:s.vertexAttrib1fv(W.location,se)}}}}_()}function S(){R();for(let I in n){let P=n[I];for(let L in P){let F=P[L];for(let U in F){let k=F[U];for(let B in k)u(k[B].object),delete k[B];delete F[U]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let P=n[I.id];for(let L in P){let F=P[L];for(let U in F){let k=F[U];for(let B in k)u(k[B].object),delete k[B];delete F[U]}}delete n[I.id]}function x(I){for(let P in n){let L=n[P];for(let F in L){let U=L[F];if(U[I.id]===void 0)continue;let k=U[I.id];for(let B in k)u(k[B].object),delete k[B];delete U[I.id]}}}function w(I){for(let P in n){let L=n[P],F=I.isInstancedMesh===!0?I.id:0,U=L[F];if(U!==void 0){for(let k in U){let B=U[k];for(let $ in B)u(B[$].object),delete B[$];delete U[k]}delete L[F],Object.keys(L).length===0&&delete n[P]}}}function R(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function sS(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function rS(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==sn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Kt&&x!==Gt&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:b}}function oS(s){let e=this,t=null,n=0,i=!1,r=!1,o=new yn,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||i;return i=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=u(p,h,M,d);for(let S=0;S!==M;++S)y[S]=t[S];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Lm=256,aS=3,lS=20,$m=256,Qm=16,cS=3,uS=new N,hS=new ze,Hc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=uS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(hS));let m=new ds(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lm,ma(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===ps?this._setSize(e.image.length===0?Lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=kc(e,!1,!1),n=Math.log2(e)-aS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fS(),this._integrationMaterial=dS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qm);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-cS)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/($m*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pS());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function fS(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$m}u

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
	`)}function dS(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qm}},`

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
	`)}function pS(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lS}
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
	`)}function mS(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===sa||d===ra)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new xs(p.height);return v.fromEquirectangularTexture(s,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===sa||d===ra,v=d===$i||d===ps;if(p||v){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Hc(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Hc(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===sa?h.mapping=$i:d===ra&&(h.mapping=ps),h}function l(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function gS(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Zn("WebGLRenderer: "+n+" extension not supported."),i}}}function xS(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],s.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,M=m.count>=65535?Rr:Ar,y=new M(Math.ceil(_/3)*6,1),S=y.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,R=0;w<_;w+=3){let A=x[w+0],I=x[w+1],P=x[w+2];S[R++]=A,S[R++]=I,S[R++]=I,S[R++]=P,S[R++]=P,S[R++]=A}}else{g=m.version;for(let x=0,w=0;x<_;x+=3){let R=x+0,A=x+1,I=x+2;S[w++]=R,S[w++]=A,S[w++]=A,S[w++]=I,S[w++]=I,S[w++]=R}}y.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,y)}function h(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function vS(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){s.drawElements(n,h,r,f*o),t.update(h,n,1)}function c(f,h,d){d!==0&&(s.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function _S(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:De("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function yS(s,e,t){let n=new WeakMap,i=new it;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*S*4*f),x=new Do(b,y,S,f);x.type=Gt,x.needsUpdate=!0;let w=M*4;for(let A=0;A<f;A++){let I=m[A],P=g[A],L=_[A],F=y*S*4*A;for(let U=0;U<I.count;U++){let k=U*w;d===!0&&(i.fromBufferAttribute(I,U),b[F+k+0]=i.x,b[F+k+1]=i.y,b[F+k+2]=i.z,b[F+k+3]=0),p===!0&&(i.fromBufferAttribute(P,U),b[F+k+4]=i.x,b[F+k+5]=i.y,b[F+k+6]=i.z,b[F+k+7]=0),v===!0&&(i.fromBufferAttribute(L,U),b[F+k+8]=i.x,b[F+k+9]=i.y,b[F+k+10]=i.z,b[F+k+11]=L.itemSize===4?i.w:1)}}h={count:f,texture:x,size:new Ie(y,S)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function SS(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var MS={[Ih]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Dh]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[zh]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function bS(s,e,t,n,i,r){let o=new en(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Pt;u.setAttribute("position",new Sn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Sn([0,2,0,0,2,0],2));let f=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new zt(u,f),d=new Zi(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,M=[],y=!1,S=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let w=0;w<M.length;w++){let R=M[w];R.setSize&&R.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=o.width,w=o.height;M.length>0&&a===null&&(a=new en(x,w,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new en(x,w,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&M.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new $n(x,w),r===!0&&(c.format=Ei,c.type=Xs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<M.length;A++){let I=M[A];I.setSize&&I.setSize(x,w),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===Qn&&M.length===0)return!1;if(_=x,x!==null){let w=x.width,R=x.height;(o.width!==w||o.height!==R)&&this.setSize(w,R)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Qn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let R=o,A=a;for(let I=0;I<M.length;I++){let P=M[I];P.enabled!==!1&&(P.render(b,A,R,w),P.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,f.defines={},Ye.getTransfer(p)===ft&&(f.defines.SRGB_TRANSFER="");let I=MS[v];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(h,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var eg=new Ht,tg=new $n(1,1),ng=new Ho(1),ig=new Do,sg=new Bs,rg=new ko,Nm=[],Dm=[],Um=new Float32Array(16),Fm=new Float32Array(9),zm=new Float32Array(4);function Kr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Nm[i];if(r===void 0&&(r=new Float32Array(i),Nm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Wc(s,e){let t=Dm[e];t===void 0&&(t=new Int32Array(e),Dm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function wS(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function TS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),Yt(t,e)}}function ES(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),Yt(t,e)}}function AS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),Yt(t,e)}}function RS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;zm.set(n),s.uniformMatrix2fv(this.addr,!1,zm),Yt(t,n)}}function CS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Fm.set(n),s.uniformMatrix3fv(this.addr,!1,Fm),Yt(t,n)}}function PS(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Um.set(n),s.uniformMatrix4fv(this.addr,!1,Um),Yt(t,n)}}function IS(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function LS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),Yt(t,e)}}function NS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),Yt(t,e)}}function DS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),Yt(t,e)}}function US(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function FS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),Yt(t,e)}}function zS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),Yt(t,e)}}function OS(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),Yt(t,e)}}function Xc(s){return s.version===0&&(s.compareFunction=Kh,s.needsUpdate=!0),s}function BS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Xc(tg):r=eg,t.setTexture2D(e||r,i)}function kS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||sg,i)}function HS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Xc(ng):r=rg,t.setTextureCube(e||r,i)}function GS(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ig,i)}function VS(s){switch(s){case 5126:return wS;case 35664:return TS;case 35665:return ES;case 35666:return AS;case 35674:return RS;case 35675:return CS;case 35676:return PS;case 5124:case 35670:return IS;case 35667:case 35671:return LS;case 35668:case 35672:return NS;case 35669:case 35673:return DS;case 5125:return US;case 36294:return FS;case 36295:return zS;case 36296:return OS;case 35678:case 36198:case 36298:case 36306:case 35682:return BS;case 35679:case 36299:case 36307:return kS;case 35680:case 36300:case 36308:case 36293:return HS;case 36289:case 36303:case 36311:case 36292:return GS}}function WS(s,e){s.uniform1fv(this.addr,e)}function XS(s,e){let t=Kr(e,this.size,2);s.uniform2fv(this.addr,t)}function qS(s,e){let t=Kr(e,this.size,3);s.uniform3fv(this.addr,t)}function KS(s,e){let t=Kr(e,this.size,4);s.uniform4fv(this.addr,t)}function jS(s,e){let t=Kr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function YS(s,e){let t=Kr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ZS(s,e){let t=Kr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function JS(s,e){s.uniform1iv(this.addr,e)}function $S(s,e){s.uniform2iv(this.addr,e)}function QS(s,e){s.uniform3iv(this.addr,e)}function eM(s,e){s.uniform4iv(this.addr,e)}function tM(s,e){s.uniform1uiv(this.addr,e)}function nM(s,e){s.uniform2uiv(this.addr,e)}function iM(s,e){s.uniform3uiv(this.addr,e)}function sM(s,e){s.uniform4uiv(this.addr,e)}function rM(s,e,t){let n=this.cache,i=e.length,r=Wc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Xc(tg):o=eg;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function oM(s,e,t){let n=this.cache,i=e.length,r=Wc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||sg,r[o])}function aM(s,e,t){let n=this.cache,i=e.length,r=Wc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Xc(ng):o=rg;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function lM(s,e,t){let n=this.cache,i=e.length,r=Wc(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ig,r[o])}function cM(s){switch(s){case 5126:return WS;case 35664:return XS;case 35665:return qS;case 35666:return KS;case 35674:return jS;case 35675:return YS;case 35676:return ZS;case 5124:case 35670:return JS;case 35667:case 35671:return $S;case 35668:case 35672:return QS;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return lM}}var af=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=VS(t.type)}},lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},cf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},sf=/(\w+)(\])?(\[|\.)?/g;function Om(s,e){s.seq.push(e),s.map[e.id]=e}function uM(s,e,t){let n=s.name,i=n.length;for(sf.lastIndex=0;;){let r=sf.exec(n),o=sf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Om(t,c===void 0?new af(a,s,e):new lf(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new cf(a),Om(t,f)),t=f}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);uM(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Bm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var hM=37297,fM=0;function dM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var km=new Ve;function pM(s){Ye._getMatrix(km,Ye.workingColorSpace,s);let e=`mat3( ${km.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case Lo:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+dM(s.getShaderSource(e),a)}else return r}function mM(s,e){let t=pM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gM={[Ih]:"Linear",[Lh]:"Reinhard",[Nh]:"Cineon",[Dh]:"ACESFilmic",[Fh]:"AgX",[zh]:"Neutral",[Uh]:"Custom"};function xM(s,e){let t=gM[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oc=new N;function vM(){Ye.getLuminanceCoefficients(Oc);let s=Oc.x.toFixed(4),e=Oc.y.toFixed(4),t=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function yM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function SM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function xa(s){return s!==""}function Gm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var MM=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(s){return s.replace(MM,bM)}function bM(s,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uf(t)}var wM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wm(s){return s.replace(wM,TM)}function TM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var EM={[ta]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function AM(s){return EM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RM={[ps]:"ENVMAP_MODE_REFRACTION"};function CM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":RM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PM={[Ph]:"ENVMAP_BLENDING_MULTIPLY",[cm]:"ENVMAP_BLENDING_MIX",[um]:"ENVMAP_BLENDING_ADD"};function IM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":PM[s.combine]||"ENVMAP_BLENDING_NONE"}function LM(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=AM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=CM(t),f=IM(t),h=_M(t),d=yM(r),p=i.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(v=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?je.tonemapping_pars_fragment:"",t.toneMapping!==Qn?xM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,mM("linearToOutputTexel",t.outputColorSpace),vM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),o=uf(o),o=Gm(o,t),o=Vm(o,t),a=uf(a),a=Gm(a,t),a=Vm(a,t),o=Wm(o),a=Wm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===fi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,M=g+m+a,y=Bm(i,i.VERTEX_SHADER,_),S=Bm(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,S),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(y)||"",L=i.getShaderInfoLog(S)||"",F=I.trim(),U=P.trim(),k=L.trim(),B=!0,$=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,S);else{let W=Hm(i,y,"vertex"),Z=Hm(i,S,"fragment");De("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+Z)}else F!==""?Ce("WebGLProgram: Program Info Log:",F):(U===""||k==="")&&($=!1);$&&(A.diagnostics={runnable:B,programLog:F,vertexShader:{log:U,prefix:v},fragmentShader:{log:k,prefix:m}})}i.deleteShader(y),i.deleteShader(S),x=new Xr(i,p),w=SM(i,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,hM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var NM=0,hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ff(e),t.set(e,n)),n}},ff=class{constructor(e){this.id=NM++,this.code=e,this.usedTimes=0}};function DM(s){return s===gs||s===ha||s===fa}function UM(s,e,t,n,i,r){let o=new Tr,a=new hf,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,R,A,I,P){let L=A.fog,F=I.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||U,k),$=h[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Ce("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,se=Z!==void 0?Z.length:0,pe=0;F.morphAttributes.position!==void 0&&(pe=1),F.morphAttributes.normal!==void 0&&(pe=2),F.morphAttributes.color!==void 0&&(pe=3);let Oe,q,re,_e;if($){let ge=Ci[$];Oe=ge.vertexShader,q=ge.fragmentShader}else{Oe=x.vertexShader,q=x.fragmentShader;let ge=a.getVertexShaderStage(x),Ke=a.getFragmentShaderStage(x);a.update(x,ge,Ke),re=ge.id,_e=Ke.id}let Se=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),ke=I.isInstancedMesh===!0,_t=I.isBatchedMesh===!0,Pe=!!x.map,Ne=!!x.matcap,et=!!B,Ge=et&&B.isPMREMTexture===!0,Ct=!!x.aoMap,at=!!x.lightMap,an=!!x.bumpMap&&x.wireframe===!1,Tt=!!x.normalMap,ii=!!x.displacementMap,$t=!!x.emissiveMap,Nn=!!x.metalnessMap,Wn=!!x.roughnessMap,Xn=x.anisotropy>0,O=x.clearcoat>0,qn=x.diffuseRoughness>0,Et=x.dispersion>0,At=x.retroreflectivity>0,ce=x.iridescence>0,Vt=x.sheen>0,Ue=x.transmission>0,We=Xn&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,T=O&&!!x.clearcoatNormalMap,H=O&&!!x.clearcoatRoughnessMap,ee=qn&&!!x.diffuseRoughnessMap,Q=ce&&!!x.iridescenceMap,oe=ce&&!!x.iridescenceThicknessMap,ue=Vt&&!!x.sheenColorMap,j=Vt&&!!x.sheenRoughnessMap,J=!!x.specularMap,ae=!!x.specularColorMap,Me=!!x.specularIntensityMap,D=Ue&&!!x.transmissionMap,K=Ue&&!!x.thicknessMap,te=!!x.gradientMap,ie=!!x.alphaMap,de=x.alphaTest>0,me=!!x.alphaHash,Fe=!!x.extensions,ne=Qn;x.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(ne=s.toneMapping);let qe=Ge?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Re={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Oe,fragmentShader:q,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:_t,batchingColor:_t&&I._colorsTexture!==null,instancing:ke,instancingColor:ke&&I.instanceColor!==null,instancingMorph:ke&&I.morphTexture!==null,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pe,matcap:Ne,envMap:et,envMapMode:et&&B.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?qe.length-1:null,envMapSize:Ge?qe[0].width:null,aoMap:Ct,lightMap:at,bumpMap:an,normalMap:Tt,displacementMap:ii,emissiveMap:$t,normalMapObjectSpace:Tt&&x.normalMapType===pm,normalMapTangentSpace:Tt&&x.normalMapType===Uc,packedNormalMap:Tt&&x.normalMapType===Uc&&DM(x.normalMap.format),metalnessMap:Nn,roughnessMap:Wn,anisotropy:Xn,anisotropyMap:We,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:qn,diffuseRoughnessMap:ee,dispersion:Et,retroreflection:At,iridescence:ce,iridescenceMap:Q,iridescenceThicknessMap:oe,sheen:Vt,sheenColorMap:ue,sheenRoughnessMap:j,specularMap:J,specularColorMap:ae,specularIntensityMap:Me,transmission:Ue,transmissionMap:D,thicknessMap:K,gradientMap:te,opaque:x.transparent===!1&&x.blending===kr&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:me,combine:x.combine,mapUv:Pe&&d(x.map.channel),aoMapUv:Ct&&d(x.aoMap.channel),lightMapUv:at&&d(x.lightMap.channel),bumpMapUv:an&&d(x.bumpMap.channel),normalMapUv:Tt&&d(x.normalMap.channel),displacementMapUv:ii&&d(x.displacementMap.channel),emissiveMapUv:$t&&d(x.emissiveMap.channel),metalnessMapUv:Nn&&d(x.metalnessMap.channel),roughnessMapUv:Wn&&d(x.roughnessMap.channel),anisotropyMapUv:We&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:ae&&d(x.specularColorMap.channel),specularIntensityMapUv:Me&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:ie&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Tt||Xn),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Pe||ie),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:le,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:pe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ne,decodeVideoTexture:Pe&&x.map.isVideoTexture===!0&&Ye.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:$t&&x.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Mt,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&x.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=h[x.type],R;if(w){let A=Ci[w];R=Em.clone(A.uniforms)}else R=x.uniforms;return R}function M(x,w){let R=u.get(w);return R!==void 0?++R.usedTimes:(R=new LM(s,w,x,i),c.push(R),u.set(w,R)),R}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:b}}function FM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function zM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function qm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Km(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,v,m,g){let _=s[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},s[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=o(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=m,_.group=g),e++,_}function l(h,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(h,d,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(h,d,p,v,m,g){let _=a(h,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||zM),n.length>1&&n.sort(d||qm),i.length>1&&i.sort(d||qm)}function f(){for(let h=e,d=s.length;h<d;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:u}}function OM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Km,s.set(n,[o])):i>=r.length?(o=new Km,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function BM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new ze};break;case"SpotLight":t={position:new N,direction:new N,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function kM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var HM=0;function GM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function VM(s){let e=new BM,t=kM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new Ee,o=new Ee;function a(c){let u=0,f=0,h=0,d=0,p=0,v=0,m=0,g=0,_=0,M=0,y=0,S=0,b=0,x=0,w=0,R=0;c.sort(GM);for(let I=0,P=c.length;I<P;I++){let L=c[I],F=L.color,U=L.intensity,k=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===gs?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*U,f+=F.g*U,h+=F.b*U;else if(L.isSunLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=t.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=B;let se=W.getViewportCount();for(let pe=0;pe<se;pe++)n.sunShadowMatrix[v+pe]=W.getMatrix(pe),n.sunShadowCascade[v+pe]=W._cascadeData[pe];v+=se,p++}n.sun[d]=$,d++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=t.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=$,m++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(F).multiplyScalar(U),$.distance=k,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[_]=$;let W=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,W.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=W.matrix,L.castShadow){let Z=t.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=B,x++}_++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(F).multiplyScalar(U),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=$,M++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let W=L.shadow,Z=t.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=$,g++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(U),$.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[y]=$,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=w,n.version=HM++)}function l(c,u){let f=0,h=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),h++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function jm(s){let e=new VM(s),t=[],n=[],i=[];function r(f){u.camera=f,t.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),i.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function WM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new jm(s),e.set(i,[a])):r>=o.length?(a=new jm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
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
}`,KM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],jM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ym=new Ee,ga=new N,rf=new N;function YM(s,e,t){let n=new hs,i=new Ie,r=new Ie,o=new it,a=new Gl,l=new Vl,c={},u=t.maxTextureSize,f={[dn]:nn,[nn]:dn,[Mt]:Mt},h=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:XM,fragmentShader:qM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new zt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ta;let g=this.type;this.render=function(b,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===qp&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ta);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Cn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(U=>U.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,U=b.length;F<U;F++){let k=b[F],B=k.shadow;if(B===void 0){Ce("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let $=B.getFrameExtents();i.multiply($),r.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/$.x),i.x=r.x*$.x,B.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/$.y),i.y=r.y*$.y,B.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Br){if(k.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new en(i.x,i.y,{format:gs,type:pn,minFilter:pt,magFilter:pt,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new $n(i.x,i.y,Gt),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=yi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e}else k.isPointLight?(B.map=new xs(i.x),B.map.depthTexture=new Ho(i.x,In)):(B.map=new en(i.x,i.y),B.map.depthTexture=new $n(i.x,i.y,In)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=yi,this.type===ta?(B.map.depthTexture.compareFunction=W?qh:pa,B.map.depthTexture.minFilter=pt,B.map.depthTexture.magFilter=pt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let Z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,w);let se=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let pe=0;pe<Z;pe++){let Oe=B.getCamera(pe);if(k.isPointLight){let q=B.camera,re=B.matrix,_e=k.distance||q.far;_e!==q.far&&(q.far=_e,q.updateProjectionMatrix()),ga.setFromMatrixPosition(k.matrixWorld),q.position.copy(ga),rf.copy(q.position),rf.add(KM[pe]),q.up.copy(jM[pe]),q.lookAt(rf),q.updateMatrixWorld(),re.makeTranslation(-ga.x,-ga.y,-ga.z),Ym.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ym,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,pe),s.clear();else{pe===0&&(s.setRenderTarget(B.map),s.clear());let q=B.getViewport(pe);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),P.viewport(o)}n=B.getFrustum(pe),y(x,w,Oe,k,se,this.type)}B.isPointLightShadow!==!0&&this.type===Br&&_(B,w),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,I)};function _(b,x){let w=e.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new en(i.x,i.y,{format:gs,type:pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,w,h,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,w,d,v,null)}function M(b,x,w,R){let A=null,I=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=w.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=A.uuid,L=x.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let U=F[L];U===void 0&&(U=A.clone(),F[L]=U,x.addEventListener("dispose",S)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Br?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=s.properties.get(A);P.light=w}return A}function y(b,x,w,R,A,I){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Br)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let F=e.update(b),U=b.material;if(Array.isArray(U)){let k=F.groups;for(let B=0,$=k.length;B<$;B++){let W=k[B],Z=U[W.materialIndex];if(Z&&Z.visible){let se=M(b,Z,R,I);b.onBeforeShadow(s,b,x,w,F,se,W),s.renderBufferDirect(w,null,F,se,b,W),b.onAfterShadow(s,b,x,w,F,se,W)}}}else if(U.visible){let k=M(b,U,R,I);b.onBeforeShadow(s,b,x,w,F,k,null),s.renderBufferDirect(w,null,F,k,b,null),b.onAfterShadow(s,b,x,w,F,k,null)}}let L=b.children;for(let F=0,U=L.length;F<U;F++)y(L[F],x,w,R,A,I)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let R=c[w],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function ZM(s,e){function t(){let D=!1,K=new it,te=null,ie=new it(0,0,0,0);return{setMask:function(de){te!==de&&!D&&(s.colorMask(de,de,de,de),te=de)},setLocked:function(de){D=de},setClear:function(de,me,Fe,ne,qe){qe===!0&&(de*=ne,me*=ne,Fe*=ne),K.set(de,me,Fe,ne),ie.equals(K)===!1&&(s.clearColor(de,me,Fe,ne),ie.copy(K))},reset:function(){D=!1,te=null,ie.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,te=null,ie=null,de=null;return{setReversed:function(me){if(K!==me){let Fe=e.get("EXT_clip_control");me?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),K=me;let ne=de;de=null,this.setClear(ne)}},getReversed:function(){return K},setTest:function(me){me?le(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(me){te!==me&&!D&&(s.depthMask(me),te=me)},setFunc:function(me){if(K&&(me=wm[me]),ie!==me){switch(me){case Rl:s.depthFunc(s.NEVER);break;case Cl:s.depthFunc(s.ALWAYS);break;case Pl:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case Il:s.depthFunc(s.EQUAL);break;case Ll:s.depthFunc(s.GEQUAL);break;case Nl:s.depthFunc(s.GREATER);break;case Dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ie=me}},setLocked:function(me){D=me},setClear:function(me){de!==me&&(de=me,K&&(me=1-me),s.clearDepth(me))},reset:function(){D=!1,te=null,ie=null,de=null,K=!1}}}function i(){let D=!1,K=null,te=null,ie=null,de=null,me=null,Fe=null,ne=null,qe=null;return{setTest:function(Re){D||(Re?le(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(Re){K!==Re&&!D&&(s.stencilMask(Re),K=Re)},setFunc:function(Re,ge,Ke){(te!==Re||ie!==ge||de!==Ke)&&(s.stencilFunc(Re,ge,Ke),te=Re,ie=ge,de=Ke)},setOp:function(Re,ge,Ke){(me!==Re||Fe!==ge||ne!==Ke)&&(s.stencilOp(Re,ge,Ke),me=Re,Fe=ge,ne=Ke)},setLocked:function(Re){D=Re},setClear:function(Re){qe!==Re&&(s.clearStencil(Re),qe=Re)},reset:function(){D=!1,K=null,te=null,ie=null,de=null,me=null,Fe=null,ne=null,qe=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,y=null,S=null,b=null,x=null,w=new ze(0,0,0),R=0,A=!1,I=null,P=null,L=null,F=null,U=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=$>=2);let Z=null,se={},pe=s.getParameter(s.SCISSOR_BOX),Oe=s.getParameter(s.VIEWPORT),q=new it().fromArray(pe),re=new it().fromArray(Oe);function _e(D,K,te,ie){let de=new Uint8Array(4),me=s.createTexture();s.bindTexture(D,me),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<te;Fe++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,ie,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(K+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return me}let Se={};Se[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(us),Tt(!1),ii(Th),le(s.CULL_FACE),at(Cn);function le(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function ke(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function _t(D,K){return D===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===K&&h[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),h[s.DRAW_FRAMEBUFFER]=K,h[s.READ_FRAMEBUFFER]=K,!0):h[D]===K?!1:(s.bindFramebuffer(D,K),h[D]=K,!0)}function Pe(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),h[D]||null}function Ne(D,K){let te=p,ie=!1;if(D){te=d.get(K),te===void 0&&(te=[],d.set(K,te));let de=D.textures;if(te.length!==de.length||te[0]!==s.COLOR_ATTACHMENT0){for(let me=0,Fe=de.length;me<Fe;me++)te[me]=s.COLOR_ATTACHMENT0+me;te.length=de.length,ie=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,ie=!0);ie&&s.drawBuffers(te)}function et(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let Ge={[Ws]:s.FUNC_ADD,[Kp]:s.FUNC_SUBTRACT,[jp]:s.FUNC_REVERSE_SUBTRACT};Ge[Yp]=s.MIN,Ge[Zp]=s.MAX;let Ct={[Jp]:s.ZERO,[Hr]:s.ONE,[$p]:s.SRC_COLOR,[Ch]:s.SRC_ALPHA,[sm]:s.SRC_ALPHA_SATURATE,[nm]:s.DST_COLOR,[em]:s.DST_ALPHA,[Qp]:s.ONE_MINUS_SRC_COLOR,[ia]:s.ONE_MINUS_SRC_ALPHA,[im]:s.ONE_MINUS_DST_COLOR,[tm]:s.ONE_MINUS_DST_ALPHA,[rm]:s.CONSTANT_COLOR,[om]:s.ONE_MINUS_CONSTANT_COLOR,[am]:s.CONSTANT_ALPHA,[lm]:s.ONE_MINUS_CONSTANT_ALPHA};function at(D,K,te,ie,de,me,Fe,ne,qe,Re){if(D===Cn){m===!0&&(ke(s.BLEND),m=!1);return}if(m===!1&&(le(s.BLEND),m=!0),D!==na){if(D!==g||Re!==A){if((_!==Ws||S!==Ws)&&(s.blendEquation(s.FUNC_ADD),_=Ws,S=Ws),Re)switch(D){case kr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Eh:s.blendFunc(s.ONE,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:De("WebGLState: Invalid blending: ",D);break}else switch(D){case kr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Eh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ah:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",D);break}M=null,y=null,b=null,x=null,w.set(0,0,0),R=0,g=D,A=Re}return}de=de||K,me=me||te,Fe=Fe||ie,(K!==_||de!==S)&&(s.blendEquationSeparate(Ge[K],Ge[de]),_=K,S=de),(te!==M||ie!==y||me!==b||Fe!==x)&&(s.blendFuncSeparate(Ct[te],Ct[ie],Ct[me],Ct[Fe]),M=te,y=ie,b=me,x=Fe),(ne.equals(w)===!1||qe!==R)&&(s.blendColor(ne.r,ne.g,ne.b,qe),w.copy(ne),R=qe),g=D,A=!1}function an(D,K){D.side===Mt?ke(s.CULL_FACE):le(s.CULL_FACE);let te=D.side===nn;K&&(te=!te),Tt(te),D.blending===kr&&D.transparent===!1?at(Cn):at(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ie=D.stencilWrite;a.setTest(ie),ie&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Nn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function ii(D){D!==Wp?(le(s.CULL_FACE),D!==P&&(D===Th?s.cullFace(s.BACK):D===Xp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),P=D}function $t(D){D!==L&&(B&&s.lineWidth(D),L=D)}function Nn(D,K,te){D?(le(s.POLYGON_OFFSET_FILL),(F!==K||U!==te)&&(F=K,U=te,o.getReversed()&&(K=-K,te=-te),s.polygonOffset(K,te))):ke(s.POLYGON_OFFSET_FILL)}function Wn(D){D?le(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function Xn(D){D===void 0&&(D=s.TEXTURE0+k-1),Z!==D&&(s.activeTexture(D),Z=D)}function O(D,K,te){te===void 0&&(Z===null?te=s.TEXTURE0+k-1:te=Z);let ie=se[te];ie===void 0&&(ie={type:void 0,texture:void 0},se[te]=ie),(ie.type!==D||ie.texture!==K)&&(Z!==te&&(s.activeTexture(te),Z=te),s.bindTexture(D,K||Se[D]),ie.type=D,ie.texture=K)}function qn(){let D=se[Z];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Et(){try{s.compressedTexImage2D(...arguments)}catch(D){De("WebGLState:",D)}}function At(){try{s.compressedTexImage3D(...arguments)}catch(D){De("WebGLState:",D)}}function ce(){try{s.texSubImage2D(...arguments)}catch(D){De("WebGLState:",D)}}function Vt(){try{s.texSubImage3D(...arguments)}catch(D){De("WebGLState:",D)}}function Ue(){try{s.compressedTexSubImage2D(...arguments)}catch(D){De("WebGLState:",D)}}function We(){try{s.compressedTexSubImage3D(...arguments)}catch(D){De("WebGLState:",D)}}function C(){try{s.texStorage2D(...arguments)}catch(D){De("WebGLState:",D)}}function T(){try{s.texStorage3D(...arguments)}catch(D){De("WebGLState:",D)}}function H(){try{s.texImage2D(...arguments)}catch(D){De("WebGLState:",D)}}function ee(){try{s.texImage3D(...arguments)}catch(D){De("WebGLState:",D)}}function Q(D){return f[D]!==void 0?f[D]:s.getParameter(D)}function oe(D,K){f[D]!==K&&(s.pixelStorei(D,K),f[D]=K)}function ue(D){q.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function j(D){re.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function J(D,K){let te=c.get(K);te===void 0&&(te=new WeakMap,c.set(K,te));let ie=te.get(D);ie===void 0&&(ie=s.getUniformBlockIndex(K,D.name),s.uniformBlockBinding(K,ie,ie),te.set(D,ie))}function ae(D,K,te){let de=c.get(K).get(D);l[de]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,te),l[de]=te)}function Me(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,se={},h={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,y=null,S=null,b=null,x=null,w=new ze(0,0,0),R=0,A=!1,I=null,P=null,L=null,F=null,U=null,q.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:ke,bindFramebuffer:_t,getBoundFramebuffer:Pe,drawBuffers:Ne,useProgram:et,setBlending:at,setMaterial:an,setFlipSided:Tt,setCullFace:ii,setLineWidth:$t,setPolygonOffset:Nn,setScissorTest:Wn,activeTexture:Xn,bindTexture:O,unbindTexture:qn,compressedTexImage2D:Et,compressedTexImage3D:At,texImage2D:H,texImage3D:ee,pixelStorei:oe,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ae,texStorage2D:C,texStorage3D:T,texSubImage2D:ce,texSubImage3D:Vt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:We,scissor:ue,viewport:j,reset:Me}}function JM(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):Mr("canvas")}function _(C,T,H){let ee=1,Q=We(C);if((Q.width>H||Q.height>H)&&(ee=H/Math.max(Q.width,Q.height)),ee<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let oe=Math.floor(ee*Q.width),ue=Math.floor(ee*Q.height);h===void 0&&(h=g(oe,ue));let j=T?g(oe,ue):h;return j.width=oe,j.height=ue,j.getContext("2d").drawImage(C,0,0,oe,ue),Ce("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+oe+"x"+ue+")."),j}else return"data"in C&&Ce("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function M(C){return C.type===Gt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(C,T,H,ee,Q,oe=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;ee&&(ue=e.get("EXT_texture_norm16"),ue||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===s.RED&&(H===s.FLOAT&&(j=s.R32F),H===s.HALF_FLOAT&&(j=s.R16F),H===s.UNSIGNED_BYTE&&(j=s.R8),H===s.UNSIGNED_SHORT&&ue&&(j=ue.R16_EXT),H===s.SHORT&&ue&&(j=ue.R16_SNORM_EXT)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.R8UI),H===s.UNSIGNED_SHORT&&(j=s.R16UI),H===s.UNSIGNED_INT&&(j=s.R32UI),H===s.BYTE&&(j=s.R8I),H===s.SHORT&&(j=s.R16I),H===s.INT&&(j=s.R32I)),T===s.RG&&(H===s.FLOAT&&(j=s.RG32F),H===s.HALF_FLOAT&&(j=s.RG16F),H===s.UNSIGNED_BYTE&&(j=s.RG8),H===s.UNSIGNED_SHORT&&ue&&(j=ue.RG16_EXT),H===s.SHORT&&ue&&(j=ue.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RG8UI),H===s.UNSIGNED_SHORT&&(j=s.RG16UI),H===s.UNSIGNED_INT&&(j=s.RG32UI),H===s.BYTE&&(j=s.RG8I),H===s.SHORT&&(j=s.RG16I),H===s.INT&&(j=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGB8UI),H===s.UNSIGNED_SHORT&&(j=s.RGB16UI),H===s.UNSIGNED_INT&&(j=s.RGB32UI),H===s.BYTE&&(j=s.RGB8I),H===s.SHORT&&(j=s.RGB16I),H===s.INT&&(j=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),H===s.UNSIGNED_INT&&(j=s.RGBA32UI),H===s.BYTE&&(j=s.RGBA8I),H===s.SHORT&&(j=s.RGBA16I),H===s.INT&&(j=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_SHORT&&ue&&(j=ue.RGB16_EXT),H===s.SHORT&&ue&&(j=ue.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),T===s.RGBA){let J=oe?Lo:Ye.getTransfer(Q);H===s.FLOAT&&(j=s.RGBA32F),H===s.HALF_FLOAT&&(j=s.RGBA16F),H===s.UNSIGNED_BYTE&&(j=J===ft?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ue&&(j=ue.RGBA16_EXT),H===s.SHORT&&ue&&(j=ue.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(C,T){let H;return C?T===null||T===In||T===Xs?H=s.DEPTH24_STENCIL8:T===Gt?H=s.DEPTH32F_STENCIL8:T===Vr&&(H=s.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===In||T===Xs?H=s.DEPTH_COMPONENT24:T===Gt?H=s.DEPTH_COMPONENT32F:T===Vr&&(H=s.DEPTH_COMPONENT16),H}function w(C,T){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==$e&&C.minFilter!==pt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,p.add(T),v.register(C,T,T)}function A(C){let T=n.get(C).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function I(C){L(C.target)}function P(C){F(C.target)}function L(C){C.removeEventListener("dispose",I),A(C),k(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function F(C){C.removeEventListener("dispose",P),A(C),$(C)}function U(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):L(T))}p.clear(),f.clear()}function k(C){let T=n.get(C);if(T.__webglInit===void 0)return;let H=C.source,ee=d.get(H);if(ee){let Q=ee[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(ee).length===0&&d.delete(H)}n.remove(C)}function B(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let H=C.source,ee=d.get(H);delete ee[T.__cacheKey],o.memory.textures--}function $(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&L(H),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let oe=0;oe<T.__webglFramebuffer[Q].length;oe++)s.deleteFramebuffer(T.__webglFramebuffer[Q][oe]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ee=C.textures;for(let Q=0,oe=ee.length;Q<oe;Q++){let ue=n.get(ee[Q]);ue.__webglTexture&&(s.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(ee[Q])}n.remove(C)}let W=0;function Z(){W=0}function se(){return W}function pe(C){W=C}function Oe(){let C=W;return C>=i.maxTextures&&Ce("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,C}function q(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function re(C,T){let H=n.get(C);if(C.isVideoTexture&&Vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let ee=C.image;if(ee===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{at(H,C,T);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function _e(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){at(H,C,T);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function Se(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){at(H,C,T);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function le(C,T){let H=n.get(C);if(C.version>0&&H.__version!==C.version){an(H,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}let ke={[Fn]:s.REPEAT,[jn]:s.CLAMP_TO_EDGE,[yr]:s.MIRRORED_REPEAT},_t={[$e]:s.NEAREST,[Gr]:s.NEAREST_MIPMAP_NEAREST,[oa]:s.NEAREST_MIPMAP_LINEAR,[pt]:s.LINEAR,[$l]:s.LINEAR_MIPMAP_NEAREST,[Pn]:s.LINEAR_MIPMAP_LINEAR},Pe={[gm]:s.NEVER,[Kh]:s.ALWAYS,[xm]:s.LESS,[pa]:s.LEQUAL,[vm]:s.EQUAL,[qh]:s.GEQUAL,[_m]:s.GREATER,[ym]:s.NOTEQUAL};function Ne(C,T){let H=T.magFilter,ee=T.minFilter;if(T.type===Gt&&T.format!==yi&&T.format!==Ei&&e.has("OES_texture_float_linear")===!1&&((H!==$e||ee!==$e&&ee!==Gr)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=$e,ee=ee!==$e&&ee!==pt&&T.mipmaps.length>0?Gr:$e),s.texParameteri(C,s.TEXTURE_WRAP_S,ke[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ke[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ke[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,_t[H]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,_t[ee]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$e||T.minFilter!==oa&&T.minFilter!==Pn||T.type===Gt&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function et(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let ee=T.source,Q=d.get(ee);Q===void 0&&(Q={},d.set(ee,Q));let oe=q(T);if(oe!==C.__cacheKey){Q[oe]===void 0&&(Q[oe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[oe].usedTimes++;let ue=Q[C.__cacheKey];ue!==void 0&&(Q[C.__cacheKey].usedTimes--,ue.usedTimes===0&&B(T)),C.__cacheKey=oe,C.__webglTexture=Q[oe].texture}return H}function Ge(C,T,H){return Math.floor(Math.floor(C/H)/T)}function Ct(C,T,H,ee){let oe=C.updateRanges;if(oe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,ee,T.data);else{oe.sort((Me,D)=>Me.start-D.start);let ue=0;for(let Me=1;Me<oe.length;Me++){let D=oe[ue],K=oe[Me],te=D.start+D.count,ie=Ge(K.start,T.width,4),de=Ge(D.start,T.width,4);K.start<=te+1&&ie===de&&Ge(K.start+K.count-1,T.width,4)===ie?D.count=Math.max(D.count,K.start+K.count-D.start):(++ue,oe[ue]=K)}oe.length=ue+1;let j=t.getParameter(s.UNPACK_ROW_LENGTH),J=t.getParameter(s.UNPACK_SKIP_PIXELS),ae=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Me=0,D=oe.length;Me<D;Me++){let K=oe[Me],te=Math.floor(K.start/4),ie=Math.ceil(K.count/4),de=te%T.width,me=Math.floor(te/T.width),Fe=ie,ne=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,me),t.texSubImage2D(s.TEXTURE_2D,0,de,me,Fe,ne,H,ee,T.data)}C.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,j),t.pixelStorei(s.UNPACK_SKIP_PIXELS,J),t.pixelStorei(s.UNPACK_SKIP_ROWS,ae)}}function at(C,T,H){let ee=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ee=s.TEXTURE_3D);let Q=et(C,T),oe=T.source;t.bindTexture(ee,C.__webglTexture,s.TEXTURE0+H);let ue=n.get(oe);if(oe.version!==ue.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ne=Ye.getPrimaries(Ye.workingColorSpace),qe=T.colorSpace===hi?null:Ye.getPrimaries(T.colorSpace),Re=T.colorSpace===hi||ne===qe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let J=_(T.image,!1,i.maxTextureSize);J=Ue(T,J);let ae=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),D=b(T.internalFormat,ae,Me,T.normalized,T.colorSpace,T.isVideoTexture);Ne(ee,T);let K,te=T.mipmaps,ie=T.isVideoTexture!==!0,de=ue.__version===void 0||Q===!0,me=oe.dataReady,Fe=w(T,J);if(T.isDepthTexture)D=x(T.format===Ei,T.type),de&&(ie?t.texStorage2D(s.TEXTURE_2D,1,D,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,D,J.width,J.height,0,ae,Me,null));else if(T.isDataTexture)if(te.length>0){ie&&de&&t.texStorage2D(s.TEXTURE_2D,Fe,D,te[0].width,te[0].height);for(let ne=0,qe=te.length;ne<qe;ne++)K=te[ne],ie?me&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,K.width,K.height,ae,Me,K.data):t.texImage2D(s.TEXTURE_2D,ne,D,K.width,K.height,0,ae,Me,K.data);T.generateMipmaps=!1}else ie?(de&&t.texStorage2D(s.TEXTURE_2D,Fe,D,J.width,J.height),me&&Ct(T,J,ae,Me)):t.texImage2D(s.TEXTURE_2D,0,D,J.width,J.height,0,ae,Me,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ie&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,D,te[0].width,te[0].height,J.depth);for(let ne=0,qe=te.length;ne<qe;ne++)if(K=te[ne],T.format!==sn)if(ae!==null)if(ie){if(me)if(T.layerUpdates.size>0){let Re=nf(K.width,K.height,T.format,T.type);for(let ge of T.layerUpdates){let Ke=K.data.subarray(ge*Re/K.data.BYTES_PER_ELEMENT,(ge+1)*Re/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,ge,K.width,K.height,1,ae,Ke)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,J.depth,ae,K.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ne,D,K.width,K.height,J.depth,0,K.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,J.depth,ae,Me,K.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ne,D,K.width,K.height,J.depth,0,ae,Me,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ie&&de&&t.texStorage2D(s.TEXTURE_2D,Fe,D,te[0].width,te[0].height);for(let ne=0,qe=te.length;ne<qe;ne++)K=te[ne],T.format!==sn?ae!==null?ie?me&&t.compressedTexSubImage2D(s.TEXTURE_2D,ne,0,0,K.width,K.height,ae,K.data):t.compressedTexImage2D(s.TEXTURE_2D,ne,D,K.width,K.height,0,K.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?me&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,K.width,K.height,ae,Me,K.data):t.texImage2D(s.TEXTURE_2D,ne,D,K.width,K.height,0,ae,Me,K.data)}else if(T.isDataArrayTexture)if(ie){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Fe,D,J.width,J.height,J.depth),me)if(T.layerUpdates.size>0){let ne=nf(J.width,J.height,T.format,T.type);for(let qe of T.layerUpdates){let Re=J.data.subarray(qe*ne/J.data.BYTES_PER_ELEMENT,(qe+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,qe,J.width,J.height,1,ae,Me,Re)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,Me,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,ae,Me,J.data);else if(T.isData3DTexture)ie?(de&&t.texStorage3D(s.TEXTURE_3D,Fe,D,J.width,J.height,J.depth),me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,Me,J.data)):t.texImage3D(s.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,ae,Me,J.data);else if(T.isFramebufferTexture){if(de)if(ie)t.texStorage2D(s.TEXTURE_2D,Fe,D,J.width,J.height);else{let ne=J.width,qe=J.height;for(let Re=0;Re<Fe;Re++)t.texImage2D(s.TEXTURE_2D,Re,D,ne,qe,0,ae,Me,null),ne>>=1,qe>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ne=s.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ne){ne.appendChild(J),f.add(T),ne.onpaint=Ke=>{let Bt=Ke.changedElements;for(let si of f)Bt.includes(si.image)&&(si.needsUpdate=!0)},ne.requestPaint();return}let qe;try{qe=ne.getElementImageDefaultSize(J)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;ne.requestPaint();return}let Re=Math.ceil(qe.width),ge=Math.ceil(qe.height);if(Re===0||ge===0)return;(de||C.__width!==Re||C.__height!==ge)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Re,ge,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Re,C.__height=ge),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Re,height:ge}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&de){let ne=We(te[0]);t.texStorage2D(s.TEXTURE_2D,Fe,D,ne.width,ne.height)}for(let ne=0,qe=te.length;ne<qe;ne++)K=te[ne],ie?me&&t.texSubImage2D(s.TEXTURE_2D,ne,0,0,ae,Me,K):t.texImage2D(s.TEXTURE_2D,ne,D,ae,Me,K);T.generateMipmaps=!1}else if(ie){if(de){let ne=We(J);t.texStorage2D(s.TEXTURE_2D,Fe,D,ne.width,ne.height)}me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae,Me,J)}else t.texImage2D(s.TEXTURE_2D,0,D,ae,Me,J);M(T)&&T.mipmapsAutoUpdate===!0&&y(ee),ue.__version=oe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function an(C,T,H){if(T.image.length!==6)return;let ee=et(C,T),Q=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let oe=n.get(Q);if(Q.version!==oe.__version||ee===!0){t.activeTexture(s.TEXTURE0+H);let ue=Ye.getPrimaries(Ye.workingColorSpace),j=T.colorSpace===hi?null:Ye.getPrimaries(T.colorSpace),J=T.colorSpace===hi||ue===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ae=T.isCompressedTexture||T.image[0].isCompressedTexture,Me=T.image[0]&&T.image[0].isDataTexture,D=[];for(let ge=0;ge<6;ge++)!ae&&!Me?D[ge]=_(T.image[ge],!0,i.maxCubemapSize):D[ge]=Me?T.image[ge].image:T.image[ge],D[ge]=Ue(T,D[ge]);let K=D[0],te=r.convert(T.format,T.colorSpace),ie=r.convert(T.type),de=b(T.internalFormat,te,ie,T.normalized,T.colorSpace),me=T.isVideoTexture!==!0,Fe=oe.__version===void 0||ee===!0,ne=Q.dataReady,qe=w(T,K);Ne(s.TEXTURE_CUBE_MAP,T);let Re;if(T.isDepthTexture){if(de=x(T.format===Ei,T.type),Fe)if(me)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let ge=0;ge<6;ge++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,K.width,K.height,0,te,ie,null)}else if(ae){me&&Fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,qe,de,K.width,K.height);for(let ge=0;ge<6;ge++){Re=D[ge].mipmaps;for(let Ke=0;Ke<Re.length;Ke++){let Bt=Re[Ke];T.format!==sn?te!==null?me?ne&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,Bt.width,Bt.height,te,Bt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,de,Bt.width,Bt.height,0,Bt.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,Bt.width,Bt.height,te,ie,Bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,de,Bt.width,Bt.height,0,te,ie,Bt.data)}}}else{if(Re=T.mipmaps,me&&Fe){Re.length>0&&qe++;let ge=We(D[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,qe,de,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Me){me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,D[ge].width,D[ge].height,te,ie,D[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,D[ge].width,D[ge].height,0,te,ie,D[ge].data);for(let Ke=0;Ke<Re.length;Ke++){let si=Re[Ke].image[ge].image;me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,si.width,si.height,te,ie,si.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,de,si.width,si.height,0,te,ie,si.data)}}else{me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,te,ie,D[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,te,ie,D[ge]);for(let Ke=0;Ke<Re.length;Ke++){let Bt=Re[Ke];me?ne&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,te,ie,Bt.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,de,te,ie,Bt.image[ge])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),oe.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Tt(C,T,H,ee,Q,oe){let ue=r.convert(H.format,H.colorSpace),j=r.convert(H.type),J=b(H.internalFormat,ue,j,H.normalized,H.colorSpace),ae=n.get(T),Me=n.get(H);if(Me.__renderTarget=T,!ae.__hasExternalTextures){let D=Math.max(1,T.width>>oe),K=Math.max(1,T.height>>oe);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,oe,J,D,K,T.depth,0,ue,j,null):t.texImage2D(Q,oe,J,D,K,0,ue,j,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),ce(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,Q,Me.__webglTexture,0,At(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,Q,Me.__webglTexture,oe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ii(C,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let ee=T.depthTexture,Q=ee&&ee.isDepthTexture?ee.type:null,oe=x(T.stencilBuffer,Q),ue=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ce(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(T),oe,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(T),oe,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,oe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,C)}else{let ee=T.textures;for(let Q=0;Q<ee.length;Q++){let oe=ee[Q],ue=r.convert(oe.format,oe.colorSpace),j=r.convert(oe.type),J=b(oe.internalFormat,ue,j,oe.normalized,oe.colorSpace);ce(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At(T),J,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,At(T),J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $t(C,T,H){let ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let oe=ee?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||oe.width!==T.width||oe.height!==T.height)&&(oe.width=T.width,oe.height=T.height,T.depthTexture.needsUpdate=!0),ee?le(T.depthTexture,0):re(T.depthTexture,0);let ue=Q.__webglTexture,j=At(T),J=ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ae=T.depthTexture.format===Ei?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===yi)ce(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,J,ue,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,ae,J,ue,0);else if(T.depthTexture.format===Ei)ce(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ae,J,ue,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,ae,J,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nn(C){let T=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ee=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ee){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ee.removeEventListener("dispose",Q)};ee.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=ee}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ee=0;ee<6;ee++)$t(T.__webglFramebuffer[ee],C,ee);else C.texture.mipmaps.length>0?$t(T.__webglFramebuffer[0],C,0):$t(T.__webglFramebuffer,C,0);else if(H){T.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ee]),T.__webglDepthbuffer[ee]===void 0)T.__webglDepthbuffer[ee]=s.createRenderbuffer(),ii(T.__webglDepthbuffer[ee],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,oe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ii(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,oe),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,oe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Wn(C,T,H){let ee=n.get(C);T!==void 0&&Tt(ee.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Nn(C)}function Xn(C){let T=C.texture,H=n.get(C),ee=n.get(T);C.addEventListener("dispose",P),R(C);let Q=C.textures,oe=C.isWebGLCubeRenderTarget===!0,ue=Q.length>1;if(ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=T.version,o.memory.textures++),oe){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let J=0;J<T.mipmaps.length;J++)H.__webglFramebuffer[j][J]=s.createFramebuffer()}else H.__webglFramebuffer[j]=s.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)H.__webglFramebuffer[j]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ue)for(let j=0,J=Q.length;j<J;j++){let ae=n.get(Q[j]);ae.__webglTexture===void 0&&(ae.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&ce(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<Q.length;j++){let J=Q[j];H.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let ae=r.convert(J.format,J.colorSpace),Me=r.convert(J.type),D=b(J.internalFormat,ae,Me,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),K=At(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,D,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,H.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ii(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(oe){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Tt(H.__webglFramebuffer[j][J],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,J);else Tt(H.__webglFramebuffer[j],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);M(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let j=0,J=Q.length;j<J;j++){let ae=Q[j],Me=n.get(ae),D=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,Me.__webglTexture),Ne(D,ae),Tt(H.__webglFramebuffer,C,ae,s.COLOR_ATTACHMENT0+j,D,0),M(ae)&&y(D)}t.unbindTexture()}else{let j=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(j,ee.__webglTexture),Ne(j,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Tt(H.__webglFramebuffer[J],C,T,s.COLOR_ATTACHMENT0,j,J);else Tt(H.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,j,0);M(T)?y(j):T.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Nn(C)}function O(C){let T=C.textures;for(let H=0,ee=T.length;H<ee;H++){let Q=T[H];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let oe=S(C),ue=n.get(Q).__webglTexture;t.bindTexture(oe,ue),y(oe),t.unbindTexture()}}}let qn=[];function Et(C){if(C.samples>0){if(ce(C)===!1){let T=C.textures,H=C.width,ee=C.height,Q=s.COLOR_BUFFER_BIT,oe=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=n.get(C),j=T.length>1;if(j)for(let ae=0;ae<T.length;ae++)t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ae=0;ae<T.length;ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let Me=n.get(T[ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Me,0)}s.blitFramebuffer(0,0,H,ee,0,0,H,ee,Q,s.NEAREST),l===!0&&(qn.length=0,qn.push(s.COLOR_ATTACHMENT0+ae),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&qn.push(oe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let ae=0;ae<T.length;ae++){t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let Me=n.get(T[ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,Me,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function At(C){return Math.min(i.maxSamples,C.samples)}function ce(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Vt(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Ue(C,T){let H=C.colorSpace,ee=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Qt&&H!==hi&&(Ye.getTransfer(H)===ft?(ee!==sn||Q!==Kt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",H)),T}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=Z,this.getTextureUnits=se,this.setTextureUnits=pe,this.setTexture2D=re,this.setTexture2DArray=_e,this.setTexture3D=Se,this.setTextureCube=le,this.rebindTextures=Wn,this.setupRenderTarget=Xn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Nn,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ce,this.dispose=U}function $M(s,e){function t(n,i=hi){let r,o=Ye.getTransfer(i);if(n===Kt)return s.UNSIGNED_BYTE;if(n===ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return s.BYTE;if(n===kh)return s.SHORT;if(n===Vr)return s.UNSIGNED_SHORT;if(n===Ql)return s.INT;if(n===In)return s.UNSIGNED_INT;if(n===Gt)return s.FLOAT;if(n===pn)return s.HALF_FLOAT;if(n===Vh)return s.ALPHA;if(n===Wh)return s.RGB;if(n===sn)return s.RGBA;if(n===yi)return s.DEPTH_COMPONENT;if(n===Ei)return s.DEPTH_STENCIL;if(n===ms)return s.RED;if(n===nc)return s.RED_INTEGER;if(n===gs)return s.RG;if(n===ic)return s.RG_INTEGER;if(n===sc)return s.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ua)if(o===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===oc||n===ac||n===lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===uc||n===hc||n===fc||n===dc||n===ha||n===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===uc)return o===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fc)return r.COMPRESSED_R11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===Sc||n===Mc||n===bc||n===wc||n===Tc||n===Ec||n===Ac||n===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ac)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Pc||n===Ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return o===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Nc||n===fa||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eb=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:QM,fragmentShader:eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Wo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends Si{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new df,g={},_=t.getContextAttributes(),M=null,y=null,S=[],b=[],x=new Ie,w=null,R=null,A=new qt;A.viewport=new it;let I=new qt;I.viewport=new it;let P=[A,I],L=new Jl,F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let re=S[q];return re===void 0&&(re=new Er,S[q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(q){let re=S[q];return re===void 0&&(re=new Er,S[q]=re),re.getGripSpace()},this.getHand=function(q){let re=S[q];return re===void 0&&(re=new Er,S[q]=re),re.getHandSpace()};function k(q){let re=b.indexOf(q.inputSource);if(re===-1)return;let _e=S[re];_e!==void 0&&(_e.update(q.inputSource,q.frame,c||o),_e.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",$);for(let q=0;q<S.length;q++){let re=b[q];re!==null&&(b[q]=null,S[q].disconnect(re))}F=null,U=null,m.reset();for(let q in g)delete g[q];if(e.setRenderTarget(M),d=null,h=null,f=null,i=null,y=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",B),i.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Se=null,le=null;_.depth&&(le=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=_.stencil?Ei:yi,Se=_.stencil?Xs:In);let ke={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(ke),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new en(h.textureWidth,h.textureHeight,{format:sn,type:Kt,depthTexture:new $n(h.textureWidth,h.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let _e={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new en(d.framebufferWidth,d.framebufferHeight,{format:sn,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(q){for(let re=0;re<q.removed.length;re++){let _e=q.removed[re],Se=b.indexOf(_e);Se>=0&&(b[Se]=null,S[Se].disconnect(_e))}for(let re=0;re<q.added.length;re++){let _e=q.added[re],Se=b.indexOf(_e);if(Se===-1){for(let ke=0;ke<S.length;ke++)if(ke>=b.length){b.push(_e),Se=ke;break}else if(b[ke]===null){b[ke]=_e,Se=ke;break}if(Se===-1)break}let le=S[Se];le&&le.connect(_e)}}function W(q,re){re===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(re.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let re=q.near,_e=q.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),L.near=I.near=A.near=re,L.far=I.far=A.far=_e,(F!==L.near||U!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,U=L.far),L.layers.mask=q.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Se=q.parent,le=L.cameras;W(L,Se);for(let ke=0;ke<le.length;ke++)W(le[ke],Se);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,L,Se)};function Z(q,re,_e){_e===null?q.matrix.copy(re.matrixWorld):(q.matrix.copy(_e.matrixWorld),q.matrix.invert(),q.matrix.multiply(re.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(re.projectionMatrix),q.projectionMatrixInverse.copy(re.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Os*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(q){return g[q]};let se=null;function pe(q,re){if(u=re.getViewerPose(c||o),p=re,u!==null){let _e=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Se=!1;_e.length!==L.cameras.length&&(L.cameras.length=0,Se=!0);for(let Pe=0;Pe<_e.length;Pe++){let Ne=_e[Pe],et=null;if(d!==null)et=d.getViewport(Ne);else{let Ct=f.getViewSubImage(h,Ne);et=Ct.viewport,Pe===0&&(e.setRenderTargetTextures(y,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(y))}let Ge=P[Pe];Ge===void 0&&(Ge=new qt,Ge.layers.enable(Pe),Ge.viewport=new it,P[Pe]=Ge),Ge.matrix.fromArray(Ne.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Ne.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(et.x,et.y,et.width,et.height),Pe===0&&(L.matrix.copy(Ge.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Se===!0&&L.cameras.push(Ge)}let le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Pe=f.getDepthInformation(_e[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,i.renderState)}if(le&&le.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Pe=0;Pe<_e.length;Pe++){let Ne=_e[Pe].camera;if(Ne){let et=g[Ne];et||(et=new Go,g[Ne]=et);let Ge=f.getCameraImage(Ne);et.sourceTexture=Ge}}}}for(let _e=0;_e<S.length;_e++){let Se=b[_e],le=S[_e];Se!==null&&le!==void 0&&le.update(Se,re,c||o)}se&&se(q,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),p=null}let Oe=new Zm;Oe.setAnimationLoop(pe),this.setAnimationLoop=function(q){se=q},this.dispose=function(){}}},tb=new Ee,og=new Ve;og.set(-1,0,0,0,1,0,0,0,1);function nb(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(og),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ib(s,e,t,n){let i={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,i[_.id])}function a(_,M){let y=i[_.id];y===void 0&&(p(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(_,S);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let M=s.createBuffer(),y=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,S),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],y=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let w=y[b];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)u(w[R],b,R,S);else u(w,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(_,M,y,S){if(h(_,M,y,S)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let A=x[R],I=v(A,!0);f(A,_.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function h(_,M,y,S){let b=_.value,x=M+"_"+y;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let w=S[x],R=!1;for(let A=0;A<b.length;A++)d(b[A],w,A)===!0&&(R=!0);return R}return d(b,S,x)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let S=M[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,S=16;for(let x=0,w=M.length;x<w;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,I=R.length;A<I;A++){let P=R[A],L=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(M[x])||Array.isArray(P.value),U=y;for(let B=0,$=L.length;B<$;B++){let W=L[B],Z=v(W,F),se=y%S,pe=se%Z.boundary,Oe=se+pe;y+=pe,Oe!==0&&S-Oe<Z.storage&&(y+=S-Oe),B===0&&(U=y),y+=Z.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((y-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let b=y%S;return b>0&&(y+=S-b),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let M=_.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:g}}var sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function rb(){return Ri===null&&(Ri=new bi(sb,16,16,gs,pn),Ri.name="DFG_LUT",Ri.minFilter=pt,Ri.magFilter=pt,Ri.wrapS=jn,Ri.wrapT=jn,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Gc=class{constructor(e={}){let{canvas:t=Sm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Kt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([sc,ic,nc]),g=new Set([Kt,In,Vr,Xs,ec,tc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],w=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,P=null,L=null,F=null,U=null;this._outputColorSpace=Xt;let k=0,B=0,$=null,W=-1,Z=null,se=new it,pe=new it,Oe=null,q=new ze(0),re=0,_e=t.width,Se=t.height,le=1,ke=null,_t=null,Pe=new it(0,0,_e,Se),Ne=new it(0,0,_e,Se),et=!1,Ge=new hs,Ct=new zl,at=!1,an=!1,Tt=new Ee,ii=new N,$t=new it,Nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wn=!1;function Xn(){return $===null?le:1}let O=n;function qn(E,z){return t.getContext(E,z)}let Et,At,ce,Vt,Ue,We,C,T,H,ee,Q,oe,ue,j,J,ae,Me,D,K,te,ie,de,me;try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let z="webgl2";if(O=qn(z,E),O===null)throw qn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(E){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),De("WebGLRenderer: "+E.message),E}function Fe(){Et=new gS(O),Et.init(),ie=new $M(O,Et),At=new rS(O,Et,e,ie),ce=new ZM(O,Et),At.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),L=O.createFramebuffer(),F=O.createFramebuffer(),U=O.createFramebuffer(),Vt=new _S(O),Ue=new FM,We=new JM(O,Et,ce,Ue,At,ie,Vt),C=new mS(A),T=new vv(O),de=new iS(O,T),H=new xS(O,T,Vt,de),ee=new SS(O,H,T,de,Vt),D=new yS(O,At,We),J=new oS(Ue),Q=new UM(A,C,Et,At,de,J),oe=new nb(A,Ue),ue=new OM,j=new WM(Et),Me=new nS(A,C,ce,ee,p,l),ae=new YM(A,ee,At),me=new ib(O,Vt,At,ce),K=new sS(O,Et,Vt),te=new vS(O,Et,Vt),Vt.programs=Q.programs,A.capabilities=At,A.extensions=Et,A.properties=Ue,A.renderLists=ue,A.shadowMap=ae,A.state=ce,A.info=Vt}v!==Kt&&(R=new bS(v,t.width,t.height,a,i,r));let ne=new pf(A,O);this.xr=ne,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(E){E===void 0||E===le||(le=E,this.setSize(_e,Se,!1))},this.getSize=function(E){return E.set(_e,Se)},this.setSize=function(E,z,X=!0){if(ne.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=E,Se=z,t.width=Math.floor(E*le),t.height=Math.floor(z*le),X===!0&&(t.style.width=E+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(_e*le,Se*le).floor()},this.setDrawingBufferSize=function(E,z,X){_e=E,Se=z,le=X,t.width=Math.floor(E*X),t.height=Math.floor(z*X),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(v===Kt){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(se)},this.getViewport=function(E){return E.copy(Pe)},this.setViewport=function(E,z,X,G){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,z,X,G),ce.viewport(se.copy(Pe).multiplyScalar(Xn()).round())},this.getScissor=function(E){return E.copy(Ne)},this.setScissor=function(E,z,X,G){E.isVector4?Ne.set(E.x,E.y,E.z,E.w):Ne.set(E,z,X,G),ce.scissor(pe.copy(Ne).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(E){ce.setScissorTest(et=E)},this.setOpaqueSort=function(E){ke=E},this.setTransparentSort=function(E){_t=E},this.getClearColor=function(E){return E.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,X=!0){let G=0;if(E){let V=!1;if($!==null){let he=$.texture.format;V=m.has(he)}if(V){let he=$.texture.type,we=g.has(he),fe=Me.getClearColor(),ve=Me.getClearAlpha(),Le=fe.r,Be=fe.g,tt=fe.b;we?(_[0]=Le,_[1]=Be,_[2]=tt,_[3]=ve,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Le,M[1]=Be,M[2]=tt,M[3]=ve,O.clearBufferiv(O.COLOR,0,M))}else G|=O.COLOR_BUFFER_BIT}z&&(G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),R!==null&&R.dispose(),Me.dispose(),ue.dispose(),j.dispose(),We.dispose(),Ue.dispose(),C.dispose(),ee.dispose(),H.dispose(),de.dispose(),me.dispose(),Q.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",kd),ne.removeEventListener("sessionend",Hd),Rs.stop()};function qe(E){E.preventDefault(),No("WebGLRenderer: Context Lost."),I=!0}function Re(){No("WebGLRenderer: Context Restored."),I=!1;let E=Vt.autoReset,z=ae.enabled,X=ae.autoUpdate,G=ae.needsUpdate,V=ae.type;Fe(),Vt.autoReset=E,ae.enabled=z,ae.autoUpdate=X,ae.needsUpdate=G,ae.type=V}function ge(E){De("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ke(E){let z=E.target;z.removeEventListener("dispose",Ke),Bt(z)}function Bt(E){si(E),Ue.remove(E)}function si(E){let z=Ue.get(E).programs;z!==void 0&&(z.forEach(function(X){Q.releaseProgram(X)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,X,G,V,he){z===null&&(z=Nn);let we=V.isMesh&&V.matrixWorld.determinantAffine()<0,fe=ax(E,z,X,G,V);ce.setMaterial(G,we);let ve=X.index,Le=1;if(G.wireframe===!0){if(ve=H.getWireframeAttribute(X),ve===void 0)return;Le=2}let Be=X.drawRange,tt=X.attributes.position,Ae=Be.start*Le,Je=(Be.start+Be.count)*Le;he!==null&&(Ae=Math.max(Ae,he.start*Le),Je=Math.min(Je,(he.start+he.count)*Le)),ve!==null?(Ae=Math.max(Ae,0),Je=Math.min(Je,ve.count)):tt!=null&&(Ae=Math.max(Ae,0),Je=Math.min(Je,tt.count));let Nt=Je-Ae;if(Nt<0||Nt===1/0)return;de.setup(V,G,fe,X,ve);let yt,gt=K;if(ve!==null&&(yt=T.get(ve),gt=te,gt.setIndex(yt)),V.isMesh)G.wireframe===!0?(ce.setLineWidth(G.wireframeLinewidth*Xn()),gt.setMode(O.LINES)):gt.setMode(O.TRIANGLES);else if(V.isLine){let ln=G.linewidth;ln===void 0&&(ln=1),ce.setLineWidth(ln*Xn()),V.isLineSegments?gt.setMode(O.LINES):V.isLineLoop?gt.setMode(O.LINE_LOOP):gt.setMode(O.LINE_STRIP)}else V.isPoints?gt.setMode(O.POINTS):V.isSprite&&gt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))gt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ln=V._multiDrawStarts,Te=V._multiDrawCounts,vn=V._multiDrawCount,lt=ve?T.get(ve).bytesPerElement:1,Cs=Ue.get(G).currentProgram.getUniforms();for(let cn=0;cn<vn;cn++)Cs.setValue(O,"_gl_DrawID",cn),gt.render(ln[cn]/lt,Te[cn])}else if(V.isInstancedMesh)gt.renderInstances(Ae,Nt,V.count);else if(X.isInstancedBufferGeometry){let ln=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Te=Math.min(X.instanceCount,ln);gt.renderInstances(Ae,Nt,Te)}else gt.render(Ae,Nt)};function Bd(E,z,X,G){P!==null&&E.isNodeMaterial&&P.setObject(G,E),at===!0&&J.setState(E,X,!1),E.transparent===!0&&E.side===Mt&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,_o(E,z,G),E.side=dn,E.needsUpdate=!0,_o(E,z,G),E.side=Mt):_o(E,z,G)}this.compile=function(E,z,X=null){X===null&&(X=E),P!==null&&P.renderStart(E,z,X),b=j.get(X),b.init(z),w.push(b),X.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),E!==X&&E.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),an=this.localClippingEnabled,at=J.init(this.clippingPlanes,an),at===!0&&J.setGlobalState(this.clippingPlanes,z),P!==null&&ae.render(b.state.shadowsArray,X,z);let G=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let he=V.material;if(he)if(Array.isArray(he))for(let we=0;we<he.length;we++){let fe=he[we];Bd(fe,X,z,V),G.add(fe)}else Bd(he,X,z,V),G.add(he)}),b=w.pop(),P!==null&&P.renderEnd(),G},this.compileAsync=function(E,z,X=null){let G=this.compile(E,z,X);return new Promise(V=>{function he(){if(G.forEach(function(we){let ve=Ue.get(we).currentProgram;(ve===void 0||ve.isReady())&&G.delete(we)}),G.size===0){V(E);return}setTimeout(he,10)}Et.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Du=null;function rx(E){Du&&Du(E)}function kd(){Rs.stop()}function Hd(){Rs.start()}let Rs=new Zm;Rs.setAnimationLoop(rx),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(E){Du=E,ne.setAnimationLoop(E),E===null?Rs.stop():Rs.start()},ne.addEventListener("sessionstart",kd),ne.addEventListener("sessionend",Hd),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(E,z);let X=ne.enabled===!0&&ne.isPresenting===!0,G=R!==null&&($===null||X)&&R.begin(A,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(z),z=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,$),b=j.get(E,w.length),b.init(z),b.state.textureUnits=We.getTextureUnits(),w.push(b),Tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ct.setFromArrayCamera(z):Ge.setFromProjectionMatrix(Tt,Yn,z.reversedDepth),an=this.localClippingEnabled,at=J.init(this.clippingPlanes,an),S=ue.get(E,x.length),S.init(),x.push(S),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let we=A.xr.getDepthSensingMesh();we!==null&&Uu(we,z,-1/0,A.sortObjects)}Uu(E,z,0,A.sortObjects),S.finish(),P!==null&&P.updateLights(b.state.lightsArray),A.sortObjects===!0&&S.sort(ke,_t),Wn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Wn&&Me.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),at===!0&&J.beginShadows();let V=b.state.shadowsArray;if(ae.render(V,E,z),at===!0&&J.endShadows(),(G&&R.hasRenderPass())===!1){let we=S.opaque,fe=S.transmissive;if(b.setupLights(),z.isArrayCamera){let ve=z.cameras;if(fe.length>0)for(let Le=0,Be=ve.length;Le<Be;Le++){let tt=ve[Le];Vd(we,fe,E,tt)}Wn&&Me.render(E);for(let Le=0,Be=ve.length;Le<Be;Le++){let tt=ve[Le];Gd(S,E,tt,tt.viewport)}}else fe.length>0&&Vd(we,fe,E,z),Wn&&Me.render(E),Gd(S,E,z)}$!==null&&B===0&&(We.updateMultisampleRenderTarget($),We.updateRenderTargetMipmap($)),G&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),de.resetDefaultState(),W=-1,Z=null,w.pop(),w.length>0?(b=w[w.length-1],We.setTextureUnits(b.state.textureUnits),at===!0&&J.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,P!==null&&P.renderEnd()};function Uu(E,z,X,G){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let we=z.isArrayCamera?Ct:Ge;if(!E.frustumCulled||E.intersectsFrustum(we)){G&&$t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);let fe=ee.update(E),ve=E.material;ve.visible&&S.push(E,fe,ve,X,$t.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let we=z.isArrayCamera?Ct:Ge;if(!E.frustumCulled||E.intersectsFrustum(we)){let fe=ee.update(E),ve=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$t.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),$t.copy(fe.boundingSphere.center)),$t.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)),Array.isArray(ve)){let Le=fe.groups;for(let Be=0,tt=Le.length;Be<tt;Be++){let Ae=Le[Be],Je=ve[Ae.materialIndex];Je&&Je.visible&&S.push(E,fe,Je,X,$t.z,Ae,z)}}else ve.visible&&S.push(E,fe,ve,X,$t.z,null,z)}}}let he=E.children;for(let we=0,fe=he.length;we<fe;we++)Uu(he[we],z,X,G)}function Gd(E,z,X,G){let{opaque:V,transmissive:he,transparent:we}=E;b.setupLightsView(X),at===!0&&J.setGlobalState(A.clippingPlanes,X),G&&ce.viewport(se.copy(G)),V.length>0&&Ka(V,z,X),he.length>0&&Ka(he,z,X),we.length>0&&Ka(we,z,X),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Vd(E,z,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Ae=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new en(1,1,{generateMipmaps:!0,type:Ae?pn:Kt,minFilter:Pn,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let he=b.state.transmissionRenderTarget[G.id],we=G.viewport||se;he.setSize(we.z*A.transmissionResolutionScale,we.w*A.transmissionResolutionScale);let fe=A.getRenderTarget(),ve=A.getActiveCubeFace(),Le=A.getActiveMipmapLevel();A.setRenderTarget(he),A.getClearColor(q),re=A.getClearAlpha(),re<1&&A.setClearColor(16777215,.5),A.clear(),Wn&&Me.render(X);let Be=A.toneMapping;A.toneMapping=Qn;let tt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),at===!0&&J.setGlobalState(A.clippingPlanes,G),Ka(E,X,G),We.updateMultisampleRenderTarget(he),We.updateRenderTargetMipmap(he),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Je=0,Nt=z.length;Je<Nt;Je++){let yt=z[Je],{object:gt,geometry:ln,material:Te,group:vn}=yt;if(Te.side===Mt&&gt.layers.test(G.layers)){let lt=Te.side;Te.side=nn,Te.needsUpdate=!0,Wd(gt,X,G,ln,Te,vn),Te.side=lt,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(We.updateMultisampleRenderTarget(he),We.updateRenderTargetMipmap(he))}A.setRenderTarget(fe,ve,Le),A.setClearColor(q,re),tt!==void 0&&(G.viewport=tt),A.toneMapping=Be}function Ka(E,z,X){let G=z.isScene===!0?z.overrideMaterial:null;for(let V=0,he=E.length;V<he;V++){let we=E[V],{object:fe,geometry:ve,group:Le}=we,Be=we.material;Be.allowOverride===!0&&G!==null&&(Be=G),fe.layers.test(X.layers)&&Wd(fe,z,X,ve,Be,Le)}}function Wd(E,z,X,G,V,he){P!==null&&V.isNodeMaterial&&P.setObject(E,V),E.onBeforeRender(A,z,X,G,V,he),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,z,X,G,E,he),V.transparent===!0&&V.side===Mt&&V.forceSinglePass===!1?(V.side=nn,V.needsUpdate=!0,A.renderBufferDirect(X,z,G,V,E,he),V.side=dn,V.needsUpdate=!0,A.renderBufferDirect(X,z,G,V,E,he),V.side=Mt):A.renderBufferDirect(X,z,G,V,E,he),E.onAfterRender(A,z,X,G,V,he)}function Xd(E){let z=0;for(let X of E)X.texture!==null&&z++;return z}function _o(E,z,X){z.isScene!==!0&&(z=Nn);let G=Ue.get(E),V=b.state.lights,he=b.state.shadowsArray,we=V.state.version,fe=Q.getParameters(E,V.state,he,z,X,b.state.lightProbeGridArray),ve=Q.getProgramCacheKey(fe),Le=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,G.fog=z.fog;let Be=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=C.get(E.envMap||G.environment,Be),G.envMapRotation=G.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Le===void 0&&(E.addEventListener("dispose",Ke),Le=new Map,G.programs=Le,G.programVariants=new Map);let tt=Le.get(ve);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===we)return Kd(E,fe),tt}else fe.uniforms=Q.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,X,fe),E.onBeforeCompile(fe,A),tt=Q.acquireProgram(fe,ve),Le.set(ve,tt),G.uniforms=fe.uniforms;let Ae=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=J.uniform),Kd(E,fe),G.needsLights=cx(E),G.lightsStateVersion=we,G.needsLights&&(Ae.ambientLightColor.value=V.state.ambient,Ae.sunLights.value=V.state.sun,Ae.sunLightShadows.value=V.state.sunShadow,Ae.directionalLights.value=V.state.directional,Ae.directionalLightShadows.value=V.state.directionalShadow,Ae.spotLights.value=V.state.spot,Ae.spotLightShadows.value=V.state.spotShadow,Ae.rectAreaLights.value=V.state.rectArea,Ae.ltc_1.value=V.state.rectAreaLTC1,Ae.ltc_2.value=V.state.rectAreaLTC2,Ae.pointLights.value=V.state.point,Ae.pointLightShadows.value=V.state.pointShadow,Ae.hemisphereLights.value=V.state.hemi,Ae.sunShadowMatrix.value=V.state.sunShadowMatrix,Ae.sunShadowCascade.value=V.state.sunShadowCascade,Ae.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ae.spotLightMatrix.value=V.state.spotLightMatrix,Ae.spotLightMap.value=V.state.spotLightMap,Ae.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Xd(b.state.lightProbeGridArray),G.currentProgram=tt,G.uniformsList=null,tt}function ox(E,z,X,G,V){let he=Ue.get(E),we=he.currentProgram.id+","+G+","+V,fe=he.programVariants.get(we);return fe===void 0?(fe=_o(E,z,X),he.programVariants.set(we,fe)):(he.currentProgram=fe,he.uniformsList=null,he.outputColorSpace=G,he.toneMapping=V),fe}function qd(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Xr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Kd(E,z){let X=Ue.get(E);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function ax(E,z,X,G,V){z.isScene!==!0&&(z=Nn),We.resetTextureUnits();let he=z.fog,we=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?z.environment:null,fe=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ye.workingColorSpace,ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Le=C.get(G.envMap||we,ve),Be=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!X.morphAttributes.position,Je=!!X.morphAttributes.normal,Nt=!!X.morphAttributes.color,yt=Qn;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(yt=A.toneMapping);let gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ln=gt!==void 0?gt.length:0,Te=Ue.get(G),vn=b.state.lights;if(at===!0&&(an===!0||E!==Z)){let St=E===Z&&G.id===W;J.setState(G,E,St)}let lt=!1,Cs=!1;G.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==vn.state.version||V.isBatchedMesh&&Te.batching===!1||!V.isBatchedMesh&&Te.batching===!0||V.isBatchedMesh&&Te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Te.instancing===!1||!V.isInstancedMesh&&Te.instancing===!0||V.isSkinnedMesh&&Te.skinning===!1||!V.isSkinnedMesh&&Te.skinning===!0||V.isInstancedMesh&&Te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Te.instancingMorph===!1&&V.morphTexture!==null||Te.envMap!==Le||G.fog===!0&&Te.fog!==he||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==J.numPlanes||Te.numIntersection!==J.numIntersection)||Te.vertexAlphas!==Be||Te.vertexTangents!==tt||Te.morphTargets!==Ae||Te.morphNormals!==Je||Te.morphColors!==Nt||Te.morphTargetsCount!==ln||Te.numLightProbeGrids!==Xd(b.state.lightProbeGridArray)?lt=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==yt)&&(Cs=!0):(lt=!0,Te.__version=G.version);let cn=Te.currentProgram;(lt===!0||Cs===!0)&&(cn=Cs===!0?ox(G,z,V,fe,yt):_o(G,z,V),P&&G.isNodeMaterial&&P.onUpdateProgram(G,cn,Te));let ja=!1,ss=!1,Ps=!1,rt=cn.getUniforms(),Zt=Te.uniforms;if(ce.useProgram(cn.program)&&(ja=!0,ss=!0,Ps=!0),G.id!==W&&(W=G.id,ss=!0),ja||Z!==E){ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),rt.setValue(O,"projectionMatrix",E.projectionMatrix),rt.setValue(O,"viewMatrix",E.matrixWorldInverse);let Wt=rt.map.cameraPosition;Wt!==void 0&&Wt.setValue(O,ii.setFromMatrixPosition(E.matrixWorld)),At.logarithmicDepthBuffer&&rt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&rt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,ss=!0,Ps=!0)}if(Te.needsLights&&(vn.state.sunShadowMap.length>0&&rt.setValue(O,"sunShadowMap",vn.state.sunShadowMap,We),vn.state.directionalShadowMap.length>0&&rt.setValue(O,"directionalShadowMap",vn.state.directionalShadowMap,We),vn.state.spotShadowMap.length>0&&rt.setValue(O,"spotShadowMap",vn.state.spotShadowMap,We),vn.state.pointShadowMap.length>0&&rt.setValue(O,"pointShadowMap",vn.state.pointShadowMap,We)),V.isSkinnedMesh){rt.setOptional(O,V,"bindMatrix"),rt.setOptional(O,V,"bindMatrixInverse");let St=V.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),rt.setValue(O,"boneTexture",St.boneTexture,We))}V.isBatchedMesh&&(rt.setOptional(O,V,"batchingTexture"),rt.setValue(O,"batchingTexture",V._matricesTexture,We),rt.setOptional(O,V,"batchingIdTexture"),rt.setValue(O,"batchingIdTexture",V._indirectTexture,We),rt.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&rt.setValue(O,"batchingColorTexture",V._colorsTexture,We));let ri=X.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&D.update(V,X,cn),(ss||Te.receiveShadow!==V.receiveShadow)&&(Te.receiveShadow=V.receiveShadow,rt.setValue(O,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&z.environment!==null&&(Zt.envMapIntensity.value=z.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=rb()),ss){if(rt.setValue(O,"toneMappingExposure",A.toneMappingExposure),Te.needsLights&&lx(Zt,Ps),he&&G.fog===!0&&oe.refreshFogUniforms(Zt,he),oe.refreshMaterialUniforms(Zt,G,le,Se,b.state.transmissionRenderTarget[E.id]),Te.needsLights&&Te.numLightProbeGrids>0){let St=y,Wt=0;for(let gi of b.state.lightProbeGridArray)gi.texture!==null&&(St.textures[Wt]=gi.texture,St.min[Wt]=gi.boundingBox.min,St.max[Wt]=gi.boundingBox.max,St.resolution[Wt]=gi.resolution,St.intensity[Wt]=gi.intensity,Wt++);for(let gi in St)St[gi].length=Wt;Zt.probesSH.value=St.textures,Zt.probesMin.value=St.min,Zt.probesMax.value=St.max,Zt.probesResolution.value=St.resolution,Zt.probesIntensity.value=St.intensity}Xr.upload(O,qd(Te),Zt,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Xr.upload(O,qd(Te),Zt,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&rt.setValue(O,"center",V.center),rt.setValue(O,"modelViewMatrix",V.modelViewMatrix),rt.setValue(O,"normalMatrix",V.normalMatrix),rt.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let St=G.uniformsGroups;for(let Wt=0,gi=St.length;Wt<gi;Wt++){let Yd=St[Wt];me.update(Yd,cn),me.bind(Yd,cn)}}return cn}function lx(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function cx(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,z,X){let G=Ue.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ue.get(E.texture).__webglTexture=z,Ue.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let X=Ue.get(E);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,X=0){$=E,k=z,B=X;let G=null,V=!1,he=!1;if(E){let fe=Ue.get(E);if(fe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(O.FRAMEBUFFER,fe.__webglFramebuffer),se.copy(E.viewport),pe.copy(E.scissor),Oe=E.scissorTest,ce.viewport(se),ce.scissor(pe),ce.setScissorTest(Oe),W=-1;return}else if(fe.__webglFramebuffer===void 0)We.setupRenderTarget(E);else if(fe.__hasExternalTextures)We.rebindTextures(E,Ue.get(E.texture).__webglTexture,Ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Be=E.depthTexture;if(fe.__boundDepthTexture!==Be){if(Be!==null&&Ue.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(E)}}let ve=E.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(he=!0);let Le=Ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Le[z])?G=Le[z][X]:G=Le[z],V=!0):E.samples>0&&We.useMultisampledRTT(E)===!1?G=Ue.get(E).__webglMultisampledFramebuffer:Array.isArray(Le)?G=Le[X]:G=Le,se.copy(E.viewport),pe.copy(E.scissor),Oe=E.scissorTest}else se.copy(Pe).multiplyScalar(le).round(),pe.copy(Ne).multiplyScalar(le).round(),Oe=et;if(X!==0&&(G=L),ce.bindFramebuffer(O.FRAMEBUFFER,G)&&ce.drawBuffers(E,G),ce.viewport(se),ce.scissor(pe),ce.setScissorTest(Oe),V){let fe=Ue.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,fe.__webglTexture,X)}else if(he){let fe=z;for(let ve=0;ve<E.textures.length;ve++){let Le=Ue.get(E.textures[ve]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ve,Le.__webglTexture,X,fe)}}else if(E!==null&&X!==0){let fe=Ue.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,X)}W=-1};function jd(E){let z=Ue.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=At.textureFormatReadable(E.format),z.__typeReadable=At.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,X,G,V,he,we,fe=0){if(!(E&&E.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve){let Le=ce.getBoundFramebuffer(O.READ_FRAMEBUFFER);ce.bindFramebuffer(O.READ_FRAMEBUFFER,ve);try{let Be=E.textures[fe],tt=Be.format,Ae=Be.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let Je=jd(Be);if(Je.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-G&&X>=0&&X<=E.height-V&&O.readPixels(z,X,G,V,ie.convert(tt),ie.convert(Ae),he)}finally{ce.bindFramebuffer(O.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(E,z,X,G,V,he,we,fe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(ve=ve[we]),Array.isArray(ve)&&(ve=ve[0]),ve)if(z>=0&&z<=E.width-G&&X>=0&&X<=E.height-V){let Le=ce.getBoundFramebuffer(O.READ_FRAMEBUFFER);ce.bindFramebuffer(O.READ_FRAMEBUFFER,ve);let Be=E.textures[fe],tt=Be.format,Ae=Be.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+fe);let Je=jd(Be);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Nt),O.bufferData(O.PIXEL_PACK_BUFFER,he.byteLength,O.STREAM_READ),O.readPixels(z,X,G,V,ie.convert(tt),ie.convert(Ae),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(O.READ_FRAMEBUFFER,Le);let yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await bm(O,yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Nt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,he),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Nt),O.deleteSync(yt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,X=0){let G=Math.pow(2,-X),V=Math.floor(E.image.width*G),he=Math.floor(E.image.height*G),we=z!==null?z.x:0,fe=z!==null?z.y:0;We.setTexture2D(E,0),ce.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,we,fe,V,he),ce.unbindTexture()},this.copyTextureToTexture=function(E,z,X=null,G=null,V=0,he=0){let we,fe,ve,Le,Be,tt,Ae,Je,Nt,yt=E.isCompressedTexture?E.mipmaps[he]:E.image;if(X!==null)we=X.max.x-X.min.x,fe=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Le=X.min.x,Be=X.min.y,tt=X.isBox3?X.min.z:0;else{let rt=Math.pow(2,-V);we=Math.floor(E.width*rt),fe=Math.floor(E.height*rt),E.isDataArrayTexture?ve=yt.depth:E.isData3DTexture?ve=Math.floor(yt.depth*rt):ve=1,Le=0,Be=0,tt=0}G!==null?(Ae=G.x,Je=G.y,Nt=G.z):(Ae=0,Je=0,Nt=0);let gt=ie.convert(z.format),ln=ie.convert(z.type),Te;z.isData3DTexture?(We.setTexture3D(z,0),Te=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(We.setTexture2DArray(z,0),Te=O.TEXTURE_2D_ARRAY):(We.setTexture2D(z,0),Te=O.TEXTURE_2D),ce.activeTexture(O.TEXTURE0),ce.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ce.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ce.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let vn=ce.getParameter(O.UNPACK_ROW_LENGTH),lt=ce.getParameter(O.UNPACK_IMAGE_HEIGHT),Cs=ce.getParameter(O.UNPACK_SKIP_PIXELS),cn=ce.getParameter(O.UNPACK_SKIP_ROWS),ja=ce.getParameter(O.UNPACK_SKIP_IMAGES);ce.pixelStorei(O.UNPACK_ROW_LENGTH,yt.width),ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt.height),ce.pixelStorei(O.UNPACK_SKIP_PIXELS,Le),ce.pixelStorei(O.UNPACK_SKIP_ROWS,Be),ce.pixelStorei(O.UNPACK_SKIP_IMAGES,tt);let ss=E.isDataArrayTexture||E.isData3DTexture,Ps=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let rt=Ue.get(E),Zt=Ue.get(z),ri=Ue.get(rt.__renderTarget),St=Ue.get(Zt.__renderTarget);ce.bindFramebuffer(O.READ_FRAMEBUFFER,ri.__webglFramebuffer),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Wt=0;Wt<ve;Wt++)ss&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(E).__webglTexture,V,tt+Wt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(z).__webglTexture,he,Nt+Wt)),O.blitFramebuffer(Le,Be,Le+we,Be+fe,Ae,Je,Ae+we,Je+fe,O.DEPTH_BUFFER_BIT,O.NEAREST);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Ue.has(E)){let rt=Ue.get(E),Zt=Ue.get(z);ce.bindFramebuffer(O.READ_FRAMEBUFFER,F),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,U);for(let ri=0;ri<ve;ri++)ss?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rt.__webglTexture,V,tt+ri):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rt.__webglTexture,V),Ps?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.__webglTexture,he,Nt+ri):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zt.__webglTexture,he),V!==0?O.blitFramebuffer(Le,Be,Le+we,Be+fe,Ae,Je,Ae+we,Je+fe,O.COLOR_BUFFER_BIT,O.NEAREST):Ps?O.copyTexSubImage3D(Te,he,Ae,Je,Nt+ri,Le,Be,we,fe):O.copyTexSubImage2D(Te,he,Ae,Je,Le,Be,we,fe);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ps?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Te,he,Ae,Je,Nt,we,fe,ve,gt,ln,yt.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,he,Ae,Je,Nt,yt.width,yt.height,ve,gt,yt.data):O.texSubImage3D(Te,he,Ae,Je,Nt,we,fe,ve,gt,ln,yt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,he,Ae,Je,we,fe,gt,ln,yt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,he,Ae,Je,yt.width,yt.height,gt,yt.data):O.texSubImage2D(O.TEXTURE_2D,he,Ae,Je,we,fe,gt,ln,yt);ce.pixelStorei(O.UNPACK_ROW_LENGTH,vn),ce.pixelStorei(O.UNPACK_IMAGE_HEIGHT,lt),ce.pixelStorei(O.UNPACK_SKIP_PIXELS,Cs),ce.pixelStorei(O.UNPACK_SKIP_ROWS,cn),ce.pixelStorei(O.UNPACK_SKIP_IMAGES,ja),he===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),ce.unbindTexture()},this.initRenderTarget=function(E){Ue.get(E).__webglFramebuffer===void 0&&We.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?We.setTextureCube(E,0):E.isData3DTexture?We.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?We.setTexture2DArray(E,0):We.setTexture2D(E,0),ce.unbindTexture()},this.resetState=function(){k=0,B=0,$=null,ce.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};function mf(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<s.length;++u){let f=s[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<s.length;++h){let d=s[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=s[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=lg(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][h]);let p=lg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function lg(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let u=s[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Gt:u.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new nt(o,t,n),l=0;for(let c=0;c<s.length;++c){let u=s[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let v=u.getComponent(h,p);a.setComponent(h+f,p,v)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}var ob=new Float64Array(1),gE=new Int32Array(ob.buffer);function gf(s,e){if(e===Xh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Wr||e===da){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Wr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function cg(s){let e=new Map,t=new Map,n=s.clone();return ug(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ug(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)ug(s.children[n],e.children[n],t)}var qc=class extends Ti{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Kc(t,Ze.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kc(t,Ze.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zf(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ji.extractUrlBase(e);o=Ji.resolveURL(c,this.path)}else o=Ji.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ur(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mg){try{o[Ze.KHR_BINARY_GLTF]=new Of(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Ze.KHR_MATERIALS_UNLIT:o[f]=new Sf;break;case Ze.KHR_DRACO_MESH_COMPRESSION:o[f]=new Bf(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:o[f]=new kf;break;case Ze.KHR_MESH_QUANTIZATION:o[f]=new Hf;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function ab(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function It(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yf=class{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Qt);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Jo(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zo(u),c.distance=f;break;case"spot":c=new Yo(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Sf=class{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Mi}extendParams(e,t,n){let i=[];e.color=new ze(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(i)}},Mf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(r,r)}return Promise.all(i)}},wf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Tf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ef=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Af=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Rf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Cf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(r[0],r[1],r[2],Qt),Promise.all(i)}},Pf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(i)}},Lf=class{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Nf=class{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return It(this.parser,e,this.name)!==null?bn:null}extendMaterialParams(e,t){let n=It(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Df=class{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Uf=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ff=class{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Kc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,i.mode,i.filter),d})})}else return null}},zf=class{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),f=u.isGroup?u.children:[u],h=c[0].count,d=[];for(let p of f){let v=new Ee,m=new N,g=new Mn,_=new N(1,1,1),M=new ks(p.geometry,p.material,h);for(let S=0;S<h;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,S),l.SCALE&&_.fromBufferAttribute(l.SCALE,S),M.setMatrixAt(S,v.compose(m,g,_));let y=null;for(let S in l)if(S==="_COLOR_0"){let b=l[S];M.instanceColor=new fn(b.array,b.itemSize,b.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let x=M.geometry;y=new Pt,y.name=x.name;for(let w in x.attributes)y.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)y.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&y.setIndex(x.index),y.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)y.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(y.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(y.boundingSphere=x.boundingSphere.clone()),y.drawRange.start=x.drawRange.start,y.drawRange.count=x.drawRange.count,y.userData=Object.assign({},x.userData),M.geometry=y}let b=l[S];y.setAttribute(S,new fn(b.array,b.itemSize,b.normalized))}Ft.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},mg="glTF",va=12,hg={JSON:1313821514,BIN:5130562},Of=class{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,va),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-va,r=new DataView(e,va),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===hg.JSON){let c=new Uint8Array(e,va+o,a);this.content=n.decode(c)}else if(l===hg.BIN){let c=va+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let f=Vf[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=Vf[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=jr[h.componentType];c[f]=d.name,l[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(d){for(let p in d.attributes){let v=d.attributes[p],m=l[p];m!==void 0&&(v.normalized=m)}f(d)},a,c,Qt,h)})})}},kf=class{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Hf=class{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}},jc=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,f=(n-t)/u,h=f*f,d=h*f,p=e*c,v=p-c,m=-2*d+3*h,g=d-h,_=1-m,M=g-h+f;for(let y=0;y!==a;y++){let S=o[v+y+a],b=o[v+y+l]*u,x=o[p+y+a],w=o[p+y]*u;r[y]=_*S+M*b+m*x+g*w}return r}},lb=new Mn,Gf=class extends jc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return lb.fromArray(r).normalize().toArray(r),r}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fg={9728:$e,9729:pt,9984:Gr,9985:$l,9986:oa,9987:Pn},dg={33071:jn,33648:yr,10497:Fn},xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cb={CUBICSPLINE:void 0,LINEAR:zs,STEP:Fs},vf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ub(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Vs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:dn})),s.DefaultMaterial}function Ks(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hb(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let f=e[c];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],f=c[1],h=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function fb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function db(s){let e,t=s.extensions&&s.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_f(t.attributes):e=s.indices+":"+_f(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+_f(s.targets[n]);return e}function _f(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Wf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var mb=new Ee,Xf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ab,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Ko(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ur(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ks(r,a,i),Pi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ji.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=xf[i.type],a=jr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new nt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=xf[i.type],c=jr[i.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,h=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,v,m;if(d&&d!==f){let g=Math.floor(h/d),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,M=t.cache.get(_);M||(v=new c(a,g*d,i.count*d/u),M=new Cr(v,d/u),t.cache.add(_,M)),m=new Pr(M,l,h%d/u,p)}else a===null?v=new c(i.count*l):v=new c(a,h,i.count*l),m=new nt(v,l,p);if(i.sparse!==void 0){let g=xf.SCALAR,_=jr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,S=new _(o[1],M,i.sparse.count*g),b=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=S.length;x<w;x++){let R=S[x];if(m.setX(R,b[x*l]),l>=2&&m.setY(R,b[x*l+1]),l>=3&&m.setZ(R,b[x*l+2]),l>=4&&m.setW(R,b[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=fg[h.magFilter]||pt,u.minFilter=fg[h.minFilter]||Pn,u.wrapS=dg[h.wrapS]||Fn,u.wrapT=dg[h.wrapT]||Fn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$e&&u.minFilter!==pt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){let g=new Ht(m);g.needsUpdate=!0,d(g)}),t.load(Ji.resolveURL(h,r.path),v,void 0,p)})})}let f=u.then(function(h){return c===!0&&a.revokeObjectURL(l),Pi(h,o),h.userData.mimeType=o.mimeType||pb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Nr,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Lr,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Vs}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ze.KHR_MATERIALS_UNLIT]){let f=i[Ze.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new ze(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Qt),a.opacity=h[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Xt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mt);let u=r.alphaMode||vf.OPAQUE;if(u===vf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===vf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mi&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Mi&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mi){let f=r.emissiveFactor;a.emissive=new ze().setRGB(f[0],f[1],f[2],Qt)}return r.emissiveTexture!==void 0&&o!==Mi&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Pi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Ks(i,f,r),f})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return pg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=db(c),f=i[u];if(f)o.push(f.promise);else{let h;c.extensions&&c.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=pg(new Pt,c,t),c.mode===ei.TRIANGLE_STRIP?h=h.then(d=>gf(d,da)):c.mode===ei.TRIANGLE_FAN&&(h=h.then(d=>gf(d,Wr))),i[u]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?ub(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let v=u[d],m=o[d],g,_=c[d];if(m.mode===ei.TRIANGLES||m.mode===ei.TRIANGLE_STRIP||m.mode===ei.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,y=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new Fo(v,_):new zt(v,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ei.LINES)g=new Oo(v,_);else if(m.mode===ei.LINE_STRIP)g=new Hs(v,_);else if(m.mode===ei.LINE_LOOP)g=new Bo(v,_);else if(m.mode===ei.POINTS)g=new Gs(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&fb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Pi(g,r),m.extensions&&Ks(i,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Ks(i,f[0],r),f[0];let h=new ui;r.extensions&&Ks(i,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(On.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Zi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let f=o[c];if(f){a.push(f);let h=new Ee;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new zo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){let d=i.channels[f],p=i.samplers[d.sampler],v=d.target,m=v.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],v=f[3],m=f[4],g=[];for(let M=0,y=h.length;M<y;M++){let S=h[M],b=d[M],x=p[M],w=v[M],R=m[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let A=n._createAnimationTracks(S,b,x,w,R);if(A)for(let I=0;I<A.length;I++)g.push(A[I])}let _=new qo(r,void 0,g);return Pi(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],f=c[1],h=c[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,mb)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new N().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ir:c.length>1?u=new ui:c.length===1?u=c[0]:u=new Ft,u!==c[0])for(let f=0,h=c.length;f<h;f++)u.add(c[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Pi(u,r),r.extensions&&Ks(n,u,r),r.matrix!==void 0){let f=new Ee;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let f=i.associations.get(u);i.associations.set(u,{...f})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ui;n.name&&(r.name=i.createUniqueName(n.name)),Pi(r,n),n.extensions&&Ks(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,f=l.length;u<f;u++){let h=l[u];h.parent!==null?r.add(cg(h)):r.add(h)}let c=u=>{let f=new Map;for(let[h,d]of i.associations)(h instanceof An||h instanceof Ht)&&f.set(h,d);return u.traverse(h=>{let d=i.associations.get(h);d!=null&&f.set(h,d)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}vs[r.path]===vs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(vs[r.path]){case vs.weights:u=Ki;break;case vs.rotation:u=ji;break;case vs.translation:case vs.scale:u=fs;break;default:n.itemSize===1?u=Ki:u=fs;break}let f=i.interpolation!==void 0?cb[i.interpolation]:zs,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let v=new u(l[d]+"."+vs[r.path],t.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ji?Gf:jc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gb(s,e,t){let n=e.attributes,i=new ot;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let u=Wf(jr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,u=r.length;c<u;c++){let f=r[c];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let v=Wf(jr[h.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new tn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function pg(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Vf[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ye.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),Pi(s,e),gb(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?hb(s,e.targets,t):s})}var Yr=Math.pow(2,-24),_a=Symbol("SKIP_GENERATION"),Yc={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[_a]:!1};function vt(s,e,t){return t.min.x=e[s],t.min.y=e[s+1],t.min.z=e[s+2],t.max.x=e[s+3],t.max.y=e[s+4],t.max.z=e[s+5],t}function ya(s){let e=-1,t=-1/0;for(let n=0;n<3;n++){let i=s[n+3]-s[n];i>t&&(t=i,e=n)}return e}function qf(s,e,t){for(let n=0;n<3;n++){let i=e[s+2*n],r=e[s+2*n+1],o=i-r,a=i+r;o<t[n]&&(t[n]=o),a>t[n+3]&&(t[n+3]=a)}}function Zc(s){let e=s[3]-s[0],t=s[4]-s[1],n=s[5]-s[2];return 2*(e*t+t*n+n*e)}function st(s,e){return e[s+15]===65535}function dt(s,e){return e[s+6]}function mt(s,e){return e[s+14]}function ct(s){return s+8}function ut(s,e){let t=e[s+6];return s+t*8}function Zr(s,e){return e[s+7]}function Jc(s,e,t,n,i){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,f=1/0,h=1/0,d=1/0,p=-1/0,v=-1/0,m=-1/0,g=s.offset||0;for(let _=(e-g)*6,M=(e+t-g)*6;_<M;_+=6){let y=s[_+0],S=s[_+1],b=y-S,x=y+S;b<r&&(r=b),x>l&&(l=x),y<f&&(f=y),y>p&&(p=y);let w=s[_+2],R=s[_+3],A=w-R,I=w+R;A<o&&(o=A),I>c&&(c=I),w<h&&(h=w),w>v&&(v=w);let P=s[_+4],L=s[_+5],F=P-L,U=P+L;F<a&&(a=F),U>u&&(u=U),P<d&&(d=P),P>m&&(m=P)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,i[0]=f,i[1]=h,i[2]=d,i[3]=p,i[4]=v,i[5]=m}var Li=8,jf=8,Kf=new Int32Array(Li),Ii=new Float32Array(Li*6),Jr=new Float32Array(Li*6),di=new Float32Array(6),$c=new Float32Array(6),_s=new Int32Array(jf),xg=new Float32Array(jf*6);function _b(s,e,t,n){for(let i=0;i<3;i++){let r=e[s+2*i],o=e[s+2*i+1],a=r-o,l=r+o;a<t[n+i]&&(t[n+i]=a),l>t[n+i+3]&&(t[n+i+3]=l)}}function vg(s,e){let t=s[e+3]-s[e],n=s[e+4]-s[e+1],i=s[e+5]-s[e+2];return 2*(t*n+n*i+i*t)}function _g(s,e,t,n,i,r){let o=-1,a=0;if(r===0)o=ya(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(r===1)o=ya(s),o!==-1&&(a=yb(t,n,i,o));else if(r===2){let l=Zc(s),c=1.25*i,u=t.offset||0,f=(n-u)*6,h=(n+i-u)*6;for(let d=0;d<3;d++){let p=e[d],g=(e[d+3]-p)/Li;if(i<jf){for(let _=0;_<i;_++){let M=f+_*6,y=t[M+2*d],S=_;for(;S>0&&t[_s[S-1]+2*d]>y;)_s[S]=_s[S-1],S--;_s[S]=M}for(let _=0;_<3;_++)di[_]=1/0,di[_+3]=-1/0,$c[_]=1/0,$c[_+3]=-1/0;for(let _=i-1;_>=0;_--)qf(_s[_],t,$c),xg.set($c,_*6);for(let _=0;_<i-1;_++){qf(_s[_],t,di);let M=t[_s[_+1]+2*d];if(t[_s[_]+2*d]===M)continue;let y=_+1,S=i-y,b=Zc(di)/l,x=vg(xg,y*6)/l,w=1+1.25*(b*y+x*S);w<c&&(o=d,c=w,a=M)}}else{for(let y=0;y<Li;y++){Kf[y]=0;for(let S=0;S<3;S++)Ii[y*6+S]=1/0,Ii[y*6+S+3]=-1/0}for(let y=f;y<h;y+=6){let x=~~((t[y+2*d]-p)/g);x>=Li&&(x=Li-1),Kf[x]++,_b(y,t,Ii,x*6)}let _=(Li-1)*6;for(let y=0;y<6;y++)Jr[_+y]=Ii[_+y];for(let y=Li-2;y>=0;y--){let S=y*6,b=S+6;for(let x=0;x<3;x++)Jr[S+x]=Math.min(Ii[S+x],Jr[b+x]),Jr[S+x+3]=Math.max(Ii[S+x+3],Jr[b+x+3])}let M=0;for(let y=0;y<Li-1;y++){let S=y*6,b=Kf[y];if(b!==0)for(let I=0;I<3;I++)M===0?(di[I]=Ii[S+I],di[I+3]=Ii[S+I+3]):(di[I]=Math.min(di[I],Ii[S+I]),di[I+3]=Math.max(di[I+3],Ii[S+I+3]));M+=b;let x=0,w=0;M!==0&&(x=Zc(di)/l);let R=i-M;R!==0&&(w=vg(Jr,S+6)/l);let A=1+1.25*(x*M+w*R);A<c&&(o=d,c=A,a=p+g+y*g)}}}}else typeof r=="function"?{axis:o,pos:a}=r(s,e,t,n,i,t.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function yb(s,e,t,n){let i=0,r=s.offset;for(let o=e,a=e+t;o<a;o++)i+=s[(o-r)*6+n*2];return i/t}function yg(s,e,t,n,i,r){let o=n,a=n+i-1,l=r.pos,c=r.axis*2,u=t.offset||0;for(;;){for(;o<=a&&t[(o-u)*6+c]<l;)o++;for(;o<=a&&t[(a-u)*6+c]>=l;)a--;if(o<a){for(let f=0;f<e;f++){let h=s[o*e+f];s[o*e+f]=s[a*e+f],s[a*e+f]=h}for(let f=0;f<6;f++){let h=o-u,d=a-u,p=t[h*6+f];t[h*6+f]=t[d*6+f],t[d*6+f]=p}o++,a--}else return o}}var Sb=Math.pow(2,32),$r=new Float32Array(6),Qc=new Float32Array(6);function Mb(s,e,t,n,i,r){let{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:f,useSharedArrayBuffer:h=!1}=i,d=s.primitiveBuffer,p=s.primitiveBufferStride,v=h?SharedArrayBuffer:ArrayBuffer,m=new v(32*Math.max(1,2*Math.ceil(n)-1)),g=new Float32Array(m),_=new Uint32Array(m),M=new Uint16Array(m),y=0,S=!1;return Jc(e,t,n,$r,Qc),w(t,n,0),m.slice(0,y*32);function b(R){f&&f((R-r.offset)/r.count)}function x(R,A,I){let P=R*2;_[R+6]=A,M[P+14]=I,M[P+15]=65535,b(A+I)}function w(R,A,I){let P=y++,L=P*8;g.set($r,L),!S&&I>=o&&(S=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let F=A>c;if(A<=l&&!F||I>=o){x(L,R,A);return}let U=_g($r,Qc,e,R,A,u),k=U.axis===-1?-1:yg(d,p,e,R,A,U);if(U.axis===-1||k===R||k===R+A){if(!F){x(L,R,A);return}U.axis=Math.max(0,ya($r)),k=R+Math.max(1,Math.floor(A/2))}_[L+7]=U.axis;let B=k-R;Jc(e,R,B,$r,Qc),w(R,B,I+1);let $=y-P;if($>Sb)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");_[L+6]=$;let W=A-B;Jc(e,k,W,$r,Qc),w(k,W,I+1)}}function Sg(s,e){let t=s.getRootRanges(e.range),n=t[0],i=t[t.length-1],r={offset:n.offset,count:i.offset+i.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,s.computePrimitiveBounds(r.offset,r.count,o),s._roots=t.map(a=>Mb(s,o,a.offset,a.count,e,r))}var ys=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var Yf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Qe=new Yf;var Ss,eo,Qr=[],eu=new ys(()=>new ot);function Mg(s,e,t,n,i,r){Ss=eu.getPrimitive(),eo=eu.getPrimitive(),Qr.push(Ss,eo),Qe.setBuffer(s._roots[e]);let o=Zf(0,s.geometry,t,n,i,r);Qe.clearBuffer(),eu.releasePrimitive(Ss),eu.releasePrimitive(eo),Qr.pop(),Qr.pop();let a=Qr.length;return a>0&&(eo=Qr[a-1],Ss=Qr[a-2]),o}function Zf(s,e,t,n,i=null,r=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=Qe,u=s*2;if(st(u,l)){let h=dt(s,c),d=mt(u,l);return vt(s,a,Ss),n(h,d,!1,o,r+s/8,Ss)}else{let A=function(P){let{uint16Array:L,uint32Array:F}=Qe,U=P*2;for(;!st(U,L);)P=ct(P),U=P*2;return dt(P,F)},I=function(P){let{uint16Array:L,uint32Array:F}=Qe,U=P*2;for(;!st(U,L);)P=ut(P,F),U=P*2;return dt(P,F)+mt(U,L)},h=ct(s),d=ut(s,c),p=h,v=d,m,g,_,M;if(i&&(_=Ss,M=eo,vt(p,a,_),vt(v,a,M),m=i(_),g=i(M),g<m)){p=d,v=h;let P=m;m=g,g=P,_=M}_||(_=Ss,vt(p,a,_));let y=st(p*2,l),S=t(_,y,m,o+1,r+p/8),b;if(S===2){let P=A(p),F=I(p)-P;b=n(P,F,!0,o+1,r+p/8,_)}else b=S&&Zf(p,e,t,n,i,r,o+1);if(b)return!0;M=eo,vt(v,a,M);let x=st(v*2,l),w=t(M,x,g,o+1,r+v/8),R;if(w===2){let P=A(v),F=I(v)-P;R=n(P,F,!0,o+1,r+v/8,M)}else R=w&&Zf(v,e,t,n,i,r,o+1);return!!R}}var Sa=new Qe.constructor,tu=new Qe.constructor,Ms=new ys(()=>new ot),to=new ot,no=new ot,$f=new ot,Qf=new ot,ed=!1;function bg(s,e,t,n){if(ed)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");ed=!0;let i=s._roots,r=e._roots,o,a=0,l=0,c=new Ee().copy(t).invert();for(let u=0,f=i.length;u<f;u++){Sa.setBuffer(i[u]),l=0;let h=Ms.getPrimitive();vt(0,Sa.float32Array,h),h.applyMatrix4(c);for(let d=0,p=r.length;d<p&&(tu.setBuffer(r[d]),o=pi(0,0,t,c,n,a,l,0,0,h),tu.clearBuffer(),l+=r[d].byteLength/32,!o);d++);if(Ms.releasePrimitive(h),Sa.clearBuffer(),a+=i[u].byteLength/32,o)break}return ed=!1,o}function pi(s,e,t,n,i,r=0,o=0,a=0,l=0,c=null,u=!1){let f,h;u?(f=tu,h=Sa):(f=Sa,h=tu);let d=f.float32Array,p=f.uint32Array,v=f.uint16Array,m=h.float32Array,g=h.uint32Array,_=h.uint16Array,M=s*2,y=e*2,S=st(M,v),b=st(y,_),x=!1;if(b&&S)u?x=i(dt(e,g),mt(e*2,_),dt(s,p),mt(s*2,v),l,o+e/8,a,r+s/8):x=i(dt(s,p),mt(s*2,v),dt(e,g),mt(e*2,_),a,r+s/8,l,o+e/8);else if(b){let w=Ms.getPrimitive();vt(e,m,w),w.applyMatrix4(t);let R=ct(s),A=ut(s,p);vt(R,d,to),vt(A,d,no);let I=w.intersectsBox(to),P=w.intersectsBox(no);x=I&&pi(e,R,n,t,i,o,r,l,a+1,w,!u)||P&&pi(e,A,n,t,i,o,r,l,a+1,w,!u),Ms.releasePrimitive(w)}else{let w=ct(e),R=ut(e,g);vt(w,m,$f),vt(R,m,Qf);let A=c.intersectsBox($f),I=c.intersectsBox(Qf);if(A&&I)x=pi(s,w,t,n,i,r,o,a,l+1,c,u)||pi(s,R,t,n,i,r,o,a,l+1,c,u);else if(A)if(S)x=pi(s,w,t,n,i,r,o,a,l+1,c,u);else{let P=Ms.getPrimitive();P.copy($f).applyMatrix4(t);let L=ct(s),F=ut(s,p);vt(L,d,to),vt(F,d,no);let U=P.intersectsBox(to),k=P.intersectsBox(no);x=U&&pi(w,L,n,t,i,o,r,l,a+1,P,!u)||k&&pi(w,F,n,t,i,o,r,l,a+1,P,!u),Ms.releasePrimitive(P)}else if(I)if(S)x=pi(s,R,t,n,i,r,o,a,l+1,c,u);else{let P=Ms.getPrimitive();P.copy(Qf).applyMatrix4(t);let L=ct(s),F=ut(s,p);vt(L,d,to),vt(F,d,no);let U=P.intersectsBox(to),k=P.intersectsBox(no);x=U&&pi(R,L,n,t,i,o,r,l,a+1,P,!u)||k&&pi(R,F,n,t,i,o,r,l,a+1,P,!u),Ms.releasePrimitive(P)}}return x}var nu=new class{constructor(){let s=null,e=null,t=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=s=r._roots[o],this.uint16Array=t=new Uint16Array(s),this.uint32Array=e=new Uint32Array(s)},this.reset=()=>{this.root=null,this.buffer=s=null,this.uint16Array=t=null,this.uint32Array=e=null},this.getRangeStart=r=>{let o=r*2;for(;!st(o,t);)r=ct(r),o=r*2;return dt(r,e)},this.getRangeEnd=r=>{let o=r*2;for(;!st(o,t);)r=ut(r,e),o=r*2;return dt(r,e)+mt(o,t)};let i=(r,o,a)=>{let l=o*2,c=st(l,t);if(!r(a,c,o)&&!c){let f=ct(o),h=ut(o,e);i(r,f,a+1),i(r,h,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{i(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){let c=l*2,u=e[l+6],f=t[c+14];return r(o,a,new Float32Array(s,l*4,6),u,f)}else{let c=Zr(l,e);return r(o,a,new Float32Array(s,l*4,6),c)}})}}};var wg="0.10.1";var Tg=new ot,io=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=wg);var iu=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Yc,...e},Sg(this,e)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(e,t,n,i){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let f=e,h=e+t;f<h;f++){this.writePrimitiveBounds(f,io,0);let[d,p,v,m,g,_]=io;d<r&&(r=d),m>l&&(l=m),p<o&&(o=p),g>c&&(c=g),v<a&&(a=v),_>u&&(u=_)}return n[i+0]=r,n[i+1]=o,n[i+2]=a,n[i+3]=l,n[i+4]=c,n[i+5]=u,n}computePrimitiveBounds(e,t,n){let i=n.offset||0;for(let r=e,o=e+t;r<o;r++){this.writePrimitiveBounds(r,io,0);let[a,l,c,u,f,h]=io,d=(a+u)/2,p=(l+f)/2,v=(c+h)/2,m=(u-a)/2,g=(f-l)/2,_=(h-c)/2,M=(r-i)*6;n[M+0]=d,n[M+1]=m+(Math.abs(d)+m)*Yr,n[M+2]=p,n[M+3]=g+(Math.abs(p)+g)*Yr,n[M+4]=v,n[M+5]=_+(Math.abs(v)+_)*Yr}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(n=>n+e>=2**16)){let n=t.buffer.constructor;t=new Uint32Array(new n(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,i=t.length;n<i;n++)t[n]+=e}else{let n=this._roots;for(let i=0;i<n.length;i++){let r=n[i],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/32;for(let c=0;c<l;c++){let u=8*c,f=2*u;st(f,a)&&(o[u+6]+=e)}}}}traverse(e,t=0){nu.setBVH(this,t),nu.traverse(e),nu.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let i=e[t],r=new Uint32Array(i),o=new Uint16Array(i),a=new Float32Array(i),l=i.byteLength/32;for(let c=l-1;c>=0;c--){let u=c*8,f=u*2;if(st(f,o)){let d=dt(u,r),p=mt(f,o);this.writePrimitiveRangeBounds(d,p,io,0),a.set(io,u)}else{let d=ct(u),p=ut(u,r);for(let v=0;v<3;v++){let m=a[d+v],g=a[d+v+3],_=a[p+v],M=a[p+v+3];a[u+v]=m<_?m:_,a[u+v+3]=g>M?g:M}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{vt(0,new Float32Array(n),Tg),e.union(Tg)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:i,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=e;if(i&&r){let f=i;i=(h,d,p,v,m)=>f(h,d,p,v,m)?!0:a(h,d,this,r,p,v,o)}else i||(r?i=(f,h,d,p)=>a(f,h,this,r,d,p,o):i=(f,h,d)=>d);let l=!1,c=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let d=u[f];if(l=Mg(this,f,n,i,t,c),l)break;c+=d.byteLength/32}return l}bvhcast(e,t,n){let{intersectsRanges:i}=n;return bg(this,e,t,i)}};function Eg(){return typeof SharedArrayBuffer<"u"}function td(s){return s.index?s.index.count:s.attributes.position.count}function bs(s){return td(s)/3}function wb(s,e=ArrayBuffer){return s>65535?new Uint32Array(new e(4*s)):new Uint16Array(new e(2*s))}function Ag(s,e){if(!s.index){let t=s.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=wb(t,n);s.setIndex(new nt(i,1));for(let r=0;r<t;r++)i[r]=r}}function Tb(s,e,t){let n=td(s)/t,i=e||s.drawRange,r=i.start/t,o=(i.start+i.count)/t,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function Eb(s,e){return s.groups.map(t=>({offset:t.start/e,count:t.count/e}))}function nd(s,e,t){let n=Tb(s,e,t),i=Eb(s,t);if(!i.length)return[n];let r=[],o=n.offset,a=n.offset+n.count,l=td(s)/t,c=[];for(let h of i){let{offset:d,count:p}=h,v=d,m=isFinite(p)?p:l-d,g=d+m;v<a&&g>o&&(c.push({pos:Math.max(o,v),isStart:!0}),c.push({pos:Math.min(a,g),isStart:!1}))}c.sort((h,d)=>h.pos!==d.pos?h.pos-d.pos:h.type==="end"?-1:1);let u=0,f=null;for(let h of c){let d=h.pos;u!==0&&d!==f&&r.push({offset:f,count:d-f}),u+=h.isStart?1:-1,f=d}return r}function Ab(s,e){let t=s[s.length-1],n=t.offset+t.count>2**16,i=s.reduce((c,u)=>c+u.count,0),r=n?4:2,o=e?new SharedArrayBuffer(i*r):new ArrayBuffer(i*r),a=n?new Uint32Array(o):new Uint16Array(o),l=0;for(let c=0;c<s.length;c++){let{offset:u,count:f}=s[c];for(let h=0;h<f;h++)a[l+h]=u+h;l+=f}return a}var su=class extends iu{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(t.useSharedArrayBuffer&&!Eg())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Yc,...t},t[_a]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let i=nd(t,e.range,n),r=Ab(i,e.useSharedArrayBuffer);this._indirectBuffer=r}else Ag(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new ot))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:nd(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var kn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,i=-1/0;for(let r=0,o=e.length;r<o;r++){let l=e[r][t];n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}setFromPoints(e,t){let n=1/0,i=-1/0;for(let r=0,o=t.length;r<o;r++){let a=t[r],l=e.dot(a);n=l<n?l:n,i=l>i?l:i}this.min=n,this.max=i}isSeparated(e){return this.min>e.max||e.min>this.max}};kn.prototype.setFromBox=(function(){let s=new N;return function(t,n){let i=n.min,r=n.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){s.x=i.x*l+r.x*(1-l),s.y=i.y*c+r.y*(1-c),s.z=i.z*u+r.z*(1-u);let f=t.dot(s);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var Rb=(function(){let s=new N,e=new N,t=new N;return function(i,r,o){let a=i.start,l=s,c=r.start,u=e;t.subVectors(a,c),s.subVectors(i.end,i.start),e.subVectors(r.end,r.start);let f=t.dot(u),h=u.dot(l),d=u.dot(u),p=t.dot(l),m=l.dot(l)*d-h*h,g,_;m!==0?g=(f*h-p*d)/m:g=0,_=(f+g*h)/d,o.x=g,o.y=_}})(),Ma=(function(){let s=new Ie,e=new N,t=new N;return function(i,r,o,a){Rb(i,r,s);let l=s.x,c=s.y;if(l>=0&&l<=1&&c>=0&&c<=1){i.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=i.start:u=i.end;let f;c<0?f=r.start:f=r.end;let h=e,d=t;if(i.closestPointToPoint(f,!0,e),r.closestPointToPoint(u,!0,t),h.distanceToSquared(f)<=d.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(d);return}}}})(),Rg=(function(){let s=new N,e=new N,t=new yn,n=new wn;return function(r,o){let{radius:a,center:l}=r,{a:c,b:u,c:f}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a||(n.start=c,n.end=f,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a)||(n.start=u,n.end=f,n.closestPointToPoint(l,!0,s).distanceTo(l)<=a))return!0;let v=o.getPlane(t);if(Math.abs(v.distanceToPoint(l))<=a){let g=v.projectPoint(l,e);if(o.containsPoint(g))return!0}return!1}})();var Cb=["x","y","z"],Qi=1e-15,Cg=Qi*Qi;function ti(s){return Math.abs(s)<Qi}var rn=class extends zn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new N),this.satBounds=new Array(4).fill().map(()=>new kn),this.points=[this.a,this.b,this.c],this.plane=new yn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new wn,this.needsUpdate=!0}intersectsSphere(e){return Rg(e,this)}update(){let e=this.a,t=this.b,n=this.c,i=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,i);let c=r[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,i);let f=r[2],h=o[2];f.subVectors(t,n),h.setFromPoints(f,i);let d=r[3],p=o[3];d.subVectors(n,e),p.setFromPoints(d,i);let v=c.length(),m=f.length(),g=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,v<Qi?m<Qi||g<Qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):m<Qi?g<Qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<Qi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};rn.prototype.closestPointToSegment=(function(){let s=new N,e=new N,t=new wn;return function(i,r=null,o=null){this.needsUpdate&&this.update();let{start:a,end:l}=i,c=this.points,u,f=1/0,h=this.plane.distanceToPoint(a),d=this.plane.distanceToPoint(l);if(h*d<0&&this.plane.intersectLine(i,s)!==null&&this.containsPoint(s))return r&&r.copy(s),o&&o.copy(s),0;for(let p=0;p<3;p++){let v=(p+1)%3;t.start.copy(c[p]),t.end.copy(c[v]),Ma(t,i,s,e),u=s.distanceToSquared(e),u<f&&(f=u,r&&r.copy(s),o&&o.copy(e))}return this.closestPointToPoint(a,s),u=a.distanceToSquared(s),u<f&&(f=u,r&&r.copy(s),o&&o.copy(a)),this.closestPointToPoint(l,s),u=l.distanceToSquared(s),u<f&&(f=u,r&&r.copy(s),o&&o.copy(l)),Math.sqrt(f)}})();rn.prototype.intersectsTriangle=(function(){let s=new rn,e=new kn,t=new kn,n=new N,i=new N,r=new N,o=new N,a=new wn,l=new wn,c=new N,u=new Ie,f=new Ie;function h(M,y,S,b){let x=n;!M.isDegenerateIntoPoint&&!M.isDegenerateIntoSegment?x.copy(M.plane.normal):x.copy(y.plane.normal);let w=M.satBounds,R=M.satAxes;for(let P=1;P<4;P++){let L=w[P],F=R[P];if(e.setFromPoints(F,y.points),L.isSeparated(e)||(o.copy(x).cross(F),e.setFromPoints(o,M.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}let A=y.satBounds,I=y.satAxes;for(let P=1;P<4;P++){let L=A[P],F=I[P];if(e.setFromPoints(F,M.points),L.isSeparated(e)||(o.crossVectors(x,F),e.setFromPoints(o,M.points),t.setFromPoints(o,y.points),e.isSeparated(t)))return!1}return S&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),S.start.set(0,0,0),S.end.set(0,0,0)),!0}function d(M,y,S,b,x,w,R,A,I,P,L){let F=R/(R-A);P.x=b+(x-b)*F,L.start.subVectors(y,M).multiplyScalar(F).add(M),F=R/(R-I),P.y=b+(w-b)*F,L.end.subVectors(S,M).multiplyScalar(F).add(M)}function p(M,y,S,b,x,w,R,A,I,P,L){if(x>0)d(M.c,M.a,M.b,b,y,S,I,R,A,P,L);else if(w>0)d(M.b,M.a,M.c,S,y,b,A,R,I,P,L);else if(A*I>0||R!=0)d(M.a,M.b,M.c,y,S,b,R,A,I,P,L);else if(A!=0)d(M.b,M.a,M.c,S,y,b,A,R,I,P,L);else if(I!=0)d(M.c,M.a,M.b,b,y,S,I,R,A,P,L);else return!0;return!1}function v(M,y,S,b){let x=y.degenerateSegment,w=M.plane.distanceToPoint(x.start),R=M.plane.distanceToPoint(x.end);return ti(w)?ti(R)?h(M,y,S,b):(S&&(S.start.copy(x.start),S.end.copy(x.start)),M.containsPoint(x.start)):ti(R)?(S&&(S.start.copy(x.end),S.end.copy(x.end)),M.containsPoint(x.end)):M.plane.intersectLine(x,n)!=null?(S&&(S.start.copy(n),S.end.copy(n)),M.containsPoint(n)):!1}function m(M,y,S){let b=y.a;return ti(M.plane.distanceToPoint(b))&&M.containsPoint(b)?(S&&(S.start.copy(b),S.end.copy(b)),!0):!1}function g(M,y,S){let b=M.degenerateSegment,x=y.a;return b.closestPointToPoint(x,!0,n),x.distanceToSquared(n)<Cg?(S&&(S.start.copy(x),S.end.copy(x)),!0):!1}function _(M,y,S,b){if(M.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let x=M.degenerateSegment,w=y.degenerateSegment,R=i,A=r;x.delta(R),w.delta(A);let I=n.subVectors(w.start,x.start),P=R.x*A.y-R.y*A.x;if(ti(P))return!1;let L=(I.x*A.y-I.y*A.x)/P,F=-(R.x*I.y-R.y*I.x)/P;if(L<0||L>1||F<0||F>1)return!1;let U=x.start.z+R.z*L,k=w.start.z+A.z*F;return ti(U-k)?(S&&(S.start.copy(x.start).addScaledVector(R,L),S.end.copy(x.start).addScaledVector(R,L)),!0):!1}else return y.isDegenerateIntoPoint?g(M,y,S):v(y,M,S,b);else{if(M.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(M.a)<Cg?(S&&(S.start.copy(M.a),S.end.copy(M.a)),!0):!1:y.isDegenerateIntoSegment?g(y,M,S):m(y,M,S);if(y.isDegenerateIntoPoint)return m(M,y,S);if(y.isDegenerateIntoSegment)return v(M,y,S,b)}}return function(y,S=null,b=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(s.copy(y),s.update(),y=s);let x=_(this,y,S,b);if(x!==void 0)return x;let w=this.plane,R=y.plane,A=R.distanceToPoint(this.a),I=R.distanceToPoint(this.b),P=R.distanceToPoint(this.c);ti(A)&&(A=0),ti(I)&&(I=0),ti(P)&&(P=0);let L=A*I,F=A*P;if(L>0&&F>0)return!1;let U=w.distanceToPoint(y.a),k=w.distanceToPoint(y.b),B=w.distanceToPoint(y.c);ti(U)&&(U=0),ti(k)&&(k=0),ti(B)&&(B=0);let $=U*k,W=U*B;if($>0&&W>0)return!1;i.copy(w.normal),r.copy(R.normal);let Z=i.cross(r),se=0,pe=Math.abs(Z.x),Oe=Math.abs(Z.y);Oe>pe&&(pe=Oe,se=1),Math.abs(Z.z)>pe&&(se=2);let re=Cb[se],_e=this.a[re],Se=this.b[re],le=this.c[re],ke=y.a[re],_t=y.b[re],Pe=y.c[re];if(p(this,_e,Se,le,L,F,A,I,P,u,a))return h(this,y,S,b);if(p(y,ke,_t,Pe,$,W,U,k,B,f,l))return h(this,y,S,b);if(u.y<u.x){let Ne=u.y;u.y=u.x,u.x=Ne,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(f.y<f.x){let Ne=f.y;f.y=f.x,f.x=Ne,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<f.x||f.y<u.x?!1:(S&&(f.x>u.x?S.start.copy(l.start):S.start.copy(a.start),f.y<u.y?S.end.copy(l.end):S.end.copy(a.end)),!0)}})();rn.prototype.distanceToPoint=(function(){let s=new N;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();rn.prototype.distanceToTriangle=(function(){let s=new N,e=new N,t=["a","b","c"],n=new wn,i=new wn;return function(o,a=null,l=null){let c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let f=0;f<3;f++){let h,d=t[f],p=o[d];this.closestPointToPoint(p,s),h=p.distanceToSquared(s),h<u&&(u=h,a&&a.copy(s),l&&l.copy(p));let v=this[d];o.closestPointToPoint(v,s),h=v.distanceToSquared(s),h<u&&(u=h,a&&a.copy(v),l&&l.copy(s))}for(let f=0;f<3;f++){let h=t[f],d=t[(f+1)%3];n.set(this[h],this[d]);for(let p=0;p<3;p++){let v=t[p],m=t[(p+1)%3];i.set(o[v],o[m]),Ma(n,i,s,e);let g=s.distanceToSquared(e);g<u&&(u=g,a&&a.copy(s),l&&l.copy(e))}}return Math.sqrt(u)}})();var Dt=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new N,this.max=new N,this.matrix=new Ee,this.invMatrix=new Ee,this.points=new Array(8).fill().map(()=>new N),this.satAxes=new Array(3).fill().map(()=>new N),this.satBounds=new Array(3).fill().map(()=>new kn),this.alignedSatBounds=new Array(3).fill().map(()=>new kn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Dt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,i=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*c|2*u|4*f,d=i[h];d.x=c?n.x:t.x,d.y=u?n.y:t.y,d.z=f?n.z:t.z,d.applyMatrix4(e)}let r=this.satBounds,o=this.satAxes,a=i[0];for(let c=0;c<3;c++){let u=o[c],f=r[c],h=1<<c,d=i[h];u.subVectors(a,d),f.setFromPoints(u,i)}let l=this.alignedSatBounds;l[0].setFromPointsField(i,"x"),l[1].setFromPointsField(i,"y"),l[2].setFromPointsField(i,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Dt.prototype.intersectsBox=(function(){let s=new kn;return function(t){this.needsUpdate&&this.update();let n=t.min,i=t.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(s.min=n.x,s.max=i.x,a[0].isSeparated(s)||(s.min=n.y,s.max=i.y,a[1].isSeparated(s))||(s.min=n.z,s.max=i.z,a[2].isSeparated(s)))return!1;for(let l=0;l<3;l++){let c=o[l],u=r[l];if(s.setFromBox(c,t),u.isSeparated(s))return!1}return!0}})();Dt.prototype.intersectsTriangle=(function(){let s=new rn,e=new Array(3),t=new kn,n=new kn,i=new N;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(s.copy(o),s.update(),o=s);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let h=0;h<3;h++){let d=a[h],p=l[h];if(t.setFromPoints(p,e),d.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){let d=c[h],p=u[h];if(t.setFromPoints(p,f),d.isSeparated(t))return!1}for(let h=0;h<3;h++){let d=l[h];for(let p=0;p<4;p++){let v=u[p];if(i.crossVectors(d,v),t.setFromPoints(i,e),n.setFromPoints(i,f),t.isSeparated(n))return!1}}return!0}})();Dt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Dt.prototype.distanceToPoint=(function(){let s=new N;return function(t){return this.closestPointToPoint(t,s),t.distanceTo(s)}})();Dt.prototype.distanceToBox=(function(){let s=["x","y","z"],e=new Array(12).fill().map(()=>new wn),t=new Array(12).fill().map(()=>new wn),n=new N,i=new N;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(i),this.closestPointToPoint(i,n),o.clampPoint(n,i),l&&l.copy(n),c&&c.copy(i)),0;let u=a*a,f=o.min,h=o.max,d=this.points,p=1/0;for(let m=0;m<8;m++){let g=d[m];i.copy(g).clamp(f,h);let _=g.distanceToSquared(i);if(_<p&&(p=_,l&&l.copy(g),c&&c.copy(i),_<u))return Math.sqrt(_)}let v=0;for(let m=0;m<3;m++)for(let g=0;g<=1;g++)for(let _=0;_<=1;_++){let M=(m+1)%3,y=(m+2)%3,S=g<<M|_<<y,b=1<<m|g<<M|_<<y,x=d[S],w=d[b];e[v].set(x,w);let A=s[m],I=s[M],P=s[y],L=t[v],F=L.start,U=L.end;F[A]=f[A],F[I]=g?f[I]:h[I],F[P]=_?f[P]:h[P],U[A]=h[A],U[I]=g?f[I]:h[I],U[P]=_?f[P]:h[P],v++}for(let m=0;m<=1;m++)for(let g=0;g<=1;g++)for(let _=0;_<=1;_++){i.x=m?h.x:f.x,i.y=g?h.y:f.y,i.z=_?h.z:f.z,this.closestPointToPoint(i,n);let M=i.distanceToSquared(n);if(M<p&&(p=M,l&&l.copy(n),c&&c.copy(i),M<u))return Math.sqrt(M)}for(let m=0;m<12;m++){let g=e[m];for(let _=0;_<12;_++){let M=t[_];Ma(g,M,n,i);let y=n.distanceToSquared(i);if(y<p&&(p=y,l&&l.copy(n),c&&c.copy(i),y<u))return Math.sqrt(y)}}return Math.sqrt(p)}})();var id=class extends ys{constructor(){super(()=>new rn)}},Tn=new id;var ba=new N,sd=new N;function Pg(s,e,t={},n=0,i=1/0){let r=n*n,o=i*i,a=1/0,l=null;if(s.shapecast({boundsTraverseOrder:u=>(ba.copy(e).clamp(u.min,u.max),ba.distanceToSquared(e)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(e,ba);let h=e.distanceToSquared(ba);return h<a&&(sd.copy(ba),a=h,l=f),h<r}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(sd):t.point=sd.clone(),t.distance=c,t.faceIndex=l,t}var ru=parseInt("188")>=169,Pb=parseInt("188")<=161,js=new N,Ys=new N,Zs=new N,ou=new Ie,au=new Ie,lu=new Ie,Ig=new N,Lg=new N,Ng=new N,wa=new N;function Ib(s,e,t,n,i,r,o,a){let l;if(r===nn?l=s.intersectTriangle(n,t,e,!0,i):l=s.intersectTriangle(e,t,n,r!==Mt,i),l===null)return null;let c=s.origin.distanceTo(i);return c<o||c>a?null:{distance:c,point:i.clone()}}function Dg(s,e,t,n,i,r,o,a,l,c,u){js.fromBufferAttribute(e,r),Ys.fromBufferAttribute(e,o),Zs.fromBufferAttribute(e,a);let f=Ib(s,js,Ys,Zs,wa,l,c,u);if(f){if(n){ou.fromBufferAttribute(n,r),au.fromBufferAttribute(n,o),lu.fromBufferAttribute(n,a),f.uv=new Ie;let d=zn.getInterpolation(wa,js,Ys,Zs,ou,au,lu,f.uv);ru||(f.uv=d)}if(i){ou.fromBufferAttribute(i,r),au.fromBufferAttribute(i,o),lu.fromBufferAttribute(i,a),f.uv1=new Ie;let d=zn.getInterpolation(wa,js,Ys,Zs,ou,au,lu,f.uv1);ru||(f.uv1=d),Pb&&(f.uv2=f.uv1)}if(t){Ig.fromBufferAttribute(t,r),Lg.fromBufferAttribute(t,o),Ng.fromBufferAttribute(t,a),f.normal=new N;let d=zn.getInterpolation(wa,js,Ys,Zs,Ig,Lg,Ng,f.normal);f.normal.dot(s.direction)>0&&f.normal.multiplyScalar(-1),ru||(f.normal=d)}let h={a:r,b:o,c:a,normal:new N,materialIndex:0};if(zn.getNormal(js,Ys,Zs,h.normal),f.face=h,f.faceIndex=r,ru){let d=new N;zn.getBarycoord(wa,js,Ys,Zs,d),f.barycoord=d}}return f}function Ug(s){return s&&s.isMaterial?s.side:s}function so(s,e,t,n,i,r,o){let a=n*3,l=a+0,c=a+1,u=a+2,{index:f,groups:h}=s;s.index&&(l=f.getX(l),c=f.getX(c),u=f.getX(u));let{position:d,normal:p,uv:v,uv1:m}=s.attributes;if(Array.isArray(e)){let g=n*3;for(let _=0,M=h.length;_<M;_++){let{start:y,count:S,materialIndex:b}=h[_];if(g>=y&&g<y+S){let x=Ug(e[b]),w=Dg(t,d,p,v,m,l,c,u,x,r,o);if(w)if(w.faceIndex=n,w.face.materialIndex=b,i)i.push(w);else return w}}}else{let g=Ug(e),_=Dg(t,d,p,v,m,l,c,u,g,r,o);if(_)if(_.faceIndex=n,_.face.materialIndex=0,i)i.push(_);else return _}return null}function bt(s,e,t,n){let i=s.a,r=s.b,o=s.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),i.x=n.getX(a),i.y=n.getY(a),i.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function Fg(s,e,t,n,i,r,o,a){let{geometry:l,_indirectBuffer:c}=s;for(let u=n,f=n+i;u<f;u++)so(l,e,t,u,r,o,a)}function zg(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:l}=s,c=1/0,u=null;for(let f=n,h=n+i;f<h;f++){let d;d=so(a,e,t,f,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Og(s,e,t,n,i,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=s,f=e+s;u<f;u++){let h;if(h=u,bt(o,h*3,l,c),o.needsUpdate=!0,n(o,h,i,r))return!0}return!1}function Bg(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,l,c=0,u=s._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(h,d,p=!1){let v=h*2;if(st(v,a)){let m=dt(h,o),g=mt(v,a),_=1/0,M=1/0,y=1/0,S=-1/0,b=-1/0,x=-1/0;for(let w=3*m,R=3*(m+g);w<R;w++){let A=n[w],I=i.getX(A),P=i.getY(A),L=i.getZ(A);I<_&&(_=I),I>S&&(S=I),P<M&&(M=P),P>b&&(b=P),L<y&&(y=L),L>x&&(x=L)}return l[h+0]!==_||l[h+1]!==M||l[h+2]!==y||l[h+3]!==S||l[h+4]!==b||l[h+5]!==x?(l[h+0]=_,l[h+1]=M,l[h+2]=y,l[h+3]=S,l[h+4]=b,l[h+5]=x,!0):!1}else{let m=ct(h),g=ut(h,o),_=p,M=!1,y=!1;if(e){if(!_){let A=m/8+d/32,I=g/8+d/32;M=e.has(A),y=e.has(I),_=!M&&!y}}else M=!0,y=!0;let S=_||M,b=_||y,x=!1;S&&(x=f(m,d,_));let w=!1;b&&(w=f(g,d,_));let R=x||w;if(R)for(let A=0;A<3;A++){let I=m+A,P=g+A,L=l[I],F=l[I+3],U=l[P],k=l[P+3];l[h+A]=L<U?L:U,l[h+A+3]=F>k?F:k}return R}}}function gn(s,e,t,n,i){let r,o,a,l,c,u,f=1/t.direction.x,h=1/t.direction.y,d=1/t.direction.z,p=t.origin.x,v=t.origin.y,m=t.origin.z,g=e[s],_=e[s+3],M=e[s+1],y=e[s+3+1],S=e[s+2],b=e[s+3+2];return f>=0?(r=(g-p)*f,o=(_-p)*f):(r=(_-p)*f,o=(g-p)*f),h>=0?(a=(M-v)*h,l=(y-v)*h):(a=(y-v)*h,l=(M-v)*h),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),d>=0?(c=(S-m)*d,u=(b-m)*d):(c=(b-m)*d,u=(S-m)*d),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=i&&o>=n)}function kg(s,e,t,n,i,r,o,a){let{geometry:l,_indirectBuffer:c}=s;for(let u=n,f=n+i;u<f;u++){let h=c?c[u]:u;so(l,e,t,h,r,o,a)}}function Hg(s,e,t,n,i,r,o){let{geometry:a,_indirectBuffer:l}=s,c=1/0,u=null;for(let f=n,h=n+i;f<h;f++){let d;d=so(a,e,t,l?l[f]:f,null,r,o),d&&d.distance<c&&(u=d,c=d.distance)}return u}function Gg(s,e,t,n,i,r,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=s,f=e+s;u<f;u++){let h;if(h=t.resolveTriangleIndex(u),bt(o,h*3,l,c),o.needsUpdate=!0,n(o,h,i,r))return!0}return!1}function Vg(s,e,t,n,i,r,o){Qe.setBuffer(s._roots[e]),gn(0,Qe.float32Array,n,r,o)&&rd(0,s,t,n,i,r,o),Qe.clearBuffer()}function rd(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Qe,u=s*2;if(st(u,l)){let h=dt(s,c),d=mt(u,l);Fg(e,t,n,h,d,i,r,o)}else{let h=ct(s);gn(h,a,n,r,o)&&rd(h,e,t,n,i,r,o);let d=ut(s,c);gn(d,a,n,r,o)&&rd(d,e,t,n,i,r,o)}}var Lb=["x","y","z"];function Wg(s,e,t,n,i,r){Qe.setBuffer(s._roots[e]);let o=null;return gn(0,Qe.float32Array,n,i,r)&&(o=od(0,s,t,n,i,r)),Qe.clearBuffer(),o}function od(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Qe,c=s*2;if(st(c,a)){let f=dt(s,l),h=mt(c,a);return zg(e,t,n,f,h,i,r)}else{let f=Zr(s,l),h=Lb[f],p=n.direction[h]>=0,v,m;p?(v=ct(s),m=ut(s,l)):(v=ut(s,l),m=ct(s));let _=gn(v,o,n,i,r)?od(v,e,t,n,i,r):null;if(_){let S=_.point[h];if(p?S<=o[m+f]:S>=o[m+f+3])return _}let y=gn(m,o,n,i,r)?od(m,e,t,n,i,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var cu=new ot,ro=new rn,oo=new rn,Ta=new Ee,Xg=new Dt,uu=new Dt;function qg(s,e,t,n){Qe.setBuffer(s._roots[e]);let i=ad(0,s,t,n);return Qe.clearBuffer(),i}function ad(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Qe,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Xg.set(t.boundingBox.min,t.boundingBox.max,n),i=Xg),st(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,d=t.index,p=t.attributes.position,v=dt(s,a),m=mt(l,o);if(Ta.copy(n).invert(),t.boundsTree)return vt(s,r,uu),uu.matrix.copy(Ta),uu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>uu.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let M=v*3,y=(m+v)*3;M<y;M+=3)if(bt(oo,M,f,h),oo.needsUpdate=!0,_.intersectsTriangle(oo))return!0;return!1}});{let g=bs(t);for(let _=v*3,M=(m+v)*3;_<M;_+=3){bt(ro,_,f,h),ro.a.applyMatrix4(Ta),ro.b.applyMatrix4(Ta),ro.c.applyMatrix4(Ta),ro.needsUpdate=!0;for(let y=0,S=g*3;y<S;y+=3)if(bt(oo,y,d,p),oo.needsUpdate=!0,ro.intersectsTriangle(oo))return!0}}}else{let u=ct(s),f=ut(s,a);return vt(u,r,cu),!!(i.intersectsBox(cu)&&ad(u,e,t,n,i)||(vt(f,r,cu),i.intersectsBox(cu)&&ad(f,e,t,n,i)))}}var hu=new Ee,ld=new Dt,Ea=new Dt,Nb=new N,Db=new N,Ub=new N,Fb=new N;function Kg(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),ld.set(e.boundingBox.min,e.boundingBox.max,t),ld.needsUpdate=!0;let a=s.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=Tn.getPrimitive(),d=Tn.getPrimitive(),p=Nb,v=Db,m=null,g=null;i&&(m=Ub,g=Fb);let _=1/0,M=null,y=null;return hu.copy(t).invert(),Ea.matrix.copy(hu),s.shapecast({boundsTraverseOrder:S=>ld.distanceToBox(S),intersectsBounds:(S,b,x)=>x<_&&x<o?(b&&(Ea.min.copy(S.min),Ea.max.copy(S.max),Ea.needsUpdate=!0),!0):!1,intersectsRange:(S,b)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:w=>Ea.distanceToBox(w),intersectsBounds:(w,R,A)=>A<_&&A<o,intersectsRange:(w,R)=>{for(let A=w,I=w+R;A<I;A++){bt(d,3*A,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let P=S,L=S+b;P<L;P++){bt(h,3*P,c,l),h.needsUpdate=!0;let F=h.distanceToTriangle(d,p,m);if(F<_&&(v.copy(p),g&&g.copy(m),_=F,M=P,y=A),F<r)return!0}}}});{let x=bs(e);for(let w=0,R=x;w<R;w++){bt(d,3*w,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let A=S,I=S+b;A<I;A++){bt(h,3*A,c,l),h.needsUpdate=!0;let P=h.distanceToTriangle(d,p,m);if(P<_&&(v.copy(p),g&&g.copy(m),_=P,M=A,y=w),P<r)return!0}}}}}),Tn.releasePrimitive(h),Tn.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=_,n.faceIndex=M,i&&(i.point?i.point.copy(g):i.point=g.clone(),i.point.applyMatrix4(hu),v.applyMatrix4(hu),i.distance=v.sub(i.point).length(),i.faceIndex=y),n)}function jg(s,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=s.geometry,n=t.index?t.index.array:null,i=t.attributes.position,r,o,a,l,c=0,u=s._roots;for(let h=0,d=u.length;h<d;h++)r=u[h],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),f(0,c),c+=r.byteLength;function f(h,d,p=!1){let v=h*2;if(st(v,a)){let m=dt(h,o),g=mt(v,a),_=1/0,M=1/0,y=1/0,S=-1/0,b=-1/0,x=-1/0;for(let w=m,R=m+g;w<R;w++){let A=3*s.resolveTriangleIndex(w);for(let I=0;I<3;I++){let P=A+I;P=n?n[P]:P;let L=i.getX(P),F=i.getY(P),U=i.getZ(P);L<_&&(_=L),L>S&&(S=L),F<M&&(M=F),F>b&&(b=F),U<y&&(y=U),U>x&&(x=U)}}return l[h+0]!==_||l[h+1]!==M||l[h+2]!==y||l[h+3]!==S||l[h+4]!==b||l[h+5]!==x?(l[h+0]=_,l[h+1]=M,l[h+2]=y,l[h+3]=S,l[h+4]=b,l[h+5]=x,!0):!1}else{let m=ct(h),g=ut(h,o),_=p,M=!1,y=!1;if(e){if(!_){let A=m/8+d/32,I=g/8+d/32;M=e.has(A),y=e.has(I),_=!M&&!y}}else M=!0,y=!0;let S=_||M,b=_||y,x=!1;S&&(x=f(m,d,_));let w=!1;b&&(w=f(g,d,_));let R=x||w;if(R)for(let A=0;A<3;A++){let I=m+A,P=g+A,L=l[I],F=l[I+3],U=l[P],k=l[P+3];l[h+A]=L<U?L:U,l[h+A+3]=F>k?F:k}return R}}}function Yg(s,e,t,n,i,r,o){Qe.setBuffer(s._roots[e]),gn(0,Qe.float32Array,n,r,o)&&cd(0,s,t,n,i,r,o),Qe.clearBuffer()}function cd(s,e,t,n,i,r,o){let{float32Array:a,uint16Array:l,uint32Array:c}=Qe,u=s*2;if(st(u,l)){let h=dt(s,c),d=mt(u,l);kg(e,t,n,h,d,i,r,o)}else{let h=ct(s);gn(h,a,n,r,o)&&cd(h,e,t,n,i,r,o);let d=ut(s,c);gn(d,a,n,r,o)&&cd(d,e,t,n,i,r,o)}}var zb=["x","y","z"];function Zg(s,e,t,n,i,r){Qe.setBuffer(s._roots[e]);let o=null;return gn(0,Qe.float32Array,n,i,r)&&(o=ud(0,s,t,n,i,r)),Qe.clearBuffer(),o}function ud(s,e,t,n,i,r){let{float32Array:o,uint16Array:a,uint32Array:l}=Qe,c=s*2;if(st(c,a)){let f=dt(s,l),h=mt(c,a);return Hg(e,t,n,f,h,i,r)}else{let f=Zr(s,l),h=zb[f],p=n.direction[h]>=0,v,m;p?(v=ct(s),m=ut(s,l)):(v=ut(s,l),m=ct(s));let _=gn(v,o,n,i,r)?ud(v,e,t,n,i,r):null;if(_){let S=_.point[h];if(p?S<=o[m+f]:S>=o[m+f+3])return _}let y=gn(m,o,n,i,r)?ud(m,e,t,n,i,r):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var fu=new ot,ao=new rn,lo=new rn,Aa=new Ee,Jg=new Dt,du=new Dt;function $g(s,e,t,n){Qe.setBuffer(s._roots[e]);let i=hd(0,s,t,n);return Qe.clearBuffer(),i}function hd(s,e,t,n,i=null){let{float32Array:r,uint16Array:o,uint32Array:a}=Qe,l=s*2;if(i===null&&(t.boundingBox||t.computeBoundingBox(),Jg.set(t.boundingBox.min,t.boundingBox.max,n),i=Jg),st(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,d=t.index,p=t.attributes.position,v=dt(s,a),m=mt(l,o);if(Aa.copy(n).invert(),t.boundsTree)return vt(s,r,du),du.matrix.copy(Aa),du.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>du.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(n),_.b.applyMatrix4(n),_.c.applyMatrix4(n),_.needsUpdate=!0;for(let M=v,y=m+v;M<y;M++)if(bt(lo,3*e.resolveTriangleIndex(M),f,h),lo.needsUpdate=!0,_.intersectsTriangle(lo))return!0;return!1}});{let g=bs(t);for(let _=v,M=m+v;_<M;_++){let y=e.resolveTriangleIndex(_);bt(ao,3*y,f,h),ao.a.applyMatrix4(Aa),ao.b.applyMatrix4(Aa),ao.c.applyMatrix4(Aa),ao.needsUpdate=!0;for(let S=0,b=g*3;S<b;S+=3)if(bt(lo,S,d,p),lo.needsUpdate=!0,ao.intersectsTriangle(lo))return!0}}}else{let u=ct(s),f=ut(s,a);return vt(u,r,fu),!!(i.intersectsBox(fu)&&hd(u,e,t,n,i)||(vt(f,r,fu),i.intersectsBox(fu)&&hd(f,e,t,n,i)))}}var pu=new Ee,fd=new Dt,Ra=new Dt,Ob=new N,Bb=new N,kb=new N,Hb=new N;function Qg(s,e,t,n={},i={},r=0,o=1/0){e.boundingBox||e.computeBoundingBox(),fd.set(e.boundingBox.min,e.boundingBox.max,t),fd.needsUpdate=!0;let a=s.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=Tn.getPrimitive(),d=Tn.getPrimitive(),p=Ob,v=Bb,m=null,g=null;i&&(m=kb,g=Hb);let _=1/0,M=null,y=null;return pu.copy(t).invert(),Ra.matrix.copy(pu),s.shapecast({boundsTraverseOrder:S=>fd.distanceToBox(S),intersectsBounds:(S,b,x)=>x<_&&x<o?(b&&(Ra.min.copy(S.min),Ra.max.copy(S.max),Ra.needsUpdate=!0),!0):!1,intersectsRange:(S,b)=>{if(e.boundsTree){let x=e.boundsTree;return x.shapecast({boundsTraverseOrder:w=>Ra.distanceToBox(w),intersectsBounds:(w,R,A)=>A<_&&A<o,intersectsRange:(w,R)=>{for(let A=w,I=w+R;A<I;A++){let P=x.resolveTriangleIndex(A);bt(d,3*P,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let L=S,F=S+b;L<F;L++){let U=s.resolveTriangleIndex(L);bt(h,3*U,c,l),h.needsUpdate=!0;let k=h.distanceToTriangle(d,p,m);if(k<_&&(v.copy(p),g&&g.copy(m),_=k,M=L,y=A),k<r)return!0}}}})}else{let x=bs(e);for(let w=0,R=x;w<R;w++){bt(d,3*w,f,u),d.a.applyMatrix4(t),d.b.applyMatrix4(t),d.c.applyMatrix4(t),d.needsUpdate=!0;for(let A=S,I=S+b;A<I;A++){let P=s.resolveTriangleIndex(A);bt(h,3*P,c,l),h.needsUpdate=!0;let L=h.distanceToTriangle(d,p,m);if(L<_&&(v.copy(p),g&&g.copy(m),_=L,M=A,y=w),L<r)return!0}}}}}),Tn.releasePrimitive(h),Tn.releasePrimitive(d),_===1/0?null:(n.point?n.point.copy(v):n.point=v.clone(),n.distance=_,n.faceIndex=M,i&&(i.point?i.point.copy(g):i.point=g.clone(),i.point.applyMatrix4(pu),v.applyMatrix4(pu),i.distance=v.sub(i.point).length(),i.faceIndex=y),n)}function dd(s,e,t){return s===null?null:(s.point.applyMatrix4(e.matrixWorld),s.distance=s.point.distanceTo(t.ray.origin),s.object=e,s)}var mu=new Dt,gu=new Jn,e0=new N,t0=new Ee,n0=new N,pd=["getX","getY","getZ"],xu=class s extends su{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,i=e._roots,r=e._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(a.roots=i.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=i,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:i,roots:r,indirectBuffer:o}=e;e.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));let a=new s(t,{...n,[_a]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=t.getIndex();if(c===null){let u=new nt(e.index,1,!1);t.setIndex(u)}else c.array!==i&&(c.array.set(i),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){let f=c[u],h=new Uint32Array(f),d=new Uint16Array(f);for(let p=0,v=f.byteLength/32;p<v;p++){let m=8*p,g=2*m;st(g,d)||(h[m+6]=h[m+6]/8-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,c=(r?r[e]:e)*3,u=c+0,f=c+1,h=c+2;a&&(u=a[u],f=a[f],h=a[h]);for(let d=0;d<3;d++){let p=o[pd[d]](u),v=o[pd[d]](f),m=o[pd[d]](h),g=p;v<g&&(g=v),m<g&&(g=m);let _=p;v>_&&(_=v),m>_&&(_=m),t[n+d]=g,t[n+d+3]=_}return t}computePrimitiveBounds(e,t,n){let i=this.geometry,r=this._indirectBuffer,o=i.attributes.position,a=i.index?i.index.array:null,l=o.normalized;if(e<0||t+e-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let c=o.array,u=o.offset||0,f=3;o.isInterleavedBufferAttribute&&(f=o.data.stride);let h=["getX","getY","getZ"],d=n.offset;for(let p=e,v=e+t;p<v;p++){let g=(r?r[p]:p)*3,_=(p-d)*6,M=g+0,y=g+1,S=g+2;a&&(M=a[M],y=a[y],S=a[S]),l||(M=M*f+u,y=y*f+u,S=S*f+u);for(let b=0;b<3;b++){let x,w,R;l?(x=o[h[b]](M),w=o[h[b]](y),R=o[h[b]](S)):(x=c[M+b],w=c[y+b],R=c[S+b]);let A=x;w<A&&(A=w),R<A&&(A=R);let I=x;w>I&&(I=w),R>I&&(I=R);let P=(I-A)/2,L=b*2;n[_+L+0]=A+P,n[_+L+1]=P+(Math.abs(A)+P)*Yr}}return n}raycastObject3D(e,t,n=[]){let{material:i}=e;if(i===void 0)return;t0.copy(e.matrixWorld).invert(),gu.copy(t.ray).applyMatrix4(t0),n0.setFromMatrixScale(e.matrixWorld),e0.copy(gu.direction).multiply(n0);let r=e0.length(),o=t.near/r,a=t.far/r;if(t.firstHitOnly===!0){let l=this.raycastFirst(gu,i,o,a);l=dd(l,e,t),l&&n.push(l)}else{let l=this.raycast(gu,i,o,a);for(let c=0,u=l.length;c<u;c++){let f=dd(l[c],e,t);f&&n.push(f)}}return n}refit(e=null){return(this.indirect?jg:Bg)(this,e)}raycast(e,t=dn,n=0,i=1/0){let r=this._roots,o=[],a=this.indirect?Yg:Vg;for(let l=0,c=r.length;l<c;l++)a(this,l,t,e,o,n,i);return o}raycastFirst(e,t=dn,n=0,i=1/0){let r=this._roots,o=null,a=this.indirect?Zg:Wg;for(let l=0,c=r.length;l<c;l++){let u=a(this,l,t,e,n,i);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(e,t){let n=!1,i=this._roots,r=this.indirect?$g:qg;for(let o=0,a=i.length;o<a&&(n=r(this,o,e,t),!n);o++);return n}shapecast(e){let t=Tn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?Gg:Og});return Tn.releasePrimitive(t),n}bvhcast(e,t,n){let{intersectsRanges:i,intersectsTriangles:r}=n,o=Tn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=Tn.getPrimitive(),u=e.geometry.index,f=e.geometry.attributes.position;if(r){if(!(e instanceof s))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let h=(d,p,v,m,g,_,M,y)=>{for(let S=v,b=v+m;S<b;S++){let x=e.resolveTriangleIndex(S);bt(c,x*3,u,f),c.a.applyMatrix4(t),c.b.applyMatrix4(t),c.c.applyMatrix4(t),c.needsUpdate=!0;for(let w=d,R=d+p;w<R;w++){let A=this.resolveTriangleIndex(w);if(bt(o,A*3,a,l),o.needsUpdate=!0,r(o,c,A,x,g,_,M,y))return!0}}return!1};if(i){let d=i;i=function(p,v,m,g,_,M,y,S){return d(p,v,m,g,_,M,y,S)?!0:h(p,v,m,g,_,M,y,S)}}else i=h}return super.bvhcast(e,t,{intersectsRanges:i})}intersectsBox(e,t){return mu.set(e.min,e.max,t),mu.needsUpdate=!0,this.shapecast({intersectsBounds:n=>mu.intersectsBox(n),intersectsTriangle:n=>mu.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},i={},r=0,o=1/0){return(this.indirect?Qg:Kg)(this,e,t,n,i,r,o)}closestPointToPoint(e,t={},n=0,i=1/0){return Pg(this,e,t,n,i)}};var Ca=`uniform vec3 uEksp; uniform vec2 uWBp;
vec3 naEkran(vec3 k) { float d = log2(max(jasn(k), 1e-6)) - uWBp.x; return k * exp2(clamp(-d - 4., 0., 6.) * .35 * uWBp.y) * mix(uEksp, vec3(jasn(uEksp)), uWBp.y * smoothstep(1.2, 3.2, d)); }`,mi=`
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D; precision highp samplerCube; precision highp sampler2DShadow;
const float PI = 3.14159265;
uniform vec3 uSl, uSlE; uniform float uCzas, uKlatka, uMaks; uniform vec2 uRoz;
float ign(vec2 p) { p += 5.588238 * uKlatka; return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
float los(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 los2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float szum(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(los(i), los(i + vec2(1, 0)), f.x), mix(los(i + vec2(0, 1)), los(i + vec2(1, 1)), f.x), f.y); }
float szum5(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * szum(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
float jasn(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
float p5(float x) { x = clamp(x, 0., 1.); float q = x * x; return q * q * x; }
float azymut(vec3 d) { return abs(d.x) + abs(d.z) > 1e-6 ? atan(d.z, d.x) : 0.; }
vec3 jedn(vec3 v, vec3 z) { float l = dot(v, v); return l > 1e-26 ? v * inversesqrt(l) : z; }      // wektor jednostkowy; z: gdy v jest zerowy
vec3 pewny(vec3 k) { return any(equal(floatBitsToUint(k) & 0x7f800000u, uvec3(0x7f800000u))) ? vec3(0) : clamp(k, 0., uMaks); }      // bez NaN i niesko\u0144czono\u015Bci: jedna taka warto\u015B\u0107 rozla\u0142aby si\u0119 po odbiciach i po\u015Bwiacie
vec2 okta(vec3 n) { n /= abs(n.x) + abs(n.y) + abs(n.z); vec2 e = n.z >= 0. ? n.xy : (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.); return e * .5 + .5; }
vec3 zOkty(vec2 e) { e = e * 2. - 1.; vec3 n = vec3(e, 1. - abs(e.x) - abs(e.y)); float t = max(-n.z, 0.); n.xy += vec2(n.x >= 0. ? -t : t, n.y >= 0. ? -t : t); return normalize(n); }
`,vu=`
const float RZ = 6360., RA = 6460., MG = 1.6, BM = 3.996e-3 * MG, BME = 4.44e-3 * MG, E0 = 120.; const vec3 BR = vec3(5.802, 13.558, 33.1) * 1e-3, OZ = vec3(.650, 1.881, .085) * 1e-3;
void gestosc(float h, out vec3 sr, out float sm, out vec3 e) { float r = exp(-h / 8.), m = exp(-h / 1.2), o = max(0., 1. - abs(h - 25.) / 15.); sr = BR * r; sm = BM * m; e = sr + BME * m + OZ * o; }
float doGory(float r, float mu) { return -r * mu + sqrt(max(r * r * (mu * mu - 1.) + RA * RA, 0.)); }
bool wZiemie(float r, float mu) { return mu < 0. && r * r * (mu * mu - 1.) + RZ * RZ >= 0.; }
float doZiemi(float r, float mu) { return -r * mu - sqrt(max(r * r * (mu * mu - 1.) + RZ * RZ, 0.)); }
`,i0=`
in vec2 v; out vec4 wyj;
void main() { float q = v.x * 2. - 1., mu = sign(q) * q * q, r = RZ + v.y * v.y * 99.9; if (wZiemie(r, mu)) { wyj = vec4(0, 0, 0, 1); return; } float L = doGory(r, mu); vec3 s = vec3(0), a, e; float m; for (int i = 0; i < 40; i++) { float t = L * (float(i) + .5) / 40.; gestosc(max(sqrt(r * r + t * t + 2. * r * mu * t) - RZ, 0.), a, m, e); s += e * L / 40.; } wyj = vec4(exp(-s), 1); }
`,s0=`
uniform sampler2D uPrz, uWiel;
vec3 przepusc(float r, float mu) { return textureLod(uPrz, vec2(.5 + .5 * sign(mu) * sqrt(abs(mu)), sqrt(clamp((r - RZ) / 99.9, 0., 1.))), 0.).rgb; }
vec3 wielokrotne(float h, float mu) { return textureLod(uWiel, vec2(clamp((mu + .35) / 1.35, 0., 1.) * (31. / 32.) + .5 / 32., sqrt(clamp(h / 99., 0., 1.)) * (31. / 32.) + .5 / 32.), 0.).rgb; }
`,r0=`
in vec2 v; out vec4 wyj; uniform sampler2D uPrz;
vec3 przepusc(float r, float mu) { return textureLod(uPrz, vec2(.5 + .5 * sign(mu) * sqrt(abs(mu)), sqrt(clamp((r - RZ) / 99.9, 0., 1.))), 0.).rgb; }
void main() {
  vec2 q = clamp((v * 32. - .5) / 31., 0., 1.); float mus = q.x * 1.35 - .35, r = RZ + q.y * q.y * 99.; vec3 L2 = vec3(0), f = vec3(0), S = vec3(sqrt(max(1. - mus * mus, 0.)), mus, 0);
  for (int i = 0; i < 64; i++) {
    float ct = 1. - 2. * (float(i / 8) + .5) / 8., ph = 2. * PI * (float(i % 8) + .5) / 8., st = sqrt(1. - ct * ct); vec3 d = vec3(st * cos(ph), ct, st * sin(ph)), T = vec3(1), a, e; bool z = wZiemie(r, ct); float L = z ? doZiemi(r, ct) : doGory(r, ct), m, dt = L / 20.;
    for (int k = 0; k < 20; k++) { vec3 x = d * (L * (float(k) + .3) / 20.) + vec3(0, r, 0); float rr = length(x); gestosc(max(rr - RZ, 0.), a, m, e); vec3 s = a + m, w = (1. - exp(-e * dt)) / max(e, vec3(1e-9)); L2 += T * w * s * przepusc(rr, dot(x, S) / rr) / (4. * PI); f += T * w * s; T *= exp(-e * dt); }
    if (z) { float ms = dot(normalize(d * L + vec3(0, r, 0)), S); L2 += max(ms, 0.) * T * przepusc(RZ + .01, ms) * .3 / PI; }
  }
  wyj = vec4(L2 / 64. / (1. - f / 64.), 1);
}
`,Pa=`
vec2 nieboUV(vec3 d) { float el = asin(clamp(d.y, -1., 1.)), t = sqrt(abs(el) / (PI * .5)); return vec2(azymut(d) / (2. * PI), el >= 0. ? .25 + .75 * t : .25 - .25 * t); }
vec3 zNieba(vec2 u) { float t = u.y >= .25 ? (u.y - .25) / .75 : (.25 - u.y) / .25, el = t * t * PI * .5 * (u.y >= .25 ? 1. : -1.), a = u.x * 2. * PI; return vec3(cos(el) * cos(a), sin(el), cos(el) * sin(a)); }
`,o0=`
in vec2 v; out vec4 wyj; uniform float uZ; const float N = 64.;
vec3 h3(vec3 p, float o) { p = mod(p, o); vec3 q = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6))); return fract(sin(q) * 43758.5453); }
float worley(vec3 p, float o) { p *= o; vec3 i = floor(p), f = p - i; float d = 9.; for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) { vec3 g = vec3(x, y, z), r = g + h3(i + g, o) - f; d = min(d, dot(r, r)); } return 1. - sqrt(min(d, 1.)); }
float perlin(vec3 p, float o) { p *= o; vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6. - 15.) + 10.); float s = 0.; for (int k = 0; k < 8; k++) { vec3 c = vec3(k & 1, (k >> 1) & 1, k >> 2), g = h3(i + c, o) * 2. - 1.; vec3 w = mix(1. - u, u, c); s += w.x * w.y * w.z * dot(g, f - c); } return s; }
void main() { vec3 p = vec3(v, uZ); float f = perlin(p, 4.) + .5 * perlin(p, 8.) + .25 * perlin(p, 16.); float w = worley(p, 4.) * .625 + worley(p, 8.) * .25 + worley(p, 16.) * .125; f = clamp(f * .8 + .5, 0., 1.); float pw = mix(1., f, .5) * .0 + clamp((f - (1. - w)) / max(w, .001) * .6 + w * .4, 0., 1.); wyj = vec4(pw, w, worley(p, 8.) * .625 + worley(p, 16.) * .25 + worley(p, 32.) * .125, f); }
`,a0=`
in vec2 v; out vec4 wyj; uniform sampler3D uSz3; uniform float uChmury, uWiatr, uKroki; uniform vec3 uAmbN;
const float DOL = 1.5, GORA = 3.4;
float gestChm(vec3 p, float h, bool detal) {                             // h: 0 podstawa, 1 szczyt; p w km
  vec3 q = p + vec3(uWiatr, 0, uWiatr * .35); float zas = textureLod(uSz3, vec3(q.xz * .021, .37), 0.).a * .62 + textureLod(uSz3, vec3(q.xz * .058 + .4, .71), 0.).a * .38; zas = smoothstep(1. - uChmury, 1. - uChmury + .26, zas) * smoothstep(.992, .955, dot(normalize(p), uSl)); if (zas <= 0.) return 0.;
  float pr = smoothstep(0., .14, h) * smoothstep(1., .42 + .3 * zas, h), b = textureLod(uSz3, vec3(q.x, q.y * 1.15, q.z) * .19, 0.).r; float d = clamp((b * pr - (1. - zas * .92)) / max(zas * .92, .01), 0., 1.); if (d <= 0. || !detal) return d;
  float w = textureLod(uSz3, q.yxz * .83, 0.).b; return clamp((d - w * .34 * (1. - d)) / .8, 0., 1.);
}
float hg(float c, float g) { return (1. - g * g) / (4. * PI * pow(1. + g * g - 2. * g * c, 1.5)); }
void main() {
  vec3 D = zNieba(v), S = uSl; float r0 = RZ + .1; bool z = wZiemie(r0, D.y); float L = z ? doZiemi(r0, D.y) : doGory(r0, D.y), c = dot(D, S), pr = 3. / (16. * PI) * (1. + c * c), G = .8, pm = 3. / (8. * PI) * (1. - G * G) * (1. + c * c) / ((2. + G * G) * pow(1. + G * G - 2. * G * c, 1.5)); vec3 T = vec3(1), A = vec3(0), a, e; float m; const float n = 32.;
  if (z) L = min(L, 60.);
  for (float i = 0.; i < n; i++) { float t0 = i / n, t1 = (i + 1.) / n; t0 *= t0; t1 *= t1; float dt = L * (t1 - t0); vec3 x = D * (L * (t0 + t1) * .5) + vec3(0, r0, 0); float r = length(x), ms = dot(x, S) / r, h = clamp(r - RZ, 0., 99.9); gestosc(h, a, m, e); vec3 q = (a * pr + m * pm) * przepusc(r, ms) + (a + m) * wielokrotne(h, ms), w = (1. - exp(-e * dt)) / max(e, vec3(1e-9)); A += T * w * q; T *= exp(-e * dt); }
  A *= E0; vec3 kol = A; float prz = 1.;
  vec3 Eg = E0 * przepusc(RZ + 2., S.y), amb = uAmbN;                       // s\u0142o\u0144ce na wysoko\u015Bci chmur i \u015Bwiat\u0142o nieba
  if (D.y > .012) {
    float ta = (sqrt(r0 * D.y * r0 * D.y + 2. * r0 * DOL + DOL * DOL) - r0 * D.y), tb = (sqrt(r0 * D.y * r0 * D.y + 2. * r0 * GORA + GORA * GORA) - r0 * D.y);
    { // pierzaste, wysoko
      float tc = (sqrt(r0 * D.y * r0 * D.y + 2. * r0 * 8.5 + 72.) - r0 * D.y); vec2 q = (D * tc).xz * .035 + uWiatr * .012; float s = szum5(q * vec2(1.2, 3.4) + szum5(q * 1.7) * 1.6), k = smoothstep(.46, .86, s) * smoothstep(.02, .2, D.y) * .42 * smoothstep(.35, .62, szum(q * .8 + 3.)); vec3 W = Eg * (hg(c, .75) * 1.1 + .055) + amb * .30; kol = mix(kol, W * exp(-tc * .006) + A * (1. - exp(-tc * .006)), k);
      prz *= 1. - k * .6; }
    float kr = max(1., uKroki), dt = min(tb - ta, 9.) / kr, t = ta + dt * los(v * 917.3), Tc = 1.; vec3 C = vec3(0); float ph = mix(hg(c, .72), hg(c, -.18), .38);
    for (float i = 0.; i < kr; i++) {
      vec3 p = D * t; float h = (length(p + vec3(0, r0, 0)) - RZ - DOL) / (GORA - DOL), d = gestChm(p, h, true);
      if (d > .004) { float od = 0., k = .07; vec3 q = p; for (int j = 0; j < 5; j++) { q += S * k; float hh = (length(q + vec3(0, r0, 0)) - RZ - DOL) / (GORA - DOL); od += gestChm(q, hh, false) * k; k *= 1.75; } float sg = d * 26.; vec3 Ls = Eg * (exp(-od * 24.) * ph + exp(-od * 5.5) * .055 + exp(-od * 1.4) * .022) * (1. - .55 * exp(-sg * .3)) + amb * mix(.12, .30, clamp(h, 0., 1.)); float w = exp(-sg * dt); C += Tc * (1. - w) * Ls; Tc *= w; if (Tc < .01) break; }
      t += dt;
    }
    float wid = exp(-ta * .028) * smoothstep(.012, .07, D.y); kol = mix(kol, kol * Tc + C * wid + A * (1. - Tc) * (1. - wid), smoothstep(.012, .05, D.y)); prz *= mix(1., Tc, smoothstep(.012, .05, D.y));
  }
  if (D.y < 0.) { vec3 gr = vec3(.17, .185, .125) / PI * (amb * PI * .9 + Eg * .8 * max(S.y, 0.)); kol = mix(kol, gr, smoothstep(0., -.05, D.y) * .85); prz = 0.; }
  wyj = vec4(min(kol, vec3(900.)), prz);
}
`,_u=`
uniform sampler3D uS0, uS1; uniform sampler2D uPok, uWys; uniform vec3 uSW;
float odtw(vec3 R, vec3 n) { float l = length(R), q = .5 + .5 * dot(n, R) / max(l, 1e-5); l = min(l, .98); float p = 1. + 2. * l, a = (1. - l) / (1. + l); return a + (1. - a) * (p + 1.) * pow(max(q, 0.), p); }
float grunt(vec2 xz) { return textureLod(uWys, vec2((xz.x + 120.) / 240., (xz.y + 60.) / 120.), 0.).r; }
void sonda(vec3 P, vec3 N, float id, out vec3 barwa, out vec3 kier) {
  int i = int(id + .5); vec4 A = texelFetch(uPok, ivec2(0, i), 0), B = texelFetch(uPok, ivec2(1, i), 0), C = texelFetch(uPok, ivec2(2, i), 0), D = texelFetch(uPok, ivec2(3, i), 0); vec3 q = P + N * .14, l = vec3(q.x * A.w + q.z * B.w, q.y, -q.x * B.w + q.z * A.w), u = (l - A.xyz) * B.xyz * D.xyz;
  if (i == 0) { float h = q.y - grunt(q.xz); u.y = (h < 1.8 ? (h - .5) / 1.3 : h < 4. ? 1. + (h - 1.8) / 2.2 : h < 8. ? 2. + (h - 4.) / 4. : h < 13. ? 3. + (h - 8.) / 5. : 4. + (h - 13.) / 7.) + .5; }
  u = (clamp(u, vec3(.5), D.xyz - .5) + C.xyz) / uSW; barwa = textureLod(uS0, u, 0.).rgb; kier = textureLod(uS1, u, 0.).rgb;
}
vec3 wiatr(vec3 p) { float h = clamp((p.y - grunt(p.xz)) * .16, 0., 1.), a = uCzas * 1.3 + p.x * .23 + p.z * .17; return vec3(sin(a) + .5 * sin(a * 2.3 + p.y), .35 * sin(a * 3.1 + p.x * 2.), cos(a * .83) + .5 * sin(a * 2.9 + p.z)) * h * .035 + vec3(sin(uCzas * 5.1 + p.x * 9. + p.y * 5.), 0, cos(uCzas * 4.7 + p.z * 9.)) * .0045 * min(h * 4., 1.); }
`,Ia=`
uniform mat4 uCM0, uCM1; uniform vec4 uCR0, uCR1;                          // uCR: metry na ca\u0142\u0105 map\u0119 (x, y), zakres g\u0142\u0119bi w metrach, tekseli na bok
#if JAK >= 2
uniform sampler2D uC0, uC1;
float cien1(vec3 P) { vec3 s = (uCM0 * vec4(P, 1)).xyz; if (all(lessThan(abs(s.xy - .5), vec2(.495)))) return step(s.z - .0009, textureLod(uC0, s.xy, 0.).r); s = (uCM1 * vec4(P, 1)).xyz; if (any(greaterThan(abs(s.xy - .5), vec2(.499)))) return 1.; return step(s.z - .0012, textureLod(uC1, s.xy, 0.).r); }
// s: miejsce w mapie cieni, g: nachylenie powierzchni widziane od s\u0142o\u0144ca (xy) i zapas g\u0142\u0119bi na metr odsuni\u0119cia (z)
float miekki(sampler2D M, vec3 s, vec4 R, float j, float maks, vec3 g) {
  const int NB = JAK >= 3 ? 16 : 12, NP = JAK >= 3 ? 30 : 18; float tx = R.x / R.w, a = j * 2. * PI, h = fract(j * 5.618 + .31), d = 0., n = 0., q = 0., zn = 1e3, bm = .012 + tx * .9; vec2 k = 1. / R.xy;
  for (int i = 0; i < NB; i++) {                                            // \u015Brednia odleg\u0142o\u015B\u0107 zas\u0142ony; liczy si\u0119 ta, kt\xF3ra le\u017Cy w sto\u017Cku tarczy s\u0142o\u0144ca
    float f = (float(i) + h) / float(NB), b = a + float(i) * 2.39996, r = maks * f * f + .35 * tx; vec2 o = vec2(cos(b), sin(b)) * r; float z = (s.z - textureLod(M, s.xy + o * k, 0.).r) * R.z + dot(g.xy, o) - g.z * r - bm;
    if (z > 0.) { q++; if (z > .03) zn = min(zn, z); if (z * .0105 + 1.6 * tx > r) { d += z; n++; } }
  }
  if (n < .5) return 1.; if (q > float(NB) - .5) return 0.; float p = clamp(min(d / n * .0105, zn * .04), 1.1 * tx, maks), w = 0.;      // zn: tu\u017C za cienk\u0105 przeszkod\u0105 (drzwi) szeroki kr\u0105g pr\xF3bek si\u0119ga\u0142by na jej o\u015Bwietlon\u0105 stron\u0119
  for (int i = 0; i < NP; i++) { float r = sqrt((float(i) + h) / float(NP)) * p, b = a + float(i) * 2.39996; vec2 o = vec2(cos(b), sin(b)) * r; w += step((s.z - textureLod(M, s.xy + o * k, 0.).r) * R.z + dot(g.xy, o) - g.z * r, bm); }
  return w / float(NP);
}
vec3 nachylenie(mat4 C, vec4 R, vec3 N, float nl) {
#ifdef LISCIE
  return vec3(0, 0, min(sqrt(1. - nl * nl) / max(nl, .05), 1.5));           // li\u015Bcie maj\u0105 normalne ca\u0142ej k\u0119py, nie w\u0142asne
#else
  vec2 g = vec2(dot(N, vec3(C[0][0], C[1][0], C[2][0])) * R.x, dot(N, vec3(C[0][1], C[1][1], C[2][1])) * R.y) / max(nl, .08); return vec3(g * min(1., 6. / max(length(g), 1e-4)), .12);
#endif
}
float cien(vec3 P, vec3 N, float j) {
  float nl = clamp(dot(N, uSl), 0., 1.), sk = sqrt(1. - nl * nl); vec3 Q = P + N * (uCR0.x / uCR0.w) * (1.2 + 2.6 * sk); vec3 s = (uCM0 * vec4(Q, 1)).xyz; float b = max(abs(s.x - .5), abs(s.y - .5));
  if (b < .47 + .025 * j) return miekki(uC0, s, uCR0, j, .22, nachylenie(uCM0, uCR0, N, nl));
  Q = P + N * (uCR1.x / uCR1.w) * (1. + 2. * sk); s = (uCM1 * vec4(Q, 1)).xyz; if (any(greaterThan(abs(s.xy - .5), vec2(.498)))) return 1.; return miekki(uC1, s, uCR1, j, .45, nachylenie(uCM1, uCR1, N, nl));
}
#else
uniform sampler2DShadow uC0, uC1;
float cien1(vec3 P) { vec3 s = (uCM1 * vec4(P, 1)).xyz; if (any(greaterThan(abs(s.xy - .5), vec2(.499)))) return 1.; return textureLod(uC1, vec3(s.xy, s.z - .0012), 0.); }
float cien(vec3 P, vec3 N, float j) {
  float nl = clamp(dot(N, uSl), 0., 1.), sk = sqrt(1. - nl * nl); vec3 s = (uCM0 * vec4(P + N * (uCR0.x / uCR0.w) * (1.2 + 2.4 * sk), 1)).xyz; float w = 0.;
  if (max(abs(s.x - .5), abs(s.y - .5)) < .49) { vec2 k = .9 / vec2(uCR0.w); s.z -= .02 / uCR0.z; for (int i = 0; i < 4; i++) w += textureLod(uC0, vec3(s.xy + (vec2(i & 1, i >> 1) * 2. - 1.) * k, s.z), 0.); return w * .25; }
  s = (uCM1 * vec4(P + N * (uCR1.x / uCR1.w) * (1. + 2. * sk), 1)).xyz; if (any(greaterThan(abs(s.xy - .5), vec2(.498)))) return 1.; vec2 k = .8 / vec2(uCR1.w); s.z -= .05 / uCR1.z; for (int i = 0; i < 4; i++) w += textureLod(uC1, vec3(s.xy + (vec2(i & 1, i >> 1) * 2. - 1.) * k, s.z), 0.); return w * .25;
}
#endif
`,md=`
bool kora(vec2 u) { return u.y > .75 && u.x < .75; }
float listek(sampler2D m, float al, vec2 u, vec2 ux, vec2 uy, vec3 P, vec3 Px, vec3 Py, float luz) {      // > 0: wida\u0107; ux, uy, Px, Py: pochodne u i P na ekranie
  if (kora(u)) return 1.; vec2 r = vec2(textureSize(m, 0)), a = ux * r, b = uy * r; float lod = max(0., .5 * log2(max(max(dot(a, a), dot(b, b)), 1e-8)) - (JAK >= 2 ? 1.1 : 0.)); vec3 n = cross(Px, Py), v = cameraPosition - P; float k = abs(dot(n, v)) / max(length(n) * length(v), 1e-12), e = smoothstep(.03, .36, k); al *= 1. + min(lod, 4.) * .24;
#if JAK >= 2
  return min(al, e * 1.6) - mix(.42, .10 + .72 * ign(gl_FragCoord.xy), clamp(max(lod * .34, 1.15 - e), 0., 1.)) + luz;
#else
  return min(al, e * 2.4) - .42 + luz;
#endif
}
`,La=`
vec3 agx(vec3 c) {
  const mat3 A = mat3(.842479062, .0423282422, .0423756549, .0784335999, .878468636, .0784336, .0792237451, .0791661274, .879142973), B = mat3(1.19687900512, -.0528968517574, -.0529716355144, -.0980208811401, 1.15190312990, -.0980434501171, -.0990297440797, -.0989611768448, 1.15107367264);
  c = clamp((log2(max(A * c, vec3(1e-10))) + 12.47393) / 16.5, 0., 1.); vec3 x = c * c, y = x * x; c = 15.5 * y * x - 40.14 * y * c + 31.96 * y - 6.868 * x * c + .4298 * x + .1191 * c - .00232;
  float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.30)); l = pow(max(l, 0.), 1.30); c = l + (c - l) * 1.16; return pow(max(B * c, 0.), vec3(2.2));
}
vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 1e-6), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
`,l0=`
#if defined(ARCH) || defined(TEREN)
in vec2 uv1; out vec2 vL;
#else
out vec3 vE; out vec3 vEt; flat out float vLa;      // vLa: rodzaj lampy, 8 = na zewn\u0105trz
in vec4 aP;
#endif
#ifdef BARWA
in vec4 color; out vec3 vB;
#endif
#ifdef SLEPE
in vec4 aOk; flat out vec4 vOk;
#endif
invariant gl_Position; out vec3 vP, vN; out vec2 vU;
void main() {
  mat4 M = modelMatrix;
#ifdef USE_INSTANCING
  M = M * instanceMatrix;
#endif
  vec4 w = M * vec4(position, 1); vN = normalize(mat3(M) * normal); vU = uv;
#ifdef LISCIE
  w.xyz += wiatr(w.xyz);
#endif
  vP = w.xyz; gl_Position = projectionMatrix * (viewMatrix * w);
#if defined(ARCH) || defined(TEREN)
  vL = uv1;
#else
  float id = aP.x;
#ifdef USE_INSTANCING
  id = normal.z >= -.02 ? aP.x : aP.y;
#endif
  vec3 ba, ki; sonda(w.xyz, vN, id, ba, ki); vE = ba * odtw(ki, vN);
#if defined(OBUSTRONNE) || defined(MEBEL)
  vEt = ba * odtw(ki, -vN);
#else
  vEt = vec3(0);
#endif
#ifdef USE_INSTANCING
  vLa = id < .5 ? 8. : 0.;
#else
  vLa = aP.y < .5 && id < .5 ? 8. : aP.y;
#endif
#ifdef SZYBA
  // szyba: vE to \u015Bwiat\u0142o po stronie patrz\u0105cego, vEt po drugiej, ka\u017Cde z siatki sali, kt\xF3ra tam jest
#ifdef USE_INSTANCING
  float id2 = normal.z >= -.02 ? aP.y : aP.x;
#else
  float id2 = aP.y;
#endif
  bool tyl = dot(vN, cameraPosition - vP) < 0.; vec3 ns = tyl ? -vN : vN; float ia = tyl ? id2 : id, ib = tyl ? id : id2;
  sonda(vP, ns, ia, ba, ki); vE = ba * odtw(ki, ns); sonda(vP, -ns, ib, ba, ki); vEt = ba * odtw(ki, -ns); vLa = ia < .5 ? 8. : 0.;
#endif
#endif
#ifdef BARWA
  vB = color.rgb;
#endif
#ifdef SLEPE
  vOk = aOk;
#endif
}
`,c0=`
uniform sampler2D uNiebo; uniform samplerCube uKostka; uniform vec3 uKS, uKA, uKB; uniform vec4 uKO; uniform float uNieboL;      // uKO: obr\xF3t sali (cos, sin), si\u0142a odbi\u0107 sali, liczba poziom\xF3w kostki
vec3 tlo(vec3 d, float lod) {                                             // niebo z lini\u0105 drzew i zabudowy, dla odbi\u0107
  vec3 n = textureLod(uNiebo, nieboUV(d), lod).rgb; float a = azymut(d), w = .09 + .07 * szum(vec2(a * 5., 1.)) + .05 * szum(vec2(a * 17., 4.)), k = smoothstep(w + .02 + lod * .02, w - .02 - lod * .02, d.y); vec3 las = textureLod(uNiebo, vec2(.5, .8), uNieboL).rgb * vec3(.10, .13, .07) + uSlE * vec3(.010, .012, .005) * (1. - dot(d.xz, uSl.xz)) * .5; return mix(n, las, k * step(-.4, d.y));
}
// odbicie z obrazu sali, z poprawk\u0105 na jej wymiary; w = 1, gdy punkt le\u017Cy w tej sali
vec4 zSali(vec3 P, vec3 R, float lod, float zapas) {
  if (uKO.z < .004) return vec4(0); mat2 o = mat2(uKO.x, -uKO.y, uKO.y, uKO.x); vec3 p = P, r = R; p.xz = o * p.xz; r.xz = o * r.xz; if (any(lessThan(p, uKA - zapas)) || any(greaterThan(p, uKB + zapas))) return vec4(0); p = clamp(p, uKA + .01, uKB - .01);
  r += vec3(1e-5); vec3 f = max((uKB - p) / r, (uKA - p) / r); float d = max(min(min(f.x, f.y), f.z), 0.); vec3 c = uKS; c.xz = o * c.xz; vec3 k = p + r * d - c; k.xz = k.xz * o; return vec4(textureLod(uKostka, k, lod).rgb, uKO.z);
}
`,u0=`
#if JAK >= 2
uniform sampler2D uGl, uPrzed; uniform mat4 uVPp; uniform mat4 uPr; uniform float uSSR;
// odbicie z obrazu poprzedniej klatki: marsz promienia po g\u0142\u0119bi ekranu
vec4 zEkranu(vec3 P, vec3 R, float r, float j, float zas) {
  if (uSSR < .5) return vec4(0); vec3 a = (viewMatrix * vec4(P, 1)).xyz, d = mat3(viewMatrix) * R; const int N = JAK >= 3 ? 34 : 20; float t0 = .02, t = 0., q = pow(zas / .06, 1. / float(N)), k = .06 * mix(1., q, j); vec2 uv = vec2(0); bool ok = false; float tr = 0.;
  if (d.z > 0.) zas = max(min(zas, (-a.z - .08) / d.z), .02);
  for (int i = 0; i < N; i++) {
    t = min(k, zas); vec3 p = a + d * t; vec4 c = uPr * vec4(p, 1); uv = c.xy / c.w * .5 + .5; if (any(lessThan(uv, vec2(0))) || any(greaterThan(uv, vec2(1)))) break; float z = textureLod(uGl, uv, 0.).r, dz = -p.z - z;
    if (dz > 0.) { if (dz < .12 + (t - tr) * 1.6) { float lo = tr, hi = t; for (int b = 0; b < 5; b++) { float m = (lo + hi) * .5; p = a + d * m; c = uPr * vec4(p, 1); uv = c.xy / c.w * .5 + .5; if (-p.z - textureLod(uGl, uv, 0.).r > 0.) hi = m; else lo = m; } t = hi; ok = true; } if (ok) break; }
    tr = t; if (t >= zas) break; k *= q;
  }
  if (!ok) return vec4(0); vec4 c = uVPp * vec4(P + R * t, 1); vec2 u = c.xy / c.w * .5 + .5; vec2 e = smoothstep(vec2(0), vec2(.08), u) * smoothstep(vec2(1), vec2(.92), u); float w = e.x * e.y * smoothstep(zas, zas * .6, t) * smoothstep(-.02, .1, -d.z + .12); return vec4(min(textureLod(uPrzed, u, clamp(log2(1. + r * r * t * 90.), 0., 6.)).rgb, vec3(200.)), w);
}
#endif
`,gd=`
vec3 trawnik(vec2 p, vec2 odc, float sucho) {                             // odc: odcie\u0144 z ortofotomapy (czerwie\u0144, b\u0142\u0119kit)
  float a = szum(p * .11 + 3.), b = szum(p * .47 + 9.), c = szum(p * 2.1 + 5.), d = szum(p * 6.3); vec3 k = mix(vec3(.040, .070, .017), vec3(.082, .112, .031), clamp(a * .55 + b * .35 + c * .3 - .1, 0., 1.));
  k = mix(k, vec3(.165, .148, .070), clamp(smoothstep(.60, .92, b * .5 + c * .22 + a * .32 + d * .1) * .5 + sucho * (.35 + .5 * c), 0., .9)); k = mix(k, vec3(.034, .078, .022), smoothstep(.74, .80, szum(p * 1.1 + 40.)) * .55); return k * mix(vec3(1), vec3(odc.x, 1, odc.y), .7);
}
`,h0=`
layout(location = 0) out vec4 wyj; in vec3 vP, vN; in vec2 vU; uniform sampler2D map; uniform float uR, uRel, uMet, uWnetrze, uBar; uniform vec2 uLampy; uniform float uMokro; uniform vec4 uMat;
#if defined(ARCH) || defined(TEREN)
in vec2 vL; uniform sampler2D uLm; uniform vec2 uLmR;
#else
in vec3 vE, vEt; flat in float vLa;
#endif
#ifdef MEBEL
uniform sampler2D uMr, uEm;
#endif
#ifdef BARWA
in vec3 vB;
#endif
#if JAK >= 2
uniform sampler2D uAO;
#endif
#if JAK == 0
${Ca}
#endif
#if defined(ARCH) || defined(TEREN)
vec3 zMapy(vec2 u) {
#if JAK >= 2
  vec2 p = u * uLmR - .5, i = floor(p), f = p - i, f2 = f * f, f3 = f2 * f, w0 = f2 - .5 * (f3 + f), w1 = 1.5 * f3 - 2.5 * f2 + 1., w3 = .5 * (f3 - f2), w2 = 1. - w0 - w1 - w3; // sklejki B: g\u0142adsze przej\u015Bcia mi\u0119dzy tekselami
  w0 = (1. - f) * (1. - f) * (1. - f) / 6.; w1 = (4. - 6. * f2 + 3. * f3) / 6.; w3 = f3 / 6.; w2 = 1. - w0 - w1 - w3; vec2 g0 = w0 + w1, g1 = w2 + w3, h0 = (i - .5 + w1 / g0) / uLmR, h1 = (i + 1.5 + w3 / g1) / uLmR;
  return (textureLod(uLm, vec2(h0.x, h0.y), 0.).rgb * g0.x + textureLod(uLm, vec2(h1.x, h0.y), 0.).rgb * g1.x) * g0.y + (textureLod(uLm, vec2(h0.x, h1.y), 0.).rgb * g0.x + textureLod(uLm, vec2(h1.x, h1.y), 0.).rgb * g1.x) * g1.y;
#else
  return textureLod(uLm, u, 0.).rgb;
#endif
}
#endif
float ggx(float nh, float a) { a *= a; float d = nh * nh * (a - 1.) + 1.; return a / (PI * d * d); }
#if (defined(MEBEL) || defined(ARCH)) && JAK >= 1
uniform vec4 uStaw;                                                       // \u015Brodek tafli oczka i jej zasi\u0119g
float zalamania(vec2 p, float t) { const mat3 m = mat3(-2, -1, 2, 3, -2, 1, 1, 2, 2); vec3 a = vec3(p, t) * m * .5, b = a * m * .4, c = b * m * .3; return pow(min(min(length(.5 - fract(a)), length(.5 - fract(b))), length(.5 - fract(c))), 7.) * 25.; }
#endif
vec2 polaczenie(float r, float nv) { vec4 q = r * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a = min(q.x * q.x, exp2(-9.28 * nv)) * q.x + q.y; return vec2(-1.04, 1.04) * a + q.zw; }
void main() {
  vec2 dUx = dFdx(vU), dUy = dFdy(vU); vec3 dPx = dFdx(vP), dPy = dFdy(vP);      // pochodne tylko tutaj: po discard i w rozga\u0142\u0119zieniach s\u0105 nieokre\u015Blone i na cz\u0119\u015Bci kart daj\u0105 NaN
  vec3 V = cameraPosition - vP; float od = max(length(V), 1e-4); V /= od; vec3 N = jedn(vN, V), Ng = N; float j = ign(gl_FragCoord.xy);
#if defined(LISCIE) && JAK >= 2
  vec4 T = texture(map, vU, -1.1);                                        // wyg\u0142adzanie w czasie pozwala na ostrzejszy obraz li\u015Bci
#else
  vec4 T = texture(map, vU);
#endif
#ifdef LISCIE
#if JAK == 1
  float kr = listek(map, T.a, vU, dUx, dUy, vP, dPx, dPy, 0.); kr = clamp(kr / max(fwidth(kr), .02) + .5, 0., 1.); if (kr < .06) discard;
#else
  if (listek(map, T.a, vU, dUx, dUy, vP, dPx, dPy, .01) <= 0.) discard;
#endif
#endif
  vec3 alb = T.rgb; float r = uR, met = uMet, kal = 0.; vec3 E;
#ifdef TRAWNIKT
  { vec3 sr = max(textureLod(map, vU, 12.).rgb, .01); alb = trawnik(vP.xz, vB.rb, uMat.z) * mix(vec3(1), pow(T.rgb / sr, vec3(1.5)), .85) * mix(.84, .70, uMat.w * smoothstep(12., 3., od)); }
#elif defined(BARWA)
  alb *= vB;
#endif
#ifdef MEBEL
  vec3 mr = texture(uMr, vU).rgb; r = clamp(mr.g, .06, 1.); met = mr.b; bool lak = vLa > 7. && abs(met - .2) < .03 && r < .4, tka = abs(met - .1) < .03 && r > .8; if (tka) met = 0.; if (met < .15 && r > .29 && !lak) r = max(r, .72);      // blaty i malowane meble s\u0105 matowe
#if JAK >= 1
  if (vU.y < .75) {                                                       // drewno: s\u0142oje wzd\u0142u\u017C deski; w metrach, x wzd\u0142u\u017C, y w poprzek
    float ps = floor(vU.y * 10.6667); vec2 w = vec2(vU.x * 4., (vU.y * 10.6667 - ps) * .375); vec3 sr = textureLod(map, vec2(.5, (ps + .5) * .09375), 4.).rgb; w.y += .010 * szum(vec2(w.x * 1.3, w.y * 9. + ps)) + .003 * szum(vec2(w.x * 6., w.y * 30.)); float g = 1. / max(4. * length(abs(dUx) + abs(dUy)), 1e-5);
    w.y += .016 * szum(vec2(w.x * .45 + ps, w.y * 3.7)); float a = szum(vec2(w.x * .5, w.y * 21. + ps * 7.)) - .5, m = szum(vec2(w.x * .9 + 5., w.y * 74.)) - .5, b = szum(vec2(w.x * 2.2, w.y * 205.)) - .5, d = szum(vec2(w.x * 9., w.y * 620.)) - .5;      // od szerokich smug po pory
    float k = 1. + .13 * a + .24 * m * smoothstep(70., 170., g) + .24 * b * smoothstep(190., 420., g) + .20 * d * smoothstep(620., 1500., g); alb = pow(sr, vec3(mix(1.25, .8, clamp(k - .5, 0., 1.)))) * k; r = clamp(r - (k - 1.) * .12, .62, .9);
  } else
#endif
  if (vLa > 7. && abs(mr.g - .85) < .006 && alb.r > alb.b * 1.25) { vec2 h = vec2(dot(vP.xz, normalize(vec2(-vN.z, vN.x) + 1e-4)), vP.y); float k = .66 + .46 * szum(vec2(h.x * 95., h.y * 2.1)) + .24 * szum(vec2(h.x * 240., h.y * 7.)); k *= 1. - .45 * smoothstep(.80, .93, szum(vec2(h.x * 26., h.y * 9.))); alb *= mix(k, 1., smoothstep(7., 24., od)); }      // zwietrza\u0142e deski p\u0142otu
  if (mr.g > .90 && vN.y > .9 && jasn(alb) < .05 && alb.b > alb.r) { vec2 q = vP.xz * mat2(.963, -.27, .27, .963); float k = mix(smoothstep(.2, .5, abs(fract(q.x * 45.) - .5) * 2.), .62, smoothstep(.18, .5, 45. * (abs(dot(dPx.xz, vec2(.963, -.27))) + abs(dot(dPy.xz, vec2(.963, -.27)))))); alb *= mix(.55, 1.5, k) * (.75 + .5 * szum(vP.xz * 260.)); }      // wycieraczki: rowki i w\u0142\xF3kna
#endif
#if JAK >= 2 && (defined(ARCH) || defined(TEREN))
  if (uRel > 0. && od < 22.) {                                            // drobny relief z jasno\u015Bci tekstury: fugi, deski, ziarno tynku
    float h0 = jasn(alb), hx = jasn(textureGrad(map, vU + dUx, dUx, dUy).rgb) - h0, hy = jasn(textureGrad(map, vU + dUy, dUx, dUy).rgb) - h0; vec3 a = cross(dPy, N), b = cross(N, dPx); float de = dot(dPx, a), k = uRel * smoothstep(22., 8., od); vec3 g = sign(de) * (hx * a + hy * b) * k; N = jedn(abs(de) * N - g, Ng);
    if (dot(N, V) < .02) N = Ng;
  }
#endif
#ifdef TEREN
  if (uMokro > .004) {                                                    // po deszczu: ciemniejsza nawierzchnia i ka\u0142u\u017Ce w zag\u0142\u0119bieniach
    float f = szum5(vP.xz * .33 + 11.), g = szum(vP.xz * 2.3); float wy = clamp(jasn(T.rgb) / max(jasn(textureLod(map, vU, 12.).rgb), .01) - 1., -.5, .5); kal = smoothstep(.602, .650, f + g * .045 - wy * .055) * uMat.x * uMokro * smoothstep(.93, .99, Ng.y); float m = uMokro * (.55 + .45 * smoothstep(.35, .55, f)) * uMat.y; alb *= mix(1., .52, max(m, kal)); r = mix(r, .64, m * uMat.x); r = mix(r, .025, kal);
    vec2 fa = vP.xz * 9.; N = normalize(mix(N, vec3((szum(fa + uCzas * .7) - .5) * .012, 1, (szum(fa.yx - uCzas * .6) - .5) * .012), kal));
  }
#endif
#if defined(ARCH) || defined(TEREN)
  E = zMapy(vL);
#ifdef ARCH
  E *= gl_FrontFacing ? 1. : .25;
#endif
#else
  E = vE;
#ifndef LISCIE
  if (!gl_FrontFacing) { N = -N; Ng = N;
#ifdef OBUSTRONNE
    E = vEt;
#endif
  }
#endif
#endif
#ifdef MEBEL
  E = mix(vec3(jasn(E)), E, vLa > 7. ? 1. : .66);                         // paleta pochodzi ze zdj\u0119\u0107, wi\u0119c ma ju\u017C w sobie barw\u0119 \u015Bwiat\u0142a odbitego od \u015Bcian
  if (tka) E = E * .75 + vEt * mix(.18, .50, jasn(alb));                  // zas\u0142ony i \u017Caluzje prze\u015Bwituj\u0105
#else
  E = mix(vec3(jasn(E)), E, uBar);
#endif
  float ao = 1.;
#if JAK >= 2
  ao = textureLod(uAO, gl_FragCoord.xy / uRoz, 0.).r;
#endif
  vec3 aoK = max(vec3(ao), ((ao * (2.0404 * alb - .3324) - 4.7951 * alb + .6417) * ao + 2.7552 * alb + .6903) * ao); E *= aoK;
#if JAK >= 2 && defined(ARCH)
  if (r < .6 && Ng.y > .5) { float f = szum5(vP.xz * 2.6 + 7.); r *= .90 + .34 * f * f + .06 * szum(vP.xz * vec2(23., 5.)); }
#endif
#ifdef LISCIE
  bool ko = vU.y > .75 && vU.x < .5; alb = mix(vec3(jasn(alb)), alb, .88);
#if JAK >= 2
  if (!ko) { vec3 sr = textureLod(map, vU, 6.).rgb; alb = max(alb + (alb - sr * vB) * .45 * smoothstep(3., 12., od), alb * .35); vec2 ce = floor(vU * 46.); N = jedn(N + (vec3(los2(ce), los(ce.yx + 3.)) - .5) * 1.25 * smoothstep(4., 11., od) * smoothstep(75., 40., od), N); }      // z daleka ka\u017Cdy li\u015B\u0107 \u0142apie \u015Bwiat\u0142o troch\u0119 inaczej
  if (od < 45.) {
    vec2 dx = dUx * 1.6, dy = dUy * 1.6; float h0 = jasn(T.rgb), hx = jasn(textureGrad(map, vU + dx, dx, dy).rgb) - h0, hy = jasn(textureGrad(map, vU + dy, dx, dy).rgb) - h0; vec3 px = dPx * 1.6, py = dPy * 1.6, a = cross(py, N), b = cross(N, px); float de = dot(px, a), k = (ko ? .02 : .07) * smoothstep(45., 18., od); vec3 g = sign(de) * (hx * a + hy * b) * k; float lg = length(g), ld = abs(de) * 1.1; if (lg > ld) g *= ld / lg; N = jedn(abs(de) * N - g, N);
  }
#endif
#endif
  float nl = dot(N, uSl), ng = dot(Ng, uSl), c = 0.; vec3 kol, S = uSlE * mix(1., .62, uWnetrze);
#if defined(LISCIE)
  float pr = max(dot(-V, uSl), 0.); c = jasn(uSlE) > 0. ? cien(vP, Ng * sign(ng) * .6, j) : 0.;
  if (ko) kol = alb / PI * (E + S * c * max(nl, 0.));                      // kora
  else {                                                                  // li\u015Bcie stoj\u0105 pod r\xF3\u017Cnymi k\u0105tami: cz\u0119\u015B\u0107 \u015Bwiat\u0142a odbijaj\u0105, cz\u0119\u015B\u0107 przepuszczaj\u0105
    float gle = mix(1., vB.g, .45); alb /= mix(1., max(vB.g, .2), .35); vec3 prz = alb * vec3(1.18, 1.10, .42) * (.75 + .5 * T.g); E = mix(E, (vE + vEt) * .5, .35) * gle;
    kol = alb / PI * E * 1.06 + S * c / PI * (alb * (.20 + .62 * max(nl, 0.)) + prz * (.17 + .42 * max(-nl, 0.) + 1.15 * pow(pr, 7.)) * gle);
    vec3 H = jedn(V + uSl, V), Nl = jedn(N + (vec3(los2(floor(vU * 190.)), los(floor(vU.yx * 190.))) - .5) * 1.1, N); float sk = max(1. - abs(dot(N, V)), 0.); kol += S * c * max(dot(Nl, uSl), 0.) * ggx(max(dot(Nl, H), 0.), .22) * .010 + E / PI * .035 * sk * sk * sk;
  }
#elif defined(TKANINA)
  float kry = clamp(T.a * uMat.a, 0., .97), skos = 1. / max(abs(dot(N, V)), .16); c = jasn(uSlE) > 0. ? cien(vP + uSl * .06, Ng * sign(ng), j) : 0.; alb = uMat.rgb;      // im bardziej z ukosa, tym wi\u0119cej nitek po drodze
  kol = alb / PI * (E * .58 + (gl_FrontFacing ? vEt : vE) * .42) + S * c * alb / PI * (max(nl, 0.) * .52 + max(-nl, 0.) * mix(.46, .26, kry)) * (1. + pow(max(dot(-V, uSl), 0.), 8.) * 2.5); wyj.a = 1. - pow(1. - kry, skos);
#else
#ifdef MEBEL
  if (tka) c = jasn(uSlE) > 0. ? cien(vP + uSl * .1, vec3(0), j) : 0.; else   // zas\u0142ona: w\u0142asne fa\u0142dy jej nie zacieniaj\u0105
#endif
  if (ng > 0. && nl > 0. && jasn(uSlE) > 0.) c = cien(vP, Ng, j) * smoothstep(0., .05, ng);
  float nv = max(dot(N, V), .02); vec3 F0 = mix(vec3(.04), alb, met), dif = alb * (1. - met);
#ifdef TRAWNIKT
  { float pp = max(dot(-V, uSl), 0.); kol = dif / PI * E + S * c * dif / PI * (max(nl, 0.) * (.72 + .5 * (1. - nv) * (1. - nv)) + .10 + .75 * pow(pp, 4.)); }
#else
  kol = dif / PI * (E + S * max(nl, 0.) * c);
#ifdef MEBEL
  if (tka) kol += dif / PI * S * c * max(-nl, 0.) * mix(.20, .42, jasn(alb));  // s\u0142o\u0144ce prze\u015Bwituj\u0105ce przez tkanin\u0119
#endif
#endif
  if (c > 0. && nl > 0.) { vec3 H = jedn(V + uSl, N); float a = max(r * r, .012), nh = max(dot(N, H), 0.), vh = max(dot(V, H), 0.), k = a * .5, vis = .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)); vec3 F = F0 + (1. - F0) * p5(1. - vh); kol += min(S * nl * c * ggx(nh, a) * vis * F, vec3(400.)); }
#ifdef MEBEL
  { vec3 em = texture(uEm, vU).rgb; float s = jasn(em); if (s > .002) kol = vLa > .5 && vLa < 7. ? kol * .3 + em * vec3(1., .94, .85) * (vLa < 1.5 ? uLampy.x : uLampy.y) * 5.5 : kol + em * .42; }
#endif
#if JAK >= 1
#ifdef MEBEL
  const float PR = .3;                                                    // meble: odbijaj\u0105 tylko szk\u0142o, lustra, emalia i metal
#else
  const float PR = .62;
#endif
  if (r < PR || met > .3) {                                              // odbicia: ekran, potem obraz sali, na ko\u0144cu niebo albo \u015Brednie \u015Bwiat\u0142o otoczenia
    vec2 ab = polaczenie(r, nv); vec3 sp = F0 * ab.x + ab.y; vec3 R = reflect(-V, N); if (dot(R, Ng) < 0.) R = jedn(R - 1.02 * dot(R, Ng) * Ng, Ng);
    vec3 od0 = E / PI; vec4 q = zSali(vP, R, clamp(r * uKO.w * 1.25, 0., uKO.w), .3);
#ifdef MEBEL
    if (vLa > 7.) { od0 = tlo(R, r * uNieboL) * clamp(jasn(E) / max(jasn(textureLod(uNiebo, vec2(.5, .9), uNieboL).rgb) * PI * .55, 1e-4), 0., 1.); q.a = 0.; }
#endif
#ifdef TEREN
    od0 = tlo(R, r * uNieboL) * smoothstep(0., .5, jasn(E) / max(jasn(textureLod(uNiebo, vec2(.5, .9), uNieboL).rgb) * PI * .8, 1e-4)); q.a = 0.;
#endif
    od0 = mix(od0, q.rgb, q.a);
#if JAK >= 2
    if (r < .34) { vec4 e = zEkranu(vP + Ng * .004, R, r, j, uWnetrze > .5 ? 16. : 45.); od0 = mix(od0, e.rgb, e.a * smoothstep(.34, .24, r)); }
#endif
    kol += od0 * sp * mix(1., ao, .7);
  }
#ifdef MEBEL
  if (lak) {
    vec3 R = reflect(-V, N), o1 = tlo(R, 0.) * smoothstep(0., .4, jasn(E) / max(jasn(textureLod(uNiebo, vec2(.5, .9), uNieboL).rgb) * PI * .6, 1e-4)); float F = .045 + .955 * p5(1. - nv); if (R.y < 0.) o1 = mix(o1, E / PI * .25, smoothstep(0., -.15, R.y));
#if JAK >= 2
    { vec4 e = zEkranu(vP + Ng * .01, R, .04, j, 40.); o1 = mix(o1, e.rgb, e.a); }
#endif
    kol = kol * (1. - F) + o1 * F; vec3 H = jedn(V + uSl, N); kol += min(S * max(nl, 0.) * c * ggx(max(dot(N, H), 0.), .05) * F * .25, vec3(300.));
  }
#endif
#endif
#endif
#if (defined(MEBEL) || defined(ARCH)) && JAK >= 1
  if (uStaw.w > 0.) {                                                     // \u015Bwiat\u0142o za\u0142amane na falach: wyra\u017Ane na dnie, ledwie widoczne na \u015Bcianach i suficie nad wod\u0105
    vec3 q = vP - uStaw.xyz; float l = length(q.xz); if (l < 3.2) { float k = zalamania(vP.xz * 1.7 + q.y * vec2(.4, .7), uCzas * .35); if (q.y < 0. && l < uStaw.w) kol = kol * mix(vec3(1), vec3(.70, .86, .74), smoothstep(0., -.35, q.y)) * (.75 + 1.9 * k); else if (q.y > .1) kol += dif / PI * E * k * .22 * smoothstep(3.2, .8, l + max(q.y - 1., 0.) * .25); }
  }
#endif
#if JAK == 0
  kol = srgb(agx(naEkran(kol)));
#endif
#ifdef TKANINA
  wyj = vec4(pewny(kol) * wyj.a, wyj.a);
#elif defined(LISCIE) && JAK == 1
  wyj = vec4(pewny(kol), kr);
#else
  wyj = vec4(pewny(kol), 1);
#endif
}
`,f0=`
layout(location = 0) out vec4 wyj; in vec3 vP, vN; in vec2 vU; in vec3 vE, vEt; flat in float vLa; flat in vec4 vOk; uniform float uOkna; uniform vec2 uLampy;      // vU: metry od \u015Brodka i od do\u0142u szyby, vOk: p\xF3\u0142 szeroko\u015Bci, wysoko\u015B\u0107, dwie liczby losowe; uOkna: ile okien \u015Bwieci
#if JAK == 0
${Ca}
#endif
float ggx(float nh, float a) { a *= a; float d = nh * nh * (a - 1.) + 1.; return a / (PI * d * d); }
void main() {
  vec3 V = normalize(cameraPosition - vP), N = normalize(vN); float j = ign(gl_FragCoord.xy); if (dot(N, V) < 0.) { wyj = vec4(vEt * .1, 1); return; }
  vec3 T = normalize(cross(vec3(0, 1, 0), N)), D = -vec3(dot(V, T), V.y, -dot(V, N)), P = vec3(vU, 0), E = vE, S = uSlE; D.z = max(D.z, 1e-4); float W = vOk.x, H = vOk.y, c = jasn(uSlE) > 0. && dot(N, uSl) > 0. ? cien(vP + N * .06, N, j) : 0.; vec4 q = fract(vOk.zwzw * vec4(7.31, 5.17, 13.7, 11.9) + vec4(0, .37, .61, .13));
  vec3 a = vec3(-W - .35 - 1.1 * q.x, -.95, 0), b = vec3(W + .35 + 1.1 * q.y, H + .30, 3.6 + 1.6 * q.z), t3 = max((a - P) / D, (b - P) / D); float t = min(t3.x, min(t3.y, t3.z)); vec3 h = P + D * t, n = t == t3.z ? vec3(0, 0, -1) : t == t3.y ? vec3(0, -sign(D.y), 0) : vec3(-sign(D.x), 0, 0);
  vec3 sc = mix(mix(vec3(.72, .66, .50), vec3(.62, .68, .60), step(.4, q.w)), vec3(.70, .60, .55), step(.75, q.w)), k = n.y < -.5 ? vec3(.80) : n.y > .5 ? vec3(.30, .20, .12) : mix(sc, vec3(.80), smoothstep(H - .25, H - .2, h.y));       // pok\xF3j: \u015Bciany, sufit, pod\u0142oga
  if (n.z < -.5) { float x = h.x - mix(a.x + .8, b.x - .8, q.x); if (abs(x) < .45 && h.y < 1.12) k = vec3(.42, .25, .14) * (abs(x) > .40 ? 1.3 : 1.); else if (abs(x + (q.x > .5 ? 1.7 : -1.7)) < .8 && h.y < .95) k = vec3(.46, .32, .19); }
  else if (abs(n.x) > .5 && h.z > 1.1 + q.y && h.z < 3. + q.y && h.y < .9 + .3 * q.w) k = vec3(.50, .35, .20) * (.8 + .2 * step(.03, abs(fract(h.z * 1.6) - .5)));
  float pali = step(vOk.w, uOkna) * uLampy.y, oj = .030 + .17 * exp(-h.z * .62) * (n.y < -.5 ? .55 : n.y > .5 ? 1.5 : 1.); vec3 lz = vec3(0, b.y - .12, b.z * .5) - h; float l2 = dot(lz, lz), cl = max(dot(n, lz) / sqrt(l2), 0.); vec3 bl = mix(vec3(1., .70, .42), vec3(1., .90, .78), step(.45, q.y)); vec3 w = k / PI * (E * oj + bl * pali * (.16 * cl * 3. / (l2 + .5) + .055));
  if (c > 0.) { vec3 L = vec3(dot(uSl, T), uSl.y, dot(uSl, N)); vec2 o = (h + L * (h.z / L.z)).xy; float sl = max(dot(n, vec3(L.xy, -L.z)), 0.) * step(abs(o.x), W) * step(0., o.y) * step(o.y, H) * smoothstep(.02, .05, abs(o.x)); w += k / PI * S * c * sl * .62; }
  if (n.y < -.5) { float r = length(h.xz - vec2(0, b.z * .5)); w += bl * pali * 1.5 * smoothstep(.24, .20, r); }
  vec3 f = P + D * (.13 / D.z); float ro = q.z < .16 ? H * (.35 + .5 * q.w) : 0.;                                                            // rolety, firanki, zas\u0142ony
  { float zw = W * (.26 + .26 * q.y), fal = f.x * (24. + 10. * q.x) + 2.5 * szum(vec2(f.x * 6., vOk.z * 50.)), g = .5 + .5 * sin(fal); vec3 E2 = E * .34 + S * c * .30 * max(dot(N, uSl), 0.), L2 = bl * pali * .11;
    if (ro > 0. && f.y > H - ro) { w = vec3(.74, .69, .56) / PI * (E2 + L2 * .8); }
    else { if (q.w < .72 && abs(f.x) < W + .3) { float kr = clamp((.50 + .24 * g) * (.8 + .4 * szum(f.xy * vec2(60., 60.))), 0., .92); w = mix(w, vec3(.86, .86, .83) / PI * (E2 * (.75 + .4 * g) + L2 * 1.5), kr); }
      if (q.x > .42 && abs(f.x) > W - zw) { float g2 = .5 + .5 * sin(f.x * 46. + vOk.w * 40.); vec3 kz = q.z < .4 ? vec3(.50, .40, .26) : q.z < .6 ? vec3(.36, .12, .12) : q.z < .8 ? vec3(.20, .28, .40) : vec3(.28, .36, .20); w = kz / PI * (E2 * (.55 + .6 * g2) + L2 * (.5 + .5 * g2)); } } }
  vec3 Ng = N; N = normalize(N + T * (vOk.z - .5) * .016 + vec3(0, (vOk.w - .5) * .012, 0) + (vec3(szum(vP.xy * 2.3), szum(vP.yz * 2.3), szum(vP.zx * 2.3)) - .5) * .010);
  float nv = max(dot(N, V), 1e-3), F = min(1., (.02 + .98 * p5(1. - nv)) * 1.9 + .045); vec3 R = reflect(-V, N), od = tlo(R, .6);
#if JAK >= 2
  { vec4 e = zEkranu(vP + Ng * .03, R, .06, j, 40.); od = mix(od, e.rgb, e.a); }
#endif
  vec3 Hh = jedn(V + uSl, N), kol = w * .80 * (1. - F) + od * F + min(S * c * max(dot(N, uSl), 0.) * ggx(max(dot(N, Hh), 0.), .035) * .08, vec3(260.));
#if JAK == 0
  kol = srgb(agx(naEkran(kol)));
#endif
  wyj = vec4(pewny(kol), 1);
}
`,yu=`
layout(location = 0) out vec4 wyj; in vec3 vP, vN; in vec2 vU; in vec3 vE, vEt; flat in float vLa; uniform float uWnetrze; uniform vec4 uMat;
#ifdef SIATKA
uniform sampler2D map;
#endif
#if JAK == 0
${Ca}
#endif
float ggx(float nh, float a) { a *= a; float d = nh * nh * (a - 1.) + 1.; return a / (PI * d * d); }
void main() {
  vec3 V = normalize(cameraPosition - vP), N = normalize(vN); float j = ign(gl_FragCoord.xy); if (dot(N, V) < 0.) N = -N; vec3 kol = vec3(0); float a = 0.;
#ifdef SIATKA
  vec4 T = texture(map, vU); a = T.a; kol = T.rgb * (vE / PI + uSlE / PI * .35 * cien(vP, vec3(0, 1, 0), j)) * a;
#else
  float nv = max(dot(N, V), 1e-3);
#ifdef WODA
  { vec2 p = vP.xz * 7.; float t = uCzas * .55; vec2 g = vec2(szum(p + t) - szum(p + vec2(.35, 0) + t), szum(p.yx - t * 1.2) - szum(p.yx + vec2(.35, 0) - t * 1.2)) + .5 * vec2(szum(p * 2.7 - t) - szum(p * 2.7 + vec2(.35, 0) - t), szum(p.yx * 2.9 + t) - szum(p.yx * 2.9 + vec2(.35, 0) + t)); N = normalize(N + vec3(g.x, 0, g.y) * .11); nv = max(dot(N, V), 1e-3); }
#endif
  float F = .02 + .98 * p5(1. - nv); vec3 R = reflect(-V, N);
#ifndef WODA
  F = min(1., F * 1.9 + .035); N = normalize(N + (vec3(szum(vP.xy * 3.), szum(vP.yz * 3.), szum(vP.zx * 3.)) - .5) * .006); R = reflect(-V, N);
#endif
  float c = jasn(uSlE) > 0. && dot(N, uSl) > 0. ? cien(vP + N * .05, N, j) : 0.; vec4 q = zSali(vP + R * .08, R, 1., .75); vec3 H = jedn(V + uSl, N);
#ifdef WODA
  vec3 od = mix(vE / PI, q.rgb, q.a);                                     // oczko le\u017Cy pod dachem: odbija sal\u0119, nie niebo
#else
  vec3 od = vLa > 7. ? tlo(R, 1.2) : mix(vE / PI, q.rgb, q.a * uWnetrze);      // od \u015Brodka odbija sal\u0119, z zewn\u0105trz niebo
#endif
#if JAK >= 2
  { vec4 e = zEkranu(vP + N * .02, R, .06, j, 40.); od = mix(od, e.rgb, e.a); }
#endif
  kol = od * F + min(uSlE * c * max(dot(N, uSl), 0.) * ggx(max(dot(N, H), 0.), .035) * .08, vec3(260.)); a = F;
#ifdef WODA
  float glb = .10 + .30 * (1. - nv); kol += vec3(.020, .040, .026) * (vE + uSlE * c * .4) / PI * glb; a = clamp(F + glb, 0., 1.);
#else
  float brud = .012 + .03 * smoothstep(.45, .8, szum5(vP.xy * 1.7 + vP.zz * 1.3)); kol += brud * (vE * .5 + vEt * .5 + uSlE * .4 * c) / PI; a = clamp(F + brud + uMat.a, 0., 1.);
#endif
#endif
#if JAK == 0
  kol = srgb(agx(naEkran(kol / max(a, .001)))) * a;
#endif
  wyj = vec4(pewny(kol), a);
}
`,d0=`
invariant gl_Position; out vec2 vU; out vec3 vN; out vec3 vP;
void main() {
  mat4 M = modelMatrix;
#ifdef USE_INSTANCING
  M = M * instanceMatrix;
#endif
  vec4 w = M * vec4(position, 1); vN = normalize(mat3(M) * normal); vU = uv;
#if defined(LISCIE) && !defined(CIENIE)
  w.xyz += wiatr(w.xyz);
#endif
  vP = w.xyz; gl_Position = projectionMatrix * (viewMatrix * w);
}
`,p0=`
in vec2 vU; in vec3 vN, vP; layout(location = 0) out vec4 wyj; uniform sampler2D map;
void main() {
#ifdef LISCIE
#ifdef CIENIE
  if (texture(map, vU).a < .40) discard;
#else
  float al = texture(map, vU, -1.1).a;
  if (listek(map, al, vU, dFdx(vU), dFdy(vU), vP, dFdx(vP), dFdy(vP), 0.) <= 0.) discard;
#endif
#endif
#ifdef TKANINA
  if (los(floor(gl_FragCoord.xy)) > texture(map, vU).a * 1.15) discard;
#endif
#ifdef SIATKA
  if (texture(map, vU).a < .35) discard;
#endif
#ifndef CIENIE
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; wyj = vec4(okta(n), 0, 1);
#else
  wyj = vec4(1);
#endif
}
`,xd="out vec2 v; void main() { v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 1, 1); }",m0=`
in vec2 v; layout(location = 0) out vec4 wyj; uniform mat4 uVPo; uniform sampler2D uNiebo; uniform vec3 uTarcza, uKsiezyc; uniform float uNoc;
#if JAK == 0
${Ca}
#endif
void main() {
  vec4 q = uVPo * vec4(v * 2. - 1., 1, 1); vec3 d = normalize(q.xyz / q.w - cameraPosition); vec4 n = textureLod(uNiebo, nieboUV(d), 0.); vec3 k = n.rgb; float zas = 0.;
  float a = acos(clamp(dot(d, uSl), -1., 1.)); if (uNoc < .5) k += uTarcza * n.a * (smoothstep(.0060, .0048, a) * smoothstep(.12, .5, n.a) + .0016 * exp(-a * 34.) + .0004 * exp(-a * 8.));
  k = okolica(d, k, cameraPosition.y + 1.2, zas);
#if JAK < 2
  k += vec3(.62, .52, .92) * .0011 * uNoc;                                // po\u015Bwiata nieba; na wy\u017Cszych poziomach daje j\u0105 mg\u0142a
#endif
  if (uNoc > .001) {                                                      // gwiazdy i ksi\u0119\u017Cyc
    vec2 g = nieboUV(d) * vec2(900., 420.), i = floor(g), f = fract(g) - .5; vec2 h = los2(i); float s = step(.985, h.x) * smoothstep(.32, .0, length(f - (los2(i + 7.) - .5) * .5)) * (.4 + 1.6 * h.y * h.y) * (.8 + .2 * sin(uCzas * (2. + 5. * h.y) + h.x * 90.)); k += vec3(.8, .9, 1.) * s * .0032 * n.a * uNoc * smoothstep(0., .25, d.y) * (1. - zas); k += vec3(1., .62, .34) * .0011 * exp(-max(d.y, 0.) * 5.5) * uNoc * (1. - .6 * zas);      // \u0142una miasta
   
    float m = acos(clamp(dot(d, uKsiezyc), -1., 1.)); vec3 x = normalize(cross(uKsiezyc, vec3(0, 1, 0))), y = cross(x, uKsiezyc); vec2 u = vec2(dot(d, x), dot(d, y)) / .0125; float t = smoothstep(1.02, .97, length(u)), mo = .62 + .38 * szum5(u * 2.1 + 5.); k = mix(k, vec3(1., .96, .88) * .16 * mo, t * n.a * uNoc * (1. - zas)) + vec3(.55, .65, .85) * .0035 * exp(-m * 22.) * uNoc * n.a;
  }
#if JAK == 0
  k = srgb(agx(naEkran(k)));
#endif
  wyj = vec4(pewny(k), 1);
}
`,vd=`
vec3 mgielka(vec3 d) { return textureLod(uNiebo, nieboUV(normalize(vec3(d.x, max(d.y, 0.) * .5 + .045, d.z))), max(uNieboL - 2., 0.)).rgb; }
const float ZANIK = .00034;                                                // ile \u015Bwiat\u0142a gubi si\u0119 na metr drogi
vec3 okolica(vec3 d, vec3 k, float wys, out float zas) {
  zas = 0.; float dl = max(length(d.xz), 1e-4), t = d.y / dl; if (t > .06) return k; vec3 h = mgielka(d), amb = textureLod(uNiebo, vec2(.5, .82), uNieboL).rgb * PI, sl = uSlE * (.35 + .4 * max(-dot(d.xz / dl, uSl.xz), 0.)); float a = atan(d.z, d.x);
  for (int i = 0; i < 5; i++) {
    float D = i == 0 ? 3600. : i == 1 ? 2100. : i == 2 ? 1250. : i == 3 ? 760. : 480., q = a * D, f = float(i) * 13.7, s = szum(vec2(q / 95., f)) * .5 + szum(vec2(q / 21., f + 4.)) * .32 + szum(vec2(q / 6.5, f + 8.)) * .18, e = (4. + 22. * s - wys) / D, m = smoothstep(e + .0009, e - .0009, t); if (m <= 0.) continue;
    float gl = clamp((e - t) * D / 16., 0., 1.), u = szum(vec2(q / 5., t * D / 3.5 + f)); vec3 al = mix(vec3(.050, .078, .026), vec3(.105, .125, .045), u * u + .25 * s); vec3 las = al / PI * (amb * (.75 - .45 * gl) + sl * (1. - .8 * gl) * (.55 + .9 * u)); k = mix(k, mix(h, las, exp(-D * ZANIK)), m); zas = max(zas, m);
  }
  if (t < -.0005) { float D = -wys / t; if (D < 3600.) { vec2 p = (cameraPosition.xz + d.xz / dl * D); float n = szum(p / 38.), u = szum(p / 9.); vec3 al = mix(vec3(.060, .085, .030), vec3(.125, .130, .062), smoothstep(.3, .7, n)) * (.6 + .8 * u); vec3 g = al / PI * (amb + sl * 1.4); float w = smoothstep(480., 380., D); k = mix(k, mix(h, g, exp(-D * ZANIK)), w); zas = max(zas, w); } }
  return k;
}
`,g0="in vec2 v; out vec4 wyj; uniform sampler2D uD; uniform vec2 uBD; void main() { ivec2 s = textureSize(uD, 0), p = min(ivec2(gl_FragCoord.xy) * 2 + int(uKlatka) % 2, s - 1); float d = texelFetch(uD, p, 0).r * 2. - 1.; wyj = vec4(2. * uBD.x * uBD.y / (uBD.y + uBD.x - d * (uBD.y - uBD.x)), 0, 0, 1); }",x0=`
in vec2 v; out vec4 wyj; uniform sampler2D uGl, uNo; uniform mat4 uWid; uniform vec4 uRzut;      // uRzut: tan(k\u0105ta/2) w x i y, promie\u0144 w m, si\u0142a
vec3 poz(vec2 u) { float z = textureLod(uGl, u, 0.).r; return vec3((u * 2. - 1.) * uRzut.xy * z, -z); }
void main() {
  vec3 P = poz(v); float z = -P.z; if (z > 60.) { wyj = vec4(1); return; } vec3 V = normalize(-P), N = normalize(mat3(uWid) * zOkty(textureLod(uNo, v, 0.).xy)); P += N * (.004 + z * .0012); const int S = JAK >= 3 ? 3 : 2, K = JAK >= 3 ? 6 : 4; float ra = uRzut.z * mix(1., 2.2, smoothstep(6., 30., z)), rs = clamp(ra / (z * uRzut.y * 2.), .006, .28), j = ign(gl_FragCoord.xy), j2 = fract(ign(gl_FragCoord.yx + 31.) + .5), w = 0.; vec2 as = vec2(uRzut.y / uRzut.x, 1);
  for (int s = 0; s < S; s++) {
    float f = (float(s) + j) * PI / float(S); vec2 o = vec2(cos(f), sin(f)); vec3 d = vec3(o, 0), dV = d - V * dot(d, V), ax = normalize(cross(d, V)), pn = N - ax * dot(N, ax); float ln = max(length(pn), 1e-4), n = sign(dot(dV, pn)) * acos(clamp(dot(pn, V) / ln, -1., 1.)); vec2 h = vec2(-1);
    for (int e = 0; e < 2; e++) { float zn = e == 0 ? 1. : -1.; for (int k = 0; k < K; k++) { float t = (float(k) + j2) / float(K); t = t * t + .012; vec2 u = v + o * as * zn * t * rs; if (any(lessThan(u, vec2(0))) || any(greaterThan(u, vec2(1)))) break; vec3 q = poz(u) - P; float l = length(q), c = dot(q, V) / max(l, 1e-5); c = mix(c, -1., clamp((l / ra - .55) / .45, 0., 1.)); if (e == 0) h.x = max(h.x, c); else h.y = max(h.y, c); } }
    h = clamp(h, -1., 1.); float a1 = n + min(acos(h.x) - n, PI * .5), a2 = n + max(-acos(h.y) - n, -PI * .5); w += ln * .25 * (-cos(2. * a1 - n) + cos(n) + 2. * a1 * sin(n) - cos(2. * a2 - n) + cos(n) + 2. * a2 * sin(n));
  }
  w = clamp(w / float(S), 0., 1.); w = pow(w, uRzut.w); wyj = vec4(mix(w, 1., smoothstep(35., 60., z)));
}
`,v0=`
in vec2 v; out vec4 wyj; uniform sampler2D uA, uGl; uniform vec2 uKr;
void main() { float z = textureLod(uGl, v, 0.).r, s = 0., w = 0.; for (int i = -3; i <= 3; i++) { vec2 u = v + uKr * float(i); float d = textureLod(uGl, u, 0.).r, g = exp(-float(i * i) * .14 - abs(d - z) / (z * .02 + .01)); s += textureLod(uA, u, 0.).r * g; w += g; } wyj = vec4(s / w); }
`,_0=`
in vec2 v; out vec4 wyj; uniform sampler2D uA, uGl; uniform vec2 uKr;
void main() { float z = textureLod(uGl, v, 0.).r, w = 0.; vec4 s = vec4(0); for (int i = -4; i <= 4; i++) { vec2 u = v + uKr * float(i); float d = textureLod(uGl, u, 0.).r, g = exp(-float(i * i) * .09 - abs(d - z) / (z * .05 + .03)); s += textureLod(uA, u, 0.) * g; w += g; } wyj = s / w; }
`,y0=`
#define LATARNI 16
uniform vec4 uLat[LATARNI]; uniform vec3 uLatK; uniform int uLatN;
in vec2 v; out vec4 wyj; uniform sampler2D uGl, uNiebo; uniform float uNieboL; uniform mat4 uVPo; uniform vec4 uMg, uKO; uniform vec3 uMgK, uMgW, uKA, uKB; uniform vec2 uMgP; uniform float uMgZ, uMgA;      // uMg: g\u0119sto\u015B\u0107 py\u0142u, g\u0119sto\u015B\u0107 mg\u0142y przy ziemi, jej wysoko\u015B\u0107, zasi\u0119g; uMgP: g\u0119sto\u015B\u0107 py\u0142u w sali i udzia\u0142 wn\u0119trza; uMgK, uMgW: \u015Bwiat\u0142o otoczenia na dworze i w sali
float hg(float c, float g) { return (1. - g * g) / (4. * PI * pow(1. + g * g - 2. * g * c, 1.5)); }
void main() {
  vec4 q = uVPo * vec4(v * 2. - 1., 1, 1); vec3 D = q.xyz / q.w - cameraPosition; D = normalize(D); float zl = textureLod(uGl, v, 0.).r; vec3 F = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); float L = min(zl / max(dot(D, F), .1), 420.), Lw = 0., j = ign(gl_FragCoord.xy + 17.), c = dot(D, uSl); const int N = JAK >= 3 ? 40 : 22; float ph = hg(c, .68) * .75 + hg(c, .1) * .25, T = 1.; vec3 S = vec3(0);
  if (uMgP.y > 0.) { mat2 o = mat2(uKO.x, -uKO.y, uKO.y, uKO.x); vec3 a = cameraPosition, d = D; a.xz = o * a.xz; d.xz = o * d.xz; d += vec3(1e-5); if (all(greaterThan(a, uKA - .4)) && all(lessThan(a, uKB + .4))) { vec3 f = max((uKB - a) / d, (uKA - a) / d); Lw = max(min(min(f.x, f.y), f.z), .2) + .3; } }      // droga do \u015Bciany albo okna sali
  bool we = Lw > 0.; float Lm = min(L, we ? min(Lw, 45.) : uMg.w), na = we ? smoothstep(20., 60., L - Lw) : 1. - step(.5, uMgP.y); vec3 K = we ? uMgW : mix(uMgK, uMgW, uMgP.y);      // na: czy promie\u0144 wychodzi z sali daleko na dw\xF3r
  for (int i = 0; i < N; i++) { float a = float(i) / float(N), b = (float(i) + 1.) / float(N), t0 = Lm * a * a, t1 = Lm * b * b, t = mix(t0, t1, j); vec3 p = cameraPosition + D * t; float g = (we ? uMgP.x : uMg.x + uMgP.x) * (.75 + .5 * szum(p.xz * .7 + p.y * .9 + uCzas * .07)) + (we ? 0. : uMg.y * (1. - uMgP.y) * exp(-max(p.y - uMgZ, 0.) / uMg.z) * (.5 + szum(p.xz * .11 + uCzas * .03))); float w = exp(-g * (t1 - t0)); vec3 s = uSlE * ph * cien1(p) + K; S += T * (1. - w) * s; T *= w; }
  if (we) { float w = exp(-max(L - Lw - 20., 0.) * ZANIK); S += T * (1. - w) * mgielka(D); T *= w; } else if (uMgA > 0.) { float w = exp(-max(L - 6., 0.) * ZANIK * uMgA); S = mix(mgielka(D), S, w); T *= w; }
  for (int i = 0; i < uLatN; i++) { vec3 a = uLat[i].xyz - cameraPosition; float t = dot(a, D), h2 = max(dot(a, a) - t * t, .012), h = sqrt(h2), I = (atan((L - t) / h) + atan(t / h)) / h; S += uLatK * uLat[i].w * max(I, 0.) * exp(-h * .16) * (.75 + .25 * smoothstep(1.5, -.5, D.y * t - a.y)); }      // po\u015Bwiata latarni: ca\u0142ka po promieniu
  if (L > Lm) { float g = uMg.x * .8 + uMg.y * .3 * exp(-max(cameraPosition.y + D.y * L * .5 - uMgZ, 0.) / uMg.z), w = exp(-g * (L - Lm)); S += T * (1. - w) * (uSlE * ph + uMgK) * na; T *= mix(1., w, na); }
  wyj = vec4(S, T);
}
`,S0=`
in vec2 v; layout(location = 0) out vec4 wyj; uniform sampler2D uKol, uSn, uGl, uD; uniform vec2 uBD;
float lin(float d) { d = d * 2. - 1.; return 2. * uBD.x * uBD.y / (uBD.y + uBD.x - d * (uBD.y - uBD.x)); }
void main() { ivec2 p = ivec2(gl_FragCoord.xy); vec4 k = texelFetch(uKol, p, 0); float z = lin(texelFetch(uD, p, 0).r); vec2 r = vec2(textureSize(uSn, 0)), u = v * r - .5, i = floor(u), f = u - i; vec4 s = vec4(0); float w = 0.; for (int a = 0; a < 4; a++) { vec2 o = vec2(a & 1, a >> 1), q = (i + o + .5) / r; float b = (a & 1) == 0 ? 1. - f.x : f.x, c = (a >> 1) == 0 ? 1. - f.y : f.y, g = b * c * exp(-abs(textureLod(uGl, q, 0.).r - z) / (z * .06 + .05)) + 1e-5; s += textureLod(uSn, q, 0.) * g; w += g; } s /= w; wyj = vec4(min(k.rgb * s.a + s.rgb, vec3(3000.)), 1); }
`,M0=`
in vec2 v; layout(location = 0) out vec4 wyj; uniform sampler2D uKol, uHist, uD; uniform mat4 uVPo, uVPp; uniform vec2 uJit; uniform float uNowa;
vec3 yc(vec3 c) { return vec3(dot(c, vec3(.25, .5, .25)), dot(c, vec3(.5, 0, -.5)), dot(c, vec3(-.25, .5, -.25))); } vec3 rg(vec3 c) { float t = c.x - c.z; return vec3(t + c.y, c.x + c.z, t - c.y); }
vec3 sc(vec3 c) { return c / (1. + max(c.r, max(c.g, c.b)) * .25); } vec3 ro(vec3 c) { return c / max(1. - max(c.r, max(c.g, c.b)) * .25, .0012); }
vec3 hist(vec2 u) { vec2 r = vec2(textureSize(uHist, 0)), p = u * r, t = floor(p - .5) + .5, f = p - t, w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), w12 = w1 + w2, a = (t - 1.) / r, c = (t + 2.) / r, b = (t + w2 / w12) / r; vec4 s = vec4(textureLod(uHist, vec2(b.x, a.y), 0.).rgb, 1) * w12.x * w0.y + vec4(textureLod(uHist, vec2(a.x, b.y), 0.).rgb, 1) * w0.x * w12.y + vec4(textureLod(uHist, b, 0.).rgb, 1) * w12.x * w12.y + vec4(textureLod(uHist, vec2(c.x, b.y), 0.).rgb, 1) * w3.x * w12.y + vec4(textureLod(uHist, vec2(b.x, c.y), 0.).rgb, 1) * w12.x * w3.y; return max(s.rgb / s.a, 0.); }
void main() {
  vec2 re = vec2(textureSize(uKol, 0)), px = v * re - .5 + uJit * re; ivec2 p = clamp(ivec2(floor(px + .5)), ivec2(0), ivec2(re) - 1); vec2 od = (vec2(p) - px); vec3 m = vec3(0), m2 = vec3(0), s = vec3(0), mi = vec3(1e9), ma = vec3(-1e9); float ws = 0., wn = 0., zb = 1.; ivec2 pz = p;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 q = clamp(p + ivec2(x, y), ivec2(0), ivec2(re) - 1); vec3 c = yc(sc(texelFetch(uKol, q, 0).rgb)); float d = texelFetch(uD, q, 0).r; if (d < zb) { zb = d; pz = q; } vec2 e = od + vec2(x, y); float w = exp(-2.29 * dot(e, e)); s += c * w; ws += w; m += c; m2 += c * c; mi = min(mi, c); ma = max(ma, c); }
  vec3 n = s / ws; m /= 9.; vec3 sg = sqrt(max(m2 / 9. - m * m, 0.)); vec4 q = uVPo * vec4(v * 2. - 1., zb * 2. - 1., 1); vec4 c = uVPp * vec4(q.xyz / q.w, 1); vec2 u = c.xy / c.w * .5 + .5; float ru = length((u - v) * re);
  if (uNowa > .5 || any(lessThan(u, vec2(0))) || any(greaterThan(u, vec2(1)))) { wyj = vec4(ro(rg(n)), 1); return; }      // w kanale alfa: z ilu klatek z\u0142o\u017Cony jest ju\u017C obraz w tym miejscu
  sg *= mix(2.1, 1.3, clamp(ru * .6, 0., 1.)); vec3 h = yc(sc(hist(u))), k = (max(m - sg, mi) + min(m + sg, ma)) * .5, e = max((min(m + sg, ma) - max(m - sg, mi)) * .5, vec3(1e-5)), dd = h - k, a = abs(dd / e); float mx = max(a.x, max(a.y, a.z)), il = clamp(textureLod(uHist, u, 0.).a, 1., 40.); if (mx > 1.) { h = k + dd / mx; il = max(1., il / mix(1., mx, .5)); } float al = mix(.038, .13, clamp(ru * .25, 0., 1.)) * clamp(ws, .35, 1.); al = max(al, 1. / (il + 1.)); wyj = vec4(max(ro(rg(mix(h, n, al))), 0.), il + 1.);
}
`,b0=`
in vec2 v; out vec4 wyj; uniform sampler2D uA; uniform float uPierw; vec3 t(vec2 o) { return min(textureLod(uA, v + o / vec2(textureSize(uA, 0)), 0.).rgb, vec3(1500.)); } float k(vec3 c) { return 1. / (1. + jasn(c) * .12 * uPierw); }
void main() { vec3 a = t(vec2(-2, 2)), b = t(vec2(0, 2)), c = t(vec2(2, 2)), d = t(vec2(-2, 0)), e = t(vec2(0)), f = t(vec2(2, 0)), g = t(vec2(-2, -2)), h = t(vec2(0, -2)), i = t(vec2(2, -2)), j = t(vec2(-1, 1)), l = t(vec2(1, 1)), m = t(vec2(-1, -1)), n = t(vec2(1, -1)), s0 = (j + l + m + n) * .25, s1 = (a + b + d + e) * .25, s2 = (b + c + e + f) * .25, s3 = (d + e + g + h) * .25, s4 = (e + f + h + i) * .25; float w0 = .5 * k(s0), w1 = .125 * k(s1), w2 = .125 * k(s2), w3 = .125 * k(s3), w4 = .125 * k(s4); wyj = vec4((s0 * w0 + s1 * w1 + s2 * w2 + s3 * w3 + s4 * w4) / (w0 + w1 + w2 + w3 + w4), 1); }
`,w0=`
in vec2 v; out vec4 wyj; uniform sampler2D uA, uB; uniform float uW;
void main() { vec2 e = 1. / vec2(textureSize(uA, 0)); vec3 s = textureLod(uA, v, 0.).rgb * 4.; s += (textureLod(uA, v + vec2(e.x, 0), 0.).rgb + textureLod(uA, v - vec2(e.x, 0), 0.).rgb + textureLod(uA, v + vec2(0, e.y), 0.).rgb + textureLod(uA, v - vec2(0, e.y), 0.).rgb) * 2.; s += textureLod(uA, v + e, 0.).rgb + textureLod(uA, v - e, 0.).rgb + textureLod(uA, v + vec2(e.x, -e.y), 0.).rgb + textureLod(uA, v + vec2(-e.x, e.y), 0.).rgb; wyj = vec4(mix(textureLod(uB, v, 0.).rgb, s / 16., uW), 1); }
`,T0=`
in vec2 v; out vec4 wyj; uniform sampler2D uA, uPop; uniform float uDt, uNowa; uniform vec2 uZakr, uPada;      // uPada: jasno\u015B\u0107 z pomiaru \u015Bwiat\u0142a padaj\u0105cego i jej udzia\u0142
void main() { float s = 0., w = 0.; for (int y = 0; y < 9; y++) for (int x = 0; x < 16; x++) { vec2 u = (vec2(x, y) + .5) / vec2(16, 9), c = (u - vec2(.5, .47)) * vec2(1.25, 1.5); float g = exp(-dot(c, c) * 2.6) + .10, l = log2(max(jasn(textureLod(uA, u, 0.).rgb), 1e-5)); s += clamp(l, uZakr.x - 2., uZakr.y + 2.5) * g; w += g; } float c = clamp(mix(s / w, uPada.x, uPada.y), uZakr.x, uZakr.y), p = texelFetch(uPop, ivec2(0), 0).r; if (uNowa > .5) p = c; float k = c > p ? 2.6 : 1.25; wyj = vec4(p + (c - p) * (1. - exp(-uDt * k)), 0, 0, 1); }
`,E0="in vec2 v; out vec4 wyj; uniform sampler2D uA; void main() { float l = clamp(log2(max(jasn(textureLod(uA, v, 0.).rgb), 1e-6)), -16., 9.); wyj = vec4(l, l * l, 0, 1); }",A0="in vec2 v; out vec4 wyj; uniform sampler2D uA; uniform vec2 uKr; uniform float uAB; void main() { vec2 s = vec2(0); float w = 0.; for (int i = -7; i <= 7; i++) { float g = exp(-float(i * i) * .045); s += textureLod(uA, v + uKr * float(i), 0.).rg * g; w += g; } s /= w; if (uAB > .5) { float d = max(s.y - s.x * s.x, 0.), a = d / (d + .9); s = vec2(a, s.x * (1. - a)); } wyj = vec4(s, 0, 1); }",R0=`
in vec2 v; layout(location = 0) out vec4 wyj; uniform sampler2D uKol, uBl, uBl2, uOko, uLok; uniform vec4 uLokK; uniform vec3 uWB; uniform vec2 uWBp; uniform vec4 uEf; uniform vec2 uSlE2; uniform float uKor, uWid; uniform vec3 uFl; uniform vec2 uTon;      // uEf: ostro\u015B\u0107, po\u015Bwiata, ziarno, winieta; uFl: po\u0142o\u017Cenie s\u0142o\u0144ca na ekranie i si\u0142a rozb\u0142ysku
void main() {
  vec2 r = vec2(textureSize(uKol, 0)), e = 1. / r, d = v - .5; float r2 = dot(d, d); vec2 ab = d * r2 * .0042 * uEf.w; vec3 k = vec3(textureLod(uKol, v - ab, 0.).r, textureLod(uKol, v, 0.).g, textureLod(uKol, v + ab, 0.).b);
  if (uEf.x > 0.) { vec3 a = textureLod(uKol, v + vec2(e.x, 0), 0.).rgb, b = textureLod(uKol, v - vec2(e.x, 0), 0.).rgb, c = textureLod(uKol, v + vec2(0, e.y), 0.).rgb, g = textureLod(uKol, v - vec2(0, e.y), 0.).rgb, mi = min(k, min(min(a, b), min(c, g))), ma = max(k, max(max(a, b), max(c, g))); float w = uEf.x * sqrt(clamp(min(jasn(mi), 4. - min(jasn(ma), 4.)) / max(jasn(ma), 1e-4), 0., 1.)); k = clamp((k - (a + b + c + g) * w * .2) / (1. - .8 * w), mi * .7, ma * 1.3); }
  float oko = texelFetch(uOko, ivec2(0), 0).r, eksp = exp2(-oko * .92 + uKor); vec3 wb = uWB; vec3 b = textureLod(uBl, v, 0.).rgb; k = mix(k, b, uEf.y);
  { vec2 q = textureLod(uLok, v, 0.).rg; float o = q.x * clamp(log2(max(jasn(k), 1e-6)), -16., 9.) + q.y, d = clamp(o - oko, -10., 7.); eksp *= exp2(d > 0. ? -d * uLokK.x : (max(-d - 4., 0.) * uLokK.z - d * uLokK.y) * mix(1., smoothstep(-7., -3.5, d), uLokK.w)); wb = mix(uWB, vec3(1), uWBp.y * smoothstep(1.2, 3.2, o - uWBp.x)); }      // jasne miejsca kadru troch\u0119 ciemniej, ciemne troch\u0119 ja\u015Bniej; bardzo ciemne tylko w budynku za dnia
  if (uFl.z > .001) {                                                     // odblaski w obiektywie, gdy s\u0142o\u0144ce jest w kadrze
    vec2 s = uFl.xy - .5, asp = vec2(r.x / r.y, 1); vec3 o = vec3(0); vec2 sp = clamp(uFl.xy, .02, .98); float jk = jasn(min(textureLod(uBl2, sp, 0.).rgb, vec3(300.))), ob = 0.; for (int i = 0; i < 4; i++) ob += .25 * jasn(min(textureLod(uBl2, clamp(sp + (vec2(i & 1, i >> 1) * 2. - 1.) * .07 / asp, .01, .99), 0.).rgb, vec3(300.))); jk = max(jk - ob * 1.15, 0.);      // tylko gdy tarcza wyra\u017Anie odcina si\u0119 od nieba
    for (int i = 0; i < 6; i++) { float t = -.35 - float(i) * .33, ro = .025 + .035 * float((i * 5) % 4); vec2 q = (d - s * t) * asp; float l = length(q); float m = smoothstep(ro, ro * .82, l) * (.35 + .65 * smoothstep(ro * .3, ro, l)); o += m * (.5 + .5 * cos(vec3(0, 2.1, 4.2) + float(i) * 1.7)) * .007; }
    vec2 q = (d - s) * asp; float l = length(q); o += vec3(1., .72, .45) * .035 * exp(-abs(q.y) * 90.) * exp(-abs(q.x) * 2.6) + vec3(1., .8, .55) * .016 / (l * 22. + .4); float h = abs(l - .34); o += (.5 + .5 * cos(vec3(0, 2.1, 4.2) + l * 60.)) * .006 * exp(-h * h * 2600.); k += o * uFl.z * jk; }
  k *= eksp * wb; k *= 1. - uEf.w * .42 * smoothstep(.16, .95, r2 * 1.75); k = srgb(agx(k)); { float l = jasn(k); k *= mix(1., l * (3. - 2. * l), uTon.x); k += (vec3(-.012, .002, .020) * (1. - smoothstep(0., .55, l)) * smoothstep(0., .12, l) + vec3(.014, .004, -.016) * smoothstep(.45, .95, l)) * uTon.y; k = max(k, 0.); } float zi = los(gl_FragCoord.xy + fract(uCzas) * 517.) + los(gl_FragCoord.xy * 1.37 + fract(uCzas * 1.3) * 391.) - 1.; k += zi * uEf.z * (1. - .6 * jasn(k)); wyj = vec4(k, 1);
}
`,C0=`
in vec2 v; out vec4 wyj; uniform sampler2D uA; void main() { ivec2 p = ivec2(gl_FragCoord.xy), s = textureSize(uA, 0) - 1; vec3 c = texelFetch(uA, clamp(p, ivec2(0), s), 0).rgb, a = vec3(0); float w = 0.; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec3 q = texelFetch(uA, clamp(p + ivec2(x, y), ivec2(0), s), 0).rgb, d = (q - c) * 255.; float g = exp(-dot(d, d) * .055 - float(x * x + y * y) * .12); a += q * g; w += g; } wyj = vec4(a / w, 1); }
`,P0=`
in vec2 v; out vec4 wyj; uniform sampler2D uZ0, uZ1, uZ2, uZ3; uniform vec4 uWg, uGr0, uGr1; uniform float uTlo;      // wagi czterech map; uGr: dolny pr\xF3g i zakres zapisu
vec3 od(sampler2D m, vec2 g) { return (exp2(textureLod(m, v, 0.).rgb * g.y) - 1.) * g.x; }
void main() { vec3 s = vec3(0); if (uWg.x > 0.) s += od(uZ0, uGr0.xy) * uWg.x; if (uWg.y > 0.) s += od(uZ1, uGr0.xy) * uWg.y; if (uWg.z > 0.) s += od(uZ2, uGr1.xy) * uWg.z; if (uWg.w > 0.) s += od(uZ3, uGr1.xy) * uWg.w; wyj = vec4(s + uTlo, 1); }
`,I0=`
#ifdef BARWA
in vec4 color;
#endif
out vec3 vP, vB; void main() { vP = position; vB = vec3(1);
#ifdef BARWA
  vB = color.rgb;
#endif
  gl_Position = vec4(position.x / 120., position.z / 60., -position.y / 90., 1); }`,L0="in vec3 vP, vB; out vec4 wyj; uniform float uTr; void main() { wyj = vec4(vP.y, uTr, vB.r, vB.b); }",N0=`
in vec2 aZ; out vec3 vK, vP, vN; out float vW; uniform float uPole, uBok; uniform vec2 uTer; uniform sampler2D uLm;      // aZ: kratka (x, z); position: bok, wysoko\u015B\u0107 i numer \u017Ad\u017Ab\u0142a; uTer: po\u0142o\u017Cenie terenu w mapie \u015Bwiat\u0142a
invariant gl_Position;
void main() {
  vec2 k = floor(cameraPosition.xz / uPole) + aZ, h = los2(k), h2 = los2(k + 91.7), p = (k + h) * uPole; float d = distance(p, cameraPosition.xz), zas = smoothstep(uBok, uBok * .72, d + h2.x * uBok * .12); vec2 u = vec2((p.x + 120.) / 240., (p.y + 60.) / 120.); vec4 g = textureLod(uWys, u, 0.);
  float ok = step(.9, g.g) * step(.9, textureLod(uWys, u + vec2(.0006, 0), 0.).g) * step(.9, textureLod(uWys, u - vec2(0, .0012), 0.).g) * step(abs(p.x), 119.5) * step(abs(p.y), 59.5), wys = mix(.045, .085, h2.y) * mix(.7, 1.3, szum(p * .8)) * zas * ok; if (wys < .004) { gl_Position = vec4(0, 0, -9, 1); vK = vP = vN = vec3(0); vW = 0.; return; }
  float nr = position.z, t = position.y, t2 = t * t; vec2 q = los2(k + nr * 3.17 + 5.), q2 = los2(k + nr * 7.31 + 31.); float a = q.x * 6.283; vec2 o = vec2(cos(a), sin(a)), m = p + (q2 - .5) * uPole * 1.5; wys *= mix(.55, 1.25, q.y); float sze = position.x * mix(.0052, .0008, t2) * (1. + d * .2), wi = (szum(m * .35 + uCzas * .9) - .35) * .8 + .22 * sin(uCzas * 3.1 + m.x * 3.); vec2 wyg = (o.yx * vec2(-1, 1) * (q2.x * 1.3 + .15) + vec2(.75, .45) * wi) * t2 * wys;
  vec3 w = vec3(m.x + o.x * sze + wyg.x, g.r + t * wys * (1. - .25 * q2.x * t), m.y + o.y * sze + wyg.y), n = normalize(vec3(-o.y * .55 + wyg.x * 4., 1., o.x * .55 + wyg.y * 4.));
  vec3 E = textureLod(uLm, vec2(u.x, uTer.x + u.y * uTer.y), 0.).rgb * mix(.45, 1.05, t), alb = trawnik(p, g.ba, 0.) * mix(vec3(.95, 1., .9), vec3(1.9, 1.75, 1.5), t) * mix(.8, 1.25, q.y) * mix(vec3(1), vec3(1.7, 1.25, .95), step(.9, q2.y)); vec3 V = normalize(cameraPosition - w); float c = jasn(uSlE) > 0. ? cien1(vec3(m.x, g.r + .04, m.y) + uSl * .07) : 0., nl = dot(n, uSl);
  vK = alb / PI * (E + uSlE * c * (max(nl, 0.) * .72 + .14 + 1.7 * pow(max(dot(-V, uSl), 0.), 4.) * t) * mix(.5, 1., t)) + uSlE * c * t * .0009 * pow(max(dot(reflect(-V, n), uSl), 0.), 12.);
  vP = w; vN = n; vW = 1.; gl_Position = projectionMatrix * (viewMatrix * vec4(w, 1));
}
`,D0=`
in vec3 vK, vP, vN; in float vW; layout(location = 0) out vec4 wyj;
#if JAK == 0
${Ca}
#endif
void main() { if (vW < .5) discard; vec3 k = vK;
#if JAK == 0
  k = srgb(agx(naEkran(k)));
#endif
  wyj = vec4(pewny(k), 1); }
`,U0=`
in vec3 aZ; out float vA; uniform float uPylu; const vec3 B = vec3(9., 4.2, 9.);
void main() { vec3 p = aZ * B + vec3(sin(uCzas * .11 + aZ.y * 40.), uCzas * -.02 + .4 * sin(uCzas * .07 + aZ.x * 50.), cos(uCzas * .09 + aZ.z * 45.)) * .55; vec3 w = cameraPosition + mod(p - cameraPosition, B) - B * .5; float c = jasn(uSlE) > 0. ? cien1(w) : 0.; vec3 V = w - cameraPosition; float d = length(V), f = pow(max(dot(V / d, uSl), 0.), 3.); vA = c * uPylu * (.25 + 2.4 * f) * smoothstep(.25, .8, d) * smoothstep(4.5, 3., d) * (.4 + .6 * sin(uCzas * (1. + aZ.x * 3.) + aZ.z * 60.)); gl_Position = projectionMatrix * (viewMatrix * vec4(w, 1)); gl_PointSize = clamp((1.1 + aZ.y * 1.6) * uRoz.y / 900. * 2.2 / max(d, .4), 1., 7.); if (vA < .01) gl_Position = vec4(0, 0, -9, 1); }
`,F0="in float vA; layout(location = 0) out vec4 wyj; void main() { vec2 q = gl_PointCoord * 2. - 1.; float a = max(0., 1. - dot(q, q)); wyj = vec4(uSlE * .045 * vA * a * a, 0); }";var{sin:Na,cos:Js,sqrt:z0,abs:co,min:Ui,max:Rt,floor:Da,exp:Fa,PI:Mu,hypot:_d}=Math,bu=(s,e,t)=>Ui(t,Rt(e,s)),Ni=(s,e,t)=>(t=bu((t-s)/(e-s),0,1),t*t*(3-2*t)),wt=N,Y=s=>({value:s}),Di=()=>new Ee,Hn=(...s)=>new it(...s),Ln=(s=0,e=0)=>new Ie(s,e),Sd=[{nazwa:"Podstawowa",ostrosc:1.25,cien:[1024,2048],niebo:512,kroki:14,mapa:.5,trawa:0,pyl:0,poswiata:0,kostka:0,bok:16},{nazwa:"\u015Arednia",ostrosc:1.5,cien:[2048,2048],niebo:1024,kroki:24,mapa:.5,trawa:0,pyl:500,poswiata:5,kostka:128,bok:18},{nazwa:"Wysoka",ostrosc:1.5,cien:[3072,4096],niebo:2048,kroki:36,mapa:1,trawa:[.15,11],pyl:1500,poswiata:6,kostka:192,bok:19},{nazwa:"Najwy\u017Csza",ostrosc:2,cien:[4096,4096],niebo:4096,kroki:56,mapa:1,trawa:[.11,16],pyl:3e3,poswiata:6,kostka:256,bok:20}],wu=Mu/180,Su=53.12*wu,Ua=5*wu;function Vb(s,e=new wt){let t=15*(s-12.749)*wu;return e.set(-Js(Ua)*Na(t),Na(Su)*Na(Ua)+Js(Su)*Js(Ua)*Js(t),-(Js(Su)*Na(Ua)-Na(Su)*Js(Ua)*Js(t)))}function Wb(s){let t=40450872010000005e-9*(s*s-1);if(s<0&&t+6360*6360>=0)return[0,0,0];let n=-6360.1*s+z0(t+6460*6460),i=[0,0,0],r=[.005802,.013558,.0331],o=[65e-5,.001881,85e-6],a=60;for(let l=0;l<a;l++){let c=n*(l+.5)/a,u=Rt(0,z0(6360.1*6360.1+c*c+2*6360.1*s*c)-6360),f=Fa(-u/8),h=.00444*1.6*Fa(-u/1.2),d=Rt(0,1-co(u-25)/15);for(let p=0;p<3;p++)i[p]+=(r[p]*f+h+o[p]*d)*n/a}return i.map(l=>Fa(-l))}var O0=new wt(-.52,.62,.58).normalize(),Xb=[[/^pcv_(roz|jasne|piasek|krem|biel|ceglane)$/,.52,0],[/^(pcv|wykladzina|tarkett|guma)/,.85,0],[/^lastryko/,.74,6e-4],[/^plytki_wejscie/,.78,.004],[/^plytki_(krem|bez)/,.5,.0022],[/^plytki/,.7,.0022],[/^(pan|park|podloga)/,.54,.0012],[/^arena$/,.58,0],[/^boisko_/,.8,.002,.7,.9],[/^blacha|^sasiad_blacha/,.66,.004],[/^w_winda/,.5,.004],[/boaz|mahon|wiatrolap/,.7,.0035],[/^drewno/,.7,.0015],[/^(parapet|nosek|rama|pasek|niebieski|pomaranczowy|zolto)/,.66,0],[/^luksfery/,.2,.006],[/^teren_asfalt/,.86,.004,1,1],[/^teren_kostka/,.84,.007,.9,1],[/^teren_plyty/,.84,.006,.9,1],[/^teren_kraweznik/,.85,.002,.3,1],[/^(teren_trawa|teren_teren_sucha|teren_sucha|teren_beton)/,.95,.014,0,.35],[/^(kostka|plyty|asfalt|beton)/,.85,.006],[/klinkier|pustak/,.8,.007],[/^dachowka/,.75,.02],[/^(el_|elewacja|sasiad)/,.9,.005],[/^w_|^tynk|^sufit|^filar/,.86,.0012],[/^kaseton/,.88,.003]],yd=.17,qb=s=>Xb.find(e=>e[0].test(s))||[0,.85,0],za=class{constructor(e,t,n,i){this.R=e,this.kam=t,this.poziom=this.J=n;let r=this.P=Sd[n],o=n;this.adres=i,e.autoClear=!1,e.outputColorSpace=Qt,e.toneMapping=Qn,e.shadowMap.enabled=!1,e.info.autoReset=!1,this.smieci=[],this.scena=new Xi,this.sG=new Xi,this.sC=new Xi;for(let p of[this.scena,this.sG,this.sC])p.matrixWorldAutoUpdate=!1;this.czasM=0,this.klatkaN=0,this.nowa=3,this.skala=1,this.godz=8,this.zestawy=new Map,this.mokro=1,this.wnetrze=0,this.pamM=new Map,this.wiatr=0,this.lustro={sala:null,faza:9};let a=(...p)=>{let v=this.r(new bi(new Uint8Array(p),1,1));return v.needsUpdate=!0,v};this.biel=a(255,255,255,255),this.czern=a(0,0,0,255),this.pustaK=this.r(new xs(1)).texture,this.U={uSl:Y(new wt(0,1,0)),uSlE:Y(new wt),uCzas:Y(0),uKlatka:Y(0),uMaks:Y(6e3),uRoz:Y(Ln(1,1)),uCM0:Y(Di()),uCM1:Y(Di()),uCR0:Y(Hn(1,1,1,1)),uCR1:Y(Hn(1,1,1,1)),uC0:Y(null),uC1:Y(null),uLm:Y(this.czern),uS0:Y(null),uS1:Y(null),uPok:Y(null),uWys:Y(null),uSW:Y(new wt(1,1,1)),uLampy:Y(Ln(1,0)),uOkna:Y(0),uAO:Y(this.biel),uGl:Y(null),uPrzed:Y(this.czern),uVPp:Y(Di()),uVPo:Y(Di()),uPr:Y(Di()),uSSR:Y(0),uKostka:Y(this.pustaK),uKS:Y(new wt),uKA:Y(new wt),uKB:Y(new wt),uKO:Y(Hn(1,0,0,6)),uNiebo:Y(this.czern),uNieboL:Y(5),uMokro:Y(0),uWnetrze:Y(0),uEksp:Y(new wt(1,1,1)),uWBp:Y(Ln(0,0)),uNoc:Y(0),uKsiezyc:Y(O0),uTarcza:Y(new wt),uBD:Y(Ln(t.near,t.far)),uPylu:Y(1),uPrz:Y(null),uWiel:Y(null),uStaw:Y(Hn())},this.VPnj=Di(),this.VPnjO=Di();let l=this.gE=this.r(new Pt);l.setAttribute("position",new nt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.ekran=new zt(l),this.ekran.frustumCulled=!1,this.sE=new Xi,this.sE.add(this.ekran);let c=this.m={},u=(p,v,m)=>this.ekr(p,v,m);this.rPrz=this.cel2(256,64),this.rWiel=this.cel2(32,32),this.pas(u(i0,{},vu),this.rPrz),this.U.uPrz.value=this.rPrz.texture,this.pas(u(r0,{},vu),this.rWiel),this.U.uWiel.value=this.rWiel.texture;let f=o?64:32,h=this.r(new Uo(f,f,f,{depthBuffer:!1}));Object.assign(h.texture,{format:sn,type:Kt,minFilter:pt,magFilter:pt,wrapS:Fn,wrapT:Fn,wrapR:Fn});let d=u(o0,{uZ:Y(0)});for(let p=0;p<f;p++)d.uniforms.uZ.value=(p+.5)/f,this.pas(d,h,p);this.rN=[0,1].map(()=>this.cel2(r.niebo,r.niebo/2,{minFilter:Pn,generateMipmaps:!0,wrapS:Fn})),this.uN={uSz3:Y(h.texture),uChmury:Y(.47),uWiatr:Y(0),uKroki:Y(12),uAmbN:Y(new wt(1,1,1))},c.niebo=u(a0,this.uN,vu+s0+Pa),this.U.uNieboL.value=Math.log2(r.niebo)-5,this.kaf=-1;{let p={...this.U,uVPo:Y(Di())},v=this.r(new Jt({glslVersion:fi,defines:{JAK:o},uniforms:p,vertexShader:xd,fragmentShader:mi+Pa+La+"uniform sampler2D uNiebo; uniform float uNieboL;"+vd+m0.replace("uniform sampler2D uNiebo;",""),depthWrite:!1,depthFunc:us,blending:Cn})),m=new zt(l,v);m.frustumCulled=!1,m.renderOrder=50,m.onBeforeRender=(g,_,M)=>{p.uVPo.value.multiplyMatrices(M.matrixWorld,M.projectionMatrixInverse),v.uniformsNeedUpdate=!0},this.scena.add(m)}this.C=r.cien.map((p,v)=>{let m=new $n(p,p,In);m.minFilter=m.magFilter=o>=2?$e:pt,o<2&&(m.compareFunction=pa);let g=this.r(new en(p,p,{depthTexture:m,minFilter:$e,magFilter:$e,format:ms,type:Kt})),_=new Zi;return _.matrixAutoUpdate=_.matrixWorldAutoUpdate=!1,this.U["uC"+v].value=m,{r:g,k:_,n:p,p:new wt(1e9,0,0)}}),this.uSuma={uZ0:Y(null),uZ1:Y(null),uZ2:Y(null),uZ3:Y(null),uWg:Y(Hn()),uGr0:Y(Hn()),uGr1:Y(Hn()),uTlo:Y(0)},c.suma=u(P0,this.uSuma),c.wygladz=u(C0,{uA:Y(null)}),o>=1&&(c.jasnosc=u(E0,{uA:Y(null)}),c.srednia=u(A0,{uA:Y(null),uKr:Y(Ln()),uAB:Y(0)}),c.wdol=u(b0,{uA:Y(null),uPierw:Y(0)}),c.wgore=u(w0,{uA:Y(null),uB:Y(null),uW:Y(.5)}),c.oko=u(T0,{uA:Y(null),uPop:Y(null),uDt:Y(.016),uNowa:Y(1),uZakr:Y(Ln(-7.5,3.6)),uPada:Y(Ln())}),c.koniec=u(R0,{uKol:Y(null),uBl:Y(null),uBl2:Y(null),uOko:Y(null),uLok:Y(null),uLokK:Y(Hn(.48,.26,0,1)),uEf:Y(Hn(o>=2?.55:.25,.035,.022,1)),uKor:Y(-1.05),uWB:Y(new wt(1,1,1)),uWBp:this.U.uWBp,uFl:Y(new wt),uTon:Y(Ln(.32,1))},La),this.rOko=[0,1].map(()=>this.cel2(1,1,{minFilter:$e,magFilter:$e}))),o>=2&&(c.liniowa=u(g0,{uD:Y(null)}),c.ao=u(x0,{uNo:Y(null),uWid:Y(Di()),uRzut:Y(Hn(1,1,1.1,1.35))}),c.rozmyj=u(v0,{uA:Y(null),uKr:Y(Ln())}),c.rozmyj4=u(_0,{uA:Y(null),uKr:Y(Ln())}),c.snopy=u(y0.replace("uGl, uNiebo; uniform float uNieboL;","uGl;"),{uMg:Y(Hn(.004,.004,6,60)),uMgK:Y(new wt),uMgW:Y(new wt),uMgP:Y(Ln()),uMgZ:Y(1),uMgA:Y(1),uLat:Y(Array.from({length:16},()=>Hn())),uLatK:Y(new wt),uLatN:Y(0)},Ia+Pa+"uniform sampler2D uNiebo; uniform float uNieboL;"+vd),c.zloz=u(S0,{uKol:Y(null),uSn:Y(null),uD:Y(null)}),c.taa=u(M0,{uKol:Y(null),uHist:Y(null),uD:Y(null),uJit:Y(Ln()),uNowa:Y(1),uVPo:Y(Di())})),e.setRenderTarget(null)}r(e){return this.smieci.push(e),e}zwolnij(){for(let e of this.smieci)e.dispose();for(let e of this.cele||[])e.dispose();for(let e of this.zestawy.values())e.then(t=>t.zw(),()=>{});this.smieci=[],this.zestawy.clear()}ekr(e,t={},n=""){return this.r(new Jt({glslVersion:fi,defines:{JAK:this.J},uniforms:{...this.U,...t},vertexShader:xd,fragmentShader:mi+n+e,depthTest:!1,depthWrite:!1,blending:Cn}))}pas(e,t,n=0){this.ekran.material=e,this.R.setRenderTarget(t,n),this.R.render(this.sE,this.kam)}nowyCel(e,t,n={}){return new en(e,t,{type:pn,format:sn,depthBuffer:!1,minFilter:pt,magFilter:pt,generateMipmaps:!1,...n})}cel2(e,t,n){return this.r(this.nowyCel(e,t,n))}rysujNiebo(e,t=0,n=1){let i=this.rN[1],r=i.height,o=this.U.uSl.value,a=o.clone();t||(this.slonceK=this.slonceN.clone()),o.copy(this.slonceK),this.uN.uKroki.value=e,i.scissorTest=n>1,i.scissor.set(0,Da(r*t/n),i.width,Math.ceil(r/n)),i.texture.generateMipmaps=t===n-1;let l=this.U.uNiebo.value;this.U.uNiebo.value=this.czern,this.pas(this.m.niebo,i),o.copy(a),i.scissorTest=!1,t===n-1?(this.rN.reverse(),this.U.uNiebo.value=i.texture):this.U.uNiebo.value=l,this.R.setRenderTarget(null)}wagi(e){let t=this.D.pory,n=t.length;if(e<5.3||e>20.7)return[n-1,yd,n-1,0];if(e<t[0]){let o=(e-5.3)/(t[0]-5.3);return[0,o**3.2,n-1,yd*(1-o)]}if(e>t[n-1])return[n-1,1-(1-yd)*(e-t[n-1])/(20.7-t[n-1]),n-1,0];let i=0;for(;i<n-2&&e>t[i+1];)i++;let r=(e-t[i])/(t[i+1]-t[i]);return i===n-2?[i,(1-r)**3,i+1,r]:[i,1-r,i+1,r]}zestaw(e){if(this.zestawy.has(e)){let i=this.zestawy.get(e);return this.zestawy.delete(e),this.zestawy.set(e,i),i}let t=(async()=>{let i=await fetch(this.adres(`swiatlo_${e}${this.P.mapa<1?"m":""}.webp`));if(!i.ok)throw Error("\u015Bwiat\u0142o "+e+": "+i.status);let r=await createImageBitmap(await i.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),o=new Ht(r);if(Object.assign(o,{flipY:!1,generateMipmaps:!1,minFilter:pt,magFilter:pt,colorSpace:hi,needsUpdate:!0}),this.J<2)return this.R.initTexture(o),o.onUpdate=null,o.zw=()=>{o.dispose(),r.close()},o;let a=this.nowyCel(r.width,r.height,{type:"UNSIGNED_INT_2_10_10_10_REV",internalFormat:"RGB10_A2"});return this.m.wygladz.uniforms.uA.value=o,this.pas(this.m.wygladz,a),this.R.setRenderTarget(null),o.dispose(),r.close(),a.texture.zw=()=>a.dispose(),a.texture})();this.zestawy.set(e,t),t.catch(()=>this.zestawy.delete(e));let n=5;for(let[i,r]of this.zestawy){if(this.zestawy.size<=n)break;i===e||String(i)[0]==="l"||this.uzywane?.includes(i)||(this.zestawy.delete(i),r.then(o=>o.zw(),()=>{}))}return t}async ustawGodzine(e,t=!1){e=(e%24+24)%24;let n=this.nrG=(this.nrG||0)+1,i=this.wagi(e),r=this.U,o=Vb(e),a=Ni(.17,.03,o.y);this.uzywane=[i[0],i[2]];let[l,c,u,f]=await Promise.all([this.zestaw(i[0]),i[3]?this.zestaw(i[2]):null,this.zestaw("l0"),a>.002?this.zestaw("l1"):null]);if(n!==this.nrG)return!1;{let M=co(this.godz-e);!t&&Ui(M,24-M)>.7&&(this.nowa=Rt(this.nowa,2))}this.godz=e;let h=Wb(o.y),d=Ni(-.015,-.13,o.y),p=Ni(-.012,.012,o.y);r.uNoc.value=Ni(.02,-.09,o.y),r.uLampy.value.set(1,a);{let M=[[0,.1],[4,.03],[5.5,.22],[6.6,.5],[8,.25],[16,.15],[18.5,.45],[20,.62],[21.5,.55],[23,.26],[24,.1]],y=M.findIndex(R=>R[0]>e)-1,[S,b]=M[Rt(0,y)],[x,w]=M[Rt(0,y)+1];r.uOkna.value=b+(w-b)*(e-S)/(x-S)}this.slonceN=o,this.swiec=o.y>-.012||d>0,o.y>-.012?(r.uSl.value.copy(o),r.uSlE.value.set(h[0],h[1],h[2]).multiplyScalar(120*p)):(r.uSl.value.copy(O0),r.uSlE.value.set(.55,.72,1).multiplyScalar(.0055*d)),r.uTarcza.value.set(h[0],h[1],h[2]).multiplyScalar(5200);let v=this.uSuma,m=this.D.progi,g=M=>[M[0],Math.log2(M[1]/M[0]+1),0,0];v.uZ0.value=l,v.uZ1.value=c||l,v.uZ2.value=u,v.uZ3.value=f||u,v.uWg.value.set(i[1],i[3],1,a),v.uGr0.value.set(...g(m[0])),v.uGr1.value.set(...g(m[1])),this.pas(this.m.suma,this.rLm),r.uLm.value=this.rLm.texture,this.sondy(i,a);let _=this.D.niebo;return this.amb=[0,1,2].map(M=>(_[i[0]][M]*i[1]+_[i[2]][M]*i[3])/Mu),this.uN.uAmbN.value.set(...this.amb).addScalar(2e-5),t?this.kaf<0&&(this.kaf=0,this.kafN=8,this.kafK=Ui(16,this.P.kroki)):(this.rysujNiebo(this.P.kroki>30?12:this.P.kroki),this.kaf=this.P.kroki>30?0:-1,this.kafN=24,this.kafK=this.P.kroki),r.uMokro.value=this.mokro*Rt(Ni(7.7,6.8,e)*Ni(4,5.5,e),Ni(19.1,20.2,e),e<5.5?1:0),this.zmianaC=!0,this.lustro.sala=null,this.R.setRenderTarget(null),!0}static async dane(e){let[t,n]=await Promise.all([fetch(e("swiatlo.json")).then(a=>{if(!a.ok)throw Error("swiatlo.json "+a.status);return a.json()}),fetch(e("sondy.webp")).then(a=>{if(!a.ok)throw Error("sondy.webp "+a.status);return a.blob()})]),i=await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=Object.assign(document.createElement("canvas"),{width:i.width,height:i.height}),o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(i,0,0),t.surowe=o.getImageData(0,0,i.width,i.height).data,t.szerS=i.width,i.close(),r.width=0;{let a=t.surowe,l=t.W[0]*t.W[1]*t.W[2],c=t.pory.length+2,u=t.wiersze*t.szerS*4,f=[];for(let h=0;h<l;h++)for(let d=0;d<c;d++){let p=d*u+h*4;if(a[p]|a[p+1]|a[p+2]){f.push(h);break}}t.uzyte=Int32Array.from(f)}return t.dek=t.progi.map(([a,l])=>Float32Array.from({length:256},(c,u)=>(2**(u/255*Math.log2(l/a+1))-1)*a)),t}ustawDane(e){this.D=e;let t=()=>{let r=this.r(new Bs(new Uint16Array(e.W[0]*e.W[1]*e.W[2]*4),...e.W));return Object.assign(r,{type:pn,format:sn,minFilter:pt,magFilter:pt,unpackAlignment:1}),r};this.U.uS0.value=t(),this.U.uS1.value=t(),this.U.uSW.value.set(...e.W);let n=new Float32Array(e.sale.length*16);e.sale.forEach((r,o)=>n.set([...r.o,r.c,...r.l.map(a=>1/a),r.s,...r.a,0,...r.n,0],o*16));let i=this.U.uPok.value=this.r(new bi(n,4,e.sale.length,sn,Gt));i.needsUpdate=!0,this.rLm=this.cel2(2048*this.P.mapa,(e.wys+e.teren)*this.P.mapa)}sondy(e,t){let n=this.D,i=n.uzyte,r=i.length,o=n.surowe,a=n.wiersze*n.szerS*4,l=n.pory.length+2,c=[[e[0],e[1],0],[e[2],e[3],0],[l-2,1,1],[l-1,t,1]].filter(p=>p[1]>0),u=this.SA||=new Float32Array(n.W[0]*n.W[1]*n.W[2]*6),f=this.U.uS0.value.image.data,h=this.U.uS1.value.image.data,d=Or.toHalfFloat;u.fill(0);for(let[p,v,m]of c){let g=n.dek[m],_=p*a,M=(l+p)*a;for(let y=0;y<r;y++){let S=i[y]*6,b=i[y]*4,x=g[o[_+b]]*v,w=g[o[_+b+1]]*v,R=g[o[_+b+2]]*v,A=.2126*x+.7152*w+.0722*R;A<=0||(u[S]+=x,u[S+1]+=w,u[S+2]+=R,u[S+3]+=(o[M+b]/127.5-1)*A,u[S+4]+=(o[M+b+1]/127.5-1)*A,u[S+5]+=(o[M+b+2]/127.5-1)*A)}}for(let p=0;p<r;p++){let v=i[p]*6,m=i[p]*4,g=.2126*u[v]+.7152*u[v+1]+.0722*u[v+2];if(g<1e-7){f[m]=f[m+1]=f[m+2]=h[m]=h[m+1]=h[m+2]=0;continue}f[m]=d(u[v]),f[m+1]=d(u[v+1]),f[m+2]=d(u[v+2]),h[m]=d(u[v+3]/g),h[m+1]=d(u[v+4]/g),h[m+2]=d(u[v+5]/g)}this.U.uS0.value.needsUpdate=this.U.uS1.value.needsUpdate=!0}natezenie(e,t){let n=this.D.sale[t],i=this.SA;if(!i)return[1,1,1];let r=e.x*n.c+e.z*n.s,o=-e.x*n.s+e.z*n.c,a=[(r-n.o[0])/n.l[0],t?(e.y-n.o[1])/n.l[1]:.3,(o-n.o[2])/n.l[2]].map((u,f)=>n.a[f]+bu(Da(u*n.n[f]),0,n.n[f]-1)),l=this.D.W,c=(a[0]+l[0]*(a[1]+l[1]*a[2]))*6;return[i[c],i[c+1],i[c+2]]}material(e,t,n=!1){let i=e.uuid+t+n;if(this.pamM.has(i))return this.pamM.get(i);let r=e.name,o=this.J,a=qb(r),l={JAK:o},c={...this.U,map:Y(e.map||this.jednolita(e.color)),uR:Y(a[1]),uRel:Y(o>=2&&a[2]||0),uMet:Y(0),uBar:Y(/^(w_|pcv|wykl|tark|guma|lastr|plytki_(?!wej|schody)|pan|park|podl|arena|tynk|sufit|filar|kaset|drewno|parapet_w|nosek|rama|pasek|luksf)/.test(r)?.66:1),uMat:Y(Hn(a[3]||0,a[4]||0,0,0))},u=h0,f=!1,h=e.side,d={};e.map&&(e.map.anisotropy=o>=2?8:4),r==="woda"?(u=yu,l.WODA=1,f=!0):r==="szklo"?(u=yu,l.OBUSTRONNE=l.SZYBA=1,f=!0,h=Mt):r==="siatka"?(u=yu,l.SIATKA=1,f=!0,h=Mt,d.SIATKA=1):r==="firana"||r==="siatka_okno"?(l.TKANINA=l.OBUSTRONNE=1,f=!0,h=Mt,c.uMat.value.set(...r==="firana"?[.88,.88,.85,1]:[.9,.9,.87,.24]),r==="firana"?d.TKANINA=1:d.brak=1):r==="liscie"?(l.LISCIE=l.OBUSTRONNE=l.BARWA=1,d.LISCIE=1,h=dn,e.map.anisotropy=2):t==="teren"?(l.TEREN=1,e.vertexColors&&(l.BARWA=1),/trawa|sucha/.test(r)&&l.BARWA&&(l.TRAWNIKT=1,c.uMat.value.z=/sucha/.test(r)?1:0,c.uMat.value.w=this.P.trawa?1:0)):t==="arch"?l.ARCH=1:r==="paleta"?(l.MEBEL=1,c.uMr=Y(e.roughnessMap),c.uEm=Y(e.emissiveMap)):r==="szklo_slepe"?(u=f0,l.SLEPE=l.OBUSTRONNE=1):c.uR.value=.85,(l.ARCH||l.TEREN)&&(c.uLmR=Y(Ln(this.rLm.width,this.rLm.height)));let p=mi+Ia+Pa+(o||f||l.SLEPE?c0:"")+(o?u0:La)+(l.TRAWNIKT?gd:"")+(l.LISCIE?md:""),v=this.r(new Jt({name:r,glslVersion:fi,defines:l,uniforms:c,vertexShader:mi+_u+l0,fragmentShader:p+u,transparent:f,depthWrite:!f,side:h,alphaToCoverage:!!l.LISCIE&&o===1,...f?{blending:na,blendSrc:Hr,blendDst:ia}:{blending:Cn}})),m=(M,y)=>this.r(new Jt({name:"g_"+r,glslVersion:fi,defines:{JAK:o,...d,...M},uniforms:{...this.U,map:c.map},vertexShader:mi+_u+d0,fragmentShader:mi+(d.LISCIE?md:"")+p0,side:y,blending:Cn})),g=!!Object.keys(d).length,_={m:v,g:f||o<2?null:m({},h),c:f&&!g||d.brak?null:m({CIENIE:1},t==="arch"||g&&!d.LISCIE?Mt:dn),przezr:f,alfa:g};return this.pamM.set(i,_),_}jednolita(e){let t=this.r(new bi(new Uint8Array([e.r*255,e.g*255,e.b*255,255]),1,1));return t.needsUpdate=!0,t}dodaj(e,t,{inst:n,kula:i,rodz:r="mgc",kolej:o=0,wew:a=!1,lod:l=0}={}){let c={},u={m:this.scena,g:this.sG,c:this.sC};for(let f of r){if(!t[f])continue;let h;n?(h=new ks(e,t[f],0),h.instanceMatrix=n,h.count=n.count):h=new zt(e,t[f]),h.matrixAutoUpdate=h.matrixWorldAutoUpdate=!1,i?n?h.boundingSphere=i:e.boundingSphere=i:h.frustumCulled=!1,h.renderOrder=f==="m"?t.przezr?60:o:0,h.userData.wew=a,u[f].add(h),c[f]=h}return c.c&&(c.c.userData.lod=l),c}rzut(e){let t=new Xi,n=this.cel2(2048,1024,{type:this.J>=2?Gt:pn,depthBuffer:!0,minFilter:$e,magFilter:$e}),i=this.R;for(let{geo:r,nazwa:o}of e){let a=new zt(r,this.r(new Jt({glslVersion:fi,defines:r.attributes.color?{BARWA:1}:{},uniforms:{uTr:Y(/trawa|sucha/.test(o)?1:0)},vertexShader:I0,fragmentShader:L0,side:Mt,blending:Cn})));a.frustumCulled=!1,t.add(a)}i.setRenderTarget(n),i.setClearColor(0,0),i.clear(),i.render(t,this.kam),i.setRenderTarget(null),this.U.uWys.value=n.texture,this.P.trawa&&this.trawa(...this.P.trawa),this.P.pyl&&this.pyl(this.P.pyl)}trawa(e,t){let n=[],i=[];for(let h=0;h<11;h++){let d=n.length/3;n.push(-1,0,h,1,0,h,-1,.55,h,1,.55,h,0,1,h),i.push(d,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4)}let r=this.r(new $o);r.setAttribute("position",new nt(new Float32Array(n),3)),r.setIndex(i);let o=Math.ceil(t/e),a=[];for(let h=-o;h<o;h++)for(let d=-o;d<o;d++)_d(h,d)<o&&a.push(h,d);r.setAttribute("aZ",new fn(new Float32Array(a),2)),r.instanceCount=a.length/2;let l=this.D,c=l.wys+l.teren,u=this.r(new Jt({glslVersion:fi,defines:{JAK:this.J},uniforms:{...this.U,uPole:Y(e),uBok:Y(t),uTer:Y(Ln(l.wys/c,l.teren/c))},vertexShader:mi+_u+Ia+gd+N0,fragmentShader:mi+(this.J?"":La)+D0,side:Mt,blending:Cn})),f=this.trawaO=new zt(r,u);f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.renderOrder=5,this.scena.add(f)}pyl(e){let t=this.r(new Pt),n=new Float32Array(e*3).map(()=>Math.random());t.setAttribute("position",new nt(n,3)),t.setAttribute("aZ",new nt(n,3));let i=this.r(new Jt({glslVersion:fi,defines:{JAK:this.J},uniforms:{...this.U},vertexShader:mi+Ia+U0,fragmentShader:mi+F0,transparent:!0,depthWrite:!1,blending:na,blendSrc:Hr,blendDst:Hr})),r=this.pylO=new Gs(t,i);r.frustumCulled=!1,r.renderOrder=70,r.matrixAutoUpdate=!1,this.scena.add(r)}rysujCien(e,t,n){let i=this.C[e],r=i.k,o=this.U.uSl.value,a=this.R,l=new wt(o.z,0,-o.x).normalize(),c=new wt().crossVectors(o,l).normalize(),u=[-n,-n,-90],f=[n,n,60];if(n){let h=2*n/i.n,d=Da(t.dot(l)/h)*h,p=Da(t.dot(c)/h)*h,v=t.dot(o);t=new wt().addScaledVector(l,d).addScaledVector(c,p).addScaledVector(o,v)}else{u=[1e9,1e9,1e9],f=[-1e9,-1e9,-1e9];for(let h of[-124,124])for(let d of[-3,24])for(let p of[-64,64])[l,c,o].forEach((v,m)=>{let g=v.x*h+v.y*d+v.z*p;u[m]=Ui(u[m],g),f[m]=Rt(f[m],g)});t=new wt,u[2]-=5,f[2]+=20}r.left=u[0],r.right=f[0],r.bottom=u[1],r.top=f[1],r.near=0,r.far=f[2]-u[2],r.updateProjectionMatrix(),r.matrixWorld.makeBasis(l,c,o).setPosition(t.clone().addScaledVector(o,f[2])),r.matrixWorldInverse.copy(r.matrixWorld).invert(),this.U["uCR"+e].value.set(f[0]-u[0],f[1]-u[1],r.far,i.n),this.U["uCM"+e].value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);for(let h of this.sC.children)h.visible=!h.userData.ukryta&&!(e?h.userData.wew||h.userData.lod===1:h.userData.niewidac);a.setRenderTarget(i.r),a.clear(),a.render(this.sC,r),a.setRenderTarget(null)}odswiezCienie(){if(!this.swiec)return;let e=this.kam.position,t=this.C,n=new wt(0,0,-1).applyQuaternion(this.kam.quaternion);n.y=0;let i=this.P.bok,r=e.clone().addScaledVector(n,7);this.zmianaC&&(this.rysujCien(1,null,0),this.zmianaD=!0,this.zmianaC=!1),(this.zmianaD||t[0].p.distanceTo(r)>4.5)&&(this.rysujCien(0,r,i),t[0].p.copy(r)),this.zmianaD=!1}odbicia(e){let t=this.P.kostka,n=this.lustro,i=this.U,r=this.R;if(t){if(!e){i.uKO.value.z=0,n.sala=null;return}if(n.rt||(n.rt=this.r(new xs(t,{type:pn,generateMipmaps:!0,minFilter:Pn})),n.kam=new ds(.05,300,n.rt),n.kam.coordinateSystem=r.coordinateSystem,n.kam.updateCoordinateSystem(),i.uKO.value.w=Math.log2(t)-1),e!==n.sala){n.sala=e,n.faza=0,i.uKO.value.z=0;let o=0,a=1,l=0;e.obrys.forEach(([f,h],d)=>{let[p,v]=e.obrys[(d+1)%e.obrys.length],m=_d(p-f,v-h);m>o&&(o=m,a=(p-f)/m,l=(v-h)/m)});let c=e.obrys.map(([f,h])=>f*a+h*l),u=e.obrys.map(([f,h])=>-f*l+h*a);i.uKO.value.x=a,i.uKO.value.y=l,i.uKA.value.set(Ui(...c),e.y,Ui(...u)),i.uKB.value.set(Rt(...c),e.y1,Rt(...u)),n.kam.position.set(e.start[0],(e.ys??e.y)+Ui(1.5,(e.y1-e.y)/2),e.start[1]),n.kam.updateMatrixWorld(!0),i.uKS.value.copy(n.kam.position)}if(n.faza<6){let o=[i.uAO.value,i.uSSR.value,i.uPrzed.value],a=i.uRoz.value.clone(),l=[this.trawaO,this.pylO].filter(Boolean);i.uAO.value=this.biel,i.uSSR.value=0,i.uKostka.value=this.pustaK,i.uPrzed.value=this.czern,i.uRoz.value.set(t,t),i.uMaks.value=60;for(let c of l)c.visible=!1;n.rt.texture.generateMipmaps=n.faza===5,r.setRenderTarget(n.rt,n.faza),r.clear(),r.render(this.scena,n.kam.children[n.faza++]),r.setRenderTarget(null),[i.uAO.value,i.uSSR.value,i.uPrzed.value]=o,i.uRoz.value.copy(a),i.uMaks.value=6e3;for(let c of l)c.visible=!0;i.uKostka.value=n.rt.texture}else i.uKO.value.z+=(1-i.uKO.value.z)*.12}}rozmiar(e,t,n){let i=this.R,r=this.J,o=Ui(n,this.P.ostrosc),a=this.skala,l=g=>Rt(2,Math.round(g));i.setPixelRatio(1);let c=l(e*o*a),u=l(t*o*a),f=r>=2?l(e*o):c,h=r>=2?l(t*o):u;if(this.rw===c&&this.rh===u&&this.W===f&&this.H===h)return;i.setSize(f,h,!1),this.W=f,this.H=h,this.rw=c,this.rh=u;for(let g of this.cele||[])g.dispose();if(this.cele=[],this.U.uRoz.value.set(c,u),this.nowa=3,r<1)return;let d=(...g)=>{let _=this.nowyCel(...g);return this.cele.push(_),_},p={minFilter:$e,magFilter:$e};if(r===1)this.rK=d(c,u,{depthBuffer:!0,samples:4});else{let g=this.D2=new $n(c,u,In);g.minFilter=g.magFilter=$e,this.rG=d(c,u,{type:Kt,depthBuffer:!0,depthTexture:g,...p}),this.rK=d(c,u,{depthBuffer:!0,depthTexture:g,...p});let _=Rt(1,c>>1),M=Rt(1,u>>1);this.rGl=d(_,M,{type:Gt,format:ms,...p}),this.rAO=[0,1].map(()=>d(_,M,{type:Kt,format:ms})),this.rSn=[d(_,M),d(_,M)],this.rZ=d(c,u,p),this.rH=[0,1].map(()=>d(f,h,{generateMipmaps:!0,minFilter:Pn})),this.U.uGl.value=this.rGl.texture}this.rL=[0,1].map(()=>d(Rt(2,f>>3),Rt(2,h>>3)));let v=f,m=h;this.rB=[];for(let g=0;g<this.P.poswiata;g++)v=Rt(2,v>>1),m=Rt(2,m>>1),this.rB.push([d(v,m),d(v,m)])}klatka(e,t){let{R:n,U:i,kam:r,m:o,J:a}=this,l=this.klatkaN++,c=this.nowa>0;this.czasM+=e,i.uCzas.value=this.czasM,i.uKlatka.value=a>=2?l%64:0,n.info.reset(),r.updateMatrixWorld(!0);let u=t.sala?1:0;this.wnetrze+=(u-this.wnetrze)*Ui(1,e*2.5),c&&(this.wnetrze=u),i.uWnetrze.value=u;let f=i.uAO.value;i.uAO.value=this.biel,this.kaf>=0&&(this.rysujNiebo(this.kafK,this.kaf,this.kafN),++this.kaf>=this.kafN&&(this.kaf=-1)),this.odswiezCienie(),this.odbicia(t.lot?null:t.sala),i.uAO.value=f;let h=this.natezenie(r.position,t.sala?t.nr:0);this.trawaO&&(this.trawaO.visible=r.position.y<14&&!t.bezTrawy),this.pylO&&(i.uPylu.value=this.wnetrze*.9+.12),n.setClearColor(0,a?0:1);let d=.22+.5*this.wnetrze,p=Rt(1e-5,.2126*h[0]+.7152*h[1]+.0722*h[2]),v=h.map(U=>bu((p/Rt(U,1e-5))**d,.6,1.7)),m=i.uSlE.value,g=(.2126*m.x+.7152*m.y+.0722*m.z)*(.25+.4*Rt(0,i.uSl.value.y)),_=Math.log2((p*(.42*this.wnetrze+.22*(1-this.wnetrze))+g*.22*(1-this.wnetrze))/Mu),M=.2126*v[0]+.7152*v[1]+.0722*v[2],y=c?1:1-Fa(-e*1.6);if(this.wb||=new wt(1,1,1),this.wb.lerp(new wt(...v).multiplyScalar(1/M),y),i.uWBp.value.set(c?_:i.uWBp.value.x+(_-i.uWBp.value.x)*y,.9*this.wnetrze),a===0){let U=bu(_,-7.5,3.6);this.eks=this.eks===void 0||c?U:this.eks+(U-this.eks)*(1-Fa(-e*1.8)),i.uEksp.value.copy(this.wb).multiplyScalar(2**(-this.eks*.92-1.05)*(1+.35*i.uNoc.value*(1-this.wnetrze))),n.setRenderTarget(null),n.clear(),n.render(this.scena,r),this.nowa=Rt(0,this.nowa-1);return}if(a===1)n.setRenderTarget(this.rK),n.clear(),n.render(this.scena,r);else{let U=r.projectionMatrix,k=U.elements,B=k[8],$=k[9];this.VPnj.multiplyMatrices(U,r.matrixWorldInverse),c&&this.VPnjO.copy(this.VPnj),o.taa.uniforms.uVPo.value.copy(this.VPnj).invert();let W=(Ne,et)=>{let Ge=1,Ct=0;for(;Ne>0;)Ge/=et,Ct+=Ge*(Ne%et),Ne=Da(Ne/et);return Ct-.5},Z=W(l%16+1,2),se=W(l%16+1,3);k[8]+=2*Z/this.rw,k[9]+=2*se/this.rh,r.projectionMatrixInverse.copy(U).invert(),o.taa.uniforms.uJit.value.set(-Z/this.rw,-se/this.rh),i.uPr.value.copy(U),i.uVPo.value.multiplyMatrices(r.matrixWorld,r.projectionMatrixInverse),i.uVPp.value.copy(this.VPnjO);let pe=this.rH[l&1],Oe=this.rH[1-(l&1)];i.uPrzed.value=Oe.texture,n.setRenderTarget(this.rG),n.clear(),n.render(this.sG,r),o.liniowa.uniforms.uD.value=this.D2,this.pas(o.liniowa,this.rGl);let q=o.ao.uniforms,re=Math.tan(r.fov*wu/2);q.uNo.value=this.rG.texture,q.uWid.value.copy(r.matrixWorldInverse),q.uRzut.value.x=re*r.aspect,q.uRzut.value.y=re,this.pas(o.ao,this.rAO[0]);let _e=o.rozmyj.uniforms;_e.uA.value=this.rAO[0].texture,_e.uKr.value.set(1/this.rGl.width,0),this.pas(o.rozmyj,this.rAO[1]),_e.uA.value=this.rAO[1].texture,_e.uKr.value.set(0,1/this.rGl.height),this.pas(o.rozmyj,this.rAO[0]),i.uAO.value=this.rAO[0].texture,i.uSSR.value=c?0:1,n.setRenderTarget(this.rK),n.clear(!0,!1,!1),n.render(this.scena,r),i.uSSR.value=0;let Se=o.snopy.uniforms,le=this.wnetrze,ke=this.amb;Se.uMg.value.set(.0011,.0024*(.4+1.5*Ni(10.5,6.8,this.godz)*Ni(4,6,this.godz)),3.2,le>.5?45:95),Se.uMgP.value.set(.0065*le,le),Se.uMgZ.value=1.2;{let Ne=this.D.latarnie||[],et=i.uLampy.value.y,Ge=r.position;if(Se.uLatN.value=0,et>.01&&Ne.length){let Ct=Ne.map(at=>[_d(at[0]-Ge.x,at[1]-Ge.y,at[2]-Ge.z),at]).sort((at,an)=>at[0]-an[0]).slice(0,16);Ct.forEach(([,at],an)=>Se.uLat.value[an].set(...at)),Se.uLatN.value=Ct.length,Se.uLatK.value.set(1,.74,.45).multiplyScalar(et*9e-4*(1-.85*le))}}Se.uMgA.value=1-le,Se.uMgK.value.set(...ke.map(Ne=>Ne*.55)),Se.uMgW.value.set(...h.map(Ne=>Ne/Mu*.16)),this.pas(o.snopy,this.rSn[0]);{let Ne=o.rozmyj4.uniforms,[et,Ge]=this.rSn;Ne.uA.value=et.texture,Ne.uKr.value.set(1/et.width,0),this.pas(o.rozmyj4,Ge),Ne.uA.value=Ge.texture,Ne.uKr.value.set(0,1/et.height),this.pas(o.rozmyj4,et)}let _t=o.zloz.uniforms;_t.uKol.value=this.rK.texture,_t.uSn.value=this.rSn[0].texture,_t.uD.value=this.D2,this.pas(o.zloz,this.rZ);let Pe=o.taa.uniforms;Pe.uKol.value=this.rZ.texture,Pe.uHist.value=Oe.texture,Pe.uD.value=this.D2,Pe.uNowa.value=c?1:0,i.uPrzed.value=this.czern,this.pas(o.taa,pe),this.VPnjO.copy(this.VPnj),k[8]=B,k[9]=$,r.projectionMatrixInverse.copy(U).invert(),this.wynik=pe}let S=a===1?this.rK:this.wynik,b=o.wdol.uniforms,x=this.rB,w=S;x.forEach(([U],k)=>{b.uA.value=w.texture,b.uPierw.value=k?0:1,this.pas(o.wdol,U),w=U});let R=o.oko.uniforms;R.uA.value=x[Ui(4,x.length-1)][0].texture,R.uPop.value=this.rOko[l&1].texture,R.uDt.value=e,R.uPada.value.set(_,.62-.12*this.wnetrze),R.uNowa.value=c?1:0,this.pas(o.oko,this.rOko[1-(l&1)]);{let[U,k]=this.rL,B=o.srednia.uniforms,$=1.35,W=(Z,se,pe,Oe,q)=>{B.uA.value=Z.texture,B.uKr.value.set(pe*$/U.width,Oe*$/U.height),B.uAB.value=q,this.pas(o.srednia,se)};o.jasnosc.uniforms.uA.value=x[1][0].texture,this.pas(o.jasnosc,U),W(U,k,1,0,0),W(k,U,0,1,1),W(U,k,1,0,0),W(k,U,0,1,0)}let A=o.wgore.uniforms,I=x[x.length-1][0];for(let U=x.length-2;U>=0;U--)A.uA.value=I.texture,A.uB.value=x[U][0].texture,A.uW.value=.62,this.pas(o.wgore,x[U][1]),I=x[U][1];let P=o.koniec.uniforms;P.uKol.value=S.texture,P.uBl.value=I.texture,P.uBl2.value=x[2][0].texture,P.uOko.value=this.rOko[1-(l&1)].texture,P.uLok.value=this.rL[0].texture,P.uWB.value.copy(this.wb),P.uLokK.value.z=.35*this.wnetrze,P.uLokK.value.w=Rt(1-this.wnetrze,i.uNoc.value),P.uEf.value.y=.035+.027*this.wnetrze;let L=new wt().copy(r.position).addScaledVector(i.uSl.value,500).project(r),F=L.z<1&&i.uNoc.value<.5&&co(L.x)<1.15&&co(L.y)<1.15;P.uFl.value.set(L.x*.5+.5,L.y*.5+.5,F&&a>=2?.8*Ni(1.15,.8,Rt(co(L.x),co(L.y))):0),this.pas(o.koniec,null),this.nowa=Rt(0,this.nowa-1)}sprawdz(){if(!this.J)return!0;let e=new Uint16Array(4);this.R.readRenderTargetPixels(this.rOko[this.klatkaN&1],0,0,1,1,e);let t=Or.fromHalfFloat(e[0]);return t>-20&&t<20&&t!==0}};var Kb="46ee8a77",jb={},ye=s=>document.getElementById(s)||(jb[s]||=document.createElement("button")),xo=matchMedia("(pointer: coarse)").matches,$s=new URLSearchParams(location.search),Ld=(s,e="Nie uda\u0142o si\u0119 uruchomi\u0107")=>{ye("start").textContent=e,ye("blad").textContent=s},X0=(s,e)=>{try{if(e===void 0)return localStorage[s];e===""?delete localStorage[s]:localStorage[s]=e}catch{}};function q0(){let s="",e=!1;try{let t=document.createElement("canvas").getContext("webgl2"),n=t.getExtension("WEBGL_debug_renderer_info");s=String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER)),e=!!t.getExtension("EXT_color_buffer_float"),t.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return!e||/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s)?0:xo?/apple|adreno.*(7[3-9]|8)\d\d?|immortalis|mali-g(7[1-9]\d|[89]\d\d)/i.test(s)?1:0:/rtx|rx (6[6-9]|7\d|9\d)\d\d|apple m\d+ (pro|max|ultra)|arc.* b?[ab]?[57]\d\d/i.test(s)?3:/intel/i.test(s)&&!/iris.*xe|arc/i.test(s)?1:2}var K0={min:0,max:3,0:0,1:1,2:2,3:3}[$s.get("jakosc")],j0={0:0,1:1,2:2,3:3}[X0("zseJakosc")],Qs=K0===void 0&&j0===void 0,Y0=K0??j0??q0(),go;try{go=new Gc({canvas:ye("widok"),antialias:Y0===0||xo,powerPreference:"high-performance",stencil:!1})}catch(s){throw Ld("Ta przegl\u0105darka nie w\u0142\u0105czy\u0142a grafiki 3D (WebGL). W\u0142\u0105cz w jej ustawieniach przyspieszenie sprz\u0119towe albo otw\xF3rz stron\u0119 w innej przegl\u0105darce."),s}go.domElement.addEventListener("webglcontextlost",()=>{ye("powitanie").hidden=!1,ye("hud").hidden=!0,ye("start").disabled=!0,Ld("Urz\u0105dzeniu zabrak\u0142o pami\u0119ci na grafik\u0119. Zamknij inne karty i od\u015Bwie\u017C stron\u0119.","Obraz si\u0119 zatrzyma\u0142")});var Td=!1;go.debug.onShaderError=(s,e,t,n)=>{Td=!0;for(let i of[t,n]){let r=s.getShaderInfoLog(i);r?.trim()&&console.error("shader",r.slice(0,900),$s.has("shader")?s.getShaderSource(i).split(`
`).map((o,a)=>`${a+1}: ${o}`).join(`
`):"")}s.getProgramParameter(e,s.LINK_STATUS)||console.error("program",s.getProgramInfoLog(e)?.slice(0,900))};var xn=new qt(72,1,.06,700);xn.rotation.order="YXZ";var Xe=null,Nd=null,ho=s=>"model/"+s,Au=()=>{xn.aspect=innerWidth/innerHeight,xn.updateProjectionMatrix(),Xe?.rozmiar(innerWidth,innerHeight,devicePixelRatio)};addEventListener("resize",Au);var En=[],vo,Xa=!1,on=!1,As=!1,po=null,Gn=null,Z0=new Set,Oa=[],Ts=[],be={p:new N,vy:0,yaw:0,pitch:0,ziemia:!1},qa=1.62,Ba=.24,Tu=s=>({A0:"Parter A",A1:"I pi\u0119tro A",A2:"II pi\u0119tro A",A3:"III pi\u0119tro A",Ak:"Klatki schodowe",Bk:"Klatki schodowe",B0:"Piwnica B",B1:"I p\xF3\u0142pi\u0119tro B",B2:"II p\xF3\u0142pi\u0119tro B",B3:"III p\xF3\u0142pi\u0119tro B",C0:"TELE i \u0142\u0105cznik (C)",D0:"Dawna sala gimnastyczna i orkiestra (D)",G0:"Hala sportowa \u2013 parter",G1:"Hala sportowa \u2013 pi\u0119tro",Gk:"Hala sportowa \u2013 klatki schodowe",F0:"Internat \u2013 niski parter",F1:"Internat \u2013 sto\u0142\xF3wka",E0:"Internat \u2013 dolny hol",E1:"Internat \u2013 parter",Ek:"Internat \u2013 schody"})[s]||s,Yb={pomiar:"zmierzone",zdjecia:"odtworzone ze zdj\u0119\u0107",umowne:"uk\u0142ad umowny, bez zdj\u0119\u0107"},Zb=s=>s.warstwa==="umowne"&&s.zrodla.some(e=>e.startsWith("www:"))?"uk\u0142ad umowny, wyposa\u017Cenie wed\u0142ug zdj\u0119\u0107":Yb[s.warstwa],mo=[],J0=[],Ed=new Map,$0=[0,0,0,0];function B0(s,e,t,n){let i=s.index.array,r=s.attributes,o=r.uv,a=r.position,l=m=>Math.min(i[m],i[m+1],i[m+2]),c=m=>Math.max(i[m],i[m+1],i[m+2]),u=new Map,f=[],h=0,d=0,p=(m,g)=>(u.has(m)||u.set(m,[u.size,g]),u.get(m)[0]);for(;h<i.length;){if(o.getY(i[h])>.75&&o.getX(i[h])<.5){h<n*3&&f.push(p(i[h]),p(i[h+1]),p(i[h+2])),h+=3;continue}let m=h,g=l(h),_=c(h);for(h+=3;h<i.length&&l(h)<=_&&l(h)>=g;)_=Math.max(_,c(h)),h+=3;if(d++%e)continue;let M=[0,0,0];for(let y=g;y<=_;y++)M[0]+=a.getX(y),M[1]+=a.getY(y),M[2]+=a.getZ(y);for(let y=0;y<3;y++)M[y]/=_-g+1;for(let y=m;y<h;y++)f.push(p(i[y],M))}let v=new Pt;for(let[m,g]of Object.entries(r)){let _=new g.array.constructor(u.size*g.itemSize),M=new nt(_,g.itemSize,g.normalized);for(let[y,[S,b]]of u)for(let x=0;x<g.itemSize;x++)_[S*g.itemSize+x]=m==="position"&&b?b[x]+(g.getComponent(y,x)-b[x])*t:g.array[y*(g.isInterleavedBufferAttribute?g.data.stride:g.itemSize)+(g.offset||0)+x];v.setAttribute(m,M)}return v.setIndex(f),v}function Jb(s,e){let t=new Map,n=s.parser.associations,i=new Map,r=e.wys/(e.wys+e.teren),o=1-r;for(let p=0;p<e.wezly.length;p+=4)i.set(e.wezly[p],p);s.scene.updateMatrixWorld(!0);let a=p=>{for(let v=p;v;v=v.parent){let m=n.get(v)?.nodes;if(i.has(m))return e.wezly.slice(i.get(m)+1,i.get(m)+4)}return[0,0,0]},l=p=>{for(let v=p;v;v=v.parent)if(n.get(v)?.nodes!==void 0)return v.name;return""};s.scene.traverse(p=>{if(p.name.startsWith("drzwi|")||p.name.startsWith("ryba|"))return(p.name[0]==="d"?Oa:Ts).push(p);if(!p.isMesh)return;let v=p,m="",g="";for(;v;v=v.parent){if(v.name.startsWith("drzwi|")||v.name.startsWith("ryba|"))return;v.userData.warstwa&&(m=v.userData.warstwa,g=v.name.slice(0,-m.length-1))}let _=p.material,M=_.name.startsWith("teren"),y=!M&&!!p.geometry.attributes.uv1,S=p.matrixWorld.elements,b=p.geometry.clone(),x=b.attributes.position.count,w=M?"teren":y?"arch":"mebel",R=0,A=!1,I=-1;if(_.name==="szklo_slepe"){b.computeBoundingBox();let U=b.boundingBox,k=Math.hypot(S[0],S[1],S[2]),B=(U.max.x-U.min.x)/2*k,$=U.max.y-U.min.y,W=(U.max.x+U.min.x)/2,Z=b.attributes.position,se=new Float32Array(x*2),pe=new Float32Array(x*4),Oe=q=>{let re=Math.sin(S[12]*12.9+S[13]*78.2+S[14]*37.7+q*51.3)*43758.5;return re-Math.floor(re)};for(let q=0;q<x;q++)se[q*2]=(Z.getX(q)-W)*k,se[q*2+1]=Z.getY(q)-U.min.y,pe.set([B,$,Oe(1),Oe(2)],q*4);b.setAttribute("uv",new nt(se,2)),b.setAttribute("aOk",new nt(pe,4))}if(w==="mebel"){let[U,k,B]=a(p),$=b.attributes.normal,W=new Uint16Array(x*2);for(let Z=0;Z<x;Z++){let se=U===k||$.getZ(Z)>=-.02;W[Z*2]=se?U:k,W[Z*2+1]=_.name==="szklo"?se?k:U:B}b.setAttribute("aP",new nt(W,2)),R=U||k,A=!U||!k,R||(I=Math.min(2,Math.max(0,Math.floor((S[12]+120)/80)))+3*(S[14]>=0?1:0))}else{let U=b.attributes.uv1,k=new Float32Array(x*2);for(let B=0;B<x;B++)k[B*2]=U.getX(B),k[B*2+1]=M?r+U.getY(B)*o:U.getY(B)*r;b.setAttribute("uv1",new nt(k,2))}l(p).startsWith("oczko")&&$0.splice(0,4,S[12],S[13]-.115,S[14],1);let P=l(p).startsWith("drzewo"),L=P?[Math.min(5,Math.max(0,Math.floor((S[12]+120)/40))),Math.min(3,Math.max(0,Math.floor((S[14]+60)/30)))]:null,F=P?[[b,1],[B0(b,4,1.95,160),2]]:[[b,0]];P&&!Ed.has(p.geometry.uuid)&&Ed.set(p.geometry.uuid,{g:B0(b,12,3,40),m:_});for(let[U,k]of F){U.applyMatrix4(p.matrixWorld);let B=[_.uuid,w,m,R,R?A:I,R||I<0?"":g,k,L].join();t.has(B)||t.set(B,{m:_,rodzaj:w,warstwa:m,sala:R,zew:A,pole:I,lod:k,kom:L,l:[]}),t.get(B).l.push(U)}});let c=function(){this.array=null},u=p=>{let v=p.attributes.normal,m=v.count,g=new Int8Array(m*4),_=p.attributes.uv,M=new Uint16Array(m*2),y=!0;for(let S=0;S<m;S++){g[S*4]=Math.round(v.getX(S)*127),g[S*4+1]=Math.round(v.getY(S)*127),g[S*4+2]=Math.round(v.getZ(S)*127);let b=_.getX(S),x=_.getY(S);(b<0||x<0||b>1||x>1)&&(y=!1),M[S*2]=b*65535+.5,M[S*2+1]=x*65535+.5}p.setAttribute("normal",new nt(g,4,!0)),y&&p.setAttribute("uv",new nt(M,2,!0))},f=(p,v)=>{p.computeBoundingSphere();for(let m of[...Object.values(p.attributes),p.index])m?.onUpload(c);v.geo=p,v.kula=p.boundingSphere,v.l=void 0,mo.push(v)},h={};for(let p of t.values()){let v=mf(p.l);if(p.rodzaj!=="mebel"){let m=new Pt;for(let g of["position","normal"])m.setAttribute(g,v.attributes[g].clone());m.setIndex(v.index.clone()),(h[p.warstwa]||=[]).push(m),p.rodz="m",p.m0=p.m}else u(v);p.kolej={teren:2,arch:0,mebel:1}[p.rodzaj],p.rodzaj==="teren"&&J0.push({geo:v,nazwa:p.m.name}),p.wew=!!p.sala,f(v,p)}for(let[p,v]of Object.entries(h))f(mf(v),{m:mo.find(m=>m.rodzaj==="arch").m,rodzaj:"arch",warstwa:p,sala:0,pole:-1,rodz:"gc"});let d=new Map;for(let p of[...Oa,...Ts]){let v="zdjecia";for(let g=p;g;g=g.parent)g.userData.warstwa&&(v=g.userData.warstwa);let m=a(p);p.removeFromParent(),p.updateMatrixWorld(!0),p.cz=[];for(let g of p.isMesh?[p]:p.children){let _=g.geometry.uuid+g.material.uuid+v;d.has(_)||d.set(_,{g:g.geometry,m:g.material,w:v,l:[],ryba:Ts.includes(p)}),d.get(_).l.push([p,g,m])}}for(let p of d.values()){let v=p.l.length,m=new fn(new Float32Array(v*16),16),g=new Uint16Array(v*2),_=new Pt;for(let[y,S]of Object.entries(p.g.attributes))_.setAttribute(y,S);_.setIndex(p.g.index),p.l.forEach(([y,S,[b,x]],w)=>{S.matrixWorld.toArray(m.array,w*16),g[w*2]=b,g[w*2+1]=x,y.cz.push([m,w,S])}),_.setAttribute("aP",new fn(g,2));let M=null;v===1&&(_.computeBoundingSphere(),M=_.boundingSphere.clone().applyMatrix4(p.l[0][1].matrixWorld),M.radius+=1.2),mo.push({geo:_,m:p.m,rodzaj:"mebel",warstwa:p.w,inst:m,kula:M,sala:v===1?p.l[0][2][0]||p.l[0][2][1]:0,zew:!0,pole:-1,rodz:p.ryba?"mg":"mgc",kolej:1})}$b();for(let p of Oa)p.k0=p.rotation.y,p.p0=p.position.clone(),p.s=0,p.sr=new ot().setFromObject(p).getCenter(new N);for(let p of Ts)p.p0=p.position.clone()}function $b(){let s=7,e=()=>(s=s*16807%2147483647,s/2147483647),t=9,n=[...Ed.values()],i=n.filter((u,f)=>f%Math.ceil(n.length/10)===0);if(!i.length)return;let r=Array.from({length:74},()=>{let u=e()*6.283,f=1+e()**.8;return[Math.cos(u)*(112+170*(f-.55)),Math.sin(u)*(62+168*(f-.55)),14+e()*34]}),o=i.map(()=>Array.from({length:t},()=>[])),a=new Ee,l=new Mn,c=new N(0,1,0);for(let u=0,f=0;u<2e4&&f<1500;u++){let h=r[Math.floor(e()*r.length)],d=e()*6.283,p=Math.sqrt(e())*h[2],v=h[0]+Math.cos(d)*p,m=h[1]+Math.sin(d)*p;if(Math.abs(v)<132&&Math.abs(m)<72||Math.abs(v)>392||Math.abs(m)>330)continue;f++;let g=.7+e()*.75;a.compose(new N(v,-1.35,m),l.setFromAxisAngle(c,e()*6.283),new N(g,g*(.8+e()*.35),g)),o[Math.floor(e()**1.3*i.length)][Math.floor((Math.atan2(m,v)/6.2832+.5)*t)%t].push(a.toArray())}i.forEach((u,f)=>{let h=Math.max(...o[f].map(d=>d.length));if(h){u.g.setAttribute("aP",new fn(new Uint16Array(h*2),2));for(let d of o[f]){if(!d.length)continue;let p=new ot().setFromPoints(d.map(v=>new N(v[12],5,v[14]))).getBoundingSphere(new tn);p.radius+=14,mo.push({geo:u.g,m:u.m,rodzaj:"mebel",warstwa:"umowne",inst:new fn(new Float32Array(d.flat()),16),kula:p,sala:0,zew:!0,pole:-1,rodz:"mg",kolej:1,tlo:!0})}}})}async function tr(s){let e=ht.h,t=Xe;Xe=null,t?.zwolnij(),Td=!1;let n=new za(go,xn,s,i=>ho(i));n.mokro=ht.mokro,n.U.uStaw.value.set(...$0),n.ustawDane(Nd);for(let i of mo)i.w=n.dodaj(i.geo,n.material(i.m,i.rodzaj,!!i.inst),i);n.rzut(J0),await n.ustawGodzine(e),Ad=null,Ga=fo=0,Lu=performance.now()+2500;try{for(let i of[n.scena,n.sG,n.sC])await go.compileAsync(i,xn)}catch(i){console.warn(i)}if(Td&&s>0)return n.zwolnij(),console.warn("jako\u015B\u0107",s,"nie dzia\u0142a na tej karcie"),tr(s-1);Xe=n,Ga=fo=0,Lu=performance.now()+2500,n.rozmiar(innerWidth,innerHeight,devicePixelRatio),ye("jakosc").value=Qs?"auto":s,ye("jakosc").title="Teraz: "+Sd[s].nazwa,Dd()}var Ad=null,Md=(s,e)=>parseInt(s[(e>>3)*2+(e&7&&(e&7)>3?0:1)],16)>>(e&3)&1;function Dd(){if(!Xe)return;let s=xn.position,e=Nd.widok,t=En.length,n=on||As||Ut&&!Gn,i=n?null:Gn?e[En.indexOf(Gn)]:e[t+Math.min(23,Math.max(0,Math.floor((s.x+120)/10)))+24*Math.min(11,Math.max(0,Math.floor((s.z+60)/10)))],r=!n&&Gn?[0,1,2,3,4,5].some(a=>Md(i,t+a)):!0,o=i!==Ad;Ad=i;for(let a of mo){let l=!0;if(a.sala?(i&&(l=!!Md(i,a.sala-1)||a.zew&&r),l&&!(Gn&&!n)&&a.kula&&(l=s.distanceTo(a.kula.center)-a.kula.radius<(a.zew?160:60))):a.pole>=0&&i&&Gn?l=!!Md(i,t+a.pole):a.tlo&&(l=!Gn&&Xe.J>0),a.lod){let u=Math.max(0,Math.abs(s.x+100-40*a.kom[0])-20),f=Math.max(0,Math.abs(s.z+45-30*a.kom[1])-15);l&&=Math.hypot(u,f,Math.max(0,s.y-14))<[0,14,26,60][Xe.J]==(a.lod===1)}let c=Z0.has(a.warstwa);for(let u of["m","g"])a.w[u]&&(a.w[u].visible=l&&!c);a.w.c&&((!!a.w.c.userData.niewidac!=!l||!!a.w.c.userData.ukryta!==c)&&(o=!0),a.w.c.userData.niewidac=!l,a.w.c.userData.ukryta=c)}o&&(Xe.zmianaD=!0)}var k0=s=>{s.updateMatrixWorld(!0);for(let[e,t,n]of s.cz)n.matrixWorld.toArray(e.array,t*16),e.needsUpdate=!0},ht={h:8.25,mokro:1,plynie:!1,trwa:!1,t:0},Qb=s=>{let e=Math.round(s*60)%1440;return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};async function ns(s,e=!1){ht.h=(s%24+24)%24,ye("zegar").textContent=Qb(ht.h),(document.activeElement!==ye("godz")||e)&&(ye("godz").value=ht.h);for(let t of[...ye("pory").children,...ye("poryT").children])t.setAttribute("aria-pressed",Math.abs(t.dataset.h-ht.h)<.03);if(!Xe||ht.trwa){ht.czeka=!0;return}ht.trwa=!0;try{await Xe.ustawGodzine(ht.h,e)}catch(t){console.warn(t),nr("Nie uda\u0142o si\u0119 wczyta\u0107 tej pory dnia. Sprawd\u017A po\u0142\u0105czenie z internetem.")}ht.trwa=!1,ht.czeka&&(ht.czeka=!1,Math.abs(Xe.godz-ht.h)>.001&&ns(ht.h,e))}var b2=new ea,ew=new N(0,-1,0),ka=new N,uo=new N,ni=new tn,ts=new Jn;function Rd(s,e,t){ts.origin.set(s.x,s.y+e,s.z),ts.direction.copy(ew);let n=vo.raycastFirst(ts,Mt);return n&&n.distance<t?n.point.y:null}function tw(s){for(let e=0;e<3;e++)for(let t of[.52,.95,1.5])ni.center.set(s.x,s.y+t,s.z),ni.radius=Ba,vo.shapecast({intersectsBounds:n=>n.intersectsSphere(ni),intersectsTriangle:n=>{n.closestPointToPoint(ni.center,ka);let i=ka.distanceTo(ni.center);if(i<Ba&&i>1e-5){uo.subVectors(ni.center,ka),uo.y=0;let r=uo.length();r>1e-4&&(uo.multiplyScalar(Math.min(Ba-i,.1)/r),s.add(uo),ni.center.add(uo))}}})}var Vn={},Es={x:0,y:0},Ha={KeyW:"p",ArrowUp:"p",KeyS:"t",ArrowDown:"t",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"b",ShiftRight:"b",KeyE:"g",KeyQ:"d",KeyC:"d",Space:"g"};addEventListener("keydown",s=>{if(!(s.target.tagName==="INPUT"||!ye("powitanie").hidden)){if(Ut&&!s.metaKey&&!s.ctrlKey&&!s.altKey)return Nu();s.target.tagName==="BUTTON"&&Ha[s.code]&&s.target.blur(),s.code==="Space"&&!s.repeat&&Xa&&Ud(),Ha[s.code]&&(Vn[Ha[s.code]]=1,s.preventDefault()),s.code==="KeyM"&&zd(),s.code==="KeyF"&&Fd(!on),s.code==="KeyT"&&ex()}});addEventListener("keyup",s=>{Ha[s.code]&&(Vn[Ha[s.code]]=0)});addEventListener("blur",()=>{for(let s in Vn)Vn[s]=0});var Cd=-1e9,Va=!1,H0=0;function nr(s){ye("info").textContent=s,ye("info").hidden=!s,clearTimeout(H0),s&&(H0=setTimeout(()=>nr(""),5e3))}function Ru(s){on&&(on=!1,be.p.y-=qa,ye("lot").textContent="Widok z lotu"),As=s,Va=!1,Cd=-1e9,be.vy=0,be.ziemia=!1,ye("dol").hidden=!s,ye("skok").textContent=s?"W g\xF3r\u0119":"Skok",s||iw(),nr(s?xo?"Latasz, tak\u017Ce przez \u015Bciany. Dwa szybkie dotkni\u0119cia \u201EW g\xF3r\u0119\u201D wy\u0142\u0105czaj\u0105 latanie.":"Latasz, tak\u017Ce przez \u015Bciany: spacja w g\xF3r\u0119, Q w d\xF3\u0142, Shift szybciej. Dwa razy spacja wy\u0142\u0105cza latanie.":"Latanie wy\u0142\u0105czone")}function nw(s,e,t){for(let n of[.52,.95,1.5]){let i=!1;if(ni.center.set(s,e+n,t),ni.radius=Ba,vo.shapecast({intersectsBounds:r=>r.intersectsSphere(ni),intersectsTriangle:r=>(r.closestPointToPoint(ni.center,ka),i||=ka.distanceTo(ni.center)<Ba-.02)}),i)return!1}return!0}function iw(){let s=be.p,e={x:0,y:0,z:0};s.x=On.clamp(s.x,-118.5,118.5),s.z=On.clamp(s.z,-58.5,58.5);for(let t=0;t<4;t+=.15)for(let n=0,i=t?16:1;n<i;n++){e.x=s.x+t*Math.cos(n*Math.PI/8),e.z=s.z+t*Math.sin(n*Math.PI/8),e.y=s.y;let r=Rd(e,.5,200),o=!1;if(r===null&&(r=Pd(e,0,200),o=!0),!(r===null||!nw(e.x,r,e.z)||Pd({x:e.x,y:r,z:e.z},.3,1.5)!==null)){s.x=e.x,s.z=e.z,s.y=o?r:Math.max(s.y,r);return}}is(En.find(t=>t.id===po?.id)||Wa())}function Ud(){if(Ut)return;let s=performance.now(),e=s-Cd<380;Cd=s,As||on?e&&Ru(!1):be.ziemia?(be.vy=4,be.ziemia=!1,Va=!0):(Va||e)&&Ru(!0)}function Pd(s,e,t){ts.origin.set(s.x,s.y+e,s.z),ts.direction.set(0,1,0);let n=vo.raycastFirst(ts,Mt);return n&&n.distance<t?n.point.y:null}function Q0(s){let e=(Vn.r||0)-(Vn.l||0)+Es.x,t=(Vn.p||0)-(Vn.t||0)-Es.y,n=Math.hypot(e,t);n>1&&(e/=n,t/=n);let i=(Vn.b?5.2:2.7)*(on?4:As?2:1),r=Math.sin(be.yaw),o=Math.cos(be.yaw),a=be.p;if(on||As){let u=Math.cos(be.pitch);a.x+=(e*o-t*r*u)*i*s,a.z+=(-e*r-t*o*u)*i*s,a.y+=(t*Math.sin(be.pitch)+(Vn.g||0)-(Vn.d||0))*i*s,a.x=On.clamp(a.x,-190,190),a.z=On.clamp(a.z,-130,130),a.y=On.clamp(a.y,-3,90);return}let l=Math.max(1,Math.ceil(i*s/.08)),c=s/l;for(let u=0;u<l;u++){if(a.x+=(e*o-t*r)*i*c,a.z+=(-e*r-t*o)*i*c,tw(a),be.ziemia){let h=Rd(a,.5,1.05);if(h!==null&&h>a.y-.45){a.y+=(h-a.y)*Math.min(1,14*c+.04),Math.abs(h-a.y)<.004&&(a.y=h),be.vy=0;continue}be.ziemia=!1}be.vy=Math.max(be.vy-9.8*c,-30);let f=be.vy*c;if(f>0)Pd(a,1.4,.36+f)!==null?be.vy=0:a.y+=f;else{let h=Rd(a,.5,.52-f);h!==null?(a.y=h,be.vy=0,be.ziemia=!0,Va=!1):a.y+=f}}a.x=On.clamp(a.x,-119,119),a.z=On.clamp(a.z,-59,59),a.y<-6&&is(En.find(u=>u.id===po?.id)||En[0])}var Id=matchMedia("(prefers-reduced-motion: reduce)").matches,G0=s=>Math.atan2(Math.sin(s),Math.cos(s)),sw=[97.5,-14.6],Ut=null;function rw(){Ut={t:0,p:new N,yaw:0,pitch:0},Gn=null,Xe&&(Xe.nowa=3)}function ow(s){is(s),be.yaw=1.5;let e={x:be.p.x,y:be.p.y+qa,z:be.p.z},t=(...n)=>new N(...n);Ut={t:0,p:xn.position.clone(),yaw:xn.rotation.y,pitch:xn.rotation.x,cel:be.yaw,q:s,droga:new Vo([xn.position.clone(),...xn.position.z>-6?[t(112,2.6,-7.2),t(109.2,2.6,-11.1)]:[t(111,2.8,-10.5)],t(104,2.55,-12.8),t(97.5,e.y,-14.6),t(93,e.y,-16.65),t(91.5,e.y,-18.9),t(e.x,e.y,e.z)],!1,"centripetal")},Ut.dl=Ut.droga.getLength()/5.2,Gn=null,Xe&&(Xe.nowa=0),nr(xo?"Dotknij ekranu, \u017Ceby od razu znale\u017A\u0107 si\u0119 w holu":"Dowolny klawisz przenosi od razu do holu")}function Nu(s=!1){let e=Ut;Ut=null,e?.q&&!s?(is(e.q),be.yaw=e.cel):e?.q&&(be.yaw=e.cel,be.pitch=0,be.p.set(e.q.start[0],(e.q.ys??e.q.y)+.05,e.q.start[1])),nr(""),ye("hud").hidden=!1,Lu=performance.now()+2500}function aw(s){let e=Ut;if(e.t+=s,e.droga){let t=Math.min(1,e.t/e.dl),n=t*t*(3-2*t),i=e.droga.getPointAt(Math.min(1,n+.07)),r=1-Math.exp(-s*3.4);e.droga.getPointAt(n,e.p);let o=Math.hypot(i.x-e.p.x,i.z-e.p.z),a=e.p.x>101?sw:[i.x,i.z];if(e.yaw+=G0((t>.86||o<.5?e.cel:Math.atan2(e.p.x-a[0],e.p.z-a[1]))-e.yaw)*r,e.pitch+=((t>.8?0:Math.atan2(i.y-e.p.y,Math.max(o,.5))*.6)-e.pitch)*r,t>=1&&Math.abs(G0(e.cel-e.yaw))<.004)return Nu(!0)}else{let t=Id?0:Math.sin(e.t*.1),n=Id?0:Math.sin(e.t*.063),i=innerWidth<innerHeight*1.1,r=i?[99,5.5,-14.3]:[97,5,-11.4];i?e.p.set(119.3+n*.3,5+n*.3,-3.5-t):e.p.set(112.5-t*.3,2.45+n*.3,-2.5-t*1.5);let o=r[0]-e.p.x,a=r[1]-e.p.y,l=r[2]-e.p.z;e.yaw=Math.atan2(-o,-l),e.pitch=Math.atan2(a,Math.hypot(o,l))-(i?.37:0)}be.p.copy(e.p),be.p.y-=qa,be.yaw=e.yaw,be.pitch=e.pitch,be.vy=0}function Fd(s){Ut=null,As&&Ru(!1),nr(""),on=s,ye("lot").textContent=s?"Wr\xF3\u0107 do chodzenia":"Widok z lotu",s?(be.p.set(118,34,46),be.yaw=.95,be.pitch=-.45):is(En.find(e=>e.id===po?.id)||Wa()),Xe&&(Xe.nowa=2)}var Wa=()=>En.find(s=>/hol główny/i.test(s.nazwa))||En[0];function is(s){Ut=null,As&&(Ru(!1),nr("")),on=Va=!1,ye("lot").textContent="Widok z lotu",be.p.set(s.start[0],(s.ys??s.y)+.05,s.start[1]),be.vy=0,be.pitch=0;let e=-1;for(let t=0;t<16;t++){let n=t*Math.PI/8;ts.origin.set(s.start[0],(s.ys??s.y)+1.5,s.start[1]),ts.direction.set(-Math.sin(n),0,-Math.cos(n));let i=vo.raycastFirst(ts,Mt),r=i?i.distance:30;r>e&&(e=r,be.yaw=n)}ye("lista").hidden=!0,Xa&&(Od(),Xe&&(Xe.nowa=2))}var Eu=ye("widok"),es=null,er=null,V0=(s,e,t)=>{be.yaw-=s*t,be.pitch=On.clamp(be.pitch-e*t,-1.5,1.5)};Eu.addEventListener("pointerdown",s=>{if(Xa)if(Ut&&Nu(),ye("lista").hidden=ye("pora").hidden=!0,s.pointerType==="mouse")document.pointerLockElement!==Eu&&Eu.requestPointerLock?.()?.catch?.(()=>{}),es={id:s.pointerId,x:s.clientX,y:s.clientY};else if(s.clientX<innerWidth*.42&&!er){er={id:s.pointerId,x:s.clientX,y:s.clientY};let e=ye("joy");e.style.left=s.clientX+"px",e.style.top=s.clientY+"px",e.hidden=!1}else es={id:s.pointerId,x:s.clientX,y:s.clientY}});addEventListener("pointermove",s=>{if(document.pointerLockElement===Eu)return V0(s.movementX,s.movementY,.0022);if(er?.id===s.pointerId){let e=(s.clientX-er.x)/50,t=(s.clientY-er.y)/50,n=Math.max(1,Math.hypot(e,t));Es.x=e/n,Es.y=t/n,ye("galka").style.transform=`translate(${Es.x*32}px,${Es.y*32}px)`}else es?.id===s.pointerId&&(V0(s.clientX-es.x,s.clientY-es.y,.0042),es.x=s.clientX,es.y=s.clientY)});for(let s of["pointerup","pointercancel"])addEventListener(s,e=>{er?.id===e.pointerId&&(er=null,Es.x=Es.y=0,ye("joy").hidden=!0),es?.id===e.pointerId&&(es=null)});function ex(){let s=ye("pora");s.hidden=!s.hidden,ye("swiatlo").setAttribute("aria-expanded",!s.hidden),s.hidden||(ye("lista").hidden=!0,document.exitPointerLock?.())}function zd(){let s=ye("lista");s.hidden=!s.hidden,ye("pora").hidden=!0,s.hidden||(document.exitPointerLock?.(),xo||ye("szukaj").focus())}function tx(s=""){let e=ye("sale");e.textContent="";let t="";s=s.toLowerCase();for(let n of[...En].sort((i,r)=>Tu(i.grupa).localeCompare(Tu(r.grupa))||i.nazwa.localeCompare(r.nazwa,"pl",{numeric:!0}))){if(s&&!n.nazwa.toLowerCase().includes(s))continue;let i=Tu(n.grupa);if(i!==t){let o=document.createElement("h3");o.textContent=t=i,e.append(o)}let r=document.createElement("button");r.textContent=n.nazwa+(n.warstwa==="umowne"?" *":""),r.onclick=()=>is(n),e.append(r)}e.children.length||(e.textContent="Nie ma takiej sali. Spr\xF3buj numeru, np. 221.")}var lw=(s,e,t)=>{let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++)s[i][1]>t!=s[r][1]>t&&e<(s[r][0]-s[i][0])*(t-s[i][1])/(s[r][1]-s[i][1])+s[i][0]&&(n=!n);return n},Cu=ye("mapa"),Lt=Cu.getContext("2d"),Pu=5;function Od(){let s=be.p,e=on?1e9:s.y,t=En.filter(o=>e>o.y-.7&&e<o.y1&&lw(o.obrys,s.x,s.z)).sort((o,a)=>a.y-o.y)[0];Gn=t,t&&(po=t),ye("gdzie").textContent=t?t.nazwa:on?"Widok z lotu":"Na zewn\u0105trz",ye("skad").textContent=t?`${Tu(t.grupa)} \xB7 ${Zb(t)}`:"bry\u0142a zmierzona, otoczenie uproszczone";let n=Cu.width,i=Cu.height;Lt.setTransform(1,0,0,1,0,0),Lt.clearRect(0,0,n,i);let r=po?po.y:0;Lt.translate(n/2,i/2),Lt.scale(Pu,Pu),Lt.translate(-s.x,-s.z),Lt.lineWidth=.25;for(let o of En)Math.abs(o.y-(on?r:s.y))<1&&(Lt.beginPath(),o.obrys.forEach(([a,l],c)=>c?Lt.lineTo(a,l):Lt.moveTo(a,l)),Lt.closePath(),Lt.fillStyle=o===t?"#f0c869":o.warstwa==="umowne"?"#dfe3e6":"#fff",Lt.fill(),Lt.strokeStyle="#54606b",Lt.stroke());Lt.translate(s.x,s.z),Lt.rotate(-be.yaw),Lt.beginPath(),Lt.moveTo(0,-2.2),Lt.lineTo(1.3,1.4),Lt.lineTo(-1.3,1.4),Lt.closePath(),Lt.fillStyle="#a8242a",Lt.fill()}var Iu=0,bd=0,W0=0,Ga=0,fo=0,Lu=0,ws=null,wd=0;function nx(s,e){Ut?aw(s):Q0(s),xn.position.set(be.p.x,be.p.y+(on?0:qa),be.p.z),xn.rotation.set(be.pitch,be.yaw,0);for(let t of Oa){let n=t.userData,r=!on&&Math.abs(t.sr.y-be.p.y-1)<1.3&&Math.hypot(t.sr.x-be.p.x,t.sr.z-be.p.z)<(Ut?5.5:1.9)&&(n.obrot||n.przesun)?1:0;if(t.s===r)continue;t.s+=Math.sign(r-t.s)*Math.min(Math.abs(r-t.s),s*2.2);let o=t.s*t.s*(3-2*t.s);n.obrot?t.rotation.y=t.k0+n.obrot*Math.PI/180*o:t.position.set(t.p0.x+n.przesun*o*Math.cos(t.k0),t.p0.y,t.p0.z-n.przesun*o*Math.sin(t.k0)),k0(t),Xe&&(Xe.zmianaD=!0)}if(Ts.length&&Math.hypot(Ts[0].p0.x-be.p.x,Ts[0].p0.z-be.p.z)<30)for(let t of Ts){let n=t.userData.ruch,i=(e/1e3/n.okres+n.faza)*2*Math.PI*n.zwrot;t.position.set(t.p0.x+n.a*Math.cos(i),t.p0.y,t.p0.z+n.b*Math.sin(i)),t.rotation.set(0,Math.atan2(-n.a*Math.sin(i)*n.zwrot,n.b*Math.cos(i)*n.zwrot)+Math.sin(e/160+n.faza*9)*.12,0),k0(t)}(e-bd>120||e<bd)&&(bd=e,Od(),Dd())}var ix=s=>Xe?.klatka(s,{sala:Gn,nr:Gn?En.indexOf(Gn)+1:0,lot:on});function cw(s,e){if(!Qs||e<Lu||Ut?.droga||document.hidden||s>1500||(fo+=s,++Ga<80&&fo<4e3))return;let t=fo/Ga;if(Ga=fo=0,ws&&t>30&&t<36&&ws.sr<36&&ws.sr-t<2){Xe.skala=ws.skala,Au(),Qs=!1;return}if(t<23){ws=null;return}t>80&&Xe.J>1?(ws=null,tr(Xe.J-1)):Xe.skala>(Xe.J?.62:.7)?(ws={sr:t,skala:Xe.skala},Xe.skala*=.84,Au()):Xe.J&&(ws=null,tr(Xe.J-1))}function sx(s){requestAnimationFrame(sx);let e=Math.max(0,Math.min(Ut?.droga?.16:.05,(s-Iu)/1e3)),t=s-W0;Iu=W0=s,Xa&&(nx(e,s),Xe&&(ZSE.stoj||(ht.plynie&&!ht.trwa&&(ht.h+=e*.12,s-ht.t>220&&(ht.t=s,ns(ht.h,!0))),ix(e),cw(t,s),wd<3&&Xe.klatkaN===[12,60,240][wd]&&(wd++,Xe.sprawdz()||(console.warn("z\u0142y obraz na poziomie",Xe.J),Qs=!1,tr(0))))))}async function uw(){if(location.protocol==="file:"||window.ZSE_DANE)return!1;let s=t=>t.match(/zwiedzanie\.js\?v=(\w+)/)?.[1],e=s(await(await fetch(location.pathname,{cache:"no-cache",signal:AbortSignal.timeout(5e3)})).text());return!e||e===Kb&&s([...document.scripts].map(t=>t.src).join())===e||sessionStorage.zse===e?!1:(sessionStorage.zse=e,location.reload(),!0)}async function hw(){let s=window.ZSE_DANE||{},e=window.ZSE_DANE?{}:await fetch("model/wersja.json",{cache:"no-cache"}).then(u=>u.ok?u.json():{}).catch(()=>({}));ho=u=>s[u]||"model/"+u+(e[u]?"?v="+e[u][0]:"");let t=new qc,n=u=>ye("pasek").style.width=u+"%",i=u=>Math.round(u/1e6),r=u=>{let f=e["zse.glb"]?.[1]||u.total;f&&(n(80*Math.min(1,u.loaded/f)),ye("start").textContent=u.loaded<f?`Wczytuj\u0119 model\u2026 ${i(u.loaded)} z ${i(f)} MB`:"Sk\u0142adam szko\u0142\u0119\u2026")},[o,a,l,c]=await Promise.all([t.loadAsync(ho("zse.glb"),r),t.loadAsync(ho("kolizje.glb")),fetch(ho("sale.json")).then(u=>{if(!u.ok)throw Error("sale.json "+u.status);return u.json()}),za.dane(ho)]);En=l,Nd=c,Jb(o,c),a.scene.updateMatrixWorld(!0),a.scene.traverse(u=>{u.isMesh&&(vo=new xu(u.geometry))}),tx(),is(En.find(u=>u.id===$s.get("sala"))||Wa()),Od(),xn.position.set(be.p.x,be.p.y+qa,be.p.z),xn.rotation.set(0,be.yaw,0),Au(),ye("start").textContent="Zapalam \u015Bwiat\u0142o\u2026",n(88),$s.has("godz")&&(ht.h=Math.min(24,Math.max(0,+$s.get("godz")||0))),await tr(Y0),$s.has("sala")||rw(),ns(ht.h),Xa=!0,n(100),ye("start").disabled=!1,ye("start").textContent=$s.has("sala")?"Wejd\u017A":"Wejd\u017A do szko\u0142y";for(let u of ye("poryT").children)u.disabled=!1;requestAnimationFrame(()=>requestAnimationFrame(()=>ye("powitanie").classList.add("zywy"))),window.ZSE={gracz:be,idz:is,sale:En,R:go,kam:xn,drzwi:Oa,ustawLot:Fd,krok:Q0,skok:Ud,stan:()=>({lot:on,lata:As,ziemia:be.ziemia,film:Ut?Ut.droga?"wej\u015Bcie":"tytu\u0142":"",czas:Ut?.t}),get obraz(){return Xe},odb:{zMoc:{get value(){return Xe?.U.uKO.value.z||0}}},ustawPore:ns,ustawJakosc:tr,renderuj(u=1,f=1/60){for(let h=0;h<u;h++)Iu+=f*1e3,nx(f,Iu),ix(f)}}}ye("start").onclick=()=>{if(ye("powitanie").hidden=!0,Ut&&!Id)return ow(Wa());Ut&&(is(Wa()),be.yaw=1.5),Nu(),Xe&&(Xe.nowa=2)};ye("menu").onclick=zd;ye("lot").onclick=()=>Fd(!on);ye("swiatlo").onclick=ex;for(let[s,e]of[["skok","g"],["dol","d"]]){let t=ye(s);t.onpointerdown=n=>{n.preventDefault(),t.setPointerCapture?.(n.pointerId),e==="g"&&Ud(),Vn[e]=1},t.onpointerup=t.onpointercancel=()=>{Vn[e]=0}}ye("telefon").hidden=!xo;ye("szukaj").oninput=s=>tx(s.target.value);ye("zamknij").onclick=zd;ye("umowne").onchange=s=>{Z0[s.target.checked?"delete":"add"]("umowne"),Dd(),Xe&&(Xe.zmianaC=!0)};ye("godz").oninput=s=>{ht.plynie=ye("plynie").checked=!1,ns(+s.target.value,!0)};ye("godz").onchange=s=>ns(+s.target.value);for(let s of[...ye("pory").children,...ye("poryT").children])s.onclick=()=>{ht.plynie=ye("plynie").checked=!1,ns(+s.dataset.h)};ye("plynie").onchange=s=>{ht.plynie=s.target.checked,ht.plynie||ns(ht.h)};ye("mokro").onchange=s=>{ht.mokro=+s.target.checked,Xe&&(Xe.mokro=ht.mokro,ns(ht.h))};ye("jakosc").onchange=s=>{let e=s.target.value;Qs=e==="auto",X0("zseJakosc",Qs?"":e),tr(Qs?q0():+e)};Cu.onclick=()=>{Pu=Pu===5?2.2:5};uw().catch(()=>!1).then(s=>s||hw()).catch(s=>{console.error(s),Ld(location.protocol==="file:"?"Uruchom stron\u0119 przez serwer: python3 -m http.server, potem otw\xF3rz http://localhost:8000":"Od\u015Bwie\u017C stron\u0119. Szczeg\xF3\u0142y: "+s.message,"Nie uda\u0142o si\u0119 wczyta\u0107 modelu")});requestAnimationFrame(sx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
