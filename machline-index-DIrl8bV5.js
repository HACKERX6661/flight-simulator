(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wl="170",Qf=0,ic=1,td=2,Du=1,Iu=2,Qn=3,yi=0,ln=1,Ne=2,ni=0,gs=1,bn=2,sc=3,oc=4,ed=5,Fi=100,nd=101,id=102,sd=103,od=104,rd=200,ad=201,ld=202,cd=203,Pa=204,La=205,hd=206,ud=207,fd=208,dd=209,pd=210,md=211,gd=212,vd=213,xd=214,Da=0,Ia=1,Na=2,ys=3,Ua=4,Fa=5,Oa=6,za=7,El=0,_d=1,yd=2,_i=0,Nu=1,Uu=2,Fu=3,Tl=4,Md=5,Ou=6,zu=7,Bu=300,Ms=301,Ss=302,Ba=303,ka=304,wr=306,Ga=1e3,xi=1001,Ha=1002,gn=1003,Sd=1004,Fo=1005,Hn=1006,Fr=1007,zi=1008,si=1009,ku=1010,Gu=1011,_o=1012,Al=1013,Gi=1014,Vn=1015,Wn=1016,Rl=1017,Cl=1018,bs=1020,Hu=35902,Vu=1021,Wu=1022,In=1023,Xu=1024,$u=1025,vs=1026,ws=1027,Pl=1028,Ll=1029,qu=1030,Dl=1031,Il=1033,fr=33776,dr=33777,pr=33778,mr=33779,Va=35840,Wa=35841,Xa=35842,$a=35843,qa=36196,Ya=37492,Ka=37496,Za=37808,ja=37809,Ja=37810,Qa=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,ol=37817,rl=37818,al=37819,ll=37820,cl=37821,gr=36492,hl=36494,ul=36495,Yu=36283,fl=36284,dl=36285,pl=36286,bd=3200,wd=3201,Nl=0,Ed=1,gi="",hn="srgb",Cs="srgb-linear",Er="linear",Ee="srgb",Zi=7680,rc=519,Td=512,Ad=513,Rd=514,Ku=515,Cd=516,Pd=517,Ld=518,Dd=519,ac=35044,lc=35048,cc="300 es",ei=2e3,Mr=2001;class Ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hc=1234567;const ho=Math.PI/180,yo=180/Math.PI;function Xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function Ul(i,t){return(i%t+t)%t}function Id(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nd(i,t,e){return i!==t?(e-i)/(t-i):0}function uo(i,t,e){return(1-e)*i+e*t}function Ud(i,t,e,n){return uo(i,t,1-Math.exp(-e*n))}function Fd(i,t=1){return t-Math.abs(Ul(i,t*2)-t)}function Od(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Bd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kd(i,t){return i+Math.random()*(t-i)}function Gd(i){return i*(.5-Math.random())}function Hd(i){i!==void 0&&(hc=i);let t=hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vd(i){return i*ho}function Wd(i){return i*yo}function Xd(i){return(i&i-1)===0&&i!==0}function $d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yd(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Or={DEG2RAD:ho,RAD2DEG:yo,generateUUID:Xi,clamp:Ye,euclideanModulo:Ul,mapLinear:Id,inverseLerp:Nd,lerp:uo,damp:Ud,pingpong:Fd,smoothstep:Od,smootherstep:zd,randInt:Bd,randFloat:kd,randFloatSpread:Gd,seededRandom:Hd,degToRad:Vd,radToDeg:Wd,isPowerOfTwo:Xd,ceilPowerOfTwo:$d,floorPowerOfTwo:qd,setQuaternionFromProperEuler:Yd,normalize:rn,denormalize:fs};class gt{constructor(t=0,e=0){gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ae{constructor(t,e,n,s,o,r,a,l,c){ae.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],S=s[4],x=s[7],D=s[2],b=s[5],T=s[8];return o[0]=r*v+a*_+l*D,o[3]=r*m+a*S+l*b,o[6]=r*p+a*x+l*T,o[1]=c*v+h*_+u*D,o[4]=c*m+h*S+u*b,o[7]=c*p+h*x+u*T,o[2]=d*v+f*_+g*D,o[5]=d*m+f*S+g*b,o[8]=d*p+f*x+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zr.makeScale(t,e)),this}rotate(t){return this.premultiply(zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new ae;function Zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){const i=Sr("canvas");return i.style.display="block",i}const uc={};function ro(i){i in uc||(uc[i]=!0,console.warn(i))}function Zd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function jd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const pe={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gi?Er:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const fc=[.64,.33,.3,.6,.15,.06],dc=[.2126,.7152,.0722],pc=[.3127,.329],mc=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[Cs]:{primaries:fc,whitePoint:pc,transfer:Er,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:dc,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:fc,whitePoint:pc,transfer:Ee,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:dc,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});let ji;class Qd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=Sr("canvas")),ji.width=t.width,ji.height=t.height;const n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=ii(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tp=0;class ju{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Br(s[r].image)):o.push(Br(s[r]))}else o=Br(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Br(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ep=0;class nn extends Ps{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=xi,s=xi,o=Hn,r=zi,a=In,l=si,c=nn.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Xi(),this.name="",this.source=new ju(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ga:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ga:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Bu;nn.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,x=(f+1)/2,D=(p+1)/2,b=(h+d)/4,T=(u+v)/4,w=(g+m)/4;return S>x&&S>D?S<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(S),s=b/n,o=T/n):x>D?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=b/s,o=w/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=T/o,s=w/o),this.set(n,s,o,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class np extends Ps{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ju(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends np{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ju extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ip extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*v,_=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const D=Math.sqrt(S),b=Math.atan2(D,p*_);m=Math.sin(m*b)/D,a=Math.sin(a*b)/D}const x=a*_;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=o[r],d=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(o/2),d=l(n/2),f=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=s+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kr.copy(this).projectOnVector(t),this.sub(kr)}reflect(t){return this.sub(kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kr=new I,vc=new sn;class $i{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Rn):Rn.fromBufferAttribute(o,r),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),zo.subVectors(this.max,Vs),Ji.subVectors(t.a,Vs),Qi.subVectors(t.b,Vs),ts.subVectors(t.c,Vs),li.subVectors(Qi,Ji),ci.subVectors(ts,Qi),bi.subVectors(Ji,ts);let e=[0,-li.z,li.y,0,-ci.z,ci.y,0,-bi.z,bi.y,li.z,0,-li.x,ci.z,0,-ci.x,bi.z,0,-bi.x,-li.y,li.x,0,-ci.y,ci.x,0,-bi.y,bi.x,0];return!Gr(e,Ji,Qi,ts,zo)||(e=[1,0,0,0,1,0,0,0,1],!Gr(e,Ji,Qi,ts,zo))?!1:(Bo.crossVectors(li,ci),e=[Bo.x,Bo.y,Bo.z],Gr(e,Ji,Qi,ts,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Yn=[new I,new I,new I,new I,new I,new I,new I,new I],Rn=new I,Oo=new $i,Ji=new I,Qi=new I,ts=new I,li=new I,ci=new I,bi=new I,Vs=new I,zo=new I,Bo=new I,wi=new I;function Gr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){wi.fromArray(i,o);const a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const sp=new $i,Ws=new I,Hr=new I;class Ro{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sp.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);const e=Ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(Hr)),this.expandByPoint(Ws.copy(t.center).sub(Hr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Kn=new I,Vr=new I,ko=new I,hi=new I,Wr=new I,Go=new I,Xr=new I;class op{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vr.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Vr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ko),a=hi.dot(this.direction),l=-hi.dot(ko),c=hi.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-a,d=r*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vr).addScaledVector(ko,d),f}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,o){Wr.subVectors(e,t),Go.subVectors(n,t),Xr.crossVectors(Wr,Go);let r=this.direction.dot(Xr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;hi.subVectors(this.origin,t);const l=a*this.direction.dot(Go.crossVectors(hi,Go));if(l<0)return null;const c=a*this.direction.dot(Wr.cross(hi));if(c<0||l+c>r)return null;const h=-a*hi.dot(Xr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,s,o,r,a,l,c,h,u,d,f,g,v,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,u,d,f,g,v,m)}set(t,e,n,s,o,r,a,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),o=1/es.setFromMatrixColumn(t,1).length(),r=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,ap)}lookAt(t,e,n){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ui.crossVectors(n,fn),ui.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ui.crossVectors(n,fn)),ui.normalize(),Ho.crossVectors(fn,ui),s[0]=ui.x,s[4]=Ho.x,s[8]=fn.x,s[1]=ui.y,s[5]=Ho.y,s[9]=fn.y,s[2]=ui.z,s[6]=Ho.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],S=n[7],x=n[11],D=n[15],b=s[0],T=s[4],w=s[8],M=s[12],y=s[1],A=s[5],O=s[9],C=s[13],z=s[2],F=s[6],U=s[10],H=s[14],N=s[3],X=s[7],et=s[11],lt=s[15];return o[0]=r*b+a*y+l*z+c*N,o[4]=r*T+a*A+l*F+c*X,o[8]=r*w+a*O+l*U+c*et,o[12]=r*M+a*C+l*H+c*lt,o[1]=h*b+u*y+d*z+f*N,o[5]=h*T+u*A+d*F+f*X,o[9]=h*w+u*O+d*U+f*et,o[13]=h*M+u*C+d*H+f*lt,o[2]=g*b+v*y+m*z+p*N,o[6]=g*T+v*A+m*F+p*X,o[10]=g*w+v*O+m*U+p*et,o[14]=g*M+v*C+m*H+p*lt,o[3]=_*b+S*y+x*z+D*N,o[7]=_*T+S*A+x*F+D*X,o[11]=_*w+S*O+x*U+D*et,o[15]=_*M+S*C+x*H+D*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*l*u-s*c*u-o*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+o*r*d-s*r*f+s*c*h-o*l*h)+m*(+e*c*u-e*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*d*c+v*l*f-a*m*f-u*l*p+a*d*p,S=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,x=h*v*c-g*u*c+g*a*f-r*v*f-h*a*p+r*u*p,D=g*u*l-h*v*l-g*a*d+r*v*d+h*a*m-r*u*m,b=e*_+n*S+s*x+o*D;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=_*T,t[1]=(v*d*o-u*m*o-v*s*f+n*m*f+u*s*p-n*d*p)*T,t[2]=(a*m*o-v*l*o+v*s*c-n*m*c-a*s*p+n*l*p)*T,t[3]=(u*l*o-a*d*o-u*s*c+n*d*c+a*s*f-n*l*f)*T,t[4]=S*T,t[5]=(h*m*o-g*d*o+g*s*f-e*m*f-h*s*p+e*d*p)*T,t[6]=(g*l*o-r*m*o-g*s*c+e*m*c+r*s*p-e*l*p)*T,t[7]=(r*d*o-h*l*o+h*s*c-e*d*c-r*s*f+e*l*f)*T,t[8]=x*T,t[9]=(g*u*o-h*v*o-g*n*f+e*v*f+h*n*p-e*u*p)*T,t[10]=(r*v*o-g*a*o+g*n*c-e*v*c-r*n*p+e*a*p)*T,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*f-e*a*f)*T,t[12]=D*T,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*T,t[14]=(g*a*s-r*v*s-g*n*l+e*v*l+r*n*m-e*a*m)*T,t[15]=(r*u*s-h*a*s+h*n*l-e*u*l-r*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,g=o*u,v=r*h,m=r*u,p=a*u,_=l*c,S=l*h,x=l*u,D=n.x,b=n.y,T=n.z;return s[0]=(1-(v+p))*D,s[1]=(f+x)*D,s[2]=(g-S)*D,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(d+p))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(g+S)*T,s[9]=(m-_)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=es.set(s[0],s[1],s[2]).length();const r=es.set(s[4],s[5],s[6]).length(),a=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const c=1/o,h=1/r,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ei){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===ei)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Mr)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ei){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(r-o),d=(e+t)*c,f=(n+s)*h;let g,v;if(a===ei)g=(r+o)*u,v=-2*u;else if(a===Mr)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const es=new I,Cn=new xe,rp=new I(0,0,0),ap=new I(1,1,1),ui=new I,Ho=new I,fn=new I,xc=new xe,_c=new sn;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _c.setFromEuler(this),this.setFromQuaternion(_c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class Qu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lp=0;const yc=new I,ns=new sn,Zn=new xe,Vo=new I,Xs=new I,cp=new I,hp=new sn,Mc=new I(1,0,0),Sc=new I(0,1,0),bc=new I(0,0,1),wc={type:"added"},up={type:"removed"},is={type:"childadded",child:null},$r={type:"childremoved",child:null};class Ze extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new I,e=new En,n=new sn,s=new I(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ae}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Mc,t)}rotateY(t){return this.rotateOnAxis(Sc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mc,t)}translateY(t){return this.translateOnAxis(Sc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Xs,Vo,this.up):Zn.lookAt(Vo,Xs,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Zn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),$r.child=t,this.dispatchEvent($r),$r.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ze.DEFAULT_UP=new I(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new I,jn=new I,qr=new I,Jn=new I,ss=new I,os=new I,Ec=new I,Yr=new I,Kr=new I,Zr=new I,jr=new Te,Jr=new Te,Qr=new Te;class Dn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Pn.subVectors(s,e),jn.subVectors(n,e),qr.subVectors(t,e);const r=Pn.dot(Pn),a=Pn.dot(jn),l=Pn.dot(qr),c=jn.dot(jn),h=jn.dot(qr),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(r*h-a*l)*d;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Jn.x),l.addScaledVector(r,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return jr.setScalar(0),Jr.setScalar(0),Qr.setScalar(0),jr.fromBufferAttribute(t,e),Jr.fromBufferAttribute(t,n),Qr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(jr,o.x),r.addScaledVector(Jr,o.y),r.addScaledVector(Qr,o.z),r}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),jn.subVectors(t,e),Pn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Pn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Dn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ss.subVectors(s,n),os.subVectors(o,n),Yr.subVectors(t,n);const l=ss.dot(Yr),c=os.dot(Yr);if(l<=0&&c<=0)return e.copy(n);Kr.subVectors(t,s);const h=ss.dot(Kr),u=os.dot(Kr);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(ss,r);Zr.subVectors(t,o);const f=ss.dot(Zr),g=os.dot(Zr);if(g>=0&&f<=g)return e.copy(o);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(os,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ec.subVectors(o,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Ec,a);const p=1/(m+v+d);return r=v*p,a=d*p,e.copy(n).addScaledVector(ss,r).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Rt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Ul(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=ta(r,o,t+1/3),this.g=ta(r,o,t),this.b=ta(r,o,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=hn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return pe.fromWorkingColorSpace(Je.copy(this),t),Math.round(Ye(Je.r*255,0,255))*65536+Math.round(Ye(Je.g*255,0,255))*256+Math.round(Ye(Je.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(Je.copy(this),e);const n=Je.r,s=Je.g,o=Je.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(s-o)/u+(s<o?6:0);break;case s:l=(o-n)/u+2;break;case o:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=hn){pe.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,s=Je.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Wo);const n=uo(fi.h,Wo.h,e),s=uo(fi.s,Wo.s,e),o=uo(fi.l,Wo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Rt;Rt.NAMES=tf;let fp=0;class Ls extends Ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Xi(),this.name="",this.blending=gs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=La,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ge extends Ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new I,Xo=new gt;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ac,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),o=rn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ac&&(t.usage=this.usage),t}}class ef extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nf extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dp=0;const yn=new xe,ea=new Ze,rs=new I,dn=new $i,$s=new $i,qe=new I;class He extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?nf:ef)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ae().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return ea.lookAt(t),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new he(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];dn.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ro);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(dn.min,$s.min),dn.expandByPoint(qe),qe.addVectors(dn.max,$s.max),dn.expandByPoint(qe)):(dn.expandByPoint($s.min),dn.expandByPoint($s.max))}dn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)qe.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(qe));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(t,c),qe.add(rs)),s=Math.max(s,n.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new I,l[w]=new I;const c=new I,h=new I,u=new I,d=new gt,f=new gt,g=new gt,v=new I,m=new I;function p(w,M,y){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(o,w),f.fromBufferAttribute(o,M),g.fromBufferAttribute(o,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[w].add(v),a[M].add(v),a[y].add(v),l[w].add(m),l[M].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let w=0,M=_.length;w<M;++w){const y=_[w],A=y.start,O=y.count;for(let C=A,z=A+O;C<z;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const S=new I,x=new I,D=new I,b=new I;function T(w){D.fromBufferAttribute(s,w),b.copy(D);const M=a[w];S.copy(M),S.sub(D.multiplyScalar(D.dot(M))).normalize(),x.crossVectors(b,M);const A=x.dot(l[w])<0?-1:1;r.setXYZW(w,S.x,S.y,S.z,A)}for(let w=0,M=_.length;w<M;++w){const y=_[w],A=y.start,O=y.count;for(let C=A,z=A+O;C<z;C+=3)T(t.getX(C+0)),T(t.getX(C+1)),T(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,o=new I,r=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(s,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new He,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tc=new xe,Ei=new op,$o=new Ro,Ac=new I,qo=new I,Yo=new I,Ko=new I,na=new I,Zo=new I,Rc=new I,jo=new I;class Qt extends Ze{constructor(t=new He,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Zo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(na.fromBufferAttribute(u,t),r?Zo.addScaledVector(na,h):Zo.addScaledVector(na.sub(e),h))}e.add(Zo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(o),Ei.copy(t.ray).recast(t.near),!($o.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere($o,Ac)===null||Ei.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(Tc.copy(o).invert(),Ei.copy(t.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,D=S;x<D;x+=3){const b=a.getX(x),T=a.getX(x+1),w=a.getX(x+2);s=Jo(this,p,t,n,c,h,u,b,T,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Jo(this,r,t,n,c,h,u,_,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,D=S;x<D;x+=3){const b=x,T=x+1,w=x+2;s=Jo(this,p,t,n,c,h,u,b,T,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,S=m+1,x=m+2;s=Jo(this,r,t,n,c,h,u,_,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function pp(i,t,e,n,s,o,r,a){let l;if(t.side===ln?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===yi,a),l===null)return null;jo.copy(a),jo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:i}}function Jo(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,qo),i.getVertexPosition(l,Yo),i.getVertexPosition(c,Ko);const h=pp(i,t,e,n,qo,Yo,Ko,Rc);if(h){const u=new I;Dn.getBarycoord(Rc,qo,Yo,Ko,u),s&&(h.uv=Dn.getInterpolatedAttribute(s,a,l,c,u,new gt)),o&&(h.uv1=Dn.getInterpolatedAttribute(o,a,l,c,u,new gt)),r&&(h.normal=Dn.getInterpolatedAttribute(r,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new I,materialIndex:0};Dn.getNormal(qo,Yo,Ko,d.normal),h.face=d,h.barycoord=u}return h}class Xt extends He{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(v,m,p,_,S,x,D,b,T,w,M){const y=x/T,A=D/w,O=x/2,C=D/2,z=b/2,F=T+1,U=w+1;let H=0,N=0;const X=new I;for(let et=0;et<U;et++){const lt=et*A-C;for(let ct=0;ct<F;ct++){const dt=ct*y-O;X[v]=dt*_,X[m]=lt*S,X[p]=z,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[p]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(ct/T),u.push(1-et/w),H+=1}}for(let et=0;et<w;et++)for(let lt=0;lt<T;lt++){const ct=d+lt+F*et,dt=d+lt+F*(et+1),k=d+(lt+1)+F*(et+1),Y=d+(lt+1)+F*et;l.push(ct,dt,Y),l.push(dt,k,Y),N+=6}a.addGroup(f,N,M),f+=N,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Es(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){const t={};for(let e=0;e<i.length;e++){const n=Es(i[e]);for(const s in n)t[s]=n[s]}return t}function mp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Mo={clone:Es,merge:an};var gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends Ls{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class of extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new I,Cc=new gt,Pc=new gt;class mn extends of{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Pc),e.subVectors(Pc,Cc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const as=-90,ls=1;class xp extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(as,ls,t,e);s.layers=this.layers,this.add(s);const o=new mn(as,ls,t,e);o.layers=this.layers,this.add(o);const r=new mn(as,ls,t,e);r.layers=this.layers,this.add(r);const a=new mn(as,ls,t,e);a.layers=this.layers,this.add(a);const l=new mn(as,ls,t,e);l.layers=this.layers,this.add(l);const c=new mn(as,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rf extends nn{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _p extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xt(5,5,5),o=new Be({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ni});o.uniforms.tEquirect.value=e;const r=new Qt(s,o),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=Hn),new xp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const ia=new I,yp=new I,Mp=new ae;class Ni{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ia.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ia),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mp.getNormalMatrix(t),s=this.coplanarPoint(ia).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Ro,Qo=new I;class Fl{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,o=new Ni,r=new Ni){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],S=s[14],x=s[15];if(n[0].setComponents(l-o,d-c,m-f,x-p).normalize(),n[1].setComponents(l+o,d+c,m+f,x+p).normalize(),n[2].setComponents(l+r,d+h,m+g,x+_).normalize(),n[3].setComponents(l-r,d-h,m-g,x-_).normalize(),n[4].setComponents(l-a,d-u,m-v,x-S).normalize(),e===ei)n[5].setComponents(l+a,d+u,m+v,x+S).normalize();else if(e===Mr)n[5].setComponents(a,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(t){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function af(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Sp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class Mi extends He{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*d-r;for(let S=0;S<c;S++){const x=S*u-o;g.push(x,-_,0),v.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const S=_+c*p,x=_+c*(p+1),D=_+1+c*(p+1),b=_+1+c*p;f.push(S,x,b),f.push(x,D,b)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.widthSegments,t.heightSegments)}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cp=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$p=`#define PI 3.141592653589793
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
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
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
#endif`,M0=`struct PhysicalMaterial {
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
}`,S0=`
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define TOON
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
}`,Km=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:bp,alphahash_pars_fragment:wp,alphamap_fragment:Ep,alphamap_pars_fragment:Tp,alphatest_fragment:Ap,alphatest_pars_fragment:Rp,aomap_fragment:Cp,aomap_pars_fragment:Pp,batching_pars_vertex:Lp,batching_vertex:Dp,begin_vertex:Ip,beginnormal_vertex:Np,bsdfs:Up,iridescence_fragment:Fp,bumpmap_pars_fragment:Op,clipping_planes_fragment:zp,clipping_planes_pars_fragment:Bp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Gp,color_fragment:Hp,color_pars_fragment:Vp,color_pars_vertex:Wp,color_vertex:Xp,common:$p,cube_uv_reflection_fragment:qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Kp,displacementmap_vertex:Zp,emissivemap_fragment:jp,emissivemap_pars_fragment:Jp,colorspace_fragment:Qp,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:o0,fog_vertex:r0,fog_pars_vertex:a0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:u0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:v0,lights_phong_fragment:x0,lights_phong_pars_fragment:_0,lights_physical_fragment:y0,lights_physical_pars_fragment:M0,lights_fragment_begin:S0,lights_fragment_maps:b0,lights_fragment_end:w0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:P0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:N0,morphinstance_vertex:U0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:z0,morphtarget_vertex:B0,normal_fragment_begin:k0,normal_fragment_maps:G0,normal_pars_fragment:H0,normal_pars_vertex:V0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:q0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:K0,opaque_fragment:Z0,packing:j0,premultiplied_alpha_fragment:J0,project_vertex:Q0,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:om,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:fm,specularmap_pars_fragment:dm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:vm,uv_pars_fragment:xm,uv_pars_vertex:_m,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:bm,backgroundCube_vert:wm,backgroundCube_frag:Em,cube_vert:Tm,cube_frag:Am,depth_vert:Rm,depth_frag:Cm,distanceRGBA_vert:Pm,distanceRGBA_frag:Lm,equirect_vert:Dm,equirect_frag:Im,linedashed_vert:Nm,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:zm,meshlambert_frag:Bm,meshmatcap_vert:km,meshmatcap_frag:Gm,meshnormal_vert:Hm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:$m,meshphysical_frag:qm,meshtoon_vert:Ym,meshtoon_frag:Km,points_vert:Zm,points_frag:jm,shadow_vert:Jm,shadow_frag:Qm,sprite_vert:tg,sprite_frag:eg},Dt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Gn={basic:{uniforms:an([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:an([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:an([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:an([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:an([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:an([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:an([Dt.points,Dt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:an([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:an([Dt.common,Dt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:an([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:an([Dt.sprite,Dt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:an([Dt.common,Dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:an([Dt.lights,Dt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Gn.physical={uniforms:an([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const tr={r:0,b:0,g:0},Ai=new En,ng=new xe;function ig(i,t,e,n,s,o,r){const a=new Rt(0);let l=o===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?e:t).get(S)),S}function v(_){let S=!1;const x=g(_);x===null?p(a,l):x&&x.isColor&&(p(x,1),S=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,S){const x=g(S);x&&(x.isCubeTexture||x.mapping===wr)?(h===void 0&&(h=new Qt(new Xt(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Es(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ai.copy(S.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(Ai)),h.material.toneMapped=pe.getTransfer(x.colorSpace)!==Ee,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Qt(new Mi(2,2),new Be({name:"BackgroundMaterial",uniforms:Es(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=pe.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,S){_.getRGB(tr,sf(i)),n.buffers.color.setClear(tr.r,tr.g,tr.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:v,addToRenderList:m}}function sg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let o=s,r=!1;function a(y,A,O,C,z){let F=!1;const U=u(C,O,A);o!==U&&(o=U,c(o.object)),F=f(y,C,O,z),F&&g(y,C,O,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,x(y,A,O,C),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,A,O){const C=O.wireframe===!0;let z=n[y.id];z===void 0&&(z={},n[y.id]=z);let F=z[A.id];F===void 0&&(F={},z[A.id]=F);let U=F[C];return U===void 0&&(U=d(l()),F[C]=U),U}function d(y){const A=[],O=[],C=[];for(let z=0;z<e;z++)A[z]=0,O[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:O,attributeDivisors:C,object:y,attributes:{},index:null}}function f(y,A,O,C){const z=o.attributes,F=A.attributes;let U=0;const H=O.getAttributes();for(const N in H)if(H[N].location>=0){const et=z[N];let lt=F[N];if(lt===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),et===void 0||et.attribute!==lt||lt&&et.data!==lt.data)return!0;U++}return o.attributesNum!==U||o.index!==C}function g(y,A,O,C){const z={},F=A.attributes;let U=0;const H=O.getAttributes();for(const N in H)if(H[N].location>=0){let et=F[N];et===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(et=y.instanceColor));const lt={};lt.attribute=et,et&&et.data&&(lt.data=et.data),z[N]=lt,U++}o.attributes=z,o.attributesNum=U,o.index=C}function v(){const y=o.newAttributes;for(let A=0,O=y.length;A<O;A++)y[A]=0}function m(y){p(y,0)}function p(y,A){const O=o.newAttributes,C=o.enabledAttributes,z=o.attributeDivisors;O[y]=1,C[y]===0&&(i.enableVertexAttribArray(y),C[y]=1),z[y]!==A&&(i.vertexAttribDivisor(y,A),z[y]=A)}function _(){const y=o.newAttributes,A=o.enabledAttributes;for(let O=0,C=A.length;O<C;O++)A[O]!==y[O]&&(i.disableVertexAttribArray(O),A[O]=0)}function S(y,A,O,C,z,F,U){U===!0?i.vertexAttribIPointer(y,A,O,z,F):i.vertexAttribPointer(y,A,O,C,z,F)}function x(y,A,O,C){v();const z=C.attributes,F=O.getAttributes(),U=A.defaultAttributeValues;for(const H in F){const N=F[H];if(N.location>=0){let X=z[H];if(X===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){const et=X.normalized,lt=X.itemSize,ct=t.get(X);if(ct===void 0)continue;const dt=ct.buffer,k=ct.type,Y=ct.bytesPerElement,ft=k===i.INT||k===i.UNSIGNED_INT||X.gpuType===Al;if(X.isInterleavedBufferAttribute){const st=X.data,yt=st.stride,Nt=X.offset;if(st.isInstancedInterleavedBuffer){for(let Mt=0;Mt<N.locationSize;Mt++)p(N.location+Mt,st.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Mt=0;Mt<N.locationSize;Mt++)m(N.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Mt=0;Mt<N.locationSize;Mt++)S(N.location+Mt,lt/N.locationSize,k,et,yt*Y,(Nt+lt/N.locationSize*Mt)*Y,ft)}else{if(X.isInstancedBufferAttribute){for(let st=0;st<N.locationSize;st++)p(N.location+st,X.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let st=0;st<N.locationSize;st++)m(N.location+st);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let st=0;st<N.locationSize;st++)S(N.location+st,lt/N.locationSize,k,et,lt*Y,lt/N.locationSize*st*Y,ft)}}else if(U!==void 0){const et=U[H];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(N.location,et);break;case 3:i.vertexAttrib3fv(N.location,et);break;case 4:i.vertexAttrib4fv(N.location,et);break;default:i.vertexAttrib1fv(N.location,et)}}}}_()}function D(){w();for(const y in n){const A=n[y];for(const O in A){const C=A[O];for(const z in C)h(C[z].object),delete C[z];delete A[O]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const A=n[y.id];for(const O in A){const C=A[O];for(const z in C)h(C[z].object),delete C[z];delete A[O]}delete n[y.id]}function T(y){for(const A in n){const O=n[A];if(O[y.id]===void 0)continue;const C=O[y.id];for(const z in C)h(C[z].object),delete C[z];delete O[y.id]}}function w(){M(),r=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function og(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rg(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==In&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const w=T===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==si&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Vn&&!w)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:D,maxSamples:b}}function ag(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ni,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{const _=o?0:n,S=_*4;let x=p.clippingState||null;l.value=x,x=h(g,d,S,f);for(let D=0;D!==S;++D)x[D]=e[D];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=f;S!==v;++S,x+=4)r.copy(u[S]).applyMatrix4(_,a),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function lg(i){let t=new WeakMap;function e(r,a){return a===Ba?r.mapping=Ms:a===ka&&(r.mapping=Ss),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Ba||a===ka)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new _p(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Ol extends of{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ds=4,Lc=[.125,.215,.35,.446,.526,.582],Oi=20,sa=new Ol,Dc=new Rt;let oa=null,ra=0,aa=0,la=!1;const Ui=(1+Math.sqrt(5))/2,cs=1/Ui,Ic=[new I(-Ui,cs,0),new I(Ui,cs,0),new I(-cs,0,Ui),new I(cs,0,Ui),new I(0,Ui,-cs),new I(0,Ui,cs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Nc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){oa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oa,ra,aa),this._renderer.xr.enabled=la,t.scissorTest=!1,er(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),la=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:Wn,format:In,colorSpace:Cs,depthBuffer:!1},s=Uc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cg(o)),this._blurMaterial=hg(o,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,sa)}_sceneToCubeUV(t,e,n,s){const a=new mn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Dc),h.toneMapping=_i,h.autoClear=!1;const f=new ge({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Qt(new Xt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Dc),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const S=this._cubeSize;er(s,_*S,p>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ms||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Qt(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;er(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Ic[(s-o-1)%Ic.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Oi-1),v=o/g,m=isFinite(o)?1+Math.floor(h*v):Oi;m>Oi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let _=0;for(let T=0;T<Oi;++T){const w=T/v,M=Math.exp(-w*w/2);p.push(M),T===0?_+=M:T<m&&(_+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const x=this._sizeLods[s],D=3*x*(s>S-ds?s-S+ds:0),b=4*(this._cubeSize-x);er(e,D,b,3*x,2*x),l.setRenderTarget(e),l.render(u,sa)}}function cg(i){const t=[],e=[],n=[];let s=i;const o=i-ds+1+Lc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-ds?l=Lc[r-i+ds-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),S=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,w=b>2?0:-1,M=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];_.set(M,v*g*b),S.set(d,m*g*b);const y=[b,b,b,b,b,b];x.set(y,p*g*b)}const D=new He;D.setAttribute("position",new Ge(_,v)),D.setAttribute("uv",new Ge(S,m)),D.setAttribute("faceIndex",new Ge(x,p)),t.push(D),s>ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uc(i,t,e){const n=new wn(i,t,e);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function er(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hg(i,t,e){const n=new Float32Array(Oi),s=new I(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Fc(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Oc(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function ug(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ba||l===ka,h=l===Ms||l===Ss;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Nc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Nc(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function fg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dg(i,t,e,n){const s={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",r),delete s[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let S=0,x=_.length;S<x;S+=3){const D=_[S+0],b=_[S+1],T=_[S+2];d.push(D,b,b,T,T,D)}}else if(g!==void 0){const _=g.array;v=g.version;for(let S=0,x=_.length/3-1;S<x;S+=3){const D=S+0,b=S+1,T=S+2;d.push(D,b,b,T,T,D)}}else return;const m=new(Zu(d)?nf:ef)(d,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function pg(i,t,e){let n;function s(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,o,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gg(i,t,e){const n=new WeakMap,s=new Te;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let D=a.attributes.position.count*x,b=1;D>t.maxTextureSize&&(b=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const T=new Float32Array(D*b*4*u),w=new Ju(T,D,b,u);w.type=Vn,w.needsUpdate=!0;const M=x*4;for(let A=0;A<u;A++){const O=p[A],C=_[A],z=S[A],F=D*b*4*A;for(let U=0;U<O.count;U++){const H=U*M;g===!0&&(s.fromBufferAttribute(O,U),T[F+H+0]=s.x,T[F+H+1]=s.y,T[F+H+2]=s.z,T[F+H+3]=0),v===!0&&(s.fromBufferAttribute(C,U),T[F+H+4]=s.x,T[F+H+5]=s.y,T[F+H+6]=s.z,T[F+H+7]=0),m===!0&&(s.fromBufferAttribute(z,U),T[F+H+8]=s.x,T[F+H+9]=s.y,T[F+H+10]=s.z,T[F+H+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new gt(D,b)},n.set(a,d),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function vg(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class lf extends nn{constructor(t,e,n,s,o,r,a,l,c,h=vs){if(h!==vs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Gi),n===void 0&&h===ws&&(n=bs),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const cf=new nn,zc=new lf(1,1),hf=new Ju,uf=new ip,ff=new rf,Bc=[],kc=[],Gc=new Float32Array(16),Hc=new Float32Array(9),Vc=new Float32Array(4);function Ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Bc[s];if(o===void 0&&(o=new Float32Array(s),Bc[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Tr(i,t){let e=kc[t];e===void 0&&(e=new Int32Array(t),kc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function Sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,n))return;Vc.set(n),i.uniformMatrix2fv(this.addr,!1,Vc),$e(e,n)}}function bg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,n))return;Hc.set(n),i.uniformMatrix3fv(this.addr,!1,Hc),$e(e,n)}}function wg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Xe(e,n))return;Gc.set(n),i.uniformMatrix4fv(this.addr,!1,Gc),$e(e,n)}}function Eg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function Cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(zc.compareFunction=Ku,o=zc):o=cf,e.setTexture2D(t||o,s)}function Ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function Ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ff,s)}function Fg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hf,s)}function Og(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return yg;case 35666:return Mg;case 35674:return Sg;case 35675:return bg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Tg;case 35668:case 35672:return Ag;case 35669:case 35673:return Rg;case 5125:return Cg;case 36294:return Pg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Fg}}function zg(i,t){i.uniform1fv(this.addr,t)}function Bg(i,t){const e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function kg(i,t){const e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Gg(i,t){const e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function Hg(i,t){const e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vg(i,t){const e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wg(i,t){const e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xg(i,t){i.uniform1iv(this.addr,t)}function $g(i,t){i.uniform2iv(this.addr,t)}function qg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function Kg(i,t){i.uniform1uiv(this.addr,t)}function Zg(i,t){i.uniform2uiv(this.addr,t)}function jg(i,t){i.uniform3uiv(this.addr,t)}function Jg(i,t){i.uniform4uiv(this.addr,t)}function Qg(i,t,e){const n=this.cache,s=t.length,o=Tr(e,s);Xe(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||cf,o[r])}function tv(i,t,e){const n=this.cache,s=t.length,o=Tr(e,s);Xe(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||uf,o[r])}function ev(i,t,e){const n=this.cache,s=t.length,o=Tr(e,s);Xe(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||ff,o[r])}function nv(i,t,e){const n=this.cache,s=t.length,o=Tr(e,s);Xe(n,o)||(i.uniform1iv(this.addr,o),$e(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||hf,o[r])}function iv(i){switch(i){case 5126:return zg;case 35664:return Bg;case 35665:return kg;case 35666:return Gg;case 35674:return Hg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return $g;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Kg;case 36294:return Zg;case 36295:return jg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}class sv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Og(e.type)}}class ov{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}}class rv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ca=/(\w+)(\])?(\[|\.)?/g;function Wc(i,t){i.seq.push(t),i.map[t.id]=t}function av(i,t,e){const n=i.name,s=n.length;for(ca.lastIndex=0;;){const o=ca.exec(n),r=ca.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Wc(e,c===void 0?new sv(a,i,t):new ov(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new rv(a),Wc(e,u)),e=u}}}class vr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);av(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Xc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const lv=37297;let cv=0;function hv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const $c=new ae;function uv(i){pe._getMatrix($c,pe.workingColorSpace,i);const t=`mat3( ${$c.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Er:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+hv(i.getShaderSource(t),r)}else return s}function fv(i,t){const e=uv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dv(i,t){let e;switch(t){case Nu:e="Linear";break;case Uu:e="Reinhard";break;case Fu:e="Cineon";break;case Tl:e="ACESFilmic";break;case Ou:e="AgX";break;case zu:e="Neutral";break;case Md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const nr=new I;function pv(){pe.getLuminanceCoefficients(nr);const i=nr.x.toFixed(4),t=nr.y.toFixed(4),e=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function gv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ao(i){return i!==""}function Yc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(i){return i.replace(xv,yv)}const _v=new Map;function yv(i,t){let e=le[t];if(e===void 0){const n=_v.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ml(e)}const Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(i){return i.replace(Mv,Sv)}function Sv(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function jc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function wv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ev(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Tv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case El:t="ENVMAP_BLENDING_MULTIPLY";break;case _d:t="ENVMAP_BLENDING_MIX";break;case yd:t="ENVMAP_BLENDING_ADD";break}return t}function Av(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Rv(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=bv(e),c=wv(e),h=Ev(e),u=Tv(e),d=Av(e),f=mv(e),g=gv(o),v=s.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ao).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ao).join(`
`),p.length>0&&(p+=`
`)):(m=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[jc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?le.tonemapping_pars_fragment:"",e.toneMapping!==_i?dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,fv("linearToOutputTexel",e.outputColorSpace),pv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),r=ml(r),r=Yc(r,e),r=Kc(r,e),a=ml(a),a=Yc(a,e),a=Kc(a,e),r=Zc(r),a=Zc(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=_+m+r,x=_+p+a,D=Xc(s,s.VERTEX_SHADER,S),b=Xc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,D),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(A){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(v).trim(),C=s.getShaderInfoLog(D).trim(),z=s.getShaderInfoLog(b).trim();let F=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,b);else{const H=qc(s,D,"vertex"),N=qc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+H+`
`+N)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(C===""||z==="")&&(U=!1);U&&(A.diagnostics={runnable:F,programLog:O,vertexShader:{log:C,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(D),s.deleteShader(b),w=new vr(s,v),M=vv(s,v)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,lv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=b,this}let Cv=0;class Pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lv(t),e.set(t,n)),n}}class Lv{constructor(t){this.id=Cv++,this.code=t,this.usedTimes=0}}function Dv(i,t,e,n,s,o,r){const a=new Qu,l=new Pv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,y,A,O,C){const z=O.fog,F=C.geometry,U=M.isMeshStandardMaterial?O.environment:null,H=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),N=H&&H.mapping===wr?H.image.height:null,X=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,lt=et!==void 0?et.length:0;let ct=0;F.morphAttributes.position!==void 0&&(ct=1),F.morphAttributes.normal!==void 0&&(ct=2),F.morphAttributes.color!==void 0&&(ct=3);let dt,k,Y,ft;if(X){const fe=Gn[X];dt=fe.vertexShader,k=fe.fragmentShader}else dt=M.vertexShader,k=M.fragmentShader,l.update(M),Y=l.getVertexShaderID(M),ft=l.getFragmentShaderID(M);const st=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Nt=C.isInstancedMesh===!0,Mt=C.isBatchedMesh===!0,Ot=!!M.map,tt=!!M.matcap,K=!!H,P=!!M.aoMap,ht=!!M.lightMap,ot=!!M.bumpMap,pt=!!M.normalMap,mt=!!M.displacementMap,Ft=!!M.emissiveMap,xt=!!M.metalnessMap,L=!!M.roughnessMap,E=M.anisotropy>0,V=M.clearcoat>0,nt=M.dispersion>0,at=M.iridescence>0,Q=M.sheen>0,Tt=M.transmission>0,St=E&&!!M.anisotropyMap,Ct=V&&!!M.clearcoatMap,ie=V&&!!M.clearcoatNormalMap,rt=V&&!!M.clearcoatRoughnessMap,At=at&&!!M.iridescenceMap,qt=at&&!!M.iridescenceThicknessMap,Kt=Q&&!!M.sheenColorMap,Bt=Q&&!!M.sheenRoughnessMap,jt=!!M.specularMap,oe=!!M.specularColorMap,It=!!M.specularIntensityMap,B=Tt&&!!M.transmissionMap,bt=Tt&&!!M.thicknessMap,it=!!M.gradientMap,Z=!!M.alphaMap,Ut=M.alphaTest>0,Lt=!!M.alphaHash,te=!!M.extensions;let Ce=_i;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ce=i.toneMapping);const Fe={shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:dt,fragmentShader:k,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:ft,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&C._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&C.instanceColor!==null,instancingMorph:Nt&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Cs,alphaToCoverage:!!M.alphaToCoverage,map:Ot,matcap:tt,envMap:K,envMapMode:K&&H.mapping,envMapCubeUVHeight:N,aoMap:P,lightMap:ht,bumpMap:ot,normalMap:pt,displacementMap:d&&mt,emissiveMap:Ft,normalMapObjectSpace:pt&&M.normalMapType===Ed,normalMapTangentSpace:pt&&M.normalMapType===Nl,metalnessMap:xt,roughnessMap:L,anisotropy:E,anisotropyMap:St,clearcoat:V,clearcoatMap:Ct,clearcoatNormalMap:ie,clearcoatRoughnessMap:rt,dispersion:nt,iridescence:at,iridescenceMap:At,iridescenceThicknessMap:qt,sheen:Q,sheenColorMap:Kt,sheenRoughnessMap:Bt,specularMap:jt,specularColorMap:oe,specularIntensityMap:It,transmission:Tt,transmissionMap:B,thicknessMap:bt,gradientMap:it,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:Ut,alphaHash:Lt,combine:M.combine,mapUv:Ot&&v(M.map.channel),aoMapUv:P&&v(M.aoMap.channel),lightMapUv:ht&&v(M.lightMap.channel),bumpMapUv:ot&&v(M.bumpMap.channel),normalMapUv:pt&&v(M.normalMap.channel),displacementMapUv:mt&&v(M.displacementMap.channel),emissiveMapUv:Ft&&v(M.emissiveMap.channel),metalnessMapUv:xt&&v(M.metalnessMap.channel),roughnessMapUv:L&&v(M.roughnessMap.channel),anisotropyMapUv:St&&v(M.anisotropyMap.channel),clearcoatMapUv:Ct&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(M.sheenRoughnessMap.channel),specularMapUv:jt&&v(M.specularMap.channel),specularColorMapUv:oe&&v(M.specularColorMap.channel),specularIntensityMapUv:It&&v(M.specularIntensityMap.channel),transmissionMapUv:B&&v(M.transmissionMap.channel),thicknessMapUv:bt&&v(M.thicknessMap.channel),alphaMapUv:Z&&v(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pt||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Ot||Z),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:yt,skinning:C.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ct,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Ot&&M.map.isVideoTexture===!0&&pe.getTransfer(M.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ft&&M.emissiveMap.isVideoTexture===!0&&pe.getTransfer(M.emissiveMap.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ne,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:te&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&M.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const A in M.defines)y.push(A),y.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(_(y,M),S(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function _(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const y=g[M.type];let A;if(y){const O=Gn[y];A=Mo.clone(O.uniforms)}else A=M.uniforms;return A}function D(M,y){let A;for(let O=0,C=h.length;O<C;O++){const z=h[O];if(z.cacheKey===y){A=z,++A.usedTimes;break}}return A===void 0&&(A=new Rv(i,y,M,o),h.push(A)),A}function b(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:D,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:w}}function Iv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Nv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qc(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Nv),n.length>1&&n.sort(d||Jc),s.length>1&&s.sort(d||Jc)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function Uv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Qc,i.set(n,[r])):s>=o.length?(r=new Qc,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Rt};break;case"SpotLight":e={position:new I,direction:new I,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Ov(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zv=0;function Bv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kv(i){const t=new Fv,e=Ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,o=new xe,r=new xe;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,S=0,x=0,D=0,b=0,T=0;c.sort(Bv);for(let M=0,y=c.length;M<y;M++){const A=c[M],O=A.color,C=A.intensity,z=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=O.r*C,u+=O.g*C,d+=O.b*C;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],C);T++}else if(A.isDirectionalLight){const U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const H=A.shadow,N=e.get(A);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=A.shadow.matrix,_++}n.directional[f]=U,f++}else if(A.isSpotLight){const U=t.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(O).multiplyScalar(C),U.distance=z,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[v]=U;const H=A.shadow;if(A.map&&(n.spotLightMap[D]=A.map,D++,H.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[v]=H.matrix,A.castShadow){const N=e.get(A);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=F,x++}v++}else if(A.isRectAreaLight){const U=t.get(A);U.color.copy(O).multiplyScalar(C),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=U,m++}else if(A.isPointLight){const U=t.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){const H=A.shadow,N=e.get(A);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,N.shadowCameraNear=H.camera.near,N.shadowCameraFar=H.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=U,g++}else if(A.isHemisphereLight){const U=t.get(A);U.skyColor.copy(A.color).multiplyScalar(C),U.groundColor.copy(A.groundColor).multiplyScalar(C),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const w=n.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==v||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==_||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==D||w.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+D-b,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,w.directionalLength=f,w.pointLength=g,w.spotLength=v,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=_,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=D,w.numLightProbes=T,n.version=zv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const S=c[p];if(S.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(S.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function th(i){const t=new kv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Gv(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new th(i),t.set(s,[a])):o>=r.length?(a=new th(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Hv extends Ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vv extends Ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`;function $v(i,t,e){let n=new Fl;const s=new gt,o=new gt,r=new Te,a=new Hv({depthPacking:wd}),l=new Vv,c={},h=e.maxTextureSize,u={[yi]:ln,[ln]:yi,[Ne]:Ne},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new He;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let p=this.type;this.render=function(b,T,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ni),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const C=p!==Qn&&this.type===Qn,z=p===Qn&&this.type!==Qn;for(let F=0,U=b.length;F<U;F++){const H=b[F],N=H.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const X=N.getFrameExtents();if(s.multiply(X),o.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/X.x),s.x=o.x*X.x,N.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/X.y),s.y=o.y*X.y,N.mapSize.y=o.y)),N.map===null||C===!0||z===!0){const lt=this.type!==Qn?{minFilter:gn,magFilter:gn}:{};N.map!==null&&N.map.dispose(),N.map=new wn(s.x,s.y,lt),N.map.texture.name=H.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const et=N.getViewportCount();for(let lt=0;lt<et;lt++){const ct=N.getViewport(lt);r.set(o.x*ct.x,o.y*ct.y,o.x*ct.z,o.y*ct.w),O.viewport(r),N.updateMatrices(H,lt),n=N.getFrustum(),x(T,w,N.camera,H,this.type)}N.isPointLightShadow!==!0&&this.type===Qn&&_(N,w),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,A)};function _(b,T){const w=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new wn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,w,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,w,f,v,null)}function S(b,T,w,M){let y=null;const A=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)y=A;else if(y=w.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=y.uuid,C=T.uuid;let z=c[O];z===void 0&&(z={},c[O]=z);let F=z[C];F===void 0&&(F=y.clone(),z[C]=F,T.addEventListener("dispose",D)),y=F}if(y.visible=T.visible,y.wireframe=T.wireframe,M===Qn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=i.properties.get(y);O.light=w}return y}function x(b,T,w,M,y){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Qn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const C=t.update(b),z=b.material;if(Array.isArray(z)){const F=C.groups;for(let U=0,H=F.length;U<H;U++){const N=F[U],X=z[N.materialIndex];if(X&&X.visible){const et=S(b,X,M,y);b.onBeforeShadow(i,b,T,w,C,et,N),i.renderBufferDirect(w,null,C,et,b,N),b.onAfterShadow(i,b,T,w,C,et,N)}}}else if(z.visible){const F=S(b,z,M,y);b.onBeforeShadow(i,b,T,w,C,F,null),i.renderBufferDirect(w,null,C,F,b,null),b.onAfterShadow(i,b,T,w,C,F,null)}}const O=b.children;for(let C=0,z=O.length;C<z;C++)x(O[C],T,w,M,y)}function D(b){b.target.removeEventListener("dispose",D);for(const w in c){const M=c[w],y=b.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const qv={[Da]:Ia,[Na]:Oa,[Ua]:za,[ys]:Fa,[Ia]:Da,[Oa]:Na,[za]:Ua,[Fa]:ys};function Yv(i,t){function e(){let B=!1;const bt=new Te;let it=null;const Z=new Te(0,0,0,0);return{setMask:function(Ut){it!==Ut&&!B&&(i.colorMask(Ut,Ut,Ut,Ut),it=Ut)},setLocked:function(Ut){B=Ut},setClear:function(Ut,Lt,te,Ce,Fe){Fe===!0&&(Ut*=Ce,Lt*=Ce,te*=Ce),bt.set(Ut,Lt,te,Ce),Z.equals(bt)===!1&&(i.clearColor(Ut,Lt,te,Ce),Z.copy(bt))},reset:function(){B=!1,it=null,Z.set(-1,0,0,0)}}}function n(){let B=!1,bt=!1,it=null,Z=null,Ut=null;return{setReversed:function(Lt){if(bt!==Lt){const te=t.get("EXT_clip_control");bt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const Ce=Ut;Ut=null,this.setClear(Ce)}bt=Lt},getReversed:function(){return bt},setTest:function(Lt){Lt?st(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Lt){it!==Lt&&!B&&(i.depthMask(Lt),it=Lt)},setFunc:function(Lt){if(bt&&(Lt=qv[Lt]),Z!==Lt){switch(Lt){case Da:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=Lt}},setLocked:function(Lt){B=Lt},setClear:function(Lt){Ut!==Lt&&(bt&&(Lt=1-Lt),i.clearDepth(Lt),Ut=Lt)},reset:function(){B=!1,it=null,Z=null,Ut=null,bt=!1}}}function s(){let B=!1,bt=null,it=null,Z=null,Ut=null,Lt=null,te=null,Ce=null,Fe=null;return{setTest:function(fe){B||(fe?st(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(fe){bt!==fe&&!B&&(i.stencilMask(fe),bt=fe)},setFunc:function(fe,cn,vn){(it!==fe||Z!==cn||Ut!==vn)&&(i.stencilFunc(fe,cn,vn),it=fe,Z=cn,Ut=vn)},setOp:function(fe,cn,vn){(Lt!==fe||te!==cn||Ce!==vn)&&(i.stencilOp(fe,cn,vn),Lt=fe,te=cn,Ce=vn)},setLocked:function(fe){B=fe},setClear:function(fe){Fe!==fe&&(i.clearStencil(fe),Fe=fe)},reset:function(){B=!1,bt=null,it=null,Z=null,Ut=null,Lt=null,te=null,Ce=null,Fe=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,S=null,x=null,D=null,b=null,T=new Rt(0,0,0),w=0,M=!1,y=null,A=null,O=null,C=null,z=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,H=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(N)[1]),U=H>=1):N.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),U=H>=2);let X=null,et={};const lt=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),dt=new Te().fromArray(lt),k=new Te().fromArray(ct);function Y(B,bt,it,Z){const Ut=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(B,Lt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<it;te++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(bt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Lt}const ft={};ft[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ft[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ft[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),st(i.DEPTH_TEST),r.setFunc(ys),ot(!1),pt(ic),st(i.CULL_FACE),P(ni);function st(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function yt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Nt(B,bt){return u[B]!==bt?(i.bindFramebuffer(B,bt),u[B]=bt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function Mt(B,bt){let it=f,Z=!1;if(B){it=d.get(bt),it===void 0&&(it=[],d.set(bt,it));const Ut=B.textures;if(it.length!==Ut.length||it[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,te=Ut.length;Lt<te;Lt++)it[Lt]=i.COLOR_ATTACHMENT0+Lt;it.length=Ut.length,Z=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,Z=!0);Z&&i.drawBuffers(it)}function Ot(B){return g!==B?(i.useProgram(B),g=B,!0):!1}const tt={[Fi]:i.FUNC_ADD,[nd]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};tt[sd]=i.MIN,tt[od]=i.MAX;const K={[rd]:i.ZERO,[ad]:i.ONE,[ld]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[pd]:i.SRC_ALPHA_SATURATE,[fd]:i.DST_COLOR,[hd]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[md]:i.CONSTANT_COLOR,[gd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function P(B,bt,it,Z,Ut,Lt,te,Ce,Fe,fe){if(B===ni){v===!0&&(yt(i.BLEND),v=!1);return}if(v===!1&&(st(i.BLEND),v=!0),B!==ed){if(B!==m||fe!==M){if((p!==Fi||x!==Fi)&&(i.blendEquation(i.FUNC_ADD),p=Fi,x=Fi),fe)switch(B){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,S=null,D=null,b=null,T.set(0,0,0),w=0,m=B,M=fe}return}Ut=Ut||bt,Lt=Lt||it,te=te||Z,(bt!==p||Ut!==x)&&(i.blendEquationSeparate(tt[bt],tt[Ut]),p=bt,x=Ut),(it!==_||Z!==S||Lt!==D||te!==b)&&(i.blendFuncSeparate(K[it],K[Z],K[Lt],K[te]),_=it,S=Z,D=Lt,b=te),(Ce.equals(T)===!1||Fe!==w)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Fe),T.copy(Ce),w=Fe),m=B,M=!1}function ht(B,bt){B.side===Ne?yt(i.CULL_FACE):st(i.CULL_FACE);let it=B.side===ln;bt&&(it=!it),ot(it),B.blending===gs&&B.transparent===!1?P(ni):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const Z=B.stencilWrite;a.setTest(Z),Z&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(B){y!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),y=B)}function pt(B){B!==Qf?(st(i.CULL_FACE),B!==A&&(B===ic?i.cullFace(i.BACK):B===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),A=B}function mt(B){B!==O&&(U&&i.lineWidth(B),O=B)}function Ft(B,bt,it){B?(st(i.POLYGON_OFFSET_FILL),(C!==bt||z!==it)&&(i.polygonOffset(bt,it),C=bt,z=it)):yt(i.POLYGON_OFFSET_FILL)}function xt(B){B?st(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function L(B){B===void 0&&(B=i.TEXTURE0+F-1),X!==B&&(i.activeTexture(B),X=B)}function E(B,bt,it){it===void 0&&(X===null?it=i.TEXTURE0+F-1:it=X);let Z=et[it];Z===void 0&&(Z={type:void 0,texture:void 0},et[it]=Z),(Z.type!==B||Z.texture!==bt)&&(X!==it&&(i.activeTexture(it),X=it),i.bindTexture(B,bt||ft[B]),Z.type=B,Z.texture=bt)}function V(){const B=et[X];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qt(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Kt(B){dt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),dt.copy(B))}function Bt(B){k.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),k.copy(B))}function jt(B,bt){let it=c.get(bt);it===void 0&&(it=new WeakMap,c.set(bt,it));let Z=it.get(B);Z===void 0&&(Z=i.getUniformBlockIndex(bt,B.name),it.set(B,Z))}function oe(B,bt){const Z=c.get(bt).get(B);l.get(bt)!==Z&&(i.uniformBlockBinding(bt,Z,B.__bindingPointIndex),l.set(bt,Z))}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,et={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,S=null,x=null,D=null,b=null,T=new Rt(0,0,0),w=0,M=!1,y=null,A=null,O=null,C=null,z=null,dt.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:st,disable:yt,bindFramebuffer:Nt,drawBuffers:Mt,useProgram:Ot,setBlending:P,setMaterial:ht,setFlipSided:ot,setCullFace:pt,setLineWidth:mt,setPolygonOffset:Ft,setScissorTest:xt,activeTexture:L,bindTexture:E,unbindTexture:V,compressedTexImage2D:nt,compressedTexImage3D:at,texImage2D:At,texImage3D:qt,updateUBOMapping:jt,uniformBlockBinding:oe,texStorage2D:ie,texStorage3D:rt,texSubImage2D:Q,texSubImage3D:Tt,compressedTexSubImage2D:St,compressedTexSubImage3D:Ct,scissor:Kt,viewport:Bt,reset:It}}function eh(i,t,e,n){const s=Kv(n);switch(e){case Vu:return i*t;case Xu:return i*t;case $u:return i*t*2;case Pl:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case qu:return i*t*2/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case Wu:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:case $a:return Math.max(i,16)*Math.max(t,8)/4;case Va:case Xa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gr:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yu:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kv(i){switch(i){case si:case ku:return{byteLength:1,components:1};case _o:case Gu:case Wn:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case Gi:case Al:case Vn:return{byteLength:4,components:1};case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zv(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,E){return f?new OffscreenCanvas(L,E):Sr("canvas")}function v(L,E,V){let nt=1;const at=xt(L);if((at.width>V||at.height>V)&&(nt=V/Math.max(at.width,at.height)),nt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Q=Math.floor(nt*at.width),Tt=Math.floor(nt*at.height);u===void 0&&(u=g(Q,Tt));const St=E?g(Q,Tt):u;return St.width=Q,St.height=Tt,St.getContext("2d").drawImage(L,0,0,Q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Q+"x"+Tt+")."),St}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,E,V,nt,at=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=E;if(E===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),E===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){const Tt=at?Er:pe.getTransfer(nt);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Tt===Ee?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(L,E){let V;return L?E===null||E===Gi||E===bs?V=i.DEPTH24_STENCIL8:E===Vn?V=i.DEPTH32F_STENCIL8:E===_o&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gi||E===bs?V=i.DEPTH_COMPONENT24:E===Vn?V=i.DEPTH_COMPONENT32F:E===_o&&(V=i.DEPTH_COMPONENT16),V}function D(L,E){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==gn&&L.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function b(L){const E=L.target;E.removeEventListener("dispose",b),w(E),E.isVideoTexture&&h.delete(E)}function T(L){const E=L.target;E.removeEventListener("dispose",T),y(E)}function w(L){const E=n.get(L);if(E.__webglInit===void 0)return;const V=L.source,nt=d.get(V);if(nt){const at=nt[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&M(L),Object.keys(nt).length===0&&d.delete(V)}n.remove(L)}function M(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const V=L.source,nt=d.get(V);delete nt[E.__cacheKey],r.memory.textures--}function y(L){const E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let at=0;at<E.__webglFramebuffer[nt].length;at++)i.deleteFramebuffer(E.__webglFramebuffer[nt][at]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=L.textures;for(let nt=0,at=V.length;nt<at;nt++){const Q=n.get(V[nt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(V[nt])}n.remove(L)}let A=0;function O(){A=0}function C(){const L=A;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),A+=1,L}function z(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function F(L,E){const V=n.get(L);if(L.isVideoTexture&&mt(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(V,L,E);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function U(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){k(V,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function H(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){k(V,L,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function N(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){Y(V,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}const X={[Ga]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},et={[gn]:i.NEAREST,[Sd]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Fr]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},lt={[Td]:i.NEVER,[Dd]:i.ALWAYS,[Ad]:i.LESS,[Ku]:i.LEQUAL,[Rd]:i.EQUAL,[Ld]:i.GEQUAL,[Cd]:i.GREATER,[Pd]:i.NOTEQUAL};function ct(L,E){if(E.type===Vn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Hn||E.magFilter===Fr||E.magFilter===Fo||E.magFilter===zi||E.minFilter===Hn||E.minFilter===Fr||E.minFilter===Fo||E.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,X[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,X[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,X[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,et[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,et[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===gn||E.minFilter!==Fo&&E.minFilter!==zi||E.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function dt(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",b));const nt=E.source;let at=d.get(nt);at===void 0&&(at={},d.set(nt,at));const Q=z(E);if(Q!==L.__cacheKey){at[Q]===void 0&&(at[Q]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),at[Q].usedTimes++;const Tt=at[L.__cacheKey];Tt!==void 0&&(at[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(E)),L.__cacheKey=Q,L.__webglTexture=at[Q].texture}return V}function k(L,E,V){let nt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=i.TEXTURE_3D);const at=dt(L,E),Q=E.source;e.bindTexture(nt,L.__webglTexture,i.TEXTURE0+V);const Tt=n.get(Q);if(Q.version!==Tt.__version||at===!0){e.activeTexture(i.TEXTURE0+V);const St=pe.getPrimaries(pe.workingColorSpace),Ct=E.colorSpace===gi?null:pe.getPrimaries(E.colorSpace),ie=E.colorSpace===gi||St===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let rt=v(E.image,!1,s.maxTextureSize);rt=Ft(E,rt);const At=o.convert(E.format,E.colorSpace),qt=o.convert(E.type);let Kt=S(E.internalFormat,At,qt,E.colorSpace,E.isVideoTexture);ct(nt,E);let Bt;const jt=E.mipmaps,oe=E.isVideoTexture!==!0,It=Tt.__version===void 0||at===!0,B=Q.dataReady,bt=D(E,rt);if(E.isDepthTexture)Kt=x(E.format===ws,E.type),It&&(oe?e.texStorage2D(i.TEXTURE_2D,1,Kt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,rt.width,rt.height,0,At,qt,null));else if(E.isDataTexture)if(jt.length>0){oe&&It&&e.texStorage2D(i.TEXTURE_2D,bt,Kt,jt[0].width,jt[0].height);for(let it=0,Z=jt.length;it<Z;it++)Bt=jt[it],oe?B&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Bt.width,Bt.height,At,qt,Bt.data):e.texImage2D(i.TEXTURE_2D,it,Kt,Bt.width,Bt.height,0,At,qt,Bt.data);E.generateMipmaps=!1}else oe?(It&&e.texStorage2D(i.TEXTURE_2D,bt,Kt,rt.width,rt.height),B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,At,qt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,rt.width,rt.height,0,At,qt,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){oe&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Kt,jt[0].width,jt[0].height,rt.depth);for(let it=0,Z=jt.length;it<Z;it++)if(Bt=jt[it],E.format!==In)if(At!==null)if(oe){if(B)if(E.layerUpdates.size>0){const Ut=eh(Bt.width,Bt.height,E.format,E.type);for(const Lt of E.layerUpdates){const te=Bt.data.subarray(Lt*Ut/Bt.data.BYTES_PER_ELEMENT,(Lt+1)*Ut/Bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Lt,Bt.width,Bt.height,1,At,te)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Bt.width,Bt.height,rt.depth,At,Bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Kt,Bt.width,Bt.height,rt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?B&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Bt.width,Bt.height,rt.depth,At,qt,Bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Kt,Bt.width,Bt.height,rt.depth,0,At,qt,Bt.data)}else{oe&&It&&e.texStorage2D(i.TEXTURE_2D,bt,Kt,jt[0].width,jt[0].height);for(let it=0,Z=jt.length;it<Z;it++)Bt=jt[it],E.format!==In?At!==null?oe?B&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Bt.width,Bt.height,At,Bt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Kt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?B&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Bt.width,Bt.height,At,qt,Bt.data):e.texImage2D(i.TEXTURE_2D,it,Kt,Bt.width,Bt.height,0,At,qt,Bt.data)}else if(E.isDataArrayTexture)if(oe){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Kt,rt.width,rt.height,rt.depth),B)if(E.layerUpdates.size>0){const it=eh(rt.width,rt.height,E.format,E.type);for(const Z of E.layerUpdates){const Ut=rt.data.subarray(Z*it/rt.data.BYTES_PER_ELEMENT,(Z+1)*it/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,rt.width,rt.height,1,At,qt,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,At,qt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,rt.width,rt.height,rt.depth,0,At,qt,rt.data);else if(E.isData3DTexture)oe?(It&&e.texStorage3D(i.TEXTURE_3D,bt,Kt,rt.width,rt.height,rt.depth),B&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,At,qt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,rt.width,rt.height,rt.depth,0,At,qt,rt.data);else if(E.isFramebufferTexture){if(It)if(oe)e.texStorage2D(i.TEXTURE_2D,bt,Kt,rt.width,rt.height);else{let it=rt.width,Z=rt.height;for(let Ut=0;Ut<bt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Kt,it,Z,0,At,qt,null),it>>=1,Z>>=1}}else if(jt.length>0){if(oe&&It){const it=xt(jt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Kt,it.width,it.height)}for(let it=0,Z=jt.length;it<Z;it++)Bt=jt[it],oe?B&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,At,qt,Bt):e.texImage2D(i.TEXTURE_2D,it,Kt,At,qt,Bt);E.generateMipmaps=!1}else if(oe){if(It){const it=xt(rt);e.texStorage2D(i.TEXTURE_2D,bt,Kt,it.width,it.height)}B&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,qt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,At,qt,rt);m(E)&&p(nt),Tt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Y(L,E,V){if(E.image.length!==6)return;const nt=dt(L,E),at=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);const Q=n.get(at);if(at.version!==Q.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);const Tt=pe.getPrimaries(pe.workingColorSpace),St=E.colorSpace===gi?null:pe.getPrimaries(E.colorSpace),Ct=E.colorSpace===gi||Tt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const ie=E.isCompressedTexture||E.image[0].isCompressedTexture,rt=E.image[0]&&E.image[0].isDataTexture,At=[];for(let Z=0;Z<6;Z++)!ie&&!rt?At[Z]=v(E.image[Z],!0,s.maxCubemapSize):At[Z]=rt?E.image[Z].image:E.image[Z],At[Z]=Ft(E,At[Z]);const qt=At[0],Kt=o.convert(E.format,E.colorSpace),Bt=o.convert(E.type),jt=S(E.internalFormat,Kt,Bt,E.colorSpace),oe=E.isVideoTexture!==!0,It=Q.__version===void 0||nt===!0,B=at.dataReady;let bt=D(E,qt);ct(i.TEXTURE_CUBE_MAP,E);let it;if(ie){oe&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,qt.width,qt.height);for(let Z=0;Z<6;Z++){it=At[Z].mipmaps;for(let Ut=0;Ut<it.length;Ut++){const Lt=it[Ut];E.format!==In?Kt!==null?oe?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut,0,0,Lt.width,Lt.height,Kt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut,jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut,0,0,Lt.width,Lt.height,Kt,Bt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut,jt,Lt.width,Lt.height,0,Kt,Bt,Lt.data)}}}else{if(it=E.mipmaps,oe&&It){it.length>0&&bt++;const Z=xt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(rt){oe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,At[Z].width,At[Z].height,Kt,Bt,At[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,jt,At[Z].width,At[Z].height,0,Kt,Bt,At[Z].data);for(let Ut=0;Ut<it.length;Ut++){const te=it[Ut].image[Z].image;oe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut+1,0,0,te.width,te.height,Kt,Bt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut+1,jt,te.width,te.height,0,Kt,Bt,te.data)}}else{oe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Kt,Bt,At[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,jt,Kt,Bt,At[Z]);for(let Ut=0;Ut<it.length;Ut++){const Lt=it[Ut];oe?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut+1,0,0,Kt,Bt,Lt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ut+1,jt,Kt,Bt,Lt.image[Z])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Q.__version=at.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function ft(L,E,V,nt,at,Q){const Tt=o.convert(V.format,V.colorSpace),St=o.convert(V.type),Ct=S(V.internalFormat,Tt,St,V.colorSpace),ie=n.get(E),rt=n.get(V);if(rt.__renderTarget=E,!ie.__hasExternalTextures){const At=Math.max(1,E.width>>Q),qt=Math.max(1,E.height>>Q);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,Ct,At,qt,E.depth,0,Tt,St,null):e.texImage2D(at,Q,Ct,At,qt,0,Tt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),pt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,at,rt.__webglTexture,0,ot(E)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,at,rt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(L,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const nt=E.depthTexture,at=nt&&nt.isDepthTexture?nt.type:null,Q=x(E.stencilBuffer,at),Tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=ot(E);pt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,Q,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,L)}else{const nt=E.textures;for(let at=0;at<nt.length;at++){const Q=nt[at],Tt=o.convert(Q.format,Q.colorSpace),St=o.convert(Q.type),Ct=S(Q.internalFormat,Tt,St,Q.colorSpace),ie=ot(E);V&&pt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Ct,E.width,E.height):pt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,Ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(E.depthTexture);nt.__renderTarget=E,(!nt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);const at=nt.__webglTexture,Q=ot(E);if(E.depthTexture.format===vs)pt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(E.depthTexture.format===ws)pt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Nt(L){const E=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const nt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){const at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",at)};nt.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=nt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");yt(E.__webglFramebuffer,L)}else if(V){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=i.createRenderbuffer(),st(E.__webglDepthbuffer[nt],L,!1);else{const at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),st(E.__webglDepthbuffer,L,!1);else{const nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(L,E,V){const nt=n.get(L);E!==void 0&&ft(nt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Nt(L)}function Ot(L){const E=L.texture,V=n.get(L),nt=n.get(E);L.addEventListener("dispose",T);const at=L.textures,Q=L.isWebGLCubeRenderTarget===!0,Tt=at.length>1;if(Tt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=E.version,r.memory.textures++),Q){V.__webglFramebuffer=[];for(let St=0;St<6;St++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[St]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)V.__webglFramebuffer[St][Ct]=i.createFramebuffer()}else V.__webglFramebuffer[St]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let St=0;St<E.mipmaps.length;St++)V.__webglFramebuffer[St]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let St=0,Ct=at.length;St<Ct;St++){const ie=n.get(at[St]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&pt(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let St=0;St<at.length;St++){const Ct=at[St];V.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[St]);const ie=o.convert(Ct.format,Ct.colorSpace),rt=o.convert(Ct.type),At=S(Ct.internalFormat,ie,rt,Ct.colorSpace,L.isXRRenderTarget===!0),qt=ot(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,At,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,V.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),st(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),ct(i.TEXTURE_CUBE_MAP,E);for(let St=0;St<6;St++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)ft(V.__webglFramebuffer[St][Ct],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ct);else ft(V.__webglFramebuffer[St],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let St=0,Ct=at.length;St<Ct;St++){const ie=at[St],rt=n.get(ie);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),ct(i.TEXTURE_2D,ie),ft(V.__webglFramebuffer,L,ie,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(ie)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(St=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,nt.__webglTexture),ct(St,E),E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)ft(V.__webglFramebuffer[Ct],L,E,i.COLOR_ATTACHMENT0,St,Ct);else ft(V.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,St,0);m(E)&&p(St),e.unbindTexture()}L.depthBuffer&&Nt(L)}function tt(L){const E=L.textures;for(let V=0,nt=E.length;V<nt;V++){const at=E[V];if(m(at)){const Q=_(L),Tt=n.get(at).__webglTexture;e.bindTexture(Q,Tt),p(Q),e.unbindTexture()}}}const K=[],P=[];function ht(L){if(L.samples>0){if(pt(L)===!1){const E=L.textures,V=L.width,nt=L.height;let at=i.COLOR_BUFFER_BIT;const Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(L),St=E.length>1;if(St)for(let Ct=0;Ct<E.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ct=0;Ct<E.length;Ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ct]);const ie=n.get(E[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,V,nt,0,0,V,nt,at,i.NEAREST),l===!0&&(K.length=0,P.length=0,K.push(i.COLOR_ATTACHMENT0+Ct),L.depthBuffer&&L.resolveDepthBuffer===!1&&(K.push(Q),P.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Ct=0;Ct<E.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ct]);const ie=n.get(E[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ot(L){return Math.min(s.maxSamples,L.samples)}function pt(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(L){const E=r.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function Ft(L,E){const V=L.colorSpace,nt=L.format,at=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Cs&&V!==gi&&(pe.getTransfer(V)===Ee?(nt!==In||at!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=O,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=N,this.rebindTextures=Mt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=pt}function jv(i,t){function e(n,s=gi){let o;const r=pe.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.BYTE;if(n===Gu)return i.SHORT;if(n===_o)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===In)return i.RGBA;if(n===Xu)return i.LUMINANCE;if(n===$u)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===qu)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===fr||n===dr||n===pr||n===mr)if(r===Ee)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===fr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===fr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Wa||n===Xa||n===$a)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Va)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===Ka)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===qa||n===Ya)return r===Ee?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ka)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===ja||n===Ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===ol||n===rl||n===al||n===ll||n===cl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Za)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return r===Ee?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gr||n===hl||n===ul)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===gr)return r===Ee?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yu||n===fl||n===dl||n===pl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===gr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Jv extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ye extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qv={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`;class n1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new nn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Be({vertexShader:t1,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i1 extends Ps{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new n1,m=e.getContextAttributes();let p=null,_=null;const S=[],x=[],D=new gt;let b=null;const T=new mn;T.viewport=new Te;const w=new mn;w.viewport=new Te;const M=[T,w],y=new Jv;let A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Y=S[k];return Y===void 0&&(Y=new ha,S[k]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(k){let Y=S[k];return Y===void 0&&(Y=new ha,S[k]=Y),Y.getGripSpace()},this.getHand=function(k){let Y=S[k];return Y===void 0&&(Y=new ha,S[k]=Y),Y.getHandSpace()};function C(k){const Y=x.indexOf(k.inputSource);if(Y===-1)return;const ft=S[Y];ft!==void 0&&(ft.update(k.inputSource,k.frame,c||r),ft.dispatchEvent({type:k.type,data:k.inputSource}))}function z(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",F);for(let k=0;k<S.length;k++){const Y=x[k];Y!==null&&(x[k]=null,S[k].disconnect(Y))}A=null,O=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",z),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new wn(f.framebufferWidth,f.framebufferHeight,{format:In,type:si,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,ft=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=m.stencil?ws:vs,ft=m.stencil?bs:Gi);const yt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:o};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new wn(d.textureWidth,d.textureHeight,{format:In,type:si,depthTexture:new lf(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(k){for(let Y=0;Y<k.removed.length;Y++){const ft=k.removed[Y],st=x.indexOf(ft);st>=0&&(x[st]=null,S[st].disconnect(ft))}for(let Y=0;Y<k.added.length;Y++){const ft=k.added[Y];let st=x.indexOf(ft);if(st===-1){for(let Nt=0;Nt<S.length;Nt++)if(Nt>=x.length){x.push(ft),st=Nt;break}else if(x[Nt]===null){x[Nt]=ft,st=Nt;break}if(st===-1)break}const yt=S[st];yt&&yt.connect(ft)}}const U=new I,H=new I;function N(k,Y,ft){U.setFromMatrixPosition(Y.matrixWorld),H.setFromMatrixPosition(ft.matrixWorld);const st=U.distanceTo(H),yt=Y.projectionMatrix.elements,Nt=ft.projectionMatrix.elements,Mt=yt[14]/(yt[10]-1),Ot=yt[14]/(yt[10]+1),tt=(yt[9]+1)/yt[5],K=(yt[9]-1)/yt[5],P=(yt[8]-1)/yt[0],ht=(Nt[8]+1)/Nt[0],ot=Mt*P,pt=Mt*ht,mt=st/(-P+ht),Ft=mt*-P;if(Y.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ft),k.translateZ(mt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),yt[10]===-1)k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const xt=Mt+mt,L=Ot+mt,E=ot-Ft,V=pt+(st-Ft),nt=tt*Ot/L*xt,at=K*Ot/L*xt;k.projectionMatrix.makePerspective(E,V,nt,at,xt,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function X(k,Y){Y===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Y.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Y=k.near,ft=k.far;v.texture!==null&&(v.depthNear>0&&(Y=v.depthNear),v.depthFar>0&&(ft=v.depthFar)),y.near=w.near=T.near=Y,y.far=w.far=T.far=ft,(A!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,O=y.far),T.layers.mask=k.layers.mask|2,w.layers.mask=k.layers.mask|4,y.layers.mask=T.layers.mask|w.layers.mask;const st=k.parent,yt=y.cameras;X(y,st);for(let Nt=0;Nt<yt.length;Nt++)X(yt[Nt],st);yt.length===2?N(y,T,w):y.projectionMatrix.copy(T.projectionMatrix),et(k,y,st)};function et(k,Y,ft){ft===null?k.matrix.copy(Y.matrixWorld):(k.matrix.copy(ft.matrixWorld),k.matrix.invert(),k.matrix.multiply(Y.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=yo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let lt=null;function ct(k,Y){if(h=Y.getViewerPose(c||r),g=Y,h!==null){const ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let st=!1;ft.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let Nt=0;Nt<ft.length;Nt++){const Mt=ft[Nt];let Ot=null;if(f!==null)Ot=f.getViewport(Mt);else{const K=u.getViewSubImage(d,Mt);Ot=K.viewport,Nt===0&&(t.setRenderTargetTextures(_,K.colorTexture,d.ignoreDepthValues?void 0:K.depthStencilTexture),t.setRenderTarget(_))}let tt=M[Nt];tt===void 0&&(tt=new mn,tt.layers.enable(Nt),tt.viewport=new Te,M[Nt]=tt),tt.matrix.fromArray(Mt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Mt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Nt===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(tt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const Nt=u.getDepthInformation(ft[0]);Nt&&Nt.isValid&&Nt.texture&&v.init(t,Nt,s.renderState)}}for(let ft=0;ft<S.length;ft++){const st=x[ft],yt=S[ft];st!==null&&yt!==void 0&&yt.update(st,Y,c||r)}lt&&lt(k,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const dt=new af;dt.setAnimationLoop(ct),this.setAnimationLoop=function(k){lt=k},this.dispose=function(){}}}const Ri=new En,s1=new xe;function o1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),S=_.envMap,x=_.envMapRotation;S&&(m.envMap.value=S,Ri.copy(x),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),m.envMapRotation.value.setFromMatrix4(s1.makeRotationFromEuler(Ri)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r1(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){const x=S.program;n.uniformBlockBinding(_,x)}function c(_,S){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));const D=S.program;n.updateUBOMapping(_,D);const b=t.render.frame;o[_.id]!==b&&(d(_),o[_.id]=b)}function h(_){const S=u();_.__bindingPointIndex=S;const x=i.createBuffer(),D=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,D,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const S=s[_.id],x=_.uniforms,D=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,T=x.length;b<T;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,y=w.length;M<y;M++){const A=w[M];if(f(A,b,M,D)===!0){const O=A.__offset,C=Array.isArray(A.value)?A.value:[A.value];let z=0;for(let F=0;F<C.length;F++){const U=C[F],H=v(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,O+z,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,z),z+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,S,x,D){const b=_.value,T=S+"_"+x;if(D[T]===void 0)return typeof b=="number"||typeof b=="boolean"?D[T]=b:D[T]=b.clone(),!0;{const w=D[T];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return D[T]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(_){const S=_.uniforms;let x=0;const D=16;for(let T=0,w=S.length;T<w;T++){const M=Array.isArray(S[T])?S[T]:[S[T]];for(let y=0,A=M.length;y<A;y++){const O=M[y],C=Array.isArray(O.value)?O.value:[O.value];for(let z=0,F=C.length;z<F;z++){const U=C[z],H=v(U),N=x%D,X=N%H.boundary,et=N+X;x+=X,et!==0&&D-et<H.storage&&(x+=D-et),O.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=H.storage}}}const b=x%D;return b>0&&(x+=D-b),_.__size=x,_.__cache={},this}function v(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function m(_){const S=_.target;S.removeEventListener("dispose",m);const x=r.indexOf(S.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class a1{constructor(t={}){const{canvas:e=Kd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=_i,this.toneMappingExposure=1;const x=this;let D=!1,b=0,T=0,w=null,M=-1,y=null;const A=new Te,O=new Te;let C=null;const z=new Rt(0);let F=0,U=e.width,H=e.height,N=1,X=null,et=null;const lt=new Te(0,0,U,H),ct=new Te(0,0,U,H);let dt=!1;const k=new Fl;let Y=!1,ft=!1;const st=new xe,yt=new xe,Nt=new I,Mt=new Te,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function K(){return w===null?N:1}let P=n;function ht(R,W){return e.getContext(R,W)}try{const R={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wl}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),P===null){const W="webgl2";if(P=ht(W,R),P===null)throw ht(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ot,pt,mt,Ft,xt,L,E,V,nt,at,Q,Tt,St,Ct,ie,rt,At,qt,Kt,Bt,jt,oe,It,B;function bt(){ot=new fg(P),ot.init(),oe=new jv(P,ot),pt=new rg(P,ot,t,oe),mt=new Yv(P,ot),pt.reverseDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),Ft=new mg(P),xt=new Iv,L=new Zv(P,ot,mt,xt,pt,oe,Ft),E=new lg(x),V=new ug(x),nt=new Sp(P),It=new sg(P,nt),at=new dg(P,nt,Ft,It),Q=new vg(P,at,nt,Ft),Kt=new gg(P,pt,L),rt=new ag(xt),Tt=new Dv(x,E,V,ot,pt,It,rt),St=new o1(x,xt),Ct=new Uv,ie=new Gv(ot),qt=new ig(x,E,V,mt,Q,f,l),At=new $v(x,Q,pt),B=new r1(P,Ft,pt,mt),Bt=new og(P,ot,Ft),jt=new pg(P,ot,Ft),Ft.programs=Tt.programs,x.capabilities=pt,x.extensions=ot,x.properties=xt,x.renderLists=Ct,x.shadowMap=At,x.state=mt,x.info=Ft}bt();const it=new i1(x,P);this.xr=it,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const R=ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(U,H,!1))},this.getSize=function(R){return R.set(U,H)},this.setSize=function(R,W,j=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,H=W,e.width=Math.floor(R*N),e.height=Math.floor(W*N),j===!0&&(e.style.width=R+"px",e.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(U*N,H*N).floor()},this.setDrawingBufferSize=function(R,W,j){U=R,H=W,N=j,e.width=Math.floor(R*j),e.height=Math.floor(W*j),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(lt)},this.setViewport=function(R,W,j,J){R.isVector4?lt.set(R.x,R.y,R.z,R.w):lt.set(R,W,j,J),mt.viewport(A.copy(lt).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(ct)},this.setScissor=function(R,W,j,J){R.isVector4?ct.set(R.x,R.y,R.z,R.w):ct.set(R,W,j,J),mt.scissor(O.copy(ct).multiplyScalar(N).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(R){mt.setScissorTest(dt=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(R=!0,W=!0,j=!0){let J=0;if(R){let $=!1;if(w!==null){const wt=w.texture.format;$=wt===Il||wt===Dl||wt===Ll}if($){const wt=w.texture.type,Pt=wt===si||wt===Gi||wt===_o||wt===bs||wt===Rl||wt===Cl,Gt=qt.getClearColor(),kt=qt.getClearAlpha(),ee=Gt.r,se=Gt.g,Ht=Gt.b;Pt?(g[0]=ee,g[1]=se,g[2]=Ht,g[3]=kt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=ee,v[1]=se,v[2]=Ht,v[3]=kt,P.clearBufferiv(P.COLOR,0,v))}else J|=P.COLOR_BUFFER_BIT}W&&(J|=P.DEPTH_BUFFER_BIT),j&&(J|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Ct.dispose(),ie.dispose(),xt.dispose(),E.dispose(),V.dispose(),Q.dispose(),It.dispose(),B.dispose(),Tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Os),it.removeEventListener("sessionend",oi),Fn.stop()};function Z(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const R=Ft.autoReset,W=At.enabled,j=At.autoUpdate,J=At.needsUpdate,$=At.type;bt(),Ft.autoReset=R,At.enabled=W,At.autoUpdate=j,At.needsUpdate=J,At.type=$}function Lt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function te(R){const W=R.target;W.removeEventListener("dispose",te),Ce(W)}function Ce(R){Fe(R),xt.remove(R)}function Fe(R){const W=xt.get(R).programs;W!==void 0&&(W.forEach(function(j){Tt.releaseProgram(j)}),R.isShaderMaterial&&Tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,j,J,$,wt){W===null&&(W=Ot);const Pt=$.isMesh&&$.matrixWorld.determinant()<0,Gt=ks(R,W,j,J,$);mt.setMaterial(J,Pt);let kt=j.index,ee=1;if(J.wireframe===!0){if(kt=at.getWireframeAttribute(j),kt===void 0)return;ee=2}const se=j.drawRange,Ht=j.attributes.position;let de=se.start*ee,Me=(se.start+se.count)*ee;wt!==null&&(de=Math.max(de,wt.start*ee),Me=Math.min(Me,(wt.start+wt.count)*ee)),kt!==null?(de=Math.max(de,0),Me=Math.min(Me,kt.count)):Ht!=null&&(de=Math.max(de,0),Me=Math.min(Me,Ht.count));const be=Me-de;if(be<0||be===1/0)return;It.setup($,J,Gt,j,kt);let Oe,ue=Bt;if(kt!==null&&(Oe=nt.get(kt),ue=jt,ue.setIndex(Oe)),$.isMesh)J.wireframe===!0?(mt.setLineWidth(J.wireframeLinewidth*K()),ue.setMode(P.LINES)):ue.setMode(P.TRIANGLES);else if($.isLine){let Vt=J.linewidth;Vt===void 0&&(Vt=1),mt.setLineWidth(Vt*K()),$.isLineSegments?ue.setMode(P.LINES):$.isLineLoop?ue.setMode(P.LINE_LOOP):ue.setMode(P.LINE_STRIP)}else $.isPoints?ue.setMode(P.POINTS):$.isSprite&&ue.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ue.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ue.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Vt=$._multiDrawStarts,xn=$._multiDrawCounts,re=$._multiDrawCount,on=kt?nt.get(kt).bytesPerElement:1,$n=xt.get(J).currentProgram.getUniforms();for(let G=0;G<re;G++)$n.setValue(P,"_gl_DrawID",G),ue.render(Vt[G]/on,xn[G])}else if($.isInstancedMesh)ue.renderInstances(de,be,$.count);else if(j.isInstancedBufferGeometry){const Vt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,xn=Math.min(j.instanceCount,Vt);ue.renderInstances(de,be,xn)}else ue.render(de,be)};function fe(R,W,j){R.transparent===!0&&R.side===Ne&&R.forceSinglePass===!1?(R.side=ln,R.needsUpdate=!0,ri(R,W,j),R.side=yi,R.needsUpdate=!0,ri(R,W,j),R.side=Ne):ri(R,W,j)}this.compile=function(R,W,j=null){j===null&&(j=R),p=ie.get(j),p.init(W),S.push(p),j.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),R!==j&&R.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();const J=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const wt=$.material;if(wt)if(Array.isArray(wt))for(let Pt=0;Pt<wt.length;Pt++){const Gt=wt[Pt];fe(Gt,j,$),J.add(Gt)}else fe(wt,j,$),J.add(wt)}),S.pop(),p=null,J},this.compileAsync=function(R,W,j=null){const J=this.compile(R,W,j);return new Promise($=>{function wt(){if(J.forEach(function(Pt){xt.get(Pt).currentProgram.isReady()&&J.delete(Pt)}),J.size===0){$(R);return}setTimeout(wt,10)}ot.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let cn=null;function vn(R){cn&&cn(R)}function Os(){Fn.stop()}function oi(){Fn.start()}const Fn=new af;Fn.setAnimationLoop(vn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(R){cn=R,it.setAnimationLoop(R),R===null?Fn.stop():Fn.start()},it.addEventListener("sessionstart",Os),it.addEventListener("sessionend",oi),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(W),W=it.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,W,w),p=ie.get(R,S.length),p.init(W),S.push(p),yt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k.setFromProjectionMatrix(yt),ft=this.localClippingEnabled,Y=rt.init(this.clippingPlanes,ft),m=Ct.get(R,_.length),m.init(),_.push(m),it.enabled===!0&&it.isPresenting===!0){const wt=x.xr.getDepthSensingMesh();wt!==null&&zs(wt,W,-1/0,x.sortObjects)}zs(R,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(X,et),tt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,tt&&qt.addToRenderList(m,R),this.info.render.frame++,Y===!0&&rt.beginShadows();const j=p.state.shadowsArray;At.render(j,R,W),Y===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,$=m.transmissive;if(p.setupLights(),W.isArrayCamera){const wt=W.cameras;if($.length>0)for(let Pt=0,Gt=wt.length;Pt<Gt;Pt++){const kt=wt[Pt];Bs(J,$,R,kt)}tt&&qt.render(R);for(let Pt=0,Gt=wt.length;Pt<Gt;Pt++){const kt=wt[Pt];Si(m,R,kt,kt.viewport)}}else $.length>0&&Bs(J,$,R,W),tt&&qt.render(R),Si(m,R,W);w!==null&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(x,R,W),It.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],Y===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function zs(R,W,j,J){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||k.intersectsSprite(R)){J&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);const Pt=Q.update(R),Gt=R.material;Gt.visible&&m.push(R,Pt,Gt,j,Mt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||k.intersectsObject(R))){const Pt=Q.update(R),Gt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Mt.copy(Pt.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(Gt)){const kt=Pt.groups;for(let ee=0,se=kt.length;ee<se;ee++){const Ht=kt[ee],de=Gt[Ht.materialIndex];de&&de.visible&&m.push(R,Pt,de,j,Mt.z,Ht)}}else Gt.visible&&m.push(R,Pt,Gt,j,Mt.z,null)}}const wt=R.children;for(let Pt=0,Gt=wt.length;Pt<Gt;Pt++)zs(wt[Pt],W,j,J)}function Si(R,W,j,J){const $=R.opaque,wt=R.transmissive,Pt=R.transparent;p.setupLightsView(j),Y===!0&&rt.setGlobalState(x.clippingPlanes,j),J&&mt.viewport(A.copy(J)),$.length>0&&Tn($,W,j),wt.length>0&&Tn(wt,W,j),Pt.length>0&&Tn(Pt,W,j),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Bs(R,W,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new wn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Wn:si,minFilter:zi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));const wt=p.state.transmissionRenderTarget[J.id],Pt=J.viewport||A;wt.setSize(Pt.z,Pt.w);const Gt=x.getRenderTarget();x.setRenderTarget(wt),x.getClearColor(z),F=x.getClearAlpha(),F<1&&x.setClearColor(16777215,.5),x.clear(),tt&&qt.render(j);const kt=x.toneMapping;x.toneMapping=_i;const ee=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Y===!0&&rt.setGlobalState(x.clippingPlanes,J),Tn(R,j,J),L.updateMultisampleRenderTarget(wt),L.updateRenderTargetMipmap(wt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Ht=0,de=W.length;Ht<de;Ht++){const Me=W[Ht],be=Me.object,Oe=Me.geometry,ue=Me.material,Vt=Me.group;if(ue.side===Ne&&be.layers.test(J.layers)){const xn=ue.side;ue.side=ln,ue.needsUpdate=!0,Lo(be,j,J,Oe,ue,Vt),ue.side=xn,ue.needsUpdate=!0,se=!0}}se===!0&&(L.updateMultisampleRenderTarget(wt),L.updateRenderTargetMipmap(wt))}x.setRenderTarget(Gt),x.setClearColor(z,F),ee!==void 0&&(J.viewport=ee),x.toneMapping=kt}function Tn(R,W,j){const J=W.isScene===!0?W.overrideMaterial:null;for(let $=0,wt=R.length;$<wt;$++){const Pt=R[$],Gt=Pt.object,kt=Pt.geometry,ee=J===null?Pt.material:J,se=Pt.group;Gt.layers.test(j.layers)&&Lo(Gt,W,j,kt,ee,se)}}function Lo(R,W,j,J,$,wt){R.onBeforeRender(x,W,j,J,$,wt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(x,W,j,J,R,wt),$.transparent===!0&&$.side===Ne&&$.forceSinglePass===!1?($.side=ln,$.needsUpdate=!0,x.renderBufferDirect(j,W,J,$,R,wt),$.side=yi,$.needsUpdate=!0,x.renderBufferDirect(j,W,J,$,R,wt),$.side=Ne):x.renderBufferDirect(j,W,J,$,R,wt),R.onAfterRender(x,W,j,J,$,wt)}function ri(R,W,j){W.isScene!==!0&&(W=Ot);const J=xt.get(R),$=p.state.lights,wt=p.state.shadowsArray,Pt=$.state.version,Gt=Tt.getParameters(R,$.state,wt,W,j),kt=Tt.getProgramCacheKey(Gt);let ee=J.programs;J.environment=R.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(R.isMeshStandardMaterial?V:E).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,ee===void 0&&(R.addEventListener("dispose",te),ee=new Map,J.programs=ee);let se=ee.get(kt);if(se!==void 0){if(J.currentProgram===se&&J.lightsStateVersion===Pt)return Ve(R,Gt),se}else Gt.uniforms=Tt.getUniforms(R),R.onBeforeCompile(Gt,x),se=Tt.acquireProgram(Gt,kt),ee.set(kt,se),J.uniforms=Gt.uniforms;const Ht=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=rt.uniform),Ve(R,Gt),J.needsLights=Do(R),J.lightsStateVersion=Pt,J.needsLights&&(Ht.ambientLightColor.value=$.state.ambient,Ht.lightProbe.value=$.state.probe,Ht.directionalLights.value=$.state.directional,Ht.directionalLightShadows.value=$.state.directionalShadow,Ht.spotLights.value=$.state.spot,Ht.spotLightShadows.value=$.state.spotShadow,Ht.rectAreaLights.value=$.state.rectArea,Ht.ltc_1.value=$.state.rectAreaLTC1,Ht.ltc_2.value=$.state.rectAreaLTC2,Ht.pointLights.value=$.state.point,Ht.pointLightShadows.value=$.state.pointShadow,Ht.hemisphereLights.value=$.state.hemi,Ht.directionalShadowMap.value=$.state.directionalShadowMap,Ht.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ht.spotShadowMap.value=$.state.spotShadowMap,Ht.spotLightMatrix.value=$.state.spotLightMatrix,Ht.spotLightMap.value=$.state.spotLightMap,Ht.pointShadowMap.value=$.state.pointShadowMap,Ht.pointShadowMatrix.value=$.state.pointShadowMatrix),J.currentProgram=se,J.uniformsList=null,se}function Yi(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=vr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Ve(R,W){const j=xt.get(R);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function ks(R,W,j,J,$){W.isScene!==!0&&(W=Ot),L.resetTextureUnits();const wt=W.fog,Pt=J.isMeshStandardMaterial?W.environment:null,Gt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Cs,kt=(J.isMeshStandardMaterial?V:E).get(J.envMap||Pt),ee=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,se=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ht=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,Me=!!j.morphAttributes.color;let be=_i;J.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(be=x.toneMapping);const Oe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ue=Oe!==void 0?Oe.length:0,Vt=xt.get(J),xn=p.state.lights;if(Y===!0&&(ft===!0||R!==y)){const Yt=R===y&&J.id===M;rt.setState(J,R,Yt)}let re=!1;J.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==xn.state.version||Vt.outputColorSpace!==Gt||$.isBatchedMesh&&Vt.batching===!1||!$.isBatchedMesh&&Vt.batching===!0||$.isBatchedMesh&&Vt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Vt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Vt.instancing===!1||!$.isInstancedMesh&&Vt.instancing===!0||$.isSkinnedMesh&&Vt.skinning===!1||!$.isSkinnedMesh&&Vt.skinning===!0||$.isInstancedMesh&&Vt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Vt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Vt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Vt.instancingMorph===!1&&$.morphTexture!==null||Vt.envMap!==kt||J.fog===!0&&Vt.fog!==wt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==rt.numPlanes||Vt.numIntersection!==rt.numIntersection)||Vt.vertexAlphas!==ee||Vt.vertexTangents!==se||Vt.morphTargets!==Ht||Vt.morphNormals!==de||Vt.morphColors!==Me||Vt.toneMapping!==be||Vt.morphTargetsCount!==ue)&&(re=!0):(re=!0,Vt.__version=J.version);let on=Vt.currentProgram;re===!0&&(on=ri(J,W,$));let $n=!1,G=!1,q=!1;const vt=on.getUniforms(),Wt=Vt.uniforms;if(mt.useProgram(on.program)&&($n=!0,G=!0,q=!0),J.id!==M&&(M=J.id,G=!0),$n||y!==R){mt.buffers.depth.getReversed()?(st.copy(R.projectionMatrix),jd(st),Jd(st),vt.setValue(P,"projectionMatrix",st)):vt.setValue(P,"projectionMatrix",R.projectionMatrix),vt.setValue(P,"viewMatrix",R.matrixWorldInverse);const _t=vt.map.cameraPosition;_t!==void 0&&_t.setValue(P,Nt.setFromMatrixPosition(R.matrixWorld)),pt.logarithmicDepthBuffer&&vt.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&vt.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,G=!0,q=!0)}if($.isSkinnedMesh){vt.setOptional(P,$,"bindMatrix"),vt.setOptional(P,$,"bindMatrixInverse");const Yt=$.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),vt.setValue(P,"boneTexture",Yt.boneTexture,L))}$.isBatchedMesh&&(vt.setOptional(P,$,"batchingTexture"),vt.setValue(P,"batchingTexture",$._matricesTexture,L),vt.setOptional(P,$,"batchingIdTexture"),vt.setValue(P,"batchingIdTexture",$._indirectTexture,L),vt.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&vt.setValue(P,"batchingColorTexture",$._colorsTexture,L));const Jt=j.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&Kt.update($,j,on),(G||Vt.receiveShadow!==$.receiveShadow)&&(Vt.receiveShadow=$.receiveShadow,vt.setValue(P,"receiveShadow",$.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Wt.envMap.value=kt,Wt.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(Wt.envMapIntensity.value=W.environmentIntensity),G&&(vt.setValue(P,"toneMappingExposure",x.toneMappingExposure),Vt.needsLights&&Ur(Wt,q),wt&&J.fog===!0&&St.refreshFogUniforms(Wt,wt),St.refreshMaterialUniforms(Wt,J,N,H,p.state.transmissionRenderTarget[R.id]),vr.upload(P,Yi(Vt),Wt,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(vr.upload(P,Yi(Vt),Wt,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&vt.setValue(P,"center",$.center),vt.setValue(P,"modelViewMatrix",$.modelViewMatrix),vt.setValue(P,"normalMatrix",$.normalMatrix),vt.setValue(P,"modelMatrix",$.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Yt=J.uniformsGroups;for(let _t=0,We=Yt.length;_t<We;_t++){const Pe=Yt[_t];B.update(Pe,on),B.bind(Pe,on)}}return on}function Ur(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Do(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,W,j){xt.get(R.texture).__webglTexture=W,xt.get(R.depthTexture).__webglTexture=j;const J=xt.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){const j=xt.get(R);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,j=0){w=R,b=W,T=j;let J=!0,$=null,wt=!1,Pt=!1;if(R){const kt=xt.get(R);if(kt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(P.FRAMEBUFFER,null),J=!1;else if(kt.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(kt.__hasExternalTextures)L.rebindTextures(R,xt.get(R.texture).__webglTexture,xt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ht=R.depthTexture;if(kt.__boundDepthTexture!==Ht){if(Ht!==null&&xt.has(Ht)&&(R.width!==Ht.image.width||R.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const ee=R.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Pt=!0);const se=xt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[W])?$=se[W][j]:$=se[W],wt=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?$=xt.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?$=se[j]:$=se,A.copy(R.viewport),O.copy(R.scissor),C=R.scissorTest}else A.copy(lt).multiplyScalar(N).floor(),O.copy(ct).multiplyScalar(N).floor(),C=dt;if(mt.bindFramebuffer(P.FRAMEBUFFER,$)&&J&&mt.drawBuffers(R,$),mt.viewport(A),mt.scissor(O),mt.setScissorTest(C),wt){const kt=xt.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+W,kt.__webglTexture,j)}else if(Pt){const kt=xt.get(R.texture),ee=W||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,kt.__webglTexture,j||0,ee)}M=-1},this.readRenderTargetPixels=function(R,W,j,J,$,wt,Pt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Gt=Gt[Pt]),Gt){mt.bindFramebuffer(P.FRAMEBUFFER,Gt);try{const kt=R.texture,ee=kt.format,se=kt.type;if(!pt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-J&&j>=0&&j<=R.height-$&&P.readPixels(W,j,J,$,oe.convert(ee),oe.convert(se),wt)}finally{const kt=w!==null?xt.get(w).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(R,W,j,J,$,wt,Pt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=xt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Gt=Gt[Pt]),Gt){const kt=R.texture,ee=kt.format,se=kt.type;if(!pt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-J&&j>=0&&j<=R.height-$){mt.bindFramebuffer(P.FRAMEBUFFER,Gt);const Ht=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.bufferData(P.PIXEL_PACK_BUFFER,wt.byteLength,P.STREAM_READ),P.readPixels(W,j,J,$,oe.convert(ee),oe.convert(se),0);const de=w!==null?xt.get(w).__webglFramebuffer:null;mt.bindFramebuffer(P.FRAMEBUFFER,de);const Me=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Zd(P,Me,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ht),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,wt),P.deleteBuffer(Ht),P.deleteSync(Me),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,j=0){R.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);const J=Math.pow(2,-j),$=Math.floor(R.image.width*J),wt=Math.floor(R.image.height*J),Pt=W!==null?W.x:0,Gt=W!==null?W.y:0;L.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,j,0,0,Pt,Gt,$,wt),mt.unbindTexture()},this.copyTextureToTexture=function(R,W,j=null,J=null,$=0){R.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],W=arguments[2],$=arguments[3]||0,j=null);let wt,Pt,Gt,kt,ee,se,Ht,de,Me;const be=R.isCompressedTexture?R.mipmaps[$]:R.image;j!==null?(wt=j.max.x-j.min.x,Pt=j.max.y-j.min.y,Gt=j.isBox3?j.max.z-j.min.z:1,kt=j.min.x,ee=j.min.y,se=j.isBox3?j.min.z:0):(wt=be.width,Pt=be.height,Gt=be.depth||1,kt=0,ee=0,se=0),J!==null?(Ht=J.x,de=J.y,Me=J.z):(Ht=0,de=0,Me=0);const Oe=oe.convert(W.format),ue=oe.convert(W.type);let Vt;W.isData3DTexture?(L.setTexture3D(W,0),Vt=P.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),Vt=P.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),Vt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,W.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,W.unpackAlignment);const xn=P.getParameter(P.UNPACK_ROW_LENGTH),re=P.getParameter(P.UNPACK_IMAGE_HEIGHT),on=P.getParameter(P.UNPACK_SKIP_PIXELS),$n=P.getParameter(P.UNPACK_SKIP_ROWS),G=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,ee),P.pixelStorei(P.UNPACK_SKIP_IMAGES,se);const q=R.isDataArrayTexture||R.isData3DTexture,vt=W.isDataArrayTexture||W.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Wt=xt.get(R),Jt=xt.get(W),Yt=xt.get(Wt.__renderTarget),_t=xt.get(Jt.__renderTarget);mt.bindFramebuffer(P.READ_FRAMEBUFFER,Yt.__webglFramebuffer),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let We=0;We<Gt;We++)q&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(R).__webglTexture,$,se+We),R.isDepthTexture?(vt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(W).__webglTexture,$,Me+We),P.blitFramebuffer(kt,ee,wt,Pt,Ht,de,wt,Pt,P.DEPTH_BUFFER_BIT,P.NEAREST)):vt?P.copyTexSubImage3D(Vt,$,Ht,de,Me+We,kt,ee,wt,Pt):P.copyTexSubImage2D(Vt,$,Ht,de,Me+We,kt,ee,wt,Pt);mt.bindFramebuffer(P.READ_FRAMEBUFFER,null),mt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else vt?R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Vt,$,Ht,de,Me,wt,Pt,Gt,Oe,ue,be.data):W.isCompressedArrayTexture?P.compressedTexSubImage3D(Vt,$,Ht,de,Me,wt,Pt,Gt,Oe,be.data):P.texSubImage3D(Vt,$,Ht,de,Me,wt,Pt,Gt,Oe,ue,be):R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,$,Ht,de,wt,Pt,Oe,ue,be.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,$,Ht,de,be.width,be.height,Oe,be.data):P.texSubImage2D(P.TEXTURE_2D,$,Ht,de,wt,Pt,Oe,ue,be);P.pixelStorei(P.UNPACK_ROW_LENGTH,xn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,re),P.pixelStorei(P.UNPACK_SKIP_PIXELS,on),P.pixelStorei(P.UNPACK_SKIP_ROWS,$n),P.pixelStorei(P.UNPACK_SKIP_IMAGES,G),$===0&&W.generateMipmaps&&P.generateMipmap(Vt),mt.unbindTexture()},this.copyTextureToTexture3D=function(R,W,j=null,J=null,$=0){return R.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,R=arguments[2],W=arguments[3],$=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,W,j,J,$)},this.initRenderTarget=function(R){xt.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),mt.unbindTexture()},this.resetState=function(){b=0,T=0,w=null,mt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}class l1 extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class c1 extends nn{constructor(t=null,e=1,n=1,s,o,r,a,l,c=gn,h=gn,u,d){super(null,r,a,l,c,h,s,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class br extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hs=new xe,nh=new xe,ir=[],ih=new $i,h1=new xe,qs=new Qt,Ys=new Ro;class Ts extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),ih.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(ih)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ro),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Ys.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,hs),nh.multiplyMatrices(n,hs),qs.matrixWorld=nh,qs.raycast(t,ir);for(let r=0,a=ir.length;r<a;r++){const l=ir[r];l.instanceId=o,l.object=this,e.push(l)}ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new c1(new Float32Array(s*this.count),s,this.count,Pl,Vn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class u1 extends nn{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],d=n[s+1]-h,f=(r-h)/d;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new gt:new I);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,s=[],o=[],r=[],a=new I,l=new xe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new I)}o[0]=new I,r[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Ye(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bl extends Xn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class f1 extends Bl{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function kl(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,s(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const sr=new I,ua=new kl,fa=new kl,da=new kl;class d1 extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(sr.subVectors(s[0],s[1]).add(s[0]),c=sr);const u=s[a%o],d=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(sr.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=sr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ua.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),da.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ua.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),da.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ua.calc(l),fa.calc(l),da.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function p1(i,t){const e=1-i;return e*e*t}function m1(i,t){return 2*(1-i)*i*t}function g1(i,t){return i*i*t}function fo(i,t,e,n){return p1(i,t)+m1(i,e)+g1(i,n)}function v1(i,t){const e=1-i;return e*e*e*t}function x1(i,t){const e=1-i;return 3*e*e*i*t}function _1(i,t){return 3*(1-i)*i*i*t}function y1(i,t){return i*i*i*t}function po(i,t,e,n,s){return v1(i,t)+x1(i,e)+_1(i,n)+y1(i,s)}class df extends Xn{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(po(t,s.x,o.x,r.x,a.x),po(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class M1 extends Xn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(po(t,s.x,o.x,r.x,a.x),po(t,s.y,o.y,r.y,a.y),po(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pf extends Xn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class S1 extends Xn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mf extends Xn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(fo(t,s.x,o.x,r.x),fo(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class b1 extends Xn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(fo(t,s.x,o.x,r.x),fo(t,s.y,o.y,r.y),fo(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gf extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(sh(a,l.x,c.x,h.x,u.x),sh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new gt().fromArray(s))}return this}}var gl=Object.freeze({__proto__:null,ArcCurve:f1,CatmullRomCurve3:d1,CubicBezierCurve:df,CubicBezierCurve3:M1,EllipseCurve:Bl,LineCurve:pf,LineCurve3:S1,QuadraticBezierCurve:mf,QuadraticBezierCurve3:b1,SplineCurve:gf});class w1 extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new gl[s.type]().fromJSON(s))}return this}}class oh extends w1{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pf(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new mf(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new df(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new Bl(t,e,n,s,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ar extends He{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ye(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new I,d=new gt,f=new I,g=new I,v=new I;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=e;_++){const S=n+_*h*s,x=Math.sin(S),D=Math.cos(S);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*x,u.y=t[b].y,u.z=t[b].x*D,r.push(u.x,u.y,u.z),d.x=_/e,d.y=b/(t.length-1),a.push(d.x,d.y);const T=l[3*b+0]*x,w=l[3*b+1],M=l[3*b+0]*D;c.push(T,w,M)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){const x=S+_*t.length,D=x,b=x+t.length,T=x+t.length+1,w=x+1;o.push(D,b,w),o.push(T,w,b)}this.setIndex(o),this.setAttribute("position",new he(r,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.points,t.segments,t.phiStart,t.phiLength)}}class Hi extends He{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new I,h=new gt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class _e extends He{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function _(){const x=new I,D=new I;let b=0;const T=(e-t)/n;for(let w=0;w<=o;w++){const M=[],y=w/o,A=y*(e-t)+t;for(let O=0;O<=s;O++){const C=O/s,z=C*l+a,F=Math.sin(z),U=Math.cos(z);D.x=A*F,D.y=-y*n+m,D.z=A*U,u.push(D.x,D.y,D.z),x.set(F,T,U).normalize(),d.push(x.x,x.y,x.z),f.push(C,1-y),M.push(g++)}v.push(M)}for(let w=0;w<s;w++)for(let M=0;M<o;M++){const y=v[M][w],A=v[M+1][w],O=v[M+1][w+1],C=v[M][w+1];(t>0||M!==0)&&(h.push(y,A,C),b+=3),(e>0||M!==o-1)&&(h.push(A,O,C),b+=3)}c.addGroup(p,b,0),p+=b}function S(x){const D=g,b=new gt,T=new I;let w=0;const M=x===!0?t:e,y=x===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const A=g;for(let O=0;O<=s;O++){const z=O/s*l+a,F=Math.cos(z),U=Math.sin(z);T.x=M*U,T.y=m*y,T.z=M*F,u.push(T.x,T.y,T.z),d.push(0,y,0),b.x=F*.5+.5,b.y=U*.5*y+.5,f.push(b.x,b.y),g++}for(let O=0;O<s;O++){const C=D+O,z=A+O;x===!0?h.push(z,z+1,C):h.push(z+1,z,C),w+=3}c.addGroup(p,w,x===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Is extends _e{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Is(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gl extends He{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(o.slice(),3)),this.setAttribute("uv",new he(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const S=new I,x=new I,D=new I;for(let b=0;b<e.length;b+=3)f(e[b+0],S),f(e[b+1],x),f(e[b+2],D),l(S,x,D,_)}function l(_,S,x,D){const b=D+1,T=[];for(let w=0;w<=b;w++){T[w]=[];const M=_.clone().lerp(x,w/b),y=S.clone().lerp(x,w/b),A=b-w;for(let O=0;O<=A;O++)O===0&&w===b?T[w][O]=M:T[w][O]=M.clone().lerp(y,O/A)}for(let w=0;w<b;w++)for(let M=0;M<2*(b-w)-1;M++){const y=Math.floor(M/2);M%2===0?(d(T[w][y+1]),d(T[w+1][y]),d(T[w][y])):(d(T[w][y+1]),d(T[w+1][y+1]),d(T[w+1][y]))}}function c(_){const S=new I;for(let x=0;x<o.length;x+=3)S.x=o[x+0],S.y=o[x+1],S.z=o[x+2],S.normalize().multiplyScalar(_),o[x+0]=S.x,o[x+1]=S.y,o[x+2]=S.z}function h(){const _=new I;for(let S=0;S<o.length;S+=3){_.x=o[S+0],_.y=o[S+1],_.z=o[S+2];const x=m(_)/2/Math.PI+.5,D=p(_)/Math.PI+.5;r.push(x,1-D)}g(),u()}function u(){for(let _=0;_<r.length;_+=6){const S=r[_+0],x=r[_+2],D=r[_+4],b=Math.max(S,x,D),T=Math.min(S,x,D);b>.9&&T<.1&&(S<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),D<.2&&(r[_+4]+=1))}}function d(_){o.push(_.x,_.y,_.z)}function f(_,S){const x=_*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){const _=new I,S=new I,x=new I,D=new I,b=new gt,T=new gt,w=new gt;for(let M=0,y=0;M<o.length;M+=9,y+=6){_.set(o[M+0],o[M+1],o[M+2]),S.set(o[M+3],o[M+4],o[M+5]),x.set(o[M+6],o[M+7],o[M+8]),b.set(r[y+0],r[y+1]),T.set(r[y+2],r[y+3]),w.set(r[y+4],r[y+5]),D.copy(_).add(S).add(x).divideScalar(3);const A=m(D);v(b,y+0,_,A),v(T,y+2,S,A),v(w,y+4,x,A)}}function v(_,S,x,D){D<0&&_.x===1&&(r[S]=_.x-1),x.x===0&&x.z===0&&(r[S]=D/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.vertices,t.indices,t.radius,t.details)}}class Co extends oh{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new oh().fromJSON(s))}return this}}const E1={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=vf(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,f;if(n&&(o=P1(i,t,o,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return So(o,r,e,a,l,f,0),r}};function vf(i,t,e,n,s){let o,r;if(s===G1(i,t,e,n)>0)for(o=t;o<e;o+=n)r=rh(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=rh(o,i[o],i[o+1],r);return r&&Rr(r,r.next)&&(wo(r),r=r.next),r}function Vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function So(i,t,e,n,s,o,r){if(!i)return;!r&&o&&U1(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?A1(i,n,s,o):T1(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),wo(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=R1(Vi(i),t,e),So(i,t,e,n,s,o,2)):r===2&&C1(i,t,e,n,s,o):So(Vi(i),t,e,n,s,o,1);break}}}function T1(i){const t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=s>o?s>r?s:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ps(s,a,o,l,r,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function A1(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Ue(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,u=o.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=vl(f,g,t,e,n),_=vl(v,m,t,e,n);let S=i.prevZ,x=i.nextZ;for(;S&&S.z>=p&&x&&x.z<=_;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==r&&ps(a,h,l,u,c,d,S.x,S.y)&&Ue(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&ps(a,h,l,u,c,d,x.x,x.y)&&Ue(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==r&&ps(a,h,l,u,c,d,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==r&&ps(a,h,l,u,c,d,x.x,x.y)&&Ue(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function R1(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Rr(s,o)&&xf(s,n,n.next,o)&&bo(s,o)&&bo(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),wo(n),wo(n.next),n=i=o),n=n.next}while(n!==i);return Vi(n)}function C1(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&z1(r,a)){let l=_f(r,a);r=Vi(r,r.next),l=Vi(l,l.next),So(r,t,e,n,s,o,0),So(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function P1(i,t,e,n){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,c=vf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(O1(c));for(s.sort(L1),o=0;o<s.length;o++)e=D1(s[o],e);return e}function L1(i,t){return i.x-t.x}function D1(i,t){const e=I1(i,t);if(!e)return t;const n=_f(e,i);return Vi(n,n.next),Vi(e,e.next)}function I1(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&ps(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),bo(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&N1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function N1(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function U1(i,t,e,n){let s=i;do s.z===0&&(s.z=vl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,F1(s)}function F1(i){let t,e,n,s,o,r,a,l,c=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,c*=2}while(r>1);return i}function vl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function O1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ps(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function z1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!B1(i,t)&&(bo(i,t)&&bo(t,i)&&k1(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Rr(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rr(i,t){return i.x===t.x&&i.y===t.y}function xf(i,t,e,n){const s=rr(Ue(i,t,e)),o=rr(Ue(i,t,n)),r=rr(Ue(e,n,i)),a=rr(Ue(e,n,t));return!!(s!==o&&r!==a||s===0&&or(i,e,t)||o===0&&or(i,n,t)||r===0&&or(e,i,n)||a===0&&or(e,t,n))}function or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rr(i){return i>0?1:i<0?-1:0}function B1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function bo(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function k1(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _f(i,t){const e=new xl(i.i,i.x,i.y),n=new xl(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function rh(i,t,e,n){const s=new xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function G1(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class mo{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return mo.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];ah(t),lh(n,t);let r=t.length;e.forEach(ah);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,lh(n,e[l]);const a=E1.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function ah(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function lh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ns extends He{constructor(t=new Co([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:H1;let S,x=!1,D,b,T,w;p&&(S=p.getSpacedPoints(h),x=!0,d=!1,D=p.computeFrenetFrames(h,!1),b=new I,T=new I,w=new I),d||(m=0,f=0,g=0,v=0);const M=a.extractPoints(c);let y=M.shape;const A=M.holes;if(!mo.isClockWise(y)){y=y.reverse();for(let tt=0,K=A.length;tt<K;tt++){const P=A[tt];mo.isClockWise(P)&&(A[tt]=P.reverse())}}const C=mo.triangulateShape(y,A),z=y;for(let tt=0,K=A.length;tt<K;tt++){const P=A[tt];y=y.concat(P)}function F(tt,K,P){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(K,P)}const U=y.length,H=C.length;function N(tt,K,P){let ht,ot,pt;const mt=tt.x-K.x,Ft=tt.y-K.y,xt=P.x-tt.x,L=P.y-tt.y,E=mt*mt+Ft*Ft,V=mt*L-Ft*xt;if(Math.abs(V)>Number.EPSILON){const nt=Math.sqrt(E),at=Math.sqrt(xt*xt+L*L),Q=K.x-Ft/nt,Tt=K.y+mt/nt,St=P.x-L/at,Ct=P.y+xt/at,ie=((St-Q)*L-(Ct-Tt)*xt)/(mt*L-Ft*xt);ht=Q+mt*ie-tt.x,ot=Tt+Ft*ie-tt.y;const rt=ht*ht+ot*ot;if(rt<=2)return new gt(ht,ot);pt=Math.sqrt(rt/2)}else{let nt=!1;mt>Number.EPSILON?xt>Number.EPSILON&&(nt=!0):mt<-Number.EPSILON?xt<-Number.EPSILON&&(nt=!0):Math.sign(Ft)===Math.sign(L)&&(nt=!0),nt?(ht=-Ft,ot=mt,pt=Math.sqrt(E)):(ht=mt,ot=Ft,pt=Math.sqrt(E/2))}return new gt(ht/pt,ot/pt)}const X=[];for(let tt=0,K=z.length,P=K-1,ht=tt+1;tt<K;tt++,P++,ht++)P===K&&(P=0),ht===K&&(ht=0),X[tt]=N(z[tt],z[P],z[ht]);const et=[];let lt,ct=X.concat();for(let tt=0,K=A.length;tt<K;tt++){const P=A[tt];lt=[];for(let ht=0,ot=P.length,pt=ot-1,mt=ht+1;ht<ot;ht++,pt++,mt++)pt===ot&&(pt=0),mt===ot&&(mt=0),lt[ht]=N(P[ht],P[pt],P[mt]);et.push(lt),ct=ct.concat(lt)}for(let tt=0;tt<m;tt++){const K=tt/m,P=f*Math.cos(K*Math.PI/2),ht=g*Math.sin(K*Math.PI/2)+v;for(let ot=0,pt=z.length;ot<pt;ot++){const mt=F(z[ot],X[ot],ht);st(mt.x,mt.y,-P)}for(let ot=0,pt=A.length;ot<pt;ot++){const mt=A[ot];lt=et[ot];for(let Ft=0,xt=mt.length;Ft<xt;Ft++){const L=F(mt[Ft],lt[Ft],ht);st(L.x,L.y,-P)}}}const dt=g+v;for(let tt=0;tt<U;tt++){const K=d?F(y[tt],ct[tt],dt):y[tt];x?(T.copy(D.normals[0]).multiplyScalar(K.x),b.copy(D.binormals[0]).multiplyScalar(K.y),w.copy(S[0]).add(T).add(b),st(w.x,w.y,w.z)):st(K.x,K.y,0)}for(let tt=1;tt<=h;tt++)for(let K=0;K<U;K++){const P=d?F(y[K],ct[K],dt):y[K];x?(T.copy(D.normals[tt]).multiplyScalar(P.x),b.copy(D.binormals[tt]).multiplyScalar(P.y),w.copy(S[tt]).add(T).add(b),st(w.x,w.y,w.z)):st(P.x,P.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const K=tt/m,P=f*Math.cos(K*Math.PI/2),ht=g*Math.sin(K*Math.PI/2)+v;for(let ot=0,pt=z.length;ot<pt;ot++){const mt=F(z[ot],X[ot],ht);st(mt.x,mt.y,u+P)}for(let ot=0,pt=A.length;ot<pt;ot++){const mt=A[ot];lt=et[ot];for(let Ft=0,xt=mt.length;Ft<xt;Ft++){const L=F(mt[Ft],lt[Ft],ht);x?st(L.x,L.y+S[h-1].y,S[h-1].x+P):st(L.x,L.y,u+P)}}}k(),Y();function k(){const tt=s.length/3;if(d){let K=0,P=U*K;for(let ht=0;ht<H;ht++){const ot=C[ht];yt(ot[2]+P,ot[1]+P,ot[0]+P)}K=h+m*2,P=U*K;for(let ht=0;ht<H;ht++){const ot=C[ht];yt(ot[0]+P,ot[1]+P,ot[2]+P)}}else{for(let K=0;K<H;K++){const P=C[K];yt(P[2],P[1],P[0])}for(let K=0;K<H;K++){const P=C[K];yt(P[0]+U*h,P[1]+U*h,P[2]+U*h)}}n.addGroup(tt,s.length/3-tt,0)}function Y(){const tt=s.length/3;let K=0;ft(z,K),K+=z.length;for(let P=0,ht=A.length;P<ht;P++){const ot=A[P];ft(ot,K),K+=ot.length}n.addGroup(tt,s.length/3-tt,1)}function ft(tt,K){let P=tt.length;for(;--P>=0;){const ht=P;let ot=P-1;ot<0&&(ot=tt.length-1);for(let pt=0,mt=h+m*2;pt<mt;pt++){const Ft=U*pt,xt=U*(pt+1),L=K+ht+Ft,E=K+ot+Ft,V=K+ot+xt,nt=K+ht+xt;Nt(L,E,V,nt)}}}function st(tt,K,P){l.push(tt),l.push(K),l.push(P)}function yt(tt,K,P){Mt(tt),Mt(K),Mt(P);const ht=s.length/3,ot=_.generateTopUV(n,s,ht-3,ht-2,ht-1);Ot(ot[0]),Ot(ot[1]),Ot(ot[2])}function Nt(tt,K,P,ht){Mt(tt),Mt(K),Mt(ht),Mt(K),Mt(P),Mt(ht);const ot=s.length/3,pt=_.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Ot(pt[0]),Ot(pt[1]),Ot(pt[3]),Ot(pt[1]),Ot(pt[2]),Ot(pt[3])}function Mt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Ot(tt){o.push(tt.x),o.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return V1(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gl[s.type]().fromJSON(s)),new Ns(n,t.options)}}const H1={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new gt(o,r),new gt(a,l),new gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new gt(r,1-l),new gt(c,1-u),new gt(d,1-g),new gt(v,1-p)]:[new gt(a,1-l),new gt(h,1-u),new gt(f,1-g),new gt(m,1-p)]}};function V1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class As extends Gl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new As(t.radius,t.detail)}}class Hl extends He{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new I,g=new gt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=o+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,S=_,x=_+n+1,D=_+n+2,b=_+1;a.push(S,x,b),a.push(x,D,b)}}this.setIndex(a),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Le extends He{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new I,d=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],S=p/n;let x=0;p===0&&r===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let D=0;D<=e;D++){const b=D/e;u.x=-t*Math.cos(s+b*o)*Math.sin(r+S*a),u.y=t*Math.cos(r+S*a),u.z=t*Math.sin(s+b*o)*Math.sin(r+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(b+x,1-S),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const S=h[p][_+1],x=h[p][_],D=h[p+1][_],b=h[p+1][_+1];(p!==0||r>0)&&f.push(S,x,b),(p!==n-1||l<Math.PI)&&f.push(x,D,b)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qi extends He{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new I,u=new I,d=new I;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*o,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,_=(s+1)*f+g;r.push(v,m,_),r.push(m,p,_)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class W1 extends Be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Zt extends Ls{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vl extends Ls{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wl extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class X1 extends Wl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pa=new xe,ch=new I,hh=new I;class yf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fl,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(ch),hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hh),e.updateMatrixWorld(),pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const uh=new xe,Ks=new I,ma=new I;class $1 extends yf{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new Te(2,1,1,1),new Te(0,1,1,1),new Te(3,1,1,1),new Te(1,1,1,1),new Te(3,0,1,1),new Te(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ks),ma.copy(n.position),ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ma),n.updateMatrixWorld(),s.makeTranslation(-Ks.x,-Ks.y,-Ks.z),uh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh)}}class q1 extends Wl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Y1 extends yf{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class K1 extends Wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Y1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Z1{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=fh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function fh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);const go=Math.PI*2;function ut(i,t,e){return i<t?t:i>e?e:i}function ga(i,t,e){return i+(t-i)*e}function zt(i,t,e){const n=ut((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Mf(i){return i-Math.floor(i)}function j1(i,t){let e=(t-i)%go;return e>Math.PI&&(e-=go),e<=-Math.PI&&(e+=go),e}function Wi(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Bi(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function dh(i){return i*i*(3-2*i)}function Sf(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),o=dh(i-n),r=dh(t-s),a=e*13.37,l=Bi(n+a,s-a),c=Bi(n+1+a,s-a),h=Bi(n+a,s+1-a),u=Bi(n+1+a,s+1-a);return ga(ga(l,c,o),ga(h,u,o),r)}function ce(i,t,e,n=0,s=.5){let o=1,r=0,a=0,l=i,c=t;for(let h=0;h<e;h++){r+=Sf(l,c,n+h*17)*o,a+=o,o*=s;const u=l*1.6+c*1.2+11.7,d=-l*1.2+c*1.6-5.3;l=u,c=d}return r/a}function un(i,t,e,n=0){let s=1,o=0,r=0,a=1,l=i,c=t;for(let h=0;h<e;h++){let u=1-Math.abs(Sf(l,c,n+h*23)*2-1);u*=u,o+=u*s*a,r+=s,a=ut(u*1.5,.3,1),s*=.5;const d=l*1.7+c*1.1+7.1,f=-l*1.1+c*1.7+3.9;l=d,c=f}return ut(o/r,0,1)}const bf=480,J1=.11;function _l(i){return Mf(J1+i/bf)}const Q1=new I;function Xl(i,t){const e=_l(i)*go,n=Math.sin(e);return t.set(.8*Math.cos(e),.92*n,-.58-.12*n),t.normalize()}function wf(i){return Xl(i,Q1).y}function tx(i){return zt(-.09,.2,wf(i))}function ex(i){const t=(6+_l(i)*24)%24,e=Math.floor(t),n=Math.floor((t-e)*60),s=wf(i),o=s>.22?"DAY":s>-.04?_l(i)<.5?"DAWN":"DUSK":"NIGHT";return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")} · ${o}`}const Nn=Xl(0,new I),nx=29.53*bf;function ph(i){Xl(i,Nn),Re.uSunDir.value.copy(Nn);const e=Mf(i/nx)*go;mh.crossVectors(ix,Nn).normalize(),gh.copy(Nn).multiplyScalar(Math.cos(e)).addScaledVector(mh,Math.sin(e)).normalize(),Re.uMoonDir.value.copy(gh),Re.uMoonPhase.value=(1-Math.cos(e))*.5}const ix=new I(0,1,0),mh=new I,gh=new I,kn=[{fog:10273002,density:2e-4,sky:5214176,zenith:1788568,cloud:16777215,sun:16773594,ambSky:10273776,ambGround:4805738},{fog:9141176,density:21e-5,sky:6444972,zenith:2169936,cloud:14075636,sun:16761466,ambSky:11049180,ambGround:3814486},{fog:11558975,density:22e-5,sky:9193522,zenith:2823184,cloud:7227968,sun:16755550,ambSky:12613458,ambGround:3678748},{fog:11326702,density:19e-5,sky:4826346,zenith:1993936,cloud:16777215,sun:16774882,ambSky:11065076,ambGround:9143400},{fog:10341824,density:21e-5,sky:5152666,zenith:1527914,cloud:15925240,sun:16773320,ambSky:10475720,ambGround:3821888},{fog:12179700,density:18e-5,sky:6465772,zenith:2055360,cloud:16777215,sun:16775920,ambSky:11983606,ambGround:9414332},{fog:12902134,density:19e-5,sky:7320298,zenith:2383802,cloud:16777215,sun:16775406,ambSky:12377334,ambGround:10135736},{fog:14260852,density:21e-5,sky:6068952,zenith:1855390,cloud:16773344,sun:16770754,ambSky:13677724,ambGround:6964276},{fog:15320205,density:21e-5,sky:5940450,zenith:1988780,cloud:16775402,sun:16772296,ambSky:14469284,ambGround:8413248}],Re={uTime:{value:0},uCamPos:{value:new I},uSunDir:{value:Nn.clone()},uFogColor:{value:new Rt(kn[0].fog)},uFogDensity:{value:kn[0].density},uSkyColor:{value:new Rt(kn[0].sky)},uZenithColor:{value:new Rt(kn[0].zenith)},uCloudColor:{value:new Rt(kn[0].cloud)},uSunColor:{value:new Rt(kn[0].sun)},uAmbSky:{value:new Rt(kn[0].ambSky)},uAmbGround:{value:new Rt(kn[0].ambGround)},uNight:{value:0},uMoonDir:{value:new I(0,-1,0)},uMoonPhase:{value:0}},me={fog:new Rt,sky:new Rt,zenith:new Rt,cloud:new Rt,sun:new Rt,ambSky:new Rt,ambGround:new Rt},Ke=new Rt,Ci={fog:new Rt(660258),sky:new Rt(727603),zenith:new Rt(132365),cloud:new Rt(1712952),sun:new Rt(7311318),ambSky:new Rt(1846348),ambGround:new Rt(527122)},Zs={fog:new Rt(16747082),sky:new Rt(16742972),zenith:new Rt(3882886),cloud:new Rt(16756858),sun:new Rt(16742946)},js={fog:new Rt(16756940),sky:new Rt(16751296),zenith:new Rt(4148108),cloud:new Rt(16763100),sun:new Rt(16746152)},sx=.9;function vh(i,t,e=!1){me.fog.setRGB(0,0,0),me.sky.setRGB(0,0,0),me.zenith.setRGB(0,0,0),me.cloud.setRGB(0,0,0),me.sun.setRGB(0,0,0),me.ambSky.setRGB(0,0,0),me.ambGround.setRGB(0,0,0);let n=0;const s=Math.min(i.length,kn.length);for(let u=0;u<s;u++){const d=i[u];if(d<=1e-4)continue;const f=kn[u];me.fog.add(Ke.setHex(f.fog).multiplyScalar(d)),me.sky.add(Ke.setHex(f.sky).multiplyScalar(d)),me.zenith.add(Ke.setHex(f.zenith).multiplyScalar(d)),me.cloud.add(Ke.setHex(f.cloud).multiplyScalar(d)),me.sun.add(Ke.setHex(f.sun).multiplyScalar(d)),me.ambSky.add(Ke.setHex(f.ambSky).multiplyScalar(d)),me.ambGround.add(Ke.setHex(f.ambGround).multiplyScalar(d)),n+=f.density*d}const o=Nn.y,r=zt(-.09,.2,o),a=(1-zt(0,.3,Math.abs(o)))*zt(-.22,.02,o),l=zt(-.22,.22,Nn.x);Ke.copy(Zs.fog).lerp(js.fog,l),me.fog.lerp(Ke,a*.98),Ke.copy(Zs.sky).lerp(js.sky,l),me.sky.lerp(Ke,a*.85),Ke.copy(Zs.zenith).lerp(js.zenith,l),me.zenith.lerp(Ke,a*.6),Ke.copy(Zs.cloud).lerp(js.cloud,l),me.cloud.lerp(Ke,a*.9),Ke.copy(Zs.sun).lerp(js.sun,l),me.sun.lerp(Ke,a*.95);const c=(1-r)*sx;me.fog.lerp(Ci.fog,c),me.sky.lerp(Ci.sky,c),me.zenith.lerp(Ci.zenith,c),me.cloud.lerp(Ci.cloud,c),me.sun.lerp(Ci.sun,(1-r)*.92),me.ambSky.lerp(Ci.ambSky,c),me.ambGround.lerp(Ci.ambGround,c),n*=1+(1-r)*.25;const h=e?1:Math.min(1,t*1.6);Re.uFogColor.value.lerp(me.fog,h),Re.uSkyColor.value.lerp(me.sky,h),Re.uZenithColor.value.lerp(me.zenith,h),Re.uCloudColor.value.lerp(me.cloud,h),Re.uSunColor.value.lerp(me.sun,h),Re.uAmbSky.value.lerp(me.ambSky,h),Re.uAmbGround.value.lerp(me.ambGround,h),Re.uFogDensity.value+=(n-Re.uFogDensity.value)*h,Re.uNight.value+=(1-r-Re.uNight.value)*h}const Po=`
uniform vec3 uFogColor;
uniform float uFogDensity;
vec3 applyFog(vec3 col, vec3 worldPos, vec3 camPos) {
  // Haze thins out with the camera's altitude (clear views from above the cloud
  // deck) and disappears entirely in space past ~50-65 km.
  float hf = (1.0 - 0.78 * smoothstep(2500.0, 11000.0, camPos.y)) * (1.0 - smoothstep(30000.0, 65000.0, camPos.y));
  float d = length(worldPos - camPos) * uFogDensity * hf;
  // Cubic (not squared) falloff: the near field stays crisp so ridges 2-4 km
  // out keep their contrast, while the edge of the streamed world (~6.6 km)
  // still dissolves into haze.
  float f = 1.0 - exp(-d * d * d);
  return mix(col, uFogColor, clamp(f, 0.0, 1.0));
}
`,Cr=`
uniform vec3 uSkyColor;
uniform vec3 uZenithColor;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform vec3 uCloudColor;
vec3 skyGradient(vec3 dir) {
  float y = clamp(dir.y, -0.2, 1.0);
  float t = pow(clamp(y, 0.0, 1.0), 0.55);
  vec3 col = mix(uSkyColor, uZenithColor, t);
  col = mix(col, uFogColor * 1.04, pow(1.0 - clamp(y, 0.0, 1.0), 6.0) * 0.85);
  float s = max(dot(normalize(dir), normalize(uSunDir)), 0.0);
  col += uSunColor * (pow(s, 10.0) * 0.07 + pow(s, 90.0) * 0.18);
  return col;
}
`,Us=`
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm2(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += vnoise2(p) * a;
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return s;
}
`,Eo=2050,ox=`
varying vec3 vDir;
void main() {
  // The dome is only translated to the camera (never rotated), so the local
  // position IS the fixed world-space look direction.
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w;
}
`,rx=`
${Po}
${Cr}
${Us}
uniform vec3 uCamPos;
uniform float uTime;
uniform float uNight;
uniform vec3 uAmbSky;
uniform vec3 uMoonDir;
uniform float uMoonPhase;
varying vec3 vDir;

// Fixed celestial star field: project the ray onto a cube face and light up
// jittered points inside a face-aligned grid. Every star therefore has one
// constant world direction — panning or rolling the camera can never move it.
float starField(vec3 dir) {
  vec3 ad = abs(dir);
  vec2 uv;
  float face;
  if (ad.x >= ad.y && ad.x >= ad.z) {
    uv = dir.yz / ad.x;
    face = dir.x > 0.0 ? 0.0 : 1.0;
  } else if (ad.y >= ad.z) {
    uv = dir.xz / ad.y;
    face = dir.y > 0.0 ? 2.0 : 3.0;
  } else {
    uv = dir.xy / ad.z;
    face = dir.z > 0.0 ? 4.0 : 5.0;
  }
  float total = 0.0;
  // Two layers: many faint stars on a fine grid, fewer bright ones on a coarse grid.
  for (int layer = 0; layer < 2; layer++) {
    float cells = layer == 0 ? 58.0 : 23.0;
    vec2 sp = (uv * 0.5 + 0.5) * cells;
    vec2 cell = floor(sp);
    vec2 f = fract(sp) - 0.5;
    float base = face * 17.31 + float(layer) * 5.7;
    float h = hash21(cell + vec2(base, base * 0.37 + 3.1));
    float h2 = hash21(cell * 1.31 + vec2(base + 9.2, base * 0.11 + 7.7));
    float present = step(layer == 0 ? 0.78 : 0.9, h);
    vec2 jit = vec2(h2, fract(h2 * 13.7 + h * 7.13)) - 0.5;
    float d = length(f - jit * 0.62);
    float size = layer == 0 ? 0.115 : 0.16;
    float core = smoothstep(size, 0.0, d);
    float bright = (layer == 0 ? 0.42 : 1.0) * (0.55 + 0.45 * fract(h * 31.7));
    total += present * core * bright;
  }
  return total;
}

void main() {
  vec3 dir = normalize(vDir);
  vec3 sunD = normalize(uSunDir);
  vec3 col = skyGradient(dir);

  // ——— Space: above ~45-85 km the blue sky fades to black, the sun and stars
  // come out even in daylight and the cloud veil / horizon haze disappear ———
  float space = smoothstep(45000.0, 85000.0, uCamPos.y);
  float skyGain = mix(1.0, 0.01, space);
  col *= skyGain;

  // ——— Night sky: stars + moon (fade in as the sun drops below the horizon) ———
  float dark = max(uNight, space * 0.96);
  if (dark > 0.01) {
    float tw = 0.78 + 0.22 * sin(uTime * 2.3 + dir.x * 61.0 + dir.z * 47.0);
    float stars = starField(dir) * tw * smoothstep(-0.22, 0.2, dir.y);
    col += vec3(0.82, 0.9, 1.0) * stars * dark * 2.1;

    // ——— Phased moon ———
    // A terminator ellipse sweeps across the disc as the synodic month runs:
    // uMoonPhase = 0 is new (all dark), 0.5 is first/last quarter, 1 is full.
    vec3 moonD = normalize(uMoonDir);
    float m = max(dot(dir, moonD), 0.0);
    vec3 q = dir - moonD * m;                      // projected offset from the moon centre
    float R = 0.026;                                // apparent disc radius (radians)
    vec3 u = q / R;                                 // position inside the disc, |u| = 1 at the limb
    float ul = length(u);
    float disc = smoothstep(1.0, 0.88, ul);
    vec3 tx = normalize(cross(moonD, vec3(0.0, 1.0, 0.0)) + vec3(0.0001, 0.0, 0.0));
    vec3 ty = cross(moonD, tx);
    vec2 quv = vec2(dot(u, tx), dot(u, ty));
    // Lit-side test: the near-side surface normal at disc position u is
    // n = −moonD·sqrt(1 − |u|²) + u; the surface is lit where n points sunward.
    // uMoonPhase sets moonD·sunD = 1 − 2·phase (0 = new, 0.5 = quarter, 1 = full).
    float elong = dot(sunD, moonD);
    float nDotS = -elong * sqrt(max(0.0, 1.0 - ul * ul)) + dot(u, sunD);
    float lit = smoothstep(-0.04, 0.06, nDotS);
    float mar = fbm2(quv * 2.3 + vec2(3.7, 1.9));
    float maria = mix(0.6, 1.0, smoothstep(0.38, 0.64, mar));
    float limb = sqrt(max(0.0, 1.0 - ul * ul));
    vec3 moonTint = vec3(0.9, 0.93, 1.0);
    float moonUp = smoothstep(-0.03, 0.06, moonD.y);
    col += moonTint * maria * (0.5 + 0.5 * limb) * disc * (lit * 2.3 + 0.045) * dark * moonUp;
    // Soft halo that strengthens toward full moon.
    col += vec3(0.42, 0.55, 0.9) * pow(m, 160.0) * (0.18 + 0.62 * uMoonPhase) * dark * 0.55;
  }

  // ——— HDR sun disc + soft halo (feeds bloom and the god-ray pass) ———
  // Near the horizon the disc sinks toward the horizon haze and takes the
  // warm sunrise/sunset tint from uSunColor instead of blowing out white.
  float s = max(dot(dir, sunD), 0.0);
  float sunUp = smoothstep(-0.08, 0.04, sunD.y);
  float sunLow = smoothstep(-0.02, 0.16, sunD.y);
  col += uSunColor * smoothstep(0.99955, 0.9998, s) * mix(7.0, 20.0, sunLow) * sunUp * (1.0 + space * 1.4);
  col += uSunColor * pow(s, 360.0) * mix(2.0, 1.2, space) * sunUp;

  // ——— High cloud veil (fades away once the camera rises above the deck) ———
  // Above the cloud deck the real 3D cumulus sheet below takes over, leaving a
  // clean deep sky overhead for the cloud sea.
  float aboveDeck = smoothstep(${Eo.toFixed(1)} - 320.0, ${Eo.toFixed(1)} + 420.0, uCamPos.y);
  float veil = (1.0 - aboveDeck) * (1.0 - smoothstep(0.25, 0.75, dir.y) * 0.65) * (1.0 - space);
  if (dir.y > 0.004 && veil > 0.01) {
    vec2 uv = dir.xz / (dir.y + 0.14);
    // Prevailing wind: layers drift at different speeds → clouds roll and morph.
    vec2 wind = vec2(1.0, 0.38);
    vec2 p1 = uv * 0.95 + wind * uTime * 0.052;
    float a = fbm2(p1);
    float b = fbm2(uv * 2.45 + wind * uTime * 0.031 - a * 1.35 + vec2(3.7, 1.9));
    float fine = fbm2(uv * 6.2 + wind * uTime * 0.072 + b * 0.8);
    // Slow coverage breathing so the sky never looks frozen even at a glance.
    float shift = 0.05 * sin(uTime * 0.021 + uv.x * 0.15);
    float lo = 0.54 - shift;
    float hi = 0.86 - shift;
    float density = smoothstep(lo, hi, a * 0.62 + b * 0.3 + fine * 0.16 + 0.1);
    float fade = smoothstep(0.0, 0.2, dir.y);

    // Pseudo self-shadowing: sample density displaced toward the sun.
    vec2 push = sunD.xz * 0.15;
    vec2 p2 = (uv + push) * 0.95 + wind * uTime * 0.052;
    float a2 = fbm2(p2);
    float b2 = fbm2((uv + push) * 2.45 + wind * uTime * 0.031 - a2 * 1.35 + vec2(3.7, 1.9));
    float toward = smoothstep(lo, hi, a2 * 0.62 + b2 * 0.3 + fine * 0.16 + 0.1);

    vec3 cloud = mix(uCloudColor * 0.58, uCloudColor, 1.0 - toward);
    // Warm rim on clouds near the sun, strongest at sunrise/sunset.
    cloud += uSunColor * pow(s, 9.0) * 0.38 * (1.0 - toward * 0.6) * (1.0 - uNight * 0.85);
    col = mix(col, cloud, clamp(density * fade * 0.74 * veil, 0.0, 1.0));
  }

  // High-altitude horizon haze: from up here the far cloud sea dissolves into a pale band.
  float hazeBand = aboveDeck * (1.0 - smoothstep(0.0, 0.16, abs(dir.y + 0.015))) * 0.35 * (1.0 - space);
  col = mix(col, uFogColor * 1.06, hazeBand);

  col = mix(col, uFogColor, smoothstep(0.03, -0.1, dir.y) * (1.0 - space));
  gl_FragColor = vec4(col, 1.0);
}
`,ax=`
varying vec3 vPosW;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vPosW = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,lx=`
${Po}
${Cr}
${Us}
uniform vec3 uCamPos;
uniform float uTime;
uniform float uNight;
uniform vec3 uAmbSky;
uniform vec3 uAmbGround;
varying vec3 vPosW;

// Cumulus density field: one warped fbm of big billows modulated by a finer
// octave. Mean ≈ 0.48 with a spread of ≈ ±0.09, so a coverage threshold in the
// 0.36-0.38 range gives a rolling sea of cloud with open lakes between towers.
float cloudDensity(vec2 p) {
  vec2 wind = vec2(1.0, 0.38) * uTime * 14.0;
  vec2 q = p + wind;
  float warp = vnoise2(q * 0.00006 + vec2(3.1, 8.4));
  vec2 qq = q + (warp - 0.5) * 3200.0;
  float big = fbm2(qq * 0.00009 + vec2(1.7, 4.2));
  float mid = fbm2(qq * 0.00042 + big * 1.3 + vec2(5.2, 1.3));
  return big * 0.62 + mid * 0.38;
}

void main() {
  vec3 toCam = uCamPos - vPosW;
  float dist = length(toCam);
  vec2 p = vPosW.xz;

  // The sea runs out toward the horizon and dissolves into haze instead of
  // ending at a hard plane edge. (The plane is 52 km across and follows the
  // camera, so the haze ring sits just inside the plane's rim.)
  float edge = 1.0 - smoothstep(12000.0, 23000.0, dist);
  if (edge <= 0.002) discard;

  float d = cloudDensity(p);
  // Deck coverage: roughly three quarters of the sky is cloud with open lakes
  // between the billows, breathing slowly as the wind shifts the field.
  float cover = 0.37 - 0.022 * sin(uTime * 0.013 + p.x * 0.00004);
  float body = smoothstep(cover, cover + 0.075, d);
  if (body <= 0.003) discard;

  // Sun-facing slope, sampled 1.4 km toward the sun's azimuth. The density
  // varies over kilometres, so the sample has to be that wide to register:
  // sun-facing flanks brighten, lee flanks fall into blue-grey shadow, and
  // that contrast is what reads as puffy cauliflower tops from above.
  vec2 sunXZ = normalize(uSunDir.xz + vec2(1e-4, 0.0));
  float dSun = cloudDensity(p + sunXZ * 1400.0);
  float slope = clamp((dSun - d) * 14.0, -1.0, 1.0);
  // Tower height above the deck base, plus ~500 m crown bumps that ride the wind.
  float thick = smoothstep(cover + 0.02, cover + 0.24, d);
  vec2 wind = vec2(1.0, 0.38) * uTime * 14.0;
  vec2 cf = (p + wind) * 0.0021;
  float crown = vnoise2(cf + vec2(4.7, 9.3)) + 0.5 * vnoise2(cf * 2.3 + vec2(1.1, 5.7)) - 0.75;

  vec3 sunD = normalize(uSunDir);
  float sunUp = smoothstep(-0.08, 0.1, sunD.y);
  float day = 1.0 - uNight;

  // Albedo: sunlit heads are near-white and pick up the sun's colour (warm at
  // dawn/dusk), lee sides are blue-grey sky-lit cloud rather than black.
  vec3 litTop = uCloudColor * (0.62 + 0.4 * uAmbSky) + uSunColor * (0.1 + 0.38 * thick + 0.2 * max(slope, 0.0)) * sunUp;
  vec3 shade = mix(uAmbGround, uAmbSky, 0.45) * 0.72 + uCloudColor * 0.03 * day;
  float light = clamp(0.36 + 0.58 * slope + (thick - 0.42) * 0.5 + crown * 1.3, 0.0, 1.0);
  vec3 col = mix(shade, litTop, light);
  // Thinning fringe: the skirt of each billow sits in its own shade, which
  // gives every cloud edge definition against the water or ground below.
  col *= mix(0.72, 1.0, body);
  // Moonlit cloud keeps a faint cool glow at night so the sea stays readable.
  col += vec3(0.05, 0.07, 0.11) * uNight * thick * day;

  // Looking up from underneath, the deck is a grey-blue ceiling.
  float below = 1.0 - smoothstep(${Eo.toFixed(1)} - 60.0, ${Eo.toFixed(1)} + 180.0, uCamPos.y);
  vec3 under = mix(uAmbGround, uAmbSky, 0.4) * (0.56 + 0.34 * thick);
  col = mix(col, under, below * 0.78);

  // Silver lining: bright rims where thin edges face the sun.
  vec3 V = normalize(uCamPos - vPosW);
  float towardSun = max(dot(-V, sunD), 0.0);
  col += uSunColor * pow(towardSun, 9.0) * (1.0 - thick * 0.6) * 0.5 * sunUp;

  // Opaque heads, feathered rims: the thinnest cloud melts into the gaps.
  float alpha = clamp(body * 1.2, 0.0, 1.0) * edge * (0.86 + 0.14 * thick);
  col = applyFog(col, vPosW, uCamPos);
  gl_FragColor = vec4(col, alpha);
}
`;function cx(){const i=new Le(1,40,24),t=new Be({vertexShader:ox,fragmentShader:rx,uniforms:{...Re},side:ln,depthWrite:!1,depthTest:!1}),e=new Qt(i,t);return e.scale.setScalar(9e3),e.frustumCulled=!1,e.renderOrder=-100,e.name="sky",e}function hx(){const i=new Mi(52e3,52e3,1,1);i.rotateX(-Math.PI/2);const t=new Be({vertexShader:ax,fragmentShader:lx,uniforms:{...Re},transparent:!0,depthWrite:!1,side:Ne}),e=new Qt(i,t);return e.position.y=Eo,e.frustumCulled=!1,e.renderOrder=3,e.name="cloud-deck",e}const ux=`
uniform float uTime;
varying vec3 vPosW;
varying vec3 vNormalW;
varying float vHeight;
varying float vFold;

// One Gerstner wave: adds orbital displacement, its analytic normal
// contribution and a crest-folding term (positive where crests sharpen).
void gerstner(vec2 p, float t, vec2 dir, float L, float A, float Q, float ph, inout vec3 disp, inout vec3 nrm, inout float fold) {
  float k = 6.2831853 / L;
  float w = sqrt(9.81 * k);
  float th = k * dot(dir, p) - w * t + ph;
  float c = cos(th);
  float s = sin(th);
  float qa = Q * A;
  disp.x += dir.x * qa * c;
  disp.z += dir.y * qa * c;
  disp.y += A * s;
  float wa = k * A;
  nrm.x -= dir.x * wa * c;
  nrm.z -= dir.y * wa * c;
  nrm.y -= Q * wa * s;
  fold += Q * wa * s;
}

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec2 p = wp.xz;
  vec3 disp = vec3(0.0);
  vec3 nrm = vec3(0.0, 1.0, 0.0);
  float fold = 0.0;
  // Swell direction: prevailing wind out of the west-south-west.
  gerstner(p, uTime, normalize(vec2(0.90, 0.42)), 1250.0, 4.0, 2.4, 0.0, disp, nrm, fold);
  gerstner(p, uTime, normalize(vec2(0.62, 0.78)), 780.0, 2.3, 2.2, 1.9, disp, nrm, fold);
  gerstner(p, uTime, normalize(vec2(0.98, -0.20)), 470.0, 1.15, 1.8, 4.3, disp, nrm, fold);
  gerstner(p, uTime, normalize(vec2(0.36, 0.93)), 290.0, 0.50, 1.4, 2.7, disp, nrm, fold);
  gerstner(p, uTime, normalize(vec2(-0.25, 0.97)), 170.0, 0.24, 1.0, 5.4, disp, nrm, fold);
  wp.xyz += disp;
  vPosW = wp.xyz;
  vNormalW = normalize(nrm);
  vHeight = disp.y;
  vFold = fold;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,fx=`
${Po}
${Cr}
${Us}
uniform vec3 uCamPos;
uniform vec3 uAmbSky;
uniform float uTime;
varying vec3 vPosW;
varying vec3 vNormalW;
varying float vHeight;
varying float vFold;

// Fine wind ripples: three octaves of value noise drifting downwind.
float rippleH(vec2 p, float t) {
  float h = vnoise2(p * 0.040 + vec2(t * 0.50, -t * 0.34));
  h += vnoise2(p * 0.095 + vec2(-t * 0.62, t * 0.55)) * 0.5;
  h += vnoise2(p * 0.230 + vec2(t * 0.95, t * 0.72)) * 0.24;
  return h;
}

void main() {
  vec3 toCam = uCamPos - vPosW;
  float dist = length(toCam);
  vec3 V = toCam / max(dist, 1e-3);
  vec2 p = vPosW.xz;

  // Ripple normal from finite differences; the footprint grows with distance
  // and the ripples fade out far away so the horizon never shimmers.
  float detFade = 1.0 - smoothstep(1500.0, 6500.0, dist);
  float e = 0.7 + dist * 0.004;
  float r0 = rippleH(p, uTime);
  float rx = rippleH(p + vec2(e, 0.0), uTime);
  float rz = rippleH(p + vec2(0.0, e), uTime);
  vec3 N = normalize(vNormalW);
  N = normalize(N + vec3((r0 - rx) / e, 0.0, (r0 - rz) / e) * (2.4 * detFade));

  // ——— Water body: deep cobalt, a little lighter on the swell backs,
  // never mottled — colour comes from the wave field, not noise. ———
  float crestK = smoothstep(1.0, 5.4, vHeight + vFold * 2.4);
  vec3 deep = vec3(0.004, 0.030, 0.070);
  vec3 mid = vec3(0.008, 0.085, 0.130);
  vec3 body = mix(deep, mid, 0.3 + 0.55 * crestK);
  body *= 0.3 + uAmbSky * 1.4;

  vec3 L = normalize(uSunDir);
  float sunUp = smoothstep(-0.06, 0.1, L.y);

  // Sunlight scattering through backlit crests (turquoise glow).
  float sss = pow(max(dot(-V, normalize(L + N * 0.7)), 0.0), 3.0) * (0.2 + 0.8 * crestK);
  body += vec3(0.03, 0.27, 0.22) * sss * sunUp * 0.85;

  // ——— Sky reflection with Schlick Fresnel ———
  vec3 R = reflect(-V, N);
  R.y = abs(R.y) + 0.03;
  vec3 refl = skyGradient(normalize(R));
  float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
  vec3 col = mix(body, refl, clamp(fres, 0.0, 1.0));

  // ——— Sun glitter: tight HDR sparkle + soft sheen ———
  vec3 H = normalize(L + V);
  float nh = max(dot(N, H), 0.0);
  float spec = pow(nh, 900.0) * 20.0 + pow(nh, 110.0) * 1.0 + pow(nh, 14.0) * 0.06;
  col += uSunColor * spec * sunUp * (0.45 + 0.55 * detFade);

  // ——— Whitecaps: sparse ragged foam only on the tallest crests, with
  // wind-aligned streaks stretched across the swell ———
  float fn = fbm2(p * 0.058 + vec2(uTime * 0.22, -uTime * 0.14));
  float fn2 = vnoise2(p * 0.34 + vec2(uTime * 0.55, uTime * 0.32));
  float whitecap = smoothstep(3.3, 6.0, vHeight + vFold * 2.8 + (fn - 0.5) * 2.4) * smoothstep(0.25, 0.7, fn2 + fn * 0.5);
  float streak = smoothstep(0.64, 0.88, fn + 0.16 * sin(dot(p, vec2(0.9, 0.42)) * 0.085 + uTime * 0.6)) * crestK * 0.3;
  float foam = clamp(whitecap + streak + smoothstep(0.62, 0.9, vFold) * 0.3, 0.0, 1.0);
  vec3 foamCol = vec3(0.9, 0.95, 1.0) * (0.2 + 0.8 * sunUp) * (0.55 + 0.4 * uAmbSky.g * 2.0);
  col = mix(col, foamCol, foam * 0.82);

  col = applyFog(col, vPosW, uCamPos);
  gl_FragColor = vec4(col, 1.0);
}
`;function dx(){const i=new Mi(15e3,15e3,300,300);i.rotateX(-Math.PI/2);const t=new Be({vertexShader:ux,fragmentShader:fx,uniforms:{...Re},depthWrite:!0}),e=new Qt(i,t);return e.frustumCulled=!1,e.renderOrder=2,e.name="ocean",e}const px=`
attribute vec4 aSplat;
attribute vec4 aMask;
attribute vec4 aMask2;
attribute vec4 aData;
varying vec3 vPosW;
varying vec3 vNormalW;
varying vec4 vSplat;
varying vec4 vMask;
varying vec4 vMask2;
varying vec4 vData;

void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vPosW = worldPosition.xyz;
  vNormalW = mat3(modelMatrix) * normal;
  vSplat = aSplat;
  vMask = aMask;
  vMask2 = aMask2;
  vData = aData;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`,mx=`
${Po}
${Us}
uniform vec3 uSunDir;
uniform vec3 uCamPos;
uniform vec3 uSunColor;
uniform vec3 uAmbSky;
uniform vec3 uAmbGround;
uniform float uTime;
varying vec3 vPosW;
varying vec3 vNormalW;
varying vec4 vSplat;
varying vec4 vMask;
varying vec4 vMask2;
varying vec4 vData;

void main() {
  vec3 baseN = normalize(vNormalW);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(uCamPos - vPosW);
  vec3 hemi = mix(uAmbGround, uAmbSky, baseN.y * 0.5 + 0.5);
  vec4 mask = vMask;
  vec4 mask2 = vMask2;
  float msum = max(mask.x + mask.y + mask.z + mask.w + mask2.x + mask2.y + mask2.z + mask2.w + vData.w, 1e-4);
  mask /= msum;
  mask2 /= msum;
  float duneW = vData.w / msum;

  vec2 wxz = vPosW.xz;
  float flow = vData.x;
  float glow = vData.y;

  // ——— Fixed noise budget (evaluated once, reused by every biome) ———
  float fineNoise = vnoise2(wxz * 0.55);
  float micro = vnoise2(wxz * 2.9);
  float rockNoise = fbm2(wxz * 0.045);
  float macro = fbm2(wxz * 0.012 + 2.0);
  float grain = hash21(floor(wxz * 3.2)) - 0.5;

  float snowAmount = 0.0;
  vec3 col = vec3(0.0);
  vec3 emissive = vec3(0.0);

  // ——— Eroded alpine peaks ———
  if (mask.x > 0.004) {
    // Alpine meadow → darker forest-floor green, mottled by noise.
    vec3 grass = mix(vec3(0.045, 0.1, 0.03), vec3(0.17, 0.2, 0.07), rockNoise);
    grass = mix(grass, vec3(0.32, 0.3, 0.14), smoothstep(0.45, 0.75, macro + (fineNoise - 0.5) * 0.25) * 0.45);
    // Banded rock: strata picked out by height + warp, fractured by fine noise.
    float strata = 0.8 + 0.2 * sin(vPosW.y * 0.42 + rockNoise * 9.0 + fineNoise * 2.0);
    float fracture = smoothstep(0.42, 0.68, rockNoise * 0.7 + micro * 0.3);
    vec3 rock = mix(vec3(0.075, 0.07, 0.068), vec3(0.3, 0.28, 0.26), fineNoise * 0.6 + rockNoise * 0.4);
    rock *= strata * (1.0 - fracture * 0.35);
    rock = mix(rock, vec3(0.22, 0.2, 0.17), smoothstep(0.35, 0.75, 0.5 + 0.5 * sin(wxz.y * 0.085 + vPosW.y * 0.2 + rockNoise * 5.0)) * 0.4);
    vec3 scree = mix(vec3(0.26, 0.23, 0.19), vec3(0.5, 0.45, 0.37), fineNoise * 0.6 + micro * 0.4);
    vec3 pine = mix(vec3(0.018, 0.055, 0.028), vec3(0.05, 0.115, 0.05), fineNoise);
    // Snow albedo stays moderate: under a 1.75x sun it still blooms toward
    // white, but the shading gradient across ridges survives instead of
    // clipping to a flat white sheet.
    vec3 snow = mix(vec3(0.5, 0.58, 0.72), vec3(0.76, 0.82, 0.93), fineNoise);
    vec3 a = grass;
    a = mix(a, rock, clamp(vSplat.y + flow * 0.32, 0.0, 1.0));
    a = mix(a, scree, clamp(vSplat.z * (0.5 + 0.5 * fineNoise), 0.0, 1.0));
    a = mix(a, pine, clamp(vSplat.w, 0.0, 1.0));
    snowAmount = clamp(vSplat.x, 0.0, 1.0);
    a = mix(a, snow, snowAmount);
    // Eroded gullies read darker and wetter than their shoulders.
    a *= 1.0 - smoothstep(0.4, 0.95, flow) * 0.34 * (1.0 - snowAmount * 0.7);
    col += a * mask.x;
  }

  // ——— Megacity valley floor: asphalt, sidewalks, lots, parks, lane paint ———
  if (mask.y > 0.004) {
    vec2 blk = wxz / 64.0;
    vec2 bi = floor(blk);
    vec2 bf = fract(blk) * 64.0;
    float bh = hash21(bi + 7.3);
    float edge = min(min(bf.x, 64.0 - bf.x), min(bf.y, 64.0 - bf.y));
    vec3 asphalt = mix(vec3(0.13, 0.14, 0.16), vec3(0.24, 0.25, 0.27), fineNoise * 0.45 + bh * 0.3);
    vec3 lot = hash21(bi + 1.7) > 0.68 ? vec3(0.045, 0.115, 0.04) : vec3(0.3, 0.31, 0.33);
    lot *= 0.8 + 0.4 * fineNoise;
    vec3 sidewalk = vec3(0.34, 0.35, 0.36) * (0.82 + 0.3 * micro);
    vec3 cg = asphalt;
    cg = mix(cg, lot, smoothstep(11.0, 12.0, edge));
    cg = mix(cg, sidewalk, smoothstep(5.0, 5.6, edge) * (1.0 - smoothstep(11.0, 12.0, edge)));
    // Dashed centre line down each road (both axes).
    float along = bf.y + bi.x * 17.0;
    float laneA = smoothstep(0.45, 0.15, abs(edge - 2.4)) * step(0.5, fract(along / 9.0));
    float alongB = bf.x + bi.y * 13.0;
    float laneB = smoothstep(0.45, 0.15, abs(edge - 2.4)) * step(0.5, fract(alongB / 9.0));
    cg = mix(cg, vec3(0.62, 0.48, 0.1), max(laneA, laneB) * 0.85);
    col += cg * mask.y;
  }

  // ——— Volcanic caldera: basalt, ash and crusted lava ———
  if (mask.z > 0.004) {
    vec3 basalt = mix(vec3(0.03, 0.027, 0.03), vec3(0.14, 0.12, 0.115), rockNoise);
    float columnar = smoothstep(0.55, 0.75, 0.5 + 0.5 * sin(wxz.x * 0.31 + wxz.y * 0.27 + rockNoise * 6.0));
    basalt *= 0.8 + 0.4 * columnar;
    vec3 ash = mix(vec3(0.14, 0.125, 0.115), vec3(0.3, 0.26, 0.22), fineNoise);
    vec3 vc = mix(basalt, ash, smoothstep(0.42, 0.8, macro));
    float crack = smoothstep(0.55, 0.8, 0.5 + 0.5 * sin(wxz.x * 0.31 + wxz.y * 0.17 + fineNoise * 7.0 + rockNoise * 4.0));
    vc = mix(vc, vec3(1.0, 0.36, 0.07), clamp(glow * (0.5 + crack), 0.0, 1.0) * 0.85);
    col += vc * mask.z;

    float lava = smoothstep(0.06, 0.8, glow) * mask.z;
    if (lava > 0.002) {
      float crust = 0.5 + 0.5 * sin(wxz.x * 0.11 + wxz.y * 0.07 + rockNoise * 9.0 + uTime * 0.3);
      float pulse = 0.72 + 0.28 * sin(uTime * 1.7 + wxz.x * 0.04 + wxz.y * 0.035 + crust * 7.0);
      vec3 hot = mix(vec3(1.0, 0.2, 0.02), vec3(1.0, 0.86, 0.45), smoothstep(0.3, 0.9, glow * (0.6 + crust * 0.6)));
      emissive += hot * lava * pulse * (1.7 + crust * 2.4);
    }
  }

  // ——— Desert coast: wind-rippled dunes, forested green islands, cliffs, seabed ———
  if (mask.w > 0.004) {
    // Wind ripples: warp a wave train across the dune field so crests curve
    // and fork, with a second finer ripple set riding on top.
    float warpA = (macro - 0.5) * 22.0;
    float rippleA = 0.5 + 0.5 * sin(wxz.x * 0.15 + wxz.y * 0.062 + warpA + fineNoise * 1.8);
    float rippleB = 0.5 + 0.5 * sin(wxz.x * 0.06 - wxz.y * 0.31 + warpA * 0.6 + rockNoise * 5.0);
    float ripple = rippleA * 0.65 + rippleB * 0.35;
    vec3 sand = mix(vec3(0.6, 0.45, 0.24), vec3(0.92, 0.79, 0.53), clamp(fineNoise * 0.5 + ripple * 0.32 + 0.12, 0.0, 1.0));
    sand *= 0.84 + 0.22 * ripple + grain * 0.06;
    // Slip-face shading: ripples facing the sun read brighter (fake relief).
    sand += vec3(0.05, 0.035, 0.01) * smoothstep(0.65, 0.95, rippleA) * smoothstep(0.1, 0.5, L.y + 0.4);

    // Coastal greenery: lowland flats above the beach and forested islands
    // turn from sand to grass and dark evergreen canopy.
    float flatness = smoothstep(0.5, 0.82, baseN.y);
    float coastVeg = smoothstep(7.0, 20.0, vPosW.y) * (1.0 - smoothstep(72.0, 118.0, vPosW.y)) * smoothstep(0.34, 0.6, macro) * flatness;
    // Tropical green: bright grass blending into dense, darker canopy.
    vec3 grassC = mix(vec3(0.05, 0.16, 0.045), vec3(0.2, 0.31, 0.085), rockNoise * 0.6 + fineNoise * 0.4);
    grassC = mix(grassC, vec3(0.035, 0.1, 0.04), clamp(vSplat.w, 0.0, 1.0) * 0.8);

    vec3 cliff = mix(vec3(0.29, 0.21, 0.14), vec3(0.56, 0.43, 0.29), rockNoise * 0.6 + fineNoise * 0.4);
    cliff *= 0.76 + 0.24 * sin(vPosW.y * 0.33 + rockNoise * 7.0 + fineNoise);
    float wet = 1.0 - smoothstep(-0.2, 2.2, vPosW.y);
    vec3 c = mix(sand, grassC, clamp(coastVeg, 0.0, 1.0));
    c = mix(c, c * 0.46, wet * (1.0 - coastVeg * 0.5));
    c = mix(c, cliff, clamp(vSplat.y * 1.02, 0.0, 1.0));
    vec3 seabed = mix(vec3(0.1, 0.35, 0.35), vec3(0.015, 0.09, 0.19), smoothstep(-3.0, -34.0, vPosW.y));
    float under = 1.0 - smoothstep(-0.7, 0.35, vPosW.y);
    c = mix(c, seabed, under);
    col += c * mask.w;
  }

  // ——— Rainforest: deep canopy, dark forest floor, river channels, karst rock ———
  if (mask2.x > 0.004) {
    float canopy = smoothstep(0.38, 0.68, macro * 0.62 + rockNoise * 0.48);
    float leaf = fineNoise * 0.6 + micro * 0.4;
    vec3 jfloor = mix(vec3(0.028, 0.07, 0.024), vec3(0.1, 0.16, 0.05), rockNoise * 0.6 + fineNoise * 0.4);
    vec3 canopyC = mix(vec3(0.03, 0.15, 0.042), vec3(0.15, 0.33, 0.082), canopy);
    canopyC = mix(canopyC, vec3(0.3, 0.36, 0.1), smoothstep(0.72, 0.9, 0.5 + 0.5 * sin(wxz.x * 0.017 + wxz.y * 0.023 + rockNoise * 6.0)) * 0.35);
    vec3 jc = mix(jfloor, canopyC, 0.55 + 0.35 * smoothstep(0.35, 0.65, leaf));
    // Rivers sit in the low valleys where flow accumulation is high.
    float river = smoothstep(0.55, 0.86, flow) * (1.0 - smoothstep(14.0, 26.0, vPosW.y));
    jc = mix(jc, vec3(0.05, 0.2, 0.22) * (0.7 + 0.3 * fineNoise), river * 0.85);
    // Steep karst walls turn to wet grey-brown limestone.
    jc = mix(jc, mix(vec3(0.2, 0.19, 0.16), vec3(0.42, 0.4, 0.34), rockNoise), clamp(vSplat.y * 0.7, 0.0, 1.0));
    col += jc * mask2.x;
  }

  // ——— Glacier ice sheet: blue crevasses, packed snow, nunatak crags ———
  if (mask2.y > 0.004) {
    float cre = 0.5 + 0.5 * sin(wxz.x * 0.043 + wxz.y * 0.021 + rockNoise * 7.0 + macro * 5.0);
    float crev = smoothstep(0.54, 0.7, cre * 0.72 + fineNoise * 0.28) * smoothstep(0.1, 0.4, rockNoise + flow * 0.5);
    vec3 ice = mix(vec3(0.72, 0.86, 0.97), vec3(0.93, 0.97, 1.0), fineNoise * 0.5 + rockNoise * 0.5);
    vec3 blue = mix(vec3(0.08, 0.3, 0.62), vec3(0.2, 0.5, 0.82), fineNoise);
    vec3 gc = mix(ice, blue, crev * 0.85);
    gc = mix(gc, mix(vec3(0.1, 0.1, 0.115), vec3(0.32, 0.33, 0.36), rockNoise), clamp(vSplat.y * 1.1, 0.0, 1.0));
    col += gc * mask2.y;
    snowAmount = max(snowAmount, mask2.y * (1.0 - crev * 0.6));
  }

  // ——— Arctic islands: snow, sea-ice floes and dark frozen channels ———
  if (mask2.z > 0.004) {
    float under = 1.0 - smoothstep(-0.6, 0.4, vPosW.y);
    float floe = smoothstep(0.38, 0.62, macro * 0.72 + rockNoise * 0.4) * (1.0 - smoothstep(1.5, 5.5, vPosW.y));
    vec3 snowA = mix(vec3(0.8, 0.88, 0.97), vec3(0.97, 0.99, 1.0), fineNoise);
    vec3 iceA = mix(vec3(0.42, 0.66, 0.82), vec3(0.76, 0.9, 0.97), rockNoise);
    vec3 waterA = mix(vec3(0.02, 0.1, 0.2), vec3(0.06, 0.22, 0.34), fineNoise);
    vec3 ac = mix(snowA, iceA, floe);
    ac = mix(ac, waterA, under);
    ac = mix(ac, mix(vec3(0.12, 0.12, 0.14), vec3(0.36, 0.36, 0.4), rockNoise), clamp(vSplat.y, 0.0, 1.0) * (1.0 - under));
    col += ac * mask2.z;
    snowAmount = max(snowAmount, mask2.z * (1.0 - under) * (1.0 - clamp(vSplat.y, 0.0, 1.0)));
  }

  // ——— Red rock canyons: banded strata, pale mesa caps, talus in the gorges ———
  if (mask2.w > 0.004) {
    float band = vPosW.y * 0.11 + macro * 9.0 + fineNoise * 0.6;
    vec3 red = mix(vec3(0.36, 0.12, 0.06), vec3(0.72, 0.3, 0.13), 0.5 + 0.5 * sin(band * 2.4));
    red = mix(red, vec3(0.82, 0.55, 0.33), 0.5 + 0.5 * sin(band * 1.3 + 1.7));
    vec3 cap = mix(vec3(0.55, 0.34, 0.2), vec3(0.78, 0.6, 0.4), fineNoise);
    float strata = smoothstep(0.3, 0.7, 0.5 + 0.5 * sin(vPosW.y * 0.62 + rockNoise * 8.0 + fineNoise * 1.5));
    vec3 cc = mix(red, cap, strata * 0.45 * smoothstep(70.0, 150.0, vPosW.y));
    cc *= 0.78 + 0.3 * fineNoise;
    cc = mix(cc, mix(vec3(0.42, 0.25, 0.15), vec3(0.62, 0.42, 0.26), fineNoise), clamp(vSplat.z, 0.0, 1.0) * 0.7);
    col += cc * mask2.w;
  }

  // ——— Endless dunes: golden sand with wind ripples and bright crests ———
  if (duneW > 0.004) {
    float warpD = (macro - 0.5) * 26.0;
    float ripA = 0.5 + 0.5 * sin(wxz.x * 0.11 + wxz.y * 0.05 + warpD + fineNoise * 1.4);
    float ripB = 0.5 + 0.5 * sin(wxz.x * 0.045 - wxz.y * 0.24 + warpD * 0.5 + rockNoise * 4.0);
    float ripD = ripA * 0.6 + ripB * 0.4;
    vec3 sandD = mix(vec3(0.7, 0.48, 0.24), vec3(0.97, 0.82, 0.52), clamp(fineNoise * 0.5 + ripD * 0.3 + 0.15, 0.0, 1.0));
    sandD *= 0.86 + 0.2 * ripD + grain * 0.05;
    sandD += vec3(0.06, 0.04, 0.012) * smoothstep(0.68, 0.96, ripA) * smoothstep(-0.05, 0.45, L.y + 0.2);
    col += sandD * duneW;
  }

  // ——— Procedural bump: perturb the shading normal with a cheap analytic gradient ———
  float bumpAmt = (1.0 - snowAmount * 0.55) * (0.6 + 0.5 * mask.w + 0.3 * mask.x + 0.45 * duneW + 0.35 * mask2.w);
  float bumpX = sin(wxz.x * 0.17 + wxz.y * 0.07 + rockNoise * 9.0) * (0.35 + micro);
  float bumpZ = sin(wxz.y * 0.19 - wxz.x * 0.05 + fineNoise * 8.0) * (0.35 + rockNoise);
  vec3 N = normalize(baseN + vec3(bumpX, 0.0, bumpZ) * 0.22 * bumpAmt);
  float ndl = max(dot(N, L), 0.0);

  // ——— Lighting (no shadow map on terrain: one sun + hemisphere ambient) ———
  vec3 light = hemi * 0.95 + uSunColor * ndl * 1.75;
  vec3 lit = col * light;

  // Snow and ice glints.
  vec3 H = normalize(L + V);
  if (snowAmount > 0.02) {
    float spec = pow(max(dot(N, H), 0.0), 48.0) * snowAmount * 1.5 * step(4.0, vPosW.y);
    lit += uSunColor * spec;
  }
  // Sun glint on wet sand and the glassy lava crust.
  lit += uSunColor * pow(max(dot(N, H), 0.0), 36.0) * mask.w * (1.0 - smoothstep(0.0, 2.2, vPosW.y)) * 0.5 * step(0.02, L.y);

  // Fissure emission is not shadowed: lava is its own light.
  lit += emissive;

  // Shoreline foam where sea level (y = 0) laps the land.
  if (mask.w > 0.004) {
    float foamBand = 0.55 + 0.3 * sin(uTime * 1.8 + wxz.x * 0.13 + wxz.y * 0.11);
    float foam = (1.0 - smoothstep(0.0, foamBand, abs(vPosW.y - 0.06))) * mask.w * (0.55 + 0.45 * vnoise2(wxz * 0.5 + uTime * 0.3));
    lit = mix(lit, vec3(0.82, 0.9, 0.94) * (0.6 + 0.4 * hemi), foam * 0.55);
  }

  lit = applyFog(lit, vPosW, uCamPos);
  gl_FragColor = vec4(lit, 1.0);
}
`;function gx(){return new Be({vertexShader:px,fragmentShader:mx,uniforms:{...Re},fog:!1})}const vx=`
attribute vec4 aData;
varying vec3 vPosW;
varying vec3 vNormalW;
varying vec3 vLocal;
varying vec3 vLocalN;
varying vec3 vScale;
varying vec3 vTint;
varying vec4 vData;

void main() {
  #ifdef USE_INSTANCING
    mat4 im = instanceMatrix;
  #else
    mat4 im = mat4(1.0);
  #endif
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vLocal = position;
  vLocalN = normal;
  vScale = vec3(length(im[0].xyz), length(im[1].xyz), length(im[2].xyz));
  vNormalW = normalize(mat3(modelMatrix) * mat3(im) * normal);
  vPosW = wp.xyz;
  #ifdef USE_INSTANCING_COLOR
    vTint = instanceColor;
  #else
    vTint = vec3(0.5);
  #endif
  vData = aData;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,xx=`
${Po}
${Cr}
${Us}
uniform vec3 uCamPos;
uniform vec3 uAmbSky;
uniform vec3 uAmbGround;
uniform float uTime;
varying vec3 vPosW;
varying vec3 vNormalW;
varying vec3 vLocal;
varying vec3 vLocalN;
varying vec3 vScale;
varying vec3 vTint;
varying vec4 vData;

void main() {
  vec3 N = normalize(vNormalW);
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(vPosW - uCamPos); // camera → fragment
  vec3 hemi = mix(uAmbGround, uAmbSky, N.y * 0.5 + 0.5);
  float ndl = max(dot(N, L), 0.0);
  float seed = vData.x;
  float litRatio = vData.y;
  float style = vData.z;

  // ——— Roofs ———
  if (abs(vLocalN.y) > 0.5) {
    vec3 roof = vTint * 0.4 + vec3(0.02);
    roof *= 0.78 + 0.44 * hash21(floor(vPosW.xz * 0.8));
    vec3 col = roof * (hemi + uSunColor * ndl * 1.5);
    gl_FragColor = vec4(applyFog(col, vPosW, uCamPos), 1.0);
    return;
  }

  // ——— Façade coordinates in metres (u across the wall, v up from street) ———
  bool alongZ = abs(vLocalN.z) > 0.5;
  float u = (alongZ ? vLocal.z * vScale.z : vLocal.x * vScale.x) + seed * 37.0;
  float v = (vLocal.y + 0.5) * vScale.y;
  vec3 T = alongZ ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);

  float bayW = mix(2.8, 3.9, style);
  float floorH = mix(3.3, 4.1, fract(style * 7.3));
  vec2 cell = vec2(u / bayW, v / floorH);
  vec2 id = floor(cell);
  vec2 f = fract(cell);
  float ground = step(id.y, 0.5);

  float h1 = hash21(id + vec2(seed * 13.1, seed * 7.7));
  float h2 = hash21(id.yx * 1.7 + vec2(seed * 3.3, 9.1));
  float mx = mix(mix(0.18, 0.3, h1), 0.07, ground);
  float my = mix(mix(0.24, 0.36, h2), 0.1, ground);
  vec2 w = vec2((f.x - mx) / (1.0 - 2.0 * mx), (f.y - my) / (1.0 - 2.0 * my));
  float inGlass = step(0.0, w.x) * step(w.x, 1.0) * step(0.0, w.y) * step(w.y, 1.0);

  // Façade panels: floor banding, grime, dirty base.
  float band = smoothstep(0.0, 0.06, f.y) * (1.0 - smoothstep(0.94, 1.0, f.y));
  vec3 panel = vTint * (0.76 + 0.24 * band);
  panel *= 0.84 + 0.22 * hash21(vec2(id.y * 0.37, seed * 91.0));
  panel *= mix(0.68, 1.0, smoothstep(2.0, 24.0, v));
  vec3 wallLit = panel * (hemi * 1.05 + uSunColor * ndl * 1.5);
  vec3 col = wallLit;

  if (inGlass > 0.5) {
    // ——— Interior mapping: virtual room behind this pane ———
    float Wr = bayW * (1.0 - 2.0 * mx);
    float Hr = floorH * (1.0 - 2.0 * my);
    float Dr = mix(2.4, 5.4, h2) * (1.0 + ground * 0.8);
    vec2 p0 = (w - 0.5) * vec2(Wr, Hr);

    // Ray from the eye through the pane, in the room's tangent frame
    // (x across the wall, y up, z into the room).
    float into = dot(V, N);
    vec3 dir = vec3(dot(V, T), V.y, -into);

    const float EPS = 1e-4;
    float tBack = Dr / max(-dir.z, EPS);
    float tx = abs(dir.x) > EPS ? ((sign(dir.x) * 0.5 * Wr - p0.x) / dir.x) : 1e9;
    float ty = abs(dir.y) > EPS ? ((sign(dir.y) * 0.5 * Hr - p0.y) / dir.y) : 1e9;
    float tHit = min(tBack, min(tx, ty));
    vec3 hp = vec3(p0, 0.0) + dir * tHit;

    // Room palette: warm or cool mood per cell.
    float mood = hash21(id * 0.73 + seed * 5.1);
    vec3 lampCol = mix(vec3(1.0, 0.76, 0.46), vec3(0.7, 0.86, 1.0), step(0.72, mood));
    vec3 wallCol = mix(vec3(0.82, 0.66, 0.5), vec3(0.58, 0.65, 0.72), step(0.78, mood));
    wallCol *= 0.8 + 0.3 * hash21(id + 3.1);

    vec3 lampPos = vec3(0.0, 0.3 * Hr, 0.5 * Dr);
    vec3 dl = hp - lampPos;
    float lampD = 1.0 / (1.0 + 0.55 * dot(dl, dl));
    vec3 room = wallCol * (0.16 + lampD * 1.25) * lampCol;

    if (tHit == tBack) {
      // Back wall: sofa / cabinet silhouette, plant, glowing screen.
      float fu = hp.x / Wr + 0.5;
      float fv = hp.y / Hr + 0.5;
      float sofa = step(0.1, fu) * step(fu, 0.55 + 0.2 * fract(mood * 5.3)) * step(fv, 0.36) * step(0.45, fract(mood * 3.17 + 0.2));
      float plant = step(0.78, fu) * step(0.1, fv) * step(fv, 0.55) * step(0.5, fract(mood * 9.1));
      float screen = step(0.3, fu) * step(fu, 0.62) * step(0.52, fv) * step(fv, 0.82) * step(0.62, fract(mood * 7.7));
      room = mix(room, room * vec3(0.32, 0.26, 0.22), sofa);
      room = mix(room, room * vec3(0.2, 0.42, 0.24), plant * 0.8);
      room = mix(room, lampCol * 0.55, screen);
    } else if (tHit == tx) {
      room *= 0.62; // side wall
    } else if (dir.y > 0.0) {
      room *= 0.95; // ceiling
      float fixture = step(abs(hp.x), Wr * 0.22) * step(abs(hp.z - 0.45 * Dr), Dr * 0.18);
      room += lampCol * fixture * 2.6;
    } else {
      room *= 0.5; // floor
    }

    float lit = step(hash21(id + vec2(seed * 3.7, seed * 11.3)), litRatio);
    lit = max(lit, ground);
    vec3 interior = room * lit * (ground > 0.5 ? 1.2 : 1.55) + wallCol * vec3(0.05, 0.07, 0.1) * (1.0 - lit);

    // Glass: fresnel sky reflection over the room, plus a sun glint.
    float facing = clamp(-into, 0.0, 1.0);
    float fres = 0.045 + 0.955 * pow(1.0 - facing, 5.0);
    vec3 R = reflect(V, N);
    R.y = abs(R.y);
    vec3 refl = skyGradient(normalize(R));
    vec3 Hh = normalize(L - V);
    float glint = pow(max(dot(N, Hh), 0.0), 260.0) * 7.0 * facing;

    vec3 glass = mix(interior + lampCol * 0.015, refl * (0.55 + 0.45 * facing), fres * 0.78);
    glass += uSunColor * glint;
    col = mix(wallLit, glass, 0.94);
    // Thin recess shading along the pane edge.
    float edge = smoothstep(0.0, 0.04, min(min(w.x, 1.0 - w.x), min(w.y, 1.0 - w.y)));
    col *= 0.7 + 0.3 * edge;
  }

  col = applyFog(col, vPosW, uCamPos);
  gl_FragColor = vec4(col, 1.0);
}
`;function _x(){return new Be({vertexShader:vx,fragmentShader:xx,uniforms:{...Re},fog:!1})}var Se=(i=>(i[i.Alpine=0]="Alpine",i[i.City=1]="City",i[i.Volcanic=2]="Volcanic",i[i.Coast=3]="Coast",i[i.Jungle=4]="Jungle",i[i.Glacier=5]="Glacier",i[i.Arctic=6]="Arctic",i[i.Canyon=7]="Canyon",i[i.Dunes=8]="Dunes",i))(Se||{});const tn=9,xh=[{id:"alpine",name:"Eroded Alpine Peaks",tagline:"snow · rock · scree · pine",color:"#bfe7ff"},{id:"megacity",name:"Shattered Megacity",tagline:"tower blocks · bridge arches · asphalt grids",color:"#c7a6ff"},{id:"volcanic",name:"Volcanic Caldera",tagline:"basalt ridges · glowing lava fissures",color:"#ff8a4a"},{id:"coast",name:"Desert Coast",tagline:"dunes · turquoise sea · forested islands",color:"#5fe1d6"},{id:"jungle",name:"Lush Rainforest",tagline:"dense canopy · winding rivers · karst towers",color:"#5fe08a"},{id:"glacier",name:"Glacier Ice Sheet",tagline:"blue crevasses · snowfields · nunataks",color:"#a9dcff"},{id:"arctic",name:"Arctic Islands",tagline:"sea ice · frozen channels · snowy islands",color:"#d6ecff"},{id:"canyon",name:"Red Rock Canyons",tagline:"mesas · deep gorges · banded strata",color:"#ff9d6b"},{id:"dunes",name:"Endless Dunes",tagline:"mega-dunes · wind ripples · desert haze",color:"#ffd27a"}],yx=.27,Mx=3e-5,Sx=12e-6,va=3e3,bx=.36;function wx(i,t){const e=ce(i*12e-5+3.7,t*12e-5-1.9,3,51)-.5;return ut(yx-t*Mx+i*Sx+e*bx,0,1)}function Ex(i,t){const e=ce(i*16e-5-7.1,t*16e-5+4.4,3,97)-.5;return ut(.5+e*1.55,0,1)}function pn(i,t,e){const n=wx(i,t),s=Ex(i,t),o=1-zt(.36,.46,n),r=zt(.54,.64,n),a=1-o-r,l=zt(.42,.58,s),c=1-zt(.07,.17,n),h=$l(i,t),u=zt(.5,.68,h),d=zt(.44,.6,ce(i*19e-5+17.3,t*19e-5-9.1,3,419)),f=zt(.2,.48,h),g=zt(.47,.62,ce(i*17e-5-12.7,t*17e-5+6.6,3,433));e[0]=o*(1-c),e[1]=a,e[2]=r*l*(1-d),e[3]=r*(1-l)*f,e[4]=r*l*d,e[5]=o*c*(1-u),e[6]=o*c*u,e[7]=r*(1-l)*(1-f)*g,e[8]=r*(1-l)*(1-f)*(1-g)}const Tx=new Float32Array(tn);function _h(i,t){const e=Tx;pn(i,t,e);let n=0,s=1;for(let l=1;l<tn;l++)e[l]>e[n]&&(n=l),l!==n&&e[l]>e[s]&&(s=l);s===n&&(s=(n+1)%tn);const o=xh[n],r=e[s],a=[];for(let l=0;l<tn;l++)a.push(e[l]);return{index:n,id:o.id,name:o.name,tagline:o.tagline,blend:r>.2?`blending into ${xh[s].name}`:null,color:o.color,weights:a}}function $l(i,t){return zt(.5,.66,ce(i*32e-5+11.3,t*32e-5-5.2,2,137))}function Ax(i,t){const e=i+(ce(i*78e-5+3.1,t*78e-5-7.2,2,205)-.5)*620,n=t+(ce(i*78e-5-5.5,t*78e-5+2.4,2,207)-.5)*620,s=ce(e*42e-5+1.1,n*42e-5-2.3,3,211),o=un(e*.00105,n*.00105,5,223),r=un(e*.0031+5.3,n*.0031-3.1,4,227),a=un(e*.0086-1.7,n*.0086+4.4,3,229),l=230+920*zt(.22,.72,s),c=Math.pow(o,1.18)*.66+r*.26+a*.1;return 58+s*96+c*l}function Rx(i,t){return 46+(ce(i*6e-4+9.1,t*6e-4-4.3,3,241)-.5)*24}function Cx(i,t){const e=zt(.28,.76,ce(i*5e-4+2.7,t*5e-4+7.4,2,257)),n=un(i*.00125-6.2,t*.00125+8.5,4,251),s=(ce(i*.0042,t*.0042,3,263)-.5)*16;return 44+n*(110+470*e)+s}function Px(i,t){const e=$l(i,t);if(e<.25)return 0;const n=zt(.575,.7,ce(i*.00105+21.7,t*.00105-13.4,3,281)),s=zt(.7,.82,ce(i*.0036-4.6,t*.0036+9.8,2,283));return ut(e*Math.max(n,s*.72),0,1)}function Lx(i,t){const e=$l(i,t),n=(ce(i*.0011+7.7,t*.0011+2.1,2,273)-.5)*260,s=ce((i+n)*.0016+4.2,(t-n*.6)*.0016-1.4,4,271),o=un(i*.0031-2.2,t*.0031+6.6,3,277),r=Math.sin((i*.9+t*.35)*.0037+s*5)*3.2;let a=10+Math.pow(s,1.25)*46+o*22+r;a=Math.max(a,-6);const l=Px(i,t);if(l>.001){const c=un(i*.006+2.3,t*.006-8.1,2,285)*26;a+=l*(176+c)+Math.min(1,l*3)*16}return a-e*190}function Dx(i,t){const e=ce(i*52e-5+31.2,t*52e-5-14.8,3,443),n=un(i*.0016-4.4,t*.0016+2.9,4,447),s=ce(i*44e-5+5.1,t*44e-5-8.3,2,449),o=1-zt(0,.055,Math.abs(s-.5)),r=zt(.46,.72,ce(i*9e-4-2.2,t*9e-4+7.7,2,457)),a=Math.pow(un(i*.004+1.3,t*.004-6.2,3,453),2.4)*130*r;return 40+e*140+n*92+a-o*32}function Ix(i,t){const e=i+(ce(i*6e-4+11.1,t*6e-4-3.3,2,459)-.5)*480,n=t+(ce(i*6e-4-7.7,t*6e-4+5.5,2,460)-.5)*480,s=ce(e*28e-5+41.7,n*28e-5+3.3,3,461),o=un(e*.00105-3.3,n*.00105+6.1,3,463),r=zt(.5,.72,ce(i*7e-4-9.4,t*7e-4+2.8,2,479)),a=Math.pow(un(i*.0034+2.2,t*.0034-5.5,4,467),1.7)*300*r,l=Math.sin((i*.8-t*.6)*.0016+o*5)*6;return 110+s*150+o*85+a+l}function Nx(i,t){const e=ce(i*34e-5+51.2,t*34e-5-17.6,3,487),n=zt(.57,.7,e),s=un(i*.0021-3.3,t*.0021+8.1,3,491),o=zt(.5,.58,ce(i*.0016+4.1,t*.0016+9.7,2,499));return-24+n*(62+150*s+46*zt(.2,.7,e))+o*27}function Ux(i,t){const e=i+(ce(i*7e-4+1.9,t*7e-4-6.1,2,501)-.5)*300,n=t+(ce(i*7e-4-4.3,t*7e-4+2.7,2,502)-.5)*300,s=ce(e*36e-5-8.3,n*36e-5+12.1,3,503),o=Math.pow(un(e*95e-5+3.2,n*95e-5-6.4,4,509),1.3),r=(ce(i*.0032,t*.0032,2,521)-.5)*18;return Math.max(8,100+s*140-o*165+r)}function Fx(i,t){const e=(ce(i*8e-4-3.4,t*8e-4+5.2,2,523)-.5)*420,n=ce((i+e)*9e-4+11.1,(t-e*.5)*9e-4-4.4,3,541),s=un((i+e*.6)*.0015+1.7,(t-e*.3)*.0015+4.4,3,547),o=Math.sin((i*.82+t*.57)*.0052+n*7)*5.5;return 22+n*74+Math.pow(s,1.5)*92+o}const ql=[Ax,Rx,Cx,Lx,Dx,Ix,Nx,Ux,Fx],Ox=150,Pr=2600,Yl=.11;function To(i,t){pn(i,t,yh);let e=0;for(let n=0;n<tn;n++){const s=yh[n];s>.002&&(e+=s*ql[n](i,t))}return e}const yh=new Float32Array(tn);function Lr(i,t,e){const n=t-i.x,s=e-i.z,o=Math.sin(i.yaw),r=-Math.cos(i.yaw),a=Math.cos(i.yaw),l=Math.sin(i.yaw);return{s:n*o+s*r,r:n*a+s*l}}const zx=-330,Ef=330,Kl=180,Mh=80;function Bx(i){const t=Math.max(zx-i,i-Ef,0);return t>=Mh?0:Kl*(1-zt(0,Mh,t))}function kx(i,t,e,n){const s=Math.max(0,Math.abs(t)-i.length/2);return i.width/2+e+Math.min(s,Pr)*n}function Zl(i,t,e,n,s){return kx(i,t,n,s)+(e>0?Bx(t):0)}function Gx(i,t,e){const{s:n,r:s}=Lr(i,t,e),o=Math.max(0,Math.abs(n)-i.length/2),r=Math.max(0,o-Pr),a=Math.max(0,Math.abs(s)-Zl(i,n,s,6,Yl)),l=Math.hypot(r,a);return 1-zt(0,Ox,l)}function xa(i,t,e=30){for(const n of Un){const{s,r:o}=Lr(n,i,t);if(!(Math.max(0,Math.abs(s)-n.length/2)>Pr+e)&&Math.abs(o)<Zl(n,s,o,e+8,Yl))return!0}return!1}function Hx(i,t){for(const e of Un){const{s:n,r:s}=Lr(e,i,t),o=Math.max(0,Math.abs(n)-e.length/2),r=Math.max(0,o-Pr),a=Math.max(0,Math.abs(s)-Zl(e,n,s,10,Yl));if(r===0&&a===0)return 1;if(r<36&&a<36)return 1-zt(0,36,Math.hypot(r,a))}return 0}function Tf(i,t,e){for(const n of Un){const s=Gx(n,i,t);s>5e-4&&(e+=(n.elevation-e)*s)}return e}function Af(i,t,e,n,s,o,r){const a=Math.sin(e),l=-Math.cos(e),c=Math.cos(e),h=Math.sin(e);let u=0;for(let d=-n/2-40;d<=n/2+40;d+=70)for(let f=-s/2-40;f<=s/2+Kl+26;f+=24){const g=To(i+a*d+c*f,t+l*d+h*f);if(g<8)return 1/0;const v=Math.abs(g-o);if(v>u&&(u=v),u>r)return u}return u}function Js(i,t,e,n,s,o,r){const a=new Float32Array(tn),l=(c,h)=>r.some(u=>Math.hypot(u.x-c,u.z-h)<4200);for(const c of[!0,!1]){const h=c?.72:.5,u=c?40:90,d=c?50:130;for(let f=36e3;f>=-44e3;f-=1400)for(let g=-34e3;g<=34e3;g+=1400){if(pn(g,f,a),a[e]<h||l(g,f))continue;const v=To(g,f);if(v<14||v>460)continue;let m=!0;for(const[p,_]of[[-620,0],[620,0],[0,-620],[0,620]]){const S=To(g+p,f+_);if(S<12||Math.abs(S-v)>u){m=!1;break}}if(m&&!(Af(g,f,n,s,o,v,d)>d))return{id:i,name:t,x:g,z:f,yaw:n,length:s,width:o,elevation:Math.max(14,v+3)}}}return{id:i,name:t,x:0,z:3e4,yaw:n,length:s,width:o,elevation:14}}function Vx(){const i=[];i.push({id:"alpine",name:"Alpine Valley",x:1600,z:3600,yaw:0,length:1250,width:48,elevation:0});{let t=-6400,e=-1;const n=new Float32Array(tn);for(let o=va-1800;o>=va-15e3;o-=150)pn(0,o,n),n[1]>e&&(e=n[1],t=o);let s=-1500;for(const o of[-1500,1500,-2300,2300,0])if(pn(o,t,n),n[1]>.55){s=o;break}i.push({id:"city",name:"Megacity Basin",x:s,z:t,yaw:0,length:1300,width:54,elevation:0})}{const t=new Float32Array(tn);let e=null;t:for(let n=va;n>=-52e3;n-=400)for(let s=-3e4;s<=3e4;s+=400){if(pn(s,n,t),t[3]<.72)continue;const o=To(s,n);if(o<14||o>96)continue;const r=Af(s,n,.35,1250,46,o,46);if(!(r>46)&&((!e||r<e.dev)&&(e={x:s,z:n,h:o,dev:r}),r<=14))break t}e&&i.push({id:"island",name:"Coral Island",x:e.x,z:e.z,yaw:.35,length:1250,width:46,elevation:e.h+4})}for(const t of i)t.elevation===0&&(t.elevation=Math.max(14,To(t.x,t.z)));return i.push(Js("glacier","Glacier Base",5,.55,1300,48,i)),i.push(Js("arctic","Arctic Outpost",6,.2,1200,46,i)),i.push(Js("jungle","Rainforest Clearing",4,.9,1200,46,i)),i.push(Js("canyon","Canyon Mesa",7,1.25,1300,48,i)),i.push(Js("dunes","Dune Oasis",8,.6,1300,48,i)),i}const Un=Vx();Un[0];function Wx(i,t,e){let n=0;for(let s=0;s<tn;s++){const o=e[s];o>.002&&(n+=o*ql[s](i,t))}return Tf(i,t,n)}function Xx(i,t,e,n,s,o){if(i<.02)return 0;const r=(1-zt(210,420,t))*(.35+.65*zt(.35,.75,n+e*.6)),a=zt(.42,.72,un(s*.006,o*.006,2,313)),l=a*(.5+.5*e);return ut(i*Math.max(r*a*1.35,l*.85),0,1)}function Sh(i,t,e,n,s){if(i<.15)return 0;const o=zt(58,110,t)*(1-zt(330,430,t+e*160)),r=zt(.42,.62,ce(n*.0042+3.3,s*.0042-8.8,2,331)),a=1-zt(.28,.5,e);return ut(i*o*r*a,0,1)}function $x(i,t,e,n,s){if(i<.2||t<14)return 0;const o=zt(14,28,t)*(1-zt(84,136,t+e*90)),r=zt(.36,.56,ce(n*.0058+8.1,s*.0058-2.4,2,353)),a=1-zt(.3,.58,e);return ut(i*o*r*a*1.25,0,1)}function qx(i,t,e,n,s){if(i<.2||t<16)return 0;const o=zt(16,32,t)*(1-zt(310,400,t+e*140)),r=zt(.3,.5,ce(n*.005+2.6,s*.005-6.3,2,367)),a=1-zt(.36,.62,e);return ut(i*o*r*a*1.35,0,1)}function Yx(i,t,e,n,s){if(i<.2||t<12)return 0;const o=zt(.55,.7,ce(n*.0051-3.7,s*.0051+2.2,2,347)),r=zt(12,46,t)*(1-zt(380,480,t));return ut(i*o*zt(.1,.3,e)*r,0,1)}const bh=[0,-1,1,0,0,-1,1,-1,1],wh=[0,0,0,-1,1,-1,-1,1,1],Eh=[.34,.11,.11,.11,.11,.055,.055,.055,.055];function Kx(i,t,e,n){const s=n.inertia,o=n.capacity,r=n.erosion,a=n.deposition,l=n.evaporate,c=n.gravity,h=n.maxLifetime,u=n.minCapacity??.008,d=new Float32Array(t*t),f=new Float32Array(t*t),g=new Float32Array(t*t),v=i.slice();let m=1/0,p=-1/0;for(let F=0;F<i.length;F++){const U=i[F];U<m&&(m=U),U>p&&(p=U)}const _=Math.max(1e-5,p-m),S=1/_,x=i;for(let F=0;F<x.length;F++)x[F]=(x[F]-m)*S;const D=Wi(n.seed),b=t-1.001;let T=0,w=0,M=0;function y(F,U){const H=Math.floor(F),N=Math.floor(U),X=F-H,et=U-N,lt=N*t+H,ct=x[lt],dt=x[lt+1],k=x[lt+t],Y=x[lt+t+1];w=(dt-ct)*(1-et)+(Y-k)*et,M=(k-ct)*(1-X)+(Y-dt)*X,T=ct*(1-X)*(1-et)+dt*X*(1-et)+k*(1-X)*et+Y*X*et}for(let F=0;F<n.droplets;F++){let U=.5+D()*(t-2),H=.5+D()*(t-2),N=0,X=0,et=1,lt=1,ct=0;for(let dt=0;dt<h;dt++){const k=Math.floor(U),Y=Math.floor(H),ft=U-k,st=H-Y,yt=Y*t+k;y(U,H);const Nt=T;N=N*s-w*(1-s),X=X*s-M*(1-s);const Mt=Math.hypot(N,X);if(Mt<1e-7){const P=D()*Math.PI*2;N=Math.cos(P),X=Math.sin(P)}else{const P=1/Mt;N*=P,X*=P}if(U+=N,H+=X,U<.5||U>b-.5||H<.5||H>b-.5)break;y(U,H);const Ot=T-Nt,tt=e?e[yt]:1;d[yt]+=lt*et*tt;const K=Math.max(-Ot*et*lt*o,u);if(ct>K||Ot>0){const P=Ot>0?Math.min(Ot*tt,ct):(ct-K)*a*tt,ht=Y*t+k,ot=(1-ft)*(1-st),pt=ft*(1-st),mt=(1-ft)*st,Ft=ft*st;x[ht]+=P*ot,x[ht+1]+=P*pt,x[ht+t]+=P*mt,x[ht+t+1]+=P*Ft,f[ht]+=P*ot,f[ht+1]+=P*pt,f[ht+t]+=P*mt,f[ht+t+1]+=P*Ft,ct-=P}else{const P=Math.min((K-ct)*r*tt,-Ot);if(P>0&&k>0&&Y>0&&k<t-2&&Y<t-2){let ht=0;for(let ot=0;ot<9;ot++){const pt=(Y+wh[ot])*t+(k+bh[ot]),mt=P*Eh[ot],Ft=Math.min(Math.max(0,x[pt]-.02),mt);x[pt]-=Ft,g[pt]+=Ft,ht+=Ft}ct+=ht}}if(et=Math.sqrt(Math.max(0,et*et-Ot*c)),et>12&&(et=12),lt*=1-l,lt<.012)break}}for(let F=0;F<t;F++)for(let U=0;U<t;U++){const H=F*t+U,N=Math.min(U,F,t-1-U,t-1-F),X=N>=2?1:(N+.35)/2.35;i[H]=v[H]+(m+x[H]*_-v[H])*X}const A=new Float32Array(t*t);let O=1e-6,C=1e-6,z=1e-6;for(let F=0;F<t;F++)for(let U=0;U<t;U++){let H=0;for(let X=0;X<9;X++){const et=U+bh[X],lt=F+wh[X];et<0||lt<0||et>=t||lt>=t||(H+=d[lt*t+et]*Eh[X])}const N=F*t+U;A[N]=H,H>O&&(O=H),f[N]>C&&(C=f[N]),g[N]>z&&(z=g[N])}for(let F=0;F<d.length;F++)d[F]=Math.pow(A[F]/O,.55),f[F]=f[F]/C,g[F]=Math.min(1,g[F]/z);return{flow:d,sed:f,ero:g}}function Rf(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,l=new He;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in o){const u=Th(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);const g=Th(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Th(i){let t,e,n,s=-1,o=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Ge(r,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else r.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ah=Math.PI*2;function Cf(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Zx(i){return i.index?i.toNonIndexed():i}function jl(i,t){i.deleteAttribute("uv");const e=i.getAttribute("position"),n=i.getAttribute("normal"),s=new Float32Array(e.count*3);for(let o=0;o<e.count;o++){const r=t(e.getX(o),e.getY(o),e.getZ(o),n?n.getX(o):0,n?n.getY(o):1,n?n.getZ(o):0);s[o*3]=r[0],s[o*3+1]=r[1],s[o*3+2]=r[2]}return i.setAttribute("color",new Ge(s,3)),i}function xr(i,t,e){return[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}function jx(i){const{height:t,trunkR:e,baseR:n,tiers:s,seg:o,droop:r,ragged:a,startFrac:l,seed:c}=i,h=Cf(c),u=t*.92,d=new _e(e*.22,e,u,6,2,!0);d.translate(0,u/2,0),jl(d,(w,M)=>{const y=Math.min(1,M/u);return[.09-.04*y,.06-.026*y,.04-.016*y]});const f=[],g=[],v=[],m=t*l,p=t-m,_=[.02,.044,.03],S=[.05,.105,.056],x=[.1,.19,.082],D=[.17,.26,.1],b=(w,M,y,A,O)=>{const C=w+M,z=y*.13,F=f.length/3;for(let U=0;U<o;U++){const H=A+U/o*Ah;f.push(Math.cos(H)*z,C,Math.sin(H)*z);const N=xr(_,S,.25+.3*O);g.push(N[0],N[1],N[2])}for(let U=0;U<o;U++){const H=A+U/o*Ah,N=U%2===0,X=y*(N?1:.82)*(1+(h()-.5)*2*a),et=w-M*r*(.45+h()*.9)*(N?1.12:.66);f.push(Math.cos(H)*X,et,Math.sin(H)*X);const lt=.8+h()*.34,ct=xr(xr(S,x,O),D,(N?.42:.2)*(.5+.5*O)+h()*.12);g.push(ct[0]*lt,ct[1]*lt,ct[2]*lt)}for(let U=0;U<o;U++){const H=F+U,N=F+(U+1)%o,X=F+o+U,et=F+o+(U+1)%o;v.push(H,et,X,H,N,et)}};for(let w=0;w<s;w++){const M=w/s,y=w/Math.max(1,s-1),A=m+p*M*.84,O=p/s*(1.6+.4*M),C=Math.max(n*.09,n*(1-.9*Math.pow((w+.18)/s,.92))*(.86+h()*.26));b(A,O,C,c*.7+w*2.39996+(h()-.5)*.5,y)}b(m+p*.9,p*.13,Math.max(n*.085,.16),c+s*2.39996,1);const T=new He;return T.setAttribute("position",new he(f,3)),T.setAttribute("color",new he(g,3)),T.setIndex(v),T.computeVertexNormals(),Rf([d,T],!1)}function Jx(i,t,e,n,s,o,r,a){const l=new Le(1,7,5),c=l.getAttribute("position"),h=.78+a()*.42;for(let u=0;u<c.count;u++){const d=c.getX(u),f=c.getY(u),g=c.getZ(u),v=Math.sin(d*12.9898+f*78.233+g*37.719)*43758.5453,m=h+(v-Math.floor(v)-.5)*.5;c.setXYZ(u,i+d*n*m,t+f*s*m,e+g*o*m)}return l.computeVertexNormals(),jl(l,(u,d,f,g,v)=>{const m=Math.min(1,Math.max(0,v*.5+.5)),p=xr([.022,.05,.024],[.115,.21,.07],m*.85+r*.15);return[p[0]*r*1.25,p[1]*(.9+r*.2),p[2]*(.85+r*.5)]})}function Qx(){const i=Cf(4471),t=7.4,e=new _e(.2,.48,t,7,3,!0);e.translate(0,t/2,0);const n=e.getAttribute("position");for(let a=0;a<n.count;a++){const l=n.getY(a)/t;n.setX(a,n.getX(a)+l*l*.75),n.setZ(a,n.getZ(a)+l*l*.3)}e.computeVertexNormals(),jl(e,(a,l)=>{const c=Math.min(1,l/t);return[.11-.04*c,.09-.035*c,.07-.028*c]});const s=[e],o=[[.85,9.3,.35,3,2.3,2.9],[-1.6,8.2,-.8,2.2,1.8,2.2],[2.6,8,.9,2.1,1.7,2],[.4,7.6,2.3,2,1.6,1.9],[.9,8,-2.2,2.1,1.7,2],[.9,10.9,.3,1.9,1.4,1.9]];for(const[a,l,c,h,u,d]of o)s.push(Jx(a,l,c,h,u,d,.55+i()*.6,i));return Rf(s.map(Zx),!1)}function t_(){return new _e(.82,1.05,1,6,1).translate(0,.5,0)}function e_(){const i=new Co;i.moveTo(-38,0),i.lineTo(-38,28),i.lineTo(38,28),i.lineTo(38,0),i.lineTo(22,0),i.absarc(0,0,22,0,Math.PI,!1),i.lineTo(-38,0);const t=new Ns(i,{depth:9,bevelEnabled:!1,curveSegments:20});return t.translate(0,0,-4.5),t.computeVertexNormals(),t}const Pf=[{height:13.5,trunkR:.27,baseR:2,tiers:8,seg:9,droop:.26,ragged:.18,startFrac:.12,seed:101},{height:11.2,trunkR:.34,baseR:2.95,tiers:7,seg:10,droop:.22,ragged:.24,startFrac:.15,seed:211},{height:9.4,trunkR:.25,baseR:2.25,tiers:5,seg:8,droop:.16,ragged:.34,startFrac:.24,seed:337}],Lf=[null,null,null];let Df=null,If=null,Nf=null,n_=null,i_=null,s_=null;const _r=Pf.length;function Uf(i=0){const t=(i%_r+_r)%_r;return Lf[t]??=jx(Pf[t])}function o_(){return Uf(0)}function r_(){return Df??=Qx()}function Ff(){return If??=t_()}function Of(){return Nf??=e_()}function a_(i){return i===Nf||i===If||i===Df||Lf.includes(i)||i===o_()||i===Of()||i===Ff()}function Rh(){return n_??=new Vl({vertexColors:!0,side:Ne,emissive:397578})}function l_(){return i_??=new Vl({color:6115670,emissive:920594})}function c_(){return s_??=new Zt({color:10262930,roughness:.86,metalness:.05})}const Ch=new xe,Ph=new I,Lh=new sn,Dh=new En,Ih=new I,_a=new Rt;function ar(i,t,e,n){if(e.length===0)return null;const s=new Ts(i,t,e.length);let o=!1;for(let r=0;r<e.length;r++){const a=e[r];Ph.set(a.x,a.y,a.z),Dh.set(a.rotX??0,a.rotY,a.rotZ??0),Lh.setFromEuler(Dh),Ih.set(a.sx,a.sy,a.sz),Ch.compose(Ph,Lh,Ih),s.setMatrixAt(r,Ch),a.tint!==void 0&&(o=!0,_a.setHex(a.tint),s.setColorAt(r,_a))}if(o){for(let r=0;r<e.length;r++)e[r].tint===void 0&&s.setColorAt(r,_a.setRGB(1,1,1));s.instanceColor&&(s.instanceColor.needsUpdate=!0)}return s.instanceMatrix.needsUpdate=!0,s.name=n,s.matrixAutoUpdate=!1,s.frustumCulled=!1,s}const Qe=1024,h_=64,u_=32,Qs=1,On=6,f_=24e3,d_=4e3,zn=64,p_=[8160400,9409692,6712698,8880780,10134187,5265766,3951196,7367288];function Nh(i,t){return 700+(ce(i*.006+1.7,t*.006-4.2,2,401)-.5)*180}const Ie=new Float32Array(tn),m_=[1,.03,.55,.3,.35,.15,.25,.6,.35];class Sn{constructor(t,e){this.terrainMat=t,this.cityMat=e,this.group.name="world-streamer"}group=new ye;stats={chunks:0,queued:0,lastGenMs:0,totalGen:0};chunks=new Map;boxCells=new Map;queue=[];pending=new Set;lastCx=Number.NaN;lastCz=Number.NaN;static chunkKey(t,e,n){return`${t},${e},${n}`}prewarm(t,e){const n=Math.floor(t/Qe),s=Math.floor(e/Qe);for(let o=-On;o<=On;o++)for(let r=-On;r<=On;r++){const a=Math.max(Math.abs(r),Math.abs(o)),l=a<=Qs?0:1,c=Sn.chunkKey(n+r,s+o,l);this.chunks.has(c)||(a<=Qs?this.buildChunk(n+r,s+o,l):this.enqueue(n+r,s+o,l,a))}this.lastCx=n,this.lastCz=s}enqueue(t,e,n,s){const o=Sn.chunkKey(t,e,n);this.pending.has(o)||(this.pending.add(o),this.queue.push({cx:t,cz:e,lod:n,dist:s}))}update(t,e){const n=Math.floor(t/Qe),s=Math.floor(e/Qe);if(n!==this.lastCx||s!==this.lastCz){this.lastCx=n,this.lastCz=s;for(const[o,r]of this.chunks){const a=Math.max(Math.abs(r.cx-n),Math.abs(r.cz-s)),l=a<=On,c=a<=Qs?0:1;(!l||r.lod!==c)&&(this.removeChunk(o,r),l&&this.enqueue(r.cx,r.cz,c,a))}for(let o=-On;o<=On;o++)for(let r=-On;r<=On;r++){const a=Math.max(Math.abs(r),Math.abs(o)),l=n+r,c=s+o,h=a<=Qs?0:1,u=Sn.chunkKey(l,c,h);this.chunks.has(u)||this.enqueue(l,c,h,Math.hypot(r,o))}this.queue.sort((o,r)=>o.dist-r.dist)}this.stats.queued=this.queue.length,this.stats.chunks=this.chunks.size}processQueue(t=5){const e=performance.now();for(;this.queue.length>0;){const n=this.queue.shift();this.pending.delete(Sn.chunkKey(n.cx,n.cz,n.lod));const s=Math.max(Math.abs(n.cx-this.lastCx),Math.abs(n.cz-this.lastCz));if(s>On)continue;const o=s<=Qs?0:1;if(o!==n.lod){this.enqueue(n.cx,n.cz,o,s);continue}const r=Sn.chunkKey(n.cx,n.cz,n.lod);if(!this.chunks.has(r)&&(this.buildChunk(n.cx,n.cz,n.lod),performance.now()-e>=t))break}this.stats.queued=this.queue.length,this.stats.chunks=this.chunks.size}removeChunk(t,e){this.chunks.delete(t),this.group.remove(e.group),e.group.traverse(s=>{s instanceof Ts&&s.dispose()});for(const s of e.ownedGeometries)s.dispose();e.group.traverse(s=>{const o=s;o.geometry&&!a_(o.geometry)&&(e.ownedGeometries.includes(o.geometry)||o.geometry.dispose())});const n=`${e.cx},${e.cz}`;this.boxCells.get(n)===e.boxes&&this.boxCells.delete(n)}gridHeight(t,e,n,s,o,r,a){const l=ut((r-s)/n,0,e-1.001),c=ut((a-o)/n,0,e-1.001),h=Math.floor(l),u=Math.floor(c),d=l-h,f=c-u,g=u*e+h;return t[g]*(1-d)*(1-f)+t[g+1]*d*(1-f)+t[g+e]*(1-d)*f+t[g+e+1]*d*f}gridSlope(t,e,n,s,o,r,a){const l=n,c=(this.gridHeight(t,e,n,s,o,Math.min(s+(e-1)*n,r+l),a)-this.gridHeight(t,e,n,s,o,Math.max(s,r-l),a))/(2*l),h=(this.gridHeight(t,e,n,s,o,r,Math.min(o+(e-1)*n,a+l))-this.gridHeight(t,e,n,s,o,r,Math.max(o,a-l)))/(2*l);return Math.hypot(c,h)}buildChunk(t,e,n){const s=performance.now(),o=n===0?h_:u_,r=o+1,a=Qe/o,l=t*Qe,c=e*Qe,h=r*r,u=new Float32Array(h),d=new Float32Array(h*tn),f=new Float32Array(h);for(let z=0;z<r;z++){const F=c+z*a;for(let U=0;U<r;U++){const H=l+U*a,N=z*r+U;pn(H,F,Ie);let X=0,et=0;for(let lt=0;lt<tn;lt++){const ct=Ie[lt];d[N*tn+lt]=ct,ct>.002&&(X+=ct*ql[lt](H,F)),et+=ct*m_[lt]}X=Tf(H,F,X),u[N]=X,f[N]=et*(1-Hx(H,F))}}const g=Math.floor(Bi(t*12.9898+4.1,e*78.233-2.7)*2**30),v=Kx(u,r,f,{droplets:n===0?f_:d_,seed:g,inertia:.06,capacity:3.6,erosion:.34,deposition:.3,evaporate:.02,gravity:4,maxLifetime:44}),m=new Float32Array(h*3),p=new Float32Array(h*3),_=new Float32Array(h*4),S=new Float32Array(h*4),x=new Float32Array(h*4),D=new Float32Array(h*4),b=new Uint32Array(o*o*6);let T=1/0,w=-1/0;for(let z=0;z<r;z++){const F=c+z*a;for(let U=0;U<r;U++){const H=l+U*a,N=z*r+U,X=u[N];X<T&&(T=X),X>w&&(w=X);const et=u[z*r+Math.max(0,U-1)],lt=u[z*r+Math.min(r-1,U+1)],ct=u[Math.max(0,z-1)*r+U],dt=u[Math.min(r-1,z+1)*r+U],k=(U===0||U===r-1?1:2)*a,Y=(z===0||z===r-1?1:2)*a,ft=(lt-et)/k,st=(dt-ct)/Y,yt=1/Math.hypot(ft,1,st),Nt=yt,Mt=1-Nt;m[N*3]=H,m[N*3+1]=X,m[N*3+2]=F,p[N*3]=-ft*yt,p[N*3+1]=Nt,p[N*3+2]=-st*yt;const Ot=N*tn,tt=d[Ot+Se.Alpine],K=d[Ot+Se.City],P=d[Ot+Se.Volcanic],ht=d[Ot+Se.Coast],ot=d[Ot+Se.Jungle],pt=d[Ot+Se.Glacier],mt=d[Ot+Se.Arctic],Ft=d[Ot+Se.Canyon],xt=d[Ot+Se.Dunes],L=v.flow[N],E=v.sed[N],V=v.ero[N],nt=Nh(H,F),at=(tt*zt(nt,nt+90,X)+pt*.92+mt*.88+Ft*0)*(1-zt(.3,.62,Mt))*(1-zt(.45,.9,L)*.6),Q=ut(tt*Math.min(1,zt(.16,.4,Mt)*.95+zt(.5,.9,V)*.45)+ht*zt(.2,.45,Mt)+Ft*zt(.14,.4,Mt)+pt*zt(.2,.42,Mt)+mt*zt(.22,.46,Mt)*.8,0,1),Tt=(tt+Ft*.6)*zt(.44,.8,E)*(1-at),St=Sh(tt,X,Mt,H,F);_[N*4]=ut(at,0,1),_[N*4+1]=Q,_[N*4+2]=ut(Tt,0,1),_[N*4+3]=St,S[N*4]=tt,S[N*4+1]=K,S[N*4+2]=P,S[N*4+3]=ht,x[N*4]=ot,x[N*4+1]=pt,x[N*4+2]=mt,x[N*4+3]=Ft,D[N*4]=L,D[N*4+1]=Xx(P,X,L,E,H,F),D[N*4+2]=ot,D[N*4+3]=xt}}let M=0;for(let z=0;z<o;z++)for(let F=0;F<o;F++){const U=z*r+F,H=U+1,N=U+r,X=N+1;b[M++]=U,b[M++]=N,b[M++]=H,b[M++]=H,b[M++]=N,b[M++]=X}const y=new He;y.setAttribute("position",new Ge(m,3)),y.setAttribute("normal",new Ge(p,3)),y.setAttribute("aSplat",new Ge(_,4)),y.setAttribute("aMask",new Ge(S,4)),y.setAttribute("aMask2",new Ge(x,4)),y.setAttribute("aData",new Ge(D,4)),y.setIndex(new Ge(b,1)),y.computeBoundingSphere();const A=new Qt(y,this.terrainMat);A.matrixAutoUpdate=!1,A.receiveShadow=!0,A.frustumCulled=!1,A.name=`terrain-${t},${e}-lod${n}`;const O=new ye;O.matrixAutoUpdate=!1,O.add(A);const C={key:Sn.chunkKey(t,e,n),cx:t,cz:e,lod:n,group:O,heights:u,n:r,cell:a,ox:l,oz:c,minH:T,maxH:w,boxes:[],ownedGeometries:[y]};this.spawnProps(C),this.chunks.set(C.key,C),this.group.add(O),this.boxCells.set(`${t},${e}`,C.boxes),this.stats.lastGenMs=performance.now()-s,this.stats.totalGen++}spawnProps(t){const{heights:e,n,cell:s,ox:o,oz:r,cx:a,cz:l}=t,c=Wi(Math.floor(Bi(a*3.17+9.2,l*7.41-1.3)*2**30)),h=Qe,u=Array.from({length:_r},()=>[]),d=[],f=t.lod===0?1250:640;for(let p=0;p<f;p++){const _=o+c()*h,S=r+c()*h;if(xa(_,S,22))continue;const x=this.gridHeight(e,n,s,o,r,_,S);if(x<14||x>470){c(),c(),c();continue}if(pn(_,S,Ie),Ie[Se.Alpine]<.3&&Ie[Se.Coast]<.4&&Ie[Se.Jungle]<.3){c(),c(),c();continue}if(Ie[Se.Alpine]>.15&&x>Nh(_,S)-30){c(),c(),c();continue}const D=this.gridSlope(e,n,s,o,r,_,S),b=Math.max(Sh(Ie[Se.Alpine],x,D,_,S),$x(Ie[Se.Coast],x,D,_,S),qx(Ie[Se.Jungle],x,D,_,S)),T=c(),w=Ie[Se.Coast]>Ie[Se.Alpine]||Ie[Se.Jungle]>Ie[Se.Alpine],M=(w?.7:.85)+c()*(w?1:.95),y=.9+c()*.3;if(T<b*.95){const A=c()*6.283,O=(c()-.5)*.09,C=(c()-.5)*.07,z=Math.round((.84+c()*.3)*255),F=Math.round((.85+c()*.27)*255),U=Math.round((.78+c()*.32)*255),H=Math.min(255,z)<<16|Math.min(255,F)<<8|Math.min(255,U);if(w&&c()<.78){const N=.6+c()*.85;d.push({x:_,y:x-.5,z:S,sx:N,sy:N*(.82+c()*.36),sz:N,rotY:A,rotZ:C,tint:H})}else{const N=c(),X=t.lod===0?N<.34?0:N<.8?1:2:1,et=X===0?.82:X===1?1:1.06,lt=X===0?1.06:X===1?.96:.84;u[X].push({x:_,y:x-.5,z:S,sx:M*et,sy:M*y*lt,sz:M*et,rotY:A,rotX:O,rotZ:C,tint:H})}}}for(let p=0;p<u.length;p++){const _=ar(Uf(p),Rh(),u[p],p===0?"pines":`pines-${p}`);_&&t.group.add(_)}const g=ar(r_(),Rh(),d,"canopy");g&&t.group.add(g);const v=[];for(let p=0;p<110;p++){const _=o+c()*h,S=r+c()*h;if(xa(_,S,40))continue;const x=this.gridHeight(e,n,s,o,r,_,S);if(pn(_,S,Ie),Ie[2]<.35||x<12){c(),c(),c();continue}const D=this.gridSlope(e,n,s,o,r,_,S),b=Yx(Ie[2],x,D,_,S),T=c(),w=1.6+c()*2.8,M=9+c()*30;T<b&&v.push({x:_,y:x-1.5,z:S,sx:w,sy:M,sz:w*(.75+c()*.5),rotY:c()*6.283,rotZ:(c()-.5)*.12})}const m=ar(Ff(),l_(),v,"spires");m&&t.group.add(m),pn(o+h/2,r+h/2,Ie),Ie[1]>.3&&this.spawnCity(t,c)}spawnCity(t,e){const{heights:n,n:s,cell:o,ox:r,oz:a}=t,l=p_.map(p=>new Rt(p)),c=Math.floor(r/zn),h=Math.floor((r+Qe-1)/zn),u=Math.floor(a/zn),d=Math.floor((a+Qe-1)/zn),f=[],g=[],v=[],m=[];for(let p=u;p<d;p++)for(let _=c;_<h;_++){const S=_*zn+zn/2,x=p*zn+zn/2;pn(S,x,Ie);const D=Ie[1],b=Wi(Math.floor(Bi(_*5.71+1.3,p*9.13-4.7)*2**30)^Math.floor(e()*1e9)),T=ce(S*.0021+5.5,x*.0021-2.2,2,509),w=zt(.45,.8,D)*(.35+.65*zt(.32,.66,T)),M=b(),y=b();b();const A=xa(S,x,78);if(!A&&M<w){const O=b()<.5?2:1,C=O===1?40:20;for(let z=0;z<O;z++){const F=14+Math.floor(b()*((C-14)/4+1))*4,U=14+Math.floor(b()*((C-14)/4+1))*4,H=b()<.5,N=O===1?0:11,X=S+(z===0?-N:N)*(H?1:0),et=x+(z===0?-N:N)*(H?0:1),ct=30+Math.pow(b(),1.5)*250*(.5+.5*w),dt=this.gridHeight(n,s,o,r,a,X,et)-6;f.push({x:X,y:dt,z:et,sx:F,sy:ct+6,sz:U,rotY:0}),g.push(l[Math.floor(b()*l.length)]),v.push(b(),.22+b()*.42,b(),0),t.boxes.push(X-F/2,dt,et-U/2,X+F/2,dt+ct+6,et+U/2)}}if(!A&&y<w*.34){const O=b()<.5,C=O?(_+1)*zn:S+(b()-.5)*14,z=O?x+(b()-.5)*14:(p+1)*zn,F=.82+b()*.3,U=.88+b()*.34,H=.85+b()*.35;b();const N=this.gridHeight(n,s,o,r,a,C,z)-2,X=O?0:Math.PI/2;m.push({x:C,y:N,z,sx:F,sy:U,sz:H,rotY:X});const et=38*F,lt=4.5*H,ct=22*F-1.2,dt=N+28*U,k=N+22*U-1,Y=(ft,st,yt,Nt,Mt,Ot)=>{O?t.boxes.push(C+ft,yt,z+Mt,C+st,Nt,z+Ot):t.boxes.push(C+Mt,yt,z+ft,C+Ot,Nt,z+st)};Y(-et,-ct,N,dt,-lt,lt),Y(ct,et,N,dt,-lt,lt),Y(-et,et,k,dt,-lt,lt)}}if(f.length>0){const p=new Xt(1,1,1).translate(0,.5,0),_=new Float32Array(v);p.setAttribute("aData",new br(_,4));const S=new Ts(p,this.cityMat,f.length),x=new xe,D=new I,b=new sn,T=new I;for(let w=0;w<f.length;w++){const M=f[w];D.set(M.x,M.y,M.z),T.set(M.sx,M.sy,M.sz),x.compose(D,b,T),S.setMatrixAt(w,x),S.setColorAt(w,g[w])}S.instanceMatrix.needsUpdate=!0,S.instanceColor&&(S.instanceColor.needsUpdate=!0),S.frustumCulled=!1,S.matrixAutoUpdate=!1,S.name="towers",t.group.add(S),t.ownedGeometries.push(p)}if(m.length>0){const p=ar(Of(),c_(),m,"arches");p&&t.group.add(p)}}heightAt(t,e){const n=Math.floor(t/Qe),s=Math.floor(e/Qe);let o=this.chunks.get(Sn.chunkKey(n,s,0));return o||(o=this.chunks.get(Sn.chunkKey(n,s,1))),o?this.gridHeight(o.heights,o.n,o.cell,o.ox,o.oz,t,e):(pn(t,e,Ie),Wx(t,e,Ie))}chunkMinAt(t,e){const n=Math.floor(t/Qe),s=Math.floor(e/Qe),o=this.chunks.get(Sn.chunkKey(n,s,0))??this.chunks.get(Sn.chunkKey(n,s,1));return o?o.minH:this.heightAt(t,e)-40}boxesAround(t,e,n){n.length=0;const s=Math.floor(t/Qe),o=Math.floor(e/Qe);for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const l=this.boxCells.get(`${s+a},${o+r}`);l&&l.length>0&&n.push(l)}}weightsAtPoint(t,e,n){pn(t,e,n)}}function g_(i,t,e=2){for(const n of Un){const{s,r:o}=Lr(n,i,t);if(Math.abs(s)<=n.length/2+e&&Math.abs(o)<=n.width/2+e)return{site:n,s,r:o}}return null}const Dr=[],v_=[Dr];function x_(i,t,e,n,s){const o=Dr;for(let r=0;r+5<o.length;r+=6)if(i>o[r]-n&&i<o[r+3]+n&&t>o[r+1]-s&&t<o[r+4]+s&&e>o[r+2]-n&&e<o[r+5]+n)return!0;return!1}function zf(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function __(i){const n=document.createElement("canvas");n.width=256,n.height=2048;const s=n.getContext("2d"),o=zf(23063+Math.round(i.x*13+i.z*7+i.yaw*100));if(s){s.fillStyle="#2b2e33",s.fillRect(0,0,256,2048);for(let u=0;u<900;u++){const d=34+Math.floor(o()*26);s.fillStyle=`rgba(${d},${d+2},${d+5},${.18+o()*.2})`;const f=4+o()*26,g=6+o()*46;s.fillRect(o()*256,o()*2048,f,g)}for(let u=0;u<26;u++){const d=62+o()*132,f=o()<.5?150+o()*420:1478+o()*420;s.fillStyle=`rgba(10,10,12,${.12+o()*.16})`,s.fillRect(d,f,8+o()*12,60+o()*140)}const a=s.createLinearGradient(0,0,256,0);a.addColorStop(0,"rgba(8,9,11,0.55)"),a.addColorStop(.045,"rgba(8,9,11,0)"),a.addColorStop(.955,"rgba(8,9,11,0)"),a.addColorStop(1,"rgba(8,9,11,0.55)"),s.fillStyle=a,s.fillRect(0,0,256,2048);const l=u=>`rgba(236,238,240,${u})`;s.fillStyle=l(.92),s.fillRect(14,34,9,1980),s.fillRect(233,34,9,1980);for(let u=250;u<1768;u+=84)s.fillRect(256/2-4,u,8,46);const c=u=>{const d=u?46:1938;for(let f=0;f<8;f++){const g=38+f*22.5+4;Math.abs(g+9-256/2)<16||s.fillRect(g,d,18,64)}};c(!0),c(!1),s.save(),s.fillStyle=l(.94),s.font="bold 62px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.translate(256/2,168),s.fillText("36",0,0),s.restore(),s.save(),s.fillStyle=l(.94),s.font="bold 62px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle",s.translate(256/2,1880),s.rotate(Math.PI),s.fillText("18",0,0),s.restore();const h=u=>{const d=u?1:-1,f=u?0:2048;s.fillStyle=l(.9),s.fillRect(256/2-46,f+d*520-(u?0:44),24,44),s.fillRect(256/2+22,f+d*520-(u?0:44),24,44);for(const g of[300,380])for(const v of[-1,1]){const m=128+v*54+(v>0?8:-8);s.fillRect(m-4,f+d*g-(u?0:26),8,26)}};h(!0),h(!1),s.fillStyle="rgba(240,200,60,0.88)";for(const u of[!0,!1]){const d=u?120:1928,f=u?1:-1;for(const g of[-58,-30,-2,26])s.save(),s.translate(256/2+g,d),s.beginPath(),s.moveTo(0,-16*f),s.lineTo(14,0),s.lineTo(0,16*f),s.lineTo(0,6*f),s.lineTo(5,0),s.lineTo(0,-6*f),s.closePath(),s.fill(),s.restore()}}const r=new u1(n);return r.anisotropy=8,r.colorSpace=hn,r.wrapS=r.wrapT=xi,r.needsUpdate=!0,r}const y_=new Xt(1,1,1),Bf=new Le(1,10,8),$t={asphalt:new Zt({color:3356478,roughness:.94,metalness:.02}),concrete:new Zt({color:6778230,roughness:.9,metalness:.03}),pad:new Zt({color:4936027,roughness:.92,metalness:.04}),wall:new Zt({color:13488857,roughness:.68,metalness:.1}),wallWarm:new Zt({color:14275525,roughness:.75,metalness:.06}),roof:new Zt({color:4608095,roughness:.58,metalness:.32}),metal:new Zt({color:9081500,roughness:.52,metalness:.38}),glass:new Zt({color:1455184,roughness:.14,metalness:.72,emissive:1987206,emissiveIntensity:.5}),stripe:new Zt({color:15778364,roughness:.72,metalness:.05}),door:new Zt({color:1777961,roughness:.82,metalness:.12}),tank:new Zt({color:15132907,roughness:.48,metalness:.26}),orange:new Zt({color:16742954,roughness:.72,side:Ne}),lamp:new ge({color:16774098,toneMapped:!1}),beacon:new ge({color:16727342,toneMapped:!1})};function ne(i,t,e,n,s,o,r,a){const l=new Qt(y_,t);return l.scale.set(e,n,s),l.position.set(o,r,a),i.add(l),l}function Ae(i,t,e,n,s,o,r,a,l=14){const c=new Qt(new _e(e,n,s,l),t);return c.position.set(o,r,a),i.add(c),c}function M_(i,t,e){const n=new _e(i,i,t,18,1,!1,0,Math.PI);return n.rotateX(Math.PI/2),n.rotateZ(Math.PI/2),n.scale(1,e,1),n}function Uh(i,t){const e=new ye,n=new Zt({color:i,roughness:.4,metalness:.35}),s=new Zt({color:t,roughness:.45,metalness:.25}),o=Ae(e,n,2.2,2.2,30,0,3.2,0,16);o.rotation.x=Math.PI/2;const r=Ae(e,n,.45,2.2,5.6,0,3.2,-17.8,16);r.rotation.x=-Math.PI/2;const a=Ae(e,n,2.2,.6,6,0,3.35,18,16);a.rotation.x=Math.PI/2,ne(e,$t.glass,2.6,.9,1.6,0,4.3,-15.4),ne(e,$t.door,4.46,.55,25,0,4.1,.5),ne(e,n,36,.55,5.6,0,2.95,3.6),ne(e,s,.5,2.4,3.2,-18,4.2,4.6),ne(e,s,.5,2.4,3.2,18,4.2,4.6);for(const l of[-8,8]){const c=Ae(e,$t.metal,1.1,1.15,4.4,l,1.95,1.2,12);c.rotation.x=Math.PI/2,ne(e,$t.door,1.6,1.5,.3,l,1.95,-1.05)}ne(e,s,.55,8.6,5.4,0,8.9,19.4),ne(e,n,13,.45,2.8,0,4.7,20.2);for(const[l,c]of[[-3.7,4.4],[3.7,4.4],[0,-13.2]]){Ae(e,$t.metal,.2,.2,1.5,l,.85,c,6);const h=Ae(e,$t.door,.55,.55,.42,l,.55,c,10);h.rotation.z=Math.PI/2}return e}function S_(i,t){const e=new ye,n=new Zt({color:i,roughness:.35,metalness:.45}),s=new Zt({color:t,roughness:.4,metalness:.3}),o=Ae(e,n,1.25,1.25,10,0,1.75,0,14);o.rotation.x=Math.PI/2;const r=Ae(e,n,.3,1.25,2.8,0,1.75,-6.4,14);r.rotation.x=-Math.PI/2;const a=Ae(e,n,1.25,.4,3.4,0,1.95,6.7,14);a.rotation.x=Math.PI/2,ne(e,$t.glass,1.5,.55,1.2,0,2.4,-4.4),ne(e,$t.door,2.54,.32,7.6,0,2.3,.2),ne(e,n,15.5,.36,3.1,0,1.55,2.2),ne(e,s,.32,1.5,2,-7.75,2.35,2.9),ne(e,s,.32,1.5,2,7.75,2.35,2.9);for(const l of[-1.8,1.8]){const c=Ae(e,$t.metal,.6,.62,2.4,l,2.2,6.2,12);c.rotation.x=Math.PI/2}ne(e,s,.38,4.4,2.2,0,5.2,7.9),ne(e,n,6.6,.3,1.5,0,7.4,8.1);for(const[l,c]of[[-1.7,2.4],[1.7,2.4],[0,-4.6]]){Ae(e,$t.metal,.12,.12,.9,l,.5,c,6);const h=Ae(e,$t.door,.34,.34,.26,l,.34,c,10);h.rotation.z=Math.PI/2}return e}function Fh(i,t){const e=new ye,n=new Zt({color:i,roughness:.45,metalness:.3}),s=new Zt({color:t,roughness:.5,metalness:.2}),o=new Qt(Bf,n);o.scale.set(1.35,1.35,2.5),o.position.set(0,2.25,-2.4),e.add(o),ne(e,$t.glass,2.1,1,.7,0,2.75,-4.55);const r=Ae(e,n,.3,.55,6.6,0,2.5,3.4,10);r.rotation.x=Math.PI/2,ne(e,s,.28,2.1,1.5,0,3.7,6.5),ne(e,s,2.8,.2,1,0,2.6,6),Ae(e,$t.metal,.16,.22,.9,0,3.85,-2.2,8),ne(e,s,15,.12,.7,0,4.32,-2.2),ne(e,$t.metal,11,.1,.32,0,4.45,-2.2),ne(e,$t.metal,.14,2,.34,.38,3.9,6.75);for(const a of[-1.15,1.15])ne(e,$t.metal,.16,.16,5.8,a,.12,-1.9),ne(e,$t.metal,.1,1.2,.1,a,.75,-3.4),ne(e,$t.metal,.1,1.2,.1,a,.75,-.4);return e}function b_(i,t){const e=new ye;e.name=`runway-${i.id}`,e.position.set(i.x,i.elevation,i.z),e.rotation.y=-i.yaw;const n=i.width/2,s=i.length/2,o=zf(20903+t*977+Math.round(i.x*3+i.z*5)),r=new Mi(i.width,i.length,1,1);r.rotateX(-Math.PI/2);const a=new Zt({map:__(i),roughness:.86,metalness:.04,color:16777215}),l=new Qt(r,a);l.position.y=.2,l.receiveShadow=!0,l.renderOrder=1,e.add(l);const c=new Mi(i.width+22,i.length+46,1,1);c.rotateX(-Math.PI/2);const h=new Qt(c,new Zt({color:7301724,roughness:1,metalness:0}));h.position.y=.07,h.receiveShadow=!0,e.add(h);const u=new Zt({color:14212578,roughness:.6,metalness:.2}),d=new Xt(i.width+6,1.1,1.4);for(const K of[-1,1]){const P=new Qt(d,u);P.position.set(0,.55,K*(i.length/2+3)),e.add(P)}const f=[];for(let K=-i.length/2+10;K<=i.length/2-10;K+=44)f.push([-i.width/2-2.4,.9,-K]),f.push([i.width/2+2.4,.9,-K]);for(let K=-i.width/2;K<=i.width/2+.1;K+=i.width/8)f.push([K,.9,i.length/2+1.4]),f.push([K,.9,-(i.length/2+1.4)]);const g=new Le(.42,8,6),v=new ge({color:16773316,toneMapped:!1}),m=new Ts(g,v,f.length),p=new xe;f.forEach((K,P)=>{p.makeTranslation(K[0],K[1],K[2]),m.setMatrixAt(P,p)}),m.instanceMatrix.needsUpdate=!0,m.frustumCulled=!1,e.add(m);const _=(K,P)=>{const ht=new ge({color:P,toneMapped:!1}),ot=new Ts(g,ht,11);for(let pt=0;pt<11;pt++)p.makeTranslation(-i.width/2+pt/10*i.width,.5,K),ot.setMatrixAt(pt,p);ot.instanceMatrix.needsUpdate=!0,ot.frustumCulled=!1,e.add(ot)};_(-(i.length/2+2.6),4063114),_(i.length/2+2.6,16730698);const S=[[-i.width/2-12,16730682],[-i.width/2-16,16730682],[-i.width/2-20,16774880],[-i.width/2-24,16774880]];for(const[K,P]of S){const ht=new Qt(g,new ge({color:P,toneMapped:!1}));ht.position.set(K,1.1,-i.length/2+110),ht.scale.setScalar(1.3),e.add(ht)}const x=n+36,D=n+Kl-8,b=(x+D)/2,T=D-x,w=Ef-6,M=Math.cos(i.yaw),y=Math.sin(i.yaw),A=(K,P,ht,ot,pt,mt)=>{const Ft=i.x+K*M-ht*y,xt=i.z+K*y+ht*M,L=Math.abs(ot*M)+Math.abs(mt*y),E=Math.abs(ot*y)+Math.abs(mt*M);Dr.push(Ft-L,i.elevation+P-pt,xt-E,Ft+L,i.elevation+P+pt,xt+E)};ne(e,$t.asphalt,26,.18,(s-40)*2,n+23,.2,0),ne(e,$t.stripe,.55,.03,(s-70)*2,n+23,.31,0);for(const K of[-225,0,225])ne(e,$t.asphalt,22,.18,26,n+4,.21,K),ne(e,$t.stripe,12,.03,1.5,n+12,.32,K-16);const O=ne(e,$t.concrete,T,.3,w*2,b,.16,0);O.receiveShadow=!0;for(const[K,P,ht]of[[b-24,-48,46],[b-24,48,46],[b-22,150,30],[n+64,-268,22],[n+62,282,22]])ne(e,$t.stripe,ht,.03,.6,K,.33,P),ne(e,$t.stripe,7,.03,.6,K-ht/2+3.5,.33,P);for(const[K,P]of[[n+64,-268],[n+62,282]]){const ht=new Qt(new _e(11,11,.08,24),$t.pad);ht.position.set(K,.33,P),e.add(ht);const ot=new Qt(new qi(9.2,.28,6,28),$t.stripe);ot.rotation.x=-Math.PI/2,ot.position.set(K,.39,P),e.add(ot)}const C=n+142,z=ne(e,$t.wall,30,12,152,C,6.2,0);z.castShadow=!0,ne(e,$t.glass,30.8,5.4,144,C,6.8,0),ne(e,$t.roof,34,1.2,160,C,12.8,0),ne(e,$t.roof,8,.5,60,C-19,5.2,0);for(const K of[-48,0,48])ne(e,$t.metal,24,2.8,4.4,C-26,4.6,K),Ae(e,$t.metal,.45,.65,4.6,C-32,2.3,K,8);ne(e,$t.stripe,2.2,1.4,34,C-15,14,0),A(C,6,0,16,6.6,80);const F=n+150,U=-170;ne(e,$t.wall,13,9,13,F,4.5,U),Ae(e,$t.metal,3,4.1,36,F,27,U,14),Ae(e,$t.roof,8.6,6,1.6,F,45.6,U,14),Ae(e,$t.glass,7.6,5.6,5.2,F,49,U,14),Ae(e,$t.roof,8.9,8.1,1.2,F,52.2,U,14),Ae(e,$t.metal,.22,.34,12,F,58.6,U,6);const H=new Qt(Bf,$t.beacon);H.scale.setScalar(.75),H.position.set(F,65,U),e.add(H),A(F,26,U,8.2,26,8.2);const N=n+150,X=-228;Ae(e,$t.metal,1.5,2.4,6,N,3,X,10),ne(e,$t.metal,1.2,3,1.2,N,7,X);const et=Ae(e,$t.tank,5.4,5.4,.8,N,10.2,X,18);et.rotation.x=1.05,ne(e,$t.door,.5,.5,3.4,N,11.6,X-1.4),A(N,5,X,4.5,5,4.5);const lt=(K,P,ht,ot,pt,mt)=>{const Ft=ne(e,$t.metal,ht,pt,ot,K,pt/2,P);Ft.castShadow=!0;const xt=new Qt(M_(ht/2,ot+2,.5),$t.roof);xt.position.set(K,pt,P),xt.castShadow=!0,e.add(xt),ne(e,$t.door,.6,pt-1.4,mt,K-ht/2-.25,(pt-1.4)/2,P),ne(e,$t.stripe,.7,.9,mt+3,K-ht/2-.3,pt-.7,P)};lt(n+121,150,46,74,7,34),lt(n+126,255,38,56,7,26),A(n+121,9,150,23.5,9.2,38),A(n+126,8.6,255,19.5,8.8,29);for(const K of[-310,-288,-266])Ae(e,$t.tank,5.4,5.4,9,n+150,4.5,K,18),Ae(e,$t.roof,5.5,5.5,.7,n+150,7.6,K,18),Ae(e,$t.tank,.9,5.5,1.4,n+150,9.7,K,18),A(n+150,4.5,K,5.6,5.2,5.6);for(const[K,P]of[[n+40,-318],[n+40,-108],[n+40,108],[n+40,318],[n+168,-138],[n+168,205]])Ae(e,$t.metal,.26,.42,20,K,10,P,6),ne(e,$t.roof,.55,.95,3.5,K,20.3,P),ne(e,$t.lamp,.66,.5,3.1,K,19.72,P);{const K=n+3.2,P=-(s-120);Ae(e,$t.metal,.12,.2,8,K,4,P,6);const ht=new Qt(new _e(.22,.72,3.4,10,1,!0),$t.orange);ht.rotation.z=-Math.PI/2-.18,ht.position.set(K+1.8,7.55,P),e.add(ht)}const ct=[[15922423,2056144],[15330543,13115436],[15986662,1018476],[14541802,14711576],[15265525,4930488]],[dt,k]=ct[t%ct.length],[Y,ft]=ct[(t+2)%ct.length],st=t%2===0?1911354:3811869,yt=Uh(dt,k);yt.position.set(n+88,.31,-48),yt.rotation.y=-Math.PI/2,e.add(yt),A(n+88,4.8,-48,18.5,4.8,18.2);const Nt=Uh(Y,ft);Nt.position.set(n+88,.31,48),Nt.rotation.y=-Math.PI/2,e.add(Nt),A(n+88,4.8,48,18.5,4.8,18.2);const Mt=S_(dt,st);Mt.position.set(n+84,.31,150),Mt.rotation.y=-Math.PI/2,e.add(Mt),A(n+84,2.8,150,9.5,3.2,8.2);const Ot=Fh(4016698,k);Ot.position.set(n+64,.3,-268),Ot.rotation.y=.6+o()*.5,e.add(Ot),A(n+64,2.5,-268,4.5,2.6,4.5);const tt=Fh(4865846,ft);return tt.position.set(n+62,.3,282),tt.rotation.y=-.4-o()*.5,e.add(tt),A(n+62,2.5,282,4.5,2.6,4.5),e}function w_(){const i=new ye;return i.name="landing-areas",Dr.length=0,Un.forEach((t,e)=>i.add(b_(t,e))),i}const pi=9500,ya=42,Oh=.06,zh=3.3,Pi=.3,E_=.2,T_=.045,A_=.18,R_=92e3,C_=22e4,Li=9.81,Bh=9.5,P_=.6,kh=.4,to=new I(0,0,-1),lr=new I(0,1,0),Ma=new I(1,0,0),Gh=340.3;function Hh(i){return ut(Gh-.0038*i,295,Gh)}function Vh(i){return 1.225*Math.exp(-Math.max(0,i)/8500)}function Wh(i){const t=Math.max(0,i);return t<=2e4?Vh(t):Vh(2e4)*Math.exp(-(t-2e4)/11e4)}function L_(i){const t=zt(.86,.99,i),e=1-zt(1.04,1.26,i)*.55,n=zt(.9,1,i),s=t*e*(.55+.45*n),o=1/Math.sqrt(Math.abs(1-i*i)+.12),r=Math.asin(ut(1/Math.max(i,1),0,1)),a=Math.atan(o*.72),l=i>=1?r:a*.9;return{opacity:s,angle:l}}class D_{pos=new I;quat=new sn;vel=new I;omega=new I;throttle=.86;abLevel=0;brakeLevel=0;gear=0;gearCmd=!1;stalled=!1;gapRoll=!1;crashed=!1;autopilot=!1;attitudeLimit=!0;tune={thrust:1,agility:1,gLimit:1,burner:1,rotor:0};time=0;lastBoom=-1/0;machPrev=0;crashedAt=-1/0;apPhase=0;telemetry={speed:0,mach:0,aoa:0,sideslip:0,gForce:1,stalled:!1,agl:0,vaporOpacity:0,coneAngle:.6,shockBurst:0,sinceBoom:1/0,throttle:.86,afterburner:0,airbrake:0,gear:0,gearDown:!1,bodyRates:[0,0,0],crashed:!1,gapRoll:!1};fwd=new I;up=new I;right=new I;vdir=new I;liftDir=new I;force=new I;axis=new I;aimDir=new I;invQ=new sn;dq=new sn;probeA=new I;probeB=new I;reset(t,e,n,s,o,r=0,a=!1){this.quat.setFromAxisAngle(lr,-s),r!==0&&this.quat.multiply(this.dq.setFromAxisAngle(Ma,r)),this.quat.normalize(),this.pos.set(t,e,n),this.vel.copy(to).applyQuaternion(this.quat).multiplyScalar(o),this.omega.set(0,0,0),this.stalled=!1,this.crashed=!1,this.touchdownPending=!1,this.crashedAt=-1/0,this.abLevel=0,this.brakeLevel=0,this.throttle=.86,this.gearCmd=a,this.gear=a?1:0,this.telemetry.gear=this.gear,this.telemetry.gearDown=a,this.machPrev=0,this.apPhase=0,this.autopilot=!1,this.telemetry.crashed=!1,this.telemetry.stalled=!1,this.telemetry.vaporOpacity=0,this.telemetry.gForce=1}get t(){return this.telemetry}toggleGear(){this.gearCmd=!this.gearCmd}setGear(t){this.gearCmd=t}step(t,e,n){const s=Math.min(t,.05),o=Math.max(1,Math.ceil(s/(1/120))),r=s/o;this.touchdownPending=!1;for(let a=0;a<o;a++)this.integrate(r,e,n);this.updateTelemetry(n)}effectiveInput(t,e){if(!this.autopilot)return t;const n=this.pos.y-e.ground(this.pos.x,this.pos.z);this.apPhase+=.004;const s=430+Math.sin(this.apPhase*.37)*60,o=this.fwd.copy(to).applyQuaternion(this.quat).y,r=ut((s-n)*.006-o*2.6-this.vel.y*.025,-.5,.6);this.right.set(1,0,0).applyQuaternion(this.quat),this.up.set(0,1,0).applyQuaternion(this.quat);const a=Math.atan2(this.right.y,this.up.y+.2),l=ut(a*.9-Math.sin(this.apPhase*.21)*.22,-.5,.5);return{pitch:r,roll:l,yaw:0,burner:!1,brake:!1}}integrate(t,e,n){this.time+=t;const s=this.effectiveInput(e,n),o=this.quat,r=this.fwd.copy(to).applyQuaternion(o),a=this.up.copy(lr).applyQuaternion(o),l=this.right.copy(Ma).applyQuaternion(o),c=this.vel.length(),h=this.vdir;c>.05?h.copy(this.vel).multiplyScalar(1/c):h.copy(r);const u=h.dot(r),d=Math.atan2(-h.dot(a),Math.max(.05,u)*(u<0?-1:1)),f=Math.atan2(h.dot(l),Math.max(.05,Math.abs(u))),g=Math.max(0,this.pos.y),v=Wh(g),m=Hh(g),p=.5*v*c*c,_=Math.abs(d),S=Math.abs(f),x=ut(this.tune.rotor,0,1);x>.5?this.stalled=!1:!this.stalled&&_>Pi&&c>12?this.stalled=!0:this.stalled&&_<E_&&(this.stalled=!1);const D=s.burner&&!this.stalled?1:s.burner?.5:0;if(this.abLevel+=ut(D-this.abLevel,-t*2.2,t*3.2),this.brakeLevel+=ut((s.brake?1:0)-this.brakeLevel,-t*4,t*4),this.autopilot)this.throttle=.8;else{const V=(s.thrUp?1:0)-(s.thrDown?1:0);V!==0&&(this.throttle=ut(this.throttle+V*P_*t,0,1))}this.gear+=ut((this.gearCmd?1:0)-this.gear,-t*kh,t*kh);let b=ut(c/85,.16,1.12);b*=1-.55*zt(Pi*.9,Pi*1.6,_),b*=1-.35*zt(.25,.5,S),this.stalled&&(b*=.5),x>0&&(b=Math.max(b,.62*x));const T=this.gapRoll?1.38:1;let w=ut(s.pitch,-1,1),M=ut(s.roll,-1,1),y=ut(s.yaw,-1,1);const A=Math.atan2(l.y,a.y+.18),O=s.aim;if(O){this.aimDir.set(O.x,O.y,O.z);const V=this.aimDir.length();if(V>1e-5){this.aimDir.multiplyScalar(1/V);const nt=this.aimDir.dot(r),at=this.aimDir.dot(l),Q=this.aimDir.dot(a),Tt=Math.max(.08,Math.abs(nt)),St=Math.atan2(at,Tt),Ct=Math.atan2(Q,Tt),ie=-ut(St*1.5,-1,1);M=ut((A-ie)*2.4,-1,1),w=ut(Ct*3.4+Math.abs(Math.sin(A))*.5,-1,1),y=ut(St*1.3,-1,1)}}const C=Math.asin(ut(r.y,-1,1)),z=x>.5?.42:.62,F=x>.5?-.42:-.62;let U=0;this.attitudeLimit&&!this.autopilot&&a.y>.05&&(C>z&&(U-=ut((C-z)*3.2+Math.max(w,0),0,1.3)),C<F&&(U+=ut((F-C)*3.2+Math.max(-w,0),0,1.3)));const H=this.tune.agility,N=(w*.65+U)*b*H;let X=-M*2.7*b*T*H;const et=-y*.5*(1+.8*x)*b*H;x>.5&&a.y>0&&(A>.62?X=Math.min(X,-(A-.62)*3.5*b):A<-.62&&(X=Math.max(X,(-A-.62)*3.5*b))),this.gapRoll&&Math.abs(s.roll)<.06&&!this.stalled&&!O&&(X+=ut(-A*2.1,-1.9,1.9)*b);const lt=1-Math.exp(-t*(w!==0?7.5:4.2));if(this.omega.x+=(N-this.omega.x)*lt,this.omega.y+=(et-this.omega.y)*(1-Math.exp(-t*5.5)),this.omega.z+=(X-this.omega.z)*(1-Math.exp(-t*(Math.abs(M)>.06||this.gapRoll?9.5:6))),this.omega.x=ut(this.omega.x,-1.7,1.7),this.omega.y=ut(this.omega.y,-.8,.8),this.omega.z=ut(this.omega.z,-4.4,4.4),this.stalled){const V=this.time;this.omega.x+=Math.sin(V*23)*.22*t*30,this.omega.z+=Math.sin(V*17.3+1.2)*.3*t*30}const ct=this.omega.length();ct>1e-8&&(this.axis.copy(this.omega).multiplyScalar(1/ct),this.dq.setFromAxisAngle(this.axis,ct*t),o.multiply(this.dq),o.normalize()),r.copy(to).applyQuaternion(o),a.copy(lr).applyQuaternion(o);const dt=zt(Pi,Pi+.24,_);let Y=(Oh+zh*Math.max(-.32,Math.min(.42,d)))*(1-dt*.62);Y=ut(Y,-1.1,1.35);const ft=this.stalled?.6:1,st=this.liftDir.copy(a).addScaledVector(h,-a.dot(h)),yt=st.length();yt>1e-4?st.multiplyScalar(1/yt):st.copy(a);const Nt=this.tune.gLimit,Ot=ut(p*ya*Y*ft,-4.5*Nt*pi*Li,Bh*Nt*pi*Li)*(1-x),tt=c/m,K=.034*zt(.86,1.04,tt)+.03*Math.max(0,tt-1),P=T_+A_*Y*Y+K+dt*.3+this.brakeLevel*.85+this.gear*.06+Math.abs(f)*.35,ht=p*ya*P,ot=(R_*this.throttle+C_*this.abLevel*this.tune.burner)*this.tune.thrust,pt=this.force.set(0,0,0);pt.addScaledVector(r,ot/pi),pt.addScaledVector(st,Ot/pi*(1-this.brakeLevel*.35)),x>0&&pt.addScaledVector(a,(.2+.92*this.throttle)*x*Li*1.06),pt.addScaledVector(h,-ht/pi),pt.y-=Li,this.vel.addScaledVector(pt,t);const mt=this.vel.length(),Ft=x>.5?155:470;if(mt>Ft&&this.vel.multiplyScalar(Ft/mt),c>25){const V=ut(r.dot(h),-1,1),nt=Math.acos(V);if(nt>.004){this.axis.crossVectors(r,h);const at=this.axis.length();if(at>1e-5){this.axis.multiplyScalar(1/at),this.invQ.copy(o).invert(),this.axis.applyQuaternion(this.invQ).normalize();const Q=this.stalled?.35:1.7,Tt=nt*(1-Math.exp(-t*Q));this.dq.setFromAxisAngle(this.axis,Tt),o.multiply(this.dq).normalize()}}}const xt=this.pos.x,L=this.pos.y,E=this.pos.z;if(this.pos.addScaledVector(this.vel,t),tt>=1&&this.machPrev<1&&this.time-this.lastBoom>1.5&&(this.lastBoom=this.time),this.machPrev=tt,!this.crashed){const V=n.ground(this.pos.x,this.pos.z);let nt=this.pos.y<=V+1.7;if(!nt&&this.pos.y-L>-6)for(let Q=1;Q<=3&&!nt;Q++){const Tt=Q/4,St=xt+(this.pos.x-xt)*Tt,Ct=E+(this.pos.z-E)*Tt;L+(this.pos.y-L)*Tt<=n.ground(St,Ct)+1.7&&(nt=!0)}let at=!1;if(!nt&&(at=n.hitsStructure(this.pos),!at&&n.segmentHitsStructure)){const Q=this.pos.x-xt,Tt=this.pos.y-L,St=this.pos.z-E;Q*Q+Tt*Tt+St*St>.02&&(this.probeA.set(xt,L,E),this.probeB.copy(this.pos),at=n.segmentHitsStructure(this.probeA,this.probeB))}nt&&!at&&n.touchdownAt&&n.touchdownAt(this.pos,this.vel.length(),-this.vel.y,r,a)?(this.touchdownPending=!0,this.pos.y=V+1.7,this.vel.y<0&&(this.vel.y=0)):(nt||at)&&(this.crashed=!0,this.crashedAt=this.time,this.vel.multiplyScalar(.15),this.crashedPos=this.crashedPos??new I,this.crashedPos.copy(this.pos))}}crashedPos=null;touchdownPending=!1;get timeSinceCrash(){return this.time-this.crashedAt}updateTelemetry(t){const e=this.telemetry,n=this.quat,s=this.vel.length(),o=this.fwd.copy(to).applyQuaternion(n),r=this.up.copy(lr).applyQuaternion(n),a=Math.max(0,this.pos.y),l=Hh(a),c=s/l,h=this.vdir;s>.05?h.copy(this.vel).multiplyScalar(1/s):h.copy(o);const u=h.dot(o),d=Math.atan2(-h.dot(r),Math.max(.05,Math.abs(u))*(u<0?-1:1)),f=this.right.copy(Ma).applyQuaternion(n),g=Math.atan2(h.dot(f),Math.max(.05,Math.abs(u))),m=.5*Wh(a)*s*s,p=Math.abs(d),_=zt(Pi,Pi+.24,p),S=Oh+zh*Math.max(-.32,Math.min(.42,d)),x=ut(S*(1-_*.62),-1.1,1.35),b=ut(m*ya*x*(this.stalled?.6:1),-4.5*pi*Li,Bh*pi*Li)*(1-this.brakeLevel*.35)/(pi*Li),T=L_(c),w=zt(.8,.94,c)*(1-zt(1.15,1.45,c)),M=this.abLevel*w*(1-T.opacity)*.7;e.speed=s,e.mach=c,e.aoa=d,e.sideslip=g,e.gForce=this.crashed?0:b,e.stalled=this.stalled,e.agl=this.pos.y-t.ground(this.pos.x,this.pos.z),e.vaporOpacity=this.crashed?0:ut(T.opacity+M,0,1),e.coneAngle=T.angle,e.shockBurst=ut(1-(this.time-this.lastBoom)/.9,0,1),e.sinceBoom=this.time-this.lastBoom,e.throttle=this.throttle,e.afterburner=this.abLevel,e.airbrake=this.brakeLevel,e.gear=this.gear,e.gearDown=this.gear>.9,e.bodyRates[0]=this.omega.x,e.bodyRates[1]=this.omega.y,e.bodyRates[2]=this.omega.z,e.crashed=this.crashed,e.gapRoll=this.gapRoll}}const I_=new I,N_=new I,U_=new I;function F_(i){const t=I_.set(0,0,-1).applyQuaternion(i),e=N_.set(1,0,0).applyQuaternion(i),n=U_.set(0,1,0).applyQuaternion(i),s=Math.asin(ut(t.y,-1,1)),o=Math.atan2(t.x,-t.z);let r=Math.atan2(-e.y,n.y);return Math.cos(s)<0&&(r-=Math.PI),r=j1(0,r),{roll:r,pitch:s,yaw:o}}function O_(i,t,e,n,s,o,r,a,l,c,h,u){let d=0,f=1;const g=n-i,v=s-t,m=o-e;if(Math.abs(g)<1e-9){if(i<r||i>c)return!1}else{let p=(r-i)/g,_=(c-i)/g;if(p>_){const S=p;p=_,_=S}if(p>d&&(d=p),_<f&&(f=_),d>f)return!1}if(Math.abs(v)<1e-9){if(t<a||t>h)return!1}else{let p=(a-t)/v,_=(h-t)/v;if(p>_){const S=p;p=_,_=S}if(p>d&&(d=p),_<f&&(f=_),d>f)return!1}if(Math.abs(m)<1e-9){if(e<l||e>u)return!1}else{let p=(l-e)/m,_=(u-e)/m;if(p>_){const S=p;p=_,_=S}if(p>d&&(d=p),_<f&&(f=_),d>f)return!1}return!0}function Xh(i,t,e,n,s,o,r,a,l){for(let c=0;c<r.length;c++){const h=r[c];for(let u=0;u+5<h.length;u+=6)if(O_(i,t,e,n,s,o,h[u]-a,h[u+1]-l,h[u+2]-a,h[u+3]+a,h[u+4]+l,h[u+5]+a))return!0}return!1}const kf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Fs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const z_=new Ol(-1,1,1,-1,0,1);class B_ extends He{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const k_=new B_;class Jl{constructor(t){this._mesh=new Qt(k_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,z_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Gf extends Fs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Mo.clone(t.uniforms),this.material=new Be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Jl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class $h extends Fs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class G_ extends Fs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class H_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new gt);this._width=n.width,this._height=n.height,e=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gf(kf),this.copyPass.material.blending=ni,this.clock=new Z1}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$h!==void 0&&(r instanceof $h?n=!0:r instanceof G_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class V_ extends Fs{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Rt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const W_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Rs extends Fs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new Rt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(o,r,{type:Wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new wn(o,r,{type:Wn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new wn(o,r,{type:Wn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),o=Math.round(o/2),r=Math.round(r/2)}const a=W_;this.highPassUniforms=Mo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new gt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=kf;this.copyUniforms=Mo.clone(h.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Rt,this.oldClearAlpha=1,this.basic=new ge,this.fsQuad=new Jl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new gt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Rs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Rs.BlurDirectionX=new gt(1,0);Rs.BlurDirectionY=new gt(0,1);const X_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class $_ extends Fs{constructor(){super();const t=X_;this.uniforms=Mo.clone(t.uniforms),this.material=new W1({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Jl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ou?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const q_={name:"GodRaysShader",uniforms:{tDiffuse:{value:null},uSun:{value:new gt(.5,.8)},uIntensity:{value:0},uDecay:{value:.955},uDensity:{value:.86},uWeight:{value:.011},uThreshold:{value:1.5},uTint:{value:new Rt(1,.86,.66)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSun;
    uniform float uIntensity;
    uniform float uDecay;
    uniform float uDensity;
    uniform float uWeight;
    uniform float uThreshold;
    uniform vec3 uTint;
    varying vec2 vUv;

    const int SAMPLES = 40;

    void main() {
      vec3 base = texture2D(tDiffuse, vUv).rgb;
      if (uIntensity <= 0.001) {
        gl_FragColor = vec4(base, 1.0);
        return;
      }

      // March from this pixel toward the sun in screen space. Only HDR-bright
      // samples above the threshold contribute, so geometry blocking the sun
      // (dark terrain, towers, arches) leaves unlit gaps: real occlusion shafts.
      vec2 delta = (uSun - vUv) * uDensity / float(SAMPLES);
      vec2 uv = vUv;
      float jitter = fract(sin(dot(vUv * vec2(1234.5, 5678.9), vec2(12.9898, 78.233))) * 43758.5453);
      uv += delta * jitter;
      float illum = 1.0;
      vec3 acc = vec3(0.0);
      for (int i = 0; i < SAMPLES; i++) {
        uv += delta;
        vec2 suv = clamp(uv, vec2(0.001), vec2(0.999));
        vec3 s = texture2D(tDiffuse, suv).rgb;
        float lum = max(s.r, max(s.g, s.b));
        // Soft-knee threshold keeps the sky body from washing out the screen.
        float w = max(lum - uThreshold, 0.0) / (lum + 0.001);
        acc += s * w * illum;
        illum *= uDecay;
      }
      acc *= uWeight * uIntensity;
      // Fade near the frame edges so the effect never hard-clips at the border.
      vec2 e = smoothstep(vec2(0.0), vec2(0.08), vUv) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - vUv);
      float edge = e.x * e.y;
      // Keep highlights from blowing out: shafts are additive light only.
      gl_FragColor = vec4(base + acc * uTint * edge, 1.0);
    }
  `};class Y_{constructor(t,e,n){this.renderer=t;const s=t.getSize(new gt),o=t.getPixelRatio(),r=new wn(Math.max(2,Math.floor(s.x*o)),Math.max(2,Math.floor(s.y*o)),{type:Wn,samples:4});this.composer=new H_(t,r),this.composer.addPass(new V_(e,n)),this.godPass=new Gf(q_),this.godPass.uniforms.uTint.value.copy(Re.uSunColor.value).lerp(new Rt(1,.9,.75),.5),this.composer.addPass(this.godPass),this.bloomPass=new Rs(new gt(Math.max(2,s.x),Math.max(2,s.y)),.3,.48,1.08),this.composer.addPass(this.bloomPass),this.composer.addPass(new $_)}composer;godPass;bloomPass;sunWorld=new I;camDir=new I;sunVis=0;get passCount(){return this.composer.passes.length}setSize(t,e,n){this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.bloomPass.setSize(Math.max(2,Math.floor(t*n*.5)),Math.max(2,Math.floor(e*n*.5)))}update(t,e,n=0){this.sunWorld.copy(e.position).addScaledVector(Nn,5e3),this.sunWorld.project(e),this.godPass.uniforms.uSun.value.set(this.sunWorld.x*.5+.5,this.sunWorld.y*.5+.5),e.getWorldDirection(this.camDir);const o=this.camDir.dot(Nn),r=Math.hypot(this.sunWorld.x,this.sunWorld.y),a=1-Or.smoothstep(r,.85,1.65),l=Or.smoothstep(o,-.05,.25),c=Or.smoothstep(Nn.y,-.03,.1),h=(l*(.25+.75*a)+n)*.85*c;this.sunVis+=(h-this.sunVis)*Math.min(1,t*3.2),this.godPass.uniforms.uIntensity.value=this.sunVis,this.godPass.uniforms.uTint.value.copy(Re.uSunColor.value).lerp(new Rt(1,.9,.72),.45),this.bloomPass.strength=.3+n*.35}render(t){this.composer.render(t)}}const qh=3,Yh=16,Kh=14,Sa=36,K_=4.4;class Z_{group=new ye;bursts=[];next=0;constructor(t){this.group.name="explosions",t.add(this.group);for(let e=0;e<qh;e++)this.bursts.push(new j_(this.group))}get activeCount(){let t=0;for(const e of this.bursts)e.active&&t++;return t}trigger(t,e=1,n=5370206){let s=this.bursts.find(o=>!o.active);s||(s=this.bursts[this.next%qh],this.next++),s.start(t,e,(n^this.next*2654435761)>>>0)}update(t){for(const e of this.bursts)e.active&&e.update(t)}}class j_{active=!1;age=0;center=new I;scale=1;fires=[];fireMats=[];smokes=[];smokeMats=[];sparks=[];sparkMats=[];fireP=[];smokeP=[];sparkP=[];ringMat;ring;light;sparkPos=[];sparkVel=[];constructor(t){const e=new ye;e.visible=!1,t.add(e),this.group=e;const n=new As(1,1);for(let r=0;r<Yh;r++){const a=new ge({color:16757575,transparent:!0,opacity:0,blending:bn,depthWrite:!1}),l=new Qt(n,a);l.visible=!1,l.frustumCulled=!1,e.add(l),this.fires.push(l),this.fireMats.push(a),this.fireP.push({dir:new I,speed:0,size:1,lift:0,spin:0,delay:0})}const s=new As(1,1);for(let r=0;r<Kh;r++){const a=new Zt({color:2237739,roughness:1,metalness:0,transparent:!0,opacity:0,depthWrite:!1}),l=new Qt(s,a);l.visible=!1,l.frustumCulled=!1,e.add(l),this.smokes.push(l),this.smokeMats.push(a),this.smokeP.push({dir:new I,speed:0,size:1,lift:0,spin:0,delay:0})}const o=new Xt(1,1,1);for(let r=0;r<Sa;r++){const a=new ge({color:16760944,transparent:!0,opacity:0,blending:bn,depthWrite:!1}),l=new Qt(o,a);l.visible=!1,l.frustumCulled=!1,e.add(l),this.sparks.push(l),this.sparkMats.push(a),this.sparkP.push({dir:new I,speed:0,size:.3,lift:0,spin:0,delay:0}),this.sparkPos.push(new I),this.sparkVel.push(new I)}this.ringMat=new ge({color:16769720,transparent:!0,opacity:0,blending:bn,depthWrite:!1,side:Ne}),this.ring=new Qt(new qi(1,.035,6,56),this.ringMat),this.ring.rotation.x=Math.PI/2,this.ring.visible=!1,this.ring.frustumCulled=!1,e.add(this.ring),this.light=new q1(16747066,0,950,2),e.add(this.light)}group;seedParticle(t,e,n){const s=e()*Math.PI*2,o=n==="spark"?e()*1.4-.3:e()*.9-.1,r=Math.sqrt(Math.max(0,1-Math.min(1,o*o)));t.dir.set(Math.cos(s)*r,o,Math.sin(s)*r).normalize(),n==="fire"?(t.speed=9+e()*17,t.size=4+e()*6.5,t.lift=3+e()*5,t.delay=e()*.09):n==="smoke"?(t.speed=5+e()*11,t.size=5+e()*7,t.lift=6+e()*8,t.delay=.05+e()*.3):(t.speed=30+e()*75,t.size=.16+e()*.42,t.lift=0,t.delay=0),t.spin=(e()-.5)*14}start(t,e,n){this.active=!0,this.age=0,this.center.copy(t),this.scale=e,this.group.position.copy(t),this.group.visible=!0;const s=Wi(n||1);for(const o of this.fireP)this.seedParticle(o,s,"fire");for(const o of this.smokeP)this.seedParticle(o,s,"smoke");for(const o of this.sparkP)this.seedParticle(o,s,"spark");for(let o=0;o<Sa;o++)this.sparkPos[o].set(0,0,0),this.sparkVel[o].copy(this.sparkP[o].dir).multiplyScalar(this.sparkP[o].speed*e);this.light.intensity=0,this.ring.visible=!1}update(t){if(this.age+=t,this.age>=K_){this.active=!1,this.group.visible=!1;return}const e=this.age,n=this.scale;for(let r=0;r<Yh;r++){const a=this.fireP[r],l=this.fires[r],c=this.fireMats[r],h=e-a.delay;if(h<=0){l.visible=!1;continue}const u=h/1.55;if(u>=1){l.visible=!1;continue}l.visible=!0;const d=a.speed*(1-Math.exp(-h*2.4))/2.4;l.position.set(a.dir.x*d*n,a.dir.y*d*n*.72+a.lift*h*n*.5,a.dir.z*d*n);const f=1-Math.pow(1-Math.min(1,h*2.6),2.2),g=a.size*n*(.25+f*(1-u*.35));l.scale.setScalar(g),l.rotation.set(a.spin*h,a.spin*.7*h,a.spin*.35*h);const v=1-u;c.color.setRGB(1,.28+v*.72,.05+v*v*.62),c.opacity=Math.pow(1-u,1.35)*(.75+.25*v)}for(let r=0;r<Kh;r++){const a=this.smokeP[r],l=this.smokes[r],c=this.smokeMats[r],h=e-a.delay,u=h/3.8;if(h<=0||u>=1){l.visible=!1;continue}l.visible=!0;const d=a.speed*(1-Math.exp(-h*1.4))/1.4;l.position.set(a.dir.x*d*n*.8,a.dir.y*d*n*.6+a.lift*h*.45,a.dir.z*d*n*.8);const f=1-Math.pow(1-Math.min(1,h*1.3),2);l.scale.setScalar(a.size*n*(.35+f*1.5)),l.rotation.set(a.spin*.2*h,a.spin*.15*h,0);const g=zt(0,.12,h);c.opacity=g*Math.pow(1-u,1.25)*.6;const v=.55+.45*(1-u);c.color.setRGB(.13*v,.14*v,.16*v)}for(let r=0;r<Sa;r++){const a=this.sparkP[r],l=this.sparks[r],c=this.sparkMats[r],h=this.sparkPos[r],u=this.sparkVel[r],d=e/2;if(d>=1){l.visible=!1;continue}l.visible=!0;const f=Math.exp(-e*.55),g=1/60;if(h.y>-this.center.y+.3){u.y-=26*g*n,u.multiplyScalar(f>.02?1-.6*g:1);const p=Math.max(1,Math.min(4,t/g));h.addScaledVector(u,t/p*p)}l.position.copy(h);const v=u.length(),m=ut(v*.035,.3,4.5)*n;l.scale.set(a.size*n,a.size*n,m),v>.01&&(l.lookAt(this.center.x+h.x+u.x,this.center.y+h.y+u.y,this.center.z+h.z+u.z),l.position.addScaledVector(u,.02)),c.opacity=Math.pow(1-d,.8),c.color.setRGB(1,.55+.35*(1-d),.22+.3*(1-d))}const s=e/.75;if(s<1){this.ring.visible=!0;const r=(4+58*(1-Math.pow(1-s,2.6)))*n;this.ring.scale.set(r,r,1),this.ringMat.opacity=Math.pow(1-s,1.6)*.85}else this.ring.visible=!1;const o=Math.exp(-e*4.2);this.light.intensity=52e3*n*n*o,this.light.distance=950*Math.max(.6,n)}}const Zh=56,jh=10,Jh=2.6,Qh=64;class J_{group=new ye;puffs=[];rings=[];puffIdx=0;ringIdx=0;spawnAcc=0;ringAcc=0;rnd=Wi(6202858);dust=[];dustIdx=0;dustAcc=0;dustRnd=Wi(5917952);constructor(t){this.group.name="water-spray",t.add(this.group);const e=new As(1,1);for(let o=0;o<Zh;o++){const r=new ge({color:15923451,transparent:!0,opacity:0,depthWrite:!1}),a=new Qt(e,r);a.visible=!1,a.frustumCulled=!1,this.group.add(a),this.puffs.push({mesh:a,mat:r,vx:0,vy:0,vz:0,age:0,life:1,size:1,active:!1})}const n=new Hl(.82,1,40);n.rotateX(-Math.PI/2);for(let o=0;o<jh;o++){const r=new ge({color:15398651,transparent:!0,opacity:0,depthWrite:!1,side:Ne}),a=new Qt(n,r);a.visible=!1,a.frustumCulled=!1,this.group.add(a),this.rings.push({mesh:a,mat:r,age:0,life:Jh,r0:3,r1:26,active:!1})}const s=new As(1,1);for(let o=0;o<Qh;o++){const r=new ge({color:14468243,transparent:!0,opacity:0,depthWrite:!1}),a=new Qt(s,r);a.visible=!1,a.frustumCulled=!1,this.group.add(a),this.dust.push({mesh:a,mat:r,vx:0,vy:0,vz:0,age:0,life:1,size:1,active:!1})}}get activeCount(){let t=0;for(const e of this.puffs)e.active&&t++;for(const e of this.dust)e.active&&t++;return t}update(t,e,n,s,o,r,a,l,c,h=0){for(const m of this.puffs){if(!m.active)continue;if(m.age+=t,m.age>=m.life){m.active=!1,m.mesh.visible=!1;continue}const p=m.age/m.life,_=Math.exp(-t*1.6);m.vx*=_,m.vz*=_,m.vy-=7.5*t,m.mesh.position.x+=m.vx*t,m.mesh.position.y+=m.vy*t,m.mesh.position.z+=m.vz*t,m.mesh.position.y<.15&&(m.mesh.position.y=.15);const S=m.size*(.5+p*2.1);m.mesh.scale.set(S,S*.72,S),m.mat.opacity=(1-p)*(1-p)*.5}for(const m of this.rings){if(!m.active)continue;if(m.age+=t,m.age>=m.life){m.active=!1,m.mesh.visible=!1;continue}const p=m.age/m.life,_=m.r0+(m.r1-m.r0)*(1-Math.pow(1-p,2.2));m.mesh.scale.set(_,1,_),m.mat.opacity=Math.pow(1-p,1.5)*.55}for(const m of this.dust){if(!m.active)continue;if(m.age+=t,m.age>=m.life){m.active=!1,m.mesh.visible=!1;continue}const p=m.age/m.life,_=Math.exp(-t*1.9);m.vx*=_,m.vz*=_,m.vy-=2.2*t,m.mesh.position.x+=m.vx*t,m.mesh.position.y+=m.vy*t,m.mesh.position.z+=m.vz*t,m.mesh.position.y<.2&&(m.mesh.position.y=.2);const S=m.size*(.55+p*2.6);m.mesh.scale.set(S,S*.66,S),m.mat.opacity=Math.min(1,p*6)*Math.pow(1-p,1.35)*.4}const d=a<-1.2?ut((46-o)/26,0,1)*ut((r-70)/70,0,1):0,f=a>.2?h*ut((62-o)/30,0,1)*ut((r-76)/70,0,1):0;if(f>.002){const m=10+f*95;for(this.dustAcc+=t*m;this.dustAcc>=1;){this.dustAcc-=1;const p=this.dust[this.dustIdx];this.dustIdx=(this.dustIdx+1)%Qh;const _=this.dustRnd,S=(_()-.5)*9,x=6+_()*10;p.mesh.position.set(e-l*x+S*c,Math.max(a,0)+.8+_()*1.6,s-c*x-S*l);const D=r*(.1+_()*.16)*(.55+f*.65);p.vx=l*D+(_()-.5)*13+S*1.1*c,p.vz=c*D+(_()-.5)*13-S*1.1*l,p.vy=1.5+_()*7*(.45+f*.75),p.size=1.7+_()*2.6+f*1.8,p.life=1+_()*1.5,p.age=0,p.active=!0,p.mesh.visible=!0,p.mesh.scale.set(p.size,p.size*.66,p.size);const b=.86+_()*.2;p.mat.color.setRGB(.86*b,.75*b,.55*b)}}else this.dustAcc=0;if(d<=.001){this.spawnAcc=0,this.ringAcc=0;return}const g=22+d*120;for(this.spawnAcc+=t*g;this.spawnAcc>=1;){this.spawnAcc-=1;const m=this.puffs[this.puffIdx];this.puffIdx=(this.puffIdx+1)%Zh;const p=this.rnd,_=(p()-.5)*7;m.mesh.position.set(e-l*4+_*c,.6+p()*1.2,s-c*4-_*l);const S=r*(.16+p()*.2)*(.6+d*.6);m.vx=l*S+(p()-.5)*16+_*.9*c,m.vz=c*S+(p()-.5)*16-_*.9*l,m.vy=6+p()*16*(.5+d*.7),m.size=.9+p()*1.9+d*1.4,m.life=.7+p()*1.1,m.age=0,m.active=!0,m.mesh.visible=!0}this.ringAcc+=t;const v=.16-d*.07;for(;this.ringAcc>=v;){this.ringAcc-=v;const m=this.rings[this.ringIdx];this.ringIdx=(this.ringIdx+1)%jh,m.mesh.position.set(e-l*10,.22,s-c*10),m.r0=3+r*.012,m.r1=24+r*.05+d*18,m.age=0,m.life=Jh*(.7+this.rnd()*.5),m.active=!0,m.mesh.visible=!0,m.mesh.scale.set(m.r0,1,m.r0),m.mat.opacity=.55}}}const yr=["fighter","heli","b2","airliner"],ba={fighter:"Small jets",heli:"Helicopters",b2:"B-2 bombers",airliner:"Passenger jets"},tu=100,lo=["engine","handling","guns","burner"],ms=["bombs","cooler","booster"],ki=3,vi=3,Ao={bombs:{id:"bombs",name:"Bomb Pack",blurb:"+5 bombs loaded for the next sortie.",price:1500,effect:"+5 bombs"},cooler:{id:"cooler",name:"Gun Cooler",blurb:"Cannons cool 30% faster for the next sortie.",price:1200,effect:"+30% gun cooling"},booster:{id:"booster",name:"Burner Booster",blurb:"+8% afterburner thrust for the next sortie.",price:2e3,effect:"+8% burner thrust"}},Q_=4e4,eu=4e3,nu=12e3,Ql=[3500,7e3,11e3],Hf="machline-hangar-v1";function ty(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const Vf=(i,t)=>t[Math.min(t.length-1,Math.floor(i()*t.length))],mi=(i,t,e)=>Math.round((t+(e-t)*i())*20)/20,wa=[10003638,7306380,3029838,3884340,2377007,12107720,14278116,8006436,2772346,1976886,13218682,5073756,9071162,3817287,15262936,5910382,1329498,10697514,2237996,12745274],co=[16738858,2056144,14201402,13908538,2274675,15921906,9064447,46296,16731533,16765503,2830134,12634320],ey=["Solar","Cobalt","Gold","Crimson","Jade","Pearl","Violet","Lagoon","Rose","Amber","Gunmetal","Silver"],ny=[2765376,1907232,1382171,3817287,1053720,4866616,2106926],Ea=["Iron","Red","Blue","Night","Storm","Solar","Frost","Ember","Silver","Onyx"],iy=["Kestrel","Falcon","Osprey","Harrier","Viper","Talon","Lancer","Cobra","Mirage","Tempest"],sy=["F-","J-","Su-","MiG-","EF-","JF-","KFX-","T-","HAL-","S-"],oy=[39,47,52,58,63,71,84,92,105,118],ry=["Light jet","Interceptor","Strike jet","Trainer jet","Multirole jet","Air-superiority jet"],ay=["Wasp","Hornet","Mantis","Albatross","Cayman","Lynx","Osprey","Shrike","Cicada","Vulture"],ly=["AH-","UH-","CH-","MH-","Ka-","Mi-","Z-","H-","SH-","V-"],cy=[9,14,22,28,35,46,52,60,64,72],hy=["Scout helicopter","Utility helicopter","Attack helicopter","Transport helicopter","Naval helicopter"],uy=["Spirit","Spectre","Raider","Sentinel","Nomad","Wraith","Phantom","Revenant","Vagrant","Marauder"],fy=["B-","B-","B-","BR-","HB-","SB-","XTB-","AB-","GB-","TB-"],dy=[2,3,5,7,11,14,18,21,26,31],py=["Flying-wing bomber","Stealth bomber","Heavy bomber","Long-range bomber"],my=["Aero","Borealis","Cirrus","Drift","Equinox","Fjord","Gale","Helix","Ibis","Juno"],gy=[210,220,230,240,250,260,270,280,290,300],vy=["Skyline","Horizon","Meridian","Aurora","Stratos","Solstice","Zephyr","Voyager","Pacifica","Atlas"],xy=["Regional jet","Narrow-body airliner","Wide-body airliner","Long-haul airliner"],_y={fighter:"jet",heli:"heli",b2:"bomber",airliner:"passenger"},iu={fighter:"fighter",heli:"heli",b2:"b2",airliner:"airliner"},yy={fighter:{skin:10003638,accent:16738858,trim:2765376,len:1,span:1,girth:1,sweep:1,engines:2,twinFin:!0,winglets:!1,highWing:!1,canard:!1,stripes:0,canopy:0,blades:0,tailStyle:0,skids:!1,hump:1,teeth:3,nose:0},heli:{skin:3884340,accent:1843481,trim:1843481,len:1,span:1,girth:1,sweep:1,engines:0,twinFin:!1,winglets:!1,highWing:!1,canard:!1,stripes:0,canopy:0,blades:4,tailStyle:0,skids:!0,hump:1,teeth:3,nose:0},b2:{skin:2369325,accent:3093307,trim:1382171,len:1,span:1,girth:1,sweep:1,engines:2,twinFin:!1,winglets:!1,highWing:!1,canard:!1,stripes:0,canopy:0,blades:0,tailStyle:0,skids:!1,hump:1,teeth:3,nose:0},airliner:{skin:15790838,accent:2056144,trim:13094617,len:1,span:1,girth:1,sweep:1,engines:2,twinFin:!1,winglets:!0,highWing:!1,canard:!1,stripes:0,canopy:0,blades:0,tailStyle:0,skids:!1,hump:1,teeth:3,nose:0}};function My(i,t,e){const n={...yy[i]};if(t===0)return n;const s=Math.floor(e()*wa.length);let o=Math.floor(e()*co.length);Number(co[o])===Number(wa[s])&&(o=(o+5)%co.length);const r={skin:wa[s],accent:co[o],trim:Vf(e,ny),len:mi(e,.75,1.3),span:mi(e,.75,1.3),girth:mi(e,.8,1.25),sweep:mi(e,.7,1.3),engines:2,twinFin:!1,winglets:!1,highWing:!1,canard:!1,stripes:t%4,canopy:0,blades:0,tailStyle:0,skids:!1,hump:1,teeth:3,nose:mi(e,.2,1)};return i==="fighter"?(r.engines=t%3===0?1:2,r.twinFin=t%2===0,r.canard=t%4===1,r.winglets=t%5===2,r.canopy=t%2):i==="heli"?(r.engines=0,r.blades=2+t%5,r.tailStyle=[0,1,2,3][t%4],r.skids=t%3!==0,r.canopy=t%2,r.len=mi(e,.8,1.3),r.girth=mi(e,.85,1.25)):i==="b2"?(r.engines=t%4===0?4:2,r.hump=mi(e,.5,1.5),r.teeth=2+t%6,r.canard=t%3===0,r.winglets=t%4===2):(r.engines=t%5===0?4:2,r.highWing=t%3===0,r.winglets=t%4!==0,r.twinFin=t%7===0),r}function Sy(i,t){const e=Math.floor(t/10),n=t%10;return t===0?i==="fighter"?"F-39 Kestrel":i==="heli"?"AH-9 Wasp":i==="b2"?"B-2 Spirit":"A320 Skyline":i==="fighter"?`${sy[n]}${oy[e]} ${Ea[e]} ${iy[n]}`:i==="heli"?`${ly[n]}${cy[e]} ${Ea[e]} ${ay[n]}`:i==="b2"?`${fy[n]}${dy[e]} ${Ea[e]} ${uy[n]}`:`${my[n]} ${gy[e]} ${vy[n]}`}function by(i,t,e,n){const s=o=>Math.round(o*100)/100;return i==="heli"?{thrust:s(.94+.34*n()),agility:s(1.04+.38*n()),gLimit:1,armed:!0,bombsMax:4+t%7,coneMaxR:0,hostile:!0,rotor:1}:i==="b2"?{thrust:s(.5+.26*n()),agility:s(.4+.3*n()),gLimit:s(.4+.32*n()),armed:!0,bombsMax:16+t%15,coneMaxR:s(7+1.4*n()),hostile:!0,rotor:0}:i==="airliner"?{thrust:s(.56+.3*n()),agility:s(.42+.26*n()),gLimit:s(.36+.22*n()),armed:!1,bombsMax:0,coneMaxR:s(5.2+1.6*n()),hostile:!1,rotor:0}:{thrust:s(.86+.46*n()),agility:s(.88+.48*n()),gLimit:s(.86+.44*n()),armed:!0,bombsMax:6+t%9,coneMaxR:s(5.6+1.6*n()),hostile:!0,rotor:0}}function wy(i,t,e,n){const o=`${ey[Math.max(0,co.indexOf(t.accent))]} livery`;if(i==="fighter")return`${t.engines===1?"Single":"Twin"}-engine ${t.canard?"canard delta":"swept-wing"} ${t.twinFin?"twin-fin":"single-fin"} jet in ${o}. Carries ${n} bombs.`;if(i==="heli"){const r=t.tailStyle===2?"fenestron":t.tailStyle===1?"T-tail":t.tailStyle===3?"twin-tail":"tail-rotor";return`${t.blades}-blade ${r} ${t.skids?"skid":"wheeled"} helicopter in ${o}. Carries ${n} bombs.`}return i==="b2"?`${t.hump>1.05?"Deep-humped":"Sleek"} flying wing with ${t.teeth} notches on the trailing edge${t.canard?" and foreplanes":""} in ${o}. Carries ${n} bombs.`:`${t.engines===4?"Four":"Twin"}-engine ${t.highWing?"high-wing":"low-wing"} ${e.toLowerCase()} in ${o}. No guns, no enemies — chill flights between airports.`}const Ey={fighter:[3e3,28e3],heli:[6e3,34e3],b2:[1e4,58e3],airliner:[8e3,4e4]},su={fighter:{id:"fighter",name:"F-39 Kestrel",role:"Fighter jet",price:0,blurb:"Twin-engine multirole fighter. Fast, agile and armed — the stock airframe.",thrust:1,agility:1,gLimit:1,armed:!0,bombsMax:10,coneMaxR:6.2,hostile:!0,rotor:0},heli:{id:"heli",name:"AH-9 Wasp",role:"Attack helicopter",price:22e3,blurb:"Rotorcraft. Hover on the spot, tilt to move, climb straight up with E — its cannon never stalls.",thrust:1.1,agility:1.25,gLimit:1,armed:!0,bombsMax:6,coneMaxR:0,hostile:!0,rotor:1},b2:{id:"b2",name:"B-2 Spirit",role:"Stealth bomber",price:6e4,blurb:"Flying-wing bomber. Heavy and wide-turning, but carries 20 bombs.",thrust:.62,agility:.55,gLimit:.55,armed:!0,bombsMax:20,coneMaxR:7.6,hostile:!0,rotor:0},airliner:{id:"airliner",name:"A320 Skyline",role:"Airliner",price:36e3,blurb:"Two-engine narrow-body jet. No guns, no enemies — just chill flights between airports.",thrust:.72,agility:.55,gLimit:.45,armed:!1,bombsMax:0,coneMaxR:5.6,hostile:!1,rotor:0}};function Ty(){const i=[],t={},e=new Set;for(const n of yr){const s=ty(2654435769^n.length*2654435761^n.charCodeAt(0)*97),o=new Set,[r,a]=Ey[n];for(let l=0;l<tu;l++){const c=l===0?iu[n]:`${_y[n]}-${l+1}`,h=My(n,l,s);if(l===0){const u=su[c];t[c]={...u,kind:n,index:0,look:h}}else{let u=Sy(n,l);e.has(u)&&(u=`${u} ${l+1}`),e.add(u);const d=l/(tu-1);let f=Math.round((r+(a-2e3-r)*Math.pow(d,.85)+(s()-.5)*1800)/500)*500;for(f=Math.max(r,Math.min(a,f));o.has(f)||f===su[iu[n]].price;)f+=500;o.add(f);const g=Vf(s,n==="fighter"?ry:n==="heli"?hy:n==="b2"?py:xy),v=by(n,l,f,s);t[c]={id:c,kind:n,index:l,name:u,role:g,price:f,blurb:wy(n,h,g,v.bombsMax),...v,look:h}}i.push(c)}}return{ids:i,planes:t}}const Wf=Ty(),_s=Wf.ids,en=Wf.planes;function cr(i){return _s.filter(t=>en[t].kind===i)}function yl(){const i={};for(const t of _s)i[t]=t==="fighter";return{cash:Q_,selected:"fighter",owned:i,upgrades:{engine:0,handling:0,guns:0,burner:0},items:{bombs:0,cooler:0,booster:0}}}function Ay(i){return i>=ki||i<0?1/0:Ql[i]}function Xf(i){const t=yl();if(!i||typeof i!="object")return t;const e=i;if(typeof e.cash=="number"&&Number.isFinite(e.cash)&&(t.cash=Math.max(0,Math.round(e.cash))),typeof e.selected=="string"&&en[e.selected]){const n=e.selected;(n==="fighter"||e.owned&&typeof e.owned=="object"&&e.owned[n]===!0)&&(t.selected=n)}if(e.owned&&typeof e.owned=="object"){const n=e.owned;for(const s of _s)(s==="fighter"||n[s]===!0)&&(t.owned[s]=!0)}if(e.upgrades&&typeof e.upgrades=="object"){const n=e.upgrades;for(const s of lo){const o=n[s];typeof o=="number"&&Number.isFinite(o)&&(t.upgrades[s]=Math.max(0,Math.min(ki,Math.floor(o))))}}if(e.items&&typeof e.items=="object"){const n=e.items;for(const s of ms){const o=n[s];typeof o=="number"&&Number.isFinite(o)&&(t.items[s]=Math.max(0,Math.min(vi,Math.floor(o))))}}return t}function Ry(i){try{const t=i?.getItem(Hf);return t?Xf(JSON.parse(t)):yl()}catch{return yl()}}function Cy(i,t){try{t?.setItem(Hf,JSON.stringify(i))}catch{}}function Ml(i,t){const e=en[t];return!!e&&!i.owned[t]&&i.cash>=e.price}function Py(i,t){return Ml(i,t)?{...i,cash:i.cash-en[t].price,owned:{...i.owned,[t]:!0},selected:t}:i}function Ly(i,t){return!en[t]||!i.owned[t]||i.selected===t?i:{...i,selected:t}}function $f(i,t){const e=i.upgrades[t];return e<ki&&i.cash>=Ql[e]}function Dy(i,t){if(!$f(i,t))return i;const e=i.upgrades[t];return{...i,cash:i.cash-Ql[e],upgrades:{...i.upgrades,[t]:e+1}}}function qf(i,t){return i.items[t]<vi&&i.cash>=Ao[t].price}function Iy(i,t){return qf(i,t)?{...i,cash:i.cash-Ao[t].price,items:{...i.items,[t]:i.items[t]+1}}:i}function Ny(i){return ms.some(t=>i.items[t]>0)}function Uy(i){return Ny(i)?{...i,items:{bombs:0,cooler:0,booster:0}}:i}function ou(i,t){return t>0?{...i,cash:i.cash+Math.round(t)}:i}function ru(i){const t=en[i.selected]??en.fighter,e=i.upgrades;return{id:t.id,name:t.name,role:t.role,thrust:t.thrust*(1+.08*e.engine),agility:t.agility*(1+.09*e.handling),gLimit:t.gLimit,burner:(1+.1*e.burner)*(1+.08*i.items.booster),gunRate:1+.12*e.guns,gunHeat:1-.12*e.guns,coolMul:1+.3*i.items.cooler,bombsMax:t.bombsMax>0?t.bombsMax+5*i.items.bombs:0,armed:t.armed,hostile:t.hostile,coneMaxR:t.coneMaxR,rotor:t.rotor}}const Fy=10003638,Oy=2765376,au=16738858;function Ir(i,t){const e={skin:Fy,accent:au,trim:Oy,len:1,span:1,girth:1,sweep:1,engines:2,twinFin:!0,winglets:!1,highWing:!1,canard:!1,stripes:0,canopy:0,blades:0,tailStyle:0,skids:!1,hump:1,teeth:3,nose:0};return typeof i=="number"?{...e,skin:i,accent:t??au}:{...e,...i??{}}}function Nr(i,t){const e=new Zt({color:10134445,metalness:.8,roughness:.35}),n=new Zt({color:1316378,metalness:.1,roughness:.85}),s=new Zt({color:13160150,metalness:.7,roughness:.4}),o=[];for(const r of t){const a=new ye;a.position.set(r.x,r.y,r.z),i.add(a);const l=new Qt(new _e(Math.max(.06,r.r*.24),Math.max(.05,r.r*.2),r.len,10),e);l.position.y=-r.len/2,a.add(l);const c=new Qt(new Xt(r.w*.9,r.len*.42,.06),e);c.position.set(0,-r.len*.34,r.r*.8),a.add(c);const h=new ye;h.position.y=-r.len,a.add(h);const u=new Qt(new _e(r.r,r.r,r.w,20),n);u.rotation.z=Math.PI/2,h.add(u);const d=new Qt(new _e(r.r*.56,r.r*.56,r.w+.03,14),s);d.rotation.z=Math.PI/2,h.add(d);const f=new Qt(new Xt(r.w+.05,r.r*1.72,r.r*.2),e),g=new Qt(new Xt(r.w+.05,r.r*.2,r.r*1.72),e);h.add(f),h.add(g),o.push({pivot:a,wheel:h,y:r.y,fold:r.fold}),a.visible=!1}return{update(r,a){const l=ut(r,0,1),c=l*l*(3-2*l);for(const h of o)h.pivot.visible=c>.015,h.pivot.rotation.x=h.fold*(1-c),h.pivot.position.y=h.y+(1-c)*.25,h.wheel.rotation.x=a}}}function vo(i,t,e){const n=new Co;n.moveTo(i[0][0],i[0][1]);for(let o=1;o<i.length;o++)n.lineTo(i[o][0],i[o][1]);n.closePath();const s=new Ns(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:4});return s.rotateX(-Math.PI/2),s.translate(0,-t/2,0),s.computeVertexNormals(),s}function lu(){const i=new Co;i.moveTo(0,0),i.lineTo(1.5,3.7),i.lineTo(2.7,3.7),i.lineTo(3.45,0),i.closePath();const t=new Ns(i,{depth:.13,bevelEnabled:!0,bevelThickness:.04,bevelSize:.05,bevelSegments:2});return t.rotateY(-Math.PI/2),t.translate(.065,0,0),t.computeVertexNormals(),t}const zy=`
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vLocal;
  void main() {
    vUv = uv;
    vLocal = position;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,By=`
  ${Us}
  uniform vec3 uCamPos;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uBurst;
  uniform vec3 uTint;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vLocal;

  void main() {
    if (uOpacity < 0.004) discard;
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(uCamPos - (modelMatrix * vec4(vLocal, 1.0)).xyz);
    float facing = abs(dot(N, V));
    // Silhouette-weighted so the cone reads as a translucent shell of droplets.
    float shell = pow(1.0 - facing, 1.4) * 0.85 + 0.15;
    // vUv.y: 1 at the apex (nose), 0 at the wide base.
    float apexFade = smoothstep(1.0, 0.78, vUv.y);
    float baseFade = smoothstep(0.0, 0.1, vUv.y);
    float angle = atan(vLocal.x, vLocal.y) / 3.14159;
    // Streaks racing aft: turbulence in (angle, axial) space advected toward the base.
    float n1 = fbm2(vec2(angle * 3.0 + uTime * 0.35, vUv.y * 5.0 + uTime * 3.4));
    float n2 = fbm2(vec2(angle * 7.0 - uTime * 0.6, vUv.y * 11.0 + uTime * 6.1));
    float turb = smoothstep(0.3, 0.78, n1 * 0.68 + n2 * 0.42);
    float snap = mix(turb, 1.0, 0.25 + 0.55 * uBurst);
    float alpha = uOpacity * apexFade * baseFade * shell * snap;
    vec3 col = mix(vec3(0.74, 0.84, 1.0), vec3(1.0), clamp(facing + uBurst * 0.4, 0.0, 1.0));
    col = mix(col, uTint, 0.22);
    col *= 1.15 + uBurst * 0.9;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
  }
`;function Yf(i,t){const e=Ir(i,t),n=ut(e.span,.6,1.5),s=ut(e.len,.6,1.5),o=ut(e.girth,.7,1.4),r=ut(e.sweep,.6,1.5),a=e.engines===1,l=new ye;l.name="machline-jet";const c=new ye;c.scale.set(n,o,s),l.add(c);const h=new Zt({color:e.skin,metalness:.42,roughness:.38}),u=new Zt({color:e.trim,metalness:.5,roughness:.48}),d=new Zt({color:e.accent,metalness:.25,roughness:.45,emissive:1836288}),f=new Zt({color:660770,metalness:.85,roughness:.08,emissive:398368}),g=new Zt({color:3159357,metalness:.85,roughness:.32,side:Ne}),v=(dt,k,Y=0,ft=0,st=0,yt=0,Nt=0,Mt=0,Ot=1,tt=1,K=1)=>{const P=new Qt(dt,k);return P.position.set(Y,ft,st),P.rotation.set(yt,Nt,Mt),P.scale.set(Ot,tt,K),c.add(P),P},p=[[0,0],[.08,.45],[.26,1.4],[.5,2.9],[.7,4.6],[.82,6.6],[.84,8.6],[.78,10.6],[.68,12.4],[.6,13.8],[.56,15]].map(([dt,k])=>new gt(dt,k)),_=new Ar(p,28);if(_.rotateX(Math.PI/2),_.scale(1.16,.86,1),_.translate(0,0,-7.6),v(_,h),v(new Xt(a?.62:.5,.34,5.2),u,0,.62,1.6),e.canopy===1?v(new Le(1,20,14),f,0,.5,-3.1,0,0,0,.44,.36,2.6):e.canopy===2?(v(new Le(1,20,14),f,0,.54,-3.95,0,0,0,.46,.42,1.3),v(new Le(1,18,12),f,0,.62,-2.25,0,0,0,.42,.36,1.15)):v(new Le(1,20,14),f,0,.58,-3.6,0,0,0,.5,.46,1.95),a)v(new Xt(.86,.6,3.1),u,0,-.5,-1),v(new Xt(.9,.12,.3),d,0,-.5,-2.6);else for(const dt of[-1,1])v(new Xt(.62,.56,3),u,dt*.95,-.42,-.9),v(new Xt(.66,.1,.3),d,dt*.95,-.42,-2.45);const S=4.75-4.6*r,x=S-1.05,D=(dt,k,Y,ft,st)=>{for(const yt of[-1,1])v(vo(dt.map(([Nt,Mt])=>[Nt*yt,Mt]),k,Y),ft,0,st,0)};if(D([[.5,4.7],[5.35,S],[5.28,x],[.5,-4.25]],.2,.07,h,-.1),e.stripes===0||e.stripes===2)for(const dt of[-1,1])v(new Xt(.06,.16,1.25),d,dt*5.3,-.1,S-.6);if(e.stripes===1){v(new Xt(.34,.06,6),d,0,.83,.6);for(const dt of[-1,1])v(new Xt(.05,.3,4.8),d,dt*.99,.08,.6)}if(e.stripes===2&&v(new Xt(1.06,.94,.55),d,0,0,-5.35),e.stripes===3)for(const dt of[-1,1])v(new Xt(.05,.22,9.4),d,dt*.985,.02,.3),v(new Xt(.08,.34,1.2),d,dt*3.4,.02,S*.4);if(e.winglets)for(const dt of[-1,1])v(new Xt(.08,.9,.86),d,dt*5.3,.32,S-.55,0,0,dt*-.2);if(e.canard&&D([[.45,3.95],[2.35,3.15],[2.4,2.5],[.45,2.45]],.12,.04,e.stripes===3?d:h,.2),D([[.5,-4.85],[3.1,-6.05],[3.2,-6.9],[.5,-7]],.13,.04,d,.1),e.twinFin){const dt=lu();for(const k of[-1,1])v(dt,h,k*.95,.4,3.7,0,0,-k*.24),v(new Xt(.16,.2,1.3),d,k*(.95+3.7*Math.sin(.24)),.4+3.7*Math.cos(.24),5.75,0,0,-k*.24)}else v(lu(),h,0,.44,3.55,0,0,0,1,1.28,1),v(new Xt(.18,.22,1.5),d,0,.44+3.7*1.28,5.85),v(new Xt(.16,1.7,.95),d,0,3.05,5,.3,0,0);const b=a?[[0,-.04]]:[[-.44,-.04],[.44,-.04]],T=a?1.22:1;for(const[dt,k]of b){const Y=new _e(.44,.58,1.5,18,1,!0);Y.rotateX(Math.PI/2),v(Y,g,dt,k,7,0,0,0,T,T,1)}if(e.nose>.05){const dt=.35+1.25*e.nose;v(new _e(.028,.04,dt,6),g,0,0,-7.55-dt*.5,Math.PI/2,0,0)}const w=T*o,M=new Is(.4*w,1,16,1,!0);M.rotateX(Math.PI/2),M.translate(0,0,.5);const y=new Hi(.42*w,20),A=[],O=[];for(const[dt,k]of b){const Y=dt*n,ft=k*o,st=new ge({color:16747066,transparent:!0,opacity:0,blending:bn,depthWrite:!1});A.push(st),Et(l,y,st,Y,ft,7.45*s);for(let yt=0;yt<2;yt++){const Nt=new ge({color:yt===0?16742954:12575999,transparent:!0,opacity:0,blending:bn,depthWrite:!1,side:Ne}),Mt=Et(l,M,Nt,Y,ft,7.65*s);Mt.renderOrder=10+yt,Mt.userData.layer=yt,O.push(Mt)}}const C=s*(a?1.35:1),z=new Le(.1*Math.min(1.3,n*o),8,6),F=Et(l,z,new ge({color:16724036}),-5.15*n,-.05*o,(S-.55)*s),U=Et(l,z,new ge({color:3014538}),5.15*n,-.05*o,(S-.55)*s),H=new ge({color:16777215}),N=Et(l,z,H,0,.9*o,5.4*s);N.scale.setScalar(1.25),F.renderOrder=U.renderOrder=N.renderOrder=9;const X=Math.max(.85,o),et=Nr(l,[{x:0,y:-.6*o,z:-3.9*s,len:1.15,r:.3*X,w:.2*X,fold:-1.5},{x:-1.5*n,y:-.42*o,z:1.25*s,len:1.25,r:.4*X,w:.28*X,fold:1.5},{x:1.5*n,y:-.42*o,z:1.25*s,len:1.25,r:.4*X,w:.28*X,fold:1.5}]);let lt=0;const ct=tc(l,{coneLen:10.6*s,coneZ:-8.6*s,maxR:6.2,ringZ0:-2.6*s,ringTravel:5.2*s,ringScale0:1.6*n,ringScale1:6.2*n});return{group:l,update(dt,k,Y){const ft=ut(Y.afterburner,0,1),st=.25+Y.throttle*.3;for(const Mt of O){const Ot=Mt.userData.layer,tt=Mt.material,K=(Ot===0?st*1.6+ft*5.6+Math.sin(k*61+Mt.position.x*9)*.25*(.3+ft):st*.7+ft*2.6)*C,P=Ot===0?1+ft*.25:.62;Mt.scale.set(P,P,Math.max(.05,K)),tt.opacity=Ot===0?ut(.28+ft*.62+(Y.stalled?.08:0),0,.95):ut(.3+ft*.55,0,.9)}for(let Mt=0;Mt<A.length;Mt++)A[Mt].color.setRGB(1,.42+ft*.3,.16+ft*.2),A[Mt].opacity=ut(.35+ft*.65-(Y.stalled?.2:0),0,1);const yt=k*.9%1,Nt=yt<.06||yt>.14&&yt<.2;N.material.color.setScalar(Nt?5:.35),F.material.color.setRGB(2.4,.14,.2),U.material.color.setRGB(.14,2.4,.6),lt+=(Y.gear??0)*Y.speed*dt*.55,et.update(Y.gear??0,lt),ct.update(dt,k,Y)}}}function tc(i,t){const e=new Is(1,1,56,14,!0);e.rotateX(-Math.PI/2),e.translate(0,0,.5);const n=new Be({vertexShader:zy,fragmentShader:By,uniforms:{uCamPos:Re.uCamPos,uTime:{value:0},uOpacity:{value:0},uBurst:{value:0},uTint:{value:new Rt(.95,.97,1)}},transparent:!0,depthWrite:!1,side:Ne}),s=new Qt(e,n);s.position.set(0,t.coneY??.05,t.coneZ),s.frustumCulled=!1,s.renderOrder=12,s.visible=!1,i.add(s);const o=new ge({color:14676735,transparent:!0,opacity:0,blending:bn,depthWrite:!1,side:Ne}),r=new Qt(new qi(1,.016,8,72),o);r.position.set(0,t.coneY??.05,t.ringZ0),r.visible=!1,r.renderOrder=13,i.add(r);let a=0,l=0;return{update(c,h,u){const d=u.vaporOpacity>.004&&u.speed>60;if(s.visible=d,d){const f=t.coneLen,g=ut(Math.tan(ut(u.coneAngle,.04,1.2))*f*.3,1.15,t.maxR),v=1+Math.sin(h*47)*.018*(.4+u.shockBurst)+Math.sin(h*31.7+1.3)*.012;s.scale.set(g*v,g*v*.94,f),s.rotation.z=Math.sin(h*39)*.012*u.vaporOpacity,n.uniforms.uTime.value=h,n.uniforms.uOpacity.value=u.vaporOpacity,n.uniforms.uBurst.value=u.shockBurst}if(u.shockBurst>a+.05&&u.shockBurst>.9&&(l=0,r.visible=!0),a=u.shockBurst,r.visible){l=Math.min(1,l+c*1.9);const f=1-Math.pow(1-l,2.4),g=t.ringScale0+f*t.ringScale1;r.scale.set(g,g,1),r.position.z=t.ringZ0+l*t.ringTravel,o.opacity=(1-l)*(1-l)*Math.min(1,u.shockBurst*3+.4),l>=1&&(r.visible=!1)}}}}function Et(i,t,e,n=0,s=0,o=0,r=0,a=0,l=0){const c=new Qt(t,e);return c.position.set(n,s,o),c.rotation.set(r,a,l),i.add(c),c}function xo(i,t){const e=new Co;e.moveTo(i[0][0],i[0][1]);for(let s=1;s<i.length;s++)e.lineTo(i[s][0],i[s][1]);e.closePath();const n=new Ns(e,{depth:t,bevelEnabled:!0,bevelThickness:.04,bevelSize:.06,bevelSegments:2});return n.rotateY(-Math.PI/2),n.translate(t/2,0,0),n.computeVertexNormals(),n}function Kf(i,t,e){const n=new Is(e,1,14,1,!0);n.rotateX(Math.PI/2),n.translate(0,0,.5);const s=new Hi(e*1.05,18),o=[],r=[];for(const[a,l,c]of t){const h=new ge({color:16747066,transparent:!0,opacity:0,blending:bn,depthWrite:!1});o.push(h),Et(i,s,h,a,l,c+.05);for(let u=0;u<2;u++){const d=new ge({color:u===0?16742954:12575999,transparent:!0,opacity:0,blending:bn,depthWrite:!1,side:Ne}),f=Et(i,n,d,a,l,c+.2);f.renderOrder=10+u,f.userData.layer=u,r.push(f)}}return{glowMats:o,flames:r}}function Zf(i,t,e,n=.25,s=1){const o=ut(e.afterburner,0,1),r=n+e.throttle*.3;for(const a of i.flames){const l=a.userData.layer,c=a.material,h=(l===0?r*1.6+o*5.6+Math.sin(t*61+a.position.x*9)*.25*(.3+o):r*.7+o*2.6)*s,u=l===0?1+o*.25:.62;a.scale.set(u,u,Math.max(.05,h)),c.opacity=l===0?ut(.24+o*.62,0,.95):ut(.26+o*.55,0,.9)}for(const a of i.glowMats)a.color.setRGB(1,.42+o*.3,.16+o*.2),a.opacity=ut(.32+o*.65,0,1)}function ky(i,t){const e=Ir(i,t),n=ut(e.span,.65,1.45),s=ut(e.len,.65,1.45),o=ut(e.girth,.75,1.35),r=ut(e.sweep,.65,1.4),a=e.engines>=4,l=new ye;l.name="airliner";const c=new Zt({color:e.skin,metalness:.28,roughness:.36}),h=new Zt({color:e.trim,metalness:.35,roughness:.42}),u=new Zt({color:e.accent,metalness:.25,roughness:.4}),d=new Zt({color:660512,metalness:.85,roughness:.1,emissive:331808}),f=new Zt({color:9213345,metalness:.75,roughness:.34,side:Ne}),g=new Zt({color:2830908,metalness:.6,roughness:.5}),v=new ye;v.scale.set(o,o,s),l.add(v);const m=[[0,0],[.5,.5],[1.05,1.8],[1.6,4.2],[1.92,7.4],[2.02,11.5],[2.02,22],[1.95,27.5],[1.55,31.6],[.9,34.8],[.32,37.2+1.2*e.nose],[0,38+1.6*e.nose]],p=new Ar(m.map(([k,Y])=>new gt(k,Y)),32);p.rotateX(Math.PI/2),p.scale(1,.97,1),p.translate(0,0,-19),Et(v,p,c);const _=new Le(1,18,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5);if(Et(v,_,h,0,.1,-5.5).scale.set(1.99,1.9,12.5),e.stripes!==2)for(const k of[-1,1])Et(v,new Xt(.05,e.stripes===3?.52:.34,19),u,k*2.02,e.stripes===3?-.28:-.1,.5);if((e.stripes===1||e.stripes===3)&&Et(v,new Le(1,20,10,0,Math.PI*2,Math.PI*.62,Math.PI*.38),u,0,.1,-.5).scale.set(2.06,2.02,14.8),e.stripes===2){Et(v,new Le(1,16,10),u,0,0,-17.9-.4*e.nose).scale.set(1.02,.98,2.6);for(const Y of[-1,1])Et(v,new Xt(.05,.12,27),u,Y*2.02,.32,.4)}const x=new Xt(.06,.34,.44);for(const k of[-1,1])for(let Y=0;Y<22;Y++){const ft=-11.2+Y*1.02;Et(v,x,d,k*2.015,.52,ft)}Et(v,new Xt(1.95,.5,1.5),d,0,.72,-17.1-.5*e.nose,.42,0,0),Et(v,new Xt(.06,.5,1.4),u,0,.72,18.2);const D=new ye;D.scale.set(n,o,s),l.add(D);const b=e.highWing?.62:-.62;Et(D,new Xt(3.6,.55,9.5),h,0,b-.08,1.2);const T=(k,Y,ft,st,yt)=>{for(const Nt of[-1,1])Et(D,vo(k.map(([Mt,Ot])=>[Mt*Nt,Ot]),Y,ft),st,0,yt,0)},w=-3.2-2.2*(r-1),M=w-2;if(T([[1.8,3.4],[16,w],[16.3,M],[1.8,-4.6]],.42,.09,c,b),e.winglets)for(const k of[-1,1])Et(D,new Xt(.14,1.9,.9),u,k*16.2,b+.72,w-.3,0,0,k*-.26);const y=-13.4-2.5*(r-1);T([[.7,y],[6.8,y-3],[7,y-4.2],[.7,y-4]],.24,.05,c,.3);const A=e.stripes===1?c:u;if(e.twinFin)for(const k of[-1,1])Et(D,xo([[0,0],[3.4,5.4],[5.5,5.4],[7.2,0]],.24),A,k*1.5,1.15,11.6,0,0,-k*.22),Et(D,new Xt(.3,.3,3.4),u,k*1.5+k*2.6,6.4,16.4,0,0,-k*.22);else Et(D,xo([[0,0],[3.4,5.4],[5.5,5.4],[7.2,0]],.24),A,0,1.15,11.6),e.stripes===1&&Et(D,new Xt(.3,1,3.2),u,0,6.2,16.4);const O=ut(o*(a?.72:1),.6,1.4),C=a?[-9.4,-5.2,5.2,9.4]:[-5.6,5.6],z=[];for(const k of C){const Y=new ye;Y.position.set(k*n,(b-1)*o,2.2*s),Y.scale.set(O,O,s),l.add(Y);const ft=new _e(1.02,.86,4.8,22,1,!0);ft.rotateX(Math.PI/2),Et(Y,ft,c,0,0,0),Et(Y,new qi(1,.1,8,22),f,0,0,-2.4),Et(Y,new Hi(.86,22),g,0,0,-2.34),Et(Y,new _e(.62,.72,1.1,18,1,!0),f,0,0,2.7,Math.PI/2,0,0),Et(Y,new Xt(.4,1.15,3.2),h,0,1.05,-.2),z.push([k*n,(b-1)*o,2.2*s+1.25*s])}const F=Kf(l,z,.52*O),U=new Le(.11*Math.min(1.3,n*o),8,6),H=Et(l,U,new ge({color:16724036}),-16.25*n,(b-.52)*o,w*s+.9*s),N=Et(l,U,new ge({color:3014538}),16.25*n,(b-.52)*o,w*s+.9*s),X=Et(l,U,new ge({color:16777215}),0,6.6*o,17*s);H.renderOrder=N.renderOrder=X.renderOrder=9;const et=Math.max(.85,o),lt=Nr(l,[{x:0,y:-1.7*o,z:-12.5*s,len:1.3,r:.5*et,w:.34*et,fold:-1.5},{x:-3.5*n,y:-1.35*o,z:1*s,len:1.45,r:.62*et,w:.46*et,fold:1.5},{x:3.5*n,y:-1.35*o,z:1*s,len:1.45,r:.62*et,w:.46*et,fold:1.5}]);let ct=0;const dt=tc(l,{coneLen:15*s,coneZ:-19.6*s,coneY:.2*o,maxR:5.6,ringZ0:-8*s,ringTravel:11*s,ringScale0:2.2*n,ringScale1:7.5*n});return{group:l,update(k,Y,ft){Zf(F,Y,ft,.5,.85*s);const st=(Y*.9+.3)%1,yt=st<.06||st>.14&&st<.2;X.material.color.setScalar(yt?5:.35),H.material.color.setRGB(2.4,.14,.2),N.material.color.setRGB(.14,2.4,.6),ct+=(ft.gear??0)*ft.speed*k*.5,lt.update(ft.gear??0,ct),dt.update(k,Y,ft)}}}function Gy(i,t){const e=Ir(i,t),n=ut(e.span,.65,1.45),s=ut(e.len,.65,1.45),o=ut(e.girth,.7,1.4),r=ut(e.sweep,.65,1.4),a=ut(e.hump,.4,1.6),l=ut(.35+.22*(e.teeth-2),.25,1.15),c=new ye;c.name="b2-spirit";const h=new ye;h.scale.set(n,o,s),c.add(h);const u=new Zt({color:e.skin,metalness:.38,roughness:.58}),d=new Zt({color:e.accent,metalness:.45,roughness:.52}),f=new Zt({color:e.trim,metalness:.3,roughness:.66}),g=new Zt({color:e.accent,metalness:.35,roughness:.45,emissive:656640}),v=new Zt({color:66e4,metalness:.85,roughness:.1,emissive:397336}),m=new Zt({color:4014667,metalness:.8,roughness:.36,side:Ne}),_=[[0,5.8],[1.5,4.7],[3.3,3.1],[9.6,-.3],[17.2,-3.3],[25.2,-5.6],[25.7,-6.9],[19.6,-5-1.5*l],[13.4,-5.2-2.5*l],[7.6,-4.9-1.4*l],[0,-6.9]].map(([ct,dt])=>[ct,5.8+(dt-5.8)*r]),S=_[_.length-1][1];for(const ct of[-1,1])Et(h,vo(_.map(([dt,k])=>[dt*ct,k]),1.12,.3),u,0,.05,0);Et(h,new Xt(2.4,.34,2.2),f,0,.62,-3.6,.32,0,0),Et(h,new Le(1,20,12),u,0,.5,-3).scale.set(1.5,.55*a,3.2*(.8+.2*a)),Et(h,new Le(1,16,10),v,0,.5+.36*a,-4.3).scale.set(.78,.34,1.75);const b=e.engines>=4?[-5.6,-2.2,2.2,5.6]:[-3.3,3.3],T=-S-.95,w=T+4.3,M=(T-4.1)/2,y=[];for(const ct of b){const dt=Math.sign(ct),k=Math.abs(ct),Y=e.engines>=4?1.7:2.4,ft=M-(k-3.3)*.5;Et(h,new Xt(Y,.62,w),d,ct,.56,ft),Et(h,new Xt(.06,.5,w-1.2),f,ct+dt*(Y*.5-.08),.56,ft),Et(h,new Xt(Y*.9,.34,.9),m,ct,.22,T-.2);const st=new _e(.44,.52,1.1,16,1,!0);st.rotateX(Math.PI/2),st.scale(1.9,.5,1),Et(h,st,m,ct,.18,T),y.push([ct*n,.18*o,T*s+.5])}const A=Kf(c,y,.48*Math.min(1.25,o));if(e.canard){const ct=[[1.2,4.6],[5.2,2.9],[5.4,2.2],[1.2,2.4]];for(const dt of[-1,1])Et(h,vo(ct.map(([k,Y])=>[k*dt,5.8+(Y-5.8)*r]),.18,.06),g,0,.3,0)}if(e.winglets)for(const ct of[-1,1])Et(h,new Xt(.22,1.5,1.7),f,ct*24.6,.55,4.9*r+.4,0,0,ct*-.28);const O=_[5][0],C=_[5][1];if(e.stripes===0)for(const ct of[-1,1])Et(h,new Xt(1.5,.04,.5),f,ct*13.5,.6,.2,0,ct*.62,0);else if(e.stripes===1){Et(h,new Xt(2.6,.4,1.6),g,0,.66,-1.6,.32,0,0);for(const ct of[-1,1])Et(h,new Xt(2.6,.24,2.2),g,ct*(O-2.4),.62,-C+.6,-.09,0,0)}else if(e.stripes===2)for(const ct of[-1,1])Et(h,new Xt(.6,.06,9.5),g,ct*1.35,.63,-.6);else{const ct=[_[4],_[5],_[6],_[7],[17.2,_[4][1]+.6]];for(const dt of[-1,1])Et(h,vo(ct.map(([k,Y])=>[k*dt,Y]),.08,.02),g,0,.64,0)}const z=new Le(.13*Math.min(1.3,n*o),8,6),F=Et(c,z,new ge({color:16724036}),-(O+.3)*n,0,-C*s),U=Et(c,z,new ge({color:3014538}),(O+.3)*n,0,-C*s),H=Et(c,z,new ge({color:16777215}),0,(.5+.65*a)*o,2.6*s);F.renderOrder=U.renderOrder=H.renderOrder=9;const N=Math.max(.85,o),X=Nr(c,[{x:0,y:-.55*o,z:-3.6*s,len:.95,r:.34*N,w:.24*N,fold:-1.5},{x:-4.6*n,y:-.45*o,z:1.2*s,len:1,r:.46*N,w:.3*N,fold:1.5},{x:4.6*n,y:-.45*o,z:1.2*s,len:1,r:.46*N,w:.3*N,fold:1.5}]);let et=0;const lt=tc(c,{coneLen:16*s,coneZ:-7.8*s,coneY:.15*o,maxR:7.6,ringZ0:-4.2*s,ringTravel:9.5*s,ringScale0:2.6*n,ringScale1:9.2*n});return{group:c,update(ct,dt,k){Zf(A,dt,k,.2,1*s);const Y=(dt*.9+.55)%1,ft=Y<.06||Y>.14&&Y<.2;H.material.color.setScalar(ft?5:.35),F.material.color.setRGB(2.4,.14,.2),U.material.color.setRGB(.14,2.4,.6),et+=(k.gear??0)*k.speed*ct*.6,X.update(k.gear??0,et),lt.update(ct,dt,k)}}}function Hy(i,t,e){const n=new Xt(t,e,i);return n.translate(0,0,i*.5),n}function Vy(i,t){const e=Ir(i,t),n=ut(e.len,.65,1.45),s=ut(e.girth,.7,1.35),o=ut(e.span,.7,1.45),r=Math.max(2,Math.min(6,Math.round(e.blades||4))),a=Math.round(e.tailStyle)%4,l=new ye;l.name="ah9-wasp";const c=new ye;c.scale.set(s,s,n),l.add(c);const h=new Zt({color:e.skin,metalness:.4,roughness:.55}),u=new Zt({color:e.trim,metalness:.45,roughness:.5}),d=new Zt({color:e.accent,metalness:.3,roughness:.45,emissive:656640}),f=new Zt({color:793126,metalness:.85,roughness:.12}),g=new Zt({color:7370364,metalness:.75,roughness:.38});Et(c,new _e(.82,.98,3.8,18),h,0,.05,-.9,Math.PI/2,0,0),Et(c,new Le(.82,18,12),h,0,.05,-2.8),Et(c,new Le(.98,18,12),h,0,.05,1),e.canopy===1?Et(c,new Le(.7,16,10),f,0,.5,-2.1).scale.set(1.05,.86,2.5):e.canopy===2?(Et(c,new Xt(1,.62,1.15),f,0,.6,-2.75,.35,0,0),Et(c,new Xt(.92,.5,1),f,0,.72,-1.65,.2,0,0)):(Et(c,new Le(.62,16,10),f,0,.52,-2.55).scale.set(.92,.78,1.7),Et(c,new Le(.58,16,10),f,0,.62,-1.25).scale.set(.9,.72,1.35)),Et(c,new Xt(1.3,.62,2.6),u,0,.98,.15);for(const A of[-1,1])Et(c,new _e(.26,.32,.9,12,1,!0),g,A*.55,1.02,1.55,Math.PI/2,0,0);Et(c,new Le(.32,12,8),u,0,-.52,-3.2),Et(c,new _e(.07,.07,1.5,8),g,0,-.72,-4.1,Math.PI/2,0,0);const v=e.stripes===2?d:h;for(const A of[-1,1])Et(c,new Xt(2.1,.16,1.05),v,A*1.85,-.05,-.35),Et(c,new _e(.3,.3,1.1,12),u,A*2.55,-.34,-.35,Math.PI/2,0,0),Et(c,new Is(.12,.5,8),g,A*2.55,-.34,-1.05,-Math.PI/2,0,0);if(e.stripes===1)Et(c,new _e(.9,1,.7,18),d,0,.05,.1,Math.PI/2,0,0);else if(e.stripes===3)for(let A=0;A<3;A++)Et(c,new Xt(.62,.66,.34),d,0,.38,3.4+A*1.15,0,0,0);if(Et(c,new _e(.2,.46,6.4,12),h,0,.38,4.6,Math.PI/2,0,0),a===1?(Et(c,xo([[0,0],[1.7,2.8],[2.6,2.8],[3.3,0]],.16),e.stripes===2?d:h,0,.9,7),Et(c,new Xt(2.6,.08,.7),h,0,3.65,8.7)):a===2?(Et(c,xo([[0,0],[1.2,2.4],[2.5,2.6],[3,.2]],.3),e.stripes===2?d:h,0,.7,7),Et(c,new qi(.56,.16,10,22),u,0,1.4,8.6,0,Math.PI/2,0),Et(c,new Hi(.42,16),g,0,1.4,8.6)):(Et(c,xo([[0,0],[1.5,2.3],[2.4,2.3],[2.9,0]],.16),e.stripes===2?d:h,0,.9,7.2),Et(c,new Xt(2,.08,.6),h,0,.55,7.4)),e.skids){const A=e.stripes===1?d:g;for(const O of[-1,1])Et(c,new _e(.08,.08,4.4,8),A,O*1.15,-1.45,-.3,Math.PI/2,0,0),Et(c,new _e(.06,.06,1.3,8),g,O*.98,-.9,-1.5,0,0,O*.32),Et(c,new _e(.06,.06,1.3,8),g,O*.98,-.9,.9,0,0,O*.32)}else{const A=Math.max(.85,s);Nr(l,[{x:0,y:-.9*s,z:-2.3*n,len:.85,r:.3*A,w:.2*A,fold:0},{x:-1.2*s,y:-.85*s,z:.6*n,len:.85,r:.36*A,w:.24*A,fold:0}]).update(1,0)}const m=7*o;Et(l,new _e(.16*s,.22*s,.85*n,10),u,0,1.62*s,.1*n);const p=new ye;p.position.set(0,2.05*s,.1*n);const _=new Zt({color:e.stripes===3?e.accent:1777186,metalness:.3,roughness:.65});for(let A=0;A<r;A++){const O=new ye;O.rotation.y=A*Math.PI*2/r,Et(O,Hy(m,.42*o,.07),_,0,0,0),Et(O,new Xt(.44*o,.09,.5),g,0,0,m+.1),p.add(O)}Et(p,new _e(.34,.34,.26,12),u,0,0,0),l.add(p);const S=new Qt(new Hi(m+.2,40),new ge({color:11450820,transparent:!0,opacity:0,depthWrite:!1,side:Ne}));S.rotation.x=-Math.PI/2,S.position.set(0,2.1*s,.1*n),l.add(S);const x=[],D=(A,O,C)=>{const z=new ye;z.position.set(A,O,C),Et(z,new Xt(.06,2.1,.2),_,0,0,0),Et(z,new Xt(.06,.2,2.1),_,0,0,0),Et(z,new _e(.14,.14,.3,10),g,0,0,0,0,0,Math.PI/2),l.add(z),x.push(z)};a===0?D(.3*s,1.75*s,7.5*n):a===1?D(.36*s,3.2*s,8.9*n):a===3&&(D(.42*s,1.9*s,7.5*n),D(-.42*s,1.9*s,7.5*n));const b=new Le(.11,8,6),T=Et(l,b,new ge({color:16724036}),-2.9*s,-.05*s,-.3*n),w=Et(l,b,new ge({color:3014538}),2.9*s,-.05*s,-.3*n),M=Et(l,b,new ge({color:16777215}),0,2.35*s,6.9*n);T.renderOrder=w.renderOrder=M.renderOrder=9;const y=S.material;return{group:l,update(A,O,C){const z=9+34*ut(C.throttle,0,1);p.rotation.y+=A*z;for(const H of x)H.rotation.x+=A*z*1.7;y.opacity=.09+.05*ut(C.throttle,0,1),S.visible=C.throttle>.12;const F=(O*.9+.15)%1,U=F<.06||F>.14&&F<.2;M.material.color.setScalar(U?5:.35),T.material.color.setRGB(2.4,.14,.2),w.material.color.setRGB(.14,2.4,.6)}}}function cu(i){const t=en[i]??en.fighter,e=t.look;return t.kind==="heli"?Vy(e):t.kind==="b2"?Gy(e):t.kind==="airliner"?ky(e):Yf(e)}const hu=950,Wy=1.7,Xy=14,$y=15,qy=.028,Yy=.32,uu=1;function Ky(i,t,e,n,s,o,r,a,l,c){const h=n-i,u=s-t,d=o-e,f=r-i,g=a-t,v=l-e,m=h*h+u*u+d*d;let p=m>1e-9?(f*h+g*u+v*d)/m:0;p<0?p=0:p>1&&(p=1);const _=i+h*p-r,S=t+u*p-a,x=e+d*p-l;return _*_+S*S+x*x<=c*c}function Zy(i,t,e,n,s,o,r,a,l,c,h){const u=n-i,d=s-t,f=o-e,g=r*r+a*a+l*l-c*c,v=2*(u*r+d*a+f*l),m=u*u+d*d+f*f;let p=-1;if(Math.abs(g)<1e-6)Math.abs(v)>1e-9&&(p=-m/v);else{const _=v*v-4*g*m;if(_>=0){const S=Math.sqrt(_),x=(-v-S)/(2*g),D=(-v+S)/(2*g);x>0&&D>0?p=Math.min(x,D):x>0?p=x:D>0&&(p=D)}}(p<0||p>8)&&(p=0),h.x=n+r*p,h.y=s+a*p,h.z=o+l*p}const fu=4,Ta=10,du=10,Aa=140,pu=8,mu=175,jy=.45,Jy=2800,gu=new sn,vu=new sn,xu=new sn,_u=new sn,we=new I,ze=new I,Mn=new I,hr={x:0,y:0,z:0},Qy=new I(1,0,0),tM=new I(0,1,0),eM=new I(0,0,1);class nM{constructor(t,e,n){this.world=e,this.cb=n,this.group.name="battle",t.add(this.group);const s=new Xt(.16,.16,12),o=new ge({color:16765562,transparent:!0,opacity:.95,blending:bn,depthWrite:!1});for(let l=0;l<Aa;l++){const c=new Qt(s,o);c.visible=!1,c.frustumCulled=!1,this.group.add(c),this.tracers.push({active:!1,mesh:c,px:0,py:0,pz:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0})}const r=new _e(.34,.2,2.6,10);r.rotateX(Math.PI/2);const a=new Zt({color:3883576,roughness:.55,metalness:.45});for(let l=0;l<pu;l++){const c=new Qt(r,a);c.visible=!1,c.frustumCulled=!1,this.group.add(c),this.bombs.push({active:!1,mesh:c,pos:new I,vel:new I,age:0})}for(let l=0;l<fu;l++){const c=Yf(4010040,16722746);c.group.visible=!1,c.group.name=`enemy-${l}`,this.group.add(c.group),this.enemies.push({visual:c,pos:new I,vel:new I,fwd:new I(0,0,-1),yaw:0,pitch:0,roll:0,speed:170,hp:Ta,alive:!1,respawn:.4+l*.9,phase:l/fu*Math.PI*2,anchorR:900+l*170,anchorH:-40+l%2*150,seed:l*7.13+2.2})}}group=new ye;enemies=[];tracers=[];bombs=[];rnd=Wi(12648430);tracerIdx=0;bombIdx=0;time=0;kills=0;bombsLeft=du;bombsMax=du;rateMul=1;heatMul=1;coolMul=1;killsThisSortie=0;heat=0;overheated=!1;shotAcc=0;bombCd=0;firing=!1;markerList=[];get bombsRemaining(){return this.bombsLeft}setLoadout(t){this.rateMul=ut(t.gunRate,.2,4),this.heatMul=ut(t.gunHeat,.2,4),this.coolMul=ut(t.coolMul??1,.2,4),this.bombsMax=Math.max(0,Math.round(t.bombsMax)),this.bombsLeft=Math.min(this.bombsLeft,this.bombsMax)}restockFor(t,e){(this.bombsMax!==t||this.coolMul!==e)&&(this.bombsLeft=this.bombsMax)}get canFireGuns(){return this.rateMul>.2&&this.heatMul>.2&&this.armed}armed=!0;restock(){this.bombsLeft=this.bombsMax,this.killsThisSortie=0}get sortieKills(){return this.killsThisSortie}dropBomb(t){if(this.bombsLeft<=0||this.bombCd>0)return!1;const e=this.bombs[this.bombIdx];return this.bombIdx=(this.bombIdx+1)%pu,this.bombCd=jy,this.bombsLeft--,e.pos.copy(t.pos).addScaledVector(t.up,-1.8).addScaledVector(t.fwd,1.5),e.vel.copy(t.vel).addScaledVector(t.fwd,12).addScaledVector(t.up,-3),e.age=0,e.active=!0,e.mesh.visible=!0,e.mesh.position.copy(e.pos),this.cb.bombDrop(),!0}spawnTracer(t,e,n,s,o,r){for(let a=0;a<Aa;a++){const l=this.tracers[this.tracerIdx];if(this.tracerIdx=(this.tracerIdx+1)%Aa,!l.active){l.active=!0,l.px=l.x=t,l.py=l.y=e,l.pz=l.z=n,l.vx=s,l.vy=o,l.vz=r,l.life=Wy,l.mesh.visible=!0,l.mesh.position.set(t,e,n),l.mesh.lookAt(t+s,e+o,n+r);return}}}spawnEnemy(t,e){const n=this.rnd()*Math.PI*2,s=1200+this.rnd()*800,o=e.pos.x+Math.cos(n)*s,r=e.pos.z+Math.sin(n)*s,a=Math.max(this.world.surface(o,r)+260,e.pos.y+(this.rnd()-.4)*320);t.pos.set(o,a,r),we.copy(e.pos).sub(t.pos).setY(0).normalize(),t.vel.copy(we).multiplyScalar(t.speed),t.fwd.copy(we),t.yaw=Math.atan2(we.x,-we.z),t.pitch=0,t.roll=0,t.hp=Ta,t.alive=!0,t.anchorR=800+this.rnd()*700,t.anchorH=(this.rnd()-.3)*260,t.visual.group.visible=!0,t.visual.group.position.copy(t.pos)}killEnemy(t,e){t.alive&&(t.alive=!1,t.visual.group.visible=!1,t.respawn=5+this.rnd()*4,this.cb.explosion(t.pos.x,t.pos.y,t.pos.z,.62),e&&(this.kills++,this.killsThisSortie++,this.cb.enemyKilled()))}explodeBomb(t,e,n){this.cb.explosion(t,e,n,1);for(const s of this.enemies){if(!s.alive)continue;s.pos.distanceToSquared(we.set(t,e,n))<mu*mu&&this.killEnemy(s,!0)}}update(t,e,n,s,o){if(this.time+=t,this.bombCd=Math.max(0,this.bombCd-t),this.firing=n&&s&&this.armed,this.firing&&!this.overheated){for(this.shotAcc+=t*Xy*this.rateMul;this.shotAcc>=1&&!this.overheated;)this.shotAcc-=1,this.firePlayerRound(e),this.heat+=qy*this.heatMul,this.heat>=uu&&(this.heat=uu,this.overheated=!0);this.overheated&&(this.shotAcc=0)}else this.shotAcc=0,this.heat=Math.max(0,this.heat-Yy*this.coolMul*t),this.overheated&&this.heat<.35&&(this.overheated=!1);for(const r of this.enemies){if(!r.alive){s&&(r.respawn-=t,r.respawn<=0&&this.spawnEnemy(r,e));continue}const a=r.pos.distanceTo(e.pos),l=s&&a<Jy;let c,h,u;if(l){const p=ut(a/Math.max(r.speed,80),0,4.5)*.62;c=e.pos.x+e.vel.x*p+Math.cos(r.phase)*110,h=e.pos.y+e.vel.y*p+Math.sin(r.phase*1.7)*60,u=e.pos.z+e.vel.z*p+Math.sin(r.phase)*110}else{const p=r.phase+this.time*.21;c=e.pos.x+Math.cos(p)*r.anchorR,u=e.pos.z+Math.sin(p)*r.anchorR,h=e.pos.y+r.anchorH+Math.sin(this.time*.4+r.seed)*70}h=Math.max(h,this.world.surface(c,u)+190),we.set(c-r.pos.x,h-r.pos.y,u-r.pos.z);const d=we.length();d>.001&&we.multiplyScalar(1/d);const f=l?ut(e.vel.length()*.98+25,175,420):160;r.speed+=(f-r.speed)*Math.min(1,t*.9),ze.set(r.fwd.x,0,r.fwd.z),ze.lengthSq()<1e-6&&ze.set(0,0,-1),ze.normalize(),Mn.set(we.x,0,we.z),Mn.lengthSq()<1e-6&&Mn.copy(ze),Mn.normalize();const g=ze.z*Mn.x-ze.x*Mn.z,v=Math.asin(ut(g,-1,1));r.roll+=(ut(v*1.7,-1.15,1.15)-r.roll)*Math.min(1,t*2.4),ze.copy(r.fwd).lerp(we,1-Math.exp(-t*(l?1.35:.85))),ze.lengthSq()<1e-6&&ze.copy(we),ze.normalize();const m=this.world.surface(r.pos.x,r.pos.z)+150;r.pos.y<m&&ze.y<.12&&(ze.y=.12,ze.normalize()),r.fwd.copy(ze),r.pos.addScaledVector(r.fwd,r.speed*t),r.vel.copy(r.fwd).multiplyScalar(r.speed),r.yaw=Math.atan2(r.fwd.x,-r.fwd.z),r.pitch=Math.asin(ut(r.fwd.y,-1,1)),r.visual.group.position.copy(r.pos)}for(const r of this.tracers){if(!r.active)continue;r.px=r.x,r.py=r.y,r.pz=r.z,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.life-=t;let a=r.life<=0||r.y<this.world.surface(r.x,r.z);if(!a){for(const c of this.enemies)if(c.alive&&Ky(r.px,r.py,r.pz,r.x,r.y,r.z,c.pos.x,c.pos.y,c.pos.z,$y)){c.hp-=1,a=!0,c.hp<=0&&this.killEnemy(c,!0);break}}if(a){r.active=!1,r.mesh.visible=!1;continue}const l=1/Math.max(.001,Math.hypot(r.vx,r.vy,r.vz));r.mesh.position.set(r.x-r.vx*l*4.5,r.y-r.vy*l*4.5,r.z-r.vz*l*4.5)}for(const r of this.bombs){if(!r.active)continue;r.age+=t,r.vel.y-=9.81*t,r.vel.multiplyScalar(1-.035*t),r.pos.addScaledVector(r.vel,t),r.mesh.position.copy(r.pos),r.mesh.lookAt(r.pos.x+r.vel.x,r.pos.y+r.vel.y,r.pos.z+r.vel.z);let a=r.age>16;if(!a&&r.pos.y<=this.world.surface(r.pos.x,r.pos.z)+.6&&(a=!0),!a&&this.world.blocksPoint(r.pos.x,r.pos.y,r.pos.z)&&(a=!0),!a){for(const l of this.enemies)if(l.alive&&l.pos.distanceToSquared(r.pos)<28*28){a=!0;break}}a&&(r.active=!1,r.mesh.visible=!1,this.explodeBomb(r.pos.x,r.pos.y,r.pos.z))}this.markerList.length=0;for(const r of this.enemies){if(!r.alive)continue;we.copy(r.pos).project(o),ze.copy(r.pos).sub(o.position),o.getWorldDirection(Mn);const a=ze.dot(Mn)>0;this.markerList.push({nx:we.x,ny:we.y,front:a,onScreen:a&&Math.abs(we.x)<1.08&&Math.abs(we.y)<1.08,dist:r.pos.distanceTo(e.pos),hp:ut(r.hp/Ta,0,1)})}return{kills:this.kills,bombs:this.bombsLeft,gunHeat:this.heat,firing:this.firing&&!this.overheated,overheated:this.overheated,markers:this.markerList}}firePlayerRound(t){let e=null,n=.35;for(const r of this.enemies){if(!r.alive)continue;we.copy(r.pos).sub(t.pos);const a=we.length();if(a>2800||a<1)continue;we.multiplyScalar(1/a);const l=we.dot(t.fwd);l>n&&(n=l,e=r)}e?(Zy(t.pos.x,t.pos.y,t.pos.z,e.pos.x,e.pos.y,e.pos.z,e.vel.x,e.vel.y,e.vel.z,hu,hr),we.set(hr.x-t.pos.x,hr.y-t.pos.y,hr.z-t.pos.z).normalize()):we.copy(t.fwd);const s=this.rnd()<.5?-1:1,o=.0035;we.x+=(this.rnd()-.5)*o*2,we.y+=(this.rnd()-.5)*o*2,we.z+=(this.rnd()-.5)*o*2,we.normalize(),ze.copy(t.pos).addScaledVector(t.fwd,7.5).addScaledVector(t.right,s*2.1).addScaledVector(t.up,-.35),Mn.copy(we).multiplyScalar(hu).add(t.vel),this.spawnTracer(ze.x,ze.y,ze.z,Mn.x,Mn.y,Mn.z),this.cb.gunShot()}updateVisuals(t,e){for(const n of this.enemies)n.alive&&(gu.setFromAxisAngle(tM,-n.yaw),vu.setFromAxisAngle(Qy,n.pitch),xu.setFromAxisAngle(eM,n.roll),_u.copy(gu).multiply(vu).multiply(xu),n.visual.group.quaternion.copy(_u),n.visual.update(t,e+n.seed,{vaporOpacity:0,coneAngle:.6,shockBurst:0,afterburner:.55,throttle:.92,speed:n.speed,stalled:!1}))}get aliveCount(){let t=0;for(const e of this.enemies)e.alive&&t++;return t}}const yu=[{id:"airframes",label:"AIRFRAMES",icon:"✈"},{id:"upgrades",label:"UPGRADES",icon:"⬆"},{id:"stock",label:"ARMORY",icon:"✦"},{id:"inventory",label:"INVENTORY",icon:"▤"},{id:"airports",label:"AIRPORTS",icon:"◎"},{id:"data",label:"GAME DATA",icon:"⤓"}],Mu={engine:{name:"Engine",desc:"+8% thrust per level"},handling:{name:"Fly-by-wire",desc:"+9% control authority per level"},guns:{name:"Cannon feed",desc:"+12% rate of fire · −12% heat per level"},burner:{name:"Afterburner",desc:"+10% reheat thrust per level"}};function Ln(i){const t=Math.max(0,Math.round(i)),e=String(t);let n="";for(let s=0;s<e.length;s++)s>0&&(e.length-s)%3===0&&(n+=","),n+=e[s];return`$${n}`}function iM(i,t){const e=Math.hypot(i,t)/1e3;return e>=100?`${Math.round(e)} km`:`${e.toFixed(1)} km`}class sM{constructor(t){this.hooks=t;for(const n of this.hosts)n.root?.addEventListener("click",s=>{const o=s.target,r=o?.closest("button[data-act]");if(!r||r.disabled){n.overlay&&o===n.root&&this.hooks.onClose();return}s.stopPropagation();const a=r.dataset.act,l=r.dataset.id??"";if(a==="tab"){const c=l;yu.some(h=>h.id===c)&&c!==this.tab&&(this.tab=c,this.lastState&&this.render(this.lastState))}else if(a==="family"){const c=l;yr.includes(c)&&c!==this.family&&(this.family=c,this.lastState&&this.render(this.lastState))}else if(a==="buy")this.hooks.onBuyPlane(l);else if(a==="select")this.hooks.onSelectPlane(l);else if(a==="upg")this.hooks.onBuyUpgrade(l);else if(a==="item")this.hooks.onBuyItem(l);else if(a==="flyto")this.hooks.onFlyTo(l);else if(a==="save")this.hooks.onDownloadSave();else if(a==="game")this.hooks.onDownloadGame?.();else if(a==="shot")this.hooks.onScreenshot();else if(a==="restore"){const c=document.getElementById("hangar-file");c&&(c.value="",c.click())}else a==="close"&&this.hooks.onClose()});const e=document.getElementById("hangar-file");e?.addEventListener("change",()=>{const n=e.files&&e.files[0];n&&this.hooks.onRestore(n)})}root=document.getElementById("hangar");hosts=[{root:document.getElementById("hangar"),body:document.getElementById("hangar-body"),cash:document.getElementById("hangar-cash"),overlay:!0},{root:document.getElementById("menu-shop"),body:document.getElementById("menu-shop-body"),cash:document.getElementById("menu-shop-cash"),overlay:!1}];openFlag=!1;tab="airframes";family="fighter";lastState=null;get isOpen(){return this.openFlag}open(t){this.openFlag=!0,this.root&&(this.root.classList.add("on"),this.root.setAttribute("aria-hidden","false")),this.render(t)}close(){this.openFlag=!1,this.root&&(this.root.classList.remove("on"),this.root.setAttribute("aria-hidden","true"))}planeAction(t,e){const n=en[e];return t.selected===e?'<span class="plane-status">IN THE AIR</span>':t.owned[e]?`<button class="btn primary" type="button" data-act="select" data-id="${e}">FLY THIS</button>`:Ml(t,e)?`<button class="btn primary buy" type="button" data-act="buy" data-id="${e}">BUY · ${Ln(n.price)}</button>`:`<button class="btn" type="button" disabled>NEED ${Ln(n.price-t.cash)} MORE</button>`}familyBar(t){return`<div class="family-bar" role="tablist" aria-label="Airframe family">${yr.map(e=>{const n=cr(e),s=n.filter(o=>t.owned[o]).length;return`<button class="family-tab${e===this.family?" on":""}" type="button" role="tab" aria-selected="${e===this.family}" data-act="family" data-id="${e}"><b>${ba[e]}</b><small>${s}/${n.length}</small></button>`}).join("")}</div>`}planeCard(t,e){const n=en[e],s=t.owned[e],o=t.selected===e,r=o?'<span class="plane-tag on">FLYING</span>':s?'<span class="plane-tag">OWNED</span>':`<span class="plane-tag price">${Ln(n.price)}</span>`,a=(c,h)=>`<div class="stat"><span>${c}</span><i><b style="width:${Math.max(4,Math.min(100,Math.round(h)))}%"></b></i></div>`,l=n.rotor>0;return`
      <article class="plane-card${o?" selected":""}${s?" owned":""}${!s&&!Ml(t,e)?" cant":""}" data-plane="${e}">
        <div class="plane-emblem" data-kind="${n.kind}" aria-hidden="true"><i></i></div>
        <div class="plane-top"><span class="plane-role">${n.role}</span>${r}</div>
        <h3>${n.name}</h3>
        <p class="plane-blurb">${n.blurb}</p>
        <div class="plane-stats">
          ${a(l?"ROTOR":"THRUST",n.thrust*100)}
          ${a("AGILITY",n.agility*100)}
          ${a(l?"CANNON":"BOMBS",l?70:n.bombsMax/20*100)}
        </div>
        <div class="plane-actions">${this.planeAction(t,e)}</div>
      </article>`}upgradeRow(t,e){const n=Mu[e],s=t.upgrades[e],o=s>=ki,r=Ay(s),a=$f(t,e),l=[0,1,2].map(h=>`<i class="${h<s?"on":""}"></i>`).join(""),c=o?'<span class="plane-status">MAX</span>':`<button class="btn${a?" primary":""}" type="button" data-act="upg" data-id="${e}"${a?"":" disabled"}>${Ln(r)}</button>`;return`
      <div class="upg-row">
        <div class="upg-info"><b>${n.name}</b><span>${n.desc}</span></div>
        <div class="pips" aria-label="level ${s} of ${ki}">${l}</div>
        <div class="upg-action">${c}</div>
      </div>`}itemCard(t,e){const n=Ao[e],s=t.items[e],o=s>=vi,r=qf(t,e),a=Array.from({length:vi},(c,h)=>`<i class="${h<s?"on":""}"></i>`).join(""),l=o?'<span class="plane-status">STOCKED</span>':`<button class="btn${r?" primary":""}" type="button" data-act="item" data-id="${e}"${r?"":" disabled"}>${Ln(n.price)}</button>`;return`
      <article class="item-card${s>0?" owned":""}" data-item="${e}">
        <div class="item-top"><b>${n.name}</b><span class="item-have">×${s}</span></div>
        <p class="item-blurb">${n.blurb}</p>
        <div class="item-foot">
          <div class="pips" aria-label="stock ${s} of ${vi}">${a}</div>
          <span class="item-effect">${n.effect}</span>
        </div>
        <div class="plane-actions">${l}</div>
      </article>`}inventoryHtml(t){const e=_s.filter(r=>t.owned[r]).map(r=>`<span class="inv-chip${t.selected===r?" on":""}"><b>${en[r].name}</b>${t.selected===r?" · flying":""}</span>`).join(""),n=yr.map(r=>{const a=cr(r).filter(l=>!t.owned[l]).length;return a>0?`<span class="inv-chip locked"><b>${ba[r]}</b> · ${a} more in the airframes tab</span>`:""}).join(""),s=lo.map(r=>`<span class="inv-chip${t.upgrades[r]>0?" on":""}"><b>${Mu[r].name}</b> Lv ${t.upgrades[r]}/${ki}</span>`).join(""),o=ms.map(r=>`<span class="inv-chip${t.items[r]>0?" on":""}"><b>${Ao[r].name}</b> ×${t.items[r]}</span>`).join("");return`
      <div class="inv-group"><h4>Airframes</h4><div class="inv-chips">${e}${n}</div></div>
      <div class="inv-group"><h4>Upgrades</h4><div class="inv-chips">${s}</div></div>
      <div class="inv-group"><h4>Consumables</h4><div class="inv-chips">${o}</div></div>`}airportRows(t){return Un.map(e=>{const n=t?.airportId===e.id,s=t?iM(e.x-t.x,e.z-t.z):"—",o=n?'<span class="plane-status">YOU ARE HERE</span>':`<button class="btn primary" type="button" data-act="flyto" data-id="${e.id}">FLY HERE</button>`;return`
        <div class="airport-row${n?" here":""}">
          <div class="airport-info"><b>${e.name}</b><span>Runway ${e.length} m · elev ${Math.round(e.elevation)} m</span></div>
          <span class="airport-dist">${s}</span>
          <div class="upg-action">${o}</div>
        </div>`}).join("")}tabBar(t){const n={airframes:`${_s.filter(s=>t.owned[s]).length}/${_s.length}`,upgrades:`${lo.reduce((s,o)=>s+t.upgrades[o],0)}/${lo.length*ki}`,stock:`${ms.reduce((s,o)=>s+t.items[o],0)}/${ms.length*vi}`,inventory:"OWNED",airports:`${Un.length}`,data:"SAVE · EXPORT"};return`<nav class="hangar-tabs" role="tablist">${yu.map(s=>`<button class="htab${s.id===this.tab?" on":""}" type="button" role="tab" aria-selected="${s.id===this.tab}" data-act="tab" data-id="${s.id}"><i aria-hidden="true">${s.icon}</i><span>${s.label}</span><small>${n[s.id]}</small></button>`).join("")}</nav>`}panel(t,e){return`<section class="hpanel${t===this.tab?" on":""}" data-panel="${t}" role="tabpanel">${e}</section>`}render(t){this.lastState=t;let e=null;try{e=this.hooks.context?this.hooks.context():null}catch{e=null}const n=en[t.selected],s=`
      ${this.tabBar(t)}
      <div class="hangar-current">
        <span class="cur-label">SELECTED</span>
        <b>${n.name}</b>
        <span class="cur-role">${n.role}</span>
        <span class="cur-cash">BANK ${Ln(t.cash)}</span>
      </div>
      ${this.panel("airframes",`${this.familyBar(t)}
         <h3 class="hangar-sub">${ba[this.family]} <small>${cr(this.family).length} different airframes · every one looks and flies differently · swapping happens in place</small></h3>
         <div class="hangar-planes">${cr(this.family).map(o=>this.planeCard(t,o)).join("")}</div>`)}
      ${this.panel("upgrades",`<h3 class="hangar-sub">Upgrades <small>fit to every airframe · 3 levels each</small></h3>
         <div class="upg-list">${lo.map(o=>this.upgradeRow(t,o)).join("")}</div>`)}
      ${this.panel("stock",`<h3 class="hangar-sub">Consumables <small>one sortie each · max ${vi} stocked</small></h3>
         <div class="item-grid">${ms.map(o=>this.itemCard(t,o)).join("")}</div>`)}
      ${this.panel("inventory",`<h3 class="hangar-sub">Inventory <small>everything you own and what is still locked</small></h3><div class="inv-wrap">${this.inventoryHtml(t)}</div>`)}
      ${this.panel("airports",`<h3 class="hangar-sub">Airports <small>jump straight to any airfield</small></h3><div class="airport-list">${this.airportRows(e)}</div>`)}
      ${this.panel("data",`<h3 class="hangar-sub">Save &amp; screenshots <small>progress file and PNG captures</small></h3>
         <div class="data-row">
           <button class="btn" type="button" data-act="save">DOWNLOAD SAVE</button>
           <button class="btn" type="button" data-act="shot">SCREENSHOT PNG</button>
           <button class="btn" type="button" data-act="restore">RESTORE SAVE</button>
         </div>
         <h3 class="hangar-sub">Download the game <small>one self-contained HTML file — double-click to play offline</small></h3>
         <div class="data-row game-row">
           <button class="btn primary buy" type="button" data-act="game">DOWNLOAD GAME</button>
           <span class="data-note">Bundles the engine, styles and this build into <b>machline-game.html</b>.</span>
         </div>`)}`;for(const o of this.hosts)o.cash&&(o.cash.textContent=Ln(t.cash)),o.body&&(o.body.innerHTML=s)}}const Di='"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace',eo='"Inter", "Avenir Next", "Segoe UI", system-ui, sans-serif';function ve(i){const t=document.getElementById(i);if(!t)throw new Error(`Machline HUD: missing #${i}`);return t}const Su={0:"N",90:"E",180:"S",270:"W"};function Sl(i){let t=i%360;return t<0&&(t+=360),t}function oM(i){const t=Sl(i);return Su[t]!==void 0?Su[t]:String(Math.round(t/10)).padStart(2,"0")}class rM{hud=ve("hud");canvas=ve("hud-canvas");ctx;region=ve("h-region");regionSub=ve("h-region-sub");chipRegion=ve("chip-region");mode=ve("h-mode");mach=ve("h-mach");alt=ve("h-alt");g=ve("h-g");speed=ve("h-speed");thr=ve("h-thr");ab=ve("h-ab");fAb=ve("f-ab");fVapor=ve("f-vapor");fBrake=ve("f-brake");timeEl=ve("h-time");gun=ve("h-gun");gunBar=this.gun.parentElement;bombsEl=ve("h-bombs");killsEl=ve("h-kills");letterbox=ve("letterbox");caption=ve("cine-caption");markers=[];fStall=ve("f-stall");fBoom=ve("f-boom");fGear=ve("f-gear");fSpace=ve("f-space");boomText=ve("boom-text");zenHint=ve("zen-hint");flash=ve("flash");speedlines=ve("speedlines");cashEl=ve("h-cash");planeEl=ve("h-plane");toastEl=ve("toast");waypoint=null;now=0;toastTimer=0;cache={};boomUntil=-1;w=1;h=1;zen=!1;constructor(){const t=this.canvas.getContext("2d");if(!t)throw new Error("Machline HUD: 2D canvas context unavailable");this.ctx=t}resize(t,e,n){this.w=Math.max(1,t),this.h=Math.max(1,e),this.canvas.width=Math.max(1,Math.round(t*n)),this.canvas.height=Math.max(1,Math.round(e*n)),this.ctx.setTransform(n,0,0,n,0,0)}setText(t,e,n){this.cache[e]!==n&&(this.cache[e]=n,t.innerHTML=n)}setFlag(t,e){t.classList.contains("on")!==e&&t.classList.toggle("on",e)}setZen(t){this.zen=t,this.hud.classList.toggle("zen",t),this.canvas.style.opacity=t?"0":"1",this.zenHint.dataset.on!==String(t)&&(this.zenHint.dataset.on=String(t),this.zenHint.classList.toggle("show",t)),t&&(this.cache.zenOnAt=String(performance.now()))}get isZen(){return this.zen}clearBoom(){this.boomUntil=-1,this.boomText.classList.remove("show")}boom(){this.boomUntil=performance.now()+1500,this.boomText.classList.add("show"),this.flash.classList.add("on"),this.flash.offsetWidth,requestAnimationFrame(()=>this.flash.classList.remove("on"))}toast(t,e=3200){this.toastEl.textContent=t,this.toastEl.classList.add("show"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastTimer=0,this.toastEl.classList.remove("show")},e)}update(t,e,n,s){this.now=performance.now(),this.setText(this.cashEl,"cash",Ln(e.cash)),this.setText(this.planeEl,"plane",e.plane);const o=String(e.armed);this.cache.armed!==o&&(this.cache.armed=o,this.gunBar.classList.toggle("off",!e.armed)),this.setText(this.mach,"mach",e.mach.toFixed(2)),this.setText(this.alt,"alt",`${Math.max(0,Math.round(e.agl))}<small>m</small>`),this.setText(this.g,"g",`${ut(e.gForce,-9.9,15).toFixed(1)}<small>g</small>`),this.setText(this.speed,"speed",`${Math.round(e.speed*3.6)}<small>km/h</small>`);const r=Math.round(ut(e.throttle,0,1)*100),a=Math.round(ut(e.afterburner,0,1)*100);this.cache.thr!==String(r)&&(this.cache.thr=String(r),this.thr.style.width=`${r}%`),this.cache.ab!==String(a)&&(this.cache.ab=String(a),this.ab.style.width=`${a}%`);let l;e.crashed?l="RECOVERING":n.started?n.landed?l="LANDED · SPACE / W":n.rolling?l="LANDING ROLL":e.stalled?l="STALL":e.gapRoll?l="GAP ROLL":l="MANUAL":l="AUTO-CRUISE",this.setText(this.mode,"mode",l),this.setText(this.timeEl,"clock",e.clock);const c=Math.round(ut(e.gunHeat,0,1)*100);this.cache.gunW!==String(c)&&(this.cache.gunW=String(c),this.gun.style.width=`${c}%`),this.cache.gunHot!==String(e.gunHot)&&(this.cache.gunHot=String(e.gunHot),this.gunBar.classList.toggle("hot",e.gunHot)),this.setText(this.bombsEl,"bombs",String(Math.max(0,e.bombs))),this.cache.bombsZero!==String(e.bombs<=0)&&(this.cache.bombsZero=String(e.bombs<=0),this.bombsEl.classList.toggle("zero",e.bombs<=0)),this.setText(this.killsEl,"kills",String(e.kills));const h=!!n.cinematic;if(this.cache.cine!==String(h)&&(this.cache.cine=String(h),this.letterbox.classList.toggle("on",h)),n.caption&&this.setText(this.caption,"caption",n.caption),this.markers=n.markers??[],this.waypoint=n.waypoint??null,s){this.setText(this.region,"region",s.name);const v=s.blend?`${s.tagline} · ${s.blend}`:s.tagline;this.setText(this.regionSub,"regionSub",v),this.cache.regionColor!==s.color&&(this.cache.regionColor=s.color,this.chipRegion.style.borderColor=`${s.color}66`,this.chipRegion.style.boxShadow=`0 0 24px ${s.color}22`,this.region.style.color=s.color)}this.setFlag(this.fAb,e.afterburner>.25);const u=e.vaporOpacity>.07,d=u&&e.afterburner>.25&&e.mach<1;this.setText(this.fVapor,"vapor",d?"SHOCK COLLAR":"VAPOR CONE"),this.setFlag(this.fVapor,u),this.setFlag(this.fBrake,e.airbrake>.3),this.setFlag(this.fGear,n.started&&!e.gearDown&&!n.landed&&!n.rolling&&!e.crashed),this.setFlag(this.fStall,e.stalled),this.setFlag(this.fBoom,e.shockBurst>.55),this.setFlag(this.fSpace,(e.msl??0)>78e3),this.boomUntil>0&&performance.now()>this.boomUntil&&(this.boomUntil=-1,this.boomText.classList.remove("show"));const g=(ut((e.speed-250)/150,0,1)*.34+e.shockBurst*.2).toFixed(2);this.cache.lines!==g&&(this.cache.lines=g,this.speedlines.style.opacity=g),this.zen||this.draw(e)}draw(t){const e=this.ctx,n=this.w,s=this.h;if(e.clearRect(0,0,n,s),n<320||s<260)return;if(this.markers.length>0){e.save(),e.shadowColor="rgba(0,0,0,0.8)",e.shadowBlur=4;for(const b of this.markers){if(!b.onScreen)continue;const T=(b.nx*.5+.5)*n,w=(-b.ny*.5+.5)*s,M=ut(1400/Math.max(200,b.dist),9,26);e.strokeStyle="#ff6a58",e.lineWidth=1.6,e.beginPath(),e.moveTo(T-M*1.5,w),e.lineTo(T-M,w),e.lineTo(T-M,w-M*.6),e.moveTo(T+M*1.5,w),e.lineTo(T+M,w),e.lineTo(T+M,w-M*.6),e.moveTo(T-M,w+M*.3),e.lineTo(T-M,w+M*.6),e.lineTo(T-M*.6,w+M*.6),e.moveTo(T+M,w+M*.3),e.lineTo(T+M,w+M*.6),e.lineTo(T+M*.6,w+M*.6),e.stroke();const y=M*2.4;e.fillStyle="rgba(10, 14, 22, 0.65)",e.fillRect(T-y/2,w+M*.6+5,y,3),e.fillStyle=b.hp>.35?"#ff8a6a":"#ff3b4a",e.fillRect(T-y/2,w+M*.6+5,y*b.hp,3),e.fillStyle="rgba(255, 190, 170, 0.9)",e.font=`600 ${9.5*ut(Math.min(n,s)/820,.68,1.12)}px ${Di}`,e.textAlign="center",e.textBaseline="bottom",e.fillText(`${(b.dist/1e3).toFixed(2)} km`,T,w-M*.72)}e.restore()}const o=ut(Math.min(n,s)/820,.68,1.12),r=n*.5,a=s*.44,l="rgba(234,245,255,0.9)",c="rgba(165,195,225,0.55)",h="#5fe1ff",u="#ffb04a",d="#ff5d6c";e.lineCap="round",e.lineJoin="round",e.shadowColor="rgba(0, 6, 14, 0.75)",e.shadowBlur=5;const f=t.roll,g=t.pitch*180/Math.PI,v=Sl(t.yaw*180/Math.PI),m=ut(s/54,6.5,15);e.save(),e.beginPath(),e.rect(r-n*.32,a-s*.29,n*.64,s*.53),e.clip(),e.translate(r,a),e.rotate(-f),e.strokeStyle=l,e.fillStyle=l,e.lineWidth=1.6,e.font=`600 ${11*o}px ${Di}`,e.textBaseline="middle";const p=136*o,_=30*o,S=Math.floor(g/10)*10-30;for(let b=S;b<=S+60;b+=10){const T=(g-b)*m;if(!(b>90||b<-90)){if(e.save(),b===0)e.lineWidth=2.2,e.strokeStyle="rgba(234,245,255,0.95)",e.beginPath(),e.moveTo(-p*1.55,0),e.lineTo(-_*1.7,0),e.moveTo(_*1.7,0),e.lineTo(p*1.55,0),e.stroke();else{const w=b>0?1.5:1.4;e.lineWidth=w,e.strokeStyle=b>0?"rgba(234,245,255,0.86)":"rgba(210,228,246,0.7)",e.setLineDash(b>0?[]:[6*o,5*o]),e.beginPath(),e.moveTo(-p,T),e.lineTo(-_,T),e.moveTo(_,T),e.lineTo(p,T);const M=b>0?5*o:-5*o;e.moveTo(-p,T),e.lineTo(-p,T+M),e.moveTo(p,T),e.lineTo(p,T+M),e.stroke(),e.setLineDash([]);const y=b>0?`+${b}`:`${b}`;e.textAlign="right",e.fillText(y,-p-10*o,T),e.textAlign="left",e.fillText(y,p+10*o,T)}e.restore()}}const x=Math.min(s*.225,n*.19);e.strokeStyle=c,e.lineWidth=1.3,e.beginPath(),e.arc(0,0,x,-Math.PI/2-.82,-Math.PI/2+.82),e.stroke();for(const b of[-60,-45,-30,-20,-10,0,10,20,30,45,60]){const T=-Math.PI/2+b*Math.PI/180,w=b%30===0?9*o:5.5*o;e.strokeStyle=b===0?l:c,e.beginPath(),e.moveTo(Math.cos(T)*(x-w),Math.sin(T)*(x-w)),e.lineTo(Math.cos(T)*x,Math.sin(T)*x),e.stroke()}e.restore();const D=a-x;e.fillStyle=Math.abs(f)>.45?u:h,e.beginPath(),e.moveTo(r,D+3),e.lineTo(r-6*o,D-7*o),e.lineTo(r+6*o,D-7*o),e.closePath(),e.fill(),e.strokeStyle=t.stalled?d:t.firing?"#ffd27a":h,e.fillStyle=t.stalled?d:t.firing?"#ffd27a":h,e.lineWidth=2.1,e.beginPath(),e.moveTo(r-40*o,a),e.lineTo(r-16*o,a),e.lineTo(r-9*o,a+7*o),e.moveTo(r+40*o,a),e.lineTo(r+16*o,a),e.lineTo(r+9*o,a+7*o),e.stroke(),e.beginPath(),e.arc(r,a,2.1*o,0,Math.PI*2),e.fill();{const b=78*o,T=150*o,w=2.7*o,M=T/w;e.save(),e.beginPath(),e.rect(r-T-8,b-26*o,T*2+16,58*o),e.clip(),e.lineWidth=1.4,e.textAlign="center",e.textBaseline="middle";const y=Math.ceil((v-M)/5)*5;for(let A=y;A<=v+M;A+=5){const O=r+(A-v)*w,C=Sl(A),z=Math.round(C)%15===0;e.strokeStyle=z?l:c,e.beginPath(),e.moveTo(O,b),e.lineTo(O,b-(z?9:5)*o),e.stroke(),Math.round(C)%15===0&&(e.fillStyle=Math.round(C)%30===0?l:c,e.font=`${Math.round(C)%30===0?650:500} ${10.5*o}px ${eo}`,e.fillText(oM(C),O,b-19*o))}e.restore(),e.strokeStyle=c,e.lineWidth=1.2,e.beginPath(),e.moveTo(r-T,b+3),e.lineTo(r+T,b+3),e.stroke(),e.fillStyle=h,e.beginPath(),e.moveTo(r,b+1),e.lineTo(r-5.5*o,b-8*o),e.lineTo(r+5.5*o,b-8*o),e.closePath(),e.fill(),e.fillStyle=l,e.font=`650 ${13.5*o}px ${Di}`,e.textAlign="center",e.fillText(`${String(Math.round(v)%360).padStart(3,"0")}°`,r,b+17*o)}{const b=n-92*o,T=a,w=52*o,M=2.2,y=140*Math.PI/180,A=262*Math.PI/180,O=F=>y+ut(F/M,0,1.04)*A;e.fillStyle="rgba(7, 11, 19, 0.5)",e.strokeStyle="rgba(140, 185, 255, 0.22)",e.lineWidth=1.2,e.beginPath(),e.arc(b,T,w+15*o,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(165,195,225,0.28)",e.lineWidth=4*o,e.beginPath(),e.arc(b,T,w,y,y+A),e.stroke(),e.strokeStyle="rgba(255, 176, 74, 0.55)",e.beginPath(),e.arc(b,T,w,O(1),y+A),e.stroke();const C=ut(t.mach/M,0,1);e.strokeStyle=t.mach>=1?u:h,e.lineWidth=4.2*o,e.beginPath(),e.arc(b,T,w,y,y+C*A),e.stroke(),e.textAlign="center",e.textBaseline="middle";for(let F=0;F<=M+.001;F+=.2){const U=O(F),H=Math.abs(F-Math.round(F))<.01&&Math.abs(F*10-Math.round(F*10))<.01&&Math.round(F*10)%5===0,N=H?7*o:3.5*o;e.strokeStyle=Math.abs(F-1)<.01?u:H?l:c,e.lineWidth=Math.abs(F-1)<.01?2.2:1.3,e.beginPath(),e.moveTo(b+Math.cos(U)*w,T+Math.sin(U)*w),e.lineTo(b+Math.cos(U)*(w+N),T+Math.sin(U)*(w+N)),e.stroke(),H&&(e.fillStyle=Math.abs(F-1)<.01?u:c,e.font=`600 ${9.5*o}px ${eo}`,e.fillText(F.toFixed(1),b+Math.cos(U)*(w+16*o),T+Math.sin(U)*(w+16*o)))}const z=O(t.mach);e.strokeStyle=t.mach>=1?u:h,e.lineWidth=2.2,e.beginPath(),e.moveTo(b+Math.cos(z)*(w-12*o),T+Math.sin(z)*(w-12*o)),e.lineTo(b+Math.cos(z)*(w+5*o),T+Math.sin(z)*(w+5*o)),e.stroke(),e.fillStyle=t.mach>=1?u:h,e.beginPath(),e.arc(b,T,3.4*o,0,Math.PI*2),e.fill(),e.fillStyle=l,e.font=`700 ${19*o}px ${Di}`,e.fillText(t.mach.toFixed(2),b,T+20*o),e.fillStyle=c,e.font=`700 ${8.5*o}px ${eo}`,e.fillText("M A C H",b,T+36*o)}{const b=92*o,T=a,w=92*o,M=.2*o,y=w/M,A=Math.max(0,t.agl);e.save(),e.beginPath(),e.rect(b-62*o,T-w-4,104*o,w*2+8),e.clip(),e.textAlign="right",e.textBaseline="middle";const O=y>600?100:50,C=Math.ceil((A-y)/O)*O;for(let N=C;N<=A+y;N+=O){if(N<0)continue;const X=T+(A-N)*M,et=N%(O*2)===0;e.strokeStyle=et?l:c,e.lineWidth=et?1.5:1.1,e.beginPath(),e.moveTo(b,X),e.lineTo(b-(et?12:7)*o,X),e.stroke(),et&&(e.fillStyle=c,e.font=`600 ${9.5*o}px ${Di}`,e.fillText(String(N),b-16*o,X))}e.restore(),e.strokeStyle="rgba(165,195,225,0.4)",e.lineWidth=1.3,e.beginPath(),e.moveTo(b,T-w),e.lineTo(b,T+w),e.stroke();const z=A<90;e.fillStyle="rgba(7, 11, 19, 0.72)",e.strokeStyle=z?d:h,e.lineWidth=1.5;const F=b+8*o,U=74*o,H=27*o;e.beginPath(),typeof e.roundRect=="function"?e.roundRect(F,T-H/2,U,H,6*o):e.rect(F,T-H/2,U,H),e.fill(),e.stroke(),e.fillStyle=z?d:l,e.font=`700 ${14*o}px ${Di}`,e.textAlign="center",e.textBaseline="middle",e.fillText(`${Math.round(A)}`,F+U/2,T+.5*o),e.fillStyle=c,e.font=`700 ${8.5*o}px ${eo}`,e.fillText("A G L",b+10*o,T-w-10*o)}this.drawWaypoint(e,n,s,o)}drawWaypoint(t,e,n,s){const o=this.waypoint;if(!o)return;const r="#5fe1ff",a=this.now*.001,l=e*.5,c=n*.47,h=a*.9%1,u=o.dist>=1e4?`${(o.dist/1e3).toFixed(0)} km`:`${(o.dist/1e3).toFixed(1)} km`,d=(g,v=700)=>`${v} ${g*s}px ${Di}`,f=g=>`750 ${g*s}px ${eo}`;if(t.save(),t.shadowColor="rgba(0, 8, 18, 0.85)",t.shadowBlur=6,t.lineCap="round",t.lineJoin="round",o.onScreen){const g=64*s,v=96*s,m=ut((o.nx*.5+.5)*e,g,e-g),p=ut((-o.ny*.5+.5)*n,v,n-v-44*s),_=12*s+h*20*s;t.strokeStyle=`rgba(95, 225, 255, ${(1-h)*.7})`,t.lineWidth=1.8,t.beginPath(),t.arc(m,p,_,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(95, 225, 255, 0.85)",t.lineWidth=1.4,t.beginPath(),t.arc(m,p,9*s,0,Math.PI*2),t.stroke();const S=5.2*s;t.fillStyle=r,t.beginPath(),t.moveTo(m,p-S),t.lineTo(m+S,p),t.lineTo(m,p+S),t.lineTo(m-S,p),t.closePath(),t.fill(),t.textBaseline="top";const x=p+22*s,D=(o.ny*.5+.5)*n>n-v-44*s-2,b=D?p-22*s:x;t.textBaseline=D?"bottom":"top",t.font=f(10.5),t.fillStyle="rgba(224, 246, 255, 0.95)";const T=`${o.label} · ${o.name.toUpperCase()}`,w=t.measureText(T).width;t.font=d(12,700);const M=t.measureText(u).width,y=w+M+8*s,A=ut(m-y/2,8,e-y-8);t.textAlign="left",t.fillStyle="rgba(224, 246, 255, 0.95)",t.font=f(10.5),t.fillText(T,A,b),t.fillStyle=r,t.font=d(12,700),t.fillText(u,A+w+8*s,b)}else{const g=e*.5-74*s,v=n*.5-118*s,m=Math.cos(o.angle),p=Math.sin(o.angle),_=l+m*g,S=c+p*v;t.save(),t.translate(_,S),t.rotate(o.angle),t.fillStyle="rgba(6, 14, 24, 0.55)",t.beginPath(),t.arc(0,0,19*s,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(95, 225, 255, 0.55)",t.lineWidth=1.4,t.beginPath(),t.arc(0,0,19*s,0,Math.PI*2),t.stroke(),t.fillStyle=r,t.beginPath(),t.moveTo(11*s,0),t.lineTo(-3*s,-8.5*s),t.lineTo(.5*s,0),t.lineTo(-3*s,8.5*s),t.closePath(),t.fill(),t.restore();const x=u;t.font=d(12,700),t.textAlign="center",t.textBaseline=(m>=0,"middle");const D=ut(_-m*42*s,34,e-34),b=ut(S-p*24*s,30,n-30);t.fillStyle="rgba(6, 14, 24, 0.6)";const T=t.measureText(x).width+14*s;t.beginPath(),t.rect(D-T/2,b-9*s,T,18*s),t.fill(),t.fillStyle=r,t.fillText(x,D,b+.5*s)}t.restore()}}const bu=.55;function us(i,t,e){const n=Math.floor(i.sampleRate*t),s=i.createBuffer(1,n,i.sampleRate),o=s.getChannelData(0);let r=e>>>0,a=0,l=0,c=0;for(let h=0;h<n;h++){r^=r<<13,r^=r>>>17,r^=r<<5;const u=(r>>>0)/4294967296*2-1;a=.99765*a+u*.099046,l=.963*l+u*.2965164,c=.57*c+u*1.0526913,o[h]=(a+l+c+u*.1848)*.22}return s}class aM{ctx=null;master;oscA;oscB;turbineFilter;turbineGain;coreGain;coreFilter;windFilter;windGain;stallGain;boomNoiseGain=null;enabled=!0;started=!1;get isStarted(){return this.started}get isEnabled(){return this.enabled}start(){if(this.started){this.ctx?.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e;try{e=new t}catch{return}this.ctx=e,this.started=!0,this.master=e.createGain(),this.master.gain.value=this.enabled?bu:0;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=5,n.attack.value=.008,n.release.value=.22,this.master.connect(n),n.connect(e.destination),this.oscA=e.createOscillator(),this.oscA.type="sawtooth",this.oscA.frequency.value=180,this.oscB=e.createOscillator(),this.oscB.type="triangle",this.oscB.frequency.value=273,this.turbineFilter=e.createBiquadFilter(),this.turbineFilter.type="lowpass",this.turbineFilter.frequency.value=900,this.turbineFilter.Q.value=2.2,this.turbineGain=e.createGain(),this.turbineGain.gain.value=0;const s=e.createGain();s.gain.value=.42;const o=e.createGain();o.gain.value=.3,this.oscA.connect(s).connect(this.turbineFilter),this.oscB.connect(o).connect(this.turbineFilter),this.turbineFilter.connect(this.turbineGain).connect(this.master),this.oscA.start(),this.oscB.start();const r=e.createBufferSource();r.buffer=us(e,3.2,5370206),r.loop=!0,this.coreFilter=e.createBiquadFilter(),this.coreFilter.type="lowpass",this.coreFilter.frequency.value=180,this.coreFilter.Q.value=.8,this.coreGain=e.createGain(),this.coreGain.gain.value=0,r.connect(this.coreFilter).connect(this.coreGain).connect(this.master),r.start();const a=e.createBufferSource();a.buffer=us(e,3.7,663312),a.loop=!0,this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=520,this.windFilter.Q.value=.55,this.windGain=e.createGain(),this.windGain.gain.value=0,a.connect(this.windFilter).connect(this.windGain).connect(this.master),a.start();const l=e.createBufferSource();l.buffer=us(e,2.3,358929),l.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=95,c.Q.value=1.4,this.stallGain=e.createGain(),this.stallGain.gain.value=0,l.connect(c).connect(this.stallGain).connect(this.master),l.start(),e.resume()}setEnabled(t){if(this.enabled=t,this.ctx&&this.master){const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t?bu:0,e,.05)}}toggle(){return this.setEnabled(!this.enabled),this.enabled}glide(t,e,n=.08){this.ctx&&t.setTargetAtTime(e,this.ctx.currentTime,n)}update(t,e){if(!this.ctx||!this.enabled)return;this.ctx.state==="suspended"&&this.ctx.resume();const n=e.afterburner,s=e.speed,o=s/320,r=1-Math.min(1,Math.max(0,e.agl)/9e3)*.45,a=150+s*.24+n*120;this.glide(this.oscA.frequency,a,.12),this.glide(this.oscB.frequency,a*1.515,.12),this.glide(this.turbineFilter.frequency,(700+n*1500+s*1.4)*r,.15),this.glide(this.turbineGain.gain,(.075+n*.075+e.throttle*.025)*r,.15),this.glide(this.coreFilter.frequency,130+n*420+o*90,.12),this.glide(this.coreGain.gain,.32+n*.5+e.throttle*.12,.12);const l=Math.min(1,s/440);this.glide(this.windFilter.frequency,260+l*l*2600+140,.15),this.glide(this.windGain.gain,l*l*.42+e.vaporOpacity*.16,.15),this.glide(this.stallGain.gain,e.stalled?.85:0,.06)}boom(){const t=this.ctx;if(!t||!this.enabled)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=us(t,1.1,45066);const s=t.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(2400,e),s.frequency.exponentialRampToValueAtTime(240,e+.5),s.Q.value=.5;const o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(1.5,e+.012),o.gain.exponentialRampToValueAtTime(.001,e+.95),n.connect(s).connect(o).connect(this.master),n.start(e),n.stop(e+1.2),this.boomNoiseGain=o,n.onended=()=>{this.boomNoiseGain===o&&(this.boomNoiseGain=null);try{o.disconnect()}catch{}};const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(110,e),r.frequency.exponentialRampToValueAtTime(34,e+.7);const a=t.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(.95,e+.02),a.gain.exponentialRampToValueAtTime(.001,e+.9),r.connect(a).connect(this.master),r.start(e),r.stop(e+1),r.onended=()=>{try{a.disconnect()}catch{}}}gun(){const t=this.ctx;if(!t||!this.enabled)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=us(t,.09,24593);const s=t.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1500,e),s.frequency.exponentialRampToValueAtTime(520,e+.07),s.Q.value=1.1;const o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.42,e+.004),o.gain.exponentialRampToValueAtTime(.001,e+.085),n.connect(s).connect(o).connect(this.master),n.start(e),n.stop(e+.1),n.onended=()=>{try{o.disconnect()}catch{}};const r=t.createOscillator();r.type="triangle",r.frequency.setValueAtTime(150,e),r.frequency.exponentialRampToValueAtTime(58,e+.06);const a=t.createGain();a.gain.setValueAtTime(.28,e),a.gain.exponentialRampToValueAtTime(.001,e+.07),r.connect(a).connect(this.master),r.start(e),r.stop(e+.08),r.onended=()=>{try{a.disconnect()}catch{}}}chirp(t=1){const e=this.ctx;if(!e||!this.enabled||t<=.02)return;const n=e.currentTime,s=2+(Math.random()<.5?1:0);for(let o=0;o<s;o++){const r=n+o*(.085+Math.random()*.04),a=e.createOscillator();a.type="sine";const l=2300+Math.random()*900;a.frequency.setValueAtTime(l,r),a.frequency.exponentialRampToValueAtTime(l*1.45,r+.035),a.frequency.exponentialRampToValueAtTime(l*.92,r+.085);const c=e.createGain(),h=Math.min(.12,.075*t);c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(h,r+.012),c.gain.exponentialRampToValueAtTime(1e-4,r+.09),a.connect(c).connect(this.master),a.start(r),a.stop(r+.1);const u=c;a.onended=()=>{try{u.disconnect()}catch{}}}}explosion(t=1,e=1){const n=this.ctx;if(!n||!this.enabled||e<=.01)return;const s=n.currentTime,o=.9+t*.7,r=n.createBufferSource();r.buffer=us(n,o+.2,59249+Math.floor(t*31));const a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800+t*600,s),a.frequency.exponentialRampToValueAtTime(90,s+o),a.Q.value=.7;const l=n.createGain(),c=Math.min(1.2,(.5+t*.55)*e);l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(c,s+.018),l.gain.exponentialRampToValueAtTime(.001,s+o),r.connect(a).connect(l).connect(this.master),r.start(s),r.stop(s+o+.1),r.onended=()=>{try{l.disconnect()}catch{}};const h=n.createOscillator();h.type="sine",h.frequency.setValueAtTime(86,s),h.frequency.exponentialRampToValueAtTime(28,s+.55);const u=n.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.exponentialRampToValueAtTime(.6*e*Math.min(1,t+.3),s+.02),u.gain.exponentialRampToValueAtTime(.001,s+.7),h.connect(u).connect(this.master),h.start(s),h.stop(s+.8),h.onended=()=>{try{u.disconnect()}catch{}}}}const wu=100,Eu=["Weightless","Sea of Clouds","Pine Smoke","Golden Hour Glide","Slow Drift","Velvet Sky","Glass Lake","Warm Static","Lullaby for Jets","Midnight Harbor","Paper Planes","Soft Horizon","Silver Contrails","Amber Dusk","Quiet Altitude","Floating Fields","Moonlit Runway","Gentle Ascent","Satin Breeze","Cloud Café","Blue Hour","Featherlight","Cinnamon Skies","Star Ladder","Soft Focus","Honey Light","Slow Motion Sunrise","Dew Point","Mist Over Alpine","Hushed Tundra","Satellites at Rest","Low Tide Dreams","Lantern Bay","Smoke Ring","Chamomile","Velvet Horizon","Afterglow","Driftwood","Paper Moon","Summer Rain","Slow Wave","Wan Light","Painted Dunes","Quiet Coastline","Soft Landing","Memory Foam","Cloudberry","Pillow Clouds","Breathing Room","Glasswing","Sunday Static","Marshmallow Sky","Slow Bloom","Northern Glow","Honeydew","Cumulus","Warm Water","Evening Tide","Cotton Haze","Cirrus Sleep","Milky Way Lounge","Lavender Altitude","Tangerine Dusk","Fog Light","Feather Bed","Soft Orbit","Sunset Delay","Willow Wind","Pale Blue Dot","Dreamliner","Slow Circle","Horizon Bath","Nimbus","Still Air","Overcast Glow","Bedroom Planet","Trampoline Clouds","Tape Hiss","Glacier Milk","Sunlit Snow","Slow Balloon","Apricot Skies","Moon Pool","Night Bus Home","Windows Down","Quiet Engine","Runway Lights","Final Approach","Lagoon","Cloud Atlas","Dream Current","Silk Wind","Zero-G Lullaby","Soft Rain on Glass","Blue Velvet","Starlit Drift","Home Frequency","Endless Summer","Aura","Goodnight, Sky"],lM=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"],cM=[2,0,5,7,9,10,4,3],hM=[9,4,11,2,7,0,6,5],uM=[0,2,4,5,7,9,11],fM=[0,2,3,5,7,8,10],dM=[0,2,4,7,9],pM=[0,3,5,7,10],mM=[[0,5,3,4],[0,4,5,3],[3,0,4,5],[0,3,5,4],[5,3,0,4],[0,1,3,4],[0,3,1,4],[0,5,1,4,3,2,3,4],[0,3,1,4,5,3,4,4],[5,3,0,4,1,4,3,4]],gM=[[0,5,2,6],[0,3,5,6],[0,6,5,3],[0,5,3,4],[5,6,0,0],[0,2,6,3],[0,5,2,3],[0,5,6,3,0,5,2,6],[0,3,0,6,5,3,6,6],[0,6,5,6,0,3,6,4]],Bn=i=>440*Math.pow(2,(i-69)/12);function Tu(i,t,e,n){const s=t.length,o=Math.floor(e/s),r=(e%s+s)%s;return 12*(n+1)+i+t[r]+12*o}function vM(i,t,e){return e.map(n=>{const s=(n%7+7)%7;let o=Tu(i,t,s,2);for(;o>45;)o-=12;for(;o<33;)o+=12;return{bass:o,pad:[s,s+2,s+4,s+6,s+8].map(r=>Tu(i,t,r,3))}})}function xM(i){let t=(Math.imul(i+1,2654435761)^1597463007)>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function _M(i){const t=xM(i),e=t()<.42,n=e?hM:cM,s=n[Math.floor(t()*n.length)],o=e?fM:uM,r=e?gM:mM,a=r[Math.floor(t()*r.length)],l=a.length===4,c=Math.round(60+t()*24),h=l?t()<.4?6:4:2,u=a.length*h,d=vM(s,o,a),f=e?pM:dM,g=[];for(let F=0;F<9;F++){const U=F%5,H=Math.floor(F/5);g.push(12*6+s+f[U]+12*H)}if(g[g.length-1]>94)for(let F=0;F<g.length;F++)g[F]-=12;const v=g.slice(3),m=t(),p=m<.55?"triangle":m<.82?"sine":"sawtooth",_=p==="sawtooth",S=_?400+t()*280:560+t()*400,x=_?.045+t()*.02:.065+t()*.03,D=.24+t()*.1,b=.14+t()*.07,T=.04+t()*.035,w=.45+t()*.3,M=.2+t()*.32,y=t()<.45?0:.12+t()*.2,A=t()<.3?.18+t()*.1:0,O=.34+t()*.2,C=.32+t()*.16,z=.4+t()*.25;return{index:i,title:Eu[i%Eu.length],keyLabel:`${lM[s]} ${e?"minor":"major"}`,bpm:c,bars:u,barsPerChord:h,chords:d,melody:g,bells:v,padWave:p,padCutoff:S,padLevel:x,bassLevel:D,melodyLevel:b,bellLevel:T,melodyDensity:w,bellDensity:M,arpDensity:y,pulse:A,delayTime:O,delayFeedback:C,delayWet:z}}const Ii=Array.from({length:wu},(t,e)=>(e*37+11)%wu).map(t=>_M(t));class yM{ctx=null;master;padIn;padFilter;spaceIn;delay;delayFb;delayWet;timer=null;enabled=!0;orderPos=0;track=Ii[0];beatIndex=0;nextTime=0;melIdx=4;seed=2654435769;level;constructor(t=.5){this.level=t}get isStarted(){return this.ctx!==null}get info(){const t=Ii.length;return{order:(this.orderPos%t+t)%t,total:t,title:this.track.title,keyLabel:this.track.keyLabel,bpm:this.track.bpm,sourceIndex:this.track.index}}start(){if(this.ctx){this.ctx.resume();return}const t=window.AudioContext??window.webkitAudioContext;if(!t)return;let e;try{e=new t}catch{return}this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.enabled?this.level:0;const n=e.createDynamicsCompressor();n.threshold.value=-20,n.knee.value=22,n.ratio.value=3,n.attack.value=.02,n.release.value=.35,this.master.connect(n),n.connect(e.destination),this.padIn=e.createGain(),this.padIn.gain.value=.5,this.padFilter=e.createBiquadFilter(),this.padFilter.type="lowpass",this.padFilter.Q.value=.4,this.padIn.connect(this.padFilter),this.padFilter.connect(this.master);const s=e.createGain();s.gain.value=.22,this.padFilter.connect(s),this.spaceIn=e.createGain(),this.spaceIn.gain.value=1,s.connect(this.spaceIn),this.delay=e.createDelay(1.5);const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=2100,this.delayFb=e.createGain(),this.delayWet=e.createGain(),this.spaceIn.connect(this.delay),this.delay.connect(o),o.connect(this.delayFb),this.delayFb.connect(this.delay),o.connect(this.delayWet),this.delayWet.connect(this.master),this.applyTrack(Ii[0],e.currentTime+.02),this.beatIndex=0,this.nextTime=e.currentTime+.18,this.melIdx=4,this.schedule(),this.timer=window.setInterval(()=>this.schedule(),110),e.resume()}setEnabled(t){if(this.enabled=t,this.ctx){const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t?this.level:0,e,.12)}}dispose(){this.timer!==null&&(window.clearInterval(this.timer),this.timer=null),this.ctx?.close(),this.ctx=null}next(){return this.jump(1)}prev(){return this.jump(-1)}jump(t){const e=Ii.length;if(this.orderPos=((this.orderPos+t)%e+e)%e,this.track=Ii[this.orderPos],this.beatIndex=0,this.melIdx=4,this.ctx){const n=Math.max(this.ctx.currentTime,this.nextTime-.02);this.applyTrack(this.track,n),this.nextTime=n+.08}return this.info}applyTrack(t,e){if(!this.ctx)return;const n=(s,o,r)=>{s.cancelScheduledValues(e),s.setTargetAtTime(o,e,r)};n(this.padFilter.frequency,t.padCutoff,.25),n(this.delay.delayTime,t.delayTime,.25),n(this.delayFb.gain,t.delayFeedback,.25),n(this.delayWet.gain,t.delayWet,.25)}rand(){let t=this.seed;return t^=t<<13,t^=t>>>17,t^=t<<5,this.seed=t>>>0,this.seed/4294967296}schedule(){const t=this.ctx;if(!t)return;t.state==="suspended"&&t.resume();const e=t.currentTime;this.nextTime<e-.2&&(this.nextTime=e+.12,this.beatIndex=0,this.applyTrack(this.track,e));const n=e+.6;let s=0;for(;this.nextTime<n&&s++<64;){const o=this.track;this.scheduleBeat(o,this.beatIndex,this.nextTime),this.beatIndex++,this.nextTime+=60/o.bpm;const r=o.bars*4;this.beatIndex>=r&&(this.orderPos=(this.orderPos+1)%Ii.length,this.track=Ii[this.orderPos],this.beatIndex=0,this.melIdx=Math.floor(this.rand()*4)+2,this.applyTrack(this.track,this.nextTime-.05))}}scheduleBeat(t,e,n){const s=60/t.bpm,o=t.barsPerChord*4,r=Math.floor(e/o)%t.chords.length,a=e%o,l=Math.floor(e/4),c=t.chords[r],h=l<2,u=l>=t.bars-2,d=h||u?.5:1;if(a===0){const f=o*s;for(let g=0;g<c.pad.length;g++)this.padVoice(t,Bn(c.pad[g]),n,f,t.padLevel*(g===0?1.25:1),-7-g*1.5),this.padVoice(t,Bn(c.pad[g]),n,f,t.padLevel,7+g*1.5);this.bassVoice(Bn(c.bass),n,f*.55,t.bassLevel),this.bassVoice(Bn(c.bass+7),n+f*.5,f*.45,t.bassLevel*.68)}if(t.pulse>0&&(e%4===0||e%4===2)&&this.pulseVoice(t.pulse*(u?.7:1),n,c.bass+12),this.rand()<t.melodyDensity*d){const f=this.rand(),g=f<.3?-1:f<.62?1:f<.8?-2:f<.94?2:0;this.melIdx=Math.max(0,Math.min(t.melody.length-1,this.melIdx+g));const v=t.melody[this.melIdx],m=e%2===1?s*.08:0;this.pluckVoice(Bn(v),n+m,1.5+this.rand()*.9,t.melodyLevel*(.8+this.rand()*.4)),this.rand()<.22&&this.melIdx+2<t.melody.length&&this.pluckVoice(Bn(t.melody[this.melIdx+2]),n+m+.02,1.4,t.melodyLevel*.45)}if(t.arpDensity>0&&!u&&this.rand()<t.arpDensity){const f=s*.5,g=c.pad[(e*3+r)%c.pad.length]+12;if(this.pluckVoice(Bn(g),n+f,1.1,t.melodyLevel*.5),this.rand()<.5){const v=c.pad[(e*3+r+2)%c.pad.length]+12;this.pluckVoice(Bn(v),n+f*1.5,1,t.melodyLevel*.32)}}if(e%2===0&&this.rand()<t.bellDensity*d){const f=t.bells[Math.floor(this.rand()*t.bells.length)];this.bellVoice(Bn(f),n+this.rand()*s*.5,2.4,t.bellLevel*(.8+this.rand()*.5))}}padVoice(t,e,n,s,o,r){const a=this.ctx;if(!a)return;const l=a.createOscillator();l.type=t.padWave,l.frequency.value=e,l.detune.value=r;const c=a.createOscillator();c.type="sine",c.frequency.value=e*.5,c.detune.value=r*.6;const h=a.createGain(),u=a.createGain();u.gain.value=.45,h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(o,n+2.4),h.gain.setValueAtTime(o,n+Math.max(2.5,s-2.2)),h.gain.linearRampToValueAtTime(1e-4,n+s+2.8),l.connect(h),c.connect(u).connect(h),h.connect(this.padIn),l.start(n),c.start(n),l.stop(n+s+3),c.stop(n+s+3),l.onended=()=>{try{l.disconnect(),c.disconnect(),u.disconnect(),h.disconnect()}catch{}}}bassVoice(t,e,n,s){const o=this.ctx;if(!o)return;const r=o.createOscillator();r.type="sine",r.frequency.value=t;const a=o.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+.25),a.gain.setValueAtTime(s,e+Math.max(.3,n-.5)),a.gain.linearRampToValueAtTime(1e-4,e+n+.35),r.connect(a).connect(this.master),r.start(e),r.stop(e+n+.5),r.onended=()=>{try{a.disconnect()}catch{}}}pulseVoice(t,e,n){const s=this.ctx;if(!s)return;const o=Math.max(42,Bn(n)*.5),r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(o*1.7,e),r.frequency.exponentialRampToValueAtTime(o,e+.09);const a=s.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t,e+.015),a.gain.exponentialRampToValueAtTime(1e-4,e+.42),r.connect(a).connect(this.master),r.start(e),r.stop(e+.48),r.onended=()=>{try{a.disconnect()}catch{}}}pluckVoice(t,e,n,s){const o=this.ctx;if(!o)return;const r=o.createOscillator();r.type="triangle",r.frequency.value=t;const a=o.createOscillator();a.type="sine",a.frequency.value=t*2.003;const l=o.createGain();l.gain.value=.22;const c=o.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(Math.min(4200,t*5),e),c.frequency.exponentialRampToValueAtTime(700,e+n),c.Q.value=.5;const h=o.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(s,e+.012),h.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(c),a.connect(l).connect(c),c.connect(h),h.connect(this.master);const u=o.createGain();u.gain.value=.34,h.connect(u).connect(this.spaceIn),r.start(e),a.start(e),r.stop(e+n+.05),a.stop(e+n+.05),r.onended=()=>{try{r.disconnect(),a.disconnect(),l.disconnect(),c.disconnect(),h.disconnect(),u.disconnect()}catch{}}}bellVoice(t,e,n,s){const o=this.ctx;if(!o)return;const r=o.createOscillator();r.type="sine",r.frequency.value=t;const a=o.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+.008),a.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(a),a.connect(this.master),a.connect(this.spaceIn),r.start(e),r.stop(e+n+.05),r.onended=()=>{try{a.disconnect()}catch{}}}}const no=Math.PI*2,MM=3,io=4,bl=7,ti=8,SM=bl*ti,Ra=[3,2,1,3],so=[24,16,8,24],Au=1250,oo=[{name:"gull",span:1.35,speed:12,flapRate:6.2,flapAmp:.34,altMin:10,altMax:70,spread:1,palette:{body:15922680,belly:16777215,wing:12174544,tip:2303790,beak:15773742,tail:15133680}},{name:"macaw",span:.95,speed:11.5,flapRate:13.5,flapAmp:.72,altMin:8,altMax:48,spread:.7,palette:{body:14824232,belly:15882812,wing:2450392,tip:16041008,beak:1447450,tail:2052036}},{name:"eagle",span:2.3,speed:14.5,flapRate:4.2,flapAmp:.2,altMin:40,altMax:190,spread:1.35,palette:{body:5980198,belly:8215607,wing:4796958,tip:2628368,beak:15776058,tail:6966318}},{name:"raven",span:1.15,speed:13.5,flapRate:7.6,flapAmp:.44,altMin:18,altMax:130,spread:.95,palette:{body:1513246,belly:2236973,wing:1052694,tip:2763328,beak:657932,tail:1315867}}],jf={value:0};function bM(i){const t=[],e=[],n=new Rt(i.body),s=new Rt(i.belly),o=new Rt(i.wing),r=new Rt(i.tip),a=new Rt(i.beak),l=new Rt(i.tail),c=(D,b,T,w,M,y)=>{t.push(D[0],D[1],D[2],T[0],T[1],T[2],M[0],M[1],M[2]),e.push(b.r,b.g,b.b,w.r,w.g,w.b,y.r,y.g,y.b)},h=[0,0,-.64],u=[0,.028,.5],d=[0,.125,-.02],f=[0,-.105,0],g=[.09,.012,.02],v=[-.09,.012,.02];c(h,a,d,n,g,n),c(h,a,g,n,f,s),c(h,a,f,s,v,n),c(h,a,v,n,d,n),c(u,l,g,n,d,n),c(u,l,f,s,g,n),c(u,l,v,n,f,s),c(u,l,d,n,v,n);const m=[0,.03,.44],p=[0,.03,.78],_=[-.2,.035,.93],S=[.2,.035,.93];c(m,l,_,r,p,l),c(m,l,p,l,S,r);for(const D of[1,-1]){const b=[D*.05,.022,-.25],T=[D*.045,0,.24],w=[D*.58,.045,-.21],M=[D*.53,0,.2],y=[D*1.07,.02,.03],A=[D*.85,0,.27];c(b,n,w,o,M,o),c(b,n,M,o,T,n),c(w,o,y,r,A,r),c(w,o,A,r,M,o)}const x=new He;return x.setAttribute("position",new he(t,3)),x.setAttribute("color",new he(e,3)),x.computeVertexNormals(),x}function wM(){const i=new Vl({vertexColors:!0,side:Ne,emissive:789516});return i.onBeforeCompile=t=>{t.uniforms.uBirdTime=jf,t.vertexShader=`uniform float uBirdTime;
attribute vec3 aFlap;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        float birdWing = smoothstep(0.05, 0.34, abs(transformed.x));
        float birdAng = sin(uBirdTime * aFlap.y + aFlap.x) * aFlap.z * birdWing;
        float birdX = abs(transformed.x);
        transformed.x *= cos(birdAng);
        transformed.y += birdX * sin(birdAng);`)},i.customProgramCacheKey=()=>"machline-bird-flap",i}class EM{group=new ye;heightAt;meshes=[];flaps=[];slotOwner=[];usedFlocks=[0,0,0,0];flocks=[];birds=[];rngState=1374496523;constructor(t){this.heightAt=t,this.group.name="birds";const e=wM();for(let n=0;n<io;n++){const s=bM(oo[n].palette),o=new Float32Array(so[n]*3),r=new br(o,3);r.setUsage(lc),s.setAttribute("aFlap",r),this.flaps.push(r);const a=new Ts(s,e,so[n]);a.name=`birds-${oo[n].name}`,a.instanceMatrix.setUsage(lc),a.frustumCulled=!1,a.matrixAutoUpdate=!1,this.meshes.push(a),this.group.add(a),this.slotOwner.push(new Array(so[n]).fill(-1))}for(let n=0;n<bl;n++){this.flocks.push({species:-1,cx:0,cy:0,cz:0,heading:this.rand()*no,speed:12,turnBase:.1+this.rand()*.08,turnPhase:this.rand()*no,turnWobble:.3+this.rand()*.25,baseAlt:40,spread:1,seed:this.rand()*10,t:this.rand()*20});for(let s=0;s<ti;s++){const o=Math.floor(s/2)+1,r=s%2===0?-1:1,a=s===0?0:r*(1.1+o*1.45+(this.rand()-.5)*.9),l=s===0?0:o*1.9+(this.rand()-.5)*.8,c=(this.rand()-.5)*1.8;this.birds.push({flock:n,ox:a,oy:c,oz:l,bobPhase:this.rand()*no,bobRate:.6+this.rand()*.5,bobAmp:.25+this.rand()*.45,size:.86+this.rand()*.3,species:-1,slot:-1,px:0,py:0,pz:0,fresh:!0})}}}get birdCount(){return SM}get speciesSummary(){const t=[0,0,0,0];for(const e of this.flocks)e.species>=0&&t[e.species]++;return oo.map((e,n)=>`${e.name}×${t[n]}`).join(" ")}rand(){let t=this.rngState;return t^=t<<13,t^=t>>>17,t^=t<<5,this.rngState=t>>>0,this.rngState/4294967296}anchor(t,e,n,s,o){const r=this.flocks[t];if(r.species>=0){for(let w=0;w<ti;w++){const M=this.birds[t*ti+w];M.slot>=0&&(this.slotOwner[M.species][M.slot]=-1),M.slot=-1,M.species=-1}this.usedFlocks[r.species]--,r.species=-1}const a=o[Se.Coast]??0,l=o[Se.Jungle]??0,c=o[Se.Alpine]??0,h=(o[Se.Glacier]??0)+(o[Se.Arctic]??0),u=(o[Se.Canyon]??0)+(o[Se.Volcanic]??0),d=o[Se.City]??0,f=o[Se.Dunes]??0,g=[.08+a*1+h*.3,.02+l*1.3,.05+c*.9+u*.2+h*.1,.1+c*.35+d*.4+u*.45+f*.25+h*.25];let v=0;for(let w=0;w<io;w++)this.usedFlocks[w]>=Ra[w]&&(g[w]=0),v+=g[w];let m=MM,p=this.rand()*v;for(let w=0;w<io;w++)if(!(g[w]<=0)){if(m=w,p<g[w])break;p-=g[w]}if(this.usedFlocks[m]>=Ra[m]){for(let w=0;w<io;w++)if(this.usedFlocks[w]<Ra[w]){m=w;break}}r.species=m,this.usedFlocks[m]++;const _=oo[m];let S=0;for(let w=0;w<ti;w++){const M=this.birds[t*ti+w];let y=-1;for(;S<so[m];){const O=S++;if(this.slotOwner[m][O]<0){y=O;break}}y<0&&(y=0),this.slotOwner[m][y]=t*ti+w,M.species=m,M.slot=y,M.fresh=!0,M.size=.86+this.rand()*.3,this.flaps[m].setXYZ(y,this.rand()*no,_.flapRate*(.88+this.rand()*.24),_.flapAmp*(.82+this.rand()*.36))}this.flaps[m].needsUpdate=!0;const x=this.rand()*no,D=460+this.rand()*440;r.cx=e+Math.sin(x)*D,r.cz=s+Math.cos(x)*D,r.baseAlt=_.altMin+this.rand()*(_.altMax-_.altMin);const b=this.heightAt(r.cx,r.cz),T=n-this.heightAt(e,s);T>60&&(r.baseAlt=Math.max(r.baseAlt,Math.min(T*.55,420)*(.6+this.rand()*.6))),r.cy=Math.max(b,0)+r.baseAlt,r.heading=x+Math.PI+(this.rand()-.5)*1.6,r.speed=_.speed*(.9+this.rand()*.22),r.spread=_.spread*(.9+this.rand()*.35),r.t=0}update(t,e,n,s,o){jf.value+=t;const r=Math.min(t,.05);for(let a=0;a<bl;a++){const l=this.flocks[a],c=l.cx-e,h=l.cz-s;(l.species<0||c*c+h*h>Au*Au)&&this.anchor(a,e,n,s,o),l.t+=r;const u=l.turnBase+Math.sin(l.t*.21+l.turnPhase)*l.turnWobble*.45;l.heading+=u*r;const d=Math.sin(l.heading),f=-Math.cos(l.heading);l.cx+=d*l.speed*r,l.cz+=f*l.speed*r;const g=Math.max(this.heightAt(l.cx,l.cz),0),v=l.baseAlt*(1+.16*Math.sin(l.t*.19+l.seed));l.cy+=(g+v-l.cy)*Math.min(1,r*.8);const m=Math.cos(l.heading),p=Math.sin(l.heading),_=-d,S=-f,x=Math.max(-.55,Math.min(.55,-u*1.6));for(let D=0;D<ti;D++){const b=this.birds[a*ti+D],T=1+.1*Math.sin(l.t*.37+b.bobPhase),w=b.ox*l.spread*T,M=b.oz*l.spread*T,y=l.cx+m*w+_*M,A=l.cz+p*w+S*M,O=l.cy+b.oy+Math.sin(l.t*b.bobRate+b.bobPhase)*b.bobAmp;let C=d,z=0,F=f;if(!b.fresh&&r>1e-4){const U=y-b.px,H=O-b.py,N=A-b.pz,X=Math.hypot(U,H,N);X>1e-4&&X<20&&(C=U/X,z=H/X,F=N/X)}b.px=y,b.py=O,b.pz=A,b.fresh=!1,Ru.set(y,O,A),Cu.set(y+C,O+z,A+F),ur.lookAt(Ru,Cu,TM),Ca.setFromRotationMatrix(ur),Ca.multiply(RM.setFromAxisAngle(AM,x+Math.sin(l.t*.8+b.bobPhase)*.08)),Pu.set(y,O,A),Lu.setScalar(b.size*oo[b.species].span*.5),ur.compose(Pu,Ca,Lu),this.meshes[b.species].setMatrixAt(b.slot,ur)}}for(let a=0;a<io;a++){const l=this.meshes[a],c=this.slotOwner[a];for(let h=0;h<so[a];h++)c[h]<0&&l.setMatrixAt(h,CM);l.instanceMatrix.needsUpdate=!0}}nearestDistance(t,e,n){let s=1/0;for(const o of this.flocks){if(o.species<0)continue;const r=Math.hypot(o.cx-t,o.cy-e,o.cz-n);r<s&&(s=r)}return s}}const Ru=new I,Cu=new I,Pu=new I,Lu=new I,TM=new I(0,1,0),AM=new I(0,0,1),ur=new xe,Ca=new sn,RM=new sn,CM=new xe().makeScale(0,0,0),PM=.16,LM=2.9,DM=178,IM=11.5,NM=23,UM=new I(0,1,0);function FM(){const i=document.getElementById("fatal-title"),t=document.getElementById("fatal-msg"),e=document.getElementById("fatal"),n=document.getElementById("start"),s=(G,q)=>{i&&(i.textContent=G),t&&(t.textContent=q),e&&(e.hidden=!1),n&&n.classList.add("hidden")};document.getElementById("fatal-reload")?.addEventListener("click",()=>location.reload());const o=document.getElementById("gl");if(!o){s("Viewport missing.","The flight canvas could not be found in the page.");return}let r=null;try{r=o.getContext("webgl2",{antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance"})}catch{r=null}if(!r){s("WebGL 2 is unavailable.","Machline needs a browser with WebGL 2 and hardware acceleration enabled. Try a current desktop browser, or enable hardware acceleration and reload.");return}const a=new a1({canvas:o,context:r,antialias:!1,alpha:!1,stencil:!1});a.toneMapping=Tl,a.toneMappingExposure=1.02,a.outputColorSpace=hn,a.shadowMap.enabled=!0,a.shadowMap.type=Iu;const l=new l1,c=new mn(64,window.innerWidth/Math.max(1,window.innerHeight),.6,26e3),h=cx();l.add(h);const u=dx();l.add(u);const d=hx();l.add(d);const f=new K1(16777215,3);f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.camera.left=-380,f.shadow.camera.right=380,f.shadow.camera.top=380,f.shadow.camera.bottom=-380,f.shadow.camera.near=60,f.shadow.camera.far=2400,f.shadow.camera.updateProjectionMatrix(),f.shadow.bias=-5e-4,f.shadow.normalBias=1.6,l.add(f),l.add(f.target);const g=new X1(10273776,4805738,1.85);l.add(g);const v=gx(),m=_x(),p=new Sn(v,m);l.add(p.group);const _=w_();l.add(_);const S=new EM((G,q)=>Math.max(p.heightAt(G,q),0));l.add(S.group);const x=new Y_(a,l,c),D=new rM,b=new aM,T=new yM;let w=Ry(window.localStorage),M=ru(w),y=cu(w.selected);l.add(y.group);const A=new Z_(l),O=new J_(l),C=new D_,z=[],F=(G,q,vt,Wt,Jt)=>{if(x_(G,q,vt,Wt,Jt))return!0;p.boxesAround(G,vt,z);for(const Yt of z)for(let _t=0;_t+5<Yt.length;_t+=6)if(G>Yt[_t]-Wt&&G<Yt[_t+3]+Wt&&q>Yt[_t+1]-Jt&&q<Yt[_t+4]+Jt&&vt>Yt[_t+2]-Wt&&vt<Yt[_t+5]+Wt)return!0;return!1},U=(G,q)=>Math.max(p.heightAt(G,q),0),H={ground:U,hitsStructure:G=>F(G.x,G.y,G.z,2.6,1.2),segmentHitsStructure:(G,q)=>(p.boxesAround((G.x+q.x)*.5,(G.z+q.z)*.5,z),Xh(G.x,G.y,G.z,q.x,q.y,q.z,z,2.6,1.2)||Xh(G.x,G.y,G.z,q.x,q.y,q.z,v_,2.6,1.2)),touchdownAt:(G,q,vt,Wt,Jt)=>se(C.pos.x,C.pos.z,q,vt,Wt,Jt)!==null},N=new I;let X=0,et=-1/0;const lt=new nM(l,{surface:U,blocksPoint:(G,q,vt)=>F(G,q,vt,0,0)},{explosion:(G,q,vt,Wt)=>{A.trigger(N.set(G,q,vt),Wt,5370206);const Jt=N.distanceTo(C.pos),Yt=ut(1.35-Jt/1100,.06,1);b.explosion(Wt,Yt),Jt<260&&(X=Math.max(X,.55*Wt*(1-Jt/260)))},enemyKilled:()=>{},gunShot:()=>b.gun(),bombDrop:()=>b.explosion(.12,.22)}),ct={pos:C.pos,vel:C.vel,fwd:new I(0,0,-1),right:new I(1,0,0),up:new I(0,1,0)};let dt={kills:0,bombs:10,gunHeat:0,firing:!1,overheated:!1,markers:[]},k=0,Y="alpine";const ft=()=>{C.tune.thrust=M.thrust,C.tune.agility=M.agility,C.tune.gLimit=M.gLimit,C.tune.burner=M.burner,C.tune.rotor=M.rotor,lt.setLoadout({gunRate:M.gunRate,gunHeat:M.gunHeat,bombsMax:M.bombsMax,coolMul:M.coolMul}),lt.armed=M.armed};ft();function st(G){if(G===w)return;const q=w.selected,vt=M.bombsMax,Wt=M.coolMul;w=G,Cy(w,window.localStorage),M=ru(w),ft(),lt.restockFor(vt,Wt),w.selected!==q&&(l.remove(y.group),y=cu(w.selected),l.add(y.group)),tt.render(w)}const yt=()=>{st(Uy(w)),lt.restock(),k=0},Nt=(G,q)=>{const vt=URL.createObjectURL(G),Wt=document.createElement("a");Wt.href=vt,Wt.download=q,document.body.appendChild(Wt),Wt.click(),Wt.remove(),window.setTimeout(()=>URL.revokeObjectURL(vt),4e3)},Mt=async(G,q)=>{const vt=await fetch(G,{cache:"no-store"});if(!vt.ok)throw new Error(`http ${vt.status}`);const Wt=(vt.headers.get("content-type")||"").toLowerCase(),Jt=await vt.text();if(Wt.includes("text/html")||/^\s*<!doctype html/i.test(Jt)||Jt.length===0)throw new Error(`bad asset ${G}`);if(q==="js"&&Jt.length<32)throw new Error(`short asset ${G}`);return Jt},Ot=async()=>{try{D.toast("PACKAGING GAME…",2400);const G=await fetch(location.href,{cache:"no-store"});if(!G.ok)throw new Error(`http ${G.status}`);const q=await G.text(),vt=new DOMParser().parseFromString(q,"text/html"),Wt=vt.baseURI||document.baseURI||location.href,Jt=Array.from(vt.querySelectorAll("script[src]")),Yt=Array.from(vt.querySelectorAll('link[rel="stylesheet"]'));if(Jt.length===0)throw new Error("no scripts found on page");const _t=await Promise.all(Jt.map(_n=>Mt(new URL(_n.getAttribute("src")||"",Wt).href,"js"))),We=await Promise.all(Yt.map(_n=>Mt(new URL(_n.getAttribute("href")||"",Wt).href,"css")));Jt.forEach((_n,ai)=>{const An=vt.createElement("script"),Io=_n.getAttribute("type");Io&&An.setAttribute("type",Io),An.textContent=_t[ai].replace(/<\/script/gi,"<\\/script"),_n.replaceWith(An)}),Yt.forEach((_n,ai)=>{const An=vt.createElement("style");An.textContent=We[ai].replace(/<\/style/gi,"<\\/style"),_n.replaceWith(An)});const Pe=`<!doctype html>
${vt.documentElement.outerHTML}`;Nt(new Blob([Pe],{type:"text/html;charset=utf-8"}),"machline-game.html"),D.toast("GAME DOWNLOADED · OPEN MACHLINE-GAME.HTML TO PLAY",4200)}catch{D.toast("GAME DOWNLOAD FAILED · TRY RELOADING THEN AGAIN",3200)}},tt=new sM({onBuyPlane:G=>{const q=Py(w,G);q!==w&&(st(q),D.toast(`${en[G].name.toUpperCase()} DELIVERED · −${Ln(en[G].price)}`,3200))},onSelectPlane:G=>{const q=Ly(w,G);q!==w&&(st(q),D.toast(`AIRFRAME · ${en[G].name.toUpperCase()}`,2200))},onBuyUpgrade:G=>{const q=Dy(w,G);q!==w&&(st(q),D.toast(`UPGRADE INSTALLED · LEVEL ${q.upgrades[G]}`,2200))},onBuyItem:G=>{const q=Iy(w,G);q!==w&&(st(q),D.toast(`${Ao[G].name.toUpperCase()} LOADED · ×${q.items[G]}/${vi}`,2400))},onFlyTo:G=>mt(G),onDownloadSave:()=>{const G=JSON.stringify({app:"machline",version:1,savedAt:new Date().toISOString(),hangar:w},null,2);Nt(new Blob([G],{type:"application/json"}),"machline-save.json"),D.toast("SAVE FILE DOWNLOADED",2200)},onDownloadGame:()=>{Ot()},onScreenshot:()=>{try{x.render(0)}catch{}const G=new Date().toISOString().replace(/[:.]/g,"-");o.toBlob(q=>{q?(Nt(q,`machline-${G}.png`),D.toast("SCREENSHOT SAVED",2200)):D.toast("SCREENSHOT FAILED",2200)},"image/png")},onRestore:G=>{const q=new FileReader;q.onload=()=>{try{const vt=JSON.parse(String(q.result)),Wt=vt&&typeof vt=="object"&&"hangar"in vt?vt.hangar:vt;st(Xf(Wt)),D.toast("SAVE RESTORED",2400)}catch{D.toast("COULD NOT READ SAVE FILE",2600)}},q.onerror=()=>D.toast("COULD NOT READ SAVE FILE",2600),q.readAsText(G)},context:()=>({x:C.pos.x,z:C.pos.z,airportId:bt?bt.id:null}),onClose:()=>P()});tt.render(w);function K(){!At||Z.active||tt.isOpen||(rt.clear(),It.pitch=It.roll=It.yaw=0,It.aim=null,It.burner=!1,It.brake=!1,It.thrUp=!1,It.thrDown=!1,tt.open(w))}function P(){tt.isOpen&&(tt.close(),rt.clear())}let ht=null;const ot=.42,pt=document.getElementById("jump-fade");function mt(G){if(ht||Z.active)return;const q=Un.find(vt=>vt.id===G);q&&(P(),rt.clear(),ht={t:0,phase:"out",site:q})}function Ft(G){p.prewarm(G.x,G.z);const[q,vt]=ri(G),Wt=G.length/2+1500,Jt=G.x-q*Wt,Yt=G.z-vt*Wt;C.reset(Jt,G.elevation+430,Yt,G.yaw,190,0,!0),B=null,bt=null,it=0,Z.active=!1,Z.t=0,Y=G.id,yt(),ie(),Ve.x=C.pos.x,Ve.y=C.pos.y,Ve.z=C.pos.z,Ve.yaw=G.yaw,et=C.lastBoom,D.clearBoom(),kt=0,y.group.visible=!0,W()}const xt=Un[0];p.prewarm(xt.x,xt.z);const L={s:-(xt.length/2-90),x:0,z:0};{const G=Math.sin(xt.yaw),q=-Math.cos(xt.yaw);L.x=xt.x+G*L.s,L.z=xt.z+q*L.s,C.reset(L.x,xt.elevation+2.08,L.z,xt.yaw,0,0,!0)}const E=new I,V=new I(0,1,0),nt=new I,at=new I,Q=new I,Tt=new I,St=new I,Ct=new I,ie=()=>{const G=C.quat;Q.set(0,1,0).applyQuaternion(G),Tt.set(0,0,-1).applyQuaternion(G),V.copy(Q),E.copy(C.pos).addScaledVector(Q,3.2).addScaledVector(Tt,-18),c.up.copy(V),c.position.copy(E);const q=Math.max(p.heightAt(E.x,E.z),0)+2.4;c.position.y<q&&(c.position.y=q),c.lookAt(at.copy(C.pos).addScaledVector(Tt,24).addScaledVector(Q,2.2))};ie();const rt=new Set;let At=!1,qt=!1,Kt=!1;const Bt="machline.sound";let jt=!0;try{jt=window.localStorage.getItem(Bt)!=="off"}catch{}const oe=()=>{const G=document.getElementById("btn-sound-start");G&&(G.classList.toggle("on",jt),G.textContent=jt?"SOUND ON":"SOUND OFF")};T.setEnabled(jt),oe();const It={pitch:0,roll:0,yaw:0,burner:!1,brake:!1,thrUp:!1,thrDown:!1};let B=null,bt=null,it=0;B={site:xt,dir:1,s:L.s,r:0,speed:0,x:L.x,z:L.z};const Z={active:!1,t:0,angle:0,pos:new I,caption:"IMPACT"},Ut=new Set(["KeyW","KeyS","KeyA","KeyD","KeyQ","KeyE","KeyG","KeyH","KeyR","KeyM","KeyB","KeyT","KeyK","KeyV","KeyN","KeyP","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","ControlLeft","ControlRight","Space","Enter","Escape"]);let Lt=0,te=0,Ce=!1,Fe=!0;const fe=new I;o.addEventListener("pointermove",G=>{const q=o.getBoundingClientRect();q.width<1||q.height<1||(Lt=(G.clientX-q.left)/q.width*2-1,te=-((G.clientY-q.top)/q.height*2-1),Ce=!0)}),window.addEventListener("pointerdown",G=>{const q=o.getBoundingClientRect();G.target!==o||q.width<1||q.height<1||(Lt=(G.clientX-q.left)/q.width*2-1,te=-((G.clientY-q.top)/q.height*2-1),Ce=!0)});const cn=()=>{jt=!jt,b.setEnabled(jt),T.setEnabled(jt),jt&&(T.start(),oi=T.info.order,Si(T.info,!0));try{window.localStorage.setItem(Bt,jt?"on":"off")}catch{}oe()},vn=document.getElementById("music-title"),Os=document.getElementById("music-meta");let oi=-1;const Fn=G=>String(G).padStart(2,"0"),zs=G=>{vn&&(vn.textContent=`${Fn(G.order+1)}/${G.total} · ${G.title.toUpperCase()}`),Os&&(Os.textContent=`${G.keyLabel.toUpperCase()} · ${G.bpm} BPM`)},Si=(G,q)=>{zs(G),jt&&T.isStarted&&(q||At)&&D.toast(`♪ ${Fn(G.order+1)}/${G.total} · ${G.title.toUpperCase()} · ${G.keyLabel.toUpperCase()} · ${G.bpm} BPM`,3200)},Bs=G=>{T.start();const q=G>0?T.next():T.prev();oi=q.order,Si(q,!0)},Tn=()=>{T.start(),T.setEnabled(jt);const G=T.info;oi=G.order,Si(G,!1),window.removeEventListener("pointerdown",Tn,!0),window.removeEventListener("keydown",Tn,!0),window.removeEventListener("touchstart",Tn,!0)};window.addEventListener("pointerdown",Tn,!0),window.addEventListener("keydown",Tn,!0),window.addEventListener("touchstart",Tn,!0);const Lo=()=>{Kt=!Kt,D.setZen(Kt)},ri=G=>[Math.sin(G.yaw),-Math.cos(G.yaw)],Yi=()=>{if(!bt||!B)return;const G=bt,q=B.dir>0?G.yaw:G.yaw+Math.PI;C.reset(B.x,G.elevation+2.75,B.z,q,94,.085,!0),C.throttle=1,B=null,bt=null,it=1.4,yt(),et=C.lastBoom,ie()},Ve={x:0,y:0,z:0,yaw:0};let ks=0;const Ur=()=>{ie(),et=C.lastBoom},Do=()=>{C.reset(Ve.x,Ve.y,Ve.z,Ve.yaw,200),B=null,bt=null,it=0,Z.active=!1,Z.t=0,yt(),Ur(),D.clearBoom()},R=document.getElementById("btn-fly");function W(){const G=!At;At=!0,qt=!1,n?.classList.add("hidden"),n?.classList.remove("resume"),C.autopilot=!1,rt.clear(),G&&(b.start(),b.setEnabled(jt),T.start(),T.setEnabled(jt))}function j(){At||(W(),bt&&B&&Yi())}function J(){!At||Z.active||qt||(tt.isOpen&&tt.close(),qt=!0,rt.clear(),It.pitch=It.roll=It.yaw=0,It.aim=null,It.burner=!1,It.brake=!1,It.thrUp=!1,It.thrDown=!1,n?.classList.add("resume"),n?.classList.remove("hidden"))}function $(){qt&&(qt=!1,n?.classList.add("hidden"),n?.classList.remove("resume"),rt.clear())}R?.addEventListener("click",j),document.getElementById("btn-continue")?.addEventListener("click",$),document.getElementById("btn-sound-start")?.addEventListener("click",G=>{G.stopPropagation(),cn()}),window.addEventListener("keydown",G=>{if(Ut.has(G.code)&&G.preventDefault(),!G.repeat){if(tt.isOpen){(G.code==="KeyT"||G.code==="Escape")&&P();return}if(G.code==="KeyN"){Bs(1);return}if(G.code==="KeyP"){Bs(-1);return}if(rt.add(G.code),!At){(G.code==="Enter"||G.code==="Space")&&j();return}if(qt){(G.code==="Enter"||G.code==="Space"||G.code==="Escape")&&$();return}if(G.code==="KeyT"){K();return}if(G.code==="Escape"){J();return}G.code==="KeyH"?Lo():G.code==="KeyM"?cn():G.code==="KeyG"?C.gapRoll=!C.gapRoll:G.code==="KeyV"?(Fe=!Fe,It.aim=null,D.toast(Fe?"MOUSE AIM ON · STEER WITH THE CURSOR":"MOUSE AIM OFF · KEYBOARD STICK",2e3)):G.code==="KeyR"?Do():G.code==="KeyK"?C.toggleGear():G.code==="Space"?bt&&Yi():G.code==="KeyW"?bt&&B&&B.speed===0&&Yi():G.code==="KeyB"&&!Z.active&&!bt&&!B&&lt.dropBomb(ct)}}),window.addEventListener("keyup",G=>{rt.delete(G.code)}),window.addEventListener("blur",()=>rt.clear());function wt(){const G=Math.max(1,window.innerWidth),q=Math.max(1,window.innerHeight),vt=Math.min(window.devicePixelRatio||1,1.75);x.setSize(G,q,vt),c.aspect=G/q,c.updateProjectionMatrix(),D.resize(G,q,Math.min(vt,2))}window.addEventListener("resize",wt),wt();const Pt=new Float32Array(tn);p.weightsAtPoint(C.pos.x,C.pos.z,Pt),ph(0),vh(Pt,0,!0);let Gt=_h(C.pos.x,C.pos.z),kt=0;Ve.x=xt.x,Ve.y=xt.elevation+420,Ve.z=xt.z,Ve.yaw=xt.yaw;const ee=G=>{const q=B;if(!q)return;const vt=q.site,[Wt,Jt]=ri(vt),Yt=NM+(rt.has("ControlLeft")||rt.has("ControlRight")?9:0);q.speed=Math.max(0,q.speed-Yt*G),q.s+=q.dir*q.speed*G,q.r*=Math.exp(-G*1.6);const _t=vt.length/2-46;Math.abs(q.s)>_t&&(q.s=Math.sign(q.s)*_t,q.speed=0),q.x=vt.x+Wt*q.s+Math.cos(vt.yaw)*q.r,q.z=vt.z+Jt*q.s+Math.sin(vt.yaw)*q.r;const We=q.dir>0?vt.yaw:vt.yaw+Math.PI;C.pos.set(q.x,vt.elevation+2.08,q.z),C.quat.setFromAxisAngle(UM,-We),C.omega.set(0,0,0),C.vel.set(Wt*q.dir*q.speed,0,Jt*q.dir*q.speed),C.abLevel=0,C.stalled=!1,C.crashed=!1,C.throttle=.03;const Pe=C.telemetry;Pe.speed=q.speed,Pe.mach=q.speed/340.3,Pe.aoa=0,Pe.sideslip=0,Pe.gForce=1,Pe.stalled=!1,Pe.agl=2.08,Pe.vaporOpacity=0,Pe.shockBurst=0,Pe.throttle=.03,Pe.afterburner=0,Pe.airbrake=q.speed>.5?1:0,Pe.gear=1,Pe.gearDown=!0,Pe.crashed=!1,q.speed<=.6&&(q.speed=0,bt=vt,vt.id!==Y?(Y=vt.id,st(ou(w,nu)),D.toast(`WELCOME TO ${vt.name.toUpperCase()} · +${Ln(nu)}`,4200)):D.toast(`${vt.name.toUpperCase()} · SPACE OR W TO TAKE OFF`,2400))},se=(G,q,vt,Wt,Jt,Yt)=>{const _t=g_(G,q,4);if(!_t)return null;const We=_t.site;if(vt<6||vt>DM||Wt>IM)return null;const[Pe,_n]=ri(We),ai=Math.hypot(Jt.x,Jt.z);if(ai<1e-4)return null;const An=(Jt.x*Pe+Jt.z*_n)/ai;return Math.abs(An)<.86||Yt.y<.93||C.gear<.85?null:{site:We,q:_t,dir:An>=0?1:-1}},Ht=G=>{const q=C.touchdownPending;if(!At||B||bt||G.crashed&&!q)return!1;const vt=se(C.pos.x,C.pos.z,G.speed,-C.vel.y,Tt,Q);if(!vt)return C.touchdownPending=!1,!1;const{site:Wt,q:Jt,dir:Yt}=vt;if(!q){const _t=C.pos.y-(Wt.elevation+2.1);if(_t>1.1||_t<-3.2)return!1}return C.touchdownPending=!1,C.crashed=!1,G.crashed=!1,C.setGear(!0),C.gear=1,G.gear=1,G.gearDown=!0,B={site:Wt,dir:Yt,s:Jt.s,r:Jt.r,speed:Math.max(0,G.speed*.94),x:C.pos.x,z:C.pos.z},bt=null,X=0,!0},de=G=>{const q=C.crashedPos??C.pos,vt=U(q.x,q.z);Z.active=!0,Z.t=0,Z.pos.set(q.x,Math.max(q.y,vt+3),q.z);const Wt=E.x-q.x,Jt=E.z-q.z;Z.angle=Math.atan2(Jt,Wt);const Yt=F(q.x,q.y,q.z,2.6,1.2);Z.caption=Yt?"STRUCTURE STRIKE":q.y<=vt+4?"TERRAIN IMPACT":"AIRFRAME LOST",A.trigger(N.copy(Z.pos),1.15,50341),b.explosion(1.25,1),y.group.visible=!1};let Me=null;const be=new I,Oe=new I,ue=new I,Vt=()=>{let G=null,q=1/0;for(const Yt of Un){if(Yt.id===Y)continue;const _t=(Yt.x-C.pos.x)*(Yt.x-C.pos.x)+(Yt.z-C.pos.z)*(Yt.z-C.pos.z);_t<q&&(q=_t,G=Yt)}if(!G){Me=null;return}be.set(G.x,G.elevation+30,G.z),c.updateMatrixWorld(),ue.copy(be).applyMatrix4(c.matrixWorldInverse);const vt=ue.z<-1;Oe.copy(be).project(c);const Wt=vt&&Oe.z<1&&Math.abs(Oe.x)<=.94&&Math.abs(Oe.y)<=.86,Jt=Math.atan2(-ue.y,ue.x);Me={nx:ut(Oe.x,-1,1),ny:ut(Oe.y,-1,1),onScreen:Wt,angle:Jt,dist:Math.hypot(G.x-C.pos.x,G.z-C.pos.z),label:G.name.split(" ")[0].toUpperCase(),name:G.name}};let xn=performance.now(),re=0,on=3.5;const $n=G=>{requestAnimationFrame($n);const q=ut((G-xn)/1e3,5e-4,.05);if(xn=G,re+=q,ph(re),ht&&(ht.t+=q,ht.phase==="out"&&ht.t>=ot?(Ft(ht.site),ht.phase="in",ht.t=0):ht.phase==="in"&&ht.t>=ot&&(ht=null),pt)){const De=ht?ht.phase==="out"?Math.min(1,ht.t/ot):Math.max(0,1-ht.t/ot):0;pt.style.opacity=De.toFixed(3)}Z.active&&(Z.t+=q,Z.t>=LM&&Do());const vt=Z.active?q*PM:q,Wt=B!==null,Jt=bt!==null,Yt=tt.isOpen||ht!==null||qt;if(!At||Z.active||Wt||Jt||Yt)It.pitch=It.roll=It.yaw=0,It.aim=null,It.burner=!1,It.brake=!1,It.thrUp=!1,It.thrDown=!1;else{const De=M.rotor>.5;De?(It.pitch=(rt.has("ArrowUp")?1:0)-(rt.has("ArrowDown")?1:0)+(rt.has("KeyS")?1:0)-(rt.has("KeyW")?1:0),It.roll=(rt.has("KeyD")?1:0)-(rt.has("KeyA")?1:0),It.yaw=(rt.has("ArrowRight")?1:0)-(rt.has("ArrowLeft")?1:0),It.thrUp=rt.has("KeyE"),It.thrDown=rt.has("KeyQ")):(It.pitch=(rt.has("ArrowUp")?1:0)-(rt.has("ArrowDown")?1:0),It.roll=(rt.has("KeyD")?1:0)-(rt.has("KeyA")?1:0),It.yaw=(rt.has("KeyE")?1:0)-(rt.has("KeyQ")?1:0),It.thrUp=rt.has("KeyW"),It.thrDown=rt.has("KeyS")),It.burner=rt.has("ShiftLeft")||rt.has("ShiftRight"),It.brake=rt.has("ControlLeft")||rt.has("ControlRight"),It.aim=null;const qn=It.pitch!==0||It.roll!==0||It.yaw!==0||De&&(It.thrUp||It.thrDown);Fe&&Ce&&!qn&&it<=0&&Math.hypot(Lt,te)>.13&&(c.updateMatrixWorld(),fe.set(Lt,te,.5).unproject(c).sub(c.position),fe.lengthSq()>1e-8&&(fe.normalize(),It.aim=fe)),it>0&&(it-=vt,It.pitch>=0&&(It.pitch=.55))}Wt?ee(vt):!Z.active&&!Jt&&!Yt&&C.step(vt,It,H);const _t=C.telemetry;Jt&&(_t.speed=0,_t.mach=0,_t.agl=2.08,_t.afterburner=0,_t.vaporOpacity=0,_t.shockBurst=0,_t.throttle=.03,_t.airbrake=0,_t.crashed=!1,_t.stalled=!1,_t.gear=1,_t.gearDown=!0);const We=C.quat;Q.set(0,1,0).applyQuaternion(We),Tt.set(0,0,-1).applyQuaternion(We),St.set(1,0,0).applyQuaternion(We),ct.fwd.copy(Tt),ct.right.copy(St),ct.up.copy(Q),C.lastBoom!==et&&(et=C.lastBoom,At&&Number.isFinite(C.lastBoom)&&(X=1,_t.crashed||(D.boom(),b.boom()))),X=Math.max(0,X-q*1.5),At&&!Z.active&&Ht(_t),_t.crashed&&!Z.active&&de(),p.update(C.pos.x,C.pos.z),p.processQueue(At?5:9),p.weightsAtPoint(C.pos.x,C.pos.z,Pt),vh(Pt,q),Re.uTime.value=re;const Pe=tx(re);kt-=q,kt<=0&&(kt=.3,Gt=_h(C.pos.x,C.pos.z)),y.group.position.copy(C.pos),y.group.quaternion.copy(C.quat),y.group.visible=!Z.active&&!(_t.crashed&&C.timeSinceCrash>.2),y.update(Yt?0:q,re,{vaporOpacity:_t.vaporOpacity,coneAngle:_t.coneAngle,shockBurst:_t.shockBurst,afterburner:_t.afterburner,throttle:_t.throttle,speed:_t.speed,stalled:_t.stalled,gear:_t.gear});const _n=At&&!Z.active&&!Wt&&!Jt&&!Yt&&rt.has("Space");if(dt=lt.update(Yt?0:q,ct,_n,At&&!Z.active&&!_t.crashed&&!Yt,c),lt.updateVisuals(Yt?0:q,re),!Yt){const De=lt.sortieKills;if(De>k){const qn=De-k;k=De,st(ou(w,eu*qn)),D.toast(`PATROL JET DOWN · +${Ln(eu*qn)}`,2600)}}A.update(q),Ct.set(Tt.x,0,Tt.z),Ct.lengthSq()<1e-5&&Ct.set(0,0,-1),Ct.normalize();const ai=p.heightAt(C.pos.x,C.pos.z),An=ut((Pt[3]+Pt[8]*.85-.2)/.5,0,1);if(At&&!Z.active&&!Jt?O.update(q,C.pos.x,C.pos.y,C.pos.z,_t.agl,_t.speed,ai,Ct.x,Ct.z,An):O.update(q,0,0,0,999,0,0,0,-1,0),Z.active){const De=Z.angle+Z.t*.7,qn=54+30*(1-Math.exp(-Z.t*1.3)),Uo=Z.pos.x+Math.cos(De)*qn,Gs=Z.pos.z+Math.sin(De)*qn,Ki=Math.max(Z.pos.y+17+9*Math.sin(Z.t*.9),p.heightAt(Uo,Gs)+4);c.up.set(0,1,0),c.position.set(Uo,Ki,Gs),at.copy(Z.pos).addScaledVector(Q,4),c.lookAt(at);const Hs=56;Math.abs(c.fov-Hs)>.02&&(c.fov+=(Hs-c.fov)*Math.min(1,q*4),c.updateProjectionMatrix()),E.copy(c.position),V.set(0,1,0)}else{const De=_t.speed,qn=17.5+De*.012+_t.afterburner*1.8+X*1.5;nt.copy(C.pos).addScaledVector(Q,3.3).addScaledVector(Tt,-qn);const Uo=Jt||Wt?5.5:9.5;E.lerp(nt,1-Math.exp(-q*Uo)),V.lerp(Q,1-Math.exp(-q*13)),V.lengthSq()<1e-6&&V.copy(Q),V.normalize();const Gs=Math.max(p.heightAt(E.x,E.z),0)+2.4;E.y<Gs&&(E.y=Gs);const Ki=(.028+_t.vaporOpacity*.2+_t.shockBurst*.42+Math.min(1,De/440)*.06+(_t.stalled?.3:0)+X*.55)*(At?1:.25),Hs=Math.sin(re*71.3)*Ki+Math.sin(re*113.7+1.1)*Ki*.5,ec=Math.sin(re*83.9+.7)*Ki+Math.sin(re*127.1+2.3)*Ki*.5;c.up.copy(V),c.position.copy(E).addScaledVector(St,Hs).addScaledVector(V,ec),at.copy(C.pos).addScaledVector(Tt,24+De*.045).addScaledVector(Q,2.2).addScaledVector(St,-Hs*1.7).addScaledVector(V,-ec*1.7),c.lookAt(at);const nc=62+Math.min(1,De/440)*10+_t.afterburner*5+_t.shockBurst*3+X*2;Math.abs(c.fov-nc)>.02&&(c.fov+=(nc-c.fov)*Math.min(1,q*5),c.updateProjectionMatrix())}if(Re.uCamPos.value.copy(c.position),S.update(q,c.position.x,c.position.y,c.position.z,Pt),on-=q,on<=0){on=2.4+Math.random()*3.6;const De=S.nearestDistance(c.position.x,c.position.y,c.position.z);De<540&&b.chirp(ut(1-De/540,.15,1))}At&&Vt();const Io=C.pos.x+Ct.x*170,Jf=C.pos.z+Ct.z*170;f.target.position.set(Io,(Z.active?Z.pos.y:C.pos.y)-120,Jf),f.position.copy(f.target.position).addScaledVector(Nn,950),f.target.updateMatrixWorld(),f.color.copy(Re.uSunColor.value),f.intensity=3.1*Pe,g.color.copy(Re.uAmbSky.value),g.groundColor.copy(Re.uAmbGround.value),g.intensity=.3+1.6*Pe,h.position.copy(c.position),d.position.x=c.position.x,d.position.z=c.position.z,d.visible=c.position.y<45e3,u.position.set(c.position.x,0,c.position.z),x.update(q,c,_t.shockBurst*.28+_t.afterburner*.08+X*.2+(Z.active?.35:0)),x.render(q);const No=F_(C.quat);D.update(q,{speed:_t.speed,mach:_t.mach,agl:_t.agl,msl:C.pos.y,gForce:_t.gForce,throttle:_t.throttle,afterburner:_t.afterburner,airbrake:_t.airbrake,gearDown:_t.gearDown||M.rotor>.5,stalled:_t.stalled,shockBurst:_t.shockBurst,sinceBoom:_t.sinceBoom,crashed:_t.crashed,gapRoll:_t.gapRoll,roll:No.roll,pitch:No.pitch,yaw:No.yaw,vaporOpacity:_t.vaporOpacity,firing:dt.firing,gunHeat:dt.gunHeat,gunHot:dt.overheated||dt.gunHeat>.82,kills:dt.kills,bombs:dt.bombs,clock:ex(re),cash:w.cash,plane:M.name,armed:M.armed},{zen:Kt,started:At,crashed:_t.crashed,rolling:Wt,landed:Jt,cinematic:Z.active,caption:Z.caption,markers:dt.markers,waypoint:Me},Gt),b.update(Yt?0:q,{speed:_t.speed,afterburner:_t.afterburner,throttle:_t.throttle,vaporOpacity:_t.vaporOpacity,stalled:_t.stalled,agl:_t.agl});{const De=T.info;De.order!==oi&&(oi=De.order,Si(De,!0))}ks-=q,ks<=0&&At&&!_t.crashed&&!Z.active&&_t.agl>320&&Math.abs(_t.gForce)<6.5&&(ks=.4,Ve.x=C.pos.x,Ve.y=C.pos.y,Ve.z=C.pos.z,Ve.yaw=No.yaw)};et=C.lastBoom,requestAnimationFrame($n)}FM();
