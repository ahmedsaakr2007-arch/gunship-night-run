(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Ss={pause:[],resume:[]},me={isNative(){return!!(typeof window<"u"&&(window.Capacitor||window.cordova)||typeof navigator<"u"&&/wv\)/.test(navigator.userAgent||""))},on(s,t){return Ss[s]?(Ss[s].push(t),()=>{const e=Ss[s].indexOf(t);e>=0&&Ss[s].splice(e,1)}):()=>{}},emit(s){(Ss[s]||[]).forEach(t=>t())},pause(){me.emit("pause")},resume(){me.emit("resume")},dpr(s){const t=typeof window<"u"&&window.devicePixelRatio||1;return Math.min(t,s||2)},vibrate(s){try{navigator.vibrate&&me.isNative()&&navigator.vibrate(s)}catch{}}},hi=new Set;me.pauseWith=s=>{hi.has(s)||(hi.add(s),hi.size===1&&me.emit("pause"))};me.resumeWith=s=>{hi.delete(s)&&hi.size===0&&me.emit("resume")};me.clearReason=s=>{hi.delete(s)};me.pauseReasons=()=>Array.from(hi);me.isHeld=()=>hi.size>0;typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.hidden?me.pauseWith("visibility"):me.resumeWith("visibility")});typeof window<"u"&&(window.addEventListener("gunship:pause",()=>me.pauseWith("wrapper")),window.addEventListener("gunship:resume",()=>me.resumeWith("wrapper")));/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qa="169",wu=0,Dc=1,bu=2,mh=1,gh=2,Xn=3,Pn=0,Ke=1,Fe=2,ui=0,Zn=1,Mn=2,Nc=3,Uc=4,Eu=5,Ei=100,Tu=101,Au=102,Ru=103,Cu=104,Pu=200,Iu=201,Lu=202,Du=203,ra=204,oa=205,Nu=206,Uu=207,Fu=208,zu=209,Ou=210,Bu=211,ku=212,Hu=213,Gu=214,aa=0,ca=1,la=2,as=3,ha=4,ua=5,da=6,fa=7,xh=0,Vu=1,Wu=2,di=0,Xu=1,Yu=2,qu=3,_h=4,Ku=5,ju=6,$u=7,Fc="attached",Zu="detached",vh=300,cs=301,ls=302,Gr=303,pa=304,Jr=306,Ii=1e3,ci=1001,Vr=1002,qe=1003,yh=1004,Ds=1005,nn=1006,Nr=1007,jn=1008,Jn=1009,Mh=1010,Sh=1011,Gs=1012,tc=1013,Li=1014,vn=1015,js=1016,ec=1017,nc=1018,hs=1020,wh=35902,bh=1021,Eh=1022,ln=1023,Th=1024,Ah=1025,ns=1026,us=1027,ic=1028,sc=1029,Rh=1030,rc=1031,oc=1033,Ur=33776,Fr=33777,zr=33778,Or=33779,ma=35840,ga=35841,xa=35842,_a=35843,va=36196,ya=37492,Ma=37496,Sa=37808,wa=37809,ba=37810,Ea=37811,Ta=37812,Aa=37813,Ra=37814,Ca=37815,Pa=37816,Ia=37817,La=37818,Da=37819,Na=37820,Ua=37821,Br=36492,Fa=36494,za=36495,Ch=36283,Oa=36284,Ba=36285,ka=36286,Vs=2300,Ws=2301,uo=2302,zc=2400,Oc=2401,Bc=2402,Ju=2500,Qu=0,Ph=1,Ha=2,td=3200,ed=3201,ac=0,nd=1,Kn="",Ae="srgb",Oe="srgb-linear",cc="display-p3",Qr="display-p3-linear",Wr="linear",ve="srgb",Xr="rec709",Yr="p3",Fi=7680,kc=519,id=512,sd=513,rd=514,Ih=515,od=516,ad=517,cd=518,ld=519,Ga=35044,Hc="300 es",$n=2e3,qr=2001;class xs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gc=1234567;const is=Math.PI/180,ds=180/Math.PI;function hn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ue(s,t,e){return Math.max(t,Math.min(e,s))}function lc(s,t){return(s%t+t)%t}function hd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ud(s,t,e){return s!==t?(e-s)/(t-s):0}function zs(s,t,e){return(1-e)*s+e*t}function dd(s,t,e,n){return zs(s,t,1-Math.exp(-e*n))}function fd(s,t=1){return t-Math.abs(lc(s,t*2)-t)}function pd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function md(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function gd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function xd(s,t){return s+Math.random()*(t-s)}function _d(s){return s*(.5-Math.random())}function vd(s){s!==void 0&&(Gc=s);let t=Gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yd(s){return s*is}function Md(s){return s*ds}function Sd(s){return(s&s-1)===0&&s!==0}function wd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ed(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*p,a*l);break;case"YXY":s.set(c*p,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function _n(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Td={DEG2RAD:is,RAD2DEG:ds,generateUUID:hn,clamp:Ue,euclideanModulo:lc,mapLinear:hd,inverseLerp:ud,lerp:zs,damp:dd,pingpong:fd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:xd,randFloatSpread:_d,seededRandom:vd,degToRad:yd,radToDeg:Md,isPowerOfTwo:Sd,ceilPowerOfTwo:wd,floorPowerOfTwo:bd,setQuaternionFromProperEuler:Ed,normalize:de,denormalize:_n};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=i[0],f=i[3],m=i[6],x=i[1],_=i[4],M=i[7],R=i[2],b=i[5],w=i[8];return r[0]=o*v+a*x+c*R,r[3]=o*f+a*_+c*b,r[6]=o*m+a*M+c*w,r[1]=l*v+h*x+u*R,r[4]=l*f+h*_+u*b,r[7]=l*m+h*M+u*w,r[2]=d*v+p*x+g*R,r[5]=d*f+p*_+g*b,r[8]=d*m+p*M+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fo.makeScale(t,e)),this}rotate(t){return this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fo=new Jt;function Lh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Xs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ad(){const s=Xs("canvas");return s.style.display="block",s}const Vc={};function kr(s){s in Vc||(Vc[s]=!0,console.warn(s))}function Rd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wc=new Jt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xc=new Jt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ws={[Oe]:{transfer:Wr,primaries:Xr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Ae]:{transfer:ve,primaries:Xr,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Qr]:{transfer:Wr,primaries:Yr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Xc),fromReference:s=>s.applyMatrix3(Wc)},[cc]:{transfer:ve,primaries:Yr,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Xc),fromReference:s=>s.applyMatrix3(Wc).convertLinearToSRGB()}},Id=new Set([Oe,Qr]),re={enabled:!0,_workingColorSpace:Oe,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Id.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=ws[t].toReference,i=ws[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return ws[s].primaries},getTransfer:function(s){return s===Kn?Wr:ws[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(ws[t].luminanceCoefficients)}};function ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function po(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let zi;class Ld{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zi===void 0&&(zi=Xs("canvas")),zi.width=t.width,zi.height=t.height;const n=zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Dd=0;class Dh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=hn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(mo(i[o].image)):r.push(mo(i[o]))}else r=mo(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function mo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ld.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nd=0;class Ie extends xs{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=ci,i=ci,r=nn,o=jn,a=ln,c=Jn,l=Ie.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=hn(),this.name="",this.source=new Dh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=vh;Ie.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,i=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],v=c[2],f=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,M=(p+1)/2,R=(m+1)/2,b=(h+d)/4,w=(u+v)/4,T=(g+f)/4;return _>M&&_>R?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=w/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=T/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=w/r,i=T/r),this.set(n,i,r,e),this}let x=Math.sqrt((f-g)*(f-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ud extends xs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ie(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Dh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends Ud{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nh extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fd extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==p||h!==g){let f=1-a;const m=c*d+l*p+h*g+u*v,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const R=Math.sqrt(_),b=Math.atan2(R,m*x);f=Math.sin(f*b)/R,a=Math.sin(a*b)/R}const M=a*x;if(c=c*f+d*M,l=l*f+p*M,h=h*f+g*M,u=u*f+v*M,f===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),p=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const go=new L,Yc=new Sn;class Ln{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),er.subVectors(this.max,bs),Oi.subVectors(t.a,bs),Bi.subVectors(t.b,bs),ki.subVectors(t.c,bs),ti.subVectors(Bi,Oi),ei.subVectors(ki,Bi),pi.subVectors(Oi,ki);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-pi.z,pi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,pi.z,0,-pi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-pi.y,pi.x,0];return!xo(e,Oi,Bi,ki,er)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,Oi,Bi,ki,er))?!1:(nr.crossVectors(ti,ei),e=[nr.x,nr.y,nr.z],xo(e,Oi,Bi,ki,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new L,new L,new L,new L,new L,new L,new L,new L],fn=new L,tr=new Ln,Oi=new L,Bi=new L,ki=new L,ti=new L,ei=new L,pi=new L,bs=new L,er=new L,nr=new L,mi=new L;function xo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){mi.fromArray(s,r);const a=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),c=t.dot(mi),l=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const zd=new Ln,Es=new L,_o=new L;class wn{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);const e=Es.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Es,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(_o)),this.expandByPoint(Es.copy(t.center).sub(_o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new L,vo=new L,ir=new L,ni=new L,yo=new L,sr=new L,Mo=new L;class to{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){vo.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(vo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ir),a=ni.dot(this.direction),c=-ni.dot(ir),l=ni.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(vo).addScaledVector(ir,d),p}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,i,r){yo.subVectors(e,t),sr.subVectors(n,t),Mo.crossVectors(yo,sr);let o=this.direction.dot(Mo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ni.subVectors(this.origin,t);const c=a*this.direction.dot(sr.crossVectors(ni,sr));if(c<0)return null;const l=a*this.direction.dot(yo.cross(ni));if(l<0||c+l>o)return null;const h=-a*ni.dot(Mo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,n,i,r,o,a,c,l,h,u,d,p,g,v,f){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,p,g,v,f)}set(t,e,n,i,r,o,a,c,l,h,u,d,p,g,v,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),o=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*c,p=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Od,t,Bd)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ii.crossVectors(n,Qe),ii.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ii.crossVectors(n,Qe)),ii.normalize(),rr.crossVectors(Qe,ii),i[0]=ii.x,i[4]=rr.x,i[8]=Qe.x,i[1]=ii.y,i[5]=rr.y,i[9]=Qe.y,i[2]=ii.z,i[6]=rr.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],f=n[10],m=n[14],x=n[3],_=n[7],M=n[11],R=n[15],b=i[0],w=i[4],T=i[8],N=i[12],y=i[1],S=i[5],U=i[9],P=i[13],z=i[2],F=i[6],B=i[10],A=i[14],O=i[3],Y=i[7],q=i[11],j=i[15];return r[0]=o*b+a*y+c*z+l*O,r[4]=o*w+a*S+c*F+l*Y,r[8]=o*T+a*U+c*B+l*q,r[12]=o*N+a*P+c*A+l*j,r[1]=h*b+u*y+d*z+p*O,r[5]=h*w+u*S+d*F+p*Y,r[9]=h*T+u*U+d*B+p*q,r[13]=h*N+u*P+d*A+p*j,r[2]=g*b+v*y+f*z+m*O,r[6]=g*w+v*S+f*F+m*Y,r[10]=g*T+v*U+f*B+m*q,r[14]=g*N+v*P+f*A+m*j,r[3]=x*b+_*y+M*z+R*O,r[7]=x*w+_*S+M*F+R*Y,r[11]=x*T+_*U+M*B+R*q,r[15]=x*N+_*P+M*A+R*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],f=t[11],m=t[15];return g*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*p-n*c*p)+v*(+e*c*p-e*l*d+r*o*d-i*o*p+i*l*h-r*c*h)+f*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],f=t[14],m=t[15],x=u*f*l-v*d*l+v*c*p-a*f*p-u*c*m+a*d*m,_=g*d*l-h*f*l-g*c*p+o*f*p+h*c*m-o*d*m,M=h*v*l-g*u*l+g*a*p-o*v*p-h*a*m+o*u*m,R=g*u*c-h*v*c-g*a*d+o*v*d+h*a*f-o*u*f,b=e*x+n*_+i*M+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=x*w,t[1]=(v*d*r-u*f*r-v*i*p+n*f*p+u*i*m-n*d*m)*w,t[2]=(a*f*r-v*c*r+v*i*l-n*f*l-a*i*m+n*c*m)*w,t[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*p-n*c*p)*w,t[4]=_*w,t[5]=(h*f*r-g*d*r+g*i*p-e*f*p-h*i*m+e*d*m)*w,t[6]=(g*c*r-o*f*r-g*i*l+e*f*l+o*i*m-e*c*m)*w,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*p+e*c*p)*w,t[8]=M*w,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*m-e*u*m)*w,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*w,t[12]=R*w,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*f+e*u*f)*w,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*f-e*a*f)*w,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*d+e*a*d)*w,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,v=o*h,f=o*u,m=a*u,x=c*l,_=c*h,M=c*u,R=n.x,b=n.y,w=n.z;return i[0]=(1-(v+m))*R,i[1]=(p+M)*R,i[2]=(g-_)*R,i[3]=0,i[4]=(p-M)*b,i[5]=(1-(d+m))*b,i[6]=(f+x)*b,i[7]=0,i[8]=(g+_)*w,i[9]=(f-x)*w,i[10]=(1-(d+v))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Hi.set(i[0],i[1],i[2]).length();const o=Hi.set(i[4],i[5],i[6]).length(),a=Hi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],pn.copy(this);const l=1/r,h=1/o,u=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=$n){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,g;if(a===$n)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=$n){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*l,p=(n+i)*h;let g,v;if(a===$n)g=(o+r)*u,v=-2*u;else if(a===qr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Hi=new L,pn=new Wt,Od=new L(0,0,0),Bd=new L(1,1,1),ii=new L,rr=new L,Qe=new L,qc=new Wt,Kc=new Sn;class un{constructor(t=0,e=0,n=0,i=un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class Uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kd=0;const jc=new L,Gi=new Sn,Bn=new Wt,or=new L,Ts=new L,Hd=new L,Gd=new Sn,$c=new L(1,0,0),Zc=new L(0,1,0),Jc=new L(0,0,1),Qc={type:"added"},Vd={type:"removed"},Vi={type:"childadded",child:null},So={type:"childremoved",child:null};class $t extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$t.DEFAULT_UP.clone();const t=new L,e=new un,n=new Sn,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Jt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=$t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis($c,t)}rotateY(t){return this.rotateOnAxis(Zc,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($c,t)}translateY(t){return this.translateOnAxis(Zc,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Ts,or,this.up):Bn.lookAt(or,Ts,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),Gi.setFromRotationMatrix(Bn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}$t.DEFAULT_UP=new L(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new L,kn=new L,wo=new L,Hn=new L,Wi=new L,Xi=new L,tl=new L,bo=new L,Eo=new L,To=new L,Ao=new ae,Ro=new ae,Co=new ae;class cn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){mn.subVectors(i,e),kn.subVectors(n,e),wo.subVectors(t,e);const o=mn.dot(mn),a=mn.dot(kn),c=mn.dot(wo),l=kn.dot(kn),h=kn.dot(wo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(o,Hn.y),c.addScaledVector(a,Hn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ao.setScalar(0),Ro.setScalar(0),Co.setScalar(0),Ao.fromBufferAttribute(t,e),Ro.fromBufferAttribute(t,n),Co.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ao,r.x),o.addScaledVector(Ro,r.y),o.addScaledVector(Co,r.z),o}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),kn.subVectors(t,e),mn.cross(kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),mn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Wi.subVectors(i,n),Xi.subVectors(r,n),bo.subVectors(t,n);const c=Wi.dot(bo),l=Xi.dot(bo);if(c<=0&&l<=0)return e.copy(n);Eo.subVectors(t,i);const h=Wi.dot(Eo),u=Xi.dot(Eo);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Wi,o);To.subVectors(t,r);const p=Wi.dot(To),g=Xi.dot(To);if(g>=0&&p<=g)return e.copy(r);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Xi,a);const f=h*g-p*u;if(f<=0&&u-h>=0&&p-g>=0)return tl.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(tl,a);const m=1/(f+v+d);return o=v*m,a=d*m,e.copy(n).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Po(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=lc(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Po(o,r,t+1/3),this.g=Po(o,r,t),this.b=Po(o,r,t-1/3)}return re.toWorkingColorSpace(this,i),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){const n=Fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=po(t.r),this.g=po(t.g),this.b=po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return re.fromWorkingColorSpace(ke.copy(this),t),Math.round(Ue(ke.r*255,0,255))*65536+Math.round(Ue(ke.g*255,0,255))*256+Math.round(Ue(ke.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(ke.copy(this),e);const n=ke.r,i=ke.g,r=ke.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Ae){re.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,n=ke.g,i=ke.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(ar);const n=zs(si.h,ar.h,e),i=zs(si.s,ar.s,e),r=zs(si.l,ar.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new Dt;Dt.NAMES=Fh;let Wd=0;class yn extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=Zn,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=oa,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zn&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ra&&(n.blendSrc=this.blendSrc),this.blendDst!==oa&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ge extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new L,cr=new pt;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ga,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ga&&(t.usage=this.usage),t}}class zh extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oh extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xd=0;const rn=new Wt,Io=new $t,Yi=new L,tn=new Ln,As=new Ln,Ne=new L;class Me extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lh(t)?Oh:zh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new se(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(tn.min,As.min),tn.expandByPoint(Ne),Ne.addVectors(tn.max,As.max),tn.expandByPoint(Ne)):(tn.expandByPoint(As.min),tn.expandByPoint(As.max))}tn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(Yi.fromBufferAttribute(t,l),Ne.add(Yi)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new L,c[T]=new L;const l=new L,h=new L,u=new L,d=new pt,p=new pt,g=new pt,v=new L,f=new L;function m(T,N,y){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,N),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(d),g.sub(d);const S=1/(p.x*g.y-g.x*p.y);isFinite(S)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(S),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(S),a[T].add(v),a[N].add(v),a[y].add(v),c[T].add(f),c[N].add(f),c[y].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,N=x.length;T<N;++T){const y=x[T],S=y.start,U=y.count;for(let P=S,z=S+U;P<z;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const _=new L,M=new L,R=new L,b=new L;function w(T){R.fromBufferAttribute(i,T),b.copy(R);const N=a[T];_.copy(N),_.sub(R.multiplyScalar(R.dot(N))).normalize(),M.crossVectors(b,N);const S=M.dot(c[T])<0?-1:1;o.setXYZW(T,_.x,_.y,_.z,S)}for(let T=0,N=x.length;T<N;++T){const y=x[T],S=y.start,U=y.count;for(let P=S,z=S+U;P<z;P+=3)w(t.getX(P+0)),w(t.getX(P+1)),w(t.getX(P+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),f=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,f),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,f),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let p=0,g=0;for(let v=0,f=c.length;v<f;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let m=0;m<h;m++)d[g++]=l[p++]}return new we(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const el=new Wt,gi=new to,lr=new wn,nl=new L,hr=new L,ur=new L,dr=new L,Lo=new L,fr=new L,il=new L,pr=new L;class ft extends $t{constructor(t=new Me,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Lo.fromBufferAttribute(u,t),o?fr.addScaledVector(Lo,h):fr.addScaledVector(Lo.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(lr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(lr,nl)===null||gi.origin.distanceToSquared(nl)>(t.far-t.near)**2))&&(el.copy(r).invert(),gi.copy(t.ray).applyMatrix4(el),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const f=d[g],m=o[f.materialIndex],x=Math.max(f.start,p.start),_=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,R=_;M<R;M+=3){const b=a.getX(M),w=a.getX(M+1),T=a.getX(M+2);i=mr(this,m,t,n,l,h,u,b,w,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){const x=a.getX(f),_=a.getX(f+1),M=a.getX(f+2);i=mr(this,o,t,n,l,h,u,x,_,M),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const f=d[g],m=o[f.materialIndex],x=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,R=_;M<R;M+=3){const b=M,w=M+1,T=M+2;i=mr(this,m,t,n,l,h,u,b,w,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){const x=f,_=f+1,M=f+2;i=mr(this,o,t,n,l,h,u,x,_,M),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}}function Yd(s,t,e,n,i,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Pn,a),c===null)return null;pr.copy(a),pr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:s}}function mr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,hr),s.getVertexPosition(c,ur),s.getVertexPosition(l,dr);const h=Yd(s,t,e,n,hr,ur,dr,il);if(h){const u=new L;cn.getBarycoord(il,hr,ur,dr,u),i&&(h.uv=cn.getInterpolatedAttribute(i,a,c,l,u,new pt)),r&&(h.uv1=cn.getInterpolatedAttribute(r,a,c,l,u,new pt)),o&&(h.normal=cn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new L,materialIndex:0};cn.getNormal(hr,ur,dr,d.normal),h.face=d,h.barycoord=u}return h}class ne extends Me{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(v,f,m,x,_,M,R,b,w,T,N){const y=M/w,S=R/T,U=M/2,P=R/2,z=b/2,F=w+1,B=T+1;let A=0,O=0;const Y=new L;for(let q=0;q<B;q++){const j=q*S-P;for(let at=0;at<F;at++){const et=at*y-U;Y[v]=et*x,Y[f]=j*_,Y[m]=z,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[f]=0,Y[m]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(at/w),u.push(1-q/T),A+=1}}for(let q=0;q<T;q++)for(let j=0;j<w;j++){const at=d+j+F*q,et=d+j+F*(q+1),V=d+(j+1)+F*(q+1),K=d+(j+1)+F*q;c.push(at,et,K),c.push(et,V,K),O+=6}a.addGroup(p,O,N),p+=O,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){const t={};for(let e=0;e<s.length;e++){const n=fs(s[e]);for(const i in n)t[i]=n[i]}return t}function qd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Kd={clone:fs,merge:We};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=$d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kh extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new L,sl=new pt,rl=new pt;class Xe extends kh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ds*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ds*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,sl,rl),e.subVectors(rl,sl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(is*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qi=-90,Ki=1;class Zd extends $t{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xe(qi,Ki,t,e);i.layers=this.layers,this.add(i);const r=new Xe(qi,Ki,t,e);r.layers=this.layers,this.add(r);const o=new Xe(qi,Ki,t,e);o.layers=this.layers,this.add(o);const a=new Xe(qi,Ki,t,e);a.layers=this.layers,this.add(a);const c=new Xe(qi,Ki,t,e);c.layers=this.layers,this.add(c);const l=new Xe(qi,Ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hh extends Ie{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:cs,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jd extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Hh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ne(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ui});r.uniforms.tEquirect.value=e;const o=new ft(i,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=nn),new Zd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Do=new L,Qd=new L,tf=new Jt;class Si{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Do.subVectors(n,e).cross(Qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Do),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tf.getNormalMatrix(t),i=this.coplanarPoint(Do).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new wn,gr=new L;class hc{constructor(t=new Si,e=new Si,n=new Si,i=new Si,r=new Si,o=new Si){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],v=i[10],f=i[11],m=i[12],x=i[13],_=i[14],M=i[15];if(n[0].setComponents(c-r,d-l,f-p,M-m).normalize(),n[1].setComponents(c+r,d+l,f+p,M+m).normalize(),n[2].setComponents(c+o,d+h,f+g,M+x).normalize(),n[3].setComponents(c-o,d-h,f-g,M-x).normalize(),n[4].setComponents(c-a,d-u,f-v,M-_).normalize(),e===$n)n[5].setComponents(c+a,d+u,f+v,M+_).normalize();else if(e===qr)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(gr.x=i.normal.x>0?t.max.x:t.min.x,gr.y=i.normal.y>0?t.max.y:t.min.y,gr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ef(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class He extends Me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],v=[],f=[];for(let m=0;m<h;m++){const x=m*d-o;for(let _=0;_<l;_++){const M=_*u-r;g.push(M,-x,0),v.push(0,0,1),f.push(_/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const _=x+l*m,M=x+l*(m+1),R=x+1+l*(m+1),b=x+1+l*m;p.push(_,M,b),p.push(M,R,b)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.width,t.height,t.widthSegments,t.heightSegments)}}var nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,xf=`#ifdef USE_BUMPMAP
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tf=`#define PI 3.141592653589793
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
} // validated`,Af=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rf=`vec3 transformedNormal = objectNormal;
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
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,If=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wf=`#ifdef USE_GRADIENTMAP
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
}`,Xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kf=`uniform bool receiveShadow;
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
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,lm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,bm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Tm=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Cm=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:of,alphatest_fragment:af,alphatest_pars_fragment:cf,aomap_fragment:lf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:df,begin_vertex:ff,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:xf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:wf,color_pars_vertex:bf,color_vertex:Ef,common:Tf,cube_uv_reflection_fragment:Af,defaultnormal_vertex:Rf,displacementmap_pars_vertex:Cf,displacementmap_vertex:Pf,emissivemap_fragment:If,emissivemap_pars_fragment:Lf,colorspace_fragment:Df,colorspace_pars_fragment:Nf,envmap_fragment:Uf,envmap_common_pars_fragment:Ff,envmap_pars_fragment:zf,envmap_pars_vertex:Of,envmap_physical_pars_fragment:jf,envmap_vertex:Bf,fog_vertex:kf,fog_pars_vertex:Hf,fog_fragment:Gf,fog_pars_fragment:Vf,gradientmap_pars_fragment:Wf,lightmap_pars_fragment:Xf,lights_lambert_fragment:Yf,lights_lambert_pars_fragment:qf,lights_pars_begin:Kf,lights_toon_fragment:$f,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Qf,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:ap,logdepthbuf_vertex:cp,map_fragment:lp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:fp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:xp,morphtarget_pars_vertex:_p,morphtarget_vertex:vp,normal_fragment_begin:yp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:wp,normal_vertex:bp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Pp,packing:Ip,premultiplied_alpha_fragment:Lp,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:Bp,shadowmap_vertex:kp,shadowmask_pars_fragment:Hp,skinbase_vertex:Gp,skinning_pars_vertex:Vp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:Yp,specularmap_pars_fragment:qp,tonemapping_fragment:Kp,tonemapping_pars_fragment:jp,transmission_fragment:$p,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:Qp,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:om,cube_frag:am,depth_vert:cm,depth_frag:lm,distanceRGBA_vert:hm,distanceRGBA_frag:um,equirect_vert:dm,equirect_frag:fm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:xm,meshlambert_vert:_m,meshlambert_frag:vm,meshmatcap_vert:ym,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:bm,meshphong_frag:Em,meshphysical_vert:Tm,meshphysical_frag:Am,meshtoon_vert:Rm,meshtoon_frag:Cm,points_vert:Pm,points_frag:Im,shadow_vert:Lm,shadow_frag:Dm,sprite_vert:Nm,sprite_frag:Um},Mt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Tn={basic:{uniforms:We([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:We([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:We([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:We([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:We([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:We([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:We([Mt.points,Mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:We([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:We([Mt.common,Mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:We([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:We([Mt.sprite,Mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:We([Mt.common,Mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:We([Mt.lights,Mt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Tn.physical={uniforms:We([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const xr={r:0,b:0,g:0},_i=new un,Fm=new Wt;function zm(s,t,e,n,i,r,o){const a=new Dt(0);let c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const M=g(x);M===null?m(a,c):M&&M.isColor&&(m(M,1),_=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function f(x,_){const M=g(_);M&&(M.isCubeTexture||M.mapping===Jr)?(h===void 0&&(h=new ft(new ne(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:fs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),_i.copy(_.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(_i)),h.material.toneMapped=re.getTransfer(M.colorSpace)!==ve,(u!==M||d!==M.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ft(new He(2,2),new In({name:"BackgroundMaterial",uniforms:fs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=re.getTransfer(M.colorSpace)!==ve,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,p=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(xr,Bh(s)),n.buffers.color.setClear(xr.r,xr.g,xr.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:f}}function Om(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,S,U,P,z){let F=!1;const B=u(P,U,S);r!==B&&(r=B,l(r.object)),F=p(y,P,U,z),F&&g(y,P,U,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(y,S,U,P),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,S,U){const P=U.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let F=z[S.id];F===void 0&&(F={},z[S.id]=F);let B=F[P];return B===void 0&&(B=d(c()),F[P]=B),B}function d(y){const S=[],U=[],P=[];for(let z=0;z<e;z++)S[z]=0,U[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:U,attributeDivisors:P,object:y,attributes:{},index:null}}function p(y,S,U,P){const z=r.attributes,F=S.attributes;let B=0;const A=U.getAttributes();for(const O in A)if(A[O].location>=0){const q=z[O];let j=F[O];if(j===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),q===void 0||q.attribute!==j||j&&q.data!==j.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function g(y,S,U,P){const z={},F=S.attributes;let B=0;const A=U.getAttributes();for(const O in A)if(A[O].location>=0){let q=F[O];q===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));const j={};j.attribute=q,q&&q.data&&(j.data=q.data),z[O]=j,B++}r.attributes=z,r.attributesNum=B,r.index=P}function v(){const y=r.newAttributes;for(let S=0,U=y.length;S<U;S++)y[S]=0}function f(y){m(y,0)}function m(y,S){const U=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;U[y]=1,P[y]===0&&(s.enableVertexAttribArray(y),P[y]=1),z[y]!==S&&(s.vertexAttribDivisor(y,S),z[y]=S)}function x(){const y=r.newAttributes,S=r.enabledAttributes;for(let U=0,P=S.length;U<P;U++)S[U]!==y[U]&&(s.disableVertexAttribArray(U),S[U]=0)}function _(y,S,U,P,z,F,B){B===!0?s.vertexAttribIPointer(y,S,U,z,F):s.vertexAttribPointer(y,S,U,P,z,F)}function M(y,S,U,P){v();const z=P.attributes,F=U.getAttributes(),B=S.defaultAttributeValues;for(const A in F){const O=F[A];if(O.location>=0){let Y=z[A];if(Y===void 0&&(A==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),A==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){const q=Y.normalized,j=Y.itemSize,at=t.get(Y);if(at===void 0)continue;const et=at.buffer,V=at.type,K=at.bytesPerElement,ct=V===s.INT||V===s.UNSIGNED_INT||Y.gpuType===tc;if(Y.isInterleavedBufferAttribute){const ut=Y.data,It=ut.stride,Rt=Y.offset;if(ut.isInstancedInterleavedBuffer){for(let Gt=0;Gt<O.locationSize;Gt++)m(O.location+Gt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Gt=0;Gt<O.locationSize;Gt++)f(O.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Gt=0;Gt<O.locationSize;Gt++)_(O.location+Gt,j/O.locationSize,V,q,It*K,(Rt+j/O.locationSize*Gt)*K,ct)}else{if(Y.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut,Y.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ut=0;ut<O.locationSize;ut++)f(O.location+ut);s.bindBuffer(s.ARRAY_BUFFER,et);for(let ut=0;ut<O.locationSize;ut++)_(O.location+ut,j/O.locationSize,V,q,j*K,j/O.locationSize*ut*K,ct)}}else if(B!==void 0){const q=B[A];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(O.location,q);break;case 3:s.vertexAttrib3fv(O.location,q);break;case 4:s.vertexAttrib4fv(O.location,q);break;default:s.vertexAttrib1fv(O.location,q)}}}}x()}function R(){T();for(const y in n){const S=n[y];for(const U in S){const P=S[U];for(const z in P)h(P[z].object),delete P[z];delete S[U]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const S=n[y.id];for(const U in S){const P=S[U];for(const z in P)h(P[z].object),delete P[z];delete S[U]}delete n[y.id]}function w(y){for(const S in n){const U=n[S];if(U[y.id]===void 0)continue;const P=U[y.id];for(const z in P)h(P[z].object),delete P[z];delete U[y.id]}}function T(){N(),o=!0,r!==i&&(r=i,l(r.object))}function N(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:f,disableUnusedAttributes:x}}function Bm(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v];for(let v=0;v<d.length;v++)e.update(g,n,d[v])}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function km(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==ln&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const T=w===js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Jn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==vn&&!T)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){const w=t.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}const p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),f=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:R,maxSamples:b}}function Hm(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Si,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!f)r?h(null):l();else{const x=r?0:n,_=x*4;let M=m.clippingState||null;c.value=M,M=h(g,d,_,p);for(let R=0;R!==_;++R)M[R]=e[R];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let f=null;if(v!==0){if(f=c.value,g!==!0||f===null){const m=p+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let _=0,M=p;_!==v;++_,M+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(f,M),f[M+3]=o.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function Gm(s){let t=new WeakMap;function e(o,a){return a===Gr?o.mapping=cs:a===pa&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Gr||a===pa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Jd(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class uc extends kh{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ts=4,ol=[.125,.215,.35,.446,.526,.582],Ti=20,No=new uc,al=new Dt;let Uo=null,Fo=0,zo=0,Oo=!1;const wi=(1+Math.sqrt(5))/2,ji=1/wi,cl=[new L(-wi,ji,0),new L(wi,ji,0),new L(-ji,0,wi),new L(ji,0,wi),new L(0,wi,-ji),new L(0,wi,ji),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Va{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Uo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uo,Fo,zo),this._renderer.xr.enabled=Oo,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cs||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:js,format:ln,colorSpace:Oe,depthBuffer:!1},i=ll(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ll(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vm(r)),this._blurMaterial=Wm(r,t,e)}return i}_compileMaterial(t){const e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,No)}_sceneToCubeUV(t,e,n,i){const a=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(al),h.toneMapping=di,h.autoClear=!1;const p=new ge({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new ft(new ne,p);let v=!1;const f=t.background;f?f.isColor&&(p.color.copy(f),t.background=null,v=!0):(p.color.copy(al),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const _=this._cubeSize;_r(i,x*_,m>2?_:0,_,_),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===cs||t.mapping===ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;_r(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,No)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cl[(i-r-1)%cl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ft(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ti-1),v=r/g,f=isFinite(r)?1+Math.floor(h*v):Ti;f>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ti}`);const m=[];let x=0;for(let w=0;w<Ti;++w){const T=w/v,N=Math.exp(-T*T/2);m.push(N),w===0?x+=N:w<f&&(x+=2*N)}for(let w=0;w<m.length;w++)m[w]=m[w]/x;d.envMap.value=t.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;const M=this._sizeLods[i],R=3*M*(i>_-ts?i-_+ts:0),b=4*(this._cubeSize-M);_r(e,R,b,3*M,2*M),c.setRenderTarget(e),c.render(u,No)}}function Vm(s){const t=[],e=[],n=[];let i=s;const r=s-ts+1+ol.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ts?c=ol[o-s+ts-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,f=2,m=1,x=new Float32Array(v*g*p),_=new Float32Array(f*g*p),M=new Float32Array(m*g*p);for(let b=0;b<p;b++){const w=b%3*2/3-1,T=b>2?0:-1,N=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];x.set(N,v*g*b),_.set(d,f*g*b);const y=[b,b,b,b,b,b];M.set(y,m*g*b)}const R=new Me;R.setAttribute("position",new we(x,v)),R.setAttribute("uv",new we(_,f)),R.setAttribute("faceIndex",new we(M,m)),t.push(R),i>ts&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ll(s,t,e){const n=new Di(s,t,e);return n.texture.mapping=Jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Wm(s,t,e){const n=new Float32Array(Ti),i=new L(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:dc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function hl(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function ul(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function Xm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Gr||c===pa,h=c===cs||c===ls;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Va(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Va(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ym(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function qm(s,t,e,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let f=0,m=v.length;f<m;f++)t.remove(v[f])}d.removeEventListener("dispose",o),delete i[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const g in d)t.update(d[g],s.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let f=0,m=v.length;f<m;f++)t.update(v[f],s.ARRAY_BUFFER)}}function l(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const x=p.array;v=p.version;for(let _=0,M=x.length;_<M;_+=3){const R=x[_+0],b=x[_+1],w=x[_+2];d.push(R,b,b,w,w,R)}}else if(g!==void 0){const x=g.array;v=g.version;for(let _=0,M=x.length/3-1;_<M;_+=3){const R=_+0,b=_+1,w=_+2;d.push(R,b,b,w,w,R)}}else return;const f=new(Lh(d)?Oh:zh)(d,1);f.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,f)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Km(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){s.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];e.update(f,n,1)}function u(d,p,g,v){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)l(d[m]/o,p[m],v[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=p[x];for(let x=0;x<v.length;x++)e.update(m,n,v[x])}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $m(s,t,e){const n=new WeakMap,i=new ae;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),f===!0&&(M=3);let R=a.attributes.position.count*M,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const w=new Float32Array(R*b*4*u),T=new Nh(w,R,b,u);T.type=vn,T.needsUpdate=!0;const N=M*4;for(let S=0;S<u;S++){const U=m[S],P=x[S],z=_[S],F=R*b*4*S;for(let B=0;B<U.count;B++){const A=B*N;g===!0&&(i.fromBufferAttribute(U,B),w[F+A+0]=i.x,w[F+A+1]=i.y,w[F+A+2]=i.z,w[F+A+3]=0),v===!0&&(i.fromBufferAttribute(P,B),w[F+A+4]=i.x,w[F+A+5]=i.y,w[F+A+6]=i.z,w[F+A+7]=0),f===!0&&(i.fromBufferAttribute(z,B),w[F+A+8]=i.x,w[F+A+9]=i.y,w[F+A+10]=i.z,w[F+A+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new pt(R,b)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let f=0;f<l.length;f++)g+=l[f];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Zm(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Vh extends Ie{constructor(t,e,n,i,r,o,a,c,l,h=ns){if(h!==ns&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Li),n===void 0&&h===us&&(n=hs),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qe,this.minFilter=c!==void 0?c:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Wh=new Ie,dl=new Vh(1,1),Xh=new Nh,Yh=new Fd,qh=new Hh,fl=[],pl=[],ml=new Float32Array(16),gl=new Float32Array(9),xl=new Float32Array(4);function _s(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=fl[i];if(r===void 0&&(r=new Float32Array(i),fl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function De(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function eo(s,t){let e=pl[t];e===void 0&&(e=new Int32Array(t),pl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Jm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),De(e,t)}}function t0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),De(e,t)}}function e0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),De(e,t)}}function n0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;xl.set(n),s.uniformMatrix2fv(this.addr,!1,xl),De(e,n)}}function i0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;gl.set(n),s.uniformMatrix3fv(this.addr,!1,gl),De(e,n)}}function s0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;ml.set(n),s.uniformMatrix4fv(this.addr,!1,ml),De(e,n)}}function r0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function o0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),De(e,t)}}function a0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),De(e,t)}}function c0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),De(e,t)}}function l0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function h0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),De(e,t)}}function u0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),De(e,t)}}function d0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),De(e,t)}}function f0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(dl.compareFunction=Ih,r=dl):r=Wh,e.setTexture2D(t||r,i)}function p0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Yh,i)}function m0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||qh,i)}function g0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Xh,i)}function x0(s){switch(s){case 5126:return Jm;case 35664:return Qm;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return a0;case 35669:case 35673:return c0;case 5125:return l0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}function _0(s,t){s.uniform1fv(this.addr,t)}function v0(s,t){const e=_s(t,this.size,2);s.uniform2fv(this.addr,e)}function y0(s,t){const e=_s(t,this.size,3);s.uniform3fv(this.addr,e)}function M0(s,t){const e=_s(t,this.size,4);s.uniform4fv(this.addr,e)}function S0(s,t){const e=_s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function w0(s,t){const e=_s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function b0(s,t){const e=_s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function E0(s,t){s.uniform1iv(this.addr,t)}function T0(s,t){s.uniform2iv(this.addr,t)}function A0(s,t){s.uniform3iv(this.addr,t)}function R0(s,t){s.uniform4iv(this.addr,t)}function C0(s,t){s.uniform1uiv(this.addr,t)}function P0(s,t){s.uniform2uiv(this.addr,t)}function I0(s,t){s.uniform3uiv(this.addr,t)}function L0(s,t){s.uniform4uiv(this.addr,t)}function D0(s,t,e){const n=this.cache,i=t.length,r=eo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Wh,r[o])}function N0(s,t,e){const n=this.cache,i=t.length,r=eo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Yh,r[o])}function U0(s,t,e){const n=this.cache,i=t.length,r=eo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||qh,r[o])}function F0(s,t,e){const n=this.cache,i=t.length,r=eo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Xh,r[o])}function z0(s){switch(s){case 5126:return _0;case 35664:return v0;case 35665:return y0;case 35666:return M0;case 35674:return S0;case 35675:return w0;case 35676:return b0;case 5124:case 35670:return E0;case 35667:case 35671:return T0;case 35668:case 35672:return A0;case 35669:case 35673:return R0;case 5125:return C0;case 36294:return P0;case 36295:return I0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return F0}}class O0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x0(e.type)}}class B0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z0(e.type)}}class k0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Bo=/(\w+)(\])?(\[|\.)?/g;function _l(s,t){s.seq.push(t),s.map[t.id]=t}function H0(s,t,e){const n=s.name,i=n.length;for(Bo.lastIndex=0;;){const r=Bo.exec(n),o=Bo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){_l(e,l===void 0?new O0(a,s,t):new B0(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new k0(a),_l(e,u)),e=u}}}class Hr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);H0(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function vl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const G0=37297;let V0=0;function W0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function X0(s){const t=re.getPrimaries(re.workingColorSpace),e=re.getPrimaries(s);let n;switch(t===e?n="":t===Yr&&e===Xr?n="LinearDisplayP3ToLinearSRGB":t===Xr&&e===Yr&&(n="LinearSRGBToLinearDisplayP3"),s){case Oe:case Qr:return[n,"LinearTransferOETF"];case Ae:case cc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function yl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+W0(s.getShaderSource(t),o)}else return i}function Y0(s,t){const e=X0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function q0(s,t){let e;switch(t){case Xu:e="Linear";break;case Yu:e="Reinhard";break;case qu:e="Cineon";break;case _h:e="ACESFilmic";break;case ju:e="AgX";break;case $u:e="Neutral";break;case Ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vr=new L;function K0(){re.getLuminanceCoefficients(vr);const s=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function $0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ns(s){return s!==""}function Ml(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wa(s){return s.replace(J0,tg)}const Q0=new Map;function tg(s,t){let e=Zt[t];if(e===void 0){const n=Q0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wa(e)}const eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(s){return s.replace(eg,ng)}function ng(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bl(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ig(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===mh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===gh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function sg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case cs:case ls:t="ENVMAP_TYPE_CUBE";break;case Jr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function og(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xh:t="ENVMAP_BLENDING_MULTIPLY";break;case Vu:t="ENVMAP_BLENDING_MIX";break;case Wu:t="ENVMAP_BLENDING_ADD";break}return t}function ag(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function cg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=ig(e),l=sg(e),h=rg(e),u=og(e),d=ag(e),p=j0(e),g=$0(r),v=i.createProgram();let f,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ns).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ns).join(`
`),m.length>0&&(m+=`
`)):(f=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),m=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Zt.tonemapping_pars_fragment:"",e.toneMapping!==di?q0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Y0("linearToOutputTexel",e.outputColorSpace),K0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ns).join(`
`)),o=Wa(o),o=Ml(o,e),o=Sl(o,e),a=Wa(a),a=Ml(a,e),a=Sl(a,e),o=wl(o),a=wl(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=x+f+o,M=x+m+a,R=vl(i,i.VERTEX_SHADER,_),b=vl(i,i.FRAGMENT_SHADER,M);i.attachShader(v,R),i.attachShader(v,b),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function w(S){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),P=i.getShaderInfoLog(R).trim(),z=i.getShaderInfoLog(b).trim();let F=!0,B=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,R,b);else{const A=yl(i,R,"vertex"),O=yl(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+A+`
`+O)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(P===""||z==="")&&(B=!1);B&&(S.diagnostics={runnable:F,programLog:U,vertexShader:{log:P,prefix:f},fragmentShader:{log:z,prefix:m}})}i.deleteShader(R),i.deleteShader(b),T=new Hr(i,v),N=Z0(i,v)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let N;this.getAttributes=function(){return N===void 0&&w(this),N};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,G0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=b,this}let lg=0;class hg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ug(t),e.set(t,n)),n}}class ug{constructor(t){this.id=lg++,this.code=t,this.usedTimes=0}}function dg(s,t,e,n,i,r,o){const a=new Uh,c=new hg,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.reverseDepthBuffer,p=i.vertexTextures;let g=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,U,P,z){const F=P.fog,B=z.geometry,A=y.isMeshStandardMaterial?P.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||A),Y=O&&O.mapping===Jr?O.image.height:null,q=v[y.type];y.precision!==null&&(g=i.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));const j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,at=j!==void 0?j.length:0;let et=0;B.morphAttributes.position!==void 0&&(et=1),B.morphAttributes.normal!==void 0&&(et=2),B.morphAttributes.color!==void 0&&(et=3);let V,K,ct,ut;if(q){const $e=Tn[q];V=$e.vertexShader,K=$e.fragmentShader}else V=y.vertexShader,K=y.fragmentShader,c.update(y),ct=c.getVertexShaderID(y),ut=c.getFragmentShaderID(y);const It=s.getRenderTarget(),Rt=z.isInstancedMesh===!0,Gt=z.isBatchedMesh===!0,qt=!!y.map,it=!!y.matcap,I=!!O,dt=!!y.aoMap,gt=!!y.lightMap,ht=!!y.bumpMap,mt=!!y.normalMap,Ct=!!y.displacementMap,vt=!!y.emissiveMap,D=!!y.metalnessMap,E=!!y.roughnessMap,X=y.anisotropy>0,nt=y.clearcoat>0,rt=y.dispersion>0,k=y.iridescence>0,Q=y.sheen>0,tt=y.transmission>0,lt=X&&!!y.anisotropyMap,At=nt&&!!y.clearcoatMap,ot=nt&&!!y.clearcoatNormalMap,yt=nt&&!!y.clearcoatRoughnessMap,Ot=k&&!!y.iridescenceMap,Bt=k&&!!y.iridescenceThicknessMap,Et=Q&&!!y.sheenColorMap,Qt=Q&&!!y.sheenRoughnessMap,jt=!!y.specularMap,Vt=!!y.specularColorMap,H=!!y.specularIntensityMap,_t=tt&&!!y.transmissionMap,J=tt&&!!y.thicknessMap,st=!!y.gradientMap,St=!!y.alphaMap,bt=y.alphaTest>0,ie=!!y.alphaHash,Re=!!y.extensions;let je=di;y.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(je=s.toneMapping);const oe={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:K,defines:y.defines,customVertexShaderID:ct,customFragmentShaderID:ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Gt,batchingColor:Gt&&z._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&z.instanceColor!==null,instancingMorph:Rt&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Oe,alphaToCoverage:!!y.alphaToCoverage,map:qt,matcap:it,envMap:I,envMapMode:I&&O.mapping,envMapCubeUVHeight:Y,aoMap:dt,lightMap:gt,bumpMap:ht,normalMap:mt,displacementMap:p&&Ct,emissiveMap:vt,normalMapObjectSpace:mt&&y.normalMapType===nd,normalMapTangentSpace:mt&&y.normalMapType===ac,metalnessMap:D,roughnessMap:E,anisotropy:X,anisotropyMap:lt,clearcoat:nt,clearcoatMap:At,clearcoatNormalMap:ot,clearcoatRoughnessMap:yt,dispersion:rt,iridescence:k,iridescenceMap:Ot,iridescenceThicknessMap:Bt,sheen:Q,sheenColorMap:Et,sheenRoughnessMap:Qt,specularMap:jt,specularColorMap:Vt,specularIntensityMap:H,transmission:tt,transmissionMap:_t,thicknessMap:J,gradientMap:st,opaque:y.transparent===!1&&y.blending===Zn&&y.alphaToCoverage===!1,alphaMap:St,alphaTest:bt,alphaHash:ie,combine:y.combine,mapUv:qt&&f(y.map.channel),aoMapUv:dt&&f(y.aoMap.channel),lightMapUv:gt&&f(y.lightMap.channel),bumpMapUv:ht&&f(y.bumpMap.channel),normalMapUv:mt&&f(y.normalMap.channel),displacementMapUv:Ct&&f(y.displacementMap.channel),emissiveMapUv:vt&&f(y.emissiveMap.channel),metalnessMapUv:D&&f(y.metalnessMap.channel),roughnessMapUv:E&&f(y.roughnessMap.channel),anisotropyMapUv:lt&&f(y.anisotropyMap.channel),clearcoatMapUv:At&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:ot&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&f(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&f(y.sheenRoughnessMap.channel),specularMapUv:jt&&f(y.specularMap.channel),specularColorMapUv:Vt&&f(y.specularColorMap.channel),specularIntensityMapUv:H&&f(y.specularIntensityMap.channel),transmissionMapUv:_t&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:St&&f(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(mt||X),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!B.attributes.uv&&(qt||St),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:z.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:je,decodeVideoTexture:qt&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Fe,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Re&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&y.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function x(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const U in y.defines)S.push(U),S.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(_(S,y),M(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function _(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),y.push(a.mask)}function R(y){const S=v[y.type];let U;if(S){const P=Tn[S];U=Kd.clone(P.uniforms)}else U=y.uniforms;return U}function b(y,S){let U;for(let P=0,z=h.length;P<z;P++){const F=h[P];if(F.cacheKey===S){U=F,++U.usedTimes;break}}return U===void 0&&(U=new cg(s,S,y,r),h.push(U)),U}function w(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function T(y){c.remove(y)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:R,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:N}}function fg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function pg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function El(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,p,g,v,f){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:f},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=f),t++,m}function a(u,d,p,g,v,f){const m=o(u,d,p,g,v,f);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):e.push(m)}function c(u,d,p,g,v,f){const m=o(u,d,p,g,v,f);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||pg),n.length>1&&n.sort(d||El),i.length>1&&i.sort(d||El)}function h(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function mg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Tl,s.set(n,[o])):i>=r.length?(o=new Tl,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function gg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Dt};break;case"SpotLight":e={position:new L,direction:new L,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function xg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let _g=0;function vg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yg(s){const t=new gg,e=xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new Wt,o=new Wt;function a(l){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,x=0,_=0,M=0,R=0,b=0,w=0;l.sort(vg);for(let N=0,y=l.length;N<y;N++){const S=l[N],U=S.color,P=S.intensity,z=S.distance,F=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=U.r*P,u+=U.g*P,d+=U.b*P;else if(S.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(S.sh.coefficients[B],P);w++}else if(S.isDirectionalLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const A=S.shadow,O=e.get(S);O.shadowIntensity=A.intensity,O.shadowBias=A.bias,O.shadowNormalBias=A.normalBias,O.shadowRadius=A.radius,O.shadowMapSize=A.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=S.shadow.matrix,x++}n.directional[p]=B,p++}else if(S.isSpotLight){const B=t.get(S);B.position.setFromMatrixPosition(S.matrixWorld),B.color.copy(U).multiplyScalar(P),B.distance=z,B.coneCos=Math.cos(S.angle),B.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),B.decay=S.decay,n.spot[v]=B;const A=S.shadow;if(S.map&&(n.spotLightMap[R]=S.map,R++,A.updateMatrices(S),S.castShadow&&b++),n.spotLightMatrix[v]=A.matrix,S.castShadow){const O=e.get(S);O.shadowIntensity=A.intensity,O.shadowBias=A.bias,O.shadowNormalBias=A.normalBias,O.shadowRadius=A.radius,O.shadowMapSize=A.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=F,M++}v++}else if(S.isRectAreaLight){const B=t.get(S);B.color.copy(U).multiplyScalar(P),B.halfWidth.set(S.width*.5,0,0),B.halfHeight.set(0,S.height*.5,0),n.rectArea[f]=B,f++}else if(S.isPointLight){const B=t.get(S);if(B.color.copy(S.color).multiplyScalar(S.intensity),B.distance=S.distance,B.decay=S.decay,S.castShadow){const A=S.shadow,O=e.get(S);O.shadowIntensity=A.intensity,O.shadowBias=A.bias,O.shadowNormalBias=A.normalBias,O.shadowRadius=A.radius,O.shadowMapSize=A.mapSize,O.shadowCameraNear=A.camera.near,O.shadowCameraFar=A.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=S.shadow.matrix,_++}n.point[g]=B,g++}else if(S.isHemisphereLight){const B=t.get(S);B.skyColor.copy(S.color).multiplyScalar(P),B.groundColor.copy(S.groundColor).multiplyScalar(P),n.hemi[m]=B,m++}}f>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const T=n.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==f||T.hemiLength!==m||T.numDirectionalShadows!==x||T.numPointShadows!==_||T.numSpotShadows!==M||T.numSpotMaps!==R||T.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,T.directionalLength=p,T.pointLength=g,T.spotLength=v,T.rectAreaLength=f,T.hemiLength=m,T.numDirectionalShadows=x,T.numPointShadows=_,T.numSpotShadows=M,T.numSpotMaps=R,T.numLightProbes=w,n.version=_g++)}function c(l,h){let u=0,d=0,p=0,g=0,v=0;const f=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const _=l[m];if(_.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(f),u++}else if(_.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(f),p++}else if(_.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(f),d++}else if(_.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(f),v++}}}return{setup:a,setupView:c,state:n}}function Al(s){const t=new yg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Mg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Al(s),t.set(i,[a])):r>=o.length?(a=new Al(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Sg extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wg extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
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
}`;function Tg(s,t,e){let n=new hc;const i=new pt,r=new pt,o=new ae,a=new Sg({depthPacking:ed}),c=new wg,l={},h=e.maxTextureSize,u={[Pn]:Ke,[Ke]:Pn,[Fe]:Fe},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:bg,fragmentShader:Eg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ft(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mh;let m=this.type;this.render=function(b,w,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;const N=s.getRenderTarget(),y=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),U=s.state;U.setBlending(ui),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const P=m!==Xn&&this.type===Xn,z=m===Xn&&this.type!==Xn;for(let F=0,B=b.length;F<B;F++){const A=b[F],O=A.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const Y=O.getFrameExtents();if(i.multiply(Y),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,O.mapSize.y=r.y)),O.map===null||P===!0||z===!0){const j=this.type!==Xn?{minFilter:qe,magFilter:qe}:{};O.map!==null&&O.map.dispose(),O.map=new Di(i.x,i.y,j),O.map.texture.name=A.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const q=O.getViewportCount();for(let j=0;j<q;j++){const at=O.getViewport(j);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),U.viewport(o),O.updateMatrices(A,j),n=O.getFrustum(),M(w,T,O.camera,A,this.type)}O.isPointLightShadow!==!0&&this.type===Xn&&x(O,T),O.needsUpdate=!1}m=this.type,f.needsUpdate=!1,s.setRenderTarget(N,y,S)};function x(b,w){const T=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Di(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(w,null,T,d,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(w,null,T,p,v,null)}function _(b,w,T,N){let y=null;const S=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(S!==void 0)y=S;else if(y=T.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const U=y.uuid,P=w.uuid;let z=l[U];z===void 0&&(z={},l[U]=z);let F=z[P];F===void 0&&(F=y.clone(),z[P]=F,w.addEventListener("dispose",R)),y=F}if(y.visible=w.visible,y.wireframe=w.wireframe,N===Xn?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=s.properties.get(y);U.light=T}return y}function M(b,w,T,N,y){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Xn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const P=t.update(b),z=b.material;if(Array.isArray(z)){const F=P.groups;for(let B=0,A=F.length;B<A;B++){const O=F[B],Y=z[O.materialIndex];if(Y&&Y.visible){const q=_(b,Y,N,y);b.onBeforeShadow(s,b,w,T,P,q,O),s.renderBufferDirect(T,null,P,q,b,O),b.onAfterShadow(s,b,w,T,P,q,O)}}}else if(z.visible){const F=_(b,z,N,y);b.onBeforeShadow(s,b,w,T,P,F,null),s.renderBufferDirect(T,null,P,F,b,null),b.onAfterShadow(s,b,w,T,P,F,null)}}const U=b.children;for(let P=0,z=U.length;P<z;P++)M(U[P],w,T,N,y)}function R(b){b.target.removeEventListener("dispose",R);for(const T in l){const N=l[T],y=b.target.uuid;y in N&&(N[y].dispose(),delete N[y])}}}const Ag={[aa]:ca,[la]:da,[ha]:fa,[as]:ua,[ca]:aa,[da]:la,[fa]:ha,[ua]:as};function Rg(s){function t(){let H=!1;const _t=new ae;let J=null;const st=new ae(0,0,0,0);return{setMask:function(St){J!==St&&!H&&(s.colorMask(St,St,St,St),J=St)},setLocked:function(St){H=St},setClear:function(St,bt,ie,Re,je){je===!0&&(St*=Re,bt*=Re,ie*=Re),_t.set(St,bt,ie,Re),st.equals(_t)===!1&&(s.clearColor(St,bt,ie,Re),st.copy(_t))},reset:function(){H=!1,J=null,st.set(-1,0,0,0)}}}function e(){let H=!1,_t=!1,J=null,st=null,St=null;return{setReversed:function(bt){_t=bt},setTest:function(bt){bt?ct(s.DEPTH_TEST):ut(s.DEPTH_TEST)},setMask:function(bt){J!==bt&&!H&&(s.depthMask(bt),J=bt)},setFunc:function(bt){if(_t&&(bt=Ag[bt]),st!==bt){switch(bt){case aa:s.depthFunc(s.NEVER);break;case ca:s.depthFunc(s.ALWAYS);break;case la:s.depthFunc(s.LESS);break;case as:s.depthFunc(s.LEQUAL);break;case ha:s.depthFunc(s.EQUAL);break;case ua:s.depthFunc(s.GEQUAL);break;case da:s.depthFunc(s.GREATER);break;case fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=bt}},setLocked:function(bt){H=bt},setClear:function(bt){St!==bt&&(s.clearDepth(bt),St=bt)},reset:function(){H=!1,J=null,st=null,St=null}}}function n(){let H=!1,_t=null,J=null,st=null,St=null,bt=null,ie=null,Re=null,je=null;return{setTest:function(oe){H||(oe?ct(s.STENCIL_TEST):ut(s.STENCIL_TEST))},setMask:function(oe){_t!==oe&&!H&&(s.stencilMask(oe),_t=oe)},setFunc:function(oe,$e,Fn){(J!==oe||st!==$e||St!==Fn)&&(s.stencilFunc(oe,$e,Fn),J=oe,st=$e,St=Fn)},setOp:function(oe,$e,Fn){(bt!==oe||ie!==$e||Re!==Fn)&&(s.stencilOp(oe,$e,Fn),bt=oe,ie=$e,Re=Fn)},setLocked:function(oe){H=oe},setClear:function(oe){je!==oe&&(s.clearStencil(oe),je=oe)},reset:function(){H=!1,_t=null,J=null,st=null,St=null,bt=null,ie=null,Re=null,je=null}}}const i=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,f=null,m=null,x=null,_=null,M=null,R=null,b=new Dt(0,0,0),w=0,T=!1,N=null,y=null,S=null,U=null,P=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,B=0;const A=s.getParameter(s.VERSION);A.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(A)[1]),F=B>=1):A.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),F=B>=2);let O=null,Y={};const q=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),at=new ae().fromArray(q),et=new ae().fromArray(j);function V(H,_t,J,st){const St=new Uint8Array(4),bt=s.createTexture();s.bindTexture(H,bt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ie=0;ie<J;ie++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(_t,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(_t+ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return bt}const K={};K[s.TEXTURE_2D]=V(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=V(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=V(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=V(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),r.setFunc(as),gt(!1),ht(Dc),ct(s.CULL_FACE),I(ui);function ct(H){l[H]!==!0&&(s.enable(H),l[H]=!0)}function ut(H){l[H]!==!1&&(s.disable(H),l[H]=!1)}function It(H,_t){return h[H]!==_t?(s.bindFramebuffer(H,_t),h[H]=_t,H===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=_t),H===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=_t),!0):!1}function Rt(H,_t){let J=d,st=!1;if(H){J=u.get(_t),J===void 0&&(J=[],u.set(_t,J));const St=H.textures;if(J.length!==St.length||J[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,ie=St.length;bt<ie;bt++)J[bt]=s.COLOR_ATTACHMENT0+bt;J.length=St.length,st=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,st=!0);st&&s.drawBuffers(J)}function Gt(H){return p!==H?(s.useProgram(H),p=H,!0):!1}const qt={[Ei]:s.FUNC_ADD,[Tu]:s.FUNC_SUBTRACT,[Au]:s.FUNC_REVERSE_SUBTRACT};qt[Ru]=s.MIN,qt[Cu]=s.MAX;const it={[Pu]:s.ZERO,[Iu]:s.ONE,[Lu]:s.SRC_COLOR,[ra]:s.SRC_ALPHA,[Ou]:s.SRC_ALPHA_SATURATE,[Fu]:s.DST_COLOR,[Nu]:s.DST_ALPHA,[Du]:s.ONE_MINUS_SRC_COLOR,[oa]:s.ONE_MINUS_SRC_ALPHA,[zu]:s.ONE_MINUS_DST_COLOR,[Uu]:s.ONE_MINUS_DST_ALPHA,[Bu]:s.CONSTANT_COLOR,[ku]:s.ONE_MINUS_CONSTANT_COLOR,[Hu]:s.CONSTANT_ALPHA,[Gu]:s.ONE_MINUS_CONSTANT_ALPHA};function I(H,_t,J,st,St,bt,ie,Re,je,oe){if(H===ui){g===!0&&(ut(s.BLEND),g=!1);return}if(g===!1&&(ct(s.BLEND),g=!0),H!==Eu){if(H!==v||oe!==T){if((f!==Ei||_!==Ei)&&(s.blendEquation(s.FUNC_ADD),f=Ei,_=Ei),oe)switch(H){case Zn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mn:s.blendFunc(s.ONE,s.ONE);break;case Nc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Zn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Nc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}m=null,x=null,M=null,R=null,b.set(0,0,0),w=0,v=H,T=oe}return}St=St||_t,bt=bt||J,ie=ie||st,(_t!==f||St!==_)&&(s.blendEquationSeparate(qt[_t],qt[St]),f=_t,_=St),(J!==m||st!==x||bt!==M||ie!==R)&&(s.blendFuncSeparate(it[J],it[st],it[bt],it[ie]),m=J,x=st,M=bt,R=ie),(Re.equals(b)===!1||je!==w)&&(s.blendColor(Re.r,Re.g,Re.b,je),b.copy(Re),w=je),v=H,T=!1}function dt(H,_t){H.side===Fe?ut(s.CULL_FACE):ct(s.CULL_FACE);let J=H.side===Ke;_t&&(J=!J),gt(J),H.blending===Zn&&H.transparent===!1?I(ui):I(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),i.setMask(H.colorWrite);const st=H.stencilWrite;o.setTest(st),st&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ct(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(H){N!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),N=H)}function ht(H){H!==wu?(ct(s.CULL_FACE),H!==y&&(H===Dc?s.cullFace(s.BACK):H===bu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ut(s.CULL_FACE),y=H}function mt(H){H!==S&&(F&&s.lineWidth(H),S=H)}function Ct(H,_t,J){H?(ct(s.POLYGON_OFFSET_FILL),(U!==_t||P!==J)&&(s.polygonOffset(_t,J),U=_t,P=J)):ut(s.POLYGON_OFFSET_FILL)}function vt(H){H?ct(s.SCISSOR_TEST):ut(s.SCISSOR_TEST)}function D(H){H===void 0&&(H=s.TEXTURE0+z-1),O!==H&&(s.activeTexture(H),O=H)}function E(H,_t,J){J===void 0&&(O===null?J=s.TEXTURE0+z-1:J=O);let st=Y[J];st===void 0&&(st={type:void 0,texture:void 0},Y[J]=st),(st.type!==H||st.texture!==_t)&&(O!==J&&(s.activeTexture(J),O=J),s.bindTexture(H,_t||K[H]),st.type=H,st.texture=_t)}function X(){const H=Y[O];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function nt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function rt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function k(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function lt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function At(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ot(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Bt(H){at.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),at.copy(H))}function Et(H){et.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),et.copy(H))}function Qt(H,_t){let J=c.get(_t);J===void 0&&(J=new WeakMap,c.set(_t,J));let st=J.get(H);st===void 0&&(st=s.getUniformBlockIndex(_t,H.name),J.set(H,st))}function jt(H,_t){const st=c.get(_t).get(H);a.get(_t)!==st&&(s.uniformBlockBinding(_t,st,H.__bindingPointIndex),a.set(_t,st))}function Vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},O=null,Y={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,f=null,m=null,x=null,_=null,M=null,R=null,b=new Dt(0,0,0),w=0,T=!1,N=null,y=null,S=null,U=null,P=null,at.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),o.reset()}return{buffers:{color:i,depth:r,stencil:o},enable:ct,disable:ut,bindFramebuffer:It,drawBuffers:Rt,useProgram:Gt,setBlending:I,setMaterial:dt,setFlipSided:gt,setCullFace:ht,setLineWidth:mt,setPolygonOffset:Ct,setScissorTest:vt,activeTexture:D,bindTexture:E,unbindTexture:X,compressedTexImage2D:nt,compressedTexImage3D:rt,texImage2D:yt,texImage3D:Ot,updateUBOMapping:Qt,uniformBlockBinding:jt,texStorage2D:At,texStorage3D:ot,texSubImage2D:k,texSubImage3D:Q,compressedTexSubImage2D:tt,compressedTexSubImage3D:lt,scissor:Bt,viewport:Et,reset:Vt}}function Rl(s,t,e,n){const i=Cg(n);switch(e){case bh:return s*t;case Th:return s*t;case Ah:return s*t*2;case ic:return s*t/i.components*i.byteLength;case sc:return s*t/i.components*i.byteLength;case Rh:return s*t*2/i.components*i.byteLength;case rc:return s*t*2/i.components*i.byteLength;case Eh:return s*t*3/i.components*i.byteLength;case ln:return s*t*4/i.components*i.byteLength;case oc:return s*t*4/i.components*i.byteLength;case Ur:case Fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zr:case Or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ga:case _a:return Math.max(s,16)*Math.max(t,8)/4;case ma:case xa:return Math.max(s,8)*Math.max(t,8)/2;case va:case ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ba:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Br:case Fa:case za:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ch:case Oa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ba:case ka:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cg(s){switch(s){case Jn:case Mh:return{byteLength:1,components:1};case Gs:case Sh:case js:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case Li:case tc:case vn:return{byteLength:4,components:1};case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Pg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return p?new OffscreenCanvas(D,E):Xs("canvas")}function v(D,E,X){let nt=1;const rt=vt(D);if((rt.width>X||rt.height>X)&&(nt=X/Math.max(rt.width,rt.height)),nt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const k=Math.floor(nt*rt.width),Q=Math.floor(nt*rt.height);u===void 0&&(u=g(k,Q));const tt=E?g(k,Q):u;return tt.width=k,tt.height=Q,tt.getContext("2d").drawImage(D,0,0,k,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+k+"x"+Q+")."),tt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function f(D){return D.generateMipmaps&&D.minFilter!==qe&&D.minFilter!==nn}function m(D){s.generateMipmap(D)}function x(D,E,X,nt,rt=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let k=E;if(E===s.RED&&(X===s.FLOAT&&(k=s.R32F),X===s.HALF_FLOAT&&(k=s.R16F),X===s.UNSIGNED_BYTE&&(k=s.R8)),E===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(k=s.R8UI),X===s.UNSIGNED_SHORT&&(k=s.R16UI),X===s.UNSIGNED_INT&&(k=s.R32UI),X===s.BYTE&&(k=s.R8I),X===s.SHORT&&(k=s.R16I),X===s.INT&&(k=s.R32I)),E===s.RG&&(X===s.FLOAT&&(k=s.RG32F),X===s.HALF_FLOAT&&(k=s.RG16F),X===s.UNSIGNED_BYTE&&(k=s.RG8)),E===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(k=s.RG8UI),X===s.UNSIGNED_SHORT&&(k=s.RG16UI),X===s.UNSIGNED_INT&&(k=s.RG32UI),X===s.BYTE&&(k=s.RG8I),X===s.SHORT&&(k=s.RG16I),X===s.INT&&(k=s.RG32I)),E===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(k=s.RGB8UI),X===s.UNSIGNED_SHORT&&(k=s.RGB16UI),X===s.UNSIGNED_INT&&(k=s.RGB32UI),X===s.BYTE&&(k=s.RGB8I),X===s.SHORT&&(k=s.RGB16I),X===s.INT&&(k=s.RGB32I)),E===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(k=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(k=s.RGBA16UI),X===s.UNSIGNED_INT&&(k=s.RGBA32UI),X===s.BYTE&&(k=s.RGBA8I),X===s.SHORT&&(k=s.RGBA16I),X===s.INT&&(k=s.RGBA32I)),E===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(k=s.RGB9_E5),E===s.RGBA){const Q=rt?Wr:re.getTransfer(nt);X===s.FLOAT&&(k=s.RGBA32F),X===s.HALF_FLOAT&&(k=s.RGBA16F),X===s.UNSIGNED_BYTE&&(k=Q===ve?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(k=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(k=s.RGB5_A1)}return(k===s.R16F||k===s.R32F||k===s.RG16F||k===s.RG32F||k===s.RGBA16F||k===s.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function _(D,E){let X;return D?E===null||E===Li||E===hs?X=s.DEPTH24_STENCIL8:E===vn?X=s.DEPTH32F_STENCIL8:E===Gs&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Li||E===hs?X=s.DEPTH_COMPONENT24:E===vn?X=s.DEPTH_COMPONENT32F:E===Gs&&(X=s.DEPTH_COMPONENT16),X}function M(D,E){return f(D)===!0||D.isFramebufferTexture&&D.minFilter!==qe&&D.minFilter!==nn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function R(D){const E=D.target;E.removeEventListener("dispose",R),w(E),E.isVideoTexture&&h.delete(E)}function b(D){const E=D.target;E.removeEventListener("dispose",b),N(E)}function w(D){const E=n.get(D);if(E.__webglInit===void 0)return;const X=D.source,nt=d.get(X);if(nt){const rt=nt[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&T(D),Object.keys(nt).length===0&&d.delete(X)}n.remove(D)}function T(D){const E=n.get(D);s.deleteTexture(E.__webglTexture);const X=D.source,nt=d.get(X);delete nt[E.__cacheKey],o.memory.textures--}function N(D){const E=n.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let rt=0;rt<E.__webglFramebuffer[nt].length;rt++)s.deleteFramebuffer(E.__webglFramebuffer[nt][rt]);else s.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)s.deleteFramebuffer(E.__webglFramebuffer[nt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const X=D.textures;for(let nt=0,rt=X.length;nt<rt;nt++){const k=n.get(X[nt]);k.__webglTexture&&(s.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(X[nt])}n.remove(D)}let y=0;function S(){y=0}function U(){const D=y;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),y+=1,D}function P(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function z(D,E){const X=n.get(D);if(D.isVideoTexture&&mt(D),D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){const nt=D.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(X,D,E);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+E)}function F(D,E){const X=n.get(D);if(D.version>0&&X.__version!==D.version){et(X,D,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+E)}function B(D,E){const X=n.get(D);if(D.version>0&&X.__version!==D.version){et(X,D,E);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+E)}function A(D,E){const X=n.get(D);if(D.version>0&&X.__version!==D.version){V(X,D,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+E)}const O={[Ii]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[Vr]:s.MIRRORED_REPEAT},Y={[qe]:s.NEAREST,[yh]:s.NEAREST_MIPMAP_NEAREST,[Ds]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Nr]:s.LINEAR_MIPMAP_NEAREST,[jn]:s.LINEAR_MIPMAP_LINEAR},q={[id]:s.NEVER,[ld]:s.ALWAYS,[sd]:s.LESS,[Ih]:s.LEQUAL,[rd]:s.EQUAL,[cd]:s.GEQUAL,[od]:s.GREATER,[ad]:s.NOTEQUAL};function j(D,E){if(E.type===vn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===nn||E.magFilter===Nr||E.magFilter===Ds||E.magFilter===jn||E.minFilter===nn||E.minFilter===Nr||E.minFilter===Ds||E.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,O[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,O[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,O[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Y[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Y[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qe||E.minFilter!==Ds&&E.minFilter!==jn||E.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function at(D,E){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",R));const nt=E.source;let rt=d.get(nt);rt===void 0&&(rt={},d.set(nt,rt));const k=P(E);if(k!==D.__cacheKey){rt[k]===void 0&&(rt[k]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),rt[k].usedTimes++;const Q=rt[D.__cacheKey];Q!==void 0&&(rt[D.__cacheKey].usedTimes--,Q.usedTimes===0&&T(E)),D.__cacheKey=k,D.__webglTexture=rt[k].texture}return X}function et(D,E,X){let nt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=s.TEXTURE_3D);const rt=at(D,E),k=E.source;e.bindTexture(nt,D.__webglTexture,s.TEXTURE0+X);const Q=n.get(k);if(k.version!==Q.__version||rt===!0){e.activeTexture(s.TEXTURE0+X);const tt=re.getPrimaries(re.workingColorSpace),lt=E.colorSpace===Kn?null:re.getPrimaries(E.colorSpace),At=E.colorSpace===Kn||tt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let ot=v(E.image,!1,i.maxTextureSize);ot=Ct(E,ot);const yt=r.convert(E.format,E.colorSpace),Ot=r.convert(E.type);let Bt=x(E.internalFormat,yt,Ot,E.colorSpace,E.isVideoTexture);j(nt,E);let Et;const Qt=E.mipmaps,jt=E.isVideoTexture!==!0,Vt=Q.__version===void 0||rt===!0,H=k.dataReady,_t=M(E,ot);if(E.isDepthTexture)Bt=_(E.format===us,E.type),Vt&&(jt?e.texStorage2D(s.TEXTURE_2D,1,Bt,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Bt,ot.width,ot.height,0,yt,Ot,null));else if(E.isDataTexture)if(Qt.length>0){jt&&Vt&&e.texStorage2D(s.TEXTURE_2D,_t,Bt,Qt[0].width,Qt[0].height);for(let J=0,st=Qt.length;J<st;J++)Et=Qt[J],jt?H&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Et.width,Et.height,yt,Ot,Et.data):e.texImage2D(s.TEXTURE_2D,J,Bt,Et.width,Et.height,0,yt,Ot,Et.data);E.generateMipmaps=!1}else jt?(Vt&&e.texStorage2D(s.TEXTURE_2D,_t,Bt,ot.width,ot.height),H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,yt,Ot,ot.data)):e.texImage2D(s.TEXTURE_2D,0,Bt,ot.width,ot.height,0,yt,Ot,ot.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){jt&&Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Bt,Qt[0].width,Qt[0].height,ot.depth);for(let J=0,st=Qt.length;J<st;J++)if(Et=Qt[J],E.format!==ln)if(yt!==null)if(jt){if(H)if(E.layerUpdates.size>0){const St=Rl(Et.width,Et.height,E.format,E.type);for(const bt of E.layerUpdates){const ie=Et.data.subarray(bt*St/Et.data.BYTES_PER_ELEMENT,(bt+1)*St/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,bt,Et.width,Et.height,1,yt,ie,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ot.depth,yt,Et.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Bt,Et.width,Et.height,ot.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?H&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ot.depth,yt,Ot,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,Bt,Et.width,Et.height,ot.depth,0,yt,Ot,Et.data)}else{jt&&Vt&&e.texStorage2D(s.TEXTURE_2D,_t,Bt,Qt[0].width,Qt[0].height);for(let J=0,st=Qt.length;J<st;J++)Et=Qt[J],E.format!==ln?yt!==null?jt?H&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,Et.width,Et.height,yt,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,J,Bt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?H&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Et.width,Et.height,yt,Ot,Et.data):e.texImage2D(s.TEXTURE_2D,J,Bt,Et.width,Et.height,0,yt,Ot,Et.data)}else if(E.isDataArrayTexture)if(jt){if(Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Bt,ot.width,ot.height,ot.depth),H)if(E.layerUpdates.size>0){const J=Rl(ot.width,ot.height,E.format,E.type);for(const st of E.layerUpdates){const St=ot.data.subarray(st*J/ot.data.BYTES_PER_ELEMENT,(st+1)*J/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,ot.width,ot.height,1,yt,Ot,St)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Ot,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Bt,ot.width,ot.height,ot.depth,0,yt,Ot,ot.data);else if(E.isData3DTexture)jt?(Vt&&e.texStorage3D(s.TEXTURE_3D,_t,Bt,ot.width,ot.height,ot.depth),H&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Ot,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Bt,ot.width,ot.height,ot.depth,0,yt,Ot,ot.data);else if(E.isFramebufferTexture){if(Vt)if(jt)e.texStorage2D(s.TEXTURE_2D,_t,Bt,ot.width,ot.height);else{let J=ot.width,st=ot.height;for(let St=0;St<_t;St++)e.texImage2D(s.TEXTURE_2D,St,Bt,J,st,0,yt,Ot,null),J>>=1,st>>=1}}else if(Qt.length>0){if(jt&&Vt){const J=vt(Qt[0]);e.texStorage2D(s.TEXTURE_2D,_t,Bt,J.width,J.height)}for(let J=0,st=Qt.length;J<st;J++)Et=Qt[J],jt?H&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,yt,Ot,Et):e.texImage2D(s.TEXTURE_2D,J,Bt,yt,Ot,Et);E.generateMipmaps=!1}else if(jt){if(Vt){const J=vt(ot);e.texStorage2D(s.TEXTURE_2D,_t,Bt,J.width,J.height)}H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Ot,ot)}else e.texImage2D(s.TEXTURE_2D,0,Bt,yt,Ot,ot);f(E)&&m(nt),Q.__version=k.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function V(D,E,X){if(E.image.length!==6)return;const nt=at(D,E),rt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+X);const k=n.get(rt);if(rt.version!==k.__version||nt===!0){e.activeTexture(s.TEXTURE0+X);const Q=re.getPrimaries(re.workingColorSpace),tt=E.colorSpace===Kn?null:re.getPrimaries(E.colorSpace),lt=E.colorSpace===Kn||Q===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const At=E.isCompressedTexture||E.image[0].isCompressedTexture,ot=E.image[0]&&E.image[0].isDataTexture,yt=[];for(let st=0;st<6;st++)!At&&!ot?yt[st]=v(E.image[st],!0,i.maxCubemapSize):yt[st]=ot?E.image[st].image:E.image[st],yt[st]=Ct(E,yt[st]);const Ot=yt[0],Bt=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),Qt=x(E.internalFormat,Bt,Et,E.colorSpace),jt=E.isVideoTexture!==!0,Vt=k.__version===void 0||nt===!0,H=rt.dataReady;let _t=M(E,Ot);j(s.TEXTURE_CUBE_MAP,E);let J;if(At){jt&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Qt,Ot.width,Ot.height);for(let st=0;st<6;st++){J=yt[st].mipmaps;for(let St=0;St<J.length;St++){const bt=J[St];E.format!==ln?Bt!==null?jt?H&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,St,0,0,bt.width,bt.height,Bt,bt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,St,Qt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,St,0,0,bt.width,bt.height,Bt,Et,bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,St,Qt,bt.width,bt.height,0,Bt,Et,bt.data)}}}else{if(J=E.mipmaps,jt&&Vt){J.length>0&&_t++;const st=vt(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Qt,st.width,st.height)}for(let st=0;st<6;st++)if(ot){jt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,yt[st].width,yt[st].height,Bt,Et,yt[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Qt,yt[st].width,yt[st].height,0,Bt,Et,yt[st].data);for(let St=0;St<J.length;St++){const ie=J[St].image[st].image;jt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,St+1,0,0,ie.width,ie.height,Bt,Et,ie.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,St+1,Qt,ie.width,ie.height,0,Bt,Et,ie.data)}}else{jt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Bt,Et,yt[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Qt,Bt,Et,yt[st]);for(let St=0;St<J.length;St++){const bt=J[St];jt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,St+1,0,0,Bt,Et,bt.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,St+1,Qt,Bt,Et,bt.image[st])}}}f(E)&&m(s.TEXTURE_CUBE_MAP),k.__version=rt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function K(D,E,X,nt,rt,k){const Q=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),lt=x(X.internalFormat,Q,tt,X.colorSpace);if(!n.get(E).__hasExternalTextures){const ot=Math.max(1,E.width>>k),yt=Math.max(1,E.height>>k);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,k,lt,ot,yt,E.depth,0,Q,tt,null):e.texImage2D(rt,k,lt,ot,yt,0,Q,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),ht(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,rt,n.get(X).__webglTexture,0,gt(E)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,rt,n.get(X).__webglTexture,k),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(D,E,X){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){const nt=E.depthTexture,rt=nt&&nt.isDepthTexture?nt.type:null,k=_(E.stencilBuffer,rt),Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=gt(E);ht(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt,k,E.width,E.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,k,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,k,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,D)}else{const nt=E.textures;for(let rt=0;rt<nt.length;rt++){const k=nt[rt],Q=r.convert(k.format,k.colorSpace),tt=r.convert(k.type),lt=x(k.internalFormat,Q,tt,k.colorSpace),At=gt(E);X&&ht(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,At,lt,E.width,E.height):ht(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At,lt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,lt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ut(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const nt=n.get(E.depthTexture).__webglTexture,rt=gt(E);if(E.depthTexture.format===ns)ht(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(E.depthTexture.format===us)ht(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function It(D){const E=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const nt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){const rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",rt)};nt.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=nt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");ut(E.__webglFramebuffer,D)}else if(X){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=s.createRenderbuffer(),ct(E.__webglDepthbuffer[nt],D,!1);else{const rt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,k=E.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,k),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,k)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ct(E.__webglDepthbuffer,D,!1);else{const nt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(D,E,X){const nt=n.get(D);E!==void 0&&K(nt.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&It(D)}function Gt(D){const E=D.texture,X=n.get(D),nt=n.get(E);D.addEventListener("dispose",b);const rt=D.textures,k=D.isWebGLCubeRenderTarget===!0,Q=rt.length>1;if(Q||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=E.version,o.memory.textures++),k){X.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[tt]=[];for(let lt=0;lt<E.mipmaps.length;lt++)X.__webglFramebuffer[tt][lt]=s.createFramebuffer()}else X.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)X.__webglFramebuffer[tt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Q)for(let tt=0,lt=rt.length;tt<lt;tt++){const At=n.get(rt[tt]);At.__webglTexture===void 0&&(At.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&ht(D)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){const lt=rt[tt];X.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);const At=r.convert(lt.format,lt.colorSpace),ot=r.convert(lt.type),yt=x(lt.internalFormat,At,ot,lt.colorSpace,D.isXRRenderTarget===!0),Ot=gt(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,yt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,X.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(k){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),j(s.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)K(X.__webglFramebuffer[tt][lt],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,lt);else K(X.__webglFramebuffer[tt],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);f(E)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){for(let tt=0,lt=rt.length;tt<lt;tt++){const At=rt[tt],ot=n.get(At);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),j(s.TEXTURE_2D,At),K(X.__webglFramebuffer,D,At,s.COLOR_ATTACHMENT0+tt,s.TEXTURE_2D,0),f(At)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,nt.__webglTexture),j(tt,E),E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)K(X.__webglFramebuffer[lt],D,E,s.COLOR_ATTACHMENT0,tt,lt);else K(X.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,tt,0);f(E)&&m(tt),e.unbindTexture()}D.depthBuffer&&It(D)}function qt(D){const E=D.textures;for(let X=0,nt=E.length;X<nt;X++){const rt=E[X];if(f(rt)){const k=D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Q=n.get(rt).__webglTexture;e.bindTexture(k,Q),m(k),e.unbindTexture()}}}const it=[],I=[];function dt(D){if(D.samples>0){if(ht(D)===!1){const E=D.textures,X=D.width,nt=D.height;let rt=s.COLOR_BUFFER_BIT;const k=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=n.get(D),tt=E.length>1;if(tt)for(let lt=0;lt<E.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let lt=0;lt<E.length;lt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Q.__webglColorRenderbuffer[lt]);const At=n.get(E[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,X,nt,0,0,X,nt,rt,s.NEAREST),c===!0&&(it.length=0,I.length=0,it.push(s.COLOR_ATTACHMENT0+lt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(it.push(k),I.push(k),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let lt=0;lt<E.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,Q.__webglColorRenderbuffer[lt]);const At=n.get(E[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Q.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function gt(D){return Math.min(i.maxSamples,D.samples)}function ht(D){const E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(D){const E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Ct(D,E){const X=D.colorSpace,nt=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Oe&&X!==Kn&&(re.getTransfer(X)===ve?(nt!==ln||rt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function vt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=S,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=B,this.setTextureCube=A,this.rebindTextures=Rt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ht}function Ig(s,t){function e(n,i=Kn){let r;const o=re.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return s.BYTE;if(n===Sh)return s.SHORT;if(n===Gs)return s.UNSIGNED_SHORT;if(n===tc)return s.INT;if(n===Li)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===js)return s.HALF_FLOAT;if(n===bh)return s.ALPHA;if(n===Eh)return s.RGB;if(n===ln)return s.RGBA;if(n===Th)return s.LUMINANCE;if(n===Ah)return s.LUMINANCE_ALPHA;if(n===ns)return s.DEPTH_COMPONENT;if(n===us)return s.DEPTH_STENCIL;if(n===ic)return s.RED;if(n===sc)return s.RED_INTEGER;if(n===Rh)return s.RG;if(n===rc)return s.RG_INTEGER;if(n===oc)return s.RGBA_INTEGER;if(n===Ur||n===Fr||n===zr||n===Or)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===xa||n===_a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===ya||n===Ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===ya)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ma)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===wa||n===ba||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ba)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ta)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Aa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ca)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ua)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===Fa||n===za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Br)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===Oa||n===Ba||n===ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Lg extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class pe extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dg={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const f=e.getJointPose(v,n),m=this._getHandJoint(l,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`;class Fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ie,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new In({vertexShader:Ng,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ft(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zg extends xs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null;const v=new Fg,f=e.getContextAttributes();let m=null,x=null;const _=[],M=[],R=new pt;let b=null;const w=new Xe;w.layers.enable(1),w.viewport=new ae;const T=new Xe;T.layers.enable(2),T.viewport=new ae;const N=[w,T],y=new Lg;y.layers.enable(1),y.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let K=_[V];return K===void 0&&(K=new ko,_[V]=K),K.getTargetRaySpace()},this.getControllerGrip=function(V){let K=_[V];return K===void 0&&(K=new ko,_[V]=K),K.getGripSpace()},this.getHand=function(V){let K=_[V];return K===void 0&&(K=new ko,_[V]=K),K.getHandSpace()};function P(V){const K=M.indexOf(V.inputSource);if(K===-1)return;const ct=_[K];ct!==void 0&&(ct.update(V.inputSource,V.frame,l||o),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function z(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",F);for(let V=0;V<_.length;V++){const K=M[V];K!==null&&(M[V]=null,_[V].disconnect(K))}S=null,U=null,v.reset(),t.setRenderTarget(m),p=null,d=null,u=null,i=null,x=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",z),i.addEventListener("inputsourceschange",F),f.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const K={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,K),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Di(p.framebufferWidth,p.framebufferHeight,{format:ln,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let K=null,ct=null,ut=null;f.depth&&(ut=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=f.stencil?us:ns,ct=f.stencil?hs:Li);const It={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(It),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Di(d.textureWidth,d.textureHeight,{format:ln,type:Jn,depthTexture:new Vh(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(V){for(let K=0;K<V.removed.length;K++){const ct=V.removed[K],ut=M.indexOf(ct);ut>=0&&(M[ut]=null,_[ut].disconnect(ct))}for(let K=0;K<V.added.length;K++){const ct=V.added[K];let ut=M.indexOf(ct);if(ut===-1){for(let Rt=0;Rt<_.length;Rt++)if(Rt>=M.length){M.push(ct),ut=Rt;break}else if(M[Rt]===null){M[Rt]=ct,ut=Rt;break}if(ut===-1)break}const It=_[ut];It&&It.connect(ct)}}const B=new L,A=new L;function O(V,K,ct){B.setFromMatrixPosition(K.matrixWorld),A.setFromMatrixPosition(ct.matrixWorld);const ut=B.distanceTo(A),It=K.projectionMatrix.elements,Rt=ct.projectionMatrix.elements,Gt=It[14]/(It[10]-1),qt=It[14]/(It[10]+1),it=(It[9]+1)/It[5],I=(It[9]-1)/It[5],dt=(It[8]-1)/It[0],gt=(Rt[8]+1)/Rt[0],ht=Gt*dt,mt=Gt*gt,Ct=ut/(-dt+gt),vt=Ct*-dt;if(K.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(vt),V.translateZ(Ct),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),It[10]===-1)V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const D=Gt+Ct,E=qt+Ct,X=ht-vt,nt=mt+(ut-vt),rt=it*qt/E*D,k=I*qt/E*D;V.projectionMatrix.makePerspective(X,nt,rt,k,D,E),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Y(V,K){K===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(K.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let K=V.near,ct=V.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),y.near=T.near=w.near=K,y.far=T.far=w.far=ct,(S!==y.near||U!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,U=y.far);const ut=V.parent,It=y.cameras;Y(y,ut);for(let Rt=0;Rt<It.length;Rt++)Y(It[Rt],ut);It.length===2?O(y,w,T):y.projectionMatrix.copy(w.projectionMatrix),q(V,y,ut)};function q(V,K,ct){ct===null?V.matrix.copy(K.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply(K.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(K.projectionMatrix),V.projectionMatrixInverse.copy(K.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=ds*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let j=null;function at(V,K){if(h=K.getViewerPose(l||o),g=K,h!==null){const ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ut=!1;ct.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let Rt=0;Rt<ct.length;Rt++){const Gt=ct[Rt];let qt=null;if(p!==null)qt=p.getViewport(Gt);else{const I=u.getViewSubImage(d,Gt);qt=I.viewport,Rt===0&&(t.setRenderTargetTextures(x,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(x))}let it=N[Rt];it===void 0&&(it=new Xe,it.layers.enable(Rt),it.viewport=new ae,N[Rt]=it),it.matrix.fromArray(Gt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Gt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(qt.x,qt.y,qt.width,qt.height),Rt===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(it)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){const Rt=u.getDepthInformation(ct[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,i.renderState)}}for(let ct=0;ct<_.length;ct++){const ut=M[ct],It=_[ct];ut!==null&&It!==void 0&&It.update(ut,K,l||o)}j&&j(V,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const et=new Gh;et.setAnimationLoop(at),this.setAnimationLoop=function(V){j=V},this.dispose=function(){}}}const vi=new un,Og=new Wt;function Bg(s,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Bh(s)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function i(f,m,x,_,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),v(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,x,_):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Ke&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Ke&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const x=t.get(m),_=x.envMap,M=x.envMapRotation;_&&(f.envMap.value=_,vi.copy(M),vi.x*=-1,vi.y*=-1,vi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),f.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(vi)),f.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,x,_){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=_*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,x){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){const x=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){const M=_.program;n.uniformBlockBinding(x,M)}function l(x,_){let M=i[x.id];M===void 0&&(g(x),M=h(x),i[x.id]=M,x.addEventListener("dispose",f));const R=_.program;n.updateUBOMapping(x,R);const b=t.render.frame;r[x.id]!==b&&(d(x),r[x.id]=b)}function h(x){const _=u();x.__bindingPointIndex=_;const M=s.createBuffer(),R=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,R,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const _=i[x.id],M=x.uniforms,R=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,w=M.length;b<w;b++){const T=Array.isArray(M[b])?M[b]:[M[b]];for(let N=0,y=T.length;N<y;N++){const S=T[N];if(p(S,b,N,R)===!0){const U=S.__offset,P=Array.isArray(S.value)?S.value:[S.value];let z=0;for(let F=0;F<P.length;F++){const B=P[F],A=v(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,U+z,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,z),z+=A.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(x,_,M,R){const b=x.value,w=_+"_"+M;if(R[w]===void 0)return typeof b=="number"||typeof b=="boolean"?R[w]=b:R[w]=b.clone(),!0;{const T=R[w];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return R[w]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(x){const _=x.uniforms;let M=0;const R=16;for(let w=0,T=_.length;w<T;w++){const N=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,S=N.length;y<S;y++){const U=N[y],P=Array.isArray(U.value)?U.value:[U.value];for(let z=0,F=P.length;z<F;z++){const B=P[z],A=v(B),O=M%R,Y=O%A.boundary,q=O+Y;M+=Y,q!==0&&R-q<A.storage&&(M+=R-q),U.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=A.storage}}}const b=M%R;return b>0&&(M+=R-b),x.__size=M,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function f(x){const _=x.target;_.removeEventListener("dispose",f);const M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class Hg{constructor(t={}){const{canvas:e=Ad(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),g=new Int32Array(4);let v=null,f=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this.toneMapping=di,this.toneMappingExposure=1;const _=this;let M=!1,R=0,b=0,w=null,T=-1,N=null;const y=new ae,S=new ae;let U=null;const P=new Dt(0);let z=0,F=e.width,B=e.height,A=1,O=null,Y=null;const q=new ae(0,0,F,B),j=new ae(0,0,F,B);let at=!1;const et=new hc;let V=!1,K=!1;const ct=new Wt,ut=new Wt,It=new L,Rt=new ae,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function it(){return w===null?A:1}let I=n;function dt(C,G){return e.getContext(C,G)}try{const C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qa}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",bt,!1),I===null){const G="webgl2";if(I=dt(G,C),I===null)throw dt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let gt,ht,mt,Ct,vt,D,E,X,nt,rt,k,Q,tt,lt,At,ot,yt,Ot,Bt,Et,Qt,jt,Vt,H;function _t(){gt=new Ym(I),gt.init(),jt=new Ig(I,gt),ht=new km(I,gt,t,jt),mt=new Rg(I),ht.reverseDepthBuffer&&mt.buffers.depth.setReversed(!0),Ct=new jm(I),vt=new fg,D=new Pg(I,gt,mt,vt,ht,jt,Ct),E=new Gm(_),X=new Xm(_),nt=new ef(I),Vt=new Om(I,nt),rt=new qm(I,nt,Ct,Vt),k=new Zm(I,rt,nt,Ct),Bt=new $m(I,ht,D),ot=new Hm(vt),Q=new dg(_,E,X,gt,ht,Vt,ot),tt=new Bg(_,vt),lt=new mg,At=new Mg(gt),Ot=new zm(_,E,X,mt,k,d,c),yt=new Tg(_,k,ht),H=new kg(I,Ct,ht,mt),Et=new Bm(I,gt,Ct),Qt=new Km(I,gt,Ct),Ct.programs=Q.programs,_.capabilities=ht,_.extensions=gt,_.properties=vt,_.renderLists=lt,_.shadowMap=yt,_.state=mt,_.info=Ct}_t();const J=new zg(_,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=gt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=gt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(C){C!==void 0&&(A=C,this.setSize(F,B,!1))},this.getSize=function(C){return C.set(F,B)},this.setSize=function(C,G,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,B=G,e.width=Math.floor(C*A),e.height=Math.floor(G*A),$===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(F*A,B*A).floor()},this.setDrawingBufferSize=function(C,G,$){F=C,B=G,A=$,e.width=Math.floor(C*$),e.height=Math.floor(G*$),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy(q)},this.setViewport=function(C,G,$,Z){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,G,$,Z),mt.viewport(y.copy(q).multiplyScalar(A).round())},this.getScissor=function(C){return C.copy(j)},this.setScissor=function(C,G,$,Z){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,G,$,Z),mt.scissor(S.copy(j).multiplyScalar(A).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(C){mt.setScissorTest(at=C)},this.setOpaqueSort=function(C){O=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(C=!0,G=!0,$=!0){let Z=0;if(C){let W=!1;if(w!==null){const xt=w.texture.format;W=xt===oc||xt===rc||xt===sc}if(W){const xt=w.texture.type,wt=xt===Jn||xt===Li||xt===Gs||xt===hs||xt===ec||xt===nc,Pt=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Xt=Pt.r,Kt=Pt.g,Nt=Pt.b;wt?(p[0]=Xt,p[1]=Kt,p[2]=Nt,p[3]=Lt,I.clearBufferuiv(I.COLOR,0,p)):(g[0]=Xt,g[1]=Kt,g[2]=Nt,g[3]=Lt,I.clearBufferiv(I.COLOR,0,g))}else Z|=I.COLOR_BUFFER_BIT}G&&(Z|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),$&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),lt.dispose(),At.dispose(),vt.dispose(),E.dispose(),X.dispose(),k.dispose(),Vt.dispose(),H.dispose(),Q.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ec),J.removeEventListener("sessionend",Tc),fi.stop()};function st(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const C=Ct.autoReset,G=yt.enabled,$=yt.autoUpdate,Z=yt.needsUpdate,W=yt.type;_t(),Ct.autoReset=C,yt.enabled=G,yt.autoUpdate=$,yt.needsUpdate=Z,yt.type=W}function bt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ie(C){const G=C.target;G.removeEventListener("dispose",ie),Re(G)}function Re(C){je(C),vt.remove(C)}function je(C){const G=vt.get(C).programs;G!==void 0&&(G.forEach(function($){Q.releaseProgram($)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,$,Z,W,xt){G===null&&(G=Gt);const wt=W.isMesh&&W.matrixWorld.determinant()<0,Pt=vu(C,G,$,Z,W);mt.setMaterial(Z,wt);let Lt=$.index,Xt=1;if(Z.wireframe===!0){if(Lt=rt.getWireframeAttribute($),Lt===void 0)return;Xt=2}const Kt=$.drawRange,Nt=$.attributes.position;let ue=Kt.start*Xt,_e=(Kt.start+Kt.count)*Xt;xt!==null&&(ue=Math.max(ue,xt.start*Xt),_e=Math.min(_e,(xt.start+xt.count)*Xt)),Lt!==null?(ue=Math.max(ue,0),_e=Math.min(_e,Lt.count)):Nt!=null&&(ue=Math.max(ue,0),_e=Math.min(_e,Nt.count));const be=_e-ue;if(be<0||be===1/0)return;Vt.setup(W,Z,Pt,$,Lt);let Ze,ce=Et;if(Lt!==null&&(Ze=nt.get(Lt),ce=Qt,ce.setIndex(Ze)),W.isMesh)Z.wireframe===!0?(mt.setLineWidth(Z.wireframeLinewidth*it()),ce.setMode(I.LINES)):ce.setMode(I.TRIANGLES);else if(W.isLine){let Ut=Z.linewidth;Ut===void 0&&(Ut=1),mt.setLineWidth(Ut*it()),W.isLineSegments?ce.setMode(I.LINES):W.isLineLoop?ce.setMode(I.LINE_LOOP):ce.setMode(I.LINE_STRIP)}else W.isPoints?ce.setMode(I.POINTS):W.isSprite&&ce.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ce.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Ut=W._multiDrawStarts,ze=W._multiDrawCounts,le=W._multiDrawCount,dn=Lt?nt.get(Lt).bytesPerElement:1,Ui=vt.get(Z).currentProgram.getUniforms();for(let Je=0;Je<le;Je++)Ui.setValue(I,"_gl_DrawID",Je),ce.render(Ut[Je]/dn,ze[Je])}else if(W.isInstancedMesh)ce.renderInstances(ue,be,W.count);else if($.isInstancedBufferGeometry){const Ut=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ze=Math.min($.instanceCount,Ut);ce.renderInstances(ue,be,ze)}else ce.render(ue,be)};function oe(C,G,$){C.transparent===!0&&C.side===Fe&&C.forceSinglePass===!1?(C.side=Ke,C.needsUpdate=!0,Qs(C,G,$),C.side=Pn,C.needsUpdate=!0,Qs(C,G,$),C.side=Fe):Qs(C,G,$)}this.compile=function(C,G,$=null){$===null&&($=C),f=At.get($),f.init(G),x.push(f),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),C!==$&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();const Z=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const xt=W.material;if(xt)if(Array.isArray(xt))for(let wt=0;wt<xt.length;wt++){const Pt=xt[wt];oe(Pt,$,W),Z.add(Pt)}else oe(xt,$,W),Z.add(xt)}),x.pop(),f=null,Z},this.compileAsync=function(C,G,$=null){const Z=this.compile(C,G,$);return new Promise(W=>{function xt(){if(Z.forEach(function(wt){vt.get(wt).currentProgram.isReady()&&Z.delete(wt)}),Z.size===0){W(C);return}setTimeout(xt,10)}gt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let $e=null;function Fn(C){$e&&$e(C)}function Ec(){fi.stop()}function Tc(){fi.start()}const fi=new Gh;fi.setAnimationLoop(Fn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(C){$e=C,J.setAnimationLoop(C),C===null?fi.stop():fi.start()},J.addEventListener("sessionstart",Ec),J.addEventListener("sessionend",Tc),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(G),G=J.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,G,w),f=At.get(C,x.length),f.init(G),x.push(f),ut.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),et.setFromProjectionMatrix(ut),K=this.localClippingEnabled,V=ot.init(this.clippingPlanes,K),v=lt.get(C,m.length),v.init(),m.push(v),J.enabled===!0&&J.isPresenting===!0){const xt=_.xr.getDepthSensingMesh();xt!==null&&ao(xt,G,-1/0,_.sortObjects)}ao(C,G,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(O,Y),qt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,qt&&Ot.addToRenderList(v,C),this.info.render.frame++,V===!0&&ot.beginShadows();const $=f.state.shadowsArray;yt.render($,C,G),V===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=v.opaque,W=v.transmissive;if(f.setupLights(),G.isArrayCamera){const xt=G.cameras;if(W.length>0)for(let wt=0,Pt=xt.length;wt<Pt;wt++){const Lt=xt[wt];Rc(Z,W,C,Lt)}qt&&Ot.render(C);for(let wt=0,Pt=xt.length;wt<Pt;wt++){const Lt=xt[wt];Ac(v,C,Lt,Lt.viewport)}}else W.length>0&&Rc(Z,W,C,G),qt&&Ot.render(C),Ac(v,C,G);w!==null&&(D.updateMultisampleRenderTarget(w),D.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(_,C,G),Vt.resetDefaultState(),T=-1,N=null,x.pop(),x.length>0?(f=x[x.length-1],V===!0&&ot.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function ao(C,G,$,Z){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||et.intersectsSprite(C)){Z&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);const wt=k.update(C),Pt=C.material;Pt.visible&&v.push(C,wt,Pt,$,Rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||et.intersectsObject(C))){const wt=k.update(C),Pt=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Rt.copy(wt.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(Pt)){const Lt=wt.groups;for(let Xt=0,Kt=Lt.length;Xt<Kt;Xt++){const Nt=Lt[Xt],ue=Pt[Nt.materialIndex];ue&&ue.visible&&v.push(C,wt,ue,$,Rt.z,Nt)}}else Pt.visible&&v.push(C,wt,Pt,$,Rt.z,null)}}const xt=C.children;for(let wt=0,Pt=xt.length;wt<Pt;wt++)ao(xt[wt],G,$,Z)}function Ac(C,G,$,Z){const W=C.opaque,xt=C.transmissive,wt=C.transparent;f.setupLightsView($),V===!0&&ot.setGlobalState(_.clippingPlanes,$),Z&&mt.viewport(y.copy(Z)),W.length>0&&Js(W,G,$),xt.length>0&&Js(xt,G,$),wt.length>0&&Js(wt,G,$),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Rc(C,G,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new Di(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?js:Jn,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const xt=f.state.transmissionRenderTarget[Z.id],wt=Z.viewport||y;xt.setSize(wt.z,wt.w);const Pt=_.getRenderTarget();_.setRenderTarget(xt),_.getClearColor(P),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),qt&&Ot.render($);const Lt=_.toneMapping;_.toneMapping=di;const Xt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),V===!0&&ot.setGlobalState(_.clippingPlanes,Z),Js(C,$,Z),D.updateMultisampleRenderTarget(xt),D.updateRenderTargetMipmap(xt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Nt=0,ue=G.length;Nt<ue;Nt++){const _e=G[Nt],be=_e.object,Ze=_e.geometry,ce=_e.material,Ut=_e.group;if(ce.side===Fe&&be.layers.test(Z.layers)){const ze=ce.side;ce.side=Ke,ce.needsUpdate=!0,Cc(be,$,Z,Ze,ce,Ut),ce.side=ze,ce.needsUpdate=!0,Kt=!0}}Kt===!0&&(D.updateMultisampleRenderTarget(xt),D.updateRenderTargetMipmap(xt))}_.setRenderTarget(Pt),_.setClearColor(P,z),Xt!==void 0&&(Z.viewport=Xt),_.toneMapping=Lt}function Js(C,G,$){const Z=G.isScene===!0?G.overrideMaterial:null;for(let W=0,xt=C.length;W<xt;W++){const wt=C[W],Pt=wt.object,Lt=wt.geometry,Xt=Z===null?wt.material:Z,Kt=wt.group;Pt.layers.test($.layers)&&Cc(Pt,G,$,Lt,Xt,Kt)}}function Cc(C,G,$,Z,W,xt){C.onBeforeRender(_,G,$,Z,W,xt),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(_,G,$,Z,C,xt),W.transparent===!0&&W.side===Fe&&W.forceSinglePass===!1?(W.side=Ke,W.needsUpdate=!0,_.renderBufferDirect($,G,Z,W,C,xt),W.side=Pn,W.needsUpdate=!0,_.renderBufferDirect($,G,Z,W,C,xt),W.side=Fe):_.renderBufferDirect($,G,Z,W,C,xt),C.onAfterRender(_,G,$,Z,W,xt)}function Qs(C,G,$){G.isScene!==!0&&(G=Gt);const Z=vt.get(C),W=f.state.lights,xt=f.state.shadowsArray,wt=W.state.version,Pt=Q.getParameters(C,W.state,xt,G,$),Lt=Q.getProgramCacheKey(Pt);let Xt=Z.programs;Z.environment=C.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(C.isMeshStandardMaterial?X:E).get(C.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Xt===void 0&&(C.addEventListener("dispose",ie),Xt=new Map,Z.programs=Xt);let Kt=Xt.get(Lt);if(Kt!==void 0){if(Z.currentProgram===Kt&&Z.lightsStateVersion===wt)return Ic(C,Pt),Kt}else Pt.uniforms=Q.getUniforms(C),C.onBeforeCompile(Pt,_),Kt=Q.acquireProgram(Pt,Lt),Xt.set(Lt,Kt),Z.uniforms=Pt.uniforms;const Nt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Nt.clippingPlanes=ot.uniform),Ic(C,Pt),Z.needsLights=Mu(C),Z.lightsStateVersion=wt,Z.needsLights&&(Nt.ambientLightColor.value=W.state.ambient,Nt.lightProbe.value=W.state.probe,Nt.directionalLights.value=W.state.directional,Nt.directionalLightShadows.value=W.state.directionalShadow,Nt.spotLights.value=W.state.spot,Nt.spotLightShadows.value=W.state.spotShadow,Nt.rectAreaLights.value=W.state.rectArea,Nt.ltc_1.value=W.state.rectAreaLTC1,Nt.ltc_2.value=W.state.rectAreaLTC2,Nt.pointLights.value=W.state.point,Nt.pointLightShadows.value=W.state.pointShadow,Nt.hemisphereLights.value=W.state.hemi,Nt.directionalShadowMap.value=W.state.directionalShadowMap,Nt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Nt.spotShadowMap.value=W.state.spotShadowMap,Nt.spotLightMatrix.value=W.state.spotLightMatrix,Nt.spotLightMap.value=W.state.spotLightMap,Nt.pointShadowMap.value=W.state.pointShadowMap,Nt.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Kt,Z.uniformsList=null,Kt}function Pc(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=Hr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Ic(C,G){const $=vt.get(C);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function vu(C,G,$,Z,W){G.isScene!==!0&&(G=Gt),D.resetTextureUnits();const xt=G.fog,wt=Z.isMeshStandardMaterial?G.environment:null,Pt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Oe,Lt=(Z.isMeshStandardMaterial?X:E).get(Z.envMap||wt),Xt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Kt=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Nt=!!$.morphAttributes.position,ue=!!$.morphAttributes.normal,_e=!!$.morphAttributes.color;let be=di;Z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(be=_.toneMapping);const Ze=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ce=Ze!==void 0?Ze.length:0,Ut=vt.get(Z),ze=f.state.lights;if(V===!0&&(K===!0||C!==N)){const sn=C===N&&Z.id===T;ot.setState(Z,C,sn)}let le=!1;Z.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ze.state.version||Ut.outputColorSpace!==Pt||W.isBatchedMesh&&Ut.batching===!1||!W.isBatchedMesh&&Ut.batching===!0||W.isBatchedMesh&&Ut.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ut.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ut.instancing===!1||!W.isInstancedMesh&&Ut.instancing===!0||W.isSkinnedMesh&&Ut.skinning===!1||!W.isSkinnedMesh&&Ut.skinning===!0||W.isInstancedMesh&&Ut.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ut.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ut.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ut.instancingMorph===!1&&W.morphTexture!==null||Ut.envMap!==Lt||Z.fog===!0&&Ut.fog!==xt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ot.numPlanes||Ut.numIntersection!==ot.numIntersection)||Ut.vertexAlphas!==Xt||Ut.vertexTangents!==Kt||Ut.morphTargets!==Nt||Ut.morphNormals!==ue||Ut.morphColors!==_e||Ut.toneMapping!==be||Ut.morphTargetsCount!==ce)&&(le=!0):(le=!0,Ut.__version=Z.version);let dn=Ut.currentProgram;le===!0&&(dn=Qs(Z,G,W));let Ui=!1,Je=!1,co=!1;const Te=dn.getUniforms(),Qn=Ut.uniforms;if(mt.useProgram(dn.program)&&(Ui=!0,Je=!0,co=!0),Z.id!==T&&(T=Z.id,Je=!0),Ui||N!==C){ht.reverseDepthBuffer?(ct.copy(C.projectionMatrix),Cd(ct),Pd(ct),Te.setValue(I,"projectionMatrix",ct)):Te.setValue(I,"projectionMatrix",C.projectionMatrix),Te.setValue(I,"viewMatrix",C.matrixWorldInverse);const sn=Te.map.cameraPosition;sn!==void 0&&sn.setValue(I,It.setFromMatrixPosition(C.matrixWorld)),ht.logarithmicDepthBuffer&&Te.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Te.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,Je=!0,co=!0)}if(W.isSkinnedMesh){Te.setOptional(I,W,"bindMatrix"),Te.setOptional(I,W,"bindMatrixInverse");const sn=W.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Te.setValue(I,"boneTexture",sn.boneTexture,D))}W.isBatchedMesh&&(Te.setOptional(I,W,"batchingTexture"),Te.setValue(I,"batchingTexture",W._matricesTexture,D),Te.setOptional(I,W,"batchingIdTexture"),Te.setValue(I,"batchingIdTexture",W._indirectTexture,D),Te.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Te.setValue(I,"batchingColorTexture",W._colorsTexture,D));const lo=$.morphAttributes;if((lo.position!==void 0||lo.normal!==void 0||lo.color!==void 0)&&Bt.update(W,$,dn),(Je||Ut.receiveShadow!==W.receiveShadow)&&(Ut.receiveShadow=W.receiveShadow,Te.setValue(I,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Qn.envMap.value=Lt,Qn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(Qn.envMapIntensity.value=G.environmentIntensity),Je&&(Te.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&yu(Qn,co),xt&&Z.fog===!0&&tt.refreshFogUniforms(Qn,xt),tt.refreshMaterialUniforms(Qn,Z,A,B,f.state.transmissionRenderTarget[C.id]),Hr.upload(I,Pc(Ut),Qn,D)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Hr.upload(I,Pc(Ut),Qn,D),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Te.setValue(I,"center",W.center),Te.setValue(I,"modelViewMatrix",W.modelViewMatrix),Te.setValue(I,"normalMatrix",W.normalMatrix),Te.setValue(I,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const sn=Z.uniformsGroups;for(let ho=0,Su=sn.length;ho<Su;ho++){const Lc=sn[ho];H.update(Lc,dn),H.bind(Lc,dn)}}return dn}function yu(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Mu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,G,$){vt.get(C.texture).__webglTexture=G,vt.get(C.depthTexture).__webglTexture=$;const Z=vt.get(C);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const $=vt.get(C);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,$=0){w=C,R=G,b=$;let Z=!0,W=null,xt=!1,wt=!1;if(C){const Lt=vt.get(C);if(Lt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(I.FRAMEBUFFER,null),Z=!1;else if(Lt.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(Lt.__hasExternalTextures)D.rebindTextures(C,vt.get(C.texture).__webglTexture,vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Nt=C.depthTexture;if(Lt.__boundDepthTexture!==Nt){if(Nt!==null&&vt.has(Nt)&&(C.width!==Nt.image.width||C.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}const Xt=C.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(wt=!0);const Kt=vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[G])?W=Kt[G][$]:W=Kt[G],xt=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?W=vt.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?W=Kt[$]:W=Kt,y.copy(C.viewport),S.copy(C.scissor),U=C.scissorTest}else y.copy(q).multiplyScalar(A).floor(),S.copy(j).multiplyScalar(A).floor(),U=at;if(mt.bindFramebuffer(I.FRAMEBUFFER,W)&&Z&&mt.drawBuffers(C,W),mt.viewport(y),mt.scissor(S),mt.setScissorTest(U),xt){const Lt=vt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+G,Lt.__webglTexture,$)}else if(wt){const Lt=vt.get(C.texture),Xt=G||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.__webglTexture,$||0,Xt)}T=-1},this.readRenderTargetPixels=function(C,G,$,Z,W,xt,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt){mt.bindFramebuffer(I.FRAMEBUFFER,Pt);try{const Lt=C.texture,Xt=Lt.format,Kt=Lt.type;if(!ht.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Z&&$>=0&&$<=C.height-W&&I.readPixels(G,$,Z,W,jt.convert(Xt),jt.convert(Kt),xt)}finally{const Lt=w!==null?vt.get(w).__webglFramebuffer:null;mt.bindFramebuffer(I.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(C,G,$,Z,W,xt,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Pt=Pt[wt]),Pt){const Lt=C.texture,Xt=Lt.format,Kt=Lt.type;if(!ht.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-Z&&$>=0&&$<=C.height-W){mt.bindFramebuffer(I.FRAMEBUFFER,Pt);const Nt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Nt),I.bufferData(I.PIXEL_PACK_BUFFER,xt.byteLength,I.STREAM_READ),I.readPixels(G,$,Z,W,jt.convert(Xt),jt.convert(Kt),0);const ue=w!==null?vt.get(w).__webglFramebuffer:null;mt.bindFramebuffer(I.FRAMEBUFFER,ue);const _e=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Rd(I,_e,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Nt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,xt),I.deleteBuffer(Nt),I.deleteSync(_e),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,$=0){C.isTexture!==!0&&(kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const Z=Math.pow(2,-$),W=Math.floor(C.image.width*Z),xt=Math.floor(C.image.height*Z),wt=G!==null?G.x:0,Pt=G!==null?G.y:0;D.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,wt,Pt,W,xt),mt.unbindTexture()},this.copyTextureToTexture=function(C,G,$=null,Z=null,W=0){C.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1],G=arguments[2],W=arguments[3]||0,$=null);let xt,wt,Pt,Lt,Xt,Kt;$!==null?(xt=$.max.x-$.min.x,wt=$.max.y-$.min.y,Pt=$.min.x,Lt=$.min.y):(xt=C.image.width,wt=C.image.height,Pt=0,Lt=0),Z!==null?(Xt=Z.x,Kt=Z.y):(Xt=0,Kt=0);const Nt=jt.convert(G.format),ue=jt.convert(G.type);D.setTexture2D(G,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);const _e=I.getParameter(I.UNPACK_ROW_LENGTH),be=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ze=I.getParameter(I.UNPACK_SKIP_PIXELS),ce=I.getParameter(I.UNPACK_SKIP_ROWS),Ut=I.getParameter(I.UNPACK_SKIP_IMAGES),ze=C.isCompressedTexture?C.mipmaps[W]:C.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,ze.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ze.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Lt),C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,W,Xt,Kt,xt,wt,Nt,ue,ze.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,W,Xt,Kt,ze.width,ze.height,Nt,ze.data):I.texSubImage2D(I.TEXTURE_2D,W,Xt,Kt,xt,wt,Nt,ue,ze),I.pixelStorei(I.UNPACK_ROW_LENGTH,_e),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,be),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ze),I.pixelStorei(I.UNPACK_SKIP_ROWS,ce),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ut),W===0&&G.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),mt.unbindTexture()},this.copyTextureToTexture3D=function(C,G,$=null,Z=null,W=0){C.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Z=arguments[1]||null,C=arguments[2],G=arguments[3],W=arguments[4]||0);let xt,wt,Pt,Lt,Xt,Kt,Nt,ue,_e;const be=C.isCompressedTexture?C.mipmaps[W]:C.image;$!==null?(xt=$.max.x-$.min.x,wt=$.max.y-$.min.y,Pt=$.max.z-$.min.z,Lt=$.min.x,Xt=$.min.y,Kt=$.min.z):(xt=be.width,wt=be.height,Pt=be.depth,Lt=0,Xt=0,Kt=0),Z!==null?(Nt=Z.x,ue=Z.y,_e=Z.z):(Nt=0,ue=0,_e=0);const Ze=jt.convert(G.format),ce=jt.convert(G.type);let Ut;if(G.isData3DTexture)D.setTexture3D(G,0),Ut=I.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)D.setTexture2DArray(G,0),Ut=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);const ze=I.getParameter(I.UNPACK_ROW_LENGTH),le=I.getParameter(I.UNPACK_IMAGE_HEIGHT),dn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ui=I.getParameter(I.UNPACK_SKIP_ROWS),Je=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,be.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,be.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Kt),C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Ut,W,Nt,ue,_e,xt,wt,Pt,Ze,ce,be.data):G.isCompressedArrayTexture?I.compressedTexSubImage3D(Ut,W,Nt,ue,_e,xt,wt,Pt,Ze,be.data):I.texSubImage3D(Ut,W,Nt,ue,_e,xt,wt,Pt,Ze,ce,be),I.pixelStorei(I.UNPACK_ROW_LENGTH,ze),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,le),I.pixelStorei(I.UNPACK_SKIP_PIXELS,dn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ui),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Je),W===0&&G.generateMipmaps&&I.generateMipmap(Ut),mt.unbindTexture()},this.initRenderTarget=function(C){vt.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),mt.unbindTexture()},this.resetState=function(){R=0,b=0,w=null,mt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===cc?"display-p3":"srgb",e.unpackColorSpace=re.workingColorSpace===Qr?"display-p3":"srgb"}}class fc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new fc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kh extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ga,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new L;class pc{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new pc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Cl=new L,Pl=new ae,Il=new ae,Vg=new L,Ll=new Wt,yr=new L,Ho=new wn,Dl=new Wt,Go=new to;class Wg extends ft{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fc,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ln),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yr),this.boundingBox.expandByPoint(yr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,yr),this.boundingSphere.expandByPoint(yr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),t.ray.intersectsSphere(Ho)!==!1&&(Dl.copy(i).invert(),Go.copy(t.ray).applyMatrix4(Dl),!(this.boundingBox!==null&&Go.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Go)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Pl.fromBufferAttribute(i.attributes.skinIndex,t),Il.fromBufferAttribute(i.attributes.skinWeight,t),Cl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const o=Il.getComponent(r);if(o!==0){const a=Pl.getComponent(r);Ll.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Vg.copy(Cl).applyMatrix4(Ll),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class jh extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class $h extends Ie{constructor(t=null,e=1,n=1,i,r,o,a,c,l=qe,h=qe,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nl=new Wt,Xg=new Wt;class mc{constructor(t=[],e=[]){this.uuid=hn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:Xg;Nl.multiplyMatrices(a,e[r]),Nl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new mc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new $h(e,t,t,ln,vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jh),this.bones.push(o),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const o=e[i];t.bones.push(o.uuid);const a=n[i];t.boneInverses.push(a.toArray())}return t}}class Ri extends we{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $i=new Wt,Ul=new Wt,Mr=[],Fl=new Ln,Yg=new Wt,Rs=new ft,Cs=new wn;class he extends ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Yg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Fl.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(Fl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$i),Cs.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$i),Ul.multiplyMatrices(n,$i),Rs.matrixWorld=Ul,Rs.raycast(t,Mr);for(let o=0,a=Mr.length;o<a;o++){const c=Mr[o];c.instanceId=r,c.object=this,e.push(c)}Mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $h(new Float32Array(i*this.count),i,this.count,ic,vn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class no extends yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Kr=new L,jr=new L,zl=new Wt,Ps=new to,Sr=new wn,Vo=new L,Ol=new L;class gc extends $t{constructor(t=new Me,e=new no){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Kr.fromBufferAttribute(e,i-1),jr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Kr.distanceTo(jr);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(i),Sr.radius+=r,t.ray.intersectsSphere(Sr)===!1)return;zl.copy(i).invert(),Ps.copy(t.ray).applyMatrix4(zl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,f=g-1;v<f;v+=l){const m=h.getX(v),x=h.getX(v+1),_=wr(this,t,Ps,c,m,x);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(g-1),f=h.getX(p),m=wr(this,t,Ps,c,v,f);m&&e.push(m)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,f=g-1;v<f;v+=l){const m=wr(this,t,Ps,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=wr(this,t,Ps,c,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function wr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(Kr.fromBufferAttribute(o,i),jr.fromBufferAttribute(o,r),e.distanceSqToSegment(Kr,jr,Vo,Ol)>n)return;Vo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Vo);if(!(c<t.near||c>t.far))return{distance:c,point:Ol.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Bl=new L,kl=new L;class xc extends gc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Bl.fromBufferAttribute(e,i),kl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bl.distanceTo(kl);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qg extends gc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Zh extends yn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hl=new Wt,Xa=new to,br=new wn,Er=new L;class Jh extends $t{constructor(t=new Me,e=new Zh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(i),br.radius+=r,t.ray.intersectsSphere(br)===!1)return;Hl.copy(i).invert(),Xa.copy(t.ray).applyMatrix4(Hl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,v=p;g<v;g++){const f=l.getX(g);Er.fromBufferAttribute(u,f),Gl(Er,f,c,i,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,v=p;g<v;g++)Er.fromBufferAttribute(u,g),Gl(Er,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gl(s,t,e,n,i,r,o){const a=Xa.distanceSqToPoint(s);if(a<e){const c=new L;Xa.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Pi extends Ie{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,p=(o-h)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new pt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],r=[],o=[],a=new L,c=new Wt;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ue(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Ue(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _c extends Dn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Kg extends _c{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function vc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Tr=new L,Wo=new vc,Xo=new vc,Yo=new vc;class Qh extends Dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Tr.subVectors(i[0],i[1]).add(i[0]),l=Tr);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Tr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Wo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,f),Xo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,f),Yo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,f)}else this.curveType==="catmullrom"&&(Wo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Xo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Yo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Wo.calc(c),Xo.calc(c),Yo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vl(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function jg(s,t){const e=1-s;return e*e*t}function $g(s,t){return 2*(1-s)*s*t}function Zg(s,t){return s*s*t}function Os(s,t,e,n){return jg(s,t)+$g(s,e)+Zg(s,n)}function Jg(s,t){const e=1-s;return e*e*e*t}function Qg(s,t){const e=1-s;return 3*e*e*s*t}function tx(s,t){return 3*(1-s)*s*s*t}function ex(s,t){return s*s*s*t}function Bs(s,t,e,n,i){return Jg(s,t)+Qg(s,e)+tx(s,n)+ex(s,i)}class tu extends Dn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bs(t,i.x,r.x,o.x,a.x),Bs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class nx extends Dn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Bs(t,i.x,r.x,o.x,a.x),Bs(t,i.y,r.y,o.y,a.y),Bs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class eu extends Dn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ix extends Dn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends Dn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,i.x,r.x,o.x),Os(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class iu extends Dn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Os(t,i.x,r.x,o.x),Os(t,i.y,r.y,o.y),Os(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class su extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Vl(a,c.x,l.x,h.x,u.x),Vl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var $r=Object.freeze({__proto__:null,ArcCurve:Kg,CatmullRomCurve3:Qh,CubicBezierCurve:tu,CubicBezierCurve3:nx,EllipseCurve:_c,LineCurve:eu,LineCurve3:ix,QuadraticBezierCurve:nu,QuadraticBezierCurve3:iu,SplineCurve:su});class sx extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $r[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new $r[i.type]().fromJSON(i))}return this}}class Wl extends sx{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new eu(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new nu(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new tu(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new su(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new _c(t,e,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Rn extends Me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*i;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ye extends Me{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const v=[],f=n/2;let m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(p,2));function x(){const M=new L,R=new L;let b=0;const w=(e-t)/n;for(let T=0;T<=r;T++){const N=[],y=T/r,S=y*(e-t)+t;for(let U=0;U<=i;U++){const P=U/i,z=P*c+a,F=Math.sin(z),B=Math.cos(z);R.x=S*F,R.y=-y*n+f,R.z=S*B,u.push(R.x,R.y,R.z),M.set(F,w,B).normalize(),d.push(M.x,M.y,M.z),p.push(P,1-y),N.push(g++)}v.push(N)}for(let T=0;T<i;T++)for(let N=0;N<r;N++){const y=v[N][T],S=v[N+1][T],U=v[N+1][T+1],P=v[N][T+1];t>0&&(h.push(y,S,P),b+=3),e>0&&(h.push(S,U,P),b+=3)}l.addGroup(m,b,0),m+=b}function _(M){const R=g,b=new pt,w=new L;let T=0;const N=M===!0?t:e,y=M===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,f*y,0),d.push(0,y,0),p.push(.5,.5),g++;const S=g;for(let U=0;U<=i;U++){const z=U/i*c+a,F=Math.cos(z),B=Math.sin(z);w.x=N*B,w.y=f*y,w.z=N*F,u.push(w.x,w.y,w.z),d.push(0,y,0),b.x=F*.5+.5,b.y=B*.5*y+.5,p.push(b.x,b.y),g++}for(let U=0;U<i;U++){const P=R+U,z=S+U;M===!0?h.push(z,z+1,P):h.push(z+1,z,P),T+=3}l.addGroup(m,T,M===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cn extends ye{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Cn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yc extends Me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const _=new L,M=new L,R=new L;for(let b=0;b<e.length;b+=3)p(e[b+0],_),p(e[b+1],M),p(e[b+2],R),c(_,M,R,x)}function c(x,_,M,R){const b=R+1,w=[];for(let T=0;T<=b;T++){w[T]=[];const N=x.clone().lerp(M,T/b),y=_.clone().lerp(M,T/b),S=b-T;for(let U=0;U<=S;U++)U===0&&T===b?w[T][U]=N:w[T][U]=N.clone().lerp(y,U/S)}for(let T=0;T<b;T++)for(let N=0;N<2*(b-T)-1;N++){const y=Math.floor(N/2);N%2===0?(d(w[T][y+1]),d(w[T+1][y]),d(w[T][y])):(d(w[T][y+1]),d(w[T+1][y+1]),d(w[T+1][y]))}}function l(x){const _=new L;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(x),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){const x=new L;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const M=f(x)/2/Math.PI+.5,R=m(x)/Math.PI+.5;o.push(M,1-R)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const _=o[x+0],M=o[x+2],R=o[x+4],b=Math.max(_,M,R),w=Math.min(_,M,R);b>.9&&w<.1&&(_<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,_){const M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){const x=new L,_=new L,M=new L,R=new L,b=new pt,w=new pt,T=new pt;for(let N=0,y=0;N<r.length;N+=9,y+=6){x.set(r[N+0],r[N+1],r[N+2]),_.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),b.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),T.set(o[y+4],o[y+5]),R.copy(x).add(_).add(M).divideScalar(3);const S=f(R);v(b,y+0,x,S),v(w,y+2,_,S),v(T,y+4,M,S)}}function v(x,_,M,R){R<0&&x.x===1&&(o[_]=x.x-1),M.x===0&&M.z===0&&(o[_]=R/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yc(t.vertices,t.indices,t.radius,t.details)}}const Ar=new L,Rr=new L,qo=new L,Cr=new cn;class rx extends Me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(is*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:v,b:f,c:m}=Cr;if(v.fromBufferAttribute(a,l[0]),f.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Cr.getNormal(qo),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const _=(x+1)%3,M=u[x],R=u[_],b=Cr[h[x]],w=Cr[h[_]],T=`${M}_${R}`,N=`${R}_${M}`;N in d&&d[N]?(qo.dot(d[N].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(w.x,w.y,w.z)),d[N]=null):T in d||(d[T]={index0:l[x],index1:l[_],normal:qo.clone()})}}for(const g in d)if(d[g]){const{index0:v,index1:f}=d[g];Ar.fromBufferAttribute(a,v),Rr.fromBufferAttribute(a,f),p.push(Ar.x,Ar.y,Ar.z),p.push(Rr.x,Rr.y,Rr.z)}this.setAttribute("position",new se(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class io extends Wl{constructor(t){super(t),this.uuid=hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Wl().fromJSON(i))}return this}}const ox={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=ru(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,p;if(n&&(r=ux(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Ys(r,o,e,a,c,p,0),o}};function ru(s,t,e,n,i){let r,o;if(i===Sx(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Xl(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Xl(r,s[r],s[r+1],o);return o&&so(o,o.next)&&(Ks(o),o=o.next),o}function Ni(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(so(e,e.next)||Se(e.prev,e,e.next)===0)){if(Ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ys(s,t,e,n,i,r,o){if(!s)return;!o&&r&&gx(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?cx(s,n,i,r):ax(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),Ks(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=lx(Ni(s),t,e),Ys(s,t,e,n,i,r,2)):o===2&&hx(s,t,e,n,i,r):Ys(Ni(s),t,e,n,i,r,1);break}}}function ax(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&es(i,a,r,c,o,l,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cx(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Se(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,f=h>u?h>d?h:d:u>d?u:d,m=Ya(p,g,t,e,n),x=Ya(v,f,t,e,n);let _=s.prevZ,M=s.nextZ;for(;_&&_.z>=m&&M&&M.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=f&&_!==i&&_!==o&&es(a,h,c,u,l,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=v&&M.y>=g&&M.y<=f&&M!==i&&M!==o&&es(a,h,c,u,l,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=f&&_!==i&&_!==o&&es(a,h,c,u,l,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=f&&M!==i&&M!==o&&es(a,h,c,u,l,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lx(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!so(i,r)&&ou(i,n,n.next,r)&&qs(i,r)&&qs(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ks(n),Ks(n.next),n=s=r),n=n.next}while(n!==s);return Ni(n)}function hx(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&vx(o,a)){let c=au(o,a);o=Ni(o,o.next),c=Ni(c,c.next),Ys(o,t,e,n,i,r,0),Ys(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ux(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=ru(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(_x(l));for(i.sort(dx),r=0;r<i.length;r++)e=fx(i[r],e);return e}function dx(s,t){return s.x-t.x}function fx(s,t){const e=px(s,t);if(!e)return t;const n=au(e,s);return Ni(n,n.next),Ni(e,e.next)}function px(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&es(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qs(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&mx(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function mx(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function gx(s,t,e,n){let i=s;do i.z===0&&(i.z=Ya(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,xx(i)}function xx(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function Ya(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function _x(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function es(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function vx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!yx(s,t)&&(qs(s,t)&&qs(t,s)&&Mx(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||so(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function so(s,t){return s.x===t.x&&s.y===t.y}function ou(s,t,e,n){const i=Ir(Se(s,t,e)),r=Ir(Se(s,t,n)),o=Ir(Se(e,n,s)),a=Ir(Se(e,n,t));return!!(i!==r&&o!==a||i===0&&Pr(s,e,t)||r===0&&Pr(s,n,t)||o===0&&Pr(e,s,n)||a===0&&Pr(e,t,n))}function Pr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ir(s){return s>0?1:s<0?-1:0}function yx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function qs(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function Mx(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function au(s,t){const e=new qa(s.i,s.x,s.y),n=new qa(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xl(s,t,e,n){const i=new qa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ks(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function qa(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sx(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ks{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ks.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Yl(t),ql(n,t);let o=t.length;e.forEach(Yl);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,ql(n,e[c]);const a=ox.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Yl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ql(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class $s extends Me{constructor(t=new io([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:wx;let _,M=!1,R,b,w,T;m&&(_=m.getSpacedPoints(h),M=!0,d=!1,R=m.computeFrenetFrames(h,!1),b=new L,w=new L,T=new L),d||(f=0,p=0,g=0,v=0);const N=a.extractPoints(l);let y=N.shape;const S=N.holes;if(!ks.isClockWise(y)){y=y.reverse();for(let it=0,I=S.length;it<I;it++){const dt=S[it];ks.isClockWise(dt)&&(S[it]=dt.reverse())}}const P=ks.triangulateShape(y,S),z=y;for(let it=0,I=S.length;it<I;it++){const dt=S[it];y=y.concat(dt)}function F(it,I,dt){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(I,dt)}const B=y.length,A=P.length;function O(it,I,dt){let gt,ht,mt;const Ct=it.x-I.x,vt=it.y-I.y,D=dt.x-it.x,E=dt.y-it.y,X=Ct*Ct+vt*vt,nt=Ct*E-vt*D;if(Math.abs(nt)>Number.EPSILON){const rt=Math.sqrt(X),k=Math.sqrt(D*D+E*E),Q=I.x-vt/rt,tt=I.y+Ct/rt,lt=dt.x-E/k,At=dt.y+D/k,ot=((lt-Q)*E-(At-tt)*D)/(Ct*E-vt*D);gt=Q+Ct*ot-it.x,ht=tt+vt*ot-it.y;const yt=gt*gt+ht*ht;if(yt<=2)return new pt(gt,ht);mt=Math.sqrt(yt/2)}else{let rt=!1;Ct>Number.EPSILON?D>Number.EPSILON&&(rt=!0):Ct<-Number.EPSILON?D<-Number.EPSILON&&(rt=!0):Math.sign(vt)===Math.sign(E)&&(rt=!0),rt?(gt=-vt,ht=Ct,mt=Math.sqrt(X)):(gt=Ct,ht=vt,mt=Math.sqrt(X/2))}return new pt(gt/mt,ht/mt)}const Y=[];for(let it=0,I=z.length,dt=I-1,gt=it+1;it<I;it++,dt++,gt++)dt===I&&(dt=0),gt===I&&(gt=0),Y[it]=O(z[it],z[dt],z[gt]);const q=[];let j,at=Y.concat();for(let it=0,I=S.length;it<I;it++){const dt=S[it];j=[];for(let gt=0,ht=dt.length,mt=ht-1,Ct=gt+1;gt<ht;gt++,mt++,Ct++)mt===ht&&(mt=0),Ct===ht&&(Ct=0),j[gt]=O(dt[gt],dt[mt],dt[Ct]);q.push(j),at=at.concat(j)}for(let it=0;it<f;it++){const I=it/f,dt=p*Math.cos(I*Math.PI/2),gt=g*Math.sin(I*Math.PI/2)+v;for(let ht=0,mt=z.length;ht<mt;ht++){const Ct=F(z[ht],Y[ht],gt);ut(Ct.x,Ct.y,-dt)}for(let ht=0,mt=S.length;ht<mt;ht++){const Ct=S[ht];j=q[ht];for(let vt=0,D=Ct.length;vt<D;vt++){const E=F(Ct[vt],j[vt],gt);ut(E.x,E.y,-dt)}}}const et=g+v;for(let it=0;it<B;it++){const I=d?F(y[it],at[it],et):y[it];M?(w.copy(R.normals[0]).multiplyScalar(I.x),b.copy(R.binormals[0]).multiplyScalar(I.y),T.copy(_[0]).add(w).add(b),ut(T.x,T.y,T.z)):ut(I.x,I.y,0)}for(let it=1;it<=h;it++)for(let I=0;I<B;I++){const dt=d?F(y[I],at[I],et):y[I];M?(w.copy(R.normals[it]).multiplyScalar(dt.x),b.copy(R.binormals[it]).multiplyScalar(dt.y),T.copy(_[it]).add(w).add(b),ut(T.x,T.y,T.z)):ut(dt.x,dt.y,u/h*it)}for(let it=f-1;it>=0;it--){const I=it/f,dt=p*Math.cos(I*Math.PI/2),gt=g*Math.sin(I*Math.PI/2)+v;for(let ht=0,mt=z.length;ht<mt;ht++){const Ct=F(z[ht],Y[ht],gt);ut(Ct.x,Ct.y,u+dt)}for(let ht=0,mt=S.length;ht<mt;ht++){const Ct=S[ht];j=q[ht];for(let vt=0,D=Ct.length;vt<D;vt++){const E=F(Ct[vt],j[vt],gt);M?ut(E.x,E.y+_[h-1].y,_[h-1].x+dt):ut(E.x,E.y,u+dt)}}}V(),K();function V(){const it=i.length/3;if(d){let I=0,dt=B*I;for(let gt=0;gt<A;gt++){const ht=P[gt];It(ht[2]+dt,ht[1]+dt,ht[0]+dt)}I=h+f*2,dt=B*I;for(let gt=0;gt<A;gt++){const ht=P[gt];It(ht[0]+dt,ht[1]+dt,ht[2]+dt)}}else{for(let I=0;I<A;I++){const dt=P[I];It(dt[2],dt[1],dt[0])}for(let I=0;I<A;I++){const dt=P[I];It(dt[0]+B*h,dt[1]+B*h,dt[2]+B*h)}}n.addGroup(it,i.length/3-it,0)}function K(){const it=i.length/3;let I=0;ct(z,I),I+=z.length;for(let dt=0,gt=S.length;dt<gt;dt++){const ht=S[dt];ct(ht,I),I+=ht.length}n.addGroup(it,i.length/3-it,1)}function ct(it,I){let dt=it.length;for(;--dt>=0;){const gt=dt;let ht=dt-1;ht<0&&(ht=it.length-1);for(let mt=0,Ct=h+f*2;mt<Ct;mt++){const vt=B*mt,D=B*(mt+1),E=I+gt+vt,X=I+ht+vt,nt=I+ht+D,rt=I+gt+D;Rt(E,X,nt,rt)}}}function ut(it,I,dt){c.push(it),c.push(I),c.push(dt)}function It(it,I,dt){Gt(it),Gt(I),Gt(dt);const gt=i.length/3,ht=x.generateTopUV(n,i,gt-3,gt-2,gt-1);qt(ht[0]),qt(ht[1]),qt(ht[2])}function Rt(it,I,dt,gt){Gt(it),Gt(I),Gt(gt),Gt(I),Gt(dt),Gt(gt);const ht=i.length/3,mt=x.generateSideWallUV(n,i,ht-6,ht-3,ht-2,ht-1);qt(mt[0]),qt(mt[1]),qt(mt[3]),qt(mt[1]),qt(mt[2]),qt(mt[3])}function Gt(it){i.push(c[it*3+0]),i.push(c[it*3+1]),i.push(c[it*3+2])}function qt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bx(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new $r[i.type]().fromJSON(i)),new $s(n,t.options)}}const wx={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new pt(r,o),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],p=t[i*3+1],g=t[i*3+2],v=t[r*3],f=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pt(o,1-c),new pt(l,1-u),new pt(d,1-g),new pt(v,1-m)]:[new pt(a,1-c),new pt(h,1-u),new pt(p,1-g),new pt(f,1-m)]}};function bx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Zr extends yc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zr(t.radius,t.detail)}}class Ge extends Me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,d=new L,p=[],g=[],v=[],f=[];for(let m=0;m<=n;m++){const x=[],_=m/n;let M=0;m===0&&o===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){const b=R/e;u.x=-t*Math.cos(i+b*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),f.push(b+M,1-_),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const _=h[m][x+1],M=h[m][x],R=h[m+1][x],b=h[m+1][x+1];(m!==0||o>0)&&p.push(_,M,b),(m!==n-1||c<Math.PI)&&p.push(M,R,b)}this.setIndex(p),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(v,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ci extends Me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const v=g/i*r,f=p/n*Math.PI*2;u.x=(t+e*Math.cos(f))*Math.cos(v),u.y=(t+e*Math.cos(f))*Math.sin(v),u.z=e*Math.sin(f),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const v=(i+1)*p+g-1,f=(i+1)*(p-1)+g-1,m=(i+1)*(p-1)+g,x=(i+1)*p+g;o.push(v,f,x),o.push(f,m,x)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Mc extends Me{constructor(t=new iu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new pt;let h=new L;const u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(p,2));function v(){for(let _=0;_<e;_++)f(_);f(r===!1?e:0),x(),m()}function f(_){h=t.getPointAt(_/e,h);const M=o.normals[_],R=o.binormals[_];for(let b=0;b<=i;b++){const w=b/i*Math.PI*2,T=Math.sin(w),N=-Math.cos(w);c.x=N*M.x+T*R.x,c.y=N*M.y+T*R.y,c.z=N*M.z+T*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let M=1;M<=i;M++){const R=(i+1)*(_-1)+(M-1),b=(i+1)*_+(M-1),w=(i+1)*_+M,T=(i+1)*(_-1)+M;g.push(R,b,T),g.push(b,w,T)}}function x(){for(let _=0;_<=e;_++)for(let M=0;M<=i;M++)l.x=_/e,l.y=M/i,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Mc(new $r[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class zt extends yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nn extends zt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ex extends yn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}function Lr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Tx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ax(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Kl(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let c=0;c!==t;++c)i[o++]=s[a+c]}return i}function cu(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}class Zs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Rx extends Zs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,a=2*e-n;break;case Bc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Oc:o=t,c=2*n-e;break;case Bc:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),v=g*g,f=v*g,m=-d*f+2*d*v-d*g,x=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-p)*f+(1.5+p)*v+.5*g,M=p*f-p*v;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+x*o[l+R]+_*o[c+R]+M*o[u+R];return r}}class Cx extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}}class Px extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Un{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Px(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rx(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vs:e=this.InterpolantFactoryMethodDiscrete;break;case Ws:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Tx(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===uo,r=t.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{const u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[d+g]||v!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ws;class vs extends Un{constructor(t,e,n){super(t,e,n)}}vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Vs;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;class lu extends Un{}lu.prototype.ValueTypeName="color";class ps extends Un{}ps.prototype.ValueTypeName="number";class Ix extends Zs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e);let l=t*a;for(let h=l+a;l!==h;l+=4)Sn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class ms extends Un{InterpolantFactoryMethodLinear(t){return new Ix(this.times,this.values,this.getValueSize(),t)}}ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;class ys extends Un{constructor(t,e,n){super(t,e,n)}}ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Vs;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends Un{}gs.prototype.ValueTypeName="vector";class Lx{constructor(t="",e=-1,n=[],i=Ju){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=hn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Nx(n[o]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Un.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=Ax(c);c=Kl(c,1,h),l=Kl(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ps(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,p,g,v){if(p.length!==0){const f=[],m=[];cu(p,f,m,g),f.length!==0&&v.push(new u(d,f,m))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const p={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)p[d[g].morphTargets[v]]=-1;for(const v in p){const f=[],m=[];for(let x=0;x!==d[g].morphTargets.length;++x){const _=d[g];f.push(_.time),m.push(_.morphTarget===v?1:0)}i.push(new ps(".morphTargetInfluence["+v+"]",f,m))}c=p.length*o}else{const p=".bones["+e[u].name+"]";n(gs,p+".position",d,"pos",i),n(ms,p+".quaternion",d,"rot",i),n(gs,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Dx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ps;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return lu;case"quaternion":return ms;case"bool":case"boolean":return vs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Nx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Dx(s.type);if(s.times===void 0){const e=[],n=[];cu(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const li={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ux{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const Fx=new Ux;class Ms{constructor(t){this.manager=t!==void 0?t:Fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gn={};class zx extends Error{constructor(t,e){super(t),this.response=e}}class hu extends Ms{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=li.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Gn[t]!==void 0){Gn[t].push({onLoad:e,onProgress:n,onError:i});return}Gn[t]=[],Gn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Gn[t],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0;let v=0;const f=new ReadableStream({start(m){x();function x(){u.read().then(({done:_,value:M})=>{if(_)m.close();else{v+=M.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let b=0,w=h.length;b<w;b++){const T=h[b];T.onProgress&&T.onProgress(R)}m.enqueue(M),x()}},_=>{m.error(_)})}}});return new Response(f)}else throw new zx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{li.add(t,l);const h=Gn[t];delete Gn[t];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{const h=Gn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Gn[t];for(let u=0,d=h.length;u<d;u++){const p=h[u];p.onError&&p.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Ox extends Ms{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=li.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Xs("img");function c(){h(),li.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class uu extends Ms{constructor(t){super(t)}load(t,e,n,i){const r=new Ie,o=new Ox(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class ro extends $t{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bx extends ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ko=new Wt,jl=new L,$l=new L;class Sc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),$l.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($l),e.updateMatrixWorld(),Ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ko),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class kx extends Sc{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ds*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Hx extends ro{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new kx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Zl=new Wt,Is=new L,jo=new L;class Gx extends Sc{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Is.setFromMatrixPosition(t.matrixWorld),n.position.copy(Is),jo.copy(n.position),jo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(jo),n.updateMatrixWorld(),i.makeTranslation(-Is.x,-Is.y,-Is.z),Zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl)}}class Vx extends ro{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wx extends Sc{constructor(){super(new uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ka extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Wx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hs{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Xx extends Ms{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=li.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return li.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),li.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});li.add(t,c),r.manager.itemStart(t)}}class Yx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Jl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Jl(){return performance.now()}const wc="\\[\\]\\.:\\/",qx=new RegExp("["+wc+"]","g"),bc="[^"+wc+"]",Kx="[^"+wc.replace("\\.","")+"]",jx=/((?:WC+[\/:])*)/.source.replace("WC",bc),$x=/(WCOD+)?/.source.replace("WCOD",Kx),Zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),Jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Qx=new RegExp("^"+jx+$x+Zx+Jx+"$"),t_=["material","materials","bones","map"];class e_{constructor(t,e,n){const i=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class fe{constructor(t,e,n){this.path=e,this.parsedPath=n||fe.parseTrackName(e),this.node=fe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new fe.Composite(t,e,n):new fe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qx,"")}static parseTrackName(t){const e=Qx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);t_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=fe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[i];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}fe.Composite=e_;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qa);function Yn(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Me;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const p=s[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Ql(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][d]);const g=Ql(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ql(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new we(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function th(s,t){if(t===Qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Ha||t===Ph){let e=s.getIndex();if(e===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Ha)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class du extends Ms{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new o_(e)}),this.register(function(e){return new a_(e)}),this.register(function(e){return new g_(e)}),this.register(function(e){return new x_(e)}),this.register(function(e){return new __(e)}),this.register(function(e){return new l_(e)}),this.register(function(e){return new h_(e)}),this.register(function(e){return new u_(e)}),this.register(function(e){return new d_(e)}),this.register(function(e){return new r_(e)}),this.register(function(e){return new f_(e)}),this.register(function(e){return new c_(e)}),this.register(function(e){return new m_(e)}),this.register(function(e){return new p_(e)}),this.register(function(e){return new i_(e)}),this.register(function(e){return new v_(e)}),this.register(function(e){return new y_(e)})}load(t,e,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Hs.extractUrlBase(t);o=Hs.resolveURL(l,this.path)}else o=Hs.extractUrlBase(t);this.manager.itemStart(t);const a=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new hu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===fu){try{o[ee.KHR_BINARY_GLTF]=new M_(t)}catch(u){i&&i(u);return}r=JSON.parse(o[ee.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new N_(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ee.KHR_MATERIALS_UNLIT:o[u]=new s_;break;case ee.KHR_DRACO_MESH_COMPRESSION:o[u]=new S_(r,this.dracoLoader);break;case ee.KHR_TEXTURE_TRANSFORM:o[u]=new w_;break;case ee.KHR_MESH_QUANTIZATION:o[u]=new b_;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function n_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const ee={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class i_{constructor(t){this.parser=t,this.name=ee.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let l;const h=new Dt(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Oe);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ka(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Vx(h),l.distance=u;break;case"spot":l=new Hx(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,qn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}}class s_{constructor(){this.name=ee.KHR_MATERIALS_UNLIT}getMaterialType(){return ge}extendParams(t,e,n){const i=[];t.color=new Dt(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Oe),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ae))}return Promise.all(i)}}class r_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class o_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new pt(a,a)}return Promise.all(r)}}class a_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class c_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class l_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Dt(0,0,0),e.sheenRoughness=0,e.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Oe)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ae)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class h_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class u_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return e.attenuationColor=new Dt().setRGB(a[0],a[1],a[2],Oe),Promise.all(r)}}class d_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class f_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return e.specularColor=new Dt().setRGB(a[0],a[1],a[2],Oe),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ae)),Promise.all(r)}}class p_{constructor(t){this.parser=t,this.name=ee.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}}class m_{constructor(t){this.parser=t,this.name=ee.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class g_{constructor(t){this.parser=t,this.name=ee.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class x_{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class __{constructor(t){this.parser=t,this.name=ee.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class v_{constructor(t){this.name=ee.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}}class y_{constructor(t){this.name=ee.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==an.TRIANGLES&&l.mode!==an.TRIANGLE_STRIP&&l.mode!==an.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(const g of u){const v=new Wt,f=new L,m=new Sn,x=new L(1,1,1),_=new he(g.geometry,g.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,M),c.SCALE&&x.fromBufferAttribute(c.SCALE,M),_.setMatrixAt(M,v.compose(f,m,x));for(const M in c)if(M==="_COLOR_0"){const R=c[M];_.instanceColor=new Ri(R.array,R.itemSize,R.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);$t.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const fu="glTF",Ls=12,eh={JSON:1313821514,BIN:5130562};class M_{constructor(t){this.name=ee.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Ls),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==fu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ls,r=new DataView(t,Ls);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===eh.JSON){const l=new Uint8Array(t,Ls+o,a);this.content=n.decode(l)}else if(c===eh.BIN){const l=Ls+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class S_{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ee.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=ja[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=ja[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],p=rs[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(const g in p.attributes){const v=p.attributes[g],f=c[g];f!==void 0&&(v.normalized=f)}u(p)},a,l,Oe,d)})})}}class w_{constructor(){this.name=ee.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class b_{constructor(){this.name=ee.KHR_MESH_QUANTIZATION}}class pu extends Zs{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-e,u=(n-e)/h,d=u*u,p=d*u,g=t*l,v=g-l,f=-2*p+3*d,m=p-d,x=1-f,_=m-d+u;for(let M=0;M!==a;M++){const R=o[v+M+a],b=o[v+M+c]*h,w=o[g+M+a],T=o[g+M]*h;r[M]=x*R+_*b+f*w+m*T}return r}}const E_=new Sn;class T_ extends pu{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return E_.fromArray(r).normalize().toArray(r),r}}const an={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},rs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nh={9728:qe,9729:nn,9984:yh,9985:Nr,9986:Ds,9987:jn},ih={33071:ci,33648:Vr,10497:Ii},$o={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ja={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},oi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},A_={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Vs},Zo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function R_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pn})),s.DefaultMaterial}function yi(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function qn(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function C_(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,h=t.length;l<h;l++){const u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){const u=t[l];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function P_(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function I_(s){let t;const e=s.extensions&&s.extensions[ee.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Jo(e.attributes):t=s.indices+":"+Jo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Jo(s.targets[n]);return t}function Jo(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function $a(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function L_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const D_=new Wt;class N_{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new n_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new uu(this.options.manager):this.textureLoader=new Xx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return yi(r,a,i),qn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const o=e[i].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ee.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Hs.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const o=$o[i.type],a=rs[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new we(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=$o[i.type],l=rs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let v,f;if(p&&p!==u){const m=Math.floor(d/p),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let _=e.cache.get(x);_||(v=new l(a,m*p,i.count*p/h),_=new Gg(v,p/h),e.cache.add(x,_)),f=new pc(_,c,d%p/h,g)}else a===null?v=new l(i.count*c):v=new l(a,d,i.count*c),f=new we(v,c,g);if(i.sparse!==void 0){const m=$o.SCALAR,x=rs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,R=new x(o[1],_,i.sparse.count*m),b=new l(o[2],M,i.sparse.count*c);a!==null&&(f=new we(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let w=0,T=R.length;w<T;w++){const N=R[w];if(f.setX(N,b[w*c]),c>=2&&f.setY(N,b[w*c+1]),c>=3&&f.setZ(N,b[w*c+2]),c>=4&&f.setW(N,b[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=g}return f})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const i=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=nh[d.magFilter]||nn,h.minFilter=nh[d.minFilter]||jn,h.wrapS=ih[d.wrapS]||Ii,h.wrapT=ih[d.wrapT]||Ii,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const o=i.images[t],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let g=d;e.isImageBitmapLoader===!0&&(g=function(v){const f=new Ie(v);f.needsUpdate=!0,d(f)}),e.load(Hs.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),qn(u,o),u.userData.mimeType=o.mimeType||L_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ee.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ee.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[ee.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Zh,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new no,yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return zt}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let o;const a={},c=r.extensions||{},l=[];if(c[ee.KHR_MATERIALS_UNLIT]){const u=i[ee.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Dt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Oe),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,Ae)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Fe);const h=r.alphaMode||Zo.OPAQUE;if(h===Zo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Zo.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ge&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ge&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ge){const u=r.emissiveFactor;a.emissive=new Dt().setRGB(u[0],u[1],u[2],Oe)}return r.emissiveTexture!==void 0&&o!==ge&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ae)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),qn(u,r),e.associations.set(u,{materials:t}),r.extensions&&yi(i,u,r),u})}createUniqueName(t){const e=fe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ee.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return sh(c,a,e)})}const o=[];for(let a=0,c=t.length;a<c;a++){const l=t[a],h=I_(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[ee.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=sh(new Me,l,e),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?R_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,g=h.length;p<g;p++){const v=h[p],f=o[p];let m;const x=l[p];if(f.mode===an.TRIANGLES||f.mode===an.TRIANGLE_STRIP||f.mode===an.TRIANGLE_FAN||f.mode===void 0)m=r.isSkinnedMesh===!0?new Wg(v,x):new ft(v,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===an.TRIANGLE_STRIP?m.geometry=th(m.geometry,Ph):f.mode===an.TRIANGLE_FAN&&(m.geometry=th(m.geometry,Ha));else if(f.mode===an.LINES)m=new xc(v,x);else if(f.mode===an.LINE_STRIP)m=new gc(v,x);else if(f.mode===an.LINE_LOOP)m=new qg(v,x);else if(f.mode===an.POINTS)m=new Jh(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&P_(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),qn(m,r),f.extensions&&yi(i,m,f),e.assignFinalMaterial(m),u.push(m)}for(let p=0,g=u.length;p<g;p++)e.associations.set(u[p],{meshes:t,primitives:p});if(u.length===1)return r.extensions&&yi(i,u[0],r),u[0];const d=new pe;r.extensions&&yi(i,d,r),e.associations.set(d,{meshes:t});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Xe(Td.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new uc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),qn(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new Wt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new mc(a,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const p=i.channels[u],g=i.samplers[p.sampler],v=p.target,f=v.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,x=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],p=u[1],g=u[2],v=u[3],f=u[4],m=[];for(let x=0,_=d.length;x<_;x++){const M=d[x],R=p[x],b=g[x],w=v[x],T=f[x];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const N=n._createAnimationTracks(M,R,b,w,T);if(N)for(let y=0;y<N.length;y++)m.push(N[y])}return new Lx(r,void 0,m)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,D_)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new jh:l.length>1?h=new pe:l.length===1?h=l[0]:h=new $t,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),qn(h,r),r.extensions&&yi(n,h,r),r.matrix!==void 0){const u=new Wt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new pe;n.name&&(r.name=i.createUniqueName(n.name)),qn(r,n),n.extensions&&yi(e,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,p]of i.associations)(d instanceof yn||d instanceof Ie)&&u.set(d,p);return h.traverse(d=>{const p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){const o=[],a=t.name?t.name:t.uuid,c=[];oi[r.path]===oi.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(oi[r.path]){case oi.weights:l=ps;break;case oi.rotation:l=ms;break;case oi.position:case oi.scale:l=gs;break;default:switch(n.itemSize){case 1:l=ps;break;case 2:case 3:default:l=gs;break}break}const h=i.interpolation!==void 0?A_[i.interpolation]:Ws,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){const g=new l(c[d]+"."+oi[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=$a(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof ms?T_:pu;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function U_(s,t,e){const n=t.attributes,i=new Ln;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){const h=$a(rs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new L,c=new L;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){const v=$a(rs[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new wn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function sh(s,t,e){const n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=ja[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){const o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return re.workingColorSpace!==Oe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${re.workingColorSpace}" not supported.`),qn(s,t),U_(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?C_(s,t.targets,e):s})}const mu={size:1500},Yt={start:{x:0,y:0,z:470},groundClearance:1.35,hoverGrace:.7,liftOffVy:6,startHeading:180,cruiseSpeed:26,minSpeed:0,maxSpeed:44,accel:9,maxYawRate:62,yawAccel:240,maxClimb:20,climbAccel:55,minAltitude:6,maxAltitude:250,bankAngle:26,pitchAngle:9,hull:100,fuel:100,fuelBurn:.3,assistLevelRate:55},en={fovPortrait:64,fovLandscape:58,distance:30,height:12.5,lookAhead:30,lookUp:7.5,orbitRadius:150,orbitHeight:55,shakeDecay:5.5},Pe={damage:9,rate:11,heatPerShot:5.2,coolRate:22,overheatLock:100,resumeHeat:45,spread:.01,range:700,ammo:1400},bn={count:14,salvo:2,interval:.16,cooldown:.9,speed:190,damage:65,splash:11,gravity:9},En={count:8,laseTime:.8,speed:260,turnRate:3.2,damage:220,splash:14,cooldown:2.2},Us={count:8,cooldown:.8,duration:2.6},F_={softLockAngle:.115},Ye={aaa:{name:"AA gun",hp:70,radius:4.5,points:150,primary:!0,color:"#ff3b30",range:620,burst:5,burstGap:.12,cooldown:1.9,damage:3.4,accuracy:.2},apc:{name:"Armoured vehicle",hp:110,radius:4.2,points:120,primary:!0,color:"#ff7a3b",range:340,burst:4,burstGap:.1,cooldown:1.5,damage:2.2,accuracy:.18,speed:5.5},mg:{name:"Rooftop MG",hp:55,radius:3.6,points:80,primary:!0,color:"#ff3b30",range:300,burst:6,burstGap:.09,cooldown:1.7,damage:1.6,accuracy:.14},drone:{name:"Suicide drone",hp:45,radius:3.2,points:100,primary:!1,color:"#ff2d6f",speed:34,damage:26,trigger:14},tank:{name:"Fuel tank",hp:120,radius:8,points:60,blast:46,blastRadius:26,primary:!1,color:"#c98a2a"}},gn={id:"airbase-strike",title:"Airbase Strike",subtitle:"Clear the desert airbase of its air defences and armour",brief:["Two AA guns and two armoured vehicles are holding the desert airbase.","A rooftop gun covers the field. Hardened shelters and two hangars line the runway.","Flatten the five marked targets to clear the base."],timeLimit:300},Zi={dprCap:2,shadowMap:!0};function Fs(s){return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const xe={origin:{x:-1200,z:-1200},extent:2400,segments:96,padRadius:230};function Ft(s,t){const e=Math.hypot(s,t),n=s*.0088+Math.sin(t*.0042)*2.4,i=Math.pow(Math.abs(Math.sin(n)),.62)*2-1,r=Math.sin(t*.0031+1.2)*4.6+Math.cos(s*.0022-.4)*3.4,o=Math.sin(s*.031+t*.017)*.55+Math.cos(s*.019-t*.028)*.42,a=i*(7.2+r*.55)+o,c=Math.sin(t*.0047)*90+Math.sin(t*.0125+2.1)*26,l=Math.abs(s-c),h=-Math.max(0,1-l/46)*4.4,u=Math.max(0,(e-470)/780),d=u*u*62+Math.max(0,(e-900)/400)*30+Math.max(0,(e-1050)/260)*45,p=a+h+d,g=Math.min(1,Math.max(0,(e-xe.padRadius)/190)),v=Math.max(0,Math.abs(s)-1e3),f=Math.max(0,Math.abs(t+30)-200),m=Math.hypot(v,f),x=Math.min(1,m/200),_=x*x*(3-2*x),M=Math.min(g,_),R=(Math.sin(s*.021)+Math.cos(t*.018))*.32;return p*M+R*(.06+.94*M)}function rh(s,t){return Math.abs(s)<1030&&t>-275&&t<200}function Qo(s,t){const e=new uu().load(new URL(`textures/${s}.jpg`,document.baseURI).href);return e.wrapS=e.wrapT=Ii,e.colorSpace=t?Ae:Kn,e.anisotropy=4,e}function Vn(s,t){const e=Qo(`${s}-color`,!0),n=Qo(`${s}-normal`,!1),i=Qo(`${s}-rough`,!1);for(const r of[e,n,i])r.repeat.set(t,t);return{color:e,normal:n,rough:i}}class z_{constructor(t,e,n){this.scene=t,this.fx=e,this.plan=n,this.pieces=[],this.fires=[],this.tankShells=[],this.tankChain=[],this.tankDebris=[],this.tankDebrisMesh=new he(new ne(1,1,1),new zt({color:7225384,roughness:.92,metalness:.28}),96),this.tankDebrisMesh.count=0,this.tankDebrisMesh.castShadow=!0,this.tankDebrisMesh.receiveShadow=!0,this.tankDebrisMesh.frustumCulled=!1,this.tankDebrisMesh.visible=!1,this.scene.add(this.tankDebrisMesh),this.changed=!1,this.build()}build(){const t=this.plan,e=Fs(t.seed^40503),n=xe.segments,i=new He(xe.extent,xe.extent,n,n);i.rotateX(-Math.PI/2);const r=i.attributes.position,o=new Float32Array(r.count*3),a=new Dt(13808009),c=new Dt(11044702),l=new Dt(11967090),h=new Dt;for(let A=0;A<r.count;A++){const O=r.getX(A)+0,Y=r.getZ(A)+0,q=Ft(O,Y);r.setY(A,q);const j=Math.hypot(O,Y),at=.5+.5*Math.sin(O*.31)*Math.cos(Y*.27),et=.5+.5*Math.sin(O*.0075+1.7)*Math.cos(Y*.0061-.4),V=.5+.5*Math.sin(O*.058-.9)*Math.cos(Y*.047+1.2);h.copy(a).lerp(c,.18+at*.24+et*.26+V*.1),j<260&&h.lerp(l,Math.min(1,(260-j)/190)*.75),o[A*3]=h.r,o[A*3+1]=h.g,o[A*3+2]=h.b}i.setAttribute("color",new we(o,3)),i.computeVertexNormals();const u=Vn("sand",640),d=new zt({vertexColors:!0,map:u.color,normalMap:u.normal,normalScale:new pt(1.15,1.15),roughnessMap:u.rough,roughness:1,metalness:0});this.ground=new ft(i,d),this.ground.receiveShadow=!0,this.ground.position.set(xe.origin.x+xe.extent/2,0,xe.origin.z+xe.extent/2),this.ground.position.set(0,0,0),this.scene.add(this.ground);const p=Vn("concrete",.35),g=Vn("asphalt",.25);this.mudMat=new zt({color:16777215,map:p.color,normalMap:p.normal,normalScale:new pt(1.1,1.1),roughnessMap:p.rough,roughness:.95,metalness:0}),this.roofMat=new zt({color:16777215,map:g.color,normalMap:g.normal,normalScale:new pt(.9,.9),roughnessMap:g.rough,roughness:.98,metalness:0}),this.brickMat=new zt({color:16777215,map:Vn("brick",.5).color,roughness:.95,metalness:0}),this.darkMat=new zt({color:2760984,roughness:1,metalness:0}),this.palmMat=new zt({color:7034422,roughness:.95,metalness:0}),this.leafMat=new zt({color:4877106,roughness:.9,metalness:0,side:Fe});const v=[],f=[],m=[],x=new $t,_=(A,O,Y,q,j,at,et,V,K)=>{x.position.set(O,Y+at/2,q),x.rotation.set(0,V||0,0),x.scale.set(j,at,et),x.updateMatrix(),A.push({m:x.matrix.clone(),size:[j,at,et],...K})};for(const A of this.plan.buildings){const O=A.pieceSet?this.plan.pieceSets[A.pieceSet]:null;if(O){const Y=Math.cos(A.rot),q=Math.sin(A.rot);O.forEach((j,at)=>{const et=j.o[0],V=j.o[1],K=j.o[2],ct=A.x+et*Y-K*q,ut=A.z+et*q+K*Y,It=A.y+A.h/2+V;x.position.set(ct,It,ut),x.rotation.set(0,A.rot,0),x.scale.set(j.s[0]*.985,j.s[1]*.985,j.s[2]*.985),x.updateMatrix(),v.push({m:x.matrix.clone(),home:x.matrix.clone(),size:[j.s[0],j.s[1],j.s[2]],set:A.pieceSet,i:at,alive:1,falling:0,vy:0,vx:0,vz:0,spin:0,rest:0,tint:A.tint||[1,1,1]})})}if(O||_(f,A.x,A.y,A.z,A.w,A.h,A.d,A.rot,{tint:A.tint}),A.roofDeck&&_(f,A.x,A.y+A.h-.18,A.z,A.w+.7,.36,A.d+.7,A.rot,{tint:A.tint}),_(f,A.x,A.y-.12,A.z,A.w+.5,.62,A.d+.5,A.rot,{tint:[.52,.46,.4]}),A.parapet){const j=Math.cos(A.rot),at=Math.sin(A.rot),et=(ct,ut)=>[A.x+ct*j-ut*at,A.z+ct*at+ut*j],V=A.y+A.h,K=[[0,-(A.d/2+.2),A.w+.7,.34],[0,A.d/2+.2,A.w+.7,.34],[-(A.w/2+.2),0,.34,A.d+.7],[A.w/2+.2,0,.34,A.d+.7]];for(const[ct,ut,It,Rt]of K){const[Gt,qt]=et(ct,ut);_(f,Gt,V,qt,It,.85,Rt,A.rot,{tint:A.tint})}}if(A.door&&A.h>2.4){const Y=Math.cos(A.rot),q=Math.sin(A.rot),j=A.d/2+.06,at=A.x+-j*q,et=A.z+j*Y;_(m,at,A.y+.1,et,1.5,2.2,.3,A.rot);for(const V of[-A.w*.3,A.w*.3]){const K=A.x+V*Y-j*q,ct=A.z+V*q+j*Y;_(m,K,A.y+A.h*.55,ct,.9,.9,.28,A.rot)}}}const M=this.plan.props||{stalls:[]};M.well&&_(f,M.well.x,M.well.y||Ft(M.well.x,M.well.z),M.well.z,M.well.r*2,M.well.h,M.well.r*2,0);for(const A of M.stalls||[]){_(f,A.x,Ft(A.x,A.z),A.z,A.w,.2,A.d,0,{}),_(f,A.x,Ft(A.x,A.z)+A.h-.25,A.z,A.w+.5,.25,A.d+.5,0);for(const[O,Y]of[[-1,-1],[1,-1],[1,1],[-1,1]])_(f,A.x+O*A.w*.45,Ft(A.x,A.z),A.z+Y*A.d*.45,.16,A.h,.16,0)}const R=new ne(1,1,1),b=(A,O,Y=!0)=>{const q=new he(R,O,Math.max(1,A.length));return q.count=A.length,A.forEach((j,at)=>q.setMatrixAt(at,j.m)),q.instanceMatrix.needsUpdate=!0,q.castShadow=Y,q.receiveShadow=!0,q.frustumCulled=!1,this.scene.add(q),q};this.chunkMesh=b(v,this.mudMat),this.chunkMesh.instanceColor=new Ri(new Float32Array(v.length*3),3);{const A=new Dt;v.forEach((O,Y)=>{const q=.9+e()*.2,j=O.tint||[1,1,1];A.setRGB(q*j[0],q*j[1],q*j[2]),this.chunkMesh.instanceColor.setXYZ(Y,A.r,A.g,A.b)}),this.chunkMesh.instanceColor.needsUpdate=!0}this.chunks=v,this.setToBuilding={};for(const A of this.plan.buildings)A.pieceSet&&(this.setToBuilding[A.pieceSet]=A.id);this.solidMesh=b(f,this.roofMat);{const A=new Dt;this.solidMesh.instanceColor=new Ri(new Float32Array(f.length*3),3),f.forEach((O,Y)=>{const q=O.tint||[1,1,1];A.setRGB(q[0],q[1],q[2]),this.solidMesh.instanceColor.setXYZ(Y,A.r,A.g,A.b)}),this.solidMesh.instanceColor.needsUpdate=!0}this.darkMesh=b(m,this.darkMat,!1);const w=this.plan.buildings.find(A=>A.kind==="minaret");if(w){const A=new ft(new ye(1.7,2,w.h,12),this.mudMat);A.position.set(w.x,w.y+w.h/2,w.z),A.castShadow=!0,A.receiveShadow=!0,this.scene.add(A);const O=new ft(new Cn(2.1,2.4,12),this.roofMat);O.position.set(w.x,w.y+w.h+1.2,w.z),O.castShadow=!0,this.scene.add(O),this.minaret=A}const T=this.plan.props&&this.plan.props.dome;if(T){const A=new ft(new Ge(T.r,16,10,0,Math.PI*2,0,Math.PI*.5),new zt({color:14602936,roughness:.85}));A.position.set(T.x,T.y,T.z),A.castShadow=!0,A.receiveShadow=!0,this.scene.add(A)}const N=new ye(.18,.32,1,6),y=new he(N,this.palmMat,this.plan.palms.length),S=new Cn(.55,3.4,4,1,!0);S.translate(0,1.7,0),S.rotateX(Math.PI/2);const U=new he(S,this.leafMat,this.plan.palms.length*7),P=new $t;let z=0;this.plan.palms.forEach((A,O)=>{const Y=Ft(A.x,A.z);P.position.set(A.x,Y+A.h/2,A.z),P.rotation.set(A.lean,A.seed*6.28,A.lean*.6),P.scale.set(1,A.h,1),P.updateMatrix(),y.setMatrixAt(O,P.matrix);for(let q=0;q<7;q++){const j=q/7*Math.PI*2+A.seed*3;P.position.set(A.x+Math.cos(j)*.2,Y+A.h-.2,A.z+Math.sin(j)*.2),P.rotation.set(-.55-q%3*.12,j,0),P.scale.set(.8+q%3*.12,1,.8),P.updateMatrix(),U.setMatrixAt(z++,P.matrix)}}),y.instanceMatrix.needsUpdate=!0,U.instanceMatrix.needsUpdate=!0,y.castShadow=U.castShadow=!0,y.receiveShadow=U.receiveShadow=!0,y.frustumCulled=U.frustumCulled=!1,this.scene.add(y,U);{const A=this.plan.buildings.filter(at=>at.kind!=="wall"&&!rh(at.x,at.z)),O=new Rn(1,16).rotateX(-Math.PI/2),Y=new ge({color:2759952,transparent:!0,opacity:.45,depthWrite:!1}),q=new he(O,Y,Math.max(1,A.length)),j=new $t;A.forEach((at,et)=>{const V=Math.max(at.w,at.d)*.78;j.position.set(at.x,Ft(at.x,at.z)+.06,at.z),j.rotation.set(0,at.rot,0),j.scale.set(V,1,V*.85),j.updateMatrix(),q.setMatrixAt(et,j.matrix)}),q.count=A.length,q.instanceMatrix.needsUpdate=!0,q.frustumCulled=!1,this.scene.add(q),this.contactShadows=q}{const A=Fs(t.seed^20973),O=[],Y=[],q=[],j=620;for(let I=0;I<420;I++){const dt=A()*Math.PI*2,gt=40+Math.pow(A(),.62)*j,ht=Math.cos(dt)*gt,mt=Math.sin(dt)*gt;if(rh(ht,mt))continue;const Ct=Ft(ht,mt),vt=A();if(vt<.42){const D=.8+Math.pow(A(),2.1)*4.2;O.push({x:ht,y:Ct,z:mt,s:D,rot:A()*6.28,tilt:(A()-.5)*.5,shade:.72+A()*.36})}else vt<.74?Y.push({x:ht,y:Ct,z:mt,s:1.1+A()*1.5,rot:A()*6.28,shade:.5+A()*.45}):q.push({x:ht,y:Ct,z:mt,s:2+A()*5,rot:A()*6.28})}const at=new Zr(1,0),et=new zt({color:9073752,roughness:.95,metalness:0,flatShading:!0}),V=new he(at,et,O.length),K=new $t,ct=new Dt;V.instanceColor=new Ri(new Float32Array(O.length*3),3),O.forEach((I,dt)=>{K.position.set(I.x,I.y+I.s*.32,I.z),K.rotation.set(I.tilt,I.rot,I.tilt*.6),K.scale.set(I.s,I.s*(.5+I.shade*.3),I.s*.9),K.updateMatrix(),V.setMatrixAt(dt,K.matrix),ct.setRGB(I.shade,I.shade*.95,I.shade*.88),V.instanceColor.setXYZ(dt,ct.r,ct.g,ct.b)}),V.castShadow=!0,V.receiveShadow=!0,V.frustumCulled=!1,this.scene.add(V);const ut=new Zr(1,0),It=new zt({color:5133616,roughness:1,metalness:0,flatShading:!0}),Rt=new he(ut,It,Y.length);Rt.instanceColor=new Ri(new Float32Array(Y.length*3),3),Y.forEach((I,dt)=>{K.position.set(I.x,I.y+I.s*.3,I.z),K.rotation.set(0,I.rot,0),K.scale.set(I.s,I.s*.62,I.s*.9),K.updateMatrix(),Rt.setMatrixAt(dt,K.matrix),ct.setRGB(I.shade*.9,I.shade,I.shade*.6),Rt.instanceColor.setXYZ(dt,ct.r,ct.g,ct.b)}),Rt.castShadow=!0,Rt.receiveShadow=!0,Rt.frustumCulled=!1,this.scene.add(Rt);const Gt=new Rn(1,9).rotateX(-Math.PI/2),qt=new zt({color:7297856,roughness:1,metalness:0,transparent:!0,opacity:.42,depthWrite:!1,map:g.color}),it=new he(Gt,qt,q.length);q.forEach((I,dt)=>{K.position.set(I.x,I.y+.05,I.z),K.rotation.set(0,I.rot,0),K.scale.set(I.s,1,I.s*.7),K.updateMatrix(),it.setMatrixAt(dt,K.matrix)}),it.frustumCulled=!1,this.scene.add(it),this.scatter={rocks:V,scrub:Rt,gravel:it}}if(this.plan.roofProps&&this.plan.roofProps.length){const A=this.plan.roofProps.filter(at=>at.kind==="tank"),O=this.plan.roofProps.filter(at=>at.kind==="dish"),Y=new he(new ye(.85,.85,1.5,8),this.darkMat,Math.max(1,A.length)),q=new he(new Cn(.75,.35,10,1,!0),this.roofMat,Math.max(1,O.length)),j=new $t;A.forEach((at,et)=>{j.position.set(at.x,at.y,at.z),j.rotation.set(0,e()*6.28,0),j.scale.set(1,1,1),j.updateMatrix(),Y.setMatrixAt(et,j.matrix)}),O.forEach((at,et)=>{j.position.set(at.x,at.y,at.z),j.rotation.set(-.7,e()*6.28,0),j.scale.set(1,1,1),j.updateMatrix(),q.setMatrixAt(et,j.matrix)}),Y.count=A.length,q.count=O.length,Y.instanceMatrix.needsUpdate=!0,q.instanceMatrix.needsUpdate=!0,Y.castShadow=q.castShadow=!0,Y.receiveShadow=q.receiveShadow=!0,Y.frustumCulled=q.frustumCulled=!1,this.scene.add(Y,q)}const F=new zt({color:11111266,roughness:1,metalness:0,transparent:!0,opacity:.9,depthWrite:!1}),B=[];for(const A of this.plan.tracks)for(let O=0;O<A.pts.length-1;O++){const[Y,q]=A.pts[O],[j,at]=A.pts[O+1],et=Math.hypot(j-Y,at-q),V=new He(et,A.w,4,1);V.rotateX(-Math.PI/2);const K=V.attributes.position;for(let ct=0;ct<K.count;ct++){const ut=Y+(j-Y)*((K.getX(ct)+et/2)/et),It=q+(at-q)*((K.getX(ct)+et/2)/et)+K.getZ(ct);K.setY(ct,Ft(ut,It)+.09),K.setX(ct,ut),K.setZ(ct,It)}V.computeVertexNormals(),B.push(V)}for(const A of B){const O=new ft(A,F);O.receiveShadow=!0,this.scene.add(O)}this.rubblePool=420,this.rubbleMesh=new he(new ne(1,1,1),this.mudMat,this.rubblePool),this.rubbleMesh.count=0,this.rubbleMesh.castShadow=!0,this.rubbleMesh.receiveShadow=!0,this.rubbleMesh.frustumCulled=!1,this.scene.add(this.rubbleMesh),this.rubbleN=0,this.craterMesh=new he(new Rn(1,14).rotateX(-Math.PI/2),new zt({color:4864552,roughness:1,transparent:!0,opacity:.85,depthWrite:!1}),90),this.craterMesh.count=0,this.craterMesh.frustumCulled=!1,this.scene.add(this.craterMesh),this.craterN=0,this.buildBase(t),this.buildFacadeDetail(t),this.buildGroundDetail(t)}buildBase(t){if(!t.pavements||!t.pavements.length)return;this.attachedByBuilding={},this.attachedFalling=[];const e=(x,_)=>{!x||!_||(x.userData.bid=_.id,(this.attachedByBuilding[_.id]=this.attachedByBuilding[_.id]||[]).push(x))},n=(x,_)=>{let M=null,R=1e9;for(const b of t.buildings){const w=Math.hypot(b.x-x,b.z-_);w<R&&(R=w,M=b)}return R<10?M:null},i=Vn("asphalt",1),r=Vn("concrete",1),o=new zt({vertexColors:!0,color:9341830,map:i.color,normalMap:i.normal,normalScale:new pt(1.5,1.5),roughnessMap:i.rough,roughness:1,metalness:0}),a=new zt({vertexColors:!0,color:9143674,map:r.color,normalMap:r.normal,normalScale:new pt(1.4,1.4),roughnessMap:r.rough,roughness:1,metalness:0}),c=(x,_)=>{const M=Math.max(2,Math.round(x.w/10)),R=Math.max(2,Math.round(x.d/10)),b=new He(x.w,x.d,M,R);b.rotateX(-Math.PI/2),x.rot&&b.rotateY(x.rot),b.translate(x.x,Ft(x.x,x.z)+_,x.z);const w=b.attributes.uv;for(let S=0;S<w.count;S++)w.setXY(S,w.getX(S)*(x.w/4.5),w.getY(S)*(x.d/4.5));const T=b.attributes.position,N=new Float32Array(T.count*3),y=new Dt;for(let S=0;S<T.count;S++){const U=T.getX(S)+x.x,P=T.getZ(S)+x.z,z=.5+.5*Math.sin(U*.031+P*.017)*Math.cos(P*.024-U*.009),F=.5+.5*Math.sin(U*.21)*Math.cos(P*.19),B=.62+z*.42+F*.14;y.setRGB(B,B*.998,B*.985),N[S*3]=y.r,N[S*3+1]=y.g,N[S*3+2]=y.b}return b.setAttribute("color",new we(N,3)),b},l=[],h=[],u={shoulder:.04,runway:.1,taxiway:.08,apron:.13,road:.15,has_pad:.16};for(const x of t.pavements){const _=x.under?u.shoulder:u[x.kind]!=null?u[x.kind]:.1;x.kind==="runway"||x.kind==="taxiway"?l.push(c(x,_)):h.push(c(x,_))}if(l.length){const x=new ft(Yn(l,!1),o);x.receiveShadow=!0,this.scene.add(x),l.forEach(_=>_.dispose())}if(h.length){const x=new ft(Yn(h,!1),a);x.receiveShadow=!0,this.scene.add(x),h.forEach(_=>_.dispose())}{const x=new ge({color:2828323,transparent:!0,opacity:.16,depthWrite:!1}),_=t.pavements.find(R=>R.kind==="runway");if(_){const R=[];for(const w of[-_.d*.16,_.d*.16]){const T=new He(_.w*.96,_.d*.14).rotateX(-Math.PI/2);T.translate(_.x,Ft(_.x,_.z)+.115,_.z+w),R.push(T)}const b=new ft(Yn(R,!1),x);b.frustumCulled=!1,this.scene.add(b),R.forEach(w=>w.dispose())}const M=[];for(const R of t.pavements){if(R.kind==="runway"||R.kind==="shoulder"||R.under)continue;const b=Math.max(1,Math.floor(R.w/7.5));for(let w=1;w<b;w++){const T=R.x-R.w/2+R.w/b*w,N=new He(.16,R.d).rotateX(-Math.PI/2);N.translate(T,Ft(T,R.z)+.14,R.z),M.push(N)}}if(M.length){const R=new ft(Yn(M,!1),new ge({color:3814702,transparent:!0,opacity:.22,depthWrite:!1}));R.frustumCulled=!1,this.scene.add(R),M.forEach(b=>b.dispose())}}const d=t.pavements.find(x=>x.kind==="runway");if(d){const x=new zt({color:15921126,roughness:.9,metalness:0}),_=new He(1,1).rotateX(-Math.PI/2),M=30,R=20,b=Math.floor(d.w/(M+R)),w=new he(_,x,b+16),T=new $t;let N=0;for(let S=0;S<b;S++){const U=d.x-d.w/2+40+S*(M+R);T.position.set(U,Ft(U,d.z)+.14,d.z),T.rotation.set(0,0,0),T.scale.set(M,1,.9),T.updateMatrix(),w.setMatrixAt(N++,T.matrix)}for(const S of[-1,1])for(let U=0;U<8;U++){const P=d.x+S*(d.w/2-26)+(U-3.5)*3.6;T.position.set(P,Ft(P,d.z)+.14,d.z),T.rotation.set(0,Math.PI/2,0),T.scale.set(24,1,1.8),T.updateMatrix(),w.setMatrixAt(N++,T.matrix)}w.count=N,w.instanceMatrix.needsUpdate=!0,w.frustumCulled=!1,this.scene.add(w);const y=S=>{const U=document.createElement("canvas");U.width=128,U.height=256;const P=U.getContext("2d");P.fillStyle="#000",P.fillRect(0,0,128,256),P.fillStyle="#f2efe6",P.font="bold 150px sans-serif",P.textAlign="center",P.textBaseline="middle",P.fillText(S,64,128);const z=new Pi(U);return z.colorSpace=Ae,z};for(const[S,U]of[["18",-1],["36",1]]){const P=new ft(new He(9,18).rotateX(-Math.PI/2),new ge({map:y(S),transparent:!0}));P.position.set(d.x+U*(d.w/2-70),Ft(0,d.z)+.15,d.z),this.scene.add(P)}}const p=new zt({color:7170655,map:r.color,normalMap:r.normal,normalScale:new pt(.55,.55),roughnessMap:r.rough,roughness:.72,metalness:.28}),g=Vn("sand",.09),v=new zt({color:12167308,map:g.color,normalMap:g.normal,normalScale:new pt(1.15,1.15),roughnessMap:g.rough,roughness:1,metalness:0}),f=new zt({color:8020552,roughness:.95,metalness:.1}),m=new zt({color:2437948,roughness:.25,metalness:.4});for(const x of t.roofProps||[])if(x.kind==="shelterRoof"){const _=x.w*.56;this._shelterDoors||(this._shelterDoors={mouth:[],box:[]});const M=n(x.x,x.z)?n(x.x,x.z).id:null;if(this._shelterDoors.mouth.push({bid:M,x:x.x,y:x.y-4.9,z:x.z+x.d/2+.06,w:_,h:6.2}),this._shelterDoors.box.push({bid:M,x:x.x-(_/2+.4),y:x.y-4.7,z:x.z+x.d/2+.5,w:.9,h:6.6,d:1.1},{bid:M,x:x.x+(_/2+.4),y:x.y-4.7,z:x.z+x.d/2+.5,w:.9,h:6.6,d:1.1},{bid:M,x:x.x,y:x.y-1.4,z:x.z+x.d/2+.5,w:_+1.8,h:.9,d:1.1},{bid:M,x:x.x+_*.26,y:x.y-5.1,z:x.z+x.d/2+.75,w:_*.46,h:5.8,d:.5}),x.berm){const w=x.w/2+6,T=new ye(w,w,x.d-1.5,16,1,!1,0,Math.PI);T.rotateZ(Math.PI/2),T.rotateY(Math.PI/2),T.scale(1,(x.w/2+1.2)/w,1);{const y=T.attributes.uv,S=Math.PI*w/6,U=x.d/6;for(let P=0;P<y.count;P++)y.setXY(P,y.getX(P)*S,y.getY(P)*U);y.needsUpdate=!0}const N=new ft(T,v);N.position.set(x.x,x.y-8.5,x.z-.8),N.castShadow=!0,N.receiveShadow=!0,this.scene.add(N),e(N,n(x.x,x.z))}const R=new ye(x.w/2,x.w/2,x.d,14,1,!1,0,Math.PI);R.rotateZ(Math.PI/2),R.rotateY(Math.PI/2);{const w=R.attributes.uv,T=Math.PI*(x.w/2)/4.5,N=x.d/4.5;for(let y=0;y<w.count;y++)w.setXY(y,w.getX(y)*T,w.getY(y)*N);w.needsUpdate=!0}const b=new ft(R,p);b.position.set(x.x,x.y,x.z),b.castShadow=!0,b.receiveShadow=!0,this.scene.add(b),e(b,n(x.x,x.z)),this._shelterKit||(this._shelterKit=[]),this._shelterKit.push({x:x.x,y:x.y+.9,z:x.z-4})}else if(x.kind==="hangarRoof"){const _=new ne(x.w+2,1.2,x.d+2);{const w=_.attributes.uv;for(let T=0;T<w.count;T++)w.setXY(T,w.getX(T)*((x.w+2)/4.5),w.getY(T)*((x.d+2)/4.5));w.needsUpdate=!0}const M=new ft(_,p);M.position.set(x.x,x.y+.6,x.z),M.castShadow=!0,M.receiveShadow=!0,this.scene.add(M),e(M,n(x.x,x.z));const R=new ft(new He(x.w*.82,x.y-8),new zt({color:855824,roughness:1,metalness:0}));R.position.set(x.x,(x.y-8)/2+.2,x.z+x.d/2+.08),this.scene.add(R),e(R,n(x.x,x.z));const b=new ft(new ne(x.w*.86,.5,.6),p);b.position.set(x.x,x.y-7.6,x.z+x.d/2+.2),this.scene.add(b),e(b,n(x.x,x.z))}else if(x.kind==="towerCab"){const _=new ft(new ne(x.w,4.2,x.d),m);_.position.set(x.x,x.y+2.1,x.z),_.castShadow=!0,this.scene.add(_),e(_,n(x.x,x.z));const M=new ft(new ne(x.w+1.6,.6,x.d+1.6),p);M.position.set(x.x,x.y+4.5,x.z),M.castShadow=!0,this.scene.add(M),e(M,n(x.x,x.z));const R=new ft(new ye(.16,.24,9,6),p);R.position.set(x.x+x.w*.28,x.y+9.4,x.z-x.d*.24),R.castShadow=!0,this.scene.add(R),e(R,n(x.x,x.z));const b=new ft(new Ge(.42,8,6),new zt({color:14173482,roughness:.6,emissive:5378568,emissiveIntensity:1}));b.position.set(x.x+x.w*.28,x.y+14,x.z-x.d*.24),this.scene.add(b),e(b,n(x.x,x.z));for(const[w,T,N]of[[-x.w*.3,x.d*.3,.5],[x.w*.34,x.d*.16,.9]]){const y=new ft(new Ge(1.5,10,6,0,Math.PI*2,0,Math.PI*.42),p);y.rotation.set(-.7,N,0),y.position.set(x.x+w,x.y+5.4,x.z+T),y.castShadow=!0,this.scene.add(y),e(y,n(x.x,x.z))}}else if(x.kind==="fuelFarm"&&x.tanks){const _=x.tanks[0],M=x.tanks[x.tanks.length-1],R=_.y+1.1,b=(N,y,S,U,P)=>{const z=Math.hypot(S-N,U-y),F=new ft(new ye(P,P,z,6),p);F.rotation.set(Math.PI/2,0,Math.atan2(S-N,U-y)),F.position.set((N+S)/2,R,(y+U)/2),F.castShadow=!0,this.scene.add(F)};for(const N of x.tanks)b(N.x,N.z,N.x,_.z-16,.32);b(_.x,_.z-16,M.x,_.z-16,.4);const w=new ft(new ne(7,3.4,5),p);w.position.set((_.x+M.x)/2,_.y+1.7,_.z-20),w.castShadow=!0,w.receiveShadow=!0,this.scene.add(w);const T=new ft(new ne(7.8,.4,5.8),f);T.position.set((_.x+M.x)/2,_.y+3.6,_.z-20),this.scene.add(T);for(const N of x.tanks){const y=new zt({color:6042914,roughness:.82,metalness:.38}),S=new ft(new ye(N.r,N.r,N.h,18),y);S.position.set(N.x,N.y+N.h/2,N.z),S.castShadow=!0,S.receiveShadow=!0,this.scene.add(S);const U=new ft(new ye(N.r+.4,N.r+.4,.7,18),p);U.position.set(N.x,N.y+N.h+.35,N.z),U.castShadow=!0,this.scene.add(U),this._tankRings||(this._tankRings=new he(new ye(1,1,1,18,1,!0),new zt({color:3877408,roughness:.7,metalness:.5}),32),this._tankRings.castShadow=!0,this._tankRings.frustumCulled=!1,this.scene.add(this._tankRings),this._tankRungs=new he(new ne(1,1,1),new zt({color:3090982,roughness:.65,metalness:.6}),48),this._tankRungs.castShadow=!0,this._tankRungs.frustumCulled=!1,this.scene.add(this._tankRungs),this._ringN=0,this._rungN=0);const P=new $t;for(const z of[.18,.46,.74])P.position.set(N.x,N.y+N.h*z,N.z),P.scale.set(N.r+.18,.5,N.r+.18),P.rotation.set(0,0,0),P.updateMatrix(),this._ringN<32&&this._tankRings.setMatrixAt(this._ringN++,P.matrix);for(let z=0;z<10;z++)P.position.set(N.x+Math.cos(.7)*(N.r+.35),N.y+1.4+z*1.05,N.z+Math.sin(.7)*(N.r+.35)),P.scale.set(.9,.12,.12),P.rotation.set(0,-.7,0),P.updateMatrix(),this._rungN<48&&this._tankRungs.setMatrixAt(this._rungN++,P.matrix);this._tankRings&&(this._tankRings.count=this._ringN,this._tankRings.instanceMatrix.needsUpdate=!0,this._tankRungs.count=this._rungN,this._tankRungs.instanceMatrix.needsUpdate=!0),this.tankShells.push({mesh:S,cap:U,mat:y,x:N.x,y:N.y,z:N.z,r:N.r,h:N.h,alive:!0,collapse:-1,baseColor:y.color.clone()})}}if(this._shelterDoors&&this._shelterDoors.box.length){const x=new $t,_=new he(new ne(1,1,1),p,this._shelterDoors.box.length);this._shelterDoors.box.forEach((b,w)=>{x.position.set(b.x,b.y,b.z),x.scale.set(b.w,b.h,b.d),x.rotation.set(0,0,0),x.updateMatrix(),_.setMatrixAt(w,x.matrix)}),x.scale.set(1,1,1),_.instanceMatrix.needsUpdate=!0,_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1,this.scene.add(_);const M=new zt({color:1315343,roughness:1,metalness:0}),R=new he(new He(1,1),M,this._shelterDoors.mouth.length);this._shelterDoors.mouth.forEach((b,w)=>{x.position.set(b.x,b.y,b.z),x.scale.set(b.w,b.h,1),x.updateMatrix(),R.setMatrixAt(w,x.matrix)}),R.instanceMatrix.needsUpdate=!0,R.frustumCulled=!1,this.scene.add(R),this.shelterDoorByBuilding={},this._shelterDoors.box.forEach((b,w)=>{b.bid&&(this.shelterDoorByBuilding[b.bid]=this.shelterDoorByBuilding[b.bid]||{box:[],mouth:[]}).box.push(w)}),this._shelterDoors.mouth.forEach((b,w)=>{b.bid&&(this.shelterDoorByBuilding[b.bid]=this.shelterDoorByBuilding[b.bid]||{box:[],mouth:[]}).mouth.push(w)}),this.shelterDoorMeshes={box:_,mouth:R},this.shelterDoorData={box:this._shelterDoors.box,mouth:this._shelterDoors.mouth}}if(this._shelterKit&&this._shelterKit.length){const x=new ne(1.8,.9,1.3),_=new ye(.32,.32,1.6,8);_.translate(1.1,.5,0);const M=new ye(.5,.5,.7,10);M.rotateZ(Math.PI/2),M.translate(-1.3,.2,.2);const R=Yn([x,_,M],!1),b=new he(R,p,this._shelterKit.length),w=new $t;this._shelterKit.forEach((T,N)=>{w.position.set(T.x,T.y,T.z),w.rotation.set(0,0,0),w.updateMatrix(),b.setMatrixAt(N,w.matrix)}),b.instanceMatrix.needsUpdate=!0,b.castShadow=!0,b.receiveShadow=!0,b.frustumCulled=!1,this.scene.add(b)}if(t.parked&&t.parked.length){const x=new zt({color:5002057,roughness:.72,metalness:.22}),_=new zt({color:1778728,roughness:.18,metalness:.5}),M=[],R=[],b=new io;b.moveTo(0,-3.2),b.lineTo(10.5,1.6),b.lineTo(10.5,3),b.lineTo(0,3.6),b.closePath();const w=new $s(b,{depth:.34,bevelEnabled:!1});w.rotateX(-Math.PI/2),w.translate(0,1.25,0);const T=w.clone();T.scale(-1,1,1);{const et=T.attributes.position;for(let V=0;V<et.count;V+=3){const K=et.getX(V+1),ct=et.getY(V+1),ut=et.getZ(V+1);et.setXYZ(V+1,et.getX(V+2),et.getY(V+2),et.getZ(V+2)),et.setXYZ(V+2,K,ct,ut)}T.computeVertexNormals()}const N=new ye(.95,.8,14,10);N.rotateX(Math.PI/2),N.translate(0,1.7,0);const y=new Cn(.9,3.6,10);y.rotateX(Math.PI/2),y.translate(0,1.7,8.6);const S=new ne(7.2,.24,2.4);S.translate(0,2.1,-5.8);const U=new ne(.26,3.4,2.8);U.rotateZ(.24),U.translate(-1.5,3.5,-5.4);const P=new ne(.26,3.4,2.8);P.rotateZ(-.24),P.translate(1.5,3.5,-5.4);const z=new Ge(.78,10,7);z.scale(1,.85,2.4),z.translate(0,2.55,3.4);const F=[N,y,S,U,P,w,T],B=new Wt,A=new Sn,O=new un,Y=new L,q=new L;for(const et of t.parked){O.set(0,et.rot,0),A.setFromEuler(O),q.set(et.x,Ft(et.x,et.z)+.1,et.z),Y.set(et.s||1,et.s||1,et.s||1),B.compose(q,A,Y);for(const K of F){const ct=K.index?K.toNonIndexed():K.clone();ct.applyMatrix4(B),M.push(ct)}const V=z.index?z.toNonIndexed():z.clone();V.applyMatrix4(B),R.push(V)}const j=new ft(Yn(M,!1),x);j.castShadow=!0,j.receiveShadow=!0,this.scene.add(j);const at=new ft(Yn(R,!1),_);at.castShadow=!0,this.scene.add(at);for(const et of[...F,...M,...R])et.dispose()}if(t.fences&&t.fences.length){const x=new ne(.18,2.6,.18),_=new zt({color:7170658,roughness:.9,metalness:.3}),M=[],R=[];for(const T of t.fences){const N=Math.hypot(T.bx-T.ax,T.bz-T.az),y=Math.max(1,Math.round(N/8));for(let U=0;U<=y;U++){const P=U/y,z=T.ax+(T.bx-T.ax)*P,F=T.az+(T.bz-T.az)*P;M.push([z,Ft(z,F),F])}const S=new He(N,T.h);S.rotateY(Math.atan2(-(T.bz-T.az),T.bx-T.ax)),S.translate((T.ax+T.bx)/2,Ft((T.ax+T.bx)/2,(T.az+T.bz)/2)+T.h/2,(T.az+T.bz)/2),R.push(S)}const b=new he(x,_,M.length),w=new $t;if(M.forEach((T,N)=>{w.position.set(T[0],T[1]+1.3,T[2]),w.rotation.set(0,0,0),w.scale.set(1,1,1),w.updateMatrix(),b.setMatrixAt(N,w.matrix)}),b.instanceMatrix.needsUpdate=!0,b.frustumCulled=!1,this.scene.add(b),R.length){const T=new zt({color:9144448,roughness:.9,metalness:.2,transparent:!0,opacity:.35,side:Fe,depthWrite:!1}),N=new ft(Yn(R,!1),T);this.scene.add(N),R.forEach(y=>y.dispose())}}if(t.gear&&t.gear.length){const x=new ne(1,1,1),_=new zt({color:9075282,roughness:.85,metalness:.15}),M=new he(x,_,t.gear.length),R=new $t;t.gear.forEach((b,w)=>{const T=b.kind==="bowser";R.position.set(b.x,b.y+(T?1.4:.7),b.z),R.rotation.set(0,b.rot,0),R.scale.set(T?7:2.4,T?2.8:1.4,T?2.6:1.6),R.updateMatrix(),M.setMatrixAt(w,R.matrix)}),M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,this.scene.add(M)}if(t.far&&t.far.length){const x=new ne(1,1,1),_=new zt({color:10126439,roughness:1,metalness:0}),M=new he(x,_,t.far.length),R=new $t;t.far.forEach((b,w)=>{R.position.set(b.x,Ft(b.x,b.z)+b.h/2,b.z),R.rotation.set(0,b.rot,0),R.scale.set(b.w,b.h,b.d),R.updateMatrix(),M.setMatrixAt(w,R.matrix)}),M.frustumCulled=!1,this.scene.add(M)}}buildFacadeDetail(t){const e=Vn("concrete",1),n=new zt({color:12170150,map:e.color,normalMap:e.normal,normalScale:new pt(.9,.9),roughnessMap:e.rough,roughness:.92,metalness:0}),i=new zt({color:1318178,roughness:.14,metalness:.6,envMapIntensity:1.6}),r=new zt({color:6974051,roughness:.55,metalness:.45,envMapIntensity:1.2}),o=[],a=[],c=[],l=[],h=new $t,u=(f,m,x,_,M,R,b,w)=>{h.position.set(m,x+R/2,_),h.rotation.set(0,w||0,0),h.scale.set(M,R,b),h.updateMatrix(),f.push(h.matrix.clone())},d=new Set(["ops","barracks","hangar"]),p=[];for(const f of t.buildings){if(!d.has(f.kind))continue;const m=Math.cos(f.rot),x=Math.sin(f.rot),_=(T,N)=>[f.x+T*m-N*x,f.z+T*x+N*m],M=.16,R=Math.max(2,Math.floor(f.w/7.5)),b=f.w/R,w=f.y+Math.min(f.h*.52,f.h-2);for(const T of[-1,1]){const N=T*(f.d/2+.02);for(let y=0;y<R;y++){const S=-f.w/2+b*(y+.5),[U,P]=_(S,N);u(a,U,w,P,1.45,1.05,M,f.rot);const[z,F]=_(S,N+T*.06);u(o,z,w-.16,F,1.95,.16,.42,f.rot),u(o,z,w+1.05,F,1.95,.18,.34,f.rot);for(const B of[-1,1]){const[A,O]=_(S+B*.86,N+T*.05);u(o,A,w-.02,O,.17,1.28,.3,f.rot)}}}for(const T of[-1,1]){const N=T*(f.w/2+.02),[y,S]=_(N,0);u(a,y,w,S,M,1.05,1.2,f.rot);const[U,P]=_(N+T*.06,0);u(o,U,w-.16,P,.42,.16,1.6,f.rot),u(o,U,w+1.05,P,.34,.18,1.6,f.rot)}{const T=f.d/2+.02,[N,y]=_(0,T);u(a,N,f.y+.15,y,1.9,2.35,M,f.rot);const[S,U]=_(0,T+.62);u(o,S,f.y+2.62,U,3.1,.2,1.5,f.rot);for(const F of[-1,1]){const[B,A]=_(F*1.02,T+.05);u(o,B,f.y+.1,A,.2,2.5,.36,f.rot)}const[P,z]=_(0,T+.42);u(o,P,f.y-.02,z,2.6,.18,1,f.rot)}{const T=f.y+f.h;for(const[N,y,S,U]of[[0,-(f.d/2+.16),f.w+.6,.3],[0,f.d/2+.16,f.w+.6,.3],[-(f.w/2+.16),0,.3,f.d+.6],[f.w/2+.16,0,.3,f.d+.6]]){const[P,z]=_(N,y);u(o,P,T,z,S,.7,U,f.rot)}}{const T=f.y+f.h+.18,N=(U,P,z,F,B,A)=>{const[O,Y]=_(U,P);u(A,O,T,Y,z,F,B,f.rot)};N(-f.w*.28,f.d*.18,1.5,.9,1.5,c),N(-f.w*.1,-f.d*.2,2.6,1.15,1.9,c),N(f.w*.24,f.d*.05,.9,1.9,.9,c),N(f.w*.36,-f.d*.24,1.1,.6,1.1,c);const[y,S]=_(f.w*.42,f.d*.34);u(l,y,T,S,.12,5.4,.12,f.rot);for(const U of[2.4,3.6])u(l,y,T+U,S,1.1,.07,.07,f.rot+.4)}{const T=Fs(f.id.charCodeAt(f.id.length-1)*977+31|0);for(let N=0;N<5;N++){const y=-1.6+N%3*1.35+T()*.4,S=f.d/2+1.1+N%2*1.3,[U,P]=_(y,S),z=.8+T()*.35;u(c,U,f.y,P,z,z*(.8+T()*.5),z,f.rot+T()*.6)}}p.push({x:f.x,y:f.y+f.h+.4,z:f.z,rot:f.rot,w:f.w,d:f.d})}const g=new ne(1,1,1),v=(f,m,x=!0)=>{if(!f.length)return null;const _=new he(g,m,f.length);return f.forEach((M,R)=>_.setMatrixAt(R,M)),_.instanceMatrix.needsUpdate=!0,_.castShadow=x,_.receiveShadow=!0,_.frustumCulled=!1,this.scene.add(_),_};if(this.facadeTrim=v(o,n),this.facadeGlass=v(a,i,!1),this.facadeKit=v(c,r),this.facadeMast=v(l,r),p.length>1){const f=[];p.sort((_,M)=>_.x-M.x);for(let _=0;_<p.length-1;_++){const M=p[_],R=p[_+1],b=M.x+M.w*.45,w=M.z-M.d*.3,T=R.x-R.w*.45,N=R.z-R.d*.3,y=Math.min(3.4,Math.hypot(T-b,N-w)*.055);for(let S=0;S<10;S++){const U=S/10,P=(S+1)/10,z=F=>new L(b+(T-b)*F,M.y+(R.y-M.y)*F-Math.sin(F*Math.PI)*y,w+(N-w)*F);f.push(z(U),z(P))}}const m=new Me().setFromPoints(f),x=new xc(m,new no({color:2367258,transparent:!0,opacity:.85}));x.frustumCulled=!1,this.scene.add(x),this.facadeWires=x}}buildGroundDetail(t){if(!t.pavements||!t.pavements.length)return;const e=Fs((t.seed^39441)>>>0),n=Vn("sand",1),i=(()=>{const P=document.createElement("canvas");P.width=P.height=64;const z=P.getContext("2d"),F=z.createRadialGradient(32,32,3,32,32,32);return F.addColorStop(0,"#ffffff"),F.addColorStop(.55,"#8a8a8a"),F.addColorStop(1,"#000000"),z.fillStyle=F,z.fillRect(0,0,64,64),new Pi(P)})(),r=new He(1,1).rotateX(-Math.PI/2),o=new $t,a=(P,z,F,B,A,O,Y)=>P.push([z,F,B,A,O,Y]),c=[];for(const P of t.pavements){if(P.kind==="has_pad")continue;const z=P.w>=P.d,F=z?P.w:P.d,B=(z?P.d:P.w)/2,A=Math.max(4,Math.round(F/3.5));for(let O=0;O<A;O++){const Y=(O+.5)/A-.5;for(const q of[-1,1]){const j=B+1.5+e()*3.5,at=(e()-.5)*4,et=z?P.x+Y*P.w+at:P.x+q*j,V=z?P.z+q*j:P.z+Y*P.d+at;a(c,et,Ft(et,V)+.055,V,1.6+e()*3.2,1.2+e()*2.6,e()*3.14)}}}const l=new zt({color:9272414,roughness:1,metalness:0,map:n.color,alphaMap:i,transparent:!0,opacity:.55,depthWrite:!1}),h=new he(r,l,c.length);c.forEach((P,z)=>{o.position.set(P[0],P[1],P[2]),o.rotation.set(0,P[5],0),o.scale.set(P[3],1,P[4]),o.updateMatrix(),h.setMatrixAt(z,o.matrix)}),h.instanceMatrix.needsUpdate=!0,h.frustumCulled=!1,h.renderOrder=1,this.scene.add(h);const u=[];for(const P of t.roofProps||[]){if(P.kind!=="shelterRoof")continue;const z=Ft(P.x,P.z);for(let F=0;F<7;F++){const B=e()<.5?-1:1,A=P.x+B*(P.w/2+2+e()*9),O=P.z+(e()-.5)*(P.d+12);a(u,A,z+.02,O,3+e()*7,2+e()*5,e()*3.14)}}const d=new Ge(1,10,6,0,Math.PI*2,0,Math.PI*.5),p=new zt({color:13214321,roughness:1,metalness:0}),g=new he(d,p,Math.max(1,u.length));u.forEach((P,z)=>{o.position.set(P[0],P[1],P[2]),o.rotation.set(0,P[5],0),o.scale.set(P[3],.55+e()*.5,P[4]),o.updateMatrix(),g.setMatrixAt(z,o.matrix)}),g.count=u.length,g.instanceMatrix.needsUpdate=!0,g.castShadow=!0,g.receiveShadow=!0,g.frustumCulled=!1,this.scene.add(g);const v=[],f=t.pavements.find(P=>P.kind==="runway");if(f)for(const P of[-1,1])for(let z=0;z<26;z++){const F=.02+z/26*.3,B=f.x+P*(f.w/2-F*f.w);for(const A of[-1,1]){const O=f.z+A*(2.2+e()*1.6);a(v,B,Ft(B,O)+.145,O,16+e()*10,.55+e()*.5,0)}}for(let P=0;P<40;P++){const z=(e()-.5)*700,F=10+(e()-.5)*110;a(v,z,Ft(z,F)+.145,F,8+e()*22,.4+e()*.4,(e()-.5)*.5)}const m=new zt({color:2762531,roughness:1,metalness:0,transparent:!0,opacity:.5,depthWrite:!1,alphaMap:i}),x=new he(r,m,v.length);v.forEach((P,z)=>{o.position.set(P[0],P[1],P[2]),o.rotation.set(0,P[5],0),o.scale.set(P[3],1,P[4]),o.updateMatrix(),x.setMatrixAt(z,o.matrix)}),x.instanceMatrix.needsUpdate=!0,x.frustumCulled=!1,x.renderOrder=2,this.scene.add(x);const _=[];for(const P of t.parked||[]){const z=Ft(P.x,P.z);for(let F=0;F<4;F++)a(_,P.x+(e()-.5)*7,z+.145,P.z+(e()-.5)*6,2.2+e()*4,1.6+e()*3,e()*3.14)}for(let P=0;P<18;P++){const z=(e()-.5)*660,F=10+(e()-.5)*120;a(_,z,Ft(z,F)+.145,F,1.5+e()*3,1.2+e()*2.2,e()*3.14)}const M=[],R=t.pavements.find(P=>P.kind==="apron");if(R)for(let P=0;P<46;P++){const z=R.x+(e()-.5)*R.w*.98,F=R.z+(e()-.5)*R.d*.96;a(M,z,Ft(z,F)+.135,F,18+e()*62,12+e()*40,e()*3.14)}const b=new zt({color:7301730,roughness:1,metalness:0,alphaMap:i,transparent:!0,opacity:.22,depthWrite:!1}),w=new he(r,b,Math.max(1,M.length));M.forEach((P,z)=>{o.position.set(P[0],P[1],P[2]),o.rotation.set(0,P[5],0),o.scale.set(P[3],1,P[4]),o.updateMatrix(),w.setMatrixAt(z,o.matrix)}),w.count=M.length,w.instanceMatrix.needsUpdate=!0,w.frustumCulled=!1,w.renderOrder=1,this.scene.add(w);const T=[];for(let P=0;P<60;P++){const z=e()<.5?-1:1,F=(e()-.5)*740,B=10+z*(48+e()*16);a(T,F,Ft(F,B)+.16,B,8+e()*22,4+e()*12,(e()-.5)*.4)}const N=new zt({color:12560004,roughness:1,metalness:0,map:n.color,alphaMap:i,transparent:!0,opacity:.32,depthWrite:!1}),y=new he(r,N,T.length);T.forEach((P,z)=>{o.position.set(P[0],P[1],P[2]),o.rotation.set(0,P[5],0),o.scale.set(P[3],1,P[4]),o.updateMatrix(),y.setMatrixAt(z,o.matrix)}),y.instanceMatrix.needsUpdate=!0,y.frustumCulled=!1,y.renderOrder=2,this.scene.add(y);const S=new zt({color:1380879,roughness:.55,metalness:.1,transparent:!0,opacity:.72,depthWrite:!1,alphaMap:i}),U=new he(new Rn(1,12).rotateX(-Math.PI/2),S,_.length);_.forEach((P,z)=>{o.position.set(P[0],P[1],P[2]),o.rotation.set(0,P[5],0),o.scale.set(P[3],1,P[4]),o.updateMatrix(),U.setMatrixAt(z,o.matrix)}),U.instanceMatrix.needsUpdate=!0,U.frustumCulled=!1,U.renderOrder=2,this.scene.add(U)}ruptureTank(t,e=1){if(!t.alive)return 0;t.alive=!1,t.collapse=0;const n=new L(t.x,t.y+t.h*.8,t.z);this.fx?.explosion?.(n,2.6+e*.3),this.fx?.explosion?.(new L(t.x,t.y+t.h+2.5,t.z),1.6);const i=2.6;this.fires.push({x:t.x,y:t.y+.9,z:t.z,t:0,life:120,scale:2,drift:i*.3,tank:t}),this.fires.push({x:t.x+t.r*.55,y:t.y+.7,z:t.z-t.r*.3,t:0,life:120,scale:1.6,drift:i*.5,tank:t}),this.fires.push({x:t.x,y:t.y+t.h*.7,z:t.z,t:0,life:120,scale:1,drift:i,tank:t}),this.fires.push({x:t.x+3,y:t.y+t.h*1.5,z:t.z+1,t:0,life:120,scale:1.15,drift:i*1.5,tank:t}),this.fires.push({x:t.x+7,y:t.y+t.h*2.4,z:t.z+2,t:0,life:120,scale:1.3,drift:i*2,tank:t});for(let r=0;r<16;r++){const o=Math.random()*Math.PI*2,a=t.r*(.6+Math.random()*.5),c=8+Math.random()*16;this.tankDebris.push({x:t.x+Math.cos(o)*a,y:t.y+t.h*(.25+Math.random()*.7),z:t.z+Math.sin(o)*a,vx:Math.cos(o)*(9+Math.random()*16),vy:c,vz:Math.sin(o)*(9+Math.random()*16),rx:Math.random()*6.28,ry:Math.random()*6.28,rz:Math.random()*6.28,sx:.5+Math.random()*1.3,sy:.25+Math.random()*.5,sz:1.2+Math.random()*2.6,spin:(Math.random()-.5)*7,life:6+Math.random()*5})}this.addCrater({x:t.x,y:t.y,z:t.z},13);for(const r of this.tankShells)!r.alive||r===t||this.tankChain.some(a=>a.tk===r)||Math.hypot(r.x-t.x,r.z-t.z)>60||this.tankChain.push({tk:r,t:.9+Math.random()*2.4,power:Math.max(1,e*.9)});return this.changed=!0,1}updateFallingInstances(t){const e=this.fallingInstances;if(!e||!e.length)return;const n=this._fallObj||(this._fallObj=new $t),i=new Set;for(let r=e.length-1;r>=0;r--){const o=e[r];o.vy-=26*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.rot+=o.spin*t;const a=Ft(o.x,o.z)+o.h*.5;o.y<a&&(o.y=a,o.vy=Math.abs(o.vy)*.22,o.vx*=.5,o.vz*=.5,o.spin*=.4),n.position.set(o.x,o.y,o.z),n.rotation.set(o.flat?-Math.PI/2:o.rot,0,o.rot*.6),n.scale.set(o.w,o.h,o.d),n.updateMatrix(),o.mesh.setMatrixAt(o.i,n.matrix),i.add(o.mesh),o.y<=a+.01&&Math.abs(o.vy)<.6&&e.splice(r,1)}for(const r of i)r.instanceMatrix.needsUpdate=!0}updateTanks(t){for(let n=this.tankChain.length-1;n>=0;n--){const i=this.tankChain[n];i.t-=t,i.t<=0&&(this.tankChain.splice(n,1),this.ruptureTank(i.tk,i.power))}for(const n of this.tankShells){if(n.collapse<0||n.collapse>=1)continue;n.collapse=Math.min(1,n.collapse+t*.55);const i=1-Math.pow(1-n.collapse,3),r=1-.58*i;n.mesh.scale.set(1+.06*i,r,1+.06*i),n.mesh.position.y=n.y+n.h*r/2,n.mesh.rotation.z=.13*i,n.mesh.rotation.x=-.06*i,n.mat.color.copy(n.baseColor).lerp(new Dt(2366487),i*.92),n.mat.roughness=.9,n.cap.position.y=n.y+n.h*r+.35-.4*i,n.cap.rotation.z=.5*i,n.cap.position.x=n.x+.9*i}const e=this.tankDebrisMesh;if(this.tankDebris.length){const i=this._tankObj||(this._tankObj=new $t);for(let o=this.tankDebris.length-1;o>=0;o--){const a=this.tankDebris[o];a.life-=t,a.vy-=26*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.rx+=a.spin*t,a.rz+=a.spin*.6*t;const c=Ft(a.x,a.z)+a.sy*.5;if(a.y<c&&(a.y=c,a.vy=Math.abs(a.vy)*.24,a.vx*=.55,a.vz*=.55,a.spin*=.5),a.life<=0){this.tankDebris.splice(o,1);continue}}const r=Math.min(this.tankDebris.length,96);for(let o=0;o<r;o++){const a=this.tankDebris[o];i.position.set(a.x,a.y,a.z),i.rotation.set(a.rx,a.ry,a.rz);const c=Math.min(1,a.life/1.5);i.scale.set(a.sx*c,a.sy*c,a.sz*c),i.updateMatrix(),e.setMatrixAt(o,i.matrix)}e.count=r,e.visible=r>0,e.instanceMatrix.needsUpdate=!0}else e.visible&&(e.visible=!1,e.count=0)}damageAt(t,e,n=1){const i=e*e;let r=0;for(const l of this.tankShells){if(!l.alive)continue;const h=t.x-l.x,u=t.z-l.z;if(!(Math.hypot(h,u)>l.r+e+2)&&!(t.y<l.y-3||t.y>l.y+l.h+8)){if(n<.5){r+=1;continue}this.ruptureTank(l,n),r+=1}}const o=this.chunks;new Wt;const a=new L,c=new Set;for(let l=0;l<o.length;l++){const h=o[l];if(!h.alive||h.falling)continue;a.setFromMatrixPosition(h.home);const u=a.x-t.x,d=a.y-t.y,p=a.z-t.z,g=u*u+d*d+p*p;if(g>i)continue;r++,h.falling=1,h.set&&this.setToBuilding&&c.add(this.setToBuilding[h.set]);const v=Math.sqrt(g)||.6,f=(1-v/e)*(7+n*5);if(h.vx=u/v*f*.8+(Math.random()-.5)*2,h.vz=p/v*f*.8+(Math.random()-.5)*2,h.vy=3.5+(1-v/e)*(5+n*4),h.spin=(Math.random()-.5)*5,r>26)break}if(c.size&&this.shelterDoorByBuilding)for(const l of c){const h=this.shelterDoorByBuilding[l];if(h){this.fallingInstances=this.fallingInstances||[];for(const u of h.box){const d=this.shelterDoorData.box[u];this.fallingInstances.push({mesh:this.shelterDoorMeshes.box,i:u,x:d.x,y:d.y,z:d.z,w:d.w,h:d.h,d:d.d,vy:0,vx:(Math.random()-.5)*2.5,vz:(Math.random()-.5)*2.5,spin:(Math.random()-.5)*1.6,rot:0})}for(const u of h.mouth){const d=this.shelterDoorData.mouth[u];this.fallingInstances.push({mesh:this.shelterDoorMeshes.mouth,i:u,x:d.x,y:d.y,z:d.z,w:d.w,h:d.h,d:1,vy:0,vx:(Math.random()-.5)*2.5,vz:(Math.random()-.5)*2.5,spin:(Math.random()-.5)*1.6,rot:0,flat:!0})}delete this.shelterDoorByBuilding[l]}}if(c.size&&this.attachedByBuilding)for(const l of c){const h=this.attachedByBuilding[l];if(!(!h||h.released)){h.released=!0;for(const u of h)u.userData.dropped||(u.userData.dropped=!0,this.attachedFalling.push({mesh:u,vy:0,vx:(Math.random()-.5)*3,vz:(Math.random()-.5)*3,spin:(Math.random()-.5)*1.8}))}}return r&&(this.changed=!0,this.fx?.impact?.(t,new L(0,1,0),1.4+n),this.addCrater(t,2.2+n*1.4),n>1.2&&(this.fx?.explosion?.(t,Math.min(2.2,.8+n*.5)),this.fires.push({x:t.x,y:Math.max(Ft(t.x,t.z)+.4,t.y-1),z:t.z,t:0,life:14+n*4}))),r}addCrater(t,e){if(this.craterN>=90)return;const n=new $t;n.position.set(t.x,Ft(t.x,t.z)+.12,t.z),n.rotation.set(0,Math.random()*6.28,0),n.scale.set(e,1,e*.8),n.updateMatrix(),this.craterMesh.setMatrixAt(this.craterN++,n.matrix),this.craterMesh.count=this.craterN,this.craterMesh.instanceMatrix.needsUpdate=!0}addRubble(t,e,n){if(this.rubbleN>=this.rubblePool)return;const i=new $t;i.position.set(t,Ft(t,e)+n*.3,e),i.rotation.set(Math.random()*.6,Math.random()*6.28,Math.random()*.6),i.scale.set(n,n*.6,n),i.updateMatrix(),this.rubbleMesh.setMatrixAt(this.rubbleN++,i.matrix),this.rubbleMesh.count=this.rubbleN,this.rubbleMesh.instanceMatrix.needsUpdate=!0}update(t,e){if(this.attachedFalling&&this.attachedFalling.length)for(let l=this.attachedFalling.length-1;l>=0;l--){const h=this.attachedFalling[l];h.vy-=22*t;const u=h.mesh;u.position.x+=h.vx*t,u.position.y+=h.vy*t,u.position.z+=h.vz*t,u.rotation.z+=h.spin*t,u.rotation.x+=h.spin*.35*t,u.position.y<Ft(u.position.x,u.position.z)-6&&(u.visible=!1,this.attachedFalling.splice(l,1))}const n=new Wt,i=new Sn,r=new L,o=new L,a=new un;let c=!1;for(let l=0;l<this.chunks.length;l++){const h=this.chunks[l];if(!h.falling)continue;c=!0,h.vy-=22*t,h.home.decompose(r,i,o),r.x+=h.vx*t,r.y+=h.vy*t,r.z+=h.vz*t,a.setFromQuaternion(i),a.x+=h.spin*t,a.z+=h.spin*.6*t,i.setFromEuler(a);const u=Ft(r.x,r.z)+o.y*.35;if(r.y<=u){r.y=u,h.falling=0,h.alive=0,h.home.identity().scale(o.set(h.size[0],h.size[1],h.size[2])),h.home.setPosition(r.x,-50,r.z),this.addRubble(r.x,r.z,.5+Math.random()*.9),Math.random()<.5&&this.addRubble(r.x+(Math.random()-.5)*2.5,r.z+(Math.random()-.5)*2.5,.35+Math.random()*.7),this.chunkMesh.setMatrixAt(l,h.home);continue}n.compose(r,i,o),this.chunkMesh.setMatrixAt(l,n)}c&&(this.chunkMesh.instanceMatrix.needsUpdate=!0),this.updateTanks(t),this.updateFallingInstances(t);for(let l=this.fires.length-1;l>=0;l--){const h=this.fires[l];if(h.t+=t,h.t>h.life){this.fires.splice(l,1);continue}this.fx?.smokePlume?.(h,t,h.scale||1,h.drift||0)}}get drawStats(){return{chunks:this.chunks.length,solids:this.solidMesh.count,rubble:this.rubbleN,craters:this.craterN}}}const kt=s=>Math.round(s*100)/100,Ji=s=>Math.round(s*1e3)/1e3;function ta(s,t,e){const n=[];let i=0;for(let a=0;a<t;a++){const c=.75+e()*.5;n.push(c),i+=c}const r=[];let o=-s/2;for(let a=0;a<t;a++){const c=n[a]/i*s;r.push({o:o+c/2,s:c}),o+=c}return r}function O_(s=20261211){const t=Fs(s),e=[],n=[],i={},r=[],o=[],a=[],c=[];let l=0;const h=F=>`${F}_${String(++l).padStart(3,"0")}`,u=(F,B,A,O,Y=0,q="")=>r.push({name:F,pos:[kt(B),kt(A),kt(O)],heading:kt(Y),note:q});function d(F,B,A,O,Y,q){const j=[],at=ta(F,O,t),et=ta(B,Y,t),V=ta(A,q,t);for(const K of at)for(const ct of et)for(const ut of V)j.push({o:[Ji(K.o),Ji(ct.o),Ji(ut.o)],s:[Ji(K.s),Ji(ct.s),Ji(ut.s)]});return j}function p(F,B,A,O,Y,q,j=0,at={}){const et={id:h(F),kind:F,x:kt(B),z:kt(A),y:kt(Ft(B,A)),w:kt(O),h:kt(Y),d:kt(q),rot:kt(j),breakable:!!at.breakable,roofDeck:at.roofDeck!==!1,parapet:!!at.parapet,door:at.door!==!1,tint:at.tint||[1,1,1],roof:kt(Ft(B,A)+Y),pieceSet:null};if(et.breakable){const V=`${F}_${e.length+1}`,K=Math.max(2,Math.round(O/4)),ct=Math.max(1,Math.round(Y/3)),ut=Math.max(2,Math.round(q/4));i[V]=d(O,Y,q,K,ct,ut),et.pieceSet=V}return e.push(et),n.push({id:`c_${et.id}`,shape:"box",cx:et.x,cz:et.z,hx:et.w/2,hz:et.d/2,rot:et.rot,base:et.y,top:et.y+et.h,static:!0,breakable:et.breakable,pieceSet:et.pieceSet,pieceCount:et.pieceSet?i[et.pieceSet].length:0}),et}const g=(F,B,A,O,Y,q=0,j={})=>o.push({kind:F,x:kt(B),z:kt(A),w:kt(O),d:kt(Y),rot:kt(q),...j}),v=-150,f=1900,m=46,x=-96,_=10,M=760,R=130;g("runway",0,v,f,m),g("shoulder",0,v,f,m+22,0,{under:!0}),g("taxiway",0,x,1500,26),g("taxiway",-700,(v+x)/2,26,Math.abs(v-x)),g("taxiway",700,(v+x)/2,26,Math.abs(v-x));for(let F=-3;F<=3;F++)g("taxiway",F*150,(x+_-R/2)/2+6,24,78);g("apron",0,_,M,R),g("road",0,_+R/2+26,M+120,12),u("runway_centre",0,Ft(0,v)+.2,v,0,"main runway centreline"),u("runway_north_end",0,Ft(0,v-f/2),v-f/2,0,"runway threshold north"),u("apron_centre",0,Ft(0,_),_,0,"main apron"),u("taxiway_alpha",0,Ft(0,x),x,0,"parallel taxiway");const b=[{z:_-92,from:-330,count:6,step:132},{z:_-232,from:-264,count:6,step:132}],w=[];b.forEach((F,B)=>{for(let A=0;A<F.count;A++){const O=F.from+A*F.step,Y=F.z,q=Ft(O,Y),j=32+t()*8,at=p("shelter",O,Y,j,8.5,30,0,{breakable:!0,tint:[.64,.62,.57]});at.shelter=!0,o.push({kind:"has_pad",x:kt(O),z:kt(Y+24),w:j+4,d:28,rot:0}),c.push({kind:"shelterRoof",x:kt(O),z:kt(Y),y:kt(q+8.5),w:kt(j),d:30,berm:!0}),w.push({x:kt(O),z:kt(Y+24)}),u(`has_${B+1}_${A+1}`,O,q,Y,0,`hardened shelter ${B+1}-${A+1}`)}});const T=[];for(let F=0;F<5;F++)T.push({x:kt(-270+F*135),z:kt(_-30+F%2*8),rot:kt(Math.PI+(t()-.5)*.14),s:1});for(const F of[1,4]){const B=w[F];B&&T.push({x:B.x,z:kt(B.z+2),rot:kt(Math.PI+(t()-.5)*.1),s:1})}for(const F of[w[7],w[10]])F&&T.push({x:F.x,z:kt(F.z+2),rot:kt(Math.PI+(t()-.5)*.1),s:1});for(const[F,B]of[[-430,-1],[430,1]]){const A=p("hangar",F,_-70,70,16,48,0,{breakable:!0,parapet:!1,tint:[.6,.59,.55]});A.hangar=!0,A.doorSide=1,o.push({kind:"apron",x:F,z:_-30,w:76,d:44,rot:0}),c.push({kind:"hangarRoof",x:F,z:_-70,y:kt(Ft(F,_-70)+16),w:70,d:48}),u(`hangar_${B<0?"west":"east"}`,F,Ft(F,_-70),_-70,0,"maintenance hangar")}const N=p("tower",-150,_+74,11,21,11,0,{breakable:!0,parapet:!1,door:!1,tint:[.7,.69,.64]});N.tower=!0,c.push({kind:"towerCab",x:-150,z:_+74,y:kt(Ft(-150,_+74)+21),w:17,d:17}),u("control_tower",-150,Ft(-150,_+74)+21,_+74,0,"control tower cab"),p("ops",-40,_+96,54,7,20,0,{tint:[.66,.64,.58]}),p("ops",40,_+96,40,6,18,0,{tint:[.58,.56,.5]}),p("barracks",150,_+104,62,5.5,14,0,{breakable:!0,tint:[.6,.58,.52]}),p("barracks",150,_+128,62,5.5,14,0,{breakable:!0,tint:[.54,.52,.47]});{const B=_+96,A=76,O=56,Y=1.8,q=Ft(-430,B);o.push({kind:"apron",x:-430,z:B,w:A,d:O,rot:0});const j=[[-430,B-O/2,A,.9],[-430,B+O/2,A,.9],[-430-A/2,B,.9,O],[-430+A/2,B,.9,O]];for(const[et,V,K,ct]of j)p("bund",et,V,K,Y,ct,0,{breakable:!0,parapet:!1,door:!1,tint:[.66,.64,.58]});const at=[];for(let et=0;et<4;et++){const V=-452+et%2*44,K=B-12+Math.floor(et/2)*24;at.push({x:kt(V),z:kt(K),y:kt(q),r:9,h:12}),n.push({id:`c_fueltank_${et+1}`,shape:"cylinder",cx:kt(V),cz:kt(K),radius:9,base:kt(q),top:kt(q+12),static:!0,breakable:!1,pieceSet:null,pieceCount:0})}u("fuel_farm",-430,q,B,0,"bunded fuel farm"),c.push({kind:"fuelFarm",tanks:at})}{const A=_+170,O=[[-640,-420],[640,-420],[640,A],[-640,A]];for(let Y=0;Y<4;Y++){const[q,j]=O[Y],[at,et]=O[(Y+1)%4];a.push({ax:q,az:j,bx:at,bz:et,h:2.6})}u("perimeter_gate",0,Ft(0,A),A,0,"main gate")}const y=[];for(let F=0;F<26;F++){const B=-340+t()*680,A=_+(t()-.5)*100;y.push({kind:t()<.4?"bowser":t()<.7?"cart":"cones",x:kt(B),z:kt(A),y:kt(Ft(B,A)),rot:kt(t()*6.28)})}for(const F of y)n.push({id:`c_gear_${n.length}`,shape:"box",cx:F.x,cz:F.z,hx:2.2,hz:1.4,rot:F.rot,base:F.y,top:F.y+2.2,static:!0,breakable:!1,pieceSet:null,pieceCount:0});const S=[];for(let F=0;F<46;F++){const B=Math.PI*(.72+t()*.5),A=900+t()*340,O=Math.cos(B)*A,Y=Math.sin(B)*A-120;S.push({x:kt(O),z:kt(Y),w:kt(6+t()*10),d:kt(6+t()*10),h:kt(3+t()*4),rot:kt(t()*6.28)})}u("lz_approach",0,96,330,180,"player approach, 96 m up, 330 m south"),u("base_centre",0,Ft(0,_),_,0,"airbase centre");const U=xe.segments,P=xe.extent/U,z=[];for(let F=0;F<=U;F++)for(let B=0;B<=U;B++)z.push(Math.round(Ft(xe.origin.x+B*P,xe.origin.z+F*P)*1e3));return{seed:s,buildings:e,colliders:n,pieceSets:i,anchors:r,palms:[],tracks:[],props:{stalls:[],well:null,dome:null},roofProps:c,pavements:o,fences:a,gear:y,far:S,parked:T,tanks:null,terrain:{origin:xe.origin,extent:xe.extent,segments:U,step:P,padRadius:620,outline:[[xe.origin.x,xe.origin.z],[xe.origin.x+xe.extent,xe.origin.z],[xe.origin.x+xe.extent,xe.origin.z+xe.extent],[xe.origin.x,xe.origin.z+xe.extent]],heights:z}}}const Za=new L(-.34,.3,.892).normalize(),gu=14861468;function B_(){return new In({side:Ke,depthWrite:!1,fog:!1,uniforms:{uSun:{value:Za.clone()},uHaze:{value:new Dt(gu)},uMid:{value:new Dt(10335945)},uZenith:{value:new Dt(3104662)},uTime:{value:0}},vertexShader:`
      varying vec3 vW;
      void main() {
        vW = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      varying vec3 vW;
      uniform vec3 uSun; uniform vec3 uHaze; uniform vec3 uMid; uniform vec3 uZenith;
      uniform float uTime;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
        return v;
      }
      void main() {
        float h = clamp(vW.y, -0.25, 1.0);
        float sd = max(dot(normalize(vec3(vW.x, 0.0, vW.z)), normalize(vec3(uSun.x, 0.0, uSun.z))), 0.0);

        // vertical gradient: warm haze at the horizon, cool zenith
        vec3 col = mix(uHaze, uMid, smoothstep(0.0, 0.22, h));
        col = mix(col, uZenith, smoothstep(0.14, 0.9, h));

        // warm band that follows the sun round the horizon
        col = mix(col, vec3(1.0, 0.78, 0.52), pow(sd, 3.0) * (1.0 - smoothstep(0.0, 0.30, h)) * 0.55);
        // haze thickens toward the ground
        col = mix(col, uHaze * 1.03, (1.0 - smoothstep(-0.02, 0.09, h)) * 0.85);

        // thin high cirrus, stretched along the wind
        if (h > 0.02) {
          vec2 uv = vW.xz / max(h + 0.12, 0.12);
          float c = fbm(uv * vec2(0.55, 1.5) + vec2(uTime * 0.002, 0.0));
          c = smoothstep(0.52, 0.86, c) * smoothstep(0.02, 0.35, h) * (1.0 - smoothstep(0.55, 0.95, h));
          col = mix(col, vec3(1.0, 0.94, 0.87), c * 0.42);
        }

        // sun disc and glow
        float d = max(dot(vW, uSun), 0.0);
        col += vec3(1.0, 0.86, 0.62) * pow(d, 1400.0) * 6.0;
        col += vec3(1.0, 0.80, 0.55) * pow(d, 18.0) * 0.34;

        gl_FragColor = vec4(col, 1.0);
      }`})}class k_{constructor(t,e,n){this.scene=t,this.fx=e,this.renderer=n||null,this.colliders=[],this.grid=new Map,this.cell=64,this.time=0,this.phase=0,this.fires=[],this.roofs=[],this.plan=O_(),this.buildSky(),this.buildLights(),this.village=new z_(t,e,this.plan),this.indexColliders(),this.buildRoofs(),this.fires=this.village.fires}buildSky(){this.skyMat=B_();const t=new ft(new Ge(3600,24,16),this.skyMat);if(t.frustumCulled=!1,t.renderOrder=-10,this.scene.add(t),this.sky=t,this.scene.fog=new fc(gu,52e-5),this.renderer)try{const e=new Va(this.renderer);e.compileEquirectangularShader();const n=new Kh,i=new ft(new Ge(10,24,16),this.skyMat.clone());n.add(i);const r=e.fromScene(n,.04);this.scene.environment=r.texture,this.scene.environmentIntensity=.62,i.geometry.dispose(),i.material.dispose(),e.dispose()}catch{}}buildLights(){this.sun=new Ka(16765600,5.4),this.sun.position.copy(Za).multiplyScalar(520),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);const t=300;this.shadowExtent=t,this.sun.shadow.camera.left=-t,this.sun.shadow.camera.right=t,this.sun.shadow.camera.top=t,this.sun.shadow.camera.bottom=-t,this.sun.shadow.camera.near=120,this.sun.shadow.camera.far=1100,this.sun.shadow.camera.updateProjectionMatrix(),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.025,this.sun.shadow.blurSamples=8,this.scene.add(this.sun),this.scene.add(this.sun.target),this.hemi=new Bx(10338278,13215864,.62),this.scene.add(this.hemi),this.bounce=new Ka(16763277,.35),this.bounce.position.set(-180,30,-120),this.scene.add(this.bounce),this.focus=new L(0,0,0)}aimShadow(t){if(!t)return;const e=new L;t.getWorldDirection(e);let n=260;e.y<-.02&&(n=Math.min(700,Math.max(120,(t.position.y-4)/-e.y)));const i=t.position.clone().addScaledVector(e,n);i.y=0;const r=Math.min(430,Math.max(160,n*.95));if(Math.abs(r-this.shadowExtent)>20){this.shadowExtent=r;const a=this.sun.shadow.camera;a.left=-r,a.right=r,a.top=r,a.bottom=-r,a.updateProjectionMatrix()}const o=this.shadowExtent*2/this.sun.shadow.mapSize.x;i.x=Math.round(i.x/o)*o,i.z=Math.round(i.z/o)*o,this.focus.copy(i),this.sun.target.position.copy(i),this.sun.target.updateMatrixWorld(),this.sun.position.copy(i).addScaledVector(Za,520),this.sun.updateMatrixWorld()}indexColliders(){for(const t of this.plan.colliders){const e=t.shape==="cylinder"?t.radius:t.hx,n=t.shape==="cylinder"?t.radius:t.hz,i=this.colliders.length;this.colliders.push({...t,hx:e,hz:n,top:t.top,base:t.base||0});const r=Math.floor((t.cx-e)/this.cell),o=Math.floor((t.cx+e)/this.cell),a=Math.floor((t.cz-n)/this.cell),c=Math.floor((t.cz+n)/this.cell);for(let l=r;l<=o;l++)for(let h=a;h<=c;h++){const u=l+","+h;let d=this.grid.get(u);d||(d=[],this.grid.set(u,d)),d.push(i)}}}cellAt(t,e){return this.grid.get(Math.floor(t/this.cell)+","+Math.floor(e/this.cell))}buildRoofs(){const t=this.plan.buildings.filter(e=>e.kind==="house"||e.kind==="ops"||e.kind==="hangar");t.sort((e,n)=>n.roof-e.roof),this.roofs=t.slice(0,8).map(e=>({x:e.x,y:e.roof,z:e.z,id:e.id}))}groundHeight(t,e){return Ft(t,e)}raycast(t,e,n){let i=null;if(e.y<.02){let a=0;if(t.y-Ft(t.x,t.z)<=0)i={point:t.clone(),normal:new L(0,1,0),distance:0,kind:"ground"};else for(;a<n;){const h=Math.min(a+6,n),u=t.x+e.x*h,d=t.y+e.y*h,p=t.z+e.z*h;if(d-Ft(u,p)<=0){let v=a,f=h;for(let m=0;m<6;m++){const x=(v+f)/2,_=t.x+e.x*x,M=t.y+e.y*x,R=t.z+e.z*x;M-Ft(_,R)<=0?f=x:v=x}i={point:t.clone().addScaledVector(e,f),normal:new L(0,1,0),distance:f,kind:"ground"};break}a=h}}const r=i?Math.min(i.distance,n):n,o=new Set;for(let a=0;a<=r;a+=12){const c=t.x+e.x*a,l=t.z+e.z*a,h=this.cellAt(c,l);if(h)for(const u of h){if(o.has(u))continue;o.add(u);const d=this.rayBox(t,e,this.colliders[u],r);d&&(!i||d.distance<i.distance)&&(i=d)}}return i}rayBox(t,e,n,i){const r=n.rot||0,o=Math.cos(-r),a=Math.sin(-r),c=t.x-n.cx,l=t.z-n.cz,h=c*o-l*a,u=c*a+l*o,d=e.x*o-e.z*a,p=e.x*a+e.z*o;let g=0,v=i,f=0,m=-1;const x=[-n.hx,n.base,-n.hz],_=[n.hx,n.top,n.hz],M=[h,t.y,u],R=[d,e.y,p];for(let w=0;w<3;w++){if(Math.abs(R[w])<1e-6){if(M[w]<x[w]||M[w]>_[w])return null;continue}const T=1/R[w];let N=(x[w]-M[w])*T,y=(_[w]-M[w])*T,S=-1;if(N>y){const U=N;N=y,y=U,S=1}if(N>g&&(g=N,f=w,m=S),y<v&&(v=y),g>v)return null}const b=new L;return f===1?b.set(0,m<0?-1:1,0):f===0?b.set(m<0?-1:1,0,0):b.set(0,0,m<0?-1:1),f!==1&&r&&b.applyAxisAngle(new L(0,1,0),r),{point:t.clone().addScaledVector(e,g),normal:b,distance:g,kind:"building",collider:n}}collideSphere(t,e){const n=this.cellAt(t.x,t.z);if(!n)return null;for(const i of n){const r=this.colliders[i];if(t.y>r.top+e||t.y<r.base-e)continue;const o=r.rot||0,a=Math.cos(-o),c=Math.sin(-o),l=t.x-r.cx,h=t.z-r.cz,u=l*a-h*c,d=l*c+h*a,p=Math.max(-r.hx,Math.min(r.hx,u)),g=Math.max(-r.hz,Math.min(r.hz,d)),v=u-p,f=d-g,m=v*v+f*f;if(m>e*e)continue;const x=Math.sqrt(m)||.001,_=v/x*(e-x),M=f/x*(e-x),R=Math.cos(o),b=Math.sin(o);return new L(_*R-M*b,0,_*b+M*R)}return null}damage(t,e,n){return this.village.damageAt(t,e,n)}setPhase(t){this.phase=t;const e=1-Math.min(1,Math.max(0,t));this.sun.color.setRGB(1,.8+e*.06,.6+e*.09),this.sun.intensity=4.1+e*.5,this.skyMat.uniforms.uHaze.value.setRGB(.886+e*.02,.769,.612)}update(t,e,n){this.time+=t,this.village.update(t,e),this.aimShadow(n),this.skyMat.uniforms.uTime.value=this.time}}function oh(s="rgba(255,255,255,1)",t="rgba(255,255,255,0.55)"){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,s),i.addColorStop(.35,t),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,64,64);const r=new Pi(e);return r.colorSpace=Ae,r}function H_(){const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.6,"rgba(255,255,255,0.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new Pi(s);return n.colorSpace=Ae,n}const G_=`
  attribute float size;
  attribute float alpha;
  attribute vec3 pcolor;
  uniform float uScale;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vColor = pcolor;
    vAlpha = alpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(size * uScale / max(1.0, -mv.z), 1.0, 240.0);
    gl_Position = projectionMatrix * mv;
  }
`,V_=`
  uniform sampler2D uTex;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uTex, gl_PointCoord);
    gl_FragColor = vec4(vColor, 1.0) * t.a * vAlpha;
  }
`,W_=`
  uniform sampler2D uTex;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vec4 t = texture2D(uTex, gl_PointCoord);
    gl_FragColor = vec4(vColor, t.a * vAlpha);
  }
`;class ea{constructor(t,e){const n=e.count||400;this.count=n,this.cursor=0,this.pos=new Float32Array(n*3),this.col=new Float32Array(n*3),this.size=new Float32Array(n),this.alpha=new Float32Array(n),this.vel=new Float32Array(n*3),this.life=new Float32Array(n),this.maxLife=new Float32Array(n),this.drag=new Float32Array(n),this.grav=new Float32Array(n),this.grow=new Float32Array(n),this.baseSize=new Float32Array(n),this.baseAlpha=new Float32Array(n);const i=new Me;i.setAttribute("position",new we(this.pos,3)),i.setAttribute("pcolor",new we(this.col,3)),i.setAttribute("size",new we(this.size,1)),i.setAttribute("alpha",new we(this.alpha,1)),i.boundingSphere=new wn(new L,1e6),this.mat=new In({uniforms:{uTex:{value:e.texture},uScale:{value:600}},vertexShader:G_,fragmentShader:e.additive?V_:W_,transparent:!0,depthWrite:!1,depthTest:!0,blending:e.additive?Mn:Zn}),this.points=new Jh(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=e.renderOrder??5,t.add(this.points),this.geo=i}setScale(t){this.mat.uniforms.uScale.value=t}spawn(t){const e=this.cursor;this.cursor=(this.cursor+1)%this.count;const n=e*3;this.pos[n]=t.position.x,this.pos[n+1]=t.position.y,this.pos[n+2]=t.position.z;const i=t.velocity||{x:0,y:0,z:0};this.vel[n]=i.x,this.vel[n+1]=i.y,this.vel[n+2]=i.z;const r=t.color||{r:1,g:1,b:1};this.col[n]=r.r,this.col[n+1]=r.g,this.col[n+2]=r.b,this.baseSize[e]=t.size||2,this.size[e]=t.size||2,this.baseAlpha[e]=t.alpha==null?1:t.alpha,this.alpha[e]=this.baseAlpha[e],this.maxLife[e]=t.life||1,this.life[e]=this.maxLife[e],this.drag[e]=t.drag==null?1.6:t.drag,this.grav[e]=t.gravity==null?0:t.gravity,this.grow[e]=t.grow==null?0:t.grow}update(t){const{pos:e,vel:n,life:i,maxLife:r,alpha:o,size:a,drag:c,grav:l,grow:h,baseSize:u,baseAlpha:d}=this;for(let p=0;p<this.count;p++){if(i[p]<=0){o[p]!==0&&(o[p]=0,a[p]=0);continue}i[p]-=t;const g=p*3,v=Math.exp(-c[p]*t);n[g]*=v,n[g+1]=n[g+1]*v-l[p]*t,n[g+2]*=v,e[g]+=n[g]*t,e[g+1]+=n[g+1]*t,e[g+2]+=n[g+2]*t,e[g+1]<.2&&l[p]>0&&(e[g+1]=.2,n[g+1]*=-.25);const f=Math.max(0,i[p]/r[p]);o[p]=d[p]*(f<.35?f/.35:1),a[p]=u[p]*(1+h[p]*(1-f)),i[p]<=0&&(o[p]=0,a[p]=0)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.alpha.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0,this.geo.attributes.pcolor.needsUpdate=!0}}class ah{constructor(t,e=40,n=16765562){this.pool=[];const i=new ne(.055,.055,1);i.translate(0,0,.5);for(let r=0;r<e;r++){const o=new ge({color:n,transparent:!0,opacity:0,blending:Zn,depthWrite:!1,toneMapped:!1}),a=new ft(i,o);a.visible=!1,a.frustumCulled=!1,t.add(a),this.pool.push({mesh:a,life:0,maxLife:1,from:new L,to:new L})}this.cursor=0}fire(t,e,n={}){const i=this.pool[this.cursor];this.cursor=(this.cursor+1)%this.pool.length,i.from.copy(t),i.to.copy(e),i.life=n.life||.055,i.maxLife=i.life;const r=i.mesh,o=typeof document<"u"&&document.body.classList.contains("thermal");r.material.color.setHex(n.color||16774095),r.material.blending=o?Mn:Zn,r.material.opacity=n.opacity==null?.9:n.opacity,r.position.copy(t),r.lookAt(e),r.scale.set(n.width||1,n.width||1,t.distanceTo(e)),r.material.needsUpdate=!0,r.visible=!0}update(t){for(const e of this.pool)if(!(e.life<=0)){if(e.life-=t,e.life<=0){e.mesh.visible=!1,e.mesh.material.opacity=0;continue}e.mesh.material.opacity=Math.max(0,e.life/e.maxLife)}}}class X_{constructor(t,e){this.scene=t,this.renderer=e,this.fireTex=oh("rgba(255,255,255,1)","rgba(255,190,120,0.6)"),this.smokeTex=H_(),this.sparkTex=oh("rgba(255,255,255,1)","rgba(255,255,255,0.8)"),this.fire=new ea(t,{count:420,texture:this.fireTex,additive:!0,renderOrder:7}),this.sparks=new ea(t,{count:500,texture:this.sparkTex,additive:!0,renderOrder:8}),this.smoke=new ea(t,{count:460,texture:this.smokeTex,additive:!1,renderOrder:4}),this.playerTracers=new ah(t,24,16769184),this.enemyTracers=new ah(t,40,16738877),this._v=new L,this._q=new Sn}resize(t,e){const n=t*.5/Math.tan(e*Math.PI/360);this.fire.setScale(n),this.sparks.setScale(n),this.smoke.setScale(n)}impact(t,e,n=1){const i=e||{x:0,y:1,z:0};for(let r=0;r<5*n;r++)this.sparks.spawn({position:t,velocity:{x:i.x*6+(Math.random()-.5)*16,y:i.y*6+Math.random()*12,z:i.z*6+(Math.random()-.5)*16},color:{r:1,g:.82,b:.45},size:1.1*n,life:.18+Math.random()*.2,drag:2.2,gravity:12});this.fire.spawn({position:t,velocity:{x:0,y:1,z:0},color:{r:1,g:.7,b:.35},size:2.6*n,life:.1,drag:4}),this.smoke.spawn({position:t,velocity:{x:(Math.random()-.5)*3,y:2.2,z:(Math.random()-.5)*3},color:{r:.16,g:.15,b:.15},size:3.2*n,alpha:.5,life:.9,drag:1.1,grow:2.2})}explosion(t,e=1){const n=Math.min(e,1.8);this.fire.spawn({position:t,velocity:{x:0,y:0,z:0},color:{r:1,g:.9,b:.72},size:12*n,life:.16,drag:6,grow:1.6,alpha:.6});for(let i=0;i<34*n;i++){const r=Math.random()*Math.PI*2,o=Math.random();this.fire.spawn({position:t,velocity:{x:Math.cos(r)*14*o*n,y:6+Math.random()*16*n,z:Math.sin(r)*14*o*n},color:{r:1,g:.45+Math.random()*.4,b:.12+Math.random()*.2},size:(2.6+Math.random()*4)*n,life:.35+Math.random()*.5,drag:1.5,grow:2,alpha:.42})}for(let i=0;i<40*n;i++){const r=Math.random()*Math.PI*2,o=20+Math.random()*55*n;this.sparks.spawn({position:t,velocity:{x:Math.cos(r)*o,y:Math.random()*40*n,z:Math.sin(r)*o},color:{r:1,g:.75,b:.4},size:1.4,life:.5+Math.random()*.7,drag:.9,gravity:22})}for(let i=0;i<18*n;i++)this.smoke.spawn({position:{x:t.x+(Math.random()-.5)*8*n,y:t.y+Math.random()*6,z:t.z+(Math.random()-.5)*8*n},velocity:{x:(Math.random()-.5)*5,y:3+Math.random()*5,z:(Math.random()-.5)*5},color:{r:.1,g:.095,b:.09},size:8*n,alpha:.7,life:2.4+Math.random()*2.4,drag:.55,grow:3.2})}smokePlume(t,e,n=1,i=0){if(Math.random()>e*9*Math.min(n,2))return;const r=Math.min(n,1.8);this.smoke.spawn({position:{x:t.x+(Math.random()-.5)*4*r,y:t.y+Math.random()*3*r,z:t.z+(Math.random()-.5)*4*r},velocity:{x:(Math.random()-.5)*2.4*r+i,y:(5+Math.random()*4)*Math.sqrt(r),z:(Math.random()-.5)*2.4*r+i*.35},color:r>1.2?{r:.34,g:.22,b:.14}:{r:.09,g:.085,b:.08},size:7*r,alpha:r>1.2?.34:.42,life:4.5+r*1.6,drag:.35,grow:3.6*r}),Math.random()>(n>1.2?.25:.55)&&this.fire.spawn({position:{x:t.x+(Math.random()-.5)*3*r,y:t.y+.5,z:t.z+(Math.random()-.5)*3*r},velocity:{x:(Math.random()-.5)*2*r,y:(4+Math.random()*3)*Math.sqrt(r),z:(Math.random()-.5)*2*r},color:{r:1,g:.46,b:.12},size:3.4*r,life:.75,drag:.9,grow:1.5*r,alpha:.5})}muzzleFlash(t,e){this.fire.spawn({position:t,velocity:{x:e.x*12,y:e.y*12,z:e.z*12},color:{r:1,g:.85,b:.55},size:3.2,life:.055,drag:5})}flareBurst(t){for(let e=0;e<14;e++)this.fire.spawn({position:t,velocity:{x:(Math.random()-.5)*26,y:-4-Math.random()*10,z:(Math.random()-.5)*26},color:{r:1,g:.9,b:.65},size:2.6,life:1.6+Math.random(),drag:.35,gravity:6})}update(t){this.fire.update(t),this.sparks.update(t),this.smoke.update(t),this.playerTracers.update(t),this.enemyTracers.update(t)}}function Y_(s){const t=s.material;return s.isMesh&&!Array.isArray(t)&&t.isMeshStandardMaterial&&!t.transparent&&t.emissive.getHex()===0&&!s.userData.keep}function An(s,{keep:t=[],rough:e=.6,metal:n=.3}={}){s.updateMatrixWorld(!0);const i=new Wt().copy(s.matrixWorld).invert(),r=new Set(t),o=h=>{for(let u=h;u&&u!==s;u=u.parent)if(r.has(u))return!0;return!1},a=[];if(s.traverse(h=>{h!==s&&Y_(h)&&!o(h)&&a.push(h)}),a.length<2)return null;const c=[];for(const h of a){let u=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();h.material.flatShading&&u.computeVertexNormals(),u.deleteAttribute("uv"),u.deleteAttribute("uv1"),u.clearGroups(),u.applyMatrix4(new Wt().multiplyMatrices(i,h.matrixWorld));const d=u.attributes.position.count,p=h.material.color,g=new Float32Array(d*3);for(let v=0;v<d;v++)g[v*3]=p.r,g[v*3+1]=p.g,g[v*3+2]=p.b;u.setAttribute("color",new we(g,3)),c.push(u)}const l=new ft(Yn(c,!1),new zt({vertexColors:!0,roughness:e,metalness:n}));for(const h of a)h.parent.remove(h),h.geometry.dispose();return s.add(l),l}const bi=Math.PI*2;function Ee(s,t=.62,e=.4,n=!0){return new zt({color:s,roughness:t,metalness:e,flatShading:n})}function Wn(s,t=658704,e=.55){const n=new rx(s.geometry,24),i=new xc(n,new no({color:t,transparent:!0,opacity:e,depthWrite:!1}));return i.position.copy(s.position),i.rotation.copy(s.rotation),i.scale.copy(s.scale),i}function Ja(s,t,e){const n=new io;n.moveTo(s[0][0],s[0][1]);for(let r=1;r<s.length;r++)n.lineTo(s[r][0],s[r][1]);n.closePath();const i=new $s(n,{depth:t,bevelEnabled:!1,steps:1});return i.rotateY(-Math.PI/2),i.translate(t/2,0,0),i.computeVertexNormals(),new ft(i,e)}function ch(s,t,e){const n=new io;n.moveTo(s[0][0],s[0][1]);for(let r=1;r<s.length;r++)n.lineTo(s[r][0],s[r][1]);n.closePath();const i=new $s(n,{depth:t,bevelEnabled:!1,steps:1});return i.rotateX(-Math.PI/2),i.translate(0,t/2,0),i.computeVertexNormals(),new ft(i,e)}function te(s,t,e,n,i=0,r=0,o=0){const a=new ft(new ne(s,t,e),n);return a.position.set(i,r,o),a}function Ht(s,t,e,n,i,r=0,o=0,a=0){const c=new ft(new ye(s,t,e,n),i);return c.position.set(r,o,a),c}function Ai(s,t,{seg:e=16,n=2.5,xOff:i=0}={}){const r=[],o=[];for(const[l,h,u,d]of s){const p=(u+d)/2;for(let g=0;g<e;g++){const v=g/e*bi,f=Math.cos(v),m=Math.sin(v),x=Math.sign(f)*Math.pow(Math.abs(f),2/n),_=Math.sign(m)*Math.pow(Math.abs(m),2/n),M=(m>=0,(u-d)/2);r.push(i+x*h,p+_*M,l)}}const a=s.length;for(let l=0;l<a-1;l++)for(let h=0;h<e;h++){const u=l*e+h,d=l*e+(h+1)%e,p=(l+1)*e+h,g=(l+1)*e+(h+1)%e;o.push(u,p,d,d,p,g)}for(const[l,h]of[[0,!0],[a-1,!1]]){const u=s[l][0],d=(s[l][2]+s[l][3])/2,p=r.length/3;r.push(i,d,u);for(let g=0;g<e;g++){const v=l*e+g,f=l*e+(g+1)%e;h?o.push(p,v,f):o.push(p,f,v)}}const c=new Me;return c.setAttribute("position",new se(r,3)),c.setIndex(o),c.computeVertexNormals(),new ft(c,t)}function na(s,t,e){const n=new pe;n.add(e());const i=An(n,{rough:.55,metal:.3}),r=new he(i.geometry,i.material,t.length);r.frustumCulled=!1;const o=new Wt,a=new L;return t.forEach((c,l)=>{const h=c.local;o.makeTranslation(h.x,h.y,h.z),r.setMatrixAt(l,o),c.visible=!0,c.setVisible=u=>{c.visible!==u&&(c.visible=u,a.set(u?1:0,u?1:0,u?1:0),o.makeTranslation(h.x,h.y,h.z).scale(a),r.setMatrixAt(l,o),r.instanceMatrix.needsUpdate=!0)}}),r.instanceMatrix.needsUpdate=!0,s.add(r),t}function q_(){const n=[{z:.9,chord:.52,thick:.13,tw:-9,y:.03},{z:1.9,chord:.52,thick:.125,tw:-7.5,y:.075},{z:2.9,chord:.52,thick:.12,tw:-5.5,y:.12},{z:3.7,chord:.51,thick:.115,tw:-3.5,y:.155},{z:4.15,chord:.47,thick:.11,tw:-2,y:.175},{z:4.34,chord:.36,thick:.1,tw:-1,y:.185}],i=[],r=[];for(const h of n){i.length/3;const u=-h.chord*.5,d=h.tw*Math.PI/180;for(let p of[1,-1])for(let g=0;g<16;g++){const v=p>0?g/15:1-g/15,f=5*h.thick*(.2969*Math.sqrt(v)-.126*v-.3516*v*v+.2843*v*v*v-.1015*v*v*v*v),m=.018*(v<.3?(2*.3*v-v*v)/(.3*.3):(1-2*.3+2*.3*v-v*v)/((1-.3)*(1-.3)));let x=-h.chord*v-u,_=p>0?m+f:m-f;const M=x*Math.cos(d)-_*Math.sin(d),R=x*Math.sin(d)+_*Math.cos(d);i.push(u+M,h.y+R,h.z)}}const o=16*2;for(let h=0;h<n.length-1;h++)for(let u=0;u<o;u++){const d=h*o+u,p=h*o+(u+1)%o,g=(h+1)*o+u,v=(h+1)*o+(u+1)%o;r.push(d,g,p,p,g,v)}const a=i.length/3;i.push(-n[n.length-1].chord*.5,n[n.length-1].y,n[n.length-1].z);const c=(n.length-1)*o;for(let h=0;h<o;h++)r.push(a,c+h,c+(h+1)%o);const l=new Me;return l.setAttribute("position",new se(i,3)),l.setIndex(r),l.computeVertexNormals(),l}function K_(s,t,e,n=14){const i=[],r=[],o=[];for(const g of t){const v=i.length/3;for(let f=0;f<n;f++){const m=f/(n-1),x=5*g.thick*(.2969*Math.sqrt(m)-.126*m-.3516*m*m+.2843*m*m*m-.1015*m*m*m*m),_=.025*(m<.35?(2*.35*m-m*m)/(.35*.35):(1-2*.35+2*.35*m-m*m)/((1-.35)*(1-.35)));i.push(s*g.x,g.y+_+x,g.zc-g.chord*m)}for(let f=n-1;f>=0;f--){const m=f/(n-1),x=5*g.thick*(.2969*Math.sqrt(m)-.126*m-.3516*m*m+.2843*m*m*m-.1015*m*m*m*m),_=.025*(m<.35?(2*.35*m-m*m)/(.35*.35):(1-2*.35+2*.35*m-m*m)/((1-.35)*(1-.35)));i.push(s*g.x,g.y+_-x,g.zc-g.chord*m)}o.push(v)}const l=n*2;for(let g=0;g<t.length-1;g++)for(let v=0;v<l;v++){const f=o[g]+v,m=o[g]+(v+1)%l,x=o[g+1]+v,_=o[g+1]+(v+1)%l;s>0?r.push(f,x,m,m,x,_):r.push(f,m,x,m,_,x)}const h=t[t.length-1],u=i.length/3;i.push(s*h.x,h.y,h.zc-h.chord*.5);const d=o[t.length-1];for(let g=0;g<l;g++){const v=d+g,f=d+(g+1)%l;s>0?r.push(u,v,f):r.push(u,f,v)}const p=new Me;return p.setAttribute("position",new se(i,3)),p.setIndex(r),p.computeVertexNormals(),new ft(p,e)}function ia(s,t,e,n=!1){const i=new Qh(s.map(r=>new L(...r)),n);return new ft(new Mc(i,Math.max(6,s.length*3),t,5,n),e)}function j_(){const s=new pe,t=Ee(7306600,.55,.22),e=Ee(7306600,.5,.2,!1);e.emissive=new Dt(1054223);const n=Ee(4871238,.66,.26),i=Ee(2304044,.55,.6),r=Ee(1119514,.85,.3),o=Ee(9080696,.6,.3),a=Ee(14251050,.5,.3),c=new zt({color:1451054,roughness:.12,metalness:.9,flatShading:!0,emissive:1784402,emissiveIntensity:.5}),h=Ai([[4.15,.05,.02,-.18],[3.95,.2,.08,-.26],[3.65,.34,.18,-.32],[3.3,.43,.3,-.36],[2.8,.52,.44,-.38],[2.1,.58,.55,-.4],[1.3,.6,.6,-.44],[.4,.68,.64,-.52],[-.6,.68,.68,-.52],[-1.6,.6,.64,-.42],[-2.3,.42,.56,-.2],[-2.8,.3,.5,-.06]],e,{seg:18,n:2.6});s.add(h);const u=Ai([[2.9,.2,-.3,-.44],[1,.36,-.4,-.6],[-1.2,.34,-.42,-.62],[-2,.2,-.26,-.4]],n,{seg:12,n:2.4});s.add(u);for(const k of[-1,1]){for(const tt of[1.7,.9,-.1,-1.1]){const lt=te(.02,.5,.025,r,k*(tt>.3?.62:.68),.05,tt);lt.scale.y=tt>1?.8:1,s.add(lt)}const Q=te(.02,.05,2.2,r,k*.69,.18,-.4);s.add(Q)}for(const k of[-1,1]){const Q=te(.26,.5,2.1,n,k*.72,-.12,-.75);s.add(Q,Wn(Q,658704,.35));const tt=te(.05,.34,1.1,i,k*.86,-.1,-.6);s.add(tt)}const d=new pe;d.position.set(0,-.3,3.72);const p=Ht(.26,.28,.34,12,i);p.rotation.z=Math.PI/2,d.add(p);for(const k of[.11,-.11]){const Q=Ht(.12,.12,.06,10,r);Q.rotation.z=Math.PI/2,Q.position.set((k>0,.2),0,k),Q.position.x=.19,Q.rotation.set(0,0,Math.PI/2),d.add(Q)}s.add(d);const g=[[3.35,.27,.4,.28],[2.95,.4,.68,.4],[2.5,.45,.78,.5],[2.15,.43,.72,.53],[1.8,.47,.98,.56],[1.2,.5,1.04,.6],[.6,.42,.82,.62],[.2,.3,.68,.62]],v=Ai(g,c,{seg:14,n:2.2});s.add(v);const f=r;for(const[k,Q,tt,lt]of g.slice(1,7)){const At=(tt+lt)/2,ot=(tt-lt)/2,yt=[];for(let Ot=0;Ot<=8;Ot++){const Bt=Math.PI*(Ot/8);yt.push([Math.cos(Bt)*(Q+.012),At+Math.sin(Bt)*(ot+.012),k])}s.add(ia(yt,.022,f))}s.add(ia(g.map(([k,Q,tt,lt])=>[0,tt+.012,k]),.026,f));for(const k of[-1,1])s.add(ia(g.slice(1).map(([Q,tt,lt,At])=>[k*tt*.8,(lt+At)/2+(lt-At)*.3,Q]),.018,f));for(const k of[-1,1]){const Q=te(.34,.05,.5,c,k*.26,.06,2.95);Q.rotation.x=.5,s.add(Q)}for(const k of[-1,1]){const Q=Ai([[.55,.14,.92,.7],[.3,.26,1.02,.56],[-.5,.3,1.06,.52],[-1.3,.27,1.02,.56],[-1.85,.18,.96,.7]],e,{seg:14,n:2.3,xOff:k*.42});s.add(Q);const tt=Ht(.24,.24,.1,12,r,k*.42,.8,.44);tt.rotation.x=Math.PI/2,s.add(tt);const lt=new ft(new Ci(.24,.04,6,14),i);lt.position.set(k*.42,.8,.46),s.add(lt);const At=Ht(.19,.22,.62,10,i,k*.42,.86,-1.5);At.rotation.x=Math.PI/2-.16,s.add(At);const ot=new ft(new Ci(.2,.035,6,12),r);ot.position.set(k*.42,.92,-1.8),ot.rotation.x=.16,s.add(ot)}const m=te(.42,.34,2.2,n,0,.92,-.5);s.add(m,Wn(m,658704,.35));const x=Ht(.16,.18,.34,10,i,0,1.16,-.1);s.add(x);const _=.62,M=3.05,R=[],b={1:[],"-1":[]},w=[],T=[],N=[],y={1:[],"-1":[]},S={1:[],"-1":[]};for(const k of[-1,1]){const Q=K_(k,[{x:_,chord:1.62,thick:.09,zc:.1,y:.03},{x:1.3,chord:1.5,thick:.075,zc:.09,y:-.01},{x:2.1,chord:1.32,thick:.06,zc:.08,y:-.06},{x:2.7,chord:1.12,thick:.05,zc:.07,y:-.1},{x:M,chord:.94,thick:.04,zc:.06,y:-.12}],t);s.add(Q);for(const[Vt,H,_t]of[[1.5,-.42,.02],[2.5,-.3,.02]]){const J=te(_t,.02,.7,n,k*Vt,0-Vt*.045,H);s.add(J)}const tt=te(.12,.2,.8,n,k*(M-.02),.02,.2);tt.rotation.z=k*.06,s.add(tt);const lt=new ft(new Ge(.075,8,6),new ge({color:k<0?16722458:2293594,toneMapped:!1}));lt.position.set(k*(M+.02),.02,.55),s.add(lt);for(const Vt of[-.04,-.3])N.push(new L(k*3.2,Vt,.25)),S[k].push({local:new L(k*3.2,Vt,1.4)});const At=k*1.45,ot=k*2.5;for(const[Vt,H]of[[At,"pod"],[ot,"rail"]]){const _t=te(.16,.3,.62,n,Vt,-.2,.18);s.add(_t,Wn(_t,658704,.3)),R.push({kind:H,side:k,position:new L(Vt,-.38,.2)})}const yt=Ht(.29,.29,1.5,16,n,At,-.44,.3);yt.rotation.x=Math.PI/2,s.add(yt,Wn(yt,658704,.4));const Ot=Ht(.22,.29,.16,16,n,At,-.44,1.11);Ot.rotation.x=-Math.PI/2,s.add(Ot);const Bt=Ht(.205,.205,.03,16,r,At,-.44,1.02);Bt.rotation.x=Math.PI/2,s.add(Bt);const Et=Ht(.24,.27,.1,16,i,At,-.44,-.48);Et.rotation.x=Math.PI/2,s.add(Et);const Qt=[];for(let Vt=0;Vt<2;Vt++){const H=Vt===0?.085:.175,_t=Vt===0?1:6;for(let J=0;J<_t;J++){const st=J/_t*bi;Qt.push([Math.cos(st)*H,Math.sin(st)*H])}}for(const[Vt,H]of Qt){const _t=Ht(.052,.052,.05,8,i,At+Vt,-.44+H,1.04);_t.rotation.x=Math.PI/2;const J=Ht(.042,.042,.12,8,r,At+Vt,-.44+H,1.05);J.rotation.x=Math.PI/2,s.add(_t,J),w.push(new L(At+Vt,-.44+H,1.12)),b[k].push({local:new L(At+Vt,-.44+H,1.26)})}const jt=te(.1,.1,1.1,i,ot,-.36,.3);s.add(jt);for(const Vt of[.72,.12])T.push(new L(ot,-.5,Vt)),y[k].push({local:new L(ot,-.5,Vt+.9)})}const U=new pe;U.position.set(0,-.62,1.55);const P=te(.46,.24,.5,i,0,0,0);U.add(P,Wn(P,658704,.4));for(const k of[-1,1]){const Q=te(.08,.3,.42,n,k*.24,-.1,.02);U.add(Q)}const z=new pe;z.position.set(0,-.12,.1);const F=te(.3,.26,.62,i,0,0,.12);z.add(F,Wn(F,658704,.35));const B=Ht(.1,.11,.5,10,i,0,0,.52);B.rotation.x=Math.PI/2,z.add(B);const A=Ht(.045,.05,1.15,8,r,0,0,1.25);A.rotation.x=Math.PI/2,z.add(A);const O=Ht(.07,.07,.14,8,i,0,0,1.85);O.rotation.x=Math.PI/2,z.add(O),U.add(z),s.add(U);const Y=new L(0,-.74,3.55),q=Ai([[-2.6,.3,.52,-.04],[-3.4,.25,.5,0],[-4.4,.2,.44,.04],[-5.4,.15,.4,.08],[-6.2,.1,.36,.1]],e,{seg:12,n:2.4});s.add(q);for(const k of[-3.2,-4.1,-5]){const Q=(-k-2.6)/3.6,tt=new ft(new Ci(.3-Q*.16,.012,4,14),r);tt.position.set(0,.24-Q*.04,k),s.add(tt)}const j=Ja([[-6.4,.2],[-6.55,1.55],[-6.9,1.6],[-6.95,.2]],.14,t);s.add(j,Wn(j));const at=te(2.5,.09,.6,t,0,.36,-5.75);s.add(at,Wn(at,658704,.4));const et=new pe;et.position.set(.24,1.16,-6.72);const V=Ht(.1,.1,.16,10,i);V.rotation.z=Math.PI/2,et.add(V);for(let k=0;k<4;k++){const Q=new pe;Q.rotation.x=k/4*bi;const tt=te(.035,1.32,.11,r,0,.68,0);tt.rotation.y=.22,Q.add(tt),et.add(Q)}s.add(et);const K=new pe;K.position.set(0,1.36,-.1),K.add(Ht(.13,.15,.62,12,i,0,-.28,0)),K.add(Ht(.19,.21,.1,14,n,0,-.02,0));const ct=Ht(.3,.3,.05,18,n,0,-.17,0),ut=Ht(.285,.285,.055,18,i,0,-.105,0);K.add(ct,ut);for(let k=0;k<3;k++){const Q=k/3*bi+.4,tt=Ht(.026,.026,.34,8,i,Math.cos(Q)*.24,-.36,Math.sin(Q)*.24);tt.rotation.z=Math.cos(Q)*.12,tt.rotation.x=-Math.sin(Q)*.12,K.add(tt)}const It=Ht(.26,.31,.26,14,i,0,.07,0);K.add(It,Wn(It,658704,.4)),K.add(Ht(.11,.15,.13,12,n,0,.26,0)),K.add(Ht(.05,.09,.08,10,i,0,.36,0));const Rt=new zt({color:2106923,roughness:.52,metalness:.34,flatShading:!1,transparent:!0,opacity:1}),Gt=new zt({color:7831690,roughness:.35,metalness:.75,flatShading:!1,transparent:!0,opacity:1}),qt=[],it=q_();for(let k=0;k<4;k++){const Q=new pe;Q.rotation.y=k/4*bi,Q.add(te(.15,.13,.42,i,0,.07,.42)),Q.add(te(.21,.19,.24,i,0,.07,.72)),Q.add(te(.14,.12,.3,n,0,.07,.95)),Q.add(te(.1,.07,.09,n,-.2,.07,.78));const tt=Ht(.016,.016,.36,6,i,-.24,-.03,.8);tt.rotation.x=.1,Q.add(tt);const lt=Ht(.035,.035,.34,8,n,.16,.07,.44);lt.rotation.x=Math.PI/2,Q.add(lt);const At=Ht(.03,.03,.26,8,i,0,.07,.78);At.rotation.z=Math.PI/2,Q.add(At);const ot=new ft(it,Rt),yt=new ft(new ne(.075,.028,3.05),Gt);yt.position.set(-.235,.115,2.42),ot.add(yt),Q.add(ot),qt.push(ot),K.add(Q)}s.add(K);const I=new ft(new Ci(4.34,.022,4,72),new ge({color:10465476,transparent:!0,opacity:0,depthWrite:!1,blending:Mn,toneMapped:!1}));I.rotation.x=Math.PI/2,I.position.set(0,1.52,-.1),s.add(I);const dt=new pe;dt.position.set(0,1.46,-.1),s.add(dt);for(const k of[-1,1]){const Q=Ht(.05,.05,.72,8,i,k*.66,-.85,.55);Q.rotation.z=k*.14,s.add(Q);const tt=Ht(.26,.26,.14,12,r,k*.74,-1.16,.55);tt.rotation.z=Math.PI/2,s.add(tt);const lt=Ht(.1,.1,.16,8,i,k*.74,-1.16,.55);lt.rotation.z=Math.PI/2,s.add(lt)}const gt=Ht(.045,.045,.42,8,i,0,-.28,-5.35);s.add(gt);const ht=Ht(.14,.14,.1,10,r,0,-.5,-5.35);ht.rotation.z=Math.PI/2,s.add(ht);const mt=Ht(.02,.02,.5,6,i,.32,.1,3.5);mt.rotation.x=Math.PI/2,s.add(mt);const Ct=te(.03,.34,.16,i,0,-.62,-2.6);s.add(Ct);for(const k of[-1,1]){const Q=te(.18,.16,.3,n,k*.5,-.4,-1.9);s.add(Q)}const vt=new ft(new Rn(.2,12),new ge({color:16738858,transparent:!0,opacity:.55,toneMapped:!1,blending:Mn,depthWrite:!1}));vt.position.set(0,.9,-1.86),vt.rotation.y=Math.PI,s.add(vt);const D=k=>{const Q=[],tt=Math.max(k[1].length,k[-1].length);for(let lt=0;lt<tt;lt++)k[-1][lt]&&Q.push(k[-1][lt]),k[1][lt]&&Q.push(k[1][lt]);return Q.reverse()},E=na(s,D(b),()=>{const k=new pe,Q=Ht(.036,.036,.2,6,o);Q.rotation.x=Math.PI/2;const tt=Ht(.002,.036,.09,6,a,0,0,.145);return tt.rotation.x=Math.PI/2,k.add(Q,tt),k}),X=na(s,D(y),()=>{const k=new pe,Q=Ht(.075,.075,1.15,10,Ee(4870208,.7,.25));Q.rotation.x=Math.PI/2;const tt=Ht(.005,.075,.22,10,Ee(5922888,.6,.3),0,0,.68);tt.rotation.x=-Math.PI/2;const lt=Ht(.04,.04,.06,8,r,0,0,.8);lt.rotation.x=Math.PI/2,k.add(Q,tt,lt);for(let At=0;At<4;At++){const ot=te(.02,.16,.16,i,0,0,-.5);ot.rotation.z=At/4*bi,k.add(ot)}return k}),nt=na(s,D(S),()=>{const k=new pe,Q=Ht(.055,.055,1.9,8,Ee(13619912,.5,.3));Q.rotation.x=Math.PI/2;const tt=Ht(.004,.055,.3,8,Ee(12730667,.5,.3),0,0,1.05);tt.rotation.x=Math.PI/2,k.add(Q,tt);for(let lt=0;lt<4;lt++){const At=te(.015,.2,.2,i,0,0,-.8);At.rotation.z=lt/4*bi+Math.PI/4,k.add(At)}return k});An(K,{keep:[...qt,I]}),An(et),An(U,{keep:[z]}),An(z);const rt=s.children.filter(k=>k.isInstancedMesh);return An(s,{keep:[K,et,U,dt,vt,...rt],rough:.55,metal:.25}),{root:s,rotor:K,rotorBlades:qt,rotorTipRing:I,rotorDisc:dt,tailRotor:et,turret:U,turretBarrel:z,exhaustGlow:vt,muzzle:Y,hardpoints:R,rocketRounds:E,missileRounds:X,aamRounds:nt}}const Dr=Math.PI/180;class $_{constructor(t){this.scene=t,this.group=new pe,this.group.rotation.order="YXZ",t.add(this.group),this.state={x:Yt.start.x,y:Yt.start.y,z:Yt.start.z,heading:Yt.startHeading*Dr,speed:Yt.cruiseSpeed,vy:0,yawRate:0,roll:0,pitch:0,hull:Yt.hull,fuel:Yt.fuel,alive:!0,outsideAO:!1,altitude:Yt.start.y,onGround:!0},this.assist=!0,this.shake=0,this.rotorSpin=0,this._tmp=new L,this._build()}_build(){const t=this.group,e=j_();t.add(e.root),this.model=e.root,this.rotor=e.rotor,this.rotorBlades=e.rotorBlades||[],this.rotorTipRing=e.rotorTipRing||null,this.tailRotor=e.tailRotor,this.turret=e.turret,this.turretBarrel=e.turretBarrel,this.exhaust=e.exhaustGlow,this.muzzleLocal=e.muzzle,this.hardpoints=e.hardpoints,this.rocketRounds=e.rocketRounds,this.missileRounds=e.missileRounds,this.aamRounds=e.aamRounds;const n=(()=>{const o=document.createElement("canvas");o.width=o.height=128;const a=o.getContext("2d"),c=a.createRadialGradient(64,64,6,64,64,64);return c.addColorStop(0,"rgba(200,215,235,0.30)"),c.addColorStop(.6,"rgba(160,180,210,0.10)"),c.addColorStop(1,"rgba(120,140,170,0)"),a.fillStyle=c,a.fillRect(0,0,128,128),new Pi(o)})();this.rotorDisc=new ft(new Rn(4.35,32),new ge({map:n,transparent:!0,opacity:.5,depthWrite:!1,blending:Mn,side:Fe,toneMapped:!1})),this.rotorDisc.rotation.x=-Math.PI/2,this.rotorDisc.position.y=.12,e.rotorDisc.add(this.rotorDisc);const i=new Cn(9,60,12,1,!0);i.translate(0,-30,0);const r=new ft(i,new ge({color:12571903,transparent:!0,opacity:.05,blending:Mn,depthWrite:!1,side:Fe,toneMapped:!1}));r.position.set(0,-.9,2.6),r.rotation.x=.5,r.visible=!1,t.add(r);{const o=document.createElement("canvas");o.width=o.height=64;const a=o.getContext("2d"),c=a.createRadialGradient(32,32,2,32,32,31);c.addColorStop(0,"rgba(0,0,0,0.45)"),c.addColorStop(.55,"rgba(0,0,0,0.22)"),c.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=c,a.fillRect(0,0,64,64);const l=new Pi(o),h=new ge({map:l,transparent:!0,depthWrite:!1,opacity:.6}),u=new ft(new He(11,13),h);u.rotation.x=-Math.PI/2,u.position.y=-1.28,u.renderOrder=1,t.add(u),this.contactShadow=u}this._loadAirframe(),this.strobe=new ft(new Ge(.09,6,5),new ge({color:16777215,toneMapped:!1})),this.strobe.position.set(0,1.66,-6.55),t.add(this.strobe)}forward(t){const e=this.state;return(t||new L).set(Math.sin(e.heading),0,Math.cos(e.heading))}muzzleWorld(t){const e=t||new L;return e.copy(this.muzzleLocal),this.group.localToWorld(e),e}applyDamage(t){if(!this.state.alive)return 0;const e=this.state.hull;return this.state.hull=Math.max(0,this.state.hull-t),this.shake=Math.min(1.4,this.shake+t*.045),this.state.hull<=0&&(this.state.alive=!1),e-this.state.hull}_loadAirframe(){const t=(()=>{const n=document.createElement("canvas");n.width=32,n.height=16;const i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,16);r.addColorStop(0,"#3f7ac0"),r.addColorStop(.42,"#bcd6ee"),r.addColorStop(.52,"#e8d5b0"),r.addColorStop(1,"#c9a878"),i.fillStyle=r,i.fillRect(0,0,32,16);const o=new Pi(n);return o.mapping=Gr,o.colorSpace=Ae,o})(),e=new URL("models/ah-chopper.glb",document.baseURI).href;new du().load(e,n=>{const i=n.scene;i.scale.setScalar(1.5),i.rotation.y=Math.PI,i.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0,l.material&&(l.material.side=Pn,l.material.color.setRGB(1.98,1.86,1.58),l.material.envMap=t,l.material.envMapIntensity=2.1,l.material.needsUpdate=!0))});const r=i.getObjectByName("rotor_main"),o=i.getObjectByName("rotor_tail");if(!r||!o){console.warn("airframe: rotor nodes missing");return}const a=new Rn(3.6,40);a.rotateX(-Math.PI/2);const c=new ft(a,new ge({color:10465472,transparent:!0,opacity:.02,depthWrite:!1,side:Fe,toneMapped:!1}));c.position.y=.22,r.add(c),this.group.add(i),this.model&&(this.model.visible=!1),this.model=i,this.rotor=r,this.tailRotor=o,this.rotorBlades=[],this.rotorTipRing=null,this.rotorDisc=c,this.airframeReady=!0},void 0,n=>{console.warn("airframe load failed",n&&n.message)})}update(t,e,n){const i=this.state;if(!i.alive){const N=(n?n.groundHeight(i.x,i.z):0)+.3;i.y=Math.max(N,i.y-26*t),i.heading+=1.4*t,this.group.position.set(i.x,i.y,i.z),this.group.rotation.z=Math.min(1.5,this.group.rotation.z+t);return}const r=e.yaw||0,o=e.climb||0,c=r*Yt.maxYawRate-i.yawRate,l=Yt.yawAccel*t;i.yawRate+=Math.max(-l,Math.min(l,c)),i.heading+=i.yawRate*Dr*t;const u=(n?n.groundHeight(i.x,i.z):0)+Yt.groundClearance,d=Math.abs(r)>.05||Math.abs(o)>.05;i.idleTime=d||i.onGround?0:(i.idleTime||0)+t;const p=!i.onGround&&i.idleTime>Yt.hoverGrace,g=i.onGround||p?0:Math.max(Yt.minSpeed,Math.min(Yt.maxSpeed,Yt.cruiseSpeed-o*7));i.speed+=Math.max(-9*t,Math.min(Yt.accel*t,g-i.speed)),i.speed<.05&&(i.speed=0);const v=i.onGround?0:o*Yt.maxClimb;i.vy+=Math.max(-55*t,Math.min(Yt.climbAccel*t,v-i.vy)),i.y>=Yt.maxAltitude&&i.vy>0&&(i.vy=0);const f=-r*Yt.bankAngle,m=-((i.speed-Yt.cruiseSpeed)/(Yt.maxSpeed-Yt.cruiseSpeed))*Yt.pitchAngle+i.vy/Yt.maxClimb*-4,x=1-Math.exp(-6*t);this.assist&&Math.abs(r)<.08?i.roll+=(0-i.roll)*Math.min(1,Yt.assistLevelRate/90*t):i.roll+=(f-i.roll)*x,i.pitch+=(m-i.pitch)*x;const _=this.forward(this._tmp);i.x+=_.x*i.speed*t,i.z+=_.z*i.speed*t,i.y+=i.vy*t,i.onGround?o>.05?(i.onGround=!1,i.vy=Math.max(i.vy,Yt.liftOffVy),i.y=u+.02):(i.y=u,i.vy=0,i.speed=0):i.y<=u&&i.vy<=0&&(i.y=u,i.vy=0,i.speed=0,i.speed===0&&(i.onGround=!0)),i.y=Math.min(Yt.maxAltitude,i.y),i.onGround&&(i.pitch=0,i.roll=0);const M=mu.size/2-40;i.outsideAO=!1,(i.x>M||i.x<-M||i.z>M||i.z<-M)&&(i.outsideAO=!0,i.x=Math.max(-M,Math.min(M,i.x)),i.z=Math.max(-M,Math.min(M,i.z)));const R=n?n.collideSphere(new L(i.x,i.y,i.z),6.5):null;R&&(i.x+=R.x*1.05,i.z+=R.z*1.05,this.applyDamage(4*t*10),i.speed*=.94),i.altitude=i.y,this.group.position.set(i.x,i.y,i.z),this.group.rotation.set(i.pitch*Dr,i.heading,i.roll*Dr);const b=18+i.speed*.25;this.rotorSpin+=t*b,this.rotor.rotation.y=this.rotorSpin,this.tailRotor.rotation.x=this.rotorSpin*1.8;const w=Math.max(0,Math.min(1,(b-12)/22));for(const N of this.rotorBlades){const y=1-.45*w;N.material.opacity=y;for(const S of N.children)S.material&&(S.material.opacity=y)}this.rotorTipRing&&(this.rotorTipRing.material.opacity=.08+.2*w);const T=typeof document<"u"&&document.body.classList.contains("thermal");this.rotorDisc.material.opacity=T?.2+.28*w:.015+.05*w,this.exhaust.material.opacity=.45+Math.sin(this.rotorSpin*3)*.12,this.strobe.visible=Math.sin(this.rotorSpin*4)>.9,this.shake=Math.max(0,this.shake-en.shakeDecay*t)}aimTurret(t){if(!t)return;const e=this.group.worldToLocal(t.clone()),n=e.x;if(!this.turret||!this.turretBarrel)return;const i=e.y-this.turret.position.y,r=e.z-this.turret.position.z,o=Math.atan2(n,r),a=-Math.atan2(i,Math.hypot(n,r));this.turret.rotation.y=Math.max(-1.1,Math.min(1.1,o)),this.turretBarrel.rotation.x=Math.max(-.9,Math.min(.5,a))}}class Z_{constructor(t){this.camera=t,this.pos=new L,this.look=new L,this.initialised=!1,this.orbitAngle=0,this.mode="chase",this._v=new L,this._v2=new L}update(t,e,n,i,r){const o=this.camera,a=e.state,c=this._v2;if(this.mode==="orbit"&&r)this.orbitAngle+=t*.22,c.set(r.x+Math.cos(this.orbitAngle)*en.orbitRadius,Math.max(70,r.y+en.orbitHeight),r.z+Math.sin(this.orbitAngle)*en.orbitRadius),this.look.lerp(r,1-Math.exp(-4*t));else{const l=a.heading,h=en.distance;c.set(a.x-Math.sin(l)*h,a.y+en.height,a.z-Math.cos(l)*h),c.y=Math.max(c.y,12),this.look.lerp(this._v.set(a.x+Math.sin(l)*en.lookAhead,a.y+en.lookUp,a.z+Math.cos(l)*en.lookAhead),1-Math.exp(-6*t))}if(this.initialised||(this.pos.copy(c),this.look.copy(c),this.initialised=!0),this.pos.lerp(c,1-Math.exp(-7.5*t)),o.position.copy(this.pos),i>.001){const l=performance.now()*.001;o.position.x+=Math.sin(l*47)*i*.55,o.position.y+=Math.sin(l*61+1.3)*i*.45,o.position.z+=Math.sin(l*53+2.1)*i*.35}o.lookAt(this.look),n&&o.lookAt(this.look)}setMode(t){this.mode=t,t==="orbit"&&(this.orbitAngle=Math.random()*Math.PI*2)}}const os=new L,ai=new L,sa=new L;function lh(s,t,e,n){os.subVectors(e,s);const i=os.dot(t);if(i<0)return-1;const r=os.lengthSq()-i*i,o=n*n;if(r>o)return-1;const a=Math.sqrt(o-r);return i-a}const on={count:10,speed:330,turnRate:5.2,damage:150,splash:12,cooldown:1.1,range:900,cone:.85};class J_{constructor({scene:t,fx:e,world:n,heli:i,camera:r,audio:o}){this.scene=t,this.fx=e,this.world=n,this.heli=i,this.camera=r,this.audio=o,this.gunHeat=0,this.overheated=!1,this.gunCooldown=0,this.ammo=Pe.ammo,this.rockets=bn.count,this.missiles=En.count,this.flares=Us.count,this.aam=on.count,this.aamCooldown=0,this.shotsFired=0,this.selected="rockets",this.rocketCooldown=0,this.rocketSalvoLeft=0,this.rocketSalvoTimer=0,this.missileCooldown=0,this.flareCooldown=0,this.laseProgress=0,this.lockTarget=null,this.projectiles=[],this.activeFlares=[],this.onEvent=()=>{},this.onHitFeedback=()=>{},this.shotsThisFrame=0,this.hitsThisFrame=0,this.tracerFrom=new L,this.buildProjectileMeshes()}buildProjectileMeshes(){const t=new ye(.13,.13,1.5,6);t.rotateX(Math.PI/2);const e=new ge({color:16756838,toneMapped:!1}),n=new ye(.16,.2,2.4,8);n.rotateX(Math.PI/2);const i=new zt({color:2764600,roughness:.6,metalness:.5,emissive:3346688,emissiveIntensity:1});this.rocketGeo=t,this.rocketMat=e,this.missileGeo=n,this.missileMat=i}reset(){this.gunHeat=0,this.overheated=!1,this.ammo=Pe.ammo,this.rockets=bn.count,this.missiles=En.count,this.flares=Us.count,this.aam=on.count,this.aamCooldown=0,this.selected="rockets",this.laseProgress=0;for(const t of this.projectiles)this.scene.remove(t.mesh);this.projectiles.length=0,this.activeFlares.length=0}syncRacks(){const t=this.heli;if(t.rocketRounds)for(let e=0;e<t.rocketRounds.length;e++)t.rocketRounds[e].setVisible(e<this.rockets);if(t.aamRounds)for(let e=0;e<t.aamRounds.length;e++)t.aamRounds[e].setVisible(e<this.aam);if(t.missileRounds)for(let e=0;e<t.missileRounds.length;e++)t.missileRounds[e].setVisible(e<this.missiles)}get gunReady(){return!this.overheated&&this.gunCooldown<=0&&this.ammo>0}aimRay(t){const e=this.camera,n=new L().setFromMatrixPosition(e.matrixWorld),i=new L(t.x,t.y,.5).unproject(e).sub(n).normalize();return{origin:n,dir:i}}resolveAimPoint(t){const{origin:e,dir:n}=this.aimRay(t),i=this.world.raycast(e,n,1200),r=i?i.distance:700;return e.clone().addScaledVector(n,r)}fireGun(t,e,n,i){if(this.gunCooldown-=t,!this.gunReady)return;const r=1/Pe.rate;let o=0;for(;this.gunCooldown<=0&&this.ammo>0&&!this.overheated&&o<6;)this.gunCooldown+=r,this.shootOne(e,n,i),this.ammo-=1,this.shotsFired+=1,o+=1,this.gunHeat=Math.min(Pe.overheatLock,this.gunHeat+Pe.heatPerShot),this.gunHeat>=Pe.overheatLock&&(this.overheated=!0,this.audio?.overheat());this.gunCooldown<-r*3&&(this.gunCooldown=-r*3)}shootOne(t,e,n){const i=this.heli.muzzleWorld(this.tracerFrom),r=this.resolveAimPoint(t);if(this.lockTarget&&this.lockTarget.alive){const u=this.lockTarget.lockPoint(sa);r.lerp(u,.9)}const o=os.subVectors(r,i).normalize().clone();o.x+=(Math.random()-.5)*Pe.spread*2,o.y+=(Math.random()-.5)*Pe.spread*2,o.z+=(Math.random()-.5)*Pe.spread*2,o.normalize();let a=null,c=Pe.range;for(const u of e){if(!u.alive)continue;const d=lh(i,o,u.lockPoint(ai),u.radius);d>=0&&d<c&&(c=d,a=u)}const l=this.world.raycast(i,o,a?Math.min(c,Pe.range):Pe.range);let h;if(a){h=i.clone().addScaledVector(o,c);const u=a.damage(Pe.damage,h,"gun");this.fx.impact(h,o.clone().negate(),.7),this.fx.playerTracers.fire(i,h,{color:16769184,life:.06,width:1}),this.onEvent({type:"shotHit",weapon:"gun",target:a,damage:Pe.damage,killed:u.killed}),this.onHitFeedback(a,u),u.killed&&a.destroy("gun",n)}else l?(h=l.point,this.fx.impact(h,l.normal,.8),this.world.damage(h,3.4,.35),this.fx.playerTracers.fire(i,h,{color:16769184,life:.06,width:1})):(h=i.clone().addScaledVector(o,Pe.range),this.fx.playerTracers.fire(i,h,{color:16769184,life:.06,width:1}));this.fx.muzzleFlash(i,o),this.audio?.gun(),this.onEvent({type:"shotFired",weapon:"gun",rounds:1})}fireRockets(t,e,n){if(this.rockets<=0||this.rocketCooldown>0)return!1;const i=Math.min(bn.salvo,this.rockets);return this.rocketSalvoLeft=i,this.rocketSalvoTimer=0,this.rocketCooldown=bn.cooldown,this._lastAim=t.clone?t.clone():{...t},this.audio?.rocket(),!0}spawnRocket(t,e){const n=this.resolveAimPoint(t),i=this.heli.rocketRounds?.[this.rockets-1],r=this.heli.group.localToWorld(i?i.local.clone():new L(2.4,-.5,1.4)),o=new L().subVectors(n,r).normalize();o.x+=(Math.random()-.5)*.05,o.y+=(Math.random()-.5)*.05;const a=new ft(this.rocketGeo,this.rocketMat);a.position.copy(r),a.lookAt(r.clone().add(o)),this.scene.add(a),this.projectiles.push({kind:"rocket",mesh:a,pos:r.clone(),vel:o.multiplyScalar(bn.speed),life:6,damage:bn.damage,splash:bn.splash}),this.rockets-=1,this.fx.muzzleFlash(r,o.clone()),this.onEvent({type:"shotFired",weapon:"rocket",rounds:1})}fireMissile(t,e){if(this.missiles<=0||this.missileCooldown>0||!t||!t.alive||this.laseProgress<1)return!1;const n=this.heli.missileRounds?.[this.missiles-1],i=this.heli.group.localToWorld(n?n.local.clone():new L(2.4,-.4,.4)),r=new L(0,0,1).applyQuaternion(this.heli.group.quaternion).normalize(),o=new ft(this.missileGeo,this.missileMat);return o.position.copy(i),this.scene.add(o),this.projectiles.push({kind:"missile",mesh:o,pos:i.clone(),vel:r.multiplyScalar(En.speed*.4),life:9,damage:En.damage,splash:En.splash,target:t}),this.missiles-=1,this.missileCooldown=En.cooldown,this.laseProgress=0,this.audio?.missile(),this.onEvent({type:"shotFired",weapon:"missile",rounds:1}),!0}airTarget(t,e){const n=this.aimRay(t);let i=null,r=on.cone;for(const l of e){if(!l.alive||l.type!=="jet"&&l.type!=="drone")continue;const h=os.subVectors(l.lockPoint(ai),n.origin);if(h.length()>on.range)continue;const d=Math.acos(Math.min(1,h.normalize().dot(n.dir)));d<r&&(r=d,i=l)}if(i)return i;const o=this.heli.forward(sa),a=this.heli.group.position;let c=on.range;for(const l of e){if(!l.alive||l.type!=="jet"&&l.type!=="drone")continue;const h=os.subVectors(l.lockPoint(ai),a),u=h.length();if(u>c)continue;const d=Math.hypot(h.x,h.z)||1;(h.x*o.x+h.z*o.z)/d>Math.cos(.75)&&(c=u,i=l)}return i}fireAam(t,e){if(this.aam<=0||this.aamCooldown>0)return!1;const n=this.airTarget(t,e);if(!n)return!1;const i=this.heli.aamRounds?.[this.aam-1],r=this.heli.group.localToWorld(i?i.local.clone():new L(3.2,0,1.4)),o=new L().subVectors(n.lockPoint(new L),r).normalize(),a=new ft(this.missileGeo,this.missileMat);return a.scale.set(.6,.6,.8),a.position.copy(r),this.scene.add(a),this.projectiles.push({kind:"missile",air:!0,mesh:a,pos:r.clone(),vel:o.multiplyScalar(on.speed*.6),life:6,damage:on.damage,splash:on.splash,target:n}),this.aam-=1,this.aamCooldown=on.cooldown,this.audio?.missile(),this.onEvent({type:"shotFired",weapon:"missile",rounds:1}),!0}dropFlares(){if(this.flares<=0||this.flareCooldown>0)return!1;this.flares-=1,this.flareCooldown=Us.cooldown;const t=this.heli.group.position.clone();return t.y-=2,this.fx.flareBurst(t),this.activeFlares.push({pos:t,life:Us.duration}),this.audio?.flare(),this.onEvent({type:"flareUsed",remaining:this.flares}),!0}decoyPoint(){let t=null;for(const e of this.activeFlares)(!t||e.life>t.life)&&(t=e);return t?t.pos:null}update(t,e,n){this.gunHeat>0&&(this.gunHeat=Math.max(0,this.gunHeat-Pe.coolRate*t)),this.overheated&&this.gunHeat<=Pe.resumeHeat&&(this.overheated=!1),this.syncRacks(),this.rocketCooldown>0&&(this.rocketCooldown-=t),this.missileCooldown>0&&(this.missileCooldown-=t),this.aamCooldown>0&&(this.aamCooldown-=t),this.flareCooldown>0&&(this.flareCooldown-=t),this.rocketSalvoLeft>0&&(this.rocketSalvoTimer-=t,this.rocketSalvoTimer<=0&&(this.rocketSalvoTimer=bn.interval,this.rocketSalvoLeft-=1,this.spawnRocket(this._lastAim,n))),this.lockTarget&&this.lockTarget.alive?this.laseProgress=Math.min(1,this.laseProgress+t/En.laseTime):this.laseProgress=0;for(const i of this.activeFlares)i.life-=t;this.activeFlares=this.activeFlares.filter(i=>i.life>0);for(let i=this.projectiles.length-1;i>=0;i--){const r=this.projectiles[i];if(r.life-=t,r.kind==="missile")if(r.target&&r.target.alive){const f=r.target.lockPoint(ai).clone(),m=f.distanceTo(r.pos);r.air||(f.y=Math.max(f.y,Math.min(70,m*.35)));const x=f.sub(r.pos).normalize(),_=r.vel.clone().normalize(),M=_.angleTo(x),R=(r.air?on.turnRate:En.turnRate)*t,b=M>1e-5?Math.min(1,R/M):1;_.lerp(x,b).normalize().multiplyScalar(r.air?on.speed:En.speed),r.vel.copy(_)}else r.vel.multiplyScalar(1+t*.6);else r.vel.y-=bn.gravity*t;const o=r.pos.clone(),a=sa.copy(r.vel).multiplyScalar(t),c=o.clone().add(a);r.pos.copy(c),r.mesh.position.copy(c),r.mesh.lookAt(c.clone().add(r.vel)),r.kind==="missile"?(this.fx.fire.spawn({position:c,velocity:{x:0,y:0,z:0},color:{r:1,g:.72,b:.4},size:1.9,life:.18,drag:3}),this.fx.smoke.spawn({position:c,velocity:{x:0,y:.6,z:0},color:{r:.22,g:.21,b:.2},size:2.4,alpha:.4,life:.9,drag:1.5,grow:2.4})):this.fx.fire.spawn({position:c,velocity:{x:0,y:0,z:0},color:{r:1,g:.6,b:.28},size:1.5,life:.12,drag:4});const l=a.length(),h=l>1e-5?a.clone().normalize():ai.set(0,0,1).clone();let u=null,d=1/0;for(const f of e){if(!f.alive)continue;const m=lh(o,h,f.lockPoint(ai),f.radius+2.2);m>=0&&m<=l&&m<d&&(d=m,u=f)}if(!u&&r.kind==="missile"){let f=1/0,m=null;for(const x of e){if(!x.alive)continue;const _=c.distanceTo(x.lockPoint(ai));_<20&&_<f&&(f=_,m=x)}m&&(u=m,d=l)}const p=h.y<-1e-4?(.4-o.y)/h.y:-1,g=p>=0&&p<=l,v=!g&&!u?this.world.raycast(o,h,l):null;if(u||g||v||r.life<=0){const f=u?o.clone().addScaledVector(h,Math.max(0,d)):g?o.clone().addScaledVector(h,Math.max(0,p)):v?v.point:c;if(this.fx.explosion(f,r.kind==="missile"?1.9:1.25),this.audio?.explosion(r.kind==="missile"?.8:.5),u){const m=u.damage(r.damage,f,r.kind);this.onEvent({type:"shotHit",weapon:r.kind,target:u,damage:r.damage,killed:m.killed}),this.onHitFeedback(u,m),m.killed&&u.destroy(r.kind,n)}this.splash(f,r.splash,r.kind==="missile"?60:40,e,n,u),this.world.damage(f,r.splash*(r.kind==="missile"?.6:.45),r.kind==="missile"?2:1.3),this.scene.remove(r.mesh),this.projectiles.splice(i,1)}}}splash(t,e,n,i,r,o){for(const a of i){if(!a.alive||a===o)continue;const c=a.lockPoint(ai).distanceTo(t);if(c<e){const l=1-c/e;a.damage(n*l,t,"splash").killed&&a.destroy("splash",r)}}}}Object.assign(Ye,{jet:{name:"Interceptor",hp:100,radius:6.5,points:140,primary:!1,color:"#ff5a3b",range:520,burst:6,burstGap:.08,cooldown:2.6,damage:2.6,accuracy:.16,speed:62,orbitRadius:230,altitude:105},soldier:{name:"Infantry",hp:14,radius:1.7,points:10,primary:!1,color:"#ffb02e",range:230,burst:3,burstGap:.11,cooldown:2.2,damage:.5,accuracy:.14}});const Q_=Math.PI*2;function tv(){const s=new pe,t=Ee(6974030,.7,.25),e=Ee(4868920,.75,.25),n=Ee(1776927,.95,.1),i=Ee(3159612,.55,.6),r=Ja([[-3.5,.75],[-3.5,2],[-.5,2.15],[2.3,2.1],[3.7,1.25],[3.7,.85],[2.6,.7]],2.7,t);s.add(r);for(const v of[-1,1]){const f=te(.95,1.25,7.9,n,v*1.75,.8,0);s.add(f);const m=te(.14,.95,6.4,e,v*2.3,1.15,-.25);s.add(m);for(let M=0;M<6;M++){const R=Ht(.55,.55,.2,12,i,v*2.2,.62,-2.9+M*1.18);R.rotation.z=Math.PI/2,s.add(R)}const x=Ht(.62,.62,.22,10,i,v*2.2,.85,-3.8);x.rotation.z=Math.PI/2;const _=Ht(.55,.55,.22,10,i,v*2.2,.85,3.85);_.rotation.z=Math.PI/2,s.add(x,_),s.add(te(.7,.1,7.6,e,v*1.75,1.6,0))}s.add(te(2.2,.12,1.5,i,0,2.2,-2.5)),s.add(te(.5,.5,.4,e,1.1,1.7,-3.7));const o=new pe;o.position.set(0,2.15,-.3);const a=Ja([[-1.9,0],[-1.9,.85],[-.8,1.15],[1.2,1],[2,.65],[2,.2],[1.4,0]],2.3,t);o.add(a);const c=te(1.1,.7,.5,e,0,.55,2.05);o.add(c);const l=Ht(.13,.15,5.4,10,i,0,.55,4.7);l.rotation.x=Math.PI/2;const h=Ht(.2,.2,1.4,10,e,0,.55,2.8);h.rotation.x=Math.PI/2;const u=Ht(.2,.2,.4,8,i,0,.55,7.35);u.rotation.x=Math.PI/2,o.add(l,h,u);const d=Ht(.38,.4,.16,10,e,.6,1.2,-.5),p=Ht(.3,.3,.3,10,i,-.6,1.2,-.7),g=Ht(.04,.04,1,6,n,-.6,1.5,-.1);g.rotation.x=Math.PI/2,o.add(d,p,g);for(const v of[-1,1])o.add(te(.5,.35,.9,e,v*1.3,.35,-1.5));return s.add(o),An(s,{keep:[o]}),An(o),{root:s,turret:o,gun:l}}function ev(){const s=new pe,t=Ee(8227478,.45,.35,!1),e=Ee(4015696,.6,.4),n=new zt({color:1451054,roughness:.1,metalness:.9,emissive:1784402,emissiveIntensity:.5}),i=Ai([[8.4,.05,.05,-.05],[7.2,.35,.3,-.3],[5.4,.7,.62,-.55],[2.5,.95,.8,-.7],[-1,1,.8,-.7],[-4.2,.82,.7,-.6],[-6.6,.55,.45,-.42]],t,{seg:14,n:2.4});s.add(i);const r=Ai([[5.3,.1,.62,.55],[4.4,.42,1.15,.6],[3,.45,1.2,.7],[1.6,.3,.9,.7],[.8,.1,.78,.74]],n,{seg:10,n:2.2});s.add(r);for(const c of[-1,1]){const l=ch([[.8,1.8],[6.4,-2.6],[6.4,-3.6],[.8,-3.8]].map(([f,m])=>[c*f,-m]),.16,t);l.position.y=-.2,l.rotation.z=c*-.05,s.add(l);const h=ch([[.6,-4.6],[3.1,-7.2],[3.1,-7.9],[.6,-7.2]].map(([f,m])=>[c*f,-m]),.12,t);h.position.y=-.1,s.add(h);const u=te(.1,2.1,1.9,t,c*.85,1.35,-5.9);u.rotation.z=c*-.28,s.add(u);const d=te(.55,.8,2.2,e,c*1.05,-.2,3);s.add(d);const p=Ht(.5,.42,1.1,10,e,c*.38,0,-6.7);p.rotation.x=Math.PI/2,s.add(p);const g=Ht(.12,.12,2.6,8,Ee(13159616,.6,.3),c*4.3,-.5,-.6);g.rotation.x=Math.PI/2,s.add(g);const v=new ft(new Ge(.16,6,5),new ge({color:c<0?16722458:2293594,toneMapped:!1}));v.position.set(c*6.45,-.15,-3),s.add(v)}const o=new ft(new Cn(.42,3.4,10,1,!0),new ge({color:16747066,transparent:!0,opacity:.55,toneMapped:!1,blending:Mn,depthWrite:!1,side:Fe}));o.rotation.x=-Math.PI/2,o.position.set(0,0,-8.2),o.scale.set(1.3,1,1.3);const a=o.clone();return o.position.x=-.38,a.position.x=.38,s.add(o,a),An(s,{rough:.5,metal:.35}),{root:s,glow:[o,a]}}function nv(s=0){const t=new pe,e=Ee(5988934,.9,.05),n=Ee(4738616,.9,.05),i=Ee(13214083,.8,0),r=Ee(1382428,.7,.4);for(const h of[-1,1]){t.add(te(.22,.85,.26,n,h*.14,.43,0));const u=te(.14,.6,.16,e,h*.36,1.2,.05);u.rotation.x=-.5,u.rotation.z=h*.1,t.add(u)}t.add(te(.5,.62,.3,e,0,1.2,0)),t.add(te(.4,.4,.22,n,0,1.15,-.22));const o=new ft(new Ge(.17,8,6),i);o.position.set(0,1.68,.02);const a=new ft(new Ge(.2,8,6,0,Q_,0,Math.PI/2),r);a.position.set(0,1.72,.02),t.add(o,a);const c=te(.07,.1,.95,r,.12,1.2,.4);t.add(c);const l=new $t;return l.position.set(.12,1.2,.9),t.add(l),t.rotation.y=s,An(t,{rough:.85,metal:.1}),{root:t}}function xn(s,t=.8,e=.3,n=0,i=1){return new zt({color:s,roughness:t,metalness:e,emissive:n,emissiveIntensity:i})}function Qi(s=16722458,t=.35){return new ft(new Ge(t,8,6),new ge({color:s,toneMapped:!1}))}class iv{constructor(t,e,n,i,r,o={}){this.type=t,this.cfg=Ye[t],this.scene=r,this.group=new pe,this.group.position.set(e,i,n),r.add(this.group),this.hp=this.cfg.hp,this.maxHp=this.cfg.hp,this.alive=!0,this.burning=!1,this.radius=this.cfg.radius,this.flash=0,this.fireTimer=Math.random()*1.2,this.burstLeft=0,this.burstTimer=0,this.pendingHits=[],this.hitMeshes=[],this.turret=null,this.barrels=[],this.droneVel=new L,this.pathPhase=o.phase||0,this.patrol=o.patrol||null,this._v=new L,this.build(o)}get position(){return this.group.position}lockPoint(t){const e=t||new L;return e.copy(this.group.position),e.y+=this.radius*.9,e}build(t){const e=this.group,n=xn(2304048,.85,.25),i=xn(3818062,.55,.6);if(this.type==="aaa"){const r=new ft(new ye(3.4,4,1.6,10),n);r.position.y=.8,e.add(r);const o=new ft(new Ci(3.4,.18,6,14),i);o.rotation.x=Math.PI/2,o.position.y=1.7,e.add(o),this.turret=new pe,this.turret.position.y=1.9;const a=new ft(new ne(2.6,1.8,2.6),i);a.position.y=.9,this.turret.add(a);for(const h of[-1,1]){const u=new ft(new ye(.16,.2,5.2,8),xn(1316893,.6,.7));u.rotation.x=Math.PI/2,u.position.set(h*.62,1.25,2.6),this.turret.add(u),this.barrels.push(u)}const c=new ft(new ne(3.2,1.2,.2),i);c.position.set(0,1.3,1.35),this.turret.add(c);const l=Qi(16726554,.42);l.position.set(0,2.1,-1.1),this.turret.add(l),this.beacon=l,e.add(this.turret);for(let h=0;h<8;h++){const u=h/8*Math.PI*2,d=new ft(new ne(1.8,.7,1.1),xn(4867128,1,0));d.position.set(Math.cos(u)*4.6,.35,Math.sin(u)*4.6),d.rotation.y=-u,e.add(d)}this.searchCone=this.makeSearchCone(10470655,60,260)}else if(this.type==="apc"){const r=tv();e.add(r.root),this.turret=r.turret,this.barrels.push(r.gun);const o=Qi(16755234,.22);o.position.set(0,3.9,-2.4),e.add(o),this.beacon=o}else if(this.type==="jet"){const r=ev();e.add(r.root),this.afterburner=r.glow;const o=Qi(16722458,.2);o.position.set(0,1.4,-2),e.add(o),this.beacon=o,this.orbit=t.orbit||{cx:0,cz:0,r:this.cfg.orbitRadius,dir:1}}else if(this.type==="soldier"){const r=nv(t.facing||0);r.root.scale.setScalar(2.1),e.add(r.root),this.body=r.root}else if(this.type==="mg"){const r=new ft(new ne(3.2,.5,3.2),xn(3817286,.95,.1));r.position.y=.25,e.add(r);for(let h=0;h<4;h++){const u=new ft(new ne(1.4,.55,.8),xn(4867128,1,0));u.position.set(-1.5+h*1,.55,-1.5),e.add(u)}this.turret=new pe,this.turret.position.y=.9;const o=new ft(new ye(.12,.16,.9,6),i);o.position.y=-.4,this.turret.add(o);const a=new ft(new ne(.24,.24,2.2),xn(1382428,.7,.6));a.position.set(0,.2,1.1),this.turret.add(a);const c=new ft(new ne(.4,.6,.5),i);c.position.set(.3,.15,0),this.turret.add(c),this.barrels.push(a),e.add(this.turret);const l=Qi(16763972,.16);l.position.set(.8,.4,-1.4),e.add(l),this.beacon=l}else if(this.type==="drone"){const r=new ft(new Ge(.9,12,10),xn(2830134,.6,.5));e.add(r);const o=new ft(new Cn(.55,1.5,10),xn(7025440,.8,.2));o.rotation.x=Math.PI/2,o.position.z=1.2,e.add(o);for(let c=0;c<4;c++){const l=c/4*Math.PI*2+Math.PI/4,h=new ft(new ne(.12,.12,1.6),i);h.position.set(Math.cos(l)*.8,0,Math.sin(l)*.8),h.rotation.y=-l+Math.PI/2,e.add(h);const u=new ft(new Rn(.55,10),new ge({color:10465480,transparent:!0,opacity:.22,depthWrite:!1,side:Fe,toneMapped:!1,blending:Mn}));u.rotation.x=-Math.PI/2,u.position.set(Math.cos(l)*1.6,.15,Math.sin(l)*1.6),e.add(u)}const a=Qi(16722458,.2);a.position.set(0,.9,0),e.add(a),this.beacon=a}else if(this.type==="tank"){const r=new ft(new ye(9,9,14,14),xn(8020552,.95,.15));r.position.y=7,e.add(r);const o=new ft(new ye(9.2,9.2,.6,14),xn(9072723,.9,.2));o.position.y=14.2,e.add(o);for(let c=0;c<4;c++){const l=new ft(new ne(.5,4,.5),i),h=c/4*Math.PI*2+.4;l.position.set(Math.cos(h)*8,2,Math.sin(h)*8),e.add(l)}const a=Qi(16746496,.3);a.position.set(0,15,0),e.add(a),this.beacon=a,this.radius=9}e.traverse(r=>{r.isMesh&&r.material&&r.material.emissive&&this.hitMeshes.push(r)})}makeSearchCone(t,e,n){const i=new Cn(e,n,12,1,!0);i.translate(0,-n/2,0);const r=new ft(i,new ge({color:t,transparent:!0,opacity:.06,blending:Mn,depthWrite:!1,side:Fe,toneMapped:!1}));return r.position.y=2.4,this.group.add(r),r}damage(t,e,n){if(!this.alive)return{killed:!1,dealt:0};this.hp-=t,this.flash=.12;const i=this.hp<=0;return i&&(this.alive=!1,this.burning=!0),{killed:i,dealt:t}}update(t,e){if(!this.alive){this.updateWreck(t,e);return}const n=e.heli,i=n.state,r=this._v.set(i.x-this.group.position.x,i.y-this.group.position.y-2,i.z-this.group.position.z),o=r.length();if(this.flash>0){this.flash-=t;const c=this.flash>0;for(const l of this.hitMeshes)l.material.emissive.setHex(c?5579264:0)}if(this.beacon&&(this.beacon.visible=Math.sin(e.elapsed*5+this.pathPhase*3)>.2),this.type==="drone"){this.updateDrone(t,e,r,o);return}if(this.type==="tank")return;if(this.type==="jet"&&this.updateJet(t,e),this.type==="soldier"){const c=Math.atan2(i.x-this.group.position.x,i.z-this.group.position.z);this.group.rotation.y+=Math.atan2(Math.sin(c-this.group.rotation.y),Math.cos(c-this.group.rotation.y))*Math.min(1,t*2),this.body.rotation.z=Math.sin(e.elapsed*1.7+this.pathPhase*5)*.03}if(this.turret){const c=this.group.worldToLocal(n.group.position.clone()),l=Math.atan2(c.x,c.z);this.turret.rotation.y+=(l-this.turret.rotation.y)*Math.min(1,t*2.6),this.type==="aaa"&&this.searchCone&&(this.searchCone.rotation.z=Math.sin(e.elapsed*.7+this.pathPhase)*.4,this.searchCone.rotation.x=-.6+Math.sin(e.elapsed*.5)*.2)}if(this.type==="apc"&&this.patrol){const c=this.patrol;this.pathPhase+=t*(c.speed||4)/60;const l=(Math.sin(this.pathPhase)+1)/2;this.group.position.x=c.ax+(c.bx-c.ax)*l,this.group.position.z=c.az+(c.bz-c.az)*l,this.group.rotation.y=(c.bx>c.ax?1:-1)*Math.cos(this.pathPhase)>0?Math.PI/2:-Math.PI/2}if(!i.alive)return;const a=this.cfg;if(this.fireTimer-=t,this.burstLeft>0){this.burstTimer-=t,this.burstTimer<=0&&(this.burstTimer=a.burstGap,this.burstLeft-=1,this.shoot(e,o));return}if(this.fireTimer<=0&&o<a.range){const c=r.clone().normalize();e.world.raycast(this.group.position.clone().setY(this.group.position.y+2.4),c,o-12)?this.fireTimer=.35:(this.burstLeft=a.burst,this.burstTimer=0,this.fireTimer=a.cooldown+Math.random()*.6)}}shoot(t,e){const n=this.cfg,i=this.group.position.clone();i.y+=this.type==="mg"?1.2:this.type==="apc"?2.7:this.type==="soldier"?2.5:this.type==="jet"?0:2.6,this.type!=="mg"&&this.type!=="soldier"&&this.type!=="jet"&&(i.x+=Math.sin(this.group.rotation.y+(this.turret?this.turret.rotation.y:0))*2.5,i.z+=Math.cos(this.group.rotation.y+(this.turret?this.turret.rotation.y:0))*2.5);const r=t.heli.state,o=(1-n.accuracy)*22,a=new L(r.x+(Math.random()-.5)*o,r.y+(Math.random()-.5)*o*.7,r.z+(Math.random()-.5)*o);t.fx.enemyTracers.fire(i,a,{color:16734762,life:.09,width:1.6}),t.fx.muzzleFlash(i,new L().subVectors(a,i).normalize()),t.audio?.enemyShot(e);const c=Math.random(),l=Math.max(.25,1-e/(n.range*1.5));if(c<n.accuracy*l&&this.pendingHits.push({t:.06,amount:n.damage}),this.pendingHits.length){for(const h of this.pendingHits)h.t-=n.burstGap,h.t<=0&&t.onPlayerHit(h.amount,n.name);this.pendingHits=this.pendingHits.filter(h=>h.t>0)}}updateJet(t,e){const n=this.orbit;n.a=(n.a!=null?n.a:this.pathPhase*2)+n.dir*t*this.cfg.speed/n.r;const i=n.a;this.group.position.set(n.cx+Math.sin(i)*n.r,this.cfg.altitude+Math.sin(i*2.3)*8,n.cz+Math.cos(i)*n.r);const r=Math.cos(i)*n.dir,o=-Math.sin(i)*n.dir;if(this.group.rotation.set(0,Math.atan2(r,o),-.5*n.dir,"YXZ"),this.afterburner){const a=.85+Math.sin(e.elapsed*40+this.pathPhase)*.15;for(const c of this.afterburner)c.scale.set(1.3,a,1.3)}}updateDrone(t,e,n,i){const r=e.heli.state,o=n.normalize();this.droneVel.lerp(o.multiplyScalar(this.cfg.speed),Math.min(1,t*1.6)),this.group.position.addScaledVector(this.droneVel,t),this.group.position.y+=Math.sin(e.elapsed*3+this.pathPhase)*t*2,this.group.lookAt(r.x,r.y,r.z),this.beacon&&(this.beacon.visible=Math.sin(e.elapsed*12)>0),i<this.cfg.trigger&&(this.alive=!1,this.burning=!1,e.fx.explosion(this.group.position.clone(),1.6),e.audio?.explosion(.7),e.onPlayerHit(this.cfg.damage,"Drone"),e.emit({type:"targetDestroyed",target:this,targetType:"drone",points:0,weapon:"ram"}),this.group.visible=!1)}updateWreck(t,e){if(this.burning){if(this.type==="jet"&&this.group.position.y>.5){this._fall=(this._fall||0)+t,this.group.position.y=Math.max(0,this.group.position.y-(14+this._fall*40)*t),this.group.rotation.x+=t*.9,this.group.rotation.z+=t*2.2,e.fx.smokePlume(this.group.position.clone(),t),this.group.position.y<=0&&e.fx.explosion(this.group.position.clone().setY(2),2.6);return}this.type!=="drone"&&this.type!=="soldier"&&e.fx.smokePlume(this.group.position.clone().setY(this.group.position.y+1.5),t),this.type==="tank"&&(this.group.rotation.z+=t*.05);for(const n of this.hitMeshes)n.material.color&&n.material.color.multiplyScalar(1-t*.02)}}destroy(t,e){this.alive=!1,this.burning=!0;const n=this.group.position.clone();n.y+=this.radius*.6;const i=this.type==="tank"?3.2:this.type==="jet"?2.4:this.type==="soldier"?.45:this.type==="apc"?1.7:1.35;this.type==="soldier"&&(this.group.rotation.x=-Math.PI/2,this.group.position.y+=.3),e.fx.explosion(n,i),e.audio?.explosion(this.type==="tank"?1:this.type==="soldier"?.25:.7),this.type==="tank"&&e.splash(n,this.cfg.blastRadius,this.cfg.blast,this);for(const r of this.hitMeshes)r.material.color&&r.material.color.multiplyScalar(.35),r.material.emissive&&r.material.emissive.setHex(0);this.searchCone&&(this.searchCone.visible=!1),e.emit({type:"targetDestroyed",target:this,targetType:this.type,points:this.cfg.points,weapon:t,position:{x:n.x,y:n.y,z:n.z}})}}function hh(s,t){const e=[],n=(a,c,l,h,u)=>{const d=new iv(a,c,l,h||0,s,u||{});return e.push(d),d};n("aaa",-58,-62,1.6,{phase:.3}),n("aaa",96,40,1.6,{phase:1.4}),n("apc",0,0,0,{patrol:{ax:-130,bx:130,az:3,bz:-3,speed:5},phase:.8}),n("apc",1,150,0,{patrol:{ax:1,bx:5,az:70,bz:210,speed:4.5},phase:2.1});const i=(t.roofs||[])[3]||{x:-36,y:6.2,z:76};return n("mg",i.x+1.5,i.z+1.2,i.y,{phase:2.7}),n("drone",0,-150,70,{phase:.5}),n("tank",0,-100,0,{phase:0}),n("tank",9,-120,0,{phase:1}),[0,Math.PI].forEach((a,c)=>{n("jet",0,0,105,{phase:a+.4,orbit:{cx:0,cz:0,r:Ye.jet.orbitRadius+c*60,dir:c?-1:1,a}})}),[[-24,-30,.4],[34,18,-.6],[-62,58,1.3],[58,-64,.1]].forEach(([a,c,l],h)=>{for(let u=0;u<4;u++)n("soldier",a+u%2*5.5+Math.sin(h+u)*2,c+Math.floor(u/2)*5+Math.cos(h*3+u)*2,0,{phase:h*1.7+u,facing:l+u*.3})}),e}const Mi=new L;function sv(s){const t=Math.floor(s/60),e=Math.floor(s%60);return`${t}:${e.toString().padStart(2,"0")}`}class rv{constructor(){this.root=document.getElementById("hud"),this.el={timer:document.getElementById("hud-timer"),kills:document.getElementById("hud-kills"),prim:document.getElementById("hud-prim"),total:document.getElementById("hud-total"),hull:document.getElementById("bar-hull"),hullTxt:document.getElementById("hull-val"),fuel:document.getElementById("bar-fuel"),fuelTxt:document.getElementById("fuel-val"),heat:document.getElementById("bar-heat"),heatTxt:document.getElementById("heat-val"),ammo:document.getElementById("ammo-gun"),rockets:document.getElementById("ammo-rockets"),missiles:document.getElementById("ammo-missiles"),flares:document.getElementById("ammo-flares"),aam:document.getElementById("ammo-aam"),alt:document.getElementById("readout-alt"),spd:document.getElementById("readout-spd"),hdg:document.getElementById("readout-hdg"),reticle:document.getElementById("reticle"),lase:document.getElementById("lase-ring"),lockBox:document.getElementById("lock-box"),warn:document.getElementById("warnings"),stickBase:document.getElementById("stick-base"),stickKnob:document.getElementById("stick-knob"),minimap:document.getElementById("minimap"),mode:document.getElementById("mode-chip"),objective:document.getElementById("objective-text")},this.bars=new Map,this.barCache=new Map,this.mapCtx=this.el.minimap.getContext("2d"),this.bars_=[],this.barEls=[];for(let t=0;t<6;t++){const e=document.createElement("div");e.className="tbar",e.innerHTML="<i></i><b></b>",e.style.display="none",this.root.appendChild(e),this.barEls.push({root:e,fill:e.querySelector("i"),label:e.querySelector("b"),target:null})}this._warnCache="",this._textTick=0}setTargets(t){this.targets=t;const e=t.filter(n=>Ye[n.type]&&Ye[n.type].primary).length;this.el.total.textContent=String(e)}show(t){this.root.classList.toggle("is-hidden",!t)}setBar(t,e,n){const i=this.barCache.get(t);if(i!=null&&Math.abs(i-e)<.004)return;this.barCache.set(t,e);const r=this.el[t];r&&(r.style.transform=`scaleX(${Math.max(0,Math.min(1,e))})`,n&&(r.style.background=n))}update(t,e,n){const i=t.heli.state,r=t.weapons;if(this._textTick+=e,this.setBar("hull",i.hull/Yt.hull,i.hull<35?"linear-gradient(90deg,#ff3b30,#ff8a3b)":void 0),this.setBar("fuel",i.fuel/Yt.fuel),this.setBar("heat",r.gunHeat/Pe.overheatLock,r.overheated?"linear-gradient(90deg,#ff3b30,#ffd24a)":void 0),this._textTick>.1){this._textTick=0,this.el.timer.textContent=sv(t.missionTime),this.el.kills.textContent=String(t.kills),this.el.prim.textContent=String(Math.min(t.primariesDestroyed,t.primaryTotal)),this.el.hullTxt.textContent=`${Math.round(i.hull)}%`,this.el.fuelTxt.textContent=`${Math.round(i.fuel)}%`,this.el.heatTxt.textContent=r.overheated?"OVERHEAT":`${Math.round(r.gunHeat)}%`,this.el.ammo.textContent=String(r.ammo),this.el.rockets.textContent=String(r.rockets),this.el.missiles.textContent=String(r.missiles),this.el.flares.textContent=String(r.flares),this.el.aam.textContent=String(r.aam),this._sel!==r.selected&&(this._sel=r.selected,this.root.querySelectorAll(".ammo-row[data-w]").forEach(g=>g.classList.toggle("is-sel",g.dataset.w===r.selected))),this.el.alt.textContent=`${Math.round(i.y)} m`,this.el.spd.textContent=`${Math.round(i.speed*3.6)} km/h`;const u=(i.heading*180/Math.PI%360+360)%360;this.el.hdg.textContent=`${Math.round(u).toString().padStart(3,"0")}°`,this.el.mode.textContent=t.gunshipMode?"GUNSHIP ORBIT":t.heli.assist?"FLIGHT ASSIST":"FREE FLIGHT",this.el.objective.textContent=t.objectiveText();const d=[];r.overheated&&d.push("GUN OVERHEAT"),i.hull<35&&d.push("HULL CRITICAL"),i.fuel<18&&d.push("FUEL LOW"),i.outsideAO&&d.push("LEAVING AO"),t.missileWarning>0&&d.push("DRONE INBOUND");const p=d.join(" · ");p!==this._warnCache&&(this._warnCache=p,this.el.warn.textContent=p,this.el.warn.classList.toggle("is-on",!!p))}const o=t.input.reticlePx();let a=o.x,c=o.y;if(t.lockedTarget&&t.lockedTarget.alive){const u=this.project(t.lockedTarget.lockPoint(Mi),n);u.visible&&(a+=(u.x-a)*.55,c+=(u.y-c)*.55)}this.el.reticle.style.transform=`translate3d(${a}px, ${c}px, 0) translate(-50%, -50%)`,this.el.reticle.classList.toggle("is-locked",!!t.lockedTarget),this.el.lase.style.setProperty("--lase",`${Math.round(r.laseProgress*100)}%`),this.el.reticle.classList.toggle("is-lased",r.laseProgress>=1);const l=t.input.stick,h=typeof performance<"u"?performance.now():Date.now();if(l.active){this.stickTouchedAt=h,this.el.stickBase.style.opacity="0.95",this.el.stickBase.style.transform=`translate3d(${l.ox}px, ${l.oy}px, 0) translate(-50%, -50%)`;const u=l.x-l.ox,d=l.y-l.oy,p=Math.hypot(u,d),g=p>64?64/p:1;this.el.stickKnob.style.opacity="1",this.el.stickKnob.style.transform=`translate3d(${l.ox+u*g}px, ${l.oy+d*g}px, 0) translate(-50%, -50%)`,this.stickKnobDown=!0}else{const u=this.root.getBoundingClientRect(),d=u.width*.19,p=u.height*.76;this.el.stickBase.style.transform=`translate3d(${d}px, ${p}px, 0) translate(-50%, -50%)`,this.el.stickKnob.style.transform=`translate3d(${d}px, ${p}px, 0) translate(-50%, -50%)`;const g=this.stickTouchedAt?h-this.stickTouchedAt:1e9,v=h-(this.stickStartAt||h);let f;!this.stickTouchedAt&&v<5e3||g<1200?f=.85:f=Math.max(.3,.85-(g-1200)/900*.55),this.el.stickBase.style.opacity=String(f.toFixed(2)),this.el.stickKnob.style.opacity=String((f*.9).toFixed(2)),this.stickKnobDown=!1}this.updateTargetBars(t,n),this.drawMinimap(t)}project(t,e){return Mi.copy(t).project(e),{x:(Mi.x*.5+.5)*window.innerWidth,y:(-Mi.y*.5+.5)*window.innerHeight,visible:Mi.z<1&&Mi.z>-1}}updateTargetBars(t,e){let n=0;for(const i of this.targets){if(n>=this.barEls.length)break;if(!i.alive)continue;const r=t.lockedTarget===i;if(!r&&i.hp>=i.maxHp)continue;const o=this.project(i.lockPoint(Mi),e);if(!o.visible||o.x<-60||o.x>window.innerWidth+60||o.y<-60||o.y>window.innerHeight+60)continue;const a=this.barEls[n++];a.root.style.display="block",a.root.style.transform=`translate3d(${o.x}px, ${o.y-26}px, 0) translate(-50%, -50%)`,a.fill.style.transform=`scaleX(${Math.max(0,i.hp/i.maxHp)})`,a.label.textContent=i.cfg.name.toUpperCase(),a.root.classList.toggle("is-locked",r)}for(;n<this.barEls.length;n++)this.barEls[n].root.style.display="none"}drawMinimap(t){const e=this.mapCtx,n=this.el.minimap.width,i=n/2,r=n/(mu.size*1.05);e.clearRect(0,0,n,n),e.fillStyle="#2a2118",e.fillRect(0,0,n,n);const o=(l,h)=>[i+l*r,i+h*r];if(t.world&&t.world.plan){e.fillStyle="#5a4630";for(const l of t.world.plan.buildings){if(l.kind==="wall")continue;const[h,u]=o(l.x,l.z),d=Math.max(1.5,l.w*r),p=Math.max(1.5,l.d*r);e.fillRect(h-d/2,u-p/2,d,p)}}for(const l of this.targets){if(!l.alive)continue;const[h,u]=o(l.group.position.x,l.group.position.z);e.fillStyle=Ye[l.type]&&Ye[l.type].color||"#ff3b30",e.beginPath(),e.arc(h,u,l===t.lockedTarget?4:2.6,0,Math.PI*2),e.fill(),l===t.lockedTarget&&(e.strokeStyle="#ffd24a",e.beginPath(),e.arc(h,u,7,0,Math.PI*2),e.stroke())}const[a,c]=o(t.heli.state.x,t.heli.state.z);e.save(),e.translate(a,c),e.rotate(-t.heli.state.heading+Math.PI),e.fillStyle="#7cf0a8",e.beginPath(),e.moveTo(0,-6),e.lineTo(4.5,5),e.lineTo(0,2.5),e.lineTo(-4.5,5),e.closePath(),e.fill(),e.restore(),e.strokeStyle="rgba(140,190,220,0.35)",e.strokeRect(.5,.5,n-1,n-1)}}class ov{constructor(t){this.container=t,this.state={yaw:0,climb:0,aim:{x:0,y:0},fire:!1},this.pressed=new Set,this.held=new Set,this.stick={active:!1,id:null,ox:0,oy:0,x:0,y:0},this.aimTouch={active:!1,id:null,lastX:0,lastY:0},this.mouse={x:0,y:0,active:!1},this.keys=new Set,this.enabled=!1,this.aimLimit=.42,this.bind()}setEnabled(t){this.enabled=t,t||(this.state.yaw=0,this.state.climb=0,this.state.fire=!1,this.stick.active=!1,this.aimTouch.active=!1,this.held.clear())}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}bind(){const t=this.container,e=()=>window.innerWidth*.5;t.addEventListener("pointerdown",i=>{if(!this.enabled||i.target.closest("[data-action]"))return;if(i.pointerType==="mouse"){const c=t.getBoundingClientRect();this.state.aim.x=i.clientX-c.left-c.width/2,this.state.aim.y=i.clientY-c.top-c.height/2;return}const r=t.getBoundingClientRect(),o=i.clientX-r.left,a=i.clientY-r.top;if(o<e()){if(this.stick.active)return;this.stick.active=!0,this.stick.id=i.pointerId,this.stick.ox=o,this.stick.oy=a,this.stick.x=o,this.stick.y=a,t.setPointerCapture?.(i.pointerId)}else{if(this.aimTouch.active)return;this.aimTouch.active=!0,this.aimTouch.id=i.pointerId,this.aimTouch.lastX=i.clientX,this.aimTouch.lastY=i.clientY}}),t.addEventListener("pointermove",i=>{if(this.enabled){if(this.stick.active&&i.pointerId===this.stick.id){const r=t.getBoundingClientRect();this.stick.x=i.clientX-r.left,this.stick.y=i.clientY-r.top}else if(this.aimTouch.active&&i.pointerId===this.aimTouch.id){const r=i.clientX-this.aimTouch.lastX,o=i.clientY-this.aimTouch.lastY;this.aimTouch.lastX=i.clientX,this.aimTouch.lastY=i.clientY;const a=1.35;this.state.aim.x+=r*a,this.state.aim.y+=o*a}else if(i.pointerType==="mouse"){const r=t.getBoundingClientRect();this.mouse.x=i.clientX-r.left,this.mouse.y=i.clientY-r.top,this.mouse.active=!0,i.buttons===0&&(this.state.aim.x=this.mouse.x-r.width/2,this.state.aim.y=this.mouse.y-r.height/2)}}});const n=i=>{i.pointerId===this.stick.id&&(this.stick.active=!1,this.stick.id=null),i.pointerId===this.aimTouch.id&&(this.aimTouch.active=!1,this.aimTouch.id=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("pointerleave",n),document.querySelectorAll("[data-action]").forEach(i=>{const r=i.dataset.action,o=c=>{c.preventDefault(),this.enabled&&(i.classList.add("is-down"),this.held.add(r),this.pressed.add(r))},a=c=>{c.preventDefault(),i.classList.remove("is-down"),this.held.delete(r)};i.addEventListener("pointerdown",o),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),i.addEventListener("pointerleave",a)}),window.addEventListener("keydown",i=>{if(i.repeat)return;this.keys.add(i.code);const r={KeyQ:"orbit",KeyT:"thermal",KeyR:"rockets",KeyF:"flares",KeyE:"missiles",KeyG:"aam",Escape:"pause",KeyH:"assist",Digit1:"sel-rockets",Digit2:"sel-missiles",Digit3:"sel-aam",KeyX:"fire2",Enter:"fire2"};r[i.code]&&this.pressed.add(r[i.code]),i.code==="Space"&&(i.preventDefault(),this.held.add("fire"))}),window.addEventListener("keyup",i=>{this.keys.delete(i.code),i.code==="Space"&&this.held.delete("fire")})}update(t){const e=this.state;if(this.stick.active){const o=this.stick.x-this.stick.ox,a=this.stick.y-this.stick.oy,c=64,l=Math.hypot(o,a),h=l>c?c/l:1;e.yaw=o*h/c,e.climb=-(a*h)/c}else e.yaw*=Math.exp(-14*t),e.climb*=Math.exp(-14*t);(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e.yaw=-1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e.yaw=1),(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e.climb=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e.climb=-1);const n=window.innerHeight,i=this.aimLimit*n,r=Math.hypot(e.aim.x,e.aim.y);r>i&&(e.aim.x=e.aim.x/r*i,e.aim.y=e.aim.y/r*i),e.fire=this.held.has("fire")}reticlePx(){return{x:window.innerWidth/2+this.state.aim.x,y:window.innerHeight/2+this.state.aim.y}}aimNdc(){const t=this.reticlePx();return{x:t.x/window.innerWidth*2-1,y:-(t.y/window.innerHeight)*2+1}}}class av{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.ready=!1,this.lastGun=0,this.lastEnemy=0}init(){if(this.ready)return;const t=window.AudioContext||window.webkitAudioContext;if(t){try{this.ctx=new t}catch{return}this.master=this.ctx.createGain(),this.master.gain.value=.32,this.master.connect(this.ctx.destination),this.noiseBuf=this.makeNoise(2),this.startRotor(),this.ready=!0}}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}makeNoise(t){const e=Math.floor(this.ctx.sampleRate*t),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return n}startRotor(){const t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;const n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=120,n.Q.value=.7;const i=t.createGain();i.gain.value=.12;const r=t.createOscillator();r.type="sine",r.frequency.value=13;const o=t.createGain();o.gain.value=.09,r.connect(o).connect(i.gain),e.connect(n).connect(i).connect(this.master),e.start(),r.start(),this.rotorGain=i,this.rotorFilter=n;const a=t.createOscillator();a.type="sawtooth",a.frequency.value=92;const c=t.createBiquadFilter();c.type="lowpass",c.frequency.value=520;const l=t.createGain();l.gain.value=.05,a.connect(c).connect(l).connect(this.master),a.start(),this.turbine=a}setFlight(t,e){if(!this.ready)return;const n=this.ctx.currentTime;this.rotorFilter.frequency.setTargetAtTime(110+t*2.2,n,.2),this.turbine.frequency.setTargetAtTime(86+t*1.6+e*8,n,.3)}noiseBurst(t,e,n,i,r="bandpass",o){if(!this.ready||this.muted)return;const a=this.ctx,c=a.currentTime,l=a.createBufferSource();l.buffer=this.noiseBuf,l.playbackRate.value=1+Math.random()*.3;const h=a.createBiquadFilter();h.type=r,h.frequency.setValueAtTime(e,c),o&&h.frequency.exponentialRampToValueAtTime(o,c+t),h.Q.value=n;const u=a.createGain();u.gain.setValueAtTime(i,c),u.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(h).connect(u).connect(this.master),l.start(c),l.stop(c+t+.02)}gun(){if(!this.ready||this.muted)return;const t=this.ctx.currentTime;if(t-this.lastGun<.045)return;this.lastGun=t,this.noiseBurst(.07,1400,1.2,.35);const e=this.ctx,n=e.createOscillator();n.type="square",n.frequency.setValueAtTime(120,t),n.frequency.exponentialRampToValueAtTime(60,t+.06);const i=e.createGain();i.gain.setValueAtTime(.16,t),i.gain.exponentialRampToValueAtTime(1e-4,t+.08),n.connect(i).connect(this.master),n.start(t),n.stop(t+.09)}enemyShot(t){if(!this.ready||this.muted)return;const e=this.ctx.currentTime;if(e-this.lastEnemy<.06)return;this.lastEnemy=e;const n=Math.max(.04,.28-t/2400);this.noiseBurst(.09,700,2,n)}explosion(t=1){if(!this.ready||this.muted)return;this.noiseBurst(.55*t+.2,220,.8,.45*t,"lowpass",60);const e=this.ctx,n=e.currentTime,i=e.createOscillator();i.type="sine",i.frequency.setValueAtTime(90,n),i.frequency.exponentialRampToValueAtTime(32,n+.5);const r=e.createGain();r.gain.setValueAtTime(.4*t,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.6),i.connect(r).connect(this.master),i.start(n),i.stop(n+.62)}rocket(){this.noiseBurst(.4,900,.6,.28,"bandpass",220)}missile(){this.noiseBurst(.6,1200,.5,.22,"bandpass",300)}flare(){this.noiseBurst(.5,2600,.4,.2,"highpass",600)}beep(t=880,e=.07,n=.12){if(!this.ready||this.muted)return;const i=this.ctx,r=i.currentTime,o=i.createOscillator();o.type="sine",o.frequency.value=t;const a=i.createGain();a.gain.setValueAtTime(n,r),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a).connect(this.master),o.start(r),o.stop(r+e+.02)}overheat(){this.beep(240,.18,.18)}lock(){this.beep(1320,.05,.08)}warn(){this.beep(180,.25,.16)}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.32)}}class cv{constructor(){this.reset(null)}reset(t){this.mission=t||null,this.kills=0,this.points=0,this.shotsFired=0,this.shotsHit=0,this.damageTaken=0,this.flaresUsed=0,this.startedAt=performance.now(),this.log=[]}onEvent(t){switch(t.type){case"shotFired":this.shotsFired+=t.rounds||1;break;case"shotHit":this.shotsHit+=1;break;case"targetDestroyed":this.kills+=1,this.points+=t.points||0;break;case"playerDamaged":this.damageTaken+=t.amount||0;break;case"flareUsed":this.flaresUsed+=1;break}this.log.push(t),this.log.length>400&&this.log.shift()}finish(t){const e=this.shotsFired?this.shotsHit/this.shotsFired:0,n=t&&typeof t.hull=="number"?t.hull:0;return{points:Math.round(this.points),kills:this.kills,accuracy:e,time:t?t.time:0,hull:n,damageTaken:Math.round(this.damageTaken),stars:lv(e,n,t?t.time:0)}}}function lv(s,t,e){let n=1;return s>=.2&&(n+=1),t>=55&&(n+=1),e>0&&e<190&&(n+=1),Math.min(4,n)}const uh=5,hv=400;function uv(s){const t=String(s||""),e=t.match(/(Adreno[^,)]*|Mali[^,)]*|PowerVR[^,)]*|Apple[^,)]*|Xclipse[^,)]*|Immortalis[^,)]*|SwiftShader[^,)]*|Intel[^,)]*|Radeon[^,)]*|GeForce[^,)]*|Tegra[^,)]*)/i),n=(e?e[0]:t).replace(/\s+/g," ").trim()||"unavailable";return n.length>30?`${n.slice(0,29)}…`:n}function dv(s){try{const t=s.getContext(),e=t.getExtension("WEBGL_debug_renderer_info"),n=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER);return String(n||"unavailable")}catch{return"unavailable"}}function fv(s){const t=document.createElement("div");t.id="perf-overlay",t.setAttribute("aria-hidden","true"),t.style.cssText=["position:fixed","left:calc(8px + env(safe-area-inset-left))","top:calc(8px + env(safe-area-inset-top))","z-index:99","pointer-events:none","font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace","font-size:clamp(15px,4.4vw,22px)","line-height:1.38","font-weight:700","letter-spacing:0.2px","color:#ffffff","background:rgba(0,0,0,0.74)","border:1px solid rgba(255,255,255,0.35)","border-radius:6px","padding:7px 10px","text-align:left","white-space:pre-wrap","max-width:calc(100vw - 26px)","overflow-wrap:anywhere","text-shadow:0 1px 2px rgba(0,0,0,0.9)"].join(";"),document.body.appendChild(t);const e=[];let n=0,i=0,r=0,o=0,a=0;const c=(h,u)=>`${h.padEnd(7)}${u}`;function l(){const h=Number((window.devicePixelRatio||1).toFixed(2)),u=Number(s.renderer.getPixelRatio().toFixed(2)),d=s.renderer.info.render,p=dv(s.renderer),g=uv(p);t.textContent=[c("fps",`${o}  (avg ${uh}s)`),c("1% low",r>=10?`${r}`:r.toFixed(1)),c("draws",`${d.calls}`),c("tris",`${(d.triangles/1e3).toFixed(1)}k`),c("dpr",`${h}  (render ${u}x)`),c("gpu",g)].join(`
`)}return l(),{root:t,sample(h){for(e.push(h),a++,n+=h;e.length&&n-e[0]>uh;)n-=e.shift();const u=performance.now();if(u-i<hv||a<12)return;i=u;const d=e.reduce((x,_)=>x+_,0)/e.length,p=Math.round(1/d);o=Number.isFinite(p)?p:0,t.dataset.samples=String(e.length);const g=[...e].sort((x,_)=>x-_),v=Math.max(1,Math.round(g.length*.01));let f=0;for(let x=g.length-v;x<g.length;x++)f+=g[x];const m=Math.round(1/(f/v)*10)/10;r=Number.isFinite(m)?m:0,l()}}}const pv=new L,mv=new L;function gv(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}class xv{constructor(t){this.canvas=t,this.state="title",this.clock=new Yx,this.elapsed=0,this.missionTime=0,this.kills=0,this.primariesDestroyed=0,this.primaryTotal=0,this.gunshipMode=!1,this.lockedTarget=null,this.missileWarning=0,this.inputOverride=null,this.frameTimes=[],this.lastStats={fps:0,p50:0,p95:0},this.scoreSink=new cv,this.dprScale=1,this.manual=!1,this._lastDprChange=0,this.initRenderer(),this.initScene(),this.initUI(),this.audio=new av,this.input=new ov(document.getElementById("app")),this.hud=new rv,this.hud.setTargets(this.targets),this.perf=new URLSearchParams(location.search).get("perf")==="1"?fv(this):null}initRenderer(){const t=new URLSearchParams(location.search).has("capture");this.renderer=new Hg({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:t}),this.renderer.setPixelRatio(me.dpr(Zi.dprCap)*this.dprScale),this.renderer.outputColorSpace=Ae,this.renderer.toneMapping=_h,this.renderer.toneMappingExposure=1.07,this.renderer.setClearColor(14469030,1),this.renderer.shadowMap.enabled=Zi.shadowMap,this.renderer.shadowMap.type=gh,this.renderer.shadowMap.autoUpdate=!0,this.camera=new Xe(64,1,.5,5e3),this.contextLost=!1,this.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.contextLost=!0},!1),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.restoreRenderer()},!1),this.resize(),window.addEventListener("resize",()=>this.resize()),window.addEventListener("orientationchange",()=>setTimeout(()=>this.resize(),120))}restoreRenderer(){const t=me.dpr(Zi.dprCap)*this.dprScale;this.renderer.setPixelRatio(t),this.renderer.setSize(window.innerWidth,window.innerHeight,!1);const e=n=>{n&&(n.needsUpdate=!0)};this.scene.traverse(n=>{if(!n.material)return;const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i){if(e(r.map),e(r.emissiveMap),e(r.alphaMap),r.uniforms)for(const o of Object.keys(r.uniforms)){const a=r.uniforms[o].value;a&&a.isTexture&&e(a)}r.needsUpdate=!0}}),this.fx.resize(window.innerHeight*this.renderer.getPixelRatio(),this.camera.fov),this.renderer.render(this.scene,this.camera),this.contextLossCount=(this.contextLossCount||0)+1}resize(){const t=window.innerWidth,e=window.innerHeight,n=t/e,i=n<1;this.camera.fov=i?en.fovPortrait:en.fovLandscape,this.camera.aspect=n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1),this.renderer.setPixelRatio(me.dpr(Zi.dprCap)*this.dprScale),this.fx&&this.fx.resize(e*this.renderer.getPixelRatio(),this.camera.fov);const r=Math.max(.78,Math.min(1.3,Math.min(t/390,e/844)));document.documentElement.style.setProperty("--s",r.toFixed(3))}initScene(){this.scene=new Kh,this.fx=new X_(this.scene,this.renderer),this.fx.resize(window.innerHeight*this.renderer.getPixelRatio(),this.camera.fov),this.world=new k_(this.scene,this.fx,this.renderer),this.world.setPhase(0),this.heli=new $_(this.scene),this.rig=new Z_(this.camera),this.weapons=new J_({scene:this.scene,fx:this.fx,world:this.world,heli:this.heli,camera:this.camera,audio:this.audio}),this.targets=hh(this.scene,this.world),this.primaryTotal=this.targets.filter(t=>Ye[t.type]&&Ye[t.type].primary).length,this.primariesDestroyed=0,this.targets.forEach(t=>{t.type==="drone"&&(t.activateAt=1/0)}),this.droneArmed=!1,this.weapons.onEvent=t=>this.scoreSink.onEvent(t),this.weapons.onHitFeedback=(t,e)=>{e.killed&&(this.audio.explosion(.6),this.hudFlash=.4)},this.burning=[],this.attractT=0}initUI(){this.screens={title:document.getElementById("screen-title"),brief:document.getElementById("screen-brief"),pause:document.getElementById("screen-pause"),end:document.getElementById("screen-end")},document.getElementById("hud-mission").textContent=gn.title.toUpperCase(),document.getElementById("brief-title").textContent=gn.title,document.getElementById("brief-sub").textContent=gn.subtitle,document.getElementById("brief-list").innerHTML=gn.brief.map(e=>`<li>${e}</li>`).join(""),document.getElementById("brief-targets").textContent=String(this.targets.filter(e=>Ye[e.type]&&Ye[e.type].primary).length),document.getElementById("ammo-gun").textContent=String(Pe.ammo),document.getElementById("ammo-missiles").textContent=String(En.count),document.getElementById("ammo-aam").textContent=String(on.count),document.getElementById("ammo-flares").textContent=String(Us.count),document.getElementById("ammo-rockets").textContent=String(bn.count);const t=e=>{Object.values(this.screens).forEach(n=>n.classList.remove("is-active")),e&&this.screens[e].classList.add("is-active")};this.showScreen=t,document.getElementById("btn-start").addEventListener("click",()=>{this.audio.init(),this.audio.resume(),t("brief")}),document.getElementById("btn-launch").addEventListener("click",()=>this.startMission()),document.getElementById("btn-resume").addEventListener("click",()=>me.resumeWith("manual")),document.getElementById("btn-restart-pause").addEventListener("click",()=>this.startMission()),document.getElementById("btn-quit").addEventListener("click",()=>this.toMenu()),document.getElementById("btn-again").addEventListener("click",()=>this.startMission()),document.getElementById("btn-menu").addEventListener("click",()=>this.toMenu())}startMission(){for(const t of this.targets)this.scene.remove(t.group);this.targets=hh(this.scene,this.world),this.targets.forEach(t=>{t.type==="drone"&&(t.activateAt=22)}),this.hud.setTargets(this.targets),this.heli.state.x=Yt.start.x,this.heli.state.y=Yt.start.y,this.heli.state.z=Yt.start.z,this.heli.state.heading=Yt.startHeading*Math.PI/180,this.heli.state.y=this.world.groundHeight(Yt.start.x,Yt.start.z)+Yt.groundClearance,this.heli.state.speed=0,this.heli.state.vy=0,this.heli.state.onGround=!0,this.heli.state.idleTime=0,this.heli.state.hull=Yt.hull,this.heli.state.fuel=Yt.fuel,this.heli.state.alive=!0,this.heli.group.rotation.set(0,this.heli.state.heading,0),this.heli.group.position.set(Yt.start.x,Yt.start.y,Yt.start.z),this.heli.shake=0,this.heli.assist=!0,this.weapons.reset(),this.kills=0,this.missionTime=0,this.gunshipMode=!1,this.lockedTarget=null,this.weapons.lockTarget=null,this.missileWarning=0,this.rig.setMode("chase"),this.rig.initialised=!1,this.world.setPhase(0),this.scoreSink.reset({id:gn.id,title:gn.title}),this.scoreSink.onEvent({type:"missionStart",mission:{id:gn.id,title:gn.title}}),this.state="playing",this.showScreen(null),this.hud.show(!0),this.input.setEnabled(!0),this.input.state.aim.x=0,this.input.state.aim.y=0,this.audio.init(),this.audio.resume()}toMenu(){this.state="title",this.hud.show(!1),this.input.setEnabled(!1),this.showScreen("title")}pause(){this.state==="playing"&&(this.state="paused",this.input.setEnabled(!1),this.showScreen("pause"))}resume(){this.state==="paused"&&(me.clearReason("manual"),this.state="playing",this.input.setEnabled(!0),this.showScreen(null))}endMission(t){if(this.state!=="playing")return;this.state=t==="complete"?"complete":"failed",this.input.setEnabled(!1),this.scoreSink.onEvent({type:"missionEnd",outcome:t,time:this.missionTime});const e=this.scoreSink.finish({hull:this.heli.state.hull,time:this.missionTime});this.showEnd(t,e),this.hud.show(!1)}showEnd(t,e){const n=document.getElementById("end-kicker"),i=document.getElementById("end-title");t==="complete"?(n.textContent="MISSION COMPLETE",i.textContent=gn.title):t==="timeout"?(n.textContent="SORTIE SCRUBBED",i.textContent="Out of time"):(n.textContent="AIRCRAFT DOWN",i.textContent="Signal lost"),document.getElementById("end-prim").textContent=`${Math.min(this.primariesDestroyed,this.primaryTotal)}/${this.primaryTotal}`,document.getElementById("end-kills").textContent=String(this.kills);const r=Math.floor(this.missionTime/60),o=Math.floor(this.missionTime%60);document.getElementById("end-time").textContent=`${r}:${o.toString().padStart(2,"0")}`,document.getElementById("end-acc").textContent=`${Math.round(e.accuracy*100)}%`,document.getElementById("end-hull").textContent=`${Math.round(this.heli.state.hull)}%`,document.getElementById("end-points").textContent=String(e.points);const a=document.getElementById("end-stars");a.textContent="★".repeat(e.stars)+"☆".repeat(Math.max(0,4-e.stars)),this.showScreen("end")}objectiveText(){const t=this.targets.filter(e=>e.alive&&(e.type==="aaa"||e.type==="apc"||e.type==="mg")).length;return t===0?"All targets down. Bring the aircraft home.":this.lockedTarget?`${this.lockedTarget.cfg.name} locked · ${t} primary target${t>1?"s":""} left`:`${t} primary target${t>1?"s":""} left in the port`}currentInput(){if(this.inputOverride){const t=this.inputOverride;return t.aim&&(this.input.state.aim.x=t.aim.x||0,this.input.state.aim.y=t.aim.y||0),{yaw:t.yaw||0,climb:t.climb||0,fire:!!t.fire}}return this.input.state}handleActions(){const t=this.input;if(t.consume("orbit")&&this.toggleGunshipMode(),t.consume("assist")&&(this.heli.assist=!this.heli.assist,this.audio.beep(this.heli.assist?980:620,.05,.1)),t.consume("thermal")&&(this.thermal=!this.thermal,document.body.classList.toggle("thermal",this.thermal),this.audio.beep(760,.05,.08)),t.consume("pause")&&(this.state==="playing"?me.pauseWith("manual"):this.state==="paused"&&me.resumeWith("manual")),this.state!=="playing")return;const e=this.weapons;t.consume("rockets")&&(e.selected="rockets",e.fireRockets(this.input.aimNdc(),this.targets,this.ctx)),t.consume("flares")&&e.dropFlares(),t.consume("missiles")&&(e.selected="missiles",e.fireMissile(this.lockedTarget,this.ctx)),t.consume("aam")&&(e.selected="aam",e.fireAam(this.input.aimNdc(),this.targets)),t.consume("sel-rockets")&&(e.selected="rockets"),t.consume("sel-missiles")&&(e.selected="missiles"),t.consume("sel-aam")&&(e.selected="aam"),t.consume("fire2")&&(e.selected==="rockets"?e.fireRockets(this.input.aimNdc(),this.targets,this.ctx):e.selected==="missiles"?e.fireMissile(this.lockedTarget,this.ctx):e.fireAam(this.input.aimNdc(),this.targets))}toggleGunshipMode(){this.targets.some(t=>t.alive)&&(this.gunshipMode=!this.gunshipMode,this.rig.setMode(this.gunshipMode?"orbit":"chase"),this.audio.beep(this.gunshipMode?1040:520,.08,.12))}updateLock(){const t=this.weapons.aimRay(this.input.aimNdc());let e=null,n=1/0;for(const i of this.targets){if(!i.alive)continue;const r=i.lockPoint(mv),o=pv.subVectors(r,t.origin),a=o.length();if(a>900)continue;const c=o.normalize().dot(t.dir);if(c<=0)continue;const l=Math.acos(Math.min(1,c)),h=F_.softLockAngle+i.radius/Math.max(40,a)*.6;if(l>h)continue;const u=l+a*1e-5;u<n&&(n=u,e=i)}e!==this.lockedTarget&&(e&&this.audio.lock(),this.lockedTarget=e,this.weapons.lockTarget=e)}start(){let t=performance.now();const e=()=>{if(this.raf=requestAnimationFrame(e),this.manual||this.contextLost)return;const n=performance.now(),i=Math.max(5e-4,(n-t)/1e3);t=n;const r=Math.min(.05,i);this.elapsed+=r,this.tick(r),this.render(),this.sampleFrame(i),this.perf&&this.perf.sample(i)};e()}sampleFrame(t){if(this.frameTimes.push(t),this.frameTimes.length>240&&this.frameTimes.shift(),this.frameTimes.length%30===0){const e=[...this.frameTimes].sort((r,o)=>r-o),n=r=>e[Math.min(e.length-1,Math.floor(r*e.length))]*1e3,i=e.reduce((r,o)=>r+o,0)/e.length;this.lastStats={fps:Math.round(1/i),p50:Math.round(n(.5)),p95:Math.round(n(.95)),worst:Math.round(e[e.length-1]),samples:e.length,dpr:Number((me.dpr(Zi.dprCap)*this.dprScale).toFixed(2))},this.adaptQuality()}}adaptQuality(){const t=performance.now();if(t-this._lastDprChange<4e3)return;const{fps:e}=this.lastStats;let n=this.dprScale;e<38&&this.dprScale>.55?n=Math.max(.55,this.dprScale-.15):e>57&&this.dprScale<1&&(n=Math.min(1,this.dprScale+.1)),n!==this.dprScale&&(this.dprScale=n,this._lastDprChange=t,this.renderer.setPixelRatio(me.dpr(Zi.dprCap)*this.dprScale),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.fx.resize(window.innerHeight*this.renderer.getPixelRatio(),this.camera.fov))}stepFrame(t){const e=t||.03333333333333333;return this.elapsed+=e,this.tick(e),this.render(),this.lastStats}tick(t){if(!this.droneArmed&&this.weapons&&this.weapons.shotsFired>0){this.droneArmed=!0;const e=Math.max(60,this.missionTime);this.targets.forEach(n=>{n.type==="drone"&&!n.alive&&(n.activateAt=e)})}if(this.world.followTarget=this.heli.group.position,this.world.update(t,this.elapsed,this.camera),this.fx.update(t),this.state==="playing")this.updatePlaying(t);else if(this.state==="title")this.updateAttract(t);else if(this.state==="paused")this.input.consume("pause")&&me.resumeWith("manual"),this.input.pressed.clear(),this.rig.update(t*.2,this.heli,null,0,null);else{this.heli.update(t,{yaw:0,climb:0},this.world),this.rig.update(t,this.heli,null,this.heli.shake,null);for(const e of this.targets)e.updateWreck(t,this.ctx)}}updateAttract(t){this.attractT+=t;const e=this.attractT*.05;this.camera.position.set(Math.sin(e)*330,118+Math.sin(this.attractT*.18)*10,-520+Math.cos(e)*40),this.camera.lookAt(Math.sin(e)*60,42,-120),this.heli.rotorSpin+=t*18,this.heli.rotor.rotation.y=this.heli.rotorSpin,this.heli.group.position.set(Yt.start.x,Yt.start.y,Yt.start.z),this.heli.group.rotation.set(0,this.heli.state.heading,0);for(const i of this.targets)i.alive&&i.turret&&(i.turret.rotation.y=Math.sin(this.attractT*.4+i.pathPhase)*.8)}updatePlaying(t){this.missionTime+=t,this.world.setPhase(Math.min(1,this.missionTime/gn.timeLimit)),this.handleActions();const e=this.currentInput();this.input.update(t);let n=e.yaw,i=e.climb;if(this.gunshipMode){const h=this.lockedTarget||this.targets.find(u=>u.alive&&u.type!=="tank");if(h){const u=this.heli.state,d=h.group.position.x-u.x,p=h.group.position.z-u.z,g=Math.hypot(d,p),v=Math.atan2(d,p);let f;g>en.orbitRadius+40?f=v+.55:g<en.orbitRadius-50?f=v+2.4:f=v+Math.PI/2;const m=gv(f-u.heading);n=Math.max(-1,Math.min(1,m/.35));const x=Math.max(Yt.minAltitude+20,h.group.position.y+62);i=Math.max(-1,Math.min(1,(x-u.y)/40))}}this.heli.update(t,{yaw:n,climb:i},this.world),this.audio.setFlight(this.heli.state.speed,this.heli.state.vy);const r=this.heli.state;if(r.alive&&(r.fuel=Math.max(0,r.fuel-Yt.fuelBurn*t),r.fuel<=0)){this.audio.warn(),this.endMission("failed");return}const o=this.input.aimNdc();this.updateLock(),this.weapons.update(t,this.targets,this.ctx),e.fire&&this.weapons.fireGun(t,o,this.targets,this.ctx);const a=this.weapons.resolveAimPoint(o);this.heli.aimTurret(a);const c=this.targets.some(h=>h.alive&&h.type==="drone"&&h.group.position.distanceTo(this.heli.group.position)<170);this.missileWarning=c?1:Math.max(0,this.missileWarning-t);for(const h of this.targets)h.type==="drone"&&h.activateAt&&this.missionTime<h.activateAt||(h.type==="drone"&&h.activateAt&&!h._launched&&(h._launched=!0,this.audio.beep(1400,.12,.1)),h.update(t,this.ctx));const l=this.gunshipMode&&this.lockedTarget?this.lockedTarget.group.position:null;if(this.rig.update(t,this.heli,a,this.heli.shake+(this.weapons.shotsThisFrame?.02:0),l),this.hud.update(this,t,this.camera),this.weapons.shotsThisFrame=0,!r.alive){this.endMission("failed");return}if(this.primaryTotal>0&&this.primariesDestroyed>=this.primaryTotal){this.endMission("complete");return}if(this.missionTime>=gn.timeLimit){this.endMission("timeout");return}}get ctx(){return this._ctx||(this._ctx={heli:this.heli,fx:this.fx,world:this.world,audio:this.audio,elapsed:0,emit:t=>{t&&t.type==="targetDestroyed"&&t.target&&!t.target._counted&&(t.target._counted=!0,this.kills+=1,Ye[t.target.type]&&Ye[t.target.type].primary&&(this.primariesDestroyed+=1)),this.weapons.onEvent(t)},onPlayerHit:(t,e)=>{if(this.state!=="playing")return;const n=this.heli.applyDamage(t);n>0&&(this.audio.beep(150,.06,.05),this.scoreSink.onEvent({type:"playerDamaged",amount:n,source:e,hull:this.heli.state.hull}),this.heli.state.hull<=0&&this.scoreSink.onEvent({type:"playerDestroyed"}))},splash:(t,e,n,i)=>{this.weapons.splash(t,e,n,this.targets,this.ctx,i)}}),this._ctx.elapsed=this.elapsed,this._ctx}render(){this.contextLost||this.renderer.render(this.scene,this.camera)}}const dh="gnr.controls.seen";function _v(){const s=document.getElementById("controls-overlay");if(!s)return{show(){},hide(){}};const t=[...s.querySelectorAll(".howto-tab")],e=[...s.querySelectorAll(".howto-body")],n=document.getElementById("btn-howto-close"),i=document.getElementById("btn-how-to"),r=h=>{t.forEach(u=>u.classList.toggle("is-on",u.dataset.scheme===h)),e.forEach(u=>u.classList.toggle("is-off",u.dataset.body!==h))};t.forEach(h=>h.addEventListener("click",()=>r(h.dataset.scheme)));const o=()=>{s.classList.remove("is-hidden"),s.setAttribute("aria-hidden","false")},a=()=>{s.classList.add("is-hidden"),s.setAttribute("aria-hidden","true");try{localStorage.setItem(dh,"1")}catch{}},c=document.getElementById("btn-howto-pause");c&&c.addEventListener("click",o),n&&n.addEventListener("click",a),i&&i.addEventListener("click",o);const l=document.getElementById("btn-start");return l&&l.addEventListener("click",()=>{let h=!1;try{h=localStorage.getItem(dh)==="1"}catch{h=!1}h||setTimeout(o,120)}),{show:o,hide:a}}const vv=document.getElementById("scene"),fh=document.getElementById("boot"),xu=document.getElementById("fps"),oo=[];window.addEventListener("error",s=>{oo.push(String(s.message||s.error||"error"))});window.addEventListener("unhandledrejection",s=>{oo.push("unhandledrejection: "+String(s.reason))});let Tt;try{Tt=new xv(vv),Tt.start(),requestAnimationFrame(()=>fh.classList.add("is-done"))}catch(s){throw oo.push("boot: "+(s&&s.stack?s.stack:String(s))),fh.innerHTML='<div class="boot-inner">WEBGL UNAVAILABLE</div>',s}const ph=_v(),_u=new URLSearchParams(location.search).has("debug");_u&&xu.classList.add("on");setInterval(()=>{if(!_u)return;const s=Tt.lastStats;xu.textContent=`${s.fps} fps · p50 ${s.p50}ms · p95 ${s.p95}ms · ${Tt.renderer.info.render.calls} calls`},500);me.on("pause",()=>Tt.pause());me.on("resume",()=>{Tt.state==="paused"&&Tt.resume()});window.GUNSHIP={version:"0.1.0",game:Tt,errors:oo,api:{start:()=>Tt.startMission(),pause:()=>Tt.pause(),resume:()=>Tt.resume(),menu:()=>Tt.toMenu(),setScoreSink:s=>{Tt.scoreSink=s},getScoreSink:()=>Tt.scoreSink,setInput:s=>{Tt.inputOverride=s},state:()=>{const s=Tt.heli.state,t=Tt.weapons;return{mode:Tt.state,missionTime:Number(Tt.missionTime.toFixed(2)),kills:Tt.kills,primaryTotal:Tt.primaryTotal,hull:Number(s.hull.toFixed(1)),fuel:Number(s.fuel.toFixed(1)),x:Number(s.x.toFixed(2)),y:Number(s.y.toFixed(2)),z:Number(s.z.toFixed(2)),heading:Number((s.heading*180/Math.PI).toFixed(1)),speed:Number(s.speed.toFixed(2)),altitude:Number(s.y.toFixed(1)),ammo:t.ammo,rockets:t.rockets,missiles:t.missiles,flares:t.flares,aam:t.aam,selected:t.selected,gunHeat:Number(t.gunHeat.toFixed(1)),overheated:t.overheated,lase:Number(t.laseProgress.toFixed(2)),locked:Tt.lockedTarget?Tt.lockedTarget.type:null,gunshipMode:Tt.gunshipMode,assist:Tt.heli.assist,targets:Tt.targets.map(e=>({type:e.type,alive:e.alive,hp:Number(e.hp.toFixed(1)),x:Number(e.group.position.x.toFixed(1)),z:Number(e.group.position.z.toFixed(1))}))}},stats:()=>Tt.lastStats,lifecycle:()=>({reasons:me.pauseReasons(),held:me.isHeld()}),primaries:()=>({total:Tt.primaryTotal,destroyed:Tt.primariesDestroyed,alive:Tt.targets.filter(s=>Ye[s.type]&&Ye[s.type].primary&&s.alive).length}),tintAirframe:(s,t,e)=>(window.GUNSHIP.game.heli.model.traverse(n=>{n.isMesh&&n.material&&n.material.color.setRGB(s,t,e)}),!0),showControls:()=>ph.show(),hideControls:()=>ph.hide(),stepFrame:s=>Tt.stepFrame(s),setManual:s=>{Tt.manual=!!s},loadModel:async(s,t)=>{const e=t||{},i=(await new du().loadAsync(s)).scene;i.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0,l.userData.origMat=l.material,l.userData.map=l.material.map||null)});const r=new Ln().setFromObject(i),o=new L;r.getSize(o);const a=Tt.world.groundHeight(e.x||0,e.z||0);i.position.set(e.x||0,a-r.min.y,e.z||0),i.rotation.y=e.rotY||0,i.name=e.name||"inspect",i.userData.inspectRoot=!0,Tt.inspectRoots=Tt.inspectRoots||[],Tt.inspectRoots.push(i),Tt.scene.add(i);const c=[];return i.traverse(l=>{l.isMesh&&c.push({name:l.name,vertexColors:!!l.material.vertexColors,map:!!l.material.map,tris:l.geometry.index?l.geometry.index.count/3:l.geometry.attributes.position.count/3})}),{size:[+o.x.toFixed(2),+o.y.toFixed(2),+o.z.toFixed(2)],y:+i.position.y.toFixed(2),meshes:c}},clearModels:()=>{const s=Tt.inspectRoots||[];for(const t of s)Tt.scene.remove(t),t.traverse(e=>{if(e.isMesh){e.geometry.dispose();const n=Array.isArray(e.material)?e.material:[e.material];for(const i of n)i.map&&i.map.dispose(),i.dispose()}});return Tt.inspectRoots=[],s.length},setCamera:(s,t,e,n,i,r)=>(Tt.camera.position.set(s,t,e),Tt.camera.lookAt(n,i,r),Tt.camera.updateMatrixWorld(),!0),renderNow:()=>(Tt.render(),{calls:Tt.renderer.info.render.calls,triangles:Tt.renderer.info.render.triangles}),heliTo:(s,t,e)=>{const n=Tt.heli.state;return n.x=s,n.y=t,n.z=e,n.speed=0,Tt.heli.group.position.set(s,t,e),!0},modelMaterial:(s,t)=>{const e=Tt.scene.getObjectByName(s);return e?(e.traverse(n=>{n.isMesh&&(t==="basic"?n.material=new ge({vertexColors:!0,map:n.userData.map||null}):t==="normal"?n.material=new Ex({vertexColors:!0}):t==="restore"&&n.userData.origMat&&(n.material=n.userData.origMat))}),!0):!1},renderFromShadowCam:()=>{const s=Tt.world.sun;s.shadow.updateMatrices(s);const t=Tt.camera;return Tt.camera=s.shadow.camera,Tt.render(),Tt.camera=t,!0},shadowInfo:()=>{const s=Tt.world.sun,t=s.shadow.camera,e=[];return Tt.scene.traverse(n=>{n.isMesh&&n.castShadow&&e.push(n.type)}),{enabled:Tt.renderer.shadowMap.enabled,castShadow:s.castShadow,map:s.shadow.map?[s.shadow.map.width,s.shadow.map.height]:null,mapType:s.shadow.map?s.shadow.map.texture.type:null,bounds:[t.left,t.right,t.top,t.bottom,t.near,t.far],camPos:t.position.toArray().map(n=>+n.toFixed(1)),target:s.target.position.toArray().map(n=>+n.toFixed(1)),casters:e.length,bias:s.shadow.bias,normalBias:s.shadow.normalBias}},renderInfo:()=>({calls:Tt.renderer.info.render.calls,triangles:Tt.renderer.info.render.triangles,programs:Tt.renderer.info.programs?Tt.renderer.info.programs.length:0,textures:Tt.renderer.info.memory.textures}),aimAt:s=>{const t=Tt.targets.find(n=>n.alive&&n.type===s);if(!t)return!1;const e=t.lockPoint(new(Object.getPrototypeOf(t.group.position)).constructor);return e.project(Tt.camera),Tt.input.state.aim.x=e.x*window.innerWidth*.5,Tt.input.state.aim.y=-e.y*window.innerHeight*.5,!0}}};
