var k8=0,$6=1,Z8=2;var v4=1,D8=2,D3=3,j2=0,P0=1,m2=2,r3=0,R3=1,d4=2,t7=3,e7=4,R8=5;var h3=100,P8=101,B8=102,I8=103,N8=104,O8=200,U8=201,G8=202,q8=203,a7=204,s7=205,W8=206,X8=207,j8=208,Y8=209,K8=210,J8=211,Q8=212,$8=213,t9=214,t5=0,e5=1,a5=2,L3=3,s5=4,c5=5,i5=6,l5=7,c7=0,e9=1,a9=2,p2=0,i7=1,l7=2,r7=3,f4=4,h7=5,n7=6,o7=7;var u7=300,n3=301,P3=302,T5=303,F5=304,r5=1e3,r2=1001,h5=1002,y0=1003,s9=1004;var z4=1005;var D0=1006,k5=1007;var _2=1008;var I0=1009,m7=1010,p7=1011,B3=1012,Z5=1013,e2=1014,a2=1015,s2=1016,D5=1017,R5=1018,o3=1020,g7=35902,v7=35899,d7=1021,f7=1022,c2=1023,y2=1026,H2=1027,z7=1028,P5=1029,Y2=1030,B5=1031;var I5=1033,M4=33776,b4=33777,x4=33778,w4=33779,N5=35840,O5=35841,U5=35842,G5=35843,q5=36196,W5=37492,X5=37496,j5=37488,Y5=37489,C4=37490,K5=37491,J5=37808,Q5=37809,$5=37810,t6=37811,e6=37812,a6=37813,s6=37814,c6=37815,i6=37816,l6=37817,r6=37818,h6=37819,n6=37820,o6=37821,u6=36492,m6=36494,p6=36495,g6=36283,v6=36284,y4=36285,d6=36286;var J3=2300,n5=2301,Q4=2302,W6=2303,X6=2400,j6=2401,Y6=2402;var c9=3200;var f6=0,i9=1,V2="",L0="srgb",Q3="srgb-linear",$3="linear",$1="srgb";var $4=7680;var l9=519,r9=512,h9=513,n9=514,M7=515,o9=516,u9=517,b7=518,x7=519,m9=35044;var w7="300 es",X0=2e3,S3=2001;function dt(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ft(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function t4(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function p9(){let s=t4("canvas");return s.style.display="block",s}var o8={},_3=null;function C7(...s){let t="THREE."+s.shift();_3?_3("log",t,...s):console.log(t,...s)}function g9(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function _1(...s){s=g9(s);let t="THREE."+s.shift();if(_3)_3("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function E1(...s){s=g9(s);let t="THREE."+s.shift();if(_3)_3("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function j3(...s){let t=s.join(" ");t in o8||(o8[t]=!0,_1(...s))}function v9(s,t,e){return new Promise(function(a,c){function i(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:c();break;case s.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:a()}}setTimeout(i,e)})}var d9={[t5]:t5,[a5]:i5,[s5]:s5,[L3]:c5,[e5]:e5,[i5]:a5,[l5]:l5,[c5]:L3},n2=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(e)===-1&&a[t].push(e)}hasEventListener(t,e){let a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(e)!==-1}removeEventListener(t,e){let a=this._listeners;if(a===void 0)return;let c=a[t];if(c!==void 0){let i=c.indexOf(e);i!==-1&&c.splice(i,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let a=e[t.type];if(a!==void 0){t.target=this;let c=a.slice(0);for(let i=0,l=c.length;i<l;i++)c[i].call(this,t);t.target=null}}},H0=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],u8=1234567,Y3=Math.PI/180,H3=180/Math.PI;function I3(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(H0[s&255]+H0[s>>8&255]+H0[s>>16&255]+H0[s>>24&255]+"-"+H0[t&255]+H0[t>>8&255]+"-"+H0[t>>16&15|64]+H0[t>>24&255]+"-"+H0[e&63|128]+H0[e>>8&255]+"-"+H0[e>>16&255]+H0[e>>24&255]+H0[a&255]+H0[a>>8&255]+H0[a>>16&255]+H0[a>>24&255]).toLowerCase()}function q1(s,t,e){return Math.max(t,Math.min(e,s))}function y7(s,t){return(s%t+t)%t}function zt(s,t,e,a,c){return a+(s-t)*(c-a)/(e-t)}function Mt(s,t,e){return s!==t?(e-s)/(t-s):0}function K3(s,t,e){return(1-e)*s+e*t}function bt(s,t,e,a){return K3(s,t,1-Math.exp(-e*a))}function xt(s,t=1){return t-Math.abs(y7(s,t*2)-t)}function wt(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ct(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function yt(s,t){return s+Math.floor(Math.random()*(t-s+1))}function At(s,t){return s+Math.random()*(t-s)}function Lt(s){return s*(.5-Math.random())}function St(s){s!==void 0&&(u8=s);let t=u8+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _t(s){return s*Y3}function Ht(s){return s*H3}function Vt(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Et(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function A7(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tt(s,t,e,a,c){let i=Math.cos,l=Math.sin,r=i(e/2),h=l(e/2),n=i((t+a)/2),o=l((t+a)/2),v=i((t-a)/2),u=l((t-a)/2),p=i((a-t)/2),f=l((a-t)/2);switch(c){case"XYX":s.set(r*o,h*v,h*u,r*n);break;case"YZY":s.set(h*u,r*o,h*v,r*n);break;case"ZXZ":s.set(h*v,h*u,r*o,r*n);break;case"XZX":s.set(r*o,h*f,h*p,r*n);break;case"YXY":s.set(h*p,r*o,h*f,r*n);break;case"ZYZ":s.set(h*f,h*p,r*o,r*n);break;default:_1("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+c)}}function L7(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function f9(s,t){if(t.constructor===Float32Array)return s;let e=L7(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function z9(s,t){if(t.constructor===Float32Array)return s;let e=L7(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var S7={DEG2RAD:Y3,RAD2DEG:H3,generateUUID:I3,clamp:q1,euclideanModulo:y7,mapLinear:zt,inverseLerp:Mt,lerp:K3,damp:bt,pingpong:xt,smoothstep:wt,smootherstep:Ct,randInt:yt,randFloat:At,randFloatSpread:Lt,seededRandom:St,degToRad:_t,radToDeg:Ht,isPowerOfTwo:Vt,ceilPowerOfTwo:Et,floorPowerOfTwo:A7,setQuaternionFromProperEuler:Tt,normalize:z9,denormalize:f9},T7=class T7{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,a=this.y,c=t.elements;return this.x=c[0]*e+c[3]*a+c[6],this.y=c[1]*e+c[4]*a+c[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=q1(this.x,t.x,e.x),this.y=q1(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=q1(this.x,t,e),this.y=q1(this.y,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(q1(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos(q1(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y;return e*e+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let a=Math.cos(e),c=Math.sin(e),i=this.x-t.x,l=this.y-t.y;return this.x=i*a-l*c+t.x,this.y=i*c+l*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};T7.prototype.isVector2=!0;var W1=T7,o2=class{constructor(t=0,e=0,a=0,c=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=a,this._w=c}static slerpFlat(t,e,a,c,i,l,r){let h=a[c+0],n=a[c+1],o=a[c+2],v=a[c+3],u=i[l+0],p=i[l+1],f=i[l+2],x=i[l+3];if(v!==x||h!==u||n!==p||o!==f){let g=h*u+n*p+o*f+v*x;g<0&&(u=-u,p=-p,f=-f,x=-x,g=-g);let m=1-r;if(g<.9995){let b=Math.acos(g),S=Math.sin(b);m=Math.sin(m*b)/S,r=Math.sin(r*b)/S,h=h*m+u*r,n=n*m+p*r,o=o*m+f*r,v=v*m+x*r}else{h=h*m+u*r,n=n*m+p*r,o=o*m+f*r,v=v*m+x*r;let b=1/Math.sqrt(h*h+n*n+o*o+v*v);h*=b,n*=b,o*=b,v*=b}}t[e]=h,t[e+1]=n,t[e+2]=o,t[e+3]=v}static multiplyQuaternionsFlat(t,e,a,c,i,l){let r=a[c],h=a[c+1],n=a[c+2],o=a[c+3],v=i[l],u=i[l+1],p=i[l+2],f=i[l+3];return t[e]=r*f+o*v+h*p-n*u,t[e+1]=h*f+o*u+n*v-r*p,t[e+2]=n*f+o*p+r*u-h*v,t[e+3]=o*f-r*v-h*u-n*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,a,c){return this._x=t,this._y=e,this._z=a,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let a=t._x,c=t._y,i=t._z,l=t._order,r=Math.cos,h=Math.sin,n=r(a/2),o=r(c/2),v=r(i/2),u=h(a/2),p=h(c/2),f=h(i/2);switch(l){case"XYZ":this._x=u*o*v+n*p*f,this._y=n*p*v-u*o*f,this._z=n*o*f+u*p*v,this._w=n*o*v-u*p*f;break;case"YXZ":this._x=u*o*v+n*p*f,this._y=n*p*v-u*o*f,this._z=n*o*f-u*p*v,this._w=n*o*v+u*p*f;break;case"ZXY":this._x=u*o*v-n*p*f,this._y=n*p*v+u*o*f,this._z=n*o*f+u*p*v,this._w=n*o*v-u*p*f;break;case"ZYX":this._x=u*o*v-n*p*f,this._y=n*p*v+u*o*f,this._z=n*o*f-u*p*v,this._w=n*o*v+u*p*f;break;case"YZX":this._x=u*o*v+n*p*f,this._y=n*p*v+u*o*f,this._z=n*o*f-u*p*v,this._w=n*o*v-u*p*f;break;case"XZY":this._x=u*o*v-n*p*f,this._y=n*p*v-u*o*f,this._z=n*o*f+u*p*v,this._w=n*o*v+u*p*f;break;default:_1("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let a=e/2,c=Math.sin(a);return this._x=t.x*c,this._y=t.y*c,this._z=t.z*c,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,a=e[0],c=e[4],i=e[8],l=e[1],r=e[5],h=e[9],n=e[2],o=e[6],v=e[10],u=a+r+v;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(o-h)*p,this._y=(i-n)*p,this._z=(l-c)*p}else if(a>r&&a>v){let p=2*Math.sqrt(1+a-r-v);this._w=(o-h)/p,this._x=.25*p,this._y=(c+l)/p,this._z=(i+n)/p}else if(r>v){let p=2*Math.sqrt(1+r-a-v);this._w=(i-n)/p,this._x=(c+l)/p,this._y=.25*p,this._z=(h+o)/p}else{let p=2*Math.sqrt(1+v-a-r);this._w=(l-c)/p,this._x=(i+n)/p,this._y=(h+o)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let a=t.dot(e)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(q1(this.dot(t),-1,1)))}rotateTowards(t,e){let a=this.angleTo(t);if(a===0)return this;let c=Math.min(1,e/a);return this.slerp(t,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let a=t._x,c=t._y,i=t._z,l=t._w,r=e._x,h=e._y,n=e._z,o=e._w;return this._x=a*o+l*r+c*n-i*h,this._y=c*o+l*h+i*r-a*n,this._z=i*o+l*n+a*h-c*r,this._w=l*o-a*r-c*h-i*n,this._onChangeCallback(),this}slerp(t,e){let a=t._x,c=t._y,i=t._z,l=t._w,r=this.dot(t);r<0&&(a=-a,c=-c,i=-i,l=-l,r=-r);let h=1-e;if(r<.9995){let n=Math.acos(r),o=Math.sin(n);h=Math.sin(h*n)/o,e=Math.sin(e*n)/o,this._x=this._x*h+a*e,this._y=this._y*h+c*e,this._z=this._z*h+i*e,this._w=this._w*h+l*e,this._onChangeCallback()}else this._x=this._x*h+a*e,this._y=this._y*h+c*e,this._z=this._z*h+i*e,this._w=this._w*h+l*e,this.normalize();return this}slerpQuaternions(t,e,a){return this.copy(t).slerp(e,a)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),a=Math.random(),c=Math.sqrt(1-a),i=Math.sqrt(a);return this.set(c*Math.sin(t),c*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F7=class F7{constructor(t=0,e=0,a=0){this.x=t,this.y=e,this.z=a}set(t,e,a){return a===void 0&&(a=this.z),this.x=t,this.y=e,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(m8.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(m8.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,a=this.y,c=this.z,i=t.elements;return this.x=i[0]*e+i[3]*a+i[6]*c,this.y=i[1]*e+i[4]*a+i[7]*c,this.z=i[2]*e+i[5]*a+i[8]*c,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,a=this.y,c=this.z,i=t.elements,l=1/(i[3]*e+i[7]*a+i[11]*c+i[15]);return this.x=(i[0]*e+i[4]*a+i[8]*c+i[12])*l,this.y=(i[1]*e+i[5]*a+i[9]*c+i[13])*l,this.z=(i[2]*e+i[6]*a+i[10]*c+i[14])*l,this}applyQuaternion(t){let e=this.x,a=this.y,c=this.z,i=t.x,l=t.y,r=t.z,h=t.w,n=2*(l*c-r*a),o=2*(r*e-i*c),v=2*(i*a-l*e);return this.x=e+h*n+l*v-r*o,this.y=a+h*o+r*n-i*v,this.z=c+h*v+i*o-l*n,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,a=this.y,c=this.z,i=t.elements;return this.x=i[0]*e+i[4]*a+i[8]*c,this.y=i[1]*e+i[5]*a+i[9]*c,this.z=i[2]*e+i[6]*a+i[10]*c,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=q1(this.x,t.x,e.x),this.y=q1(this.y,t.y,e.y),this.z=q1(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=q1(this.x,t,e),this.y=q1(this.y,t,e),this.z=q1(this.z,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(q1(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let a=t.x,c=t.y,i=t.z,l=e.x,r=e.y,h=e.z;return this.x=c*h-i*r,this.y=i*l-a*h,this.z=a*r-c*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let a=t.dot(this)/e;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return L6.copy(this).projectOnVector(t),this.sub(L6)}reflect(t){return this.sub(L6.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let a=this.dot(t)/e;return Math.acos(q1(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,a=this.y-t.y,c=this.z-t.z;return e*e+a*a+c*c}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,a){let c=Math.sin(e)*t;return this.x=c*Math.sin(a),this.y=Math.cos(e)*t,this.z=c*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,a){return this.x=t*Math.sin(e),this.y=a,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),c=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=a,this.z=c,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,a=Math.sqrt(1-e*e);return this.x=a*Math.cos(t),this.y=e,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};F7.prototype.isVector3=!0;var B=F7,L6=new B,m8=new o2,k7=class k7{constructor(t,e,a,c,i,l,r,h,n){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,a,c,i,l,r,h,n)}set(t,e,a,c,i,l,r,h,n){let o=this.elements;return o[0]=t,o[1]=c,o[2]=r,o[3]=e,o[4]=i,o[5]=h,o[6]=a,o[7]=l,o[8]=n,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],this}extractBasis(t,e,a){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,c=e.elements,i=this.elements,l=a[0],r=a[3],h=a[6],n=a[1],o=a[4],v=a[7],u=a[2],p=a[5],f=a[8],x=c[0],g=c[3],m=c[6],b=c[1],S=c[4],C=c[7],A=c[2],L=c[5],d=c[8];return i[0]=l*x+r*b+h*A,i[3]=l*g+r*S+h*L,i[6]=l*m+r*C+h*d,i[1]=n*x+o*b+v*A,i[4]=n*g+o*S+v*L,i[7]=n*m+o*C+v*d,i[2]=u*x+p*b+f*A,i[5]=u*g+p*S+f*L,i[8]=u*m+p*C+f*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[1],c=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8];return e*l*o-e*r*n-a*i*o+a*r*h+c*i*n-c*l*h}invert(){let t=this.elements,e=t[0],a=t[1],c=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8],v=o*l-r*n,u=r*h-o*i,p=n*i-l*h,f=e*v+a*u+c*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=v*x,t[1]=(c*n-o*a)*x,t[2]=(r*a-c*l)*x,t[3]=u*x,t[4]=(o*e-c*h)*x,t[5]=(c*i-r*e)*x,t[6]=p*x,t[7]=(a*h-n*e)*x,t[8]=(l*e-a*i)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,a,c,i,l,r){let h=Math.cos(i),n=Math.sin(i);return this.set(a*h,a*n,-a*(h*l+n*r)+l+t,-c*n,c*h,-c*(-n*l+h*r)+r+e,0,0,1),this}scale(t,e){return j3("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(S6.makeScale(t,e)),this}rotate(t){return j3("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(S6.makeRotation(-t)),this}translate(t,e){return j3("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(S6.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,a,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,a=t.elements;for(let c=0;c<9;c++)if(e[c]!==a[c])return!1;return!0}fromArray(t,e=0){for(let a=0;a<9;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}};k7.prototype.isMatrix3=!0;var T1=k7,S6=new T1,p8=new T1().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),g8=new T1().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ft(){let s={enabled:!0,workingColorSpace:Q3,spaces:{},convert:function(c,i,l){return this.enabled===!1||i===l||!i||!l||(this.spaces[i].transfer===$1&&(c.r=C2(c.r),c.g=C2(c.g),c.b=C2(c.b)),this.spaces[i].primaries!==this.spaces[l].primaries&&(c.applyMatrix3(this.spaces[i].toXYZ),c.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===$1&&(c.r=A3(c.r),c.g=A3(c.g),c.b=A3(c.b))),c},workingToColorSpace:function(c,i){return this.convert(c,this.workingColorSpace,i)},colorSpaceToWorking:function(c,i){return this.convert(c,i,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===V2?$3:this.spaces[c].transfer},getToneMappingMode:function(c){return this.spaces[c].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(c,i=this.workingColorSpace){return c.fromArray(this.spaces[i].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,i,l){return c.copy(this.spaces[l].fromXYZ).multiply(this.spaces[i].toXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],a=[.3127,.329];return s.define({[Q3]:{primaries:t,whitePoint:a,transfer:$3,toXYZ:p8,fromXYZ:g8,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:L0},outputColorSpaceConfig:{drawingBufferColorSpace:L0}},[L0]:{primaries:t,whitePoint:a,transfer:$1,toXYZ:p8,fromXYZ:g8,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:L0}}}),s}var G1=Ft();function C2(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function A3(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var m3,o5=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{m3===void 0&&(m3=t4("canvas")),m3.width=t.width,m3.height=t.height;let c=m3.getContext("2d");t instanceof ImageData?c.putImageData(t,0,0):c.drawImage(t,0,0,t.width,t.height),a=m3}return a.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=t4("canvas");e.width=t.width,e.height=t.height;let a=e.getContext("2d");a.drawImage(t,0,0,t.width,t.height);let c=a.getImageData(0,0,t.width,t.height),i=c.data;for(let l=0;l<i.length;l++)i[l]=C2(i[l]/255)*255;return a.putImageData(c,0,0),e}else if(t.data){let e=t.data.slice(0);for(let a=0;a<e.length;a++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[a]=Math.floor(C2(e[a]/255)*255):e[a]=C2(e[a]);return{data:e,width:t.width,height:t.height}}else return _1("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kt=0,V3=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kt++}),this.uuid=I3(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let a={uuid:this.uuid,url:""},c=this.data;if(c!==null){let i;if(Array.isArray(c)){i=[];for(let l=0,r=c.length;l<r;l++)c[l].isDataTexture?i.push(_6(c[l].image)):i.push(_6(c[l]))}else i=_6(c);a.url=i}return e||(t.images[this.uuid]=a),a}};function _6(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?o5.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(_1("Texture: Unable to serialize Texture."),{})}var Zt=0,H6=new B,R0=class s extends n2{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,a=r2,c=r2,i=D0,l=_2,r=c2,h=I0,n=s.DEFAULT_ANISOTROPY,o=V2){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zt++}),this.uuid=I3(),this.name="",this.source=new V3(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=a,this.wrapT=c,this.magFilter=i,this.minFilter=l,this.anisotropy=n,this.format=r,this.internalFormat=null,this.type=h,this.offset=new W1(0,0),this.repeat=new W1(1,1),this.center=new W1(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new T1,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(H6).x}get height(){return this.source.getSize(H6).y}get depth(){return this.source.getSize(H6).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let a=t[e];if(a===void 0){_1(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let c=this[e];if(c===void 0){_1(`Texture.setValues(): property '${e}' does not exist.`);continue}c&&a&&c.isVector2&&a.isVector2||c&&a&&c.isVector3&&a.isVector3||c&&a&&c.isMatrix3&&a.isMatrix3?c.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),e||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==u7)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case r5:t.x=t.x-Math.floor(t.x);break;case r2:t.x=t.x<0?0:1;break;case h5:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case r5:t.y=t.y-Math.floor(t.y);break;case r2:t.y=t.y<0?0:1;break;case h5:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};R0.DEFAULT_IMAGE=null;R0.DEFAULT_MAPPING=u7;R0.DEFAULT_ANISOTROPY=1;var Z7=class Z7{constructor(t=0,e=0,a=0,c=1){this.x=t,this.y=e,this.z=a,this.w=c}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,a,c){return this.x=t,this.y=e,this.z=a,this.w=c,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,a=this.y,c=this.z,i=this.w,l=t.elements;return this.x=l[0]*e+l[4]*a+l[8]*c+l[12]*i,this.y=l[1]*e+l[5]*a+l[9]*c+l[13]*i,this.z=l[2]*e+l[6]*a+l[10]*c+l[14]*i,this.w=l[3]*e+l[7]*a+l[11]*c+l[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,a,c,i,h=t.elements,n=h[0],o=h[4],v=h[8],u=h[1],p=h[5],f=h[9],x=h[2],g=h[6],m=h[10];if(Math.abs(o-u)<.01&&Math.abs(v-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(o+u)<.1&&Math.abs(v+x)<.1&&Math.abs(f+g)<.1&&Math.abs(n+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(n+1)/2,C=(p+1)/2,A=(m+1)/2,L=(o+u)/4,d=(v+x)/4,w=(f+g)/4;return S>C&&S>A?S<.01?(a=0,c=.707106781,i=.707106781):(a=Math.sqrt(S),c=L/a,i=d/a):C>A?C<.01?(a=.707106781,c=0,i=.707106781):(c=Math.sqrt(C),a=L/c,i=w/c):A<.01?(a=.707106781,c=.707106781,i=0):(i=Math.sqrt(A),a=d/i,c=w/i),this.set(a,c,i,e),this}let b=Math.sqrt((g-f)*(g-f)+(v-x)*(v-x)+(u-o)*(u-o));return Math.abs(b)<.001&&(b=1),this.x=(g-f)/b,this.y=(v-x)/b,this.z=(u-o)/b,this.w=Math.acos((n+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=q1(this.x,t.x,e.x),this.y=q1(this.y,t.y,e.y),this.z=q1(this.z,t.z,e.z),this.w=q1(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=q1(this.x,t,e),this.y=q1(this.y,t,e),this.z=q1(this.z,t,e),this.w=q1(this.w,t,e),this}clampLength(t,e){let a=this.length();return this.divideScalar(a||1).multiplyScalar(q1(a,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,a){return this.x=t.x+(e.x-t.x)*a,this.y=t.y+(e.y-t.y)*a,this.z=t.z+(e.z-t.z)*a,this.w=t.w+(e.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Z7.prototype.isVector4=!0;var o0=Z7,u5=class extends n2{constructor(t=1,e=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:D0,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=a.depth,this.scissor=new o0(0,0,t,e),this.scissorTest=!1,this.viewport=new o0(0,0,t,e),this.textures=[];let c=a.count;for(let i=0;i<c;i++)this.textures[i]=new R0({width:t,height:e,depth:a.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveColorBuffer=a.resolveColorBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this.storeMultisampledColorBuffer=a.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=a.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=a.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:D0,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,a=1){if(this.width!==t||this.height!==e||this.depth!==a){this.width=t,this.height=e,this.depth=a;for(let c=0,i=this.textures.length;c<i;c++)this.textures[c].image.width=t,this.textures[c].image.height=e,this.textures[c].image.depth=a,this.textures[c].isData3DTexture!==!0&&(this.textures[c].isArrayTexture=this.textures[c].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,a=t.textures.length;e<a;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let c=Object.assign({},t.textures[e].image);this.textures[e].source=new V3(c)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},G0=class extends u5{constructor(t=1,e=1,a={}){super(t,e,a),this.isWebGLRenderTarget=!0}},e4=class extends R0{constructor(t=null,e=1,a=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:a,depth:c},this.magFilter=y0,this.minFilter=y0,this.wrapR=r2,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var m5=class extends R0{constructor(t=null,e=1,a=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:a,depth:c},this.magFilter=y0,this.minFilter=y0,this.wrapR=r2,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var E5=class E5{constructor(t,e,a,c,i,l,r,h,n,o,v,u,p,f,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,a,c,i,l,r,h,n,o,v,u,p,f,x,g)}set(t,e,a,c,i,l,r,h,n,o,v,u,p,f,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=a,m[12]=c,m[1]=i,m[5]=l,m[9]=r,m[13]=h,m[2]=n,m[6]=o,m[10]=v,m[14]=u,m[3]=p,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new E5().fromArray(this.elements)}copy(t){let e=this.elements,a=t.elements;return e[0]=a[0],e[1]=a[1],e[2]=a[2],e[3]=a[3],e[4]=a[4],e[5]=a[5],e[6]=a[6],e[7]=a[7],e[8]=a[8],e[9]=a[9],e[10]=a[10],e[11]=a[11],e[12]=a[12],e[13]=a[13],e[14]=a[14],e[15]=a[15],this}copyPosition(t){let e=this.elements,a=t.elements;return e[12]=a[12],e[13]=a[13],e[14]=a[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,a){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,e,a){return this.set(t.x,e.x,a.x,0,t.y,e.y,a.y,0,t.z,e.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,a=t.elements,c=1/p3.setFromMatrixColumn(t,0).length(),i=1/p3.setFromMatrixColumn(t,1).length(),l=1/p3.setFromMatrixColumn(t,2).length();return e[0]=a[0]*c,e[1]=a[1]*c,e[2]=a[2]*c,e[3]=0,e[4]=a[4]*i,e[5]=a[5]*i,e[6]=a[6]*i,e[7]=0,e[8]=a[8]*l,e[9]=a[9]*l,e[10]=a[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,a=t.x,c=t.y,i=t.z,l=Math.cos(a),r=Math.sin(a),h=Math.cos(c),n=Math.sin(c),o=Math.cos(i),v=Math.sin(i);if(t.order==="XYZ"){let u=l*o,p=l*v,f=r*o,x=r*v;e[0]=h*o,e[4]=-h*v,e[8]=n,e[1]=p+f*n,e[5]=u-x*n,e[9]=-r*h,e[2]=x-u*n,e[6]=f+p*n,e[10]=l*h}else if(t.order==="YXZ"){let u=h*o,p=h*v,f=n*o,x=n*v;e[0]=u+x*r,e[4]=f*r-p,e[8]=l*n,e[1]=l*v,e[5]=l*o,e[9]=-r,e[2]=p*r-f,e[6]=x+u*r,e[10]=l*h}else if(t.order==="ZXY"){let u=h*o,p=h*v,f=n*o,x=n*v;e[0]=u-x*r,e[4]=-l*v,e[8]=f+p*r,e[1]=p+f*r,e[5]=l*o,e[9]=x-u*r,e[2]=-l*n,e[6]=r,e[10]=l*h}else if(t.order==="ZYX"){let u=l*o,p=l*v,f=r*o,x=r*v;e[0]=h*o,e[4]=f*n-p,e[8]=u*n+x,e[1]=h*v,e[5]=x*n+u,e[9]=p*n-f,e[2]=-n,e[6]=r*h,e[10]=l*h}else if(t.order==="YZX"){let u=l*h,p=l*n,f=r*h,x=r*n;e[0]=h*o,e[4]=x-u*v,e[8]=f*v+p,e[1]=v,e[5]=l*o,e[9]=-r*o,e[2]=-n*o,e[6]=p*v+f,e[10]=u-x*v}else if(t.order==="XZY"){let u=l*h,p=l*n,f=r*h,x=r*n;e[0]=h*o,e[4]=-v,e[8]=n*o,e[1]=u*v+x,e[5]=l*o,e[9]=p*v-f,e[2]=f*v-p,e[6]=r*o,e[10]=x*v+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dt,t,Rt)}lookAt(t,e,a){let c=this.elements;return O0.subVectors(t,e),O0.lengthSq()===0&&(O0.z=1),O0.normalize(),F2.crossVectors(a,O0),F2.lengthSq()===0&&(Math.abs(a.z)===1?O0.x+=1e-4:O0.z+=1e-4,O0.normalize(),F2.crossVectors(a,O0)),F2.normalize(),T4.crossVectors(O0,F2),c[0]=F2.x,c[4]=T4.x,c[8]=O0.x,c[1]=F2.y,c[5]=T4.y,c[9]=O0.y,c[2]=F2.z,c[6]=T4.z,c[10]=O0.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let a=t.elements,c=e.elements,i=this.elements,l=a[0],r=a[4],h=a[8],n=a[12],o=a[1],v=a[5],u=a[9],p=a[13],f=a[2],x=a[6],g=a[10],m=a[14],b=a[3],S=a[7],C=a[11],A=a[15],L=c[0],d=c[4],w=c[8],F=c[12],_=c[1],k=c[5],Z=c[9],O=c[13],V=c[2],U=c[6],W=c[10],I=c[14],e1=c[3],G=c[7],Q=c[11],$=c[15];return i[0]=l*L+r*_+h*V+n*e1,i[4]=l*d+r*k+h*U+n*G,i[8]=l*w+r*Z+h*W+n*Q,i[12]=l*F+r*O+h*I+n*$,i[1]=o*L+v*_+u*V+p*e1,i[5]=o*d+v*k+u*U+p*G,i[9]=o*w+v*Z+u*W+p*Q,i[13]=o*F+v*O+u*I+p*$,i[2]=f*L+x*_+g*V+m*e1,i[6]=f*d+x*k+g*U+m*G,i[10]=f*w+x*Z+g*W+m*Q,i[14]=f*F+x*O+g*I+m*$,i[3]=b*L+S*_+C*V+A*e1,i[7]=b*d+S*k+C*U+A*G,i[11]=b*w+S*Z+C*W+A*Q,i[15]=b*F+S*O+C*I+A*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],a=t[4],c=t[8],i=t[12],l=t[1],r=t[5],h=t[9],n=t[13],o=t[2],v=t[6],u=t[10],p=t[14],f=t[3],x=t[7],g=t[11],m=t[15],b=h*p-n*u,S=r*p-n*v,C=r*u-h*v,A=l*p-n*o,L=l*u-h*o,d=l*v-r*o;return e*(x*b-g*S+m*C)-a*(f*b-g*A+m*L)+c*(f*S-x*A+m*d)-i*(f*C-x*L+g*d)}determinantAffine(){let t=this.elements,e=t[0],a=t[4],c=t[8],i=t[1],l=t[5],r=t[9],h=t[2],n=t[6],o=t[10];return e*(l*o-r*n)-a*(i*o-r*h)+c*(i*n-l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,a){let c=this.elements;return t.isVector3?(c[12]=t.x,c[13]=t.y,c[14]=t.z):(c[12]=t,c[13]=e,c[14]=a),this}invert(){let t=this.elements,e=t[0],a=t[1],c=t[2],i=t[3],l=t[4],r=t[5],h=t[6],n=t[7],o=t[8],v=t[9],u=t[10],p=t[11],f=t[12],x=t[13],g=t[14],m=t[15],b=e*r-a*l,S=e*h-c*l,C=e*n-i*l,A=a*h-c*r,L=a*n-i*r,d=c*n-i*h,w=o*x-v*f,F=o*g-u*f,_=o*m-p*f,k=v*g-u*x,Z=v*m-p*x,O=u*m-p*g,V=b*O-S*Z+C*k+A*_-L*F+d*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/V;return t[0]=(r*O-h*Z+n*k)*U,t[1]=(c*Z-a*O-i*k)*U,t[2]=(x*d-g*L+m*A)*U,t[3]=(u*L-v*d-p*A)*U,t[4]=(h*_-l*O-n*F)*U,t[5]=(e*O-c*_+i*F)*U,t[6]=(g*C-f*d-m*S)*U,t[7]=(o*d-u*C+p*S)*U,t[8]=(l*Z-r*_+n*w)*U,t[9]=(a*_-e*Z-i*w)*U,t[10]=(f*L-x*C+m*b)*U,t[11]=(v*C-o*L-p*b)*U,t[12]=(r*F-l*k-h*w)*U,t[13]=(e*k-a*F+c*w)*U,t[14]=(x*S-f*A-g*b)*U,t[15]=(o*A-v*S+u*b)*U,this}scale(t){let e=this.elements,a=t.x,c=t.y,i=t.z;return e[0]*=a,e[4]*=c,e[8]*=i,e[1]*=a,e[5]*=c,e[9]*=i,e[2]*=a,e[6]*=c,e[10]*=i,e[3]*=a,e[7]*=c,e[11]*=i,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],c=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,a,c))}makeTranslation(t,e,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,a,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,e,-a,0,0,a,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,0,a,0,0,1,0,0,-a,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),a=Math.sin(t);return this.set(e,-a,0,0,a,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let a=Math.cos(e),c=Math.sin(e),i=1-a,l=t.x,r=t.y,h=t.z,n=i*l,o=i*r;return this.set(n*l+a,n*r-c*h,n*h+c*r,0,n*r+c*h,o*r+a,o*h-c*l,0,n*h-c*r,o*h+c*l,i*h*h+a,0,0,0,0,1),this}makeScale(t,e,a){return this.set(t,0,0,0,0,e,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,e,a,c,i,l){return this.set(1,a,i,0,t,1,l,0,e,c,1,0,0,0,0,1),this}compose(t,e,a){let c=this.elements,i=e._x,l=e._y,r=e._z,h=e._w,n=i+i,o=l+l,v=r+r,u=i*n,p=i*o,f=i*v,x=l*o,g=l*v,m=r*v,b=h*n,S=h*o,C=h*v,A=a.x,L=a.y,d=a.z;return c[0]=(1-(x+m))*A,c[1]=(p+C)*A,c[2]=(f-S)*A,c[3]=0,c[4]=(p-C)*L,c[5]=(1-(u+m))*L,c[6]=(g+b)*L,c[7]=0,c[8]=(f+S)*d,c[9]=(g-b)*d,c[10]=(1-(u+x))*d,c[11]=0,c[12]=t.x,c[13]=t.y,c[14]=t.z,c[15]=1,this}decompose(t,e,a){let c=this.elements;t.x=c[12],t.y=c[13],t.z=c[14];let i=this.determinantAffine();if(i===0)return a.set(1,1,1),e.identity(),this;let l=p3.set(c[0],c[1],c[2]).length(),r=p3.set(c[4],c[5],c[6]).length(),h=p3.set(c[8],c[9],c[10]).length();i<0&&(l=-l),J0.copy(this);let n=1/l,o=1/r,v=1/h;return J0.elements[0]*=n,J0.elements[1]*=n,J0.elements[2]*=n,J0.elements[4]*=o,J0.elements[5]*=o,J0.elements[6]*=o,J0.elements[8]*=v,J0.elements[9]*=v,J0.elements[10]*=v,e.setFromRotationMatrix(J0),a.x=l,a.y=r,a.z=h,this}makePerspective(t,e,a,c,i,l,r=X0,h=!1){let n=this.elements,o=2*i/(e-t),v=2*i/(a-c),u=(e+t)/(e-t),p=(a+c)/(a-c),f,x;if(h)f=i/(l-i),x=l*i/(l-i);else if(r===X0)f=-(l+i)/(l-i),x=-2*l*i/(l-i);else if(r===S3)f=-l/(l-i),x=-l*i/(l-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return n[0]=o,n[4]=0,n[8]=u,n[12]=0,n[1]=0,n[5]=v,n[9]=p,n[13]=0,n[2]=0,n[6]=0,n[10]=f,n[14]=x,n[3]=0,n[7]=0,n[11]=-1,n[15]=0,this}makeOrthographic(t,e,a,c,i,l,r=X0,h=!1){let n=this.elements,o=2/(e-t),v=2/(a-c),u=-(e+t)/(e-t),p=-(a+c)/(a-c),f,x;if(h)f=1/(l-i),x=l/(l-i);else if(r===X0)f=-2/(l-i),x=-(l+i)/(l-i);else if(r===S3)f=-1/(l-i),x=-i/(l-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return n[0]=o,n[4]=0,n[8]=0,n[12]=u,n[1]=0,n[5]=v,n[9]=0,n[13]=p,n[2]=0,n[6]=0,n[10]=f,n[14]=x,n[3]=0,n[7]=0,n[11]=0,n[15]=1,this}equals(t){let e=this.elements,a=t.elements;for(let c=0;c<16;c++)if(e[c]!==a[c])return!1;return!0}fromArray(t,e=0){for(let a=0;a<16;a++)this.elements[a]=t[a+e];return this}toArray(t=[],e=0){let a=this.elements;return t[e]=a[0],t[e+1]=a[1],t[e+2]=a[2],t[e+3]=a[3],t[e+4]=a[4],t[e+5]=a[5],t[e+6]=a[6],t[e+7]=a[7],t[e+8]=a[8],t[e+9]=a[9],t[e+10]=a[10],t[e+11]=a[11],t[e+12]=a[12],t[e+13]=a[13],t[e+14]=a[14],t[e+15]=a[15],t}};E5.prototype.isMatrix4=!0;var h0=E5,p3=new B,J0=new h0,Dt=new B(0,0,0),Rt=new B(1,1,1),F2=new B,T4=new B,O0=new B,v8=new h0,d8=new o2,A2=class s{constructor(t=0,e=0,a=0,c=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=a,this._order=c}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,a,c=this._order){return this._x=t,this._y=e,this._z=a,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,a=!0){let c=t.elements,i=c[0],l=c[4],r=c[8],h=c[1],n=c[5],o=c[9],v=c[2],u=c[6],p=c[10];switch(e){case"XYZ":this._y=Math.asin(q1(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-o,p),this._z=Math.atan2(-l,i)):(this._x=Math.atan2(u,n),this._z=0);break;case"YXZ":this._x=Math.asin(-q1(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(h,n)):(this._y=Math.atan2(-v,i),this._z=0);break;case"ZXY":this._x=Math.asin(q1(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-v,p),this._z=Math.atan2(-l,n)):(this._y=0,this._z=Math.atan2(h,i));break;case"ZYX":this._y=Math.asin(-q1(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(h,i)):(this._x=0,this._z=Math.atan2(-l,n));break;case"YZX":this._z=Math.asin(q1(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-o,n),this._y=Math.atan2(-v,i)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-q1(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(u,n),this._y=Math.atan2(r,i)):(this._x=Math.atan2(-o,p),this._y=0);break;default:_1("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,a){return v8.makeRotationFromQuaternion(t),this.setFromRotationMatrix(v8,e,a)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return d8.setFromEuler(this),this.setFromQuaternion(d8,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};A2.DEFAULT_ORDER="XYZ";var a4=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pt=0,f8=new B,g3=new o2,z2=new h0,F4=new B,G3=new B,Bt=new B,It=new o2,z8=new B(1,0,0),M8=new B(0,1,0),b8=new B(0,0,1),x8={type:"added"},Nt={type:"removed"},v3={type:"childadded",child:null},V6={type:"childremoved",child:null},E0=class s extends n2{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pt++}),this.uuid=I3(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new B,e=new A2,a=new o2,c=new B(1,1,1);function i(){a.setFromEuler(e,!1)}function l(){e.setFromQuaternion(a,void 0,!1)}e._onChange(i),a._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new h0},normalMatrix:{value:new T1}}),this.matrix=new h0,this.matrixWorld=new h0,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new a4,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return g3.setFromAxisAngle(t,e),this.quaternion.multiply(g3),this}rotateOnWorldAxis(t,e){return g3.setFromAxisAngle(t,e),this.quaternion.premultiply(g3),this}rotateX(t){return this.rotateOnAxis(z8,t)}rotateY(t){return this.rotateOnAxis(M8,t)}rotateZ(t){return this.rotateOnAxis(b8,t)}translateOnAxis(t,e){return f8.copy(t).applyQuaternion(this.quaternion),this.position.add(f8.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(z8,t)}translateY(t){return this.translateOnAxis(M8,t)}translateZ(t){return this.translateOnAxis(b8,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(z2.copy(this.matrixWorld).invert())}lookAt(t,e,a){t.isVector3?F4.copy(t):F4.set(t,e,a);let c=this.parent;this.updateWorldMatrix(!0,!1),G3.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?z2.lookAt(G3,F4,this.up):z2.lookAt(F4,G3,this.up),this.quaternion.setFromRotationMatrix(z2),c&&(z2.extractRotation(c.matrixWorld),g3.setFromRotationMatrix(z2),this.quaternion.premultiply(g3.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(E1("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(x8),v3.child=t,this.dispatchEvent(v3),v3.child=null):E1("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nt),V6.child=t,this.dispatchEvent(V6),V6.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),z2.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),z2.multiply(t.parent.matrixWorld)),t.applyMatrix4(z2),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(x8),v3.child=t,this.dispatchEvent(v3),v3.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let a=0,c=this.children.length;a<c;a++){let l=this.children[a].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,a=[]){this[t]===e&&a.push(this);let c=this.children;for(let i=0,l=c.length;i<l;i++)c[i].getObjectsByProperty(t,e,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(G3,t,Bt),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(G3,It,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let a=0,c=e.length;a<c;a++)e[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let a=0,c=e.length;a<c;a++)e[a].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,a=t.y,c=t.z,i=this.matrix.elements;i[12]+=e-i[0]*e-i[4]*a-i[8]*c,i[13]+=a-i[1]*e-i[5]*a-i[9]*c,i[14]+=c-i[2]*e-i[6]*a-i[10]*c}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let a=0,c=e.length;a<c;a++)e[a].updateMatrixWorld(t)}updateWorldMatrix(t,e,a=!1){let c=this.parent;if(t===!0&&c!==null&&c.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),e===!0){let i=this.children;for(let l=0,r=i.length;l<r;l++)i[l].updateWorldMatrix(!1,!0,a)}}toJSON(t){let e=t===void 0||typeof t=="string",a={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let c={};c.uuid=this.uuid,c.type=this.type,c.name=this.name,c.castShadow=this.castShadow,c.receiveShadow=this.receiveShadow,c.visible=this.visible,c.frustumCulled=this.frustumCulled,c.renderOrder=this.renderOrder,c.static=this.static,c.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.pivot!==null&&(c.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(c.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(c.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),c.instanceInfo=this._instanceInfo.map(r=>({...r})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(t),c.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(c.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(c.boundingBox=this.boundingBox.toJSON()));function i(r,h){return r[h.uuid]===void 0&&(r[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=i(t.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let h=r.shapes;if(Array.isArray(h))for(let n=0,o=h.length;n<o;n++){let v=h[n];i(t.shapes,v)}else i(t.shapes,h)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let h=0,n=this.material.length;h<n;h++)r.push(i(t.materials,this.material[h]));c.material=r}else c.material=i(t.materials,this.material);if(this.children.length>0){c.children=[];for(let r=0;r<this.children.length;r++)c.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){c.animations=[];for(let r=0;r<this.animations.length;r++){let h=this.animations[r];c.animations.push(i(t.animations,h))}}if(e){let r=l(t.geometries),h=l(t.materials),n=l(t.textures),o=l(t.images),v=l(t.shapes),u=l(t.skeletons),p=l(t.animations),f=l(t.nodes);r.length>0&&(a.geometries=r),h.length>0&&(a.materials=h),n.length>0&&(a.textures=n),o.length>0&&(a.images=o),v.length>0&&(a.shapes=v),u.length>0&&(a.skeletons=u),p.length>0&&(a.animations=p),f.length>0&&(a.nodes=f)}return a.object=c,a;function l(r){let h=[];for(let n in r){let o=r[n];delete o.metadata,h.push(o)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let a=0;a<t.children.length;a++){let c=t.children[a];this.add(c.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};E0.DEFAULT_UP=new B(0,1,0);E0.DEFAULT_MATRIX_AUTO_UPDATE=!0;E0.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var j0=class extends E0{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ot={type:"move"},E3=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new j0,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new j0,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new j0,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let a of t.hand.values())this._getHandJoint(e,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,a){let c=null,i=null,l=null,r=this._targetRay,h=this._grip,n=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(n&&t.hand){l=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,a),m=this._getHandJoint(n,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let o=n.joints["index-finger-tip"],v=n.joints["thumb-tip"],u=o.position.distanceTo(v.position),p=.02,f=.005;n.inputState.pinching&&u>p+f?(n.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!n.inputState.pinching&&u<=p-f&&(n.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,a),i!==null&&(h.matrix.fromArray(i.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,i.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(i.linearVelocity)):h.hasLinearVelocity=!1,i.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(i.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(c=e.getPose(t.targetRaySpace,a),c===null&&i!==null&&(c=i),c!==null&&(r.matrix.fromArray(c.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,c.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(c.linearVelocity)):r.hasLinearVelocity=!1,c.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(c.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Ot)))}return r!==null&&(r.visible=c!==null),h!==null&&(h.visible=i!==null),n!==null&&(n.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let a=new j0;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[e.jointName]=a,t.add(a)}return t.joints[e.jointName]}},M9={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},k2={h:0,s:0,l:0},k4={h:0,s:0,l:0};function E6(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var R1=class{constructor(t,e,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,a)}set(t,e,a){if(e===void 0&&a===void 0){let c=t;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(t,e,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=L0){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,G1.colorSpaceToWorking(this,e),this}setRGB(t,e,a,c=G1.workingColorSpace){return this.r=t,this.g=e,this.b=a,G1.colorSpaceToWorking(this,c),this}setHSL(t,e,a,c=G1.workingColorSpace){if(t=y7(t,1),e=q1(e,0,1),a=q1(a,0,1),e===0)this.r=this.g=this.b=a;else{let i=a<=.5?a*(1+e):a+e-a*e,l=2*a-i;this.r=E6(l,i,t+1/3),this.g=E6(l,i,t),this.b=E6(l,i,t-1/3)}return G1.colorSpaceToWorking(this,c),this}setStyle(t,e=L0){function a(i){i!==void 0&&parseFloat(i)<1&&_1("Color: Alpha component of "+t+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(t)){let i,l=c[1],r=c[2];switch(l){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return a(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return a(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,e);break;case"hsl":case"hsla":if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return a(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:_1("Color: Unknown color model "+t)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(t)){let i=c[1],l=i.length;if(l===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(i,16),e);_1("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=L0){let a=M9[t.toLowerCase()];return a!==void 0?this.setHex(a,e):_1("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=C2(t.r),this.g=C2(t.g),this.b=C2(t.b),this}copyLinearToSRGB(t){return this.r=A3(t.r),this.g=A3(t.g),this.b=A3(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=L0){return G1.workingToColorSpace(V0.copy(this),t),Math.round(q1(V0.r*255,0,255))*65536+Math.round(q1(V0.g*255,0,255))*256+Math.round(q1(V0.b*255,0,255))}getHexString(t=L0){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=G1.workingColorSpace){G1.workingToColorSpace(V0.copy(this),e);let a=V0.r,c=V0.g,i=V0.b,l=Math.max(a,c,i),r=Math.min(a,c,i),h,n,o=(r+l)/2;if(r===l)h=0,n=0;else{let v=l-r;switch(n=o<=.5?v/(l+r):v/(2-l-r),l){case a:h=(c-i)/v+(c<i?6:0);break;case c:h=(i-a)/v+2;break;case i:h=(a-c)/v+4;break}h/=6}return t.h=h,t.s=n,t.l=o,t}getRGB(t,e=G1.workingColorSpace){return G1.workingToColorSpace(V0.copy(this),e),t.r=V0.r,t.g=V0.g,t.b=V0.b,t}getStyle(t=L0){G1.workingToColorSpace(V0.copy(this),t);let e=V0.r,a=V0.g,c=V0.b;return t!==L0?`color(${t} ${e.toFixed(3)} ${a.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(a*255)},${Math.round(c*255)})`}offsetHSL(t,e,a){return this.getHSL(k2),this.setHSL(k2.h+t,k2.s+e,k2.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,a){return this.r=t.r+(e.r-t.r)*a,this.g=t.g+(e.g-t.g)*a,this.b=t.b+(e.b-t.b)*a,this}lerpHSL(t,e){this.getHSL(k2),t.getHSL(k4);let a=K3(k2.h,k4.h,e),c=K3(k2.s,k4.s,e),i=K3(k2.l,k4.l,e);return this.setHSL(a,c,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,a=this.g,c=this.b,i=t.elements;return this.r=i[0]*e+i[3]*a+i[6]*c,this.g=i[1]*e+i[4]*a+i[7]*c,this.b=i[2]*e+i[5]*a+i[8]*c,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},V0=new R1;R1.NAMES=M9;var s4=class extends E0{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new A2,this.environmentIntensity=1,this.environmentRotation=new A2,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Q0=new B,M2=new B,T6=new B,b2=new B,d3=new B,f3=new B,w8=new B,F6=new B,k6=new B,Z6=new B,D6=new o0,R6=new o0,P6=new o0,P2=class s{constructor(t=new B,e=new B,a=new B){this.a=t,this.b=e,this.c=a}static getNormal(t,e,a,c){c.subVectors(a,e),Q0.subVectors(t,e),c.cross(Q0);let i=c.lengthSq();return i>0?c.multiplyScalar(1/Math.sqrt(i)):c.set(0,0,0)}static getBarycoord(t,e,a,c,i){Q0.subVectors(c,e),M2.subVectors(a,e),T6.subVectors(t,e);let l=Q0.dot(Q0),r=Q0.dot(M2),h=Q0.dot(T6),n=M2.dot(M2),o=M2.dot(T6),v=l*n-r*r;if(v===0)return i.set(0,0,0),null;let u=1/v,p=(n*h-r*o)*u,f=(l*o-r*h)*u;return i.set(1-p-f,f,p)}static containsPoint(t,e,a,c){return this.getBarycoord(t,e,a,c,b2)===null?!1:b2.x>=0&&b2.y>=0&&b2.x+b2.y<=1}static getInterpolation(t,e,a,c,i,l,r,h){return this.getBarycoord(t,e,a,c,b2)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(i,b2.x),h.addScaledVector(l,b2.y),h.addScaledVector(r,b2.z),h)}static getInterpolatedAttribute(t,e,a,c,i,l){return D6.setScalar(0),R6.setScalar(0),P6.setScalar(0),D6.fromBufferAttribute(t,e),R6.fromBufferAttribute(t,a),P6.fromBufferAttribute(t,c),l.setScalar(0),l.addScaledVector(D6,i.x),l.addScaledVector(R6,i.y),l.addScaledVector(P6,i.z),l}static isFrontFacing(t,e,a,c){return Q0.subVectors(a,e),M2.subVectors(t,e),Q0.cross(M2).dot(c)<0}set(t,e,a){return this.a.copy(t),this.b.copy(e),this.c.copy(a),this}setFromPointsAndIndices(t,e,a,c){return this.a.copy(t[e]),this.b.copy(t[a]),this.c.copy(t[c]),this}setFromAttributeAndIndices(t,e,a,c){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,c),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Q0.subVectors(this.c,this.b),M2.subVectors(this.a,this.b),Q0.cross(M2).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,a,c,i){return s.getInterpolation(t,this.a,this.b,this.c,e,a,c,i)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let a=this.a,c=this.b,i=this.c,l,r;d3.subVectors(c,a),f3.subVectors(i,a),F6.subVectors(t,a);let h=d3.dot(F6),n=f3.dot(F6);if(h<=0&&n<=0)return e.copy(a);k6.subVectors(t,c);let o=d3.dot(k6),v=f3.dot(k6);if(o>=0&&v<=o)return e.copy(c);let u=h*v-o*n;if(u<=0&&h>=0&&o<=0&&h-o>0)return l=h/(h-o),e.copy(a).addScaledVector(d3,l);Z6.subVectors(t,i);let p=d3.dot(Z6),f=f3.dot(Z6);if(f>=0&&p<=f)return e.copy(i);let x=p*n-h*f;if(x<=0&&n>=0&&f<=0)return r=n/(n-f),e.copy(a).addScaledVector(f3,r);let g=o*f-p*v;if(g<=0&&v-o>=0&&p-f>=0)return w8.subVectors(i,c),r=(v-o)/(v-o+(p-f)),e.copy(c).addScaledVector(w8,r);let m=1/(g+x+u);return l=x*m,r=u*m,e.copy(a).addScaledVector(d3,l).addScaledVector(f3,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},B2=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e+=3)this.expandByPoint($0.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,a=t.count;e<a;e++)this.expandByPoint($0.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let a=$0.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let a=t.geometry;if(a!==void 0){let i=a.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,r=i.count;l<r;l++)t.isMesh===!0?t.getVertexPosition(l,$0):$0.fromBufferAttribute(i,l),$0.applyMatrix4(t.matrixWorld),this.expandByPoint($0);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Z4.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Z4.copy(a.boundingBox)),Z4.applyMatrix4(t.matrixWorld),this.union(Z4)}let c=t.children;for(let i=0,l=c.length;i<l;i++)this.expandByObject(c[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$0),$0.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,a;return t.normal.x>0?(e=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),e<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(q3),D4.subVectors(this.max,q3),z3.subVectors(t.a,q3),M3.subVectors(t.b,q3),b3.subVectors(t.c,q3),Z2.subVectors(M3,z3),D2.subVectors(b3,M3),t3.subVectors(z3,b3);let e=[0,-Z2.z,Z2.y,0,-D2.z,D2.y,0,-t3.z,t3.y,Z2.z,0,-Z2.x,D2.z,0,-D2.x,t3.z,0,-t3.x,-Z2.y,Z2.x,0,-D2.y,D2.x,0,-t3.y,t3.x,0];return!B6(e,z3,M3,b3,D4)||(e=[1,0,0,0,1,0,0,0,1],!B6(e,z3,M3,b3,D4))?!1:(R4.crossVectors(Z2,D2),e=[R4.x,R4.y,R4.z],B6(e,z3,M3,b3,D4))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$0).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($0).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(x2[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),x2[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),x2[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),x2[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),x2[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),x2[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),x2[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),x2[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(x2),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},x2=[new B,new B,new B,new B,new B,new B,new B,new B],$0=new B,Z4=new B2,z3=new B,M3=new B,b3=new B,Z2=new B,D2=new B,t3=new B,q3=new B,D4=new B,R4=new B,e3=new B;function B6(s,t,e,a,c){for(let i=0,l=s.length-3;i<=l;i+=3){e3.fromArray(s,i);let r=c.x*Math.abs(e3.x)+c.y*Math.abs(e3.y)+c.z*Math.abs(e3.z),h=t.dot(e3),n=e.dot(e3),o=a.dot(e3);if(Math.max(-Math.max(h,n,o),Math.min(h,n,o))>r)return!1}return!0}var f0=new B,P4=new W1,Ut=0,h2=class extends n2{constructor(t,e,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ut++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=a,this.usage=m9,this.updateRanges=[],this.gpuType=a2,this.version=0,this._normalizationScale=t!==void 0?L7(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,a){t*=this.itemSize,a*=e.itemSize;for(let c=0,i=this.itemSize;c<i;c++)this.array[t+c]=e.array[a+c];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,a=this.count;e<a;e++)P4.fromBufferAttribute(this,e),P4.applyMatrix3(t),this.setXY(e,P4.x,P4.y);else if(this.itemSize===3)for(let e=0,a=this.count;e<a;e++)f0.fromBufferAttribute(this,e),f0.applyMatrix3(t),this.setXYZ(e,f0.x,f0.y,f0.z);return this}applyMatrix4(t){for(let e=0,a=this.count;e<a;e++)f0.fromBufferAttribute(this,e),f0.applyMatrix4(t),this.setXYZ(e,f0.x,f0.y,f0.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)f0.fromBufferAttribute(this,e),f0.applyNormalMatrix(t),this.setXYZ(e,f0.x,f0.y,f0.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)f0.fromBufferAttribute(this,e),f0.transformDirection(t),this.setXYZ(e,f0.x,f0.y,f0.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let a=this.array[t*this.itemSize+e];return this.normalized&&(a=this._denormalize(a)),a}setComponent(t,e,a){return this.normalized&&(a=this._normalize(a)),this.array[t*this.itemSize+e]=a,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=a,this}setXYZ(t,e,a,c){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),c=this._normalize(c)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=c,this}setXYZW(t,e,a,c,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),a=this._normalize(a),c=this._normalize(c),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=c,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):f9(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):z9(t,this.array)}};var c4=class extends h2{constructor(t,e,a){super(new Uint16Array(t),e,a)}};var i4=class extends h2{constructor(t,e,a){super(new Uint32Array(t),e,a)}};var n0=class extends h2{constructor(t,e,a){super(new Float32Array(t),e,a)}},Gt=new B2,W3=new B,I6=new B,T3=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let a=this.center;e!==void 0?a.copy(e):Gt.setFromPoints(t).getCenter(a);let c=0;for(let i=0,l=t.length;i<l;i++)c=Math.max(c,a.distanceToSquared(t[i]));return this.radius=Math.sqrt(c),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let a=this.center.distanceToSquared(t);return e.copy(t),a>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;W3.subVectors(t,this.center);let e=W3.lengthSq();if(e>this.radius*this.radius){let a=Math.sqrt(e),c=(a-this.radius)*.5;this.center.addScaledVector(W3,c/a),this.radius+=c}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(I6.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(W3.copy(t.center).add(I6)),this.expandByPoint(W3.copy(t.center).sub(I6))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qt=0,W0=new h0,N6=new E0,x3=new B,U0=new B2,X3=new B2,C0=new B,Y0=class s extends n2{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=I3(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dt(t)?i4:c4)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,a=0){this.groups.push({start:t,count:e,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let i=new T1().getNormalMatrix(t);a.applyNormalMatrix(i),a.needsUpdate=!0}let c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(t),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return W0.makeRotationFromQuaternion(t),this.applyMatrix4(W0),this}rotateX(t){return W0.makeRotationX(t),this.applyMatrix4(W0),this}rotateY(t){return W0.makeRotationY(t),this.applyMatrix4(W0),this}rotateZ(t){return W0.makeRotationZ(t),this.applyMatrix4(W0),this}translate(t,e,a){return W0.makeTranslation(t,e,a),this.applyMatrix4(W0),this}scale(t,e,a){return W0.makeScale(t,e,a),this.applyMatrix4(W0),this}lookAt(t){return N6.lookAt(t),N6.updateMatrix(),this.applyMatrix4(N6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(x3).negate(),this.translate(x3.x,x3.y,x3.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let a=[];for(let c=0,i=t.length;c<i;c++){let l=t[c];a.push(l.x,l.y,l.z||0)}this.setAttribute("position",new n0(a,3))}else{let a=Math.min(t.length,e.count);for(let c=0;c<a;c++){let i=t[c];e.setXYZ(c,i.x,i.y,i.z||0)}t.length>e.count&&_1("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new B2);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){E1("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let a=0,c=e.length;a<c;a++){let i=e[a];U0.setFromBufferAttribute(i),this.morphTargetsRelative?(C0.addVectors(this.boundingBox.min,U0.min),this.boundingBox.expandByPoint(C0),C0.addVectors(this.boundingBox.max,U0.max),this.boundingBox.expandByPoint(C0)):(this.boundingBox.expandByPoint(U0.min),this.boundingBox.expandByPoint(U0.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&E1('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new T3);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){E1("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let a=this.boundingSphere.center;if(U0.setFromBufferAttribute(t),e)for(let i=0,l=e.length;i<l;i++){let r=e[i];X3.setFromBufferAttribute(r),this.morphTargetsRelative?(C0.addVectors(U0.min,X3.min),U0.expandByPoint(C0),C0.addVectors(U0.max,X3.max),U0.expandByPoint(C0)):(U0.expandByPoint(X3.min),U0.expandByPoint(X3.max))}U0.getCenter(a);let c=0;for(let i=0,l=t.count;i<l;i++)C0.fromBufferAttribute(t,i),c=Math.max(c,a.distanceToSquared(C0));if(e)for(let i=0,l=e.length;i<l;i++){let r=e[i],h=this.morphTargetsRelative;for(let n=0,o=r.count;n<o;n++)C0.fromBufferAttribute(r,n),h&&(x3.fromBufferAttribute(t,n),C0.add(x3)),c=Math.max(c,a.distanceToSquared(C0))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&E1('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){E1("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=e.position,c=e.normal,i=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==a.count)&&(l=new h2(new Float32Array(4*a.count),4),this.setAttribute("tangent",l));let r=[],h=[],n=new Uint8Array(a.count);for(let F=0;F<a.count;F++)r[F]=new B,h[F]=new B;let o=new B,v=new B,u=new B,p=new W1,f=new W1,x=new W1,g=new B,m=new B;function b(F,_,k){n[F]=n[_]=n[k]=1,o.fromBufferAttribute(a,F),v.fromBufferAttribute(a,_),u.fromBufferAttribute(a,k),p.fromBufferAttribute(i,F),f.fromBufferAttribute(i,_),x.fromBufferAttribute(i,k),v.sub(o),u.sub(o),f.sub(p),x.sub(p);let Z=1/(f.x*x.y-x.x*f.y);isFinite(Z)&&(g.copy(v).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(Z),m.copy(u).multiplyScalar(f.x).addScaledVector(v,-x.x).multiplyScalar(Z),r[F].add(g),r[_].add(g),r[k].add(g),h[F].add(m),h[_].add(m),h[k].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let F=0,_=S.length;F<_;++F){let k=S[F],Z=k.start,O=k.count;for(let V=Z,U=Z+O;V<U;V+=3)b(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let C=new B,A=new B,L=new B,d=new B;function w(F){L.fromBufferAttribute(c,F),d.copy(L);let _=r[F];C.copy(_),C.sub(L.multiplyScalar(L.dot(_))).normalize(),A.crossVectors(d,_);let Z=A.dot(h[F])<0?-1:1;l.setXYZW(F,C.x,C.y,C.z,Z)}for(let F=0,_=a.count;F<_;++F)n[F]&&w(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==e.count)a=new h2(new Float32Array(e.count*3),3),this.setAttribute("normal",a);else for(let u=0,p=a.count;u<p;u++)a.setXYZ(u,0,0,0);let c=new B,i=new B,l=new B,r=new B,h=new B,n=new B,o=new B,v=new B;if(t)for(let u=0,p=t.count;u<p;u+=3){let f=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);c.fromBufferAttribute(e,f),i.fromBufferAttribute(e,x),l.fromBufferAttribute(e,g),o.subVectors(l,i),v.subVectors(c,i),o.cross(v),r.fromBufferAttribute(a,f),h.fromBufferAttribute(a,x),n.fromBufferAttribute(a,g),r.add(o),h.add(o),n.add(o),a.setXYZ(f,r.x,r.y,r.z),a.setXYZ(x,h.x,h.y,h.z),a.setXYZ(g,n.x,n.y,n.z)}else for(let u=0,p=e.count;u<p;u+=3)c.fromBufferAttribute(e,u+0),i.fromBufferAttribute(e,u+1),l.fromBufferAttribute(e,u+2),o.subVectors(l,i),v.subVectors(c,i),o.cross(v),a.setXYZ(u+0,o.x,o.y,o.z),a.setXYZ(u+1,o.x,o.y,o.z),a.setXYZ(u+2,o.x,o.y,o.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,a=t.count;e<a;e++)C0.fromBufferAttribute(t,e),C0.normalize(),t.setXYZ(e,C0.x,C0.y,C0.z)}toNonIndexed(){function t(r,h){let n=r.array,o=r.itemSize,v=r.normalized,u=new n.constructor(h.length*o),p=0,f=0;for(let x=0,g=h.length;x<g;x++){r.isInterleavedBufferAttribute?p=h[x]*r.data.stride+r.offset:p=h[x]*o;for(let m=0;m<o;m++)u[f++]=n[p++]}return new h2(u,o,v)}if(this.index===null)return _1("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,a=this.index.array,c=this.attributes;for(let r in c){let h=c[r],n=t(h,a);e.setAttribute(r,n)}let i=this.morphAttributes;for(let r in i){let h=[],n=i[r];for(let o=0,v=n.length;o<v;o++){let u=n[o],p=t(u,a);h.push(p)}e.morphAttributes[r]=h}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let r=0,h=l.length;r<h;r++){let n=l[r];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let n in h)h[n]!==void 0&&(t[n]=h[n]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let a=this.attributes;for(let h in a){let n=a[h];t.data.attributes[h]=n.toJSON(t.data)}let c={},i=!1;for(let h in this.morphAttributes){let n=this.morphAttributes[h],o=[];for(let v=0,u=n.length;v<u;v++){let p=n[v];o.push(p.toJSON(t.data))}o.length>0&&(c[h]=o,i=!0)}i&&(t.data.morphAttributes=c,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let a=t.index;a!==null&&this.setIndex(a.clone());let c=t.attributes;for(let n in c){let o=c[n];this.setAttribute(n,o.clone(e))}let i=t.morphAttributes;for(let n in i){let o=[],v=i[n];for(let u=0,p=v.length;u<p;u++)o.push(v[u].clone(e));this.morphAttributes[n]=o}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let n=0,o=l.length;n<o;n++){let v=l[n];this.addGroup(v.start,v.count,v.materialIndex)}let r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var O6=new B,Wt=new B,Xt=new T1,t2=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,a,c){return this.normal.set(t,e,a),this.constant=c,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,a){let c=O6.subVectors(a,e).cross(Wt.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(c,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,a=!0){let c=t.delta(O6),i=this.normal.dot(c);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/i;return a===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(c,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return e<0&&a>0||a<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let a=e||Xt.getNormalMatrix(t),c=this.coplanarPoint(O6).applyMatrix4(t),i=this.normal.applyMatrix3(a).normalize();return this.constant=-c.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jt=0,I2=class extends n2{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jt++}),this.uuid=I3(),this.name="",this.type="Material",this.blending=R3,this.side=j2,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=a7,this.blendDst=s7,this.blendEquation=h3,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new R1(0,0,0),this.blendAlpha=0,this.depthFunc=L3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=l9,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$4,this.stencilZFail=$4,this.stencilZPass=$4,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let a=t[e];if(a===void 0){_1(`Material: parameter '${e}' has value of undefined.`);continue}let c=this[e];if(c===void 0){_1(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(a):c&&c.isVector2&&a&&a.isVector2||c&&c.isEuler&&a&&a.isEuler||c&&c.isVector3&&a&&a.isVector3?c.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,a.blending=this.blending,a.side=this.side,a.shadowSide=this.shadowSide,a.vertexColors=this.vertexColors,a.opacity=this.opacity,a.transparent=this.transparent,a.blendSrc=this.blendSrc,a.blendDst=this.blendDst,a.blendEquation=this.blendEquation,a.blendSrcAlpha=this.blendSrcAlpha,a.blendDstAlpha=this.blendDstAlpha,a.blendEquationAlpha=this.blendEquationAlpha,a.blendColor=this.blendColor.getHex(),a.blendAlpha=this.blendAlpha,a.depthFunc=this.depthFunc,a.depthTest=this.depthTest,a.depthWrite=this.depthWrite,a.colorWrite=this.colorWrite,a.clipIntersection=this.clipIntersection,a.clipShadows=this.clipShadows,a.stencilWriteMask=this.stencilWriteMask,a.stencilFunc=this.stencilFunc,a.stencilRef=this.stencilRef,a.stencilFuncMask=this.stencilFuncMask,a.stencilFail=this.stencilFail,a.stencilZFail=this.stencilZFail,a.stencilZPass=this.stencilZPass,a.stencilWrite=this.stencilWrite,a.polygonOffset=this.polygonOffset,a.polygonOffsetFactor=this.polygonOffsetFactor,a.polygonOffsetUnits=this.polygonOffsetUnits,a.dithering=this.dithering,a.alphaTest=this.alphaTest,a.alphaHash=this.alphaHash,a.alphaToCoverage=this.alphaToCoverage,a.premultipliedAlpha=this.premultipliedAlpha,a.forceSinglePass=this.forceSinglePass,a.allowOverride=this.allowOverride,a.visible=this.visible,a.toneMapped=this.toneMapped,a.name=this.name,this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(a.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(a.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(a.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(a.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(a.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(a.clippingPlanes=this.clippingPlanes.map(i=>i.toJSON())),this.rotation!==void 0&&(a.rotation=this.rotation),this.depthPacking!==void 0&&(a.depthPacking=this.depthPacking),this.linewidth!==void 0&&(a.linewidth=this.linewidth),this.linecap!==void 0&&(a.linecap=this.linecap),this.linejoin!==void 0&&(a.linejoin=this.linejoin),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.wireframe!==void 0&&(a.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(a.flatShading=this.flatShading),this.fog!==void 0&&(a.fog=this.fog),Object.keys(this.userData).length>0&&(a.userData=this.userData);function c(i){let l=[];for(let r in i){let h=i[r];delete h.metadata,l.push(h)}return l}if(e){let i=c(t.textures),l=c(t.images);i.length>0&&(a.textures=i),l.length>0&&(a.images=l)}return a}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new R1().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(a=>new t2().fromJSON(a))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new W1().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W1().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,a=null;if(e!==null){let c=e.length;a=new Array(c);for(let i=0;i!==c;++i)a[i]=e[i].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var w2=new B,U6=new B,B4=new B,I4=new B,p5=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,w2)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let a=e.dot(this.direction);return a<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=w2.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(w2.copy(this.origin).addScaledVector(this.direction,e),w2.distanceToSquared(t))}distanceSqToSegment(t,e,a,c){U6.copy(t).add(e).multiplyScalar(.5),B4.copy(e).sub(t).normalize(),I4.copy(this.origin).sub(U6);let i=t.distanceTo(e)*.5,l=-this.direction.dot(B4),r=I4.dot(this.direction),h=-I4.dot(B4),n=I4.lengthSq(),o=Math.abs(1-l*l),v,u,p,f;if(o>0)if(v=l*h-r,u=l*r-h,f=i*o,v>=0)if(u>=-f)if(u<=f){let x=1/o;v*=x,u*=x,p=v*(v+l*u+2*r)+u*(l*v+u+2*h)+n}else u=i,v=Math.max(0,-(l*u+r)),p=-v*v+u*(u+2*h)+n;else u=-i,v=Math.max(0,-(l*u+r)),p=-v*v+u*(u+2*h)+n;else u<=-f?(v=Math.max(0,-(-l*i+r)),u=v>0?-i:Math.min(Math.max(-i,-h),i),p=-v*v+u*(u+2*h)+n):u<=f?(v=0,u=Math.min(Math.max(-i,-h),i),p=u*(u+2*h)+n):(v=Math.max(0,-(l*i+r)),u=v>0?i:Math.min(Math.max(-i,-h),i),p=-v*v+u*(u+2*h)+n);else u=l>0?-i:i,v=Math.max(0,-(l*u+r)),p=-v*v+u*(u+2*h)+n;return a&&a.copy(this.origin).addScaledVector(this.direction,v),c&&c.copy(U6).addScaledVector(B4,u),p}intersectSphere(t,e){if(t.radius<0)return null;w2.subVectors(t.center,this.origin);let a=w2.dot(this.direction),c=w2.dot(w2)-a*a,i=t.radius*t.radius;if(c>i)return null;let l=Math.sqrt(i-c),r=a-l,h=a+l;return h<0?null:r<0?this.at(h,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(t.normal)+t.constant)/e;return a>=0?a:null}intersectPlane(t,e){let a=this.distanceToPlane(t);return a===null?null:this.at(a,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let a,c,i,l,r,h,n=1/this.direction.x,o=1/this.direction.y,v=1/this.direction.z,u=this.origin;return n>=0?(a=(t.min.x-u.x)*n,c=(t.max.x-u.x)*n):(a=(t.max.x-u.x)*n,c=(t.min.x-u.x)*n),o>=0?(i=(t.min.y-u.y)*o,l=(t.max.y-u.y)*o):(i=(t.max.y-u.y)*o,l=(t.min.y-u.y)*o),a>l||i>c||((i>a||isNaN(a))&&(a=i),(l<c||isNaN(c))&&(c=l),v>=0?(r=(t.min.z-u.z)*v,h=(t.max.z-u.z)*v):(r=(t.max.z-u.z)*v,h=(t.min.z-u.z)*v),a>h||r>c)||((r>a||a!==a)&&(a=r),(h<c||c!==c)&&(c=h),c<0)?null:this.at(a>=0?a:c,e)}intersectsBox(t){return this.intersectBox(t,w2)!==null}intersectTriangle(t,e,a,c,i){let l=this.origin,r=this.direction,h=r.x,n=r.y,o=r.z,v=t.x-l.x,u=t.y-l.y,p=t.z-l.z,f=e.x-l.x,x=e.y-l.y,g=e.z-l.z,m=a.x-l.x,b=a.y-l.y,S=a.z-l.z,C=Math.abs(h),A=Math.abs(n),L=Math.abs(o),d,w,F,_,k,Z,O,V,U,W,I,e1;if(C>=A&&C>=L?(F=h,Z=v,U=f,e1=m,h>=0?(d=n,w=o,_=u,k=p,O=x,V=g,W=b,I=S):(d=o,w=n,_=p,k=u,O=g,V=x,W=S,I=b)):A>=L?(F=n,Z=u,U=x,e1=b,n>=0?(d=o,w=h,_=p,k=v,O=g,V=f,W=S,I=m):(d=h,w=o,_=v,k=p,O=f,V=g,W=m,I=S)):(F=o,Z=p,U=g,e1=S,o>=0?(d=h,w=n,_=v,k=u,O=f,V=x,W=m,I=b):(d=n,w=h,_=u,k=v,O=x,V=f,W=b,I=m)),F===0)return null;let G=d/F,Q=w/F,$=1/F,M1=_-G*Z,V1=k-Q*Z,j=O-G*U,t1=V-Q*U,f1=W-G*e1,A1=I-Q*e1,p1=f1*t1-A1*j,F1=M1*A1-V1*f1,u0=j*V1-t1*M1;if(c){if(p1<0||F1<0||u0<0)return null}else if((p1<0||F1<0||u0<0)&&(p1>0||F1>0||u0>0))return null;let y1=p1+F1+u0;if(y1===0)return null;let j1=$*(p1*Z+F1*U+u0*e1);return(y1>0?j1<0:j1>0)?null:this.at(j1/y1,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},L2=class extends I2{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new R1(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new A2,this.combine=c7,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},C8=new h0,a3=new p5,N4=new T3,y8=new B,O4=new B,U4=new B,G4=new B,G6=new B,q4=new B,A8=new B,W4=new B,B0=class extends E0{constructor(t=new Y0,e=new L2){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,a=Object.keys(e);if(a.length>0){let c=e[a[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,l=c.length;i<l;i++){let r=c[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=i}}}}getVertexPosition(t,e){let a=this.geometry,c=a.attributes.position,i=a.morphAttributes.position,l=a.morphTargetsRelative;e.fromBufferAttribute(c,t);let r=this.morphTargetInfluences;if(i&&r){q4.set(0,0,0);for(let h=0,n=i.length;h<n;h++){let o=r[h],v=i[h];o!==0&&(G6.fromBufferAttribute(v,t),l?q4.addScaledVector(G6,o):q4.addScaledVector(G6.sub(e),o))}e.add(q4)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let a=this.geometry,c=this.material,i=this.matrixWorld;c!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),N4.copy(a.boundingSphere),N4.applyMatrix4(i),a3.copy(t.ray).recast(t.near),!(N4.containsPoint(a3.origin)===!1&&(a3.intersectSphere(N4,y8)===null||a3.origin.distanceToSquared(y8)>(t.far-t.near)**2))&&(C8.copy(i).invert(),a3.copy(t.ray).applyMatrix4(C8),!(a.boundingBox!==null&&a3.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,e,a3)))}_computeIntersections(t,e,a){let c,i=this.geometry,l=this.material,r=i.index,h=i.attributes.position,n=i.attributes.uv,o=i.attributes.uv1,v=i.attributes.normal,u=i.groups,p=i.drawRange;if(r!==null)if(Array.isArray(l))for(let f=0,x=u.length;f<x;f++){let g=u[f],m=l[g.materialIndex],b=Math.max(g.start,p.start),S=Math.min(r.count,Math.min(g.start+g.count,p.start+p.count));for(let C=b,A=S;C<A;C+=3){let L=r.getX(C),d=r.getX(C+1),w=r.getX(C+2);c=X4(this,m,t,a,n,o,v,L,d,w),c&&(c.faceIndex=Math.floor(C/3),c.face.materialIndex=g.materialIndex,e.push(c))}}else{let f=Math.max(0,p.start),x=Math.min(r.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let b=r.getX(g),S=r.getX(g+1),C=r.getX(g+2);c=X4(this,l,t,a,n,o,v,b,S,C),c&&(c.faceIndex=Math.floor(g/3),e.push(c))}}else if(h!==void 0)if(Array.isArray(l))for(let f=0,x=u.length;f<x;f++){let g=u[f],m=l[g.materialIndex],b=Math.max(g.start,p.start),S=Math.min(h.count,Math.min(g.start+g.count,p.start+p.count));for(let C=b,A=S;C<A;C+=3){let L=C,d=C+1,w=C+2;c=X4(this,m,t,a,n,o,v,L,d,w),c&&(c.faceIndex=Math.floor(C/3),c.face.materialIndex=g.materialIndex,e.push(c))}}else{let f=Math.max(0,p.start),x=Math.min(h.count,p.start+p.count);for(let g=f,m=x;g<m;g+=3){let b=g,S=g+1,C=g+2;c=X4(this,l,t,a,n,o,v,b,S,C),c&&(c.faceIndex=Math.floor(g/3),e.push(c))}}}};function Yt(s,t,e,a,c,i,l,r){let h;if(t.side===P0?h=a.intersectTriangle(l,i,c,!0,r):h=a.intersectTriangle(c,i,l,t.side===j2,r),h===null)return null;W4.copy(r),W4.applyMatrix4(s.matrixWorld);let n=e.ray.origin.distanceTo(W4);return n<e.near||n>e.far?null:{distance:n,point:W4.clone(),object:s}}function X4(s,t,e,a,c,i,l,r,h,n){s.getVertexPosition(r,O4),s.getVertexPosition(h,U4),s.getVertexPosition(n,G4);let o=Yt(s,t,e,a,O4,U4,G4,A8);if(o){let v=new B;P2.getBarycoord(A8,O4,U4,G4,v),c&&(o.uv=P2.getInterpolatedAttribute(c,r,h,n,v,new W1)),i&&(o.uv1=P2.getInterpolatedAttribute(i,r,h,n,v,new W1)),l&&(o.normal=P2.getInterpolatedAttribute(l,r,h,n,v,new B),o.normal.dot(a.direction)>0&&o.normal.multiplyScalar(-1));let u={a:r,b:h,c:n,normal:new B,materialIndex:0};P2.getNormal(O4,U4,G4,u.normal),o.face=u,o.barycoord=v}return o}var g5=class extends R0{constructor(t=null,e=1,a=1,c,i,l,r,h,n=y0,o=y0,v,u){super(null,l,r,h,n,o,c,i,v,u),this.isDataTexture=!0,this.image={data:t,width:e,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var s3=new T3,Kt=new W1(.5,.5),j4=new B,N2=class{constructor(t=new t2,e=new t2,a=new t2,c=new t2,i=new t2,l=new t2){this.planes=[t,e,a,c,i,l]}set(t,e,a,c,i,l){let r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(a),r[3].copy(c),r[4].copy(i),r[5].copy(l),this}copy(t){let e=this.planes;for(let a=0;a<6;a++)e[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,e=X0,a=!1){let c=this.planes,i=t.elements,l=i[0],r=i[1],h=i[2],n=i[3],o=i[4],v=i[5],u=i[6],p=i[7],f=i[8],x=i[9],g=i[10],m=i[11],b=i[12],S=i[13],C=i[14],A=i[15];if(c[0].setComponents(n-l,p-o,m-f,A-b).normalize(),c[1].setComponents(n+l,p+o,m+f,A+b).normalize(),c[2].setComponents(n+r,p+v,m+x,A+S).normalize(),c[3].setComponents(n-r,p-v,m-x,A-S).normalize(),a)c[4].setComponents(h,u,g,C).normalize(),c[5].setComponents(n-h,p-u,m-g,A-C).normalize();else if(c[4].setComponents(n-h,p-u,m-g,A-C).normalize(),e===X0)c[5].setComponents(n+h,p+u,m+g,A+C).normalize();else if(e===S3)c[5].setComponents(h,u,g,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),s3.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),s3.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(s3)}intersectsSprite(t){s3.center.set(0,0,0);let e=Kt.distanceTo(t.center);return s3.radius=.7071067811865476+e,s3.applyMatrix4(t.matrixWorld),this.intersectsSphere(s3)}intersectsSphere(t){let e=this.planes,a=t.center,c=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(a)<c)return!1;return!0}intersectsBox(t){let e=this.planes;for(let a=0;a<6;a++){let c=e[a];if(j4.x=c.normal.x>0?t.max.x:t.min.x,j4.y=c.normal.y>0?t.max.y:t.min.y,j4.z=c.normal.z>0?t.max.z:t.min.z,c.distanceToPoint(j4)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let a=0;a<6;a++)if(e[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},L8=new h0,v5=class s{constructor(){this.coordinateSystem=X0,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,a=this._frustums;for(let c=0;c<e.length;c++){let i=e[c];L8.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a[c]===void 0&&(a[c]=new N2),a[c].setFromProjectionMatrix(L8,i.coordinateSystem,i.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let a=0;a<this._count;a++)if(e[a].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,a=t._frustums;for(let c=0;c<t._count;c++)e[c]===void 0&&(e[c]=new N2),e[c].copy(a[c]);return this._count=t._count,this}clone(){return new s().copy(this)}};var l4=class extends R0{constructor(t=[],e=n3,a,c,i,l,r,h,n,o){super(t,e,a,c,i,l,r,h,n,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},F3=class extends R0{constructor(t,e,a,c,i,l,r,h,n){super(t,e,a,c,i,l,r,h,n),this.isCanvasTexture=!0,this.needsUpdate=!0}};var S2=class extends R0{constructor(t,e,a=e2,c,i,l,r=y0,h=y0,n,o=y2,v=1){if(o!==y2&&o!==H2)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:v};super(u,c,i,l,r,h,o,a,n),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new V3(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},r4=class extends S2{constructor(t,e=e2,a=n3,c,i,l=y0,r=y0,h,n=y2){let o={width:t,height:t,depth:1},v=[o,o,o,o,o,o];super(t,t,e,a,c,i,l,r,h,n),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},h4=class extends R0{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},T0=class s extends Y0{constructor(t=1,e=1,a=1,c=1,i=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:a,widthSegments:c,heightSegments:i,depthSegments:l};let r=this;c=Math.floor(c),i=Math.floor(i),l=Math.floor(l);let h=[],n=[],o=[],v=[],u=0,p=0;f("z","y","x",-1,-1,a,e,t,l,i,0),f("z","y","x",1,-1,a,e,-t,l,i,1),f("x","z","y",1,1,t,a,e,c,l,2),f("x","z","y",1,-1,t,a,-e,c,l,3),f("x","y","z",1,-1,t,e,a,c,i,4),f("x","y","z",-1,-1,t,e,-a,c,i,5),this.setIndex(h),this.setAttribute("position",new n0(n,3)),this.setAttribute("normal",new n0(o,3)),this.setAttribute("uv",new n0(v,2));function f(x,g,m,b,S,C,A,L,d,w,F){let _=C/d,k=A/w,Z=C/2,O=A/2,V=L/2,U=d+1,W=w+1,I=0,e1=0,G=new B;for(let Q=0;Q<W;Q++){let $=Q*k-O;for(let M1=0;M1<U;M1++){let V1=M1*_-Z;G[x]=V1*b,G[g]=$*S,G[m]=V,n.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=L>0?1:-1,o.push(G.x,G.y,G.z),v.push(M1/d),v.push(1-Q/w),I+=1}}for(let Q=0;Q<w;Q++)for(let $=0;$<d;$++){let M1=u+$+U*Q,V1=u+$+U*(Q+1),j=u+($+1)+U*(Q+1),t1=u+($+1)+U*Q;h.push(M1,V1,t1),h.push(V1,j,t1),e1+=6}r.addGroup(p,e1,F),p+=e1,u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},c3=class s extends Y0{constructor(t=1,e=1,a=4,c=8,i=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:a,radialSegments:c,heightSegments:i},e=Math.max(0,e),a=Math.max(1,Math.floor(a)),c=Math.max(3,Math.floor(c)),i=Math.max(1,Math.floor(i));let l=[],r=[],h=[],n=[],o=e/2,v=Math.PI/2*t,u=e,p=2*v+u,f=a*2+i,x=c+1,g=new B,m=new B;for(let b=0;b<=f;b++){let S=0,C=0,A=0,L=0;if(b<=a){let F=b/a,_=F*Math.PI/2;C=-o-t*Math.cos(_),A=t*Math.sin(_),L=-t*Math.cos(_),S=F*v}else if(b<=a+i){let F=(b-a)/i;C=-o+F*e,A=t,L=0,S=v+F*u}else{let F=(b-a-i)/a,_=F*Math.PI/2;C=o+t*Math.sin(_),A=t*Math.cos(_),L=t*Math.sin(_),S=v+u+F*v}let d=Math.max(0,Math.min(1,S/p)),w=0;b===0?w=.5/c:b===f&&(w=-.5/c);for(let F=0;F<=c;F++){let _=F/c,k=_*Math.PI*2,Z=Math.sin(k),O=Math.cos(k);m.x=-A*O,m.y=C,m.z=A*Z,r.push(m.x,m.y,m.z),g.set(-A*O,L,A*Z),g.normalize(),h.push(g.x,g.y,g.z),n.push(_+w,d)}if(b>0){let F=(b-1)*x;for(let _=0;_<c;_++){let k=F+_,Z=F+_+1,O=b*x+_,V=b*x+_+1;l.push(k,Z,O),l.push(Z,V,O)}}}this.setIndex(l),this.setAttribute("position",new n0(r,3)),this.setAttribute("normal",new n0(h,3)),this.setAttribute("uv",new n0(n,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var k3=class s extends Y0{constructor(t=1,e=1,a=1,c=32,i=1,l=!1,r=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:a,radialSegments:c,heightSegments:i,openEnded:l,thetaStart:r,thetaLength:h};let n=this;c=Math.floor(c),i=Math.floor(i);let o=[],v=[],u=[],p=[],f=0,x=[],g=a/2,m=0;b(),l===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(o),this.setAttribute("position",new n0(v,3)),this.setAttribute("normal",new n0(u,3)),this.setAttribute("uv",new n0(p,2));function b(){let C=new B,A=new B,L=0,d=(e-t)/a;for(let w=0;w<=i;w++){let F=[],_=w/i,k=_*(e-t)+t;for(let Z=0;Z<=c;Z++){let O=Z/c,V=O*h+r,U=Math.sin(V),W=Math.cos(V);A.x=k*U,A.y=-_*a+g,A.z=k*W,v.push(A.x,A.y,A.z),C.set(U,d,W).normalize(),u.push(C.x,C.y,C.z),p.push(O,1-_),F.push(f++)}x.push(F)}for(let w=0;w<c;w++)for(let F=0;F<i;F++){let _=x[F][w],k=x[F+1][w],Z=x[F+1][w+1],O=x[F][w+1];(t>0||F!==0)&&(o.push(_,k,O),L+=3),(e>0||F!==i-1)&&(o.push(k,Z,O),L+=3)}n.addGroup(m,L,0),m+=L}function S(C){let A=f,L=new W1,d=new B,w=0,F=C===!0?t:e,_=C===!0?1:-1;for(let Z=1;Z<=c;Z++)v.push(0,g*_,0),u.push(0,_,0),p.push(.5,.5),f++;let k=f;for(let Z=0;Z<=c;Z++){let V=Z/c*h+r,U=Math.cos(V),W=Math.sin(V);d.x=F*W,d.y=g*_,d.z=F*U,v.push(d.x,d.y,d.z),u.push(0,_,0),L.x=U*.5+.5,L.y=W*.5*_+.5,p.push(L.x,L.y),f++}for(let Z=0;Z<c;Z++){let O=A+Z,V=k+Z;C===!0?o.push(V,V+1,O):o.push(V+1,V,O),w+=3}n.addGroup(m,w,C===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var O2=class s extends Y0{constructor(t=1,e=1,a=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:a,heightSegments:c};let i=t/2,l=e/2,r=Math.floor(a),h=Math.floor(c),n=r+1,o=h+1,v=t/r,u=e/h,p=[],f=[],x=[],g=[];for(let m=0;m<o;m++){let b=m*u-l;for(let S=0;S<n;S++){let C=S*v-i;f.push(C,-b,0),x.push(0,0,1),g.push(S/r),g.push(1-m/h)}}for(let m=0;m<h;m++)for(let b=0;b<r;b++){let S=b+n*m,C=b+n*(m+1),A=b+1+n*(m+1),L=b+1+n*m;p.push(S,C,L),p.push(C,A,L)}this.setIndex(p),this.setAttribute("position",new n0(f,3)),this.setAttribute("normal",new n0(x,3)),this.setAttribute("uv",new n0(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var i3=class s extends Y0{constructor(t=1,e=32,a=16,c=0,i=Math.PI*2,l=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:a,phiStart:c,phiLength:i,thetaStart:l,thetaLength:r},e=Math.max(3,Math.floor(e)),a=Math.max(2,Math.floor(a));let h=Math.min(l+r,Math.PI),n=0,o=[],v=new B,u=new B,p=[],f=[],x=[],g=[];for(let m=0;m<=a;m++){let b=[],S=m/a,C=l+S*r,A=t*Math.cos(C),L=Math.sqrt(t*t-A*A),d=0;m===0&&l===0?d=.5/e:m===a&&h===Math.PI&&(d=-.5/e);for(let w=0;w<=e;w++){let F=w/e,_=c+F*i;v.x=-L*Math.cos(_),v.y=A,v.z=L*Math.sin(_),f.push(v.x,v.y,v.z),u.copy(v).normalize(),x.push(u.x,u.y,u.z),g.push(F+d,1-S),b.push(n++)}o.push(b)}for(let m=0;m<a;m++)for(let b=0;b<e;b++){let S=o[m][b+1],C=o[m][b],A=o[m+1][b],L=o[m+1][b+1];(m!==0||l>0)&&p.push(S,C,L),(m!==a-1||h<Math.PI)&&p.push(C,A,L)}this.setIndex(p),this.setAttribute("position",new n0(f,3)),this.setAttribute("normal",new n0(x,3)),this.setAttribute("uv",new n0(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var U2=class s extends Y0{constructor(t=1,e=.4,a=12,c=48,i=Math.PI*2,l=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:a,tubularSegments:c,arc:i,thetaStart:l,thetaLength:r},a=Math.floor(a),c=Math.floor(c);let h=[],n=[],o=[],v=[],u=new B,p=new B,f=new B;for(let x=0;x<=a;x++){let g=l+x/a*r;for(let m=0;m<=c;m++){let b=m/c*i;p.x=(t+e*Math.cos(g))*Math.cos(b),p.y=(t+e*Math.cos(g))*Math.sin(b),p.z=e*Math.sin(g),n.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),f.subVectors(p,u).normalize(),o.push(f.x,f.y,f.z),v.push(m/c),v.push(x/a)}}for(let x=1;x<=a;x++)for(let g=1;g<=c;g++){let m=(c+1)*x+g-1,b=(c+1)*(x-1)+g-1,S=(c+1)*(x-1)+g,C=(c+1)*x+g;h.push(m,b,C),h.push(b,S,C)}this.setIndex(h),this.setAttribute("position",new n0(n,3)),this.setAttribute("normal",new n0(o,3)),this.setAttribute("uv",new n0(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function u3(s){let t={};for(let e in s){t[e]={};for(let a in s[e]){let c=s[e][a];if(S8(c))c.isRenderTargetTexture?(_1("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][a]=null):t[e][a]=c.clone();else if(Array.isArray(c))if(S8(c[0])){let i=[];for(let l=0,r=c.length;l<r;l++)i[l]=c[l].clone();t[e][a]=i}else t[e][a]=c.slice();else t[e][a]=c}}return t}function F0(s){let t={};for(let e=0;e<s.length;e++){let a=u3(s[e]);for(let c in a)t[c]=a[c]}return t}function S8(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jt(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _7(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G1.workingColorSpace}var b9={clone:u3,merge:F0},Qt=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$t=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,u2=class extends I2{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qt,this.fragmentShader=$t,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=u3(t.uniforms),this.uniformsGroups=Jt(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let c in this.uniforms){let l=this.uniforms[c].value;l&&l.isTexture?e.uniforms[c]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[c]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[c]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[c]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[c]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[c]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[c]={type:"m4",value:l.toArray()}:e.uniforms[c]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let a={};for(let c in this.extensions)this.extensions[c]===!0&&(a[c]=!0);return Object.keys(a).length>0&&(e.extensions=a),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let a in t.uniforms){let c=t.uniforms[a];switch(this.uniforms[a]={},c.type){case"t":this.uniforms[a].value=e[c.value]||null;break;case"c":this.uniforms[a].value=new R1().setHex(c.value);break;case"v2":this.uniforms[a].value=new W1().fromArray(c.value);break;case"v3":this.uniforms[a].value=new B().fromArray(c.value);break;case"v4":this.uniforms[a].value=new o0().fromArray(c.value);break;case"m3":this.uniforms[a].value=new T1().fromArray(c.value);break;case"m4":this.uniforms[a].value=new h0().fromArray(c.value);break;default:this.uniforms[a].value=c.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},d5=class extends u2{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},G2=class extends I2{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new R1(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new R1(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=f6,this.normalScale=new W1(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new A2,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var f5=class extends I2{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c9,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},z5=class extends I2{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function w3(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Y4(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var q2=class{constructor(t,e,a,c){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=c!==void 0?c:new e.constructor(a),this.sampleValues=e,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,a=this._cachedIndex,c=e[a],i=e[a-1];a:{t:{let l;e:{s:if(!(t<c)){for(let r=a+2;;){if(c===void 0){if(t<i)break s;return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===r)break;if(i=c,c=e[++a],t<c)break t}l=e.length;break e}if(!(t>=i)){let r=e[1];t<r&&(a=2,i=r);for(let h=a-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===h)break;if(c=i,i=e[--a-1],t>=i)break t}l=a,a=0;break e}break a}for(;a<l;){let r=a+l>>>1;t<e[r]?l=r:a=r+1}if(c=e[a],i=e[a-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(c===void 0)return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,i,c)}return this.interpolate_(a,i,t,c)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,a=this.sampleValues,c=this.valueSize,i=t*c;for(let l=0;l!==c;++l)e[l]=a[i+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},M5=class extends q2{constructor(t,e,a,c){super(t,e,a,c),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:X6,endingEnd:X6}}intervalChanged_(t,e,a){let c=this.parameterPositions,i=t-2,l=t+1,r=c[i],h=c[l];if(r===void 0)switch(this.getSettings_().endingStart){case j6:i=t,r=2*e-a;break;case Y6:i=c.length-2,r=e+c[i]-c[i+1];break;default:i=t,r=a}if(h===void 0)switch(this.getSettings_().endingEnd){case j6:l=t,h=2*a-e;break;case Y6:l=1,h=a+c[1]-c[0];break;default:l=t-1,h=e}let n=(a-e)*.5,o=this.valueSize;this._weightPrev=n/(e-r),this._weightNext=n/(h-a),this._offsetPrev=i*o,this._offsetNext=l*o}interpolate_(t,e,a,c){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=this._offsetPrev,v=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(a-e)/(c-e),x=f*f,g=x*f,m=-u*g+2*u*x-u*f,b=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*f+1,S=(-1-p)*g+(1.5+p)*x+.5*f,C=p*g-p*x;for(let A=0;A!==r;++A)i[A]=m*l[o+A]+b*l[n+A]+S*l[h+A]+C*l[v+A];return i}},b5=class extends q2{constructor(t,e,a,c){super(t,e,a,c)}interpolate_(t,e,a,c){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=(a-e)/(c-e),v=1-o;for(let u=0;u!==r;++u)i[u]=l[n+u]*v+l[h+u]*o;return i}},x5=class extends q2{constructor(t,e,a,c){super(t,e,a,c)}interpolate_(t){return this.copySampleValue_(t-1)}},w5=class extends q2{interpolate_(t,e,a,c){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=t*r,n=h-r,o=this.inTangents,v=this.outTangents;if(!o||!v){let f=(a-e)/(c-e),x=1-f;for(let g=0;g!==r;++g)i[g]=l[n+g]*x+l[h+g]*f;return i}let u=r*2,p=t-1;for(let f=0;f!==r;++f){let x=l[n+f],g=l[h+f],m=p*u+f*2,b=v[m],S=v[m+1],C=t*u+f*2,A=o[C],L=o[C+1],d=ee(a,e,b,A,c);i[f]=x9(d,x,S,L,g)}return i}};function x9(s,t,e,a,c){let i=1-s;return i*i*i*t+3*i*i*s*e+3*i*s*s*a+s*s*s*c}function te(s,t,e,a,c){let i=1-s;return 3*i*i*(e-t)+6*i*s*(a-e)+3*s*s*(c-a)}function ee(s,t,e,a,c){let i=(s-t)/(c-t);for(let l=0;l<8;l++){let r=x9(i,t,e,a,c)-s;if(Math.abs(r)<1e-10)break;let h=te(i,t,e,a,c);if(Math.abs(h)<1e-10)break;i=Math.max(0,Math.min(1,i-r/h))}return i}var q0=class{constructor(t,e,a,c){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=w3(e,this.TimeBufferType),this.values=w3(a,this.ValueBufferType),this.setInterpolation(c||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,a;if(e.toJSON!==this.toJSON)a=e.toJSON(t);else{a={name:t.name,times:w3(t.times,Array),values:w3(t.values,Array)};let c=t.getInterpolation();c!==t.DefaultInterpolation&&(a.interpolation=c),Y4(t.settings)&&(a.settings={inTangents:w3(t.settings.inTangents,Array),outTangents:w3(t.settings.outTangents,Array)})}return a.type=t.ValueTypeName,a}InterpolantFactoryMethodDiscrete(t){return new x5(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new b5(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new M5(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new w5(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case J3:e=this.InterpolantFactoryMethodDiscrete;break;case n5:e=this.InterpolantFactoryMethodLinear;break;case Q4:e=this.InterpolantFactoryMethodSmooth;break;case W6:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return _1("KeyframeTrack:",a),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return J3;case this.InterpolantFactoryMethodLinear:return n5;case this.InterpolantFactoryMethodSmooth:return Q4;case this.InterpolantFactoryMethodBezier:return W6}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let a=0,c=e.length;a!==c;++a)e[a]+=t;Y4(this.settings)&&(_8(this.settings.inTangents,t),_8(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let a=0,c=e.length;a!==c;++a)e[a]*=t;Y4(this.settings)&&(H8(this.settings.inTangents,t),H8(this.settings.outTangents,t))}return this}trim(t,e){let a=this.times,c=a.length,i=0,l=c-1;for(;i!==c&&a[i]<t;)++i;for(;l!==-1&&a[l]>e;)--l;if(++l,i!==0||l!==c){i>=l&&(l=Math.max(l,1),i=l-1);let r=this.getValueSize();this.times=a.slice(i,l),this.values=this.values.slice(i*r,l*r)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(E1("KeyframeTrack: Invalid value size in track.",this),t=!1);let a=this.times,c=this.values,i=a.length;i===0&&(E1("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let r=0;r!==i;r++){let h=a[r];if(typeof h=="number"&&isNaN(h)){E1("KeyframeTrack: Time is not a valid number.",this,r,h),t=!1;break}if(l!==null&&l>h){E1("KeyframeTrack: Out of order keys.",this,r,h,l),t=!1;break}l=h}if(c!==void 0&&ft(c))for(let r=0,h=c.length;r!==h;++r){let n=c[r];if(isNaN(n)){E1("KeyframeTrack: Value is not a valid number.",this,r,n),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),a=this.getValueSize(),c=this.getInterpolation()===Q4,i=t.length-1,l=1;for(let r=1;r<i;++r){let h=!1,n=t[r],o=t[r+1];if(n!==o&&(r!==1||n!==t[0]))if(c)h=!0;else{let v=r*a,u=v-a,p=v+a;for(let f=0;f!==a;++f){let x=e[v+f];if(x!==e[u+f]||x!==e[p+f]){h=!0;break}}}if(h){if(r!==l){t[l]=t[r];let v=r*a,u=l*a;for(let p=0;p!==a;++p)e[u+p]=e[v+p]}++l}}if(i>0){t[l]=t[i];for(let r=i*a,h=l*a,n=0;n!==a;++n)e[h+n]=e[r+n];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*a)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),a=this.constructor,c=new a(this.name,t,e);return c.createInterpolant=this.createInterpolant,Y4(this.settings)&&(c.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),c}};function _8(s,t){for(let e=0,a=s.length;e!==a;e+=2)s[e]+=t}function H8(s,t){for(let e=0,a=s.length;e!==a;e+=2)s[e]*=t}q0.prototype.ValueTypeName="";q0.prototype.TimeBufferType=Float32Array;q0.prototype.ValueBufferType=Float32Array;q0.prototype.DefaultInterpolation=n5;var W2=class extends q0{constructor(t,e,a){super(t,e,a)}};W2.prototype.ValueTypeName="bool";W2.prototype.ValueBufferType=Array;W2.prototype.DefaultInterpolation=J3;W2.prototype.InterpolantFactoryMethodLinear=void 0;W2.prototype.InterpolantFactoryMethodSmooth=void 0;var C5=class extends q0{constructor(t,e,a,c){super(t,e,a,c)}};C5.prototype.ValueTypeName="color";var y5=class extends q0{constructor(t,e,a,c){super(t,e,a,c)}};y5.prototype.ValueTypeName="number";var A5=class extends q2{constructor(t,e,a,c){super(t,e,a,c)}interpolate_(t,e,a,c){let i=this.resultBuffer,l=this.sampleValues,r=this.valueSize,h=(a-e)/(c-e),n=t*r;for(let o=n+r;n!==o;n+=4)o2.slerpFlat(i,0,l,n-r,l,n,h);return i}},n4=class extends q0{constructor(t,e,a,c){super(t,e,a,c)}InterpolantFactoryMethodLinear(t){return new A5(this.times,this.values,this.getValueSize(),t)}};n4.prototype.ValueTypeName="quaternion";n4.prototype.InterpolantFactoryMethodSmooth=void 0;var X2=class extends q0{constructor(t,e,a){super(t,e,a)}};X2.prototype.ValueTypeName="string";X2.prototype.ValueBufferType=Array;X2.prototype.DefaultInterpolation=J3;X2.prototype.InterpolantFactoryMethodLinear=void 0;X2.prototype.InterpolantFactoryMethodSmooth=void 0;var L5=class extends q0{constructor(t,e,a,c){super(t,e,a,c)}};L5.prototype.ValueTypeName="vector";var S5=class{constructor(t,e,a){let c=this,i=!1,l=0,r=0,h,n=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=a,this._abortController=null,this.itemStart=function(o){r++,i===!1&&c.onStart!==void 0&&c.onStart(o,l,r),i=!0},this.itemEnd=function(o){l++,c.onProgress!==void 0&&c.onProgress(o,l,r),l===r&&(i=!1,c.onLoad!==void 0&&c.onLoad())},this.itemError=function(o){c.onError!==void 0&&c.onError(o)},this.resolveURL=function(o){return o=o.normalize("NFC"),h?h(o):o},this.setURLModifier=function(o){return h=o,this},this.addHandler=function(o,v){return n.push(o,v),this},this.removeHandler=function(o){let v=n.indexOf(o);return v!==-1&&n.splice(v,2),this},this.getHandler=function(o){for(let v=0,u=n.length;v<u;v+=2){let p=n[v],f=n[v+1];if(p.global&&(p.lastIndex=0),p.test(o))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},w9=new S5,_5=class{constructor(t){this.manager=t!==void 0?t:w9,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let a=this;return new Promise(function(c,i){a.load(t,c,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_5.DEFAULT_MATERIAL_NAME="__DEFAULT";var o4=class extends E0{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new R1(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},u4=class extends o4{constructor(t,e,a){super(t,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(E0.DEFAULT_UP),this.updateMatrix(),this.groundColor=new R1(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},q6=new h0,V8=new B,E8=new B,H5=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W1(512,512),this.mapType=I0,this.map=null,this.mapPass=null,this.matrix=new h0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new N2,this._frameExtents=new W1(1,1),this._viewportCount=1,this._viewports=[new o0(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;V8.setFromMatrixPosition(t.matrixWorld),e.position.copy(V8),E8.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(E8),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,a,c){q6.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),a.setFromProjectionMatrix(q6,t.coordinateSystem,t.reversedDepth);let i=this._frameExtents,l=c?c.z/i.x:1,r=c?c.w/i.y:1,h=c?c.x/i.x:0,n=c?c.y/i.y:0;t.coordinateSystem===S3||t.reversedDepth?e.set(.5*l,0,0,.5*l+h,0,.5*r,0,.5*r+n,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+h,0,.5*r,0,.5*r+n,0,0,.5,.5,0,0,0,1),e.multiply(q6)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},K4=new B,J4=new o2,l2=new B,m4=class extends E0{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new h0,this.projectionMatrix=new h0,this.projectionMatrixInverse=new h0,this.coordinateSystem=X0,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(K4,J4,l2),l2.x===1&&l2.y===1&&l2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(K4,J4,l2.set(1,1,1)).invert()}updateWorldMatrix(t,e,a=!1){super.updateWorldMatrix(t,e,a),this.matrixWorld.decompose(K4,J4,l2),l2.x===1&&l2.y===1&&l2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(K4,J4,l2.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},R2=new B,T8=new W1,F8=new W1,Z0=class extends m4{constructor(t=50,e=1,a=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=c,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=H3*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Y3*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return H3*2*Math.atan(Math.tan(Y3*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,a){R2.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(R2.x,R2.y).multiplyScalar(-t/R2.z),R2.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(R2.x,R2.y).multiplyScalar(-t/R2.z)}getViewSize(t,e){return this.getViewBounds(t,T8,F8),e.subVectors(F8,T8)}setViewOffset(t,e,a,c,i,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=c,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Y3*.5*this.fov)/this.zoom,a=2*e,c=this.aspect*a,i=-.5*c,l=this.view;if(this.view!==null&&this.view.enabled){let h=l.fullWidth,n=l.fullHeight;i+=l.offsetX*c/h,e-=l.offsetY*a/n,c*=l.width/h,a*=l.height/n}let r=this.filmOffset;r!==0&&(i+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+c,e,e-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var p4=class extends m4{constructor(t=-1,e=1,a=1,c=-1,i=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=a,this.bottom=c,this.near=i,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,a,c,i,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=c,this.view.width=i,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,c=(this.top+this.bottom)/2,i=a-t,l=a+t,r=c+e,h=c-e;if(this.view!==null&&this.view.enabled){let n=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=n*this.view.offsetX,l=i+n*this.view.width,r-=o*this.view.offsetY,h=r-o*this.view.height}this.projectionMatrix.makeOrthographic(i,l,r,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},K6=class extends H5{constructor(){super(new p4(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},l3=class extends o4{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(E0.DEFAULT_UP),this.updateMatrix(),this.target=new E0,this.shadow=new K6}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var C3=-90,y3=1,Z3=class extends E0{constructor(t,e,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let c=new Z0(C3,y3,t,e);c.layers=this.layers,this.add(c);let i=new Z0(C3,y3,t,e);i.layers=this.layers,this.add(i);let l=new Z0(C3,y3,t,e);l.layers=this.layers,this.add(l);let r=new Z0(C3,y3,t,e);r.layers=this.layers,this.add(r);let h=new Z0(C3,y3,t,e);h.layers=this.layers,this.add(h);let n=new Z0(C3,y3,t,e);n.layers=this.layers,this.add(n)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[a,c,i,l,r,h]=e;for(let n of e)this.remove(n);if(t===X0)a.up.set(0,1,0),a.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===S3)a.up.set(0,-1,0),a.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let n of e)this.add(n),n.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:c}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[i,l,r,h,n,o]=this.children,v=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=a.texture.mipmapsAutoUpdate;a.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(a,0,c),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,i),t.setRenderTarget(a,1,c),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(a,2,c),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(a,3,c),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(a,4,c),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),a.texture.mipmapsAutoUpdate=x,t.setRenderTarget(a,5,c),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(v,u,p),t.xr.enabled=f,a.texture.needsPMREMUpdate=!0}},V5=class extends Z0{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var H7="\\[\\]\\.:\\/",ae=new RegExp("["+H7+"]","g"),V7="[^"+H7+"]",se="[^"+H7.replace("\\.","")+"]",ce=/((?:WC+[\/:])*)/.source.replace("WC",V7),ie=/(WCOD+)?/.source.replace("WCOD",se),le=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",V7),re=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",V7),he=new RegExp("^"+ce+ie+le+re+"$"),ne=["material","materials","bones","map"],J6=class{constructor(t,e,a){let c=a||r0.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,c)}getValue(t,e){this.bind();let a=this._targetGroup.nCachedObjects_,c=this._bindings[a];c!==void 0&&c.getValue(t,e)}setValue(t,e){let a=this._bindings;for(let c=this._targetGroup.nCachedObjects_,i=a.length;c!==i;++c)a[c].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].unbind()}},r0=class s{constructor(t,e,a){this.path=e,this.parsedPath=a||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,a){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,a):new s(t,e,a)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ae,"")}static parseTrackName(t){let e=he.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let a={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},c=a.nodeName&&a.nodeName.lastIndexOf(".");if(c!==void 0&&c!==-1){let i=a.nodeName.substring(c+1);ne.indexOf(i)!==-1&&(a.nodeName=a.nodeName.substring(0,c),a.objectName=i)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return a}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let a=t.skeleton.getBoneByName(e);if(a!==void 0)return a}if(t.children){let a=function(i){for(let l=0;l<i.length;l++){let r=i[l];if(r.name===e||r.uuid===e)return r;let h=a(r.children);if(h)return h}return null},c=a(t.children);if(c)return c}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let a=this.resolvedProperty;for(let c=0,i=a.length;c!==i;++c)t[e++]=a[c]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let a=this.resolvedProperty;for(let c=0,i=a.length;c!==i;++c)a[c]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let a=this.resolvedProperty;for(let c=0,i=a.length;c!==i;++c)a[c]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let a=this.resolvedProperty;for(let c=0,i=a.length;c!==i;++c)a[c]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,a=e.objectName,c=e.propertyName,i=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_1("PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let n=e.objectIndex;switch(a){case"materials":if(!t.material){E1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){E1("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){E1("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===n){n=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){E1("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){E1("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[a]===void 0){E1("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[a]}if(n!==void 0){if(t[n]===void 0){E1("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[n]}}let l=t[c];if(l===void 0){let n=e.nodeName;E1("PropertyBinding: Trying to update property for track: "+n+"."+c+" but it wasn't found.",t);return}let r=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?r=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(i!==void 0){if(c==="morphTargetInfluences"){if(!t.geometry){E1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){E1("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[i]!==void 0&&(i=t.morphTargetDictionary[i])}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=i}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=c;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};r0.Composite=J6;r0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};r0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};r0.prototype.GetterByBindingType=[r0.prototype._getValue_direct,r0.prototype._getValue_array,r0.prototype._getValue_arrayElement,r0.prototype._getValue_toArray];r0.prototype.SetterByBindingTypeAndVersioning=[[r0.prototype._setValue_direct,r0.prototype._setValue_direct_setNeedsUpdate,r0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[r0.prototype._setValue_array,r0.prototype._setValue_array_setNeedsUpdate,r0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[r0.prototype._setValue_arrayElement,r0.prototype._setValue_arrayElement_setNeedsUpdate,r0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[r0.prototype._setValue_fromArray,r0.prototype._setValue_fromArray_setNeedsUpdate,r0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hl=new Float32Array(1);var g4=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,_1("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var D7=class D7{constructor(t,e,a,c){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,a,c)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let a=0;a<4;a++)this.elements[a]=t[a+e];return this}set(t,e,a,c){let i=this.elements;return i[0]=t,i[2]=e,i[1]=a,i[3]=c,this}};D7.prototype.isMatrix2=!0;var Q6=D7;function E7(s,t,e,a){let c=oe(a);switch(e){case d7:return s*t;case z7:return s*t/c.components*c.byteLength;case P5:return s*t/c.components*c.byteLength;case Y2:return s*t*2/c.components*c.byteLength;case B5:return s*t*2/c.components*c.byteLength;case f7:return s*t*3/c.components*c.byteLength;case c2:return s*t*4/c.components*c.byteLength;case I5:return s*t*4/c.components*c.byteLength;case M4:case b4:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case x4:case w4:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case O5:case G5:return Math.max(s,16)*Math.max(t,8)/4;case N5:case U5:return Math.max(s,8)*Math.max(t,8)/2;case q5:case W5:case j5:case Y5:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case X5:case C4:case K5:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case J5:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Q5:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case $5:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case t6:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case e6:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case a6:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case s6:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case c6:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case i6:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case l6:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case r6:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case h6:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case n6:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case o6:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case u6:case m6:case p6:return Math.ceil(s/4)*Math.ceil(t/4)*16;case g6:case v6:return Math.ceil(s/4)*Math.ceil(t/4)*8;case y4:case d6:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function oe(s){switch(s){case I0:case m7:return{byteLength:1,components:1};case B3:case p7:case s2:return{byteLength:2,components:1};case D5:case R5:return{byteLength:2,components:4};case e2:case Z5:case a2:return{byteLength:4,components:1};case g7:case v7:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?_1("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function G9(){let s=null,t=!1,e=null,a=null;function c(i,l){a=s.requestAnimationFrame(c),e(i,l)}return{start:function(){t!==!0&&e!==null&&s!==null&&(a=s.requestAnimationFrame(c),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){s=i}}}function me(s){let t=new WeakMap;function e(r,h){let n=r.array,o=r.usage,v=n.byteLength,u=s.createBuffer();s.bindBuffer(h,u),s.bufferData(h,n,o),r.onUploadCallback();let p;if(n instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&n instanceof Float16Array)p=s.HALF_FLOAT;else if(n instanceof Uint16Array)r.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(n instanceof Int16Array)p=s.SHORT;else if(n instanceof Uint32Array)p=s.UNSIGNED_INT;else if(n instanceof Int32Array)p=s.INT;else if(n instanceof Int8Array)p=s.BYTE;else if(n instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(n instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+n);return{buffer:u,type:p,bytesPerElement:n.BYTES_PER_ELEMENT,version:r.version,size:v}}function a(r,h,n){let o=h.array,v=h.updateRanges;if(s.bindBuffer(n,r),v.length===0)s.bufferSubData(n,0,o);else{v.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<v.length;p++){let f=v[u],x=v[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++u,v[u]=x)}v.length=u+1;for(let p=0,f=v.length;p<f;p++){let x=v[p];s.bufferSubData(n,x.start*o.BYTES_PER_ELEMENT,o,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function c(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function i(r){r.isInterleavedBufferAttribute&&(r=r.data);let h=t.get(r);h&&(s.deleteBuffer(h.buffer),t.delete(r))}function l(r,h){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let o=t.get(r);(!o||o.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let n=t.get(r);if(n===void 0)t.set(r,e(r,h));else if(n.version<r.version){if(n.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(n.buffer,r,h),n.version=r.version}}return{get:c,remove:i,update:l}}var pe=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ge=`#ifdef USE_ALPHAHASH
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
#endif`,ve=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,de=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fe=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ze=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Me=`#ifdef USE_AOMAP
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
#endif`,be=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xe=`#ifdef USE_BATCHING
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
#endif`,we=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ce=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ye=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ae=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Le=`#ifdef USE_IRIDESCENCE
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
#endif`,Se=`#ifdef USE_BUMPMAP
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
#endif`,_e=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,He=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ve=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ee=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Te=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fe=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ke=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ze=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,De=`#define PI 3.141592653589793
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
} // validated`,Re=`vec3 transformedNormal = objectNormal;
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
#endif`,Pe=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Be=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ie=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ne=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oe="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ue=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ge=`#ifdef USE_ENVMAP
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
#endif`,qe=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,We=`#ifdef USE_ENVMAP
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
#endif`,Xe=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,je=`#ifdef USE_ENVMAP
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
#endif`,Ye=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ke=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Je=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qe=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$e=`#ifdef USE_GRADIENTMAP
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
}`,ta=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ea=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,aa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sa=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ca=`#ifdef USE_ENVMAP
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
#endif`,ia=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,la=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ra=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ha=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,na=`PhysicalMaterial material;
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
#endif`,oa=`uniform sampler2D dfgLUT;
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
}`,ua=`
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
#endif`,ma=`#if defined( RE_IndirectDiffuse )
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
#endif`,pa=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ga=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,va=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,da=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fa=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,za=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ma=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ba=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wa=`#if defined( USE_POINTS_UV )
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
#endif`,Ca=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ya=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Aa=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,La=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sa=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_a=`#ifdef USE_MORPHTARGETS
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
#endif`,Ha=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Va=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ea=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ta=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ka=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Za=`#ifdef USE_NORMALMAP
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
#endif`,Da=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ra=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pa=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ba=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ia=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Na=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oa=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ua=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ga=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qa=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wa=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xa=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ja=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ya=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ka=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ja=`float getShadowMask() {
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
}`,Qa=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$a=`#ifdef USE_SKINNING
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
#endif`,ts=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,es=`#ifdef USE_SKINNING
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
#endif`,as=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ss=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cs=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,is=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ls=`#ifdef USE_TRANSMISSION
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
#endif`,rs=`#ifdef USE_TRANSMISSION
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
#endif`,hs=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ns=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,os=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,us=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ms=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ps=`uniform sampler2D t2D;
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
}`,gs=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vs=`uniform float backgroundBlurriness;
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
}`,ds=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fs=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zs=`#include <common>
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
}`,Ms=`#if DEPTH_PACKING == 3200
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
}`,bs=`#define DISTANCE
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
}`,xs=`#define DISTANCE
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
}`,ws=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cs=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ys=`uniform float scale;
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
}`,As=`uniform vec3 diffuse;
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
}`,Ls=`#include <common>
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
}`,Ss=`uniform vec3 diffuse;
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
}`,_s=`#define LAMBERT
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
}`,Hs=`#define LAMBERT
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
}`,Vs=`#define MATCAP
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
}`,Es=`#define MATCAP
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
}`,Ts=`#define NORMAL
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
}`,Fs=`#define NORMAL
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
}`,ks=`#define PHONG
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
}`,Zs=`#define PHONG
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
}`,Ds=`#define STANDARD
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
}`,Rs=`#define STANDARD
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
}`,Ps=`#define TOON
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
}`,Bs=`#define TOON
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
}`,Is=`uniform float size;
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
}`,Ns=`uniform vec3 diffuse;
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
}`,Os=`#include <common>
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
}`,Us=`uniform vec3 color;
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
}`,Gs=`uniform float rotation;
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
}`,qs=`uniform vec3 diffuse;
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
}`,B1={alphahash_fragment:pe,alphahash_pars_fragment:ge,alphamap_fragment:ve,alphamap_pars_fragment:de,alphatest_fragment:fe,alphatest_pars_fragment:ze,aomap_fragment:Me,aomap_pars_fragment:be,batching_pars_vertex:xe,batching_vertex:we,begin_vertex:Ce,beginnormal_vertex:ye,bsdfs:Ae,iridescence_fragment:Le,bumpmap_pars_fragment:Se,clipping_planes_fragment:_e,clipping_planes_pars_fragment:He,clipping_planes_pars_vertex:Ve,clipping_planes_vertex:Ee,color_fragment:Te,color_pars_fragment:Fe,color_pars_vertex:ke,color_vertex:Ze,common:De,defaultnormal_vertex:Re,displacementmap_pars_vertex:Pe,displacementmap_vertex:Be,emissivemap_fragment:Ie,emissivemap_pars_fragment:Ne,colorspace_fragment:Oe,colorspace_pars_fragment:Ue,envmap_fragment:Ge,envmap_common_pars_fragment:qe,envmap_pars_fragment:We,envmap_pars_vertex:Xe,envmap_physical_pars_fragment:ca,envmap_vertex:je,fog_vertex:Ye,fog_pars_vertex:Ke,fog_fragment:Je,fog_pars_fragment:Qe,gradientmap_pars_fragment:$e,lightmap_pars_fragment:ta,lights_lambert_fragment:ea,lights_lambert_pars_fragment:aa,lights_pars_begin:sa,lights_toon_fragment:ia,lights_toon_pars_fragment:la,lights_phong_fragment:ra,lights_phong_pars_fragment:ha,lights_physical_fragment:na,lights_physical_pars_fragment:oa,lights_fragment_begin:ua,lights_fragment_maps:ma,lights_fragment_end:pa,lightprobes_pars_fragment:ga,logdepthbuf_fragment:va,logdepthbuf_pars_fragment:da,logdepthbuf_pars_vertex:fa,logdepthbuf_vertex:za,map_fragment:Ma,map_pars_fragment:ba,map_particle_fragment:xa,map_particle_pars_fragment:wa,metalnessmap_fragment:Ca,metalnessmap_pars_fragment:ya,morphinstance_vertex:Aa,morphcolor_vertex:La,morphnormal_vertex:Sa,morphtarget_pars_vertex:_a,morphtarget_vertex:Ha,normal_fragment_begin:Va,normal_fragment_maps:Ea,normal_pars_fragment:Ta,normal_pars_vertex:Fa,normal_vertex:ka,normalmap_pars_fragment:Za,clearcoat_normal_fragment_begin:Da,clearcoat_normal_fragment_maps:Ra,clearcoat_pars_fragment:Pa,iridescence_pars_fragment:Ba,opaque_fragment:Ia,packing:Na,premultiplied_alpha_fragment:Oa,project_vertex:Ua,dithering_fragment:Ga,dithering_pars_fragment:qa,roughnessmap_fragment:Wa,roughnessmap_pars_fragment:Xa,shadowmap_pars_fragment:ja,shadowmap_pars_vertex:Ya,shadowmap_vertex:Ka,shadowmask_pars_fragment:Ja,skinbase_vertex:Qa,skinning_pars_vertex:$a,skinning_vertex:ts,skinnormal_vertex:es,specularmap_fragment:as,specularmap_pars_fragment:ss,tonemapping_fragment:cs,tonemapping_pars_fragment:is,transmission_fragment:ls,transmission_pars_fragment:rs,uv_pars_fragment:hs,uv_pars_vertex:ns,uv_vertex:os,worldpos_vertex:us,background_vert:ms,background_frag:ps,backgroundCube_vert:gs,backgroundCube_frag:vs,cube_vert:ds,cube_frag:fs,depth_vert:zs,depth_frag:Ms,distance_vert:bs,distance_frag:xs,equirect_vert:ws,equirect_frag:Cs,linedashed_vert:ys,linedashed_frag:As,meshbasic_vert:Ls,meshbasic_frag:Ss,meshlambert_vert:_s,meshlambert_frag:Hs,meshmatcap_vert:Vs,meshmatcap_frag:Es,meshnormal_vert:Ts,meshnormal_frag:Fs,meshphong_vert:ks,meshphong_frag:Zs,meshphysical_vert:Ds,meshphysical_frag:Rs,meshtoon_vert:Ps,meshtoon_frag:Bs,points_vert:Is,points_frag:Ns,shadow_vert:Os,shadow_frag:Us,sprite_vert:Gs,sprite_frag:qs},v1={common:{diffuse:{value:new R1(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new T1},alphaMap:{value:null},alphaMapTransform:{value:new T1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new T1}},envmap:{envMap:{value:null},envMapRotation:{value:new T1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new T1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new T1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new T1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new T1},normalScale:{value:new W1(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new T1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new T1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new T1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new T1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new R1(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new R1(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new T1},alphaTest:{value:0},uvTransform:{value:new T1}},sprite:{diffuse:{value:new R1(16777215)},opacity:{value:1},center:{value:new W1(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new T1},alphaMap:{value:null},alphaMapTransform:{value:new T1},alphaTest:{value:0}}},v2={basic:{uniforms:F0([v1.common,v1.specularmap,v1.envmap,v1.aomap,v1.lightmap,v1.fog]),vertexShader:B1.meshbasic_vert,fragmentShader:B1.meshbasic_frag},lambert:{uniforms:F0([v1.common,v1.specularmap,v1.envmap,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.fog,v1.lights,{emissive:{value:new R1(0)},envMapIntensity:{value:1}}]),vertexShader:B1.meshlambert_vert,fragmentShader:B1.meshlambert_frag},phong:{uniforms:F0([v1.common,v1.specularmap,v1.envmap,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.fog,v1.lights,{emissive:{value:new R1(0)},specular:{value:new R1(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:B1.meshphong_vert,fragmentShader:B1.meshphong_frag},standard:{uniforms:F0([v1.common,v1.envmap,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.roughnessmap,v1.metalnessmap,v1.fog,v1.lights,{emissive:{value:new R1(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:B1.meshphysical_vert,fragmentShader:B1.meshphysical_frag},toon:{uniforms:F0([v1.common,v1.aomap,v1.lightmap,v1.emissivemap,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.gradientmap,v1.fog,v1.lights,{emissive:{value:new R1(0)}}]),vertexShader:B1.meshtoon_vert,fragmentShader:B1.meshtoon_frag},matcap:{uniforms:F0([v1.common,v1.bumpmap,v1.normalmap,v1.displacementmap,v1.fog,{matcap:{value:null}}]),vertexShader:B1.meshmatcap_vert,fragmentShader:B1.meshmatcap_frag},points:{uniforms:F0([v1.points,v1.fog]),vertexShader:B1.points_vert,fragmentShader:B1.points_frag},dashed:{uniforms:F0([v1.common,v1.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:B1.linedashed_vert,fragmentShader:B1.linedashed_frag},depth:{uniforms:F0([v1.common,v1.displacementmap]),vertexShader:B1.depth_vert,fragmentShader:B1.depth_frag},normal:{uniforms:F0([v1.common,v1.bumpmap,v1.normalmap,v1.displacementmap,{opacity:{value:1}}]),vertexShader:B1.meshnormal_vert,fragmentShader:B1.meshnormal_frag},sprite:{uniforms:F0([v1.sprite,v1.fog]),vertexShader:B1.sprite_vert,fragmentShader:B1.sprite_frag},background:{uniforms:{uvTransform:{value:new T1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:B1.background_vert,fragmentShader:B1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new T1}},vertexShader:B1.backgroundCube_vert,fragmentShader:B1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:B1.cube_vert,fragmentShader:B1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:B1.equirect_vert,fragmentShader:B1.equirect_frag},distance:{uniforms:F0([v1.common,v1.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:B1.distance_vert,fragmentShader:B1.distance_frag},shadow:{uniforms:F0([v1.lights,v1.fog,{color:{value:new R1(0)},opacity:{value:1}}]),vertexShader:B1.shadow_vert,fragmentShader:B1.shadow_frag}};v2.physical={uniforms:F0([v2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new T1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new T1},clearcoatNormalScale:{value:new W1(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new T1},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new T1},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new T1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new T1},sheen:{value:0},sheenColor:{value:new R1(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new T1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new T1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new T1},transmissionSamplerSize:{value:new W1},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new T1},attenuationDistance:{value:0},attenuationColor:{value:new R1(0)},specularColor:{value:new R1(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new T1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new T1},anisotropyVector:{value:new W1},anisotropyMap:{value:null},anisotropyMapTransform:{value:new T1}}]),vertexShader:B1.meshphysical_vert,fragmentShader:B1.meshphysical_frag};var z6={r:0,b:0,g:0},Ws=new h0,q9=new T1;q9.set(-1,0,0,0,1,0,0,0,1);function Xs(s,t,e,a,c,i){let l=new R1(0),r=c===!0?0:1,h,n,o=null,v=0,u=null;function p(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let C=b.backgroundBlurriness>0;S=t.get(S,C)}return S}function f(b){let S=!1,C=p(b);C===null?g(l,r):C&&C.isColor&&(g(C,1),S=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,i):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,i),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,S){let C=p(S);C&&C.isCubeTexture?(n===void 0&&(n=new B0(new T0(1,1,1),new u2({name:"BackgroundCubeMaterial",uniforms:u3(v2.backgroundCube.uniforms),vertexShader:v2.backgroundCube.vertexShader,fragmentShader:v2.backgroundCube.fragmentShader,side:P0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),n.geometry.deleteAttribute("normal"),n.geometry.deleteAttribute("uv"),n.onBeforeRender=function(A,L,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(n.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(n)),n.material.uniforms.envMap.value=C,n.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,n.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,n.material.uniforms.backgroundRotation.value.setFromMatrix4(Ws.makeRotationFromEuler(S.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&n.material.uniforms.backgroundRotation.value.premultiply(q9),n.material.toneMapped=G1.getTransfer(C.colorSpace)!==$1,(o!==C||v!==C.version||u!==s.toneMapping)&&(n.material.needsUpdate=!0,o=C,v=C.version,u=s.toneMapping),n.layers.enableAll(),b.unshift(n,n.geometry,n.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new B0(new O2(2,2),new u2({name:"BackgroundMaterial",uniforms:u3(v2.background.uniforms),vertexShader:v2.background.vertexShader,fragmentShader:v2.background.fragmentShader,side:j2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=G1.getTransfer(C.colorSpace)!==$1,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(o!==C||v!==C.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,o=C,v=C.version,u=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function g(b,S){b.getRGB(z6,_7(s)),e.buffers.color.setClear(z6.r,z6.g,z6.b,S,i)}function m(){n!==void 0&&(n.geometry.dispose(),n.material.dispose(),n=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return l},setClearColor:function(b,S=1){l.set(b),r=S,g(l,r)},getClearAlpha:function(){return r},setClearAlpha:function(b){r=b,g(l,r)},render:f,addToRenderList:x,dispose:m}}function js(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),a={},c=u(null),i=c,l=!1;function r(k,Z,O,V,U){let W=!1,I=v(k,V,O,Z);i!==I&&(i=I,n(i.object)),W=p(k,V,O,U),W&&f(k,V,O,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(W||l)&&(l=!1,C(k,Z,O,V),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function h(){return s.createVertexArray()}function n(k){return s.bindVertexArray(k)}function o(k){return s.deleteVertexArray(k)}function v(k,Z,O,V){let U=V.wireframe===!0,W=a[Z.id];W===void 0&&(W={},a[Z.id]=W);let I=k.isInstancedMesh===!0?k.id:0,e1=W[I];e1===void 0&&(e1={},W[I]=e1);let G=e1[O.id];G===void 0&&(G={},e1[O.id]=G);let Q=G[U];return Q===void 0&&(Q=u(h()),G[U]=Q),Q}function u(k){let Z=[],O=[],V=[];for(let U=0;U<e;U++)Z[U]=0,O[U]=0,V[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:O,attributeDivisors:V,object:k,attributes:{},index:null}}function p(k,Z,O,V){let U=i.attributes,W=Z.attributes,I=0,e1=O.getAttributes();for(let G in e1)if(e1[G].location>=0){let $=U[G],M1=W[G];if(M1===void 0&&(G==="instanceMatrix"&&k.instanceMatrix&&(M1=k.instanceMatrix),G==="instanceColor"&&k.instanceColor&&(M1=k.instanceColor)),$===void 0||$.attribute!==M1||M1&&$.data!==M1.data)return!0;I++}return i.attributesNum!==I||i.index!==V}function f(k,Z,O,V){let U={},W=Z.attributes,I=0,e1=O.getAttributes();for(let G in e1)if(e1[G].location>=0){let $=W[G];$===void 0&&(G==="instanceMatrix"&&k.instanceMatrix&&($=k.instanceMatrix),G==="instanceColor"&&k.instanceColor&&($=k.instanceColor));let M1={};M1.attribute=$,$&&$.data&&(M1.data=$.data),U[G]=M1,I++}i.attributes=U,i.attributesNum=I,i.index=V}function x(){let k=i.newAttributes;for(let Z=0,O=k.length;Z<O;Z++)k[Z]=0}function g(k){m(k,0)}function m(k,Z){let O=i.newAttributes,V=i.enabledAttributes,U=i.attributeDivisors;O[k]=1,V[k]===0&&(s.enableVertexAttribArray(k),V[k]=1),U[k]!==Z&&(s.vertexAttribDivisor(k,Z),U[k]=Z)}function b(){let k=i.newAttributes,Z=i.enabledAttributes;for(let O=0,V=Z.length;O<V;O++)Z[O]!==k[O]&&(s.disableVertexAttribArray(O),Z[O]=0)}function S(k,Z,O,V,U,W,I){I===!0?s.vertexAttribIPointer(k,Z,O,U,W):s.vertexAttribPointer(k,Z,O,V,U,W)}function C(k,Z,O,V){x();let U=V.attributes,W=O.getAttributes(),I=Z.defaultAttributeValues;for(let e1 in W){let G=W[e1];if(G.location>=0){let Q=U[e1];if(Q===void 0&&(e1==="instanceMatrix"&&k.instanceMatrix&&(Q=k.instanceMatrix),e1==="instanceColor"&&k.instanceColor&&(Q=k.instanceColor)),Q!==void 0){let $=Q.normalized,M1=Q.itemSize,V1=t.get(Q);if(V1===void 0)continue;let j=V1.buffer,t1=V1.type,f1=V1.bytesPerElement,A1=t1===s.INT||t1===s.UNSIGNED_INT||Q.gpuType===Z5;if(Q.isInterleavedBufferAttribute){let p1=Q.data,F1=p1.isInterleavedBuffer===!0?p1.stride:p1.itemSize,u0=Q.offset;if(p1.isInstancedInterleavedBuffer||p1.isInstancedBufferAttribute){for(let y1=0;y1<G.locationSize;y1++)m(G.location+y1,p1.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=p1.meshPerAttribute*p1.count)}else for(let y1=0;y1<G.locationSize;y1++)g(G.location+y1);s.bindBuffer(s.ARRAY_BUFFER,j);for(let y1=0;y1<G.locationSize;y1++)S(G.location+y1,M1/G.locationSize,t1,$,F1*f1,(u0+M1/G.locationSize*y1)*f1,A1)}else{if(Q.isInstancedBufferAttribute){for(let p1=0;p1<G.locationSize;p1++)m(G.location+p1,Q.meshPerAttribute);k.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let p1=0;p1<G.locationSize;p1++)g(G.location+p1);s.bindBuffer(s.ARRAY_BUFFER,j);for(let p1=0;p1<G.locationSize;p1++)S(G.location+p1,M1/G.locationSize,t1,$,M1*f1,M1/G.locationSize*p1*f1,A1)}}else if(I!==void 0){let $=I[e1];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(G.location,$);break;case 3:s.vertexAttrib3fv(G.location,$);break;case 4:s.vertexAttrib4fv(G.location,$);break;default:s.vertexAttrib1fv(G.location,$)}}}}b()}function A(){F();for(let k in a){let Z=a[k];for(let O in Z){let V=Z[O];for(let U in V){let W=V[U];for(let I in W)o(W[I].object),delete W[I];delete V[U]}}delete a[k]}}function L(k){if(a[k.id]===void 0)return;let Z=a[k.id];for(let O in Z){let V=Z[O];for(let U in V){let W=V[U];for(let I in W)o(W[I].object),delete W[I];delete V[U]}}delete a[k.id]}function d(k){for(let Z in a){let O=a[Z];for(let V in O){let U=O[V];if(U[k.id]===void 0)continue;let W=U[k.id];for(let I in W)o(W[I].object),delete W[I];delete U[k.id]}}}function w(k){for(let Z in a){let O=a[Z],V=k.isInstancedMesh===!0?k.id:0,U=O[V];if(U!==void 0){for(let W in U){let I=U[W];for(let e1 in I)o(I[e1].object),delete I[e1];delete U[W]}delete O[V],Object.keys(O).length===0&&delete a[Z]}}}function F(){_(),l=!0,i!==c&&(i=c,n(i.object))}function _(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:r,reset:F,resetDefaultState:_,dispose:A,releaseStatesOfGeometry:L,releaseStatesOfObject:w,releaseStatesOfProgram:d,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Ys(s,t,e){let a;function c(h){a=h}function i(h,n){s.drawArrays(a,h,n),e.update(n,a,1)}function l(h,n,o){o!==0&&(s.drawArraysInstanced(a,h,n,o),e.update(n,a,o))}function r(h,n,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,h,0,n,0,o);let u=0;for(let p=0;p<o;p++)u+=n[p];e.update(u,a,1)}this.setMode=c,this.render=i,this.renderInstances=l,this.renderMultiDraw=r}function Ks(s,t,e,a){let c;function i(){if(c!==void 0)return c;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");c=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function l(d){return!(d!==c2&&a.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(d){let w=d===s2&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==I0&&d!==a2&&!w&&a.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let n=e.precision!==void 0?e.precision:"highp",o=h(n);o!==n&&(_1("WebGLRenderer:",n,"not supported, using",o,"instead."),n=o);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&_1("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&_1("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:r,precision:n,logarithmicDepthBuffer:u,reversedDepthBuffer:v,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:C,maxSamples:A,samples:L}}function Js(s){let t=this,e=null,a=0,c=!1,i=!1,l=new t2,r=new T1,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,u){let p=v.length!==0||u||a!==0||c;return c=u,a=v.length,p},this.beginShadows=function(){i=!0,o(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(v,u){e=o(v,u,0)},this.setState=function(v,u,p){let f=v.clippingPlanes,x=v.clipIntersection,g=v.clipShadows,m=s.get(v);if(!c||f===null||f.length===0||i&&!g)i?o(null):n();else{let b=i?0:a,S=b*4,C=m.clippingState||null;h.value=C,C=o(f,u,S,p);for(let A=0;A!==S;++A)C[A]=e[A];m.clippingState=C,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function n(){h.value!==e&&(h.value=e,h.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function o(v,u,p,f){let x=v!==null?v.length:0,g=null;if(x!==0){if(g=h.value,f!==!0||g===null){let m=p+x*4,b=u.matrixWorldInverse;r.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,C=p;S!==x;++S,C+=4)l.copy(v[S]).applyMatrix4(b,r),l.normal.toArray(g,C),g[C+3]=l.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var S4=class extends G0{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let a={width:t,height:t,depth:1},c=[a,a,a,a,a,a];this.texture=new l4(c),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new T0(5,5,5),i=new u2({name:"CubemapFromEquirect",uniforms:u3(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:P0,blending:r3});i.uniforms.tEquirect.value=e;let l=new B0(c,i),r=e.minFilter;return e.minFilter===_2&&(e.minFilter=D0),new Z3(1,10,this).update(t,l),e.minFilter=r,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,a=!0,c=!0){let i=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,a,c);t.setRenderTarget(i)}},C9=256,Qs=3,$s=20,W9=256,X9=16,tc=3,ec=new B,ac=new R1,b6=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Z3(1,10,null),this._boxMesh=new B0(new T0(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,a=.1,c=100,i={}){let{size:l=256,position:r=ec}=i,h=this._renderer;this._setSize(l);let n=this._allocateTarget(),o=this._getSourceTarget(!0);e>0&&(o.texture.mipmapsAutoUpdate=!1);let v=h.autoClear,u=h.autoClearColor,p=h.autoClearDepth,f=h.autoClearStencil,x=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,x===null&&(t.background=h.getClearColor(ac));let g=new Z3(a,c,o);return g.position.copy(r),g.update(h,t),h.autoClear=v,h.autoClearColor=u,h.autoClearDepth=p,h.autoClearStencil=f,t.background=x,e>0&&(o.texture.mipmapsAutoUpdate=!0,this._blur(n,e)),this._applyPMREM(n),n}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L9(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A9(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(C9,A7(t))}_fromTexture(t,e){t.mapping===n3||t.mapping===P3?this._setSize(t.image.length===0?C9:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let a=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(a),a}_allocateTarget(){let t=this._cubeSize,e=y9(t,!1,!1),a=Math.log2(t)-Qs;for(let c=0;c<=a;c++)e.texture.mipmaps.push({width:t>>c,height:t>>c});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,a=this._sourceTarget;return(a===null||a.width!==e||t&&a.depthBuffer===!1)&&(a!==null&&a.dispose(),this._sourceTarget=y9(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,a){let c=this._boxMesh,i=this._cubeCamera;c.material=a,i.renderTarget=t,i.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),i.update(this._renderer,c),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===n3||t.mapping===P3?(this._cubemapMaterial===null&&(this._cubemapMaterial=L9()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=A9()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sc(),this._integrationMaterial=cc());let e=this._cubeSize,a=t.texture.mipmaps.length-1,c=this._ggxMaterial.uniforms;c.envMap.value=this._sourceTarget.texture;let i=this._integrationMaterial.uniforms;i.envMap.value=this._sourceTarget.texture,i.sourceLod.value=Math.log2(e/X9);for(let l=0;l<=a;l++){let r=s.lodToRoughness(l,a);if(l>a-tc)i.roughness.value=r,this._renderCube(t,l,this._integrationMaterial);else{let h=r>0?Math.log2(e)+.5*Math.log2(6/(W9*Math.pow(r,4)))+.5:0;c.roughness.value=r,c.lodBias.value=h,this._renderCube(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ic());let a=this._blurMaterial,c=a.uniforms,i=this._sourceTarget;c.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,c.envMap.value=i.texture,this._renderCube(t,0,a),c.envMap.value=t.texture,this._renderCube(i,0,a)}};function y9(s,t,e){return new S4(s,{minFilter:_2,generateMipmaps:t,type:s2,colorSpace:Q3,depthBuffer:e})}function _4(s,t,e){return new u2({name:s,uniforms:t,vertexShader:B1.cube_vert,fragmentShader:e,side:P0,blending:r3,depthTest:!1,depthWrite:!1})}function sc(){return _4("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${W9}u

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
	`)}function cc(){return _4("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:X9}},`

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
	`)}function ic(){return _4("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$s}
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
	`)}function A9(){return _4("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L9(){return _4("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lc(s){let t=new WeakMap,e=new WeakMap,a=null;function c(u,p=!1){return u==null?null:p?l(u):i(u)}function i(u){if(u&&u.isTexture){let p=u.mapping;if(p===T5||p===F5)if(t.has(u)){let f=t.get(u).texture;return r(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let x=new S4(f.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",n),r(x.texture,u.mapping)}else return null}}return u}function l(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,f=p===T5||p===F5,x=p===n3||p===P3;if(f||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return a===null&&(a=new b6(s)),g=f?a.fromEquirectangular(u,g):a.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return f&&b&&b.height>0||x&&b&&h(b)?(a===null&&(a=new b6(s)),g=f?a.fromEquirectangular(u):a.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",o),g.texture):null}}}return u}function r(u,p){return p===T5?u.mapping=n3:p===F5&&(u.mapping=P3),u}function h(u){let p=0,f=6;for(let x=0;x<f;x++)u[x]!==void 0&&p++;return p===f}function n(u){let p=u.target;p.removeEventListener("dispose",n);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function o(u){let p=u.target;p.removeEventListener("dispose",o);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function v(){t=new WeakMap,e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:c,dispose:v}}function rc(s){let t={};function e(a){if(t[a]!==void 0)return t[a];let c=s.getExtension(a);return t[a]=c,c}return{has:function(a){return e(a)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(a){let c=e(a);return c===null&&j3("WebGLRenderer: "+a+" extension not supported."),c}}}function hc(s,t,e,a){let c={},i=new WeakMap,l=new FinalizationRegistry(f=>delete c[f]);function r(f){h(f.target)}function h(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete c[f.id],l.unregister(f);let x=i.get(f);x&&(t.remove(x),i.delete(f)),a.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function n(f,x){return c[x.id]!==void 0||(x.addEventListener("dispose",r),c[x.id]=new WeakRef(x),l.register(x,x.id,x),e.memory.geometries++),x}function o(f){let x=f.attributes;for(let g in x)t.update(x[g],s.ARRAY_BUFFER)}function v(f){let x=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?i4:c4,C=new S(Math.ceil(b/3)*6,1),A=C.array;if(x!==null){let d=x.array;m=x.version;for(let w=0,F=0;w<b;w+=3){let _=d[w+0],k=d[w+1],Z=d[w+2];A[F++]=_,A[F++]=k,A[F++]=k,A[F++]=Z,A[F++]=Z,A[F++]=_}}else{m=g.version;for(let d=0,w=0;d<b;d+=3){let F=d+0,_=d+1,k=d+2;A[w++]=F,A[w++]=_,A[w++]=_,A[w++]=k,A[w++]=k,A[w++]=F}}C.version=m;let L=i.get(f);L&&t.remove(L),i.set(f,C)}function u(f){let x=i.get(f);if(x){let g=f.index;g!==null&&x.version<g.version&&v(f)}else v(f);return i.get(f)}function p(){for(let f in c){let x=c[f].deref();x!==void 0&&h(x)}}return{get:n,update:o,getWireframeAttribute:u,dispose:p}}function nc(s,t,e){let a;function c(v){a=v}let i,l;function r(v){i=v.type,l=v.bytesPerElement}function h(v,u){s.drawElements(a,u,i,v*l),e.update(u,a,1)}function n(v,u,p){p!==0&&(s.drawElementsInstanced(a,u,i,v*l,p),e.update(u,a,p))}function o(v,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,u,0,i,v,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];e.update(x,a,1)}this.setMode=c,this.setIndex=r,this.render=h,this.renderInstances=n,this.renderMultiDraw=o}function oc(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function a(i,l,r){switch(e.calls++,l){case s.TRIANGLES:e.triangles+=r*(i/3);break;case s.LINES:e.lines+=r*(i/2);break;case s.LINE_STRIP:e.lines+=r*(i-1);break;case s.LINE_LOOP:e.lines+=r*i;break;case s.POINTS:e.points+=r*i;break;default:E1("WebGLInfo: Unknown draw mode:",l);break}}function c(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:c,update:a}}function uc(s,t,e){let a=new WeakMap,c=new o0;function i(l,r,h){let n=l.morphTargetInfluences,o=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,v=o!==void 0?o.length:0,u=a.get(r);if(u===void 0||u.count!==v){let F=function(){d.dispose(),a.delete(r),r.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=r.morphAttributes.position!==void 0,f=r.morphAttributes.normal!==void 0,x=r.morphAttributes.color!==void 0,g=r.morphAttributes.position||[],m=r.morphAttributes.normal||[],b=r.morphAttributes.color||[],S=0;p===!0&&(S=1),f===!0&&(S=2),x===!0&&(S=3);let C=r.attributes.position.count*S,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let L=new Float32Array(C*A*4*v),d=new e4(L,C,A,v);d.type=a2,d.needsUpdate=!0;let w=S*4;for(let _=0;_<v;_++){let k=g[_],Z=m[_],O=b[_],V=C*A*4*_;for(let U=0;U<k.count;U++){let W=U*w;p===!0&&(c.fromBufferAttribute(k,U),L[V+W+0]=c.x,L[V+W+1]=c.y,L[V+W+2]=c.z,L[V+W+3]=0),f===!0&&(c.fromBufferAttribute(Z,U),L[V+W+4]=c.x,L[V+W+5]=c.y,L[V+W+6]=c.z,L[V+W+7]=0),x===!0&&(c.fromBufferAttribute(O,U),L[V+W+8]=c.x,L[V+W+9]=c.y,L[V+W+10]=c.z,L[V+W+11]=O.itemSize===4?c.w:1)}}u={count:v,texture:d,size:new W1(C,A)},a.set(r,u),r.addEventListener("dispose",F)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let p=0;for(let x=0;x<n.length;x++)p+=n[x];let f=r.morphTargetsRelative?1:1-p;h.getUniforms().setValue(s,"morphTargetBaseInfluence",f),h.getUniforms().setValue(s,"morphTargetInfluences",n)}h.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),h.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:i}}function mc(s,t,e,a,c){let i=new WeakMap;function l(n){let o=c.render.frame,v=n.geometry,u=t.get(n,v);if(i.get(u)!==o&&(t.update(u),i.set(u,o)),n.isInstancedMesh&&(n.hasEventListener("dispose",h)===!1&&n.addEventListener("dispose",h),i.get(n)!==o&&(e.update(n.instanceMatrix,s.ARRAY_BUFFER),n.instanceColor!==null&&e.update(n.instanceColor,s.ARRAY_BUFFER),i.set(n,o))),n.isSkinnedMesh){let p=n.skeleton;i.get(p)!==o&&(p.update(),i.set(p,o))}return u}function r(){i=new WeakMap}function h(n){let o=n.target;o.removeEventListener("dispose",h),a.releaseStatesOfObject(o),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:l,dispose:r}}var pc={[i7]:"LINEAR_TONE_MAPPING",[l7]:"REINHARD_TONE_MAPPING",[r7]:"CINEON_TONE_MAPPING",[f4]:"ACES_FILMIC_TONE_MAPPING",[n7]:"AGX_TONE_MAPPING",[o7]:"NEUTRAL_TONE_MAPPING",[h7]:"CUSTOM_TONE_MAPPING"};function gc(s,t,e,a,c,i){let l=new G0(t,e,{type:s,depthBuffer:c,stencilBuffer:i,samples:a?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),r=null,h=null,n=null,o=new Y0;o.setAttribute("position",new n0([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new n0([0,2,0,0,2,0],2));let v=new d5({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new B0(o,v),p=new p4(-1,1,1,-1,0,1),f=null,x=null,g=!1,m,b=null,S=[],C=!1;this.setSize=function(A,L){l.setSize(A,L),r!==null&&r.setSize(A,L),h!==null&&h.setSize(A,L);for(let d=0;d<S.length;d++){let w=S[d];w.setSize&&w.setSize(A,L)}},this.setEffects=function(A){S=A,C=S.length>0&&S[0].isRenderPass===!0;let L=l.width,d=l.height;S.length>0&&r===null&&(r=new G0(L,d,{type:s2,depthBuffer:!1,stencilBuffer:!1}),h=new G0(L,d,{type:s2,depthBuffer:!1,stencilBuffer:!1}));let w=c===!0&&S.some(F=>F.needsDepthTexture===!0);w!==(l.depthTexture!==null)&&(w===!0&&n===null&&(n=new S2(L,d),i===!0&&(n.format=H2,n.type=o3)),l.dispose(),l.depthTexture=w?n:null,l.resolveDepthBuffer=w,l.storeMultisampledDepthBuffer=w);for(let F=0;F<S.length;F++){let _=S[F];_.setSize&&_.setSize(L,d),w&&_.needsDepthTexture===!0&&_.setDepthTexture&&_.setDepthTexture(n)}},this.begin=function(A,L){if(g||A.toneMapping===p2&&S.length===0)return!1;if(b=L,L!==null){let d=L.width,w=L.height;(l.width!==d||l.height!==w)&&this.setSize(d,w)}return C===!1&&A.setRenderTarget(l),m=A.toneMapping,A.toneMapping=p2,!0},this.hasRenderPass=function(){return C},this.end=function(A,L){A.toneMapping=m,g=!0;let d=l,w=r;for(let F=0;F<S.length;F++){let _=S[F];_.enabled!==!1&&(_.render(A,w,d,L),_.needsSwap!==!1&&(d=w,w=w===r?h:r))}if(f!==A.outputColorSpace||x!==A.toneMapping){f=A.outputColorSpace,x=A.toneMapping,v.defines={},G1.getTransfer(f)===$1&&(v.defines.SRGB_TRANSFER="");let F=pc[x];F&&(v.defines[F]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=d.texture,A.setRenderTarget(b),A.render(u,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){l.dispose(),r!==null&&r.dispose(),h!==null&&h.dispose(),o.dispose(),v.dispose()}}var j9=new R0,Y9=new S2(1,1),K9=new r4(1),J9=new e4,Q9=new m5,$9=new l4,S9=[],_9=[],H9=new Float32Array(16),V9=new Float32Array(9),E9=new Float32Array(4);function O3(s,t,e){let a=s[0];if(a<=0||a>0)return s;let c=t*e,i=S9[c];if(i===void 0&&(i=new Float32Array(c),S9[c]=i),t!==0){a.toArray(i,0);for(let l=1,r=0;l!==t;++l)r+=e,s[l].toArray(i,r)}return i}function M0(s,t){if(s.length!==t.length)return!1;for(let e=0,a=s.length;e<a;e++)if(s[e]!==t[e])return!1;return!0}function b0(s,t){for(let e=0,a=t.length;e<a;e++)s[e]=t[e]}function w6(s,t){let e=_9[t];e===void 0&&(e=new Int32Array(t),_9[t]=e);for(let a=0;a!==t;++a)e[a]=s.allocateTextureUnit();return e}function vc(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function dc(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(M0(e,t))return;s.uniform2fv(this.addr,t),b0(e,t)}}function fc(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(M0(e,t))return;s.uniform3fv(this.addr,t),b0(e,t)}}function zc(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(M0(e,t))return;s.uniform4fv(this.addr,t),b0(e,t)}}function Mc(s,t){let e=this.cache,a=t.elements;if(a===void 0){if(M0(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),b0(e,t)}else{if(M0(e,a))return;E9.set(a),s.uniformMatrix2fv(this.addr,!1,E9),b0(e,a)}}function bc(s,t){let e=this.cache,a=t.elements;if(a===void 0){if(M0(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),b0(e,t)}else{if(M0(e,a))return;V9.set(a),s.uniformMatrix3fv(this.addr,!1,V9),b0(e,a)}}function xc(s,t){let e=this.cache,a=t.elements;if(a===void 0){if(M0(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),b0(e,t)}else{if(M0(e,a))return;H9.set(a),s.uniformMatrix4fv(this.addr,!1,H9),b0(e,a)}}function wc(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Cc(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(M0(e,t))return;s.uniform2iv(this.addr,t),b0(e,t)}}function yc(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(M0(e,t))return;s.uniform3iv(this.addr,t),b0(e,t)}}function Ac(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(M0(e,t))return;s.uniform4iv(this.addr,t),b0(e,t)}}function Lc(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Sc(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(M0(e,t))return;s.uniform2uiv(this.addr,t),b0(e,t)}}function _c(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(M0(e,t))return;s.uniform3uiv(this.addr,t),b0(e,t)}}function Hc(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(M0(e,t))return;s.uniform4uiv(this.addr,t),b0(e,t)}}function C6(s){return s.version===0&&(s.compareFunction=x7,s.needsUpdate=!0),s}function Vc(s,t,e){let a=this.cache,c=e.allocateTextureUnit();a[0]!==c&&(s.uniform1i(this.addr,c),a[0]=c);let i;this.type===s.SAMPLER_2D_SHADOW?i=C6(Y9):i=j9,e.setTexture2D(t||i,c)}function Ec(s,t,e){let a=this.cache,c=e.allocateTextureUnit();a[0]!==c&&(s.uniform1i(this.addr,c),a[0]=c),e.setTexture3D(t||Q9,c)}function Tc(s,t,e){let a=this.cache,c=e.allocateTextureUnit();a[0]!==c&&(s.uniform1i(this.addr,c),a[0]=c);let i;this.type===s.SAMPLER_CUBE_SHADOW?i=C6(K9):i=$9,e.setTextureCube(t||i,c)}function Fc(s,t,e){let a=this.cache,c=e.allocateTextureUnit();a[0]!==c&&(s.uniform1i(this.addr,c),a[0]=c),e.setTexture2DArray(t||J9,c)}function kc(s){switch(s){case 5126:return vc;case 35664:return dc;case 35665:return fc;case 35666:return zc;case 35674:return Mc;case 35675:return bc;case 35676:return xc;case 5124:case 35670:return wc;case 35667:case 35671:return Cc;case 35668:case 35672:return yc;case 35669:case 35673:return Ac;case 5125:return Lc;case 36294:return Sc;case 36295:return _c;case 36296:return Hc;case 35678:case 36198:case 36298:case 36306:case 35682:return Vc;case 35679:case 36299:case 36307:return Ec;case 35680:case 36300:case 36308:case 36293:return Tc;case 36289:case 36303:case 36311:case 36292:return Fc}}function Zc(s,t){s.uniform1fv(this.addr,t)}function Dc(s,t){let e=O3(t,this.size,2);s.uniform2fv(this.addr,e)}function Rc(s,t){let e=O3(t,this.size,3);s.uniform3fv(this.addr,e)}function Pc(s,t){let e=O3(t,this.size,4);s.uniform4fv(this.addr,e)}function Bc(s,t){let e=O3(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ic(s,t){let e=O3(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Nc(s,t){let e=O3(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Oc(s,t){s.uniform1iv(this.addr,t)}function Uc(s,t){s.uniform2iv(this.addr,t)}function Gc(s,t){s.uniform3iv(this.addr,t)}function qc(s,t){s.uniform4iv(this.addr,t)}function Wc(s,t){s.uniform1uiv(this.addr,t)}function Xc(s,t){s.uniform2uiv(this.addr,t)}function jc(s,t){s.uniform3uiv(this.addr,t)}function Yc(s,t){s.uniform4uiv(this.addr,t)}function Kc(s,t,e){let a=this.cache,c=t.length,i=w6(e,c);M0(a,i)||(s.uniform1iv(this.addr,i),b0(a,i));let l;this.type===s.SAMPLER_2D_SHADOW?l=C6(Y9):l=j9;for(let r=0;r!==c;++r)e.setTexture2D(t[r]||l,i[r])}function Jc(s,t,e){let a=this.cache,c=t.length,i=w6(e,c);M0(a,i)||(s.uniform1iv(this.addr,i),b0(a,i));for(let l=0;l!==c;++l)e.setTexture3D(t[l]||Q9,i[l])}function Qc(s,t,e){let a=this.cache,c=t.length,i=w6(e,c);M0(a,i)||(s.uniform1iv(this.addr,i),b0(a,i));let l;this.type===s.SAMPLER_CUBE_SHADOW?l=C6(K9):l=$9;for(let r=0;r!==c;++r)e.setTextureCube(t[r]||l,i[r])}function $c(s,t,e){let a=this.cache,c=t.length,i=w6(e,c);M0(a,i)||(s.uniform1iv(this.addr,i),b0(a,i));for(let l=0;l!==c;++l)e.setTexture2DArray(t[l]||J9,i[l])}function ti(s){switch(s){case 5126:return Zc;case 35664:return Dc;case 35665:return Rc;case 35666:return Pc;case 35674:return Bc;case 35675:return Ic;case 35676:return Nc;case 5124:case 35670:return Oc;case 35667:case 35671:return Uc;case 35668:case 35672:return Gc;case 35669:case 35673:return qc;case 5125:return Wc;case 36294:return Xc;case 36295:return jc;case 36296:return Yc;case 35678:case 36198:case 36298:case 36306:case 35682:return Kc;case 35679:case 36299:case 36307:return Jc;case 35680:case 36300:case 36308:case 36293:return Qc;case 36289:case 36303:case 36311:case 36292:return $c}}var B7=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.setValue=kc(e.type)}},I7=class{constructor(t,e,a){this.id=t,this.addr=a,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ti(e.type)}},N7=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,a){let c=this.seq;for(let i=0,l=c.length;i!==l;++i){let r=c[i];r.setValue(t,e[r.id],a)}}},R7=/(\w+)(\])?(\[|\.)?/g;function T9(s,t){s.seq.push(t),s.map[t.id]=t}function ei(s,t,e){let a=s.name,c=a.length;for(R7.lastIndex=0;;){let i=R7.exec(a),l=R7.lastIndex,r=i[1],h=i[2]==="]",n=i[3];if(h&&(r=r|0),n===void 0||n==="["&&l+2===c){T9(e,n===void 0?new B7(r,s,t):new I7(r,s,t));break}else{let v=e.map[r];v===void 0&&(v=new N7(r),T9(e,v)),e=v}}}var N3=class{constructor(t,e){this.seq=[],this.map={};let a=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<a;++l){let r=t.getActiveUniform(e,l),h=t.getUniformLocation(e,r.name);ei(r,h,this)}let c=[],i=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?c.push(l):i.push(l);c.length>0&&(this.seq=c.concat(i))}setValue(t,e,a,c){let i=this.map[e];i!==void 0&&i.setValue(t,a,c)}setOptional(t,e,a){let c=e[a];c!==void 0&&this.setValue(t,a,c)}static upload(t,e,a,c){for(let i=0,l=e.length;i!==l;++i){let r=e[i],h=a[r.id];h.needsUpdate!==!1&&r.setValue(t,h.value,c)}}static seqWithValue(t,e){let a=[];for(let c=0,i=t.length;c!==i;++c){let l=t[c];l.id in e&&a.push(l)}return a}};function F9(s,t,e){let a=s.createShader(t);return s.shaderSource(a,e),s.compileShader(a),a}var ai=37297,si=0;function ci(s,t){let e=s.split(`
`),a=[],c=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let l=c;l<i;l++){let r=l+1;a.push(`${r===t?">":" "} ${r}: ${e[l]}`)}return a.join(`
`)}var k9=new T1;function ii(s){G1._getMatrix(k9,G1.workingColorSpace,s);let t=`mat3( ${k9.elements.map(e=>e.toFixed(4))} )`;switch(G1.getTransfer(s)){case $3:return[t,"LinearTransferOETF"];case $1:return[t,"sRGBTransferOETF"];default:return _1("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Z9(s,t,e){let a=s.getShaderParameter(t,s.COMPILE_STATUS),i=(s.getShaderInfoLog(t)||"").trim();if(a&&i==="")return"";let l=/ERROR: 0:(\d+)/.exec(i);if(l){let r=parseInt(l[1]);return e.toUpperCase()+`

`+i+`

`+ci(s.getShaderSource(t),r)}else return i}function li(s,t){let e=ii(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ri={[i7]:"Linear",[l7]:"Reinhard",[r7]:"Cineon",[f4]:"ACESFilmic",[n7]:"AgX",[o7]:"Neutral",[h7]:"Custom"};function hi(s,t){let e=ri[t];return e===void 0?(_1("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var M6=new B;function ni(){G1.getLuminanceCoefficients(M6);let s=M6.x.toFixed(4),t=M6.y.toFixed(4),e=M6.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oi(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(L4).join(`
`)}function ui(s){let t=[];for(let e in s){let a=s[e];a!==!1&&t.push("#define "+e+" "+a)}return t.join(`
`)}function mi(s,t){let e={},a=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let c=0;c<a;c++){let i=s.getActiveAttrib(t,c),l=i.name,r=1;i.type===s.FLOAT_MAT2&&(r=2),i.type===s.FLOAT_MAT3&&(r=3),i.type===s.FLOAT_MAT4&&(r=4),e[l]={type:i.type,location:s.getAttribLocation(t,l),locationSize:r}}return e}function L4(s){return s!==""}function D9(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function R9(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pi=/^[ \t]*#include +<([\w\d./]+)>/gm;function O7(s){return s.replace(pi,gi)}function gi(s,t){let e=B1[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return O7(e)}var vi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P9(s){return s.replace(vi,di)}function di(s,t,e,a){let c="";for(let i=parseInt(t);i<parseInt(e);i++)c+=a.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return c}function B9(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var fi={[v4]:"SHADOWMAP_TYPE_PCF",[D3]:"SHADOWMAP_TYPE_VSM"};function zi(s){return fi[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mi={[P3]:"ENVMAP_MODE_REFRACTION"};function bi(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Mi[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xi={[c7]:"ENVMAP_BLENDING_MULTIPLY",[e9]:"ENVMAP_BLENDING_MIX",[a9]:"ENVMAP_BLENDING_ADD"};function wi(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":xi[s.combine]||"ENVMAP_BLENDING_NONE"}function Ci(s,t,e,a){let c=s.getContext(),i=e.defines,l=e.vertexShader,r=e.fragmentShader,h=zi(e),n=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",o=bi(e),v=wi(e),u=oi(e),p=ui(i),f=c.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(L4).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(L4).join(`
`),g.length>0&&(g+=`
`)):(x=[B9(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(L4).join(`
`),g=[B9(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+n:"",e.envMap?"#define "+o:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==p2?"#define TONE_MAPPING":"",e.toneMapping!==p2?B1.tonemapping_pars_fragment:"",e.toneMapping!==p2?hi("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",B1.colorspace_pars_fragment,li("linearToOutputTexel",e.outputColorSpace),ni(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(L4).join(`
`)),l=O7(l),l=D9(l,e),l=R9(l,e),r=O7(r),r=D9(r,e),r=R9(r,e),l=P9(l),r=P9(r),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===w7?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===w7?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+l,S=m+g+r,C=F9(c,c.VERTEX_SHADER,b),A=F9(c,c.FRAGMENT_SHADER,S);c.attachShader(f,C),c.attachShader(f,A),e.index0AttributeName!==void 0?c.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&c.bindAttribLocation(f,0,"position"),c.linkProgram(f);function L(_){if(s.debug.checkShaderErrors){let k=c.getProgramInfoLog(f)||"",Z=c.getShaderInfoLog(C)||"",O=c.getShaderInfoLog(A)||"",V=k.trim(),U=Z.trim(),W=O.trim(),I=!0,e1=!0;if(c.getProgramParameter(f,c.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(c,f,C,A);else{let G=Z9(c,C,"vertex"),Q=Z9(c,A,"fragment");E1("WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(f,c.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+V+`
`+G+`
`+Q)}else V!==""?_1("WebGLProgram: Program Info Log:",V):(U===""||W==="")&&(e1=!1);e1&&(_.diagnostics={runnable:I,programLog:V,vertexShader:{log:U,prefix:x},fragmentShader:{log:W,prefix:g}})}c.deleteShader(C),c.deleteShader(A),d=new N3(c,f),w=mi(c,f)}let d;this.getUniforms=function(){return d===void 0&&L(this),d};let w;this.getAttributes=function(){return w===void 0&&L(this),w};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=c.getProgramParameter(f,ai)),F},this.destroy=function(){a.releaseStatesOfProgram(this),c.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=si++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=C,this.fragmentShader=A,this}var yi=0,U7=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,a){let c=this._getShaderCacheForMaterial(t);return c.has(e)===!1&&(c.add(e),e.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let a of e)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,a=e.get(t);return a===void 0&&(a=new Set,e.set(t,a)),a}_getShaderStage(t){let e=this.shaderCache,a=e.get(t);return a===void 0&&(a=new G7(t),e.set(t,a)),a}},G7=class{constructor(t){this.id=yi++,this.code=t,this.usedTimes=0}};function Ai(s){return s===Y2||s===C4||s===y4}function Li(s,t,e,a,c,i){let l=new a4,r=new U7,h=new Set,n=[],o=new Map,v=a.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return h.add(d),d===0?"uv":`uv${d}`}function f(d,w,F,_,k,Z){let O=_.fog,V=k.geometry,U=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?_.environment:null,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,I=t.get(d.envMap||U,W),e1=u[d.type],G=a.precision;d.precision!==null&&(G=a.getMaxPrecision(d.precision),G!==d.precision&&_1("WebGLProgram.getParameters:",d.precision,"not supported, using",G,"instead."));let Q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,$=Q!==void 0?Q.length:0,M1=0;V.morphAttributes.position!==void 0&&(M1=1),V.morphAttributes.normal!==void 0&&(M1=2),V.morphAttributes.color!==void 0&&(M1=3);let V1,j,t1,f1;if(e1){let g1=v2[e1];V1=g1.vertexShader,j=g1.fragmentShader}else{V1=d.vertexShader,j=d.fragmentShader;let g1=r.getVertexShaderStage(d),e0=r.getFragmentShaderStage(d);r.update(d,g1,e0),t1=g1.id,f1=e0.id}let A1=s.getRenderTarget(),p1=s.state.buffers.depth.getReversed(),F1=k.isInstancedMesh===!0,u0=k.isBatchedMesh===!0,y1=!!d.map,j1=!!d.matcap,J1=!!I,I1=J1&&I.isPMREMTexture===!0,v0=!!d.aoMap,Q1=!!d.lightMap,z0=!!d.bumpMap&&d.wireframe===!1,a0=!!d.normalMap,N0=!!d.displacementMap,g0=!!d.emissiveMap,H1=!!d.metalnessMap,N1=!!d.roughnessMap,Y1=d.anisotropy>0,E=d.clearcoat>0,s0=d.diffuseRoughness>0,t0=d.dispersion>0,c0=d.retroreflectivity>0,m1=d.iridescence>0,m0=d.sheen>0,S1=d.transmission>0,k1=Y1&&!!d.anisotropyMap,y=E&&!!d.clearcoatMap,z=E&&!!d.clearcoatNormalMap,R=E&&!!d.clearcoatRoughnessMap,a1=s0&&!!d.diffuseRoughnessMap,J=m1&&!!d.iridescenceMap,i1=m1&&!!d.iridescenceThicknessMap,o1=m0&&!!d.sheenColorMap,X=m0&&!!d.sheenRoughnessMap,Y=!!d.specularMap,r1=!!d.specularColorMap,H=!!d.specularIntensityMap,K=S1&&!!d.transmissionMap,q=S1&&!!d.thicknessMap,h1=!!d.gradientMap,c1=!!d.alphaMap,l1=d.alphaTest>0,C1=!!d.alphaHash,P1=!!d.extensions,s1=p2;d.toneMapped&&(A1===null||A1.isXRRenderTarget===!0)&&(s1=s.toneMapping);let L1=I1?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,D1={shaderID:e1,shaderType:d.type,shaderName:d.name,vertexShader:V1,fragmentShader:j,defines:d.defines,customVertexShaderID:t1,customFragmentShaderID:f1,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:G,batching:u0,batchingColor:u0&&k._colorsTexture!==null,instancing:F1,instancingColor:F1&&k.instanceColor!==null,instancingMorph:F1&&k.morphTexture!==null,outputColorSpace:A1===null?s.outputColorSpace:A1.isXRRenderTarget===!0?A1.texture.colorSpace:G1.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:y1,matcap:j1,envMap:J1,envMapMode:J1&&I.mapping,envMapPMREM:I1,envMapMaxLod:I1?L1.length-1:null,envMapSize:I1?L1[0].width:null,aoMap:v0,lightMap:Q1,bumpMap:z0,normalMap:a0,displacementMap:N0,emissiveMap:g0,normalMapObjectSpace:a0&&d.normalMapType===i9,normalMapTangentSpace:a0&&d.normalMapType===f6,packedNormalMap:a0&&d.normalMapType===f6&&Ai(d.normalMap.format),metalnessMap:H1,roughnessMap:N1,anisotropy:Y1,anisotropyMap:k1,clearcoat:E,clearcoatMap:y,clearcoatNormalMap:z,clearcoatRoughnessMap:R,diffuseRoughness:s0,diffuseRoughnessMap:a1,dispersion:t0,retroreflection:c0,iridescence:m1,iridescenceMap:J,iridescenceThicknessMap:i1,sheen:m0,sheenColorMap:o1,sheenRoughnessMap:X,specularMap:Y,specularColorMap:r1,specularIntensityMap:H,transmission:S1,transmissionMap:K,thicknessMap:q,gradientMap:h1,opaque:d.transparent===!1&&d.blending===R3&&d.alphaToCoverage===!1,alphaMap:c1,alphaTest:l1,alphaHash:C1,combine:d.combine,mapUv:y1&&p(d.map.channel),aoMapUv:v0&&p(d.aoMap.channel),lightMapUv:Q1&&p(d.lightMap.channel),bumpMapUv:z0&&p(d.bumpMap.channel),normalMapUv:a0&&p(d.normalMap.channel),displacementMapUv:N0&&p(d.displacementMap.channel),emissiveMapUv:g0&&p(d.emissiveMap.channel),metalnessMapUv:H1&&p(d.metalnessMap.channel),roughnessMapUv:N1&&p(d.roughnessMap.channel),anisotropyMapUv:k1&&p(d.anisotropyMap.channel),clearcoatMapUv:y&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:z&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:a1&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:i1&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:o1&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:X&&p(d.sheenRoughnessMap.channel),specularMapUv:Y&&p(d.specularMap.channel),specularColorMapUv:r1&&p(d.specularColorMap.channel),specularIntensityMapUv:H&&p(d.specularIntensityMap.channel),transmissionMapUv:K&&p(d.transmissionMap.channel),thicknessMapUv:q&&p(d.thicknessMap.channel),alphaMapUv:c1&&p(d.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(a0||Y1),vertexNormals:!!V.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(y1||c1),fog:!!O,useFog:d.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||V.attributes.normal===void 0&&a0===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:p1,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:M1,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:Z.filter(g1=>g1.texture!==null).length,numClippingPlanes:i.numPlanes,numClipIntersection:i.numIntersection,dithering:d.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:s1,decodeVideoTexture:y1&&d.map.isVideoTexture===!0&&G1.getTransfer(d.map.colorSpace)===$1,decodeVideoTextureEmissive:g0&&d.emissiveMap.isVideoTexture===!0&&G1.getTransfer(d.emissiveMap.colorSpace)===$1,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===m2,flipSided:d.side===P0,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:P1&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P1&&d.extensions.multiDraw===!0||u0)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return D1.vertexUv1s=h.has(1),D1.vertexUv2s=h.has(2),D1.vertexUv3s=h.has(3),h.clear(),D1}function x(d){let w=[];if(d.shaderID?w.push(d.shaderID):(w.push(d.customVertexShaderID),w.push(d.customFragmentShaderID)),d.defines!==void 0)for(let F in d.defines)w.push(F),w.push(d.defines[F]);return d.isRawShaderMaterial===!1&&(g(w,d),m(w,d),w.push(s.outputColorSpace)),w.push(d.customProgramCacheKey),w.join()}function g(d,w){d.push(w.precision),d.push(w.outputColorSpace),d.push(w.envMapMode),d.push(w.envMapPMREM),d.push(w.envMapMaxLod),d.push(w.envMapSize),d.push(w.mapUv),d.push(w.alphaMapUv),d.push(w.lightMapUv),d.push(w.aoMapUv),d.push(w.bumpMapUv),d.push(w.normalMapUv),d.push(w.displacementMapUv),d.push(w.emissiveMapUv),d.push(w.metalnessMapUv),d.push(w.roughnessMapUv),d.push(w.anisotropyMapUv),d.push(w.clearcoatMapUv),d.push(w.clearcoatNormalMapUv),d.push(w.clearcoatRoughnessMapUv),d.push(w.diffuseRoughnessMapUv),d.push(w.iridescenceMapUv),d.push(w.iridescenceThicknessMapUv),d.push(w.sheenColorMapUv),d.push(w.sheenRoughnessMapUv),d.push(w.specularMapUv),d.push(w.specularColorMapUv),d.push(w.specularIntensityMapUv),d.push(w.transmissionMapUv),d.push(w.thicknessMapUv),d.push(w.combine),d.push(w.fogExp2),d.push(w.sizeAttenuation),d.push(w.morphTargetsCount),d.push(w.numSunLights),d.push(w.numDirLights),d.push(w.numPointLights),d.push(w.numSpotLights),d.push(w.numSpotLightMaps),d.push(w.numHemiLights),d.push(w.numRectAreaLights),d.push(w.numSunLightShadows),d.push(w.numDirLightShadows),d.push(w.numPointLightShadows),d.push(w.numSpotLightShadows),d.push(w.numSpotLightShadowsWithMaps),d.push(w.numLightProbes),d.push(w.numLightProbeGrids),d.push(w.shadowMapType),d.push(w.toneMapping),d.push(w.numClippingPlanes),d.push(w.numClipIntersection),d.push(w.depthPacking)}function m(d,w){l.disableAll(),w.instancing&&l.enable(0),w.instancingColor&&l.enable(1),w.instancingMorph&&l.enable(2),w.matcap&&l.enable(3),w.envMap&&l.enable(4),w.normalMapObjectSpace&&l.enable(5),w.normalMapTangentSpace&&l.enable(6),w.clearcoat&&l.enable(7),w.iridescence&&l.enable(8),w.alphaTest&&l.enable(9),w.vertexColors&&l.enable(10),w.vertexAlphas&&l.enable(11),w.vertexUv1s&&l.enable(12),w.vertexUv2s&&l.enable(13),w.vertexUv3s&&l.enable(14),w.vertexTangents&&l.enable(15),w.anisotropy&&l.enable(16),w.alphaHash&&l.enable(17),w.batching&&l.enable(18),w.dispersion&&l.enable(19),w.retroreflection&&l.enable(24),w.diffuseRoughness&&l.enable(25),w.batchingColor&&l.enable(20),w.gradientMap&&l.enable(21),w.packedNormalMap&&l.enable(22),w.vertexNormals&&l.enable(23),d.push(l.mask),l.disableAll(),w.fog&&l.enable(0),w.useFog&&l.enable(1),w.flatShading&&l.enable(2),w.logarithmicDepthBuffer&&l.enable(3),w.reversedDepthBuffer&&l.enable(4),w.skinning&&l.enable(5),w.morphTargets&&l.enable(6),w.morphNormals&&l.enable(7),w.morphColors&&l.enable(8),w.premultipliedAlpha&&l.enable(9),w.shadowMapEnabled&&l.enable(10),w.doubleSided&&l.enable(11),w.flipSided&&l.enable(12),w.useDepthPacking&&l.enable(13),w.dithering&&l.enable(14),w.transmission&&l.enable(15),w.sheen&&l.enable(16),w.opaque&&l.enable(17),w.pointsUvs&&l.enable(18),w.decodeVideoTexture&&l.enable(19),w.decodeVideoTextureEmissive&&l.enable(20),w.alphaToCoverage&&l.enable(21),w.numLightProbeGrids>0&&l.enable(22),w.hasPositionAttribute&&l.enable(23),d.push(l.mask)}function b(d){let w=u[d.type],F;if(w){let _=v2[w];F=b9.clone(_.uniforms)}else F=d.uniforms;return F}function S(d,w){let F=o.get(w);return F!==void 0?++F.usedTimes:(F=new Ci(s,w,d,c),n.push(F),o.set(w,F)),F}function C(d){if(--d.usedTimes===0){let w=n.indexOf(d);n[w]=n[n.length-1],n.pop(),o.delete(d.cacheKey),d.destroy()}}function A(d){r.remove(d)}function L(){r.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:b,acquireProgram:S,releaseProgram:C,releaseShaderCache:A,programs:n,dispose:L}}function Si(){let s=new WeakMap;function t(l){return s.has(l)}function e(l){let r=s.get(l);return r===void 0&&(r={},s.set(l,r)),r}function a(l){s.delete(l)}function c(l,r,h){s.get(l)[r]=h}function i(){s=new WeakMap}return{has:t,get:e,remove:a,update:c,dispose:i}}function _i(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function I9(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function N9(){let s=[],t=0,e=[],a=[],c=[];function i(){t=0,e.length=0,a.length=0,c.length=0}function l(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function r(u,p,f,x,g,m){let b=s[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:f,materialVariant:l(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=f,b.materialVariant=l(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=g,b.group=m),t++,b}function h(u,p,f,x,g,m,b){b.reversedDepth===!0&&(g=-g);let S=r(u,p,f,x,g,m);f.transmission>0?a.push(S):f.transparent===!0?c.push(S):e.push(S)}function n(u,p,f,x,g,m){let b=r(u,p,f,x,g,m);f.transmission>0?a.unshift(b):f.transparent===!0?c.unshift(b):e.unshift(b)}function o(u,p){e.length>1&&e.sort(u||_i),a.length>1&&a.sort(p||I9),c.length>1&&c.sort(p||I9)}function v(){for(let u=t,p=s.length;u<p;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:a,transparent:c,init:i,push:h,unshift:n,finish:v,sort:o}}function Hi(){let s=new WeakMap;function t(a,c){let i=s.get(a),l;return i===void 0?(l=new N9,s.set(a,[l])):c>=i.length?(l=new N9,i.push(l)):l=i[c],l}function e(){s=new WeakMap}return{get:t,dispose:e}}function Vi(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new R1};break;case"SpotLight":e={position:new B,direction:new B,color:new R1,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new R1,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new R1,groundColor:new R1};break;case"RectAreaLight":e={color:new R1,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function Ei(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W1};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W1};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W1,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Ti=0;function Fi(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ki(s){let t=new Vi,e=Ei(),a={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let n=0;n<9;n++)a.probe.push(new B);let c=new B,i=new h0,l=new h0;function r(n){let o=0,v=0,u=0;for(let Z=0;Z<9;Z++)a.probe[Z].set(0,0,0);let p=0,f=0,x=0,g=0,m=0,b=0,S=0,C=0,A=0,L=0,d=0,w=0,F=0,_=0;n.sort(Fi);for(let Z=0,O=n.length;Z<O;Z++){let V=n[Z],U=V.color,W=V.intensity,I=V.distance,e1=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Y2?e1=V.shadow.map.texture:e1=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)o+=U.r*W,v+=U.g*W,u+=U.b*W;else if(V.isLightProbe){for(let G=0;G<9;G++)a.probe[G].addScaledVector(V.sh.coefficients[G],W);_++}else if(V.isSunLight){let G=t.get(V);if(G.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Q=V.shadow,$=e.get(V);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),a.sunShadow[f]=$,a.sunShadowMap[f]=e1;let M1=Q.getViewportCount();for(let V1=0;V1<M1;V1++)a.sunShadowMatrix[x+V1]=Q.getMatrix(V1),a.sunShadowCascade[x+V1]=Q._cascadeData[V1];x+=M1,f++}a.sun[p]=G,p++}else if(V.isDirectionalLight){let G=t.get(V);if(G.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let Q=V.shadow,$=e.get(V);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,a.directionalShadow[g]=$,a.directionalShadowMap[g]=e1,a.directionalShadowMatrix[g]=V.shadow.matrix,A++}a.directional[g]=G,g++}else if(V.isSpotLight){let G=t.get(V);G.position.setFromMatrixPosition(V.matrixWorld),G.color.copy(U).multiplyScalar(W),G.distance=I,G.coneCos=Math.cos(V.angle),G.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),G.decay=V.decay,a.spot[b]=G;let Q=V.shadow;if(V.map&&(a.spotLightMap[w]=V.map,w++,Q.updateMatrices(V),V.castShadow&&F++),a.spotLightMatrix[b]=Q.matrix,V.castShadow){let $=e.get(V);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,a.spotShadow[b]=$,a.spotShadowMap[b]=e1,d++}b++}else if(V.isRectAreaLight){let G=t.get(V);G.color.copy(U).multiplyScalar(W),G.halfWidth.set(V.width*.5,0,0),G.halfHeight.set(0,V.height*.5,0),a.rectArea[S]=G,S++}else if(V.isPointLight){let G=t.get(V);if(G.color.copy(V.color).multiplyScalar(V.intensity),G.distance=V.distance,G.decay=V.decay,V.castShadow){let Q=V.shadow,$=e.get(V);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,$.shadowCameraNear=Q.camera.near,$.shadowCameraFar=Q.camera.far,a.pointShadow[m]=$,a.pointShadowMap[m]=e1,a.pointShadowMatrix[m]=V.shadow.matrix,L++}a.point[m]=G,m++}else if(V.isHemisphereLight){let G=t.get(V);G.skyColor.copy(V.color).multiplyScalar(W),G.groundColor.copy(V.groundColor).multiplyScalar(W),a.hemi[C]=G,C++}}S>0&&(s.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=v1.LTC_FLOAT_1,a.rectAreaLTC2=v1.LTC_FLOAT_2):(a.rectAreaLTC1=v1.LTC_HALF_1,a.rectAreaLTC2=v1.LTC_HALF_2)),a.ambient[0]=o,a.ambient[1]=v,a.ambient[2]=u;let k=a.hash;(k.sunLength!==p||k.directionalLength!==g||k.pointLength!==m||k.spotLength!==b||k.rectAreaLength!==S||k.hemiLength!==C||k.numSunShadows!==f||k.numDirectionalShadows!==A||k.numPointShadows!==L||k.numSpotShadows!==d||k.numSpotMaps!==w||k.numLightProbes!==_)&&(a.sun.length=p,a.directional.length=g,a.spot.length=b,a.rectArea.length=S,a.point.length=m,a.hemi.length=C,a.sunShadow.length=f,a.sunShadowMap.length=f,a.sunShadowMatrix.length=x,a.sunShadowCascade.length=x,a.directionalShadow.length=A,a.directionalShadowMap.length=A,a.directionalShadowMatrix.length=A,a.pointShadow.length=L,a.pointShadowMap.length=L,a.pointShadowMatrix.length=L,a.spotShadow.length=d,a.spotShadowMap.length=d,a.spotLightMatrix.length=d+w-F,a.spotLightMap.length=w,a.numSpotLightShadowsWithMaps=F,a.numLightProbes=_,k.sunLength=p,k.directionalLength=g,k.pointLength=m,k.spotLength=b,k.rectAreaLength=S,k.hemiLength=C,k.numSunShadows=f,k.numDirectionalShadows=A,k.numPointShadows=L,k.numSpotShadows=d,k.numSpotMaps=w,k.numLightProbes=_,a.version=Ti++)}function h(n,o){let v=0,u=0,p=0,f=0,x=0,g=0,m=o.matrixWorldInverse;for(let b=0,S=n.length;b<S;b++){let C=n[b];if(C.isSunLight){let A=a.sun[v];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(m),v++}else if(C.isDirectionalLight){let A=a.directional[u];A.direction.setFromMatrixPosition(C.matrixWorld),c.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(c),A.direction.transformDirection(m),u++}else if(C.isSpotLight){let A=a.spot[f];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(C.matrixWorld),c.setFromMatrixPosition(C.target.matrixWorld),A.direction.sub(c),A.direction.transformDirection(m),f++}else if(C.isRectAreaLight){let A=a.rectArea[x];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(m),l.identity(),i.copy(C.matrixWorld),i.premultiply(m),l.extractRotation(i),A.halfWidth.set(C.width*.5,0,0),A.halfHeight.set(0,C.height*.5,0),A.halfWidth.applyMatrix4(l),A.halfHeight.applyMatrix4(l),x++}else if(C.isPointLight){let A=a.point[p];A.position.setFromMatrixPosition(C.matrixWorld),A.position.applyMatrix4(m),p++}else if(C.isHemisphereLight){let A=a.hemi[g];A.direction.setFromMatrixPosition(C.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:r,setupView:h,state:a}}function O9(s){let t=new ki(s),e=[],a=[],c=[];function i(v){o.camera=v,e.length=0,a.length=0,c.length=0}function l(v){v.isLightProbeGrid?c.push(v):e.push(v)}function r(v){a.push(v)}function h(){t.setup(e),c.sort((v,u)=>v.priority-u.priority||v.id-u.id)}function n(v){t.setupView(e,v)}let o={lightsArray:e,shadowsArray:a,lightProbeGridArray:c,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:i,state:o,setupLights:h,setupLightsView:n,pushLight:l,pushShadow:r}}function Zi(s){let t=new WeakMap;function e(c,i=0){let l=t.get(c),r;return l===void 0?(r=new O9(s),t.set(c,[r])):i>=l.length?(r=new O9(s),l.push(r)):r=l[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}var Di=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ri=`uniform sampler2D shadow_pass;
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
}`,Pi=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Bi=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],U9=new h0,A4=new B,P7=new B;function Ii(s,t,e){let a=new N2,c=new W1,i=new W1,l=new o0,r=new f5,h=new z5,n={},o=e.maxTextureSize,v={[j2]:P0,[P0]:j2,[m2]:m2},u=new u2({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W1},radius:{value:4}},vertexShader:Di,fragmentShader:Ri}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new Y0;f.setAttribute("position",new h2(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new B0(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=v4;let m=this.type;this.render=function(L,d,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;this.type===D8&&(_1("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=v4);let F=s.getRenderTarget(),_=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(r3),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let O=m!==this.type;O&&d.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(U=>U.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,U=L.length;V<U;V++){let W=L[V],I=W.shadow;if(I===void 0){_1("WebGLShadowMap:",W,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;c.copy(I.mapSize);let e1=I.getFrameExtents();c.multiply(e1),i.copy(I.mapSize),(c.x>o||c.y>o)&&(c.x>o&&(i.x=Math.floor(o/e1.x),c.x=i.x*e1.x,I.mapSize.x=i.x),c.y>o&&(i.y=Math.floor(o/e1.y),c.y=i.y*e1.y,I.mapSize.y=i.y));let G=s.state.buffers.depth.getReversed();if(I.camera._reversedDepth=G,I.map===null||O===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===D3){if(W.isPointLight){_1("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new G0(c.x,c.y,{format:Y2,type:s2,minFilter:D0,magFilter:D0,generateMipmaps:!1}),I.map.texture.name=W.name+".shadowMap",I.map.depthTexture=new S2(c.x,c.y,a2),I.map.depthTexture.name=W.name+".shadowMapDepth",I.map.depthTexture.format=y2,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=y0,I.map.depthTexture.magFilter=y0}else W.isPointLight?(I.map=new S4(c.x),I.map.depthTexture=new r4(c.x,e2)):(I.map=new G0(c.x,c.y),I.map.depthTexture=new S2(c.x,c.y,e2)),I.map.depthTexture.name=W.name+".shadowMap",I.map.depthTexture.format=y2,this.type===v4?(I.map.depthTexture.compareFunction=G?b7:M7,I.map.depthTexture.minFilter=D0,I.map.depthTexture.magFilter=D0):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=y0,I.map.depthTexture.magFilter=y0);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==c.x||I.map.height!==c.y)&&I.map.setSize(c.x,c.y);let Q=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();W.isPointLight!==!0&&I.updateMatrices(W,w);let $=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:w.layers;for(let M1=0;M1<Q;M1++){let V1=I.getCamera(M1);if(W.isPointLight){let j=I.camera,t1=I.matrix,f1=W.distance||j.far;f1!==j.far&&(j.far=f1,j.updateProjectionMatrix()),A4.setFromMatrixPosition(W.matrixWorld),j.position.copy(A4),P7.copy(j.position),P7.add(Pi[M1]),j.up.copy(Bi[M1]),j.lookAt(P7),j.updateMatrixWorld(),t1.makeTranslation(-A4.x,-A4.y,-A4.z),U9.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),I._frustum.setFromProjectionMatrix(U9,j.coordinateSystem,j.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)s.setRenderTarget(I.map,M1),s.clear();else{M1===0&&(s.setRenderTarget(I.map),s.clear());let j=I.getViewport(M1);l.set(i.x*j.x,i.y*j.y,i.x*j.z,i.y*j.w),Z.viewport(l)}a=I.getFrustum(M1),C(d,w,V1,W,$,this.type)}I.isPointLightShadow!==!0&&this.type===D3&&b(I,w),I.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(F,_,k)};function b(L,d){let w=t.update(x);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null?L.mapPass=new G0(c.x,c.y,{format:Y2,type:s2}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),u.uniforms.shadow_pass.value=L.map.depthTexture,u.uniforms.resolution.value.set(L.map.width,L.map.height),u.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(d,null,w,u,x,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value.set(L.map.width,L.map.height),p.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(d,null,w,p,x,null)}function S(L,d,w,F){let _=null,k=w.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(k!==void 0)_=k;else if(_=w.isPointLight===!0?h:r,s.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let Z=_.uuid,O=d.uuid,V=n[Z];V===void 0&&(V={},n[Z]=V);let U=V[O];U===void 0&&(U=_.clone(),V[O]=U,d.addEventListener("dispose",A)),_=U}if(_.visible=d.visible,_.wireframe=d.wireframe,F===D3?_.side=d.shadowSide!==null?d.shadowSide:d.side:_.side=d.shadowSide!==null?d.shadowSide:v[d.side],_.alphaMap=d.alphaMap,_.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,_.map=d.map,_.clipShadows=d.clipShadows,_.clippingPlanes=d.clippingPlanes,_.clipIntersection=d.clipIntersection,_.displacementMap=d.displacementMap,_.displacementScale=d.displacementScale,_.displacementBias=d.displacementBias,_.wireframeLinewidth=d.wireframeLinewidth,_.linewidth=d.linewidth,w.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let Z=s.properties.get(_);Z.light=w}return _}function C(L,d,w,F,_,k){if(L.visible===!1)return;if(L.layers.test(_)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&k===D3)&&(!L.frustumCulled||L.intersectsFrustum(a))){L.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,L.matrixWorld);let V=t.update(L),U=L.material;if(Array.isArray(U)){let W=V.groups;for(let I=0,e1=W.length;I<e1;I++){let G=W[I],Q=U[G.materialIndex];if(Q&&Q.visible){let $=S(L,Q,F,k);L.onBeforeShadow(s,L,d,w,V,$,G),s.renderBufferDirect(w,null,V,$,L,G),L.onAfterShadow(s,L,d,w,V,$,G)}}}else if(U.visible){let W=S(L,U,F,k);L.onBeforeShadow(s,L,d,w,V,W,null),s.renderBufferDirect(w,null,V,W,L,null),L.onAfterShadow(s,L,d,w,V,W,null)}}let O=L.children;for(let V=0,U=O.length;V<U;V++)C(O[V],d,w,F,_,k)}function A(L){L.target.removeEventListener("dispose",A);for(let w in n){let F=n[w],_=L.target.uuid;_ in F&&(F[_].dispose(),delete F[_])}}}function Ni(s,t){function e(){let H=!1,K=new o0,q=null,h1=new o0(0,0,0,0);return{setMask:function(c1){q!==c1&&!H&&(s.colorMask(c1,c1,c1,c1),q=c1)},setLocked:function(c1){H=c1},setClear:function(c1,l1,C1,P1,s1){s1===!0&&(c1*=P1,l1*=P1,C1*=P1),K.set(c1,l1,C1,P1),h1.equals(K)===!1&&(s.clearColor(c1,l1,C1,P1),h1.copy(K))},reset:function(){H=!1,q=null,h1.set(-1,0,0,0)}}}function a(){let H=!1,K=!1,q=null,h1=null,c1=null;return{setReversed:function(l1){if(K!==l1){let C1=t.get("EXT_clip_control");l1?C1.clipControlEXT(C1.LOWER_LEFT_EXT,C1.ZERO_TO_ONE_EXT):C1.clipControlEXT(C1.LOWER_LEFT_EXT,C1.NEGATIVE_ONE_TO_ONE_EXT),K=l1;let P1=c1;c1=null,this.setClear(P1)}},getReversed:function(){return K},setTest:function(l1){l1?p1(s.DEPTH_TEST):F1(s.DEPTH_TEST)},setMask:function(l1){q!==l1&&!H&&(s.depthMask(l1),q=l1)},setFunc:function(l1){if(K&&(l1=d9[l1]),h1!==l1){switch(l1){case t5:s.depthFunc(s.NEVER);break;case e5:s.depthFunc(s.ALWAYS);break;case a5:s.depthFunc(s.LESS);break;case L3:s.depthFunc(s.LEQUAL);break;case s5:s.depthFunc(s.EQUAL);break;case c5:s.depthFunc(s.GEQUAL);break;case i5:s.depthFunc(s.GREATER);break;case l5:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}h1=l1}},setLocked:function(l1){H=l1},setClear:function(l1){c1!==l1&&(c1=l1,K&&(l1=1-l1),s.clearDepth(l1))},reset:function(){H=!1,q=null,h1=null,c1=null,K=!1}}}function c(){let H=!1,K=null,q=null,h1=null,c1=null,l1=null,C1=null,P1=null,s1=null;return{setTest:function(L1){H||(L1?p1(s.STENCIL_TEST):F1(s.STENCIL_TEST))},setMask:function(L1){K!==L1&&!H&&(s.stencilMask(L1),K=L1)},setFunc:function(L1,D1,g1){(q!==L1||h1!==D1||c1!==g1)&&(s.stencilFunc(L1,D1,g1),q=L1,h1=D1,c1=g1)},setOp:function(L1,D1,g1){(l1!==L1||C1!==D1||P1!==g1)&&(s.stencilOp(L1,D1,g1),l1=L1,C1=D1,P1=g1)},setLocked:function(L1){H=L1},setClear:function(L1){s1!==L1&&(s.clearStencil(L1),s1=L1)},reset:function(){H=!1,K=null,q=null,h1=null,c1=null,l1=null,C1=null,P1=null,s1=null}}}let i=new e,l=new a,r=new c,h={},n=new WeakMap,o={},v={},u={},p=new WeakMap,f=[],x=null,g=!1,m=null,b=null,S=null,C=null,A=null,L=null,d=null,w=new R1(0,0,0),F=0,_=!1,k=null,Z=null,O=null,V=null,U=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,e1=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(e1=parseFloat(/^WebGL (\d)/.exec(G)[1]),I=e1>=1):G.indexOf("OpenGL ES")!==-1&&(e1=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),I=e1>=2);let Q=null,$={},M1=s.getParameter(s.SCISSOR_BOX),V1=s.getParameter(s.VIEWPORT),j=new o0().fromArray(M1),t1=new o0().fromArray(V1);function f1(H,K,q,h1){let c1=new Uint8Array(4),l1=s.createTexture();s.bindTexture(H,l1),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let C1=0;C1<q;C1++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,h1,0,s.RGBA,s.UNSIGNED_BYTE,c1):s.texImage2D(K+C1,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,c1);return l1}let A1={};A1[s.TEXTURE_2D]=f1(s.TEXTURE_2D,s.TEXTURE_2D,1),A1[s.TEXTURE_CUBE_MAP]=f1(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),A1[s.TEXTURE_2D_ARRAY]=f1(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),A1[s.TEXTURE_3D]=f1(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),l.setClear(1),r.setClear(0),p1(s.DEPTH_TEST),l.setFunc(L3),z0(!1),a0($6),p1(s.CULL_FACE),v0(r3);function p1(H){o[H]!==!0&&(s.enable(H),o[H]=!0)}function F1(H){o[H]!==!1&&(s.disable(H),o[H]=!1)}function u0(H,K){return u[H]!==K?(s.bindFramebuffer(H,K),u[H]=K,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=K),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=K),!0):!1}function y1(H,K){let q=f,h1=!1;if(H){q=p.get(K),q===void 0&&(q=[],p.set(K,q));let c1=H.textures;if(q.length!==c1.length||q[0]!==s.COLOR_ATTACHMENT0){for(let l1=0,C1=c1.length;l1<C1;l1++)q[l1]=s.COLOR_ATTACHMENT0+l1;q.length=c1.length,h1=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,h1=!0);h1&&s.drawBuffers(q)}function j1(H){return x!==H?(s.useProgram(H),x=H,!0):!1}let J1={[h3]:s.FUNC_ADD,[P8]:s.FUNC_SUBTRACT,[B8]:s.FUNC_REVERSE_SUBTRACT};J1[I8]=s.MIN,J1[N8]=s.MAX;let I1={[O8]:s.ZERO,[U8]:s.ONE,[G8]:s.SRC_COLOR,[a7]:s.SRC_ALPHA,[K8]:s.SRC_ALPHA_SATURATE,[j8]:s.DST_COLOR,[W8]:s.DST_ALPHA,[q8]:s.ONE_MINUS_SRC_COLOR,[s7]:s.ONE_MINUS_SRC_ALPHA,[Y8]:s.ONE_MINUS_DST_COLOR,[X8]:s.ONE_MINUS_DST_ALPHA,[J8]:s.CONSTANT_COLOR,[Q8]:s.ONE_MINUS_CONSTANT_COLOR,[$8]:s.CONSTANT_ALPHA,[t9]:s.ONE_MINUS_CONSTANT_ALPHA};function v0(H,K,q,h1,c1,l1,C1,P1,s1,L1){if(H===r3){g===!0&&(F1(s.BLEND),g=!1);return}if(g===!1&&(p1(s.BLEND),g=!0),H!==R8){if(H!==m||L1!==_){if((b!==h3||A!==h3)&&(s.blendEquation(s.FUNC_ADD),b=h3,A=h3),L1)switch(H){case R3:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case d4:s.blendFunc(s.ONE,s.ONE);break;case t7:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case e7:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:E1("WebGLState: Invalid blending: ",H);break}else switch(H){case R3:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case d4:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case t7:E1("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case e7:E1("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:E1("WebGLState: Invalid blending: ",H);break}S=null,C=null,L=null,d=null,w.set(0,0,0),F=0,m=H,_=L1}return}c1=c1||K,l1=l1||q,C1=C1||h1,(K!==b||c1!==A)&&(s.blendEquationSeparate(J1[K],J1[c1]),b=K,A=c1),(q!==S||h1!==C||l1!==L||C1!==d)&&(s.blendFuncSeparate(I1[q],I1[h1],I1[l1],I1[C1]),S=q,C=h1,L=l1,d=C1),(P1.equals(w)===!1||s1!==F)&&(s.blendColor(P1.r,P1.g,P1.b,s1),w.copy(P1),F=s1),m=H,_=!1}function Q1(H,K){H.side===m2?F1(s.CULL_FACE):p1(s.CULL_FACE);let q=H.side===P0;K&&(q=!q),z0(q),H.blending===R3&&H.transparent===!1?v0(r3):v0(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),i.setMask(H.colorWrite);let h1=H.stencilWrite;r.setTest(h1),h1&&(r.setMask(H.stencilWriteMask),r.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),r.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),g0(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?p1(s.SAMPLE_ALPHA_TO_COVERAGE):F1(s.SAMPLE_ALPHA_TO_COVERAGE)}function z0(H){k!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),k=H)}function a0(H){H!==k8?(p1(s.CULL_FACE),H!==Z&&(H===$6?s.cullFace(s.BACK):H===Z8?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):F1(s.CULL_FACE),Z=H}function N0(H){H!==O&&(I&&s.lineWidth(H),O=H)}function g0(H,K,q){H?(p1(s.POLYGON_OFFSET_FILL),(V!==K||U!==q)&&(V=K,U=q,l.getReversed()&&(K=-K,q=-q),s.polygonOffset(K,q))):F1(s.POLYGON_OFFSET_FILL)}function H1(H){H?p1(s.SCISSOR_TEST):F1(s.SCISSOR_TEST)}function N1(H){H===void 0&&(H=s.TEXTURE0+W-1),Q!==H&&(s.activeTexture(H),Q=H)}function Y1(H,K,q){q===void 0&&(Q===null?q=s.TEXTURE0+W-1:q=Q);let h1=$[q];h1===void 0&&(h1={type:void 0,texture:void 0},$[q]=h1),(h1.type!==H||h1.texture!==K)&&(Q!==q&&(s.activeTexture(q),Q=q),s.bindTexture(H,K||A1[H]),h1.type=H,h1.texture=K)}function E(){let H=$[Q];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function s0(){try{s.compressedTexImage2D(...arguments)}catch(H){E1("WebGLState:",H)}}function t0(){try{s.compressedTexImage3D(...arguments)}catch(H){E1("WebGLState:",H)}}function c0(){try{s.texSubImage2D(...arguments)}catch(H){E1("WebGLState:",H)}}function m1(){try{s.texSubImage3D(...arguments)}catch(H){E1("WebGLState:",H)}}function m0(){try{s.compressedTexSubImage2D(...arguments)}catch(H){E1("WebGLState:",H)}}function S1(){try{s.compressedTexSubImage3D(...arguments)}catch(H){E1("WebGLState:",H)}}function k1(){try{s.texStorage2D(...arguments)}catch(H){E1("WebGLState:",H)}}function y(){try{s.texStorage3D(...arguments)}catch(H){E1("WebGLState:",H)}}function z(){try{s.texImage2D(...arguments)}catch(H){E1("WebGLState:",H)}}function R(){try{s.texImage3D(...arguments)}catch(H){E1("WebGLState:",H)}}function a1(H){return v[H]!==void 0?v[H]:s.getParameter(H)}function J(H,K){v[H]!==K&&(s.pixelStorei(H,K),v[H]=K)}function i1(H){j.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),j.copy(H))}function o1(H){t1.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),t1.copy(H))}function X(H,K){let q=n.get(K);q===void 0&&(q=new WeakMap,n.set(K,q));let h1=q.get(H);h1===void 0&&(h1=s.getUniformBlockIndex(K,H.name),s.uniformBlockBinding(K,h1,h1),q.set(H,h1))}function Y(H,K,q){let c1=n.get(K).get(H);h[c1]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,c1,q),h[c1]=q)}function r1(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),o={},v={},Q=null,$={},u={},h={},p=new WeakMap,f=[],x=null,g=!1,m=null,b=null,S=null,C=null,A=null,L=null,d=null,w=new R1(0,0,0),F=0,_=!1,k=null,Z=null,O=null,V=null,U=null,j.set(0,0,s.canvas.width,s.canvas.height),t1.set(0,0,s.canvas.width,s.canvas.height),i.reset(),l.reset(),r.reset()}return{buffers:{color:i,depth:l,stencil:r},enable:p1,disable:F1,bindFramebuffer:u0,drawBuffers:y1,useProgram:j1,setBlending:v0,setMaterial:Q1,setFlipSided:z0,setCullFace:a0,setLineWidth:N0,setPolygonOffset:g0,setScissorTest:H1,activeTexture:N1,bindTexture:Y1,unbindTexture:E,compressedTexImage2D:s0,compressedTexImage3D:t0,texImage2D:z,texImage3D:R,pixelStorei:J,getParameter:a1,updateUBOMapping:X,uniformBlockBinding:Y,texStorage2D:k1,texStorage3D:y,texSubImage2D:c0,texSubImage3D:m1,compressedTexSubImage2D:m0,compressedTexSubImage3D:S1,scissor:i1,viewport:o1,reset:r1}}function Oi(s,t,e,a,c,i,l){let r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),n=new W1,o=new WeakMap,v=new Set,u,p=new WeakMap,f=new Set,x=new FinalizationRegistry(y=>f.delete(y)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,z){return g?new OffscreenCanvas(y,z):t4("canvas")}function b(y,z,R){let a1=1,J=k1(y);if((J.width>R||J.height>R)&&(a1=R/Math.max(J.width,J.height)),a1<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let i1=Math.floor(a1*J.width),o1=Math.floor(a1*J.height);u===void 0&&(u=m(i1,o1));let X=z?m(i1,o1):u;return X.width=i1,X.height=o1,X.getContext("2d").drawImage(y,0,0,i1,o1),_1("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+i1+"x"+o1+")."),X}else return"data"in y&&_1("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),y;return y}function S(y){return y.generateMipmaps}function C(y){s.generateMipmap(y)}function A(y){return y.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?s.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(y,z,R,a1,J,i1=!1){if(y!==null){if(s[y]!==void 0)return s[y];_1("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let o1;a1&&(o1=t.get("EXT_texture_norm16"),o1||_1("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=z;if(z===s.RED&&(R===s.FLOAT&&(X=s.R32F),R===s.HALF_FLOAT&&(X=s.R16F),R===s.UNSIGNED_BYTE&&(X=s.R8),R===s.UNSIGNED_SHORT&&o1&&(X=o1.R16_EXT),R===s.SHORT&&o1&&(X=o1.R16_SNORM_EXT)),z===s.RED_INTEGER&&(R===s.UNSIGNED_BYTE&&(X=s.R8UI),R===s.UNSIGNED_SHORT&&(X=s.R16UI),R===s.UNSIGNED_INT&&(X=s.R32UI),R===s.BYTE&&(X=s.R8I),R===s.SHORT&&(X=s.R16I),R===s.INT&&(X=s.R32I)),z===s.RG&&(R===s.FLOAT&&(X=s.RG32F),R===s.HALF_FLOAT&&(X=s.RG16F),R===s.UNSIGNED_BYTE&&(X=s.RG8),R===s.UNSIGNED_SHORT&&o1&&(X=o1.RG16_EXT),R===s.SHORT&&o1&&(X=o1.RG16_SNORM_EXT)),z===s.RG_INTEGER&&(R===s.UNSIGNED_BYTE&&(X=s.RG8UI),R===s.UNSIGNED_SHORT&&(X=s.RG16UI),R===s.UNSIGNED_INT&&(X=s.RG32UI),R===s.BYTE&&(X=s.RG8I),R===s.SHORT&&(X=s.RG16I),R===s.INT&&(X=s.RG32I)),z===s.RGB_INTEGER&&(R===s.UNSIGNED_BYTE&&(X=s.RGB8UI),R===s.UNSIGNED_SHORT&&(X=s.RGB16UI),R===s.UNSIGNED_INT&&(X=s.RGB32UI),R===s.BYTE&&(X=s.RGB8I),R===s.SHORT&&(X=s.RGB16I),R===s.INT&&(X=s.RGB32I)),z===s.RGBA_INTEGER&&(R===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),R===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),R===s.UNSIGNED_INT&&(X=s.RGBA32UI),R===s.BYTE&&(X=s.RGBA8I),R===s.SHORT&&(X=s.RGBA16I),R===s.INT&&(X=s.RGBA32I)),z===s.RGB&&(R===s.UNSIGNED_SHORT&&o1&&(X=o1.RGB16_EXT),R===s.SHORT&&o1&&(X=o1.RGB16_SNORM_EXT),R===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),R===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),z===s.RGBA){let Y=i1?$3:G1.getTransfer(J);R===s.FLOAT&&(X=s.RGBA32F),R===s.HALF_FLOAT&&(X=s.RGBA16F),R===s.UNSIGNED_BYTE&&(X=Y===$1?s.SRGB8_ALPHA8:s.RGBA8),R===s.UNSIGNED_SHORT&&o1&&(X=o1.RGBA16_EXT),R===s.SHORT&&o1&&(X=o1.RGBA16_SNORM_EXT),R===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),R===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function d(y,z){let R;return y?z===null||z===e2||z===o3?R=s.DEPTH24_STENCIL8:z===a2?R=s.DEPTH32F_STENCIL8:z===B3&&(R=s.DEPTH24_STENCIL8,_1("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===e2||z===o3?R=s.DEPTH_COMPONENT24:z===a2?R=s.DEPTH_COMPONENT32F:z===B3&&(R=s.DEPTH_COMPONENT16),R}function w(y,z){return S(y)===!0||y.isFramebufferTexture&&y.minFilter!==y0&&y.minFilter!==D0?Math.log2(Math.max(z.width,z.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?z.mipmaps.length:1}function F(y){let z=new WeakRef(y);a.get(y).__ref=z,f.add(z),x.register(y,z,z)}function _(y){let z=a.get(y).__ref;z!==void 0&&(f.delete(z),x.unregister(z))}function k(y){O(y.target)}function Z(y){V(y.target)}function O(y){y.removeEventListener("dispose",k),_(y),W(y),y.isVideoTexture&&o.delete(y),y.isHTMLTexture&&v.delete(y)}function V(y){y.removeEventListener("dispose",Z),_(y),e1(y)}function U(){for(let y of f){let z=y.deref();z!==void 0&&(z.isRenderTarget===!0?V(z):O(z))}f.clear(),v.clear()}function W(y){let z=a.get(y);if(z.__webglInit===void 0)return;let R=y.source,a1=p.get(R);if(a1){let J=a1[z.__cacheKey];J.usedTimes--,J.usedTimes===0&&I(y),Object.keys(a1).length===0&&p.delete(R)}a.remove(y)}function I(y){let z=a.get(y);s.deleteTexture(z.__webglTexture);let R=y.source,a1=p.get(R);delete a1[z.__cacheKey],l.memory.textures--}function e1(y){let z=a.get(y);z.__depthDisposeCallback&&z.__depthDisposeCallback();let R=y.depthTexture;if(R&&R.renderTarget===y&&O(R),y.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(z.__webglFramebuffer[J]))for(let i1=0;i1<z.__webglFramebuffer[J].length;i1++)s.deleteFramebuffer(z.__webglFramebuffer[J][i1]);else s.deleteFramebuffer(z.__webglFramebuffer[J]);z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer[J])}else{if(Array.isArray(z.__webglFramebuffer))for(let J=0;J<z.__webglFramebuffer.length;J++)s.deleteFramebuffer(z.__webglFramebuffer[J]);else s.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&s.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&s.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let J=0;J<z.__webglColorRenderbuffer.length;J++)z.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(z.__webglColorRenderbuffer[J]);z.__webglDepthRenderbuffer&&s.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let a1=y.textures;for(let J=0,i1=a1.length;J<i1;J++){let o1=a.get(a1[J]);o1.__webglTexture&&(s.deleteTexture(o1.__webglTexture),l.memory.textures--),a.remove(a1[J])}a.remove(y)}let G=0;function Q(){G=0}function $(){return G}function M1(y){G=y}function V1(){let y=G;return y>=c.maxTextures&&_1("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+c.maxTextures),G+=1,y}function j(y){let z=[];return z.push(y.wrapS),z.push(y.wrapT),z.push(y.wrapR||0),z.push(y.magFilter),z.push(y.minFilter),z.push(y.anisotropy),z.push(y.internalFormat),z.push(y.format),z.push(y.type),z.push(y.generateMipmaps),z.push(y.mipmapsAutoUpdate),z.push(y.premultiplyAlpha),z.push(y.flipY),z.push(y.unpackAlignment),z.push(y.colorSpace),z.join()}function t1(y,z){let R=a.get(y);if(y.isVideoTexture&&m0(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&R.__version!==y.version){let a1=y.image;if(a1===null)_1("WebGLRenderer: Texture marked for update but no image data found.");else if(a1.complete===!1)_1("WebGLRenderer: Texture marked for update but image is incomplete");else{Q1(R,y,z);return}}else y.isExternalTexture&&(R.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,R.__webglTexture,s.TEXTURE0+z)}function f1(y,z){let R=a.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&R.__version!==y.version){Q1(R,y,z);return}else y.isExternalTexture&&(R.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,R.__webglTexture,s.TEXTURE0+z)}function A1(y,z){let R=a.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&R.__version!==y.version){Q1(R,y,z);return}e.bindTexture(s.TEXTURE_3D,R.__webglTexture,s.TEXTURE0+z)}function p1(y,z){let R=a.get(y);if(y.version>0&&R.__version!==y.version){z0(R,y,z);return}e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z)}let F1={[r5]:s.REPEAT,[r2]:s.CLAMP_TO_EDGE,[h5]:s.MIRRORED_REPEAT},u0={[y0]:s.NEAREST,[s9]:s.NEAREST_MIPMAP_NEAREST,[z4]:s.NEAREST_MIPMAP_LINEAR,[D0]:s.LINEAR,[k5]:s.LINEAR_MIPMAP_NEAREST,[_2]:s.LINEAR_MIPMAP_LINEAR},y1={[r9]:s.NEVER,[x7]:s.ALWAYS,[h9]:s.LESS,[M7]:s.LEQUAL,[n9]:s.EQUAL,[b7]:s.GEQUAL,[o9]:s.GREATER,[u9]:s.NOTEQUAL};function j1(y,z){if(z.type===a2&&t.has("OES_texture_float_linear")===!1&&(z.magFilter===D0||z.magFilter===k5||z.magFilter===z4||z.magFilter===_2||z.minFilter===D0||z.minFilter===k5||z.minFilter===z4||z.minFilter===_2)&&_1("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(y,s.TEXTURE_WRAP_S,F1[z.wrapS]),s.texParameteri(y,s.TEXTURE_WRAP_T,F1[z.wrapT]),(y===s.TEXTURE_3D||y===s.TEXTURE_2D_ARRAY)&&s.texParameteri(y,s.TEXTURE_WRAP_R,F1[z.wrapR]),s.texParameteri(y,s.TEXTURE_MAG_FILTER,u0[z.magFilter]),s.texParameteri(y,s.TEXTURE_MIN_FILTER,u0[z.minFilter]),z.compareFunction&&(s.texParameteri(y,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(y,s.TEXTURE_COMPARE_FUNC,y1[z.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===y0||z.minFilter!==z4&&z.minFilter!==_2||z.type===a2&&t.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||a.get(z).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");s.texParameterf(y,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,c.getMaxAnisotropy())),a.get(z).__currentAnisotropy=z.anisotropy}}}function J1(y,z){let R=!1;y.__webglInit===void 0&&(y.__webglInit=!0,z.addEventListener("dispose",k),F(z));let a1=z.source,J=p.get(a1);J===void 0&&(J={},p.set(a1,J));let i1=j(z);if(i1!==y.__cacheKey){J[i1]===void 0&&(J[i1]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,R=!0),J[i1].usedTimes++;let o1=J[y.__cacheKey];o1!==void 0&&(J[y.__cacheKey].usedTimes--,o1.usedTimes===0&&I(z)),y.__cacheKey=i1,y.__webglTexture=J[i1].texture}return R}function I1(y,z,R){return Math.floor(Math.floor(y/R)/z)}function v0(y,z,R,a1){let i1=y.updateRanges;if(i1.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,z.width,z.height,R,a1,z.data);else{i1.sort((H,K)=>H.start-K.start);let o1=0;for(let H=1;H<i1.length;H++){let K=i1[o1],q=i1[H],h1=K.start+K.count,c1=I1(q.start,z.width,4),l1=I1(K.start,z.width,4);q.start<=h1+1&&c1===l1&&I1(q.start+q.count-1,z.width,4)===c1?K.count=Math.max(K.count,q.start+q.count-K.start):(++o1,i1[o1]=q)}i1.length=o1+1;let X=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),r1=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,z.width);for(let H=0,K=i1.length;H<K;H++){let q=i1[H],h1=Math.floor(q.start/4),c1=Math.ceil(q.count/4),l1=h1%z.width,C1=Math.floor(h1/z.width),P1=c1,s1=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,l1),e.pixelStorei(s.UNPACK_SKIP_ROWS,C1),e.texSubImage2D(s.TEXTURE_2D,0,l1,C1,P1,s1,R,a1,z.data)}y.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,X),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,r1)}}function Q1(y,z,R){let a1=s.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(a1=s.TEXTURE_2D_ARRAY),z.isData3DTexture&&(a1=s.TEXTURE_3D);let J=J1(y,z),i1=z.source;e.bindTexture(a1,y.__webglTexture,s.TEXTURE0+R);let o1=a.get(i1);if(i1.version!==o1.__version||J===!0){if(e.activeTexture(s.TEXTURE0+R),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let s1=G1.getPrimaries(G1.workingColorSpace),L1=z.colorSpace===V2?null:G1.getPrimaries(z.colorSpace),D1=z.colorSpace===V2||s1===L1?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,z.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,D1)}e.pixelStorei(s.UNPACK_ALIGNMENT,z.unpackAlignment);let Y=b(z.image,!1,c.maxTextureSize);Y=S1(z,Y);let r1=i.convert(z.format,z.colorSpace),H=i.convert(z.type),K=L(z.internalFormat,r1,H,z.normalized,z.colorSpace,z.isVideoTexture);j1(a1,z);let q,h1=z.mipmaps,c1=z.isVideoTexture!==!0,l1=o1.__version===void 0||J===!0,C1=i1.dataReady,P1=w(z,Y);if(z.isDepthTexture)K=d(z.format===H2,z.type),l1&&(c1?e.texStorage2D(s.TEXTURE_2D,1,K,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,K,Y.width,Y.height,0,r1,H,null));else if(z.isDataTexture)if(h1.length>0){c1&&l1&&e.texStorage2D(s.TEXTURE_2D,P1,K,h1[0].width,h1[0].height);for(let s1=0,L1=h1.length;s1<L1;s1++)q=h1[s1],c1?C1&&e.texSubImage2D(s.TEXTURE_2D,s1,0,0,q.width,q.height,r1,H,q.data):e.texImage2D(s.TEXTURE_2D,s1,K,q.width,q.height,0,r1,H,q.data);z.generateMipmaps=!1}else c1?(l1&&e.texStorage2D(s.TEXTURE_2D,P1,K,Y.width,Y.height),C1&&v0(z,Y,r1,H)):e.texImage2D(s.TEXTURE_2D,0,K,Y.width,Y.height,0,r1,H,Y.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){c1&&l1&&e.texStorage3D(s.TEXTURE_2D_ARRAY,P1,K,h1[0].width,h1[0].height,Y.depth);for(let s1=0,L1=h1.length;s1<L1;s1++)if(q=h1[s1],z.format!==c2)if(r1!==null)if(c1){if(C1)if(z.layerUpdates.size>0){let D1=E7(q.width,q.height,z.format,z.type);for(let g1 of z.layerUpdates){let e0=q.data.subarray(g1*D1/q.data.BYTES_PER_ELEMENT,(g1+1)*D1/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,s1,0,0,g1,q.width,q.height,1,r1,e0)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,s1,0,0,0,q.width,q.height,Y.depth,r1,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,s1,K,q.width,q.height,Y.depth,0,q.data,0,0);else _1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else c1?C1&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,s1,0,0,0,q.width,q.height,Y.depth,r1,H,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,s1,K,q.width,q.height,Y.depth,0,r1,H,q.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{c1&&l1&&e.texStorage2D(s.TEXTURE_2D,P1,K,h1[0].width,h1[0].height);for(let s1=0,L1=h1.length;s1<L1;s1++)q=h1[s1],z.format!==c2?r1!==null?c1?C1&&e.compressedTexSubImage2D(s.TEXTURE_2D,s1,0,0,q.width,q.height,r1,q.data):e.compressedTexImage2D(s.TEXTURE_2D,s1,K,q.width,q.height,0,q.data):_1("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):c1?C1&&e.texSubImage2D(s.TEXTURE_2D,s1,0,0,q.width,q.height,r1,H,q.data):e.texImage2D(s.TEXTURE_2D,s1,K,q.width,q.height,0,r1,H,q.data)}else if(z.isDataArrayTexture)if(c1){if(l1&&e.texStorage3D(s.TEXTURE_2D_ARRAY,P1,K,Y.width,Y.height,Y.depth),C1)if(z.layerUpdates.size>0){let s1=E7(Y.width,Y.height,z.format,z.type);for(let L1 of z.layerUpdates){let D1=Y.data.subarray(L1*s1/Y.data.BYTES_PER_ELEMENT,(L1+1)*s1/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,L1,Y.width,Y.height,1,r1,H,D1)}z.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,r1,H,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,K,Y.width,Y.height,Y.depth,0,r1,H,Y.data);else if(z.isData3DTexture)c1?(l1&&e.texStorage3D(s.TEXTURE_3D,P1,K,Y.width,Y.height,Y.depth),C1&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,r1,H,Y.data)):e.texImage3D(s.TEXTURE_3D,0,K,Y.width,Y.height,Y.depth,0,r1,H,Y.data);else if(z.isFramebufferTexture){if(l1)if(c1)e.texStorage2D(s.TEXTURE_2D,P1,K,Y.width,Y.height);else{let s1=Y.width,L1=Y.height;for(let D1=0;D1<P1;D1++)e.texImage2D(s.TEXTURE_2D,D1,K,s1,L1,0,r1,H,null),s1>>=1,L1>>=1}}else if(z.isHTMLTexture){if("texElementImage2D"in s){let s1=s.canvas;if(s1.hasAttribute("layoutsubtree")||s1.setAttribute("layoutsubtree","true"),Y.parentNode!==s1){s1.appendChild(Y),v.add(z),s1.onpaint=L1=>{let D1=L1.changedElements;for(let g1 of v)D1.includes(g1.image)&&(g1.needsUpdate=!0)},s1.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Y);else{let D1=s.RGBA,g1=s.RGBA,e0=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,D1,g1,e0,Y)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(h1.length>0){if(c1&&l1){let s1=k1(h1[0]);e.texStorage2D(s.TEXTURE_2D,P1,K,s1.width,s1.height)}for(let s1=0,L1=h1.length;s1<L1;s1++)q=h1[s1],c1?C1&&e.texSubImage2D(s.TEXTURE_2D,s1,0,0,r1,H,q):e.texImage2D(s.TEXTURE_2D,s1,K,r1,H,q);z.generateMipmaps=!1}else if(c1){if(l1){let s1=k1(Y);e.texStorage2D(s.TEXTURE_2D,P1,K,s1.width,s1.height)}C1&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,r1,H,Y)}else e.texImage2D(s.TEXTURE_2D,0,K,r1,H,Y);S(z)&&z.mipmapsAutoUpdate===!0&&C(a1),o1.__version=i1.version,z.onUpdate&&z.onUpdate(z)}y.__version=z.version}function z0(y,z,R){if(z.image.length!==6)return;let a1=J1(y,z),J=z.source;e.bindTexture(s.TEXTURE_CUBE_MAP,y.__webglTexture,s.TEXTURE0+R);let i1=a.get(J);if(J.version!==i1.__version||a1===!0){e.activeTexture(s.TEXTURE0+R);let o1=G1.getPrimaries(G1.workingColorSpace),X=z.colorSpace===V2?null:G1.getPrimaries(z.colorSpace),Y=z.colorSpace===V2||o1===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,z.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,z.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let r1=z.isCompressedTexture||z.image[0].isCompressedTexture,H=z.image[0]&&z.image[0].isDataTexture,K=[];for(let g1=0;g1<6;g1++)!r1&&!H?K[g1]=b(z.image[g1],!0,c.maxCubemapSize):K[g1]=H?z.image[g1].image:z.image[g1],K[g1]=S1(z,K[g1]);let q=K[0],h1=i.convert(z.format,z.colorSpace),c1=i.convert(z.type),l1=L(z.internalFormat,h1,c1,z.normalized,z.colorSpace),C1=z.isVideoTexture!==!0,P1=i1.__version===void 0||a1===!0,s1=J.dataReady,L1=w(z,q);j1(s.TEXTURE_CUBE_MAP,z);let D1;if(z.isDepthTexture){if(l1=d(z.format===H2,z.type),P1)if(C1)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,l1,q.width,q.height);else for(let g1=0;g1<6;g1++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,0,l1,q.width,q.height,0,h1,c1,null)}else if(r1){C1&&P1&&e.texStorage2D(s.TEXTURE_CUBE_MAP,L1,l1,q.width,q.height);for(let g1=0;g1<6;g1++){D1=K[g1].mipmaps;for(let e0=0;e0<D1.length;e0++){let x0=D1[e0];z.format!==c2?h1!==null?C1?s1&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,e0,0,0,x0.width,x0.height,h1,x0.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,e0,l1,x0.width,x0.height,0,x0.data):_1("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,e0,0,0,x0.width,x0.height,h1,c1,x0.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,e0,l1,x0.width,x0.height,0,h1,c1,x0.data)}}}else{if(D1=z.mipmaps,C1&&P1){D1.length>0&&L1++;let g1=k1(K[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,L1,l1,g1.width,g1.height)}for(let g1=0;g1<6;g1++)if(H){C1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,0,0,0,K[g1].width,K[g1].height,h1,c1,K[g1].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,0,l1,K[g1].width,K[g1].height,0,h1,c1,K[g1].data);for(let e0=0;e0<D1.length;e0++){let E2=D1[e0].image[g1].image;C1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,e0+1,0,0,E2.width,E2.height,h1,c1,E2.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,e0+1,l1,E2.width,E2.height,0,h1,c1,E2.data)}}else{C1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,0,0,0,h1,c1,K[g1]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,0,l1,h1,c1,K[g1]);for(let e0=0;e0<D1.length;e0++){let x0=D1[e0];C1?s1&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,e0+1,0,0,h1,c1,x0.image[g1]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+g1,e0+1,l1,h1,c1,x0.image[g1])}}}S(z)&&z.mipmapsAutoUpdate===!0&&C(s.TEXTURE_CUBE_MAP),i1.__version=J.version,z.onUpdate&&z.onUpdate(z)}y.__version=z.version}function a0(y,z,R,a1,J,i1){let o1=i.convert(R.format,R.colorSpace),X=i.convert(R.type),Y=L(R.internalFormat,o1,X,R.normalized,R.colorSpace),r1=a.get(z),H=a.get(R);if(H.__renderTarget=z,!r1.__hasExternalTextures){let K=Math.max(1,z.width>>i1),q=Math.max(1,z.height>>i1);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,i1,Y,K,q,z.depth,0,o1,X,null):e.texImage2D(J,i1,Y,K,q,0,o1,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,y),m1(z)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,a1,J,H.__webglTexture,0,c0(z)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,a1,J,H.__webglTexture,i1),e.bindFramebuffer(s.FRAMEBUFFER,null)}function N0(y,z,R){if(s.bindRenderbuffer(s.RENDERBUFFER,y),z.depthBuffer){let a1=z.depthTexture,J=a1&&a1.isDepthTexture?a1.type:null,i1=d(z.stencilBuffer,J),o1=z.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;m1(z)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,c0(z),i1,z.width,z.height):R?s.renderbufferStorageMultisample(s.RENDERBUFFER,c0(z),i1,z.width,z.height):s.renderbufferStorage(s.RENDERBUFFER,i1,z.width,z.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,o1,s.RENDERBUFFER,y)}else{let a1=z.textures;for(let J=0;J<a1.length;J++){let i1=a1[J],o1=i.convert(i1.format,i1.colorSpace),X=i.convert(i1.type),Y=L(i1.internalFormat,o1,X,i1.normalized,i1.colorSpace);m1(z)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,c0(z),Y,z.width,z.height):R?s.renderbufferStorageMultisample(s.RENDERBUFFER,c0(z),Y,z.width,z.height):s.renderbufferStorage(s.RENDERBUFFER,Y,z.width,z.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function g0(y,z,R){let a1=z.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,y),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=a.get(z.depthTexture);J.__renderTarget=z;let i1=a1?z.depthTexture.image[0]:z.depthTexture.image;(!J.__webglTexture||i1.width!==z.width||i1.height!==z.height)&&(i1.width=z.width,i1.height=z.height,z.depthTexture.needsUpdate=!0),a1?p1(z.depthTexture,0):t1(z.depthTexture,0);let o1=J.__webglTexture,X=c0(z),Y=a1?s.TEXTURE_CUBE_MAP_POSITIVE_X+R:s.TEXTURE_2D,r1=z.depthTexture.format===H2?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(z.depthTexture.format===y2)m1(z)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r1,Y,o1,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,r1,Y,o1,0);else if(z.depthTexture.format===H2)m1(z)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,r1,Y,o1,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,r1,Y,o1,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function H1(y){let z=a.get(y),R=y.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==y.depthTexture){let a1=y.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),a1){let J=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,a1.removeEventListener("dispose",J)};a1.addEventListener("dispose",J),z.__depthDisposeCallback=J}z.__boundDepthTexture=a1}if(y.depthTexture&&!z.__autoAllocateDepthBuffer)if(R)for(let a1=0;a1<6;a1++)g0(z.__webglFramebuffer[a1],y,a1);else y.texture.mipmaps.length>0?g0(z.__webglFramebuffer[0],y,0):g0(z.__webglFramebuffer,y,0);else if(R){z.__webglDepthbuffer=[];for(let a1=0;a1<6;a1++)if(e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer[a1]),z.__webglDepthbuffer[a1]===void 0)z.__webglDepthbuffer[a1]=s.createRenderbuffer(),N0(z.__webglDepthbuffer[a1],y,!1);else{let J=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i1=z.__webglDepthbuffer[a1];s.bindRenderbuffer(s.RENDERBUFFER,i1),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,i1)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=s.createRenderbuffer(),N0(z.__webglDepthbuffer,y,!1);else{let J=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,i1=z.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,i1),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,i1)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function N1(y,z,R){let a1=a.get(y);z!==void 0&&a0(a1.__webglFramebuffer,y,y.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),R!==void 0&&H1(y)}function Y1(y){let z=y.texture,R=a.get(y),a1=a.get(z);y.addEventListener("dispose",Z),F(y);let J=y.textures,i1=y.isWebGLCubeRenderTarget===!0,o1=J.length>1;if(o1||(a1.__webglTexture===void 0&&(a1.__webglTexture=s.createTexture()),a1.__version=z.version,l.memory.textures++),i1){R.__webglFramebuffer=[];for(let X=0;X<6;X++)if(z.mipmaps.length>0){R.__webglFramebuffer[X]=[];for(let Y=0;Y<z.mipmaps.length;Y++)R.__webglFramebuffer[X][Y]=s.createFramebuffer()}else R.__webglFramebuffer[X]=s.createFramebuffer()}else{if(z.mipmaps.length>0){R.__webglFramebuffer=[];for(let X=0;X<z.mipmaps.length;X++)R.__webglFramebuffer[X]=s.createFramebuffer()}else R.__webglFramebuffer=s.createFramebuffer();if(o1)for(let X=0,Y=J.length;X<Y;X++){let r1=a.get(J[X]);r1.__webglTexture===void 0&&(r1.__webglTexture=s.createTexture(),l.memory.textures++)}if(y.samples>0&&m1(y)===!1){R.__webglMultisampledFramebuffer=s.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let X=0;X<J.length;X++){let Y=J[X];R.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,R.__webglColorRenderbuffer[X]);let r1=i.convert(Y.format,Y.colorSpace),H=i.convert(Y.type),K=L(Y.internalFormat,r1,H,Y.normalized,Y.colorSpace,y.isXRRenderTarget===!0),q=c0(y);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,K,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,R.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),y.depthBuffer&&(R.__webglDepthRenderbuffer=s.createRenderbuffer(),N0(R.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(i1){e.bindTexture(s.TEXTURE_CUBE_MAP,a1.__webglTexture),j1(s.TEXTURE_CUBE_MAP,z);for(let X=0;X<6;X++)if(z.mipmaps.length>0)for(let Y=0;Y<z.mipmaps.length;Y++)a0(R.__webglFramebuffer[X][Y],y,z,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else a0(R.__webglFramebuffer[X],y,z,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);S(z)?C(s.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),e.unbindTexture()}else if(o1){for(let X=0,Y=J.length;X<Y;X++){let r1=J[X],H=a.get(r1),K=s.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(K=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,H.__webglTexture),j1(K,r1),a0(R.__webglFramebuffer,y,r1,s.COLOR_ATTACHMENT0+X,K,0),S(r1)&&C(K)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(X=y.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,a1.__webglTexture),j1(X,z),z.mipmaps.length>0)for(let Y=0;Y<z.mipmaps.length;Y++)a0(R.__webglFramebuffer[Y],y,z,s.COLOR_ATTACHMENT0,X,Y);else a0(R.__webglFramebuffer,y,z,s.COLOR_ATTACHMENT0,X,0);S(z)?C(X):z.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&H1(y)}function E(y){let z=y.textures;for(let R=0,a1=z.length;R<a1;R++){let J=z[R];if(S(J)&&J.mipmapsAutoUpdate===!0){let i1=A(y),o1=a.get(J).__webglTexture;e.bindTexture(i1,o1),C(i1),e.unbindTexture()}}}let s0=[];function t0(y){if(y.samples>0){if(m1(y)===!1){let z=y.textures,R=y.width,a1=y.height,J=s.COLOR_BUFFER_BIT,i1=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,o1=a.get(y),X=z.length>1;if(X)for(let r1=0;r1<z.length;r1++)e.bindFramebuffer(s.FRAMEBUFFER,o1.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+r1,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,o1.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+r1,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,o1.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,o1.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,o1.__webglFramebuffer);for(let r1=0;r1<z.length;r1++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,o1.__webglColorRenderbuffer[r1]);let H=a.get(z[r1]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,H,0)}s.blitFramebuffer(0,0,R,a1,0,0,R,a1,J,s.NEAREST),h===!0&&(s0.length=0,s0.push(s.COLOR_ATTACHMENT0+r1),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&s0.push(i1),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,s0))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let r1=0;r1<z.length;r1++){e.bindFramebuffer(s.FRAMEBUFFER,o1.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+r1,s.RENDERBUFFER,o1.__webglColorRenderbuffer[r1]);let H=a.get(z[r1]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,o1.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+r1,s.TEXTURE_2D,H,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,o1.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&h){let z=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[z])}}}function c0(y){return Math.min(c.maxSamples,y.samples)}function m1(y){let z=a.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function m0(y){let z=l.render.frame;o.get(y)!==z&&(o.set(y,z),y.update())}function S1(y,z){let R=y.colorSpace,a1=y.format,J=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||R!==Q3&&R!==V2&&(G1.getTransfer(R)===$1?(a1!==c2||J!==I0)&&_1("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):E1("WebGLTextures: Unsupported texture color space:",R)),z}function k1(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(n.width=y.naturalWidth||y.width,n.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(n.width=y.displayWidth,n.height=y.displayHeight):(n.width=y.width,n.height=y.height),n}this.allocateTextureUnit=V1,this.resetTextureUnits=Q,this.getTextureUnits=$,this.setTextureUnits=M1,this.setTexture2D=t1,this.setTexture2DArray=f1,this.setTexture3D=A1,this.setTextureCube=p1,this.rebindTextures=N1,this.setupRenderTarget=Y1,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=t0,this.setupDepthRenderbuffer=H1,this.setupFrameBufferTexture=a0,this.useMultisampledRTT=m1,this.dispose=U}function Ui(s,t){function e(a,c=V2){let i,l=G1.getTransfer(c);if(a===I0)return s.UNSIGNED_BYTE;if(a===D5)return s.UNSIGNED_SHORT_4_4_4_4;if(a===R5)return s.UNSIGNED_SHORT_5_5_5_1;if(a===g7)return s.UNSIGNED_INT_5_9_9_9_REV;if(a===v7)return s.UNSIGNED_INT_10F_11F_11F_REV;if(a===m7)return s.BYTE;if(a===p7)return s.SHORT;if(a===B3)return s.UNSIGNED_SHORT;if(a===Z5)return s.INT;if(a===e2)return s.UNSIGNED_INT;if(a===a2)return s.FLOAT;if(a===s2)return s.HALF_FLOAT;if(a===d7)return s.ALPHA;if(a===f7)return s.RGB;if(a===c2)return s.RGBA;if(a===y2)return s.DEPTH_COMPONENT;if(a===H2)return s.DEPTH_STENCIL;if(a===z7)return s.RED;if(a===P5)return s.RED_INTEGER;if(a===Y2)return s.RG;if(a===B5)return s.RG_INTEGER;if(a===I5)return s.RGBA_INTEGER;if(a===M4||a===b4||a===x4||a===w4)if(l===$1)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(a===M4)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===b4)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===x4)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===w4)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(a===M4)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===b4)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===x4)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===w4)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===N5||a===O5||a===U5||a===G5)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(a===N5)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===O5)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===U5)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===G5)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===q5||a===W5||a===X5||a===j5||a===Y5||a===C4||a===K5)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(a===q5||a===W5)return l===$1?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(a===X5)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(a===j5)return i.COMPRESSED_R11_EAC;if(a===Y5)return i.COMPRESSED_SIGNED_R11_EAC;if(a===C4)return i.COMPRESSED_RG11_EAC;if(a===K5)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===J5||a===Q5||a===$5||a===t6||a===e6||a===a6||a===s6||a===c6||a===i6||a===l6||a===r6||a===h6||a===n6||a===o6)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(a===J5)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Q5)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===$5)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===t6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===e6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===a6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===s6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===c6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===i6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===l6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===r6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===h6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===n6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===o6)return l===$1?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===u6||a===m6||a===p6)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(a===u6)return l===$1?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===m6)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===p6)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===g6||a===v6||a===y4||a===d6)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(a===g6)return i.COMPRESSED_RED_RGTC1_EXT;if(a===v6)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===y4)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===d6)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===o3?s.UNSIGNED_INT_24_8:s[a]!==void 0?s[a]:null}return{convert:e}}var Gi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qi=`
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

}`,q7=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let a=new h4(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,a=new u2({vertexShader:Gi,fragmentShader:qi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new B0(new O2(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},W7=class extends n2{constructor(t,e){super();let a=this,c=null,i=1,l=null,r="local-floor",h=1,n=null,o=null,v=null,u=null,p=null,f=null,x=typeof XRWebGLBinding<"u",g=new q7,m={},b=e.getContextAttributes(),S=null,C=null,A=[],L=[],d=new W1,w=null,F=null,_=new Z0;_.viewport=new o0;let k=new Z0;k.viewport=new o0;let Z=[_,k],O=new V5,V=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let t1=A[j];return t1===void 0&&(t1=new E3,A[j]=t1),t1.getTargetRaySpace()},this.getControllerGrip=function(j){let t1=A[j];return t1===void 0&&(t1=new E3,A[j]=t1),t1.getGripSpace()},this.getHand=function(j){let t1=A[j];return t1===void 0&&(t1=new E3,A[j]=t1),t1.getHandSpace()};function W(j){let t1=L.indexOf(j.inputSource);if(t1===-1)return;let f1=A[t1];f1!==void 0&&(f1.update(j.inputSource,j.frame,n||l),f1.dispatchEvent({type:j.type,data:j.inputSource}))}function I(){c.removeEventListener("select",W),c.removeEventListener("selectstart",W),c.removeEventListener("selectend",W),c.removeEventListener("squeeze",W),c.removeEventListener("squeezestart",W),c.removeEventListener("squeezeend",W),c.removeEventListener("end",I),c.removeEventListener("inputsourceschange",e1);for(let j=0;j<A.length;j++){let t1=L[j];t1!==null&&(L[j]=null,A[j].disconnect(t1))}V=null,U=null,g.reset();for(let j in m)delete m[j];if(t.setRenderTarget(S),p=null,u=null,v=null,c=null,C=null,V1.stop(),a.isPresenting=!1,t.setPixelRatio(w),t.setSize(d.width,d.height,!1),F!==null){let j=F.camera;j.fov=F.fov,j.zoom=F.zoom,j.updateProjectionMatrix(),F=null}a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){i=j,a.isPresenting===!0&&_1("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){r=j,a.isPresenting===!0&&_1("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return n||l},this.setReferenceSpace=function(j){n=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return v===null&&x&&(v=new XRWebGLBinding(c,e)),v},this.getFrame=function(){return f},this.getSession=function(){return c},this.setSession=async function(j){if(c=j,c!==null){if(S=t.getRenderTarget(),c.addEventListener("select",W),c.addEventListener("selectstart",W),c.addEventListener("selectend",W),c.addEventListener("squeeze",W),c.addEventListener("squeezestart",W),c.addEventListener("squeezeend",W),c.addEventListener("end",I),c.addEventListener("inputsourceschange",e1),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(d),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let f1=null,A1=null,p1=null;b.depth&&(p1=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,f1=b.stencil?H2:y2,A1=b.stencil?o3:e2);let F1={colorFormat:e.RGBA8,depthFormat:p1,scaleFactor:i};v=this.getBinding(),u=v.createProjectionLayer(F1),c.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new G0(u.textureWidth,u.textureHeight,{format:c2,type:I0,depthTexture:new S2(u.textureWidth,u.textureHeight,A1,void 0,void 0,void 0,void 0,void 0,void 0,f1),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let f1={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(c,e,f1),c.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new G0(p.framebufferWidth,p.framebufferHeight,{format:c2,type:I0,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),n=null,l=await c.requestReferenceSpace(r),V1.setContext(c),V1.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function e1(j){for(let t1=0;t1<j.removed.length;t1++){let f1=j.removed[t1],A1=L.indexOf(f1);A1>=0&&(L[A1]=null,A[A1].disconnect(f1))}for(let t1=0;t1<j.added.length;t1++){let f1=j.added[t1],A1=L.indexOf(f1);if(A1===-1){for(let F1=0;F1<A.length;F1++)if(F1>=L.length){L.push(f1),A1=F1;break}else if(L[F1]===null){L[F1]=f1,A1=F1;break}if(A1===-1)break}let p1=A[A1];p1&&p1.connect(f1)}}function G(j,t1){t1===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(t1.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(c===null)return;let t1=j.near,f1=j.far;g.texture!==null&&(g.depthNear>0&&(t1=g.depthNear),g.depthFar>0&&(f1=g.depthFar)),O.near=k.near=_.near=t1,O.far=k.far=_.far=f1,(V!==O.near||U!==O.far)&&(c.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,U=O.far),O.layers.mask=j.layers.mask|6,_.layers.mask=O.layers.mask&-5,k.layers.mask=O.layers.mask&-3;let A1=j.parent,p1=O.cameras;G(O,A1);for(let F1=0;F1<p1.length;F1++)G(p1[F1],A1);O.projectionMatrix.copy(_.projectionMatrix),O.projectionMatrixInverse.copy(_.projectionMatrixInverse),F===null&&j.isPerspectiveCamera&&(F={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,O,A1)};function Q(j,t1,f1){f1===null?j.matrix.copy(t1.matrixWorld):(j.matrix.copy(f1.matrixWorld),j.matrix.invert(),j.matrix.multiply(t1.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(t1.projectionMatrix),j.projectionMatrixInverse.copy(t1.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=H3*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&p===null))return h},this.setFoveation=function(j){h=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(j){return m[j]};let $=null;function M1(j,t1){if(o=t1.getViewerPose(n||l),f=t1,o!==null){let f1=o.views;p!==null&&(t.setRenderTargetFramebuffer(C,p.framebuffer),t.setRenderTarget(C));let A1=!1;f1.length!==O.cameras.length&&(O.cameras.length=0,A1=!0);for(let y1=0;y1<f1.length;y1++){let j1=f1[y1],J1=null;if(p!==null)J1=p.getViewport(j1);else{let v0=v.getViewSubImage(u,j1);J1=v0.viewport,y1===0&&(t.setRenderTargetTextures(C,v0.colorTexture,v0.depthStencilTexture),t.setRenderTarget(C))}let I1=Z[y1];I1===void 0&&(I1=new Z0,I1.layers.enable(y1),I1.viewport=new o0,Z[y1]=I1),I1.matrix.fromArray(j1.transform.matrix),I1.matrix.decompose(I1.position,I1.quaternion,I1.scale),I1.projectionMatrix.fromArray(j1.projectionMatrix),I1.projectionMatrixInverse.copy(I1.projectionMatrix).invert(),I1.viewport.set(J1.x,J1.y,J1.width,J1.height),y1===0&&(O.matrix.copy(I1.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),A1===!0&&O.cameras.push(I1)}let p1=c.enabledFeatures;if(p1&&p1.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&x){v=a.getBinding();let y1=v.getDepthInformation(f1[0]);y1&&y1.isValid&&y1.texture&&g.init(y1,c.renderState)}if(p1&&p1.includes("camera-access")&&x){t.state.unbindTexture(),v=a.getBinding();for(let y1=0;y1<f1.length;y1++){let j1=f1[y1].camera;if(j1){let J1=m[j1];J1||(J1=new h4,m[j1]=J1);let I1=v.getCameraImage(j1);J1.sourceTexture=I1}}}}for(let f1=0;f1<A.length;f1++){let A1=L[f1],p1=A[f1];A1!==null&&p1!==void 0&&p1.update(A1,t1,n||l)}$&&$(j,t1),t1.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:t1}),f=null}let V1=new G9;V1.setAnimationLoop(M1),this.setAnimationLoop=function(j){$=j},this.dispose=function(){}}},Wi=new h0,tt=new T1;tt.set(-1,0,0,0,1,0,0,0,1);function Xi(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function a(g,m){m.color.getRGB(g.fogColor.value,_7(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function c(g,m,b,S,C){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?i(g,m):m.isMeshLambertMaterial?(i(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(i(g,m),v(g,m)):m.isMeshPhongMaterial?(i(g,m),o(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(i(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,C)):m.isMeshMatcapMaterial?(i(g,m),f(g,m)):m.isMeshDepthMaterial?i(g,m):m.isMeshDistanceMaterial?(i(g,m),x(g,m)):m.isMeshNormalMaterial?i(g,m):m.isLineBasicMaterial?(l(g,m),m.isLineDashedMaterial&&r(g,m)):m.isPointsMaterial?h(g,m,b,S):m.isSpriteMaterial?n(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function i(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===P0&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===P0&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),S=b.envMap,C=b.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Wi.makeRotationFromEuler(C)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(tt),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function r(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function h(g,m,b,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function n(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function o(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function v(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===P0&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:c}}function ji(s,t,e,a){let c={},i={};function l(b,S){let C=S.program;a.uniformBlockBinding(b,C,c[b.id])}function r(b,S){let C=c[b.id];C===void 0&&(f(b),C=h(b),c[b.id]=C,b.addEventListener("dispose",g));let A=S.program;a.updateUBOMapping(b,A);let L=t.render.frame;i[b.id]!==L&&(n(b),i[b.id]=L)}function h(b){let S=s.createBuffer(),C=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,C,A),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function n(b){let S=c[b.id],C=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let L=0,d=C.length;L<d;L++){let w=C[L];if(Array.isArray(w))for(let F=0,_=w.length;F<_;F++)o(w[F],L,F,A);else o(w,L,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function o(b,S,C,A){if(u(b,S,C,A)===!0){let L=b.__offset,d=b.value;if(Array.isArray(d)){let w=0;for(let F=0;F<d.length;F++){let _=d[F],k=x(_,!0);v(_,b.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else v(d,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,L,b.__data)}}function v(b,S,C){typeof b=="number"||typeof b=="boolean"?S[C]=b:b.isMatrix3?(S[C]=b.elements[0],S[C+1]=b.elements[1],S[C+2]=b.elements[2],S[C+3]=0,S[C+4]=b.elements[3],S[C+5]=b.elements[4],S[C+6]=b.elements[5],S[C+7]=0,S[C+8]=b.elements[6],S[C+9]=b.elements[7],S[C+10]=b.elements[8],S[C+11]=0):ArrayBuffer.isView(b)?S.set(b.subarray(0,S.length-C),C):b.toArray(S,C)}function u(b,S,C,A){let L=b.value,d=S+"_"+C;if(Array.isArray(L)){A[d]===void 0&&(A[d]=[]);let w=A[d],F=!1;for(let _=0;_<L.length;_++)p(L[_],w,_)===!0&&(F=!0);return F}return p(L,A,d)}function p(b,S,C){if(S[C]===void 0)return typeof b=="number"||typeof b=="boolean"?S[C]=b:ArrayBuffer.isView(b)?S[C]=b.slice():S[C]=b.clone(),!0;{let A=S[C];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[C]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function f(b){let S=b.uniforms,C=0,A=16;for(let d=0,w=S.length;d<w;d++){let F=Array.isArray(S[d])?S[d]:[S[d]];for(let _=0,k=F.length;_<k;_++){let Z=F[_],O=Array.isArray(Z.value)?Z.value:[Z.value],V=Array.isArray(S[d])||Array.isArray(Z.value),U=C;for(let I=0,e1=O.length;I<e1;I++){let G=O[I],Q=x(G,V),$=C%A,M1=$%Q.boundary,V1=$+M1;C+=M1,V1!==0&&A-V1<Q.storage&&(C+=A-V1),I===0&&(U=C),C+=Q.storage}let W=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new W((C-U)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=U}}let L=C%A;return L>0&&(C+=A-L),b.__size=C,b.__cache={},this}function x(b,S){let C={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(C.boundary=4,C.storage=4):b.isVector2?(C.boundary=8,C.storage=8):b.isVector3||b.isColor?(C.boundary=16,C.storage=12):b.isVector4?(C.boundary=16,C.storage=16):b.isMatrix3?(C.boundary=16,C.storage=48):b.isMatrix4?(C.boundary=16,C.storage=64):b.isTexture?_1("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(C.boundary=16,C.storage=b.byteLength):_1("WebGLRenderer: Unsupported uniform value type.",b),S===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function g(b){let S=b.target;S.removeEventListener("dispose",g),s.deleteBuffer(c[S.id]),delete c[S.id],delete i[S.id]}function m(){for(let b in c)s.deleteBuffer(c[b]);c={},i={}}return{bind:l,update:r,dispose:m}}var Yi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),g2=null;function Ki(){return g2===null&&(g2=new g5(Yi,16,16,Y2,s2),g2.name="DFG_LUT",g2.minFilter=D0,g2.magFilter=D0,g2.wrapS=r2,g2.wrapT=r2,g2.generateMipmaps=!1,g2.needsUpdate=!0),g2}var x6=class{constructor(t={}){let{canvas:e=p9(),context:a=null,depth:c=!0,stencil:i=!1,alpha:l=!1,antialias:r=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:n=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:u=!1,outputBufferType:p=I0}=t;this.isWebGLRenderer=!0;let f;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=a.getContextAttributes().alpha}else f=l;let x=p,g=new Set([I5,B5,P5]),m=new Set([I0,e2,B3,o3,D5,R5]),b=new Uint32Array(4),S=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},A=null,L=null,d=[],w=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=p2,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,k=!1,Z=null,O=null,V=null,U=null;this._outputColorSpace=L0;let W=0,I=0,e1=null,G=-1,Q=null,$=new o0,M1=new o0,V1=null,j=new R1(0),t1=0,f1=e.width,A1=e.height,p1=1,F1=null,u0=null,y1=new o0(0,0,f1,A1),j1=new o0(0,0,f1,A1),J1=!1,I1=new N2,v0=new v5,Q1=!1,z0=!1,a0=new h0,N0=new B,g0=new o0,H1={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N1=!1;function Y1(){return e1===null?p1:1}let E=a;function s0(M,T){return e.getContext(M,T)}let t0,c0,m1,m0,S1,k1,y,z,R,a1,J,i1,o1,X,Y,r1,H,K,q,h1,c1,l1,C1;try{let M={alpha:!0,depth:c,stencil:i,antialias:r,premultipliedAlpha:h,preserveDrawingBuffer:n,powerPreference:o,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",L1,!1),e.addEventListener("webglcontextrestored",D1,!1),e.addEventListener("webglcontextcreationerror",g1,!1),E===null){let T="webgl2";if(E=s0(T,M),E===null)throw s0(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}P1()}catch(M){throw e.removeEventListener("webglcontextlost",L1,!1),e.removeEventListener("webglcontextrestored",D1,!1),e.removeEventListener("webglcontextcreationerror",g1,!1),E1("WebGLRenderer: "+M.message),M}function P1(){t0=new rc(E),t0.init(),c1=new Ui(E,t0),c0=new Ks(E,t0,t,c1),m1=new Ni(E,t0),c0.reversedDepthBuffer&&u&&m1.buffers.depth.setReversed(!0),O=E.createFramebuffer(),V=E.createFramebuffer(),U=E.createFramebuffer(),m0=new oc(E),S1=new Si,k1=new Oi(E,t0,m1,S1,c0,c1,m0),y=new lc(_),z=new me(E),l1=new js(E,z),R=new hc(E,z,m0,l1),a1=new mc(E,R,z,l1,m0),K=new uc(E,c0,k1),Y=new Js(S1),J=new Li(_,y,t0,c0,l1,Y),i1=new Xi(_,S1),o1=new Hi,X=new Zi(t0),H=new Xs(_,y,m1,a1,f,h),r1=new Ii(_,a1,c0),C1=new ji(E,m0,c0,m1),q=new Ys(E,t0,m0),h1=new nc(E,t0,m0),m0.programs=J.programs,_.capabilities=c0,_.extensions=t0,_.properties=S1,_.renderLists=o1,_.shadowMap=r1,_.state=m1,_.info=m0}x!==I0&&(F=new gc(x,e.width,e.height,r,c,i));let s1=new W7(_,E);this.xr=s1,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let M=t0.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=t0.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return p1},this.setPixelRatio=function(M){M!==void 0&&(p1=M,this.setSize(f1,A1,!1))},this.getSize=function(M){return M.set(f1,A1)},this.setSize=function(M,T,N=!0){if(s1.isPresenting){_1("WebGLRenderer: Can't change size while VR device is presenting.");return}f1=M,A1=T,e.width=Math.floor(M*p1),e.height=Math.floor(T*p1),N===!0&&(e.style.width=M+"px",e.style.height=T+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,M,T)},this.getDrawingBufferSize=function(M){return M.set(f1*p1,A1*p1).floor()},this.setDrawingBufferSize=function(M,T,N){f1=M,A1=T,p1=N,e.width=Math.floor(M*N),e.height=Math.floor(T*N),this.setViewport(0,0,M,T)},this.setEffects=function(M){if(x===I0){E1("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let T=0;T<M.length;T++)if(M[T].isOutputPass===!0){_1("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy($)},this.getViewport=function(M){return M.copy(y1)},this.setViewport=function(M,T,N,D){M.isVector4?y1.set(M.x,M.y,M.z,M.w):y1.set(M,T,N,D),m1.viewport($.copy(y1).multiplyScalar(Y1()).round())},this.getScissor=function(M){return M.copy(j1)},this.setScissor=function(M,T,N,D){M.isVector4?j1.set(M.x,M.y,M.z,M.w):j1.set(M,T,N,D),m1.scissor(M1.copy(j1).multiplyScalar(Y1()).round())},this.getScissorTest=function(){return J1},this.setScissorTest=function(M){m1.setScissorTest(J1=M)},this.setOpaqueSort=function(M){F1=M},this.setTransparentSort=function(M){u0=M},this.getClearColor=function(M){return M.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(M=!0,T=!0,N=!0){let D=0;if(M){let P=!1;if(e1!==null){let u1=e1.texture.format;P=g.has(u1)}if(P){let u1=e1.texture.type,z1=m.has(u1),n1=H.getClearColor(),d1=H.getClearAlpha(),w1=n1.r,Z1=n1.g,O1=n1.b;z1?(b[0]=w1,b[1]=Z1,b[2]=O1,b[3]=d1,E.clearBufferuiv(E.COLOR,0,b)):(S[0]=w1,S[1]=Z1,S[2]=O1,S[3]=d1,E.clearBufferiv(E.COLOR,0,S))}else D|=E.COLOR_BUFFER_BIT}T&&(D|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(D|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&E.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),Z=M},this.dispose=function(){e.removeEventListener("webglcontextlost",L1,!1),e.removeEventListener("webglcontextrestored",D1,!1),e.removeEventListener("webglcontextcreationerror",g1,!1),H.dispose(),o1.dispose(),X.dispose(),k1.dispose(),S1.dispose(),y.dispose(),a1.dispose(),R.dispose(),l1.dispose(),C1.dispose(),J.dispose(),s1.dispose(),s1.removeEventListener("sessionstart",t8),s1.removeEventListener("sessionend",e8),J2.stop()};function L1(M){M.preventDefault(),C7("WebGLRenderer: Context Lost."),k=!0}function D1(){C7("WebGLRenderer: Context Restored."),k=!1;let M=m0.autoReset,T=r1.enabled,N=r1.autoUpdate,D=r1.needsUpdate,P=r1.type;P1(),m0.autoReset=M,r1.enabled=T,r1.autoUpdate=N,r1.needsUpdate=D,r1.type=P}function g1(M){E1("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function e0(M){let T=M.target;T.removeEventListener("dispose",e0),x0(T)}function x0(M){E2(M),S1.remove(M)}function E2(M){let T=S1.get(M).programs;T!==void 0&&(T.forEach(function(N){J.releaseProgram(N)}),M.isShaderMaterial&&J.releaseShaderCache(M))}this.renderBufferDirect=function(M,T,N,D,P,u1){T===null&&(T=H1);let z1=P.isMesh&&P.matrixWorld.determinantAffine()<0,n1=pt(M,T,N,D,P);m1.setMaterial(D,z1);let d1=N.index,w1=1;if(D.wireframe===!0){if(d1=R.getWireframeAttribute(N),d1===void 0)return;w1=2}let Z1=N.drawRange,O1=N.attributes.position,b1=Z1.start*w1,U1=(Z1.start+Z1.count)*w1;u1!==null&&(b1=Math.max(b1,u1.start*w1),U1=Math.min(U1,(u1.start+u1.count)*w1)),d1!==null?(b1=Math.max(b1,0),U1=Math.min(U1,d1.count)):O1!=null&&(b1=Math.max(b1,0),U1=Math.min(U1,O1.count));let d0=U1-b1;if(d0<0||d0===1/0)return;l1.setup(P,D,n1,N,d1);let l0,i0=q;if(d1!==null&&(l0=z.get(d1),i0=h1,i0.setIndex(l0)),P.isMesh)D.wireframe===!0?(m1.setLineWidth(D.wireframeLinewidth*Y1()),i0.setMode(E.LINES)):i0.setMode(E.TRIANGLES);else if(P.isLine){let S0=D.linewidth;S0===void 0&&(S0=1),m1.setLineWidth(S0*Y1()),P.isLineSegments?i0.setMode(E.LINES):P.isLineLoop?i0.setMode(E.LINE_LOOP):i0.setMode(E.LINE_STRIP)}else P.isPoints?i0.setMode(E.POINTS):P.isSprite&&i0.setMode(E.TRIANGLES);if(P.isBatchedMesh)if(t0.get("WEBGL_multi_draw"))i0.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let S0=P._multiDrawStarts,x1=P._multiDrawCounts,k0=P._multiDrawCount,K1=d1?z.get(d1).bytesPerElement:1,Q2=S1.get(D).currentProgram.getUniforms();for(let _0=0;_0<k0;_0++)Q2.setValue(E,"_gl_DrawID",_0),i0.render(S0[_0]/K1,x1[_0])}else if(P.isInstancedMesh)i0.renderInstances(b1,d0,P.count);else if(N.isInstancedBufferGeometry){let S0=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,x1=Math.min(N.instanceCount,S0);i0.renderInstances(b1,d0,x1)}else i0.render(b1,d0)};function $7(M,T,N,D){Z!==null&&M.isNodeMaterial&&Z.setObject(D,M),Q1===!0&&Y.setState(M,N,!1),M.transparent===!0&&M.side===m2&&M.forceSinglePass===!1?(M.side=P0,M.needsUpdate=!0,U3(M,T,D),M.side=j2,M.needsUpdate=!0,U3(M,T,D),M.side=m2):U3(M,T,D)}this.compile=function(M,T,N=null){N===null&&(N=M),Z!==null&&Z.renderStart(M,T,N),L=X.get(N),L.init(T),w.push(L),N.traverseVisible(function(P){P.isLight&&P.layers.test(T.layers)&&(L.pushLight(P),P.castShadow&&L.pushShadow(P))}),M!==N&&M.traverseVisible(function(P){P.isLight&&P.layers.test(T.layers)&&(L.pushLight(P),P.castShadow&&L.pushShadow(P))}),L.setupLights(),Z!==null&&Z.updateLights(L.state.lightsArray),z0=this.localClippingEnabled,Q1=Y.init(this.clippingPlanes,z0),Q1===!0&&Y.setGlobalState(this.clippingPlanes,T),Z!==null&&r1.render(L.state.shadowsArray,N,T);let D=new Set;return M.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let u1=P.material;if(u1)if(Array.isArray(u1))for(let z1=0;z1<u1.length;z1++){let n1=u1[z1];$7(n1,N,T,P),D.add(n1)}else $7(u1,N,T,P),D.add(u1)}),L=w.pop(),Z!==null&&Z.renderEnd(),D},this.compileAsync=function(M,T,N=null){let D=this.compile(M,T,N);return new Promise(P=>{function u1(){if(D.forEach(function(z1){let d1=S1.get(z1).currentProgram;(d1===void 0||d1.isReady())&&D.delete(z1)}),D.size===0){P(M);return}setTimeout(u1,10)}t0.get("KHR_parallel_shader_compile")!==null?u1():setTimeout(u1,10)})};let y6=null;function ut(M){y6&&y6(M)}function t8(){J2.stop()}function e8(){J2.start()}let J2=new G9;J2.setAnimationLoop(ut),typeof self<"u"&&J2.setContext(self),this.setAnimationLoop=function(M){y6=M,s1.setAnimationLoop(M),M===null?J2.stop():J2.start()},s1.addEventListener("sessionstart",t8),s1.addEventListener("sessionend",e8),this.render=function(M,T){if(T!==void 0&&T.isCamera!==!0){E1("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Z!==null&&Z.renderStart(M,T);let N=s1.enabled===!0&&s1.isPresenting===!0,D=F!==null&&(e1===null||N)&&F.begin(_,e1);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),s1.enabled===!0&&s1.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(s1.cameraAutoUpdate===!0&&s1.updateCamera(T),T=s1.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,T,e1),L=X.get(M,w.length),L.init(T),L.state.textureUnits=k1.getTextureUnits(),w.push(L),a0.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?v0.setFromArrayCamera(T):I1.setFromProjectionMatrix(a0,X0,T.reversedDepth),z0=this.localClippingEnabled,Q1=Y.init(this.clippingPlanes,z0),A=o1.get(M,d.length),A.init(),d.push(A),this.info.render.frame++,s1.enabled===!0&&s1.isPresenting===!0){let z1=_.xr.getDepthSensingMesh();z1!==null&&A6(z1,T,-1/0,_.sortObjects)}A6(M,T,0,_.sortObjects),A.finish(),Z!==null&&Z.updateLights(L.state.lightsArray),_.sortObjects===!0&&A.sort(F1,u0),N1=s1.enabled===!1||s1.isPresenting===!1||s1.hasDepthSensing()===!1,N1&&H.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),Q1===!0&&Y.beginShadows();let P=L.state.shadowsArray;if(r1.render(P,M,T),Q1===!0&&Y.endShadows(),(D&&F.hasRenderPass())===!1){let z1=A.opaque,n1=A.transmissive;if(L.setupLights(),T.isArrayCamera){let d1=T.cameras;if(n1.length>0)for(let w1=0,Z1=d1.length;w1<Z1;w1++){let O1=d1[w1];s8(z1,n1,M,O1)}N1&&H.render(M);for(let w1=0,Z1=d1.length;w1<Z1;w1++){let O1=d1[w1];a8(A,M,O1,O1.viewport)}}else n1.length>0&&s8(z1,n1,M,T),N1&&H.render(M),a8(A,M,T)}e1!==null&&I===0&&(k1.updateMultisampleRenderTarget(e1),k1.updateRenderTargetMipmap(e1)),D&&F.end(_),M.isScene===!0&&M.onAfterRender(_,M,T),l1.resetDefaultState(),G=-1,Q=null,w.pop(),w.length>0?(L=w[w.length-1],k1.setTextureUnits(L.state.textureUnits),Q1===!0&&Y.setGlobalState(_.clippingPlanes,L.state.camera)):L=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,Z!==null&&Z.renderEnd()};function A6(M,T,N,D){if(M.visible===!1)return;if(M.layers.test(T.layers)){if(M.isGroup)N=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(T);else if(M.isLight)L.pushLight(M),M.castShadow&&L.pushShadow(M);else if(M.isSprite){let z1=T.isArrayCamera?v0:I1;if(!M.frustumCulled||M.intersectsFrustum(z1)){D&&g0.setFromMatrixPosition(M.matrixWorld).applyMatrix4(a0);let n1=a1.update(M),d1=M.material;d1.visible&&A.push(M,n1,d1,N,g0.z,null,T)}}else if(M.isMesh||M.isLine||M.isPoints){let z1=T.isArrayCamera?v0:I1;if(!M.frustumCulled||M.intersectsFrustum(z1)){let n1=a1.update(M),d1=M.material;if(D&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),g0.copy(M.boundingSphere.center)):(n1.boundingSphere===null&&n1.computeBoundingSphere(),g0.copy(n1.boundingSphere.center)),g0.applyMatrix4(M.matrixWorld).applyMatrix4(a0)),Array.isArray(d1)){let w1=n1.groups;for(let Z1=0,O1=w1.length;Z1<O1;Z1++){let b1=w1[Z1],U1=d1[b1.materialIndex];U1&&U1.visible&&A.push(M,n1,U1,N,g0.z,b1,T)}}else d1.visible&&A.push(M,n1,d1,N,g0.z,null,T)}}}let u1=M.children;for(let z1=0,n1=u1.length;z1<n1;z1++)A6(u1[z1],T,N,D)}function a8(M,T,N,D){let{opaque:P,transmissive:u1,transparent:z1}=M;L.setupLightsView(N),Q1===!0&&Y.setGlobalState(_.clippingPlanes,N),D&&m1.viewport($.copy(D)),P.length>0&&V4(P,T,N),u1.length>0&&V4(u1,T,N),z1.length>0&&V4(z1,T,N),m1.buffers.depth.setTest(!0),m1.buffers.depth.setMask(!0),m1.buffers.color.setMask(!0),m1.setPolygonOffset(!1)}function s8(M,T,N,D){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[D.id]===void 0){let b1=t0.has("EXT_color_buffer_half_float")||t0.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[D.id]=new G0(1,1,{generateMipmaps:!0,type:b1?s2:I0,minFilter:_2,samples:Math.max(4,c0.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G1.workingColorSpace})}let u1=L.state.transmissionRenderTarget[D.id],z1=D.viewport||$;u1.setSize(z1.z*_.transmissionResolutionScale,z1.w*_.transmissionResolutionScale);let n1=_.getRenderTarget(),d1=_.getActiveCubeFace(),w1=_.getActiveMipmapLevel();_.setRenderTarget(u1),_.getClearColor(j),t1=_.getClearAlpha(),t1<1&&_.setClearColor(16777215,.5),_.clear(),N1&&H.render(N);let Z1=_.toneMapping;_.toneMapping=p2;let O1=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),L.setupLightsView(D),Q1===!0&&Y.setGlobalState(_.clippingPlanes,D),V4(M,N,D),k1.updateMultisampleRenderTarget(u1),k1.updateRenderTargetMipmap(u1),t0.has("WEBGL_multisampled_render_to_texture")===!1){let b1=!1;for(let U1=0,d0=T.length;U1<d0;U1++){let l0=T[U1],{object:i0,geometry:S0,material:x1,group:k0}=l0;if(x1.side===m2&&i0.layers.test(D.layers)){let K1=x1.side;x1.side=P0,x1.needsUpdate=!0,c8(i0,N,D,S0,x1,k0),x1.side=K1,x1.needsUpdate=!0,b1=!0}}b1===!0&&(k1.updateMultisampleRenderTarget(u1),k1.updateRenderTargetMipmap(u1))}_.setRenderTarget(n1,d1,w1),_.setClearColor(j,t1),O1!==void 0&&(D.viewport=O1),_.toneMapping=Z1}function V4(M,T,N){let D=T.isScene===!0?T.overrideMaterial:null;for(let P=0,u1=M.length;P<u1;P++){let z1=M[P],{object:n1,geometry:d1,group:w1}=z1,Z1=z1.material;Z1.allowOverride===!0&&D!==null&&(Z1=D),n1.layers.test(N.layers)&&c8(n1,T,N,d1,Z1,w1)}}function c8(M,T,N,D,P,u1){Z!==null&&P.isNodeMaterial&&Z.setObject(M,P),M.onBeforeRender(_,T,N,D,P,u1),M.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),P.onBeforeRender(_,T,N,D,M,u1),P.transparent===!0&&P.side===m2&&P.forceSinglePass===!1?(P.side=P0,P.needsUpdate=!0,_.renderBufferDirect(N,T,D,P,M,u1),P.side=j2,P.needsUpdate=!0,_.renderBufferDirect(N,T,D,P,M,u1),P.side=m2):_.renderBufferDirect(N,T,D,P,M,u1),M.onAfterRender(_,T,N,D,P,u1)}function i8(M){let T=0;for(let N of M)N.texture!==null&&T++;return T}function U3(M,T,N){T.isScene!==!0&&(T=H1);let D=S1.get(M),P=L.state.lights,u1=L.state.shadowsArray,z1=P.state.version,n1=J.getParameters(M,P.state,u1,T,N,L.state.lightProbeGridArray),d1=J.getProgramCacheKey(n1),w1=D.programs;D.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?T.environment:null,D.fog=T.fog;let Z1=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;D.envMap=y.get(M.envMap||D.environment,Z1),D.envMapRotation=D.environment!==null&&M.envMap===null?T.environmentRotation:M.envMapRotation,w1===void 0&&(M.addEventListener("dispose",e0),w1=new Map,D.programs=w1,D.programVariants=new Map);let O1=w1.get(d1);if(O1!==void 0){if(D.currentProgram===O1&&D.lightsStateVersion===z1)return r8(M,n1),O1}else n1.uniforms=J.getUniforms(M),Z!==null&&M.isNodeMaterial&&Z.build(M,N,n1),M.onBeforeCompile(n1,_),O1=J.acquireProgram(n1,d1),w1.set(d1,O1),D.uniforms=n1.uniforms;let b1=D.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(b1.clippingPlanes=Y.uniform),r8(M,n1),D.needsLights=vt(M),D.lightsStateVersion=z1,D.needsLights&&(b1.ambientLightColor.value=P.state.ambient,b1.lightProbe.value=P.state.probe,b1.sunLights.value=P.state.sun,b1.sunLightShadows.value=P.state.sunShadow,b1.directionalLights.value=P.state.directional,b1.directionalLightShadows.value=P.state.directionalShadow,b1.spotLights.value=P.state.spot,b1.spotLightShadows.value=P.state.spotShadow,b1.rectAreaLights.value=P.state.rectArea,b1.ltc_1.value=P.state.rectAreaLTC1,b1.ltc_2.value=P.state.rectAreaLTC2,b1.pointLights.value=P.state.point,b1.pointLightShadows.value=P.state.pointShadow,b1.hemisphereLights.value=P.state.hemi,b1.sunShadowMatrix.value=P.state.sunShadowMatrix,b1.sunShadowCascade.value=P.state.sunShadowCascade,b1.directionalShadowMatrix.value=P.state.directionalShadowMatrix,b1.spotLightMatrix.value=P.state.spotLightMatrix,b1.spotLightMap.value=P.state.spotLightMap,b1.pointShadowMatrix.value=P.state.pointShadowMatrix),D.numLightProbeGrids=i8(L.state.lightProbeGridArray),D.currentProgram=O1,D.uniformsList=null,O1}function mt(M,T,N,D,P){let u1=S1.get(M),z1=u1.currentProgram.id+","+D+","+P,n1=u1.programVariants.get(z1);return n1===void 0?(n1=U3(M,T,N),u1.programVariants.set(z1,n1)):(u1.currentProgram=n1,u1.uniformsList=null,u1.outputColorSpace=D,u1.toneMapping=P),n1}function l8(M){if(M.uniformsList===null){let T=M.currentProgram.getUniforms();M.uniformsList=N3.seqWithValue(T.seq,M.uniforms)}return M.uniformsList}function r8(M,T){let N=S1.get(M);N.outputColorSpace=T.outputColorSpace,N.batching=T.batching,N.batchingColor=T.batchingColor,N.instancing=T.instancing,N.instancingColor=T.instancingColor,N.instancingMorph=T.instancingMorph,N.skinning=T.skinning,N.morphTargets=T.morphTargets,N.morphNormals=T.morphNormals,N.morphColors=T.morphColors,N.morphTargetsCount=T.morphTargetsCount,N.numClippingPlanes=T.numClippingPlanes,N.numIntersection=T.numClipIntersection,N.vertexAlphas=T.vertexAlphas,N.vertexTangents=T.vertexTangents,N.toneMapping=T.toneMapping}function pt(M,T,N,D,P){T.isScene!==!0&&(T=H1),k1.resetTextureUnits();let u1=T.fog,z1=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?T.environment:null,n1=e1===null?_.outputColorSpace:e1.isXRRenderTarget===!0?e1.texture.colorSpace:G1.workingColorSpace,d1=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,w1=y.get(D.envMap||z1,d1),Z1=D.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,O1=!!N.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),b1=!!N.morphAttributes.position,U1=!!N.morphAttributes.normal,d0=!!N.morphAttributes.color,l0=p2;D.toneMapped&&(e1===null||e1.isXRRenderTarget===!0)&&(l0=_.toneMapping);let i0=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,S0=i0!==void 0?i0.length:0,x1=S1.get(D),k0=L.state.lights;if(Q1===!0&&(z0===!0||M!==Q)){let p0=M===Q&&D.id===G;Y.setState(D,M,p0)}let K1=!1,Q2=!1;D.version===x1.__version?x1.needsLights&&x1.lightsStateVersion!==k0.state.version||P.isBatchedMesh&&x1.batching===!1||!P.isBatchedMesh&&x1.batching===!0||P.isBatchedMesh&&x1.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&x1.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&x1.instancing===!1||!P.isInstancedMesh&&x1.instancing===!0||P.isSkinnedMesh&&x1.skinning===!1||!P.isSkinnedMesh&&x1.skinning===!0||P.isInstancedMesh&&x1.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&x1.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&x1.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&x1.instancingMorph===!1&&P.morphTexture!==null||x1.envMap!==w1||D.fog===!0&&x1.fog!==u1||x1.numClippingPlanes!==void 0&&(x1.numClippingPlanes!==Y.numPlanes||x1.numIntersection!==Y.numIntersection)||x1.vertexAlphas!==Z1||x1.vertexTangents!==O1||x1.morphTargets!==b1||x1.morphNormals!==U1||x1.morphColors!==d0||x1.morphTargetsCount!==S0||x1.numLightProbeGrids!==i8(L.state.lightProbeGridArray)?K1=!0:(x1.outputColorSpace!==n1||x1.toneMapping!==l0)&&(Q2=!0):(K1=!0,x1.__version=D.version);let _0=x1.currentProgram;(K1===!0||Q2===!0)&&(_0=Q2===!0?mt(D,T,P,n1,l0):U3(D,T,P),Z&&D.isNodeMaterial&&Z.onUpdateProgram(D,_0,x1));let E4=!1,T2=!1,$2=!1,X1=_0.getUniforms(),A0=x1.uniforms;if(m1.useProgram(_0.program)&&(E4=!0,T2=!0,$2=!0),D.id!==G&&(G=D.id,T2=!0),E4||Q!==M){m1.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),X1.setValue(E,"projectionMatrix",M.projectionMatrix),X1.setValue(E,"viewMatrix",M.matrixWorldInverse);let w0=X1.map.cameraPosition;w0!==void 0&&w0.setValue(E,N0.setFromMatrixPosition(M.matrixWorld)),c0.logarithmicDepthBuffer&&X1.setValue(E,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&X1.setValue(E,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,T2=!0,$2=!0)}if(x1.needsLights&&(k0.state.sunShadowMap.length>0&&X1.setValue(E,"sunShadowMap",k0.state.sunShadowMap,k1),k0.state.directionalShadowMap.length>0&&X1.setValue(E,"directionalShadowMap",k0.state.directionalShadowMap,k1),k0.state.spotShadowMap.length>0&&X1.setValue(E,"spotShadowMap",k0.state.spotShadowMap,k1),k0.state.pointShadowMap.length>0&&X1.setValue(E,"pointShadowMap",k0.state.pointShadowMap,k1)),P.isSkinnedMesh){X1.setOptional(E,P,"bindMatrix"),X1.setOptional(E,P,"bindMatrixInverse");let p0=P.skeleton;p0&&(p0.boneTexture===null&&p0.computeBoneTexture(),X1.setValue(E,"boneTexture",p0.boneTexture,k1))}P.isBatchedMesh&&(X1.setOptional(E,P,"batchingTexture"),X1.setValue(E,"batchingTexture",P._matricesTexture,k1),X1.setOptional(E,P,"batchingIdTexture"),X1.setValue(E,"batchingIdTexture",P._indirectTexture,k1),X1.setOptional(E,P,"batchingColorTexture"),P._colorsTexture!==null&&X1.setValue(E,"batchingColorTexture",P._colorsTexture,k1));let K0=N.morphAttributes;if((K0.position!==void 0||K0.normal!==void 0||K0.color!==void 0)&&K.update(P,N,_0),(T2||x1.receiveShadow!==P.receiveShadow)&&(x1.receiveShadow=P.receiveShadow,X1.setValue(E,"receiveShadow",P.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&T.environment!==null&&(A0.envMapIntensity.value=T.environmentIntensity),A0.dfgLUT!==void 0&&(A0.dfgLUT.value=Ki()),T2){if(X1.setValue(E,"toneMappingExposure",_.toneMappingExposure),x1.needsLights&&gt(A0,$2),u1&&D.fog===!0&&i1.refreshFogUniforms(A0,u1),i1.refreshMaterialUniforms(A0,D,p1,A1,L.state.transmissionRenderTarget[M.id]),x1.needsLights&&x1.numLightProbeGrids>0){let p0=C,w0=0;for(let f2 of L.state.lightProbeGridArray)f2.texture!==null&&(p0.textures[w0]=f2.texture,p0.min[w0]=f2.boundingBox.min,p0.max[w0]=f2.boundingBox.max,p0.resolution[w0]=f2.resolution,w0++);for(let f2 in p0)p0[f2].length=w0;A0.probesSH.value=p0.textures,A0.probesMin.value=p0.min,A0.probesMax.value=p0.max,A0.probesResolution.value=p0.resolution}N3.upload(E,l8(x1),A0,k1)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(N3.upload(E,l8(x1),A0,k1),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&X1.setValue(E,"center",P.center),X1.setValue(E,"modelViewMatrix",P.modelViewMatrix),X1.setValue(E,"normalMatrix",P.normalMatrix),X1.setValue(E,"modelMatrix",P.matrixWorld),D.uniformsGroups!==void 0){let p0=D.uniformsGroups;for(let w0=0,f2=p0.length;w0<f2;w0++){let n8=p0[w0];C1.update(n8,_0),C1.bind(n8,_0)}}return _0}function gt(M,T){M.ambientLightColor.needsUpdate=T,M.lightProbe.needsUpdate=T,M.sunLights.needsUpdate=T,M.sunLightShadows.needsUpdate=T,M.directionalLights.needsUpdate=T,M.directionalLightShadows.needsUpdate=T,M.pointLights.needsUpdate=T,M.pointLightShadows.needsUpdate=T,M.spotLights.needsUpdate=T,M.spotLightShadows.needsUpdate=T,M.rectAreaLights.needsUpdate=T,M.hemisphereLights.needsUpdate=T}function vt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return e1},this.setRenderTargetTextures=function(M,T,N){let D=S1.get(M);D.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),S1.get(M.texture).__webglTexture=T,S1.get(M.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:N,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,T){let N=S1.get(M);N.__webglFramebuffer=T,N.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(M,T=0,N=0){e1=M,W=T,I=N;let D=null,P=!1,u1=!1;if(M){let n1=S1.get(M);if(n1.__useDefaultFramebuffer!==void 0){m1.bindFramebuffer(E.FRAMEBUFFER,n1.__webglFramebuffer),$.copy(M.viewport),M1.copy(M.scissor),V1=M.scissorTest,m1.viewport($),m1.scissor(M1),m1.setScissorTest(V1),G=-1;return}else if(n1.__webglFramebuffer===void 0)k1.setupRenderTarget(M);else if(n1.__hasExternalTextures)k1.rebindTextures(M,S1.get(M.texture).__webglTexture,S1.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Z1=M.depthTexture;if(n1.__boundDepthTexture!==Z1){if(Z1!==null&&S1.has(Z1)&&(M.width!==Z1.image.width||M.height!==Z1.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");k1.setupDepthRenderbuffer(M)}}let d1=M.texture;(d1.isData3DTexture||d1.isDataArrayTexture||d1.isCompressedArrayTexture)&&(u1=!0);let w1=S1.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(w1[T])?D=w1[T][N]:D=w1[T],P=!0):M.samples>0&&k1.useMultisampledRTT(M)===!1?D=S1.get(M).__webglMultisampledFramebuffer:Array.isArray(w1)?D=w1[N]:D=w1,$.copy(M.viewport),M1.copy(M.scissor),V1=M.scissorTest}else $.copy(y1).multiplyScalar(p1).floor(),M1.copy(j1).multiplyScalar(p1).floor(),V1=J1;if(N!==0&&(D=O),m1.bindFramebuffer(E.FRAMEBUFFER,D)&&m1.drawBuffers(M,D),m1.viewport($),m1.scissor(M1),m1.setScissorTest(V1),P){let n1=S1.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+T,n1.__webglTexture,N)}else if(u1){let n1=T;for(let d1=0;d1<M.textures.length;d1++){let w1=S1.get(M.textures[d1]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+d1,w1.__webglTexture,N,n1)}}else if(M!==null&&N!==0){let n1=S1.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,n1.__webglTexture,N)}G=-1};function h8(M){let T=S1.get(M);return(T.__readFormat!==M.format||T.__readType!==M.type)&&(T.__readFormat=M.format,T.__readType=M.type,T.__formatReadable=c0.textureFormatReadable(M.format),T.__typeReadable=c0.textureTypeReadable(M.type)),T}this.readRenderTargetPixels=function(M,T,N,D,P,u1,z1,n1=0){if(!(M&&M.isWebGLRenderTarget)){E1("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let d1=S1.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&z1!==void 0&&(d1=d1[z1],Array.isArray(d1)&&(d1=d1[0])),d1){m1.bindFramebuffer(E.FRAMEBUFFER,d1);try{let w1=M.textures[n1],Z1=w1.format,O1=w1.type;M.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+n1);let b1=h8(w1);if(b1.__formatReadable===!1){E1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(b1.__typeReadable===!1){E1("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=M.width-D&&N>=0&&N<=M.height-P&&E.readPixels(T,N,D,P,c1.convert(Z1),c1.convert(O1),u1)}finally{let w1=e1!==null?S1.get(e1).__webglFramebuffer:null;m1.bindFramebuffer(E.FRAMEBUFFER,w1)}}},this.readRenderTargetPixelsAsync=async function(M,T,N,D,P,u1,z1,n1=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let d1=S1.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&z1!==void 0&&(d1=d1[z1],Array.isArray(d1)&&(d1=d1[0])),d1)if(T>=0&&T<=M.width-D&&N>=0&&N<=M.height-P){m1.bindFramebuffer(E.FRAMEBUFFER,d1);let w1=M.textures[n1],Z1=w1.format,O1=w1.type;M.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+n1);let b1=h8(w1);if(b1.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(b1.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let U1=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,U1),E.bufferData(E.PIXEL_PACK_BUFFER,u1.byteLength,E.STREAM_READ),E.readPixels(T,N,D,P,c1.convert(Z1),c1.convert(O1),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null);let d0=e1!==null?S1.get(e1).__webglFramebuffer:null;m1.bindFramebuffer(E.FRAMEBUFFER,d0);let l0=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await v9(E,l0,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,U1),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,u1),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(U1),E.deleteSync(l0),u1}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,T=null,N=0){let D=Math.pow(2,-N),P=Math.floor(M.image.width*D),u1=Math.floor(M.image.height*D),z1=T!==null?T.x:0,n1=T!==null?T.y:0;k1.setTexture2D(M,0),E.copyTexSubImage2D(E.TEXTURE_2D,N,0,0,z1,n1,P,u1),m1.unbindTexture()},this.copyTextureToTexture=function(M,T,N=null,D=null,P=0,u1=0){let z1,n1,d1,w1,Z1,O1,b1,U1,d0,l0=M.isCompressedTexture?M.mipmaps[u1]:M.image;if(N!==null)z1=N.max.x-N.min.x,n1=N.max.y-N.min.y,d1=N.isBox3?N.max.z-N.min.z:1,w1=N.min.x,Z1=N.min.y,O1=N.isBox3?N.min.z:0;else{let X1=Math.pow(2,-P);z1=Math.floor(l0.width*X1),n1=Math.floor(l0.height*X1),M.isDataArrayTexture?d1=l0.depth:M.isData3DTexture?d1=Math.floor(l0.depth*X1):d1=1,w1=0,Z1=0,O1=0}D!==null?(b1=D.x,U1=D.y,d0=D.z):(b1=0,U1=0,d0=0);let i0=c1.convert(T.format),S0=c1.convert(T.type),x1;T.isData3DTexture?(k1.setTexture3D(T,0),x1=E.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(k1.setTexture2DArray(T,0),x1=E.TEXTURE_2D_ARRAY):(k1.setTexture2D(T,0),x1=E.TEXTURE_2D),m1.activeTexture(E.TEXTURE0),m1.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,T.flipY),m1.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),m1.pixelStorei(E.UNPACK_ALIGNMENT,T.unpackAlignment);let k0=m1.getParameter(E.UNPACK_ROW_LENGTH),K1=m1.getParameter(E.UNPACK_IMAGE_HEIGHT),Q2=m1.getParameter(E.UNPACK_SKIP_PIXELS),_0=m1.getParameter(E.UNPACK_SKIP_ROWS),E4=m1.getParameter(E.UNPACK_SKIP_IMAGES);m1.pixelStorei(E.UNPACK_ROW_LENGTH,l0.width),m1.pixelStorei(E.UNPACK_IMAGE_HEIGHT,l0.height),m1.pixelStorei(E.UNPACK_SKIP_PIXELS,w1),m1.pixelStorei(E.UNPACK_SKIP_ROWS,Z1),m1.pixelStorei(E.UNPACK_SKIP_IMAGES,O1);let T2=M.isDataArrayTexture||M.isData3DTexture,$2=T.isDataArrayTexture||T.isData3DTexture;if(M.isDepthTexture){let X1=S1.get(M),A0=S1.get(T),K0=S1.get(X1.__renderTarget),p0=S1.get(A0.__renderTarget);m1.bindFramebuffer(E.READ_FRAMEBUFFER,K0.__webglFramebuffer),m1.bindFramebuffer(E.DRAW_FRAMEBUFFER,p0.__webglFramebuffer);for(let w0=0;w0<d1;w0++)T2&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,S1.get(M).__webglTexture,P,O1+w0),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,S1.get(T).__webglTexture,u1,d0+w0)),E.blitFramebuffer(w1,Z1,w1+z1,Z1+n1,b1,U1,b1+z1,U1+n1,E.DEPTH_BUFFER_BIT,E.NEAREST);m1.bindFramebuffer(E.READ_FRAMEBUFFER,null),m1.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(P!==0||M.isRenderTargetTexture||S1.has(M)){let X1=S1.get(M),A0=S1.get(T);m1.bindFramebuffer(E.READ_FRAMEBUFFER,V),m1.bindFramebuffer(E.DRAW_FRAMEBUFFER,U);for(let K0=0;K0<d1;K0++)T2?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,X1.__webglTexture,P,O1+K0):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,X1.__webglTexture,P),$2?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,A0.__webglTexture,u1,d0+K0):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,A0.__webglTexture,u1),P!==0?E.blitFramebuffer(w1,Z1,w1+z1,Z1+n1,b1,U1,b1+z1,U1+n1,E.COLOR_BUFFER_BIT,E.NEAREST):$2?E.copyTexSubImage3D(x1,u1,b1,U1,d0+K0,w1,Z1,z1,n1):E.copyTexSubImage2D(x1,u1,b1,U1,w1,Z1,z1,n1);m1.bindFramebuffer(E.READ_FRAMEBUFFER,null),m1.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else $2?M.isDataTexture||M.isData3DTexture?E.texSubImage3D(x1,u1,b1,U1,d0,z1,n1,d1,i0,S0,l0.data):T.isCompressedArrayTexture?E.compressedTexSubImage3D(x1,u1,b1,U1,d0,z1,n1,d1,i0,l0.data):E.texSubImage3D(x1,u1,b1,U1,d0,z1,n1,d1,i0,S0,l0):M.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,u1,b1,U1,z1,n1,i0,S0,l0.data):M.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,u1,b1,U1,l0.width,l0.height,i0,l0.data):E.texSubImage2D(E.TEXTURE_2D,u1,b1,U1,z1,n1,i0,S0,l0);m1.pixelStorei(E.UNPACK_ROW_LENGTH,k0),m1.pixelStorei(E.UNPACK_IMAGE_HEIGHT,K1),m1.pixelStorei(E.UNPACK_SKIP_PIXELS,Q2),m1.pixelStorei(E.UNPACK_SKIP_ROWS,_0),m1.pixelStorei(E.UNPACK_SKIP_IMAGES,E4),u1===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&E.generateMipmap(x1),m1.unbindTexture()},this.initRenderTarget=function(M){S1.get(M).__webglFramebuffer===void 0&&k1.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?k1.setTextureCube(M,0):M.isData3DTexture?k1.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?k1.setTexture2DArray(M,0):k1.setTexture2D(M,0),m1.unbindTexture()},this.resetState=function(){W=0,I=0,e1=null,m1.reset(),l1.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return X0}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=G1._getDrawingBufferColorSpace(t),e.unpackColorSpace=G1._getUnpackColorSpace()}};var Qi='<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>',$i='</title><path d="',tl='"/></svg>';var et={title:"Glovo",slug:"glovo",get svg(){return Qi+"Glovo"+$i+this.path+tl},path:"M12.012 0C7.847 0 4.459 3.388 4.459 7.553c0 1.576.494 3.106 1.412 4.4l.211.281 3.93 5.555s.47.775 1.529.775h.941c1.036 0 1.53-.775 1.53-.775l3.93-5.555.187-.28a7.43 7.43 0 0 0 1.412-4.401C19.564 3.388 16.176 0 12.011 0Zm0 3.693a3.837 3.837 0 0 1 3.836 3.836c0 .824-.26 1.578-.73 2.237l-.212.28-2.894 4.095-2.895-4.07-.21-.305a3.848 3.848 0 0 1-.731-2.237 3.837 3.837 0 0 1 3.836-3.836zm-2.117 18.26c0 1.106.893 2.023 2.07 2.047 1.223 0 2.117-.917 2.117-2.059 0-1.14-.894-2.058-2.094-2.058-1.2 0-2.093.917-2.093 2.07z",source:"https://about.glovoapp.com/press",hex:"F2CC38"};var i2={bolt:new R1("#34D186"),glovo:new R1("#FFC244")},el=new R1("#ffffff"),al=new B(0,1,0);function ct(s,{onBrandChange:t}={}){let e;try{e=new x6({canvas:s,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch(H1){return console.warn("WebGL unavailable, 3D background disabled",H1),!1}let a=window.matchMedia("(prefers-reduced-motion: reduce)").matches;e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),e.outputColorSpace=L0,e.toneMapping=f4,e.setClearColor(0,0);let c=new s4,i=new Z0(32,1,.1,100),l=7.2;i.position.set(0,1.35,l),i.lookAt(0,.85,0),c.add(new u4(10134709,328965,.35));let r=new l3(16777215,.55);r.position.set(2.5,4,5),c.add(r);let h=new l3(16777215,3.2);h.position.set(-4,2.5,-4);let n=new l3(16777215,2.6);n.position.set(4,1.5,-4),c.add(h,n);let o={value:i2.bolt.clone()};function v(H1,N1=.55,Y1=.15){let E=new G2({color:H1,roughness:N1,metalness:Y1});return E.onBeforeCompile=s0=>{s0.uniforms.uRim=o,s0.fragmentShader=`uniform vec3 uRim;
`+s0.fragmentShader.replace("#include <dithering_fragment>",`float fresnelTerm = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
         gl_FragColor.rgb += uRim * pow(fresnelTerm, 3.0) * 1.4;
         #include <dithering_fragment>`)},E}let u=v("#17191d",.5,.2),p=v("#121316",.85,0),f=v("#0d0e10",.35,.7),x=v("#070708",.9,0),g=v("#050608",.1,.9),m=new G2({color:i2.bolt.clone(),roughness:.4,emissive:i2.bolt.clone(),emissiveIntensity:.25}),b=new L2({color:"#fff4d6"});function S(H1,N1,Y1,E){let s0=new B0(H1,N1);return Y1&&s0.position.set(Y1[0],Y1[1],Y1[2]),E&&s0.rotation.set(E[0],E[1],E[2]),s0}function C(H1,N1,Y1,E){let s0=new B(...H1),t0=new B(...N1),c0=t0.clone().sub(s0),m1=Math.max(.001,c0.length()),m0=new B0(new c3(Y1,m1,4,12),E);return m0.position.copy(s0).add(t0).multiplyScalar(.5),m0.quaternion.setFromUnitVectors(al,c0.normalize()),m0}let A=new j0,L=[];function d(H1){let N1=new j0;N1.position.set(0,.28,H1),N1.add(S(new U2(.21,.075,14,40),x,null,[0,Math.PI/2,0])),N1.add(S(new k3(.085,.085,.12,20),f,null,[0,0,Math.PI/2]));for(let Y1=0;Y1<5;Y1++){let E=S(new T0(.03,.36,.035),f);E.rotation.x=Y1/5*Math.PI,N1.add(E)}L.push(N1),A.add(N1)}d(.68),d(-.6);let w=S(new c3(.24,.5,6,16),u,[0,.56,-.36],[Math.PI/2,0,0]);w.scale.set(.85,1,1),A.add(w),A.add(S(new T0(.34,.07,.56),u,[0,.36,.12])),A.add(S(new T0(.42,.7,.08),u,[0,.72,.47],[-.22,0,0])),A.add(S(new T0(.3,.09,.55),p,[0,.83,-.32])),A.add(C([0,.3,.68],[0,1.15,.52],.035,f)),A.add(C([-.34,1.17,.5],[.34,1.17,.5],.026,f)),A.add(S(new i3(.07,16,12),b,[0,1.06,.6])),A.add(S(new T0(.1,.05,.05),b,[0,.62,-.88]));for(let H1 of[-1,1])A.add(C([H1*.11,.93,-.28],[H1*.16,.98,.12],.075,p)),A.add(C([H1*.16,.98,.12],[H1*.15,.46,.2],.062,p)),A.add(S(new T0(.11,.08,.24),u,[H1*.15,.43,.25]));let F=S(new i3(.17,18,14),p,[0,.95,-.3]);F.scale.set(1.2,.8,1),A.add(F);let _=new j0;_.position.set(0,.95,-.3),_.rotation.x=.32;let k=S(new c3(.19,.32,6,16),p,[0,.3,0]);k.scale.set(1.15,1,.85),_.add(k),_.add(S(new k3(.06,.07,.14,12),p,[0,.66,.02]));let Z=S(new i3(.155,24,18),u,[0,.84,.04]);Z.scale.set(1,.95,1.1),_.add(Z),_.add(S(new U2(.158,.012,8,40),m,[0,.845,.04],[0,Math.PI/2,0])),_.add(S(new T0(.22,.07,.06),g,[0,.83,.19]));let O={bolt:st("bolt"),glovo:st("glovo")},V=new G2({color:i2.bolt.clone(),map:O.bolt,roughness:.45,emissive:i2.bolt.clone(),emissiveIntensity:.12}),U=new G2({color:i2.bolt.clone(),roughness:.45,emissive:i2.bolt.clone(),emissiveIntensity:.12}),W=new B0(new T0(.48,.48,.36),[V,V,U,U,U,V]);W.position.set(0,.4,-.37),_.add(W);for(let H1 of[-1,1])_.add(S(new T0(.05,.42,.04),u,[H1*.13,.38,.14]));A.add(_);for(let H1 of[-1,1])A.add(C([H1*.22,1.445,-.135],[H1*.31,1.2,.12],.058,p)),A.add(C([H1*.31,1.2,.12],[H1*.33,1.17,.47],.05,p));A.position.set(0,0,0);let I=new j0;A.position.z=-.04,I.add(A),c.add(I);let e1=at("rgba(255,255,255,1)","rgba(255,255,255,0)"),G=S(new O2(4.2,4.2),new L2({map:e1,color:i2.bolt.clone(),transparent:!0,opacity:.35,blending:d4,depthWrite:!1}),[0,.002,0],[-Math.PI/2,0,0]),Q=S(new O2(2.2,1.3),new L2({map:at("rgba(0,0,0,0.85)","rgba(0,0,0,0)"),transparent:!0,depthWrite:!1}),[0,.004,0],[-Math.PI/2,0,0]);I.add(G,Q);let $=new L2({color:i2.bolt.clone(),transparent:!0,opacity:.22}),M1=S(new U2(1.55,.005,6,128),$,[0,.9,0],[Math.PI/2.3,0,0]),V1=S(new U2(1.85,.004,6,128),$,[0,.9,0],[Math.PI/1.8,.3,0]);I.add(M1,V1);let j=Array.from(document.querySelectorAll("[data-scene]")),t1={progress:0,rotY:-.9,targetX:.55,brand:"bolt",accent:i2.bolt.clone()},f1=-.9;function A1(){let H1=document.documentElement.scrollHeight-window.innerHeight;t1.progress=H1>0?Math.min(1,Math.max(0,window.scrollY/H1)):0;let N1=window.innerHeight*.5,Y1=j[0];for(let E of j){let s0=E.getBoundingClientRect();if(s0.top<=N1&&s0.bottom>=N1){Y1=E;break}}if(Y1){t1.targetX=parseFloat(Y1.dataset.x||"0");let E=Y1.dataset.brand==="glovo"?"glovo":"bolt";E!==t1.brand&&(t1.brand=E,V.map=O[E],V.needsUpdate=!0,t&&t(E))}}let p1=!1;function F1(){p1||(p1=!0,requestAnimationFrame(()=>{p1=!1,A1()}))}window.addEventListener("scroll",F1,{passive:!0});let u0=2,y1=!1;function j1(){let H1=window.innerWidth,N1=window.innerHeight;y1=H1/Math.max(N1,1)<.9,e.setPixelRatio(Math.min(window.devicePixelRatio||1,y1?1.5:1.75)),e.setSize(H1,N1,!1),i.aspect=H1/Math.max(N1,1),i.fov=y1?40:32,i.updateProjectionMatrix(),u0=Math.tan(S7.degToRad(i.fov/2))*l*i.aspect,I.scale.setScalar(y1?.85:1),A1()}window.addEventListener("resize",j1),j1();let J1=new g4,I1=t1.rotY,v0=0,Q1=0,z0=document.hidden,a0=!1;function N0(){if(Q1=0,z0||a0)return;let H1=Math.min(J1.getDelta(),.05);v0+=H1;let N1=1-Math.exp(-H1*6),Y1=f1+t1.progress*Math.PI*4;t1.rotY+=(Y1-t1.rotY)*N1,I.rotation.y=t1.rotY;let E=(t1.rotY-I1)*6+(a?0:H1*1.2);I1=t1.rotY;for(let t0 of L)t0.rotation.x+=E;let s0=y1?0:t1.targetX*u0*.68;I.position.x+=(s0-I.position.x)*N1,I.position.y=y1?-.25:0,a||(A.position.y=Math.sin(v0*2.2)*.012),t1.accent.lerp(i2[t1.brand],N1),o.value.copy(t1.accent),h.color.copy(t1.accent),n.color.copy(t1.accent).lerp(el,.5),m.color.copy(t1.accent),m.emissive.copy(t1.accent),V.color.copy(t1.accent),V.emissive.copy(t1.accent),U.color.copy(t1.accent),U.emissive.copy(t1.accent),G.material.color.copy(t1.accent),$.color.copy(t1.accent),M1.rotation.z=-t1.rotY*.5,V1.rotation.z=t1.rotY*.35+v0*(a?0:.05),e.render(c,i),Q1=requestAnimationFrame(N0)}function g0(){!Q1&&!z0&&!a0&&(J1.getDelta(),Q1=requestAnimationFrame(N0))}return document.addEventListener("visibilitychange",()=>{z0=document.hidden,z0&&Q1?(cancelAnimationFrame(Q1),Q1=0):g0()}),s.addEventListener("webglcontextlost",H1=>{H1.preventDefault(),a0=!0,Q1&&(cancelAnimationFrame(Q1),Q1=0)}),s.addEventListener("webglcontextrestored",()=>{a0=!1,g0()}),g0(),!0}function at(s,t){let e=document.createElement("canvas");e.width=e.height=256;let a=e.getContext("2d"),c=a.createRadialGradient(128,128,0,128,128,128);c.addColorStop(0,s),c.addColorStop(1,t),a.fillStyle=c,a.fillRect(0,0,256,256);let i=new F3(e);return i.colorSpace=L0,i}function st(s){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");if(e.fillStyle="#ffffff",e.fillRect(0,0,512,512),e.fillStyle="#121212",e.textAlign="center",e.textBaseline="alphabetic",s==="bolt")e.font='900 190px "Arial Black", "Helvetica Neue", Arial, sans-serif',e.fillText("Bolt",256,280),e.font='700 80px "Helvetica Neue", Arial, sans-serif',e.fillText("Food",256,380);else{let c=new Path2D(et.path);e.save(),e.translate(148,70),e.scale(9,9),e.fill(c),e.restore(),e.font='800 100px "Helvetica Neue", Arial, sans-serif',e.fillText("glovo",256,420)}let a=new F3(t);return a.colorSpace=L0,a.anisotropy=4,a}var J7=document.documentElement,it=document.getElementById("brand-now");function rt(s){J7.dataset.brand=s,it&&(it.textContent=s==="glovo"?"Glovo":"Bolt Food")}rt("bolt");var sl=ct(document.getElementById("bg3d"),{onBrandChange:rt});sl||J7.classList.add("no-webgl");var cl=document.getElementById("progress"),il=document.querySelector(".top"),ll=Array.from(document.querySelectorAll("#nav-links a")),lt=ll.map(s=>({a:s,el:document.querySelector(s.getAttribute("href"))})).filter(s=>s.el);function ht(){let s=J7.scrollHeight-window.innerHeight;cl.style.transform=`scaleX(${s>0?window.scrollY/s:0})`,il.classList.toggle("scrolled",window.scrollY>40);let t=window.innerHeight*.45,e=null;for(let a of lt){let c=a.el.getBoundingClientRect();if(c.top<=t&&c.bottom>=t){e=a.a;break}}for(let a of lt)a.a.classList.toggle("active",a.a===e)}var X7=!1;function rl(){X7||(X7=!0,requestAnimationFrame(()=>{X7=!1,ht()}))}window.addEventListener("scroll",rl,{passive:!0});ht();var j7=document.getElementById("share-btn");if(j7){let s=j7.querySelector("span"),t=s.textContent;j7.addEventListener("click",async()=>{let e=location.href,a={title:document.title,text:"\u041E\u0441\u0442\u0430\u043D\u043D\u044F \u043C\u0438\u043B\u044F \u2014 3D-\u0433\u0456\u0434 \u043A\u0443\u0440'\u0454\u0440\u0430 Bolt Food \u0456 Glovo",url:e};try{if(navigator.share){await navigator.share(a);return}if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(e),s.textContent="\u0421\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E!",setTimeout(()=>{s.textContent=t},2e3);return}}catch(i){if(i&&i.name==="AbortError")return}let c=document.createElement("input");c.value=e,document.body.appendChild(c),c.select(),document.execCommand("copy"),c.remove(),s.textContent="\u0421\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E!",setTimeout(()=>{s.textContent=t},2e3)})}var Y7=document.getElementById("menu-btn"),K7=document.getElementById("nav-links");Y7.addEventListener("click",()=>{let s=K7.classList.toggle("open");Y7.setAttribute("aria-expanded",String(s))});K7.addEventListener("click",s=>{s.target.closest("a")&&(K7.classList.remove("open"),Y7.setAttribute("aria-expanded","false"))});var nt=new IntersectionObserver(s=>{for(let t of s)t.isIntersecting&&(t.target.classList.add("in"),nt.unobserve(t.target))},{threshold:.15});document.querySelectorAll(".reveal").forEach(s=>nt.observe(s));var H4=new Intl.NumberFormat("uk-UA",{maximumFractionDigits:0}),Q7=document.getElementById("calc"),d2={income:document.getElementById("r-income"),exp:document.getElementById("r-exp"),tax:document.getElementById("r-tax"),net:document.getElementById("r-net"),hour:document.getElementById("r-hour"),barNet:document.getElementById("b-net"),barExp:document.getElementById("b-exp"),barTax:document.getElementById("b-tax"),warn:document.getElementById("r-warn")};function K2(s){let t=parseFloat(String(Q7.elements[s].value).replace(",","."));return Number.isFinite(t)&&t>0?t:0}function ot(){let s=K2("orders"),t=K2("pay"),e=K2("tips"),a=Math.min(K2("hours"),24),c=Math.min(K2("days"),7),i=K2("exp"),l=Math.min(K2("tax"),100),r=K2("esv"),h=c*52/12,o=s*t*a*h*(1+e/100),v=i*h,u=o*(l/100)+(o>0?r:0),p=o-v-u,f=a*h;d2.income.textContent=`${H4.format(o)} \u20B4`,d2.exp.textContent=`\u2212${H4.format(v)} \u20B4`,d2.tax.textContent=`\u2212${H4.format(u)} \u20B4`,d2.net.textContent=`${H4.format(p)} \u20B4`,d2.hour.textContent=f>0?`${H4.format(p/f)} \u20B4/\u0433\u043E\u0434`:"\u2014",d2.net.classList.toggle("neg",p<0),d2.warn.hidden=p>=0;let x=Math.max(o,v+u,1);d2.barNet.style.width=`${Math.max(p,0)/x*100}%`,d2.barExp.style.width=`${v/x*100}%`,d2.barTax.style.width=`${u/x*100}%`}Q7.addEventListener("input",ot);Q7.addEventListener("submit",s=>s.preventDefault());ot();document.getElementById("year").textContent=String(new Date().getFullYear());
