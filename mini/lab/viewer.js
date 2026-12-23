import{activeSide as wv}from"../keyframes.js";import{kit3D as Sm,templateFor as bm}from"../characters.js";var Au=()=>Sm(),Eu=i=>i==="robin"||i==="boothill"?"./"+i+".glb":i==="phainon"?"./phainon.glb":i==="nahida"?"./nahida.glb":bm(i).model;var Xa="174";var df=0,kl=1,pf=2;var Vl=1,mf=2,jn=3,kn=0,jt=1,Nt=2,Mi=0,cs=1,Hl=2,Gl=3,Wl=4,gf=5,Vi=100,xf=101,_f=102,yf=103,vf=104,Mf=200,Sf=201,bf=202,wf=203,ya=204,va=205,Tf=206,Af=207,Ef=208,Rf=209,Cf=210,If=211,Pf=212,Lf=213,Df=214,qa=0,Ya=1,Za=2,ls=3,Ka=4,Ja=5,$a=6,Qa=7,Xl=0,Uf=1,Nf=2,Si=0,Ff=1,Of=2,Bf=3,zf=4,kf=5,Vf=6,Hf=7,Cl="attached",Gf="detached",ql=300,ys=301,vs=302,ja=303,ec=304,Co=306,Yn=1e3,An=1001,Hi=1002,$t=1003,tc=1004;var Ms=1005;var cn=1006,lr=1007;var Hn=1008;var ei=1009,Yl=1010,Zl=1011,hr=1012,nc=1013,Xi=1014,Rn=1015,ur=1016,ic=1017,sc=1018,Ss=1020,Kl=35902,Jl=1021,$l=1022,Mn=1023,Ql=1024,jl=1025,as=1026,hs=1027,rc=1028,oc=1029,eh=1030,ac=1031;var cc=1033,Io=33776,Po=33777,Lo=33778,Do=33779,lc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,xc=37809,_c=37810,yc=37811,vc=37812,Mc=37813,Sc=37814,bc=37815,wc=37816,Tc=37817,Ac=37818,Ec=37819,Rc=37820,Cc=37821,Uo=36492,Ic=36494,Pc=36495,th=36283,Lc=36284,Dc=36285,Uc=36286;var us=2300,fs=2301,_a=2302,Il=2400,Pl=2401,Ll=2402,Wf=2500;var nh=0,No=1,fr=2,Xf=3200,qf=3201;var ih=0,Yf=1,bi="",kt="srgb",Qt="srgb-linear",Kr="linear",pt="srgb";var os=7680;var Dl=519,Zf=512,Kf=513,Jf=514,sh=515,$f=516,Qf=517,jf=518,ed=519,Ma=35044,rh=35048;var oh="300 es",qn=2e3,Jr=2001;var mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ru=1234567,Xr=Math.PI/180,ds=180/Math.PI;function zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function ah(i,e){return(i%e+e)%e}function wm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tm(i,e,t){return i!==e?(t-i)/(e-i):0}function qr(i,e,t){return(1-t)*i+t*e}function Am(i,e,t,n){return qr(i,e,1-Math.exp(-t*n))}function Em(i,e=1){return e-Math.abs(ah(i,e*2)-e)}function Rm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Im(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pm(i,e){return i+Math.random()*(e-i)}function Lm(i){return i*(.5-Math.random())}function Dm(i){i!==void 0&&(Ru=i);let e=Ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Um(i){return i*Xr}function Nm(i){return i*ds}function Fm(i){return(i&i-1)===0&&i!==0}function Om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var We={DEG2RAD:Xr,RAD2DEG:ds,generateUUID:zn,clamp:je,euclideanModulo:ah,mapLinear:wm,inverseLerp:Tm,lerp:qr,damp:Am,pingpong:Em,smoothstep:Rm,smootherstep:Cm,randInt:Im,randFloat:Pm,randFloatSpread:Lm,seededRandom:Dm,degToRad:Um,radToDeg:Nm,isPowerOfTwo:Fm,ceilPowerOfTwo:Om,floorPowerOfTwo:Bm,setQuaternionFromProperEuler:zm,normalize:dt,denormalize:Bn},Pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],x=n[8],g=s[0],m=s[3],p=s[6],y=s[1],M=s[4],_=s[7],T=s[2],b=s[5],A=s[8];return r[0]=o*g+a*y+c*T,r[3]=o*m+a*M+c*b,r[6]=o*p+a*_+c*A,r[1]=l*g+h*y+f*T,r[4]=l*m+h*M+f*b,r[7]=l*p+h*_+f*A,r[2]=u*g+d*y+x*T,r[5]=u*m+d*M+x*b,r[8]=u*p+d*_+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,x=t*f+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=f*g,e[1]=(s*l-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=u*g,e[4]=(h*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tl=new Qe;function ch(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function td(){let i=Js("canvas");return i.style.display="block",i}var Cu={};function qi(i){i in Cu||(Cu[i]=!0,console.warn(i))}function nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function id(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Iu=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let i={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Kr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qt]:{primaries:e,whitePoint:n,transfer:Kr,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var st=km();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,Sa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=Js("canvas")),Fs.width=e.width,Fs.height=e.height;let n=Fs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fs}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,$s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nl(s[o].image)):r.push(nl(s[o]))}else r=nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hm=0,Bt=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=cn,o=Hn,a=Mn,c=ei,l=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=zn(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Hi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Hi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=ql;Bt.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(d+1)/2,T=(p+1)/2,b=(h+u)/4,A=(f+g)/4,R=(x+m)/4;return M>_&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=A/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=R/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(f-g)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Bt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xe=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(f!==g||c!==u||l!==d||h!==x){let m=1-a,p=c*u+l*d+h*x+f*g,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),b=Math.atan2(T,p*y);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}let _=a*y;if(c=c*m+u*_,l=l*m+d*_,h=h*m+x*_,f=f*m+g*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*f+c*d-l*u,e[t+1]=c*x+h*u+l*f-a*d,e[t+2]=l*x+h*d+a*u-c*f,e[t+3]=h*x-a*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f+u*d*x;break;case"YZX":this._x=u*h*f+l*d*x,this._y=l*d*f+u*h*x,this._z=l*h*x-u*d*f,this._w=l*h*f-u*d*x;break;case"XZY":this._x=u*h*f-l*d*x,this._y=l*d*f-u*h*x,this._z=l*h*x+u*d*f,this._w=l*h*f+u*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},il=new P,Lu=new Xe,sn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),Zo.subVectors(this.max,Or),Os.subVectors(e.a,Or),Bs.subVectors(e.b,Or),zs.subVectors(e.c,Or),Ui.subVectors(Bs,Os),Ni.subVectors(zs,Bs),ns.subVectors(Os,zs);let t=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-ns.z,ns.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,ns.z,0,-ns.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-ns.y,ns.x,0];return!sl(t,Os,Bs,zs,Zo)||(t=[1,0,0,0,1,0,0,0,1],!sl(t,Os,Bs,zs,Zo))?!1:(Ko.crossVectors(Ui,Ni),t=[Ko.x,Ko.y,Ko.z],sl(t,Os,Bs,zs,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ai=[new P,new P,new P,new P,new P,new P,new P,new P],Nn=new P,Yo=new sn,Os=new P,Bs=new P,zs=new P,Ui=new P,Ni=new P,ns=new P,Or=new P,Zo=new P,Ko=new P,is=new P;function sl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),h=n.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Gm=new sn,Br=new P,rl=new P,hn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(rl)),this.expandByPoint(Br.copy(e.center).sub(rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new P,ol=new P,Jo=new P,Fi=new P,al=new P,$o=new P,cl=new P,ps=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ol.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Jo),a=Fi.dot(this.direction),c=-Fi.dot(Jo),l=Fi.lengthSq(),h=Math.abs(1-o*o),f,u,d,x;if(h>0)if(f=o*c-a,u=o*a-c,x=r*h,f>=0)if(u>=-x)if(u<=x){let g=1/h;f*=g,u*=g,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ol).addScaledVector(Jo,u),d}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){al.subVectors(t,e),$o.subVectors(n,e),cl.crossVectors(al,$o);let o=this.direction.dot(cl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);let c=a*this.direction.dot($o.crossVectors(Fi,$o));if(c<0)return null;let l=a*this.direction.dot(al.cross(Fi));if(l<0||c+l>o)return null;let h=-a*Fi.dot(cl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,u,d,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,u,d,x,g,m)}set(e,t,n,s,r,o,a,c,l,h,f,u,d,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,x=a*h,g=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+x*l,t[5]=u-g*l,t[9]=-a*c,t[2]=g-u*l,t[6]=x+d*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,d=c*f,x=l*h,g=l*f;t[0]=u+g*a,t[4]=x*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=g+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,d=c*f,x=l*h,g=l*f;t[0]=u-g*a,t[4]=-o*f,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=g-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,d=o*f,x=a*h,g=a*f;t[0]=c*h,t[4]=x*l-d,t[8]=u*l+g,t[1]=c*f,t[5]=g*l+u,t[9]=d*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,d=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=g-u*f,t[8]=x*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*f+x,t[10]=u-g*f}else if(e.order==="XZY"){let u=o*c,d=o*l,x=a*c,g=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+g,t[5]=o*h,t[9]=d*f-x,t[2]=x*f-d,t[6]=a*h,t[10]=g*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Oi.crossVectors(n,gn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Oi.crossVectors(n,gn)),Oi.normalize(),Qo.crossVectors(gn,Oi),s[0]=Oi.x,s[4]=Qo.x,s[8]=gn.x,s[1]=Oi.y,s[5]=Qo.y,s[9]=gn.y,s[2]=Oi.z,s[6]=Qo.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],y=n[3],M=n[7],_=n[11],T=n[15],b=s[0],A=s[4],R=s[8],v=s[12],S=s[1],C=s[5],F=s[9],B=s[13],L=s[2],V=s[6],O=s[10],z=s[14],N=s[3],k=s[7],K=s[11],H=s[15];return r[0]=o*b+a*S+c*L+l*N,r[4]=o*A+a*C+c*V+l*k,r[8]=o*R+a*F+c*O+l*K,r[12]=o*v+a*B+c*z+l*H,r[1]=h*b+f*S+u*L+d*N,r[5]=h*A+f*C+u*V+d*k,r[9]=h*R+f*F+u*O+d*K,r[13]=h*v+f*B+u*z+d*H,r[2]=x*b+g*S+m*L+p*N,r[6]=x*A+g*C+m*V+p*k,r[10]=x*R+g*F+m*O+p*K,r[14]=x*v+g*B+m*z+p*H,r[3]=y*b+M*S+_*L+T*N,r[7]=y*A+M*C+_*V+T*k,r[11]=y*R+M*F+_*O+T*K,r[15]=y*v+M*B+_*z+T*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+g*(+t*c*d-t*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+m*(+t*l*f-t*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*f+t*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],x=e[12],g=e[13],m=e[14],p=e[15],y=f*m*l-g*u*l+g*c*d-a*m*d-f*c*p+a*u*p,M=x*u*l-h*m*l-x*c*d+o*m*d+h*c*p-o*u*p,_=h*g*l-x*f*l+x*a*d-o*g*d-h*a*p+o*f*p,T=x*f*c-h*g*c-x*a*u+o*g*u+h*a*m-o*f*m,b=t*y+n*M+s*_+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/b;return e[0]=y*A,e[1]=(g*u*r-f*m*r-g*s*d+n*m*d+f*s*p-n*u*p)*A,e[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*p+n*c*p)*A,e[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*A,e[4]=M*A,e[5]=(h*m*r-x*u*r+x*s*d-t*m*d-h*s*p+t*u*p)*A,e[6]=(x*c*r-o*m*r-x*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*u*r-h*c*r+h*s*l-t*u*l-o*s*d+t*c*d)*A,e[8]=_*A,e[9]=(x*f*r-h*g*r-x*n*d+t*g*d+h*n*p-t*f*p)*A,e[10]=(o*g*r-x*a*r+x*n*l-t*g*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*d-t*a*d)*A,e[12]=T*A,e[13]=(h*g*s-x*f*s+x*n*u-t*g*u-h*n*m+t*f*m)*A,e[14]=(x*a*s-o*g*s-x*n*c+t*g*c+o*n*m-t*a*m)*A,e[15]=(o*f*s-h*a*s+h*n*c-t*f*c-o*n*u+t*a*u)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,x=r*f,g=o*h,m=o*f,p=a*f,y=c*l,M=c*h,_=c*f,T=n.x,b=n.y,A=n.z;return s[0]=(1-(g+p))*T,s[1]=(d+_)*T,s[2]=(x-M)*T,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(u+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(x+M)*A,s[9]=(m-y)*A,s[10]=(1-(u+g))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let l=1/r,h=1/o,f=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,t.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=qn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),d,x;if(a===qn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Jr)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=qn){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(o-r),u=(t+e)*l,d=(n+s)*h,x,g;if(a===qn)x=(o+r)*f,g=-2*f;else if(a===Jr)x=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new P,Fn=new Be,Wm=new P(0,0,0),Xm=new P(1,1,1),Oi=new P,Qo=new P,gn=new P,Du=new Be,Uu=new Xe,xt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xt.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,Nu=new P,Vs=new Xe,li=new Be,jo=new P,zr=new P,Ym=new P,Zm=new Xe,Fu=new P(1,0,0),Ou=new P(0,1,0),Bu=new P(0,0,1),zu={type:"added"},Km={type:"removed"},Hs={type:"childadded",child:null},ll={type:"childremoved",child:null},Ct=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new xt,n=new Xe,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Qe}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Fu,e)}rotateY(e){return this.rotateOnAxis(Ou,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fu,e)}translateY(e){return this.translateOnAxis(Ou,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jo.copy(e):jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(zr,jo,this.up):li.lookAt(jo,zr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(li),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Km),ll.child=e,this.dispatchEvent(ll),ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new P(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new P,hi=new P,hl=new P,ui=new P,Gs=new P,Ws=new P,ku=new P,ul=new P,fl=new P,dl=new P,pl=new ct,ml=new ct,gl=new ct,ki=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),hi.subVectors(n,t),hl.subVectors(e,t);let o=On.dot(On),a=On.dot(hi),c=On.dot(hl),l=hi.dot(hi),h=hi.dot(hl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,x=(o*h-a*c)*u;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(o,ui.y),c.addScaledVector(a,ui.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return pl.setScalar(0),ml.setScalar(0),gl.setScalar(0),pl.fromBufferAttribute(e,t),ml.fromBufferAttribute(e,n),gl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pl,r.x),o.addScaledVector(ml,r.y),o.addScaledVector(gl,r.z),o}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),hi.subVectors(e,t),On.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),On.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Ws.subVectors(r,n),ul.subVectors(e,n);let c=Gs.dot(ul),l=Ws.dot(ul);if(c<=0&&l<=0)return t.copy(n);fl.subVectors(e,s);let h=Gs.dot(fl),f=Ws.dot(fl);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Gs,o);dl.subVectors(e,r);let d=Gs.dot(dl),x=Ws.dot(dl);if(x>=0&&d<=x)return t.copy(r);let g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Ws,a);let m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return ku.subVectors(r,s),a=(f-h)/(f-h+(d-x)),t.copy(s).addScaledVector(ku,a);let p=1/(m+g+u);return o=g*p,a=u*p,t.copy(n).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ea={h:0,s:0,l:0};function xl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=ah(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xl(o,r,e+1/3),this.g=xl(o,r,e),this.b=xl(o,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return st.fromWorkingColorSpace(nn.copy(this),e),Math.round(je(nn.r*255,0,255))*65536+Math.round(je(nn.g*255,0,255))*256+Math.round(je(nn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=kt){st.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(ea);let n=qr(Bi.h,ea.h,t),s=qr(Bi.s,ea.s,t),r=qr(Bi.l,ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new qe;qe.NAMES=rd;var Jm=0,un=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=cs,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=va,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==va&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zt=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xt,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new P,ta=new Pe,$m=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ma,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ma&&(e.usage=this.usage),e}};var jr=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var eo=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qm=0,Tn=new Be,_l=new Ct,Xs=new P,xn=new sn,kr=new sn,Wt=new P,It=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ch(e)?eo:jr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return _l.lookAt(e),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(xn.min,kr.min),xn.expandByPoint(Wt),Wt.addVectors(xn.max,kr.max),xn.expandByPoint(Wt)):(xn.expandByPoint(kr.min),xn.expandByPoint(kr.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(Xs.fromBufferAttribute(e,l),Wt.add(Xs)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new P,c[R]=new P;let l=new P,h=new P,f=new P,u=new Pe,d=new Pe,x=new Pe,g=new P,m=new P;function p(R,v,S){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,v),f.fromBufferAttribute(n,S),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,v),x.fromBufferAttribute(r,S),h.sub(l),f.sub(l),d.sub(u),x.sub(u);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(C),a[R].add(g),a[v].add(g),a[S].add(g),c[R].add(m),c[v].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,v=y.length;R<v;++R){let S=y[R],C=S.start,F=S.count;for(let B=C,L=C+F;B<L;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new P,_=new P,T=new P,b=new P;function A(R){T.fromBufferAttribute(s,R),b.copy(T);let v=a[R];M.copy(v),M.sub(T.multiplyScalar(T.dot(v))).normalize(),_.crossVectors(b,v);let C=_.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,v=y.length;R<v;++R){let S=y[R],C=S.start,F=S.count;for(let B=C,L=C+F;B<L;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,f=new P;if(e)for(let u=0,d=e.count;u<d;u+=3){let x=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let p=0;p<h;p++)u[x++]=l[d++]}return new Dt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vu=new Be,ss=new ps,na=new hn,Hu=new P,ia=new P,sa=new P,ra=new P,yl=new P,oa=new P,Gu=new P,aa=new P,Tt=class extends Ct{constructor(e=new It,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(yl.fromBufferAttribute(f,e),o?oa.addScaledVector(yl,h):oa.addScaledVector(yl.sub(t),h))}t.add(oa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(na.containsPoint(ss.origin)===!1&&(ss.intersectSphere(na,Hu)===null||ss.origin.distanceToSquared(Hu)>(e.far-e.near)**2))&&(Vu.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=M;_<T;_+=3){let b=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);s=ca(this,p,e,n,l,h,f,b,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=ca(this,o,e,n,l,h,f,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=u.length;x<g;x++){let m=u[x],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=M;_<T;_+=3){let b=_,A=_+1,R=_+2;s=ca(this,p,e,n,l,h,f,b,A,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let y=m,M=m+1,_=m+2;s=ca(this,o,e,n,l,h,f,y,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function jm(i,e,t,n,s,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===kn,a),c===null)return null;aa.copy(a),aa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(aa);return l<t.near||l>t.far?null:{distance:l,point:aa.clone(),object:i}}function ca(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ia),i.getVertexPosition(c,sa),i.getVertexPosition(l,ra);let h=jm(i,e,t,n,ia,sa,ra,Gu);if(h){let f=new P;ki.getBarycoord(Gu,ia,sa,ra,f),s&&(h.uv=ki.getInterpolatedAttribute(s,a,c,l,f,new Pe)),r&&(h.uv1=ki.getInterpolatedAttribute(r,a,c,l,f,new Pe)),o&&(h.normal=ki.getInterpolatedAttribute(o,a,c,l,f,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new P,materialIndex:0};ki.getNormal(ia,sa,ra,u.normal),h.face=u,h.barycoord=f}return h}var En=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2));function x(g,m,p,y,M,_,T,b,A,R,v){let S=_/A,C=T/R,F=_/2,B=T/2,L=b/2,V=A+1,O=R+1,z=0,N=0,k=new P;for(let K=0;K<O;K++){let H=K*C-B;for(let ee=0;ee<V;ee++){let ue=ee*S-F;k[g]=ue*y,k[m]=H*M,k[p]=L,l.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[p]=b>0?1:-1,h.push(k.x,k.y,k.z),f.push(ee/A),f.push(1-K/R),z+=1}}for(let K=0;K<R;K++)for(let H=0;H<A;H++){let ee=u+H+V*K,ue=u+H+V*(K+1),G=u+(H+1)+V*(K+1),q=u+(H+1)+V*K;c.push(ee,ue,q),c.push(ue,G,q),N+=6}a.addGroup(d,N,v),d+=N,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function e0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var od={clone:bs,merge:rn},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},to=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new P,Wu=new Pe,Xu=new Pe,Xt=class extends to{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ys=1,Ta=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(qs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new Xt(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new Xt(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new Xt(qs,Ys,e,t);a.layers=this.layers,this.add(a);let c=new Xt(qs,Ys,e,t);c.layers=this.layers,this.add(c);let l=new Xt(qs,Ys,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},no=class extends Bt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ys,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Aa=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new no(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Mi});r.uniforms.tEquirect.value=t;let o=new Tt(s,r),a=t.minFilter;return t.minFilter===Hn&&(t.minFilter=cn),new Ta(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;l.inputState.pinching&&u>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var io=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xt,this.environmentIntensity=1,this.environmentRotation=new xt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ma,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new P,er=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var qu=new P,Yu=new ct,Zu=new ct,s0=new P,Ku=new Be,la=new P,vl=new hn,Ju=new Be,Ml=new ps,ms=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cl,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingBox.expandByPoint(la)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingSphere.expandByPoint(la)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(s),e.ray.intersectsSphere(vl)!==!1&&(Ju.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(Ju),!(this.boundingBox!==null&&Ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ml)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Yu.fromBufferAttribute(s.attributes.skinIndex,e),Zu.fromBufferAttribute(s.attributes.skinWeight,e),qu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Zu.getComponent(r);if(o!==0){let a=Yu.getComponent(r);Ku.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(s0.copy(qu).applyMatrix4(Ku),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},tr=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},so=class extends Bt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=$t,h=$t,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$u=new Be,r0=new Be,ro=class i{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:r0;$u.multiplyMatrices(a,t[r]),$u.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new so(t,e,e,Mn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new tr),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Gi=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Be,Qu=new Be,ha=[],ju=new sn,o0=new Be,Vr=new Tt,Hr=new hn,oo=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),ju.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Hr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),Qu.multiplyMatrices(n,Zs),Vr.matrixWorld=Qu,Vr.raycast(e,ha);for(let o=0,a=ha.length;o<a;o++){let c=ha[o];c.instanceId=r,c.object=this,t.push(c)}ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,rc,Rn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new P,a0=new P,c0=new Qe,Xn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sl.subVectors(n,t).cross(a0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||c0.getNormalMatrix(e),s=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new hn,ua=new P,nr=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],x=s[9],g=s[10],m=s[11],p=s[12],y=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,u-l,m-d,_-p).normalize(),n[1].setComponents(c+r,u+l,m+d,_+p).normalize(),n[2].setComponents(c+o,u+h,m+x,_+y).normalize(),n[3].setComponents(c-o,u-h,m-x,_-y).normalize(),n[4].setComponents(c-a,u-f,m-g,_-M).normalize(),t===qn)n[5].setComponents(c+a,u+f,m+g,_+M).normalize();else if(t===Jr)n[5].setComponents(a,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ua.x=s.normal.x>0?e.max.x:e.min.x,ua.y=s.normal.y>0?e.max.y:e.min.y,ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ir=class extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ea=new P,Ra=new P,ef=new Be,Gr=new ps,fa=new hn,bl=new P,tf=new P,gs=class extends Ct{constructor(e=new It,t=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ea.fromBufferAttribute(t,s-1),Ra.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ea.distanceTo(Ra);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;ef.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(ef);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=l){let p=h.getX(g),y=h.getX(g+1),M=da(this,e,Gr,c,p,y,g);M&&t.push(M)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(d),p=da(this,e,Gr,c,g,m,x-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let g=d,m=x-1;g<m;g+=l){let p=da(this,e,Gr,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=da(this,e,Gr,c,x-1,d,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function da(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ea.fromBufferAttribute(a,s),Ra.fromBufferAttribute(a,r),t.distanceSqToSegment(Ea,Ra,bl,tf)>n)return;bl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bl);if(!(l<e.near||l>e.far))return{distance:l,point:tf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var nf=new P,sf=new P,ao=class extends gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)nf.fromBufferAttribute(t,s),sf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nf.distanceTo(sf);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},co=class extends gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},sr=class extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rf=new Be,Ul=new ps,pa=new hn,ma=new P,lo=class extends Ct{constructor(e=new It,t=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;rf.copy(s).invert(),Ul.copy(e.ray).applyMatrix4(rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=u,g=d;x<g;x++){let m=l.getX(x);ma.fromBufferAttribute(f,m),of(ma,m,c,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=u,g=d;x<g;x++)ma.fromBufferAttribute(f,x),of(ma,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function of(i,e,t,n,s,r,o){let a=Ul.distanceSqToPoint(i);if(a<t){let c=new P;Ul.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ho=class extends Bt{constructor(e,t,n,s,r,o,a,c,l,h=as){if(h!==as&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=Xi),n===void 0&&h===hs&&(n=Ss),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$t,this.minFilter=c!==void 0?c:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Pe:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,c=new Be;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rr=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ca=class extends rr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ga=new P,wl=new hh,Tl=new hh,Al=new hh,or=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ga.subVectors(s[0],s[1]).add(s[0]),l=ga);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),wl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,x,g,m),Tl.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,x,g,m),Al.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(wl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Tl.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Al.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(wl.calc(c),Tl.calc(c),Al.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function af(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function l0(i,e){let t=1-i;return t*t*e}function h0(i,e){return 2*(1-i)*i*e}function u0(i,e){return i*i*e}function Yr(i,e,t,n){return l0(i,e)+h0(i,t)+u0(i,n)}function f0(i,e){let t=1-i;return t*t*t*e}function d0(i,e){let t=1-i;return 3*t*t*i*e}function p0(i,e){return 3*(1-i)*i*i*e}function m0(i,e){return i*i*i*e}function Zr(i,e,t,n,s){return f0(i,e)+d0(i,t)+p0(i,n)+m0(i,s)}var uo=class extends yn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends yn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,s.x,r.x,o.x,a.x),Zr(e,s.y,r.y,o.y,a.y),Zr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends yn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends yn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends yn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(e,s.x,r.x,o.x),Yr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends yn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(e,s.x,r.x,o.x),Yr(e,s.y,r.y,o.y),Yr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(af(a,c.x,l.x,h.x,f.x),af(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},cf=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:or,CubicBezierCurve:uo,CubicBezierCurve3:Ia,EllipseCurve:rr,LineCurve:fo,LineCurve3:Pa,QuadraticBezierCurve:po,QuadraticBezierCurve3:La,SplineCurve:mo}),Da=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cf[s.type]().fromJSON(s))}return this}},Ua=class extends Da{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fo(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new po(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new uo(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new mo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new rr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Na=class i extends It{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new P,u=new Pe,d=new P,x=new P,g=new P,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(x)}for(let y=0;y<=t;y++){let M=n+y*h*s,_=Math.sin(M),T=Math.cos(M);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*_,f.y=e[b].y,f.z=e[b].x*T,o.push(f.x,f.y,f.z),u.x=y/t,u.y=b/(e.length-1),a.push(u.x,u.y);let A=c[3*b+0]*_,R=c[3*b+1],v=c[3*b+0]*T;l.push(A,R,v)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let _=M+y*e.length,T=_,b=_+e.length,A=_+e.length+1,R=_+1;r.push(T,b,R),r.push(A,R,b)}this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},go=class i extends Na{constructor(e=1,t=1,n=4,s=8){let r=new Ua;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},xo=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new P,h=new Pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vn=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,g=[],m=n/2,p=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function y(){let _=new P,T=new P,b=0,A=(t-e)/n;for(let R=0;R<=r;R++){let v=[],S=R/r,C=S*(t-e)+e;for(let F=0;F<=s;F++){let B=F/s,L=B*c+a,V=Math.sin(L),O=Math.cos(L);T.x=C*V,T.y=-S*n+m,T.z=C*O,f.push(T.x,T.y,T.z),_.set(V,A,O).normalize(),u.push(_.x,_.y,_.z),d.push(B,1-S),v.push(x++)}g.push(v)}for(let R=0;R<s;R++)for(let v=0;v<r;v++){let S=g[v][R],C=g[v+1][R],F=g[v+1][R+1],B=g[v][R+1];(e>0||v!==0)&&(h.push(S,C,B),b+=3),(t>0||v!==r-1)&&(h.push(C,F,B),b+=3)}l.addGroup(p,b,0),p+=b}function M(_){let T=x,b=new Pe,A=new P,R=0,v=_===!0?e:t,S=_===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*S,0),u.push(0,S,0),d.push(.5,.5),x++;let C=x;for(let F=0;F<=s;F++){let L=F/s*c+a,V=Math.cos(L),O=Math.sin(L);A.x=v*O,A.y=m*S,A.z=v*V,f.push(A.x,A.y,A.z),u.push(0,S,0),b.x=V*.5+.5,b.y=O*.5*S+.5,d.push(b.x,b.y),x++}for(let F=0;F<s;F++){let B=T+F,L=C+F;_===!0?h.push(L,L+1,B):h.push(L+1,L,B),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fa=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new P,_=new P,T=new P;for(let b=0;b<t.length;b+=3)d(t[b+0],M),d(t[b+1],_),d(t[b+2],T),c(M,_,T,y)}function c(y,M,_,T){let b=T+1,A=[];for(let R=0;R<=b;R++){A[R]=[];let v=y.clone().lerp(_,R/b),S=M.clone().lerp(_,R/b),C=b-R;for(let F=0;F<=C;F++)F===0&&R===b?A[R][F]=v:A[R][F]=v.clone().lerp(S,F/C)}for(let R=0;R<b;R++)for(let v=0;v<2*(b-R)-1;v++){let S=Math.floor(v/2);v%2===0?(u(A[R][S+1]),u(A[R+1][S]),u(A[R][S])):(u(A[R][S+1]),u(A[R+1][S+1]),u(A[R+1][S]))}}function l(y){let M=new P;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new P;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(_,1-T)}x(),f()}function f(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],T=o[y+4],b=Math.max(M,_,T),A=Math.min(M,_,T);b>.9&&A<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function x(){let y=new P,M=new P,_=new P,T=new P,b=new Pe,A=new Pe,R=new Pe;for(let v=0,S=0;v<r.length;v+=9,S+=6){y.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),b.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),T.copy(y).add(M).add(_).divideScalar(3);let C=m(T);g(b,S+0,y,C),g(A,S+2,M,C),g(R,S+4,_,C)}}function g(y,M,_,T){T<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var _o=class i extends Fa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xs=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,u=t/c,d=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let y=p*u-o;for(let M=0;M<l;M++){let _=M*f-r;x.push(_,-y,0),g.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let M=y+l*p,_=y+l*(p+1),T=y+1+l*(p+1),b=y+1+l*p;d.push(M,_,b),d.push(_,T,b)}this.setIndex(d),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(g,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},yo=class i extends It{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=e,u=(t-e)/s,d=new P,x=new Pe;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}f+=u}for(let g=0;g<s;g++){let m=g*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,_=y+n+1,T=y+n+2,b=y+1;a.push(M,_,b),a.push(_,T,b)}}this.setIndex(a),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vo=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,f=new P,u=new P;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let g=x/s*r,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,y=(s+1)*d+x;o.push(g,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vt=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oa=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ba=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function g0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function x0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function lf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function ad(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},za=class extends gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pl:r=e,a=2*t-n;break;case Ll:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Pl:o=e,c=2*n-t;break;case Ll:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),g=x*x,m=g*x,p=-u*m+2*u*g-u*x,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*x+1,M=(-1-d)*m+(1.5+d)*g+.5*x,_=d*m-d*g;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+y*o[l+T]+M*o[c+T]+_*o[f+T];return r}},ka=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Va=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xa(t,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xa(e.times,Array),values:xa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new za(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case us:t=this.InterpolantFactoryMethodDiscrete;break;case fs:t=this.InterpolantFactoryMethodLinear;break;case _a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return us;case this.InterpolantFactoryMethodLinear:return fs;case this.InterpolantFactoryMethodSmooth:return _a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&g0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_a,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let x=0;x!==n;++x){let g=t[f+x];if(g!==t[u+x]||g!==t[d+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=fs;var xi=class extends vn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=us;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends vn{};Mo.prototype.ValueTypeName="color";var Kn=class extends vn{};Kn.prototype.ValueTypeName="number";var Ha=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Xe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jn=class extends vn{InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}};Jn.prototype.ValueTypeName="quaternion";Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends vn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=us;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends vn{};$n.prototype.ValueTypeName="vector";var So=class{constructor(e="",t=-1,n=[],s=Wf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(y0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(vn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=x0(c);c=lf(c,1,h),l=lf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Kn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,d,x,g){if(d.length!==0){let m=[],p=[];ad(d,m,p,x),m.length!==0&&g.push(new f(u,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let f=0;f<l.length;f++){let u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let g=0;g<u[x].morphTargets.length;g++)d[u[x].morphTargets[g]]=-1;for(let g in d){let m=[],p=[];for(let y=0;y!==u[x].morphTargets.length;++y){let M=u[x];m.push(M.time),p.push(M.morphTarget===g?1:0)}s.push(new Kn(".morphTargetInfluence["+g+"]",m,p))}c=d.length*o}else{let d=".bones["+t[f].name+"]";n($n,d+".position",u,"pos",s),n(Jn,d+".quaternion",u,"rot",s),n($n,d+".scale",u,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function _0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Kn;case"vector":case"vector2":case"vector3":case"vector4":return $n;case"color":return Mo;case"quaternion":return Jn;case"bool":case"boolean":return xi;case"string":return _i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function y0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_0(i.type);if(i.times===void 0){let t=[],n=[];ad(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ar=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],x=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null}}},cd=new ar,Qn=class{constructor(e){this.manager=e!==void 0?e:cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},Nl=class extends Error{constructor(e,t){super(e),this.response=t}},cr=class extends Qn{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:s});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=fi[e],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,x=d!==0,g=0,m=new ReadableStream({start(p){y();function y(){f.read().then(({done:M,value:_})=>{if(M)p.close();else{g+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:d});for(let b=0,A=h.length;b<A;b++){let R=h[b];R.onProgress&&R.onProgress(T)}p.enqueue(_),y()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Nl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(x=>d.decode(x))}}}).then(l=>{di.add(e,l);let h=fi[e];delete fi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=fi[e];if(h===void 0)throw this.manager.itemError(e),l;delete fi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ga=class extends Qn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Js("img");function c(){h(),di.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var bo=class extends Qn{constructor(e){super(e)}load(e,t,n,s){let r=new Bt,o=new Ga(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},_s=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wo=class extends _s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},El=new Be,hf=new P,uf=new P,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),El.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(El),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(El)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=class extends To{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ds*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ao=class extends _s{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ff=new Be,Wr=new P,Rl=new P,Ol=class extends To{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wr),Rl.copy(n.position),Rl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Rl),n.updateMatrixWorld(),s.makeTranslation(-Wr.x,-Wr.y,-Wr.z),ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ff)}},Eo=class extends _s{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ol}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yi=class extends to{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bl=class extends To{constructor(){super(new yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Bl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ro=class extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=di.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return di.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),di.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(e,c),r.manager.itemStart(e)}};var Wa=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var uh="\\[\\]\\.:\\/",v0=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",M0="[^"+uh.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",fh),b0=/(WCOD+)?/.source.replace("WCOD",M0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),T0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),A0=new RegExp("^"+S0+b0+w0+T0+"$"),E0=["material","materials","bones","map"],zl=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(e){let t=A0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=zl;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iv=new Float32Array(1);function dh(i,e,t,n){let s=R0(n);switch(t){case Jl:return i*e;case Ql:return i*e;case jl:return i*e*2;case rc:return i*e/s.components*s.byteLength;case oc:return i*e/s.components*s.byteLength;case eh:return i*e*2/s.components*s.byteLength;case ac:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case cc:return i*e*4/s.components*s.byteLength;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:case fc:return Math.max(i,16)*Math.max(e,8)/4;case lc:case uc:return Math.max(i,8)*Math.max(e,8)/2;case dc:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case th:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Dc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R0(i){switch(i){case ei:case Yl:return{byteLength:1,components:1};case hr:case Zl:case ur:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Xi:case nc:case Rn:return{byteLength:4,components:1};case Kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xa);function Ld(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],g=f[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let g=f[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,j0=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Sg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Rg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zg=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qg=`#ifdef USE_NORMALMAP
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
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,px=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Fx=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ox=`#define DISTANCE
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
}`,Bx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`uniform float scale;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define MATCAP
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
}`,Kx=`#define NORMAL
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
}`,Jx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$x=`#define PHONG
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
}`,Qx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jx=`#define STANDARD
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
}`,e_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,t_=`#define TOON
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
}`,n_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,i_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,o_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,a_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:I0,alphahash_pars_fragment:P0,alphamap_fragment:L0,alphamap_pars_fragment:D0,alphatest_fragment:U0,alphatest_pars_fragment:N0,aomap_fragment:F0,aomap_pars_fragment:O0,batching_pars_vertex:B0,batching_vertex:z0,begin_vertex:k0,beginnormal_vertex:V0,bsdfs:H0,iridescence_fragment:G0,bumpmap_pars_fragment:W0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:Z0,color_fragment:K0,color_pars_fragment:J0,color_pars_vertex:$0,color_vertex:Q0,common:j0,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:cg,envmap_common_pars_fragment:lg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:dg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:vg,lights_pars_begin:Mg,lights_toon_fragment:bg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Eg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Ig,lights_fragment_end:Pg,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:Bg,map_particle_pars_fragment:zg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:Zg,normal_pars_fragment:Kg,normal_pars_vertex:Jg,normal_vertex:$g,normalmap_pars_fragment:Qg,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:tx,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ox,dithering_fragment:ax,dithering_pars_fragment:cx,roughnessmap_fragment:lx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:fx,shadowmap_vertex:dx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:_x,specularmap_fragment:yx,specularmap_pars_fragment:vx,tonemapping_fragment:Mx,tonemapping_pars_fragment:Sx,transmission_fragment:bx,transmission_pars_fragment:wx,uv_pars_fragment:Tx,uv_pars_vertex:Ax,uv_vertex:Ex,worldpos_vertex:Rx,background_vert:Cx,background_frag:Ix,backgroundCube_vert:Px,backgroundCube_frag:Lx,cube_vert:Dx,cube_frag:Ux,depth_vert:Nx,depth_frag:Fx,distanceRGBA_vert:Ox,distanceRGBA_frag:Bx,equirect_vert:zx,equirect_frag:kx,linedashed_vert:Vx,linedashed_frag:Hx,meshbasic_vert:Gx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:qx,meshmatcap_vert:Yx,meshmatcap_frag:Zx,meshnormal_vert:Kx,meshnormal_frag:Jx,meshphong_vert:$x,meshphong_frag:Qx,meshphysical_vert:jx,meshphysical_frag:e_,meshtoon_vert:t_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:o_,sprite_vert:a_,sprite_frag:c_},Re={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ti={basic:{uniforms:rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:rn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:rn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:rn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new qe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:rn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:rn([Re.points,Re.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:rn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:rn([Re.common,Re.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:rn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:rn([Re.sprite,Re.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:rn([Re.common,Re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:rn([Re.lights,Re.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ti.physical={uniforms:rn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Nc={r:0,b:0,g:0},ws=new xt,l_=new Be;function h_(i,e,t,n,s,r,o){let a=new qe(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function x(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function g(M){let _=!1,T=x(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let T=x(_);T&&(T.isCubeTexture||T.mapping===Co)?(h===void 0&&(h=new Tt(new En(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:bs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(_.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(ws)),h.material.toneMapped=st.getTransfer(T.colorSpace)!==pt,(f!==T||u!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=T,u=T.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Tt(new xs(2,2),new _n({name:"BackgroundMaterial",uniforms:bs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=st.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||u!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=T,u=T.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Nc,lh(i)),n.buffers.color.setClear(Nc.r,Nc.g,Nc.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:g,addToRenderList:m,dispose:y}}function u_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(S,C,F,B,L){let V=!1,O=f(B,F,C);r!==O&&(r=O,l(r.object)),V=d(S,B,F,L),V&&x(S,B,F,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(S,C,F,B),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function f(S,C,F){let B=F.wireframe===!0,L=n[S.id];L===void 0&&(L={},n[S.id]=L);let V=L[C.id];V===void 0&&(V={},L[C.id]=V);let O=V[B];return O===void 0&&(O=u(c()),V[B]=O),O}function u(S){let C=[],F=[],B=[];for(let L=0;L<t;L++)C[L]=0,F[L]=0,B[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:B,object:S,attributes:{},index:null}}function d(S,C,F,B){let L=r.attributes,V=C.attributes,O=0,z=F.getAttributes();for(let N in z)if(z[N].location>=0){let K=L[N],H=V[N];if(H===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),K===void 0||K.attribute!==H||H&&K.data!==H.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function x(S,C,F,B){let L={},V=C.attributes,O=0,z=F.getAttributes();for(let N in z)if(z[N].location>=0){let K=V[N];K===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(K=S.instanceColor));let H={};H.attribute=K,K&&K.data&&(H.data=K.data),L[N]=H,O++}r.attributes=L,r.attributesNum=O,r.index=B}function g(){let S=r.newAttributes;for(let C=0,F=S.length;C<F;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){let F=r.newAttributes,B=r.enabledAttributes,L=r.attributeDivisors;F[S]=1,B[S]===0&&(i.enableVertexAttribArray(S),B[S]=1),L[S]!==C&&(i.vertexAttribDivisor(S,C),L[S]=C)}function y(){let S=r.newAttributes,C=r.enabledAttributes;for(let F=0,B=C.length;F<B;F++)C[F]!==S[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function M(S,C,F,B,L,V,O){O===!0?i.vertexAttribIPointer(S,C,F,L,V):i.vertexAttribPointer(S,C,F,B,L,V)}function _(S,C,F,B){g();let L=B.attributes,V=F.getAttributes(),O=C.defaultAttributeValues;for(let z in V){let N=V[z];if(N.location>=0){let k=L[z];if(k===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),k!==void 0){let K=k.normalized,H=k.itemSize,ee=e.get(k);if(ee===void 0)continue;let ue=ee.buffer,G=ee.type,q=ee.bytesPerElement,re=G===i.INT||G===i.UNSIGNED_INT||k.gpuType===nc;if(k.isInterleavedBufferAttribute){let j=k.data,fe=j.stride,X=k.offset;if(j.isInstancedInterleavedBuffer){for(let Y=0;Y<N.locationSize;Y++)p(N.location+Y,j.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Y=0;Y<N.locationSize;Y++)m(N.location+Y);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Y=0;Y<N.locationSize;Y++)M(N.location+Y,H/N.locationSize,G,K,fe*q,(X+H/N.locationSize*Y)*q,re)}else{if(k.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)p(N.location+j,k.meshPerAttribute);S.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let j=0;j<N.locationSize;j++)m(N.location+j);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let j=0;j<N.locationSize;j++)M(N.location+j,H/N.locationSize,G,K,H*q,H/N.locationSize*j*q,re)}}else if(O!==void 0){let K=O[z];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(N.location,K);break;case 3:i.vertexAttrib3fv(N.location,K);break;case 4:i.vertexAttrib4fv(N.location,K);break;default:i.vertexAttrib1fv(N.location,K)}}}}y()}function T(){R();for(let S in n){let C=n[S];for(let F in C){let B=C[F];for(let L in B)h(B[L].object),delete B[L];delete C[F]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let F in C){let B=C[F];for(let L in B)h(B[L].object),delete B[L];delete C[F]}delete n[S.id]}function A(S){for(let C in n){let F=n[C];if(F[S.id]===void 0)continue;let B=F[S.id];for(let L in B)h(B[L].object),delete B[L];delete F[S.id]}}function R(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function f_(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];t.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],u[x]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*u[g];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function d_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ei&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:b}}function p_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Xn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,M=y*4,_=p.clippingState||null;c.value=_,_=h(x,u,M,d);for(let T=0;T!==M;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=d+g*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==g;++M,_+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function m_(i){let e=new WeakMap;function t(o,a){return a===ja?o.mapping=ys:a===ec&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ja||a===ec)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Aa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var pr=4,ld=[.125,.215,.35,.446,.526,.582],Es=20,ph=new yi,hd=new qe,mh=null,gh=0,xh=0,_h=!1,As=(1+Math.sqrt(5))/2,dr=1/As,ud=[new P(-As,dr,0),new P(As,dr,0),new P(-dr,0,As),new P(dr,0,As),new P(0,As,-dr),new P(0,As,dr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],g_=new P,Bc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=g_}=r;mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mh,gh,xh),this._renderer.xr.enabled=_h,e.scissorTest=!1,Fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ur,format:Mn,colorSpace:Qt,depthBuffer:!1},s=fd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x_(r)),this._blurMaterial=__(r,e,t)}return s}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,ph)}_sceneToCubeUV(e,t,n,s,r){let c=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(hd),f.toneMapping=Si,f.autoClear=!1;let x=new zt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new Tt(new En,x),m=!1,p=e.background;p?p.isColor&&(x.color.copy(p),e.background=null,m=!0):(x.color.copy(hd),m=!0);for(let y=0;y<6;y++){let M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let _=this._cubeSize;Fc(s,M*_,y>2?_:0,_,_),f.setRenderTarget(s),m&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ys||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Fc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ud[(s-r-1)%ud.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Tt(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Es-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Es;m>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Es}`);let p=[],y=0;for(let A=0;A<Es;++A){let R=A/g,v=Math.exp(-R*R/2);p.push(v),A===0?y+=v:A<m&&(y+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=x,u.mipInt.value=M-n;let _=this._sizeLods[s],T=3*_*(s>M-pr?s-M+pr:0),b=4*(this._cubeSize-_);Fc(t,T,b,3*_,2*_),c.setRenderTarget(t),c.render(f,ph)}};function x_(i){let e=[],t=[],n=[],s=i,r=i-pr+1+ld.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-pr?c=ld[o-i+pr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,x=6,g=3,m=2,p=1,y=new Float32Array(g*x*d),M=new Float32Array(m*x*d),_=new Float32Array(p*x*d);for(let b=0;b<d;b++){let A=b%3*2/3-1,R=b>2?0:-1,v=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(v,g*x*b),M.set(u,m*x*b);let S=[b,b,b,b,b,b];_.set(S,p*x*b)}let T=new It;T.setAttribute("position",new Dt(y,g)),T.setAttribute("uv",new Dt(M,m)),T.setAttribute("faceIndex",new Dt(_,p)),e.push(T),s>pr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fd(i,e,t){let n=new Zn(i,e,t);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function __(i,e,t){let n=new Float32Array(Es),s=new P(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function dd(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function pd(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Rh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function y_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ja||c===ec,h=c===ys||c===vs;if(l||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Bc(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Bc(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function v_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M_(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,x=f.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let M=0,_=y.length;M<_;M+=3){let T=y[M+0],b=y[M+1],A=y[M+2];u.push(T,b,b,A,A,T)}}else if(x!==void 0){let y=x.array;g=x.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let T=M+0,b=M+1,A=M+2;u.push(T,b,b,A,A,T)}}else return;let m=new(ch(u)?eo:jr)(u,1);m.version=g;let p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function S_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function l(u,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,u*o,x),t.update(d,n,x))}function h(u,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];t.update(m,n,1)}function f(u,d,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=d[y]*g[y];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function b_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let v=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let _=a.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*T*4*f),A=new $r(b,_,T,f);A.type=Rn,A.needsUpdate=!0;let R=M*4;for(let S=0;S<f;S++){let C=m[S],F=p[S],B=y[S],L=_*T*4*S;for(let V=0;V<C.count;V++){let O=V*R;d===!0&&(s.fromBufferAttribute(C,V),b[L+O+0]=s.x,b[L+O+1]=s.y,b[L+O+2]=s.z,b[L+O+3]=0),x===!0&&(s.fromBufferAttribute(F,V),b[L+O+4]=s.x,b[L+O+5]=s.y,b[L+O+6]=s.z,b[L+O+7]=0),g===!0&&(s.fromBufferAttribute(B,V),b[L+O+8]=s.x,b[L+O+9]=s.y,b[L+O+10]=s.z,b[L+O+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Pe(_,T)},n.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function T_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Dd=new Bt,md=new ho(1,1),Ud=new $r,Nd=new wa,Fd=new no,gd=[],xd=[],_d=new Float32Array(16),yd=new Float32Array(9),vd=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kc(i,e){let t=xd[e];t===void 0&&(t=new Int32Array(e),xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),Gt(t,n)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),Gt(t,n)}}function L_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),Gt(t,n)}}function D_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function O_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(md.compareFunction=sh,r=md):r=Dd,t.setTexture2D(e||r,s)}function H_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nd,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Fd,s)}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ud,s)}function X_(i){switch(i){case 5126:return A_;case 35664:return E_;case 35665:return R_;case 35666:return C_;case 35674:return I_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return U_;case 35668:case 35672:return N_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return W_}}function q_(i,e){i.uniform1fv(this.addr,e)}function Y_(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function Z_(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function K_(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function J_(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $_(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Q_(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function j_(i,e){i.uniform1iv(this.addr,e)}function ey(i,e){i.uniform2iv(this.addr,e)}function ty(i,e){i.uniform3iv(this.addr,e)}function ny(i,e){i.uniform4iv(this.addr,e)}function iy(i,e){i.uniform1uiv(this.addr,e)}function sy(i,e){i.uniform2uiv(this.addr,e)}function ry(i,e){i.uniform3uiv(this.addr,e)}function oy(i,e){i.uniform4uiv(this.addr,e)}function ay(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Dd,r[o])}function cy(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nd,r[o])}function ly(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Fd,r[o])}function hy(i,e,t){let n=this.cache,s=e.length,r=kc(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ud,r[o])}function uy(i){switch(i){case 5126:return q_;case 35664:return Y_;case 35665:return Z_;case 35666:return K_;case 35674:return J_;case 35675:return $_;case 35676:return Q_;case 5124:case 35670:return j_;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return hy}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X_(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uy(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Md(i,e){i.seq.push(e),i.map[e.id]=e}function fy(i,e,t){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),o=yh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Md(t,l===void 0?new vh(a,i,e):new Mh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Sh(a),Md(t,f)),t=f}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);fy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dy=37297,py=0;function my(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bd=new Qe;function gy(i){st._getMatrix(bd,st.workingColorSpace,i);let e=`mat3( ${bd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Kr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+my(i.getShaderSource(e),o)}else return s}function xy(i,e){let t=gy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _y(i,e){let t;switch(e){case Ff:t="Linear";break;case Of:t="Reinhard";break;case Bf:t="Cineon";break;case zf:t="ACESFilmic";break;case Vf:t="AgX";break;case Hf:t="Neutral";break;case kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oc=new P;function yy(){st.getLuminanceCoefficients(Oc);let i=Oc.x.toFixed(4),e=Oc.y.toFixed(4),t=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function My(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Fo(i){return i!==""}function Td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var by=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(by,Ty)}var wy=new Map;function Ty(i,e){let t=et[e];if(t===void 0){let n=wy.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bh(t)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(i){return i.replace(Ay,Ey)}function Ey(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ry(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function Cy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case vs:e="ENVMAP_TYPE_CUBE";break;case Co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Iy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function Py(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xl:e="ENVMAP_BLENDING_MULTIPLY";break;case Uf:e="ENVMAP_BLENDING_MIX";break;case Nf:e="ENVMAP_BLENDING_ADD";break}return e}function Ly(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Dy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ry(t),l=Cy(t),h=Iy(t),f=Py(t),u=Ly(t),d=vy(t),x=My(r),g=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(m=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[Rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?et.tonemapping_pars_fragment:"",t.toneMapping!==Si?_y("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,xy("linearToOutputTexel",t.outputColorSpace),yy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=bh(o),o=Td(o,t),o=Ad(o,t),a=bh(a),a=Td(a,t),a=Ad(a,t),o=Ed(o),a=Ed(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+o,_=y+p+a,T=Sd(s,s.VERTEX_SHADER,M),b=Sd(s,s.FRAGMENT_SHADER,_);s.attachShader(g,T),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g).trim(),B=s.getShaderInfoLog(T).trim(),L=s.getShaderInfoLog(b).trim(),V=!0,O=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,b);else{let z=wd(s,T,"vertex"),N=wd(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+z+`
`+N)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||L==="")&&(O=!1);O&&(C.diagnostics={runnable:V,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:L,prefix:p}})}s.deleteShader(T),s.deleteShader(b),R=new mr(s,g),v=Sy(s,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,dy)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=py++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=b,this}var Uy=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=Uy++,this.code=e,this.usedTimes=0}};function Ny(i,e,t,n,s,r,o){let a=new Qr,c=new wh,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,C,F,B){let L=F.fog,V=B.geometry,O=v.isMeshStandardMaterial?F.environment:null,z=(v.isMeshStandardMaterial?t:e).get(v.envMap||O),N=z&&z.mapping===Co?z.image.height:null,k=x[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let K=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,H=K!==void 0?K.length:0,ee=0;V.morphAttributes.position!==void 0&&(ee=1),V.morphAttributes.normal!==void 0&&(ee=2),V.morphAttributes.color!==void 0&&(ee=3);let ue,G,q,re;if(k){let ft=ti[k];ue=ft.vertexShader,G=ft.fragmentShader}else ue=v.vertexShader,G=v.fragmentShader,c.update(v),q=c.getVertexShaderID(v),re=c.getFragmentShaderID(v);let j=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),X=B.isInstancedMesh===!0,Y=B.isBatchedMesh===!0,ve=!!v.map,pe=!!v.matcap,me=!!z,D=!!v.aoMap,Le=!!v.lightMap,be=!!v.bumpMap,he=!!v.normalMap,$=!!v.displacementMap,Ee=!!v.emissiveMap,Se=!!v.metalnessMap,I=!!v.roughnessMap,w=v.anisotropy>0,W=v.clearcoat>0,ne=v.dispersion>0,oe=v.iridescence>0,te=v.sheen>0,we=v.transmission>0,xe=w&&!!v.anisotropyMap,le=W&&!!v.clearcoatMap,Ve=W&&!!v.clearcoatNormalMap,_e=W&&!!v.clearcoatRoughnessMap,ge=oe&&!!v.iridescenceMap,Ce=oe&&!!v.iridescenceThicknessMap,Ae=te&&!!v.sheenColorMap,de=te&&!!v.sheenRoughnessMap,De=!!v.specularMap,Ne=!!v.specularColorMap,ze=!!v.specularIntensityMap,U=we&&!!v.transmissionMap,se=we&&!!v.thicknessMap,Q=!!v.gradientMap,ce=!!v.alphaMap,Me=v.alphaTest>0,Te=!!v.alphaHash,Ze=!!v.extensions,wt=Si;v.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(wt=i.toneMapping);let en={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:ue,fragmentShader:G,defines:v.defines,customVertexShaderID:q,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Y,batchingColor:Y&&B._colorsTexture!==null,instancing:X,instancingColor:X&&B.instanceColor!==null,instancingMorph:X&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qt,alphaToCoverage:!!v.alphaToCoverage,map:ve,matcap:pe,envMap:me,envMapMode:me&&z.mapping,envMapCubeUVHeight:N,aoMap:D,lightMap:Le,bumpMap:be,normalMap:he,displacementMap:u&&$,emissiveMap:Ee,normalMapObjectSpace:he&&v.normalMapType===Yf,normalMapTangentSpace:he&&v.normalMapType===ih,metalnessMap:Se,roughnessMap:I,anisotropy:w,anisotropyMap:xe,clearcoat:W,clearcoatMap:le,clearcoatNormalMap:Ve,clearcoatRoughnessMap:_e,dispersion:ne,iridescence:oe,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:te,sheenColorMap:Ae,sheenRoughnessMap:de,specularMap:De,specularColorMap:Ne,specularIntensityMap:ze,transmission:we,transmissionMap:U,thicknessMap:se,gradientMap:Q,opaque:v.transparent===!1&&v.blending===cs&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:Me,alphaHash:Te,combine:v.combine,mapUv:ve&&g(v.map.channel),aoMapUv:D&&g(v.aoMap.channel),lightMapUv:Le&&g(v.lightMap.channel),bumpMapUv:be&&g(v.bumpMap.channel),normalMapUv:he&&g(v.normalMap.channel),displacementMapUv:$&&g(v.displacementMap.channel),emissiveMapUv:Ee&&g(v.emissiveMap.channel),metalnessMapUv:Se&&g(v.metalnessMap.channel),roughnessMapUv:I&&g(v.roughnessMap.channel),anisotropyMapUv:xe&&g(v.anisotropyMap.channel),clearcoatMapUv:le&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:de&&g(v.sheenRoughnessMap.channel),specularMapUv:De&&g(v.specularMap.channel),specularColorMapUv:Ne&&g(v.specularColorMap.channel),specularIntensityMapUv:ze&&g(v.specularIntensityMap.channel),transmissionMapUv:U&&g(v.transmissionMap.channel),thicknessMapUv:se&&g(v.thicknessMap.channel),alphaMapUv:ce&&g(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(he||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!V.attributes.uv&&(ve||ce),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:fe,skinning:B.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ee,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===pt,decodeVideoTextureEmissive:Ee&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===pt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nt,flipSided:v.side===jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(y(S,v),M(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function M(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let S=x[v.type],C;if(S){let F=ti[S];C=od.clone(F.uniforms)}else C=v.uniforms;return C}function T(v,S){let C;for(let F=0,B=h.length;F<B;F++){let L=h[F];if(L.cacheKey===S){C=L,++C.usedTimes;break}}return C===void 0&&(C=new Dy(i,S,v,r),h.push(C)),C}function b(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function A(v){c.remove(v)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:R}}function Fy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Oy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,d,x,g,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=g,p.group=m),e++,p}function a(f,u,d,x,g,m){let p=o(f,u,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,u,d,x,g,m){let p=o(f,u,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||Oy),n.length>1&&n.sort(u||Cd),s.length>1&&s.sort(u||Cd)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function By(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Id,i.set(n,[o])):s>=r.length?(o=new Id,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function zy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new qe};break;case"SpotLight":t={position:new P,direction:new P,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function ky(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vy=0;function Hy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gy(i){let e=new zy,t=ky(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Be,o=new Be;function a(l){let h=0,f=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,y=0,M=0,_=0,T=0,b=0,A=0;l.sort(Hy);for(let v=0,S=l.length;v<S;v++){let C=l[v],F=C.color,B=C.intensity,L=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*B,f+=F.g*B,u+=F.b*B;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],B);A++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,N=t.get(C);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=O,d++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(F).multiplyScalar(B),O.distance=L,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[g]=O;let z=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,z.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[g]=z.matrix,C.castShadow){let N=t.get(C);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.spotShadow[g]=N,n.spotShadowMap[g]=V,_++}g++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(F).multiplyScalar(B),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let z=C.shadow,N=t.get(C);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,n.pointShadow[x]=N,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=C.shadow.matrix,M++}n.point[x]=O,x++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(B),O.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.directionalLength!==d||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,R.directionalLength=d,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=A,n.version=Vy++)}function c(l,h){let f=0,u=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let M=l[p];if(M.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Pd(i){let e=new Gy(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Wy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pd(i),e.set(s,[a])):r>=o.length?(a=new Pd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Yy(i,e,t){let n=new nr,s=new Pe,r=new Pe,o=new ct,a=new Oa({depthPacking:qf}),c=new Ba,l={},h=t.maxTextureSize,f={[kn]:jt,[jt]:kn,[Nt]:Nt},u=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new It;x.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Tt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let p=this.type;this.render=function(b,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let v=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Mi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=p!==jn&&this.type===jn,L=p===jn&&this.type!==jn;for(let V=0,O=b.length;V<O;V++){let z=b[V],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();if(s.multiply(k),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,N.mapSize.y=r.y)),N.map===null||B===!0||L===!0){let H=this.type!==jn?{minFilter:$t,magFilter:$t}:{};N.map!==null&&N.map.dispose(),N.map=new Zn(s.x,s.y,H),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let K=N.getViewportCount();for(let H=0;H<K;H++){let ee=N.getViewport(H);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),F.viewport(o),N.updateMatrices(z,H),n=N.getFrustum(),_(A,R,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===jn&&y(N,R),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,S,C)};function y(b,A){let R=e.update(g);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Zn(s.x,s.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(A,null,R,u,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(A,null,R,d,g,null)}function M(b,A,R,v){let S=null,C=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let F=S.uuid,B=A.uuid,L=l[F];L===void 0&&(L={},l[F]=L);let V=L[B];V===void 0&&(V=S.clone(),L[B]=V,A.addEventListener("dispose",T)),S=V}if(S.visible=A.visible,S.wireframe=A.wireframe,v===jn?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=R}return S}function _(b,A,R,v,S){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let B=e.update(b),L=b.material;if(Array.isArray(L)){let V=B.groups;for(let O=0,z=V.length;O<z;O++){let N=V[O],k=L[N.materialIndex];if(k&&k.visible){let K=M(b,k,v,S);b.onBeforeShadow(i,b,A,R,B,K,N),i.renderBufferDirect(R,null,B,K,b,N),b.onAfterShadow(i,b,A,R,B,K,N)}}}else if(L.visible){let V=M(b,L,v,S);b.onBeforeShadow(i,b,A,R,B,V,null),i.renderBufferDirect(R,null,B,V,b,null),b.onAfterShadow(i,b,A,R,B,V,null)}}let F=b.children;for(let B=0,L=F.length;B<L;B++)_(F[B],A,R,v,S)}function T(b){b.target.removeEventListener("dispose",T);for(let R in l){let v=l[R],S=b.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var Zy={[qa]:Ya,[Za]:$a,[Ka]:Qa,[ls]:Ja,[Ya]:qa,[$a]:Za,[Qa]:Ka,[Ja]:ls};function Ky(i,e){function t(){let U=!1,se=new ct,Q=null,ce=new ct(0,0,0,0);return{setMask:function(Me){Q!==Me&&!U&&(i.colorMask(Me,Me,Me,Me),Q=Me)},setLocked:function(Me){U=Me},setClear:function(Me,Te,Ze,wt,en){en===!0&&(Me*=wt,Te*=wt,Ze*=wt),se.set(Me,Te,Ze,wt),ce.equals(se)===!1&&(i.clearColor(Me,Te,Ze,wt),ce.copy(se))},reset:function(){U=!1,Q=null,ce.set(-1,0,0,0)}}}function n(){let U=!1,se=!1,Q=null,ce=null,Me=null;return{setReversed:function(Te){if(se!==Te){let Ze=e.get("EXT_clip_control");se?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let wt=Me;Me=null,this.setClear(wt)}se=Te},getReversed:function(){return se},setTest:function(Te){Te?j(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Te){Q!==Te&&!U&&(i.depthMask(Te),Q=Te)},setFunc:function(Te){if(se&&(Te=Zy[Te]),ce!==Te){switch(Te){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Te}},setLocked:function(Te){U=Te},setClear:function(Te){Me!==Te&&(se&&(Te=1-Te),i.clearDepth(Te),Me=Te)},reset:function(){U=!1,Q=null,ce=null,Me=null,se=!1}}}function s(){let U=!1,se=null,Q=null,ce=null,Me=null,Te=null,Ze=null,wt=null,en=null;return{setTest:function(ft){U||(ft?j(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(ft){se!==ft&&!U&&(i.stencilMask(ft),se=ft)},setFunc:function(ft,Dn,oi){(Q!==ft||ce!==Dn||Me!==oi)&&(i.stencilFunc(ft,Dn,oi),Q=ft,ce=Dn,Me=oi)},setOp:function(ft,Dn,oi){(Te!==ft||Ze!==Dn||wt!==oi)&&(i.stencilOp(ft,Dn,oi),Te=ft,Ze=Dn,wt=oi)},setLocked:function(ft){U=ft},setClear:function(ft){en!==ft&&(i.clearStencil(ft),en=ft)},reset:function(){U=!1,se=null,Q=null,ce=null,Me=null,Te=null,Ze=null,wt=null,en=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,y=null,M=null,_=null,T=null,b=null,A=new qe(0,0,0),R=0,v=!1,S=null,C=null,F=null,B=null,L=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=z>=2);let k=null,K={},H=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),ue=new ct().fromArray(H),G=new ct().fromArray(ee);function q(U,se,Q,ce){let Me=new Uint8Array(4),Te=i.createTexture();i.bindTexture(U,Te),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<Q;Ze++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(se+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Te}let re={};re[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(ls),be(!1),he(kl),j(i.CULL_FACE),D(Mi);function j(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function fe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function X(U,se){return f[U]!==se?(i.bindFramebuffer(U,se),f[U]=se,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=se),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Y(U,se){let Q=d,ce=!1;if(U){Q=u.get(se),Q===void 0&&(Q=[],u.set(se,Q));let Me=U.textures;if(Q.length!==Me.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Ze=Me.length;Te<Ze;Te++)Q[Te]=i.COLOR_ATTACHMENT0+Te;Q.length=Me.length,ce=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ce=!0);ce&&i.drawBuffers(Q)}function ve(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let pe={[Vi]:i.FUNC_ADD,[xf]:i.FUNC_SUBTRACT,[_f]:i.FUNC_REVERSE_SUBTRACT};pe[yf]=i.MIN,pe[vf]=i.MAX;let me={[Mf]:i.ZERO,[Sf]:i.ONE,[bf]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Ef]:i.DST_COLOR,[Tf]:i.DST_ALPHA,[wf]:i.ONE_MINUS_SRC_COLOR,[va]:i.ONE_MINUS_SRC_ALPHA,[Rf]:i.ONE_MINUS_DST_COLOR,[Af]:i.ONE_MINUS_DST_ALPHA,[If]:i.CONSTANT_COLOR,[Pf]:i.ONE_MINUS_CONSTANT_COLOR,[Lf]:i.CONSTANT_ALPHA,[Df]:i.ONE_MINUS_CONSTANT_ALPHA};function D(U,se,Q,ce,Me,Te,Ze,wt,en,ft){if(U===Mi){g===!0&&(fe(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),U!==gf){if(U!==m||ft!==v){if((p!==Vi||_!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,_=Vi),ft)switch(U){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,M=null,T=null,b=null,A.set(0,0,0),R=0,m=U,v=ft}return}Me=Me||se,Te=Te||Q,Ze=Ze||ce,(se!==p||Me!==_)&&(i.blendEquationSeparate(pe[se],pe[Me]),p=se,_=Me),(Q!==y||ce!==M||Te!==T||Ze!==b)&&(i.blendFuncSeparate(me[Q],me[ce],me[Te],me[Ze]),y=Q,M=ce,T=Te,b=Ze),(wt.equals(A)===!1||en!==R)&&(i.blendColor(wt.r,wt.g,wt.b,en),A.copy(wt),R=en),m=U,v=!1}function Le(U,se){U.side===Nt?fe(i.CULL_FACE):j(i.CULL_FACE);let Q=U.side===jt;se&&(Q=!Q),be(Q),U.blending===cs&&U.transparent===!1?D(Mi):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ce=U.stencilWrite;a.setTest(ce),ce&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ee(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function he(U){U!==df?(j(i.CULL_FACE),U!==C&&(U===kl?i.cullFace(i.BACK):U===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),C=U}function $(U){U!==F&&(O&&i.lineWidth(U),F=U)}function Ee(U,se,Q){U?(j(i.POLYGON_OFFSET_FILL),(B!==se||L!==Q)&&(i.polygonOffset(se,Q),B=se,L=Q)):fe(i.POLYGON_OFFSET_FILL)}function Se(U){U?j(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function I(U){U===void 0&&(U=i.TEXTURE0+V-1),k!==U&&(i.activeTexture(U),k=U)}function w(U,se,Q){Q===void 0&&(k===null?Q=i.TEXTURE0+V-1:Q=k);let ce=K[Q];ce===void 0&&(ce={type:void 0,texture:void 0},K[Q]=ce),(ce.type!==U||ce.texture!==se)&&(k!==Q&&(i.activeTexture(Q),k=Q),i.bindTexture(U,se||re[U]),ce.type=U,ce.texture=se)}function W(){let U=K[k];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(U){ue.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ue.copy(U))}function de(U){G.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),G.copy(U))}function De(U,se){let Q=l.get(se);Q===void 0&&(Q=new WeakMap,l.set(se,Q));let ce=Q.get(U);ce===void 0&&(ce=i.getUniformBlockIndex(se,U.name),Q.set(U,ce))}function Ne(U,se){let ce=l.get(se).get(U);c.get(se)!==ce&&(i.uniformBlockBinding(se,ce,U.__bindingPointIndex),c.set(se,ce))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,K={},f={},u=new WeakMap,d=[],x=null,g=!1,m=null,p=null,y=null,M=null,_=null,T=null,b=null,A=new qe(0,0,0),R=0,v=!1,S=null,C=null,F=null,B=null,L=null,ue.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:fe,bindFramebuffer:X,drawBuffers:Y,useProgram:ve,setBlending:D,setMaterial:Le,setFlipSided:be,setCullFace:he,setLineWidth:$,setPolygonOffset:Ee,setScissorTest:Se,activeTexture:I,bindTexture:w,unbindTexture:W,compressedTexImage2D:ne,compressedTexImage3D:oe,texImage2D:ge,texImage3D:Ce,updateUBOMapping:De,uniformBlockBinding:Ne,texStorage2D:Ve,texStorage3D:_e,texSubImage2D:te,texSubImage3D:we,compressedTexSubImage2D:xe,compressedTexSubImage3D:le,scissor:Ae,viewport:de,reset:ze}}function Jy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,w){return d?new OffscreenCanvas(I,w):Js("canvas")}function g(I,w,W){let ne=1,oe=Se(I);if((oe.width>W||oe.height>W)&&(ne=W/Math.max(oe.width,oe.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let te=Math.floor(ne*oe.width),we=Math.floor(ne*oe.height);f===void 0&&(f=x(te,we));let xe=w?x(te,we):f;return xe.width=te,xe.height=we,xe.getContext("2d").drawImage(I,0,0,te,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+te+"x"+we+")."),xe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,w,W,ne,oe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let te=w;if(w===i.RED&&(W===i.FLOAT&&(te=i.R32F),W===i.HALF_FLOAT&&(te=i.R16F),W===i.UNSIGNED_BYTE&&(te=i.R8)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.R8UI),W===i.UNSIGNED_SHORT&&(te=i.R16UI),W===i.UNSIGNED_INT&&(te=i.R32UI),W===i.BYTE&&(te=i.R8I),W===i.SHORT&&(te=i.R16I),W===i.INT&&(te=i.R32I)),w===i.RG&&(W===i.FLOAT&&(te=i.RG32F),W===i.HALF_FLOAT&&(te=i.RG16F),W===i.UNSIGNED_BYTE&&(te=i.RG8)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RG8UI),W===i.UNSIGNED_SHORT&&(te=i.RG16UI),W===i.UNSIGNED_INT&&(te=i.RG32UI),W===i.BYTE&&(te=i.RG8I),W===i.SHORT&&(te=i.RG16I),W===i.INT&&(te=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGB8UI),W===i.UNSIGNED_SHORT&&(te=i.RGB16UI),W===i.UNSIGNED_INT&&(te=i.RGB32UI),W===i.BYTE&&(te=i.RGB8I),W===i.SHORT&&(te=i.RGB16I),W===i.INT&&(te=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),W===i.UNSIGNED_INT&&(te=i.RGBA32UI),W===i.BYTE&&(te=i.RGBA8I),W===i.SHORT&&(te=i.RGBA16I),W===i.INT&&(te=i.RGBA32I)),w===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),w===i.RGBA){let we=oe?Kr:st.getTransfer(ne);W===i.FLOAT&&(te=i.RGBA32F),W===i.HALF_FLOAT&&(te=i.RGBA16F),W===i.UNSIGNED_BYTE&&(te=we===pt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(I,w){let W;return I?w===null||w===Xi||w===Ss?W=i.DEPTH24_STENCIL8:w===Rn?W=i.DEPTH32F_STENCIL8:w===hr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xi||w===Ss?W=i.DEPTH_COMPONENT24:w===Rn?W=i.DEPTH_COMPONENT32F:w===hr&&(W=i.DEPTH_COMPONENT16),W}function T(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==$t&&I.minFilter!==cn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function b(I){let w=I.target;w.removeEventListener("dispose",b),R(w),w.isVideoTexture&&h.delete(w)}function A(I){let w=I.target;w.removeEventListener("dispose",A),S(w)}function R(I){let w=n.get(I);if(w.__webglInit===void 0)return;let W=I.source,ne=u.get(W);if(ne){let oe=ne[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&v(I),Object.keys(ne).length===0&&u.delete(W)}n.remove(I)}function v(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let W=I.source,ne=u.get(W);delete ne[w.__cacheKey],o.memory.textures--}function S(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let oe=0;oe<w.__webglFramebuffer[ne].length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[ne][oe]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=I.textures;for(let ne=0,oe=W.length;ne<oe;ne++){let te=n.get(W[ne]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(W[ne])}n.remove(I)}let C=0;function F(){C=0}function B(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function L(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function V(I,w){let W=n.get(I);if(I.isVideoTexture&&$(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let ne=I.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,I,w);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function O(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){G(W,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function z(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){G(W,I,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function N(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){q(W,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let k={[Yn]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Hi]:i.MIRRORED_REPEAT},K={[$t]:i.NEAREST,[tc]:i.NEAREST_MIPMAP_NEAREST,[Ms]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[lr]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},H={[Zf]:i.NEVER,[ed]:i.ALWAYS,[Kf]:i.LESS,[sh]:i.LEQUAL,[Jf]:i.EQUAL,[jf]:i.GEQUAL,[$f]:i.GREATER,[Qf]:i.NOTEQUAL};function ee(I,w){if(w.type===Rn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===cn||w.magFilter===lr||w.magFilter===Ms||w.magFilter===Hn||w.minFilter===cn||w.minFilter===lr||w.minFilter===Ms||w.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,k[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,k[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,k[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,K[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,H[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$t||w.minFilter!==Ms&&w.minFilter!==Hn||w.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ue(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",b));let ne=w.source,oe=u.get(ne);oe===void 0&&(oe={},u.set(ne,oe));let te=L(w);if(te!==I.__cacheKey){oe[te]===void 0&&(oe[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[te].usedTimes++;let we=oe[I.__cacheKey];we!==void 0&&(oe[I.__cacheKey].usedTimes--,we.usedTimes===0&&v(w)),I.__cacheKey=te,I.__webglTexture=oe[te].texture}return W}function G(I,w,W){let ne=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ne=i.TEXTURE_3D);let oe=ue(I,w),te=w.source;t.bindTexture(ne,I.__webglTexture,i.TEXTURE0+W);let we=n.get(te);if(te.version!==we.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let xe=st.getPrimaries(st.workingColorSpace),le=w.colorSpace===bi?null:st.getPrimaries(w.colorSpace),Ve=w.colorSpace===bi||xe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let _e=g(w.image,!1,s.maxTextureSize);_e=Ee(w,_e);let ge=r.convert(w.format,w.colorSpace),Ce=r.convert(w.type),Ae=M(w.internalFormat,ge,Ce,w.colorSpace,w.isVideoTexture);ee(ne,w);let de,De=w.mipmaps,Ne=w.isVideoTexture!==!0,ze=we.__version===void 0||oe===!0,U=te.dataReady,se=T(w,_e);if(w.isDepthTexture)Ae=_(w.format===hs,w.type),ze&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,Ae,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Ae,_e.width,_e.height,0,ge,Ce,null));else if(w.isDataTexture)if(De.length>0){Ne&&ze&&t.texStorage2D(i.TEXTURE_2D,se,Ae,De[0].width,De[0].height);for(let Q=0,ce=De.length;Q<ce;Q++)de=De[Q],Ne?U&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,de.width,de.height,ge,Ce,de.data):t.texImage2D(i.TEXTURE_2D,Q,Ae,de.width,de.height,0,ge,Ce,de.data);w.generateMipmaps=!1}else Ne?(ze&&t.texStorage2D(i.TEXTURE_2D,se,Ae,_e.width,_e.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,ge,Ce,_e.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,_e.width,_e.height,0,ge,Ce,_e.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ne&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ae,De[0].width,De[0].height,_e.depth);for(let Q=0,ce=De.length;Q<ce;Q++)if(de=De[Q],w.format!==Mn)if(ge!==null)if(Ne){if(U)if(w.layerUpdates.size>0){let Me=dh(de.width,de.height,w.format,w.type);for(let Te of w.layerUpdates){let Ze=de.data.subarray(Te*Me/de.data.BYTES_PER_ELEMENT,(Te+1)*Me/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Te,de.width,de.height,1,ge,Ze)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,_e.depth,ge,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Ae,de.width,de.height,_e.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,de.width,de.height,_e.depth,ge,Ce,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,Ae,de.width,de.height,_e.depth,0,ge,Ce,de.data)}else{Ne&&ze&&t.texStorage2D(i.TEXTURE_2D,se,Ae,De[0].width,De[0].height);for(let Q=0,ce=De.length;Q<ce;Q++)de=De[Q],w.format!==Mn?ge!==null?Ne?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,de.width,de.height,ge,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,Ae,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?U&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,de.width,de.height,ge,Ce,de.data):t.texImage2D(i.TEXTURE_2D,Q,Ae,de.width,de.height,0,ge,Ce,de.data)}else if(w.isDataArrayTexture)if(Ne){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ae,_e.width,_e.height,_e.depth),U)if(w.layerUpdates.size>0){let Q=dh(_e.width,_e.height,w.format,w.type);for(let ce of w.layerUpdates){let Me=_e.data.subarray(ce*Q/_e.data.BYTES_PER_ELEMENT,(ce+1)*Q/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,_e.width,_e.height,1,ge,Ce,Me)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ge,Ce,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,_e.width,_e.height,_e.depth,0,ge,Ce,_e.data);else if(w.isData3DTexture)Ne?(ze&&t.texStorage3D(i.TEXTURE_3D,se,Ae,_e.width,_e.height,_e.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ge,Ce,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,_e.width,_e.height,_e.depth,0,ge,Ce,_e.data);else if(w.isFramebufferTexture){if(ze)if(Ne)t.texStorage2D(i.TEXTURE_2D,se,Ae,_e.width,_e.height);else{let Q=_e.width,ce=_e.height;for(let Me=0;Me<se;Me++)t.texImage2D(i.TEXTURE_2D,Me,Ae,Q,ce,0,ge,Ce,null),Q>>=1,ce>>=1}}else if(De.length>0){if(Ne&&ze){let Q=Se(De[0]);t.texStorage2D(i.TEXTURE_2D,se,Ae,Q.width,Q.height)}for(let Q=0,ce=De.length;Q<ce;Q++)de=De[Q],Ne?U&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,ge,Ce,de):t.texImage2D(i.TEXTURE_2D,Q,Ae,ge,Ce,de);w.generateMipmaps=!1}else if(Ne){if(ze){let Q=Se(_e);t.texStorage2D(i.TEXTURE_2D,se,Ae,Q.width,Q.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Ce,_e)}else t.texImage2D(i.TEXTURE_2D,0,Ae,ge,Ce,_e);m(w)&&p(ne),we.__version=te.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function q(I,w,W){if(w.image.length!==6)return;let ne=ue(I,w),oe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let te=n.get(oe);if(oe.version!==te.__version||ne===!0){t.activeTexture(i.TEXTURE0+W);let we=st.getPrimaries(st.workingColorSpace),xe=w.colorSpace===bi?null:st.getPrimaries(w.colorSpace),le=w.colorSpace===bi||we===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ve=w.isCompressedTexture||w.image[0].isCompressedTexture,_e=w.image[0]&&w.image[0].isDataTexture,ge=[];for(let ce=0;ce<6;ce++)!Ve&&!_e?ge[ce]=g(w.image[ce],!0,s.maxCubemapSize):ge[ce]=_e?w.image[ce].image:w.image[ce],ge[ce]=Ee(w,ge[ce]);let Ce=ge[0],Ae=r.convert(w.format,w.colorSpace),de=r.convert(w.type),De=M(w.internalFormat,Ae,de,w.colorSpace),Ne=w.isVideoTexture!==!0,ze=te.__version===void 0||ne===!0,U=oe.dataReady,se=T(w,Ce);ee(i.TEXTURE_CUBE_MAP,w);let Q;if(Ve){Ne&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,De,Ce.width,Ce.height);for(let ce=0;ce<6;ce++){Q=ge[ce].mipmaps;for(let Me=0;Me<Q.length;Me++){let Te=Q[Me];w.format!==Mn?Ae!==null?Ne?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Te.width,Te.height,Ae,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,De,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Te.width,Te.height,Ae,de,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,De,Te.width,Te.height,0,Ae,de,Te.data)}}}else{if(Q=w.mipmaps,Ne&&ze){Q.length>0&&se++;let ce=Se(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,De,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_e){Ne?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ge[ce].width,ge[ce].height,Ae,de,ge[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,De,ge[ce].width,ge[ce].height,0,Ae,de,ge[ce].data);for(let Me=0;Me<Q.length;Me++){let Ze=Q[Me].image[ce].image;Ne?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,Ze.width,Ze.height,Ae,de,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,De,Ze.width,Ze.height,0,Ae,de,Ze.data)}}else{Ne?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ae,de,ge[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,De,Ae,de,ge[ce]);for(let Me=0;Me<Q.length;Me++){let Te=Q[Me];Ne?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,Ae,de,Te.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,De,Ae,de,Te.image[ce])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),te.__version=oe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function re(I,w,W,ne,oe,te){let we=r.convert(W.format,W.colorSpace),xe=r.convert(W.type),le=M(W.internalFormat,we,xe,W.colorSpace),Ve=n.get(w),_e=n.get(W);if(_e.__renderTarget=w,!Ve.__hasExternalTextures){let ge=Math.max(1,w.width>>te),Ce=Math.max(1,w.height>>te);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,te,le,ge,Ce,w.depth,0,we,xe,null):t.texImage2D(oe,te,le,ge,Ce,0,we,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),he(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,oe,_e.__webglTexture,0,be(w)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,oe,_e.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(I,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ne=w.depthTexture,oe=ne&&ne.isDepthTexture?ne.type:null,te=_(w.stencilBuffer,oe),we=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=be(w);he(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,te,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,I)}else{let ne=w.textures;for(let oe=0;oe<ne.length;oe++){let te=ne[oe],we=r.convert(te.format,te.colorSpace),xe=r.convert(te.type),le=M(te.internalFormat,we,xe,te.colorSpace),Ve=be(w);W&&he(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,le,w.width,w.height):he(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,le,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,le,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(w.depthTexture);ne.__renderTarget=w,(!ne.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let oe=ne.__webglTexture,te=be(w);if(w.depthTexture.format===as)he(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(w.depthTexture.format===hs)he(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function X(I){let w=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ne){let oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ne.removeEventListener("dispose",oe)};ne.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=ne}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");fe(w.__webglFramebuffer,I)}else if(W){w.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ne]),w.__webglDepthbuffer[ne]===void 0)w.__webglDepthbuffer[ne]=i.createRenderbuffer(),j(w.__webglDepthbuffer[ne],I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,te)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),j(w.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(I,w,W){let ne=n.get(I);w!==void 0&&re(ne.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&X(I)}function ve(I){let w=I.texture,W=n.get(I),ne=n.get(w);I.addEventListener("dispose",A);let oe=I.textures,te=I.isWebGLCubeRenderTarget===!0,we=oe.length>1;if(we||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=w.version,o.memory.textures++),te){W.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[xe]=[];for(let le=0;le<w.mipmaps.length;le++)W.__webglFramebuffer[xe][le]=i.createFramebuffer()}else W.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let xe=0;xe<w.mipmaps.length;xe++)W.__webglFramebuffer[xe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(we)for(let xe=0,le=oe.length;xe<le;xe++){let Ve=n.get(oe[xe]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&he(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let xe=0;xe<oe.length;xe++){let le=oe[xe];W.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[xe]);let Ve=r.convert(le.format,le.colorSpace),_e=r.convert(le.type),ge=M(le.internalFormat,Ve,_e,le.colorSpace,I.isXRRenderTarget===!0),Ce=be(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ge,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,W.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),j(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),ee(i.TEXTURE_CUBE_MAP,w);for(let xe=0;xe<6;xe++)if(w.mipmaps&&w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)re(W.__webglFramebuffer[xe][le],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,le);else re(W.__webglFramebuffer[xe],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let xe=0,le=oe.length;xe<le;xe++){let Ve=oe[xe],_e=n.get(Ve);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),ee(i.TEXTURE_2D,Ve),re(W.__webglFramebuffer,I,Ve,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(Ve)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ne.__webglTexture),ee(xe,w),w.mipmaps&&w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)re(W.__webglFramebuffer[le],I,w,i.COLOR_ATTACHMENT0,xe,le);else re(W.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,xe,0);m(w)&&p(xe),t.unbindTexture()}I.depthBuffer&&X(I)}function pe(I){let w=I.textures;for(let W=0,ne=w.length;W<ne;W++){let oe=w[W];if(m(oe)){let te=y(I),we=n.get(oe).__webglTexture;t.bindTexture(te,we),p(te),t.unbindTexture()}}}let me=[],D=[];function Le(I){if(I.samples>0){if(he(I)===!1){let w=I.textures,W=I.width,ne=I.height,oe=i.COLOR_BUFFER_BIT,te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(I),xe=w.length>1;if(xe)for(let le=0;le<w.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let le=0;le<w.length;le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[le]);let Ve=n.get(w[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,W,ne,0,0,W,ne,oe,i.NEAREST),c===!0&&(me.length=0,D.length=0,me.push(i.COLOR_ATTACHMENT0+le),I.depthBuffer&&I.resolveDepthBuffer===!1&&(me.push(te),D.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let le=0;le<w.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,we.__webglColorRenderbuffer[le]);let Ve=n.get(w[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function be(I){return Math.min(s.maxSamples,I.samples)}function he(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Ee(I,w){let W=I.colorSpace,ne=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Qt&&W!==bi&&(st.getTransfer(W)===pt?(ne!==Mn||oe!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=V,this.setTexture2DArray=O,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=Y,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=X,this.setupFrameBufferTexture=re,this.useMultisampledRTT=he}function $y(i,e){function t(n,s=bi){let r,o=st.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===$l)return i.RGB;if(n===Mn)return i.RGBA;if(n===Ql)return i.LUMINANCE;if(n===jl)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===eh)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===Io||n===Po||n===Lo||n===Do)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===pc)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc||n===Cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Ic||n===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===th||n===Lc||n===Dc||n===Uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Bt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:Qy,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,x=null,g=new Ah,m=t.getContextAttributes(),p=null,y=null,M=[],_=[],T=new Pe,b=null,A=new Xt;A.viewport=new ct;let R=new Xt;R.viewport=new ct;let v=[A,R],S=new Wa,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let q=M[G];return q===void 0&&(q=new Qs,M[G]=q),q.getTargetRaySpace()},this.getControllerGrip=function(G){let q=M[G];return q===void 0&&(q=new Qs,M[G]=q),q.getGripSpace()},this.getHand=function(G){let q=M[G];return q===void 0&&(q=new Qs,M[G]=q),q.getHandSpace()};function B(G){let q=_.indexOf(G.inputSource);if(q===-1)return;let re=M[q];re!==void 0&&(re.update(G.inputSource,G.frame,l||o),re.dispatchEvent({type:G.type,data:G.inputSource}))}function L(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",V);for(let G=0;G<M.length;G++){let q=_[G];q!==null&&(_[G]=null,M[G].disconnect(q))}C=null,F=null,g.reset(),e.setRenderTarget(p),d=null,u=null,f=null,s=null,y=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",L),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,j=null,fe=null;m.depth&&(fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=m.stencil?hs:as,j=m.stencil?Ss:Xi);let X={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(X),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Zn(u.textureWidth,u.textureHeight,{format:Mn,type:ei,depthTexture:new ho(u.textureWidth,u.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Zn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(G){for(let q=0;q<G.removed.length;q++){let re=G.removed[q],j=_.indexOf(re);j>=0&&(_[j]=null,M[j].disconnect(re))}for(let q=0;q<G.added.length;q++){let re=G.added[q],j=_.indexOf(re);if(j===-1){for(let X=0;X<M.length;X++)if(X>=_.length){_.push(re),j=X;break}else if(_[X]===null){_[X]=re,j=X;break}if(j===-1)break}let fe=M[j];fe&&fe.connect(re)}}let O=new P,z=new P;function N(G,q,re){O.setFromMatrixPosition(q.matrixWorld),z.setFromMatrixPosition(re.matrixWorld);let j=O.distanceTo(z),fe=q.projectionMatrix.elements,X=re.projectionMatrix.elements,Y=fe[14]/(fe[10]-1),ve=fe[14]/(fe[10]+1),pe=(fe[9]+1)/fe[5],me=(fe[9]-1)/fe[5],D=(fe[8]-1)/fe[0],Le=(X[8]+1)/X[0],be=Y*D,he=Y*Le,$=j/(-D+Le),Ee=$*-D;if(q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ee),G.translateZ($),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),fe[10]===-1)G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Se=Y+$,I=ve+$,w=be-Ee,W=he+(j-Ee),ne=pe*ve/I*Se,oe=me*ve/I*Se;G.projectionMatrix.makePerspective(w,W,ne,oe,Se,I),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function k(G,q){q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let q=G.near,re=G.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(re=g.depthFar)),S.near=R.near=A.near=q,S.far=R.far=A.far=re,(C!==S.near||F!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,F=S.far),A.layers.mask=G.layers.mask|2,R.layers.mask=G.layers.mask|4,S.layers.mask=A.layers.mask|R.layers.mask;let j=G.parent,fe=S.cameras;k(S,j);for(let X=0;X<fe.length;X++)k(fe[X],j);fe.length===2?N(S,A,R):S.projectionMatrix.copy(A.projectionMatrix),K(G,S,j)};function K(G,q,re){re===null?G.matrix.copy(q.matrixWorld):(G.matrix.copy(re.matrixWorld),G.matrix.invert(),G.matrix.multiply(q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(q.projectionMatrix),G.projectionMatrixInverse.copy(q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ds*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let H=null;function ee(G,q){if(h=q.getViewerPose(l||o),x=q,h!==null){let re=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let j=!1;re.length!==S.cameras.length&&(S.cameras.length=0,j=!0);for(let Y=0;Y<re.length;Y++){let ve=re[Y],pe=null;if(d!==null)pe=d.getViewport(ve);else{let D=f.getViewSubImage(u,ve);pe=D.viewport,Y===0&&(e.setRenderTargetTextures(y,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(y))}let me=v[Y];me===void 0&&(me=new Xt,me.layers.enable(Y),me.viewport=new ct,v[Y]=me),me.matrix.fromArray(ve.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(ve.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(pe.x,pe.y,pe.width,pe.height),Y===0&&(S.matrix.copy(me.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),j===!0&&S.cameras.push(me)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let Y=f.getDepthInformation(re[0]);Y&&Y.isValid&&Y.texture&&g.init(e,Y,s.renderState)}}for(let re=0;re<M.length;re++){let j=_[re],fe=M[re];j!==null&&fe!==void 0&&fe.update(j,q,l||o)}H&&H(G,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),x=null}let ue=new Ld;ue.setAnimationLoop(ee),this.setAnimationLoop=function(G){H=G},this.dispose=function(){}}},Ts=new xt,e1=new Be;function t1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,Ts.copy(_),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),m.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(Ts)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let _=M.program;n.uniformBlockBinding(y,_)}function l(y,M){let _=s[y.id];_===void 0&&(x(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(y,T);let b=e.render.frame;r[y.id]!==b&&(u(y),r[y.id]=b)}function h(y){let M=f();y.__bindingPointIndex=M;let _=i.createBuffer(),T=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let M=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,A=_.length;b<A;b++){let R=Array.isArray(_[b])?_[b]:[_[b]];for(let v=0,S=R.length;v<S;v++){let C=R[v];if(d(C,b,v,T)===!0){let F=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],L=0;for(let V=0;V<B.length;V++){let O=B[V],z=g(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,F+L,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,L),L+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,_,T){let b=y.value,A=M+"_"+_;if(T[A]===void 0)return typeof b=="number"||typeof b=="boolean"?T[A]=b:T[A]=b.clone(),!0;{let R=T[A];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return T[A]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function x(y){let M=y.uniforms,_=0,T=16;for(let A=0,R=M.length;A<R;A++){let v=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,C=v.length;S<C;S++){let F=v[S],B=Array.isArray(F.value)?F.value:[F.value];for(let L=0,V=B.length;L<V;L++){let O=B[L],z=g(O),N=_%T,k=N%z.boundary,K=N+k;_+=k,K!==0&&T-K<z.storage&&(_+=T-K),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=z.storage}}}let b=_%T;return b>0&&(_+=T-b),y.__size=_,y.__cache={},this}function g(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var zc=class{constructor(e={}){let{canvas:t=td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=Si,this.toneMappingExposure=1;let _=this,T=!1,b=0,A=0,R=null,v=-1,S=null,C=new ct,F=new ct,B=null,L=new qe(0),V=0,O=t.width,z=t.height,N=1,k=null,K=null,H=new ct(0,0,O,z),ee=new ct(0,0,O,z),ue=!1,G=new nr,q=!1,re=!1;this.transmissionResolutionScale=1;let j=new Be,fe=new Be,X=new P,Y=new ct,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function me(){return R===null?N:1}let D=n;function Le(E,Z){return t.getContext(E,Z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xa}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",Te,!1),D===null){let Z="webgl2";if(D=Le(Z,E),D===null)throw Le(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let be,he,$,Ee,Se,I,w,W,ne,oe,te,we,xe,le,Ve,_e,ge,Ce,Ae,de,De,Ne,ze,U;function se(){be=new v_(D),be.init(),Ne=new $y(D,be),he=new d_(D,be,e,Ne),$=new Ky(D,be),he.reverseDepthBuffer&&u&&$.buffers.depth.setReversed(!0),Ee=new b_(D),Se=new Fy,I=new Jy(D,be,$,Se,he,Ne,Ee),w=new m_(_),W=new y_(_),ne=new C0(D),ze=new u_(D,ne),oe=new M_(D,ne,Ee,ze),te=new T_(D,oe,ne,Ee),Ae=new w_(D,he,I),_e=new p_(Se),we=new Ny(_,w,W,be,he,ze,_e),xe=new t1(_,Se),le=new By,Ve=new Wy(be),Ce=new h_(_,w,W,$,te,d,c),ge=new Yy(_,te,he),U=new n1(D,Ee,he,$),de=new f_(D,be,Ee),De=new S_(D,be,Ee),Ee.programs=we.programs,_.capabilities=he,_.extensions=be,_.properties=Se,_.renderLists=le,_.shadowMap=ge,_.state=$,_.info=Ee}se();let Q=new Eh(_,D);this.xr=Q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(E){E!==void 0&&(N=E,this.setSize(O,z,!1))},this.getSize=function(E){return E.set(O,z)},this.setSize=function(E,Z,ie=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,z=Z,t.width=Math.floor(E*N),t.height=Math.floor(Z*N),ie===!0&&(t.style.width=E+"px",t.style.height=Z+"px"),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(O*N,z*N).floor()},this.setDrawingBufferSize=function(E,Z,ie){O=E,z=Z,N=ie,t.width=Math.floor(E*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,E,Z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(H)},this.setViewport=function(E,Z,ie,ae){E.isVector4?H.set(E.x,E.y,E.z,E.w):H.set(E,Z,ie,ae),$.viewport(C.copy(H).multiplyScalar(N).round())},this.getScissor=function(E){return E.copy(ee)},this.setScissor=function(E,Z,ie,ae){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,Z,ie,ae),$.scissor(F.copy(ee).multiplyScalar(N).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){$.setScissorTest(ue=E)},this.setOpaqueSort=function(E){k=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(E=!0,Z=!0,ie=!0){let ae=0;if(E){let J=!1;if(R!==null){let ye=R.texture.format;J=ye===cc||ye===ac||ye===oc}if(J){let ye=R.texture.type,Ie=ye===ei||ye===Xi||ye===hr||ye===Ss||ye===ic||ye===sc,Ue=Ce.getClearColor(),Fe=Ce.getClearAlpha(),Je=Ue.r,$e=Ue.g,He=Ue.b;Ie?(x[0]=Je,x[1]=$e,x[2]=He,x[3]=Fe,D.clearBufferuiv(D.COLOR,0,x)):(g[0]=Je,g[1]=$e,g[2]=He,g[3]=Fe,D.clearBufferiv(D.COLOR,0,g))}else ae|=D.COLOR_BUFFER_BIT}Z&&(ae|=D.DEPTH_BUFFER_BIT),ie&&(ae|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ce.dispose(),le.dispose(),Ve.dispose(),Se.dispose(),w.dispose(),W.dispose(),te.dispose(),ze.dispose(),U.dispose(),we.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",yu),Q.removeEventListener("sessionend",vu),es.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=Ee.autoReset,Z=ge.enabled,ie=ge.autoUpdate,ae=ge.needsUpdate,J=ge.type;se(),Ee.autoReset=E,ge.enabled=Z,ge.autoUpdate=ie,ge.needsUpdate=ae,ge.type=J}function Te(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ze(E){let Z=E.target;Z.removeEventListener("dispose",Ze),wt(Z)}function wt(E){en(E),Se.remove(E)}function en(E){let Z=Se.get(E).programs;Z!==void 0&&(Z.forEach(function(ie){we.releaseProgram(ie)}),E.isShaderMaterial&&we.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,ie,ae,J,ye){Z===null&&(Z=ve);let Ie=J.isMesh&&J.matrixWorld.determinant()<0,Ue=gm(E,Z,ie,ae,J);$.setMaterial(ae,Ie);let Fe=ie.index,Je=1;if(ae.wireframe===!0){if(Fe=oe.getWireframeAttribute(ie),Fe===void 0)return;Je=2}let $e=ie.drawRange,He=ie.attributes.position,rt=$e.start*Je,lt=($e.start+$e.count)*Je;ye!==null&&(rt=Math.max(rt,ye.start*Je),lt=Math.min(lt,(ye.start+ye.count)*Je)),Fe!==null?(rt=Math.max(rt,0),lt=Math.min(lt,Fe.count)):He!=null&&(rt=Math.max(rt,0),lt=Math.min(lt,He.count));let Ft=lt-rt;if(Ft<0||Ft===1/0)return;ze.setup(J,ae,Ue,ie,Fe);let Pt,at=de;if(Fe!==null&&(Pt=ne.get(Fe),at=De,at.setIndex(Pt)),J.isMesh)ae.wireframe===!0?($.setLineWidth(ae.wireframeLinewidth*me()),at.setMode(D.LINES)):at.setMode(D.TRIANGLES);else if(J.isLine){let Ge=ae.linewidth;Ge===void 0&&(Ge=1),$.setLineWidth(Ge*me()),J.isLineSegments?at.setMode(D.LINES):J.isLineLoop?at.setMode(D.LINE_LOOP):at.setMode(D.LINE_STRIP)}else J.isPoints?at.setMode(D.POINTS):J.isSprite&&at.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))at.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ge=J._multiDrawStarts,Jt=J._multiDrawCounts,ht=J._multiDrawCount,Un=Fe?ne.get(Fe).bytesPerElement:1,Ns=Se.get(ae).currentProgram.getUniforms();for(let mn=0;mn<ht;mn++)Ns.setValue(D,"_gl_DrawID",mn),at.render(Ge[mn]/Un,Jt[mn])}else if(J.isInstancedMesh)at.renderInstances(rt,Ft,J.count);else if(ie.isInstancedBufferGeometry){let Ge=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Jt=Math.min(ie.instanceCount,Ge);at.renderInstances(rt,Ft,Jt)}else at.render(rt,Ft)};function ft(E,Z,ie){E.transparent===!0&&E.side===Nt&&E.forceSinglePass===!1?(E.side=jt,E.needsUpdate=!0,qo(E,Z,ie),E.side=kn,E.needsUpdate=!0,qo(E,Z,ie),E.side=Nt):qo(E,Z,ie)}this.compile=function(E,Z,ie=null){ie===null&&(ie=E),p=Ve.get(ie),p.init(Z),M.push(p),ie.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),E!==ie&&E.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ae=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ye=J.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let Ue=ye[Ie];ft(Ue,ie,J),ae.add(Ue)}else ft(ye,ie,J),ae.add(ye)}),p=M.pop(),ae},this.compileAsync=function(E,Z,ie=null){let ae=this.compile(E,Z,ie);return new Promise(J=>{function ye(){if(ae.forEach(function(Ie){Se.get(Ie).currentProgram.isReady()&&ae.delete(Ie)}),ae.size===0){J(E);return}setTimeout(ye,10)}be.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Dn=null;function oi(E){Dn&&Dn(E)}function yu(){es.stop()}function vu(){es.start()}let es=new Ld;es.setAnimationLoop(oi),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(E){Dn=E,Q.setAnimationLoop(E),E===null?es.stop():es.start()},Q.addEventListener("sessionstart",yu),Q.addEventListener("sessionend",vu),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(Z),Z=Q.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,Z,R),p=Ve.get(E,M.length),p.init(Z),M.push(p),fe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G.setFromProjectionMatrix(fe),re=this.localClippingEnabled,q=_e.init(this.clippingPlanes,re),m=le.get(E,y.length),m.init(),y.push(m),Q.enabled===!0&&Q.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&jc(ye,Z,-1/0,_.sortObjects)}jc(E,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(k,K),pe=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,pe&&Ce.addToRenderList(m,E),this.info.render.frame++,q===!0&&_e.beginShadows();let ie=p.state.shadowsArray;ge.render(ie,E,Z),q===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=m.opaque,J=m.transmissive;if(p.setupLights(),Z.isArrayCamera){let ye=Z.cameras;if(J.length>0)for(let Ie=0,Ue=ye.length;Ie<Ue;Ie++){let Fe=ye[Ie];Su(ae,J,E,Fe)}pe&&Ce.render(E);for(let Ie=0,Ue=ye.length;Ie<Ue;Ie++){let Fe=ye[Ie];Mu(m,E,Fe,Fe.viewport)}}else J.length>0&&Su(ae,J,E,Z),pe&&Ce.render(E),Mu(m,E,Z);R!==null&&A===0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,Z),ze.resetDefaultState(),v=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],q===!0&&_e.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function jc(E,Z,ie,ae){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)ie=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||G.intersectsSprite(E)){ae&&Y.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);let Ie=te.update(E),Ue=E.material;Ue.visible&&m.push(E,Ie,Ue,ie,Y.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||G.intersectsObject(E))){let Ie=te.update(E),Ue=E.material;if(ae&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Y.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Y.copy(Ie.boundingSphere.center)),Y.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(Ue)){let Fe=Ie.groups;for(let Je=0,$e=Fe.length;Je<$e;Je++){let He=Fe[Je],rt=Ue[He.materialIndex];rt&&rt.visible&&m.push(E,Ie,rt,ie,Y.z,He)}}else Ue.visible&&m.push(E,Ie,Ue,ie,Y.z,null)}}let ye=E.children;for(let Ie=0,Ue=ye.length;Ie<Ue;Ie++)jc(ye[Ie],Z,ie,ae)}function Mu(E,Z,ie,ae){let J=E.opaque,ye=E.transmissive,Ie=E.transparent;p.setupLightsView(ie),q===!0&&_e.setGlobalState(_.clippingPlanes,ie),ae&&$.viewport(C.copy(ae)),J.length>0&&Xo(J,Z,ie),ye.length>0&&Xo(ye,Z,ie),Ie.length>0&&Xo(Ie,Z,ie),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Su(E,Z,ie,ae){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new Zn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?ur:ei,minFilter:Hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ae.id],Ie=ae.viewport||C;ye.setSize(Ie.z*_.transmissionResolutionScale,Ie.w*_.transmissionResolutionScale);let Ue=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(L),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),pe&&Ce.render(ie);let Fe=_.toneMapping;_.toneMapping=Si;let Je=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),q===!0&&_e.setGlobalState(_.clippingPlanes,ae),Xo(E,ie,ae),I.updateMultisampleRenderTarget(ye),I.updateRenderTargetMipmap(ye),be.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let He=0,rt=Z.length;He<rt;He++){let lt=Z[He],Ft=lt.object,Pt=lt.geometry,at=lt.material,Ge=lt.group;if(at.side===Nt&&Ft.layers.test(ae.layers)){let Jt=at.side;at.side=jt,at.needsUpdate=!0,bu(Ft,ie,ae,Pt,at,Ge),at.side=Jt,at.needsUpdate=!0,$e=!0}}$e===!0&&(I.updateMultisampleRenderTarget(ye),I.updateRenderTargetMipmap(ye))}_.setRenderTarget(Ue),_.setClearColor(L,V),Je!==void 0&&(ae.viewport=Je),_.toneMapping=Fe}function Xo(E,Z,ie){let ae=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,ye=E.length;J<ye;J++){let Ie=E[J],Ue=Ie.object,Fe=Ie.geometry,Je=ae===null?Ie.material:ae,$e=Ie.group;Ue.layers.test(ie.layers)&&bu(Ue,Z,ie,Fe,Je,$e)}}function bu(E,Z,ie,ae,J,ye){E.onBeforeRender(_,Z,ie,ae,J,ye),E.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(_,Z,ie,ae,E,ye),J.transparent===!0&&J.side===Nt&&J.forceSinglePass===!1?(J.side=jt,J.needsUpdate=!0,_.renderBufferDirect(ie,Z,ae,J,E,ye),J.side=kn,J.needsUpdate=!0,_.renderBufferDirect(ie,Z,ae,J,E,ye),J.side=Nt):_.renderBufferDirect(ie,Z,ae,J,E,ye),E.onAfterRender(_,Z,ie,ae,J,ye)}function qo(E,Z,ie){Z.isScene!==!0&&(Z=ve);let ae=Se.get(E),J=p.state.lights,ye=p.state.shadowsArray,Ie=J.state.version,Ue=we.getParameters(E,J.state,ye,Z,ie),Fe=we.getProgramCacheKey(Ue),Je=ae.programs;ae.environment=E.isMeshStandardMaterial?Z.environment:null,ae.fog=Z.fog,ae.envMap=(E.isMeshStandardMaterial?W:w).get(E.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,Je===void 0&&(E.addEventListener("dispose",Ze),Je=new Map,ae.programs=Je);let $e=Je.get(Fe);if($e!==void 0){if(ae.currentProgram===$e&&ae.lightsStateVersion===Ie)return Tu(E,Ue),$e}else Ue.uniforms=we.getUniforms(E),E.onBeforeCompile(Ue,_),$e=we.acquireProgram(Ue,Fe),Je.set(Fe,$e),ae.uniforms=Ue.uniforms;let He=ae.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=_e.uniform),Tu(E,Ue),ae.needsLights=_m(E),ae.lightsStateVersion=Ie,ae.needsLights&&(He.ambientLightColor.value=J.state.ambient,He.lightProbe.value=J.state.probe,He.directionalLights.value=J.state.directional,He.directionalLightShadows.value=J.state.directionalShadow,He.spotLights.value=J.state.spot,He.spotLightShadows.value=J.state.spotShadow,He.rectAreaLights.value=J.state.rectArea,He.ltc_1.value=J.state.rectAreaLTC1,He.ltc_2.value=J.state.rectAreaLTC2,He.pointLights.value=J.state.point,He.pointLightShadows.value=J.state.pointShadow,He.hemisphereLights.value=J.state.hemi,He.directionalShadowMap.value=J.state.directionalShadowMap,He.directionalShadowMatrix.value=J.state.directionalShadowMatrix,He.spotShadowMap.value=J.state.spotShadowMap,He.spotLightMatrix.value=J.state.spotLightMatrix,He.spotLightMap.value=J.state.spotLightMap,He.pointShadowMap.value=J.state.pointShadowMap,He.pointShadowMatrix.value=J.state.pointShadowMatrix),ae.currentProgram=$e,ae.uniformsList=null,$e}function wu(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=mr.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function Tu(E,Z){let ie=Se.get(E);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function gm(E,Z,ie,ae,J){Z.isScene!==!0&&(Z=ve),I.resetTextureUnits();let ye=Z.fog,Ie=ae.isMeshStandardMaterial?Z.environment:null,Ue=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Qt,Fe=(ae.isMeshStandardMaterial?W:w).get(ae.envMap||Ie),Je=ae.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,$e=!!ie.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),He=!!ie.morphAttributes.position,rt=!!ie.morphAttributes.normal,lt=!!ie.morphAttributes.color,Ft=Si;ae.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=_.toneMapping);let Pt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,at=Pt!==void 0?Pt.length:0,Ge=Se.get(ae),Jt=p.state.lights;if(q===!0&&(re===!0||E!==S)){let on=E===S&&ae.id===v;_e.setState(ae,E,on)}let ht=!1;ae.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Jt.state.version||Ge.outputColorSpace!==Ue||J.isBatchedMesh&&Ge.batching===!1||!J.isBatchedMesh&&Ge.batching===!0||J.isBatchedMesh&&Ge.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ge.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ge.instancing===!1||!J.isInstancedMesh&&Ge.instancing===!0||J.isSkinnedMesh&&Ge.skinning===!1||!J.isSkinnedMesh&&Ge.skinning===!0||J.isInstancedMesh&&Ge.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ge.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ge.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ge.instancingMorph===!1&&J.morphTexture!==null||Ge.envMap!==Fe||ae.fog===!0&&Ge.fog!==ye||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==_e.numPlanes||Ge.numIntersection!==_e.numIntersection)||Ge.vertexAlphas!==Je||Ge.vertexTangents!==$e||Ge.morphTargets!==He||Ge.morphNormals!==rt||Ge.morphColors!==lt||Ge.toneMapping!==Ft||Ge.morphTargetsCount!==at)&&(ht=!0):(ht=!0,Ge.__version=ae.version);let Un=Ge.currentProgram;ht===!0&&(Un=qo(ae,Z,J));let Ns=!1,mn=!1,Fr=!1,Rt=Un.getUniforms(),bn=Ge.uniforms;if($.useProgram(Un.program)&&(Ns=!0,mn=!0,Fr=!0),ae.id!==v&&(v=ae.id,mn=!0),Ns||S!==E){$.buffers.depth.getReversed()?(j.copy(E.projectionMatrix),id(j),sd(j),Rt.setValue(D,"projectionMatrix",j)):Rt.setValue(D,"projectionMatrix",E.projectionMatrix),Rt.setValue(D,"viewMatrix",E.matrixWorldInverse);let ln=Rt.map.cameraPosition;ln!==void 0&&ln.setValue(D,X.setFromMatrixPosition(E.matrixWorld)),he.logarithmicDepthBuffer&&Rt.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Rt.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,mn=!0,Fr=!0)}if(J.isSkinnedMesh){Rt.setOptional(D,J,"bindMatrix"),Rt.setOptional(D,J,"bindMatrixInverse");let on=J.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Rt.setValue(D,"boneTexture",on.boneTexture,I))}J.isBatchedMesh&&(Rt.setOptional(D,J,"batchingTexture"),Rt.setValue(D,"batchingTexture",J._matricesTexture,I),Rt.setOptional(D,J,"batchingIdTexture"),Rt.setValue(D,"batchingIdTexture",J._indirectTexture,I),Rt.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&Rt.setValue(D,"batchingColorTexture",J._colorsTexture,I));let wn=ie.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&Ae.update(J,ie,Un),(mn||Ge.receiveShadow!==J.receiveShadow)&&(Ge.receiveShadow=J.receiveShadow,Rt.setValue(D,"receiveShadow",J.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(bn.envMap.value=Fe,bn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Z.environment!==null&&(bn.envMapIntensity.value=Z.environmentIntensity),mn&&(Rt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&xm(bn,Fr),ye&&ae.fog===!0&&xe.refreshFogUniforms(bn,ye),xe.refreshMaterialUniforms(bn,ae,N,z,p.state.transmissionRenderTarget[E.id]),mr.upload(D,wu(Ge),bn,I)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(mr.upload(D,wu(Ge),bn,I),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Rt.setValue(D,"center",J.center),Rt.setValue(D,"modelViewMatrix",J.modelViewMatrix),Rt.setValue(D,"normalMatrix",J.normalMatrix),Rt.setValue(D,"modelMatrix",J.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let on=ae.uniformsGroups;for(let ln=0,el=on.length;ln<el;ln++){let ts=on[ln];U.update(ts,Un),U.bind(ts,Un)}}return Un}function xm(E,Z){E.ambientLightColor.needsUpdate=Z,E.lightProbe.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function _m(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,Z,ie){Se.get(E.texture).__webglTexture=Z,Se.get(E.depthTexture).__webglTexture=ie;let ae=Se.get(E);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=ie===void 0,ae.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,Z){let ie=Se.get(E);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0};let ym=D.createFramebuffer();this.setRenderTarget=function(E,Z=0,ie=0){R=E,b=Z,A=ie;let ae=!0,J=null,ye=!1,Ie=!1;if(E){let Fe=Se.get(E);if(Fe.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(D.FRAMEBUFFER,null),ae=!1;else if(Fe.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Fe.__hasExternalTextures)I.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let He=E.depthTexture;if(Fe.__boundDepthTexture!==He){if(He!==null&&Se.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let Je=E.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ie=!0);let $e=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?J=$e[Z][ie]:J=$e[Z],ye=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?J=Se.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?J=$e[ie]:J=$e,C.copy(E.viewport),F.copy(E.scissor),B=E.scissorTest}else C.copy(H).multiplyScalar(N).floor(),F.copy(ee).multiplyScalar(N).floor(),B=ue;if(ie!==0&&(J=ym),$.bindFramebuffer(D.FRAMEBUFFER,J)&&ae&&$.drawBuffers(E,J),$.viewport(C),$.scissor(F),$.setScissorTest(B),ye){let Fe=Se.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,ie)}else if(Ie){let Fe=Se.get(E.texture),Je=Z;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.__webglTexture,ie,Je)}else if(E!==null&&ie!==0){let Fe=Se.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Fe.__webglTexture,ie)}v=-1},this.readRenderTargetPixels=function(E,Z,ie,ae,J,ye,Ie){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){$.bindFramebuffer(D.FRAMEBUFFER,Ue);try{let Fe=E.texture,Je=Fe.format,$e=Fe.type;if(!he.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!he.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-ae&&ie>=0&&ie<=E.height-J&&D.readPixels(Z,ie,ae,J,Ne.convert(Je),Ne.convert($e),ye)}finally{let Fe=R!==null?Se.get(R).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,Z,ie,ae,J,ye,Ie){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){let Fe=E.texture,Je=Fe.format,$e=Fe.type;if(!he.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!he.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=E.width-ae&&ie>=0&&ie<=E.height-J){$.bindFramebuffer(D.FRAMEBUFFER,Ue);let He=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,He),D.bufferData(D.PIXEL_PACK_BUFFER,ye.byteLength,D.STREAM_READ),D.readPixels(Z,ie,ae,J,Ne.convert(Je),Ne.convert($e),0);let rt=R!==null?Se.get(R).__webglFramebuffer:null;$.bindFramebuffer(D.FRAMEBUFFER,rt);let lt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nd(D,lt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,He),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ye),D.deleteBuffer(He),D.deleteSync(lt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,Z=null,ie=0){E.isTexture!==!0&&(qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,E=arguments[1]);let ae=Math.pow(2,-ie),J=Math.floor(E.image.width*ae),ye=Math.floor(E.image.height*ae),Ie=Z!==null?Z.x:0,Ue=Z!==null?Z.y:0;I.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,ie,0,0,Ie,Ue,J,ye),$.unbindTexture()};let vm=D.createFramebuffer(),Mm=D.createFramebuffer();this.copyTextureToTexture=function(E,Z,ie=null,ae=null,J=0,ye=null){E.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,E=arguments[1],Z=arguments[2],ye=arguments[3]||0,ie=null),ye===null&&(J!==0?(qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=J,J=0):ye=0);let Ie,Ue,Fe,Je,$e,He,rt,lt,Ft,Pt=E.isCompressedTexture?E.mipmaps[ye]:E.image;if(ie!==null)Ie=ie.max.x-ie.min.x,Ue=ie.max.y-ie.min.y,Fe=ie.isBox3?ie.max.z-ie.min.z:1,Je=ie.min.x,$e=ie.min.y,He=ie.isBox3?ie.min.z:0;else{let wn=Math.pow(2,-J);Ie=Math.floor(Pt.width*wn),Ue=Math.floor(Pt.height*wn),E.isDataArrayTexture?Fe=Pt.depth:E.isData3DTexture?Fe=Math.floor(Pt.depth*wn):Fe=1,Je=0,$e=0,He=0}ae!==null?(rt=ae.x,lt=ae.y,Ft=ae.z):(rt=0,lt=0,Ft=0);let at=Ne.convert(Z.format),Ge=Ne.convert(Z.type),Jt;Z.isData3DTexture?(I.setTexture3D(Z,0),Jt=D.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(I.setTexture2DArray(Z,0),Jt=D.TEXTURE_2D_ARRAY):(I.setTexture2D(Z,0),Jt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,Z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,Z.unpackAlignment);let ht=D.getParameter(D.UNPACK_ROW_LENGTH),Un=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ns=D.getParameter(D.UNPACK_SKIP_PIXELS),mn=D.getParameter(D.UNPACK_SKIP_ROWS),Fr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Je),D.pixelStorei(D.UNPACK_SKIP_ROWS,$e),D.pixelStorei(D.UNPACK_SKIP_IMAGES,He);let Rt=E.isDataArrayTexture||E.isData3DTexture,bn=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let wn=Se.get(E),on=Se.get(Z),ln=Se.get(wn.__renderTarget),el=Se.get(on.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,ln.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,el.__webglFramebuffer);for(let ts=0;ts<Fe;ts++)Rt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,J,He+ts),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.get(Z).__webglTexture,ye,Ft+ts)),D.blitFramebuffer(Je,$e,Ie,Ue,rt,lt,Ie,Ue,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||Se.has(E)){let wn=Se.get(E),on=Se.get(Z);$.bindFramebuffer(D.READ_FRAMEBUFFER,vm),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mm);for(let ln=0;ln<Fe;ln++)Rt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,J,He+ln):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,J),bn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,ye,Ft+ln):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,ye),J!==0?D.blitFramebuffer(Je,$e,Ie,Ue,rt,lt,Ie,Ue,D.COLOR_BUFFER_BIT,D.NEAREST):bn?D.copyTexSubImage3D(Jt,ye,rt,lt,Ft+ln,Je,$e,Ie,Ue):D.copyTexSubImage2D(Jt,ye,rt,lt,Je,$e,Ie,Ue);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else bn?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Jt,ye,rt,lt,Ft,Ie,Ue,Fe,at,Ge,Pt.data):Z.isCompressedArrayTexture?D.compressedTexSubImage3D(Jt,ye,rt,lt,Ft,Ie,Ue,Fe,at,Pt.data):D.texSubImage3D(Jt,ye,rt,lt,Ft,Ie,Ue,Fe,at,Ge,Pt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ye,rt,lt,Ie,Ue,at,Ge,Pt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ye,rt,lt,Pt.width,Pt.height,at,Pt.data):D.texSubImage2D(D.TEXTURE_2D,ye,rt,lt,Ie,Ue,at,Ge,Pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ht),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Un),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ns),D.pixelStorei(D.UNPACK_SKIP_ROWS,mn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Fr),ye===0&&Z.generateMipmaps&&D.generateMipmap(Jt),$.unbindTexture()},this.copyTextureToTexture3D=function(E,Z,ie=null,ae=null,J=0){return E.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,ae=arguments[1]||null,E=arguments[2],Z=arguments[3],J=arguments[4]||0),qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,Z,ie,ae,J)},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),$.unbindTexture()},this.resetState=function(){b=0,A=0,R=null,$.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function Ch(i,e){if(e===nh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===fr||e===No){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===fr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Vc=class extends Qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Jh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=vi.extractUrlBase(e);o=vi.resolveURL(l,this.path)}else o=vi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new cr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Vd){try{o[it.KHR_BINARY_GLTF]=new $h(e)}catch(f){s&&s(f);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new su(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case it.KHR_MATERIALS_UNLIT:o[f]=new Uh;break;case it.KHR_DRACO_MESH_COMPRESSION:o[f]=new Qh(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[f]=new jh;break;case it.KHR_MESH_QUANTIZATION:o[f]=new eu;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function i1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Dh=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new qe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Qt);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Wi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Eo(h),l.distance=f;break;case"spot":l=new Ao(h),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),wi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Uh=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let s=[];e.color=new qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Qt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Fh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Pe(a,a)}return Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Bh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},zh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Qt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,kt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Vh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(a[0],a[1],a[2],Qt),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Gh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(a[0],a[1],a[2],Qt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,kt)),Promise.all(r)}},Wh=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Xh=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:fn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},qh=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Yh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zh=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Kh=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Jh=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Cn.TRIANGLES&&l.mode!==Cn.TRIANGLE_STRIP&&l.mode!==Cn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),f=h.isGroup?h.children:[h],u=l[0].count,d=[];for(let x of f){let g=new Be,m=new P,p=new Xe,y=new P(1,1,1),M=new oo(x.geometry,x.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,g.compose(m,p,y));for(let _ in c)if(_==="_COLOR_0"){let T=c[_];M.instanceColor=new Gi(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&x.geometry.setAttribute(_,c[_]);Ct.prototype.copy.call(M,x),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Vd="glTF",Oo=12,Od={JSON:1313821514,BIN:5130562},$h=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Oo,r=new DataView(e,Oo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Od.JSON){let l=new Uint8Array(e,Oo+o,a);this.content=n.decode(l)}else if(c===Od.BIN){let l=Oo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Qh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let f=nu[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=nu[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],d=xr[u.componentType];l[f]=d.name,c[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let x in d.attributes){let g=d.attributes[x],m=c[x];m!==void 0&&(g.normalized=m)}f(d)},a,l,Qt,u)})})}},jh=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},eu=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},Hc=class extends gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,x=e*l,g=x-l,m=-2*d+3*u,p=d-u,y=1-m,M=p-u+f;for(let _=0;_!==a;_++){let T=o[g+_+a],b=o[g+_+c]*h,A=o[x+_+a],R=o[x+_]*h;r[_]=y*T+M*b+m*A+p*R}return r}},s1=new Xe,tu=class extends Hc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return s1.fromArray(r).normalize().toArray(r),r}},Cn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bd={9728:$t,9729:cn,9984:tc,9985:lr,9986:Ms,9987:Hn},zd={33071:An,33648:Hi,10497:Yn},Ih={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r1={CUBICSPLINE:void 0,LINEAR:fs,STEP:us},Ph={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function o1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),i.DefaultMaterial}function Rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function a1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let f=e[l];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],f=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function c1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function l1(i){let e,t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lh(t.attributes):e=i.indices+":"+Lh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Lh(i.targets[n]);return e}function Lh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function iu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var u1=new Be,su=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new i1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new bo(this.options.manager):this.textureLoader=new Ro(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Rs(r,a,s),wi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(vi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ih[s.type],a=xr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Dt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ih[s.type],l=xr[s.componentType],h=l.BYTES_PER_ELEMENT,f=h*c,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,g,m;if(d&&d!==f){let p=Math.floor(u/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(y);M||(g=new l(a,p*d,s.count*d/h),M=new js(g,d/h),t.cache.add(y,M)),m=new er(M,c,u%d/h,x)}else a===null?g=new l(s.count*c):g=new l(a,u,s.count*c),m=new Dt(g,c,x);if(s.sparse!==void 0){let p=Ih.SCALAR,y=xr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new y(o[1],M,s.sparse.count*p),b=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,R=T.length;A<R;A++){let v=T[A];if(m.setX(v,b[A*c]),c>=2&&m.setY(v,b[A*c+1]),c>=3&&m.setZ(v,b[A*c+2]),c>=4&&m.setW(v,b[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=x}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=Bd[u.magFilter]||cn,h.minFilter=Bd[u.minFilter]||Hn,h.wrapS=zd[u.wrapS]||Yn,h.wrapT=zd[u.wrapT]||Yn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==$t&&h.minFilter!==cn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let u=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(f){return new Promise(function(u,d){let x=u;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Bt(g);m.needsUpdate=!0,u(m)}),t.load(vi.resolveURL(f,r.path),x,void 0,d)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),wi(f,o),f.userData.mimeType=o.mimeType||h1(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new sr,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ir,un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Vt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){let f=s[it.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new qe(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Qt),a.opacity=u[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,kt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Nt);let h=r.alphaMode||Ph.OPAQUE;if(h===Ph.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ph.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Pe(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==zt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zt){let f=r.emissiveFactor;a.emissive=new qe().setRGB(f[0],f[1],f[2],Qt)}return r.emissiveTexture!==void 0&&o!==zt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),wi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Rs(s,f,r),f})}createUniqueName(e){let t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return kd(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l1(l),f=s[h];if(f)o.push(f.promise);else{let u;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=kd(new It,l,t),s[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?o1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],f=[];for(let d=0,x=h.length;d<x;d++){let g=h[d],m=o[d],p,y=l[d];if(m.mode===Cn.TRIANGLES||m.mode===Cn.TRIANGLE_STRIP||m.mode===Cn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ms(g,y):new Tt(g,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Cn.TRIANGLE_STRIP?p.geometry=Ch(p.geometry,No):m.mode===Cn.TRIANGLE_FAN&&(p.geometry=Ch(p.geometry,fr));else if(m.mode===Cn.LINES)p=new ao(g,y);else if(m.mode===Cn.LINE_STRIP)p=new gs(g,y);else if(m.mode===Cn.LINE_LOOP)p=new co(g,y);else if(m.mode===Cn.POINTS)p=new lo(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&c1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),wi(p,r),m.extensions&&Rs(s,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,x=f.length;d<x;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Rs(s,f[0],r),f[0];let u=new Lt;r.extensions&&Rs(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,x=f.length;d<x;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(We.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new yi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let f=o[l];if(f){a.push(f);let u=new Be;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ro(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],x=s.samplers[d.sampler],g=d.target,m=g.node,p=s.parameters!==void 0?s.parameters[x.input]:x.input,y=s.parameters!==void 0?s.parameters[x.output]:x.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(x),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],x=f[2],g=f[3],m=f[4],p=[];for(let y=0,M=u.length;y<M;y++){let _=u[y],T=d[y],b=x[y],A=g[y],R=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let v=n._createAnimationTracks(_,T,b,A,R);if(v)for(let S=0;S<v.length;S++)p.push(v[S])}return new So(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],f=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,u1)});for(let d=0,x=f.length;d<x;d++)h.add(f[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new tr:l.length>1?h=new Lt:l.length===1?h=l[0]:h=new Ct,h!==l[0])for(let f=0,u=l.length;f<u;f++)h.add(l[f]);if(r.name&&(h.userData.name=r.name,h.name=o),wi(h,r),r.extensions&&Rs(n,h,r),r.matrix!==void 0){let f=new Be;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Lt;n.name&&(r.name=s.createUniqueName(n.name)),wi(r,n),n.extensions&&Rs(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,f=c.length;h<f;h++)r.add(c[h]);let l=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof un||u instanceof Bt)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Yi[r.path]===Yi.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(a);let l;switch(Yi[r.path]){case Yi.weights:l=Kn;break;case Yi.rotation:l=Jn;break;case Yi.position:case Yi.scale:l=$n;break;default:switch(n.itemSize){case 1:l=Kn;break;case 2:case 3:default:l=$n;break}break}let h=s.interpolation!==void 0?r1[s.interpolation]:fs,f=this._getArrayFromAccessor(n);for(let u=0,d=c.length;u<d;u++){let x=new l(c[u]+"."+Yi[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=iu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Jn?tu:Hc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function f1(i,e,t){let n=e.attributes,s=new sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let h=iu(xr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){let f=r[l];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,x=u.max;if(d!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(x[2]))),u.normalized){let g=iu(xr[u.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function kd(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=nu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),wi(i,e),f1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?a1(i,e.targets,t):i})}import{sampleMotion as pp}from"../keyframes.js";var{abs:ru,sqrt:d1,max:p1}=Math,Gd=(...i)=>new P(...i),m1=()=>new Xe,Wd=Gd(1,0,0),Xd=Gd(0,1,0),g1=We.clamp;function Hd(i,e){let t=i.clone().normalize(),n=t.clone().cross(e);return n.lengthSq()<1e-8&&n.crossVectors(t,ru(t.x)<.83?Wd:Xd),n.normalize(),m1().setFromRotationMatrix(new Be().makeBasis(t,n.clone().cross(t),n))}var Ti=(i,e,t,n)=>Hd(t,n).multiply(Hd(i,e).invert());function Bo(i,e,t,n,s,r){let o=n.clone().sub(t),a=g1(o.length(),ru(i-e)+1e-4,i+e-2e-5);o.lengthSq()<1e-9&&o.set(0,-1,0),o.normalize();let c=s.clone().sub(t);c.addScaledVector(o,-c.dot(o)),c.lengthSq()<1e-6&&c.copy(r).addScaledVector(o,-r.dot(o)),c.lengthSq()<1e-8&&c.crossVectors(o,ru(o.x)<.9?Wd:Xd),c.normalize();let l=(i*i-e*e+a*a)/(2*a),h=o.clone().multiplyScalar(l).addScaledVector(c,d1(p1(0,i*i-l*l)));return[h,o.multiplyScalar(a).sub(h),c]}import{sampleMotion as Zd}from"../keyframes.js";var{sin:Cs,PI:qd}=Math,nt=We.smoothstep,At=(...i)=>new P(...i),x1=new Set(["5063","9201","9202","9203","11650","5481","10462","11095","8433","8744","8652","7557"]);function Kd({pos:i,hip:e},t,n,s,r,o){let{wrist:a}=r;if(x1.has(t)){let c=i(s),l=i(s+1).sub(c).normalize(),h=At(0,-l.z,l.y).normalize(),f=t==="8652"?nt(a.y-e.y,.04,.19):0,u=c.addScaledVector(l,.19).addScaledVector(h,.134);u.x+=n*.021,t==="8652"&&(a.z-=.132*f),a.lerp(u,1-f),r.hand=l.addScaledVector(h,-.08).lerp(r.hand||l,f),r.palm=h.negate().lerp(r.palm,f).normalize(),r.curl=.035}else t==="3411"?(a.copy(e).add(At(n*.196,.105,-.029)),r.hand=At(-n*.44,-.35,-1),r.palm=At(-n,0,.25),r.curl=.08):t==="5555"?(a.copy(e).add(At(n*.078,.292,-.192).applyQuaternion(o)),r.hand=At(-n*.48,.12,-.36).applyQuaternion(o),r.curl=.8):t==="4366"?(a.copy(i(16)).add(At(n*.188,.025,-.04).applyQuaternion(o)),r.hand=At(-n*.3,.85,-.1).applyQuaternion(o),r.palm=At(-n,0,0).applyQuaternion(o)):t==="2922"?a.z-=.075:t==="8654"?a.x+=n*.05:t==="9977"?(a.y+=.075,a.z+=.04):t==="3848"||t==="0274"?a.x+=n*(t==="3848"?.124:.075):t==="0133"&&a.y>e.y&&(a.y+=.112);return r}function Jd(i,e,t,n,s){let{side:r,u:o}=Zd("3531",e,t,"world"),a=r*(n?-1:1),c=e/t%1,l=s?.power||0,h=nt(c,.09,.5)*(1-nt(c,.51,.94)),f=l?h:o,u=l*Cs(2*qd*c)*Cs(qd*c),d=a*((.24+.24*l)*f-.12*u);i.hip[0]-=a*(.014+.024*l)*f,i.hip[1]-=.025+.028*l*(1-f),i.hip[2]-=(.012+.035*l)*f,i.rot=[-.045-.055*l*f,d*.32,0],i.spine=[-.026*f,d*.28,0],i.chest=[0,d*.4,-a*.045*f],i.head=[.08,-d*.88,a*.045*f];for(let x=0;x<2;x++)i.feet[x][0]+=(x?1:-1)*(.037+.03*l);return{s:a,drive:f,power:l,twist:d}}function $d({pos:i,set:e},t,n,{s,drive:r,power:o},a,c){let l=s===n?r:0,h=new Xe().setFromAxisAngle(At(0,1,0),n*(.13+.19*o)*l);e(c,a.clone().multiply(h));let f=i(t),u=f.clone().add(At(-n*(.035+.036*l),.035-.014*l,-.202-(.232+.032*o)*l)),d=f.clone().add(At(n*(.28+.33*l),-1,.06)),x=At(-n*(1-l),-l,0).normalize();return{wrist:u,elbow:d,palm:x}}function Qd(i,e,t,n,s,r){let{side:o,u:a}=Zd(e,t,n,"world"),c=s?-o:o,l=e==="5537",h=c*nt(a,0,.8);!l&&!r?.interval&&(i.target=[0,.86,0]),i.hip=[-h*(l?.069:.058),l?.931+.006*a:.932-.056*a,.024],i.rot=[-.035,c*(l?.085:.04)*a,0],i.chest=[0,-c*(l?.16:.04)*a,h*(l?.038:.035)],i.head=[.04,c*(l?.075:0)*a,-h*.035];for(let[f,u]of[-1,1].entries()){let d=u===c?a:0,x=4*d*(1-d);i.feet[f]=l?[u*(.091-.023*d),.137+.395*d,.037-.303*d+.038*x]:[u*(.091+.27*d),.137+.027*d+.04*x,.037-.028*d],i.knees[f]=[u*(.103+(l?.002:.24)*d),.5,-.68],i.shoes[f]=[-(l?.32:.14)*d,-u*(.08+(l?0:.18)*d),0]}return{knee:l,active:c,u:a}}function jd({pos:i,hip:e},t,n,s,r,{knee:o,active:a,u:c}){let l=i(t);if(o){let m=n===a?c:0,p=n!==a?c:0,y=e.clone().add(At(n*(.134-.003*m+.035*p),.173-.091*m+.084*p,-.212-.052*m+.069*p)),M=l.clone().add(At(n*.31,-1,.32)),_=At(-n*(.16+.2*p),.21-.28*m+.58*p,-1),T=At(-n*(.34+.68*p),-1+.84*p,0).normalize();return{wrist:y,elbow:M,hand:_,palm:T,curl:.2+.48*p-.14*m}}let h=.27+1.75*c,f=-.26+2.62*c,u=l.clone().addScaledVector(At(n*Cs(h),-Math.cos(h),-.25+.29*c).normalize(),s),d=At(n*Cs(f),-Math.cos(f),-1.45+1.25*c).normalize(),x=u.clone().addScaledVector(d,r),g=At(-n*(1-c),-.36,-.42-c).normalize();return{wrist:x,elbow:u,hand:d,palm:g,curl:.29-.21*c}}var _1=new Set(["0336","0659","0791","0795","1377","0781","2737","0961","4410","4366"]),y1=new Set(["9102","0383","0333","1459","4618","3899","5555"]);function v1(i){let e=[];for(let t of i){if(!t?.isMesh)continue;let n=t.userData.pmxMaterialId;if(![13,16,17,18,19,24,25,27,28,31].includes(n))continue;let s=t.geometry,r=s.index.array,o=s.attributes.position,a=n>=24&&n<=28,c=n===13||n===31||n===24||n===25,l=0;if(c){let f=function(g){for(;h[g]!==g;)h[g]=h[h[g]],g=h[g];return g},h=Array.from({length:o.count},(g,m)=>m);for(let g=0;g<r.length;g+=3){let m=f(r[g]);h[f(r[g+1])]=m,h[f(r[g+2])]=m}let u=new Set;for(let g=0;g<h.length;g++)o.getY(g)<(a?15:14.1)&&u.add(f(g));let d=[],x=[];for(let g=0;g<r.length;g+=3)(u.has(f(r[g]))?x:d).push(r[g],r[g+1],r[g+2]);r.set(d),r.set(x,d.length),l=d.length}e.push({mesh:t,mantle:a,count:l})}return(t,n)=>{for(let{mesh:s,mantle:r,count:o}of e){let a=(r?n:t)?o:1/0;s.visible=a>0,s.geometry.setDrawRange(0,a)}}}function Yd({nodes:i,rest:e,pos:t,set:n},s,r,o){let a=t(s),l=t(s+(r>0?10:5)).sub(a).normalize().applyQuaternion(o.clone().invert()),h=Math.atan2(l.y,r*l.x)+.67,f=nt(h,-1.03,.19),u=new Xe().setFromAxisAngle(At(0,0,1),r*h*.82*f),d=o.clone().multiply(u);for(let x of r>0?[110]:[124,125,127,128,130]){let g=e[x].p.clone().sub(e[s].p).applyQuaternion(d).add(a);g.y+=.037*f,g.x+=r*.018*f,i[x].position.copy(i[x].parent.worldToLocal(g)),n(x,d)}}function ep(i){let{nodes:e,rest:t,set:n,pos:s,hip:r,scale:o}=i,a=t[237].p.clone().lerp(t[233].p,.5).add(At(0,.017,-.0035)),c=v1(e),l=[];for(let M=241;M<425;M++){let _=Number(e[M].name.split("_").pop()),T=t[M].p.clone().sub(a);l.push({j:M,col:_,edge:Math.min(_,16-_),offset:T,parent:e[M].parent.userData.pmxBoneId})}let h=l.filter(M=>M.col===12),f=[];for(let M=425;M<437;M++){let _=t[M].p,T=_.y-.022*nt(M,425,426)*(1-nt(M,427,430)),b=h.findIndex(C=>t[C.j].p.y<=T),A=h[b-1].j,R=h[b].j,v=(T-t[A].p.y)/(t[R].p.y-t[A].p.y),S=_.clone().sub(t[A].p.clone().lerp(t[R].p,v));f.push({j:M,a:A,b:R,u:v,offset:S,parent:e[M].parent.userData.pmxBoneId})}let u=[];for(let M=139;M<=180;M++)u.push({j:M,offset:t[M].p.clone().sub(a),parent:e[M].parent.userData.pmxBoneId});let d=[],x=new Xe,g=At(),m=At(),p=new Xe;function y(M,_,T){let b=e[M];d[_]?b.position.subVectors(T,d[_]).multiplyScalar(1/o):(b.position.copy(b.parent.worldToLocal(T.clone())),n(M,x)),d[M]??(d[M]=At()),d[M].copy(T)}return(M,_,T,b,A)=>{let R=M.mat||_1.has(_),v=R||y1.has(_);if(c(R,v),R)return;if(_==="9107"){let z=e[14].getWorldQuaternion(new Xe);Yd(i,21,1,z),Yd(i,63,-1,z)}let S=A?.twist||0,C=nt(r.y,.78,.92),F=_==="4420"||_==="5537",B=[237,233].map(z=>{let N=s(z),k=s(z+1),K=s(z+2),H=N.z-k.z,ee=nt(H,.035,.34),ue=nt((z===237?-1:1)*(K.x-N.x),.035,.3),G=F?nt(H,.08,.205):0,q=F||A||_==="9107"?1:C*(1-nt(H,.12,.245)),re=_==="5537"?nt(k.y-N.y,-.22,-.025):0;return{thigh:N,knee:k,ankle:K,lift:ee,flexion:H,spread:ue,stride:G,drape:q,rise:re}}),L=nt(r.y,.38,.98);e[11].getWorldQuaternion(p);let V=s(11);for(let{j:z,col:N,edge:k,offset:K,parent:H}of l){let ee=N<=8?-1:1,ue=B[N<=8?0:1],{thigh:G,knee:q,ankle:re,lift:j}=ue,fe=-K.y,X=ue.rise*(1-nt(k,2,5)),Y=nt(fe,-.112,.055-.082*X),ve=nt(fe,.04,.8),pe=1-nt(k,4,8),me=r.y-fe*(1-(1-L)*.57*ve),D=nt(G.y-me,-.07,Math.max(.11,G.y-q.y)),Le=nt(q.y-me,-.045,Math.max(.12,q.y-re.y)),be=We.lerp(We.lerp(G.x,q.x,D),re.x,Le),he=Math.max(0,ee*(be-r.x))+.117-.04*Le,$=.015*ve*Cs(b-fe*3),Ee=Math.max(Math.abs(K.x),he+j*.032)*pe,Se=Math.max(Math.abs(K.x),Ee+(k===2?0:.03*pe));if(g.set(r.x+ee*Se+$-S*ve*.04,me,r.z+K.z+.085*j*pe+.17*(1-L)*ve),k>=2&&k<=6){let{flexion:I,spread:w,stride:W,drape:ne}=ue,oe=Math.max(0,ee*(be-r.x)),te=W*(k===2?.075:.046)*(.65+.63*nt(fe,.04,.4)),we=(k===2?.042:k===3?.079:.091)+.061*w+te,xe=Math.max(Math.abs(K.x)*(1-.09*ve),oe+we-.01*Le),le=I*nt(G.y-me,-.09,.35)*(.76-.44*Le)*(F?.81-.52*W:1);g.x=We.lerp(g.x,r.x+ee*xe+$-S*ve*.04,pe*ne),g.z-=(.085*j+Math.max(0,le))*(1-nt(k,3,5))*ne,_==="3411"&&(g.z-=.025*(1-nt(fe,.05,.2))*pe)}if(_==="5537"&&k>=2){let I=nt(ue.flexion,.11,.35)*pe,w=nt(k,2,4),W=.19+.022*w+.049*ve+.015*X*(1-nt(fe,-.055,.06)),ne=.017+.021*w+.014*X*(1-nt(fe,-.035,.085));g.x=We.lerp(g.x,r.x+ee*W+$*.38,I),g.z=We.lerp(g.z,r.z+K.z+ne,I)}k<2&&(g.x=r.x+K.x*(1+.48*j),g.y+=j*.085*Y,g.z=r.z+K.z-.095*j),k===2&&((_==="8188"||_==="2972")&&(g.x+=ee*.018*nt(fe,.44,.69)),_==="1064"&&(g.z+=.023*j*(1-nt(fe,.06,.18)))),m.subVectors(t[z].p,t[11].p).applyQuaternion(p).add(V),y(z,H,g.lerp(m,1-Y))}for(let{j:z,a:N,b:k,u:K,offset:H,parent:ee}of f){let ue=nt(z,429,436);g.lerpVectors(d[N],d[k],K).add(H),g.x+=.014+.008*ue+(.014*(1-L)+.025*B[1].spread)*(1-nt(z,427,430)),_==="5537"&&(g.x-=.047*nt(z,427,436),g.z+=.014*ue),g.z+=.012*ue*Cs(b-1.4),y(z,ee,g)}if(v)return;e[14].getWorldQuaternion(p);let O=s(14);for(let{j:z,offset:N,parent:k}of u){let K=1-nt(N.y,-.14,.32),H=nt(-N.y,0,.93);m.subVectors(t[z].p,t[14].p).applyQuaternion(p).add(O);let ee=C*nt(-N.x,.11,.28)*nt(-N.y,-.23,.34),ue=(.07*B[0].lift+.11*(1-L))*nt(-N.y,-.21,.02)*(1-H);g.set(r.x+N.x+.08*ee-.12*S*H+.018*Cs(b-3*H)*H,r.y+N.y*(1-(1-L)*.62*H),r.z+Math.max(.175+.165*H,N.z)+.07*H+.22*(1-L)*H+.035*ee+ue),_==="5537"&&(g.z-=.045*H,g.x+=.022*ee),y(z,k,g.lerp(m,1-K))}}}var ni=(...i)=>new P(...i),Ai=()=>new Xe,{smoothstep:ke,lerp:dn,clamp:_r}=We,{sin:Zi,cos:M1,min:vr,max:Et,atan2:tp}=Math,Ei=(i,e,t=1)=>Array.from({length:e},(n,s)=>i+s*t),yr=Array.from({length:17},(i,e)=>[...Ei(219+e,5,17),...e?Ei(303+e,16,16):[]]),S1=[Ei(84,8),Ei(92,13),Ei(105,13)],b1=[Ei(128,13),Ei(141,13)],w1=Array.from({length:11},(i,e)=>Ei(563+e,11,11)),T1=Array.from({length:4},(i,e)=>Ei(690+e,18,4));function ou(i,e,t){Number.isFinite(e)&&(i.z=e<0?Et(i.z,e+t):vr(i.z,e-t))}function np({nodes:i,rest:e,pos:t,set:n,scale:s}){let r=v=>i[v].getWorldQuaternion(Ai()).normalize(),o=e[203].p.distanceTo(e[202].p)/5.472,a=e[202].p.clone().lerp(e[197].p,.5),c=e.map(v=>v.p.clone().sub(a).divideScalar(o)),l=c.map(v=>v.clone()),h=ni(),f=Ai(),u=Ai(),d=Ai(),x=ni(),g=ni();function m(v,S){let C=i[v[0]].parent;C.getWorldPosition(h),C.getWorldQuaternion(f).normalize();for(let F=0;F<v.length;F++){let B=v[F],L=v[Et(0,F-1)],V=v[vr(v.length-1,F+1)];d.copy(f).invert();let O=i[B];O.position.subVectors(l[B],h).applyQuaternion(d).divideScalar(s),x.subVectors(c[V],c[L]).normalize().applyQuaternion(S),g.subVectors(l[V],l[L]),g.lengthSq()>1e-7?u.setFromUnitVectors(x,g.normalize()).multiply(S):u.copy(S),O.quaternion.multiplyQuaternions(d,u).normalize(),f.copy(u),h.copy(l[B])}}let p=ni(),y=ni(),M=ni(),_=ni();function T(v,S,C){let F=t(v),B=t(v+1),L=t(v+2),V=B.clone().sub(F).applyQuaternion(C).divideScalar(o),O=L.sub(B).applyQuaternion(C).divideScalar(o),z=_r(tp(-V.z,-V.y)*ke(Math.hypot(V.y,V.z),.9,2.5),-1.5,2.45),N=_r(tp(-O.z,-O.y)*ke(Math.hypot(O.y,O.z),.9,2.5),-2.2,2.1),k=B.sub(S).applyQuaternion(C).divideScalar(o),K=k.clone().add(O);return{thigh:V,knee:k,ankle:K,shin:O,flex:z,calf:N}}function b(v,S,C,F){let B=C.clone().invert(),L=[T(202,F,B),T(197,F,B)],V=L[0].flex>L[1].flex?L[0]:L[1],O=v.stool&&v.chair,z=ni(0,1,0).applyQuaternion(C),N=v.mat?0:ke(-z.z,.07,.85),k=v.mat?ni(0,0,1).applyQuaternion(C).y:0,K=ke(-k,.4,.8),H=ke(k,.54,.9),ee=H?[202,197].map(j=>{let fe=t(j+1),X=t(j+2),Y=Et(fe.z,F.z+.21),ve=Et(X.z,Y+.18);return pe=>{let me=dn(F.y+.109,fe.y+.086,_r((pe-F.z)/(Y-F.z),0,1)),D=dn(me,X.y+.088,_r((pe-Y)/(ve-Y),0,1));return dn(D,.036,ke(pe,ve,ve+.23))}}):null,ue=C.clone().slerp(Ai(),.78*N);for(let j=0;j<17;j++){let fe=yr[j],X=j<9?-1:1,Y=vr(j,17-j),{thigh:ve,knee:pe,ankle:me,shin:D,flex:Le,calf:be}=Y===0?V:L[X>0?1:0],he=ke(Le,-.055,1.37),$=ke(Le,.3,1.45),Ee=ke(-Le,.035,1.17),Se=ke(-be,.08,1.55),I=[1,1,1,.78,.47,.18,0,0,0][Y],w=[0,.59,.94,1,1,.95,.68,.37,.1][Y],W=[0,0,0,0,.21,.65,.93,1,1][Y],ne=K*ke(Le-be,.28,1.3),oe=Et(0,Le);for(let te=0;te<fe.length;te++){let we=fe[te],xe=c[we],le=l[we].copy(xe),Ve=ke(te,0,12),_e=ke(te,0,4),ge=ke(te,9,20),Ce=-xe.y;if(I>0&&(Le>0||ne>0)){let de=Ce+1.28*he,De=_r((de-5.45)/5.9,0,1),Ne=ke(de,4.35,6.78),ze=dn(Et(.89,-xe.z),1.05,$),U=dn(oe,be,Ne),se=vr(de,5.46)/5.46,Q=ve.y*se+D.y*De+ze*Zi(U),ce=ve.z*se+D.z*De-ze*M1(U),Me=I*ke(te,-.42,1.94)*Et(ke(Le,0,.3),ne);le.y=dn(le.y,Q,Me),le.z=dn(le.z,ce,Me),(Y===3||Y===4)&&(le.y-=(Y===3?.93:.6)*$*_e,le.z-=.58*$*Ve)}if(!Y){let de=ke(te,1.5,4)*$;le.y-=1.86*de,le.z-=.68*de}let Ae=dn(X*pe.x-.98,X*me.x-.84,ke(te,10,20));if(le.x+=X*w*Et(-.14,Ae)*ke(te,0,10),le.x+=X*w*(.24*he*_e+.44*$*Ve),Y===1){let de=ke(te,1,5)*(1-ke(te,7,12))*$;le.x-=X*(.72+.46*Et(0,Ae))*de,le.y-=.56*de}if(le.z+=W*(Et(0,pe.z-.08)*Ve+Et(0,me.z-pe.z-.4)*ge*.92),le.y+=W*(1.21*Ee*Ve+1.67*Se*ge),le.x+=.12*Zi(S-.12*te)*ge,le.z+=.085*Zi(S*2-.16*te+Y*.21)*ge,le.multiplyScalar(o).applyQuaternion(C).add(F),N>0&&Y>=3&&(p.copy(xe).multiplyScalar(o).applyQuaternion(ue).add(F),le.y=dn(le.y,Et(.039,p.y),Ve*N*ke(Y,2,6)),le.z=dn(le.z,p.z,Ve*N*ke(Y,3,7))),H&&Y>=3){let de=Et(ee[0](le.z),ee[1](le.z)),De=ke(Y,2,6);le.y=dn(le.y,vr(le.y,de-.065*(1-De)),H*ke(te,0,6)*De)}if(O){let de=ke(te,4,20)*(1-ke(Y,7,10)*.15)*ke(Y,2,5);le.y+=.211*de+.024*ge*ke(Y,4,6)*(1-ke(Y,6,8)),le.x-=X*.047*de,le.z-=.047*de*ke(Y,5,8);let[De,Ne,ze]=O,U=ke(Y,1.8,4.4)*(1-ke(Y,5.3,7.5)),se=ke(Y,4,6.33),Q=ke(Ne+.119-le.y,0,.126);U>0&&(le.x+=X*Et(0,.272-X*(le.x-De))*U*Q),Y===3&&(le.x+=X*Et(0,.265-X*(le.x-De))*Q*ke(te,1,3)),Y===2&&(le.z-=Et(0,le.z-ze+.273)*Q*ke(te,1,4)),se>0&&(le.z+=Et(0,.271-(le.z-ze))*se*Q)}if(le.y<.021){let de=.021-le.y;le.x+=X*w*de*.55,le.z+=de*(W-I)*.48,le.y=.021}ou(le,v.wall,.014)}}function G(j,fe,X,Y,ve,pe,me){let D=pe*ke(Et(j.distanceTo(fe),j.distanceTo(X)),Y,ve);D&&(p.copy(fe).lerp(X,.5),O&&(p.x=j.x,me&&(p.z=dn(p.z,j.z,ke(j.y,.25,.42)))),j.lerp(p,D))}for(let j=0;j<9;j++)for(let fe=1;fe<17;fe++){let X=j%2?17-fe:fe,Y=yr[X],ve=vr(X,17-X);for(let pe=2;pe<Y.length;pe++){let me=j%2?Y.length+1-pe:pe,D=l[Y[me]],Le=ve===6||ve===2&&me<7;if(me<Y.length-1&&G(D,l[Y[me-1]],l[Y[me+1]],.042,.08,.7,Le),ve<2)continue;let be=.8*ke(me,1,3)*(ve===2?.2:1);G(D,l[yr[X-1][me]],l[yr[X+1][me]],.078,.18,be,Le)}}for(let j of yr)m(j,C);let q=ke(L[0].flex,.15,1.55),re=Ai().setFromEuler(new xt(1.06*q,0,-.57*q));n(27,C.clone().multiply(re)),n(28,C.clone().multiply(re))}function A(v,S,C){let F=r(10),B=t(10),L=t(9),V=v.mat?ke(ni(0,0,1).applyQuaternion(C).y,.5,.88):0,O=yr[8];for(let z of[...b1,...S1]){let N=z[0]<118;for(let k of z){let K=c[k],H=l[k],ee=c[10].y-K.y;H.subVectors(K,c[10]).multiplyScalar(o).applyQuaternion(F).add(B),p.subVectors(K,c[9]).multiplyScalar(o).applyQuaternion(C).add(L);let ue=ke(ee,.25,N?4.8:2.65);H.lerp(p,ue);let G=N?ke(ee,2,12):.13*ke(ee,1.3,3.5);if(N&&!v.mat&&(y.subVectors(K,c[9]).multiplyScalar(o).add(L),y.z=Et(y.z,H.z),H.lerp(y,G*.53)),H.x+=.039*G*Zi(S-.2*ee),H.z+=.016*G*(1+Zi(S*2-.21*ee)),N&&V){let q=0;for(;q<O.length-1&&l[O[q]].z<H.z;)q++;let re=q?l[O[q-1]]:L,j=l[O[q]],fe=_r((H.z-re.z)/Et(.001,j.z-re.z),0,1),X=dn(re.y+(q?0:.081),j.y,fe)+.043;H.y=dn(H.y,X,V*ke(ee,.62,3.8))}if(N&&v.stool){let q=ke(ee,1.4,7.1);H.z+=Et(0,.284+.037*ke(ee,7,12)-H.z)*q}ou(H,v.wall,.005),H.y=Et(H.y,.016)}m(z,N?C:F)}}function R(v,S,C){let F=t(157),B=t(162);p.subVectors(c[162],c[157]).normalize().applyQuaternion(C),y.subVectors(B,F).normalize();let L=ke(y.y,-.36,.88),V=Ai().setFromUnitVectors(p,y).multiply(C),O=C.clone().slerp(V,.84),z=C.clone().slerp(V,.15);v.mat||z.slerp(Ai(),.51);for(let k of w1){for(let K=0;K<k.length;K++){let H=k[K];p.subVectors(c[H],c[157]).multiplyScalar(o),y.copy(p).applyQuaternion(C),M.copy(p).applyQuaternion(O);let ee=l[H].lerpVectors(y,M,.43+.57*ke(K,-.2,5.25)).add(F);ee.y=Et(.018,ee.y)}m(k,O)}let N=Ai().setFromEuler(new xt(.095+.04*Zi(S),0,-.16));n(685,N.slerp(C,v.mat?.91:.22));for(let k of T1){let K=k[0];i[K].parent.getWorldPosition(_);let H=[665,664,652,662][K-690];p.subVectors(c[K],c[H]).multiplyScalar(o).applyQuaternion(O),_.add(p);for(let ee=0;ee<k.length;ee++){let ue=k[ee],G=l[ue].subVectors(c[ue],c[K]).multiplyScalar(o).applyQuaternion(z).add(_),q=ke(ee,0,17);if(G.x+=.026*q*Zi(S-.1*ee),v.mat||(G.x+=q*(.011-.148*L),G.z+=q*.037),v.stool){let re=ke(.61-G.y,0,.15);G.x+=Et(0,.265-G.x)*re}G.z+=.019*q*Zi(S*2-.11*ee),ou(G,v.wall,.013),G.y=Et(.03,G.y)}m(k,z)}}return(v,S,C,F)=>{F=Number.isFinite(F)?F:0;let B=r(5),L=r(8);b(v,F,B,t(202).lerp(t(197),.5)),A(v,F,L),R(v,F,L)}}var{cos:Ri,sin:Mr,sqrt:A1,max:Sr,min:zo,asin:ip,PI:sp}=Math,E1=new Set(["5159","0662","1182","0630"]),R1=new Set(["0463","3501","9999"]),rp=i=>i*i*(3-2*i),au=(i,e,t=0)=>A1(Sr(0,i*i-e*e-t*t));function op(i,e){if(e==="3120"||e==="0417"){let u=i.shoes[0],d=.112,x=.133,g=x*Mr(u)-d*(1-Ri(u)),m=-d*Mr(u)-x*(1-Ri(u));i.hip[1]=.94+m;for(let p of i.feet)p[2]=.022+g;return!1}if(!i.mat)return!1;if(i.towel){for(let u of i.feet)u[1]=.077,u[2]=-.756;return!1}if(e==="4580"||e==="1241"){i.rot-=e==="4580"?.368:.324,i.head+=.19,i.hip[1]=.412+.04*Ri(i.rot);for(let u=0;u<2;u++){let d=i.feet[u],x=i.wrists[u],g=1-zo(1,Sr(0,(d[1]-.035)/.31));d[1]-=.009*g,x[2]+=.042}return!0}let t=E1.has(e),n=e==="1182";if(!t&&!R1.has(e))return!1;let s=e==="9999"?zo(1,Sr(0,(.268-i.hip[1]-.365*Ri(i.rot))/.033)):0,r=Sr(0,(.463-i.hip[1]-.365*Ri(i.rot))/.218),o=t?.415-.166*r:.234,a=ip((o-(n?.046:.168))/(n?.68:1.072));i.rot=a-sp/2,i.hip[1]=o-.296*Mr(a)-.046*Ri(a);let c=e==="0630"?i.feet.map(u=>zo(1,Sr(0,(u[1]-.191)/.046))):null;if(c){let u=zo(1,Sr(...c)/.52);i.hip[1]+=.15*rp(u);let d=a;a=ip((o-.012-i.hip[1])/Math.hypot(.296,.034))-Math.atan2(.034,.296),i.rot=a-sp/2,i.head+=d-a}let l=i.hip[1]-.04*Mr(a)-.0035*Ri(a),h=.04*Ri(a)-.0035*Mr(a),f=au(n?.372:.774,l-(n?.046:.168),.03);i.hip[2]=(n?.358:.79)-h-f;for(let u=0;u<2;u++){let d=i.feet[u],x=i.wrists[u];if(n)d[1]=.198,d[2]=.358+au(.402,d[1]-.046);else if(d[1]-=.023,d[2]=.79-.041*s,c?.[u]){let g=.235+2.15*c[u],m=[d[0],l-.371*Mr(g),i.hip[2]+h+.371*Ri(g)],p=rp(zo(1,c[u]/.28));i.knees[u]=i.knees[u].map((y,M)=>y+(m[M]-y)*p),d[2]+=(m[2]+au(.402,m[1]-d[1])-d[2])*p}t||(x[2]=-.52,i.elbows[u]=[x[0],.035,-.314])}return!0}var{smoothstep:Is,lerp:C1}=We,Gc=(...i)=>new P(...i),ap={robin:{count:424,lower:11,spine:12,legs:[420,416],controls:[83,78],arms:[50,20],wrists:[60,30],shoulders:[48,18],digits:[2,8,11,14,5],thumbTips:[107,112]},boothill:{count:354,lower:11,spine:12,legs:[102,98],controls:[93,88],arms:[54,23],wrists:[68,33],shoulders:[52,18],digits:[3,9,12,15,6],thumbTips:[344,349]}};function cp(i,e){let{nodes:t,rest:n,pos:s,set:r,hip:o,scale:a}=i,c=new Xe,l=new Xe;if(e==="boothill")return(g,m,p,y,M)=>{for(let _ of[311,316,326,214]){let T=g.mat?-.48:g.stool?-.24:-.14;r(_,l.setFromEuler(new xt(T,(M?.twist||0)*.27,.035*Math.sin(y))))}};let h=n[420].p.clone().lerp(n[416].p,.5).add(Gc(0,.017,-.0035)),f=[],u=[];for(let g=239;g<=391;g++){let[,m,p]=t[g].name.split("_").map(Number);f.push({j:g,col:p,row:m,edge:Math.min(p,16-p),parent:t[g].parent.userData.pmxBoneId,offset:n[g].p.clone().sub(h)}),u[g]=Gc()}let d=Gc(),x=Gc();return(g,m,p,y,M)=>{let _=[420,416].map(b=>{let A=s(b),R=s(b+1),v=R.clone().sub(A).normalize();return{base:A,knee:R,dir:v,angle:Math.atan2(-v.z,-v.y)}}),T=s(11);t[11].getWorldQuaternion(l);for(let{j:b,col:A,row:R,edge:v,parent:S,offset:C}of f){let F=A<=8?-1:1,B=_[F<0?0:1],L=1-Is(v,2,6),V=-C.y,O=Is(V,-.095,.085),z=v===0?Math.max(_[0].angle,_[1].angle):B.angle,N=Math.max(0,z)*L,k=Math.max(0,V),K=Is(k,0,.38),H=Math.max(0,F*B.dir.x)*Math.min(.42,k+.07),ee=Math.abs(C.x)+H*(1-Is(v,4,8))+.038*K*Math.min(1,v/2),ue=(M?.twist||0)*.055,G=Math.min(C.z,-.125),q=1-Is(v,2,4),re=C1(C.z,G,q);if(x.set(o.x+F*ee-ue*K,o.y-k*Math.cos(N)-re*Math.sin(N),o.z+re*Math.cos(N)-k*Math.sin(N)),R>4){let fe=Is(R,4,12);x.z+=fe*(.06+.38*(1-Is(o.y,.4,.91))),x.x+=fe*.018*Math.sin(y-R*.18)}d.subVectors(n[b].p,n[11].p).applyQuaternion(l).add(T),x.lerp(d,1-O),g.mat&&x.lerp(d,.8),x.y=Math.max(.018,x.y),u[b].copy(x);let j=t[b];u[S]?j.position.subVectors(x,u[S]).multiplyScalar(1/a):(j.position.copy(j.parent.worldToLocal(x)),r(b,c))}r(123,c),g.mat||r(152,l.setFromEuler(new xt(-.035,.04*Math.sin(y),0)))}}import{movements as I1}from"../movements.js";var lp=["quad","ham","glutes","calf","hip","biceps","triceps","shoulder","rear","cuff","lat","upper","serratus","abs","side","spine","chest","neck","jaw"],up=Object.fromEntries(I1.map(i=>[i.id,i.areas]));Object.assign(up,{1:["biceps"],2:["calf"],3:["upper"],4:["shoulder"]});var hp=`
uniform float strength,side,eyeLine;
uniform float regions[19];
varying vec3 anchor;
varying vec3 viewN;
float oval(vec3 v,vec3 center,vec3 r){
 return 1.-smoothstep(.7,1.15,length((v-center)/r));
}
`,P1=`
 vec3 v=vec3(abs(anchor.x)*.056,anchor.y*.045,-(anchor.z+.25)*.056);
 float a=0.;
 #ifdef CEL
 // Shape the decoded texture in linear light. Keep the
 // coloured shadows separate from the muscle overlay below.
 vec3 n=normalize(viewN)*(gl_FrontFacing?1.:-1.);
 vec3 key=normalize(vec3(-.59,.68,.44));
 float diffuseKey=dot(n,key);
 float edge=1.-clamp(n.z,0.,1.);
 float lit=smoothstep(.035,.15,diffuseKey);
 float sun=smoothstep(.58,.72,diffuseKey);
 float rim=smoothstep(.61,.92,edge)*smoothstep(.22,.76,dot(n,vec3(.73,.64,0.)));
 vec3 col=outgoingLight;
 float value=dot(col,vec3(.213,.715,.072));
 col=max(vec3(0.),mix(vec3(value),col,1.14));
 #ifdef FACE
 // Soft face planes with a narrow cast shadow at the fringe. Position in
 // the bind pose keeps the shadow registered when the head turns.
 float brow=anchor.y-eyeLine+.24*anchor.x*anchor.x;
 float fringe=smoothstep(.075,.17,brow);
 float cheek=smoothstep(-.32,-.065,diffuseKey);
 float wrap=mix(cheek,1.,smoothstep(.36,.78,n.z));
 wrap=mix(wrap,1.,.42*(1.-smoothstep(.05,.24,abs(anchor.x))));
 col*=mix(vec3(.69,.45,.52),vec3(.96,.84,.80),wrap);
 col*=mix(vec3(1.),vec3(.79,.67,.76),fringe);
 col*=1.-.18*smoothstep(.74,.96,edge);
 #elif defined(SKIN)
 col*=mix(vec3(.63,.39,.44),vec3(.95,.81,.75),lit);
 col*=.91+.09*sun;
 col*=1.-.28*smoothstep(.68,.91,edge);
 #elif defined(HAIR)
 // Keep painted streaks, with a cool underside and a light band through
 // the crown. The head-relative band does not slide on long locks.
 col*=mix(vec3(.34,.39,.59),vec3(.72,.79,.94),lit);
 col+=sun*col*vec3(.22,.17,.10);
 float band=abs(anchor.y-eyeLine-.76+.24*anchor.x*anchor.x+.18*n.x);
 col+=vec3(.14,.14,.17)*(1.-smoothstep(.045,.10,band))*lit*smoothstep(.16,.62,value);
 col*=1.-.50*smoothstep(.60,.90,edge);
 col+=rim*vec3(.24,.17,.105);
 #else
 // Indigo terminator, warm sunlit planes and a fine reflected edge.
 col*=mix(vec3(.28,.29,.46),vec3(.69,.68,.79),lit);
 col*=mix(vec3(1.),vec3(1.20,1.16,1.08),sun);
 float gold=smoothstep(.022,.080,outgoingLight.r-outgoingLight.b)
           *smoothstep(.05,.16,outgoingLight.g)
           *smoothstep(0.,.065,outgoingLight.g-.38*outgoingLight.r);
 float shine=dot(n,normalize(vec3(-.34,.43,.84)));
 #ifdef METAL
 float spec=.72;
 #else
 float spec=0.;
 #endif
 col*=mix(vec3(1.),vec3(1.22,1.,.80),gold);
 col+=mix(vec3(.15,.17,.23)*spec,vec3(.40,.28,.13),gold)*smoothstep(.88,.94,shine);
 col*=1.-.42*smoothstep(.68,.94,edge);
 col+=vec3(.135,.108,.098)*rim;
 #endif
 outgoingLight=col;
 #elif defined(FABRIC)
 vec3 n=normalize(viewN)*(gl_FrontFacing?1.:-1.);
 float light=dot(n,normalize(vec3(-.32,.81,.47)));
 float glow=pow(1.-clamp(n.z,0.,1.),3.5)*smoothstep(.22,.84,light);
 outgoingLight*=mix(vec3(.63,.65,.74),vec3(.98,.978,1.),smoothstep(-.24,.12,light));
 outgoingLight+=glow*.048*vec3(.98,1.,.83);
 #endif
 #ifdef BODY
 if(strength>0.){
 a=max(a,regions[0]*oval(v,vec3(.065,.47,.041),vec3(.092,.125,.082)));
 a=max(a,regions[1]*oval(v,vec3(.055,.45,-.053),vec3(.065,.159,.08)));
 a=max(a,regions[2]*oval(v,vec3(.064,.587,-.061),vec3(.088,.096,.084)));
 a=max(a,regions[3]*oval(v,vec3(.066,.226,.001),vec3(.144,.121,.138)));
 a=max(a,regions[4]*oval(v,vec3(.108,.575,.017),vec3(.076,.092,.14)));
 a=max(a,regions[5]*oval(v,vec3(.137,.786,.025),vec3(.064,.055,.038)));
 a=max(a,regions[6]*oval(v,vec3(.138,.775,-.022),vec3(.069,.062,.046)));
 a=max(a,regions[7]*oval(v,vec3(.092,.835,.001),vec3(.053,.056,.06)));
 a=max(a,max(regions[8],regions[9])*oval(v,vec3(.079,.819,-.038),vec3(.066,.061,.048)));
 a=max(a,regions[10]*oval(v,vec3(.066,.746,-.048),vec3(.048,.08,.052)));
 a=max(a,regions[11]*oval(v,vec3(.047,.795,-.031),vec3(.076,.068,.05)));
 a=max(a,regions[12]*oval(v,vec3(.072,.738,.022),vec3(.038,.066,.073)));
 a=max(a,regions[13]*oval(v,vec3(.025,.695,.070),vec3(.066,.06,.068)));
 a=max(a,regions[14]*oval(v,vec3(.076,.685,.02),vec3(.046,.078,.099)));
 a=max(a,regions[15]*oval(v,vec3(.014,.731,-.04),vec3(.045,.135,.084)));
 a=max(a,regions[16]*oval(v,vec3(.041,.788,.06),vec3(.056,.061,.066)));
 a=max(a,regions[17]*oval(v,vec3(.012,.875,.022),vec3(.049,.036,.055)));
 }
 #endif
 #ifdef FACE
 a=regions[18]*oval(v,vec3(.036,.91,.048),vec3(.046,.023,.043));
 #endif
 if(side!=0.&&anchor.x*side<-.1)a*=.22;
 outgoingLight=mix(outgoingLight,vec3(1.,.24,.11),a*.62*strength);
 #include <opaque_fragment>
`,L1={phainon:{ink:[1,5,13,14,20,21,23,30,32],eye:21.65,face:5,hair:[14,15],skin:[1,3],metal:[23,26,33],outfit:13,end:34},robin:{ink:[0,11,12,15,21],eye:18.72,face:0,hair:[12],skin:[15,16,17],metal:[14,27,35],outfit:11,end:38},boothill:{ink:[0,10,11,14,15,16,20,22,31],eye:21.68,face:0,hair:[31,32],skin:[10],metal:[14,17,18,19,33,34],outfit:11,end:38}};function D1(i,e){if(e===i.face)return`#define CEL
#define FACE
`;let t=i.skin.includes(e);return!t&&(e<i.outfit||e>i.end)?"":i.hair.includes(e)?`#define CEL
#define HAIR
`:`#define CEL
#define BODY
`+(t?`#define SKIN
`:i.metal.includes(e)?`#define METAL
`:"")}function fp(i,e,t=""){return`uniform float wallZ;
`+i.replace("#include <project_vertex>",`
    vec4 world= modelMatrix*vec4(transformed,1.);
    ${e?"world.y=max("+e+",world.y);":""}
    if(wallZ!=0.){
     float sideZ=-sign(wallZ);
     float gap=sideZ*(world.z-wallZ);
     const float margin=.008;
     if(gap<margin)world.z=wallZ+sideZ*(margin*margin/(2.*margin-gap));
    }
    vec4 mvPosition=viewMatrix*world;
    ${t}
    gl_Position=projectionMatrix*mvPosition;
   `)}function U1(i,e){let t=new ms(i.geometry,e);t.bind(i.skeleton,i.bindMatrix),t.morphTargetInfluences=i.morphTargetInfluences,t.frustumCulled=!1,t.renderOrder=2,i.add(t)}function cu(i,e,t){let n=new zt({color:e,side:jt,depthWrite:!1});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{wallZ:i,lineWidth:{value:t}}),s.vertexShader=`uniform float lineWidth;
`+fp(s.vertexShader,.002,`
   mvPosition.xy-=normalize(transformedNormal).xy*lineWidth/projectionMatrix[1][1];
   mvPosition.z-=.0035;
  `)},n}function dp(i,e,t=!1,n){let s={value:new Float32Array(lp.length)},r={value:0},o=L1[n],a={value:o?.eye||0},c=o&&{skin:cu(r,8867415,.0019),hair:cu(r,3748175,.00235),cloth:cu(r,2695993,.0025)},l=[];for(let f of i.nodes){if(!f?.isMesh)continue;let u=f.userData.pmxMaterialId,d=f.material;if(f.frustumCulled=!1,d.opacity===0||n==="boothill"&&(u===13||u===23||u>=26&&u<=30)){f.visible=!1;continue}if(n==="phainon"&&(u===3||u===4)&&(d.transparent=!0,d.depthWrite=!1,d.polygonOffset=!0,d.polygonOffsetUnits=-1,d.forceSinglePass=!0),o?.ink.includes(u)){let p=u===o.face||o.skin.includes(u);U1(f,p?c.skin:o.hair.includes(u)?c.hair:c.cloth)}d.map&&(d.map.anisotropy=4),f.morphTargetDictionary&&l.push(f);let x=u>=15&&u!==17&&u!==18,g=u===25,m=o?D1(o,u):(u>=10&&u!==17&&u!==18?`#define FABRIC
`:"")+(u>=15?`#define BODY
`:"")+([0,10,11,17,38].includes(u)?`#define FACE
`:"");d.customProgramCacheKey=()=>m+x+g,d.onBeforeCompile=p=>{Object.assign(p.uniforms,{regions:s,wallZ:r,eyeLine:a,strength:e.strength,side:e.side}),p.vertexShader=hp+p.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
viewN=normalize(transformedNormal); anchor=position;`),p.vertexShader=fp(p.vertexShader,x?g?.004:.002:0),p.fragmentShader=m+hp+p.fragmentShader.replace("#include <opaque_fragment>",P1)}}let h;return(f,u,d,x)=>{r.value=Number.isFinite(f.wall)?f.wall:0;let g=Math.max(0,1-Math.abs((d+1.38)%4.5-3)/.12),m=(1-Math.cos(x))*.5,p={\u307E\u3070\u305F\u304D:g,\u771F\u9762\u76EE:t&&u==="3531"?.48:0,\u53E3\u89D2\u4E0A\u3052:.22,\u306B\u3084\u308A:.12,\u4E0B\u984E\u8ABF\u6574:u==="9201"?.32*m:0,\u3042:u==="9203"?.46*m:0,\u3044:u==="9202"?.38*m:0,\u820C\u5E83\u3052:u==="9201"?.45*m:0};for(let y of l)for(let[M,_]of Object.entries(p)){let T=y.morphTargetDictionary[M];T!=null&&(y.morphTargetInfluences[T]=_)}if(h!==u){h=u,s.value.fill(0);for(let y of up[u]||[]){let M=lp.indexOf(y);M>=0&&(s.value[M]=1)}}}}var{sin:lu,cos:mp,PI:N1,max:In}=Math,Ye=(...i)=>new P(...i),Ls=()=>new Xe,Ps=Ye(0,0,-1),Sn=i=>Ls().setFromEuler(new xt(...Array.isArray(i)?i:[i||0,0,0])),gp=We.clamp,F1=i=>[-1,1].map(i),O1=new Set(["8423","8424","8744"]),xp={3120:-.377,"0659":-.51,1377:-.425,2941:-.208},B1=new Set(["9101","0313","0333","4063","3848","3413","3414","9108","5048"]);function _p(i,e,t){let n=ap[t],s=t==="phainon",r=s||!!n,o=t==="robin",a=n||(s?{count:437,legs:[237,233],arms:[63,21],lower:11,spine:12}:{count:772,legs:[202,197],arms:[36,157],lower:5,spine:6}),c=i.scene,l=o?.078:r?.071:.068,h=[];if(c.scale.setScalar(l),c.updateMatrixWorld(!0),c.traverse(T=>{let b=i.parser.associations.get(T)?.nodes;b!=null&&(h[b]=T)}),h[a.legs[0]]?.name!=="\u5DE6\u8DB3D"||!h[a.count-1]?.isBone)throw Error("Unknown PMX skeleton");let f=T=>h[T].getWorldPosition(Ye()),u=h.map(T=>({p:T.getWorldPosition(Ye()),q:T.getWorldQuaternion(Ls()),local:T.quaternion.clone(),localP:T.position.clone(),localS:T.scale.clone()})),d=(T,b)=>u[T].p.clone().sub(u[b].p),x=(T,b)=>{let A=h[T];A.quaternion.copy(A.parent.getWorldQuaternion(Ls())).invert().multiply(b).multiply(u[T].q).normalize()},g=Ye(),m={nodes:h,root:c,rest:u,set:x,pos:f,hip:g,scale:l},p=n?cp(m,t):s?ep(m):np(m),y=u[a.legs[0]].p.clone().lerp(u[a.legs[1]].p,.5).add(Ye(0,r?.017:.04,-.0035)),M=dp(m,e,r,t),_=F1(T=>{let b=T<0?0:1,A=a.arms[b],R=A+(s&&b===1?10:5),v=n?n.wrists[b]:R+5,S=a.legs[b],C=S+1,F=S+2,[B,L,V,O,z]=n?n.digits:s?[3,11,15,19,7]:[10,6,14,18,2],N=n?n.shoulders[b]:A-(s?3:2),k=d(R,A),K=d(v,R),H=d(v+B,v),ee=d(v+L,v+O),ue=d(C,S),G=d(F,C),q=k.length(),re=K.length(),j=ue.length(),fe=G.length();function X(ve,pe,me,D){let Le=f(S),be=Ps.clone().applyQuaternion(D),[he,$,Ee]=Bo(j,fe,Le,ve,pe||Le.clone().add(be),be),Se=Ti(ue,Ps,he,Ee),I=Ti(G,Ps,$,Ee);for(let w of[S,n?n.controls[b]:s?T<0?100:96:T<0?18:23])x(w,Se),x(w+1,I),x(w+2,me);return r||x(S+4,Se.clone().slerp(I,.5)),f(F)}function Y(ve,pe,me,D,Le,be,he,$){let Ee=f(A),Se=Ye(.24*T,-.5,.56).applyQuaternion(Le),[I,w,W]=Bo(q,re,Ee,ve,pe||Ee.clone().add(Se),Se),ne=W.negate(),oe=me?.clone().normalize()||w.clone().normalize(),te=Ye().crossVectors(oe,D).multiplyScalar(T);te.lengthSq()<1e-4&&te.copy(ne);let we=Ti(H,ee,oe,te),xe=Ti(k,Ps,I,$?Ps:ne),le=Ti(K,Ps,w,te),Ve=Ti(K,Ps,w,ne);x(A,xe),x(R,Ve),x(R+1,le);for(let Ae=2;Ae<=4;Ae++)x(R+Ae,Ve.clone().slerp(le,(Ae-1)*.25));r||x(v+22,xe.clone().slerp(Ve,.5)),x(v,we);let _e=ee.clone().normalize().multiplyScalar(T);for(let Ae of[L,B,V,O])for(let de=0;de<3;de++)h[v+Ae+de].quaternion.setFromAxisAngle(_e,[1.23,1.59,1.11][de]*be);if(h[v+z+1].quaternion.setFromAxisAngle(_e,.49*be),h[v+z+2].quaternion.setFromAxisAngle(_e,.66*be),he)h[v+z].quaternion.setFromAxisAngle(H.clone().normalize(),T*.84);else if(be>.38){let Ae=H.clone().normalize(),de=ee.clone().normalize(),De=Ae.clone().cross(de).normalize().multiplyScalar(-T),Ne=We.smoothstep(be,.38,.99),ze=Ls();for(let[U,se]of[[z,[.87,.66,.17]],[z+1,[.42,.9,-.63]],[z+2,[.08,.27,-1.05]]]){let Q=Ae.clone().multiplyScalar(se[0]).addScaledVector(De,se[1]).addScaledVector(de,se[2]).normalize(),ce=Ls().setFromUnitVectors(d(n&&U===z+2?n.thumbTips[b]:v+U+1,v+U).normalize(),Q),Me=Ls().slerp(ce,Ne);h[v+U].quaternion.copy(ze).invert().multiply(Me),ze=Me}}let ge=f(v),Ce=ge.clone().addScaledVector(oe,.062).addScaledVector(D,.019*be);return{point:ge,grip:Ce}}return{s:T,a:A,b:R,w:v,l:S,k:C,f:F,al:q,bl:re,arm:Y,leg:X,shoulder:N,soleHeight:ve=>In(...o?[Ye(0,-.114,.03),Ye(0,-.108,-.139)].map(pe=>-pe.applyQuaternion(ve).y):r?[Ye(0,-.09,.052),Ye(0,-.09,-.16),Ye(0,-.075,-.195)].map(pe=>-pe.applyQuaternion(ve).y):[Ye(0,-.135,.03),Ye(0,-.135,-.072),Ye(0,-.134,-.107),Ye(0,-.133,-.112),Ye(0,-.057,.061)].map(pe=>-pe.applyQuaternion(ve).y))}});return function(b,A,R,v,S,C){for(let he=0;he<a.count;he++){let $=h[he],Ee=u[he];$.quaternion.copy(Ee.local),$.position.copy(Ee.localP),$.scale.copy(Ee.localS)}let F=op(b,A),B=b.stool=!!(b.chair&&b.hip[1]<.7),L=!!b.mat,V=O1.has(A),O=V?pp(A,R):null,z=2*N1*R/(v||10),N=A==="8423",k=A==="8424",K=A==="8744",H=O?.side*(S?-1:1),ee=O?.u||0,ue=r&&A==="3531"?Jd(b,R,v,S,C):null,G=s&&(A==="5537"||A==="9107")?Qd(b,A,R,v,S,C):null,q=Ye(...b.hip),re=N?.38*ee:k?-.065*ee:K?.012+.023*ee:0,j=k?H*.222*ee:0,fe=B?Ls():Sn(b.rot),X=V?Sn([.94*re,.59*j,0]):(B?Sn(b.rot):fe.clone()).multiply(Sn(b.spine)),Y=V?Sn([re,j,0]):X.clone().multiply(Sn(b.chest)),ve=V?Sn([re*.65,j*.65,0]):Y.clone(),pe=V?Sn([re*.25-.022-.015*lu(z)-(K?.052*ee:0),j*.25,0]):ve.clone().multiply(Sn(b.head));g.copy(q),B?(g.y=.58,b.chair=[0,.468,-.012,0],b.closeup?(b.target=[0,1.123,-.04],b.radius=.276,b.width=.28):(b.target=[0,.667,K?-.16:N?.022:-.035],b.radius=In(b.radius||0,.842),b.width=In(b.width||0,.82))):L?(b.radius=In(b.radius||0,.68),b.width=In(b.width||0,1.13)):(g.y+=o?.006:r?.027:.003,b.radius=In(b.radius||0,1.065)),b.hip=g.toArray(),c.position.copy(g).add(u[a.lower].p.clone().sub(y).applyQuaternion(fe)).sub(u[a.lower].p);let me=a.spine;x(a.lower,fe),x(me,X),x(me+1,X),x(me+2,Y),x(me+3,ve),b.neckShift&&(h[me+3].position.z+=b.neckShift/l),x(me+4,pe),xp[A]!=null&&(b.wall=xp[A],b.yaw=Math.sign(b.yaw)*1.76);let D=A==="2941"?pp(A,R,v,"world").upper:null,Le=k||A==="3531"?.038:B1.has(A)?.021:0,be=[];for(let[he,{s:$,a:Ee,l:Se,al:I,bl:w,arm:W,leg:ne,shoulder:oe,soleHeight:te}]of _.entries()){let we=H===$?ee:0,xe=Ye(...b.feet[he]),le=b.knees?.[he]&&Ye(...b.knees[he]),Ve=Sn(b.shoes?.[he]);if(B){let U=xe.y-.137;if(xe.set($*.105,.137+U,xe.z-.025),le=Ye($*.105,.54,-.85),K){let se=we*1.458;xe.set($*.105,.137+.402*(1-mp(se)),-.37-.402*lu(se)),Ve=Sn([se*.91*We.smoothstep(se,0,.35),-$*.05,0])}}r&&!L&&(xe.y-=o?.022:.046),["5481","10462","11650","3120","0417"].includes(A)?xe.y=te(Ve):xe.y<.19&&(xe.y=In(xe.y,te(Ve)));let _e=ne(xe,le,Ve,fe);if(b.feet[he]=_e.toArray(),b.shoulders?.[he]){let U=Ye(...b.shoulders[he]).applyQuaternion(u[Ee-1].q.clone().invert()).multiplyScalar(1/l);h[Ee].position.add(U)}let ge=Ye(...b.wrists[he]),Ce=b.elbows?.[he]&&Ye(...b.elbows[he]),Ae=b.hands?.[he]&&Ye(...b.hands[he]),de=b.palms?.[he]?Ye(...b.palms[he]).normalize():Ye(-$,0,0),De=gp((b.curl?.[he]??b.curl??.14)/1.03,0,1);if(G){let U=jd(m,Ee,$,I,w,G);ge=U.wrist,Ce=U.elbow,Ae=U.hand,de=U.palm,De=U.curl}else if(ue){let U=$d(m,Ee,$,ue,Y,oe);ge=U.wrist,Ce=U.elbow,de=U.palm,Ae=null}else if(F)ge.y-=.002,Ae.y-=.146;else if(b.wall<0){if(ge.z=b.wall+.025,Ae=Ye(0,1,-.146),D!=null){let U=f(Ee),se=Math.sqrt(I*I-(Ce.x-U.x)**2);Ce.set(Ce.x,U.y+se*lu(D),b.wall+.036),h[Ee].position.z+=(Ce.z+se*mp(D)-U.z)/l,ge.y=Ce.y+Math.sqrt(w*w-(ge.z-Ce.z)**2)}}else if(k)x(oe,Y.clone().multiply(Sn([0,$*.22*we,0]))),ge=Ye($*(.075+.0255*we),.2+.036*we,-.092-.193*we).multiplyScalar(1.58).applyQuaternion(Y).add(g),Ce=f(Ee).add(Ye($*.52,-1,0)),de=Ye(-$*(1-we),-we,0).normalize(),Ae=null;else if(N)ge=f(Ee).add(Ye($*.003,-.034+.028*ee,-.398)),Ce=f(Ee).add(Ye($*.45,-1,-.05)),Ae=null;else if(B&&(K||["5063","9201","9202","9203","11650","5481","10462","11095","8433"].includes(A)))ge=Ye($*.123,o?.744:.663,-.2),Ce=f(Ee).add(Ye($*.67,-.47,1)),Ae=Ye(-$*.21,-.14,-1),de=Ye(-$*.13,-1,0).normalize();else if(!L){let U=Ye($*.109,.363,.012).applyQuaternion(Sn(b.rot)).add(q),se=f(Ee).sub(U);if(b.shoulders?.[he]&&se.sub(Ye(...b.shoulders[he])),!Number.isFinite(b.wall)&&!(b.chair&&!B)){let Q=o?.975:r?1.02:.936;ge.sub(U).multiplyScalar(Q).add(U).add(se),Ce?.sub(U).multiplyScalar(Q).add(U).add(se)}}if(n&&A==="5537"){let U=f(Se+1),se=1-We.smoothstep(g.y-U.y,.14,.4);ge=g.clone().add(Ye($*.145,o?.125-.02*se:.042-.064*se,-.235)),Ce=f(Ee).add(Ye($*.48,-1,.35)),Ae=Ye(-$*.06,-.19,-1),de=Ye(0,-1,0)}if(r&&(A==="4420"||A==="2258"||A==="3004")){let U=gp((g.z-ge.z-.13)/.22,-1,1);ge=g.clone().add(Ye($*(.232-.035*U),.142+.076*U,-.184-.124*U)),Ce=f(Ee).add(Ye($*.48,-1,.81))}if(r&&!G&&["9107","9106","1197","4395","4361","5128","8431","8311"].includes(A)){let U=1-We.smoothstep(ge.y-g.y,-.05,.2);ge.x+=$*U*(A==="9107"?.135:.17)}if(b.weight||b.footBand){let U=.096*(1-We.smoothstep(ge.y,g.y-.14,g.y+.23)),se=(r?.283:.19)+U,Q=$*ge.x,ce=In(0,.04-Math.abs(se-Q));ge.x=$*(In(se,Q)+ce*ce/.16),Ce&&(Ce.x=$*In(.175+U*.46,$*Ce.x))}if(!G&&(A==="9106"||A==="9107"||A==="8431")&&(Ce=f(Ee).add(Ye(0,0,.35))),A==="8431"&&(de=Ye(0,0,-1)),A==="3905"&&(de=Ye(0,-1,0)),Le){let U=f(Ee),se=ge.clone().sub(U),Q=se.length(),ce=I+w-Le-.001;Q>ce&&ge.copy(U).addScaledVector(se,(ce+Le*Math.tanh((Q-ce)/Le))/Q)}if(s){let U=Kd(m,A,$,Se,{wrist:ge,hand:Ae,palm:de,curl:De},Y);Ae=U.hand,de=U.palm,De=U.curl}let{point:Ne,grip:ze}=W(ge,Ce,Ae,de,Y,De,F||b.wall<0,G&&!G.knee);b.wrists[he]=Ne.toArray(),be.push(ze)}b.grips=be,p(b,A,R,z,ue),M(b,A,R,z),c.updateMatrixWorld(!0)}}var Ci=i=>i.getWorldPosition(new P);function yp(i,e){let t=new sn,n=new sn;i.traverseVisible(p=>{if(!p.isMesh)return;let y=p.geometry;y.boundingBox||y.computeBoundingBox(),n.copy(y.boundingBox).applyMatrix4(p.matrixWorld),!n.isEmpty()&&Number.isFinite(n.min.lengthSq()+n.max.lengthSq())&&t.union(n)});let s=Ci(e.hips),r=Ci(e.head),o=Ci(e.leftUpperArm).distanceTo(Ci(e.rightUpperArm))/2,a=Ci(e.leftUpperLeg).distanceTo(Ci(e.rightUpperLeg))/2,c=We.smoothstep(o,.21,.5),l=Math.max(0,a-.1)*c,h=Math.max(r.y+.12,t.max.y)-s.y,f=Math.min(-.94,t.min.y-s.y),u=t.isEmpty()?.69:Math.max(.69,Math.abs(t.min.x-s.x),Math.abs(t.max.x-s.x));for(let p of["left","right"]){let y=Ci(e[p+"UpperArm"]),M=Ci(e[p+"LowerArm"]),_=Ci(e[p+"Hand"]),T=y.distanceTo(M)+M.distanceTo(_);u=Math.max(u,o+T+Math.max(.14,T*.36))}let d=t.isEmpty()?0:Math.max(Math.abs(t.min.z-s.z),Math.abs(t.max.z-s.z)),x=Math.max(.09,.078*(h-f),d*.26),g=Math.max(1.98,.94+h+x),m=.94+f-x;return{broad:c,footOffset:l,top:g,lower:m,width:Math.max(u,d)*1.045}}function vp(i,e){if(!e||i.closeup||i.mat)return i;let t=i.target||[0,.825,0],n=i.radius||1.04,s=Math.max(t[1]+n,e.top-(i.chair?.35:0)),r=Math.min(t[1]-n,e.lower);return i.target=[t[0],(s+r)/2,t[2]],i.radius=(s-r)/2,i.width=Math.max(i.width||.69,e.width),i}function Mp(i){let{json:e,associations:t}=i.parser,n=e.extensions?.VRM?.materialProperties;i.scene.traverse(s=>{let r=s.material;if(!s.isSkinnedMesh||!s.geometry.attributes.normal||!r?.isMeshBasicMaterial)return;let o=t.get(r)?.materials;!e.materials?.[o]?.extensions?.VRMC_materials_mtoon&&n?.[o]?.shader!=="VRM/MToon"||/face|iris|highlight|eyeline|eyelash|eyebrow|mouth/i.test(r.name)||(r.onBeforeCompile=a=>{let c=`varying vec3 vToonNormal;
`;a.vertexShader=c+a.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
    vToonNormal = transformedNormal;`),a.fragmentShader=c+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 n = vToonNormal * inversesqrt(max(dot(vToonNormal,vToonNormal),0.00001));
    float key = dot(n, vec3(-.42,.62,.66)) * (gl_FrontFacing ? 1.0 : -1.0);
    float weight = smoothstep(.18,.8,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
    vec3 shade = mix(vec3(.56,.60,.72),vec3(.92,.91,.91),smoothstep(.09,.38,key));
    diffuseColor.rgb *= mix(vec3(1.),shade,.32+.68*weight);`)})})}function Sp(i,e,t){let n=i.parser.json?.nodes;if(!n?.some(l=>l?.extensions?.VRMC_node_constraint))return null;let s=new Set,r=new Map;for(let l of Object.values(t))for(let h=l;h&&!s.has(h);h=h.parent)s.add(h);n.forEach((l,h)=>{let f=l?.extensions?.VRMC_node_constraint,u=f?.constraint,d=e[h];if(f?.specVersion!=="1.0"||!u||!d||s.has(d))return;let x=["aim","roll","rotation"].filter(R=>u[R]!=null);if(x.length!==1)return;let g=x[0],{source:m,weight:p=1,aimAxis:y,rollAxis:M}=u[g];if(!Number.isInteger(m)||m<0||m>=n.length||!Number.isFinite(p)||p<=0||p>1)return;let _=e[m];if(!_||_===d)return;let T=d.quaternion.clone(),b=_.quaternion.clone().invert(),A;if(g==="aim"){if(typeof y!="string"||!/^(Positive|Negative)[XYZ]$/.test(y))return;A=new P().setComponent("XYZ".indexOf(y.slice(-1)),y[0]==="P"?1:-1),A.applyQuaternion(T)}else if(g==="roll"){if(!["X","Y","Z"].includes(M))return;A=M.toLowerCase()}r.set(d,{type:g,src:_,dst:d,rest:T,inverse:b,weight:p,axis:A,after:[],pending:0})});let o=[];for(let l of r.values()){let h=f=>{let u=r.get(f);u&&(u.after.push(l),l.pending++)};if(h(l.src),l.type==="aim")for(let f of[l.dst,l.src])for(let u=f.parent;u;u=u.parent)h(u);l.pending||o.push(l)}for(let l of o)for(let h of l.after)--h.pending||o.push(h);if(!o.length)return null;let a=new P,c=new Xe;return()=>{for(let{type:l,src:h,dst:f,rest:u,inverse:d,weight:x,axis:g}of o){if(l==="aim"){if(h.getWorldPosition(a),f.parent?.worldToLocal(a),a.sub(f.position),a.lengthSq()<1e-12){f.quaternion.copy(u);continue}c.setFromUnitVectors(g,a.normalize()).multiply(u)}else if(l==="roll"){c.copy(u).invert().multiply(h.quaternion).multiply(d).multiply(u);let m=c[g],p=c.w;c.set(0,0,0,p),c[g]=m,c.lengthSq()<1e-12&&c.identity(),c.normalize().premultiply(u)}else c.copy(u).multiply(d).multiply(h.quaternion);f.quaternion.copy(u),Number.isFinite(c.lengthSq())&&f.quaternion.slerp(c,x)}}}var br=i=>i.getWorldPosition(new P),{smoothstep:Gn,clamp:z1}=We;function k1(i,e){let t=new It;t.setIndex(Array.from(i.index.array,n=>e.get(n)));for(let[n,s]of Object.entries(i.attributes)){let r=new s.array.constructor(e.size*s.itemSize),o=new Dt(r,s.itemSize,s.normalized);for(let[a,c]of e)for(let l=0;l<s.itemSize;l++)o.setComponent(c,l,s.getComponent(a,l));t.setAttribute(n,o)}return t.attributes.position.setUsage(rh),t}function bp(i,e){let{hips:t}=e,n=[e.leftUpperLeg,e.rightUpperLeg],s=[e.leftLowerLeg,e.rightLowerLeg],r=br(n[0]).lerp(br(n[1]),.5),o=Math.abs(br(n[0]).x-br(n[1]).x)/2;if(o<.005)return null;let a=8192,c=[],l=new P;if(i.scene.traverse(x=>{if(!x.isSkinnedMesh||!a||!/(?:skirt|bottoms|スカート)/i.test(x.material?.name))return;let{skeleton:g,geometry:m}=x;if(!m.index||m.index.count>6e4||m.groups.length||Object.keys(m.morphAttributes).length)return;let p=g.bones.indexOf(t),{position:y,skinIndex:M,skinWeight:_}=m.attributes;if(p<0||!y||!M||!_)return;let T=g.bones.map(L=>/(?:^|[_ .-])skirt(?:front|side|back|[_ .-]|$)/i.test(L.name)?n.indexOf(L.parent)+1:0);if(!T.includes(1)||!T.includes(2))return;let b=g.bones.some(L=>/CoatSkirt/i.test(L.name)),A=new Map,R=0,v=0;for(let L of m.index.array)if(!A.has(L)){if(A.size>=a)return;A.set(L,A.size);for(let V=0;V<4;V++){let O=T[M.getComponent(L,V)];if(O&&_.getComponent(L,V)>0){R++,v|=O;break}}}if(v!==3||R<12||R<A.size*.25)return;let S=new Be().multiplyMatrices(t.matrixWorld,g.boneInverses[p]).multiply(x.bindMatrix),C=S.clone().invert(),F=[];for(let[L,V]of A){l.fromBufferAttribute(y,L).applyMatrix4(S).sub(r).divideScalar(o);let{x:O,y:z,z:N}=l;if(z<-5||Math.abs(O)>4.5)return;if(z>.62)continue;let k=Gn(.62-z,0,.68)*(b?Gn(-N,-.96,.04):1);k<.001||F.push({i:V,x:O,y:z,z:N,blend:k,front:Gn(-N,-1.13,1.05),left:Gn(-O,-.46,.72),right:Gn(O,-.46,.72),outer:Gn(Math.abs(O),1.2,2.45),hem:Gn(-z,.08,1.86)})}if(!F.length)return;a-=A.size,x.geometry=k1(m,A);let B=x.geometry.attributes;for(let{i:L,blend:V}of F){let O=[];for(let N=0;N<4;N++){let k=B.skinIndex.getComponent(L,N),K=B.skinWeight.getComponent(L,N);k!==p&&K>0&&O.push([k,K*(1-V)])}O.sort((N,k)=>k[1]-N[1]);let z=1;for(let N=1;N<4;N++){let[k,K]=O[N-1]||[0,0];B.skinIndex.setComponent(L,N,k),B.skinWeight.setComponent(L,N,K),z-=K}B.skinIndex.setComponent(L,0,p),B.skinWeight.setComponent(L,0,Math.max(0,z))}c.push({cloth:F,position:B.position,toMesh:C})}),!c.length)return null;let h=t.matrixWorld.clone(),f=new Be,u=x=>{let g=br(s[x]).sub(br(n[x])).transformDirection(f);return{pitch:Math.atan2(-g.z,-g.y),side:g.x}},d=[u(0),u(1)];return()=>{t.updateWorldMatrix(!0,!1),f.copy(t.matrixWorld).invert().premultiply(h);let[x,g]=d.map((m,p)=>{let y=u(p);return{pitch:z1(y.pitch-m.pitch,0,1.7),side:y.side-m.side}});for(let{cloth:m,position:p,toMesh:y}of c){for(let{i:M,x:_,y:T,z:b,front:A,left:R,right:v,blend:S,outer:C,hem:F}of m){let B=Math.max(x.pitch*R,g.pitch*v),L=B*A*(1-.24*C*F),V=.95-T,O=Math.sin(L),z=V*(1-Math.cos(L))+.09*O*Math.min(V,1.5)-.2*O*F*F,N=V*O*(.8-.17*C)+.27*O*(1-A),k=(_<0?x.side:g.side)*Gn(Math.abs(_),0,1.55)*Math.max(0,-T),K=.37*F*A*(g.pitch-x.pitch)*(1-Gn(Math.abs(_),0,.82)),H=_*Math.sin(B)*(.08*Gn(T,-1.75,-.08)-.14*C*F);l.set(_+(k+H+K)*S,T+z*S,b-N*S*(.17+.83*Gn(Math.abs(_),0,1.04))).multiplyScalar(o).add(r).applyMatrix4(y),p.setXYZ(M,l.x,l.y,l.z)}p.needsUpdate=!0}}}var wr=i=>i.getWorldPosition(new P),hu=We.smoothstep;function wp(i,e){let t=[],n=new Set,s=new Set,r=!1;if(i.scene.traverse(h=>{if(!h.isMesh||(n.has(h.geometry)&&s.add(h.geometry),n.add(h.geometry),!h.isSkinnedMesh||Array.isArray(h.material)))return;let f=h.material?.name||"";/body|skin/i.test(f)&&!/face|head/i.test(f)?r=!0:/\btops?\b|_tops?_|shirt|jacket|sleeve|suit\d*$/i.test(f)&&t.push(h)}),!r||!t.length)return null;let o=e.neck&&wr(e.neck),a=wr(e.leftUpperArm).distanceTo(wr(e.rightUpperArm)),c=[];for(let h of["left","right"]){let f=e[h+"LowerArm"],u=e[h+"Hand"],d=e[h+"MiddleProximal"];if(!d)continue;let x=wr(u),g=x.clone().sub(wr(f)),m=g.length(),p=x.distanceTo(wr(d));if(!(m>0&&p>.12*m&&p<.55*m))continue;let y=new Set([u]);for(let[M,_]of Object.entries(e))M.startsWith(h)&&/Thumb|Index|Middle|Ring|Little/.test(M)&&y.add(_);c.push({fore:f,hand:u,wrist:x,axis:g.normalize(),length:m,palm:p,distal:y})}let l=1e6;for(let h of t){let b=function(A,R){_??(_=u.clone()),y.fromBufferAttribute(u,A).applyMatrix4(h.matrixWorld).add(R).applyMatrix4(p),_.setXYZ(A,y.x,y.y,y.z)},f=h.geometry,{position:u,skinIndex:d,skinWeight:x}=f.attributes;if(s.has(f)||!u||!d||!x||u.count>15e4||u.count!==d.count||u.count!==x.count||u.itemSize!==3||d.itemSize!==4||x.itemSize!==4||f.morphAttributes.position?.length||!h.skeleton||!h.matrixWorld.determinant())continue;let g=u.count*3+(f.index?.count||0)+h.skeleton.bones.length;if(g>l)continue;l-=g;let m=f.index?new Set(f.index.array):Array.from({length:u.count},(A,R)=>R),p=new Be().copy(h.matrixWorld).invert(),y=new P,M=new P,_,T;if(o&&a>.1&&a<.7)for(let A of m){y.fromBufferAttribute(u,A).applyMatrix4(h.matrixWorld).sub(o).divideScalar(a);let R=1-hu(Math.hypot(y.x,(y.y+.14)*1.1,y.z+.21),.135,.32);R>0&&y.z<-.03&&b(A,M.set(0,0,-.013*a*R*hu(-y.z,.03,.13)))}for(let{fore:A,hand:R,wrist:v,axis:S,length:C,palm:F,distal:B}of c){let L=h.skeleton.bones.indexOf(A),V=h.skeleton.bones.indexOf(R);if(L<0||V<0)continue;let O=h.skeleton.bones.map(H=>B.has(H)),z=[],N=0,k=0;for(let H of m){y.fromBufferAttribute(u,H).applyMatrix4(h.matrixWorld).sub(v);let ee=y.dot(S);if(ee<-.8*C||y.addScaledVector(S,-ee).lengthSq()>(.47*C)**2)continue;let ue=0;for(let G=0;G<4;G++){let q=d.getComponent(H,G);(q===L||O[q])&&(ue+=x.getComponent(H,G))}ue<.25||(N=Math.max(ee,N),ee>.18*F&&k++,z.push([H,ee]))}if(k<6||N<.32*F||N>1.55*F)continue;let K=Math.min(N-.05*F,.37*C);for(let[H,ee]of z){for(let ue=0;ue<4;ue++)!O[d.getComponent(H,ue)]||!x.getComponent(H,ue)||(T??(T=d.clone()),T.setComponent(H,ue,L));b(H,M.copy(S).multiplyScalar(-K*hu(ee,-.8*C,N-.12*F)))}}_&&f.setAttribute("position",_),T&&f.setAttribute("skinIndex",T)}return null}function Tp(i,e,t){let n=i.parser.json?.extensions?.VRMC_springBone?.springs;if(!Array.isArray(n)||n.length>512||!t.neck)return null;let s=l=>l.getWorldPosition(new P),r=s(t.neck),o=s(t.leftUpperArm).distanceTo(s(t.rightUpperArm))/2;if(o<.04||o>.3)return null;let a=[],c=new Set;for(let l of Object.values(t))for(let h=l;h&&!c.has(h);h=h.parent)c.add(h);for(let l of n){let h=l?.joints;if(!Array.isArray(h)||h.length<3||h.length>32)continue;let f=h.map(y=>Number.isInteger(y?.node)?e[y.node]:null);if(!f.every((y,M)=>y?.isBone&&/hair/i.test(y.name)&&(!M||y.parent===f[M-1])))continue;let u=s(f[0]),d=s(f.at(-1));if(u.y<r.y||d.y>r.y-.6*o||d.z>r.z-.5*o)continue;let x=f.find(y=>s(y).y<r.y+.52*o);if(!x||c.has(x)||x===f.at(-1))continue;let g=(s(x).x-r.x)/o;if(Math.abs(g)<.56||Math.abs(g)>1.42)continue;c.add(x);let m=new P(-g*o*.73,0,-o*.32),p=x.parent.worldToLocal(s(x).add(m)).sub(x.position);a.push({pivot:x,rest:x.position.clone(),offset:p,arm:t[g<0?"leftUpperArm":"rightUpperArm"],elbow:t[g<0?"leftLowerArm":"rightLowerArm"]})}return a.length?()=>{for(let{pivot:l,rest:h,offset:f,arm:u,elbow:d}of a){let x=s(u).sub(s(d)).normalize().z;l.position.copy(h).addScaledVector(f,We.smoothstep(x,.04,.78))}}:null}function Ap(i,e){let{hips:t,leftUpperLeg:n,rightUpperLeg:s}=e,r=u=>u.getWorldPosition(new P),o=[];if(t.traverse(u=>{if(!(!u.isBone||!/Tops?UpperLegBack$/i.test(u.name))&&!u.children.some(d=>!/_end$/i.test(d.name)))for(let d=u.parent;d&&d!==t;d=d.parent){let x=i.parser.associations.get(d)?.nodes,g=i.parser.json?.nodes?.[x]?.extensions?.VRMC_node_constraint?.constraint?.aim;if(Number.isInteger(g?.source)){for(let m of["left","right"]){let p=e[m+"LowerLeg"],y=e[m+"UpperLeg"];if(i.parser.associations.get(p)?.nodes!==g.source)continue;let M=r(n).distanceTo(r(s)),_=r(u).z-r(y).z;_<.22*M||_>1.8*M||o.push({knee:p,thigh:y,hem:u,rest:u.position.clone(),space:Math.min(.18*M,.25*_)})}break}}}),!o.length)return null;let a=t.matrixWorld.clone(),c=new Be,l=new Be,h=new P,f=new P;return()=>{t.updateWorldMatrix(!0,!1),l.copy(t.matrixWorld).invert().premultiply(a);for(let{knee:u,thigh:d,hem:x,rest:g,space:m}of o){u.getWorldPosition(h).sub(d.getWorldPosition(f)).transformDirection(l);let p=We.smoothstep(-h.z,.32,.95);x.position.copy(g),p&&(x.parent.updateWorldMatrix(!0,!1),c.multiplyMatrices(l,x.parent.matrixWorld).invert(),h.setFromMatrixColumn(c,2),x.position.addScaledVector(h,m*p))}}}var Cp=(...i)=>new P(...i),Tr=()=>new Xe,Ep=i=>i.getWorldPosition(Cp()),Ki=i=>i.getWorldQuaternion(Tr()),ko=(i,e)=>Ep(i).sub(Ep(e)),Rp=["Index","Middle","Ring","Little"];function Ip(i,e){let t=i("Hand"),n=i("LowerArm"),s=Rp.map(d=>i(d+"Proximal")).filter(Boolean);if(s.length<2)return null;let r=ko(s[0],s.at(-1)).normalize(),o=s.reduce((d,x)=>d.add(ko(x,t)),Cp()).normalize(),a=r.clone().cross(o).multiplyScalar(e);if(a.lengthSq()<1e-6)return null;a.normalize(),r.crossVectors(o,a).multiplyScalar(e);let c=Ki(t),l=Ki(n),h=ko(t,n).normalize(),f=[],u=[[.75,.56,.43],[.59,.36,-.73],[.16,-.19,-1]];for(let[d,x]of[...Rp,"Thumb"].entries()){let m=(d===4?["Metacarpal","Proximal","Distal"]:["Proximal","Intermediate","Distal"]).map(y=>i(x+y)),p=Tr();for(let[y,M]of m.entries()){if(!M)break;let _=m[y+1]||M.children.find(L=>L.position.lengthSq()>1e-9),T=_?ko(_,M):ko(M,m[y-1]||t);if(T.lengthSq()<1e-10)break;let b=We.degToRad([87,180,243][y]+d*1.6),[A,R,v]=d===4?u[y]:[Math.cos(b),Math.sin(b),(d-1.5)*(y===0?.09:.03)],S=o.clone().multiplyScalar(A).addScaledVector(a,R).addScaledVector(r,v).normalize(),C=Tr().setFromUnitVectors(T.normalize(),S.applyQuaternion(p.clone().invert())),F=Ki(M.parent).invert().multiply(C).multiply(Ki(M)).normalize(),B=M.quaternion.clone();if(d<4&&y===0&&_&&T.dot(a)>.15){let L=T.clone().addScaledVector(a,.12-T.dot(a)).normalize(),V=Tr().setFromUnitVectors(T,L);B.copy(Ki(M.parent).invert().multiply(V).multiply(Ki(M))).normalize()}f.push({o:M,open:B,closed:F,thumb:d===4}),p.multiply(C)}}return(d,x,g,m)=>{Math.abs(g.x)===1&&g.y===0&&g.z===0&&(g.z-=We.smoothstep(Math.abs(x.x),.18,.96));let p=Ti(o,a,x,g),y=Tr().setFromUnitVectors(x,d).multiply(p).multiply(Tr().setFromUnitVectors(h,o)).multiply(l);n.quaternion.copy(Ki(n.parent).invert().multiply(y)),t.quaternion.copy(Ki(t.parent).invert().multiply(p).multiply(c));let M=We.clamp(m/1.1,0,1);for(let _ of f)_.o.quaternion.copy(_.open).slerp(_.closed,_.thumb?M*M:M)}}var Ut=(...i)=>new P(...i),Xc=()=>new Xe,Yt=i=>i.getWorldPosition(Ut()),fu=i=>i.getWorldQuaternion(Xc()),uu=i=>Xc().setFromEuler(new xt(...Array.isArray(i)?i:[i||0,0,0])),Wc=(i,e)=>i.quaternion.copy(fu(i.parent).invert().multiply(e));function Pp(i,e){let t=i.scene,n=[],s={};t.traverse(R=>{let v=i.parser.associations.get(R)?.nodes;v!=null&&(n[v]=R),R.isSkinnedMesh&&(R.frustumCulled=!1)});for(let[R,v]of Object.entries(e)){if(!n[v])throw Error("missing joint "+R);s[R]=n[v]}let{hips:r,spine:o,head:a,chest:c}=s,l=Yt(s.rightUpperLeg).sub(Yt(s.leftUpperLeg)),h=Yt(r).y-(Yt(s.leftFoot).y+Yt(s.rightFoot).y)/2;if(!(h>1e-5&&Yt(a).y>Yt(r).y&&Math.hypot(l.x,l.z)>1e-6))throw Error("expected an upright humanoid");t.rotateY(Math.atan2(l.z,l.x)),t.scale.multiplyScalar(.803/h),t.updateMatrixWorld(!0);let f=yp(t,s),{broad:u,footOffset:d}=f,x=Sp(i,n,s),g=bp(i,s),m=Tp(i,n,s),p=Ap(i,s);wp(i,s);let y=new Map(Object.values(s).map(R=>[R,fu(R)])),M=new Map(Object.values(s).map(R=>[R,R.quaternion.clone()])),_=(R,v,S)=>{let C=Yt(v).sub(Yt(R)),F=Yt(S).sub(Yt(v)),B=C.length(),L=F.length();if(!(B>.015&&L>.015&&B+L<2))throw Error("invalid limb");return C.normalize(),F.normalize(),(V,O,z)=>{let[N,k]=Bo(B,L,Yt(R),Ut(...V),O,z);return Wc(R,Xc().setFromUnitVectors(C,N.normalize()).multiply(y.get(R))),Wc(v,Xc().setFromUnitVectors(F,k.normalize()).multiply(y.get(v))),k}},T=["left","right"].map((R,v)=>{let S=H=>s[R+H],C=v?1:-1,F=S("UpperLeg"),B=S("UpperArm"),L=S("Foot"),V=_(F,S("LowerLeg"),L),O=S("LowerArm"),z=S("Hand"),N=_(B,O,z),k=Ip(S,C),K=Yt(B).distanceTo(Yt(O))+Yt(O).distanceTo(Yt(z));return H=>{let ee=Ut(...H.feet[v]),ue=H.knees?.[v]?Ut(...H.knees[v]):Yt(F).add(Ut(C*.12,0,-1));ee.x+=C*d,ue.x+=C*d,V(ee.toArray(),ue,Ut(0,0,-1)),Wc(L,uu(H.shoes?.[v]).multiply(y.get(L)));let G=Yt(B),q=H.wrists[v],re=H.elbows?.[v]?Ut(...H.elbows[v]):G.clone().add(Ut(C*.2,-.3,.5)),j=H.palms?.[v]?Ut(...H.palms[v]):Ut(-C,0,0);if(H.punch){let X=H.punch[v],Y=We.smoothstep(X,.27,.97),ve=.075+(H.chair?.19:.075)*X,pe=.46+(.991-.46)*X;if(q=G.clone().addScaledVector(Ut(-C*ve,.105-.075*X,-1).normalize(),K*pe).toArray(),re=G.clone().add(Ut(C*(.23+.35*X),-1,.04)),j.set(-C*(1-Y),-Y,0),u){let me=Ut(C*(.46-.14*X),-.72+.43*X,-1).normalize(),D=G.clone().addScaledVector(me,K*(.69+.3*X));q=Ut(...q).lerp(D,u).toArray()}}else if(u){let X=Ut(...H.hip).add(Ut(C*.109,.363,0)),Y=Ut(...q).sub(X).multiplyScalar(K/.433);Y.x=C*Math.max(.12*K,1.12*C*Y.x),Y.y=Math.min(Y.y,.08*K),q=Ut(...q).lerp(G.clone().add(Y),u).toArray(),re.lerp(G.clone().add(Ut(C*.35,-.75,.23)),u)}let fe=N(q,re,Ut(0,-1,0));if(k){let X=H.hands?.[v]?Ut(...H.hands[v]).normalize():fe;k(fe,X,j,H.curl?.[v]??H.curl??.14)}}});function b(R,v){if(!R)return;let S=fu(R.parent),C=S.clone().invert().multiply(uu(v)).multiply(S);R.quaternion.copy(C.multiply(M.get(R)))}function A(R){r.position.copy(r.parent.worldToLocal(Ut(...R.hip))),Wc(r,uu(R.rot).multiply(y.get(r))),b(o,R.spine),b(c,R.chest),b(a,R.head);for(let v of T)v(R);x?.(),g?.(R),p?.(),m?.()}return A.fit=f,A}import{resolve3D as V1}from"../characters.js";var mt=(...i)=>new P(...i),qc=new Vt({color:16182271,roughness:.51}),H1=new Vt({color:6639761});function Ar(i,e,t,n,s,r){let o=new Tt(e,t);return o.position.set(n,s,r),i.add(o),o}function G1(i){for(let t of[-1,1]){let n=new or([mt(.082*t,.134,.004),mt(.114*t,.182,.014),mt(.095*t,.232,.035),mt(.111*t,.272,.035)]);for(let s=0;s<9;s++){let r=n.getPoint(s/9),o=n.getPoint((s+1)/9),a=h=>.029*Math.pow(1-h/9,.77),c=r.clone().lerp(o,.5);Ar(i,new Vn(a(s+1)*.91,a(s),r.distanceTo(o)+.0015,12),qc,...c.toArray()).quaternion.setFromUnitVectors(mt(0,1,0),o.sub(r).normalize())}}let e=new Lt;i.add(e),e.position.set(-.092,.104,-.073),e.rotation.y=.64;for(let t=0;t<6;t++){let n=t*Math.PI/3;Ar(e,new vo(.011,.0026,6,20),H1,.012*Math.cos(n),.012*Math.sin(n),0)}Ar(e,new _o(.009),qc,0,0,-.003)}function Lp(i,e){let t=_=>i.getObjectByName("J_Bip_"+_),n=t("C_Neck"),s=n.position.z,r=t("C_Hips"),o=t("C_Head"),a=t("C_Chest"),{hair:c,shoes:l}=V1(e);c.horns&&G1(o);let h=r.position.clone(),f=_=>_.getWorldPosition(mt()),u=[-1,1].map(_=>{let T=_===1?"R_":"L_",b=z=>t(T+z),A=b("UpperLeg"),R=b("LowerLeg"),v=b("Foot"),S=b("UpperArm"),C=b("LowerArm"),F=b("Hand");du(v,_,l);let B=f(v),L=new Tt(new xs(.29,.45),new _n({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(.22,.15,.36,.31*(1.-smoothstep(.05,.5,length(v))));}"}));L.rotation.x=-Math.PI/2,i.add(L);let V=[R,v,C,F].map(z=>z.position.clone().normalize()),O=["Index","Middle","Ring","Little"].flatMap(z=>[1,2,3].map(N=>b(z+N)));return{s:_,thigh:A,shin:R,foot:v,upper:S,fore:C,hand:F,ankle:B,rest:V,fingers:O,shadow:L}});function d(_,T,b){let A=b.applyQuaternion(_.parent.getWorldQuaternion(new Xe).invert()).normalize();_.quaternion.setFromUnitVectors(T,A)}let x=t("C_Spine"),g=_=>new Xe().setFromEuler(new xt(...Array.isArray(_)?_:[_||0,0,0])),m=u.map(_=>_.upper.position.clone()),p=(_,T)=>_.quaternion.copy(_.parent.getWorldQuaternion(new Xe).invert()).multiply(T);function y(_,T,b,A,R,v){let S=f(_),C=mt(...A),F=C.clone().sub(S),B=T.position.length(),L=b.position.length(),V=We.clamp(F.length(),Math.abs(B-L)+1e-5,B+L-1e-5);F.normalize();let O=R.clone().sub(S);O.addScaledVector(F,-O.dot(F)),O.lengthSq()<1e-6&&O.crossVectors(F,Math.abs(F.x)<.9?mt(1,0,0):mt(0,0,1));let z=(B*B-L*L+V*V)/(2*V),N=F.clone().multiplyScalar(z).addScaledVector(O.normalize(),Math.sqrt(Math.max(0,B*B-z*z))),k=F.multiplyScalar(V).sub(N);return d(_,v[0],N),d(T,v[1],k.clone()),k.normalize()}function M(_){n.position.z=s+(_.neckShift||0),r.position.fromArray(_.hip),r.quaternion.copy(g(_.rot)),x.quaternion.copy(g(_.spine)),a.quaternion.copy(g(_.chest)),o.quaternion.copy(g(_.head));for(let[T,b]of u.entries()){let{s:A,upper:R,fore:v,hand:S,thigh:C,shin:F,foot:B,shadow:L,rest:V,fingers:O}=b;R.position.copy(m[T]),_.shoulders&&R.position.add(mt(..._.shoulders[T]));let z=_.knees?.[T]?mt(..._.knees[T]):f(C).add(mt(A*.12,0,-1).applyQuaternion(r.quaternion));y(C,F,B,_.feet[T],z,V),p(B,g(_.shoes?.[T])),L.visible=!_.mat&&_.feet[T][1]<.22,L.position.set(_.feet[T][0],.002,_.feet[T][2]-.04);let N=_.elbows?.[T]?mt(..._.elbows[T]):f(R).add(mt(A*.2,-.3,.5).applyQuaternion(r.quaternion)),k=y(R,v,S,_.wrists[T],N,V.slice(2)),K=(_.hands?.[T]?mt(..._.hands[T]):k.clone()).normalize().multiplyScalar(A),H=(_.palms?.[T]?mt(..._.palms[T]):mt(-A,0,0)).negate(),ee=mt().crossVectors(K,H);ee.lengthSq()<1e-4&&ee.crossVectors(K,Math.abs(K.y)<.9?mt(0,1,0):mt(0,0,1)),ee.normalize(),H.crossVectors(ee,K);let ue=new Xe().setFromRotationMatrix(new Be().makeBasis(K,H,ee)),G=k.clone().multiplyScalar(A),re=new Xe().setFromUnitVectors(K,G).multiply(ue).multiply(new Xe().setFromUnitVectors(V[3],mt(A,0,0)));v.quaternion.slerp(v.parent.getWorldQuaternion(new Xe).invert().multiply(re),.55),p(S,ue);for(let j of O)j.rotation.z=-A*(_.curl?.[T]??_.curl??.18)}}return function(T,b){if(typeof T=="object")return M(T);n.position.z=s,x.rotation.set(0,0,0),u.forEach((v,S)=>{v.upper.position.copy(m[S]),v.shadow.visible=!0});let A=T===0?b:0,R=T===2?b:0;r.position.copy(h),r.position.y+=-(T===0?.012:.003)-.276*A+.055*R,r.position.z+=.019+.209*A-.019*R,r.rotation.set(-.46*A,0,0),a.rotation.set(-.06*A,0,0),o.rotation.set(.31*A,0,0);for(let{s:v,thigh:S,shin:C,foot:F,upper:B,fore:L,hand:V,ankle:O,rest:z,fingers:N,shadow:k}of u){let K=f(S),H=O.clone().add(mt(v*(T===0?.105:.052),.055*R,-.019*R));k.position.set(H.x,.002,H.z-.04-.045*R);let ee=H.clone().sub(K),ue=ee.length();ee.normalize();let G=C.position.length(),q=F.position.length(),re=(G*G-q*q+ue*ue)/(2*ue),j=mt(v*(T===0?.25:.06),0,-1);j.addScaledVector(ee,-j.dot(ee)).normalize();let fe=K.clone().addScaledVector(ee,re).addScaledVector(j,Math.sqrt(Math.max(0,G*G-re*re)));d(S,z[0],fe.clone().sub(K)),d(C,z[1],H.sub(fe)),F.quaternion.copy(C.getWorldQuaternion(new Xe).invert()).multiply(new Xe().setFromEuler(new xt(-.36*R,-v*.09,0)));let X=.1+.21*R,Y=.27,ve=.16;if(T===0&&(X=.16+1.25*b,Y=.33+1.23*b),T===1&&(X=.034,Y=.25+2.04*b),T===3)d(B,z[2],mt(v*.86,-.52,.43*b-.28)),d(L,z[3],mt(v*.16,.88,-.58+.66*b));else if(T===4){let pe=.16+1.34*b;d(B,z[2],mt(v*Math.sin(pe),-Math.cos(pe),-.16)),d(L,z[3],mt(v*Math.sin(pe),-Math.cos(pe),-.35))}else d(B,z[2],mt(v*ve,-Math.cos(X),-Math.sin(X))),d(L,z[3],mt(v*(T===1?.07:.05),-Math.cos(Y),-Math.sin(Y)));V.rotation.set(0,0,0);for(let pe of N)pe.rotation.z=-v*(T===1?.92:.2)}}}function du(i,e,t){let n=new Vt({color:t.accent}),s=new Vt({color:t.trim}),r=new Vt({color:3286863});function o(a,c){let l=[],h=[];for(let d=0;d<a.length;d++){let[x,g,m,p]=a[d];for(let y=0;y<32;y++){let M=y*2*Math.PI/32;l.push(g*Math.sign(Math.sin(M))*Math.abs(Math.sin(M))**.84*(1-.08*Math.cos(M)),x,m+p*Math.sign(Math.cos(M))*Math.abs(Math.cos(M))**.8);let _=d*32+y,T=d*32+(y+1)%32;d&&h.push(_-32,T-32,_,T-32,T,_)}}let u=new It;return u.setAttribute("position",new ot(l,3)),u.setIndex(h),u.computeVertexNormals(),Ar(i,u,c,0,-.137,0)}o([[.002,0,-.04,0],[.002,.045,-.04,.118],[.01,.049,-.04,.122],[.017,.049,-.04,.122]],r),o([[.013,.049,-.04,.122],[.023,.052,-.04,.121],[.036,.05,-.04,.12]],qc),o([[.035,.05,-.04,.121],[.04,.05,-.04,.121],[.042,.048,-.04,.12]],s),o([[.041,.049,-.04,.12],[.06,.047,-.04,.116],[.074,.046,-.03,.102],[.081,.044,-.012,.084],[.103,.041,0,.067],[.125,.038,.009,.054],[.133,.032,.009,.049],[.13,.001,.009,.001]],qc),o([[.11,.041,.005,.061],[.117,.042,.005,.06],[.126,.041,.009,.055],[.132,.038,.009,.05]],n);for(let a=0;a<4;a++){let c=Ar(i,new go(.0027,.045,4,8),s,0,-.057+a*.0075,-.11+.016*a);c.rotation.z=1.57}for(let a=0;a<2;a++){let c=Ar(i,new En(.006,.044,.012),n,.045*e,-.071,-.025+a*.022);c.rotation.x=.7}}import{resolve3D as Tv}from"../characters.js";var{cos:Wn,sin:Ji,asin:Dp,sqrt:Up,max:Ii,min:Np}=Math,W1=["5159","0662","1182","0630","0463","3501","9999"];function Fp(i,e){if(i.wall<0)if(e==="2941"){for(let n of i.shoulders)n[2]-=.035;for(let n of i.wrists)n[1]-=.095;for(let n of i.elbows)n[1]-=.06}else{i.wall=e==="0659"?-.552:e==="3120"?-.364:-.407;for(let n of i.wrists)n[2]=i.wall+.023;if(e==="0659"){let n=Ii(0,.54+i.hip[2]+.343*Ji(i.rot)+.046*Wn(i.rot)-.381);i.shoulders=[[0,0,-n],[0,0,-n]]}}if(!i.mat)return;let t=W1.indexOf(e);if(t>=0){let n=e==="1182",s=t<4,r=i.feet.map(h=>e==="0630"?Ii(0,Np(1,(h[1]-.191)/.046)):0),o=e==="9999"?.268-(i.hip[1]+.365*Wn(i.rot)):0,a=s?.419-.182*Ii(0,(.463-i.hip[1]-.365*Wn(i.rot))/.218):.253,c=Dp((a-(n?.067:.158))/(n?.755:1.147));i.rot=c-Math.PI/2,i.hip[1]=a-.343*Ji(c)-.046*Wn(c)-o;let l=Ii(...r);if(l){let h=.139*Ji(Math.PI*l)+.096*l;i.hip[1]+=h,i.hip[2]+=.37*h;let f=-Math.acos((a-i.hip[1])/Math.hypot(.343,.046))-Math.atan2(.046,.343);i.head+=.8*(i.rot-f),i.rot=f}for(let h=0;h<2;h++){let f=i.feet[h],u=i.wrists[h];if(n){let d=i.hip[1]-.042*Ji(c)+.019*Wn(c);f[2]=.042*Wn(c)+.019*Ji(c)+Up(.412**2-(d-.063)**2)+.319,f[1]=.208}else f[1]-=.033,e==="9999"&&(f[2]+=o*2.04),f[2]+=.8*Wn(c)-.818*Wn(Dp((.463-.191)/1.147))-(s?0:.025);if(r[h]){let d=i.hip[1]-.042*Wn(i.rot)-.019*Ji(i.rot),x=i.hip[2]-.042*Ji(i.rot)+.019*Wn(i.rot),g=.397+1.95*l,m=[f[0],d-.411*Ji(g),x+.411*Wn(g)];i.knees[h]=m,f[2]=m[2]+Up(Ii(.001,.349**2-(f[1]-m[1])**2))}u[1]=.035,s||(u[2]=-.51,i.elbows[h]=[u[0],.036,-.336])}return}if(e==="1241"||e==="4580"){i.hip[1]=.414;for(let n=0;n<2;n++){let s=i.feet[n],r=i.wrists[n],o=1-Np(1,Ii(0,(s[1]-.035)/.31));s[2]+=(e==="4580"?.146:.128)*o,s[1]+=.046*o,r[1]+=.008}}else if(i.matYaw){i.hip[1]+=.035;for(let n of i.feet)n[1]+=.014;e==="0133"&&i.feet.forEach(n=>{n[1]+=.013,n[2]-=.077,n[0]+=Math.sign(n[0])*.041})}else if(i.towel)i.hip[1]+=.043,i.feet.forEach(n=>n[1]=.081);else{i.hip[1]+=.035;for(let n of i.feet)n[1]>.11?n[1]-=e==="6002"?.013:.0415:i.rot<0&&(n[1]=Ii(n[1],.078));for(let n of i.wrists)n[1]=Ii(n[1],.035)}}function Op(i,e,t){let{nodes:n,rest:s,scale:r}=i,o=n[353],a=o.geometry.attributes.position,c=[],l=s[e].p;for(let f=0;f<a.count;f++)a.getY(f)>.084||a.getX(f)*t>=0||c.push(-r*a.getX(f)-l.x,r*a.getY(f)-l.y,-r*a.getZ(f)-l.z);let h=l.clone();return f=>{h.set(0,-1,0).applyQuaternion(f.clone().invert());let u=0;for(let d=0;d<c.length;d+=3)u=Ii(u,c[d]*h.x+c[d+1]*h.y+c[d+2]*h.z);return u+5e-4}}function Bp({nodes:i,rest:e}){let t=(...a)=>new P(...a),n=()=>new Xe,s=a=>e[a].p,r=a=>e[a].q,o=[];for(let a of[95,116]){let c=a===95?1:-1,l=s(a+8).clone().sub(s(a+7)).normalize(),h=l.clone().cross(s(a+4).clone().sub(s(a+13))).normalize().multiplyScalar(c),f=h.clone().cross(l).normalize().multiplyScalar(c),u=(x,g,m)=>t().addScaledVector(f,x).addScaledVector(l,g).addScaledVector(h,m).normalize(),d=[[[71,158,214],[76,157,214],[75,157,218],[76,166,223]],[[3,11,18],[3,12,19],[4,14,22],[5,17,25]],[[3,10,15],[4,12,17],[5,14,21],[7,18,27]]];for(let x=0;x<5;x++){let g=a+1+x*3;for(let m=0;m<3;m++)o.push({bone:i[g+m],poses:[]});d.forEach((m,p)=>{let y=r(a);for(let M=0;M<3;M++){let _=g+M,T=t(0,1,0).applyQuaternion(r(_)),b;if(x===0)b=u(...[[[.58,.42,1.29],[-.76,.83,.72],[-1.25,.53,-.11]],[[.6,1.14,.69],[.04,1.29,.46],[-.17,1.13,.14]],[[.58,1.14,.69],[.02,1.29,.46],[-.25,1.26,.2]]][p][M]);else{let S=We.degToRad(m[x-1][M]),C=(p===0?M===0?[-.06,-.023,.061,-.11]:[-.06,-.023,.045,.089]:[.085,0,-.048,-.145])[x-1];b=u(C,Math.cos(S),Math.sin(S))}let A=n().setFromUnitVectors(T,b);p===0&&M===0&&x>=3&&A.premultiply(n().setFromAxisAngle(b,c*(x===3?-.12:-.18)));let R=A.multiply(r(_)),v=y.clone().invert().multiply(R).normalize();o[o.length-3+M].poses.push(v),y=R}})}}return a=>{for(let[c,l]of o.entries())l.bone.quaternion.copy(l.poses[2]).slerp(l.poses[0],a[c<15?0:1])}}var zp=[193,200,209,219,227,237,248,257,268,279,288,299,309,317,327,336],X1=[[[0,6.21,8.93],[0,5,13.33],[0,4.43,16.1],[0,2.75,23.7],[0,1.3,29.15],[0,-3.3,31.6],[0,-8.36,31.73]],[[4.98,7.25,8],[5.69,5.84,11.93],[6.05,4.89,13.89],[6.41,4.23,15.83],[6.77,3.9,20.1],[7.12,3.05,24.5],[7.6,1.2,29.6],[8.25,-3.18,31.55],[8.8,-6.72,31.5]],[[9.09,6.05,5.36],[9.72,5.13,7.28],[10.34,4.52,9.2],[10.96,3.87,11.11],[11.45,3,13.1],[11.96,1.95,15.6],[12.35,-2.1,18.3],[12.62,-8.94,23.5],[12.95,-9.4,25.5],[12.8,-11.65,27.8]],[[11.64,4.55,1.5],[12.4,3.61,3.31],[13.93,1.35,6.9],[14.69,-.3,8.67],[15.25,-2.4,10.75],[15.62,-4.9,13.15],[16,-8.1,15.55],[16.34,-11.7,17.62]]],{sin:Zt,cos:Er,atan2:Yc,max:Kt,min:Ds,PI:Rr}=Math,Ke=We.smoothstep,Us=(...i)=>new P(...i),$i=()=>new Xe,kp=$i().setFromAxisAngle(Us(0,1,0),Rr),Vp=(i,e)=>Yc(e.z-i.z,i.y-e.y),q1=[0,.23,.78,1,.8,.5,0,0],Y1=[0,21,23,22,22,18,13,5],pu=1.527;function Hp(i){let{nodes:e,rest:t,pos:n,scale:s}=i,r=s/100,o=L=>e[L].getWorldQuaternion($i()).multiply(t[L].q.clone().invert()).normalize(),a=L=>t[L].p.clone().sub(t[6].p).applyQuaternion(kp).multiplyScalar(1/r),c=zp.slice(0,-1).map((L,V)=>{let O=V>7?-1:1,z=Ds(V,15-V),N=zp[V+1]-L,k=Array.from({length:N},(ee,ue)=>a(L+ue)),K=X1[z]?.map(([ee,ue,G])=>Us(ee*O,ue,G)),H=k.map((ee,ue)=>Vp(k[Ds(ue,N-2)],k[Ds(ue+1,N-1)]));return{start:L,side:O,idx:z,count:N,restPoints:k,folded:K,angles:H,points:k.map(ee=>ee.clone())}}),l=Us(0,1,0),h=new xt,f=$i(),u=$i(),d=Us(),x=$i(),g=$i(),m=Us(),p=$i(),y=Us();function M(L){e[L].parent.getWorldPosition(d),e[L].parent.getWorldQuaternion(x).normalize()}function _(L,V,O){let z=e[L];g.copy(x).invert(),z.position.subVectors(V,d).multiplyScalar(1/s).applyQuaternion(g),x.copy(O).multiply(t[L].q).normalize(),z.quaternion.multiplyQuaternions(g,x).normalize(),d.copy(V)}function T(L,V,O){L.y<O&&(L.y=O),V.wall>0&&(L.z=Ds(L.z,V.wall+.028))}let b=(L,V,O)=>{let z=n(L),N=n(L+1),k=n(L+2),K=N.clone().sub(z).normalize(),H=k.sub(N).normalize(),ee=K.dot(H);K.applyQuaternion(O);let ue=Yc(K.z,-K.y)*Ke(1-K.x*K.x,.025,.21);return{flex:We.clamp(ue,-1.5,2.36),spread:Kt(0,V*K.x-.042),extended:Ke(ee,.14,.987)}},A;function R(L,V){A||(A=[337,353,357].map(O=>{let z=e[O].geometry.attributes.position,N=[];for(let k=0;k<z.count;k++){let K=z.getX(k),H=z.getY(k),ee=z.getZ(k);if(H<.666||H>.735||ee<-.04||Math.abs(K)>.148)continue;let ue=(1-Ke(H,.68,.733))*Ke(ee,-.036,.026);ue>0&&N.push([k,K,H,ee,ue*Ke(K,-.049,.02),ue*Ke(-K,-.049,.02)])}return{a:z,entries:N}}));for(let{a:O,entries:z}of A){for(let[N,k,K,H,ee,ue]of z){let G=Kt(L*ee,V*ue);O.setXYZ(N,k,K+G*.052,H-G*.026)}if(z.length){let N=z[0][0],k=z[z.length-1][0];O.clearUpdateRanges(),O.addUpdateRange(N*3,(k-N+1)*3),O.needsUpdate=!0}}}let v=!1;function S(L,V,O,z){let N=n(6),k=o(6),K=k.clone().multiply(kp),H=K.clone().invert(),ee=b(183,1,H),ue=b(188,-1,H);if(z==="0630"||v){let Le=z==="0630"?Ke(ee.flex,1.695,2.37):0,be=z==="0630"?Ke(ue.flex,1.695,2.37):0;(Le||be||v)&&R(Le,be),v=!!(Le||be)}let G=Kt(ee.flex,ue.flex,0),q=Kt(ee.extended,ue.extended),re=ee.extended-ue.extended,j=Us(0,1,0).applyQuaternion(k),fe=L.mat?1:0,X=fe*Ke(Math.abs(j.x),.62,.97),Y=fe*Ke(j.z,.44,.89),ve=fe?.36*Ke(-j.z,.865,.99):Kt(0,-j.z)*Ke(j.y,.16,.62),pe=Ke(Kt(ee.spread,ue.spread),.32,.78),me=Kt(Y,X),D=Y*Ke(-j.y,.1,.48);for(let Le of c){let{start:be,side:he,idx:$,count:Ee,restPoints:Se,folded:I,points:w,angles:W}=Le,ne=he>0?ee:ue,oe=Kt(O?pu:0,$===0?G:ne.flex),te=Kt(0,oe-pu),we=Ke(oe,.035,pu),xe=O?0:ne.spread,le=O?0:Kt(0,-ne.flex),Ve=$===0?q*1.35:$===1?ne.extended*7.45:$===2?ne.extended*2.65:0,_e=Zt(V*2-be*.01),ge=Ke(oe,.36,1.24),Ce=Ke(oe,1.05,1.66),Ae=Ke(xe,.39,.73)*Ke(oe,.29,1.21),de=q1[$];for(let De=0;De<Ee;De++){let Ne=De/(Ee-1),ze=Ke(Ne,0,.92),U=Ke(Ne,.53,.96),se=w[De].copy(Se[De]);if(I){let Q=y.copy(I[De]);Q.y+=U*Ve,Q.z+=U*.2*Ve,$===0&&(Q.x-=re*1.2*U),se.lerp(Q,we);let ce=Zt(Rr*we)*ze;if(se.z+=ce*($<2?4:2),se.y+=ce*1.7,te>0){let Me=te*Ke(Ne,-.15,.49)*($===3?.65:1.1),Te=se.y+2.8,Ze=se.z+1.27;se.y=Er(Me)*Te+Zt(Me)*Ze-2.8,se.z=Er(Me)*Ze-Zt(Me)*Te-1.27}if(se.y+=Ce*($===3?.38:1.27)*Ke(Ne,-.15,.24),se.y+=te*13*Ke(Ne,-.24,.16)*(1-Ke(Ne,.24,.59)),$>0&&(se.x+=he*te*6*Ke(Ne,-.14,.1)*(1-ze)),($===2||$===3)&&(se.x+=he*Ce*.92*ze),z==="0630"){let Me=Ke(oe,1.72,2.33)*(1-Ke(Ne,.03,.44));se.y+=Me*4,se.z-=Me*2}$<=1&&(se.y-=pe*ze*($===0?6.2:3.8)*(1-ge),se.z+=pe*ze*($===0?1.9:3.8),se.y-=pe*ge*ze*($===0?5.4:1.7)),$>0&&(se.y+=xe*xe*ze*3,se.z+=xe*we*ze*($===3?8:3),se.z+=Ae*ze*($===2?1:$===3?-6:0),se.y+=Ae*ze*($===3?5:3))}else{let Q=le*Ke(Ne,0,.83)*($>=6?.88:.56),ce=$===4?.34*we:$===5?-.048*we:0,Me=ze*(ve*.85+(z==="0630"?.37:0)+Y*Ke(oe,.2,1.3)*.36),Te=Q-ce+.016*Ne*_e-Me,Ze=se.y+2.8,wt=se.z+1.27;se.y=Er(Te)*Ze-Zt(Te)*wt-2.8,se.z=Er(Te)*wt+Zt(Te)*Ze-1.27,se.x+=he*Ae*Ke(Ne,0,.59)*($===4?6:$===5?4:0),$>4&&(se.y+=me*Ke(Ne,.35,1)*10.5)}if(se.x+=he*xe*ze*Y1[$],Ae&&$>=2&&$<=5){let Q=Ae*($===2||$===5?.55:1);se.y+=Q*(4.9-1.4*ze),se.x+=he*Q*(3.5-2.6*ze)}if(D&&$<=3){let Q=$===0?Kt(0,-Kt(ee.flex,ue.flex)):le;se.z-=D*U*(4.9+Q*12)*($>=2?.38:1),se.y-=D*ze*1.6}if(me){let Q=me*ze;se.y-=Q*(de*7.9+($<2?9.3-3.9*ge:0))*(1-Ke(oe,1.04,1.7)*.7),se.z+=Q*(de*12*ge+($<2?2.7+3.9*ge:0)),se.x+=he*Q*de*1.9;let ce=Q*Ke(oe,-.3,.68);$<=2?(se.y-=ce*($===2?5.8:7.8*(1-Ke(oe,1.1,1.4)*ne.extended)),se.z+=ce*($===2?1.2:2.1)):$<6&&(se.z+=ce*($===3?1.8:$===4?7.6:9.6),se.y-=ce*($===3?5.6:$===4?3:1.2))}}M(be);for(let De=0;De<Ee;De++){let Ne=De/(Ee-1),ze=w[Kt(0,De-1)],U=w[Ds(Ee-1,De+1)],se=he*Ke(Ne,.05,.85)*xe*.46,Q=We.euclideanModulo(W[De]-Vp(ze,U)+Rr,2*Rr)-Rr;f.setFromEuler(h.set(-Q,0,-se,"YXZ")),u.multiplyQuaternions(k,f),m.copy(w[De]).multiplyScalar(r).applyQuaternion(K).add(N),T(m,L,L.mat?-.017:.014),_(be+De,m,u)}}}let C=[[133,18,0],[151,16,1],[167,16,-1],[55,19,0],[74,16,1],[26,6,1],[32,6,-1],[38,17,0]],F=e.map(L=>L.position.clone().multiplyScalar(s)),B=$i();return(L,V,O,z=0)=>{let N=!!L.chair&&L.hip[1]<.7;S(L,z,N,V);let k=o(8),K=o(10),H=l.clone().applyQuaternion(k),ee=Ke(H.y,.15,.84),ue=L.mat?Ke(-H.z,.72,.99):0,G=L.mat?Ke(-H.z,.48,.78)*Kt(0,-Yc(H.z,H.y)-Rr/2):0,q=Yc(H.z,Kt(.16,H.y))*ee,re=h.setFromQuaternion(k,"YXZ").y,j=V==="8424"||V==="3531",fe=V==="8744",X=j?.95:fe?.26:.54,Y=(j?2:1)*z,ve=j?Er(z)*.047:fe?Zt(z)*.018:0;for(let[pe,me,D]of C){M(pe);for(let Le=0;Le<me;Le++){let be=pe+Le,he=Le/(me-1),$=p.copy(pe>=133?k:K),Ee=0,Se=0,I=0,w=.028;if(pe>=133){let W=Ke(he,.04,.55),ne=Ke(he,.26,1),oe=Y-1.35*he,te=W*X*(.026*Zt(oe-.28)+.013*Zt(2*oe));$.slerp(B,W*.89*ee),Ee=(W*(.066+.53*Kt(0,q)-.23*Ds(0,q))-.114*ne+te)*ee-ue*W*.39-G*Ke(he,.01,.41)*1.58-ue*ne*.19,Se=W*(ve*.56-.027*D-.04*D*ne+.012*Zt(z-1.9*he)),I=re*.18*W*ee,w=.022+.012*he}else if(pe===55||pe===74){let W=Ke(he,.015,.42),ne=Ke(he,.53,1),oe=z-1.45*he,te=j?.102*Er(oe-.44):.024*Zt(oe),we=X*(.043*Zt(Y-1.45*he-.65)+.029*Zt(2*Y-1.45*he));$.slerp(B,W*.86*ee),Ee=(W*(.19+.022*D+.08*q-.84*Ds(0,q)+we)-.172*ne)*ee-ue*W*.28-G*Ke(he,.34,.76)*1.7,Se=(W*(.142+.038*D+te)+.056*ne*Zt(oe-.6))*ee,I=W*(-.043*D+re*.27)*ee,w=.054}else if(pe===38){let W=fe?0:V==="8423"?1:.32+Kt(0,re)*.94*ee,ne=Ke(he,.13,.61),oe=Ke(he,.31,.74);$.slerp(k,oe*.55),Ee=ne*(-.13-.155*W+.024*Zt(Y-he))+.095*(ne-oe)*W,Se=oe*(.071+.125*W+.024*Zt(2*Y-he)),I=oe*(.236+.262*W-.18*Kt(0,q))}else Ee=he*(.012*Zt(2*Y-1.1*he)-.024*q),Se=he*(.013*D+.016*Zt(z-.5*he));$.premultiply(f.setFromEuler(h.set(-Ee,I,-Se,"YXZ"))),m.copy(F[be]).applyQuaternion(x).add(d),T(m,L,w),_(be,m,$)}}}}import{movements as Z1}from"../movements.js";var Gp=["quad","ham","glutes","calf","hip","biceps","triceps","shoulder","rear","cuff","lat","upper","serratus","abs","side","spine","chest","neck","jaw"],Xp=Object.fromEntries(Z1.map(i=>[i.id,i.areas]));Object.assign(Xp,{1:["biceps"],2:["calf"],3:["upper"],4:["shoulder"]});var Wp=`
uniform float strength,side,onMat;
uniform float regions[19];
varying vec3 anchor;
varying vec3 viewN;
float oval(vec3 v,vec3 center,vec3 r){
 return 1.-smoothstep(.7,1.15,length((v-center)/r));
}
`,K1=`
 vec3 v=vec3(abs(anchor.x),anchor.y,anchor.z);
 float a=0.;
 #ifdef FABRIC
 vec3 n=normalize(viewN)*(gl_FrontFacing?1.:-1.);
 float light=dot(n,normalize(vec3(-.32,.81,.47)));
 float glow=pow(1.-clamp(n.z,0.,1.),3.5)*smoothstep(.22,.84,light);
 outgoingLight*=mix(vec3(.76,.76,.84),vec3(1.045,1.045,1.06),smoothstep(-.24,.12,light));
 outgoingLight+=glow*.075*vec3(.98,1.,.83);
 #endif
 #ifdef BODY
 if(strength>0.){
 a=max(a,regions[0]*oval(v,vec3(.057,.45,.066),vec3(.075,.172,.105)));
 a=max(a,regions[1]*oval(v,vec3(.055,.45,-.053),vec3(.065,.159,.08)));
 a=max(a,regions[2]*oval(v,vec3(.064,.587,-.061),vec3(.088,.096,.084)));
 a=max(a,regions[3]*oval(v,vec3(.04,.2,-.012),vec3(.059,.102,.073)));
 a=max(a,regions[4]*oval(v,vec3(.108,.575,.017),vec3(.076,.092,.14)));
 a=max(a,regions[5]*oval(v,vec3(.137,.786,.025),vec3(.064,.055,.038)));
 a=max(a,regions[6]*oval(v,vec3(.138,.775,-.022),vec3(.069,.062,.046)));
 a=max(a,regions[7]*oval(v,vec3(.092,.835,.001),vec3(.053,.056,.06)));
 a=max(a,max(regions[8],regions[9])*oval(v,vec3(.079,.819,-.038),vec3(.066,.061,.048)));
 a=max(a,regions[10]*oval(v,vec3(.066,.746,-.048),vec3(.048,.08,.052)));
 a=max(a,regions[11]*oval(v,vec3(.047,.795,-.031),vec3(.076,.068,.05)));
 a=max(a,regions[12]*oval(v,vec3(.072,.738,.022),vec3(.038,.066,.073)));
 a=max(a,regions[13]*oval(v,vec3(.025,.686,.084),vec3(.066,.081,.072)));
 a=max(a,regions[14]*oval(v,vec3(.076,.685,.02),vec3(.046,.078,.099)));
 a=max(a,regions[15]*oval(v,vec3(.014,.731,-.04),vec3(.045,.135,.084)));
 a=max(a,regions[16]*oval(v,vec3(.041,.788,.06),vec3(.056,.061,.066)));
 a=max(a,regions[17]*oval(v,vec3(.012,.875,.022),vec3(.049,.036,.055)));
 }
 #endif
 #ifdef FACE
 a=regions[18]*oval(v,vec3(.056,.938,.052),vec3(.026,.025,.039));
 #endif
 if(side!=0.&&anchor.x*side>.003)a*=.22;
 outgoingLight=mix(outgoingLight,vec3(1.,.24,.11),a*.62*strength);
 #include <opaque_fragment>
`;function qp(i,e){let t={value:new Float32Array(Gp.length)},n={value:0};for(let[r,o]of i.nodes.entries()){if(!o?.isMesh)continue;let a=o.material,c=a.map;o.frustumCulled=!1,c&&(c.anisotropy=4);let l=o.material=new zt({map:c,side:Nt,alphaTest:.46,name:a.name});a.dispose();let h=r>349||r<340,f=r===337||r>=353,u=r===337||r===339||r>=350,d=r===354||r===356,x=(h?`#define FABRIC
`:"")+(f?`#define BODY
`:"")+(r===340?`#define FACE
`:"");l.customProgramCacheKey=()=>x+u+d,l.onBeforeCompile=g=>{Object.assign(g.uniforms,{regions:t,onMat:n,strength:e.strength,side:e.side}),g.vertexShader=Wp+g.vertexShader.replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
viewN=normalize(transformedNormal); anchor=position;`),u&&(g.vertexShader=g.vertexShader.replace("#include <project_vertex>",`
    vec4 world= modelMatrix*vec4(transformed,1.);
    if(onMat>.5) world.y=max(${d?".004":".002"},world.y);
    vec4 mvPosition=viewMatrix*world;
    gl_Position=projectionMatrix*mvPosition;
   `)),g.fragmentShader=x+Wp+g.fragmentShader.replace("#include <opaque_fragment>",K1)}}let s;return(r,o)=>{if(n.value=+!!r.mat,s!==o){s=o,t.value.fill(0);for(let a of Xp[o]||[]){let c=Gp.indexOf(a);c>=0&&(t.value[c]=1)}}}}import{sampleMotion as J1}from"../keyframes.js";var{sin:Kc,cos:Jc,PI:Yp,abs:mu,sqrt:$1,min:aw,max:Pi}=Math,ut=(...i)=>new P(...i),Pr=()=>new Xe,Jp=ut(1,0,0),$p=ut(0,1,0),Cr=ut(0,0,-1),pn=i=>Pr().setFromEuler(new xt(...Array.isArray(i)?i:[i||0,0,0])),Qp=We.clamp;function Zp(i,e){let t=i.clone().normalize(),n=t.clone().cross(e);return n.lengthSq()<1e-8&&n.crossVectors(t,mu(t.x)<.83?Jp:$p),n.normalize(),Pr().setFromRotationMatrix(new Be().makeBasis(t,n.clone().cross(t),n))}var Ir=(i,e,t,n)=>Zp(t,n).multiply(Zp(i,e).invert()),Zc=i=>[-1,1].map(i);function jp(i,e){let t={hip:[0,.94+(i===2?.055*e:0),0],feet:Zc(n=>[n*.104,.137+(i===2?.055*e:0),0]),shoes:Zc(n=>[i===2?-.36*e:0,-n*.09,0]),yaw:[0,.5,2.52,2.91,.15][i],width:i===4?.94:.72,curl:i===1?.95:.18};return t.elbows=Zc(n=>i===3?[n*.286,1.138,.092*e]:i===4?[n*(.109+.21*Kc(1.48*e)),1.3-.21*Jc(1.48*e),0]:[n*.15,1.085,-.02]),t.wrists=t.elbows.map(([n,s,r],o)=>i===3?[n,s+.205,r-.03]:i===4?[2*n-.109*(o?1:-1),2*s-1.3,r]:[n,s-.21*Jc(.2+(i===1?2.2*e:0)),r-.21*Kc(.2+(i===1?2.2*e:0))]),t}function Kp(i,e,t,n,s,r){let o=n.clone().sub(t),a=Qp(o.length(),mu(i-e)+1e-4,i+e-2e-5);o.lengthSq()<1e-9&&o.set(0,-1,0),o.normalize();let c=s.clone().sub(t);c.addScaledVector(o,-c.dot(o)),c.lengthSq()<1e-6&&c.copy(r).addScaledVector(o,-r.dot(o)),c.lengthSq()<1e-8&&c.crossVectors(o,mu(o.x)<.9?Jp:$p),c.normalize();let l=(i*i-e*e+a*a)/(2*a),h=o.clone().multiplyScalar(l).addScaledVector(c,$1(Pi(0,i*i-l*l)));return[h,o.multiplyScalar(a).sub(h),c]}var Q1=new Set(["8423","8424","8744"]);function em(i,e){let t=i.scene,n=1.485,s=[];if(t.rotation.y=Yp,t.scale.setScalar(n),t.updateMatrixWorld(!0),t.traverse(g=>{let m=i.parser.associations.get(g)?.nodes;m!=null&&(s[m]=g)}),s[6]?.name!=="Hips_03"||!s[335])throw Error("Missing Nahida joints");let r=g=>s[g].getWorldPosition(ut()),o=s.map(g=>({p:g.getWorldPosition(ut()),q:g.getWorldQuaternion(Pr()),local:g.quaternion.clone(),localP:g.position.clone(),localS:g.scale.clone()})),a=(g,m)=>o[g].p.clone().sub(o[m].p),c=(g,m)=>{let p=s[g];p.quaternion.copy(p.parent.getWorldQuaternion(Pr())).invert().multiply(m).multiply(o[g].q).normalize()},l=ut(),h={nodes:s,root:t,rest:o,set:c,pos:r,hip:l,scale:n},f=Bp(h),u=Hp(h),d=qp(h,e),x=Zc(g=>{let m=g<0?91:112,p=m+2,y=m+4,M=g<0?183:188,_=M+1,T=M+2,b=a(p,m),A=a(y,p),R=a(y+8,y+7),v=a(y+4,y+13),S=a(_,M),C=a(T,_),F=b.length(),B=A.length(),L=S.length(),V=C.length();function O(N,k,K,H){let ee=r(M),ue=Cr.clone().applyQuaternion(H),[G,q,re]=Kp(L,V,ee,N,k||ee.clone().add(ue),ue);return c(M,Ir(S,Cr,G,re)),c(_,Ir(C,Cr,q,re)),c(T,K),r(T)}function z(N,k,K,H,ee,ue){let G=r(m),q=ut(.24*g,-.5,.56).applyQuaternion(ee),[re,j,fe]=Kp(F,B,G,N,k||G.clone().add(q),q),X=fe.negate(),Y=K?.clone().normalize()||j.clone().normalize(),ve=ut().crossVectors(Y,H).multiplyScalar(g);ve.lengthSq()<1e-4&&ve.copy(X);let pe=Ir(R,v,Y,ve),me=Ir(b,Cr,re,X),D=Ir(A,Cr,j,ve),Le=Ir(A,Cr,j,X);c(m,me),c(p,Le.clone().slerp(D,.6)),c(p+1,Le.clone().slerp(D,.865)),c(y,pe);let be=r(y),he=be.clone().addScaledVector(Y,.062).addScaledVector(H,.019*ue);return{point:be,grip:he}}return{s:g,a:m,b:p,w:y,l:M,k:_,f:T,arm:z,leg:O,soleHeight:Op(h,T,g)}});return function(m,p,y,M,_){for(let q=6;q<336;q++){let re=s[q],j=o[q];re.quaternion.copy(j.local),re.position.copy(j.localP),re.scale.copy(j.localS)}let T=m.stool=!!(m.chair&&m.hip[1]<.7),b=!!m.mat,A=Q1.has(p),R=A?J1(p,y):null,v=2*Yp*y/(M||10),S=p==="8423",C=p==="8424",F=p==="8744",B=R?.side*(_?-1:1),L=R?.u||0;Fp(m,p);let V=ut(...m.hip),O=S?.38*L:C?-.065*L:F?.012+.023*L:0,z=C?-B*.24*L:0,N=T?Pr():pn(m.rot),k=A?pn([.94*O,.59*z,0]):(T?pn(m.rot):N.clone()).multiply(pn(m.spine)),K=A?pn([O,z,0]):k.clone().multiply(pn(m.chest)),H=A?pn([O*.65,z*.65,0]):K.clone(),ee=A?pn([O*.25-.022-.015*Kc(v)-(F?.052*L:0),z*.25,0]):H.clone().multiply(pn(m.head));if(l.copy(V),T?(l.y=.505,m.chair=[0,.367,-.059,0],m.closeup?(m.target=[0,1.075,.01],m.radius=.35,m.width=.36):(m.target=[0,.69,F?-.16:S?.022:-.035],m.radius=Pi(m.radius||0,.806),m.width=Pi(m.width||0,.82))):b?(m.radius=Pi(m.radius||0,.68),m.width=Pi(m.width||0,1.13)):(l.y-=.041,m.radius=Pi(m.radius||0,1.065)),m.hip=l.toArray(),t.position.subVectors(l,o[6].p),c(6,N),c(7,k),c(8,K),c(9,H),p==="4580"||p==="1241"){let q=r(7),re=r(91).sub(q),j=Math.asin((.42-q.y)/Math.hypot(re.y,re.z))-Math.atan2(re.y,-re.z),fe=pn(j);for(let X of[k,K,H,ee])X.premultiply(fe);c(7,k),c(8,K),c(9,H)}if(m.closeup&&p!=="5063"){let q=(1-Jc(v*2))*.5,re=p==="9201"?.0018+7e-4*q:p==="9202"?.0011:.0023*q,j=s[13];j.position.add(ut(0,-re,0).applyQuaternion(ee).applyQuaternion(j.parent.getWorldQuaternion(Pr()).invert()).multiplyScalar(1/n))}m.neckShift&&(s[9].position.z+=m.neckShift/n),c(10,ee);let ue=[],G=[];for(let[q,{s:re,a:j,l:fe,arm:X,leg:Y,soleHeight:ve}]of x.entries()){let pe=B===re?L:0,me=ut(...m.feet[q]),D=m.knees?.[q]&&ut(...m.knees[q]),Le=pn(m.shoes?.[q]);if(T){let ne=me.y-.137;if(me.set(re*.094,.0954+ne,me.z-.049),D=ut(re*.094,.44,-.85),F){let oe=pe*1.458;me.set(re*.094,.0954+.35*(1-Jc(oe)),-.394-.35*Kc(oe)),Le=pn([oe*.91*We.smoothstep(oe,0,.35),-re*.05,0])}}else b||(me.y-=.0415);["5481","10462","11650","3120","0417"].includes(p)?me.y=ve(Le):me.y<.19&&(me.y=Pi(me.y,ve(Le)));let be=Y(me,D,Le,N);if(m.feet[q]=be.toArray(),m.shoulders?.[q]){let ne=ut(...m.shoulders[q]).applyQuaternion(o[j-1].q.clone().invert()).multiplyScalar(1/n);s[j].position.add(ne)}let he=ut(...m.wrists[q]),$=m.elbows?.[q]&&ut(...m.elbows[q]),Ee=m.hands?.[q]&&ut(...m.hands[q]),Se=m.palms?.[q]?ut(...m.palms[q]).normalize():ut(-re,0,0),I=Qp((m.curl?.[q]??m.curl??.14)/1.03,0,1);if(C)c(j-1,K.clone().multiply(pn([0,-re*.2*pe,0]))),he=ut(re*(.075+.0255*pe),.2+.036*pe,-.092-.1469*pe).multiplyScalar(n).applyQuaternion(K).add(l),$=r(j).add(ut(re*.52,-1,0)),Se=ut(-re*(1-pe),-pe,0).normalize(),Ee=null;else if(S)he=r(j).add(ut(re*.003,(-.02+.0165*L)*n,-.2604*n)),$=r(j).add(ut(re*.45,-1,-.05)),Ee=null;else if(T&&(F||["5063","9201","9202","9203","11650","5481","10462","11095","8433"].includes(p)))he=ut(re*.137,.607,-.2),$=r(j).add(ut(re*.67,-.47,1)),Ee=ut(-re*.21,-.14,-1),Se=ut(-re*.13,-1,0).normalize();else if(!b){let ne=ut(re*.109,.363,.012).applyQuaternion(pn(m.rot)).add(V),oe=r(j).sub(ne);m.shoulders?.[q]&&oe.sub(ut(...m.shoulders[q])),!Number.isFinite(m.wall)&&!(m.chair&&!T)&&(he.add(oe),$?.add(oe))}if(["9102","3899","1459","4618","0333","9103","0406","0336","0426","5066"].includes(p)){let ne=p==="9103"?.364:["0426","5066"].includes(p)?.318:.3;he.x=re*Pi(ne,re*he.x),$&&($.x=re*Pi(ne-.016,re*$.x))}let{point:w,grip:W}=X(he,$,Ee,Se,K,I);m.wrists[q]=w.toArray(),ue.push(W),G.push(I)}m.grips=ue,f(G),u(m,p,y,v),d(m,p),t.updateMatrixWorld(!0)}}import{resolve3D as j1}from"../characters.js";function tm(i){let{top:e,bottom:t}=j1(i);return`
 float heat=0.;
 vec3 skin=vec3(.99,.627,.462);
 vec3 ink=vec3(.013,.014,.049),navy=vec3(.036,.031,.108);
 vec3 teal=vec3(.023,.73,.68),coral=vec3(.95,.071,.15);
 vec3 milk=vec3(.91,.88,1.),iris=vec3(.22,.145,.382);
 vec3 base=navy;
 if(y>1.373 || (x>.544&&y>1.2))return skin;
 if(y<.997){
   vec3 cloth=${t.cloth};
   base=cloth;
   float rail=x-.095-.041*smoothstep(.45,.87,y);
   if(rail>0.)base=mix(cloth,ink,.48);
   float stripe=y-.8-.97*(x-.105);
   if(x>.079&&stripe>0.&&stripe<.04)base=${t.stripe};
   if(x>.099&&stripe<-.009&&stripe>-.022)base=${t.edge};
   if(y>.94||y<.216)base=mix(cloth,ink,.44);
   if(y<.174)base=milk;
 }else{
   vec3 cloth=${e.cloth};
   vec3 line=${e.line};
   base=cloth;
   if(x>.239){
     base=${e.sleeve};
     if(x<.252)base=ink;
     if(x>.491)base=rest.x>0.?teal:ink;
     if(x>.499&&x<.506)base=rest.x>0.?milk:navy;
     if(rest.x<0.&&x>.502&&x<.53&&abs(z+.02)<.014&&y>1.30)base=teal;
   }else{
     float collar=y-1.318-.029*pow(min(1.,x/.059),2.)-.01*smoothstep(-.05,.03,z);
     if(x<.065&&collar>-.009)base=mix(ink,skin,smoothstep(-.001,.001,collar));
     float seam=.066+.088*(1.-smoothstep(1.213,1.36,y));
     if(x>seam&&x<.225)base=mix(cloth,ink,.44);
     if(y>1.226)base=mix(base,line,band(x-seam,.0033));
     if(y>1.256&&x>.16)base=mix(base,line,band(z+.012,.007));
     if(y<1.033)base=mix(cloth,ink,.53);
     if(y<1.213&&y>1.034){
       float edge=x-.077-.034*smoothstep(1.057,1.184,y);
       if(edge>0.)base=mix(cloth,ink,.55);
       base=mix(base,line,band(edge,.003));
     }
     if(rest.x<0.&&z<-.039){
       vec2 b=vec2(x-.05,y-1.258);
       float u=b.x-.52*b.y;
       if((b.y>-.002&&b.y<.022&&u>-.012&&u<.003)||
          (b.y<=.003&&b.y>-.023&&u>-.003+.09*b.y&&u<.014+.74*b.y))base=${e.badge};
     }
   }
 }
 `}import{resolve3D as ev}from"../characters.js";import{movements as tv}from"../movements.js";var nv={quad:"quad",glutes:"glute",ham:"ham",hip:"hip",calf:"calf",biceps:"biceps",triceps:"triceps",shoulder:"delt",rear:"cuff",lat:"lat",upper:"back",chest:"chest",side:"flank",abs:"core",spine:"spine",serratus:"serratus",cuff:"cuff"},iv=tv.filter(i=>i.extended).map(i=>{let e=i.areas.map(t=>nv[t]).reduce((t,n)=>"max("+t+","+n+")");return"else if(e=="+Number(i.id)+")heat="+e+";"}).join(`
`),Li={exercise:{value:0},strength:{value:1},side:{value:0}},sv=i=>`
uniform float strength;
uniform float side;
uniform int exercise;
varying vec3 rest;
varying vec3 orient;
float pad(vec3 p,vec3 center,vec3 radii){
 return 1.-smoothstep(.72,1.05,length((p-center)/radii));
}
float band(float d,float w){return 1.-smoothstep(w-.0012,w+.0012,abs(d));}
vec3 suit(){
 vec3 p=vec3(abs(rest.x),rest.y,rest.z);
 float x=p.x,y=p.y,z=p.z;
 ${i?tm(i):`
 vec3 milk=vec3(.855,.825,.987),ink=vec3(.089,.061,.183),iris=vec3(.32,.20,.60),lilac=vec3(.58,.45,.86);
 vec3 base=milk;
 float seamSide=abs(orient.x), heat=0.;
 if(x>.52||y>1.382)return vec3(1.,.68,.56);
 if(y<1.004){
  base=mix(ink,iris,0.17+.16*smoothstep(.1,.94,y));
  float rail=x-.047-.062*smoothstep(.42,.86,y);
  float cut=seamSide*smoothstep(-.01,.01,rail);
  base=mix(base,iris,cut);
  base=mix(base,lilac,band(rail-.005,.0022)*smoothstep(.2,.5,y)*(1.-smoothstep(.81,.9,y)));
  if(y>.94) base=mix(iris,ink,.54);
  if(y<.18)base=milk;
 }else if(x>.139){
  float seam=abs(z+.007);
  base=mix(milk,iris,smoothstep(.018,.02,seam)*smoothstep(1.279,1.32,y));
  if(x>.49)base=ink;
  if(x>.495 && x<.5)base=lilac;
 }else{
  float cut=abs(z+.026)-(.044+.025*smoothstep(1.1,1.29,y))+.046*smoothstep(1.25,1.35,y);
  base=mix(milk,iris,(1.-smoothstep(-.002,.002,cut))*smoothstep(.055,.102,x));
  if(y>1.34||y<1.039)base=iris;
  if(z<0.){
   // Continuous piping follows the front panels under the arms.
   float edge=.074+.011*smoothstep(1.05,1.19,y)-.018*smoothstep(1.22,1.34,y);
   float panel=smoothstep(.016,.052,-z)*smoothstep(1.034,1.055,y)*(1.-smoothstep(1.32,1.341,y));
   base=mix(base,mix(milk,iris,smoothstep(edge-.003,edge+.003,x)),panel);
   base=mix(base,lilac,panel*band(x-edge+.006,.0019));
   base=mix(base,iris,.33*band(x,.005));
   base=mix(base,ink,.63*band(x,.0016));
  }
  if(rest.x<0. && z<-.06){
   vec2 badge=vec2(x-.052,y-1.268);
   float radius=length(badge);
   if(abs(radius-.011-.003*cos(6.*atan(badge.y,badge.x)))<.003)base=ink;
  }
 }
 `}
 if(strength<=0.)return base;
 // Analytic masks in rest space. The skinning shader moves the markings with
 // the garment, including under rotation, flexion and changes of active side.
 float quad=max(pad(p,vec3(.067,.705,-.047),vec3(.068,.163,.066)),pad(p,vec3(.113,.715,.001),vec3(.046,.143,.058)));
 float glute=pad(p,vec3(.078,.882,.068),vec3(.084,.091,.07));
 float hip=pad(p,vec3(.127,.891,.018),vec3(.046,.083,.077));
 float ham=pad(p,vec3(.074,.692,.043),vec3(.067,.148,.052));
 float calf=pad(p,vec3(.06,.372,.062),vec3(.053,.131,.044));
 float biceps=pad(p,vec3(.234,1.312,-.026),vec3(.099,.043,.056));
 float delt=pad(p,vec3(.144,1.306,.001),vec3(.061,.057,.066));
 float cuff=pad(p,vec3(.096,1.277,.042),vec3(.052,.046,.049));
 float blades=pad(p,vec3(.062,1.238,.051),vec3(.042,.061,.048));
 float trap=pad(p,vec3(.036+.42*(y-1.225),1.222,.045),vec3(.037,.11,.047));
 float back=max(blades,trap);
 // Fan outward from the sternum towards the shoulder.
 float across=clamp(x/.116,0.,1.);
 float pecHeight=1.235+.038*across*across;
 float pecSpan=.044-.024*across*across;
 float chest=(1.-smoothstep(.52,1.06,abs(y-pecHeight)/pecSpan))*
   smoothstep(.002,.023,x)*(1.-smoothstep(.103,.134,x))*smoothstep(.02,.065,-z);
 float flank=pad(p,vec3(.089,1.073,-.047),vec3(.048,.115,.087));
 float core=pad(p,vec3(.025,1.086,-.097),vec3(.059,.113,.057));
 float triceps=pad(p,vec3(.236,1.291,.029),vec3(.086,.054,.034));
 float lat=pad(p,vec3(.076,1.152,.024),vec3(.044,.112,.055));
 float spine=pad(p,vec3(.035,1.104,.04),vec3(.057,.176,.052));
 float serratus=pad(p,vec3(.095,1.183,-.03),vec3(.034,.074,.075));
 int e=exercise;
 if(e==9101)heat=biceps;
 else if(e==9102)heat=max(max(back,biceps),pad(p,vec3(.076,1.152,.024),vec3(.044,.112,.055)));
 else if(e==9104)heat=max(blades,delt*.72);
 else if(e==9105)heat=max(cuff,.46*delt);
 else if(e==9108)heat=max(blades,back*.58);
 else if(e==9107)heat=max(max(quad,glute),delt);
 else if(e==9106)heat=max(max(quad,calf),max(delt,glute));
 else if(e==1197||e==9103||e==0)heat=max(quad,glute);
 else if(e==2258)heat=max(glute,calf);
 else if(e==3004)heat=max(glute,max(quad,ham));
 else if(e==4420)heat=max(quad,pad(p,vec3(.092,.879,-.059),vec3(.055,.083,.043)));
 else if(e==3411||e==791)heat=max(hip,glute);
 else if(e==795||e==10462)heat=ham;
 else if(e==2471)heat=max(glute,ham);
 else if(e==5481)heat=max(quad,ham);
 else if(e==2922||e==1)heat=biceps;
 else if(e==3120||e==1377||e==2)heat=calf;
 else if(e==8188)heat=max(calf,pad(p,vec3(.05,.224,.026),vec3(.044,.079,.049)));
 else if(e==5128||e==3225||e==3)heat=max(back,e==3225?cuff:0.);
 else if(e==4395)heat=max(blades,pad(p,vec3(.052,1.313,.025),vec3(.065,.054,.044)));
 else if(e==2941)heat=max(trap,pad(p,vec3(.095,1.183,-.03),vec3(.034,.074,.075)));
 else if(e==659)heat=max(chest,pad(p,vec3(.236,1.291,.029),vec3(.086,.054,.034)));
 else if(e==3848)heat=max(back,pad(p,vec3(.076,1.152,.024),vec3(.044,.112,.055)));
 else if(e==5042)heat=max(blades,cuff);
 else if(e==8617||e==6754)heat=max(cuff,pad(p,vec3(.084,1.262,.044),vec3(.046,.045,.05)));
 else if(e==8652)heat=max(delt,blades);
 else if(e==3413)heat=max(delt,chest);
 else if(e==3414)heat=max(chest,back);
 else if(e==4580)heat=max(max(core,back),pad(p,vec3(.033,1.104,.04),vec3(.042,.145,.052)));
 else if(e==1241)heat=max(max(flank,core),max(glute,pad(p,vec3(.035,1.104,.04),vec3(.043,.106,.049))));
 else if(e==276)heat=max(core,flank);
 else if(e==133)heat=max(flank,hip);
 else if(e==9977)heat=max(core,pad(p,vec3(.047,1.151,-.083),vec3(.057,.046,.066)));
 else if(e==5062||e==5063)heat=pad(p,vec3(.017,1.356,-.019),vec3(.037,.052,.045));
 else if(e==4)heat=delt;
 ${iv}
 if(e!=5062&&e!=5063&&e!=9977&&e!=276&&e!=4580&&e!=1241)heat*=smoothstep(.002,.013,x);
 if(abs(side)>.5&&side*rest.x<0.)heat=0.;
 vec3 warm=mix(vec3(.95,.035,.052),vec3(1.,.34,.068),heat*.78);
 return mix(base,warm,heat*strength);
}
`;function gu(i,e){let{hair:t}=ev(e),n=[];return i.traverse(s=>{if(!s.isMesh)return;s.frustumCulled=!1;let r=s.material,o=r.name;if(o.includes("Shoes_")){s.visible=!1;return}if(o.includes("_Body_")){let a=new Vt({roughness:.82,side:Nt});a.onBeforeCompile=c=>{Object.assign(c.uniforms,Li),c.vertexShader=`varying vec3 rest; varying vec3 orient;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rest=position;orient=normal;`),c.fragmentShader=sv(e)+c.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=suit();")},s.material=a}else if(o.includes("Hair_")&&e){let a=t.colors;s.material=new Vt({color:a[Number(o.endsWith("Streak"))],side:Nt,roughness:.66})}else if(o.includes("Hair_"))s.material=new Vt({color:t.colors[0],side:Nt,roughness:.61});else{s.morphTargetInfluences&&n.push(s);let a=new zt({color:r.color,map:r.map,side:Nt,transparent:r.transparent,depthWrite:!r.transparent,alphaTest:r.transparent?.02:r.alphaTest});o.includes("_Face_")&&(a.onBeforeCompile=c=>{Object.assign(c.uniforms,Li),c.vertexShader=`varying vec3 cheek;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cheek=position;`),c.fragmentShader=`varying vec3 cheek;uniform int exercise;uniform float strength;
`+c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        ${e?`
        // Suppress only the small baked gloss spot beneath the closed lip.
        vec3 lipOffset=(cheek-vec3(.00046,1.419,-.092))/vec3(.009,.005,.011);
        float spot=1.-smoothstep(.68,1.12,length(lipOffset));
        vec3 matte=mix(vec3(.86,.59,.437),vec3(.92,.666,.502),smoothstep(-.8,.45,-lipOffset.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,matte,spot*smoothstep(.28,.41,diffuseColor.b));
        `:""}
        if(exercise>=9201&&exercise<=9203){
          vec3 offset=vec3(abs(cheek.x),cheek.yz)-${e?"vec3(.059,1.452,-.065)":"vec3(.066,1.432,-.046)"};
          float glow=1.-smoothstep(.45,1.1,length(offset/vec3(.029,.028,.037)));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.19,.042),glow*strength*.76);
        }`)}),o.includes("Iris")&&t.teal?a.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.g+=.32*max(0.,diffuseColor.b-diffuseColor.g);`)}:o.includes("Iris")&&!e&&(a.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
float v=max(diffuseColor.r,diffuseColor.b);diffuseColor.rgb=mix(vec3(.034,.012,.072),vec3(.64,.33,.98),v);`)}),s.material=a}}),n}var Vo=new P;function Pn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Vo.copy(e),Vo[n]=0,Vo.normalize();let l=.5*o/(o+a),h=1-Vo.angleTo(i)/c;return Math.sign(Vo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var $c=class extends En{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,x=new P,g=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/d)){case 0:x.set(1,0,0),u[p+0]=Pn(x,c,"z","y",r,n),u[p+1]=1-Pn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),u[p+0]=1-Pn(x,c,"z","y",r,n),u[p+1]=1-Pn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),u[p+0]=1-Pn(x,c,"x","z",r,e),u[p+1]=Pn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),u[p+0]=1-Pn(x,c,"x","z",r,e),u[p+1]=1-Pn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),u[p+0]=1-Pn(x,c,"x","y",r,e),u[p+1]=1-Pn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),u[p+0]=Pn(x,c,"x","y",r,e),u[p+1]=1-Pn(x,c,"y","x",r,t);break}}};function nm(i){let e=new Lt,t=new Lt,n=new Lt,s=new Lt,r=new Lt;i.add(e,t,n,s,r);let o=(g,m,p,y,M,_,T=1)=>{let b=new Tt(m,new Vt({color:p,transparent:T<1,opacity:T,depthWrite:T===1}));return b.position.set(y,M,_),g.add(b),b},a=(g,m,p,y,M,_,T,b,A=.012,R=1)=>o(g,new $c(m,p,y,2,A),M,_,T,b,R),c=[],l=[];for(let g of[-1,1]){for(let m of[-1,1])c.push(a(e,.026,1,.026,5785207,.192*g,-.24,.18*m));l.push(a(e,.024,.46,.028,5785207,.193*g,.204,.19))}a(e,.46,.045,.44,9668550,0,-.024,0,.02),l.push(a(e,.46,.148,.035,11115990,0,.375,.19,.016,.67)),a(t,1.24,2,.024,9077197,0,1,-.012,.012,.16);for(let g of[-.62,.62])a(t,.012,2,.018,9930698,g,1,0);for(let g of[.08,.48,.88,1.28,1.68])a(t,1.24,.005,.005,11379930,0,g,0,.001,.5);a(n,.84,.024,2.25,11708638,0,-.014,0);for(let g of[-.39,.39])a(n,.006,.003,2.17,15723263,g,0,0);a(s,.38,.06,.32,15854330,0,-.03,0,.03);let h=Array.from({length:3},()=>o(r,new Vn(.013,.013,1,10),1748899,0,0,0));function f(g,m,p){g.position.lerpVectors(m,p,.5),g.scale.y=m.distanceTo(p),g.quaternion.setFromUnitVectors(new P(0,1,0),p.clone().sub(m).normalize())}let u=o(i,new En(.019,1,.012),47532,0,0,0),d=[u,u.clone()];i.add(d[1]);let x=[-1,1].map(()=>{let g=new Lt;i.add(g),o(g,new Vn(.013,.013,.185,16),5986676,0,0,0);for(let m of[-1,1])o(g,new Vn(.057,.057,.04,8),14172513,0,m*.088,0),o(g,new Vn(.052,.052,.008,8),4076126,0,m*.111,0),o(g,new Vn(.021,.021,.009,12),16755870,0,m*.113,0);return g});return g=>{d[1].visible=!!g.footBand,u.visible=!!g.band;for(let p of x)p.visible=!!g.weight;if(g.weight||g.band){let p=g.grips||g.wrists.map((y,M)=>{let _=new P(...y),T=g.hands?new P(...g.hands[M]):_.clone().sub(new P(...g.elbows[M]));return _.addScaledVector(T.normalize(),.068).addScaledVector(new P(...g.palms[M]),.018)});g.footBand?d.forEach((y,M)=>{let[_,,T]=g.feet[M];f(y,p[M],new P(_,.008,T-.074))}):g.band?f(u,...p):x.forEach((y,M)=>{y.position.copy(p[M]),y.rotation.set(...g.weight==="curl"?[0,0,Math.PI/2]:[Math.PI/2,0,0])})}let m=(p,y)=>{p.visible=!!y,y&&(p.position.set(...y.slice(0,3)),p.rotation.y=y[3]||0)};if(m(e,g.chair),m(s,g.pillow),g.chair)for(let p of l)p.visible=!g.stool;if(g.chair)for(let p of c)p.position.y=-g.chair[1]/2,p.scale.y=g.chair[1];if(t.visible=Number.isFinite(g.wall),t.position.z=g.wall||0,n.visible=!!g.mat,g.mat&&(n.position.set(g.target?.[0]||0,0,g.target?.[2]||0),n.rotation.y=g.matYaw||0),r.visible=!!g.towel,g.towel){let p=g.feet.map(([y,M,_],T)=>new P(y+(T?.048:-.048),M+.04,_-.15));p.forEach((y,M)=>f(h[M],new P(...g.wrists[M]),y)),f(h[2],...p)}}}import{movement as hv}from"../movements.js";import{sampleMotion as rv,timelines as ov}from"../keyframes.js";var{sin:Di,cos:Qi,PI:xu}=Math,_t=i=>[i(-1),i(1)],av=i=>.5-.5*Qi(xu*Math.min(1,Math.max(0,i))),Qc=i=>.137*Qi(i)+.078*Di(i);function im(i,e,t){let{u:n}=t,s={hip:[0,.59,0],chair:[0,.478,.055,0],rot:-.025,head:.018,feet:_t(r=>[r*.113,.137,-.345]),shoes:_t(r=>[0,-r*.035,0]),knees:_t(r=>[r*.114,.55,-.354]),wrists:_t(r=>[r*.116,.633,-.175]),elbows:_t(r=>[r*.213,.724,.087]),hands:_t(r=>[-r*.045,-.115,-1]),palms:_t(()=>[0,-1,0]),curl:.07,target:[0,.652,-.095],radius:.78,width:.59,pitch:.165,yaw:.6};if(i==="5063"||i==="9201"||i==="9202"||i==="9203")s.target=[0,1.085,-.025],s.radius=.295,s.width=.318,s.pitch=.045,s.yaw=i==="9203"?.16:i==="5063"?1.52:.82,s.rot=0,s.head=0,s.closeup=!0,i==="5063"?s.neckShift=-.018+.028*n:s.chest=.009*t.breath;else if(i==="5481"){s.chair[2]=.123,s.yaw=1.04,s.target[2]=-.16;for(let[r,o]of[-1,1].entries()){let a=o===t.side?t.u:0,c=.59*a;s.feet[r]=[o*.113,Qc(c),-.345-.241*a],s.shoes[r]=c,s.wrists[r][1]-=.021*a*a,s.hands[r][1]-=.13*a*a}}else if(i==="10462")s.rot=-.115-.255*n-.007*Di(e*xu/3.6),s.head=.075,s.chair[2]=.177,s.feet[1]=[.113,Qc(.958),-.617],s.shoes[1]=.958,s.wrists=[[-.114,.632,-.174-.025*n],[.114,.559-.015*n,-.204-.029*n]],s.hands[1]=[0,-.47,-1],s.elbows=_t(r=>[r*.252,.726,.019]),s.target[2]=-.143,s.yaw=1.14;else if(i==="5128")s.shoulders=_t(r=>[-r*.013*n,-.007*n,-.018+.057*n]),s.wrists=_t(r=>[r*(.268-.005*n),.57-.006*n,-.099+.116*n]),s.elbows=_t(r=>[r*.272,.742,.057+.104*n]),s.hands=_t(r=>[-r*.04,-1,-.21]),s.palms=_t(r=>[-r,0,0]),s.curl=.18,s.chest=.035*n,s.head=.018-.035*n,s.yaw=2.5,s.pitch=.255;else if(i==="8617"){let r=t.forearm;s.elbows=_t(o=>[o*.166,.743,-.019]),s.wrists=_t(o=>[o*(.166+.214*Di(r)),.743,-.019-.214*Qi(r)]),s.hands=_t(o=>[o*Di(r),0,-Qi(r)]),s.palms=_t(o=>[-o*Qi(r),0,-Di(r)]),s.curl=.88,s.yaw=2.62,s.pitch=.37}else if(i==="8652"){s.yaw=.33;for(let[r,o]of[-1,1].entries()){let a=o===t.side?t.u:0,c=Di(xu*a);s.wrists[r]=[o*(.116-.155*a),.633+.281*a,-.175+.059*a-.118*c],s.elbows[r]=[o*(.213-.127*a),.724+.049*a,.087-.255*a-.103*c],s.hands[r]=[-o*(.045+.68*a),-.115+.481*a,-1+1.61*a-.62*c],s.palms[r]=[-o*.55*c,-1+.92*a,a]}}return s}function cv(i,e){let{u:t}=e,n={hip:[-.067,.942,.018],rot:-.04,head:.03,chair:[-.067,.51,-.39,0],feet:[[-.125,.137,.027],[.064,.137,.026]],shoes:[0,0],knees:[[-.133,.542,-.33],[.085,.543,-.34]],wrists:_t(s=>[-.067+s*.142,.987,-.151]),elbows:_t(s=>[-.067+s*.23,1.084,.13]),hands:_t(()=>[0,-.123,-1]),palms:_t(()=>[0,-1,0]),curl:.39,target:[0,.834,-.082],radius:1.001,width:.678,yaw:.86,pitch:.175};if(i==="0791"){let s=e.leg;n.feet[1]=[.01+.767*Di(s),.902-.767*Qi(s),.024],n.knees[1]=[.01+.353*Di(s),.902-.353*Qi(s),-.31],n.shoes[1]=[.025*t,0,.48*t],n.yaw=2.67}else if(i==="0795"){let s=e.leg;n.feet[1]=[.034,.137+.415*(1-Qi(s)),.054+.415*Di(s)],n.knees[1]=[.034,.552,-.296],n.shoes[1]=-s*(.035+.866*av(s/.68)),n.yaw=1.91}else n.feet[1]=[.121,.237,.03],n.knees[1]=[.089,.532,-.337],n.shoes[1]=[.332*e.sin,.296*e.cos,-.127*e.cos],n.yaw=2.4,n.pitch=.233;return n}function lv({u:i}){return{hip:[0,.101,0],rot:-.098+.098*i,head:.055*(1-i),mat:!0,towel:!0,shoulders:_t(e=>[-e*.009*i,0,.016*i-.008]),feet:_t(e=>[e*.087,Qc(1.21),-.742]),shoes:[1.21,1.21],knees:_t(e=>[e*.101,.306,-.329]),wrists:_t(e=>[e*.145,.289+.032*i,-.401+.211*i]),elbows:_t(e=>[e*.229,.213,.072+.224*i]),hands:_t(e=>[-e*.12,-.25,-1]),palms:_t(e=>[-e,0,0]),curl:.95,target:[0,.409,-.354],yaw:2.19,pitch:.315,radius:.65,width:.688}}function Ho(i,e=0,t=0){let n=()=>rv(i,e,t,"world");switch(ov[i]?.family){case"seated":return im(i,e,n());case"supported":return cv(i,n());case"row":return lv(n());default:return null}}function sm(i,e){let t=im("5481",0,{side:0,u:0});t.yaw=i?.08:.36,t.pitch=.12,t.target=[0,i?.81:.67,-.12],t.radius=i?.92:.79,t.width=.57;for(let[n,s]of[-1,1].entries()){let r=e[1-n];if(i){let o=1.04+1.52*r,a=[s*(.109+.207*Math.sin(o)),.953-.207*Math.cos(o),-.044];t.elbows[n]=a,t.wrists[n]=[a[0]+s*(.028+.037*r),a[1]+.204,a[2]-.048],t.hands[n]=[s*.15,1,-.17],t.palms[n]=[-s,0,.18],t.curl=1}else{let o=.49*r;t.shoes[n]=o,t.feet[n]=[s*.113,Qc(o),-.345+.137*Math.sin(o)+.078*(1-Math.cos(o))]}}return t}import{sampleMotion as uv,timelines as fv}from"../keyframes.js";var{sin:gt,cos:yt,sqrt:Go}=Math,tt=i=>[i(-1),i(1)],Mt=(i,e,t=1)=>i.map((n,s)=>n+t*e[s]),om=([i,e,t],n)=>[i,e*yt(n)-t*gt(n),e*gt(n)+t*yt(n)],rm=([i,e,t],n)=>[i*yt(n)+t*gt(n),e,t*yt(n)-i*gt(n)],ii=(i,e)=>Mt(i.hip,om([e*.1086,.3634,.0117],i.rot||0)),si=(i=.1,e=.022)=>tt(t=>[t*i,.137,e]),Lr=(i=.08)=>tt(e=>[0,-e*i,0]),ri=(i=.11)=>tt(e=>[e*i,.52,-.65]);function Ln(i,e,t,n,s=.19,r=.04){let o=(c,l)=>[e*l,-Go(1-l*l)*yt(c),-Go(1-l*l)*gt(c)],a=Mt(i,o(t,s),.219);return[a,Mt(a,o(n,r),.214)]}function ji(i,e){let t=tt(e);return i.elbows=t.map(n=>n[0]),i.wrists=t.map(n=>n[1]),i}function dv(i,{sin:e,cos:t}){let n=i==="3004",s=i==="4420",r=s?.016:n?.165:.126,o=s?-e:t,a=(s?.05:n?.12:.092)*o,c=n?-.072:-.035,l=s?.934-.009*t**2:.939-(n?.022:.015)*t**2,h={hip:[-(s?.048:.033)*e,l,.016],rot:[c,-a,0],chest:[0,2*a,0],head:[-c,-a,0],knees:ri(.088),yaw:s?.9:1.05,curl:n?.58:.27},f=u=>Math.max(0,u*e)**2;return h.feet=tt(u=>[u*(s?.085:.072),.137+(s?.196:n?.097:.076)*f(u),.021+u*t*r-(s?.076:0)*f(u)]),h.shoes=tt(u=>[-f(u)*(s?.2:.31+.23*u*t),-u*.046,0]),ji(h,u=>{let d=rm([0,.167,-.024],-a),x=rm([u*.1086,.1964,.0357],a),g=Mt(h.hip,om(Mt(d,x),c)),m=(n?.59:s?.48:.395)*u*o;return Ln(g,u,m-(n?.156:.034),m+(n?1.05:s?.84:.34),.21,n?-.095:-.032)})}function pv(i,{sin:e,cos:t}){let n={hip:[0,.94,.014],feet:si(),shoes:Lr(),knees:ri(),curl:.2};if(i==="4395"){let o=[0,.023*(1-t),.038*-e];return n.shoulders=tt(a=>[.005*a*e,o[1],o[2]]),n.yaw=2.46,ji(n,a=>Ln(Mt(ii(n,a),n.shoulders[a<0?0:1]),a,-.083,.198,.24,.031))}let s=.063*e,r=.056*t;return n.hip=[s,.93-.003*e**2,.014+r],n.rot=[-r*2.14,0,s*2.17],n.head=[r*2.14,0,-s*2.17],n.feet=si(.146),n.knees=ri(.159),n.wrists=tt(o=>Mt(n.hip,[o*.147,.088,-.026])),n.elbows=tt(o=>[s*.6+o*.47,1.105,r*.5+.115]),n.hands=tt(o=>[-o*.31,-.68,-.68]),n.palms=tt(o=>[-o,.05,.49]),n.curl=.26,n.yaw=.48,n.pitch=.24,n}function _u({u:i,lean:e}){let t={hip:[0,.934-.282*i,.028+.207*i],rot:e,head:.31*i,feet:si(.159),knees:ri(.265),shoes:Lr(.228),curl:.15,yaw:.96};return ji(t,n=>Ln(ii(t,n),n,.144+1.26*i,.363+1.25*i,.175,-.068))}function mv({forearm:i}){let e={hip:[0,.94,.014],feet:si(),shoes:Lr(),knees:ri(),yaw:-1.02},[t,n]=Ln(ii(e,-1),-1,.18,i,.184,-.28),s=[0,gt(i),-yt(i)],r=Mt(t,n.map((o,a)=>o-t[a]),.86);return e.wrists=[n,Mt(Mt(r,s,.047),[.081,0,0])],e.elbows=[t,[.35,1.045,.006]],e.hands=[[.28,-.96*yt(i),-.96*gt(i)],[-1,0,0]],e.palms=[s,s.map(o=>-o)],e.curl=[.91,.17],e}function gv(i,{u:e,upper:t,lean:n,heel:s}){let r={hip:[0,.94,.01],feet:si(),knees:ri(),yaw:1.94,hands:tt(()=>[0,1,0]),palms:tt(()=>[0,0,-1]),curl:.01},o=1.275,a=.143;if(i==="2941"){let c=t;r.wall=-.219;let l=r.wall+.025,h=Go(.219**2-.028**2),f=l+h*yt(c)-ii(r,1)[2];r.shoulders=tt(()=>[0,.014*e,f]);let u=ii(r,1)[1]+.014*e+h*gt(c);return r.elbows=tt(d=>[d*.1366,u,l]),r.wrists=tt(d=>[d*.1366,u+.214,l]),r.target=[0,.91,0],r.radius=1.08,r}if(i==="0659")r.hip=[0,.137+.8057*yt(n),.018-.8057*gt(n)],r.rot=-n,r.wall=-.57,a=.17,r.target=[0,.84,-.19];else if(i==="3120"){let c=s,l=-.158*(1-yt(c))-.135*gt(c),h=.158*gt(c)-.135*(1-yt(c));r.feet=tt(f=>[f*.091,.137+h,.022+l]),r.shoes=[-c,-c],r.hip=[0,.94+h,.01+l],r.rot=-.045,r.wall=-.418,r.yaw=1.96}else r.feet=tt(c=>[c*.102,.137,c<0?.35:-.17]),r.hip=[0,.868,.012],r.rot=-.198,r.head=.075,r.wall=-.495,o=1.17,r.yaw=-1.9;return r.wrists=tt(c=>[c*a,o,r.wall+.023]),r.elbows=tt(c=>[c*.365,o-.36,-.154]),r}function xv(i,e){let{u:t,upper:n,forearm:s}=e,r={hip:[0,.936,.012],feet:si(),knees:ri(),shoes:Lr(),yaw:.57,curl:.97};if(i==="9107"||i==="9108"){let f=i==="9107";r.yaw=f?.13:2.84,r.width=.82,r.radius=1.1,r.target=[0,.97,0],r.curl=.06,r.palms=tt(()=>[0,0,-1]);let{side:u,reach:d,lift:x}=e;f&&(r.hip=[-u*.04*d,.928-.041*d,.012],r.feet=tt(p=>[p*(.086+(p===u?.204*d:0)),.137+(p===u?.03*x:0),.022]),r.knees=tt(p=>[p*(.105+(p===u?.15*d:0)),.5,-.6]));let g=n,m=s;return ji(r,p=>{let y=Mt(ii(r,p),[p*gt(g)*.995,-yt(g)*.995,-.1],.219);return[y,Mt(y,[p*gt(m)*.995,-yt(m)*.995,-.1],.214)]})}if(i==="9106"){let{lift:f,dip:u,spread:d}=e,x=.08+.22*d;r.feet=tt(p=>[p*x,.137+.126*f,.022]),r.hip[1]=.177+Math.sqrt((.756-.04*u)**2-(x-.077)**2)+.126*f,r.yaw=.17,r.width=.8,r.radius=1.125,r.target=[0,.94,0],r.curl=.05,r.knees=ri(x+.03),r.palms=tt(()=>[0,0,-1]);let g=n,m=s;return ji(r,p=>{let y=Mt(ii(r,p),[p*gt(g),-yt(g),0],.219);return[y,Mt(y,[p*gt(m),-yt(m),0],.214)]})}if(i==="9104"||i==="9105"){let f=i==="9104";r.band=!0,r.yaw=f?.65:.54,r.pitch=f?.16:.45,r.width=f?.76:.58;let u=f?.48+.81*t:-.18+.84*t,d=f?u-.12:u;return r.hands=tt(x=>[x*gt(d),f?.035:0,-yt(d)]),r.palms=tt(x=>f?[0,-1,0]:[-x*yt(u),0,-gt(u)]),ji(r,x=>{let g=ii(r,x);if(f){let p=Mt(g,[x*gt(u+.1),-.135,-yt(u+.1)].map(M=>M/Math.hypot(1,.135)),.219),y=[x*gt(u-.12),.035,-yt(u-.12)];return[p,Mt(p,y,.2138)]}let m=Mt(g,[x*.185,-.982,0],.219);return[m,Mt(m,[x*gt(u),0,-yt(u)],.214)]})}i==="9103"?(Object.assign(r,_u(e)),r.yaw=.69):i==="9102"&&(r.hip=[0,.846,.117],r.rot=-.78,r.head=.25,r.yaw=2.12,r.feet=si(.13),r.knees=ri(.147)),r.weight=i==="9101"?"curl":"neutral",r.curl=1.2;let o=i==="9101",a=i==="9102",c=o?.12:a?n:.045,l=s??.07,h=o?.03:a?.055:.125;return r.palms=tt(f=>o?[0,gt(l),-yt(l)]:[-f,0,0]),ji(r,f=>Ln(ii(r,f),f,c,l,o?.25:a?.29:.43,h))}function am(i,e,t){let n=()=>uv(i,e,t,"world");switch(fv[i]?.family){case"extraBody":return _v(i,n());case"strength":return xv(i,n());case"walk":return dv(i,n());case"circle":return pv(i,n());case"squat":return _u(n());case"curl":return mv(n());case"wall":return gv(i,n());default:return null}}function _v(i,e){let{u:t,side:n,upper:s,forearm:r}=e,o=hv(i),a=o.equipment==="\u54D1\u94C3",c=o.equipment==="\u5F39\u529B\u5E26",l=o.category==="\u5750\u59FF",h=l?Ho("5481",0,5):{hip:[0,.94,.012],feet:si(),shoes:Lr(),knees:ri(),yaw:.57};h.curl=a||c?1.2:.13,a&&(h.weight=["0426","5066"].includes(i)?"curl":"neutral"),c&&(h.band=h.footBand=!0);let f=u=>u===n?t:0;if(l){if(h.rot=0,h.head=0,h.target=[0,.73,-.11],h.radius=.87,h.width=.77,h.yaw=.82,i==="8744"||i==="11650")return h.feet=tt(u=>{let d=i==="8744"?f(u)*1.39:0;return[u*.112,.137+.412*(1-yt(d))+(i==="11650"&&u>0?.064*t:0),-.345-.412*gt(d)]}),h.shoes=tt(u=>i==="8744"?1.36*f(u):u>0?-.42*t:0),h.yaw=1.16,h.target[2]=-.24,h;if(i==="11095"||i==="8433")return h.rot=i==="8433"?-.48*t:.07-.13*t,i==="11095"?(h.chest=.13-.39*t,h.spine=.07-.19*t,h.head=.08-.34*t):h.head=.14*t,h.yaw=1.32,h;i==="8423"&&(h.rot=.17*t,h.head=-.12*t,h.chair[2]=.15),i==="8311"&&(h.rot=[0,0,.28*t],h.yaw=.14),delete h.hands}if(i==="2737"){let u=Ho("0795",0,5);return u.feet[1]=[.035,.137+.765*(1-yt(.43*t)),.049+.765*gt(.43*t)],u.shoes[1]=-.37*t,u.yaw=1.89,u}if((i==="4361"||i==="0406")&&(h.shoulders=tt(()=>[0,.043*t,0]),h.yaw=2.65),(i==="3905"||i==="0907"||i==="0334")&&(h.width=.86,h.yaw=.18),i==="0383"||i==="0333"||i==="3899"||i==="1459"||i==="5555"||i==="4618"){let u=i==="4618"?1-t:["1459","5555"].includes(i)?t:1;h.rot=-.81*u,h.head=.21*u,h.hip=[0,.94-(i==="4618"?.184:.102)*u,.012+.108*u],h.yaw=i==="0383"?2.72:i==="3899"?2.06:1.22,i==="0383"&&(h.pitch=.48,h.width=.84)}if(i==="1064"||i==="2972"||i==="4410"){let u=i==="1064",d=i==="4410",x=d?1:n;h.hip=[u?0:.175*x*t,(u?.903:.852)-(u?.245:.116)*t,.02+(d?0:.113*t)],h.rot=d?0:-.26*t,h.feet=si(u?.298:.414),h.shoes=d?[0,[0,-1.44,0]]:Lr(u?.48:.22),h.knees=tt(g=>[g*(d&&g===1?.78:.45),.51,d&&g===1?-.03:-.6]),h.yaw=.2,h.width=.82,d&&(h.head=[0,-1.13,0])}if(i==="0781"||i==="0336"){let u=e.stride??1,d=e.depth??t;h.hip=[0,.937-.062*u-.188*d,.016-.041*d],h.feet=[[-.103,.137+.092*u,.022+.255*u],[.103,.137+.045*gt(Math.PI*u),.022-.295*u]],h.shoes=[-.79*u,0],h.rot=-.11*d,h.yaw=1.17}if(i==="7557")return h.hip=[0,.627,.01],h.wall=.123,h.feet=si(.098,-.31),h.yaw=1.05,h.wrists=tt(u=>[u*.113,.68,-.197]),h.elbows=tt(u=>[u*.226,.726,.08]),h;if(i==="0961"||i==="4366"||i==="5537"){let u=i==="0961",d=i==="5537";h.hip=[-.068*(d?n:1)*t,.936,.016],h.yaw=d?.93:.24,h.feet=tt(x=>{let g=d?f(x):x>0?t:0;return[x*(.096+(u?-.144:d?0:.252)*g),.137+(u?.204:.31)*g,.02-(u?.03:d?.297:.119)*g]}),h.knees=tt(x=>[x*(d?.11:.676),.52,-.41]),i==="4366"&&(h.rot=[0,0,-.21*t]),u&&(h.shoes=[0,[-.46*t,-.69*t,.36*t]])}return i==="0417"&&(h.hip[1]+=.069*t,h.feet=tt(u=>[u*.106,.137+.069*t,.015]),h.shoes=tt(()=>-.43*t)),i==="5066"&&Object.assign(h,_u({u:e.squat,lean:-.484*e.squat})),["0426","5066","8431","8654","8311","8633"].includes(i)&&(h.target=[0,l?.845:1.03,0],h.radius=l?.94:1.14,h.width=.73),["8424","3531","8618","8633"].includes(i)&&(h.curl=1.2),(i==="3531"||i==="8424")&&(h.punch=tt(f)),h.palms=tt(u=>[-u,0,0]),ji(h,u=>{let d=f(u),x=Array.isArray(h.rot)?h.rot[2]:0,g=Array.isArray(h.rot)?Mt(h.hip,[u*.109*yt(x)-.363*gt(x),.363*yt(x)+u*.109*gt(x),0]):ii(h,u),m=h.shoulders?Mt(g,h.shoulders[u<0?0:1]):g;function p(y,M,_=.11){let T=A=>[u*gt(A)*Go(1-_*_),-yt(A)*Go(1-_*_),-_],b=Mt(m,T(y),.219);return[b,Mt(b,T(M),.214)]}if(i==="3905")return p(1.57+.16*e.sin,1.57+.16*e.sin,.16*e.cos);if(i==="8311")return u>0?p(2.73+.28*t,3.27+.34*t):p(.48,.09);if(i==="8618")return Ln(m,u,.09+1.34*t,2.17-.54*t,.24,-.18);if(i==="8423")return Ln(m,u,1.39+.17*t,1.52+.17*t);if(i==="8616"){let y=Mt(m,[u*.202*yt(1.81*t),-.064,-.202*gt(1.81*t)]);return[y,Mt(y,[0,.212,-.022])]}if(i==="8424"||i==="3531")return h.chest=[0,n*.21*t,0],Ln(m,u,.45+1.05*d,2.73-1.08*d,.14-.39*d,-.27);if(i==="0383"){let y=.16+.82*t;return Ln(m,u,-.034,-.1,y,y-.072)}return i==="4410"?p(1.57,1.57,0):i==="4366"?[[u*.346,1.306-(u>0?.154*t:0),-.063],Mt(m,[u*.025,.102,-.076])]:i==="5537"?Ln(m,u,.32,1.28,.15,-.19):["0961","1064","2972","5555","0781"].includes(i)?[Mt(m,[u*.122,-.141,-.1]),Mt(m,[-u*.078,-.015,-.173])]:i==="5066"?p(1.22+1.48*e.press,2.94+.25*e.press,.28):["0426","0334","0907","8431","8633"].includes(i)?p(s,r,.16):i==="8654"?Ln(m,u,s,-r,.14,-.1):((i==="0310"||i==="0978"||i==="0313"||i==="4063")&&(h.yaw=1.05),i==="4063"&&(h.palms[u<0?0:1]=[0,gt(r),-yt(r)]),Ln(m,u,s??.06,r??.12,.28,.065))})}import{sampleMotion as yv,timelines as cm}from"../keyframes.js";var{PI:um,cos:bt,sin:St}=Math,Dr=um/2,Oe=i=>[-1,1].map(i),Nr=()=>[0,-1,0],Wo=()=>[0,0,-1],Ur=()=>({mat:!0,rot:1.52,hip:[0,.096,0],head:-.103,target:[0,.24,.035],radius:.59,width:.95,yaw:1.24,pitch:.37,feet:Oe(i=>[i*.113,.137,-.487]),knees:Oe(i=>[i*.116,.6,-.22]),wrists:Oe(i=>[i*.215,.027,-.039]),elbows:Oe(i=>[i*.24,-.005,.16]),hands:Oe(Wo),palms:Oe(Nr),curl:.065}),vv=()=>({mat:!0,matYaw:Dr,rot:[0,0,1.485],head:[0,0,-.008],hip:[0,.162,0],pillow:[-.567,.075,0,Dr],target:[0,.247,-.075],radius:.61,width:.95,yaw:.38,pitch:.41,feet:Oe(i=>[.599,.141+i*.078,-.181]),knees:Oe(i=>[.21,.141+i*.078,-.54]),shoes:Oe(()=>[0,0,Dr]),wrists:[[-.36,.029,-.417],[-.36,.112,-.389]],elbows:[[-.23,.052,-.19],[-.21,.135,-.19]],hands:Oe(Wo),palms:Oe(Nr),curl:.05});function Mv(){return{mat:!0,matYaw:Dr,rot:[0,0,1.19],hip:[0,.218,0],target:[-.11,.302,.036],radius:.62,width:.94,yaw:.28,pitch:.28,feet:[[.367,.053,.403],[.423,.194,.403]],knees:[[.417,.014,-.08],[.47,.16,-.08]],shoes:Oe(()=>[0,-1.37,Dr]),wrists:[[-.378,.029,-.201],[.048,.346,-.051]],elbows:[[-.378,.034,.013],[-.12,.655,.02]],hands:[Wo(),[.91,-.41,-.03]],palms:Oe(Nr),curl:[.055,.21]}}function lm({u:i,forearm:e},t){let n=vv();if(t){let s=.93*i,r=2.43*i-.487*(1-i),o=.189+.109*bt(s)-.036*St(s),a=-.024+.109*St(s)+.036*bt(s);n.chest=[0,-s,-.044*i],n.head=[0,-.32*i,-.008],n.wrists[1]=[-.364,o+.427*St(r),a-.427*bt(r)],n.elbows[1]=[-.199,o+.21*St(r),a-.21*bt(r)];let c=Math.max(-.154,r);n.hands[1]=[0,St(c),-bt(c)],n.palms[1]=[0,-bt(r),-St(r)],n.palms[0]=[0,1,0],n.pitch=.63,n.radius=.815,n.yaw=.56}else{let s=e;n.elbows[1]=[-.147,.313,.01],n.wrists[1]=[-.147,.313+.214*St(s),.01-.214*bt(s)],n.hands[1]=[0,St(s),-bt(s)],n.palms[1]=[0,-bt(s),-St(s)],n.yaw=2.58,n.pitch=.61}return n}function fm({u:i,hip:e}){let t=Ur(),n=e-.209*i,s=.102+.034*i-.167*bt(e)-.024*St(e)-.196*bt(n)+.036*St(n),r=.363-.167*St(e)+.024*bt(e)-.196*St(n)-.036*bt(n);return t.hip=[0,s,r],t.rot=e,t.chest=n-e,t.head=-.109-.532*i,t.feet=Oe(o=>[o*.116,.137,-.445]),t.pitch=.236,t.yaw=1.32,t}function Sv(i){let e=Ur();return e.target=[0,.337,.069],e.radius=.715,e.width=1.15,e.yaw=1.23,e.pitch=.334,e.knees=Oe(t=>{let n=1.257*i(-t);return[t*.098,.09+.353*bt(n),-.04-.353*St(n)]}),e.feet=e.knees.map(([t,n,s])=>[t,n-.036,s-.413]),e.shoes=Oe(t=>1.65+.17*i(-t)),e.wrists=Oe(t=>[t*.124,.102+.431*bt(1.296*i(t)),.364+.431*St(1.296*i(t))]),e.elbows=Oe(t=>[t*.308,.102+.21*bt(1.296*i(t)),.364+.21*St(1.296*i(t))]),e.hands=Oe(t=>[0,bt(1.296*i(t)),St(1.296*i(t))]),e.palms=Oe(t=>[-t,0,0]),e}function hm(i){let e={mat:!0,hip:[0,.387,0],rot:-1.408,head:-.122,target:[0,.328,-.061],radius:.656,width:1.15,yaw:1.22,pitch:.298,curl:.036};return e.knees=Oe(t=>{let n=1.531*i(-t);return[t*.093,.384-.353*bt(n),.041+.353*St(n)]}),e.feet=e.knees.map(([t,n,s])=>[t,n+.004,s+.414]),e.shoes=Oe(t=>-2.48+.545*i(-t)),e.wrists=Oe(t=>[t*.131,.457-.43*bt(1.58*i(t)),-.359-.43*St(1.58*i(t))]),e.elbows=Oe(t=>[t*.219,.263,-.185]),e.hands=Oe(t=>[0,-.57*St(um*i(t))**2,-1]),e.palms=Oe(Nr),e}function dm(i,e){let t=.034+.1*i;return{mat:!0,hip:[0,.106,0],rot:-1.505,head:-.119,target:[0,.119,.038],radius:.92,width:1.01,yaw:.386,pitch:.811,feet:Oe(n=>[n*.101,.05,.8021]),knees:Oe(n=>[n*.096,-.15,.399]),shoes:Oe(()=>-2.392),shoulders:Oe(()=>[0,0,.016*i]),wrists:Oe(n=>e?[n*.421,t+.012,-.433]:[n*(.524+.015*i),t+.013,-.363]),elbows:Oe(n=>e?[n*.285,t,-.246]:[n*.311,t,-.25]),hands:Oe(n=>e?[n*.545,0,-.838]:[n,0,0]),palms:Oe(()=>e?Nr():Wo()),curl:.089}}function pm(i,e,t){let n=String(i).padStart(4,"0"),s=()=>yv(n,e,t,"world"),r=({side:o,u:a})=>c=>c===o?a:0;switch(cm[n]?.family){case"extraFloor":return bv(n,s());case"plank":return Mv();case"cat":{let o=hm(()=>0),a=2*s().u-1,c=.235*a-.143;return o.rot-=c,o.spine=.25*c,o.chest=1.52*c,o.head+=.16*a,o.yaw=1.38,o.width=.87,o.radius=.6,o}case"birdDog":return hm(r(s()));case"deadBug":return Sv(r(s()));case"bridge":return fm(s());case"rotation":return lm(s(),!1);case"openBook":return lm(s(),!0);case"prone":return dm(s().u,cm[n].bent);case"breath":{let o=Ur(),a=s().u;return o.chest=-.024*a,o.wrists=Oe(c=>[c*.135,.198+.019*a,.126+c*.029]),o.elbows=Oe(c=>[c*.38,.088,.119]),o.hands=Oe(c=>[-c,.094,-.235]),o.curl=.14,o.pitch=.596,o.yaw=.958,o}case"tuck":{let o=Ur();return o.chest=-.075,o.head=-.123-.161*s().u,o.pillow=[0,.038,.579,0],o.yaw=1.41,o.pitch=.235,o}case"arc":{let o=Ur(),a=.273+2.312*s().u;return o.wrists=Oe(c=>[c*(.109+.419*St(a)),.044,.363-.419*bt(a)]),o.elbows=Oe(c=>[c*(.109+.207*St(a)-.041*bt(a)),.021,.363-.207*bt(a)-.041*St(a)]),o.hands=Oe(c=>[c*St(a+.089),0,-bt(a+.089)]),o.palms=Oe(()=>[0,1,0]),o.pitch=1.191,o.yaw=.17,o.radius=1.014,o.width=.949,o.target=[0,.15,.105],o}default:return null}}function bv(i,{u:e,side:t}){let n=h=>h===t?e:0;if(["4702","5822","5048"].includes(i)){let h=dm(e,!1),f=i==="5048"?1-e:0;return h.wrists=Oe(u=>[u*(.307+.074*f),.047+.102*(i==="4702"?n(u):e),-.733+.293*f]),h.elbows=Oe(u=>[u*.279,.04+.099*(i==="4702"?n(u):e),-.501+.227*f]),h.hands=Oe(u=>[u*.37,0,-1]),h.palms=Oe(u=>[-u,0,0]),i==="4702"&&(h.feet=Oe(u=>[u*.099,.054+.153*n(-u),.79-.024*n(-u)]),h.yaw=1.28,h.pitch=.39,h.width=1.18),h}if(i==="2474"||i==="3561"){let h=i==="2474"?e:1,f=fm({u:h,hip:1.52+.598*h});return i==="2474"?(f.feet[1]=[.105,f.hip[1]+.108+.249*e,f.hip[2]-.77+.071*e],f.shoes=[0,1.9],f.knees[1]=[.116,.86,-.21]):(f.feet=Oe(u=>[u*.116,.137+.168*n(u),-.445+.078*n(u)]),f.yaw=.92),f}if(["0274","6002","1163"].includes(i)){let h=Ur();return i==="0274"?(h.spine=-.28*e,h.chest=-.306*e,h.head=-.16-.19*e,h.wrists=Oe(f=>[f*.16,.148+.206*e,-.065]),h.elbows=Oe(f=>[f*.203,.135+.159*e,.139])):(h.target=[0,.397,-.064],h.radius=.69,h.width=1.09,h.knees=Oe(f=>{let u=i==="6002"?.76*n(f):1.22-1.095*e;return[f*.092,.104+.353*bt(u),-.034-.353*St(u)]}),h.feet=h.knees.map(([f,u,d])=>{let x=i==="6002"?.759*n(Math.sign(f)):-.29-1.11*e;return[f,u-.411*St(x),d-.411*bt(x)]}),h.shoes=Oe(f=>i==="6002"?1.26-.56*n(f):1.86+1.11*e)),h}let s=i==="1182",r=s||i==="0662",o=r||i==="5159"||i==="0630",a=o?.463-(r?.218*e:0):.268,c=Math.asin((a-(s?.065:.191))/(s?.72:1.147)),l={mat:!0,target:[0,.295,.105],yaw:1.25,pitch:.29,width:1.08,radius:.68,hip:[0,a-.365*St(c),0],rot:-Dr+c,head:-.06,hands:Oe(Wo),palms:Oe(Nr),curl:.05};return l.feet=Oe(h=>{if(s)return[h*.105,.221,.701];let f=i==="3501"?n(h):0,u=i==="0630"?n(h):0;return[h*.104,.191+.163*f+.046*u,.818*bt(c)-.002*f-.61*u-(i==="9999"?.083*e:0)]}),l.shoes=Oe(h=>s?-1.34:-.96-(i==="3501"?.35*n(h):0)),l.knees=Oe(h=>[h*.103,-.25,-.047]),i==="9999"&&(l.hip[1]-=.033*e),l.wrists=Oe(h=>[h*(r?.183:.14),.027,o?-.339:-.547]),l.elbows=Oe(h=>o?[h*.29,.16,.021]:[h*.146,.032,-.335]),l}function Av(i){let e=([n,s,r])=>[-n,s,r],t=n=>Array.isArray(n)?[n[0],-n[1],-n[2]]:n;for(let n of["feet","wrists","knees","elbows","hands","palms","shoulders"])i[n]&&(i[n]=i[n].map(s=>s&&e(s)).reverse());i.shoes&&(i.shoes=i.shoes.map(t).reverse()),Array.isArray(i.curl)&&(i.curl=i.curl.slice().reverse()),i.punch&&(i.punch=i.punch.slice().reverse());for(let n of["hip","target"])i[n]&&(i[n]=e(i[n]));for(let n of["rot","chest","head","spine"])i[n]=t(i[n]);for(let n of["chair","pillow"])i[n]&&(i[n]=[...e(i[n]),-(i[n][3]||0)]);return i.yaw&&(i.yaw=-i.yaw),i.matYaw&&(i.matYaw=-i.matYaw),i}function Ev(i,e,t,n=!1){let s=am(i,e,t)||Ho(i,e,t)||pm(i,e,t);if(!s)throw new Error("Missing motion "+i);return n?Av(s):s}var mm=(i,e,t)=>Math.max(e,Math.min(t,i));async function Hw(i,e,t,n=Au(),s){s?.profile&&(n=s.profile);let r=s?.profile==="tsaritsa"||n==="robin"||n==="boothill"||n==="phainon",o=n==="nahida"||r,a=new io,c=new yi(-1,1,1,-1,.01,25),l=new AbortController,h=l.signal,f,u=0,d=.12,x=1,g,m,p,y,M,_=!1,T=!1,b,A,R=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!R)throw Error("WebGL 2 unavailable");let v=new zc({canvas:i,context:R,alpha:!0,antialias:!0}),S=nm(a),C=new Wi(16774894,2.04);C.position.set(-2,4,-3);let F=new Wi(15327487,1.76);F.position.set(2,3,2),a.add(C,F,new wo(16775935,14998783,1.8));let B=new Tt(new xo(.55,100),new zt({color:13352688,opacity:.37,transparent:!0}));B.rotation.x=-Math.PI/2;let L=new Lt;a.add(L),L.add(B);for(let X of[.54,.58]){let Y=new Tt(new yo(X,X+.003,100),new zt({color:11904491,side:Nt}));Y.rotation.x=-Math.PI/2,Y.position.y=.001,L.add(Y)}let V=X=>X===33071?An:X===33648?Hi:Yn,O=s?.kind==="humanoid",z=new ar;O&&z.setURLModifier(()=>{throw Error("External model file")});let N=new Vc(z);N.register(X=>({name:"EmbeddedTexture",async loadTexture(Y){let{source:ve,sampler:pe}=X.json.textures[Y],me=X.json.images[ve],D=X.json.samplers?.[pe],Le=await X.getDependency("bufferView",me.bufferView),be=await createImageBitmap(new Blob([Le],{type:me.mimeType}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),he=new Bt(be);return he.wrapS=V(D?.wrapS),he.wrapT=V(D?.wrapT),he.flipY=!1,he.needsUpdate=!0,he}}));let k=(X,Y)=>i.addEventListener(X,Y,{signal:h,passive:!1});function K(){if(_)return;_=!0,l.abort(),ee.disconnect();let X=new Set;a.traverse(Y=>{Y.isMesh&&(X.add(Y.geometry),X.add(Y.material),X.add(Y.skeleton),Y.material.map&&X.add(Y.material.map))});for(let Y of X)Y?.dispose(),Y?.isTexture&&Y.image?.close?.();v.dispose(),v.forceContextLoss()}function H(){let X=i.clientWidth,Y=i.clientHeight;if(!y||_||!X||!Y)return;let ve=n==="phainon"?Math.min(devicePixelRatio,3,Math.max(2,Math.sqrt(16e5/(X*Y)))):Math.min(devicePixelRatio,2);(X!==b||Y!==A||ve!==v.getPixelRatio())&&(v.setDrawingBufferSize(X,Y,ve),b=X,A=Y);let pe=Math.max(y.radius||1.04,(y.width||(y.mat?1.15:.69))*Y/X,y.mat&&T?Math.max(1.08*Y/X,.56+.59*Math.sin(d)):0)/x;c.top=pe,c.bottom=-pe,c.left=-pe*X/Y,c.right=-c.left,c.updateProjectionMatrix();let me=new P(...y.target||[0,.825,0]);if(!y.mat&&!y.closeup&&x>1){let Le=Li.exercise.value,be=[2,3120,1377,795,8188,5481,10462].includes(Le)?.31:[0,1197,9103,9106,9107,3411,791].includes(Le)?.8:1.3;me.y+=(be-(y.chair&&y.hip[1]<.7?.35:0)-me.y)*(1-1/x)*1.55}let D=m?.fit?Math.max(4,m.fit.top+m.fit.width):4;c.position.set(Math.sin(u)*Math.cos(d),Math.sin(d),-Math.cos(u)*Math.cos(d)).multiplyScalar(D).add(me),c.lookAt(me),v.render(a,c)}let ee=new ResizeObserver(H);ee.observe(i),k("webglcontextlost",X=>{X.preventDefault(),_||e?.()});try{let X=s?await N.parseAsync(O?s.bytes:s,""):await N.loadAsync(new URL(Eu(n),import.meta.url).href);if(g=X.scene,a.add(g),O&&!s.profile)if(p=[],m=Pp(X,s.bones),s.template){let Y=s.template==="male"?{}:null,{shoes:ve}=Tv(Y);gu(g,Y);for(let pe of[-1,1]){let me=g.getObjectByName("J_Bip_"+(pe<0?"L":"R")+"_Foot");me&&du(me,pe,ve)}}else Mp(X),C.intensity=1.45,F.intensity=1.1;else o?(p=[],m=r?_p(X,Li,n):em(X,Li)):(p=gu(g,n),m=Lp(g,n))}catch(X){throw K(),X}function ue(X=3){y&&(T=X!==3,u=[0,Math.PI/2,Math.PI,y.yaw??(y.mat?1.22:.65)][X],d=X===3?y.pitch??(y.mat?.45:.12):y.mat?.31:.11,x=1,t?.(X),H())}function G(X,Y,ve,pe,me,D){let Le=typeof X=="number",be=ve?.5-.5*Math.cos(Y/ve*Math.PI*2):1,he=X;y=D?.lifts?sm(X==="8633",D.lifts):Le?{hip:[0,.94,0],yaw:[.78,.49,2.52,2.91,.15][X],width:X===4?.88:.65}:D?.dancePose??Ev(X,Y,ve,pe),o&&Le&&(y=jp(X,be)),D?.interval&&(y.yaw=D.boxing?.78:.26,y.pitch=.1,y.target=[0,.94,0],y.radius=1.125,y.width=.8),O&&!s.profile&&!s.template&&vp(y,m.fit),L.visible=!y.mat,Li.exercise.value=Number(X),Li.strength.value=me?.76+.24*be:0,Li.side.value=(pe?-1:1)*(y.active??wv(X,Y,ve)),o?m(y,String(X),Y,ve,pe,D):m(Le?X:y,be),S(y);let $=Math.max(0,1-Math.abs((Y+1.38)%4.5-3)/.097),Ee=n?.12:0;for(let I of p)I.morphTargetInfluences[0]=Ee+(1-Ee)*$,n?(I.morphTargetInfluences[1]=.2,I.morphTargetInfluences[2]=.8):I.morphTargetInfluences[1]=.12;let Se=pe!==f;if(f=pe,M!==he&&(M=he,!D?.interval||!T)){ue();return}Se&&!T&&(u=y.yaw??u),H()}let q=new Map;function re(X){x=mm(X*x,.72,2.25),H()}function j(X,Y){T=!0,u+=X,d=mm(d+Y,-.08,1.48),t?.(-1),H()}let fe=()=>{let[X,Y]=q.values();return Math.hypot(X.x-Y.x,X.y-Y.y)};k("pointerdown",X=>{i.setPointerCapture(X.pointerId),q.set(X.pointerId,X)}),k("pointermove",X=>{if(!q.has(X.pointerId))return;let Y=q.get(X.pointerId),ve=q.size===2?fe():0;q.set(X.pointerId,X),ve>0?re(fe()/ve):j((X.x-Y.x)*.012,(X.y-Y.y)*.007)});for(let X of["pointerup","pointercancel","lostpointercapture"])k(X,Y=>q.delete(Y.pointerId));return k("wheel",X=>{X.preventDefault(),re(Math.exp(-X.deltaY*.002))}),k("keydown",X=>{X.key.startsWith("Arrow")&&(X.preventDefault(),j({ArrowRight:.17,ArrowLeft:-.17}[X.key]||0,{ArrowUp:.07,ArrowDown:-.07}[X.key]||0))}),{show:G,view:ue,magnify:re,dispose:K}}export{Hw as createViewer,Ev as pose};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
