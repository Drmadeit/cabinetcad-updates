import{$ as e,B as t,C as n,Cn as r,Cr as i,Dr as a,G as o,Gt as s,H as c,I as l,J as u,K as d,Kt as f,L as p,Mn as m,Nn as h,Pn as g,Q as _,R as v,S as y,Sr as b,St as x,T as S,Tr as C,U as w,V as T,W as E,X as D,Xt as O,Y as k,Z as A,Zt as j,_n as ee,_t as M,a as te,ar as ne,at as N,br as P,bt as re,c as ie,cr as ae,d as oe,dr as se,et as F,f as ce,fr as le,gn as ue,gr as I,hn as de,ht as L,i as fe,ir as pe,jn as me,kn as he,l as ge,lr as _e,mn as ve,mr as ye,n as be,nr as xe,nt as Se,o as Ce,or as R,p as we,pr as Te,q as Ee,r as De,rr as Oe,rt as ke,s as Ae,sr as je,tr as Me,tt as Ne,u as Pe,ur as Fe,vn as Ie,vr as Le,vt as z,wr as Re,x as ze,xr as Be,yr as Ve,z as He}from"./index-DgR1UAT1.js";import{a as Ue,n as We,s as Ge}from"./core-settings-BgGPxpO8.js";import{t as Ke}from"./react-DlmbjZJV.js";import{$ as qe,A as Je,B,C as Ye,D as Xe,E as Ze,F as V,G as Qe,H as $e,I as H,J as et,K as U,L as tt,M as nt,N as rt,O as it,P as at,Q as ot,R as st,S as ct,T as lt,U as ut,V as dt,W as ft,X as pt,Y as mt,Z as ht,_ as gt,_t,a as vt,at as yt,b as bt,bt as xt,c as St,ct as Ct,d as wt,dt as Tt,et as Et,f as Dt,ft as W,g as Ot,gt as G,h as kt,ht as At,i as jt,it as Mt,j as Nt,k as Pt,l as Ft,lt as It,m as Lt,mt as Rt,n as zt,nt as Bt,o as K,ot as Vt,p as Ht,pt as Ut,q as Wt,r as Gt,rt as Kt,s as qt,st as Jt,t as Yt,tt as Xt,u as Zt,ut as Qt,v as $t,vt as en,w as tn,x as nn,xt as rn,y as an,yt as on,z as sn}from"./OrbitControls-kufvBioI.js";import{L as cn,w as ln}from"./engine-DEsQm3Rx.js";import{t as un}from"./jsx-runtime-LKYXHABd.js";import{$ as dn,$t as fn,A as pn,At as mn,Bt as hn,Ct as gn,Dt as _n,Et as vn,F as yn,Ft as bn,Gt as xn,Ht as Sn,I as Cn,It as wn,J as Tn,Jt as En,Kt as Dn,L as On,Lt as kn,M as An,Mt as jn,Nt as Mn,Ot as Nn,Qt as Pn,Rt as Fn,St as In,Tt as Ln,U as Rn,Ut as zn,V as Bn,Vt as Vn,Wt as Hn,Xt as Un,Yt as Wn,Zt as Gn,_t as Kn,at as qn,c as Jn,ct as Yn,dt as Xn,en as Zn,et as Qn,f as $n,g as er,gt as tr,ht as nr,i as rr,it as ir,jt as ar,k as or,lt as sr,m as cr,mt as lr,n as ur,ot as dr,p as fr,pt as pr,q as mr,r as hr,rt as gr,s as _r,t as vr,tt as yr,u as br,ut as xr,vt as Sr,wt as Cr,yt as wr,zt as Tr}from"./design-DKOafHzP.js";import{n as Er,t as Dr}from"./length-ClSdBLLI.js";import{t as q}from"./icons-5mTSHg1Q.js";import{h as Or}from"./hood-builder-CZMhsxDJ.js";var kr=16184298,Ar=4868679;function jr(e,t=5){let n=new Float32Array(e.length);for(let r=0;r+5<e.length;r+=6){let i=a(Array.from({length:6},(t,n)=>Math.round(e[r+n])).join(`,`));for(let a=0;a<6;a++)n[r+a]=e[r+a]+(i()-.5)*2*t}return n}function Mr(e){let t=[];e.traverse(e=>{e instanceof Je&&!e.userData.pencil&&t.push(e)});for(let e of t){let t=e.geometry.getAttribute(`position`);if(!t)continue;let n=new K;n.setAttribute(`position`,new vt(jr(t.array),3));let r=new Je(n,e.material);r.position.copy(e.position),r.rotation.copy(e.rotation),r.scale.copy(e.scale),r.userData.pencil=!0,r.raycast=()=>{},e.parent?.add(r)}}var J=Ke(),Nr=50;function Pr(e,t){let n=cn(e);if(n.length===0)return[];let r=n.flatMap(e=>[e.start,e.end]),i=Math.min(...r.map(e=>e.x)),a=Math.max(...r.map(e=>e.x)),o=Math.min(...r.map(e=>e.y)),s=Math.max(...r.map(e=>e.y)),c=n.filter(e=>!ln(e.wall)),l=(e,t,n)=>c.filter(r=>Math.abs(r.inward.x-n.x)<1e-6&&Math.abs(r.inward.y-n.y)<1e-6&&Math.abs((e===`y`?r.start.y:r.start.x)-t)<Nr),u={front:l(`y`,o,{x:0,y:1}).length===0,back:l(`y`,s,{x:0,y:-1}).length===0,left:l(`x`,i,{x:1,y:0}).length===0,right:l(`x`,a,{x:-1,y:0}).length===0};u.front&&(o-=t.openSpace),u.back&&(s+=t.openSpace),u.left&&(i-=t.openSpace),u.right&&(a+=t.openSpace);let d=[{axis:`y`,at:o,from:i,to:a,dir:{x:1,y:0},inward:{x:0,y:1}},{axis:`x`,at:a,from:o,to:s,dir:{x:0,y:1},inward:{x:-1,y:0}},{axis:`y`,at:s,from:a,to:i,dir:{x:-1,y:0},inward:{x:0,y:-1}},{axis:`x`,at:i,from:s,to:o,dir:{x:0,y:-1},inward:{x:1,y:0}}],f=Math.max(...n.map(e=>e.wall.height)),p=t.wallThickness,m=[];for(let e of d){let t=t=>e.axis===`y`?t.x:t.y,n=e.to>=e.from?1:-1,r=Math.abs(e.to-e.from),i=l(e.axis,e.at,e.inward).map(r=>[n*(t(r.start)-e.from),n*(t(r.end)-e.from)].sort((e,t)=>e-t)).sort((e,t)=>e[0]-t[0]),a=e.axis===`y`?{x:e.from,y:e.at}:{x:e.at,y:e.from},o=0,s=(t,n)=>{n-t>1&&m.push({kind:`wall`,shell:!0,start:a,dir:e.dir,inward:e.inward,s0:t,s1:n,t0:-p,t1:0,z0:0,z1:f})};for(let[e,t]of i)s(o,Math.min(e,r)),o=Math.max(o,t);s(o,r)}return m}var Fr=1.25,Ir=65535,Lr=-65536,Rr=2**-24,zr=Symbol(`SKIP_GENERATION`),Br={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[zr]:!1};function Vr(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function Hr(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function Ur(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function Wr(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function Y(e,t){return t[e+15]===Ir}function Gr(e,t){return t[e+6]}function Kr(e,t){return t[e+14]}function qr(e){return e+8}function Jr(e,t){return e+t[e+6]*8}function Yr(e,t){return t[e+7]}function Xr(e){return e}function Zr(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var Qr=8,$r=8,ei=new Int32Array(Qr),ti=new Float32Array(48),ni=new Float32Array(48),ri=new Float32Array(6),ii=new Float32Array(6),ai=new Int32Array($r),oi=new Float32Array(48);function si(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function ci(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function li(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=Hr(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=Hr(e),o!==-1&&(s=ui(n,r,i,o));else if(a===2){let a=Wr(e),c=Fr*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/Qr;if(i<$r){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[ai[a-1]+2*e]>i;)ai[a]=ai[a-1],a--;ai[a]=r}for(let e=0;e<3;e++)ri[e]=1/0,ri[e+3]=-1/0,ii[e]=1/0,ii[e+3]=-1/0;for(let e=i-1;e>=0;e--)Ur(ai[e],n,ii),oi.set(ii,e*6);for(let t=0;t<i-1;t++){Ur(ai[t],n,ri);let r=n[ai[t+1]+2*e];if(n[ai[t]+2*e]===r)continue;let l=t+1,u=i-l,d=Wr(ri)/a,f=ci(oi,l*6)/a,p=1+Fr*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<Qr;e++){ei[e]=0;for(let t=0;t<3;t++)ti[e*6+t]=1/0,ti[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=Qr&&(i=7),ei[i]++,si(t,n,ti,i*6)}for(let e=0;e<6;e++)ni[42+e]=ti[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)ni[t+e]=Math.min(ti[t+e],ni[n+e]),ni[t+e+3]=Math.max(ti[t+e+3],ni[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=ei[n];if(d!==0)for(let e=0;e<3;e++)t===0?(ri[e]=ti[u+e],ri[e+3]=ti[u+e+3]):(ri[e]=Math.min(ri[e],ti[u+e]),ri[e+3]=Math.max(ri[e+3],ti[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=Wr(ri)/a);let m=i-t;m!==0&&(p=ci(ni,u+6)/a);let h=1+Fr*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function ui(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function di(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var fi=2**32,pi=new Float32Array(6),mi=new Float32Array(6);function hi(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return Zr(t,n,r,pi,mi),C(n,r,0),h.slice(0,y*32);function x(e){d&&d((e-a.offset)/a.count)}function S(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=Ir,x(t+n)}function C(e,n,r){let i=y++,a=i*8;g.set(pi,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){S(a,e,n);return}let f=li(pi,mi,t,e,n,u),h=f.axis===-1?-1:di(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){S(a,e,n);return}f.axis=Math.max(0,Hr(pi)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;Zr(t,e,v,pi,mi),C(e,v,r+1);let x=y-i;if(x>fi)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=x;let w=n-v;Zr(t,h,w,pi,mi),C(h,w,r+1)}}function gi(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>hi(e,o,n.offset,n.count,t,a))}var _i=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},X=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},vi,yi,bi=[],xi=new _i(()=>new Gt);function Si(e,t,n,r,i,a){vi=xi.getPrimitive(),yi=xi.getPrimitive(),bi.push(vi,yi),X.setBuffer(e._roots[t]);let o=Ci(0,e.geometry,n,r,i,a);X.clearBuffer(),xi.releasePrimitive(vi),xi.releasePrimitive(yi),bi.pop(),bi.pop();let s=bi.length;return s>0&&(yi=bi[s-1],vi=bi[s-2]),o}function Ci(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(Y(u,c)){let t=Gr(e,l),n=Kr(u,c);return Vr(Xr(e),s,vi),r(t,n,!1,o,a+e/8,vi)}{let u=qr(e),d=Jr(e,l),f=u,p=d,m,h,g,_;if(i&&(g=vi,_=yi,Vr(Xr(f),s,g),Vr(Xr(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=vi,Vr(Xr(f),s,g));let v=Y(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&Ci(f,t,n,r,i,a,o+1);if(b)return!0;_=yi,Vr(Xr(p),s,_);let x=Y(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&Ci(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=X,r=e*2;for(;!Y(r,t);)e=qr(e),r=e*2;return Gr(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=X,r=e*2;for(;!Y(r,t);)e=Jr(e,n),r=e*2;return Gr(e,n)+Kr(r,t)}}}var wi=new X.constructor,Ti=new X.constructor,Ei=new _i(()=>new Gt),Di=new Gt,Oi=new Gt,ki=new Gt,Ai=new Gt,ji=!1;function Mi(e,t,n,r){if(ji)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);ji=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new V().copy(n).invert();for(let e=0,t=i.length;e<t;e++){wi.setBuffer(i[e]),c=0;let t=Ei.getPrimitive();Vr(Xr(0),wi.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(Ti.setBuffer(a[e]),o=Ni(0,0,n,l,r,s,c,0,0,t),Ti.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(Ei.releasePrimitive(t),wi.clearBuffer(),s+=i[e].byteLength/32,o)break}return ji=!1,o}function Ni(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=Ti,f=wi):(d=wi,f=Ti);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=Y(y,h),S=Y(b,v),C=!1;if(S&&x)C=u?i(Gr(t,_),Kr(t*2,v),Gr(e,m),Kr(e*2,h),c,o+t/8,s,a+e/8):i(Gr(e,m),Kr(e*2,h),Gr(t,_),Kr(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=Ei.getPrimitive();Vr(Xr(t),g,l),l.applyMatrix4(n);let d=qr(e),f=Jr(e,m);Vr(Xr(d),p,Di),Vr(Xr(f),p,Oi);let h=l.intersectsBox(Di),_=l.intersectsBox(Oi);C=h&&Ni(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&Ni(t,f,r,n,i,o,a,c,s+1,l,!u),Ei.releasePrimitive(l)}else{let d=qr(t),f=Jr(t,_);Vr(Xr(d),g,ki),Vr(Xr(f),g,Ai);let h=l.intersectsBox(ki),v=l.intersectsBox(Ai);if(h&&v)C=Ni(e,d,n,r,i,a,o,s,c+1,l,u)||Ni(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=Ni(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=Ei.getPrimitive();t.copy(ki).applyMatrix4(n);let l=qr(e),f=Jr(e,m);Vr(Xr(l),p,Di),Vr(Xr(f),p,Oi);let h=t.intersectsBox(Di),g=t.intersectsBox(Oi);C=h&&Ni(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&Ni(d,f,r,n,i,o,a,c,s+1,t,!u),Ei.releasePrimitive(t)}}else if(v){if(x)C=Ni(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=Ei.getPrimitive();t.copy(Ai).applyMatrix4(n);let l=qr(e),d=Jr(e,m);Vr(Xr(l),p,Di),Vr(Xr(d),p,Oi);let h=t.intersectsBox(Di),g=t.intersectsBox(Oi);C=h&&Ni(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&Ni(f,d,r,n,i,o,a,c,s+1,t,!u),Ei.releasePrimitive(t)}}}return C}var Pi=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!Y(r,n);)e=qr(e),r=e*2;return Gr(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!Y(r,n);)e=Jr(e,t),r=e*2;return Gr(e,t)+Kr(r,n)};let i=(e,r,a)=>{let o=Y(r*2,n);if(!e(a,o,r)&&!o){let n=qr(r),o=Jr(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=Yr(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},Fi=`0.10.0`,Ii=new Gt,Li=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=Fi);var Ri=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Br,...e},gi(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,Li,0);let[e,t,r,u,d,f]=Li;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,Li,0);let[e,t,a,o,s,c]=Li,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*Rr,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*Rr,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*Rr}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;t=new Uint32Array(new e(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;Y(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){Pi.setBVH(this,t),Pi.traverse(e),Pi.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(Y(n,i)){let e=Gr(t,r),o=Kr(n,i);this.writePrimitiveRangeBounds(e,o,Li,0),a.set(Li,t)}else{let e=qr(t),n=Jr(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{Vr(0,new Float32Array(t),Ii),e.union(Ii)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=Si(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return Mi(this,e,t,r)}};function zi(){return typeof SharedArrayBuffer<`u`}function Bi(e){return e.index?e.index.count:e.attributes.position.count}function Vi(e){return Bi(e)/3}function Hi(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function Ui(e,t){if(!e.index){let n=e.attributes.position.count,r=Hi(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new vt(r,1));for(let e=0;e<n;e++)r[e]=e}}function Wi(e,t,n){let r=Bi(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function Gi(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Ki(e,t,n){let r=Wi(e,t,n),i=Gi(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=Bi(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function qi(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var Ji=class extends Ri{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!zi())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Br,...t},t[zr]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=qi(Ki(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else Ui(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Gt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Ki(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},Yi=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};Yi.prototype.setFromBox=(function(){let e=new G;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var Xi=(function(){let e=new G,t=new G,n=new G;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),Zi=(function(){let e=new At,t=new G,n=new G;return function(r,i,a,o){Xi(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),Qi=(function(){let e=new G,t=new G,n=new ut,r=new Xe;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),$i=[`x`,`y`,`z`],ea=1e-15,ta=ea*ea;function na(e){return Math.abs(e)<ea}var ra=class extends Tt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new G),this.satBounds=[,,,,].fill().map(()=>new Yi),this.points=[this.a,this.b,this.c],this.plane=new ut,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Xe,this.needsUpdate=!0}intersectsSphere(e){return Qi(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<ea?h<ea||g<ea?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<ea?g<ea?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<ea&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};ra.prototype.closestPointToSegment=(function(){let e=new G,t=new G,n=new Xe;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),Zi(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),ra.prototype.intersectsTriangle=(function(){let e=new ra,t=new Yi,n=new Yi,r=new G,i=new G,a=new G,o=new G,s=new Xe,c=new Xe,l=new G,u=new At,d=new At;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return na(o)?na(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):na(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return na(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<ta&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(na(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:na(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<ta&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);na(g)&&(g=0),na(_)&&(_=0),na(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);na(S)&&(S=0),na(C)&&(C=0),na(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let j=$i[O],ee=this.a[j],M=this.b[j],te=this.c[j],ne=t.a[j],N=t.b[j],P=t.c[j];if(m(this,ee,M,te,b,x,g,_,y,u,s)||m(t,ne,N,P,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),ra.prototype.distanceToPoint=(function(){let e=new G;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),ra.prototype.distanceToTriangle=(function(){let e=new G,t=new G,n=[`a`,`b`,`c`],r=new Xe,i=new Xe;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),Zi(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var ia=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new G,this.max=new G,this.matrix=new V,this.invMatrix=new V,this.points=Array(8).fill().map(()=>new G),this.satAxes=[,,,].fill().map(()=>new G),this.satBounds=[,,,].fill().map(()=>new Yi),this.alignedSatBounds=[,,,].fill().map(()=>new Yi),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};ia.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),ia.prototype.intersectsBox=(function(){let e=new Yi;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),ia.prototype.intersectsTriangle=(function(){let e=new ra,t=[,,,],n=new Yi,r=new Yi,i=new G;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),ia.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),ia.prototype.distanceToPoint=(function(){let e=new G;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),ia.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new Xe),n=Array(12).fill().map(()=>new Xe),r=new G,i=new G;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];Zi(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();var aa=new class extends _i{constructor(){super(()=>new ra)}},oa=new G,sa=new G;function ca(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(oa.copy(t).clamp(e.min,e.max),oa.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,oa);let r=t.distanceToSquared(oa);return r<s&&(sa.copy(oa),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(sa):n.point=sa.clone(),n.distance=l,n.faceIndex=c,n}var la=!0,ua=new G,da=new G,fa=new G,pa=new At,ma=new At,ha=new At,ga=new G,_a=new G,va=new G,ya=new G;function ba(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function xa(e,t,n,r,i,a,o,s,c,l,u){ua.fromBufferAttribute(t,a),da.fromBufferAttribute(t,o),fa.fromBufferAttribute(t,s);let d=ba(e,ua,da,fa,ya,c,l,u);if(d){if(r){pa.fromBufferAttribute(r,a),ma.fromBufferAttribute(r,o),ha.fromBufferAttribute(r,s),d.uv=new At;let e=Tt.getInterpolation(ya,ua,da,fa,pa,ma,ha,d.uv);la||(d.uv=e)}if(i){pa.fromBufferAttribute(i,a),ma.fromBufferAttribute(i,o),ha.fromBufferAttribute(i,s),d.uv1=new At;let e=Tt.getInterpolation(ya,ua,da,fa,pa,ma,ha,d.uv1);la||(d.uv1=e)}if(n){ga.fromBufferAttribute(n,a),_a.fromBufferAttribute(n,o),va.fromBufferAttribute(n,s),d.normal=new G;let t=Tt.getInterpolation(ya,ua,da,fa,ga,_a,va,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),la||(d.normal=t)}let t={a,b:o,c:s,normal:new G,materialIndex:0};if(Tt.getNormal(ua,da,fa,t.normal),d.face=t,d.faceIndex=a,la){let e=new G;Tt.getBarycoord(ya,ua,da,fa,e),d.barycoord=e}}return d}function Sa(e){return e&&e.isMaterial?e.side:e}function Ca(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=Sa(t[v]),s=xa(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=Sa(t),s=xa(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function wa(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function Ta(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)Ca(c,t,n,e,a,o,s)}function Ea(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=Ca(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function Da(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,wa(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Oa(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(Y(l,s)){let t=Gr(e,o),n=Kr(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=qr(e),i=Jr(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function ka(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function Aa(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)Ca(c,t,n,l?l[e]:e,a,o,s)}function ja(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=Ca(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function Ma(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),wa(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Na(e,t,n,r,i,a,o){X.setBuffer(e._roots[t]),ka(0,X.float32Array,r,a,o)&&Pa(0,e,n,r,i,a,o),X.clearBuffer()}function Pa(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(Y(u,c))Ta(t,n,r,Gr(e,l),Kr(u,c),i,a,o);else{let c=qr(e);ka(c,s,r,a,o)&&Pa(c,t,n,r,i,a,o);let u=Jr(e,l);ka(u,s,r,a,o)&&Pa(u,t,n,r,i,a,o)}}var Fa=[`x`,`y`,`z`];function Ia(e,t,n,r,i,a){X.setBuffer(e._roots[t]);let o=null;return ka(0,X.float32Array,r,i,a)&&(o=La(0,e,n,r,i,a)),X.clearBuffer(),o}function La(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=X,l=e*2;if(Y(l,s))return Ea(t,n,r,Gr(e,c),Kr(l,s),i,a);{let s=Yr(e,c),l=Fa[s],u=r.direction[l]>=0,d,f;u?(d=qr(e),f=Jr(e,c)):(d=Jr(e,c),f=qr(e));let p=ka(d,o,r,i,a)?La(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=ka(f,o,r,i,a)?La(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var Ra=new Gt,za=new ra,Ba=new ra,Va=new V,Ha=new ia,Ua=new ia;function Wa(e,t,n,r){X.setBuffer(e._roots[t]);let i=Ga(0,e,n,r);return X.clearBuffer(),i}function Ga(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=X,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),Ha.set(n.boundingBox.min,n.boundingBox.max,r),i=Ha),Y(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=Gr(e,s),m=Kr(c,o);if(Va.copy(r).invert(),n.boundsTree)return Vr(Xr(e),a,Ua),Ua.matrix.copy(Va),Ua.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Ua.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(wa(Ba,t,l,u),Ba.needsUpdate=!0,e.intersectsTriangle(Ba))return!0;return!1}});{let e=Vi(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){wa(za,t,l,u),za.a.applyMatrix4(Va),za.b.applyMatrix4(Va),za.c.applyMatrix4(Va),za.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(wa(Ba,t,d,f),Ba.needsUpdate=!0,za.intersectsTriangle(Ba))return!0}}}else{let o=qr(e),c=Jr(e,s);return Vr(Xr(o),a,Ra),!!(i.intersectsBox(Ra)&&Ga(o,t,n,r,i)||(Vr(Xr(c),a,Ra),i.intersectsBox(Ra)&&Ga(c,t,n,r,i)))}}var Ka=new V,qa=new ia,Ja=new ia,Ya=new G,Xa=new G,Za=new G,Qa=new G;function $a(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),qa.set(t.boundingBox.min,t.boundingBox.max,n),qa.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=aa.getPrimitive(),p=aa.getPrimitive(),m=Ya,h=Xa,g=null,_=null;i&&(g=Za,_=Qa);let v=1/0,y=null,b=null;return Ka.copy(n).invert(),Ja.matrix.copy(Ka),e.shapecast({boundsTraverseOrder:e=>qa.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(Ja.min.copy(e.min),Ja.max.copy(e.max),Ja.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>Ja.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){wa(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){wa(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=Vi(t);for(let t=0,o=i;t<o;t++){wa(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){wa(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),aa.releasePrimitive(f),aa.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(Ka),h.applyMatrix4(Ka),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function eo(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(Y(u,s)){let t=Gr(n,o),a=Kr(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=qr(n),r=Jr(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function to(e,t,n,r,i,a,o){X.setBuffer(e._roots[t]),ka(0,X.float32Array,r,a,o)&&no(0,e,n,r,i,a,o),X.clearBuffer()}function no(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(Y(u,c))Aa(t,n,r,Gr(e,l),Kr(u,c),i,a,o);else{let c=qr(e);ka(c,s,r,a,o)&&no(c,t,n,r,i,a,o);let u=Jr(e,l);ka(u,s,r,a,o)&&no(u,t,n,r,i,a,o)}}var ro=[`x`,`y`,`z`];function io(e,t,n,r,i,a){X.setBuffer(e._roots[t]);let o=null;return ka(0,X.float32Array,r,i,a)&&(o=ao(0,e,n,r,i,a)),X.clearBuffer(),o}function ao(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=X,l=e*2;if(Y(l,s))return ja(t,n,r,Gr(e,c),Kr(l,s),i,a);{let s=Yr(e,c),l=ro[s],u=r.direction[l]>=0,d,f;u?(d=qr(e),f=Jr(e,c)):(d=Jr(e,c),f=qr(e));let p=ka(d,o,r,i,a)?ao(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=ka(f,o,r,i,a)?ao(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var oo=new Gt,so=new ra,co=new ra,lo=new V,uo=new ia,fo=new ia;function po(e,t,n,r){X.setBuffer(e._roots[t]);let i=mo(0,e,n,r);return X.clearBuffer(),i}function mo(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=X,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),uo.set(n.boundingBox.min,n.boundingBox.max,r),i=uo),Y(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=Gr(e,s),m=Kr(c,o);if(lo.copy(r).invert(),n.boundsTree)return Vr(Xr(e),a,fo),fo.matrix.copy(lo),fo.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>fo.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(wa(co,3*t.resolveTriangleIndex(n),l,u),co.needsUpdate=!0,e.intersectsTriangle(co))return!0;return!1}});{let e=Vi(n);for(let n=p,r=m+p;n<r;n++){wa(so,3*t.resolveTriangleIndex(n),l,u),so.a.applyMatrix4(lo),so.b.applyMatrix4(lo),so.c.applyMatrix4(lo),so.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(wa(co,t,d,f),co.needsUpdate=!0,so.intersectsTriangle(co))return!0}}}else{let o=qr(e),c=Jr(e,s);return Vr(Xr(o),a,oo),!!(i.intersectsBox(oo)&&mo(o,t,n,r,i)||(Vr(Xr(c),a,oo),i.intersectsBox(oo)&&mo(c,t,n,r,i)))}}var ho=new V,go=new ia,_o=new ia,vo=new G,yo=new G,bo=new G,xo=new G;function So(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),go.set(t.boundingBox.min,t.boundingBox.max,n),go.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=aa.getPrimitive(),p=aa.getPrimitive(),m=vo,h=yo,g=null,_=null;i&&(g=bo,_=xo);let v=1/0,y=null,b=null;return ho.copy(n).invert(),_o.matrix.copy(ho),e.shapecast({boundsTraverseOrder:e=>go.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(_o.min.copy(e.min),_o.max.copy(e.max),_o.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>_o.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);wa(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);wa(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=Vi(t);for(let t=0,s=o;t<s;t++){wa(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);wa(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),aa.releasePrimitive(f),aa.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(ho),h.applyMatrix4(ho),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Co(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var wo=new ia,To=new pt,Eo=new G,Do=new V,Oo=new G,ko=[`getX`,`getY`,`getZ`],Ao=class e extends Ji{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[zr]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new vt(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;Y(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[ko[e]](c),i=a[ko[e]](l),o=a[ko[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*Rr}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;Do.copy(e.matrixWorld).invert(),To.copy(t.ray).applyMatrix4(Do),Oo.setFromMatrixScale(e.matrixWorld),Eo.copy(To.direction).multiply(Oo);let i=Eo.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(To,r,a,o);i=Co(i,e,t),i&&n.push(i)}else{let i=this.raycast(To,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=Co(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?eo:Oa)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?to:Na;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?io:Ia;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?po:Wa;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=aa.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?Ma:Da});return aa.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=aa.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=aa.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);wa(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(wa(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return wo.set(e.min,e.max,t),wo.needsUpdate=!0,this.shapecast({intersectsBounds:e=>wo.intersectsBox(e),intersectsTriangle:e=>wo.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?So:$a)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return ca(this,e,t,n,r)}};function jo(e){switch(e){case 1:return`R`;case 2:return`RG`;case 3:return`RGBA`;case 4:return`RGBA`}throw Error()}function Mo(e){switch(e){case 1:return ot;case 2:return et;case 3:return U;case 4:return U}}function No(e){switch(e){case 1:return qe;case 2:return mt;case 3:return Wt;case 4:return Wt}}var Po=class extends Ht{constructor(){super(),this.minFilter=B,this.magFilter=B,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,n=e.itemSize,r=e.count;if(t!==null){if(n*r%t!==0)throw Error(`VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.`);e.itemSize=t,e.count=r*n/t}let i=e.itemSize,a=e.count,o=e.normalized,s=e.array.constructor,c=s.BYTES_PER_ELEMENT,l=this._forcedType,u=i;if(l===null)switch(s){case Float32Array:l=an;break;case Uint8Array:case Uint16Array:case Uint32Array:l=Ut;break;case Int8Array:case Int16Array:case Int32Array:l=tn}let d,f,p,m,h=jo(i);switch(l){case an:p=1,f=Mo(i),o&&c===1?(m=s,h+=`8`,s===Uint8Array?d=W:(d=qt,h+=`_SNORM`)):(m=Float32Array,h+=`32F`,d=an);break;case tn:h+=c*8+`I`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=No(i),c===1?(m=Int8Array,d=qt):c===2?(m=Int16Array,d=Vt):(m=Int32Array,d=tn);break;case Ut:h+=c*8+`UI`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=No(i),c===1?(m=Uint8Array,d=W):c===2?(m=Uint16Array,d=Rt):(m=Uint32Array,d=Ut)}u===3&&(f===1023||f===1033)&&(u=4);let g=Math.ceil(Math.sqrt(a))||1,_=u*g*g,v=new m(_),y=e.normalized;e.normalized=!1;for(let t=0;t<a;t++){let n=u*t;v[n]=e.getX(t)/p,i>=2&&(v[n+1]=e.getY(t)/p),i>=3&&(v[n+2]=e.getZ(t)/p,u===4&&(v[n+3]=1)),i>=4&&(v[n+3]=e.getW(t)/p)}e.normalized=y,this.internalFormat=h,this.format=f,this.type=d,this.image.width=g,this.image.height=g,this.image.data=v,this.needsUpdate=!0,this.dispose(),e.itemSize=n,e.count=r}},Fo=class extends Po{constructor(){super(),this._forcedType=Ut}},Io=class extends Po{constructor(){super(),this._forcedType=an}},Lo=class{constructor(){this.index=new Fo,this.position=new Io,this.bvhBounds=new Ht,this.bvhContents=new Ht,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(zo(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let n=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length){if(t.index)this._cachedIndexAttr=t.index.clone();else{let e=Hi(Bi(t));this._cachedIndexAttr=new vt(e,1,!1)}}Ro(t,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:n,bvhContents:r}=this;e&&e.dispose(),t&&t.dispose(),n&&n.dispose(),r&&r.dispose()}};function Ro(e,t,n){let r=n.array,i=e.index?e.index.array:null;for(let e=0,n=t.length;e<n;e++){let n=3*e,a=3*t[e];for(let e=0;e<3;e++)r[n+e]=i?i[a+e]:a+e}}function zo(e,t,n){let r=e._roots;if(r.length!==1)throw Error(`MeshBVHUniformStruct: Multi-root BVHs not supported.`);let i=r[0],a=new Uint16Array(i),o=new Uint32Array(i),s=new Float32Array(i),c=i.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),u=new Float32Array(4*l*l),d=Math.ceil(Math.sqrt(c)),f=new Uint32Array(2*d*d);for(let e=0;e<c;e++){let t=e*32/4,n=t*2,r=Xr(t);for(let t=0;t<3;t++)u[8*e+0+t]=s[r+0+t],u[8*e+4+t]=s[r+3+t];if(Y(n,a)){let r=Kr(n,a),i=Gr(t,o),s=Lr|r;f[e*2+0]=s,f[e*2+1]=i}else{let n=o[t+6],r=Yr(t,o);f[e*2+0]=r,f[e*2+1]=n}}t.image.data=u,t.image.width=l,t.image.height=l,t.format=U,t.type=an,t.internalFormat=`RGBA32F`,t.minFilter=B,t.magFilter=B,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),n.image.data=f,n.image.width=d,n.image.height=d,n.format=mt,n.type=Ut,n.internalFormat=`RG32UI`,n.minFilter=B,n.magFilter=B,n.generateMipmaps=!1,n.needsUpdate=!0,n.dispose()}var Bo=`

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
`,Vo=`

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
`,Ho=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;function Uo(e,t,n=0){if(e.isInterleavedBufferAttribute){let r=e.itemSize;for(let i=0,a=e.count;i<a;i++){let a=i+n;t.setX(a,e.getX(i)),r>=2&&t.setY(a,e.getY(i)),r>=3&&t.setZ(a,e.getZ(i)),r>=4&&t.setW(a,e.getW(i))}}else{let r=t.array,i=r.constructor,a=r.BYTES_PER_ELEMENT*e.itemSize*n;new i(r.buffer,a,e.array.length).set(e.array)}}function Wo(e,t=null){let n=e.array.constructor,r=e.normalized,i=e.itemSize,a=t===null?e.count:t;return new vt(new n(i*a),i,r)}function Go(e,t){if(!e&&!t)return!0;if(!!e!=!!t)return!1;let n=e.count===t.count,r=e.normalized===t.normalized,i=e.array.constructor===t.array.constructor,a=e.itemSize===t.itemSize;return!(!n||!r||!i||!a)}function Ko(e){let t=e[0].index!==null,n=new Set(Object.keys(e[0].attributes));if(!e[0].getAttribute(`position`))throw Error(`StaticGeometryGenerator: position attribute is required.`);for(let r=0;r<e.length;++r){let i=e[r],a=0;if(t!==(i.index!==null))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`);for(let e in i.attributes){if(!n.has(e))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`);a++}if(a!==n.size)throw Error(`StaticGeometryGenerator: All geometries must have the same number of attributes.`)}}function qo(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getIndex().count;return t}function Jo(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getAttribute(`position`).count;return t}function Yo(e,t,n){e.index&&e.index.count!==t&&e.setIndex(null);let r=e.attributes;for(let t in r)r[t].count!==n&&e.deleteAttribute(t)}function Xo(e,t={},n=new K){let{useGroups:r=!1,forceUpdate:i=!1,skipAssigningAttributes:a=[],overwriteIndex:o=!0}=t;Ko(e);let s=e[0].index!==null,c=s?qo(e):-1,l=Jo(e);if(Yo(n,c,l),r){let t=0;for(let r=0,i=e.length;r<i;r++){let i=e[r],a;a=s?i.getIndex().count:i.getAttribute(`position`).count,n.addGroup(t,a,r),t+=a}}if(s){let t=!1;if(n.index||(n.setIndex(new vt(new Uint32Array(c),1,!1)),t=!0),t||o){let r=0,o=0,s=n.getIndex();for(let n=0,c=e.length;n<c;n++){let c=e[n],l=c.getIndex();if(i||t||!a[n])for(let e=0;e<l.count;++e)s.setX(r+e,l.getX(e)+o);r+=l.count,o+=c.getAttribute(`position`).count}}}let u=Object.keys(e[0].attributes);for(let t=0,r=u.length;t<r;t++){let r=!1,o=u[t];if(!n.getAttribute(o)){let t=e[0].getAttribute(o);n.setAttribute(o,Wo(t,l)),r=!0}let s=0,c=n.getAttribute(o);for(let t=0,n=e.length;t<n;t++){let n=e[t],l=!i&&!r&&a[t],u=n.getAttribute(o);if(!l){if(o===`color`&&c.itemSize!==u.itemSize)for(let e=s,t=u.count;e<t;e++)u.setXYZW(e,c.getX(e),c.getY(e),c.getZ(e),1);else Uo(u,c,s)}s+=u.count}}}function Zo(e,t,n){let r=e.index,i=e.attributes.position.count,a=r?r.count:i,o=e.groups;o.length===0&&(o=[{count:a,start:0,materialIndex:0}]);let s=e.getAttribute(`materialIndex`);if(!s||s.count!==i){let t;t=n.length<=255?new Uint8Array(i):new Uint16Array(i),s=new vt(t,1,!1),e.deleteAttribute(`materialIndex`),e.setAttribute(`materialIndex`,s)}let c=s.array;for(let e=0;e<o.length;e++){let i=o[e],s=i.start,l=i.count,u=Math.min(l,a-s),d=Array.isArray(t)?t[i.materialIndex]:t,f=n.indexOf(d);for(let e=0;e<u;e++){let t=s+e;r&&(t=r.getX(t)),c[t]=f}}}function Qo(e,t){if(!e.index){let t=e.attributes.position.count,n=Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(n)}if(!e.attributes.normal&&t&&t.includes(`normal`)&&e.computeVertexNormals(),!e.attributes.uv&&t&&t.includes(`uv`)){let t=e.attributes.position.count;e.setAttribute(`uv`,new vt(new Float32Array(t*2),2,!1))}if(!e.attributes.uv2&&t&&t.includes(`uv2`)){let t=e.attributes.position.count;e.setAttribute(`uv2`,new vt(new Float32Array(t*2),2,!1))}if(!e.attributes.tangent&&t&&t.includes(`tangent`)){if(e.attributes.uv&&e.attributes.normal)e.computeTangents();else{let t=e.attributes.position.count;e.setAttribute(`tangent`,new vt(new Float32Array(t*4),4,!1))}}if(!e.attributes.color&&t&&t.includes(`color`)){let t=e.attributes.position.count,n=new Float32Array(t*4);n.fill(1),e.setAttribute(`color`,new vt(n,4))}}function $o(e){let t=0;if(e.byteLength!==0){let n=new Uint8Array(e);for(let r=0;r<e.byteLength;r++){let e=n[r];t=(t<<5)-t+e,t|=0}}return t}function es(e){let t=e.uuid,n=Object.values(e.attributes);e.index&&(n.push(e.index),t+=`index|${e.index.version}`);let r=Object.keys(n).sort();for(let e of r){let r=n[e];t+=`${e}_${r.version}|`}return t}function ts(e){let t=e.skeleton;return t?(t.boneTexture||t.computeBoneTexture(),`${$o(t.boneTexture.image.data.buffer)}_${t.boneTexture.uuid}`):null}var ns=class{constructor(e=null){this.matrixWorld=new V,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=es(t),this.primitiveCount=n,this.skeletonHash=ts(e)}didChange(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===es(t)&&this.skeletonHash===ts(e)&&this.primitiveCount===n)}},rs=new G,is=new G,as=new G,os=new _t,ss=new G,cs=new G,ls=new _t,us=new _t,ds=new V,fs=new V;function ps(e,t,n){let r=e.skeleton,i=e.geometry,a=r.bones,o=r.boneInverses;ls.fromBufferAttribute(i.attributes.skinIndex,t),us.fromBufferAttribute(i.attributes.skinWeight,t),ds.elements.fill(0);for(let e=0;e<4;e++){let t=us.getComponent(e);if(t!==0){let n=ls.getComponent(e);fs.multiplyMatrices(a[n].matrixWorld,o[n]),hs(ds,fs,t)}}return ds.multiply(e.bindMatrix).premultiply(e.bindMatrixInverse),n.transformDirection(ds),n}function ms(e,t,n,r,i){ss.set(0,0,0);for(let a=0,o=e.length;a<o;a++){let o=t[a],s=e[a];o!==0&&(cs.fromBufferAttribute(s,r),n?ss.addScaledVector(cs,o):ss.addScaledVector(cs.sub(i),o))}i.add(ss)}function hs(e,t,n){let r=e.elements,i=t.elements;for(let e=0,t=i.length;e<t;e++)r[e]+=i[e]*n}function gs(e){let{index:t,attributes:n}=e;if(t)for(let e=0,n=t.count;e<n;e+=3){let n=t.getX(e),r=t.getX(e+2);t.setX(e,r),t.setX(e+2,n)}else for(let e in n){let t=n[e],r=t.itemSize;for(let e=0,n=t.count;e<n;e+=3)for(let n=0;n<r;n++){let r=t.getComponent(e,n),i=t.getComponent(e+2,n);t.setComponent(e,n,i),t.setComponent(e+2,n,r)}}return e}function _s(e,t={},n=new K){t={applyWorldTransforms:!0,attributes:[],...t};let r=e.geometry,i=t.applyWorldTransforms,a=t.attributes.includes(`normal`),o=t.attributes.includes(`tangent`),s=r.attributes,c=n.attributes;for(let e in n.attributes)t.attributes.includes(e)&&e in r.attributes||n.deleteAttribute(e);!n.index&&r.index&&(n.index=r.index.clone()),c.position||n.setAttribute(`position`,Wo(s.position)),a&&!c.normal&&s.normal&&n.setAttribute(`normal`,Wo(s.normal)),o&&!c.tangent&&s.tangent&&n.setAttribute(`tangent`,Wo(s.tangent)),Go(r.index,n.index),Go(s.position,c.position),a&&Go(s.normal,c.normal),o&&Go(s.tangent,c.tangent);let l=s.position,u=a?s.normal:null,d=o?s.tangent:null,f=r.morphAttributes.position,p=r.morphAttributes.normal,m=r.morphAttributes.tangent,h=r.morphTargetsRelative,g=e.morphTargetInfluences,_=new at;_.getNormalMatrix(e.matrixWorld),r.index&&n.index.array.set(r.index.array);for(let t=0,n=s.position.count;t<n;t++)rs.fromBufferAttribute(l,t),u&&is.fromBufferAttribute(u,t),d&&(os.fromBufferAttribute(d,t),as.fromBufferAttribute(d,t)),g&&(f&&ms(f,g,h,t,rs),p&&ms(p,g,h,t,is),m&&ms(m,g,h,t,as)),e.isSkinnedMesh&&(e.applyBoneTransform(t,rs),u&&ps(e,t,is),d&&ps(e,t,as)),i&&rs.applyMatrix4(e.matrixWorld),c.position.setXYZ(t,rs.x,rs.y,rs.z),u&&(i&&is.applyNormalMatrix(_),c.normal.setXYZ(t,is.x,is.y,is.z)),d&&(i&&as.transformDirection(e.matrixWorld),c.tangent.setXYZW(t,as.x,as.y,as.z,os.w));for(let e in t.attributes){let r=t.attributes[e];r!==`position`&&r!==`tangent`&&r!==`normal`&&r in s&&(c[r]||n.setAttribute(r,Wo(s[r])),Go(s[r],c[r]),Uo(s[r],c[r]))}return e.matrixWorld.determinant()<0&&gs(n),n}var vs=class extends K{constructor(){super(),this.version=0,this.hash=null,this._diff=new ns}isCompatible(e,t){let n=e.geometry;for(let e=0;e<t.length;e++){let r=t[e],i=n.attributes[r],a=this.attributes[r];if(i&&!Go(i,a))return!1}return!0}updateFrom(e,t){let n=this._diff;return n.didChange(e)?(_s(e,t,this),n.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};function ys(e,t){for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(e=>{e.isMesh&&t(e)})}function bs(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];Array.isArray(r.material)?t.push(...r.material):t.push(r.material)}return t}function xs(e,t,n){if(e.length===0){t.setIndex(null);let e=t.attributes;for(let n in e)t.deleteAttribute(n);for(let e in n.attributes)t.setAttribute(n.attributes[e],new vt(new Float32Array,4,!1))}else Xo(e,n,t);for(let e in t.attributes)t.attributes[e].needsUpdate=!0}var Ss=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=[`position`,`normal`,`color`,`tangent`,`uv`,`uv2`],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new tt,t=new K;t.setAttribute(`position`,new vt(new Float32Array(9),3)),this._dummyMesh=new H(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return ys(this.objects,t=>{e.push(t)}),e.sort((e,t)=>e.uuid>t.uuid?1:e.uuid<t.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),n=new Set(e.keys()),r={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.uuid;n.delete(o);let s=e.get(o);s&&s.isCompatible(a,this.attributes)||(s&&s.dispose(),s=new vs,e.set(o,s)),s.updateFrom(a,r)&&this.generateMissingAttributes&&Qo(s,this.attributes)}n.forEach(t=>{e.delete(t)})}setObjects(e){this.objects=Array.isArray(e)?[...e]:[e]}generate(e=new K){let{useGroups:t,overwriteIndex:n,_intermediateGeometry:r,_geometryMergeSets:i}=this,a=this._getMeshes(),o=[],s=[],c=i.get(e)||[];this._updateIntermediateGeometries();let l=!1;a.length!==c.length&&(l=!0);for(let e=0,t=a.length;e<t;e++){let t=a[e],n=r.get(t.uuid);s.push(n);let i=c[e];!i||i.uuid!==n.uuid?(o.push(!1),l=!0):i.version===n.version?o.push(!0):o.push(!1)}xs(s,e,{useGroups:t,forceUpdate:l,skipAssigningAttributes:o,overwriteIndex:n}),l&&e.dispose(),i.set(e,s.map(e=>({version:e.version,uuid:e.uuid})));let u=0;return l?u=2:o.includes(!1)&&(u=1),{changeType:u,materials:bs(a),geometry:e}}};function Cs(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return Array.from(t)}function ws(e){let t=[],n=new Set;for(let r=0,i=e.length;r<i;r++)e[r].traverse(e=>{e.visible&&(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight)&&(t.push(e),e.iesMap&&n.add(e.iesMap))});return{lights:t,iesTextures:Array.from(n).sort((e,t)=>e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0)}}var Ts=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=[`position`,`normal`,`tangent`,`color`,`uv`,`uv2`],this.generateBVH=!0,this.bvh=null,this.geometry=new K,this.staticGeometryGenerator=new Ss(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw Error(`PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.`);if(this.bvh instanceof Promise)return this._pendingGenerate||=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:n,attributes:r}=this,i=t.objects;t.attributes=r,i.forEach(e=>{e.traverse(e=>{e.isSkinnedMesh&&e.skeleton&&e.skeleton.update()})});let a=t.generate(n),o=a.materials,s=a.changeType!==0||this._materialUuids===null||this._materialUuids.length!==o.length;if(!s){for(let e=0,t=o.length;e<t;e++)if(o[e].uuid!==this._materialUuids[e]){s=!0;break}}let c=Cs(o),{lights:l,iesTextures:u}=ws(i);if(s&&(Zo(n,o,o),this._materialUuids=o.map(e=>e.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw Error(`PathTracingSceneGenerator: BVH is already building asynchronously.`);if(a.changeType===2){let t={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this.bvh=this._buildAsync?this._bvhWorker.generate(n,t):new Ao(n,t)}else a.changeType===1&&this.bvh.refit()}return{bvhChanged:a.changeType!==0,bvh:this.bvh,needsMaterialIndexUpdate:s,lights:l,iesTextures:u,geometry:n,materials:o,textures:c,objects:i}}},Es=new dt(-1,1,1,-1,0,1),Ds=new class extends K{constructor(){super(),this.setAttribute(`position`,new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new $t([0,2,0,0,2,0],2))}},Os=class{constructor(e){this._mesh=new H(Ds,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Es)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ks=class extends Kt{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:`recompilation`})}constructor(e){super(e);for(let e in this.uniforms)Object.defineProperty(this,e,{get(){return this.uniforms[e].value},set(t){this.uniforms[e].value=t}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}},As=class extends ks{constructor(e){super({blending:0,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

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

				}`}),this.setValues(e)}};function js(e=1){let t=`uint`;return e>1&&(t=`uvec`+e),`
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
	`}function Ms(e=1){let t=`uint`,n=`float`,r=``,i=`.r`,a=`1u`;return e>1&&(t=`uvec`+e,n=`vec`+e,r=e+``,e===2?(i=`.rg`,a=`uvec2( 1u, 2u )`):e===3?(i=`.rgb`,a=`uvec3( 1u, 2u, 3u )`):(i=``,a=`uvec4( 1u, 2u, 3u, 4u )`)),`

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
	`}var Ns=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${js(1)}
	${js(2)}
	${js(3)}
	${js(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,Ps=`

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

`,Fs=`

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

	${Ms(1)}
	${Ms(2)}
	${Ms(3)}
	${Ms(4)}

`,Is=class extends ks{constructor(){super({blending:0,uniforms:{resolution:{value:new At}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${Ns}
				${Ps}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Ls=class{generate(e,t=256){let n=new on(t,t,{type:an,format:U,minFilter:B,magFilter:B,generateMipmaps:!1}),r=e.getRenderTarget();e.setRenderTarget(n);let i=new Os(new Is);return i.material.resolution.set(t,t),i.render(e),e.setRenderTarget(r),i.dispose(),n}},Rs=class extends $e{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}},zs=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Rs?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function Bs(e){let t=new Uint16Array(e.length);for(let n=0,r=e.length;n<r;++n)t[n]=Lt.toHalfFloat(e[n]);return t}function Vs(e,t,n=0,r=e.length){let i=n,a=n+r-1;for(;i<a;){let n=i+a>>1;e[n]<t?i=n+1:a=n}return i-n}function Hs(e,t,n){return .2126*e+.7152*t+.0722*n}function Us(e,t=ct){let n=e.clone();n.source=new Qt({...n.image});let{width:r,height:i,data:a}=n.image,o=a;if(n.type!==t){o=t===1016?new Uint16Array(a.length):new Float32Array(a.length);let e;e=a instanceof Int8Array||a instanceof Int16Array||a instanceof Int32Array?2**(8*a.BYTES_PER_ELEMENT-1)-1:2**(8*a.BYTES_PER_ELEMENT)-1;for(let r=0,i=a.length;r<i;r++){let i=a[r];n.type===1016&&(i=Lt.fromHalfFloat(a[r])),n.type!==1015&&n.type!==1016&&(i/=e),t===1016&&(o[r]=Lt.toHalfFloat(i))}n.image.data=o,n.type=t}if(n.flipY){let e=o;o=o.slice();for(let t=0;t<i;t++)for(let n=0;n<r;n++){let a=i-t-1,s=4*(t*r+n),c=4*(a*r+n);o[c+0]=e[s+0],o[c+1]=e[s+1],o[c+2]=e[s+2],o[c+3]=e[s+3]}n.flipY=!1,n.image.data=o}return n}var Ws=class{constructor(){let e=new Ht(Bs(new Float32Array([0,0,0,0])),1,1);e.type=ct,e.format=U,e.minFilter=Nt,e.magFilter=Nt,e.wrapS=Et,e.wrapT=Et,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new Ht(Bs(new Float32Array([0,1])),1,2);t.type=ct,t.format=ot,t.minFilter=Nt,t.magFilter=Nt,t.generateMipmaps=!1,t.needsUpdate=!0;let n=new Ht(Bs(new Float32Array([0,0,1,1])),2,2);n.type=ct,n.format=ot,n.minFilter=Nt,n.magFilter=Nt,n.generateMipmaps=!1,n.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=n,this.totalSum=0}getPixelWeight(e,t,n){return Hs(e,t,n)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=Us(e);t.wrapS=Et,t.wrapT=Ft;let{width:n,height:r,data:i}=t.image,a=new Float32Array(n*r),o=new Float32Array(n*r),s=new Float32Array(r),c=new Float32Array(r),l=0,u=0;for(let e=0;e<r;e++){let t=0;for(let s=0;s<n;s++){let c=e*n+s,u=Lt.fromHalfFloat(i[4*c+0]),d=Lt.fromHalfFloat(i[4*c+1]),f=Lt.fromHalfFloat(i[4*c+2]),p=this.getPixelWeight(u,d,f,e,r);t+=p,l+=p,a[c]=p,o[c]=t}if(t!==0)for(let r=e*n,i=e*n+n;r<i;r++)a[r]/=t,o[r]/=t;u+=t,s[e]=t,c[e]=u}if(u!==0)for(let e=0,t=s.length;e<t;e++)s[e]/=u,c[e]/=u;let d=new Uint16Array(r),f=new Uint16Array(n*r);for(let e=0;e<r;e++){let t=Vs(c,(e+1)/r);d[e]=Lt.toHalfFloat((t+.5)/r)}for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*n+t,i=Vs(o,(t+1)/n,e*n,n);f[r]=Lt.toHalfFloat((i+.5)/n)}this.dispose();let{marginalWeights:p,conditionalWeights:m}=this;p.image={width:r,height:1,data:d},p.needsUpdate=!0,m.image={width:n,height:r,data:f},m.needsUpdate=!0,this.totalSum=l,this.map=t,this.cdfMarginal=c,this.cdfConditional=o}},Gs=6,Ks=11,qs=0,Js=1,Ys=2,Xs=3,Zs=4,Qs=new G,$s=new G,ec=new V,tc=new Qe,nc=new G,rc=new G,ic=new G(0,1,0),ac=class{constructor(){let e=new Ht(new Float32Array(4),1,1);e.format=U,e.type=an,e.wrapS=Ft,e.wrapT=Ft,e.generateMipmaps=!1,e.minFilter=B,e.magFilter=B,this.tex=e,this.count=0}updateFrom(e,t=[]){let n=this.tex,r=Math.max(e.length*Gs,1),i=Math.ceil(Math.sqrt(r));n.image.width!==i&&(n.dispose(),n.image.data=new Float32Array(i*i*4),n.image.width=i,n.image.height=i);let a=n.image.data;for(let n=0,r=e.length;n<r;n++){let r=e[n],i=n*Gs*4,o=0;for(let e=0;e<24;e++)a[i+e]=0;r.getWorldPosition($s),a[i+o++]=$s.x,a[i+o++]=$s.y,a[i+o++]=$s.z;let s=qs;if(r.isRectAreaLight&&r.isCircular?s=Js:r.isSpotLight?s=Ys:r.isDirectionalLight||r.isSunLight?s=Xs:r.isPointLight&&(s=Zs),a[i+o++]=s,a[i+o++]=r.color.r,a[i+o++]=r.color.g,a[i+o++]=r.color.b,a[i+o++]=r.intensity,r.getWorldQuaternion(tc),r.isRectAreaLight)Qs.set(r.width,0,0).applyQuaternion(tc),a[i+o++]=Qs.x,a[i+o++]=Qs.y,a[i+o++]=Qs.z,o++,$s.set(0,r.height,0).applyQuaternion(tc),a[i+o++]=$s.x,a[i+o++]=$s.y,a[i+o++]=$s.z,a[i+o++]=Qs.cross($s).length()*(r.isCircular?Math.PI/4:1);else if(r.isSpotLight){let e=r.radius||0;nc.setFromMatrixPosition(r.matrixWorld),rc.setFromMatrixPosition(r.target.matrixWorld),ec.lookAt(nc,rc,ic),tc.setFromRotationMatrix(ec),Qs.set(1,0,0).applyQuaternion(tc),a[i+o++]=Qs.x,a[i+o++]=Qs.y,a[i+o++]=Qs.z,o++,$s.set(0,1,0).applyQuaternion(tc),a[i+o++]=$s.x,a[i+o++]=$s.y,a[i+o++]=$s.z,a[i+o++]=Math.PI*e*e,a[i+o++]=e,a[i+o++]=r.decay,a[i+o++]=r.distance,a[i+o++]=Math.cos(r.angle),a[i+o++]=Math.cos(r.angle*(1-r.penumbra)),a[i+o++]=r.iesMap?t.indexOf(r.iesMap):-1}else if(r.isPointLight){let e=Qs.setFromMatrixPosition(r.matrixWorld);a[i+o++]=e.x,a[i+o++]=e.y,a[i+o++]=e.z,o++,o+=4,o+=1,a[i+o++]=r.decay,a[i+o++]=r.distance}else if(r.isDirectionalLight){let e=Qs.setFromMatrixPosition(r.matrixWorld),t=$s.setFromMatrixPosition(r.target.matrixWorld);rc.subVectors(e,t).normalize(),a[i+o++]=rc.x,a[i+o++]=rc.y,a[i+o++]=rc.z}else r.isSunLight&&(rc.setFromMatrixPosition(r.matrixWorld).normalize(),a[i+o++]=rc.x,a[i+o++]=rc.y,a[i+o++]=rc.z);a[i+Ks]=+!!r.visibleToCameraRays}this.count=e.length;let o=$o(a.buffer);return this.hash!==o&&(this.hash=o,n.needsUpdate=!0,!0)}};function oc(e,t,n,r,i){if(t>r)throw Error();let a=e.length/t,o=e.constructor.BYTES_PER_ELEMENT*8,s=1;switch(e.constructor){case Uint8Array:case Uint16Array:case Uint32Array:s=2**o-1;break;case Int8Array:case Int16Array:case Int32Array:s=2**(o-1)-1}for(let o=0;o<a;o++){let a=4*o,c=t*o;for(let o=0;o<r;o++)n[i+a+o]=t>=o+1?e[c+o]/s:0}}var sc=class extends Dt{constructor(){super(),this._textures=[],this.type=an,this.format=U,this.internalFormat=`RGBA32F`}updateAttribute(e,t){let n=this._textures[e];n.updateFrom(t);let r=n.image,i=this.image;if(r.width!==i.width||r.height!==i.height)throw Error(`FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.`);let{width:a,height:o,data:s}=i,c=a*o*4*e,l=t.itemSize;l===3&&(l=4),oc(n.image.data,l,s,4,c),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,n=e.length;for(let r=0,i=n;r<i;r++)if(e[r].count!==t)throw Error(`FloatAttributeTextureArray: All attributes must have the same item count.`);let r=this._textures;for(;r.length<n;){let e=new Io;r.push(e)}for(;r.length>n;)r.pop();for(let t=0,i=n;t<i;t++)r[t].updateFrom(e[t]);let i=r[0].image,a=this.image;(i.width!==a.width||i.height!==a.height||i.depth!==n)&&(a.width=i.width,a.height=i.height,a.depth=n,a.data=new Float32Array(a.width*a.height*a.depth*4));let{data:o,width:s,height:c}=a;for(let t=0,i=n;t<i;t++){let n=r[t],i=s*c*4*t,a=e[t].itemSize;a===3&&(a=4),oc(n.image.data,a,o,4,i)}this.dispose(),this.needsUpdate=!0}},cc=class extends sc{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,n,r){this.setAttributes([e,t,n,r])}};function lc(e,t){return e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0}function uc(e){return`${e.source.uuid}:${e.colorSpace}`}function dc(e){let t=new Set,n=[];for(let r=0,i=e.length;r<i;r++){let i=e[r],a=uc(i);t.has(a)||(t.add(a),n.push(i))}return n}function fc(e){let t=e.map(e=>e.iesMap||null).filter(e=>e),n=new Set(t);return Array.from(n).sort(lc)}function pc(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return dc(Array.from(t)).sort(lc)}function mc(e){let t=[];return e.traverseVisible(e=>{(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight||e.isSunLight)&&t.push(e)}),t.sort(lc)}var hc=188,gc=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},_c=class extends Ht{constructor(){super(new Float32Array(4),1,1),this.format=U,this.type=an,this.wrapS=Ft,this.wrapT=Ft,this.minFilter=B,this.magFilter=B,this.generateMipmaps=!1,this.features=new gc}updateFrom(e,t){function n(e,t,n=-1){if(t in e&&e[t]){let n=uc(e[t]);return u[n]}return n}function r(e,t,n){return t in e?e[t]:n}function i(e,t,n,r){let i=e[t]&&e[t].isTexture?e[t]:null;if(i){i.matrixAutoUpdate&&i.updateMatrix();let e=i.matrix.elements,t=0;n[r+t++]=e[0],n[r+t++]=e[3],n[r+t++]=e[6],t++,n[r+t++]=e[1],n[r+t++]=e[4],n[r+t++]=e[7],t++}return 8}let a=0,o=e.length*47,s=Math.ceil(Math.sqrt(o))||1,{image:c,features:l}=this,u={};for(let e=0,n=t.length;e<n;e++)u[uc(t[e])]=e;c.width!==s&&(this.dispose(),c.data=new Float32Array(s*s*4),c.width=s,c.height=s);let d=c.data;l.reset();for(let t=0,o=e.length;t<o;t++){let o=e[t];if(o.isFogVolumeMaterial){l.setUsed(`FOG`);for(let e=0;e<hc;e++)d[a+e]=0;d[a+0+0]=o.color.r,d[a+0+1]=o.color.g,d[a+0+2]=o.color.b,d[a+8+3]=r(o,`emissiveIntensity`,0),d[a+12+0]=o.emissive.r,d[a+12+1]=o.emissive.g,d[a+12+2]=o.emissive.b,d[a+52+1]=o.density,d[a+52+3]=0,d[a+56+2]=4,a+=hc;continue}d[a++]=o.color.r,d[a++]=o.color.g,d[a++]=o.color.b,d[a++]=n(o,`map`),d[a++]=r(o,`metalness`,0),d[a++]=n(o,`metalnessMap`),d[a++]=r(o,`roughness`,0),d[a++]=n(o,`roughnessMap`),d[a++]=r(o,`ior`,1.5),d[a++]=r(o,`transmission`,0),d[a++]=n(o,`transmissionMap`),d[a++]=r(o,`emissiveIntensity`,0),`emissive`in o?(d[a++]=o.emissive.r,d[a++]=o.emissive.g,d[a++]=o.emissive.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`emissiveMap`),d[a++]=n(o,`normalMap`),`normalScale`in o?(d[a++]=o.normalScale.x,d[a++]=o.normalScale.y):(d[a++]=1,d[a++]=1),d[a++]=r(o,`clearcoat`,0),d[a++]=n(o,`clearcoatMap`),d[a++]=r(o,`clearcoatRoughness`,0),d[a++]=n(o,`clearcoatRoughnessMap`),d[a++]=n(o,`clearcoatNormalMap`),`clearcoatNormalScale`in o?(d[a++]=o.clearcoatNormalScale.x,d[a++]=o.clearcoatNormalScale.y):(d[a++]=1,d[a++]=1),a++,d[a++]=r(o,`sheen`,0),`sheenColor`in o?(d[a++]=o.sheenColor.r,d[a++]=o.sheenColor.g,d[a++]=o.sheenColor.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`sheenColorMap`),d[a++]=r(o,`sheenRoughness`,0),d[a++]=n(o,`sheenRoughnessMap`),d[a++]=n(o,`iridescenceMap`),d[a++]=n(o,`iridescenceThicknessMap`),d[a++]=r(o,`iridescence`,0),d[a++]=r(o,`iridescenceIOR`,1.3);let s=r(o,`iridescenceThicknessRange`,[100,400]);d[a++]=s[0],d[a++]=s[1],`specularColor`in o?(d[a++]=o.specularColor.r,d[a++]=o.specularColor.g,d[a++]=o.specularColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=n(o,`specularColorMap`),d[a++]=r(o,`specularIntensity`,1),d[a++]=n(o,`specularIntensityMap`);let c=r(o,`thickness`,0)===0&&r(o,`attenuationDistance`,1/0)===1/0;if(d[a++]=Number(c),a++,`attenuationColor`in o?(d[a++]=o.attenuationColor.r,d[a++]=o.attenuationColor.g,d[a++]=o.attenuationColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=r(o,`attenuationDistance`,1/0),d[a++]=n(o,`alphaMap`),d[a++]=o.opacity,d[a++]=o.alphaTest,!c&&o.transmission>0)d[a++]=0;else switch(o.side){case 0:d[a++]=1;break;case 1:d[a++]=-1;break;case 2:d[a++]=0}d[a++]=Number(r(o,`matte`,!1)),d[a++]=Number(r(o,`castShadow`,!0)),d[a++]=Number(o.vertexColors)|Number(o.flatShading)<<1,d[a++]=Number(o.transparent),a+=i(o,`map`,d,a),a+=i(o,`metalnessMap`,d,a),a+=i(o,`roughnessMap`,d,a),a+=i(o,`transmissionMap`,d,a),a+=i(o,`emissiveMap`,d,a),a+=i(o,`normalMap`,d,a),a+=i(o,`clearcoatMap`,d,a),a+=i(o,`clearcoatNormalMap`,d,a),a+=i(o,`clearcoatRoughnessMap`,d,a),a+=i(o,`sheenColorMap`,d,a),a+=i(o,`sheenRoughnessMap`,d,a),a+=i(o,`iridescenceMap`,d,a),a+=i(o,`iridescenceThicknessMap`,d,a),a+=i(o,`specularColorMap`,d,a),a+=i(o,`specularIntensityMap`,d,a),a+=i(o,`alphaMap`,d,a)}let f=$o(d.buffer);return this.hash!==f&&(this.hash=f,this.needsUpdate=!0,!0)}},vc=new wt;function yc(e){return e?`${e.uuid}:${e.version}`:null}function bc(e,t){for(let n in t)n in e&&(e[n]=t[n])}var xc=class extends en{constructor(e,t,n){let r={format:U,type:W,minFilter:Nt,magFilter:Nt,wrapS:Et,wrapT:Et,generateMipmaps:!1,...n};super(e,t,1,r),bc(this.texture,r),this.texture.setTextures=(...e)=>{this.setTextures(...e)},this.hashes=[null];let i=new Os(new Sc);this.fsQuad=i}setTextures(e,t,n=this.width,r=this.height){let i=e.getRenderTarget(),a=e.toneMapping,o=e.getClearAlpha();e.getClearColor(vc);let s=t.length||1;(n!==this.width||r!==this.height||this.depth!==s)&&(this.setSize(n,r,s),this.hashes=Array(s).fill(null)),e.setClearColor(0,0),e.toneMapping=0;let c=this.fsQuad,l=this.hashes,u=!1;for(let n=0,r=s;n<r;n++){let r=t[n],i=yc(r);r&&(l[n]!==i||r.isWebGLRenderTarget)&&(r.matrixAutoUpdate=!1,r.matrix.identity(),c.material.map=r,e.setRenderTarget(this,n),c.render(e),r.updateMatrix(),r.matrixAutoUpdate=!0,l[n]=i,u=!0)}return c.material.map=null,e.setClearColor(vc,o),e.setRenderTarget(i),e.toneMapping=a,u}dispose(){super.dispose(),this.fsQuad.dispose()}},Sc=class extends Kt{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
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
			`})}};function Cc(e,t=Math.random()){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1)),i=e[n];e[n]=e[r],e[r]=i}return e}var wc=class{constructor(e,t,n=Math.random){let r=e**t,i=new Uint16Array(r),a=r;for(let e=0;e<r;e++)i[e]=e;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let e=0;e<r;e++)i[e]=e;a=0},this.reshuffle=function(){a=0},this.next=function(){let{samples:r}=this;a>=i.length&&(Cc(i,n),this.reshuffle());let o=i[a++];for(let i=0;i<t;i++)r[i]=(o%e+n())/e,o=Math.floor(o/e);return r}}},Tc=class{constructor(e,t,n=Math.random){let r=0;for(let e of t)r+=e;let i=new Float32Array(r),a=[],o=0;for(let r of t){let t=new wc(e,r,n);t.samples=new Float32Array(i.buffer,o,t.samples.length),o+=t.samples.length*4,a.push(t)}this.samples=i,this.strataCount=e,this.next=function(){for(let e of a)e.next();return i},this.reshuffle=function(){for(let e of a)e.reshuffle()},this.reset=function(){for(let e of a)e.reset()}}},Ec=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},Dc=class extends Ht{constructor(e=1,t=1,n=8){super(new Float32Array(1),1,1,U,an),this.minFilter=B,this.magFilter=B,this.strata=n,this.sampler=null,this.generator=new Ec,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,n)}init(e=this.image.height,t=this.image.width,n=this.strata){let{image:r}=this;if(r.width===t&&r.height===e&&this.sampler!==null)return;let i=new Tc(n,Array(e*t).fill(4),this.random);r.width=t,r.height=e,r.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function Oc(e,t=Math.random){for(let n=e.length-1;n>0;n--){let r=~~((t()-1e-6)*n),i=e[n];e[n]=e[r],e[r]=i}}function kc(e,t){e.fill(0);for(let n=0;n<t;n++)e[n]=1}var Ac=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,n=1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==0)continue;let a=e[i];a<n&&(n=a,r=i)}return r}findCluster(){let{score:e,binaryPattern:t}=this,n=-1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==1)continue;let a=e[i];a>n&&(n=a,r=i)}return r}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),n=2*t+1,r=new Float32Array(n*n),i=e*e;for(let e=-t;e<=t;e++)for(let a=-t;a<=t;a++){let o=(t+a)*n+e+t,s=e*e+a*a;r[o]=Math.E**(-s/(2*i))}this.lookupTable=r,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:n}=this;t.fill(0);for(let t=0,r=e.length;t<r;t++)if(e[t]===0){let r=~~(t/n),i=t-r*n;this.updateScore(i,r,1),e[t]=1}else e[t]=0}updateScore(e,t,n){let{size:r,score:i,lookupTable:a}=this,o=this.radius,s=2*o+1;for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){let u=a[(o+l)*s+c+o],d=e+c;d=d<0?r+d:d%r;let f=t+l;f=f<0?r+f:f%r;let p=f*r+d;i[p]+=n*u}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}},jc=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new Ac(1),this.savedSamples=new Ac(1)}generate(){let{samples:e,savedSamples:t,sigma:n,majorityPointsRatio:r,size:i}=this;e.resize(i),e.setSigma(n);let a=Math.floor(i*i*r),o=e.binaryPattern;kc(o,a),Oc(o,this.random);for(let t=0,n=o.length;t<n;t++)o[t]===1&&e.addPointIndex(t);for(;;){let t=e.findCluster();e.removePointIndex(t);let n=e.findVoid();if(t===n){e.addPointIndex(t);break}e.addPointIndex(n)}let s=new Uint32Array(i*i);t.copy(e);let c;for(c=e.count-1;c>=0;){let t=e.findCluster();e.removePointIndex(t),s[t]=c,c--}let l=i*i;for(c=t.count;c<l/2;){let e=t.findVoid();t.addPointIndex(e),s[e]=c,c++}for(t.invert();c<l;){let e=t.findCluster();t.removePointIndex(e),s[e]=c,c++}return{data:s,maxValue:l}}};function Mc(e){return e>=3?4:e}function Nc(e){switch(e){case 1:return ot;case 2:return et;default:return U}}var Pc=class extends Ht{constructor(e=64,t=1){super(new Float32Array(4),1,1,U,an),this.minFilter=B,this.magFilter=B,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,n=new jc;n.channels=e,n.size=t;let r=Mc(e),i=Nc(r);(this.image.width!==t||i!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*r),this.format=i,this.dispose());let a=this.image.data;for(let t=0,i=e;t<i;t++){let e=n.generate(),i=e.data,o=e.maxValue;for(let e=0,n=i.length;e<n;e++){let n=i[e]/o;a[e*r+t]=n}}this.needsUpdate=!0}},Fc=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`,Ic=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`,Lc=`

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

`,Rc=`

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

`,zc=`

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

`,Bc=`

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
`,Vc=`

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

`,Hc=`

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


`,Uc=`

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

`,Wc=`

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

`,Gc=`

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

`,Kc=`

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

`,qc=`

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
`,Jc=`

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
`,Yc=`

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

`,Xc=`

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

`,Zc=`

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

`,Qc=`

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

`,$c=`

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

`,el=`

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

`,tl=`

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

`,nl=`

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

`,rl=`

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

`,il=`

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

`,al=`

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
`,ol=`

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

`,sl=`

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

`,cl=class extends ks{onBeforeRender(){this.setDefine(`FEATURE_DOF`,this.physicalCamera.bokehSize===0?0:1),this.setDefine(`FEATURE_BACKGROUND_MAP`,+!!this.backgroundMap),this.setDefine(`FEATURE_FOG`,+!!this.materials.features.isUsed(`FOG`))}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:47},uniforms:{resolution:{value:new At},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new zs},cameraWorldMatrix:{value:new V},invProjectionMatrix:{value:new V},bvh:{value:new Lo},attributesArray:{value:new cc},materialIndexAttribute:{value:new Fo},materials:{value:new _c},textures:{value:new xc().texture},lights:{value:new ac},iesProfiles:{value:new xc(360,180,{type:ct,wrapS:Ft,wrapT:Ft}).texture},environmentIntensity:{value:1},environmentRotation:{value:new V},envMapInfo:{value:new Ws},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new V},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new Dc},stratifiedOffsetTexture:{value:new Pc(64,1)}},vertexShader:`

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
				${Bo}
				${Ho}
				${Vo}

				// uniform structs
				${Fc}
				${Lc}
				${Ic}
				${Rc}
				${zc}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${Yc}

				#elif RANDOM_TYPE == 1 	// Sobol

					${Jc}
					${Ns}
					${Fs}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${Jc}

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
				${Kc}
				${Uc}
				${qc}
				${Wc}
				${Gc}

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
				${Hc}
				${Bc}
				${Vc}

				${tl}
				${Qc}
				${el}
				${$c}
				${Zc}
				${Xc}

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

				${ol}
				${rl}
				${sl}
				${nl}
				${il}
				${al}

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

			`}),this.setValues(e)}};function*ll(){let{_renderer:e,_fsQuad:t,_blendQuad:n,_primaryTarget:r,_blendTargets:i,_sobolTarget:a,_subframe:o,alpha:s,material:c}=this,l=new _t,u=new _t,d=n.material,[f,p]=i;for(;;){s?(d.opacity=this._opacityFactor/(this.samples+1),c.blending=0,c.opacity=1):(c.opacity=this._opacityFactor/(this.samples+1),c.blending=1);let[i,m,h,g]=o,_=r.width,v=r.height;c.resolution.set(_*h,v*g),c.sobolTexture=a.texture,c.stratifiedTexture.init(20,c.bounces+c.transmissiveBounces+5),c.stratifiedTexture.next(),c.seed++;let y=this.tiles.x||1,b=this.tiles.y||1,x=y*b,S=Math.ceil(_*h),C=Math.ceil(v*g),w=Math.floor(i*_),T=Math.floor(m*v),E=Math.ceil(S/y),D=Math.ceil(C/b);for(let i=0;i<b;i++)for(let a=0;a<y;a++){let o=e.getRenderTarget(),c=e.autoClear,m=e.getScissorTest();e.getScissor(l),e.getViewport(u);let h=a,g=i;if(!this.stableTiles){let e=this._currentTile%(y*b);h=e%y,g=~~(e/y),this._currentTile=e+1}let _=b-g-1;r.scissor.set(w+h*E,T+_*D,Math.min(E,S-h*E),Math.min(D,C-_*D)),r.viewport.set(w,T,S,C),e.setRenderTarget(r),e.setScissorTest(!0),e.autoClear=!1,t.render(e),e.setViewport(u),e.setScissor(l),e.setScissorTest(m),e.setRenderTarget(o),e.autoClear=c,s&&(d.target1=f.texture,d.target2=r.texture,e.setRenderTarget(p),n.render(e),e.setRenderTarget(o)),this.samples+=1/x,a===y-1&&i===b-1&&(this.samples=Math.round(this.samples)),yield}[f,p]=[p,f]}}var ul=new wt,dl=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener(`recompilation`,this._compileFunction),e.addEventListener(`recompilation`,this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new At(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new _t(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Os(new cl),this._blendQuad=new Os(new As),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Ls().generate(e),this._primaryTarget=new on(1,1,{format:U,type:an,magFilter:B,minFilter:B}),this._blendTargets=[new on(1,1,{format:U,type:an,magFilter:B,minFilter:B}),new on(1,1,{format:U,type:an,magFilter:B,minFilter:B})],this._compileFunction=()=>{let e=this.compileMaterial(this._fsQuad._mesh);e.then(()=>{this._compilePromise===e&&(this._compilePromise=null)}),this._compilePromise=e},this.material.addEventListener(`recompilation`,this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let n=0;e.projectionMatrix.elements[15]>0&&(n=1),e.isEquirectCamera&&(n=2),t.setDefine(`CAMERA_TYPE`,n),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),(this._primaryTarget.width!==e||this._primaryTarget.height!==t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:n}=this,r=e.getRenderTarget(),i=e.getClearAlpha();e.getClearColor(ul),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(ul,i),e.setRenderTarget(r),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),this.isCompiling||(this._task||=ll.call(this),this._task.next())}},fl=new At,pl=new At,ml=new Jt,hl=new wt,gl=class extends Ht{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,U,ct,303,Et,Ft,Nt,Nt),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:n}=this.image;for(let r=0;r<t;r++)for(let i=0;i<n;i++){pl.set(t,n),fl.set(r/t,i/n),fl.x-=.5,fl.y=1-fl.y,ml.theta=fl.x*2*Math.PI,ml.phi=fl.y*Math.PI,ml.radius=1,this.generationCallback(ml,fl,pl,hl);let a=4*(i*t+r);e[a+0]=Lt.toHalfFloat(hl.r),e[a+1]=Lt.toHalfFloat(hl.g),e[a+2]=Lt.toHalfFloat(hl.b),e[a+3]=Lt.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}},_l=new G,vl=class extends gl{constructor(e=512){super(e,e),this.topColor=new wt().set(16777215),this.bottomColor=new wt().set(0),this.exponent=2,this.generationCallback=(e,t,n,r)=>{_l.setFromSpherical(e);let i=_l.y*.5+.5;r.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}},yl=class extends Kt{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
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
			`}),this.setValues(e)}},bl=class extends Kt{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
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

				${qc}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},xl=class{constructor(e){this._renderer=e,this._quad=new Os(new bl)}generate(e,t=null,n=null){if(!e.isCubeTexture)throw Error(`CubeToEquirectMaterial: Source can only be cube textures.`);let r=e.images[0],i=this._renderer,a=this._quad;t===null&&(t=4*r.height),n===null&&(n=2*r.height);let o=new on(t,n,{type:an,colorSpace:r.colorSpace}),s=r.height,c=Math.log2(s)-2,l=1/s,u=1/(3*Math.max(2**c,112));a.material.defines.CUBEUV_MAX_MIP=`${c}.0`,a.material.defines.CUBEUV_TEXEL_WIDTH=u,a.material.defines.CUBEUV_TEXEL_HEIGHT=l,a.material.uniforms.envMap.value=e,a.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,a.material.needsUpdate=!0;let d=i.getRenderTarget(),f=i.autoClear;i.autoClear=!0,i.setRenderTarget(o),a.render(i),i.setRenderTarget(d),i.autoClear=f;let p=new Uint16Array(t*n*4),m=new Float32Array(t*n*4);i.readRenderTargetPixels(o,0,0,t,n,m),o.dispose();for(let e=0,t=m.length;e<t;e++)p[e]=Lt.toHalfFloat(m[e]);let h=new Ht(p,t,n,U,ct);return h.minFilter=nt,h.magFilter=Nt,h.wrapS=Et,h.wrapT=Et,h.mapping=303,h.needsUpdate=!0,h}dispose(){this._quad.dispose()}};function Sl(e){return e.extensions.get(`EXT_float_blend`)}var Cl=new At,wl=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine(`FEATURE_MIS`,+!!e)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn(`WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.`),this._renderer=e,this._generator=new Ts,this._pathTracer=new dl(e),this._queueReset=!1,this._clock=new Zt,this._compilePromise=null,this._lowResPathTracer=new dl(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Os(new yl({map:null,transparent:!0,blending:0,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new At(1024,1024),this.rasterizeSceneCallback=(e,t)=>{this._renderer.render(e,t)},this.renderToCanvasCallback=(e,t,n)=>{let r=t.autoClear;t.autoClear=!1,n.render(t),t.autoClear=r},this.setScene(new Bt,new $e)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,n={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let r=this._generator;if(r.setObjects(e),this._buildAsync)return r.generateAsync(n.onProgress).then(n=>this._updateFromResults(e,t,n));{let n=r.generate();return this._updateFromResults(e,t,n)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,n=this._materials,r=this.textureSize,i=pc(n);e.textures.setTextures(t,i,r.x,r.y),e.materials.updateFrom(n,i),this.reset()}updateLights(){let e=this.scene,t=this._renderer,n=this._pathTracer.material,r=mc(e),i=fc(r);n.lights.updateFrom(r,i),n.iesProfiles.setTextures(t,i),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&=(this._internalBackground.dispose(),null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new vl(16);let n=this._colorBackground;n.topColor.equals(e.background)||(n.topColor.set(e.background),n.bottomColor.set(e.background),n.update()),t.backgroundMap=n,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let n=new xl(this._renderer).generate(e.background);this._internalBackground=n,t.backgroundMap=n,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment===null?0:e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null){if(e.environment.isCubeTexture){let n=new xl(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(n)}else t.envMapInfo.updateFrom(e.environment)}this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,n){let{materials:r,geometry:i,bvh:a,bvhChanged:o,needsMaterialIndexUpdate:s}=n;this._materials=r;let c=this._pathTracer.material;return o&&(c.bvh.updateFrom(a),c.attributesArray.updateFrom(i.attributes.normal,i.attributes.tangent,i.attributes.uv,i.attributes.color)),s&&c.materialIndexAttribute.updateFrom(i.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),n}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,n=this._renderer,r=this._clock,i=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,i.material.opacity=0,r.start());let a=r.getDelta()*1e3,o=r.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=o&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Sl(n),e.alpha=t.alpha,this.renderToCanvas){let n=this._renderer,r=this.minSamples;if(o>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration===0?i.material.opacity=1:i.material.opacity=Math.min(i.material.opacity+a/this.fadeDuration,1)),!this.enablePathTracing||this.samples<r||i.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let r=i.material.opacity;i.material.opacity=1-i.material.opacity,i.material.map=e.target.texture,i.render(n),i.material.opacity=r}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&i.material.opacity>0&&(i.material.opacity<1&&(i.material.blending=this.dynamicLowRes?2:1),i.material.map=t.target.texture,this.renderToCanvasCallback(t.target,n,i),i.material.blending=0)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Cl);let e=Math.floor(this.renderScale*Cl.x),t=Math.floor(this.renderScale*Cl.y);if(this._pathTracer.getSize(Cl),Cl.x!==e||Cl.y!==t){let n=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*n),Math.floor(t*n))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}},Z=un(),Tl=1600,El=1e3,Dl=250;function Ol(e){let t=new Bt;e.updateWorldMatrix(!0,!0);let n=new Map;e.traverseVisible(e=>{if(!(e instanceof H))return;let r=e.material;if(r.transparent&&r.opacity===0)return;let i=n.get(r);if(!i){if(i=r,r instanceof sn&&r.emissiveIntensity>0&&!r.emissive.equals(new wt(0,0,0))){let e=r.clone();e.emissive.set(0),i=e}r.transparent&&r instanceof sn&&(i=new st({color:16777215,transmission:1,roughness:.02,ior:1.5,thickness:6})),n.set(r,i)}let a=new H(e.geometry,i);a.matrixAutoUpdate=!1,a.matrix.copy(e.matrixWorld),a.matrixWorld.copy(e.matrixWorld),t.add(a)});let r=new vl;return r.topColor.set(16777215),r.bottomColor.set(9076592),r.update(),t.environment=r,t.background=new wt(16052716),t}function kl(e){let t=(0,J.useRef)(null);L(t,e.onClose);let n=(0,J.useRef)(null),[r,i]=(0,J.useState)(0),[a,o]=(0,J.useState)(null),s=(0,J.useRef)(null);return(0,J.useEffect)(()=>{let t;try{t=new zt({antialias:!1,preserveDrawingBuffer:!0,powerPreference:`high-performance`})}catch{o(`This computer's graphics can't make a render.`);return}t.setPixelRatio(1),t.setSize(Tl,El,!1),t.toneMapping=4,t.domElement.className=`render-picture`,n.current.appendChild(t.domElement),s.current=t.domElement;let r=Ol(e.content),a=e.camera.clone();a.aspect=Tl/El,a.updateProjectionMatrix();let c=new wl(t);c.renderScale=1,c.tiles.set(2,2),c.minSamples=1,c.bounces=6,c.setScene(r,a);let l=0,u=()=>{c.samples<Dl&&(c.renderSample(),i(Math.floor(c.samples)),l=requestAnimationFrame(u))};u();let d=rn(`Render`,t,null,{stop:()=>{cancelAnimationFrame(l),l=0},redraw:()=>{l||u()}});return()=>{cancelAnimationFrame(l),d.release(),c.dispose(),t.dispose(),t.forceContextLoss(),t.domElement.remove()}},[e.content,e.camera]),(0,Z.jsx)(`div`,{className:`modal-back`,onPointerDown:t=>t.target===t.currentTarget&&e.onClose(),children:(0,Z.jsxs)(`div`,{ref:t,tabIndex:-1,"aria-modal":`true`,className:`modal render`,role:`dialog`,"aria-label":`Render`,children:[(0,Z.jsxs)(`div`,{className:`render-head`,children:[(0,Z.jsx)(`strong`,{children:`Render`}),(0,Z.jsx)(`span`,{className:`muted`,children:a??(r>=Dl?`Done`:`Clearing up… ${Math.round(r/Dl*100)}%`)}),(0,Z.jsx)(`span`,{className:`grow`}),(0,Z.jsx)(`button`,{onClick:()=>{s.current?.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`CabinetCAD render.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)},`image/png`)},disabled:r<20,children:`Save picture`}),(0,Z.jsx)(`button`,{onClick:e.onClose,children:`Close`})]}),(0,Z.jsx)(`div`,{ref:n,className:`render-host`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Real light on the cabinets you drew, from where the 3D view is looking. The first time it can take half a minute to start; then it clears up over a minute or two. Turn the 3D view and press Render again for another angle. Colors on screen are close, not exact.`})]})})}function Al(e,t){let n=t=>{let n=new Gt;return e.updateMatrixWorld(!0),e.traverse(e=>{e.userData[t]&&e.isMesh&&n.expandByObject(e)}),n.isEmpty()?null:n},r=t?[`designId`,`cabinetId`]:[`cabinetId`,`designId`];for(let e of r){let t=n(e);if(t)return{box:t,what:e===`designId`?`shapes`:`cabinets`}}return null}var jl=.8;function Ml(e,t,n,r={}){let i=t.getCenter(new G),a=Math.max(t.getSize(new G).length()/2,r.minRadius??200),o=new G(i.x,Math.max(i.y,r.minTargetHeight??0),i.z),s=n.clone().normalize(),c=e.clone(),l=c.fov*Math.PI/180,u=2*Math.atan(Math.tan(l/2)*(c.aspect||1)),d=e=>{c.position.copy(o).addScaledVector(s,e),c.lookAt(o),c.updateMatrixWorld()},f=[];for(let e of[t.min.x,t.max.x])for(let n of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])f.push(new G(e,n,r));let p=()=>Math.max(...f.map(e=>{let t=e.clone().project(c);return Math.max(Math.abs(t.x),Math.abs(t.y))})),m=a/Math.sin(Math.min(l,u)/2)*1.05,h=!r.alwaysFill&&t.getSize(new G).length()/2<a;d(m);for(let e=0;e<6&&!h;e++){let e=p();if(!(e>.05)||Math.abs(e-jl)<.03)break;m*=Math.min(1.6,Math.max(.5,e/jl)),d(m)}return{position:c.position.clone(),target:o}}var Nl=new WeakMap;function Pl(e){let t=e.triangles.length/3,n=new Float32Array(t*9);for(let r=0;r<t;r++)[0,2,1].forEach((t,i)=>{let a=e.triangles[r*3+t];n[(r*3+i)*3]=e.positions[a*3],n[(r*3+i)*3+1]=e.positions[a*3+2],n[(r*3+i)*3+2]=e.positions[a*3+1]});let r=new K;return r.setAttribute(`position`,new vt(n,3)),r.computeVertexNormals(),r.computeBoundingSphere(),{position:r.getAttribute(`position`),normal:r.getAttribute(`normal`),sphere:r.boundingSphere,edges:null}}function Fl(e){let t=new K;return t.setAttribute(`position`,e.position),t.setAttribute(`normal`,e.normal),t.boundingSphere=e.sphere.clone(),t}function Il(e,t){let n=Nl.get(e);n||Nl.set(e,n=Pl(e));let r=Fl(n);if(!t)return{surface:r,edges:null};n.edges??=new Ot(r,20).getAttribute(`position`);let i=new K;return i.setAttribute(`position`,n.edges),{surface:r,edges:i}}function Ll(e,t,n,r,i){let a=Il(e,!!i),o=new H(a.surface,r);o.userData.solid=e,o.position.y=n;let s=new nn;if(s.position.set(t.start.x,0,t.start.y),s.rotation.y=Math.atan2(-t.dir.y,t.dir.x),s.add(o),i){let e=new Je(a.edges,i);e.position.y=n,e.raycast=()=>{},s.add(e)}return s}var Rl=.74,zl=.28;function Bl(e,t){if(!e.build)return null;let n=e.steps[0],r=t?.get(e.build.materialId)?.thickness;return!r||!n||n.kind!==`block`||n.round||n.poly||n.sweep||e.steps.some(e=>e.kind!==`block`)||n.width<=2*r||n.depth<=2*r||n.height<=2*r?null:Le(n.width,n.depth,n.height,r,e.build.open)}function Vl(e){let t=e.clone();return t instanceof sn&&(t.color=t.color.clone().multiplyScalar(Rl),t.map=null),t}function Hl(e,t,n,r,i){let a=Ul(t),o=[];for(let t of e){let e=new G(t.x1-t.x0,t.z1-t.z0,t.y1-t.y0),s=new jt(e.x,e.y,e.z),c=e.x<=e.y&&e.x<=e.z?0:e.y<=e.z?1:2,l=[0,1,2,3,4,5].map(e=>Math.floor(e/2)===c?n:r),u=new H(s,l);if(u.position.set(a.x+(t.x0+t.x1)/2,a.y+(t.z0+t.z1)/2,a.z+(t.y0+t.y1)/2),u.userData.panel=t.face,u.raycast=()=>{},o.push(u),i){let e=new Je(new Ot(s),i);e.position.copy(u.position),e.raycast=()=>{},o.push(e)}}return o}function Ul(e){let t=[1/0,1/0,1/0];for(let n=0;n<e.positions.length;n+=3)for(let r=0;r<3;r++)t[r]=Math.min(t[r],e.positions[n+r]);return new G(t[0],t[2],t[1])}function Wl(e){for(let t of e.children)t instanceof H&&t.userData.solid&&(t.material=Gl),t instanceof Je&&(t.visible=!1)}var Gl=new tt({colorWrite:!1,depthWrite:!1});function Kl(e){let t=e.clone();return t.transparent=!0,t.opacity=zl,t.depthWrite=!1,t}function ql(e){let t=new Map,n=e=>t.get(e)??(t.set(e,Kl(e)),t.get(e));e.traverse(e=>{e instanceof H&&(e.raycast=()=>{},e.castShadow=!1,e.material!==Gl&&(e.material=Array.isArray(e.material)?e.material.map(n):n(e.material)))})}function Jl(e,t,n,r,i=!1){return!e||t===`push`&&!i||t===`select`&&n===r}function Yl(e){let t=t=>{t.preventDefault(),e.onMenu({x:t.clientX,y:t.clientY})};return(0,Z.jsxs)(`button`,{className:`shape-name-tag`,title:`${e.name}: ${e.touch?`tap`:`right-click`} for its menu`,onContextMenu:t,onClick:e.touch?t:void 0,children:[(0,Z.jsx)(`strong`,{children:e.name}),(0,Z.jsx)(`span`,{className:`muted`,children:e.touch?`tap for its menu`:`right-click › Enter dimensions`})]})}function Xl(e,t){(0,J.useEffect)(()=>{let n=e.current,r=t?n?.querySelector(`.sketch-status`):null;if(!n||!r||typeof ResizeObserver>`u`)return;let i=()=>n.style.setProperty(`--status-h`,`${r.offsetHeight}px`),a=new ResizeObserver(i);return a.observe(r),i(),()=>{a.disconnect(),n.style.removeProperty(`--status-h`)}},[e,t])}function Zl(e){return e.holes===`shaped`?`This face has a round or shaped opening in it. Draw on it (Rectangle) to push or pull part of it.`:e.holes?.length?{holes:[...e.holes]}:{}}var Ql=e=>Jn(e.axis,e.side);function $l(e){let t=e.design,[n,r]=(0,J.useState)(25.4),[i,a]=(0,J.useState)(!0),[o,s]=(0,J.useState)(null),[c,l]=(0,J.useState)({across:0,up:0,width:101.6,height:101.6}),u={roomId:e.roomId,designId:t.id},d=t.steps[0]?.kind===`block`&&!t.steps[0].sweep?t.steps[0]:null,f=(t,n,r)=>(0,Z.jsx)(j,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),p=e.face,m=p?p.rect.u1-p.rect.u0:0,h=p?p.rect.v1-p.rect.v0:0,g=t=>{if(!p)return;let r=i?p.rect:{u0:p.rect.u0+c.across,v0:p.rect.v0+c.up,u1:p.rect.u0+c.across+c.width,v1:p.rect.v0+c.up+c.height},a=i?Zl(p):{};if(typeof a==`string`)return s(a);e.run({name:`design.push`,inputs:{...u,axis:p.axis,side:p.side,at:p.at,rect:r,by:t*n,...a}}),e.onPushed()};return(0,Z.jsxs)(`div`,{className:`shape-card design-card`,role:`dialog`,"aria-label":t.name,children:[(0,Z.jsxs)(`div`,{className:`shape-card-head`,children:[(0,Z.jsx)(`strong`,{children:t.name}),(0,Z.jsx)(`span`,{className:`grow`}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,children:`Close`})]}),p?(0,Z.jsxs)(`div`,{className:`design-push`,children:[(0,Z.jsxs)(`div`,{children:[`The `,(0,Z.jsx)(`strong`,{children:Ql(p)}),` is picked`]}),(0,Z.jsxs)(`label`,{className:`field inline`,children:[(0,Z.jsx)(`input`,{type:`checkbox`,checked:i,onChange:e=>a(e.target.checked)}),(0,Z.jsx)(`span`,{children:`The whole face`})]}),o&&(0,Z.jsx)(`p`,{className:`muted small`,children:o}),!i&&(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[f(`Across from its left`,c.across,e=>l({...c,across:e})),f(`Up from its bottom`,c.up,e=>l({...c,up:e})),f(`Width`,c.width,e=>l({...c,width:Math.min(e,m)})),f(`Height`,c.height,e=>l({...c,height:Math.min(e,h)}))]}),f(`How far`,n,r),(0,Z.jsxs)(`div`,{className:`modal-buttons`,children:[(0,Z.jsx)(`button`,{onClick:()=>g(1),children:`Push out`}),(0,Z.jsx)(`button`,{onClick:()=>g(-1),children:`Pull in`})]})]}):(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face of it in 3D to push it out or pull it in.`}),d&&(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{children:`Size`}),(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[f(`Width`,d.width,t=>e.run({name:`design.setStep`,inputs:{...u,step:0,width:t}})),f(`Depth`,d.depth,t=>e.run({name:`design.setStep`,inputs:{...u,step:0,depth:t}})),f(`Height`,d.height,t=>e.run({name:`design.setStep`,inputs:{...u,step:0,height:t}}))]})]}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsxs)(`summary`,{children:[`Steps (`,t.steps.length,`)`]}),(0,Z.jsx)(`ol`,{className:`design-steps`,children:t.steps.map((t,n)=>(0,Z.jsxs)(`li`,{children:[rr(t),t.kind===`push`&&(0,Z.jsx)(`span`,{className:`step-edit`,children:f(`Change to`,Math.abs(t.by),r=>e.run({name:`design.setStep`,inputs:{...u,step:n,by:Math.sign(t.by)*r}}))})]},n))}),t.steps.length>1&&(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.run({name:`design.dropStep`,inputs:u}),children:`Take off the last step`})]}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{children:`Where it stands`}),(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[f(`From wall 1's left end`,t.at.x,t=>e.run({name:`design.move`,inputs:{...u,x:t}})),f(`Out into the room`,t.at.y,t=>e.run({name:`design.move`,inputs:{...u,y:t}})),f(`Up off the floor`,t.at.z??0,t=>e.run({name:`design.move`,inputs:{...u,z:t}})),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Turned (degrees)`}),(0,Z.jsx)(`input`,{type:`number`,defaultValue:t.at.angle,onBlur:n=>Number.isFinite(Number(n.target.value))&&Number(n.target.value)!==t.at.angle&&e.run({name:`design.move`,inputs:{...u,angle:Number(n.target.value)}})},t.at.angle)]})]})]}),(0,Z.jsxs)(`button`,{className:`link danger`,onClick:()=>e.run({name:`design.remove`,inputs:u}),children:[`Remove `,t.name]})]})}var eu=Er(1/16);Er(1/2);function tu(e){if(e.shape===`line`){let t=[...Wn(e.pts??[e.a],!!e.b),...e.hover&&!e.b?[e.hover]:[]];return{u0:Math.min(...t.map(e=>e.u)),v0:Math.min(...t.map(e=>e.v)),u1:Math.max(...t.map(e=>e.u)),v1:Math.max(...t.map(e=>e.v))}}return e.shape===`circle`?kn(e.a,wn(e.a,e.b??e.hover??e.a,eu)):Sn(e.a,e.b??e.hover??e.a)}function nu(e){let[t,n]=(0,J.useState)({width:Er(12),height:Er(12)}),[r,i]=(0,J.useState)(Er(1)),[a,o]=(0,J.useState)(Er(30)),s=(t,n,r)=>(0,Z.jsx)(j,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),c=e.draft,l=c?.target,u=l?.kind===`face`?e.designs.find(e=>e.id===l.designId):void 0,d=l?.kind===`face`?`${u?.name??`the shape`}'s ${Jn(l.face.axis,l.face.side)}`:`the floor`;if(!c)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face of a shape for the first corner, or click the floor to start a new box. Then click the other corner or just type the size (12,6 Enter), then how far (1 Enter out, -1 in; on the floor, the height). It snaps to the edges and to 1/16".`});if(!c.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Rectangle on `,d]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click the other corner, or type its size:`}),s(l?.kind===`floor`?`Width (along wall 1)`:`Width`,t.width,e=>n({...t,width:e})),s(l?.kind===`floor`?`Depth (out into the room)`:`Height`,t.height,e=>n({...t,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...c,hover:null,...ru(iu(zn(c.a,t.width,t.height,c.hover),l?.kind===`face`?l.face.rect:null))}),children:`Use this size`}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});let f=tu(c);if(l?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A new box on the floor`}),s(`Width (along wall 1)`,f.u1-f.u0,t=>e.setDraft({...c,b:{u:f.u0+t,v:f.v1},a:{u:f.u0,v:f.v0}})),s(`Depth (out into the room)`,f.v1-f.v0,t=>e.setDraft({...c,b:{u:f.u1,v:f.v0+t},a:{u:f.u0,v:f.v0}})),s(`Height`,a,o),(0,Z.jsx)(`button`,{className:`primary`,disabled:f.u1-f.u0<1||f.v1-f.v0<1,onClick:()=>{e.onAddAt(f.u0,f.v0,f.u1-f.u0,f.v1-f.v0,a),e.setDraft(null)},children:`Make it a box`}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});if(l?.kind!==`face`||!u)return null;let p=l.face.rect,m=Fn(f,p),h=(t,n)=>{let r=Hn({...m,[t]:n},p,t===`width`||t===`height`?`size`:`place`);e.setDraft({...c,a:{u:r.u0,v:r.v0},b:{u:r.u1,v:r.v1}})},g=au[l.face.axis],_=f.u1-f.u0<1||f.v1-f.v0<1,v=t=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:u.id,axis:l.face.axis,side:l.face.side,at:l.face.at,rect:f,by:t*r}}),e.setDraft(null),e.onPushed(u.id)};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Rectangle on `,d]}),s(g.across,m.across,e=>h(`across`,e)),s(g.up,m.up,e=>h(`up`,e)),s(g.width,m.width,e=>h(`width`,e)),s(g.height,m.height,e=>h(`height`,e)),s(`How far`,r,i),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{disabled:_,onClick:()=>v(1),children:`Push out`}),(0,Z.jsx)(`button`,{disabled:_,onClick:()=>v(-1),children:`Pull in`})]}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]})}function ru(e){return{a:{u:e.u0,v:e.v0},b:{u:e.u1,v:e.v1}}}function iu(e,t){return t?{u0:Math.max(t.u0,e.u0),v0:Math.max(t.v0,e.v0),u1:Math.min(t.u1,e.u1),v1:Math.min(t.v1,e.v1)}:e}var au={y:{across:`From its left edge`,up:`From its bottom edge`,width:`Width`,height:`Height`},z:{across:`From its left edge`,up:`From its back edge`,width:`Width`,height:`Depth`},x:{across:`From its back edge`,up:`From its bottom edge`,width:`Depth`,height:`Height`}};function ou(e){let[t,n]=(0,J.useState)(Er(2)),[r,i]=(0,J.useState)(Er(1/2)),[a,o]=(0,J.useState)(Er(30)),s=(t,n,r)=>(0,Z.jsx)(j,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),c=e.draft,l=c?.target,u=l?.kind===`face`?e.designs.find(e=>e.id===l.designId):void 0,d=l?.kind===`face`?`${u?.name??`the shape`}'s ${Jn(l.face.axis,l.face.side)}`:`the floor`,f=(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!c)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face for the center (it snaps to the middle and the edges), or the floor for a cylinder. Then click the edge or type the diameter (2 Enter), then how far (1/2 Enter out, -1/2 in).`});let p=tu(c),m=p.u1-p.u0,h={u:(p.u0+p.u1)/2,v:(p.v0+p.v1)/2},g=t=>e.setDraft({...c,a:h,b:{u:h.u+t/2,v:h.v},hover:null});if(!c.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Circle on `,d]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click its edge, or type the diameter:`}),s(`Diameter`,t,n),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>g(t),children:`Use this size`}),f]});if(l?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A cylinder on the floor`}),s(`Diameter`,m,g),s(`Height`,a,o),(0,Z.jsx)(`button`,{className:`primary`,disabled:m<1,onClick:()=>{e.onAddAt(p.u0,p.v0,m,m,a,!0),e.setDraft(null)},children:`Make it a cylinder`}),f]});if(l?.kind!==`face`||!u)return null;let _=l.face.rect,v=l.face.axis===`z`?[`Center from its left edge`,`Center from its back edge`]:l.face.axis===`x`?[`Center from its back edge`,`Center from its bottom edge`]:[`Center from its left edge`,`Center from its bottom edge`],y=(t,n)=>e.setDraft({...c,a:{u:t,v:n},b:{u:t+m/2,v:n}}),b=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:u.id,axis:l.face.axis,side:l.face.side,at:l.face.at,rect:kn(h,m/2),by:t,round:!0,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(u.id)},x=_r(fr(u.steps)),S=x?2*Math.max(x.x1-x.x0,x.y1-x.y0,x.z1-x.z0):Er(100);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Circle on `,d]}),s(v[0],h.u-_.u0,e=>y(_.u0+e,h.v)),s(v[1],h.v-_.v0,e=>y(h.u,_.v0+e)),s(`Diameter`,m,g),s(`How far`,r,i),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{disabled:m<1,onClick:()=>b(r),children:`Push out`}),(0,Z.jsx)(`button`,{disabled:m<1,onClick:()=>b(-r),children:`Pull in`})]}),(0,Z.jsx)(`button`,{disabled:m<1,onClick:()=>b(-S,!0),title:`A hole right through, however thick it is`,children:`Hole right through`}),f]})}function su(e){let[t,n]=(0,J.useState)(Er(1)),[r,i]=(0,J.useState)(Er(30)),a=(t,n,r)=>(0,Z.jsx)(j,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),o=e.draft,s=o?.target,c=s?.kind===`face`?e.designs.find(e=>e.id===s.designId):void 0,l=s?.kind===`face`?`${c?.name??`the shape`}'s ${Jn(s.face.axis,s.face.side)}`:`the floor`,u=(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!o)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click point to point on a face (or the floor). Lines go square on their own near square; the arrow keys lock them (→ red, ← green, ↑ blue). Type a length and Enter for an exact one. Click the first point, or Enter, to close the shape.`});let d=o.pts??[o.a];if(!o.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Lines on `,l]}),(0,Z.jsxs)(`p`,{className:`muted small`,children:[d.length,` point`,d.length===1?``:`s`,`. `,d.length>=3?`Click the first point (or Enter) to close the shape.`:`Keep clicking; type a length and Enter for an exact one.`,o.lock?` Locked square (an arrow key again lets go).`:``]}),d.length>=3&&(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...o,b:d[0],hover:null}),children:`Close the shape`}),(0,Z.jsx)(`button`,{disabled:d.length<2,onClick:()=>e.setDraft({...o,pts:d.slice(0,-1)}),children:`Take back the last point`}),u]});if(s?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`A `,d.length,`-sided shape on the floor`]}),a(`Height`,r,i),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>{e.onAddShape(d,r),e.setDraft(null)},children:`Make it a shape`}),u]});if(s?.kind!==`face`||!c)return null;let f=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:c.id,axis:s.face.axis,side:s.face.side,at:s.face.at,poly:d,by:t,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(c.id)},p=_r(fr(c.steps)),m=p?2*Math.max(p.x1-p.x0,p.y1-p.y0,p.z1-p.z0):Er(100);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`A `,d.length,`-sided shape on `,l]}),a(`How far`,t,n),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{onClick:()=>f(t),children:`Push out`}),(0,Z.jsx)(`button`,{onClick:()=>f(-t),children:`Pull in`})]}),(0,Z.jsx)(`button`,{onClick:()=>f(-m,!0),title:`Cut the shape right through, however thick it is`,children:`Cut right through`}),u]})}function cu(e){let[t,n]=(0,J.useState)(``),[r,i]=(0,J.useState)(null),a=gn(e.sizes,e.inputUnit),o=()=>{let r=In(t);if(!r)return i(`Type a name, = and its size: leg = 28`);e.run({name:`size.set`,inputs:{name:r.name,expr:r.expr,unit:e.inputUnit}}),n(``),i(null)};return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Z.jsx)(`strong`,{children:`Sizes`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Type a name wherever a size goes (leg, leg - 3/4). Change one here and every shape using it follows.`}),a.length>0&&(0,Z.jsx)(`table`,{className:`sizes-table`,children:(0,Z.jsx)(`tbody`,{children:a.map(t=>(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`row`,children:t.name}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`input`,{"aria-label":`${t.name} is`,defaultValue:t.expr,onKeyDown:e=>{e.key===`Enter`&&e.target.blur()},onBlur:n=>{let r=n.target.value.trim();r&&r!==t.expr&&e.run({name:`size.set`,inputs:{name:t.name,expr:r,unit:e.inputUnit}})}},t.expr)}),(0,Z.jsx)(`td`,{className:`sizes-value`,children:t.value.ok?Dr(t.value.mm,e.display):(0,Z.jsx)(`span`,{className:`sizes-bad`,title:t.value.error,children:`?`})}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`button`,{className:`link`,title:`Take away ${t.name} (only when nothing uses it)`,"aria-label":`Take away ${t.name}`,onClick:()=>e.run({name:`size.remove`,inputs:{name:t.name}}),children:(0,Z.jsx)(q,{name:`close`,size:14})})})]},t.name))})}),(0,Z.jsx)(`input`,{"aria-label":`A new size`,placeholder:`leg = 28`,value:t,onChange:e=>(n(e.target.value),i(null)),onKeyDown:e=>e.key===`Enter`&&o()}),r&&(0,Z.jsx)(`p`,{className:`small sizes-bad`,children:r})]})}function lu(e){return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Z.jsx)(`strong`,{children:`Dimensions`}),e.dims.length===0?(0,Z.jsx)(`p`,{className:`muted small`,children:`None yet. Dimension (D): click two points and pull the line out.`}):(0,Z.jsx)(`table`,{className:`sizes-table`,children:(0,Z.jsx)(`tbody`,{children:e.dims.map(t=>(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`row`,children:t.text}),(0,Z.jsx)(`td`,{className:`muted`,children:t.on}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`button`,{className:`link`,title:`Take this dimension away`,"aria-label":`Take away ${t.text}`,onClick:()=>e.onRemove(t.id),children:(0,Z.jsx)(q,{name:`close`,size:14})})})]},t.id))})})]})}var uu={select:`Click a shape to pick it; drag on the floor to box several.`,box:`Drag a footprint, then raise it.`,line:`Click point to point; close on the first.`,arc:`Click both ends, then bulge it.`,rect:`Corner to corner on a face or the floor.`,circle:`Center, then out to the edge.`,push:`Push a face in or pull it out.`,offset:`An outline set in from a face's edges.`,follow:`Run a drawn profile along edges.`,edge:`Click an edge, type the radius.`,move:`Grab a point, put it on another. Ctrl copies.`,rotate:`Turn a shape, 15° at a time or typed.`,mirror:`Mirror across a face or plane. Ctrl copies.`,scale:`Drag a corner, or type a factor or size.`,copy:`Move that leaves the original; x4 for a row.`,dim:`A measurement that stays on the model.`,tape:`Measure, or set guide lines.`,section:`Cut the view open to see inside.`,name:`Name the picked shape.`,delete:`Click a shape to take it away.`},du=`#33414a`,fu=`#1d6fb8`,pu=`#dcc8a4`,Q=e=>e.still?null:(0,Z.jsx)(`animate`,{attributeName:e.on,values:e.values,dur:`${e.dur??2.4}s`,repeatCount:`indefinite`}),mu=e=>e.still?null:(0,Z.jsx)(`animateTransform`,{attributeName:`transform`,type:e.type??`translate`,values:e.values,dur:`2.4s`,repeatCount:`indefinite`}),hu=e=>(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`path`,{d:`M0 0 L0 11 L3 8.5 L5 13 L7 12 L5 7.5 L9 7.5 Z`,fill:`#fff`,stroke:du,strokeWidth:`1`}),e.still?(0,Z.jsx)(`animateTransform`,{attributeName:`transform`,type:`translate`,values:e.path.split(`;`)[0],dur:`1s`,fill:`freeze`}):(0,Z.jsx)(mu,{values:e.path})]}),gu=(e,t,n,r,i=pu)=>(0,Z.jsx)(`rect`,{x:e,y:t,width:n,height:r,fill:i,stroke:du,strokeWidth:`1`});function _u(e,t){let n={still:t};switch(e){case`select`:return(0,Z.jsxs)(Z.Fragment,{children:[gu(34,18,28,22),(0,Z.jsx)(`rect`,{x:`34`,y:`18`,width:`28`,height:`22`,fill:fu,opacity:`0.35`,children:(0,Z.jsx)(Q,{on:`opacity`,values:`0;0;0.4;0.4;0`,...n})}),(0,Z.jsx)(hu,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]});case`box`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`rect`,{x:`26`,y:`34`,width:`40`,height:`10`,fill:pu,stroke:du,children:[(0,Z.jsx)(Q,{on:`width`,values:`2;40;40;40;2`,...n}),(0,Z.jsx)(Q,{on:`y`,values:`34;34;14;14;34`,...n}),(0,Z.jsx)(Q,{on:`height`,values:`10;10;30;30;10`,...n})]}),(0,Z.jsx)(hu,{path:`28 40;66 40;66 14;66 14;28 40`,...n})]});case`rect`:return(0,Z.jsxs)(Z.Fragment,{children:[gu(16,8,64,40,`#ece2cc`),(0,Z.jsxs)(`rect`,{x:`30`,y:`18`,width:`34`,height:`20`,fill:fu,fillOpacity:`0.25`,stroke:fu,children:[(0,Z.jsx)(Q,{on:`width`,values:`1;34;34;1`,...n}),(0,Z.jsx)(Q,{on:`height`,values:`1;20;20;1`,...n})]}),(0,Z.jsx)(hu,{path:`30 18;64 38;64 38;30 18`,...n})]});case`circle`:return(0,Z.jsxs)(Z.Fragment,{children:[gu(16,8,64,40,`#ece2cc`),(0,Z.jsx)(`circle`,{cx:`48`,cy:`28`,r:`14`,fill:fu,fillOpacity:`0.25`,stroke:fu,children:(0,Z.jsx)(Q,{on:`r`,values:`1;15;15;1`,...n})}),(0,Z.jsx)(hu,{path:`48 28;63 28;63 28;48 28`,...n})]});case`line`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M20 44 L20 14 L52 14 L74 44 Z`,fill:`none`,stroke:fu,strokeWidth:`2`,strokeDasharray:`130`,children:(0,Z.jsx)(Q,{on:`stroke-dashoffset`,values:`130;0;0;130`,...n})}),(0,Z.jsx)(`circle`,{cx:`20`,cy:`44`,r:`3.5`,fill:`#2e9e3e`})]});case`arc`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M22 40 Q48 4 74 40`,fill:`none`,stroke:fu,strokeWidth:`2`,children:(0,Z.jsx)(Q,{on:`d`,values:`M22 40 Q48 40 74 40;M22 40 Q48 4 74 40;M22 40 Q48 4 74 40;M22 40 Q48 40 74 40`,...n})}),(0,Z.jsx)(`circle`,{cx:`22`,cy:`40`,r:`3`,fill:du}),(0,Z.jsx)(`circle`,{cx:`74`,cy:`40`,r:`3`,fill:du})]});case`push`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M22 28 L62 28 L62 46 L22 46 Z`,fill:`#c9b089`,stroke:du,children:(0,Z.jsx)(Q,{on:`d`,values:`M22 28 L62 28 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 28 L62 28 L62 46 L22 46 Z`,...n})}),(0,Z.jsx)(hu,{path:`66 26;66 10;66 10;66 26`,...n})]});case`offset`:return(0,Z.jsxs)(Z.Fragment,{children:[gu(18,8,60,40),(0,Z.jsxs)(`rect`,{x:`26`,y:`16`,width:`44`,height:`24`,fill:`none`,stroke:fu,strokeWidth:`1.5`,children:[(0,Z.jsx)(Q,{on:`x`,values:`18;26;26;18`,...n}),(0,Z.jsx)(Q,{on:`y`,values:`8;16;16;8`,...n}),(0,Z.jsx)(Q,{on:`width`,values:`60;44;44;60`,...n}),(0,Z.jsx)(Q,{on:`height`,values:`40;24;24;40`,...n})]})]});case`follow`:return(0,Z.jsxs)(Z.Fragment,{children:[gu(20,22,56,24),(0,Z.jsx)(`path`,{d:`M20 22 L76 22 L76 46`,fill:`none`,stroke:`#a9845a`,strokeWidth:`7`,strokeDasharray:`82`,children:(0,Z.jsx)(Q,{on:`stroke-dashoffset`,values:`82;0;0;82`,...n})})]});case`edge`:return(0,Z.jsx)(`path`,{d:`M22 14 L70 14 Q74 14 74 18 L74 44 L22 44 Z`,fill:pu,stroke:du,children:(0,Z.jsx)(Q,{on:`d`,values:`M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z`,...n})});case`move`:case`copy`:return(0,Z.jsxs)(Z.Fragment,{children:[e===`copy`&&gu(12,22,18,20),(0,Z.jsxs)(`g`,{children:[gu(12,22,18,20,e===`copy`?`#bcd6ee`:pu),(0,Z.jsx)(mu,{values:`0 0;48 0;48 0;0 0`,...n})]}),(0,Z.jsx)(hu,{path:`24 32;72 32;72 32;24 32`,...n})]});case`rotate`:return(0,Z.jsxs)(`g`,{children:[gu(30,20,36,16),(0,Z.jsx)(mu,{type:`rotate`,values:`0 48 28;90 48 28;90 48 28;0 48 28`,...n})]});case`mirror`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M18 14 L40 22 L40 44 L18 44 Z`,fill:pu,stroke:du}),(0,Z.jsx)(`line`,{x1:`48`,y1:`8`,x2:`48`,y2:`50`,stroke:fu,strokeDasharray:`4 3`}),(0,Z.jsx)(`path`,{d:`M78 14 L56 22 L56 44 L78 44 Z`,fill:`#bcd6ee`,stroke:du,children:(0,Z.jsx)(Q,{on:`opacity`,values:`0;1;1;0`,...n})})]});case`scale`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`rect`,{x:`22`,y:`26`,width:`26`,height:`20`,fill:pu,stroke:du,children:[(0,Z.jsx)(Q,{on:`width`,values:`26;52;52;26`,...n}),(0,Z.jsx)(Q,{on:`y`,values:`26;8;8;26`,...n}),(0,Z.jsx)(Q,{on:`height`,values:`20;38;38;20`,...n})]}),(0,Z.jsx)(hu,{path:`48 26;74 8;74 8;48 26`,...n})]});case`dim`:case`tape`:return(0,Z.jsxs)(Z.Fragment,{children:[gu(18,30,60,16),(0,Z.jsx)(`line`,{x1:`18`,y1:`20`,x2:`78`,y2:`20`,stroke:fu,strokeWidth:`1.5`,strokeDasharray:e===`tape`?`4 3`:void 0,children:(0,Z.jsx)(Q,{on:`x2`,values:`18;78;78;18`,...n})}),(0,Z.jsx)(`path`,{d:`M18 15 L18 28 M78 15 L78 28`,stroke:fu}),(0,Z.jsx)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:du,children:`24"`})]});case`section`:return(0,Z.jsxs)(Z.Fragment,{children:[gu(18,12,60,32),(0,Z.jsx)(`rect`,{x:`38`,y:`12`,width:`18`,height:`12`,fill:`#fff`,stroke:du}),(0,Z.jsx)(`rect`,{x:`18`,y:`12`,width:`14`,height:`32`,fill:`#f7f5f1`,opacity:`0.95`,children:(0,Z.jsx)(Q,{on:`width`,values:`0;30;30;0`,...n})}),(0,Z.jsxs)(`line`,{x1:`48`,y1:`6`,x2:`48`,y2:`50`,stroke:`#7a4a2a`,strokeWidth:`2.5`,children:[(0,Z.jsx)(Q,{on:`x1`,values:`18;48;48;18`,...n}),(0,Z.jsx)(Q,{on:`x2`,values:`18;48;48;18`,...n})]})]});case`name`:return(0,Z.jsxs)(Z.Fragment,{children:[gu(30,24,36,22),(0,Z.jsx)(`rect`,{x:`26`,y:`6`,width:`44`,height:`14`,rx:`3`,fill:`#fff`,stroke:fu}),(0,Z.jsxs)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:du,children:[`Leg`,(0,Z.jsx)(Q,{on:`opacity`,values:`0;1;1;0`,...n})]})]});case`delete`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`g`,{children:[gu(34,18,28,22),(0,Z.jsx)(Q,{on:`opacity`,values:`1;1;0;0;1`,...n})]}),(0,Z.jsx)(hu,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]})}}function vu(e){let t=e.still??(typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches);return(0,Z.jsxs)(`div`,{className:`tool-tip`,role:`tooltip`,style:{top:e.top,left:e.left},children:[(0,Z.jsxs)(`div`,{className:`tip-head`,children:[(0,Z.jsx)(`span`,{children:e.label}),e.keyName&&(0,Z.jsx)(`kbd`,{children:e.keyName})]}),(0,Z.jsx)(`svg`,{viewBox:`0 0 96 56`,"aria-hidden":`true`,children:_u(e.tool,t)}),(0,Z.jsx)(`p`,{children:uu[e.tool]}),e.more&&(0,Z.jsx)(`p`,{className:`tip-more`,children:e.more})]})}function yu(e){let[t,n]=(0,J.useState)(!1),r=(0,J.useRef)(null);return(0,J.useEffect)(()=>{if(!t)return;let e=e=>!r.current?.contains(e.target)&&n(!1),i=e=>e.key===`Escape`&&n(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,i),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,i)}},[t]),(0,Z.jsxs)(`div`,{className:`sketch-more`,ref:r,children:[(0,Z.jsx)(`button`,{className:`sketch-more-button${t?` on`:``}`,"aria-expanded":t,"aria-haspopup":`menu`,"aria-label":`More: the view and the Library`,title:`Reset view, Render, the room, the Library`,onClick:()=>n(!t),children:(0,Z.jsx)(q,{name:`more`,size:20})}),t&&(0,Z.jsxs)(`div`,{className:`sketch-more-menu`,role:`menu`,children:[e.items.map(e=>(0,Z.jsxs)(`button`,{...e.on===void 0?{role:`menuitem`}:{role:`menuitemcheckbox`,"aria-checked":e.on},title:e.title,disabled:e.disabled,onClick:()=>{n(!1),e.run()},children:[e.icon?(0,Z.jsx)(q,{name:e.icon}):(0,Z.jsx)(`span`,{className:`sketch-more-gap`,"aria-hidden":`true`}),(0,Z.jsx)(`span`,{children:e.label}),e.on&&(0,Z.jsx)(q,{name:`check`})]},e.label)),(0,Z.jsx)(`p`,{className:`sketch-more-note`,children:`Tap with two fingers to undo, three to redo. Double-tap the model to centre the view there.`})]})]})}var bu={select:[4,3],other:[7,7]},xu=`#16191d`,Su=`#ffffff`;function Cu(e,t,n,r){let i=(i,a)=>`<g transform="translate(${n} ${r}) scale(${t})" fill="none" stroke="${i}" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round">${e}</g>`;return i(Su,4.5)+i(xu,2)}function wu(e,t){let n=t.replace(/<!--[\s\S]*?-->/g,``).trim();if(e===`select`){let[e,t]=bu.select,r=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${Cu(n,1.05,1,1)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(r)}") ${e} ${t}, default`}let[r,i]=bu.other,a=(e,t)=>`<path d="M${r} 1v12M1 ${i}h12" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`,o=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${a(Su,3.5)}${a(xu,1.5)}${Cu(n,.7,14,14)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(o)}") ${r} ${i}, crosshair`}var Tu=()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: fine)`).matches;function Eu(e,t,n){return e.target.kind===`floor`?{kind:`floor`,by:Math.abs(t)}:n?{kind:`piece`,by:Math.abs(t),why:`ctrl`}:t<0?{kind:`cut`,by:t}:e.piece?{kind:`piece`,by:t,why:`box`}:{kind:`add`,by:t}}function Du(e,t){return e>0&&t!==void 0&&t<0?-e:e}function Ou(e,t,n){switch(e.kind){case`floor`:return`A new piece on the floor`;case`cut`:return`${n!==void 0&&-e.by>=n-.01?`Cutting a hole through ${t}`:`Cutting into ${t}`} · Ctrl makes a new piece`;case`add`:return`Adding to ${t} · Ctrl makes a new piece`;case`piece`:return e.why===`ctrl`?`A new piece out from ${t} (Ctrl)`:`A new piece out from ${t} · push in instead to cut into it`}}function ku(e,t){let n={u0:Math.max(e.u0,t.u0),v0:Math.max(e.v0,t.v0),u1:Math.min(e.u1,t.u1),v1:Math.min(e.v1,t.v1)};return n.u1-n.u0>=1&&n.v1-n.v0>=1?n:null}function Au(e,t,n,r,i){if(Math.abs(e.at.angle%360)>1e-6)return null;let a=e=>n.side>0?e:e-i;if(n.axis===`z`)return{poly:r.map(t=>({...t,u:t.u+e.at.x,v:t.v+e.at.y})),x:0,y:0,height:i,z:Math.max(0,a(n.at+t))};let o=n.axis===`y`?e.at.x:e.at.y,s=r.map(e=>({...e,u:e.u+o,v:e.v+t})),c=a(n.at+(n.axis===`y`?e.at.y:e.at.x));return{stand:n.axis,poly:s,thick:i,x:n.axis===`x`?c:0,y:n.axis===`y`?c:0,z:0}}function ju(e){let t=e,n=new Set;return{get:()=>t,set:e=>{let r=typeof e==`function`?e(t):e;if(!Object.is(r,t)){t=r;for(let e of[...n])e()}},subscribe:e=>(n.add(e),()=>void n.delete(e))}}function Mu(e){return(0,J.useSyncExternalStore)(e.subscribe,e.get,e.get)}var Nu=[`flat`,`front`,`side`],Pu=ju(`flat`),Fu=()=>Mu(Pu),Iu=e=>Nu[(Nu.indexOf(e)+1)%Nu.length],Lu=new Set([`line`,`arc`,`rect`]),Ru=e=>e===`front`?`y`:e===`side`?`x`:null;function zu(e){return e===`flat`?`Tab: draw standing up`:`Drawing standing up, facing the ${e===`front`?`front`:`side`} · Tab: ${e===`front`?`facing the side`:`flat on the floor`}`}function Bu(e,t,n){let r=n.axis===`y`?t.z:t.x;if(Math.abs(r)<1e-9)return null;let i=(n.at-(n.axis===`y`?e.z:e.x))/r;if(i<=0)return null;let a={x:e.x+t.x*i,y:e.y+t.y*i,z:e.z+t.z*i};return n.axis===`y`?{u:a.x,v:a.y}:{u:a.z,v:a.y}}function Vu(e,t){return e.axis===`y`?{x:t.u,y:t.v,z:e.at}:{x:e.at,y:t.v,z:t.u}}var Hu=new Set([`select`,`move`,`copy`,`rotate`,`delete`]);function Uu(e){let t=[];for(let n of e){let e=n.object.userData.designId;typeof e==`string`&&!t.some(t=>t.id===e)&&t.push({id:e,hit:n})}return t}function Wu(e=4){let t=null,n=[],r=0,i=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);return{over(a,o,s){let c=!t||Math.hypot(a-t.x,o-t.y)>e;(c||!i(s,n))&&(r=0),c&&(t={x:a,y:o}),n=s},next(){n.length&&(r=(r+1)%n.length)},chosen:()=>n[r]??null,place:()=>({index:r,count:n.length}),click(a,o,s,c){return t&&Math.hypot(a-t.x,o-t.y)<=e&&i(s,n)&&c!==null&&c===n[r]?this.next():this.over(a,o,s),n[r]??null}}}var Gu=ju(null);function Ku(e,t){let n={select:`${t.name} · click to pick it`,move:`Move: ${t.name} · press on it to grab it`,copy:`Copy: ${t.name} · press on it to grab a copy`,rotate:`Rotate: ${t.name} · click it to turn it`,delete:`Delete: ${t.name} · click to take it away`},r=t.count>1?` · click again or Tab: the one behind it (${t.index+1} of ${t.count})`:``;return`${n[e]??t.name}${r}.`}var qu=ju(null);function Ju(e,t,n){let r={corner:`corner`,midpoint:`middle of an edge`,center:`center`,edge:`edge`},i=e?r[e]??`point`:`point`;return t===`edge`?`${i[0].toUpperCase()}${i.slice(1)} onto ${n}'s edge`:`${i[0].toUpperCase()}${i.slice(1)} to ${n}'s ${r[t]??t}`}function Yu(t){let[n,r]=(0,J.useState)(D);(0,J.useEffect)(()=>{if(t.dockable!==void 0||typeof window>`u`||!window.matchMedia)return;let e=window.matchMedia(Ee),n=()=>r(e.matches);return e.addEventListener?.(`change`,n),()=>e.removeEventListener?.(`change`,n)},[t.dockable]);let i=(t.dockable??n)&&!t.touch&&!t.phone,[a,s]=(0,J.useState)(Ne),c=e=>(s(e),F(e)),[l,f]=(0,J.useState)(null),[p,m]=(0,J.useState)(null),h=(0,J.useRef)(null),g=()=>{let e=h.current,t=e?.closest(`.room-3d`);if(!e||!t)return null;let n=t.getBoundingClientRect(),r=e.querySelector(`.sketch-tool-bar`).getBoundingClientRect();return{room:t,a:n,at:{x:r.left-n.left,y:r.top-n.top},view:{w:n.width,h:n.height},bar:{w:r.width,h:r.height}}};(0,J.useEffect)(()=>{let e=h.current?.closest(`.room-3d`);if(e)return i?e.dataset.toolDock=a.kind:delete e.dataset.toolDock,()=>void delete e.dataset.toolDock},[i,a.kind]),(0,J.useEffect)(()=>{if(!i||a.kind!==`float`)return;let e=h.current?.closest(`.room-3d`);if(!e||typeof ResizeObserver>`u`)return;let t=()=>{let e=g();e&&s(t=>A(t,e.view,e.bar))},n=new ResizeObserver(t);return n.observe(e),t(),()=>n.disconnect()},[i,a.kind]),(0,J.useEffect)(()=>{let e=()=>s(Ne());return window.addEventListener(k,e),()=>window.removeEventListener(k,e)},[]),(0,J.useEffect)(()=>{if(!l)return;let e=e=>!e.target?.closest?.(`.dock-menu`)&&f(null),t=e=>e.key===`Escape`&&f(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t)}},[l]);let v=e=>{if(f(null),e!==`float`)return c({kind:e});let t=g();c(t?A({kind:`float`,x:t.at.x+(a.kind===`right`?-40:40),y:t.at.y+40},t.view,t.bar):{kind:`float`,x:60,y:80})},y=e=>{if(e.button!==0)return;e.preventDefault(),e.stopPropagation();let t=g(),n=h.current;if(!t||!n)return;let r=e.currentTarget;r.setPointerCapture?.(e.pointerId);let i={x:e.clientX-t.a.left-t.at.x,y:e.clientY-t.a.top-t.at.y},a=null,o=!1,s=e=>({pointer:{x:e.clientX-t.a.left,y:e.clientY-t.a.top},corner:{x:e.clientX-t.a.left-i.x,y:e.clientY-t.a.top-i.y}}),l=e=>{e.stopPropagation();let r=s(e);if(!o&&Math.hypot(r.pointer.x-i.x-t.at.x,r.pointer.y-i.y-t.at.y)<3)return;o=!0,n.classList.add(`dragging`),n.style.left=r.corner.x+`px`,n.style.top=r.corner.y+`px`;let c=_(r.pointer,r.corner,t.view,t.bar),l=c.kind===`float`?null:c.kind;l!==a&&m(a=l)},u=e=>{if(r.removeEventListener(`pointermove`,l),r.removeEventListener(`pointerup`,u),r.removeEventListener(`pointercancel`,u),n.classList.remove(`dragging`),n.style.left=``,n.style.top=``,m(null),!o||e.type===`pointercancel`)return;let i=s(e);c(_(i.pointer,i.corner,t.view,t.bar))};r.addEventListener(`pointermove`,l),r.addEventListener(`pointerup`,u),r.addEventListener(`pointercancel`,u)},b=t=>{if(t.key===`Enter`||t.key===` `||t.key===`ContextMenu`||t.key===`F10`&&t.shiftKey){t.preventDefault(),t.stopPropagation();let e=t.currentTarget.getBoundingClientRect();return f({x:e.left,y:e.bottom+4})}let n=g(),r=n&&e(a,n.at,t.key,t.shiftKey);r&&n&&(t.preventDefault(),t.stopPropagation(),c(A(r,n.view,n.bar)))},x=e=>{i&&(e.preventDefault(),f({x:e.clientX,y:e.clientY}))},[S,C]=(0,J.useState)(!1),[T,E]=(0,J.useState)(!1),[O,ee]=(0,J.useState)(()=>te(!!t.touch)),[M,ne]=(0,J.useState)(!1),[N,P]=(0,J.useState)(null),re=o(),ie=(0,J.useRef)(null),[ae,oe]=(0,J.useState)(null),se=(0,J.useRef)(null),ce=()=>{se.current!==null&&window.clearTimeout(se.current),se.current=null,oe(null)};(0,J.useEffect)(()=>ce,[]);let le=(e,t)=>{ce();let n=t.closest(`.sketch-tools`);if(!n)return;let r=t.getBoundingClientRect(),i=n.getBoundingClientRect(),a=n.classList.contains(`dock-top`),o=n.classList.contains(`dock-right`);se.current=window.setTimeout(()=>oe(a?{tool:e,top:r.bottom-i.top+8,left:Math.max(0,r.left-i.left)}:{tool:e,top:Math.max(0,r.top-i.top-24),left:o?Math.max(0,r.left-i.left-250):r.right-i.left+10}),350)},ue=(e,n=!1)=>{ee(e),ne(n),t.onTool(e);let r=t.draft?.b&&!t.draft.offset&&t.draft.target.kind===`face`;e!==O&&!(e===`push`&&r)&&t.setDraft(null)};(0,J.useEffect)(()=>{if(!N)return;let e=()=>P(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[N]);let I=(e,t,n)=>P({tool:e,x:t,y:n});(0,J.useEffect)(()=>{if(t.touch||!Tu())return;let e=null,n=()=>{e=h.current?.closest(`.room-3d`)?.querySelector(`canvas`)??null;let t=h.current?.querySelectorAll(`.sketch-tool-bar .sketch-icon svg`)[De.findIndex(e=>e.id===O)];e&&t&&(e.style.cursor=wu(O,t.innerHTML))};n();let r=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(r),e&&(e.style.cursor=``)}},[O,t.touch]);let de=(0,J.useRef)(ue);de.current=ue,(0,J.useEffect)(()=>{t.registerPick?.(e=>de.current(e))},[]);let[L,fe]=(0,J.useState)({width:Er(36),depth:Er(24),height:Er(30)}),[pe,me]=(0,J.useState)(Er(12)),[he,ge]=(0,J.useState)(1),[_e,ve]=(0,J.useState)(!0),[ye,xe]=(0,J.useState)(null),[Se,Ce]=(0,J.useState)(``),R=t.picked,we=R?{roomId:t.roomId,designId:R.id}:null,Te=(e,n,r)=>(0,Z.jsx)(j,{label:e,value:n,display:t.display,inputUnit:t.inputUnit,onCommit:r}),Oe=R?_r(fr(R.steps)):null,ke=Oe?_e?Oe.x1-Oe.x0:Oe.y1-Oe.y0:0,Ae=ye??ke,je=(e,n)=>we&&R&&t.run({name:`design.move`,inputs:{...we,x:R.at.x+e,y:R.at.y+n}}),Me=R?.component?t.designs.filter(e=>e.component===R.component).length:1,Pe=Fu(),Fe=Mu(Gu),Ie=Mu(qu),Le=Zu(O,t.draft,R,Me,t.touch,Pe,Fe,Ie),z=M||O===`name`;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{ref:h,className:`sketch-tools${i?` dock-${a.kind}`:``}`,style:i&&a.kind===`float`?{left:a.x,top:a.y}:void 0,children:[(0,Z.jsx)($u,{phone:t.phone,end:(0,Z.jsxs)(Z.Fragment,{children:[!!t.more?.length&&(0,Z.jsx)(yu,{items:t.more}),t.onDone&&(0,Z.jsx)(`button`,{className:`sketch-done`,onClick:t.onDone,title:`Back to the room and its cabinets`,children:`Done`})]}),children:(0,Z.jsxs)(`div`,{className:`sketch-tool-bar`,role:`toolbar`,"aria-label":`Sketchpad tools`,...i?{"aria-orientation":a.kind===`top`?`horizontal`:`vertical`,onContextMenu:e=>e.target===e.currentTarget&&x(e)}:{},children:[i&&(0,Z.jsx)(`button`,{className:`tool-grip`,"aria-label":`Move the tool bar`,"aria-haspopup":`menu`,"aria-expanded":!!l,title:`Drag to move the tool bar; drop it by the left, right or top edge to dock it there. Arrow keys nudge it; right-click or Enter for Dock left, right, top or Float`,onPointerDown:y,onKeyDown:b,onContextMenu:x,children:(0,Z.jsx)(q,{name:`grip`,size:16})}),De.map(e=>(0,Z.jsxs)(`button`,{className:O===e.id?`on`:``,"aria-pressed":O===e.id,disabled:e.needs&&!R,onClick:()=>(ce(),ue(e.id)),onPointerEnter:t=>t.pointerType===`mouse`&&le(e.id,t.currentTarget),onContextMenu:t=>{t.preventDefault(),ce(),I(e.id,t.clientX,t.clientY)},onPointerDown:t=>{if(t.pointerType!==`touch`)return;let{clientX:n,clientY:r}=t;ie.current=window.setTimeout(()=>I(e.id,n,r),550)},onPointerUp:()=>ie.current!==null&&(window.clearTimeout(ie.current),ie.current=null),onPointerLeave:()=>{ce(),ie.current!==null&&(window.clearTimeout(ie.current),ie.current=null)},"aria-description":e.tip,children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(q,{name:e.icon,size:20})}),(0,Z.jsx)(`span`,{className:`sketch-label`,children:e.label}),be[e.id]&&(0,Z.jsx)(`kbd`,{className:`sketch-key`,"aria-label":`key ${be[e.id]}`,children:be[e.id]})]},e.id)),(0,Z.jsxs)(`button`,{className:`sketch-sizes-button${S?` on`:``}`,"aria-pressed":S,onClick:()=>(C(!S),E(!1)),title:`Named sizes: leg = 28, then type leg wherever a size goes`,children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(q,{name:`sizes`,size:20})}),(0,Z.jsxs)(`span`,{className:`sketch-label`,children:[`Sizes`,t.sizes?.length?` (${t.sizes.length})`:``]})]}),!!t.dims?.length&&(0,Z.jsxs)(`button`,{className:`sketch-sizes-button${T?` on`:``}`,"aria-pressed":T,onClick:()=>(E(!T),C(!1)),title:`The dimensions on the model: what each reads; take one away`,children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(q,{name:`dims`,size:20})}),(0,Z.jsxs)(`span`,{className:`sketch-label`,children:[`Dims (`,t.dims.length,`)`]})]})]})}),(0,Z.jsxs)(`p`,{className:`sketch-hint`,children:[(0,Z.jsx)(`strong`,{children:De.find(e=>e.id===O)?.label??``}),` `,Le]}),t.below,p&&(0,Z.jsx)(`div`,{className:`dock-landing ${p}`,"aria-hidden":`true`}),l&&(0,Z.jsxs)(`div`,{className:`sketch-menu dock-menu`,role:`menu`,"aria-label":`Where the tool bar goes`,style:{position:`fixed`,left:l.x,top:l.y},children:[d.map(e=>(0,Z.jsx)(`button`,{role:`menuitemradio`,"aria-checked":a.kind===e.kind,onClick:()=>v(e.kind),children:e.label},e.kind)),(0,Z.jsx)(`button`,{role:`menuitem`,className:`line`,onClick:()=>(f(null),c(u)),children:`Put the tool bar back`})]}),ae&&!N&&(()=>{let e=De.find(e=>e.id===ae.tool),n=[e.needs&&!R?`Pick a shape first.`:``,Xu.has(e.id)?`${t.touch?`Press and hold`:`Right-click`}: Enter dimensions.`:``].filter(Boolean).join(` `);return(0,Z.jsx)(vu,{tool:e.id,label:e.label,keyName:be[e.id],top:ae.top,left:ae.left,more:n||void 0})})(),T&&(0,Z.jsx)(lu,{dims:t.dims??[],onRemove:e=>t.run({name:`dim.remove`,inputs:{roomId:t.roomId,dimId:e}}),onClose:()=>E(!1)}),S&&(0,Z.jsx)(cu,{sizes:t.sizes??[],display:t.display,inputUnit:t.inputUnit,run:t.run,onClose:()=>C(!1)}),N&&(0,Z.jsxs)(`div`,{className:`sketch-menu`,role:`menu`,style:{left:N.x,top:N.y},onPointerDown:e=>e.stopPropagation(),children:[Xu.has(N.tool)&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>{ue(N.tool,!0),P(null)},children:`Enter dimensions…`}),N.tool===O&&M&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(ne(!1),P(null)),children:`Hide dimensions`}),(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":re,className:`line`,onClick:()=>(w(re).run(),P(null)),children:w(re).label.replace(`✓ `,``)}),N.tool===`tape`&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(t.run({name:`guide.clear`,inputs:{roomId:t.roomId}}),P(null)),children:`Take away the guide lines`}),!Xu.has(N.tool)&&N.tool!==`tape`&&(0,Z.jsx)(`span`,{className:`muted small`,children:`No dimensions for this one: just use it.`})]}),z&&!S&&!T&&(0,Z.jsxs)(`div`,{className:`sketch-tool-panel`,children:[M&&(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:()=>ne(!1),title:`Hide the dimensions (${t.touch?`press and hold`:`right-click`} the tool to bring them back)`,children:`Hide`}),O===`select`&&(0,Z.jsx)(`p`,{className:`muted small`,children:R?`${R.name} is picked. Click a face of it to push or pull, or another shape to pick it.`:`Click a shape to pick it.`}),O===`box`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A new box`}),Te(`Width`,L.width,e=>fe({...L,width:e})),Te(`Depth`,L.depth,e=>fe({...L,depth:e})),Te(`Height`,L.height,e=>fe({...L,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>t.onNewBox(L.width,L.depth,L.height),children:`Draw it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`It stands in the room; Move puts it where you want it.`})]}),O===`rect`&&!t.draft&&M&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A box of exact size`}),Te(`Width`,L.width,e=>fe({...L,width:e})),Te(`Depth`,L.depth,e=>fe({...L,depth:e})),Te(`Height`,L.height,e=>fe({...L,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>t.onNewBox(L.width,L.depth,L.height),children:`Make it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Or draw on a face or the floor and type the size: 12,6 Enter.`})]}),O===`circle`&&!t.draft&&M&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A cylinder of exact size`}),Te(`Diameter`,L.width,e=>fe({...L,width:e})),Te(`Height`,L.height,e=>fe({...L,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>t.onNewBox(L.width,L.width,L.height,!0),children:`Make it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Or click a face for the center and type the diameter: 3 Enter.`})]}),O===`rect`&&(t.draft||!M)&&(0,Z.jsx)(nu,{roomId:t.roomId,draft:t.draft,designs:t.designs,display:t.display,inputUnit:t.inputUnit,run:t.run,setDraft:t.setDraft,onAddAt:t.onAddAt,onPushed:t.onPushed}),O===`line`&&(0,Z.jsx)(su,{roomId:t.roomId,draft:t.draft,designs:t.designs,display:t.display,inputUnit:t.inputUnit,run:t.run,setDraft:t.setDraft,onAddShape:t.onAddShape,onPushed:t.onPushed}),O===`circle`&&(t.draft||!M)&&(0,Z.jsx)(ou,{roomId:t.roomId,draft:t.draft,designs:t.designs,display:t.display,inputUnit:t.inputUnit,run:t.run,setDraft:t.setDraft,onAddAt:t.onAddAt,onPushed:t.onPushed}),O===`push`&&(0,Z.jsx)(`p`,{className:`muted small`,children:R?`Click a face of ${R.name} in 3D. Its card on the right pushes it out or pulls it in by what you type.`:`Pick a shape first.`}),O===`move`&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Press on a shape and drag it, or click it, move, click again. Grabbed by a corner it can be dropped on another shape's corner, exactly. It goes square along red (→) or green (←) near square, or held there by the arrow key. Type a distance and Enter. `,(0,Z.jsx)(`strong`,{children:`Ctrl`}),` makes it a copy; then type `,(0,Z.jsx)(`strong`,{children:`x4`}),` and Enter for a row of 4.`]}),O===`rotate`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a shape and turn it about its middle (15° steps), click again to set it; or type an angle and Enter.`}),R&&we&&(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsxs)(`button`,{onClick:()=>t.run({name:`design.move`,inputs:{...we,...er(R,R.at.angle+90)}}),children:[(0,Z.jsx)(q,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{onClick:()=>t.run({name:`design.move`,inputs:{...we,...er(R,R.at.angle-90)}}),children:[`90° `,(0,Z.jsx)(q,{name:`rotate`})]})]})]}),O===`move`&&R&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Nudge `,R.name]}),Te(`By`,pe,me),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsxs)(`button`,{onClick:()=>je(-pe,0),title:`Toward wall 1's left end`,children:[(0,Z.jsx)(q,{name:`left`}),` Left`]}),(0,Z.jsxs)(`button`,{onClick:()=>je(pe,0),title:`Toward wall 1's right end`,children:[`Right `,(0,Z.jsx)(q,{name:`right`})]}),(0,Z.jsxs)(`button`,{onClick:()=>je(0,-pe),title:`Toward wall 1`,children:[(0,Z.jsx)(q,{name:`up`}),` Back`]}),(0,Z.jsxs)(`button`,{onClick:()=>je(0,pe),title:`Out into the room`,children:[`Out `,(0,Z.jsx)(q,{name:`down`})]})]})]}),O===`copy`&&R&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Copies of `,R.name]}),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`How many`}),(0,Z.jsx)(`input`,{type:`number`,min:1,max:50,value:he,onChange:e=>ge(Math.max(1,Math.min(50,Math.round(Number(e.target.value)||1))))})]}),(0,Z.jsxs)(`div`,{className:`sketch-choice`,role:`radiogroup`,"aria-label":`Which way`,children:[(0,Z.jsx)(`button`,{className:_e?`on`:``,"aria-pressed":_e,onClick:()=>ve(!0),children:`Along the wall`}),(0,Z.jsx)(`button`,{className:_e?``:`on`,"aria-pressed":!_e,onClick:()=>ve(!1),children:`Out into the room`})]}),Te(`Apart (start to start)`,Ae,xe),ye!==null&&ye!==ke&&(0,Z.jsx)(`button`,{className:`link`,onClick:()=>xe(null),children:`Side by side, touching`}),(0,Z.jsxs)(`button`,{className:`primary`,onClick:()=>we&&t.run({name:`design.copy`,inputs:{...we,count:he,dx:_e?Ae:0,dy:_e?0:Ae}}),children:[`Make `,he===1?`a copy`:`${he} copies`]})]}),O===`name`&&R&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Name `,R.name]}),(0,Z.jsx)(`input`,{"aria-label":`New name`,value:Se,placeholder:R.name,onChange:e=>Ce(e.target.value),onKeyDown:e=>e.key===`Enter`&&Se.trim()&&(t.run({name:`design.rename`,inputs:{...we,name:Se}}),Ce(``))}),(0,Z.jsx)(`button`,{disabled:!Se.trim(),onClick:()=>(t.run({name:`design.rename`,inputs:{...we,name:Se}}),Ce(``)),children:`Name it`})]}),O===`delete`&&R&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Take `,R.name,` away?`]}),(0,Z.jsxs)(`button`,{className:`danger`,onClick:()=>{t.run({name:`design.remove`,inputs:we}),t.onUnpick(),ue(`select`)},children:[`Delete `,R.name]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Undo brings it back.`})]}),(O===`copy`||O===`name`||O===`delete`)&&!R&&(0,Z.jsx)(`p`,{className:`muted small`,children:`Pick a shape first: click it in 3D.`})]})]}),(0,Z.jsxs)(`div`,{className:`sketch-status`,role:`status`,children:[Le,(0,Z.jsx)(`span`,{className:`sketch-status-more`,children:t.touch?` · Press and hold a tool to enter dimensions`:` · Right-click a tool to enter dimensions · type leg = 28 to name a size`})]})]})}var Xu=new Set([`box`,`line`,`rect`,`circle`,`move`,`rotate`,`copy`,`delete`]);function Zu(e,t,n,r=1,i=!1,a=`flat`,o=null,s=null){if(s&&!t&&(e===`move`||e===`copy`))return s.endsWith(`.`)?s:`${s}.`;if(o&&!t&&!i&&Hu.has(e))return Ku(e,o);let c=Qu(e,t,n,r)??``;return!i&&Lu.has(e)&&!t&&(c=`${c} ${zu(a)}.`),i&&e===`push`&&!t?`Press on a face and drag it out or in; or tap it, key in how far and Enter (−1 pulls it in).`:i?c.replace(/Shift-click adds more/g,`Pick more adds more`).replace(/Ctrl: a mirrored copy/g,`Copy on the pad: a mirrored copy`).replace(/Ctrl makes (a )?copy/g,`Copy on the pad makes a copy`).replace(/Right-click/g,`Press and hold`).replace(/right-click/g,`press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/the mouse/g,`your finger`):c}function Qu(e,t,n,r){let i=!!t?.b;if(t?.target.kind===`floor`&&t.target.stand){let e=t.target.stand.axis===`y`?`front`:`side`;return i?`Standing up, facing the ${e}: pull it out to its thickness and click, or type how thick and Enter (3/4). It's a new piece.`:t.shape===`line`?`Standing up, facing the ${e}: click point to point (A for an arc), close it on the first point.`:`Standing up, facing the ${e}: click the other corner, or type the size and Enter: 12,6`}if(i&&t.depth&&t.target.kind===`face`&&!t.whole){let e=Eu(t,t.depth,!!t.apart),r=n?_r(fr(n.steps)):null,i=t.target.face.axis,a=r?i===`x`?r.x1-r.x0:i===`y`?r.y1-r.y0:r.z1-r.z0:void 0;return`${Ou(e,n?.name??`the piece`,a)}. Click to set it, or type how far and Enter.`}let a=t?.target.kind===`floor`,o=a?`The shape is closed and flat. Move up and click to give it height, or type the height and Enter (3/4).`:`The shape is closed. Move out or in and click, or type how far and Enter (1, or −1 to pull in).`,s=a?`Raise it with the mouse and click, or type its height and Enter (30)`:E()||e===`push`?`Push it out or pull it in with the mouse and click, or type how far and Enter (1, or −1 to pull in)`:`Pick Push/Pull (P) and move it out or in, or type how far and Enter (1, or −1 to pull in)`;switch(e){case`select`:return n&&r>1?`${n.name} is one of ${r} linked copies (the light blue ones): change its shape and they all change. Right-click it for more.`:n?`${n.name} is picked. Delete takes it away; P pushes or pulls a face; right-click it for Enter dimensions, a name or a component.`:`Click a shape to pick it; Shift-click adds more; drag a box on the empty floor to pick everything in it. Right-click to name, group, turn or delete.`;case`box`:return i&&t?.piece?`Pull the new piece out from the face with the mouse and click, or type how far and Enter: 16. Type 3/4,3 and Enter to change its footprint.`:i?`${s}. Type 36,24 and Enter to change its footprint.`:t?`Click the other corner (or let go), or type the size and Enter: 36,24`:`Box makes a new piece: press on the floor or any face of a shape and drag the box's footprint (or click one corner, then the other). Rectangle shapes the piece you draw on.`;case`rect`:return i?`${s}. Type 12,6 and Enter to change its size, or @3/4,2 to place it from the edges.`:t?`Click the other corner (or let go), or type the size and Enter: 12,6`:`Press on a face (or the floor) and drag a rectangle, or click one corner, then the other. Pushing or pulling it shapes that piece; Box makes a new one.`;case`circle`:return i?`${s}. Type ⌀3 and Enter to change its size.`:t?`Click the edge (or let go), or type the diameter and Enter: 3`:`Press on a face (or the floor) for the center and drag out the circle; it snaps to centers and middles.`;case`arc`:return i?o+` r1 rounds the corners; Backspace opens it again.`:t?.arcEnd?`Move to bulge it and click, or type how far it bulges (r6 for its radius) and Enter.`:t?`Click the arc's end · A switches to straight sides · click the first point (or Enter) to close · Backspace takes a point back`:`Click where the arc starts, on a face or the floor.`;case`line`:return i?o+` r1 rounds the corners; Backspace opens it again.`:t?`Click the next point · → ← ↑ hold it red, green, blue · type a length and Enter · click the first point (or Enter) to close · Backspace takes a point back`:`Click point to point on a face (or the floor); close the shape on the first point.`;case`push`:return i?`${s}.`:n?`Click a face of ${n.name}, then push or pull it on its card.`:`Click a face of a shape.`;case`offset`:return t?.offset?`Type how far in and Enter: 3/4 (Esc to pick another face).`:t?`Push it out or pull it in with the mouse and click, or type how far and Enter (−1 pulls it in).`:`Click a face of a shape, then type how far in from its edges.`;case`follow`:return`Draw the profile (Line or Arc), press W, then click the edges of a face (its middle for all round) and Enter. d1 and Enter: a round rod.`;case`edge`:return`Move along a shape: its edges light up. Click one (or the middle of a face for all four), then type the size and Enter: 1/4 for a round-over, c1/4 for a chamfer (Enter alone: the last size).`;case`move`:return`Press on a shape and drag it (or click, move, click). Drop it on another shape's corner to butt them up: it stays held there (its chip lets go). → ← hold red, green · type a distance (or across,out,up: 18,0,30) and Enter · Ctrl makes a copy.`;case`copy`:return`Press on a shape and drag the copy away (or click, move, click). Then type x4 and Enter for a row of 4.`;case`rotate`:return`Click a shape and swing it about its middle (15° steps), click to set; or type an angle and Enter.`;case`mirror`:return n?`Click a face to mirror across it, or press → ← ↑ and click a point (red, green, blue). Enter after an arrow flips it where it stands. Ctrl: a mirrored copy.`:`Click a shape to pick it, then click what to mirror it across.`;case`scale`:return n?`Drag a corner (the opposite one stays put). → wide ← deep ↑ tall holds it to one way. Or type a factor (1.5) or a size (30") and Enter.`:`Click a shape to pick it, then drag one of its corners.`;case`dim`:return`Click two points, then move to pull the line out and click. Click a distance to pick it; Delete takes it away.`;case`tape`:return`Click two points to read the distance. Or click a point (an edge), move the way you mean, type a distance and Enter for a guide line there. Right-click Tape to take the guides away.`;case`section`:return`Click a face to cut the view there, parallel to it. Drag to move the cut, or type how far in and Enter (1/2). X again turns it off.`;case`name`:return n?`Type a new name for ${n.name}.`:`Click a shape to name it.`;case`delete`:return`Click a shape to take it away. Undo brings it back.`}}function $u(e){return e.phone?(0,Z.jsxs)(`div`,{className:`sketch-strip`,children:[e.children,(0,Z.jsx)(`div`,{className:`sketch-strip-end`,children:e.end})]}):(0,Z.jsx)(Z.Fragment,{children:e.children})}function ed(e,t){return t===`depth`?e===`dowels`?`Hole depth, each side`:e===`pocket`?`Pocket depth`:e===`screws`?`Pilot depth into the end`:`Depth`:t===`diameter`?e===`dowels`?`Dowel diameter`:e===`pocket`?`Pocket hole`:`Pilot hole`:{length:`Tenon length`,thickness:`Tenon thickness`,shoulder:`Shoulder, each side`,spacing:`No farther apart than`,inset:e===`pocket`?`In from the end and the joint`:`In from each end`}[t]??t}function td(e){let t=e.crossing,n={roomId:e.roomId,designId:t.receiver.id,joints:[t.joints[0].id,t.joints[1].id]},r=t=>{e.run(t),e.onDone()};return(0,Z.jsxs)(`div`,{className:`join-crossing`,children:[(0,Z.jsxs)(`span`,{className:`small`,children:[(0,Z.jsx)(q,{name:`warn`,size:14}),` `,Ve(t),`.`]}),(0,Z.jsxs)(`div`,{className:`join-way`,children:[!t.mitered&&(0,Z.jsx)(`button`,{title:`Cut each tenon's end at 45° where the two meet`,onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`miter`}}),children:`Miter the ends`}),t.shorter&&(0,Z.jsx)(`button`,{onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`shorten`}}),children:b(t.shorter)}),t.offset&&!t.mitered&&(0,Z.jsx)(`button`,{onClick:()=>r({name:`design.move`,inputs:{roomId:e.roomId,designId:t.offset.designId,z:Math.round((t.offset.from+t.offset.dz)*1e6)/1e6}}),children:Be(t.offset)})]})]})}function nd(e,t,n,r){if(n.receiverSteps.length===0)return``;let i=n.contact.receiver.id===e.id?e:t,a={id:`preview`,type:`tenon`,role:`receiver`,with:n.contact.inserted.id,partner:n.contact.inserted.name,sizes:{},words:``},o={...i,steps:[...i.steps,...n.receiverSteps],joints:[...(i.joints??[]).filter(e=>e.with!==a.with),a]},s=P(r.map(e=>e.id===o.id?o:e)).find(e=>e.receiver.id===o.id&&e.joints.some(e=>e.id===`preview`))?.joints.find(e=>e.id!==`preview`);return s?`This tenon will cross ${s.partner}'s inside ${i.name}. Cut it, then miter or shorten them, or set one rail lower.`:``}function rd(e){let[t,n]=(0,J.useState)(!1),[r,i]=(0,J.useState)(e.startType),[a,o]=(0,J.useState)({}),{a:s,b:c}=e,l=An(s,c,t);if(typeof l==`string`)return(0,Z.jsx)(`p`,{className:`muted small`,children:l});let u=yn(l),d=r&&u.includes(r)?r:u[0],f=e.defaults(d,l.stock,l.into,a.diameter),p={...f.sizes,...a},m=Cn(s,c,d,p,`preview`,t),h=(s.joints??[]).find(e=>e.with===c.id),g=d===`tenon`&&typeof m!=`string`?nd(s,c,m,e.designs??[s,c]):``;return(0,Z.jsxs)(`div`,{className:`join-choices`,children:[(0,Z.jsx)(`div`,{className:`shape-menu-faces two`,children:u.map(e=>(0,Z.jsx)(`button`,{className:e===d?`on`:``,"aria-pressed":e===d,onClick:()=>{i(e),o({})},children:or[e]},e))}),(0,Z.jsxs)(`div`,{className:`join-way`,children:[(0,Z.jsxs)(`span`,{className:`small`,children:[l.inserted.name,` goes into `,l.receiver.name]}),(0,Z.jsx)(`button`,{onClick:()=>{n(!t),o({})},children:`Swap`})]}),pn[d].map(t=>(0,Z.jsx)(j,{label:ed(d,t),value:p[t],display:e.display,inputUnit:e.inputUnit,onCommit:e=>o(n=>({...n,[t]:e}))},`${d}-${t}`)),f.unconfirmed.length>0&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[(0,Z.jsx)(q,{name:`guess`,size:14}),` Starting sizes are guesses, not confirmed. Change them here, or for the whole job under Sketchpad joinery in the settings.`]}),typeof m==`string`?(0,Z.jsx)(`p`,{className:`field-error`,children:m}):(0,Z.jsxs)(`ul`,{className:`join-words small`,children:[(0,Z.jsxs)(`li`,{children:[m.contact.receiver.name,`: `,m.words.receiver]}),(0,Z.jsxs)(`li`,{children:[m.contact.inserted.name,`: `,m.words.inserted]}),f.hardware&&m.count>0&&(0,Z.jsxs)(`li`,{children:[`To buy: `,m.count,` × `,f.hardware]})]}),g&&(0,Z.jsxs)(`p`,{className:`join-crossing small`,children:[(0,Z.jsx)(q,{name:`warn`,size:14}),` `,g]}),h&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Already joined (`,or[h.type].toLowerCase(),`): this replaces it.`]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Joints are cut by hand: these pieces don't go to the CNC.`}),(0,Z.jsx)(`button`,{className:`primary`,disabled:typeof m==`string`,onClick:()=>{e.run({name:`design.joint`,inputs:{roomId:e.roomId,designIds:[s.id,c.id],type:d,sizes:p,...f.hardware?{hardware:f.hardware}:{},...t?{swap:!0}:{}}}),e.onDone()},children:`Cut the joint`})]})}function id(e){let t=e.design.joints??[];if(t.length===0)return null;let n=P(e.designs??[e.design]).filter(t=>t.receiver.id===e.design.id||t.joints.some(t=>t.with===e.design.id));return(0,Z.jsxs)(`div`,{className:`shape-menu-build join-list`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Joinery (cut by hand):`}),n.map(t=>(0,Z.jsx)(td,{roomId:e.roomId,crossing:t,run:e.run,onDone:e.onDone},`${t.receiver.id}-${t.joints[0].id}-${t.joints[1].id}`)),t.map(t=>(0,Z.jsxs)(`div`,{className:`join-way`,children:[(0,Z.jsx)(`span`,{className:`small`,children:t.words}),(0,Z.jsx)(`button`,{title:`Take the ${or[t.type].toLowerCase()} out of both pieces`,onClick:()=>{e.run({name:`design.unjoint`,inputs:{roomId:e.roomId,designId:e.design.id,joint:t.id}}),e.onDone()},children:`Take apart`})]},t.id))]})}function ad(e){let[t,n]=(0,J.useState)(!1);return t?(0,Z.jsx)(od,{...e}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>n(!0),title:`What it's made of (the cut list uses it), wood or paint, and which way the grain runs`,children:`Material and finish…`})}function od(e){let t=e.shapes[0],n={roomId:e.roomId,designIds:e.shapes.map(e=>e.id)},r=t=>e.run({name:`design.paint`,inputs:{...n,...t}}),i=e.shapes.length===1?e.face:null,a=i?t.faces?.[i]:void 0,o=t=>e.run({name:`design.paintFace`,inputs:{...n,face:i,...t}}),s=[...e.materials.values()].filter(e=>!e.bends),c=(e,t,n)=>(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:n}),(0,Z.jsxs)(`select`,{value:e,onChange:e=>t(e.target.value||null),children:[(0,Z.jsx)(`option`,{value:``,children:`None`}),ee.map(e=>(0,Z.jsx)(`option`,{value:Ie(e),children:Ie(e)},Ie(e)))]})]}),l=(e,t,n)=>(0,Z.jsxs)(`div`,{className:`look-woods`,role:`group`,"aria-label":n,children:[(0,Z.jsx)(`button`,{className:e?``:`on`,"aria-pressed":!e,onClick:()=>t(null),children:`No wood`}),ue.map(n=>(0,Z.jsxs)(`button`,{className:e===n.name?`on`:``,"aria-pressed":e===n.name,onClick:()=>t(n.name),children:[(0,Z.jsx)(`i`,{style:{background:n.swatch},"aria-hidden":`true`}),n.name]},n.name))]});return(0,Z.jsxs)(`div`,{className:`shape-menu-build look-menu`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Made of`}),(0,Z.jsxs)(`select`,{value:t.material??``,onChange:e=>r({material:e.target.value||null}),children:[(0,Z.jsx)(`option`,{value:``,children:`Chosen by its size`}),s.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),l(t.finish?.wood,e=>r({wood:e}),`Wood`),c(t.finish?.paint??``,e=>r({paint:e}),`Paint`),(0,Z.jsx)(`button`,{"aria-pressed":!!t.grainTurn,className:t.grainTurn?`on`:``,onClick:()=>r({grainTurn:!t.grainTurn}),title:`The grain runs the long way; turned, it runs across`,children:`Turn the grain`}),i&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`span`,{className:`muted small`,children:[`Just the face you clicked (`,i,`):`]}),l(a?.wood,e=>o({wood:e}),`${i} face wood`),c(a?.paint??``,e=>o({paint:e}),`Face paint`),(0,Z.jsx)(`button`,{"aria-pressed":!!a?.band,className:a?.band?`on`:``,onClick:()=>o({band:!a?.band}),children:`Edgeband this face`})]})]})}var sd={combine:`Combine`,subtract:`Subtract`,intersect:`Intersect`},cd={combine:`One solid of them all`,subtract:`Cut the others out of it`,intersect:`Keep only where they overlap`};function ld(e){let t=e.picked.map(t=>e.designs.find(e=>e.id===t)).filter(e=>!!e),[n,r]=(0,J.useState)(t[0]?.id??``),[i,a]=(0,J.useState)(!1);if(t.length<2)return null;let o=t=>e.act({name:`design.solid`,inputs:{roomId:e.roomId,designIds:[n,...e.picked.filter(e=>e!==n)],op:t,...i?{keep:!0}:{}}});return(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Result is`}),(0,Z.jsx)(`select`,{"aria-label":`Which shape is kept, and cut from`,value:n,onChange:e=>r(e.target.value),children:t.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Z.jsxs)(`label`,{className:`check`,children:[(0,Z.jsx)(`input`,{type:`checkbox`,checked:i,onChange:e=>a(e.target.checked)}),` Keep the others too`]}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:ur.map(e=>(0,Z.jsx)(`button`,{title:cd[e],onClick:()=>o(e),children:sd[e]},e))})]})}function ud(e){let[t,n]=(0,J.useState)(null),[r,i]=(0,J.useState)(Er(1)),a=e.design,o=a.steps.flatMap((e,t)=>e.kind===`solid`?[{s:e,i:t}]:[]);if(!o.length)return null;let s=(t,n)=>e.run({name:`design.setSolid`,inputs:{roomId:e.roomId,designId:a.id,step:t,...n}});return(0,Z.jsx)(`div`,{className:`shape-menu-build`,children:o.map(({s:o,i:c})=>(0,Z.jsxs)(`div`,{className:`solid-step`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:rr(o)}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:ur.map(e=>(0,Z.jsx)(`button`,{className:o.op===e?`on`:``,"aria-pressed":o.op===e,title:cd[e],onClick:()=>o.op!==e&&s(c,{op:e}),children:sd[e]},e))}),e.display&&e.inputUnit&&o.pieces.map((a,o)=>{let l=`${c}.${o}`,u=a.steps[0],d=u?.kind===`block`&&!u.poly&&!u.sweep?u:null,f=(t,n,r)=>(0,Z.jsx)(j,{label:t,value:r,display:e.display,inputUnit:e.inputUnit,onCommit:e=>s(c,{piece:o,[n]:e,...d?.round&&n===`width`?{depth:e}:{}})});return t===l?(0,Z.jsxs)(`div`,{className:`solid-piece`,children:[(0,Z.jsx)(`strong`,{className:`small`,children:a.name}),d&&f(d.round?`Across`:`Width`,`width`,d.width),d&&!d.round&&f(`Depth`,`depth`,d.depth),d&&f(`Height`,`height`,d.height),(0,Z.jsx)(j,{label:`Move it by`,value:r,display:e.display,inputUnit:e.inputUnit,onCommit:i}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Z.jsxs)(`button`,{onClick:()=>s(c,{piece:o,dx:-r}),title:`Toward wall 1's left end`,children:[(0,Z.jsx)(q,{name:`left`}),` Left`]}),(0,Z.jsxs)(`button`,{onClick:()=>s(c,{piece:o,dx:r}),title:`Toward wall 1's right end`,children:[`Right `,(0,Z.jsx)(q,{name:`right`})]}),(0,Z.jsxs)(`button`,{onClick:()=>s(c,{piece:o,dy:-r}),title:`Toward wall 1`,children:[(0,Z.jsx)(q,{name:`up`}),` Back`]}),(0,Z.jsxs)(`button`,{onClick:()=>s(c,{piece:o,dy:r}),title:`Out into the room`,children:[`Out `,(0,Z.jsx)(q,{name:`down`})]}),(0,Z.jsx)(`button`,{onClick:()=>s(c,{piece:o,dz:r}),children:`Up`}),(0,Z.jsx)(`button`,{onClick:()=>s(c,{piece:o,dz:-r}),children:`Down`})]})]},l):(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>n(l),children:[`Move or size `,a.name,`…`]},l)}),(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.run({name:`design.takeApart`,inputs:{roomId:e.roomId,designId:a.id,step:c}}),e.onDone()),title:`Take this step off: the shapes that went into it come back`,children:`Take apart`})]},c))})}var dd=[`x`,`y`,`z`];function fd(e){let t=e[0];if(!t)return null;let n=[];for(let r of e){let e=_r(fr(hr(r.steps)));if(e)for(let i of[e.x0,e.x1])for(let a of[e.y0,e.y1])for(let o of[e.z0,e.z1])n.push(xr(t,Xn(r,{x:i,y:a,z:o})))}if(!n.length)return null;let r={x:Math.min(...n.map(e=>e.x)),y:Math.min(...n.map(e=>e.y)),z:Math.min(...n.map(e=>e.z))},i={x:Math.max(...n.map(e=>e.x)),y:Math.max(...n.map(e=>e.y)),z:Math.max(...n.map(e=>e.z))};return{corners:Array.from({length:8},(e,n)=>Xn(t,{x:n&1?i.x:r.x,y:n&2?i.y:r.y,z:n&4?i.z:r.z})),size:{x:i.x-r.x,y:i.y-r.y,z:i.z-r.z},first:t}}var pd=e=>7-e;function md(e,t){let n=e.flatMap(e=>fd([e])?.corners??[]);if(!n.length)return null;let r=(Math.min(...n.map(e=>e[t]))+Math.max(...n.map(e=>e[t])))/2;return{n:{x:0,y:0,z:0,[t]:1},d:Math.round(r*1e6)/1e6}}function hd(e,t,n,r){let i=e.split(`,`).map(e=>e.trim());if(i.length!==1&&i.length!==3)return{ok:!1,error:`One number, or three: wide,deep,tall`};let a=(e,n)=>{let i=/^(\d+(\.\d*)?|\.\d+)\s*(%?)$/.exec(e);if(i)return Number(i[1])/(i[3]?100:1);if(!n)return`A size needs a direction: press → (wide), ← (deep) or ↑ (tall) first. A plain number (1.5) scales evenly.`;let a=r(e);return a.ok?t[n]>0?a.mm/t[n]:`There's nothing that way to scale.`:a.error},o={x:1,y:1,z:1};if(i.length===3)for(let[e,t]of i.entries()){if(!t)continue;let n=a(t,dd[e]);if(typeof n==`string`)return{ok:!1,error:n};o[dd[e]]=n}else{if(!i[0])return{ok:!1,error:`Type a factor (1.5) or a size (30").`};let e=a(i[0],n);if(typeof e==`string`)return{ok:!1,error:e};o=n?{...o,[n]:e}:{x:e,y:e,z:e}}return Object.values(o).some(e=>!(e>=.01&&e<=100))?{ok:!1,error:`That's a factor from 0.01 to 100.`}:{ok:!0,fx:o.x,fy:o.y,fz:o.z}}var gd=e=>String(Math.round(e*1e3)/1e3);function _d(e,t,n){let r=`${n(t.x*e.fx)} wide × ${n(t.y*e.fy)} deep × ${n(t.z*e.fz)} tall`;return Math.abs(e.fx-e.fy)<1e-9&&Math.abs(e.fy-e.fz)<1e-9?`× ${gd(e.fx)}: ${r}`:r}function vd(e){let t=e.design,[r,i]=(0,J.useState)(!1),[a,o]=(0,J.useState)(t.group??t.name),s={roomId:e.roomId,designId:t.id},[c,l]=(0,J.useState)(!1),[u,d]=(0,J.useState)(t.name),[f,p]=(0,J.useState)(!1),[m,h]=(0,J.useState)(t.build?.materialId??e.sheets?.[0]?.id??``),[g,_]=(0,J.useState)(t.build?[...t.build.open]:[`front`]),[v,b]=(0,J.useState)(t.build?.corners??`butt`),x=t.steps.every((e,t)=>t===0||e.kind===`sweep`)&&t.steps[0].kind===`block`&&!t.steps[0].round&&!t.steps[0].poly&&!t.steps[0].sweep,S=t=>{e.run(t),e.onClose()},C=e.materials?I(t,e.materials,e.designs):null;return e.picked&&e.picked.length>1?(0,Z.jsx)(Sd,{...e,picked:e.picked,designs:e.designs??[],act:S}):(0,Z.jsxs)(`div`,{className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Z.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Z.jsx)(`strong`,{children:t.name}),t.component&&(0,Z.jsxs)(`span`,{className:`muted small`,children:[` · `,e.linked>1?`one of ${e.linked} linked copies`:`a component`]})]}),e.onDimensions&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>{e.onDimensions(),e.onClose()},children:`Enter dimensions…`}),c?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:n=>{n.preventDefault(),u.trim()&&u.trim()!==t.name?S({name:`design.rename`,inputs:{...s,name:u}}):e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name`,autoFocus:!0,value:u,onChange:e=>d(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Name it`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>l(!0),children:`Name…`}),t.follows&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Keeps up with its named sizes: `,Rn(t.follows),`.`]}),(0,Z.jsx)(id,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.designs?{designs:e.designs}:{}}),(0,Z.jsx)(ud,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.join?{display:e.join.display,inputUnit:e.join.inputUnit}:{}}),e.materials&&(0,Z.jsx)(ad,{roomId:e.roomId,shapes:[t],materials:e.materials,face:e.face??null,run:e.run}),e.materials&&(t.cnc||!C)&&(0,Z.jsxs)(`button`,{role:`menuitemcheckbox`,"aria-checked":!!t.cnc,onClick:()=>S({name:`design.confirmCnc`,inputs:{...s,on:!t.cnc}}),title:`Cut on the sheet with the cabinet parts: its outline, and the holes, pockets, dados and rabbets drawn on one face. Air-cut it first.`,children:[t.cnc?(0,Z.jsx)(q,{name:`checked`}):(0,Z.jsx)(q,{name:`unchecked`}),` Cut this on the CNC`]}),C&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[t.cnc?`Ticked, but cut by hand`:`Cut by hand, not on the CNC`,`: `,C,`.`]}),e.onSaveToLibrary&&(r?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),a.trim()&&e.onSaveToLibrary(a),e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:a,onChange:e=>o(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>i(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),t.component?(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.makeUnique`,inputs:s}),title:`Cut this one loose: change it without changing the others`,children:`Make unique`}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.makeComponent`,inputs:s}),title:`Its copies stay linked: change the shape of one and they all change`,children:`Make component`}),e.sheets&&e.sheets.length>0&&x&&(f?(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Made of`}),(0,Z.jsx)(`select`,{value:m,onChange:e=>h(e.target.value),children:e.sheets.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Left open (tap to change):`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:vr.map(e=>(0,Z.jsx)(`button`,{className:g.includes(e)?`on`:``,"aria-pressed":g.includes(e),onClick:()=>_(g.includes(e)?g.filter(t=>t!==e):[...g,e]),children:e},e))}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Corners:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces two`,children:[`butt`,`mitered`].map(e=>(0,Z.jsx)(`button`,{className:v===e?`on`:``,"aria-pressed":v===e,onClick:()=>b(e),children:e},e))}),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>S({name:`design.build`,inputs:{...s,materialId:m,open:g,corners:v}}),children:`Build it of panels`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>p(!0),title:`Turn it into panels of a sheet you have, on the cut list (Make It Buildable)`,children:t.build?`Change its panels…`:`Make it buildable…`})),t.build&&!f&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.build`,inputs:{...s,materialId:null}}),children:`A solid shape again`}),(0,Z.jsx)(yd,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`this`}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.move`,inputs:{...s,...er(t,t.at.angle+90)}}),children:[`Turn `,(0,Z.jsx)(q,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.move`,inputs:{...s,...er(t,t.at.angle-90)}}),children:[`Turn 90° `,(0,Z.jsx)(q,{name:`rotate`})]}),(0,Z.jsx)(xd,{roomId:e.roomId,shapes:[t],act:S,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(e=>e!==`dxf`||!!n(t)).map(t=>(0,Z.jsx)(`button`,{title:ze[t],onClick:()=>(e.onExport(t),e.onClose()),children:y(t)},t))})]}),(0,Z.jsx)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.remove`,inputs:s}),e.onRemoved(),e.onClose()},children:`Delete`})]})}function yd(e){return(0,Z.jsxs)(Z.Fragment,{children:[e.seeThrough&&(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":e.seeThrough.on,onClick:()=>(e.seeThrough.toggle(),e.onClose()),title:e.seeThrough.on?`Draw it solid again`:`Draw it faint, edges and all, to see inside it and behind it. Clicks go through it. Only the view: nothing changes`,children:e.seeThrough.on?`Solid again`:`See through`}),e.onHide&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onHide(),e.onClose()),title:`Out of sight for now. Still in the job and on the cut list`,children:`Hide`}),e.onShowOnly&&(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>(e.onShowOnly(),e.onClose()),title:`Everything else out of sight for now: the other shapes, the walls and cabinets`,children:[`Show only `,e.what]})]})}function bd(e){let t=[e.first,...e.picked.filter(t=>t!==e.first)],n=n=>(e.act({name:`design.align`,inputs:{roomId:e.roomId,designIds:t,how:n}}),e.onClose()),r=(e,t)=>(0,Z.jsx)(`button`,{title:Oe.find(t=>t.how===e).label,onClick:()=>n(e),children:t},e);return(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Line up on the one you right-clicked: flush`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`left`,`Left`),r(`right`,`Right`),r(`front`,`Front`),r(`back`,`Back`),r(`top`,`Top`),r(`bottom`,`Bottom`)]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Centre`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`middle-x`,`Side to side`),r(`middle-y`,`Front to back`),r(`middle-z`,`Up and down`)]}),t.length>=3&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Space evenly`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`space-x`,`Side to side`),r(`space-y`,`Front to back`),r(`space-z`,`Up and down`)]})]})]})}function xd(e){let t=t=>{let n=md(e.shapes,t);n&&e.act({name:`design.mirror`,inputs:{roomId:e.roomId,designIds:e.shapes.map(e=>e.id),plane:n}})};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Flip where it stands:`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Z.jsxs)(`button`,{onClick:()=>t(`x`),title:`Left for right (red)`,children:[(0,Z.jsx)(q,{name:`flipAcross`}),` Left–right`]}),(0,Z.jsx)(`button`,{onClick:()=>t(`y`),title:`Front for back (green)`,children:`Front–back`}),(0,Z.jsxs)(`button`,{onClick:()=>t(`z`),title:`Top for bottom (blue)`,children:[(0,Z.jsx)(q,{name:`flipUp`}),` Top–bottom`]})]})]}),e.onTool&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`mirror`),e.onClose()),title:`Across a face or a plane you click (key I)`,children:`Mirror…`}),(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`scale`),e.onClose()),title:`Drag a corner, or type a factor or a size (key S)`,children:`Scale…`})]})]})}function Sd(e){let[t,r]=(0,J.useState)(!1),[i,a]=(0,J.useState)(e.design.group??e.design.name),o=e.picked.length===2?e.picked.map(t=>e.designs.find(e=>e.id===t)):[],[s,c]=(0,J.useState)(!1),[l,u]=(0,J.useState)(!1),d=(0,J.useRef)(null);(0,J.useLayoutEffect)(()=>{let e=d.current,t=e?.offsetParent;(s||l)&&e&&t&&(e.style.top=`${Math.max(8,Math.min(e.offsetTop,t.clientHeight-e.offsetHeight-8))}px`)});let f={roomId:e.roomId,designIds:[...e.picked]},p=He(e.designs,e.picked),m=e.design.group&&p===e.design.group?p:null,[h,g]=(0,J.useState)(!1),[_,v]=(0,J.useState)(m??``);return(0,Z.jsxs)(`div`,{ref:d,className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Z.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Z.jsx)(`strong`,{children:p}),m&&(0,Z.jsxs)(`span`,{className:`muted small`,children:[` · a group of `,e.picked.length,` · double-click to go inside`]})]}),h?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),m?_.trim()&&_.trim()!==m?e.act({name:`design.renameGroup`,inputs:{roomId:e.roomId,group:m,to:_}}):e.onClose():e.act({name:`design.group`,inputs:{...f,..._.trim()?{name:_}:{}}})},children:[(0,Z.jsx)(`input`,{"aria-label":`Group name`,autoFocus:!0,placeholder:`Side table`,value:_,onChange:e=>v(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:m?`Name it`:`Group`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>g(!0),title:`One thing: it picks, moves and copies as one, and lists under this name`,children:m?`Rename group…`:`Group these…`}),e.join&&o[0]&&o[1]&&(s?(0,Z.jsx)(rd,{...e.join,roomId:e.roomId,a:o[0],b:o[1],run:e.run,onDone:e.onClose,designs:e.designs}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>c(!0),title:`Dado, rabbet, mortise and tenon, dowels or screws, cut into both`,children:`Join these…`})),l?(0,Z.jsx)(ld,{roomId:e.roomId,picked:e.picked,designs:e.designs,act:e.act}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>u(!0),title:`Make them one solid, cut one out of another, or keep where they overlap`,children:`Combine, subtract, intersect…`}),m&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.ungroup`,inputs:{roomId:e.roomId,group:m}}),children:`Ungroup`}),e.materials&&(0,Z.jsx)(ad,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),materials:e.materials,run:e.run}),e.onSaveToLibrary&&(t?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),i.trim()&&e.onSaveToLibrary(i),e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:i,onChange:e=>a(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>r(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),(0,Z.jsx)(yd,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`these`}),(0,Z.jsx)(bd,{roomId:e.roomId,first:e.design.id,picked:e.picked,act:e.act,onClose:e.onClose}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...f,by:90}}),children:[`Turn `,(0,Z.jsx)(q,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...f,by:-90}}),children:[`Turn 90° `,(0,Z.jsx)(q,{name:`rotate`})]}),(0,Z.jsx)(xd,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),act:e.act,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(t=>t!==`dxf`||e.designs.some(t=>e.picked.includes(t.id)&&n(t))).map(t=>(0,Z.jsx)(`button`,{title:ze[t],onClick:()=>(e.onExport(t),e.onClose()),children:y(t)},t))})]}),(0,Z.jsxs)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.removeMany`,inputs:f}),e.onRemoved(),e.onClose()},children:[`Delete `,e.picked.length,` shapes`]})]})}function Cd(e){return e===`z`?{u:`width`,v:`depth`,out:`height`}:e===`y`?{u:`width`,v:`height`,out:`depth`}:{u:`depth`,v:`height`,out:`width`}}var wd=e=>Math.round(e*1e6)/1e6+0;function Td(e,t,n,r){if(!(r>0))return`A new piece comes out from the face: how far? More than nothing.`;let[i,a]=Kn(t.axis),o={};o[t.axis]=t.side===1?[t.at,t.at+r]:[t.at-r,t.at],o[i]=[n.u0,n.u1],o[a]=[n.v0,n.v1];let s=e.at.angle*Math.PI/180,[c,l]=[o.x[0],o.y[0]],u=wd(o.z[0]-$n(e.steps)+(e.at.z??0));return u<-.001?`That would go into the floor.`:{x:wd(e.at.x+c*Math.cos(s)-l*Math.sin(s)),y:wd(e.at.y+c*Math.sin(s)+l*Math.cos(s)),z:Math.max(0,u),angle:e.at.angle,width:wd(o.x[1]-o.x[0]),depth:wd(o.y[1]-o.y[0]),height:wd(o.z[1]-o.z[0])}}var Ed={on:!1},Dd=e=>{Ed.on=e.pointerType===`touch`},Od=()=>Ed.on?20:8,kd=e=>Ed.on?e*2:e;function Ad(e,t){return!!t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>(e.pointerType===`touch`?12:4)}var jd=new Set([`box`,`line`,`arc`,`rect`,`circle`,`push`,`offset`,`follow`,`edge`,`move`,`rotate`,`copy`,`mirror`,`scale`,`dim`,`tape`,`section`,`delete`]);function Md(e){return e&&jd.has(e)?{ONE:null,TWO:Ct.DOLLY_ROTATE}:{ONE:Ct.ROTATE,TWO:Ct.DOLLY_PAN}}var Nd=[`ArrowRight`,`red`,`Hold it to red (width)`,`arrowRight`],Pd=[`ArrowLeft`,`green`,`Hold it to green (depth)`,`back`],Fd=[`ArrowUp`,`blue`,`Hold it to blue (up)`,`arrowUp`],Id=[`⌀`,`⌀ across`,`A diameter: ⌀3`];function Ld(e){return!!e&&!Rd.has(e)}var Rd=new Set([`select`,`delete`,`dim`,`name`]);function zd(e){switch(e){case`line`:case`arc`:return[Nd,Pd,Fd,[`a`,`arc / line`,`Switch between arcs and straight sides`]];case`circle`:return[Id];case`follow`:return[[`d`,`⌀ rod`,`A round rod: d1`]];case`edge`:return[[`c`,`c chamfer`,`c1/4: a chamfer instead of a round-over`]];case`move`:return[Nd,Pd,[`Control`,`Copy`,`Move a copy instead`]];case`mirror`:return[Nd,Pd,Fd,[`Control`,`Copy`,`A mirrored copy`]];case`scale`:return[[`ArrowRight`,`wide`,`Only wider or narrower`,`arrowRight`],[`ArrowLeft`,`deep`,`Only deeper or shallower`,`back`],[`ArrowUp`,`tall`,`Only taller or shorter`,`arrowUp`]];default:return[]}}var Bd=e=>!!e.asText;function Vd(e=550,t=(e,t)=>window.setTimeout(e,t),n=e=>window.clearTimeout(e)){let r=null,i=null,a=!1,o=()=>{r!==null&&n(r),r=null};return{down(n,s){o(),a=!1,i={x:n.clientX,y:n.clientY},r=t(()=>{r=null,a=s()},e)},move(e){r!==null&&Ad(e,i)&&o()},take(){o(),a=!0},cancel:o,pending:()=>r!==null,up(){o();let e=a;return a=!1,e}}}var Hd=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`0`,`0`],[`.`,`.`],[`Backspace`,`Backspace`],[`Enter`,`Enter`]],Ud=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`Backspace`,`Backspace`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`more`,`more`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`hide`,`Hide`],[`0`,`0`],[`.`,`.`],[`Enter`,`Enter`]],Wd=[[`"`,`″ in`],[`@`,`@ edges`,`@3/4,2: place it from the face's edges`],[`r`,`r radius`,`r2: a radius, for arcs and rounded corners`],[`x`,`× copies`,`x4: a row of 4 copies`],[`Escape`,`Esc`]];function Gd(e,t=!1){let n=new KeyboardEvent(`keydown`,{key:e,bubbles:!0});t&&Object.defineProperty(n,"asText",{value:!0}),window.dispatchEvent(n)}var Kd=[...`abcdefghijklmnopqrstuvwxyz`,`_`],qd=[[`+`,`+`],[`-`,`−`],[`*`,`×`],[`/`,`÷`],[`(`,`(`],[`)`,`)`],[`=`,`=`],[`,`,`,`],[` `,`space`]],Jd=[...`1234567890`,`.`];function Yd(e){let t=zd(e.tool),[n,r]=(0,J.useState)(!0),[i,a]=(0,J.useState)(!!e.letters),[o,s]=(0,J.useState)(!1),c=e.send??Gd,l=e=>t=>{t.preventDefault(),t.stopPropagation(),c(e)},u=(e,t=e,n={})=>(0,Z.jsx)(`button`,{className:n.className,"aria-label":n.label,onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),c(e,!0)),children:t},e);if(e.docked&&e.wanted===!1)return null;if(!n)return(0,Z.jsx)(`button`,{className:`keypad-open`,"aria-expanded":!1,onClick:()=>r(!0),title:`Show the number pad`,children:`123`});if(i)return(0,Z.jsxs)(`div`,{className:`keypad keypad-abc${e.docked?` keypad-docked`:``}`,role:`group`,"aria-label":`Letters`,children:[!!e.sizes?.length&&(0,Z.jsx)(`div`,{className:`keypad-names`,children:e.sizes.map(e=>(0,Z.jsx)(`button`,{onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),[...e].forEach(e=>c(e,!0))),children:e},e))}),(0,Z.jsx)(`div`,{className:`keypad-letters`,children:Kd.map(e=>u(e))}),(0,Z.jsx)(`div`,{className:`keypad-letters keypad-digits`,children:Jd.map(e=>u(e))}),(0,Z.jsx)(`div`,{className:`keypad-letters keypad-signs`,children:qd.map(([e,t])=>u(e,t))}),(0,Z.jsxs)(`div`,{className:`keypad-row`,children:[(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!1)),title:`Back to the number pad`,children:`123`}),u(`Backspace`,(0,Z.jsx)(q,{name:`backspace`,size:20}),{label:`Backspace`}),(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),e.stopPropagation(),c(`Escape`)),children:`Esc`}),u(`Enter`,`Enter`,{className:`keypad-enter`})]})]});let d=t.length>0&&(0,Z.jsx)(`div`,{className:`keypad-row keypad-tool`,children:t.map(([e,t,n,r])=>(0,Z.jsxs)(`button`,{title:n,onPointerDown:l(e),children:[r&&(0,Z.jsx)(q,{name:r}),` `,t]},t))}),f=(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!0)),title:`Letters: type a name, or width - 2*t`,children:`ABC`},`abc`);return e.docked?(0,Z.jsxs)(`div`,{className:`keypad keypad-docked`,role:`group`,"aria-label":`Number pad`,children:[d,o&&(0,Z.jsxs)(`div`,{className:`keypad-row keypad-less`,children:[Wd.map(([e,t,n])=>(0,Z.jsx)(`button`,{title:n,onPointerDown:l(e),children:t},e)),f]}),(0,Z.jsx)(`div`,{className:`keypad-keys`,children:Ud.map(([e,t])=>e===`more`?(0,Z.jsx)(`button`,{className:`keypad-more${o?` on`:``}`,"aria-expanded":o,title:`″ in, @ edges, r radius, × copies, Esc, ABC letters`,onClick:()=>s(!o),children:`more`},e):e===`hide`?(0,Z.jsx)(`button`,{className:`keypad-hide`,onClick:()=>(r(!1),s(!1)),title:`Hide the number pad`,children:`Hide`},e):(0,Z.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:l(e),children:e===`Backspace`?(0,Z.jsx)(q,{name:`backspace`,size:20}):t},e))})]}):(0,Z.jsxs)(`div`,{className:`keypad`,role:`group`,"aria-label":`Number pad`,children:[d,(0,Z.jsx)(`div`,{className:`keypad-keys`,children:Hd.map(([e,t])=>(0,Z.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:l(e),children:e===`Backspace`?(0,Z.jsx)(q,{name:`backspace`,size:20}):t},e))}),(0,Z.jsxs)(`div`,{className:`keypad-row`,children:[Wd.map(([e,t,n])=>(0,Z.jsx)(`button`,{title:n,onPointerDown:t=>(t.preventDefault(),c(e)),children:t},e)),f,(0,Z.jsx)(`button`,{className:`keypad-hide`,onClick:()=>r(!1),title:`Hide the number pad`,children:`Hide`})]})]})}var Xd={x:`across`,y:`out`,z:`up`};function Zd(e){let t=e.design,[n,r]=(0,J.useState)(e.openWay??null),[i,a]=(0,J.useState)(e.openWay?t.follows?.[e.openWay]?.expr??``:``),o={roomId:e.roomId,designId:t.id},s=t.hold?e.designs.find(e=>e.id===t.hold.to)?.name??`another shape`:``;return(0,Z.jsxs)(Z.Fragment,{children:[[`x`,`y`,`z`].map(s=>{let c=t.follows?.[s];return c?(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[n===s?(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`${t.name}: ${Xd[s]}`,value:i,onChange:e=>a(e.target.value),onKeyDown:t=>{t.key===`Enter`&&i.trim()&&(e.run({name:`design.follow`,inputs:{...o,way:s,expr:i,unit:e.inputUnit}}),r(null)),t.key===`Escape`&&r(null)},onBlur:()=>r(null)}):(0,Z.jsxs)(`button`,{className:`timeline-label`,title:`Placed by name: it follows when the size changes. Click to change it.`,onClick:()=>(a(c.expr),r(s)),children:[Xd[s],` = `,(0,Z.jsx)(`em`,{className:`timeline-typed`,children:c.expr})]}),(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Stop following ${c.expr} (it stays where it is)`,"aria-label":`Stop following ${c.expr}`,onClick:()=>e.run({name:`design.follow`,inputs:{...o,way:s,expr:null}}),children:(0,Z.jsx)(q,{name:`close`,size:14})})]},s):null}),t.hold&&(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[(0,Z.jsxs)(`span`,{className:`timeline-label`,title:`Dropped on its corner: it stays there when sizes change or that shape moves. To change it, drag it onto another corner.`,children:[`Held to `,(0,Z.jsx)(`em`,{className:`timeline-typed`,children:s}),` (`,Bn(t.hold.ways),`)`]}),(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Let go of ${s} (it stays where it is)`,"aria-label":`Let go of ${s}`,onClick:()=>e.run({name:`design.unhold`,inputs:o}),children:(0,Z.jsx)(q,{name:`close`,size:14})})]})]})}function Qd(e,t){if(e.kind===`sweep`||e.kind===`block`&&e.sweep){let n=(e.kind,e.sweep),r=jn(n.profile),i=ar(n).reduce((e,t)=>e+t.length,0);return{title:`${e.kind===`sweep`&&e.cut?`Edge profile`:Nn(n.profile)?`Rod`:`Molding`} ${Nn(n.profile)?`⌀${t(r.wide)}`:`${t(r.wide)} × ${t(r.high)}`}, ${t(Math.round(i*64/25.4)*(25.4/64))} run`,value:r.wide,field:`by`}}if(e.kind===`block`)return{title:`${e.poly?`${En(e.poly)?`Curved shape`:`Shape`} ${t(e.width)} × ${t(e.depth)}`:e.round?`Cylinder ⌀${t(e.width)}`:`Box ${t(e.width)} × ${t(e.depth)}`}, ${t(e.height)} tall`,value:e.height,field:`height`,...e.exprs?.height?{typed:e.exprs.height}:{}};if(e.kind===`edge`)return{title:`${e.shape===`round`?`Round-over`:`Chamfer`} ${t(e.r)} · ${Jn(e.axis,e.side)}${e.around?`, all around`:``}`,value:e.r,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}};if(e.kind===`solid`)return{title:rr(e),value:0,field:`by`};if(e.joint)return{title:`Joint: ${e.joint.words}`,value:e.by,field:`by`};let n=e.rect.u1-e.rect.u0,r=e.rect.v1-e.rect.v0;return{title:`${e.poly?En(e.poly)?`curved`:`${e.poly.length}-sided`:e.round?`⌀${t(n)}`:`${t(n)} × ${t(r)}`} ${e.through?`hole through`:e.by>0?e.round?`post`:`out`:e.round?`hole`:`pocket`}${e.through?``:` ${e.by>0?`↑`:`↓`}${t(Math.abs(e.by))}`} · ${Jn(e.axis,e.side)}`,value:e.by,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}}}var $d=(e,t)=>t.place??lr(e,t.axis,t.rect,!!(t.round||t.poly));function ef(e,t){let n=e[t],r=e[0];if(!n||r?.kind!==`block`)return[];let i=e=>e?{expr:e}:{};if(n.kind===`sweep`||n.kind===`block`&&n.sweep){let e=(n.kind,n.sweep),t=jn(e.profile),r=n.exprs;return Nn(e.profile)?[{key:`profileWide`,label:`across`,mm:t.wide,...i(r?.width)}]:[{key:`profileWide`,label:`profile wide`,mm:t.wide,...i(r?.width)},{key:`profileHigh`,label:`profile high`,mm:t.high,...i(r?.height)}]}if(n.kind===`block`){let e={key:`height`,label:`tall`,mm:n.height,...i(n.exprs?.height)};return n.poly?[e]:n.round?[{key:`width`,label:`across`,mm:n.width,...i(n.exprs?.width)},e]:[{key:`width`,label:`wide`,mm:n.width,...i(n.exprs?.width)},{key:`depth`,label:`deep`,mm:n.depth,...i(n.exprs?.depth)},e]}if(n.kind===`edge`)return[{key:`by`,label:n.shape===`round`?`radius`:`chamfer`,mm:n.r,...i(n.exprs?.by)}];if(n.kind===`solid`||n.joint)return[];let a=$d(r,n),o=[],s=n.rect.u1-n.rect.u0,c=n.rect.v1-n.rect.v0;n.round?o.push({key:`u.size`,label:`across`,mm:s,...i(a.u.size?.expr)}):n.poly||o.push({key:`u.size`,label:`wide`,mm:s,...i(a.u.size?.expr)},{key:`v.size`,label:`high`,mm:c,...i(a.v.size?.expr)});let[l,u]=Kn(n.axis);for(let e of[`u`,`v`]){let t=a[e],s=e===`u`?`left`:`bottom`,c=e===`u`?`right`:`top`,[d,f]=e===`u`?[n.rect.u0,n.rect.u1]:[n.rect.v0,n.rect.v1],p=pr(r,e===`u`?l:u);t.low&&o.push({key:`${e}.low`,label:`from ${s}`,mm:d,...i(t.low.expr)}),t.high&&o.push({key:`${e}.high`,label:`from ${c}`,mm:p-f,...i(t.high.expr)}),t.center&&o.push({key:`${e}.low`,label:`centered, from ${s}`,mm:d})}return n.through||o.push({key:`by`,label:n.by>0?`out`:`in`,mm:Math.abs(n.by),...i(n.exprs?.by)}),o}function tf(e,t,n,r,i,a,o){let s=t[n],c=t[0];if(!s||c?.kind!==`block`)return{ok:!1,error:`Which step?`};let l=wr(i,a,o);if(!l.ok)return l;let u=Cr(i)?i.trim():void 0,d=t=>({ok:!0,call:{name:`design.setStep`,inputs:{...e,step:n,...t}}});if(r===`profileWide`||r===`profileHigh`)return l.mm>0?d({[r]:l.mm,...u?{exprs:{[r===`profileWide`?`width`:`height`]:u,unit:o}}:{}}):{ok:!1,error:`A size has to be more than nothing.`};if(s.kind===`sweep`)return{ok:!1,error:`Which number?`};if(s.kind===`block`){let e=s.round&&r===`width`;return d({[r]:l.mm,...e?{depth:l.mm}:{},...u?{exprs:{[r]:u,...e?{depth:u}:{},unit:o}}:{}})}if(r===`by`){let e=s.kind===`push`&&!/^\s*-/.test(i)&&l.mm>0&&s.by<0;return d({by:e?-l.mm:l.mm,...u?{exprs:{by:e?`-(${u})`:u,unit:o}}:{}})}if(s.kind!==`push`)return{ok:!1,error:`Which number?`};let[f,p]=r.split(`.`);if(p===`size`?!(l.mm>0):l.mm<0)return{ok:!1,error:p===`size`?`A size has to be more than nothing.`:`A distance from an edge can't be less than nothing.`};let m=$d(c,s),[h,g]=Kn(s.axis),_={mm:l.mm,...u?{expr:u}:{}},v=e=>{let[t,n]=e===`u`?[s.rect.u0,s.rect.u1]:[s.rect.v0,s.rect.v1];return tr(m[e],p,_,t,n,pr(c,e===`u`?h:g))};return d({place:{...s.round&&p===`size`?{u:v(`u`),v:v(`v`)}:{[f]:v(f)},unit:o}})}function nf(e){let t=e.design,n=t=>Dr(t,e.display),[r,i]=(0,J.useState)(e.openStep??null),[a,o]=(0,J.useState)(null),[s,c]=(0,J.useState)(``),[l,u]=(0,J.useState)(null),d={roomId:e.roomId,designId:t.id},f=()=>(o(null),u(null)),p=()=>{if(!a)return;let n=tf(d,t.steps,a.i,a.key,s,e.sizes,e.inputUnit);if(!n.ok)return u(n.error);e.run(n.call),f()};return(0,Z.jsxs)(`div`,{className:`sketch-timeline`,role:`list`,"aria-label":`${t.name}'s steps`,children:[(0,Z.jsxs)(`span`,{className:`timeline-name`,children:[t.name,t.build&&(0,Z.jsxs)(`em`,{className:`timeline-typed`,children:[` · panels`,t.build.open.length?`, open ${t.build.open.join(` & `)}`:``]})]}),t.steps.map((l,m)=>{let h=Qd(l,n),g=ef(t.steps,m),_=g.filter(e=>e.expr).map(e=>`${e.label} = ${e.expr}`),v=m===t.steps.filter(e=>!(e.kind===`push`&&e.joint)).length-1&&m>0;return(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip${r===m?` editing`:``}`,title:h.title,children:[(0,Z.jsx)(`span`,{className:`timeline-n`,children:m+1}),(0,Z.jsxs)(`button`,{className:`timeline-label`,"aria-expanded":r===m,onClick:()=>(f(),i(r===m?null:m)),children:[h.title,_.length?(0,Z.jsxs)(`em`,{className:`timeline-typed`,children:[` · `,_.join(`, `)]}):null]}),r===m&&g.map(e=>a?.i===m&&a.key===e.key?(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`Step ${m+1}: ${e.label}`,value:s,onChange:e=>(c(e.target.value),u(null)),onKeyDown:e=>{e.key===`Enter`&&p(),e.key===`Escape`&&f()},onBlur:f},e.key):(0,Z.jsxs)(`button`,{className:`timeline-num`,title:e.expr?`${e.label}: ${e.expr}`:e.label,onClick:()=>{o({i:m,key:e.key}),u(null),c(e.expr??n(e.mm).replace(/^≈ /,``))},children:[(0,Z.jsx)(`span`,{className:`muted`,children:e.label}),` `,n(e.mm)]},e.key)),v&&a?.i!==m&&(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Take this step off`,"aria-label":`Take this step off`,onClick:()=>e.run({name:`design.dropStep`,inputs:d}),children:(0,Z.jsx)(q,{name:`close`,size:14})})]},m)}),(0,Z.jsx)(Zd,{roomId:e.roomId,design:t,designs:e.designs??[],inputUnit:e.inputUnit,run:e.run}),(t.joints??[]).filter(e=>e.off).map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:Or(`${e.words}. Move the pieces back together, or right-click and take the joint apart.`),children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[(0,Z.jsx)(q,{name:`warn`,size:14}),` `,e.off,`: its joint is off`]})},e.id)),e.warnings?.map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`Right-click the piece for the fixes: miter the ends, shorten them, or move a rail.`,children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[(0,Z.jsx)(q,{name:`warn`,size:14}),` `,e]})},e)),t.unjoined?.map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`This piece was copied without ${e}, so it is plain here. Join it again if you want the joint.`,children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[`Copied without its joint with `,e]})},e)),l&&(0,Z.jsx)(`span`,{className:`timeline-problem`,children:l})]})}var rf={x:[1,2],y:[0,2],z:[0,1]},af=(e,t)=>`${Math.round(e*100)},${Math.round(t*100)}`;function of(e,t,n){let[r,i]=rf[n],a=t=>[e.positions[t*3+r],e.positions[t*3+i]],o=new Map;for(let n=0;n<e.faceOf.length;n++){if(e.faceOf[n]!==t)continue;let r=[0,1,2].map(t=>a(e.triangles[n*3+t]));for(let e=0;e<3;e++){let t=r[e],n=r[(e+1)%3],i=[af(...t),af(...n)].sort().join(`|`),a=o.get(i);a?a.n++:o.set(i,{a:t,b:n,n:1})}}let s=[...o.values()].filter(e=>e.n===1),c=[],l=new Set(s);for(;l.size;){let e=l.values().next().value;l.delete(e);let t=[e.a,e.b];for(let e=0;e<1e5;e++){let e=t[t.length-1],n=[...l].find(t=>af(...t.a)===af(...e)||af(...t.b)===af(...e));if(!n)break;l.delete(n),t.push(af(...n.a)===af(...e)?n.b:n.a)}c.push(t)}if(c.length<=1)return[];let u=e=>({u0:Math.min(...e.map(e=>e[0])),v0:Math.min(...e.map(e=>e[1])),u1:Math.max(...e.map(e=>e[0])),v1:Math.max(...e.map(e=>e[1]))}),d=e=>(e.u1-e.u0)*(e.v1-e.v0),f=c.map(u),p=f.reduce((e,t)=>d(t)>d(e)?t:e),m=[];for(let e=0;e<c.length;e++){if(f[e]===p)continue;let t=f[e];if(!c[e].every(([e,n])=>Math.abs(e-t.u0)<.01||Math.abs(e-t.u1)<.01||Math.abs(n-t.v0)<.01||Math.abs(n-t.v1)<.01))return`shaped`;m.push(t)}return m}function sf(e,t){if(!t.length)return[e];let n=[...new Set([e.u0,e.u1,...t.flatMap(e=>[e.u0,e.u1])])].filter(t=>t>=e.u0&&t<=e.u1).sort((e,t)=>e-t),r=[...new Set([e.v0,e.v1,...t.flatMap(e=>[e.v0,e.v1])])].filter(t=>t>=e.v0&&t<=e.v1).sort((e,t)=>e-t),i=[];for(let e=0;e+1<r.length;e++){let a=null;for(let o=0;o+1<n.length;o++){let s={u0:n[o],v0:r[e],u1:n[o+1],v1:r[e+1]},c=(s.u0+s.u1)/2,l=(s.v0+s.v1)/2;t.some(e=>c>e.u0&&c<e.u1&&l>e.v0&&l<e.v1)?(a&&i.push(a),a=null):a=a===null?s:{u0:a.u0,v0:a.v0,u1:s.u1,v1:a.v1}}a&&i.push(a)}return i}function cf(e,t){let n=Math.abs(t.x),r=Math.abs(t.y),i=Math.abs(t.z);return n>=r&&n>=i?{axis:`x`,side:t.x>0?1:-1,at:t.x>0?e.x1:e.x0,rect:{u0:e.y0,v0:e.z0,u1:e.y1,v1:e.z1}}:r>=i?{axis:`z`,side:t.y>0?1:-1,at:t.y>0?e.z1:e.z0,rect:{u0:e.x0,v0:e.y0,u1:e.x1,v1:e.y1}}:{axis:`y`,side:t.z>0?1:-1,at:t.z>0?e.y1:e.y0,rect:{u0:e.x0,v0:e.z0,u1:e.x1,v1:e.z1}}}var lf=new WeakMap;function uf(e,t,n){let r=lf.get(e);r||lf.set(e,r=new Map);let i=r.get(t);return i===void 0&&r.set(t,i=of(e,t,n)),i}function df(e){let t=e.object.userData.solid;if(t){let n=e.faceIndex===void 0||e.faceIndex===null?void 0:t.faceOf[e.faceIndex],r=n===void 0?void 0:t.faces[n],i=r?qn(r):null;if(!i||n===void 0)return null;let a=uf(t,n,i.axis);return{...i,index:n,...a===`shaped`||a.length?{holes:a}:{}}}return e.face&&e.object.userData.block?cf(e.object.userData.block,e.face.normal):null}function ff(e,t){let n=e.kind===`floor`?`z`:e.face.axis,r=n===`z`?t===`u`?`x`:`y`:n===`x`?t===`u`?`y`:`z`:t===`u`?`x`:`z`;return r===`x`?{color:`#d93025`,name:`red`}:r===`y`?{color:`#2e9e3e`,name:`green`}:{color:`#1d4fd8`,name:`blue`}}function pf(e){let t=e.object.userData.solid;return t&&e.faceIndex!==void 0&&e.faceIndex!==null?t.faceOf[e.faceIndex]:void 0}var mf=e=>`${e.u.toFixed(3)},${e.v.toFixed(3)}`;function hf(e,t,n){let r=e=>Math.round(e*1e3)/1e3,i=t=>hn(n,{x:r(e.positions[t*3]),y:r(e.positions[t*3+1]),z:r(e.positions[t*3+2])}),a=new Map,o=e.triangles.length/3;for(let n=0;n<o;n++)if(e.faceOf[n]===t)for(let t=0;t<3;t++){let r=e.triangles[n*3+t],i=e.triangles[n*3+(t+1)%3],o=r<i?`${r}-${i}`:`${i}-${r}`,s=a.get(o);s?s[2]++:a.set(o,[r,i,1])}let s=new Map,c=new Map;for(let[e,t,n]of a.values()){if(n!==1)continue;let r=i(e),a=i(t);c.set(mf(r),r),c.set(mf(a),a),(s.get(mf(r))??s.set(mf(r),[]).get(mf(r))).push(a),(s.get(mf(a))??s.set(mf(a),[]).get(mf(a))).push(r)}let l=new Set,u=[];for(let e of c.keys()){if(l.has(e))continue;let t=[],n=e,r;for(;n&&!l.has(n);){l.add(n),t.push(c.get(n));let e=(s.get(n)??[]).find(e=>mf(e)!==r&&!l.has(mf(e)))??void 0;r=n,n=e?mf(e):void 0}t.length>=3&&u.push(t)}let d=[],f=[];for(let e of u){for(let t=0;t<e.length;t++)f.push({a:e[t],b:e[(t+1)%e.length]});let t=e.filter((t,n)=>{let r=e[(n-1+e.length)%e.length],i=e[(n+1)%e.length],a=(t.u-r.u)*(i.v-t.v)-(t.v-r.v)*(i.u-t.u),o=Math.hypot(t.u-r.u,t.v-r.v)*Math.hypot(i.u-t.u,i.v-t.v);return o>0&&Math.abs(a)/o>.001}),n={u:e.reduce((e,t)=>e+t.u,0)/e.length,v:e.reduce((e,t)=>e+t.v,0)/e.length},r=e.map(e=>Math.hypot(e.u-n.u,e.v-n.v)),i=r.reduce((e,t)=>e+t,0)/r.length;if(t.length>=12&&r.every(e=>Math.abs(e-i)<Math.max(.05,i*.01)))d.push({...n,kind:`center`});else for(let e=0;e<t.length;e++){let n=t[e],r=t[(e+1)%t.length];d.push({...n,kind:`corner`}),d.push({u:(n.u+r.u)/2,v:(n.v+r.v)/2,kind:`midpoint`})}}return{points:d,segments:f}}function gf(e,t){return[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].every(([t,n])=>e.points.some(e=>e.kind===`corner`&&Math.abs(e.u-t)<.05&&Math.abs(e.v-n)<.05))}var _f={corner:`endpoint`,midpoint:`midpoint`,center:`center`};function vf(e,t,n,r,i){let a=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(t){let o=null;for(let n of t.points)a(n,e)<=i&&(!o||a(n,e)<a(o,e)-1e-9)&&(o=n);if(o)return{p:{u:o.u,v:o.v},kind:o.kind,words:_f[o.kind],guides:[]};let s=null,c=i;for(let n of t.segments){let t=n.b.u-n.a.u,r=n.b.v-n.a.v,i=t*t+r*r;if(i===0)continue;let o=Math.max(0,Math.min(1,((e.u-n.a.u)*t+(e.v-n.a.v)*r)/i)),l={u:n.a.u+o*t,v:n.a.v+o*r};a(l,e)<=c&&(c=a(l,e),s={p:l,s:n})}if(s){let{a:t,b:i}=s.s,a=n?yf(e,n,r):e,o=(e,t,n)=>Math.min(Math.max(t,n),Math.max(Math.min(t,n),e));return{p:Math.abs(t.v-i.v)<1e-6?{u:o(a.u,t.u,i.u),v:t.v}:Math.abs(t.u-i.u)<1e-6?{u:t.u,v:o(a.v,t.v,i.v)}:s.p,kind:`edge`,words:`on edge`,guides:[]}}let l=null,u=null;for(let n of t.points)Math.abs(n.u-e.u)<=i&&(!l||Math.abs(n.u-e.u)<Math.abs(l.u-e.u))&&(l=n),Math.abs(n.v-e.v)<=i&&(!u||Math.abs(n.v-e.v)<Math.abs(u.v-e.v))&&(u=n);if(l||u){let t=n?yf(e,n,r):e,i={u:l?l.u:t.u,v:u?u.v:t.v},a=[l,u].filter(e=>!!e).map(e=>({from:{u:e.u,v:e.v},to:i})),o=e=>_f[e.kind];return l&&u&&l.kind===`midpoint`&&u.kind===`midpoint`&&(l.u!==u.u||l.v!==u.v)?{p:i,kind:`middle`,words:`dead center`,guides:a}:{p:i,kind:`lined-up`,words:l&&u?`lined up with two ${l.kind===u.kind?o(l)+`s`:`points`}`:`lined up with ${o(l??u)}`,guides:a}}}if(n){let t=(n.u0+n.u1)/2,a=(n.v0+n.v1)/2,o=yf(e,n,r),s=Math.abs(e.u-t)<=i,c=Math.abs(e.v-a)<=i;return s||c?{p:{u:s?t:o.u,v:c?a:o.v},kind:`middle`,words:s&&c?`dead center`:`centered`,guides:[]}:{p:o,kind:`step`,words:``,guides:[]}}return{p:{u:Math.round(e.u/r)*r,v:Math.round(e.v/r)*r},kind:`step`,words:``,guides:[]}}function yf(e,t,n){let r=(e,t,r)=>Math.min(r,Math.max(t,t+Math.round((Math.min(r,Math.max(t,e))-t)/n)*n));return{u:r(e.u,t.u0,t.u1),v:r(e.v,t.v0,t.v1)}}function bf(e,t,n,r,i,a,o){let s=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(n&&!o){let r=null;for(let i of n.points)s(i,e)<=a&&s(i,t)>1e-6&&(!r||s(i,e)<s(r,e))&&(r=i);if(r)return{p:{u:r.u,v:r.v},kind:r.kind,words:_f[r.kind],guides:[]}}let c=e.u-t.u,l=e.v-t.v,u=Math.atan2(Math.abs(l),Math.abs(c))*180/Math.PI,d=o??(Math.hypot(c,l)>a&&u<=4?`u`:Math.hypot(c,l)>a&&u>=86?`v`:void 0);if(d){let r=d===`u`?e.u:e.v,o=d===`u`?t.u:t.v,s=o+Math.round((r-o)/i)*i,c=[],l=``,u=null;for(let e of n?.points??[]){let t=d===`u`?e.u:e.v;Math.abs(t-r)<=a&&(!u||Math.abs(t-r)<Math.abs((d===`u`?u.u:u.v)-r))&&(u=e)}u&&(s=d===`u`?u.u:u.v);let f=d===`u`?{u:s,v:t.v}:{u:t.u,v:s};return u&&(c=[{from:{u:u.u,v:u.v},to:f}],l=`lined up with ${_f[u.kind]}`),{p:f,kind:`axis`,words:l,guides:c,axis:d}}return vf(e,n,r,i,a)}function xf(e,t,n){let r=t.u-e.u,i=t.v-e.v,a=Math.hypot(r,i);return a<1e-9?{u:e.u+n,v:e.v}:{u:e.u+r/a*n,v:e.v+i/a*n}}function Sf(e,t){return e.flatMap(e=>{let n=_r(fr(e.steps));if(!n||Math.abs((e.at.z??0)+n.z1-n.z0-t)>.5)return[];let r=je(e);return[r.x0,r.x1].flatMap(e=>[r.y0,r.y1].map(n=>({x:e,y:n,z:t})))})}function Cf(e,t,n,r,i){let a=(e,t)=>t+Math.round((e-t)/r)*r,o={u:a(e.u,t.u),v:a(e.v,t.v)},s=[...n,t].map(e=>({u:e.u,v:e.v,kind:`corner`})),c=s.find(t=>Math.hypot(t.u-e.u,t.v-e.v)<=i);return c&&(c.u!==t.u||c.v!==t.v)?vf(e,{points:s,segments:[]},null,r,i):vf(o,{points:s,segments:[]},null,r,i)}function wf(e){let{renderer:t,camera:n,content:r,jobNow:i,roomNow:a,sketchNow:o,unitNow:s,setHint:c}=e,l=e=>{let i=t.domElement.getBoundingClientRect(),a=new ht;return a.setFromCamera(new At((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),a.intersectObjects(r.children,!0).find(e=>e.object.userData.cabinetId)?.object.userData.cabinetId},u=e=>{let r=t.domElement.getBoundingClientRect(),i=new ht;return i.setFromCamera(new At((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),n),i},d=e=>{let t=null;return r.traverse(n=>{!t&&n instanceof H&&n.userData.designId===e&&n.parent&&(t=n)}),t},f=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(t.kind===`floor`&&t.stand)return Bu(n,r,t.stand);if(t.kind===`floor`){if(Math.abs(r.y)<1e-9)return null;let t=-n.y/r.y;if(t<=0)return null;let i=e.ray.at(t,new G);return{u:i.x,v:i.z}}let i=d(t.designId);if(!i?.parent)return null;let a=i.parent,o=i.userData.lift??0;a.updateMatrixWorld();let s=a.worldToLocal(n.clone()),c=a.worldToLocal(n.clone().add(r)).sub(s),l=t.face,u=l.axis===`x`?`x`:l.axis===`y`?`z`:`y`,f=l.axis===`z`?l.at+o:l.at;if(Math.abs(c[u])<1e-9)return null;let p=s.clone().addScaledVector(c,(f-s[u])/c[u]);return hn(l.axis,{x:p.x,y:p.z,z:p.y-o})},p=(e,t)=>{if(e.kind===`floor`&&e.stand){let n=Vu(e.stand,t);return new G(n.x,n.y,n.z)}if(e.kind===`floor`)return new G(t.u,0,t.v);let n=d(e.designId);if(!n?.parent)return null;let r=n.userData.lift??0,i=Tr(e.face.axis,e.face.at,t);return n.parent.updateMatrixWorld(),n.parent.localToWorld(new G(i.x,i.z+r,i.y))},m=e=>{let r=t.domElement.getBoundingClientRect(),i=e.clone().project(n);return{x:(i.x+1)/2*r.width,y:(1-i.y)/2*r.height}},h=new WeakMap,g=e=>{if(e.kind!==`face`||e.index===void 0)return null;let t=d(e.designId)?.userData.solid;if(!t)return null;let n=h.get(t);n||h.set(t,n=new Map);let r=n.get(e.index);return r||n.set(e.index,r=hf(t,e.index,e.face.axis)),r},_=(e,r,i=[])=>{let a=p(r,e),o=t.domElement.getBoundingClientRect(),s=2*(a?n.position.distanceTo(a):3e3)*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,o.height),c=g(r),l=i.map(e=>({...e,kind:`corner`})),u=b(r),d=vf(e,c||l.length||u.segments.length?{points:[...c?.points??[],...l,...u.points],segments:[...c?.segments??[],...u.segments]}:null,r.kind===`face`?r.face.rect:null,eu,Od()*s);return(d.kind===`edge`||d.kind===`corner`)&&ye(d.p,u.segments)?{...d,words:`on guide`}:d},v=(e,r,o)=>{let s=p(r,e),c=t.domElement.getBoundingClientRect(),l=s?n.position.distanceTo(s):3e3,u=Od()*(2*l*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,c.height)),d=i.current.rooms?.find(e=>e.id===a.current)?.designs??[];return Cf(e,o,s?Sf(d,s.y).map(e=>y(r,e)):[],eu,u)},y=(e,t)=>{if(e.kind===`floor`)return{u:t.x,v:t.y,off:t.z};let n=d(e.designId);if(!n?.parent)return{u:0,v:0,off:1/0};n.parent.updateMatrixWorld();let r=n.parent.worldToLocal(new G(t.x,t.z,t.y)),i={x:r.x,y:r.z,z:r.y-(n.userData.lift??0)};return{...hn(e.face.axis,i),off:i[e.face.axis]-e.face.at}},b=e=>{let t=o.current?i.current.rooms?.find(e=>e.id===a.current)?.guides??[]:[];return le(t,t=>y(e,t),e.kind===`face`?e.face.rect:null)},x=e=>({x:e.x,y:e.z,z:e.y}),S=e=>{let t=u(e),n=w(t);if(n===`curved`||n===`blocked`){let e=t.intersectObjects(r.children,!0).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);return c(null),e?{at:x(e.point),...e.object.userData.designId?{designId:e.object.userData.designId}:{}}:null}let i=f(t,n);if(!i)return null;let a=_(i,n);C(n,a,{words:void 0});let o=p(n,a.p);if(!o)return null;let s=e=>x(p(n,e));return{at:x(o),on:a.p,...n.kind===`face`?{designId:n.designId}:{},plane:{face:n.kind===`face`?n.face.rect:null,toRoom:s,under:e=>f(u(e),n)}}},C=(e,t,n)=>{let r=p(e,t.p),i=r&&t.kind!==`step`?{...m(r),kind:t.kind}:null,a=t.guides.flatMap(t=>{let n=p(e,t.from),r=p(e,t.to);if(!n||!r)return[];let i=m(n),a=m(r);return[{x1:i.x,y1:i.y,x2:a.x,y2:a.y}]});c({marker:i,guides:a,...n})},w=e=>{let t=e.intersectObjects(r.children,!0).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);if(!t||t.object.userData.floor)return{kind:`floor`};if(!t.object.userData.designId)return`blocked`;let n=df(t);return n?{kind:`face`,designId:t.object.userData.designId,face:n,index:pf(t)}:`curved`},T=()=>i.current.sizes??[],E=e=>{let t=wr(e,T(),s.current);return t.ok?{ok:!0,mm:t.mm,expr:Cr(e)?e.trim():void 0}:t},D=e=>{let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim()).filter(Boolean)};return{designNow:e=>i.current.rooms?.find(e=>e.id===a.current)?.designs?.find(t=>t.id===e),fmt:e=>Ge(Ue(i.current))(e),unit:()=>s.current,cabinetAt:l,rayAt:u,meshOf:d,pointOn:f,toWorld:p,toScreen:m,featuresOf:g,inferAt:_,inferSpan:v,inTarget:y,guidesOn:b,inRoom:x,snapSpot:S,showHint:C,targetAt:w,sizesNow:T,readLen:E,splitTop:D,isPair:e=>D(e).length===2||!Cr(e)&&/[x×]/i.test(e),readPair:e=>{let t=D(e);if(t.length===2){let e=E(t[0]);if(!e.ok)return e;let n=E(t[1]);return n.ok?!(e.mm>0)||!(n.mm>0)?{ok:!1,error:`A size has to be more than nothing.`}:{ok:!0,width:e.mm,height:n.mm,exprs:{...e.expr?{width:e.expr}:{},...n.expr?{height:n.expr}:{}}}:n}let n=Vn(e,{inputUnit:s.current});return n.ok?{...n,exprs:{}}:n}}}function Tf(e,t){let{rayAt:n,targetAt:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,readLen:c,fmt:l}=e,{renderer:u,camera:d,sketchNow:f,toolNow:p,runNow:m,roomNow:h,pickRef:g,setHint:_,setCarryInfo:v}=t,y=null,b=null,x=``,S={r:Er(1/4),shape:`round`},C=()=>f.current&&p.current===`edge`,w=e=>{let t=n(e),o=r(t);if(o===`curved`||o===`blocked`||o.kind!==`face`)return null;let c=i(t,o);if(!c)return null;let l=a(o,c),f=u.domElement.getBoundingClientRect(),p=l?d.position.distanceTo(l):3e3,m=kd(14)*(2*p*Math.tan(d.fov/2*Math.PI/180)/Math.max(1,f.height)),h=o.face.rect,g=[{target:o,along:`u`,c:h.v0,from:h.u0,to:h.u1,inward:1,d:Math.abs(c.v-h.v0)},{target:o,along:`u`,c:h.v1,from:h.u0,to:h.u1,inward:-1,d:Math.abs(c.v-h.v1)},{target:o,along:`v`,c:h.u0,from:h.v0,to:h.v1,inward:1,d:Math.abs(c.u-h.u0)},{target:o,along:`v`,c:h.u1,from:h.v0,to:h.v1,inward:-1,d:Math.abs(c.u-h.u1)}].sort((e,t)=>e.d-t.d)[0];if(g.d<=m)return g;let _=s(o);return _&&gf(_,h)?{...g,whole:!0}:null},T=(e,t,n,r)=>{if(!e)return _(null),v(null);let i=a(e.target,e.along===`u`?{u:e.from,v:e.c}:{u:e.c,v:e.from}),s=a(e.target,e.along===`u`?{u:e.to,v:e.c}:{u:e.c,v:e.to});if(e.whole){let t=e.target.face.rect,n=[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].flatMap(([t,n])=>{let r=a(e.target,{u:t,v:n});return r?[o(r)]:[]});_({marker:null,guides:[],path:{pts:n,rubber:null,closed:!0}})}else if(i&&s){let e=o(i),t=o(s);_({marker:null,guides:[],carry:{x1:e.x,y1:e.y,x2:t.x,y2:t.y,color:`#1d6fb8`}})}v({mouse:t,text:n,sub:r})};return{edging:C,edgeMove:e=>{if(b)return;let t=u.domElement.getBoundingClientRect();y=w(e),T(y,{x:e.clientX-t.left,y:e.clientY-t.top},y?.whole?`Click for all four edges`:`Click this edge`,`then type its size (last: ${l(S.r)}${S.shape===`chamfer`?` chamfer`:``})`)},edgeClick:e=>{let t=u.domElement.getBoundingClientRect(),n=w(e);b=n,x=``,n&&g.current({designId:n.target.designId,face:null}),T(n,{x:e.clientX-t.left,y:e.clientY-t.top},n?`Round-over: type the size`:``,`1/4 Enter · c1/4 for a chamfer · Enter alone: the last size`)},edgeKey:e=>{if(C()&&!b&&Ed.on&&e.key===`c`&&!Bd(e))return e.preventDefault(),!0;if(!C()||!b)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=b,r={x:60,y:60};if(e.preventDefault(),e.stopPropagation(),e.key===`Escape`)return b=null,T(null,r,``,``),!0;if(e.key===`Backspace`)x=x.slice(0,-1);else if(e.key===`Enter`){let e=x.trim(),t=/^c(?![a-z_])/i.test(e),i=e?c(e.replace(/^c(?![a-z_])\s*/i,``)):{ok:!0,mm:S.r};if(!i.ok||!(i.mm>0))return T(n,r,`${x}▏`,i.ok?`How big?`:i.error),!0;let a=e?t?`chamfer`:`round`:S.shape;return S={r:i.mm,shape:a},m.current?.({name:`design.edge`,inputs:{roomId:h.current,designId:n.target.designId,axis:n.target.face.axis,side:n.target.face.side,at:n.target.face.at,...n.whole?{around:n.target.face.rect}:{along:n.along,c:n.c,from:n.from,to:n.to,inward:n.inward},r:i.mm,shape:a}}),b=null,x=``,_(null),v(null),!0}else if(e.key.length===1)x+=e.key;else return!1;return T(n,r,`${x}▏ Enter`,/^c(?![a-z_])/i.test(x)?`a chamfer`:`a round-over`),!0}}}var Ef=20;function Df(e,t,n){let r=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI,i=Math.hypot(e,t)>Ef,a=n??(i&&r<=12?`x`:i&&r>=78?`y`:void 0);return a===`x`?{dx:e,dy:0}:a===`y`?{dx:0,dy:t}:{dx:e,dy:t}}function Of(e,t){if(e===0&&t===0)return``;if(t===0)return`on red axis`;if(e===0)return`on green axis`;let n=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI;return`off square ${Math.max(1,Math.round(Math.min(n,90-n)))}°`}var kf=e=>Math.round(e*1e6)/1e6+0;function Af(e){let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim())}function jf(e,t,n,r){let i=Af(e);if(i.length>3)return{ok:!1,error:`Across, out, up: 18,0,30`};if(i.length>1){let e=[];for(let t of i){let n=r(t||`0`);if(!n.ok)return n;e.push(kf(n.mm))}let[t=0,n=0,a=0]=e;return t===0&&n===0&&a===0?{ok:!1,error:`How far?`}:{ok:!0,dx:t,dy:n,dz:a}}let a=/^\s*-/.test(e),o=r(e.replace(/^\s*-/,``));if(!o.ok)return o;if(!(o.mm>0))return{ok:!1,error:`How far?`};let s=n===`y`?0:t.dx,c=n===`x`?0:t.dy;Math.hypot(s,c)<1e-9&&(s=n===`y`?0:1,c=+(n===`y`));let l=Math.hypot(s,c),u=(a?-1:1)*o.mm;return{ok:!0,dx:kf(s/l*u),dy:kf(c/l*u),dz:0}}function Mf(e,t){let n=Af(e);if(n.length>1){let e=Object.fromEntries([`x`,`y`,`z`].flatMap((e,t)=>Cr(n[t]??``)?[[e,n[t]]]:[]));return Object.keys(e).length?e:void 0}let r=e.replace(/^\s*-/,``).trim();if(!Cr(r)||t.dx!==0&&t.dy!==0)return;let i=t.dy===0?`x`:`y`,a=i===`x`?t.dx:t.dy;return{[i]:a<0?`-(${r})`:r}}var Nf=new Set([`corner`,`midpoint`,`center`]);function Pf(e,t){let{rayAt:n,pointOn:r,toWorld:i,toScreen:a,inferAt:o,readLen:s,designNow:l,fmt:u,unit:d}=e,{renderer:f,scene:p,content:m,jobNow:h,roomNow:g,sketchNow:_,toolNow:v,runNow:y,selectedNow:b,insideNow:x,setPickMany:S,pickRef:C,dropCarry:w,designsNow:T,setHint:E,setCarryInfo:D}=t,O=null,k=null,A=``,j=()=>_.current&&(v.current===`move`||v.current===`rotate`||v.current===`copy`),ee=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(Math.abs(r.y)<1e-9)return null;let i=(t-n.y)/r.y;return i>0?e.ray.at(i,new G):null},M=()=>{if(O){for(let e of O.ghosts)p.remove(e);for(let e of O.holders)e.visible=!0;O=null,E(null),D(null)}},te=e=>{let t=e.clone();return t.traverse(e=>{e.raycast=()=>{},e instanceof H&&(e.material=new sn({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}))}),p.add(t),t},N=e=>{let a=n(e),s=a.intersectObjects(m.children,!0).filter(e=>e.object.visible&&e.object.userData.designId&&e.face),u=t.chosenUnder?.(),d=u&&s.find(e=>e.object.userData.designId===u)||s[0];if(!d)return!1;let p=d.object.userData.designId,h=l(p);if(!h)return!1;let g=b.current.includes(p)?b.current:c(T(),p,x.current);b.current.includes(p)||S.current([]);let _=m.children.filter(e=>g.includes(e.userData.designId)),y=df(d),w=d.point.clone(),E=!1,D;if(y){let e={kind:`face`,designId:p,face:y,index:pf(d)},t=r(a,e),n=t?o(t,e):null,s=n?i(e,n.p):null;s&&(w=s),E=!!n&&Nf.has(n.kind),D=E?n.kind:void 0}let k=_r(fr(h.steps)),A=h.at.angle*Math.PI/180,j=k?(k.x0+k.x1)/2:0,M=k?(k.y0+k.y1)/2:0,ne=new G(h.at.x+j*Math.cos(A)-M*Math.sin(A),0,h.at.y+j*Math.sin(A)+M*Math.cos(A));if(g.length>1){let e=ae(T().filter(e=>g.includes(e.id)));ne.set(e.x,0,e.y)}let N=ee(a,0)??ne.clone(),re=f.domElement.getBoundingClientRect();O={mode:v.current===`rotate`?`rotate`:`move`,designId:p,ids:g,holders:_,ghosts:_.map(te),start:w,byPoint:E,...D?{grabKind:D}:{},dx:0,dy:0,copy:v.current===`copy`,clicked:!1,typing:``,mouse:{x:e.clientX-re.left,y:e.clientY-re.top},center:ne,a0:Math.atan2(N.z-ne.z,N.x-ne.x),turn:0};for(let e of _)e.visible=v.current===`copy`;return C.current({designId:p,face:null}),P(),!0},P=e=>{let t=O;if(!t)return;let n=l(t.designId);if(t.mode===`move`){t.ghosts.forEach((e,n)=>e.position.copy(t.holders[n].position).add(new G(t.dx,0,t.dy)));let n=a(t.start),r=a(t.start.clone().add(new G(t.dx,0,t.dy))),i=t.dy===0&&t.dx!==0?`#d93025`:t.dx===0&&t.dy!==0?`#2e9e3e`:`#33414a`;E({marker:e?{...a(e.w),kind:e.kind}:null,guides:[],carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:i}});let o=Math.hypot(t.dx,t.dy),s=Of(t.dx,t.dy),c=[t.snapped,t.on?`will stay held to ${l(t.on.designId)?.name??`it`}`:``].filter(Boolean).join(` · `);qu.set(t.snapped??null),D({mouse:t.mouse,text:`${t.copy?`Copy `:``}${u(o)}`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:[c||s,t.copy?`Ctrl: move instead`:`Ctrl: copy · type a distance, or 0,0,30 to go up`].filter(Boolean).join(` · `))})}else if(n){t.ghosts.forEach((e,r)=>{let i=l(t.holders[r].userData.designId)??n,a=t.ids.length>1?Fe(i,{x:t.center.x,y:t.center.z},t.turn):er(n,n.at.angle+t.turn);e.position.set(a.x,0,a.y),e.rotation.y=-(a.angle*Math.PI)/180});let e=a(t.center);E({marker:null,guides:[],protractor:{cx:e.x,cy:e.y,x2:t.mouse.x,y2:t.mouse.y}}),D({mouse:t.mouse,text:`${Math.round(t.turn)}°`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:`15° steps · type an angle`)})}},re=e=>{let t=O;if(!t)return;let a=f.domElement.getBoundingClientRect();t.mouse={x:e.clientX-a.left,y:e.clientY-a.top};let s=n(e);if(t.on=void 0,t.snapped=void 0,t.mode===`rotate`){let e=ee(s,0);if(!e)return;let n=(Math.atan2(e.z-t.center.z,e.x-t.center.x)-t.a0)*180/Math.PI;return n=(n%360+540)%360-180,t.turn=Math.round(n/15)*15,P()}let c=s.intersectObjects(m.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&!t.ids.includes(e.object.userData.designId)&&e.face),u=c?df(c):null;if(c&&u){let e={kind:`face`,designId:c.object.userData.designId,face:u,index:pf(c)},n=r(s,e),a=n?o(n,e):null;if(a&&(a.kind===`corner`||a.kind===`midpoint`||a.kind===`center`||a.kind===`edge`)){let n=i(e,a.p);if(n)return t.dx=Math.round((n.x-t.start.x)*1e6)/1e6,t.dy=Math.round((n.z-t.start.z)*1e6)/1e6,t.byPoint&&t.ids.length===1&&Nf.has(a.kind)&&(t.on={designId:e.designId,at:{x:n.x,y:n.z,z:n.y}}),t.snapped=Ju(t.grabKind??null,a.kind,l(e.designId)?.name??`the piece`),P({w:n,kind:a.kind})}}let d=ee(s,t.start.y);if(!d)return;let p=d.x-t.start.x,h=d.z-t.start.z;({dx:p,dy:h}=Df(p,h,t.lock)),t.dx=Math.round(p/eu)*eu,t.dy=Math.round(h/eu)*eu,P()};w.current=()=>M();let ie=()=>{let e=O;e&&(se=e.mouse);let t=y.current;if(!e||!t)return M();let n=e.named?{named:e.named}:{},r=l(e.designId);if(!r)return M();if(e.ids.length>1){let r={roomId:g.current,designIds:e.ids},i=e.dz??0;if(e.mode===`rotate`)e.turn!==0&&t({name:`design.rotateMany`,inputs:{...r,by:e.turn}});else if(e.dx!==0||e.dy!==0||i!==0){if(e.ids.some(e=>(l(e)?.at.z??0)+i<-1e-6)){e.error=`That's below the floor`,e.dz=0,P();return}let a={dx:e.dx,dy:e.dy,...i?{dz:i}:{},...n};if(e.copy){let o=_e(T(),e.ids.length);t({name:`design.copyMany`,inputs:{...r,count:1,...a}}),k={designId:o[0],ids:o,dx:e.dx,dy:e.dy,dz:i,...n}}else t({name:`design.moveMany`,inputs:{...r,...a}})}return M()}if(e.mode===`rotate`)e.turn!==0&&t({name:`design.move`,inputs:{roomId:g.current,designId:r.id,...er(r,r.at.angle+e.turn)}});else if(e.dx!==0||e.dy!==0||(e.dz??0)!==0){let i=e.dz??0,a=Math.round(((r.at.z??0)+i)*1e6)/1e6;if(a<-1e-6){e.error=`That's below the floor`,e.dz=0,P();return}let o=e.on?{hold:{designId:e.on.designId,at:e.on.at,from:{x:e.start.x+e.dx,y:e.start.z+e.dy,z:e.start.y+i}}}:{};if(e.copy){let a=h.current.rooms?.find(e=>e.id===g.current)?.designs??[],s=1;for(;a.some(e=>e.id===`d${s}`);)s++;t({name:`design.copy`,inputs:{roomId:g.current,designId:r.id,count:1,dx:e.dx,dy:e.dy,...i?{dz:i}:{},...n,...o}}),k={designId:`d${s}`,dx:e.dx,dy:e.dy,dz:i,...n},oe(r.id,e.dx,e.dy,i,!0)}else t({name:`design.move`,inputs:{roomId:g.current,designId:r.id,x:Math.round((r.at.x+e.dx)*1e6)/1e6,y:Math.round((r.at.y+e.dy)*1e6)/1e6,...i?{z:a}:{},...n,...o}});e.copy||oe(r.id,e.dx,e.dy,e.dz??0,!1)}M()},oe=(e,t,n,r,i)=>{let a=l(e);if(!a)return;let o={...a,at:{...a.at,x:a.at.x+t,y:a.at.y+n,z:(a.at.z??0)+r}},s=R(o);if(!s)return;let c=T().filter(t=>t.id!==e||i).map(e=>({name:e.name,box:R(e)})).filter(e=>!!e.box),u=i?`The copy of ${a.name}`:a.name,d=ne(u,pe({name:u,box:s},c)),f=d.warn??d.says;qu.set(f),f&&setTimeout(()=>qu.get()===f&&qu.set(null),d.warn?15e3:6e3),d.warn?D({mouse:se,text:`Close, but not lined up`,sub:d.warn}):d.says&&D({mouse:se,text:`Placed`,sub:d.says}),(d.warn||d.says)&&setTimeout(()=>D(null),d.warn?6e3:3500)},se={x:60,y:60};return{moving:j,startCarry:N,carryMove:re,carryKey:e=>{let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=O;if(!n){if(!k||!j())return!1;if(e.key===`Enter`&&A){let t=/^\s*(?:[x*]\s*)?(\d+)\s*[x*]?\s*$/i.exec(A),n=t?Number(t[1]):0;return A=``,D(null),n>=2&&n<=50&&y.current?.({name:k.ids?`design.copyMany`:`design.copy`,inputs:{roomId:g.current,...k.ids?{designIds:k.ids}:{designId:k.designId},count:n-1,dx:k.dx,dy:k.dy,...k.dz?{dz:k.dz}:{},...k.named?{named:k.named}:{}}}),k=null,e.preventDefault(),!0}return e.key.length===1&&/[0-9x*]/i.test(e.key)&&!e.ctrlKey?(A+=e.key,D({mouse:{x:60,y:60},text:`${A}▏ Enter`,sub:`copies in a row`}),e.preventDefault(),!0):!1}if(e.stopPropagation(),e.key===`Escape`)return M(),!0;if(e.key===`Control`&&n.mode===`move`){n.copy=!n.copy;for(let e of n.holders)e.visible=n.copy;return P(),!0}if(n.mode===`move`&&(e.key===`ArrowRight`||e.key===`ArrowLeft`||e.key===`ArrowDown`)){e.preventDefault();let t=e.key===`ArrowRight`?`x`:e.key===`ArrowLeft`?`y`:void 0;return n.lock=!t||n.lock===t?void 0:t,n.lock===`x`&&(n.dy=0),n.lock===`y`&&(n.dx=0),P(),!0}if(e.key===`Backspace`)return e.preventDefault(),n.typing=n.typing.slice(0,-1),n.error=void 0,P(),!0;if(e.key===`Enter`&&n.typing.trim()){if(e.preventDefault(),n.mode===`rotate`){let e=Number(n.typing.replace(/°/g,``));return Number.isFinite(e)?(n.turn=e,ie(),!0):(n.error=`Type an angle, like 45 or -30`,P(),!0)}let t=jf(n.typing,{dx:n.dx,dy:n.dy},n.lock,s);if(!t.ok)return n.error=t.error,P(),!0;n.dx=t.dx,n.dy=t.dy,n.dz=t.dz,n.on=void 0;let r=Mf(n.typing,t);return n.named=r?{...r,unit:d()}:void 0,ie(),!0}return e.key.length===1&&/^[\w.,/ "'\-+()°*]$/.test(e.key)&&!e.ctrlKey?(e.preventDefault(),n.typing+=e.key,n.error=void 0,P(),!0):!1},release:(e,t)=>{let n=O;if(!n||e.button!==0)return;let r=Ad(e,t);if(!r&&!n.clicked)return void(n.clicked=!0);!r&&e.pointerType===`touch`&&re(e),ie()},endCarry:M,current:()=>O}}var Ff=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v)<1e-6,If=e=>e.pts??[e.a],Lf=e=>e.length>=(En(e)?2:3),Rf=(e,t)=>({...e,pts:t,a:t[0],b:{u:t[0].u,v:t[0].v},hover:null,typing:``,error:void 0,snap:``,lock:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0,depth:void 0,from:void 0,grab:void 0}),zf=(e,t)=>({...e,pts:t,a:t[0],hover:t.at(-1),typing:``,error:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0});function Bf(e){let t=If(e);return Lf(t)?Rf(e,t):null}function Vf(e){let t=If(e).map(e=>({...e}));return delete t.at(-1).bulge,{...zf(e,t),b:null,depth:void 0,from:void 0,grab:void 0}}function Hf(e,t){let n=If(e);if(Ff(t,n.at(-1)))return null;let r=Ff(t,n[0]);return e.arc?r&&n.length<2?null:{...e,pts:n,arcEnd:{u:t.u,v:t.v},bend:0,hover:t,typing:``,error:void 0,arcKeyAt:void 0}:r?Lf(n)?Rf(e,n):null:zf(e,[...n,{u:t.u,v:t.v}])}function Uf(e,t){let n=e.arcEnd;if(!n)return null;let r=If(e).map(e=>({...e})),i=r.at(-1);return t?i.bulge=t:delete i.bulge,Ff(n,r[0])?Lf(r)?Rf(e,r):null:zf(e,[...r,n])}function Wf(e){if(e.arcEnd)return{...e,arcEnd:void 0,bend:void 0,error:void 0};let t=If(e).slice(0,-1).map(e=>({...e}));return t.length===0?null:(delete t.at(-1).bulge,zf(e,t))}function Gf(e,t,n){return e.b||e.typing?null:e.arcKeyAt!==void 0&&n-e.arcKeyAt<1500&&/^[a-z_]$/i.test(t)?{...e,arc:!e.arc,arcKeyAt:void 0,arcEnd:void 0,typing:`a${t}`,error:void 0}:t.toLowerCase()===`a`?{...e,arc:!e.arc,arcKeyAt:n,arcEnd:void 0,bend:void 0,error:void 0}:null}function Kf(e,t){let n=e.trim();if(t.some(e=>e.toLowerCase()===n.toLowerCase()))return null;let r=/^r\s*(?=[\d.(])(.+)$/i.exec(n);return r?r[1]:null}function qf(e,t,n){let r=e.typing??``,i=t=>({...e,error:t});if(e.shape===`line`&&e.arcEnd){let n=Zn(If(e).at(-1),e.arcEnd,r,e.bend??1,t);return n.ok?Uf(e,n.bulge)??i(`That doesn't close a shape.`):i(n.error)}let a=Kf(r,n);if(a===null)return null;let o=t(a);if(!o.ok)return i(o.error);if(e.shape===`rect`){if(!e.b||e.offset)return null;if(e.piece)return i(`Round a piece after: draw it on the floor, or use Round-over.`);let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,a]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)],s=Gn([{u:t,v:r},{u:n,v:r},{u:n,v:a},{u:t,v:a}],o.mm);return s.ok?{...Rf(e,s.pts),shape:`line`,depth:e.depth,foot:void 0,place:void 0}:i(s.error)}if(e.shape!==`line`)return null;let s=If(e);if(e.b){let t=Gn(s,o.mm);return t.ok?{...Rf(e,t.pts),depth:e.depth}:i(t.error)}if(s.length<3)return i(`Draw both sides of the corner first, then r and the radius.`);let c=Pn(s,s.length-2,o.mm,!1);return c.ok?zf(e,c.pts):i(c.error)}function Jf(e){let t=If(e);if(e.b)return Wn(t);let n=Wn(t,!1);return e.arcEnd&&n.push(...xn(t.at(-1),e.arcEnd,e.bend)),n}function Yf(e,t){let{rayAt:n,meshOf:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,inferAt:c,inferSpan:l,showHint:u,targetAt:d,sizesNow:f,readLen:p,isPair:m,readPair:h,designNow:g}=e,{renderer:_,camera:v,content:y,toolNow:b,sketchNow:x,draftNow:S,finishNow:C,pickTool:w,pickRef:T,putDraft:D,setHint:O,setCarryInfo:k}=t,A=()=>b.current===`push`&&(!!t.coarse||Ed.on||!!S.current?.whole||!!S.current?.b&&!S.current.offset)||b.current===`select`&&(!!S.current?.whole||j!==null),j=null,ee=e=>{if(j=null,e.button!==0||e.pointerType===`touch`||!x.current||b.current!==`select`||S.current||!E())return;let r=d(n(e));if(r===`blocked`||r===`curved`||r.kind!==`face`)return;let i=s(r);i&&!gf(i,r.face.rect)||r.face.holes===`shaped`||(j={clientX:e.clientX,clientY:e.clientY,target:r},t.holdView?.(!0))},M=e=>{let t=j;if(!t||S.current)return!1;if(Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<4)return!0;let n=t.target.face.rect,r={shape:`rect`,target:t.target,a:{u:n.u0,v:n.v0},b:{u:n.u1,v:n.v1},hover:null,whole:!0};return D({...r,grab:re(t,r)??0}),T.current({designId:t.target.designId,face:null}),O(null),ne=!0,j=null,!0},te=()=>x.current&&(b.current===`rect`||b.current===`circle`||b.current===`line`||b.current===`box`||b.current===`offset`||b.current===`arc`||A()),ne=!1,N=e=>{let r=n(e),a=d(r);if(a===`blocked`){let t=_.domElement.getBoundingClientRect();return k({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:`That's in the way`,sub:`Draw on the floor or on a shape (not on a wall or a cabinet yet)`}),window.setTimeout(()=>k(null),2600),!1}let o=b.current===`box`&&a!==`curved`&&a.kind===`face`,l=b.current===`box`&&!o?{kind:`floor`}:a;if(l===`curved`){let e=r.intersectObjects(y.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&e.face);return e&&T.current({designId:e.object.userData.designId,face:null}),!1}let u=i(r,l);if(!u)return!1;let f=Ru(Pu.get());if(l.kind===`floor`&&f&&Lu.has(b.current)){let e={axis:f,at:f===`y`?u.v:u.u},n=f===`y`?u.u:u.v;t.showPlane?.({axis:f,at:e.at,across:n});let r=c({u:n,v:0},{kind:`floor`,stand:e}),i=b.current===`line`||b.current===`arc`?`line`:`rect`;return D({shape:i,target:{kind:`floor`,stand:e},a:r.p,b:null,hover:null,snap:r.words,...i===`line`?{pts:[r.p],arc:b.current===`arc`}:{}}),O(null),!0}if(b.current===`push`){if(l.kind!==`face`)return!1;let t=l.face.rect,n=s(l);if(n&&!gf(n,t)||l.face.holes===`shaped`){let t=_.domElement.getBoundingClientRect();return k({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:l.face.holes===`shaped`?`This face has a round or shaped opening`:`Not a square-cornered face`,sub:`Draw on it (Rectangle or Circle) and push that`}),window.setTimeout(()=>k(null),2600),!1}let r={shape:`rect`,target:l,a:{u:t.u0,v:t.v0},b:{u:t.u1,v:t.v1},hover:null,whole:!0};return D({...r,grab:re(e,r)??0}),T.current({designId:l.designId,face:null}),O(null),!0}if(b.current===`offset`){if(l.kind!==`face`)return!1;let e=l.face.rect;return D({shape:`rect`,target:l,a:{u:e.u0,v:e.v0},b:{u:e.u1,v:e.v1},hover:null,offset:!0}),T.current({designId:l.designId,face:null}),O(null),!0}let p=c(u,l),m=b.current===`circle`?`circle`:b.current===`line`||b.current===`arc`?`line`:`rect`;return D({shape:m,target:l,a:p.p,b:null,hover:null,snap:p.words,...m===`line`?{pts:[p.p],arc:b.current===`arc`}:{},...o?{piece:!0}:{}}),O(null),l.kind===`face`&&T.current({designId:l.designId,face:null}),!0},P=(e,t)=>{let r=i(n(e),t.target);if(!r)return;if(t.shape===`line`&&t.arcEnd)return ce(Uf(t,Dn(If(t).at(-1),t.arcEnd,r,eu)));if(t.shape===`line`)return F(t,ae(r,t).p);let a=t.shape===`circle`?r:t.piece&&t.target.kind===`face`?l(r,t.target,t.a).p:c(r,t.target,[t.a]).p,o=tu({...t,b:a});o.u1-o.u0<1||o.v1-o.v0<1||(D({...t,b:a,hover:null,typing:``,error:void 0,snap:``,depth:0}),O(null))},re=(e,t)=>{let i=tu(t),o=a(t.target,{u:(i.u0+i.u1)/2,v:(i.v0+i.v1)/2});if(!o)return null;let s=new G(0,1,0);if(t.target.kind===`floor`&&t.target.stand&&(s=t.target.stand.axis===`y`?new G(0,0,1):new G(1,0,0)),t.target.kind===`face`){let e=r(t.target.designId);if(!e?.parent)return null;let n=t.target.face,i=n.axis===`x`?new G(n.side,0,0):n.axis===`y`?new G(0,0,n.side):new G(0,n.side,0);e.parent.updateMatrixWorld(),s=e.parent.localToWorld(i).sub(e.parent.localToWorld(new G)).normalize()}let c=n(e).ray,l=o.clone().sub(c.origin),u=s.dot(c.direction),d=s.dot(l),f=c.direction.dot(l),p=1-u*u;return Math.abs(p)<1e-6?null:(u*f-d)/p},ie=(e,t)=>{let n=re(e,t);if(n===null)return;let r=_.domElement.getBoundingClientRect(),i={x:e.clientX-r.left,y:e.clientY-r.top},a=t.grab??0;if(t.shape===`line`){let r=t.from??{x:e.clientX,y:e.clientY};if(a=t.grab??n,Math.hypot(e.clientX-r.x,e.clientY-r.y)<24)return D({...t,from:r,grab:a,depth:void 0,mouse:i});t={...t,from:r,grab:a}}let o=Math.round((n-a)/eu)*eu;t.target.kind===`floor`&&(o=Math.max(eu,o)),t.target.kind===`face`&&(e.ctrlKey||e.metaKey)&&(o=Math.max(eu,o)),D({...t,depth:o,mouse:i,apart:t.target.kind===`face`&&(e.ctrlKey||e.metaKey)?!0:void 0})},ae=(e,t)=>{let n=t.pts??[t.a],r=n[n.length-1],i=a(t.target,e),o=_.domElement.getBoundingClientRect(),c=i?v.position.distanceTo(i):3e3,l=Od()*(2*c*Math.tan(v.fov/2*Math.PI/180)/Math.max(1,o.height)),u=s(t.target),d=n.slice(0,-1).map(e=>({...e,kind:`corner`}));return bf(e,r,{points:[...u?.points??[],...d],segments:u?.segments??[]},t.target.kind===`face`?t.target.face.rect:null,eu,l,t.lock)},oe=(e,t)=>{e.pts??e.a;let n=Jf(e).map(t=>a(e.target,t)).filter(e=>!!e).map(o),r=null;if(!e.b&&!e.arcEnd&&e.hover&&n.length){let i=a(e.target,e.hover);if(i){let a=o(i),s=n[n.length-1];r={x1:s.x,y1:s.y,x2:a.x,y2:a.y,color:t?.axis?ff(e.target,t.axis).color:`#33414a`}}}let i=t&&t.kind!==`step`&&t.kind!==`axis`&&e.hover?(()=>{let n=a(e.target,e.hover);return n?{...o(n),kind:t.kind}:null})():null,s=(t?.guides??[]).flatMap(t=>{let n=a(e.target,t.from),r=a(e.target,t.to);if(!n||!r)return[];let i=o(n),s=o(r);return[{x1:i.x,y1:i.y,x2:s.x,y2:s.y}]});O({marker:i,guides:s,path:{pts:n,rubber:r,closed:!!e.b}})},se=(e,t)=>{let r=_.domElement.getBoundingClientRect(),a=i(n(e),t.target);if(!a)return;if(t.arcEnd){let n=Dn(If(t).at(-1),t.arcEnd,a,eu);return ce({...t,bend:n,snap:Math.abs(n)===1?`half circle`:``,mouse:{x:e.clientX-r.left,y:e.clientY-r.top}})}let o=ae(a,t),s=o.axis?`on ${ff(t.target,o.axis).name} axis`:``,c={...t,hover:o.p,snap:[s,o.words].filter(Boolean).join(`, `),mouse:{x:e.clientX-r.left,y:e.clientY-r.top}};D(c),oe(c,o)},F=(e,t)=>ce(Hf(e,t)),ce=e=>{e&&(D(e),oe(e))},le=(e,t)=>{let n=e.target;if(n.kind!==`face`)return;let r=g(n.designId)?.steps[0];if(r?.kind!==`block`)return;let[i,a]=Kn(n.face.axis),o=e.shape===`circle`?{}:{u:e.foot?.width,v:e.foot?.height},s=Sr(t,n.face.rect,tu(e),{u:pr(r,i),v:pr(r,a)},o,p);if(!s.ok)return D({...e,error:s.error});let c=s.rect;if(e.shape===`circle`){let t=(c.u1-c.u0)/2,n={u:(c.u0+c.u1)/2,v:(c.v0+c.v1)/2};return Math.abs(c.v1-c.v0-2*t)>.01?D({...e,error:`A circle takes two distances: @3,2`}):D({...e,a:n,b:{u:n.u+t,v:n.v},typing:``,error:void 0,offset:!1,place:s.place})}D({...e,a:{u:c.u0,v:c.v0},b:{u:c.u1,v:c.v1},typing:``,error:void 0,offset:!1,place:s.place})},ue=e=>e.target.kind===`face`&&!e.piece?e.target.face.rect:null,I=e=>{if(e.button!==0||!te())return;let t=S.current;if(!t)return void(ne=N(e));if(e.pointerType===`touch`&&t.b&&!t.offset){let n=re(e,t);n!==null&&D({...t,grab:n-(t.depth??0),...t.shape===`line`&&!t.depth?{from:{x:e.clientX,y:e.clientY}}:{}})}},de=()=>{ne&&D(null),ne=!1},L=e=>{if(M(e))return;let r=S.current;if(!r&&t.showPlane){let r=Ru(Pu.get()),a=r&&Lu.has(b.current)?d(n(e)):null,o=a&&a!==`blocked`&&a!==`curved`&&a.kind===`floor`?i(n(e),a):null;t.showPlane(o&&r?{axis:r,at:r===`y`?o.v:o.u,across:r===`y`?o.u:o.v}:null)}if(r?.offset)return O(null);if(r?.b)return fe(r)?ie(e,r):void 0;if(r?.shape===`line`)return se(e,r);let a=_.domElement.getBoundingClientRect(),o={x:e.clientX-a.left,y:e.clientY-a.top},s=n(e),f=r?r.target:d(s);if(f===`curved`||f===`blocked`)return O(null);let p=i(s,f);if(!p)return O(null);if(r?.shape===`circle`)return O(null),D({...r,hover:p,snap:``,mouse:o});let m=r?.piece&&f.kind===`face`?l(p,f,r.a):c(p,f,r?[r.a]:[]);r?(u(f,m),D({...r,hover:m.p,snap:m.words,mouse:o})):u(f,m,{words:m.words,mouse:o})},fe=e=>E()||b.current===`push`||e.target.kind===`floor`||!!e.piece||!!e.whole,pe=(e,n)=>j?(j=null,t.holdView?.(!1),!1):(b.current===`select`&&t.holdView?.(!1),e.button===0&&me(e,n),!0),me=(e,t)=>{let n=Ad(e,t),r=S.current,i=e.pointerType===`touch`;if(ne)ne=!1,n&&r&&!r.b&&P(e,r),n&&r?.whole&&r.depth&&C.current(r,r.depth);else{if(i&&n&&r?.b&&!r.offset&&r.depth)return C.current(r,r.depth);if(!r)return void(!n&&N(e));if(!r.b)return P(e,r);!n&&r.depth&&C.current(r,r.depth)}};return{drawing:te,drawDown:I,drawMove:L,drawUp:pe,drawKey:e=>{let t=S.current;if(!t||!te()||e.ctrlKey||e.metaKey||e.altKey)return;let n=e.target;if(n&&(n.tagName===`INPUT`||n.tagName===`TEXTAREA`||n.isContentEditable))return;let r=t.typing??``;if(e.key.toLowerCase()===`w`&&!Bd(e)&&!r&&(t.b||t.shape===`line`&&(t.pts?.length??0)>=2))return e.preventDefault(),e.stopPropagation(),w.current(`follow`);if(t.shape===`line`&&!t.b&&!r&&e.key.length===1&&!Bd(e)){let n=Gf(t,e.key,Date.now());if(n)return e.preventDefault(),e.stopPropagation(),ce(n)}if(e.key===`Enter`&&r.trim()){let n=qf(t,p,f().map(e=>e.name));if(n)return e.preventDefault(),n.shape===`line`?ce(n):D(n)}if(e.key===`Enter`&&!r.trim()&&t.arcEnd)return e.preventDefault(),ce(Uf(t,t.bend??0));if(e.key===`Backspace`&&!r&&t.arcEnd)return e.preventDefault(),ce(Wf(t));if(t.shape===`line`&&!t.b){let n=t.pts??[t.a],i=n[n.length-1];if(e.key.startsWith(`Arrow`)){e.preventDefault(),e.stopPropagation();let n=e.key===`ArrowRight`?`red`:e.key===`ArrowLeft`?`green`:e.key===`ArrowUp`?`blue`:null,r=n?[`u`,`v`].find(e=>ff(t.target,e).name===n):void 0;return D({...t,lock:!r||t.lock===r?void 0:r})}if(e.key===`Enter`){if(e.preventDefault(),!r.trim())return ce(Bf(t));let n=p(r);return n.ok?n.mm>0?F(t,xf(i,t.hover??{u:i.u+1,v:i.v},n.mm)):D({...t,error:`How long?`}):D({...t,error:n.error})}if(e.key===`Backspace`&&!r){e.preventDefault();let n=Wf(t);return n?ce(n):D(null)}}if(e.key===`Backspace`&&!r&&t.shape===`line`&&t.b)return e.preventDefault(),ce(Vf(t));if(e.key===`Enter`){if(!r.trim()){t.b&&t.depth&&(e.preventDefault(),C.current(t,t.depth));return}if(e.preventDefault(),t.offset)return le(t,`@${r.replace(/^\s*@/,``)}`);if(t.b&&t.shape!==`line`&&t.target.kind===`face`&&/^\s*@/.test(r))return le(t,r);if(t.b&&t.shape!==`line`&&m(r)){let e=h(r);if(!e.ok)return D({...t,error:e.error});if(t.shape===`circle`)return D({...t,b:{u:t.a.u+e.width/2,v:t.a.v},typing:``,error:void 0});let n=iu(zn(t.a,e.width,e.height,t.b),ue(t)),i={u:t.b.u<t.a.u?n.u0:n.u1,v:t.b.v<t.a.v?n.v0:n.v1};return D({...t,a:{u:t.b.u<t.a.u?n.u1:n.u0,v:t.b.v<t.a.v?n.v1:n.v0},b:i,typing:``,error:void 0,foot:e.exprs,place:void 0})}if(t.b&&t.shape===`circle`&&/⌀|dia(?![a-z_])|^\s*d(?![a-z_])/i.test(r)){let e=p(r.replace(/⌀|dia(?![a-z_])|^\s*d(?=\s*[\d.(])/gi,``));return!e.ok||!(e.mm>0)?D({...t,error:e.ok?`How big across?`:e.error}):D({...t,b:{u:t.a.u+e.mm/2,v:t.a.v},typing:``,error:void 0})}if(t.b){let e=p(r);if(!e.ok)return D({...t,error:e.error});if(Math.abs(e.mm)<.1)return D({...t,error:`How far? More than nothing.`});let n=t.target.kind===`face`?Du(e.mm,t.depth):e.mm;return C.current(t,n,e.expr&&n!==e.mm?`-(${e.expr})`:e.expr)}if(t.shape===`circle`){let e=p(r.replace(/⌀/g,``));return e.ok?e.mm>0?D({...t,b:{u:t.a.u+e.mm/2,v:t.a.v},hover:null,typing:``,error:void 0}):D({...t,error:`How big across?`}):D({...t,error:e.error})}let n=h(r);if(!n.ok)return D({...t,error:n.error});let i=iu(zn(t.a,n.width,n.height,t.hover),ue(t));return D({...t,a:{u:i.u0,v:i.v0},b:{u:i.u1,v:i.v1},hover:null,typing:``,error:void 0,foot:n.exprs})}if(e.key===`Backspace`)return e.preventDefault(),D({...t,typing:r.slice(0,-1),error:void 0});e.key.length===1&&/^[\w.,/ ×*"'\-+()=⌀@]$/.test(e.key)&&(e.preventDefault(),D({...t,typing:r+e.key,error:void 0}))},lineHint:oe,cancelPress:de,selectDown:ee}}var Xf={b:`box`,l:`line`,r:`rect`,c:`circle`,p:`push`,f:`edge`,m:`move`,q:`rotate`,e:`delete`,t:`tape`,o:`offset`,a:`arc`,d:`dim`,w:`follow`,x:`section`,i:`mirror`,s:`scale`};function Zf(e){let{camera:t,controls:n,content:r,sketchNow:i,toolNow:a,draftNow:o,runNow:s,unitNow:c,pickTool:l,carried:u,setCarryInfo:d}=e,f=()=>{let e=Al(r,!0);if(!e)return;let i=Ml(t,e.box,t.position.clone().sub(n.target),{minRadius:250});t.position.copy(i.position),n.target.copy(i.target),n.update()},p=``,m=null,h={x:60,y:60},g=e=>d(p||e?{mouse:h,text:`${p}▏ Enter`,sub:e??`name a size: leg = 28`}:null);return{freeKey:e=>{if(!i.current||o.current||u()||e.ctrlKey||e.metaKey||e.altKey)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;if(!p&&e.shiftKey&&e.key.toLowerCase()===`z`)return e.preventDefault(),e.stopPropagation(),f(),!0;if(p&&e.key===`Escape`)return p=``,g(),!0;if(p&&e.key===`Backspace`)return e.preventDefault(),p=p.slice(0,-1),g(),!0;if(p.length===1&&m&&(e.key===`Enter`||e.key===`Escape`))return p=``,m=null,!0;if(p.length===1&&m&&Date.now()-m.at>1500&&(p=``,m=null),p&&e.key===`Enter`){e.preventDefault();let t=In(p);return t?(s.current?.({name:`size.set`,inputs:{name:t.name,expr:t.expr,unit:c.current}}),p=``,g(),!0):(g(`Type a name, = and its size: leg = 28`),!0)}if(!p&&!Bd(e)&&(e.key===` `||e.key.length===1&&Xf[e.key.toLowerCase()])){let t=e.key===` `?`select`:Xf[e.key.toLowerCase()];return e.preventDefault(),e.stopPropagation(),e.key!==` `&&(m={tool:a.current,at:Date.now()},p=e.key),l.current(t),!0}return e.key.length===1&&/^[\w.,/ ×*"'\-+()=]$/.test(e.key)&&(p||/^[a-z_]$/i.test(e.key))?(e.preventDefault(),e.stopPropagation(),m&&p.length===1&&(Date.now()-m.at>1500?p=``:l.current(m.tool),m=null),p+=e.key,g(),!0):!1},mouseAt:e=>{h=e}}}function Qf(e,t,n,r=15){let i=0,a=0,o=!1,s=()=>{i=0,o||(a=e()?r:a-1,a>0&&(i=t(s)))};return{invalidate:()=>{o&&=!1,a=r,i||=t(s)},stop:()=>{o=!0,i&&n(i),i=0},running:()=>i!==0}}function $f(e,t,n){let r=null,i=0,a=()=>{i=0;let t=r;r=null,t!==null&&e(t)};return{push:e=>{r=e,i||=t(a)},flush:()=>{i&&n(i),a()},cancel:()=>{i&&n(i),i=0,r=null}}}function ep(e,t=120){let n=!0,r=-1/0;return{changed:()=>void(n=!0),dragged:()=>{e()-r>=t&&(n=!0)},take:()=>n?(n=!1,r=e(),!0):!1}}function tp(e){let t=Mu(e.store);return(0,Z.jsxs)(Z.Fragment,{children:[t&&(t.marker||t.guides.length>0||t.path||t.carry||t.protractor||t.grips)&&(0,Z.jsxs)(`svg`,{className:`draw-hints`,"aria-hidden":`true`,children:[t.guides.map((e,t)=>(0,Z.jsx)(`line`,{x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2,className:`draw-guide`},t)),t.path&&t.path.pts.length>0&&(0,Z.jsxs)(Z.Fragment,{children:[t.path.closed?(0,Z.jsx)(`polygon`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape closed`}):(0,Z.jsx)(`polyline`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape`}),t.path.rubber&&(0,Z.jsx)(`line`,{x1:t.path.rubber.x1,y1:t.path.rubber.y1,x2:t.path.rubber.x2,y2:t.path.rubber.y2,stroke:t.path.rubber.color,className:`draw-rubber`}),t.path.pts.map((e,t)=>(0,Z.jsx)(`circle`,{cx:e.x,cy:e.y,r:t===0?4.5:3,className:t===0?`draw-start`:`draw-point`},t))]}),t.carry&&(0,Z.jsx)(`line`,{x1:t.carry.x1,y1:t.carry.y1,x2:t.carry.x2,y2:t.carry.y2,stroke:t.carry.color,className:`draw-rubber`}),t.grips?.map((e,t)=>(0,Z.jsx)(`rect`,{x:e.x-5,y:e.y-5,width:10,height:10,className:e.on?`scale-grip on`:`scale-grip`},t)),t.protractor&&(0,Z.jsxs)(`g`,{className:`protractor`,children:[(0,Z.jsx)(`circle`,{cx:t.protractor.cx,cy:t.protractor.cy,r:46}),(0,Z.jsx)(`line`,{x1:t.protractor.cx-52,y1:t.protractor.cy,x2:t.protractor.cx+52,y2:t.protractor.cy}),(0,Z.jsx)(`line`,{x1:t.protractor.cx,y1:t.protractor.cy,x2:t.protractor.x2,y2:t.protractor.y2,className:`arm`})]}),t.marker&&(0,Z.jsx)(np,{...t.marker})]}),t?.words&&!e.drafting&&t.mouse&&(0,Z.jsx)(`div`,{className:`draw-readout aim${e.docked?` docked`:``}`,style:e.docked?void 0:{left:t.mouse.x+16,top:t.mouse.y+16},children:t.words})]})}function np(e){let{x:t,y:n,kind:r}=e;switch(r){case`corner`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-end`});case`midpoint`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-mid`});case`center`:return(0,Z.jsxs)(`g`,{className:`snap-center`,children:[(0,Z.jsx)(`circle`,{cx:t,cy:n,r:7}),(0,Z.jsx)(`line`,{x1:t-10,y1:n,x2:t+10,y2:n}),(0,Z.jsx)(`line`,{x1:t,y1:n-10,x2:t,y2:n+10})]});case`edge`:return(0,Z.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,className:`snap-edge`});case`middle`:return(0,Z.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,transform:`rotate(45 ${t} ${n})`,className:`snap-middle`});case`lined-up`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:4,className:`snap-lined`});default:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:3,className:`snap-step`})}}function rp(e){let t=null,n=null,r=null,i=``,a={x:60,y:60},o=n=>{if(!t)return e.show(null,null);let o=r?Te(t.at,r,e.format):null,s=r?{a:t.at,b:r}:null;if(i)return e.show(s,{mouse:a,text:`${i}▏ Enter`,sub:n??`a guide line that far`});e.show(s,{mouse:a,text:o?.text??`from here`,sub:n??(o?.sub||(t.plane?`click the other point, or type a distance for a guide line`:`click the other point`))})},s=()=>{t=n=r=null,i=``,e.show(null,null)},c=!1;return{reset:s,move(i){if(a=e.mouse(i),c)return;let s=e.spot(i);if(!t)return e.show(null,s?{mouse:a,text:`Click to measure from here`}:null);n=t.plane?.under(i)??n,r=s?.at??r,o()},click(s){a=e.mouse(s);let l=e.spot(s);if(l){if(!t||c)return c=!1,t=l,n=r=null,i=``,o();r=l.at,c=!0,i=``,o()}},key(r){if(!t||r.ctrlKey||r.metaKey||r.altKey)return!1;let a=r.target;if(a&&(a.tagName===`INPUT`||a.tagName===`TEXTAREA`||a.isContentEditable))return!1;let l=()=>(r.preventDefault(),r.stopPropagation(),!0);if(r.key===`Escape`)return c=!1,s(),l();if(c||!t.plane||!t.on)return!1;if(r.key===`Backspace`)return i=i.slice(0,-1),o(),l();if(r.key===`Enter`){if(!i.trim())return!1;let r=/^\s*-/.test(i),a=e.read(i.replace(/^\s*-/,``));if(!a.ok||!(a.mm>0))return o(a.ok?`How far?`:a.error),l();let{line:c}=se(t.on,n,r?-a.mm:a.mm,t.plane.face);return e.run({name:`guide.add`,inputs:{roomId:e.roomId(),a:t.plane.toRoom(c.a),b:t.plane.toRoom(c.b)}}),s(),l()}return r.key.length===1&&(Bd(r)||(i?/^[\d.,/ "'\-+()*mcin]$/.test(r.key):/^[\d.\-]$/.test(r.key)))?(i+=r.key,o(),l()):!1}}}var ip=.05;function ap(e,t){let n=t.flatMap(e=>e.kind===`push`&&e.by<0?[{axis:e.axis,block:cr(e)}]:e.kind===`solid`&&e.op===`subtract`?e.pieces.flatMap(On).map(e=>({axis:`z`,block:e})):[]);if(n.length===0)return e.faces.map(()=>null);let r=e.box;return e.faces.map(e=>{let t=e.normal,i=e.box;if(t.x>.999&&i.x1>r.x1-ip||t.x<-.999&&i.x0<r.x0+ip||t.y>.999&&i.y1>r.y1-ip||t.y<-.999&&i.y0<r.y0+ip||t.z>.999&&i.z1>r.z1-ip||t.z<-.999&&i.z0<r.z0+ip)return null;let a=n.find(e=>i.x0>=e.block.x0-ip&&i.x1<=e.block.x1+ip&&i.y0>=e.block.y0-ip&&i.y1<=e.block.y1+ip&&i.z0>=e.block.z0-ip&&i.z1<=e.block.z1+ip);return a?Math.abs(t[a.axis])>.5?`floor`:`wall`:null})}var op={floor:.7,wall:.52},sp=new WeakMap,cp=new WeakMap;function lp(e,t,n){let r=ap(e,t);if(!r.some(Boolean))return null;let i=n.getAttribute(`position`),a=new Float32Array(i.count*3).fill(1),o=[];for(let t=0;t<e.faceOf.length;t++){let n=r[e.faceOf[t]];if(n){a.fill(op[n],t*9,t*9+9);for(let e=0;e<3;e++)o.push(i.getX(t*3+e),i.getY(t*3+e),i.getZ(t*3+e))}}let s=new K;s.setAttribute(`position`,new $t(o,3));let c=new Ot(s,20).getAttribute(`position`);return s.dispose(),{color:new vt(a,3),edges:c}}function up(e,t,n,r){if(r===`Wire`)return;let i=e.children.find(e=>e instanceof H);if(!i)return;let a=i.geometry,o=cp.get(t);if(o===void 0&&cp.set(t,o=lp(t,n,a)),!o)return;a.setAttribute(`color`,o.color);let s=i.material,c=sp.get(s);c||(c=s.clone(),c.vertexColors=!0,sp.set(s,c)),i.material=c;let l=new K;l.setAttribute(`position`,o.edges);let u=new Je(l,new it({color:2760984}));u.position.copy(i.position),u.userData.pocketEdges=!0,u.raycast=()=>{},e.add(u)}var dp=304.8,fp=609.6,pp=.82,mp=11901812,hp=14205596,gp=new Map(ee.map(e=>[Ie(e),e.hex])),_p=new Map(ue.map(e=>[e.name,e])),vp=[`x`,`y`,`z`];function yp(e,t){let n=Re(t),r=C(t).map(e=>e.axis),i=new Float32Array(e.faceOf.length*6);for(let t=0;t<e.faceOf.length;t++){let a=e.faces[e.faceOf[t]].normal,o=vp.reduce((e,t)=>Math.abs(a[t])>Math.abs(a[e])?t:e,`x`),s=n===o?r.find(e=>e!==o):n,c=vp.find(e=>e!==o&&e!==s);[0,2,1].forEach((n,r)=>{let a=e.triangles[t*3+n],o=t=>e.positions[a*3+vp.indexOf(t)];i[(t*3+r)*2]=o(c)/dp,i[(t*3+r)*2+1]=o(s)/fp})}return i}function bp(e,t){return e?.wood&&_p.has(e.wood)?{color:_p.get(e.wood).clearCoat,wood:_p.get(e.wood)}:e?.paint&&gp.has(e.paint)?{color:gp.get(e.paint)}:t?{color:/mdf/i.test(t.name)?mp:hp}:null}function xp(e,t,n,r,a,o){if(r!==`Textured`&&r!==`Colored`)return;let s=n.material?a?.get(n.material):void 0;if(!n.finish&&!s&&!n.faces)return;let c=e.children.find(e=>e instanceof H);if(!c)return;let l=c.geometry,u=c.material,d=bp(n.finish,s),f=[],p=new Map,m=(e,t,n)=>{let i=p.get(e);if(i!==void 0)return i;let a=u.clone();return t&&(a.color=new wt(t.color),a.map=t.wood&&r===`Textured`?o(t.wood):null,t.wood&&r===`Colored`&&(a.color=new wt(t.wood.swatch))),n&&a.color.multiplyScalar(pp),a.roughness=t?.wood?.5:a.roughness,f.push(a),p.set(e,f.length-1),f.length-1},h=t.faces.map(e=>{let t=qn(e),r=t?i(n,t.axis,t.side,t.at):null,a=r?n.faces?.[r]:void 0;if(!a)return m(`shape`,d,!1);let o=bp(a,void 0)??d;return m(`${r}`,o,!!a.band)});l.setAttribute(`uv`,new vt(yp(t,n),2)),l.clearGroups();let g=0;for(let e=1;e<=t.faceOf.length;e++)e<t.faceOf.length&&h[t.faceOf[e]]===h[t.faceOf[g]]||(l.addGroup(g*3,(e-g)*3,h[t.faceOf[g]]),g=e);c.material=f}function Sp(e){let t=e.scenes.filter(t=>t.roomId===e.roomId),[n,r]=(0,J.useState)(null),[i,a]=(0,J.useState)(``),o=()=>{if(n===`new`){let t=e.view();t&&e.run({name:`scene.add`,inputs:{roomId:e.roomId,eye:t.eye,target:t.target,...t.hideRoom?{hideRoom:!0}:{},...t.section?{section:t.section}:{},...i.trim()?{name:i}:{}}})}else n&&i.trim()&&i.trim()!==t.find(e=>e.id===n)?.name&&e.run({name:`scene.rename`,inputs:{sceneId:n,name:i}});r(null)},s=(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`View name`,placeholder:`Front`,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`&&o(),e.key===`Escape`&&r(null)},onBlur:()=>r(null)});return(0,Z.jsxs)(`div`,{className:`scene-bar`,role:`toolbar`,"aria-label":`Saved views`,children:[t.map(t=>n===t.id?(0,Z.jsx)(`span`,{children:s},t.id):(0,Z.jsxs)(`span`,{className:`scene-chip`,children:[(0,Z.jsx)(`button`,{onClick:()=>e.go(t),onDoubleClick:()=>(r(t.id),a(t.name)),title:`Go to ${t.name} (double-click to rename)`,children:t.name}),(0,Z.jsx)(`button`,{className:`scene-drop`,onClick:()=>e.run({name:`scene.remove`,inputs:{sceneId:t.id}}),title:`Take away ${t.name}`,"aria-label":`Take away ${t.name}`,children:(0,Z.jsx)(q,{name:`close`,size:14})})]},t.id)),n===`new`?s:(0,Z.jsx)(`button`,{className:`scene-add`,onClick:()=>(r(`new`),a(``)),title:`Keep this view by name (type it and press Enter)`,children:`+ Save view`})]})}function Cp(e){let t=Ce[e.step],[n,r]=(0,J.useState)(!1),i=t=>e.touch?t.replace(/\bShift-click\b/g,`Shift-tap`).replace(/\bRight-click\b/g,`Press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/press Enter/g,`tap Enter`):t;if(e.folded){let a=t?`${e.step+1} of ${Ce.length}: ${t.title}`:`Side table: done`;return(0,Z.jsxs)(`aside`,{className:`walk-card walk-line${n?` open`:``}`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Z.jsxs)(`div`,{className:`walk-head`,children:[(0,Z.jsxs)(`button`,{className:`walk-toggle`,"aria-expanded":n,onClick:()=>r(!n),title:n?`Fold the steps`:`Show the steps`,children:[(0,Z.jsx)(`span`,{children:a}),(0,Z.jsx)(q,{name:n?`down`:`right`,size:14})]}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),n&&(t?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`ol`,{children:t.how.map(e=>(0,Z.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Z.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Z.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`}))]})}return(0,Z.jsxs)(`aside`,{className:`walk-card`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Z.jsxs)(`div`,{className:`walk-head`,children:[(0,Z.jsx)(`strong`,{children:`Make a side table`}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),t?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`div`,{className:`walk-dots`,"aria-hidden":`true`,children:Ce.map((t,n)=>(0,Z.jsx)(`span`,{className:n<e.step?`done`:n===e.step?`now`:``},t.id))}),(0,Z.jsxs)(`h4`,{children:[e.step+1,` of `,Ce.length,`: `,t.title]}),(0,Z.jsx)(`ol`,{children:t.how.map(e=>(0,Z.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Z.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Z.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`})]})}function wp(e){let[t,n]=(0,J.useState)(()=>ie());(0,J.useEffect)(()=>{let e=()=>n(ie());return window.addEventListener(Ae,e),()=>window.removeEventListener(Ae,e)},[]);let r=e.designs.map(e=>e.id).join();if((0,J.useEffect)(()=>{if(!t)return;let r=e.designs.map(e=>e.id),i=t.room===e.roomId?(t.before??[]).filter(e=>r.includes(e)):r;if(t.room===e.roomId&&i.length===(t.before??[]).length)return;let a={room:e.roomId,before:i};Pe(a),n(a)},[t,e.roomId,r]),!t||t.room!==e.roomId)return null;let i=t.before??[],a=e.designs.filter(e=>!i.includes(e.id));return(0,Z.jsx)(Cp,{step:ge(e.designs,i),made:a,touch:e.touch,folded:e.folded,onClose:()=>{Pe(null),n(null)}})}var Tp=25.4,$=(e,t,n)=>({u:e*Tp,v:t*Tp,...n?{bulge:n}:{}}),Ep=1,Dp=Math.SQRT2-1,Op={axis:`z`,side:1,at:0,closed:!0,pts:[{u:Ep,v:0,bulge:Dp},{u:0,v:Ep,bulge:Dp},{u:-1,v:0,bulge:Dp},{u:0,v:-1,bulge:Dp}]},kp={axis:`z`,side:1,at:0,closed:!1,pts:[{u:0,v:0},{u:24*Tp,v:0}]},Ap=[{name:`Turned leg`,turned:!0,profile:[$(0,0),$(.55,0),$(.75,2),$(.5,2.4,.8),$(.5,3.4),$(.55,4),$(.7,7),$(.78,10),$(.72,14),$(.6,18),$(.55,22,.8),$(.55,23),$(1,23.5),$(1,29),$(0,29)]},{name:`Tapered leg`,turned:!0,profile:[$(0,0),$(.625,0),$(1,29),$(0,29)]},{name:`Bun foot`,turned:!0,profile:[$(0,0),$(1.25,0,.7),$(1.4,2.25),$(1,2.5),$(1,3),$(0,3)]},{name:`Knob`,turned:!0,profile:[$(0,0),$(.375,0),$(.25,.4),$(.625,.7,.35),$(0,1.05)]},{name:`3-1/4 crown`,profile:[$(0,0),$(.25,0),$(.25,.375),$(.5,.375,-.2),$(1.25,2.5,.8),$(1.25,3),$(1.25,3.25),$(0,3.25)]},{name:`Cove molding`,profile:[$(0,0),$(.75,0),$(.75,.125,-Dp),$(.125,.75),$(0,.75)]},{name:`Ogee edge`,profile:[$(0,0),$(1,0),$(1,.125,.3),$(.7,.4,-.3),$(.35,.65),$(.35,.75),$(0,.75)]}],jp=null;function Mp(e){if(jp)return jp;let t={source:`user`,at:`2026-11-29T00:00:00Z`};return jp=Ap.map(n=>{let r=g(m(`Library`)),i=(i,a)=>{let o=h(r,{name:i,inputs:a},t,e);if(!o.ok)throw Error(`${n.name}: ${o.error}`);r=o.session};return i(`room.add`,{}),i(`design.sweep`,{roomId:`r1`,name:n.name,profile:n.profile,path:n.turned?Op:kp,out:n.turned?-1:1}),Me(r.job,r.job.rooms[0].designs,n.name)}),jp}var Np=160,Pp=120;function Fp(e){let t=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],n=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],i=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},a=i([1,-1.4,.8]),o=i(r([0,0,1],a)),s=r(a,o),c=[];for(let l of e){let e=S(l);if(!e)return;let u=new Map;for(let n of e.triangles){let[a,o,s]=[e.points[n[0]],e.points[n[1]],e.points[n[2]]],c=i(r(t(o,a),t(s,a)));for(let e=0;e<3;e++){let t=n[e],r=n[(e+1)%3],i=t<r?`${t}-${r}`:`${r}-${t}`,a=u.get(i);a?a.normals.push(c):u.set(i,{i:t,j:r,normals:[c]})}}for(let t of u.values()){let[r,i]=t.normals,l=t.normals.map(e=>n(e,a)>1e-6);if(!l.some(Boolean)||!(!i||n(r,i)<Math.cos(25*Math.PI/180))&&l[0]===l[1])continue;let u=e.points[t.i],d=e.points[t.j];c.push([n(u,o),n(u,s),n(d,o),n(d,s)])}}if(!c.length)return;let l=c.flatMap(e=>[e[0],e[2]]),u=c.flatMap(e=>[e[1],e[3]]),[d,f,p,m]=[Math.min(...l),Math.max(...l),Math.min(...u),Math.max(...u)],h=Math.max(f-d,m-p,1),g=e=>Math.round(e/h*1e3),_=[...new Set(c.map(e=>`M${g(e[0]-d)} ${g(m-e[1])}L${g(e[2]-d)} ${g(m-e[3])}`))].join(``),v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 ${g(f-d)+80} ${g(m-p)+80}"><path d="${_}" fill="none" stroke="#33414a" stroke-width="6" stroke-linecap="round"/></svg>`;return`data:image/svg+xml,${encodeURIComponent(v)}`}function Ip(e,t){if(typeof document>`u`)return;let n=[],r=e=>{e.visible&&=(n.push(e),!1)},i=new Gt;for(let n of e.content.children)t.includes(n.userData.designId)?i.expandByObject(n):r(n);for(let t of e.scene.children)t!==e.content&&!(t instanceof lt)&&r(t);if(i.isEmpty()){for(let e of n)e.visible=!0;return}let a=e.camera.clone(),o=Ml(a,i,new G(1,.8,1.2),{minRadius:60});a.position.copy(o.position),a.lookAt(o.target),a.updateProjectionMatrix(),e.renderer.render(e.scene,a);let s=document.createElement(`canvas`);s.width=Np,s.height=Pp;let c=s.getContext(`2d`),l=e.renderer.domElement,u;if(c&&l.width&&l.height){let e=Math.min(l.width,l.height*Np/Pp),t=e*Pp/Np;c.fillStyle=`#f7f5f1`,c.fillRect(0,0,Np,Pp),c.drawImage(l,(l.width-e)/2,(l.height-t)/2,e,t,0,0,Np,Pp),u=s.toDataURL(`image/jpeg`,.8)}for(let e of n)e.visible=!0;return e.renderer.render(e.scene,e.camera),u}var Lp=25.4/16,Rp=e=>Math.round(Math.round(e/Lp)*Lp*1e6)/1e6+0;function zp(e,t){let n=e.intersectObjects(t.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&e.face);if(n?.face&&n.face.normal.clone().transformDirection(n.object.matrixWorld).y>.9)return{x:Rp(n.point.x),y:Rp(n.point.z),z:Rp(Math.max(0,n.point.y))};let r=e.ray.intersectPlane(new ut(new G(0,1,0),0),new G);return r?{x:Rp(r.x),y:Rp(r.z),z:0}:null}function Bp(e,t,n,r){let i=t.getBoundingClientRect(),a=new ht;return a.setFromCamera(new At((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),zp(a,r)}function Vp(e,t,n,r,i){let a=Object.fromEntries(Object.entries(r).filter(([,e])=>e.trim()));return{name:`library.place`,inputs:{roomId:e,piece:{name:t.name,designs:t.designs,sizes:t.sizes},x:n.x,y:n.y,...n.z>0?{z:n.z}:{},...Object.keys(a).length?{sizes:a,unit:i}:{}}}}var Hp=`cabinetcad.library`,Up=`cabinetcad-library`,Wp=500,Gp=()=>typeof localStorage<`u`?localStorage:null,Kp=e=>typeof e==`string`&&/^data:image\/(png|jpeg|svg\+xml)[;,]/.test(e)&&e.length<2e5?e:void 0;function qp(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,Wp)){let e=xe(n);if(typeof e==`string`)continue;let r=n,i=Kp(r.picture);t.push({...e,id:typeof r.id==`string`?r.id:`p${t.length+1}`,savedAt:typeof r.savedAt==`string`?r.savedAt:``,...i?{picture:i}:{}})}return t}function Jp(){try{return qp(JSON.parse(Gp()?.getItem(Hp)??`[]`))}catch{return[]}}var Yp=null,Xp=new Set,Zp=()=>Yp??=Jp();function Qp(e){try{Gp()?.setItem(Hp,JSON.stringify(e))}catch{return`Your library is full: take some pieces out, or export it and start a lighter one.`}Yp=e;for(let e of Xp)e();return null}var $p=e=>{let t=e.length+1;for(;e.some(e=>e.id===`p${t}`);)t++;return`p${t}`};function em(e,t,n=new Date().toISOString()){let r=Zp().filter(t=>t.name!==e.name),i=Kp(t);return Qp([{...e,id:$p(Zp()),savedAt:n,...i?{picture:i}:{}},...r])}var tm=e=>Qp(Zp().filter(t=>t.id!==e)),nm=()=>JSON.stringify({kind:Up,version:1,pieces:Zp().map(({sample:e,...t})=>t)});function rm(e){let t;try{t=JSON.parse(e)}catch{return`That isn't a CabinetCAD library file.`}let n=t;if(!n||n.kind!==Up||!Array.isArray(n.pieces))return`That isn't a CabinetCAD library file.`;let r=qp(n.pieces),i=[...Zp()],a=0;for(let e of r){if(i.some(t=>t.name===e.name&&JSON.stringify([t.designs,t.sizes])===JSON.stringify([e.designs,e.sizes])))continue;let t=e.name;for(let n=2;i.some(e=>e.name===t);n++)t=`${e.name} ${n}`;i=[...i,{...e,name:t,id:$p(i)}],a++}return Qp(i)??{added:a,skipped:n.pieces.length-r.length}}var im=e=>(Xp.add(e),()=>Xp.delete(e)),am=()=>(0,J.useSyncExternalStore)(im,Zp,Zp),om=null,sm=new Map;function cm(){return om??=Mp(r(ve).registry).map(e=>({...e,id:`sample:${e.name}`,savedAt:``,sample:!0})),om}var lm=e=>{if(e.picture)return e.picture;if(!sm.has(e.id)){let t=Fp(e.designs);if(!t)return;sm.set(e.id,t)}return sm.get(e.id)};function um(e){let t=am(),{open:n}=e,[r,i]=(0,J.useState)(null),[a,o]=(0,J.useState)({}),[s,c]=(0,J.useState)(null),l=(0,J.useRef)(null),u=(0,J.useMemo)(()=>n?[...t,...cm()]:[],[n,t]),d=u.find(e=>e.id===r)??null,f=e=>{i(e),o({}),c(null)},p=(0,J.useRef)(()=>{});p.current=(t,n)=>{let i=u.find(e=>e.id===n);i&&(e.run(Vp(e.roomId,i,t,n===r?a:{},e.unit)),f(null))},(0,J.useEffect)(()=>{let t=n?e.view():null;if(!t)return;let i=t.renderer.domElement,a=e=>Bp(e,i,t.camera,t.content),o=null,s=e=>{r&&e.button===0&&(e.stopImmediatePropagation(),o={x:e.clientX,y:e.clientY})},c=e=>{if(!r||e.button!==0||!o)return;e.stopImmediatePropagation();let t=Math.hypot(e.clientX-o.x,e.clientY-o.y)>8;o=null;let n=t?null:a(e);n&&p.current(n,r)},l=e=>r&&e.key===`Escape`&&f(null),u=e=>e.dataTransfer?.types.includes(`application/x-cabinetcad-piece`)&&e.preventDefault(),d=e=>{let t=e.dataTransfer?.getData(`application/x-cabinetcad-piece`);if(!t)return;e.preventDefault();let n=a(e);n&&p.current(n,t)};return i.addEventListener(`pointerdown`,s,!0),i.addEventListener(`pointerup`,c,!0),i.addEventListener(`dragover`,u),i.addEventListener(`drop`,d),window.addEventListener(`keydown`,l),()=>{i.removeEventListener(`pointerdown`,s,!0),i.removeEventListener(`pointerup`,c,!0),i.removeEventListener(`dragover`,u),i.removeEventListener(`drop`,d),window.removeEventListener(`keydown`,l)}},[n,r]);let m=async()=>{let e=nm();try{if(!M())return z(`CabinetCAD library.json`,e,`application/json`),c(`Downloaded CabinetCAD library.json`);let t=await re(`CabinetCAD library`,{name:`CabinetCAD library`,extension:`json`});if(!t)return;await x(t,e),c(`Saved ${t}`)}catch(e){c(`It couldn't be saved: ${e instanceof Error?e.message:String(e)}`)}},h=async e=>{if(!e)return;let t=rm(await e.text());c(typeof t==`string`?t:`Brought in ${t.added} piece${t.added===1?``:`s`}.${t.skipped?` ${t.skipped} couldn't be read.`:``}`)};return(0,Z.jsxs)(Z.Fragment,{children:[!e.noButton&&(0,Z.jsx)(`button`,{className:`library-button${n?` on`:``}`,"aria-pressed":n,onClick:()=>(f(null),e.onOpen(!n)),title:`My library: saved pieces to put into the room`,children:`Library`}),n&&(0,Z.jsxs)(dm,{pieces:u,armed:r,onArm:e=>f(e===r?null:e),onRemove:tm,unit:e.unit,answers:a,onAnswer:(e,t)=>o(n=>({...n,[e]:t})),piece:d,children:[(0,Z.jsxs)(`div`,{className:`library-foot`,children:[(0,Z.jsx)(`button`,{onClick:()=>void m(),disabled:t.length===0,title:`Your saved pieces as one file`,children:`Export…`}),(0,Z.jsx)(`button`,{onClick:()=>l.current?.click(),title:`Bring in a library file`,children:`Import…`}),(0,Z.jsx)(`input`,{ref:l,type:`file`,accept:`application/json,.json`,hidden:!0,onChange:e=>(h(e.target.files?.[0]),e.target.value=``)})]}),s&&(0,Z.jsx)(`p`,{className:`muted small`,children:s})]})]})}function dm(e){let t=(t,n)=>{let r=wr(t,e.piece?.sizes??[],n??`in`);return r.ok?Ge(We)(r.mm):t};return(0,Z.jsxs)(`aside`,{className:`library-panel`,"aria-label":`My library`,children:[e.piece&&(0,Z.jsxs)(`div`,{className:`library-armed`,children:[(0,Z.jsx)(`strong`,{children:e.piece.name}),e.piece.sizes.map(n=>(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:n.name}),(0,Z.jsx)(`input`,{value:e.answers[n.name]??``,placeholder:t(n.expr,n.unit),onChange:t=>e.onAnswer(n.name,t.target.value),onKeyDown:e=>e.stopPropagation()})]},n.name)),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click in the room to put it in: on the floor, or on top of a shape. Esc to stop.`})]}),(0,Z.jsx)(`ul`,{children:e.pieces.map(t=>(0,Z.jsxs)(`li`,{className:t.id===e.armed?`on`:``,children:[(0,Z.jsxs)(`button`,{className:`library-card`,"aria-pressed":t.id===e.armed,draggable:!0,onDragStart:e=>e.dataTransfer.setData(`application/x-cabinetcad-piece`,t.id),onClick:()=>e.onArm(t.id),title:`${t.name}: click it, then click in the room (or drag it in)`,children:[lm(t)?(0,Z.jsx)(`img`,{src:lm(t),alt:``}):(0,Z.jsx)(`span`,{className:`library-nopic`}),(0,Z.jsx)(`span`,{children:t.name}),t.sample&&(0,Z.jsx)(`em`,{children:`Sample`})]}),!t.sample&&(0,Z.jsx)(`button`,{className:`library-drop`,onClick:()=>e.onRemove(t.id),title:`Take ${t.name} out of your library`,"aria-label":`Take ${t.name} out of your library`,children:(0,Z.jsx)(q,{name:`trash`,size:14})})]},t.id))}),e.children]})}function fm(e=()=>performance.now()){let t=new Map,n=0,r=0,i=!1;return{down(a,o,s){t.size===0&&(n=0,r=e(),i=!1),t.set(a,{x:o,y:s}),n=Math.max(n,t.size)},move(e,n,r){let a=t.get(e);a&&Math.hypot(n-a.x,r-a.y)>12&&(i=!0)},up(a){return!t.delete(a)||t.size>0||i||e()-r>300?null:n===2?`undo`:n===3?`redo`:null},cancel(e){t.delete(e),i=!0}}}function pm(e=()=>performance.now()){let t=null;return{tap(n,r){let i=e(),a=!!t&&i-t.t<=300&&Math.hypot(n-t.x,r-t.y)<=30;return t=a?null:{x:n,y:r,t:i},a}}}function mm(e,t,n){e.x+=n.x-t.x,e.y+=n.y-t.y,e.z+=n.z-t.z,t.x=n.x,t.y=n.y,t.z=n.z}var hm=(e,t)=>({x:e.x+t.x,y:e.y+t.y,z:e.z+t.z});function gm(e,t){return e.flatMap(e=>{if(!e.a||!e.b)return[];let[n,r,i,a]=[t(e.a),t(e.b),t(hm(e.a,e.off)),t(hm(e.b,e.off))];return n&&r&&i&&a?[{id:e.id,text:e.text,a:n,b:r,from:i,to:a}]:[]})}function _m(e){return(0,Z.jsx)(`svg`,{className:`dim-layer`,children:e.dims.map(t=>(0,Z.jsxs)(`g`,{className:`dim-mark${t.id&&t.id===e.picked?` picked`:``}${t.id?``:` preview`}`,children:[(0,Z.jsx)(`line`,{x1:t.a.x,y1:t.a.y,x2:t.from.x,y2:t.from.y,className:`dim-leader`}),(0,Z.jsx)(`line`,{x1:t.b.x,y1:t.b.y,x2:t.to.x,y2:t.to.y,className:`dim-leader`}),(0,Z.jsx)(`line`,{x1:t.from.x,y1:t.from.y,x2:t.to.x,y2:t.to.y}),(0,Z.jsx)(`circle`,{cx:t.from.x,cy:t.from.y,r:2.5}),(0,Z.jsx)(`circle`,{cx:t.to.x,cy:t.to.y,r:2.5}),(0,Z.jsx)(`text`,{x:(t.from.x+t.to.x)/2,y:(t.from.y+t.to.y)/2-5,textAnchor:`middle`,onPointerDown:n=>{t.id&&(n.stopPropagation(),e.onPick(t.id))},children:t.text})]},t.id||`preview`))})}function vm(e){let[t,n]=(0,J.useState)([]),{dims:r,preview:i,view:a,format:o}=e;return(0,J.useEffect)(()=>{let e=0,t=``,s=()=>{let c=a();if(c&&c.key!==t){t=c.key;let e=i?[{id:``,a:i.a,b:i.b,off:i.off,text:o(Math.hypot(i.b.x-i.a.x,i.b.y-i.a.y,i.b.z-i.a.z))}]:[];n(gm([...r,...e],c.project))}e=requestAnimationFrame(s)};return s(),()=>cancelAnimationFrame(e)},[r,i,a,o]),t.length?(0,Z.jsx)(_m,{dims:t,picked:e.picked,onPick:e.onPick}):null}var ym=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),bm=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,xm=e=>Math.hypot(e.x,e.y,e.z),Sm=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n});function Cm(e,t,n){let r={x:0,y:0,z:0},i=ym(t,e),a=xm(i);if(a<1e-6)return r;let o=Sm(r,i,1/a),s=Sm(e,o,a/2),c=Sm(n.look,o,-bm(n.look,o)),l=bm(n.dir,c);if(Math.abs(l)<1e-9)return r;let u=bm(ym(s,n.origin),c)/l,d=ym(Sm(n.origin,n.dir,u),s),f=Sm(d,o,-bm(d,o)),p=xm(f),m=e=>Math.round(e*1e3)/1e3+0;for(let e of[`x`,`y`,`z`])if(p>0&&Math.abs(f[e])/p>.94&&Math.abs(o[e])<.34)return{...r,[e]:m(Math.sign(f[e])*p)};return{x:m(f.x),y:m(f.y),z:m(f.z)}}function wm(e){let t=null,n=null,r={x:0,y:0,z:0},i=()=>{t=n=null,e.show(null,null)},a=(t,n)=>e.format(xm(ym(n,t))),o=i=>{let o=e.mouse(i);if(t&&n)return r=Cm(t.at,n.at,e.ray(i)),e.show({a:t.at,b:n.at,off:r},{mouse:o,text:a(t.at,n.at),sub:`move to pull it out, click to leave it`});let s=e.spot(i);if(!t)return e.show(null,s?{mouse:o,text:`Click the first point`}:null);s&&e.show({a:t.at,b:s.at,off:{x:0,y:0,z:0}},{mouse:o,text:a(t.at,s.at),sub:`click the other point`})};return{reset:i,move:o,click(a){if(t&&n){r=Cm(t.at,n.at,e.ray(a));let o=e=>({...e.at,...e.designId?{designId:e.designId}:{}});return e.run({name:`dim.add`,inputs:{roomId:e.roomId(),a:o(t),b:o(n),off:r}}),i()}let s=e.spot(a);if(s){if(!t)return t=s,e.show(null,{mouse:e.mouse(a),text:`from here`,sub:`click the other point`});xm(ym(s.at,t.at))<.1||(n=s,o(a))}},key(e){return e.key!==`Escape`||!t?!1:(e.preventDefault(),e.stopPropagation(),i(),!0)}}}var Tm=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),Em=e=>Math.round(e*1e4)/1e4+0;function Dm(e,t){if(e.target.kind===`floor`)return{origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0}};let n=e.target,r=t.find(e=>e.id===n.designId);if(!r)return null;let i=e=>Xn(r,Tr(n.face.axis,n.face.at,e)),a=i({u:0,v:0});return{origin:a,u:bn(Tm(i({u:1e3,v:0}),a)),v:bn(Tm(i({u:0,v:1e3}),a))}}function Om(e){if(!e.b)return null;if(e.shape===`line`)return e.pts&&e.pts.length>=2?[...e.pts]:null;if(e.shape===`circle`){let t=Math.hypot(e.b.u-e.a.u,e.b.v-e.a.v);return t>.5?[{u:e.a.u-t,v:e.a.v,bulge:1},{u:e.a.u+t,v:e.a.v,bulge:1}]:null}let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,i]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)];return n-t>=.5&&i-r>=.5?[{u:t,v:r},{u:n,v:r},{u:n,v:i},{u:t,v:i}]:null}function km(e,t){if(!e||e.offset||e.piece)return{};let n=Om(e);if(n){let r=Dm(e,t);return r?{profile:{pts:n,...r}}:{}}if(e.shape!==`line`||!e.pts||e.pts.length<2)return{};let r=e.target;return r.kind===`floor`?{path:{axis:`z`,side:1,at:0,pts:e.pts,closed:!1}}:{path:{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,pts:e.pts,closed:!1}}}function Am(e){let t=[],n=null;for(let r of e)(!n||Math.hypot(r.a.u-n.u,r.a.v-n.v)>.01)&&t.push([]),t.at(-1).push(r.a),n=r.b;let r=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,i=t.sort((e,t)=>r(t)-r(e))[0]??[];return i.filter((e,t)=>{let n=i[(t-1+i.length)%i.length],r=i[(t+1)%i.length],a=(e.u-n.u)*(r.v-e.v)-(e.v-n.v)*(r.u-e.u),o=Math.hypot(e.u-n.u,e.v-n.v)*Math.hypot(r.u-e.u,r.v-e.v);return o>0&&Math.abs(a)/o>1e-4})}function jm(e){let t=e.length,n=e.map((e,t)=>t).filter(n=>{let r=e[(n-1+t)%t],i=e[n],a=e[(n+1)%t],o=i.u-r.u,s=i.v-r.v,c=a.u-i.u,l=a.v-i.v;return(o*c+s*l)/(Math.hypot(o,s)*Math.hypot(c,l))<Math.cos(20*Math.PI/180)});return n.length?n.map((r,i)=>{let a=n[(i+1)%n.length],o=[e[r]];for(let n=r;n!==a;)n=(n+1)%t,o.push(e[n]);return o}):[[...e,e[0]]]}function Mm(e,t,n){let r=null;e.forEach((e,n)=>{for(let i=0;i+1<e.length;i++){let a=e[i],o=e[i+1],s=o.u-a.u,c=o.v-a.v,l=Math.max(0,Math.min(1,((t.u-a.u)*s+(t.v-a.v)*c)/(s*s+c*c||1))),u=Math.hypot(t.u-a.u-s*l,t.v-a.v-c*l);(!r||u<r.d)&&(r={i:n,d:u})}});let i=r;return i&&i.d<=n?i.i:null}function Nm(e,t){let n=e.length;if(!t.size)return null;if(t.size===n)return{pts:e.flatMap(e=>e.slice(0,-1)),closed:!0};let r=[...t].filter(e=>!t.has((e-1+n)%n));if(r.length!==1)return null;let i=[e[r[0]][0]];for(let a=0;a<t.size;a++)i.push(...e[(r[0]+a)%n].slice(1));return{pts:i,closed:!1}}function Pm(e,t,n){let r={axis:t.axis,side:t.side,at:t.at,pts:t.pts,closed:t.closed},i=Wn(t.pts,t.closed),a=Tr(t.axis,t.at,i[0]),o=Tr(t.axis,t.at,i[1]),s=bn(Tm(o,a)),c=mn(r),l=Ln(c,s),u=1;if(t.face){let e={x:(a.x+o.x)/2+l.x,y:(a.y+o.y)/2+l.y,z:(a.z+o.z)/2+l.z};_n(hn(t.axis,e),t.face)&&(u=-1)}let d={x:l.x*u,y:l.y*u,z:l.z*u},f=null;if(!e.round){let r=e=>n&&t.designId?xr(n,e):e,i=r(e.origin),o=Tm(r({x:e.origin.x+e.u.x*1e3,y:e.origin.y+e.u.y*1e3,z:e.origin.z+e.u.z*1e3}),i),l=Tm(r({x:e.origin.x+e.v.x*1e3,y:e.origin.y+e.v.y*1e3,z:e.origin.z+e.v.z*1e3}),i),u=bn(o),p=bn(l),m=e.pts[0],h=e=>({x:i.x+u.x*e.u+p.x*e.v,y:i.y+u.y*e.u+p.y*e.v,z:i.z+u.z*e.u+p.z*e.v});if(Math.abs(vn(bn(Ln(u,p)),s))>.99&&Math.abs(vn(Tm(h(m),a),s))<2){let t=vn(u,d)*vn(p,c)-vn(p,d)*vn(u,c);f=e.pts.map(e=>{let n=Tm(h(e),a);return{u:Em(vn(n,d)),v:Em(vn(n,c)),...e.bulge?{bulge:t<0?-e.bulge:e.bulge}:{}}})}}if(!f){if(e.round)f=[...e.pts];else{let t=jn(e.pts);f=e.pts.map(e=>({...e,u:Em(e.u-t.xMin),v:Em(e.v-t.yMin)}))}}let p=!1,m=n?.steps[0];if(t.designId&&m&&!e.round){let e=jn(f),t=(e.xMin+e.xMax)/2,n=(e.yMin+e.yMax)/2,r={x:(a.x+o.x)/2+d.x*t+c.x*n,y:(a.y+o.y)/2+d.y*t+c.y*n,z:(a.z+o.z)/2+d.z*t+c.z*n},i=(e,t)=>e>.5&&e<t-.5;p=i(r.x,m.width)&&i(r.y,m.depth)&&i(r.z,m.height)}return{sweep:{profile:f,path:r,out:u},cut:p}}function Fm(e,t,n,r){let{sweep:i,cut:a}=Pm(t,n,r);return{name:`design.sweep`,inputs:{roomId:e,...n.designId?{designId:n.designId}:{},profile:i.profile,path:i.path,out:i.out,...a?{cut:!0}:{}}}}function Im(e,t=Date.now){let n=null,r=null,i=null,a=``,o={x:60,y:60},s=null,c=()=>a?{text:`${a}▏ Enter`,sub:`d1 for a 1" round rod`}:n?r?{text:`Enter to run it`,sub:`click more edges, or take one off · Esc starts over`}:{text:`Now the path`,sub:`click edges of a face, or its middle for all round`}:{text:r?`Now the profile`:`Follow Me: first the profile`,sub:r?`type d1 for a round rod, or draw an outline, press W, then pick the path again`:`draw its outline (Line or Arc), then press W · or type d1 for a round rod`},l=t=>e.show(r,{mouse:o,...c(),...t?{sub:t}:{}}),u=()=>{n=r=i=s=null,a=``,e.show(null,null)},d=()=>{if(!n||!r)return!1;let t=e.designs().find(e=>e.id===r.designId);return e.run(Fm(e.roomId(),n,r,t)),u(),!0};return{reset:u,start(a){let o=km(a,e.designs());o.profile&&(n=o.profile),o.path&&(r=o.path,i=null),s=a&&(o.profile||o.path)?{draft:a,at:t()}:null,l()},move(t){o=e.mouse(t),l()},click(t){o=e.mouse(t),s=null;let n=e.spot(t);if(!n)return l(`click an edge or the middle of a shape's flat face`);i&&i.spot.designId===n.designId&&i.spot.axis===n.axis&&Math.abs(i.spot.at-n.at)<.01&&i.spot.side===n.side||(i={spot:n,runs:jm(n.loop),chosen:new Set});let a=i,c=Mm(a.runs,n.mouseAt,n.near);c===null?a.chosen=a.chosen.size===a.runs.length?new Set:new Set(a.runs.map((e,t)=>t)):a.chosen.has(c)?a.chosen.delete(c):a.chosen.add(c);let u=Nm(a.runs,a.chosen);r=u?{designId:n.designId,axis:n.axis,side:n.side,at:n.at,pts:u.pts,closed:u.closed,face:a.spot.loop}:null,l(!u&&a.chosen.size?`those edges don't join up: take one in between, or one off`:void 0)},key(i){if(i.ctrlKey||i.metaKey||i.altKey)return!1;let o=i.target;if(o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.isContentEditable))return!1;let c=()=>(i.preventDefault(),i.stopPropagation(),!0);if(s&&t()-s.at<1500&&/^[a-z_]$/i.test(i.key)){let{draft:t}=s;return u(),e.giveBack(t,`w${i.key}`),c()}if(s=null,i.key===`Escape`)return!n&&!r&&!a?!1:(u(),c());if(i.key===`Backspace`&&a)return a=a.slice(0,-1),l(),c();if(i.key===`Enter`){if(a){let t=e.read(a.replace(/^\s*(?:⌀|d(?![a-z_]))\s*/i,``));return!t.ok||!(t.mm>0)?(l(t.ok?`How big across?`:t.error),c()):(n={pts:Mn(t.mm),origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0},round:!0},a=``,d()||l(),c())}return d()?c():!1}return Bd(i)&&i.key.length===1||(a?i.key.length===1&&/^[\d.,/ "'\-+()*mcin]$/.test(i.key):/^[d⌀]$/i.test(i.key))?(a+=i.key,l(),c()):!1}}}var Lm=N,Rm=(e,t)=>`${t}|${gr(e)}`;function zm(e){let t=e;return!!t&&t.positions instanceof Float32Array&&t.triangles instanceof Uint32Array&&t.faceOf instanceof Uint32Array&&Array.isArray(t.faces)&&!!t.box&&t.faceOf.length*3===t.triangles.length&&t.positions.length%3==0}async function Bm(e,t,n=Lm){let r=t.filter(e=>dn(e)===void 0);if(!r.length)return 0;try{let t=await e.get(r.map(e=>Rm(e,n))),i=0;return t.forEach((e,t)=>{zm(e)&&(yr(r[t],e),i++)}),i}catch{return 0}}var Vm=new WeakMap;async function Hm(e,t,n=Lm){let r=Vm.get(e);r||Vm.set(e,r=new WeakSet);let i=[];for(let e of t){let t=dn(e);!t||r.has(t)||dr(t)||(r.add(t),i.push([Rm(e,n),t]))}if(!i.length)return 0;try{await e.put(i)}catch{for(let[,e]of i)r.delete(e);return 0}return i.length}var Um=e=>new Promise((t,n)=>(e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)));function Wm(){if(typeof indexedDB>`u`)return null;let e=null,t=()=>(e??=(()=>{let e=indexedDB.open(`cabinetcad-solids`,1);return e.onupgradeneeded=()=>void e.result.createObjectStore(`solids`),Um(e)})(),e);return{async get(e){let n=(await t()).transaction(`solids`).objectStore(`solids`);return Promise.all(e.map(e=>Um(n.get(e))))},async put(e){let n=(await t()).transaction(`solids`,`readwrite`),r=n.objectStore(`solids`);await Um(r.count())+e.length>4e3&&r.clear();for(let[t,n]of e)r.put(n,t);await new Promise((e,t)=>(n.oncomplete=()=>e(),n.onerror=n.onabort=()=>t(n.error)))}}}function Gm(e,t,n={}){let{store:r=null,later:i=e=>void setTimeout(e,0),now:a=()=>performance.now()}=n,o=!0,s=[...e],c=a(),l=()=>{if(o){if(s=Tn(s,12,a),!s.length||a()-c>=150)return o=!1,t();i(l)}};return r?Bm(r,s).then(e=>{if(o){if(!e)return i(l);o=!1,t()}}):i(l),()=>{o=!1}}var Km=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,qm=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x});function Jm(e,t,n){let r=t?t.length:e.length/3,i=n=>{let r=t?t[n]:n;return{x:e[r*3],y:e[r*3+1],z:e[r*3+2]}},a=e=>`${Math.round(e.x*1e3)},${Math.round(e.y*1e3)},${Math.round(e.z*1e3)}`,o=new Map,s=new Map,c=(e,t)=>{let n=s.get(e);n?n.push(t):s.set(e,[t])};for(let e=0;e+2<r;e+=3){let t=[i(e),i(e+1),i(e+2)],r=t.map(e=>Km(n.n,e)-n.d),s=r.map(e=>e>1e-7);if(s[0]===s[1]&&s[1]===s[2])continue;let l=[];for(let e=0;e<3;e++){let n=(e+1)%3;if(s[e]===s[n])continue;let[i,c]=s[e]?[n,e]:[e,n],u=r[i]/(r[i]-r[c]),d={x:t[i].x+(t[c].x-t[i].x)*u,y:t[i].y+(t[c].y-t[i].y)*u,z:t[i].z+(t[c].z-t[i].z)*u},f=a(d);o.set(f,d),l.push(f)}let[u,d]=l;u!==d&&(c(u,d),c(d,u))}let l=(e,t)=>{let n=s.get(e);n.splice(n.indexOf(t),1)},u=[];for(let[e,t]of s)for(;t.length;){let t=[e],n=e;for(;;){let r=s.get(n)[0];if(r===void 0)break;if(l(n,r),l(r,n),r===e){t.length>2&&u.push(t.map(e=>o.get(e)));break}t.push(r),n=r}}return u}function Ym(e){let t=qm(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},e),n=Math.hypot(t.x,t.y,t.z),r={x:t.x/n,y:t.y/n,z:t.z/n};return[r,qm(e,r)]}var Xm=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,Zm=(e,t)=>{let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r],o=t[i];a.v>e.v!=o.v>e.v&&e.u<(o.u-a.u)*(e.v-a.v)/(o.v-a.v)+a.u&&(n=!n)}return n};function Qm(e,t){let[n,r]=Ym(t),i=e.map(e=>e.map(e=>({u:Km(e,n),v:Km(e,r)}))),a=i.map(Xm),o=i.map((e,t)=>i.map((e,t)=>t).filter(n=>n!==t&&a[n]>a[t]&&Zm(e[0],i[n]))),s=new Map;return o.forEach((e,t)=>{e.length%2==0&&s.set(t,[])}),o.forEach((e,t)=>{if(e.length%2==0)return;let n=e.reduce((e,t)=>a[t]<a[e]?t:e,e[0]);s.get(n)?.push(t)}),[...s].map(([e,t])=>({outer:e,holes:t,flat:i[e]}))}var $m=e=>new ut(new G(-e.n.x,-e.n.y,-e.n.z),e.d),eh=8014378,th=2758152;function nh(e){return function(t,n){let r=[];H.prototype.raycast.call(this,t,r);for(let t of r)e.distanceToPoint(t.point)>=-.001&&n.push(t)}}function rh(e,t){let n=t.clone().applyMatrix4(e.matrixWorld.clone().invert()),r=e.geometry;if(r.boundingSphere||r.computeBoundingSphere(),Math.abs(n.distanceToPoint(r.boundingSphere.center))>r.boundingSphere.radius)return null;let i={x:-n.normal.x,y:-n.normal.y,z:-n.normal.z},a=Jm(r.getAttribute(`position`).array,r.index?r.index.array:null,{n:i,d:n.constant});if(!a.length)return null;let o=[],s=[];for(let e of a)e.forEach((t,n)=>{let r=e[(n+1)%e.length];s.push(t.x,t.y,t.z,r.x,r.y,r.z)});let[c,l]=Ym(i);for(let e of Qm(a,i)){let t=[e.outer,...e.holes].map(e=>a[e]),n=t.map(e=>e.map(e=>new At(e.x*c.x+e.y*c.y+e.z*c.z,e.x*l.x+e.y*l.y+e.z*l.z))),r=t.flat();for(let e of yt.triangulateShape(n[0],n.slice(1)))for(let t of e)o.push(r[t].x,r[t].y,r[t].z)}let u=new K;u.setAttribute(`position`,new $t(o,3));let d=new K;d.setAttribute(`position`,new $t(s,3));let f=new nn;return f.add(new H(u,new tt({color:eh,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),new Je(d,new it({color:th}))),f.traverse(e=>e.raycast=()=>{}),f.userData.sectionCap=!0,f.position.copy(e.position),f.quaternion.copy(e.quaternion),f}var ih=e=>e.userData.floor||e.userData.noCut;function ah(e,t){let n=[];e.traverse(e=>e.userData.sectionCap&&n.push(e));for(let e of n)e.removeFromParent(),e.traverse(e=>{(e instanceof H||e instanceof Je)&&(e.geometry.dispose(),e.material.dispose())});let r=t?$m(t):null,i=[];e.updateMatrixWorld(!0);let a=e=>{if(!ih(e)){if(e instanceof H||e instanceof Ze)for(let t of[e.material].flat())t.clippingPlanes=r?[r]:null;if(e instanceof H){if(Object.prototype.hasOwnProperty.call(e,`raycast`)&&!e.userData.clipped)return e.children.forEach(a);r?(e.raycast=nh(r),e.userData.clipped=!0,i.push(e)):e.userData.clipped&&(delete e.raycast,delete e.userData.clipped)}e.children.forEach(a)}};if(e.children.forEach(a),r)for(let e of i){let t=rh(e,r);t&&(t.userData.of=e.userData.designId,e.parent.add(t))}}var oh={ids:new Set,only:!1},sh=(e,t)=>({ids:new Set([...e.ids,...t]),only:e.only}),ch=(e,t)=>({ids:new Set(e.map(e=>e.id).filter(e=>!t.includes(e))),only:!0});function lh(e,t){let n=new Set(t.map(e=>e.id)),r=[...e.ids].filter(e=>n.has(e));return r.length===e.ids.size?e:{ids:new Set(r),only:e.only}}var uh=(e,t)=>t.designId===void 0?!e.only:!e.ids.has(t.designId),dh=(e,t)=>[t.a,t.b].every(t=>`room`in t||!e.ids.has(t.designId));function fh(e){let t=e.ids.size,n=`${t} shape${t===1?``:`s`} hidden`;return e.only?`Showing only some${t?` · ${n}`:``} · show everything`:t?`${n} · show everything`:null}var ph=`drag to move it · type how far in: 1/2 Enter · X: off`;function mh(e,t,n){if(!e.face)return null;let r=e.face.normal.clone().transformDirection(e.object.matrixWorld);r.dot(t)>0&&r.negate();let i=new Gt().setFromObject(e.object),a=[i.min.x,i.max.x].flatMap(e=>[i.min.y,i.max.y].flatMap(t=>[i.min.z,i.max.z].map(n=>r.dot(new G(e,t,n))))),o=r.dot(e.point),s=o-(Math.min(...a)+Math.max(...a))/2,c=e=>Math.round(e*1e4)/1e4+0;return{n:{x:c(r.x),y:c(r.y),z:c(r.z)},d:c(o-Math.max(n,Math.round(s/n)*n)),face:c(o)}}function hh(e){let t=null,n=``,r={x:60,y:60},i=t=>{let i=e.get();if(!i)return e.show(null);let a=i.face-i.d;e.show({mouse:r,text:`Cut ${e.format(Math.abs(a))} ${a>=0?`in`:`out`} from the face`,sub:t??(n?`${n}▏ Enter`:ph)})},a=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a};return{down:n=>{t=null;let r=e.get();if(n.button!==0||!r)return;let i=new G(r.n.x,r.n.y,r.n.z),o=e.ray(n).ray,s=o.intersectPlane(new ut(i,-r.d),new G)??i.clone().multiplyScalar(r.d),c=a(o,s,i);c!==null&&(t={x:n.clientX,y:n.clientY,d:r.d,anchor:s,from:c,moved:!1})},move:o=>{r=e.mouse(o);let s=e.get();if(!s)return e.show({mouse:r,text:`Click a face to cut there`});if(t&&(t.moved||Ad(o,t))){t.moved=!0;let r=a(e.ray(o).ray,t.anchor,new G(s.n.x,s.n.y,s.n.z));if(r===null)return;n=``,e.set({...s,d:t.d+Math.round((r-t.from)/e.step)*e.step})}i()},up:(r,a)=>{let o=t?.moved;if(t=null,r.button!==0||o||!a||Ad(r,a))return;let s=e.ray(r),c=s.intersectObjects(e.content.children,!0).find(e=>e.object.visible&&e.face&&!e.object.userData.floor&&!e.object.userData.noCut),l=c?mh(c,s.ray.direction,e.step):null;l&&(n=``,e.set(l),i())},key:t=>{let r=e.get(),a=t.target;if(!r||t.ctrlKey||t.metaKey||t.altKey||a&&(a.tagName===`INPUT`||a.tagName===`TEXTAREA`||a.isContentEditable))return!1;let o=()=>(t.preventDefault(),t.stopPropagation());if(Bd(t)&&t.key.length===1||/^[0-9./]$/.test(t.key)||n&&/^[ "'\-a-z]$/i.test(t.key)&&t.key.toLowerCase()!==`x`)o(),n+=t.key;else if(n&&t.key===`Backspace`)o(),n=n.slice(0,-1);else if(n&&t.key===`Escape`)o(),n=``;else if(n&&t.key===`Enter`){o();let t=e.read(n);if(!t.ok)return i(t.error),!0;n=``,e.set({...r,d:r.face-t.mm})}else return!1;return i(),!0},reset:()=>{t=null,n=``}}}var gh=16,_h={ArrowRight:`x`,ArrowLeft:`y`,ArrowUp:`z`},vh={x:`red`,y:`green`,z:`blue`},yh={x:`wide`,y:`deep`,z:`tall`},bh=e=>new G(e.x,e.z,e.y);function xh(e){let t=null,n=!1,r=``,i={x:60,y:60},a=null,o=null,s=[],c=()=>e.sketchNow.current&&(e.toolNow.current===`mirror`||e.toolNow.current===`scale`)?e.toolNow.current:null,l=()=>e.selected.current.map(t=>e.designs().find(e=>e.id===t)).filter(e=>!!e),u=()=>{for(let t of s)e.scene.remove(t);s=[]},d=t=>{if(u(),!t)return;let n=new Set(e.selected.current);for(let r of e.content.children.filter(e=>n.has(e.userData.designId))){let n=r.clone();n.traverse(e=>{e.raycast=()=>{},e instanceof H&&(e.material=new sn({color:1929144,transparent:!0,opacity:.4,depthWrite:!1,side:2}))}),n.updateMatrix(),n.matrixAutoUpdate=!1,n.matrix.premultiply(t),e.scene.add(n),s.push(n)}},f=e=>{let t=bh(e.n);return new V().set(1-2*t.x*t.x,-2*t.x*t.y,-2*t.x*t.z,2*e.d*t.x,-2*t.y*t.x,1-2*t.y*t.y,-2*t.y*t.z,2*e.d*t.y,-2*t.z*t.x,-2*t.z*t.y,1-2*t.z*t.z,2*e.d*t.z,0,0,0,1)},p=(e,t,n)=>{let r=bh(e.corners[pd(t)]),i=new V().makeRotationY(-e.first.at.angle*Math.PI/180),a=new V().makeScale(n.fx,n.fz,n.fy);return new V().makeTranslation(r.x,r.y,r.z).multiply(i).multiply(a).multiply(i.clone().invert()).multiply(new V().makeTranslation(-r.x,-r.y,-r.z))},m=n=>{if(t){let r=e.spot(n);return r?{n:{x:0,y:0,z:0,[t]:1},d:r[t]}:`Move onto a point`}let r=e.ray(n).intersectObjects(e.content.children,!0).find(e=>e.object.visible&&e.face&&!e.object.userData.floor);if(!r?.face)return`Click a face to mirror across it, or press → ← ↑ and click a point`;let i=r.face.normal.clone().transformDirection(r.object.matrixWorld),a=e=>Math.round(e*1e4)/1e4+0,o={x:a(i.x),y:a(i.z),z:a(i.y)};if(Math.abs(o.z)>.001&&Math.abs(o.z)<.999)return`That face is slanted: pick an upright or level one`;let s=o.x*r.point.x+o.y*r.point.z+o.z*r.point.y;return{n:o,d:Math.round(s*1e4)/1e4}},h=()=>`${n?`Mirrored copy`:`Mirror`} ${t?`across the ${vh[t]} plane`:`across this face`}`,g=()=>`click to do it · Ctrl: ${n?`no copy`:`copy`} · → ← ↑ red, green, blue${t?` · Enter: flip where it stands`:``}`,_=t=>{let r=l();if(!r.length)return;let i=n?_e(e.designs(),r.length):null;e.run({name:`design.mirror`,inputs:{roomId:e.roomNow.current,designIds:r.map(e=>e.id),plane:t,...n?{copy:!0}:{}}}),i&&e.pick(i),k()},v=()=>{let t=c()===`scale`?fd(l()):null;return e.hint(t?{marker:null,guides:[],grips:t.corners.map((t,n)=>({...e.toScreen(bh(t)),on:a?.i===n}))}:null),t},y=(t,n)=>{let r=null,i=kd(gh);return t.corners.forEach((t,a)=>{let o=e.toScreen(bh(t)),s=Math.hypot(o.x-n.x,o.y-n.y);s<=i&&(i=s,r=a)}),r},b=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a},x=(n,r,i)=>{let a=bh(r.corners[pd(i)]),o=bh(r.corners[i]),s=(e,t)=>t>0?Math.max(eu,Math.round(e*t/eu)*eu)/t:1;if(!t){let t=o.clone().sub(a),i=t.length(),c=i>0?b(e.ray(n).ray,a,t.clone().divideScalar(i)):null;if(c===null)return null;let l=dd.reduce((e,t)=>r.size[t]>r.size[e]?t:e,`x`),u=Math.min(100,s(c/i,r.size[l]));return{fx:u,fy:u,fz:u}}let c=bh(r.corners[i^(t===`x`?1:t===`y`?2:4)]),l=o.clone().sub(c),u=l.length(),d=u>0?b(e.ray(n).ray,o,l.clone().divideScalar(u)):null;if(d===null)return null;let f=Math.min(100,s((u+d)/u,r.size[t]));return{fx:t===`x`?f:1,fy:t===`y`?f:1,fz:t===`z`?f:1}},S=(n,a,o,s)=>{d(p(n,a,o)),e.show({mouse:i,text:r?`${r}▏ Enter`:_d(o,n.size,e.format),sub:s??(r?_d(o,n.size,e.format):`${t?`${yh[t]} only`:`even`} · → wide ← deep ↑ tall · or type 1.5 or 30\"`)})},C=(t,n,r)=>{(Math.abs(r.fx-1)>1e-9||Math.abs(r.fy-1)>1e-9||Math.abs(r.fz-1)>1e-9)&&e.run({name:`design.scale`,inputs:{roomId:e.roomNow.current,designIds:l().map(e=>e.id),fx:r.fx,fy:r.fy,fz:r.fz,anchor:t.corners[pd(n)]}}),k()},w=()=>a?.i??7,T=t=>{if(t.button!==0||c()!==`scale`||a)return!1;let n=fd(l()),r=n?y(n,e.mouse(t)):null;return r!==null&&(a={i:r,clicked:!1,factors:{fx:1,fy:1,fz:1}}),r!==null},E=t=>{if(i=e.mouse(t),!l().length)return e.show({mouse:i,text:`Click a shape to pick it`});if(c()===`mirror`){let n=m(t);return o=typeof n==`string`?null:n,d(o&&f(o)),e.show(typeof n==`string`?{mouse:i,text:n}:{mouse:i,text:h(),sub:g()})}let n=v();if(!n)return;if(!a)return e.show(r?{mouse:i,text:`${r}▏ Enter`}:y(n,i)===null?null:{mouse:i,text:`Drag this corner`});if(r)return;let s=x(t,n,a.i);s&&(a.factors=s,S(n,a.i,s))},D=(t,n)=>{if(t.button!==0)return;let r=Ad(t,n);if(c()===`scale`&&a){!r&&a.clicked&&t.pointerType===`touch`&&E(t);let e=fd(l());if(e&&(r||a.clicked))return C(e,a.i,a.factors);a.clicked=!0,v()}else if(!r){if(!l().length){let n=e.ray(t).intersectObjects(e.content.children,!0).find(e=>e.object.visible&&e.object.userData.designId);n&&e.pick([n.object.userData.designId])}else if(c()===`mirror`){let n=m(t);if(typeof n==`string`)return e.show({mouse:i,text:n});_(n)}}},O=o=>{let s=c(),u=o.target;if(!s||!l().length||o.metaKey||o.altKey||u&&(u.tagName===`INPUT`||u.tagName===`TEXTAREA`||u.isContentEditable))return!1;let f=()=>(o.preventDefault(),o.stopPropagation(),!0);if(o.key===`Control`)return s===`mirror`&&(n=!n,e.show({mouse:i,text:h(),sub:g()}),f());if(o.ctrlKey)return!1;if(_h[o.key])return t=t===_h[o.key]?null:_h[o.key],s===`mirror`?(d(null),e.show({mouse:i,text:t?h():`Click a face to mirror across it`,sub:g()})):e.show({mouse:i,text:t?`${yh[t]} only`:`even`,sub:`drag a corner, or type 1.5 or 30" and Enter`}),f();if(o.key===`Escape`&&(t||r||a))return k(),v(),f();if(s===`mirror`){if(o.key!==`Enter`||!t)return!1;let e=md(l(),t);return e&&_(e),f()}if(Bd(o)&&/^[a-z0-9_.(]$/i.test(o.key)||/^[0-9.]$/.test(o.key)||r&&o.key.length===1&&/[a-z0-9 .,/"'%+\-*()_]/i.test(o.key)||!r&&o.key===`,`)r+=o.key;else if(r&&o.key===`Backspace`)r=r.slice(0,-1);else if(r&&o.key===`Enter`){let n=fd(l());if(!n)return f();let a=hd(r,n.size,t,e.read);return a.ok?(r=``,C(n,w(),a),f()):(e.show({mouse:i,text:`${r}▏`,sub:a.error}),f())}else return!1;let p=fd(l());if(p){let n=r?hd(r,p.size,t,e.read):null;n?.ok?S(p,w(),n):(d(null),e.show(r?{mouse:i,text:`${r}▏ Enter`,sub:`a factor (1.5) or a size (30")`}:null))}return f()},k=()=>{t=null,n=!1,r=``,a=null,o=null,u(),e.show(null),e.hint(null)};return{active:()=>!!c(),down:T,move:E,up:D,key:O,reset:k,grips:()=>void(c()===`scale`&&v())}}function Sh(e=typeof window>`u`?void 0:window){return e?.matchMedia?!e.matchMedia(`(pointer: coarse)`).matches&&(e.innerWidth??0)>700:!1}var Ch=(e,t)=>Math.min(t||1,e?2:1.5);function wh(e){let t=new Ye(16777215,9075814,1.2),n=new kt(16774890,1.15);n.position.set(3e3,6e3,5e3);let r=new kt(15265791,.45);return r.position.set(-4e3,2500,-3e3),e&&(n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=6,n.shadow.bias=-4e-4,n.shadow.normalBias=2),{sky:t,sun:n,fill:r}}function Th(e,t){if(!e.castShadow||t.isEmpty())return;let n=t.getCenter(new G),r=t.getSize(new G),i=Math.max(r.x,r.y,r.z)*.75+600;e.target.position.copy(n),e.position.copy(n).add(new G(.38,.75,.55).normalize().multiplyScalar(i*3));let a=e.shadow.camera;a.left=-i,a.right=i,a.top=i,a.bottom=-i,a.near=10,a.far=i*6,a.updateProjectionMatrix(),e.target.updateMatrixWorld()}function Eh(e){e.traverse(e=>{if(!(e instanceof H))return;let t=Array.isArray(e.material)?e.material[0]:e.material,n=t instanceof sn&&!t.transparent;e.castShadow=n&&!e.userData.floor,e.receiveShadow=n||!!e.userData.floor})}function Dh(e,t){return e===`dark`?{floor:t?2896440:null,gridMajor:5660778,gridMinor:3949644}:{floor:t?15328732:null,gridMajor:13222582,gridMinor:14538700}}var Oh=null;function kh(){if(Oh)return Oh;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createRadialGradient(128,128,40,128,128,128);return n.addColorStop(0,`#ffffff`),n.addColorStop(.6,`#ffffff`),n.addColorStop(1,`#000000`),t.fillStyle=n,t.fillRect(0,0,256,256),Oh=new St(e),Oh}var Ah={light:16250353,dark:1777444},jh={wallThickness:114.3,counterThickness:38.1,counterOverhang:25.4,openSpace:3657.6};function Mh(e,t,n){let r=Math.hypot(n.x,n.z)||1;for(let i of e){let e=(t.x-i.start.x)*i.inward.x+(t.z-i.start.y)*i.inward.y>0,a=(n.x*i.inward.x+n.z*i.inward.y)/r<Nh;i.obj.visible=e&&a}}var Nh=.25,Ph={"cabinet-box":15258541,"face-frame":13212771,door:15921386,"drawer-front":15921386,"drawer-box":14864294,filler:13212771,"toe-kick":5982777,hood:15921386,appliance:12172995,wall:16052716,counter:9080724,floor:13352873,"shape-soffit":15131096,"shape-beam":11109466,"shape-pipe":12088115,"shape-other":10470368,design:14469284},Fh=new Set([`cabinet-box`,`face-frame`,`toe-kick`,`filler`,`drawer-box`]),Ih=null;function Lh(){if(Ih)return Ih;let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.fillRect(0,0,128,256),t.strokeStyle=`rgba(122, 90, 50, 0.35)`,t.lineWidth=1.2;for(let e=6;e<128;e+=11){t.beginPath();for(let n=0;n<=256;n+=8)t.lineTo(e+Math.sin(n/23+e)*2.5,n);t.stroke()}return Ih=new St(e),Ih.wrapS=Ih.wrapT=Et,Ih}var Rh=304.8,zh=609.6;function Bh(e,t,n,r,i){let a=e.getAttribute(`uv`),o=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++){let[t,n]=o[e],r=t>n,s=i!==void 0&&e===4;for(let o=0;o<4;o++){let c=e*4+o,l=a.getX(c)*t,u=a.getY(c)*n;s?a.setXY(c,(i.u+(i.flip?-l:l))/Rh,(i.v+u)/zh):r?a.setXY(c,u/Rh,l/zh):a.setXY(c,l/Rh,u/zh)}}return a.needsUpdate=!0,e}var Vh=`cabinetcad:redraw`,Hh=new Map;function Uh(e){let t=Hh.get(e.name);if(t)return t;let n=new It().load(`./wood/${e.file}`,()=>window.dispatchEvent(new Event(Vh)));return n.colorSpace=Xt,n.wrapS=n.wrapT=Et,n.anisotropy=8,n.repeat.set(Rh/e.size,zh/e.size),n.center.set(.5,.5),e.grain===`across`&&(n.rotation=Math.PI/2),Hh.set(e.name,n),n}function Wh(e){let t=[];for(let[n,r,i,a]of O(e.map(e=>({x:e.s,y:e.t,z:e.z}))))for(let o of[n,r,i,n,i,a])t.push(e[o].s,e[o].z,e[o].t);let n=new K;return n.setAttribute(`position`,new $t(t,3)),n.computeVertexNormals(),n}function Gh(e,t,n,r){let i=e.s1-e.s0,a=e.z1-e.z0,o=e.t1-e.t0;if(e.corners){let r=new H(Wh(e.corners),t),i=new nn;return i.position.set(e.start.x,0,e.start.y),i.rotation.y=Math.atan2(-e.dir.y,e.dir.x),i.add(r),n&&i.add(new Je(new Ot(r.geometry,20),n)),i}let s=new H(Bh(new jt(i,a,o),i,a,o,r),t),c=new nn;if(c.position.set(e.start.x,0,e.start.y),c.rotation.y=Math.atan2(-e.dir.y,e.dir.x),s.position.set(e.s0+i/2,e.z0+a/2,e.t0+o/2),c.add(s),n){let e=new Je(new Ot(s.geometry),n);e.position.copy(s.position),c.add(e)}return c}var Kh={frames:0,moves:0};function qh(e){let n=(0,J.useRef)(null),[r,a]=(0,J.useState)(0),[o,u]=(0,J.useState)(ke);(0,J.useEffect)(()=>{let e=()=>u(ke());return window.addEventListener(Se,e),()=>window.removeEventListener(Se,e)},[]);let[d,m]=(0,J.useState)(null),h=(0,J.useRef)(m);h.current=m;let g=(0,J.useRef)(null);g.current=d?.designId??null;let[_,y]=(0,J.useState)(null),b=(0,J.useRef)(null),x=(0,J.useRef)(()=>{});b.current=_;let[S,C]=(0,J.useState)(null);(0,J.useEffect)(()=>{d&&y(null)},[d]);let[w,E]=(0,J.useState)([]),[D,O]=(0,J.useState)(null),k=e.job.rooms?.find(t=>t.id===e.roomId)?.designs??[],A=t(k,d?.designId??null,w,D),j=(0,J.useRef)([]);j.current=A;let ee=(0,J.useRef)(null);ee.current=D;let M=(0,J.useRef)(E),ne=(0,J.useRef)(O);(0,J.useEffect)(()=>{D&&(!d||k.find(e=>e.id===d.designId)?.group!==D)&&O(null)},[d?.designId,d===null]);let[N,re]=(0,J.useState)(oh),[ie,ae]=(0,J.useState)(()=>new Set),se=e=>ae(t=>{let n=e.every(e=>t.has(e)),r=new Set(t);for(let t of e)n?r.delete(t):r.add(t);return r});(0,J.useEffect)(()=>re(e=>lh(e,k)),[k.map(e=>e.id).join()]),(0,J.useEffect)(()=>re(oh),[e.roomId,e.sketch]);let[F,le]=(0,J.useState)(null),ue=(0,J.useRef)(null);ue.current=F;let I=e=>{ue.current=e,le(e)},L=(0,J.useRef)(te(fe())),[pe,ge]=(0,J.useState)(!1),_e=(0,J.useRef)(!1);_e.current=pe;let ve=(0,J.useRef)(()=>{});(0,J.useEffect)(()=>{e.toolAsk&&e.sketch&&(ve.current(e.toolAsk),e.onToolAsked?.())},[e.toolAsk,e.sketch]);let[ye,be]=(0,J.useState)(()=>te(fe())),[xe,Ce]=(0,J.useState)(!0),[R,Te]=(0,J.useState)(!1),Ee=(t,n)=>{let r=(e.job.rooms?.find(t=>t.id===e.roomId)?.designs??[]).filter(e=>n.includes(e.id));if(!r.length)return;let i=Me(e.job,r,t),a=W.current;a&&ah(a.content,null),em(i,(a?Ip(a,n):void 0)??Fp(i.designs)),a&&ah(a.content,_t.current),Te(!0)},[De]=(0,J.useState)(()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: coarse)`).matches),Oe=p(l),Ae=(0,J.useRef)(!1),je=(0,J.useRef)(null),[Ne,Pe]=(0,J.useState)(null),[Fe,Ie]=(0,J.useState)(null);(0,J.useEffect)(()=>{Ie(e=>e&&e!==d?.designId?null:e)},[d?.designId]),Xl(n,!!e.sketch);let Le=(0,J.useRef)(Pe);Le.current=Pe,(0,J.useEffect)(()=>{if(!Ne)return;let e=()=>Pe(null);return window.addEventListener(`pointerdown`,e),()=>window.removeEventListener(`pointerdown`,e)},[Ne]);let z=(0,J.useRef)(!1);z.current=!!e.sketch;let Re=(0,J.useRef)(null),[ze]=(0,J.useState)(()=>ju(null)),Be=(0,J.useRef)(()=>{}),Ue=ze.set,Ge=(0,J.useRef)(()=>{}),Ke=(0,J.useRef)(e.job);Ke.current=e.job;let qe=(0,J.useRef)(e.run);qe.current=e.run;let B=(0,J.useRef)(e.roomId);B.current=e.roomId;let Ye=(0,J.useRef)(()=>{}),Xe=(0,J.useRef)(()=>{}),Qe=(0,J.useRef)(()=>{}),et=(0,J.useRef)(()=>{}),[U,nt]=(0,J.useState)(null),at=(0,J.useRef)(`in`);at.current=e.inputUnit??`in`;let[ot,st]=(0,J.useState)(!1),[ct,lt]=(0,J.useState)(!1);(0,J.useEffect)(()=>{let e=!0;return Qn().then(()=>e&&st(!0),()=>e&&lt(!0)),()=>{e=!1}},[]);let[dt,pt]=(0,J.useState)(0),[mt]=(0,J.useState)(()=>Wm()),_t=(0,J.useRef)(null),[vt,yt]=(0,J.useState)(!1),St=(0,J.useRef)(e=>{_t.current=e,yt(!!e),W.current&&ah(W.current.content,e)}),Tt=(0,J.useRef)(()=>{}),[Et,Dt]=(0,J.useState)(null),W=(0,J.useRef)(null),kt=(0,J.useRef)(e.onSelectCabinet);kt.current=e.onSelectCabinet;let jt=(0,J.useRef)(e.onOpenCabinet);jt.current=e.onOpenCabinet;let Nt=(0,J.useRef)(null),Ft=(0,J.useRef)(!!e.hidden);(0,J.useEffect)(()=>{let e=n.current,t=new zt({antialias:!0,powerPreference:`high-performance`}),r=Sh();t.setPixelRatio(Ch(r,window.devicePixelRatio)),r&&(t.shadowMap.enabled=!0,t.shadowMap.type=2,t.shadowMap.autoUpdate=!1);let i=()=>{t.setClearColor(getComputedStyle(document.documentElement).getPropertyValue(`--view-back`).trim()||Ah[ke()]),W.current?.invalidate()};i(),window.addEventListener(Se,i),t.localClippingEnabled=!0,e.appendChild(t.domElement);let a=new Bt,{sky:o,sun:l,fill:u}=wh(r);a.add(o,l,l.target,u);let d=new $e(45,1,50,1e5),p=new Yt(d,t.domElement);p.enableDamping=!0,p.mouseButtons={LEFT:rt.ROTATE,MIDDLE:rt.PAN,RIGHT:rt.PAN},p.zoomToCursor=!0,p.touches={ONE:Ct.ROTATE,TWO:Ct.DOLLY_PAN};let m=new nn;a.add(m);let _=ep(()=>performance.now()),S=!1,w=Qf(()=>{let e=p.update();return W.current&&Mh(W.current.faces,{x:d.position.x,z:d.position.z},{x:p.target.x-d.position.x,z:p.target.z-d.position.z}),t.shadowMap.enabled&&_.take()&&(t.shadowMap.needsUpdate=!0),t.render(a,d),Kh.frames++,e},e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e)),E=Wu(),D=new tt({color:1929144,transparent:!0,opacity:.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),O=null,k=null,A=(e,t)=>{if(e!==O){if(k&&a.remove(k),k=null,O=e,e){k=new nn,k.userData.noCut=!0;for(let t of m.children)t.userData.designId===e&&(t.updateMatrixWorld(!0),t.traverse(e=>{if(!(e instanceof H)||!e.visible)return;let t=new H(e.geometry,D);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld),t.raycast=()=>{},k.add(t)}));a.add(k)}w.invalidate()}let n=e?R().find(t=>t.id===e):null,r=t??E.place(),i=Gu.get();if(!n)return void(i&&Gu.set(null));i&&i.name===n.name&&i.index===r.index&&i.count===r.count||Gu.set({name:n.name,index:r.index,count:r.count})},te=e=>Uu(F(e).intersectObjects(m.children,!0).filter(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.object.userData.designId&&e.face)),N=new H(new ft(2400,2400),new tt({color:1929144,transparent:!0,opacity:.08,side:2,depthWrite:!1}));N.visible=!1,N.raycast=()=>{},N.userData.noCut=!0,a.add(N);let P=e=>{e?(N.visible=!0,N.rotation.set(0,e.axis===`x`?Math.PI/2:0,0),e.axis===`y`?N.position.set(e.across,1200,e.at):N.position.set(e.at,1200,e.across),w.invalidate()):N.visible&&(N.visible=!1,w.invalidate())};Be.current=P,W.current={renderer:t,scene:a,camera:d,controls:p,content:m,framed:null,faces:[],sun:l,invalidate:w.invalidate,shadowsChanged:_.changed,clearHover:()=>A(null)},p.addEventListener(`start`,()=>S=!0),p.addEventListener(`end`,()=>S=!1),p.addEventListener(`change`,w.invalidate),window.addEventListener(Vh,w.invalidate);let re=()=>{let n=e.clientWidth||400,r=e.clientHeight||300;t.setSize(n,r,!1),t.domElement.style.width=`100%`,t.domElement.style.height=`100%`,d.aspect=n/r,d.updateProjectionMatrix(),w.invalidate()},ie=new ResizeObserver(re);ie.observe(e),re();let ae=wf({renderer:t,camera:d,content:m,jobNow:Ke,roomNow:B,sketchNow:z,unitNow:at,setHint:Ue}),{cabinetAt:se,rayAt:F,pointOn:le,toWorld:de,toScreen:fe,featuresOf:pe,inRoom:me,snapSpot:he,targetAt:ge,readLen:ye,fmt:be}=ae,xe=null,Ce=null,R=()=>Ke.current.rooms?.find(e=>e.id===B.current)?.designs??[],Te=e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},Ee=(e,t,n)=>{let r=new Gt;for(let t of m.children)t.userData.designId===e&&r.expandByObject(t);return!r.isEmpty()&&[r.min.x,r.max.x].every(e=>[r.min.y,r.max.y].every(i=>[r.min.z,r.max.z].every(r=>{let a=fe(new G(e,i,r));return a.x>=Math.min(t.x,n.x)&&a.x<=Math.max(t.x,n.x)&&a.y>=Math.min(t.y,n.y)&&a.y<=Math.max(t.y,n.y)})))},Oe=null,Me=e=>{e.preventDefault();let t=Oe&&Math.hypot(e.clientX-Oe.x,e.clientY-Oe.y)>4;if(Oe=null,t||!qe.current)return;Ed.on&&(Ne.take(),pt(),It()&&Pt());let n=F(e).intersectObjects(m.children,!0).find(e=>e.object.visible&&e.object.userData.designId);if(!n)return;let r=n.object.userData.designId;h.current({designId:r,face:n.face?df(n):null}),Le.current({designId:r,x:e.clientX,y:e.clientY})},Ne=Vd(),Pe=t=>{let n=je.current;if(!n)return;if(!t)return void(n.hidden=!0);let r=e.getBoundingClientRect();n.style.left=`${t.clientX-r.left}px`,n.style.top=`${t.clientY-r.top}px`,n.hidden=!1},Fe=fm(),Ie=pm(),Re=e=>{if(!qe.current)return!1;let t=F(e).intersectObjects(m.children,!0).find(e=>e.object.visible&&e.object.userData.designId);if(!t)return!1;pt(),It()&&Pt(),Qe.current();let n=t.object.userData.designId;return h.current({designId:n,face:t.face?df(t):null}),Le.current({designId:n,x:e.clientX,y:e.clientY}),!0},ze=s(),Ve=e=>{if(Dd(e),e.pointerType===`touch`&&Fe.down(e.pointerId,e.clientX,e.clientY),e.pointerType===`touch`&&ze.down(e.pointerId)===`pinch`)Ne.cancel(),xe=null,pt(),ue.current&&!ue.current.b&&I(null),Pe(null),It()&&Pt(),K.active()&&(K.reset(),K.grips());else{if(e.pointerType===`touch`&&e.isPrimary&&(Ne.down(e,()=>(Pe(null),Re({clientX:e.clientX,clientY:e.clientY}))),Pe(e)),e.button===2&&(Oe={x:e.clientX,y:e.clientY}),xe={x:e.clientX,y:e.clientY},e.button===0&&e.pointerType!==`touch`&&z.current&&L.current===`select`){let t=ge(F(e));t!==`blocked`&&t!==`curved`&&t.kind===`floor`&&(Ce=Te(e),p.enabled=!1)}e.button===0&&wt()&&!It()&&Et(e),Rt()&&(_t.current&&Ne.cancel(),Lt.down(e)),K.active()&&K.down(e)&&Ne.cancel(),mt(e),ot(e)}},He=()=>z.current&&L.current===`tape`,We=rp({spot:he,mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},show:(e,t)=>{if(nt(t),!e)return void(t||Ue(null));let n=fe(new G(e.a.x,e.a.z,e.a.y)),r=fe(new G(e.b.x,e.b.z,e.b.y));Ue({marker:null,guides:[],carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:`#1d6fb8`}})},read:e=>ye(e),format:e=>be(e),run:e=>qe.current?.(e),roomId:()=>B.current}),Je=wm({spot:he,ray:e=>{let t=F(e).ray;return{origin:me(t.origin),dir:me(t.direction),look:me(d.getWorldDirection(new G))}},mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},show:(e,t)=>{nt(t),C(e),t||Ue(null)},format:e=>be(e),run:e=>qe.current?.(e),roomId:()=>B.current}),Ze=()=>z.current&&L.current===`dim`,V=Im({spot:e=>{let n=F(e),r=ge(n);if(r===`curved`||r===`blocked`||r.kind!==`face`)return null;let i=le(n,r),a=pe(r),o=i?de(r,i):null;if(!i||!o||!a)return null;let s=t.domElement.getBoundingClientRect(),c=2*d.position.distanceTo(o)*Math.tan(d.fov/2*Math.PI/180)/Math.max(1,s.height);return{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,loop:Am(a.segments),mouseAt:i,near:kd(14)*c}},mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},designs:()=>Ke.current.rooms?.find(e=>e.id===B.current)?.designs??[],show:(e,t)=>{if(nt(t),!e)return void Ue(null);let n=Ke.current.rooms?.find(e=>e.id===B.current)?.designs?.find(t=>t.id===e.designId),r=Wn(e.pts,e.closed).map(t=>{let r=Tr(e.axis,e.at,t),i=n?Xn(n,r):r;return fe(new G(i.x,i.z,i.y))});Ue({marker:null,guides:[],path:{pts:r,rubber:null,closed:e.closed}})},read:e=>ye(e),run:e=>qe.current?.(e),roomId:()=>B.current,giveBack:(e,t)=>{ve.current(e.shape===`circle`?`circle`:e.shape===`line`?`line`:`rect`),I({...e,typing:t})}});x.current=e=>V.start(e);let U=()=>z.current&&L.current===`follow`;Xe.current=()=>(We.reset(),Je.reset(),V.reset());let{drawing:it,drawDown:ot,drawMove:st,drawUp:ct,drawKey:lt,lineHint:dt,cancelPress:pt,selectDown:mt}=Yf(ae,{renderer:t,camera:d,content:m,toolNow:L,sketchNow:z,draftNow:ue,finishNow:Ge,pickTool:ve,pickRef:h,putDraft:I,setHint:Ue,setCarryInfo:nt,coarse:De,holdView:e=>void(p.enabled=!e),showPlane:P}),{edging:gt,edgeMove:vt,edgeClick:yt,edgeKey:bt}=Tf(ae,{renderer:t,camera:d,sketchNow:z,toolNow:L,runNow:qe,roomNow:B,pickRef:h,setHint:Ue,setCarryInfo:nt}),{moving:wt,startCarry:Et,carryMove:Dt,carryKey:Ot,release:Mt,endCarry:Pt,current:It}=Pf(ae,{chosenUnder:()=>O,renderer:t,scene:a,content:m,jobNow:Ke,roomNow:B,sketchNow:z,toolNow:L,runNow:qe,selectedNow:j,insideNow:ee,setPickMany:M,pickRef:h,dropCarry:Ye,designsNow:R,setHint:Ue,setCarryInfo:nt}),Lt=hh({ray:e=>F(e),mouse:Te,content:m,get:()=>_t.current,set:e=>St.current(e),show:e=>nt(e),read:e=>ye(e),format:e=>be(e),step:eu}),Rt=()=>z.current&&L.current===`section`;Tt.current=Lt.reset;let K=xh({ray:e=>F(e),mouse:Te,toScreen:fe,spot:e=>he(e)?.at??null,scene:a,content:m,toolNow:L,sketchNow:z,roomNow:B,designs:R,selected:j,pick:e=>{j.current=e,M.current(e.length>1?e:[]),h.current(e.length?{designId:e[0],face:null}:null)},run:e=>qe.current?.(e),read:e=>ye(e),format:e=>be(e),hint:Ue,show:e=>nt(e)});Qe.current=K.reset,et.current=K.grips;let Vt=e=>{Dd(e),e.pointerType===`touch`&&ze.pinching()||Ne.move(e),e.pointerType===`touch`&&(Fe.move(e.pointerId,e.clientX,e.clientY),Ne.pending()||Pe(null)),w.invalidate(),e.buttons&&!S&&_.dragged(),Qt.push(e)},Ht=e=>{if(Kh.moves++,!(e.pointerType===`touch`&&ze.pinching())){if(z.current&&e.pointerType===`mouse`&&!e.buttons&&!ue.current&&!It()&&Hu.has(L.current)){let t=te(e);E.over(e.clientX,e.clientY,t.map(e=>e.id)),A(E.chosen())}else O&&(e.buttons===0||!Hu.has(L.current))&&A(null);if(Ce){let t=Te(e);Ue({marker:null,guides:[],path:{pts:[Ce,{x:t.x,y:Ce.y},t,{x:Ce.x,y:t.y}],rubber:null,closed:!0}})}else{if(Rt())return Lt.move(e);if(K.active())return K.move(e);if(He())return We.move(e);if(Ze())return Je.move(e);if(U())return V.move(e);if(gt()&&vt(e),Kt(Te(e)),wt())return Dt(e);it()&&st(e)}}},Ut=e=>{e.pointerType===`mouse`&&A(null),e.pointerType!==`touch`&&Ue(null)},{freeKey:Wt,mouseAt:Kt}=Zf({camera:d,controls:p,content:m,sketchNow:z,toolNow:L,draftNow:ue,runNow:qe,unitNow:at,pickTool:ve,carried:It,setCarryInfo:nt}),qt=!1;t.domElement.addEventListener(`pointerenter`,()=>qt=!0),t.domElement.addEventListener(`pointerleave`,()=>qt=!1);let Jt=e=>{if(e.key===`Tab`&&qt&&z.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&Hu.has(L.current)&&!ue.current&&E.place().count>1){e.preventDefault(),e.stopPropagation();let t=E.chosen();E.next(),A(E.chosen()),L.current===`select`&&t&&g.current===t&&h.current({designId:E.chosen(),face:null});return}if(e.key===`Tab`&&qt&&z.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&Lu.has(L.current)&&!ue.current){e.preventDefault(),e.stopPropagation(),Pu.set(Iu(Pu.get())),Pu.get()===`flat`&&Be.current(null);return}if(He()&&We.key(e)||Rt()&&Lt.key(e)||K.key(e)||Ze()&&Je.key(e)||U()&&V.key(e))return;if(z.current&&b.current&&(e.key===`Delete`||e.key===`Backspace`&&Jh)){e.preventDefault(),e.stopPropagation(),qe.current?.({name:`dim.remove`,inputs:{roomId:B.current,dimId:b.current}}),y(null);return}if(bt(e)||Ot(e)||Wt(e))return;let t=ue.current;if(z.current&&!t&&(e.key===`Delete`||e.key===`Backspace`&&Jh)&&g.current){let t=e.target;if(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable){e.preventDefault(),e.stopPropagation();let t=j.current;qe.current?.(t.length>1?{name:`design.removeMany`,inputs:{roomId:B.current,designIds:t}}:{name:`design.remove`,inputs:{roomId:B.current,designId:g.current}}),h.current(null);return}}if(e.key===`Escape`&&t)return I(null);if(e.key===`Escape`&&!t&&z.current&&L.current===`select`&&g.current)return M.current([]),ee.current?ne.current(null):h.current(null);lt(e)},Xt=e=>{Dd(e);let n=e.pointerType===`touch`&&Ne.up();if(Pe(null),e.pointerType===`touch`){let t=Fe.up(e.pointerId);t&&Ae.current&&window.dispatchEvent(new KeyboardEvent(`keydown`,{key:t===`undo`?`z`:`y`,ctrlKey:!0}))}if(e.pointerType===`touch`&&ze.up(e.pointerId)){Rt()&&Lt.up(e,null);return}if(n)return;let r=!!xe&&!Ad(e,xe);if(Ce){let t=Ce,n=Te(e);if(Ce=null,p.enabled=!0,Ue(null),Math.hypot(n.x-t.x,n.y-t.y)>4){let r=v(R(),e=>Ee(e,t,n)),i=e.shiftKey?[...new Set([...j.current,...r])]:r;M.current(i),h.current(i.length?{designId:i[0],face:null}:null);return}}if(Rt())return Lt.up(e,xe);if(K.active())return K.up(e,xe);if(U()){e.button===0&&r&&V.click(e);return}if(Ze()){e.button===0&&r&&Je.click(e);return}if(He()){e.button===0&&r&&We.click(e);return}if(gt()){e.button===0&&r&&yt(e);return}if(wt())return Mt(e,xe);if(it()&&ct(e,xe)||!r)return;if(e.pointerType===`touch`&&Ae.current&&L.current===`select`&&Ie.tap(e.clientX,e.clientY)){let t=F(e),n=t.intersectObjects(m.children,!0).find(e=>e.object.visible&&e.object.parent?.visible!==!1)?.point??t.ray.intersectPlane(new ut(new G(0,1,0),0),new G);n&&(mm(d.position,p.target,n),p.update(),w.invalidate())}if(z.current&&L.current===`delete`){let t=F(e).intersectObjects(m.children,!0).find(e=>e.object.visible&&e.object.userData.designId);if(t){let e=c(R(),t.object.userData.designId,ee.current);qe.current?.(e.length>1?{name:`design.removeMany`,inputs:{roomId:B.current,designIds:e}}:{name:`design.remove`,inputs:{roomId:B.current,designId:e[0]}}),h.current(null)}return}let i=t.domElement.getBoundingClientRect(),a=new ht;a.setFromCamera(new At((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),d);let o=a.intersectObjects(m.children,!0).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&(e.object.userData.designId||e.object.userData.cabinetId));if(o?.object.userData.designId&&o.face){let t=o.object.userData.designId,n=o;if(z.current&&!e.shiftKey&&e.pointerType===`mouse`){let r=te(e),i=E.click(e.clientX,e.clientY,r.map(e=>e.id),g.current),a=r.find(e=>e.id===i);a&&(t=a.id,n=a.hit),A(t)}if(z.current&&(e.shiftKey||Ed.on&&_e.current)){let e=T(R(),j.current,t,ee.current);M.current(e.many),h.current(e.primary?{designId:e.primary,face:null}:null);return}M.current([]),h.current({designId:t,face:df(n)});return}if(z.current&&L.current===`select`&&!o)return h.current(null);let s=se(e);s&&kt.current(s)},Zt=e=>{if(z.current&&L.current===`select`){let t=F(e).intersectObjects(m.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&e.face),n=t?.object.userData.designId,r=R().find(e=>e.id===n)?.group;if(t&&n&&r){ne.current(r),M.current([]),h.current({designId:n,face:df(t)});return}}let t=se(e);t&&jt.current?.(t)},Qt=$f(Ht,e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e));t.domElement.addEventListener(`pointerdown`,e=>(Qt.flush(),Ve(e),w.invalidate())),t.domElement.addEventListener(`pointerup`,e=>(Qt.flush(),Xt(e),_.changed(),w.invalidate())),t.domElement.addEventListener(`wheel`,w.invalidate,{passive:!0}),t.domElement.addEventListener(`pointercancel`,e=>{Ne.cancel(),Pe(null),e.pointerType===`touch`&&Fe.cancel(e.pointerId),pt(),e.pointerType===`touch`&&ze.up(e.pointerId)});let $t=f(t.domElement);t.domElement.addEventListener(`pointermove`,Vt),t.domElement.addEventListener(`pointerleave`,Ut),window.addEventListener(`keydown`,Jt,!0),window.addEventListener(`keydown`,w.invalidate),t.domElement.addEventListener(`dblclick`,Zt),t.domElement.addEventListener(`contextmenu`,Me),p.addEventListener(`change`,()=>{et.current();let e=ue.current;e?.shape===`line`&&z.current&&dt(e)}),w.invalidate();let en=rn(`3D view`,t,e,{stop:()=>w.stop(),redraw:()=>w.invalidate()});Nt.current=en,en.setHidden(Ft.current);let tn=()=>{t.render(a,d);let e=t.domElement,n=document.createElement(`canvas`);n.width=oe.width,n.height=oe.height;let r=n.getContext(`2d`);if(!r||!e.width||!e.height)return null;let i=ce(e.width,e.height);return r.drawImage(e,i.sx,i.sy,i.sw,i.sh,0,0,n.width,n.height),n.toDataURL(`image/jpeg`,.72)};return we.take=tn,()=>{we.take===tn&&(we.take=null),w.stop(),Qt.cancel(),window.removeEventListener(`keydown`,w.invalidate),window.removeEventListener(Vh,w.invalidate),en.release(),Nt.current=null,window.removeEventListener(Se,i),window.removeEventListener(`keydown`,Jt,!0),ie.disconnect(),p.dispose(),$t(),xt(a),t.dispose(),t.forceContextLoss(),e.removeChild(t.domElement),W.current=null}},[]),(0,J.useEffect)(()=>W.current?.invalidate()),(0,J.useEffect)(()=>{Ft.current=!!e.hidden,Nt.current?.setHidden(!!e.hidden)},[e.hidden]),(0,J.useEffect)(()=>{let t=W.current;if(!t)return;t.clearHover();for(let e of[...t.content.children])t.content.remove(e),e.traverse(e=>{(e instanceof H||e instanceof Je)&&e.geometry.dispose()});let n=e.job.rooms?.find(t=>t.id===e.roomId),r=[...de(e.job,e.roomId,e.parts,jh,e.notchOf),...n?Pr(n,jh):[]];t.faces=[];let i=new Map,a=(e,t)=>i.get(e)??(i.set(e,t()),i.get(e)),s=e.look??`Textured`,c=new it(s===`Sketch`?{color:Ar,transparent:!0,opacity:.85}:s===`Wire`?{color:2832962}:s===`Monochrome`?{color:3815994,transparent:!0,opacity:.7}:{color:5916208,transparent:!0,opacity:.7}),l=new it({color:1929144}),u=s===`Wire`||s===`Monochrome`||s===`Sketch`?c:new it({color:3878175,transparent:!0,opacity:.9}),f=e=>{if(s===`Wire`)return new tt({transparent:!0,opacity:0,depthWrite:!1,side:2});let t=s===`Sketch`?kr:s===`Monochrome`?15921646:Ph[e]??14540253;return new sn({color:t,roughness:.85,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,...s===`Textured`&&Fh.has(e)?{map:Lh()}:{}})},p=new Map(e.parts.map(e=>[e.id,e])),m=he(me(e.job,e.parts)),h=s===`Textured`||s===`Colored`,g=new Set,_=new Map((n?.designs??[]).filter(e=>e.component).map(e=>[e.id,e.component])),v=d?_.get(d.designId):void 0,y=new Set(r.flatMap(t=>t.kind===`design`&&t.designId&&!(e.sketch&&N.ids.has(t.designId))?[t.designId]:[])),b=(n?.designs??[]).filter(e=>y.has(e.id)).map(e=>e.steps),x=ot?Tn(b,30):[],S=new Set(x);for(let i of r){if(e.sketch&&!uh(N,i)||e.sketch&&!xe&&i.kind!==`design`)continue;let r=i.kind===`part`&&i.partId&&h?p.get(i.partId):void 0,o=r?e.finishOf?.(r)??null:null,d=o?o.kind===`paint`?`paint:${o.hex}`:`wood:${o.wood.name}`:i.kind===`part`?i.group??`part`:i.kind===`shape`?`shape-${i.group??`other`}`:i.kind,y=i.kind===`glass`?a(`glass`,()=>new sn({color:12574964,transparent:!0,opacity:s===`Wire`?.15:.35})):o?.kind===`paint`?a(d,()=>new sn({color:new wt(o.hex),roughness:.55,side:2})):o?.kind===`wood`?a(d,()=>new sn({color:new wt(o.wood.clearCoat),map:Uh(o.wood),roughness:.5,side:2})):a(d,()=>f(d)),b=i.kind===`design`&&s!==`Wire`?!0:s===`Colored`?i.cabinetId!==void 0&&i.cabinetId===e.selectedCabinet:s===`Wire`?i.kind!==`glass`:i.kind===`part`||i.kind===`counter`||i.kind===`shape`||i.kind===`design`,x=(i.cabinetId!==void 0&&i.cabinetId===e.selectedCabinet||i.designId!==void 0&&A.includes(i.designId))&&i.kind!==`glass`&&s!==`Wire`,C=!x&&v!==void 0&&i.designId!==void 0&&_.get(i.designId)===v&&s!==`Wire`,w=x&&y instanceof sn?a(`${d}|picked`,()=>{let e=y.clone();return e.emissive=new wt(1929144),e.emissiveIntensity=.28,e}):C&&y instanceof sn?a(`${d}|linked`,()=>{let e=y.clone();return e.emissive=new wt(1929144),e.emissiveIntensity=.12,e}):y,T=i.kind===`design`&&S.has(n?.designs?.find(e=>e.id===i.designId)?.steps);if(i.kind===`design`&&ot&&i.designId&&!T){if(g.has(i.designId))continue;g.add(i.designId);let r=n?.designs?.find(e=>e.id===i.designId),a=r?ir(r.steps):null;if(a){let n=-$n(r.steps)+(r.at.z??0),o=Ll(a,i,n,w,b?u:null);up(o,a,r.steps,s),xp(o,a,r,s,e.materials,Uh);let c=s===`Wire`?null:Bl(r,e.materials),l=o.children.find(e=>e instanceof H);if(c&&l){let e=Array.isArray(l.material)?l.material[0]:l.material;for(let t of Hl(c,a,e,Vl(e),u))t.position.y+=n,o.add(t);Wl(o)}ie.has(i.designId)&&ql(o),o.traverse(e=>Object.assign(e.userData,{designId:i.designId,lift:n})),t.content.add(o);continue}}let E=Gh(i,w,b?i.cabinetId===e.selectedCabinet?l:c:null,i.kind===`part`&&i.partId?m.get(i.partId):void 0);i.cabinetId&&E.traverse(e=>e.userData.cabinetId=i.cabinetId),i.designId&&E.traverse(e=>Object.assign(e.userData,{designId:i.designId,block:i.block,lift:i.z0-i.block.z0})),i.inward&&(i.kind===`wall`||i.kind===`glass`)&&t.faces.push({obj:E,start:i.start,inward:i.inward}),t.content.add(E)}let C=d&&n?.designs?.find(e=>e.id===d.designId),w=d?.face&&r.find(e=>e.designId===d.designId);if(C&&d?.face&&w&&A.length===1&&!(e.sketch&&N.ids.has(C.id))){let e=d.face,n=w.z0-w.block.z0,r=1.5*e.side;for(let i of sf(e.rect,Array.isArray(e.holes)?e.holes:[])){let a=Gh(e.axis===`x`?{...w,s0:e.at+Math.min(0,r),s1:e.at+Math.max(0,r),t0:i.u0,t1:i.u1,z0:i.v0+n,z1:i.v1+n}:e.axis===`y`?{...w,s0:i.u0,s1:i.u1,t0:e.at+Math.min(0,r),t1:e.at+Math.max(0,r),z0:i.v0+n,z1:i.v1+n}:{...w,s0:i.u0,s1:i.u1,t0:i.v0,t1:i.v1,z0:e.at+n+Math.min(0,r),z1:e.at+n+Math.max(0,r)},new tt({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}),null);a.traverse(e=>e.raycast=()=>{}),a.userData.noCut=!0,t.content.add(a)}}let T=new Gt().setFromObject(t.content),E=new Gt(new G(-300,0,-300),new G(2400,900,2400)),D=T.isEmpty()?E:e.sketch?T.union(E):T;if(e.sketch){let e=D.getSize(new G),n=Math.ceil(Math.max(e.x,e.z,2400)/304.8+4)*304.8*2,r=Dh(o,!0),i=new bt(n,Math.round(n/304.8),r.gridMajor,r.gridMinor);i.position.set(0,.5,0);let a=new nn,s=(e,t)=>{let n=new K().setFromPoints([new G(0,0,0),e]);a.add(new Ze(n,new it({color:t})))};s(new G(n/2,1,0),14233637),s(new G(0,1,n/2),3055166),s(new G(0,2400,0),1920984);for(let e of[i,a])e.userData.noCut=!0,e.traverse(e=>e.raycast=()=>{}),t.content.add(e)}{let n=D.getSize(new G),i=D.getCenter(new G),c=Dh(o,!!e.sketch).floor??Ph.floor,l=kh(),u=new H(new ft(n.x+4e3,n.z+4e3),a(`ground`,()=>new sn({color:s===`Sketch`?kr:s===`Wire`?o===`dark`?2304046:16250353:s===`Monochrome`?15131871:c,roughness:1,...l?{alphaMap:l,transparent:!0}:{}})));if(u.rotation.x=-Math.PI/2,u.position.set(i.x,-1,i.z),u.userData.floor=!0,t.content.add(u),s===`Sketch`?Mr(t.content):Eh(t.content),t.shadowsChanged(),t.scene.background=s===`Sketch`?new wt(kr):null,Th(t.sun,T.isEmpty()?E:T),t.framed!==e.roomId){t.framed=e.roomId;let n=r.filter(e=>e.kind===`wall`),i=0,a=0;for(let e of n)i+=-e.dir.y*(e.s1-e.s0),a+=e.dir.x*(e.s1-e.s0);Math.hypot(i,a)<1e-6&&(i=.5,a=.87);let o=Math.hypot(i,a)||1,s=Al(t.content,!!e.sketch),c=.42,l=new G(i/o*Math.cos(c),Math.sin(c),a/o*Math.cos(c)),u=Ml(t.camera,s?.box??D,l,s?.what===`shapes`?{minRadius:250}:{minRadius:600,minTargetHeight:700,alwaysFill:!0});t.camera.position.copy(u.position),t.controls.target.copy(u.target),t.controls.update()}}if(ah(t.content,_t.current),x.length)return Gm(x,()=>pt(e=>e+1),{store:mt});if(mt&&ot){let e=window.setTimeout(()=>void Hm(mt,b),1500);return()=>window.clearTimeout(e)}},[e.job,e.roomId,e.parts,e.selectedCabinet,e.look,e.finishOf,d,w,D,r,ot,e.sketch,xe,dt,N,o,ie]),(0,J.useEffect)(()=>{let t=W.current;if(!t)return;if(Re.current&&=(t.scene.remove(Re.current),Re.current.traverse(e=>{(e instanceof H||e instanceof Je)&&e.geometry.dispose()}),null),!F)return void Be.current(null);if(F.shape===`line`&&!F.b)return;let n=tu(F),r=new Mt;if(F.shape===`circle`)r.absarc((n.u0+n.u1)/2,(n.v0+n.v1)/2,Math.max(3,(n.u1-n.u0)/2),0,Math.PI*2,!1);else if(F.shape===`line`){let e=Jf(F);if(e.length<3)return;r.moveTo(e[0].u,e[0].v);for(let t of e.slice(1))r.lineTo(t.u,t.v);r.closePath()}else{let e=Math.max(n.u1,n.u0+6),t=Math.max(n.v1,n.v0+6);r.moveTo(n.u0,n.v0),r.lineTo(e,n.v0),r.lineTo(e,t),r.lineTo(n.u0,t),r.closePath()}let i=F.depth??0,a=new gt(r,{depth:Math.max(2,Math.abs(i)),bevelEnabled:!1,curveSegments:48}),o=(e,t,n)=>new G(e,n,t),s=new nn,c=new G(1,0,0),l=new G(0,0,1),u=new G(0,1,0),d=new G(0,.5,0);if(F.target.kind===`floor`&&F.target.stand){let e=F.target.stand;c=e.axis===`y`?new G(1,0,0):new G(0,0,1),l=new G(0,1,0),u=e.axis===`y`?new G(0,0,1):new G(1,0,0),d=(e.axis===`y`?new G(0,0,e.at):new G(e.at,0,0)).add(u.clone().multiplyScalar(i===0?.5:0))}if(F.target.kind===`face`){let t=F.target,n=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===t.designId);if(!n)return;let r=-$n(n.steps)+(n.at.z??0),a=t.face;c=a.axis===`x`?o(0,1,0):o(1,0,0),l=a.axis===`z`?o(0,1,0):o(0,0,1),u=(a.axis===`x`?o(1,0,0):a.axis===`y`?o(0,1,0):o(0,0,1)).multiplyScalar(a.side*(i<0?-1:1));let f=Tr(a.axis,a.at,{u:0,v:0});d=o(f.x,f.y,f.z+r).add(u.clone().multiplyScalar(i===0?.5:0)),s.position.set(n.at.x,0,n.at.y),s.rotation.y=-(n.at.angle*Math.PI)/180}a.applyMatrix4(new V().makeBasis(c,l,u).setPosition(d));let f=i<0,p=new H(a,new tt({color:1929144,transparent:!0,opacity:i?.35:.5,depthWrite:!1,depthTest:!f,side:2})),m=new Je(new Ot(a,20),new it({color:736619,depthTest:!f}));p.raycast=()=>{},m.raycast=()=>{},s.add(p,m),t.scene.add(s),Re.current=s},[F,e.job,e.roomId]);let It=e.job.rooms?.find(t=>t.id===e.roomId)?.guides;(0,J.useEffect)(()=>{let t=W.current;if(!t||!e.sketch||!It?.length)return;let n=It.flatMap(e=>[new G(e.a.x,e.a.z,e.a.y),new G(e.b.x,e.b.z,e.b.y)]),r=new Je(new K().setFromPoints(n),new Pt({color:7032736,dashSize:30,gapSize:20,depthTest:!1}));return r.computeLineDistances(),r.renderOrder=5,r.raycast=()=>{},t.scene.add(r),()=>{t.scene.remove(r),r.geometry.dispose(),r.material.dispose()}},[It,e.sketch]),Ge.current=(t,n,r)=>{let i=n,a=e.inputUnit??`in`;if(t.shape===`line`){let n=t.pts??[],o=mr(n,i);if(o)return I({...t,typing:``,error:o});if(t.target.kind===`floor`)return i<=0?I({...t,typing:``,error:t.target.stand?`It needs a thickness.`:`A shape needs a height.`}):(I(null),Vt(n,i,t.target.stand));let s=t.target;if(t.apart&&i>0){let t=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===s.designId),r=t&&Au(t,-$n(t.steps)+(t.at.z??0),s.face,n,i);if(r){I(null),Ue(null),e.run?.({name:`design.add`,inputs:{roomId:e.roomId,...r}});return}}return e.run?.({name:`design.push`,inputs:{roomId:e.roomId,designId:s.designId,axis:s.face.axis,side:s.face.side,at:s.face.at,poly:n,by:i,...r?{exprs:{by:r,unit:a}}:{}}}),I(null),Ue(null),m({designId:s.designId,face:null})}let o=tu(t);if(o.u1-o.u0<1||o.v1-o.v0<1)return I({...t,typing:``,error:`The rectangle has no size yet.`});let s=t.shape===`circle`;if(t.target.kind===`floor`&&t.target.stand&&!s)return i<=0?I({...t,typing:``,error:`It needs a thickness.`}):(I(null),Vt([{u:o.u0,v:o.v0},{u:o.u1,v:o.v0},{u:o.u1,v:o.v1},{u:o.u0,v:o.v1}],i,t.target.stand));if(t.target.kind===`floor`){if(i<=0)return I({...t,typing:``,error:s?`A cylinder needs a height.`:`A box needs a height.`});I(null);let e={...t.foot?.width?{width:t.foot.width}:{},...t.foot?.height?{depth:t.foot.height}:{},...r?{height:r}:{}};return Ht(o.u0,o.v0,o.u1-o.u0,o.v1-o.v0,i,s,Object.keys(e).length?{...e,unit:a}:void 0)}let c=t.target,l=Eu(t,i,!!t.apart);if(l.kind===`piece`){i=l.by;let n=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===c.designId);if(!n)return I(null);let u=Td(n,c.face,o,i);if(typeof u==`string`)return I({...t,typing:``,error:u});I(null);let d=Cd(c.face.axis),f={...t.foot?.width?{[d.u]:t.foot.width}:{},...t.foot?.height?{[d.v]:t.foot.height}:{},...r?{[d.out]:r}:{}};return Ht(u.x,u.y,u.width,u.depth,u.height,s,Object.keys(f).length?{...f,unit:a}:void 0,{z:u.z,angle:u.angle})}let u=t.piece?ku(o,c.face.rect):o,d=t.whole&&Array.isArray(c.face.holes)&&c.face.holes.length?{holes:[...c.face.holes]}:{};if(!u)return I({...t,typing:``,error:`Draw it on the face to cut into it.`});e.run?.({name:`design.push`,inputs:{roomId:e.roomId,designId:c.designId,axis:c.face.axis,side:c.face.side,at:c.face.at,rect:u,by:i,...d,...s?{round:!0}:{},...r?{exprs:{by:r,unit:a}}:{},...Lt(t,c,o,s,a)}}),I(null),m({designId:c.designId,face:null})};let Lt=(t,n,r,i,a)=>{let o=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===n.designId)?.steps[0],s=nr(o,n.face.axis,r,i,{place:t.place,...i?{}:{width:t.foot?.width,height:t.foot?.height}},a);return s?{place:s}:{}};(0,J.useEffect)(()=>{if(!F)return Ue(e=>e?.path?null:e);F.b&&F.shape!==`line`&&Ue(null)},[F]),(0,J.useEffect)(()=>{if(e.sketch){let e=W.current?.controls;e&&(e.mouseButtons=Zh(L.current)),e&&(e.touches=Md(L.current));return}L.current=`box`,le(null),St.current(null);let t=W.current?.controls;t&&(t.mouseButtons={LEFT:rt.ROTATE,MIDDLE:rt.PAN,RIGHT:rt.PAN}),t&&(t.touches=Md(void 0))},[e.sketch]),(0,J.useEffect)(()=>St.current(null),[e.roomId]);let Rt=(t,n,r,i)=>{let a=e.job.rooms?.find(t=>t.id===e.roomId);if(!a||!e.run)return;let o=cn(a).flatMap(e=>[e.start,e.end]),s=o.map(e=>e.x),c=s.length?(Math.min(...s)+Math.max(...s))/2:0,l=o.map(e=>e.y),u=l.length&&Math.max(...l)>1500?Math.max(...l)/2:1500;Ht(Math.round(c-t/2),Math.round(u),t,n,r,i)},Vt=(t,n,r)=>{let i=e.job.rooms?.find(t=>t.id===e.roomId);if(!i||!e.run)return;r?e.run({name:`design.add`,inputs:{roomId:e.roomId,stand:r.axis,poly:t,thick:n,x:r.axis===`x`?r.at:0,y:r.axis===`y`?r.at:0,z:0}}):e.run({name:`design.add`,inputs:{roomId:e.roomId,x:0,y:0,height:n,poly:t}}),Be.current(null);let a=1;for(;i.designs?.some(e=>e.id===`d${a}`);)a++;m({designId:`d${a}`,face:null}),Ue(null)},Ht=(t,n,r,i,a,o,s,c)=>{let l=e.job.rooms?.find(t=>t.id===e.roomId);if(!l||!e.run)return;e.run({name:`design.add`,inputs:{roomId:e.roomId,x:t,y:n,width:r,depth:i,height:a,...o?{round:!0}:{},...s?{exprs:s}:{},...c||{}}});let u=1;for(;l.designs?.some(e=>e.id===`d${u}`);)u++;m({designId:`d${u}`,face:null})},Ut=e.job.rooms?.find(t=>t.id===e.roomId),Wt=(0,J.useMemo)(()=>sr(Ut,e.display??We),[Ut,e.display]),Kt=(0,J.useMemo)(()=>Wt.filter(e=>Ut?.dimensions?.some(t=>t.id===e.id&&dh(N,t))),[Wt,Ut,N]),qt=e=>{re(e),m(null),E([])},Jt=e.sketch?fh(N):null,Xt=(0,J.useCallback)(t=>Yn(t,e.display??We),[e.display]),Zt=(0,J.useCallback)(()=>{let e=W.current;if(!e)return null;let t=e.renderer.domElement,n=t.clientWidth,r=t.clientHeight;return{key:`${e.camera.matrixWorld.elements.map(e=>e.toFixed(3)).join()}|${e.camera.projectionMatrix.elements[0]}|${n}x${r}`,project:t=>{let i=new G(t.x,t.z,t.y).project(e.camera);return i.z>1?null:{x:(i.x+1)/2*n,y:(1-i.y)/2*r}}}},[]),Qt=t=>{if(ye===`delete`)return void e.run?.({name:`dim.remove`,inputs:{roomId:e.roomId,dimId:t}});m(null),y(t)},[$t,en]=(0,J.useState)(!1),tn=e=>{en(e),document.body.classList.toggle(`sketch-full`,e),e?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{})};(0,J.useEffect)(()=>{if(!$t)return;let e=()=>!document.fullscreenElement&&tn(!1),t=e=>e.key===`Escape`&&!document.fullscreenElement&&tn(!1);return document.addEventListener(`fullscreenchange`,e),window.addEventListener(`keydown`,t),()=>{document.removeEventListener(`fullscreenchange`,e),window.removeEventListener(`keydown`,t)}},[$t]),(0,J.useEffect)(()=>()=>document.body.classList.remove(`sketch-full`),[]),(0,J.useEffect)(()=>{!e.sketch&&$t&&tn(!1)},[e.sketch]);let an=()=>{W.current&&(W.current.framed=null),a(e=>e+1)},on=()=>W.current&&Dt({content:W.current.content,camera:W.current.camera.clone()}),ln=!!e.sketch&&Oe;Ae.current=ln;let un=[{label:`Reset view`,icon:`resetView`,run:an,title:`Back to the starting view, framed on your shapes`},{label:`Render`,icon:`render`,run:()=>void on(),title:`A realistic picture with real light, from where you're looking`},...Xh()?[{label:$t?`Exit full screen`:`Full screen`,on:$t,run:()=>tn(!$t),title:$t?`Back to the normal window`:`Sketchpad on the whole screen`}]:[],{label:xe?`Hide the room`:`Show the room`,run:()=>Ce(!xe),title:xe?`Just your shapes`:`The room's walls and cabinets, to sketch against them`},{label:`Library`,on:R,run:()=>Te(!R),title:`My library: saved pieces to put into the room`},...e.onSend?[{label:`Send to a job…`,run:e.onSend,disabled:!e.canSend,title:`Put this model's shapes into one of your jobs, as a room of their own`}]:[]],dn=!!e.sketch&&De&&Oe,pn=e=>`draw-readout${e?` ${e}`:``}${ln?` docked`:``}`,mn=e=>ln?void 0:{left:e.x+16,top:e.y+16},hn=e.sketch&&e.run?(0,Z.jsx)(wp,{roomId:e.roomId,designs:k,touch:De,folded:ln}):null;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`room-3d`,ref:n,children:[ln&&(0,Z.jsx)(`div`,{className:`hold-ring`,ref:je,hidden:!0,"aria-hidden":`true`}),!ln&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`button`,{className:`reset-view`,onClick:an,title:e.sketch?`Back to the starting view, framed on your shapes (Shift+Z zooms to them from where you are)`:`Back to the starting view`,children:[(0,Z.jsx)(q,{name:`resetView`}),` Reset view`]}),(0,Z.jsxs)(`button`,{className:`render-button`,onClick:()=>void on(),title:`A realistic picture with real light, from where you're looking`,children:[(0,Z.jsx)(q,{name:`render`}),` Render`]}),e.sketch&&Xh()&&(0,Z.jsx)(`button`,{className:`full-screen`,"aria-pressed":$t,onClick:()=>tn(!$t),title:$t?`Back to the normal window (Esc)`:`Sketchpad on the whole screen (Esc comes back)`,children:$t?`Exit full screen`:`Full screen`}),e.sketch&&(0,Z.jsx)(`button`,{className:`room-toggle${xe?``:` off`}`,"aria-pressed":xe,onClick:()=>Ce(!xe),title:xe?`Hide the room's walls and cabinets: just your shapes`:`Show the room's walls and cabinets, to sketch against them`,children:xe?`Hide the room`:`Show the room`})]}),(e.sketch&&(vt||Jt||De&&ye===`select`&&d)||ie.size>0)&&(0,Z.jsxs)(`div`,{className:`view-chips`,children:[ie.size>0&&(0,Z.jsxs)(`button`,{className:`see-through-chip`,onClick:()=>ae(new Set),title:`Draw every shape solid again`,children:[ie.size===1?`1 shape`:`${ie.size} shapes`,` see-through · make solid`]}),De&&ye===`select`&&d&&(0,Z.jsxs)(`button`,{className:`pick-more`,"aria-pressed":pe,onClick:()=>ge(!pe),title:`Tap more shapes to pick them too`,children:[(0,Z.jsx)(q,{name:pe?`check`:`add`}),` `,pe?`Picking more · done`:`Pick more`]}),Jt&&(0,Z.jsx)(`button`,{onClick:()=>re(oh),title:`Bring back everything hidden`,children:Jt}),vt&&(0,Z.jsxs)(`button`,{onClick:()=>(St.current(null),Tt.current(),nt(null),ye===`section`&&ve.current(`select`)),title:`Show the whole model again (X)`,children:[(0,Z.jsx)(q,{name:`section`}),` Section cut on · `,(0,Z.jsx)(q,{name:`close`,size:14}),` off`]})]}),e.run&&!e.sketch&&(0,Z.jsxs)(`button`,{className:`design-button`,title:`Sketchpad: a block to push and pull into a piece (a box, a bench)`,onClick:()=>Rt(914.4,609.6,762),children:[(0,Z.jsx)(q,{name:`box`}),` New block`]}),e.run&&e.sketch&&e.display&&e.inputUnit&&(0,Z.jsx)(Yu,{roomId:e.roomId,picked:d&&e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===d.designId)||null,display:e.display,inputUnit:e.inputUnit,run:e.run,onNewBox:Rt,onUnpick:()=>m(null),designs:e.job.rooms?.find(t=>t.id===e.roomId)?.designs??[],draft:F,setDraft:le,onTool:e=>{if(nt(null),Tt.current(),e===`section`&&_t.current){St.current(null),ve.current(L.current===`section`?`select`:L.current);return}be(e),Be.current(null),qu.set(null),Ye.current(),Xe.current(),Qe.current(),L.current=e,Ue(null),et.current(),e===`follow`&&(x.current(ue.current),I(null));let t=W.current?.controls;t&&(t.mouseButtons=Zh(e)),t&&(t.touches=Md(e)),ge(!1)},onAddAt:Ht,onPushed:e=>{m({designId:e,face:null}),Ue(null)},onAddShape:Vt,sizes:e.job.sizes,dims:Wt,registerPick:e=>ve.current=e,touch:De,phone:Oe,...e.onDone?{onDone:e.onDone}:{},...ln?{more:un,below:hn}:{}}),(()=>{let t=e.job.rooms?.find(t=>t.id===e.roomId),n=d&&t?.designs?.find(e=>e.id===d.designId);return!n||!e.run||!e.display||!e.inputUnit?null:A.length>1?ye===`select`?(0,Z.jsx)(Yl,{name:He(k,A),touch:De,onMenu:e=>Pe({designId:n.id,...e})}):null:Jl(!!e.sketch,ye,Fe,n.id,De)?(0,Z.jsx)($l,{roomId:e.roomId,design:n,face:d.face,display:e.display,inputUnit:e.inputUnit,run:e.run,onPushed:()=>m({designId:n.id,face:null}),onClose:()=>e.sketch&&ye===`select`?Ie(null):m(null)}):ye===`select`?(0,Z.jsx)(Yl,{name:n.name,touch:De,onMenu:e=>Pe({designId:n.id,...e})}):null})(),e.sketch&&(0,Z.jsx)(vm,{dims:Kt,preview:S,format:Xt,view:Zt,picked:_,onPick:Qt}),U&&(0,Z.jsxs)(`div`,{className:pn(),style:mn(U.mouse),children:[(0,Z.jsx)(`div`,{children:U.text}),U.sub&&(0,Z.jsx)(`div`,{className:`muted`,children:U.sub})]}),(0,Z.jsx)(tp,{store:ze,drafting:!!F,docked:ln}),F&&(F.mouse||F.typing)&&(()=>{let t=e.display??We,n=tu(F),r=F.target.kind===`face`?F.target.face.rect:null,i=e=>!!e&&!!r&&(e.u===r.u0||e.u===r.u1||e.v===r.v0||e.v===r.v1),a=F.mouse??{x:60,y:60};return(0,Z.jsxs)(`div`,{className:pn(),style:mn(a),children:[(0,Z.jsx)(`div`,{children:F.shape===`line`?(()=>{let e=F.pts??[F.a],n=e[e.length-1],r=F.hover??n;return F.arcEnd?F.bend?`bulge ${Dr(Math.abs(fn(n,F.arcEnd,F.bend)),t)} · r ${Dr(Un(n,F.arcEnd,F.bend),t)}`:`straight`:F.b?`${e.length} sides`:Dr(Math.hypot(r.u-n.u,r.v-n.v),t)})():F.shape===`circle`?`⌀ ${Dr(n.u1-n.u0,t)}`:`${Dr(n.u1-n.u0,t)} × ${Dr(n.v1-n.v0,t)}`}),!F.b&&(F.snap||i(F.hover))&&(0,Z.jsx)(`div`,{className:`draw-edge`,children:F.snap||`on the edge`}),F.b&&(F.depth??0)!==0&&(0,Z.jsx)(`div`,{className:`draw-depth`,children:F.target.kind===`floor`?`${Dr(F.depth,t)} tall`:F.depth>0?`out ${Dr(F.depth,t)}`:`in ${Dr(-F.depth,t)}`}),F.error?(0,Z.jsx)(`div`,{className:`draw-error`,children:F.error}):F.typing?(0,Z.jsxs)(`div`,{className:`draw-typing`,children:[F.typing,`▏ Enter`]}):(0,Z.jsx)(`div`,{className:`muted`,children:F.shape===`line`&&F.b&&!F.depth?F.target.kind===`floor`?`closed and flat · move up and click, or type a height and Enter`:`closed · move out or in and click, or type how far (−1 pulls in) and Enter`:F.shape===`line`&&!F.b?F.arcEnd?`click, or type the bulge: 3 Enter (r6 for a radius)`:F.arc?`click the arc's end, or type how far across · A: straight`:`type a length: 12 Enter · A: arc · r1 rounds the corner`:F.b?F.offset?`type how far in: 3/4 Enter`:F.target.kind===`floor`?`raise it with the mouse, click · or type 30 Enter`:`push or pull with the mouse, click · or type 1 (−1) Enter · @3/4,2 places it`:F.shape===`circle`?`or type the diameter: 2 Enter`:`or type a size: 12,6 Enter`})]})})(),ct&&(0,Z.jsx)(`div`,{className:`engine-off`,role:`alert`,children:`The 3D engine didn't start, so shapes with curves, holes or cuts show as plain blocks. Your drawing is saved as you drew it. Restart CabinetCAD; if this stays, tell us.`}),Ne&&e.run&&(()=>{let t=e.job.rooms?.find(t=>t.id===e.roomId),r=t?.designs?.find(e=>e.id===Ne.designId);if(!t||!r)return null;let a=n.current?.getBoundingClientRect(),o=Ne.y-(a?.top??0),s=a&&o>a.height-250,l=A.includes(r.id)?A:c(k,r.id,D);return(0,Z.jsx)(vd,{...e.sketch?{onHide:()=>qt(e=>sh(e,l)),onShowOnly:()=>qt(()=>ch(k,l))}:{},seeThrough:{on:l.every(e=>ie.has(e)),toggle:()=>se(l)},roomId:e.roomId,...e.jointDefaults&&e.display&&e.inputUnit?{join:{defaults:e.jointDefaults,display:e.display,inputUnit:e.inputUnit}}:{},design:r,linked:br(t,r),x:Math.max(8,Math.min(Ne.x-(a?.left??0),(a?.width??9999)-260)),y:s?Math.max(8,o-240):o,run:e.run,onClose:()=>Pe(null),onRemoved:()=>m(null),picked:A.includes(r.id)?A:c(k,r.id,D),designs:k,...e.sketch?{onSaveToLibrary:e=>Ee(e,A.includes(r.id)?A:c(k,r.id,D))}:{},...e.materials?{materials:e.materials,face:d?.designId===r.id&&d.face?i(r,d.face.axis,d.face.side,d.face.at):null}:{},...e.onExport?{onExport:t=>e.onExport(t,A.includes(r.id)?A:c(k,r.id,D))}:{},...e.sheets?{sheets:e.sheets}:{},...e.sketch?{onDimensions:()=>{ve.current(`select`),Ie(r.id)}}:{},...e.sketch?{onTool:e=>{if(!A.includes(r.id)){let e=c(k,r.id,D);E(e.length>1?e:[]),m({designId:r.id,face:null})}ve.current(e)}}:{}})})(),e.sketch&&e.run&&(0,Z.jsx)(Sp,{roomId:e.roomId,scenes:e.job.scenes??[],run:e.run,view:()=>{let e=W.current;if(!e)return null;let t=e=>({x:e.x,y:e.y,z:e.z});return{eye:t(e.camera.position),target:t(e.controls.target),hideRoom:!xe,..._t.current?{section:_t.current}:{}}},go:e=>{let t=W.current;t&&(t.camera.position.set(e.eye.x,e.eye.y,e.eye.z),t.controls.target.set(e.target.x,e.target.y,e.target.z),t.controls.update(),Ce(!e.hideRoom),St.current(e.section??null))}}),e.sketch&&e.run&&(0,Z.jsx)(um,{roomId:e.roomId,run:e.run,unit:e.inputUnit??`in`,view:()=>W.current,open:R,onOpen:Te,noButton:ln}),e.sketch&&De&&!dn&&(0,Z.jsx)(Yd,{tool:ye,sizes:(e.job.sizes??[]).map(e=>e.name)}),!ln&&hn,e.sketch&&e.run&&e.display&&e.inputUnit&&d&&A.length===1&&(()=>{let t=e.job.rooms?.find(t=>t.id===e.roomId)?.designs?.find(e=>e.id===d.designId);if(!t)return null;let n=Jl(!0,ye,Fe,t.id,De);return(0,Z.jsx)(`div`,{className:`timeline-dock${n?` beside-card`:``}${De&&!dn?` beside-pad`:``}`,children:(0,Z.jsx)(nf,{roomId:e.roomId,designs:k,design:t,sizes:e.job.sizes??[],display:e.display,inputUnit:e.inputUnit,run:e.run,warnings:P(k).filter(e=>e.receiver.id===t.id||e.joints.some(e=>e.with===t.id)).map(Ve)})})})(),Et&&(0,Z.jsx)(kl,{content:Et.content,camera:Et.camera,onClose:()=>Dt(null)})]}),dn&&(0,Z.jsx)(Yd,{tool:ye,sizes:(e.job.sizes??[]).map(e=>e.name),docked:!0,wanted:Ld(ye)})]})}var Jh=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),Yh=new Set([`rect`,`circle`,`line`,`move`,`rotate`,`box`,`copy`,`delete`,`edge`,`tape`,`offset`,`arc`,`dim`,`follow`,`section`,`mirror`,`scale`]),Xh=()=>typeof document<`u`&&!!document.fullscreenEnabled;function Zh(e){return{LEFT:e&&Yh.has(e)?null:rt.ROTATE,MIDDLE:rt.PAN,RIGHT:rt.ROTATE}}export{Vh as REDRAW_EVENT,qh as Room3D,ff as axisColor,Zh as buttonsFor,Xh as canFullScreen,Kh as drawn,cf as faceOf,Bh as realSizeUVs,Mh as showFacingWalls};