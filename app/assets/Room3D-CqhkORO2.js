import{$ as e,$n as t,B as n,Bt as r,C as i,G as a,Gn as o,Gt as s,H as c,I as l,It as u,J as d,Jn as f,K as p,Kn as m,L as h,Q as g,Qn as _,R as v,S as y,St as b,T as x,U as S,V as C,W as w,Wt as T,X as E,Xn as D,Y as O,Yn as k,Z as A,Zn as j,_n as M,_t as ee,a as N,an as P,at as te,bt as F,c as I,cr as ne,d as re,dr as ie,er as L,et as ae,f as oe,fr as se,gn as ce,gr as R,hr as z,ht as le,i as B,in as ue,ir as de,l as fe,ln as pe,lr as me,mn as he,mr as ge,n as _e,nn as ve,nr as ye,nt as be,o as xe,or as V,p as Se,pr as Ce,q as we,qn as Te,r as Ee,rn as De,rr as Oe,rt as ke,s as Ae,tn as je,tr as Me,tt as Ne,u as Pe,ur as Fe,vn as H,vr as Ie,vt as Le,x as Re,yn as ze,z as Be,zt as Ve}from"./index-BbxzKMjH.js";import{t as He}from"./react-DlmbjZJV.js";import{$ as Ue,A as We,B as U,C as Ge,D as Ke,E as qe,F as W,G as Je,H as Ye,I as G,J as Xe,K as Ze,L as Qe,M as $e,N as et,O as tt,P as nt,Q as rt,R as it,S as at,T as ot,U as st,V as ct,W as lt,X as ut,Y as dt,Z as ft,_ as pt,_t as mt,a as K,at as ht,b as gt,bt as _t,c as vt,ct as yt,d as bt,dt as xt,et as St,f as Ct,ft as wt,g as Tt,gt as q,h as J,ht as Et,i as Dt,it as Ot,j as kt,k as At,l as jt,lt as Mt,m as Nt,mt as Pt,n as Ft,nt as It,o as Lt,ot as Rt,p as zt,pt as Bt,q as Vt,r as Ht,rt as Ut,s as Wt,st as Gt,t as Kt,tt as qt,u as Jt,ut as Yt,v as Xt,vt as Zt,w as Qt,x as $t,xt as en,y as tn,yt as nn,z as rn}from"./OrbitControls-kufvBioI.js";import{L as an,w as on}from"./engine-CXEtN6Ie.js";import{t as sn}from"./jsx-runtime-LKYXHABd.js";import{$ as cn,$t as ln,A as un,At as dn,Bt as fn,Ct as pn,Dt as mn,Et as hn,F as gn,Ft as _n,Gt as vn,Ht as yn,I as bn,It as xn,J as Sn,Jt as Cn,Kt as wn,L as Tn,Lt as En,M as Dn,Mt as On,Nt as kn,Ot as An,Qt as jn,Rt as Mn,St as Nn,Tt as Pn,U as Fn,Ut as In,V as Ln,Vt as Rn,Wt as zn,Xt as Bn,Yt as Vn,Zt as Hn,_t as Un,at as Wn,c as Gn,ct as Kn,dt as qn,en as Jn,et as Yn,f as Xn,g as Zn,gt as Qn,ht as $n,i as er,it as tr,jt as nr,k as rr,lt as ir,m as ar,mt as or,n as sr,ot as cr,p as lr,pt as ur,q as dr,r as fr,rt as pr,s as mr,t as hr,tt as gr,u as _r,ut as vr,vt as yr,wt as br,yt as xr,zt as Sr}from"./design-CrjIVLgK.js";import{n as Cr,t as wr}from"./length-DGH2VQiT.js";var Tr=16184298,Er=4868679;function Dr(e,t=5){let n=new Float32Array(e.length);for(let r=0;r+5<e.length;r+=6){let i=Ie(Array.from({length:6},(t,n)=>Math.round(e[r+n])).join(`,`));for(let a=0;a<6;a++)n[r+a]=e[r+a]+(i()-.5)*2*t}return n}function Or(e){let t=[];e.traverse(e=>{e instanceof We&&!e.userData.pencil&&t.push(e)});for(let e of t){let t=e.geometry.getAttribute(`position`);if(!t)continue;let n=new Lt;n.setAttribute(`position`,new K(Dr(t.array),3));let r=new We(n,e.material);r.position.copy(e.position),r.rotation.copy(e.rotation),r.scale.copy(e.scale),r.userData.pencil=!0,r.raycast=()=>{},e.parent?.add(r)}}var Y=He(),kr=50;function Ar(e,t){let n=an(e);if(n.length===0)return[];let r=n.flatMap(e=>[e.start,e.end]),i=Math.min(...r.map(e=>e.x)),a=Math.max(...r.map(e=>e.x)),o=Math.min(...r.map(e=>e.y)),s=Math.max(...r.map(e=>e.y)),c=n.filter(e=>!on(e.wall)),l=(e,t,n)=>c.filter(r=>Math.abs(r.inward.x-n.x)<1e-6&&Math.abs(r.inward.y-n.y)<1e-6&&Math.abs((e===`y`?r.start.y:r.start.x)-t)<kr),u={front:l(`y`,o,{x:0,y:1}).length===0,back:l(`y`,s,{x:0,y:-1}).length===0,left:l(`x`,i,{x:1,y:0}).length===0,right:l(`x`,a,{x:-1,y:0}).length===0};u.front&&(o-=t.openSpace),u.back&&(s+=t.openSpace),u.left&&(i-=t.openSpace),u.right&&(a+=t.openSpace);let d=[{axis:`y`,at:o,from:i,to:a,dir:{x:1,y:0},inward:{x:0,y:1}},{axis:`x`,at:a,from:o,to:s,dir:{x:0,y:1},inward:{x:-1,y:0}},{axis:`y`,at:s,from:a,to:i,dir:{x:-1,y:0},inward:{x:0,y:-1}},{axis:`x`,at:i,from:s,to:o,dir:{x:0,y:-1},inward:{x:1,y:0}}],f=Math.max(...n.map(e=>e.wall.height)),p=t.wallThickness,m=[];for(let e of d){let t=t=>e.axis===`y`?t.x:t.y,n=e.to>=e.from?1:-1,r=Math.abs(e.to-e.from),i=l(e.axis,e.at,e.inward).map(r=>[n*(t(r.start)-e.from),n*(t(r.end)-e.from)].sort((e,t)=>e-t)).sort((e,t)=>e[0]-t[0]),a=e.axis===`y`?{x:e.from,y:e.at}:{x:e.at,y:e.from},o=0,s=(t,n)=>{n-t>1&&m.push({kind:`wall`,shell:!0,start:a,dir:e.dir,inward:e.inward,s0:t,s1:n,t0:-p,t1:0,z0:0,z1:f})};for(let[e,t]of i)s(o,Math.min(e,r)),o=Math.max(o,t);s(o,r)}return m}var jr=1.25,Mr=65535,Nr=-65536,Pr=2**-24,Fr=Symbol(`SKIP_GENERATION`),Ir={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Fr]:!1};function Lr(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function Rr(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function zr(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function Br(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function Vr(e,t){return t[e+15]===Mr}function Hr(e,t){return t[e+6]}function Ur(e,t){return t[e+14]}function Wr(e){return e+8}function Gr(e,t){return e+t[e+6]*8}function Kr(e,t){return t[e+7]}function qr(e){return e}function Jr(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var Yr=8,Xr=8,Zr=new Int32Array(Yr),Qr=new Float32Array(48),$r=new Float32Array(48),ei=new Float32Array(6),ti=new Float32Array(6),ni=new Int32Array(Xr),ri=new Float32Array(48);function ii(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function ai(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function oi(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=Rr(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=Rr(e),o!==-1&&(s=si(n,r,i,o));else if(a===2){let a=Br(e),c=jr*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/Yr;if(i<Xr){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[ni[a-1]+2*e]>i;)ni[a]=ni[a-1],a--;ni[a]=r}for(let e=0;e<3;e++)ei[e]=1/0,ei[e+3]=-1/0,ti[e]=1/0,ti[e+3]=-1/0;for(let e=i-1;e>=0;e--)zr(ni[e],n,ti),ri.set(ti,e*6);for(let t=0;t<i-1;t++){zr(ni[t],n,ei);let r=n[ni[t+1]+2*e];if(n[ni[t]+2*e]===r)continue;let l=t+1,u=i-l,d=Br(ei)/a,f=ai(ri,l*6)/a,p=1+jr*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<Yr;e++){Zr[e]=0;for(let t=0;t<3;t++)Qr[e*6+t]=1/0,Qr[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=Yr&&(i=7),Zr[i]++,ii(t,n,Qr,i*6)}for(let e=0;e<6;e++)$r[42+e]=Qr[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)$r[t+e]=Math.min(Qr[t+e],$r[n+e]),$r[t+e+3]=Math.max(Qr[t+e+3],$r[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=Zr[n];if(d!==0)for(let e=0;e<3;e++)t===0?(ei[e]=Qr[u+e],ei[e+3]=Qr[u+e+3]):(ei[e]=Math.min(ei[e],Qr[u+e]),ei[e+3]=Math.max(ei[e+3],Qr[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=Br(ei)/a);let m=i-t;m!==0&&(p=ai($r,u+6)/a);let h=1+jr*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function si(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function ci(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var li=2**32,ui=new Float32Array(6),di=new Float32Array(6);function fi(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return Jr(t,n,r,ui,di),C(n,r,0),h.slice(0,y*32);function x(e){d&&d((e-a.offset)/a.count)}function S(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=Mr,x(t+n)}function C(e,n,r){let i=y++,a=i*8;g.set(ui,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){S(a,e,n);return}let f=oi(ui,di,t,e,n,u),h=f.axis===-1?-1:ci(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){S(a,e,n);return}f.axis=Math.max(0,Rr(ui)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;Jr(t,e,v,ui,di),C(e,v,r+1);let x=y-i;if(x>li)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=x;let w=n-v;Jr(t,h,w,ui,di),C(h,w,r+1)}}function pi(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>fi(e,o,n.offset,n.count,t,a))}var mi=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},X=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},hi,gi,_i=[],vi=new mi(()=>new Ht);function yi(e,t,n,r,i,a){hi=vi.getPrimitive(),gi=vi.getPrimitive(),_i.push(hi,gi),X.setBuffer(e._roots[t]);let o=bi(0,e.geometry,n,r,i,a);X.clearBuffer(),vi.releasePrimitive(hi),vi.releasePrimitive(gi),_i.pop(),_i.pop();let s=_i.length;return s>0&&(gi=_i[s-1],hi=_i[s-2]),o}function bi(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(Vr(u,c)){let t=Hr(e,l),n=Ur(u,c);return Lr(qr(e),s,hi),r(t,n,!1,o,a+e/8,hi)}{let u=Wr(e),d=Gr(e,l),f=u,p=d,m,h,g,_;if(i&&(g=hi,_=gi,Lr(qr(f),s,g),Lr(qr(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=hi,Lr(qr(f),s,g));let v=Vr(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&bi(f,t,n,r,i,a,o+1);if(b)return!0;_=gi,Lr(qr(p),s,_);let x=Vr(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&bi(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=X,r=e*2;for(;!Vr(r,t);)e=Wr(e),r=e*2;return Hr(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=X,r=e*2;for(;!Vr(r,t);)e=Gr(e,n),r=e*2;return Hr(e,n)+Ur(r,t)}}}var xi=new X.constructor,Si=new X.constructor,Ci=new mi(()=>new Ht),wi=new Ht,Ti=new Ht,Ei=new Ht,Di=new Ht,Oi=!1;function ki(e,t,n,r){if(Oi)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);Oi=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new W().copy(n).invert();for(let e=0,t=i.length;e<t;e++){xi.setBuffer(i[e]),c=0;let t=Ci.getPrimitive();Lr(qr(0),xi.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(Si.setBuffer(a[e]),o=Ai(0,0,n,l,r,s,c,0,0,t),Si.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(Ci.releasePrimitive(t),xi.clearBuffer(),s+=i[e].byteLength/32,o)break}return Oi=!1,o}function Ai(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=Si,f=xi):(d=xi,f=Si);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=Vr(y,h),S=Vr(b,v),C=!1;if(S&&x)C=u?i(Hr(t,_),Ur(t*2,v),Hr(e,m),Ur(e*2,h),c,o+t/8,s,a+e/8):i(Hr(e,m),Ur(e*2,h),Hr(t,_),Ur(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=Ci.getPrimitive();Lr(qr(t),g,l),l.applyMatrix4(n);let d=Wr(e),f=Gr(e,m);Lr(qr(d),p,wi),Lr(qr(f),p,Ti);let h=l.intersectsBox(wi),_=l.intersectsBox(Ti);C=h&&Ai(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&Ai(t,f,r,n,i,o,a,c,s+1,l,!u),Ci.releasePrimitive(l)}else{let d=Wr(t),f=Gr(t,_);Lr(qr(d),g,Ei),Lr(qr(f),g,Di);let h=l.intersectsBox(Ei),v=l.intersectsBox(Di);if(h&&v)C=Ai(e,d,n,r,i,a,o,s,c+1,l,u)||Ai(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=Ai(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=Ci.getPrimitive();t.copy(Ei).applyMatrix4(n);let l=Wr(e),f=Gr(e,m);Lr(qr(l),p,wi),Lr(qr(f),p,Ti);let h=t.intersectsBox(wi),g=t.intersectsBox(Ti);C=h&&Ai(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&Ai(d,f,r,n,i,o,a,c,s+1,t,!u),Ci.releasePrimitive(t)}}else if(v){if(x)C=Ai(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=Ci.getPrimitive();t.copy(Di).applyMatrix4(n);let l=Wr(e),d=Gr(e,m);Lr(qr(l),p,wi),Lr(qr(d),p,Ti);let h=t.intersectsBox(wi),g=t.intersectsBox(Ti);C=h&&Ai(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&Ai(f,d,r,n,i,o,a,c,s+1,t,!u),Ci.releasePrimitive(t)}}}return C}var ji=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!Vr(r,n);)e=Wr(e),r=e*2;return Hr(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!Vr(r,n);)e=Gr(e,t),r=e*2;return Hr(e,t)+Ur(r,n)};let i=(e,r,a)=>{let o=Vr(r*2,n);if(!e(a,o,r)&&!o){let n=Wr(r),o=Gr(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=Kr(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},Mi=`0.10.0`,Ni=new Ht,Pi=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=Mi);var Fi=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Ir,...e},pi(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,Pi,0);let[e,t,r,u,d,f]=Pi;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,Pi,0);let[e,t,a,o,s,c]=Pi,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*Pr,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*Pr,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*Pr}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;t=new Uint32Array(new e(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;Vr(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){ji.setBVH(this,t),ji.traverse(e),ji.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(Vr(n,i)){let e=Hr(t,r),o=Ur(n,i);this.writePrimitiveRangeBounds(e,o,Pi,0),a.set(Pi,t)}else{let e=Wr(t),n=Gr(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{Lr(0,new Float32Array(t),Ni),e.union(Ni)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=yi(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return ki(this,e,t,r)}};function Ii(){return typeof SharedArrayBuffer<`u`}function Li(e){return e.index?e.index.count:e.attributes.position.count}function Ri(e){return Li(e)/3}function zi(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function Bi(e,t){if(!e.index){let n=e.attributes.position.count,r=zi(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new K(r,1));for(let e=0;e<n;e++)r[e]=e}}function Vi(e,t,n){let r=Li(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function Hi(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Ui(e,t,n){let r=Vi(e,t,n),i=Hi(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=Li(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function Wi(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var Gi=class extends Fi{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!Ii())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Ir,...t},t[Fr]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=Wi(Ui(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else Bi(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ht))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Ui(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},Ki=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};Ki.prototype.setFromBox=(function(){let e=new q;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var qi=(function(){let e=new q,t=new q,n=new q;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),Ji=(function(){let e=new Et,t=new q,n=new q;return function(r,i,a,o){qi(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),Yi=(function(){let e=new q,t=new q,n=new st,r=new Ke;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),Xi=[`x`,`y`,`z`],Zi=1e-15,Qi=Zi*Zi;function $i(e){return Math.abs(e)<Zi}var ea=class extends xt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new q),this.satBounds=[,,,,].fill().map(()=>new Ki),this.points=[this.a,this.b,this.c],this.plane=new st,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Ke,this.needsUpdate=!0}intersectsSphere(e){return Yi(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<Zi?h<Zi||g<Zi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<Zi?g<Zi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<Zi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};ea.prototype.closestPointToSegment=(function(){let e=new q,t=new q,n=new Ke;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),Ji(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),ea.prototype.intersectsTriangle=(function(){let e=new ea,t=new Ki,n=new Ki,r=new q,i=new q,a=new q,o=new q,s=new Ke,c=new Ke,l=new q,u=new Et,d=new Et;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return $i(o)?$i(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):$i(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return $i(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<Qi&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if($i(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:$i(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<Qi&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);$i(g)&&(g=0),$i(_)&&(_=0),$i(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);$i(S)&&(S=0),$i(C)&&(C=0),$i(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let j=Xi[O],M=this.a[j],ee=this.b[j],N=this.c[j],P=t.a[j],te=t.b[j],F=t.c[j];if(m(this,M,ee,N,b,x,g,_,y,u,s)||m(t,P,te,F,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),ea.prototype.distanceToPoint=(function(){let e=new q;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),ea.prototype.distanceToTriangle=(function(){let e=new q,t=new q,n=[`a`,`b`,`c`],r=new Ke,i=new Ke;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),Ji(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var ta=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new q,this.max=new q,this.matrix=new W,this.invMatrix=new W,this.points=Array(8).fill().map(()=>new q),this.satAxes=[,,,].fill().map(()=>new q),this.satBounds=[,,,].fill().map(()=>new Ki),this.alignedSatBounds=[,,,].fill().map(()=>new Ki),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};ta.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),ta.prototype.intersectsBox=(function(){let e=new Ki;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),ta.prototype.intersectsTriangle=(function(){let e=new ea,t=[,,,],n=new Ki,r=new Ki,i=new q;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),ta.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),ta.prototype.distanceToPoint=(function(){let e=new q;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),ta.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new Ke),n=Array(12).fill().map(()=>new Ke),r=new q,i=new q;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];Ji(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();var na=new class extends mi{constructor(){super(()=>new ea)}},ra=new q,ia=new q;function aa(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(ra.copy(t).clamp(e.min,e.max),ra.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,ra);let r=t.distanceToSquared(ra);return r<s&&(ia.copy(ra),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(ia):n.point=ia.clone(),n.distance=l,n.faceIndex=c,n}var oa=!0,sa=new q,ca=new q,la=new q,ua=new Et,da=new Et,fa=new Et,pa=new q,ma=new q,ha=new q,ga=new q;function _a(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function va(e,t,n,r,i,a,o,s,c,l,u){sa.fromBufferAttribute(t,a),ca.fromBufferAttribute(t,o),la.fromBufferAttribute(t,s);let d=_a(e,sa,ca,la,ga,c,l,u);if(d){if(r){ua.fromBufferAttribute(r,a),da.fromBufferAttribute(r,o),fa.fromBufferAttribute(r,s),d.uv=new Et;let e=xt.getInterpolation(ga,sa,ca,la,ua,da,fa,d.uv);oa||(d.uv=e)}if(i){ua.fromBufferAttribute(i,a),da.fromBufferAttribute(i,o),fa.fromBufferAttribute(i,s),d.uv1=new Et;let e=xt.getInterpolation(ga,sa,ca,la,ua,da,fa,d.uv1);oa||(d.uv1=e)}if(n){pa.fromBufferAttribute(n,a),ma.fromBufferAttribute(n,o),ha.fromBufferAttribute(n,s),d.normal=new q;let t=xt.getInterpolation(ga,sa,ca,la,pa,ma,ha,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),oa||(d.normal=t)}let t={a,b:o,c:s,normal:new q,materialIndex:0};if(xt.getNormal(sa,ca,la,t.normal),d.face=t,d.faceIndex=a,oa){let e=new q;xt.getBarycoord(ga,sa,ca,la,e),d.barycoord=e}}return d}function ya(e){return e&&e.isMaterial?e.side:e}function ba(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=ya(t[v]),s=va(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=ya(t),s=va(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function xa(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function Sa(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)ba(c,t,n,e,a,o,s)}function Ca(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=ba(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function wa(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,xa(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Ta(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(Vr(l,s)){let t=Hr(e,o),n=Ur(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=Wr(e),i=Gr(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function Ea(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function Da(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)ba(c,t,n,l?l[e]:e,a,o,s)}function Oa(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=ba(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function ka(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),xa(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Aa(e,t,n,r,i,a,o){X.setBuffer(e._roots[t]),Ea(0,X.float32Array,r,a,o)&&ja(0,e,n,r,i,a,o),X.clearBuffer()}function ja(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(Vr(u,c))Sa(t,n,r,Hr(e,l),Ur(u,c),i,a,o);else{let c=Wr(e);Ea(c,s,r,a,o)&&ja(c,t,n,r,i,a,o);let u=Gr(e,l);Ea(u,s,r,a,o)&&ja(u,t,n,r,i,a,o)}}var Ma=[`x`,`y`,`z`];function Na(e,t,n,r,i,a){X.setBuffer(e._roots[t]);let o=null;return Ea(0,X.float32Array,r,i,a)&&(o=Pa(0,e,n,r,i,a)),X.clearBuffer(),o}function Pa(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=X,l=e*2;if(Vr(l,s))return Ca(t,n,r,Hr(e,c),Ur(l,s),i,a);{let s=Kr(e,c),l=Ma[s],u=r.direction[l]>=0,d,f;u?(d=Wr(e),f=Gr(e,c)):(d=Gr(e,c),f=Wr(e));let p=Ea(d,o,r,i,a)?Pa(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Ea(f,o,r,i,a)?Pa(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var Fa=new Ht,Ia=new ea,La=new ea,Ra=new W,za=new ta,Ba=new ta;function Va(e,t,n,r){X.setBuffer(e._roots[t]);let i=Ha(0,e,n,r);return X.clearBuffer(),i}function Ha(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=X,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),za.set(n.boundingBox.min,n.boundingBox.max,r),i=za),Vr(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=Hr(e,s),m=Ur(c,o);if(Ra.copy(r).invert(),n.boundsTree)return Lr(qr(e),a,Ba),Ba.matrix.copy(Ra),Ba.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Ba.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(xa(La,t,l,u),La.needsUpdate=!0,e.intersectsTriangle(La))return!0;return!1}});{let e=Ri(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){xa(Ia,t,l,u),Ia.a.applyMatrix4(Ra),Ia.b.applyMatrix4(Ra),Ia.c.applyMatrix4(Ra),Ia.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(xa(La,t,d,f),La.needsUpdate=!0,Ia.intersectsTriangle(La))return!0}}}else{let o=Wr(e),c=Gr(e,s);return Lr(qr(o),a,Fa),!!(i.intersectsBox(Fa)&&Ha(o,t,n,r,i)||(Lr(qr(c),a,Fa),i.intersectsBox(Fa)&&Ha(c,t,n,r,i)))}}var Ua=new W,Wa=new ta,Ga=new ta,Ka=new q,qa=new q,Ja=new q,Ya=new q;function Xa(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Wa.set(t.boundingBox.min,t.boundingBox.max,n),Wa.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=na.getPrimitive(),p=na.getPrimitive(),m=Ka,h=qa,g=null,_=null;i&&(g=Ja,_=Ya);let v=1/0,y=null,b=null;return Ua.copy(n).invert(),Ga.matrix.copy(Ua),e.shapecast({boundsTraverseOrder:e=>Wa.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(Ga.min.copy(e.min),Ga.max.copy(e.max),Ga.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>Ga.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){xa(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){xa(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=Ri(t);for(let t=0,o=i;t<o;t++){xa(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){xa(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),na.releasePrimitive(f),na.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(Ua),h.applyMatrix4(Ua),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Za(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(Vr(u,s)){let t=Hr(n,o),a=Ur(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=Wr(n),r=Gr(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function Qa(e,t,n,r,i,a,o){X.setBuffer(e._roots[t]),Ea(0,X.float32Array,r,a,o)&&$a(0,e,n,r,i,a,o),X.clearBuffer()}function $a(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(Vr(u,c))Da(t,n,r,Hr(e,l),Ur(u,c),i,a,o);else{let c=Wr(e);Ea(c,s,r,a,o)&&$a(c,t,n,r,i,a,o);let u=Gr(e,l);Ea(u,s,r,a,o)&&$a(u,t,n,r,i,a,o)}}var eo=[`x`,`y`,`z`];function to(e,t,n,r,i,a){X.setBuffer(e._roots[t]);let o=null;return Ea(0,X.float32Array,r,i,a)&&(o=no(0,e,n,r,i,a)),X.clearBuffer(),o}function no(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=X,l=e*2;if(Vr(l,s))return Oa(t,n,r,Hr(e,c),Ur(l,s),i,a);{let s=Kr(e,c),l=eo[s],u=r.direction[l]>=0,d,f;u?(d=Wr(e),f=Gr(e,c)):(d=Gr(e,c),f=Wr(e));let p=Ea(d,o,r,i,a)?no(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Ea(f,o,r,i,a)?no(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var ro=new Ht,io=new ea,ao=new ea,oo=new W,so=new ta,co=new ta;function lo(e,t,n,r){X.setBuffer(e._roots[t]);let i=uo(0,e,n,r);return X.clearBuffer(),i}function uo(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=X,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),so.set(n.boundingBox.min,n.boundingBox.max,r),i=so),Vr(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=Hr(e,s),m=Ur(c,o);if(oo.copy(r).invert(),n.boundsTree)return Lr(qr(e),a,co),co.matrix.copy(oo),co.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>co.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(xa(ao,3*t.resolveTriangleIndex(n),l,u),ao.needsUpdate=!0,e.intersectsTriangle(ao))return!0;return!1}});{let e=Ri(n);for(let n=p,r=m+p;n<r;n++){xa(io,3*t.resolveTriangleIndex(n),l,u),io.a.applyMatrix4(oo),io.b.applyMatrix4(oo),io.c.applyMatrix4(oo),io.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(xa(ao,t,d,f),ao.needsUpdate=!0,io.intersectsTriangle(ao))return!0}}}else{let o=Wr(e),c=Gr(e,s);return Lr(qr(o),a,ro),!!(i.intersectsBox(ro)&&uo(o,t,n,r,i)||(Lr(qr(c),a,ro),i.intersectsBox(ro)&&uo(c,t,n,r,i)))}}var fo=new W,po=new ta,mo=new ta,ho=new q,go=new q,_o=new q,vo=new q;function yo(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),po.set(t.boundingBox.min,t.boundingBox.max,n),po.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=na.getPrimitive(),p=na.getPrimitive(),m=ho,h=go,g=null,_=null;i&&(g=_o,_=vo);let v=1/0,y=null,b=null;return fo.copy(n).invert(),mo.matrix.copy(fo),e.shapecast({boundsTraverseOrder:e=>po.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(mo.min.copy(e.min),mo.max.copy(e.max),mo.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>mo.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);xa(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);xa(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=Ri(t);for(let t=0,s=o;t<s;t++){xa(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);xa(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),na.releasePrimitive(f),na.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(fo),h.applyMatrix4(fo),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function bo(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var xo=new ta,So=new ut,Co=new q,wo=new W,To=new q,Eo=[`getX`,`getY`,`getZ`],Do=class e extends Gi{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[Fr]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new K(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;Vr(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[Eo[e]](c),i=a[Eo[e]](l),o=a[Eo[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*Pr}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;wo.copy(e.matrixWorld).invert(),So.copy(t.ray).applyMatrix4(wo),To.setFromMatrixScale(e.matrixWorld),Co.copy(So.direction).multiply(To);let i=Co.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(So,r,a,o);i=bo(i,e,t),i&&n.push(i)}else{let i=this.raycast(So,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=bo(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?Za:Ta)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?Qa:Aa;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?to:Na;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?lo:Va;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=na.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?ka:wa});return na.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=na.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=na.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);xa(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(xa(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return xo.set(e.min,e.max,t),xo.needsUpdate=!0,this.shapecast({intersectsBounds:e=>xo.intersectsBox(e),intersectsTriangle:e=>xo.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?yo:Xa)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return aa(this,e,t,n,r)}};function Oo(e){switch(e){case 1:return`R`;case 2:return`RG`;case 3:return`RGBA`;case 4:return`RGBA`}throw Error()}function ko(e){switch(e){case 1:return rt;case 2:return Xe;case 3:return Ze;case 4:return Ze}}function Ao(e){switch(e){case 1:return Ue;case 2:return dt;case 3:return Vt;case 4:return Vt}}var jo=class extends zt{constructor(){super(),this.minFilter=U,this.magFilter=U,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,n=e.itemSize,r=e.count;if(t!==null){if(n*r%t!==0)throw Error(`VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.`);e.itemSize=t,e.count=r*n/t}let i=e.itemSize,a=e.count,o=e.normalized,s=e.array.constructor,c=s.BYTES_PER_ELEMENT,l=this._forcedType,u=i;if(l===null)switch(s){case Float32Array:l=tn;break;case Uint8Array:case Uint16Array:case Uint32Array:l=Bt;break;case Int8Array:case Int16Array:case Int32Array:l=Qt}let d,f,p,m,h=Oo(i);switch(l){case tn:p=1,f=ko(i),o&&c===1?(m=s,h+=`8`,s===Uint8Array?d=wt:(d=Wt,h+=`_SNORM`)):(m=Float32Array,h+=`32F`,d=tn);break;case Qt:h+=c*8+`I`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=Ao(i),c===1?(m=Int8Array,d=Wt):c===2?(m=Int16Array,d=Rt):(m=Int32Array,d=Qt);break;case Bt:h+=c*8+`UI`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=Ao(i),c===1?(m=Uint8Array,d=wt):c===2?(m=Uint16Array,d=Pt):(m=Uint32Array,d=Bt)}u===3&&(f===1023||f===1033)&&(u=4);let g=Math.ceil(Math.sqrt(a))||1,_=u*g*g,v=new m(_),y=e.normalized;e.normalized=!1;for(let t=0;t<a;t++){let n=u*t;v[n]=e.getX(t)/p,i>=2&&(v[n+1]=e.getY(t)/p),i>=3&&(v[n+2]=e.getZ(t)/p,u===4&&(v[n+3]=1)),i>=4&&(v[n+3]=e.getW(t)/p)}e.normalized=y,this.internalFormat=h,this.format=f,this.type=d,this.image.width=g,this.image.height=g,this.image.data=v,this.needsUpdate=!0,this.dispose(),e.itemSize=n,e.count=r}},Mo=class extends jo{constructor(){super(),this._forcedType=Bt}},No=class extends jo{constructor(){super(),this._forcedType=tn}},Po=class{constructor(){this.index=new Mo,this.position=new No,this.bvhBounds=new zt,this.bvhContents=new zt,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(Io(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let n=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length){if(t.index)this._cachedIndexAttr=t.index.clone();else{let e=zi(Li(t));this._cachedIndexAttr=new K(e,1,!1)}}Fo(t,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:n,bvhContents:r}=this;e&&e.dispose(),t&&t.dispose(),n&&n.dispose(),r&&r.dispose()}};function Fo(e,t,n){let r=n.array,i=e.index?e.index.array:null;for(let e=0,n=t.length;e<n;e++){let n=3*e,a=3*t[e];for(let e=0;e<3;e++)r[n+e]=i?i[a+e]:a+e}}function Io(e,t,n){let r=e._roots;if(r.length!==1)throw Error(`MeshBVHUniformStruct: Multi-root BVHs not supported.`);let i=r[0],a=new Uint16Array(i),o=new Uint32Array(i),s=new Float32Array(i),c=i.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),u=new Float32Array(4*l*l),d=Math.ceil(Math.sqrt(c)),f=new Uint32Array(2*d*d);for(let e=0;e<c;e++){let t=e*32/4,n=t*2,r=qr(t);for(let t=0;t<3;t++)u[8*e+0+t]=s[r+0+t],u[8*e+4+t]=s[r+3+t];if(Vr(n,a)){let r=Ur(n,a),i=Hr(t,o),s=Nr|r;f[e*2+0]=s,f[e*2+1]=i}else{let n=o[t+6],r=Kr(t,o);f[e*2+0]=r,f[e*2+1]=n}}t.image.data=u,t.image.width=l,t.image.height=l,t.format=Ze,t.type=tn,t.internalFormat=`RGBA32F`,t.minFilter=U,t.magFilter=U,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),n.image.data=f,n.image.width=d,n.image.height=d,n.format=dt,n.type=Bt,n.internalFormat=`RG32UI`,n.minFilter=U,n.magFilter=U,n.generateMipmaps=!1,n.needsUpdate=!0,n.dispose()}var Lo=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`,Ro=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`,zo=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;function Bo(e,t,n=0){if(e.isInterleavedBufferAttribute){let r=e.itemSize;for(let i=0,a=e.count;i<a;i++){let a=i+n;t.setX(a,e.getX(i)),r>=2&&t.setY(a,e.getY(i)),r>=3&&t.setZ(a,e.getZ(i)),r>=4&&t.setW(a,e.getW(i))}}else{let r=t.array,i=r.constructor,a=r.BYTES_PER_ELEMENT*e.itemSize*n;new i(r.buffer,a,e.array.length).set(e.array)}}function Vo(e,t=null){let n=e.array.constructor,r=e.normalized,i=e.itemSize,a=t===null?e.count:t;return new K(new n(i*a),i,r)}function Ho(e,t){if(!e&&!t)return!0;if(!!e!=!!t)return!1;let n=e.count===t.count,r=e.normalized===t.normalized,i=e.array.constructor===t.array.constructor,a=e.itemSize===t.itemSize;return!(!n||!r||!i||!a)}function Uo(e){let t=e[0].index!==null,n=new Set(Object.keys(e[0].attributes));if(!e[0].getAttribute(`position`))throw Error(`StaticGeometryGenerator: position attribute is required.`);for(let r=0;r<e.length;++r){let i=e[r],a=0;if(t!==(i.index!==null))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`);for(let e in i.attributes){if(!n.has(e))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`);a++}if(a!==n.size)throw Error(`StaticGeometryGenerator: All geometries must have the same number of attributes.`)}}function Wo(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getIndex().count;return t}function Go(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getAttribute(`position`).count;return t}function Ko(e,t,n){e.index&&e.index.count!==t&&e.setIndex(null);let r=e.attributes;for(let t in r)r[t].count!==n&&e.deleteAttribute(t)}function qo(e,t={},n=new Lt){let{useGroups:r=!1,forceUpdate:i=!1,skipAssigningAttributes:a=[],overwriteIndex:o=!0}=t;Uo(e);let s=e[0].index!==null,c=s?Wo(e):-1,l=Go(e);if(Ko(n,c,l),r){let t=0;for(let r=0,i=e.length;r<i;r++){let i=e[r],a;a=s?i.getIndex().count:i.getAttribute(`position`).count,n.addGroup(t,a,r),t+=a}}if(s){let t=!1;if(n.index||(n.setIndex(new K(new Uint32Array(c),1,!1)),t=!0),t||o){let r=0,o=0,s=n.getIndex();for(let n=0,c=e.length;n<c;n++){let c=e[n],l=c.getIndex();if(i||t||!a[n])for(let e=0;e<l.count;++e)s.setX(r+e,l.getX(e)+o);r+=l.count,o+=c.getAttribute(`position`).count}}}let u=Object.keys(e[0].attributes);for(let t=0,r=u.length;t<r;t++){let r=!1,o=u[t];if(!n.getAttribute(o)){let t=e[0].getAttribute(o);n.setAttribute(o,Vo(t,l)),r=!0}let s=0,c=n.getAttribute(o);for(let t=0,n=e.length;t<n;t++){let n=e[t],l=!i&&!r&&a[t],u=n.getAttribute(o);if(!l){if(o===`color`&&c.itemSize!==u.itemSize)for(let e=s,t=u.count;e<t;e++)u.setXYZW(e,c.getX(e),c.getY(e),c.getZ(e),1);else Bo(u,c,s)}s+=u.count}}}function Jo(e,t,n){let r=e.index,i=e.attributes.position.count,a=r?r.count:i,o=e.groups;o.length===0&&(o=[{count:a,start:0,materialIndex:0}]);let s=e.getAttribute(`materialIndex`);if(!s||s.count!==i){let t;t=n.length<=255?new Uint8Array(i):new Uint16Array(i),s=new K(t,1,!1),e.deleteAttribute(`materialIndex`),e.setAttribute(`materialIndex`,s)}let c=s.array;for(let e=0;e<o.length;e++){let i=o[e],s=i.start,l=i.count,u=Math.min(l,a-s),d=Array.isArray(t)?t[i.materialIndex]:t,f=n.indexOf(d);for(let e=0;e<u;e++){let t=s+e;r&&(t=r.getX(t)),c[t]=f}}}function Yo(e,t){if(!e.index){let t=e.attributes.position.count,n=Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(n)}if(!e.attributes.normal&&t&&t.includes(`normal`)&&e.computeVertexNormals(),!e.attributes.uv&&t&&t.includes(`uv`)){let t=e.attributes.position.count;e.setAttribute(`uv`,new K(new Float32Array(t*2),2,!1))}if(!e.attributes.uv2&&t&&t.includes(`uv2`)){let t=e.attributes.position.count;e.setAttribute(`uv2`,new K(new Float32Array(t*2),2,!1))}if(!e.attributes.tangent&&t&&t.includes(`tangent`)){if(e.attributes.uv&&e.attributes.normal)e.computeTangents();else{let t=e.attributes.position.count;e.setAttribute(`tangent`,new K(new Float32Array(t*4),4,!1))}}if(!e.attributes.color&&t&&t.includes(`color`)){let t=e.attributes.position.count,n=new Float32Array(t*4);n.fill(1),e.setAttribute(`color`,new K(n,4))}}function Xo(e){let t=0;if(e.byteLength!==0){let n=new Uint8Array(e);for(let r=0;r<e.byteLength;r++){let e=n[r];t=(t<<5)-t+e,t|=0}}return t}function Zo(e){let t=e.uuid,n=Object.values(e.attributes);e.index&&(n.push(e.index),t+=`index|${e.index.version}`);let r=Object.keys(n).sort();for(let e of r){let r=n[e];t+=`${e}_${r.version}|`}return t}function Qo(e){let t=e.skeleton;return t?(t.boneTexture||t.computeBoneTexture(),`${Xo(t.boneTexture.image.data.buffer)}_${t.boneTexture.uuid}`):null}var $o=class{constructor(e=null){this.matrixWorld=new W,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=Zo(t),this.primitiveCount=n,this.skeletonHash=Qo(e)}didChange(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===Zo(t)&&this.skeletonHash===Qo(e)&&this.primitiveCount===n)}},es=new q,ts=new q,ns=new q,rs=new mt,is=new q,as=new q,os=new mt,ss=new mt,cs=new W,ls=new W;function us(e,t,n){let r=e.skeleton,i=e.geometry,a=r.bones,o=r.boneInverses;os.fromBufferAttribute(i.attributes.skinIndex,t),ss.fromBufferAttribute(i.attributes.skinWeight,t),cs.elements.fill(0);for(let e=0;e<4;e++){let t=ss.getComponent(e);if(t!==0){let n=os.getComponent(e);ls.multiplyMatrices(a[n].matrixWorld,o[n]),fs(cs,ls,t)}}return cs.multiply(e.bindMatrix).premultiply(e.bindMatrixInverse),n.transformDirection(cs),n}function ds(e,t,n,r,i){is.set(0,0,0);for(let a=0,o=e.length;a<o;a++){let o=t[a],s=e[a];o!==0&&(as.fromBufferAttribute(s,r),n?is.addScaledVector(as,o):is.addScaledVector(as.sub(i),o))}i.add(is)}function fs(e,t,n){let r=e.elements,i=t.elements;for(let e=0,t=i.length;e<t;e++)r[e]+=i[e]*n}function ps(e){let{index:t,attributes:n}=e;if(t)for(let e=0,n=t.count;e<n;e+=3){let n=t.getX(e),r=t.getX(e+2);t.setX(e,r),t.setX(e+2,n)}else for(let e in n){let t=n[e],r=t.itemSize;for(let e=0,n=t.count;e<n;e+=3)for(let n=0;n<r;n++){let r=t.getComponent(e,n),i=t.getComponent(e+2,n);t.setComponent(e,n,i),t.setComponent(e+2,n,r)}}return e}function ms(e,t={},n=new Lt){t={applyWorldTransforms:!0,attributes:[],...t};let r=e.geometry,i=t.applyWorldTransforms,a=t.attributes.includes(`normal`),o=t.attributes.includes(`tangent`),s=r.attributes,c=n.attributes;for(let e in n.attributes)t.attributes.includes(e)&&e in r.attributes||n.deleteAttribute(e);!n.index&&r.index&&(n.index=r.index.clone()),c.position||n.setAttribute(`position`,Vo(s.position)),a&&!c.normal&&s.normal&&n.setAttribute(`normal`,Vo(s.normal)),o&&!c.tangent&&s.tangent&&n.setAttribute(`tangent`,Vo(s.tangent)),Ho(r.index,n.index),Ho(s.position,c.position),a&&Ho(s.normal,c.normal),o&&Ho(s.tangent,c.tangent);let l=s.position,u=a?s.normal:null,d=o?s.tangent:null,f=r.morphAttributes.position,p=r.morphAttributes.normal,m=r.morphAttributes.tangent,h=r.morphTargetsRelative,g=e.morphTargetInfluences,_=new nt;_.getNormalMatrix(e.matrixWorld),r.index&&n.index.array.set(r.index.array);for(let t=0,n=s.position.count;t<n;t++)es.fromBufferAttribute(l,t),u&&ts.fromBufferAttribute(u,t),d&&(rs.fromBufferAttribute(d,t),ns.fromBufferAttribute(d,t)),g&&(f&&ds(f,g,h,t,es),p&&ds(p,g,h,t,ts),m&&ds(m,g,h,t,ns)),e.isSkinnedMesh&&(e.applyBoneTransform(t,es),u&&us(e,t,ts),d&&us(e,t,ns)),i&&es.applyMatrix4(e.matrixWorld),c.position.setXYZ(t,es.x,es.y,es.z),u&&(i&&ts.applyNormalMatrix(_),c.normal.setXYZ(t,ts.x,ts.y,ts.z)),d&&(i&&ns.transformDirection(e.matrixWorld),c.tangent.setXYZW(t,ns.x,ns.y,ns.z,rs.w));for(let e in t.attributes){let r=t.attributes[e];r!==`position`&&r!==`tangent`&&r!==`normal`&&r in s&&(c[r]||n.setAttribute(r,Vo(s[r])),Ho(s[r],c[r]),Bo(s[r],c[r]))}return e.matrixWorld.determinant()<0&&ps(n),n}var hs=class extends Lt{constructor(){super(),this.version=0,this.hash=null,this._diff=new $o}isCompatible(e,t){let n=e.geometry;for(let e=0;e<t.length;e++){let r=t[e],i=n.attributes[r],a=this.attributes[r];if(i&&!Ho(i,a))return!1}return!0}updateFrom(e,t){let n=this._diff;return n.didChange(e)?(ms(e,t,this),n.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};function gs(e,t){for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(e=>{e.isMesh&&t(e)})}function _s(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];Array.isArray(r.material)?t.push(...r.material):t.push(r.material)}return t}function vs(e,t,n){if(e.length===0){t.setIndex(null);let e=t.attributes;for(let n in e)t.deleteAttribute(n);for(let e in n.attributes)t.setAttribute(n.attributes[e],new K(new Float32Array,4,!1))}else qo(e,n,t);for(let e in t.attributes)t.attributes[e].needsUpdate=!0}var ys=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=[`position`,`normal`,`color`,`tangent`,`uv`,`uv2`],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new Qe,t=new Lt;t.setAttribute(`position`,new K(new Float32Array(9),3)),this._dummyMesh=new G(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return gs(this.objects,t=>{e.push(t)}),e.sort((e,t)=>e.uuid>t.uuid?1:e.uuid<t.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),n=new Set(e.keys()),r={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.uuid;n.delete(o);let s=e.get(o);s&&s.isCompatible(a,this.attributes)||(s&&s.dispose(),s=new hs,e.set(o,s)),s.updateFrom(a,r)&&this.generateMissingAttributes&&Yo(s,this.attributes)}n.forEach(t=>{e.delete(t)})}setObjects(e){this.objects=Array.isArray(e)?[...e]:[e]}generate(e=new Lt){let{useGroups:t,overwriteIndex:n,_intermediateGeometry:r,_geometryMergeSets:i}=this,a=this._getMeshes(),o=[],s=[],c=i.get(e)||[];this._updateIntermediateGeometries();let l=!1;a.length!==c.length&&(l=!0);for(let e=0,t=a.length;e<t;e++){let t=a[e],n=r.get(t.uuid);s.push(n);let i=c[e];!i||i.uuid!==n.uuid?(o.push(!1),l=!0):i.version===n.version?o.push(!0):o.push(!1)}vs(s,e,{useGroups:t,forceUpdate:l,skipAssigningAttributes:o,overwriteIndex:n}),l&&e.dispose(),i.set(e,s.map(e=>({version:e.version,uuid:e.uuid})));let u=0;return l?u=2:o.includes(!1)&&(u=1),{changeType:u,materials:_s(a),geometry:e}}};function bs(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return Array.from(t)}function xs(e){let t=[],n=new Set;for(let r=0,i=e.length;r<i;r++)e[r].traverse(e=>{e.visible&&(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight)&&(t.push(e),e.iesMap&&n.add(e.iesMap))});return{lights:t,iesTextures:Array.from(n).sort((e,t)=>e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0)}}var Ss=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=[`position`,`normal`,`tangent`,`color`,`uv`,`uv2`],this.generateBVH=!0,this.bvh=null,this.geometry=new Lt,this.staticGeometryGenerator=new ys(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw Error(`PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.`);if(this.bvh instanceof Promise)return this._pendingGenerate||=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:n,attributes:r}=this,i=t.objects;t.attributes=r,i.forEach(e=>{e.traverse(e=>{e.isSkinnedMesh&&e.skeleton&&e.skeleton.update()})});let a=t.generate(n),o=a.materials,s=a.changeType!==0||this._materialUuids===null||this._materialUuids.length!==o.length;if(!s){for(let e=0,t=o.length;e<t;e++)if(o[e].uuid!==this._materialUuids[e]){s=!0;break}}let c=bs(o),{lights:l,iesTextures:u}=xs(i);if(s&&(Jo(n,o,o),this._materialUuids=o.map(e=>e.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw Error(`PathTracingSceneGenerator: BVH is already building asynchronously.`);if(a.changeType===2){let t={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this.bvh=this._buildAsync?this._bvhWorker.generate(n,t):new Do(n,t)}else a.changeType===1&&this.bvh.refit()}return{bvhChanged:a.changeType!==0,bvh:this.bvh,needsMaterialIndexUpdate:s,lights:l,iesTextures:u,geometry:n,materials:o,textures:c,objects:i}}},Cs=new ct(-1,1,1,-1,0,1),ws=new class extends Lt{constructor(){super(),this.setAttribute(`position`,new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Xt([0,2,0,0,2,0],2))}},Ts=class{constructor(e){this._mesh=new G(ws,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Cs)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Es=class extends Ut{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:`recompilation`})}constructor(e){super(e);for(let e in this.uniforms)Object.defineProperty(this,e,{get(){return this.uniforms[e].value},set(t){this.uniforms[e].value=t}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}},Ds=class extends Es{constructor(e){super({blending:0,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				uniform float opacity;

				uniform sampler2D target1;
				uniform sampler2D target2;

				varying vec2 vUv;

				void main() {

					vec4 color1 = texture2D( target1, vUv );
					vec4 color2 = texture2D( target2, vUv );

					float invOpacity = 1.0 - opacity;
					float totalAlpha = color1.a * invOpacity + color2.a * opacity;

					if ( color1.a != 0.0 || color2.a != 0.0 ) {

						gl_FragColor.rgb = color1.rgb * ( invOpacity * color1.a / totalAlpha ) + color2.rgb * ( opacity * color2.a / totalAlpha );
						gl_FragColor.a = totalAlpha;

					} else {

						gl_FragColor = vec4( 0.0 );

					}

				}`}),this.setValues(e)}};function Os(e=1){let t=`uint`;return e>1&&(t=`uvec`+e),`
		${t} sobolReverseBits( ${t} x ) {

			x = ( ( ( x & 0xaaaaaaaau ) >> 1 ) | ( ( x & 0x55555555u ) << 1 ) );
			x = ( ( ( x & 0xccccccccu ) >> 2 ) | ( ( x & 0x33333333u ) << 2 ) );
			x = ( ( ( x & 0xf0f0f0f0u ) >> 4 ) | ( ( x & 0x0f0f0f0fu ) << 4 ) );
			x = ( ( ( x & 0xff00ff00u ) >> 8 ) | ( ( x & 0x00ff00ffu ) << 8 ) );
			return ( ( x >> 16 ) | ( x << 16 ) );

		}

		${t} sobolHashCombine( uint seed, ${t} v ) {

			return seed ^ ( v + ${t}( ( seed << 6 ) + ( seed >> 2 ) ) );

		}

		${t} sobolLaineKarrasPermutation( ${t} x, ${t} seed ) {

			x += seed;
			x ^= x * 0x6c50b47cu;
			x ^= x * 0xb82f1e52u;
			x ^= x * 0xc7afe638u;
			x ^= x * 0x8d22f6e6u;
			return x;

		}

		${t} nestedUniformScrambleBase2( ${t} x, ${t} seed ) {

			x = sobolLaineKarrasPermutation( x, seed );
			x = sobolReverseBits( x );
			return x;

		}
	`}function ks(e=1){let t=`uint`,n=`float`,r=``,i=`.r`,a=`1u`;return e>1&&(t=`uvec`+e,n=`vec`+e,r=e+``,e===2?(i=`.rg`,a=`uvec2( 1u, 2u )`):e===3?(i=`.rgb`,a=`uvec3( 1u, 2u, 3u )`):(i=``,a=`uvec4( 1u, 2u, 3u, 4u )`)),`

		${n} sobol${r}( int effect ) {

			uint seed = sobolGetSeed( sobolBounceIndex, uint( effect ) );
			uint index = sobolPathIndex;

			uint shuffle_seed = sobolHashCombine( seed, 0u );
			uint shuffled_index = nestedUniformScrambleBase2( sobolReverseBits( index ), shuffle_seed );
			${n} sobol_pt = sobolGetTexturePoint( shuffled_index )${i};
			${t} result = ${t}( sobol_pt * 16777216.0 );

			${t} seed2 = sobolHashCombine( seed, ${a} );
			result = nestedUniformScrambleBase2( result, seed2 );

			return SOBOL_FACTOR * ${n}( result >> 8 );

		}
	`}var As=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${Os(1)}
	${Os(2)}
	${Os(3)}
	${Os(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,js=`

	const uint SOBOL_DIRECTIONS_1[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0xa0000000u, 0xf0000000u,
		0x88000000u, 0xcc000000u, 0xaa000000u, 0xff000000u,
		0x80800000u, 0xc0c00000u, 0xa0a00000u, 0xf0f00000u,
		0x88880000u, 0xcccc0000u, 0xaaaa0000u, 0xffff0000u,
		0x80008000u, 0xc000c000u, 0xa000a000u, 0xf000f000u,
		0x88008800u, 0xcc00cc00u, 0xaa00aa00u, 0xff00ff00u,
		0x80808080u, 0xc0c0c0c0u, 0xa0a0a0a0u, 0xf0f0f0f0u,
		0x88888888u, 0xccccccccu, 0xaaaaaaaau, 0xffffffffu
	);

	const uint SOBOL_DIRECTIONS_2[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x60000000u, 0x90000000u,
		0xe8000000u, 0x5c000000u, 0x8e000000u, 0xc5000000u,
		0x68800000u, 0x9cc00000u, 0xee600000u, 0x55900000u,
		0x80680000u, 0xc09c0000u, 0x60ee0000u, 0x90550000u,
		0xe8808000u, 0x5cc0c000u, 0x8e606000u, 0xc5909000u,
		0x6868e800u, 0x9c9c5c00u, 0xeeee8e00u, 0x5555c500u,
		0x8000e880u, 0xc0005cc0u, 0x60008e60u, 0x9000c590u,
		0xe8006868u, 0x5c009c9cu, 0x8e00eeeeu, 0xc5005555u
	);

	const uint SOBOL_DIRECTIONS_3[ 32 ] = uint[ 32 ](
		0x80000000u, 0xc0000000u, 0x20000000u, 0x50000000u,
		0xf8000000u, 0x74000000u, 0xa2000000u, 0x93000000u,
		0xd8800000u, 0x25400000u, 0x59e00000u, 0xe6d00000u,
		0x78080000u, 0xb40c0000u, 0x82020000u, 0xc3050000u,
		0x208f8000u, 0x51474000u, 0xfbea2000u, 0x75d93000u,
		0xa0858800u, 0x914e5400u, 0xdbe79e00u, 0x25db6d00u,
		0x58800080u, 0xe54000c0u, 0x79e00020u, 0xb6d00050u,
		0x800800f8u, 0xc00c0074u, 0x200200a2u, 0x50050093u
	);

	const uint SOBOL_DIRECTIONS_4[ 32 ] = uint[ 32 ](
		0x80000000u, 0x40000000u, 0x20000000u, 0xb0000000u,
		0xf8000000u, 0xdc000000u, 0x7a000000u, 0x9d000000u,
		0x5a800000u, 0x2fc00000u, 0xa1600000u, 0xf0b00000u,
		0xda880000u, 0x6fc40000u, 0x81620000u, 0x40bb0000u,
		0x22878000u, 0xb3c9c000u, 0xfb65a000u, 0xddb2d000u,
		0x78022800u, 0x9c0b3c00u, 0x5a0fb600u, 0x2d0ddb00u,
		0xa2878080u, 0xf3c9c040u, 0xdb65a020u, 0x6db2d0b0u,
		0x800228f8u, 0x400b3cdcu, 0x200fb67au, 0xb00ddb9du
	);

	uint getMaskedSobol( uint index, uint directions[ 32 ] ) {

		uint X = 0u;
		for ( int bit = 0; bit < 32; bit ++ ) {

			uint mask = ( index >> bit ) & 1u;
			X ^= mask * directions[ bit ];

		}
		return X;

	}

	vec4 generateSobolPoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			return vec4( 0.0 );

		}

		// NOTE: this sobol "direction" is also available but we can't write out 5 components
		// uint x = index & 0x00ffffffu;
		uint x = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_1 ) ) & 0x00ffffffu;
		uint y = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_2 ) ) & 0x00ffffffu;
		uint z = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_3 ) ) & 0x00ffffffu;
		uint w = sobolReverseBits( getMaskedSobol( index, SOBOL_DIRECTIONS_4 ) ) & 0x00ffffffu;

		return vec4( x, y, z, w ) * SOBOL_FACTOR;

	}

`,Ms=`

	// Seeds
	uniform sampler2D sobolTexture;
	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;

	uint sobolGetSeed( uint bounce, uint effect ) {

		return sobolHash(
			sobolHashCombine(
				sobolHashCombine(
					sobolHash( bounce ),
					sobolPixelIndex
				),
				effect
			)
		);

	}

	vec4 sobolGetTexturePoint( uint index ) {

		if ( index >= SOBOL_MAX_POINTS ) {

			index = index % SOBOL_MAX_POINTS;

		}

		uvec2 dim = uvec2( textureSize( sobolTexture, 0 ).xy );
		uint y = index / dim.x;
		uint x = index - y * dim.x;
		vec2 uv = vec2( x, y ) / vec2( dim );
		return texture( sobolTexture, uv );

	}

	${ks(1)}
	${ks(2)}
	${ks(3)}
	${ks(4)}

`,Ns=class extends Es{constructor(){super({blending:0,uniforms:{resolution:{value:new Et}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${As}
				${js}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Ps=class{generate(e,t=256){let n=new nn(t,t,{type:tn,format:Ze,minFilter:U,magFilter:U,generateMipmaps:!1}),r=e.getRenderTarget();e.setRenderTarget(n);let i=new Ts(new Ns);return i.material.resolution.set(t,t),i.render(e),e.setRenderTarget(r),i.dispose(),n}},Fs=class extends Ye{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}},Is=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Fs?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function Ls(e){let t=new Uint16Array(e.length);for(let n=0,r=e.length;n<r;++n)t[n]=Nt.toHalfFloat(e[n]);return t}function Rs(e,t,n=0,r=e.length){let i=n,a=n+r-1;for(;i<a;){let n=i+a>>1;e[n]<t?i=n+1:a=n}return i-n}function zs(e,t,n){return .2126*e+.7152*t+.0722*n}function Bs(e,t=at){let n=e.clone();n.source=new Yt({...n.image});let{width:r,height:i,data:a}=n.image,o=a;if(n.type!==t){o=t===1016?new Uint16Array(a.length):new Float32Array(a.length);let e;e=a instanceof Int8Array||a instanceof Int16Array||a instanceof Int32Array?2**(8*a.BYTES_PER_ELEMENT-1)-1:2**(8*a.BYTES_PER_ELEMENT)-1;for(let r=0,i=a.length;r<i;r++){let i=a[r];n.type===1016&&(i=Nt.fromHalfFloat(a[r])),n.type!==1015&&n.type!==1016&&(i/=e),t===1016&&(o[r]=Nt.toHalfFloat(i))}n.image.data=o,n.type=t}if(n.flipY){let e=o;o=o.slice();for(let t=0;t<i;t++)for(let n=0;n<r;n++){let a=i-t-1,s=4*(t*r+n),c=4*(a*r+n);o[c+0]=e[s+0],o[c+1]=e[s+1],o[c+2]=e[s+2],o[c+3]=e[s+3]}n.flipY=!1,n.image.data=o}return n}var Vs=class{constructor(){let e=new zt(Ls(new Float32Array([0,0,0,0])),1,1);e.type=at,e.format=Ze,e.minFilter=kt,e.magFilter=kt,e.wrapS=St,e.wrapT=St,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new zt(Ls(new Float32Array([0,1])),1,2);t.type=at,t.format=rt,t.minFilter=kt,t.magFilter=kt,t.generateMipmaps=!1,t.needsUpdate=!0;let n=new zt(Ls(new Float32Array([0,0,1,1])),2,2);n.type=at,n.format=rt,n.minFilter=kt,n.magFilter=kt,n.generateMipmaps=!1,n.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=n,this.totalSum=0}getPixelWeight(e,t,n){return zs(e,t,n)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=Bs(e);t.wrapS=St,t.wrapT=jt;let{width:n,height:r,data:i}=t.image,a=new Float32Array(n*r),o=new Float32Array(n*r),s=new Float32Array(r),c=new Float32Array(r),l=0,u=0;for(let e=0;e<r;e++){let t=0;for(let s=0;s<n;s++){let c=e*n+s,u=Nt.fromHalfFloat(i[4*c+0]),d=Nt.fromHalfFloat(i[4*c+1]),f=Nt.fromHalfFloat(i[4*c+2]),p=this.getPixelWeight(u,d,f,e,r);t+=p,l+=p,a[c]=p,o[c]=t}if(t!==0)for(let r=e*n,i=e*n+n;r<i;r++)a[r]/=t,o[r]/=t;u+=t,s[e]=t,c[e]=u}if(u!==0)for(let e=0,t=s.length;e<t;e++)s[e]/=u,c[e]/=u;let d=new Uint16Array(r),f=new Uint16Array(n*r);for(let e=0;e<r;e++){let t=Rs(c,(e+1)/r);d[e]=Nt.toHalfFloat((t+.5)/r)}for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*n+t,i=Rs(o,(t+1)/n,e*n,n);f[r]=Nt.toHalfFloat((i+.5)/n)}this.dispose();let{marginalWeights:p,conditionalWeights:m}=this;p.image={width:r,height:1,data:d},p.needsUpdate=!0,m.image={width:n,height:r,data:f},m.needsUpdate=!0,this.totalSum=l,this.map=t,this.cdfMarginal=c,this.cdfConditional=o}},Hs=6,Us=11,Ws=0,Gs=1,Ks=2,qs=3,Js=4,Ys=new q,Xs=new q,Zs=new W,Qs=new Je,$s=new q,ec=new q,tc=new q(0,1,0),nc=class{constructor(){let e=new zt(new Float32Array(4),1,1);e.format=Ze,e.type=tn,e.wrapS=jt,e.wrapT=jt,e.generateMipmaps=!1,e.minFilter=U,e.magFilter=U,this.tex=e,this.count=0}updateFrom(e,t=[]){let n=this.tex,r=Math.max(e.length*Hs,1),i=Math.ceil(Math.sqrt(r));n.image.width!==i&&(n.dispose(),n.image.data=new Float32Array(i*i*4),n.image.width=i,n.image.height=i);let a=n.image.data;for(let n=0,r=e.length;n<r;n++){let r=e[n],i=n*Hs*4,o=0;for(let e=0;e<24;e++)a[i+e]=0;r.getWorldPosition(Xs),a[i+o++]=Xs.x,a[i+o++]=Xs.y,a[i+o++]=Xs.z;let s=Ws;if(r.isRectAreaLight&&r.isCircular?s=Gs:r.isSpotLight?s=Ks:r.isDirectionalLight||r.isSunLight?s=qs:r.isPointLight&&(s=Js),a[i+o++]=s,a[i+o++]=r.color.r,a[i+o++]=r.color.g,a[i+o++]=r.color.b,a[i+o++]=r.intensity,r.getWorldQuaternion(Qs),r.isRectAreaLight)Ys.set(r.width,0,0).applyQuaternion(Qs),a[i+o++]=Ys.x,a[i+o++]=Ys.y,a[i+o++]=Ys.z,o++,Xs.set(0,r.height,0).applyQuaternion(Qs),a[i+o++]=Xs.x,a[i+o++]=Xs.y,a[i+o++]=Xs.z,a[i+o++]=Ys.cross(Xs).length()*(r.isCircular?Math.PI/4:1);else if(r.isSpotLight){let e=r.radius||0;$s.setFromMatrixPosition(r.matrixWorld),ec.setFromMatrixPosition(r.target.matrixWorld),Zs.lookAt($s,ec,tc),Qs.setFromRotationMatrix(Zs),Ys.set(1,0,0).applyQuaternion(Qs),a[i+o++]=Ys.x,a[i+o++]=Ys.y,a[i+o++]=Ys.z,o++,Xs.set(0,1,0).applyQuaternion(Qs),a[i+o++]=Xs.x,a[i+o++]=Xs.y,a[i+o++]=Xs.z,a[i+o++]=Math.PI*e*e,a[i+o++]=e,a[i+o++]=r.decay,a[i+o++]=r.distance,a[i+o++]=Math.cos(r.angle),a[i+o++]=Math.cos(r.angle*(1-r.penumbra)),a[i+o++]=r.iesMap?t.indexOf(r.iesMap):-1}else if(r.isPointLight){let e=Ys.setFromMatrixPosition(r.matrixWorld);a[i+o++]=e.x,a[i+o++]=e.y,a[i+o++]=e.z,o++,o+=4,o+=1,a[i+o++]=r.decay,a[i+o++]=r.distance}else if(r.isDirectionalLight){let e=Ys.setFromMatrixPosition(r.matrixWorld),t=Xs.setFromMatrixPosition(r.target.matrixWorld);ec.subVectors(e,t).normalize(),a[i+o++]=ec.x,a[i+o++]=ec.y,a[i+o++]=ec.z}else r.isSunLight&&(ec.setFromMatrixPosition(r.matrixWorld).normalize(),a[i+o++]=ec.x,a[i+o++]=ec.y,a[i+o++]=ec.z);a[i+Us]=+!!r.visibleToCameraRays}this.count=e.length;let o=Xo(a.buffer);return this.hash!==o&&(this.hash=o,n.needsUpdate=!0,!0)}};function rc(e,t,n,r,i){if(t>r)throw Error();let a=e.length/t,o=e.constructor.BYTES_PER_ELEMENT*8,s=1;switch(e.constructor){case Uint8Array:case Uint16Array:case Uint32Array:s=2**o-1;break;case Int8Array:case Int16Array:case Int32Array:s=2**(o-1)-1}for(let o=0;o<a;o++){let a=4*o,c=t*o;for(let o=0;o<r;o++)n[i+a+o]=t>=o+1?e[c+o]/s:0}}var ic=class extends Ct{constructor(){super(),this._textures=[],this.type=tn,this.format=Ze,this.internalFormat=`RGBA32F`}updateAttribute(e,t){let n=this._textures[e];n.updateFrom(t);let r=n.image,i=this.image;if(r.width!==i.width||r.height!==i.height)throw Error(`FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.`);let{width:a,height:o,data:s}=i,c=a*o*4*e,l=t.itemSize;l===3&&(l=4),rc(n.image.data,l,s,4,c),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,n=e.length;for(let r=0,i=n;r<i;r++)if(e[r].count!==t)throw Error(`FloatAttributeTextureArray: All attributes must have the same item count.`);let r=this._textures;for(;r.length<n;){let e=new No;r.push(e)}for(;r.length>n;)r.pop();for(let t=0,i=n;t<i;t++)r[t].updateFrom(e[t]);let i=r[0].image,a=this.image;(i.width!==a.width||i.height!==a.height||i.depth!==n)&&(a.width=i.width,a.height=i.height,a.depth=n,a.data=new Float32Array(a.width*a.height*a.depth*4));let{data:o,width:s,height:c}=a;for(let t=0,i=n;t<i;t++){let n=r[t],i=s*c*4*t,a=e[t].itemSize;a===3&&(a=4),rc(n.image.data,a,o,4,i)}this.dispose(),this.needsUpdate=!0}},ac=class extends ic{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,n,r){this.setAttributes([e,t,n,r])}};function oc(e,t){return e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0}function sc(e){return`${e.source.uuid}:${e.colorSpace}`}function cc(e){let t=new Set,n=[];for(let r=0,i=e.length;r<i;r++){let i=e[r],a=sc(i);t.has(a)||(t.add(a),n.push(i))}return n}function lc(e){let t=e.map(e=>e.iesMap||null).filter(e=>e),n=new Set(t);return Array.from(n).sort(oc)}function uc(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return cc(Array.from(t)).sort(oc)}function dc(e){let t=[];return e.traverseVisible(e=>{(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight||e.isSunLight)&&t.push(e)}),t.sort(oc)}var fc=188,pc=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},mc=class extends zt{constructor(){super(new Float32Array(4),1,1),this.format=Ze,this.type=tn,this.wrapS=jt,this.wrapT=jt,this.minFilter=U,this.magFilter=U,this.generateMipmaps=!1,this.features=new pc}updateFrom(e,t){function n(e,t,n=-1){if(t in e&&e[t]){let n=sc(e[t]);return u[n]}return n}function r(e,t,n){return t in e?e[t]:n}function i(e,t,n,r){let i=e[t]&&e[t].isTexture?e[t]:null;if(i){i.matrixAutoUpdate&&i.updateMatrix();let e=i.matrix.elements,t=0;n[r+t++]=e[0],n[r+t++]=e[3],n[r+t++]=e[6],t++,n[r+t++]=e[1],n[r+t++]=e[4],n[r+t++]=e[7],t++}return 8}let a=0,o=e.length*47,s=Math.ceil(Math.sqrt(o))||1,{image:c,features:l}=this,u={};for(let e=0,n=t.length;e<n;e++)u[sc(t[e])]=e;c.width!==s&&(this.dispose(),c.data=new Float32Array(s*s*4),c.width=s,c.height=s);let d=c.data;l.reset();for(let t=0,o=e.length;t<o;t++){let o=e[t];if(o.isFogVolumeMaterial){l.setUsed(`FOG`);for(let e=0;e<fc;e++)d[a+e]=0;d[a+0+0]=o.color.r,d[a+0+1]=o.color.g,d[a+0+2]=o.color.b,d[a+8+3]=r(o,`emissiveIntensity`,0),d[a+12+0]=o.emissive.r,d[a+12+1]=o.emissive.g,d[a+12+2]=o.emissive.b,d[a+52+1]=o.density,d[a+52+3]=0,d[a+56+2]=4,a+=fc;continue}d[a++]=o.color.r,d[a++]=o.color.g,d[a++]=o.color.b,d[a++]=n(o,`map`),d[a++]=r(o,`metalness`,0),d[a++]=n(o,`metalnessMap`),d[a++]=r(o,`roughness`,0),d[a++]=n(o,`roughnessMap`),d[a++]=r(o,`ior`,1.5),d[a++]=r(o,`transmission`,0),d[a++]=n(o,`transmissionMap`),d[a++]=r(o,`emissiveIntensity`,0),`emissive`in o?(d[a++]=o.emissive.r,d[a++]=o.emissive.g,d[a++]=o.emissive.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`emissiveMap`),d[a++]=n(o,`normalMap`),`normalScale`in o?(d[a++]=o.normalScale.x,d[a++]=o.normalScale.y):(d[a++]=1,d[a++]=1),d[a++]=r(o,`clearcoat`,0),d[a++]=n(o,`clearcoatMap`),d[a++]=r(o,`clearcoatRoughness`,0),d[a++]=n(o,`clearcoatRoughnessMap`),d[a++]=n(o,`clearcoatNormalMap`),`clearcoatNormalScale`in o?(d[a++]=o.clearcoatNormalScale.x,d[a++]=o.clearcoatNormalScale.y):(d[a++]=1,d[a++]=1),a++,d[a++]=r(o,`sheen`,0),`sheenColor`in o?(d[a++]=o.sheenColor.r,d[a++]=o.sheenColor.g,d[a++]=o.sheenColor.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`sheenColorMap`),d[a++]=r(o,`sheenRoughness`,0),d[a++]=n(o,`sheenRoughnessMap`),d[a++]=n(o,`iridescenceMap`),d[a++]=n(o,`iridescenceThicknessMap`),d[a++]=r(o,`iridescence`,0),d[a++]=r(o,`iridescenceIOR`,1.3);let s=r(o,`iridescenceThicknessRange`,[100,400]);d[a++]=s[0],d[a++]=s[1],`specularColor`in o?(d[a++]=o.specularColor.r,d[a++]=o.specularColor.g,d[a++]=o.specularColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=n(o,`specularColorMap`),d[a++]=r(o,`specularIntensity`,1),d[a++]=n(o,`specularIntensityMap`);let c=r(o,`thickness`,0)===0&&r(o,`attenuationDistance`,1/0)===1/0;if(d[a++]=Number(c),a++,`attenuationColor`in o?(d[a++]=o.attenuationColor.r,d[a++]=o.attenuationColor.g,d[a++]=o.attenuationColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=r(o,`attenuationDistance`,1/0),d[a++]=n(o,`alphaMap`),d[a++]=o.opacity,d[a++]=o.alphaTest,!c&&o.transmission>0)d[a++]=0;else switch(o.side){case 0:d[a++]=1;break;case 1:d[a++]=-1;break;case 2:d[a++]=0}d[a++]=Number(r(o,`matte`,!1)),d[a++]=Number(r(o,`castShadow`,!0)),d[a++]=Number(o.vertexColors)|Number(o.flatShading)<<1,d[a++]=Number(o.transparent),a+=i(o,`map`,d,a),a+=i(o,`metalnessMap`,d,a),a+=i(o,`roughnessMap`,d,a),a+=i(o,`transmissionMap`,d,a),a+=i(o,`emissiveMap`,d,a),a+=i(o,`normalMap`,d,a),a+=i(o,`clearcoatMap`,d,a),a+=i(o,`clearcoatNormalMap`,d,a),a+=i(o,`clearcoatRoughnessMap`,d,a),a+=i(o,`sheenColorMap`,d,a),a+=i(o,`sheenRoughnessMap`,d,a),a+=i(o,`iridescenceMap`,d,a),a+=i(o,`iridescenceThicknessMap`,d,a),a+=i(o,`specularColorMap`,d,a),a+=i(o,`specularIntensityMap`,d,a),a+=i(o,`alphaMap`,d,a)}let f=Xo(d.buffer);return this.hash!==f&&(this.hash=f,this.needsUpdate=!0,!0)}},hc=new bt;function gc(e){return e?`${e.uuid}:${e.version}`:null}function _c(e,t){for(let n in t)n in e&&(e[n]=t[n])}var vc=class extends Zt{constructor(e,t,n){let r={format:Ze,type:wt,minFilter:kt,magFilter:kt,wrapS:St,wrapT:St,generateMipmaps:!1,...n};super(e,t,1,r),_c(this.texture,r),this.texture.setTextures=(...e)=>{this.setTextures(...e)},this.hashes=[null];let i=new Ts(new yc);this.fsQuad=i}setTextures(e,t,n=this.width,r=this.height){let i=e.getRenderTarget(),a=e.toneMapping,o=e.getClearAlpha();e.getClearColor(hc);let s=t.length||1;(n!==this.width||r!==this.height||this.depth!==s)&&(this.setSize(n,r,s),this.hashes=Array(s).fill(null)),e.setClearColor(0,0),e.toneMapping=0;let c=this.fsQuad,l=this.hashes,u=!1;for(let n=0,r=s;n<r;n++){let r=t[n],i=gc(r);r&&(l[n]!==i||r.isWebGLRenderTarget)&&(r.matrixAutoUpdate=!1,r.matrix.identity(),c.material.map=r,e.setRenderTarget(this,n),c.render(e),r.updateMatrix(),r.matrixAutoUpdate=!0,l[n]=i,u=!0)}return c.material.map=null,e.setClearColor(hc,o),e.setRenderTarget(i),e.toneMapping=a,u}dispose(){super.dispose(),this.fsQuad.dispose()}},yc=class extends Ut{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				varying vec2 vUv;
				void main() {

					gl_FragColor = texture2D( map, vUv );

				}
			`})}};function bc(e,t=Math.random()){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1)),i=e[n];e[n]=e[r],e[r]=i}return e}var xc=class{constructor(e,t,n=Math.random){let r=e**t,i=new Uint16Array(r),a=r;for(let e=0;e<r;e++)i[e]=e;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let e=0;e<r;e++)i[e]=e;a=0},this.reshuffle=function(){a=0},this.next=function(){let{samples:r}=this;a>=i.length&&(bc(i,n),this.reshuffle());let o=i[a++];for(let i=0;i<t;i++)r[i]=(o%e+n())/e,o=Math.floor(o/e);return r}}},Sc=class{constructor(e,t,n=Math.random){let r=0;for(let e of t)r+=e;let i=new Float32Array(r),a=[],o=0;for(let r of t){let t=new xc(e,r,n);t.samples=new Float32Array(i.buffer,o,t.samples.length),o+=t.samples.length*4,a.push(t)}this.samples=i,this.strataCount=e,this.next=function(){for(let e of a)e.next();return i},this.reshuffle=function(){for(let e of a)e.reshuffle()},this.reset=function(){for(let e of a)e.reset()}}},Cc=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},wc=class extends zt{constructor(e=1,t=1,n=8){super(new Float32Array(1),1,1,Ze,tn),this.minFilter=U,this.magFilter=U,this.strata=n,this.sampler=null,this.generator=new Cc,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,n)}init(e=this.image.height,t=this.image.width,n=this.strata){let{image:r}=this;if(r.width===t&&r.height===e&&this.sampler!==null)return;let i=new Sc(n,Array(e*t).fill(4),this.random);r.width=t,r.height=e,r.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function Tc(e,t=Math.random){for(let n=e.length-1;n>0;n--){let r=~~((t()-1e-6)*n),i=e[n];e[n]=e[r],e[r]=i}}function Ec(e,t){e.fill(0);for(let n=0;n<t;n++)e[n]=1}var Dc=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,n=1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==0)continue;let a=e[i];a<n&&(n=a,r=i)}return r}findCluster(){let{score:e,binaryPattern:t}=this,n=-1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==1)continue;let a=e[i];a>n&&(n=a,r=i)}return r}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),n=2*t+1,r=new Float32Array(n*n),i=e*e;for(let e=-t;e<=t;e++)for(let a=-t;a<=t;a++){let o=(t+a)*n+e+t,s=e*e+a*a;r[o]=Math.E**(-s/(2*i))}this.lookupTable=r,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:n}=this;t.fill(0);for(let t=0,r=e.length;t<r;t++)if(e[t]===0){let r=~~(t/n),i=t-r*n;this.updateScore(i,r,1),e[t]=1}else e[t]=0}updateScore(e,t,n){let{size:r,score:i,lookupTable:a}=this,o=this.radius,s=2*o+1;for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){let u=a[(o+l)*s+c+o],d=e+c;d=d<0?r+d:d%r;let f=t+l;f=f<0?r+f:f%r;let p=f*r+d;i[p]+=n*u}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}},Oc=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new Dc(1),this.savedSamples=new Dc(1)}generate(){let{samples:e,savedSamples:t,sigma:n,majorityPointsRatio:r,size:i}=this;e.resize(i),e.setSigma(n);let a=Math.floor(i*i*r),o=e.binaryPattern;Ec(o,a),Tc(o,this.random);for(let t=0,n=o.length;t<n;t++)o[t]===1&&e.addPointIndex(t);for(;;){let t=e.findCluster();e.removePointIndex(t);let n=e.findVoid();if(t===n){e.addPointIndex(t);break}e.addPointIndex(n)}let s=new Uint32Array(i*i);t.copy(e);let c;for(c=e.count-1;c>=0;){let t=e.findCluster();e.removePointIndex(t),s[t]=c,c--}let l=i*i;for(c=t.count;c<l/2;){let e=t.findVoid();t.addPointIndex(e),s[e]=c,c++}for(t.invert();c<l;){let e=t.findCluster();t.removePointIndex(e),s[e]=c,c++}return{data:s,maxValue:l}}};function kc(e){return e>=3?4:e}function Ac(e){switch(e){case 1:return rt;case 2:return Xe;default:return Ze}}var jc=class extends zt{constructor(e=64,t=1){super(new Float32Array(4),1,1,Ze,tn),this.minFilter=U,this.magFilter=U,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,n=new Oc;n.channels=e,n.size=t;let r=kc(e),i=Ac(r);(this.image.width!==t||i!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*r),this.format=i,this.dispose());let a=this.image.data;for(let t=0,i=e;t<i;t++){let e=n.generate(),i=e.data,o=e.maxValue;for(let e=0,n=i.length;e<n;e++){let n=i[e]/o;a[e*r+t]=n}}this.needsUpdate=!0}},Mc=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`,Nc=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`,Pc=`

	#define RECT_AREA_LIGHT_TYPE 0
	#define CIRC_AREA_LIGHT_TYPE 1
	#define SPOT_LIGHT_TYPE 2
	#define DIR_LIGHT_TYPE 3
	#define POINT_LIGHT_TYPE 4

	struct LightsInfo {

		sampler2D tex;
		uint count;

	};

	struct Light {

		vec3 position;
		int type;

		vec3 color;
		float intensity;

		vec3 u;
		vec3 v;
		float area;

		// spot light fields
		float radius;
		float near;
		float decay;
		float distance;
		float coneCos;
		float penumbraCos;
		int iesProfile;

	};

	Light readLightInfo( sampler2D tex, uint index ) {

		uint i = index * 6u;

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );

		Light l;
		l.position = s0.rgb;
		l.type = int( round( s0.a ) );

		l.color = s1.rgb;
		l.intensity = s1.a;

		l.u = s2.rgb;
		l.v = s3.rgb;
		l.area = s3.a;

		if ( l.type == SPOT_LIGHT_TYPE || l.type == POINT_LIGHT_TYPE ) {

			vec4 s4 = texelFetch1D( tex, i + 4u );
			vec4 s5 = texelFetch1D( tex, i + 5u );
			l.radius = s4.r;
			l.decay = s4.g;
			l.distance = s4.b;
			l.coneCos = s4.a;

			l.penumbraCos = s5.r;
			l.iesProfile = int( round( s5.g ) );

		} else {

			l.radius = 0.0;
			l.decay = 0.0;
			l.distance = 0.0;

			l.coneCos = 0.0;
			l.penumbraCos = 0.0;
			l.iesProfile = - 1;

		}

		return l;

	}

`,Fc=`

	struct Material {

		vec3 color;
		int map;

		float metalness;
		int metalnessMap;

		float roughness;
		int roughnessMap;

		float ior;
		float transmission;
		int transmissionMap;

		float emissiveIntensity;
		vec3 emissive;
		int emissiveMap;

		int normalMap;
		vec2 normalScale;

		float clearcoat;
		int clearcoatMap;
		int clearcoatNormalMap;
		vec2 clearcoatNormalScale;
		float clearcoatRoughness;
		int clearcoatRoughnessMap;

		int iridescenceMap;
		int iridescenceThicknessMap;
		float iridescence;
		float iridescenceIor;
		float iridescenceThicknessMinimum;
		float iridescenceThicknessMaximum;

		vec3 specularColor;
		int specularColorMap;

		float specularIntensity;
		int specularIntensityMap;
		bool thinFilm;

		vec3 attenuationColor;
		float attenuationDistance;

		int alphaMap;

		bool castShadow;
		float opacity;
		float alphaTest;

		float side;
		bool matte;

		float sheen;
		vec3 sheenColor;
		int sheenColorMap;
		float sheenRoughness;
		int sheenRoughnessMap;

		bool vertexColors;
		bool flatShading;
		bool transparent;
		bool fogVolume;

		mat3 mapTransform;
		mat3 metalnessMapTransform;
		mat3 roughnessMapTransform;
		mat3 transmissionMapTransform;
		mat3 emissiveMapTransform;
		mat3 normalMapTransform;
		mat3 clearcoatMapTransform;
		mat3 clearcoatNormalMapTransform;
		mat3 clearcoatRoughnessMapTransform;
		mat3 sheenColorMapTransform;
		mat3 sheenRoughnessMapTransform;
		mat3 iridescenceMapTransform;
		mat3 iridescenceThicknessMapTransform;
		mat3 specularColorMapTransform;
		mat3 specularIntensityMapTransform;
		mat3 alphaMapTransform;

	};

	mat3 readTextureTransform( sampler2D tex, uint index ) {

		mat3 textureTransform;

		vec4 row1 = texelFetch1D( tex, index );
		vec4 row2 = texelFetch1D( tex, index + 1u );

		textureTransform[0] = vec3(row1.r, row2.r, 0.0);
		textureTransform[1] = vec3(row1.g, row2.g, 0.0);
		textureTransform[2] = vec3(row1.b, row2.b, 1.0);

		return textureTransform;

	}

	Material readMaterialInfo( sampler2D tex, uint index ) {

		uint i = index * uint( MATERIAL_PIXELS );

		vec4 s0 = texelFetch1D( tex, i + 0u );
		vec4 s1 = texelFetch1D( tex, i + 1u );
		vec4 s2 = texelFetch1D( tex, i + 2u );
		vec4 s3 = texelFetch1D( tex, i + 3u );
		vec4 s4 = texelFetch1D( tex, i + 4u );
		vec4 s5 = texelFetch1D( tex, i + 5u );
		vec4 s6 = texelFetch1D( tex, i + 6u );
		vec4 s7 = texelFetch1D( tex, i + 7u );
		vec4 s8 = texelFetch1D( tex, i + 8u );
		vec4 s9 = texelFetch1D( tex, i + 9u );
		vec4 s10 = texelFetch1D( tex, i + 10u );
		vec4 s11 = texelFetch1D( tex, i + 11u );
		vec4 s12 = texelFetch1D( tex, i + 12u );
		vec4 s13 = texelFetch1D( tex, i + 13u );
		vec4 s14 = texelFetch1D( tex, i + 14u );

		Material m;
		m.color = s0.rgb;
		m.map = int( round( s0.a ) );

		m.metalness = s1.r;
		m.metalnessMap = int( round( s1.g ) );
		m.roughness = s1.b;
		m.roughnessMap = int( round( s1.a ) );

		m.ior = s2.r;
		m.transmission = s2.g;
		m.transmissionMap = int( round( s2.b ) );
		m.emissiveIntensity = s2.a;

		m.emissive = s3.rgb;
		m.emissiveMap = int( round( s3.a ) );

		m.normalMap = int( round( s4.r ) );
		m.normalScale = s4.gb;

		m.clearcoat = s4.a;
		m.clearcoatMap = int( round( s5.r ) );
		m.clearcoatRoughness = s5.g;
		m.clearcoatRoughnessMap = int( round( s5.b ) );
		m.clearcoatNormalMap = int( round( s5.a ) );
		m.clearcoatNormalScale = s6.rg;

		m.sheen = s6.a;
		m.sheenColor = s7.rgb;
		m.sheenColorMap = int( round( s7.a ) );
		m.sheenRoughness = s8.r;
		m.sheenRoughnessMap = int( round( s8.g ) );

		m.iridescenceMap = int( round( s8.b ) );
		m.iridescenceThicknessMap = int( round( s8.a ) );
		m.iridescence = s9.r;
		m.iridescenceIor = s9.g;
		m.iridescenceThicknessMinimum = s9.b;
		m.iridescenceThicknessMaximum = s9.a;

		m.specularColor = s10.rgb;
		m.specularColorMap = int( round( s10.a ) );

		m.specularIntensity = s11.r;
		m.specularIntensityMap = int( round( s11.g ) );
		m.thinFilm = bool( s11.b );

		m.attenuationColor = s12.rgb;
		m.attenuationDistance = s12.a;

		m.alphaMap = int( round( s13.r ) );

		m.opacity = s13.g;
		m.alphaTest = s13.b;
		m.side = s13.a;

		m.matte = bool( s14.r );
		m.castShadow = bool( s14.g );
		m.vertexColors = bool( int( s14.b ) & 1 );
		m.flatShading = bool( int( s14.b ) & 2 );
		m.fogVolume = bool( int( s14.b ) & 4 );
		m.transparent = bool( s14.a );

		uint firstTextureTransformIdx = i + 15u;

		// mat3( 1.0 ) is an identity matrix
		m.mapTransform = m.map == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx );
		m.metalnessMapTransform = m.metalnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 2u );
		m.roughnessMapTransform = m.roughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 4u );
		m.transmissionMapTransform = m.transmissionMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 6u );
		m.emissiveMapTransform = m.emissiveMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 8u );
		m.normalMapTransform = m.normalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 10u );
		m.clearcoatMapTransform = m.clearcoatMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 12u );
		m.clearcoatNormalMapTransform = m.clearcoatNormalMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 14u );
		m.clearcoatRoughnessMapTransform = m.clearcoatRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 16u );
		m.sheenColorMapTransform = m.sheenColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 18u );
		m.sheenRoughnessMapTransform = m.sheenRoughnessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 20u );
		m.iridescenceMapTransform = m.iridescenceMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 22u );
		m.iridescenceThicknessMapTransform = m.iridescenceThicknessMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 24u );
		m.specularColorMapTransform = m.specularColorMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 26u );
		m.specularIntensityMapTransform = m.specularIntensityMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 28u );
		m.alphaMapTransform = m.alphaMap == - 1 ? mat3( 1.0 ) : readTextureTransform( tex, firstTextureTransformIdx + 30u );

		return m;

	}

`,Ic=`

	struct SurfaceRecord {

		// surface type
		bool volumeParticle;

		// geometry
		vec3 faceNormal;
		bool frontFace;
		vec3 normal;
		mat3 normalBasis;
		mat3 normalInvBasis;

		// cached properties
		float eta;
		float f0;

		// material
		float roughness;
		float filteredRoughness;
		float metalness;
		vec3 color;
		vec3 emission;

		// transmission
		float ior;
		float transmission;
		bool thinFilm;
		vec3 attenuationColor;
		float attenuationDistance;

		// clearcoat
		vec3 clearcoatNormal;
		mat3 clearcoatBasis;
		mat3 clearcoatInvBasis;
		float clearcoat;
		float clearcoatRoughness;
		float filteredClearcoatRoughness;

		// sheen
		float sheen;
		vec3 sheenColor;
		float sheenRoughness;

		// iridescence
		float iridescence;
		float iridescenceIor;
		float iridescenceThickness;

		// specular
		vec3 specularColor;
		float specularIntensity;
	};

	struct ScatterRecord {
		float specularPdf;
		float pdf;
		vec3 direction;
		vec3 color;
	};

`,Lc=`

	// samples the the given environment map in the given direction
	vec3 sampleEquirectColor( sampler2D envMap, vec3 direction ) {

		return texture2D( envMap, equirectDirectionToUv( direction ) ).rgb;

	}

	// gets the pdf of the given direction to sample
	float equirectDirectionPdf( vec3 direction ) {

		vec2 uv = equirectDirectionToUv( direction );
		float theta = uv.y * PI;
		float sinTheta = sin( theta );
		if ( sinTheta == 0.0 ) {

			return 0.0;

		}

		return 1.0 / ( 2.0 * PI * PI * sinTheta );

	}

	// samples the color given env map with CDF and returns the pdf of the direction
	float sampleEquirect( vec3 direction, inout vec3 color ) {

		float totalSum = envMapInfo.totalSum;
		if ( totalSum == 0.0 ) {

			color = vec3( 0.0 );
			return 1.0;

		}

		vec2 uv = equirectDirectionToUv( direction );
		color = texture2D( envMapInfo.map, uv ).rgb;

		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}

	// samples a direction of the envmap with color and retrieves pdf
	float sampleEquirectProbability( vec2 r, inout vec3 color, inout vec3 direction ) {

		// sample env map cdf
		float v = texture2D( envMapInfo.marginalWeights, vec2( r.x, 0.0 ) ).x;
		float u = texture2D( envMapInfo.conditionalWeights, vec2( r.y, v ) ).x;
		vec2 uv = vec2( u, v );

		vec3 derivedDirection = equirectUvToDirection( uv );
		direction = derivedDirection;
		color = texture2D( envMapInfo.map, uv ).rgb;

		float totalSum = envMapInfo.totalSum;
		float lum = luminance( color );
		ivec2 resolution = textureSize( envMapInfo.map, 0 );
		float pdf = lum / totalSum;

		return float( resolution.x * resolution.y ) * pdf * equirectDirectionPdf( direction );

	}
`,Rc=`

	float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {

		return smoothstep( coneCosine, penumbraCosine, angleCosine );

	}

	float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

		// based upon Frostbite 3 Moving to Physically-based Rendering
		// page 32, equation 26: E[window1]
		// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), EPSILON );

		if ( cutoffDistance > 0.0 ) {

			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

		}

		return distanceFalloff;

	}

	float getPhotometricAttenuation( sampler2DArray iesProfiles, int iesProfile, vec3 posToLight, vec3 lightDir, vec3 u, vec3 v ) {

		float cosTheta = dot( posToLight, lightDir );
		float angle = acos( cosTheta ) / PI;

		return texture2D( iesProfiles, vec3( angle, 0.0, iesProfile ) ).r;

	}

	struct LightRecord {

		float dist;
		vec3 direction;
		float pdf;
		vec3 emission;
		int type;

	};

	bool intersectLightAtIndex( sampler2D lights, vec3 rayOrigin, vec3 rayDirection, uint l, inout LightRecord lightRec ) {

		bool didHit = false;
		Light light = readLightInfo( lights, l );

		vec3 u = light.u;
		vec3 v = light.v;

		// check for backface
		vec3 normal = normalize( cross( u, v ) );
		if ( dot( normal, rayDirection ) > 0.0 ) {

			u *= 1.0 / dot( u, u );
			v *= 1.0 / dot( v, v );

			float dist;

			// MIS / light intersection is not supported for punctual lights.
			if(
				( light.type == RECT_AREA_LIGHT_TYPE && intersectsRectangle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) ) ||
				( light.type == CIRC_AREA_LIGHT_TYPE && intersectsCircle( light.position, normal, u, v, rayOrigin, rayDirection, dist ) )
			) {

				float cosTheta = dot( rayDirection, normal );
				didHit = true;
				lightRec.dist = dist;
				lightRec.pdf = ( dist * dist ) / ( light.area * cosTheta );
				lightRec.emission = light.color * light.intensity;
				lightRec.direction = rayDirection;
				lightRec.type = light.type;

			}

		}

		return didHit;

	}

	LightRecord randomAreaLightSample( Light light, vec3 rayOrigin, vec2 ruv ) {

		vec3 randomPos;
		if( light.type == RECT_AREA_LIGHT_TYPE ) {

			// rectangular area light
			randomPos = light.position + light.u * ( ruv.x - 0.5 ) + light.v * ( ruv.y - 0.5 );

		} else if( light.type == CIRC_AREA_LIGHT_TYPE ) {

			// circular area light
			float r = 0.5 * sqrt( ruv.x );
			float theta = ruv.y * 2.0 * PI;
			float x = r * cos( theta );
			float y = r * sin( theta );

			randomPos = light.position + light.u * x + light.v * y;

		}

		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );
		vec3 direction = toLight / dist;
		vec3 lightNormal = normalize( cross( light.u, light.v ) );

		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.emission = light.color * light.intensity;
		lightRec.dist = dist;
		lightRec.direction = direction;

		// TODO: the denominator is potentially zero
		lightRec.pdf = lightDistSq / ( light.area * dot( direction, lightNormal ) );

		return lightRec;

	}

	LightRecord randomSpotLightSample( Light light, sampler2DArray iesProfiles, vec3 rayOrigin, vec2 ruv ) {

		float radius = light.radius * sqrt( ruv.x );
		float theta = ruv.y * 2.0 * PI;
		float x = radius * cos( theta );
		float y = radius * sin( theta );

		vec3 u = light.u;
		vec3 v = light.v;
		vec3 normal = normalize( cross( u, v ) );

		float angle = acos( light.coneCos );
		float angleTan = tan( angle );
		float startDistance = light.radius / max( angleTan, EPSILON );

		vec3 randomPos = light.position - normal * startDistance + u * x + v * y;
		vec3 toLight = randomPos - rayOrigin;
		float lightDistSq = dot( toLight, toLight );
		float dist = sqrt( lightDistSq );

		vec3 direction = toLight / max( dist, EPSILON );
		float cosTheta = dot( direction, normal );

		float spotAttenuation = light.iesProfile != - 1 ?
			getPhotometricAttenuation( iesProfiles, light.iesProfile, direction, normal, u, v ) :
			getSpotAttenuation( light.coneCos, light.penumbraCos, cosTheta );

		float distanceAttenuation = getDistanceAttenuation( dist, light.distance, light.decay );
		LightRecord lightRec;
		lightRec.type = light.type;
		lightRec.dist = dist;
		lightRec.direction = direction;
		lightRec.emission = light.color * light.intensity * distanceAttenuation * spotAttenuation;
		lightRec.pdf = 1.0;

		return lightRec;

	}

	LightRecord randomLightSample( sampler2D lights, sampler2DArray iesProfiles, uint lightCount, vec3 rayOrigin, vec3 ruv ) {

		LightRecord result;

		// pick a random light
		uint l = uint( ruv.x * float( lightCount ) );
		Light light = readLightInfo( lights, l );

		if ( light.type == SPOT_LIGHT_TYPE ) {

			result = randomSpotLightSample( light, iesProfiles, rayOrigin, ruv.yz );

		} else if ( light.type == POINT_LIGHT_TYPE ) {

			vec3 lightRay = light.u - rayOrigin;
			float lightDist = length( lightRay );
			float cutoffDistance = light.distance;
			float distanceFalloff = 1.0 / max( pow( lightDist, light.decay ), 0.01 );
			if ( cutoffDistance > 0.0 ) {

				distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDist / cutoffDistance ) ) );

			}

			LightRecord rec;
			rec.direction = normalize( lightRay );
			rec.dist = length( lightRay );
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity * distanceFalloff;
			rec.type = light.type;
			result = rec;

		} else if ( light.type == DIR_LIGHT_TYPE ) {

			LightRecord rec;
			rec.dist = 1e10;
			rec.direction = light.u;
			rec.pdf = 1.0;
			rec.emission = light.color * light.intensity;
			rec.type = light.type;

			result = rec;

		} else {

			// sample the light
			result = randomAreaLightSample( light, rayOrigin, ruv.yz );

		}

		return result;

	}

`,zc=`

	vec3 sampleHemisphere( vec3 n, vec2 uv ) {

		// https://www.rorydriscoll.com/2009/01/07/better-sampling/
		// https://graphics.pixar.com/library/OrthonormalB/paper.pdf
		float sign = n.z == 0.0 ? 1.0 : sign( n.z );
		float a = - 1.0 / ( sign + n.z );
		float b = n.x * n.y * a;
		vec3 b1 = vec3( 1.0 + sign * n.x * n.x * a, sign * b, - sign * n.x );
		vec3 b2 = vec3( b, sign + n.y * n.y * a, - n.y );

		float r = sqrt( uv.x );
		float theta = 2.0 * PI * uv.y;
		float x = r * cos( theta );
		float y = r * sin( theta );
		return x * b1 + y * b2 + sqrt( 1.0 - uv.x ) * n;

	}

	vec2 sampleTriangle( vec2 a, vec2 b, vec2 c, vec2 r ) {

		// get the edges of the triangle and the diagonal across the
		// center of the parallelogram
		vec2 e1 = a - b;
		vec2 e2 = c - b;
		vec2 diag = normalize( e1 + e2 );

		// pick the point in the parallelogram
		if ( r.x + r.y > 1.0 ) {

			r = vec2( 1.0 ) - r;

		}

		return e1 * r.x + e2 * r.y;

	}

	vec2 sampleCircle( vec2 uv ) {

		float angle = 2.0 * PI * uv.x;
		float radius = sqrt( uv.y );
		return vec2( cos( angle ), sin( angle ) ) * radius;

	}

	vec3 sampleSphere( vec2 uv ) {

		float u = ( uv.x - 0.5 ) * 2.0;
		float t = uv.y * PI * 2.0;
		float f = sqrt( 1.0 - u * u );

		return vec3( f * cos( t ), f * sin( t ), u );

	}

	vec2 sampleRegularPolygon( int sides, vec3 uvw ) {

		sides = max( sides, 3 );

		vec3 r = uvw;
		float anglePerSegment = 2.0 * PI / float( sides );
		float segment = floor( float( sides ) * r.x );

		float angle1 = anglePerSegment * segment;
		float angle2 = angle1 + anglePerSegment;
		vec2 a = vec2( sin( angle1 ), cos( angle1 ) );
		vec2 b = vec2( 0.0, 0.0 );
		vec2 c = vec2( sin( angle2 ), cos( angle2 ) );

		return sampleTriangle( a, b, c, r.yz );

	}

	// samples an aperture shape with the given number of sides. 0 means circle
	vec2 sampleAperture( int blades, vec3 uvw ) {

		return blades == 0 ?
			sampleCircle( uvw.xy ) :
			sampleRegularPolygon( blades, uvw );

	}


`,Bc=`

	bool totalInternalReflection( float cosTheta, float eta ) {

		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		return eta * sinTheta > 1.0;

	}

	// https://google.github.io/filament/Filament.md.html#materialsystem/diffusebrdf
	float schlickFresnel( float cosine, float f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0 ) {

		return f0 + ( 1.0 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	vec3 schlickFresnel( float cosine, vec3 f0, vec3 f90 ) {

		return f0 + ( f90 - f0 ) * pow( 1.0 - cosine, 5.0 );

	}

	float dielectricFresnel( float cosThetaI, float eta ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float ni = eta;
		float nt = 1.0;

		// Check for total internal reflection
		float sinThetaISq = 1.0f - cosThetaI * cosThetaI;
		float sinThetaTSq = eta * eta * sinThetaISq;
		if( sinThetaTSq >= 1.0 ) {

			return 1.0;

		}

		float sinThetaT = sqrt( sinThetaTSq );

		float cosThetaT = sqrt( max( 0.0, 1.0f - sinThetaT * sinThetaT ) );
		float rParallel = ( ( nt * cosThetaI ) - ( ni * cosThetaT ) ) / ( ( nt * cosThetaI ) + ( ni * cosThetaT ) );
		float rPerpendicular = ( ( ni * cosThetaI ) - ( nt * cosThetaT ) ) / ( ( ni * cosThetaI ) + ( nt * cosThetaT ) );
		return ( rParallel * rParallel + rPerpendicular * rPerpendicular ) / 2.0;

	}

	// https://raytracing.github.io/books/RayTracingInOneWeekend.html#dielectrics/schlickapproximation
	float iorRatioToF0( float eta ) {

		return pow( ( 1.0 - eta ) / ( 1.0 + eta ), 2.0 );

	}

	vec3 evaluateFresnel( float cosTheta, float eta, vec3 f0, vec3 f90 ) {

		if ( totalInternalReflection( cosTheta, eta ) ) {

			return f90;

		}

		return schlickFresnel( cosTheta, f0, f90 );

	}

	// TODO: disney fresnel was removed and replaced with this fresnel function to better align with
	// the glTF but is causing blown out pixels. Should be revisited
	// float evaluateFresnelWeight( float cosTheta, float eta, float f0 ) {

	// 	if ( totalInternalReflection( cosTheta, eta ) ) {

	// 		return 1.0;

	// 	}

	// 	return schlickFresnel( cosTheta, f0 );

	// }

	// https://schuttejoe.github.io/post/disneybsdf/
	float disneyFresnel( vec3 wo, vec3 wi, vec3 wh, float f0, float eta, float metalness ) {

		float dotHV = dot( wo, wh );
		if ( totalInternalReflection( dotHV, eta ) ) {

			return 1.0;

		}

		float dotHL = dot( wi, wh );
		float dielectricFresnel = dielectricFresnel( abs( dotHV ), eta );
		float metallicFresnel = schlickFresnel( dotHL, f0 );

		return mix( dielectricFresnel, metallicFresnel, metalness );

	}

`,Vc=`

	// Fast arccos approximation used to remove banding artifacts caused by numerical errors in acos.
	// This is a cubic Lagrange interpolating polynomial for x = [-1, -1/2, 0, 1/2, 1].
	// For more information see: https://github.com/gkjohnson/three-gpu-pathtracer/pull/171#issuecomment-1152275248
	float acosApprox( float x ) {

		x = clamp( x, -1.0, 1.0 );
		return ( - 0.69813170079773212 * x * x - 0.87266462599716477 ) * x + 1.5707963267948966;

	}

	// An acos with input values bound to the range [-1, 1].
	float acosSafe( float x ) {

		return acos( clamp( x, -1.0, 1.0 ) );

	}

	float saturateCos( float val ) {

		return clamp( val, 0.001, 1.0 );

	}

	float square( float t ) {

		return t * t;

	}

	vec2 square( vec2 t ) {

		return t * t;

	}

	vec3 square( vec3 t ) {

		return t * t;

	}

	vec4 square( vec4 t ) {

		return t * t;

	}

	vec2 rotateVector( vec2 v, float t ) {

		float ac = cos( t );
		float as = sin( t );
		return vec2(
			v.x * ac - v.y * as,
			v.x * as + v.y * ac
		);

	}

	// forms a basis with the normal vector as Z
	mat3 getBasisFromNormal( vec3 normal ) {

		vec3 other;
		if ( abs( normal.x ) > 0.5 ) {

			other = vec3( 0.0, 1.0, 0.0 );

		} else {

			other = vec3( 1.0, 0.0, 0.0 );

		}

		vec3 ortho = normalize( cross( normal, other ) );
		vec3 ortho2 = normalize( cross( normal, ortho ) );
		return mat3( ortho2, ortho, normal );

	}

`,Hc=`

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the rectangle on that same plane.
	// Plane intersection: https://lousodrome.net/blog/light/2020/07/03/intersection-of-a-ray-and-a-plane/
	bool intersectsRectangle( vec3 center, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( center - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 p = rayOrigin + rayDirection * t;
			vec3 vi = p - center;

			// check if p falls inside the rectangle
			float a1 = dot( u, vi );
			if ( abs( a1 ) <= 0.5 ) {

				float a2 = dot( v, vi );
				if ( abs( a2 ) <= 0.5 ) {

					dist = t;
					return true;

				}

			}

		}

		return false;

	}

	// Finds the point where the ray intersects the plane defined by u and v and checks if this point
	// falls in the bounds of the circle on that same plane. See above URL for a description of the plane intersection algorithm.
	bool intersectsCircle( vec3 position, vec3 normal, vec3 u, vec3 v, vec3 rayOrigin, vec3 rayDirection, inout float dist ) {

		float t = dot( position - rayOrigin, normal ) / dot( rayDirection, normal );

		if ( t > EPSILON ) {

			vec3 hit = rayOrigin + rayDirection * t;
			vec3 vi = hit - position;

			float a1 = dot( u, vi );
			float a2 = dot( v, vi );

			if( length( vec2( a1, a2 ) ) <= 0.5 ) {

				dist = t;
				return true;

			}

		}

		return false;

	}

`,Uc=`

	// add texel fetch functions for texture arrays
	vec4 texelFetch1D( sampler2DArray tex, int layer, uint index ) {

		uint width = uint( textureSize( tex, 0 ).x );
		uvec2 uv;
		uv.x = index % width;
		uv.y = index / width;

		return texelFetch( tex, ivec3( uv, layer ), 0 );

	}

	vec4 textureSampleBarycoord( sampler2DArray tex, int layer, vec3 barycoord, uvec3 faceIndices ) {

		return
			barycoord.x * texelFetch1D( tex, layer, faceIndices.x ) +
			barycoord.y * texelFetch1D( tex, layer, faceIndices.y ) +
			barycoord.z * texelFetch1D( tex, layer, faceIndices.z );

	}

`,Wc=`

	// TODO: possibly this should be renamed something related to material or path tracing logic

	#ifndef RAY_OFFSET
	#define RAY_OFFSET 1e-4
	#endif

	// adjust the hit point by the surface normal by a factor of some offset and the
	// maximum component-wise value of the current point to accommodate floating point
	// error as values increase.
	vec3 stepRayOrigin( vec3 rayOrigin, vec3 rayDirection, vec3 offset, float dist ) {

		vec3 point = rayOrigin + rayDirection * dist;
		vec3 absPoint = abs( point );
		float maxPoint = max( absPoint.x, max( absPoint.y, absPoint.z ) );
		return point + offset * ( maxPoint + 1.0 ) * RAY_OFFSET;

	}

	// https://github.com/KhronosGroup/glTF/blob/main/extensions/2.0/Khronos/KHR_materials_volume/README.md#attenuation
	vec3 transmissionAttenuation( float dist, vec3 attColor, float attDist ) {

		vec3 ot = - log( attColor ) / attDist;
		return exp( - ot * dist );

	}

	vec3 getHalfVector( vec3 wi, vec3 wo, float eta ) {

		// get the half vector - assuming if the light incident vector is on the other side
		// of the that it's transmissive.
		vec3 h;
		if ( wi.z > 0.0 ) {

			h = normalize( wi + wo );

		} else {

			// Scale by the ior ratio to retrieve the appropriate half vector
			// From Section 2.2 on computing the transmission half vector:
			// https://blog.selfshadow.com/publications/s2015-shading-course/burley/s2015_pbs_disney_bsdf_notes.pdf
			h = normalize( wi + wo * eta );

		}

		h *= sign( h.z );
		return h;

	}

	vec3 getHalfVector( vec3 a, vec3 b ) {

		return normalize( a + b );

	}

	// The discrepancy between interpolated surface normal and geometry normal can cause issues when a ray
	// is cast that is on the top side of the geometry normal plane but below the surface normal plane. If
	// we find a ray like that we ignore it to avoid artifacts.
	// This function returns if the direction is on the same side of both planes.
	bool isDirectionValid( vec3 direction, vec3 surfaceNormal, vec3 geometryNormal ) {

		bool aboveSurfaceNormal = dot( direction, surfaceNormal ) > 0.0;
		bool aboveGeometryNormal = dot( direction, geometryNormal ) > 0.0;
		return aboveSurfaceNormal == aboveGeometryNormal;

	}

	// ray sampling x and z are swapped to align with expected background view
	vec2 equirectDirectionToUv( vec3 direction ) {

		// from Spherical.setFromCartesianCoords
		vec2 uv = vec2( atan( direction.z, direction.x ), acos( direction.y ) );
		uv /= vec2( 2.0 * PI, PI );

		// apply adjustments to get values in range [0, 1] and y right side up
		uv.x += 0.5;
		uv.y = 1.0 - uv.y;
		return uv;

	}

	vec3 equirectUvToDirection( vec2 uv ) {

		// undo above adjustments
		uv.x -= 0.5;
		uv.y = 1.0 - uv.y;

		// from Vector3.setFromSphericalCoords
		float theta = uv.x * 2.0 * PI;
		float phi = uv.y * PI;

		float sinPhi = sin( phi );

		return vec3( sinPhi * cos( theta ), cos( phi ), sinPhi * sin( theta ) );

	}

	// power heuristic for multiple importance sampling
	float misHeuristic( float a, float b ) {

		float aa = a * a;
		float bb = b * b;
		return aa / ( aa + bb );

	}

	// tentFilter from Peter Shirley's 'Realistic Ray Tracing (2nd Edition)' book, pg. 60
	// erichlof/THREE.js-PathTracing-Renderer/
	float tentFilter( float x ) {

		return x < 0.5 ? sqrt( 2.0 * x ) - 1.0 : 1.0 - sqrt( 2.0 - ( 2.0 * x ) );

	}
`,Gc=`

	// https://www.shadertoy.com/view/wltcRS
	uvec4 WHITE_NOISE_SEED;

	void rng_initialize( vec2 p, int frame ) {

		// white noise seed
		WHITE_NOISE_SEED = uvec4( p, uint( frame ), uint( p.x ) + uint( p.y ) );

	}

	// https://www.pcg-random.org/
	void pcg4d( inout uvec4 v ) {

		v = v * 1664525u + 1013904223u;
		v.x += v.y * v.w;
		v.y += v.z * v.x;
		v.z += v.x * v.y;
		v.w += v.y * v.z;
		v = v ^ ( v >> 16u );
		v.x += v.y*v.w;
		v.y += v.z*v.x;
		v.z += v.x*v.y;
		v.w += v.y*v.z;

	}

	// returns [ 0, 1 ]
	float pcgRand() {

		pcg4d( WHITE_NOISE_SEED );
		return float( WHITE_NOISE_SEED.x ) / float( 0xffffffffu );

	}

	vec2 pcgRand2() {

		pcg4d( WHITE_NOISE_SEED );
		return vec2( WHITE_NOISE_SEED.xy ) / float(0xffffffffu);

	}

	vec3 pcgRand3() {

		pcg4d( WHITE_NOISE_SEED );
		return vec3( WHITE_NOISE_SEED.xyz ) / float( 0xffffffffu );

	}

	vec4 pcgRand4() {

		pcg4d( WHITE_NOISE_SEED );
		return vec4( WHITE_NOISE_SEED ) / float( 0xffffffffu );

	}
`,Kc=`

	uniform sampler2D stratifiedTexture;
	uniform sampler2D stratifiedOffsetTexture;

	uint sobolPixelIndex = 0u;
	uint sobolPathIndex = 0u;
	uint sobolBounceIndex = 0u;
	vec4 pixelSeed = vec4( 0 );

	vec4 rand4( int v ) {

		ivec2 uv = ivec2( v, sobolBounceIndex );
		vec4 stratifiedSample = texelFetch( stratifiedTexture, uv, 0 );
		return fract( stratifiedSample + pixelSeed.r ); // blue noise + stratified samples

	}

	vec3 rand3( int v ) {

		return rand4( v ).xyz;

	}

	vec2 rand2( int v ) {

		return rand4( v ).xy;

	}

	float rand( int v ) {

		return rand4( v ).x;

	}

	void rng_initialize( vec2 screenCoord, int frame ) {

		// tile the small noise texture across the entire screen
		ivec2 noiseSize = ivec2( textureSize( stratifiedOffsetTexture, 0 ) );
		ivec2 pixel = ivec2( screenCoord.xy ) % noiseSize;
		vec2 pixelWidth = 1.0 / vec2( noiseSize );
		vec2 uv = vec2( pixel ) * pixelWidth + pixelWidth * 0.5;

		// note that using "texelFetch" here seems to break Android for some reason
		pixelSeed = texture( stratifiedOffsetTexture, uv );

	}

`,qc=`

	// diffuse
	float diffuseEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// https://schuttejoe.github.io/post/disneybsdf/
		float fl = schlickFresnel( wi.z, 0.0 );
		float fv = schlickFresnel( wo.z, 0.0 );

		float metalFactor = ( 1.0 - surf.metalness );
		float transFactor = ( 1.0 - surf.transmission );
		float rr = 0.5 + 2.0 * surf.roughness * fl * fl;
		float retro = rr * ( fl + fv + fl * fv * ( rr - 1.0f ) );
		float lambert = ( 1.0f - 0.5f * fl ) * ( 1.0f - 0.5f * fv );

		// TODO: subsurface approx?

		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		color = ( 1.0 - F ) * transFactor * metalFactor * wi.z * surf.color * ( retro + lambert ) / PI;

		return wi.z / PI;

	}

	vec3 diffuseDirection( vec3 wo, SurfaceRecord surf ) {

		vec3 lightDirection = sampleSphere( rand2( 11 ) );
		lightDirection.z += 1.0;
		lightDirection = normalize( lightDirection );

		return lightDirection;

	}

	// specular
	float specularEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// if roughness is set to 0 then D === NaN which results in black pixels
		float metalness = surf.metalness;
		float roughness = surf.filteredRoughness;

		float eta = surf.eta;
		float f0 = surf.f0;

		vec3 f0Color = mix( f0 * surf.specularColor * surf.specularIntensity, surf.color, surf.metalness );
		vec3 f90Color = vec3( mix( surf.specularIntensity, 1.0, surf.metalness ) );
		vec3 F = evaluateFresnel( dot( wo, wh ), eta, f0Color, f90Color );

		vec3 iridescenceF = evalIridescence( 1.0, surf.iridescenceIor, dot( wi, wh ), surf.iridescenceThickness, f0Color );
		F = mix( F, iridescenceF,  surf.iridescence );

		// PDF
		// See 14.1.1 Microfacet BxDFs in https://www.pbr-book.org/
		float incidentTheta = acos( wo.z );
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );
		float ggxPdf = D * G1 * max( 0.0, abs( dot( wo, wh ) ) ) / abs ( wo.z );

		color = wi.z * F * G * D / ( 4.0 * abs( wi.z * wo.z ) );
		return ggxPdf / ( 4.0 * dot( wo, wh ) );

	}

	vec3 specularDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 12 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}


	// transmission
	/*
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		// See section 4.2 in https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;
		bool thinFilm = surf.thinFilm;

		color = surf.transmission * surf.color;

		float denom = pow( eta * dot( wi, wh ) + dot( wo, wh ), 2.0 );
		return ggxPDF( wo, wh, filteredRoughness ) / denom;

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float filteredRoughness = surf.filteredRoughness;
		float eta = surf.eta;
		bool frontFace = surf.frontFace;

		// sample ggx vndf distribution which gives a new normal
		vec3 halfVector = ggxDirection(
			wo,
			vec2( filteredRoughness ),
			rand2( 13 )
		);

		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );
		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}

		return normalize( lightDirection );

	}
	*/

	// TODO: This is just using a basic cosine-weighted specular distribution with an
	// incorrect PDF value at the moment. Update it to correctly use a GGX distribution
	float transmissionEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		color = surf.transmission * surf.color;

		// PDF
		// float F = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		// float F = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );
		// if ( F >= 1.0 ) {

		// 	return 0.0;

		// }

		// return 1.0 / ( 1.0 - F );

		// reverted to previous to transmission. The above was causing black pixels
		float eta = surf.eta;
		float f0 = surf.f0;
		float cosTheta = min( wo.z, 1.0 );
		float sinTheta = sqrt( 1.0 - cosTheta * cosTheta );
		float reflectance = schlickFresnel( cosTheta, f0 );
		bool cannotRefract = eta * sinTheta > 1.0;
		if ( cannotRefract ) {

			return 0.0;

		}

		return 1.0 / ( 1.0 - reflectance );

	}

	vec3 transmissionDirection( vec3 wo, SurfaceRecord surf ) {

		float roughness = surf.filteredRoughness;
		float eta = surf.eta;
		vec3 halfVector = normalize( vec3( 0.0, 0.0, 1.0 ) + sampleSphere( rand2( 13 ) ) * roughness );
		vec3 lightDirection = refract( normalize( - wo ), halfVector, eta );

		if ( surf.thinFilm ) {

			lightDirection = - refract( normalize( - lightDirection ), - vec3( 0.0, 0.0, 1.0 ), 1.0 / eta );

		}
		return normalize( lightDirection );

	}

	// clearcoat
	float clearcoatEval( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf, inout vec3 color ) {

		float ior = 1.5;
		float f0 = iorRatioToF0( ior );
		bool frontFace = surf.frontFace;
		float roughness = surf.filteredClearcoatRoughness;

		float eta = frontFace ? 1.0 / ior : ior;
		float G = ggxShadowMaskG2( wi, wo, roughness );
		float D = ggxDistribution( wh, roughness );
		float F = schlickFresnel( dot( wi, wh ), f0 );

		float fClearcoat = F * D * G / ( 4.0 * abs( wi.z * wo.z ) );
		color = color * ( 1.0 - surf.clearcoat * F ) + fClearcoat * surf.clearcoat * wi.z;

		// PDF
		// See equation (27) in http://jcgt.org/published/0003/02/03/
		return ggxPDF( wo, wh, roughness ) / ( 4.0 * dot( wi, wh ) );

	}

	vec3 clearcoatDirection( vec3 wo, SurfaceRecord surf ) {

		// sample ggx vndf distribution which gives a new normal
		float roughness = surf.filteredClearcoatRoughness;
		vec3 halfVector = ggxDirection(
			wo,
			vec2( roughness ),
			rand2( 14 )
		);

		// apply to new ray by reflecting off the new normal
		return - reflect( wo, halfVector );

	}

	// sheen
	vec3 sheenColor( vec3 wo, vec3 wi, vec3 wh, SurfaceRecord surf ) {

		float cosThetaO = saturateCos( wo.z );
		float cosThetaI = saturateCos( wi.z );
		float cosThetaH = wh.z;

		float D = velvetD( cosThetaH, surf.sheenRoughness );
		float G = velvetG( cosThetaO, cosThetaI, surf.sheenRoughness );

		// See equation (1) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
		vec3 color = surf.sheenColor;
		color *= D * G / ( 4.0 * abs( cosThetaO * cosThetaI ) );

		return color;

	}

	// bsdf
	void getLobeWeights(
		vec3 wo, vec3 wi, vec3 wh, vec3 clearcoatWo, SurfaceRecord surf,
		inout float diffuseWeight, inout float specularWeight, inout float transmissionWeight, inout float clearcoatWeight
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;
		// float fEstimate = evaluateFresnelWeight( dot( wo, wh ), surf.eta, surf.f0 );
		float fEstimate = disneyFresnel( wo, wi, wh, surf.f0, surf.eta, surf.metalness );

		float transSpecularProb = mix( max( 0.25, fEstimate ), 1.0, metalness );
		float diffSpecularProb = 0.5 + 0.5 * metalness;

		diffuseWeight = ( 1.0 - transmission ) * ( 1.0 - diffSpecularProb );
		specularWeight = transmission * transSpecularProb + ( 1.0 - transmission ) * diffSpecularProb;
		transmissionWeight = transmission * ( 1.0 - transSpecularProb );
		clearcoatWeight = surf.clearcoat * schlickFresnel( clearcoatWo.z, 0.04 );

		float totalWeight = diffuseWeight + specularWeight + transmissionWeight + clearcoatWeight;
		diffuseWeight /= totalWeight;
		specularWeight /= totalWeight;
		transmissionWeight /= totalWeight;
		clearcoatWeight /= totalWeight;
	}

	float bsdfEval(
		vec3 wo, vec3 clearcoatWo, vec3 wi, vec3 clearcoatWi, SurfaceRecord surf,
		float diffuseWeight, float specularWeight, float transmissionWeight, float clearcoatWeight, inout float specularPdf, inout vec3 color
	) {

		float metalness = surf.metalness;
		float transmission = surf.transmission;

		float spdf = 0.0;
		float dpdf = 0.0;
		float tpdf = 0.0;
		float cpdf = 0.0;
		color = vec3( 0.0 );

		vec3 halfVector = getHalfVector( wi, wo, surf.eta );

		// diffuse
		if ( diffuseWeight > 0.0 && wi.z > 0.0 ) {

			dpdf = diffuseEval( wo, wi, halfVector, surf, color );
			color *= 1.0 - surf.transmission;

		}

		// ggx specular
		if ( specularWeight > 0.0 && wi.z > 0.0 ) {

			vec3 outColor;
			spdf = specularEval( wo, wi, getHalfVector( wi, wo ), surf, outColor );
			color += outColor;

		}

		// transmission
		if ( transmissionWeight > 0.0 && wi.z < 0.0 ) {

			tpdf = transmissionEval( wo, wi, halfVector, surf, color );

		}

		// sheen
		color *= mix( 1.0, sheenAlbedoScaling( wo, wi, surf ), surf.sheen );
		color += sheenColor( wo, wi, halfVector, surf ) * surf.sheen;

		// clearcoat
		if ( clearcoatWi.z >= 0.0 && clearcoatWeight > 0.0 ) {

			vec3 clearcoatHalfVector = getHalfVector( clearcoatWo, clearcoatWi );
			cpdf = clearcoatEval( clearcoatWo, clearcoatWi, clearcoatHalfVector, surf, color );

		}

		float pdf =
			dpdf * diffuseWeight
			+ spdf * specularWeight
			+ tpdf * transmissionWeight
			+ cpdf * clearcoatWeight;

		// retrieve specular rays for the shadows flag
		specularPdf = spdf * specularWeight + cpdf * clearcoatWeight;

		return pdf;

	}

	float bsdfResult( vec3 worldWo, vec3 worldWi, SurfaceRecord surf, inout vec3 color ) {

		if ( surf.volumeParticle ) {

			color = surf.color / ( 4.0 * PI );
			return 1.0 / ( 4.0 * PI );

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 wi = normalize( surf.normalInvBasis * worldWi );

		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		vec3 clearcoatWi = normalize( surf.clearcoatInvBasis * worldWi );

		vec3 wh = getHalfVector( wo, wi, surf.eta );
		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		getLobeWeights( wo, wi, wh, clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float specularPdf;
		return bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, specularPdf, color );

	}

	ScatterRecord bsdfSample( vec3 worldWo, SurfaceRecord surf ) {

		if ( surf.volumeParticle ) {

			ScatterRecord sampleRec;
			sampleRec.specularPdf = 0.0;
			sampleRec.pdf = 1.0 / ( 4.0 * PI );
			sampleRec.direction = sampleSphere( rand2( 16 ) );
			sampleRec.color = surf.color / ( 4.0 * PI );
			return sampleRec;

		}

		vec3 wo = normalize( surf.normalInvBasis * worldWo );
		vec3 clearcoatWo = normalize( surf.clearcoatInvBasis * worldWo );
		mat3 normalBasis = surf.normalBasis;
		mat3 invBasis = surf.normalInvBasis;
		mat3 clearcoatNormalBasis = surf.clearcoatBasis;
		mat3 clearcoatInvBasis = surf.clearcoatInvBasis;

		float diffuseWeight;
		float specularWeight;
		float transmissionWeight;
		float clearcoatWeight;
		// using normal and basically-reflected ray since we don't have proper half vector here
		getLobeWeights( wo, wo, vec3( 0, 0, 1 ), clearcoatWo, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight );

		float pdf[4];
		pdf[0] = diffuseWeight;
		pdf[1] = specularWeight;
		pdf[2] = transmissionWeight;
		pdf[3] = clearcoatWeight;

		float cdf[4];
		cdf[0] = pdf[0];
		cdf[1] = pdf[1] + cdf[0];
		cdf[2] = pdf[2] + cdf[1];
		cdf[3] = pdf[3] + cdf[2];

		if( cdf[3] != 0.0 ) {

			float invMaxCdf = 1.0 / cdf[3];
			cdf[0] *= invMaxCdf;
			cdf[1] *= invMaxCdf;
			cdf[2] *= invMaxCdf;
			cdf[3] *= invMaxCdf;

		} else {

			cdf[0] = 1.0;
			cdf[1] = 0.0;
			cdf[2] = 0.0;
			cdf[3] = 0.0;

		}

		vec3 wi;
		vec3 clearcoatWi;

		float r = rand( 15 );
		if ( r <= cdf[0] ) { // diffuse

			wi = diffuseDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[1] ) { // specular

			wi = specularDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[2] ) { // transmission / refraction

			wi = transmissionDirection( wo, surf );
			clearcoatWi = normalize( clearcoatInvBasis * normalize( normalBasis * wi ) );

		} else if ( r <= cdf[3] ) { // clearcoat

			clearcoatWi = clearcoatDirection( clearcoatWo, surf );
			wi = normalize( invBasis * normalize( clearcoatNormalBasis * clearcoatWi ) );

		}

		ScatterRecord result;
		result.pdf = bsdfEval( wo, clearcoatWo, wi, clearcoatWi, surf, diffuseWeight, specularWeight, transmissionWeight, clearcoatWeight, result.specularPdf, result.color );
		result.direction = normalize( surf.normalBasis * wi );

		return result;

	}

`,Jc=`

	// returns the hit distance given the material density
	float intersectFogVolume( Material material, float u ) {

		// https://raytracing.github.io/books/RayTracingTheNextWeek.html#volumes/constantdensitymediums
		return material.opacity == 0.0 ? INFINITY : ( - 1.0 / material.opacity ) * log( u );

	}

	ScatterRecord sampleFogVolume( SurfaceRecord surf, vec2 uv ) {

		ScatterRecord sampleRec;
		sampleRec.specularPdf = 0.0;
		sampleRec.pdf = 1.0 / ( 2.0 * PI );
		sampleRec.direction = sampleSphere( uv );
		sampleRec.color = surf.color;
		return sampleRec;

	}

`,Yc=`

	// The GGX functions provide sampling and distribution information for normals as output so
	// in order to get probability of scatter direction the half vector must be computed and provided.
	// [0] https://www.cs.cornell.edu/~srm/publications/EGSR07-btdf.pdf
	// [1] https://hal.archives-ouvertes.fr/hal-01509746/document
	// [2] http://jcgt.org/published/0007/04/01/
	// [4] http://jcgt.org/published/0003/02/03/

	// trowbridge-reitz === GGX === GTR

	vec3 ggxDirection( vec3 incidentDir, vec2 roughness, vec2 uv ) {

		// TODO: try GGXVNDF implementation from reference [2], here. Needs to update ggxDistribution
		// function below, as well

		// Implementation from reference [1]
		// stretch view
		vec3 V = normalize( vec3( roughness * incidentDir.xy, incidentDir.z ) );

		// orthonormal basis
		vec3 T1 = ( V.z < 0.9999 ) ? normalize( cross( V, vec3( 0.0, 0.0, 1.0 ) ) ) : vec3( 1.0, 0.0, 0.0 );
		vec3 T2 = cross( T1, V );

		// sample point with polar coordinates (r, phi)
		float a = 1.0 / ( 1.0 + V.z );
		float r = sqrt( uv.x );
		float phi = ( uv.y < a ) ? uv.y / a * PI : PI + ( uv.y - a ) / ( 1.0 - a ) * PI;
		float P1 = r * cos( phi );
		float P2 = r * sin( phi ) * ( ( uv.y < a ) ? 1.0 : V.z );

		// compute normal
		vec3 N = P1 * T1 + P2 * T2 + V * sqrt( max( 0.0, 1.0 - P1 * P1 - P2 * P2 ) );

		// unstretch
		N = normalize( vec3( roughness * N.xy, max( 0.0, N.z ) ) );

		return N;

	}

	// Below are PDF and related functions for use in a Monte Carlo path tracer
	// as specified in Appendix B of the following paper
	// See equation (34) from reference [0]
	float ggxLamda( float theta, float roughness ) {

		float tanTheta = tan( theta );
		float tanTheta2 = tanTheta * tanTheta;
		float alpha2 = roughness * roughness;

		float numerator = - 1.0 + sqrt( 1.0 + alpha2 * tanTheta2 );
		return numerator / 2.0;

	}

	// See equation (34) from reference [0]
	float ggxShadowMaskG1( float theta, float roughness ) {

		return 1.0 / ( 1.0 + ggxLamda( theta, roughness ) );

	}

	// See equation (125) from reference [4]
	float ggxShadowMaskG2( vec3 wi, vec3 wo, float roughness ) {

		float incidentTheta = acos( wi.z );
		float scatterTheta = acos( wo.z );
		return 1.0 / ( 1.0 + ggxLamda( incidentTheta, roughness ) + ggxLamda( scatterTheta, roughness ) );

	}

	// See equation (33) from reference [0]
	float ggxDistribution( vec3 halfVector, float roughness ) {

		float a2 = roughness * roughness;
		a2 = max( EPSILON, a2 );
		float cosTheta = halfVector.z;
		float cosTheta4 = pow( cosTheta, 4.0 );

		if ( cosTheta == 0.0 ) return 0.0;

		float theta = acosSafe( halfVector.z );
		float tanTheta = tan( theta );
		float tanTheta2 = pow( tanTheta, 2.0 );

		float denom = PI * cosTheta4 * pow( a2 + tanTheta2, 2.0 );
		return ( a2 / denom );

	}

	// See equation (3) from reference [2]
	float ggxPDF( vec3 wi, vec3 halfVector, float roughness ) {

		float incidentTheta = acos( wi.z );
		float D = ggxDistribution( halfVector, roughness );
		float G1 = ggxShadowMaskG1( incidentTheta, roughness );

		return D * G1 * max( 0.0, dot( wi, halfVector ) ) / wi.z;

	}

`,Xc=`

	// XYZ to sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	vec3 fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 iorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float iorToFresnel0( float transmittedIor, float incidentIor ) {

		return square( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ) );

	}

	// Fresnel equations for dielectric/dielectric interfaces. See https://belcour.github.io/blog/research/2017/05/01/brdf-thin-film.html
	vec3 evalSensitivity( float OPD, vec3 shift ) {

		float phase = 2.0 * PI * OPD * 1.0e-9;

		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );

		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - square( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * square( phase ) );
		xyz /= 1.0685e-7;

		vec3 srgb = XYZ_TO_REC709 * xyz;
		return srgb;

	}

	// See Section 4. Analytic Spectral Integration, A Practical Extension to Microfacet Theory for the Modeling of Varying Iridescence, https://hal.archives-ouvertes.fr/hal-01518344/document
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {

		vec3 I;

		// Force iridescenceIor -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIor = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );

		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = square( outsideIOR / iridescenceIor ) * ( 1.0 - square( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = iorToFresnel0( iridescenceIor, outsideIOR );
		float R12 = schlickFresnel( cosTheta1, R0 );
		float R21 = R12;
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIor < outsideIOR ) {

			phi12 = PI;

		}

		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = iorToFresnel0( baseIOR, iridescenceIor );
		vec3 R23 = schlickFresnel( cosTheta2, R1 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[0] < iridescenceIor ) {

			phi23[ 0 ] = PI;

		}

		if ( baseIOR[1] < iridescenceIor ) {

			phi23[ 1 ] = PI;

		}

		if ( baseIOR[2] < iridescenceIor ) {

			phi23[ 2 ] = PI;

		}

		// Phase shift
		float OPD = 2.0 * iridescenceIor * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = square( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

`,Zc=`

	// See equation (2) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetD( float cosThetaH, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		float invAlpha = 1.0 / alpha;

		float sqrCosThetaH = cosThetaH * cosThetaH;
		float sinThetaH = max( 1.0 - sqrCosThetaH, 0.001 );

		return ( 2.0 + invAlpha ) * pow( sinThetaH, 0.5 * invAlpha ) / ( 2.0 * PI );

	}

	float velvetParamsInterpolate( int i, float oneMinusAlphaSquared ) {

		const float p0[5] = float[5]( 25.3245, 3.32435, 0.16801, -1.27393, -4.85967 );
		const float p1[5] = float[5]( 21.5473, 3.82987, 0.19823, -1.97760, -4.32054 );

		return mix( p1[i], p0[i], oneMinusAlphaSquared );

	}

	float velvetL( float x, float alpha ) {

		float oneMinusAlpha = 1.0 - alpha;
		float oneMinusAlphaSquared = oneMinusAlpha * oneMinusAlpha;

		float a = velvetParamsInterpolate( 0, oneMinusAlphaSquared );
		float b = velvetParamsInterpolate( 1, oneMinusAlphaSquared );
		float c = velvetParamsInterpolate( 2, oneMinusAlphaSquared );
		float d = velvetParamsInterpolate( 3, oneMinusAlphaSquared );
		float e = velvetParamsInterpolate( 4, oneMinusAlphaSquared );

		return a / ( 1.0 + b * pow( abs( x ), c ) ) + d * x + e;

	}

	// See equation (3) in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetLambda( float cosTheta, float alpha ) {

		return abs( cosTheta ) < 0.5 ? exp( velvetL( cosTheta, alpha ) ) : exp( 2.0 * velvetL( 0.5, alpha ) - velvetL( 1.0 - cosTheta, alpha ) );

	}

	// See Section 3, Shadowing Term, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float velvetG( float cosThetaO, float cosThetaI, float roughness ) {

		float alpha = max( roughness, 0.07 );
		alpha = alpha * alpha;

		return 1.0 / ( 1.0 + velvetLambda( cosThetaO, alpha ) + velvetLambda( cosThetaI, alpha ) );

	}

	float directionalAlbedoSheen( float cosTheta, float alpha ) {

		cosTheta = saturate( cosTheta );

		float c = 1.0 - cosTheta;
		float c3 = c * c * c;

		return 0.65584461 * c3 + 1.0 / ( 4.16526551 + exp( -7.97291361 * sqrt( alpha ) + 6.33516894 ) );

	}

	float sheenAlbedoScaling( vec3 wo, vec3 wi, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );
		float eWi = directionalAlbedoSheen( saturateCos( wi.z ), alpha );

		return min( 1.0 - maxSheenColor * eWo, 1.0 - maxSheenColor * eWi );

	}

	// See Section 5, Layering, in http://www.aconty.com/pdf/s2017_pbs_imageworks_sheen.pdf
	float sheenAlbedoScaling( vec3 wo, SurfaceRecord surf ) {

		float alpha = max( surf.sheenRoughness, 0.07 );
		alpha = alpha * alpha;

		float maxSheenColor = max( max( surf.sheenColor.r, surf.sheenColor.g ), surf.sheenColor.b );

		float eWo = directionalAlbedoSheen( saturateCos( wo.z ), alpha );

		return 1.0 - maxSheenColor * eWo;

	}

`,Qc=`

#ifndef FOG_CHECK_ITERATIONS
#define FOG_CHECK_ITERATIONS 30
#endif

// returns whether the given material is a fog material or not
bool isMaterialFogVolume( sampler2D materials, uint materialIndex ) {

	uint i = materialIndex * uint( MATERIAL_PIXELS );
	vec4 s14 = texelFetch1D( materials, i + 14u );
	return bool( int( s14.b ) & 4 );

}

// returns true if we're within the first fog volume we hit
bool bvhIntersectFogVolumeHit(
	vec3 rayOrigin, vec3 rayDirection,
	usampler2D materialIndexAttribute, sampler2D materials,
	inout Material material
) {

	material.fogVolume = false;

	for ( int i = 0; i < FOG_CHECK_ITERATIONS; i ++ ) {

		// find nearest hit
		uvec4 faceIndices = uvec4( 0u );
		vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
		vec3 barycoord = vec3( 0.0 );
		float side = 1.0;
		float dist = 0.0;
		bool hit = bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
		if ( hit ) {

			// if it's a fog volume return whether we hit the front or back face
			uint materialIndex = uTexelFetch1D( materialIndexAttribute, faceIndices.x ).r;
			if ( isMaterialFogVolume( materials, materialIndex ) ) {

				material = readMaterialInfo( materials, materialIndex );
				return side == - 1.0;

			} else {

				// move the ray forward
				rayOrigin = stepRayOrigin( rayOrigin, rayDirection, - faceNormal, dist );

			}

		} else {

			return false;

		}

	}

	return false;

}

`,$c=`

	// step through multiple surface hits and accumulate color attenuation based on transmissive surfaces
	// returns true if a solid surface was hit
	bool attenuateHit(
		RenderState state,
		Ray ray, float rayDist,
		out vec3 color
	) {

		// store the original bounce index so we can reset it after
		uint originalBounceIndex = sobolBounceIndex;

		int traversals = state.traversals;
		int transmissiveTraversals = state.transmissiveTraversals;
		bool isShadowRay = state.isShadowRay;
		Material fogMaterial = state.fogMaterial;

		vec3 startPoint = ray.origin;

		// hit results
		SurfaceHit surfaceHit;

		color = vec3( 1.0 );

		bool result = true;
		for ( int i = 0; i < traversals; i ++ ) {

			sobolBounceIndex ++;

			int hitType = traceScene( ray, fogMaterial, surfaceHit );

			if ( hitType == FOG_HIT ) {

				result = true;
				break;

			} else if ( hitType == SURFACE_HIT ) {

				float totalDist = distance( startPoint, ray.origin + ray.direction * surfaceHit.dist );
				if ( totalDist > rayDist ) {

					result = false;
					break;

				}

				// TODO: attenuate the contribution based on the PDF of the resulting ray including refraction values
				// Should be able to work using the material BSDF functions which will take into account specularity, etc.
				// TODO: should we account for emissive surfaces here?

				uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
				Material material = readMaterialInfo( materials, materialIndex );

				// adjust the ray to the new surface
				bool isEntering = surfaceHit.side == 1.0;
				ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

				#if FEATURE_FOG

				if ( material.fogVolume ) {

					fogMaterial = material;
					fogMaterial.fogVolume = surfaceHit.side == 1.0;
					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;
					continue;

				}

				#endif

				if ( ! material.castShadow && isShadowRay ) {

					continue;

				}

				vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
				vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

				// albedo
				vec4 albedo = vec4( material.color, material.opacity );
				if ( material.map != - 1 ) {

					vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
					albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

				}

				if ( material.vertexColors ) {

					albedo *= vertexColor;

				}

				// alphaMap
				if ( material.alphaMap != - 1 ) {

					vec3 uvPrime = material.alphaMapTransform * vec3( uv, 1 );
					albedo.a *= texture2D( textures, vec3( uvPrime.xy, material.alphaMap ) ).x;

				}

				// transmission
				float transmission = material.transmission;
				if ( material.transmissionMap != - 1 ) {

					vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
					transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

				}

				// metalness
				float metalness = material.metalness;
				if ( material.metalnessMap != - 1 ) {

					vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
					metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

				}

				float alphaTest = material.alphaTest;
				bool useAlphaTest = alphaTest != 0.0;
				float transmissionFactor = ( 1.0 - metalness ) * transmission;
				if (
					transmissionFactor < rand( 9 ) && ! (
						// material sidedness
						material.side != 0.0 && surfaceHit.side == material.side

						// alpha test
						|| useAlphaTest && albedo.a < alphaTest

						// opacity
						|| material.transparent && ! useAlphaTest && albedo.a < rand( 10 )
					)
				) {

					result = true;
					break;

				}

				if ( surfaceHit.side == 1.0 && isEntering ) {

					// only attenuate by surface color on the way in
					color *= mix( vec3( 1.0 ), albedo.rgb, transmissionFactor );

				} else if ( surfaceHit.side == - 1.0 ) {

					// attenuate by medium once we hit the opposite side of the model
					color *= transmissionAttenuation( surfaceHit.dist, material.attenuationColor, material.attenuationDistance );

				}

				bool isTransmissiveRay = dot( ray.direction, surfaceHit.faceNormal * surfaceHit.side ) < 0.0;
				if ( ( isTransmissiveRay || isEntering ) && transmissiveTraversals > 0 ) {

					i -= sign( transmissiveTraversals );
					transmissiveTraversals --;

				}

			} else {

				result = false;
				break;

			}

		}

		// reset the bounce index
		sobolBounceIndex = originalBounceIndex;
		return result;

	}

`,el=`

	vec3 ndcToRayOrigin( vec2 coord ) {

		vec4 rayOrigin4 = cameraWorldMatrix * invProjectionMatrix * vec4( coord, - 1.0, 1.0 );
		return rayOrigin4.xyz / rayOrigin4.w;
	}

	Ray getCameraRay() {

		vec2 ssd = vec2( 1.0 ) / resolution;

		// Jitter the camera ray by finding a uv coordinate at a random sample
		// around this pixel's UV coordinate for AA
		vec2 ruv = rand2( 0 );
		vec2 jitteredUv = vUv + vec2( tentFilter( ruv.x ) * ssd.x, tentFilter( ruv.y ) * ssd.y );
		Ray ray;

		#if CAMERA_TYPE == 2

			// Equirectangular projection
			vec4 rayDirection4 = vec4( equirectUvToDirection( jitteredUv ), 0.0 );
			vec4 rayOrigin4 = vec4( 0.0, 0.0, 0.0, 1.0 );

			rayDirection4 = cameraWorldMatrix * rayDirection4;
			rayOrigin4 = cameraWorldMatrix * rayOrigin4;

			ray.direction = normalize( rayDirection4.xyz );
			ray.origin = rayOrigin4.xyz / rayOrigin4.w;

		#else

			// get [- 1, 1] normalized device coordinates
			vec2 ndc = 2.0 * jitteredUv - vec2( 1.0 );
			ray.origin = ndcToRayOrigin( ndc );

			#if CAMERA_TYPE == 1

				// Orthographic projection
				ray.direction = ( cameraWorldMatrix * vec4( 0.0, 0.0, - 1.0, 0.0 ) ).xyz;
				ray.direction = normalize( ray.direction );

			#else

				// Perspective projection
				ray.direction = normalize( mat3( cameraWorldMatrix ) * ( invProjectionMatrix * vec4( ndc, 0.0, 1.0 ) ).xyz );

			#endif

		#endif

		#if FEATURE_DOF
		{

			// depth of field
			vec3 focalPoint = ray.origin + normalize( ray.direction ) * physicalCamera.focusDistance;

			// get the aperture sample
			// if blades === 0 then we assume a circle
			vec3 shapeUVW= rand3( 1 );
			int blades = physicalCamera.apertureBlades;
			float anamorphicRatio = physicalCamera.anamorphicRatio;
			vec2 apertureSample = sampleAperture( blades, shapeUVW );
			apertureSample *= physicalCamera.bokehSize * 0.5 * 1e-3;

			// rotate the aperture shape
			apertureSample =
				rotateVector( apertureSample, physicalCamera.apertureRotation ) *
				saturate( vec2( anamorphicRatio, 1.0 / anamorphicRatio ) );

			// create the new ray
			ray.origin += ( cameraWorldMatrix * vec4( apertureSample, 0.0, 0.0 ) ).xyz;
			ray.direction = focalPoint - ray.origin;

		}
		#endif

		ray.direction = normalize( ray.direction );

		return ray;

	}

`,tl=`

	vec3 directLightContribution( vec3 worldWo, SurfaceRecord surf, RenderState state, vec3 rayOrigin ) {

		vec3 result = vec3( 0.0 );

		// uniformly pick a light or environment map
		if( lightsDenom != 0.0 && rand( 5 ) < float( lights.count ) / lightsDenom ) {

			// sample a light or environment
			LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, rand3( 6 ) );

			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, lightRec.direction ) < 0.0;
			if ( isSampleBelowSurface ) {

				lightRec.pdf = 0.0;

			}

			// check if a ray could even reach the light area
			Ray lightRay;
			lightRay.origin = rayOrigin;
			lightRay.direction = lightRec.direction;
			vec3 attenuatedColor;
			if (
				lightRec.pdf > 0.0 &&
				isDirectionValid( lightRec.direction, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, lightRay, lightRec.dist, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float lightMaterialPdf = bsdfResult( worldWo, lightRec.direction, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( lightMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					float lightPdf = lightRec.pdf / lightsDenom;
					float misWeight = lightRec.type == SPOT_LIGHT_TYPE || lightRec.type == DIR_LIGHT_TYPE || lightRec.type == POINT_LIGHT_TYPE ? 1.0 : misHeuristic( lightPdf, lightMaterialPdf );
					result = attenuatedColor * lightRec.emission * state.throughputColor * sampleColor * misWeight / lightPdf;

				}

			}

		} else if ( envMapInfo.totalSum != 0.0 && environmentIntensity != 0.0 ) {

			// find a sample in the environment map to include in the contribution
			vec3 envColor, envDirection;
			float envPdf = sampleEquirectProbability( rand2( 7 ), envColor, envDirection );
			envDirection = invEnvRotation3x3 * envDirection;

			// this env sampling is not set up for transmissive sampling and yields overly bright
			// results so we ignore the sample in this case.
			// TODO: this should be improved but how? The env samples could traverse a few layers?
			bool isSampleBelowSurface = ! surf.volumeParticle && dot( surf.faceNormal, envDirection ) < 0.0;
			if ( isSampleBelowSurface ) {

				envPdf = 0.0;

			}

			// check if a ray could even reach the surface
			Ray envRay;
			envRay.origin = rayOrigin;
			envRay.direction = envDirection;
			vec3 attenuatedColor;
			if (
				envPdf > 0.0 &&
				isDirectionValid( envDirection, surf.normal, surf.faceNormal ) &&
				! attenuateHit( state, envRay, INFINITY, attenuatedColor )
			) {

				// get the material pdf
				vec3 sampleColor;
				float envMaterialPdf = bsdfResult( worldWo, envDirection, surf, sampleColor );
				bool isValidSampleColor = all( greaterThanEqual( sampleColor, vec3( 0.0 ) ) );
				if ( envMaterialPdf > 0.0 && isValidSampleColor ) {

					// weight the direct light contribution
					envPdf /= lightsDenom;
					float misWeight = misHeuristic( envPdf, envMaterialPdf );
					result = attenuatedColor * environmentIntensity * envColor * state.throughputColor * sampleColor * misWeight / envPdf;

				}

			}

		}

		// Function changed to have a single return statement to potentially help with crashes on Mac OS.
		// See issue #470
		return result;

	}

`,nl=`

	#define SKIP_SURFACE 0
	#define HIT_SURFACE 1
	int getSurfaceRecord(
		Material material, SurfaceHit surfaceHit, sampler2DArray attributesArray,
		float accumulatedRoughness,
		inout SurfaceRecord surf
	) {

		if ( material.fogVolume ) {

			vec3 normal = vec3( 0, 0, 1 );

			SurfaceRecord fogSurface;
			fogSurface.volumeParticle = true;
			fogSurface.color = material.color;
			fogSurface.emission = material.emissiveIntensity * material.emissive;
			fogSurface.normal = normal;
			fogSurface.faceNormal = normal;
			fogSurface.clearcoatNormal = normal;

			surf = fogSurface;
			return HIT_SURFACE;

		}

		// uv coord for textures
		vec2 uv = textureSampleBarycoord( attributesArray, ATTR_UV, surfaceHit.barycoord, surfaceHit.faceIndices.xyz ).xy;
		vec4 vertexColor = textureSampleBarycoord( attributesArray, ATTR_COLOR, surfaceHit.barycoord, surfaceHit.faceIndices.xyz );

		// albedo
		vec4 albedo = vec4( material.color, material.opacity );
		if ( material.map != - 1 ) {

			vec3 uvPrime = material.mapTransform * vec3( uv, 1 );
			albedo *= texture2D( textures, vec3( uvPrime.xy, material.map ) );

		}

		if ( material.vertexColors ) {

			albedo *= vertexColor;

		}

		// alphaMap
		if ( material.alphaMap != - 1 ) {

			vec3 uvPrime = material.alphaMapTransform * vec3( uv, 1 );
			albedo.a *= texture2D( textures, vec3( uvPrime.xy, material.alphaMap ) ).x;

		}

		// possibly skip this sample if it's transparent, alpha test is enabled, or we hit the wrong material side
		// and it's single sided.
		// - alpha test is disabled when it === 0
		// - the material sidedness test is complicated because we want light to pass through the back side but still
		// be able to see the front side. This boolean checks if the side we hit is the front side on the first ray
		// and we're rendering the other then we skip it. Do the opposite on subsequent bounces to get incoming light.
		float alphaTest = material.alphaTest;
		bool useAlphaTest = alphaTest != 0.0;
		if (
			// material sidedness
			material.side != 0.0 && surfaceHit.side != material.side

			// alpha test
			|| useAlphaTest && albedo.a < alphaTest

			// opacity
			|| material.transparent && ! useAlphaTest && albedo.a < rand( 3 )
		) {

			return SKIP_SURFACE;

		}

		// fetch the interpolated smooth normal
		vec3 normal = normalize( textureSampleBarycoord(
			attributesArray,
			ATTR_NORMAL,
			surfaceHit.barycoord,
			surfaceHit.faceIndices.xyz
		).xyz );

		// roughness
		float roughness = material.roughness;
		if ( material.roughnessMap != - 1 ) {

			vec3 uvPrime = material.roughnessMapTransform * vec3( uv, 1 );
			roughness *= texture2D( textures, vec3( uvPrime.xy, material.roughnessMap ) ).g;

		}

		// metalness
		float metalness = material.metalness;
		if ( material.metalnessMap != - 1 ) {

			vec3 uvPrime = material.metalnessMapTransform * vec3( uv, 1 );
			metalness *= texture2D( textures, vec3( uvPrime.xy, material.metalnessMap ) ).b;

		}

		// emission
		vec3 emission = material.emissiveIntensity * material.emissive;
		if ( material.emissiveMap != - 1 ) {

			vec3 uvPrime = material.emissiveMapTransform * vec3( uv, 1 );
			emission *= texture2D( textures, vec3( uvPrime.xy, material.emissiveMap ) ).xyz;

		}

		// transmission
		float transmission = material.transmission;
		if ( material.transmissionMap != - 1 ) {

			vec3 uvPrime = material.transmissionMapTransform * vec3( uv, 1 );
			transmission *= texture2D( textures, vec3( uvPrime.xy, material.transmissionMap ) ).r;

		}

		// normal
		if ( material.flatShading ) {

			// if we're rendering a flat shaded object then use the face normals - the face normal
			// is provided based on the side the ray hits the mesh so flip it to align with the
			// interpolated vertex normals.
			normal = surfaceHit.faceNormal * surfaceHit.side;

		}

		vec3 baseNormal = normal;
		if ( material.normalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( normal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, normal );

				vec3 uvPrime = material.normalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.normalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.normalScale;
				normal = vTBN * texNormal;

			}

		}

		normal *= surfaceHit.side;

		// clearcoat
		float clearcoat = material.clearcoat;
		if ( material.clearcoatMap != - 1 ) {

			vec3 uvPrime = material.clearcoatMapTransform * vec3( uv, 1 );
			clearcoat *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatMap ) ).r;

		}

		// clearcoatRoughness
		float clearcoatRoughness = material.clearcoatRoughness;
		if ( material.clearcoatRoughnessMap != - 1 ) {

			vec3 uvPrime = material.clearcoatRoughnessMapTransform * vec3( uv, 1 );
			clearcoatRoughness *= texture2D( textures, vec3( uvPrime.xy, material.clearcoatRoughnessMap ) ).g;

		}

		// clearcoatNormal
		vec3 clearcoatNormal = baseNormal;
		if ( material.clearcoatNormalMap != - 1 ) {

			vec4 tangentSample = textureSampleBarycoord(
				attributesArray,
				ATTR_TANGENT,
				surfaceHit.barycoord,
				surfaceHit.faceIndices.xyz
			);

			// some provided tangents can be malformed (0, 0, 0) causing the normal to be degenerate
			// resulting in NaNs and slow path tracing.
			if ( length( tangentSample.xyz ) > 0.0 ) {

				vec3 tangent = normalize( tangentSample.xyz );
				vec3 bitangent = normalize( cross( clearcoatNormal, tangent ) * tangentSample.w );
				mat3 vTBN = mat3( tangent, bitangent, clearcoatNormal );

				vec3 uvPrime = material.clearcoatNormalMapTransform * vec3( uv, 1 );
				vec3 texNormal = texture2D( textures, vec3( uvPrime.xy, material.clearcoatNormalMap ) ).xyz * 2.0 - 1.0;
				texNormal.xy *= material.clearcoatNormalScale;
				clearcoatNormal = vTBN * texNormal;

			}

		}

		clearcoatNormal *= surfaceHit.side;

		// sheenColor
		vec3 sheenColor = material.sheenColor;
		if ( material.sheenColorMap != - 1 ) {

			vec3 uvPrime = material.sheenColorMapTransform * vec3( uv, 1 );
			sheenColor *= texture2D( textures, vec3( uvPrime.xy, material.sheenColorMap ) ).rgb;

		}

		// sheenRoughness
		float sheenRoughness = material.sheenRoughness;
		if ( material.sheenRoughnessMap != - 1 ) {

			vec3 uvPrime = material.sheenRoughnessMapTransform * vec3( uv, 1 );
			sheenRoughness *= texture2D( textures, vec3( uvPrime.xy, material.sheenRoughnessMap ) ).a;

		}

		// iridescence
		float iridescence = material.iridescence;
		if ( material.iridescenceMap != - 1 ) {

			vec3 uvPrime = material.iridescenceMapTransform * vec3( uv, 1 );
			iridescence *= texture2D( textures, vec3( uvPrime.xy, material.iridescenceMap ) ).r;

		}

		// iridescence thickness
		float iridescenceThickness = material.iridescenceThicknessMaximum;
		if ( material.iridescenceThicknessMap != - 1 ) {

			vec3 uvPrime = material.iridescenceThicknessMapTransform * vec3( uv, 1 );
			float iridescenceThicknessSampled = texture2D( textures, vec3( uvPrime.xy, material.iridescenceThicknessMap ) ).g;
			iridescenceThickness = mix( material.iridescenceThicknessMinimum, material.iridescenceThicknessMaximum, iridescenceThicknessSampled );

		}

		iridescence = iridescenceThickness == 0.0 ? 0.0 : iridescence;

		// specular color
		vec3 specularColor = material.specularColor;
		if ( material.specularColorMap != - 1 ) {

			vec3 uvPrime = material.specularColorMapTransform * vec3( uv, 1 );
			specularColor *= texture2D( textures, vec3( uvPrime.xy, material.specularColorMap ) ).rgb;

		}

		// specular intensity
		float specularIntensity = material.specularIntensity;
		if ( material.specularIntensityMap != - 1 ) {

			vec3 uvPrime = material.specularIntensityMapTransform * vec3( uv, 1 );
			specularIntensity *= texture2D( textures, vec3( uvPrime.xy, material.specularIntensityMap ) ).a;

		}

		surf.volumeParticle = false;

		surf.faceNormal = surfaceHit.faceNormal;
		surf.normal = normal;

		surf.metalness = metalness;
		surf.color = albedo.rgb;
		surf.emission = emission;

		surf.ior = material.ior;
		surf.transmission = transmission;
		surf.thinFilm = material.thinFilm;
		surf.attenuationColor = material.attenuationColor;
		surf.attenuationDistance = material.attenuationDistance;

		surf.clearcoatNormal = clearcoatNormal;
		surf.clearcoat = clearcoat;

		surf.sheen = material.sheen;
		surf.sheenColor = sheenColor;

		surf.iridescence = iridescence;
		surf.iridescenceIor = material.iridescenceIor;
		surf.iridescenceThickness = iridescenceThickness;

		surf.specularColor = specularColor;
		surf.specularIntensity = specularIntensity;

		// apply perceptual roughness factor from gltf. sheen perceptual roughness is
		// applied by its brdf function
		// https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html#microfacet-surfaces
		surf.roughness = roughness * roughness;
		surf.clearcoatRoughness = clearcoatRoughness * clearcoatRoughness;
		surf.sheenRoughness = sheenRoughness;

		// frontFace is used to determine transmissive properties and PDF. If no transmission is used
		// then we can just always assume this is a front face.
		surf.frontFace = surfaceHit.side == 1.0 || transmission == 0.0;
		surf.eta = material.thinFilm || surf.frontFace ? 1.0 / material.ior : material.ior;
		surf.f0 = iorRatioToF0( surf.eta );

		// Compute the filtered roughness value to use during specular reflection computations.
		// The accumulated roughness value is scaled by a user setting and a "magic value" of 5.0.
		// If we're exiting something transmissive then scale the factor down significantly so we can retain
		// sharp internal reflections
		surf.filteredRoughness = applyFilteredGlossy( surf.roughness, accumulatedRoughness );
		surf.filteredClearcoatRoughness = applyFilteredGlossy( surf.clearcoatRoughness, accumulatedRoughness );

		// get the normal frames
		surf.normalBasis = getBasisFromNormal( surf.normal );
		surf.normalInvBasis = inverse( surf.normalBasis );

		surf.clearcoatBasis = getBasisFromNormal( surf.clearcoatNormal );
		surf.clearcoatInvBasis = inverse( surf.clearcoatBasis );

		return HIT_SURFACE;

	}
`,rl=`

	struct Ray {

		vec3 origin;
		vec3 direction;

	};

	struct SurfaceHit {

		uvec4 faceIndices;
		vec3 barycoord;
		vec3 faceNormal;
		float side;
		float dist;

	};

	struct RenderState {

		bool firstRay;
		bool transmissiveRay;
		bool isShadowRay;
		float accumulatedRoughness;
		int transmissiveTraversals;
		int traversals;
		uint depth;
		vec3 throughputColor;
		Material fogMaterial;

	};

	RenderState initRenderState() {

		RenderState result;
		result.firstRay = true;
		result.transmissiveRay = true;
		result.isShadowRay = false;
		result.accumulatedRoughness = 0.0;
		result.transmissiveTraversals = 0;
		result.traversals = 0;
		result.throughputColor = vec3( 1.0 );
		result.depth = 0u;
		result.fogMaterial.fogVolume = false;
		return result;

	}

`,il=`

	#define NO_HIT 0
	#define SURFACE_HIT 1
	#define LIGHT_HIT 2
	#define FOG_HIT 3

	// Passing the global variable 'lights' into this function caused shader program errors.
	// So global variables like 'lights' and 'bvh' were moved out of the function parameters.
	// For more information, refer to: https://github.com/gkjohnson/three-gpu-pathtracer/pull/457
	int traceScene(
		Ray ray, Material fogMaterial, inout SurfaceHit surfaceHit
	) {

		int result = NO_HIT;
		bool hit = bvhIntersectFirstHit( bvh, ray.origin, ray.direction, surfaceHit.faceIndices, surfaceHit.faceNormal, surfaceHit.barycoord, surfaceHit.side, surfaceHit.dist );

		#if FEATURE_FOG

		if ( fogMaterial.fogVolume ) {

			// offset the distance so we don't run into issues with particles on the same surface
			// as other objects
			float particleDist = intersectFogVolume( fogMaterial, rand( 1 ) );
			if ( particleDist + RAY_OFFSET < surfaceHit.dist ) {

				surfaceHit.side = 1.0;
				surfaceHit.faceNormal = normalize( - ray.direction );
				surfaceHit.dist = particleDist;
				return FOG_HIT;

			}

		}

		#endif

		if ( hit ) {

			result = SURFACE_HIT;

		}

		return result;

	}

`,al=class extends Es{onBeforeRender(){this.setDefine(`FEATURE_DOF`,this.physicalCamera.bokehSize===0?0:1),this.setDefine(`FEATURE_BACKGROUND_MAP`,+!!this.backgroundMap),this.setDefine(`FEATURE_FOG`,+!!this.materials.features.isUsed(`FOG`))}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:47},uniforms:{resolution:{value:new Et},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new Is},cameraWorldMatrix:{value:new W},invProjectionMatrix:{value:new W},bvh:{value:new Po},attributesArray:{value:new ac},materialIndexAttribute:{value:new Mo},materials:{value:new mc},textures:{value:new vc().texture},lights:{value:new nc},iesProfiles:{value:new vc(360,180,{type:at,wrapS:jt,wrapT:jt}).texture},environmentIntensity:{value:1},environmentRotation:{value:new W},envMapInfo:{value:new Vs},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new W},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new wc},stratifiedOffsetTexture:{value:new jc(64,1)}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vec4 mvPosition = vec4( position, 1.0 );
					mvPosition = modelViewMatrix * mvPosition;
					gl_Position = projectionMatrix * mvPosition;

					vUv = uv;

				}

			`,fragmentShader:`
				#define RAY_OFFSET 1e-4
				#define INFINITY 1e20

				precision highp isampler2D;
				precision highp usampler2D;
				precision highp sampler2DArray;
				vec4 envMapTexelToLinear( vec4 a ) { return a; }
				#include <common>

				// bvh intersection
				${Lo}
				${zo}
				${Ro}

				// uniform structs
				${Mc}
				${Pc}
				${Nc}
				${Fc}
				${Ic}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${Kc}

				#elif RANDOM_TYPE == 1 	// Sobol

					${Gc}
					${As}
					${Ms}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${Gc}

					// Using the sobol functions seems to break the the compiler on MacOS
					// - specifically the "sobolReverseBits" function.
					uint sobolPixelIndex = 0u;
					uint sobolPathIndex = 0u;
					uint sobolBounceIndex = 0u;

					#define rand(v) pcgRand()
					#define rand2(v) pcgRand2()
					#define rand3(v) pcgRand3()
					#define rand4(v) pcgRand4()

				#endif

				// common
				${Uc}
				${Bc}
				${Wc}
				${Vc}
				${Hc}

				// environment
				uniform EquirectHdrInfo envMapInfo;
				uniform mat4 environmentRotation;
				uniform float environmentIntensity;

				// lighting
				uniform sampler2DArray iesProfiles;
				uniform LightsInfo lights;

				// background
				uniform float backgroundBlur;
				uniform float backgroundAlpha;
				#if FEATURE_BACKGROUND_MAP

				uniform sampler2D backgroundMap;
				uniform mat4 backgroundRotation;
				uniform float backgroundIntensity;

				#endif

				// camera
				uniform mat4 cameraWorldMatrix;
				uniform mat4 invProjectionMatrix;
				#if FEATURE_DOF

				uniform PhysicalCamera physicalCamera;

				#endif

				// geometry
				uniform sampler2DArray attributesArray;
				uniform usampler2D materialIndexAttribute;
				uniform sampler2D materials;
				uniform sampler2DArray textures;
				uniform BVH bvh;

				// path tracer
				uniform int bounces;
				uniform int transmissiveBounces;
				uniform float filterGlossyFactor;
				uniform int seed;

				// image
				uniform vec2 resolution;
				uniform float opacity;

				varying vec2 vUv;

				// globals
				mat3 envRotation3x3;
				mat3 invEnvRotation3x3;
				float lightsDenom;

				// sampling
				${zc}
				${Lc}
				${Rc}

				${Qc}
				${Yc}
				${Zc}
				${Xc}
				${Jc}
				${qc}

				float applyFilteredGlossy( float roughness, float accumulatedRoughness ) {

					return clamp(
						max(
							roughness,
							accumulatedRoughness * filterGlossyFactor * 5.0 ),
						0.0,
						1.0
					);

				}

				vec3 sampleBackground( vec3 direction, vec2 uv ) {

					vec3 sampleDir = sampleHemisphere( direction, uv ) * 0.5 * backgroundBlur;

					#if FEATURE_BACKGROUND_MAP

					sampleDir = normalize( mat3( backgroundRotation ) * direction + sampleDir );
					return backgroundIntensity * sampleEquirectColor( backgroundMap, sampleDir );

					#else

					sampleDir = normalize( envRotation3x3 * direction + sampleDir );
					return environmentIntensity * sampleEquirectColor( envMapInfo.map, sampleDir );

					#endif

				}

				${rl}
				${el}
				${il}
				${$c}
				${tl}
				${nl}

				void main() {

					// init
					rng_initialize( gl_FragCoord.xy, seed );
					sobolPixelIndex = ( uint( gl_FragCoord.x ) << 16 ) | uint( gl_FragCoord.y );
					sobolPathIndex = uint( seed );

					// get camera ray
					Ray ray = getCameraRay();

					// inverse environment rotation
					envRotation3x3 = mat3( environmentRotation );
					invEnvRotation3x3 = inverse( envRotation3x3 );
					lightsDenom =
						( environmentIntensity == 0.0 || envMapInfo.totalSum == 0.0 ) && lights.count != 0u ?
							float( lights.count ) :
							float( lights.count + 1u );

					// final color
					gl_FragColor = vec4( 0, 0, 0, 1 );

					// surface results
					SurfaceHit surfaceHit;
					ScatterRecord scatterRec;

					// path tracing state
					RenderState state = initRenderState();
					state.transmissiveTraversals = transmissiveBounces;
					#if FEATURE_FOG

					state.fogMaterial.fogVolume = bvhIntersectFogVolumeHit(
						ray.origin, - ray.direction,
						materialIndexAttribute, materials,
						state.fogMaterial
					);

					#endif

					for ( int i = 0; i < bounces; i ++ ) {

						sobolBounceIndex ++;

						state.depth ++;
						state.traversals = bounces - i;
						state.firstRay = i == 0 && state.transmissiveTraversals == transmissiveBounces;

						int hitType = traceScene( ray, state.fogMaterial, surfaceHit );

						// check if we intersect any lights and accumulate the light contribution
						// TODO: we can add support for light surface rendering in the else condition if we
						// add the ability to toggle visibility of the the light
						if ( ! state.firstRay && ! state.transmissiveRay ) {

							LightRecord lightRec;
							float lightDist = hitType == NO_HIT ? INFINITY : surfaceHit.dist;
							for ( uint i = 0u; i < lights.count; i ++ ) {

								if (
									intersectLightAtIndex( lights.tex, ray.origin, ray.direction, i, lightRec ) &&
									lightRec.dist < lightDist
								) {

									#if FEATURE_MIS

									// weight the contribution
									// NOTE: Only area lights are supported for forward sampling and can be hit
									float misWeight = misHeuristic( scatterRec.pdf, lightRec.pdf / lightsDenom );
									gl_FragColor.rgb += lightRec.emission * state.throughputColor * misWeight;

									#else

									gl_FragColor.rgb += lightRec.emission * state.throughputColor;

									#endif

								}

							}

						}

						if ( hitType == NO_HIT ) {

							if ( state.firstRay || state.transmissiveRay ) {

								gl_FragColor.rgb += sampleBackground( ray.direction, rand2( 2 ) ) * state.throughputColor;
								gl_FragColor.a = backgroundAlpha;

							} else {

								#if FEATURE_MIS

								// get the PDF of the hit envmap point
								vec3 envColor;
								float envPdf = sampleEquirect( envRotation3x3 * ray.direction, envColor );
								envPdf /= lightsDenom;

								// and weight the contribution
								float misWeight = misHeuristic( scatterRec.pdf, envPdf );
								gl_FragColor.rgb += environmentIntensity * envColor * state.throughputColor * misWeight;

								#else

								gl_FragColor.rgb +=
									environmentIntensity *
									sampleEquirectColor( envMapInfo.map, envRotation3x3 * ray.direction ) *
									state.throughputColor;

								#endif

							}
							break;

						}

						uint materialIndex = uTexelFetch1D( materialIndexAttribute, surfaceHit.faceIndices.x ).r;
						Material material = readMaterialInfo( materials, materialIndex );

						#if FEATURE_FOG

						if ( hitType == FOG_HIT ) {

							material = state.fogMaterial;
							state.accumulatedRoughness += 0.2;

						} else if ( material.fogVolume ) {

							state.fogMaterial = material;
							state.fogMaterial.fogVolume = surfaceHit.side == 1.0;

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );

							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );
							continue;

						}

						#endif

						// early out if this is a matte material
						if ( material.matte && state.firstRay ) {

							gl_FragColor = vec4( 0.0 );
							break;

						}

						// if we've determined that this is a shadow ray and we've hit an item with no shadow casting
						// then skip it
						if ( ! material.castShadow && state.isShadowRay ) {

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						SurfaceRecord surf;
						if (
							getSurfaceRecord(
								material, surfaceHit, attributesArray, state.accumulatedRoughness,
								surf
							) == SKIP_SURFACE
						) {

							// only allow a limited number of transparency discards otherwise we could
							// crash the context with too long a loop.
							i -= sign( state.transmissiveTraversals );
							state.transmissiveTraversals -= sign( state.transmissiveTraversals );

							ray.origin = stepRayOrigin( ray.origin, ray.direction, - surfaceHit.faceNormal, surfaceHit.dist );
							continue;

						}

						scatterRec = bsdfSample( - ray.direction, surf );
						state.isShadowRay = scatterRec.specularPdf < rand( 4 );

						bool isBelowSurface = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal ) < 0.0;
						vec3 hitPoint = stepRayOrigin( ray.origin, ray.direction, isBelowSurface ? - surf.faceNormal : surf.faceNormal, surfaceHit.dist );

						// next event estimation
						#if FEATURE_MIS

						gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );

						#endif

						// accumulate a roughness value to offset diffuse, specular, diffuse rays that have high contribution
						// to a single pixel resulting in fireflies
						// TODO: handle transmissive surfaces
						if ( ! surf.volumeParticle && ! isBelowSurface ) {

							// determine if this is a rough normal or not by checking how far off straight up it is
							vec3 halfVector = normalize( - ray.direction + scatterRec.direction );
							state.accumulatedRoughness += max(
								sin( acosApprox( dot( halfVector, surf.normal ) ) ),
								sin( acosApprox( dot( halfVector, surf.clearcoatNormal ) ) )
							);

							state.transmissiveRay = false;

						}

						// accumulate emissive color
						gl_FragColor.rgb += ( surf.emission * state.throughputColor );

						// skip the sample if our PDF or ray is impossible
						if ( scatterRec.pdf <= 0.0 || ! isDirectionValid( scatterRec.direction, surf.normal, surf.faceNormal ) ) {

							break;

						}

						// if we're bouncing around the inside a transmissive material then decrement
						// perform this separate from a bounce
						bool isTransmissiveRay = ! surf.volumeParticle && dot( scatterRec.direction, surf.faceNormal * surfaceHit.side ) < 0.0;
						if ( ( isTransmissiveRay || isBelowSurface ) && state.transmissiveTraversals > 0 ) {

							state.transmissiveTraversals --;
							i --;

						}

						//

						// handle throughput color transformation
						// attenuate the throughput color by the medium color
						if ( ! surf.frontFace ) {

							state.throughputColor *= transmissionAttenuation( surfaceHit.dist, surf.attenuationColor, surf.attenuationDistance );

						}

						#if FEATURE_RUSSIAN_ROULETTE

						// russian roulette path termination
						// https://www.arnoldrenderer.com/research/physically_based_shader_design_in_arnold.pdf
						uint minBounces = 3u;
						float depthProb = float( state.depth < minBounces );

						float rrProb = luminance( state.throughputColor * scatterRec.color / scatterRec.pdf );
						rrProb /= luminance( state.throughputColor );
						rrProb = sqrt( rrProb );
						rrProb = max( rrProb, depthProb );
						rrProb = min( rrProb, 1.0 );
						if ( rand( 8 ) > rrProb ) {

							break;

						}

						// perform sample clamping here to avoid bright pixels
						state.throughputColor *= min( 1.0 / rrProb, 20.0 );

						#endif

						// adjust the throughput and discard and exit if we find discard the sample if there are any NaNs
						state.throughputColor *= scatterRec.color / scatterRec.pdf;
						if ( any( isnan( state.throughputColor ) ) || any( isinf( state.throughputColor ) ) ) {

							break;

						}

						//

						// prepare for next ray
						ray.direction = scatterRec.direction;
						ray.origin = hitPoint;

					}

					gl_FragColor.a *= opacity;

					#if DEBUG_MODE == 1

					// output the number of rays checked in the path and number of
					// transmissive rays encountered.
					gl_FragColor.rgb = vec3(
						float( state.depth ),
						transmissiveBounces - state.transmissiveTraversals,
						0.0
					);
					gl_FragColor.a = 1.0;

					#endif

				}

			`}),this.setValues(e)}};function*ol(){let{_renderer:e,_fsQuad:t,_blendQuad:n,_primaryTarget:r,_blendTargets:i,_sobolTarget:a,_subframe:o,alpha:s,material:c}=this,l=new mt,u=new mt,d=n.material,[f,p]=i;for(;;){s?(d.opacity=this._opacityFactor/(this.samples+1),c.blending=0,c.opacity=1):(c.opacity=this._opacityFactor/(this.samples+1),c.blending=1);let[i,m,h,g]=o,_=r.width,v=r.height;c.resolution.set(_*h,v*g),c.sobolTexture=a.texture,c.stratifiedTexture.init(20,c.bounces+c.transmissiveBounces+5),c.stratifiedTexture.next(),c.seed++;let y=this.tiles.x||1,b=this.tiles.y||1,x=y*b,S=Math.ceil(_*h),C=Math.ceil(v*g),w=Math.floor(i*_),T=Math.floor(m*v),E=Math.ceil(S/y),D=Math.ceil(C/b);for(let i=0;i<b;i++)for(let a=0;a<y;a++){let o=e.getRenderTarget(),c=e.autoClear,m=e.getScissorTest();e.getScissor(l),e.getViewport(u);let h=a,g=i;if(!this.stableTiles){let e=this._currentTile%(y*b);h=e%y,g=~~(e/y),this._currentTile=e+1}let _=b-g-1;r.scissor.set(w+h*E,T+_*D,Math.min(E,S-h*E),Math.min(D,C-_*D)),r.viewport.set(w,T,S,C),e.setRenderTarget(r),e.setScissorTest(!0),e.autoClear=!1,t.render(e),e.setViewport(u),e.setScissor(l),e.setScissorTest(m),e.setRenderTarget(o),e.autoClear=c,s&&(d.target1=f.texture,d.target2=r.texture,e.setRenderTarget(p),n.render(e),e.setRenderTarget(o)),this.samples+=1/x,a===y-1&&i===b-1&&(this.samples=Math.round(this.samples)),yield}[f,p]=[p,f]}}var sl=new bt,cl=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener(`recompilation`,this._compileFunction),e.addEventListener(`recompilation`,this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new Et(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new mt(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Ts(new al),this._blendQuad=new Ts(new Ds),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Ps().generate(e),this._primaryTarget=new nn(1,1,{format:Ze,type:tn,magFilter:U,minFilter:U}),this._blendTargets=[new nn(1,1,{format:Ze,type:tn,magFilter:U,minFilter:U}),new nn(1,1,{format:Ze,type:tn,magFilter:U,minFilter:U})],this._compileFunction=()=>{let e=this.compileMaterial(this._fsQuad._mesh);e.then(()=>{this._compilePromise===e&&(this._compilePromise=null)}),this._compilePromise=e},this.material.addEventListener(`recompilation`,this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let n=0;e.projectionMatrix.elements[15]>0&&(n=1),e.isEquirectCamera&&(n=2),t.setDefine(`CAMERA_TYPE`,n),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),(this._primaryTarget.width!==e||this._primaryTarget.height!==t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:n}=this,r=e.getRenderTarget(),i=e.getClearAlpha();e.getClearColor(sl),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(sl,i),e.setRenderTarget(r),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),this.isCompiling||(this._task||=ol.call(this),this._task.next())}},ll=new Et,ul=new Et,dl=new Gt,fl=new bt,pl=class extends zt{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,Ze,at,303,St,jt,kt,kt),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:n}=this.image;for(let r=0;r<t;r++)for(let i=0;i<n;i++){ul.set(t,n),ll.set(r/t,i/n),ll.x-=.5,ll.y=1-ll.y,dl.theta=ll.x*2*Math.PI,dl.phi=ll.y*Math.PI,dl.radius=1,this.generationCallback(dl,ll,ul,fl);let a=4*(i*t+r);e[a+0]=Nt.toHalfFloat(fl.r),e[a+1]=Nt.toHalfFloat(fl.g),e[a+2]=Nt.toHalfFloat(fl.b),e[a+3]=Nt.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}},ml=new q,hl=class extends pl{constructor(e=512){super(e,e),this.topColor=new bt().set(16777215),this.bottomColor=new bt().set(0),this.exponent=2,this.generationCallback=(e,t,n,r)=>{ml.setFromSpherical(e);let i=ml.y*.5+.5;r.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}},gl=class extends Ut{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform float opacity;
				varying vec2 vUv;

				vec4 clampedTexelFatch( sampler2D map, ivec2 px, int lod ) {

					vec4 res = texelFetch( map, ivec2( px.x, px.y ), 0 );

					#if defined( TONE_MAPPING )

					res.xyz = toneMapping( res.xyz );

					#endif

			  		return linearToOutputTexel( res );

				}

				void main() {

					vec2 size = vec2( textureSize( map, 0 ) );
					vec2 pxUv = vUv * size;
					vec2 pxCurr = floor( pxUv );
					vec2 pxFrac = fract( pxUv ) - 0.5;
					vec2 pxOffset;
					pxOffset.x = pxFrac.x > 0.0 ? 1.0 : - 1.0;
					pxOffset.y = pxFrac.y > 0.0 ? 1.0 : - 1.0;

					vec2 pxNext = clamp( pxOffset + pxCurr, vec2( 0.0 ), size - 1.0 );
					vec2 alpha = abs( pxFrac );

					vec4 p1 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxCurr.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxCurr.y ), 0 ),
						alpha.x
					);

					vec4 p2 = mix(
						clampedTexelFatch( map, ivec2( pxCurr.x, pxNext.y ), 0 ),
						clampedTexelFatch( map, ivec2( pxNext.x, pxNext.y ), 0 ),
						alpha.x
					);

					gl_FragColor = mix( p1, p2, alpha.y );
					gl_FragColor.a *= opacity;
					#include <premultiplied_alpha_fragment>

				}
			`}),this.setValues(e)}},_l=class extends Ut{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`
				#define ENVMAP_TYPE_CUBE_UV

				uniform samplerCube envMap;
				uniform float flipEnvMap;
				varying vec2 vUv;

				#include <common>
				#include <cube_uv_reflection_fragment>

				${Wc}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},vl=class{constructor(e){this._renderer=e,this._quad=new Ts(new _l)}generate(e,t=null,n=null){if(!e.isCubeTexture)throw Error(`CubeToEquirectMaterial: Source can only be cube textures.`);let r=e.images[0],i=this._renderer,a=this._quad;t===null&&(t=4*r.height),n===null&&(n=2*r.height);let o=new nn(t,n,{type:tn,colorSpace:r.colorSpace}),s=r.height,c=Math.log2(s)-2,l=1/s,u=1/(3*Math.max(2**c,112));a.material.defines.CUBEUV_MAX_MIP=`${c}.0`,a.material.defines.CUBEUV_TEXEL_WIDTH=u,a.material.defines.CUBEUV_TEXEL_HEIGHT=l,a.material.uniforms.envMap.value=e,a.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,a.material.needsUpdate=!0;let d=i.getRenderTarget(),f=i.autoClear;i.autoClear=!0,i.setRenderTarget(o),a.render(i),i.setRenderTarget(d),i.autoClear=f;let p=new Uint16Array(t*n*4),m=new Float32Array(t*n*4);i.readRenderTargetPixels(o,0,0,t,n,m),o.dispose();for(let e=0,t=m.length;e<t;e++)p[e]=Nt.toHalfFloat(m[e]);let h=new zt(p,t,n,Ze,at);return h.minFilter=$e,h.magFilter=kt,h.wrapS=St,h.wrapT=St,h.mapping=303,h.needsUpdate=!0,h}dispose(){this._quad.dispose()}};function yl(e){return e.extensions.get(`EXT_float_blend`)}var bl=new Et,xl=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine(`FEATURE_MIS`,+!!e)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn(`WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.`),this._renderer=e,this._generator=new Ss,this._pathTracer=new cl(e),this._queueReset=!1,this._clock=new Jt,this._compilePromise=null,this._lowResPathTracer=new cl(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Ts(new gl({map:null,transparent:!0,blending:0,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new Et(1024,1024),this.rasterizeSceneCallback=(e,t)=>{this._renderer.render(e,t)},this.renderToCanvasCallback=(e,t,n)=>{let r=t.autoClear;t.autoClear=!1,n.render(t),t.autoClear=r},this.setScene(new It,new Ye)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,n={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let r=this._generator;if(r.setObjects(e),this._buildAsync)return r.generateAsync(n.onProgress).then(n=>this._updateFromResults(e,t,n));{let n=r.generate();return this._updateFromResults(e,t,n)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,n=this._materials,r=this.textureSize,i=uc(n);e.textures.setTextures(t,i,r.x,r.y),e.materials.updateFrom(n,i),this.reset()}updateLights(){let e=this.scene,t=this._renderer,n=this._pathTracer.material,r=dc(e),i=lc(r);n.lights.updateFrom(r,i),n.iesProfiles.setTextures(t,i),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&=(this._internalBackground.dispose(),null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new hl(16);let n=this._colorBackground;n.topColor.equals(e.background)||(n.topColor.set(e.background),n.bottomColor.set(e.background),n.update()),t.backgroundMap=n,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let n=new vl(this._renderer).generate(e.background);this._internalBackground=n,t.backgroundMap=n,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment===null?0:e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null){if(e.environment.isCubeTexture){let n=new vl(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(n)}else t.envMapInfo.updateFrom(e.environment)}this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,n){let{materials:r,geometry:i,bvh:a,bvhChanged:o,needsMaterialIndexUpdate:s}=n;this._materials=r;let c=this._pathTracer.material;return o&&(c.bvh.updateFrom(a),c.attributesArray.updateFrom(i.attributes.normal,i.attributes.tangent,i.attributes.uv,i.attributes.color)),s&&c.materialIndexAttribute.updateFrom(i.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),n}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,n=this._renderer,r=this._clock,i=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,i.material.opacity=0,r.start());let a=r.getDelta()*1e3,o=r.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=o&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!yl(n),e.alpha=t.alpha,this.renderToCanvas){let n=this._renderer,r=this.minSamples;if(o>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration===0?i.material.opacity=1:i.material.opacity=Math.min(i.material.opacity+a/this.fadeDuration,1)),!this.enablePathTracing||this.samples<r||i.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let r=i.material.opacity;i.material.opacity=1-i.material.opacity,i.material.map=e.target.texture,i.render(n),i.material.opacity=r}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&i.material.opacity>0&&(i.material.opacity<1&&(i.material.blending=this.dynamicLowRes?2:1),i.material.map=t.target.texture,this.renderToCanvasCallback(t.target,n,i),i.material.blending=0)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(bl);let e=Math.floor(this.renderScale*bl.x),t=Math.floor(this.renderScale*bl.y);if(this._pathTracer.getSize(bl),bl.x!==e||bl.y!==t){let n=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*n),Math.floor(t*n))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}},Z=sn(),Sl=1600,Cl=1e3,wl=250;function Tl(e){let t=new It;e.updateWorldMatrix(!0,!0);let n=new Map;e.traverseVisible(e=>{if(!(e instanceof G))return;let r=e.material;if(r.transparent&&r.opacity===0)return;let i=n.get(r);if(!i){if(i=r,r instanceof rn&&r.emissiveIntensity>0&&!r.emissive.equals(new bt(0,0,0))){let e=r.clone();e.emissive.set(0),i=e}r.transparent&&r instanceof rn&&(i=new it({color:16777215,transmission:1,roughness:.02,ior:1.5,thickness:6})),n.set(r,i)}let a=new G(e.geometry,i);a.matrixAutoUpdate=!1,a.matrix.copy(e.matrixWorld),a.matrixWorld.copy(e.matrixWorld),t.add(a)});let r=new hl;return r.topColor.set(16777215),r.bottomColor.set(9076592),r.update(),t.environment=r,t.background=new bt(16052716),t}function El(e){let t=(0,Y.useRef)(null);le(t,e.onClose);let n=(0,Y.useRef)(null),[r,i]=(0,Y.useState)(0),[a,o]=(0,Y.useState)(null),s=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let t;try{t=new Ft({antialias:!1,preserveDrawingBuffer:!0})}catch{o(`This computer's graphics can't make a render.`);return}t.setPixelRatio(1),t.setSize(Sl,Cl,!1),t.toneMapping=4,t.domElement.className=`render-picture`,n.current.appendChild(t.domElement),s.current=t.domElement;let r=Tl(e.content),a=e.camera.clone();a.aspect=Sl/Cl,a.updateProjectionMatrix();let c=new xl(t);c.renderScale=1,c.tiles.set(2,2),c.minSamples=1,c.bounces=6,c.setScene(r,a);let l=0,u=()=>{c.samples<wl&&(c.renderSample(),i(Math.floor(c.samples)),l=requestAnimationFrame(u))};u();let d=en(`Render`,t,null,{stop:()=>{cancelAnimationFrame(l),l=0},redraw:()=>{l||u()}});return()=>{cancelAnimationFrame(l),d.release(),c.dispose(),t.dispose(),t.forceContextLoss(),t.domElement.remove()}},[e.content,e.camera]),(0,Z.jsx)(`div`,{className:`modal-back`,onPointerDown:t=>t.target===t.currentTarget&&e.onClose(),children:(0,Z.jsxs)(`div`,{ref:t,tabIndex:-1,"aria-modal":`true`,className:`modal render`,role:`dialog`,"aria-label":`Render`,children:[(0,Z.jsxs)(`div`,{className:`render-head`,children:[(0,Z.jsx)(`strong`,{children:`Render`}),(0,Z.jsx)(`span`,{className:`muted`,children:a??(r>=wl?`Done`:`Clearing up… ${Math.round(r/wl*100)}%`)}),(0,Z.jsx)(`span`,{className:`grow`}),(0,Z.jsx)(`button`,{onClick:()=>{s.current?.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`CabinetCAD render.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)},`image/png`)},disabled:r<20,children:`Save picture`}),(0,Z.jsx)(`button`,{onClick:e.onClose,children:`Close`})]}),(0,Z.jsx)(`div`,{ref:n,className:`render-host`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Real light on the cabinets you drew, from where the 3D view is looking. The first time it can take half a minute to start; then it clears up over a minute or two. Turn the 3D view and press Render again for another angle. Colors on screen are close, not exact.`})]})})}function Dl(e,t){let n=t=>{let n=new Ht;return e.updateMatrixWorld(!0),e.traverse(e=>{e.userData[t]&&e.isMesh&&n.expandByObject(e)}),n.isEmpty()?null:n},r=t?[`designId`,`cabinetId`]:[`cabinetId`,`designId`];for(let e of r){let t=n(e);if(t)return{box:t,what:e===`designId`?`shapes`:`cabinets`}}return null}var Ol=.8;function kl(e,t,n,r={}){let i=t.getCenter(new q),a=Math.max(t.getSize(new q).length()/2,r.minRadius??200),o=new q(i.x,Math.max(i.y,r.minTargetHeight??0),i.z),s=n.clone().normalize(),c=e.clone(),l=c.fov*Math.PI/180,u=2*Math.atan(Math.tan(l/2)*(c.aspect||1)),d=e=>{c.position.copy(o).addScaledVector(s,e),c.lookAt(o),c.updateMatrixWorld()},f=[];for(let e of[t.min.x,t.max.x])for(let n of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])f.push(new q(e,n,r));let p=()=>Math.max(...f.map(e=>{let t=e.clone().project(c);return Math.max(Math.abs(t.x),Math.abs(t.y))})),m=a/Math.sin(Math.min(l,u)/2)*1.05,h=!r.alwaysFill&&t.getSize(new q).length()/2<a;d(m);for(let e=0;e<6&&!h;e++){let e=p();if(!(e>.05)||Math.abs(e-Ol)<.03)break;m*=Math.min(1.6,Math.max(.5,e/Ol)),d(m)}return{position:c.position.clone(),target:o}}var Al=new WeakMap;function jl(e){let t=e.triangles.length/3,n=new Float32Array(t*9);for(let r=0;r<t;r++)[0,2,1].forEach((t,i)=>{let a=e.triangles[r*3+t];n[(r*3+i)*3]=e.positions[a*3],n[(r*3+i)*3+1]=e.positions[a*3+2],n[(r*3+i)*3+2]=e.positions[a*3+1]});let r=new Lt;return r.setAttribute(`position`,new K(n,3)),r.computeVertexNormals(),r.computeBoundingSphere(),{position:r.getAttribute(`position`),normal:r.getAttribute(`normal`),sphere:r.boundingSphere,edges:null}}function Ml(e){let t=new Lt;return t.setAttribute(`position`,e.position),t.setAttribute(`normal`,e.normal),t.boundingSphere=e.sphere.clone(),t}function Nl(e,t){let n=Al.get(e);n||Al.set(e,n=jl(e));let r=Ml(n);if(!t)return{surface:r,edges:null};n.edges??=new Tt(r,20).getAttribute(`position`);let i=new Lt;return i.setAttribute(`position`,n.edges),{surface:r,edges:i}}function Pl(e,t,n,r,i){let a=Nl(e,!!i),o=new G(a.surface,r);o.userData.solid=e,o.position.y=n;let s=new $t;if(s.position.set(t.start.x,0,t.start.y),s.rotation.y=Math.atan2(-t.dir.y,t.dir.x),s.add(o),i){let e=new We(a.edges,i);e.position.y=n,e.raycast=()=>{},s.add(e)}return s}var Fl=.74,Il=.28;function Ll(e,t){if(!e.build)return null;let n=e.steps[0],r=t?.get(e.build.materialId)?.thickness;return!r||!n||n.kind!==`block`||n.round||n.poly||n.sweep||e.steps.some(e=>e.kind!==`block`)||n.width<=2*r||n.depth<=2*r||n.height<=2*r?null:ne(n.width,n.depth,n.height,r,e.build.open)}function Rl(e){let t=e.clone();return t instanceof rn&&(t.color=t.color.clone().multiplyScalar(Fl),t.map=null),t}function zl(e,t,n,r,i){let a=Bl(t),o=[];for(let t of e){let e=new q(t.x1-t.x0,t.z1-t.z0,t.y1-t.y0),s=new Dt(e.x,e.y,e.z),c=e.x<=e.y&&e.x<=e.z?0:e.y<=e.z?1:2,l=[0,1,2,3,4,5].map(e=>Math.floor(e/2)===c?n:r),u=new G(s,l);if(u.position.set(a.x+(t.x0+t.x1)/2,a.y+(t.z0+t.z1)/2,a.z+(t.y0+t.y1)/2),u.userData.panel=t.face,u.raycast=()=>{},o.push(u),i){let e=new We(new Tt(s),i);e.position.copy(u.position),e.raycast=()=>{},o.push(e)}}return o}function Bl(e){let t=[1/0,1/0,1/0];for(let n=0;n<e.positions.length;n+=3)for(let r=0;r<3;r++)t[r]=Math.min(t[r],e.positions[n+r]);return new q(t[0],t[2],t[1])}function Vl(e){for(let t of e.children)t instanceof G&&t.userData.solid&&(t.material=Hl),t instanceof We&&(t.visible=!1)}var Hl=new Qe({colorWrite:!1,depthWrite:!1});function Ul(e){let t=e.clone();return t.transparent=!0,t.opacity=Il,t.depthWrite=!1,t}function Wl(e){let t=new Map,n=e=>t.get(e)??(t.set(e,Ul(e)),t.get(e));e.traverse(e=>{e instanceof G&&(e.raycast=()=>{},e.castShadow=!1,e.material!==Hl&&(e.material=Array.isArray(e.material)?e.material.map(n):n(e.material)))})}function Gl(e,t,n,r,i=!1){return!e||t===`push`&&!i||t===`select`&&n===r}function Kl(e){let t=t=>{t.preventDefault(),e.onMenu({x:t.clientX,y:t.clientY})};return(0,Z.jsxs)(`button`,{className:`shape-name-tag`,title:`${e.name}: ${e.touch?`tap`:`right-click`} for its menu`,onContextMenu:t,onClick:e.touch?t:void 0,children:[(0,Z.jsx)(`strong`,{children:e.name}),(0,Z.jsx)(`span`,{className:`muted`,children:e.touch?`tap for its menu`:`right-click › Enter dimensions`})]})}function ql(e,t){(0,Y.useEffect)(()=>{let n=e.current,r=t?n?.querySelector(`.sketch-status`):null;if(!n||!r||typeof ResizeObserver>`u`)return;let i=()=>n.style.setProperty(`--status-h`,`${r.offsetHeight}px`),a=new ResizeObserver(i);return a.observe(r),i(),()=>{a.disconnect(),n.style.removeProperty(`--status-h`)}},[e,t])}function Jl(e){return e.holes===`shaped`?`This face has a round or shaped opening in it. Draw on it (Rectangle) to push or pull part of it.`:e.holes?.length?{holes:[...e.holes]}:{}}var Yl=e=>Gn(e.axis,e.side);function Xl(e){let t=e.design,[n,r]=(0,Y.useState)(25.4),[i,a]=(0,Y.useState)(!0),[o,c]=(0,Y.useState)(null),[l,u]=(0,Y.useState)({across:0,up:0,width:101.6,height:101.6}),d={roomId:e.roomId,designId:t.id},f=t.steps[0]?.kind===`block`&&!t.steps[0].sweep?t.steps[0]:null,p=(t,n,r)=>(0,Z.jsx)(s,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),m=e.face,h=m?m.rect.u1-m.rect.u0:0,g=m?m.rect.v1-m.rect.v0:0,_=t=>{if(!m)return;let r=i?m.rect:{u0:m.rect.u0+l.across,v0:m.rect.v0+l.up,u1:m.rect.u0+l.across+l.width,v1:m.rect.v0+l.up+l.height},a=i?Jl(m):{};if(typeof a==`string`)return c(a);e.run({name:`design.push`,inputs:{...d,axis:m.axis,side:m.side,at:m.at,rect:r,by:t*n,...a}}),e.onPushed()};return(0,Z.jsxs)(`div`,{className:`shape-card design-card`,role:`dialog`,"aria-label":t.name,children:[(0,Z.jsxs)(`div`,{className:`shape-card-head`,children:[(0,Z.jsx)(`strong`,{children:t.name}),(0,Z.jsx)(`span`,{className:`grow`}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,children:`Close`})]}),m?(0,Z.jsxs)(`div`,{className:`design-push`,children:[(0,Z.jsxs)(`div`,{children:[`The `,(0,Z.jsx)(`strong`,{children:Yl(m)}),` is picked`]}),(0,Z.jsxs)(`label`,{className:`field inline`,children:[(0,Z.jsx)(`input`,{type:`checkbox`,checked:i,onChange:e=>a(e.target.checked)}),(0,Z.jsx)(`span`,{children:`The whole face`})]}),o&&(0,Z.jsx)(`p`,{className:`muted small`,children:o}),!i&&(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[p(`Across from its left`,l.across,e=>u({...l,across:e})),p(`Up from its bottom`,l.up,e=>u({...l,up:e})),p(`Width`,l.width,e=>u({...l,width:Math.min(e,h)})),p(`Height`,l.height,e=>u({...l,height:Math.min(e,g)}))]}),p(`How far`,n,r),(0,Z.jsxs)(`div`,{className:`modal-buttons`,children:[(0,Z.jsx)(`button`,{onClick:()=>_(1),children:`Push out`}),(0,Z.jsx)(`button`,{onClick:()=>_(-1),children:`Pull in`})]})]}):(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face of it in 3D to push it out or pull it in.`}),f&&(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{children:`Size`}),(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[p(`Width`,f.width,t=>e.run({name:`design.setStep`,inputs:{...d,step:0,width:t}})),p(`Depth`,f.depth,t=>e.run({name:`design.setStep`,inputs:{...d,step:0,depth:t}})),p(`Height`,f.height,t=>e.run({name:`design.setStep`,inputs:{...d,step:0,height:t}}))]})]}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsxs)(`summary`,{children:[`Steps (`,t.steps.length,`)`]}),(0,Z.jsx)(`ol`,{className:`design-steps`,children:t.steps.map((t,n)=>(0,Z.jsxs)(`li`,{children:[er(t),t.kind===`push`&&(0,Z.jsx)(`span`,{className:`step-edit`,children:p(`Change to`,Math.abs(t.by),r=>e.run({name:`design.setStep`,inputs:{...d,step:n,by:Math.sign(t.by)*r}}))})]},n))}),t.steps.length>1&&(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.run({name:`design.dropStep`,inputs:d}),children:`Take off the last step`})]}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{children:`Where it stands`}),(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[p(`From wall 1's left end`,t.at.x,t=>e.run({name:`design.move`,inputs:{...d,x:t}})),p(`Out into the room`,t.at.y,t=>e.run({name:`design.move`,inputs:{...d,y:t}})),p(`Up off the floor`,t.at.z??0,t=>e.run({name:`design.move`,inputs:{...d,z:t}})),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Turned (degrees)`}),(0,Z.jsx)(`input`,{type:`number`,defaultValue:t.at.angle,onBlur:n=>Number.isFinite(Number(n.target.value))&&Number(n.target.value)!==t.at.angle&&e.run({name:`design.move`,inputs:{...d,angle:Number(n.target.value)}})},t.at.angle)]})]})]}),(0,Z.jsxs)(`button`,{className:`link danger`,onClick:()=>e.run({name:`design.remove`,inputs:d}),children:[`Remove `,t.name]})]})}var Zl=Cr(1/16);Cr(1/2);function Ql(e){if(e.shape===`line`){let t=[...Vn(e.pts??[e.a],!!e.b),...e.hover&&!e.b?[e.hover]:[]];return{u0:Math.min(...t.map(e=>e.u)),v0:Math.min(...t.map(e=>e.v)),u1:Math.max(...t.map(e=>e.u)),v1:Math.max(...t.map(e=>e.v))}}return e.shape===`circle`?En(e.a,xn(e.a,e.b??e.hover??e.a,Zl)):yn(e.a,e.b??e.hover??e.a)}function $l(e){let[t,n]=(0,Y.useState)({width:Cr(12),height:Cr(12)}),[r,i]=(0,Y.useState)(Cr(1)),[a,o]=(0,Y.useState)(Cr(30)),c=(t,n,r)=>(0,Z.jsx)(s,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),l=e.draft,u=l?.target,d=u?.kind===`face`?e.designs.find(e=>e.id===u.designId):void 0,f=u?.kind===`face`?`${d?.name??`the shape`}'s ${Gn(u.face.axis,u.face.side)}`:`the floor`;if(!l)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face of a shape for the first corner, or click the floor to start a new box. Then click the other corner or just type the size (12,6 Enter), then how far (1 Enter out, -1 in; on the floor, the height). It snaps to the edges and to 1/16".`});if(!l.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Rectangle on `,f]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click the other corner, or type its size:`}),c(u?.kind===`floor`?`Width (along wall 1)`:`Width`,t.width,e=>n({...t,width:e})),c(u?.kind===`floor`?`Depth (out into the room)`:`Height`,t.height,e=>n({...t,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...l,hover:null,...eu(tu(In(l.a,t.width,t.height,l.hover),u?.kind===`face`?u.face.rect:null))}),children:`Use this size`}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});let p=Ql(l);if(u?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A new box on the floor`}),c(`Width (along wall 1)`,p.u1-p.u0,t=>e.setDraft({...l,b:{u:p.u0+t,v:p.v1},a:{u:p.u0,v:p.v0}})),c(`Depth (out into the room)`,p.v1-p.v0,t=>e.setDraft({...l,b:{u:p.u1,v:p.v0+t},a:{u:p.u0,v:p.v0}})),c(`Height`,a,o),(0,Z.jsx)(`button`,{className:`primary`,disabled:p.u1-p.u0<1||p.v1-p.v0<1,onClick:()=>{e.onAddAt(p.u0,p.v0,p.u1-p.u0,p.v1-p.v0,a),e.setDraft(null)},children:`Make it a box`}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});if(u?.kind!==`face`||!d)return null;let m=u.face.rect,h=Mn(p,m),g=(t,n)=>{let r=zn({...h,[t]:n},m,t===`width`||t===`height`?`size`:`place`);e.setDraft({...l,a:{u:r.u0,v:r.v0},b:{u:r.u1,v:r.v1}})},_=nu[u.face.axis],v=p.u1-p.u0<1||p.v1-p.v0<1,y=t=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:d.id,axis:u.face.axis,side:u.face.side,at:u.face.at,rect:p,by:t*r}}),e.setDraft(null),e.onPushed(d.id)};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Rectangle on `,f]}),c(_.across,h.across,e=>g(`across`,e)),c(_.up,h.up,e=>g(`up`,e)),c(_.width,h.width,e=>g(`width`,e)),c(_.height,h.height,e=>g(`height`,e)),c(`How far`,r,i),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{disabled:v,onClick:()=>y(1),children:`Push out`}),(0,Z.jsx)(`button`,{disabled:v,onClick:()=>y(-1),children:`Pull in`})]}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]})}function eu(e){return{a:{u:e.u0,v:e.v0},b:{u:e.u1,v:e.v1}}}function tu(e,t){return t?{u0:Math.max(t.u0,e.u0),v0:Math.max(t.v0,e.v0),u1:Math.min(t.u1,e.u1),v1:Math.min(t.v1,e.v1)}:e}var nu={y:{across:`From its left edge`,up:`From its bottom edge`,width:`Width`,height:`Height`},z:{across:`From its left edge`,up:`From its back edge`,width:`Width`,height:`Depth`},x:{across:`From its back edge`,up:`From its bottom edge`,width:`Depth`,height:`Height`}};function ru(e){let[t,n]=(0,Y.useState)(Cr(2)),[r,i]=(0,Y.useState)(Cr(1/2)),[a,o]=(0,Y.useState)(Cr(30)),c=(t,n,r)=>(0,Z.jsx)(s,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),l=e.draft,u=l?.target,d=u?.kind===`face`?e.designs.find(e=>e.id===u.designId):void 0,f=u?.kind===`face`?`${d?.name??`the shape`}'s ${Gn(u.face.axis,u.face.side)}`:`the floor`,p=(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!l)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face for the center (it snaps to the middle and the edges), or the floor for a cylinder. Then click the edge or type the diameter (2 Enter), then how far (1/2 Enter out, -1/2 in).`});let m=Ql(l),h=m.u1-m.u0,g={u:(m.u0+m.u1)/2,v:(m.v0+m.v1)/2},_=t=>e.setDraft({...l,a:g,b:{u:g.u+t/2,v:g.v},hover:null});if(!l.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Circle on `,f]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click its edge, or type the diameter:`}),c(`Diameter`,t,n),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>_(t),children:`Use this size`}),p]});if(u?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A cylinder on the floor`}),c(`Diameter`,h,_),c(`Height`,a,o),(0,Z.jsx)(`button`,{className:`primary`,disabled:h<1,onClick:()=>{e.onAddAt(m.u0,m.v0,h,h,a,!0),e.setDraft(null)},children:`Make it a cylinder`}),p]});if(u?.kind!==`face`||!d)return null;let v=u.face.rect,y=u.face.axis===`z`?[`Center from its left edge`,`Center from its back edge`]:u.face.axis===`x`?[`Center from its back edge`,`Center from its bottom edge`]:[`Center from its left edge`,`Center from its bottom edge`],b=(t,n)=>e.setDraft({...l,a:{u:t,v:n},b:{u:t+h/2,v:n}}),x=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:d.id,axis:u.face.axis,side:u.face.side,at:u.face.at,rect:En(g,h/2),by:t,round:!0,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(d.id)},S=mr(lr(d.steps)),C=S?2*Math.max(S.x1-S.x0,S.y1-S.y0,S.z1-S.z0):Cr(100);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Circle on `,f]}),c(y[0],g.u-v.u0,e=>b(v.u0+e,g.v)),c(y[1],g.v-v.v0,e=>b(g.u,v.v0+e)),c(`Diameter`,h,_),c(`How far`,r,i),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{disabled:h<1,onClick:()=>x(r),children:`Push out`}),(0,Z.jsx)(`button`,{disabled:h<1,onClick:()=>x(-r),children:`Pull in`})]}),(0,Z.jsx)(`button`,{disabled:h<1,onClick:()=>x(-C,!0),title:`A hole right through, however thick it is`,children:`Hole right through`}),p]})}function iu(e){let[t,n]=(0,Y.useState)(Cr(1)),[r,i]=(0,Y.useState)(Cr(30)),a=(t,n,r)=>(0,Z.jsx)(s,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),o=e.draft,c=o?.target,l=c?.kind===`face`?e.designs.find(e=>e.id===c.designId):void 0,u=c?.kind===`face`?`${l?.name??`the shape`}'s ${Gn(c.face.axis,c.face.side)}`:`the floor`,d=(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!o)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click point to point on a face (or the floor). Lines go square on their own near square; the arrow keys lock them (→ red, ← green, ↑ blue). Type a length and Enter for an exact one. Click the first point, or Enter, to close the shape.`});let f=o.pts??[o.a];if(!o.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Lines on `,u]}),(0,Z.jsxs)(`p`,{className:`muted small`,children:[f.length,` point`,f.length===1?``:`s`,`. `,f.length>=3?`Click the first point (or Enter) to close the shape.`:`Keep clicking; type a length and Enter for an exact one.`,o.lock?` Locked square (an arrow key again lets go).`:``]}),f.length>=3&&(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...o,b:f[0],hover:null}),children:`Close the shape`}),(0,Z.jsx)(`button`,{disabled:f.length<2,onClick:()=>e.setDraft({...o,pts:f.slice(0,-1)}),children:`Take back the last point`}),d]});if(c?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`A `,f.length,`-sided shape on the floor`]}),a(`Height`,r,i),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>{e.onAddShape(f,r),e.setDraft(null)},children:`Make it a shape`}),d]});if(c?.kind!==`face`||!l)return null;let p=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:l.id,axis:c.face.axis,side:c.face.side,at:c.face.at,poly:f,by:t,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(l.id)},m=mr(lr(l.steps)),h=m?2*Math.max(m.x1-m.x0,m.y1-m.y0,m.z1-m.z0):Cr(100);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`A `,f.length,`-sided shape on `,u]}),a(`How far`,t,n),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{onClick:()=>p(t),children:`Push out`}),(0,Z.jsx)(`button`,{onClick:()=>p(-t),children:`Pull in`})]}),(0,Z.jsx)(`button`,{onClick:()=>p(-h,!0),title:`Cut the shape right through, however thick it is`,children:`Cut right through`}),d]})}function au(e){let[t,n]=(0,Y.useState)(``),[r,i]=(0,Y.useState)(null),a=pn(e.sizes,e.inputUnit),o=()=>{let r=Nn(t);if(!r)return i(`Type a name, = and its size: leg = 28`);e.run({name:`size.set`,inputs:{name:r.name,expr:r.expr,unit:e.inputUnit}}),n(``),i(null)};return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Z.jsx)(`strong`,{children:`Sizes`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Type a name wherever a size goes (leg, leg - 3/4). Change one here and every shape using it follows.`}),a.length>0&&(0,Z.jsx)(`table`,{className:`sizes-table`,children:(0,Z.jsx)(`tbody`,{children:a.map(t=>(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`row`,children:t.name}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`input`,{"aria-label":`${t.name} is`,defaultValue:t.expr,onKeyDown:e=>{e.key===`Enter`&&e.target.blur()},onBlur:n=>{let r=n.target.value.trim();r&&r!==t.expr&&e.run({name:`size.set`,inputs:{name:t.name,expr:r,unit:e.inputUnit}})}},t.expr)}),(0,Z.jsx)(`td`,{className:`sizes-value`,children:t.value.ok?wr(t.value.mm,e.display):(0,Z.jsx)(`span`,{className:`sizes-bad`,title:t.value.error,children:`?`})}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`button`,{className:`link`,title:`Take away ${t.name} (only when nothing uses it)`,"aria-label":`Take away ${t.name}`,onClick:()=>e.run({name:`size.remove`,inputs:{name:t.name}}),children:(0,Z.jsx)(u,{name:`close`,size:14})})})]},t.name))})}),(0,Z.jsx)(`input`,{"aria-label":`A new size`,placeholder:`leg = 28`,value:t,onChange:e=>(n(e.target.value),i(null)),onKeyDown:e=>e.key===`Enter`&&o()}),r&&(0,Z.jsx)(`p`,{className:`small sizes-bad`,children:r})]})}function ou(e){return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Z.jsx)(`strong`,{children:`Dimensions`}),e.dims.length===0?(0,Z.jsx)(`p`,{className:`muted small`,children:`None yet. Dimension (D): click two points and pull the line out.`}):(0,Z.jsx)(`table`,{className:`sizes-table`,children:(0,Z.jsx)(`tbody`,{children:e.dims.map(t=>(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`row`,children:t.text}),(0,Z.jsx)(`td`,{className:`muted`,children:t.on}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`button`,{className:`link`,title:`Take this dimension away`,"aria-label":`Take away ${t.text}`,onClick:()=>e.onRemove(t.id),children:(0,Z.jsx)(u,{name:`close`,size:14})})})]},t.id))})})]})}var su={select:`Click a shape to pick it; drag on the floor to box several.`,box:`Drag a footprint, then raise it.`,line:`Click point to point; close on the first.`,arc:`Click both ends, then bulge it.`,rect:`Corner to corner on a face or the floor.`,circle:`Center, then out to the edge.`,push:`Push a face in or pull it out.`,offset:`An outline set in from a face's edges.`,follow:`Run a drawn profile along edges.`,edge:`Click an edge, type the radius.`,move:`Grab a point, put it on another. Ctrl copies.`,rotate:`Turn a shape, 15° at a time or typed.`,mirror:`Mirror across a face or plane. Ctrl copies.`,scale:`Drag a corner, or type a factor or size.`,copy:`Move that leaves the original; x4 for a row.`,dim:`A measurement that stays on the model.`,tape:`Measure, or set guide lines.`,section:`Cut the view open to see inside.`,name:`Name the picked shape.`,delete:`Click a shape to take it away.`},cu=`#33414a`,lu=`#1d6fb8`,uu=`#dcc8a4`,Q=e=>e.still?null:(0,Z.jsx)(`animate`,{attributeName:e.on,values:e.values,dur:`${e.dur??2.4}s`,repeatCount:`indefinite`}),du=e=>e.still?null:(0,Z.jsx)(`animateTransform`,{attributeName:`transform`,type:e.type??`translate`,values:e.values,dur:`2.4s`,repeatCount:`indefinite`}),fu=e=>(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`path`,{d:`M0 0 L0 11 L3 8.5 L5 13 L7 12 L5 7.5 L9 7.5 Z`,fill:`#fff`,stroke:cu,strokeWidth:`1`}),e.still?(0,Z.jsx)(`animateTransform`,{attributeName:`transform`,type:`translate`,values:e.path.split(`;`)[0],dur:`1s`,fill:`freeze`}):(0,Z.jsx)(du,{values:e.path})]}),pu=(e,t,n,r,i=uu)=>(0,Z.jsx)(`rect`,{x:e,y:t,width:n,height:r,fill:i,stroke:cu,strokeWidth:`1`});function mu(e,t){let n={still:t};switch(e){case`select`:return(0,Z.jsxs)(Z.Fragment,{children:[pu(34,18,28,22),(0,Z.jsx)(`rect`,{x:`34`,y:`18`,width:`28`,height:`22`,fill:lu,opacity:`0.35`,children:(0,Z.jsx)(Q,{on:`opacity`,values:`0;0;0.4;0.4;0`,...n})}),(0,Z.jsx)(fu,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]});case`box`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`rect`,{x:`26`,y:`34`,width:`40`,height:`10`,fill:uu,stroke:cu,children:[(0,Z.jsx)(Q,{on:`width`,values:`2;40;40;40;2`,...n}),(0,Z.jsx)(Q,{on:`y`,values:`34;34;14;14;34`,...n}),(0,Z.jsx)(Q,{on:`height`,values:`10;10;30;30;10`,...n})]}),(0,Z.jsx)(fu,{path:`28 40;66 40;66 14;66 14;28 40`,...n})]});case`rect`:return(0,Z.jsxs)(Z.Fragment,{children:[pu(16,8,64,40,`#ece2cc`),(0,Z.jsxs)(`rect`,{x:`30`,y:`18`,width:`34`,height:`20`,fill:lu,fillOpacity:`0.25`,stroke:lu,children:[(0,Z.jsx)(Q,{on:`width`,values:`1;34;34;1`,...n}),(0,Z.jsx)(Q,{on:`height`,values:`1;20;20;1`,...n})]}),(0,Z.jsx)(fu,{path:`30 18;64 38;64 38;30 18`,...n})]});case`circle`:return(0,Z.jsxs)(Z.Fragment,{children:[pu(16,8,64,40,`#ece2cc`),(0,Z.jsx)(`circle`,{cx:`48`,cy:`28`,r:`14`,fill:lu,fillOpacity:`0.25`,stroke:lu,children:(0,Z.jsx)(Q,{on:`r`,values:`1;15;15;1`,...n})}),(0,Z.jsx)(fu,{path:`48 28;63 28;63 28;48 28`,...n})]});case`line`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M20 44 L20 14 L52 14 L74 44 Z`,fill:`none`,stroke:lu,strokeWidth:`2`,strokeDasharray:`130`,children:(0,Z.jsx)(Q,{on:`stroke-dashoffset`,values:`130;0;0;130`,...n})}),(0,Z.jsx)(`circle`,{cx:`20`,cy:`44`,r:`3.5`,fill:`#2e9e3e`})]});case`arc`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M22 40 Q48 4 74 40`,fill:`none`,stroke:lu,strokeWidth:`2`,children:(0,Z.jsx)(Q,{on:`d`,values:`M22 40 Q48 40 74 40;M22 40 Q48 4 74 40;M22 40 Q48 4 74 40;M22 40 Q48 40 74 40`,...n})}),(0,Z.jsx)(`circle`,{cx:`22`,cy:`40`,r:`3`,fill:cu}),(0,Z.jsx)(`circle`,{cx:`74`,cy:`40`,r:`3`,fill:cu})]});case`push`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M22 28 L62 28 L62 46 L22 46 Z`,fill:`#c9b089`,stroke:cu,children:(0,Z.jsx)(Q,{on:`d`,values:`M22 28 L62 28 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 28 L62 28 L62 46 L22 46 Z`,...n})}),(0,Z.jsx)(fu,{path:`66 26;66 10;66 10;66 26`,...n})]});case`offset`:return(0,Z.jsxs)(Z.Fragment,{children:[pu(18,8,60,40),(0,Z.jsxs)(`rect`,{x:`26`,y:`16`,width:`44`,height:`24`,fill:`none`,stroke:lu,strokeWidth:`1.5`,children:[(0,Z.jsx)(Q,{on:`x`,values:`18;26;26;18`,...n}),(0,Z.jsx)(Q,{on:`y`,values:`8;16;16;8`,...n}),(0,Z.jsx)(Q,{on:`width`,values:`60;44;44;60`,...n}),(0,Z.jsx)(Q,{on:`height`,values:`40;24;24;40`,...n})]})]});case`follow`:return(0,Z.jsxs)(Z.Fragment,{children:[pu(20,22,56,24),(0,Z.jsx)(`path`,{d:`M20 22 L76 22 L76 46`,fill:`none`,stroke:`#a9845a`,strokeWidth:`7`,strokeDasharray:`82`,children:(0,Z.jsx)(Q,{on:`stroke-dashoffset`,values:`82;0;0;82`,...n})})]});case`edge`:return(0,Z.jsx)(`path`,{d:`M22 14 L70 14 Q74 14 74 18 L74 44 L22 44 Z`,fill:uu,stroke:cu,children:(0,Z.jsx)(Q,{on:`d`,values:`M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z`,...n})});case`move`:case`copy`:return(0,Z.jsxs)(Z.Fragment,{children:[e===`copy`&&pu(12,22,18,20),(0,Z.jsxs)(`g`,{children:[pu(12,22,18,20,e===`copy`?`#bcd6ee`:uu),(0,Z.jsx)(du,{values:`0 0;48 0;48 0;0 0`,...n})]}),(0,Z.jsx)(fu,{path:`24 32;72 32;72 32;24 32`,...n})]});case`rotate`:return(0,Z.jsxs)(`g`,{children:[pu(30,20,36,16),(0,Z.jsx)(du,{type:`rotate`,values:`0 48 28;90 48 28;90 48 28;0 48 28`,...n})]});case`mirror`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M18 14 L40 22 L40 44 L18 44 Z`,fill:uu,stroke:cu}),(0,Z.jsx)(`line`,{x1:`48`,y1:`8`,x2:`48`,y2:`50`,stroke:lu,strokeDasharray:`4 3`}),(0,Z.jsx)(`path`,{d:`M78 14 L56 22 L56 44 L78 44 Z`,fill:`#bcd6ee`,stroke:cu,children:(0,Z.jsx)(Q,{on:`opacity`,values:`0;1;1;0`,...n})})]});case`scale`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`rect`,{x:`22`,y:`26`,width:`26`,height:`20`,fill:uu,stroke:cu,children:[(0,Z.jsx)(Q,{on:`width`,values:`26;52;52;26`,...n}),(0,Z.jsx)(Q,{on:`y`,values:`26;8;8;26`,...n}),(0,Z.jsx)(Q,{on:`height`,values:`20;38;38;20`,...n})]}),(0,Z.jsx)(fu,{path:`48 26;74 8;74 8;48 26`,...n})]});case`dim`:case`tape`:return(0,Z.jsxs)(Z.Fragment,{children:[pu(18,30,60,16),(0,Z.jsx)(`line`,{x1:`18`,y1:`20`,x2:`78`,y2:`20`,stroke:lu,strokeWidth:`1.5`,strokeDasharray:e===`tape`?`4 3`:void 0,children:(0,Z.jsx)(Q,{on:`x2`,values:`18;78;78;18`,...n})}),(0,Z.jsx)(`path`,{d:`M18 15 L18 28 M78 15 L78 28`,stroke:lu}),(0,Z.jsx)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:cu,children:`24"`})]});case`section`:return(0,Z.jsxs)(Z.Fragment,{children:[pu(18,12,60,32),(0,Z.jsx)(`rect`,{x:`38`,y:`12`,width:`18`,height:`12`,fill:`#fff`,stroke:cu}),(0,Z.jsx)(`rect`,{x:`18`,y:`12`,width:`14`,height:`32`,fill:`#f7f5f1`,opacity:`0.95`,children:(0,Z.jsx)(Q,{on:`width`,values:`0;30;30;0`,...n})}),(0,Z.jsxs)(`line`,{x1:`48`,y1:`6`,x2:`48`,y2:`50`,stroke:`#7a4a2a`,strokeWidth:`2.5`,children:[(0,Z.jsx)(Q,{on:`x1`,values:`18;48;48;18`,...n}),(0,Z.jsx)(Q,{on:`x2`,values:`18;48;48;18`,...n})]})]});case`name`:return(0,Z.jsxs)(Z.Fragment,{children:[pu(30,24,36,22),(0,Z.jsx)(`rect`,{x:`26`,y:`6`,width:`44`,height:`14`,rx:`3`,fill:`#fff`,stroke:lu}),(0,Z.jsxs)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:cu,children:[`Leg`,(0,Z.jsx)(Q,{on:`opacity`,values:`0;1;1;0`,...n})]})]});case`delete`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`g`,{children:[pu(34,18,28,22),(0,Z.jsx)(Q,{on:`opacity`,values:`1;1;0;0;1`,...n})]}),(0,Z.jsx)(fu,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]})}}function hu(e){let t=e.still??(typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches);return(0,Z.jsxs)(`div`,{className:`tool-tip`,role:`tooltip`,style:{top:e.top,left:e.left},children:[(0,Z.jsxs)(`div`,{className:`tip-head`,children:[(0,Z.jsx)(`span`,{children:e.label}),e.keyName&&(0,Z.jsx)(`kbd`,{children:e.keyName})]}),(0,Z.jsx)(`svg`,{viewBox:`0 0 96 56`,"aria-hidden":`true`,children:mu(e.tool,t)}),(0,Z.jsx)(`p`,{children:su[e.tool]}),e.more&&(0,Z.jsx)(`p`,{className:`tip-more`,children:e.more})]})}function gu(e){let[t,n]=(0,Y.useState)(!1),r=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{if(!t)return;let e=e=>!r.current?.contains(e.target)&&n(!1),i=e=>e.key===`Escape`&&n(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,i),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,i)}},[t]),(0,Z.jsxs)(`div`,{className:`sketch-more`,ref:r,children:[(0,Z.jsx)(`button`,{className:`sketch-more-button${t?` on`:``}`,"aria-expanded":t,"aria-haspopup":`menu`,"aria-label":`More: the view and the Library`,title:`Reset view, Render, the room, the Library`,onClick:()=>n(!t),children:(0,Z.jsx)(u,{name:`more`,size:20})}),t&&(0,Z.jsxs)(`div`,{className:`sketch-more-menu`,role:`menu`,children:[e.items.map(e=>(0,Z.jsxs)(`button`,{...e.on===void 0?{role:`menuitem`}:{role:`menuitemcheckbox`,"aria-checked":e.on},title:e.title,disabled:e.disabled,onClick:()=>{n(!1),e.run()},children:[e.icon?(0,Z.jsx)(u,{name:e.icon}):(0,Z.jsx)(`span`,{className:`sketch-more-gap`,"aria-hidden":`true`}),(0,Z.jsx)(`span`,{children:e.label}),e.on&&(0,Z.jsx)(u,{name:`check`})]},e.label)),(0,Z.jsx)(`p`,{className:`sketch-more-note`,children:`Tap with two fingers to undo, three to redo. Double-tap the model to centre the view there.`})]})]})}var _u={select:[4,3],other:[7,7]},vu=`#16191d`,yu=`#ffffff`;function bu(e,t,n,r){let i=(i,a)=>`<g transform="translate(${n} ${r}) scale(${t})" fill="none" stroke="${i}" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round">${e}</g>`;return i(yu,4.5)+i(vu,2)}function xu(e,t){let n=t.replace(/<!--[\s\S]*?-->/g,``).trim();if(e===`select`){let[e,t]=_u.select,r=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${bu(n,1.05,1,1)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(r)}") ${e} ${t}, default`}let[r,i]=_u.other,a=(e,t)=>`<path d="M${r} 1v12M1 ${i}h12" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`,o=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${a(yu,3.5)}${a(vu,1.5)}${bu(n,.7,14,14)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(o)}") ${r} ${i}, crosshair`}var Su=()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: fine)`).matches;function Cu(e,t,n){return e.target.kind===`floor`?{kind:`floor`,by:Math.abs(t)}:n?{kind:`piece`,by:Math.abs(t),why:`ctrl`}:t<0?{kind:`cut`,by:t}:e.piece?{kind:`piece`,by:t,why:`box`}:{kind:`add`,by:t}}function wu(e,t){return e>0&&t!==void 0&&t<0?-e:e}function Tu(e,t,n){switch(e.kind){case`floor`:return`A new piece on the floor`;case`cut`:return`${n!==void 0&&-e.by>=n-.01?`Cutting a hole through ${t}`:`Cutting into ${t}`} · Ctrl makes a new piece`;case`add`:return`Adding to ${t} · Ctrl makes a new piece`;case`piece`:return e.why===`ctrl`?`A new piece out from ${t} (Ctrl)`:`A new piece out from ${t} · push in instead to cut into it`}}function Eu(e,t){let n={u0:Math.max(e.u0,t.u0),v0:Math.max(e.v0,t.v0),u1:Math.min(e.u1,t.u1),v1:Math.min(e.v1,t.v1)};return n.u1-n.u0>=1&&n.v1-n.v0>=1?n:null}function Du(e,t,n,r,i){if(Math.abs(e.at.angle%360)>1e-6)return null;let a=e=>n.side>0?e:e-i;if(n.axis===`z`)return{poly:r.map(t=>({...t,u:t.u+e.at.x,v:t.v+e.at.y})),x:0,y:0,height:i,z:Math.max(0,a(n.at+t))};let o=n.axis===`y`?e.at.x:e.at.y,s=r.map(e=>({...e,u:e.u+o,v:e.v+t})),c=a(n.at+(n.axis===`y`?e.at.y:e.at.x));return{stand:n.axis,poly:s,thick:i,x:n.axis===`x`?c:0,y:n.axis===`y`?c:0,z:0}}function Ou(e){let t=e,n=new Set;return{get:()=>t,set:e=>{let r=typeof e==`function`?e(t):e;if(!Object.is(r,t)){t=r;for(let e of[...n])e()}},subscribe:e=>(n.add(e),()=>void n.delete(e))}}function ku(e){return(0,Y.useSyncExternalStore)(e.subscribe,e.get,e.get)}var Au=[`flat`,`front`,`side`],ju=Ou(`flat`),Mu=()=>ku(ju),Nu=e=>Au[(Au.indexOf(e)+1)%Au.length],Pu=new Set([`line`,`arc`,`rect`]),Fu=e=>e===`front`?`y`:e===`side`?`x`:null;function Iu(e){return e===`flat`?`Tab: draw standing up`:`Drawing standing up, facing the ${e===`front`?`front`:`side`} · Tab: ${e===`front`?`facing the side`:`flat on the floor`}`}function Lu(e,t,n){let r=n.axis===`y`?t.z:t.x;if(Math.abs(r)<1e-9)return null;let i=(n.at-(n.axis===`y`?e.z:e.x))/r;if(i<=0)return null;let a={x:e.x+t.x*i,y:e.y+t.y*i,z:e.z+t.z*i};return n.axis===`y`?{u:a.x,v:a.y}:{u:a.z,v:a.y}}function Ru(e,t){return e.axis===`y`?{x:t.u,y:t.v,z:e.at}:{x:e.at,y:t.v,z:t.u}}var zu=new Set([`select`,`move`,`copy`,`rotate`,`delete`]);function Bu(e){let t=[];for(let n of e){let e=n.object.userData.designId;typeof e==`string`&&!t.some(t=>t.id===e)&&t.push({id:e,hit:n})}return t}function Vu(e=4){let t=null,n=[],r=0,i=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);return{over(a,o,s){let c=!t||Math.hypot(a-t.x,o-t.y)>e;(c||!i(s,n))&&(r=0),c&&(t={x:a,y:o}),n=s},next(){n.length&&(r=(r+1)%n.length)},chosen:()=>n[r]??null,place:()=>({index:r,count:n.length}),click(a,o,s,c){return t&&Math.hypot(a-t.x,o-t.y)<=e&&i(s,n)&&c!==null&&c===n[r]?this.next():this.over(a,o,s),n[r]??null}}}var Hu=Ou(null);function Uu(e,t){let n={select:`${t.name} · click to pick it`,move:`Move: ${t.name} · press on it to grab it`,copy:`Copy: ${t.name} · press on it to grab a copy`,rotate:`Rotate: ${t.name} · click it to turn it`,delete:`Delete: ${t.name} · click to take it away`},r=t.count>1?` · click again or Tab: the one behind it (${t.index+1} of ${t.count})`:``;return`${n[e]??t.name}${r}.`}var Wu=Ou(null);function Gu(e,t,n){let r={corner:`corner`,midpoint:`middle of an edge`,center:`center`,edge:`edge`},i=e?r[e]??`point`:`point`;return t===`edge`?`${i[0].toUpperCase()}${i.slice(1)} onto ${n}'s edge`:`${i[0].toUpperCase()}${i.slice(1)} to ${n}'s ${r[t]??t}`}function Ku(t){let[n,r]=(0,Y.useState)(E);(0,Y.useEffect)(()=>{if(t.dockable!==void 0||typeof window>`u`||!window.matchMedia)return;let e=window.matchMedia(we),n=()=>r(e.matches);return e.addEventListener?.(`change`,n),()=>e.removeEventListener?.(`change`,n)},[t.dockable]);let i=(t.dockable??n)&&!t.touch&&!t.phone,[o,c]=(0,Y.useState)(Ne),l=e=>(c(e),ae(e)),[f,m]=(0,Y.useState)(null),[h,_]=(0,Y.useState)(null),v=(0,Y.useRef)(null),y=()=>{let e=v.current,t=e?.closest(`.room-3d`);if(!e||!t)return null;let n=t.getBoundingClientRect(),r=e.querySelector(`.sketch-tool-bar`).getBoundingClientRect();return{room:t,a:n,at:{x:r.left-n.left,y:r.top-n.top},view:{w:n.width,h:n.height},bar:{w:r.width,h:r.height}}};(0,Y.useEffect)(()=>{let e=v.current?.closest(`.room-3d`);if(e)return i?e.dataset.toolDock=o.kind:delete e.dataset.toolDock,()=>void delete e.dataset.toolDock},[i,o.kind]),(0,Y.useEffect)(()=>{if(!i||o.kind!==`float`)return;let e=v.current?.closest(`.room-3d`);if(!e||typeof ResizeObserver>`u`)return;let t=()=>{let e=y();e&&c(t=>A(t,e.view,e.bar))},n=new ResizeObserver(t);return n.observe(e),t(),()=>n.disconnect()},[i,o.kind]),(0,Y.useEffect)(()=>{let e=()=>c(Ne());return window.addEventListener(O,e),()=>window.removeEventListener(O,e)},[]),(0,Y.useEffect)(()=>{if(!f)return;let e=e=>!e.target?.closest?.(`.dock-menu`)&&m(null),t=e=>e.key===`Escape`&&m(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t)}},[f]);let b=e=>{if(m(null),e!==`float`)return l({kind:e});let t=y();l(t?A({kind:`float`,x:t.at.x+(o.kind===`right`?-40:40),y:t.at.y+40},t.view,t.bar):{kind:`float`,x:60,y:80})},x=e=>{if(e.button!==0)return;e.preventDefault(),e.stopPropagation();let t=y(),n=v.current;if(!t||!n)return;let r=e.currentTarget;r.setPointerCapture?.(e.pointerId);let i={x:e.clientX-t.a.left-t.at.x,y:e.clientY-t.a.top-t.at.y},a=null,o=!1,s=e=>({pointer:{x:e.clientX-t.a.left,y:e.clientY-t.a.top},corner:{x:e.clientX-t.a.left-i.x,y:e.clientY-t.a.top-i.y}}),c=e=>{e.stopPropagation();let r=s(e);if(!o&&Math.hypot(r.pointer.x-i.x-t.at.x,r.pointer.y-i.y-t.at.y)<3)return;o=!0,n.classList.add(`dragging`),n.style.left=r.corner.x+`px`,n.style.top=r.corner.y+`px`;let c=g(r.pointer,r.corner,t.view,t.bar),l=c.kind===`float`?null:c.kind;l!==a&&_(a=l)},u=e=>{if(r.removeEventListener(`pointermove`,c),r.removeEventListener(`pointerup`,u),r.removeEventListener(`pointercancel`,u),n.classList.remove(`dragging`),n.style.left=``,n.style.top=``,_(null),!o||e.type===`pointercancel`)return;let i=s(e);l(g(i.pointer,i.corner,t.view,t.bar))};r.addEventListener(`pointermove`,c),r.addEventListener(`pointerup`,u),r.addEventListener(`pointercancel`,u)},C=t=>{if(t.key===`Enter`||t.key===` `||t.key===`ContextMenu`||t.key===`F10`&&t.shiftKey){t.preventDefault(),t.stopPropagation();let e=t.currentTarget.getBoundingClientRect();return m({x:e.left,y:e.bottom+4})}let n=y(),r=n&&e(o,n.at,t.key,t.shiftKey);r&&n&&(t.preventDefault(),t.stopPropagation(),l(A(r,n.view,n.bar)))},w=e=>{i&&(e.preventDefault(),m({x:e.clientX,y:e.clientY}))},[T,D]=(0,Y.useState)(!1),[k,j]=(0,Y.useState)(!1),[M,ee]=(0,Y.useState)(()=>N(!!t.touch)),[P,te]=(0,Y.useState)(!1),[F,I]=(0,Y.useState)(null),ne=a(),re=(0,Y.useRef)(null),[ie,L]=(0,Y.useState)(null),oe=(0,Y.useRef)(null),se=()=>{oe.current!==null&&window.clearTimeout(oe.current),oe.current=null,L(null)};(0,Y.useEffect)(()=>se,[]);let ce=(e,t)=>{se();let n=t.closest(`.sketch-tools`);if(!n)return;let r=t.getBoundingClientRect(),i=n.getBoundingClientRect(),a=n.classList.contains(`dock-top`),o=n.classList.contains(`dock-right`);oe.current=window.setTimeout(()=>L(a?{tool:e,top:r.bottom-i.top+8,left:Math.max(0,r.left-i.left)}:{tool:e,top:Math.max(0,r.top-i.top-24),left:o?Math.max(0,r.left-i.left-250):r.right-i.left+10}),350)},R=(e,n=!1)=>{ee(e),te(n),t.onTool(e);let r=t.draft?.b&&!t.draft.offset&&t.draft.target.kind===`face`;e!==M&&!(e===`push`&&r)&&t.setDraft(null)};(0,Y.useEffect)(()=>{if(!F)return;let e=()=>I(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[F]);let z=(e,t,n)=>I({tool:e,x:t,y:n});(0,Y.useEffect)(()=>{if(t.touch||!Su())return;let e=null,n=()=>{e=v.current?.closest(`.room-3d`)?.querySelector(`canvas`)??null;let t=v.current?.querySelectorAll(`.sketch-tool-bar .sketch-icon svg`)[Ee.findIndex(e=>e.id===M)];e&&t&&(e.style.cursor=xu(M,t.innerHTML))};n();let r=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(r),e&&(e.style.cursor=``)}},[M,t.touch]);let le=(0,Y.useRef)(R);le.current=R,(0,Y.useEffect)(()=>{t.registerPick?.(e=>le.current(e))},[]);let[B,ue]=(0,Y.useState)({width:Cr(36),depth:Cr(24),height:Cr(30)}),[de,fe]=(0,Y.useState)(Cr(12)),[pe,me]=(0,Y.useState)(1),[he,ge]=(0,Y.useState)(!0),[ve,ye]=(0,Y.useState)(null),[be,xe]=(0,Y.useState)(``),V=t.picked,Se=V?{roomId:t.roomId,designId:V.id}:null,Ce=(e,n,r)=>(0,Z.jsx)(s,{label:e,value:n,display:t.display,inputUnit:t.inputUnit,onCommit:r}),Te=V?mr(lr(V.steps)):null,De=Te?he?Te.x1-Te.x0:Te.y1-Te.y0:0,Oe=ve??De,ke=(e,n)=>Se&&V&&t.run({name:`design.move`,inputs:{...Se,x:V.at.x+e,y:V.at.y+n}}),Ae=V?.component?t.designs.filter(e=>e.component===V.component).length:1,je=Mu(),Me=ku(Hu),Pe=ku(Wu),Fe=Ju(M,t.draft,V,Ae,t.touch,je,Me,Pe),H=P||M===`name`;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{ref:v,className:`sketch-tools${i?` dock-${o.kind}`:``}`,style:i&&o.kind===`float`?{left:o.x,top:o.y}:void 0,children:[(0,Z.jsx)(Xu,{phone:t.phone,end:(0,Z.jsxs)(Z.Fragment,{children:[!!t.more?.length&&(0,Z.jsx)(gu,{items:t.more}),t.onDone&&(0,Z.jsx)(`button`,{className:`sketch-done`,onClick:t.onDone,title:`Back to the room and its cabinets`,children:`Done`})]}),children:(0,Z.jsxs)(`div`,{className:`sketch-tool-bar`,role:`toolbar`,"aria-label":`Sketchpad tools`,...i?{"aria-orientation":o.kind===`top`?`horizontal`:`vertical`,onContextMenu:e=>e.target===e.currentTarget&&w(e)}:{},children:[i&&(0,Z.jsx)(`button`,{className:`tool-grip`,"aria-label":`Move the tool bar`,"aria-haspopup":`menu`,"aria-expanded":!!f,title:`Drag to move the tool bar; drop it by the left, right or top edge to dock it there. Arrow keys nudge it; right-click or Enter for Dock left, right, top or Float`,onPointerDown:x,onKeyDown:C,onContextMenu:w,children:(0,Z.jsx)(u,{name:`grip`,size:16})}),Ee.map(e=>(0,Z.jsxs)(`button`,{className:M===e.id?`on`:``,"aria-pressed":M===e.id,disabled:e.needs&&!V,onClick:()=>(se(),R(e.id)),onPointerEnter:t=>t.pointerType===`mouse`&&ce(e.id,t.currentTarget),onContextMenu:t=>{t.preventDefault(),se(),z(e.id,t.clientX,t.clientY)},onPointerDown:t=>{if(t.pointerType!==`touch`)return;let{clientX:n,clientY:r}=t;re.current=window.setTimeout(()=>z(e.id,n,r),550)},onPointerUp:()=>re.current!==null&&(window.clearTimeout(re.current),re.current=null),onPointerLeave:()=>{se(),re.current!==null&&(window.clearTimeout(re.current),re.current=null)},"aria-description":e.tip,children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(u,{name:e.icon,size:20})}),(0,Z.jsx)(`span`,{className:`sketch-label`,children:e.label}),_e[e.id]&&(0,Z.jsx)(`kbd`,{className:`sketch-key`,"aria-label":`key ${_e[e.id]}`,children:_e[e.id]})]},e.id)),(0,Z.jsxs)(`button`,{className:`sketch-sizes-button${T?` on`:``}`,"aria-pressed":T,onClick:()=>(D(!T),j(!1)),title:`Named sizes: leg = 28, then type leg wherever a size goes`,children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(u,{name:`sizes`,size:20})}),(0,Z.jsxs)(`span`,{className:`sketch-label`,children:[`Sizes`,t.sizes?.length?` (${t.sizes.length})`:``]})]}),!!t.dims?.length&&(0,Z.jsxs)(`button`,{className:`sketch-sizes-button${k?` on`:``}`,"aria-pressed":k,onClick:()=>(j(!k),D(!1)),title:`The dimensions on the model: what each reads; take one away`,children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(u,{name:`dims`,size:20})}),(0,Z.jsxs)(`span`,{className:`sketch-label`,children:[`Dims (`,t.dims.length,`)`]})]})]})}),(0,Z.jsxs)(`p`,{className:`sketch-hint`,children:[(0,Z.jsx)(`strong`,{children:Ee.find(e=>e.id===M)?.label??``}),` `,Fe]}),t.below,h&&(0,Z.jsx)(`div`,{className:`dock-landing ${h}`,"aria-hidden":`true`}),f&&(0,Z.jsxs)(`div`,{className:`sketch-menu dock-menu`,role:`menu`,"aria-label":`Where the tool bar goes`,style:{position:`fixed`,left:f.x,top:f.y},children:[p.map(e=>(0,Z.jsx)(`button`,{role:`menuitemradio`,"aria-checked":o.kind===e.kind,onClick:()=>b(e.kind),children:e.label},e.kind)),(0,Z.jsx)(`button`,{role:`menuitem`,className:`line`,onClick:()=>(m(null),l(d)),children:`Put the tool bar back`})]}),ie&&!F&&(()=>{let e=Ee.find(e=>e.id===ie.tool),n=[e.needs&&!V?`Pick a shape first.`:``,qu.has(e.id)?`${t.touch?`Press and hold`:`Right-click`}: Enter dimensions.`:``].filter(Boolean).join(` `);return(0,Z.jsx)(hu,{tool:e.id,label:e.label,keyName:_e[e.id],top:ie.top,left:ie.left,more:n||void 0})})(),k&&(0,Z.jsx)(ou,{dims:t.dims??[],onRemove:e=>t.run({name:`dim.remove`,inputs:{roomId:t.roomId,dimId:e}}),onClose:()=>j(!1)}),T&&(0,Z.jsx)(au,{sizes:t.sizes??[],display:t.display,inputUnit:t.inputUnit,run:t.run,onClose:()=>D(!1)}),F&&(0,Z.jsxs)(`div`,{className:`sketch-menu`,role:`menu`,style:{left:F.x,top:F.y},onPointerDown:e=>e.stopPropagation(),children:[qu.has(F.tool)&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>{R(F.tool,!0),I(null)},children:`Enter dimensions…`}),F.tool===M&&P&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(te(!1),I(null)),children:`Hide dimensions`}),(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":ne,className:`line`,onClick:()=>(S(ne).run(),I(null)),children:S(ne).label.replace(`✓ `,``)}),F.tool===`tape`&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(t.run({name:`guide.clear`,inputs:{roomId:t.roomId}}),I(null)),children:`Take away the guide lines`}),!qu.has(F.tool)&&F.tool!==`tape`&&(0,Z.jsx)(`span`,{className:`muted small`,children:`No dimensions for this one: just use it.`})]}),H&&!T&&!k&&(0,Z.jsxs)(`div`,{className:`sketch-tool-panel`,children:[P&&(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:()=>te(!1),title:`Hide the dimensions (${t.touch?`press and hold`:`right-click`} the tool to bring them back)`,children:`Hide`}),M===`select`&&(0,Z.jsx)(`p`,{className:`muted small`,children:V?`${V.name} is picked. Click a face of it to push or pull, or another shape to pick it.`:`Click a shape to pick it.`}),M===`box`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A new box`}),Ce(`Width`,B.width,e=>ue({...B,width:e})),Ce(`Depth`,B.depth,e=>ue({...B,depth:e})),Ce(`Height`,B.height,e=>ue({...B,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>t.onNewBox(B.width,B.depth,B.height),children:`Draw it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`It stands in the room; Move puts it where you want it.`})]}),M===`rect`&&!t.draft&&P&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A box of exact size`}),Ce(`Width`,B.width,e=>ue({...B,width:e})),Ce(`Depth`,B.depth,e=>ue({...B,depth:e})),Ce(`Height`,B.height,e=>ue({...B,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>t.onNewBox(B.width,B.depth,B.height),children:`Make it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Or draw on a face or the floor and type the size: 12,6 Enter.`})]}),M===`circle`&&!t.draft&&P&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A cylinder of exact size`}),Ce(`Diameter`,B.width,e=>ue({...B,width:e})),Ce(`Height`,B.height,e=>ue({...B,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>t.onNewBox(B.width,B.width,B.height,!0),children:`Make it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Or click a face for the center and type the diameter: 3 Enter.`})]}),M===`rect`&&(t.draft||!P)&&(0,Z.jsx)($l,{roomId:t.roomId,draft:t.draft,designs:t.designs,display:t.display,inputUnit:t.inputUnit,run:t.run,setDraft:t.setDraft,onAddAt:t.onAddAt,onPushed:t.onPushed}),M===`line`&&(0,Z.jsx)(iu,{roomId:t.roomId,draft:t.draft,designs:t.designs,display:t.display,inputUnit:t.inputUnit,run:t.run,setDraft:t.setDraft,onAddShape:t.onAddShape,onPushed:t.onPushed}),M===`circle`&&(t.draft||!P)&&(0,Z.jsx)(ru,{roomId:t.roomId,draft:t.draft,designs:t.designs,display:t.display,inputUnit:t.inputUnit,run:t.run,setDraft:t.setDraft,onAddAt:t.onAddAt,onPushed:t.onPushed}),M===`push`&&(0,Z.jsx)(`p`,{className:`muted small`,children:V?`Click a face of ${V.name} in 3D. Its card on the right pushes it out or pulls it in by what you type.`:`Pick a shape first.`}),M===`move`&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Press on a shape and drag it, or click it, move, click again. Grabbed by a corner it can be dropped on another shape's corner, exactly. It goes square along red (→) or green (←) near square, or held there by the arrow key. Type a distance and Enter. `,(0,Z.jsx)(`strong`,{children:`Ctrl`}),` makes it a copy; then type `,(0,Z.jsx)(`strong`,{children:`x4`}),` and Enter for a row of 4.`]}),M===`rotate`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a shape and turn it about its middle (15° steps), click again to set it; or type an angle and Enter.`}),V&&Se&&(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsxs)(`button`,{onClick:()=>t.run({name:`design.move`,inputs:{...Se,...Zn(V,V.at.angle+90)}}),children:[(0,Z.jsx)(u,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{onClick:()=>t.run({name:`design.move`,inputs:{...Se,...Zn(V,V.at.angle-90)}}),children:[`90° `,(0,Z.jsx)(u,{name:`rotate`})]})]})]}),M===`move`&&V&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Nudge `,V.name]}),Ce(`By`,de,fe),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsxs)(`button`,{onClick:()=>ke(-de,0),title:`Toward wall 1's left end`,children:[(0,Z.jsx)(u,{name:`left`}),` Left`]}),(0,Z.jsxs)(`button`,{onClick:()=>ke(de,0),title:`Toward wall 1's right end`,children:[`Right `,(0,Z.jsx)(u,{name:`right`})]}),(0,Z.jsxs)(`button`,{onClick:()=>ke(0,-de),title:`Toward wall 1`,children:[(0,Z.jsx)(u,{name:`up`}),` Back`]}),(0,Z.jsxs)(`button`,{onClick:()=>ke(0,de),title:`Out into the room`,children:[`Out `,(0,Z.jsx)(u,{name:`down`})]})]})]}),M===`copy`&&V&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Copies of `,V.name]}),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`How many`}),(0,Z.jsx)(`input`,{type:`number`,min:1,max:50,value:pe,onChange:e=>me(Math.max(1,Math.min(50,Math.round(Number(e.target.value)||1))))})]}),(0,Z.jsxs)(`div`,{className:`sketch-choice`,role:`radiogroup`,"aria-label":`Which way`,children:[(0,Z.jsx)(`button`,{className:he?`on`:``,"aria-pressed":he,onClick:()=>ge(!0),children:`Along the wall`}),(0,Z.jsx)(`button`,{className:he?``:`on`,"aria-pressed":!he,onClick:()=>ge(!1),children:`Out into the room`})]}),Ce(`Apart (start to start)`,Oe,ye),ve!==null&&ve!==De&&(0,Z.jsx)(`button`,{className:`link`,onClick:()=>ye(null),children:`Side by side, touching`}),(0,Z.jsxs)(`button`,{className:`primary`,onClick:()=>Se&&t.run({name:`design.copy`,inputs:{...Se,count:pe,dx:he?Oe:0,dy:he?0:Oe}}),children:[`Make `,pe===1?`a copy`:`${pe} copies`]})]}),M===`name`&&V&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Name `,V.name]}),(0,Z.jsx)(`input`,{"aria-label":`New name`,value:be,placeholder:V.name,onChange:e=>xe(e.target.value),onKeyDown:e=>e.key===`Enter`&&be.trim()&&(t.run({name:`design.rename`,inputs:{...Se,name:be}}),xe(``))}),(0,Z.jsx)(`button`,{disabled:!be.trim(),onClick:()=>(t.run({name:`design.rename`,inputs:{...Se,name:be}}),xe(``)),children:`Name it`})]}),M===`delete`&&V&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Take `,V.name,` away?`]}),(0,Z.jsxs)(`button`,{className:`danger`,onClick:()=>{t.run({name:`design.remove`,inputs:Se}),t.onUnpick(),R(`select`)},children:[`Delete `,V.name]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Undo brings it back.`})]}),(M===`copy`||M===`name`||M===`delete`)&&!V&&(0,Z.jsx)(`p`,{className:`muted small`,children:`Pick a shape first: click it in 3D.`})]})]}),(0,Z.jsxs)(`div`,{className:`sketch-status`,role:`status`,children:[Fe,(0,Z.jsx)(`span`,{className:`sketch-status-more`,children:t.touch?` · Press and hold a tool to enter dimensions`:` · Right-click a tool to enter dimensions · type leg = 28 to name a size`})]})]})}var qu=new Set([`box`,`line`,`rect`,`circle`,`move`,`rotate`,`copy`,`delete`]);function Ju(e,t,n,r=1,i=!1,a=`flat`,o=null,s=null){if(s&&!t&&(e===`move`||e===`copy`))return s.endsWith(`.`)?s:`${s}.`;if(o&&!t&&!i&&zu.has(e))return Uu(e,o);let c=Yu(e,t,n,r)??``;return!i&&Pu.has(e)&&!t&&(c=`${c} ${Iu(a)}.`),i&&e===`push`&&!t?`Press on a face and drag it out or in; or tap it, key in how far and Enter (−1 pulls it in).`:i?c.replace(/Shift-click adds more/g,`Pick more adds more`).replace(/Ctrl: a mirrored copy/g,`Copy on the pad: a mirrored copy`).replace(/Ctrl makes (a )?copy/g,`Copy on the pad makes a copy`).replace(/Right-click/g,`Press and hold`).replace(/right-click/g,`press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/the mouse/g,`your finger`):c}function Yu(e,t,n,r){let i=!!t?.b;if(t?.target.kind===`floor`&&t.target.stand){let e=t.target.stand.axis===`y`?`front`:`side`;return i?`Standing up, facing the ${e}: pull it out to its thickness and click, or type how thick and Enter (3/4). It's a new piece.`:t.shape===`line`?`Standing up, facing the ${e}: click point to point (A for an arc), close it on the first point.`:`Standing up, facing the ${e}: click the other corner, or type the size and Enter: 12,6`}if(i&&t.depth&&t.target.kind===`face`&&!t.whole){let e=Cu(t,t.depth,!!t.apart),r=n?mr(lr(n.steps)):null,i=t.target.face.axis,a=r?i===`x`?r.x1-r.x0:i===`y`?r.y1-r.y0:r.z1-r.z0:void 0;return`${Tu(e,n?.name??`the piece`,a)}. Click to set it, or type how far and Enter.`}let a=t?.target.kind===`floor`,o=a?`The shape is closed and flat. Move up and click to give it height, or type the height and Enter (3/4).`:`The shape is closed. Move out or in and click, or type how far and Enter (1, or −1 to pull in).`,s=a?`Raise it with the mouse and click, or type its height and Enter (30)`:w()||e===`push`?`Push it out or pull it in with the mouse and click, or type how far and Enter (1, or −1 to pull in)`:`Pick Push/Pull (P) and move it out or in, or type how far and Enter (1, or −1 to pull in)`;switch(e){case`select`:return n&&r>1?`${n.name} is one of ${r} linked copies (the light blue ones): change its shape and they all change. Right-click it for more.`:n?`${n.name} is picked. Delete takes it away; P pushes or pulls a face; right-click it for Enter dimensions, a name or a component.`:`Click a shape to pick it; Shift-click adds more; drag a box on the empty floor to pick everything in it. Right-click to name, group, turn or delete.`;case`box`:return i&&t?.piece?`Pull the new piece out from the face with the mouse and click, or type how far and Enter: 16. Type 3/4,3 and Enter to change its footprint.`:i?`${s}. Type 36,24 and Enter to change its footprint.`:t?`Click the other corner (or let go), or type the size and Enter: 36,24`:`Box makes a new piece: press on the floor or any face of a shape and drag the box's footprint (or click one corner, then the other). Rectangle shapes the piece you draw on.`;case`rect`:return i?`${s}. Type 12,6 and Enter to change its size, or @3/4,2 to place it from the edges.`:t?`Click the other corner (or let go), or type the size and Enter: 12,6`:`Press on a face (or the floor) and drag a rectangle, or click one corner, then the other. Pushing or pulling it shapes that piece; Box makes a new one.`;case`circle`:return i?`${s}. Type ⌀3 and Enter to change its size.`:t?`Click the edge (or let go), or type the diameter and Enter: 3`:`Press on a face (or the floor) for the center and drag out the circle; it snaps to centers and middles.`;case`arc`:return i?o+` r1 rounds the corners; Backspace opens it again.`:t?.arcEnd?`Move to bulge it and click, or type how far it bulges (r6 for its radius) and Enter.`:t?`Click the arc's end · A switches to straight sides · click the first point (or Enter) to close · Backspace takes a point back`:`Click where the arc starts, on a face or the floor.`;case`line`:return i?o+` r1 rounds the corners; Backspace opens it again.`:t?`Click the next point · → ← ↑ hold it red, green, blue · type a length and Enter · click the first point (or Enter) to close · Backspace takes a point back`:`Click point to point on a face (or the floor); close the shape on the first point.`;case`push`:return i?`${s}.`:n?`Click a face of ${n.name}, then push or pull it on its card.`:`Click a face of a shape.`;case`offset`:return t?.offset?`Type how far in and Enter: 3/4 (Esc to pick another face).`:t?`Push it out or pull it in with the mouse and click, or type how far and Enter (−1 pulls it in).`:`Click a face of a shape, then type how far in from its edges.`;case`follow`:return`Draw the profile (Line or Arc), press W, then click the edges of a face (its middle for all round) and Enter. d1 and Enter: a round rod.`;case`edge`:return`Move along a shape: its edges light up. Click one (or the middle of a face for all four), then type the size and Enter: 1/4 for a round-over, c1/4 for a chamfer (Enter alone: the last size).`;case`move`:return`Press on a shape and drag it (or click, move, click). Drop it on another shape's corner to butt them up: it stays held there (its chip lets go). → ← hold red, green · type a distance (or across,out,up: 18,0,30) and Enter · Ctrl makes a copy.`;case`copy`:return`Press on a shape and drag the copy away (or click, move, click). Then type x4 and Enter for a row of 4.`;case`rotate`:return`Click a shape and swing it about its middle (15° steps), click to set; or type an angle and Enter.`;case`mirror`:return n?`Click a face to mirror across it, or press → ← ↑ and click a point (red, green, blue). Enter after an arrow flips it where it stands. Ctrl: a mirrored copy.`:`Click a shape to pick it, then click what to mirror it across.`;case`scale`:return n?`Drag a corner (the opposite one stays put). → wide ← deep ↑ tall holds it to one way. Or type a factor (1.5) or a size (30") and Enter.`:`Click a shape to pick it, then drag one of its corners.`;case`dim`:return`Click two points, then move to pull the line out and click. Click a distance to pick it; Delete takes it away.`;case`tape`:return`Click two points to read the distance. Or click a point (an edge), move the way you mean, type a distance and Enter for a guide line there. Right-click Tape to take the guides away.`;case`section`:return`Click a face to cut the view there, parallel to it. Drag to move the cut, or type how far in and Enter (1/2). X again turns it off.`;case`name`:return n?`Type a new name for ${n.name}.`:`Click a shape to name it.`;case`delete`:return`Click a shape to take it away. Undo brings it back.`}}function Xu(e){return e.phone?(0,Z.jsxs)(`div`,{className:`sketch-strip`,children:[e.children,(0,Z.jsx)(`div`,{className:`sketch-strip-end`,children:e.end})]}):(0,Z.jsx)(Z.Fragment,{children:e.children})}function Zu(e,t){return t===`depth`?e===`dowels`?`Hole depth, each side`:e===`pocket`?`Pocket depth`:e===`screws`?`Pilot depth into the end`:`Depth`:t===`diameter`?e===`dowels`?`Dowel diameter`:e===`pocket`?`Pocket hole`:`Pilot hole`:{length:`Tenon length`,thickness:`Tenon thickness`,shoulder:`Shoulder, each side`,spacing:`No farther apart than`,inset:e===`pocket`?`In from the end and the joint`:`In from each end`}[t]??t}function Qu(e){let t=e.crossing,n={roomId:e.roomId,designId:t.receiver.id,joints:[t.joints[0].id,t.joints[1].id]},r=t=>{e.run(t),e.onDone()};return(0,Z.jsxs)(`div`,{className:`join-crossing`,children:[(0,Z.jsxs)(`span`,{className:`small`,children:[(0,Z.jsx)(u,{name:`warn`,size:14}),` `,me(t),`.`]}),(0,Z.jsxs)(`div`,{className:`join-way`,children:[!t.mitered&&(0,Z.jsx)(`button`,{title:`Cut each tenon's end at 45° where the two meet`,onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`miter`}}),children:`Miter the ends`}),t.shorter&&(0,Z.jsx)(`button`,{onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`shorten`}}),children:se(t.shorter)}),t.offset&&!t.mitered&&(0,Z.jsx)(`button`,{onClick:()=>r({name:`design.move`,inputs:{roomId:e.roomId,designId:t.offset.designId,z:Math.round((t.offset.from+t.offset.dz)*1e6)/1e6}}),children:ie(t.offset)})]})]})}function $u(e,t,n,r){if(n.receiverSteps.length===0)return``;let i=n.contact.receiver.id===e.id?e:t,a={id:`preview`,type:`tenon`,role:`receiver`,with:n.contact.inserted.id,partner:n.contact.inserted.name,sizes:{},words:``},o={...i,steps:[...i.steps,...n.receiverSteps],joints:[...(i.joints??[]).filter(e=>e.with!==a.with),a]},s=Fe(r.map(e=>e.id===o.id?o:e)).find(e=>e.receiver.id===o.id&&e.joints.some(e=>e.id===`preview`))?.joints.find(e=>e.id!==`preview`);return s?`This tenon will cross ${s.partner}'s inside ${i.name}. Cut it, then miter or shorten them, or set one rail lower.`:``}function ed(e){let[t,n]=(0,Y.useState)(!1),[r,i]=(0,Y.useState)(e.startType),[a,o]=(0,Y.useState)({}),{a:c,b:l}=e,d=Dn(c,l,t);if(typeof d==`string`)return(0,Z.jsx)(`p`,{className:`muted small`,children:d});let f=gn(d),p=r&&f.includes(r)?r:f[0],m=e.defaults(p,d.stock,d.into,a.diameter),h={...m.sizes,...a},g=bn(c,l,p,h,`preview`,t),_=(c.joints??[]).find(e=>e.with===l.id),v=p===`tenon`&&typeof g!=`string`?$u(c,l,g,e.designs??[c,l]):``;return(0,Z.jsxs)(`div`,{className:`join-choices`,children:[(0,Z.jsx)(`div`,{className:`shape-menu-faces two`,children:f.map(e=>(0,Z.jsx)(`button`,{className:e===p?`on`:``,"aria-pressed":e===p,onClick:()=>{i(e),o({})},children:rr[e]},e))}),(0,Z.jsxs)(`div`,{className:`join-way`,children:[(0,Z.jsxs)(`span`,{className:`small`,children:[d.inserted.name,` goes into `,d.receiver.name]}),(0,Z.jsx)(`button`,{onClick:()=>{n(!t),o({})},children:`Swap`})]}),un[p].map(t=>(0,Z.jsx)(s,{label:Zu(p,t),value:h[t],display:e.display,inputUnit:e.inputUnit,onCommit:e=>o(n=>({...n,[t]:e}))},`${p}-${t}`)),m.unconfirmed.length>0&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[(0,Z.jsx)(u,{name:`guess`,size:14}),` Starting sizes are guesses, not confirmed. Change them here, or for the whole job under Sketchpad joinery in the settings.`]}),typeof g==`string`?(0,Z.jsx)(`p`,{className:`field-error`,children:g}):(0,Z.jsxs)(`ul`,{className:`join-words small`,children:[(0,Z.jsxs)(`li`,{children:[g.contact.receiver.name,`: `,g.words.receiver]}),(0,Z.jsxs)(`li`,{children:[g.contact.inserted.name,`: `,g.words.inserted]}),m.hardware&&g.count>0&&(0,Z.jsxs)(`li`,{children:[`To buy: `,g.count,` × `,m.hardware]})]}),v&&(0,Z.jsxs)(`p`,{className:`join-crossing small`,children:[(0,Z.jsx)(u,{name:`warn`,size:14}),` `,v]}),_&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Already joined (`,rr[_.type].toLowerCase(),`): this replaces it.`]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Joints are cut by hand: these pieces don't go to the CNC.`}),(0,Z.jsx)(`button`,{className:`primary`,disabled:typeof g==`string`,onClick:()=>{e.run({name:`design.joint`,inputs:{roomId:e.roomId,designIds:[c.id,l.id],type:p,sizes:h,...m.hardware?{hardware:m.hardware}:{},...t?{swap:!0}:{}}}),e.onDone()},children:`Cut the joint`})]})}function td(e){let t=e.design.joints??[];if(t.length===0)return null;let n=Fe(e.designs??[e.design]).filter(t=>t.receiver.id===e.design.id||t.joints.some(t=>t.with===e.design.id));return(0,Z.jsxs)(`div`,{className:`shape-menu-build join-list`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Joinery (cut by hand):`}),n.map(t=>(0,Z.jsx)(Qu,{roomId:e.roomId,crossing:t,run:e.run,onDone:e.onDone},`${t.receiver.id}-${t.joints[0].id}-${t.joints[1].id}`)),t.map(t=>(0,Z.jsxs)(`div`,{className:`join-way`,children:[(0,Z.jsx)(`span`,{className:`small`,children:t.words}),(0,Z.jsx)(`button`,{title:`Take the ${rr[t.type].toLowerCase()} out of both pieces`,onClick:()=>{e.run({name:`design.unjoint`,inputs:{roomId:e.roomId,designId:e.design.id,joint:t.id}}),e.onDone()},children:`Take apart`})]},t.id))]})}function nd(e){let[t,n]=(0,Y.useState)(!1);return t?(0,Z.jsx)(rd,{...e}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>n(!0),title:`What it's made of (the cut list uses it), wood or paint, and which way the grain runs`,children:`Material and finish…`})}function rd(e){let t=e.shapes[0],n={roomId:e.roomId,designIds:e.shapes.map(e=>e.id)},r=t=>e.run({name:`design.paint`,inputs:{...n,...t}}),i=e.shapes.length===1?e.face:null,a=i?t.faces?.[i]:void 0,o=t=>e.run({name:`design.paintFace`,inputs:{...n,face:i,...t}}),s=[...e.materials.values()].filter(e=>!e.bends),c=(e,t,n)=>(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:n}),(0,Z.jsxs)(`select`,{value:e,onChange:e=>t(e.target.value||null),children:[(0,Z.jsx)(`option`,{value:``,children:`None`}),ue.map(e=>(0,Z.jsx)(`option`,{value:P(e),children:P(e)},P(e)))]})]}),l=(e,t,n)=>(0,Z.jsxs)(`div`,{className:`look-woods`,role:`group`,"aria-label":n,children:[(0,Z.jsx)(`button`,{className:e?``:`on`,"aria-pressed":!e,onClick:()=>t(null),children:`No wood`}),De.map(n=>(0,Z.jsxs)(`button`,{className:e===n.name?`on`:``,"aria-pressed":e===n.name,onClick:()=>t(n.name),children:[(0,Z.jsx)(`i`,{style:{background:n.swatch},"aria-hidden":`true`}),n.name]},n.name))]});return(0,Z.jsxs)(`div`,{className:`shape-menu-build look-menu`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Made of`}),(0,Z.jsxs)(`select`,{value:t.material??``,onChange:e=>r({material:e.target.value||null}),children:[(0,Z.jsx)(`option`,{value:``,children:`Chosen by its size`}),s.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),l(t.finish?.wood,e=>r({wood:e}),`Wood`),c(t.finish?.paint??``,e=>r({paint:e}),`Paint`),(0,Z.jsx)(`button`,{"aria-pressed":!!t.grainTurn,className:t.grainTurn?`on`:``,onClick:()=>r({grainTurn:!t.grainTurn}),title:`The grain runs the long way; turned, it runs across`,children:`Turn the grain`}),i&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`span`,{className:`muted small`,children:[`Just the face you clicked (`,i,`):`]}),l(a?.wood,e=>o({wood:e}),`${i} face wood`),c(a?.paint??``,e=>o({paint:e}),`Face paint`),(0,Z.jsx)(`button`,{"aria-pressed":!!a?.band,className:a?.band?`on`:``,onClick:()=>o({band:!a?.band}),children:`Edgeband this face`})]})]})}var id={combine:`Combine`,subtract:`Subtract`,intersect:`Intersect`},ad={combine:`One solid of them all`,subtract:`Cut the others out of it`,intersect:`Keep only where they overlap`};function od(e){let t=e.picked.map(t=>e.designs.find(e=>e.id===t)).filter(e=>!!e),[n,r]=(0,Y.useState)(t[0]?.id??``),[i,a]=(0,Y.useState)(!1);if(t.length<2)return null;let o=t=>e.act({name:`design.solid`,inputs:{roomId:e.roomId,designIds:[n,...e.picked.filter(e=>e!==n)],op:t,...i?{keep:!0}:{}}});return(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Result is`}),(0,Z.jsx)(`select`,{"aria-label":`Which shape is kept, and cut from`,value:n,onChange:e=>r(e.target.value),children:t.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Z.jsxs)(`label`,{className:`check`,children:[(0,Z.jsx)(`input`,{type:`checkbox`,checked:i,onChange:e=>a(e.target.checked)}),` Keep the others too`]}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:sr.map(e=>(0,Z.jsx)(`button`,{title:ad[e],onClick:()=>o(e),children:id[e]},e))})]})}function sd(e){let[t,n]=(0,Y.useState)(null),[r,i]=(0,Y.useState)(Cr(1)),a=e.design,o=a.steps.flatMap((e,t)=>e.kind===`solid`?[{s:e,i:t}]:[]);if(!o.length)return null;let c=(t,n)=>e.run({name:`design.setSolid`,inputs:{roomId:e.roomId,designId:a.id,step:t,...n}});return(0,Z.jsx)(`div`,{className:`shape-menu-build`,children:o.map(({s:o,i:l})=>(0,Z.jsxs)(`div`,{className:`solid-step`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:er(o)}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:sr.map(e=>(0,Z.jsx)(`button`,{className:o.op===e?`on`:``,"aria-pressed":o.op===e,title:ad[e],onClick:()=>o.op!==e&&c(l,{op:e}),children:id[e]},e))}),e.display&&e.inputUnit&&o.pieces.map((a,o)=>{let d=`${l}.${o}`,f=a.steps[0],p=f?.kind===`block`&&!f.poly&&!f.sweep?f:null,m=(t,n,r)=>(0,Z.jsx)(s,{label:t,value:r,display:e.display,inputUnit:e.inputUnit,onCommit:e=>c(l,{piece:o,[n]:e,...p?.round&&n===`width`?{depth:e}:{}})});return t===d?(0,Z.jsxs)(`div`,{className:`solid-piece`,children:[(0,Z.jsx)(`strong`,{className:`small`,children:a.name}),p&&m(p.round?`Across`:`Width`,`width`,p.width),p&&!p.round&&m(`Depth`,`depth`,p.depth),p&&m(`Height`,`height`,p.height),(0,Z.jsx)(s,{label:`Move it by`,value:r,display:e.display,inputUnit:e.inputUnit,onCommit:i}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Z.jsxs)(`button`,{onClick:()=>c(l,{piece:o,dx:-r}),title:`Toward wall 1's left end`,children:[(0,Z.jsx)(u,{name:`left`}),` Left`]}),(0,Z.jsxs)(`button`,{onClick:()=>c(l,{piece:o,dx:r}),title:`Toward wall 1's right end`,children:[`Right `,(0,Z.jsx)(u,{name:`right`})]}),(0,Z.jsxs)(`button`,{onClick:()=>c(l,{piece:o,dy:-r}),title:`Toward wall 1`,children:[(0,Z.jsx)(u,{name:`up`}),` Back`]}),(0,Z.jsxs)(`button`,{onClick:()=>c(l,{piece:o,dy:r}),title:`Out into the room`,children:[`Out `,(0,Z.jsx)(u,{name:`down`})]}),(0,Z.jsx)(`button`,{onClick:()=>c(l,{piece:o,dz:r}),children:`Up`}),(0,Z.jsx)(`button`,{onClick:()=>c(l,{piece:o,dz:-r}),children:`Down`})]})]},d):(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>n(d),children:[`Move or size `,a.name,`…`]},d)}),(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.run({name:`design.takeApart`,inputs:{roomId:e.roomId,designId:a.id,step:l}}),e.onDone()),title:`Take this step off: the shapes that went into it come back`,children:`Take apart`})]},l))})}var cd=[`x`,`y`,`z`];function ld(e){let t=e[0];if(!t)return null;let n=[];for(let r of e){let e=mr(lr(fr(r.steps)));if(e)for(let i of[e.x0,e.x1])for(let a of[e.y0,e.y1])for(let o of[e.z0,e.z1])n.push(vr(t,qn(r,{x:i,y:a,z:o})))}if(!n.length)return null;let r={x:Math.min(...n.map(e=>e.x)),y:Math.min(...n.map(e=>e.y)),z:Math.min(...n.map(e=>e.z))},i={x:Math.max(...n.map(e=>e.x)),y:Math.max(...n.map(e=>e.y)),z:Math.max(...n.map(e=>e.z))};return{corners:Array.from({length:8},(e,n)=>qn(t,{x:n&1?i.x:r.x,y:n&2?i.y:r.y,z:n&4?i.z:r.z})),size:{x:i.x-r.x,y:i.y-r.y,z:i.z-r.z},first:t}}var ud=e=>7-e;function dd(e,t){let n=e.flatMap(e=>ld([e])?.corners??[]);if(!n.length)return null;let r=(Math.min(...n.map(e=>e[t]))+Math.max(...n.map(e=>e[t])))/2;return{n:{x:0,y:0,z:0,[t]:1},d:Math.round(r*1e6)/1e6}}function fd(e,t,n,r){let i=e.split(`,`).map(e=>e.trim());if(i.length!==1&&i.length!==3)return{ok:!1,error:`One number, or three: wide,deep,tall`};let a=(e,n)=>{let i=/^(\d+(\.\d*)?|\.\d+)\s*(%?)$/.exec(e);if(i)return Number(i[1])/(i[3]?100:1);if(!n)return`A size needs a direction: press → (wide), ← (deep) or ↑ (tall) first. A plain number (1.5) scales evenly.`;let a=r(e);return a.ok?t[n]>0?a.mm/t[n]:`There's nothing that way to scale.`:a.error},o={x:1,y:1,z:1};if(i.length===3)for(let[e,t]of i.entries()){if(!t)continue;let n=a(t,cd[e]);if(typeof n==`string`)return{ok:!1,error:n};o[cd[e]]=n}else{if(!i[0])return{ok:!1,error:`Type a factor (1.5) or a size (30").`};let e=a(i[0],n);if(typeof e==`string`)return{ok:!1,error:e};o=n?{...o,[n]:e}:{x:e,y:e,z:e}}return Object.values(o).some(e=>!(e>=.01&&e<=100))?{ok:!1,error:`That's a factor from 0.01 to 100.`}:{ok:!0,fx:o.x,fy:o.y,fz:o.z}}var pd=e=>String(Math.round(e*1e3)/1e3);function md(e,t,n){let r=`${n(t.x*e.fx)} wide × ${n(t.y*e.fy)} deep × ${n(t.z*e.fz)} tall`;return Math.abs(e.fx-e.fy)<1e-9&&Math.abs(e.fy-e.fz)<1e-9?`× ${pd(e.fx)}: ${r}`:r}function hd(e){let t=e.design,[n,r]=(0,Y.useState)(!1),[a,o]=(0,Y.useState)(t.group??t.name),s={roomId:e.roomId,designId:t.id},[c,l]=(0,Y.useState)(!1),[d,f]=(0,Y.useState)(t.name),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(t.build?.materialId??e.sheets?.[0]?.id??``),[_,v]=(0,Y.useState)(t.build?[...t.build.open]:[`front`]),[b,x]=(0,Y.useState)(t.build?.corners??`butt`),S=t.steps.every((e,t)=>t===0||e.kind===`sweep`)&&t.steps[0].kind===`block`&&!t.steps[0].round&&!t.steps[0].poly&&!t.steps[0].sweep,C=t=>{e.run(t),e.onClose()},w=e.materials?V(t,e.materials,e.designs):null;return e.picked&&e.picked.length>1?(0,Z.jsx)(yd,{...e,picked:e.picked,designs:e.designs??[],act:C}):(0,Z.jsxs)(`div`,{className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Z.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Z.jsx)(`strong`,{children:t.name}),t.component&&(0,Z.jsxs)(`span`,{className:`muted small`,children:[` · `,e.linked>1?`one of ${e.linked} linked copies`:`a component`]})]}),e.onDimensions&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>{e.onDimensions(),e.onClose()},children:`Enter dimensions…`}),c?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:n=>{n.preventDefault(),d.trim()&&d.trim()!==t.name?C({name:`design.rename`,inputs:{...s,name:d}}):e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name`,autoFocus:!0,value:d,onChange:e=>f(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Name it`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>l(!0),children:`Name…`}),t.follows&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Keeps up with its named sizes: `,Fn(t.follows),`.`]}),(0,Z.jsx)(td,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.designs?{designs:e.designs}:{}}),(0,Z.jsx)(sd,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.join?{display:e.join.display,inputUnit:e.join.inputUnit}:{}}),e.materials&&(0,Z.jsx)(nd,{roomId:e.roomId,shapes:[t],materials:e.materials,face:e.face??null,run:e.run}),e.materials&&(t.cnc||!w)&&(0,Z.jsxs)(`button`,{role:`menuitemcheckbox`,"aria-checked":!!t.cnc,onClick:()=>C({name:`design.confirmCnc`,inputs:{...s,on:!t.cnc}}),title:`Cut on the sheet with the cabinet parts: its outline, and the holes, pockets, dados and rabbets drawn on one face. Air-cut it first.`,children:[t.cnc?(0,Z.jsx)(u,{name:`checked`}):(0,Z.jsx)(u,{name:`unchecked`}),` Cut this on the CNC`]}),w&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[t.cnc?`Ticked, but cut by hand`:`Cut by hand, not on the CNC`,`: `,w,`.`]}),e.onSaveToLibrary&&(n?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),a.trim()&&e.onSaveToLibrary(a),e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:a,onChange:e=>o(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>r(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),t.component?(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>C({name:`design.makeUnique`,inputs:s}),title:`Cut this one loose: change it without changing the others`,children:`Make unique`}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>C({name:`design.makeComponent`,inputs:s}),title:`Its copies stay linked: change the shape of one and they all change`,children:`Make component`}),e.sheets&&e.sheets.length>0&&S&&(p?(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Made of`}),(0,Z.jsx)(`select`,{value:h,onChange:e=>g(e.target.value),children:e.sheets.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Left open (tap to change):`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:hr.map(e=>(0,Z.jsx)(`button`,{className:_.includes(e)?`on`:``,"aria-pressed":_.includes(e),onClick:()=>v(_.includes(e)?_.filter(t=>t!==e):[..._,e]),children:e},e))}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Corners:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces two`,children:[`butt`,`mitered`].map(e=>(0,Z.jsx)(`button`,{className:b===e?`on`:``,"aria-pressed":b===e,onClick:()=>x(e),children:e},e))}),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>C({name:`design.build`,inputs:{...s,materialId:h,open:_,corners:b}}),children:`Build it of panels`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>m(!0),title:`Turn it into panels of a sheet you have, on the cut list (Make It Buildable)`,children:t.build?`Change its panels…`:`Make it buildable…`})),t.build&&!p&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>C({name:`design.build`,inputs:{...s,materialId:null}}),children:`A solid shape again`}),(0,Z.jsx)(gd,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`this`}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>C({name:`design.move`,inputs:{...s,...Zn(t,t.at.angle+90)}}),children:[`Turn `,(0,Z.jsx)(u,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>C({name:`design.move`,inputs:{...s,...Zn(t,t.at.angle-90)}}),children:[`Turn 90° `,(0,Z.jsx)(u,{name:`rotate`})]}),(0,Z.jsx)(vd,{roomId:e.roomId,shapes:[t],act:C,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(e=>e!==`dxf`||!!i(t)).map(t=>(0,Z.jsx)(`button`,{title:Re[t],onClick:()=>(e.onExport(t),e.onClose()),children:y(t)},t))})]}),(0,Z.jsx)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.remove`,inputs:s}),e.onRemoved(),e.onClose()},children:`Delete`})]})}function gd(e){return(0,Z.jsxs)(Z.Fragment,{children:[e.seeThrough&&(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":e.seeThrough.on,onClick:()=>(e.seeThrough.toggle(),e.onClose()),title:e.seeThrough.on?`Draw it solid again`:`Draw it faint, edges and all, to see inside it and behind it. Clicks go through it. Only the view: nothing changes`,children:e.seeThrough.on?`Solid again`:`See through`}),e.onHide&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onHide(),e.onClose()),title:`Out of sight for now. Still in the job and on the cut list`,children:`Hide`}),e.onShowOnly&&(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>(e.onShowOnly(),e.onClose()),title:`Everything else out of sight for now: the other shapes, the walls and cabinets`,children:[`Show only `,e.what]})]})}function _d(e){let t=[e.first,...e.picked.filter(t=>t!==e.first)],n=n=>(e.act({name:`design.align`,inputs:{roomId:e.roomId,designIds:t,how:n}}),e.onClose()),r=(e,t)=>(0,Z.jsx)(`button`,{title:Te.find(t=>t.how===e).label,onClick:()=>n(e),children:t},e);return(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Line up on the one you right-clicked: flush`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`left`,`Left`),r(`right`,`Right`),r(`front`,`Front`),r(`back`,`Back`),r(`top`,`Top`),r(`bottom`,`Bottom`)]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Centre`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`middle-x`,`Side to side`),r(`middle-y`,`Front to back`),r(`middle-z`,`Up and down`)]}),t.length>=3&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Space evenly`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`space-x`,`Side to side`),r(`space-y`,`Front to back`),r(`space-z`,`Up and down`)]})]})]})}function vd(e){let t=t=>{let n=dd(e.shapes,t);n&&e.act({name:`design.mirror`,inputs:{roomId:e.roomId,designIds:e.shapes.map(e=>e.id),plane:n}})};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Flip where it stands:`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Z.jsxs)(`button`,{onClick:()=>t(`x`),title:`Left for right (red)`,children:[(0,Z.jsx)(u,{name:`flipAcross`}),` Left–right`]}),(0,Z.jsx)(`button`,{onClick:()=>t(`y`),title:`Front for back (green)`,children:`Front–back`}),(0,Z.jsxs)(`button`,{onClick:()=>t(`z`),title:`Top for bottom (blue)`,children:[(0,Z.jsx)(u,{name:`flipUp`}),` Top–bottom`]})]})]}),e.onTool&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`mirror`),e.onClose()),title:`Across a face or a plane you click (key I)`,children:`Mirror…`}),(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`scale`),e.onClose()),title:`Drag a corner, or type a factor or a size (key S)`,children:`Scale…`})]})]})}function yd(e){let[t,n]=(0,Y.useState)(!1),[r,a]=(0,Y.useState)(e.design.group??e.design.name),o=e.picked.length===2?e.picked.map(t=>e.designs.find(e=>e.id===t)):[],[s,c]=(0,Y.useState)(!1),[l,d]=(0,Y.useState)(!1),f=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=f.current,t=e?.offsetParent;(s||l)&&e&&t&&(e.style.top=`${Math.max(8,Math.min(e.offsetTop,t.clientHeight-e.offsetHeight-8))}px`)});let p={roomId:e.roomId,designIds:[...e.picked]},m=Be(e.designs,e.picked),h=e.design.group&&m===e.design.group?m:null,[g,_]=(0,Y.useState)(!1),[v,b]=(0,Y.useState)(h??``);return(0,Z.jsxs)(`div`,{ref:f,className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Z.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Z.jsx)(`strong`,{children:m}),h&&(0,Z.jsxs)(`span`,{className:`muted small`,children:[` · a group of `,e.picked.length,` · double-click to go inside`]})]}),g?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),h?v.trim()&&v.trim()!==h?e.act({name:`design.renameGroup`,inputs:{roomId:e.roomId,group:h,to:v}}):e.onClose():e.act({name:`design.group`,inputs:{...p,...v.trim()?{name:v}:{}}})},children:[(0,Z.jsx)(`input`,{"aria-label":`Group name`,autoFocus:!0,placeholder:`Side table`,value:v,onChange:e=>b(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:h?`Name it`:`Group`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>_(!0),title:`One thing: it picks, moves and copies as one, and lists under this name`,children:h?`Rename group…`:`Group these…`}),e.join&&o[0]&&o[1]&&(s?(0,Z.jsx)(ed,{...e.join,roomId:e.roomId,a:o[0],b:o[1],run:e.run,onDone:e.onClose,designs:e.designs}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>c(!0),title:`Dado, rabbet, mortise and tenon, dowels or screws, cut into both`,children:`Join these…`})),l?(0,Z.jsx)(od,{roomId:e.roomId,picked:e.picked,designs:e.designs,act:e.act}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>d(!0),title:`Make them one solid, cut one out of another, or keep where they overlap`,children:`Combine, subtract, intersect…`}),h&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.ungroup`,inputs:{roomId:e.roomId,group:h}}),children:`Ungroup`}),e.materials&&(0,Z.jsx)(nd,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),materials:e.materials,run:e.run}),e.onSaveToLibrary&&(t?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),r.trim()&&e.onSaveToLibrary(r),e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:r,onChange:e=>a(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>n(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),(0,Z.jsx)(gd,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`these`}),(0,Z.jsx)(_d,{roomId:e.roomId,first:e.design.id,picked:e.picked,act:e.act,onClose:e.onClose}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...p,by:90}}),children:[`Turn `,(0,Z.jsx)(u,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...p,by:-90}}),children:[`Turn 90° `,(0,Z.jsx)(u,{name:`rotate`})]}),(0,Z.jsx)(vd,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),act:e.act,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(t=>t!==`dxf`||e.designs.some(t=>e.picked.includes(t.id)&&i(t))).map(t=>(0,Z.jsx)(`button`,{title:Re[t],onClick:()=>(e.onExport(t),e.onClose()),children:y(t)},t))})]}),(0,Z.jsxs)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.removeMany`,inputs:p}),e.onRemoved(),e.onClose()},children:[`Delete `,e.picked.length,` shapes`]})]})}function bd(e){return e===`z`?{u:`width`,v:`depth`,out:`height`}:e===`y`?{u:`width`,v:`height`,out:`depth`}:{u:`depth`,v:`height`,out:`width`}}var xd=e=>Math.round(e*1e6)/1e6+0;function Sd(e,t,n,r){if(!(r>0))return`A new piece comes out from the face: how far? More than nothing.`;let[i,a]=Un(t.axis),o={};o[t.axis]=t.side===1?[t.at,t.at+r]:[t.at-r,t.at],o[i]=[n.u0,n.u1],o[a]=[n.v0,n.v1];let s=e.at.angle*Math.PI/180,[c,l]=[o.x[0],o.y[0]],u=xd(o.z[0]-Xn(e.steps)+(e.at.z??0));return u<-.001?`That would go into the floor.`:{x:xd(e.at.x+c*Math.cos(s)-l*Math.sin(s)),y:xd(e.at.y+c*Math.sin(s)+l*Math.cos(s)),z:Math.max(0,u),angle:e.at.angle,width:xd(o.x[1]-o.x[0]),depth:xd(o.y[1]-o.y[0]),height:xd(o.z[1]-o.z[0])}}var Cd={on:!1},wd=e=>{Cd.on=e.pointerType===`touch`},Td=()=>Cd.on?20:8,Ed=e=>Cd.on?e*2:e;function Dd(e,t){return!!t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>(e.pointerType===`touch`?12:4)}var Od=new Set([`box`,`line`,`arc`,`rect`,`circle`,`push`,`offset`,`follow`,`edge`,`move`,`rotate`,`copy`,`mirror`,`scale`,`dim`,`tape`,`section`,`delete`]);function kd(e){return e&&Od.has(e)?{ONE:null,TWO:yt.DOLLY_ROTATE}:{ONE:yt.ROTATE,TWO:yt.DOLLY_PAN}}var Ad=[`ArrowRight`,`red`,`Hold it to red (width)`,`arrowRight`],jd=[`ArrowLeft`,`green`,`Hold it to green (depth)`,`back`],Md=[`ArrowUp`,`blue`,`Hold it to blue (up)`,`arrowUp`],Nd=[`⌀`,`⌀ across`,`A diameter: ⌀3`];function Pd(e){return!!e&&!Fd.has(e)}var Fd=new Set([`select`,`delete`,`dim`,`name`]);function Id(e){switch(e){case`line`:case`arc`:return[Ad,jd,Md,[`a`,`arc / line`,`Switch between arcs and straight sides`]];case`circle`:return[Nd];case`follow`:return[[`d`,`⌀ rod`,`A round rod: d1`]];case`edge`:return[[`c`,`c chamfer`,`c1/4: a chamfer instead of a round-over`]];case`move`:return[Ad,jd,[`Control`,`Copy`,`Move a copy instead`]];case`mirror`:return[Ad,jd,Md,[`Control`,`Copy`,`A mirrored copy`]];case`scale`:return[[`ArrowRight`,`wide`,`Only wider or narrower`,`arrowRight`],[`ArrowLeft`,`deep`,`Only deeper or shallower`,`back`],[`ArrowUp`,`tall`,`Only taller or shorter`,`arrowUp`]];default:return[]}}var Ld=e=>!!e.asText;function Rd(e=550,t=(e,t)=>window.setTimeout(e,t),n=e=>window.clearTimeout(e)){let r=null,i=null,a=!1,o=()=>{r!==null&&n(r),r=null};return{down(n,s){o(),a=!1,i={x:n.clientX,y:n.clientY},r=t(()=>{r=null,a=s()},e)},move(e){r!==null&&Dd(e,i)&&o()},take(){o(),a=!0},cancel:o,pending:()=>r!==null,up(){o();let e=a;return a=!1,e}}}var zd=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`0`,`0`],[`.`,`.`],[`Backspace`,`Backspace`],[`Enter`,`Enter`]],Bd=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`Backspace`,`Backspace`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`more`,`more`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`hide`,`Hide`],[`0`,`0`],[`.`,`.`],[`Enter`,`Enter`]],Vd=[[`"`,`″ in`],[`@`,`@ edges`,`@3/4,2: place it from the face's edges`],[`r`,`r radius`,`r2: a radius, for arcs and rounded corners`],[`x`,`× copies`,`x4: a row of 4 copies`],[`Escape`,`Esc`]];function Hd(e,t=!1){let n=new KeyboardEvent(`keydown`,{key:e,bubbles:!0});t&&Object.defineProperty(n,"asText",{value:!0}),window.dispatchEvent(n)}var Ud=[...`abcdefghijklmnopqrstuvwxyz`,`_`],Wd=[[`+`,`+`],[`-`,`−`],[`*`,`×`],[`/`,`÷`],[`(`,`(`],[`)`,`)`],[`=`,`=`],[`,`,`,`],[` `,`space`]],Gd=[...`1234567890`,`.`];function Kd(e){let t=Id(e.tool),[n,r]=(0,Y.useState)(!0),[i,a]=(0,Y.useState)(!!e.letters),[o,s]=(0,Y.useState)(!1),c=e.send??Hd,l=e=>t=>{t.preventDefault(),t.stopPropagation(),c(e)},d=(e,t=e,n={})=>(0,Z.jsx)(`button`,{className:n.className,"aria-label":n.label,onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),c(e,!0)),children:t},e);if(e.docked&&e.wanted===!1)return null;if(!n)return(0,Z.jsx)(`button`,{className:`keypad-open`,"aria-expanded":!1,onClick:()=>r(!0),title:`Show the number pad`,children:`123`});if(i)return(0,Z.jsxs)(`div`,{className:`keypad keypad-abc${e.docked?` keypad-docked`:``}`,role:`group`,"aria-label":`Letters`,children:[!!e.sizes?.length&&(0,Z.jsx)(`div`,{className:`keypad-names`,children:e.sizes.map(e=>(0,Z.jsx)(`button`,{onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),[...e].forEach(e=>c(e,!0))),children:e},e))}),(0,Z.jsx)(`div`,{className:`keypad-letters`,children:Ud.map(e=>d(e))}),(0,Z.jsx)(`div`,{className:`keypad-letters keypad-digits`,children:Gd.map(e=>d(e))}),(0,Z.jsx)(`div`,{className:`keypad-letters keypad-signs`,children:Wd.map(([e,t])=>d(e,t))}),(0,Z.jsxs)(`div`,{className:`keypad-row`,children:[(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!1)),title:`Back to the number pad`,children:`123`}),d(`Backspace`,(0,Z.jsx)(u,{name:`backspace`,size:20}),{label:`Backspace`}),(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),e.stopPropagation(),c(`Escape`)),children:`Esc`}),d(`Enter`,`Enter`,{className:`keypad-enter`})]})]});let f=t.length>0&&(0,Z.jsx)(`div`,{className:`keypad-row keypad-tool`,children:t.map(([e,t,n,r])=>(0,Z.jsxs)(`button`,{title:n,onPointerDown:l(e),children:[r&&(0,Z.jsx)(u,{name:r}),` `,t]},t))}),p=(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!0)),title:`Letters: type a name, or width - 2*t`,children:`ABC`},`abc`);return e.docked?(0,Z.jsxs)(`div`,{className:`keypad keypad-docked`,role:`group`,"aria-label":`Number pad`,children:[f,o&&(0,Z.jsxs)(`div`,{className:`keypad-row keypad-less`,children:[Vd.map(([e,t,n])=>(0,Z.jsx)(`button`,{title:n,onPointerDown:l(e),children:t},e)),p]}),(0,Z.jsx)(`div`,{className:`keypad-keys`,children:Bd.map(([e,t])=>e===`more`?(0,Z.jsx)(`button`,{className:`keypad-more${o?` on`:``}`,"aria-expanded":o,title:`″ in, @ edges, r radius, × copies, Esc, ABC letters`,onClick:()=>s(!o),children:`more`},e):e===`hide`?(0,Z.jsx)(`button`,{className:`keypad-hide`,onClick:()=>(r(!1),s(!1)),title:`Hide the number pad`,children:`Hide`},e):(0,Z.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:l(e),children:e===`Backspace`?(0,Z.jsx)(u,{name:`backspace`,size:20}):t},e))})]}):(0,Z.jsxs)(`div`,{className:`keypad`,role:`group`,"aria-label":`Number pad`,children:[f,(0,Z.jsx)(`div`,{className:`keypad-keys`,children:zd.map(([e,t])=>(0,Z.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:l(e),children:e===`Backspace`?(0,Z.jsx)(u,{name:`backspace`,size:20}):t},e))}),(0,Z.jsxs)(`div`,{className:`keypad-row`,children:[Vd.map(([e,t,n])=>(0,Z.jsx)(`button`,{title:n,onPointerDown:t=>(t.preventDefault(),c(e)),children:t},e)),p,(0,Z.jsx)(`button`,{className:`keypad-hide`,onClick:()=>r(!1),title:`Hide the number pad`,children:`Hide`})]})]})}var qd={x:`across`,y:`out`,z:`up`};function Jd(e){let t=e.design,[n,r]=(0,Y.useState)(e.openWay??null),[i,a]=(0,Y.useState)(e.openWay?t.follows?.[e.openWay]?.expr??``:``),o={roomId:e.roomId,designId:t.id},s=t.hold?e.designs.find(e=>e.id===t.hold.to)?.name??`another shape`:``;return(0,Z.jsxs)(Z.Fragment,{children:[[`x`,`y`,`z`].map(s=>{let c=t.follows?.[s];return c?(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[n===s?(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`${t.name}: ${qd[s]}`,value:i,onChange:e=>a(e.target.value),onKeyDown:t=>{t.key===`Enter`&&i.trim()&&(e.run({name:`design.follow`,inputs:{...o,way:s,expr:i,unit:e.inputUnit}}),r(null)),t.key===`Escape`&&r(null)},onBlur:()=>r(null)}):(0,Z.jsxs)(`button`,{className:`timeline-label`,title:`Placed by name: it follows when the size changes. Click to change it.`,onClick:()=>(a(c.expr),r(s)),children:[qd[s],` = `,(0,Z.jsx)(`em`,{className:`timeline-typed`,children:c.expr})]}),(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Stop following ${c.expr} (it stays where it is)`,"aria-label":`Stop following ${c.expr}`,onClick:()=>e.run({name:`design.follow`,inputs:{...o,way:s,expr:null}}),children:(0,Z.jsx)(u,{name:`close`,size:14})})]},s):null}),t.hold&&(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[(0,Z.jsxs)(`span`,{className:`timeline-label`,title:`Dropped on its corner: it stays there when sizes change or that shape moves. To change it, drag it onto another corner.`,children:[`Held to `,(0,Z.jsx)(`em`,{className:`timeline-typed`,children:s}),` (`,Ln(t.hold.ways),`)`]}),(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Let go of ${s} (it stays where it is)`,"aria-label":`Let go of ${s}`,onClick:()=>e.run({name:`design.unhold`,inputs:o}),children:(0,Z.jsx)(u,{name:`close`,size:14})})]})]})}function Yd(e,t){if(e.kind===`sweep`||e.kind===`block`&&e.sweep){let n=(e.kind,e.sweep),r=On(n.profile),i=nr(n).reduce((e,t)=>e+t.length,0);return{title:`${e.kind===`sweep`&&e.cut?`Edge profile`:An(n.profile)?`Rod`:`Molding`} ${An(n.profile)?`⌀${t(r.wide)}`:`${t(r.wide)} × ${t(r.high)}`}, ${t(Math.round(i*64/25.4)*(25.4/64))} run`,value:r.wide,field:`by`}}if(e.kind===`block`)return{title:`${e.poly?`${Cn(e.poly)?`Curved shape`:`Shape`} ${t(e.width)} × ${t(e.depth)}`:e.round?`Cylinder ⌀${t(e.width)}`:`Box ${t(e.width)} × ${t(e.depth)}`}, ${t(e.height)} tall`,value:e.height,field:`height`,...e.exprs?.height?{typed:e.exprs.height}:{}};if(e.kind===`edge`)return{title:`${e.shape===`round`?`Round-over`:`Chamfer`} ${t(e.r)} · ${Gn(e.axis,e.side)}${e.around?`, all around`:``}`,value:e.r,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}};if(e.kind===`solid`)return{title:er(e),value:0,field:`by`};if(e.joint)return{title:`Joint: ${e.joint.words}`,value:e.by,field:`by`};let n=e.rect.u1-e.rect.u0,r=e.rect.v1-e.rect.v0;return{title:`${e.poly?Cn(e.poly)?`curved`:`${e.poly.length}-sided`:e.round?`⌀${t(n)}`:`${t(n)} × ${t(r)}`} ${e.through?`hole through`:e.by>0?e.round?`post`:`out`:e.round?`hole`:`pocket`}${e.through?``:` ${e.by>0?`↑`:`↓`}${t(Math.abs(e.by))}`} · ${Gn(e.axis,e.side)}`,value:e.by,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}}}var Xd=(e,t)=>t.place??or(e,t.axis,t.rect,!!(t.round||t.poly));function Zd(e,t){let n=e[t],r=e[0];if(!n||r?.kind!==`block`)return[];let i=e=>e?{expr:e}:{};if(n.kind===`sweep`||n.kind===`block`&&n.sweep){let e=(n.kind,n.sweep),t=On(e.profile),r=n.exprs;return An(e.profile)?[{key:`profileWide`,label:`across`,mm:t.wide,...i(r?.width)}]:[{key:`profileWide`,label:`profile wide`,mm:t.wide,...i(r?.width)},{key:`profileHigh`,label:`profile high`,mm:t.high,...i(r?.height)}]}if(n.kind===`block`){let e={key:`height`,label:`tall`,mm:n.height,...i(n.exprs?.height)};return n.poly?[e]:n.round?[{key:`width`,label:`across`,mm:n.width,...i(n.exprs?.width)},e]:[{key:`width`,label:`wide`,mm:n.width,...i(n.exprs?.width)},{key:`depth`,label:`deep`,mm:n.depth,...i(n.exprs?.depth)},e]}if(n.kind===`edge`)return[{key:`by`,label:n.shape===`round`?`radius`:`chamfer`,mm:n.r,...i(n.exprs?.by)}];if(n.kind===`solid`||n.joint)return[];let a=Xd(r,n),o=[],s=n.rect.u1-n.rect.u0,c=n.rect.v1-n.rect.v0;n.round?o.push({key:`u.size`,label:`across`,mm:s,...i(a.u.size?.expr)}):n.poly||o.push({key:`u.size`,label:`wide`,mm:s,...i(a.u.size?.expr)},{key:`v.size`,label:`high`,mm:c,...i(a.v.size?.expr)});let[l,u]=Un(n.axis);for(let e of[`u`,`v`]){let t=a[e],s=e===`u`?`left`:`bottom`,c=e===`u`?`right`:`top`,[d,f]=e===`u`?[n.rect.u0,n.rect.u1]:[n.rect.v0,n.rect.v1],p=ur(r,e===`u`?l:u);t.low&&o.push({key:`${e}.low`,label:`from ${s}`,mm:d,...i(t.low.expr)}),t.high&&o.push({key:`${e}.high`,label:`from ${c}`,mm:p-f,...i(t.high.expr)}),t.center&&o.push({key:`${e}.low`,label:`centered, from ${s}`,mm:d})}return n.through||o.push({key:`by`,label:n.by>0?`out`:`in`,mm:Math.abs(n.by),...i(n.exprs?.by)}),o}function Qd(e,t,n,r,i,a,o){let s=t[n],c=t[0];if(!s||c?.kind!==`block`)return{ok:!1,error:`Which step?`};let l=xr(i,a,o);if(!l.ok)return l;let u=br(i)?i.trim():void 0,d=t=>({ok:!0,call:{name:`design.setStep`,inputs:{...e,step:n,...t}}});if(r===`profileWide`||r===`profileHigh`)return l.mm>0?d({[r]:l.mm,...u?{exprs:{[r===`profileWide`?`width`:`height`]:u,unit:o}}:{}}):{ok:!1,error:`A size has to be more than nothing.`};if(s.kind===`sweep`)return{ok:!1,error:`Which number?`};if(s.kind===`block`){let e=s.round&&r===`width`;return d({[r]:l.mm,...e?{depth:l.mm}:{},...u?{exprs:{[r]:u,...e?{depth:u}:{},unit:o}}:{}})}if(r===`by`){let e=s.kind===`push`&&!/^\s*-/.test(i)&&l.mm>0&&s.by<0;return d({by:e?-l.mm:l.mm,...u?{exprs:{by:e?`-(${u})`:u,unit:o}}:{}})}if(s.kind!==`push`)return{ok:!1,error:`Which number?`};let[f,p]=r.split(`.`);if(p===`size`?!(l.mm>0):l.mm<0)return{ok:!1,error:p===`size`?`A size has to be more than nothing.`:`A distance from an edge can't be less than nothing.`};let m=Xd(c,s),[h,g]=Un(s.axis),_={mm:l.mm,...u?{expr:u}:{}},v=e=>{let[t,n]=e===`u`?[s.rect.u0,s.rect.u1]:[s.rect.v0,s.rect.v1];return Qn(m[e],p,_,t,n,ur(c,e===`u`?h:g))};return d({place:{...s.round&&p===`size`?{u:v(`u`),v:v(`v`)}:{[f]:v(f)},unit:o}})}function $d(e){let t=e.design,n=t=>wr(t,e.display),[r,i]=(0,Y.useState)(e.openStep??null),[a,o]=(0,Y.useState)(null),[s,c]=(0,Y.useState)(``),[l,d]=(0,Y.useState)(null),f={roomId:e.roomId,designId:t.id},p=()=>(o(null),d(null)),m=()=>{if(!a)return;let n=Qd(f,t.steps,a.i,a.key,s,e.sizes,e.inputUnit);if(!n.ok)return d(n.error);e.run(n.call),p()};return(0,Z.jsxs)(`div`,{className:`sketch-timeline`,role:`list`,"aria-label":`${t.name}'s steps`,children:[(0,Z.jsxs)(`span`,{className:`timeline-name`,children:[t.name,t.build&&(0,Z.jsxs)(`em`,{className:`timeline-typed`,children:[` · panels`,t.build.open.length?`, open ${t.build.open.join(` & `)}`:``]})]}),t.steps.map((l,h)=>{let g=Yd(l,n),_=Zd(t.steps,h),v=_.filter(e=>e.expr).map(e=>`${e.label} = ${e.expr}`),y=h===t.steps.filter(e=>!(e.kind===`push`&&e.joint)).length-1&&h>0;return(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip${r===h?` editing`:``}`,title:g.title,children:[(0,Z.jsx)(`span`,{className:`timeline-n`,children:h+1}),(0,Z.jsxs)(`button`,{className:`timeline-label`,"aria-expanded":r===h,onClick:()=>(p(),i(r===h?null:h)),children:[g.title,v.length?(0,Z.jsxs)(`em`,{className:`timeline-typed`,children:[` · `,v.join(`, `)]}):null]}),r===h&&_.map(e=>a?.i===h&&a.key===e.key?(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`Step ${h+1}: ${e.label}`,value:s,onChange:e=>(c(e.target.value),d(null)),onKeyDown:e=>{e.key===`Enter`&&m(),e.key===`Escape`&&p()},onBlur:p},e.key):(0,Z.jsxs)(`button`,{className:`timeline-num`,title:e.expr?`${e.label}: ${e.expr}`:e.label,onClick:()=>{o({i:h,key:e.key}),d(null),c(e.expr??n(e.mm).replace(/^≈ /,``))},children:[(0,Z.jsx)(`span`,{className:`muted`,children:e.label}),` `,n(e.mm)]},e.key)),y&&a?.i!==h&&(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Take this step off`,"aria-label":`Take this step off`,onClick:()=>e.run({name:`design.dropStep`,inputs:f}),children:(0,Z.jsx)(u,{name:`close`,size:14})})]},h)}),(0,Z.jsx)(Jd,{roomId:e.roomId,design:t,designs:e.designs??[],inputUnit:e.inputUnit,run:e.run}),(t.joints??[]).filter(e=>e.off).map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:R(`${e.words}. Move the pieces back together, or right-click and take the joint apart.`),children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[(0,Z.jsx)(u,{name:`warn`,size:14}),` `,e.off,`: its joint is off`]})},e.id)),e.warnings?.map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`Right-click the piece for the fixes: miter the ends, shorten them, or move a rail.`,children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[(0,Z.jsx)(u,{name:`warn`,size:14}),` `,e]})},e)),t.unjoined?.map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`This piece was copied without ${e}, so it is plain here. Join it again if you want the joint.`,children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[`Copied without its joint with `,e]})},e)),l&&(0,Z.jsx)(`span`,{className:`timeline-problem`,children:l})]})}var ef={x:[1,2],y:[0,2],z:[0,1]},tf=(e,t)=>`${Math.round(e*100)},${Math.round(t*100)}`;function nf(e,t,n){let[r,i]=ef[n],a=t=>[e.positions[t*3+r],e.positions[t*3+i]],o=new Map;for(let n=0;n<e.faceOf.length;n++){if(e.faceOf[n]!==t)continue;let r=[0,1,2].map(t=>a(e.triangles[n*3+t]));for(let e=0;e<3;e++){let t=r[e],n=r[(e+1)%3],i=[tf(...t),tf(...n)].sort().join(`|`),a=o.get(i);a?a.n++:o.set(i,{a:t,b:n,n:1})}}let s=[...o.values()].filter(e=>e.n===1),c=[],l=new Set(s);for(;l.size;){let e=l.values().next().value;l.delete(e);let t=[e.a,e.b];for(let e=0;e<1e5;e++){let e=t[t.length-1],n=[...l].find(t=>tf(...t.a)===tf(...e)||tf(...t.b)===tf(...e));if(!n)break;l.delete(n),t.push(tf(...n.a)===tf(...e)?n.b:n.a)}c.push(t)}if(c.length<=1)return[];let u=e=>({u0:Math.min(...e.map(e=>e[0])),v0:Math.min(...e.map(e=>e[1])),u1:Math.max(...e.map(e=>e[0])),v1:Math.max(...e.map(e=>e[1]))}),d=e=>(e.u1-e.u0)*(e.v1-e.v0),f=c.map(u),p=f.reduce((e,t)=>d(t)>d(e)?t:e),m=[];for(let e=0;e<c.length;e++){if(f[e]===p)continue;let t=f[e];if(!c[e].every(([e,n])=>Math.abs(e-t.u0)<.01||Math.abs(e-t.u1)<.01||Math.abs(n-t.v0)<.01||Math.abs(n-t.v1)<.01))return`shaped`;m.push(t)}return m}function rf(e,t){if(!t.length)return[e];let n=[...new Set([e.u0,e.u1,...t.flatMap(e=>[e.u0,e.u1])])].filter(t=>t>=e.u0&&t<=e.u1).sort((e,t)=>e-t),r=[...new Set([e.v0,e.v1,...t.flatMap(e=>[e.v0,e.v1])])].filter(t=>t>=e.v0&&t<=e.v1).sort((e,t)=>e-t),i=[];for(let e=0;e+1<r.length;e++){let a=null;for(let o=0;o+1<n.length;o++){let s={u0:n[o],v0:r[e],u1:n[o+1],v1:r[e+1]},c=(s.u0+s.u1)/2,l=(s.v0+s.v1)/2;t.some(e=>c>e.u0&&c<e.u1&&l>e.v0&&l<e.v1)?(a&&i.push(a),a=null):a=a===null?s:{u0:a.u0,v0:a.v0,u1:s.u1,v1:a.v1}}a&&i.push(a)}return i}function af(e,t){let n=Math.abs(t.x),r=Math.abs(t.y),i=Math.abs(t.z);return n>=r&&n>=i?{axis:`x`,side:t.x>0?1:-1,at:t.x>0?e.x1:e.x0,rect:{u0:e.y0,v0:e.z0,u1:e.y1,v1:e.z1}}:r>=i?{axis:`z`,side:t.y>0?1:-1,at:t.y>0?e.z1:e.z0,rect:{u0:e.x0,v0:e.y0,u1:e.x1,v1:e.y1}}:{axis:`y`,side:t.z>0?1:-1,at:t.z>0?e.y1:e.y0,rect:{u0:e.x0,v0:e.z0,u1:e.x1,v1:e.z1}}}var of=new WeakMap;function sf(e,t,n){let r=of.get(e);r||of.set(e,r=new Map);let i=r.get(t);return i===void 0&&r.set(t,i=nf(e,t,n)),i}function cf(e){let t=e.object.userData.solid;if(t){let n=e.faceIndex===void 0||e.faceIndex===null?void 0:t.faceOf[e.faceIndex],r=n===void 0?void 0:t.faces[n],i=r?Wn(r):null;if(!i||n===void 0)return null;let a=sf(t,n,i.axis);return{...i,index:n,...a===`shaped`||a.length?{holes:a}:{}}}return e.face&&e.object.userData.block?af(e.object.userData.block,e.face.normal):null}function lf(e,t){let n=e.kind===`floor`?`z`:e.face.axis,r=n===`z`?t===`u`?`x`:`y`:n===`x`?t===`u`?`y`:`z`:t===`u`?`x`:`z`;return r===`x`?{color:`#d93025`,name:`red`}:r===`y`?{color:`#2e9e3e`,name:`green`}:{color:`#1d4fd8`,name:`blue`}}function uf(e){let t=e.object.userData.solid;return t&&e.faceIndex!==void 0&&e.faceIndex!==null?t.faceOf[e.faceIndex]:void 0}var df=e=>`${e.u.toFixed(3)},${e.v.toFixed(3)}`;function ff(e,t,n){let r=e=>Math.round(e*1e3)/1e3,i=t=>fn(n,{x:r(e.positions[t*3]),y:r(e.positions[t*3+1]),z:r(e.positions[t*3+2])}),a=new Map,o=e.triangles.length/3;for(let n=0;n<o;n++)if(e.faceOf[n]===t)for(let t=0;t<3;t++){let r=e.triangles[n*3+t],i=e.triangles[n*3+(t+1)%3],o=r<i?`${r}-${i}`:`${i}-${r}`,s=a.get(o);s?s[2]++:a.set(o,[r,i,1])}let s=new Map,c=new Map;for(let[e,t,n]of a.values()){if(n!==1)continue;let r=i(e),a=i(t);c.set(df(r),r),c.set(df(a),a),(s.get(df(r))??s.set(df(r),[]).get(df(r))).push(a),(s.get(df(a))??s.set(df(a),[]).get(df(a))).push(r)}let l=new Set,u=[];for(let e of c.keys()){if(l.has(e))continue;let t=[],n=e,r;for(;n&&!l.has(n);){l.add(n),t.push(c.get(n));let e=(s.get(n)??[]).find(e=>df(e)!==r&&!l.has(df(e)))??void 0;r=n,n=e?df(e):void 0}t.length>=3&&u.push(t)}let d=[],f=[];for(let e of u){for(let t=0;t<e.length;t++)f.push({a:e[t],b:e[(t+1)%e.length]});let t=e.filter((t,n)=>{let r=e[(n-1+e.length)%e.length],i=e[(n+1)%e.length],a=(t.u-r.u)*(i.v-t.v)-(t.v-r.v)*(i.u-t.u),o=Math.hypot(t.u-r.u,t.v-r.v)*Math.hypot(i.u-t.u,i.v-t.v);return o>0&&Math.abs(a)/o>.001}),n={u:e.reduce((e,t)=>e+t.u,0)/e.length,v:e.reduce((e,t)=>e+t.v,0)/e.length},r=e.map(e=>Math.hypot(e.u-n.u,e.v-n.v)),i=r.reduce((e,t)=>e+t,0)/r.length;if(t.length>=12&&r.every(e=>Math.abs(e-i)<Math.max(.05,i*.01)))d.push({...n,kind:`center`});else for(let e=0;e<t.length;e++){let n=t[e],r=t[(e+1)%t.length];d.push({...n,kind:`corner`}),d.push({u:(n.u+r.u)/2,v:(n.v+r.v)/2,kind:`midpoint`})}}return{points:d,segments:f}}function pf(e,t){return[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].every(([t,n])=>e.points.some(e=>e.kind===`corner`&&Math.abs(e.u-t)<.05&&Math.abs(e.v-n)<.05))}var mf={corner:`endpoint`,midpoint:`midpoint`,center:`center`};function hf(e,t,n,r,i){let a=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(t){let o=null;for(let n of t.points)a(n,e)<=i&&(!o||a(n,e)<a(o,e)-1e-9)&&(o=n);if(o)return{p:{u:o.u,v:o.v},kind:o.kind,words:mf[o.kind],guides:[]};let s=null,c=i;for(let n of t.segments){let t=n.b.u-n.a.u,r=n.b.v-n.a.v,i=t*t+r*r;if(i===0)continue;let o=Math.max(0,Math.min(1,((e.u-n.a.u)*t+(e.v-n.a.v)*r)/i)),l={u:n.a.u+o*t,v:n.a.v+o*r};a(l,e)<=c&&(c=a(l,e),s={p:l,s:n})}if(s){let{a:t,b:i}=s.s,a=n?gf(e,n,r):e,o=(e,t,n)=>Math.min(Math.max(t,n),Math.max(Math.min(t,n),e));return{p:Math.abs(t.v-i.v)<1e-6?{u:o(a.u,t.u,i.u),v:t.v}:Math.abs(t.u-i.u)<1e-6?{u:t.u,v:o(a.v,t.v,i.v)}:s.p,kind:`edge`,words:`on edge`,guides:[]}}let l=null,u=null;for(let n of t.points)Math.abs(n.u-e.u)<=i&&(!l||Math.abs(n.u-e.u)<Math.abs(l.u-e.u))&&(l=n),Math.abs(n.v-e.v)<=i&&(!u||Math.abs(n.v-e.v)<Math.abs(u.v-e.v))&&(u=n);if(l||u){let t=n?gf(e,n,r):e,i={u:l?l.u:t.u,v:u?u.v:t.v},a=[l,u].filter(e=>!!e).map(e=>({from:{u:e.u,v:e.v},to:i})),o=e=>mf[e.kind];return l&&u&&l.kind===`midpoint`&&u.kind===`midpoint`&&(l.u!==u.u||l.v!==u.v)?{p:i,kind:`middle`,words:`dead center`,guides:a}:{p:i,kind:`lined-up`,words:l&&u?`lined up with two ${l.kind===u.kind?o(l)+`s`:`points`}`:`lined up with ${o(l??u)}`,guides:a}}}if(n){let t=(n.u0+n.u1)/2,a=(n.v0+n.v1)/2,o=gf(e,n,r),s=Math.abs(e.u-t)<=i,c=Math.abs(e.v-a)<=i;return s||c?{p:{u:s?t:o.u,v:c?a:o.v},kind:`middle`,words:s&&c?`dead center`:`centered`,guides:[]}:{p:o,kind:`step`,words:``,guides:[]}}return{p:{u:Math.round(e.u/r)*r,v:Math.round(e.v/r)*r},kind:`step`,words:``,guides:[]}}function gf(e,t,n){let r=(e,t,r)=>Math.min(r,Math.max(t,t+Math.round((Math.min(r,Math.max(t,e))-t)/n)*n));return{u:r(e.u,t.u0,t.u1),v:r(e.v,t.v0,t.v1)}}function _f(e,t,n,r,i,a,o){let s=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(n&&!o){let r=null;for(let i of n.points)s(i,e)<=a&&s(i,t)>1e-6&&(!r||s(i,e)<s(r,e))&&(r=i);if(r)return{p:{u:r.u,v:r.v},kind:r.kind,words:mf[r.kind],guides:[]}}let c=e.u-t.u,l=e.v-t.v,u=Math.atan2(Math.abs(l),Math.abs(c))*180/Math.PI,d=o??(Math.hypot(c,l)>a&&u<=4?`u`:Math.hypot(c,l)>a&&u>=86?`v`:void 0);if(d){let r=d===`u`?e.u:e.v,o=d===`u`?t.u:t.v,s=o+Math.round((r-o)/i)*i,c=[],l=``,u=null;for(let e of n?.points??[]){let t=d===`u`?e.u:e.v;Math.abs(t-r)<=a&&(!u||Math.abs(t-r)<Math.abs((d===`u`?u.u:u.v)-r))&&(u=e)}u&&(s=d===`u`?u.u:u.v);let f=d===`u`?{u:s,v:t.v}:{u:t.u,v:s};return u&&(c=[{from:{u:u.u,v:u.v},to:f}],l=`lined up with ${mf[u.kind]}`),{p:f,kind:`axis`,words:l,guides:c,axis:d}}return hf(e,n,r,i,a)}function vf(e,t,n){let r=t.u-e.u,i=t.v-e.v,a=Math.hypot(r,i);return a<1e-9?{u:e.u+n,v:e.v}:{u:e.u+r/a*n,v:e.v+i/a*n}}function yf(e,t){return e.flatMap(e=>{let n=mr(lr(e.steps));if(!n||Math.abs((e.at.z??0)+n.z1-n.z0-t)>.5)return[];let r=j(e);return[r.x0,r.x1].flatMap(e=>[r.y0,r.y1].map(n=>({x:e,y:n,z:t})))})}function bf(e,t,n,r,i){let a=(e,t)=>t+Math.round((e-t)/r)*r,o={u:a(e.u,t.u),v:a(e.v,t.v)},s=[...n,t].map(e=>({u:e.u,v:e.v,kind:`corner`})),c=s.find(t=>Math.hypot(t.u-e.u,t.v-e.v)<=i);return c&&(c.u!==t.u||c.v!==t.v)?hf(e,{points:s,segments:[]},null,r,i):hf(o,{points:s,segments:[]},null,r,i)}function xf(e){let{renderer:t,camera:n,content:r,jobNow:i,roomNow:a,sketchNow:o,unitNow:s,setHint:c}=e,l=e=>{let i=t.domElement.getBoundingClientRect(),a=new ft;return a.setFromCamera(new Et((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),a.intersectObjects(r.children,!0).find(e=>e.object.userData.cabinetId)?.object.userData.cabinetId},u=e=>{let r=t.domElement.getBoundingClientRect(),i=new ft;return i.setFromCamera(new Et((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),n),i},d=e=>{let t=null;return r.traverse(n=>{!t&&n instanceof G&&n.userData.designId===e&&n.parent&&(t=n)}),t},f=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(t.kind===`floor`&&t.stand)return Lu(n,r,t.stand);if(t.kind===`floor`){if(Math.abs(r.y)<1e-9)return null;let t=-n.y/r.y;if(t<=0)return null;let i=e.ray.at(t,new q);return{u:i.x,v:i.z}}let i=d(t.designId);if(!i?.parent)return null;let a=i.parent,o=i.userData.lift??0;a.updateMatrixWorld();let s=a.worldToLocal(n.clone()),c=a.worldToLocal(n.clone().add(r)).sub(s),l=t.face,u=l.axis===`x`?`x`:l.axis===`y`?`z`:`y`,f=l.axis===`z`?l.at+o:l.at;if(Math.abs(c[u])<1e-9)return null;let p=s.clone().addScaledVector(c,(f-s[u])/c[u]);return fn(l.axis,{x:p.x,y:p.z,z:p.y-o})},p=(e,t)=>{if(e.kind===`floor`&&e.stand){let n=Ru(e.stand,t);return new q(n.x,n.y,n.z)}if(e.kind===`floor`)return new q(t.u,0,t.v);let n=d(e.designId);if(!n?.parent)return null;let r=n.userData.lift??0,i=Sr(e.face.axis,e.face.at,t);return n.parent.updateMatrixWorld(),n.parent.localToWorld(new q(i.x,i.z+r,i.y))},m=e=>{let r=t.domElement.getBoundingClientRect(),i=e.clone().project(n);return{x:(i.x+1)/2*r.width,y:(1-i.y)/2*r.height}},h=new WeakMap,g=e=>{if(e.kind!==`face`||e.index===void 0)return null;let t=d(e.designId)?.userData.solid;if(!t)return null;let n=h.get(t);n||h.set(t,n=new Map);let r=n.get(e.index);return r||n.set(e.index,r=ff(t,e.index,e.face.axis)),r},_=(e,r,i=[])=>{let a=p(r,e),o=t.domElement.getBoundingClientRect(),s=2*(a?n.position.distanceTo(a):3e3)*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,o.height),c=g(r),l=i.map(e=>({...e,kind:`corner`})),u=b(r),d=hf(e,c||l.length||u.segments.length?{points:[...c?.points??[],...l,...u.points],segments:[...c?.segments??[],...u.segments]}:null,r.kind===`face`?r.face.rect:null,Zl,Td()*s);return(d.kind===`edge`||d.kind===`corner`)&&de(d.p,u.segments)?{...d,words:`on guide`}:d},v=(e,r,o)=>{let s=p(r,e),c=t.domElement.getBoundingClientRect(),l=s?n.position.distanceTo(s):3e3,u=Td()*(2*l*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,c.height)),d=i.current.rooms?.find(e=>e.id===a.current)?.designs??[];return bf(e,o,s?yf(d,s.y).map(e=>y(r,e)):[],Zl,u)},y=(e,t)=>{if(e.kind===`floor`)return{u:t.x,v:t.y,off:t.z};let n=d(e.designId);if(!n?.parent)return{u:0,v:0,off:1/0};n.parent.updateMatrixWorld();let r=n.parent.worldToLocal(new q(t.x,t.z,t.y)),i={x:r.x,y:r.z,z:r.y-(n.userData.lift??0)};return{...fn(e.face.axis,i),off:i[e.face.axis]-e.face.at}},b=e=>{let t=o.current?i.current.rooms?.find(e=>e.id===a.current)?.guides??[]:[];return ye(t,t=>y(e,t),e.kind===`face`?e.face.rect:null)},x=e=>({x:e.x,y:e.z,z:e.y}),S=e=>{let t=u(e),n=w(t);if(n===`curved`||n===`blocked`){let e=t.intersectObjects(r.children,!0).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);return c(null),e?{at:x(e.point),...e.object.userData.designId?{designId:e.object.userData.designId}:{}}:null}let i=f(t,n);if(!i)return null;let a=_(i,n);C(n,a,{words:void 0});let o=p(n,a.p);if(!o)return null;let s=e=>x(p(n,e));return{at:x(o),on:a.p,...n.kind===`face`?{designId:n.designId}:{},plane:{face:n.kind===`face`?n.face.rect:null,toRoom:s,under:e=>f(u(e),n)}}},C=(e,t,n)=>{let r=p(e,t.p),i=r&&t.kind!==`step`?{...m(r),kind:t.kind}:null,a=t.guides.flatMap(t=>{let n=p(e,t.from),r=p(e,t.to);if(!n||!r)return[];let i=m(n),a=m(r);return[{x1:i.x,y1:i.y,x2:a.x,y2:a.y}]});c({marker:i,guides:a,...n})},w=e=>{let t=e.intersectObjects(r.children,!0).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);if(!t||t.object.userData.floor)return{kind:`floor`};if(!t.object.userData.designId)return`blocked`;let n=cf(t);return n?{kind:`face`,designId:t.object.userData.designId,face:n,index:uf(t)}:`curved`},T=()=>i.current.sizes??[],E=e=>{let t=xr(e,T(),s.current);return t.ok?{ok:!0,mm:t.mm,expr:br(e)?e.trim():void 0}:t},D=e=>{let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim()).filter(Boolean)};return{designNow:e=>i.current.rooms?.find(e=>e.id===a.current)?.designs?.find(t=>t.id===e),fmt:e=>wr(e,{style:`fraction`,precision:64}),unit:()=>s.current,cabinetAt:l,rayAt:u,meshOf:d,pointOn:f,toWorld:p,toScreen:m,featuresOf:g,inferAt:_,inferSpan:v,inTarget:y,guidesOn:b,inRoom:x,snapSpot:S,showHint:C,targetAt:w,sizesNow:T,readLen:E,splitTop:D,isPair:e=>D(e).length===2||!br(e)&&/[x×]/i.test(e),readPair:e=>{let t=D(e);if(t.length===2){let e=E(t[0]);if(!e.ok)return e;let n=E(t[1]);return n.ok?!(e.mm>0)||!(n.mm>0)?{ok:!1,error:`A size has to be more than nothing.`}:{ok:!0,width:e.mm,height:n.mm,exprs:{...e.expr?{width:e.expr}:{},...n.expr?{height:n.expr}:{}}}:n}let n=Rn(e,{inputUnit:s.current});return n.ok?{...n,exprs:{}}:n}}}function Sf(e,t){let{rayAt:n,targetAt:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,readLen:c,fmt:l}=e,{renderer:u,camera:d,sketchNow:f,toolNow:p,runNow:m,roomNow:h,pickRef:g,setHint:_,setCarryInfo:v}=t,y=null,b=null,x=``,S={r:Cr(1/4),shape:`round`},C=()=>f.current&&p.current===`edge`,w=e=>{let t=n(e),o=r(t);if(o===`curved`||o===`blocked`||o.kind!==`face`)return null;let c=i(t,o);if(!c)return null;let l=a(o,c),f=u.domElement.getBoundingClientRect(),p=l?d.position.distanceTo(l):3e3,m=Ed(14)*(2*p*Math.tan(d.fov/2*Math.PI/180)/Math.max(1,f.height)),h=o.face.rect,g=[{target:o,along:`u`,c:h.v0,from:h.u0,to:h.u1,inward:1,d:Math.abs(c.v-h.v0)},{target:o,along:`u`,c:h.v1,from:h.u0,to:h.u1,inward:-1,d:Math.abs(c.v-h.v1)},{target:o,along:`v`,c:h.u0,from:h.v0,to:h.v1,inward:1,d:Math.abs(c.u-h.u0)},{target:o,along:`v`,c:h.u1,from:h.v0,to:h.v1,inward:-1,d:Math.abs(c.u-h.u1)}].sort((e,t)=>e.d-t.d)[0];if(g.d<=m)return g;let _=s(o);return _&&pf(_,h)?{...g,whole:!0}:null},T=(e,t,n,r)=>{if(!e)return _(null),v(null);let i=a(e.target,e.along===`u`?{u:e.from,v:e.c}:{u:e.c,v:e.from}),s=a(e.target,e.along===`u`?{u:e.to,v:e.c}:{u:e.c,v:e.to});if(e.whole){let t=e.target.face.rect,n=[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].flatMap(([t,n])=>{let r=a(e.target,{u:t,v:n});return r?[o(r)]:[]});_({marker:null,guides:[],path:{pts:n,rubber:null,closed:!0}})}else if(i&&s){let e=o(i),t=o(s);_({marker:null,guides:[],carry:{x1:e.x,y1:e.y,x2:t.x,y2:t.y,color:`#1d6fb8`}})}v({mouse:t,text:n,sub:r})};return{edging:C,edgeMove:e=>{if(b)return;let t=u.domElement.getBoundingClientRect();y=w(e),T(y,{x:e.clientX-t.left,y:e.clientY-t.top},y?.whole?`Click for all four edges`:`Click this edge`,`then type its size (last: ${l(S.r)}${S.shape===`chamfer`?` chamfer`:``})`)},edgeClick:e=>{let t=u.domElement.getBoundingClientRect(),n=w(e);b=n,x=``,n&&g.current({designId:n.target.designId,face:null}),T(n,{x:e.clientX-t.left,y:e.clientY-t.top},n?`Round-over: type the size`:``,`1/4 Enter · c1/4 for a chamfer · Enter alone: the last size`)},edgeKey:e=>{if(C()&&!b&&Cd.on&&e.key===`c`&&!Ld(e))return e.preventDefault(),!0;if(!C()||!b)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=b,r={x:60,y:60};if(e.preventDefault(),e.stopPropagation(),e.key===`Escape`)return b=null,T(null,r,``,``),!0;if(e.key===`Backspace`)x=x.slice(0,-1);else if(e.key===`Enter`){let e=x.trim(),t=/^c(?![a-z_])/i.test(e),i=e?c(e.replace(/^c(?![a-z_])\s*/i,``)):{ok:!0,mm:S.r};if(!i.ok||!(i.mm>0))return T(n,r,`${x}▏`,i.ok?`How big?`:i.error),!0;let a=e?t?`chamfer`:`round`:S.shape;return S={r:i.mm,shape:a},m.current?.({name:`design.edge`,inputs:{roomId:h.current,designId:n.target.designId,axis:n.target.face.axis,side:n.target.face.side,at:n.target.face.at,...n.whole?{around:n.target.face.rect}:{along:n.along,c:n.c,from:n.from,to:n.to,inward:n.inward},r:i.mm,shape:a}}),b=null,x=``,_(null),v(null),!0}else if(e.key.length===1)x+=e.key;else return!1;return T(n,r,`${x}▏ Enter`,/^c(?![a-z_])/i.test(x)?`a chamfer`:`a round-over`),!0}}}var Cf=20;function wf(e,t,n){let r=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI,i=Math.hypot(e,t)>Cf,a=n??(i&&r<=12?`x`:i&&r>=78?`y`:void 0);return a===`x`?{dx:e,dy:0}:a===`y`?{dx:0,dy:t}:{dx:e,dy:t}}function Tf(e,t){if(e===0&&t===0)return``;if(t===0)return`on red axis`;if(e===0)return`on green axis`;let n=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI;return`off square ${Math.max(1,Math.round(Math.min(n,90-n)))}°`}var Ef=e=>Math.round(e*1e6)/1e6+0;function Df(e){let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim())}function Of(e,t,n,r){let i=Df(e);if(i.length>3)return{ok:!1,error:`Across, out, up: 18,0,30`};if(i.length>1){let e=[];for(let t of i){let n=r(t||`0`);if(!n.ok)return n;e.push(Ef(n.mm))}let[t=0,n=0,a=0]=e;return t===0&&n===0&&a===0?{ok:!1,error:`How far?`}:{ok:!0,dx:t,dy:n,dz:a}}let a=/^\s*-/.test(e),o=r(e.replace(/^\s*-/,``));if(!o.ok)return o;if(!(o.mm>0))return{ok:!1,error:`How far?`};let s=n===`y`?0:t.dx,c=n===`x`?0:t.dy;Math.hypot(s,c)<1e-9&&(s=n===`y`?0:1,c=+(n===`y`));let l=Math.hypot(s,c),u=(a?-1:1)*o.mm;return{ok:!0,dx:Ef(s/l*u),dy:Ef(c/l*u),dz:0}}function kf(e,t){let n=Df(e);if(n.length>1){let e=Object.fromEntries([`x`,`y`,`z`].flatMap((e,t)=>br(n[t]??``)?[[e,n[t]]]:[]));return Object.keys(e).length?e:void 0}let r=e.replace(/^\s*-/,``).trim();if(!br(r)||t.dx!==0&&t.dy!==0)return;let i=t.dy===0?`x`:`y`,a=i===`x`?t.dx:t.dy;return{[i]:a<0?`-(${r})`:r}}var Af=new Set([`corner`,`midpoint`,`center`]);function jf(e,n){let{rayAt:r,pointOn:i,toWorld:a,toScreen:o,inferAt:s,readLen:l,designNow:u,fmt:d,unit:p}=e,{renderer:m,scene:h,content:g,jobNow:v,roomNow:y,sketchNow:b,toolNow:x,runNow:S,selectedNow:C,insideNow:w,setPickMany:T,pickRef:E,dropCarry:O,designsNow:A,setHint:j,setCarryInfo:M}=n,ee=null,N=null,P=``,te=()=>b.current&&(x.current===`move`||x.current===`rotate`||x.current===`copy`),F=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(Math.abs(r.y)<1e-9)return null;let i=(t-n.y)/r.y;return i>0?e.ray.at(i,new q):null},I=()=>{if(ee){for(let e of ee.ghosts)h.remove(e);for(let e of ee.holders)e.visible=!0;ee=null,j(null),M(null)}},ne=e=>{let t=e.clone();return t.traverse(e=>{e.raycast=()=>{},e instanceof G&&(e.material=new rn({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}))}),h.add(t),t},re=e=>{let t=r(e),o=t.intersectObjects(g.children,!0).filter(e=>e.object.visible&&e.object.userData.designId&&e.face),l=n.chosenUnder?.(),d=l&&o.find(e=>e.object.userData.designId===l)||o[0];if(!d)return!1;let f=d.object.userData.designId,p=u(f);if(!p)return!1;let h=C.current.includes(f)?C.current:c(A(),f,w.current);C.current.includes(f)||T.current([]);let v=g.children.filter(e=>h.includes(e.userData.designId)),y=cf(d),b=d.point.clone(),S=!1,D;if(y){let e={kind:`face`,designId:f,face:y,index:uf(d)},n=i(t,e),r=n?s(n,e):null,o=r?a(e,r.p):null;o&&(b=o),S=!!r&&Af.has(r.kind),D=S?r.kind:void 0}let O=mr(lr(p.steps)),k=p.at.angle*Math.PI/180,j=O?(O.x0+O.x1)/2:0,M=O?(O.y0+O.y1)/2:0,N=new q(p.at.x+j*Math.cos(k)-M*Math.sin(k),0,p.at.y+j*Math.sin(k)+M*Math.cos(k));if(h.length>1){let e=_(A().filter(e=>h.includes(e.id)));N.set(e.x,0,e.y)}let P=F(t,0)??N.clone(),te=m.domElement.getBoundingClientRect();ee={mode:x.current===`rotate`?`rotate`:`move`,designId:f,ids:h,holders:v,ghosts:v.map(ne),start:b,byPoint:S,...D?{grabKind:D}:{},dx:0,dy:0,copy:x.current===`copy`,clicked:!1,typing:``,mouse:{x:e.clientX-te.left,y:e.clientY-te.top},center:N,a0:Math.atan2(P.z-N.z,P.x-N.x),turn:0};for(let e of v)e.visible=x.current===`copy`;return E.current({designId:f,face:null}),ie(),!0},ie=e=>{let t=ee;if(!t)return;let n=u(t.designId);if(t.mode===`move`){t.ghosts.forEach((e,n)=>e.position.copy(t.holders[n].position).add(new q(t.dx,0,t.dy)));let n=o(t.start),r=o(t.start.clone().add(new q(t.dx,0,t.dy))),i=t.dy===0&&t.dx!==0?`#d93025`:t.dx===0&&t.dy!==0?`#2e9e3e`:`#33414a`;j({marker:e?{...o(e.w),kind:e.kind}:null,guides:[],carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:i}});let a=Math.hypot(t.dx,t.dy),s=Tf(t.dx,t.dy),c=[t.snapped,t.on?`will stay held to ${u(t.on.designId)?.name??`it`}`:``].filter(Boolean).join(` · `);Wu.set(t.snapped??null),M({mouse:t.mouse,text:`${t.copy?`Copy `:``}${d(a)}`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:[c||s,t.copy?`Ctrl: move instead`:`Ctrl: copy · type a distance, or 0,0,30 to go up`].filter(Boolean).join(` · `))})}else if(n){t.ghosts.forEach((e,r)=>{let i=u(t.holders[r].userData.designId)??n,a=t.ids.length>1?L(i,{x:t.center.x,y:t.center.z},t.turn):Zn(n,n.at.angle+t.turn);e.position.set(a.x,0,a.y),e.rotation.y=-(a.angle*Math.PI)/180});let e=o(t.center);j({marker:null,guides:[],protractor:{cx:e.x,cy:e.y,x2:t.mouse.x,y2:t.mouse.y}}),M({mouse:t.mouse,text:`${Math.round(t.turn)}°`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:`15° steps · type an angle`)})}},ae=e=>{let t=ee;if(!t)return;let n=m.domElement.getBoundingClientRect();t.mouse={x:e.clientX-n.left,y:e.clientY-n.top};let o=r(e);if(t.on=void 0,t.snapped=void 0,t.mode===`rotate`){let e=F(o,0);if(!e)return;let n=(Math.atan2(e.z-t.center.z,e.x-t.center.x)-t.a0)*180/Math.PI;return n=(n%360+540)%360-180,t.turn=Math.round(n/15)*15,ie()}let c=o.intersectObjects(g.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&!t.ids.includes(e.object.userData.designId)&&e.face),l=c?cf(c):null;if(c&&l){let e={kind:`face`,designId:c.object.userData.designId,face:l,index:uf(c)},n=i(o,e),r=n?s(n,e):null;if(r&&(r.kind===`corner`||r.kind===`midpoint`||r.kind===`center`||r.kind===`edge`)){let n=a(e,r.p);if(n)return t.dx=Math.round((n.x-t.start.x)*1e6)/1e6,t.dy=Math.round((n.z-t.start.z)*1e6)/1e6,t.byPoint&&t.ids.length===1&&Af.has(r.kind)&&(t.on={designId:e.designId,at:{x:n.x,y:n.z,z:n.y}}),t.snapped=Gu(t.grabKind??null,r.kind,u(e.designId)?.name??`the piece`),ie({w:n,kind:r.kind})}}let d=F(o,t.start.y);if(!d)return;let f=d.x-t.start.x,p=d.z-t.start.z;({dx:f,dy:p}=wf(f,p,t.lock)),t.dx=Math.round(f/Zl)*Zl,t.dy=Math.round(p/Zl)*Zl,ie()};O.current=()=>I();let oe=()=>{let e=ee;e&&(ce=e.mouse);let n=S.current;if(!e||!n)return I();let r=e.named?{named:e.named}:{},i=u(e.designId);if(!i)return I();if(e.ids.length>1){let i={roomId:y.current,designIds:e.ids},a=e.dz??0;if(e.mode===`rotate`)e.turn!==0&&n({name:`design.rotateMany`,inputs:{...i,by:e.turn}});else if(e.dx!==0||e.dy!==0||a!==0){if(e.ids.some(e=>(u(e)?.at.z??0)+a<-1e-6)){e.error=`That's below the floor`,e.dz=0,ie();return}let o={dx:e.dx,dy:e.dy,...a?{dz:a}:{},...r};if(e.copy){let s=t(A(),e.ids.length);n({name:`design.copyMany`,inputs:{...i,count:1,...o}}),N={designId:s[0],ids:s,dx:e.dx,dy:e.dy,dz:a,...r}}else n({name:`design.moveMany`,inputs:{...i,...o}})}return I()}if(e.mode===`rotate`)e.turn!==0&&n({name:`design.move`,inputs:{roomId:y.current,designId:i.id,...Zn(i,i.at.angle+e.turn)}});else if(e.dx!==0||e.dy!==0||(e.dz??0)!==0){let t=e.dz??0,a=Math.round(((i.at.z??0)+t)*1e6)/1e6;if(a<-1e-6){e.error=`That's below the floor`,e.dz=0,ie();return}let o=e.on?{hold:{designId:e.on.designId,at:e.on.at,from:{x:e.start.x+e.dx,y:e.start.z+e.dy,z:e.start.y+t}}}:{};if(e.copy){let a=v.current.rooms?.find(e=>e.id===y.current)?.designs??[],s=1;for(;a.some(e=>e.id===`d${s}`);)s++;n({name:`design.copy`,inputs:{roomId:y.current,designId:i.id,count:1,dx:e.dx,dy:e.dy,...t?{dz:t}:{},...r,...o}}),N={designId:`d${s}`,dx:e.dx,dy:e.dy,dz:t,...r},se(i.id,e.dx,e.dy,t,!0)}else n({name:`design.move`,inputs:{roomId:y.current,designId:i.id,x:Math.round((i.at.x+e.dx)*1e6)/1e6,y:Math.round((i.at.y+e.dy)*1e6)/1e6,...t?{z:a}:{},...r,...o}});e.copy||se(i.id,e.dx,e.dy,e.dz??0,!1)}I()},se=(e,t,n,r,i)=>{let a=u(e);if(!a)return;let o={...a,at:{...a.at,x:a.at.x+t,y:a.at.y+n,z:(a.at.z??0)+r}},s=D(o);if(!s)return;let c=A().filter(t=>t.id!==e||i).map(e=>({name:e.name,box:D(e)})).filter(e=>!!e.box),l=i?`The copy of ${a.name}`:a.name,d=k(l,f({name:l,box:s},c)),p=d.warn??d.says;Wu.set(p),p&&setTimeout(()=>Wu.get()===p&&Wu.set(null),d.warn?15e3:6e3),d.warn?M({mouse:ce,text:`Close, but not lined up`,sub:d.warn}):d.says&&M({mouse:ce,text:`Placed`,sub:d.says}),(d.warn||d.says)&&setTimeout(()=>M(null),d.warn?6e3:3500)},ce={x:60,y:60};return{moving:te,startCarry:re,carryMove:ae,carryKey:e=>{let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=ee;if(!n){if(!N||!te())return!1;if(e.key===`Enter`&&P){let t=/^\s*(?:[x*]\s*)?(\d+)\s*[x*]?\s*$/i.exec(P),n=t?Number(t[1]):0;return P=``,M(null),n>=2&&n<=50&&S.current?.({name:N.ids?`design.copyMany`:`design.copy`,inputs:{roomId:y.current,...N.ids?{designIds:N.ids}:{designId:N.designId},count:n-1,dx:N.dx,dy:N.dy,...N.dz?{dz:N.dz}:{},...N.named?{named:N.named}:{}}}),N=null,e.preventDefault(),!0}return e.key.length===1&&/[0-9x*]/i.test(e.key)&&!e.ctrlKey?(P+=e.key,M({mouse:{x:60,y:60},text:`${P}▏ Enter`,sub:`copies in a row`}),e.preventDefault(),!0):!1}if(e.stopPropagation(),e.key===`Escape`)return I(),!0;if(e.key===`Control`&&n.mode===`move`){n.copy=!n.copy;for(let e of n.holders)e.visible=n.copy;return ie(),!0}if(n.mode===`move`&&(e.key===`ArrowRight`||e.key===`ArrowLeft`||e.key===`ArrowDown`)){e.preventDefault();let t=e.key===`ArrowRight`?`x`:e.key===`ArrowLeft`?`y`:void 0;return n.lock=!t||n.lock===t?void 0:t,n.lock===`x`&&(n.dy=0),n.lock===`y`&&(n.dx=0),ie(),!0}if(e.key===`Backspace`)return e.preventDefault(),n.typing=n.typing.slice(0,-1),n.error=void 0,ie(),!0;if(e.key===`Enter`&&n.typing.trim()){if(e.preventDefault(),n.mode===`rotate`){let e=Number(n.typing.replace(/°/g,``));return Number.isFinite(e)?(n.turn=e,oe(),!0):(n.error=`Type an angle, like 45 or -30`,ie(),!0)}let t=Of(n.typing,{dx:n.dx,dy:n.dy},n.lock,l);if(!t.ok)return n.error=t.error,ie(),!0;n.dx=t.dx,n.dy=t.dy,n.dz=t.dz,n.on=void 0;let r=kf(n.typing,t);return n.named=r?{...r,unit:p()}:void 0,oe(),!0}return e.key.length===1&&/^[\w.,/ "'\-+()°*]$/.test(e.key)&&!e.ctrlKey?(e.preventDefault(),n.typing+=e.key,n.error=void 0,ie(),!0):!1},release:(e,t)=>{let n=ee;if(!n||e.button!==0)return;let r=Dd(e,t);if(!r&&!n.clicked)return void(n.clicked=!0);!r&&e.pointerType===`touch`&&ae(e),oe()},endCarry:I,current:()=>ee}}var Mf=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v)<1e-6,Nf=e=>e.pts??[e.a],Pf=e=>e.length>=(Cn(e)?2:3),Ff=(e,t)=>({...e,pts:t,a:t[0],b:{u:t[0].u,v:t[0].v},hover:null,typing:``,error:void 0,snap:``,lock:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0,depth:void 0,from:void 0,grab:void 0}),If=(e,t)=>({...e,pts:t,a:t[0],hover:t.at(-1),typing:``,error:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0});function Lf(e){let t=Nf(e);return Pf(t)?Ff(e,t):null}function Rf(e){let t=Nf(e).map(e=>({...e}));return delete t.at(-1).bulge,{...If(e,t),b:null,depth:void 0,from:void 0,grab:void 0}}function zf(e,t){let n=Nf(e);if(Mf(t,n.at(-1)))return null;let r=Mf(t,n[0]);return e.arc?r&&n.length<2?null:{...e,pts:n,arcEnd:{u:t.u,v:t.v},bend:0,hover:t,typing:``,error:void 0,arcKeyAt:void 0}:r?Pf(n)?Ff(e,n):null:If(e,[...n,{u:t.u,v:t.v}])}function Bf(e,t){let n=e.arcEnd;if(!n)return null;let r=Nf(e).map(e=>({...e})),i=r.at(-1);return t?i.bulge=t:delete i.bulge,Mf(n,r[0])?Pf(r)?Ff(e,r):null:If(e,[...r,n])}function Vf(e){if(e.arcEnd)return{...e,arcEnd:void 0,bend:void 0,error:void 0};let t=Nf(e).slice(0,-1).map(e=>({...e}));return t.length===0?null:(delete t.at(-1).bulge,If(e,t))}function Hf(e,t,n){return e.b||e.typing?null:e.arcKeyAt!==void 0&&n-e.arcKeyAt<1500&&/^[a-z_]$/i.test(t)?{...e,arc:!e.arc,arcKeyAt:void 0,arcEnd:void 0,typing:`a${t}`,error:void 0}:t.toLowerCase()===`a`?{...e,arc:!e.arc,arcKeyAt:n,arcEnd:void 0,bend:void 0,error:void 0}:null}function Uf(e,t){let n=e.trim();if(t.some(e=>e.toLowerCase()===n.toLowerCase()))return null;let r=/^r\s*(?=[\d.(])(.+)$/i.exec(n);return r?r[1]:null}function Wf(e,t,n){let r=e.typing??``,i=t=>({...e,error:t});if(e.shape===`line`&&e.arcEnd){let n=Jn(Nf(e).at(-1),e.arcEnd,r,e.bend??1,t);return n.ok?Bf(e,n.bulge)??i(`That doesn't close a shape.`):i(n.error)}let a=Uf(r,n);if(a===null)return null;let o=t(a);if(!o.ok)return i(o.error);if(e.shape===`rect`){if(!e.b||e.offset)return null;if(e.piece)return i(`Round a piece after: draw it on the floor, or use Round-over.`);let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,a]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)],s=Hn([{u:t,v:r},{u:n,v:r},{u:n,v:a},{u:t,v:a}],o.mm);return s.ok?{...Ff(e,s.pts),shape:`line`,depth:e.depth,foot:void 0,place:void 0}:i(s.error)}if(e.shape!==`line`)return null;let s=Nf(e);if(e.b){let t=Hn(s,o.mm);return t.ok?{...Ff(e,t.pts),depth:e.depth}:i(t.error)}if(s.length<3)return i(`Draw both sides of the corner first, then r and the radius.`);let c=jn(s,s.length-2,o.mm,!1);return c.ok?If(e,c.pts):i(c.error)}function Gf(e){let t=Nf(e);if(e.b)return Vn(t);let n=Vn(t,!1);return e.arcEnd&&n.push(...vn(t.at(-1),e.arcEnd,e.bend)),n}function Kf(e,t){let{rayAt:n,meshOf:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,inferAt:c,inferSpan:l,showHint:u,targetAt:d,sizesNow:f,readLen:p,isPair:m,readPair:h,designNow:g}=e,{renderer:_,camera:v,content:y,toolNow:b,sketchNow:x,draftNow:S,finishNow:C,pickTool:T,pickRef:E,putDraft:D,setHint:O,setCarryInfo:k}=t,A=()=>b.current===`push`&&(!!t.coarse||Cd.on||!!S.current?.whole||!!S.current?.b&&!S.current.offset)||b.current===`select`&&(!!S.current?.whole||j!==null),j=null,M=e=>{if(j=null,e.button!==0||e.pointerType===`touch`||!x.current||b.current!==`select`||S.current||!w())return;let r=d(n(e));if(r===`blocked`||r===`curved`||r.kind!==`face`)return;let i=s(r);i&&!pf(i,r.face.rect)||r.face.holes===`shaped`||(j={clientX:e.clientX,clientY:e.clientY,target:r},t.holdView?.(!0))},ee=e=>{let t=j;if(!t||S.current)return!1;if(Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<4)return!0;let n=t.target.face.rect,r={shape:`rect`,target:t.target,a:{u:n.u0,v:n.v0},b:{u:n.u1,v:n.v1},hover:null,whole:!0};return D({...r,grab:I(t,r)??0}),E.current({designId:t.target.designId,face:null}),O(null),P=!0,j=null,!0},N=()=>x.current&&(b.current===`rect`||b.current===`circle`||b.current===`line`||b.current===`box`||b.current===`offset`||b.current===`arc`||A()),P=!1,te=e=>{let r=n(e),a=d(r);if(a===`blocked`){let t=_.domElement.getBoundingClientRect();return k({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:`That's in the way`,sub:`Draw on the floor or on a shape (not on a wall or a cabinet yet)`}),window.setTimeout(()=>k(null),2600),!1}let o=b.current===`box`&&a!==`curved`&&a.kind===`face`,l=b.current===`box`&&!o?{kind:`floor`}:a;if(l===`curved`){let e=r.intersectObjects(y.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&e.face);return e&&E.current({designId:e.object.userData.designId,face:null}),!1}let u=i(r,l);if(!u)return!1;let f=Fu(ju.get());if(l.kind===`floor`&&f&&Pu.has(b.current)){let e={axis:f,at:f===`y`?u.v:u.u},n=f===`y`?u.u:u.v;t.showPlane?.({axis:f,at:e.at,across:n});let r=c({u:n,v:0},{kind:`floor`,stand:e}),i=b.current===`line`||b.current===`arc`?`line`:`rect`;return D({shape:i,target:{kind:`floor`,stand:e},a:r.p,b:null,hover:null,snap:r.words,...i===`line`?{pts:[r.p],arc:b.current===`arc`}:{}}),O(null),!0}if(b.current===`push`){if(l.kind!==`face`)return!1;let t=l.face.rect,n=s(l);if(n&&!pf(n,t)||l.face.holes===`shaped`){let t=_.domElement.getBoundingClientRect();return k({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:l.face.holes===`shaped`?`This face has a round or shaped opening`:`Not a square-cornered face`,sub:`Draw on it (Rectangle or Circle) and push that`}),window.setTimeout(()=>k(null),2600),!1}let r={shape:`rect`,target:l,a:{u:t.u0,v:t.v0},b:{u:t.u1,v:t.v1},hover:null,whole:!0};return D({...r,grab:I(e,r)??0}),E.current({designId:l.designId,face:null}),O(null),!0}if(b.current===`offset`){if(l.kind!==`face`)return!1;let e=l.face.rect;return D({shape:`rect`,target:l,a:{u:e.u0,v:e.v0},b:{u:e.u1,v:e.v1},hover:null,offset:!0}),E.current({designId:l.designId,face:null}),O(null),!0}let p=c(u,l),m=b.current===`circle`?`circle`:b.current===`line`||b.current===`arc`?`line`:`rect`;return D({shape:m,target:l,a:p.p,b:null,hover:null,snap:p.words,...m===`line`?{pts:[p.p],arc:b.current===`arc`}:{},...o?{piece:!0}:{}}),O(null),l.kind===`face`&&E.current({designId:l.designId,face:null}),!0},F=(e,t)=>{let r=i(n(e),t.target);if(!r)return;if(t.shape===`line`&&t.arcEnd)return oe(Bf(t,wn(Nf(t).at(-1),t.arcEnd,r,Zl)));if(t.shape===`line`)return ae(t,re(r,t).p);let a=t.shape===`circle`?r:t.piece&&t.target.kind===`face`?l(r,t.target,t.a).p:c(r,t.target,[t.a]).p,o=Ql({...t,b:a});o.u1-o.u0<1||o.v1-o.v0<1||(D({...t,b:a,hover:null,typing:``,error:void 0,snap:``,depth:0}),O(null))},I=(e,t)=>{let i=Ql(t),o=a(t.target,{u:(i.u0+i.u1)/2,v:(i.v0+i.v1)/2});if(!o)return null;let s=new q(0,1,0);if(t.target.kind===`floor`&&t.target.stand&&(s=t.target.stand.axis===`y`?new q(0,0,1):new q(1,0,0)),t.target.kind===`face`){let e=r(t.target.designId);if(!e?.parent)return null;let n=t.target.face,i=n.axis===`x`?new q(n.side,0,0):n.axis===`y`?new q(0,0,n.side):new q(0,n.side,0);e.parent.updateMatrixWorld(),s=e.parent.localToWorld(i).sub(e.parent.localToWorld(new q)).normalize()}let c=n(e).ray,l=o.clone().sub(c.origin),u=s.dot(c.direction),d=s.dot(l),f=c.direction.dot(l),p=1-u*u;return Math.abs(p)<1e-6?null:(u*f-d)/p},ne=(e,t)=>{let n=I(e,t);if(n===null)return;let r=_.domElement.getBoundingClientRect(),i={x:e.clientX-r.left,y:e.clientY-r.top},a=t.grab??0;if(t.shape===`line`){let r=t.from??{x:e.clientX,y:e.clientY};if(a=t.grab??n,Math.hypot(e.clientX-r.x,e.clientY-r.y)<24)return D({...t,from:r,grab:a,depth:void 0,mouse:i});t={...t,from:r,grab:a}}let o=Math.round((n-a)/Zl)*Zl;t.target.kind===`floor`&&(o=Math.max(Zl,o)),t.target.kind===`face`&&(e.ctrlKey||e.metaKey)&&(o=Math.max(Zl,o)),D({...t,depth:o,mouse:i,apart:t.target.kind===`face`&&(e.ctrlKey||e.metaKey)?!0:void 0})},re=(e,t)=>{let n=t.pts??[t.a],r=n[n.length-1],i=a(t.target,e),o=_.domElement.getBoundingClientRect(),c=i?v.position.distanceTo(i):3e3,l=Td()*(2*c*Math.tan(v.fov/2*Math.PI/180)/Math.max(1,o.height)),u=s(t.target),d=n.slice(0,-1).map(e=>({...e,kind:`corner`}));return _f(e,r,{points:[...u?.points??[],...d],segments:u?.segments??[]},t.target.kind===`face`?t.target.face.rect:null,Zl,l,t.lock)},ie=(e,t)=>{e.pts??e.a;let n=Gf(e).map(t=>a(e.target,t)).filter(e=>!!e).map(o),r=null;if(!e.b&&!e.arcEnd&&e.hover&&n.length){let i=a(e.target,e.hover);if(i){let a=o(i),s=n[n.length-1];r={x1:s.x,y1:s.y,x2:a.x,y2:a.y,color:t?.axis?lf(e.target,t.axis).color:`#33414a`}}}let i=t&&t.kind!==`step`&&t.kind!==`axis`&&e.hover?(()=>{let n=a(e.target,e.hover);return n?{...o(n),kind:t.kind}:null})():null,s=(t?.guides??[]).flatMap(t=>{let n=a(e.target,t.from),r=a(e.target,t.to);if(!n||!r)return[];let i=o(n),s=o(r);return[{x1:i.x,y1:i.y,x2:s.x,y2:s.y}]});O({marker:i,guides:s,path:{pts:n,rubber:r,closed:!!e.b}})},L=(e,t)=>{let r=_.domElement.getBoundingClientRect(),a=i(n(e),t.target);if(!a)return;if(t.arcEnd){let n=wn(Nf(t).at(-1),t.arcEnd,a,Zl);return oe({...t,bend:n,snap:Math.abs(n)===1?`half circle`:``,mouse:{x:e.clientX-r.left,y:e.clientY-r.top}})}let o=re(a,t),s=o.axis?`on ${lf(t.target,o.axis).name} axis`:``,c={...t,hover:o.p,snap:[s,o.words].filter(Boolean).join(`, `),mouse:{x:e.clientX-r.left,y:e.clientY-r.top}};D(c),ie(c,o)},ae=(e,t)=>oe(zf(e,t)),oe=e=>{e&&(D(e),ie(e))},se=(e,t)=>{let n=e.target;if(n.kind!==`face`)return;let r=g(n.designId)?.steps[0];if(r?.kind!==`block`)return;let[i,a]=Un(n.face.axis),o=e.shape===`circle`?{}:{u:e.foot?.width,v:e.foot?.height},s=yr(t,n.face.rect,Ql(e),{u:ur(r,i),v:ur(r,a)},o,p);if(!s.ok)return D({...e,error:s.error});let c=s.rect;if(e.shape===`circle`){let t=(c.u1-c.u0)/2,n={u:(c.u0+c.u1)/2,v:(c.v0+c.v1)/2};return Math.abs(c.v1-c.v0-2*t)>.01?D({...e,error:`A circle takes two distances: @3,2`}):D({...e,a:n,b:{u:n.u+t,v:n.v},typing:``,error:void 0,offset:!1,place:s.place})}D({...e,a:{u:c.u0,v:c.v0},b:{u:c.u1,v:c.v1},typing:``,error:void 0,offset:!1,place:s.place})},ce=e=>e.target.kind===`face`&&!e.piece?e.target.face.rect:null,R=e=>{if(e.button!==0||!N())return;let t=S.current;if(!t)return void(P=te(e));if(e.pointerType===`touch`&&t.b&&!t.offset){let n=I(e,t);n!==null&&D({...t,grab:n-(t.depth??0),...t.shape===`line`&&!t.depth?{from:{x:e.clientX,y:e.clientY}}:{}})}},z=()=>{P&&D(null),P=!1},le=e=>{if(ee(e))return;let r=S.current;if(!r&&t.showPlane){let r=Fu(ju.get()),a=r&&Pu.has(b.current)?d(n(e)):null,o=a&&a!==`blocked`&&a!==`curved`&&a.kind===`floor`?i(n(e),a):null;t.showPlane(o&&r?{axis:r,at:r===`y`?o.v:o.u,across:r===`y`?o.u:o.v}:null)}if(r?.offset)return O(null);if(r?.b)return B(r)?ne(e,r):void 0;if(r?.shape===`line`)return L(e,r);let a=_.domElement.getBoundingClientRect(),o={x:e.clientX-a.left,y:e.clientY-a.top},s=n(e),f=r?r.target:d(s);if(f===`curved`||f===`blocked`)return O(null);let p=i(s,f);if(!p)return O(null);if(r?.shape===`circle`)return O(null),D({...r,hover:p,snap:``,mouse:o});let m=r?.piece&&f.kind===`face`?l(p,f,r.a):c(p,f,r?[r.a]:[]);r?(u(f,m),D({...r,hover:m.p,snap:m.words,mouse:o})):u(f,m,{words:m.words,mouse:o})},B=e=>w()||b.current===`push`||e.target.kind===`floor`||!!e.piece||!!e.whole,ue=(e,n)=>j?(j=null,t.holdView?.(!1),!1):(b.current===`select`&&t.holdView?.(!1),e.button===0&&de(e,n),!0),de=(e,t)=>{let n=Dd(e,t),r=S.current,i=e.pointerType===`touch`;if(P)P=!1,n&&r&&!r.b&&F(e,r),n&&r?.whole&&r.depth&&C.current(r,r.depth);else{if(i&&n&&r?.b&&!r.offset&&r.depth)return C.current(r,r.depth);if(!r)return void(!n&&te(e));if(!r.b)return F(e,r);!n&&r.depth&&C.current(r,r.depth)}};return{drawing:N,drawDown:R,drawMove:le,drawUp:ue,drawKey:e=>{let t=S.current;if(!t||!N()||e.ctrlKey||e.metaKey||e.altKey)return;let n=e.target;if(n&&(n.tagName===`INPUT`||n.tagName===`TEXTAREA`||n.isContentEditable))return;let r=t.typing??``;if(e.key.toLowerCase()===`w`&&!Ld(e)&&!r&&(t.b||t.shape===`line`&&(t.pts?.length??0)>=2))return e.preventDefault(),e.stopPropagation(),T.current(`follow`);if(t.shape===`line`&&!t.b&&!r&&e.key.length===1&&!Ld(e)){let n=Hf(t,e.key,Date.now());if(n)return e.preventDefault(),e.stopPropagation(),oe(n)}if(e.key===`Enter`&&r.trim()){let n=Wf(t,p,f().map(e=>e.name));if(n)return e.preventDefault(),n.shape===`line`?oe(n):D(n)}if(e.key===`Enter`&&!r.trim()&&t.arcEnd)return e.preventDefault(),oe(Bf(t,t.bend??0));if(e.key===`Backspace`&&!r&&t.arcEnd)return e.preventDefault(),oe(Vf(t));if(t.shape===`line`&&!t.b){let n=t.pts??[t.a],i=n[n.length-1];if(e.key.startsWith(`Arrow`)){e.preventDefault(),e.stopPropagation();let n=e.key===`ArrowRight`?`red`:e.key===`ArrowLeft`?`green`:e.key===`ArrowUp`?`blue`:null,r=n?[`u`,`v`].find(e=>lf(t.target,e).name===n):void 0;return D({...t,lock:!r||t.lock===r?void 0:r})}if(e.key===`Enter`){if(e.preventDefault(),!r.trim())return oe(Lf(t));let n=p(r);return n.ok?n.mm>0?ae(t,vf(i,t.hover??{u:i.u+1,v:i.v},n.mm)):D({...t,error:`How long?`}):D({...t,error:n.error})}if(e.key===`Backspace`&&!r){e.preventDefault();let n=Vf(t);return n?oe(n):D(null)}}if(e.key===`Backspace`&&!r&&t.shape===`line`&&t.b)return e.preventDefault(),oe(Rf(t));if(e.key===`Enter`){if(!r.trim()){t.b&&t.depth&&(e.preventDefault(),C.current(t,t.depth));return}if(e.preventDefault(),t.offset)return se(t,`@${r.replace(/^\s*@/,``)}`);if(t.b&&t.shape!==`line`&&t.target.kind===`face`&&/^\s*@/.test(r))return se(t,r);if(t.b&&t.shape!==`line`&&m(r)){let e=h(r);if(!e.ok)return D({...t,error:e.error});if(t.shape===`circle`)return D({...t,b:{u:t.a.u+e.width/2,v:t.a.v},typing:``,error:void 0});let n=tu(In(t.a,e.width,e.height,t.b),ce(t)),i={u:t.b.u<t.a.u?n.u0:n.u1,v:t.b.v<t.a.v?n.v0:n.v1};return D({...t,a:{u:t.b.u<t.a.u?n.u1:n.u0,v:t.b.v<t.a.v?n.v1:n.v0},b:i,typing:``,error:void 0,foot:e.exprs,place:void 0})}if(t.b&&t.shape===`circle`&&/⌀|dia(?![a-z_])|^\s*d(?![a-z_])/i.test(r)){let e=p(r.replace(/⌀|dia(?![a-z_])|^\s*d(?=\s*[\d.(])/gi,``));return!e.ok||!(e.mm>0)?D({...t,error:e.ok?`How big across?`:e.error}):D({...t,b:{u:t.a.u+e.mm/2,v:t.a.v},typing:``,error:void 0})}if(t.b){let e=p(r);if(!e.ok)return D({...t,error:e.error});if(Math.abs(e.mm)<.1)return D({...t,error:`How far? More than nothing.`});let n=t.target.kind===`face`?wu(e.mm,t.depth):e.mm;return C.current(t,n,e.expr&&n!==e.mm?`-(${e.expr})`:e.expr)}if(t.shape===`circle`){let e=p(r.replace(/⌀/g,``));return e.ok?e.mm>0?D({...t,b:{u:t.a.u+e.mm/2,v:t.a.v},hover:null,typing:``,error:void 0}):D({...t,error:`How big across?`}):D({...t,error:e.error})}let n=h(r);if(!n.ok)return D({...t,error:n.error});let i=tu(In(t.a,n.width,n.height,t.hover),ce(t));return D({...t,a:{u:i.u0,v:i.v0},b:{u:i.u1,v:i.v1},hover:null,typing:``,error:void 0,foot:n.exprs})}if(e.key===`Backspace`)return e.preventDefault(),D({...t,typing:r.slice(0,-1),error:void 0});e.key.length===1&&/^[\w.,/ ×*"'\-+()=⌀@]$/.test(e.key)&&(e.preventDefault(),D({...t,typing:r+e.key,error:void 0}))},lineHint:ie,cancelPress:z,selectDown:M}}var qf={b:`box`,l:`line`,r:`rect`,c:`circle`,p:`push`,f:`edge`,m:`move`,q:`rotate`,e:`delete`,t:`tape`,o:`offset`,a:`arc`,d:`dim`,w:`follow`,x:`section`,i:`mirror`,s:`scale`};function Jf(e){let{camera:t,controls:n,content:r,sketchNow:i,toolNow:a,draftNow:o,runNow:s,unitNow:c,pickTool:l,carried:u,setCarryInfo:d}=e,f=()=>{let e=Dl(r,!0);if(!e)return;let i=kl(t,e.box,t.position.clone().sub(n.target),{minRadius:250});t.position.copy(i.position),n.target.copy(i.target),n.update()},p=``,m=null,h={x:60,y:60},g=e=>d(p||e?{mouse:h,text:`${p}▏ Enter`,sub:e??`name a size: leg = 28`}:null);return{freeKey:e=>{if(!i.current||o.current||u()||e.ctrlKey||e.metaKey||e.altKey)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;if(!p&&e.shiftKey&&e.key.toLowerCase()===`z`)return e.preventDefault(),e.stopPropagation(),f(),!0;if(p&&e.key===`Escape`)return p=``,g(),!0;if(p&&e.key===`Backspace`)return e.preventDefault(),p=p.slice(0,-1),g(),!0;if(p.length===1&&m&&(e.key===`Enter`||e.key===`Escape`))return p=``,m=null,!0;if(p.length===1&&m&&Date.now()-m.at>1500&&(p=``,m=null),p&&e.key===`Enter`){e.preventDefault();let t=Nn(p);return t?(s.current?.({name:`size.set`,inputs:{name:t.name,expr:t.expr,unit:c.current}}),p=``,g(),!0):(g(`Type a name, = and its size: leg = 28`),!0)}if(!p&&!Ld(e)&&(e.key===` `||e.key.length===1&&qf[e.key.toLowerCase()])){let t=e.key===` `?`select`:qf[e.key.toLowerCase()];return e.preventDefault(),e.stopPropagation(),e.key!==` `&&(m={tool:a.current,at:Date.now()},p=e.key),l.current(t),!0}return e.key.length===1&&/^[\w.,/ ×*"'\-+()=]$/.test(e.key)&&(p||/^[a-z_]$/i.test(e.key))?(e.preventDefault(),e.stopPropagation(),m&&p.length===1&&(Date.now()-m.at>1500?p=``:l.current(m.tool),m=null),p+=e.key,g(),!0):!1},mouseAt:e=>{h=e}}}function Yf(e,t,n,r=15){let i=0,a=0,o=!1,s=()=>{i=0,o||(a=e()?r:a-1,a>0&&(i=t(s)))};return{invalidate:()=>{o&&=!1,a=r,i||=t(s)},stop:()=>{o=!0,i&&n(i),i=0},running:()=>i!==0}}function Xf(e,t,n){let r=null,i=0,a=()=>{i=0;let t=r;r=null,t!==null&&e(t)};return{push:e=>{r=e,i||=t(a)},flush:()=>{i&&n(i),a()},cancel:()=>{i&&n(i),i=0,r=null}}}function Zf(e,t=120){let n=!0,r=-1/0;return{changed:()=>void(n=!0),dragged:()=>{e()-r>=t&&(n=!0)},take:()=>n?(n=!1,r=e(),!0):!1}}function Qf(e){let t=ku(e.store);return(0,Z.jsxs)(Z.Fragment,{children:[t&&(t.marker||t.guides.length>0||t.path||t.carry||t.protractor||t.grips)&&(0,Z.jsxs)(`svg`,{className:`draw-hints`,"aria-hidden":`true`,children:[t.guides.map((e,t)=>(0,Z.jsx)(`line`,{x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2,className:`draw-guide`},t)),t.path&&t.path.pts.length>0&&(0,Z.jsxs)(Z.Fragment,{children:[t.path.closed?(0,Z.jsx)(`polygon`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape closed`}):(0,Z.jsx)(`polyline`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape`}),t.path.rubber&&(0,Z.jsx)(`line`,{x1:t.path.rubber.x1,y1:t.path.rubber.y1,x2:t.path.rubber.x2,y2:t.path.rubber.y2,stroke:t.path.rubber.color,className:`draw-rubber`}),t.path.pts.map((e,t)=>(0,Z.jsx)(`circle`,{cx:e.x,cy:e.y,r:t===0?4.5:3,className:t===0?`draw-start`:`draw-point`},t))]}),t.carry&&(0,Z.jsx)(`line`,{x1:t.carry.x1,y1:t.carry.y1,x2:t.carry.x2,y2:t.carry.y2,stroke:t.carry.color,className:`draw-rubber`}),t.grips?.map((e,t)=>(0,Z.jsx)(`rect`,{x:e.x-5,y:e.y-5,width:10,height:10,className:e.on?`scale-grip on`:`scale-grip`},t)),t.protractor&&(0,Z.jsxs)(`g`,{className:`protractor`,children:[(0,Z.jsx)(`circle`,{cx:t.protractor.cx,cy:t.protractor.cy,r:46}),(0,Z.jsx)(`line`,{x1:t.protractor.cx-52,y1:t.protractor.cy,x2:t.protractor.cx+52,y2:t.protractor.cy}),(0,Z.jsx)(`line`,{x1:t.protractor.cx,y1:t.protractor.cy,x2:t.protractor.x2,y2:t.protractor.y2,className:`arm`})]}),t.marker&&(0,Z.jsx)($f,{...t.marker})]}),t?.words&&!e.drafting&&t.mouse&&(0,Z.jsx)(`div`,{className:`draw-readout aim${e.docked?` docked`:``}`,style:e.docked?void 0:{left:t.mouse.x+16,top:t.mouse.y+16},children:t.words})]})}function $f(e){let{x:t,y:n,kind:r}=e;switch(r){case`corner`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-end`});case`midpoint`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-mid`});case`center`:return(0,Z.jsxs)(`g`,{className:`snap-center`,children:[(0,Z.jsx)(`circle`,{cx:t,cy:n,r:7}),(0,Z.jsx)(`line`,{x1:t-10,y1:n,x2:t+10,y2:n}),(0,Z.jsx)(`line`,{x1:t,y1:n-10,x2:t,y2:n+10})]});case`edge`:return(0,Z.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,className:`snap-edge`});case`middle`:return(0,Z.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,transform:`rotate(45 ${t} ${n})`,className:`snap-middle`});case`lined-up`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:4,className:`snap-lined`});default:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:3,className:`snap-step`})}}function ep(e){let t=null,n=null,r=null,i=``,a={x:60,y:60},o=n=>{if(!t)return e.show(null,null);let o=r?Oe(t.at,r,e.format):null,s=r?{a:t.at,b:r}:null;if(i)return e.show(s,{mouse:a,text:`${i}▏ Enter`,sub:n??`a guide line that far`});e.show(s,{mouse:a,text:o?.text??`from here`,sub:n??(o?.sub||(t.plane?`click the other point, or type a distance for a guide line`:`click the other point`))})},s=()=>{t=n=r=null,i=``,e.show(null,null)},c=!1;return{reset:s,move(i){if(a=e.mouse(i),c)return;let s=e.spot(i);if(!t)return e.show(null,s?{mouse:a,text:`Click to measure from here`}:null);n=t.plane?.under(i)??n,r=s?.at??r,o()},click(s){a=e.mouse(s);let l=e.spot(s);if(l){if(!t||c)return c=!1,t=l,n=r=null,i=``,o();r=l.at,c=!0,i=``,o()}},key(r){if(!t||r.ctrlKey||r.metaKey||r.altKey)return!1;let a=r.target;if(a&&(a.tagName===`INPUT`||a.tagName===`TEXTAREA`||a.isContentEditable))return!1;let l=()=>(r.preventDefault(),r.stopPropagation(),!0);if(r.key===`Escape`)return c=!1,s(),l();if(c||!t.plane||!t.on)return!1;if(r.key===`Backspace`)return i=i.slice(0,-1),o(),l();if(r.key===`Enter`){if(!i.trim())return!1;let r=/^\s*-/.test(i),a=e.read(i.replace(/^\s*-/,``));if(!a.ok||!(a.mm>0))return o(a.ok?`How far?`:a.error),l();let{line:c}=Me(t.on,n,r?-a.mm:a.mm,t.plane.face);return e.run({name:`guide.add`,inputs:{roomId:e.roomId(),a:t.plane.toRoom(c.a),b:t.plane.toRoom(c.b)}}),s(),l()}return r.key.length===1&&(Ld(r)||(i?/^[\d.,/ "'\-+()*mcin]$/.test(r.key):/^[\d.\-]$/.test(r.key)))?(i+=r.key,o(),l()):!1}}}var tp=.05;function np(e,t){let n=t.flatMap(e=>e.kind===`push`&&e.by<0?[{axis:e.axis,block:ar(e)}]:e.kind===`solid`&&e.op===`subtract`?e.pieces.flatMap(Tn).map(e=>({axis:`z`,block:e})):[]);if(n.length===0)return e.faces.map(()=>null);let r=e.box;return e.faces.map(e=>{let t=e.normal,i=e.box;if(t.x>.999&&i.x1>r.x1-tp||t.x<-.999&&i.x0<r.x0+tp||t.y>.999&&i.y1>r.y1-tp||t.y<-.999&&i.y0<r.y0+tp||t.z>.999&&i.z1>r.z1-tp||t.z<-.999&&i.z0<r.z0+tp)return null;let a=n.find(e=>i.x0>=e.block.x0-tp&&i.x1<=e.block.x1+tp&&i.y0>=e.block.y0-tp&&i.y1<=e.block.y1+tp&&i.z0>=e.block.z0-tp&&i.z1<=e.block.z1+tp);return a?Math.abs(t[a.axis])>.5?`floor`:`wall`:null})}var rp={floor:.7,wall:.52},ip=new WeakMap,ap=new WeakMap;function op(e,t,n){let r=np(e,t);if(!r.some(Boolean))return null;let i=n.getAttribute(`position`),a=new Float32Array(i.count*3).fill(1),o=[];for(let t=0;t<e.faceOf.length;t++){let n=r[e.faceOf[t]];if(n){a.fill(rp[n],t*9,t*9+9);for(let e=0;e<3;e++)o.push(i.getX(t*3+e),i.getY(t*3+e),i.getZ(t*3+e))}}let s=new Lt;s.setAttribute(`position`,new Xt(o,3));let c=new Tt(s,20).getAttribute(`position`);return s.dispose(),{color:new K(a,3),edges:c}}function sp(e,t,n,r){if(r===`Wire`)return;let i=e.children.find(e=>e instanceof G);if(!i)return;let a=i.geometry,o=ap.get(t);if(o===void 0&&ap.set(t,o=op(t,n,a)),!o)return;a.setAttribute(`color`,o.color);let s=i.material,c=ip.get(s);c||(c=s.clone(),c.vertexColors=!0,ip.set(s,c)),i.material=c;let l=new Lt;l.setAttribute(`position`,o.edges);let u=new We(l,new tt({color:2760984}));u.position.copy(i.position),u.userData.pocketEdges=!0,u.raycast=()=>{},e.add(u)}var cp=304.8,lp=609.6,up=.82,dp=11901812,fp=14205596,pp=new Map(ue.map(e=>[P(e),e.hex])),mp=new Map(De.map(e=>[e.name,e])),hp=[`x`,`y`,`z`];function gp(e,t){let n=ge(t),r=z(t).map(e=>e.axis),i=new Float32Array(e.faceOf.length*6);for(let t=0;t<e.faceOf.length;t++){let a=e.faces[e.faceOf[t]].normal,o=hp.reduce((e,t)=>Math.abs(a[t])>Math.abs(a[e])?t:e,`x`),s=n===o?r.find(e=>e!==o):n,c=hp.find(e=>e!==o&&e!==s);[0,2,1].forEach((n,r)=>{let a=e.triangles[t*3+n],o=t=>e.positions[a*3+hp.indexOf(t)];i[(t*3+r)*2]=o(c)/cp,i[(t*3+r)*2+1]=o(s)/lp})}return i}function _p(e,t){return e?.wood&&mp.has(e.wood)?{color:mp.get(e.wood).clearCoat,wood:mp.get(e.wood)}:e?.paint&&pp.has(e.paint)?{color:pp.get(e.paint)}:t?{color:/mdf/i.test(t.name)?dp:fp}:null}function vp(e,t,n,r,i,a){if(r!==`Textured`&&r!==`Colored`)return;let o=n.material?i?.get(n.material):void 0;if(!n.finish&&!o&&!n.faces)return;let s=e.children.find(e=>e instanceof G);if(!s)return;let c=s.geometry,l=s.material,u=_p(n.finish,o),d=[],f=new Map,p=(e,t,n)=>{let i=f.get(e);if(i!==void 0)return i;let o=l.clone();return t&&(o.color=new bt(t.color),o.map=t.wood&&r===`Textured`?a(t.wood):null,t.wood&&r===`Colored`&&(o.color=new bt(t.wood.swatch))),n&&o.color.multiplyScalar(up),o.roughness=t?.wood?.5:o.roughness,d.push(o),f.set(e,d.length-1),d.length-1},m=t.faces.map(e=>{let t=Wn(e),r=t?Ce(n,t.axis,t.side,t.at):null,i=r?n.faces?.[r]:void 0;if(!i)return p(`shape`,u,!1);let a=_p(i,void 0)??u;return p(`${r}`,a,!!i.band)});c.setAttribute(`uv`,new K(gp(t,n),2)),c.clearGroups();let h=0;for(let e=1;e<=t.faceOf.length;e++)e<t.faceOf.length&&m[t.faceOf[e]]===m[t.faceOf[h]]||(c.addGroup(h*3,(e-h)*3,m[t.faceOf[h]]),h=e);s.material=d}function yp(e){let t=e.scenes.filter(t=>t.roomId===e.roomId),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(``),o=()=>{if(n===`new`){let t=e.view();t&&e.run({name:`scene.add`,inputs:{roomId:e.roomId,eye:t.eye,target:t.target,...t.hideRoom?{hideRoom:!0}:{},...t.section?{section:t.section}:{},...i.trim()?{name:i}:{}}})}else n&&i.trim()&&i.trim()!==t.find(e=>e.id===n)?.name&&e.run({name:`scene.rename`,inputs:{sceneId:n,name:i}});r(null)},s=(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`View name`,placeholder:`Front`,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`&&o(),e.key===`Escape`&&r(null)},onBlur:()=>r(null)});return(0,Z.jsxs)(`div`,{className:`scene-bar`,role:`toolbar`,"aria-label":`Saved views`,children:[t.map(t=>n===t.id?(0,Z.jsx)(`span`,{children:s},t.id):(0,Z.jsxs)(`span`,{className:`scene-chip`,children:[(0,Z.jsx)(`button`,{onClick:()=>e.go(t),onDoubleClick:()=>(r(t.id),a(t.name)),title:`Go to ${t.name} (double-click to rename)`,children:t.name}),(0,Z.jsx)(`button`,{className:`scene-drop`,onClick:()=>e.run({name:`scene.remove`,inputs:{sceneId:t.id}}),title:`Take away ${t.name}`,"aria-label":`Take away ${t.name}`,children:(0,Z.jsx)(u,{name:`close`,size:14})})]},t.id)),n===`new`?s:(0,Z.jsx)(`button`,{className:`scene-add`,onClick:()=>(r(`new`),a(``)),title:`Keep this view by name (type it and press Enter)`,children:`+ Save view`})]})}function bp(e){let t=xe[e.step],[n,r]=(0,Y.useState)(!1),i=t=>e.touch?t.replace(/\bShift-click\b/g,`Shift-tap`).replace(/\bRight-click\b/g,`Press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/press Enter/g,`tap Enter`):t;if(e.folded){let a=t?`${e.step+1} of ${xe.length}: ${t.title}`:`Side table: done`;return(0,Z.jsxs)(`aside`,{className:`walk-card walk-line${n?` open`:``}`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Z.jsxs)(`div`,{className:`walk-head`,children:[(0,Z.jsxs)(`button`,{className:`walk-toggle`,"aria-expanded":n,onClick:()=>r(!n),title:n?`Fold the steps`:`Show the steps`,children:[(0,Z.jsx)(`span`,{children:a}),(0,Z.jsx)(u,{name:n?`down`:`right`,size:14})]}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),n&&(t?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`ol`,{children:t.how.map(e=>(0,Z.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Z.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Z.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`}))]})}return(0,Z.jsxs)(`aside`,{className:`walk-card`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Z.jsxs)(`div`,{className:`walk-head`,children:[(0,Z.jsx)(`strong`,{children:`Make a side table`}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),t?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`div`,{className:`walk-dots`,"aria-hidden":`true`,children:xe.map((t,n)=>(0,Z.jsx)(`span`,{className:n<e.step?`done`:n===e.step?`now`:``},t.id))}),(0,Z.jsxs)(`h4`,{children:[e.step+1,` of `,xe.length,`: `,t.title]}),(0,Z.jsx)(`ol`,{children:t.how.map(e=>(0,Z.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Z.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Z.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`})]})}function xp(e){let[t,n]=(0,Y.useState)(()=>I());(0,Y.useEffect)(()=>{let e=()=>n(I());return window.addEventListener(Ae,e),()=>window.removeEventListener(Ae,e)},[]);let r=e.designs.map(e=>e.id).join();if((0,Y.useEffect)(()=>{if(!t)return;let r=e.designs.map(e=>e.id),i=t.room===e.roomId?(t.before??[]).filter(e=>r.includes(e)):r;if(t.room===e.roomId&&i.length===(t.before??[]).length)return;let a={room:e.roomId,before:i};Pe(a),n(a)},[t,e.roomId,r]),!t||t.room!==e.roomId)return null;let i=t.before??[],a=e.designs.filter(e=>!i.includes(e.id));return(0,Z.jsx)(bp,{step:fe(e.designs,i),made:a,touch:e.touch,folded:e.folded,onClose:()=>{Pe(null),n(null)}})}var Sp=25.4,$=(e,t,n)=>({u:e*Sp,v:t*Sp,...n?{bulge:n}:{}}),Cp=1,wp=Math.SQRT2-1,Tp={axis:`z`,side:1,at:0,closed:!0,pts:[{u:Cp,v:0,bulge:wp},{u:0,v:Cp,bulge:wp},{u:-1,v:0,bulge:wp},{u:0,v:-1,bulge:wp}]},Ep={axis:`z`,side:1,at:0,closed:!1,pts:[{u:0,v:0},{u:24*Sp,v:0}]},Dp=[{name:`Turned leg`,turned:!0,profile:[$(0,0),$(.55,0),$(.75,2),$(.5,2.4,.8),$(.5,3.4),$(.55,4),$(.7,7),$(.78,10),$(.72,14),$(.6,18),$(.55,22,.8),$(.55,23),$(1,23.5),$(1,29),$(0,29)]},{name:`Tapered leg`,turned:!0,profile:[$(0,0),$(.625,0),$(1,29),$(0,29)]},{name:`Bun foot`,turned:!0,profile:[$(0,0),$(1.25,0,.7),$(1.4,2.25),$(1,2.5),$(1,3),$(0,3)]},{name:`Knob`,turned:!0,profile:[$(0,0),$(.375,0),$(.25,.4),$(.625,.7,.35),$(0,1.05)]},{name:`3-1/4 crown`,profile:[$(0,0),$(.25,0),$(.25,.375),$(.5,.375,-.2),$(1.25,2.5,.8),$(1.25,3),$(1.25,3.25),$(0,3.25)]},{name:`Cove molding`,profile:[$(0,0),$(.75,0),$(.75,.125,-wp),$(.125,.75),$(0,.75)]},{name:`Ogee edge`,profile:[$(0,0),$(1,0),$(1,.125,.3),$(.7,.4,-.3),$(.35,.65),$(.35,.75),$(0,.75)]}],Op=null;function kp(e){if(Op)return Op;let t={source:`user`,at:`2026-11-29T00:00:00Z`};return Op=Dp.map(n=>{let r=ze(M(`Library`)),i=(i,a)=>{let o=H(r,{name:i,inputs:a},t,e);if(!o.ok)throw Error(`${n.name}: ${o.error}`);r=o.session};return i(`room.add`,{}),i(`design.sweep`,{roomId:`r1`,name:n.name,profile:n.profile,path:n.turned?Tp:Ep,out:n.turned?-1:1}),o(r.job,r.job.rooms[0].designs,n.name)}),Op}var Ap=160,jp=120;function Mp(e){let t=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],n=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],i=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},a=i([1,-1.4,.8]),o=i(r([0,0,1],a)),s=r(a,o),c=[];for(let l of e){let e=x(l);if(!e)return;let u=new Map;for(let n of e.triangles){let[a,o,s]=[e.points[n[0]],e.points[n[1]],e.points[n[2]]],c=i(r(t(o,a),t(s,a)));for(let e=0;e<3;e++){let t=n[e],r=n[(e+1)%3],i=t<r?`${t}-${r}`:`${r}-${t}`,a=u.get(i);a?a.normals.push(c):u.set(i,{i:t,j:r,normals:[c]})}}for(let t of u.values()){let[r,i]=t.normals,l=t.normals.map(e=>n(e,a)>1e-6);if(!l.some(Boolean)||!(!i||n(r,i)<Math.cos(25*Math.PI/180))&&l[0]===l[1])continue;let u=e.points[t.i],d=e.points[t.j];c.push([n(u,o),n(u,s),n(d,o),n(d,s)])}}if(!c.length)return;let l=c.flatMap(e=>[e[0],e[2]]),u=c.flatMap(e=>[e[1],e[3]]),[d,f,p,m]=[Math.min(...l),Math.max(...l),Math.min(...u),Math.max(...u)],h=Math.max(f-d,m-p,1),g=e=>Math.round(e/h*1e3),_=[...new Set(c.map(e=>`M${g(e[0]-d)} ${g(m-e[1])}L${g(e[2]-d)} ${g(m-e[3])}`))].join(``),v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 ${g(f-d)+80} ${g(m-p)+80}"><path d="${_}" fill="none" stroke="#33414a" stroke-width="6" stroke-linecap="round"/></svg>`;return`data:image/svg+xml,${encodeURIComponent(v)}`}function Np(e,t){if(typeof document>`u`)return;let n=[],r=e=>{e.visible&&=(n.push(e),!1)},i=new Ht;for(let n of e.content.children)t.includes(n.userData.designId)?i.expandByObject(n):r(n);for(let t of e.scene.children)t!==e.content&&!(t instanceof ot)&&r(t);if(i.isEmpty()){for(let e of n)e.visible=!0;return}let a=e.camera.clone(),o=kl(a,i,new q(1,.8,1.2),{minRadius:60});a.position.copy(o.position),a.lookAt(o.target),a.updateProjectionMatrix(),e.renderer.render(e.scene,a);let s=document.createElement(`canvas`);s.width=Ap,s.height=jp;let c=s.getContext(`2d`),l=e.renderer.domElement,u;if(c&&l.width&&l.height){let e=Math.min(l.width,l.height*Ap/jp),t=e*jp/Ap;c.fillStyle=`#f7f5f1`,c.fillRect(0,0,Ap,jp),c.drawImage(l,(l.width-e)/2,(l.height-t)/2,e,t,0,0,Ap,jp),u=s.toDataURL(`image/jpeg`,.8)}for(let e of n)e.visible=!0;return e.renderer.render(e.scene,e.camera),u}var Pp=25.4/16,Fp=e=>Math.round(Math.round(e/Pp)*Pp*1e6)/1e6+0;function Ip(e,t){let n=e.intersectObjects(t.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&e.face);if(n?.face&&n.face.normal.clone().transformDirection(n.object.matrixWorld).y>.9)return{x:Fp(n.point.x),y:Fp(n.point.z),z:Fp(Math.max(0,n.point.y))};let r=e.ray.intersectPlane(new st(new q(0,1,0),0),new q);return r?{x:Fp(r.x),y:Fp(r.z),z:0}:null}function Lp(e,t,n,r){let i=t.getBoundingClientRect(),a=new ft;return a.setFromCamera(new Et((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),Ip(a,r)}function Rp(e,t,n,r,i){let a=Object.fromEntries(Object.entries(r).filter(([,e])=>e.trim()));return{name:`library.place`,inputs:{roomId:e,piece:{name:t.name,designs:t.designs,sizes:t.sizes},x:n.x,y:n.y,...n.z>0?{z:n.z}:{},...Object.keys(a).length?{sizes:a,unit:i}:{}}}}var zp=`cabinetcad.library`,Bp=`cabinetcad-library`,Vp=500,Hp=()=>typeof localStorage<`u`?localStorage:null,Up=e=>typeof e==`string`&&/^data:image\/(png|jpeg|svg\+xml)[;,]/.test(e)&&e.length<2e5?e:void 0;function Wp(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,Vp)){let e=m(n);if(typeof e==`string`)continue;let r=n,i=Up(r.picture);t.push({...e,id:typeof r.id==`string`?r.id:`p${t.length+1}`,savedAt:typeof r.savedAt==`string`?r.savedAt:``,...i?{picture:i}:{}})}return t}function Gp(){try{return Wp(JSON.parse(Hp()?.getItem(zp)??`[]`))}catch{return[]}}var Kp=null,qp=new Set,Jp=()=>Kp??=Gp();function Yp(e){try{Hp()?.setItem(zp,JSON.stringify(e))}catch{return`Your library is full: take some pieces out, or export it and start a lighter one.`}Kp=e;for(let e of qp)e();return null}var Xp=e=>{let t=e.length+1;for(;e.some(e=>e.id===`p${t}`);)t++;return`p${t}`};function Zp(e,t,n=new Date().toISOString()){let r=Jp().filter(t=>t.name!==e.name),i=Up(t);return Yp([{...e,id:Xp(Jp()),savedAt:n,...i?{picture:i}:{}},...r])}var Qp=e=>Yp(Jp().filter(t=>t.id!==e)),$p=()=>JSON.stringify({kind:Bp,version:1,pieces:Jp().map(({sample:e,...t})=>t)});function em(e){let t;try{t=JSON.parse(e)}catch{return`That isn't a CabinetCAD library file.`}let n=t;if(!n||n.kind!==Bp||!Array.isArray(n.pieces))return`That isn't a CabinetCAD library file.`;let r=Wp(n.pieces),i=[...Jp()],a=0;for(let e of r){if(i.some(t=>t.name===e.name&&JSON.stringify([t.designs,t.sizes])===JSON.stringify([e.designs,e.sizes])))continue;let t=e.name;for(let n=2;i.some(e=>e.name===t);n++)t=`${e.name} ${n}`;i=[...i,{...e,name:t,id:Xp(i)}],a++}return Yp(i)??{added:a,skipped:n.pieces.length-r.length}}var tm=e=>(qp.add(e),()=>qp.delete(e)),nm=()=>(0,Y.useSyncExternalStore)(tm,Jp,Jp),rm=null,im=new Map;function am(){return rm??=kp(pe(je).registry).map(e=>({...e,id:`sample:${e.name}`,savedAt:``,sample:!0})),rm}var om=e=>{if(e.picture)return e.picture;if(!im.has(e.id)){let t=Mp(e.designs);if(!t)return;im.set(e.id,t)}return im.get(e.id)};function sm(e){let t=nm(),{open:n}=e,[r,i]=(0,Y.useState)(null),[a,o]=(0,Y.useState)({}),[s,c]=(0,Y.useState)(null),l=(0,Y.useRef)(null),u=(0,Y.useMemo)(()=>n?[...t,...am()]:[],[n,t]),d=u.find(e=>e.id===r)??null,f=e=>{i(e),o({}),c(null)},p=(0,Y.useRef)(()=>{});p.current=(t,n)=>{let i=u.find(e=>e.id===n);i&&(e.run(Rp(e.roomId,i,t,n===r?a:{},e.unit)),f(null))},(0,Y.useEffect)(()=>{let t=n?e.view():null;if(!t)return;let i=t.renderer.domElement,a=e=>Lp(e,i,t.camera,t.content),o=null,s=e=>{r&&e.button===0&&(e.stopImmediatePropagation(),o={x:e.clientX,y:e.clientY})},c=e=>{if(!r||e.button!==0||!o)return;e.stopImmediatePropagation();let t=Math.hypot(e.clientX-o.x,e.clientY-o.y)>8;o=null;let n=t?null:a(e);n&&p.current(n,r)},l=e=>r&&e.key===`Escape`&&f(null),u=e=>e.dataTransfer?.types.includes(`application/x-cabinetcad-piece`)&&e.preventDefault(),d=e=>{let t=e.dataTransfer?.getData(`application/x-cabinetcad-piece`);if(!t)return;e.preventDefault();let n=a(e);n&&p.current(n,t)};return i.addEventListener(`pointerdown`,s,!0),i.addEventListener(`pointerup`,c,!0),i.addEventListener(`dragover`,u),i.addEventListener(`drop`,d),window.addEventListener(`keydown`,l),()=>{i.removeEventListener(`pointerdown`,s,!0),i.removeEventListener(`pointerup`,c,!0),i.removeEventListener(`dragover`,u),i.removeEventListener(`drop`,d),window.removeEventListener(`keydown`,l)}},[n,r]);let m=async()=>{let e=$p();try{if(!ee())return Le(`CabinetCAD library.json`,e,`application/json`),c(`Downloaded CabinetCAD library.json`);let t=await F(`CabinetCAD library`,{name:`CabinetCAD library`,extension:`json`});if(!t)return;await b(t,e),c(`Saved ${t}`)}catch(e){c(`It couldn't be saved: ${e instanceof Error?e.message:String(e)}`)}},h=async e=>{if(!e)return;let t=em(await e.text());c(typeof t==`string`?t:`Brought in ${t.added} piece${t.added===1?``:`s`}.${t.skipped?` ${t.skipped} couldn't be read.`:``}`)};return(0,Z.jsxs)(Z.Fragment,{children:[!e.noButton&&(0,Z.jsx)(`button`,{className:`library-button${n?` on`:``}`,"aria-pressed":n,onClick:()=>(f(null),e.onOpen(!n)),title:`My library: saved pieces to put into the room`,children:`Library`}),n&&(0,Z.jsxs)(cm,{pieces:u,armed:r,onArm:e=>f(e===r?null:e),onRemove:Qp,unit:e.unit,answers:a,onAnswer:(e,t)=>o(n=>({...n,[e]:t})),piece:d,children:[(0,Z.jsxs)(`div`,{className:`library-foot`,children:[(0,Z.jsx)(`button`,{onClick:()=>void m(),disabled:t.length===0,title:`Your saved pieces as one file`,children:`Export…`}),(0,Z.jsx)(`button`,{onClick:()=>l.current?.click(),title:`Bring in a library file`,children:`Import…`}),(0,Z.jsx)(`input`,{ref:l,type:`file`,accept:`application/json,.json`,hidden:!0,onChange:e=>(h(e.target.files?.[0]),e.target.value=``)})]}),s&&(0,Z.jsx)(`p`,{className:`muted small`,children:s})]})]})}function cm(e){let t=(t,n)=>{let r=xr(t,e.piece?.sizes??[],n??`in`);return r.ok?wr(r.mm,{style:`fraction`,precision:64}):t};return(0,Z.jsxs)(`aside`,{className:`library-panel`,"aria-label":`My library`,children:[e.piece&&(0,Z.jsxs)(`div`,{className:`library-armed`,children:[(0,Z.jsx)(`strong`,{children:e.piece.name}),e.piece.sizes.map(n=>(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:n.name}),(0,Z.jsx)(`input`,{value:e.answers[n.name]??``,placeholder:t(n.expr,n.unit),onChange:t=>e.onAnswer(n.name,t.target.value),onKeyDown:e=>e.stopPropagation()})]},n.name)),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click in the room to put it in: on the floor, or on top of a shape. Esc to stop.`})]}),(0,Z.jsx)(`ul`,{children:e.pieces.map(t=>(0,Z.jsxs)(`li`,{className:t.id===e.armed?`on`:``,children:[(0,Z.jsxs)(`button`,{className:`library-card`,"aria-pressed":t.id===e.armed,draggable:!0,onDragStart:e=>e.dataTransfer.setData(`application/x-cabinetcad-piece`,t.id),onClick:()=>e.onArm(t.id),title:`${t.name}: click it, then click in the room (or drag it in)`,children:[om(t)?(0,Z.jsx)(`img`,{src:om(t),alt:``}):(0,Z.jsx)(`span`,{className:`library-nopic`}),(0,Z.jsx)(`span`,{children:t.name}),t.sample&&(0,Z.jsx)(`em`,{children:`Sample`})]}),!t.sample&&(0,Z.jsx)(`button`,{className:`library-drop`,onClick:()=>e.onRemove(t.id),title:`Take ${t.name} out of your library`,"aria-label":`Take ${t.name} out of your library`,children:(0,Z.jsx)(u,{name:`trash`,size:14})})]},t.id))}),e.children]})}function lm(e=()=>performance.now()){let t=new Map,n=0,r=0,i=!1;return{down(a,o,s){t.size===0&&(n=0,r=e(),i=!1),t.set(a,{x:o,y:s}),n=Math.max(n,t.size)},move(e,n,r){let a=t.get(e);a&&Math.hypot(n-a.x,r-a.y)>12&&(i=!0)},up(a){return!t.delete(a)||t.size>0||i||e()-r>300?null:n===2?`undo`:n===3?`redo`:null},cancel(e){t.delete(e),i=!0}}}function um(e=()=>performance.now()){let t=null;return{tap(n,r){let i=e(),a=!!t&&i-t.t<=300&&Math.hypot(n-t.x,r-t.y)<=30;return t=a?null:{x:n,y:r,t:i},a}}}function dm(e,t,n){e.x+=n.x-t.x,e.y+=n.y-t.y,e.z+=n.z-t.z,t.x=n.x,t.y=n.y,t.z=n.z}var fm=(e,t)=>({x:e.x+t.x,y:e.y+t.y,z:e.z+t.z});function pm(e,t){return e.flatMap(e=>{if(!e.a||!e.b)return[];let[n,r,i,a]=[t(e.a),t(e.b),t(fm(e.a,e.off)),t(fm(e.b,e.off))];return n&&r&&i&&a?[{id:e.id,text:e.text,a:n,b:r,from:i,to:a}]:[]})}function mm(e){return(0,Z.jsx)(`svg`,{className:`dim-layer`,children:e.dims.map(t=>(0,Z.jsxs)(`g`,{className:`dim-mark${t.id&&t.id===e.picked?` picked`:``}${t.id?``:` preview`}`,children:[(0,Z.jsx)(`line`,{x1:t.a.x,y1:t.a.y,x2:t.from.x,y2:t.from.y,className:`dim-leader`}),(0,Z.jsx)(`line`,{x1:t.b.x,y1:t.b.y,x2:t.to.x,y2:t.to.y,className:`dim-leader`}),(0,Z.jsx)(`line`,{x1:t.from.x,y1:t.from.y,x2:t.to.x,y2:t.to.y}),(0,Z.jsx)(`circle`,{cx:t.from.x,cy:t.from.y,r:2.5}),(0,Z.jsx)(`circle`,{cx:t.to.x,cy:t.to.y,r:2.5}),(0,Z.jsx)(`text`,{x:(t.from.x+t.to.x)/2,y:(t.from.y+t.to.y)/2-5,textAnchor:`middle`,onPointerDown:n=>{t.id&&(n.stopPropagation(),e.onPick(t.id))},children:t.text})]},t.id||`preview`))})}function hm(e){let[t,n]=(0,Y.useState)([]),{dims:r,preview:i,view:a,format:o}=e;return(0,Y.useEffect)(()=>{let e=0,t=``,s=()=>{let c=a();if(c&&c.key!==t){t=c.key;let e=i?[{id:``,a:i.a,b:i.b,off:i.off,text:o(Math.hypot(i.b.x-i.a.x,i.b.y-i.a.y,i.b.z-i.a.z))}]:[];n(pm([...r,...e],c.project))}e=requestAnimationFrame(s)};return s(),()=>cancelAnimationFrame(e)},[r,i,a,o]),t.length?(0,Z.jsx)(mm,{dims:t,picked:e.picked,onPick:e.onPick}):null}var gm=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),_m=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,vm=e=>Math.hypot(e.x,e.y,e.z),ym=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n});function bm(e,t,n){let r={x:0,y:0,z:0},i=gm(t,e),a=vm(i);if(a<1e-6)return r;let o=ym(r,i,1/a),s=ym(e,o,a/2),c=ym(n.look,o,-_m(n.look,o)),l=_m(n.dir,c);if(Math.abs(l)<1e-9)return r;let u=_m(gm(s,n.origin),c)/l,d=gm(ym(n.origin,n.dir,u),s),f=ym(d,o,-_m(d,o)),p=vm(f),m=e=>Math.round(e*1e3)/1e3+0;for(let e of[`x`,`y`,`z`])if(p>0&&Math.abs(f[e])/p>.94&&Math.abs(o[e])<.34)return{...r,[e]:m(Math.sign(f[e])*p)};return{x:m(f.x),y:m(f.y),z:m(f.z)}}function xm(e){let t=null,n=null,r={x:0,y:0,z:0},i=()=>{t=n=null,e.show(null,null)},a=(t,n)=>e.format(vm(gm(n,t))),o=i=>{let o=e.mouse(i);if(t&&n)return r=bm(t.at,n.at,e.ray(i)),e.show({a:t.at,b:n.at,off:r},{mouse:o,text:a(t.at,n.at),sub:`move to pull it out, click to leave it`});let s=e.spot(i);if(!t)return e.show(null,s?{mouse:o,text:`Click the first point`}:null);s&&e.show({a:t.at,b:s.at,off:{x:0,y:0,z:0}},{mouse:o,text:a(t.at,s.at),sub:`click the other point`})};return{reset:i,move:o,click(a){if(t&&n){r=bm(t.at,n.at,e.ray(a));let o=e=>({...e.at,...e.designId?{designId:e.designId}:{}});return e.run({name:`dim.add`,inputs:{roomId:e.roomId(),a:o(t),b:o(n),off:r}}),i()}let s=e.spot(a);if(s){if(!t)return t=s,e.show(null,{mouse:e.mouse(a),text:`from here`,sub:`click the other point`});vm(gm(s.at,t.at))<.1||(n=s,o(a))}},key(e){return e.key!==`Escape`||!t?!1:(e.preventDefault(),e.stopPropagation(),i(),!0)}}}var Sm=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),Cm=e=>Math.round(e*1e4)/1e4+0;function wm(e,t){if(e.target.kind===`floor`)return{origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0}};let n=e.target,r=t.find(e=>e.id===n.designId);if(!r)return null;let i=e=>qn(r,Sr(n.face.axis,n.face.at,e)),a=i({u:0,v:0});return{origin:a,u:_n(Sm(i({u:1e3,v:0}),a)),v:_n(Sm(i({u:0,v:1e3}),a))}}function Tm(e){if(!e.b)return null;if(e.shape===`line`)return e.pts&&e.pts.length>=2?[...e.pts]:null;if(e.shape===`circle`){let t=Math.hypot(e.b.u-e.a.u,e.b.v-e.a.v);return t>.5?[{u:e.a.u-t,v:e.a.v,bulge:1},{u:e.a.u+t,v:e.a.v,bulge:1}]:null}let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,i]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)];return n-t>=.5&&i-r>=.5?[{u:t,v:r},{u:n,v:r},{u:n,v:i},{u:t,v:i}]:null}function Em(e,t){if(!e||e.offset||e.piece)return{};let n=Tm(e);if(n){let r=wm(e,t);return r?{profile:{pts:n,...r}}:{}}if(e.shape!==`line`||!e.pts||e.pts.length<2)return{};let r=e.target;return r.kind===`floor`?{path:{axis:`z`,side:1,at:0,pts:e.pts,closed:!1}}:{path:{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,pts:e.pts,closed:!1}}}function Dm(e){let t=[],n=null;for(let r of e)(!n||Math.hypot(r.a.u-n.u,r.a.v-n.v)>.01)&&t.push([]),t.at(-1).push(r.a),n=r.b;let r=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,i=t.sort((e,t)=>r(t)-r(e))[0]??[];return i.filter((e,t)=>{let n=i[(t-1+i.length)%i.length],r=i[(t+1)%i.length],a=(e.u-n.u)*(r.v-e.v)-(e.v-n.v)*(r.u-e.u),o=Math.hypot(e.u-n.u,e.v-n.v)*Math.hypot(r.u-e.u,r.v-e.v);return o>0&&Math.abs(a)/o>1e-4})}function Om(e){let t=e.length,n=e.map((e,t)=>t).filter(n=>{let r=e[(n-1+t)%t],i=e[n],a=e[(n+1)%t],o=i.u-r.u,s=i.v-r.v,c=a.u-i.u,l=a.v-i.v;return(o*c+s*l)/(Math.hypot(o,s)*Math.hypot(c,l))<Math.cos(20*Math.PI/180)});return n.length?n.map((r,i)=>{let a=n[(i+1)%n.length],o=[e[r]];for(let n=r;n!==a;)n=(n+1)%t,o.push(e[n]);return o}):[[...e,e[0]]]}function km(e,t,n){let r=null;e.forEach((e,n)=>{for(let i=0;i+1<e.length;i++){let a=e[i],o=e[i+1],s=o.u-a.u,c=o.v-a.v,l=Math.max(0,Math.min(1,((t.u-a.u)*s+(t.v-a.v)*c)/(s*s+c*c||1))),u=Math.hypot(t.u-a.u-s*l,t.v-a.v-c*l);(!r||u<r.d)&&(r={i:n,d:u})}});let i=r;return i&&i.d<=n?i.i:null}function Am(e,t){let n=e.length;if(!t.size)return null;if(t.size===n)return{pts:e.flatMap(e=>e.slice(0,-1)),closed:!0};let r=[...t].filter(e=>!t.has((e-1+n)%n));if(r.length!==1)return null;let i=[e[r[0]][0]];for(let a=0;a<t.size;a++)i.push(...e[(r[0]+a)%n].slice(1));return{pts:i,closed:!1}}function jm(e,t,n){let r={axis:t.axis,side:t.side,at:t.at,pts:t.pts,closed:t.closed},i=Vn(t.pts,t.closed),a=Sr(t.axis,t.at,i[0]),o=Sr(t.axis,t.at,i[1]),s=_n(Sm(o,a)),c=dn(r),l=Pn(c,s),u=1;if(t.face){let e={x:(a.x+o.x)/2+l.x,y:(a.y+o.y)/2+l.y,z:(a.z+o.z)/2+l.z};mn(fn(t.axis,e),t.face)&&(u=-1)}let d={x:l.x*u,y:l.y*u,z:l.z*u},f=null;if(!e.round){let r=e=>n&&t.designId?vr(n,e):e,i=r(e.origin),o=Sm(r({x:e.origin.x+e.u.x*1e3,y:e.origin.y+e.u.y*1e3,z:e.origin.z+e.u.z*1e3}),i),l=Sm(r({x:e.origin.x+e.v.x*1e3,y:e.origin.y+e.v.y*1e3,z:e.origin.z+e.v.z*1e3}),i),u=_n(o),p=_n(l),m=e.pts[0],h=e=>({x:i.x+u.x*e.u+p.x*e.v,y:i.y+u.y*e.u+p.y*e.v,z:i.z+u.z*e.u+p.z*e.v});if(Math.abs(hn(_n(Pn(u,p)),s))>.99&&Math.abs(hn(Sm(h(m),a),s))<2){let t=hn(u,d)*hn(p,c)-hn(p,d)*hn(u,c);f=e.pts.map(e=>{let n=Sm(h(e),a);return{u:Cm(hn(n,d)),v:Cm(hn(n,c)),...e.bulge?{bulge:t<0?-e.bulge:e.bulge}:{}}})}}if(!f){if(e.round)f=[...e.pts];else{let t=On(e.pts);f=e.pts.map(e=>({...e,u:Cm(e.u-t.xMin),v:Cm(e.v-t.yMin)}))}}let p=!1,m=n?.steps[0];if(t.designId&&m&&!e.round){let e=On(f),t=(e.xMin+e.xMax)/2,n=(e.yMin+e.yMax)/2,r={x:(a.x+o.x)/2+d.x*t+c.x*n,y:(a.y+o.y)/2+d.y*t+c.y*n,z:(a.z+o.z)/2+d.z*t+c.z*n},i=(e,t)=>e>.5&&e<t-.5;p=i(r.x,m.width)&&i(r.y,m.depth)&&i(r.z,m.height)}return{sweep:{profile:f,path:r,out:u},cut:p}}function Mm(e,t,n,r){let{sweep:i,cut:a}=jm(t,n,r);return{name:`design.sweep`,inputs:{roomId:e,...n.designId?{designId:n.designId}:{},profile:i.profile,path:i.path,out:i.out,...a?{cut:!0}:{}}}}function Nm(e,t=Date.now){let n=null,r=null,i=null,a=``,o={x:60,y:60},s=null,c=()=>a?{text:`${a}▏ Enter`,sub:`d1 for a 1" round rod`}:n?r?{text:`Enter to run it`,sub:`click more edges, or take one off · Esc starts over`}:{text:`Now the path`,sub:`click edges of a face, or its middle for all round`}:{text:r?`Now the profile`:`Follow Me: first the profile`,sub:r?`type d1 for a round rod, or draw an outline, press W, then pick the path again`:`draw its outline (Line or Arc), then press W · or type d1 for a round rod`},l=t=>e.show(r,{mouse:o,...c(),...t?{sub:t}:{}}),u=()=>{n=r=i=s=null,a=``,e.show(null,null)},d=()=>{if(!n||!r)return!1;let t=e.designs().find(e=>e.id===r.designId);return e.run(Mm(e.roomId(),n,r,t)),u(),!0};return{reset:u,start(a){let o=Em(a,e.designs());o.profile&&(n=o.profile),o.path&&(r=o.path,i=null),s=a&&(o.profile||o.path)?{draft:a,at:t()}:null,l()},move(t){o=e.mouse(t),l()},click(t){o=e.mouse(t),s=null;let n=e.spot(t);if(!n)return l(`click an edge or the middle of a shape's flat face`);i&&i.spot.designId===n.designId&&i.spot.axis===n.axis&&Math.abs(i.spot.at-n.at)<.01&&i.spot.side===n.side||(i={spot:n,runs:Om(n.loop),chosen:new Set});let a=i,c=km(a.runs,n.mouseAt,n.near);c===null?a.chosen=a.chosen.size===a.runs.length?new Set:new Set(a.runs.map((e,t)=>t)):a.chosen.has(c)?a.chosen.delete(c):a.chosen.add(c);let u=Am(a.runs,a.chosen);r=u?{designId:n.designId,axis:n.axis,side:n.side,at:n.at,pts:u.pts,closed:u.closed,face:a.spot.loop}:null,l(!u&&a.chosen.size?`those edges don't join up: take one in between, or one off`:void 0)},key(i){if(i.ctrlKey||i.metaKey||i.altKey)return!1;let o=i.target;if(o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.isContentEditable))return!1;let c=()=>(i.preventDefault(),i.stopPropagation(),!0);if(s&&t()-s.at<1500&&/^[a-z_]$/i.test(i.key)){let{draft:t}=s;return u(),e.giveBack(t,`w${i.key}`),c()}if(s=null,i.key===`Escape`)return!n&&!r&&!a?!1:(u(),c());if(i.key===`Backspace`&&a)return a=a.slice(0,-1),l(),c();if(i.key===`Enter`){if(a){let t=e.read(a.replace(/^\s*(?:⌀|d(?![a-z_]))\s*/i,``));return!t.ok||!(t.mm>0)?(l(t.ok?`How big across?`:t.error),c()):(n={pts:kn(t.mm),origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0},round:!0},a=``,d()||l(),c())}return d()?c():!1}return Ld(i)&&i.key.length===1||(a?i.key.length===1&&/^[\d.,/ "'\-+()*mcin]$/.test(i.key):/^[d⌀]$/i.test(i.key))?(a+=i.key,l(),c()):!1}}}var Pm=te,Fm=(e,t)=>`${t}|${pr(e)}`;function Im(e){let t=e;return!!t&&t.positions instanceof Float32Array&&t.triangles instanceof Uint32Array&&t.faceOf instanceof Uint32Array&&Array.isArray(t.faces)&&!!t.box&&t.faceOf.length*3===t.triangles.length&&t.positions.length%3==0}async function Lm(e,t,n=Pm){let r=t.filter(e=>cn(e)===void 0);if(!r.length)return 0;try{let t=await e.get(r.map(e=>Fm(e,n))),i=0;return t.forEach((e,t)=>{Im(e)&&(gr(r[t],e),i++)}),i}catch{return 0}}var Rm=new WeakMap;async function zm(e,t,n=Pm){let r=Rm.get(e);r||Rm.set(e,r=new WeakSet);let i=[];for(let e of t){let t=cn(e);!t||r.has(t)||cr(t)||(r.add(t),i.push([Fm(e,n),t]))}if(!i.length)return 0;try{await e.put(i)}catch{for(let[,e]of i)r.delete(e);return 0}return i.length}var Bm=e=>new Promise((t,n)=>(e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)));function Vm(){if(typeof indexedDB>`u`)return null;let e=null,t=()=>(e??=(()=>{let e=indexedDB.open(`cabinetcad-solids`,1);return e.onupgradeneeded=()=>void e.result.createObjectStore(`solids`),Bm(e)})(),e);return{async get(e){let n=(await t()).transaction(`solids`).objectStore(`solids`);return Promise.all(e.map(e=>Bm(n.get(e))))},async put(e){let n=(await t()).transaction(`solids`,`readwrite`),r=n.objectStore(`solids`);await Bm(r.count())+e.length>4e3&&r.clear();for(let[t,n]of e)r.put(n,t);await new Promise((e,t)=>(n.oncomplete=()=>e(),n.onerror=n.onabort=()=>t(n.error)))}}}function Hm(e,t,n={}){let{store:r=null,later:i=e=>void setTimeout(e,0),now:a=()=>performance.now()}=n,o=!0,s=[...e],c=a(),l=()=>{if(o){if(s=Sn(s,12,a),!s.length||a()-c>=150)return o=!1,t();i(l)}};return r?Lm(r,s).then(e=>{if(o){if(!e)return i(l);o=!1,t()}}):i(l),()=>{o=!1}}var Um=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,Wm=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x});function Gm(e,t,n){let r=t?t.length:e.length/3,i=n=>{let r=t?t[n]:n;return{x:e[r*3],y:e[r*3+1],z:e[r*3+2]}},a=e=>`${Math.round(e.x*1e3)},${Math.round(e.y*1e3)},${Math.round(e.z*1e3)}`,o=new Map,s=new Map,c=(e,t)=>{let n=s.get(e);n?n.push(t):s.set(e,[t])};for(let e=0;e+2<r;e+=3){let t=[i(e),i(e+1),i(e+2)],r=t.map(e=>Um(n.n,e)-n.d),s=r.map(e=>e>1e-7);if(s[0]===s[1]&&s[1]===s[2])continue;let l=[];for(let e=0;e<3;e++){let n=(e+1)%3;if(s[e]===s[n])continue;let[i,c]=s[e]?[n,e]:[e,n],u=r[i]/(r[i]-r[c]),d={x:t[i].x+(t[c].x-t[i].x)*u,y:t[i].y+(t[c].y-t[i].y)*u,z:t[i].z+(t[c].z-t[i].z)*u},f=a(d);o.set(f,d),l.push(f)}let[u,d]=l;u!==d&&(c(u,d),c(d,u))}let l=(e,t)=>{let n=s.get(e);n.splice(n.indexOf(t),1)},u=[];for(let[e,t]of s)for(;t.length;){let t=[e],n=e;for(;;){let r=s.get(n)[0];if(r===void 0)break;if(l(n,r),l(r,n),r===e){t.length>2&&u.push(t.map(e=>o.get(e)));break}t.push(r),n=r}}return u}function Km(e){let t=Wm(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},e),n=Math.hypot(t.x,t.y,t.z),r={x:t.x/n,y:t.y/n,z:t.z/n};return[r,Wm(e,r)]}var qm=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,Jm=(e,t)=>{let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r],o=t[i];a.v>e.v!=o.v>e.v&&e.u<(o.u-a.u)*(e.v-a.v)/(o.v-a.v)+a.u&&(n=!n)}return n};function Ym(e,t){let[n,r]=Km(t),i=e.map(e=>e.map(e=>({u:Um(e,n),v:Um(e,r)}))),a=i.map(qm),o=i.map((e,t)=>i.map((e,t)=>t).filter(n=>n!==t&&a[n]>a[t]&&Jm(e[0],i[n]))),s=new Map;return o.forEach((e,t)=>{e.length%2==0&&s.set(t,[])}),o.forEach((e,t)=>{if(e.length%2==0)return;let n=e.reduce((e,t)=>a[t]<a[e]?t:e,e[0]);s.get(n)?.push(t)}),[...s].map(([e,t])=>({outer:e,holes:t,flat:i[e]}))}var Xm=e=>new st(new q(-e.n.x,-e.n.y,-e.n.z),e.d),Zm=8014378,Qm=2758152;function $m(e){return function(t,n){let r=[];G.prototype.raycast.call(this,t,r);for(let t of r)e.distanceToPoint(t.point)>=-.001&&n.push(t)}}function eh(e,t){let n=t.clone().applyMatrix4(e.matrixWorld.clone().invert()),r=e.geometry;if(r.boundingSphere||r.computeBoundingSphere(),Math.abs(n.distanceToPoint(r.boundingSphere.center))>r.boundingSphere.radius)return null;let i={x:-n.normal.x,y:-n.normal.y,z:-n.normal.z},a=Gm(r.getAttribute(`position`).array,r.index?r.index.array:null,{n:i,d:n.constant});if(!a.length)return null;let o=[],s=[];for(let e of a)e.forEach((t,n)=>{let r=e[(n+1)%e.length];s.push(t.x,t.y,t.z,r.x,r.y,r.z)});let[c,l]=Km(i);for(let e of Ym(a,i)){let t=[e.outer,...e.holes].map(e=>a[e]),n=t.map(e=>e.map(e=>new Et(e.x*c.x+e.y*c.y+e.z*c.z,e.x*l.x+e.y*l.y+e.z*l.z))),r=t.flat();for(let e of ht.triangulateShape(n[0],n.slice(1)))for(let t of e)o.push(r[t].x,r[t].y,r[t].z)}let u=new Lt;u.setAttribute(`position`,new Xt(o,3));let d=new Lt;d.setAttribute(`position`,new Xt(s,3));let f=new $t;return f.add(new G(u,new Qe({color:Zm,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),new We(d,new tt({color:Qm}))),f.traverse(e=>e.raycast=()=>{}),f.userData.sectionCap=!0,f.position.copy(e.position),f.quaternion.copy(e.quaternion),f}var th=e=>e.userData.floor||e.userData.noCut;function nh(e,t){let n=[];e.traverse(e=>e.userData.sectionCap&&n.push(e));for(let e of n)e.removeFromParent(),e.traverse(e=>{(e instanceof G||e instanceof We)&&(e.geometry.dispose(),e.material.dispose())});let r=t?Xm(t):null,i=[];e.updateMatrixWorld(!0);let a=e=>{if(!th(e)){if(e instanceof G||e instanceof qe)for(let t of[e.material].flat())t.clippingPlanes=r?[r]:null;if(e instanceof G){if(Object.prototype.hasOwnProperty.call(e,`raycast`)&&!e.userData.clipped)return e.children.forEach(a);r?(e.raycast=$m(r),e.userData.clipped=!0,i.push(e)):e.userData.clipped&&(delete e.raycast,delete e.userData.clipped)}e.children.forEach(a)}};if(e.children.forEach(a),r)for(let e of i){let t=eh(e,r);t&&(t.userData.of=e.userData.designId,e.parent.add(t))}}var rh={ids:new Set,only:!1},ih=(e,t)=>({ids:new Set([...e.ids,...t]),only:e.only}),ah=(e,t)=>({ids:new Set(e.map(e=>e.id).filter(e=>!t.includes(e))),only:!0});function oh(e,t){let n=new Set(t.map(e=>e.id)),r=[...e.ids].filter(e=>n.has(e));return r.length===e.ids.size?e:{ids:new Set(r),only:e.only}}var sh=(e,t)=>t.designId===void 0?!e.only:!e.ids.has(t.designId),ch=(e,t)=>[t.a,t.b].every(t=>`room`in t||!e.ids.has(t.designId));function lh(e){let t=e.ids.size,n=`${t} shape${t===1?``:`s`} hidden`;return e.only?`Showing only some${t?` · ${n}`:``} · show everything`:t?`${n} · show everything`:null}var uh=`drag to move it · type how far in: 1/2 Enter · X: off`;function dh(e,t,n){if(!e.face)return null;let r=e.face.normal.clone().transformDirection(e.object.matrixWorld);r.dot(t)>0&&r.negate();let i=new Ht().setFromObject(e.object),a=[i.min.x,i.max.x].flatMap(e=>[i.min.y,i.max.y].flatMap(t=>[i.min.z,i.max.z].map(n=>r.dot(new q(e,t,n))))),o=r.dot(e.point),s=o-(Math.min(...a)+Math.max(...a))/2,c=e=>Math.round(e*1e4)/1e4+0;return{n:{x:c(r.x),y:c(r.y),z:c(r.z)},d:c(o-Math.max(n,Math.round(s/n)*n)),face:c(o)}}function fh(e){let t=null,n=``,r={x:60,y:60},i=t=>{let i=e.get();if(!i)return e.show(null);let a=i.face-i.d;e.show({mouse:r,text:`Cut ${e.format(Math.abs(a))} ${a>=0?`in`:`out`} from the face`,sub:t??(n?`${n}▏ Enter`:uh)})},a=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a};return{down:n=>{t=null;let r=e.get();if(n.button!==0||!r)return;let i=new q(r.n.x,r.n.y,r.n.z),o=e.ray(n).ray,s=o.intersectPlane(new st(i,-r.d),new q)??i.clone().multiplyScalar(r.d),c=a(o,s,i);c!==null&&(t={x:n.clientX,y:n.clientY,d:r.d,anchor:s,from:c,moved:!1})},move:o=>{r=e.mouse(o);let s=e.get();if(!s)return e.show({mouse:r,text:`Click a face to cut there`});if(t&&(t.moved||Dd(o,t))){t.moved=!0;let r=a(e.ray(o).ray,t.anchor,new q(s.n.x,s.n.y,s.n.z));if(r===null)return;n=``,e.set({...s,d:t.d+Math.round((r-t.from)/e.step)*e.step})}i()},up:(r,a)=>{let o=t?.moved;if(t=null,r.button!==0||o||!a||Dd(r,a))return;let s=e.ray(r),c=s.intersectObjects(e.content.children,!0).find(e=>e.object.visible&&e.face&&!e.object.userData.floor&&!e.object.userData.noCut),l=c?dh(c,s.ray.direction,e.step):null;l&&(n=``,e.set(l),i())},key:t=>{let r=e.get(),a=t.target;if(!r||t.ctrlKey||t.metaKey||t.altKey||a&&(a.tagName===`INPUT`||a.tagName===`TEXTAREA`||a.isContentEditable))return!1;let o=()=>(t.preventDefault(),t.stopPropagation());if(Ld(t)&&t.key.length===1||/^[0-9./]$/.test(t.key)||n&&/^[ "'\-a-z]$/i.test(t.key)&&t.key.toLowerCase()!==`x`)o(),n+=t.key;else if(n&&t.key===`Backspace`)o(),n=n.slice(0,-1);else if(n&&t.key===`Escape`)o(),n=``;else if(n&&t.key===`Enter`){o();let t=e.read(n);if(!t.ok)return i(t.error),!0;n=``,e.set({...r,d:r.face-t.mm})}else return!1;return i(),!0},reset:()=>{t=null,n=``}}}var ph=16,mh={ArrowRight:`x`,ArrowLeft:`y`,ArrowUp:`z`},hh={x:`red`,y:`green`,z:`blue`},gh={x:`wide`,y:`deep`,z:`tall`},_h=e=>new q(e.x,e.z,e.y);function vh(e){let n=null,r=!1,i=``,a={x:60,y:60},o=null,s=null,c=[],l=()=>e.sketchNow.current&&(e.toolNow.current===`mirror`||e.toolNow.current===`scale`)?e.toolNow.current:null,u=()=>e.selected.current.map(t=>e.designs().find(e=>e.id===t)).filter(e=>!!e),d=()=>{for(let t of c)e.scene.remove(t);c=[]},f=t=>{if(d(),!t)return;let n=new Set(e.selected.current);for(let r of e.content.children.filter(e=>n.has(e.userData.designId))){let n=r.clone();n.traverse(e=>{e.raycast=()=>{},e instanceof G&&(e.material=new rn({color:1929144,transparent:!0,opacity:.4,depthWrite:!1,side:2}))}),n.updateMatrix(),n.matrixAutoUpdate=!1,n.matrix.premultiply(t),e.scene.add(n),c.push(n)}},p=e=>{let t=_h(e.n);return new W().set(1-2*t.x*t.x,-2*t.x*t.y,-2*t.x*t.z,2*e.d*t.x,-2*t.y*t.x,1-2*t.y*t.y,-2*t.y*t.z,2*e.d*t.y,-2*t.z*t.x,-2*t.z*t.y,1-2*t.z*t.z,2*e.d*t.z,0,0,0,1)},m=(e,t,n)=>{let r=_h(e.corners[ud(t)]),i=new W().makeRotationY(-e.first.at.angle*Math.PI/180),a=new W().makeScale(n.fx,n.fz,n.fy);return new W().makeTranslation(r.x,r.y,r.z).multiply(i).multiply(a).multiply(i.clone().invert()).multiply(new W().makeTranslation(-r.x,-r.y,-r.z))},h=t=>{if(n){let r=e.spot(t);return r?{n:{x:0,y:0,z:0,[n]:1},d:r[n]}:`Move onto a point`}let r=e.ray(t).intersectObjects(e.content.children,!0).find(e=>e.object.visible&&e.face&&!e.object.userData.floor);if(!r?.face)return`Click a face to mirror across it, or press → ← ↑ and click a point`;let i=r.face.normal.clone().transformDirection(r.object.matrixWorld),a=e=>Math.round(e*1e4)/1e4+0,o={x:a(i.x),y:a(i.z),z:a(i.y)};if(Math.abs(o.z)>.001&&Math.abs(o.z)<.999)return`That face is slanted: pick an upright or level one`;let s=o.x*r.point.x+o.y*r.point.z+o.z*r.point.y;return{n:o,d:Math.round(s*1e4)/1e4}},g=()=>`${r?`Mirrored copy`:`Mirror`} ${n?`across the ${hh[n]} plane`:`across this face`}`,_=()=>`click to do it · Ctrl: ${r?`no copy`:`copy`} · → ← ↑ red, green, blue${n?` · Enter: flip where it stands`:``}`,v=n=>{let i=u();if(!i.length)return;let a=r?t(e.designs(),i.length):null;e.run({name:`design.mirror`,inputs:{roomId:e.roomNow.current,designIds:i.map(e=>e.id),plane:n,...r?{copy:!0}:{}}}),a&&e.pick(a),A()},y=()=>{let t=l()===`scale`?ld(u()):null;return e.hint(t?{marker:null,guides:[],grips:t.corners.map((t,n)=>({...e.toScreen(_h(t)),on:o?.i===n}))}:null),t},b=(t,n)=>{let r=null,i=Ed(ph);return t.corners.forEach((t,a)=>{let o=e.toScreen(_h(t)),s=Math.hypot(o.x-n.x,o.y-n.y);s<=i&&(i=s,r=a)}),r},x=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a},S=(t,r,i)=>{let a=_h(r.corners[ud(i)]),o=_h(r.corners[i]),s=(e,t)=>t>0?Math.max(Zl,Math.round(e*t/Zl)*Zl)/t:1;if(!n){let n=o.clone().sub(a),i=n.length(),c=i>0?x(e.ray(t).ray,a,n.clone().divideScalar(i)):null;if(c===null)return null;let l=cd.reduce((e,t)=>r.size[t]>r.size[e]?t:e,`x`),u=Math.min(100,s(c/i,r.size[l]));return{fx:u,fy:u,fz:u}}let c=_h(r.corners[i^(n===`x`?1:n===`y`?2:4)]),l=o.clone().sub(c),u=l.length(),d=u>0?x(e.ray(t).ray,o,l.clone().divideScalar(u)):null;if(d===null)return null;let f=Math.min(100,s((u+d)/u,r.size[n]));return{fx:n===`x`?f:1,fy:n===`y`?f:1,fz:n===`z`?f:1}},C=(t,r,o,s)=>{f(m(t,r,o)),e.show({mouse:a,text:i?`${i}▏ Enter`:md(o,t.size,e.format),sub:s??(i?md(o,t.size,e.format):`${n?`${gh[n]} only`:`even`} · → wide ← deep ↑ tall · or type 1.5 or 30\"`)})},w=(t,n,r)=>{(Math.abs(r.fx-1)>1e-9||Math.abs(r.fy-1)>1e-9||Math.abs(r.fz-1)>1e-9)&&e.run({name:`design.scale`,inputs:{roomId:e.roomNow.current,designIds:u().map(e=>e.id),fx:r.fx,fy:r.fy,fz:r.fz,anchor:t.corners[ud(n)]}}),A()},T=()=>o?.i??7,E=t=>{if(t.button!==0||l()!==`scale`||o)return!1;let n=ld(u()),r=n?b(n,e.mouse(t)):null;return r!==null&&(o={i:r,clicked:!1,factors:{fx:1,fy:1,fz:1}}),r!==null},D=t=>{if(a=e.mouse(t),!u().length)return e.show({mouse:a,text:`Click a shape to pick it`});if(l()===`mirror`){let n=h(t);return s=typeof n==`string`?null:n,f(s&&p(s)),e.show(typeof n==`string`?{mouse:a,text:n}:{mouse:a,text:g(),sub:_()})}let n=y();if(!n)return;if(!o)return e.show(i?{mouse:a,text:`${i}▏ Enter`}:b(n,a)===null?null:{mouse:a,text:`Drag this corner`});if(i)return;let r=S(t,n,o.i);r&&(o.factors=r,C(n,o.i,r))},O=(t,n)=>{if(t.button!==0)return;let r=Dd(t,n);if(l()===`scale`&&o){!r&&o.clicked&&t.pointerType===`touch`&&D(t);let e=ld(u());if(e&&(r||o.clicked))return w(e,o.i,o.factors);o.clicked=!0,y()}else if(!r){if(!u().length){let n=e.ray(t).intersectObjects(e.content.children,!0).find(e=>e.object.visible&&e.object.userData.designId);n&&e.pick([n.object.userData.designId])}else if(l()===`mirror`){let n=h(t);if(typeof n==`string`)return e.show({mouse:a,text:n});v(n)}}},k=t=>{let s=l(),c=t.target;if(!s||!u().length||t.metaKey||t.altKey||c&&(c.tagName===`INPUT`||c.tagName===`TEXTAREA`||c.isContentEditable))return!1;let d=()=>(t.preventDefault(),t.stopPropagation(),!0);if(t.key===`Control`)return s===`mirror`&&(r=!r,e.show({mouse:a,text:g(),sub:_()}),d());if(t.ctrlKey)return!1;if(mh[t.key])return n=n===mh[t.key]?null:mh[t.key],s===`mirror`?(f(null),e.show({mouse:a,text:n?g():`Click a face to mirror across it`,sub:_()})):e.show({mouse:a,text:n?`${gh[n]} only`:`even`,sub:`drag a corner, or type 1.5 or 30" and Enter`}),d();if(t.key===`Escape`&&(n||i||o))return A(),y(),d();if(s===`mirror`){if(t.key!==`Enter`||!n)return!1;let e=dd(u(),n);return e&&v(e),d()}if(Ld(t)&&/^[a-z0-9_.(]$/i.test(t.key)||/^[0-9.]$/.test(t.key)||i&&t.key.length===1&&/[a-z0-9 .,/"'%+\-*()_]/i.test(t.key)||!i&&t.key===`,`)i+=t.key;else if(i&&t.key===`Backspace`)i=i.slice(0,-1);else if(i&&t.key===`Enter`){let t=ld(u());if(!t)return d();let r=fd(i,t.size,n,e.read);return r.ok?(i=``,w(t,T(),r),d()):(e.show({mouse:a,text:`${i}▏`,sub:r.error}),d())}else return!1;let p=ld(u());if(p){let t=i?fd(i,p.size,n,e.read):null;t?.ok?C(p,T(),t):(f(null),e.show(i?{mouse:a,text:`${i}▏ Enter`,sub:`a factor (1.5) or a size (30")`}:null))}return d()},A=()=>{n=null,r=!1,i=``,o=null,s=null,d(),e.show(null),e.hint(null)};return{active:()=>!!l(),down:E,move:D,up:O,key:k,reset:A,grips:()=>void(l()===`scale`&&y())}}function yh(e=typeof window>`u`?void 0:window){return e?.matchMedia?!e.matchMedia(`(pointer: coarse)`).matches&&(e.innerWidth??0)>700:!1}var bh=(e,t)=>Math.min(t||1,e?2:1.5);function xh(e){let t=new Ge(16777215,9075814,1.2),n=new J(16774890,1.15);n.position.set(3e3,6e3,5e3);let r=new J(15265791,.45);return r.position.set(-4e3,2500,-3e3),e&&(n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=6,n.shadow.bias=-4e-4,n.shadow.normalBias=2),{sky:t,sun:n,fill:r}}function Sh(e,t){if(!e.castShadow||t.isEmpty())return;let n=t.getCenter(new q),r=t.getSize(new q),i=Math.max(r.x,r.y,r.z)*.75+600;e.target.position.copy(n),e.position.copy(n).add(new q(.38,.75,.55).normalize().multiplyScalar(i*3));let a=e.shadow.camera;a.left=-i,a.right=i,a.top=i,a.bottom=-i,a.near=10,a.far=i*6,a.updateProjectionMatrix(),e.target.updateMatrixWorld()}function Ch(e){e.traverse(e=>{if(!(e instanceof G))return;let t=Array.isArray(e.material)?e.material[0]:e.material,n=t instanceof rn&&!t.transparent;e.castShadow=n&&!e.userData.floor,e.receiveShadow=n||!!e.userData.floor})}function wh(e,t){return e===`dark`?{floor:t?2896440:null,gridMajor:5660778,gridMinor:3949644}:{floor:t?15328732:null,gridMajor:13222582,gridMinor:14538700}}var Th=null;function Eh(){if(Th)return Th;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createRadialGradient(128,128,40,128,128,128);return n.addColorStop(0,`#ffffff`),n.addColorStop(.6,`#ffffff`),n.addColorStop(1,`#000000`),t.fillStyle=n,t.fillRect(0,0,256,256),Th=new vt(e),Th}var Dh={light:16250353,dark:1777444},Oh={wallThickness:114.3,counterThickness:38.1,counterOverhang:25.4,openSpace:3657.6};function kh(e,t,n){let r=Math.hypot(n.x,n.z)||1;for(let i of e){let e=(t.x-i.start.x)*i.inward.x+(t.z-i.start.y)*i.inward.y>0,a=(n.x*i.inward.x+n.z*i.inward.y)/r<Ah;i.obj.visible=e&&a}}var Ah=.25,jh={"cabinet-box":15258541,"face-frame":13212771,door:15921386,"drawer-front":15921386,"drawer-box":14864294,filler:13212771,"toe-kick":5982777,hood:15921386,appliance:12172995,wall:16052716,counter:9080724,floor:13352873,"shape-soffit":15131096,"shape-beam":11109466,"shape-pipe":12088115,"shape-other":10470368,design:14469284},Mh=new Set([`cabinet-box`,`face-frame`,`toe-kick`,`filler`,`drawer-box`]),Nh=null;function Ph(){if(Nh)return Nh;let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.fillRect(0,0,128,256),t.strokeStyle=`rgba(122, 90, 50, 0.35)`,t.lineWidth=1.2;for(let e=6;e<128;e+=11){t.beginPath();for(let n=0;n<=256;n+=8)t.lineTo(e+Math.sin(n/23+e)*2.5,n);t.stroke()}return Nh=new vt(e),Nh.wrapS=Nh.wrapT=St,Nh}var Fh=304.8,Ih=609.6;function Lh(e,t,n,r,i){let a=e.getAttribute(`uv`),o=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++){let[t,n]=o[e],r=t>n,s=i!==void 0&&e===4;for(let o=0;o<4;o++){let c=e*4+o,l=a.getX(c)*t,u=a.getY(c)*n;s?a.setXY(c,(i.u+(i.flip?-l:l))/Fh,(i.v+u)/Ih):r?a.setXY(c,u/Fh,l/Ih):a.setXY(c,l/Fh,u/Ih)}}return a.needsUpdate=!0,e}var Rh=`cabinetcad:redraw`,zh=new Map;function Bh(e){let t=zh.get(e.name);if(t)return t;let n=new Mt().load(`./wood/${e.file}`,()=>window.dispatchEvent(new Event(Rh)));return n.colorSpace=qt,n.wrapS=n.wrapT=St,n.anisotropy=8,n.repeat.set(Fh/e.size,Ih/e.size),n.center.set(.5,.5),e.grain===`across`&&(n.rotation=Math.PI/2),zh.set(e.name,n),n}function Vh(e){let t=[];for(let[n,r,i,a]of T(e.map(e=>({x:e.s,y:e.t,z:e.z}))))for(let o of[n,r,i,n,i,a])t.push(e[o].s,e[o].z,e[o].t);let n=new Lt;return n.setAttribute(`position`,new Xt(t,3)),n.computeVertexNormals(),n}function Hh(e,t,n,r){let i=e.s1-e.s0,a=e.z1-e.z0,o=e.t1-e.t0;if(e.corners){let r=new G(Vh(e.corners),t),i=new $t;return i.position.set(e.start.x,0,e.start.y),i.rotation.y=Math.atan2(-e.dir.y,e.dir.x),i.add(r),n&&i.add(new We(new Tt(r.geometry,20),n)),i}let s=new G(Lh(new Dt(i,a,o),i,a,o,r),t),c=new $t;if(c.position.set(e.start.x,0,e.start.y),c.rotation.y=Math.atan2(-e.dir.y,e.dir.x),s.position.set(e.s0+i/2,e.z0+a/2,e.t0+o/2),c.add(s),n){let e=new We(new Tt(s.geometry),n);e.position.copy(s.position),c.add(e)}return c}var Uh={frames:0,moves:0};function Wh(e){let t=(0,Y.useRef)(null),[i,a]=(0,Y.useState)(0),[s,d]=(0,Y.useState)(ke);(0,Y.useEffect)(()=>{let e=()=>d(ke());return window.addEventListener(be,e),()=>window.removeEventListener(be,e)},[]);let[f,p]=(0,Y.useState)(null),m=(0,Y.useRef)(p);m.current=p;let g=(0,Y.useRef)(null);g.current=f?.designId??null;let[_,y]=(0,Y.useState)(null),b=(0,Y.useRef)(null),x=(0,Y.useRef)(()=>{});b.current=_;let[S,w]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{f&&y(null)},[f]);let[T,E]=(0,Y.useState)([]),[D,O]=(0,Y.useState)(null),k=e.job.rooms?.find(t=>t.id===e.roomId)?.designs??[],A=n(k,f?.designId??null,T,D),j=(0,Y.useRef)([]);j.current=A;let M=(0,Y.useRef)(null);M.current=D;let ee=(0,Y.useRef)(E),P=(0,Y.useRef)(O);(0,Y.useEffect)(()=>{D&&(!f||k.find(e=>e.id===f.designId)?.group!==D)&&O(null)},[f?.designId,f===null]);let[te,F]=(0,Y.useState)(rh),[I,ne]=(0,Y.useState)(()=>new Set),ie=e=>ne(t=>{let n=e.every(e=>t.has(e)),r=new Set(t);for(let t of e)n?r.delete(t):r.add(t);return r});(0,Y.useEffect)(()=>F(e=>oh(e,k)),[k.map(e=>e.id).join()]),(0,Y.useEffect)(()=>F(rh),[e.roomId,e.sketch]);let[L,ae]=(0,Y.useState)(null),se=(0,Y.useRef)(null);se.current=L;let R=e=>{se.current=e,ae(e)},z=(0,Y.useRef)(N(B())),[le,ue]=(0,Y.useState)(!1),de=(0,Y.useRef)(!1);de.current=le;let fe=(0,Y.useRef)(()=>{});(0,Y.useEffect)(()=>{e.toolAsk&&e.sketch&&(fe.current(e.toolAsk),e.onToolAsked?.())},[e.toolAsk,e.sketch]);let[pe,ge]=(0,Y.useState)(()=>N(B())),[_e,ye]=(0,Y.useState)(!0),[xe,V]=(0,Y.useState)(!1),we=(t,n)=>{let r=(e.job.rooms?.find(t=>t.id===e.roomId)?.designs??[]).filter(e=>n.includes(e.id));if(!r.length)return;let i=o(e.job,r,t),a=J.current;a&&nh(a.content,null),Zp(i,(a?Np(a,n):void 0)??Mp(i.designs)),a&&nh(a.content,K.current),V(!0)},[Te]=(0,Y.useState)(()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: coarse)`).matches),Ee=h(l),De=(0,Y.useRef)(!1),Oe=(0,Y.useRef)(null),[Ae,je]=(0,Y.useState)(null),[Me,Ne]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{Ne(e=>e&&e!==f?.designId?null:e)},[f?.designId]),ql(t,!!e.sketch);let Pe=(0,Y.useRef)(je);Pe.current=je,(0,Y.useEffect)(()=>{if(!Ae)return;let e=()=>je(null);return window.addEventListener(`pointerdown`,e),()=>window.removeEventListener(`pointerdown`,e)},[Ae]);let H=(0,Y.useRef)(!1);H.current=!!e.sketch;let Ie=(0,Y.useRef)(null),[Le]=(0,Y.useState)(()=>Ou(null)),Re=(0,Y.useRef)(()=>{}),ze=Le.set,He=(0,Y.useRef)(()=>{}),Ue=(0,Y.useRef)(e.job);Ue.current=e.job;let U=(0,Y.useRef)(e.run);U.current=e.run;let Ge=(0,Y.useRef)(e.roomId);Ge.current=e.roomId;let Ke=(0,Y.useRef)(()=>{}),Je=(0,Y.useRef)(()=>{}),Xe=(0,Y.useRef)(()=>{}),Ze=(0,Y.useRef)(()=>{}),[$e,nt]=(0,Y.useState)(null),rt=(0,Y.useRef)(`in`);rt.current=e.inputUnit??`in`;let[it,at]=(0,Y.useState)(!1),[ot,ct]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let e=!0;return Yn().then(()=>e&&at(!0),()=>e&&ct(!0)),()=>{e=!1}},[]);let[ut,dt]=(0,Y.useState)(0),[mt]=(0,Y.useState)(()=>Vm()),K=(0,Y.useRef)(null),[ht,vt]=(0,Y.useState)(!1),xt=(0,Y.useRef)(e=>{K.current=e,vt(!!e),J.current&&nh(J.current.content,e)}),St=(0,Y.useRef)(()=>{}),[Ct,wt]=(0,Y.useState)(null),J=(0,Y.useRef)(null),Dt=(0,Y.useRef)(e.onSelectCabinet);Dt.current=e.onSelectCabinet;let kt=(0,Y.useRef)(e.onOpenCabinet);kt.current=e.onOpenCabinet;let jt=(0,Y.useRef)(null),Mt=(0,Y.useRef)(!!e.hidden);(0,Y.useEffect)(()=>{let e=t.current,n=new Ft({antialias:!0}),i=yh();n.setPixelRatio(bh(i,window.devicePixelRatio)),i&&(n.shadowMap.enabled=!0,n.shadowMap.type=2,n.shadowMap.autoUpdate=!1);let a=()=>{n.setClearColor(getComputedStyle(document.documentElement).getPropertyValue(`--view-back`).trim()||Dh[ke()]),J.current?.invalidate()};a(),window.addEventListener(be,a),n.localClippingEnabled=!0,e.appendChild(n.domElement);let o=new It,{sky:s,sun:l,fill:u}=xh(i);o.add(s,l,l.target,u);let d=new Ye(45,1,50,1e5),f=new Kt(d,n.domElement);f.enableDamping=!0,f.mouseButtons={LEFT:et.ROTATE,MIDDLE:et.PAN,RIGHT:et.PAN},f.zoomToCursor=!0,f.touches={ONE:yt.ROTATE,TWO:yt.DOLLY_PAN};let p=new $t;o.add(p);let h=Zf(()=>performance.now()),_=!1,S=Yf(()=>{let e=f.update();return J.current&&kh(J.current.faces,{x:d.position.x,z:d.position.z},{x:f.target.x-d.position.x,z:f.target.z-d.position.z}),n.shadowMap.enabled&&h.take()&&(n.shadowMap.needsUpdate=!0),n.render(o,d),Uh.frames++,e},e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e)),T=Vu(),E=new Qe({color:1929144,transparent:!0,opacity:.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),D=null,O=null,k=(e,t)=>{if(e!==D){if(O&&o.remove(O),O=null,D=e,e){O=new $t,O.userData.noCut=!0;for(let t of p.children)t.userData.designId===e&&(t.updateMatrixWorld(!0),t.traverse(e=>{if(!(e instanceof G)||!e.visible)return;let t=new G(e.geometry,E);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld),t.raycast=()=>{},O.add(t)}));o.add(O)}S.invalidate()}let n=e?ye().find(t=>t.id===e):null,r=t??T.place(),i=Hu.get();if(!n)return void(i&&Hu.set(null));i&&i.name===n.name&&i.index===r.index&&i.count===r.count||Hu.set({name:n.name,index:r.index,count:r.count})},A=e=>Bu(L(e).intersectObjects(p.children,!0).filter(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.object.userData.designId&&e.face)),N=new G(new lt(2400,2400),new Qe({color:1929144,transparent:!0,opacity:.08,side:2,depthWrite:!1}));N.visible=!1,N.raycast=()=>{},N.userData.noCut=!0,o.add(N);let te=e=>{e?(N.visible=!0,N.rotation.set(0,e.axis===`x`?Math.PI/2:0,0),e.axis===`y`?N.position.set(e.across,1200,e.at):N.position.set(e.at,1200,e.across),S.invalidate()):N.visible&&(N.visible=!1,S.invalidate())};Re.current=te,J.current={renderer:n,scene:o,camera:d,controls:f,content:p,framed:null,faces:[],sun:l,invalidate:S.invalidate,shadowsChanged:h.changed,clearHover:()=>k(null)},f.addEventListener(`start`,()=>_=!0),f.addEventListener(`end`,()=>_=!1),f.addEventListener(`change`,S.invalidate),window.addEventListener(Rh,S.invalidate);let F=()=>{let t=e.clientWidth||400,r=e.clientHeight||300;n.setSize(t,r,!1),n.domElement.style.width=`100%`,n.domElement.style.height=`100%`,d.aspect=t/r,d.updateProjectionMatrix(),S.invalidate()},I=new ResizeObserver(F);I.observe(e),F();let ne=xf({renderer:n,camera:d,content:p,jobNow:Ue,roomNow:Ge,sketchNow:H,unitNow:rt,setHint:ze}),{cabinetAt:ie,rayAt:L,pointOn:ae,toWorld:ce,toScreen:le,featuresOf:B,inRoom:ue,snapSpot:pe,targetAt:me,readLen:he,fmt:ge}=ne,_e=null,ve=null,ye=()=>Ue.current.rooms?.find(e=>e.id===Ge.current)?.designs??[],xe=e=>{let t=n.domElement.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},V=(e,t,n)=>{let r=new Ht;for(let t of p.children)t.userData.designId===e&&r.expandByObject(t);return!r.isEmpty()&&[r.min.x,r.max.x].every(e=>[r.min.y,r.max.y].every(i=>[r.min.z,r.max.z].every(r=>{let a=le(new q(e,i,r));return a.x>=Math.min(t.x,n.x)&&a.x<=Math.max(t.x,n.x)&&a.y>=Math.min(t.y,n.y)&&a.y<=Math.max(t.y,n.y)})))},Ce=null,we=e=>{e.preventDefault();let t=Ce&&Math.hypot(e.clientX-Ce.x,e.clientY-Ce.y)>4;if(Ce=null,t||!U.current)return;Cd.on&&(Ee.take(),dt(),Nt()&&At());let n=L(e).intersectObjects(p.children,!0).find(e=>e.object.visible&&e.object.userData.designId);if(!n)return;let r=n.object.userData.designId;m.current({designId:r,face:n.face?cf(n):null}),Pe.current({designId:r,x:e.clientX,y:e.clientY})},Ee=Rd(),Ae=t=>{let n=Oe.current;if(!n)return;if(!t)return void(n.hidden=!0);let r=e.getBoundingClientRect();n.style.left=`${t.clientX-r.left}px`,n.style.top=`${t.clientY-r.top}px`,n.hidden=!1},je=lm(),Me=um(),Ne=e=>{if(!U.current)return!1;let t=L(e).intersectObjects(p.children,!0).find(e=>e.object.visible&&e.object.userData.designId);if(!t)return!1;dt(),Nt()&&At(),Xe.current();let n=t.object.userData.designId;return m.current({designId:n,face:t.face?cf(t):null}),Pe.current({designId:n,x:e.clientX,y:e.clientY}),!0},Fe=Ve(),Ie=e=>{if(wd(e),e.pointerType===`touch`&&je.down(e.pointerId,e.clientX,e.clientY),e.pointerType===`touch`&&Fe.down(e.pointerId)===`pinch`)Ee.cancel(),_e=null,dt(),se.current&&!se.current.b&&R(null),Ae(null),Nt()&&At(),Rt.active()&&(Rt.reset(),Rt.grips());else{if(e.pointerType===`touch`&&e.isPrimary&&(Ee.down(e,()=>(Ae(null),Ne({clientX:e.clientX,clientY:e.clientY}))),Ae(e)),e.button===2&&(Ce={x:e.clientX,y:e.clientY}),_e={x:e.clientX,y:e.clientY},e.button===0&&e.pointerType!==`touch`&&H.current&&z.current===`select`){let t=me(L(e));t!==`blocked`&&t!==`curved`&&t.kind===`floor`&&(ve=xe(e),f.enabled=!1)}e.button===0&&bt()&&!Nt()&&Ct(e),Lt()&&(K.current&&Ee.cancel(),Pt.down(e)),Rt.active()&&Rt.down(e)&&Ee.cancel(),pt(e),it(e)}},Le=()=>H.current&&z.current===`tape`,Be=ep({spot:pe,mouse:e=>{let t=n.domElement.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},show:(e,t)=>{if(nt(t),!e)return void(t||ze(null));let n=le(new q(e.a.x,e.a.z,e.a.y)),r=le(new q(e.b.x,e.b.z,e.b.y));ze({marker:null,guides:[],carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:`#1d6fb8`}})},read:e=>he(e),format:e=>ge(e),run:e=>U.current?.(e),roomId:()=>Ge.current}),We=xm({spot:pe,ray:e=>{let t=L(e).ray;return{origin:ue(t.origin),dir:ue(t.direction),look:ue(d.getWorldDirection(new q))}},mouse:e=>{let t=n.domElement.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},show:(e,t)=>{nt(t),w(e),t||ze(null)},format:e=>ge(e),run:e=>U.current?.(e),roomId:()=>Ge.current}),qe=()=>H.current&&z.current===`dim`,W=Nm({spot:e=>{let t=L(e),r=me(t);if(r===`curved`||r===`blocked`||r.kind!==`face`)return null;let i=ae(t,r),a=B(r),o=i?ce(r,i):null;if(!i||!o||!a)return null;let s=n.domElement.getBoundingClientRect(),c=2*d.position.distanceTo(o)*Math.tan(d.fov/2*Math.PI/180)/Math.max(1,s.height);return{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,loop:Dm(a.segments),mouseAt:i,near:Ed(14)*c}},mouse:e=>{let t=n.domElement.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},designs:()=>Ue.current.rooms?.find(e=>e.id===Ge.current)?.designs??[],show:(e,t)=>{if(nt(t),!e)return void ze(null);let n=Ue.current.rooms?.find(e=>e.id===Ge.current)?.designs?.find(t=>t.id===e.designId),r=Vn(e.pts,e.closed).map(t=>{let r=Sr(e.axis,e.at,t),i=n?qn(n,r):r;return le(new q(i.x,i.z,i.y))});ze({marker:null,guides:[],path:{pts:r,rubber:null,closed:e.closed}})},read:e=>he(e),run:e=>U.current?.(e),roomId:()=>Ge.current,giveBack:(e,t)=>{fe.current(e.shape===`circle`?`circle`:e.shape===`line`?`line`:`rect`),R({...e,typing:t})}});x.current=e=>W.start(e);let $e=()=>H.current&&z.current===`follow`;Je.current=()=>(Be.reset(),We.reset(),W.reset());let{drawing:tt,drawDown:it,drawMove:at,drawUp:ot,drawKey:ct,lineHint:ut,cancelPress:dt,selectDown:pt}=Kf(ne,{renderer:n,camera:d,content:p,toolNow:z,sketchNow:H,draftNow:se,finishNow:He,pickTool:fe,pickRef:m,putDraft:R,setHint:ze,setCarryInfo:nt,coarse:Te,holdView:e=>void(f.enabled=!e),showPlane:te}),{edging:mt,edgeMove:ht,edgeClick:gt,edgeKey:vt}=Sf(ne,{renderer:n,camera:d,sketchNow:H,toolNow:z,runNow:U,roomNow:Ge,pickRef:m,setHint:ze,setCarryInfo:nt}),{moving:bt,startCarry:Ct,carryMove:wt,carryKey:Tt,release:Ot,endCarry:At,current:Nt}=jf(ne,{chosenUnder:()=>D,renderer:n,scene:o,content:p,jobNow:Ue,roomNow:Ge,sketchNow:H,toolNow:z,runNow:U,selectedNow:j,insideNow:M,setPickMany:ee,pickRef:m,dropCarry:Ke,designsNow:ye,setHint:ze,setCarryInfo:nt}),Pt=fh({ray:e=>L(e),mouse:xe,content:p,get:()=>K.current,set:e=>xt.current(e),show:e=>nt(e),read:e=>he(e),format:e=>ge(e),step:Zl}),Lt=()=>H.current&&z.current===`section`;St.current=Pt.reset;let Rt=vh({ray:e=>L(e),mouse:xe,toScreen:le,spot:e=>pe(e)?.at??null,scene:o,content:p,toolNow:z,sketchNow:H,roomNow:Ge,designs:ye,selected:j,pick:e=>{j.current=e,ee.current(e.length>1?e:[]),m.current(e.length?{designId:e[0],face:null}:null)},run:e=>U.current?.(e),read:e=>he(e),format:e=>ge(e),hint:ze,show:e=>nt(e)});Xe.current=Rt.reset,Ze.current=Rt.grips;let zt=e=>{wd(e),e.pointerType===`touch`&&Fe.pinching()||Ee.move(e),e.pointerType===`touch`&&(je.move(e.pointerId,e.clientX,e.clientY),Ee.pending()||Ae(null)),S.invalidate(),e.buttons&&!_&&h.dragged(),Xt.push(e)},Bt=e=>{if(Uh.moves++,!(e.pointerType===`touch`&&Fe.pinching())){if(H.current&&e.pointerType===`mouse`&&!e.buttons&&!se.current&&!Nt()&&zu.has(z.current)){let t=A(e);T.over(e.clientX,e.clientY,t.map(e=>e.id)),k(T.chosen())}else D&&(e.buttons===0||!zu.has(z.current))&&k(null);if(ve){let t=xe(e);ze({marker:null,guides:[],path:{pts:[ve,{x:t.x,y:ve.y},t,{x:ve.x,y:t.y}],rubber:null,closed:!0}})}else{if(Lt())return Pt.move(e);if(Rt.active())return Rt.move(e);if(Le())return Be.move(e);if(qe())return We.move(e);if($e())return W.move(e);if(mt()&&ht(e),Wt(xe(e)),bt())return wt(e);tt()&&at(e)}}},Vt=e=>{e.pointerType===`mouse`&&k(null),e.pointerType!==`touch`&&ze(null)},{freeKey:Ut,mouseAt:Wt}=Jf({camera:d,controls:f,content:p,sketchNow:H,toolNow:z,draftNow:se,runNow:U,unitNow:rt,pickTool:fe,carried:Nt,setCarryInfo:nt}),Gt=!1;n.domElement.addEventListener(`pointerenter`,()=>Gt=!0),n.domElement.addEventListener(`pointerleave`,()=>Gt=!1);let qt=e=>{if(e.key===`Tab`&&Gt&&H.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&zu.has(z.current)&&!se.current&&T.place().count>1){e.preventDefault(),e.stopPropagation();let t=T.chosen();T.next(),k(T.chosen()),z.current===`select`&&t&&g.current===t&&m.current({designId:T.chosen(),face:null});return}if(e.key===`Tab`&&Gt&&H.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&Pu.has(z.current)&&!se.current){e.preventDefault(),e.stopPropagation(),ju.set(Nu(ju.get())),ju.get()===`flat`&&Re.current(null);return}if(Le()&&Be.key(e)||Lt()&&Pt.key(e)||Rt.key(e)||qe()&&We.key(e)||$e()&&W.key(e))return;if(H.current&&b.current&&(e.key===`Delete`||e.key===`Backspace`&&Gh)){e.preventDefault(),e.stopPropagation(),U.current?.({name:`dim.remove`,inputs:{roomId:Ge.current,dimId:b.current}}),y(null);return}if(vt(e)||Tt(e)||Ut(e))return;let t=se.current;if(H.current&&!t&&(e.key===`Delete`||e.key===`Backspace`&&Gh)&&g.current){let t=e.target;if(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable){e.preventDefault(),e.stopPropagation();let t=j.current;U.current?.(t.length>1?{name:`design.removeMany`,inputs:{roomId:Ge.current,designIds:t}}:{name:`design.remove`,inputs:{roomId:Ge.current,designId:g.current}}),m.current(null);return}}if(e.key===`Escape`&&t)return R(null);if(e.key===`Escape`&&!t&&H.current&&z.current===`select`&&g.current)return ee.current([]),M.current?P.current(null):m.current(null);ct(e)},Jt=e=>{wd(e);let t=e.pointerType===`touch`&&Ee.up();if(Ae(null),e.pointerType===`touch`){let t=je.up(e.pointerId);t&&De.current&&window.dispatchEvent(new KeyboardEvent(`keydown`,{key:t===`undo`?`z`:`y`,ctrlKey:!0}))}if(e.pointerType===`touch`&&Fe.up(e.pointerId)){Lt()&&Pt.up(e,null);return}if(t)return;let r=!!_e&&!Dd(e,_e);if(ve){let t=ve,n=xe(e);if(ve=null,f.enabled=!0,ze(null),Math.hypot(n.x-t.x,n.y-t.y)>4){let r=v(ye(),e=>V(e,t,n)),i=e.shiftKey?[...new Set([...j.current,...r])]:r;ee.current(i),m.current(i.length?{designId:i[0],face:null}:null);return}}if(Lt())return Pt.up(e,_e);if(Rt.active())return Rt.up(e,_e);if($e()){e.button===0&&r&&W.click(e);return}if(qe()){e.button===0&&r&&We.click(e);return}if(Le()){e.button===0&&r&&Be.click(e);return}if(mt()){e.button===0&&r&&gt(e);return}if(bt())return Ot(e,_e);if(tt()&&ot(e,_e)||!r)return;if(e.pointerType===`touch`&&De.current&&z.current===`select`&&Me.tap(e.clientX,e.clientY)){let t=L(e),n=t.intersectObjects(p.children,!0).find(e=>e.object.visible&&e.object.parent?.visible!==!1)?.point??t.ray.intersectPlane(new st(new q(0,1,0),0),new q);n&&(dm(d.position,f.target,n),f.update(),S.invalidate())}if(H.current&&z.current===`delete`){let t=L(e).intersectObjects(p.children,!0).find(e=>e.object.visible&&e.object.userData.designId);if(t){let e=c(ye(),t.object.userData.designId,M.current);U.current?.(e.length>1?{name:`design.removeMany`,inputs:{roomId:Ge.current,designIds:e}}:{name:`design.remove`,inputs:{roomId:Ge.current,designId:e[0]}}),m.current(null)}return}let i=n.domElement.getBoundingClientRect(),a=new ft;a.setFromCamera(new Et((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),d);let o=a.intersectObjects(p.children,!0).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&(e.object.userData.designId||e.object.userData.cabinetId));if(o?.object.userData.designId&&o.face){let t=o.object.userData.designId,n=o;if(H.current&&!e.shiftKey&&e.pointerType===`mouse`){let r=A(e),i=T.click(e.clientX,e.clientY,r.map(e=>e.id),g.current),a=r.find(e=>e.id===i);a&&(t=a.id,n=a.hit),k(t)}if(H.current&&(e.shiftKey||Cd.on&&de.current)){let e=C(ye(),j.current,t,M.current);ee.current(e.many),m.current(e.primary?{designId:e.primary,face:null}:null);return}ee.current([]),m.current({designId:t,face:cf(n)});return}if(H.current&&z.current===`select`&&!o)return m.current(null);let s=ie(e);s&&Dt.current(s)},Yt=e=>{if(H.current&&z.current===`select`){let t=L(e).intersectObjects(p.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&e.face),n=t?.object.userData.designId,r=ye().find(e=>e.id===n)?.group;if(t&&n&&r){P.current(r),ee.current([]),m.current({designId:n,face:cf(t)});return}}let t=ie(e);t&&kt.current?.(t)},Xt=Xf(Bt,e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e));n.domElement.addEventListener(`pointerdown`,e=>(Xt.flush(),Ie(e),S.invalidate())),n.domElement.addEventListener(`pointerup`,e=>(Xt.flush(),Jt(e),h.changed(),S.invalidate())),n.domElement.addEventListener(`wheel`,S.invalidate,{passive:!0}),n.domElement.addEventListener(`pointercancel`,e=>{Ee.cancel(),Ae(null),e.pointerType===`touch`&&je.cancel(e.pointerId),dt(),e.pointerType===`touch`&&Fe.up(e.pointerId)});let Zt=r(n.domElement);n.domElement.addEventListener(`pointermove`,zt),n.domElement.addEventListener(`pointerleave`,Vt),window.addEventListener(`keydown`,qt,!0),window.addEventListener(`keydown`,S.invalidate),n.domElement.addEventListener(`dblclick`,Yt),n.domElement.addEventListener(`contextmenu`,we),f.addEventListener(`change`,()=>{Ze.current();let e=se.current;e?.shape===`line`&&H.current&&ut(e)}),S.invalidate();let Qt=en(`3D view`,n,e,{stop:()=>S.stop(),redraw:()=>S.invalidate()});jt.current=Qt,Qt.setHidden(Mt.current);let tn=()=>{n.render(o,d);let e=n.domElement,t=document.createElement(`canvas`);t.width=re.width,t.height=re.height;let r=t.getContext(`2d`);if(!r||!e.width||!e.height)return null;let i=oe(e.width,e.height);return r.drawImage(e,i.sx,i.sy,i.sw,i.sh,0,0,t.width,t.height),t.toDataURL(`image/jpeg`,.72)};return Se.take=tn,()=>{Se.take===tn&&(Se.take=null),S.stop(),Xt.cancel(),window.removeEventListener(`keydown`,S.invalidate),window.removeEventListener(Rh,S.invalidate),Qt.release(),jt.current=null,window.removeEventListener(be,a),window.removeEventListener(`keydown`,qt,!0),I.disconnect(),f.dispose(),Zt(),_t(o),n.dispose(),n.forceContextLoss(),e.removeChild(n.domElement),J.current=null}},[]),(0,Y.useEffect)(()=>J.current?.invalidate()),(0,Y.useEffect)(()=>{Mt.current=!!e.hidden,jt.current?.setHidden(!!e.hidden)},[e.hidden]),(0,Y.useEffect)(()=>{let t=J.current;if(!t)return;t.clearHover();for(let e of[...t.content.children])t.content.remove(e),e.traverse(e=>{(e instanceof G||e instanceof We)&&e.geometry.dispose()});let n=e.job.rooms?.find(t=>t.id===e.roomId),r=[...ve(e.job,e.roomId,e.parts,Oh,e.notchOf),...n?Ar(n,Oh):[]];t.faces=[];let i=new Map,a=(e,t)=>i.get(e)??(i.set(e,t()),i.get(e)),o=e.look??`Textured`,c=new tt(o===`Sketch`?{color:Er,transparent:!0,opacity:.85}:o===`Wire`?{color:2832962}:o===`Monochrome`?{color:3815994,transparent:!0,opacity:.7}:{color:5916208,transparent:!0,opacity:.7}),l=new tt({color:1929144}),u=o===`Wire`||o===`Monochrome`||o===`Sketch`?c:new tt({color:3878175,transparent:!0,opacity:.9}),d=e=>{if(o===`Wire`)return new Qe({transparent:!0,opacity:0,depthWrite:!1,side:2});let t=o===`Sketch`?Tr:o===`Monochrome`?15921646:jh[e]??14540253;return new rn({color:t,roughness:.85,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,...o===`Textured`&&Mh.has(e)?{map:Ph()}:{}})},p=new Map(e.parts.map(e=>[e.id,e])),m=he(ce(e.job,e.parts)),h=o===`Textured`||o===`Colored`,g=new Set,_=new Map((n?.designs??[]).filter(e=>e.component).map(e=>[e.id,e.component])),v=f?_.get(f.designId):void 0,y=new Set(r.flatMap(t=>t.kind===`design`&&t.designId&&!(e.sketch&&te.ids.has(t.designId))?[t.designId]:[])),b=(n?.designs??[]).filter(e=>y.has(e.id)).map(e=>e.steps),x=it?Sn(b,30):[],S=new Set(x);for(let i of r){if(e.sketch&&!sh(te,i)||e.sketch&&!_e&&i.kind!==`design`)continue;let r=i.kind===`part`&&i.partId&&h?p.get(i.partId):void 0,s=r?e.finishOf?.(r)??null:null,f=s?s.kind===`paint`?`paint:${s.hex}`:`wood:${s.wood.name}`:i.kind===`part`?i.group??`part`:i.kind===`shape`?`shape-${i.group??`other`}`:i.kind,y=i.kind===`glass`?a(`glass`,()=>new rn({color:12574964,transparent:!0,opacity:o===`Wire`?.15:.35})):s?.kind===`paint`?a(f,()=>new rn({color:new bt(s.hex),roughness:.55,side:2})):s?.kind===`wood`?a(f,()=>new rn({color:new bt(s.wood.clearCoat),map:Bh(s.wood),roughness:.5,side:2})):a(f,()=>d(f)),b=i.kind===`design`&&o!==`Wire`?!0:o===`Colored`?i.cabinetId!==void 0&&i.cabinetId===e.selectedCabinet:o===`Wire`?i.kind!==`glass`:i.kind===`part`||i.kind===`counter`||i.kind===`shape`||i.kind===`design`,x=(i.cabinetId!==void 0&&i.cabinetId===e.selectedCabinet||i.designId!==void 0&&A.includes(i.designId))&&i.kind!==`glass`&&o!==`Wire`,C=!x&&v!==void 0&&i.designId!==void 0&&_.get(i.designId)===v&&o!==`Wire`,w=x&&y instanceof rn?a(`${f}|picked`,()=>{let e=y.clone();return e.emissive=new bt(1929144),e.emissiveIntensity=.28,e}):C&&y instanceof rn?a(`${f}|linked`,()=>{let e=y.clone();return e.emissive=new bt(1929144),e.emissiveIntensity=.12,e}):y,T=i.kind===`design`&&S.has(n?.designs?.find(e=>e.id===i.designId)?.steps);if(i.kind===`design`&&it&&i.designId&&!T){if(g.has(i.designId))continue;g.add(i.designId);let r=n?.designs?.find(e=>e.id===i.designId),a=r?tr(r.steps):null;if(a){let n=-Xn(r.steps)+(r.at.z??0),s=Pl(a,i,n,w,b?u:null);sp(s,a,r.steps,o),vp(s,a,r,o,e.materials,Bh);let c=o===`Wire`?null:Ll(r,e.materials),l=s.children.find(e=>e instanceof G);if(c&&l){let e=Array.isArray(l.material)?l.material[0]:l.material;for(let t of zl(c,a,e,Rl(e),u))t.position.y+=n,s.add(t);Vl(s)}I.has(i.designId)&&Wl(s),s.traverse(e=>Object.assign(e.userData,{designId:i.designId,lift:n})),t.content.add(s);continue}}let E=Hh(i,w,b?i.cabinetId===e.selectedCabinet?l:c:null,i.kind===`part`&&i.partId?m.get(i.partId):void 0);i.cabinetId&&E.traverse(e=>e.userData.cabinetId=i.cabinetId),i.designId&&E.traverse(e=>Object.assign(e.userData,{designId:i.designId,block:i.block,lift:i.z0-i.block.z0})),i.inward&&(i.kind===`wall`||i.kind===`glass`)&&t.faces.push({obj:E,start:i.start,inward:i.inward}),t.content.add(E)}let C=f&&n?.designs?.find(e=>e.id===f.designId),w=f?.face&&r.find(e=>e.designId===f.designId);if(C&&f?.face&&w&&A.length===1&&!(e.sketch&&te.ids.has(C.id))){let e=f.face,n=w.z0-w.block.z0,r=1.5*e.side;for(let i of rf(e.rect,Array.isArray(e.holes)?e.holes:[])){let a=Hh(e.axis===`x`?{...w,s0:e.at+Math.min(0,r),s1:e.at+Math.max(0,r),t0:i.u0,t1:i.u1,z0:i.v0+n,z1:i.v1+n}:e.axis===`y`?{...w,s0:i.u0,s1:i.u1,t0:e.at+Math.min(0,r),t1:e.at+Math.max(0,r),z0:i.v0+n,z1:i.v1+n}:{...w,s0:i.u0,s1:i.u1,t0:i.v0,t1:i.v1,z0:e.at+n+Math.min(0,r),z1:e.at+n+Math.max(0,r)},new Qe({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}),null);a.traverse(e=>e.raycast=()=>{}),a.userData.noCut=!0,t.content.add(a)}}let T=new Ht().setFromObject(t.content),E=new Ht(new q(-300,0,-300),new q(2400,900,2400)),D=T.isEmpty()?E:e.sketch?T.union(E):T;if(e.sketch){let e=D.getSize(new q),n=Math.ceil(Math.max(e.x,e.z,2400)/304.8+4)*304.8*2,r=wh(s,!0),i=new gt(n,Math.round(n/304.8),r.gridMajor,r.gridMinor);i.position.set(0,.5,0);let a=new $t,o=(e,t)=>{let n=new Lt().setFromPoints([new q(0,0,0),e]);a.add(new qe(n,new tt({color:t})))};o(new q(n/2,1,0),14233637),o(new q(0,1,n/2),3055166),o(new q(0,2400,0),1920984);for(let e of[i,a])e.userData.noCut=!0,e.traverse(e=>e.raycast=()=>{}),t.content.add(e)}{let n=D.getSize(new q),i=D.getCenter(new q),c=wh(s,!!e.sketch).floor??jh.floor,l=Eh(),u=new G(new lt(n.x+4e3,n.z+4e3),a(`ground`,()=>new rn({color:o===`Sketch`?Tr:o===`Wire`?s===`dark`?2304046:16250353:o===`Monochrome`?15131871:c,roughness:1,...l?{alphaMap:l,transparent:!0}:{}})));if(u.rotation.x=-Math.PI/2,u.position.set(i.x,-1,i.z),u.userData.floor=!0,t.content.add(u),o===`Sketch`?Or(t.content):Ch(t.content),t.shadowsChanged(),t.scene.background=o===`Sketch`?new bt(Tr):null,Sh(t.sun,T.isEmpty()?E:T),t.framed!==e.roomId){t.framed=e.roomId;let n=r.filter(e=>e.kind===`wall`),i=0,a=0;for(let e of n)i+=-e.dir.y*(e.s1-e.s0),a+=e.dir.x*(e.s1-e.s0);Math.hypot(i,a)<1e-6&&(i=.5,a=.87);let o=Math.hypot(i,a)||1,s=Dl(t.content,!!e.sketch),c=.42,l=new q(i/o*Math.cos(c),Math.sin(c),a/o*Math.cos(c)),u=kl(t.camera,s?.box??D,l,s?.what===`shapes`?{minRadius:250}:{minRadius:600,minTargetHeight:700,alwaysFill:!0});t.camera.position.copy(u.position),t.controls.target.copy(u.target),t.controls.update()}}if(nh(t.content,K.current),x.length)return Hm(x,()=>dt(e=>e+1),{store:mt});if(mt&&it){let e=window.setTimeout(()=>void zm(mt,b),1500);return()=>window.clearTimeout(e)}},[e.job,e.roomId,e.parts,e.selectedCabinet,e.look,e.finishOf,f,T,D,i,it,e.sketch,_e,ut,te,s,I]),(0,Y.useEffect)(()=>{let t=J.current;if(!t)return;if(Ie.current&&=(t.scene.remove(Ie.current),Ie.current.traverse(e=>{(e instanceof G||e instanceof We)&&e.geometry.dispose()}),null),!L)return void Re.current(null);if(L.shape===`line`&&!L.b)return;let n=Ql(L),r=new Ot;if(L.shape===`circle`)r.absarc((n.u0+n.u1)/2,(n.v0+n.v1)/2,Math.max(3,(n.u1-n.u0)/2),0,Math.PI*2,!1);else if(L.shape===`line`){let e=Gf(L);if(e.length<3)return;r.moveTo(e[0].u,e[0].v);for(let t of e.slice(1))r.lineTo(t.u,t.v);r.closePath()}else{let e=Math.max(n.u1,n.u0+6),t=Math.max(n.v1,n.v0+6);r.moveTo(n.u0,n.v0),r.lineTo(e,n.v0),r.lineTo(e,t),r.lineTo(n.u0,t),r.closePath()}let i=L.depth??0,a=new pt(r,{depth:Math.max(2,Math.abs(i)),bevelEnabled:!1,curveSegments:48}),o=(e,t,n)=>new q(e,n,t),s=new $t,c=new q(1,0,0),l=new q(0,0,1),u=new q(0,1,0),d=new q(0,.5,0);if(L.target.kind===`floor`&&L.target.stand){let e=L.target.stand;c=e.axis===`y`?new q(1,0,0):new q(0,0,1),l=new q(0,1,0),u=e.axis===`y`?new q(0,0,1):new q(1,0,0),d=(e.axis===`y`?new q(0,0,e.at):new q(e.at,0,0)).add(u.clone().multiplyScalar(i===0?.5:0))}if(L.target.kind===`face`){let t=L.target,n=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===t.designId);if(!n)return;let r=-Xn(n.steps)+(n.at.z??0),a=t.face;c=a.axis===`x`?o(0,1,0):o(1,0,0),l=a.axis===`z`?o(0,1,0):o(0,0,1),u=(a.axis===`x`?o(1,0,0):a.axis===`y`?o(0,1,0):o(0,0,1)).multiplyScalar(a.side*(i<0?-1:1));let f=Sr(a.axis,a.at,{u:0,v:0});d=o(f.x,f.y,f.z+r).add(u.clone().multiplyScalar(i===0?.5:0)),s.position.set(n.at.x,0,n.at.y),s.rotation.y=-(n.at.angle*Math.PI)/180}a.applyMatrix4(new W().makeBasis(c,l,u).setPosition(d));let f=i<0,p=new G(a,new Qe({color:1929144,transparent:!0,opacity:i?.35:.5,depthWrite:!1,depthTest:!f,side:2})),m=new We(new Tt(a,20),new tt({color:736619,depthTest:!f}));p.raycast=()=>{},m.raycast=()=>{},s.add(p,m),t.scene.add(s),Ie.current=s},[L,e.job,e.roomId]);let Nt=e.job.rooms?.find(t=>t.id===e.roomId)?.guides;(0,Y.useEffect)(()=>{let t=J.current;if(!t||!e.sketch||!Nt?.length)return;let n=Nt.flatMap(e=>[new q(e.a.x,e.a.z,e.a.y),new q(e.b.x,e.b.z,e.b.y)]),r=new We(new Lt().setFromPoints(n),new At({color:7032736,dashSize:30,gapSize:20,depthTest:!1}));return r.computeLineDistances(),r.renderOrder=5,r.raycast=()=>{},t.scene.add(r),()=>{t.scene.remove(r),r.geometry.dispose(),r.material.dispose()}},[Nt,e.sketch]),He.current=(t,n,r)=>{let i=n,a=e.inputUnit??`in`;if(t.shape===`line`){let n=t.pts??[],o=dr(n,i);if(o)return R({...t,typing:``,error:o});if(t.target.kind===`floor`)return i<=0?R({...t,typing:``,error:t.target.stand?`It needs a thickness.`:`A shape needs a height.`}):(R(null),zt(n,i,t.target.stand));let s=t.target;if(t.apart&&i>0){let t=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===s.designId),r=t&&Du(t,-Xn(t.steps)+(t.at.z??0),s.face,n,i);if(r){R(null),ze(null),e.run?.({name:`design.add`,inputs:{roomId:e.roomId,...r}});return}}return e.run?.({name:`design.push`,inputs:{roomId:e.roomId,designId:s.designId,axis:s.face.axis,side:s.face.side,at:s.face.at,poly:n,by:i,...r?{exprs:{by:r,unit:a}}:{}}}),R(null),ze(null),p({designId:s.designId,face:null})}let o=Ql(t);if(o.u1-o.u0<1||o.v1-o.v0<1)return R({...t,typing:``,error:`The rectangle has no size yet.`});let s=t.shape===`circle`;if(t.target.kind===`floor`&&t.target.stand&&!s)return i<=0?R({...t,typing:``,error:`It needs a thickness.`}):(R(null),zt([{u:o.u0,v:o.v0},{u:o.u1,v:o.v0},{u:o.u1,v:o.v1},{u:o.u0,v:o.v1}],i,t.target.stand));if(t.target.kind===`floor`){if(i<=0)return R({...t,typing:``,error:s?`A cylinder needs a height.`:`A box needs a height.`});R(null);let e={...t.foot?.width?{width:t.foot.width}:{},...t.foot?.height?{depth:t.foot.height}:{},...r?{height:r}:{}};return Bt(o.u0,o.v0,o.u1-o.u0,o.v1-o.v0,i,s,Object.keys(e).length?{...e,unit:a}:void 0)}let c=t.target,l=Cu(t,i,!!t.apart);if(l.kind===`piece`){i=l.by;let n=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===c.designId);if(!n)return R(null);let u=Sd(n,c.face,o,i);if(typeof u==`string`)return R({...t,typing:``,error:u});R(null);let d=bd(c.face.axis),f={...t.foot?.width?{[d.u]:t.foot.width}:{},...t.foot?.height?{[d.v]:t.foot.height}:{},...r?{[d.out]:r}:{}};return Bt(u.x,u.y,u.width,u.depth,u.height,s,Object.keys(f).length?{...f,unit:a}:void 0,{z:u.z,angle:u.angle})}let u=t.piece?Eu(o,c.face.rect):o,d=t.whole&&Array.isArray(c.face.holes)&&c.face.holes.length?{holes:[...c.face.holes]}:{};if(!u)return R({...t,typing:``,error:`Draw it on the face to cut into it.`});e.run?.({name:`design.push`,inputs:{roomId:e.roomId,designId:c.designId,axis:c.face.axis,side:c.face.side,at:c.face.at,rect:u,by:i,...d,...s?{round:!0}:{},...r?{exprs:{by:r,unit:a}}:{},...Pt(t,c,o,s,a)}}),R(null),p({designId:c.designId,face:null})};let Pt=(t,n,r,i,a)=>{let o=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===n.designId)?.steps[0],s=$n(o,n.face.axis,r,i,{place:t.place,...i?{}:{width:t.foot?.width,height:t.foot?.height}},a);return s?{place:s}:{}};(0,Y.useEffect)(()=>{if(!L)return ze(e=>e?.path?null:e);L.b&&L.shape!==`line`&&ze(null)},[L]),(0,Y.useEffect)(()=>{if(e.sketch){let e=J.current?.controls;e&&(e.mouseButtons=Jh(z.current)),e&&(e.touches=kd(z.current));return}z.current=`box`,ae(null),xt.current(null);let t=J.current?.controls;t&&(t.mouseButtons={LEFT:et.ROTATE,MIDDLE:et.PAN,RIGHT:et.PAN}),t&&(t.touches=kd(void 0))},[e.sketch]),(0,Y.useEffect)(()=>xt.current(null),[e.roomId]);let Rt=(t,n,r,i)=>{let a=e.job.rooms?.find(t=>t.id===e.roomId);if(!a||!e.run)return;let o=an(a).flatMap(e=>[e.start,e.end]),s=o.map(e=>e.x),c=s.length?(Math.min(...s)+Math.max(...s))/2:0,l=o.map(e=>e.y),u=l.length&&Math.max(...l)>1500?Math.max(...l)/2:1500;Bt(Math.round(c-t/2),Math.round(u),t,n,r,i)},zt=(t,n,r)=>{let i=e.job.rooms?.find(t=>t.id===e.roomId);if(!i||!e.run)return;r?e.run({name:`design.add`,inputs:{roomId:e.roomId,stand:r.axis,poly:t,thick:n,x:r.axis===`x`?r.at:0,y:r.axis===`y`?r.at:0,z:0}}):e.run({name:`design.add`,inputs:{roomId:e.roomId,x:0,y:0,height:n,poly:t}}),Re.current(null);let a=1;for(;i.designs?.some(e=>e.id===`d${a}`);)a++;p({designId:`d${a}`,face:null}),ze(null)},Bt=(t,n,r,i,a,o,s,c)=>{let l=e.job.rooms?.find(t=>t.id===e.roomId);if(!l||!e.run)return;e.run({name:`design.add`,inputs:{roomId:e.roomId,x:t,y:n,width:r,depth:i,height:a,...o?{round:!0}:{},...s?{exprs:s}:{},...c||{}}});let u=1;for(;l.designs?.some(e=>e.id===`d${u}`);)u++;p({designId:`d${u}`,face:null})},Vt=e.job.rooms?.find(t=>t.id===e.roomId),Ut=(0,Y.useMemo)(()=>ir(Vt,e.display??{style:`fraction`,precision:64}),[Vt,e.display]),Wt=(0,Y.useMemo)(()=>Ut.filter(e=>Vt?.dimensions?.some(t=>t.id===e.id&&ch(te,t))),[Ut,Vt,te]),Gt=e=>{F(e),p(null),E([])},qt=e.sketch?lh(te):null,Jt=(0,Y.useCallback)(t=>Kn(t,e.display??{style:`fraction`,precision:64}),[e.display]),Yt=(0,Y.useCallback)(()=>{let e=J.current;if(!e)return null;let t=e.renderer.domElement,n=t.clientWidth,r=t.clientHeight;return{key:`${e.camera.matrixWorld.elements.map(e=>e.toFixed(3)).join()}|${e.camera.projectionMatrix.elements[0]}|${n}x${r}`,project:t=>{let i=new q(t.x,t.z,t.y).project(e.camera);return i.z>1?null:{x:(i.x+1)/2*n,y:(1-i.y)/2*r}}}},[]),Xt=t=>{if(pe===`delete`)return void e.run?.({name:`dim.remove`,inputs:{roomId:e.roomId,dimId:t}});p(null),y(t)},[Zt,Qt]=(0,Y.useState)(!1),tn=e=>{Qt(e),document.body.classList.toggle(`sketch-full`,e),e?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{})};(0,Y.useEffect)(()=>{if(!Zt)return;let e=()=>!document.fullscreenElement&&tn(!1),t=e=>e.key===`Escape`&&!document.fullscreenElement&&tn(!1);return document.addEventListener(`fullscreenchange`,e),window.addEventListener(`keydown`,t),()=>{document.removeEventListener(`fullscreenchange`,e),window.removeEventListener(`keydown`,t)}},[Zt]),(0,Y.useEffect)(()=>()=>document.body.classList.remove(`sketch-full`),[]),(0,Y.useEffect)(()=>{!e.sketch&&Zt&&tn(!1)},[e.sketch]);let nn=()=>{J.current&&(J.current.framed=null),a(e=>e+1)},on=()=>J.current&&wt({content:J.current.content,camera:J.current.camera.clone()}),sn=!!e.sketch&&Ee;De.current=sn;let cn=[{label:`Reset view`,icon:`resetView`,run:nn,title:`Back to the starting view, framed on your shapes`},{label:`Render`,icon:`render`,run:()=>void on(),title:`A realistic picture with real light, from where you're looking`},...qh()?[{label:Zt?`Exit full screen`:`Full screen`,on:Zt,run:()=>tn(!Zt),title:Zt?`Back to the normal window`:`Sketchpad on the whole screen`}]:[],{label:_e?`Hide the room`:`Show the room`,run:()=>ye(!_e),title:_e?`Just your shapes`:`The room's walls and cabinets, to sketch against them`},{label:`Library`,on:xe,run:()=>V(!xe),title:`My library: saved pieces to put into the room`},...e.onSend?[{label:`Send to a job…`,run:e.onSend,disabled:!e.canSend,title:`Put this model's shapes into one of your jobs, as a room of their own`}]:[]],un=!!e.sketch&&Te&&Ee,dn=e=>`draw-readout${e?` ${e}`:``}${sn?` docked`:``}`,fn=e=>sn?void 0:{left:e.x+16,top:e.y+16},pn=e.sketch&&e.run?(0,Z.jsx)(xp,{roomId:e.roomId,designs:k,touch:Te,folded:sn}):null;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`room-3d`,ref:t,children:[sn&&(0,Z.jsx)(`div`,{className:`hold-ring`,ref:Oe,hidden:!0,"aria-hidden":`true`}),!sn&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`button`,{className:`reset-view`,onClick:nn,title:e.sketch?`Back to the starting view, framed on your shapes (Shift+Z zooms to them from where you are)`:`Back to the starting view`,children:[(0,Z.jsx)(u,{name:`resetView`}),` Reset view`]}),(0,Z.jsxs)(`button`,{className:`render-button`,onClick:()=>void on(),title:`A realistic picture with real light, from where you're looking`,children:[(0,Z.jsx)(u,{name:`render`}),` Render`]}),e.sketch&&qh()&&(0,Z.jsx)(`button`,{className:`full-screen`,"aria-pressed":Zt,onClick:()=>tn(!Zt),title:Zt?`Back to the normal window (Esc)`:`Sketchpad on the whole screen (Esc comes back)`,children:Zt?`Exit full screen`:`Full screen`}),e.sketch&&(0,Z.jsx)(`button`,{className:`room-toggle${_e?``:` off`}`,"aria-pressed":_e,onClick:()=>ye(!_e),title:_e?`Hide the room's walls and cabinets: just your shapes`:`Show the room's walls and cabinets, to sketch against them`,children:_e?`Hide the room`:`Show the room`})]}),(e.sketch&&(ht||qt||Te&&pe===`select`&&f)||I.size>0)&&(0,Z.jsxs)(`div`,{className:`view-chips`,children:[I.size>0&&(0,Z.jsxs)(`button`,{className:`see-through-chip`,onClick:()=>ne(new Set),title:`Draw every shape solid again`,children:[I.size===1?`1 shape`:`${I.size} shapes`,` see-through · make solid`]}),Te&&pe===`select`&&f&&(0,Z.jsxs)(`button`,{className:`pick-more`,"aria-pressed":le,onClick:()=>ue(!le),title:`Tap more shapes to pick them too`,children:[(0,Z.jsx)(u,{name:le?`check`:`add`}),` `,le?`Picking more · done`:`Pick more`]}),qt&&(0,Z.jsx)(`button`,{onClick:()=>F(rh),title:`Bring back everything hidden`,children:qt}),ht&&(0,Z.jsxs)(`button`,{onClick:()=>(xt.current(null),St.current(),nt(null),pe===`section`&&fe.current(`select`)),title:`Show the whole model again (X)`,children:[(0,Z.jsx)(u,{name:`section`}),` Section cut on · `,(0,Z.jsx)(u,{name:`close`,size:14}),` off`]})]}),e.run&&!e.sketch&&(0,Z.jsxs)(`button`,{className:`design-button`,title:`Sketchpad: a block to push and pull into a piece (a box, a bench)`,onClick:()=>Rt(914.4,609.6,762),children:[(0,Z.jsx)(u,{name:`box`}),` New block`]}),e.run&&e.sketch&&e.display&&e.inputUnit&&(0,Z.jsx)(Ku,{roomId:e.roomId,picked:f&&e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===f.designId)||null,display:e.display,inputUnit:e.inputUnit,run:e.run,onNewBox:Rt,onUnpick:()=>p(null),designs:e.job.rooms?.find(t=>t.id===e.roomId)?.designs??[],draft:L,setDraft:ae,onTool:e=>{if(nt(null),St.current(),e===`section`&&K.current){xt.current(null),fe.current(z.current===`section`?`select`:z.current);return}ge(e),Re.current(null),Wu.set(null),Ke.current(),Je.current(),Xe.current(),z.current=e,ze(null),Ze.current(),e===`follow`&&(x.current(se.current),R(null));let t=J.current?.controls;t&&(t.mouseButtons=Jh(e)),t&&(t.touches=kd(e)),ue(!1)},onAddAt:Bt,onPushed:e=>{p({designId:e,face:null}),ze(null)},onAddShape:zt,sizes:e.job.sizes,dims:Ut,registerPick:e=>fe.current=e,touch:Te,phone:Ee,...e.onDone?{onDone:e.onDone}:{},...sn?{more:cn,below:pn}:{}}),(()=>{let t=e.job.rooms?.find(t=>t.id===e.roomId),n=f&&t?.designs?.find(e=>e.id===f.designId);return!n||!e.run||!e.display||!e.inputUnit?null:A.length>1?pe===`select`?(0,Z.jsx)(Kl,{name:Be(k,A),touch:Te,onMenu:e=>je({designId:n.id,...e})}):null:Gl(!!e.sketch,pe,Me,n.id,Te)?(0,Z.jsx)(Xl,{roomId:e.roomId,design:n,face:f.face,display:e.display,inputUnit:e.inputUnit,run:e.run,onPushed:()=>p({designId:n.id,face:null}),onClose:()=>e.sketch&&pe===`select`?Ne(null):p(null)}):pe===`select`?(0,Z.jsx)(Kl,{name:n.name,touch:Te,onMenu:e=>je({designId:n.id,...e})}):null})(),e.sketch&&(0,Z.jsx)(hm,{dims:Wt,preview:S,format:Jt,view:Yt,picked:_,onPick:Xt}),$e&&(0,Z.jsxs)(`div`,{className:dn(),style:fn($e.mouse),children:[(0,Z.jsx)(`div`,{children:$e.text}),$e.sub&&(0,Z.jsx)(`div`,{className:`muted`,children:$e.sub})]}),(0,Z.jsx)(Qf,{store:Le,drafting:!!L,docked:sn}),L&&(L.mouse||L.typing)&&(()=>{let t=e.display??{style:`fraction`,precision:64},n=Ql(L),r=L.target.kind===`face`?L.target.face.rect:null,i=e=>!!e&&!!r&&(e.u===r.u0||e.u===r.u1||e.v===r.v0||e.v===r.v1),a=L.mouse??{x:60,y:60};return(0,Z.jsxs)(`div`,{className:dn(),style:fn(a),children:[(0,Z.jsx)(`div`,{children:L.shape===`line`?(()=>{let e=L.pts??[L.a],n=e[e.length-1],r=L.hover??n;return L.arcEnd?L.bend?`bulge ${wr(Math.abs(ln(n,L.arcEnd,L.bend)),t)} · r ${wr(Bn(n,L.arcEnd,L.bend),t)}`:`straight`:L.b?`${e.length} sides`:wr(Math.hypot(r.u-n.u,r.v-n.v),t)})():L.shape===`circle`?`⌀ ${wr(n.u1-n.u0,t)}`:`${wr(n.u1-n.u0,t)} × ${wr(n.v1-n.v0,t)}`}),!L.b&&(L.snap||i(L.hover))&&(0,Z.jsx)(`div`,{className:`draw-edge`,children:L.snap||`on the edge`}),L.b&&(L.depth??0)!==0&&(0,Z.jsx)(`div`,{className:`draw-depth`,children:L.target.kind===`floor`?`${wr(L.depth,t)} tall`:L.depth>0?`out ${wr(L.depth,t)}`:`in ${wr(-L.depth,t)}`}),L.error?(0,Z.jsx)(`div`,{className:`draw-error`,children:L.error}):L.typing?(0,Z.jsxs)(`div`,{className:`draw-typing`,children:[L.typing,`▏ Enter`]}):(0,Z.jsx)(`div`,{className:`muted`,children:L.shape===`line`&&L.b&&!L.depth?L.target.kind===`floor`?`closed and flat · move up and click, or type a height and Enter`:`closed · move out or in and click, or type how far (−1 pulls in) and Enter`:L.shape===`line`&&!L.b?L.arcEnd?`click, or type the bulge: 3 Enter (r6 for a radius)`:L.arc?`click the arc's end, or type how far across · A: straight`:`type a length: 12 Enter · A: arc · r1 rounds the corner`:L.b?L.offset?`type how far in: 3/4 Enter`:L.target.kind===`floor`?`raise it with the mouse, click · or type 30 Enter`:`push or pull with the mouse, click · or type 1 (−1) Enter · @3/4,2 places it`:L.shape===`circle`?`or type the diameter: 2 Enter`:`or type a size: 12,6 Enter`})]})})(),ot&&(0,Z.jsx)(`div`,{className:`engine-off`,role:`alert`,children:`The 3D engine didn't start, so shapes with curves, holes or cuts show as plain blocks. Your drawing is saved as you drew it. Restart CabinetCAD; if this stays, tell us.`}),Ae&&e.run&&(()=>{let n=e.job.rooms?.find(t=>t.id===e.roomId),r=n?.designs?.find(e=>e.id===Ae.designId);if(!n||!r)return null;let i=t.current?.getBoundingClientRect(),a=Ae.y-(i?.top??0),o=i&&a>i.height-250,s=A.includes(r.id)?A:c(k,r.id,D);return(0,Z.jsx)(hd,{...e.sketch?{onHide:()=>Gt(e=>ih(e,s)),onShowOnly:()=>Gt(()=>ah(k,s))}:{},seeThrough:{on:s.every(e=>I.has(e)),toggle:()=>ie(s)},roomId:e.roomId,...e.jointDefaults&&e.display&&e.inputUnit?{join:{defaults:e.jointDefaults,display:e.display,inputUnit:e.inputUnit}}:{},design:r,linked:_r(n,r),x:Math.max(8,Math.min(Ae.x-(i?.left??0),(i?.width??9999)-260)),y:o?Math.max(8,a-240):a,run:e.run,onClose:()=>je(null),onRemoved:()=>p(null),picked:A.includes(r.id)?A:c(k,r.id,D),designs:k,...e.sketch?{onSaveToLibrary:e=>we(e,A.includes(r.id)?A:c(k,r.id,D))}:{},...e.materials?{materials:e.materials,face:f?.designId===r.id&&f.face?Ce(r,f.face.axis,f.face.side,f.face.at):null}:{},...e.onExport?{onExport:t=>e.onExport(t,A.includes(r.id)?A:c(k,r.id,D))}:{},...e.sheets?{sheets:e.sheets}:{},...e.sketch?{onDimensions:()=>{fe.current(`select`),Ne(r.id)}}:{},...e.sketch?{onTool:e=>{if(!A.includes(r.id)){let e=c(k,r.id,D);E(e.length>1?e:[]),p({designId:r.id,face:null})}fe.current(e)}}:{}})})(),e.sketch&&e.run&&(0,Z.jsx)(yp,{roomId:e.roomId,scenes:e.job.scenes??[],run:e.run,view:()=>{let e=J.current;if(!e)return null;let t=e=>({x:e.x,y:e.y,z:e.z});return{eye:t(e.camera.position),target:t(e.controls.target),hideRoom:!_e,...K.current?{section:K.current}:{}}},go:e=>{let t=J.current;t&&(t.camera.position.set(e.eye.x,e.eye.y,e.eye.z),t.controls.target.set(e.target.x,e.target.y,e.target.z),t.controls.update(),ye(!e.hideRoom),xt.current(e.section??null))}}),e.sketch&&e.run&&(0,Z.jsx)(sm,{roomId:e.roomId,run:e.run,unit:e.inputUnit??`in`,view:()=>J.current,open:xe,onOpen:V,noButton:sn}),e.sketch&&Te&&!un&&(0,Z.jsx)(Kd,{tool:pe,sizes:(e.job.sizes??[]).map(e=>e.name)}),!sn&&pn,e.sketch&&e.run&&e.display&&e.inputUnit&&f&&A.length===1&&(()=>{let t=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===f.designId);if(!t)return null;let n=Gl(!0,pe,Me,t.id,Te);return(0,Z.jsx)(`div`,{className:`timeline-dock${n?` beside-card`:``}${Te&&!un?` beside-pad`:``}`,children:(0,Z.jsx)($d,{roomId:e.roomId,designs:k,design:t,sizes:e.job.sizes??[],display:e.display,inputUnit:e.inputUnit,run:e.run,warnings:Fe(k).filter(e=>e.receiver.id===t.id||e.joints.some(e=>e.with===t.id)).map(me)})})})(),Ct&&(0,Z.jsx)(El,{content:Ct.content,camera:Ct.camera,onClose:()=>wt(null)})]}),un&&(0,Z.jsx)(Kd,{tool:pe,sizes:(e.job.sizes??[]).map(e=>e.name),docked:!0,wanted:Pd(pe)})]})}var Gh=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),Kh=new Set([`rect`,`circle`,`line`,`move`,`rotate`,`box`,`copy`,`delete`,`edge`,`tape`,`offset`,`arc`,`dim`,`follow`,`section`,`mirror`,`scale`]),qh=()=>typeof document<`u`&&!!document.fullscreenEnabled;function Jh(e){return{LEFT:e&&Kh.has(e)?null:et.ROTATE,MIDDLE:et.PAN,RIGHT:et.ROTATE}}export{Rh as REDRAW_EVENT,Wh as Room3D,lf as axisColor,Jh as buttonsFor,qh as canFullScreen,Uh as drawn,af as faceOf,Lh as realSizeUVs,kh as showFacingWalls};