import{j as e,v as t}from"./engine-CR4MKaWK.js";import{$t as n,An as r,Bi as i,Cn as a,Gt as o,Ht as s,In as c,Jt as l,Kr as u,Kt as d,Mn as f,Pi as p,Pn as m,Qt as h,Ri as g,Sn as _,Un as v,Ut as y,Vt as b,Wt as x,Xr as S,Xt as C,Yr as w,Yt as T,Zr as E,Zt as D,_ as O,_n as k,_t as A,a as j,an as M,b as N,bn as ee,cn as te,dn as ne,en as P,fn as re,g as F,gn as ie,h as ae,hn as oe,i as se,in as ce,ji as le,ln as ue,m as de,mn as fe,n as I,nn as pe,on as me,pn as he,pt as ge,qt as _e,r as L,rn as ve,sn as ye,sr as R,t as z,tn as be,un as xe,v as Se,vn as Ce,vt as we,wi as Te,wn as B,x as Ee,xn as De,y as Oe,yn as ke}from"./index-ClhTGjyD.js";import{i as Ae}from"./match-BS7RiM0A.js";import{a as V,n as je,s as Me}from"./core-settings-BgGPxpO8.js";import{t as Ne}from"./react-DlmbjZJV.js";import{$ as Pe,A as Fe,B as H,C as Ie,D as U,E as Le,F as W,G as Re,H as ze,I as G,J as Be,K as Ve,L as He,M as Ue,N as We,O as Ge,P as Ke,Q as qe,R as Je,S as Ye,St as Xe,T as Ze,U as Qe,V as $e,W as et,X as tt,Y as nt,Z as rt,_ as it,_t as K,a as at,at as ot,b as st,bt as ct,c as lt,ct as ut,d as dt,dt as q,et as ft,f as pt,ft as mt,g as ht,gt,h as _t,ht as vt,i as yt,it as bt,j as J,k as xt,l as St,lt as Ct,m as wt,mt as Tt,n as Et,nt as Dt,o as Ot,ot as kt,p as At,pt as jt,q as Y,r as Mt,rt as Nt,s as Pt,st as Ft,t as It,tt as Lt,u as Rt,ut as zt,v as Bt,vt as Vt,w as Ht,x as Ut,xt as Wt,y as Gt,yt as Kt,z as qt}from"./OrbitControls-CchZAuNP.js";import{t as Jt}from"./solid-BIT0s5H_.js";import{t as Yt}from"./jsx-runtime-LKYXHABd.js";import{c as Xt,f as Zt,h as Qt,i as $t,l as en,n as tn,o as nn,p as rn,s as an}from"./parts-Bs0HMVtS.js";import{$ as on,$t as sn,At as cn,Bt as ln,Ct as un,Dt as dn,Et as fn,Ft as pn,G as mn,Gt as hn,It as gn,Jt as _n,Kt as vn,L as yn,M as bn,Mt as xn,Nt as Sn,P as Cn,Pt as wn,Qt as Tn,R as En,Rt as Dn,St as On,Tt as kn,U as An,Ut as jn,Vt as Mn,Wt as Nn,X as Pn,Xt as Fn,Y as In,Yt as Ln,Zt as Rn,_t as zn,a as Bn,an as Vn,at as Hn,c as Un,cn as Wn,d as Gn,dt as Kn,en as qn,et as Jn,ft as Yn,g as Xn,gt as Zn,h as Qn,in as $n,j as er,jt as tr,l as nr,lt as rr,m as ir,n as ar,nn as or,on as sr,ot as cr,qt as lr,r as ur,rn as dr,sn as fr,st as pr,t as mr,ut as hr,v as gr,vt as _r,wt as vr,xt as yr,yt as br,z as xr,zt as Sr}from"./design-BxXyolEY.js";import{n as Cr,t as wr}from"./length-ClSdBLLI.js";import{A as Tr,C as Er,D as Dr,E as Or,F as kr,I as Ar,L as jr,M as Mr,N as Nr,O as Pr,P as Fr,R as Ir,T as Lr,c as Rr,i as zr,j as Br,k as Vr,w as Hr}from"./commands-BakO55iS.js";import{i as Ur,n as Wr}from"./sketch-DbVO51Gm.js";import{t as Gr}from"./sketchExport-Buj7nj7T.js";import{n as Kr}from"./pattern-BwRNaw_x.js";import{n as qr}from"./plugins-ateDdkYj.js";import{t as Jr}from"./job-Dj51Cqur.js";function Yr(t,n,r){let a=t.rooms?.find(e=>e.id===n);if(!a?.walls.some(e=>e.trim?.length))return[];let o=new Map(e(a).map(e=>[e.wall.id,e]));return i(t,r?{notchOf:r}:{}).pieces.flatMap(e=>{let t=o.get(e.wallId);if(!t)return[];let n=n=>{let r={...e,...n};return{kind:`part`,group:`trim`,start:t.start,dir:t.dir,s0:r.s0,s1:r.s1,t0:r.t0,t1:r.t1,z0:r.z0,z1:r.z1}};if(e.kind!==`crown`)return[n({})];let r=(e.z0+e.z1)/2;return[n({z1:r,...e.use===`return`||e.use===`step`?{s0:(e.s0+e.s1)/2,s1:e.s1}:{t1:(e.t0+e.t1)/2}}),n({z0:r})]})}var Xr=16184298,Zr=4868679;function Qr(e,t=5){let n=new Float32Array(e.length);for(let r=0;r+5<e.length;r+=6){let i=g(Array.from({length:6},(t,n)=>Math.round(e[r+n])).join(`,`));for(let a=0;a<6;a++)n[r+a]=e[r+a]+(i()-.5)*2*t}return n}function $r(e){let t=[];e.traverse(e=>{e instanceof Fe&&!e.userData.pencil&&t.push(e)});for(let e of t){let t=e.geometry.getAttribute(`position`);if(!t)continue;let n=new Ot;n.setAttribute(`position`,new at(Qr(t.array),3));let r=new Fe(n,e.material);r.position.copy(e.position),r.rotation.copy(e.rotation),r.scale.copy(e.scale),r.userData.pencil=!0,r.raycast=()=>{},e.parent?.add(r)}}var X=Ne(),ei=50;function ti(n,r){let i=e(n);if(i.length===0)return[];let a=i.flatMap(e=>[e.start,e.end]),o=Math.min(...a.map(e=>e.x)),s=Math.max(...a.map(e=>e.x)),c=Math.min(...a.map(e=>e.y)),l=Math.max(...a.map(e=>e.y)),u=i.filter(e=>!t(e.wall)),d=(e,t,n)=>u.filter(r=>Math.abs(r.inward.x-n.x)<1e-6&&Math.abs(r.inward.y-n.y)<1e-6&&Math.abs((e===`y`?r.start.y:r.start.x)-t)<ei),f={front:d(`y`,c,{x:0,y:1}).length===0,back:d(`y`,l,{x:0,y:-1}).length===0,left:d(`x`,o,{x:1,y:0}).length===0,right:d(`x`,s,{x:-1,y:0}).length===0};f.front&&(c-=r.openSpace),f.back&&(l+=r.openSpace),f.left&&(o-=r.openSpace),f.right&&(s+=r.openSpace);let p=[{axis:`y`,at:c,from:o,to:s,dir:{x:1,y:0},inward:{x:0,y:1}},{axis:`x`,at:s,from:c,to:l,dir:{x:0,y:1},inward:{x:-1,y:0}},{axis:`y`,at:l,from:s,to:o,dir:{x:-1,y:0},inward:{x:0,y:-1}},{axis:`x`,at:o,from:l,to:c,dir:{x:0,y:-1},inward:{x:1,y:0}}],m=Math.max(...i.map(e=>e.wall.height)),h=r.wallThickness,g=[];for(let e of p){let t=t=>e.axis===`y`?t.x:t.y,n=e.to>=e.from?1:-1,r=Math.abs(e.to-e.from),i=d(e.axis,e.at,e.inward).map(r=>[n*(t(r.start)-e.from),n*(t(r.end)-e.from)].sort((e,t)=>e-t)).sort((e,t)=>e[0]-t[0]),a=e.axis===`y`?{x:e.from,y:e.at}:{x:e.at,y:e.from},o=0,s=(t,n)=>{n-t>1&&g.push({kind:`wall`,shell:!0,start:a,dir:e.dir,inward:e.inward,s0:t,s1:n,t0:-h,t1:0,z0:0,z1:m})};for(let[e,t]of i)s(o,Math.min(e,r)),o=Math.max(o,t);s(o,r)}return g}var ni=1.25,ri=65535,ii=-65536,ai=2**-24,oi=Symbol(`SKIP_GENERATION`),si={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[oi]:!1};function ci(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function li(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function ui(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function di(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function fi(e,t){return t[e+15]===ri}function pi(e,t){return t[e+6]}function mi(e,t){return t[e+14]}function hi(e){return e+8}function gi(e,t){return e+t[e+6]*8}function _i(e,t){return t[e+7]}function vi(e){return e}function yi(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var bi=8,xi=8,Si=new Int32Array(bi),Ci=new Float32Array(48),wi=new Float32Array(48),Ti=new Float32Array(6),Ei=new Float32Array(6),Di=new Int32Array(xi),Oi=new Float32Array(48);function ki(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function Ai(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function ji(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=li(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=li(e),o!==-1&&(s=Mi(n,r,i,o));else if(a===2){let a=di(e),c=ni*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/bi;if(i<xi){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[Di[a-1]+2*e]>i;)Di[a]=Di[a-1],a--;Di[a]=r}for(let e=0;e<3;e++)Ti[e]=1/0,Ti[e+3]=-1/0,Ei[e]=1/0,Ei[e+3]=-1/0;for(let e=i-1;e>=0;e--)ui(Di[e],n,Ei),Oi.set(Ei,e*6);for(let t=0;t<i-1;t++){ui(Di[t],n,Ti);let r=n[Di[t+1]+2*e];if(n[Di[t]+2*e]===r)continue;let l=t+1,u=i-l,d=di(Ti)/a,f=Ai(Oi,l*6)/a,p=1+ni*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<bi;e++){Si[e]=0;for(let t=0;t<3;t++)Ci[e*6+t]=1/0,Ci[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=bi&&(i=7),Si[i]++,ki(t,n,Ci,i*6)}for(let e=0;e<6;e++)wi[42+e]=Ci[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)wi[t+e]=Math.min(Ci[t+e],wi[n+e]),wi[t+e+3]=Math.max(Ci[t+e+3],wi[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=Si[n];if(d!==0)for(let e=0;e<3;e++)t===0?(Ti[e]=Ci[u+e],Ti[e+3]=Ci[u+e+3]):(Ti[e]=Math.min(Ti[e],Ci[u+e]),Ti[e+3]=Math.max(Ti[e+3],Ci[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=di(Ti)/a);let m=i-t;m!==0&&(p=Ai(wi,u+6)/a);let h=1+ni*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function Mi(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function Ni(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var Pi=2**32,Fi=new Float32Array(6),Ii=new Float32Array(6);function Li(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return yi(t,n,r,Fi,Ii),C(n,r,0),h.slice(0,y*32);function x(e){d&&d((e-a.offset)/a.count)}function S(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=ri,x(t+n)}function C(e,n,r){let i=y++,a=i*8;g.set(Fi,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){S(a,e,n);return}let f=ji(Fi,Ii,t,e,n,u),h=f.axis===-1?-1:Ni(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){S(a,e,n);return}f.axis=Math.max(0,li(Fi)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;yi(t,e,v,Fi,Ii),C(e,v,r+1);let x=y-i;if(x>Pi)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=x;let w=n-v;yi(t,h,w,Fi,Ii),C(h,w,r+1)}}function Ri(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>Li(e,o,n.offset,n.count,t,a))}var zi=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},Z=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Bi,Vi,Hi=[],Ui=new zi(()=>new Mt);function Wi(e,t,n,r,i,a){Bi=Ui.getPrimitive(),Vi=Ui.getPrimitive(),Hi.push(Bi,Vi),Z.setBuffer(e._roots[t]);let o=Gi(0,e.geometry,n,r,i,a);Z.clearBuffer(),Ui.releasePrimitive(Bi),Ui.releasePrimitive(Vi),Hi.pop(),Hi.pop();let s=Hi.length;return s>0&&(Vi=Hi[s-1],Bi=Hi[s-2]),o}function Gi(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=Z,u=e*2;if(fi(u,c)){let t=pi(e,l),n=mi(u,c);return ci(vi(e),s,Bi),r(t,n,!1,o,a+e/8,Bi)}{let u=hi(e),d=gi(e,l),f=u,p=d,m,h,g,_;if(i&&(g=Bi,_=Vi,ci(vi(f),s,g),ci(vi(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=Bi,ci(vi(f),s,g));let v=fi(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&Gi(f,t,n,r,i,a,o+1);if(b)return!0;_=Vi,ci(vi(p),s,_);let x=fi(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&Gi(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=Z,r=e*2;for(;!fi(r,t);)e=hi(e),r=e*2;return pi(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=Z,r=e*2;for(;!fi(r,t);)e=gi(e,n),r=e*2;return pi(e,n)+mi(r,t)}}}var Ki=new Z.constructor,qi=new Z.constructor,Ji=new zi(()=>new Mt),Yi=new Mt,Xi=new Mt,Zi=new Mt,Qi=new Mt,$i=!1;function ea(e,t,n,r){if($i)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);$i=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new W().copy(n).invert();for(let e=0,t=i.length;e<t;e++){Ki.setBuffer(i[e]),c=0;let t=Ji.getPrimitive();ci(vi(0),Ki.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(qi.setBuffer(a[e]),o=ta(0,0,n,l,r,s,c,0,0,t),qi.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(Ji.releasePrimitive(t),Ki.clearBuffer(),s+=i[e].byteLength/32,o)break}return $i=!1,o}function ta(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=qi,f=Ki):(d=Ki,f=qi);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=fi(y,h),S=fi(b,v),C=!1;if(S&&x)C=u?i(pi(t,_),mi(t*2,v),pi(e,m),mi(e*2,h),c,o+t/8,s,a+e/8):i(pi(e,m),mi(e*2,h),pi(t,_),mi(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=Ji.getPrimitive();ci(vi(t),g,l),l.applyMatrix4(n);let d=hi(e),f=gi(e,m);ci(vi(d),p,Yi),ci(vi(f),p,Xi);let h=l.intersectsBox(Yi),_=l.intersectsBox(Xi);C=h&&ta(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&ta(t,f,r,n,i,o,a,c,s+1,l,!u),Ji.releasePrimitive(l)}else{let d=hi(t),f=gi(t,_);ci(vi(d),g,Zi),ci(vi(f),g,Qi);let h=l.intersectsBox(Zi),v=l.intersectsBox(Qi);if(h&&v)C=ta(e,d,n,r,i,a,o,s,c+1,l,u)||ta(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=ta(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=Ji.getPrimitive();t.copy(Zi).applyMatrix4(n);let l=hi(e),f=gi(e,m);ci(vi(l),p,Yi),ci(vi(f),p,Xi);let h=t.intersectsBox(Yi),g=t.intersectsBox(Xi);C=h&&ta(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&ta(d,f,r,n,i,o,a,c,s+1,t,!u),Ji.releasePrimitive(t)}}else if(v){if(x)C=ta(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=Ji.getPrimitive();t.copy(Qi).applyMatrix4(n);let l=hi(e),d=gi(e,m);ci(vi(l),p,Yi),ci(vi(d),p,Xi);let h=t.intersectsBox(Yi),g=t.intersectsBox(Xi);C=h&&ta(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&ta(f,d,r,n,i,o,a,c,s+1,t,!u),Ji.releasePrimitive(t)}}}return C}var na=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!fi(r,n);)e=hi(e),r=e*2;return pi(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!fi(r,n);)e=gi(e,t),r=e*2;return pi(e,t)+mi(r,n)};let i=(e,r,a)=>{let o=fi(r*2,n);if(!e(a,o,r)&&!o){let n=hi(r),o=gi(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=_i(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},ra=`0.10.0`,ia=new Mt,aa=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=ra);var oa=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...si,...e},Ri(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,aa,0);let[e,t,r,u,d,f]=aa;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,aa,0);let[e,t,a,o,s,c]=aa,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*ai,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*ai,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*ai}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;t=new Uint32Array(new e(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;fi(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){na.setBVH(this,t),na.traverse(e),na.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(fi(n,i)){let e=pi(t,r),o=mi(n,i);this.writePrimitiveRangeBounds(e,o,aa,0),a.set(aa,t)}else{let e=hi(t),n=gi(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{ci(0,new Float32Array(t),ia),e.union(ia)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=Wi(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return ea(this,e,t,r)}};function sa(){return typeof SharedArrayBuffer<`u`}function ca(e){return e.index?e.index.count:e.attributes.position.count}function la(e){return ca(e)/3}function ua(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function da(e,t){if(!e.index){let n=e.attributes.position.count,r=ua(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new at(r,1));for(let e=0;e<n;e++)r[e]=e}}function fa(e,t,n){let r=ca(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function pa(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function ma(e,t,n){let r=fa(e,t,n),i=pa(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=ca(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function ha(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var ga=class extends oa{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!sa())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...si,...t},t[oi]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=ha(ma(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else da(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Mt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:ma(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},_a=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};_a.prototype.setFromBox=(function(){let e=new K;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var va=(function(){let e=new K,t=new K,n=new K;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),ya=(function(){let e=new gt,t=new K,n=new K;return function(r,i,a,o){va(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),ba=(function(){let e=new K,t=new K,n=new Qe,r=new U;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),xa=[`x`,`y`,`z`],Sa=1e-15,Ca=Sa*Sa;function wa(e){return Math.abs(e)<Sa}var Ta=class extends mt{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new K),this.satBounds=[,,,,].fill().map(()=>new _a),this.points=[this.a,this.b,this.c],this.plane=new Qe,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new U,this.needsUpdate=!0}intersectsSphere(e){return ba(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<Sa?h<Sa||g<Sa?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<Sa?g<Sa?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<Sa&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};Ta.prototype.closestPointToSegment=(function(){let e=new K,t=new K,n=new U;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),ya(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),Ta.prototype.intersectsTriangle=(function(){let e=new Ta,t=new _a,n=new _a,r=new K,i=new K,a=new K,o=new K,s=new U,c=new U,l=new K,u=new gt,d=new gt;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return wa(o)?wa(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):wa(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return wa(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<Ca&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(wa(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:wa(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<Ca&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);wa(g)&&(g=0),wa(_)&&(_=0),wa(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);wa(S)&&(S=0),wa(C)&&(C=0),wa(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let j=xa[O],M=this.a[j],N=this.b[j],ee=this.c[j],te=t.a[j],ne=t.b[j],P=t.c[j];if(m(this,M,N,ee,b,x,g,_,y,u,s)||m(t,te,ne,P,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),Ta.prototype.distanceToPoint=(function(){let e=new K;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),Ta.prototype.distanceToTriangle=(function(){let e=new K,t=new K,n=[`a`,`b`,`c`],r=new U,i=new U;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),ya(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var Ea=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new K,this.max=new K,this.matrix=new W,this.invMatrix=new W,this.points=Array(8).fill().map(()=>new K),this.satAxes=[,,,].fill().map(()=>new K),this.satBounds=[,,,].fill().map(()=>new _a),this.alignedSatBounds=[,,,].fill().map(()=>new _a),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Ea.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),Ea.prototype.intersectsBox=(function(){let e=new _a;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),Ea.prototype.intersectsTriangle=(function(){let e=new Ta,t=[,,,],n=new _a,r=new _a,i=new K;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),Ea.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),Ea.prototype.distanceToPoint=(function(){let e=new K;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),Ea.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new U),n=Array(12).fill().map(()=>new U),r=new K,i=new K;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];ya(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();var Da=new class extends zi{constructor(){super(()=>new Ta)}},Oa=new K,ka=new K;function Aa(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(Oa.copy(t).clamp(e.min,e.max),Oa.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,Oa);let r=t.distanceToSquared(Oa);return r<s&&(ka.copy(Oa),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(ka):n.point=ka.clone(),n.distance=l,n.faceIndex=c,n}var ja=!0,Ma=new K,Na=new K,Pa=new K,Fa=new gt,Ia=new gt,La=new gt,Ra=new K,za=new K,Ba=new K,Va=new K;function Ha(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function Ua(e,t,n,r,i,a,o,s,c,l,u){Ma.fromBufferAttribute(t,a),Na.fromBufferAttribute(t,o),Pa.fromBufferAttribute(t,s);let d=Ha(e,Ma,Na,Pa,Va,c,l,u);if(d){if(r){Fa.fromBufferAttribute(r,a),Ia.fromBufferAttribute(r,o),La.fromBufferAttribute(r,s),d.uv=new gt;let e=mt.getInterpolation(Va,Ma,Na,Pa,Fa,Ia,La,d.uv);ja||(d.uv=e)}if(i){Fa.fromBufferAttribute(i,a),Ia.fromBufferAttribute(i,o),La.fromBufferAttribute(i,s),d.uv1=new gt;let e=mt.getInterpolation(Va,Ma,Na,Pa,Fa,Ia,La,d.uv1);ja||(d.uv1=e)}if(n){Ra.fromBufferAttribute(n,a),za.fromBufferAttribute(n,o),Ba.fromBufferAttribute(n,s),d.normal=new K;let t=mt.getInterpolation(Va,Ma,Na,Pa,Ra,za,Ba,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),ja||(d.normal=t)}let t={a,b:o,c:s,normal:new K,materialIndex:0};if(mt.getNormal(Ma,Na,Pa,t.normal),d.face=t,d.faceIndex=a,ja){let e=new K;mt.getBarycoord(Va,Ma,Na,Pa,e),d.barycoord=e}}return d}function Wa(e){return e&&e.isMaterial?e.side:e}function Ga(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=Wa(t[v]),s=Ua(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=Wa(t),s=Ua(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function Ka(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function qa(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)Ga(c,t,n,e,a,o,s)}function Ja(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=Ga(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function Ya(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,Ka(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Xa(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(fi(l,s)){let t=pi(e,o),n=mi(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=hi(e),i=gi(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function Za(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function Qa(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)Ga(c,t,n,l?l[e]:e,a,o,s)}function $a(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=Ga(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function eo(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),Ka(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function to(e,t,n,r,i,a,o){Z.setBuffer(e._roots[t]),Za(0,Z.float32Array,r,a,o)&&no(0,e,n,r,i,a,o),Z.clearBuffer()}function no(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=Z,u=e*2;if(fi(u,c))qa(t,n,r,pi(e,l),mi(u,c),i,a,o);else{let c=hi(e);Za(c,s,r,a,o)&&no(c,t,n,r,i,a,o);let u=gi(e,l);Za(u,s,r,a,o)&&no(u,t,n,r,i,a,o)}}var ro=[`x`,`y`,`z`];function io(e,t,n,r,i,a){Z.setBuffer(e._roots[t]);let o=null;return Za(0,Z.float32Array,r,i,a)&&(o=ao(0,e,n,r,i,a)),Z.clearBuffer(),o}function ao(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=Z,l=e*2;if(fi(l,s))return Ja(t,n,r,pi(e,c),mi(l,s),i,a);{let s=_i(e,c),l=ro[s],u=r.direction[l]>=0,d,f;u?(d=hi(e),f=gi(e,c)):(d=gi(e,c),f=hi(e));let p=Za(d,o,r,i,a)?ao(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Za(f,o,r,i,a)?ao(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var oo=new Mt,so=new Ta,co=new Ta,lo=new W,uo=new Ea,fo=new Ea;function po(e,t,n,r){Z.setBuffer(e._roots[t]);let i=mo(0,e,n,r);return Z.clearBuffer(),i}function mo(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=Z,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),uo.set(n.boundingBox.min,n.boundingBox.max,r),i=uo),fi(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=pi(e,s),m=mi(c,o);if(lo.copy(r).invert(),n.boundsTree)return ci(vi(e),a,fo),fo.matrix.copy(lo),fo.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>fo.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(Ka(co,t,l,u),co.needsUpdate=!0,e.intersectsTriangle(co))return!0;return!1}});{let e=la(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){Ka(so,t,l,u),so.a.applyMatrix4(lo),so.b.applyMatrix4(lo),so.c.applyMatrix4(lo),so.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(Ka(co,t,d,f),co.needsUpdate=!0,so.intersectsTriangle(co))return!0}}}else{let o=hi(e),c=gi(e,s);return ci(vi(o),a,oo),!!(i.intersectsBox(oo)&&mo(o,t,n,r,i)||(ci(vi(c),a,oo),i.intersectsBox(oo)&&mo(c,t,n,r,i)))}}var ho=new W,go=new Ea,_o=new Ea,vo=new K,yo=new K,bo=new K,xo=new K;function So(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),go.set(t.boundingBox.min,t.boundingBox.max,n),go.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=Da.getPrimitive(),p=Da.getPrimitive(),m=vo,h=yo,g=null,_=null;i&&(g=bo,_=xo);let v=1/0,y=null,b=null;return ho.copy(n).invert(),_o.matrix.copy(ho),e.shapecast({boundsTraverseOrder:e=>go.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(_o.min.copy(e.min),_o.max.copy(e.max),_o.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>_o.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){Ka(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){Ka(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=la(t);for(let t=0,o=i;t<o;t++){Ka(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){Ka(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),Da.releasePrimitive(f),Da.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(ho),h.applyMatrix4(ho),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Co(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(fi(u,s)){let t=pi(n,o),a=mi(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=hi(n),r=gi(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function wo(e,t,n,r,i,a,o){Z.setBuffer(e._roots[t]),Za(0,Z.float32Array,r,a,o)&&To(0,e,n,r,i,a,o),Z.clearBuffer()}function To(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=Z,u=e*2;if(fi(u,c))Qa(t,n,r,pi(e,l),mi(u,c),i,a,o);else{let c=hi(e);Za(c,s,r,a,o)&&To(c,t,n,r,i,a,o);let u=gi(e,l);Za(u,s,r,a,o)&&To(u,t,n,r,i,a,o)}}var Eo=[`x`,`y`,`z`];function Do(e,t,n,r,i,a){Z.setBuffer(e._roots[t]);let o=null;return Za(0,Z.float32Array,r,i,a)&&(o=Oo(0,e,n,r,i,a)),Z.clearBuffer(),o}function Oo(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=Z,l=e*2;if(fi(l,s))return $a(t,n,r,pi(e,c),mi(l,s),i,a);{let s=_i(e,c),l=Eo[s],u=r.direction[l]>=0,d,f;u?(d=hi(e),f=gi(e,c)):(d=gi(e,c),f=hi(e));let p=Za(d,o,r,i,a)?Oo(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Za(f,o,r,i,a)?Oo(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var ko=new Mt,Ao=new Ta,jo=new Ta,Mo=new W,No=new Ea,Po=new Ea;function Fo(e,t,n,r){Z.setBuffer(e._roots[t]);let i=Io(0,e,n,r);return Z.clearBuffer(),i}function Io(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=Z,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),No.set(n.boundingBox.min,n.boundingBox.max,r),i=No),fi(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=pi(e,s),m=mi(c,o);if(Mo.copy(r).invert(),n.boundsTree)return ci(vi(e),a,Po),Po.matrix.copy(Mo),Po.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Po.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(Ka(jo,3*t.resolveTriangleIndex(n),l,u),jo.needsUpdate=!0,e.intersectsTriangle(jo))return!0;return!1}});{let e=la(n);for(let n=p,r=m+p;n<r;n++){Ka(Ao,3*t.resolveTriangleIndex(n),l,u),Ao.a.applyMatrix4(Mo),Ao.b.applyMatrix4(Mo),Ao.c.applyMatrix4(Mo),Ao.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(Ka(jo,t,d,f),jo.needsUpdate=!0,Ao.intersectsTriangle(jo))return!0}}}else{let o=hi(e),c=gi(e,s);return ci(vi(o),a,ko),!!(i.intersectsBox(ko)&&Io(o,t,n,r,i)||(ci(vi(c),a,ko),i.intersectsBox(ko)&&Io(c,t,n,r,i)))}}var Lo=new W,Ro=new Ea,zo=new Ea,Bo=new K,Vo=new K,Ho=new K,Uo=new K;function Wo(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Ro.set(t.boundingBox.min,t.boundingBox.max,n),Ro.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=Da.getPrimitive(),p=Da.getPrimitive(),m=Bo,h=Vo,g=null,_=null;i&&(g=Ho,_=Uo);let v=1/0,y=null,b=null;return Lo.copy(n).invert(),zo.matrix.copy(Lo),e.shapecast({boundsTraverseOrder:e=>Ro.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(zo.min.copy(e.min),zo.max.copy(e.max),zo.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>zo.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);Ka(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);Ka(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=la(t);for(let t=0,s=o;t<s;t++){Ka(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);Ka(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),Da.releasePrimitive(f),Da.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(Lo),h.applyMatrix4(Lo),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Go(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var Ko=new Ea,qo=new rt,Jo=new K,Yo=new W,Xo=new K,Zo=[`getX`,`getY`,`getZ`],Qo=class e extends ga{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[oi]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new at(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;fi(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[Zo[e]](c),i=a[Zo[e]](l),o=a[Zo[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*ai}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;Yo.copy(e.matrixWorld).invert(),qo.copy(t.ray).applyMatrix4(Yo),Xo.setFromMatrixScale(e.matrixWorld),Jo.copy(qo.direction).multiply(Xo);let i=Jo.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(qo,r,a,o);i=Go(i,e,t),i&&n.push(i)}else{let i=this.raycast(qo,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=Go(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?Co:Xa)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?wo:to;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?Do:io;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?Fo:po;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=Da.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?eo:Ya});return Da.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=Da.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=Da.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);Ka(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(Ka(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return Ko.set(e.min,e.max,t),Ko.needsUpdate=!0,this.shapecast({intersectsBounds:e=>Ko.intersectsBox(e),intersectsTriangle:e=>Ko.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?Wo:So)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return Aa(this,e,t,n,r)}};function $o(e){switch(e){case 1:return`R`;case 2:return`RG`;case 3:return`RGBA`;case 4:return`RGBA`}throw Error()}function es(e){switch(e){case 1:return Pe;case 2:return nt;case 3:return Y;case 4:return Y}}function ts(e){switch(e){case 1:return ft;case 2:return tt;case 3:return Be;case 4:return Be}}var ns=class extends At{constructor(){super(),this.minFilter=H,this.magFilter=H,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,n=e.itemSize,r=e.count;if(t!==null){if(n*r%t!==0)throw Error(`VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.`);e.itemSize=t,e.count=r*n/t}let i=e.itemSize,a=e.count,o=e.normalized,s=e.array.constructor,c=s.BYTES_PER_ELEMENT,l=this._forcedType,u=i;if(l===null)switch(s){case Float32Array:l=Gt;break;case Uint8Array:case Uint16Array:case Uint32Array:l=Tt;break;case Int8Array:case Int16Array:case Int32Array:l=Ht}let d,f,p,m,h=$o(i);switch(l){case Gt:p=1,f=es(i),o&&c===1?(m=s,h+=`8`,s===Uint8Array?d=jt:(d=Pt,h+=`_SNORM`)):(m=Float32Array,h+=`32F`,d=Gt);break;case Ht:h+=c*8+`I`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=ts(i),c===1?(m=Int8Array,d=Pt):c===2?(m=Int16Array,d=Ft):(m=Int32Array,d=Ht);break;case Tt:h+=c*8+`UI`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=ts(i),c===1?(m=Uint8Array,d=jt):c===2?(m=Uint16Array,d=vt):(m=Uint32Array,d=Tt)}u===3&&(f===1023||f===1033)&&(u=4);let g=Math.ceil(Math.sqrt(a))||1,_=u*g*g,v=new m(_),y=e.normalized;e.normalized=!1;for(let t=0;t<a;t++){let n=u*t;v[n]=e.getX(t)/p,i>=2&&(v[n+1]=e.getY(t)/p),i>=3&&(v[n+2]=e.getZ(t)/p,u===4&&(v[n+3]=1)),i>=4&&(v[n+3]=e.getW(t)/p)}e.normalized=y,this.internalFormat=h,this.format=f,this.type=d,this.image.width=g,this.image.height=g,this.image.data=v,this.needsUpdate=!0,this.dispose(),e.itemSize=n,e.count=r}},rs=class extends ns{constructor(){super(),this._forcedType=Tt}},is=class extends ns{constructor(){super(),this._forcedType=Gt}},as=class{constructor(){this.index=new rs,this.position=new is,this.bvhBounds=new At,this.bvhContents=new At,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(ss(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let n=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length){if(t.index)this._cachedIndexAttr=t.index.clone();else{let e=ua(ca(t));this._cachedIndexAttr=new at(e,1,!1)}}os(t,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:n,bvhContents:r}=this;e&&e.dispose(),t&&t.dispose(),n&&n.dispose(),r&&r.dispose()}};function os(e,t,n){let r=n.array,i=e.index?e.index.array:null;for(let e=0,n=t.length;e<n;e++){let n=3*e,a=3*t[e];for(let e=0;e<3;e++)r[n+e]=i?i[a+e]:a+e}}function ss(e,t,n){let r=e._roots;if(r.length!==1)throw Error(`MeshBVHUniformStruct: Multi-root BVHs not supported.`);let i=r[0],a=new Uint16Array(i),o=new Uint32Array(i),s=new Float32Array(i),c=i.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),u=new Float32Array(4*l*l),d=Math.ceil(Math.sqrt(c)),f=new Uint32Array(2*d*d);for(let e=0;e<c;e++){let t=e*32/4,n=t*2,r=vi(t);for(let t=0;t<3;t++)u[8*e+0+t]=s[r+0+t],u[8*e+4+t]=s[r+3+t];if(fi(n,a)){let r=mi(n,a),i=pi(t,o),s=ii|r;f[e*2+0]=s,f[e*2+1]=i}else{let n=o[t+6],r=_i(t,o);f[e*2+0]=r,f[e*2+1]=n}}t.image.data=u,t.image.width=l,t.image.height=l,t.format=Y,t.type=Gt,t.internalFormat=`RGBA32F`,t.minFilter=H,t.magFilter=H,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),n.image.data=f,n.image.width=d,n.image.height=d,n.format=tt,n.type=Tt,n.internalFormat=`RG32UI`,n.minFilter=H,n.magFilter=H,n.generateMipmaps=!1,n.needsUpdate=!0,n.dispose()}var cs=`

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
`,ls=`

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
`,us=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;function ds(e,t,n=0){if(e.isInterleavedBufferAttribute){let r=e.itemSize;for(let i=0,a=e.count;i<a;i++){let a=i+n;t.setX(a,e.getX(i)),r>=2&&t.setY(a,e.getY(i)),r>=3&&t.setZ(a,e.getZ(i)),r>=4&&t.setW(a,e.getW(i))}}else{let r=t.array,i=r.constructor,a=r.BYTES_PER_ELEMENT*e.itemSize*n;new i(r.buffer,a,e.array.length).set(e.array)}}function fs(e,t=null){let n=e.array.constructor,r=e.normalized,i=e.itemSize,a=t===null?e.count:t;return new at(new n(i*a),i,r)}function ps(e,t){if(!e&&!t)return!0;if(!!e!=!!t)return!1;let n=e.count===t.count,r=e.normalized===t.normalized,i=e.array.constructor===t.array.constructor,a=e.itemSize===t.itemSize;return!(!n||!r||!i||!a)}function ms(e){let t=e[0].index!==null,n=new Set(Object.keys(e[0].attributes));if(!e[0].getAttribute(`position`))throw Error(`StaticGeometryGenerator: position attribute is required.`);for(let r=0;r<e.length;++r){let i=e[r],a=0;if(t!==(i.index!==null))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`);for(let e in i.attributes){if(!n.has(e))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`);a++}if(a!==n.size)throw Error(`StaticGeometryGenerator: All geometries must have the same number of attributes.`)}}function hs(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getIndex().count;return t}function gs(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getAttribute(`position`).count;return t}function _s(e,t,n){e.index&&e.index.count!==t&&e.setIndex(null);let r=e.attributes;for(let t in r)r[t].count!==n&&e.deleteAttribute(t)}function vs(e,t={},n=new Ot){let{useGroups:r=!1,forceUpdate:i=!1,skipAssigningAttributes:a=[],overwriteIndex:o=!0}=t;ms(e);let s=e[0].index!==null,c=s?hs(e):-1,l=gs(e);if(_s(n,c,l),r){let t=0;for(let r=0,i=e.length;r<i;r++){let i=e[r],a;a=s?i.getIndex().count:i.getAttribute(`position`).count,n.addGroup(t,a,r),t+=a}}if(s){let t=!1;if(n.index||(n.setIndex(new at(new Uint32Array(c),1,!1)),t=!0),t||o){let r=0,o=0,s=n.getIndex();for(let n=0,c=e.length;n<c;n++){let c=e[n],l=c.getIndex();if(i||t||!a[n])for(let e=0;e<l.count;++e)s.setX(r+e,l.getX(e)+o);r+=l.count,o+=c.getAttribute(`position`).count}}}let u=Object.keys(e[0].attributes);for(let t=0,r=u.length;t<r;t++){let r=!1,o=u[t];if(!n.getAttribute(o)){let t=e[0].getAttribute(o);n.setAttribute(o,fs(t,l)),r=!0}let s=0,c=n.getAttribute(o);for(let t=0,n=e.length;t<n;t++){let n=e[t],l=!i&&!r&&a[t],u=n.getAttribute(o);if(!l){if(o===`color`&&c.itemSize!==u.itemSize)for(let e=s,t=u.count;e<t;e++)u.setXYZW(e,c.getX(e),c.getY(e),c.getZ(e),1);else ds(u,c,s)}s+=u.count}}}function ys(e,t,n){let r=e.index,i=e.attributes.position.count,a=r?r.count:i,o=e.groups;o.length===0&&(o=[{count:a,start:0,materialIndex:0}]);let s=e.getAttribute(`materialIndex`);if(!s||s.count!==i){let t;t=n.length<=255?new Uint8Array(i):new Uint16Array(i),s=new at(t,1,!1),e.deleteAttribute(`materialIndex`),e.setAttribute(`materialIndex`,s)}let c=s.array;for(let e=0;e<o.length;e++){let i=o[e],s=i.start,l=i.count,u=Math.min(l,a-s),d=Array.isArray(t)?t[i.materialIndex]:t,f=n.indexOf(d);for(let e=0;e<u;e++){let t=s+e;r&&(t=r.getX(t)),c[t]=f}}}function bs(e,t){if(!e.index){let t=e.attributes.position.count,n=Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(n)}if(!e.attributes.normal&&t&&t.includes(`normal`)&&e.computeVertexNormals(),!e.attributes.uv&&t&&t.includes(`uv`)){let t=e.attributes.position.count;e.setAttribute(`uv`,new at(new Float32Array(t*2),2,!1))}if(!e.attributes.uv2&&t&&t.includes(`uv2`)){let t=e.attributes.position.count;e.setAttribute(`uv2`,new at(new Float32Array(t*2),2,!1))}if(!e.attributes.tangent&&t&&t.includes(`tangent`)){if(e.attributes.uv&&e.attributes.normal)e.computeTangents();else{let t=e.attributes.position.count;e.setAttribute(`tangent`,new at(new Float32Array(t*4),4,!1))}}if(!e.attributes.color&&t&&t.includes(`color`)){let t=e.attributes.position.count,n=new Float32Array(t*4);n.fill(1),e.setAttribute(`color`,new at(n,4))}}function xs(e){let t=0;if(e.byteLength!==0){let n=new Uint8Array(e);for(let r=0;r<e.byteLength;r++){let e=n[r];t=(t<<5)-t+e,t|=0}}return t}function Ss(e){let t=e.uuid,n=Object.values(e.attributes);e.index&&(n.push(e.index),t+=`index|${e.index.version}`);let r=Object.keys(n).sort();for(let e of r){let r=n[e];t+=`${e}_${r.version}|`}return t}function Cs(e){let t=e.skeleton;return t?(t.boneTexture||t.computeBoneTexture(),`${xs(t.boneTexture.image.data.buffer)}_${t.boneTexture.uuid}`):null}var ws=class{constructor(e=null){this.matrixWorld=new W,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=Ss(t),this.primitiveCount=n,this.skeletonHash=Cs(e)}didChange(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===Ss(t)&&this.skeletonHash===Cs(e)&&this.primitiveCount===n)}},Ts=new K,Es=new K,Ds=new K,Os=new Vt,ks=new K,As=new K,js=new Vt,Ms=new Vt,Ns=new W,Ps=new W;function Fs(e,t,n){let r=e.skeleton,i=e.geometry,a=r.bones,o=r.boneInverses;js.fromBufferAttribute(i.attributes.skinIndex,t),Ms.fromBufferAttribute(i.attributes.skinWeight,t),Ns.elements.fill(0);for(let e=0;e<4;e++){let t=Ms.getComponent(e);if(t!==0){let n=js.getComponent(e);Ps.multiplyMatrices(a[n].matrixWorld,o[n]),Ls(Ns,Ps,t)}}return Ns.multiply(e.bindMatrix).premultiply(e.bindMatrixInverse),n.transformDirection(Ns),n}function Is(e,t,n,r,i){ks.set(0,0,0);for(let a=0,o=e.length;a<o;a++){let o=t[a],s=e[a];o!==0&&(As.fromBufferAttribute(s,r),n?ks.addScaledVector(As,o):ks.addScaledVector(As.sub(i),o))}i.add(ks)}function Ls(e,t,n){let r=e.elements,i=t.elements;for(let e=0,t=i.length;e<t;e++)r[e]+=i[e]*n}function Rs(e){let{index:t,attributes:n}=e;if(t)for(let e=0,n=t.count;e<n;e+=3){let n=t.getX(e),r=t.getX(e+2);t.setX(e,r),t.setX(e+2,n)}else for(let e in n){let t=n[e],r=t.itemSize;for(let e=0,n=t.count;e<n;e+=3)for(let n=0;n<r;n++){let r=t.getComponent(e,n),i=t.getComponent(e+2,n);t.setComponent(e,n,i),t.setComponent(e+2,n,r)}}return e}function zs(e,t={},n=new Ot){t={applyWorldTransforms:!0,attributes:[],...t};let r=e.geometry,i=t.applyWorldTransforms,a=t.attributes.includes(`normal`),o=t.attributes.includes(`tangent`),s=r.attributes,c=n.attributes;for(let e in n.attributes)t.attributes.includes(e)&&e in r.attributes||n.deleteAttribute(e);!n.index&&r.index&&(n.index=r.index.clone()),c.position||n.setAttribute(`position`,fs(s.position)),a&&!c.normal&&s.normal&&n.setAttribute(`normal`,fs(s.normal)),o&&!c.tangent&&s.tangent&&n.setAttribute(`tangent`,fs(s.tangent)),ps(r.index,n.index),ps(s.position,c.position),a&&ps(s.normal,c.normal),o&&ps(s.tangent,c.tangent);let l=s.position,u=a?s.normal:null,d=o?s.tangent:null,f=r.morphAttributes.position,p=r.morphAttributes.normal,m=r.morphAttributes.tangent,h=r.morphTargetsRelative,g=e.morphTargetInfluences,_=new Ke;_.getNormalMatrix(e.matrixWorld),r.index&&n.index.array.set(r.index.array);for(let t=0,n=s.position.count;t<n;t++)Ts.fromBufferAttribute(l,t),u&&Es.fromBufferAttribute(u,t),d&&(Os.fromBufferAttribute(d,t),Ds.fromBufferAttribute(d,t)),g&&(f&&Is(f,g,h,t,Ts),p&&Is(p,g,h,t,Es),m&&Is(m,g,h,t,Ds)),e.isSkinnedMesh&&(e.applyBoneTransform(t,Ts),u&&Fs(e,t,Es),d&&Fs(e,t,Ds)),i&&Ts.applyMatrix4(e.matrixWorld),c.position.setXYZ(t,Ts.x,Ts.y,Ts.z),u&&(i&&Es.applyNormalMatrix(_),c.normal.setXYZ(t,Es.x,Es.y,Es.z)),d&&(i&&Ds.transformDirection(e.matrixWorld),c.tangent.setXYZW(t,Ds.x,Ds.y,Ds.z,Os.w));for(let e in t.attributes){let r=t.attributes[e];r!==`position`&&r!==`tangent`&&r!==`normal`&&r in s&&(c[r]||n.setAttribute(r,fs(s[r])),ps(s[r],c[r]),ds(s[r],c[r]))}return e.matrixWorld.determinant()<0&&Rs(n),n}var Bs=class extends Ot{constructor(){super(),this.version=0,this.hash=null,this._diff=new ws}isCompatible(e,t){let n=e.geometry;for(let e=0;e<t.length;e++){let r=t[e],i=n.attributes[r],a=this.attributes[r];if(i&&!ps(i,a))return!1}return!0}updateFrom(e,t){let n=this._diff;return n.didChange(e)?(zs(e,t,this),n.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};function Vs(e,t){for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(e=>{e.isMesh&&t(e)})}function Hs(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];Array.isArray(r.material)?t.push(...r.material):t.push(r.material)}return t}function Us(e,t,n){if(e.length===0){t.setIndex(null);let e=t.attributes;for(let n in e)t.deleteAttribute(n);for(let e in n.attributes)t.setAttribute(n.attributes[e],new at(new Float32Array,4,!1))}else vs(e,n,t);for(let e in t.attributes)t.attributes[e].needsUpdate=!0}var Ws=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=[`position`,`normal`,`color`,`tangent`,`uv`,`uv2`],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new He,t=new Ot;t.setAttribute(`position`,new at(new Float32Array(9),3)),this._dummyMesh=new G(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return Vs(this.objects,t=>{e.push(t)}),e.sort((e,t)=>e.uuid>t.uuid?1:e.uuid<t.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),n=new Set(e.keys()),r={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.uuid;n.delete(o);let s=e.get(o);s&&s.isCompatible(a,this.attributes)||(s&&s.dispose(),s=new Bs,e.set(o,s)),s.updateFrom(a,r)&&this.generateMissingAttributes&&bs(s,this.attributes)}n.forEach(t=>{e.delete(t)})}setObjects(e){this.objects=Array.isArray(e)?[...e]:[e]}generate(e=new Ot){let{useGroups:t,overwriteIndex:n,_intermediateGeometry:r,_geometryMergeSets:i}=this,a=this._getMeshes(),o=[],s=[],c=i.get(e)||[];this._updateIntermediateGeometries();let l=!1;a.length!==c.length&&(l=!0);for(let e=0,t=a.length;e<t;e++){let t=a[e],n=r.get(t.uuid);s.push(n);let i=c[e];!i||i.uuid!==n.uuid?(o.push(!1),l=!0):i.version===n.version?o.push(!0):o.push(!1)}Us(s,e,{useGroups:t,forceUpdate:l,skipAssigningAttributes:o,overwriteIndex:n}),l&&e.dispose(),i.set(e,s.map(e=>({version:e.version,uuid:e.uuid})));let u=0;return l?u=2:o.includes(!1)&&(u=1),{changeType:u,materials:Hs(a),geometry:e}}};function Gs(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return Array.from(t)}function Ks(e){let t=[],n=new Set;for(let r=0,i=e.length;r<i;r++)e[r].traverse(e=>{e.visible&&(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight)&&(t.push(e),e.iesMap&&n.add(e.iesMap))});return{lights:t,iesTextures:Array.from(n).sort((e,t)=>e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0)}}var qs=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=[`position`,`normal`,`tangent`,`color`,`uv`,`uv2`],this.generateBVH=!0,this.bvh=null,this.geometry=new Ot,this.staticGeometryGenerator=new Ws(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw Error(`PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.`);if(this.bvh instanceof Promise)return this._pendingGenerate||=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:n,attributes:r}=this,i=t.objects;t.attributes=r,i.forEach(e=>{e.traverse(e=>{e.isSkinnedMesh&&e.skeleton&&e.skeleton.update()})});let a=t.generate(n),o=a.materials,s=a.changeType!==0||this._materialUuids===null||this._materialUuids.length!==o.length;if(!s){for(let e=0,t=o.length;e<t;e++)if(o[e].uuid!==this._materialUuids[e]){s=!0;break}}let c=Gs(o),{lights:l,iesTextures:u}=Ks(i);if(s&&(ys(n,o,o),this._materialUuids=o.map(e=>e.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw Error(`PathTracingSceneGenerator: BVH is already building asynchronously.`);if(a.changeType===2){let t={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this.bvh=this._buildAsync?this._bvhWorker.generate(n,t):new Qo(n,t)}else a.changeType===1&&this.bvh.refit()}return{bvhChanged:a.changeType!==0,bvh:this.bvh,needsMaterialIndexUpdate:s,lights:l,iesTextures:u,geometry:n,materials:o,textures:c,objects:i}}},Js=new $e(-1,1,1,-1,0,1),Ys=new class extends Ot{constructor(){super(),this.setAttribute(`position`,new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Bt([0,2,0,0,2,0],2))}},Xs=class{constructor(e){this._mesh=new G(Ys,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Js)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Zs=class extends bt{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:`recompilation`})}constructor(e){super(e);for(let e in this.uniforms)Object.defineProperty(this,e,{get(){return this.uniforms[e].value},set(t){this.uniforms[e].value=t}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}},Qs=class extends Zs{constructor(e){super({blending:0,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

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

				}`}),this.setValues(e)}};function $s(e=1){let t=`uint`;return e>1&&(t=`uvec`+e),`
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
	`}function ec(e=1){let t=`uint`,n=`float`,r=``,i=`.r`,a=`1u`;return e>1&&(t=`uvec`+e,n=`vec`+e,r=e+``,e===2?(i=`.rg`,a=`uvec2( 1u, 2u )`):e===3?(i=`.rgb`,a=`uvec3( 1u, 2u, 3u )`):(i=``,a=`uvec4( 1u, 2u, 3u, 4u )`)),`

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
	`}var tc=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${$s(1)}
	${$s(2)}
	${$s(3)}
	${$s(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,nc=`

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

`,rc=`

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

	${ec(1)}
	${ec(2)}
	${ec(3)}
	${ec(4)}

`,ic=class extends Zs{constructor(){super({blending:0,uniforms:{resolution:{value:new gt}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${tc}
				${nc}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},ac=class{generate(e,t=256){let n=new ct(t,t,{type:Gt,format:Y,minFilter:H,magFilter:H,generateMipmaps:!1}),r=e.getRenderTarget();e.setRenderTarget(n);let i=new Xs(new ic);return i.material.resolution.set(t,t),i.render(e),e.setRenderTarget(r),i.dispose(),n}},oc=class extends ze{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}},sc=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof oc?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function cc(e){let t=new Uint16Array(e.length);for(let n=0,r=e.length;n<r;++n)t[n]=wt.toHalfFloat(e[n]);return t}function lc(e,t,n=0,r=e.length){let i=n,a=n+r-1;for(;i<a;){let n=i+a>>1;e[n]<t?i=n+1:a=n}return i-n}function uc(e,t,n){return .2126*e+.7152*t+.0722*n}function dc(e,t=Ye){let n=e.clone();n.source=new q({...n.image});let{width:r,height:i,data:a}=n.image,o=a;if(n.type!==t){o=t===1016?new Uint16Array(a.length):new Float32Array(a.length);let e;e=a instanceof Int8Array||a instanceof Int16Array||a instanceof Int32Array?2**(8*a.BYTES_PER_ELEMENT-1)-1:2**(8*a.BYTES_PER_ELEMENT)-1;for(let r=0,i=a.length;r<i;r++){let i=a[r];n.type===1016&&(i=wt.fromHalfFloat(a[r])),n.type!==1015&&n.type!==1016&&(i/=e),t===1016&&(o[r]=wt.toHalfFloat(i))}n.image.data=o,n.type=t}if(n.flipY){let e=o;o=o.slice();for(let t=0;t<i;t++)for(let n=0;n<r;n++){let a=i-t-1,s=4*(t*r+n),c=4*(a*r+n);o[c+0]=e[s+0],o[c+1]=e[s+1],o[c+2]=e[s+2],o[c+3]=e[s+3]}n.flipY=!1,n.image.data=o}return n}var fc=class{constructor(){let e=new At(cc(new Float32Array([0,0,0,0])),1,1);e.type=Ye,e.format=Y,e.minFilter=J,e.magFilter=J,e.wrapS=Lt,e.wrapT=Lt,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new At(cc(new Float32Array([0,1])),1,2);t.type=Ye,t.format=Pe,t.minFilter=J,t.magFilter=J,t.generateMipmaps=!1,t.needsUpdate=!0;let n=new At(cc(new Float32Array([0,0,1,1])),2,2);n.type=Ye,n.format=Pe,n.minFilter=J,n.magFilter=J,n.generateMipmaps=!1,n.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=n,this.totalSum=0}getPixelWeight(e,t,n){return uc(e,t,n)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=dc(e);t.wrapS=Lt,t.wrapT=St;let{width:n,height:r,data:i}=t.image,a=new Float32Array(n*r),o=new Float32Array(n*r),s=new Float32Array(r),c=new Float32Array(r),l=0,u=0;for(let e=0;e<r;e++){let t=0;for(let s=0;s<n;s++){let c=e*n+s,u=wt.fromHalfFloat(i[4*c+0]),d=wt.fromHalfFloat(i[4*c+1]),f=wt.fromHalfFloat(i[4*c+2]),p=this.getPixelWeight(u,d,f,e,r);t+=p,l+=p,a[c]=p,o[c]=t}if(t!==0)for(let r=e*n,i=e*n+n;r<i;r++)a[r]/=t,o[r]/=t;u+=t,s[e]=t,c[e]=u}if(u!==0)for(let e=0,t=s.length;e<t;e++)s[e]/=u,c[e]/=u;let d=new Uint16Array(r),f=new Uint16Array(n*r);for(let e=0;e<r;e++){let t=lc(c,(e+1)/r);d[e]=wt.toHalfFloat((t+.5)/r)}for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*n+t,i=lc(o,(t+1)/n,e*n,n);f[r]=wt.toHalfFloat((i+.5)/n)}this.dispose();let{marginalWeights:p,conditionalWeights:m}=this;p.image={width:r,height:1,data:d},p.needsUpdate=!0,m.image={width:n,height:r,data:f},m.needsUpdate=!0,this.totalSum=l,this.map=t,this.cdfMarginal=c,this.cdfConditional=o}},pc=6,mc=11,hc=0,gc=1,_c=2,vc=3,yc=4,bc=new K,xc=new K,Sc=new W,Cc=new Ve,wc=new K,Tc=new K,Ec=new K(0,1,0),Dc=class{constructor(){let e=new At(new Float32Array(4),1,1);e.format=Y,e.type=Gt,e.wrapS=St,e.wrapT=St,e.generateMipmaps=!1,e.minFilter=H,e.magFilter=H,this.tex=e,this.count=0}updateFrom(e,t=[]){let n=this.tex,r=Math.max(e.length*pc,1),i=Math.ceil(Math.sqrt(r));n.image.width!==i&&(n.dispose(),n.image.data=new Float32Array(i*i*4),n.image.width=i,n.image.height=i);let a=n.image.data;for(let n=0,r=e.length;n<r;n++){let r=e[n],i=n*pc*4,o=0;for(let e=0;e<24;e++)a[i+e]=0;r.getWorldPosition(xc),a[i+o++]=xc.x,a[i+o++]=xc.y,a[i+o++]=xc.z;let s=hc;if(r.isRectAreaLight&&r.isCircular?s=gc:r.isSpotLight?s=_c:r.isDirectionalLight||r.isSunLight?s=vc:r.isPointLight&&(s=yc),a[i+o++]=s,a[i+o++]=r.color.r,a[i+o++]=r.color.g,a[i+o++]=r.color.b,a[i+o++]=r.intensity,r.getWorldQuaternion(Cc),r.isRectAreaLight)bc.set(r.width,0,0).applyQuaternion(Cc),a[i+o++]=bc.x,a[i+o++]=bc.y,a[i+o++]=bc.z,o++,xc.set(0,r.height,0).applyQuaternion(Cc),a[i+o++]=xc.x,a[i+o++]=xc.y,a[i+o++]=xc.z,a[i+o++]=bc.cross(xc).length()*(r.isCircular?Math.PI/4:1);else if(r.isSpotLight){let e=r.radius||0;wc.setFromMatrixPosition(r.matrixWorld),Tc.setFromMatrixPosition(r.target.matrixWorld),Sc.lookAt(wc,Tc,Ec),Cc.setFromRotationMatrix(Sc),bc.set(1,0,0).applyQuaternion(Cc),a[i+o++]=bc.x,a[i+o++]=bc.y,a[i+o++]=bc.z,o++,xc.set(0,1,0).applyQuaternion(Cc),a[i+o++]=xc.x,a[i+o++]=xc.y,a[i+o++]=xc.z,a[i+o++]=Math.PI*e*e,a[i+o++]=e,a[i+o++]=r.decay,a[i+o++]=r.distance,a[i+o++]=Math.cos(r.angle),a[i+o++]=Math.cos(r.angle*(1-r.penumbra)),a[i+o++]=r.iesMap?t.indexOf(r.iesMap):-1}else if(r.isPointLight){let e=bc.setFromMatrixPosition(r.matrixWorld);a[i+o++]=e.x,a[i+o++]=e.y,a[i+o++]=e.z,o++,o+=4,o+=1,a[i+o++]=r.decay,a[i+o++]=r.distance}else if(r.isDirectionalLight){let e=bc.setFromMatrixPosition(r.matrixWorld),t=xc.setFromMatrixPosition(r.target.matrixWorld);Tc.subVectors(e,t).normalize(),a[i+o++]=Tc.x,a[i+o++]=Tc.y,a[i+o++]=Tc.z}else r.isSunLight&&(Tc.setFromMatrixPosition(r.matrixWorld).normalize(),a[i+o++]=Tc.x,a[i+o++]=Tc.y,a[i+o++]=Tc.z);a[i+mc]=+!!r.visibleToCameraRays}this.count=e.length;let o=xs(a.buffer);return this.hash!==o&&(this.hash=o,n.needsUpdate=!0,!0)}};function Oc(e,t,n,r,i){if(t>r)throw Error();let a=e.length/t,o=e.constructor.BYTES_PER_ELEMENT*8,s=1;switch(e.constructor){case Uint8Array:case Uint16Array:case Uint32Array:s=2**o-1;break;case Int8Array:case Int16Array:case Int32Array:s=2**(o-1)-1}for(let o=0;o<a;o++){let a=4*o,c=t*o;for(let o=0;o<r;o++)n[i+a+o]=t>=o+1?e[c+o]/s:0}}var kc=class extends pt{constructor(){super(),this._textures=[],this.type=Gt,this.format=Y,this.internalFormat=`RGBA32F`}updateAttribute(e,t){let n=this._textures[e];n.updateFrom(t);let r=n.image,i=this.image;if(r.width!==i.width||r.height!==i.height)throw Error(`FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.`);let{width:a,height:o,data:s}=i,c=a*o*4*e,l=t.itemSize;l===3&&(l=4),Oc(n.image.data,l,s,4,c),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,n=e.length;for(let r=0,i=n;r<i;r++)if(e[r].count!==t)throw Error(`FloatAttributeTextureArray: All attributes must have the same item count.`);let r=this._textures;for(;r.length<n;){let e=new is;r.push(e)}for(;r.length>n;)r.pop();for(let t=0,i=n;t<i;t++)r[t].updateFrom(e[t]);let i=r[0].image,a=this.image;(i.width!==a.width||i.height!==a.height||i.depth!==n)&&(a.width=i.width,a.height=i.height,a.depth=n,a.data=new Float32Array(a.width*a.height*a.depth*4));let{data:o,width:s,height:c}=a;for(let t=0,i=n;t<i;t++){let n=r[t],i=s*c*4*t,a=e[t].itemSize;a===3&&(a=4),Oc(n.image.data,a,o,4,i)}this.dispose(),this.needsUpdate=!0}},Ac=class extends kc{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,n,r){this.setAttributes([e,t,n,r])}};function jc(e,t){return e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0}function Mc(e){return`${e.source.uuid}:${e.colorSpace}`}function Nc(e){let t=new Set,n=[];for(let r=0,i=e.length;r<i;r++){let i=e[r],a=Mc(i);t.has(a)||(t.add(a),n.push(i))}return n}function Pc(e){let t=e.map(e=>e.iesMap||null).filter(e=>e),n=new Set(t);return Array.from(n).sort(jc)}function Fc(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return Nc(Array.from(t)).sort(jc)}function Ic(e){let t=[];return e.traverseVisible(e=>{(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight||e.isSunLight)&&t.push(e)}),t.sort(jc)}var Lc=188,Rc=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},zc=class extends At{constructor(){super(new Float32Array(4),1,1),this.format=Y,this.type=Gt,this.wrapS=St,this.wrapT=St,this.minFilter=H,this.magFilter=H,this.generateMipmaps=!1,this.features=new Rc}updateFrom(e,t){function n(e,t,n=-1){if(t in e&&e[t]){let n=Mc(e[t]);return u[n]}return n}function r(e,t,n){return t in e?e[t]:n}function i(e,t,n,r){let i=e[t]&&e[t].isTexture?e[t]:null;if(i){i.matrixAutoUpdate&&i.updateMatrix();let e=i.matrix.elements,t=0;n[r+t++]=e[0],n[r+t++]=e[3],n[r+t++]=e[6],t++,n[r+t++]=e[1],n[r+t++]=e[4],n[r+t++]=e[7],t++}return 8}let a=0,o=e.length*47,s=Math.ceil(Math.sqrt(o))||1,{image:c,features:l}=this,u={};for(let e=0,n=t.length;e<n;e++)u[Mc(t[e])]=e;c.width!==s&&(this.dispose(),c.data=new Float32Array(s*s*4),c.width=s,c.height=s);let d=c.data;l.reset();for(let t=0,o=e.length;t<o;t++){let o=e[t];if(o.isFogVolumeMaterial){l.setUsed(`FOG`);for(let e=0;e<Lc;e++)d[a+e]=0;d[a+0+0]=o.color.r,d[a+0+1]=o.color.g,d[a+0+2]=o.color.b,d[a+8+3]=r(o,`emissiveIntensity`,0),d[a+12+0]=o.emissive.r,d[a+12+1]=o.emissive.g,d[a+12+2]=o.emissive.b,d[a+52+1]=o.density,d[a+52+3]=0,d[a+56+2]=4,a+=Lc;continue}d[a++]=o.color.r,d[a++]=o.color.g,d[a++]=o.color.b,d[a++]=n(o,`map`),d[a++]=r(o,`metalness`,0),d[a++]=n(o,`metalnessMap`),d[a++]=r(o,`roughness`,0),d[a++]=n(o,`roughnessMap`),d[a++]=r(o,`ior`,1.5),d[a++]=r(o,`transmission`,0),d[a++]=n(o,`transmissionMap`),d[a++]=r(o,`emissiveIntensity`,0),`emissive`in o?(d[a++]=o.emissive.r,d[a++]=o.emissive.g,d[a++]=o.emissive.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`emissiveMap`),d[a++]=n(o,`normalMap`),`normalScale`in o?(d[a++]=o.normalScale.x,d[a++]=o.normalScale.y):(d[a++]=1,d[a++]=1),d[a++]=r(o,`clearcoat`,0),d[a++]=n(o,`clearcoatMap`),d[a++]=r(o,`clearcoatRoughness`,0),d[a++]=n(o,`clearcoatRoughnessMap`),d[a++]=n(o,`clearcoatNormalMap`),`clearcoatNormalScale`in o?(d[a++]=o.clearcoatNormalScale.x,d[a++]=o.clearcoatNormalScale.y):(d[a++]=1,d[a++]=1),a++,d[a++]=r(o,`sheen`,0),`sheenColor`in o?(d[a++]=o.sheenColor.r,d[a++]=o.sheenColor.g,d[a++]=o.sheenColor.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`sheenColorMap`),d[a++]=r(o,`sheenRoughness`,0),d[a++]=n(o,`sheenRoughnessMap`),d[a++]=n(o,`iridescenceMap`),d[a++]=n(o,`iridescenceThicknessMap`),d[a++]=r(o,`iridescence`,0),d[a++]=r(o,`iridescenceIOR`,1.3);let s=r(o,`iridescenceThicknessRange`,[100,400]);d[a++]=s[0],d[a++]=s[1],`specularColor`in o?(d[a++]=o.specularColor.r,d[a++]=o.specularColor.g,d[a++]=o.specularColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=n(o,`specularColorMap`),d[a++]=r(o,`specularIntensity`,1),d[a++]=n(o,`specularIntensityMap`);let c=r(o,`thickness`,0)===0&&r(o,`attenuationDistance`,1/0)===1/0;if(d[a++]=Number(c),a++,`attenuationColor`in o?(d[a++]=o.attenuationColor.r,d[a++]=o.attenuationColor.g,d[a++]=o.attenuationColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=r(o,`attenuationDistance`,1/0),d[a++]=n(o,`alphaMap`),d[a++]=o.opacity,d[a++]=o.alphaTest,!c&&o.transmission>0)d[a++]=0;else switch(o.side){case 0:d[a++]=1;break;case 1:d[a++]=-1;break;case 2:d[a++]=0}d[a++]=Number(r(o,`matte`,!1)),d[a++]=Number(r(o,`castShadow`,!0)),d[a++]=Number(o.vertexColors)|Number(o.flatShading)<<1,d[a++]=Number(o.transparent),a+=i(o,`map`,d,a),a+=i(o,`metalnessMap`,d,a),a+=i(o,`roughnessMap`,d,a),a+=i(o,`transmissionMap`,d,a),a+=i(o,`emissiveMap`,d,a),a+=i(o,`normalMap`,d,a),a+=i(o,`clearcoatMap`,d,a),a+=i(o,`clearcoatNormalMap`,d,a),a+=i(o,`clearcoatRoughnessMap`,d,a),a+=i(o,`sheenColorMap`,d,a),a+=i(o,`sheenRoughnessMap`,d,a),a+=i(o,`iridescenceMap`,d,a),a+=i(o,`iridescenceThicknessMap`,d,a),a+=i(o,`specularColorMap`,d,a),a+=i(o,`specularIntensityMap`,d,a),a+=i(o,`alphaMap`,d,a)}let f=xs(d.buffer);return this.hash!==f&&(this.hash=f,this.needsUpdate=!0,!0)}},Bc=new dt;function Vc(e){return e?`${e.uuid}:${e.version}`:null}function Hc(e,t){for(let n in t)n in e&&(e[n]=t[n])}var Uc=class extends Kt{constructor(e,t,n){let r={format:Y,type:jt,minFilter:J,magFilter:J,wrapS:Lt,wrapT:Lt,generateMipmaps:!1,...n};super(e,t,1,r),Hc(this.texture,r),this.texture.setTextures=(...e)=>{this.setTextures(...e)},this.hashes=[null];let i=new Xs(new Wc);this.fsQuad=i}setTextures(e,t,n=this.width,r=this.height){let i=e.getRenderTarget(),a=e.toneMapping,o=e.getClearAlpha();e.getClearColor(Bc);let s=t.length||1;(n!==this.width||r!==this.height||this.depth!==s)&&(this.setSize(n,r,s),this.hashes=Array(s).fill(null)),e.setClearColor(0,0),e.toneMapping=0;let c=this.fsQuad,l=this.hashes,u=!1;for(let n=0,r=s;n<r;n++){let r=t[n],i=Vc(r);r&&(l[n]!==i||r.isWebGLRenderTarget)&&(r.matrixAutoUpdate=!1,r.matrix.identity(),c.material.map=r,e.setRenderTarget(this,n),c.render(e),r.updateMatrix(),r.matrixAutoUpdate=!0,l[n]=i,u=!0)}return c.material.map=null,e.setClearColor(Bc,o),e.setRenderTarget(i),e.toneMapping=a,u}dispose(){super.dispose(),this.fsQuad.dispose()}},Wc=class extends bt{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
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
			`})}};function Gc(e,t=Math.random()){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1)),i=e[n];e[n]=e[r],e[r]=i}return e}var Kc=class{constructor(e,t,n=Math.random){let r=e**t,i=new Uint16Array(r),a=r;for(let e=0;e<r;e++)i[e]=e;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let e=0;e<r;e++)i[e]=e;a=0},this.reshuffle=function(){a=0},this.next=function(){let{samples:r}=this;a>=i.length&&(Gc(i,n),this.reshuffle());let o=i[a++];for(let i=0;i<t;i++)r[i]=(o%e+n())/e,o=Math.floor(o/e);return r}}},qc=class{constructor(e,t,n=Math.random){let r=0;for(let e of t)r+=e;let i=new Float32Array(r),a=[],o=0;for(let r of t){let t=new Kc(e,r,n);t.samples=new Float32Array(i.buffer,o,t.samples.length),o+=t.samples.length*4,a.push(t)}this.samples=i,this.strataCount=e,this.next=function(){for(let e of a)e.next();return i},this.reshuffle=function(){for(let e of a)e.reshuffle()},this.reset=function(){for(let e of a)e.reset()}}},Jc=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},Yc=class extends At{constructor(e=1,t=1,n=8){super(new Float32Array(1),1,1,Y,Gt),this.minFilter=H,this.magFilter=H,this.strata=n,this.sampler=null,this.generator=new Jc,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,n)}init(e=this.image.height,t=this.image.width,n=this.strata){let{image:r}=this;if(r.width===t&&r.height===e&&this.sampler!==null)return;let i=new qc(n,Array(e*t).fill(4),this.random);r.width=t,r.height=e,r.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function Xc(e,t=Math.random){for(let n=e.length-1;n>0;n--){let r=~~((t()-1e-6)*n),i=e[n];e[n]=e[r],e[r]=i}}function Zc(e,t){e.fill(0);for(let n=0;n<t;n++)e[n]=1}var Qc=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,n=1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==0)continue;let a=e[i];a<n&&(n=a,r=i)}return r}findCluster(){let{score:e,binaryPattern:t}=this,n=-1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==1)continue;let a=e[i];a>n&&(n=a,r=i)}return r}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),n=2*t+1,r=new Float32Array(n*n),i=e*e;for(let e=-t;e<=t;e++)for(let a=-t;a<=t;a++){let o=(t+a)*n+e+t,s=e*e+a*a;r[o]=Math.E**(-s/(2*i))}this.lookupTable=r,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:n}=this;t.fill(0);for(let t=0,r=e.length;t<r;t++)if(e[t]===0){let r=~~(t/n),i=t-r*n;this.updateScore(i,r,1),e[t]=1}else e[t]=0}updateScore(e,t,n){let{size:r,score:i,lookupTable:a}=this,o=this.radius,s=2*o+1;for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){let u=a[(o+l)*s+c+o],d=e+c;d=d<0?r+d:d%r;let f=t+l;f=f<0?r+f:f%r;let p=f*r+d;i[p]+=n*u}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}},$c=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new Qc(1),this.savedSamples=new Qc(1)}generate(){let{samples:e,savedSamples:t,sigma:n,majorityPointsRatio:r,size:i}=this;e.resize(i),e.setSigma(n);let a=Math.floor(i*i*r),o=e.binaryPattern;Zc(o,a),Xc(o,this.random);for(let t=0,n=o.length;t<n;t++)o[t]===1&&e.addPointIndex(t);for(;;){let t=e.findCluster();e.removePointIndex(t);let n=e.findVoid();if(t===n){e.addPointIndex(t);break}e.addPointIndex(n)}let s=new Uint32Array(i*i);t.copy(e);let c;for(c=e.count-1;c>=0;){let t=e.findCluster();e.removePointIndex(t),s[t]=c,c--}let l=i*i;for(c=t.count;c<l/2;){let e=t.findVoid();t.addPointIndex(e),s[e]=c,c++}for(t.invert();c<l;){let e=t.findCluster();t.removePointIndex(e),s[e]=c,c++}return{data:s,maxValue:l}}};function el(e){return e>=3?4:e}function tl(e){switch(e){case 1:return Pe;case 2:return nt;default:return Y}}var nl=class extends At{constructor(e=64,t=1){super(new Float32Array(4),1,1,Y,Gt),this.minFilter=H,this.magFilter=H,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,n=new $c;n.channels=e,n.size=t;let r=el(e),i=tl(r);(this.image.width!==t||i!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*r),this.format=i,this.dispose());let a=this.image.data;for(let t=0,i=e;t<i;t++){let e=n.generate(),i=e.data,o=e.maxValue;for(let e=0,n=i.length;e<n;e++){let n=i[e]/o;a[e*r+t]=n}}this.needsUpdate=!0}},rl=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`,il=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`,al=`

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

`,ol=`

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

`,sl=`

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

`,cl=`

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
`,ll=`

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

`,ul=`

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


`,dl=`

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

`,fl=`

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

`,pl=`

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

`,ml=`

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

`,hl=`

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
`,gl=`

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
`,_l=`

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

`,vl=`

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

`,yl=`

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

`,bl=`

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

`,xl=`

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

`,Sl=`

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

`,Cl=`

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

`,wl=`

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

`,Tl=`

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

`,El=`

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

`,Dl=`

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
`,Ol=`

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

`,kl=`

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

`,Al=class extends Zs{onBeforeRender(){this.setDefine(`FEATURE_DOF`,this.physicalCamera.bokehSize===0?0:1),this.setDefine(`FEATURE_BACKGROUND_MAP`,+!!this.backgroundMap),this.setDefine(`FEATURE_FOG`,+!!this.materials.features.isUsed(`FOG`))}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:47},uniforms:{resolution:{value:new gt},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new sc},cameraWorldMatrix:{value:new W},invProjectionMatrix:{value:new W},bvh:{value:new as},attributesArray:{value:new Ac},materialIndexAttribute:{value:new rs},materials:{value:new zc},textures:{value:new Uc().texture},lights:{value:new Dc},iesProfiles:{value:new Uc(360,180,{type:Ye,wrapS:St,wrapT:St}).texture},environmentIntensity:{value:1},environmentRotation:{value:new W},envMapInfo:{value:new fc},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new W},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new Yc},stratifiedOffsetTexture:{value:new nl(64,1)}},vertexShader:`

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
				${cs}
				${us}
				${ls}

				// uniform structs
				${rl}
				${al}
				${il}
				${ol}
				${sl}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${_l}

				#elif RANDOM_TYPE == 1 	// Sobol

					${gl}
					${tc}
					${rc}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${gl}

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
				${ml}
				${dl}
				${hl}
				${fl}
				${pl}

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
				${ul}
				${cl}
				${ll}

				${Cl}
				${bl}
				${Sl}
				${xl}
				${yl}
				${vl}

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

				${Ol}
				${Tl}
				${kl}
				${wl}
				${El}
				${Dl}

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

			`}),this.setValues(e)}};function*jl(){let{_renderer:e,_fsQuad:t,_blendQuad:n,_primaryTarget:r,_blendTargets:i,_sobolTarget:a,_subframe:o,alpha:s,material:c}=this,l=new Vt,u=new Vt,d=n.material,[f,p]=i;for(;;){s?(d.opacity=this._opacityFactor/(this.samples+1),c.blending=0,c.opacity=1):(c.opacity=this._opacityFactor/(this.samples+1),c.blending=1);let[i,m,h,g]=o,_=r.width,v=r.height;c.resolution.set(_*h,v*g),c.sobolTexture=a.texture,c.stratifiedTexture.init(20,c.bounces+c.transmissiveBounces+5),c.stratifiedTexture.next(),c.seed++;let y=this.tiles.x||1,b=this.tiles.y||1,x=y*b,S=Math.ceil(_*h),C=Math.ceil(v*g),w=Math.floor(i*_),T=Math.floor(m*v),E=Math.ceil(S/y),D=Math.ceil(C/b);for(let i=0;i<b;i++)for(let a=0;a<y;a++){let o=e.getRenderTarget(),c=e.autoClear,m=e.getScissorTest();e.getScissor(l),e.getViewport(u);let h=a,g=i;if(!this.stableTiles){let e=this._currentTile%(y*b);h=e%y,g=~~(e/y),this._currentTile=e+1}let _=b-g-1;r.scissor.set(w+h*E,T+_*D,Math.min(E,S-h*E),Math.min(D,C-_*D)),r.viewport.set(w,T,S,C),e.setRenderTarget(r),e.setScissorTest(!0),e.autoClear=!1,t.render(e),e.setViewport(u),e.setScissor(l),e.setScissorTest(m),e.setRenderTarget(o),e.autoClear=c,s&&(d.target1=f.texture,d.target2=r.texture,e.setRenderTarget(p),n.render(e),e.setRenderTarget(o)),this.samples+=1/x,a===y-1&&i===b-1&&(this.samples=Math.round(this.samples)),yield}[f,p]=[p,f]}}var Ml=new dt,Nl=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener(`recompilation`,this._compileFunction),e.addEventListener(`recompilation`,this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new gt(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new Vt(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Xs(new Al),this._blendQuad=new Xs(new Qs),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new ac().generate(e),this._primaryTarget=new ct(1,1,{format:Y,type:Gt,magFilter:H,minFilter:H}),this._blendTargets=[new ct(1,1,{format:Y,type:Gt,magFilter:H,minFilter:H}),new ct(1,1,{format:Y,type:Gt,magFilter:H,minFilter:H})],this._compileFunction=()=>{let e=this.compileMaterial(this._fsQuad._mesh);e.then(()=>{this._compilePromise===e&&(this._compilePromise=null)}),this._compilePromise=e},this.material.addEventListener(`recompilation`,this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let n=0;e.projectionMatrix.elements[15]>0&&(n=1),e.isEquirectCamera&&(n=2),t.setDefine(`CAMERA_TYPE`,n),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),(this._primaryTarget.width!==e||this._primaryTarget.height!==t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:n}=this,r=e.getRenderTarget(),i=e.getClearAlpha();e.getClearColor(Ml),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(Ml,i),e.setRenderTarget(r),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),this.isCompiling||(this._task||=jl.call(this),this._task.next())}},Pl=new gt,Fl=new gt,Il=new ut,Ll=new dt,Rl=class extends At{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,Y,Ye,303,Lt,St,J,J),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:n}=this.image;for(let r=0;r<t;r++)for(let i=0;i<n;i++){Fl.set(t,n),Pl.set(r/t,i/n),Pl.x-=.5,Pl.y=1-Pl.y,Il.theta=Pl.x*2*Math.PI,Il.phi=Pl.y*Math.PI,Il.radius=1,this.generationCallback(Il,Pl,Fl,Ll);let a=4*(i*t+r);e[a+0]=wt.toHalfFloat(Ll.r),e[a+1]=wt.toHalfFloat(Ll.g),e[a+2]=wt.toHalfFloat(Ll.b),e[a+3]=wt.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}},zl=new K,Bl=class extends Rl{constructor(e=512){super(e,e),this.topColor=new dt().set(16777215),this.bottomColor=new dt().set(0),this.exponent=2,this.generationCallback=(e,t,n,r)=>{zl.setFromSpherical(e);let i=zl.y*.5+.5;r.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}},Vl=class extends bt{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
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
			`}),this.setValues(e)}},Hl=class extends bt{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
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

				${hl}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},Ul=class{constructor(e){this._renderer=e,this._quad=new Xs(new Hl)}generate(e,t=null,n=null){if(!e.isCubeTexture)throw Error(`CubeToEquirectMaterial: Source can only be cube textures.`);let r=e.images[0],i=this._renderer,a=this._quad;t===null&&(t=4*r.height),n===null&&(n=2*r.height);let o=new ct(t,n,{type:Gt,colorSpace:r.colorSpace}),s=r.height,c=Math.log2(s)-2,l=1/s,u=1/(3*Math.max(2**c,112));a.material.defines.CUBEUV_MAX_MIP=`${c}.0`,a.material.defines.CUBEUV_TEXEL_WIDTH=u,a.material.defines.CUBEUV_TEXEL_HEIGHT=l,a.material.uniforms.envMap.value=e,a.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,a.material.needsUpdate=!0;let d=i.getRenderTarget(),f=i.autoClear;i.autoClear=!0,i.setRenderTarget(o),a.render(i),i.setRenderTarget(d),i.autoClear=f;let p=new Uint16Array(t*n*4),m=new Float32Array(t*n*4);i.readRenderTargetPixels(o,0,0,t,n,m),o.dispose();for(let e=0,t=m.length;e<t;e++)p[e]=wt.toHalfFloat(m[e]);let h=new At(p,t,n,Y,Ye);return h.minFilter=Ue,h.magFilter=J,h.wrapS=Lt,h.wrapT=Lt,h.mapping=303,h.needsUpdate=!0,h}dispose(){this._quad.dispose()}};function Wl(e){return e.extensions.get(`EXT_float_blend`)}var Gl=new gt,Kl=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine(`FEATURE_MIS`,+!!e)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn(`WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.`),this._renderer=e,this._generator=new qs,this._pathTracer=new Nl(e),this._queueReset=!1,this._clock=new Rt,this._compilePromise=null,this._lowResPathTracer=new Nl(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Xs(new Vl({map:null,transparent:!0,blending:0,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new gt(1024,1024),this.rasterizeSceneCallback=(e,t)=>{this._renderer.render(e,t)},this.renderToCanvasCallback=(e,t,n)=>{let r=t.autoClear;t.autoClear=!1,n.render(t),t.autoClear=r},this.setScene(new Nt,new ze)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,n={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let r=this._generator;if(r.setObjects(e),this._buildAsync)return r.generateAsync(n.onProgress).then(n=>this._updateFromResults(e,t,n));{let n=r.generate();return this._updateFromResults(e,t,n)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,n=this._materials,r=this.textureSize,i=Fc(n);e.textures.setTextures(t,i,r.x,r.y),e.materials.updateFrom(n,i),this.reset()}updateLights(){let e=this.scene,t=this._renderer,n=this._pathTracer.material,r=Ic(e),i=Pc(r);n.lights.updateFrom(r,i),n.iesProfiles.setTextures(t,i),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&=(this._internalBackground.dispose(),null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new Bl(16);let n=this._colorBackground;n.topColor.equals(e.background)||(n.topColor.set(e.background),n.bottomColor.set(e.background),n.update()),t.backgroundMap=n,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let n=new Ul(this._renderer).generate(e.background);this._internalBackground=n,t.backgroundMap=n,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment===null?0:e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null){if(e.environment.isCubeTexture){let n=new Ul(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(n)}else t.envMapInfo.updateFrom(e.environment)}this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,n){let{materials:r,geometry:i,bvh:a,bvhChanged:o,needsMaterialIndexUpdate:s}=n;this._materials=r;let c=this._pathTracer.material;return o&&(c.bvh.updateFrom(a),c.attributesArray.updateFrom(i.attributes.normal,i.attributes.tangent,i.attributes.uv,i.attributes.color)),s&&c.materialIndexAttribute.updateFrom(i.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),n}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,n=this._renderer,r=this._clock,i=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,i.material.opacity=0,r.start());let a=r.getDelta()*1e3,o=r.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=o&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Wl(n),e.alpha=t.alpha,this.renderToCanvas){let n=this._renderer,r=this.minSamples;if(o>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration===0?i.material.opacity=1:i.material.opacity=Math.min(i.material.opacity+a/this.fadeDuration,1)),!this.enablePathTracing||this.samples<r||i.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let r=i.material.opacity;i.material.opacity=1-i.material.opacity,i.material.map=e.target.texture,i.render(n),i.material.opacity=r}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&i.material.opacity>0&&(i.material.opacity<1&&(i.material.blending=this.dynamicLowRes?2:1),i.material.map=t.target.texture,this.renderToCanvasCallback(t.target,n,i),i.material.blending=0)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Gl);let e=Math.floor(this.renderScale*Gl.x),t=Math.floor(this.renderScale*Gl.y);if(this._pathTracer.getSize(Gl),Gl.x!==e||Gl.y!==t){let n=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*n),Math.floor(t*n))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}},Q=Yt(),ql=1600,Jl=1e3,Yl=250;function Xl(e){let t=new Nt;e.updateWorldMatrix(!0,!0);let n=new Map;e.traverseVisible(e=>{if(!(e instanceof G))return;let r=e.material;if(r.transparent&&r.opacity===0)return;let i=n.get(r);if(!i){if(i=r,r instanceof qt&&r.emissiveIntensity>0&&!r.emissive.equals(new dt(0,0,0))){let e=r.clone();e.emissive.set(0),i=e}r.transparent&&r instanceof qt&&(i=new Je({color:16777215,transmission:1,roughness:.02,ior:1.5,thickness:6})),n.set(r,i)}let a=new G(e.geometry,i);a.matrixAutoUpdate=!1,a.matrix.copy(e.matrixWorld),a.matrixWorld.copy(e.matrixWorld),t.add(a)});let r=new Bl;return r.topColor.set(16777215),r.bottomColor.set(9076592),r.update(),t.environment=r,t.background=new dt(16052716),t}function Zl(e){let t=(0,X.useRef)(null);T(t,e.onClose);let n=(0,X.useRef)(null),[r,i]=(0,X.useState)(0),[a,o]=(0,X.useState)(null),s=(0,X.useRef)(null);return(0,X.useEffect)(()=>{let t;try{t=new Et({antialias:!1,preserveDrawingBuffer:!0,powerPreference:`high-performance`})}catch{o(`This computer's graphics can't make a render.`);return}t.setPixelRatio(1),t.setSize(ql,Jl,!1),t.toneMapping=4,t.domElement.className=`render-picture`,n.current.appendChild(t.domElement),s.current=t.domElement;let r=Xl(e.content),a=e.camera.clone();a.aspect=ql/Jl,a.updateProjectionMatrix();let c=new Kl(t);c.renderScale=1,c.tiles.set(2,2),c.minSamples=1,c.bounces=6,c.setScene(r,a);let l=0,u=()=>{c.samples<Yl&&(c.renderSample(),i(Math.floor(c.samples)),l=requestAnimationFrame(u))};u();let d=Xe(`Render`,t,null,{stop:()=>{cancelAnimationFrame(l),l=0},redraw:()=>{l||u()}});return()=>{cancelAnimationFrame(l),d.release(),c.dispose(),t.dispose(),t.forceContextLoss(),t.domElement.remove()}},[e.content,e.camera]),(0,Q.jsx)(`div`,{className:`modal-back`,onPointerDown:t=>t.target===t.currentTarget&&e.onClose(),children:(0,Q.jsxs)(`div`,{ref:t,tabIndex:-1,"aria-modal":`true`,className:`modal render`,role:`dialog`,"aria-label":`Render`,children:[(0,Q.jsxs)(`div`,{className:`render-head`,children:[(0,Q.jsx)(`strong`,{children:`Render`}),(0,Q.jsx)(`span`,{className:`muted`,children:a??(r>=Yl?`Done`:`Clearing up… ${Math.round(r/Yl*100)}%`)}),(0,Q.jsx)(`span`,{className:`grow`}),(0,Q.jsx)(`button`,{onClick:()=>{s.current?.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`CabinetCAD render.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)},`image/png`)},disabled:r<20,children:`Save picture`}),(0,Q.jsx)(`button`,{onClick:e.onClose,children:`Close`})]}),(0,Q.jsx)(`div`,{ref:n,className:`render-host`}),(0,Q.jsx)(`p`,{className:`muted small`,children:`Real light on the cabinets you drew, from where the 3D view is looking. The first time it can take half a minute to start; then it clears up over a minute or two. Turn the 3D view and press Render again for another angle. Colors on screen are close, not exact.`})]})})}function Ql(e,t){let n=t=>{let n=new Mt;return e.updateMatrixWorld(!0),e.traverse(e=>{e.userData[t]&&e.isMesh&&n.expandByObject(e)}),n.isEmpty()?null:n},r=t?[`designId`,`cabinetId`]:[`cabinetId`,`designId`];for(let e of r){let t=n(e);if(t)return{box:t,what:e===`designId`?`shapes`:`cabinets`}}return null}var $l=.8;function eu(e,t,n,r={}){let i=t.getCenter(new K),a=Math.max(t.getSize(new K).length()/2,r.minRadius??200),o=new K(i.x,Math.max(i.y,r.minTargetHeight??0),i.z),s=n.clone().normalize(),c=e.clone(),l=c.fov*Math.PI/180,u=2*Math.atan(Math.tan(l/2)*(c.aspect||1)),d=e=>{c.position.copy(o).addScaledVector(s,e),c.lookAt(o),c.updateMatrixWorld()},f=[];for(let e of[t.min.x,t.max.x])for(let n of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])f.push(new K(e,n,r));let p=()=>Math.max(...f.map(e=>{let t=e.clone().project(c);return Math.max(Math.abs(t.x),Math.abs(t.y))})),m=a/Math.sin(Math.min(l,u)/2)*1.05,h=!r.alwaysFill&&t.getSize(new K).length()/2<a;d(m);for(let e=0;e<6&&!h;e++){let e=p();if(!(e>.05)||Math.abs(e-$l)<.03)break;m*=Math.min(1.6,Math.max(.5,e/$l)),d(m)}return{position:c.position.clone(),target:o}}var tu=1e4,nu=[0,2,1];function ru(e,t,n,r){let i=e.positions.length/3,a=new Int32Array(i),o=new Map;for(let t=0;t<i;t++){let n=`${Math.round(e.positions[t*3]*tu)},${Math.round(e.positions[t*3+1]*tu)},${Math.round(e.positions[t*3+2]*tu)}`,r=o.get(n);r===void 0&&o.set(n,r=o.size),a[t]=r}let s=o.size,c=Math.cos(Math.PI/180*r),l=[],u=new Map,d=n?n.length:e.triangles.length/3,f=[0,0,0],p=[0,0,0];for(let r=0;r<d;r++){let i=n?n[r]:r;for(let t=0;t<3;t++)f[t]=a[e.triangles[i*3+nu[t]]],p[t]=(i*3+t)*3;if(f[0]===f[1]||f[1]===f[2]||f[2]===f[0])continue;let o=t[p[0]],d=t[p[0]+1],m=t[p[0]+2],h=t[p[1]],g=t[p[1]+1],_=t[p[1]+2],v=t[p[2]],y=t[p[2]+1],b=t[p[2]+2],x=v-h,S=y-g,C=b-_,w=o-h,T=d-g,E=m-_,D=S*E-C*T,O=C*w-x*E,k=x*T-S*w,A=D*D+O*O+k*k;if(A>0){let e=1/Math.sqrt(A);D*=e,O*=e,k*=e}else D=O=k=0;for(let e=0;e<3;e++){let n=(e+1)%3,r=f[e]*s+f[n],i=f[n]*s+f[e],a=u.get(i);a?(D*a.nx+O*a.ny+k*a.nz<=c&&l.push(t[p[e]],t[p[e]+1],t[p[e]+2],t[p[n]],t[p[n]+1],t[p[n]+2]),u.set(i,null)):u.has(r)||u.set(r,{i0:p[e],i1:p[n],nx:D,ny:O,nz:k})}}for(let e of u.values())e&&l.push(t[e.i0],t[e.i0+1],t[e.i0+2],t[e.i1],t[e.i1+1],t[e.i1+2]);return new Float32Array(l)}var iu=new WeakMap;function au(e){let t=e.triangles.length/3,n=new Float32Array(t*9);for(let r=0;r<t;r++)[0,2,1].forEach((t,i)=>{let a=e.triangles[r*3+t];n[(r*3+i)*3]=e.positions[a*3],n[(r*3+i)*3+1]=e.positions[a*3+2],n[(r*3+i)*3+2]=e.positions[a*3+1]});let r=new Ot;return r.setAttribute(`position`,new at(n,3)),r.computeVertexNormals(),r.computeBoundingSphere(),{position:r.getAttribute(`position`),normal:r.getAttribute(`normal`),sphere:r.boundingSphere,edges:null}}function ou(e){let t=new Ot;return t.setAttribute(`position`,e.position),t.setAttribute(`normal`,e.normal),t.boundingSphere=e.sphere.clone(),t}function su(e,t){let n=iu.get(e);n||iu.set(e,n=au(e));let r=ou(n);if(!t)return{surface:r,edges:null};n.edges??=new at(ru(e,n.position.array,null,20),3);let i=new Ot;return i.setAttribute(`position`,n.edges),{surface:r,edges:i}}function cu(e,t,n,r,i){let a=su(e,!!i),o=new G(a.surface,r);o.userData.solid=e,o.position.y=n;let s=new Ut;if(s.position.set(t.start.x,0,t.start.y),s.rotation.y=Math.atan2(-t.dir.y,t.dir.x),s.add(o),i){let e=new Fe(a.edges,i);e.position.y=n,e.raycast=()=>{},s.add(e)}return s}var lu=.74,uu=.28;function du(e,t){if(!e.build)return null;let n=e.steps[0],r=t?.get(e.build.materialId)?.thickness;return!r||!n||n.kind!==`block`||n.round||n.poly||n.sweep||e.steps.some(e=>e.kind!==`block`)||n.width<=2*r||n.depth<=2*r||n.height<=2*r?null:$t(n.width,n.depth,n.height,r,e.build.open)}function fu(e){let t=e.clone();return t instanceof qt&&(t.color=t.color.clone().multiplyScalar(lu),t.map=null),t}function pu(e,t,n,r,i){let a=mu(t),o=[];for(let t of e){let e=new K(t.x1-t.x0,t.z1-t.z0,t.y1-t.y0),s=new yt(e.x,e.y,e.z),c=e.x<=e.y&&e.x<=e.z?0:e.y<=e.z?1:2,l=[0,1,2,3,4,5].map(e=>Math.floor(e/2)===c?n:r),u=new G(s,l);if(u.position.set(a.x+(t.x0+t.x1)/2,a.y+(t.z0+t.z1)/2,a.z+(t.y0+t.y1)/2),u.userData.panel=t.face,u.raycast=()=>{},o.push(u),i){let e=new Fe(new ht(s),i);e.position.copy(u.position),e.raycast=()=>{},o.push(e)}}return o}function mu(e){let t=[1/0,1/0,1/0];for(let n=0;n<e.positions.length;n+=3)for(let r=0;r<3;r++)t[r]=Math.min(t[r],e.positions[n+r]);return new K(t[0],t[2],t[1])}function hu(e){for(let t of e.children)t instanceof G&&t.userData.solid&&(t.material=gu),t instanceof Fe&&(t.visible=!1)}var gu=new He({colorWrite:!1,depthWrite:!1});function _u(e){let t=e.clone();return t.transparent=!0,t.opacity=uu,t.depthWrite=!1,t}function vu(e){let t=new Map,n=e=>t.get(e)??(t.set(e,_u(e)),t.get(e));e.traverse(e=>{e instanceof G&&(e.raycast=()=>{},e.castShadow=!1,e.material!==gu&&(e.material=Array.isArray(e.material)?e.material.map(n):n(e.material)))})}function yu(e,t,n,r,i=!1){return!e||t===`push`&&!i||t===`select`&&n===r}function bu(e){let t=t=>{t.preventDefault(),e.onMenu({x:t.clientX,y:t.clientY})};return(0,Q.jsxs)(`button`,{className:`shape-name-tag`,title:`${e.name}: ${e.touch?`tap`:`right-click`} for its menu`,onContextMenu:t,onClick:e.touch?t:void 0,children:[(0,Q.jsx)(`strong`,{children:e.name}),(0,Q.jsx)(`span`,{className:`muted`,children:e.touch?`tap for its menu`:`right-click › Enter dimensions`})]})}function xu(e,t){(0,X.useEffect)(()=>{let n=e.current,r=t?n?.querySelector(`.sketch-status`):null;if(!n||!r||typeof ResizeObserver>`u`)return;let i=()=>n.style.setProperty(`--status-h`,`${r.offsetHeight}px`),a=new ResizeObserver(i);return a.observe(r),i(),()=>{a.disconnect(),n.style.removeProperty(`--status-h`)}},[e,t])}function Su(e){return e.holes===`shaped`?`This face has a round or shaped opening in it. Draw on it (Rectangle) to push or pull part of it.`:e.holes?.length?{holes:[...e.holes]}:{}}var Cu=e=>nr(e.axis,e.side);function wu(e){let t=e.design,[n,i]=(0,X.useState)(25.4),[a,o]=(0,X.useState)(!0),[s,c]=(0,X.useState)(null),[l,u]=(0,X.useState)({across:0,up:0,width:101.6,height:101.6}),d={roomId:e.roomId,designId:t.id},f=t.steps[0]?.kind===`block`&&!t.steps[0].sweep?t.steps[0]:null,p=(t,n,i)=>(0,Q.jsx)(r,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:i}),m=e.face,h=m?m.rect.u1-m.rect.u0:0,g=m?m.rect.v1-m.rect.v0:0,_=t=>{if(!m)return;let r=a?m.rect:{u0:m.rect.u0+l.across,v0:m.rect.v0+l.up,u1:m.rect.u0+l.across+l.width,v1:m.rect.v0+l.up+l.height},i=a?Su(m):{};if(typeof i==`string`)return c(i);e.run({name:`design.push`,inputs:{...d,axis:m.axis,side:m.side,at:m.at,rect:r,by:t*n,...i}}),e.onPushed()};return(0,Q.jsxs)(`div`,{className:`shape-card design-card`,role:`dialog`,"aria-label":t.name,children:[(0,Q.jsxs)(`div`,{className:`shape-card-head`,children:[(0,Q.jsx)(`strong`,{children:t.name}),(0,Q.jsx)(`span`,{className:`grow`}),(0,Q.jsx)(`button`,{className:`link`,onClick:e.onClose,children:`Close`})]}),m?(0,Q.jsxs)(`div`,{className:`design-push`,children:[(0,Q.jsxs)(`div`,{children:[`The `,(0,Q.jsx)(`strong`,{children:Cu(m)}),` is picked`]}),(0,Q.jsxs)(`label`,{className:`field inline`,children:[(0,Q.jsx)(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),(0,Q.jsx)(`span`,{children:`The whole face`})]}),s&&(0,Q.jsx)(`p`,{className:`muted small`,children:s}),!a&&(0,Q.jsxs)(`div`,{className:`shape-sizes`,children:[p(`Across from its left`,l.across,e=>u({...l,across:e})),p(`Up from its bottom`,l.up,e=>u({...l,up:e})),p(`Width`,l.width,e=>u({...l,width:Math.min(e,h)})),p(`Height`,l.height,e=>u({...l,height:Math.min(e,g)}))]}),p(`How far`,n,i),(0,Q.jsxs)(`div`,{className:`modal-buttons`,children:[(0,Q.jsx)(`button`,{onClick:()=>_(1),children:`Push out`}),(0,Q.jsx)(`button`,{onClick:()=>_(-1),children:`Pull in`})]})]}):(0,Q.jsx)(`p`,{className:`muted small`,children:`Click a face of it in 3D to push it out or pull it in.`}),f&&(0,Q.jsxs)(`details`,{children:[(0,Q.jsx)(`summary`,{children:`Size`}),(0,Q.jsxs)(`div`,{className:`shape-sizes`,children:[p(`Width`,f.width,t=>e.run({name:`design.setStep`,inputs:{...d,step:0,width:t}})),p(`Depth`,f.depth,t=>e.run({name:`design.setStep`,inputs:{...d,step:0,depth:t}})),p(`Height`,f.height,t=>e.run({name:`design.setStep`,inputs:{...d,step:0,height:t}}))]})]}),(0,Q.jsxs)(`details`,{children:[(0,Q.jsxs)(`summary`,{children:[`Steps (`,t.steps.length,`)`]}),(0,Q.jsx)(`ol`,{className:`design-steps`,children:t.steps.map((t,n)=>(0,Q.jsxs)(`li`,{children:[Bn(t),t.kind===`push`&&(0,Q.jsx)(`span`,{className:`step-edit`,children:p(`Change to`,Math.abs(t.by),r=>e.run({name:`design.setStep`,inputs:{...d,step:n,by:Math.sign(t.by)*r}}))})]},n))}),t.steps.length>1&&(0,Q.jsx)(`button`,{className:`link`,onClick:()=>e.run({name:`design.dropStep`,inputs:d}),children:`Take off the last step`})]}),(0,Q.jsxs)(`details`,{children:[(0,Q.jsx)(`summary`,{children:`Where it stands`}),(0,Q.jsxs)(`div`,{className:`shape-sizes`,children:[p(`From wall 1's left end`,t.at.x,t=>e.run({name:`design.move`,inputs:{...d,x:t}})),p(`Out into the room`,t.at.y,t=>e.run({name:`design.move`,inputs:{...d,y:t}})),p(`Up off the floor`,t.at.z??0,t=>e.run({name:`design.move`,inputs:{...d,z:t}})),(0,Q.jsxs)(`label`,{className:`field`,children:[(0,Q.jsx)(`span`,{children:`Turned (degrees)`}),(0,Q.jsx)(`input`,{type:`number`,defaultValue:t.at.angle,onBlur:n=>Number.isFinite(Number(n.target.value))&&Number(n.target.value)!==t.at.angle&&e.run({name:`design.move`,inputs:{...d,angle:Number(n.target.value)}})},t.at.angle)]})]})]}),(0,Q.jsxs)(`button`,{className:`link danger`,onClick:()=>e.run({name:`design.remove`,inputs:d}),children:[`Remove `,t.name]})]})}var Tu=Cr(1/16);Cr(1/2);function Eu(e){if(e.shape===`line`){let t=[...dr(e.pts??[e.a],!!e.b),...e.hover&&!e.b?[e.hover]:[]];return{u0:Math.min(...t.map(e=>e.u)),v0:Math.min(...t.map(e=>e.v)),u1:Math.max(...t.map(e=>e.u)),v1:Math.max(...t.map(e=>e.v))}}if(e.shape===`circle`)return hn(e.a,e.sized?.u?e.sized.u/2:Nn(e.a,e.b??e.hover??e.a,Tu));let t=e.b??e.hover??e.a;return e.sized?.u||e.sized?.v?Rn(e.a,e.sized.u??Math.abs(t.u-e.a.u),e.sized.v??Math.abs(t.v-e.a.v),t):Fn(e.a,t)}function Du(e){let[t,n]=(0,X.useState)({width:Cr(12),height:Cr(12)}),[i,a]=(0,X.useState)(Cr(1)),[o,s]=(0,X.useState)(Cr(30)),c=(t,n,i)=>(0,Q.jsx)(r,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:i}),l=e.draft,u=l?.target,d=u?.kind===`face`?e.designs.find(e=>e.id===u.designId):void 0,f=u?.kind===`face`?`${d?.name??`the shape`}'s ${nr(u.face.axis,u.face.side)}`:`the floor`;if(!l)return(0,Q.jsx)(`p`,{className:`muted small`,children:`Click a face of a shape for the first corner, or click the floor to start a new box. Then click the other corner or just type the size (12,6 Enter), then how far (1 Enter out, -1 in; on the floor, the height). It snaps to the edges and to 1/16".`});if(!l.b)return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`Rectangle on `,f]}),(0,Q.jsx)(`p`,{className:`muted small`,children:`Click the other corner, or type its size:`}),c(u?.kind===`floor`?`Width (along wall 1)`:`Width`,t.width,e=>n({...t,width:e})),c(u?.kind===`floor`?`Depth (out into the room)`:`Height`,t.height,e=>n({...t,height:e})),(0,Q.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...l,hover:null,...Ou(ku(Rn(l.a,t.width,t.height,l.hover),u?.kind===`face`?u.face.rect:null))}),children:`Use this size`}),(0,Q.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});let p=Eu(l);if(u?.kind===`floor`)return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`strong`,{children:`A new box on the floor`}),c(`Width (along wall 1)`,p.u1-p.u0,t=>e.setDraft({...l,b:{u:p.u0+t,v:p.v1},a:{u:p.u0,v:p.v0}})),c(`Depth (out into the room)`,p.v1-p.v0,t=>e.setDraft({...l,b:{u:p.u1,v:p.v0+t},a:{u:p.u0,v:p.v0}})),c(`Height`,o,s),(0,Q.jsx)(`button`,{className:`primary`,disabled:p.u1-p.u0<1||p.v1-p.v0<1,onClick:()=>{e.onAddAt(p.u0,p.v0,p.u1-p.u0,p.v1-p.v0,o),e.setDraft(null)},children:`Make it a box`}),(0,Q.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});if(u?.kind!==`face`||!d)return null;let m=u.face.rect,h=vn(p,m),g=(t,n)=>{let r=Tn({...h,[t]:n},m,t===`width`||t===`height`?`size`:`place`);e.setDraft({...l,a:{u:r.u0,v:r.v0},b:{u:r.u1,v:r.v1}})},_=Au[u.face.axis],v=p.u1-p.u0<1||p.v1-p.v0<1,y=t=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:d.id,axis:u.face.axis,side:u.face.side,at:u.face.at,rect:p,by:t*i}}),e.setDraft(null),e.onPushed(d.id)};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`Rectangle on `,f]}),c(_.across,h.across,e=>g(`across`,e)),c(_.up,h.up,e=>g(`up`,e)),c(_.width,h.width,e=>g(`width`,e)),c(_.height,h.height,e=>g(`height`,e)),c(`How far`,i,a),(0,Q.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Q.jsx)(`button`,{disabled:v,onClick:()=>y(1),children:`Push out`}),(0,Q.jsx)(`button`,{disabled:v,onClick:()=>y(-1),children:`Pull in`})]}),(0,Q.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]})}function Ou(e){return{a:{u:e.u0,v:e.v0},b:{u:e.u1,v:e.v1}}}function ku(e,t){return t?{u0:Math.max(t.u0,e.u0),v0:Math.max(t.v0,e.v0),u1:Math.min(t.u1,e.u1),v1:Math.min(t.v1,e.v1)}:e}var Au={y:{across:`From its left edge`,up:`From its bottom edge`,width:`Width`,height:`Height`},z:{across:`From its left edge`,up:`From its back edge`,width:`Width`,height:`Depth`},x:{across:`From its back edge`,up:`From its bottom edge`,width:`Depth`,height:`Height`}};function ju(e){let[t,n]=(0,X.useState)(Cr(2)),[i,a]=(0,X.useState)(Cr(1/2)),[o,s]=(0,X.useState)(Cr(30)),c=(t,n,i)=>(0,Q.jsx)(r,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:i}),l=e.draft,u=l?.target,d=u?.kind===`face`?e.designs.find(e=>e.id===u.designId):void 0,f=u?.kind===`face`?`${d?.name??`the shape`}'s ${nr(u.face.axis,u.face.side)}`:`the floor`,p=(0,Q.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!l)return(0,Q.jsx)(`p`,{className:`muted small`,children:`Click a face for the center (it snaps to the middle and the edges), or the floor for a cylinder. Then click the edge or type the diameter (2 Enter), then how far (1/2 Enter out, -1/2 in).`});let m=Eu(l),h=m.u1-m.u0,g={u:(m.u0+m.u1)/2,v:(m.v0+m.v1)/2},_=t=>e.setDraft({...l,a:g,b:{u:g.u+t/2,v:g.v},hover:null});if(!l.b)return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`Circle on `,f]}),(0,Q.jsx)(`p`,{className:`muted small`,children:`Click its edge, or type the diameter:`}),c(`Diameter`,t,n),(0,Q.jsx)(`button`,{className:`primary`,onClick:()=>_(t),children:`Use this size`}),p]});if(u?.kind===`floor`)return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`strong`,{children:`A cylinder on the floor`}),c(`Diameter`,h,_),c(`Height`,o,s),(0,Q.jsx)(`button`,{className:`primary`,disabled:h<1,onClick:()=>{e.onAddAt(m.u0,m.v0,h,h,o,!0),e.setDraft(null)},children:`Make it a cylinder`}),p]});if(u?.kind!==`face`||!d)return null;let v=u.face.rect,y=u.face.axis===`z`?[`Center from its left edge`,`Center from its back edge`]:u.face.axis===`x`?[`Center from its back edge`,`Center from its bottom edge`]:[`Center from its left edge`,`Center from its bottom edge`],b=(t,n)=>e.setDraft({...l,a:{u:t,v:n},b:{u:t+h/2,v:n}}),x=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:d.id,axis:u.face.axis,side:u.face.side,at:u.face.at,rect:hn(g,h/2),by:t,round:!0,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(d.id)},S=Un(Qn(d.steps)),C=S?2*Math.max(S.x1-S.x0,S.y1-S.y0,S.z1-S.z0):Cr(100);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`Circle on `,f]}),c(y[0],g.u-v.u0,e=>b(v.u0+e,g.v)),c(y[1],g.v-v.v0,e=>b(g.u,v.v0+e)),c(`Diameter`,h,_),c(`How far`,i,a),(0,Q.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Q.jsx)(`button`,{disabled:h<1,onClick:()=>x(i),children:`Push out`}),(0,Q.jsx)(`button`,{disabled:h<1,onClick:()=>x(-i),children:`Pull in`})]}),(0,Q.jsx)(`button`,{disabled:h<1,onClick:()=>x(-C,!0),title:`A hole right through, however thick it is`,children:`Hole right through`}),p]})}function Mu(e){let[t,n]=(0,X.useState)(Cr(1)),[i,a]=(0,X.useState)(Cr(30)),o=(t,n,i)=>(0,Q.jsx)(r,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:i}),s=e.draft,c=s?.target,l=c?.kind===`face`?e.designs.find(e=>e.id===c.designId):void 0,u=c?.kind===`face`?`${l?.name??`the shape`}'s ${nr(c.face.axis,c.face.side)}`:`the floor`,d=(0,Q.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!s)return(0,Q.jsx)(`p`,{className:`muted small`,children:`Click point to point on a face (or the floor). Lines go square on their own near square; the arrow keys lock them (→ red, ← green, ↑ blue). Type a length and Enter for an exact one. Click the first point, or Enter, to close the shape.`});let f=s.pts??[s.a];if(!s.b)return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`Lines on `,u]}),(0,Q.jsxs)(`p`,{className:`muted small`,children:[f.length,` point`,f.length===1?``:`s`,`. `,f.length>=3?`Click the first point (or Enter) to close the shape.`:`Keep clicking; type a length and Enter for an exact one.`,s.lock?` Locked square (an arrow key again lets go).`:``]}),f.length>=3&&(0,Q.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...s,b:f[0],hover:null}),children:`Close the shape`}),(0,Q.jsx)(`button`,{disabled:f.length<2,onClick:()=>e.setDraft({...s,pts:f.slice(0,-1)}),children:`Take back the last point`}),d]});if(c?.kind===`floor`)return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`A `,f.length,`-sided shape on the floor`]}),o(`Height`,i,a),(0,Q.jsx)(`button`,{className:`primary`,onClick:()=>{e.onAddShape(f,i),e.setDraft(null)},children:`Make it a shape`}),d]});if(c?.kind!==`face`||!l)return null;let p=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:l.id,axis:c.face.axis,side:c.face.side,at:c.face.at,poly:f,by:t,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(l.id)},m=Un(Qn(l.steps)),h=m?2*Math.max(m.x1-m.x0,m.y1-m.y0,m.z1-m.z0):Cr(100);return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`A `,f.length,`-sided shape on `,u]}),o(`How far`,t,n),(0,Q.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Q.jsx)(`button`,{onClick:()=>p(t),children:`Push out`}),(0,Q.jsx)(`button`,{onClick:()=>p(-t),children:`Pull in`})]}),(0,Q.jsx)(`button`,{onClick:()=>p(-h,!0),title:`Cut the shape right through, however thick it is`,children:`Cut right through`}),d]})}function Nu(e){let[t,n]=(0,X.useState)(``),[r,i]=(0,X.useState)(null),a=tr(e.sizes,e.inputUnit),o=()=>{let r=cn(t);if(!r)return i(`Type a name, = and its size: leg = 28`);e.run({name:`size.set`,inputs:{name:r.name,expr:r.expr,unit:e.inputUnit}}),n(``),i(null)};return(0,Q.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Q.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Q.jsx)(`strong`,{children:`Sizes`}),(0,Q.jsx)(`p`,{className:`muted small`,children:`Type a name wherever a size goes (leg, leg - 3/4). Change one here and every shape using it follows.`}),a.length>0&&(0,Q.jsx)(`table`,{className:`sizes-table`,children:(0,Q.jsx)(`tbody`,{children:a.map(t=>(0,Q.jsxs)(`tr`,{children:[(0,Q.jsx)(`th`,{scope:`row`,children:t.name}),(0,Q.jsx)(`td`,{children:(0,Q.jsx)(`input`,{"aria-label":`${t.name} is`,defaultValue:t.expr,onKeyDown:e=>{e.key===`Enter`&&e.target.blur()},onBlur:n=>{let r=n.target.value.trim();r&&r!==t.expr&&e.run({name:`size.set`,inputs:{name:t.name,expr:r,unit:e.inputUnit}})}},t.expr)}),(0,Q.jsx)(`td`,{className:`sizes-value`,children:t.value.ok?wr(t.value.mm,e.display):(0,Q.jsx)(`span`,{className:`sizes-bad`,title:t.value.error,children:`?`})}),(0,Q.jsx)(`td`,{children:(0,Q.jsx)(`button`,{className:`link`,title:`Take away ${t.name} (only when nothing uses it)`,"aria-label":`Take away ${t.name}`,onClick:()=>e.run({name:`size.remove`,inputs:{name:t.name}}),children:(0,Q.jsx)(R,{name:`close`,size:14})})})]},t.name))})}),(0,Q.jsx)(`input`,{"aria-label":`A new size`,placeholder:`leg = 28`,value:t,onChange:e=>(n(e.target.value),i(null)),onKeyDown:e=>e.key===`Enter`&&o()}),r&&(0,Q.jsx)(`p`,{className:`small sizes-bad`,children:r})]})}function Pu(e){return(0,Q.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Q.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Q.jsx)(`strong`,{children:`Dimensions`}),e.dims.length===0?(0,Q.jsx)(`p`,{className:`muted small`,children:`None yet. Dimension (D): click two points and pull the line out.`}):(0,Q.jsx)(`table`,{className:`sizes-table`,children:(0,Q.jsx)(`tbody`,{children:e.dims.map(t=>(0,Q.jsxs)(`tr`,{children:[(0,Q.jsx)(`th`,{scope:`row`,children:t.text}),(0,Q.jsx)(`td`,{className:`muted`,children:t.on}),(0,Q.jsx)(`td`,{children:(0,Q.jsx)(`button`,{className:`link`,title:`Take this dimension away`,"aria-label":`Take away ${t.text}`,onClick:()=>e.onRemove(t.id),children:(0,Q.jsx)(R,{name:`close`,size:14})})})]},t.id))})})]})}var Fu={select:`Click a shape to pick it; drag on the floor to box several.`,box:`Drag a footprint, then raise it.`,line:`Click point to point; close on the first.`,arc:`Click both ends, then bulge it.`,rect:`Corner to corner on a face or the floor.`,circle:`Center, then out to the edge.`,board:`Pick the stock, click both ends.`,angle:`Miter an end, taper a leg, or lean it.`,push:`Push a face in or pull it out.`,offset:`An outline set in from a face's edges.`,follow:`Run a drawn profile along edges.`,edge:`Click an edge, type the radius.`,move:`Grab a point, put it on another. Ctrl copies.`,rotate:`Turn a shape, 15° at a time or typed.`,mirror:`Mirror across a face or plane. Ctrl copies.`,scale:`Drag a corner, or type a factor or size.`,copy:`Move that leaves the original; x4 for a row.`,dim:`A measurement that stays on the model.`,tape:`Measure, or set guide lines.`,section:`Cut the view open to see inside.`,name:`Name the picked shape.`,delete:`Click a shape to take it away.`},Iu=`#33414a`,Lu=`#1d6fb8`,Ru=`#dcc8a4`,zu=e=>e.still?null:(0,Q.jsx)(`animate`,{attributeName:e.on,values:e.values,dur:`${e.dur??2.4}s`,repeatCount:`indefinite`}),Bu=e=>e.still?null:(0,Q.jsx)(`animateTransform`,{attributeName:`transform`,type:e.type??`translate`,values:e.values,dur:`2.4s`,repeatCount:`indefinite`}),Vu=e=>(0,Q.jsxs)(`g`,{children:[(0,Q.jsx)(`path`,{d:`M0 0 L0 11 L3 8.5 L5 13 L7 12 L5 7.5 L9 7.5 Z`,fill:`#fff`,stroke:Iu,strokeWidth:`1`}),e.still?(0,Q.jsx)(`animateTransform`,{attributeName:`transform`,type:`translate`,values:e.path.split(`;`)[0],dur:`1s`,fill:`freeze`}):(0,Q.jsx)(Bu,{values:e.path})]}),Hu=(e,t,n,r,i=Ru)=>(0,Q.jsx)(`rect`,{x:e,y:t,width:n,height:r,fill:i,stroke:Iu,strokeWidth:`1`});function Uu(e,t){let n={still:t};switch(e){case`select`:return(0,Q.jsxs)(Q.Fragment,{children:[Hu(34,18,28,22),(0,Q.jsx)(`rect`,{x:`34`,y:`18`,width:`28`,height:`22`,fill:Lu,opacity:`0.35`,children:(0,Q.jsx)(zu,{on:`opacity`,values:`0;0;0.4;0.4;0`,...n})}),(0,Q.jsx)(Vu,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]});case`box`:return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`rect`,{x:`26`,y:`34`,width:`40`,height:`10`,fill:Ru,stroke:Iu,children:[(0,Q.jsx)(zu,{on:`width`,values:`2;40;40;40;2`,...n}),(0,Q.jsx)(zu,{on:`y`,values:`34;34;14;14;34`,...n}),(0,Q.jsx)(zu,{on:`height`,values:`10;10;30;30;10`,...n})]}),(0,Q.jsx)(Vu,{path:`28 40;66 40;66 14;66 14;28 40`,...n})]});case`rect`:return(0,Q.jsxs)(Q.Fragment,{children:[Hu(16,8,64,40,`#ece2cc`),(0,Q.jsxs)(`rect`,{x:`30`,y:`18`,width:`34`,height:`20`,fill:Lu,fillOpacity:`0.25`,stroke:Lu,children:[(0,Q.jsx)(zu,{on:`width`,values:`1;34;34;1`,...n}),(0,Q.jsx)(zu,{on:`height`,values:`1;20;20;1`,...n})]}),(0,Q.jsx)(Vu,{path:`30 18;64 38;64 38;30 18`,...n})]});case`angle`:return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`path`,{d:`M14 22 L66 22 L78 34 L14 34 Z`,fill:Ru,stroke:Iu}),(0,Q.jsx)(`path`,{d:`M66 22 L80 22 L80 34 L78 34 Z`,fill:Ru,stroke:Iu,children:(0,Q.jsx)(Bu,{values:`0 0;0 0;6 8;6 8;0 0`,...n})}),(0,Q.jsx)(Vu,{path:`78 30;72 26;72 26;72 26;78 30`,...n})]});case`board`:return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`rect`,{x:`18`,y:`22`,width:`60`,height:`12`,fill:Ru,stroke:Iu,children:(0,Q.jsx)(zu,{on:`width`,values:`1;60;60;1`,...n})}),(0,Q.jsx)(`circle`,{cx:`18`,cy:`22`,r:`3`,fill:Iu}),(0,Q.jsx)(Vu,{path:`18 22;78 22;78 22;18 22`,...n})]});case`circle`:return(0,Q.jsxs)(Q.Fragment,{children:[Hu(16,8,64,40,`#ece2cc`),(0,Q.jsx)(`circle`,{cx:`48`,cy:`28`,r:`14`,fill:Lu,fillOpacity:`0.25`,stroke:Lu,children:(0,Q.jsx)(zu,{on:`r`,values:`1;15;15;1`,...n})}),(0,Q.jsx)(Vu,{path:`48 28;63 28;63 28;48 28`,...n})]});case`line`:return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`path`,{d:`M20 44 L20 14 L52 14 L74 44 Z`,fill:`none`,stroke:Lu,strokeWidth:`2`,strokeDasharray:`130`,children:(0,Q.jsx)(zu,{on:`stroke-dashoffset`,values:`130;0;0;130`,...n})}),(0,Q.jsx)(`circle`,{cx:`20`,cy:`44`,r:`3.5`,fill:`#2e9e3e`})]});case`arc`:return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`path`,{d:`M22 40 Q48 4 74 40`,fill:`none`,stroke:Lu,strokeWidth:`2`,children:(0,Q.jsx)(zu,{on:`d`,values:`M22 40 Q48 40 74 40;M22 40 Q48 4 74 40;M22 40 Q48 4 74 40;M22 40 Q48 40 74 40`,...n})}),(0,Q.jsx)(`circle`,{cx:`22`,cy:`40`,r:`3`,fill:Iu}),(0,Q.jsx)(`circle`,{cx:`74`,cy:`40`,r:`3`,fill:Iu})]});case`push`:return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`path`,{d:`M22 28 L62 28 L62 46 L22 46 Z`,fill:`#c9b089`,stroke:Iu,children:(0,Q.jsx)(zu,{on:`d`,values:`M22 28 L62 28 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 28 L62 28 L62 46 L22 46 Z`,...n})}),(0,Q.jsx)(Vu,{path:`66 26;66 10;66 10;66 26`,...n})]});case`offset`:return(0,Q.jsxs)(Q.Fragment,{children:[Hu(18,8,60,40),(0,Q.jsxs)(`rect`,{x:`26`,y:`16`,width:`44`,height:`24`,fill:`none`,stroke:Lu,strokeWidth:`1.5`,children:[(0,Q.jsx)(zu,{on:`x`,values:`18;26;26;18`,...n}),(0,Q.jsx)(zu,{on:`y`,values:`8;16;16;8`,...n}),(0,Q.jsx)(zu,{on:`width`,values:`60;44;44;60`,...n}),(0,Q.jsx)(zu,{on:`height`,values:`40;24;24;40`,...n})]})]});case`follow`:return(0,Q.jsxs)(Q.Fragment,{children:[Hu(20,22,56,24),(0,Q.jsx)(`path`,{d:`M20 22 L76 22 L76 46`,fill:`none`,stroke:`#a9845a`,strokeWidth:`7`,strokeDasharray:`82`,children:(0,Q.jsx)(zu,{on:`stroke-dashoffset`,values:`82;0;0;82`,...n})})]});case`edge`:return(0,Q.jsx)(`path`,{d:`M22 14 L70 14 Q74 14 74 18 L74 44 L22 44 Z`,fill:Ru,stroke:Iu,children:(0,Q.jsx)(zu,{on:`d`,values:`M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z`,...n})});case`move`:case`copy`:return(0,Q.jsxs)(Q.Fragment,{children:[e===`copy`&&Hu(12,22,18,20),(0,Q.jsxs)(`g`,{children:[Hu(12,22,18,20,e===`copy`?`#bcd6ee`:Ru),(0,Q.jsx)(Bu,{values:`0 0;48 0;48 0;0 0`,...n})]}),(0,Q.jsx)(Vu,{path:`24 32;72 32;72 32;24 32`,...n})]});case`rotate`:return(0,Q.jsxs)(`g`,{children:[Hu(30,20,36,16),(0,Q.jsx)(Bu,{type:`rotate`,values:`0 48 28;90 48 28;90 48 28;0 48 28`,...n})]});case`mirror`:return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`path`,{d:`M18 14 L40 22 L40 44 L18 44 Z`,fill:Ru,stroke:Iu}),(0,Q.jsx)(`line`,{x1:`48`,y1:`8`,x2:`48`,y2:`50`,stroke:Lu,strokeDasharray:`4 3`}),(0,Q.jsx)(`path`,{d:`M78 14 L56 22 L56 44 L78 44 Z`,fill:`#bcd6ee`,stroke:Iu,children:(0,Q.jsx)(zu,{on:`opacity`,values:`0;1;1;0`,...n})})]});case`scale`:return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`rect`,{x:`22`,y:`26`,width:`26`,height:`20`,fill:Ru,stroke:Iu,children:[(0,Q.jsx)(zu,{on:`width`,values:`26;52;52;26`,...n}),(0,Q.jsx)(zu,{on:`y`,values:`26;8;8;26`,...n}),(0,Q.jsx)(zu,{on:`height`,values:`20;38;38;20`,...n})]}),(0,Q.jsx)(Vu,{path:`48 26;74 8;74 8;48 26`,...n})]});case`dim`:case`tape`:return(0,Q.jsxs)(Q.Fragment,{children:[Hu(18,30,60,16),(0,Q.jsx)(`line`,{x1:`18`,y1:`20`,x2:`78`,y2:`20`,stroke:Lu,strokeWidth:`1.5`,strokeDasharray:e===`tape`?`4 3`:void 0,children:(0,Q.jsx)(zu,{on:`x2`,values:`18;78;78;18`,...n})}),(0,Q.jsx)(`path`,{d:`M18 15 L18 28 M78 15 L78 28`,stroke:Lu}),(0,Q.jsx)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:Iu,children:`24"`})]});case`section`:return(0,Q.jsxs)(Q.Fragment,{children:[Hu(18,12,60,32),(0,Q.jsx)(`rect`,{x:`38`,y:`12`,width:`18`,height:`12`,fill:`#fff`,stroke:Iu}),(0,Q.jsx)(`rect`,{x:`18`,y:`12`,width:`14`,height:`32`,fill:`#f7f5f1`,opacity:`0.95`,children:(0,Q.jsx)(zu,{on:`width`,values:`0;30;30;0`,...n})}),(0,Q.jsxs)(`line`,{x1:`48`,y1:`6`,x2:`48`,y2:`50`,stroke:`#7a4a2a`,strokeWidth:`2.5`,children:[(0,Q.jsx)(zu,{on:`x1`,values:`18;48;48;18`,...n}),(0,Q.jsx)(zu,{on:`x2`,values:`18;48;48;18`,...n})]})]});case`name`:return(0,Q.jsxs)(Q.Fragment,{children:[Hu(30,24,36,22),(0,Q.jsx)(`rect`,{x:`26`,y:`6`,width:`44`,height:`14`,rx:`3`,fill:`#fff`,stroke:Lu}),(0,Q.jsxs)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:Iu,children:[`Leg`,(0,Q.jsx)(zu,{on:`opacity`,values:`0;1;1;0`,...n})]})]});case`delete`:return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`g`,{children:[Hu(34,18,28,22),(0,Q.jsx)(zu,{on:`opacity`,values:`1;1;0;0;1`,...n})]}),(0,Q.jsx)(Vu,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]})}}function Wu(e){let t=e.still??(typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches);return(0,Q.jsxs)(`div`,{className:`tool-tip`,role:`tooltip`,style:{top:e.top,left:e.left},children:[(0,Q.jsxs)(`div`,{className:`tip-head`,children:[(0,Q.jsx)(`span`,{children:e.label}),e.keyName&&(0,Q.jsx)(`kbd`,{children:e.keyName})]}),(0,Q.jsx)(`svg`,{viewBox:`0 0 96 56`,"aria-hidden":`true`,children:Uu(e.tool,t)}),(0,Q.jsx)(`p`,{children:Fu[e.tool]}),e.more&&(0,Q.jsx)(`p`,{className:`tip-more`,children:e.more})]})}function Gu(e){let[t,n]=(0,X.useState)(!1),r=(0,X.useRef)(null);return(0,X.useEffect)(()=>{if(!t)return;let e=e=>!r.current?.contains(e.target)&&n(!1),i=e=>e.key===`Escape`&&n(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,i),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,i)}},[t]),(0,Q.jsxs)(`div`,{className:`sketch-more`,ref:r,children:[(0,Q.jsx)(`button`,{className:`sketch-more-button${t||e.lit?` on`:``}`,"aria-expanded":t,"aria-haspopup":`menu`,"aria-label":e.label??`More: the view and the Library`,title:e.title??`Reset view, Render, the room, the Library`,onClick:()=>n(!t),children:(0,Q.jsx)(R,{name:`more`,size:20})}),t&&(0,Q.jsxs)(`div`,{className:`sketch-more-menu`,role:`menu`,children:[e.items.map(e=>(0,Q.jsxs)(`button`,{...e.on===void 0?{role:`menuitem`}:{role:`menuitemcheckbox`,"aria-checked":e.on},title:e.title,disabled:e.disabled,onClick:()=>{n(!1),e.run()},children:[e.icon?(0,Q.jsx)(R,{name:e.icon}):(0,Q.jsx)(`span`,{className:`sketch-more-gap`,"aria-hidden":`true`}),(0,Q.jsx)(`span`,{children:e.label}),e.on&&(0,Q.jsx)(R,{name:`check`})]},e.label)),e.note===void 0?(0,Q.jsx)(`p`,{className:`sketch-more-note`,children:`Tap with two fingers to undo, three to redo. Double-tap the model to centre the view there.`}):e.note]})]})}var Ku={select:[4,3],other:[7,7]},qu=`#16191d`,Ju=`#ffffff`;function Yu(e,t,n,r){let i=(i,a)=>`<g transform="translate(${n} ${r}) scale(${t})" fill="none" stroke="${i}" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round">${e}</g>`;return i(Ju,4.5)+i(qu,2)}function Xu(e,t){let n=t.replace(/<!--[\s\S]*?-->/g,``).trim();if(e===`select`){let[e,t]=Ku.select,r=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${Yu(n,1.05,1,1)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(r)}") ${e} ${t}, default`}let[r,i]=Ku.other,a=(e,t)=>`<path d="M${r} 1v12M1 ${i}h12" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`,o=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${a(Ju,3.5)}${a(qu,1.5)}${Yu(n,.7,14,14)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(o)}") ${r} ${i}, crosshair`}var Zu=()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: fine)`).matches;function Qu(e,t,n,r){if(e.reduce((e,t)=>e+t,0)+r*Math.max(0,e.length-1)<=t)return e.length;let i=n,a=0;for(let n of e){if(i+r+n>t)break;i+=r+n,a++}return a}function $u(e,t,n){return e.target.kind===`floor`?{kind:`floor`,by:Math.abs(t)}:n?{kind:`piece`,by:Math.abs(t),why:`ctrl`}:t<0?{kind:`cut`,by:t}:e.piece?{kind:`piece`,by:t,why:`box`}:{kind:`add`,by:t}}function ed(e,t){return e>0&&t!==void 0&&t<0?-e:e}function td(e,t,n){switch(e.kind){case`floor`:return`A new piece on the floor`;case`cut`:return`${n!==void 0&&-e.by>=n-.01?`Cutting a hole through ${t}`:`Cutting into ${t}`} · Ctrl makes a new piece`;case`add`:return`Adding to ${t} · Ctrl makes a new piece`;case`piece`:return e.why===`ctrl`?`A new piece out from ${t} (Ctrl)`:`A new piece out from ${t} · push in instead to cut into it`}}function nd(e,t){let n={u0:Math.max(e.u0,t.u0),v0:Math.max(e.v0,t.v0),u1:Math.min(e.u1,t.u1),v1:Math.min(e.v1,t.v1)};return n.u1-n.u0>=1&&n.v1-n.v0>=1?n:null}function rd(e,t,n,r,i){if(Math.abs(e.at.angle%360)>1e-6)return null;let a=e=>n.side>0?e:e-i;if(n.axis===`z`)return{poly:r.map(t=>({...t,u:t.u+e.at.x,v:t.v+e.at.y})),x:0,y:0,height:i,z:Math.max(0,a(n.at+t))};let o=n.axis===`y`?e.at.x:e.at.y,s=r.map(e=>({...e,u:e.u+o,v:e.v+t})),c=a(n.at+(n.axis===`y`?e.at.y:e.at.x));return{stand:n.axis,poly:s,thick:i,x:n.axis===`x`?c:0,y:n.axis===`y`?c:0,z:0}}function id(e){let t=e,n=new Set;return{get:()=>t,set:e=>{let r=typeof e==`function`?e(t):e;if(!Object.is(r,t)){t=r;for(let e of[...n])e()}},subscribe:e=>(n.add(e),()=>void n.delete(e))}}function ad(e){return(0,X.useSyncExternalStore)(e.subscribe,e.get,e.get)}var od=[`flat`,`front`,`side`],sd=id(`flat`),cd=()=>ad(sd),ld=e=>od[(od.indexOf(e)+1)%od.length],ud=new Set([`line`,`arc`,`rect`,`board`]),dd=e=>e===`front`?`y`:e===`side`?`x`:null;function fd(e){return e===`flat`?`Tab: draw standing up`:`Drawing standing up, facing the ${e===`front`?`front`:`side`} · Tab: ${e===`front`?`facing the side`:`flat on the floor`}`}function pd(e,t,n){let r=n.axis===`y`?t.z:t.x;if(Math.abs(r)<1e-9)return null;let i=(n.at-(n.axis===`y`?e.z:e.x))/r;if(i<=0)return null;let a={x:e.x+t.x*i,y:e.y+t.y*i,z:e.z+t.z*i};return n.axis===`y`?{u:a.x,v:a.y}:{u:a.z,v:a.y}}function md(e,t){return e.axis===`y`?{x:t.u,y:t.v,z:e.at}:{x:e.at,y:t.v,z:t.u}}var hd={on:!1},gd=e=>{hd.on=e.pointerType===`touch`},_d=()=>hd.on?20:8,vd=e=>hd.on?e*2:e;function yd(e,t){return!!t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>(e.pointerType===`touch`?12:4)}var bd=new Set([`box`,`line`,`arc`,`rect`,`circle`,`push`,`offset`,`follow`,`edge`,`move`,`rotate`,`copy`,`mirror`,`scale`,`dim`,`tape`,`section`,`delete`]);function xd(e){return e&&bd.has(e)?{ONE:null,TWO:Ct.DOLLY_ROTATE}:{ONE:Ct.ROTATE,TWO:Ct.DOLLY_PAN}}var Sd=[`ArrowRight`,`red`,`Hold it to red (width)`,`arrowRight`],Cd=[`ArrowLeft`,`green`,`Hold it to green (depth)`,`back`],wd=[`ArrowUp`,`blue`,`Hold it to blue (up)`,`arrowUp`],Td=[`⌀`,`⌀ across`,`A diameter: ⌀3`];function Ed(e){return!!e&&!Dd.has(e)}var Dd=new Set([`select`,`delete`,`dim`,`name`]);function Od(e){switch(e){case`line`:case`arc`:return[Sd,Cd,wd,[`a`,`arc / line`,`Switch between arcs and straight sides`]];case`circle`:return[Td];case`follow`:return[[`d`,`⌀ rod`,`A round rod: d1`]];case`edge`:return[[`c`,`c chamfer`,`c1/4: a chamfer instead of a round-over`]];case`move`:return[Sd,Cd,[`Control`,`Copy`,`Move a copy instead`]];case`mirror`:return[Sd,Cd,wd,[`Control`,`Copy`,`A mirrored copy`]];case`scale`:return[[`ArrowRight`,`wide`,`Only wider or narrower`,`arrowRight`],[`ArrowLeft`,`deep`,`Only deeper or shallower`,`back`],[`ArrowUp`,`tall`,`Only taller or shorter`,`arrowUp`]];default:return[]}}var kd=e=>!!e.asText;function Ad(e=550,t=(e,t)=>window.setTimeout(e,t),n=e=>window.clearTimeout(e)){let r=null,i=null,a=!1,o=()=>{r!==null&&n(r),r=null};return{down(n,s){o(),a=!1,i={x:n.clientX,y:n.clientY},r=t(()=>{r=null,a=s()},e)},move(e){r!==null&&yd(e,i)&&o()},take(){o(),a=!0},cancel:o,pending:()=>r!==null,up(){o();let e=a;return a=!1,e}}}var jd=id(null);function Md(e,t){return e.find(e=>e.id===t)??e[0]??null}var Nd={z:[`x`,`y`],y:[`x`,`z`],x:[`y`,`z`]},Pd=2;function Fd(e){return e===`front`?{normal:`y`,side:1}:e===`side`?{normal:`x`,side:1}:{normal:`z`,side:1}}function Id(e,t,n){let[r,i]=Nd[n],a=t[r]-e[r],o=t[i]-e[i],s=Math.abs(Math.atan2(o,a)*180/Math.PI);if(Math.min(s%90,90-s%90)>Pd)return t;let c=Math.abs(a)>=Math.abs(o);return{...t,[r]:c?t[r]:e[r],[i]:c?e[i]:t[i]}}function Ld(e,t,n,r){let[i,a]=Nd[r],o=t[i]-e[i],s=t[a]-e[a],c=Math.hypot(o,s)||1,[l,u]=Math.hypot(o,s)<1e-9?[1,0]:[o/c,s/c];return{...e,[i]:e[i]+l*n,[a]:e[a]+u*n}}function Rd(e,t,n,r,i){let[a,o]=Nd[n.normal],s=t[a]-e[a],c=t[o]-e[o],l=Math.hypot(s,c);if(l<1)return null;let u=n.side*(i?-1:1),d=-c/l*u*r,f=s/l*u*r,p=e=>({...e,[a]:e[a]+d,[o]:e[o]+f});return[e,t,p(t),p(e)]}function zd(e){let t=null,n=null,r=``,i=!1,a={x:60,y:60},o=()=>e.stock(),s=s=>{let c=o();if(!c)return e.show(null,{mouse:a,text:`No stock to draw with`,sub:`Add a board width to a material in the materials list`});let l=`${c.short} · ${e.format(c.thickness)} × ${e.format(c.width)}${c.guess?` (sizes not measured yet)`:``}`;if(!t)return e.show(null,{mouse:a,text:`Click where the ${c.short} starts`,sub:l});let u=n?Rd(t.at,n,t.flat,c.width,i):null,d=n?Math.hypot(n.x-t.at.x,n.y-t.at.y,n.z-t.at.z):0;if(r)return e.show(u,{mouse:a,text:`${r}▏ Enter`,sub:s??`a ${c.short} that long (length, or length,width)`});e.show(u,{mouse:a,text:d>=1?e.format(d):l,sub:s??`${c.short} · click where it ends, or type its length · Ctrl: the other side of the line`})},c=()=>{t=n=null,r=``,i=!1,e.show(null,null)},l=(n,r)=>{let a=o();if(!a||!t)return`Pick the stock first.`;let s=Lr(t.at,n,t.flat,{thickness:a.thickness,width:r??a.width},i);return typeof s==`string`?s:(e.run({name:`design.board`,inputs:{roomId:e.roomId(),stockId:a.id,a:t.at,b:n,normal:t.flat.normal,side:t.flat.side,...i?{flip:!0}:{},...r===void 0?{}:{width:r}}}),null)},u=n=>{if(!t)return null;let r=t.flat.normal,i=e.spot(n),a=i&&Math.abs(i.at[r]-t.at[r])<.5?i.at:null,o=a??e.onFlat(n,t.at,r);return o?a?o:Id(t.at,o,r):null};return{reset:c,active:()=>!!t,move(r){if(a=e.mouse(r),!t)return e.spot(r),s();n=u(r)??n,s()},click(i){if(a=e.mouse(i),!o())return s();if(!t){let o=e.spot(i);return o?o.face?(t={at:o.at,flat:o.face===`floor`?Fd(e.plane()):o.face},n=null,r=``,s()):e.show(null,{mouse:a,text:`Not a flat, square face`,sub:`Start the board on the floor or on a flat face`}):void 0}let d=u(i)??n;if(!d)return;let f=l(d);if(f)return s(f);c()},key(a){if(!t)return!1;let o=a.target;if(o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.isContentEditable))return!1;let u=()=>(a.preventDefault(),a.stopPropagation(),!0);if(a.key===`Control`)return i=!i,s(),u();if(a.ctrlKey||a.metaKey||a.altKey)return!1;if(a.key===`Escape`)return c(),u();if(a.key===`Backspace`)return r=r.slice(0,-1),s(),u();if(a.key===`Enter`){if(!r.trim())return!1;let[i,a]=r.split(`,`),o=e.read(i.trim());if(!o.ok||!(o.mm>0))return s(o.ok?`How long?`:o.error),u();let d;if(a!==void 0&&a.trim()){let t=e.read(a.trim());if(!t.ok||!(t.mm>0))return s(t.ok?`How wide?`:t.error),u();d=t.mm}let f=l(Ld(t.at,n??t.at,o.mm,t.flat.normal),d);return f?(r=``,s(f),u()):(c(),u())}return a.key.length===1&&(kd(a)||(r?/^[\d.,/ "'\-+()*mcin]$/.test(a.key):/^[\d.]$/.test(a.key)))?(r+=a.key,s(),u()):!1}}}var Bd=[{mode:`end`,label:`End`,words:`Miter or bevel an end`},{mode:`taper`,label:`Taper`,words:`Taper a leg or a side`},{mode:`lean`,label:`Lean`,words:`Set a piece leaning`}],Vd=id(`end`);function Hd(e){let t=/^\s*(b(?:evel)?|m(?:itre|iter)?)?\s*(\d+(?:\.\d+)?)\s*°?\s*$/i.exec(e);if(!t)return null;let n=Number(t[2]);return n>0?{how:t[1]&&/^b/i.test(t[1])?`bevel`:`miter`,deg:n}:null}function Ud(e,t,n){let[r]=kn(e.axis),i=e.rect;return n===r?t.u>=(i.u0+i.u1)/2?1:-1:t.v>=(i.v0+i.v1)/2?1:-1}function Wd(e,t){let n=Un(Qn(e.steps));if(!n)return null;let[r,i]=kn(t),a=e=>n[`${e}1`]-n[`${e}0`];return a(r)>=a(i)?{miter:r,bevel:i}:{miter:i,bevel:r}}function Gd(e){let t=Un(Qn(e.steps));if(!t)return null;let n=[`x`,`y`,`z`].slice().sort((e,n)=>t[`${n}1`]-t[`${n}0`]-(t[`${e}1`]-t[`${e}0`]))[0];return{along:n,sides:[`x`,`y`,`z`].filter(e=>e!==n).flatMap(e=>[{axis:e,side:1},{axis:e,side:-1}])}}function Kd(e,t,n){let r=e.angle*Math.PI/180,i=n.x-t.x,a=n.y-t.y,o=i*Math.cos(r)+a*Math.sin(r),s=-i*Math.sin(r)+a*Math.cos(r),c=n.z-t.z,l=Math.abs(o)>=Math.abs(s)?`x`:`y`,u=l===`x`?o:s;return c<=1||Math.abs(u)<.5?null:{toward:l,deg:Math.round(Math.atan2(u,c)*180/Math.PI*100)/100}}function qd(e,t){let{rayAt:n,targetAt:r,pointOn:i,toWorld:a,toScreen:o,snapSpot:s,designNow:c,readLen:l}=e,{renderer:u,sketchNow:d,toolNow:f,runNow:p,roomNow:m,pickRef:h,setHint:g,setCarryInfo:_}=t,v=()=>d.current&&f.current===`angle`,y=``,b={x:60,y:60},x=null,S=null,C=null,w=e=>{let t=u.domElement.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},T=e=>{let t=n(e),a=r(t);if(a===`curved`||a===`blocked`||a.kind!==`face`)return null;let o=i(t,a);return o?{target:a,q:o}:null},E=e=>{let t=e.face.rect;return[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].flatMap(([t,n])=>{let r=a(e,{u:t,v:n});return r?[o(r)]:[]})},D=e=>g(e?{marker:null,guides:[],path:{pts:E(e),rubber:null,closed:!0}}:null),O=(e,t)=>_({mouse:b,text:e,...t?{sub:t}:{}}),k=()=>{x=S=C=null,y=``,g(null),_(null)},A=e=>p.current?.(e),j=e=>c(e)??null,M=()=>{let e=Vd.get();if(e===`end`){let e=Hd(y);return e?`a ${e.how===`miter`?`miter`:`bevel`} of ${e.deg}°`:`45 for a miter, b45 for a bevel`}return e===`taper`?`where it starts (from the top), then the size at the foot: 6,3/4`:`degrees from upright`};return{angling:v,reset:k,move(e){b=w(e);let t=Vd.get();if(t===`lean`){if(!C){let t=T(e);return D(t?.target??null),O(t?`Click the piece at its foot`:`Click a piece at its foot`,`then the point its top leans to`)}let t=s(e),n=j(C.designId),r=t&&n?Kd(n.at,C.foot,t.at):null;return t&&(C.toward={x:t.at.x,y:t.at.y}),O(y?`${y}▏ Enter`:r?`${Math.abs(r.deg)}°`:`Move to where the top leans`,y?M():`click there, or type the degrees and Enter`)}if(x||S&&y)return;let n=T(e);if(t===`end`)return D(n?.target??null),O(n?`Click this end`:`Click the end of a piece`,`then type the angle: 45 for a miter, b45 for a bevel`);S&&n&&n.target.designId===S.designId?D(n.target):D(n?.target??null),O(S?`${S.faces.length} side${S.faces.length===1?``:`s`} picked`:n?`Click a side to taper`:`Click a side of a piece`,S?`click another side (A: all four), then type where it starts and the foot size: 6,3/4`:`then more sides, then 6,3/4 and Enter`)},click(e){b=w(e);let t=Vd.get();if(t===`lean`){if(!C){let t=T(e),n=s(e);return!t||!n?void 0:(C={designId:t.target.designId,foot:n.at,toward:{x:n.at.x,y:n.at.y}},y=``,h.current({designId:t.target.designId,face:null}),O(`Now the point its top leans to`,`click it, or type the degrees and Enter`))}let t=s(e),n=j(C.designId),r=t&&n?Kd(n.at,C.foot,t.at):null;return r?(A({name:`design.lean`,inputs:{roomId:m.current,designId:C.designId,...r}}),k()):O(`Pick a point higher up and to one side`,`the top leans toward it`)}let n=T(e);if(!n)return;if(t===`end`)return x=n,y=``,h.current({designId:n.target.designId,face:null}),D(n.target),O(`Type the angle and Enter`,`45 for a miter, b45 for a bevel · the half you clicked keeps the long point`);let r={axis:n.target.face.axis,side:n.target.face.side};S&&S.designId===n.target.designId||(S={designId:n.target.designId,faces:[],last:n.target});let i=S.faces.findIndex(e=>e.axis===r.axis&&e.side===r.side);i>=0?S.faces.splice(i,1):S.faces.push(r),S.last=n.target,h.current({designId:n.target.designId,face:null}),D(n.target),O(`${S.faces.length} side${S.faces.length===1?``:`s`} picked`,`click another side (A: all four), then type where it starts and the foot size: 6,3/4`)},key(e){if(!v()||!x&&!S&&!C)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable)||e.ctrlKey||e.metaKey||e.altKey)return!1;let n=()=>(e.preventDefault(),e.stopPropagation(),!0);if(e.key===`Escape`)return k(),n();if(e.key===`Backspace`)return y=y.slice(0,-1),O(`${y}▏ Enter`,M()),n();if(S&&!y&&(e.key===`a`||e.key===`A`)){let e=j(S.designId),t=e?Gd(e):null;return t&&(S.faces=t.sides),O(`All 4 sides picked`,`type where it starts and the foot size: 6,3/4`),n()}if(e.key===`Enter`){if(!y.trim())return!1;let e=e=>(O(`${y}▏ Enter`,e),n());if(x){let t=Hd(y);if(!t)return e(`Type the angle: 45 for a miter, b45 for a bevel`);let r=j(x.target.designId),i=r?Wd(r,x.target.face.axis):null;if(!i)return e(`That piece is gone`);let a=t.how===`miter`?i.miter:i.bevel;return A({name:`design.angleEnd`,inputs:{roomId:m.current,designId:x.target.designId,axis:x.target.face.axis,side:x.target.face.side,how:t.how,deg:t.deg,across:a,long:Ud(x.target.face,x.q,a)}}),k(),n()}if(S){let[t,r]=y.split(`,`),i=t===void 0?null:l(t.trim()),a=r===void 0?null:l(r.trim());return!i?.ok||!a?.ok?e(`Where it starts, then the foot size: 6,3/4`):S.faces.length?(A({name:`design.taper`,inputs:{roomId:m.current,designId:S.designId,faces:S.faces,start:i.mm,size:a.mm}}),k(),n()):e(`Click the sides to taper first`)}if(C){let t=Number(y.replace(/°/g,``));if(!Number.isFinite(t)||t===0)return e(`Degrees from upright: 15`);let r=j(C.designId),i=r?Kd(r.at,C.foot,{...C.toward,z:C.foot.z+1e3}):null,a=i?.toward??`x`,o=i&&Math.sign(i.deg)||1;return A({name:`design.lean`,inputs:{roomId:m.current,designId:C.designId,toward:a,deg:o*Math.abs(t)}}),k(),n()}}return e.key.length===1&&(kd(e)||/^[\d.,/ "'\-+()bevlmitr°]$/i.test(e.key))?(y+=e.key,O(`${y}▏ Enter`,M()),n()):!1}}}var Jd=new Set([`select`,`move`,`copy`,`rotate`,`delete`]);function Yd(e){let t=[];for(let n of e){let e=n.object.userData.designId;typeof e==`string`&&!t.some(t=>t.id===e)&&t.push({id:e,hit:n})}return t}function Xd(e=4){let t=null,n=[],r=0,i=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);return{over(a,o,s){let c=!t||Math.hypot(a-t.x,o-t.y)>e;(c||!i(s,n))&&(r=0),c&&(t={x:a,y:o}),n=s},next(){n.length&&(r=(r+1)%n.length)},chosen:()=>n[r]??null,place:()=>({index:r,count:n.length}),click(a,o,s,c){return t&&Math.hypot(a-t.x,o-t.y)<=e&&i(s,n)&&c!==null&&c===n[r]?this.next():this.over(a,o,s),n[r]??null}}}var Zd=id(null);function Qd(e,t){let n={select:`${t.name} · click to pick it`,move:`Move: ${t.name} · press on it to grab it`,copy:`Copy: ${t.name} · press on it to grab a copy`,rotate:`Rotate: ${t.name} · click it to turn it`,delete:`Delete: ${t.name} · click to take it away`},r=t.count>1?` · click again or Tab: the one behind it (${t.index+1} of ${t.count})`:``;return`${n[e]??t.name}${r}.`}var $d=id(null);function ef(e,t,n){let r={corner:`corner`,midpoint:`middle of an edge`,center:`center`,edge:`edge`},i=e?r[e]??`point`:`point`;return t===`edge`?`${i[0].toUpperCase()}${i.slice(1)} onto ${n}'s edge`:`${i[0].toUpperCase()}${i.slice(1)} to ${n}'s ${r[t]??t}`}function tf(e){let[t,i]=(0,X.useState)(ve);(0,X.useEffect)(()=>{if(e.dockable!==void 0||typeof window>`u`||!window.matchMedia)return;let t=window.matchMedia(P),n=()=>i(t.matches);return t.addEventListener?.(`change`,n),()=>t.removeEventListener?.(`change`,n)},[e.dockable]);let a=(e.dockable??t)&&!e.touch&&!e.phone,[o,s]=(0,X.useState)(te),c=e=>(s(e),ye(e)),[l,u]=(0,X.useState)(null),[d,f]=(0,X.useState)(null),p=(0,X.useRef)(null),m=()=>{let e=p.current,t=e?.closest(`.room-3d`);if(!e||!t)return null;let n=t.getBoundingClientRect(),r=e.querySelector(`.sketch-tool-bar`).getBoundingClientRect();return{room:t,a:n,at:{x:r.left-n.left,y:r.top-n.top},view:{w:n.width,h:n.height},bar:{w:r.width,h:r.height}}};(0,X.useEffect)(()=>{let e=p.current?.closest(`.room-3d`);if(e)return a?e.dataset.toolDock=o.kind:delete e.dataset.toolDock,()=>void delete e.dataset.toolDock},[a,o.kind]),(0,X.useEffect)(()=>{if(!a||o.kind!==`float`)return;let e=p.current?.closest(`.room-3d`);if(!e||typeof ResizeObserver>`u`)return;let t=()=>{let e=m();e&&s(t=>ce(t,e.view,e.bar))},n=new ResizeObserver(t);return n.observe(e),t(),()=>n.disconnect()},[a,o.kind]),(0,X.useEffect)(()=>{let e=()=>s(te());return window.addEventListener(pe,e),()=>window.removeEventListener(pe,e)},[]),(0,X.useEffect)(()=>{if(!l)return;let e=e=>!e.target?.closest?.(`.dock-menu`)&&u(null),t=e=>e.key===`Escape`&&u(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t)}},[l]);let g=e=>{if(u(null),e!==`float`)return c({kind:e});let t=m();c(t?ce({kind:`float`,x:t.at.x+(o.kind===`right`?-40:40),y:t.at.y+40},t.view,t.bar):{kind:`float`,x:60,y:80})},_=e=>{if(e.button!==0)return;e.preventDefault(),e.stopPropagation();let t=m(),n=p.current;if(!t||!n)return;let r=e.currentTarget;r.setPointerCapture?.(e.pointerId);let i={x:e.clientX-t.a.left-t.at.x,y:e.clientY-t.a.top-t.at.y},a=null,o=!1,s=e=>({pointer:{x:e.clientX-t.a.left,y:e.clientY-t.a.top},corner:{x:e.clientX-t.a.left-i.x,y:e.clientY-t.a.top-i.y}}),l=e=>{e.stopPropagation();let r=s(e);if(!o&&Math.hypot(r.pointer.x-i.x-t.at.x,r.pointer.y-i.y-t.at.y)<3)return;o=!0,n.classList.add(`dragging`),n.style.left=r.corner.x+`px`,n.style.top=r.corner.y+`px`;let c=M(r.pointer,r.corner,t.view,t.bar),l=c.kind===`float`?null:c.kind;l!==a&&f(a=l)},u=e=>{if(r.removeEventListener(`pointermove`,l),r.removeEventListener(`pointerup`,u),r.removeEventListener(`pointercancel`,u),n.classList.remove(`dragging`),n.style.left=``,n.style.top=``,f(null),!o||e.type===`pointercancel`)return;let i=s(e);c(M(i.pointer,i.corner,t.view,t.bar))};r.addEventListener(`pointermove`,l),r.addEventListener(`pointerup`,u),r.addEventListener(`pointercancel`,u)},v=e=>{if(e.key===`Enter`||e.key===` `||e.key===`ContextMenu`||e.key===`F10`&&e.shiftKey){e.preventDefault(),e.stopPropagation();let t=e.currentTarget.getBoundingClientRect();return u({x:t.left,y:t.bottom+4})}let t=m(),n=t&&me(o,t.at,e.key,e.shiftKey);n&&t&&(e.preventDefault(),e.stopPropagation(),c(ce(n,t.view,t.bar)))},y=e=>{a&&(e.preventDefault(),u({x:e.clientX,y:e.clientY}))},[b,x]=(0,X.useState)(!1),[S,w]=(0,X.useState)(!1),[T,E]=(0,X.useState)(()=>se(!!e.touch,!!e.phone)),[D,O]=(0,X.useState)(()=>df(lf)),[k,A]=(0,X.useState)(()=>df(uf)),j=e=>(O(e),ff(lf,e)),N=e=>(A(e),ff(uf,e)),[ee,ne]=(0,X.useState)(!1),[re,F]=(0,X.useState)(null),ie=h(),ae=(0,X.useRef)(null),[oe,le]=(0,X.useState)(null),ue=(0,X.useRef)(null),de=()=>{ue.current!==null&&window.clearTimeout(ue.current),ue.current=null,le(null)};(0,X.useEffect)(()=>de,[]);let fe=(e,t)=>{de();let n=t.closest(`.sketch-tools`);if(!n)return;let r=t.getBoundingClientRect(),i=n.getBoundingClientRect(),a=n.classList.contains(`dock-top`),o=n.classList.contains(`dock-right`);ue.current=window.setTimeout(()=>le(a?{tool:e,top:r.bottom-i.top+8,left:Math.max(0,r.left-i.left)}:{tool:e,top:Math.max(0,r.top-i.top-24),left:o?Math.max(0,r.left-i.left-250):r.right-i.left+10}),350)},he=(t,n=!1)=>{E(t),ne(n),e.onTool(t);let r=e.draft?.b&&!e.draft.offset&&e.draft.target.kind===`face`;t!==T&&!(t===`push`&&r)&&e.setDraft(null)};(0,X.useEffect)(()=>{if(!re)return;let e=()=>F(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[re]);let ge=(e,t,n)=>F({tool:e,x:t,y:n});(0,X.useEffect)(()=>{if(e.touch||!Zu())return;let t=null,n=()=>{t=p.current?.closest(`.room-3d`)?.querySelector(`canvas`)??null;let e=p.current?.querySelectorAll(`.sketch-tool-bar .sketch-icon svg`)[I.findIndex(e=>e.id===T)];t&&e&&(t.style.cursor=Xu(T,e.innerHTML))};n();let r=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(r),t&&(t.style.cursor=``)}},[T,e.touch]);let _e=(0,X.useRef)(he);_e.current=he,(0,X.useEffect)(()=>{e.registerPick?.(e=>_e.current(e))},[]);let[L,xe]=(0,X.useState)({width:Cr(36),depth:Cr(24),height:Cr(30)}),[Se,Ce]=(0,X.useState)(Cr(12)),[we,Te]=(0,X.useState)(1),[B,Ee]=(0,X.useState)(!0),[De,Oe]=(0,X.useState)(null),[ke,Ae]=(0,X.useState)(``),V=e.picked,je=V?{roomId:e.roomId,designId:V.id}:null,Me=(t,n,i)=>(0,Q.jsx)(r,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:i}),Ne=V?Un(Qn(V.steps)):null,Pe=Ne?B?Ne.x1-Ne.x0:Ne.y1-Ne.y0:0,Fe=De??Pe,H=(t,n)=>je&&V&&e.run({name:`design.move`,inputs:{...je,x:V.at.x+t,y:V.at.y+n}}),Ie=a&&o.kind===`top`,[U,Le]=(0,X.useState)(null),W=(0,X.useRef)(null),Re=I.length+1+ +!!e.dims?.length,ze=(0,X.useRef)(`${Ie} ${Re}`);(0,X.useLayoutEffect)(()=>{ze.current!==`${Ie} ${Re}`&&(ze.current=`${Ie} ${Re}`,Le(null))},[Ie,Re]),(0,X.useEffect)(()=>{let e=p.current;if(!Ie||!e||typeof ResizeObserver>`u`)return;let t=e.clientWidth,n=new ResizeObserver(()=>{e.clientWidth!==t&&(t=e.clientWidth,Le(null))});return n.observe(e),()=>n.disconnect()},[Ie,Re]),(0,X.useLayoutEffect)(()=>{let e=W.current;if(!Ie||U!==null||!e)return;let t=[...e.querySelectorAll(`:scope > [data-row]`)],n=getComputedStyle(e),r=parseFloat(n.columnGap)||0,i=e.querySelector(`:scope > .tool-grip`),a=e.clientWidth-(parseFloat(n.paddingLeft)||0)-(parseFloat(n.paddingRight)||0)-(i?i.offsetWidth+r:0);Le(Qu(t.map(e=>e.offsetWidth),a,pf,r))},[Ie,U]);let G=e=>Ie&&U!==null&&e>=U,Be=Ie&&U!==null&&U<Re?[...I.map((e,t)=>({t:e,i:t})).filter(({i:e})=>e>=U).map(({t:e})=>({label:z[e.id]?`${e.label} (${z[e.id]})`:e.label,icon:e.icon,on:T===e.id,disabled:e.needs&&!V,title:e.tip,run:()=>he(e.id)})),...I.length>=U?[{label:`Sizes`,icon:`sizes`,on:b,title:`Named sizes: leg = 28, then type leg wherever a size goes`,run:()=>(x(!b),w(!1))}]:[],...e.dims?.length&&I.length+1>=U?[{label:`Dims (${e.dims.length})`,icon:`dims`,on:S,title:`The dimensions on the model`,run:()=>(w(!S),x(!1))}]:[]]:[],Ve=V?.component?e.designs.filter(e=>e.component===V.component).length:1,He=cd(),Ue=ad(Zd),We=ad($d),Ge=rf(T,e.draft,V,Ve,e.touch,He,Ue,We),Ke=ee||T===`name`;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`div`,{ref:p,className:`sketch-tools${a?` dock-${o.kind}`:``}`,style:a&&o.kind===`float`?{left:o.x,top:o.y}:void 0,children:[(0,Q.jsx)(cf,{phone:e.phone,end:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`button`,{className:`sketch-hint-button${k?` on`:``}`,"aria-pressed":k,"aria-label":`What to do next`,title:k?`Hide what to do next`:`What to do next`,onClick:()=>N(!k),children:(0,Q.jsx)(R,{name:`guess`,size:18})}),(0,Q.jsx)(`button`,{className:`sketch-rows-button`,"aria-expanded":D,"aria-label":D?`Fold the tools to one row`:`Show all the tools`,title:D?`Fold the tools to one row`:`Show all the tools`,onClick:()=>j(!D),children:(0,Q.jsx)(R,{name:D?`up`:`down`,size:18})}),!!e.more?.length&&(0,Q.jsx)(Gu,{items:e.more}),e.onDone&&(0,Q.jsx)(`button`,{className:`sketch-done`,onClick:e.onDone,title:`Back to the room and its cabinets`,children:`Done`})]}),children:(0,Q.jsxs)(`div`,{ref:W,className:`sketch-tool-bar${e.phone&&D?` rows`:``}`,role:`toolbar`,"aria-label":`Sketchpad tools`,...a?{"aria-orientation":o.kind===`top`?`horizontal`:`vertical`,onContextMenu:e=>e.target===e.currentTarget&&y(e)}:{},children:[a&&(0,Q.jsx)(`button`,{className:`tool-grip`,"aria-label":`Move the tool bar`,"aria-haspopup":`menu`,"aria-expanded":!!l,title:`Drag to move the tool bar; drop it by the left, right or top edge to dock it there. Arrow keys nudge it; right-click or Enter for Dock left, right, top or Float`,onPointerDown:_,onKeyDown:v,onContextMenu:y,children:(0,Q.jsx)(R,{name:`grip`,size:16})}),I.filter(t=>!e.phone||t.id!==`board`&&t.id!==`angle`).map((e,t)=>(0,Q.jsxs)(`button`,{className:T===e.id?`on`:``,"aria-pressed":T===e.id,disabled:e.needs&&!V,onClick:()=>(de(),he(e.id)),onPointerEnter:t=>t.pointerType===`mouse`&&fe(e.id,t.currentTarget),onContextMenu:t=>{t.preventDefault(),de(),ge(e.id,t.clientX,t.clientY)},onPointerDown:t=>{if(t.pointerType!==`touch`)return;let{clientX:n,clientY:r}=t;ae.current=window.setTimeout(()=>ge(e.id,n,r),550)},onPointerUp:()=>ae.current!==null&&(window.clearTimeout(ae.current),ae.current=null),onPointerLeave:()=>{de(),ae.current!==null&&(window.clearTimeout(ae.current),ae.current=null)},"aria-description":e.tip,"data-row":``,hidden:G(t),children:[(0,Q.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Q.jsx)(R,{name:e.icon,size:20})}),(0,Q.jsx)(`span`,{className:`sketch-label`,children:e.label}),z[e.id]&&(0,Q.jsx)(`kbd`,{className:`sketch-key`,"aria-label":`key ${z[e.id]}`,children:z[e.id]})]},e.id)),(0,Q.jsxs)(`button`,{className:`sketch-sizes-button${b?` on`:``}`,"aria-pressed":b,onClick:()=>(x(!b),w(!1)),title:`Named sizes: leg = 28, then type leg wherever a size goes`,"data-row":``,hidden:G(I.length),children:[(0,Q.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Q.jsx)(R,{name:`sizes`,size:20})}),(0,Q.jsxs)(`span`,{className:`sketch-label`,children:[`Sizes`,e.sizes?.length?` (${e.sizes.length})`:``]})]}),!!e.dims?.length&&(0,Q.jsxs)(`button`,{className:`sketch-sizes-button${S?` on`:``}`,"aria-pressed":S,onClick:()=>(w(!S),x(!1)),title:`The dimensions on the model: what each reads; take one away`,"data-row":``,hidden:G(I.length+1),children:[(0,Q.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Q.jsx)(R,{name:`dims`,size:20})}),(0,Q.jsxs)(`span`,{className:`sketch-label`,children:[`Dims (`,e.dims.length,`)`]})]}),Be.length>0&&(0,Q.jsx)(Gu,{items:Be,label:`More tools`,title:`More tools: ${Be.map(e=>e.label.replace(/ \([^)]*\)$/,``)).join(`, `)}`,lit:Be.some(e=>e.on),note:null})]})}),(!e.phone||k)&&(0,Q.jsxs)(`p`,{className:`sketch-hint`,children:[(0,Q.jsx)(`strong`,{children:I.find(e=>e.id===T)?.label??``}),` `,Ge,e.phone&&(0,Q.jsx)(`button`,{className:`sketch-hint-close`,"aria-label":`Close the hint`,title:`Close (the ? brings it back)`,onClick:()=>N(!1),children:(0,Q.jsx)(R,{name:`close`,size:14})})]}),e.below,d&&(0,Q.jsx)(`div`,{className:`dock-landing ${d}`,"aria-hidden":`true`}),l&&(0,Q.jsxs)(`div`,{className:`sketch-menu dock-menu`,role:`menu`,"aria-label":`Where the tool bar goes`,style:{position:`fixed`,left:l.x,top:l.y},children:[n.map(e=>(0,Q.jsx)(`button`,{role:`menuitemradio`,"aria-checked":o.kind===e.kind,onClick:()=>g(e.kind),children:e.label},e.kind)),(0,Q.jsx)(`button`,{role:`menuitem`,className:`line`,onClick:()=>(u(null),c(be)),children:`Put the tool bar back`})]}),oe&&!re&&(()=>{let t=I.find(e=>e.id===oe.tool),n=[t.needs&&!V?`Pick a shape first.`:``,nf.has(t.id)?`${e.touch?`Press and hold`:`Right-click`}: Enter dimensions.`:``].filter(Boolean).join(` `);return(0,Q.jsx)(Wu,{tool:t.id,label:t.label,keyName:z[t.id],top:oe.top,left:oe.left,more:n||void 0})})(),S&&(0,Q.jsx)(Pu,{dims:e.dims??[],onRemove:t=>e.run({name:`dim.remove`,inputs:{roomId:e.roomId,dimId:t}}),onClose:()=>w(!1)}),b&&(0,Q.jsx)(Nu,{sizes:e.sizes??[],display:e.display,inputUnit:e.inputUnit,run:e.run,onClose:()=>x(!1)}),re&&(0,Q.jsxs)(`div`,{className:`sketch-menu`,role:`menu`,style:{left:re.x,top:re.y},onPointerDown:e=>e.stopPropagation(),children:[nf.has(re.tool)&&(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>{he(re.tool,!0),F(null)},children:`Enter dimensions…`}),re.tool===T&&ee&&(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>(ne(!1),F(null)),children:`Hide dimensions`}),(0,Q.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":ie,className:`line`,onClick:()=>(C(ie).run(),F(null)),children:C(ie).label.replace(`✓ `,``)}),re.tool===`tape`&&(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.run({name:`guide.clear`,inputs:{roomId:e.roomId}}),F(null)),children:`Take away the guide lines`}),!nf.has(re.tool)&&re.tool!==`tape`&&(0,Q.jsx)(`span`,{className:`muted small`,children:`No dimensions for this one: just use it.`})]}),T===`board`&&!e.phone&&!b&&!S&&(0,Q.jsx)(sf,{stock:e.stock??[],display:e.display}),T===`angle`&&!e.phone&&!b&&!S&&(0,Q.jsx)(of,{}),Ke&&!b&&!S&&(0,Q.jsxs)(`div`,{className:`sketch-tool-panel`,children:[ee&&(0,Q.jsx)(`button`,{className:`link sketch-card-close`,onClick:()=>ne(!1),title:`Hide the dimensions (${e.touch?`press and hold`:`right-click`} the tool to bring them back)`,children:`Hide`}),T===`select`&&(0,Q.jsx)(`p`,{className:`muted small`,children:V?`${V.name} is picked. Click a face of it to push or pull, or another shape to pick it.`:`Click a shape to pick it.`}),T===`box`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`strong`,{children:`A new box`}),Me(`Width`,L.width,e=>xe({...L,width:e})),Me(`Depth`,L.depth,e=>xe({...L,depth:e})),Me(`Height`,L.height,e=>xe({...L,height:e})),(0,Q.jsx)(`button`,{className:`primary`,onClick:()=>e.onNewBox(L.width,L.depth,L.height),children:`Draw it`}),(0,Q.jsx)(`p`,{className:`muted small`,children:`It stands in the room; Move puts it where you want it.`})]}),T===`rect`&&!e.draft&&ee&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`strong`,{children:`A box of exact size`}),Me(`Width`,L.width,e=>xe({...L,width:e})),Me(`Depth`,L.depth,e=>xe({...L,depth:e})),Me(`Height`,L.height,e=>xe({...L,height:e})),(0,Q.jsx)(`button`,{className:`primary`,onClick:()=>e.onNewBox(L.width,L.depth,L.height),children:`Make it`}),(0,Q.jsx)(`p`,{className:`muted small`,children:`Or draw on a face or the floor and type the size: 12,6 Enter.`})]}),T===`circle`&&!e.draft&&ee&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`strong`,{children:`A cylinder of exact size`}),Me(`Diameter`,L.width,e=>xe({...L,width:e})),Me(`Height`,L.height,e=>xe({...L,height:e})),(0,Q.jsx)(`button`,{className:`primary`,onClick:()=>e.onNewBox(L.width,L.width,L.height,!0),children:`Make it`}),(0,Q.jsx)(`p`,{className:`muted small`,children:`Or click a face for the center and type the diameter: 3 Enter.`})]}),T===`rect`&&(e.draft||!ee)&&(0,Q.jsx)(Du,{roomId:e.roomId,draft:e.draft,designs:e.designs,display:e.display,inputUnit:e.inputUnit,run:e.run,setDraft:e.setDraft,onAddAt:e.onAddAt,onPushed:e.onPushed}),T===`line`&&(0,Q.jsx)(Mu,{roomId:e.roomId,draft:e.draft,designs:e.designs,display:e.display,inputUnit:e.inputUnit,run:e.run,setDraft:e.setDraft,onAddShape:e.onAddShape,onPushed:e.onPushed}),T===`circle`&&(e.draft||!ee)&&(0,Q.jsx)(ju,{roomId:e.roomId,draft:e.draft,designs:e.designs,display:e.display,inputUnit:e.inputUnit,run:e.run,setDraft:e.setDraft,onAddAt:e.onAddAt,onPushed:e.onPushed}),T===`push`&&(0,Q.jsx)(`p`,{className:`muted small`,children:V?`Click a face of ${V.name} in 3D. Its card on the right pushes it out or pulls it in by what you type.`:`Pick a shape first.`}),T===`move`&&(0,Q.jsxs)(`p`,{className:`muted small`,children:[`Press on a shape and drag it, or click it, move, click again. Grabbed by a corner it can be dropped on another shape's corner, exactly. It goes square along red (→) or green (←) near square, or held there by the arrow key. Type a distance and Enter. `,(0,Q.jsx)(`strong`,{children:`Ctrl`}),` makes it a copy; then type `,(0,Q.jsx)(`strong`,{children:`x4`}),` and Enter for a row of 4.`]}),T===`rotate`&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`p`,{className:`muted small`,children:`Click a shape and turn it about its middle (15° steps), click again to set it; or type an angle and Enter.`}),V&&je&&(0,Q.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Q.jsxs)(`button`,{onClick:()=>e.run({name:`design.move`,inputs:{...je,...gr(V,V.at.angle+90)}}),children:[(0,Q.jsx)(R,{name:`rotateBack`}),` 90°`]}),(0,Q.jsxs)(`button`,{onClick:()=>e.run({name:`design.move`,inputs:{...je,...gr(V,V.at.angle-90)}}),children:[`90° `,(0,Q.jsx)(R,{name:`rotate`})]})]})]}),T===`move`&&V&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`Nudge `,V.name]}),Me(`By`,Se,Ce),(0,Q.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Q.jsxs)(`button`,{onClick:()=>H(-Se,0),title:`Toward wall 1's left end`,children:[(0,Q.jsx)(R,{name:`left`}),` Left`]}),(0,Q.jsxs)(`button`,{onClick:()=>H(Se,0),title:`Toward wall 1's right end`,children:[`Right `,(0,Q.jsx)(R,{name:`right`})]}),(0,Q.jsxs)(`button`,{onClick:()=>H(0,-Se),title:`Toward wall 1`,children:[(0,Q.jsx)(R,{name:`up`}),` Back`]}),(0,Q.jsxs)(`button`,{onClick:()=>H(0,Se),title:`Out into the room`,children:[`Out `,(0,Q.jsx)(R,{name:`down`})]})]})]}),T===`copy`&&V&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`Copies of `,V.name]}),(0,Q.jsxs)(`label`,{className:`field`,children:[(0,Q.jsx)(`span`,{children:`How many`}),(0,Q.jsx)(`input`,{type:`number`,min:1,max:50,value:we,onChange:e=>Te(Math.max(1,Math.min(50,Math.round(Number(e.target.value)||1))))})]}),(0,Q.jsxs)(`div`,{className:`sketch-choice`,role:`radiogroup`,"aria-label":`Which way`,children:[(0,Q.jsx)(`button`,{className:B?`on`:``,"aria-pressed":B,onClick:()=>Ee(!0),children:`Along the wall`}),(0,Q.jsx)(`button`,{className:B?``:`on`,"aria-pressed":!B,onClick:()=>Ee(!1),children:`Out into the room`})]}),Me(`Apart (start to start)`,Fe,Oe),De!==null&&De!==Pe&&(0,Q.jsx)(`button`,{className:`link`,onClick:()=>Oe(null),children:`Side by side, touching`}),(0,Q.jsxs)(`button`,{className:`primary`,onClick:()=>je&&e.run({name:`design.copy`,inputs:{...je,count:we,dx:B?Fe:0,dy:B?0:Fe}}),children:[`Make `,we===1?`a copy`:`${we} copies`]})]}),T===`name`&&V&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`Name `,V.name]}),(0,Q.jsx)(`input`,{"aria-label":`New name`,value:ke,placeholder:V.name,onChange:e=>Ae(e.target.value),onKeyDown:t=>t.key===`Enter`&&ke.trim()&&(e.run({name:`design.rename`,inputs:{...je,name:ke}}),Ae(``))}),(0,Q.jsx)(`button`,{disabled:!ke.trim(),onClick:()=>(e.run({name:`design.rename`,inputs:{...je,name:ke}}),Ae(``)),children:`Name it`})]}),T===`delete`&&V&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`strong`,{children:[`Take `,V.name,` away?`]}),(0,Q.jsxs)(`button`,{className:`danger`,onClick:()=>{e.run({name:`design.remove`,inputs:je}),e.onUnpick(),he(`select`)},children:[`Delete `,V.name]}),(0,Q.jsx)(`p`,{className:`muted small`,children:`Undo brings it back.`})]}),(T===`copy`||T===`name`||T===`delete`)&&!V&&(0,Q.jsx)(`p`,{className:`muted small`,children:`Pick a shape first: click it in 3D.`})]})]}),(0,Q.jsxs)(`div`,{className:`sketch-status`,role:`status`,children:[Ge,(0,Q.jsx)(`span`,{className:`sketch-status-more`,children:e.touch?` · Press and hold a tool to enter dimensions`:` · Right-click a tool to enter dimensions · type leg = 28 to name a size · a tool's letter, typed first, picks that tool`})]})]})}var nf=new Set([`box`,`line`,`rect`,`circle`,`move`,`rotate`,`copy`,`delete`]);function rf(e,t,n,r=1,i=!1,a=`flat`,o=null,s=null){if(s&&!t&&(e===`move`||e===`copy`))return s.endsWith(`.`)?s:`${s}.`;if(o&&!t&&!i&&Jd.has(e))return Qd(e,o);let c=af(e,t,n,r)??``;return!i&&ud.has(e)&&!t&&(c=`${c} ${fd(a)}.`),i&&e===`push`&&!t?`Press on a face and drag it out or in; or tap it, key in how far and Enter (−1 pulls it in).`:i?c.replace(/Shift-click adds more/g,`Pick more adds more`).replace(/Ctrl: a mirrored copy/g,`Copy on the pad: a mirrored copy`).replace(/Ctrl makes (a )?copy/g,`Copy on the pad makes a copy`).replace(/Right-click/g,`Press and hold`).replace(/right-click/g,`press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/the mouse/g,`your finger`):c}function af(e,t,n,r){let i=!!t?.b;if(t?.target.kind===`floor`&&t.target.stand){let e=t.target.stand.axis===`y`?`front`:`side`;return i?`Standing up, facing the ${e}: pull it out to its thickness and click, or type how thick and Enter (3/4). It's a new piece.`:t.shape===`line`?`Standing up, facing the ${e}: click point to point (A for an arc), close it on the first point.`:`Standing up, facing the ${e}: click the other corner, or type the size and Enter: 12,6`}if(i&&t.depth&&t.target.kind===`face`&&!t.whole){let e=$u(t,t.depth,!!t.apart),r=n?Un(Qn(n.steps)):null,i=t.target.face.axis,a=r?i===`x`?r.x1-r.x0:i===`y`?r.y1-r.y0:r.z1-r.z0:void 0;return`${td(e,n?.name??`the piece`,a)}. Click to set it, or type how far and Enter.`}let a=t?.target.kind===`floor`,o=a?`The shape is closed and flat. Move up and click to give it height, or type the height and Enter (3/4).`:`The shape is closed. Move out or in and click, or type how far and Enter (1, or −1 to pull in).`,s=a?`Raise it with the mouse and click, or type its height and Enter (30)`:D()||e===`push`?`Push it out or pull it in with the mouse and click, or type how far and Enter (1, or −1 to pull in)`:`Pick Push/Pull (P) and move it out or in, or type how far and Enter (1, or −1 to pull in)`;switch(e){case`select`:return n&&r>1?`${n.name} is one of ${r} linked copies (the light blue ones): change its shape and they all change. Right-click it for more.`:n?`${n.name} is picked. Delete takes it away; P pushes or pulls a face; right-click it for Enter dimensions, a name or a component.`:`Click a shape to pick it; Shift-click adds more; drag a box on the empty floor to pick everything in it. Right-click to name, group, turn or delete.`;case`box`:return i&&t?.piece?`Pull the new piece out from the face with the mouse and click, or type how far and Enter: 16. Type 3/4,3 and Enter to change its footprint.`:i?`${s}. Type 36,24 and Enter to change its footprint, or 36,24,30 for the whole box (width left to right, depth, height).`:t?`Click the other corner (or let go), or type the size and Enter: 36,24 (width left to right, then depth). Add the height for the whole box: 36,24,30`:`Box makes a new piece: press on the floor or any face of a shape and drag the box's footprint (or click one corner, then the other). Rectangle shapes the piece you draw on.`;case`rect`:return i?`${s}. Type 12,6 (width left to right, then the other way) and Enter to change its size, 12,6,1 for all three, or @3/4,2 to place it from the edges.`:t?`Click the other corner (or let go), or type the size and Enter: 12,6 (width left to right, then the other way). A third number finishes it: 12,6,1`:`Press on a face (or the floor) and drag a rectangle, or click one corner, then the other. Pushing or pulling it shapes that piece; Box makes a new one.`;case`circle`:return i?`${s}. Type ⌀3 and Enter to change its size, or ⌀ and height together: 3,30.`:t?`Click the edge (or let go), or type the diameter and Enter: 3`:`Press on a face (or the floor) for the center and drag out the circle; it snaps to centers and middles.`;case`arc`:return i?o+` r1 rounds the corners; Backspace opens it again.`:t?.arcEnd?`Move to bulge it and click, or type how far it bulges (r6 for its radius) and Enter.`:t?`Click the arc's end · A switches to straight sides · click the first point (or Enter) to close · Backspace takes a point back`:`Click where the arc starts, on a face or the floor.`;case`line`:return i?o+` r1 rounds the corners; Backspace opens it again.`:t?`Click the next point · → ← ↑ hold it red, green, blue · type a length and Enter · click the first point (or Enter) to close · Backspace takes a point back`:`Click point to point on a face (or the floor); close the shape on the first point.`;case`push`:return i?`${s}.`:n?`Click a face of ${n.name}, then push or pull it on its card.`:`Click a face of a shape.`;case`offset`:return t?.offset?`Type how far in and Enter: 3/4 (Esc to pick another face).`:t?`Push it out or pull it in with the mouse and click, or type how far and Enter (−1 pulls it in).`:`Click a face of a shape, then type how far in from its edges.`;case`follow`:return`Draw the profile (Line or Arc), press W, then click the edges of a face (its middle for all round) and Enter. d1 and Enter: a round rod.`;case`edge`:return`Move along a shape: its edges light up. Click one (or the middle of a face for all four), then type the size and Enter: 1/4 for a round-over, c1/4 for a chamfer (Enter alone: the last size).`;case`move`:return`Press on a shape and drag it (or click, move, click). Drop it on another shape's corner to butt them up: it stays held there (its chip lets go). → ← hold red, green · type a distance (or across,out,up: 18,0,30) and Enter · Ctrl makes a copy.`;case`copy`:return`Press on a shape and drag the copy away (or click, move, click). Then type x4 and Enter for a row of 4 that far apart, or /4 for 4 equal spaces between the first and the copy.`;case`angle`:return`Pick End, Taper or Lean beside the tool. End: click the end of a piece, type 45 and Enter for a miter (b45 for a bevel); the half you click keeps the long point. Taper: click the sides that slope in (A for all four), type 6,3/4 and Enter. Lean: click its foot, then where its top leans to (or type the degrees).`;case`board`:return`Pick the stock above, click where the board starts, then where it ends (or type its length and Enter: 30, or 30,4 for a width too). Ctrl puts it on the other side of the line.`;case`rotate`:return`Click a shape and swing it about its middle (15° steps), click to set; or type an angle and Enter.`;case`mirror`:return n?`Click a face to mirror across it, or press → ← ↑ and click a point (red, green, blue). Enter after an arrow flips it where it stands. Ctrl: a mirrored copy.`:`Click a shape to pick it, then click what to mirror it across.`;case`scale`:return n?`Drag a corner (the opposite one stays put). → wide ← deep ↑ tall holds it to one way. Or type a factor (1.5) or a size (30") and Enter.`:`Click a shape to pick it, then drag one of its corners.`;case`dim`:return`Click two points, then move to pull the line out and click. Click a distance to pick it; Delete takes it away.`;case`tape`:return`Click two points to read the distance. Or click a point (an edge), move the way you mean, type a distance and Enter for a guide line there. Right-click Tape to take the guides away.`;case`section`:return`Click a face to cut the view there, parallel to it. Drag to move the cut, or type how far in and Enter (1/2). X again turns it off.`;case`name`:return n?`Type a new name for ${n.name}.`:`Click a shape to name it.`;case`delete`:return`Click a shape to take it away. Undo brings it back.`}}function of(){let e=ad(Vd);return(0,Q.jsxs)(`div`,{className:`sketch-tool-panel sketch-stock`,role:`radiogroup`,"aria-label":`Which angled cut`,children:[(0,Q.jsx)(`span`,{className:`muted small`,children:`Cut`}),(0,Q.jsx)(`div`,{className:`sketch-choice`,children:Bd.map(t=>(0,Q.jsxs)(`button`,{role:`radio`,"aria-checked":e===t.mode,className:e===t.mode?`on`:``,title:t.words,onClick:()=>Vd.set(t.mode),children:[(0,Q.jsx)(`strong`,{children:t.label}),(0,Q.jsx)(`span`,{className:`sketch-stock-size`,children:t.words})]},t.mode))})]})}function sf(e){let t=ad(jd),n=Md(e.stock,t),r=t=>wr(t,e.display);return(0,Q.jsxs)(`div`,{className:`sketch-tool-panel sketch-stock`,role:`radiogroup`,"aria-label":`Board stock`,children:[(0,Q.jsx)(`span`,{className:`muted small`,children:`Stock`}),e.stock.length===0&&(0,Q.jsx)(`p`,{className:`muted small`,children:`No stock yet: give a material a board width in the materials list.`}),(0,Q.jsx)(`div`,{className:`sketch-choice`,children:e.stock.map(e=>(0,Q.jsxs)(`button`,{role:`radio`,"aria-checked":n?.id===e.id,className:n?.id===e.id?`on`:``,title:`${e.name}: ${r(e.thickness)} × ${r(e.width)}${e.guess?` (a best guess, not measured in this shop yet)`:``}`,onClick:()=>jd.set(e.id),children:[(0,Q.jsx)(`strong`,{children:e.short}),(0,Q.jsxs)(`span`,{className:`sketch-stock-size`,children:[r(e.thickness),` × `,r(e.width),e.guess?` ?`:``]})]},e.id))}),e.stock.some(e=>e.guess)&&(0,Q.jsx)(`span`,{className:`muted small`,children:`? sizes not measured yet`})]})}function cf(e){return e.phone?(0,Q.jsxs)(`div`,{className:`sketch-strip`,children:[e.children,(0,Q.jsx)(`div`,{className:`sketch-strip-end`,children:e.end})]}):(0,Q.jsx)(Q.Fragment,{children:e.children})}var lf=`cabinetcad.phoneToolRows`,uf=`cabinetcad.phoneToolHint`;function df(e){try{return typeof localStorage<`u`&&localStorage.getItem(e)===`1`}catch{return!1}}function ff(e,t){try{t?localStorage.setItem(e,`1`):localStorage.removeItem(e)}catch{}}var pf=34;function mf(e,t){return t===`depth`?e===`dowels`?`Hole depth, each side`:e===`pocket`?`Pocket depth`:e===`screws`?`Pilot depth into the end`:`Depth`:t===`diameter`?e===`dowels`?`Dowel diameter`:e===`pocket`?`Pocket hole`:`Pilot hole`:{length:`Tenon length`,thickness:`Tenon thickness`,shoulder:`Shoulder, each side`,spacing:`No farther apart than`,inset:e===`pocket`?`In from the end and the joint`:`In from each end`}[t]??t}function hf(e){let t=e.crossing,n={roomId:e.roomId,designId:t.receiver.id,joints:[t.joints[0].id,t.joints[1].id]},r=t=>{e.run(t),e.onDone()};return(0,Q.jsxs)(`div`,{className:`join-crossing`,children:[(0,Q.jsxs)(`span`,{className:`small`,children:[(0,Q.jsx)(R,{name:`warn`,size:14}),` `,nn(t),`.`]}),(0,Q.jsxs)(`div`,{className:`join-way`,children:[!t.mitered&&(0,Q.jsx)(`button`,{title:`Cut each tenon's end at 45° where the two meet`,onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`miter`}}),children:`Miter the ends`}),t.shorter&&(0,Q.jsx)(`button`,{onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`shorten`}}),children:en(t.shorter)}),t.offset&&!t.mitered&&(0,Q.jsx)(`button`,{onClick:()=>r({name:`design.move`,inputs:{roomId:e.roomId,designId:t.offset.designId,z:Math.round((t.offset.from+t.offset.dz)*1e6)/1e6}}),children:Xt(t.offset)})]})]})}function gf(e,t,n,r){if(n.receiverSteps.length===0)return``;let i=n.contact.receiver.id===e.id?e:t,a={id:`preview`,type:`tenon`,role:`receiver`,with:n.contact.inserted.id,partner:n.contact.inserted.name,sizes:{},words:``},o={...i,steps:[...i.steps,...n.receiverSteps],joints:[...(i.joints??[]).filter(e=>e.with!==a.with),a]},s=an(r.map(e=>e.id===o.id?o:e)).find(e=>e.receiver.id===o.id&&e.joints.some(e=>e.id===`preview`))?.joints.find(e=>e.id!==`preview`);return s?`This tenon will cross ${s.partner}'s inside ${i.name}. Cut it, then miter or shorten them, or set one rail lower.`:``}function _f(e){let[t,n]=(0,X.useState)(!1),[i,a]=(0,X.useState)(e.startType),[o,s]=(0,X.useState)({}),{a:c,b:l}=e,u=Cn(c,l,t);if(typeof u==`string`)return(0,Q.jsx)(`p`,{className:`muted small`,children:u});let d=yn(u),f=i&&d.includes(i)?i:d[0],p=e.defaults(f,u.stock,u.into,o.diameter),m={...p.sizes,...o},h=En(c,l,f,m,`preview`,t),g=(c.joints??[]).find(e=>e.with===l.id),_=f===`tenon`&&typeof h!=`string`?gf(c,l,h,e.designs??[c,l]):``;return(0,Q.jsxs)(`div`,{className:`join-choices`,children:[(0,Q.jsx)(`div`,{className:`shape-menu-faces two`,children:d.map(e=>(0,Q.jsx)(`button`,{className:e===f?`on`:``,"aria-pressed":e===f,onClick:()=>{a(e),s({})},children:er[e]},e))}),(0,Q.jsxs)(`div`,{className:`join-way`,children:[(0,Q.jsxs)(`span`,{className:`small`,children:[u.inserted.name,` goes into `,u.receiver.name]}),(0,Q.jsx)(`button`,{onClick:()=>{n(!t),s({})},children:`Swap`})]}),bn[f].map(t=>(0,Q.jsx)(r,{label:mf(f,t),value:m[t],display:e.display,inputUnit:e.inputUnit,onCommit:e=>s(n=>({...n,[t]:e}))},`${f}-${t}`)),p.unconfirmed.length>0&&(0,Q.jsxs)(`p`,{className:`muted small`,children:[(0,Q.jsx)(R,{name:`guess`,size:14}),` Starting sizes are guesses, not confirmed. Change them here, or for the whole job under Sketchpad joinery in the settings.`]}),typeof h==`string`?(0,Q.jsx)(`p`,{className:`field-error`,children:h}):(0,Q.jsxs)(`ul`,{className:`join-words small`,children:[(0,Q.jsxs)(`li`,{children:[h.contact.receiver.name,`: `,h.words.receiver]}),(0,Q.jsxs)(`li`,{children:[h.contact.inserted.name,`: `,h.words.inserted]}),p.hardware&&h.count>0&&(0,Q.jsxs)(`li`,{children:[`To buy: `,h.count,` × `,p.hardware]})]}),_&&(0,Q.jsxs)(`p`,{className:`join-crossing small`,children:[(0,Q.jsx)(R,{name:`warn`,size:14}),` `,_]}),g&&(0,Q.jsxs)(`p`,{className:`muted small`,children:[`Already joined (`,er[g.type].toLowerCase(),`): this replaces it.`]}),(0,Q.jsx)(`p`,{className:`muted small`,children:`Joints are cut by hand: these pieces don't go to the CNC.`}),(0,Q.jsx)(`button`,{className:`primary`,disabled:typeof h==`string`,onClick:()=>{e.run({name:`design.joint`,inputs:{roomId:e.roomId,designIds:[c.id,l.id],type:f,sizes:m,...p.hardware?{hardware:p.hardware}:{},...t?{swap:!0}:{}}}),e.onDone()},children:`Cut the joint`})]})}function vf(e){let t=e.design.joints??[];if(t.length===0)return null;let n=an(e.designs??[e.design]).filter(t=>t.receiver.id===e.design.id||t.joints.some(t=>t.with===e.design.id));return(0,Q.jsxs)(`div`,{className:`shape-menu-build join-list`,children:[(0,Q.jsx)(`span`,{className:`muted small`,children:`Joinery (cut by hand):`}),n.map(t=>(0,Q.jsx)(hf,{roomId:e.roomId,crossing:t,run:e.run,onDone:e.onDone},`${t.receiver.id}-${t.joints[0].id}-${t.joints[1].id}`)),t.map(t=>(0,Q.jsxs)(`div`,{className:`join-way`,children:[(0,Q.jsx)(`span`,{className:`small`,children:t.words}),(0,Q.jsx)(`button`,{title:`Take the ${er[t.type].toLowerCase()} out of both pieces`,onClick:()=>{e.run({name:`design.unjoint`,inputs:{roomId:e.roomId,designId:e.design.id,joint:t.id}}),e.onDone()},children:`Take apart`})]},t.id))]})}function yf(e){let[t,n]=(0,X.useState)(!1);return t?(0,Q.jsx)(bf,{...e}):(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>n(!0),title:`What it's made of (the cut list uses it), wood or paint, and which way the grain runs`,children:`Material and finish…`})}function bf(e){let t=e.shapes[0],n={roomId:e.roomId,designIds:e.shapes.map(e=>e.id)},r=t=>e.run({name:`design.paint`,inputs:{...n,...t}}),i=e.shapes.length===1?e.face:null,a=i?t.faces?.[i]:void 0,o=t=>e.run({name:`design.paintFace`,inputs:{...n,face:i,...t}}),s=[...e.materials.values()].filter(e=>!e.bends),c=(e,t,n)=>(0,Q.jsxs)(`label`,{className:`field`,children:[(0,Q.jsx)(`span`,{children:n}),(0,Q.jsxs)(`select`,{value:e,onChange:e=>t(e.target.value||null),children:[(0,Q.jsx)(`option`,{value:``,children:`None`}),S.map(e=>(0,Q.jsx)(`option`,{value:E(e),children:E(e)},E(e)))]})]}),l=(e,t,n)=>(0,Q.jsxs)(`div`,{className:`look-woods`,role:`group`,"aria-label":n,children:[(0,Q.jsx)(`button`,{className:e?``:`on`,"aria-pressed":!e,onClick:()=>t(null),children:`No wood`}),w.map(n=>(0,Q.jsxs)(`button`,{className:e===n.name?`on`:``,"aria-pressed":e===n.name,onClick:()=>t(n.name),children:[(0,Q.jsx)(`i`,{style:{background:n.swatch},"aria-hidden":`true`}),n.name]},n.name))]});return(0,Q.jsxs)(`div`,{className:`shape-menu-build look-menu`,children:[(0,Q.jsxs)(`label`,{className:`field`,children:[(0,Q.jsx)(`span`,{children:`Made of`}),(0,Q.jsxs)(`select`,{value:t.material??``,onChange:e=>r({material:e.target.value||null}),children:[(0,Q.jsx)(`option`,{value:``,children:`Chosen by its size`}),s.map(e=>(0,Q.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),l(t.finish?.wood,e=>r({wood:e}),`Wood`),c(t.finish?.paint??``,e=>r({paint:e}),`Paint`),(0,Q.jsx)(`button`,{"aria-pressed":!!t.grainTurn,className:t.grainTurn?`on`:``,onClick:()=>r({grainTurn:!t.grainTurn}),title:`The grain runs the long way; turned, it runs across`,children:`Turn the grain`}),i&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`span`,{className:`muted small`,children:[`Just the face you clicked (`,i,`):`]}),l(a?.wood,e=>o({wood:e}),`${i} face wood`),c(a?.paint??``,e=>o({paint:e}),`Face paint`),(0,Q.jsx)(`button`,{"aria-pressed":!!a?.band,className:a?.band?`on`:``,onClick:()=>o({band:!a?.band}),children:`Edgeband this face`})]})]})}var xf={combine:`Combine`,subtract:`Subtract`,intersect:`Intersect`},Sf={combine:`One solid of them all`,subtract:`Cut the others out of it`,intersect:`Keep only where they overlap`};function Cf(e){let t=e.picked.map(t=>e.designs.find(e=>e.id===t)).filter(e=>!!e),[n,r]=(0,X.useState)(t[0]?.id??``),[i,a]=(0,X.useState)(!1);if(t.length<2)return null;let o=t=>e.act({name:`design.solid`,inputs:{roomId:e.roomId,designIds:[n,...e.picked.filter(e=>e!==n)],op:t,...i?{keep:!0}:{}}});return(0,Q.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Q.jsxs)(`label`,{className:`field`,children:[(0,Q.jsx)(`span`,{children:`Result is`}),(0,Q.jsx)(`select`,{"aria-label":`Which shape is kept, and cut from`,value:n,onChange:e=>r(e.target.value),children:t.map(e=>(0,Q.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Q.jsxs)(`label`,{className:`check`,children:[(0,Q.jsx)(`input`,{type:`checkbox`,checked:i,onChange:e=>a(e.target.checked)}),` Keep the others too`]}),(0,Q.jsx)(`div`,{className:`shape-menu-faces`,children:ar.map(e=>(0,Q.jsx)(`button`,{title:Sf[e],onClick:()=>o(e),children:xf[e]},e))})]})}function wf(e){let[t,n]=(0,X.useState)(null),[i,a]=(0,X.useState)(Cr(1)),o=e.design,s=o.steps.flatMap((e,t)=>e.kind===`solid`?[{s:e,i:t}]:[]);if(!s.length)return null;let c=(t,n)=>e.run({name:`design.setSolid`,inputs:{roomId:e.roomId,designId:o.id,step:t,...n}});return(0,Q.jsx)(`div`,{className:`shape-menu-build`,children:s.map(({s,i:l})=>(0,Q.jsxs)(`div`,{className:`solid-step`,children:[(0,Q.jsx)(`span`,{className:`muted small`,children:Bn(s)}),(0,Q.jsx)(`div`,{className:`shape-menu-faces`,children:ar.map(e=>(0,Q.jsx)(`button`,{className:s.op===e?`on`:``,"aria-pressed":s.op===e,title:Sf[e],onClick:()=>s.op!==e&&c(l,{op:e}),children:xf[e]},e))}),e.display&&e.inputUnit&&s.pieces.map((o,s)=>{let u=`${l}.${s}`,d=o.steps[0],f=d?.kind===`block`&&!d.poly&&!d.sweep?d:null,p=(t,n,i)=>(0,Q.jsx)(r,{label:t,value:i,display:e.display,inputUnit:e.inputUnit,onCommit:e=>c(l,{piece:s,[n]:e,...f?.round&&n===`width`?{depth:e}:{}})});return t===u?(0,Q.jsxs)(`div`,{className:`solid-piece`,children:[(0,Q.jsx)(`strong`,{className:`small`,children:o.name}),f&&p(f.round?`Across`:`Width`,`width`,f.width),f&&!f.round&&p(`Depth`,`depth`,f.depth),f&&p(`Height`,`height`,f.height),(0,Q.jsx)(r,{label:`Move it by`,value:i,display:e.display,inputUnit:e.inputUnit,onCommit:a}),(0,Q.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Q.jsxs)(`button`,{onClick:()=>c(l,{piece:s,dx:-i}),title:`Toward wall 1's left end`,children:[(0,Q.jsx)(R,{name:`left`}),` Left`]}),(0,Q.jsxs)(`button`,{onClick:()=>c(l,{piece:s,dx:i}),title:`Toward wall 1's right end`,children:[`Right `,(0,Q.jsx)(R,{name:`right`})]}),(0,Q.jsxs)(`button`,{onClick:()=>c(l,{piece:s,dy:-i}),title:`Toward wall 1`,children:[(0,Q.jsx)(R,{name:`up`}),` Back`]}),(0,Q.jsxs)(`button`,{onClick:()=>c(l,{piece:s,dy:i}),title:`Out into the room`,children:[`Out `,(0,Q.jsx)(R,{name:`down`})]}),(0,Q.jsx)(`button`,{onClick:()=>c(l,{piece:s,dz:i}),children:`Up`}),(0,Q.jsx)(`button`,{onClick:()=>c(l,{piece:s,dz:-i}),children:`Down`})]})]},u):(0,Q.jsxs)(`button`,{role:`menuitem`,onClick:()=>n(u),children:[`Move or size `,o.name,`…`]},u)}),(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.run({name:`design.takeApart`,inputs:{roomId:e.roomId,designId:o.id,step:l}}),e.onDone()),title:`Take this step off: the shapes that went into it come back`,children:`Take apart`})]},l))})}var Tf=[`x`,`y`,`z`];function Ef(e){let t=e[0];if(!t)return null;let n=[];for(let r of e){let e=Un(Qn(ur(r.steps)));if(e)for(let i of[e.x0,e.x1])for(let a of[e.y0,e.y1])for(let o of[e.z0,e.z1])n.push(_r(t,br(r,{x:i,y:a,z:o})))}if(!n.length)return null;let r={x:Math.min(...n.map(e=>e.x)),y:Math.min(...n.map(e=>e.y)),z:Math.min(...n.map(e=>e.z))},i={x:Math.max(...n.map(e=>e.x)),y:Math.max(...n.map(e=>e.y)),z:Math.max(...n.map(e=>e.z))};return{corners:Array.from({length:8},(e,n)=>br(t,{x:n&1?i.x:r.x,y:n&2?i.y:r.y,z:n&4?i.z:r.z})),size:{x:i.x-r.x,y:i.y-r.y,z:i.z-r.z},first:t}}var Df=e=>7-e;function Of(e,t){let n=e.flatMap(e=>Ef([e])?.corners??[]);if(!n.length)return null;let r=(Math.min(...n.map(e=>e[t]))+Math.max(...n.map(e=>e[t])))/2;return{n:{x:0,y:0,z:0,[t]:1},d:Math.round(r*1e6)/1e6}}function kf(e,t,n,r){let i=e.split(`,`).map(e=>e.trim());if(i.length!==1&&i.length!==3)return{ok:!1,error:`One number, or three: wide,deep,tall`};let a=(e,n)=>{let i=/^(\d+(\.\d*)?|\.\d+)\s*(%?)$/.exec(e);if(i)return Number(i[1])/(i[3]?100:1);if(!n)return`A size needs a direction: press → (wide), ← (deep) or ↑ (tall) first. A plain number (1.5) scales evenly.`;let a=r(e);return a.ok?t[n]>0?a.mm/t[n]:`There's nothing that way to scale.`:a.error},o={x:1,y:1,z:1};if(i.length===3)for(let[e,t]of i.entries()){if(!t)continue;let n=a(t,Tf[e]);if(typeof n==`string`)return{ok:!1,error:n};o[Tf[e]]=n}else{if(!i[0])return{ok:!1,error:`Type a factor (1.5) or a size (30").`};let e=a(i[0],n);if(typeof e==`string`)return{ok:!1,error:e};o=n?{...o,[n]:e}:{x:e,y:e,z:e}}return Object.values(o).some(e=>!(e>=.01&&e<=100))?{ok:!1,error:`That's a factor from 0.01 to 100.`}:{ok:!0,fx:o.x,fy:o.y,fz:o.z}}var Af=e=>String(Math.round(e*1e3)/1e3);function jf(e,t,n){let r=`${n(t.x*e.fx)} wide × ${n(t.y*e.fy)} deep × ${n(t.z*e.fz)} tall`;return Math.abs(e.fx-e.fy)<1e-9&&Math.abs(e.fy-e.fz)<1e-9?`× ${Af(e.fx)}: ${r}`:r}function Mf(e,t,n){if(e.steps.length<2)return null;let r=Me(je),i=In(e,r);if(typeof i==`string`)return null;let a=t.filter(e=>Math.abs((n?.get(e.id)?.thickness??-1)-i.wall)<=.26),o=Pn(i);return{sheets:a,open:o,wall:r(i.wall),words:`Its walls are ${r(i.wall)}: it can stay one solid block with a pocket, or be a box of ${r(i.wall)} boards joined at the corners, open at the ${o.join(` and `)}.`}}function Nf(e){let t=e.design,[n,r]=(0,X.useState)(!1),[i,a]=(0,X.useState)(t.group??t.name),o={roomId:e.roomId,designId:t.id},[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(t.name),[d,f]=(0,X.useState)(!1),p=Mf(t,e.sheets??[],e.materials),m=p?p.sheets:e.sheets??[],[h,g]=(0,X.useState)(t.build?.materialId??m[0]?.id??``),[_,v]=(0,X.useState)(t.build?[...t.build.open]:p?p.open:[`front`]),[y,b]=(0,X.useState)(t.build?.corners??`butt`),x=t.steps.every((e,t)=>t===0||e.kind===`sweep`)&&t.steps[0].kind===`block`&&!t.steps[0].round&&!t.steps[0].poly&&!t.steps[0].sweep,S=t=>{e.run(t),e.onClose()},C=e.materials?tn(t,e.materials,e.designs):null;return e.picked&&e.picked.length>1?(0,Q.jsx)(Lf,{...e,picked:e.picked,designs:e.designs??[],act:S}):(0,Q.jsxs)(`div`,{className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Q.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Q.jsx)(`strong`,{children:t.name}),t.component&&(0,Q.jsxs)(`span`,{className:`muted small`,children:[` · `,e.linked>1?`one of ${e.linked} linked copies`:`a component`]})]}),e.onDimensions&&(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>{e.onDimensions(),e.onClose()},children:`Enter dimensions…`}),e.onPattern&&Kr(t)&&(0,Q.jsx)(`button`,{role:`menuitem`,title:`Print it at true size across pages, to glue to the stock and cut to the line`,onClick:()=>{e.onPattern(),e.onClose()},children:`Full-size pattern…`}),s?(0,Q.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:n=>{n.preventDefault(),l.trim()&&l.trim()!==t.name?S({name:`design.rename`,inputs:{...o,name:l}}):e.onClose()},children:[(0,Q.jsx)(`input`,{"aria-label":`Name`,autoFocus:!0,value:l,onChange:e=>u(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Q.jsx)(`button`,{type:`submit`,children:`Name it`})]}):(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>c(!0),children:`Name…`}),t.follows&&(0,Q.jsxs)(`p`,{className:`muted small`,children:[`Keeps up with its named sizes: `,mn(t.follows),`.`]}),(0,Q.jsx)(vf,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.designs?{designs:e.designs}:{}}),(0,Q.jsx)(wf,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.join?{display:e.join.display,inputUnit:e.join.inputUnit}:{}}),e.materials&&(0,Q.jsx)(yf,{roomId:e.roomId,shapes:[t],materials:e.materials,face:e.face??null,run:e.run}),e.materials&&(t.cnc||!C)&&(0,Q.jsxs)(`button`,{role:`menuitemcheckbox`,"aria-checked":!!t.cnc,onClick:()=>S({name:`design.confirmCnc`,inputs:{...o,on:!t.cnc}}),title:`Cut on the sheet with the cabinet parts: its outline, and the holes, pockets, dados and rabbets drawn on one face. Air-cut it first.`,children:[t.cnc?(0,Q.jsx)(R,{name:`checked`}):(0,Q.jsx)(R,{name:`unchecked`}),` Cut this on the CNC`]}),C&&(0,Q.jsxs)(`p`,{className:`muted small`,children:[t.cnc?`Ticked, but cut by hand`:`Cut by hand, not on the CNC`,`: `,C,`.`]}),e.onSaveToLibrary&&(n?(0,Q.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),i.trim()&&e.onSaveToLibrary(i),e.onClose()},children:[(0,Q.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:i,onChange:e=>a(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Q.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>r(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),t.component?(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.makeUnique`,inputs:o}),title:`Cut this one loose: change it without changing the others`,children:`Make unique`}):(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.makeComponent`,inputs:o}),title:`Its copies stay linked: change the shape of one and they all change`,children:`Make component`}),p&&!t.build&&!d&&(0,Q.jsx)(`span`,{className:`muted small shape-menu-note`,children:p.words}),e.sheets&&e.sheets.length>0&&p&&m.length===0&&(0,Q.jsxs)(`span`,{className:`muted small shape-menu-note`,children:[`No sheet in your materials is `,p.wall,` thick, so it can't be made of boards yet.`]}),m.length>0&&(x||p)&&(d?(0,Q.jsxs)(`div`,{className:`shape-menu-build`,children:[p&&(0,Q.jsx)(`span`,{className:`muted small`,children:p.words}),(0,Q.jsxs)(`label`,{className:`field`,children:[(0,Q.jsx)(`span`,{children:`Made of`}),(0,Q.jsx)(`select`,{value:h,onChange:e=>g(e.target.value),children:m.map(e=>(0,Q.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Q.jsx)(`span`,{className:`muted small`,children:`Left open (tap to change):`}),(0,Q.jsx)(`div`,{className:`shape-menu-faces`,children:mr.map(e=>(0,Q.jsx)(`button`,{className:_.includes(e)?`on`:``,"aria-pressed":_.includes(e),disabled:!!p&&p.open.includes(e),onClick:()=>v(_.includes(e)?_.filter(t=>t!==e):[..._,e]),children:e},e))}),(0,Q.jsx)(`span`,{className:`muted small`,children:`Corners:`}),(0,Q.jsx)(`div`,{className:`shape-menu-faces two`,children:[`butt`,`mitered`].map(e=>(0,Q.jsx)(`button`,{className:y===e?`on`:``,"aria-pressed":y===e,onClick:()=>b(e),children:e},e))}),(0,Q.jsx)(`button`,{className:`primary`,onClick:()=>S({name:`design.build`,inputs:{...o,materialId:h,open:_,corners:y}}),children:p?`Build it of boards`:`Build it of panels`})]}):(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>f(!0),title:`Turn it into panels of a sheet you have, on the cut list (Make It Buildable)`,children:t.build?`Change its panels…`:p?`Make it buildable: a box of boards…`:`Make it buildable…`})),t.build&&!d&&(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.build`,inputs:{...o,materialId:null}}),children:`A solid shape again`}),(0,Q.jsx)(Pf,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`this`}),(0,Q.jsxs)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.move`,inputs:{...o,...gr(t,t.at.angle+90)}}),children:[`Turn `,(0,Q.jsx)(R,{name:`rotateBack`}),` 90°`]}),(0,Q.jsxs)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.move`,inputs:{...o,...gr(t,t.at.angle-90)}}),children:[`Turn 90° `,(0,Q.jsx)(R,{name:`rotate`})]}),(0,Q.jsx)(If,{roomId:e.roomId,shapes:[t],act:S,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Q.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Q.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Q.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(e=>e!==`dxf`||!!Wr(t)).map(t=>(0,Q.jsx)(`button`,{title:ge[t],onClick:()=>(e.onExport(t),e.onClose()),children:Gr(t)},t))})]}),(0,Q.jsx)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.remove`,inputs:o}),e.onRemoved(),e.onClose()},children:`Delete`})]})}function Pf(e){return(0,Q.jsxs)(Q.Fragment,{children:[e.seeThrough&&(0,Q.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":e.seeThrough.on,onClick:()=>(e.seeThrough.toggle(),e.onClose()),title:e.seeThrough.on?`Draw it solid again`:`Draw it faint, edges and all, to see inside it and behind it. Clicks go through it. Only the view: nothing changes`,children:e.seeThrough.on?`Solid again`:`See through`}),e.onHide&&(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onHide(),e.onClose()),title:`Out of sight for now. Still in the job and on the cut list`,children:`Hide`}),e.onShowOnly&&(0,Q.jsxs)(`button`,{role:`menuitem`,onClick:()=>(e.onShowOnly(),e.onClose()),title:`Everything else out of sight for now: the other shapes, the walls and cabinets`,children:[`Show only `,e.what]})]})}function Ff(e){let t=[e.first,...e.picked.filter(t=>t!==e.first)],n=n=>(e.act({name:`design.align`,inputs:{roomId:e.roomId,designIds:t,how:n}}),e.onClose()),r=(e,t)=>(0,Q.jsx)(`button`,{title:Dr.find(t=>t.how===e).label,onClick:()=>n(e),children:t},e);return(0,Q.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Q.jsx)(`span`,{className:`muted small`,children:`Line up on the one you right-clicked: flush`}),(0,Q.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`left`,`Left`),r(`right`,`Right`),r(`front`,`Front`),r(`back`,`Back`),r(`top`,`Top`),r(`bottom`,`Bottom`)]}),(0,Q.jsx)(`span`,{className:`muted small`,children:`Centre`}),(0,Q.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`middle-x`,`Side to side`),r(`middle-y`,`Front to back`),r(`middle-z`,`Up and down`)]}),t.length>=3&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`span`,{className:`muted small`,children:`Space evenly`}),(0,Q.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`space-x`,`Side to side`),r(`space-y`,`Front to back`),r(`space-z`,`Up and down`)]})]})]})}function If(e){let t=t=>{let n=Of(e.shapes,t);n&&e.act({name:`design.mirror`,inputs:{roomId:e.roomId,designIds:e.shapes.map(e=>e.id),plane:n}})};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Q.jsx)(`span`,{className:`muted small`,children:`Flip where it stands:`}),(0,Q.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Q.jsxs)(`button`,{onClick:()=>t(`x`),title:`Left for right (red)`,children:[(0,Q.jsx)(R,{name:`flipAcross`}),` Left–right`]}),(0,Q.jsx)(`button`,{onClick:()=>t(`y`),title:`Front for back (green)`,children:`Front–back`}),(0,Q.jsxs)(`button`,{onClick:()=>t(`z`),title:`Top for bottom (blue)`,children:[(0,Q.jsx)(R,{name:`flipUp`}),` Top–bottom`]})]})]}),e.onTool&&(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`mirror`),e.onClose()),title:`Across a face or a plane you click (key I)`,children:`Mirror…`}),(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`scale`),e.onClose()),title:`Drag a corner, or type a factor or a size (key S)`,children:`Scale…`})]})]})}function Lf(e){let[t,n]=(0,X.useState)(!1),[r,i]=(0,X.useState)(e.design.group??e.design.name),a=e.picked.length===2?e.picked.map(t=>e.designs.find(e=>e.id===t)):[],[s,c]=(0,X.useState)(!1),[l,u]=(0,X.useState)(!1),d=(0,X.useRef)(null);(0,X.useLayoutEffect)(()=>{let e=d.current,t=e?.offsetParent;(s||l)&&e&&t&&(e.style.top=`${Math.max(8,Math.min(e.offsetTop,t.clientHeight-e.offsetHeight-8))}px`)});let f={roomId:e.roomId,designIds:[...e.picked]},p=o(e.designs,e.picked),m=e.design.group&&p===e.design.group?p:null,[h,g]=(0,X.useState)(!1),[_,v]=(0,X.useState)(m??``);return(0,Q.jsxs)(`div`,{ref:d,className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Q.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Q.jsx)(`strong`,{children:p}),m&&(0,Q.jsxs)(`span`,{className:`muted small`,children:[` · a group of `,e.picked.length,` · double-click to go inside`]})]}),h?(0,Q.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),m?_.trim()&&_.trim()!==m?e.act({name:`design.renameGroup`,inputs:{roomId:e.roomId,group:m,to:_}}):e.onClose():e.act({name:`design.group`,inputs:{...f,..._.trim()?{name:_}:{}}})},children:[(0,Q.jsx)(`input`,{"aria-label":`Group name`,autoFocus:!0,placeholder:`Side table`,value:_,onChange:e=>v(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Q.jsx)(`button`,{type:`submit`,children:m?`Name it`:`Group`})]}):(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>g(!0),title:`One thing: it picks, moves and copies as one, and lists under this name`,children:m?`Rename group…`:`Group these…`}),e.join&&a[0]&&a[1]&&(s?(0,Q.jsx)(_f,{...e.join,roomId:e.roomId,a:a[0],b:a[1],run:e.run,onDone:e.onClose,designs:e.designs}):(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>c(!0),title:`Dado, rabbet, mortise and tenon, dowels or screws, cut into both`,children:`Join these…`})),l?(0,Q.jsx)(Cf,{roomId:e.roomId,picked:e.picked,designs:e.designs,act:e.act}):(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>u(!0),title:`Make them one solid, cut one out of another, or keep where they overlap`,children:`Combine, subtract, intersect…`}),m&&(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.ungroup`,inputs:{roomId:e.roomId,group:m}}),children:`Ungroup`}),e.materials&&(0,Q.jsx)(yf,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),materials:e.materials,run:e.run}),e.onSaveToLibrary&&(t?(0,Q.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),r.trim()&&e.onSaveToLibrary(r),e.onClose()},children:[(0,Q.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:r,onChange:e=>i(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Q.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Q.jsx)(`button`,{role:`menuitem`,onClick:()=>n(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),(0,Q.jsx)(Pf,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`these`}),(0,Q.jsx)(Ff,{roomId:e.roomId,first:e.design.id,picked:e.picked,act:e.act,onClose:e.onClose}),(0,Q.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...f,by:90}}),children:[`Turn `,(0,Q.jsx)(R,{name:`rotateBack`}),` 90°`]}),(0,Q.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...f,by:-90}}),children:[`Turn 90° `,(0,Q.jsx)(R,{name:`rotate`})]}),(0,Q.jsx)(If,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),act:e.act,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Q.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Q.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Q.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(t=>t!==`dxf`||e.designs.some(t=>e.picked.includes(t.id)&&Wr(t))).map(t=>(0,Q.jsx)(`button`,{title:ge[t],onClick:()=>(e.onExport(t),e.onClose()),children:Gr(t)},t))})]}),(0,Q.jsxs)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.removeMany`,inputs:f}),e.onRemoved(),e.onClose()},children:[`Delete `,e.picked.length,` shapes`]})]})}function Rf(e){return e===`z`?{u:`width`,v:`depth`,out:`height`}:e===`y`?{u:`width`,v:`height`,out:`depth`}:{u:`depth`,v:`height`,out:`width`}}var zf=e=>Math.round(e*1e6)/1e6+0;function Bf(e,t,n,r){if(!(r>0))return`A new piece comes out from the face: how far? More than nothing.`;let[i,a]=kn(t.axis),o={};o[t.axis]=t.side===1?[t.at,t.at+r]:[t.at-r,t.at],o[i]=[n.u0,n.u1],o[a]=[n.v0,n.v1];let s=e.at.angle*Math.PI/180,[c,l]=[o.x[0],o.y[0]],u=zf(o.z[0]-ir(e.steps)+(e.at.z??0));return u<-.001?`That would go into the floor.`:{x:zf(e.at.x+c*Math.cos(s)-l*Math.sin(s)),y:zf(e.at.y+c*Math.sin(s)+l*Math.cos(s)),z:Math.max(0,u),angle:e.at.angle,width:zf(o.x[1]-o.x[0]),depth:zf(o.y[1]-o.y[0]),height:zf(o.z[1]-o.z[0])}}var Vf=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`0`,`0`],[`.`,`.`],[`Backspace`,`Backspace`],[`Enter`,`Enter`]],Hf=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`Backspace`,`Backspace`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`more`,`more`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`hide`,`Hide`],[`0`,`0`],[`.`,`.`],[`Enter`,`Enter`]],Uf=[[`"`,`″ in`],[`@`,`@ edges`,`@3/4,2: place it from the face's edges`],[`r`,`r radius`,`r2: a radius, for arcs and rounded corners`],[`x`,`× copies`,`x4: a row of 4 copies`],[`Escape`,`Esc`]];function Wf(e,t=!1){let n=new KeyboardEvent(`keydown`,{key:e,bubbles:!0});t&&Object.defineProperty(n,"asText",{value:!0}),window.dispatchEvent(n)}var Gf=[...`abcdefghijklmnopqrstuvwxyz`,`_`],Kf=[[`+`,`+`],[`-`,`−`],[`*`,`×`],[`/`,`÷`],[`(`,`(`],[`)`,`)`],[`=`,`=`],[`,`,`,`],[` `,`space`]],qf=[...`1234567890`,`.`];function Jf(e){let t=Od(e.tool),[n,r]=(0,X.useState)(!0),[i,a]=(0,X.useState)(!!e.letters),[o,s]=(0,X.useState)(!1),c=e.send??Wf,l=e=>t=>{t.preventDefault(),t.stopPropagation(),c(e)},u=(e,t=e,n={})=>(0,Q.jsx)(`button`,{className:n.className,"aria-label":n.label,onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),c(e,!0)),children:t},e);if(e.docked&&e.wanted===!1)return null;if(!n)return(0,Q.jsx)(`button`,{className:`keypad-open`,"aria-expanded":!1,onClick:()=>r(!0),title:`Show the number pad`,children:`123`});if(i)return(0,Q.jsxs)(`div`,{className:`keypad keypad-abc${e.docked?` keypad-docked`:``}`,role:`group`,"aria-label":`Letters`,children:[!!e.sizes?.length&&(0,Q.jsx)(`div`,{className:`keypad-names`,children:e.sizes.map(e=>(0,Q.jsx)(`button`,{onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),[...e].forEach(e=>c(e,!0))),children:e},e))}),(0,Q.jsx)(`div`,{className:`keypad-letters`,children:Gf.map(e=>u(e))}),(0,Q.jsx)(`div`,{className:`keypad-letters keypad-digits`,children:qf.map(e=>u(e))}),(0,Q.jsx)(`div`,{className:`keypad-letters keypad-signs`,children:Kf.map(([e,t])=>u(e,t))}),(0,Q.jsxs)(`div`,{className:`keypad-row`,children:[(0,Q.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!1)),title:`Back to the number pad`,children:`123`}),u(`Backspace`,(0,Q.jsx)(R,{name:`backspace`,size:20}),{label:`Backspace`}),(0,Q.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),e.stopPropagation(),c(`Escape`)),children:`Esc`}),u(`Enter`,`Enter`,{className:`keypad-enter`})]})]});let d=t.length>0&&(0,Q.jsx)(`div`,{className:`keypad-row keypad-tool`,children:t.map(([e,t,n,r])=>(0,Q.jsxs)(`button`,{title:n,onPointerDown:l(e),children:[r&&(0,Q.jsx)(R,{name:r}),` `,t]},t))}),f=(0,Q.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!0)),title:`Letters: type a name, or width - 2*t`,children:`ABC`},`abc`);return e.docked?(0,Q.jsxs)(`div`,{className:`keypad keypad-docked`,role:`group`,"aria-label":`Number pad`,children:[d,o&&(0,Q.jsxs)(`div`,{className:`keypad-row keypad-less`,children:[Uf.map(([e,t,n])=>(0,Q.jsx)(`button`,{title:n,onPointerDown:l(e),children:t},e)),f]}),(0,Q.jsx)(`div`,{className:`keypad-keys`,children:Hf.map(([e,t])=>e===`more`?(0,Q.jsx)(`button`,{className:`keypad-more${o?` on`:``}`,"aria-expanded":o,title:`″ in, @ edges, r radius, × copies, Esc, ABC letters`,onClick:()=>s(!o),children:`more`},e):e===`hide`?(0,Q.jsx)(`button`,{className:`keypad-hide`,onClick:()=>(r(!1),s(!1)),title:`Hide the number pad`,children:`Hide`},e):(0,Q.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:l(e),children:e===`Backspace`?(0,Q.jsx)(R,{name:`backspace`,size:20}):t},e))})]}):(0,Q.jsxs)(`div`,{className:`keypad`,role:`group`,"aria-label":`Number pad`,children:[d,(0,Q.jsx)(`div`,{className:`keypad-keys`,children:Vf.map(([e,t])=>(0,Q.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:l(e),children:e===`Backspace`?(0,Q.jsx)(R,{name:`backspace`,size:20}):t},e))}),(0,Q.jsxs)(`div`,{className:`keypad-row`,children:[Uf.map(([e,t,n])=>(0,Q.jsx)(`button`,{title:n,onPointerDown:t=>(t.preventDefault(),c(e)),children:t},e)),f,(0,Q.jsx)(`button`,{className:`keypad-hide`,onClick:()=>r(!1),title:`Hide the number pad`,children:`Hide`})]})]})}var Yf={x:`across`,y:`out`,z:`up`};function Xf(e){let t=e.design,[n,r]=(0,X.useState)(e.openWay??null),[i,a]=(0,X.useState)(e.openWay?t.follows?.[e.openWay]?.expr??``:``),o={roomId:e.roomId,designId:t.id},s=t.hold?e.designs.find(e=>e.id===t.hold.to)?.name??`another shape`:``;return(0,Q.jsxs)(Q.Fragment,{children:[[`x`,`y`,`z`].map(s=>{let c=t.follows?.[s];return c?(0,Q.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[n===s?(0,Q.jsx)(`input`,{autoFocus:!0,"aria-label":`${t.name}: ${Yf[s]}`,value:i,onChange:e=>a(e.target.value),onKeyDown:t=>{t.key===`Enter`&&i.trim()&&(e.run({name:`design.follow`,inputs:{...o,way:s,expr:i,unit:e.inputUnit}}),r(null)),t.key===`Escape`&&r(null)},onBlur:()=>r(null)}):(0,Q.jsxs)(`button`,{className:`timeline-label`,title:`Placed by name: it follows when the size changes. Click to change it.`,onClick:()=>(a(c.expr),r(s)),children:[Yf[s],` = `,(0,Q.jsx)(`em`,{className:`timeline-typed`,children:c.expr})]}),(0,Q.jsx)(`button`,{className:`timeline-drop`,title:`Stop following ${c.expr} (it stays where it is)`,"aria-label":`Stop following ${c.expr}`,onClick:()=>e.run({name:`design.follow`,inputs:{...o,way:s,expr:null}}),children:(0,Q.jsx)(R,{name:`close`,size:14})})]},s):null}),t.hold&&(0,Q.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[(0,Q.jsxs)(`span`,{className:`timeline-label`,title:`Dropped on its corner: it stays there when sizes change or that shape moves. To change it, drag it onto another corner.`,children:[`Held to `,(0,Q.jsx)(`em`,{className:`timeline-typed`,children:s}),` (`,An(t.hold.ways),`)`]}),(0,Q.jsx)(`button`,{className:`timeline-drop`,title:`Let go of ${s} (it stays where it is)`,"aria-label":`Let go of ${s}`,onClick:()=>e.run({name:`design.unhold`,inputs:o}),children:(0,Q.jsx)(R,{name:`close`,size:14})})]})]})}function Zf(e,t){if(e.kind===`sweep`||e.kind===`block`&&e.sweep){let n=(e.kind,e.sweep),r=ln(n.profile),i=Sr(n).reduce((e,t)=>e+t.length,0);return{title:`${e.kind===`sweep`&&e.cut?`Edge profile`:gn(n.profile)?`Rod`:`Molding`} ${gn(n.profile)?`⌀${t(r.wide)}`:`${t(r.wide)} × ${t(r.high)}`}, ${t(Math.round(i*64/25.4)*(25.4/64))} run`,value:r.wide,field:`by`}}if(e.kind===`block`)return{title:`${e.poly?`${or(e.poly)?`Curved shape`:`Shape`} ${t(e.width)} × ${t(e.depth)}`:e.round?`Cylinder ⌀${t(e.width)}`:`Box ${t(e.width)} × ${t(e.depth)}`}, ${t(e.height)} tall`,value:e.height,field:`height`,...e.exprs?.height?{typed:e.exprs.height}:{}};if(e.kind===`edge`)return{title:`${e.shape===`round`?`Round-over`:`Chamfer`} ${t(e.r)} · ${nr(e.axis,e.side)}${e.around?`, all around`:``}`,value:e.r,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}};if(e.kind===`solid`||e.kind===`angle`)return{title:Bn(e),value:0,field:`by`};if(e.joint)return{title:`Joint: ${e.joint.words}`,value:e.by,field:`by`};let n=e.rect.u1-e.rect.u0,r=e.rect.v1-e.rect.v0;return{title:`${e.poly?or(e.poly)?`curved`:`${e.poly.length}-sided`:e.round?`⌀${t(n)}`:`${t(n)} × ${t(r)}`} ${e.through?`hole through`:e.by>0?e.round?`post`:`out`:e.round?`hole`:`pocket`}${e.through?``:` ${e.by>0?`↑`:`↓`}${t(Math.abs(e.by))}`} · ${nr(e.axis,e.side)}`,value:e.by,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}}}var Qf=(e,t)=>t.place??On(e,t.axis,t.rect,!!(t.round||t.poly));function $f(e,t){let n=e[t],r=e[0];if(!n||r?.kind!==`block`)return[];let i=e=>e?{expr:e}:{};if(n.kind===`sweep`||n.kind===`block`&&n.sweep){let e=(n.kind,n.sweep),t=ln(e.profile),r=n.exprs;return gn(e.profile)?[{key:`profileWide`,label:`across`,mm:t.wide,...i(r?.width)}]:[{key:`profileWide`,label:`profile wide`,mm:t.wide,...i(r?.width)},{key:`profileHigh`,label:`profile high`,mm:t.high,...i(r?.height)}]}if(n.kind===`block`){let e={key:`height`,label:`tall`,mm:n.height,...i(n.exprs?.height)};return n.poly?[e]:n.round?[{key:`width`,label:`across`,mm:n.width,...i(n.exprs?.width)},e]:[{key:`width`,label:`wide`,mm:n.width,...i(n.exprs?.width)},{key:`depth`,label:`deep`,mm:n.depth,...i(n.exprs?.depth)},e]}if(n.kind===`edge`)return[{key:`by`,label:n.shape===`round`?`radius`:`chamfer`,mm:n.r,...i(n.exprs?.by)}];if(n.kind===`solid`||n.kind===`angle`||n.joint)return[];let a=Qf(r,n),o=[],s=n.rect.u1-n.rect.u0,c=n.rect.v1-n.rect.v0;n.round?o.push({key:`u.size`,label:`across`,mm:s,...i(a.u.size?.expr)}):n.poly||o.push({key:`u.size`,label:`wide`,mm:s,...i(a.u.size?.expr)},{key:`v.size`,label:`high`,mm:c,...i(a.v.size?.expr)});let[l,u]=kn(n.axis);for(let e of[`u`,`v`]){let t=a[e],s=e===`u`?`left`:`bottom`,c=e===`u`?`right`:`top`,[d,f]=e===`u`?[n.rect.u0,n.rect.u1]:[n.rect.v0,n.rect.v1],p=yr(r,e===`u`?l:u);t.low&&o.push({key:`${e}.low`,label:`from ${s}`,mm:d,...i(t.low.expr)}),t.high&&o.push({key:`${e}.high`,label:`from ${c}`,mm:p-f,...i(t.high.expr)}),t.center&&o.push({key:`${e}.low`,label:`centered, from ${s}`,mm:d})}return n.through||o.push({key:`by`,label:n.by>0?`out`:`in`,mm:Math.abs(n.by),...i(n.exprs?.by)}),o}function ep(e,t,n,r,i,a,o){let s=t[n],c=t[0];if(!s||c?.kind!==`block`)return{ok:!1,error:`Which step?`};let l=dn(i,a,o);if(!l.ok)return l;let u=xn(i)?i.trim():void 0,d=t=>({ok:!0,call:{name:`design.setStep`,inputs:{...e,step:n,...t}}});if(r===`profileWide`||r===`profileHigh`)return l.mm>0?d({[r]:l.mm,...u?{exprs:{[r===`profileWide`?`width`:`height`]:u,unit:o}}:{}}):{ok:!1,error:`A size has to be more than nothing.`};if(s.kind===`sweep`)return{ok:!1,error:`Which number?`};if(s.kind===`block`){let e=s.round&&r===`width`;return d({[r]:l.mm,...e?{depth:l.mm}:{},...u?{exprs:{[r]:u,...e?{depth:u}:{},unit:o}}:{}})}if(r===`by`){let e=s.kind===`push`&&!/^\s*-/.test(i)&&l.mm>0&&s.by<0;return d({by:e?-l.mm:l.mm,...u?{exprs:{by:e?`-(${u})`:u,unit:o}}:{}})}if(s.kind!==`push`)return{ok:!1,error:`Which number?`};let[f,p]=r.split(`.`);if(p===`size`?!(l.mm>0):l.mm<0)return{ok:!1,error:p===`size`?`A size has to be more than nothing.`:`A distance from an edge can't be less than nothing.`};let m=Qf(c,s),[h,g]=kn(s.axis),_={mm:l.mm,...u?{expr:u}:{}},v=e=>{let[t,n]=e===`u`?[s.rect.u0,s.rect.u1]:[s.rect.v0,s.rect.v1];return vr(m[e],p,_,t,n,yr(c,e===`u`?h:g))};return d({place:{...s.round&&p===`size`?{u:v(`u`),v:v(`v`)}:{[f]:v(f)},unit:o}})}function tp(e){let t=e.design,n=t=>wr(t,e.display),[r,i]=(0,X.useState)(e.openStep??null),[a,o]=(0,X.useState)(null),[s,c]=(0,X.useState)(``),[l,u]=(0,X.useState)(null),d={roomId:e.roomId,designId:t.id},f=()=>(o(null),u(null)),m=()=>{if(!a)return;let n=ep(d,t.steps,a.i,a.key,s,e.sizes,e.inputUnit);if(!n.ok)return u(n.error);e.run(n.call),f()};return(0,Q.jsxs)(`div`,{className:`sketch-timeline`,role:`list`,"aria-label":`${t.name}'s steps`,children:[(0,Q.jsxs)(`span`,{className:`timeline-name`,children:[t.name,t.build&&(0,Q.jsxs)(`em`,{className:`timeline-typed`,children:[` · panels`,t.build.open.length?`, open ${t.build.open.join(` & `)}`:``]})]}),t.steps.map((l,p)=>{let h=Zf(l,n),g=$f(t.steps,p),_=g.filter(e=>e.expr).map(e=>`${e.label} = ${e.expr}`),v=p===t.steps.filter(e=>!(e.kind===`push`&&e.joint)).length-1&&p>0;return(0,Q.jsxs)(`div`,{role:`listitem`,className:`timeline-chip${r===p?` editing`:``}`,title:h.title,children:[(0,Q.jsx)(`span`,{className:`timeline-n`,children:p+1}),(0,Q.jsxs)(`button`,{className:`timeline-label`,"aria-expanded":r===p,onClick:()=>(f(),i(r===p?null:p)),children:[h.title,_.length?(0,Q.jsxs)(`em`,{className:`timeline-typed`,children:[` · `,_.join(`, `)]}):null]}),r===p&&g.map(e=>a?.i===p&&a.key===e.key?(0,Q.jsx)(`input`,{autoFocus:!0,"aria-label":`Step ${p+1}: ${e.label}`,value:s,onChange:e=>(c(e.target.value),u(null)),onKeyDown:e=>{e.key===`Enter`&&m(),e.key===`Escape`&&f()},onBlur:f},e.key):(0,Q.jsxs)(`button`,{className:`timeline-num`,title:e.expr?`${e.label}: ${e.expr}`:e.label,onClick:()=>{o({i:p,key:e.key}),u(null),c(e.expr??n(e.mm).replace(/^≈ /,``))},children:[(0,Q.jsx)(`span`,{className:`muted`,children:e.label}),` `,n(e.mm)]},e.key)),v&&a?.i!==p&&(0,Q.jsx)(`button`,{className:`timeline-drop`,title:`Take this step off`,"aria-label":`Take this step off`,onClick:()=>e.run({name:`design.dropStep`,inputs:d}),children:(0,Q.jsx)(R,{name:`close`,size:14})})]},p)}),(0,Q.jsx)(Xf,{roomId:e.roomId,design:t,designs:e.designs??[],inputUnit:e.inputUnit,run:e.run}),(t.joints??[]).filter(e=>e.off).map(e=>(0,Q.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:p(`${e.words}. Move the pieces back together, or right-click and take the joint apart.`),children:(0,Q.jsxs)(`span`,{className:`timeline-label`,children:[(0,Q.jsx)(R,{name:`warn`,size:14}),` `,e.off,`: its joint is off`]})},e.id)),e.warnings?.map(e=>(0,Q.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`Right-click the piece for the fixes: miter the ends, shorten them, or move a rail.`,children:(0,Q.jsxs)(`span`,{className:`timeline-label`,children:[(0,Q.jsx)(R,{name:`warn`,size:14}),` `,e]})},e)),t.unjoined?.map(e=>(0,Q.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`This piece was copied without ${e}, so it is plain here. Join it again if you want the joint.`,children:(0,Q.jsxs)(`span`,{className:`timeline-label`,children:[`Copied without its joint with `,e]})},e)),l&&(0,Q.jsx)(`span`,{className:`timeline-problem`,children:l})]})}var np={x:[1,2],y:[0,2],z:[0,1]},rp=(e,t)=>`${Math.round(e*100)},${Math.round(t*100)}`;function ip(e,t,n){let[r,i]=np[n],a=t=>[e.positions[t*3+r],e.positions[t*3+i]],o=new Map;for(let n=0;n<e.faceOf.length;n++){if(e.faceOf[n]!==t)continue;let r=[0,1,2].map(t=>a(e.triangles[n*3+t]));for(let e=0;e<3;e++){let t=r[e],n=r[(e+1)%3],i=[rp(...t),rp(...n)].sort().join(`|`),a=o.get(i);a?a.n++:o.set(i,{a:t,b:n,n:1})}}let s=[...o.values()].filter(e=>e.n===1),c=[],l=new Set(s);for(;l.size;){let e=l.values().next().value;l.delete(e);let t=[e.a,e.b];for(let e=0;e<1e5;e++){let e=t[t.length-1],n=[...l].find(t=>rp(...t.a)===rp(...e)||rp(...t.b)===rp(...e));if(!n)break;l.delete(n),t.push(rp(...n.a)===rp(...e)?n.b:n.a)}c.push(t)}if(c.length<=1)return[];let u=e=>({u0:Math.min(...e.map(e=>e[0])),v0:Math.min(...e.map(e=>e[1])),u1:Math.max(...e.map(e=>e[0])),v1:Math.max(...e.map(e=>e[1]))}),d=e=>(e.u1-e.u0)*(e.v1-e.v0),f=c.map(u),p=f.reduce((e,t)=>d(t)>d(e)?t:e),m=[];for(let e=0;e<c.length;e++){if(f[e]===p)continue;let t=f[e];if(!c[e].every(([e,n])=>Math.abs(e-t.u0)<.01||Math.abs(e-t.u1)<.01||Math.abs(n-t.v0)<.01||Math.abs(n-t.v1)<.01))return`shaped`;m.push(t)}return m}function ap(e,t){if(!t.length)return[e];let n=[...new Set([e.u0,e.u1,...t.flatMap(e=>[e.u0,e.u1])])].filter(t=>t>=e.u0&&t<=e.u1).sort((e,t)=>e-t),r=[...new Set([e.v0,e.v1,...t.flatMap(e=>[e.v0,e.v1])])].filter(t=>t>=e.v0&&t<=e.v1).sort((e,t)=>e-t),i=[];for(let e=0;e+1<r.length;e++){let a=null;for(let o=0;o+1<n.length;o++){let s={u0:n[o],v0:r[e],u1:n[o+1],v1:r[e+1]},c=(s.u0+s.u1)/2,l=(s.v0+s.v1)/2;t.some(e=>c>e.u0&&c<e.u1&&l>e.v0&&l<e.v1)?(a&&i.push(a),a=null):a=a===null?s:{u0:a.u0,v0:a.v0,u1:s.u1,v1:a.v1}}a&&i.push(a)}return i}function op(e,t){let n=Math.abs(t.x),r=Math.abs(t.y),i=Math.abs(t.z);return n>=r&&n>=i?{axis:`x`,side:t.x>0?1:-1,at:t.x>0?e.x1:e.x0,rect:{u0:e.y0,v0:e.z0,u1:e.y1,v1:e.z1}}:r>=i?{axis:`z`,side:t.y>0?1:-1,at:t.y>0?e.z1:e.z0,rect:{u0:e.x0,v0:e.y0,u1:e.x1,v1:e.y1}}:{axis:`y`,side:t.z>0?1:-1,at:t.z>0?e.y1:e.y0,rect:{u0:e.x0,v0:e.z0,u1:e.x1,v1:e.z1}}}var sp=new WeakMap;function cp(e,t,n){let r=sp.get(e);r||sp.set(e,r=new Map);let i=r.get(t);return i===void 0&&r.set(t,i=ip(e,t,n)),i}function lp(e){let t=e.object.userData.solid;if(t){let n=e.faceIndex===void 0||e.faceIndex===null?void 0:t.faceOf[e.faceIndex],r=n===void 0?void 0:t.faces[n],i=r?Kn(r):null;if(!i||n===void 0)return null;let a=cp(t,n,i.axis);return{...i,index:n,...a===`shaped`||a.length?{holes:a}:{}}}return e.face&&e.object.userData.block?op(e.object.userData.block,e.face.normal):null}function up(e,t){let n=e.kind===`floor`?`z`:e.face.axis,r=n===`z`?t===`u`?`x`:`y`:n===`x`?t===`u`?`y`:`z`:t===`u`?`x`:`z`;return r===`x`?{color:`#d93025`,name:`red`}:r===`y`?{color:`#2e9e3e`,name:`green`}:{color:`#1d4fd8`,name:`blue`}}function dp(e){let t=e.object.userData.solid;return t&&e.faceIndex!==void 0&&e.faceIndex!==null?t.faceOf[e.faceIndex]:void 0}var fp=new WeakMap;function pp(e){return e instanceof G&&(!Object.prototype.hasOwnProperty.call(e,`raycast`)||!!e.userData.clipped)}function mp(e){e.updateMatrixWorld(!0);let t=[];return e.traverse(e=>{if(!pp(e))return;let n=e.geometry;n.boundingBox||n.computeBoundingBox(),t.push({mesh:e,box:n.boundingBox.clone().applyMatrix4(e.matrixWorld)})}),fp.set(e,{list:t,children:new Set(e.children)}),t}var hp=[];function gp(e,t){hp.length=0;for(let n of t)e.ray.intersectsBox(n.box)&&n.mesh.raycast(e,hp);return hp.slice().sort((e,t)=>e.distance-t.distance)}function _p(e,t){let n=fp.get(t);if(!n)return e.intersectObjects(t.children,!0).filter(e=>pp(e.object));let r=gp(e,n.list),i=t.children.filter(e=>!n.children.has(e));return i.length?[...r,...e.intersectObjects(i,!0).filter(e=>pp(e.object))].sort((e,t)=>e.distance-t.distance):r}var vp=e=>`${e.u.toFixed(3)},${e.v.toFixed(3)}`;function yp(e,t,n){let r=e=>Math.round(e*1e3)/1e3,i=t=>_n(n,{x:r(e.positions[t*3]),y:r(e.positions[t*3+1]),z:r(e.positions[t*3+2])}),a=new Map,o=e.triangles.length/3;for(let n=0;n<o;n++)if(e.faceOf[n]===t)for(let t=0;t<3;t++){let r=e.triangles[n*3+t],i=e.triangles[n*3+(t+1)%3],o=r<i?`${r}-${i}`:`${i}-${r}`,s=a.get(o);s?s[2]++:a.set(o,[r,i,1])}let s=new Map,c=new Map;for(let[e,t,n]of a.values()){if(n!==1)continue;let r=i(e),a=i(t);c.set(vp(r),r),c.set(vp(a),a),(s.get(vp(r))??s.set(vp(r),[]).get(vp(r))).push(a),(s.get(vp(a))??s.set(vp(a),[]).get(vp(a))).push(r)}let l=new Set,u=[];for(let e of c.keys()){if(l.has(e))continue;let t=[],n=e,r;for(;n&&!l.has(n);){l.add(n),t.push(c.get(n));let e=(s.get(n)??[]).find(e=>vp(e)!==r&&!l.has(vp(e)))??void 0;r=n,n=e?vp(e):void 0}t.length>=3&&u.push(t)}let d=[],f=[];for(let e of u){for(let t=0;t<e.length;t++)f.push({a:e[t],b:e[(t+1)%e.length]});let t=e.filter((t,n)=>{let r=e[(n-1+e.length)%e.length],i=e[(n+1)%e.length],a=(t.u-r.u)*(i.v-t.v)-(t.v-r.v)*(i.u-t.u),o=Math.hypot(t.u-r.u,t.v-r.v)*Math.hypot(i.u-t.u,i.v-t.v);return o>0&&Math.abs(a)/o>.001}),n={u:e.reduce((e,t)=>e+t.u,0)/e.length,v:e.reduce((e,t)=>e+t.v,0)/e.length},r=e.map(e=>Math.hypot(e.u-n.u,e.v-n.v)),i=r.reduce((e,t)=>e+t,0)/r.length;if(t.length>=12&&r.every(e=>Math.abs(e-i)<Math.max(.05,i*.01)))d.push({...n,kind:`center`});else for(let e=0;e<t.length;e++){let n=t[e],r=t[(e+1)%t.length];d.push({...n,kind:`corner`}),d.push({u:(n.u+r.u)/2,v:(n.v+r.v)/2,kind:`midpoint`})}}return{points:d,segments:f}}function bp(e,t){return[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].every(([t,n])=>e.points.some(e=>e.kind===`corner`&&Math.abs(e.u-t)<.05&&Math.abs(e.v-n)<.05))}var xp={corner:`endpoint`,midpoint:`midpoint`,center:`center`};function Sp(e,t,n,r,i){let a=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(t){let o=null;for(let n of t.points)a(n,e)<=i&&(!o||a(n,e)<a(o,e)-1e-9)&&(o=n);if(o)return{p:{u:o.u,v:o.v},kind:o.kind,words:xp[o.kind],guides:[]};let s=null,c=i;for(let n of t.segments){let t=n.b.u-n.a.u,r=n.b.v-n.a.v,i=t*t+r*r;if(i===0)continue;let o=Math.max(0,Math.min(1,((e.u-n.a.u)*t+(e.v-n.a.v)*r)/i)),l={u:n.a.u+o*t,v:n.a.v+o*r};a(l,e)<=c&&(c=a(l,e),s={p:l,s:n})}if(s){let{a:t,b:i}=s.s,a=n?Cp(e,n,r):e,o=(e,t,n)=>Math.min(Math.max(t,n),Math.max(Math.min(t,n),e));return{p:Math.abs(t.v-i.v)<1e-6?{u:o(a.u,t.u,i.u),v:t.v}:Math.abs(t.u-i.u)<1e-6?{u:t.u,v:o(a.v,t.v,i.v)}:s.p,kind:`edge`,words:`on edge`,guides:[]}}let l=null,u=null;for(let n of t.points)Math.abs(n.u-e.u)<=i&&(!l||Math.abs(n.u-e.u)<Math.abs(l.u-e.u))&&(l=n),Math.abs(n.v-e.v)<=i&&(!u||Math.abs(n.v-e.v)<Math.abs(u.v-e.v))&&(u=n);if(l||u){let t=n?Cp(e,n,r):e,i={u:l?l.u:t.u,v:u?u.v:t.v},a=[l,u].filter(e=>!!e).map(e=>({from:{u:e.u,v:e.v},to:i})),o=e=>xp[e.kind];return l&&u&&l.kind===`midpoint`&&u.kind===`midpoint`&&(l.u!==u.u||l.v!==u.v)?{p:i,kind:`middle`,words:`dead center`,guides:a}:{p:i,kind:`lined-up`,words:l&&u?`lined up with two ${l.kind===u.kind?o(l)+`s`:`points`}`:`lined up with ${o(l??u)}`,guides:a}}}if(n){let t=(n.u0+n.u1)/2,a=(n.v0+n.v1)/2,o=Cp(e,n,r),s=Math.abs(e.u-t)<=i,c=Math.abs(e.v-a)<=i;return s||c?{p:{u:s?t:o.u,v:c?a:o.v},kind:`middle`,words:s&&c?`dead center`:`centered`,guides:[]}:{p:o,kind:`step`,words:``,guides:[]}}return{p:{u:Math.round(e.u/r)*r,v:Math.round(e.v/r)*r},kind:`step`,words:``,guides:[]}}function Cp(e,t,n){let r=(e,t,r)=>Math.min(r,Math.max(t,t+Math.round((Math.min(r,Math.max(t,e))-t)/n)*n));return{u:r(e.u,t.u0,t.u1),v:r(e.v,t.v0,t.v1)}}function wp(e,t,n,r,i,a,o){let s=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(n&&!o){let r=null;for(let i of n.points)s(i,e)<=a&&s(i,t)>1e-6&&(!r||s(i,e)<s(r,e))&&(r=i);if(r)return{p:{u:r.u,v:r.v},kind:r.kind,words:xp[r.kind],guides:[]}}let c=e.u-t.u,l=e.v-t.v,u=Math.atan2(Math.abs(l),Math.abs(c))*180/Math.PI,d=o??(Math.hypot(c,l)>a&&u<=4?`u`:Math.hypot(c,l)>a&&u>=86?`v`:void 0);if(d){let r=d===`u`?e.u:e.v,o=d===`u`?t.u:t.v,s=o+Math.round((r-o)/i)*i,c=[],l=``,u=null;for(let e of n?.points??[]){let t=d===`u`?e.u:e.v;Math.abs(t-r)<=a&&(!u||Math.abs(t-r)<Math.abs((d===`u`?u.u:u.v)-r))&&(u=e)}u&&(s=d===`u`?u.u:u.v);let f=d===`u`?{u:s,v:t.v}:{u:t.u,v:s};return u&&(c=[{from:{u:u.u,v:u.v},to:f}],l=`lined up with ${xp[u.kind]}`),{p:f,kind:`axis`,words:l,guides:c,axis:d}}return Sp(e,n,r,i,a)}function Tp(e,t,n){let r=t.u-e.u,i=t.v-e.v,a=Math.hypot(r,i);return a<1e-9?{u:e.u+n,v:e.v}:{u:e.u+r/a*n,v:e.v+i/a*n}}function Ep(e,t){return e.flatMap(e=>{let n=Un(Qn(e.steps));if(!n||Math.abs((e.at.z??0)+n.z1-n.z0-t)>.5)return[];let r=Br(e);return[r.x0,r.x1].flatMap(e=>[r.y0,r.y1].map(n=>({x:e,y:n,z:t})))})}function Dp(e,t,n,r,i){let a=(e,t)=>t+Math.round((e-t)/r)*r,o={u:a(e.u,t.u),v:a(e.v,t.v)},s=[...n,t].map(e=>({u:e.u,v:e.v,kind:`corner`})),c=s.find(t=>Math.hypot(t.u-e.u,t.v-e.v)<=i);return c&&(c.u!==t.u||c.v!==t.v)?Sp(e,{points:s,segments:[]},null,r,i):Sp(o,{points:s,segments:[]},null,r,i)}function Op(e,t,n){let r=null,i=n;for(let n of e){let e=Math.hypot(n.x-t.x,n.y-t.y);e<=i&&(r=n,i=e)}return r}function kp(e){let{renderer:t,camera:n,content:r,jobNow:i,roomNow:a,sketchNow:o,unitNow:s,setHint:c}=e,l=e=>{let i=t.domElement.getBoundingClientRect(),a=new qe;return a.setFromCamera(new gt((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),_p(a,r).find(e=>e.object.userData.cabinetId)?.object.userData.cabinetId},u=e=>{let r=t.domElement.getBoundingClientRect(),i=new qe;return i.setFromCamera(new gt((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),n),i},d=e=>{let t=null;return r.traverse(n=>{!t&&n instanceof G&&n.userData.designId===e&&n.parent&&(t=n)}),t},f=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(t.kind===`floor`&&t.stand)return pd(n,r,t.stand);if(t.kind===`floor`){if(Math.abs(r.y)<1e-9)return null;let t=-n.y/r.y;if(t<=0)return null;let i=e.ray.at(t,new K);return{u:i.x,v:i.z}}let i=d(t.designId);if(!i?.parent)return null;let a=i.parent,o=i.userData.lift??0;a.updateMatrixWorld();let s=a.worldToLocal(n.clone()),c=a.worldToLocal(n.clone().add(r)).sub(s),l=t.face,u=l.axis===`x`?`x`:l.axis===`y`?`z`:`y`,f=l.axis===`z`?l.at+o:l.at;if(Math.abs(c[u])<1e-9)return null;let p=s.clone().addScaledVector(c,(f-s[u])/c[u]);return _n(l.axis,{x:p.x,y:p.z,z:p.y-o})},p=(e,t)=>{if(e.kind===`floor`&&e.stand){let n=md(e.stand,t);return new K(n.x,n.y,n.z)}if(e.kind===`floor`)return new K(t.u,0,t.v);let n=d(e.designId);if(!n?.parent)return null;let r=n.userData.lift??0,i=lr(e.face.axis,e.face.at,t);return n.parent.updateMatrixWorld(),n.parent.localToWorld(new K(i.x,i.z+r,i.y))},m=e=>{let r=t.domElement.getBoundingClientRect(),i=e.clone().project(n);return{x:(i.x+1)/2*r.width,y:(1-i.y)/2*r.height}},h=new WeakMap,g=e=>{if(e.kind!==`face`||e.index===void 0)return null;let t=d(e.designId)?.userData.solid;if(!t)return null;let n=h.get(t);n||h.set(t,n=new Map);let r=n.get(e.index);return r||n.set(e.index,r=yp(t,e.index,e.face.axis)),r},_=(e,r,i=[])=>{let a=p(r,e),o=t.domElement.getBoundingClientRect(),s=2*(a?n.position.distanceTo(a):3e3)*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,o.height),c=g(r),l=i.map(e=>({...e,kind:`corner`})),u=b(r),d=Sp(e,c||l.length||u.segments.length?{points:[...c?.points??[],...l,...u.points],segments:[...c?.segments??[],...u.segments]}:null,r.kind===`face`?r.face.rect:null,Tu,_d()*s);return(d.kind===`edge`||d.kind===`corner`)&&Ir(d.p,u.segments)?{...d,words:`on guide`}:d},v=(e,r,o)=>{let s=p(r,e),c=t.domElement.getBoundingClientRect(),l=s?n.position.distanceTo(s):3e3,u=_d()*(2*l*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,c.height)),d=i.current.rooms?.find(e=>e.id===a.current)?.designs??[];return Dp(e,o,s?Ep(d,s.y).map(e=>y(r,e)):[],Tu,u)},y=(e,t)=>{if(e.kind===`floor`)return{u:t.x,v:t.y,off:t.z};let n=d(e.designId);if(!n?.parent)return{u:0,v:0,off:1/0};n.parent.updateMatrixWorld();let r=n.parent.worldToLocal(new K(t.x,t.z,t.y)),i={x:r.x,y:r.z,z:r.y-(n.userData.lift??0)};return{..._n(e.face.axis,i),off:i[e.face.axis]-e.face.at}},b=e=>{let t=o.current?i.current.rooms?.find(e=>e.id===a.current)?.guides??[]:[];return Ar(t,t=>y(e,t),e.kind===`face`?e.face.rect:null)},x=e=>({x:e.x,y:e.z,z:e.y}),S=(e,n)=>{let r=n.object.geometry?.getAttribute(`position`);if(!r||!n.face)return null;let i=t.domElement.getBoundingClientRect(),a={x:e.clientX-i.left,y:e.clientY-i.top};return Op([n.face.a,n.face.b,n.face.c].map(e=>{let t=new K().fromBufferAttribute(r,e).applyMatrix4(n.object.matrixWorld),i=m(t);return{x:i.x,y:i.y,world:t,screen:i}}),a,_d()*1.5)},C=e=>{let t=u(e),n=T(t);if(n===`curved`||n===`blocked`){let n=_p(t,r).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face),i=typeof n?.object.userData.designId==`string`&&!!te(n.object.userData.designId)?.steps.some(e=>e.kind===`angle`),a=n?.face&&i?S(e,n):null;c(a?{marker:{...a.screen,kind:`corner`},guides:[]}:null);let o=a?a.world:n?.point;return n&&o?{at:x(o),...n.object.userData.designId?{designId:n.object.userData.designId}:{}}:null}let i=f(t,n);if(!i)return null;let a=_(i,n);w(n,a,{words:void 0});let o=p(n,a.p);if(!o)return null;let s=e=>x(p(n,e));return{at:x(o),on:a.p,...n.kind===`face`?{designId:n.designId}:{},plane:{face:n.kind===`face`?n.face.rect:null,toRoom:s,under:e=>f(u(e),n)}}},w=(e,t,n)=>{let r=p(e,t.p),i=r&&t.kind!==`step`?{...m(r),kind:t.kind}:null,a=t.guides.flatMap(t=>{let n=p(e,t.from),r=p(e,t.to);if(!n||!r)return[];let i=m(n),a=m(r);return[{x1:i.x,y1:i.y,x2:a.x,y2:a.y}]});c({marker:i,guides:a,...n})},T=e=>{let t=_p(e,r).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);if(!t||t.object.userData.floor)return{kind:`floor`};if(!t.object.userData.designId)return`blocked`;let n=lp(t);return n?{kind:`face`,designId:t.object.userData.designId,face:n,index:dp(t)}:`curved`},E=()=>i.current.sizes??[],D=e=>{let t=dn(e,E(),s.current);return t.ok?{ok:!0,mm:t.mm,expr:xn(e)?e.trim():void 0}:t},O=e=>{let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim()).filter(Boolean)},k=e=>O(e).length===2||!xn(e)&&/[x×]/i.test(e),A=e=>{let t=O(e);if(t.length===2){let e=D(t[0]);if(!e.ok)return e;let n=D(t[1]);return n.ok?!(e.mm>0)||!(n.mm>0)?{ok:!1,error:`A size has to be more than nothing.`}:{ok:!0,width:e.mm,height:n.mm,exprs:{...e.expr?{width:e.expr}:{},...n.expr?{height:n.expr}:{}}}:n}let n=Ln(e,{inputUnit:s.current});return n.ok?{...n,exprs:{}}:n},j=e=>{let t=O(e);return t.length>1||xn(e)||e.includes(`,`)?t:e.split(/[x×]/i).map(e=>e.trim()).filter(Boolean)},M=e=>j(e).length===3,N=e=>{let t=j(e);if(t.length!==3)return{ok:!1,error:`Three sizes: 24,24,30`};let n=t.map(e=>D(e));for(let e of n)if(!e.ok)return e;let r=n.map(e=>e.ok?e.mm:0);return r[0]>0&&r[1]>0&&r[2]!==0?{ok:!0,sizes:r,exprs:n.map(e=>e.ok?e.expr:void 0)}:{ok:!1,error:`A size has to be more than nothing.`}},ee=e=>j(e).map(e=>{let t=D(e);return t.ok?t.mm:null}),te=e=>i.current.rooms?.find(e=>e.id===a.current)?.designs?.find(t=>t.id===e);return{designNow:te,fmt:e=>Me(V(i.current))(e),unit:()=>s.current,cabinetAt:l,rayAt:u,meshOf:d,pointOn:f,toWorld:p,toScreen:m,featuresOf:g,inferAt:_,inferSpan:v,inTarget:y,guidesOn:b,inRoom:x,snapSpot:C,showHint:w,targetAt:T,sizesNow:E,readLen:D,splitTop:O,isPair:k,readPair:A,isTriple:M,readTriple:N,partsSoFar:ee}}var Ap=e=>{let t=Math.hypot(e.x,e.y);return t<1e-9?0:Math.abs(e.x)/t};function jp(e,t){return Ap(e)>=Ap(t)-1e-6}function Mp(e,t,n){return n?{u:e,v:t}:{u:t,v:e}}function Np(e,t,n){return n?[e,t]:[t,e]}function Pp(e,t){return[`width (left to right)`,e?`height`:`depth`,t]}function Fp(e,t,n){let r=e=>e!=null&&e>0?e:void 0;return t&&e.length===1&&!n?{third:r(e[0])}:{first:r(e[0]),second:r(e[1]),third:r(e[2])}}function Ip(e,t){if(e.kind===`floor`)return e.stand?Pp(!0,`thickness`):Pp(!1,`height`);let n=e.face.axis===`z`;return Pp(!n,t&&n?`height`:`how far out`)}function Lp(e,t){let n=(e.match(/[,x×]/gi)??[]).length;return t&&n===0?2:Math.min(2,n)}function Rp(e,t){let{rayAt:n,targetAt:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,readLen:c,fmt:l}=e,{renderer:u,camera:d,sketchNow:f,toolNow:p,runNow:m,roomNow:h,pickRef:g,setHint:_,setCarryInfo:v}=t,y=null,b=null,x=``,S={r:Cr(1/4),shape:`round`},C=()=>f.current&&p.current===`edge`,w=e=>{let t=n(e),o=r(t);if(o===`curved`||o===`blocked`||o.kind!==`face`)return null;let c=i(t,o);if(!c)return null;let l=a(o,c),f=u.domElement.getBoundingClientRect(),p=l?d.position.distanceTo(l):3e3,m=vd(14)*(2*p*Math.tan(d.fov/2*Math.PI/180)/Math.max(1,f.height)),h=o.face.rect,g=[{target:o,along:`u`,c:h.v0,from:h.u0,to:h.u1,inward:1,d:Math.abs(c.v-h.v0)},{target:o,along:`u`,c:h.v1,from:h.u0,to:h.u1,inward:-1,d:Math.abs(c.v-h.v1)},{target:o,along:`v`,c:h.u0,from:h.v0,to:h.v1,inward:1,d:Math.abs(c.u-h.u0)},{target:o,along:`v`,c:h.u1,from:h.v0,to:h.v1,inward:-1,d:Math.abs(c.u-h.u1)}].sort((e,t)=>e.d-t.d)[0];if(g.d<=m)return g;let _=s(o);return _&&bp(_,h)?{...g,whole:!0}:null},T=(e,t,n,r)=>{if(!e)return _(null),v(null);let i=a(e.target,e.along===`u`?{u:e.from,v:e.c}:{u:e.c,v:e.from}),s=a(e.target,e.along===`u`?{u:e.to,v:e.c}:{u:e.c,v:e.to});if(e.whole){let t=e.target.face.rect,n=[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].flatMap(([t,n])=>{let r=a(e.target,{u:t,v:n});return r?[o(r)]:[]});_({marker:null,guides:[],path:{pts:n,rubber:null,closed:!0}})}else if(i&&s){let e=o(i),t=o(s);_({marker:null,guides:[],carry:{x1:e.x,y1:e.y,x2:t.x,y2:t.y,color:`#1d6fb8`}})}v({mouse:t,text:n,sub:r})};return{edging:C,edgeMove:e=>{if(b)return;let t=u.domElement.getBoundingClientRect();y=w(e),T(y,{x:e.clientX-t.left,y:e.clientY-t.top},y?.whole?`Click for all four edges`:`Click this edge`,`then type its size (last: ${l(S.r)}${S.shape===`chamfer`?` chamfer`:``})`)},edgeClick:e=>{let t=u.domElement.getBoundingClientRect(),n=w(e);b=n,x=``,n&&g.current({designId:n.target.designId,face:null}),T(n,{x:e.clientX-t.left,y:e.clientY-t.top},n?`Round-over: type the size`:``,`1/4 Enter · c1/4 for a chamfer · Enter alone: the last size`)},edgeKey:e=>{if(C()&&!b&&hd.on&&e.key===`c`&&!kd(e))return e.preventDefault(),!0;if(!C()||!b)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=b,r={x:60,y:60};if(e.preventDefault(),e.stopPropagation(),e.key===`Escape`)return b=null,T(null,r,``,``),!0;if(e.key===`Backspace`)x=x.slice(0,-1);else if(e.key===`Enter`){let e=x.trim(),t=/^c(?![a-z_])/i.test(e),i=e?c(e.replace(/^c(?![a-z_])\s*/i,``)):{ok:!0,mm:S.r};if(!i.ok||!(i.mm>0))return T(n,r,`${x}▏`,i.ok?`How big?`:i.error),!0;let a=e?t?`chamfer`:`round`:S.shape;return S={r:i.mm,shape:a},m.current?.({name:`design.edge`,inputs:{roomId:h.current,designId:n.target.designId,axis:n.target.face.axis,side:n.target.face.side,at:n.target.face.at,...n.whole?{around:n.target.face.rect}:{along:n.along,c:n.c,from:n.from,to:n.to,inward:n.inward},r:i.mm,shape:a}}),b=null,x=``,_(null),v(null),!0}else if(e.key.length===1)x+=e.key;else return!1;return T(n,r,`${x}▏ Enter`,/^c(?![a-z_])/i.test(x)?`a chamfer`:`a round-over`),!0}}}var zp=20;function Bp(e,t,n){let r=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI,i=Math.hypot(e,t)>zp,a=n??(i&&r<=12?`x`:i&&r>=78?`y`:void 0);return a===`x`?{dx:e,dy:0}:a===`y`?{dx:0,dy:t}:{dx:e,dy:t}}function Vp(e,t){if(e===0&&t===0)return``;if(t===0)return`on red axis`;if(e===0)return`on green axis`;let n=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI;return`off square ${Math.max(1,Math.round(Math.min(n,90-n)))}°`}var Hp=e=>Math.round(e*1e6)/1e6+0;function Up(e){let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim())}function Wp(e,t,n,r){let i=Up(e);if(i.length>3)return{ok:!1,error:`Across, out, up: 18,0,30`};if(i.length>1){let e=[];for(let t of i){let n=r(t||`0`);if(!n.ok)return n;e.push(Hp(n.mm))}let[t=0,n=0,a=0]=e;return t===0&&n===0&&a===0?{ok:!1,error:`How far?`}:{ok:!0,dx:t,dy:n,dz:a}}let a=/^\s*-/.test(e),o=r(e.replace(/^\s*-/,``));if(!o.ok)return o;if(!(o.mm>0))return{ok:!1,error:`How far?`};let s=n===`y`?0:t.dx,c=n===`x`?0:t.dy;Math.hypot(s,c)<1e-9&&(s=n===`y`?0:1,c=+(n===`y`));let l=Math.hypot(s,c),u=(a?-1:1)*o.mm;return{ok:!0,dx:Hp(s/l*u),dy:Hp(c/l*u),dz:0}}function Gp(e,t){let n=Up(e);if(n.length>1){let e=Object.fromEntries([`x`,`y`,`z`].flatMap((e,t)=>xn(n[t]??``)?[[e,n[t]]]:[]));return Object.keys(e).length?e:void 0}let r=e.replace(/^\s*-/,``).trim();if(!xn(r)||t.dx!==0&&t.dy!==0)return;let i=t.dy===0?`x`:`y`,a=i===`x`?t.dx:t.dy;return{[i]:a<0?`-(${r})`:r}}var Kp=e=>Math.round(e*1e6)/1e6;function qp(e,t){let n=/^\s*\/\s*(\d+)\s*$/.exec(e);if(n){let e=Number(n[1]);if(e<2||e>50)return null;let r=t.dz?Kp(t.dz/e):0;return{count:e-1,dx:Kp(t.dx/e),dy:Kp(t.dy/e),...r?{dz:r}:{}}}let r=/^\s*(?:[x*]\s*)?(\d+)\s*[x*]?\s*$/i.exec(e),i=r?Number(r[1]):0;return i<2||i>50?null:{count:i-1,dx:t.dx,dy:t.dy,...t.dz?{dz:t.dz}:{}}}function Jp(e){let t=/^\s*\/\s*(\d*)\s*$/.exec(e);if(t){let e=Number(t[1]);return t[1]?e<2||e>50?`Between 2 and 50 spaces`:`${e} equal spaces between the first and the copy: ${e-1} more in between`:`/ and a number: that many equal spaces between the first and the copy`}let n=/^\s*(?:[x*]\s*)?(\d*)\s*[x*]?\s*$/i.exec(e),r=n?.[1]?Number(n[1]):0;return n?r?r<2||r>50?`Between 2 and 50 in the row`:`A row of ${r}, each as far from the last as the copy (${r-1} more)`:`x and a number: a row of that many, each as far apart as the copy`:`x4: a row of 4 · /4: 4 equal spaces between`}var Yp=new Set([`corner`,`midpoint`,`center`]);function Xp(e,t){let{rayAt:n,pointOn:r,toWorld:i,toScreen:a,inferAt:o,readLen:s,designNow:c,fmt:u,unit:d}=e,{renderer:f,scene:p,content:m,jobNow:h,roomNow:g,sketchNow:_,toolNow:v,runNow:y,selectedNow:b,insideNow:x,setPickMany:S,pickRef:C,dropCarry:w,designsNow:T,setHint:E,setCarryInfo:D}=t,O=null,k=null,A=``,j=()=>_.current&&(v.current===`move`||v.current===`rotate`||v.current===`copy`),M=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(Math.abs(r.y)<1e-9)return null;let i=(t-n.y)/r.y;return i>0?e.ray.at(i,new K):null},N=()=>{if(O){for(let e of O.ghosts)p.remove(e);for(let e of O.holders)e.visible=!0;O=null,E(null),D(null)}},ee=e=>{let t=e.clone();return t.traverse(e=>{e.raycast=()=>{},e instanceof G&&(e.material=new qt({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}))}),p.add(t),t},te=e=>{let a=n(e),s=_p(a,m).filter(e=>e.object.visible&&e.object.userData.designId&&e.face),u=t.chosenUnder?.(),d=u&&s.find(e=>e.object.userData.designId===u)||s[0];if(!d)return!1;let p=d.object.userData.designId,h=c(p);if(!h)return!1;let g=b.current.includes(p)?b.current:l(T(),p,x.current);b.current.includes(p)||S.current([]);let _=m.children.filter(e=>g.includes(e.userData.designId)),y=lp(d),w=d.point.clone(),E=!1,D;if(y){let e={kind:`face`,designId:p,face:y,index:dp(d)},t=r(a,e),n=t?o(t,e):null,s=n?i(e,n.p):null;s&&(w=s),E=!!n&&Yp.has(n.kind),D=E?n.kind:void 0}let k=Un(Qn(h.steps)),A=h.at.angle*Math.PI/180,j=k?(k.x0+k.x1)/2:0,N=k?(k.y0+k.y1)/2:0,te=new K(h.at.x+j*Math.cos(A)-N*Math.sin(A),0,h.at.y+j*Math.sin(A)+N*Math.cos(A));if(g.length>1){let e=Mr(T().filter(e=>g.includes(e.id)));te.set(e.x,0,e.y)}let P=M(a,0)??te.clone(),re=f.domElement.getBoundingClientRect();O={mode:v.current===`rotate`?`rotate`:`move`,designId:p,ids:g,holders:_,ghosts:_.map(ee),start:w,byPoint:E,...D?{grabKind:D}:{},dx:0,dy:0,copy:v.current===`copy`,clicked:!1,typing:``,mouse:{x:e.clientX-re.left,y:e.clientY-re.top},center:te,a0:Math.atan2(P.z-te.z,P.x-te.x),turn:0};for(let e of _)e.visible=v.current===`copy`;return C.current({designId:p,face:null}),ne(),!0},ne=e=>{let t=O;if(!t)return;let n=c(t.designId);if(t.mode===`move`){t.ghosts.forEach((e,n)=>e.position.copy(t.holders[n].position).add(new K(t.dx,0,t.dy)));let n=a(t.start),r=a(t.start.clone().add(new K(t.dx,0,t.dy))),i=t.dy===0&&t.dx!==0?`#d93025`:t.dx===0&&t.dy!==0?`#2e9e3e`:`#33414a`;E({marker:e?{...a(e.w),kind:e.kind}:null,guides:[],carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:i}});let o=Math.hypot(t.dx,t.dy),s=Vp(t.dx,t.dy),l=[t.snapped,t.on?`will stay held to ${c(t.on.designId)?.name??`it`}`:``].filter(Boolean).join(` · `);$d.set(t.snapped??null),D({mouse:t.mouse,text:`${t.copy?`Copy `:``}${u(o)}`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:[l||s,t.copy?`Ctrl: move instead`:`Ctrl: copy · type a distance, or 0,0,30 to go up`].filter(Boolean).join(` · `))})}else if(n){t.ghosts.forEach((e,r)=>{let i=c(t.holders[r].userData.designId)??n,a=t.ids.length>1?Fr(i,{x:t.center.x,y:t.center.z},t.turn):gr(n,n.at.angle+t.turn);e.position.set(a.x,0,a.y),e.rotation.y=-(a.angle*Math.PI)/180});let e=a(t.center);E({marker:null,guides:[],protractor:{cx:e.x,cy:e.y,x2:t.mouse.x,y2:t.mouse.y}}),D({mouse:t.mouse,text:`${Math.round(t.turn)}°`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:`15° steps · type an angle`)})}},P=e=>{let t=O;if(!t)return;let a=f.domElement.getBoundingClientRect();t.mouse={x:e.clientX-a.left,y:e.clientY-a.top};let s=n(e);if(t.on=void 0,t.snapped=void 0,t.mode===`rotate`){let e=M(s,0);if(!e)return;let n=(Math.atan2(e.z-t.center.z,e.x-t.center.x)-t.a0)*180/Math.PI;return n=(n%360+540)%360-180,t.turn=Math.round(n/15)*15,ne()}let l=_p(s,m).find(e=>e.object.visible&&e.object.userData.designId&&!t.ids.includes(e.object.userData.designId)&&e.face),u=l?lp(l):null;if(l&&u){let e={kind:`face`,designId:l.object.userData.designId,face:u,index:dp(l)},n=r(s,e),a=n?o(n,e):null;if(a&&(a.kind===`corner`||a.kind===`midpoint`||a.kind===`center`||a.kind===`edge`)){let n=i(e,a.p);if(n)return t.dx=Math.round((n.x-t.start.x)*1e6)/1e6,t.dy=Math.round((n.z-t.start.z)*1e6)/1e6,t.byPoint&&t.ids.length===1&&Yp.has(a.kind)&&(t.on={designId:e.designId,at:{x:n.x,y:n.z,z:n.y}}),t.snapped=ef(t.grabKind??null,a.kind,c(e.designId)?.name??`the piece`),ne({w:n,kind:a.kind})}}let d=M(s,t.start.y);if(!d)return;let p=d.x-t.start.x,h=d.z-t.start.z;({dx:p,dy:h}=Bp(p,h,t.lock)),t.dx=Math.round(p/Tu)*Tu,t.dy=Math.round(h/Tu)*Tu,ne()};w.current=()=>N();let re=()=>{let e=O;e&&(ie=e.mouse);let t=y.current;if(!e||!t)return N();let n=e.named?{named:e.named}:{},r=c(e.designId);if(!r)return N();if(e.ids.length>1){let r={roomId:g.current,designIds:e.ids},i=e.dz??0;if(e.mode===`rotate`)e.turn!==0&&t({name:`design.rotateMany`,inputs:{...r,by:e.turn}});else if(e.dx!==0||e.dy!==0||i!==0){if(e.ids.some(e=>(c(e)?.at.z??0)+i<-1e-6)){e.error=`That's below the floor`,e.dz=0,ne();return}let a={dx:e.dx,dy:e.dy,...i?{dz:i}:{},...n};if(e.copy){let o=Nr(T(),e.ids.length);t({name:`design.copyMany`,inputs:{...r,count:1,...a}}),k={designId:o[0],ids:o,dx:e.dx,dy:e.dy,dz:i,...n}}else t({name:`design.moveMany`,inputs:{...r,...a}})}return N()}if(e.mode===`rotate`)e.turn!==0&&t({name:`design.move`,inputs:{roomId:g.current,designId:r.id,...gr(r,r.at.angle+e.turn)}});else if(e.dx!==0||e.dy!==0||(e.dz??0)!==0){let i=e.dz??0,a=Math.round(((r.at.z??0)+i)*1e6)/1e6;if(a<-1e-6){e.error=`That's below the floor`,e.dz=0,ne();return}let o=e.on?{hold:{designId:e.on.designId,at:e.on.at,from:{x:e.start.x+e.dx,y:e.start.z+e.dy,z:e.start.y+i}}}:{};if(e.copy){let a=h.current.rooms?.find(e=>e.id===g.current)?.designs??[],s=1;for(;a.some(e=>e.id===`d${s}`);)s++;t({name:`design.copy`,inputs:{roomId:g.current,designId:r.id,count:1,dx:e.dx,dy:e.dy,...i?{dz:i}:{},...n,...o}}),k={designId:`d${s}`,dx:e.dx,dy:e.dy,dz:i,...n},F(r.id,e.dx,e.dy,i,!0)}else t({name:`design.move`,inputs:{roomId:g.current,designId:r.id,x:Math.round((r.at.x+e.dx)*1e6)/1e6,y:Math.round((r.at.y+e.dy)*1e6)/1e6,...i?{z:a}:{},...n,...o}});e.copy||F(r.id,e.dx,e.dy,e.dz??0,!1)}N()},F=(e,t,n,r,i)=>{let a=c(e);if(!a)return;let o={...a,at:{...a.at,x:a.at.x+t,y:a.at.y+n,z:(a.at.z??0)+r}},s=Tr(o);if(!s)return;let l=T().filter(t=>t.id!==e||i).map(e=>({name:e.name,box:Tr(e)})).filter(e=>!!e.box),u=i?`The copy of ${a.name}`:a.name,d=Vr(u,Pr({name:u,box:s},l)),f=d.warn??d.says;$d.set(f),f&&setTimeout(()=>$d.get()===f&&$d.set(null),d.warn?15e3:6e3),d.warn?D({mouse:ie,text:`Close, but not lined up`,sub:d.warn}):d.says&&D({mouse:ie,text:`Placed`,sub:d.says}),(d.warn||d.says)&&setTimeout(()=>D(null),d.warn?6e3:3500)},ie={x:60,y:60};return{moving:j,startCarry:te,carryMove:P,carryKey:e=>{let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=O;if(!n){if(!k||!j())return!1;let t=()=>{D(A?{mouse:ie,text:`${A}▏ Enter`,sub:Jp(A)}:null),$d.set(A?Jp(A):null)};if(e.key===`Enter`&&A){let n=qp(A,k);return A=``,t(),n&&y.current?.({name:k.ids?`design.copyMany`:`design.copy`,inputs:{roomId:g.current,...k.ids?{designIds:k.ids}:{designId:k.designId},...n,...k.named?{named:k.named}:{}}}),k=null,e.preventDefault(),!0}return e.key===`Backspace`&&A?(A=A.slice(0,-1),t(),e.preventDefault(),!0):e.key.length===1&&/[0-9x*/]/i.test(e.key)&&!e.ctrlKey?(A+=e.key,t(),e.preventDefault(),!0):!1}if(e.stopPropagation(),e.key===`Escape`)return N(),!0;if(e.key===`Control`&&n.mode===`move`){n.copy=!n.copy;for(let e of n.holders)e.visible=n.copy;return ne(),!0}if(n.mode===`move`&&(e.key===`ArrowRight`||e.key===`ArrowLeft`||e.key===`ArrowDown`)){e.preventDefault();let t=e.key===`ArrowRight`?`x`:e.key===`ArrowLeft`?`y`:void 0;return n.lock=!t||n.lock===t?void 0:t,n.lock===`x`&&(n.dy=0),n.lock===`y`&&(n.dx=0),ne(),!0}if(e.key===`Backspace`)return e.preventDefault(),n.typing=n.typing.slice(0,-1),n.error=void 0,ne(),!0;if(e.key===`Enter`&&n.typing.trim()){if(e.preventDefault(),n.mode===`rotate`){let e=Number(n.typing.replace(/°/g,``));return Number.isFinite(e)?(n.turn=e,re(),!0):(n.error=`Type an angle, like 45 or -30`,ne(),!0)}let t=Wp(n.typing,{dx:n.dx,dy:n.dy},n.lock,s);if(!t.ok)return n.error=t.error,ne(),!0;n.dx=t.dx,n.dy=t.dy,n.dz=t.dz,n.on=void 0;let r=Gp(n.typing,t);return n.named=r?{...r,unit:d()}:void 0,re(),!0}return e.key.length===1&&/^[\w.,/ "'\-+()°*]$/.test(e.key)&&!e.ctrlKey?(e.preventDefault(),n.typing+=e.key,n.error=void 0,ne(),!0):!1},release:(e,t)=>{let n=O;if(!n||e.button!==0)return;let r=yd(e,t);if(!r&&!n.clicked)return void(n.clicked=!0);!r&&e.pointerType===`touch`&&P(e),re()},endCarry:N,current:()=>O}}var Zp=2.5;function Qp(e,t,n){let r=new Map;if(!(n>0))return r;let i=e.flatMap(e=>{if(t&&!t.has(e.id))return[];let n=Tr(e);return n?[{id:e.id,b:n}]:[]});if(i.length<2)return r;let a={x:Math.min(...i.map(e=>e.b.x0)),y:Math.min(...i.map(e=>e.b.y0)),z:Math.min(...i.map(e=>e.b.z0))},o={x:Math.max(...i.map(e=>e.b.x1)),y:Math.max(...i.map(e=>e.b.y1)),z:Math.max(...i.map(e=>e.b.z1))},s={x:(a.x+o.x)/2,y:(a.y+o.y)/2,z:(a.z+o.z)/2};for(let{id:e,b:t}of i){let i={x:(t.x0+t.x1)/2,y:(t.y0+t.y1)/2,z:(t.z0+t.z1)/2};r.set(e,{x:(i.x-s.x)*n,y:(i.y-s.y)*n,z:(i.z-s.z)*n})}return r}var $p=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v)<1e-6,em=e=>e.pts??[e.a],tm=e=>e.length>=(or(e)?2:3),nm=(e,t)=>({...e,pts:t,a:t[0],b:{u:t[0].u,v:t[0].v},hover:null,typing:``,error:void 0,snap:``,lock:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0,depth:void 0,from:void 0,grab:void 0}),rm=(e,t)=>({...e,pts:t,a:t[0],hover:t.at(-1),typing:``,error:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0});function im(e){let t=em(e);return tm(t)?nm(e,t):null}function am(e){let t=em(e).map(e=>({...e}));return delete t.at(-1).bulge,{...rm(e,t),b:null,depth:void 0,from:void 0,grab:void 0}}function om(e,t){let n=em(e);if($p(t,n.at(-1)))return null;let r=$p(t,n[0]);return e.arc?r&&n.length<2?null:{...e,pts:n,arcEnd:{u:t.u,v:t.v},bend:0,hover:t,typing:``,error:void 0,arcKeyAt:void 0}:r?tm(n)?nm(e,n):null:rm(e,[...n,{u:t.u,v:t.v}])}function sm(e,t){let n=e.arcEnd;if(!n)return null;let r=em(e).map(e=>({...e})),i=r.at(-1);return t?i.bulge=t:delete i.bulge,$p(n,r[0])?tm(r)?nm(e,r):null:rm(e,[...r,n])}function cm(e){if(e.arcEnd)return{...e,arcEnd:void 0,bend:void 0,error:void 0};let t=em(e).slice(0,-1).map(e=>({...e}));return t.length===0?null:(delete t.at(-1).bulge,rm(e,t))}function lm(e,t,n){return e.b||e.typing?null:e.arcKeyAt!==void 0&&n-e.arcKeyAt<1500&&/^[a-z_]$/i.test(t)?{...e,arc:!e.arc,arcKeyAt:void 0,arcEnd:void 0,typing:`a${t}`,error:void 0}:t.toLowerCase()===`a`?{...e,arc:!e.arc,arcKeyAt:n,arcEnd:void 0,bend:void 0,error:void 0}:null}function um(e,t){let n=e.trim();if(t.some(e=>e.toLowerCase()===n.toLowerCase()))return null;let r=/^r\s*(?=[\d.(])(.+)$/i.exec(n);return r?r[1]:null}function dm(e,t,n){let r=e.typing??``,i=t=>({...e,error:t});if(e.shape===`line`&&e.arcEnd){let n=Wn(em(e).at(-1),e.arcEnd,r,e.bend??1,t);return n.ok?sm(e,n.bulge)??i(`That doesn't close a shape.`):i(n.error)}let a=um(r,n);if(a===null)return null;let o=t(a);if(!o.ok)return i(o.error);if(e.shape===`rect`){if(!e.b||e.offset)return null;if(e.piece)return i(`Round a piece after: draw it on the floor, or use Round-over.`);let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,a]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)],s=Vn([{u:t,v:r},{u:n,v:r},{u:n,v:a},{u:t,v:a}],o.mm);return s.ok?{...nm(e,s.pts),shape:`line`,depth:e.depth,foot:void 0,place:void 0}:i(s.error)}if(e.shape!==`line`)return null;let s=em(e);if(e.b){let t=Vn(s,o.mm);return t.ok?{...nm(e,t.pts),depth:e.depth}:i(t.error)}if(s.length<3)return i(`Draw both sides of the corner first, then r and the radius.`);let c=sr(s,s.length-2,o.mm,!1);return c.ok?rm(e,c.pts):i(c.error)}function fm(e){let t=em(e);if(e.b)return dr(t);let n=dr(t,!1);return e.arcEnd&&n.push(...sn(t.at(-1),e.arcEnd,e.bend)),n}var pm={b:`box`,l:`line`,r:`rect`,c:`circle`,p:`push`,f:`edge`,m:`move`,q:`rotate`,e:`delete`,t:`tape`,o:`offset`,a:`arc`,d:`dim`,w:`follow`,x:`section`,i:`mirror`,s:`scale`,k:`board`,v:`angle`};function mm(e,t,n,r){if(t||e.length!==1)return null;let i=e.toLowerCase(),a=pm[i];return!a||n.some(e=>e.toLowerCase().startsWith(i))||r===`line`&&(i===`r`||i===`a`)||r===`circle`&&i===`d`||i===`w`?null:a}function hm(e){let{camera:t,controls:n,content:r,sketchNow:i,toolNow:a,draftNow:o,runNow:s,unitNow:c,pickTool:l,carried:u,setCarryInfo:d}=e,f=()=>{let e=Ql(r,!0);if(!e)return;let i=eu(t,e.box,t.position.clone().sub(n.target),{minRadius:250});t.position.copy(i.position),n.target.copy(i.target),n.update()},p=``,m=null,h={x:60,y:60},g=e=>d(p||e?{mouse:h,text:`${p}▏ Enter`,sub:e??`name a size: leg = 28`}:null);return{freeKey:e=>{if(!i.current||o.current||u()||e.ctrlKey||e.metaKey||e.altKey)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;if(!p&&e.shiftKey&&e.key.toLowerCase()===`z`)return e.preventDefault(),e.stopPropagation(),f(),!0;if(p&&e.key===`Escape`)return p=``,g(),!0;if(p&&e.key===`Backspace`)return e.preventDefault(),p=p.slice(0,-1),g(),!0;if(p.length===1&&m&&(e.key===`Enter`||e.key===`Escape`))return p=``,m=null,!0;if(p.length===1&&m&&Date.now()-m.at>1500&&(p=``,m=null),p&&e.key===`Enter`){e.preventDefault();let t=cn(p);return t?(s.current?.({name:`size.set`,inputs:{name:t.name,expr:t.expr,unit:c.current}}),p=``,g(),!0):(g(`Type a name, = and its size: leg = 28`),!0)}if(!p&&!kd(e)&&(e.key===` `||e.key.length===1&&pm[e.key.toLowerCase()])){let t=e.key===` `?`select`:pm[e.key.toLowerCase()];return e.preventDefault(),e.stopPropagation(),e.key!==` `&&(m={tool:a.current,at:Date.now()},p=e.key),l.current(t),!0}return e.key.length===1&&/^[\w.,/ ×*"'\-+()=]$/.test(e.key)&&(p||/^[a-z_]$/i.test(e.key))?(e.preventDefault(),e.stopPropagation(),m&&p.length===1&&(Date.now()-m.at>1500?p=``:l.current(m.tool),m=null),p+=e.key,g(),!0):!1},mouseAt:e=>{h=e},mouse:()=>h}}function gm(e,t){let{rayAt:n,meshOf:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,inferAt:c,inferSpan:l,showHint:u,targetAt:d,sizesNow:f,readLen:p,isPair:m,readPair:h,isTriple:g,readTriple:_,partsSoFar:v,designNow:y}=e,{renderer:b,camera:x,content:S,toolNow:C,sketchNow:w,draftNow:T,finishNow:E,pickTool:O,pickRef:k,setHint:A,setCarryInfo:j}=t,M=e=>{let t=t=>{let n=a(e.target,t);return n?o(n):null},n=t(e.a),r=t({u:e.a.u+100,v:e.a.v}),i=t({u:e.a.u,v:e.a.v+100});return!n||!r||!i||jp({x:r.x-n.x,y:r.y-n.y},{x:i.x-n.x,y:i.y-n.y})},N=e=>t.putDraft(!e||e.shape===`line`?e:{...e,firstU:M(e),sized:e.typing?e.sized:void 0}),ee=(e,t)=>t?e:{...e.height?{width:e.height}:{},...e.width?{height:e.width}:{}},te=e=>{let t=e.typing??``;if(e.shape===`line`||e.offset||/^\s*@/.test(t))return e;let n=Fp(v(t.replace(/⌀/g,``)),!!e.b,/[,x×]/i.test(t));if(e.shape===`circle`)return{...e,sized:{u:n.first,h:n.second??n.third}};let r=M(e);return{...e,sized:{u:r?n.first:n.second,v:r?n.second:n.first,h:n.third}}},ne=()=>C.current===`push`&&(!!t.coarse||hd.on||!!T.current?.whole||!!T.current?.b&&!T.current.offset)||C.current===`select`&&(!!T.current?.whole||P!==null),P=null,re=e=>{if(P=null,e.button!==0||e.pointerType===`touch`||!w.current||C.current!==`select`||T.current||!D())return;let r=d(n(e));if(r===`blocked`||r===`curved`||r.kind!==`face`)return;let i=s(r);i&&!bp(i,r.face.rect)||r.face.holes===`shaped`||(P={clientX:e.clientX,clientY:e.clientY,target:r},t.holdView?.(!0))},F=e=>{let t=P;if(!t||T.current)return!1;if(Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<4)return!0;let n=t.target.face.rect,r={shape:`rect`,target:t.target,a:{u:n.u0,v:n.v0},b:{u:n.u1,v:n.v1},hover:null,whole:!0};return N({...r,grab:ce(t,r)??0}),k.current({designId:t.target.designId,face:null}),A(null),ae=!0,P=null,!0},ie=()=>w.current&&(C.current===`rect`||C.current===`circle`||C.current===`line`||C.current===`box`||C.current===`offset`||C.current===`arc`||ne()),ae=!1,oe=e=>{let r=n(e),a=d(r);if(a===`blocked`){let t=b.domElement.getBoundingClientRect();return j({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:`That's in the way`,sub:`Draw on the floor or on a shape (not on a wall or a cabinet yet)`}),window.setTimeout(()=>j(null),2600),!1}let o=C.current===`box`&&a!==`curved`&&a.kind===`face`,l=C.current===`box`&&!o?{kind:`floor`}:a;if(l===`curved`){let e=_p(r,S).find(e=>e.object.visible&&e.object.userData.designId&&e.face);return e&&k.current({designId:e.object.userData.designId,face:null}),!1}let u=i(r,l);if(!u)return!1;let f=dd(sd.get());if(l.kind===`floor`&&f&&ud.has(C.current)){let e={axis:f,at:f===`y`?u.v:u.u},n=f===`y`?u.u:u.v;t.showPlane?.({axis:f,at:e.at,across:n});let r=c({u:n,v:0},{kind:`floor`,stand:e}),i=C.current===`line`||C.current===`arc`?`line`:`rect`;return N({shape:i,target:{kind:`floor`,stand:e},a:r.p,b:null,hover:null,snap:r.words,...i===`line`?{pts:[r.p],arc:C.current===`arc`}:{}}),A(null),!0}if(C.current===`push`){if(l.kind!==`face`)return!1;let t=l.face.rect,n=s(l);if(n&&!bp(n,t)||l.face.holes===`shaped`){let t=b.domElement.getBoundingClientRect();return j({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:l.face.holes===`shaped`?`This face has a round or shaped opening`:`Not a square-cornered face`,sub:`Draw on it (Rectangle or Circle) and push that`}),window.setTimeout(()=>j(null),2600),!1}let r={shape:`rect`,target:l,a:{u:t.u0,v:t.v0},b:{u:t.u1,v:t.v1},hover:null,whole:!0};return N({...r,grab:ce(e,r)??0}),k.current({designId:l.designId,face:null}),A(null),!0}if(C.current===`offset`){if(l.kind!==`face`)return!1;let e=l.face.rect;return N({shape:`rect`,target:l,a:{u:e.u0,v:e.v0},b:{u:e.u1,v:e.v1},hover:null,offset:!0}),k.current({designId:l.designId,face:null}),A(null),!0}let p=c(u,l),m=C.current===`circle`?`circle`:C.current===`line`||C.current===`arc`?`line`:`rect`;return N({shape:m,target:l,a:p.p,b:null,hover:null,snap:p.words,...m===`line`?{pts:[p.p],arc:C.current===`arc`}:{},...o?{piece:!0}:{}}),A(null),l.kind===`face`&&k.current({designId:l.designId,face:null}),!0},se=(e,t)=>{let r=i(n(e),t.target);if(!r)return;if(t.shape===`line`&&t.arcEnd)return pe(sm(t,qn(em(t).at(-1),t.arcEnd,r,Tu)));if(t.shape===`line`)return I(t,ue(r,t).p);let a=t.shape===`circle`?r:t.piece&&t.target.kind===`face`?l(r,t.target,t.a).p:c(r,t.target,[t.a]).p,o=Eu({...t,b:a});o.u1-o.u0<1||o.v1-o.v0<1||(N({...t,b:a,hover:null,typing:``,error:void 0,snap:``,depth:0}),A(null))},ce=(e,t)=>{let i=Eu(t),o=a(t.target,{u:(i.u0+i.u1)/2,v:(i.v0+i.v1)/2});if(!o)return null;let s=new K(0,1,0);if(t.target.kind===`floor`&&t.target.stand&&(s=t.target.stand.axis===`y`?new K(0,0,1):new K(1,0,0)),t.target.kind===`face`){let e=r(t.target.designId);if(!e?.parent)return null;let n=t.target.face,i=n.axis===`x`?new K(n.side,0,0):n.axis===`y`?new K(0,0,n.side):new K(0,n.side,0);e.parent.updateMatrixWorld(),s=e.parent.localToWorld(i).sub(e.parent.localToWorld(new K)).normalize()}let c=n(e).ray,l=o.clone().sub(c.origin),u=s.dot(c.direction),d=s.dot(l),f=c.direction.dot(l),p=1-u*u;return Math.abs(p)<1e-6?null:(u*f-d)/p},le=(e,t)=>{let n=ce(e,t);if(n===null)return;let r=b.domElement.getBoundingClientRect(),i={x:e.clientX-r.left,y:e.clientY-r.top},a=t.grab??0;if(t.shape===`line`){let r=t.from??{x:e.clientX,y:e.clientY};if(a=t.grab??n,Math.hypot(e.clientX-r.x,e.clientY-r.y)<24)return N({...t,from:r,grab:a,depth:void 0,mouse:i});t={...t,from:r,grab:a}}let o=Math.round((n-a)/Tu)*Tu;t.target.kind===`floor`&&(o=Math.max(Tu,o)),t.target.kind===`face`&&(e.ctrlKey||e.metaKey)&&(o=Math.max(Tu,o)),N({...t,depth:o,mouse:i,apart:t.target.kind===`face`&&(e.ctrlKey||e.metaKey)?!0:void 0})},ue=(e,t)=>{let n=t.pts??[t.a],r=n[n.length-1],i=a(t.target,e),o=b.domElement.getBoundingClientRect(),c=i?x.position.distanceTo(i):3e3,l=_d()*(2*c*Math.tan(x.fov/2*Math.PI/180)/Math.max(1,o.height)),u=s(t.target),d=n.slice(0,-1).map(e=>({...e,kind:`corner`}));return wp(e,r,{points:[...u?.points??[],...d],segments:u?.segments??[]},t.target.kind===`face`?t.target.face.rect:null,Tu,l,t.lock)},de=(e,t)=>{e.pts??e.a;let n=fm(e).map(t=>a(e.target,t)).filter(e=>!!e).map(o),r=null;if(!e.b&&!e.arcEnd&&e.hover&&n.length){let i=a(e.target,e.hover);if(i){let a=o(i),s=n[n.length-1];r={x1:s.x,y1:s.y,x2:a.x,y2:a.y,color:t?.axis?up(e.target,t.axis).color:`#33414a`}}}let i=t&&t.kind!==`step`&&t.kind!==`axis`&&e.hover?(()=>{let n=a(e.target,e.hover);return n?{...o(n),kind:t.kind}:null})():null,s=(t?.guides??[]).flatMap(t=>{let n=a(e.target,t.from),r=a(e.target,t.to);if(!n||!r)return[];let i=o(n),s=o(r);return[{x1:i.x,y1:i.y,x2:s.x,y2:s.y}]});A({marker:i,guides:s,path:{pts:n,rubber:r,closed:!!e.b}})},fe=(e,t)=>{let r=b.domElement.getBoundingClientRect(),a=i(n(e),t.target);if(!a)return;if(t.arcEnd){let n=qn(em(t).at(-1),t.arcEnd,a,Tu);return pe({...t,bend:n,snap:Math.abs(n)===1?`half circle`:``,mouse:{x:e.clientX-r.left,y:e.clientY-r.top}})}let o=ue(a,t),s=o.axis?`on ${up(t.target,o.axis).name} axis`:``,c={...t,hover:o.p,snap:[s,o.words].filter(Boolean).join(`, `),mouse:{x:e.clientX-r.left,y:e.clientY-r.top}};N(c),de(c,o)},I=(e,t)=>pe(om(e,t)),pe=e=>{e&&(N(e),de(e))},me=(e,t)=>{let n=e.target;if(n.kind!==`face`)return;let r=y(n.designId)?.steps[0];if(r?.kind!==`block`)return;let[i,a]=kn(n.face.axis),o=e.shape===`circle`?{}:{u:e.foot?.width,v:e.foot?.height},s=fn(t,n.face.rect,Eu(e),{u:yr(r,i),v:yr(r,a)},o,p);if(!s.ok)return N({...e,error:s.error});let c=s.rect;if(e.shape===`circle`){let t=(c.u1-c.u0)/2,n={u:(c.u0+c.u1)/2,v:(c.v0+c.v1)/2};return Math.abs(c.v1-c.v0-2*t)>.01?N({...e,error:`A circle takes two distances: @3,2`}):N({...e,a:n,b:{u:n.u+t,v:n.v},typing:``,error:void 0,offset:!1,place:s.place})}N({...e,a:{u:c.u0,v:c.v0},b:{u:c.u1,v:c.v1},typing:``,error:void 0,offset:!1,place:s.place})},he=e=>e.target.kind===`face`&&!e.piece?e.target.face.rect:null,ge=(e,t,n,r)=>{let i=ku(Rn(e.a,t,n,r),he(e)),a=!!r&&r.u<e.a.u,o=!!r&&r.v<e.a.v;return{a:{u:a?i.u1:i.u0,v:o?i.v1:i.v0},b:{u:a?i.u0:i.u1,v:o?i.v0:i.v1}}},_e=e=>{if(e.button!==0||!ie())return;let t=T.current;if(!t)return void(ae=oe(e));if(e.pointerType===`touch`&&t.b&&!t.offset){let n=ce(e,t);n!==null&&N({...t,grab:n-(t.depth??0),...t.shape===`line`&&!t.depth?{from:{x:e.clientX,y:e.clientY}}:{}})}},L=()=>{ae&&N(null),ae=!1},ve=e=>{if(F(e))return;let r=T.current;if(!r&&t.showPlane){let r=dd(sd.get()),a=r&&ud.has(C.current)?d(n(e)):null,o=a&&a!==`blocked`&&a!==`curved`&&a.kind===`floor`?i(n(e),a):null;t.showPlane(o&&r?{axis:r,at:r===`y`?o.v:o.u,across:r===`y`?o.u:o.v}:null)}if(r?.offset)return A(null);if(r?.b)return ye(r)?le(e,r):void 0;if(r?.shape===`line`)return fe(e,r);let a=b.domElement.getBoundingClientRect(),o={x:e.clientX-a.left,y:e.clientY-a.top},s=n(e),f=r?r.target:d(s);if(f===`curved`||f===`blocked`)return A(null);let p=i(s,f);if(!p)return A(null);if(r?.shape===`circle`)return A(null),N({...r,hover:p,snap:``,mouse:o});let m=r?.piece&&f.kind===`face`?l(p,f,r.a):c(p,f,r?[r.a]:[]);r?(u(f,m),N({...r,hover:m.p,snap:m.words,mouse:o})):u(f,m,{words:m.words,mouse:o})},ye=e=>D()||C.current===`push`||e.target.kind===`floor`||!!e.piece||!!e.whole,R=(e,n)=>P?(P=null,t.holdView?.(!1),!1):(C.current===`select`&&t.holdView?.(!1),e.button===0&&z(e,n),!0),z=(e,t)=>{let n=yd(e,t),r=T.current,i=e.pointerType===`touch`;if(ae)ae=!1,n&&r&&!r.b&&se(e,r),n&&r?.whole&&r.depth&&E.current(r,r.depth);else{if(i&&n&&r?.b&&!r.offset&&r.depth)return E.current(r,r.depth);if(!r)return void(!n&&oe(e));if(!r.b)return se(e,r);!n&&r.depth&&E.current(r,r.depth)}};return{drawing:ie,drawDown:_e,drawMove:ve,drawUp:R,drawKey:e=>{let t=T.current;if(!t||!ie()||e.ctrlKey||e.metaKey||e.altKey)return;let n=e.target;if(n&&(n.tagName===`INPUT`||n.tagName===`TEXTAREA`||n.isContentEditable))return;let r=t.typing??``;if(e.key.toLowerCase()===`w`&&!kd(e)&&!r&&(t.b||t.shape===`line`&&(t.pts?.length??0)>=2))return e.preventDefault(),e.stopPropagation(),O.current(`follow`);if(t.shape===`line`&&!t.b&&!r&&e.key.length===1&&!kd(e)){let n=lm(t,e.key,Date.now());if(n)return e.preventDefault(),e.stopPropagation(),pe(n)}if(e.key===`Enter`&&r.trim()){let n=dm(t,p,f().map(e=>e.name));if(n)return e.preventDefault(),n.shape===`line`?pe(n):N(n)}if(e.key===`Enter`&&!r.trim()&&t.arcEnd)return e.preventDefault(),pe(sm(t,t.bend??0));if(e.key===`Backspace`&&!r&&t.arcEnd)return e.preventDefault(),pe(cm(t));if(t.shape===`line`&&!t.b){let n=t.pts??[t.a],i=n[n.length-1];if(e.key.startsWith(`Arrow`)){e.preventDefault(),e.stopPropagation();let n=e.key===`ArrowRight`?`red`:e.key===`ArrowLeft`?`green`:e.key===`ArrowUp`?`blue`:null,r=n?[`u`,`v`].find(e=>up(t.target,e).name===n):void 0;return N({...t,lock:!r||t.lock===r?void 0:r})}if(e.key===`Enter`){if(e.preventDefault(),!r.trim())return pe(im(t));let n=p(r);return n.ok?n.mm>0?I(t,Tp(i,t.hover??{u:i.u+1,v:i.v},n.mm)):N({...t,error:`How long?`}):N({...t,error:n.error})}if(e.key===`Backspace`&&!r){e.preventDefault();let n=cm(t);return n?pe(n):N(null)}}if(e.key===`Backspace`&&!r&&t.shape===`line`&&t.b)return e.preventDefault(),pe(am(t));if(e.key===`Enter`){if(!r.trim()){t.b&&t.depth&&(e.preventDefault(),E.current(t,t.depth));return}if(e.preventDefault(),t.offset)return me(t,`@${r.replace(/^\s*@/,``)}`);if(t.b&&t.shape!==`line`&&t.target.kind===`face`&&/^\s*@/.test(r))return me(t,r);if(t.shape!==`line`&&t.shape!==`circle`&&g(r)){let e=_(r);if(!e.ok)return N({...t,error:e.error});let n=M(t),i=Mp(e.sizes[0],e.sizes[1],n),a=ee({...e.exprs[0]?{width:e.exprs[0]}:{},...e.exprs[1]?{height:e.exprs[1]}:{}},n),o={...t,...ge(t,i.u,i.v,t.b??t.hover),hover:null,typing:``,error:void 0,sized:void 0,foot:a,place:void 0},s=e.sizes[2],c=t.target.kind===`face`?ed(s,t.depth):s;return E.current(o,c,e.exprs[2]&&c!==s?`-(${e.exprs[2]})`:e.exprs[2])}if(t.shape===`circle`&&m(r)){let e=h(r);if(!e.ok)return N({...t,error:e.error});let n={...t,b:{u:t.a.u+e.width/2,v:t.a.v},hover:null,typing:``,error:void 0,sized:void 0},i=t.target.kind===`face`?ed(e.height,t.depth):e.height;return E.current(n,i,e.exprs.height&&i!==e.height?`-(${e.exprs.height})`:e.exprs.height)}if(t.b&&t.shape!==`line`&&m(r)){let e=h(r);if(!e.ok)return N({...t,error:e.error});let n=M(t),i=Mp(e.width,e.height,n);return N({...t,...ge(t,i.u,i.v,t.b),typing:``,error:void 0,foot:ee(e.exprs,n),place:void 0})}if(t.b&&t.shape===`circle`&&/⌀|dia(?![a-z_])|^\s*d(?![a-z_])/i.test(r)){let e=p(r.replace(/⌀|dia(?![a-z_])|^\s*d(?=\s*[\d.(])/gi,``));return!e.ok||!(e.mm>0)?N({...t,error:e.ok?`How big across?`:e.error}):N({...t,b:{u:t.a.u+e.mm/2,v:t.a.v},typing:``,error:void 0})}if(t.b){let e=p(r);if(!e.ok)return N({...t,error:e.error});if(Math.abs(e.mm)<.1)return N({...t,error:`How far? More than nothing.`});let n=t.target.kind===`face`?ed(e.mm,t.depth):e.mm;return E.current(t,n,e.expr&&n!==e.mm?`-(${e.expr})`:e.expr)}if(t.shape===`circle`){let e=p(r.replace(/⌀/g,``));return e.ok?e.mm>0?N({...t,b:{u:t.a.u+e.mm/2,v:t.a.v},hover:null,typing:``,error:void 0}):N({...t,error:`How big across?`}):N({...t,error:e.error})}let n=h(r);if(!n.ok)return N({...t,error:n.error});let i=M(t),a=Mp(n.width,n.height,i);return N({...t,...ge(t,a.u,a.v,t.hover),hover:null,typing:``,error:void 0,foot:ee(n.exprs,i)})}if(e.key===`Backspace`)return e.preventDefault(),N(te({...t,typing:r.slice(0,-1),error:void 0}));let i=kd(e)?null:mm(e.key,r,f().map(e=>e.name),t.shape);if(i)return e.preventDefault(),e.stopPropagation(),O.current(i);e.key.length===1&&/^[\w.,/ ×*"'\-+()=⌀@]$/.test(e.key)&&(e.preventDefault(),N(te({...t,typing:r+e.key,error:void 0})))},lineHint:de,cancelPress:L,selectDown:re}}function _m(e,t,n,r,i){return{designId:e,corner:{x:t.u,y:t.v},toX:n.u<t.u?-1:1,toY:n.v<t.v?-1:1,firstU:r,width:Math.abs(n.u-t.u),depth:Math.abs(n.v-t.v),height:i}}function vm(e,t){let n=(e,t)=>Math.abs(e-t)<.01;return!!t&&n(t.width,e.width)&&n(t.depth,e.depth)&&n(t.height,e.height)}function ym(e,t){if(t.length<1||t.length>3)return`Three sizes: 24,24,30`;if(t.some(e=>!(e>0)))return`A size has to be more than nothing.`;let n=t.length>=2?Mp(t[0],t[1],e.firstU):{u:e.width,v:e.depth},r=t.length===3?t[2]:t.length===1?t[0]:e.height;return{width:n.u,depth:n.v,height:r,x:e.toX>0?e.corner.x:e.corner.x-n.u,y:e.toY>0?e.corner.y:e.corner.y-n.v}}var bm=(e,t)=>e.length===1&&(t?/^[\d.,/ "'\-x×]$/i.test(e):/^[\d.]$/.test(e));function xm(e,t,n,r=15){let i=0,a=0,o=!1,s=()=>{i=0,o||(a=e()?r:a-1,a>0&&(i=t(s)))};return{invalidate:()=>{o&&=!1,a=r,i||=t(s)},stop:()=>{o=!0,i&&n(i),i=0},running:()=>i!==0}}function Sm(e,t,n){let r=null,i=0,a=()=>{i=0;let t=r;r=null,t!==null&&e(t)};return{push:e=>{r=e,i||=t(a)},flush:()=>{i&&n(i),a()},cancel:()=>{i&&n(i),i=0,r=null}}}function Cm(e,t=120){let n=!0,r=-1/0;return{changed:()=>void(n=!0),dragged:()=>{e()-r>=t&&(n=!0)},take:()=>n?(n=!1,r=e(),!0):!1}}function wm(){let e=new Map,t=new Map,n=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n]));return{take(t,r){let i=e.get(t);if(i&&n(i.from,r))return e.delete(t),i.obj},keep(e,n,r){t.set(e,{from:n,obj:r})},sweep(n){for(let t of e.values())n(t.obj);e=t,t=new Map},clear(n){for(let t of e.values())n(t.obj);for(let e of t.values())n(e.obj);e=new Map,t=new Map}}}function Tm(){let e=new Set,t=0;return{get geometries(){return t},drop(n){n.traverse(n=>{if(n instanceof G||n instanceof Le||n instanceof Re){n.geometry.dispose(),t++;for(let t of[n.material].flat())e.add(t)}})},note(t){e.add(t)},sweep(t,n){let r=new Set(n);t.traverse(e=>{let t=e.material;if(t)for(let e of[t].flat())r.add(e)});let i=0;for(let t of e)r.has(t)||(t.dispose(),i++);return e.clear(),i}}}var Em={hover:0,snap:0,rebuild:0,draw:0},Dm=e=>(Math.round(e*10)/10).toFixed(1),Om=e=>[...e].sort((e,t)=>e-t)[Math.floor(e.length/2)];function km(e){let t=[e.built?`built ${e.built} shader${e.built===1?``:`s`}`:``,e.resized?`new size`:``].filter(Boolean);return t.length?` (${t.join(`, `)}: a one-off)`:``}function Am(e,t=Em,n=null){let r=e.frameMs,i=r.length?r[r.length-1]:0,a=r.length?Math.max(...r):0,o=[`frame ${Dm(i)} ms · worst ${Dm(a)} ms of the last ${r.length} · ${e.pieces} pieces · ${e.pixelRatio}× ${e.quality}`,`spent: hover ${Dm(t.hover)} · snap ${Dm(t.snap)} · rebuild ${Dm(t.rebuild)} · draw ${Dm(t.draw)} ms${n?km(n):``}`];if(!n)return o;let s=n.moving.length?` · moving: draw ${Dm(Om(n.moving))} typical, ${Dm(Math.max(...n.moving))} worst`:``;return o.push(`${n.calls} draw calls · ${n.triangles} triangles · ${n.lines} lines · ${n.width} × ${n.height} px · ${n.shaders} shaders${s}`),o}function jm(e,t,n,r=ue){let i=null,a=!1;return{soon(){i||a||(i=r(()=>{i=null,a||e.compileAsync(t,n).catch(()=>void 0)}))},stop(){a=!0,i?.(),i=null}}}function Mm(e){let t=ad(e.store);return(0,Q.jsxs)(Q.Fragment,{children:[t&&(t.marker||t.guides.length>0||t.path||t.carry||t.protractor||t.grips)&&(0,Q.jsxs)(`svg`,{className:`draw-hints`,"aria-hidden":`true`,children:[t.guides.map((e,t)=>(0,Q.jsx)(`line`,{x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2,className:`draw-guide`},t)),t.path&&t.path.pts.length>0&&(0,Q.jsxs)(Q.Fragment,{children:[t.path.closed?(0,Q.jsx)(`polygon`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape closed`}):(0,Q.jsx)(`polyline`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape`}),t.path.rubber&&(0,Q.jsx)(`line`,{x1:t.path.rubber.x1,y1:t.path.rubber.y1,x2:t.path.rubber.x2,y2:t.path.rubber.y2,stroke:t.path.rubber.color,className:`draw-rubber`}),t.path.pts.map((e,t)=>(0,Q.jsx)(`circle`,{cx:e.x,cy:e.y,r:t===0?4.5:3,className:t===0?`draw-start`:`draw-point`},t))]}),t.carry&&(0,Q.jsx)(`line`,{x1:t.carry.x1,y1:t.carry.y1,x2:t.carry.x2,y2:t.carry.y2,stroke:t.carry.color,className:`draw-rubber`}),t.grips?.map((e,t)=>(0,Q.jsx)(`rect`,{x:e.x-5,y:e.y-5,width:10,height:10,className:e.on?`scale-grip on`:`scale-grip`},t)),t.protractor&&(0,Q.jsxs)(`g`,{className:`protractor`,children:[(0,Q.jsx)(`circle`,{cx:t.protractor.cx,cy:t.protractor.cy,r:46}),(0,Q.jsx)(`line`,{x1:t.protractor.cx-52,y1:t.protractor.cy,x2:t.protractor.cx+52,y2:t.protractor.cy}),(0,Q.jsx)(`line`,{x1:t.protractor.cx,y1:t.protractor.cy,x2:t.protractor.x2,y2:t.protractor.y2,className:`arm`})]}),t.marker&&(0,Q.jsx)(Nm,{...t.marker})]}),t?.words&&!e.drafting&&t.mouse&&(0,Q.jsx)(`div`,{className:`draw-readout aim${e.docked?` docked`:``}`,style:e.docked?void 0:{left:t.mouse.x+16,top:t.mouse.y+16},children:t.words})]})}function Nm(e){let{x:t,y:n,kind:r}=e;switch(r){case`corner`:return(0,Q.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-end`});case`midpoint`:return(0,Q.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-mid`});case`center`:return(0,Q.jsxs)(`g`,{className:`snap-center`,children:[(0,Q.jsx)(`circle`,{cx:t,cy:n,r:7}),(0,Q.jsx)(`line`,{x1:t-10,y1:n,x2:t+10,y2:n}),(0,Q.jsx)(`line`,{x1:t,y1:n-10,x2:t,y2:n+10})]});case`edge`:return(0,Q.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,className:`snap-edge`});case`middle`:return(0,Q.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,transform:`rotate(45 ${t} ${n})`,className:`snap-middle`});case`lined-up`:return(0,Q.jsx)(`circle`,{cx:t,cy:n,r:4,className:`snap-lined`});default:return(0,Q.jsx)(`circle`,{cx:t,cy:n,r:3,className:`snap-step`})}}function Pm(e){let t=ad(e.store);return t?(0,Q.jsxs)(`div`,{className:`draw-readout${e.docked?` docked`:``}`,style:e.docked?void 0:{left:t.mouse.x+16,top:t.mouse.y+16},children:[(0,Q.jsx)(`div`,{children:t.text}),t.sub&&(0,Q.jsx)(`div`,{className:`muted`,children:t.sub})]}):null}function Fm(e){let t=null,n=null,r=null,i=``,a={x:60,y:60},o=n=>{if(!t)return e.show(null,null);let o=r?jr(t.at,r,e.format):null,s=r?{a:t.at,b:r}:null;if(i)return e.show(s,{mouse:a,text:`${i}▏ Enter`,sub:n??`a guide line that far`});e.show(s,{mouse:a,text:o?.text??`from here`,sub:n??(o?.sub||(t.plane?`click the other point, or type a distance for a guide line`:`click the other point`))})},s=()=>{t=n=r=null,i=``,e.show(null,null)},c=!1;return{reset:s,move(i){if(a=e.mouse(i),c)return;let s=e.spot(i);if(!t)return e.show(null,s?{mouse:a,text:`Click to measure from here`}:null);n=t.plane?.under(i)??n,r=s?.at??r,o()},click(s){a=e.mouse(s);let l=e.spot(s);if(l){if(!t||c)return c=!1,t=l,n=r=null,i=``,o();r=l.at,c=!0,i=``,o()}},key(r){if(!t||r.ctrlKey||r.metaKey||r.altKey)return!1;let a=r.target;if(a&&(a.tagName===`INPUT`||a.tagName===`TEXTAREA`||a.isContentEditable))return!1;let l=()=>(r.preventDefault(),r.stopPropagation(),!0);if(r.key===`Escape`)return c=!1,s(),l();if(c||!t.plane||!t.on)return!1;if(r.key===`Backspace`)return i=i.slice(0,-1),o(),l();if(r.key===`Enter`){if(!i.trim())return!1;let r=/^\s*-/.test(i),a=e.read(i.replace(/^\s*-/,``));if(!a.ok||!(a.mm>0))return o(a.ok?`How far?`:a.error),l();let{line:c}=kr(t.on,n,r?-a.mm:a.mm,t.plane.face);return e.run({name:`guide.add`,inputs:{roomId:e.roomId(),a:t.plane.toRoom(c.a),b:t.plane.toRoom(c.b)}}),s(),l()}return r.key.length===1&&(kd(r)||(i?/^[\d.,/ "'\-+()*mcin]$/.test(r.key):/^[\d.\-]$/.test(r.key)))?(i+=r.key,o(),l()):!1}}}var Im=.05;function Lm(e,t){let n=t.flatMap(e=>e.kind===`push`&&e.by<0?[{axis:e.axis,block:Xn(e)}]:e.kind===`solid`&&e.op===`subtract`?e.pieces.flatMap(xr).map(e=>({axis:`z`,block:e})):[]);if(n.length===0)return e.faces.map(()=>null);let r=e.box;return e.faces.map(e=>{let t=e.normal,i=e.box;if(t.x>.999&&i.x1>r.x1-Im||t.x<-.999&&i.x0<r.x0+Im||t.y>.999&&i.y1>r.y1-Im||t.y<-.999&&i.y0<r.y0+Im||t.z>.999&&i.z1>r.z1-Im||t.z<-.999&&i.z0<r.z0+Im)return null;let a=n.find(e=>i.x0>=e.block.x0-Im&&i.x1<=e.block.x1+Im&&i.y0>=e.block.y0-Im&&i.y1<=e.block.y1+Im&&i.z0>=e.block.z0-Im&&i.z1<=e.block.z1+Im);return a?Math.abs(t[a.axis])>.5?`floor`:`wall`:null})}var Rm={floor:.7,wall:.52},zm=new WeakMap,Bm=new WeakMap;function Vm(e,t,n){let r=Lm(e,t);if(!r.some(Boolean))return null;let i=n.getAttribute(`position`),a=new Float32Array(i.count*3).fill(1),o=[];for(let t=0;t<e.faceOf.length;t++){let n=r[e.faceOf[t]];n&&(a.fill(Rm[n],t*9,t*9+9),o.push(t))}let s=new at(ru(e,i.array,o,20),3);return{color:new at(a,3),edges:s}}function Hm(e,t,n,r){if(r===`Wire`)return;let i=e.children.find(e=>e instanceof G);if(!i)return;let a=i.geometry,o=Bm.get(t);if(o===void 0&&Bm.set(t,o=Vm(t,n,a)),!o)return;a.setAttribute(`color`,o.color);let s=i.material,c=zm.get(s);c||(c=s.clone(),c.vertexColors=!0,zm.set(s,c)),i.material=c;let l=new Ot;l.setAttribute(`position`,o.edges);let u=new Fe(l,new Ge({color:2760984}));u.position.copy(i.position),u.userData.pocketEdges=!0,u.raycast=()=>{},e.add(u)}var Um=304.8,Wm=609.6,Gm=.82,Km=11901812,qm=14205596,Jm=new Map(S.map(e=>[E(e),e.hex])),Ym=new Map(w.map(e=>[e.name,e])),Xm=[`x`,`y`,`z`];function Zm(e,t){let n=rn(t),r=Qt(t).map(e=>e.axis),i=new Float32Array(e.faceOf.length*6);for(let t=0;t<e.faceOf.length;t++){let a=e.faces[e.faceOf[t]].normal,o=Xm.reduce((e,t)=>Math.abs(a[t])>Math.abs(a[e])?t:e,`x`),s=n===o?r.find(e=>e!==o):n,c=Xm.find(e=>e!==o&&e!==s);[0,2,1].forEach((n,r)=>{let a=e.triangles[t*3+n],o=t=>e.positions[a*3+Xm.indexOf(t)];i[(t*3+r)*2]=o(c)/Um,i[(t*3+r)*2+1]=o(s)/Wm})}return i}function Qm(e,t){return e?.wood&&Ym.has(e.wood)?{color:Ym.get(e.wood).clearCoat,wood:Ym.get(e.wood)}:e?.paint&&Jm.has(e.paint)?{color:Jm.get(e.paint)}:t?{color:/mdf/i.test(t.name)?Km:qm}:null}function $m(e,t,n,r,i,a){if(r!==`Textured`&&r!==`Colored`)return;let o=n.material?i?.get(n.material):void 0;if(!n.finish&&!o&&!n.faces)return;let s=e.children.find(e=>e instanceof G);if(!s)return;let c=s.geometry,l=s.material,u=Qm(n.finish,o),d=[],f=new Map,p=(e,t,n)=>{let i=f.get(e);if(i!==void 0)return i;let o=l.clone();return t&&(o.color=new dt(t.color),o.map=t.wood&&r===`Textured`?a(t.wood):null,t.wood&&r===`Colored`&&(o.color=new dt(t.wood.swatch))),n&&o.color.multiplyScalar(Gm),o.roughness=t?.wood?.5:o.roughness,d.push(o),f.set(e,d.length-1),d.length-1},m=t.faces.map(e=>{let t=Kn(e),r=t?Zt(n,t.axis,t.side,t.at):null,i=r?n.faces?.[r]:void 0;if(!i)return p(`shape`,u,!1);let a=Qm(i,void 0)??u;return p(`${r}`,a,!!i.band)});c.setAttribute(`uv`,new at(Zm(t,n),2)),c.clearGroups();let h=0;for(let e=1;e<=t.faceOf.length;e++)e<t.faceOf.length&&m[t.faceOf[e]]===m[t.faceOf[h]]||(c.addGroup(h*3,(e-h)*3,m[t.faceOf[h]]),h=e);s.material=d}function eh(e){let t=e.scenes.filter(t=>t.roomId===e.roomId),[n,r]=(0,X.useState)(null),[i,a]=(0,X.useState)(``),o=()=>{if(n===`new`){let t=e.view();t&&e.run({name:`scene.add`,inputs:{roomId:e.roomId,eye:t.eye,target:t.target,...t.hideRoom?{hideRoom:!0}:{},...t.section?{section:t.section}:{},...i.trim()?{name:i}:{}}})}else n&&i.trim()&&i.trim()!==t.find(e=>e.id===n)?.name&&e.run({name:`scene.rename`,inputs:{sceneId:n,name:i}});r(null)},s=(0,Q.jsx)(`input`,{autoFocus:!0,"aria-label":`View name`,placeholder:`Front`,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`&&o(),e.key===`Escape`&&r(null)},onBlur:()=>r(null)});return(0,Q.jsxs)(`div`,{className:`scene-bar`,role:`toolbar`,"aria-label":`Saved views`,children:[t.map(t=>n===t.id?(0,Q.jsx)(`span`,{children:s},t.id):(0,Q.jsxs)(`span`,{className:`scene-chip`,children:[(0,Q.jsx)(`button`,{onClick:()=>e.go(t),onDoubleClick:()=>(r(t.id),a(t.name)),title:`Go to ${t.name} (double-click to rename)`,children:t.name}),(0,Q.jsx)(`button`,{className:`scene-drop`,onClick:()=>e.run({name:`scene.remove`,inputs:{sceneId:t.id}}),title:`Take away ${t.name}`,"aria-label":`Take away ${t.name}`,children:(0,Q.jsx)(R,{name:`close`,size:14})})]},t.id)),n===`new`?s:(0,Q.jsx)(`button`,{className:`scene-add`,onClick:()=>(r(`new`),a(``)),title:`Keep this view by name (type it and press Enter)`,children:`+ Save view`})]})}function th(e){let t=de[e.step],[n,r]=(0,X.useState)(!1),i=t=>e.touch?t.replace(/\bShift-click\b/g,`Shift-tap`).replace(/\bRight-click\b/g,`Press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/press Enter/g,`tap Enter`):t;if(e.folded){let a=t?`${e.step+1} of ${de.length}: ${t.title}`:`Side table: done`;return(0,Q.jsxs)(`aside`,{className:`walk-card walk-line${n?` open`:``}`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsxs)(`div`,{className:`walk-head`,children:[(0,Q.jsxs)(`button`,{className:`walk-toggle`,"aria-expanded":n,onClick:()=>r(!n),title:n?`Fold the steps`:`Show the steps`,children:[(0,Q.jsx)(`span`,{children:a}),(0,Q.jsx)(R,{name:n?`down`:`right`,size:14})]}),(0,Q.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),n&&(t?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`ol`,{children:t.how.map(e=>(0,Q.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Q.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Q.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`}))]})}return(0,Q.jsxs)(`aside`,{className:`walk-card`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Q.jsxs)(`div`,{className:`walk-head`,children:[(0,Q.jsx)(`strong`,{children:`Make a side table`}),(0,Q.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),t?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`div`,{className:`walk-dots`,"aria-hidden":`true`,children:de.map((t,n)=>(0,Q.jsx)(`span`,{className:n<e.step?`done`:n===e.step?`now`:``},t.id))}),(0,Q.jsxs)(`h4`,{children:[e.step+1,` of `,de.length,`: `,t.title]}),(0,Q.jsx)(`ol`,{children:t.how.map(e=>(0,Q.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Q.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Q.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`})]})}function nh(e){let[t,n]=(0,X.useState)(()=>F());(0,X.useEffect)(()=>{let e=()=>n(F());return window.addEventListener(ae,e),()=>window.removeEventListener(ae,e)},[]);let r=e.designs.map(e=>e.id).join();if((0,X.useEffect)(()=>{if(!t)return;let r=e.designs.map(e=>e.id),i=t.room===e.roomId?(t.before??[]).filter(e=>r.includes(e)):r;if(t.room===e.roomId&&i.length===(t.before??[]).length)return;let a={room:e.roomId,before:i};Se(a),n(a)},[t,e.roomId,r]),!t||t.room!==e.roomId)return null;let i=t.before??[],a=e.designs.filter(e=>!i.includes(e.id));return(0,Q.jsx)(th,{step:O(e.designs,i),made:a,touch:e.touch,folded:e.folded,onClose:()=>{Se(null),n(null)}})}var rh=25.4,$=(e,t,n)=>({u:e*rh,v:t*rh,...n?{bulge:n}:{}}),ih=1,ah=Math.SQRT2-1,oh={axis:`z`,side:1,at:0,closed:!0,pts:[{u:ih,v:0,bulge:ah},{u:0,v:ih,bulge:ah},{u:-1,v:0,bulge:ah},{u:0,v:-1,bulge:ah}]},sh={axis:`z`,side:1,at:0,closed:!1,pts:[{u:0,v:0},{u:24*rh,v:0}]},ch=[{name:`Turned leg`,turned:!0,profile:[$(0,0),$(.55,0),$(.75,2),$(.5,2.4,.8),$(.5,3.4),$(.55,4),$(.7,7),$(.78,10),$(.72,14),$(.6,18),$(.55,22,.8),$(.55,23),$(1,23.5),$(1,29),$(0,29)]},{name:`Tapered leg`,turned:!0,profile:[$(0,0),$(.625,0),$(1,29),$(0,29)]},{name:`Bun foot`,turned:!0,profile:[$(0,0),$(1.25,0,.7),$(1.4,2.25),$(1,2.5),$(1,3),$(0,3)]},{name:`Knob`,turned:!0,profile:[$(0,0),$(.375,0),$(.25,.4),$(.625,.7,.35),$(0,1.05)]},{name:`3-1/4 crown`,profile:[$(0,0),$(.25,0),$(.25,.375),$(.5,.375,-.2),$(1.25,2.5,.8),$(1.25,3),$(1.25,3.25),$(0,3.25)]},{name:`Cove molding`,profile:[$(0,0),$(.75,0),$(.75,.125,-ah),$(.125,.75),$(0,.75)]},{name:`Ogee edge`,profile:[$(0,0),$(1,0),$(1,.125,.3),$(.7,.4,-.3),$(.35,.65),$(.35,.75),$(0,.75)]}],lh=null;function uh(e){if(lh)return lh;let t={source:`user`,at:`2026-11-29T00:00:00Z`};return lh=ch.map(n=>{let r=Rr(Jr(`Library`)),i=(i,a)=>{let o=zr(r,{name:i,inputs:a},t,e);if(!o.ok)throw Error(`${n.name}: ${o.error}`);r=o.session};return i(`room.add`,{}),i(`design.sweep`,{roomId:`r1`,name:n.name,profile:n.profile,path:n.turned?oh:sh,out:n.turned?-1:1}),Er(r.job,r.job.rooms[0].designs,n.name)}),lh}var dh=160,fh=120;function ph(e){let t=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],n=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],i=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},a=i([1,-1.4,.8]),o=i(r([0,0,1],a)),s=r(a,o),c=[];for(let l of e){let e=Ur(l);if(!e)return;let u=new Map;for(let n of e.triangles){let[a,o,s]=[e.points[n[0]],e.points[n[1]],e.points[n[2]]],c=i(r(t(o,a),t(s,a)));for(let e=0;e<3;e++){let t=n[e],r=n[(e+1)%3],i=t<r?`${t}-${r}`:`${r}-${t}`,a=u.get(i);a?a.normals.push(c):u.set(i,{i:t,j:r,normals:[c]})}}for(let t of u.values()){let[r,i]=t.normals,l=t.normals.map(e=>n(e,a)>1e-6);if(!l.some(Boolean)||!(!i||n(r,i)<Math.cos(25*Math.PI/180))&&l[0]===l[1])continue;let u=e.points[t.i],d=e.points[t.j];c.push([n(u,o),n(u,s),n(d,o),n(d,s)])}}if(!c.length)return;let l=c.flatMap(e=>[e[0],e[2]]),u=c.flatMap(e=>[e[1],e[3]]),[d,f,p,m]=[Math.min(...l),Math.max(...l),Math.min(...u),Math.max(...u)],h=Math.max(f-d,m-p,1),g=e=>Math.round(e/h*1e3),_=[...new Set(c.map(e=>`M${g(e[0]-d)} ${g(m-e[1])}L${g(e[2]-d)} ${g(m-e[3])}`))].join(``),v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 ${g(f-d)+80} ${g(m-p)+80}"><path d="${_}" fill="none" stroke="#33414a" stroke-width="6" stroke-linecap="round"/></svg>`;return`data:image/svg+xml,${encodeURIComponent(v)}`}function mh(e,t){if(typeof document>`u`)return;let n=[],r=e=>{e.visible&&=(n.push(e),!1)},i=new Mt;for(let n of e.content.children)t.includes(n.userData.designId)?i.expandByObject(n):r(n);for(let t of e.scene.children)t!==e.content&&!(t instanceof Ze)&&r(t);if(i.isEmpty()){for(let e of n)e.visible=!0;return}let a=e.camera.clone(),o=eu(a,i,new K(1,.8,1.2),{minRadius:60});a.position.copy(o.position),a.lookAt(o.target),a.updateProjectionMatrix(),e.renderer.render(e.scene,a);let s=document.createElement(`canvas`);s.width=dh,s.height=fh;let c=s.getContext(`2d`),l=e.renderer.domElement,u;if(c&&l.width&&l.height){let e=Math.min(l.width,l.height*dh/fh),t=e*fh/dh;c.fillStyle=`#f7f5f1`,c.fillRect(0,0,dh,fh),c.drawImage(l,(l.width-e)/2,(l.height-t)/2,e,t,0,0,dh,fh),u=s.toDataURL(`image/jpeg`,.8)}for(let e of n)e.visible=!0;return e.renderer.render(e.scene,e.camera),u}var hh=25.4/16,gh=e=>Math.round(Math.round(e/hh)*hh*1e6)/1e6+0;function _h(e,t){let n=e.intersectObjects(t.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&e.face);if(n?.face&&n.face.normal.clone().transformDirection(n.object.matrixWorld).y>.9)return{x:gh(n.point.x),y:gh(n.point.z),z:gh(Math.max(0,n.point.y))};let r=e.ray.intersectPlane(new Qe(new K(0,1,0),0),new K);return r?{x:gh(r.x),y:gh(r.z),z:0}:null}function vh(e,t,n,r){let i=t.getBoundingClientRect(),a=new qe;return a.setFromCamera(new gt((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),_h(a,r)}function yh(e,t,n,r,i){let a=Object.fromEntries(Object.entries(r).filter(([,e])=>e.trim()));return{name:`library.place`,inputs:{roomId:e,piece:{name:t.name,designs:t.designs,sizes:t.sizes},x:n.x,y:n.y,...n.z>0?{z:n.z}:{},...Object.keys(a).length?{sizes:a,unit:i}:{}}}}var bh=`cabinetcad.library`,xh=`cabinetcad-library`,Sh=500,Ch=()=>typeof localStorage<`u`?localStorage:null,wh=e=>typeof e==`string`&&/^data:image\/(png|jpeg|svg\+xml)[;,]/.test(e)&&e.length<2e5?e:void 0;function Th(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,Sh)){let e=Hr(n);if(typeof e==`string`)continue;let r=n,i=wh(r.picture);t.push({...e,id:typeof r.id==`string`?r.id:`p${t.length+1}`,savedAt:typeof r.savedAt==`string`?r.savedAt:``,...i?{picture:i}:{}})}return t}function Eh(){try{return Th(JSON.parse(Ch()?.getItem(bh)??`[]`))}catch{return[]}}var Dh=null,Oh=new Set,kh=()=>Dh??=Eh();function Ah(e){try{Ch()?.setItem(bh,JSON.stringify(e))}catch{return`Your library is full: take some pieces out, or export it and start a lighter one.`}Dh=e;for(let e of Oh)e();return null}var jh=e=>{let t=e.length+1;for(;e.some(e=>e.id===`p${t}`);)t++;return`p${t}`};function Mh(e,t,n=new Date().toISOString()){let r=kh().filter(t=>t.name!==e.name),i=wh(t);return Ah([{...e,id:jh(kh()),savedAt:n,...i?{picture:i}:{}},...r])}var Nh=e=>Ah(kh().filter(t=>t.id!==e)),Ph=()=>JSON.stringify({kind:xh,version:1,pieces:kh().map(({sample:e,...t})=>t)});function Fh(e){let t;try{t=JSON.parse(e)}catch{return`That isn't a CabinetCAD library file.`}let n=t;if(!n||n.kind!==xh||!Array.isArray(n.pieces))return`That isn't a CabinetCAD library file.`;let r=Th(n.pieces),i=[...kh()],a=0;for(let e of r){if(i.some(t=>t.name===e.name&&JSON.stringify([t.designs,t.sizes])===JSON.stringify([e.designs,e.sizes])))continue;let t=e.name;for(let n=2;i.some(e=>e.name===t);n++)t=`${e.name} ${n}`;i=[...i,{...e,name:t,id:jh(i)}],a++}return Ah(i)??{added:a,skipped:n.pieces.length-r.length}}var Ih=e=>(Oh.add(e),()=>Oh.delete(e)),Lh=()=>(0,X.useSyncExternalStore)(Ih,kh,kh),Rh=null,zh=new Map;function Bh(){return Rh??=uh(Te(qr).registry).map(e=>({...e,id:`sample:${e.name}`,savedAt:``,sample:!0})),Rh}var Vh=e=>{if(e.picture)return e.picture;if(!zh.has(e.id)){let t=ph(e.designs);if(!t)return;zh.set(e.id,t)}return zh.get(e.id)};function Hh(e){let t=Lh(),{open:n}=e,[r,i]=(0,X.useState)(null),[a,o]=(0,X.useState)({}),[s,l]=(0,X.useState)(null),u=(0,X.useRef)(null),d=(0,X.useMemo)(()=>n?[...t,...Bh()]:[],[n,t]),p=d.find(e=>e.id===r)??null,h=e=>{i(e),o({}),l(null)},g=(0,X.useRef)(()=>{});g.current=(t,n)=>{let i=d.find(e=>e.id===n);i&&(e.run(yh(e.roomId,i,t,n===r?a:{},e.unit)),h(null))},(0,X.useEffect)(()=>{let t=n?e.view():null;if(!t)return;let i=t.renderer.domElement,a=e=>vh(e,i,t.camera,t.content),o=null,s=e=>{r&&e.button===0&&(e.stopImmediatePropagation(),o={x:e.clientX,y:e.clientY})},c=e=>{if(!r||e.button!==0||!o)return;e.stopImmediatePropagation();let t=Math.hypot(e.clientX-o.x,e.clientY-o.y)>8;o=null;let n=t?null:a(e);n&&g.current(n,r)},l=e=>r&&e.key===`Escape`&&h(null),u=e=>e.dataTransfer?.types.includes(`application/x-cabinetcad-piece`)&&e.preventDefault(),d=e=>{let t=e.dataTransfer?.getData(`application/x-cabinetcad-piece`);if(!t)return;e.preventDefault();let n=a(e);n&&g.current(n,t)};return i.addEventListener(`pointerdown`,s,!0),i.addEventListener(`pointerup`,c,!0),i.addEventListener(`dragover`,u),i.addEventListener(`drop`,d),window.addEventListener(`keydown`,l),()=>{i.removeEventListener(`pointerdown`,s,!0),i.removeEventListener(`pointerup`,c,!0),i.removeEventListener(`dragover`,u),i.removeEventListener(`drop`,d),window.removeEventListener(`keydown`,l)}},[n,r]);let _=async()=>{let e=Ph();try{if(!f())return m(`CabinetCAD library.json`,e,`application/json`),l(`Downloaded CabinetCAD library.json`);let t=await c(`CabinetCAD library`,{name:`CabinetCAD library`,extension:`json`});if(!t)return;await v(t,e),l(`Saved ${t}`)}catch(e){l(`It couldn't be saved: ${e instanceof Error?e.message:String(e)}`)}},y=async e=>{if(!e)return;let t=Fh(await e.text());l(typeof t==`string`?t:`Brought in ${t.added} piece${t.added===1?``:`s`}.${t.skipped?` ${t.skipped} couldn't be read.`:``}`)};return(0,Q.jsxs)(Q.Fragment,{children:[!e.noButton&&(0,Q.jsx)(`button`,{className:`library-button${n?` on`:``}`,"aria-pressed":n,onClick:()=>(h(null),e.onOpen(!n)),title:`My library: saved pieces to put into the room`,children:`Library`}),n&&(0,Q.jsxs)(Uh,{pieces:d,armed:r,onArm:e=>h(e===r?null:e),onRemove:Nh,unit:e.unit,answers:a,onAnswer:(e,t)=>o(n=>({...n,[e]:t})),piece:p,children:[(0,Q.jsxs)(`div`,{className:`library-foot`,children:[(0,Q.jsx)(`button`,{onClick:()=>void _(),disabled:t.length===0,title:`Your saved pieces as one file`,children:`Export…`}),(0,Q.jsx)(`button`,{onClick:()=>u.current?.click(),title:`Bring in a library file`,children:`Import…`}),(0,Q.jsx)(`input`,{ref:u,type:`file`,accept:`application/json,.json`,hidden:!0,onChange:e=>(y(e.target.files?.[0]),e.target.value=``)})]}),s&&(0,Q.jsx)(`p`,{className:`muted small`,children:s})]})]})}function Uh(e){let t=(t,n)=>{let r=dn(t,e.piece?.sizes??[],n??`in`);return r.ok?Me(je)(r.mm):t};return(0,Q.jsxs)(`aside`,{className:`library-panel`,"aria-label":`My library`,children:[e.piece&&(0,Q.jsxs)(`div`,{className:`library-armed`,children:[(0,Q.jsx)(`strong`,{children:e.piece.name}),e.piece.sizes.map(n=>(0,Q.jsxs)(`label`,{className:`field`,children:[(0,Q.jsx)(`span`,{children:n.name}),(0,Q.jsx)(`input`,{value:e.answers[n.name]??``,placeholder:t(n.expr,n.unit),onChange:t=>e.onAnswer(n.name,t.target.value),onKeyDown:e=>e.stopPropagation()})]},n.name)),(0,Q.jsx)(`p`,{className:`muted small`,children:`Click in the room to put it in: on the floor, or on top of a shape. Esc to stop.`})]}),(0,Q.jsx)(`ul`,{children:e.pieces.map(t=>(0,Q.jsxs)(`li`,{className:t.id===e.armed?`on`:``,children:[(0,Q.jsxs)(`button`,{className:`library-card`,"aria-pressed":t.id===e.armed,draggable:!0,onDragStart:e=>e.dataTransfer.setData(`application/x-cabinetcad-piece`,t.id),onClick:()=>e.onArm(t.id),title:`${t.name}: click it, then click in the room (or drag it in)`,children:[Vh(t)?(0,Q.jsx)(`img`,{src:Vh(t),alt:``}):(0,Q.jsx)(`span`,{className:`library-nopic`}),(0,Q.jsx)(`span`,{children:t.name}),t.sample&&(0,Q.jsx)(`em`,{children:`Sample`})]}),!t.sample&&(0,Q.jsx)(`button`,{className:`library-drop`,onClick:()=>e.onRemove(t.id),title:`Take ${t.name} out of your library`,"aria-label":`Take ${t.name} out of your library`,children:(0,Q.jsx)(R,{name:`trash`,size:14})})]},t.id))}),e.children]})}function Wh(e=()=>performance.now()){let t=new Map,n=0,r=0,i=!1;return{down(a,o,s){t.size===0&&(n=0,r=e(),i=!1),t.set(a,{x:o,y:s}),n=Math.max(n,t.size)},move(e,n,r){let a=t.get(e);a&&Math.hypot(n-a.x,r-a.y)>12&&(i=!0)},up(a){return!t.delete(a)||t.size>0||i||e()-r>300?null:n===2?`undo`:n===3?`redo`:null},cancel(e){t.delete(e),i=!0}}}function Gh(e=()=>performance.now()){let t=null;return{tap(n,r){let i=e(),a=!!t&&i-t.t<=300&&Math.hypot(n-t.x,r-t.y)<=30;return t=a?null:{x:n,y:r,t:i},a}}}function Kh(e,t,n){e.x+=n.x-t.x,e.y+=n.y-t.y,e.z+=n.z-t.z,t.x=n.x,t.y=n.y,t.z=n.z}var qh=(e,t)=>({x:e.x+t.x,y:e.y+t.y,z:e.z+t.z});function Jh(e,t){return e.flatMap(e=>{if(!e.a||!e.b)return[];let[n,r,i,a]=[t(e.a),t(e.b),t(qh(e.a,e.off)),t(qh(e.b,e.off))];return n&&r&&i&&a?[{id:e.id,text:e.text,a:n,b:r,from:i,to:a}]:[]})}function Yh(e){return(0,Q.jsx)(`svg`,{className:`dim-layer`,children:e.dims.map(t=>(0,Q.jsxs)(`g`,{className:`dim-mark${t.id&&t.id===e.picked?` picked`:``}${t.id?``:` preview`}`,children:[(0,Q.jsx)(`line`,{x1:t.a.x,y1:t.a.y,x2:t.from.x,y2:t.from.y,className:`dim-leader`}),(0,Q.jsx)(`line`,{x1:t.b.x,y1:t.b.y,x2:t.to.x,y2:t.to.y,className:`dim-leader`}),(0,Q.jsx)(`line`,{x1:t.from.x,y1:t.from.y,x2:t.to.x,y2:t.to.y}),(0,Q.jsx)(`circle`,{cx:t.from.x,cy:t.from.y,r:2.5}),(0,Q.jsx)(`circle`,{cx:t.to.x,cy:t.to.y,r:2.5}),(0,Q.jsx)(`text`,{x:(t.from.x+t.to.x)/2,y:(t.from.y+t.to.y)/2-5,textAnchor:`middle`,onPointerDown:n=>{t.id&&(n.stopPropagation(),e.onPick(t.id))},children:t.text})]},t.id||`preview`))})}function Xh(e){let[t,n]=(0,X.useState)([]),{dims:r,preview:i,view:a,format:o}=e;return(0,X.useEffect)(()=>{let e=0,t=``,s=()=>{let c=a();if(c&&c.key!==t){t=c.key;let e=i?[{id:``,a:i.a,b:i.b,off:i.off,text:o(Math.hypot(i.b.x-i.a.x,i.b.y-i.a.y,i.b.z-i.a.z))}]:[];n(Jh([...r,...e],c.project))}e=requestAnimationFrame(s)};return s(),()=>cancelAnimationFrame(e)},[r,i,a,o]),t.length?(0,Q.jsx)(Yh,{dims:t,picked:e.picked,onPick:e.onPick}):null}var Zh=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),Qh=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,$h=e=>Math.hypot(e.x,e.y,e.z),eg=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n});function tg(e,t,n){let r={x:0,y:0,z:0},i=Zh(t,e),a=$h(i);if(a<1e-6)return r;let o=eg(r,i,1/a),s=eg(e,o,a/2),c=eg(n.look,o,-Qh(n.look,o)),l=Qh(n.dir,c);if(Math.abs(l)<1e-9)return r;let u=Qh(Zh(s,n.origin),c)/l,d=Zh(eg(n.origin,n.dir,u),s),f=eg(d,o,-Qh(d,o)),p=$h(f),m=e=>Math.round(e*1e3)/1e3+0;for(let e of[`x`,`y`,`z`])if(p>0&&Math.abs(f[e])/p>.94&&Math.abs(o[e])<.34)return{...r,[e]:m(Math.sign(f[e])*p)};return{x:m(f.x),y:m(f.y),z:m(f.z)}}function ng(e){let t=null,n=null,r={x:0,y:0,z:0},i=()=>{t=n=null,e.show(null,null)},a=(t,n)=>e.format($h(Zh(n,t))),o=i=>{let o=e.mouse(i);if(t&&n)return r=tg(t.at,n.at,e.ray(i)),e.show({a:t.at,b:n.at,off:r},{mouse:o,text:a(t.at,n.at),sub:`move to pull it out, click to leave it`});let s=e.spot(i);if(!t)return e.show(null,s?{mouse:o,text:`Click the first point`}:null);s&&e.show({a:t.at,b:s.at,off:{x:0,y:0,z:0}},{mouse:o,text:a(t.at,s.at),sub:`click the other point`})};return{reset:i,move:o,click(a){if(t&&n){r=tg(t.at,n.at,e.ray(a));let o=e=>({...e.at,...e.designId?{designId:e.designId}:{}});return e.run({name:`dim.add`,inputs:{roomId:e.roomId(),a:o(t),b:o(n),off:r}}),i()}let s=e.spot(a);if(s){if(!t)return t=s,e.show(null,{mouse:e.mouse(a),text:`from here`,sub:`click the other point`});$h(Zh(s.at,t.at))<.1||(n=s,o(a))}},key(e){return e.key!==`Escape`||!t?!1:(e.preventDefault(),e.stopPropagation(),i(),!0)}}}var rg=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),ig=e=>Math.round(e*1e4)/1e4+0;function ag(e,t){if(e.target.kind===`floor`)return{origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0}};let n=e.target,r=t.find(e=>e.id===n.designId);if(!r)return null;let i=e=>br(r,lr(n.face.axis,n.face.at,e)),a=i({u:0,v:0});return{origin:a,u:jn(rg(i({u:1e3,v:0}),a)),v:jn(rg(i({u:0,v:1e3}),a))}}function og(e){if(!e.b)return null;if(e.shape===`line`)return e.pts&&e.pts.length>=2?[...e.pts]:null;if(e.shape===`circle`){let t=Math.hypot(e.b.u-e.a.u,e.b.v-e.a.v);return t>.5?[{u:e.a.u-t,v:e.a.v,bulge:1},{u:e.a.u+t,v:e.a.v,bulge:1}]:null}let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,i]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)];return n-t>=.5&&i-r>=.5?[{u:t,v:r},{u:n,v:r},{u:n,v:i},{u:t,v:i}]:null}function sg(e,t){if(!e||e.offset||e.piece)return{};let n=og(e);if(n){let r=ag(e,t);return r?{profile:{pts:n,...r}}:{}}if(e.shape!==`line`||!e.pts||e.pts.length<2)return{};let r=e.target;return r.kind===`floor`?{path:{axis:`z`,side:1,at:0,pts:e.pts,closed:!1}}:{path:{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,pts:e.pts,closed:!1}}}function cg(e){let t=[],n=null;for(let r of e)(!n||Math.hypot(r.a.u-n.u,r.a.v-n.v)>.01)&&t.push([]),t.at(-1).push(r.a),n=r.b;let r=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,i=t.sort((e,t)=>r(t)-r(e))[0]??[];return i.filter((e,t)=>{let n=i[(t-1+i.length)%i.length],r=i[(t+1)%i.length],a=(e.u-n.u)*(r.v-e.v)-(e.v-n.v)*(r.u-e.u),o=Math.hypot(e.u-n.u,e.v-n.v)*Math.hypot(r.u-e.u,r.v-e.v);return o>0&&Math.abs(a)/o>1e-4})}function lg(e){let t=e.length,n=e.map((e,t)=>t).filter(n=>{let r=e[(n-1+t)%t],i=e[n],a=e[(n+1)%t],o=i.u-r.u,s=i.v-r.v,c=a.u-i.u,l=a.v-i.v;return(o*c+s*l)/(Math.hypot(o,s)*Math.hypot(c,l))<Math.cos(20*Math.PI/180)});return n.length?n.map((r,i)=>{let a=n[(i+1)%n.length],o=[e[r]];for(let n=r;n!==a;)n=(n+1)%t,o.push(e[n]);return o}):[[...e,e[0]]]}function ug(e,t,n){let r=null;e.forEach((e,n)=>{for(let i=0;i+1<e.length;i++){let a=e[i],o=e[i+1],s=o.u-a.u,c=o.v-a.v,l=Math.max(0,Math.min(1,((t.u-a.u)*s+(t.v-a.v)*c)/(s*s+c*c||1))),u=Math.hypot(t.u-a.u-s*l,t.v-a.v-c*l);(!r||u<r.d)&&(r={i:n,d:u})}});let i=r;return i&&i.d<=n?i.i:null}function dg(e,t){let n=e.length;if(!t.size)return null;if(t.size===n)return{pts:e.flatMap(e=>e.slice(0,-1)),closed:!0};let r=[...t].filter(e=>!t.has((e-1+n)%n));if(r.length!==1)return null;let i=[e[r[0]][0]];for(let a=0;a<t.size;a++)i.push(...e[(r[0]+a)%n].slice(1));return{pts:i,closed:!1}}function fg(e,t,n){let r={axis:t.axis,side:t.side,at:t.at,pts:t.pts,closed:t.closed},i=dr(t.pts,t.closed),a=lr(t.axis,t.at,i[0]),o=lr(t.axis,t.at,i[1]),s=jn(rg(o,a)),c=Dn(r),l=Sn(c,s),u=1;if(t.face){let e={x:(a.x+o.x)/2+l.x,y:(a.y+o.y)/2+l.y,z:(a.z+o.z)/2+l.z};pn(_n(t.axis,e),t.face)&&(u=-1)}let d={x:l.x*u,y:l.y*u,z:l.z*u},f=null;if(!e.round){let r=e=>n&&t.designId?_r(n,e):e,i=r(e.origin),o=rg(r({x:e.origin.x+e.u.x*1e3,y:e.origin.y+e.u.y*1e3,z:e.origin.z+e.u.z*1e3}),i),l=rg(r({x:e.origin.x+e.v.x*1e3,y:e.origin.y+e.v.y*1e3,z:e.origin.z+e.v.z*1e3}),i),u=jn(o),p=jn(l),m=e.pts[0],h=e=>({x:i.x+u.x*e.u+p.x*e.v,y:i.y+u.y*e.u+p.y*e.v,z:i.z+u.z*e.u+p.z*e.v});if(Math.abs(wn(jn(Sn(u,p)),s))>.99&&Math.abs(wn(rg(h(m),a),s))<2){let t=wn(u,d)*wn(p,c)-wn(p,d)*wn(u,c);f=e.pts.map(e=>{let n=rg(h(e),a);return{u:ig(wn(n,d)),v:ig(wn(n,c)),...e.bulge?{bulge:t<0?-e.bulge:e.bulge}:{}}})}}if(!f){if(e.round)f=[...e.pts];else{let t=ln(e.pts);f=e.pts.map(e=>({...e,u:ig(e.u-t.xMin),v:ig(e.v-t.yMin)}))}}let p=!1,m=n?.steps[0];if(t.designId&&m&&!e.round){let e=ln(f),t=(e.xMin+e.xMax)/2,n=(e.yMin+e.yMax)/2,r={x:(a.x+o.x)/2+d.x*t+c.x*n,y:(a.y+o.y)/2+d.y*t+c.y*n,z:(a.z+o.z)/2+d.z*t+c.z*n},i=(e,t)=>e>.5&&e<t-.5;p=i(r.x,m.width)&&i(r.y,m.depth)&&i(r.z,m.height)}return{sweep:{profile:f,path:r,out:u},cut:p}}function pg(e,t,n,r){let{sweep:i,cut:a}=fg(t,n,r);return{name:`design.sweep`,inputs:{roomId:e,...n.designId?{designId:n.designId}:{},profile:i.profile,path:i.path,out:i.out,...a?{cut:!0}:{}}}}function mg(e,t=Date.now){let n=null,r=null,i=null,a=``,o={x:60,y:60},s=null,c=()=>a?{text:`${a}▏ Enter`,sub:`d1 for a 1" round rod`}:n?r?{text:`Enter to run it`,sub:`click more edges, or take one off · Esc starts over`}:{text:`Now the path`,sub:`click edges of a face, or its middle for all round`}:{text:r?`Now the profile`:`Follow Me: first the profile`,sub:r?`type d1 for a round rod, or draw an outline, press W, then pick the path again`:`draw its outline (Line or Arc), then press W · or type d1 for a round rod`},l=t=>e.show(r,{mouse:o,...c(),...t?{sub:t}:{}}),u=()=>{n=r=i=s=null,a=``,e.show(null,null)},d=()=>{if(!n||!r)return!1;let t=e.designs().find(e=>e.id===r.designId);return e.run(pg(e.roomId(),n,r,t)),u(),!0};return{reset:u,start(a){let o=sg(a,e.designs());o.profile&&(n=o.profile),o.path&&(r=o.path,i=null),s=a&&(o.profile||o.path)?{draft:a,at:t()}:null,l()},move(t){o=e.mouse(t),l()},click(t){o=e.mouse(t),s=null;let n=e.spot(t);if(!n)return l(`click an edge or the middle of a shape's flat face`);i&&i.spot.designId===n.designId&&i.spot.axis===n.axis&&Math.abs(i.spot.at-n.at)<.01&&i.spot.side===n.side||(i={spot:n,runs:lg(n.loop),chosen:new Set});let a=i,c=ug(a.runs,n.mouseAt,n.near);c===null?a.chosen=a.chosen.size===a.runs.length?new Set:new Set(a.runs.map((e,t)=>t)):a.chosen.has(c)?a.chosen.delete(c):a.chosen.add(c);let u=dg(a.runs,a.chosen);r=u?{designId:n.designId,axis:n.axis,side:n.side,at:n.at,pts:u.pts,closed:u.closed,face:a.spot.loop}:null,l(!u&&a.chosen.size?`those edges don't join up: take one in between, or one off`:void 0)},key(i){if(i.ctrlKey||i.metaKey||i.altKey)return!1;let o=i.target;if(o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.isContentEditable))return!1;let c=()=>(i.preventDefault(),i.stopPropagation(),!0);if(s&&t()-s.at<1500&&/^[a-z_]$/i.test(i.key)){let{draft:t}=s;return u(),e.giveBack(t,`w${i.key}`),c()}if(s=null,i.key===`Escape`)return!n&&!r&&!a?!1:(u(),c());if(i.key===`Backspace`&&a)return a=a.slice(0,-1),l(),c();if(i.key===`Enter`){if(a){let t=e.read(a.replace(/^\s*(?:⌀|d(?![a-z_]))\s*/i,``));return!t.ok||!(t.mm>0)?(l(t.ok?`How big across?`:t.error),c()):(n={pts:Mn(t.mm),origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0},round:!0},a=``,d()||l(),c())}return d()?c():!1}return kd(i)&&i.key.length===1||(a?i.key.length===1&&/^[\d.,/ "'\-+()*mcin]$/.test(i.key):/^[d⌀]$/i.test(i.key))?(a+=i.key,l(),c()):!1}}}var hg=B,gg=(e,t)=>`${t}|${rr(e)}`;function _g(e){let t=e;return!!t&&t.positions instanceof Float32Array&&t.triangles instanceof Uint32Array&&t.faceOf instanceof Uint32Array&&Array.isArray(t.faces)&&!!t.box&&t.faceOf.length*3===t.triangles.length&&t.positions.length%3==0}async function vg(e,t,n=hg){let r=t.filter(e=>Hn(e)===void 0);if(!r.length)return 0;try{let t=await e.get(r.map(e=>gg(e,n))),i=0;return t.forEach((e,t)=>{_g(e)&&(pr(r[t],e),i++)}),i}catch{return 0}}var yg=new WeakMap;async function bg(e,t,n=hg){let r=yg.get(e);r||yg.set(e,r=new WeakSet);let i=[];for(let e of t){let t=Hn(e);!t||r.has(t)||Yn(t)||(r.add(t),i.push([gg(e,n),t]))}if(!i.length)return 0;try{await e.put(i)}catch{for(let[,e]of i)r.delete(e);return 0}return i.length}var xg=e=>new Promise((t,n)=>(e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)));function Sg(){if(typeof indexedDB>`u`)return null;let e=null,t=()=>(e??=(()=>{let e=indexedDB.open(`cabinetcad-solids`,1);return e.onupgradeneeded=()=>void e.result.createObjectStore(`solids`),xg(e)})(),e);return{async get(e){let n=(await t()).transaction(`solids`).objectStore(`solids`);return Promise.all(e.map(e=>xg(n.get(e))))},async put(e){let n=(await t()).transaction(`solids`,`readwrite`),r=n.objectStore(`solids`);await xg(r.count())+e.length>4e3&&r.clear();for(let[t,n]of e)r.put(n,t);await new Promise((e,t)=>(n.oncomplete=()=>e(),n.onerror=n.onabort=()=>t(n.error)))}}}function Cg(e,t,n={}){let{store:r=null,later:i=e=>void setTimeout(e,0),now:a=()=>performance.now()}=n,o=!0,s=[...e],c=a(),l=()=>{if(o){if(s=Jn(s,12,a),!s.length||a()-c>=150)return o=!1,t();i(l)}};return r?vg(r,s).then(e=>{if(o){if(!e)return i(l);o=!1,t()}}):i(l),()=>{o=!1}}var wg=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,Tg=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x});function Eg(e,t,n){let r=t?t.length:e.length/3,i=n=>{let r=t?t[n]:n;return{x:e[r*3],y:e[r*3+1],z:e[r*3+2]}},a=e=>`${Math.round(e.x*1e3)},${Math.round(e.y*1e3)},${Math.round(e.z*1e3)}`,o=new Map,s=new Map,c=(e,t)=>{let n=s.get(e);n?n.push(t):s.set(e,[t])};for(let e=0;e+2<r;e+=3){let t=[i(e),i(e+1),i(e+2)],r=t.map(e=>wg(n.n,e)-n.d),s=r.map(e=>e>1e-7);if(s[0]===s[1]&&s[1]===s[2])continue;let l=[];for(let e=0;e<3;e++){let n=(e+1)%3;if(s[e]===s[n])continue;let[i,c]=s[e]?[n,e]:[e,n],u=r[i]/(r[i]-r[c]),d={x:t[i].x+(t[c].x-t[i].x)*u,y:t[i].y+(t[c].y-t[i].y)*u,z:t[i].z+(t[c].z-t[i].z)*u},f=a(d);o.set(f,d),l.push(f)}let[u,d]=l;u!==d&&(c(u,d),c(d,u))}let l=(e,t)=>{let n=s.get(e);n.splice(n.indexOf(t),1)},u=[];for(let[e,t]of s)for(;t.length;){let t=[e],n=e;for(;;){let r=s.get(n)[0];if(r===void 0)break;if(l(n,r),l(r,n),r===e){t.length>2&&u.push(t.map(e=>o.get(e)));break}t.push(r),n=r}}return u}function Dg(e){let t=Tg(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},e),n=Math.hypot(t.x,t.y,t.z),r={x:t.x/n,y:t.y/n,z:t.z/n};return[r,Tg(e,r)]}var Og=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,kg=(e,t)=>{let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r],o=t[i];a.v>e.v!=o.v>e.v&&e.u<(o.u-a.u)*(e.v-a.v)/(o.v-a.v)+a.u&&(n=!n)}return n};function Ag(e,t){let[n,r]=Dg(t),i=e.map(e=>e.map(e=>({u:wg(e,n),v:wg(e,r)}))),a=i.map(Og),o=i.map((e,t)=>i.map((e,t)=>t).filter(n=>n!==t&&a[n]>a[t]&&kg(e[0],i[n]))),s=new Map;return o.forEach((e,t)=>{e.length%2==0&&s.set(t,[])}),o.forEach((e,t)=>{if(e.length%2==0)return;let n=e.reduce((e,t)=>a[t]<a[e]?t:e,e[0]);s.get(n)?.push(t)}),[...s].map(([e,t])=>({outer:e,holes:t,flat:i[e]}))}var jg=e=>new Qe(new K(-e.n.x,-e.n.y,-e.n.z),e.d),Mg=8014378,Ng=2758152;function Pg(e){return function(t,n){let r=[];G.prototype.raycast.call(this,t,r);for(let t of r)e.distanceToPoint(t.point)>=-.001&&n.push(t)}}function Fg(e,t){let n=t.clone().applyMatrix4(e.matrixWorld.clone().invert()),r=e.geometry;if(r.boundingSphere||r.computeBoundingSphere(),Math.abs(n.distanceToPoint(r.boundingSphere.center))>r.boundingSphere.radius)return null;let i={x:-n.normal.x,y:-n.normal.y,z:-n.normal.z},a=Eg(r.getAttribute(`position`).array,r.index?r.index.array:null,{n:i,d:n.constant});if(!a.length)return null;let o=[],s=[];for(let e of a)e.forEach((t,n)=>{let r=e[(n+1)%e.length];s.push(t.x,t.y,t.z,r.x,r.y,r.z)});let[c,l]=Dg(i);for(let e of Ag(a,i)){let t=[e.outer,...e.holes].map(e=>a[e]),n=t.map(e=>e.map(e=>new gt(e.x*c.x+e.y*c.y+e.z*c.z,e.x*l.x+e.y*l.y+e.z*l.z))),r=t.flat();for(let e of kt.triangulateShape(n[0],n.slice(1)))for(let t of e)o.push(r[t].x,r[t].y,r[t].z)}let u=new Ot;u.setAttribute(`position`,new Bt(o,3));let d=new Ot;d.setAttribute(`position`,new Bt(s,3));let f=new Ut;return f.add(new G(u,new He({color:Mg,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),new Fe(d,new Ge({color:Ng}))),f.traverse(e=>e.raycast=()=>{}),f.userData.sectionCap=!0,f.position.copy(e.position),f.quaternion.copy(e.quaternion),f}var Ig=e=>e.userData.floor||e.userData.noCut;function Lg(e,t){let n=[];e.traverse(e=>e.userData.sectionCap&&n.push(e));for(let e of n)e.removeFromParent(),e.traverse(e=>{(e instanceof G||e instanceof Fe)&&(e.geometry.dispose(),e.material.dispose())});let r=t?jg(t):null,i=[];e.updateMatrixWorld(!0);let a=e=>{if(!Ig(e)){if(e instanceof G||e instanceof Le)for(let t of[e.material].flat())t.clippingPlanes=r?[r]:null;if(e instanceof G){if(Object.prototype.hasOwnProperty.call(e,`raycast`)&&!e.userData.clipped)return e.children.forEach(a);r?(e.raycast=Pg(r),e.userData.clipped=!0,i.push(e)):e.userData.clipped&&(delete e.raycast,delete e.userData.clipped)}e.children.forEach(a)}};if(e.children.forEach(a),r)for(let e of i){let t=Fg(e,r);t&&(t.userData.of=e.userData.designId,e.parent.add(t))}}var Rg={ids:new Set,only:!1},zg=(e,t)=>({ids:new Set([...e.ids,...t]),only:e.only}),Bg=(e,t)=>({ids:new Set(e.map(e=>e.id).filter(e=>!t.includes(e))),only:!0});function Vg(e,t){let n=new Set(t.map(e=>e.id)),r=[...e.ids].filter(e=>n.has(e));return r.length===e.ids.size?e:{ids:new Set(r),only:e.only}}var Hg=(e,t)=>t.designId===void 0?!e.only:!e.ids.has(t.designId),Ug=(e,t)=>[t.a,t.b].every(t=>`room`in t||!e.ids.has(t.designId));function Wg(e){let t=e.ids.size,n=`${t} shape${t===1?``:`s`} hidden`;return e.only?`Showing only some${t?` · ${n}`:``} · show everything`:t?`${n} · show everything`:null}var Gg=`drag to move it · type how far in: 1/2 Enter · X: off`;function Kg(e,t,n){if(!e.face)return null;let r=e.face.normal.clone().transformDirection(e.object.matrixWorld);r.dot(t)>0&&r.negate();let i=new Mt().setFromObject(e.object),a=[i.min.x,i.max.x].flatMap(e=>[i.min.y,i.max.y].flatMap(t=>[i.min.z,i.max.z].map(n=>r.dot(new K(e,t,n))))),o=r.dot(e.point),s=o-(Math.min(...a)+Math.max(...a))/2,c=e=>Math.round(e*1e4)/1e4+0;return{n:{x:c(r.x),y:c(r.y),z:c(r.z)},d:c(o-Math.max(n,Math.round(s/n)*n)),face:c(o)}}function qg(e){let t=null,n=``,r={x:60,y:60},i=t=>{let i=e.get();if(!i)return e.show(null);let a=i.face-i.d;e.show({mouse:r,text:`Cut ${e.format(Math.abs(a))} ${a>=0?`in`:`out`} from the face`,sub:t??(n?`${n}▏ Enter`:Gg)})},a=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a};return{down:n=>{t=null;let r=e.get();if(n.button!==0||!r)return;let i=new K(r.n.x,r.n.y,r.n.z),o=e.ray(n).ray,s=o.intersectPlane(new Qe(i,-r.d),new K)??i.clone().multiplyScalar(r.d),c=a(o,s,i);c!==null&&(t={x:n.clientX,y:n.clientY,d:r.d,anchor:s,from:c,moved:!1})},move:o=>{r=e.mouse(o);let s=e.get();if(!s)return e.show({mouse:r,text:`Click a face to cut there`});if(t&&(t.moved||yd(o,t))){t.moved=!0;let r=a(e.ray(o).ray,t.anchor,new K(s.n.x,s.n.y,s.n.z));if(r===null)return;n=``,e.set({...s,d:t.d+Math.round((r-t.from)/e.step)*e.step})}i()},up:(r,a)=>{let o=t?.moved;if(t=null,r.button!==0||o||!a||yd(r,a))return;let s=e.ray(r),c=_p(s,e.content).find(e=>e.object.visible&&e.face&&!e.object.userData.floor&&!e.object.userData.noCut),l=c?Kg(c,s.ray.direction,e.step):null;l&&(n=``,e.set(l),i())},key:t=>{let r=e.get(),a=t.target;if(!r||t.ctrlKey||t.metaKey||t.altKey||a&&(a.tagName===`INPUT`||a.tagName===`TEXTAREA`||a.isContentEditable))return!1;let o=()=>(t.preventDefault(),t.stopPropagation());if(kd(t)&&t.key.length===1||/^[0-9./]$/.test(t.key)||n&&/^[ "'\-a-z]$/i.test(t.key)&&t.key.toLowerCase()!==`x`)o(),n+=t.key;else if(n&&t.key===`Backspace`)o(),n=n.slice(0,-1);else if(n&&t.key===`Escape`)o(),n=``;else if(n&&t.key===`Enter`){o();let t=e.read(n);if(!t.ok)return i(t.error),!0;n=``,e.set({...r,d:r.face-t.mm})}else return!1;return i(),!0},reset:()=>{t=null,n=``}}}var Jg=16,Yg={ArrowRight:`x`,ArrowLeft:`y`,ArrowUp:`z`},Xg={x:`red`,y:`green`,z:`blue`},Zg={x:`wide`,y:`deep`,z:`tall`},Qg=e=>new K(e.x,e.z,e.y);function $g(e){let t=null,n=!1,r=``,i={x:60,y:60},a=null,o=null,s=[],c=()=>e.sketchNow.current&&(e.toolNow.current===`mirror`||e.toolNow.current===`scale`)?e.toolNow.current:null,l=()=>e.selected.current.map(t=>e.designs().find(e=>e.id===t)).filter(e=>!!e),u=()=>{for(let t of s)e.scene.remove(t);s=[]},d=t=>{if(u(),!t)return;let n=new Set(e.selected.current);for(let r of e.content.children.filter(e=>n.has(e.userData.designId))){let n=r.clone();n.traverse(e=>{e.raycast=()=>{},e instanceof G&&(e.material=new qt({color:1929144,transparent:!0,opacity:.4,depthWrite:!1,side:2}))}),n.updateMatrix(),n.matrixAutoUpdate=!1,n.matrix.premultiply(t),e.scene.add(n),s.push(n)}},f=e=>{let t=Qg(e.n);return new W().set(1-2*t.x*t.x,-2*t.x*t.y,-2*t.x*t.z,2*e.d*t.x,-2*t.y*t.x,1-2*t.y*t.y,-2*t.y*t.z,2*e.d*t.y,-2*t.z*t.x,-2*t.z*t.y,1-2*t.z*t.z,2*e.d*t.z,0,0,0,1)},p=(e,t,n)=>{let r=Qg(e.corners[Df(t)]),i=new W().makeRotationY(-e.first.at.angle*Math.PI/180),a=new W().makeScale(n.fx,n.fz,n.fy);return new W().makeTranslation(r.x,r.y,r.z).multiply(i).multiply(a).multiply(i.clone().invert()).multiply(new W().makeTranslation(-r.x,-r.y,-r.z))},m=n=>{if(t){let r=e.spot(n);return r?{n:{x:0,y:0,z:0,[t]:1},d:r[t]}:`Move onto a point`}let r=_p(e.ray(n),e.content).find(e=>e.object.visible&&e.face&&!e.object.userData.floor);if(!r?.face)return`Click a face to mirror across it, or press → ← ↑ and click a point`;let i=r.face.normal.clone().transformDirection(r.object.matrixWorld),a=e=>Math.round(e*1e4)/1e4+0,o={x:a(i.x),y:a(i.z),z:a(i.y)};if(Math.abs(o.z)>.001&&Math.abs(o.z)<.999)return`That face is slanted: pick an upright or level one`;let s=o.x*r.point.x+o.y*r.point.z+o.z*r.point.y;return{n:o,d:Math.round(s*1e4)/1e4}},h=()=>`${n?`Mirrored copy`:`Mirror`} ${t?`across the ${Xg[t]} plane`:`across this face`}`,g=()=>`click to do it · Ctrl: ${n?`no copy`:`copy`} · → ← ↑ red, green, blue${t?` · Enter: flip where it stands`:``}`,_=t=>{let r=l();if(!r.length)return;let i=n?Nr(e.designs(),r.length):null;e.run({name:`design.mirror`,inputs:{roomId:e.roomNow.current,designIds:r.map(e=>e.id),plane:t,...n?{copy:!0}:{}}}),i&&e.pick(i),k()},v=()=>{let t=c()===`scale`?Ef(l()):null;return e.hint(t?{marker:null,guides:[],grips:t.corners.map((t,n)=>({...e.toScreen(Qg(t)),on:a?.i===n}))}:null),t},y=(t,n)=>{let r=null,i=vd(Jg);return t.corners.forEach((t,a)=>{let o=e.toScreen(Qg(t)),s=Math.hypot(o.x-n.x,o.y-n.y);s<=i&&(i=s,r=a)}),r},b=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a},x=(n,r,i)=>{let a=Qg(r.corners[Df(i)]),o=Qg(r.corners[i]),s=(e,t)=>t>0?Math.max(Tu,Math.round(e*t/Tu)*Tu)/t:1;if(!t){let t=o.clone().sub(a),i=t.length(),c=i>0?b(e.ray(n).ray,a,t.clone().divideScalar(i)):null;if(c===null)return null;let l=Tf.reduce((e,t)=>r.size[t]>r.size[e]?t:e,`x`),u=Math.min(100,s(c/i,r.size[l]));return{fx:u,fy:u,fz:u}}let c=Qg(r.corners[i^(t===`x`?1:t===`y`?2:4)]),l=o.clone().sub(c),u=l.length(),d=u>0?b(e.ray(n).ray,o,l.clone().divideScalar(u)):null;if(d===null)return null;let f=Math.min(100,s((u+d)/u,r.size[t]));return{fx:t===`x`?f:1,fy:t===`y`?f:1,fz:t===`z`?f:1}},S=(n,a,o,s)=>{d(p(n,a,o)),e.show({mouse:i,text:r?`${r}▏ Enter`:jf(o,n.size,e.format),sub:s??(r?jf(o,n.size,e.format):`${t?`${Zg[t]} only`:`even`} · → wide ← deep ↑ tall · or type 1.5 or 30\"`)})},C=(t,n,r)=>{(Math.abs(r.fx-1)>1e-9||Math.abs(r.fy-1)>1e-9||Math.abs(r.fz-1)>1e-9)&&e.run({name:`design.scale`,inputs:{roomId:e.roomNow.current,designIds:l().map(e=>e.id),fx:r.fx,fy:r.fy,fz:r.fz,anchor:t.corners[Df(n)]}}),k()},w=()=>a?.i??7,T=t=>{if(t.button!==0||c()!==`scale`||a)return!1;let n=Ef(l()),r=n?y(n,e.mouse(t)):null;return r!==null&&(a={i:r,clicked:!1,factors:{fx:1,fy:1,fz:1}}),r!==null},E=t=>{if(i=e.mouse(t),!l().length)return e.show({mouse:i,text:`Click a shape to pick it`});if(c()===`mirror`){let n=m(t);return o=typeof n==`string`?null:n,d(o&&f(o)),e.show(typeof n==`string`?{mouse:i,text:n}:{mouse:i,text:h(),sub:g()})}let n=v();if(!n)return;if(!a)return e.show(r?{mouse:i,text:`${r}▏ Enter`}:y(n,i)===null?null:{mouse:i,text:`Drag this corner`});if(r)return;let s=x(t,n,a.i);s&&(a.factors=s,S(n,a.i,s))},D=(t,n)=>{if(t.button!==0)return;let r=yd(t,n);if(c()===`scale`&&a){!r&&a.clicked&&t.pointerType===`touch`&&E(t);let e=Ef(l());if(e&&(r||a.clicked))return C(e,a.i,a.factors);a.clicked=!0,v()}else if(!r){if(!l().length){let n=_p(e.ray(t),e.content).find(e=>e.object.visible&&e.object.userData.designId);n&&e.pick([n.object.userData.designId])}else if(c()===`mirror`){let n=m(t);if(typeof n==`string`)return e.show({mouse:i,text:n});_(n)}}},O=o=>{let s=c(),u=o.target;if(!s||!l().length||o.metaKey||o.altKey||u&&(u.tagName===`INPUT`||u.tagName===`TEXTAREA`||u.isContentEditable))return!1;let f=()=>(o.preventDefault(),o.stopPropagation(),!0);if(o.key===`Control`)return s===`mirror`&&(n=!n,e.show({mouse:i,text:h(),sub:g()}),f());if(o.ctrlKey)return!1;if(Yg[o.key])return t=t===Yg[o.key]?null:Yg[o.key],s===`mirror`?(d(null),e.show({mouse:i,text:t?h():`Click a face to mirror across it`,sub:g()})):e.show({mouse:i,text:t?`${Zg[t]} only`:`even`,sub:`drag a corner, or type 1.5 or 30" and Enter`}),f();if(o.key===`Escape`&&(t||r||a))return k(),v(),f();if(s===`mirror`){if(o.key!==`Enter`||!t)return!1;let e=Of(l(),t);return e&&_(e),f()}if(kd(o)&&/^[a-z0-9_.(]$/i.test(o.key)||/^[0-9.]$/.test(o.key)||r&&o.key.length===1&&/[a-z0-9 .,/"'%+\-*()_]/i.test(o.key)||!r&&o.key===`,`)r+=o.key;else if(r&&o.key===`Backspace`)r=r.slice(0,-1);else if(r&&o.key===`Enter`){let n=Ef(l());if(!n)return f();let a=kf(r,n.size,t,e.read);return a.ok?(r=``,C(n,w(),a),f()):(e.show({mouse:i,text:`${r}▏`,sub:a.error}),f())}else return!1;let p=Ef(l());if(p){let n=r?kf(r,p.size,t,e.read):null;n?.ok?S(p,w(),n):(d(null),e.show(r?{mouse:i,text:`${r}▏ Enter`,sub:`a factor (1.5) or a size (30")`}:null))}return f()},k=()=>{t=null,n=!1,r=``,a=null,o=null,u(),e.show(null),e.hint(null)};return{active:()=>!!c(),down:T,move:E,up:D,key:O,reset:k,grips:()=>void(c()===`scale`&&v())}}function e_(e=typeof window>`u`?void 0:window){return e?.matchMedia?!e.matchMedia(`(pointer: coarse)`).matches&&(e.innerWidth??0)>700:!1}function t_(e){let t=new Ie(16777215,9075814,1.2),n=new _t(16774890,1.15);n.position.set(3e3,6e3,5e3);let r=new _t(15265791,.45);return r.position.set(-4e3,2500,-3e3),e&&(n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=6,n.shadow.bias=-4e-4,n.shadow.normalBias=2),{sky:t,sun:n,fill:r}}function n_(e,t){if(!e.castShadow||t.isEmpty())return;let n=t.getCenter(new K),r=t.getSize(new K),i=Math.max(r.x,r.y,r.z)*.75+600;e.target.position.copy(n),e.position.copy(n).add(new K(.38,.75,.55).normalize().multiplyScalar(i*3));let a=e.shadow.camera;a.left=-i,a.right=i,a.top=i,a.bottom=-i,a.near=10,a.far=i*6,a.updateProjectionMatrix(),e.target.updateMatrixWorld()}function r_(e){e.traverse(e=>{if(!(e instanceof G))return;let t=Array.isArray(e.material)?e.material[0]:e.material,n=t instanceof qt&&!t.transparent;e.castShadow=n&&!e.userData.floor,e.receiveShadow=n||!!e.userData.floor})}function i_(e){return e===`dark`?14015456:2832962}function a_(e,t){return e===`dark`?{floor:t?2896440:null,gridMajor:5660778,gridMinor:3949644}:{floor:t?15328732:null,gridMajor:13222582,gridMinor:14538700}}var o_=null;function s_(){if(o_)return o_;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createRadialGradient(128,128,40,128,128,128);return n.addColorStop(0,`#ffffff`),n.addColorStop(.6,`#ffffff`),n.addColorStop(1,`#000000`),t.fillStyle=n,t.fillRect(0,0,256,256),o_=new lt(e),o_}var c_={light:16250353,dark:1777444},l_={wallThickness:114.3,counterThickness:38.1,counterOverhang:25.4,openSpace:3657.6};function u_(e,t,n){let r=Math.hypot(n.x,n.z)||1;for(let i of e){let e=(t.x-i.start.x)*i.inward.x+(t.z-i.start.y)*i.inward.y>0,a=(n.x*i.inward.x+n.z*i.inward.y)/r<d_;i.obj.visible=e&&a}}var d_=.25,f_={"cabinet-box":15258541,"face-frame":13212771,door:15921386,"drawer-front":15921386,"drawer-box":14864294,filler:13212771,trim:14203273,"toe-kick":5982777,hood:15921386,appliance:12172995,wall:16052716,counter:9080724,floor:13352873,"shape-soffit":15131096,"shape-beam":11109466,"shape-pipe":12088115,"shape-other":10470368,design:14469284},p_=new Set([`cabinet-box`,`face-frame`,`toe-kick`,`filler`,`drawer-box`]),m_=null;function h_(){if(m_)return m_;let e=document.createElement(`canvas`);e.width=128,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#ffffff`,t.fillRect(0,0,128,256),t.strokeStyle=`rgba(122, 90, 50, 0.35)`,t.lineWidth=1.2;for(let e=6;e<128;e+=11){t.beginPath();for(let n=0;n<=256;n+=8)t.lineTo(e+Math.sin(n/23+e)*2.5,n);t.stroke()}return m_=new lt(e),m_.wrapS=m_.wrapT=Lt,m_}var g_=304.8,__=609.6;function v_(e,t,n,r,i){let a=e.getAttribute(`uv`),o=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++){let[t,n]=o[e],r=t>n,s=i!==void 0&&e===4;for(let o=0;o<4;o++){let c=e*4+o,l=a.getX(c)*t,u=a.getY(c)*n;s?a.setXY(c,(i.u+(i.flip?-l:l))/g_,(i.v+u)/__):r?a.setXY(c,u/g_,l/__):a.setXY(c,l/g_,u/__)}}return a.needsUpdate=!0,e}var y_=`cabinetcad:redraw`,b_=new Map;function x_(e){let t=b_.get(e.name);if(t)return t;let n=new zt().load(`./wood/${e.file}`,()=>window.dispatchEvent(new Event(y_)));return n.colorSpace=Dt,n.wrapS=n.wrapT=Lt,n.anisotropy=8,n.repeat.set(g_/e.size,__/e.size),n.center.set(.5,.5),e.grain===`across`&&(n.rotation=Math.PI/2),b_.set(e.name,n),n}function S_(e){let t=[];for(let[n,r,i,a]of Jt(e.map(e=>({x:e.s,y:e.t,z:e.z}))))for(let o of[n,r,i,n,i,a])t.push(e[o].s,e[o].z,e[o].t);let n=new Ot;return n.setAttribute(`position`,new Bt(t,3)),n.computeVertexNormals(),n}function C_(e,t,n,r){let i=e.s1-e.s0,a=e.z1-e.z0,o=e.t1-e.t0;if(e.corners){let r=new G(S_(e.corners),t),i=new Ut;return i.position.set(e.start.x,0,e.start.y),i.rotation.y=Math.atan2(-e.dir.y,e.dir.x),i.add(r),n&&i.add(new Fe(new ht(r.geometry,20),n)),i}let s=new G(v_(new yt(i,a,o),i,a,o,r),t),c=new Ut;if(c.position.set(e.start.x,0,e.start.y),c.rotation.y=Math.atan2(-e.dir.y,e.dir.x),s.position.set(e.s0+i/2,e.z0+a/2,e.t0+o/2),c.add(s),n){let e=new Fe(new ht(s.geometry),n);e.position.copy(s.position),c.add(e)}return c}var w_=10,T_={frames:0,moves:0};function E_(t){let n=(0,X.useRef)(null),[r,i]=(0,X.useState)(0),[c,f]=(0,X.useState)(a);(0,X.useEffect)(()=>{let e=()=>f(a());return window.addEventListener(_,e),()=>window.removeEventListener(_,e)},[]);let[p,m]=(0,X.useState)(null),h=(0,X.useRef)(m);h.current=m;let g=(0,X.useRef)(null);g.current=p?.designId??null;let[v,S]=(0,X.useState)(null),C=(0,X.useRef)(null),w=(0,X.useRef)(()=>{});C.current=v;let[T,E]=(0,X.useState)(null);(0,X.useEffect)(()=>{p&&S(null)},[p]);let[D,O]=(0,X.useState)([]),[M,te]=(0,X.useState)(null),P=t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[],F=d(P,p?.designId??null,D,M),ae=(0,X.useRef)([]);ae.current=F;let ce=(0,X.useRef)(null);ce.current=M;let ue=(0,X.useRef)(O),de=(0,X.useRef)(te);(0,X.useEffect)(()=>{M&&(!p||P.find(e=>e.id===p.designId)?.group!==M)&&te(null)},[p?.designId,p===null]);let[I,pe]=(0,X.useState)(Rg),me=(0,X.useRef)(I);me.current=I;let[ge,ve]=(0,X.useState)(()=>new Set),ye=e=>ve(t=>{let n=e.every(e=>t.has(e)),r=new Set(t);for(let t of e)n?r.delete(t):r.add(t);return r});(0,X.useEffect)(()=>pe(e=>Vg(e,P)),[P.map(e=>e.id).join()]),(0,X.useEffect)(()=>pe(Rg),[t.roomId,t.sketch]);let[z,be]=(0,X.useState)(null),Se=(0,X.useRef)(null),Te=(0,X.useRef)(null);Te.current=z;let B=e=>{e&&(Se.current=null),Te.current=e,be(e)},V=(0,X.useRef)(se(L(),j())),[Me,Ne]=(0,X.useState)(!1),Pe=(0,X.useRef)(!1);Pe.current=Me;let H=(0,X.useRef)(()=>{});(0,X.useEffect)(()=>{t.toolAsk&&t.sketch&&(H.current(t.toolAsk),t.onToolAsked?.())},[t.toolAsk,t.sketch]);let[Ie,U]=(0,X.useState)(()=>se(L(),j())),[Re,Be]=(0,X.useState)(!0),[Ve,Ue]=(0,X.useState)(0),[Ke,Je]=(0,X.useState)(!1),Ye=(e,n)=>{let r=(t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[]).filter(e=>n.includes(e.id));if(!r.length)return;let i=Er(t.job,r,e),a=cn.current;a&&Lg(a.content,null),Mh(i,(a?mh(a,n):void 0)??ph(i.designs)),a&&Lg(a.content,Gt.current),Je(!0)},[Ze]=(0,X.useState)(()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: coarse)`).matches),$e=s(b);(0,X.useEffect)(()=>{if(!($e&&t.sketch))return;let e=n.current?.parentElement;if(!e)return;let r=()=>e.style.setProperty(`--sketch-top`,`${Math.max(0,Math.round(e.getBoundingClientRect().top+window.scrollY))}px`);r(),window.addEventListener(`resize`,r);let i=typeof ResizeObserver>`u`?null:new ResizeObserver(r);return i?.observe(document.body),()=>{window.removeEventListener(`resize`,r),i?.disconnect(),e.style.removeProperty(`--sketch-top`)}},[$e,t.sketch]);let tt=(0,X.useRef)(!1),nt=(0,X.useRef)(null),[rt,at]=(0,X.useState)(null),[ct,lt]=(0,X.useState)(null);(0,X.useEffect)(()=>{lt(e=>e&&e!==p?.designId?null:e)},[p?.designId]),xu(n,!!t.sketch);let ut=(0,X.useRef)(at);ut.current=at,(0,X.useEffect)(()=>{if(!rt)return;let e=()=>at(null);return window.addEventListener(`pointerdown`,e),()=>window.removeEventListener(`pointerdown`,e)},[rt]);let q=(0,X.useRef)(!1);q.current=!!t.sketch;let ft=(0,X.useRef)(null),[pt]=(0,X.useState)(()=>id(null)),mt=(0,X.useRef)(()=>{}),_t=pt.set,vt=(0,X.useRef)(()=>{}),yt=(0,X.useRef)(t.job);yt.current=t.job;let bt=(0,X.useRef)(t.run);bt.current=t.run;let J=(0,X.useRef)(t.roomId);J.current=t.roomId;let St=(0,X.useRef)(()=>{}),wt=(0,X.useRef)(()=>{}),Tt=(0,X.useRef)([]),Dt=(0,X.useMemo)(()=>Or(t.materials),[t.materials]);Tt.current=Dt;let kt=(0,X.useRef)(()=>{}),At=(0,X.useRef)(()=>{}),jt=(0,X.useRef)(id(null)).current,Y=jt.set,Pt=(0,X.useRef)(`in`);Pt.current=t.inputUnit??`in`;let[Ft,Lt]=(0,X.useState)(!1),[Rt,zt]=(0,X.useState)(!1);(0,X.useEffect)(()=>{let e=!0;return cr().then(()=>e&&Lt(!0),()=>e&&zt(!0)),()=>{e=!1}},[]);let[Bt,Vt]=(0,X.useState)(0),[Ht]=(0,X.useState)(()=>Sg()),Gt=(0,X.useRef)(null),Kt=(0,X.useRef)(wm()),Jt=(0,X.useRef)(new Map),Yt=(0,X.useRef)([]),Xt=(0,X.useRef)(Tm()).current,[Qt,$t]=(0,X.useState)(!1),en=(0,X.useRef)(e=>{Gt.current=e,$t(!!e),cn.current&&Lg(cn.current.content,e)}),tn=(0,X.useRef)(()=>{}),[rn,sn]=(0,X.useState)(null),cn=(0,X.useRef)(null),ln=(0,X.useRef)(t.onSelectCabinet);ln.current=t.onSelectCabinet;let dn=(0,X.useRef)(t.onOpenCabinet);dn.current=t.onOpenCabinet;let fn=(0,X.useRef)(null),pn=(0,X.useRef)(!!t.hidden);(0,X.useEffect)(()=>{let e=n.current,t=new Et({antialias:!0,powerPreference:`high-performance`}),r=e_();r&&(t.shadowMap.enabled=!0,t.shadowMap.type=2,t.shadowMap.autoUpdate=!1);let i=()=>{t.setClearColor(getComputedStyle(document.documentElement).getPropertyValue(`--view-back`).trim()||c_[a()]),cn.current?.invalidate()};i(),window.addEventListener(_,i),t.localClippingEnabled=!0,e.appendChild(t.domElement);let o=new Nt,{sky:s,sun:c,fill:u}=t_(r);o.add(s,c,c.target,u);let d=new ze(45,1,50,1e5),f=new It(d,t.domElement);f.enableDamping=!0,f.mouseButtons={LEFT:We.ROTATE,MIDDLE:We.PAN,RIGHT:We.PAN},f.zoomToCursor=!0,f.zoomSpeed=Zp,f.touches={ONE:Ct.ROTATE,TWO:Ct.DOLLY_PAN};let p=new Ut;o.add(p);let m=Cm(()=>performance.now()),v=!1,b=k(),T=0,D=!1,O=!1,j=!1,M=0,te=oe(),P=()=>{let e=fe({quality:b,rich:r,device:window.devicePixelRatio,moving:j,step:T,sharpMoving:D});t.getPixelRatio()!==e&&t.setPixelRatio(e);let n=Ce({quality:b,rich:r,step:T});t.shadowMap.enabled!==n&&(t.shadowMap.enabled=n,o.traverse(e=>{if(e instanceof G)for(let t of[e.material].flat())t.needsUpdate=!0}),m.changed()),U.invalidate()},F=()=>{window.clearTimeout(M),j||(j=!0,P())},se=()=>{window.clearTimeout(M),M=window.setTimeout(()=>{j=!1;let e=T;b===`auto`&&({step:T,sharp:D,gaveUp:O}=he({step:T,sharp:D,gaveUp:O},te.verdict())),T>e&&(ke.said||(ke.said=!0,$d.set(ne),window.setTimeout(()=>$d.get()===`Drawing simplified to keep up · View › Drawing quality`&&$d.set(null),8e3))),P()},220)},le=()=>{b=k(),T=0,D=!1,O=!1,P()};window.addEventListener(xe,le);let I=ee(),pe=0,ge=document.createElement(`div`);ge.className=`speed-meter`,ge.setAttribute(`aria-hidden`,`true`),ge.hidden=!I,e.appendChild(ge);let L=-1/0,ve={calls:0,triangles:0,lines:0,width:0,height:0,shaders:0,built:0,resized:!1,moving:[]},ye=[],R=new gt,z=``,be=()=>`${T?`${b} (stepped down ${T})`:b}${D?` · sharp while moving`:``}`,Ae=()=>({frameMs:[...te.frames()],moveMs:pe,pieces:Je,pixelRatio:t.getPixelRatio(),quality:be(),draw:{...ve,moving:[...ye]}}),je=0,Me=()=>{window.clearTimeout(je),je=0;let e=Ae();window.__sketchStats=e,ge.replaceChildren(...Am(e,Em,ve.width?e.draw:null).map(e=>{let t=document.createElement(`div`);return t.textContent=e,t})),L=performance.now()},Ne=!1,Fe=()=>{I=ee(),ge.hidden=!I,I&&(Me(),Ne=!0),U.invalidate()},Ie=e=>{ie(e)&&(e.preventDefault(),De())};window.addEventListener(re,Fe),window.addEventListener(`keydown`,Ie);let U=xm(()=>{te.drawn(j);let e=f.update();cn.current&&u_(cn.current.faces,{x:d.position.x,z:d.position.z},{x:f.target.x-d.position.x,z:f.target.z-d.position.z}),t.shadowMap.enabled&&m.take()&&(t.shadowMap.needsUpdate=!0);let n=t.info.programs?.length??0;t.getDrawingBufferSize(R);let r=`${R.x}×${R.y}`,i=performance.now();t.render(o,d),Em.draw=performance.now()-i,T_.frames++;let a=t.info;if(Object.assign(ve,{calls:a.render.calls,triangles:a.render.triangles,lines:a.render.lines,width:R.x,height:R.y,shaders:a.programs?.length??0,built:Math.max(0,(a.programs?.length??0)-n),resized:z!==``&&r!==z}),z=r,j&&(ye.push(Em.draw),ye.length>120&&ye.shift()),I){let e=performance.now()-L;Ne||e>250?(Me(),Ne=!1):je||=window.setTimeout(Me,250-e)}return e},e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e)),Le=Xd(),W=new He({color:1929144,transparent:!0,opacity:.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Re=new G(new Ot,W);Re.visible=!1,Re.raycast=()=>{},Re.userData.noCut=!0,o.add(Re);let Be=jm(t,o,d),Ve=null,Ue=null,Ge=(e,t)=>{if(e!==Ve){if(Ue&&o.remove(Ue),Ue=null,Ve=e,e){Ue=new Ut,Ue.userData.noCut=!0;for(let t of p.children)t.userData.designId===e&&(t.updateMatrixWorld(!0),t.traverse(e=>{if(!(e instanceof G)||!e.visible)return;let t=new G(e.geometry,W);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld),t.raycast=()=>{},Ue.add(t)}));o.add(Ue)}U.invalidate()}let n=e?Bt().find(t=>t.id===e):null,r=t??Le.place(),i=Zd.get();if(!n)return void(i&&Zd.set(null));i&&i.name===n.name&&i.index===r.index&&i.count===r.count||Zd.set({name:n.name,index:r.index,count:r.count})},Ke=[],Je=0,Ye=e=>Yd(_p(ct(e),p).filter(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.object.userData.designId&&e.face)),$e=new G(new et(2400,2400),new He({color:1929144,transparent:!0,opacity:.08,side:2,depthWrite:!1}));$e.visible=!1,$e.raycast=()=>{},$e.userData.noCut=!0,o.add($e);let rt=e=>{e?($e.visible=!0,$e.rotation.set(0,e.axis===`x`?Math.PI/2:0,0),e.axis===`y`?$e.position.set(e.across,1200,e.at):$e.position.set(e.at,1200,e.across),U.invalidate()):$e.visible&&($e.visible=!1,U.invalidate())};mt.current=rt,cn.current={renderer:t,scene:o,camera:d,controls:f,content:p,framed:null,faces:[],sun:c,invalidate:U.invalidate,shadowsChanged:m.changed,clearHover:()=>Ge(null),pickables:()=>{Be.soon(),Ke=mp(p),Je=new Set(Ke.map(e=>e.mesh.userData.designId??e.mesh.userData.cabinetId).filter(Boolean)).size}},P(),f.addEventListener(`start`,()=>(v=!0,F())),f.addEventListener(`end`,()=>(v=!1,se())),f.addEventListener(`change`,U.invalidate),window.addEventListener(y_,U.invalidate);let it=()=>{let n=e.clientWidth||400,r=e.clientHeight||300;t.setSize(n,r,!1),t.domElement.style.width=`100%`,t.domElement.style.height=`100%`,d.aspect=n/r,d.updateProjectionMatrix(),U.invalidate()},at=new ResizeObserver(it);at.observe(e),it();let ot=kp({renderer:t,camera:d,content:p,jobNow:yt,roomNow:J,sketchNow:q,unitNow:Pt,setHint:_t}),{cabinetAt:st,rayAt:ct,pointOn:lt,toWorld:dt,toScreen:ft,featuresOf:ht,inRoom:xt,snapSpot:Dt,targetAt:jt,readLen:Ft,fmt:Lt}=ot,Rt=null,zt=null,Bt=()=>yt.current.rooms?.find(e=>e.id===J.current)?.designs??[],Vt=e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},Ht=(e,t,n)=>{let r=new Mt;for(let t of p.children)t.userData.designId===e&&r.expandByObject(t);return!r.isEmpty()&&[r.min.x,r.max.x].every(e=>[r.min.y,r.max.y].every(i=>[r.min.z,r.max.z].every(r=>{let a=ft(new K(e,i,r));return a.x>=Math.min(t.x,n.x)&&a.x<=Math.max(t.x,n.x)&&a.y>=Math.min(t.y,n.y)&&a.y<=Math.max(t.y,n.y)})))},qt=null,Xt=e=>{e.preventDefault();let t=qt&&Math.hypot(e.clientX-qt.x,e.clientY-qt.y)>4;if(qt=null,t||!bt.current)return;hd.on&&(Zt.take(),En(),zn()&&Rn());let n=_p(ct(e),p).find(e=>e.object.visible&&e.object.userData.designId);if(!n)return;let r=n.object.userData.designId;h.current({designId:r,face:n.face?lp(n):null}),ut.current({designId:r,x:e.clientX,y:e.clientY})},Zt=Ad(),Qt=t=>{let n=nt.current;if(!n)return;if(!t)return void(n.hidden=!0);let r=e.getBoundingClientRect();n.style.left=`${t.clientX-r.left}px`,n.style.top=`${t.clientY-r.top}px`,n.hidden=!1},$t=Wh(),nn=Gh(),rn=e=>{if(!bt.current)return!1;let t=_p(ct(e),p).find(e=>e.object.visible&&e.object.userData.designId);if(!t)return!1;En(),zn()&&Rn(),kt.current();let n=t.object.userData.designId;return h.current({designId:n,face:t.face?lp(t):null}),ut.current({designId:n,x:e.clientX,y:e.clientY}),!0},an=A(),on=e=>{if(gd(e),e.pointerType===`touch`&&$t.down(e.pointerId,e.clientX,e.clientY),e.pointerType===`touch`&&an.down(e.pointerId)===`pinch`)Zt.cancel(),Rt=null,En(),Te.current&&!Te.current.b&&B(null),Qt(null),zn()&&Rn(),Hn.active()&&(Hn.reset(),Hn.grips());else{if(e.pointerType===`touch`&&e.isPrimary&&(Zt.down(e,()=>(Qt(null),rn({clientX:e.clientX,clientY:e.clientY}))),Qt(e)),e.button===2&&(qt={x:e.clientX,y:e.clientY}),Rt={x:e.clientX,y:e.clientY},e.button===0&&e.pointerType!==`touch`&&q.current&&V.current===`select`){let t=jt(ct(e));t!==`blocked`&&t!==`curved`&&t.kind===`floor`&&(zt=Vt(e),f.enabled=!1)}e.button===0&&Nn()&&!zn()&&Pn(e),Vn()&&(Gt.current&&Zt.cancel(),Bn.down(e)),Hn.active()&&Hn.down(e)&&Zt.cancel(),Dn(e),xn(e)}},sn=()=>q.current&&V.current===`tape`,un=Fm({spot:Dt,mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},show:(e,t)=>{if(Y(t),!e)return void(t||_t(null));let n=ft(new K(e.a.x,e.a.z,e.a.y)),r=ft(new K(e.b.x,e.b.z,e.b.y));_t({marker:null,guides:[],carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:`#1d6fb8`}})},read:e=>Ft(e),format:e=>Lt(e),run:e=>bt.current?.(e),roomId:()=>J.current}),mn=ng({spot:Dt,ray:e=>{let t=ct(e).ray;return{origin:xt(t.origin),dir:xt(t.direction),look:xt(d.getWorldDirection(new K))}},mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},show:(e,t)=>{Y(t),E(e),t||_t(null)},format:e=>Lt(e),run:e=>bt.current?.(e),roomId:()=>J.current}),hn=()=>q.current&&V.current===`dim`,gn=mg({spot:e=>{let n=ct(e),r=jt(n);if(r===`curved`||r===`blocked`||r.kind!==`face`)return null;let i=lt(n,r),a=ht(r),o=i?dt(r,i):null;if(!i||!o||!a)return null;let s=t.domElement.getBoundingClientRect(),c=2*d.position.distanceTo(o)*Math.tan(d.fov/2*Math.PI/180)/Math.max(1,s.height);return{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,loop:cg(a.segments),mouseAt:i,near:vd(14)*c}},mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},designs:()=>yt.current.rooms?.find(e=>e.id===J.current)?.designs??[],show:(e,t)=>{if(Y(t),!e)return void _t(null);let n=yt.current.rooms?.find(e=>e.id===J.current)?.designs?.find(t=>t.id===e.designId),r=dr(e.pts,e.closed).map(t=>{let r=lr(e.axis,e.at,t),i=n?br(n,r):r;return ft(new K(i.x,i.z,i.y))});_t({marker:null,guides:[],path:{pts:r,rubber:null,closed:e.closed}})},read:e=>Ft(e),run:e=>bt.current?.(e),roomId:()=>J.current,giveBack:(e,t)=>{H.current(e.shape===`circle`?`circle`:e.shape===`line`?`line`:`rect`),B({...e,typing:t})}});w.current=e=>gn.start(e);let _n=()=>q.current&&V.current===`follow`,vn=()=>q.current&&V.current===`board`,yn=zd({spot:e=>{let t=Dt(e);if(!t)return null;let n=_p(ct(e),p).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);if(!n||n.object.userData.floor)return{at:t.at,face:`floor`};if(!n.object.userData.designId||!t.plane)return{at:t.at,face:null};let r=n.face.normal.clone().transformDirection(n.object.matrixWorld),i={x:r.x,y:r.z,z:r.y},a=[`x`,`y`,`z`].find(e=>Math.abs(Math.abs(i[e])-1)<1e-4);return{at:t.at,face:a?{normal:a,side:i[a]>0?1:-1}:null}},onFlat:(e,t,n)=>{let r=n===`x`?new K(1,0,0):n===`y`?new K(0,0,1):new K(0,1,0),i=new Qe().setFromNormalAndCoplanarPoint(r,new K(t.x,t.z,t.y)),a=ct(e).ray.intersectPlane(i,new K);return a?xt(a):null},mouse:Vt,show:(e,t)=>{if(Y(t),!e)return;let n=e.map(e=>ft(new K(e.x,e.z,e.y)));_t({...pt.get()??{marker:null,guides:[]},path:{pts:n,rubber:null,closed:!0}})},read:e=>Ft(e),format:e=>Lt(e),run:e=>bt.current?.(e),roomId:()=>J.current,stock:()=>Md(Tt.current,jd.get()),plane:()=>sd.get()});wt.current=()=>(un.reset(),mn.reset(),gn.reset(),yn.reset(),On.reset());let{drawing:bn,drawDown:xn,drawMove:Sn,drawUp:Cn,drawKey:wn,lineHint:Tn,cancelPress:En,selectDown:Dn}=gm(ot,{renderer:t,camera:d,content:p,toolNow:V,sketchNow:q,draftNow:Te,finishNow:vt,pickTool:H,pickRef:h,putDraft:B,setHint:_t,setCarryInfo:Y,coarse:Ze,holdView:e=>void(f.enabled=!e),showPlane:rt}),On=qd(ot,{renderer:t,sketchNow:q,toolNow:V,runNow:bt,roomNow:J,pickRef:h,setHint:_t,setCarryInfo:Y}),{edging:kn,edgeMove:An,edgeClick:jn,edgeKey:Mn}=Rp(ot,{renderer:t,camera:d,sketchNow:q,toolNow:V,runNow:bt,roomNow:J,pickRef:h,setHint:_t,setCarryInfo:Y}),{moving:Nn,startCarry:Pn,carryMove:Fn,carryKey:In,release:Ln,endCarry:Rn,current:zn}=Xp(ot,{chosenUnder:()=>Ve,renderer:t,scene:o,content:p,jobNow:yt,roomNow:J,sketchNow:q,toolNow:V,runNow:bt,selectedNow:ae,insideNow:ce,setPickMany:ue,pickRef:h,dropCarry:St,designsNow:Bt,setHint:_t,setCarryInfo:Y}),Bn=qg({ray:e=>ct(e),mouse:Vt,content:p,get:()=>Gt.current,set:e=>en.current(e),show:e=>Y(e),read:e=>Ft(e),format:e=>Lt(e),step:Tu}),Vn=()=>q.current&&V.current===`section`;tn.current=Bn.reset;let Hn=$g({ray:e=>ct(e),mouse:Vt,toScreen:ft,spot:e=>Dt(e)?.at??null,scene:o,content:p,toolNow:V,sketchNow:q,roomNow:J,designs:Bt,selected:ae,pick:e=>{ae.current=e,ue.current(e.length>1?e:[]),h.current(e.length?{designId:e[0],face:null}:null)},run:e=>bt.current?.(e),read:e=>Ft(e),format:e=>Lt(e),hint:_t,show:e=>Y(e)});kt.current=Hn.reset,At.current=Hn.grips;let Un=e=>{gd(e),e.pointerType===`touch`&&an.pinching()||Zt.move(e),e.pointerType===`touch`&&($t.move(e.pointerId,e.clientX,e.clientY),Zt.pending()||Qt(null)),(e.buttons||bn()||Nn()||Vn()||Hn.active()||kn()||sn()||hn()||_n()||zt)&&U.invalidate(),e.buttons&&Nn()&&F(),e.buttons&&!v&&m.dragged(),rr.push(e)},Wn=e=>{T_.moves++;let t=performance.now();Em.hover=0;try{Gn(e)}finally{pe=Math.round((performance.now()-t)*1e3)/1e3,Em.snap=Math.max(0,pe-Em.hover)}},Gn=e=>{if(!(e.pointerType===`touch`&&an.pinching())&&(!v||!e.buttons||bn()||Nn())){if(q.current&&e.pointerType===`mouse`&&!e.buttons&&!Te.current&&!zn()&&Jd.has(V.current)){let t=performance.now(),n=Ye(e);Le.over(e.clientX,e.clientY,n.map(e=>e.id)),Ge(Le.chosen()),Em.hover=performance.now()-t}else Ve&&(e.buttons===0||!Jd.has(V.current))&&Ge(null);if(zt){let t=Vt(e);_t({marker:null,guides:[],path:{pts:[zt,{x:t.x,y:zt.y},t,{x:zt.x,y:t.y}],rubber:null,closed:!0}})}else{if(Vn())return Bn.move(e);if(Hn.active())return Hn.move(e);if(sn())return un.move(e);if(vn())return yn.move(e);if(On.angling())return On.move(e);if(hn())return mn.move(e);if(_n())return gn.move(e);if(kn()&&An(e),Jn(Vt(e)),Nn())return Fn(e);bn()&&Sn(e)}}},Kn=e=>{e.pointerType===`mouse`&&Ge(null),e.pointerType!==`touch`&&_t(null)},{freeKey:qn,mouseAt:Jn,mouse:Yn}=hm({camera:d,controls:f,content:p,sketchNow:q,toolNow:V,draftNow:Te,runNow:bt,unitNow:Pt,pickTool:H,carried:zn,setCarryInfo:Y}),Xn=``,Zn=e=>Y(Xn||e?{mouse:Yn(),text:`${Xn}▏ Enter`,sub:e??`the box you just made: 24,24,24`}:null),Qn=e=>{let t=Se.current;if(!t||!q.current||Te.current||zn()||e.ctrlKey||e.metaKey||e.altKey)return!1;let n=e.target;if(n&&(n.tagName===`INPUT`||n.tagName===`TEXTAREA`||n.isContentEditable))return!1;let r=ot.designNow(t.designId)?.steps[0];if(g.current!==t.designId||r?.kind!==`block`||!vm(t,r))return Se.current=null,Xn&&(Xn=``,Zn()),!1;let i=()=>(e.preventDefault(),e.stopPropagation(),!0);if(Xn&&e.key===`Escape`)return Xn=``,Zn(),i();if(Xn&&e.key===`Backspace`)return Xn=Xn.slice(0,-1),Zn(),i();if(Xn&&e.key===`Enter`){let e=ot.partsSoFar(Xn);if(!e.length||e.some(e=>e===null))return Zn(`That isn't a size: 24,24,24`),i();let n=ym(t,e);return typeof n==`string`?(Zn(n),i()):(bt.current?.({name:`design.setStep`,inputs:{roomId:J.current,designId:t.designId,step:0,...n}}),Se.current={...t,width:n.width,depth:n.depth,height:n.height},Xn=``,Zn(),i())}return bm(e.key,Xn)?(Xn+=e.key,Zn(),i()):!1},$n=!1;t.domElement.addEventListener(`pointerenter`,()=>$n=!0),t.domElement.addEventListener(`pointerleave`,()=>$n=!1);let er=e=>{if(q.current&&!pn.current&&(e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()===`a`){let t=e.target;if((!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&t.tagName!==`SELECT`&&!t.isContentEditable)&&!Te.current&&!document.querySelector(`.modal-back, .command-back`)){e.preventDefault(),e.stopPropagation();let t=y(Bt(),ce.current,me.current.ids);ue.current(t),h.current(t.length?{designId:t[0],face:null}:null);return}}if(e.key===`Tab`&&$n&&q.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&Jd.has(V.current)&&!Te.current&&Le.place().count>1){e.preventDefault(),e.stopPropagation();let t=Le.chosen();Le.next(),Ge(Le.chosen()),V.current===`select`&&t&&g.current===t&&h.current({designId:Le.chosen(),face:null});return}if(e.key===`Tab`&&$n&&q.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&ud.has(V.current)&&!Te.current&&!yn.active()){e.preventDefault(),e.stopPropagation(),sd.set(ld(sd.get())),sd.get()===`flat`&&mt.current(null);return}if(sn()&&un.key(e)||vn()&&yn.key(e)||On.key(e)||Vn()&&Bn.key(e)||Hn.key(e)||hn()&&mn.key(e)||_n()&&gn.key(e))return;if(q.current&&C.current&&(e.key===`Delete`||e.key===`Backspace`&&D_)){e.preventDefault(),e.stopPropagation(),bt.current?.({name:`dim.remove`,inputs:{roomId:J.current,dimId:C.current}}),S(null);return}if(Mn(e)||In(e)||Qn(e)||qn(e))return;let t=Te.current;if(q.current&&!t&&(e.key===`Delete`||e.key===`Backspace`&&D_)&&g.current){let t=e.target;if(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable){e.preventDefault(),e.stopPropagation();let t=ae.current;bt.current?.(t.length>1?{name:`design.removeMany`,inputs:{roomId:J.current,designIds:t}}:{name:`design.remove`,inputs:{roomId:J.current,designId:g.current}}),h.current(null);return}}if(e.key===`Escape`&&t)return B(null);if(e.key===`Escape`&&!t&&q.current&&V.current===`select`&&g.current)return ue.current([]),ce.current?de.current(null):h.current(null);wn(e)},tr=e=>{gd(e);let n=e.pointerType===`touch`&&Zt.up();if(Qt(null),e.pointerType===`touch`){let t=$t.up(e.pointerId);t&&tt.current&&window.dispatchEvent(new KeyboardEvent(`keydown`,{key:t===`undo`?`z`:`y`,ctrlKey:!0}))}if(e.pointerType===`touch`&&an.up(e.pointerId)){Vn()&&Bn.up(e,null);return}if(n)return;let r=!!Rt&&!yd(e,Rt);if(zt){let t=zt,n=Vt(e);if(zt=null,f.enabled=!0,_t(null),Math.hypot(n.x-t.x,n.y-t.y)>4){let r=x(Bt(),e=>Ht(e,t,n)),i=e.shiftKey?[...new Set([...ae.current,...r])]:r;ue.current(i),h.current(i.length?{designId:i[0],face:null}:null);return}}if(Vn())return Bn.up(e,Rt);if(Hn.active())return Hn.up(e,Rt);if(_n()){e.button===0&&r&&gn.click(e);return}if(hn()){e.button===0&&r&&mn.click(e);return}if(sn()){e.button===0&&r&&un.click(e);return}if(vn()){e.button===0&&r&&yn.click(e);return}if(On.angling()){e.button===0&&r&&On.click(e);return}if(kn()){e.button===0&&r&&jn(e);return}if(Nn())return Ln(e,Rt);if(bn()&&Cn(e,Rt)||!r)return;if(e.pointerType===`touch`&&tt.current&&V.current===`select`&&nn.tap(e.clientX,e.clientY)){let t=ct(e),n=_p(t,p).find(e=>e.object.visible&&e.object.parent?.visible!==!1)?.point??t.ray.intersectPlane(new Qe(new K(0,1,0),0),new K);n&&(Kh(d.position,f.target,n),f.update(),U.invalidate())}if(q.current&&V.current===`delete`){let t=_p(ct(e),p).find(e=>e.object.visible&&e.object.userData.designId);if(t){let e=l(Bt(),t.object.userData.designId,ce.current);bt.current?.(e.length>1?{name:`design.removeMany`,inputs:{roomId:J.current,designIds:e}}:{name:`design.remove`,inputs:{roomId:J.current,designId:e[0]}}),h.current(null)}return}let i=t.domElement.getBoundingClientRect(),a=new qe;a.setFromCamera(new gt((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),d);let o=_p(a,p).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&(e.object.userData.designId||e.object.userData.cabinetId));if(o?.object.userData.designId&&o.face){let t=o.object.userData.designId,n=o;if(q.current&&!e.shiftKey&&e.pointerType===`mouse`){let r=Ye(e),i=Le.click(e.clientX,e.clientY,r.map(e=>e.id),g.current),a=r.find(e=>e.id===i);a&&(t=a.id,n=a.hit),Ge(t)}if(q.current&&(e.shiftKey||hd.on&&Pe.current)){let e=_e(Bt(),ae.current,t,ce.current);ue.current(e.many),h.current(e.primary?{designId:e.primary,face:null}:null);return}ue.current([]),h.current({designId:t,face:lp(n)});return}if(q.current&&V.current===`select`&&!o)return h.current(null);let s=st(e);s&&ln.current(s)},nr=e=>{if(q.current&&V.current===`select`){let t=_p(ct(e),p).find(e=>e.object.visible&&e.object.userData.designId&&e.face),n=t?.object.userData.designId,r=Bt().find(e=>e.id===n)?.group;if(t&&n&&r){de.current(r),ue.current([]),h.current({designId:n,face:lp(t)});return}}let t=st(e);t&&dn.current?.(t)},rr=Sm(Wn,e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e));t.domElement.addEventListener(`pointerdown`,e=>(rr.flush(),on(e),U.invalidate())),t.domElement.addEventListener(`pointerup`,e=>(rr.flush(),tr(e),m.changed(),U.invalidate(),j&&!v&&se())),t.domElement.addEventListener(`wheel`,U.invalidate,{passive:!0}),t.domElement.addEventListener(`pointercancel`,e=>{Zt.cancel(),Qt(null),e.pointerType===`touch`&&$t.cancel(e.pointerId),En(),e.pointerType===`touch`&&an.up(e.pointerId)});let ir=we(t.domElement);t.domElement.addEventListener(`pointermove`,Un),t.domElement.addEventListener(`pointerleave`,Kn),window.addEventListener(`keydown`,er,!0),window.addEventListener(`keydown`,U.invalidate),t.domElement.addEventListener(`dblclick`,nr),t.domElement.addEventListener(`contextmenu`,Xt),f.addEventListener(`change`,()=>{At.current();let e=Te.current;e?.shape===`line`&&q.current&&Tn(e)}),U.invalidate();let ar=Xe(`3D view`,t,e,{stop:()=>U.stop(),redraw:()=>U.invalidate()});fn.current=ar,ar.setHidden(pn.current);let or=()=>{t.render(o,d);let e=t.domElement,n=document.createElement(`canvas`);n.width=Oe.width,n.height=Oe.height;let r=n.getContext(`2d`);if(!r||!e.width||!e.height)return null;let i=N(e.width,e.height);return r.drawImage(e,i.sx,i.sy,i.sw,i.sh,0,0,n.width,n.height),n.toDataURL(`image/jpeg`,.72)};return Ee.take=or,()=>{Ee.take===or&&(Ee.take=null),U.stop(),rr.cancel(),window.removeEventListener(`keydown`,U.invalidate),window.removeEventListener(y_,U.invalidate),ar.release(),fn.current=null,window.removeEventListener(_,i),window.removeEventListener(xe,le),window.removeEventListener(re,Fe),window.clearTimeout(je),window.removeEventListener(`keydown`,Ie),ge.remove(),window.removeEventListener(`keydown`,er,!0),at.disconnect(),f.dispose(),ir(),Wt(o);for(let e of Jt.current.values())e.dispose();Jt.current=new Map,Yt.current=[],Kt.current.clear(()=>{}),Be.stop(),Re.geometry.dispose(),W.dispose(),t.dispose(),t.forceContextLoss(),e.removeChild(t.domElement),cn.current=null}},[]),(0,X.useEffect)(()=>cn.current?.invalidate()),(0,X.useEffect)(()=>{pn.current=!!t.hidden,fn.current?.setHidden(!!t.hidden)},[t.hidden]),(0,X.useEffect)(()=>{let e=cn.current;if(!e)return;let n=performance.now();e.clearHover();for(let t of[...e.content.children])e.content.remove(t),t.userData.kept||Xt.drop(t);let r=t.look??`Textured`,i=[r,c,t.materials,t.finishOf,t.sketch];if(i.length!==Yt.current.length||i.some((e,t)=>!Object.is(e,Yt.current[t]))){Kt.current.clear(Xt.drop);for(let e of Jt.current.values())Xt.note(e);Jt.current=new Map,Yt.current=i}let a=t.job.rooms?.find(e=>e.id===t.roomId),o=[...u(t.job,t.roomId,t.parts,l_,t.notchOf),...Yr(t.job,t.roomId,t.notchOf),...a?ti(a,l_):[]];e.faces=[];let s=Jt.current,l=(e,t)=>s.get(e)??(s.set(e,t()),s.get(e)),d=l(`edges`,()=>new Ge(r===`Sketch`?{color:Zr,transparent:!0,opacity:.85}:r===`Wire`?{color:i_(c)}:r===`Monochrome`?{color:3815994,transparent:!0,opacity:.7}:{color:5916208,transparent:!0,opacity:.7})),f=l(`selEdges`,()=>new Ge({color:1929144})),m=r===`Wire`||r===`Monochrome`||r===`Sketch`?d:l(`boardEdges`,()=>new Ge({color:3878175,transparent:!0,opacity:.9})),h=e=>{if(r===`Wire`)return new He({transparent:!0,opacity:0,depthWrite:!1,side:2});let t=r===`Sketch`?Xr:r===`Monochrome`?15921646:f_[e]??14540253;return new qt({color:t,roughness:.85,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,...r===`Textured`&&p_.has(e)?{map:h_()}:{}})},g=new Map(t.parts.map(e=>[e.id,e])),_=le(Ae(t.job,t.parts)),v=r===`Textured`||r===`Colored`,y=new Set,b=new Map((a?.designs??[]).filter(e=>e.component).map(e=>[e.id,e.component])),x=p?b.get(p.designId):void 0,S=new Set(o.flatMap(e=>e.kind===`design`&&e.designId&&!(t.sketch&&I.ids.has(e.designId))?[e.designId]:[])),C=(a?.designs??[]).filter(e=>S.has(e.id)).map(e=>e.steps),w=e.framed!==t.roomId&&Ht?C.filter(e=>Hn(e)===void 0).length:0,T=Ft?Jn(C,w>w_?0:30):[],E=new Set(T);for(let n of o){if(t.sketch&&!Hg(I,n)||t.sketch&&!Re&&n.kind!==`design`)continue;let i=n.kind===`part`&&n.partId&&v?g.get(n.partId):void 0,o=i?t.finishOf?.(i)??null:null,s=o?o.kind===`paint`?`paint:${o.hex}`:`wood:${o.wood.name}`:n.kind===`part`?n.group??`part`:n.kind===`shape`?`shape-${n.group??`other`}`:n.kind,c=n.kind===`glass`?l(`glass`,()=>new qt({color:12574964,transparent:!0,opacity:r===`Wire`?.15:.35})):o?.kind===`paint`?l(s,()=>new qt({color:new dt(o.hex),roughness:.55,side:2})):o?.kind===`wood`?l(s,()=>new qt({color:new dt(o.wood.clearCoat),map:x_(o.wood),roughness:.5,side:2})):l(s,()=>h(s)),u=n.kind===`design`&&r!==`Wire`?!0:r===`Colored`?n.cabinetId!==void 0&&n.cabinetId===t.selectedCabinet:r===`Wire`?n.kind!==`glass`:n.kind===`part`||n.kind===`counter`||n.kind===`shape`||n.kind===`design`,p=(n.cabinetId!==void 0&&n.cabinetId===t.selectedCabinet||n.designId!==void 0&&F.includes(n.designId))&&n.kind!==`glass`&&r!==`Wire`,S=!p&&x!==void 0&&n.designId!==void 0&&b.get(n.designId)===x&&r!==`Wire`,C=p&&c instanceof qt?l(`${s}|picked`,()=>{let e=c.clone();return e.emissive=new dt(1929144),e.emissiveIntensity=.28,e}):S&&c instanceof qt?l(`${s}|linked`,()=>{let e=c.clone();return e.emissive=new dt(1929144),e.emissiveIntensity=.12,e}):c,w=n.kind===`design`&&E.has(a?.designs?.find(e=>e.id===n.designId)?.steps);if(n.kind===`design`&&Ft&&n.designId&&!w){if(y.has(n.designId))continue;y.add(n.designId);let i=a?.designs?.find(e=>e.id===n.designId),o=i&&r!==`Sketch`?[i,C,u?m:null,ge.has(n.designId),t.materials]:null,s=o?Kt.current.take(n.designId,o):void 0;if(s){Kt.current.keep(n.designId,o,s),e.content.add(s);continue}let c=i?hr(i.steps):null;if(c){let a=-ir(i.steps)+(i.at.z??0),s=cu(c,n,a,C,u?m:null);Hm(s,c,i.steps,r),$m(s,c,i,r,t.materials,x_);let l=r===`Wire`?null:du(i,t.materials),d=s.children.find(e=>e instanceof G);if(l&&d){let e=Array.isArray(d.material)?d.material[0]:d.material;for(let t of pu(l,c,e,fu(e),m))t.position.y+=a,s.add(t);hu(s)}ge.has(n.designId)&&vu(s),s.traverse(e=>Object.assign(e.userData,{designId:n.designId,lift:a})),o&&(s.userData.kept=!0,Kt.current.keep(n.designId,o,s)),e.content.add(s);continue}}let T=C_(n,C,u?n.cabinetId===t.selectedCabinet?f:d:null,n.kind===`part`&&n.partId?_.get(n.partId):void 0);n.cabinetId&&T.traverse(e=>e.userData.cabinetId=n.cabinetId),n.designId&&T.traverse(e=>Object.assign(e.userData,{designId:n.designId,block:n.block,lift:n.z0-n.block.z0})),n.inward&&(n.kind===`wall`||n.kind===`glass`)&&e.faces.push({obj:T,start:n.start,inward:n.inward}),e.content.add(T)}let D=p&&a?.designs?.find(e=>e.id===p.designId),O=p?.face&&o.find(e=>e.designId===p.designId);if(D&&p?.face&&O&&F.length===1&&!(t.sketch&&I.ids.has(D.id))){let t=p.face,n=O.z0-O.block.z0,r=1.5*t.side;for(let i of ap(t.rect,Array.isArray(t.holes)?t.holes:[])){let a=C_(t.axis===`x`?{...O,s0:t.at+Math.min(0,r),s1:t.at+Math.max(0,r),t0:i.u0,t1:i.u1,z0:i.v0+n,z1:i.v1+n}:t.axis===`y`?{...O,s0:i.u0,s1:i.u1,t0:t.at+Math.min(0,r),t1:t.at+Math.max(0,r),z0:i.v0+n,z1:i.v1+n}:{...O,s0:i.u0,s1:i.u1,t0:i.v0,t1:i.v1,z0:t.at+n+Math.min(0,r),z1:t.at+n+Math.max(0,r)},new He({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}),null);a.traverse(e=>e.raycast=()=>{}),a.userData.noCut=!0,e.content.add(a)}}let k=new Mt().setFromObject(e.content),A=new Mt(new K(-300,0,-300),new K(2400,900,2400)),j=k.isEmpty()?A:t.sketch?k.union(A):k;if(t.sketch){let t=j.getSize(new K),n=Math.ceil(Math.max(t.x,t.z,2400)/304.8+4)*304.8*2,r=a_(c,!0),i=new st(n,Math.round(n/304.8),r.gridMajor,r.gridMinor);i.position.set(0,.5,0);let a=new Ut,o=(e,t)=>{let n=new Ot().setFromPoints([new K(0,0,0),e]);a.add(new Le(n,new Ge({color:t})))};o(new K(n/2,1,0),14233637),o(new K(0,1,n/2),3055166),o(new K(0,2400,0),1920984);for(let t of[i,a])t.userData.noCut=!0,t.traverse(e=>e.raycast=()=>{}),e.content.add(t)}{let n=j.getSize(new K),i=j.getCenter(new K),a=a_(c,!!t.sketch).floor??f_.floor,s=s_(),u=new G(new et(n.x+4e3,n.z+4e3),l(`ground`,()=>new qt({color:r===`Sketch`?Xr:r===`Wire`?c===`dark`?2304046:16250353:r===`Monochrome`?15131871:a,roughness:1,...s?{alphaMap:s,transparent:!0}:{}})));if(u.rotation.x=-Math.PI/2,u.position.set(i.x,-1,i.z),u.userData.floor=!0,e.content.add(u),r===`Sketch`?$r(e.content):r_(e.content),e.shadowsChanged(),e.scene.background=r===`Sketch`?new dt(Xr):null,n_(e.sun,k.isEmpty()?A:k),e.framed!==t.roomId){e.framed=t.roomId;let n=o.filter(e=>e.kind===`wall`),r=0,i=0;for(let e of n)r+=-e.dir.y*(e.s1-e.s0),i+=e.dir.x*(e.s1-e.s0);Math.hypot(r,i)<1e-6&&(r=.5,i=.87);let a=Math.hypot(r,i)||1,s=Ql(e.content,!!t.sketch),c=.42,l=new K(r/a*Math.cos(c),Math.sin(c),i/a*Math.cos(c)),u=eu(e.camera,s?.box??j,l,s?.what===`shapes`?{minRadius:250}:{minRadius:600,minTargetHeight:700,alwaysFill:!0});e.camera.position.copy(u.position),e.controls.target.copy(u.target),e.controls.update()}}if(Kt.current.sweep(Xt.drop),Lg(e.content,Gt.current),e.pickables(),Xt.sweep(e.scene,Jt.current.values()),Em.rebuild=performance.now()-n,T.length)return Cg(T,()=>Vt(e=>e+1),{store:Ht});if(Ht&&Ft){let e=window.setTimeout(()=>void bg(Ht,C),1500);return()=>window.clearTimeout(e)}},[t.job,t.roomId,t.parts,t.selectedCabinet,t.look,t.finishOf,p,D,M,r,Ft,t.sketch,Re,Bt,I,c,ge]),(0,X.useEffect)(()=>{let e=cn.current;if(!e||!t.sketch)return;let n=Qp(t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[],F.length>1?new Set(F):null,Ve),r=!1;for(let t of e.content.children){let e=t.userData.designId;if(!e)continue;let i=t.userData.apartBase??=t.position.clone(),a=n.get(e),o=i.x+(a?.x??0),s=i.y+(a?.z??0),c=i.z+(a?.y??0);(t.position.x!==o||t.position.y!==s||t.position.z!==c)&&(t.position.set(o,s,c),t.updateMatrixWorld(!0),r=!0)}r&&(e.pickables(),e.invalidate())},[Ve,t.job,t.roomId,t.look,p,D,M,r,Ft,t.sketch,Re,Bt,I,c,ge]),(0,X.useEffect)(()=>{let e=cn.current;if(!e)return;if(ft.current&&=(e.scene.remove(ft.current),ft.current.traverse(e=>{(e instanceof G||e instanceof Fe)&&e.geometry.dispose()}),null),!z)return void mt.current(null);if(z.shape===`line`&&!z.b)return;let n=Eu(z),r=new ot;if(z.shape===`circle`)r.absarc((n.u0+n.u1)/2,(n.v0+n.v1)/2,Math.max(3,(n.u1-n.u0)/2),0,Math.PI*2,!1);else if(z.shape===`line`){let e=fm(z);if(e.length<3)return;r.moveTo(e[0].u,e[0].v);for(let t of e.slice(1))r.lineTo(t.u,t.v);r.closePath()}else{let e=Math.max(n.u1,n.u0+6),t=Math.max(n.v1,n.v0+6);r.moveTo(n.u0,n.v0),r.lineTo(e,n.v0),r.lineTo(e,t),r.lineTo(n.u0,t),r.closePath()}let i=z.depth??0,a=new it(r,{depth:Math.max(2,Math.abs(i)),bevelEnabled:!1,curveSegments:48}),o=(e,t,n)=>new K(e,n,t),s=new Ut,c=new K(1,0,0),l=new K(0,0,1),u=new K(0,1,0),d=new K(0,.5,0);if(z.target.kind===`floor`&&z.target.stand){let e=z.target.stand;c=e.axis===`y`?new K(1,0,0):new K(0,0,1),l=new K(0,1,0),u=e.axis===`y`?new K(0,0,1):new K(1,0,0),d=(e.axis===`y`?new K(0,0,e.at):new K(e.at,0,0)).add(u.clone().multiplyScalar(i===0?.5:0))}if(z.target.kind===`face`){let e=z.target,n=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(t=>t.id===e.designId);if(!n)return;let r=-ir(n.steps)+(n.at.z??0),a=e.face;c=a.axis===`x`?o(0,1,0):o(1,0,0),l=a.axis===`z`?o(0,1,0):o(0,0,1),u=(a.axis===`x`?o(1,0,0):a.axis===`y`?o(0,1,0):o(0,0,1)).multiplyScalar(a.side*(i<0?-1:1));let f=lr(a.axis,a.at,{u:0,v:0});d=o(f.x,f.y,f.z+r).add(u.clone().multiplyScalar(i===0?.5:0)),s.position.set(n.at.x,0,n.at.y),s.rotation.y=-(n.at.angle*Math.PI)/180}a.applyMatrix4(new W().makeBasis(c,l,u).setPosition(d));let f=i<0,p=new G(a,new He({color:1929144,transparent:!0,opacity:i?.35:.5,depthWrite:!1,depthTest:!f,side:2})),m=new Fe(new ht(a,20),new Ge({color:736619,depthTest:!f}));p.raycast=()=>{},m.raycast=()=>{},s.add(p,m),e.scene.add(s),ft.current=s},[z,t.job,t.roomId]);let mn=t.job.rooms?.find(e=>e.id===t.roomId)?.guides;(0,X.useEffect)(()=>{let e=cn.current;if(!e||!t.sketch||!mn?.length)return;let n=mn.flatMap(e=>[new K(e.a.x,e.a.z,e.a.y),new K(e.b.x,e.b.z,e.b.y)]),r=new Fe(new Ot().setFromPoints(n),new xt({color:7032736,dashSize:30,gapSize:20,depthTest:!1}));return r.computeLineDistances(),r.renderOrder=5,r.raycast=()=>{},e.scene.add(r),()=>{e.scene.remove(r),r.geometry.dispose(),r.material.dispose()}},[mn,t.sketch]),vt.current=(e,n,r)=>{let i=n,a=t.inputUnit??`in`;if(e.shape===`line`){let n=e.pts??[],o=on(n,i);if(o)return B({...e,typing:``,error:o});if(e.target.kind===`floor`)return i<=0?B({...e,typing:``,error:e.target.stand?`It needs a thickness.`:`A shape needs a height.`}):(B(null),_n(n,i,e.target.stand));let s=e.target;if(e.apart&&i>0){let e=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===s.designId),r=e&&rd(e,-ir(e.steps)+(e.at.z??0),s.face,n,i);if(r){B(null),_t(null),t.run?.({name:`design.add`,inputs:{roomId:t.roomId,...r}});return}}return t.run?.({name:`design.push`,inputs:{roomId:t.roomId,designId:s.designId,axis:s.face.axis,side:s.face.side,at:s.face.at,poly:n,by:i,...r?{exprs:{by:r,unit:a}}:{}}}),B(null),_t(null),m({designId:s.designId,face:null})}let o=Eu(e);if(o.u1-o.u0<1||o.v1-o.v0<1)return B({...e,typing:``,error:`The rectangle has no size yet.`});let s=e.shape===`circle`;if(e.target.kind===`floor`&&e.target.stand&&!s)return i<=0?B({...e,typing:``,error:`It needs a thickness.`}):(B(null),_n([{u:o.u0,v:o.v0},{u:o.u1,v:o.v0},{u:o.u1,v:o.v1},{u:o.u0,v:o.v1}],i,e.target.stand));if(e.target.kind===`floor`){if(i<=0)return B({...e,typing:``,error:s?`A cylinder needs a height.`:`A box needs a height.`});B(null);let t={...e.foot?.width?{width:e.foot.width}:{},...e.foot?.height?{depth:e.foot.height}:{},...r?{height:r}:{}},n=vn(o.u0,o.v0,o.u1-o.u0,o.v1-o.v0,i,s,Object.keys(t).length?{...t,unit:a}:void 0),c=!!e.b&&e.b.u<e.a.u,l=!!e.b&&e.b.v<e.a.v;Se.current=n&&!s?_m(n,{u:c?o.u1:o.u0,v:l?o.v1:o.v0},{u:c?o.u0:o.u1,v:l?o.v0:o.v1},e.firstU??!0,i):null;return}let c=e.target,l=$u(e,i,!!e.apart);if(l.kind===`piece`){i=l.by;let n=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===c.designId);if(!n)return B(null);let u=Bf(n,c.face,o,i);if(typeof u==`string`)return B({...e,typing:``,error:u});B(null);let d=Rf(c.face.axis),f={...e.foot?.width?{[d.u]:e.foot.width}:{},...e.foot?.height?{[d.v]:e.foot.height}:{},...r?{[d.out]:r}:{}};return vn(u.x,u.y,u.width,u.depth,u.height,s,Object.keys(f).length?{...f,unit:a}:void 0,{z:u.z,angle:u.angle})}let u=e.piece?nd(o,c.face.rect):o,d=e.whole&&Array.isArray(c.face.holes)&&c.face.holes.length?{holes:[...c.face.holes]}:{};if(!u)return B({...e,typing:``,error:`Draw it on the face to cut into it.`});t.run?.({name:`design.push`,inputs:{roomId:t.roomId,designId:c.designId,axis:c.face.axis,side:c.face.side,at:c.face.at,rect:u,by:i,...d,...s?{round:!0}:{},...r?{exprs:{by:r,unit:a}}:{},...hn(e,c,o,s,a)}}),B(null),m({designId:c.designId,face:null})};let hn=(e,n,r,i,a)=>{let o=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===n.designId)?.steps[0],s=un(o,n.face.axis,r,i,{place:e.place,...i?{}:{width:e.foot?.width,height:e.foot?.height}},a);return s?{place:s}:{}};(0,X.useEffect)(()=>{if(!z)return _t(e=>e?.path?null:e);z.b&&z.shape!==`line`&&_t(null)},[z]),(0,X.useEffect)(()=>{if(t.sketch){let e=cn.current?.controls;e&&(e.mouseButtons=A_(V.current)),e&&(e.touches=xd(V.current));return}V.current=`box`,be(null),en.current(null);let e=cn.current?.controls;e&&(e.mouseButtons={LEFT:We.ROTATE,MIDDLE:We.PAN,RIGHT:We.PAN}),e&&(e.touches=xd(void 0))},[t.sketch]),(0,X.useEffect)(()=>en.current(null),[t.roomId]);let gn=(n,r,i,a)=>{let o=t.job.rooms?.find(e=>e.id===t.roomId);if(!o||!t.run)return;let s=e(o).flatMap(e=>[e.start,e.end]),c=s.map(e=>e.x),l=c.length?(Math.min(...c)+Math.max(...c))/2:0,u=s.map(e=>e.y),d=u.length&&Math.max(...u)>1500?Math.max(...u)/2:1500;vn(Math.round(l-n/2),Math.round(d),n,r,i,a)},_n=(e,n,r)=>{let i=t.job.rooms?.find(e=>e.id===t.roomId);if(!i||!t.run)return;r?t.run({name:`design.add`,inputs:{roomId:t.roomId,stand:r.axis,poly:e,thick:n,x:r.axis===`x`?r.at:0,y:r.axis===`y`?r.at:0,z:0}}):t.run({name:`design.add`,inputs:{roomId:t.roomId,x:0,y:0,height:n,poly:e}}),mt.current(null);let a=1;for(;i.designs?.some(e=>e.id===`d${a}`);)a++;m({designId:`d${a}`,face:null}),_t(null)},vn=(e,n,r,i,a,o,s,c)=>{let l=t.job.rooms?.find(e=>e.id===t.roomId);if(!l||!t.run)return null;t.run({name:`design.add`,inputs:{roomId:t.roomId,x:e,y:n,width:r,depth:i,height:a,...o?{round:!0}:{},...s?{exprs:s}:{},...c||{}}});let u=1;for(;l.designs?.some(e=>e.id===`d${u}`);)u++;return m({designId:`d${u}`,face:null}),`d${u}`},yn=t.job.rooms?.find(e=>e.id===t.roomId),bn=(0,X.useMemo)(()=>zn(yn,t.display??je),[yn,t.display]),xn=(0,X.useMemo)(()=>bn.filter(e=>yn?.dimensions?.some(t=>t.id===e.id&&Ug(I,t))),[bn,yn,I]),Sn=e=>{pe(e),m(null),O([])},Cn=t.sketch?Wg(I):null,wn=(0,X.useCallback)(e=>Zn(e,t.display??je),[t.display]),Tn=(0,X.useCallback)(()=>{let e=cn.current;if(!e)return null;let t=e.renderer.domElement,n=t.clientWidth,r=t.clientHeight;return{key:`${e.camera.matrixWorld.elements.map(e=>e.toFixed(3)).join()}|${e.camera.projectionMatrix.elements[0]}|${n}x${r}`,project:t=>{let i=new K(t.x,t.z,t.y).project(e.camera);return i.z>1?null:{x:(i.x+1)/2*n,y:(1-i.y)/2*r}}}},[]),En=e=>{if(Ie===`delete`)return void t.run?.({name:`dim.remove`,inputs:{roomId:t.roomId,dimId:e}});m(null),S(e)},[Dn,On]=(0,X.useState)(!1),kn=e=>{On(e),document.body.classList.toggle(`sketch-full`,e),e?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{})};(0,X.useEffect)(()=>{if(!Dn)return;let e=()=>!document.fullscreenElement&&kn(!1),t=e=>e.key===`Escape`&&!document.fullscreenElement&&kn(!1);return document.addEventListener(`fullscreenchange`,e),window.addEventListener(`keydown`,t),()=>{document.removeEventListener(`fullscreenchange`,e),window.removeEventListener(`keydown`,t)}},[Dn]),(0,X.useEffect)(()=>()=>document.body.classList.remove(`sketch-full`),[]),(0,X.useEffect)(()=>{!t.sketch&&Dn&&kn(!1)},[t.sketch]);let An=()=>{cn.current&&(cn.current.framed=null),i(e=>e+1)},jn=()=>cn.current&&sn({content:cn.current.content,camera:cn.current.camera.clone()}),Mn=!!t.sketch&&$e;tt.current=Mn;let Nn=[{label:`Reset view`,icon:`resetView`,run:An,title:`Back to the starting view, framed on your shapes`},{label:`Render`,icon:`render`,run:()=>void jn(),title:`A realistic picture with real light, from where you're looking`},...k_()?[{label:Dn?`Exit full screen`:`Full screen`,on:Dn,run:()=>kn(!Dn),title:Dn?`Back to the normal window`:`Sketchpad on the whole screen`}]:[],{label:Re?`Hide the room`:`Show the room`,run:()=>Be(!Re),title:Re?`Just your shapes`:`The room's walls and cabinets, to sketch against them`},{label:`Library`,on:Ke,run:()=>Je(!Ke),title:`My library: saved pieces to put into the room`},...t.onSend?[{label:`Send to a job…`,run:t.onSend,disabled:!t.canSend,title:`Put this model's shapes into one of your jobs, as a room of their own`}]:[],...t.phoneMore??[]],Pn=!!t.sketch&&Ze&&$e,Fn=e=>`draw-readout${e?` ${e}`:``}${Mn?` docked`:``}`,In=e=>Mn?void 0:{left:e.x+16,top:e.y+16},Ln=!!(t.sketch&&t.run),Rn=(0,X.useMemo)(()=>Ln?(0,Q.jsx)(nh,{roomId:t.roomId,designs:P,touch:Ze,folded:Mn}):null,[Ln,t.roomId,P,Ze,Mn]),Bn=t.sketch&&t.run?(0,Q.jsx)(eh,{roomId:t.roomId,scenes:t.job.scenes??[],run:t.run,view:()=>{let e=cn.current;if(!e)return null;let t=e=>({x:e.x,y:e.y,z:e.z});return{eye:t(e.camera.position),target:t(e.controls.target),hideRoom:!Re,...Gt.current?{section:Gt.current}:{}}},go:e=>{let t=cn.current;t&&(t.camera.position.set(e.eye.x,e.eye.y,e.eye.z),t.controls.target.set(e.target.x,e.target.y,e.target.z),t.controls.update(),Be(!e.hideRoom),en.current(e.section??null))}}):null;return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`div`,{className:`room-3d`,ref:n,children:[Mn&&(0,Q.jsx)(`div`,{className:`hold-ring`,ref:nt,hidden:!0,"aria-hidden":`true`}),!Mn&&(()=>{let e=(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`button`,{className:`reset-view`,onClick:An,title:t.sketch?`Back to the starting view, framed on your shapes (Shift+Z zooms to them from where you are)`:`Back to the starting view`,children:[(0,Q.jsx)(R,{name:`resetView`}),` Reset view`]}),(0,Q.jsxs)(`button`,{className:`render-button`,onClick:()=>void jn(),title:`A realistic picture with real light, from where you're looking`,children:[(0,Q.jsx)(R,{name:`render`}),` Render`]}),t.sketch&&P.length>1&&(0,Q.jsxs)(`label`,{className:`pull-apart`,title:`Spread the pieces out to see how it goes together. Only the picture moves: sizes and the cut list don't change. Picking a tool puts it back together`,children:[(0,Q.jsx)(`span`,{children:Ve>0?`Pulled apart`:`Pull it apart`}),(0,Q.jsx)(`input`,{type:`range`,min:0,max:1.5,step:.05,value:Ve,onChange:e=>Ue(Number(e.target.value)),"aria-label":`Pull it apart`})]}),t.sketch&&k_()&&(0,Q.jsx)(`button`,{className:`full-screen`,"aria-pressed":Dn,onClick:()=>kn(!Dn),title:Dn?`Back to the normal window (Esc)`:`Sketchpad on the whole screen (Esc comes back)`,children:Dn?`Exit full screen`:`Full screen`}),t.sketch&&(0,Q.jsx)(`button`,{className:`room-toggle${Re?``:` off`}`,"aria-pressed":Re,onClick:()=>Be(!Re),title:Re?`Hide the room's walls and cabinets: just your shapes`:`Show the room's walls and cabinets, to sketch against them`,children:Re?`Hide the room`:`Show the room`})]});return t.sketch?(0,Q.jsxs)(`div`,{className:`scene-row`,children:[t.sketchHead?.name,e,(0,Q.jsx)(`span`,{className:`scene-row-gap`}),Bn,t.sketchHead&&(0,Q.jsx)(`span`,{className:`scene-row-end`,children:t.sketchHead.end})]}):e})(),(t.sketch&&(Qt||Cn||Ze&&Ie===`select`&&p)||ge.size>0)&&(0,Q.jsxs)(`div`,{className:`view-chips`,children:[ge.size>0&&(0,Q.jsxs)(`button`,{className:`see-through-chip`,onClick:()=>ve(new Set),title:`Draw every shape solid again`,children:[ge.size===1?`1 shape`:`${ge.size} shapes`,` see-through · make solid`]}),Ze&&Ie===`select`&&p&&(0,Q.jsxs)(`button`,{className:`pick-more`,"aria-pressed":Me,onClick:()=>Ne(!Me),title:`Tap more shapes to pick them too`,children:[(0,Q.jsx)(R,{name:Me?`check`:`add`}),` `,Me?`Picking more · done`:`Pick more`]}),Cn&&(0,Q.jsx)(`button`,{onClick:()=>pe(Rg),title:`Bring back everything hidden`,children:Cn}),Qt&&(0,Q.jsxs)(`button`,{onClick:()=>(en.current(null),tn.current(),Y(null),Ie===`section`&&H.current(`select`)),title:`Show the whole model again (X)`,children:[(0,Q.jsx)(R,{name:`section`}),` Section cut on · `,(0,Q.jsx)(R,{name:`close`,size:14}),` off`]})]}),t.run&&!t.sketch&&(0,Q.jsxs)(`button`,{className:`design-button`,title:`Sketchpad: a block to push and pull into a piece (a box, a bench)`,onClick:()=>gn(914.4,609.6,762),children:[(0,Q.jsx)(R,{name:`box`}),` New block`]}),t.run&&t.sketch&&t.display&&t.inputUnit&&(0,Q.jsx)(tf,{roomId:t.roomId,picked:p&&t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===p.designId)||null,display:t.display,inputUnit:t.inputUnit,run:t.run,onNewBox:gn,onUnpick:()=>m(null),designs:t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[],stock:Dt,draft:z,setDraft:be,onTool:e=>{if(Y(null),tn.current(),e===`section`&&Gt.current){en.current(null),H.current(V.current===`section`?`select`:V.current);return}U(e),e!==`select`&&Ue(0),mt.current(null),$d.set(null),St.current(),wt.current(),kt.current(),V.current=e,_t(null),At.current(),e===`follow`&&(w.current(Te.current),B(null));let t=cn.current?.controls;t&&(t.mouseButtons=A_(e)),t&&(t.touches=xd(e)),Ne(!1)},onAddAt:vn,onPushed:e=>{m({designId:e,face:null}),_t(null)},onAddShape:_n,sizes:t.job.sizes,dims:bn,registerPick:e=>H.current=e,touch:Ze,phone:$e,...t.onDone?{onDone:t.onDone}:{},...Mn?{more:Nn,below:Rn}:{}}),(()=>{let e=t.job.rooms?.find(e=>e.id===t.roomId),n=p&&e?.designs?.find(e=>e.id===p.designId);return!n||!t.run||!t.display||!t.inputUnit?null:F.length>1?Ie===`select`?(0,Q.jsx)(bu,{name:o(P,F),touch:Ze,onMenu:e=>at({designId:n.id,...e})}):null:yu(!!t.sketch,Ie,ct,n.id,Ze)?(0,Q.jsx)(wu,{roomId:t.roomId,design:n,face:p.face,display:t.display,inputUnit:t.inputUnit,run:t.run,onPushed:()=>m({designId:n.id,face:null}),onClose:()=>t.sketch&&Ie===`select`?lt(null):m(null)}):Ie===`select`?(0,Q.jsx)(bu,{name:n.name,touch:Ze,onMenu:e=>at({designId:n.id,...e})}):null})(),t.sketch&&(0,Q.jsx)(Xh,{dims:xn,preview:T,format:wn,view:Tn,picked:v,onPick:En}),(0,Q.jsx)(Pm,{store:jt,docked:Mn}),(0,Q.jsx)(Mm,{store:pt,drafting:!!z,docked:Mn}),z&&(z.mouse||z.typing)&&(()=>{let e=t.display??je,n=Eu(z),r=z.target.kind===`face`?z.target.face.rect:null,i=e=>!!e&&!!r&&(e.u===r.u0||e.u===r.u1||e.v===r.v0||e.v===r.v1),a=z.mouse??{x:60,y:60};return(0,Q.jsxs)(`div`,{className:Fn(),style:In(a),children:[(0,Q.jsx)(`div`,{children:z.shape===`line`?(()=>{let t=z.pts??[z.a],n=t[t.length-1],r=z.hover??n;return z.arcEnd?z.bend?`bulge ${wr(Math.abs(fr(n,z.arcEnd,z.bend)),e)} · r ${wr($n(n,z.arcEnd,z.bend),e)}`:`straight`:z.b?`${t.length} sides`:wr(Math.hypot(r.u-n.u,r.v-n.v),e)})():z.shape===`circle`?`⌀ ${wr(n.u1-n.u0,e)}`:Np(n.u1-n.u0,n.v1-n.v0,z.firstU??!0).map(t=>wr(t,e)).join(` × `)}),!z.b&&(z.snap||i(z.hover))&&(0,Q.jsx)(`div`,{className:`draw-edge`,children:z.snap||`on the edge`}),(z.sized?.h||z.b&&(z.depth??0)!==0)&&(()=>{let t=z.sized?.h??z.depth;return(0,Q.jsx)(`div`,{className:`draw-depth`,children:z.target.kind===`floor`?`${wr(t,e)} tall`:t>0?`out ${wr(t,e)}`:`in ${wr(-t,e)}`})})(),z.error?(0,Q.jsx)(`div`,{className:`draw-error`,children:z.error}):z.typing?(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsxs)(`div`,{className:`draw-typing`,children:[z.typing,`▏ Enter`]}),z.shape!==`line`&&!z.offset&&!/^\s*@/.test(z.typing)&&(()=>{let e=z.shape===`circle`?[`diameter`,Ip(z.target,!!z.piece)[2]]:[...Ip(z.target,!!z.piece)],t=Math.min(e.length-1,Lp(z.typing,!!z.b)-(z.shape===`circle`&&z.b&&!/[,x×]/i.test(z.typing)?1:0));return(0,Q.jsx)(`div`,{className:`draw-order`,children:e.map((e,n)=>(0,Q.jsxs)(`span`,{children:[n?` · `:``,n===t?(0,Q.jsx)(`strong`,{children:e}):e]},e))})})()]}):(0,Q.jsx)(`div`,{className:`muted`,children:z.shape===`line`&&z.b&&!z.depth?z.target.kind===`floor`?`closed and flat · move up and click, or type a height and Enter`:`closed · move out or in and click, or type how far (−1 pulls in) and Enter`:z.shape===`line`&&!z.b?z.arcEnd?`click, or type the bulge: 3 Enter (r6 for a radius)`:z.arc?`click the arc's end, or type how far across · A: straight`:`type a length: 12 Enter · A: arc · r1 rounds the corner`:z.b?z.offset?`type how far in: 3/4 Enter`:z.target.kind===`floor`?`raise it with the mouse, click · or type the height: 30 Enter · or all three: 24,18,30`:`push or pull with the mouse, click · or type 1 (−1) Enter · @3/4,2 places it`:z.shape===`circle`?`or type the diameter: 2 Enter · ⌀ and height: 2,30`:`or type ${Ip(z.target,!!z.piece).join(`, `)}: 24,18,30 Enter (or just 24,18)`})]})})(),Rt&&(0,Q.jsx)(`div`,{className:`engine-off`,role:`alert`,children:`The 3D engine didn't start, so shapes with curves, holes or cuts show as plain blocks. Your drawing is saved as you drew it. Restart CabinetCAD; if this stays, tell us.`}),rt&&t.run&&(()=>{let e=t.job.rooms?.find(e=>e.id===t.roomId),r=e?.designs?.find(e=>e.id===rt.designId);if(!e||!r)return null;let i=n.current?.getBoundingClientRect(),a=rt.y-(i?.top??0),o=i&&a>i.height-250,s=F.includes(r.id)?F:l(P,r.id,M);return(0,Q.jsx)(Nf,{...t.sketch?{onHide:()=>Sn(e=>zg(e,s)),onShowOnly:()=>Sn(()=>Bg(P,s))}:{},seeThrough:{on:s.every(e=>ge.has(e)),toggle:()=>ye(s)},roomId:t.roomId,...t.jointDefaults&&t.display&&t.inputUnit?{join:{defaults:t.jointDefaults,display:t.display,inputUnit:t.inputUnit}}:{},design:r,linked:Gn(e,r),x:Math.max(8,Math.min(rt.x-(i?.left??0),(i?.width??9999)-260)),y:o?Math.max(8,a-240):a,run:t.run,onClose:()=>at(null),onRemoved:()=>m(null),picked:F.includes(r.id)?F:l(P,r.id,M),designs:P,...t.sketch?{onSaveToLibrary:e=>Ye(e,F.includes(r.id)?F:l(P,r.id,M))}:{},...t.materials?{materials:t.materials,face:p?.designId===r.id&&p.face?Zt(r,p.face.axis,p.face.side,p.face.at):null}:{},...t.onExport?{onExport:e=>t.onExport(e,F.includes(r.id)?F:l(P,r.id,M))}:{},...t.sheets?{sheets:t.sheets}:{},...t.sketch?{onDimensions:()=>{H.current(`select`),lt(r.id)}}:{},...t.sketch&&t.onPattern&&!$e?{onPattern:()=>t.onPattern(r.id)}:{},...t.sketch?{onTool:e=>{if(!F.includes(r.id)){let e=l(P,r.id,M);O(e.length>1?e:[]),m({designId:r.id,face:null})}H.current(e)}}:{}})})(),Mn&&Bn,t.sketch&&t.run&&(0,Q.jsx)(Hh,{roomId:t.roomId,run:t.run,unit:t.inputUnit??`in`,view:()=>cn.current,open:Ke,onOpen:Je,noButton:Mn}),t.sketch&&Ze&&!Pn&&(0,Q.jsx)(Jf,{tool:Ie,sizes:(t.job.sizes??[]).map(e=>e.name)}),!Mn&&Rn,t.sketch&&t.run&&t.display&&t.inputUnit&&p&&F.length===1&&(()=>{let e=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===p.designId);if(!e)return null;let n=yu(!0,Ie,ct,e.id,Ze);return(0,Q.jsx)(`div`,{className:`timeline-dock${n?` beside-card`:``}${Ze&&!Pn?` beside-pad`:``}`,children:(0,Q.jsx)(tp,{roomId:t.roomId,designs:P,design:e,sizes:t.job.sizes??[],display:t.display,inputUnit:t.inputUnit,run:t.run,warnings:an(P).filter(t=>t.receiver.id===e.id||t.joints.some(t=>t.with===e.id)).map(nn)})})})(),rn&&(0,Q.jsx)(Zl,{content:rn.content,camera:rn.camera,onClose:()=>sn(null)})]}),Pn&&(0,Q.jsx)(Jf,{tool:Ie,sizes:(t.job.sizes??[]).map(e=>e.name),docked:!0,wanted:Ed(Ie)})]})}var D_=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),O_=new Set([`rect`,`circle`,`line`,`move`,`rotate`,`box`,`copy`,`delete`,`edge`,`tape`,`offset`,`arc`,`dim`,`follow`,`section`,`mirror`,`scale`]),k_=()=>typeof document<`u`&&!!document.fullscreenEnabled;function A_(e){return{LEFT:e&&O_.has(e)?null:We.ROTATE,MIDDLE:We.PAN,RIGHT:We.ROTATE}}export{y_ as REDRAW_EVENT,E_ as Room3D,up as axisColor,A_ as buttonsFor,k_ as canFullScreen,T_ as drawn,op as faceOf,v_ as realSizeUVs,u_ as showFacingWalls};