import{P as e,x as t}from"./engine-CmzljsW0.js";import{$ as n,$i as r,$n as i,An as a,Bn as o,Cn as s,Dn as c,En as l,Fn as u,Gi as d,Gn as f,Gt as p,Hi as m,Hn as h,Ht as g,In as _,Ji as v,Jt as y,Ki as b,Kn as x,Kt as S,Ln as C,Mn as w,Nn as T,On as E,Pn as D,Q as O,Qi as k,Rn as A,S as j,Sn as M,Tn as N,Ui as P,Un as F,Ut as ee,Vi as te,Vn as ne,Wi as re,Wn as ie,Wt as ae,Xi as oe,Yi as se,Yn as ce,Yt as le,Zi as ue,_a as de,_n as fe,a as pe,an as me,ar as I,b as he,bi as L,bn as ge,ca as _e,cn as R,da as ve,dn as ye,ea as be,fn as xe,fr as Se,gi as Ce,gn as we,ha as Te,hn as Ee,i as De,in as Oe,jn as z,jr as B,kn as ke,ln as Ae,lt as je,mn as V,mt as Me,n as Ne,na as Pe,o as Fe,on as Ie,pt as Le,qi as Re,qt as ze,r as Be,rr as H,sn as U,ta as Ve,tr as He,un as Ue,vn as We,wn as Ge,x as Ke,xi as qe,xn as Je,yi as Ye,yn as Xe,zn as Ze}from"./index-fIdqs8gv.js";import{i as Qe}from"./match-DmQQ_7-c.js";import{a as $e,n as et,s as tt}from"./core-settings-m1vmTzWW.js";import{t as nt}from"./react-DlmbjZJV.js";import{$ as rt,A as it,At as at,B as ot,C as st,Ct as ct,D as lt,Dt as ut,E as dt,Et as ft,F as pt,G as mt,H as ht,I as gt,J as _t,K as vt,L as yt,M as bt,Mt as xt,N as W,Nt as St,O as Ct,Ot as G,P as wt,Q as Tt,R as Et,S as Dt,St as Ot,T as kt,Tt as At,U as K,V as jt,W as Mt,X as Nt,Y as Pt,Z as Ft,_ as It,_t as Lt,a as Rt,at as zt,b as Bt,bt as Vt,c as Ht,ct as Ut,d as Wt,dt as Gt,et as Kt,f as qt,ft as Jt,g as Yt,gt as Xt,h as Zt,ht as Qt,i as $t,it as en,j as tn,jt as nn,k as rn,kt as an,l as on,lt as sn,m as cn,mt as ln,n as un,nt as dn,o as fn,ot as pn,p as mn,pt as hn,q as gn,r as _n,rt as vn,s as yn,st as bn,t as xn,tt as Sn,u as q,ut as Cn,v as wn,vt as Tn,w as En,wt as Dn,x as On,xt as kn,y as An,yt as jn,z as Mn}from"./nav-DbcCjrVZ.js";import{t as Nn}from"./solid-BIT0s5H_.js";import{t as Pn}from"./jsx-runtime-LKYXHABd.js";import{c as J,g as Fn,i as In,l as Ln,m as Rn,n as zn,o as Bn,p as Vn,s as Hn}from"./parts-BU2WJqLu.js";import{$t as Un,At as Wn,B as Gn,Dt as Kn,Et as qn,Ft as Jn,G as Yn,Ht as Xn,I as Zn,It as Qn,Jt as $n,Kt as er,Lt as tr,N as nr,Nt as rr,Ot as ir,P as ar,Pt as or,Q as sr,Qt as cr,Rt as lr,St as ur,Tt as dr,Ut as fr,V as pr,Vt as mr,Wt as hr,Xt as gr,Yt as _r,Z as vr,Zt as yr,_ as br,an as xr,b as Sr,bt as Cr,cn as wr,ct as Tr,dn as Er,en as Dr,ft as Or,g as kr,ht as Ar,i as jr,kt as Mr,l as Nr,ln as Pr,lt as Fr,mt as Ir,nn as Lr,nt as Rr,o as zr,on as Br,p as Vr,pt as Hr,q as Ur,qt as Wr,r as Gr,rn as Kr,rt as qr,sn as Jr,t as Yr,tn as Xr,u as Zr,un as Qr,ut as $r,v as ei,wt as ti,xt as ni,yt as ri,z as ii,zt as ai}from"./design-MltN3WGd.js";import{n as oi,t as si}from"./length-ClSdBLLI.js";import{a as ci}from"./toolOrder-C5Tdkdt-.js";import{A as li,B as ui,C as di,D as fi,E as pi,F as mi,G as hi,H as gi,I as _i,K as vi,L as yi,M as bi,N as xi,O as Si,P as Ci,R as wi,T as Ti,U as Ei,V as Di,W as Oi,c as ki,i as Ai,j as ji,k as Mi,w as Ni,z as Pi}from"./commands-C4EzJIP7.js";import{i as Fi,n as Ii}from"./sketch-CnYlzdaF.js";import{t as Li}from"./sketchExport-y04h71IU.js";import{n as Ri}from"./pattern-DHiZf_5d.js";import{n as zi}from"./plugins-BclBZoBE.js";import{t as Bi}from"./job-Dj51Cqur.js";function Vi(t,n,r){let i=t.rooms?.find(e=>e.id===n);if(!i?.walls.some(e=>e.trim?.length))return[];let a=new Map(e(i).map(e=>[e.wall.id,e]));return de(t,r?{notchOf:r}:{}).pieces.flatMap(e=>{let t=a.get(e.wallId);if(!t)return[];let n=n=>{let r={...e,...n};return{kind:`part`,group:`trim`,start:t.start,dir:t.dir,s0:r.s0,s1:r.s1,t0:r.t0,t1:r.t1,z0:r.z0,z1:r.z1}};if(e.kind!==`crown`)return[n({})];let r=(e.z0+e.z1)/2;return[n({z1:r,...e.use===`return`||e.use===`step`?{s0:(e.s0+e.s1)/2,s1:e.s1}:{t1:(e.t0+e.t1)/2}}),n({z0:r})]})}var Hi=16184298,Ui=4868679;function Wi(e,t=5){let n=new Float32Array(e.length);for(let r=0;r+5<e.length;r+=6){let i=Te(Array.from({length:6},(t,n)=>Math.round(e[r+n])).join(`,`));for(let a=0;a<6;a++)n[r+a]=e[r+a]+(i()-.5)*2*t}return n}function Gi(e){let t=[];e.traverse(e=>{e instanceof yt&&!e.userData.pencil&&t.push(e)});for(let e of t){let t=e.geometry.getAttribute(`position`);if(!t)continue;let n=new Wt;n.setAttribute(`position`,new q(Wi(t.array),3));let r=new yt(n,e.material);r.position.copy(e.position),r.rotation.copy(e.rotation),r.scale.copy(e.scale),r.userData.pencil=!0,r.raycast=()=>{},e.parent?.add(r)}}var Y=nt(),Ki=50;function qi(n,r){let i=e(n);if(i.length===0)return[];let a=i.flatMap(e=>[e.start,e.end]),o=Math.min(...a.map(e=>e.x)),s=Math.max(...a.map(e=>e.x)),c=Math.min(...a.map(e=>e.y)),l=Math.max(...a.map(e=>e.y)),u=i.filter(e=>!t(e.wall)),d=(e,t,n)=>u.filter(r=>Math.abs(r.inward.x-n.x)<1e-6&&Math.abs(r.inward.y-n.y)<1e-6&&Math.abs((e===`y`?r.start.y:r.start.x)-t)<Ki),f={front:d(`y`,c,{x:0,y:1}).length===0,back:d(`y`,l,{x:0,y:-1}).length===0,left:d(`x`,o,{x:1,y:0}).length===0,right:d(`x`,s,{x:-1,y:0}).length===0};f.front&&(c-=r.openSpace),f.back&&(l+=r.openSpace),f.left&&(o-=r.openSpace),f.right&&(s+=r.openSpace);let p=[{axis:`y`,at:c,from:o,to:s,dir:{x:1,y:0},inward:{x:0,y:1}},{axis:`x`,at:s,from:c,to:l,dir:{x:0,y:1},inward:{x:-1,y:0}},{axis:`y`,at:l,from:s,to:o,dir:{x:-1,y:0},inward:{x:0,y:-1}},{axis:`x`,at:o,from:l,to:c,dir:{x:0,y:-1},inward:{x:1,y:0}}],m=Math.max(...i.map(e=>e.wall.height)),h=r.wallThickness,g=[];for(let e of p){let t=t=>e.axis===`y`?t.x:t.y,n=e.to>=e.from?1:-1,r=Math.abs(e.to-e.from),i=d(e.axis,e.at,e.inward).map(r=>[n*(t(r.start)-e.from),n*(t(r.end)-e.from)].sort((e,t)=>e-t)).sort((e,t)=>e[0]-t[0]),a=e.axis===`y`?{x:e.from,y:e.at}:{x:e.at,y:e.from},o=0,s=(t,n)=>{n-t>1&&g.push({kind:`wall`,shell:!0,start:a,dir:e.dir,inward:e.inward,s0:t,s1:n,t0:-h,t1:0,z0:0,z1:m})};for(let[e,t]of i)s(o,Math.min(e,r)),o=Math.max(o,t);s(o,r)}return g}var Ji=1.25,Yi=65535,Xi=-65536,Zi=2**-24,Qi=Symbol(`SKIP_GENERATION`),$i={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Qi]:!1};function ea(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function ta(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function na(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function ra(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function ia(e,t){return t[e+15]===Yi}function aa(e,t){return t[e+6]}function oa(e,t){return t[e+14]}function sa(e){return e+8}function ca(e,t){return e+t[e+6]*8}function la(e,t){return t[e+7]}function ua(e){return e}function da(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var fa=8,pa=8,ma=new Int32Array(fa),ha=new Float32Array(48),ga=new Float32Array(48),_a=new Float32Array(6),va=new Float32Array(6),ya=new Int32Array(pa),ba=new Float32Array(48);function xa(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function Sa(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function Ca(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=ta(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=ta(e),o!==-1&&(s=wa(n,r,i,o));else if(a===2){let a=ra(e),c=Ji*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/fa;if(i<pa){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[ya[a-1]+2*e]>i;)ya[a]=ya[a-1],a--;ya[a]=r}for(let e=0;e<3;e++)_a[e]=1/0,_a[e+3]=-1/0,va[e]=1/0,va[e+3]=-1/0;for(let e=i-1;e>=0;e--)na(ya[e],n,va),ba.set(va,e*6);for(let t=0;t<i-1;t++){na(ya[t],n,_a);let r=n[ya[t+1]+2*e];if(n[ya[t]+2*e]===r)continue;let l=t+1,u=i-l,d=ra(_a)/a,f=Sa(ba,l*6)/a,p=1+Ji*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<fa;e++){ma[e]=0;for(let t=0;t<3;t++)ha[e*6+t]=1/0,ha[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=fa&&(i=7),ma[i]++,xa(t,n,ha,i*6)}for(let e=0;e<6;e++)ga[42+e]=ha[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)ga[t+e]=Math.min(ha[t+e],ga[n+e]),ga[t+e+3]=Math.max(ha[t+e+3],ga[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=ma[n];if(d!==0)for(let e=0;e<3;e++)t===0?(_a[e]=ha[u+e],_a[e+3]=ha[u+e+3]):(_a[e]=Math.min(_a[e],ha[u+e]),_a[e+3]=Math.max(_a[e+3],ha[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=ra(_a)/a);let m=i-t;m!==0&&(p=Sa(ga,u+6)/a);let h=1+Ji*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function wa(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function Ta(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var Ea=2**32,Da=new Float32Array(6),Oa=new Float32Array(6);function ka(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return da(t,n,r,Da,Oa),C(n,r,0),h.slice(0,y*32);function x(e){d&&d((e-a.offset)/a.count)}function S(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=Yi,x(t+n)}function C(e,n,r){let i=y++,a=i*8;g.set(Da,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){S(a,e,n);return}let f=Ca(Da,Oa,t,e,n,u),h=f.axis===-1?-1:Ta(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){S(a,e,n);return}f.axis=Math.max(0,ta(Da)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;da(t,e,v,Da,Oa),C(e,v,r+1);let x=y-i;if(x>Ea)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=x;let w=n-v;da(t,h,w,Da,Oa),C(h,w,r+1)}}function Aa(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>ka(e,o,n.offset,n.count,t,a))}var ja=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},X=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Ma,Na,Pa=[],Fa=new ja(()=>new Ht);function Ia(e,t,n,r,i,a){Ma=Fa.getPrimitive(),Na=Fa.getPrimitive(),Pa.push(Ma,Na),X.setBuffer(e._roots[t]);let o=La(0,e.geometry,n,r,i,a);X.clearBuffer(),Fa.releasePrimitive(Ma),Fa.releasePrimitive(Na),Pa.pop(),Pa.pop();let s=Pa.length;return s>0&&(Na=Pa[s-1],Ma=Pa[s-2]),o}function La(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(ia(u,c)){let t=aa(e,l),n=oa(u,c);return ea(ua(e),s,Ma),r(t,n,!1,o,a+e/8,Ma)}{let u=sa(e),d=ca(e,l),f=u,p=d,m,h,g,_;if(i&&(g=Ma,_=Na,ea(ua(f),s,g),ea(ua(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=Ma,ea(ua(f),s,g));let v=ia(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&La(f,t,n,r,i,a,o+1);if(b)return!0;_=Na,ea(ua(p),s,_);let x=ia(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&La(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=X,r=e*2;for(;!ia(r,t);)e=sa(e),r=e*2;return aa(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=X,r=e*2;for(;!ia(r,t);)e=ca(e,n),r=e*2;return aa(e,n)+oa(r,t)}}}var Ra=new X.constructor,za=new X.constructor,Ba=new ja(()=>new Ht),Va=new Ht,Ha=new Ht,Ua=new Ht,Wa=new Ht,Ga=!1;function Ka(e,t,n,r){if(Ga)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);Ga=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new ht().copy(n).invert();for(let e=0,t=i.length;e<t;e++){Ra.setBuffer(i[e]),c=0;let t=Ba.getPrimitive();ea(ua(0),Ra.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(za.setBuffer(a[e]),o=qa(0,0,n,l,r,s,c,0,0,t),za.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(Ba.releasePrimitive(t),Ra.clearBuffer(),s+=i[e].byteLength/32,o)break}return Ga=!1,o}function qa(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=za,f=Ra):(d=Ra,f=za);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=ia(y,h),S=ia(b,v),C=!1;if(S&&x)C=u?i(aa(t,_),oa(t*2,v),aa(e,m),oa(e*2,h),c,o+t/8,s,a+e/8):i(aa(e,m),oa(e*2,h),aa(t,_),oa(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=Ba.getPrimitive();ea(ua(t),g,l),l.applyMatrix4(n);let d=sa(e),f=ca(e,m);ea(ua(d),p,Va),ea(ua(f),p,Ha);let h=l.intersectsBox(Va),_=l.intersectsBox(Ha);C=h&&qa(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&qa(t,f,r,n,i,o,a,c,s+1,l,!u),Ba.releasePrimitive(l)}else{let d=sa(t),f=ca(t,_);ea(ua(d),g,Ua),ea(ua(f),g,Wa);let h=l.intersectsBox(Ua),v=l.intersectsBox(Wa);if(h&&v)C=qa(e,d,n,r,i,a,o,s,c+1,l,u)||qa(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=qa(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=Ba.getPrimitive();t.copy(Ua).applyMatrix4(n);let l=sa(e),f=ca(e,m);ea(ua(l),p,Va),ea(ua(f),p,Ha);let h=t.intersectsBox(Va),g=t.intersectsBox(Ha);C=h&&qa(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&qa(d,f,r,n,i,o,a,c,s+1,t,!u),Ba.releasePrimitive(t)}}else if(v){if(x)C=qa(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=Ba.getPrimitive();t.copy(Wa).applyMatrix4(n);let l=sa(e),d=ca(e,m);ea(ua(l),p,Va),ea(ua(d),p,Ha);let h=t.intersectsBox(Va),g=t.intersectsBox(Ha);C=h&&qa(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&qa(f,d,r,n,i,o,a,c,s+1,t,!u),Ba.releasePrimitive(t)}}}return C}var Ja=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!ia(r,n);)e=sa(e),r=e*2;return aa(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!ia(r,n);)e=ca(e,t),r=e*2;return aa(e,t)+oa(r,n)};let i=(e,r,a)=>{let o=ia(r*2,n);if(!e(a,o,r)&&!o){let n=sa(r),o=ca(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=la(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},Ya=`0.10.0`,Xa=new Ht,Za=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=Ya);var Qa=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...$i,...e},Aa(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,Za,0);let[e,t,r,u,d,f]=Za;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,Za,0);let[e,t,a,o,s,c]=Za,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*Zi,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*Zi,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*Zi}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;t=new Uint32Array(new e(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;ia(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){Ja.setBVH(this,t),Ja.traverse(e),Ja.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(ia(n,i)){let e=aa(t,r),o=oa(n,i);this.writePrimitiveRangeBounds(e,o,Za,0),a.set(Za,t)}else{let e=sa(t),n=ca(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{ea(0,new Float32Array(t),Xa),e.union(Xa)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=Ia(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return Ka(this,e,t,r)}};function $a(){return typeof SharedArrayBuffer<`u`}function eo(e){return e.index?e.index.count:e.attributes.position.count}function to(e){return eo(e)/3}function no(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function ro(e,t){if(!e.index){let n=e.attributes.position.count,r=no(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new q(r,1));for(let e=0;e<n;e++)r[e]=e}}function io(e,t,n){let r=eo(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function ao(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function oo(e,t,n){let r=io(e,t,n),i=ao(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=eo(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function so(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var co=class extends Qa{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!$a())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...$i,...t},t[Qi]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=so(oo(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else ro(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ht))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:oo(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},lo=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};lo.prototype.setFromBox=(function(){let e=new G;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var uo=(function(){let e=new G,t=new G,n=new G;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),fo=(function(){let e=new ut,t=new G,n=new G;return function(r,i,a,o){uo(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),po=(function(){let e=new G,t=new G,n=new Tt,r=new W;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),mo=[`x`,`y`,`z`],ho=1e-15,go=ho*ho;function _o(e){return Math.abs(e)<ho}var vo=class extends ct{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new G),this.satBounds=[,,,,].fill().map(()=>new lo),this.points=[this.a,this.b,this.c],this.plane=new Tt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new W,this.needsUpdate=!0}intersectsSphere(e){return po(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<ho?h<ho||g<ho?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<ho?g<ho?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<ho&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};vo.prototype.closestPointToSegment=(function(){let e=new G,t=new G,n=new W;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),fo(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),vo.prototype.intersectsTriangle=(function(){let e=new vo,t=new lo,n=new lo,r=new G,i=new G,a=new G,o=new G,s=new W,c=new W,l=new G,u=new ut,d=new ut;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return _o(o)?_o(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):_o(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return _o(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<go&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(_o(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:_o(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<go&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);_o(g)&&(g=0),_o(_)&&(_=0),_o(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);_o(S)&&(S=0),_o(C)&&(C=0),_o(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let j=mo[O],M=this.a[j],N=this.b[j],P=this.c[j],F=t.a[j],ee=t.b[j],te=t.c[j];if(m(this,M,N,P,b,x,g,_,y,u,s)||m(t,F,ee,te,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),vo.prototype.distanceToPoint=(function(){let e=new G;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),vo.prototype.distanceToTriangle=(function(){let e=new G,t=new G,n=[`a`,`b`,`c`],r=new W,i=new W;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),fo(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var yo=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new G,this.max=new G,this.matrix=new ht,this.invMatrix=new ht,this.points=Array(8).fill().map(()=>new G),this.satAxes=[,,,].fill().map(()=>new G),this.satBounds=[,,,].fill().map(()=>new lo),this.alignedSatBounds=[,,,].fill().map(()=>new lo),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};yo.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),yo.prototype.intersectsBox=(function(){let e=new lo;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),yo.prototype.intersectsTriangle=(function(){let e=new vo,t=[,,,],n=new lo,r=new lo,i=new G;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),yo.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),yo.prototype.distanceToPoint=(function(){let e=new G;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),yo.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new W),n=Array(12).fill().map(()=>new W),r=new G,i=new G;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];fo(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();var bo=new class extends ja{constructor(){super(()=>new vo)}},xo=new G,So=new G;function Co(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(xo.copy(t).clamp(e.min,e.max),xo.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,xo);let r=t.distanceToSquared(xo);return r<s&&(So.copy(xo),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(So):n.point=So.clone(),n.distance=l,n.faceIndex=c,n}var wo=!0,To=new G,Eo=new G,Do=new G,Oo=new ut,ko=new ut,Ao=new ut,jo=new G,Mo=new G,No=new G,Po=new G;function Fo(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function Io(e,t,n,r,i,a,o,s,c,l,u){To.fromBufferAttribute(t,a),Eo.fromBufferAttribute(t,o),Do.fromBufferAttribute(t,s);let d=Fo(e,To,Eo,Do,Po,c,l,u);if(d){if(r){Oo.fromBufferAttribute(r,a),ko.fromBufferAttribute(r,o),Ao.fromBufferAttribute(r,s),d.uv=new ut;let e=ct.getInterpolation(Po,To,Eo,Do,Oo,ko,Ao,d.uv);wo||(d.uv=e)}if(i){Oo.fromBufferAttribute(i,a),ko.fromBufferAttribute(i,o),Ao.fromBufferAttribute(i,s),d.uv1=new ut;let e=ct.getInterpolation(Po,To,Eo,Do,Oo,ko,Ao,d.uv1);wo||(d.uv1=e)}if(n){jo.fromBufferAttribute(n,a),Mo.fromBufferAttribute(n,o),No.fromBufferAttribute(n,s),d.normal=new G;let t=ct.getInterpolation(Po,To,Eo,Do,jo,Mo,No,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),wo||(d.normal=t)}let t={a,b:o,c:s,normal:new G,materialIndex:0};if(ct.getNormal(To,Eo,Do,t.normal),d.face=t,d.faceIndex=a,wo){let e=new G;ct.getBarycoord(Po,To,Eo,Do,e),d.barycoord=e}}return d}function Lo(e){return e&&e.isMaterial?e.side:e}function Ro(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=Lo(t[v]),s=Io(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=Lo(t),s=Io(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function zo(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function Bo(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)Ro(c,t,n,e,a,o,s)}function Vo(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=Ro(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function Ho(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,zo(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Uo(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(ia(l,s)){let t=aa(e,o),n=oa(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=sa(e),i=ca(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function Wo(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function Go(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)Ro(c,t,n,l?l[e]:e,a,o,s)}function Ko(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=Ro(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function qo(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),zo(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Jo(e,t,n,r,i,a,o){X.setBuffer(e._roots[t]),Wo(0,X.float32Array,r,a,o)&&Yo(0,e,n,r,i,a,o),X.clearBuffer()}function Yo(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(ia(u,c))Bo(t,n,r,aa(e,l),oa(u,c),i,a,o);else{let c=sa(e);Wo(c,s,r,a,o)&&Yo(c,t,n,r,i,a,o);let u=ca(e,l);Wo(u,s,r,a,o)&&Yo(u,t,n,r,i,a,o)}}var Xo=[`x`,`y`,`z`];function Zo(e,t,n,r,i,a){X.setBuffer(e._roots[t]);let o=null;return Wo(0,X.float32Array,r,i,a)&&(o=Qo(0,e,n,r,i,a)),X.clearBuffer(),o}function Qo(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=X,l=e*2;if(ia(l,s))return Vo(t,n,r,aa(e,c),oa(l,s),i,a);{let s=la(e,c),l=Xo[s],u=r.direction[l]>=0,d,f;u?(d=sa(e),f=ca(e,c)):(d=ca(e,c),f=sa(e));let p=Wo(d,o,r,i,a)?Qo(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Wo(f,o,r,i,a)?Qo(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var $o=new Ht,es=new vo,ts=new vo,ns=new ht,rs=new yo,is=new yo;function as(e,t,n,r){X.setBuffer(e._roots[t]);let i=os(0,e,n,r);return X.clearBuffer(),i}function os(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=X,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),rs.set(n.boundingBox.min,n.boundingBox.max,r),i=rs),ia(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=aa(e,s),m=oa(c,o);if(ns.copy(r).invert(),n.boundsTree)return ea(ua(e),a,is),is.matrix.copy(ns),is.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>is.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(zo(ts,t,l,u),ts.needsUpdate=!0,e.intersectsTriangle(ts))return!0;return!1}});{let e=to(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){zo(es,t,l,u),es.a.applyMatrix4(ns),es.b.applyMatrix4(ns),es.c.applyMatrix4(ns),es.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(zo(ts,t,d,f),ts.needsUpdate=!0,es.intersectsTriangle(ts))return!0}}}else{let o=sa(e),c=ca(e,s);return ea(ua(o),a,$o),!!(i.intersectsBox($o)&&os(o,t,n,r,i)||(ea(ua(c),a,$o),i.intersectsBox($o)&&os(c,t,n,r,i)))}}var ss=new ht,cs=new yo,ls=new yo,us=new G,ds=new G,fs=new G,ps=new G;function ms(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),cs.set(t.boundingBox.min,t.boundingBox.max,n),cs.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=bo.getPrimitive(),p=bo.getPrimitive(),m=us,h=ds,g=null,_=null;i&&(g=fs,_=ps);let v=1/0,y=null,b=null;return ss.copy(n).invert(),ls.matrix.copy(ss),e.shapecast({boundsTraverseOrder:e=>cs.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(ls.min.copy(e.min),ls.max.copy(e.max),ls.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>ls.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){zo(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){zo(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=to(t);for(let t=0,o=i;t<o;t++){zo(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){zo(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),bo.releasePrimitive(f),bo.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(ss),h.applyMatrix4(ss),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function hs(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(ia(u,s)){let t=aa(n,o),a=oa(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=sa(n),r=ca(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function gs(e,t,n,r,i,a,o){X.setBuffer(e._roots[t]),Wo(0,X.float32Array,r,a,o)&&_s(0,e,n,r,i,a,o),X.clearBuffer()}function _s(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(ia(u,c))Go(t,n,r,aa(e,l),oa(u,c),i,a,o);else{let c=sa(e);Wo(c,s,r,a,o)&&_s(c,t,n,r,i,a,o);let u=ca(e,l);Wo(u,s,r,a,o)&&_s(u,t,n,r,i,a,o)}}var vs=[`x`,`y`,`z`];function ys(e,t,n,r,i,a){X.setBuffer(e._roots[t]);let o=null;return Wo(0,X.float32Array,r,i,a)&&(o=bs(0,e,n,r,i,a)),X.clearBuffer(),o}function bs(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=X,l=e*2;if(ia(l,s))return Ko(t,n,r,aa(e,c),oa(l,s),i,a);{let s=la(e,c),l=vs[s],u=r.direction[l]>=0,d,f;u?(d=sa(e),f=ca(e,c)):(d=ca(e,c),f=sa(e));let p=Wo(d,o,r,i,a)?bs(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Wo(f,o,r,i,a)?bs(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var xs=new Ht,Ss=new vo,Cs=new vo,ws=new ht,Ts=new yo,Es=new yo;function Ds(e,t,n,r){X.setBuffer(e._roots[t]);let i=Os(0,e,n,r);return X.clearBuffer(),i}function Os(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=X,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),Ts.set(n.boundingBox.min,n.boundingBox.max,r),i=Ts),ia(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=aa(e,s),m=oa(c,o);if(ws.copy(r).invert(),n.boundsTree)return ea(ua(e),a,Es),Es.matrix.copy(ws),Es.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Es.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(zo(Cs,3*t.resolveTriangleIndex(n),l,u),Cs.needsUpdate=!0,e.intersectsTriangle(Cs))return!0;return!1}});{let e=to(n);for(let n=p,r=m+p;n<r;n++){zo(Ss,3*t.resolveTriangleIndex(n),l,u),Ss.a.applyMatrix4(ws),Ss.b.applyMatrix4(ws),Ss.c.applyMatrix4(ws),Ss.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(zo(Cs,t,d,f),Cs.needsUpdate=!0,Ss.intersectsTriangle(Cs))return!0}}}else{let o=sa(e),c=ca(e,s);return ea(ua(o),a,xs),!!(i.intersectsBox(xs)&&Os(o,t,n,r,i)||(ea(ua(c),a,xs),i.intersectsBox(xs)&&Os(c,t,n,r,i)))}}var ks=new ht,As=new yo,js=new yo,Ms=new G,Ns=new G,Ps=new G,Fs=new G;function Is(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),As.set(t.boundingBox.min,t.boundingBox.max,n),As.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=bo.getPrimitive(),p=bo.getPrimitive(),m=Ms,h=Ns,g=null,_=null;i&&(g=Ps,_=Fs);let v=1/0,y=null,b=null;return ks.copy(n).invert(),js.matrix.copy(ks),e.shapecast({boundsTraverseOrder:e=>As.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(js.min.copy(e.min),js.max.copy(e.max),js.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>js.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);zo(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);zo(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=to(t);for(let t=0,s=o;t<s;t++){zo(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);zo(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),bo.releasePrimitive(f),bo.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(ks),h.applyMatrix4(ks),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Ls(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var Rs=new yo,zs=new bn,Bs=new G,Vs=new ht,Hs=new G,Us=[`getX`,`getY`,`getZ`],Ws=class e extends co{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[Qi]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new q(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;ia(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[Us[e]](c),i=a[Us[e]](l),o=a[Us[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*Zi}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;Vs.copy(e.matrixWorld).invert(),zs.copy(t.ray).applyMatrix4(Vs),Hs.setFromMatrixScale(e.matrixWorld),Bs.copy(zs.direction).multiply(Hs);let i=Bs.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(zs,r,a,o);i=Ls(i,e,t),i&&n.push(i)}else{let i=this.raycast(zs,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=Ls(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?hs:Uo)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?gs:Jo;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?ys:Zo;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?Ds:as;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=bo.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?qo:Ho});return bo.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=bo.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=bo.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);zo(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(zo(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return Rs.set(e.min,e.max,t),Rs.needsUpdate=!0,this.shapecast({intersectsBounds:e=>Rs.intersectsBox(e),intersectsTriangle:e=>Rs.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?Is:ms)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return Co(this,e,t,n,r)}};function Gs(e){switch(e){case 1:return`R`;case 2:return`RG`;case 3:return`RGBA`;case 4:return`RGBA`}throw Error()}function Ks(e){switch(e){case 1:return sn;case 2:return zt;case 3:return vn;case 4:return vn}}function qs(e){switch(e){case 1:return Cn;case 2:return pn;case 3:return en;case 4:return en}}var Js=class extends wn{constructor(){super(),this.minFilter=_t,this.magFilter=_t,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,n=e.itemSize,r=e.count;if(t!==null){if(n*r%t!==0)throw Error(`VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.`);e.itemSize=t,e.count=r*n/t}let i=e.itemSize,a=e.count,o=e.normalized,s=e.array.constructor,c=s.BYTES_PER_ELEMENT,l=this._forcedType,u=i;if(l===null)switch(s){case Float32Array:l=En;break;case Uint8Array:case Uint16Array:case Uint32Array:l=At;break;case Int8Array:case Int16Array:case Int32Array:l=it}let d,f,p,m,h=Gs(i);switch(l){case En:p=1,f=Ks(i),o&&c===1?(m=s,h+=`8`,s===Uint8Array?d=Dn:(d=qt,h+=`_SNORM`)):(m=Float32Array,h+=`32F`,d=En);break;case it:h+=c*8+`I`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=qs(i),c===1?(m=Int8Array,d=qt):c===2?(m=Int16Array,d=Tn):(m=Int32Array,d=it);break;case At:h+=c*8+`UI`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=qs(i),c===1?(m=Uint8Array,d=Dn):c===2?(m=Uint16Array,d=ft):(m=Uint32Array,d=At)}u===3&&(f===1023||f===1033)&&(u=4);let g=Math.ceil(Math.sqrt(a))||1,_=u*g*g,v=new m(_),y=e.normalized;e.normalized=!1;for(let t=0;t<a;t++){let n=u*t;v[n]=e.getX(t)/p,i>=2&&(v[n+1]=e.getY(t)/p),i>=3&&(v[n+2]=e.getZ(t)/p,u===4&&(v[n+3]=1)),i>=4&&(v[n+3]=e.getW(t)/p)}e.normalized=y,this.internalFormat=h,this.format=f,this.type=d,this.image.width=g,this.image.height=g,this.image.data=v,this.needsUpdate=!0,this.dispose(),e.itemSize=n,e.count=r}},Ys=class extends Js{constructor(){super(),this._forcedType=At}},Xs=class extends Js{constructor(){super(),this._forcedType=En}},Zs=class{constructor(){this.index=new Ys,this.position=new Xs,this.bvhBounds=new wn,this.bvhContents=new wn,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if($s(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let n=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length){if(t.index)this._cachedIndexAttr=t.index.clone();else{let e=no(eo(t));this._cachedIndexAttr=new q(e,1,!1)}}Qs(t,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:n,bvhContents:r}=this;e&&e.dispose(),t&&t.dispose(),n&&n.dispose(),r&&r.dispose()}};function Qs(e,t,n){let r=n.array,i=e.index?e.index.array:null;for(let e=0,n=t.length;e<n;e++){let n=3*e,a=3*t[e];for(let e=0;e<3;e++)r[n+e]=i?i[a+e]:a+e}}function $s(e,t,n){let r=e._roots;if(r.length!==1)throw Error(`MeshBVHUniformStruct: Multi-root BVHs not supported.`);let i=r[0],a=new Uint16Array(i),o=new Uint32Array(i),s=new Float32Array(i),c=i.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),u=new Float32Array(4*l*l),d=Math.ceil(Math.sqrt(c)),f=new Uint32Array(2*d*d);for(let e=0;e<c;e++){let t=e*32/4,n=t*2,r=ua(t);for(let t=0;t<3;t++)u[8*e+0+t]=s[r+0+t],u[8*e+4+t]=s[r+3+t];if(ia(n,a)){let r=oa(n,a),i=aa(t,o),s=Xi|r;f[e*2+0]=s,f[e*2+1]=i}else{let n=o[t+6],r=la(t,o);f[e*2+0]=r,f[e*2+1]=n}}t.image.data=u,t.image.width=l,t.image.height=l,t.format=vn,t.type=En,t.internalFormat=`RGBA32F`,t.minFilter=_t,t.magFilter=_t,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),n.image.data=f,n.image.width=d,n.image.height=d,n.format=pn,n.type=At,n.internalFormat=`RG32UI`,n.minFilter=_t,n.magFilter=_t,n.generateMipmaps=!1,n.needsUpdate=!0,n.dispose()}var ec=`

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
`,tc=`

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
`,nc=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;function rc(e,t,n=0){if(e.isInterleavedBufferAttribute){let r=e.itemSize;for(let i=0,a=e.count;i<a;i++){let a=i+n;t.setX(a,e.getX(i)),r>=2&&t.setY(a,e.getY(i)),r>=3&&t.setZ(a,e.getZ(i)),r>=4&&t.setW(a,e.getW(i))}}else{let r=t.array,i=r.constructor,a=r.BYTES_PER_ELEMENT*e.itemSize*n;new i(r.buffer,a,e.array.length).set(e.array)}}function ic(e,t=null){let n=e.array.constructor,r=e.normalized,i=e.itemSize,a=t===null?e.count:t;return new q(new n(i*a),i,r)}function ac(e,t){if(!e&&!t)return!0;if(!!e!=!!t)return!1;let n=e.count===t.count,r=e.normalized===t.normalized,i=e.array.constructor===t.array.constructor,a=e.itemSize===t.itemSize;return!(!n||!r||!i||!a)}function oc(e){let t=e[0].index!==null,n=new Set(Object.keys(e[0].attributes));if(!e[0].getAttribute(`position`))throw Error(`StaticGeometryGenerator: position attribute is required.`);for(let r=0;r<e.length;++r){let i=e[r],a=0;if(t!==(i.index!==null))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`);for(let e in i.attributes){if(!n.has(e))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`);a++}if(a!==n.size)throw Error(`StaticGeometryGenerator: All geometries must have the same number of attributes.`)}}function sc(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getIndex().count;return t}function cc(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getAttribute(`position`).count;return t}function lc(e,t,n){e.index&&e.index.count!==t&&e.setIndex(null);let r=e.attributes;for(let t in r)r[t].count!==n&&e.deleteAttribute(t)}function uc(e,t={},n=new Wt){let{useGroups:r=!1,forceUpdate:i=!1,skipAssigningAttributes:a=[],overwriteIndex:o=!0}=t;oc(e);let s=e[0].index!==null,c=s?sc(e):-1,l=cc(e);if(lc(n,c,l),r){let t=0;for(let r=0,i=e.length;r<i;r++){let i=e[r],a;a=s?i.getIndex().count:i.getAttribute(`position`).count,n.addGroup(t,a,r),t+=a}}if(s){let t=!1;if(n.index||(n.setIndex(new q(new Uint32Array(c),1,!1)),t=!0),t||o){let r=0,o=0,s=n.getIndex();for(let n=0,c=e.length;n<c;n++){let c=e[n],l=c.getIndex();if(i||t||!a[n])for(let e=0;e<l.count;++e)s.setX(r+e,l.getX(e)+o);r+=l.count,o+=c.getAttribute(`position`).count}}}let u=Object.keys(e[0].attributes);for(let t=0,r=u.length;t<r;t++){let r=!1,o=u[t];if(!n.getAttribute(o)){let t=e[0].getAttribute(o);n.setAttribute(o,ic(t,l)),r=!0}let s=0,c=n.getAttribute(o);for(let t=0,n=e.length;t<n;t++){let n=e[t],l=!i&&!r&&a[t],u=n.getAttribute(o);if(!l){if(o===`color`&&c.itemSize!==u.itemSize)for(let e=s,t=u.count;e<t;e++)u.setXYZW(e,c.getX(e),c.getY(e),c.getZ(e),1);else rc(u,c,s)}s+=u.count}}}function dc(e,t,n){let r=e.index,i=e.attributes.position.count,a=r?r.count:i,o=e.groups;o.length===0&&(o=[{count:a,start:0,materialIndex:0}]);let s=e.getAttribute(`materialIndex`);if(!s||s.count!==i){let t;t=n.length<=255?new Uint8Array(i):new Uint16Array(i),s=new q(t,1,!1),e.deleteAttribute(`materialIndex`),e.setAttribute(`materialIndex`,s)}let c=s.array;for(let e=0;e<o.length;e++){let i=o[e],s=i.start,l=i.count,u=Math.min(l,a-s),d=Array.isArray(t)?t[i.materialIndex]:t,f=n.indexOf(d);for(let e=0;e<u;e++){let t=s+e;r&&(t=r.getX(t)),c[t]=f}}}function fc(e,t){if(!e.index){let t=e.attributes.position.count,n=Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(n)}if(!e.attributes.normal&&t&&t.includes(`normal`)&&e.computeVertexNormals(),!e.attributes.uv&&t&&t.includes(`uv`)){let t=e.attributes.position.count;e.setAttribute(`uv`,new q(new Float32Array(t*2),2,!1))}if(!e.attributes.uv2&&t&&t.includes(`uv2`)){let t=e.attributes.position.count;e.setAttribute(`uv2`,new q(new Float32Array(t*2),2,!1))}if(!e.attributes.tangent&&t&&t.includes(`tangent`)){if(e.attributes.uv&&e.attributes.normal)e.computeTangents();else{let t=e.attributes.position.count;e.setAttribute(`tangent`,new q(new Float32Array(t*4),4,!1))}}if(!e.attributes.color&&t&&t.includes(`color`)){let t=e.attributes.position.count,n=new Float32Array(t*4);n.fill(1),e.setAttribute(`color`,new q(n,4))}}function pc(e){let t=0;if(e.byteLength!==0){let n=new Uint8Array(e);for(let r=0;r<e.byteLength;r++){let e=n[r];t=(t<<5)-t+e,t|=0}}return t}function mc(e){let t=e.uuid,n=Object.values(e.attributes);e.index&&(n.push(e.index),t+=`index|${e.index.version}`);let r=Object.keys(n).sort();for(let e of r){let r=n[e];t+=`${e}_${r.version}|`}return t}function hc(e){let t=e.skeleton;return t?(t.boneTexture||t.computeBoneTexture(),`${pc(t.boneTexture.image.data.buffer)}_${t.boneTexture.uuid}`):null}var gc=class{constructor(e=null){this.matrixWorld=new ht,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=mc(t),this.primitiveCount=n,this.skeletonHash=hc(e)}didChange(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===mc(t)&&this.skeletonHash===hc(e)&&this.primitiveCount===n)}},_c=new G,vc=new G,yc=new G,bc=new an,xc=new G,Sc=new G,Cc=new an,wc=new an,Tc=new ht,Ec=new ht;function Dc(e,t,n){let r=e.skeleton,i=e.geometry,a=r.bones,o=r.boneInverses;Cc.fromBufferAttribute(i.attributes.skinIndex,t),wc.fromBufferAttribute(i.attributes.skinWeight,t),Tc.elements.fill(0);for(let e=0;e<4;e++){let t=wc.getComponent(e);if(t!==0){let n=Cc.getComponent(e);Ec.multiplyMatrices(a[n].matrixWorld,o[n]),kc(Tc,Ec,t)}}return Tc.multiply(e.bindMatrix).premultiply(e.bindMatrixInverse),n.transformDirection(Tc),n}function Oc(e,t,n,r,i){xc.set(0,0,0);for(let a=0,o=e.length;a<o;a++){let o=t[a],s=e[a];o!==0&&(Sc.fromBufferAttribute(s,r),n?xc.addScaledVector(Sc,o):xc.addScaledVector(Sc.sub(i),o))}i.add(xc)}function kc(e,t,n){let r=e.elements,i=t.elements;for(let e=0,t=i.length;e<t;e++)r[e]+=i[e]*n}function Ac(e){let{index:t,attributes:n}=e;if(t)for(let e=0,n=t.count;e<n;e+=3){let n=t.getX(e),r=t.getX(e+2);t.setX(e,r),t.setX(e+2,n)}else for(let e in n){let t=n[e],r=t.itemSize;for(let e=0,n=t.count;e<n;e+=3)for(let n=0;n<r;n++){let r=t.getComponent(e,n),i=t.getComponent(e+2,n);t.setComponent(e,n,i),t.setComponent(e+2,n,r)}}return e}function jc(e,t={},n=new Wt){t={applyWorldTransforms:!0,attributes:[],...t};let r=e.geometry,i=t.applyWorldTransforms,a=t.attributes.includes(`normal`),o=t.attributes.includes(`tangent`),s=r.attributes,c=n.attributes;for(let e in n.attributes)t.attributes.includes(e)&&e in r.attributes||n.deleteAttribute(e);!n.index&&r.index&&(n.index=r.index.clone()),c.position||n.setAttribute(`position`,ic(s.position)),a&&!c.normal&&s.normal&&n.setAttribute(`normal`,ic(s.normal)),o&&!c.tangent&&s.tangent&&n.setAttribute(`tangent`,ic(s.tangent)),ac(r.index,n.index),ac(s.position,c.position),a&&ac(s.normal,c.normal),o&&ac(s.tangent,c.tangent);let l=s.position,u=a?s.normal:null,d=o?s.tangent:null,f=r.morphAttributes.position,p=r.morphAttributes.normal,m=r.morphAttributes.tangent,h=r.morphTargetsRelative,g=e.morphTargetInfluences,_=new jt;_.getNormalMatrix(e.matrixWorld),r.index&&n.index.array.set(r.index.array);for(let t=0,n=s.position.count;t<n;t++)_c.fromBufferAttribute(l,t),u&&vc.fromBufferAttribute(u,t),d&&(bc.fromBufferAttribute(d,t),yc.fromBufferAttribute(d,t)),g&&(f&&Oc(f,g,h,t,_c),p&&Oc(p,g,h,t,vc),m&&Oc(m,g,h,t,yc)),e.isSkinnedMesh&&(e.applyBoneTransform(t,_c),u&&Dc(e,t,vc),d&&Dc(e,t,yc)),i&&_c.applyMatrix4(e.matrixWorld),c.position.setXYZ(t,_c.x,_c.y,_c.z),u&&(i&&vc.applyNormalMatrix(_),c.normal.setXYZ(t,vc.x,vc.y,vc.z)),d&&(i&&yc.transformDirection(e.matrixWorld),c.tangent.setXYZW(t,yc.x,yc.y,yc.z,bc.w));for(let e in t.attributes){let r=t.attributes[e];r!==`position`&&r!==`tangent`&&r!==`normal`&&r in s&&(c[r]||n.setAttribute(r,ic(s[r])),ac(s[r],c[r]),rc(s[r],c[r]))}return e.matrixWorld.determinant()<0&&Ac(n),n}var Mc=class extends Wt{constructor(){super(),this.version=0,this.hash=null,this._diff=new gc}isCompatible(e,t){let n=e.geometry;for(let e=0;e<t.length;e++){let r=t[e],i=n.attributes[r],a=this.attributes[r];if(i&&!ac(i,a))return!1}return!0}updateFrom(e,t){let n=this._diff;return n.didChange(e)?(jc(e,t,this),n.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};function Nc(e,t){for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(e=>{e.isMesh&&t(e)})}function Pc(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];Array.isArray(r.material)?t.push(...r.material):t.push(r.material)}return t}function Fc(e,t,n){if(e.length===0){t.setIndex(null);let e=t.attributes;for(let n in e)t.deleteAttribute(n);for(let e in n.attributes)t.setAttribute(n.attributes[e],new q(new Float32Array,4,!1))}else uc(e,n,t);for(let e in t.attributes)t.attributes[e].needsUpdate=!0}var Ic=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=[`position`,`normal`,`color`,`tangent`,`uv`,`uv2`],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new Mt,t=new Wt;t.setAttribute(`position`,new q(new Float32Array(9),3)),this._dummyMesh=new K(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return Nc(this.objects,t=>{e.push(t)}),e.sort((e,t)=>e.uuid>t.uuid?1:e.uuid<t.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),n=new Set(e.keys()),r={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.uuid;n.delete(o);let s=e.get(o);s&&s.isCompatible(a,this.attributes)||(s&&s.dispose(),s=new Mc,e.set(o,s)),s.updateFrom(a,r)&&this.generateMissingAttributes&&fc(s,this.attributes)}n.forEach(t=>{e.delete(t)})}setObjects(e){this.objects=Array.isArray(e)?[...e]:[e]}generate(e=new Wt){let{useGroups:t,overwriteIndex:n,_intermediateGeometry:r,_geometryMergeSets:i}=this,a=this._getMeshes(),o=[],s=[],c=i.get(e)||[];this._updateIntermediateGeometries();let l=!1;a.length!==c.length&&(l=!0);for(let e=0,t=a.length;e<t;e++){let t=a[e],n=r.get(t.uuid);s.push(n);let i=c[e];!i||i.uuid!==n.uuid?(o.push(!1),l=!0):i.version===n.version?o.push(!0):o.push(!1)}Fc(s,e,{useGroups:t,forceUpdate:l,skipAssigningAttributes:o,overwriteIndex:n}),l&&e.dispose(),i.set(e,s.map(e=>({version:e.version,uuid:e.uuid})));let u=0;return l?u=2:o.includes(!1)&&(u=1),{changeType:u,materials:Pc(a),geometry:e}}};function Lc(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return Array.from(t)}function Rc(e){let t=[],n=new Set;for(let r=0,i=e.length;r<i;r++)e[r].traverse(e=>{e.visible&&(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight)&&(t.push(e),e.iesMap&&n.add(e.iesMap))});return{lights:t,iesTextures:Array.from(n).sort((e,t)=>e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0)}}var zc=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=[`position`,`normal`,`tangent`,`color`,`uv`,`uv2`],this.generateBVH=!0,this.bvh=null,this.geometry=new Wt,this.staticGeometryGenerator=new Ic(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw Error(`PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.`);if(this.bvh instanceof Promise)return this._pendingGenerate||=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:n,attributes:r}=this,i=t.objects;t.attributes=r,i.forEach(e=>{e.traverse(e=>{e.isSkinnedMesh&&e.skeleton&&e.skeleton.update()})});let a=t.generate(n),o=a.materials,s=a.changeType!==0||this._materialUuids===null||this._materialUuids.length!==o.length;if(!s){for(let e=0,t=o.length;e<t;e++)if(o[e].uuid!==this._materialUuids[e]){s=!0;break}}let c=Lc(o),{lights:l,iesTextures:u}=Rc(i);if(s&&(dc(n,o,o),this._materialUuids=o.map(e=>e.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw Error(`PathTracingSceneGenerator: BVH is already building asynchronously.`);if(a.changeType===2){let t={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this.bvh=this._buildAsync?this._bvhWorker.generate(n,t):new Ws(n,t)}else a.changeType===1&&this.bvh.refit()}return{bvhChanged:a.changeType!==0,bvh:this.bvh,needsMaterialIndexUpdate:s,lights:l,iesTextures:u,geometry:n,materials:o,textures:c,objects:i}}},Bc=new Nt(-1,1,1,-1,0,1),Vc=new class extends Wt{constructor(){super(),this.setAttribute(`position`,new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new st([0,2,0,0,2,0],2))}},Hc=class{constructor(e){this._mesh=new K(Vc,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Bc)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Uc=class extends ln{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:`recompilation`})}constructor(e){super(e);for(let e in this.uniforms)Object.defineProperty(this,e,{get(){return this.uniforms[e].value},set(t){this.uniforms[e].value=t}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}},Wc=class extends Uc{constructor(e){super({blending:0,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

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

				}`}),this.setValues(e)}};function Gc(e=1){let t=`uint`;return e>1&&(t=`uvec`+e),`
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
	`}function Kc(e=1){let t=`uint`,n=`float`,r=``,i=`.r`,a=`1u`;return e>1&&(t=`uvec`+e,n=`vec`+e,r=e+``,e===2?(i=`.rg`,a=`uvec2( 1u, 2u )`):e===3?(i=`.rgb`,a=`uvec3( 1u, 2u, 3u )`):(i=``,a=`uvec4( 1u, 2u, 3u, 4u )`)),`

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
	`}var qc=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${Gc(1)}
	${Gc(2)}
	${Gc(3)}
	${Gc(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,Jc=`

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

`,Yc=`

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

	${Kc(1)}
	${Kc(2)}
	${Kc(3)}
	${Kc(4)}

`,Xc=class extends Uc{constructor(){super({blending:0,uniforms:{resolution:{value:new ut}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${qc}
				${Jc}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Zc=class{generate(e,t=256){let n=new nn(t,t,{type:En,format:vn,minFilter:_t,magFilter:_t,generateMipmaps:!1}),r=e.getRenderTarget();e.setRenderTarget(n);let i=new Hc(new Xc);return i.material.resolution.set(t,t),i.render(e),e.setRenderTarget(r),i.dispose(),n}},Qc=class extends Ft{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}},$c=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Qc?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function el(e){let t=new Uint16Array(e.length);for(let n=0,r=e.length;n<r;++n)t[n]=An.toHalfFloat(e[n]);return t}function tl(e,t,n=0,r=e.length){let i=n,a=n+r-1;for(;i<a;){let n=i+a>>1;e[n]<t?i=n+1:a=n}return i-n}function nl(e,t,n){return .2126*e+.7152*t+.0722*n}function rl(e,t=lt){let n=e.clone();n.source=new Ot({...n.image});let{width:r,height:i,data:a}=n.image,o=a;if(n.type!==t){o=t===1016?new Uint16Array(a.length):new Float32Array(a.length);let e;e=a instanceof Int8Array||a instanceof Int16Array||a instanceof Int32Array?2**(8*a.BYTES_PER_ELEMENT-1)-1:2**(8*a.BYTES_PER_ELEMENT)-1;for(let r=0,i=a.length;r<i;r++){let i=a[r];n.type===1016&&(i=An.fromHalfFloat(a[r])),n.type!==1015&&n.type!==1016&&(i/=e),t===1016&&(o[r]=An.toHalfFloat(i))}n.image.data=o,n.type=t}if(n.flipY){let e=o;o=o.slice();for(let t=0;t<i;t++)for(let n=0;n<r;n++){let a=i-t-1,s=4*(t*r+n),c=4*(a*r+n);o[c+0]=e[s+0],o[c+1]=e[s+1],o[c+2]=e[s+2],o[c+3]=e[s+3]}n.flipY=!1,n.image.data=o}return n}var il=class{constructor(){let e=new wn(el(new Float32Array([0,0,0,0])),1,1);e.type=lt,e.format=vn,e.minFilter=Et,e.magFilter=Et,e.wrapS=Gt,e.wrapT=Gt,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new wn(el(new Float32Array([0,1])),1,2);t.type=lt,t.format=sn,t.minFilter=Et,t.magFilter=Et,t.generateMipmaps=!1,t.needsUpdate=!0;let n=new wn(el(new Float32Array([0,0,1,1])),2,2);n.type=lt,n.format=sn,n.minFilter=Et,n.magFilter=Et,n.generateMipmaps=!1,n.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=n,this.totalSum=0}getPixelWeight(e,t,n){return nl(e,t,n)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=rl(e);t.wrapS=Gt,t.wrapT=cn;let{width:n,height:r,data:i}=t.image,a=new Float32Array(n*r),o=new Float32Array(n*r),s=new Float32Array(r),c=new Float32Array(r),l=0,u=0;for(let e=0;e<r;e++){let t=0;for(let s=0;s<n;s++){let c=e*n+s,u=An.fromHalfFloat(i[4*c+0]),d=An.fromHalfFloat(i[4*c+1]),f=An.fromHalfFloat(i[4*c+2]),p=this.getPixelWeight(u,d,f,e,r);t+=p,l+=p,a[c]=p,o[c]=t}if(t!==0)for(let r=e*n,i=e*n+n;r<i;r++)a[r]/=t,o[r]/=t;u+=t,s[e]=t,c[e]=u}if(u!==0)for(let e=0,t=s.length;e<t;e++)s[e]/=u,c[e]/=u;let d=new Uint16Array(r),f=new Uint16Array(n*r);for(let e=0;e<r;e++){let t=tl(c,(e+1)/r);d[e]=An.toHalfFloat((t+.5)/r)}for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*n+t,i=tl(o,(t+1)/n,e*n,n);f[r]=An.toHalfFloat((i+.5)/n)}this.dispose();let{marginalWeights:p,conditionalWeights:m}=this;p.image={width:r,height:1,data:d},p.needsUpdate=!0,m.image={width:n,height:r,data:f},m.needsUpdate=!0,this.totalSum=l,this.map=t,this.cdfMarginal=c,this.cdfConditional=o}},al=6,ol=11,sl=0,cl=1,ll=2,ul=3,dl=4,fl=new G,pl=new G,ml=new ht,hl=new dn,gl=new G,_l=new G,vl=new G(0,1,0),yl=class{constructor(){let e=new wn(new Float32Array(4),1,1);e.format=vn,e.type=En,e.wrapS=cn,e.wrapT=cn,e.generateMipmaps=!1,e.minFilter=_t,e.magFilter=_t,this.tex=e,this.count=0}updateFrom(e,t=[]){let n=this.tex,r=Math.max(e.length*al,1),i=Math.ceil(Math.sqrt(r));n.image.width!==i&&(n.dispose(),n.image.data=new Float32Array(i*i*4),n.image.width=i,n.image.height=i);let a=n.image.data;for(let n=0,r=e.length;n<r;n++){let r=e[n],i=n*al*4,o=0;for(let e=0;e<24;e++)a[i+e]=0;r.getWorldPosition(pl),a[i+o++]=pl.x,a[i+o++]=pl.y,a[i+o++]=pl.z;let s=sl;if(r.isRectAreaLight&&r.isCircular?s=cl:r.isSpotLight?s=ll:r.isDirectionalLight||r.isSunLight?s=ul:r.isPointLight&&(s=dl),a[i+o++]=s,a[i+o++]=r.color.r,a[i+o++]=r.color.g,a[i+o++]=r.color.b,a[i+o++]=r.intensity,r.getWorldQuaternion(hl),r.isRectAreaLight)fl.set(r.width,0,0).applyQuaternion(hl),a[i+o++]=fl.x,a[i+o++]=fl.y,a[i+o++]=fl.z,o++,pl.set(0,r.height,0).applyQuaternion(hl),a[i+o++]=pl.x,a[i+o++]=pl.y,a[i+o++]=pl.z,a[i+o++]=fl.cross(pl).length()*(r.isCircular?Math.PI/4:1);else if(r.isSpotLight){let e=r.radius||0;gl.setFromMatrixPosition(r.matrixWorld),_l.setFromMatrixPosition(r.target.matrixWorld),ml.lookAt(gl,_l,vl),hl.setFromRotationMatrix(ml),fl.set(1,0,0).applyQuaternion(hl),a[i+o++]=fl.x,a[i+o++]=fl.y,a[i+o++]=fl.z,o++,pl.set(0,1,0).applyQuaternion(hl),a[i+o++]=pl.x,a[i+o++]=pl.y,a[i+o++]=pl.z,a[i+o++]=Math.PI*e*e,a[i+o++]=e,a[i+o++]=r.decay,a[i+o++]=r.distance,a[i+o++]=Math.cos(r.angle),a[i+o++]=Math.cos(r.angle*(1-r.penumbra)),a[i+o++]=r.iesMap?t.indexOf(r.iesMap):-1}else if(r.isPointLight){let e=fl.setFromMatrixPosition(r.matrixWorld);a[i+o++]=e.x,a[i+o++]=e.y,a[i+o++]=e.z,o++,o+=4,o+=1,a[i+o++]=r.decay,a[i+o++]=r.distance}else if(r.isDirectionalLight){let e=fl.setFromMatrixPosition(r.matrixWorld),t=pl.setFromMatrixPosition(r.target.matrixWorld);_l.subVectors(e,t).normalize(),a[i+o++]=_l.x,a[i+o++]=_l.y,a[i+o++]=_l.z}else r.isSunLight&&(_l.setFromMatrixPosition(r.matrixWorld).normalize(),a[i+o++]=_l.x,a[i+o++]=_l.y,a[i+o++]=_l.z);a[i+ol]=+!!r.visibleToCameraRays}this.count=e.length;let o=pc(a.buffer);return this.hash!==o&&(this.hash=o,n.needsUpdate=!0,!0)}};function bl(e,t,n,r,i){if(t>r)throw Error();let a=e.length/t,o=e.constructor.BYTES_PER_ELEMENT*8,s=1;switch(e.constructor){case Uint8Array:case Uint16Array:case Uint32Array:s=2**o-1;break;case Int8Array:case Int16Array:case Int32Array:s=2**(o-1)-1}for(let o=0;o<a;o++){let a=4*o,c=t*o;for(let o=0;o<r;o++)n[i+a+o]=t>=o+1?e[c+o]/s:0}}var xl=class extends It{constructor(){super(),this._textures=[],this.type=En,this.format=vn,this.internalFormat=`RGBA32F`}updateAttribute(e,t){let n=this._textures[e];n.updateFrom(t);let r=n.image,i=this.image;if(r.width!==i.width||r.height!==i.height)throw Error(`FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.`);let{width:a,height:o,data:s}=i,c=a*o*4*e,l=t.itemSize;l===3&&(l=4),bl(n.image.data,l,s,4,c),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,n=e.length;for(let r=0,i=n;r<i;r++)if(e[r].count!==t)throw Error(`FloatAttributeTextureArray: All attributes must have the same item count.`);let r=this._textures;for(;r.length<n;){let e=new Xs;r.push(e)}for(;r.length>n;)r.pop();for(let t=0,i=n;t<i;t++)r[t].updateFrom(e[t]);let i=r[0].image,a=this.image;(i.width!==a.width||i.height!==a.height||i.depth!==n)&&(a.width=i.width,a.height=i.height,a.depth=n,a.data=new Float32Array(a.width*a.height*a.depth*4));let{data:o,width:s,height:c}=a;for(let t=0,i=n;t<i;t++){let n=r[t],i=s*c*4*t,a=e[t].itemSize;a===3&&(a=4),bl(n.image.data,a,o,4,i)}this.dispose(),this.needsUpdate=!0}},Sl=class extends xl{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,n,r){this.setAttributes([e,t,n,r])}};function Cl(e,t){return e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0}function wl(e){return`${e.source.uuid}:${e.colorSpace}`}function Tl(e){let t=new Set,n=[];for(let r=0,i=e.length;r<i;r++){let i=e[r],a=wl(i);t.has(a)||(t.add(a),n.push(i))}return n}function El(e){let t=e.map(e=>e.iesMap||null).filter(e=>e),n=new Set(t);return Array.from(n).sort(Cl)}function Dl(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return Tl(Array.from(t)).sort(Cl)}function Ol(e){let t=[];return e.traverseVisible(e=>{(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight||e.isSunLight)&&t.push(e)}),t.sort(Cl)}var kl=188,Al=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},jl=class extends wn{constructor(){super(new Float32Array(4),1,1),this.format=vn,this.type=En,this.wrapS=cn,this.wrapT=cn,this.minFilter=_t,this.magFilter=_t,this.generateMipmaps=!1,this.features=new Al}updateFrom(e,t){function n(e,t,n=-1){if(t in e&&e[t]){let n=wl(e[t]);return u[n]}return n}function r(e,t,n){return t in e?e[t]:n}function i(e,t,n,r){let i=e[t]&&e[t].isTexture?e[t]:null;if(i){i.matrixAutoUpdate&&i.updateMatrix();let e=i.matrix.elements,t=0;n[r+t++]=e[0],n[r+t++]=e[3],n[r+t++]=e[6],t++,n[r+t++]=e[1],n[r+t++]=e[4],n[r+t++]=e[7],t++}return 8}let a=0,o=e.length*47,s=Math.ceil(Math.sqrt(o))||1,{image:c,features:l}=this,u={};for(let e=0,n=t.length;e<n;e++)u[wl(t[e])]=e;c.width!==s&&(this.dispose(),c.data=new Float32Array(s*s*4),c.width=s,c.height=s);let d=c.data;l.reset();for(let t=0,o=e.length;t<o;t++){let o=e[t];if(o.isFogVolumeMaterial){l.setUsed(`FOG`);for(let e=0;e<kl;e++)d[a+e]=0;d[a+0+0]=o.color.r,d[a+0+1]=o.color.g,d[a+0+2]=o.color.b,d[a+8+3]=r(o,`emissiveIntensity`,0),d[a+12+0]=o.emissive.r,d[a+12+1]=o.emissive.g,d[a+12+2]=o.emissive.b,d[a+52+1]=o.density,d[a+52+3]=0,d[a+56+2]=4,a+=kl;continue}d[a++]=o.color.r,d[a++]=o.color.g,d[a++]=o.color.b,d[a++]=n(o,`map`),d[a++]=r(o,`metalness`,0),d[a++]=n(o,`metalnessMap`),d[a++]=r(o,`roughness`,0),d[a++]=n(o,`roughnessMap`),d[a++]=r(o,`ior`,1.5),d[a++]=r(o,`transmission`,0),d[a++]=n(o,`transmissionMap`),d[a++]=r(o,`emissiveIntensity`,0),`emissive`in o?(d[a++]=o.emissive.r,d[a++]=o.emissive.g,d[a++]=o.emissive.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`emissiveMap`),d[a++]=n(o,`normalMap`),`normalScale`in o?(d[a++]=o.normalScale.x,d[a++]=o.normalScale.y):(d[a++]=1,d[a++]=1),d[a++]=r(o,`clearcoat`,0),d[a++]=n(o,`clearcoatMap`),d[a++]=r(o,`clearcoatRoughness`,0),d[a++]=n(o,`clearcoatRoughnessMap`),d[a++]=n(o,`clearcoatNormalMap`),`clearcoatNormalScale`in o?(d[a++]=o.clearcoatNormalScale.x,d[a++]=o.clearcoatNormalScale.y):(d[a++]=1,d[a++]=1),a++,d[a++]=r(o,`sheen`,0),`sheenColor`in o?(d[a++]=o.sheenColor.r,d[a++]=o.sheenColor.g,d[a++]=o.sheenColor.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`sheenColorMap`),d[a++]=r(o,`sheenRoughness`,0),d[a++]=n(o,`sheenRoughnessMap`),d[a++]=n(o,`iridescenceMap`),d[a++]=n(o,`iridescenceThicknessMap`),d[a++]=r(o,`iridescence`,0),d[a++]=r(o,`iridescenceIOR`,1.3);let s=r(o,`iridescenceThicknessRange`,[100,400]);d[a++]=s[0],d[a++]=s[1],`specularColor`in o?(d[a++]=o.specularColor.r,d[a++]=o.specularColor.g,d[a++]=o.specularColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=n(o,`specularColorMap`),d[a++]=r(o,`specularIntensity`,1),d[a++]=n(o,`specularIntensityMap`);let c=r(o,`thickness`,0)===0&&r(o,`attenuationDistance`,1/0)===1/0;if(d[a++]=Number(c),a++,`attenuationColor`in o?(d[a++]=o.attenuationColor.r,d[a++]=o.attenuationColor.g,d[a++]=o.attenuationColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=r(o,`attenuationDistance`,1/0),d[a++]=n(o,`alphaMap`),d[a++]=o.opacity,d[a++]=o.alphaTest,!c&&o.transmission>0)d[a++]=0;else switch(o.side){case 0:d[a++]=1;break;case 1:d[a++]=-1;break;case 2:d[a++]=0}d[a++]=Number(r(o,`matte`,!1)),d[a++]=Number(r(o,`castShadow`,!0)),d[a++]=Number(o.vertexColors)|Number(o.flatShading)<<1,d[a++]=Number(o.transparent),a+=i(o,`map`,d,a),a+=i(o,`metalnessMap`,d,a),a+=i(o,`roughnessMap`,d,a),a+=i(o,`transmissionMap`,d,a),a+=i(o,`emissiveMap`,d,a),a+=i(o,`normalMap`,d,a),a+=i(o,`clearcoatMap`,d,a),a+=i(o,`clearcoatNormalMap`,d,a),a+=i(o,`clearcoatRoughnessMap`,d,a),a+=i(o,`sheenColorMap`,d,a),a+=i(o,`sheenRoughnessMap`,d,a),a+=i(o,`iridescenceMap`,d,a),a+=i(o,`iridescenceThicknessMap`,d,a),a+=i(o,`specularColorMap`,d,a),a+=i(o,`specularIntensityMap`,d,a),a+=i(o,`alphaMap`,d,a)}let f=pc(d.buffer);return this.hash!==f&&(this.hash=f,this.needsUpdate=!0,!0)}},Ml=new Yt;function Nl(e){return e?`${e.uuid}:${e.version}`:null}function Pl(e,t){for(let n in t)n in e&&(e[n]=t[n])}var Fl=class extends at{constructor(e,t,n){let r={format:vn,type:Dn,minFilter:Et,magFilter:Et,wrapS:Gt,wrapT:Gt,generateMipmaps:!1,...n};super(e,t,1,r),Pl(this.texture,r),this.texture.setTextures=(...e)=>{this.setTextures(...e)},this.hashes=[null];let i=new Hc(new Il);this.fsQuad=i}setTextures(e,t,n=this.width,r=this.height){let i=e.getRenderTarget(),a=e.toneMapping,o=e.getClearAlpha();e.getClearColor(Ml);let s=t.length||1;(n!==this.width||r!==this.height||this.depth!==s)&&(this.setSize(n,r,s),this.hashes=Array(s).fill(null)),e.setClearColor(0,0),e.toneMapping=0;let c=this.fsQuad,l=this.hashes,u=!1;for(let n=0,r=s;n<r;n++){let r=t[n],i=Nl(r);r&&(l[n]!==i||r.isWebGLRenderTarget)&&(r.matrixAutoUpdate=!1,r.matrix.identity(),c.material.map=r,e.setRenderTarget(this,n),c.render(e),r.updateMatrix(),r.matrixAutoUpdate=!0,l[n]=i,u=!0)}return c.material.map=null,e.setClearColor(Ml,o),e.setRenderTarget(i),e.toneMapping=a,u}dispose(){super.dispose(),this.fsQuad.dispose()}},Il=class extends ln{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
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
			`})}};function Ll(e,t=Math.random()){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1)),i=e[n];e[n]=e[r],e[r]=i}return e}var Rl=class{constructor(e,t,n=Math.random){let r=e**t,i=new Uint16Array(r),a=r;for(let e=0;e<r;e++)i[e]=e;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let e=0;e<r;e++)i[e]=e;a=0},this.reshuffle=function(){a=0},this.next=function(){let{samples:r}=this;a>=i.length&&(Ll(i,n),this.reshuffle());let o=i[a++];for(let i=0;i<t;i++)r[i]=(o%e+n())/e,o=Math.floor(o/e);return r}}},zl=class{constructor(e,t,n=Math.random){let r=0;for(let e of t)r+=e;let i=new Float32Array(r),a=[],o=0;for(let r of t){let t=new Rl(e,r,n);t.samples=new Float32Array(i.buffer,o,t.samples.length),o+=t.samples.length*4,a.push(t)}this.samples=i,this.strataCount=e,this.next=function(){for(let e of a)e.next();return i},this.reshuffle=function(){for(let e of a)e.reshuffle()},this.reset=function(){for(let e of a)e.reset()}}},Bl=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},Vl=class extends wn{constructor(e=1,t=1,n=8){super(new Float32Array(1),1,1,vn,En),this.minFilter=_t,this.magFilter=_t,this.strata=n,this.sampler=null,this.generator=new Bl,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,n)}init(e=this.image.height,t=this.image.width,n=this.strata){let{image:r}=this;if(r.width===t&&r.height===e&&this.sampler!==null)return;let i=new zl(n,Array(e*t).fill(4),this.random);r.width=t,r.height=e,r.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function Hl(e,t=Math.random){for(let n=e.length-1;n>0;n--){let r=~~((t()-1e-6)*n),i=e[n];e[n]=e[r],e[r]=i}}function Ul(e,t){e.fill(0);for(let n=0;n<t;n++)e[n]=1}var Wl=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,n=1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==0)continue;let a=e[i];a<n&&(n=a,r=i)}return r}findCluster(){let{score:e,binaryPattern:t}=this,n=-1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==1)continue;let a=e[i];a>n&&(n=a,r=i)}return r}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),n=2*t+1,r=new Float32Array(n*n),i=e*e;for(let e=-t;e<=t;e++)for(let a=-t;a<=t;a++){let o=(t+a)*n+e+t,s=e*e+a*a;r[o]=Math.E**(-s/(2*i))}this.lookupTable=r,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:n}=this;t.fill(0);for(let t=0,r=e.length;t<r;t++)if(e[t]===0){let r=~~(t/n),i=t-r*n;this.updateScore(i,r,1),e[t]=1}else e[t]=0}updateScore(e,t,n){let{size:r,score:i,lookupTable:a}=this,o=this.radius,s=2*o+1;for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){let u=a[(o+l)*s+c+o],d=e+c;d=d<0?r+d:d%r;let f=t+l;f=f<0?r+f:f%r;let p=f*r+d;i[p]+=n*u}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}},Gl=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new Wl(1),this.savedSamples=new Wl(1)}generate(){let{samples:e,savedSamples:t,sigma:n,majorityPointsRatio:r,size:i}=this;e.resize(i),e.setSigma(n);let a=Math.floor(i*i*r),o=e.binaryPattern;Ul(o,a),Hl(o,this.random);for(let t=0,n=o.length;t<n;t++)o[t]===1&&e.addPointIndex(t);for(;;){let t=e.findCluster();e.removePointIndex(t);let n=e.findVoid();if(t===n){e.addPointIndex(t);break}e.addPointIndex(n)}let s=new Uint32Array(i*i);t.copy(e);let c;for(c=e.count-1;c>=0;){let t=e.findCluster();e.removePointIndex(t),s[t]=c,c--}let l=i*i;for(c=t.count;c<l/2;){let e=t.findVoid();t.addPointIndex(e),s[e]=c,c++}for(t.invert();c<l;){let e=t.findCluster();t.removePointIndex(e),s[e]=c,c++}return{data:s,maxValue:l}}};function Kl(e){return e>=3?4:e}function ql(e){switch(e){case 1:return sn;case 2:return zt;default:return vn}}var Jl=class extends wn{constructor(e=64,t=1){super(new Float32Array(4),1,1,vn,En),this.minFilter=_t,this.magFilter=_t,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,n=new Gl;n.channels=e,n.size=t;let r=Kl(e),i=ql(r);(this.image.width!==t||i!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*r),this.format=i,this.dispose());let a=this.image.data;for(let t=0,i=e;t<i;t++){let e=n.generate(),i=e.data,o=e.maxValue;for(let e=0,n=i.length;e<n;e++){let n=i[e]/o;a[e*r+t]=n}}this.needsUpdate=!0}},Yl=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`,Xl=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`,Zl=`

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

`,Ql=`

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

`,$l=`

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

`,eu=`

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
`,tu=`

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

`,nu=`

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


`,ru=`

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

`,iu=`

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

`,au=`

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

`,ou=`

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

`,su=`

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
`,cu=`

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
`,lu=`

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

`,uu=`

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

`,du=`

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

`,fu=`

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

`,pu=`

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

`,mu=`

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

`,hu=`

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

`,gu=`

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

`,_u=`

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

`,vu=`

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

`,yu=`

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
`,bu=`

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

`,xu=`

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

`,Su=class extends Uc{onBeforeRender(){this.setDefine(`FEATURE_DOF`,this.physicalCamera.bokehSize===0?0:1),this.setDefine(`FEATURE_BACKGROUND_MAP`,+!!this.backgroundMap),this.setDefine(`FEATURE_FOG`,+!!this.materials.features.isUsed(`FOG`))}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:47},uniforms:{resolution:{value:new ut},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new $c},cameraWorldMatrix:{value:new ht},invProjectionMatrix:{value:new ht},bvh:{value:new Zs},attributesArray:{value:new Sl},materialIndexAttribute:{value:new Ys},materials:{value:new jl},textures:{value:new Fl().texture},lights:{value:new yl},iesProfiles:{value:new Fl(360,180,{type:lt,wrapS:cn,wrapT:cn}).texture},environmentIntensity:{value:1},environmentRotation:{value:new ht},envMapInfo:{value:new il},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new ht},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new Vl},stratifiedOffsetTexture:{value:new Jl(64,1)}},vertexShader:`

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
				${ec}
				${nc}
				${tc}

				// uniform structs
				${Yl}
				${Zl}
				${Xl}
				${Ql}
				${$l}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${lu}

				#elif RANDOM_TYPE == 1 	// Sobol

					${cu}
					${qc}
					${Yc}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${cu}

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
				${ou}
				${ru}
				${su}
				${iu}
				${au}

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
				${nu}
				${eu}
				${tu}

				${hu}
				${fu}
				${mu}
				${pu}
				${du}
				${uu}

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

				${bu}
				${_u}
				${xu}
				${gu}
				${vu}
				${yu}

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

			`}),this.setValues(e)}};function*Cu(){let{_renderer:e,_fsQuad:t,_blendQuad:n,_primaryTarget:r,_blendTargets:i,_sobolTarget:a,_subframe:o,alpha:s,material:c}=this,l=new an,u=new an,d=n.material,[f,p]=i;for(;;){s?(d.opacity=this._opacityFactor/(this.samples+1),c.blending=0,c.opacity=1):(c.opacity=this._opacityFactor/(this.samples+1),c.blending=1);let[i,m,h,g]=o,_=r.width,v=r.height;c.resolution.set(_*h,v*g),c.sobolTexture=a.texture,c.stratifiedTexture.init(20,c.bounces+c.transmissiveBounces+5),c.stratifiedTexture.next(),c.seed++;let y=this.tiles.x||1,b=this.tiles.y||1,x=y*b,S=Math.ceil(_*h),C=Math.ceil(v*g),w=Math.floor(i*_),T=Math.floor(m*v),E=Math.ceil(S/y),D=Math.ceil(C/b);for(let i=0;i<b;i++)for(let a=0;a<y;a++){let o=e.getRenderTarget(),c=e.autoClear,m=e.getScissorTest();e.getScissor(l),e.getViewport(u);let h=a,g=i;if(!this.stableTiles){let e=this._currentTile%(y*b);h=e%y,g=~~(e/y),this._currentTile=e+1}let _=b-g-1;r.scissor.set(w+h*E,T+_*D,Math.min(E,S-h*E),Math.min(D,C-_*D)),r.viewport.set(w,T,S,C),e.setRenderTarget(r),e.setScissorTest(!0),e.autoClear=!1,t.render(e),e.setViewport(u),e.setScissor(l),e.setScissorTest(m),e.setRenderTarget(o),e.autoClear=c,s&&(d.target1=f.texture,d.target2=r.texture,e.setRenderTarget(p),n.render(e),e.setRenderTarget(o)),this.samples+=1/x,a===y-1&&i===b-1&&(this.samples=Math.round(this.samples)),yield}[f,p]=[p,f]}}var wu=new Yt,Tu=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener(`recompilation`,this._compileFunction),e.addEventListener(`recompilation`,this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new ut(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new an(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Hc(new Su),this._blendQuad=new Hc(new Wc),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Zc().generate(e),this._primaryTarget=new nn(1,1,{format:vn,type:En,magFilter:_t,minFilter:_t}),this._blendTargets=[new nn(1,1,{format:vn,type:En,magFilter:_t,minFilter:_t}),new nn(1,1,{format:vn,type:En,magFilter:_t,minFilter:_t})],this._compileFunction=()=>{let e=this.compileMaterial(this._fsQuad._mesh);e.then(()=>{this._compilePromise===e&&(this._compilePromise=null)}),this._compilePromise=e},this.material.addEventListener(`recompilation`,this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let n=0;e.projectionMatrix.elements[15]>0&&(n=1),e.isEquirectCamera&&(n=2),t.setDefine(`CAMERA_TYPE`,n),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),(this._primaryTarget.width!==e||this._primaryTarget.height!==t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:n}=this,r=e.getRenderTarget(),i=e.getClearAlpha();e.getClearColor(wu),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(wu,i),e.setRenderTarget(r),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),this.isCompiling||(this._task||=Cu.call(this),this._task.next())}},Eu=new ut,Du=new ut,Ou=new jn,ku=new Yt,Au=class extends wn{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,vn,lt,303,Gt,cn,Et,Et),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:n}=this.image;for(let r=0;r<t;r++)for(let i=0;i<n;i++){Du.set(t,n),Eu.set(r/t,i/n),Eu.x-=.5,Eu.y=1-Eu.y,Ou.theta=Eu.x*2*Math.PI,Ou.phi=Eu.y*Math.PI,Ou.radius=1,this.generationCallback(Ou,Eu,Du,ku);let a=4*(i*t+r);e[a+0]=An.toHalfFloat(ku.r),e[a+1]=An.toHalfFloat(ku.g),e[a+2]=An.toHalfFloat(ku.b),e[a+3]=An.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}},ju=new G,Mu=class extends Au{constructor(e=512){super(e,e),this.topColor=new Yt().set(16777215),this.bottomColor=new Yt().set(0),this.exponent=2,this.generationCallback=(e,t,n,r)=>{ju.setFromSpherical(e);let i=ju.y*.5+.5;r.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}},Nu=class extends ln{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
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
			`}),this.setValues(e)}},Pu=class extends ln{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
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

				${su}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},Fu=class{constructor(e){this._renderer=e,this._quad=new Hc(new Pu)}generate(e,t=null,n=null){if(!e.isCubeTexture)throw Error(`CubeToEquirectMaterial: Source can only be cube textures.`);let r=e.images[0],i=this._renderer,a=this._quad;t===null&&(t=4*r.height),n===null&&(n=2*r.height);let o=new nn(t,n,{type:En,colorSpace:r.colorSpace}),s=r.height,c=Math.log2(s)-2,l=1/s,u=1/(3*Math.max(2**c,112));a.material.defines.CUBEUV_MAX_MIP=`${c}.0`,a.material.defines.CUBEUV_TEXEL_WIDTH=u,a.material.defines.CUBEUV_TEXEL_HEIGHT=l,a.material.uniforms.envMap.value=e,a.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,a.material.needsUpdate=!0;let d=i.getRenderTarget(),f=i.autoClear;i.autoClear=!0,i.setRenderTarget(o),a.render(i),i.setRenderTarget(d),i.autoClear=f;let p=new Uint16Array(t*n*4),m=new Float32Array(t*n*4);i.readRenderTargetPixels(o,0,0,t,n,m),o.dispose();for(let e=0,t=m.length;e<t;e++)p[e]=An.toHalfFloat(m[e]);let h=new wn(p,t,n,vn,lt);return h.minFilter=Mn,h.magFilter=Et,h.wrapS=Gt,h.wrapT=Gt,h.mapping=303,h.needsUpdate=!0,h}dispose(){this._quad.dispose()}};function Iu(e){return e.extensions.get(`EXT_float_blend`)}var Lu=new ut,Ru=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine(`FEATURE_MIS`,+!!e)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn(`WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.`),this._renderer=e,this._generator=new zc,this._pathTracer=new Tu(e),this._queueReset=!1,this._clock=new Zt,this._compilePromise=null,this._lowResPathTracer=new Tu(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Hc(new Nu({map:null,transparent:!0,blending:0,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new ut(1024,1024),this.rasterizeSceneCallback=(e,t)=>{this._renderer.render(e,t)},this.renderToCanvasCallback=(e,t,n)=>{let r=t.autoClear;t.autoClear=!1,n.render(t),t.autoClear=r},this.setScene(new hn,new Ft)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,n={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let r=this._generator;if(r.setObjects(e),this._buildAsync)return r.generateAsync(n.onProgress).then(n=>this._updateFromResults(e,t,n));{let n=r.generate();return this._updateFromResults(e,t,n)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,n=this._materials,r=this.textureSize,i=Dl(n);e.textures.setTextures(t,i,r.x,r.y),e.materials.updateFrom(n,i),this.reset()}updateLights(){let e=this.scene,t=this._renderer,n=this._pathTracer.material,r=Ol(e),i=El(r);n.lights.updateFrom(r,i),n.iesProfiles.setTextures(t,i),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&=(this._internalBackground.dispose(),null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new Mu(16);let n=this._colorBackground;n.topColor.equals(e.background)||(n.topColor.set(e.background),n.bottomColor.set(e.background),n.update()),t.backgroundMap=n,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let n=new Fu(this._renderer).generate(e.background);this._internalBackground=n,t.backgroundMap=n,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment===null?0:e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null){if(e.environment.isCubeTexture){let n=new Fu(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(n)}else t.envMapInfo.updateFrom(e.environment)}this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,n){let{materials:r,geometry:i,bvh:a,bvhChanged:o,needsMaterialIndexUpdate:s}=n;this._materials=r;let c=this._pathTracer.material;return o&&(c.bvh.updateFrom(a),c.attributesArray.updateFrom(i.attributes.normal,i.attributes.tangent,i.attributes.uv,i.attributes.color)),s&&c.materialIndexAttribute.updateFrom(i.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),n}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,n=this._renderer,r=this._clock,i=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,i.material.opacity=0,r.start());let a=r.getDelta()*1e3,o=r.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=o&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Iu(n),e.alpha=t.alpha,this.renderToCanvas){let n=this._renderer,r=this.minSamples;if(o>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration===0?i.material.opacity=1:i.material.opacity=Math.min(i.material.opacity+a/this.fadeDuration,1)),!this.enablePathTracing||this.samples<r||i.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let r=i.material.opacity;i.material.opacity=1-i.material.opacity,i.material.map=e.target.texture,i.render(n),i.material.opacity=r}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&i.material.opacity>0&&(i.material.opacity<1&&(i.material.blending=this.dynamicLowRes?2:1),i.material.map=t.target.texture,this.renderToCanvasCallback(t.target,n,i),i.material.blending=0)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Lu);let e=Math.floor(this.renderScale*Lu.x),t=Math.floor(this.renderScale*Lu.y);if(this._pathTracer.getSize(Lu),Lu.x!==e||Lu.y!==t){let n=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*n),Math.floor(t*n))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}},zu=class extends hn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new on;e.deleteAttribute(`uv`);let t=new gn({side:1}),n=new gn,r=new Kt(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new K(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new rn(e,n,6),o=new Pt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new K(e,Bu(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new K(e,Bu(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new K(e,Bu(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new K(e,Bu(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new K(e,Bu(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new K(e,Bu(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Bu(e){return new mt({color:0,emissive:16777215,emissiveIntensity:e})}function Vu(e=typeof window>`u`?void 0:window){return e?.matchMedia?!e.matchMedia(`(pointer: coarse)`).matches&&(e.innerWidth??0)>700:!1}function Hu(e){let t=new Ct(16777215,9075814,1.2),n=new Bt(16774890,1.15);n.position.set(3e3,6e3,5e3);let r=new Bt(15265791,.45);return r.position.set(-4e3,2500,-3e3),e&&(n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=6,n.shadow.bias=-4e-4,n.shadow.normalBias=2),{sky:t,sun:n,fill:r}}function Uu(e,t){if(!e.castShadow||t.isEmpty())return;let n=t.getCenter(new G),r=t.getSize(new G),i=Math.max(r.x,r.y,r.z)*.75+600;e.target.position.copy(n),e.position.copy(n).add(new G(.38,.75,.55).normalize().multiplyScalar(i*3));let a=e.shadow.camera;a.left=-i,a.right=i,a.top=i,a.bottom=-i,a.near=10,a.far=i*6,a.updateProjectionMatrix(),e.target.updateMatrixWorld()}function Wu(e){e.traverse(e=>{if(!(e instanceof K))return;let t=Array.isArray(e.material)?e.material[0]:e.material,n=t instanceof gn&&!t.transparent;e.castShadow=n&&!e.userData.floor,e.receiveShadow=n||!!e.userData.floor})}function Gu(e){return e===`dark`?14015456:2832962}function Ku(e,t){return e===`dark`?{floor:t?2896440:null,gridMajor:5660778,gridMinor:3949644}:{floor:t?15328732:null,gridMajor:13222582,gridMinor:14538700}}var qu=null;function Ju(){if(qu)return qu;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createRadialGradient(128,128,40,128,128,128);return n.addColorStop(0,`#ffffff`),n.addColorStop(.6,`#ffffff`),n.addColorStop(1,`#000000`),t.fillStyle=n,t.fillRect(0,0,256,256),qu=new mn(e),qu}var Yu={sky:.35,sun:1.5,fill:.3,room:.5},Xu=new WeakMap;function Zu(e){let t=Xu.get(e);if(t===void 0){try{let n=new fn(e),r=new zu;t=n.fromScene(r,.04),r.dispose(),n.dispose()}catch{t=null}Xu.set(e,t)}return t?.texture??null}function Qu(e){Xu.get(e)?.dispose(),Xu.delete(e)}function $u(e,t,n){let r=n.children.find(e=>e instanceof Ct),[i,a]=n.children.filter(e=>e instanceof Bt),o=Hu(!1),s=e?Zu(t):null,c=e&&s!==null;r&&(r.intensity=c?Yu.sky:o.sky.intensity),i&&(i.intensity=c?Yu.sun:o.sun.intensity),a&&(a.intensity=c?Yu.fill:o.fill.intensity),n.environment=s,n.environmentIntensity=Yu.room,t.toneMapping=e?7:0}var ed=256,td=128;function nd(){let e=new Float32Array(ed*td*4),t=[{to:new G(.45,.55,.7).normalize(),size:.42,light:[3.6,3.35,3]},{to:new G(-.75,.35,-.55).normalize(),size:.3,light:[1.1,1.3,1.6]}],n=new G;for(let r=0;r<td;r++){let i=((r+.5)/td-.5)*Math.PI;for(let a=0;a<ed;a++){let o=((a+.5)/ed-.5)*Math.PI*2;n.set(Math.cos(i)*Math.cos(o),Math.sin(i),Math.cos(i)*Math.sin(o));let s=n.y,c=s<0?[.34+.3*(1+s),.3+.3*(1+s),.26+.3*(1+s)]:[.66+.24*s,.65+.25*s,.63+.29*s];for(let e of t){let t=Math.acos(Math.min(1,n.dot(e.to))),r=Math.max(0,Math.min(1,(e.size-t)/.12));for(let t=0;t<3;t++)c[t]=c[t]+e.light[t]*r}e.set([c[0],c[1],c[2],1],(r*ed+a)*4)}}let r=new wn(e,ed,td,vn,En);return r.mapping=303,r.wrapS=Gt,r.magFilter=r.minFilter=Et,r.needsUpdate=!0,r}var Z=Pn(),rd=1600,id=1e3,ad=250;function od(e){let t=new hn;e.updateWorldMatrix(!0,!0);let n=new Map;return e.traverseVisible(e=>{if(!(e instanceof K))return;let r=[e.material].flat();if(r.every(e=>e.transparent&&e.opacity===0))return;let i=r.map(e=>{let t=n.get(e);if(!t){if(t=e,e instanceof gn&&e.emissiveIntensity>0&&!e.emissive.equals(new Yt(0,0,0))){let n=e.clone();n.emissive.set(0),t=n}e.transparent&&e instanceof gn&&!e.alphaMap&&(t=new vt({color:16777215,transmission:1,roughness:.02,ior:1.5,thickness:6})),n.set(e,t)}return t}),a=new K(e.geometry,Array.isArray(e.material)?i:i[0]);a.matrixAutoUpdate=!1,a.matrix.copy(e.matrixWorld),a.matrixWorld.copy(e.matrixWorld),t.add(a)}),t.environment=nd(),t.background=new Yt(16052716),t}function sd(e){let t=(0,Y.useRef)(null);ce(t,e.onClose);let n=(0,Y.useRef)(null),[r,i]=(0,Y.useState)(0),[a,o]=(0,Y.useState)(null),s=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let t;try{t=new yn({antialias:!1,preserveDrawingBuffer:!0,powerPreference:`high-performance`})}catch{o(`This computer's graphics can't make a render.`);return}t.setPixelRatio(1),t.setSize(rd,id,!1),t.toneMapping=4,t.domElement.className=`render-picture`,n.current.appendChild(t.domElement),s.current=t.domElement;let r=od(e.content),a=e.camera.clone();a.aspect=rd/id,a.updateProjectionMatrix();let c=new Ru(t);c.renderScale=1,c.tiles.set(2,2),c.minSamples=1,c.bounces=6,c.filterGlossyFactor=.5,c.textureSize.set(1024,1024),c.setScene(r,a);let l=0,u=()=>{c.samples<ad&&(c.renderSample(),i(Math.floor(c.samples)),l=requestAnimationFrame(u))};u();let d=St(`Render`,t,null,{stop:()=>{cancelAnimationFrame(l),l=0},redraw:()=>{l||u()}});return()=>{cancelAnimationFrame(l),d.release(),c.dispose(),t.dispose(),t.forceContextLoss(),t.domElement.remove()}},[e.content,e.camera]),(0,Z.jsx)(`div`,{className:`modal-back`,onPointerDown:t=>t.target===t.currentTarget&&e.onClose(),children:(0,Z.jsxs)(`div`,{ref:t,tabIndex:-1,"aria-modal":`true`,className:`modal render`,role:`dialog`,"aria-label":`Render`,children:[(0,Z.jsxs)(`div`,{className:`render-head`,children:[(0,Z.jsx)(`strong`,{children:`Render`}),(0,Z.jsx)(`span`,{className:`muted`,children:a??(r>=ad?`Done`:`Clearing up… ${Math.round(r/ad*100)}%`)}),(0,Z.jsx)(`span`,{className:`grow`}),(0,Z.jsx)(`button`,{onClick:()=>{s.current?.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`CabinetCAD render.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)},`image/png`)},disabled:r<20,children:`Save picture`}),(0,Z.jsx)(`button`,{onClick:e.onClose,children:`Close`})]}),(0,Z.jsx)(`div`,{ref:n,className:`render-host`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Real light on the cabinets you drew, from where the 3D view is looking. The first time it can take half a minute to start; then it clears up over a minute or two. Turn the 3D view and press Render again for another angle. Colors on screen are close, not exact.`})]})})}function cd(e,t){let n=t=>{let n=new Ht;return e.updateMatrixWorld(!0),e.traverse(e=>{e.userData[t]&&e.isMesh&&n.expandByObject(e)}),n.isEmpty()?null:n},r=t?[`designId`,`cabinetId`]:[`cabinetId`,`designId`];for(let e of r){let t=n(e);if(t)return{box:t,what:e===`designId`?`shapes`:`cabinets`}}return null}var ld=.8;function ud(e,t,n,r={}){let i=t.getCenter(new G),a=Math.max(t.getSize(new G).length()/2,r.minRadius??200),o=new G(i.x,Math.max(i.y,r.minTargetHeight??0),i.z),s=n.clone().normalize(),c=e.clone(),l=c.fov*Math.PI/180,u=2*Math.atan(Math.tan(l/2)*(c.aspect||1)),d=e=>{c.position.copy(o).addScaledVector(s,e),c.lookAt(o),c.updateMatrixWorld()},f=[];for(let e of[t.min.x,t.max.x])for(let n of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])f.push(new G(e,n,r));let p=()=>Math.max(...f.map(e=>{let t=e.clone().project(c);return Math.max(Math.abs(t.x),Math.abs(t.y))})),m=a/Math.sin(Math.min(l,u)/2)*1.05,h=!r.alwaysFill&&t.getSize(new G).length()/2<a;d(m);for(let e=0;e<6&&!h;e++){let e=p();if(!(e>.05)||Math.abs(e-ld)<.03)break;m*=Math.min(1.6,Math.max(.5,e/ld)),d(m)}return{position:c.position.clone(),target:o}}var dd=1e4,fd=[0,2,1];function pd(e,t,n,r){let i=e.positions.length/3,a=new Int32Array(i),o=new Map;for(let t=0;t<i;t++){let n=`${Math.round(e.positions[t*3]*dd)},${Math.round(e.positions[t*3+1]*dd)},${Math.round(e.positions[t*3+2]*dd)}`,r=o.get(n);r===void 0&&o.set(n,r=o.size),a[t]=r}let s=o.size,c=Math.cos(Math.PI/180*r),l=[],u=new Map,d=n?n.length:e.triangles.length/3,f=[0,0,0],p=[0,0,0];for(let r=0;r<d;r++){let i=n?n[r]:r;for(let t=0;t<3;t++)f[t]=a[e.triangles[i*3+fd[t]]],p[t]=(i*3+t)*3;if(f[0]===f[1]||f[1]===f[2]||f[2]===f[0])continue;let o=t[p[0]],d=t[p[0]+1],m=t[p[0]+2],h=t[p[1]],g=t[p[1]+1],_=t[p[1]+2],v=t[p[2]],y=t[p[2]+1],b=t[p[2]+2],x=v-h,S=y-g,C=b-_,w=o-h,T=d-g,E=m-_,D=S*E-C*T,O=C*w-x*E,k=x*T-S*w,A=D*D+O*O+k*k;if(A>0){let e=1/Math.sqrt(A);D*=e,O*=e,k*=e}else D=O=k=0;for(let e=0;e<3;e++){let n=(e+1)%3,r=f[e]*s+f[n],i=f[n]*s+f[e],a=u.get(i);a?(D*a.nx+O*a.ny+k*a.nz<=c&&l.push(t[p[e]],t[p[e]+1],t[p[e]+2],t[p[n]],t[p[n]+1],t[p[n]+2]),u.set(i,null)):u.has(r)||u.set(r,{i0:p[e],i1:p[n],nx:D,ny:O,nz:k})}}for(let e of u.values())e&&l.push(t[e.i0],t[e.i0+1],t[e.i0+2],t[e.i1],t[e.i1+1],t[e.i1+2]);return new Float32Array(l)}var md=new WeakMap;function hd(e){let t=e.triangles.length/3,n=new Float32Array(t*9);for(let r=0;r<t;r++)[0,2,1].forEach((t,i)=>{let a=e.triangles[r*3+t];n[(r*3+i)*3]=e.positions[a*3],n[(r*3+i)*3+1]=e.positions[a*3+2],n[(r*3+i)*3+2]=e.positions[a*3+1]});let r=new Wt;return r.setAttribute(`position`,new q(n,3)),r.computeVertexNormals(),r.computeBoundingSphere(),{position:r.getAttribute(`position`),normal:r.getAttribute(`normal`),sphere:r.boundingSphere,edges:null}}function gd(e){let t=new Wt;return t.setAttribute(`position`,e.position),t.setAttribute(`normal`,e.normal),t.boundingSphere=e.sphere.clone(),t}function _d(e,t){let n=md.get(e);n||md.set(e,n=hd(e));let r=gd(n);if(!t)return{surface:r,edges:null};n.edges??=new q(pd(e,n.position.array,null,20),3);let i=new Wt;return i.setAttribute(`position`,n.edges),{surface:r,edges:i}}function vd(e,t,n,r,i){let a=_d(e,!!i),o=new K(a.surface,r);o.userData.solid=e,o.position.y=n;let s=new dt;if(s.position.set(t.start.x,0,t.start.y),s.rotation.y=Math.atan2(-t.dir.y,t.dir.x),s.add(o),i){let e=new yt(a.edges,i);e.position.y=n,e.raycast=()=>{},s.add(e)}return s}var yd=.74,bd=.28;function xd(e,t){if(!e.build)return null;let n=e.steps[0],r=t?.get(e.build.materialId)?.thickness;return!r||!n||n.kind!==`block`||n.round||n.poly||n.sweep||e.steps.some(e=>e.kind!==`block`)||n.width<=2*r||n.depth<=2*r||n.height<=2*r?null:In(n.width,n.depth,n.height,r,e.build.open)}function Sd(e){let t=e.clone();return t instanceof gn&&(t.color=t.color.clone().multiplyScalar(yd),t.map=null),t}function Cd(e,t,n,r,i){let a=wd(t),o=[];for(let t of e){let e=new G(t.x1-t.x0,t.z1-t.z0,t.y1-t.y0),s=new on(e.x,e.y,e.z),c=e.x<=e.y&&e.x<=e.z?0:e.y<=e.z?1:2,l=[0,1,2,3,4,5].map(e=>Math.floor(e/2)===c?n:r),u=new K(s,l);if(u.position.set(a.x+(t.x0+t.x1)/2,a.y+(t.z0+t.z1)/2,a.z+(t.y0+t.y1)/2),u.userData.panel=t.face,u.raycast=()=>{},o.push(u),i){let e=new yt(new On(s),i);e.position.copy(u.position),e.raycast=()=>{},o.push(e)}}return o}function wd(e){let t=[1/0,1/0,1/0];for(let n=0;n<e.positions.length;n+=3)for(let r=0;r<3;r++)t[r]=Math.min(t[r],e.positions[n+r]);return new G(t[0],t[2],t[1])}function Td(e){for(let t of e.children)t instanceof K&&t.userData.solid&&(t.material=Ed),t instanceof yt&&(t.visible=!1)}var Ed=new Mt({colorWrite:!1,depthWrite:!1});function Dd(e){let t=e.clone();return t.transparent=!0,t.opacity=bd,t.depthWrite=!1,t}function Od(e){let t=new Map,n=e=>t.get(e)??(t.set(e,Dd(e)),t.get(e));e.traverse(e=>{e instanceof K&&(e.raycast=()=>{},e.castShadow=!1,e.material!==Ed&&(e.material=Array.isArray(e.material)?e.material.map(n):n(e.material)))})}function kd(e,t,n,r,i=!1){return!e||t===`push`&&!i||t===`select`&&n===r}function Ad(e){let t=t=>{t.preventDefault(),e.onMenu({x:t.clientX,y:t.clientY})};return(0,Z.jsxs)(`button`,{className:`shape-name-tag`,title:`${e.name}: ${e.touch?`tap`:`right-click`} for its menu`,onContextMenu:t,onClick:e.touch?t:void 0,children:[(0,Z.jsx)(`strong`,{children:e.name}),(0,Z.jsx)(`span`,{className:`muted`,children:e.touch?`tap for its menu`:`right-click › Enter dimensions`})]})}function jd(e,t){(0,Y.useEffect)(()=>{let n=e.current,r=t?n?.querySelector(`.sketch-status`):null;if(!n||!r||typeof ResizeObserver>`u`)return;let i=()=>{n.style.setProperty(`--status-h`,`${r.offsetHeight}px`),n.style.setProperty(`--room-h`,`${n.clientHeight}px`)},a=new ResizeObserver(i);return a.observe(r),a.observe(n),i(),()=>{a.disconnect(),n.style.removeProperty(`--status-h`),n.style.removeProperty(`--room-h`)}},[e,t])}function Md(e){return e.holes===`shaped`?`This face has a round or shaped opening in it. Draw on it (Rectangle) to push or pull part of it.`:e.holes?.length?{holes:[...e.holes]}:{}}var Nd=e=>Zr(e.axis,e.side);function Pd(e){let t=e.design,[n,r]=(0,Y.useState)(25.4),[a,o]=(0,Y.useState)(!0),[s,c]=(0,Y.useState)(null),[l,u]=(0,Y.useState)({across:0,up:0,width:101.6,height:101.6}),d={roomId:e.roomId,designId:t.id},f=t.steps[0]?.kind===`block`&&!t.steps[0].sweep?t.steps[0]:null,p=(t,n,r)=>(0,Z.jsx)(i,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),m=e.face,h=m?m.rect.u1-m.rect.u0:0,g=m?m.rect.v1-m.rect.v0:0,_=t=>{if(!m)return;let r=a?m.rect:{u0:m.rect.u0+l.across,v0:m.rect.v0+l.up,u1:m.rect.u0+l.across+l.width,v1:m.rect.v0+l.up+l.height},i=a?Md(m):{};if(typeof i==`string`)return c(i);e.run({name:`design.push`,inputs:{...d,axis:m.axis,side:m.side,at:m.at,rect:r,by:t*n,...i}}),e.onPushed()};return(0,Z.jsxs)(`div`,{className:`shape-card design-card`,role:`dialog`,"aria-label":t.name,children:[(0,Z.jsxs)(`div`,{className:`shape-card-head`,children:[(0,Z.jsx)(`strong`,{children:t.name}),(0,Z.jsx)(`span`,{className:`grow`}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,children:`Close`})]}),m?(0,Z.jsxs)(`div`,{className:`design-push`,children:[(0,Z.jsxs)(`div`,{children:[`The `,(0,Z.jsx)(`strong`,{children:Nd(m)}),` is picked`]}),(0,Z.jsxs)(`label`,{className:`field inline`,children:[(0,Z.jsx)(`input`,{type:`checkbox`,checked:a,onChange:e=>o(e.target.checked)}),(0,Z.jsx)(`span`,{children:`The whole face`})]}),s&&(0,Z.jsx)(`p`,{className:`muted small`,children:s}),!a&&(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[p(`Across from its left`,l.across,e=>u({...l,across:e})),p(`Up from its bottom`,l.up,e=>u({...l,up:e})),p(`Width`,l.width,e=>u({...l,width:Math.min(e,h)})),p(`Height`,l.height,e=>u({...l,height:Math.min(e,g)}))]}),p(`How far`,n,r),(0,Z.jsxs)(`div`,{className:`modal-buttons`,children:[(0,Z.jsx)(`button`,{onClick:()=>_(1),children:`Push out`}),(0,Z.jsx)(`button`,{onClick:()=>_(-1),children:`Pull in`})]})]}):(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face of it in 3D to push it out or pull it in.`}),f&&(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{children:`Size`}),(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[p(`Width`,f.width,t=>e.run({name:`design.setStep`,inputs:{...d,step:0,width:t}})),p(`Depth`,f.depth,t=>e.run({name:`design.setStep`,inputs:{...d,step:0,depth:t}})),p(`Height`,f.height,t=>e.run({name:`design.setStep`,inputs:{...d,step:0,height:t}}))]})]}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsxs)(`summary`,{children:[`Steps (`,t.steps.length,`)`]}),(0,Z.jsx)(`ol`,{className:`design-steps`,children:t.steps.map((t,n)=>(0,Z.jsxs)(`li`,{children:[zr(t),t.kind===`push`&&(0,Z.jsx)(`span`,{className:`step-edit`,children:p(`Change to`,Math.abs(t.by),r=>e.run({name:`design.setStep`,inputs:{...d,step:n,by:Math.sign(t.by)*r}}))})]},n))}),t.steps.length>1&&(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.run({name:`design.dropStep`,inputs:d}),children:`Take off the last step`})]}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{children:`Where it stands`}),(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[p(`From wall 1's left end`,t.at.x,t=>e.run({name:`design.move`,inputs:{...d,x:t}})),p(`Out into the room`,t.at.y,t=>e.run({name:`design.move`,inputs:{...d,y:t}})),p(`Up off the floor`,t.at.z??0,t=>e.run({name:`design.move`,inputs:{...d,z:t}})),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Turned (degrees)`}),(0,Z.jsx)(`input`,{type:`number`,defaultValue:t.at.angle,onBlur:n=>Number.isFinite(Number(n.target.value))&&Number(n.target.value)!==t.at.angle&&e.run({name:`design.move`,inputs:{...d,angle:Number(n.target.value)}})},t.at.angle)]})]})]}),(0,Z.jsxs)(`button`,{className:`link danger`,onClick:()=>e.run({name:`design.remove`,inputs:d}),children:[`Remove `,t.name]})]})}var Fd=oi(1/16);oi(1/2);function Id(e){if(e.shape===`line`){let t=[...Br(e.pts??[e.a],!!e.b),...e.hover&&!e.b?[e.hover]:[]];return{u0:Math.min(...t.map(e=>e.u)),v0:Math.min(...t.map(e=>e.v)),u1:Math.max(...t.map(e=>e.u)),v1:Math.max(...t.map(e=>e.v))}}if(e.shape===`circle`)return $n(e.a,e.sized?.u?e.sized.u/2:Wr(e.a,e.b??e.hover??e.a,Fd));let t=e.b??e.hover??e.a;if(e.center){let n=e.sized?.u?e.sized.u/2:Math.abs(t.u-e.a.u),r=e.sized?.v?e.sized.v/2:Math.abs(t.v-e.a.v);return{u0:e.a.u-n,v0:e.a.v-r,u1:e.a.u+n,v1:e.a.v+r}}return e.sized?.u||e.sized?.v?Dr(e.a,e.sized.u??Math.abs(t.u-e.a.u),e.sized.v??Math.abs(t.v-e.a.v),t):Un(e.a,t)}function Ld(e){let[t,n]=(0,Y.useState)({width:oi(12),height:oi(12)}),[r,a]=(0,Y.useState)(oi(1)),[o,s]=(0,Y.useState)(oi(30)),c=(t,n,r)=>(0,Z.jsx)(i,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),l=e.draft,u=l?.target,d=u?.kind===`face`?e.designs.find(e=>e.id===u.designId):void 0,f=u?.kind===`face`?`${d?.name??`the shape`}'s ${Zr(u.face.axis,u.face.side)}`:`the floor`;if(!l)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face of a shape for the first corner, or click the floor to start a new box. Then click the other corner or just type the size (12,6 Enter), then how far (1 Enter out, -1 in; on the floor, the height). It snaps to the edges and to 1/16".`});if(!l.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Rectangle on `,f]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click the other corner, or type its size:`}),c(u?.kind===`floor`?`Width (along wall 1)`:`Width`,t.width,e=>n({...t,width:e})),c(u?.kind===`floor`?`Depth (out into the room)`:`Height`,t.height,e=>n({...t,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...l,hover:null,...Rd(zd(Dr(l.a,t.width,t.height,l.hover),u?.kind===`face`?u.face.rect:null))}),children:`Use this size`}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});let p=Id(l);if(u?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A new box on the floor`}),c(`Width (along wall 1)`,p.u1-p.u0,t=>e.setDraft({...l,b:{u:p.u0+t,v:p.v1},a:{u:p.u0,v:p.v0}})),c(`Depth (out into the room)`,p.v1-p.v0,t=>e.setDraft({...l,b:{u:p.u1,v:p.v0+t},a:{u:p.u0,v:p.v0}})),c(`Height`,o,s),(0,Z.jsx)(`button`,{className:`primary`,disabled:p.u1-p.u0<1||p.v1-p.v0<1,onClick:()=>{e.onAddAt(p.u0,p.v0,p.u1-p.u0,p.v1-p.v0,o),e.setDraft(null)},children:`Make it a box`}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});if(u?.kind!==`face`||!d)return null;let m=u.face.rect,h=_r(p,m),g=(t,n)=>{let r=Xr({...h,[t]:n},m,t===`width`||t===`height`?`size`:`place`);e.setDraft({...l,a:{u:r.u0,v:r.v0},b:{u:r.u1,v:r.v1}})},_=Bd[u.face.axis],v=p.u1-p.u0<1||p.v1-p.v0<1,y=t=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:d.id,axis:u.face.axis,side:u.face.side,at:u.face.at,rect:p,by:t*r}}),e.setDraft(null),e.onPushed(d.id)};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Rectangle on `,f]}),c(_.across,h.across,e=>g(`across`,e)),c(_.up,h.up,e=>g(`up`,e)),c(_.width,h.width,e=>g(`width`,e)),c(_.height,h.height,e=>g(`height`,e)),c(`How far`,r,a),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{disabled:v,onClick:()=>y(1),children:`Push out`}),(0,Z.jsx)(`button`,{disabled:v,onClick:()=>y(-1),children:`Pull in`})]}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]})}function Rd(e){return{a:{u:e.u0,v:e.v0},b:{u:e.u1,v:e.v1}}}function zd(e,t){return t?{u0:Math.max(t.u0,e.u0),v0:Math.max(t.v0,e.v0),u1:Math.min(t.u1,e.u1),v1:Math.min(t.v1,e.v1)}:e}var Bd={y:{across:`From its left edge`,up:`From its bottom edge`,width:`Width`,height:`Height`},z:{across:`From its left edge`,up:`From its back edge`,width:`Width`,height:`Depth`},x:{across:`From its back edge`,up:`From its bottom edge`,width:`Depth`,height:`Height`}};function Vd(e){let[t,n]=(0,Y.useState)(oi(2)),[r,a]=(0,Y.useState)(oi(1/2)),[o,s]=(0,Y.useState)(oi(30)),c=(t,n,r)=>(0,Z.jsx)(i,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),l=e.draft,u=l?.target,d=u?.kind===`face`?e.designs.find(e=>e.id===u.designId):void 0,f=u?.kind===`face`?`${d?.name??`the shape`}'s ${Zr(u.face.axis,u.face.side)}`:`the floor`,p=(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!l)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face for the center (it snaps to the middle and the edges), or the floor for a cylinder. Then click the edge or type the diameter (2 Enter), then how far (1/2 Enter out, -1/2 in).`});let m=Id(l),h=m.u1-m.u0,g={u:(m.u0+m.u1)/2,v:(m.v0+m.v1)/2},_=t=>e.setDraft({...l,a:g,b:{u:g.u+t/2,v:g.v},hover:null});if(!l.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Circle on `,f]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click its edge, or type the diameter:`}),c(`Diameter`,t,n),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>_(t),children:`Use this size`}),p]});if(u?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A cylinder on the floor`}),c(`Diameter`,h,_),c(`Height`,o,s),(0,Z.jsx)(`button`,{className:`primary`,disabled:h<1,onClick:()=>{e.onAddAt(m.u0,m.v0,h,h,o,!0),e.setDraft(null)},children:`Make it a cylinder`}),p]});if(u?.kind!==`face`||!d)return null;let v=u.face.rect,y=u.face.axis===`z`?[`Center from its left edge`,`Center from its back edge`]:u.face.axis===`x`?[`Center from its back edge`,`Center from its bottom edge`]:[`Center from its left edge`,`Center from its bottom edge`],b=(t,n)=>e.setDraft({...l,a:{u:t,v:n},b:{u:t+h/2,v:n}}),x=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:d.id,axis:u.face.axis,side:u.face.side,at:u.face.at,rect:$n(g,h/2),by:t,round:!0,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(d.id)},S=Nr(br(d.steps)),C=S?2*Math.max(S.x1-S.x0,S.y1-S.y0,S.z1-S.z0):oi(100);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Circle on `,f]}),c(y[0],g.u-v.u0,e=>b(v.u0+e,g.v)),c(y[1],g.v-v.v0,e=>b(g.u,v.v0+e)),c(`Diameter`,h,_),c(`How far`,r,a),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{disabled:h<1,onClick:()=>x(r),children:`Push out`}),(0,Z.jsx)(`button`,{disabled:h<1,onClick:()=>x(-r),children:`Pull in`})]}),(0,Z.jsx)(`button`,{disabled:h<1,onClick:()=>x(-C,!0),title:`A hole right through, however thick it is`,children:`Hole right through`}),p]})}function Hd(e){let[t,n]=(0,Y.useState)(oi(1)),[r,a]=(0,Y.useState)(oi(30)),o=(t,n,r)=>(0,Z.jsx)(i,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),s=e.draft,c=s?.target,l=c?.kind===`face`?e.designs.find(e=>e.id===c.designId):void 0,u=c?.kind===`face`?`${l?.name??`the shape`}'s ${Zr(c.face.axis,c.face.side)}`:`the floor`,d=(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!s)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click point to point on a face (or the floor). Lines go square on their own near square; the arrow keys lock them (→ red, ← green, ↑ blue). Type a length and Enter for an exact one. Click the first point, or Enter, to close the shape.`});let f=s.pts??[s.a];if(!s.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Lines on `,u]}),(0,Z.jsxs)(`p`,{className:`muted small`,children:[f.length,` point`,f.length===1?``:`s`,`. `,f.length>=3?`Click the first point (or Enter) to close the shape.`:`Keep clicking; type a length and Enter for an exact one.`,s.lock?` Locked square (an arrow key again lets go).`:``]}),f.length>=3&&(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...s,b:f[0],hover:null}),children:`Close the shape`}),(0,Z.jsx)(`button`,{disabled:f.length<2,onClick:()=>e.setDraft({...s,pts:f.slice(0,-1)}),children:`Take back the last point`}),d]});if(c?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`A `,f.length,`-sided shape on the floor`]}),o(`Height`,r,a),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>{e.onAddShape(f,r),e.setDraft(null)},children:`Make it a shape`}),d]});if(c?.kind!==`face`||!l)return null;let p=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:l.id,axis:c.face.axis,side:c.face.side,at:c.face.at,poly:f,by:t,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(l.id)},m=Nr(br(l.steps)),h=m?2*Math.max(m.x1-m.x0,m.y1-m.y0,m.z1-m.z0):oi(100);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`A `,f.length,`-sided shape on `,u]}),o(`How far`,t,n),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{onClick:()=>p(t),children:`Push out`}),(0,Z.jsx)(`button`,{onClick:()=>p(-t),children:`Pull in`})]}),(0,Z.jsx)(`button`,{onClick:()=>p(-h,!0),title:`Cut the shape right through, however thick it is`,children:`Cut right through`}),d]})}function Ud(e){let[t,n]=(0,Y.useState)(``),[r,i]=(0,Y.useState)(null),a=or(e.sizes,e.inputUnit),o=()=>{let r=rr(t);if(!r)return i(`Type a name, = and its size: leg = 28`);e.run({name:`size.set`,inputs:{name:r.name,expr:r.expr,unit:e.inputUnit}}),n(``),i(null)};return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Z.jsx)(`strong`,{children:`Sizes`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Type a name wherever a size goes (leg, leg - 3/4). Change one here and every shape using it follows.`}),a.length>0&&(0,Z.jsx)(`table`,{className:`sizes-table`,children:(0,Z.jsx)(`tbody`,{children:a.map(t=>(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`row`,children:t.name}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`input`,{"aria-label":`${t.name} is`,defaultValue:t.expr,onKeyDown:e=>{e.key===`Enter`&&e.target.blur()},onBlur:n=>{let r=n.target.value.trim();r&&r!==t.expr&&e.run({name:`size.set`,inputs:{name:t.name,expr:r,unit:e.inputUnit}})}},t.expr)}),(0,Z.jsx)(`td`,{className:`sizes-value`,children:t.value.ok?si(t.value.mm,e.display):(0,Z.jsx)(`span`,{className:`sizes-bad`,title:t.value.error,children:`?`})}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`button`,{className:`link`,title:`Take away ${t.name} (only when nothing uses it)`,"aria-label":`Take away ${t.name}`,onClick:()=>e.run({name:`size.remove`,inputs:{name:t.name}}),children:(0,Z.jsx)(B,{name:`close`,size:14})})})]},t.name))})}),(0,Z.jsx)(`input`,{"aria-label":`A new size`,placeholder:`leg = 28`,value:t,onChange:e=>(n(e.target.value),i(null)),onKeyDown:e=>e.key===`Enter`&&o()}),r&&(0,Z.jsx)(`p`,{className:`small sizes-bad`,children:r})]})}function Wd(e){return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Z.jsx)(`strong`,{children:`Dimensions`}),e.dims.length===0?(0,Z.jsx)(`p`,{className:`muted small`,children:`None yet. Dimension (D): click two points and pull the line out.`}):(0,Z.jsx)(`table`,{className:`sizes-table`,children:(0,Z.jsx)(`tbody`,{children:e.dims.map(t=>(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`row`,children:t.text}),(0,Z.jsx)(`td`,{className:`muted`,children:t.on}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`button`,{className:`link`,title:`Take this dimension away`,"aria-label":`Take away ${t.text}`,onClick:()=>e.onRemove(t.id),children:(0,Z.jsx)(B,{name:`close`,size:14})})})]},t.id))})})]})}var Gd={select:`Click a shape to pick it; drag on the floor to box several.`,box:`Drag a footprint, then raise it.`,line:`Click point to point; close on the first.`,arc:`Click both ends, then bulge it.`,rect:`Corner to corner on a face or the floor.`,circle:`Center, then out to the edge.`,board:`Pick the stock, click both ends.`,angle:`Miter an end, taper a leg, or lean it.`,push:`Push a face in or pull it out.`,offset:`An outline set in from a face's edges.`,follow:`Run a drawn profile along edges.`,edge:`Click an edge, type the radius.`,move:`Grab a point, put it on another. Ctrl copies.`,rotate:`Turn a shape, 15° at a time or typed.`,mirror:`Mirror across a face or plane. Ctrl copies.`,scale:`Drag a corner, or type a factor or size.`,copy:`Move that leaves the original; x4 for a row.`,dim:`A measurement that stays on the model.`,tape:`Measure, or set guide lines.`,section:`Cut the view open to see inside.`,name:`Name the picked shape.`,delete:`Click a shape to take it away.`},Kd=`#33414a`,qd=`#1d6fb8`,Jd=`#dcc8a4`,Yd=e=>e.still?null:(0,Z.jsx)(`animate`,{attributeName:e.on,values:e.values,dur:`${e.dur??2.4}s`,repeatCount:`indefinite`}),Xd=e=>e.still?null:(0,Z.jsx)(`animateTransform`,{attributeName:`transform`,type:e.type??`translate`,values:e.values,dur:`2.4s`,repeatCount:`indefinite`}),Zd=e=>(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`path`,{d:`M0 0 L0 11 L3 8.5 L5 13 L7 12 L5 7.5 L9 7.5 Z`,fill:`#fff`,stroke:Kd,strokeWidth:`1`}),e.still?(0,Z.jsx)(`animateTransform`,{attributeName:`transform`,type:`translate`,values:e.path.split(`;`)[0],dur:`1s`,fill:`freeze`}):(0,Z.jsx)(Xd,{values:e.path})]}),Qd=(e,t,n,r,i=Jd)=>(0,Z.jsx)(`rect`,{x:e,y:t,width:n,height:r,fill:i,stroke:Kd,strokeWidth:`1`});function $d(e,t){let n={still:t};switch(e){case`select`:return(0,Z.jsxs)(Z.Fragment,{children:[Qd(34,18,28,22),(0,Z.jsx)(`rect`,{x:`34`,y:`18`,width:`28`,height:`22`,fill:qd,opacity:`0.35`,children:(0,Z.jsx)(Yd,{on:`opacity`,values:`0;0;0.4;0.4;0`,...n})}),(0,Z.jsx)(Zd,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]});case`box`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`rect`,{x:`26`,y:`34`,width:`40`,height:`10`,fill:Jd,stroke:Kd,children:[(0,Z.jsx)(Yd,{on:`width`,values:`2;40;40;40;2`,...n}),(0,Z.jsx)(Yd,{on:`y`,values:`34;34;14;14;34`,...n}),(0,Z.jsx)(Yd,{on:`height`,values:`10;10;30;30;10`,...n})]}),(0,Z.jsx)(Zd,{path:`28 40;66 40;66 14;66 14;28 40`,...n})]});case`rect`:return(0,Z.jsxs)(Z.Fragment,{children:[Qd(16,8,64,40,`#ece2cc`),(0,Z.jsxs)(`rect`,{x:`30`,y:`18`,width:`34`,height:`20`,fill:qd,fillOpacity:`0.25`,stroke:qd,children:[(0,Z.jsx)(Yd,{on:`width`,values:`1;34;34;1`,...n}),(0,Z.jsx)(Yd,{on:`height`,values:`1;20;20;1`,...n})]}),(0,Z.jsx)(Zd,{path:`30 18;64 38;64 38;30 18`,...n})]});case`angle`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M14 22 L66 22 L78 34 L14 34 Z`,fill:Jd,stroke:Kd}),(0,Z.jsx)(`path`,{d:`M66 22 L80 22 L80 34 L78 34 Z`,fill:Jd,stroke:Kd,children:(0,Z.jsx)(Xd,{values:`0 0;0 0;6 8;6 8;0 0`,...n})}),(0,Z.jsx)(Zd,{path:`78 30;72 26;72 26;72 26;78 30`,...n})]});case`board`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`rect`,{x:`18`,y:`22`,width:`60`,height:`12`,fill:Jd,stroke:Kd,children:(0,Z.jsx)(Yd,{on:`width`,values:`1;60;60;1`,...n})}),(0,Z.jsx)(`circle`,{cx:`18`,cy:`22`,r:`3`,fill:Kd}),(0,Z.jsx)(Zd,{path:`18 22;78 22;78 22;18 22`,...n})]});case`circle`:return(0,Z.jsxs)(Z.Fragment,{children:[Qd(16,8,64,40,`#ece2cc`),(0,Z.jsx)(`circle`,{cx:`48`,cy:`28`,r:`14`,fill:qd,fillOpacity:`0.25`,stroke:qd,children:(0,Z.jsx)(Yd,{on:`r`,values:`1;15;15;1`,...n})}),(0,Z.jsx)(Zd,{path:`48 28;63 28;63 28;48 28`,...n})]});case`line`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M20 44 L20 14 L52 14 L74 44 Z`,fill:`none`,stroke:qd,strokeWidth:`2`,strokeDasharray:`130`,children:(0,Z.jsx)(Yd,{on:`stroke-dashoffset`,values:`130;0;0;130`,...n})}),(0,Z.jsx)(`circle`,{cx:`20`,cy:`44`,r:`3.5`,fill:`#2e9e3e`})]});case`arc`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M22 40 Q48 4 74 40`,fill:`none`,stroke:qd,strokeWidth:`2`,children:(0,Z.jsx)(Yd,{on:`d`,values:`M22 40 Q48 40 74 40;M22 40 Q48 4 74 40;M22 40 Q48 4 74 40;M22 40 Q48 40 74 40`,...n})}),(0,Z.jsx)(`circle`,{cx:`22`,cy:`40`,r:`3`,fill:Kd}),(0,Z.jsx)(`circle`,{cx:`74`,cy:`40`,r:`3`,fill:Kd})]});case`push`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M22 28 L62 28 L62 46 L22 46 Z`,fill:`#c9b089`,stroke:Kd,children:(0,Z.jsx)(Yd,{on:`d`,values:`M22 28 L62 28 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 28 L62 28 L62 46 L22 46 Z`,...n})}),(0,Z.jsx)(Zd,{path:`66 26;66 10;66 10;66 26`,...n})]});case`offset`:return(0,Z.jsxs)(Z.Fragment,{children:[Qd(18,8,60,40),(0,Z.jsxs)(`rect`,{x:`26`,y:`16`,width:`44`,height:`24`,fill:`none`,stroke:qd,strokeWidth:`1.5`,children:[(0,Z.jsx)(Yd,{on:`x`,values:`18;26;26;18`,...n}),(0,Z.jsx)(Yd,{on:`y`,values:`8;16;16;8`,...n}),(0,Z.jsx)(Yd,{on:`width`,values:`60;44;44;60`,...n}),(0,Z.jsx)(Yd,{on:`height`,values:`40;24;24;40`,...n})]})]});case`follow`:return(0,Z.jsxs)(Z.Fragment,{children:[Qd(20,22,56,24),(0,Z.jsx)(`path`,{d:`M20 22 L76 22 L76 46`,fill:`none`,stroke:`#a9845a`,strokeWidth:`7`,strokeDasharray:`82`,children:(0,Z.jsx)(Yd,{on:`stroke-dashoffset`,values:`82;0;0;82`,...n})})]});case`edge`:return(0,Z.jsx)(`path`,{d:`M22 14 L70 14 Q74 14 74 18 L74 44 L22 44 Z`,fill:Jd,stroke:Kd,children:(0,Z.jsx)(Yd,{on:`d`,values:`M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z`,...n})});case`move`:case`copy`:return(0,Z.jsxs)(Z.Fragment,{children:[e===`copy`&&Qd(12,22,18,20),(0,Z.jsxs)(`g`,{children:[Qd(12,22,18,20,e===`copy`?`#bcd6ee`:Jd),(0,Z.jsx)(Xd,{values:`0 0;48 0;48 0;0 0`,...n})]}),(0,Z.jsx)(Zd,{path:`24 32;72 32;72 32;24 32`,...n})]});case`rotate`:return(0,Z.jsxs)(`g`,{children:[Qd(30,20,36,16),(0,Z.jsx)(Xd,{type:`rotate`,values:`0 48 28;90 48 28;90 48 28;0 48 28`,...n})]});case`mirror`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M18 14 L40 22 L40 44 L18 44 Z`,fill:Jd,stroke:Kd}),(0,Z.jsx)(`line`,{x1:`48`,y1:`8`,x2:`48`,y2:`50`,stroke:qd,strokeDasharray:`4 3`}),(0,Z.jsx)(`path`,{d:`M78 14 L56 22 L56 44 L78 44 Z`,fill:`#bcd6ee`,stroke:Kd,children:(0,Z.jsx)(Yd,{on:`opacity`,values:`0;1;1;0`,...n})})]});case`scale`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`rect`,{x:`22`,y:`26`,width:`26`,height:`20`,fill:Jd,stroke:Kd,children:[(0,Z.jsx)(Yd,{on:`width`,values:`26;52;52;26`,...n}),(0,Z.jsx)(Yd,{on:`y`,values:`26;8;8;26`,...n}),(0,Z.jsx)(Yd,{on:`height`,values:`20;38;38;20`,...n})]}),(0,Z.jsx)(Zd,{path:`48 26;74 8;74 8;48 26`,...n})]});case`dim`:case`tape`:return(0,Z.jsxs)(Z.Fragment,{children:[Qd(18,30,60,16),(0,Z.jsx)(`line`,{x1:`18`,y1:`20`,x2:`78`,y2:`20`,stroke:qd,strokeWidth:`1.5`,strokeDasharray:e===`tape`?`4 3`:void 0,children:(0,Z.jsx)(Yd,{on:`x2`,values:`18;78;78;18`,...n})}),(0,Z.jsx)(`path`,{d:`M18 15 L18 28 M78 15 L78 28`,stroke:qd}),(0,Z.jsx)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:Kd,children:`24"`})]});case`section`:return(0,Z.jsxs)(Z.Fragment,{children:[Qd(18,12,60,32),(0,Z.jsx)(`rect`,{x:`38`,y:`12`,width:`18`,height:`12`,fill:`#fff`,stroke:Kd}),(0,Z.jsx)(`rect`,{x:`18`,y:`12`,width:`14`,height:`32`,fill:`#f7f5f1`,opacity:`0.95`,children:(0,Z.jsx)(Yd,{on:`width`,values:`0;30;30;0`,...n})}),(0,Z.jsxs)(`line`,{x1:`48`,y1:`6`,x2:`48`,y2:`50`,stroke:`#7a4a2a`,strokeWidth:`2.5`,children:[(0,Z.jsx)(Yd,{on:`x1`,values:`18;48;48;18`,...n}),(0,Z.jsx)(Yd,{on:`x2`,values:`18;48;48;18`,...n})]})]});case`name`:return(0,Z.jsxs)(Z.Fragment,{children:[Qd(30,24,36,22),(0,Z.jsx)(`rect`,{x:`26`,y:`6`,width:`44`,height:`14`,rx:`3`,fill:`#fff`,stroke:qd}),(0,Z.jsxs)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:Kd,children:[`Leg`,(0,Z.jsx)(Yd,{on:`opacity`,values:`0;1;1;0`,...n})]})]});case`delete`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`g`,{children:[Qd(34,18,28,22),(0,Z.jsx)(Yd,{on:`opacity`,values:`1;1;0;0;1`,...n})]}),(0,Z.jsx)(Zd,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]})}}function ef(e){let t=e.still??(typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches);return(0,Z.jsxs)(`div`,{className:`tool-tip`,role:`tooltip`,style:{top:e.top,left:e.left},children:[(0,Z.jsxs)(`div`,{className:`tip-head`,children:[(0,Z.jsx)(`span`,{children:e.label}),e.keyName&&(0,Z.jsx)(`kbd`,{children:e.keyName})]}),(0,Z.jsx)(`svg`,{viewBox:`0 0 96 56`,"aria-hidden":`true`,children:$d(e.tool,t)}),(0,Z.jsx)(`p`,{children:Gd[e.tool]}),e.more&&(0,Z.jsx)(`p`,{className:`tip-more`,children:e.more})]})}function tf(e){let[t,n]=(0,Y.useState)(!1),r=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{if(!t)return;let e=e=>!r.current?.contains(e.target)&&n(!1),i=e=>e.key===`Escape`&&n(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,i),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,i)}},[t]),(0,Z.jsxs)(`div`,{className:`sketch-more`,ref:r,children:[(0,Z.jsx)(`button`,{className:`sketch-more-button${t||e.lit?` on`:``}`,"aria-expanded":t,"aria-haspopup":`menu`,"aria-label":e.label??`More: the view and the Library`,title:e.title??`Reset view, Render, the room, the Library`,onClick:()=>n(!t),children:(0,Z.jsx)(B,{name:`more`,size:20})}),t&&(0,Z.jsxs)(`div`,{className:`sketch-more-menu`,role:`menu`,children:[e.items.map(e=>(0,Z.jsxs)(`button`,{...e.on===void 0?{role:`menuitem`}:{role:`menuitemcheckbox`,"aria-checked":e.on},title:e.title,disabled:e.disabled,onClick:()=>{n(!1),e.run()},children:[e.icon?(0,Z.jsx)(B,{name:e.icon}):(0,Z.jsx)(`span`,{className:`sketch-more-gap`,"aria-hidden":`true`}),(0,Z.jsx)(`span`,{children:e.label}),e.on&&(0,Z.jsx)(B,{name:`check`})]},e.label)),e.note===void 0?(0,Z.jsx)(`p`,{className:`sketch-more-note`,children:`Tap with two fingers to undo, three to redo. Double-tap the model to centre the view there.`}):e.note]})]})}var nf={select:[4,3],other:[7,7]},rf=`#16191d`,af=`#ffffff`;function of(e,t,n,r){let i=(i,a)=>`<g transform="translate(${n} ${r}) scale(${t})" fill="none" stroke="${i}" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round">${e}</g>`;return i(af,4.5)+i(rf,2)}var sf=`#f26b00`;function cf(e,t,n){let r=t.replace(/<!--[\s\S]*?-->/g,``).trim();if(e===`select`){let[e,t]=nf.select,n=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${of(r,1.05,1,1)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(n)}") ${e} ${t}, default`}let[i,a]=nf.other,o=(e,t)=>`<path d="M${i} 1v12M1 ${a}h12" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`,[s,c]=n===`center`?[22.4,22.4]:[16.5,16.5],l=n?`<circle cx="${s}" cy="${c}" r="3.2" fill="${sf}" stroke="${af}" stroke-width="1.5"/>`:``,u=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${o(af,3.5)}${o(rf,1.5)}${of(r,.7,14,14)}${l}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(u)}") ${i} ${a}, crosshair`}var lf=()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: fine)`).matches;function uf(e,t,n,r){if(e.reduce((e,t)=>e+t,0)+r*Math.max(0,e.length-1)<=t)return e.length;let i=n,a=0;for(let n of e){if(i+r+n>t)break;i+=r+n,a++}return a}function df(e,t,n){return e.target.kind===`floor`?{kind:`floor`,by:Math.abs(t)}:n?{kind:`piece`,by:Math.abs(t),why:`ctrl`}:t<0?{kind:`cut`,by:t}:e.piece?{kind:`piece`,by:t,why:`box`}:{kind:`add`,by:t}}function ff(e,t){return e>0&&t!==void 0&&t<0?-e:e}function pf(e,t,n){switch(e.kind){case`floor`:return`A new piece on the floor`;case`cut`:return`${n!==void 0&&-e.by>=n-.01?`Cutting a hole through ${t}`:`Cutting into ${t}`} · Ctrl makes a new piece`;case`add`:return`Adding to ${t} · Ctrl makes a new piece`;case`piece`:return e.why===`ctrl`?`A new piece out from ${t} (Ctrl)`:`A new piece out from ${t} · push in instead to cut into it`}}function mf(e,t){let n={u0:Math.max(e.u0,t.u0),v0:Math.max(e.v0,t.v0),u1:Math.min(e.u1,t.u1),v1:Math.min(e.v1,t.v1)};return n.u1-n.u0>=1&&n.v1-n.v0>=1?n:null}function hf(e,t,n,r,i){if(Math.abs(e.at.angle%360)>1e-6)return null;let a=e=>n.side>0?e:e-i;if(n.axis===`z`)return{poly:r.map(t=>({...t,u:t.u+e.at.x,v:t.v+e.at.y})),x:0,y:0,height:i,z:Math.max(0,a(n.at+t))};let o=n.axis===`y`?e.at.x:e.at.y,s=r.map(e=>({...e,u:e.u+o,v:e.v+t})),c=a(n.at+(n.axis===`y`?e.at.y:e.at.x));return{stand:n.axis,poly:s,thick:i,x:n.axis===`x`?c:0,y:n.axis===`y`?c:0,z:0}}function gf(e,t,n){return e===`push`||e===`box`||t.piece||t.whole?!0:t.shape===`line`?n.pullOn||t.target.kind===`floor`:n.riseOn?!0:n.finger?n.pullOn||t.target.kind===`floor`:!1}function _f(e){let t=e,n=new Set;return{get:()=>t,set:e=>{let r=typeof e==`function`?e(t):e;if(!Object.is(r,t)){t=r;for(let e of[...n])e()}},subscribe:e=>(n.add(e),()=>void n.delete(e))}}function vf(e){return(0,Y.useSyncExternalStore)(e.subscribe,e.get,e.get)}var yf=[`flat`,`front`,`side`],bf=_f(`flat`),xf=()=>vf(bf),Sf=e=>yf[(yf.indexOf(e)+1)%yf.length],Cf=new Set([`line`,`arc`,`rect`,`board`]),wf=e=>e===`front`?`y`:e===`side`?`x`:null;function Tf(e){return e===`flat`?`Tab: draw standing up`:`Drawing standing up, facing the ${e===`front`?`front`:`side`} · Tab: ${e===`front`?`facing the side`:`flat on the floor`}`}function Ef(e,t,n){let r=n.axis===`y`?t.z:t.x;if(Math.abs(r)<1e-9)return null;let i=(n.at-(n.axis===`y`?e.z:e.x))/r;if(i<=0)return null;let a={x:e.x+t.x*i,y:e.y+t.y*i,z:e.z+t.z*i};return n.axis===`y`?{u:a.x,v:a.y}:{u:a.z,v:a.y}}function Df(e,t){return e.axis===`y`?{x:t.u,y:t.v,z:e.at}:{x:e.at,y:t.v,z:t.u}}var Of={on:!1},kf=e=>{Of.on=e.pointerType===`touch`},Af=(e,t)=>e?t.split(`with the mouse`).join(`with your finger`).split(`click`).join(`tap`).split(`type `).join(`key in `):t,jf=(e,t)=>e?Af(!0,t).split(`Ctrl: the other side of the line`).join(`other side on the pad`).split(`(A: all four)`).join(`(all four on the pad)`).split(`Click`).join(`Tap`).split(`Type `).join(`Key in `):t,Mf=()=>Of.on?20:8,Nf=e=>Of.on?e*2:e;function Pf(e,t){return!!t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>(e.pointerType===`touch`?12:4)}var Ff=new Set([`box`,`line`,`arc`,`rect`,`circle`,`push`,`offset`,`follow`,`edge`,`move`,`rotate`,`copy`,`mirror`,`scale`,`dim`,`tape`,`section`,`delete`]);function If(e){return e&&Ff.has(e)?{ONE:null,TWO:Vt.DOLLY_ROTATE}:{ONE:Vt.ROTATE,TWO:Vt.DOLLY_PAN}}var Lf=[`ArrowRight`,`red`,`Hold it to red (width)`,`arrowRight`],Rf=[`ArrowLeft`,`green`,`Hold it to green (depth)`,`back`],zf=[`ArrowUp`,`blue`,`Hold it to blue (up)`,`arrowUp`],Bf=[`⌀`,`⌀ across`,`A diameter: ⌀3`];function Vf(e){return!!e&&!Hf.has(e)}var Hf=new Set([`select`,`delete`,`dim`,`name`]);function Uf(e){switch(e){case`line`:case`arc`:return[Lf,Rf,zf,[`a`,`arc / line`,`Switch between arcs and straight sides`]];case`circle`:return[Bf];case`follow`:return[[`d`,`⌀ rod`,`A round rod: d1`]];case`edge`:return[[`c`,`c chamfer`,`c1/4: a chamfer instead of a round-over`]];case`move`:return[Lf,Rf,[`Control`,`Copy`,`Move a copy instead`]];case`mirror`:return[Lf,Rf,zf,[`Control`,`Copy`,`A mirrored copy`]];case`board`:return[Lf,Rf,zf,[`Control`,`other side`,`Put the board on the other side of the line`]];case`angle`:return[[`b`,`b bevel`,`b45: a bevel instead of a miter`],[`a`,`all four`,`Taper all four sides`]];case`scale`:return[[`ArrowRight`,`wide`,`Only wider or narrower`,`arrowRight`],[`ArrowLeft`,`deep`,`Only deeper or shallower`,`back`],[`ArrowUp`,`tall`,`Only taller or shorter`,`arrowUp`]];default:return[]}}var Wf=e=>!!e.asText;function Gf(e=550,t=(e,t)=>window.setTimeout(e,t),n=e=>window.clearTimeout(e)){let r=null,i=null,a=!1,o=()=>{r!==null&&n(r),r=null};return{down(n,s){o(),a=!1,i={x:n.clientX,y:n.clientY},r=t(()=>{r=null,a=s()},e)},move(e){r!==null&&Pf(e,i)&&o()},take(){o(),a=!0},cancel:o,pending:()=>r!==null,up(){o();let e=a;return a=!1,e}}}var Kf=_f(null);function qf(e,t){return e.find(e=>e.id===t)??e[0]??null}var Jf={z:[`x`,`y`],y:[`x`,`z`],x:[`y`,`z`]},Yf={x:`red`,y:`green`,z:`blue`},Xf=2;function Zf(e){return e===`front`?{normal:`y`,side:1}:e===`side`?{normal:`x`,side:1}:{normal:`z`,side:1}}function Qf(e,t,n){let[r,i]=Jf[n],a=t[r]-e[r],o=t[i]-e[i],s=Math.abs(Math.atan2(o,a)*180/Math.PI);if(Math.min(s%90,90-s%90)>Xf)return t;let c=Math.abs(a)>=Math.abs(o);return{...t,[r]:c?t[r]:e[r],[i]:c?e[i]:t[i]}}function $f(e,t,n,r){let[i,a]=Jf[r],o=t[i]-e[i],s=t[a]-e[a],c=Math.hypot(o,s)||1,[l,u]=Math.hypot(o,s)<1e-9?[1,0]:[o/c,s/c];return{...e,[i]:e[i]+l*n,[a]:e[a]+u*n}}function ep(e,t,n,r,i){let[a,o]=Jf[n.normal],s=t[a]-e[a],c=t[o]-e[o],l=Math.hypot(s,c);if(l<1)return null;let u=n.side*(i?-1:1),d=-c/l*u*r,f=s/l*u*r,p=e=>({...e,[a]:e[a]+d,[o]:e[o]+f});return[e,t,p(t),p(e)]}function tp(e){let t=null,n=null,r=``,i=!1,a=null,o=()=>t&&a&&a!==t.flat.normal?{...t.at,[a]:t.at[a]+1e3}:null,s={x:60,y:60},c=()=>e.stock(),l=l=>{let d=c();if(!d)return e.show(null,{mouse:s,text:`No stock to draw with`,sub:`Add a board width to a material in the materials list`});let f=`${d.short} · ${e.format(d.thickness)} × ${e.format(d.width)}${d.guess?` (sizes not measured yet)`:``}`;if(!t)return e.show(null,{mouse:s,text:`Click where the ${d.short} starts`,sub:f});let p=n?ep(t.at,n,t.flat,d.width,i):null,m=n?Math.hypot(n.x-t.at.x,n.y-t.at.y,n.z-t.at.z):0;if(r)return e.show(u()??p,{mouse:s,text:`${r}▏ Enter`,sub:l??`a ${d.short} that long (length, or length,width)`});let h=o()?` · along ${Yf[a]}`:``;e.show(p,{mouse:s,text:m>=1?e.format(m):`${f}${h}${i?` · other side`:``}`,sub:l??`${d.short} · click where it ends, or type its length · Ctrl: the other side of the line`})},u=()=>{let a=c();if(!a||!t||!r.trim())return null;let[s,l]=r.split(`,`),u=e.read(s.trim());if(!u.ok||!(u.mm>0))return null;let d=l!==void 0&&l.trim()?e.read(l.trim()):null,f=d&&d.ok&&d.mm>0?d.mm:a.width;return ep(t.at,$f(t.at,n??o()??t.at,u.mm,t.flat.normal),t.flat,f,i)},d=()=>{t=n=null,r=``,i=!1,a=null,e.show(null,null)},f=(n,r)=>{let a=c();if(!a||!t)return`Pick the stock first.`;let o=Mi(t.at,n,t.flat,{thickness:a.thickness,width:r??a.width},i);return typeof o==`string`?o:(e.run({name:`design.board`,inputs:{roomId:e.roomId(),stockId:a.id,a:t.at,b:n,normal:t.flat.normal,side:t.flat.side,...i?{flip:!0}:{},...r===void 0?{}:{width:r}}}),null)},p=n=>{if(!t)return null;let r=t.flat.normal,i=e.spot(n),a=i&&Math.abs(i.at[r]-t.at[r])<.5?i.at:null,o=a??e.onFlat(n,t.at,r);return o?a?o:Qf(t.at,o,r):null};return{reset:d,active:()=>!!t,move(r){if(s=e.mouse(r),!t)return e.spot(r),l();n=p(r)??n,n&&(a=null),l()},click(i){if(s=e.mouse(i),!c())return l();if(!t){let a=e.spot(i);return a?a.face?(t={at:a.at,flat:a.face===`floor`?Zf(e.plane()):a.face},n=null,r=``,l()):e.show(null,{mouse:s,text:`Not a flat, square face`,sub:`Start the board on the floor or on a flat face`}):void 0}let a=p(i)??n;if(!a)return;let o=f(a);if(o)return l(o);d()},key(s){if(!t)return!1;let c=s.target;if(c&&(c.tagName===`INPUT`||c.tagName===`TEXTAREA`||c.isContentEditable))return!1;let u=()=>(s.preventDefault(),s.stopPropagation(),!0);if(s.key===`Control`)return i=!i,l(),u();if(s.ctrlKey||s.metaKey||s.altKey)return!1;if(s.key===`Escape`)return d(),u();let p={ArrowRight:`x`,ArrowLeft:`y`,ArrowUp:`z`}[s.key];if(p)return p===t.flat.normal?(l(`Not ${Yf[p]} here: the board lies on this flat`),u()):(a=p,n=null,l(),u());if(s.key===`Backspace`)return r=r.slice(0,-1),l(),u();if(s.key===`Enter`){if(!r.trim())return!1;let[i,a]=r.split(`,`),s=e.read(i.trim());if(!s.ok||!(s.mm>0))return l(s.ok?`How long?`:s.error),u();let c;if(a!==void 0&&a.trim()){let t=e.read(a.trim());if(!t.ok||!(t.mm>0))return l(t.ok?`How wide?`:t.error),u();c=t.mm}let p=f($f(t.at,n??o()??t.at,s.mm,t.flat.normal),c);return p?(r=``,l(p),u()):(d(),u())}return s.key.length===1&&(Wf(s)||(r?/^[\d.,/ "'\-+()*mcin]$/.test(s.key):/^[\d.]$/.test(s.key)))?(r+=s.key,l(),u()):!1}}}var np=[{mode:`end`,label:`End`,words:`Miter or bevel an end`},{mode:`taper`,label:`Taper`,words:`Taper a leg or a side`},{mode:`lean`,label:`Lean`,words:`Set a piece leaning`}],rp=_f(`end`);function ip(e){let t=/^\s*(b(?:evel)?|m(?:itre|iter)?)?\s*(\d+(?:\.\d+)?)\s*°?\s*$/i.exec(e);if(!t)return null;let n=Number(t[2]);return n>0?{how:t[1]&&/^b/i.test(t[1])?`bevel`:`miter`,deg:n}:null}function ap(e,t,n){let[r]=ir(e.axis),i=e.rect;return n===r?t.u>=(i.u0+i.u1)/2?1:-1:t.v>=(i.v0+i.v1)/2?1:-1}function op(e,t,n,r){let i=(t===`u`?e.u1-e.u0:e.v1-e.v0)*Math.tan(r*Math.PI/180);return[[e.u0,e.v0],[e.u1,e.v0],[e.u1,e.v1],[e.u0,e.v1]].map(([r,a])=>{let o=t===`u`?r===e.u1:a===e.v1;return{u:r,v:a,back:n===1===o?0:i}})}function sp(e,t,n,r,i,a){let[o,s,c,l]=t===`u`?[e.u0,e.u1,e.v0,e.v1]:[e.v0,e.v1,e.u0,e.u1],u=n>0?o:s,d=n>0?s:o,f=u+n*r,p=(e,n,r)=>t===`u`?{u:e,v:n,back:r}:{u:n,v:e,back:r};return[p(u,c,0),p(u,l,0),p(f,l,0),p(d,l-a.hi,i),p(d,c+a.lo,i),p(f,c,0)]}function cp(e,t,n,r,i){let a=Nr(br(e.steps));if(!a||!t.length)return null;let o=e=>a[`${e}1`]-a[`${e}0`],s=new Set(t.map(e=>e.axis)),c=[`x`,`y`,`z`].filter(e=>!s.has(e)).sort((e,t)=>o(t)-o(e))[0];if(!c||!s.has(n.axis)||r<0||r>=o(c)-1||!(i>0))return null;for(let e of s)if(i>=o(e)-.01)return null;let l=(e,n)=>t.some(t=>t.axis===e&&t.side===n),u=(e,t)=>l(e,t)?(o(e)-i)/(l(e,-t)?2:1):0,d=[`x`,`y`,`z`].find(e=>e!==c&&e!==n.axis);return{along:c,foot:c===`z`?-1:1,comesIn:u(n.axis,n.side),lo:u(d,-1),hi:u(d,1)}}function lp(e,t){let n=Nr(br(e.steps));if(!n)return null;let[r,i]=ir(t),a=e=>n[`${e}1`]-n[`${e}0`];return a(r)>=a(i)?{miter:r,bevel:i}:{miter:i,bevel:r}}function up(e){let t=Nr(br(e.steps));if(!t)return null;let n=[`x`,`y`,`z`].slice().sort((e,n)=>t[`${n}1`]-t[`${n}0`]-(t[`${e}1`]-t[`${e}0`]))[0];return{along:n,sides:[`x`,`y`,`z`].filter(e=>e!==n).flatMap(e=>[{axis:e,side:1},{axis:e,side:-1}])}}function dp(e,t,n){let r=e.angle*Math.PI/180,i=n.x-t.x,a=n.y-t.y,o=i*Math.cos(r)+a*Math.sin(r),s=-i*Math.sin(r)+a*Math.cos(r),c=n.z-t.z,l=Math.abs(o)>=Math.abs(s)?`x`:`y`,u=l===`x`?o:s;return c<=1||Math.abs(u)<.5?null:{toward:l,deg:Math.round(Math.atan2(u,c)*180/Math.PI*100)/100}}function fp(e,t){let{rayAt:n,targetAt:r,pointOn:i,toWorld:a,toScreen:o,snapSpot:s,designNow:c,readLen:l}=e,{renderer:u,sketchNow:d,toolNow:f,runNow:p,roomNow:m,pickRef:h,setHint:g,setCarryInfo:_}=t,v=()=>d.current&&f.current===`angle`,y=``,b={x:60,y:60},x=null,S=null,C=null,w=e=>{let t=u.domElement.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},T=e=>{let t=n(e),a=r(t);if(a===`curved`||a===`blocked`||a.kind!==`face`)return null;let o=i(t,a);return o?{target:a,q:o}:null},E=e=>{let t=e.face.rect;return[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].flatMap(([t,n])=>{let r=a(e,{u:t,v:n});return r?[o(r)]:[]})},D=e=>g(e?{marker:null,guides:[],path:{pts:E(e),rubber:null,closed:!0}}:null),O=(e,t)=>{let n=e.face.rect,r=a(e,{u:n.u0,v:n.v0}),i=a(e,{u:n.u1,v:n.v0}),o=a(e,{u:n.u0,v:n.v1});if(!r||!i||!o||n.u1-n.u0<=0)return null;let s=i.clone().sub(r).cross(o.clone().sub(r)).normalize();return s.x*t.x+s.y*t.y+s.z*t.z<0&&s.negate(),{n:s,perMm:i.distanceTo(r)/(n.u1-n.u0)}},k=()=>{if(!S)return;let e=S.last,[t,n]=y.split(`,`),r=t===void 0?null:l(t.trim()),i=n!==void 0&&n.trim()?l(n.trim()):null,s=P(S.designId),c=s&&r?.ok&&i?.ok?cp(s,S.faces,{axis:e.face.axis,side:e.face.side},r.mm,i.mm):null,u=O(e,S.into);if(!c||!u)return D(e);let d=sp(e.face.rect,c.along===ir(e.face.axis)[0]?`u`:`v`,c.foot,r.ok?r.mm:0,c.comesIn,c).flatMap(t=>{let n=a(e,{u:t.u,v:t.v});return n?[o(n.addScaledVector(u.n,t.back*u.perMm))]:[]});g({marker:null,guides:[],path:{pts:d,rubber:null,closed:!0}})},A=()=>{if(!x)return k();let e=ip(y),t=P(x.target.designId),n=t?lp(t,x.target.face.axis):null,r=x.target.face.rect,i=a(x.target,{u:r.u0,v:r.v0}),s=a(x.target,{u:r.u1,v:r.v0}),c=a(x.target,{u:r.u0,v:r.v1});if(!e||e.deg>=89||!n||!i||!s||!c||r.u1-r.u0<=0)return D(x.target);let l=e.how===`miter`?n.miter:n.bevel,u=l===ir(x.target.face.axis)[0]?`u`:`v`,d=s.clone().sub(i).cross(c.clone().sub(i)).normalize();d.x*x.into.x+d.y*x.into.y+d.z*x.into.z<0&&d.negate();let f=s.distanceTo(i)/(r.u1-r.u0),p=op(r,u,ap(x.target.face,x.q,l),e.deg).flatMap(e=>{let t=a(x.target,{u:e.u,v:e.v});return t?[o(t.addScaledVector(d,e.back*f))]:[]});g({marker:null,guides:[],path:{pts:p,rubber:null,closed:!0}})},j=(e,t)=>_({mouse:b,text:e,...t?{sub:t}:{}}),M=()=>{x=S=C=null,y=``,g(null),_(null)},N=e=>p.current?.(e),P=e=>c(e)??null,F=()=>{let e=rp.get();if(e===`end`){let e=ip(y);return e?`a ${e.how===`miter`?`miter`:`bevel`} of ${e.deg}°`:`45 for a miter, b45 for a bevel`}return e===`taper`?`where it starts (from the top), then the size at the foot: 6,3/4`:`degrees from upright`};return{angling:v,reset:M,move(e){b=w(e);let t=rp.get();if(t===`lean`){if(!C){let t=T(e);return D(t?.target??null),j(t?`Click the piece at its foot`:`Click a piece at its foot`,`then the point its top leans to`)}let t=s(e),n=P(C.designId),r=t&&n?dp(n.at,C.foot,t.at):null;return t&&(C.toward={x:t.at.x,y:t.at.y}),j(y?`${y}▏ Enter`:r?`${Math.abs(r.deg)}°`:`Move to where the top leans`,y?F():`click there, or type the degrees and Enter`)}if(x||S&&y)return;let n=T(e);if(t===`end`)return D(n?.target??null),j(n?`Click this end`:`Click the end of a piece`,`then type the angle: 45 for a miter, b45 for a bevel`);S&&n&&n.target.designId===S.designId?D(n.target):D(n?.target??null),j(S?`${S.faces.length} side${S.faces.length===1?``:`s`} picked`:n?`Click a side to taper`:`Click a side of a piece`,S?`click another side (A: all four), then type where it starts and the foot size: 6,3/4`:`then more sides, then 6,3/4 and Enter`)},click(e){b=w(e);let t=rp.get();if(t===`lean`){if(!C){let t=T(e),n=s(e);return!t||!n?j(`${Of.on?`Tap`:`Click`} a piece at its foot`,`then the point its top leans to`):(C={designId:t.target.designId,foot:n.at,toward:{x:n.at.x,y:n.at.y}},y=``,h.current({designId:t.target.designId,face:null}),j(`Now the point its top leans to`,`click it, or type the degrees and Enter`))}let t=s(e),n=P(C.designId),r=t&&n?dp(n.at,C.foot,t.at):null;return r?(N({name:`design.lean`,inputs:{roomId:m.current,designId:C.designId,...r}}),M()):j(`Pick a point higher up and to one side`,`the top leans toward it`)}let r=T(e),i=n(e).ray.direction;if(!r)return j(t===`end`?`${Of.on?`Tap`:`Click`} the end of a piece`:`${Of.on?`Tap`:`Click`} a side of a piece`,`that missed it`);if(t===`end`)return x={...r,into:{x:i.x,y:i.y,z:i.z}},y=``,h.current({designId:r.target.designId,face:null}),D(r.target),j(`Type the angle and Enter`,`45 for a miter, b45 for a bevel · the half you clicked keeps the long point`);let a={axis:r.target.face.axis,side:r.target.face.side};S&&S.designId===r.target.designId||(S={designId:r.target.designId,faces:[],last:r.target,into:{x:i.x,y:i.y,z:i.z}});let o=S.faces.findIndex(e=>e.axis===a.axis&&e.side===a.side);o>=0?S.faces.splice(o,1):S.faces.push(a),S.last=r.target,S.into={x:i.x,y:i.y,z:i.z},h.current({designId:r.target.designId,face:null}),D(r.target),j(`${S.faces.length} side${S.faces.length===1?``:`s`} picked`,`click another side (A: all four), then type where it starts and the foot size: 6,3/4`)},key(e){if(v()&&Of.on&&!x&&!S&&!C&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.key===`a`||e.key===`b`))return j(e.key===`a`?`Tap a side of the piece first`:`Tap the end of a piece first`,e.key===`a`?`then all four`:`then b and the angle`),e.preventDefault(),e.stopPropagation(),!0;if(!v()||!x&&!S&&!C)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable)||e.ctrlKey||e.metaKey||e.altKey)return!1;let n=()=>(e.preventDefault(),e.stopPropagation(),!0);if(e.key===`Escape`)return M(),n();if(e.key===`Backspace`)return y=y.slice(0,-1),j(`${y}▏ Enter`,F()),A(),n();if(S&&!y&&(e.key===`a`||e.key===`A`)){let e=P(S.designId),t=e?up(e):null;return t&&(S.faces=t.sides),j(`All 4 sides picked`,`type where it starts and the foot size: 6,3/4`),n()}if(e.key===`Enter`){if(!y.trim())return!1;let e=e=>(j(`${y}▏ Enter`,e),n());if(x){let t=ip(y);if(!t)return e(`Type the angle: 45 for a miter, b45 for a bevel`);let r=P(x.target.designId),i=r?lp(r,x.target.face.axis):null;if(!i)return e(`That piece is gone`);let a=t.how===`miter`?i.miter:i.bevel;return N({name:`design.angleEnd`,inputs:{roomId:m.current,designId:x.target.designId,axis:x.target.face.axis,side:x.target.face.side,how:t.how,deg:t.deg,across:a,long:ap(x.target.face,x.q,a)}}),M(),n()}if(S){let[t,r]=y.split(`,`),i=t===void 0?null:l(t.trim()),a=r===void 0?null:l(r.trim());return!i?.ok||!a?.ok?e(`Where it starts, then the foot size: 6,3/4`):S.faces.length?(N({name:`design.taper`,inputs:{roomId:m.current,designId:S.designId,faces:S.faces,start:i.mm,size:a.mm}}),M(),n()):e(`Click the sides to taper first`)}if(C){let t=Number(y.replace(/°/g,``));if(!Number.isFinite(t)||t===0)return e(`Degrees from upright: 15`);let r=P(C.designId),i=r?dp(r.at,C.foot,{...C.toward,z:C.foot.z+1e3}):null,a=i?.toward??`x`,o=i&&Math.sign(i.deg)||1;return N({name:`design.lean`,inputs:{roomId:m.current,designId:C.designId,toward:a,deg:o*Math.abs(t)}}),M(),n()}}return e.key.length===1&&(Wf(e)||/^[\d.,/ "'\-+()bevlmitr°]$/i.test(e.key))?(y+=e.key,j(`${y}▏ Enter`,F()),A(),n()):!1}}}var pp=new Set([`select`,`move`,`copy`,`rotate`,`delete`]);function mp(e){let t=[];for(let n of e){let e=n.object.userData.designId;typeof e==`string`&&!t.some(t=>t.id===e)&&t.push({id:e,hit:n})}return t}function hp(e=4){let t=null,n=[],r=0,i=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);return{over(a,o,s){let c=!t||Math.hypot(a-t.x,o-t.y)>e;(c||!i(s,n))&&(r=0),c&&(t={x:a,y:o}),n=s},next(){n.length&&(r=(r+1)%n.length)},chosen:()=>n[r]??null,place:()=>({index:r,count:n.length}),click(a,o,s,c){return t&&Math.hypot(a-t.x,o-t.y)<=e&&i(s,n)&&c!==null&&c===n[r]?this.next():this.over(a,o,s),n[r]??null}}}var gp=_f(null);function _p(e,t){let n={select:`${t.name} · click to pick it`,move:`Move: ${t.name} · press on it to grab it`,copy:`Copy: ${t.name} · press on it to grab a copy`,rotate:`Rotate: ${t.name} · click it to turn it`,delete:`Delete: ${t.name} · click to take it away`},r=t.count>1?` · click again or Tab: the one behind it (${t.index+1} of ${t.count})`:``;return`${n[e]??t.name}${r}.`}var vp=_f(null);function yp(e,t,n){let r={corner:`corner`,midpoint:`middle of an edge`,center:`center`,edge:`edge`},i=e?r[e]??`point`:`point`;return t===`edge`?`${i[0].toUpperCase()}${i.slice(1)} onto ${n}'s edge`:`${i[0].toUpperCase()}${i.slice(1)} to ${n}'s ${r[t]??t}`}function bp(e){let[t,n]=(0,Y.useState)(N);(0,Y.useEffect)(()=>{if(e.dockable!==void 0||typeof window>`u`||!window.matchMedia)return;let t=window.matchMedia(M),r=()=>n(t.matches);return t.addEventListener?.(`change`,r),()=>t.removeEventListener?.(`change`,r)},[e.dockable]);let r=(e.dockable??t)&&!e.touch&&!e.phone,[o,u]=(0,Y.useState)(a),d=e=>(u(e),ke(e)),[f,p]=(0,Y.useState)(null),[m,h]=(0,Y.useState)(null),g=(0,Y.useRef)(null),_=()=>{let e=g.current,t=e?.closest(`.room-3d`);if(!e||!t)return null;let n=t.getBoundingClientRect(),r=e.querySelector(`.sketch-tool-bar`).getBoundingClientRect();return{room:t,a:n,at:{x:r.left-n.left,y:r.top-n.top},view:{w:n.width,h:n.height},bar:{w:r.width,h:r.height}}};(0,Y.useEffect)(()=>{let e=g.current?.closest(`.room-3d`);if(e)return r?e.dataset.toolDock=o.kind:delete e.dataset.toolDock,()=>void delete e.dataset.toolDock},[r,o.kind]),(0,Y.useEffect)(()=>{if(!r||o.kind!==`float`)return;let e=g.current?.closest(`.room-3d`);if(!e||typeof ResizeObserver>`u`)return;let t=()=>{let e=_();e&&u(t=>l(t,e.view,e.bar))},n=new ResizeObserver(t);return n.observe(e),t(),()=>n.disconnect()},[r,o.kind]),(0,Y.useEffect)(()=>{let e=()=>u(a());return window.addEventListener(Ge,e),()=>window.removeEventListener(Ge,e)},[]),(0,Y.useEffect)(()=>{if(!f)return;let e=e=>!e.target?.closest?.(`.dock-menu`)&&p(null),t=e=>e.key===`Escape`&&p(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t)}},[f]);let v=e=>{if(p(null),e!==`float`)return d({kind:e});let t=_();d(t?l({kind:`float`,x:t.at.x+(o.kind===`right`?-40:40),y:t.at.y+40},t.view,t.bar):{kind:`float`,x:60,y:80})},y=e=>{if(e.button!==0)return;e.preventDefault(),e.stopPropagation();let t=_(),n=g.current;if(!t||!n)return;let r=e.currentTarget;r.setPointerCapture?.(e.pointerId);let i={x:e.clientX-t.a.left-t.at.x,y:e.clientY-t.a.top-t.at.y},a=null,o=!1,s=e=>({pointer:{x:e.clientX-t.a.left,y:e.clientY-t.a.top},corner:{x:e.clientX-t.a.left-i.x,y:e.clientY-t.a.top-i.y}}),l=e=>{e.stopPropagation();let r=s(e);if(!o&&Math.hypot(r.pointer.x-i.x-t.at.x,r.pointer.y-i.y-t.at.y)<3)return;o=!0,n.classList.add(`dragging`),n.style.left=r.corner.x+`px`,n.style.top=r.corner.y+`px`;let l=c(r.pointer,r.corner,t.view,t.bar),u=l.kind===`float`?null:l.kind;u!==a&&h(a=u)},u=e=>{if(r.removeEventListener(`pointermove`,l),r.removeEventListener(`pointerup`,u),r.removeEventListener(`pointercancel`,u),n.classList.remove(`dragging`),n.style.left=``,n.style.top=``,h(null),!o||e.type===`pointercancel`)return;let i=s(e);d(c(i.pointer,i.corner,t.view,t.bar))};r.addEventListener(`pointermove`,l),r.addEventListener(`pointerup`,u),r.addEventListener(`pointercancel`,u)},b=e=>{if(e.key===`Enter`||e.key===` `||e.key===`ContextMenu`||e.key===`F10`&&e.shiftKey){e.preventDefault(),e.stopPropagation();let t=e.currentTarget.getBoundingClientRect();return p({x:t.left,y:t.bottom+4})}let t=_(),n=t&&E(o,t.at,e.key,e.shiftKey);n&&t&&(e.preventDefault(),e.stopPropagation(),d(l(n,t.view,t.bar)))},x=e=>{r&&(e.preventDefault(),p({x:e.clientX,y:e.clientY}))},[S,C]=(0,Y.useState)(!1),[w,T]=(0,Y.useState)(!1),[D,O]=(0,Y.useState)(()=>pe(!!e.touch,!!e.phone)),[k,A]=(0,Y.useState)(()=>!e.bar&&Ap(kp)),j=ye(),P=e=>(A(e),jp(kp,e)),[F,ee]=(0,Y.useState)(!1),te=ci();(0,Y.useEffect)(()=>{let t=We.current;if(!e.bar||!t)return;let n=()=>ee(t.scrollLeft+t.clientWidth<t.scrollWidth-1);n(),t.addEventListener(`scroll`,n,{passive:!0});let r=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return r?.observe(t),()=>{t.removeEventListener(`scroll`,n),r?.disconnect()}},[e.bar]),(0,Y.useLayoutEffect)(()=>{let t=We.current,n=t?.querySelector(`:scope > button.on`);if(!e.bar||!t||!n)return;let r=t.getBoundingClientRect(),i=n.getBoundingClientRect(),a=Op({left:r.left,right:r.right},{left:i.left,right:i.right},28);a&&(t.scrollLeft+=a)},[e.bar,D]);let ne=e=>Ue(e),[re,ie]=(0,Y.useState)(!1),[ae,oe]=(0,Y.useState)(null),se=xe(),ce=Ae.use(),le=Ie.use(),ue=(0,Y.useRef)(null),[de,fe]=(0,Y.useState)(null),me=(0,Y.useRef)(null),I=()=>{me.current!==null&&window.clearTimeout(me.current),me.current=null,fe(null)};(0,Y.useEffect)(()=>I,[]);let he=(e,t)=>{I();let n=t.closest(`.sketch-tools`);if(!n)return;let r=t.getBoundingClientRect(),i=n.getBoundingClientRect(),a=n.classList.contains(`dock-top`),o=n.classList.contains(`dock-right`);me.current=window.setTimeout(()=>fe(a?{tool:e,top:r.bottom-i.top+8,left:Math.max(0,r.left-i.left)}:{tool:e,top:Math.max(0,r.top-i.top-24),left:o?Math.max(0,r.left-i.left-250):r.right-i.left+10}),350)},L=(t,n=!1)=>{O(t),ie(n),e.onTool(t);let r=e.draft?.b&&!e.draft.offset;t!==D&&!(t===`push`&&r)&&e.setDraft(null)};(0,Y.useEffect)(()=>{if(!ae)return;let e=()=>oe(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[ae]);let ge=(e,t,n)=>oe({tool:e,x:t,y:n});(0,Y.useEffect)(()=>{if(e.touch||!lf())return;let t=null,n=()=>{t=g.current?.closest(`.room-3d`)?.querySelector(`canvas`)??null;let e=g.current?.querySelectorAll(`.sketch-tool-bar .sketch-icon svg`)[Be.findIndex(e=>e.id===D)];t&&e&&(t.style.cursor=cf(D,e.innerHTML,D===`rect`||D===`box`?le?`center`:`corner`:void 0))};n();let r=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(r),t&&(t.style.cursor=``)}},[D,e.touch,le]);let _e=(0,Y.useRef)(L);_e.current=L,(0,Y.useEffect)(()=>{e.registerPick?.(e=>_e.current(e))},[]);let[R,ve]=(0,Y.useState)({width:oi(36),depth:oi(24),height:oi(30)}),[be,Se]=(0,Y.useState)(oi(12)),[Ce,we]=(0,Y.useState)(1),[Te,Ee]=(0,Y.useState)(!0),[De,Oe]=(0,Y.useState)(null),[z,je]=(0,Y.useState)(``),V=e.picked,Me=V?{roomId:e.roomId,designId:V.id}:null,Pe=(t,n,r)=>(0,Z.jsx)(i,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),Fe=V?Nr(br(V.steps)):null,Le=Fe?Te?Fe.x1-Fe.x0:Fe.y1-Fe.y0:0,Re=De??Le,ze=(t,n)=>Me&&V&&e.run({name:`design.move`,inputs:{...Me,x:V.at.x+t,y:V.at.y+n}}),H=r&&o.kind===`top`,[Ve,He]=(0,Y.useState)(null),We=(0,Y.useRef)(null),Ke=Be.length+1+ +!!e.dims?.length,qe=(0,Y.useRef)(`${H} ${Ke}`);(0,Y.useLayoutEffect)(()=>{qe.current!==`${H} ${Ke}`&&(qe.current=`${H} ${Ke}`,He(null))},[H,Ke]),(0,Y.useEffect)(()=>{let e=g.current;if(!H||!e||typeof ResizeObserver>`u`)return;let t=e.clientWidth,n=new ResizeObserver(()=>{e.clientWidth!==t&&(t=e.clientWidth,He(null))});return n.observe(e),()=>n.disconnect()},[H,Ke]),(0,Y.useLayoutEffect)(()=>{let e=We.current;if(!H||Ve!==null||!e)return;let t=[...e.querySelectorAll(`:scope > [data-row]`)],n=getComputedStyle(e),r=parseFloat(n.columnGap)||0,i=e.querySelector(`:scope > .tool-grip`),a=e.clientWidth-(parseFloat(n.paddingLeft)||0)-(parseFloat(n.paddingRight)||0)-(i?i.offsetWidth+r:0);He(uf(t.map(e=>e.offsetWidth),a,Mp,r))},[H,Ve]);let Ye=e=>H&&Ve!==null&&e>=Ve,Xe=H&&Ve!==null&&Ve<Ke?[...Be.map((e,t)=>({t:e,i:t})).filter(({i:e})=>e>=Ve).map(({t:e})=>({label:Ne[e.id]?`${e.label} (${Ne[e.id]})`:e.label,icon:e.icon,on:D===e.id,disabled:e.needs&&!V,title:e.tip,run:()=>L(e.id)})),...Be.length>=Ve?[{label:`Sizes`,icon:`sizes`,on:S,title:`Named sizes: leg = 28, then type leg wherever a size goes`,run:()=>(C(!S),T(!1))}]:[],...e.dims?.length&&Be.length+1>=Ve?[{label:`Dims (${e.dims.length})`,icon:`dims`,on:w,title:`The dimensions on the model`,run:()=>(T(!w),C(!1))}]:[]]:[],Ze=V?.component?e.designs.filter(e=>e.component===V.component).length:1,Qe=xf(),$e=vf(gp),et=vf(vp),tt=Sp(D,e.draft,V,Ze,e.touch,Qe,$e,et,e.many??0),[nt,rt]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>rt(!1),[D]);let it=re||D===`name`;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{ref:g,className:`sketch-tools${r?` dock-${o.kind}`:``}`,style:r&&o.kind===`float`?{left:o.x,top:o.y}:void 0,children:[(0,Z.jsx)(Dp,{phone:e.phone,end:e.bar?null:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`button`,{className:`sketch-hint-button${j?` on`:``}`,"aria-pressed":j,"aria-label":`What to do next`,title:j?`Hide what to do next`:`What to do next`,onClick:()=>ne(!j),children:(0,Z.jsx)(B,{name:`guess`,size:18})}),(0,Z.jsx)(`button`,{className:`sketch-rows-button`,"aria-expanded":k,"aria-label":k?`Fold the tools to one row`:`Show all the tools`,title:k?`Fold the tools to one row`:`Show all the tools`,onClick:()=>P(!k),children:(0,Z.jsx)(B,{name:k?`up`:`down`,size:18})}),!!e.more?.length&&(0,Z.jsx)(tf,{items:e.more}),e.onDone&&(0,Z.jsx)(`button`,{className:`sketch-done`,onClick:e.onDone,title:`Back to the room and its cabinets`,children:`Done`})]}),children:(0,Z.jsxs)(`div`,{ref:We,className:`sketch-tool-bar${e.phone&&k?` rows`:``}${e.bar&&F?` more-right`:``}`,role:`toolbar`,"aria-label":`Sketchpad tools`,...r?{"aria-orientation":o.kind===`top`?`horizontal`:`vertical`,onContextMenu:e=>e.target===e.currentTarget&&x(e)}:{},children:[r&&(0,Z.jsx)(`button`,{className:`tool-grip`,"aria-label":`Move the tool bar`,"aria-haspopup":`menu`,"aria-expanded":!!f,title:`Drag to move the tool bar; drop it by the left, right or top edge to dock it there. Arrow keys nudge it; right-click or Enter for Dock left, right, top or Float`,onPointerDown:y,onKeyDown:b,onContextMenu:x,children:(0,Z.jsx)(B,{name:`grip`,size:16})}),(e.phone?te.map(e=>Be.find(t=>t.id===e)):Be).map((e,t)=>(0,Z.jsxs)(`button`,{className:D===e.id?`on`:``,"aria-pressed":D===e.id,disabled:e.needs&&!V,onClick:()=>(I(),L(e.id)),onPointerEnter:t=>t.pointerType===`mouse`&&he(e.id,t.currentTarget),onContextMenu:t=>{t.preventDefault(),I(),ge(e.id,t.clientX,t.clientY)},onPointerDown:t=>{if(t.pointerType!==`touch`)return;let{clientX:n,clientY:r}=t;ue.current=window.setTimeout(()=>ge(e.id,n,r),550)},onPointerUp:()=>ue.current!==null&&(window.clearTimeout(ue.current),ue.current=null),onPointerLeave:()=>{I(),ue.current!==null&&(window.clearTimeout(ue.current),ue.current=null)},"aria-description":e.id===`rect`||e.id===`box`?`${e.tip}. Now from ${le?`the center`:`a corner`}: press ${(Ne[e.id]??``).toUpperCase()} again to switch`:e.tip,"data-row":``,"data-tool":e.id,hidden:Ye(t),children:[(0,Z.jsxs)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:[(0,Z.jsx)(B,{name:e.icon,size:20}),(e.id===`rect`||e.id===`box`)&&(0,Z.jsx)(`span`,{className:`sketch-dot ${le?`center`:`corner`}`})]}),(0,Z.jsx)(`span`,{className:`sketch-label`,children:e.label}),Ne[e.id]&&(0,Z.jsx)(`kbd`,{className:`sketch-key`,"aria-label":`key ${Ne[e.id]}`,children:Ne[e.id]})]},e.id)),(0,Z.jsxs)(`button`,{className:`sketch-sizes-button${S?` on`:``}`,"aria-pressed":S,onClick:()=>(C(!S),T(!1)),title:`Named sizes: leg = 28, then type leg wherever a size goes`,"data-row":``,hidden:Ye(Be.length),children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(B,{name:`sizes`,size:20})}),(0,Z.jsxs)(`span`,{className:`sketch-label`,children:[`Sizes`,e.sizes?.length?` (${e.sizes.length})`:``]})]}),!!e.dims?.length&&(0,Z.jsxs)(`button`,{className:`sketch-sizes-button${w?` on`:``}`,"aria-pressed":w,onClick:()=>(T(!w),C(!1)),title:`The dimensions on the model: what each reads; take one away`,"data-row":``,hidden:Ye(Be.length+1),children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(B,{name:`dims`,size:20})}),(0,Z.jsxs)(`span`,{className:`sketch-label`,children:[`Dims (`,e.dims.length,`)`]})]}),Xe.length>0&&(0,Z.jsx)(tf,{items:Xe,label:`More tools`,title:`More tools: ${Xe.map(e=>e.label.replace(/ \([^)]*\)$/,``)).join(`, `)}`,lit:Xe.some(e=>e.on),note:null})]})}),(!e.phone||j)&&(0,Z.jsxs)(`p`,{className:`sketch-hint${nt?` open`:``}`,...e.phone?{role:`button`,"aria-expanded":nt,title:nt?`Fold the tip`:`Show the whole tip`,onClick:()=>rt(!nt)}:{},children:[(0,Z.jsxs)(`span`,{className:`sketch-hint-text`,children:[(0,Z.jsx)(`strong`,{children:Be.find(e=>e.id===D)?.label??``}),` `,tt]}),e.phone&&(0,Z.jsx)(`button`,{className:`sketch-hint-close`,"aria-label":`Close the hint`,title:e.bar?`Close (Show the walkthrough in ⋯ brings it back)`:`Close (the ? brings it back)`,onClick:e=>(e.stopPropagation(),ne(!1)),children:(0,Z.jsx)(B,{name:`close`,size:14})})]}),(!e.phone||j)&&e.below,m&&(0,Z.jsx)(`div`,{className:`dock-landing ${m}`,"aria-hidden":`true`}),f&&(0,Z.jsxs)(`div`,{className:`sketch-menu dock-menu`,role:`menu`,"aria-label":`Where the tool bar goes`,style:{position:`fixed`,left:f.x,top:f.y},children:[Je.map(e=>(0,Z.jsx)(`button`,{role:`menuitemradio`,"aria-checked":o.kind===e.kind,onClick:()=>v(e.kind),children:e.label},e.kind)),(0,Z.jsx)(`button`,{role:`menuitem`,className:`line`,onClick:()=>(p(null),d(s)),children:`Put the tool bar back`})]}),de&&!ae&&(()=>{let t=Be.find(e=>e.id===de.tool),n=[t.needs&&!V?`Pick a shape first.`:``,xp.has(t.id)?`${e.touch?`Press and hold`:`Right-click`}: Enter dimensions.`:``].filter(Boolean).join(` `);return(0,Z.jsx)(ef,{tool:t.id,label:t.label,keyName:Ne[t.id],top:de.top,left:de.left,more:n||void 0})})(),w&&(0,Z.jsx)(Wd,{dims:e.dims??[],onRemove:t=>e.run({name:`dim.remove`,inputs:{roomId:e.roomId,dimId:t}}),onClose:()=>T(!1)}),S&&(0,Z.jsx)(Ud,{sizes:e.sizes??[],display:e.display,inputUnit:e.inputUnit,run:e.run,onClose:()=>C(!1)}),ae&&(0,Z.jsxs)(`div`,{className:`sketch-menu`,role:`menu`,style:{left:ae.x,top:ae.y},onPointerDown:e=>e.stopPropagation(),children:[xp.has(ae.tool)&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>{L(ae.tool,!0),oe(null)},children:`Enter dimensions…`}),ae.tool===D&&re&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(ie(!1),oe(null)),children:`Hide dimensions`}),(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":se,className:`line`,onClick:()=>(U(se).run(),oe(null)),children:U(se).label.replace(`✓ `,``)}),(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":ce,onClick:()=>(Ae.item(ce).run(),oe(null)),children:Ae.label}),(ae.tool===`rect`||ae.tool===`box`)&&(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":le,onClick:()=>(Ie.item(le).run(),oe(null)),children:Ie.label}),ae.tool===`tape`&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.run({name:`guide.clear`,inputs:{roomId:e.roomId}}),oe(null)),children:`Take away the guide lines`}),!xp.has(ae.tool)&&ae.tool!==`tape`&&(0,Z.jsx)(`span`,{className:`muted small`,children:`No dimensions for this one: just use it.`})]}),D===`board`&&!S&&!w&&(0,Z.jsx)(Ep,{stock:e.stock??[],display:e.display}),D===`angle`&&!S&&!w&&(0,Z.jsx)(Tp,{}),it&&!S&&!w&&(0,Z.jsxs)(`div`,{className:`sketch-tool-panel`,children:[re&&(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:()=>ie(!1),title:`Hide the dimensions (${e.touch?`press and hold`:`right-click`} the tool to bring them back)`,children:`Hide`}),D===`select`&&(0,Z.jsx)(`p`,{className:`muted small`,children:V?`${V.name} is picked. Click a face of it to push or pull, or another shape to pick it.`:`Click a shape to pick it.`}),D===`box`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A new box`}),Pe(`Width`,R.width,e=>ve({...R,width:e})),Pe(`Depth`,R.depth,e=>ve({...R,depth:e})),Pe(`Height`,R.height,e=>ve({...R,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.onNewBox(R.width,R.depth,R.height),children:`Draw it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`It stands in the room; Move puts it where you want it.`})]}),D===`rect`&&!e.draft&&re&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A box of exact size`}),Pe(`Width`,R.width,e=>ve({...R,width:e})),Pe(`Depth`,R.depth,e=>ve({...R,depth:e})),Pe(`Height`,R.height,e=>ve({...R,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.onNewBox(R.width,R.depth,R.height),children:`Make it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Or draw on a face or the floor and type the size: 12,6 Enter.`})]}),D===`circle`&&!e.draft&&re&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A cylinder of exact size`}),Pe(`Diameter`,R.width,e=>ve({...R,width:e})),Pe(`Height`,R.height,e=>ve({...R,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.onNewBox(R.width,R.width,R.height,!0),children:`Make it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Or click a face for the center and type the diameter: 3 Enter.`})]}),D===`rect`&&(e.draft||!re)&&(0,Z.jsx)(Ld,{roomId:e.roomId,draft:e.draft,designs:e.designs,display:e.display,inputUnit:e.inputUnit,run:e.run,setDraft:e.setDraft,onAddAt:e.onAddAt,onPushed:e.onPushed}),D===`line`&&(0,Z.jsx)(Hd,{roomId:e.roomId,draft:e.draft,designs:e.designs,display:e.display,inputUnit:e.inputUnit,run:e.run,setDraft:e.setDraft,onAddShape:e.onAddShape,onPushed:e.onPushed}),D===`circle`&&(e.draft||!re)&&(0,Z.jsx)(Vd,{roomId:e.roomId,draft:e.draft,designs:e.designs,display:e.display,inputUnit:e.inputUnit,run:e.run,setDraft:e.setDraft,onAddAt:e.onAddAt,onPushed:e.onPushed}),D===`push`&&(0,Z.jsx)(`p`,{className:`muted small`,children:V?`Click a face of ${V.name} in 3D. Its card on the right pushes it out or pulls it in by what you type.`:`Pick a shape first.`}),D===`move`&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Press on a shape and drag it, or click it, move, click again. Grabbed by a corner it can be dropped on another shape's corner, exactly. It goes square along red (→) or green (←) near square, or held there by the arrow key. Type a distance and Enter. `,(0,Z.jsx)(`strong`,{children:`Ctrl`}),` makes it a copy; then type `,(0,Z.jsx)(`strong`,{children:`x4`}),` and Enter for a row of 4.`]}),D===`rotate`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a shape and turn it about its middle (15° steps), click again to set it; or type an angle and Enter.`}),V&&Me&&(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsxs)(`button`,{onClick:()=>e.run({name:`design.move`,inputs:{...Me,...Sr(V,V.at.angle+90)}}),children:[(0,Z.jsx)(B,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{onClick:()=>e.run({name:`design.move`,inputs:{...Me,...Sr(V,V.at.angle-90)}}),children:[`90° `,(0,Z.jsx)(B,{name:`rotate`})]})]})]}),D===`move`&&V&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Nudge `,V.name]}),Pe(`By`,be,Se),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsxs)(`button`,{onClick:()=>ze(-be,0),title:`Toward wall 1's left end`,children:[(0,Z.jsx)(B,{name:`left`}),` Left`]}),(0,Z.jsxs)(`button`,{onClick:()=>ze(be,0),title:`Toward wall 1's right end`,children:[`Right `,(0,Z.jsx)(B,{name:`right`})]}),(0,Z.jsxs)(`button`,{onClick:()=>ze(0,-be),title:`Toward wall 1`,children:[(0,Z.jsx)(B,{name:`up`}),` Back`]}),(0,Z.jsxs)(`button`,{onClick:()=>ze(0,be),title:`Out into the room`,children:[`Out `,(0,Z.jsx)(B,{name:`down`})]})]})]}),D===`copy`&&V&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Copies of `,V.name]}),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`How many`}),(0,Z.jsx)(`input`,{type:`number`,min:1,max:50,value:Ce,onChange:e=>we(Math.max(1,Math.min(50,Math.round(Number(e.target.value)||1))))})]}),(0,Z.jsxs)(`div`,{className:`sketch-choice`,role:`radiogroup`,"aria-label":`Which way`,children:[(0,Z.jsx)(`button`,{className:Te?`on`:``,"aria-pressed":Te,onClick:()=>Ee(!0),children:`Along the wall`}),(0,Z.jsx)(`button`,{className:Te?``:`on`,"aria-pressed":!Te,onClick:()=>Ee(!1),children:`Out into the room`})]}),Pe(`Apart (start to start)`,Re,Oe),De!==null&&De!==Le&&(0,Z.jsx)(`button`,{className:`link`,onClick:()=>Oe(null),children:`Side by side, touching`}),(0,Z.jsxs)(`button`,{className:`primary`,onClick:()=>Me&&e.run({name:`design.copy`,inputs:{...Me,count:Ce,dx:Te?Re:0,dy:Te?0:Re}}),children:[`Make `,Ce===1?`a copy`:`${Ce} copies`]})]}),D===`name`&&V&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Name `,V.name]}),(0,Z.jsx)(`input`,{"aria-label":`New name`,value:z,placeholder:V.name,onChange:e=>je(e.target.value),onKeyDown:t=>t.key===`Enter`&&z.trim()&&(e.run({name:`design.rename`,inputs:{...Me,name:z}}),je(``))}),(0,Z.jsx)(`button`,{disabled:!z.trim(),onClick:()=>(e.run({name:`design.rename`,inputs:{...Me,name:z}}),je(``)),children:`Name it`})]}),D===`delete`&&V&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Take `,V.name,` away?`]}),(0,Z.jsxs)(`button`,{className:`danger`,onClick:()=>{e.run({name:`design.remove`,inputs:Me}),e.onUnpick(),L(`select`)},children:[`Delete `,V.name]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Undo brings it back.`})]}),(D===`copy`||D===`name`||D===`delete`)&&!V&&(0,Z.jsx)(`p`,{className:`muted small`,children:`Pick a shape first: click it in 3D.`})]})]}),(0,Z.jsxs)(`div`,{className:`sketch-status`,role:`status`,children:[tt,(0,Z.jsx)(`span`,{className:`sketch-status-more`,children:e.touch?` · Press and hold a tool to enter dimensions`:` · Right-click a tool to enter dimensions · type leg = 28 to name a size · a tool's letter, typed first, picks that tool`})]})]})}var xp=new Set([`box`,`line`,`rect`,`circle`,`move`,`rotate`,`copy`,`delete`]);function Sp(e,t,n,r=1,i=!1,a=`flat`,o=null,s=null,c=0){if(s&&!t&&(e===`move`||e===`copy`))return s.endsWith(`.`)?s:`${s}.`;if(o&&!t&&!i&&pp.has(e))return _p(e,o);if(e===`select`&&!t&&c>1)return`${c} shapes are picked. Delete takes them away; right-click one to make a row, group, join, line up or turn them together.`;let l=wp(e,t,n,r,i)??``;return!i&&Cf.has(e)&&!t&&(l=`${l} ${Tf(a)}.`),i&&e===`push`&&!t?`Press on a face and drag it out or in; or tap it, key in how far and Enter (−1 pulls it in).`:i?Cp(l).replace(`; drag a box on the empty floor to pick everything in it`,``).replace(/Shift-click adds more/g,`Pick more adds more`).replace(/Ctrl: a mirrored copy/g,`Copy on the pad: a mirrored copy`).replace(/Ctrl makes (a )?copy/g,`Copy on the pad makes a copy`).replace(/Right-click/g,`Press and hold`).replace(/right-click/g,`press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/the mouse/g,`your finger`):l}function Cp(e){return e.replace(`Delete takes it away; P pushes or pulls a face; right-click it for Enter dimensions, a name or a component.`,`Press and hold it to delete it, name it or make it a component, or for Enter dimensions. Push/Pull moves a face.`).replace(`Move along a shape: its edges light up. Click one (or the middle`,`Tap an edge (or the middle`).replace(`Move over a face: it lights up, or one edge near the mouse. Click the one to offset`,`Tap a face, or one edge of it, to offset it`).replace(`Click a distance to pick it; Delete takes it away.`,`To take a distance away, pick the Delete tool and tap it.`).replace(`press W, then`,`pick Follow, then`).replace(`X again turns it off.`,`Tap Section again to turn it off.`).replace(`Ctrl puts it on the other side of the line.`,`Other side on the pad puts it on the other side of the line.`).replace(`Pick End, Taper or Lean beside the tool.`,`Pick End, Taper or Lean on the cards.`).replace(`(A for all four)`,`(all four on the pad)`)}function wp(e,t,n,r,i=!1){let a=!!t?.b;if(t?.target.kind===`floor`&&t.target.stand){let n=t.target.stand.axis===`y`?`front`:`side`;return a&&!gf(e,t,{finger:i,pullOn:R(),riseOn:Ae.get()})?`Standing up, facing the ${n}, flat: Push/Pull (P) pulls it out to its thickness, or type how thick and Enter (3/4). It's a new piece.`:a?`Standing up, facing the ${n}: pull it out to its thickness and click, or type how thick and Enter (3/4). It's a new piece.`:t.shape===`line`?`Standing up, facing the ${n}: click point to point (A for an arc), close it on the first point.`:`Standing up, facing the ${n}: click the other corner, or type the size and Enter: 12,6`}if(a&&t.depth&&t.target.kind===`face`&&!t.whole){let e=df(t,t.depth,!!t.apart),r=n?Nr(br(n.steps)):null,i=t.target.face.axis,a=r?i===`x`?r.x1-r.x0:i===`y`?r.y1-r.y0:r.z1-r.z0:void 0;return`${pf(e,n?.name??`the piece`,a)}. Click to set it, or type how far and Enter.`}let o=t?.target.kind===`floor`,s=o?`The shape is closed and flat. Move up and click to give it height, or type the height and Enter (3/4).`:`The shape is closed. Move out or in and click, or type how far and Enter (1, or −1 to pull in).`,c=t&&gf(e,t,{finger:i,pullOn:R(),riseOn:Ae.get()})?o?`Raise it with the mouse and click, or type its height and Enter (30)`:`Push it out or pull it in with the mouse and click, or type how far and Enter (1, or −1 to pull in)`:o?`It's flat. Push/Pull (P) raises it with the mouse, or type its height and Enter (30)`:`It's flat. Push/Pull (P) moves it out or in, or type how far and Enter (1, or −1 to pull in)`;switch(e){case`select`:return n&&r>1?`${n.name} is one of ${r} linked copies (the light blue ones): change its shape and they all change. Right-click it for more.`:n?`${n.name} is picked. Delete takes it away; P pushes or pulls a face; right-click it for Enter dimensions, a name or a component.`:`Click a shape to pick it; Shift-click adds more; drag a box on the empty floor to pick everything in it. Right-click to name, group, turn or delete.`;case`box`:return a&&t?.piece?`Pull the new piece out from the face with the mouse and click, or type how far and Enter: 16. Type 3/4,3 and Enter to change its footprint.`:a?`${c}. Type a size like 36,24 and Enter to change its footprint, or 36,24,30 for the whole box (width left to right, depth, height).`:t?`Click the other corner (or let go), or type the size and Enter, for example 36,24 (width left to right, then depth). Add the height for the whole box, for example 36,24,30`:Ie.get()?`From the center: Box makes a new piece. Press where its middle goes, on the floor or any face of a shape, and drag out (or click the middle, then a corner). Right-click Box to start at a corner.`:`Box makes a new piece: press on the floor or any face of a shape and drag the box's footprint (or click one corner, then the other). Rectangle shapes the piece you draw on.`;case`rect`:return a?`${c}. Type 12,6 (width left to right, then the other way) and Enter to change its size, 12,6,1 for all three, or @3/4,2 to place it from the edges.`:t?`Click the other corner (or let go), or type the size and Enter: 12,6 (width left to right, then the other way). A third number finishes it: 12,6,1`:Ie.get()?`From the center: press where the middle goes (a face or the floor) and drag out, or click the middle, then a corner. Right-click Rectangle to start at a corner.`:`Press on a face (or the floor) and drag a rectangle, or click one corner, then the other. Pushing or pulling it shapes that piece; Box makes a new one.`;case`circle`:return a?`${c}. Type ⌀3 and Enter to change its size, or ⌀ and height together: 3,30.`:t?`Click the edge (or let go), or type the diameter and Enter: 3`:`Press on a face (or the floor) for the center and drag out the circle; it snaps to centers and middles.`;case`arc`:return a?s+` r1 rounds the corners; Backspace opens it again.`:t?.arcEnd?`Move to bulge it and click, or type how far it bulges (r6 for its radius) and Enter.`:t?`Click the arc's end · A switches to straight sides · click the first point (or Enter) to close · Backspace takes a point back`:`Click where the arc starts, on a face or the floor.`;case`line`:return a?s+` r1 rounds the corners; Backspace opens it again.`:t?`Click the next point · → ← ↑ hold it red, green, blue · type a length and Enter · click the first point (or Enter) to close · Backspace takes a point back`:`Click point to point on a face (or the floor); close the shape on the first point.`;case`push`:return a?`${c}.`:n?`Click a face of ${n.name}, then push or pull it on its card.`:`Click a face of a shape.`;case`offset`:return t?.offset?t.offsetEdge?`Move to set how far from the edge (shown by the mouse) and click, or type it and Enter: 3/8. Esc to pick another.`:`Move to set how far in (shown by the mouse) and click, or type it and Enter: 3/4. Esc to pick another.`:t?`Set. Push/Pull (P) moves it out or in, or type how far and Enter (−1 pulls it in).`:n?`Move over a face: it lights up, or one edge near the mouse. Click the one to offset, or type how far to offset the face picked.`:`Move over a face: it lights up, or one edge near the mouse. Click the one to offset.`;case`follow`:return`Draw the profile (Line or Arc), press W, then click the edges of a face (its middle for all round) and Enter. d1 and Enter: a round rod.`;case`edge`:return`Move along a shape: its edges light up. Click one (or the middle of a face for all four), then type the size and Enter: 1/4 for a round-over, c1/4 for a chamfer (Enter alone: the last size).`;case`move`:return`Press on a shape and drag it (or click, move, click). Drop it on another shape's corner to butt them up: it stays held there (its chip lets go). → ← hold red, green · type a distance (or across,out,up: 18,0,30) and Enter · Ctrl makes a copy.`;case`copy`:return`Press on a shape and drag the copy away (or click, move, click). Then type x4 and Enter for a row of 4 that far apart, or /4 for 4 equal spaces between the first and the copy.`;case`angle`:return`Pick End, Taper or Lean beside the tool. End: click the end of a piece, type 45 and Enter for a miter (b45 for a bevel); the half you click keeps the long point. Taper: click the sides that slope in (A for all four), type 6,3/4 and Enter. Lean: click its foot, then where its top leans to (or type the degrees).`;case`board`:return`Pick the stock above, click where the board starts, then where it ends (or type its length and Enter: 30, or 30,4 for a width too). Ctrl puts it on the other side of the line.`;case`rotate`:return`Click a shape and swing it about its middle (15° steps), click to set; or type an angle and Enter.`;case`mirror`:return n?`Click a face to mirror across it, or press → ← ↑ and click a point (red, green, blue). Enter after an arrow flips it where it stands. Ctrl: a mirrored copy.`:`Click a shape to pick it, then click what to mirror it across.`;case`scale`:return n?`Drag a corner (the opposite one stays put). → wide ← deep ↑ tall holds it to one way. Or type a factor (1.5) or a size (30") and Enter.`:`Click a shape to pick it, then drag one of its corners.`;case`dim`:return`Click two points, then move to pull the line out and click. Click a distance to pick it; Delete takes it away.`;case`tape`:return`Click two points to read the distance. Or click a point (an edge), move the way you mean, type a distance and Enter for a guide line there. Right-click Tape to take the guides away.`;case`section`:return`Click a face to cut the view there, parallel to it. Drag to move the cut, or type how far in and Enter (1/2). X again turns it off.`;case`name`:return n?`Type a new name for ${n.name}.`:`Click a shape to name it.`;case`delete`:return`Click a shape to take it away. Undo brings it back.`}}function Tp(){let e=vf(rp);return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sketch-stock`,role:`radiogroup`,"aria-label":`Which angled cut`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Cut`}),(0,Z.jsx)(`div`,{className:`sketch-choice`,children:np.map(t=>(0,Z.jsxs)(`button`,{role:`radio`,"aria-checked":e===t.mode,className:e===t.mode?`on`:``,title:t.words,onClick:()=>rp.set(t.mode),children:[(0,Z.jsx)(`strong`,{children:t.label}),(0,Z.jsx)(`span`,{className:`sketch-stock-size`,children:t.words})]},t.mode))})]})}function Ep(e){let t=vf(Kf),n=qf(e.stock,t),r=t=>si(t,e.display);return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sketch-stock`,role:`radiogroup`,"aria-label":`Board stock`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Stock`}),e.stock.length===0&&(0,Z.jsx)(`p`,{className:`muted small`,children:`No stock yet: give a material a board width in the materials list.`}),(0,Z.jsx)(`div`,{className:`sketch-choice`,children:e.stock.map(e=>(0,Z.jsxs)(`button`,{role:`radio`,"aria-checked":n?.id===e.id,className:n?.id===e.id?`on`:``,title:`${e.name}: ${r(e.thickness)} × ${r(e.width)}${e.guess?` (a best guess, not measured in this shop yet)`:``}`,onClick:()=>Kf.set(e.id),children:[(0,Z.jsx)(`strong`,{children:e.short}),(0,Z.jsxs)(`span`,{className:`sketch-stock-size`,children:[r(e.thickness),` × `,r(e.width),e.guess?` ?`:``]})]},e.id))}),e.stock.some(e=>e.guess)&&(0,Z.jsx)(`span`,{className:`muted small`,children:`? sizes not measured yet`})]})}function Dp(e){return e.phone?(0,Z.jsxs)(`div`,{className:`sketch-strip`,children:[e.children,e.end&&(0,Z.jsx)(`div`,{className:`sketch-strip-end`,children:e.end})]}):(0,Z.jsx)(Z.Fragment,{children:e.children})}function Op(e,t,n){if(t.left<e.left)return t.left-e.left-4;let r=e.right-n;return t.right>r?t.right-r:0}var kp=`cabinetcad.phoneToolRows`;function Ap(e){try{return typeof localStorage<`u`&&localStorage.getItem(e)===`1`}catch{return!1}}function jp(e,t){try{t?localStorage.setItem(e,`1`):localStorage.removeItem(e)}catch{}}var Mp=34;function Np(e){return e.labels.length===0?null:e.open?(0,Z.jsxs)(`span`,{className:`muted small shape-menu-note guess-note`,children:[`Starting sizes, not yours yet. Pick one to set it:`,e.labels.map(t=>(0,Z.jsx)(`button`,{className:`guess-link`,title:`Open ${t} in Job settings`,onClick:()=>e.open(t),children:t},t))]}):(0,Z.jsxs)(`span`,{className:`muted small shape-menu-note`,children:[`Starting sizes, not yours yet (Settings): `,e.labels.join(`; `),`.`]})}function Pp(e,t){return t===`depth`?e===`dowels`?`Hole depth, each side`:e===`pocket`?`Pocket depth`:e===`screws`?`Pilot depth into the end`:`Depth`:t===`diameter`?e===`dowels`?`Dowel diameter`:e===`pocket`?`Pocket hole`:`Pilot hole`:{length:`Tenon length`,thickness:`Tenon thickness`,shoulder:`Shoulder, each side`,spacing:`No farther apart than`,inset:e===`pocket`?`In from the end and the joint`:`In from each end`}[t]??t}function Fp(e){let t=e.crossing,n={roomId:e.roomId,designId:t.receiver.id,joints:[t.joints[0].id,t.joints[1].id]},r=t=>{e.run(t),e.onDone()};return(0,Z.jsxs)(`div`,{className:`join-crossing`,children:[(0,Z.jsxs)(`span`,{className:`small`,children:[(0,Z.jsx)(B,{name:`warn`,size:14}),` `,Bn(t),`.`]}),(0,Z.jsxs)(`div`,{className:`join-way`,children:[!t.mitered&&(0,Z.jsx)(`button`,{title:`Cut each tenon's end at 45° where the two meet`,onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`miter`}}),children:`Miter the ends`}),t.shorter&&(0,Z.jsx)(`button`,{onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`shorten`}}),children:Ln(t.shorter)}),t.offset&&!t.mitered&&(0,Z.jsx)(`button`,{onClick:()=>r({name:`design.move`,inputs:{roomId:e.roomId,designId:t.offset.designId,z:Math.round((t.offset.from+t.offset.dz)*1e6)/1e6}}),children:J(t.offset)})]})]})}function Ip(e,t,n,r){if(n.receiverSteps.length===0)return``;let i=n.contact.receiver.id===e.id?e:t,a={id:`preview`,type:`tenon`,role:`receiver`,with:n.contact.inserted.id,partner:n.contact.inserted.name,sizes:{},words:``},o={...i,steps:[...i.steps,...n.receiverSteps],joints:[...(i.joints??[]).filter(e=>e.with!==a.with),a]},s=Hn(r.map(e=>e.id===o.id?o:e)).find(e=>e.receiver.id===o.id&&e.joints.some(e=>e.id===`preview`))?.joints.find(e=>e.id!==`preview`);return s?`This tenon will cross ${s.partner}'s inside ${i.name}. Cut it, then miter or shorten them, or set one rail lower.`:``}function Lp(e){let[t,n]=(0,Y.useState)(!1),[r,a]=(0,Y.useState)(e.startType),[o,s]=(0,Y.useState)({}),{a:c,b:l}=e,u=Zn(c,l,t);if(typeof u==`string`)return(0,Z.jsx)(`p`,{className:`muted small`,children:u});let d=ii(u),f=r&&d.includes(r)?r:d[0],p=e.defaults(f,u.stock,u.into,o.diameter),m={...p.sizes,...o},h=Gn(c,l,f,m,`preview`,t),g=(c.joints??[]).find(e=>e.with===l.id),_=f===`tenon`&&typeof h!=`string`?Ip(c,l,h,e.designs??[c,l]):``;return(0,Z.jsxs)(`div`,{className:`join-choices`,children:[(0,Z.jsx)(`div`,{className:`shape-menu-faces two`,children:d.map(e=>(0,Z.jsx)(`button`,{className:e===f?`on`:``,"aria-pressed":e===f,onClick:()=>{a(e),s({})},children:nr[e]},e))}),(0,Z.jsxs)(`div`,{className:`join-way`,children:[(0,Z.jsxs)(`span`,{className:`small`,children:[u.inserted.name,` goes into `,u.receiver.name]}),(0,Z.jsx)(`button`,{onClick:()=>{n(!t),s({})},children:`Swap`})]}),ar[f].map(t=>(0,Z.jsx)(i,{label:Pp(f,t),value:m[t],display:e.display,inputUnit:e.inputUnit,onCommit:e=>s(n=>({...n,[t]:e}))},`${f}-${t}`)),p.unconfirmed.length>0&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[(0,Z.jsx)(B,{name:`guess`,size:14}),` Starting sizes are guesses, not confirmed. Change them here, or for the whole job under Sketchpad joinery in the settings.`]}),typeof h==`string`?(0,Z.jsx)(`p`,{className:`field-error`,children:h}):(0,Z.jsxs)(`ul`,{className:`join-words small`,children:[(0,Z.jsxs)(`li`,{children:[h.contact.receiver.name,`: `,h.words.receiver]}),(0,Z.jsxs)(`li`,{children:[h.contact.inserted.name,`: `,h.words.inserted]}),p.hardware&&h.count>0&&(0,Z.jsxs)(`li`,{children:[`To buy: `,h.count,` × `,p.hardware]})]}),_&&(0,Z.jsxs)(`p`,{className:`join-crossing small`,children:[(0,Z.jsx)(B,{name:`warn`,size:14}),` `,_]}),g&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Already joined (`,nr[g.type].toLowerCase(),`): this replaces it.`]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Joints are cut by hand: these pieces don't go to the CNC.`}),(0,Z.jsx)(`button`,{className:`primary`,disabled:typeof h==`string`,onClick:()=>{e.run({name:`design.joint`,inputs:{roomId:e.roomId,designIds:[c.id,l.id],type:f,sizes:m,...p.hardware?{hardware:p.hardware}:{},...t?{swap:!0}:{}}}),e.onDone()},children:`Cut the joint`})]})}function Rp(e){let t=e.design.joints??[];if(t.length===0)return null;let n=Hn(e.designs??[e.design]).filter(t=>t.receiver.id===e.design.id||t.joints.some(t=>t.with===e.design.id));return(0,Z.jsxs)(`div`,{className:`shape-menu-build join-list`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Joinery (cut by hand):`}),n.map(t=>(0,Z.jsx)(Fp,{roomId:e.roomId,crossing:t,run:e.run,onDone:e.onDone},`${t.receiver.id}-${t.joints[0].id}-${t.joints[1].id}`)),t.map(t=>(0,Z.jsxs)(`div`,{className:`join-way`,children:[(0,Z.jsx)(`span`,{className:`small`,children:t.words}),(0,Z.jsx)(`button`,{title:`Take the ${nr[t.type].toLowerCase()} out of both pieces`,onClick:()=>{e.run({name:`design.unjoint`,inputs:{roomId:e.roomId,designId:e.design.id,joint:t.id}}),e.onDone()},children:`Take apart`})]},t.id))]})}function zp(e){let[t,n]=(0,Y.useState)(!1);return t?(0,Z.jsx)(Bp,{...e}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>n(!0),title:`What it's made of (the cut list uses it), wood or paint, and which way the grain runs`,children:`Material and finish…`})}function Bp(e){let t=e.shapes[0],n={roomId:e.roomId,designIds:e.shapes.map(e=>e.id)},r=t=>e.run({name:`design.paint`,inputs:{...n,...t}}),i=e.shapes.length===1?e.face:null,a=i?t.faces?.[i]:void 0,o=t=>e.run({name:`design.paintFace`,inputs:{...n,face:i,...t}}),s=[...e.materials.values()].filter(e=>!e.bends),c=(e,t,n)=>(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:n}),(0,Z.jsxs)(`select`,{value:e,onChange:e=>t(e.target.value||null),children:[(0,Z.jsx)(`option`,{value:``,children:`None`}),L.map(e=>(0,Z.jsx)(`option`,{value:qe(e),children:qe(e)},qe(e)))]})]}),l=(e,t,n)=>(0,Z.jsxs)(`div`,{className:`look-woods`,role:`group`,"aria-label":n,children:[(0,Z.jsx)(`button`,{className:e?``:`on`,"aria-pressed":!e,onClick:()=>t(null),children:`No wood`}),Ye.map(n=>(0,Z.jsxs)(`button`,{className:e===n.name?`on`:``,"aria-pressed":e===n.name,onClick:()=>t(n.name),children:[(0,Z.jsx)(`i`,{style:{background:n.swatch},"aria-hidden":`true`}),n.name]},n.name))]});return(0,Z.jsxs)(`div`,{className:`shape-menu-build look-menu`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Made of`}),(0,Z.jsxs)(`select`,{value:t.material??``,onChange:e=>r({material:e.target.value||null}),children:[(0,Z.jsx)(`option`,{value:``,children:`Chosen by its size`}),s.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),l(t.finish?.wood,e=>r({wood:e}),`Wood`),c(t.finish?.paint??``,e=>r({paint:e}),`Paint`),(0,Z.jsx)(`button`,{"aria-pressed":!!t.grainTurn,className:t.grainTurn?`on`:``,onClick:()=>r({grainTurn:!t.grainTurn}),title:`The grain runs the long way; turned, it runs across`,children:`Turn the grain`}),i&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`span`,{className:`muted small`,children:[`Just the face you clicked (`,i,`):`]}),l(a?.wood,e=>o({wood:e}),`${i} face wood`),c(a?.paint??``,e=>o({paint:e}),`Face paint`),(0,Z.jsx)(`button`,{"aria-pressed":!!a?.band,className:a?.band?`on`:``,onClick:()=>o({band:!a?.band}),children:`Edgeband this face`})]})]})}var Vp={combine:`Combine`,subtract:`Subtract`,intersect:`Intersect`},Hp={combine:`One solid of them all`,subtract:`Cut the others out of it`,intersect:`Keep only where they overlap`};function Up(e){let t=e.picked.map(t=>e.designs.find(e=>e.id===t)).filter(e=>!!e),[n,r]=(0,Y.useState)(t[0]?.id??``),[i,a]=(0,Y.useState)(!1);if(t.length<2)return null;let o=t=>e.act({name:`design.solid`,inputs:{roomId:e.roomId,designIds:[n,...e.picked.filter(e=>e!==n)],op:t,...i?{keep:!0}:{}}});return(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Result is`}),(0,Z.jsx)(`select`,{"aria-label":`Which shape is kept, and cut from`,value:n,onChange:e=>r(e.target.value),children:t.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Z.jsxs)(`label`,{className:`check`,children:[(0,Z.jsx)(`input`,{type:`checkbox`,checked:i,onChange:e=>a(e.target.checked)}),` Keep the others too`]}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:Gr.map(e=>(0,Z.jsx)(`button`,{title:Hp[e],onClick:()=>o(e),children:Vp[e]},e))})]})}function Wp(e){let[t,n]=(0,Y.useState)(null),[r,a]=(0,Y.useState)(oi(1)),o=e.design,s=o.steps.flatMap((e,t)=>e.kind===`solid`?[{s:e,i:t}]:[]);if(!s.length)return null;let c=(t,n)=>e.run({name:`design.setSolid`,inputs:{roomId:e.roomId,designId:o.id,step:t,...n}});return(0,Z.jsx)(`div`,{className:`shape-menu-build`,children:s.map(({s,i:l})=>(0,Z.jsxs)(`div`,{className:`solid-step`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:zr(s)}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:Gr.map(e=>(0,Z.jsx)(`button`,{className:s.op===e?`on`:``,"aria-pressed":s.op===e,title:Hp[e],onClick:()=>s.op!==e&&c(l,{op:e}),children:Vp[e]},e))}),e.display&&e.inputUnit&&s.pieces.map((o,s)=>{let u=`${l}.${s}`,d=o.steps[0],f=d?.kind===`block`&&!d.poly&&!d.sweep?d:null,p=(t,n,r)=>(0,Z.jsx)(i,{label:t,value:r,display:e.display,inputUnit:e.inputUnit,onCommit:e=>c(l,{piece:s,[n]:e,...f?.round&&n===`width`?{depth:e}:{}})});return t===u?(0,Z.jsxs)(`div`,{className:`solid-piece`,children:[(0,Z.jsx)(`strong`,{className:`small`,children:o.name}),f&&p(f.round?`Across`:`Width`,`width`,f.width),f&&!f.round&&p(`Depth`,`depth`,f.depth),f&&p(`Height`,`height`,f.height),(0,Z.jsx)(i,{label:`Move it by`,value:r,display:e.display,inputUnit:e.inputUnit,onCommit:a}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Z.jsxs)(`button`,{onClick:()=>c(l,{piece:s,dx:-r}),title:`Toward wall 1's left end`,children:[(0,Z.jsx)(B,{name:`left`}),` Left`]}),(0,Z.jsxs)(`button`,{onClick:()=>c(l,{piece:s,dx:r}),title:`Toward wall 1's right end`,children:[`Right `,(0,Z.jsx)(B,{name:`right`})]}),(0,Z.jsxs)(`button`,{onClick:()=>c(l,{piece:s,dy:-r}),title:`Toward wall 1`,children:[(0,Z.jsx)(B,{name:`up`}),` Back`]}),(0,Z.jsxs)(`button`,{onClick:()=>c(l,{piece:s,dy:r}),title:`Out into the room`,children:[`Out `,(0,Z.jsx)(B,{name:`down`})]}),(0,Z.jsx)(`button`,{onClick:()=>c(l,{piece:s,dz:r}),children:`Up`}),(0,Z.jsx)(`button`,{onClick:()=>c(l,{piece:s,dz:-r}),children:`Down`})]})]},u):(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>n(u),children:[`Move or size `,o.name,`…`]},u)}),(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.run({name:`design.takeApart`,inputs:{roomId:e.roomId,designId:o.id,step:l}}),e.onDone()),title:`Take this step off: the shapes that went into it come back`,children:`Take apart`})]},l))})}var Gp=[`x`,`y`,`z`];function Kp(e){let t=e[0];if(!t)return null;let n=[];for(let r of e){let e=Nr(br(jr(r.steps)));if(e)for(let i of[e.x0,e.x1])for(let a of[e.y0,e.y1])for(let o of[e.z0,e.z1])n.push(ni(t,ur(r,{x:i,y:a,z:o})))}if(!n.length)return null;let r={x:Math.min(...n.map(e=>e.x)),y:Math.min(...n.map(e=>e.y)),z:Math.min(...n.map(e=>e.z))},i={x:Math.max(...n.map(e=>e.x)),y:Math.max(...n.map(e=>e.y)),z:Math.max(...n.map(e=>e.z))};return{corners:Array.from({length:8},(e,n)=>ur(t,{x:n&1?i.x:r.x,y:n&2?i.y:r.y,z:n&4?i.z:r.z})),size:{x:i.x-r.x,y:i.y-r.y,z:i.z-r.z},first:t}}var qp=e=>7-e;function Jp(e,t){let n=e.flatMap(e=>Kp([e])?.corners??[]);if(!n.length)return null;let r=(Math.min(...n.map(e=>e[t]))+Math.max(...n.map(e=>e[t])))/2;return{n:{x:0,y:0,z:0,[t]:1},d:Math.round(r*1e6)/1e6}}function Yp(e,t,n,r){let i=e.split(`,`).map(e=>e.trim());if(i.length!==1&&i.length!==3)return{ok:!1,error:`One number, or three: wide,deep,tall`};let a=(e,n)=>{let i=/^(\d+(\.\d*)?|\.\d+)\s*(%?)$/.exec(e);if(i)return Number(i[1])/(i[3]?100:1);if(!n)return`A size needs a direction: press → (wide), ← (deep) or ↑ (tall) first. A plain number (1.5) scales evenly.`;let a=r(e);return a.ok?t[n]>0?a.mm/t[n]:`There's nothing that way to scale.`:a.error},o={x:1,y:1,z:1};if(i.length===3)for(let[e,t]of i.entries()){if(!t)continue;let n=a(t,Gp[e]);if(typeof n==`string`)return{ok:!1,error:n};o[Gp[e]]=n}else{if(!i[0])return{ok:!1,error:`Type a factor (1.5) or a size (30").`};let e=a(i[0],n);if(typeof e==`string`)return{ok:!1,error:e};o=n?{...o,[n]:e}:{x:e,y:e,z:e}}return Object.values(o).some(e=>!(e>=.01&&e<=100))?{ok:!1,error:`That's a factor from 0.01 to 100.`}:{ok:!0,fx:o.x,fy:o.y,fz:o.z}}var Xp=e=>String(Math.round(e*1e3)/1e3);function Zp(e,t,n){let r=`${n(t.x*e.fx)} wide × ${n(t.y*e.fy)} deep × ${n(t.z*e.fz)} tall`;return Math.abs(e.fx-e.fy)<1e-9&&Math.abs(e.fy-e.fz)<1e-9?`× ${Xp(e.fx)}: ${r}`:r}var Qp=[{id:`right`,label:`Right`,x:1,y:0,z:0},{id:`left`,label:`Left`,x:-1,y:0,z:0},{id:`back`,label:`Back`,x:0,y:1,z:0},{id:`front`,label:`Front`,x:0,y:-1,z:0},{id:`up`,label:`Up`,x:0,y:0,z:1}];function $p(e,t){let n=1/0,r=-1/0;for(let i of`steps`in e?[e]:e){let e=Nr(br(i.steps));if(!e)continue;let a=t.x?i.at.x:t.y?i.at.y:i.at.z??0;n=Math.min(n,a+(t.x?e.x0:t.y?e.y0:e.z0)),r=Math.max(r,a+(t.x?e.x1:t.y?e.y1:e.z1))}return r<n?0:Math.round((r-n)*2*1e3)/1e3}function em(e){let[t,n]=(0,Y.useState)(4),[r,a]=(0,Y.useState)(Qp[0]),[o,s]=(0,Y.useState)(null),c=o??$p(e.together?.length?e.together:e.design,r),l=Number.isInteger(t)&&t>=2&&t<=50&&c>=1;return(0,Z.jsxs)(`div`,{className:`shape-menu-build shape-menu-row`,role:`group`,"aria-label":`Make a row`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`How many`}),(0,Z.jsx)(`input`,{type:`number`,inputMode:`numeric`,min:2,max:50,value:Number.isFinite(t)?t:``,onChange:e=>n(e.target.valueAsNumber),onKeyDown:e=>e.stopPropagation()})]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Which way`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,role:`radiogroup`,"aria-label":`Which way`,children:Qp.map(e=>(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":r.id===e.id,className:r.id===e.id?`on`:``,onClick:()=>a(e),children:e.label},e.id))}),(0,Z.jsx)(i,{label:`Apart (from one to the next)`,value:c,display:e.row.display,inputUnit:e.row.inputUnit,onCommit:s}),(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:l?`${t} in a row going ${r.label.toLowerCase()}, ${si(c,e.row.display)} from one to the next. They stay linked: change one and they all change.`:`Between 2 and 50 in a row, and some distance apart.`}),(0,Z.jsx)(`button`,{className:`primary`,disabled:!l,onClick:()=>l&&e.act({name:e.many?`design.rowMany`:`design.row`,inputs:{roomId:e.roomId,...e.many?{designIds:[...e.many]}:{designId:e.design.id},count:t,dx:r.x*c,dy:r.y*c,dz:r.z*c}}),children:`Make the row`})]})}function tm(e){let t={x:e.dx,y:e.dy,z:e.dz??0};return Qp.filter(e=>Math.hypot(t.y*e.z-t.z*e.y,t.z*e.x-t.x*e.z,t.x*e.y-t.y*e.x)>1e-6*Math.hypot(t.x,t.y,t.z))}function nm(e){let t=tm(e.design.row),[n,r]=(0,Y.useState)(3),[a,o]=(0,Y.useState)(t[0]),[s,c]=(0,Y.useState)(null),l=s??$p(e.together?.length?e.together:e.design,a),u=e.each??1,d=Number.isInteger(n)&&n>=2&&n<=50&&n*e.places*u<=400&&l>=1;return(0,Z.jsxs)(`div`,{className:`shape-menu-build shape-menu-row`,role:`group`,"aria-label":`Add rows`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`How many rows`}),(0,Z.jsx)(`input`,{type:`number`,inputMode:`numeric`,min:2,max:50,value:Number.isFinite(n)?n:``,onChange:e=>r(e.target.valueAsNumber),onKeyDown:e=>e.stopPropagation()})]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Which way the rows go`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,role:`radiogroup`,"aria-label":`Which way the rows go`,children:t.map(e=>(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":a.id===e.id,className:a.id===e.id?`on`:``,onClick:()=>o(e),children:e.label},e.id))}),(0,Z.jsx)(i,{label:`Rows apart (from one row to the next)`,value:l,display:e.row.display,inputUnit:e.row.inputUnit,onCommit:c}),(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:d?`${n} rows of ${e.places} (${n*e.places} places${u>1?`, ${n*e.places*u} pieces`:``}), each row ${si(l,e.row.display)} ${a.label.toLowerCase()} from the one before.`:`Between 2 and 50 rows, 400 ${u>1?`pieces`:`places`} at most, and some distance apart.`}),(0,Z.jsx)(`button`,{className:`primary`,disabled:!d,onClick:()=>d&&e.set({rows:n,ex:a.x*l,ey:a.y*l,ez:a.z*l}),children:`Make the rows`})]})}function rm(e){let t=e.design.row,n=t.set?pi(e.designs,t):fi(e.designs,t.id),r=new Set(n.map(e=>e.row.id)).size,{places:a,rows:o}=Si(n),s=Math.hypot(t.dx,t.dy,t.dz??0),c=Math.hypot(t.ex??0,t.ey??0,t.ez??0),[l,u]=(0,Y.useState)(!1),d=n=>e.run({name:`design.rowSet`,inputs:{roomId:e.roomId,row:t.id,...n}}),f=a*o*r-n.length,p=f>0?` (${f} place${f===1?``:`s`} empty)`:``,m=o>1,h=m?`grid`:`row`;return(0,Z.jsxs)(`div`,{className:`shape-menu-build shape-menu-row`,role:`group`,"aria-label":m?`Its grid`:`Its row`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:m?`Place ${t.i+1} of ${a}, row ${(t.j??0)+1} of ${o}: ${si(s,e.row.display)} apart along a row, ${si(c,e.row.display)} from row to row${p}`:`Place ${t.i+1} of ${a} in a row${r>1?` of ${r} pieces each`:``}, ${si(s,e.row.display)} apart${p}`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces two`,children:[(0,Z.jsx)(`button`,{disabled:a<=1,onClick:()=>d({count:a-1}),title:m?`Take the last one off every row`:`Take the last one off the row`,children:`One fewer`}),(0,Z.jsx)(`button`,{disabled:a>=50||(a+1)*o*r>400,onClick:()=>d({count:a+1}),title:m?`Add one more at the end of every row`:`Add one more at the end of the row`,children:`One more`})]}),m&&(0,Z.jsxs)(`div`,{className:`shape-menu-faces two`,children:[(0,Z.jsx)(`button`,{onClick:()=>d({rows:o-1}),title:`Take the last row away`,children:`One row fewer`}),(0,Z.jsx)(`button`,{disabled:o>=50||a*(o+1)*r>400,onClick:()=>d({rows:o+1}),title:`Add one more row after the last`,children:`One more row`})]}),e.onPickAll&&n.length>1&&(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.onPickAll(n.map(e=>e.id)),title:`Pick every piece of the ${h}, to move, turn, group or paint them together`,children:[`Pick the whole `,h]}),(0,Z.jsx)(i,{label:m?`Apart along a row (from one to the next)`:`Apart (from one to the next)`,value:s,display:e.row.display,inputUnit:e.row.inputUnit,onCommit:e=>{let n=s>0?e/s:0;n>0&&d({dx:t.dx*n,dy:t.dy*n,dz:(t.dz??0)*n})}}),e.onPickAll&&!m&&a>2&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>e.onPickAll(n.filter(e=>(e.row.i-t.i)%2==0).map(e=>e.id)),title:`Pick this one and every second one from it, to change those on their own (every other slat taller)`,children:`Pick every other one`}),m&&(0,Z.jsx)(i,{label:`Rows apart (from one row to the next)`,value:c,display:e.row.display,inputUnit:e.row.inputUnit,onCommit:e=>{let n=c>0?e/c:0;n>0&&d({ex:(t.ex??0)*n,ey:(t.ey??0)*n,ez:(t.ez??0)*n})}}),!m&&!l&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>u(!0),title:`Make rows of this row: a grid that stays a grid`,children:`Add rows…`}),!m&&l&&(0,Z.jsx)(nm,{design:e.design,places:a,each:r,together:n.filter(e=>e.row.i===t.i&&(e.row.j??0)===(t.j??0)),row:e.row,set:d})]})}var im=e=>e.charAt(0).toUpperCase()+e.slice(1);function am(e){let[t,n]=(0,Y.useState)(0),r=e.pins.rows(e.pins.face,e.pins.thick,t);return typeof r==`string`?(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:r}):(0,Z.jsxs)(`div`,{className:`shape-menu-build shape-menu-row`,role:`group`,"aria-label":`Shelf-pin holes`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Front row nearest the`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces two`,role:`radiogroup`,"aria-label":`Front row nearest the`,children:r.edges.map((e,r)=>(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":t===r,className:t===r?`on`:``,onClick:()=>n(r),children:im(e)},e))}),(0,Z.jsxs)(`span`,{className:`muted small shape-menu-note`,children:[r.words,`.`]}),(0,Z.jsx)(Np,{labels:r.unconfirmed,open:e.openSetting}),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.act({name:`design.cuts`,inputs:{roomId:e.roomId,designId:e.designId,cuts:r.cuts,label:`Shelf-pin holes: ${r.rows} rows of ${r.perRow}`}}),children:`Drill the holes`})]})}function om(e){let[t,n]=(0,Y.useState)(!0),[r,i]=(0,Y.useState)(0),[a,o]=(0,Y.useState)(0),[s,c]=(0,Y.useState)(!1),[l,u]=(0,Y.useState)(!1),d=e.frame.on(e.frame.face,t);if(typeof d==`string`)return(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:d});let f=e.frame.on(e.frame.face,t,{stiles:r,rails:a,drawer:s,fronts:l}),p=(e,t,n)=>(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{className:`muted small`,children:e}),(0,Z.jsx)(`div`,{className:`shape-menu-faces four`,role:`radiogroup`,"aria-label":e,children:Array.from({length:4},(e,r)=>(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":t===r,className:t===r?`on`:``,onClick:()=>n(r),children:r===0?`None`:r},r))})]});return(0,Z.jsxs)(`div`,{className:`shape-menu-build shape-menu-row`,role:`group`,"aria-label":`Face frame`,children:[d.overhang>0&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`At the sides`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces two`,role:`radiogroup`,"aria-label":`At the sides`,children:[(0,Z.jsxs)(`button`,{role:`radio`,"aria-checked":t,className:t?`on`:``,onClick:()=>n(!0),children:[si(d.overhang,e.frame.display),` past`]}),(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":!t,className:t?``:`on`,onClick:()=>n(!1),children:`Flush`})]})]}),p(`Mid stiles`,r,i),p(`Mid rails`,a,o),(0,Z.jsx)(`span`,{className:`muted small`,children:`Drawer opening on top`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces two`,role:`radiogroup`,"aria-label":`Drawer opening on top`,children:[(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":!s,className:s?``:`on`,onClick:()=>c(!1),children:`None`}),(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":s,className:s?`on`:``,onClick:()=>c(!0),title:`Your shop's top drawer opening (Settings) under the top rail, with a drawer rail below it`,children:si(d.drawerOpening,e.frame.display)})]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Fronts on the openings`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces two`,role:`radiogroup`,"aria-label":`Fronts on the openings`,children:[(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":!l,className:l?``:`on`,onClick:()=>u(!1),children:`None`}),(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":l,className:l?`on`:``,onClick:()=>u(!0),title:`A slab front over each opening, lapped onto the frame by your shop's face-frame overlays (Settings)`,children:`Slab fronts`})]}),typeof f==`string`?(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:f}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`span`,{className:`muted small shape-menu-note`,children:[f.words,`.`]}),(0,Z.jsx)(Np,{labels:f.unconfirmed,open:e.frame.openSetting}),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.act({name:`design.addMany`,inputs:{roomId:e.roomId,pieces:f.pieces,group:`Face frame`,label:`Face frame on ${e.name}`}}),children:`Draw the frame`})]})]})}function sm(e){let[t,n]=(0,Y.useState)(1),[r,i]=(0,Y.useState)(!0),[a,o]=(0,Y.useState)(!1),s=e.fronts.on(e.fronts.face,t,r,a),c=e.fronts.on(e.fronts.face,1,!0),l=typeof c==`string`||c.reveals;return(0,Z.jsxs)(`div`,{className:`shape-menu-build shape-menu-row`,role:`group`,"aria-label":`Drawer fronts`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`How many`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces six`,role:`radiogroup`,"aria-label":`How many fronts`,children:Array.from({length:6},(e,t)=>t+1).map(e=>(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":t===e,className:t===e?`on`:``,onClick:()=>n(e),children:e},e))}),l&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`At the edges`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces two`,role:`radiogroup`,"aria-label":`At the edges`,children:[(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":r,className:r?`on`:``,onClick:()=>i(!0),children:`Your reveals`}),(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":!r,className:r?``:`on`,onClick:()=>i(!1),children:`Edge to edge`})]})]}),t>1&&typeof c!=`string`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Heights`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces two`,role:`radiogroup`,"aria-label":`Heights`,children:[(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":!a,className:a?``:`on`,onClick:()=>o(!1),children:`All equal`}),(0,Z.jsxs)(`button`,{role:`radio`,"aria-checked":a,className:a?`on`:``,onClick:()=>o(!0),title:`The top front is your shop's top drawer front height (Settings); the rest share what's left`,children:[si(c.topTall,e.fronts.display),` top`]})]})]}),typeof s==`string`?(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:s}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`span`,{className:`muted small shape-menu-note`,children:[s.words,`.`]}),(0,Z.jsx)(Np,{labels:s.unconfirmed,open:e.fronts.openSetting}),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.act({name:`design.addMany`,inputs:{roomId:e.roomId,pieces:s.pieces,...t>1?{group:`Drawer fronts`}:{},label:`${t===1?`Drawer front`:`${t} drawer fronts`} on ${e.name}`}}),children:t===1?`Draw the front`:`Draw the fronts`})]})]})}var cm=d,lm=[{part:`panel`,label:`Panel`},{part:`rails`,label:`Rails`},{part:`inside`,label:`Inside edge`},{part:`outside`,label:`Outside edge`}];function um(e){let[t,n]=(0,Y.useState)(e.start??cm),r=e.doors.custom(t),i=r.cuts(e.doors.face,e.doors.thick),a=t.panel===`flat`,[o,s]=(0,Y.useState)(``),[c,l]=(0,Y.useState)(null),u=()=>{let n=e.doors.save(o,t);l(n??`Kept as "${o.trim()}": it's under Yours, at the top.`),n||s(``)};return(0,Z.jsxs)(`div`,{role:`group`,"aria-label":`Your own`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Your own`}),lm.filter(e=>!a||e.part===`panel`||e.part===`outside`).map(e=>(0,Z.jsxs)(`div`,{className:`shape-menu-pick`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:e.label}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,role:`radiogroup`,"aria-label":e.label,children:P[e.part].map(r=>(0,Z.jsx)(`button`,{role:`radio`,"aria-checked":t[e.part]===r.value,className:t[e.part]===r.value?`on`:``,onClick:()=>n(t=>cm={...t,[e.part]:r.value}),children:r.label},r.value))})]},e.part)),(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:typeof i==`string`?i:r.words}),(0,Z.jsx)(Np,{labels:r.unconfirmed,open:e.openSetting}),(0,Z.jsx)(`button`,{className:`primary`,disabled:typeof i==`string`,onClick:()=>typeof i!=`string`&&e.act({name:`design.cuts`,inputs:{roomId:e.roomId,designId:e.designId,cuts:i,label:`made a door: your own`}}),children:`Make this door`}),e.doors.save&&(0,Z.jsxs)(`div`,{className:`shape-menu-keep`,children:[(0,Z.jsx)(`input`,{"aria-label":`Name for this style`,placeholder:`Name it to keep it`,value:o,maxLength:40,onChange:e=>{s(e.target.value),l(null)},onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`&&o.trim()&&typeof i!=`string`&&u()}}),(0,Z.jsx)(`button`,{disabled:!o.trim()||typeof i==`string`,onClick:u,children:`Save style`})]}),c&&(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,role:`status`,children:c})]})}function dm(e){let t=e.doors.styles.map(t=>({s:t,cuts:t.cuts(e.doors.face,e.doors.thick)})),n=t.find(e=>typeof e.cuts==`string`)?.cuts,r=[...new Set(t.flatMap(e=>e.s.unconfirmed))];return(0,Z.jsxs)(`div`,{className:`shape-menu-build shape-menu-doors`,children:[[re,...m].filter(e=>t.some(t=>t.s.family===e)).map(n=>(0,Z.jsxs)(`div`,{role:`group`,"aria-label":n,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:n}),t.filter(e=>e.s.family===n).map(({s:t,cuts:r})=>{let i=(0,Z.jsxs)(`button`,{role:`menuitem`,disabled:typeof r==`string`,title:typeof r==`string`?r:t.words,onClick:()=>typeof r!=`string`&&e.act({name:`design.cuts`,inputs:{roomId:e.roomId,designId:e.designId,cuts:r,label:`made a door: ${t.name}`}}),children:[(0,Z.jsx)(`strong`,{children:t.name}),(0,Z.jsx)(`span`,{className:`muted small`,children:t.words})]},t.id);return n===`Yours`&&e.doors.remove?(0,Z.jsxs)(`div`,{className:`shape-menu-own`,children:[i,(0,Z.jsx)(`button`,{"aria-label":`Take away the style ${t.name}`,title:`Take this style away`,onClick:()=>e.doors.remove(t.name),children:`×`})]},t.id):i})]},n)),n&&(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:n}),(0,Z.jsx)(Np,{labels:r,open:e.openSetting}),e.doors.custom&&(0,Z.jsx)(um,{roomId:e.roomId,designId:e.designId,doors:e.doors,act:e.act,openSetting:e.openSetting})]})}function fm(e,t,n){if(e.steps.length<2)return null;let r=tt(et),i=vr(e,r);if(typeof i==`string`)return null;let a=t.filter(e=>Math.abs((n?.get(e.id)?.thickness??-1)-i.wall)<=.26),o=sr(i);return{sheets:a,open:o,wall:r(i.wall),words:`Its walls are ${r(i.wall)}: it can stay one solid block with a pocket, or be a box of ${r(i.wall)} boards joined at the corners, open at the ${o.join(` and `)}.`}}function pm(e){let t=e.design,[n,r]=(0,Y.useState)(!1),[i,a]=(0,Y.useState)(t.group??t.name),o={roomId:e.roomId,designId:t.id},[s,c]=(0,Y.useState)(!1),[l,u]=(0,Y.useState)(t.name),[d,f]=(0,Y.useState)(!1),[p,m]=(0,Y.useState)(!1),[h,g]=(0,Y.useState)(!1),[_,v]=(0,Y.useState)(!1),[y,b]=(0,Y.useState)(!1),x=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=x.current,n=e?.offsetParent;(d||y||t.row)&&e&&n&&(e.style.top=`${Math.max(8,Math.min(e.offsetTop,n.clientHeight-e.offsetHeight-8))}px`)});let[S,C]=(0,Y.useState)(!1),w=fm(t,e.sheets??[],e.materials),T=w?w.sheets:e.sheets??[],[E,D]=(0,Y.useState)(t.build?.materialId??T[0]?.id??``),[O,k]=(0,Y.useState)(t.build?[...t.build.open]:w?w.open:[`front`]),[A,j]=(0,Y.useState)(t.build?.corners??`butt`),M=t.steps.every((e,t)=>t===0||e.kind===`sweep`)&&t.steps[0].kind===`block`&&!t.steps[0].round&&!t.steps[0].poly&&!t.steps[0].sweep,N=t=>{e.run(t),e.onClose()},P=e.materials?zn(t,e.materials,e.designs):null;return e.picked&&e.picked.length>1?(0,Z.jsx)(_m,{...e,picked:e.picked,designs:e.designs??[],act:N}):(0,Z.jsxs)(`div`,{ref:x,className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Z.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Z.jsx)(`strong`,{children:t.name}),t.component&&(0,Z.jsxs)(`span`,{className:`muted small`,children:[` · `,e.linked>1?`one of ${e.linked} linked copies`:`a component`]})]}),e.onDimensions&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>{e.onDimensions(),e.onClose()},children:`Enter dimensions…`}),e.doors&&(d?(0,Z.jsx)(dm,{roomId:e.roomId,designId:t.id,doors:e.doors,act:N,openSetting:e.openSetting}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>f(!0),title:`Make this face a door front: shaker, recessed panel or slab, in your shop's sizes`,children:`Make door…`})),e.frame&&(h?(0,Z.jsx)(om,{roomId:e.roomId,name:t.name,frame:e.frame,act:N}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>g(!0),title:`Two stiles and two rails standing on this face, in your shop's face-frame sizes, drawn as one group`,children:`Face frame…`})),e.drawerFronts&&(_?(0,Z.jsx)(sm,{roomId:e.roomId,name:t.name,fronts:e.drawerFronts,act:N}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>v(!0),title:`Slab drawer fronts standing on this face, all one height, set in by your shop's reveals`,children:`Drawer fronts…`})),e.pins&&(p?(0,Z.jsx)(am,{roomId:e.roomId,designId:t.id,pins:e.pins,act:N,openSetting:e.openSetting}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>m(!0),title:`Rows of shelf-pin holes on this face, in your shop's sizes: for the inside of a cabinet side`,children:`Shelf-pin holes…`})),e.join&&t.row&&(0,Z.jsx)(rm,{roomId:e.roomId,design:t,designs:e.designs??[],row:e.join,run:e.run,...e.onPickMany?{onPickAll:t=>{e.onPickMany(t),e.onClose()}}:{}}),e.join&&!t.row&&(y?(0,Z.jsx)(em,{roomId:e.roomId,design:t,row:e.join,act:N}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>b(!0),title:`Repeat this piece a set distance apart (slats, shelves, balusters). It stays a row: add to it or space it again later`,children:`Make a row…`})),e.onPattern&&Ri(t)&&(0,Z.jsx)(`button`,{role:`menuitem`,title:`Print it at true size across pages, to glue to the stock and cut to the line`,onClick:()=>{e.onPattern(),e.onClose()},children:`Full-size pattern…`}),s?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:n=>{n.preventDefault(),l.trim()&&l.trim()!==t.name?N({name:`design.rename`,inputs:{...o,name:l}}):e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name`,autoFocus:!0,value:l,onChange:e=>u(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Name it`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>c(!0),children:`Name…`}),t.follows&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Keeps up with its named sizes: `,Ur(t.follows),`.`]}),(0,Z.jsx)(Rp,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.designs?{designs:e.designs}:{}}),(0,Z.jsx)(Wp,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.join?{display:e.join.display,inputUnit:e.join.inputUnit}:{}}),e.materials&&(0,Z.jsx)(zp,{roomId:e.roomId,shapes:[t],materials:e.materials,face:e.face??null,run:e.run}),e.materials&&(t.cnc||!P)&&(0,Z.jsxs)(`button`,{role:`menuitemcheckbox`,"aria-checked":!!t.cnc,onClick:()=>N({name:`design.confirmCnc`,inputs:{...o,on:!t.cnc}}),title:`Cut on the sheet with the cabinet parts: its outline, and the holes, pockets, dados and rabbets drawn on one face. Air-cut it first.`,children:[t.cnc?(0,Z.jsx)(B,{name:`checked`}):(0,Z.jsx)(B,{name:`unchecked`}),` Cut this on the CNC`]}),P&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[t.cnc?`Ticked, but cut by hand`:`Cut by hand, not on the CNC`,`: `,P,`.`]}),e.onSaveToLibrary&&(n?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),i.trim()&&e.onSaveToLibrary(i),e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:i,onChange:e=>a(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>r(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),t.component?(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>N({name:`design.makeUnique`,inputs:o}),title:`Cut this one loose: change it without changing the others`,children:`Make unique`}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>N({name:`design.makeComponent`,inputs:o}),title:`Its copies stay linked: change the shape of one and they all change`,children:`Make component`}),w&&!t.build&&!S&&(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:w.words}),e.sheets&&e.sheets.length>0&&w&&T.length===0&&(0,Z.jsxs)(`span`,{className:`muted small shape-menu-note`,children:[`No sheet in your materials is `,w.wall,` thick, so it can't be made of boards yet.`]}),T.length>0&&(M||w)&&(S?(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[w&&(0,Z.jsx)(`span`,{className:`muted small`,children:w.words}),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Made of`}),(0,Z.jsx)(`select`,{value:E,onChange:e=>D(e.target.value),children:T.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Left open (tap to change):`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:Yr.map(e=>(0,Z.jsx)(`button`,{className:O.includes(e)?`on`:``,"aria-pressed":O.includes(e),disabled:!!w&&w.open.includes(e),onClick:()=>k(O.includes(e)?O.filter(t=>t!==e):[...O,e]),children:e},e))}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Corners:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces two`,children:[`butt`,`mitered`].map(e=>(0,Z.jsx)(`button`,{className:A===e?`on`:``,"aria-pressed":A===e,onClick:()=>j(e),children:e},e))}),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>N({name:`design.build`,inputs:{...o,materialId:E,open:O,corners:A}}),children:w?`Build it of boards`:`Build it of panels`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>C(!0),title:`Turn it into panels of a sheet you have, on the cut list (Make It Buildable)`,children:t.build?`Change its panels…`:w?`Make it buildable: a box of boards…`:`Make it buildable…`})),t.build&&!S&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>N({name:`design.build`,inputs:{...o,materialId:null}}),children:`A solid shape again`}),(0,Z.jsx)(mm,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`this`}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>N({name:`design.move`,inputs:{...o,...Sr(t,t.at.angle+90)}}),children:[`Turn `,(0,Z.jsx)(B,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>N({name:`design.move`,inputs:{...o,...Sr(t,t.at.angle-90)}}),children:[`Turn 90° `,(0,Z.jsx)(B,{name:`rotate`})]}),(0,Z.jsx)(gm,{roomId:e.roomId,shapes:[t],act:N,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(e=>e!==`dxf`||!!Ii(t)).map(t=>(0,Z.jsx)(`button`,{title:je[t],onClick:()=>(e.onExport(t),e.onClose()),children:Li(t)},t))})]}),(0,Z.jsx)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.remove`,inputs:o}),e.onRemoved(),e.onClose()},children:`Delete`})]})}function mm(e){return(0,Z.jsxs)(Z.Fragment,{children:[e.seeThrough&&(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":e.seeThrough.on,onClick:()=>(e.seeThrough.toggle(),e.onClose()),title:e.seeThrough.on?`Draw it solid again`:`Draw it faint, edges and all, to see inside it and behind it. Clicks go through it. Only the view: nothing changes`,children:e.seeThrough.on?`Solid again`:`See through`}),e.onHide&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onHide(),e.onClose()),title:`Out of sight for now. Still in the job and on the cut list`,children:`Hide`}),e.onShowOnly&&(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>(e.onShowOnly(),e.onClose()),title:`Everything else out of sight for now: the other shapes, the walls and cabinets`,children:[`Show only `,e.what]})]})}function hm(e){let t=[e.first,...e.picked.filter(t=>t!==e.first)],n=n=>(e.act({name:`design.align`,inputs:{roomId:e.roomId,designIds:t,how:n}}),e.onClose()),r=(e,t)=>(0,Z.jsx)(`button`,{title:ji.find(t=>t.how===e).label,onClick:()=>n(e),children:t},e);return(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:Of.on?`Line up on the one you pressed: flush`:`Line up on the one you right-clicked: flush`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`left`,`Left`),r(`right`,`Right`),r(`front`,`Front`),r(`back`,`Back`),r(`top`,`Top`),r(`bottom`,`Bottom`)]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Centre`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`middle-x`,`Side to side`),r(`middle-y`,`Front to back`),r(`middle-z`,`Up and down`)]}),t.length>=3&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Space evenly`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`space-x`,`Side to side`),r(`space-y`,`Front to back`),r(`space-z`,`Up and down`)]})]})]})}function gm(e){let t=t=>{let n=Jp(e.shapes,t);n&&e.act({name:`design.mirror`,inputs:{roomId:e.roomId,designIds:e.shapes.map(e=>e.id),plane:n}})};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Flip where it stands:`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Z.jsxs)(`button`,{onClick:()=>t(`x`),title:`Left for right (red)`,children:[(0,Z.jsx)(B,{name:`flipAcross`}),` Left–right`]}),(0,Z.jsx)(`button`,{onClick:()=>t(`y`),title:`Front for back (green)`,children:`Front–back`}),(0,Z.jsxs)(`button`,{onClick:()=>t(`z`),title:`Top for bottom (blue)`,children:[(0,Z.jsx)(B,{name:`flipUp`}),` Top–bottom`]})]})]}),e.onTool&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`mirror`),e.onClose()),title:`Across a face or a plane you click (key I)`,children:`Mirror…`}),(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`scale`),e.onClose()),title:`Drag a corner, or type a factor or a size (key S)`,children:`Scale…`})]})]})}function _m(e){let[t,n]=(0,Y.useState)(!1),r=e.designs.filter(t=>e.picked.includes(t.id)),i=r[0]?.row,a=!!i&&r.every(e=>e.row&&(i.set?e.row.set===i.set:e.row.id===i.id)),[o,s]=(0,Y.useState)(!1),[c,l]=(0,Y.useState)(e.design.group??e.design.name),u=e.picked.length===2?e.picked.map(t=>e.designs.find(e=>e.id===t)):[],[d,f]=(0,Y.useState)(!1),[p,m]=(0,Y.useState)(!1),h=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=h.current,t=e?.offsetParent;(d||p)&&e&&t&&(e.style.top=`${Math.max(8,Math.min(e.offsetTop,t.clientHeight-e.offsetHeight-8))}px`)});let g={roomId:e.roomId,designIds:[...e.picked]},_=S(e.designs,e.picked),v=e.design.group&&_===e.design.group?_:null,[y,b]=(0,Y.useState)(!1),[x,C]=(0,Y.useState)(v??``);return(0,Z.jsxs)(`div`,{ref:h,className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Z.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Z.jsx)(`strong`,{children:_}),v&&(0,Z.jsxs)(`span`,{className:`muted small`,children:[` · a group of `,e.picked.length,` · double-click to go inside`]})]}),e.join&&a&&(0,Z.jsx)(rm,{roomId:e.roomId,design:r[0],designs:e.designs,row:e.join,run:e.run,...e.onPickMany?{onPickAll:t=>{e.onPickMany(t),e.onClose()}}:{}}),Ti(e.designs,e.picked)&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.linkApart`,inputs:g}),title:`These stay linked to each other but not to the rest: change one of them and only these change. They keep their places`,children:`Change these on their own`}),e.join&&r.every(e=>!e.row)&&(o?(0,Z.jsx)(em,{roomId:e.roomId,design:r[0],row:e.join,act:e.act,many:e.picked,together:r}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>s(!0),title:`Repeat these pieces together a set distance apart (table legs and a top, a run of posts and caps). They stay one row: add to it or space it again later`,children:`Make a row…`})),y?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),v?x.trim()&&x.trim()!==v?e.act({name:`design.renameGroup`,inputs:{roomId:e.roomId,group:v,to:x}}):e.onClose():e.act({name:`design.group`,inputs:{...g,...x.trim()?{name:x}:{}}})},children:[(0,Z.jsx)(`input`,{"aria-label":`Group name`,autoFocus:!0,placeholder:`Side table`,value:x,onChange:e=>C(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:v?`Name it`:`Group`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>b(!0),title:`One thing: it picks, moves and copies as one, and lists under this name`,children:v?`Rename group…`:`Group these…`}),e.join&&u[0]&&u[1]&&(d?(0,Z.jsx)(Lp,{...e.join,roomId:e.roomId,a:u[0],b:u[1],run:e.run,onDone:e.onClose,designs:e.designs}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>f(!0),title:`Dado, rabbet, mortise and tenon, dowels or screws, cut into both`,children:`Join these…`})),p?(0,Z.jsx)(Up,{roomId:e.roomId,picked:e.picked,designs:e.designs,act:e.act}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>m(!0),title:`Make them one solid, cut one out of another, or keep where they overlap`,children:`Combine, subtract, intersect…`}),v&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.ungroup`,inputs:{roomId:e.roomId,group:v}}),children:`Ungroup`}),e.materials&&(0,Z.jsx)(zp,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),materials:e.materials,run:e.run}),e.onSaveToLibrary&&(t?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),c.trim()&&e.onSaveToLibrary(c),e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:c,onChange:e=>l(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>n(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),(0,Z.jsx)(mm,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`these`}),(0,Z.jsx)(hm,{roomId:e.roomId,first:e.design.id,picked:e.picked,act:e.act,onClose:e.onClose}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...g,by:90}}),children:[`Turn `,(0,Z.jsx)(B,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...g,by:-90}}),children:[`Turn 90° `,(0,Z.jsx)(B,{name:`rotate`})]}),(0,Z.jsx)(gm,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),act:e.act,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(t=>t!==`dxf`||e.designs.some(t=>e.picked.includes(t.id)&&Ii(t))).map(t=>(0,Z.jsx)(`button`,{title:je[t],onClick:()=>(e.onExport(t),e.onClose()),children:Li(t)},t))})]}),(0,Z.jsxs)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.removeMany`,inputs:g}),e.onRemoved(),e.onClose()},children:[`Delete `,e.picked.length,` shapes`]})]})}function vm(e){return e===`z`?{u:`width`,v:`depth`,out:`height`}:e===`y`?{u:`width`,v:`height`,out:`depth`}:{u:`depth`,v:`height`,out:`width`}}var ym=e=>Math.round(e*1e6)/1e6+0;function bm(e,t,n,r){if(!(r>0))return`A new piece comes out from the face: how far? More than nothing.`;let[i,a]=ir(t.axis),o={};o[t.axis]=t.side===1?[t.at,t.at+r]:[t.at-r,t.at],o[i]=[n.u0,n.u1],o[a]=[n.v0,n.v1];let s=e.at.angle*Math.PI/180,[c,l]=[o.x[0],o.y[0]],u=ym(o.z[0]-kr(e.steps)+(e.at.z??0));return u<-.001?`That would go into the floor.`:{x:ym(e.at.x+c*Math.cos(s)-l*Math.sin(s)),y:ym(e.at.y+c*Math.sin(s)+l*Math.cos(s)),z:Math.max(0,u),angle:e.at.angle,width:ym(o.x[1]-o.x[0]),depth:ym(o.y[1]-o.y[0]),height:ym(o.z[1]-o.z[0])}}var xm=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`0`,`0`],[`.`,`.`],[`Backspace`,`Backspace`],[`Enter`,`Enter`]],Sm=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`Backspace`,`Backspace`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`more`,`more`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`hide`,`Hide`],[`0`,`0`],[`.`,`.`],[`Enter`,`Enter`]],Cm=[[`"`,`″ in`],[`@`,`@ edges`,`@3/4,2: place it from the face's edges`],[`r`,`r radius`,`r2: a radius, for arcs and rounded corners`],[`x`,`× copies`,`x4: a row of 4 copies`],[`Escape`,`Esc`]],wm=`cabinetcad:open-pad`,Tm=()=>void window.dispatchEvent(new Event(wm));function Em(e,t=!1){let n=new KeyboardEvent(`keydown`,{key:e,bubbles:!0,cancelable:!0});t&&Object.defineProperty(n,"asText",{value:!0}),(document.body??window).dispatchEvent(n)}var Dm=[...`abcdefghijklmnopqrstuvwxyz`,`_`],Om=[[`+`,`+`],[`-`,`−`],[`*`,`×`],[`/`,`÷`],[`(`,`(`],[`)`,`)`],[`=`,`=`],[`,`,`,`],[` `,`space`]],km=[...`1234567890`,`.`];function Am(e){let t=Uf(e.tool),[n,r]=(0,Y.useState)(!e.small),[i,a]=(0,Y.useState)(!!e.letters),[o,s]=(0,Y.useState)(!1),c=e.send??Em;(0,Y.useEffect)(()=>{let e=()=>r(!0);return window.addEventListener(wm,e),()=>window.removeEventListener(wm,e)},[]);let l=(0,Y.useRef)(null),u=!!e.docked&&e.wanted!==!1&&n;(0,Y.useLayoutEffect)(()=>{let e=l.current,t=e?.parentElement;if(!u||!e||!t)return;let n=()=>t.style.setProperty(`--pad-h`,`${Math.round(e.getBoundingClientRect().height)}px`);n();let r=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return r?.observe(e),()=>{r?.disconnect(),t.style.removeProperty(`--pad-h`)}},[u,i]);let d=e=>t=>{t.preventDefault(),t.stopPropagation(),c(e)},f=(e,t=e,n={})=>(0,Z.jsx)(`button`,{className:n.className,"aria-label":n.label,onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),c(e,!0)),children:t},e);if(e.docked&&e.wanted===!1)return null;if(!n)return(0,Z.jsx)(`button`,{className:`keypad-open`,"aria-expanded":!1,onClick:()=>r(!0),title:`Show the number pad`,children:`123`});if(i)return(0,Z.jsxs)(`div`,{ref:l,className:`keypad keypad-abc${e.docked?` keypad-docked`:``}`,role:`group`,"aria-label":`Letters`,children:[!!e.sizes?.length&&(0,Z.jsx)(`div`,{className:`keypad-names`,children:e.sizes.map(e=>(0,Z.jsx)(`button`,{onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),[...e].forEach(e=>c(e,!0))),children:e},e))}),(0,Z.jsx)(`div`,{className:`keypad-letters`,children:Dm.map(e=>f(e))}),(0,Z.jsx)(`div`,{className:`keypad-letters keypad-digits`,children:km.map(e=>f(e))}),(0,Z.jsx)(`div`,{className:`keypad-letters keypad-signs`,children:Om.map(([e,t])=>f(e,t))}),(0,Z.jsxs)(`div`,{className:`keypad-row`,children:[(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!1)),title:`Back to the number pad`,children:`123`}),f(`Backspace`,(0,Z.jsx)(B,{name:`backspace`,size:20}),{label:`Backspace`}),(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),e.stopPropagation(),c(`Escape`)),children:`Esc`}),f(`Enter`,`Enter`,{className:`keypad-enter`})]})]});let p=t.length>0&&(0,Z.jsx)(`div`,{className:`keypad-row keypad-tool`,children:t.map(([e,t,n,r])=>(0,Z.jsxs)(`button`,{title:n,onPointerDown:d(e),children:[r&&(0,Z.jsx)(B,{name:r}),` `,t]},t))}),m=(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!0)),title:`Letters: type a name, or width - 2*t`,children:`ABC`},`abc`);return e.docked?(0,Z.jsxs)(`div`,{ref:l,className:`keypad keypad-docked`,role:`group`,"aria-label":`Number pad`,children:[p,o&&(0,Z.jsxs)(`div`,{className:`keypad-row keypad-less`,children:[Cm.map(([e,t,n])=>(0,Z.jsx)(`button`,{title:n,onPointerDown:d(e),children:t},e)),m]}),(0,Z.jsx)(`div`,{className:`keypad-keys`,children:Sm.map(([e,t])=>e===`more`?(0,Z.jsx)(`button`,{className:`keypad-more${o?` on`:``}`,"aria-expanded":o,title:`″ in, @ edges, r radius, × copies, Esc, ABC letters`,onClick:()=>s(!o),children:`more`},e):e===`hide`?(0,Z.jsx)(`button`,{className:`keypad-hide`,onClick:()=>(r(!1),s(!1)),title:`Hide the number pad`,children:`Hide`},e):(0,Z.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:d(e),children:e===`Backspace`?(0,Z.jsx)(B,{name:`backspace`,size:20}):t},e))})]}):(0,Z.jsxs)(`div`,{className:`keypad`,role:`group`,"aria-label":`Number pad`,children:[p,(0,Z.jsx)(`div`,{className:`keypad-keys`,children:xm.map(([e,t])=>(0,Z.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:d(e),children:e===`Backspace`?(0,Z.jsx)(B,{name:`backspace`,size:20}):t},e))}),(0,Z.jsxs)(`div`,{className:`keypad-row`,children:[Cm.map(([e,t,n])=>(0,Z.jsx)(`button`,{title:n,onPointerDown:t=>(t.preventDefault(),c(e)),children:t},e)),m,(0,Z.jsx)(`button`,{className:`keypad-hide`,onClick:()=>r(!1),title:`Hide the number pad`,children:`Hide`})]})]})}var jm={x:`across`,y:`out`,z:`up`};function Mm(e){let t=e.design,[n,r]=(0,Y.useState)(e.openWay??null),[i,a]=(0,Y.useState)(e.openWay?t.follows?.[e.openWay]?.expr??``:``),o={roomId:e.roomId,designId:t.id},s=t.hold?e.designs.find(e=>e.id===t.hold.to)?.name??`another shape`:``;return(0,Z.jsxs)(Z.Fragment,{children:[[`x`,`y`,`z`].map(s=>{let c=t.follows?.[s];return c?(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[n===s?(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`${t.name}: ${jm[s]}`,value:i,onChange:e=>a(e.target.value),onKeyDown:t=>{t.key===`Enter`&&i.trim()&&(e.run({name:`design.follow`,inputs:{...o,way:s,expr:i,unit:e.inputUnit}}),r(null)),t.key===`Escape`&&r(null)},onBlur:()=>r(null)}):(0,Z.jsxs)(`button`,{className:`timeline-label`,title:`Placed by name: it follows when the size changes. Click to change it.`,onClick:()=>(a(c.expr),r(s)),children:[jm[s],` = `,(0,Z.jsx)(`em`,{className:`timeline-typed`,children:c.expr})]}),(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Stop following ${c.expr} (it stays where it is)`,"aria-label":`Stop following ${c.expr}`,onClick:()=>e.run({name:`design.follow`,inputs:{...o,way:s,expr:null}}),children:(0,Z.jsx)(B,{name:`close`,size:14})})]},s):null}),t.hold&&(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[(0,Z.jsxs)(`span`,{className:`timeline-label`,title:`Dropped on its corner: it stays there when sizes change or that shape moves. To change it, drag it onto another corner.`,children:[`Held to `,(0,Z.jsx)(`em`,{className:`timeline-typed`,children:s}),` (`,Yn(t.hold.ways),`)`]}),(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Let go of ${s} (it stays where it is)`,"aria-label":`Let go of ${s}`,onClick:()=>e.run({name:`design.unhold`,inputs:o}),children:(0,Z.jsx)(B,{name:`close`,size:14})})]})]})}function Nm(e,t){if(e.kind===`sweep`||e.kind===`block`&&e.sweep){let n=(e.kind,e.sweep),r=fr(n.profile),i=Xn(n).reduce((e,t)=>e+t.length,0);return{title:`${e.kind===`sweep`&&e.cut?`Edge profile`:ai(n.profile)?`Rod`:`Molding`} ${ai(n.profile)?`⌀${t(r.wide)}`:`${t(r.wide)} × ${t(r.high)}`}, ${t(Math.round(i*64/25.4)*(25.4/64))} run`,value:r.wide,field:`by`}}if(e.kind===`block`)return{title:`${e.poly?`${xr(e.poly)?`Curved shape`:`Shape`} ${t(e.width)} × ${t(e.depth)}`:e.round?`Cylinder ⌀${t(e.width)}`:`Box ${t(e.width)} × ${t(e.depth)}`}, ${t(e.height)} tall`,value:e.height,field:`height`,...e.exprs?.height?{typed:e.exprs.height}:{}};if(e.kind===`edge`)return{title:`${e.shape===`round`?`Round-over`:`Chamfer`} ${t(e.r)} · ${Zr(e.axis,e.side)}${e.around?`, all around`:``}`,value:e.r,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}};if(e.kind===`solid`||e.kind===`angle`)return{title:zr(e),value:0,field:`by`};if(e.joint)return{title:`Joint: ${e.joint.words}`,value:e.by,field:`by`};let n=e.rect.u1-e.rect.u0,r=e.rect.v1-e.rect.v0;return{title:`${e.poly?xr(e.poly)?`curved`:`${e.poly.length}-sided`:e.round?`⌀${Lm(n,t)}`:`${t(n)} × ${t(r)}`} ${e.through?`hole through`:e.by>0?e.round?`post`:`out`:e.round?`hole`:`pocket`}${e.through?``:` ${e.by>0?`↑`:`↓`}${t(Math.abs(e.by))}`} · ${Zr(e.axis,e.side)}`,value:e.by,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}}}var Pm=(e,t)=>t.place??dr(e,t.axis,t.rect,!!(t.round||t.poly));function Fm(e,t){let n=e[t],r=e[0];if(!n||r?.kind!==`block`)return[];let i=e=>e?{expr:e}:{};if(n.kind===`sweep`||n.kind===`block`&&n.sweep){let e=(n.kind,n.sweep),t=fr(e.profile),r=n.exprs;return ai(e.profile)?[{key:`profileWide`,label:`across`,mm:t.wide,...i(r?.width)}]:[{key:`profileWide`,label:`profile wide`,mm:t.wide,...i(r?.width)},{key:`profileHigh`,label:`profile high`,mm:t.high,...i(r?.height)}]}if(n.kind===`block`){let e={key:`height`,label:`tall`,mm:n.height,...i(n.exprs?.height)};return n.poly?[e]:n.round?[{key:`width`,label:`across`,mm:n.width,...i(n.exprs?.width)},e]:[{key:`width`,label:`wide`,mm:n.width,...i(n.exprs?.width)},{key:`depth`,label:`deep`,mm:n.depth,...i(n.exprs?.depth)},e]}if(n.kind===`edge`)return[{key:`by`,label:n.shape===`round`?`radius`:`chamfer`,mm:n.r,...i(n.exprs?.by)}];if(n.kind===`solid`||n.kind===`angle`||n.joint)return[];let a=Pm(r,n),o=[],s=n.rect.u1-n.rect.u0,c=n.rect.v1-n.rect.v0;n.round?o.push({key:`u.size`,label:`across`,mm:s,...i(a.u.size?.expr)}):n.poly||o.push({key:`u.size`,label:`wide`,mm:s,...i(a.u.size?.expr)},{key:`v.size`,label:`high`,mm:c,...i(a.v.size?.expr)});let[l,u]=ir(n.axis);for(let e of[`u`,`v`]){let t=a[e],s=e===`u`?`left`:`bottom`,c=e===`u`?`right`:`top`,[d,f]=e===`u`?[n.rect.u0,n.rect.u1]:[n.rect.v0,n.rect.v1],p=ti(r,e===`u`?l:u);t.low&&o.push({key:`${e}.low`,label:`from ${s}`,mm:d,...i(t.low.expr)}),t.high&&o.push({key:`${e}.high`,label:`from ${c}`,mm:p-f,...i(t.high.expr)}),t.center&&o.push({key:`${e}.low`,label:`centered, from ${s}`,mm:d})}return n.through||o.push({key:`by`,label:n.by>0?`out`:`in`,mm:Math.abs(n.by),...i(n.exprs?.by)}),o}function Im(e,t,n,r,i,a,o){let s=t[n],c=t[0];if(!s||c?.kind!==`block`)return{ok:!1,error:`Which step?`};let l=Wn(i,a,o);if(!l.ok)return l;let u=Jn(i)?i.trim():void 0,d=t=>({ok:!0,call:{name:`design.setStep`,inputs:{...e,step:n,...t}}});if(r===`profileWide`||r===`profileHigh`)return l.mm>0?d({[r]:l.mm,...u?{exprs:{[r===`profileWide`?`width`:`height`]:u,unit:o}}:{}}):{ok:!1,error:`A size has to be more than nothing.`};if(s.kind===`sweep`)return{ok:!1,error:`Which number?`};if(s.kind===`block`){let e=s.round&&r===`width`;return d({[r]:l.mm,...e?{depth:l.mm}:{},...u?{exprs:{[r]:u,...e?{depth:u}:{},unit:o}}:{}})}if(r===`by`){let e=s.kind===`push`&&!/^\s*-/.test(i)&&l.mm>0&&s.by<0;return d({by:e?-l.mm:l.mm,...u?{exprs:{by:e?`-(${u})`:u,unit:o}}:{}})}if(s.kind!==`push`)return{ok:!1,error:`Which number?`};let[f,p]=r.split(`.`);if(p===`size`?!(l.mm>0):l.mm<0)return{ok:!1,error:p===`size`?`A size has to be more than nothing.`:`A distance from an edge can't be less than nothing.`};let m=Pm(c,s),[h,g]=ir(s.axis),_={mm:l.mm,...u?{expr:u}:{}},v=e=>{let[t,n]=e===`u`?[s.rect.u0,s.rect.u1]:[s.rect.v0,s.rect.v1];return Kn(m[e],p,_,t,n,ti(c,e===`u`?h:g))};return d({place:{...s.round&&p===`size`?{u:v(`u`),v:v(`v`)}:{[f]:v(f)},unit:o}})}function Lm(e,t){let n=Math.abs(e-Math.round(e))<1e-6,r=e/25.4*64,i=Math.abs(r-Math.round(r))<1e-6;return n&&!i?`${Math.round(e)} mm`:t(e)}function Rm(e,t=4){let n=[];for(let r=0;r<e.length;){let i=r;for(;e[r]!==null&&i+1<e.length&&e[i+1]===e[r];)i++;i-r+1>=t&&n.push({from:r,to:i}),r=i+1}return n}function zm(e){let t=e.design,n=t=>si(t,e.display),[r,i]=(0,Y.useState)(e.openStep??null),[a,o]=(0,Y.useState)(null),[s,c]=(0,Y.useState)(``),[l,u]=(0,Y.useState)(null),d={roomId:e.roomId,designId:t.id},f=()=>(o(null),u(null)),[p,m]=(0,Y.useState)(new Set),h=Rm(t.steps.map((e,r)=>Fm(t.steps,r).some(e=>e.expr)?null:Nm(e,n).title)),g=()=>{if(!a)return;let n=Im(d,t.steps,a.i,a.key,s,e.sizes,e.inputUnit);if(!n.ok)return u(n.error);e.run(n.call),f()};return(0,Z.jsxs)(`div`,{className:`sketch-timeline`,role:`list`,"aria-label":`${t.name}'s steps`,children:[(0,Z.jsxs)(`span`,{className:`timeline-name`,children:[t.name,t.build&&(0,Z.jsxs)(`em`,{className:`timeline-typed`,children:[` · panels`,t.build.open.length?`, open ${t.build.open.join(` & `)}`:``]})]}),t.steps.map((l,_)=>{let v=Nm(l,n),y=Fm(t.steps,_),b=y.filter(e=>e.expr).map(e=>`${e.label} = ${e.expr}`),x=_===t.steps.filter(e=>!(e.kind===`push`&&e.joint)).length-1&&_>0,S=h.find(e=>_>=e.from&&_<=e.to);if(S&&!p.has(S.from)){if(_!==S.from)return null;let e=S.to-S.from+1;return(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip folded`,title:`Steps ${S.from+1} to ${S.to+1}: ${e} the same. Click to see each one.`,children:[(0,Z.jsxs)(`span`,{className:`timeline-n`,children:[S.from+1,`–`,S.to+1]}),(0,Z.jsxs)(`button`,{className:`timeline-label`,"aria-expanded":!1,onClick:()=>(f(),m(new Set([...p,S.from]))),children:[e,` × `,v.title]})]},_)}return(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip${r===_?` editing`:``}`,title:v.title,children:[S&&_===S.from&&(0,Z.jsx)(`button`,{className:`timeline-fold`,title:`Show these as one again`,"aria-label":`Fold steps ${S.from+1} to ${S.to+1} into one`,onClick:()=>(f(),i(null),m(new Set([...p].filter(e=>e!==S.from)))),children:(0,Z.jsx)(B,{name:`left`,size:14})}),(0,Z.jsx)(`span`,{className:`timeline-n`,children:_+1}),(0,Z.jsxs)(`button`,{className:`timeline-label`,"aria-expanded":r===_,onClick:()=>(f(),i(r===_?null:_)),children:[v.title,b.length?(0,Z.jsxs)(`em`,{className:`timeline-typed`,children:[` · `,b.join(`, `)]}):null]}),r===_&&y.map(e=>a?.i===_&&a.key===e.key?(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`Step ${_+1}: ${e.label}`,value:s,onChange:e=>(c(e.target.value),u(null)),onKeyDown:e=>{e.key===`Enter`&&g(),e.key===`Escape`&&f()},onBlur:f},e.key):(0,Z.jsxs)(`button`,{className:`timeline-num`,title:e.expr?`${e.label}: ${e.expr}`:e.label,onClick:()=>{o({i:_,key:e.key}),u(null),c(e.expr??n(e.mm).replace(/^≈ /,``))},children:[(0,Z.jsx)(`span`,{className:`muted`,children:e.label}),` `,n(e.mm)]},e.key)),x&&a?.i!==_&&(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Take this step off`,"aria-label":`Take this step off`,onClick:()=>e.run({name:`design.dropStep`,inputs:d}),children:(0,Z.jsx)(B,{name:`close`,size:14})})]},_)}),(0,Z.jsx)(Mm,{roomId:e.roomId,design:t,designs:e.designs??[],inputUnit:e.inputUnit,run:e.run}),(t.joints??[]).filter(e=>e.off).map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:ve(`${e.words}. Move the pieces back together, or right-click and take the joint apart.`),children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[(0,Z.jsx)(B,{name:`warn`,size:14}),` `,e.off,`: its joint is off`]})},e.id)),e.warnings?.map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`Right-click the piece for the fixes: miter the ends, shorten them, or move a rail.`,children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[(0,Z.jsx)(B,{name:`warn`,size:14}),` `,e]})},e)),t.unjoined?.map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`This piece was copied without ${e}, so it is plain here. Join it again if you want the joint.`,children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[`Copied without its joint with `,e]})},e)),l&&(0,Z.jsx)(`span`,{className:`timeline-problem`,children:l})]})}var Bm={x:[1,2],y:[0,2],z:[0,1]},Vm=(e,t)=>`${Math.round(e*100)},${Math.round(t*100)}`;function Hm(e,t,n){let[r,i]=Bm[n],a=t=>[e.positions[t*3+r],e.positions[t*3+i]],o=new Map;for(let n=0;n<e.faceOf.length;n++){if(e.faceOf[n]!==t)continue;let r=[0,1,2].map(t=>a(e.triangles[n*3+t]));for(let e=0;e<3;e++){let t=r[e],n=r[(e+1)%3],i=[Vm(...t),Vm(...n)].sort().join(`|`),a=o.get(i);a?a.n++:o.set(i,{a:t,b:n,n:1})}}let s=[...o.values()].filter(e=>e.n===1),c=[],l=new Set(s);for(;l.size;){let e=l.values().next().value;l.delete(e);let t=[e.a,e.b];for(let e=0;e<1e5;e++){let e=t[t.length-1],n=[...l].find(t=>Vm(...t.a)===Vm(...e)||Vm(...t.b)===Vm(...e));if(!n)break;l.delete(n),t.push(Vm(...n.a)===Vm(...e)?n.b:n.a)}c.push(t)}if(c.length<=1)return[];let u=e=>({u0:Math.min(...e.map(e=>e[0])),v0:Math.min(...e.map(e=>e[1])),u1:Math.max(...e.map(e=>e[0])),v1:Math.max(...e.map(e=>e[1]))}),d=e=>(e.u1-e.u0)*(e.v1-e.v0),f=c.map(u),p=f.reduce((e,t)=>d(t)>d(e)?t:e),m=[];for(let e=0;e<c.length;e++){if(f[e]===p)continue;let t=f[e];if(!c[e].every(([e,n])=>Math.abs(e-t.u0)<.01||Math.abs(e-t.u1)<.01||Math.abs(n-t.v0)<.01||Math.abs(n-t.v1)<.01))return`shaped`;m.push(t)}return m}function Um(e,t){if(!t.length)return[e];let n=[...new Set([e.u0,e.u1,...t.flatMap(e=>[e.u0,e.u1])])].filter(t=>t>=e.u0&&t<=e.u1).sort((e,t)=>e-t),r=[...new Set([e.v0,e.v1,...t.flatMap(e=>[e.v0,e.v1])])].filter(t=>t>=e.v0&&t<=e.v1).sort((e,t)=>e-t),i=[];for(let e=0;e+1<r.length;e++){let a=null;for(let o=0;o+1<n.length;o++){let s={u0:n[o],v0:r[e],u1:n[o+1],v1:r[e+1]},c=(s.u0+s.u1)/2,l=(s.v0+s.v1)/2;t.some(e=>c>e.u0&&c<e.u1&&l>e.v0&&l<e.v1)?(a&&i.push(a),a=null):a=a===null?s:{u0:a.u0,v0:a.v0,u1:s.u1,v1:a.v1}}a&&i.push(a)}return i}function Wm(e,t){let n=Math.abs(t.x),r=Math.abs(t.y),i=Math.abs(t.z);return n>=r&&n>=i?{axis:`x`,side:t.x>0?1:-1,at:t.x>0?e.x1:e.x0,rect:{u0:e.y0,v0:e.z0,u1:e.y1,v1:e.z1}}:r>=i?{axis:`z`,side:t.y>0?1:-1,at:t.y>0?e.z1:e.z0,rect:{u0:e.x0,v0:e.y0,u1:e.x1,v1:e.y1}}:{axis:`y`,side:t.z>0?1:-1,at:t.z>0?e.y1:e.y0,rect:{u0:e.x0,v0:e.z0,u1:e.x1,v1:e.z1}}}var Gm=new WeakMap;function Km(e,t,n){let r=Gm.get(e);r||Gm.set(e,r=new Map);let i=r.get(t);return i===void 0&&r.set(t,i=Hm(e,t,n)),i}function qm(e){let t=e.object.userData.solid;if(t){let n=e.faceIndex===void 0||e.faceIndex===null?void 0:t.faceOf[e.faceIndex],r=n===void 0?void 0:t.faces[n],i=r?Ir(r):null;if(!i||n===void 0)return null;let a=Km(t,n,i.axis);return{...i,index:n,...a===`shaped`||a.length?{holes:a}:{}}}return e.face&&e.object.userData.block?Wm(e.object.userData.block,e.face.normal):null}function Jm(e,t){let n=e.kind===`floor`?`z`:e.face.axis,r=n===`z`?t===`u`?`x`:`y`:n===`x`?t===`u`?`y`:`z`:t===`u`?`x`:`z`;return r===`x`?{color:`#d93025`,name:`red`}:r===`y`?{color:`#2e9e3e`,name:`green`}:{color:`#1d4fd8`,name:`blue`}}function Ym(e){let t=e.object.userData.solid;return t&&e.faceIndex!==void 0&&e.faceIndex!==null?t.faceOf[e.faceIndex]:void 0}var Xm=e=>`${e.u.toFixed(3)},${e.v.toFixed(3)}`;function Zm(e,t,n){let r=e=>Math.round(e*1e3)/1e3,i=t=>yr(n,{x:r(e.positions[t*3]),y:r(e.positions[t*3+1]),z:r(e.positions[t*3+2])}),a=new Map,o=e.triangles.length/3;for(let n=0;n<o;n++)if(e.faceOf[n]===t)for(let t=0;t<3;t++){let r=e.triangles[n*3+t],i=e.triangles[n*3+(t+1)%3],o=r<i?`${r}-${i}`:`${i}-${r}`,s=a.get(o);s?s[2]++:a.set(o,[r,i,1])}let s=new Map,c=new Map;for(let[e,t,n]of a.values()){if(n!==1)continue;let r=i(e),a=i(t);c.set(Xm(r),r),c.set(Xm(a),a),(s.get(Xm(r))??s.set(Xm(r),[]).get(Xm(r))).push(a),(s.get(Xm(a))??s.set(Xm(a),[]).get(Xm(a))).push(r)}let l=new Set,u=[];for(let e of c.keys()){if(l.has(e))continue;let t=[],n=e,r;for(;n&&!l.has(n);){l.add(n),t.push(c.get(n));let e=(s.get(n)??[]).find(e=>Xm(e)!==r&&!l.has(Xm(e)))??void 0;r=n,n=e?Xm(e):void 0}t.length>=3&&u.push(t)}let d=[],f=[];for(let e of u){for(let t=0;t<e.length;t++)f.push({a:e[t],b:e[(t+1)%e.length]});let t=e.filter((t,n)=>{let r=e[(n-1+e.length)%e.length],i=e[(n+1)%e.length],a=(t.u-r.u)*(i.v-t.v)-(t.v-r.v)*(i.u-t.u),o=Math.hypot(t.u-r.u,t.v-r.v)*Math.hypot(i.u-t.u,i.v-t.v);return o>0&&Math.abs(a)/o>.001}),n={u:e.reduce((e,t)=>e+t.u,0)/e.length,v:e.reduce((e,t)=>e+t.v,0)/e.length},r=e.map(e=>Math.hypot(e.u-n.u,e.v-n.v)),i=r.reduce((e,t)=>e+t,0)/r.length;if(t.length>=12&&r.every(e=>Math.abs(e-i)<Math.max(.05,i*.01)))d.push({...n,kind:`center`});else for(let e=0;e<t.length;e++){let n=t[e],r=t[(e+1)%t.length];d.push({...n,kind:`corner`}),d.push({u:(n.u+r.u)/2,v:(n.v+r.v)/2,kind:`midpoint`})}}return{points:d,segments:f}}function Qm(e,t){return[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].every(([t,n])=>e.points.some(e=>e.kind===`corner`&&Math.abs(e.u-t)<.05&&Math.abs(e.v-n)<.05))}var $m={corner:`endpoint`,midpoint:`midpoint`,center:`center`,origin:`origin`};function eh(e,t,n,r,i,a=!1){let o=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(t){let s=null;for(let n of t.points)o(n,e)<=i&&(!s||o(n,e)<o(s,e)-1e-9)&&(s=n);if(s&&a&&s.kind!==`corner`){let n=null;for(let r of t.points)r.kind===`corner`&&o(r,e)<=i&&o(r,s)<=i&&(!n||o(r,e)<o(n,e)-1e-9)&&(n=r);n&&(s=n)}if(s)return{p:{u:s.u,v:s.v},kind:s.kind,words:$m[s.kind],guides:[]};let c=null,l=i;for(let n of t.segments){let t=n.b.u-n.a.u,r=n.b.v-n.a.v,i=t*t+r*r;if(i===0)continue;let a=Math.max(0,Math.min(1,((e.u-n.a.u)*t+(e.v-n.a.v)*r)/i)),s={u:n.a.u+a*t,v:n.a.v+a*r};o(s,e)<=l&&(l=o(s,e),c={p:s,s:n})}if(c){let{a:t,b:i}=c.s,a=n?th(e,n,r):e,o=(e,t,n)=>Math.min(Math.max(t,n),Math.max(Math.min(t,n),e));return{p:Math.abs(t.v-i.v)<1e-6?{u:o(a.u,t.u,i.u),v:t.v}:Math.abs(t.u-i.u)<1e-6?{u:t.u,v:o(a.v,t.v,i.v)}:c.p,kind:`edge`,words:`on edge`,guides:[]}}let u=null,d=null;for(let n of t.points)Math.abs(n.u-e.u)<=i&&(!u||Math.abs(n.u-e.u)<Math.abs(u.u-e.u))&&(u=n),Math.abs(n.v-e.v)<=i&&(!d||Math.abs(n.v-e.v)<Math.abs(d.v-e.v))&&(d=n);if(u||d){let t=n?th(e,n,r):e,i={u:u?u.u:t.u,v:d?d.v:t.v},a=[u,d].filter(e=>!!e).map(e=>({from:{u:e.u,v:e.v},to:i})),o=e=>$m[e.kind];return u&&d&&u.kind===`midpoint`&&d.kind===`midpoint`&&(u.u!==d.u||u.v!==d.v)?{p:i,kind:`middle`,words:`dead center`,guides:a}:{p:i,kind:`lined-up`,words:u&&d?`lined up with two ${u.kind===d.kind?o(u)+`s`:`points`}`:`lined up with ${o(u??d)}`,guides:a}}}if(n){let t=(n.u0+n.u1)/2,a=(n.v0+n.v1)/2,o=th(e,n,r),s=Math.abs(e.u-t)<=i,c=Math.abs(e.v-a)<=i;return s||c?{p:{u:s?t:o.u,v:c?a:o.v},kind:`middle`,words:s&&c?`dead center`:`centered`,guides:[]}:{p:o,kind:`step`,words:``,guides:[]}}return{p:{u:Math.round(e.u/r)*r,v:Math.round(e.v/r)*r},kind:`step`,words:``,guides:[]}}function th(e,t,n){let r=(e,t,r)=>Math.min(r,Math.max(t,t+Math.round((Math.min(r,Math.max(t,e))-t)/n)*n));return{u:r(e.u,t.u0,t.u1),v:r(e.v,t.v0,t.v1)}}function nh(e,t,n,r,i,a,o){let s=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(n&&!o){let r=null;for(let i of n.points)s(i,e)<=a&&s(i,t)>1e-6&&(!r||s(i,e)<s(r,e))&&(r=i);if(r)return{p:{u:r.u,v:r.v},kind:r.kind,words:$m[r.kind],guides:[]}}let c=e.u-t.u,l=e.v-t.v,u=Math.atan2(Math.abs(l),Math.abs(c))*180/Math.PI,d=o??(Math.hypot(c,l)>a&&u<=4?`u`:Math.hypot(c,l)>a&&u>=86?`v`:void 0);if(d){let r=d===`u`?e.u:e.v,o=d===`u`?t.u:t.v,s=o+Math.round((r-o)/i)*i,c=[],l=``,u=null;for(let e of n?.points??[]){let t=d===`u`?e.u:e.v;Math.abs(t-r)<=a&&(!u||Math.abs(t-r)<Math.abs((d===`u`?u.u:u.v)-r))&&(u=e)}u&&(s=d===`u`?u.u:u.v);let f=d===`u`?{u:s,v:t.v}:{u:t.u,v:s};return u&&(c=[{from:{u:u.u,v:u.v},to:f}],l=`lined up with ${$m[u.kind]}`),{p:f,kind:`axis`,words:l,guides:c,axis:d}}return eh(e,n,r,i,a)}function rh(e,t,n){let r=t.u-e.u,i=t.v-e.v,a=Math.hypot(r,i);return a<1e-9?{u:e.u+n,v:e.v}:{u:e.u+r/a*n,v:e.v+i/a*n}}function ih(e,t){return e.flatMap(e=>{let n=Nr(br(e.steps));if(!n||Math.abs((e.at.z??0)+n.z1-n.z0-t)>.5)return[];let r=mi(e);return[r.x0,r.x1].flatMap(e=>[r.y0,r.y1].map(n=>({x:e,y:n,z:t})))})}function ah(e,t,n,r,i){let a=(e,t)=>t+Math.round((e-t)/r)*r,o={u:a(e.u,t.u),v:a(e.v,t.v)},s=[...n,t].map(e=>({u:e.u,v:e.v,kind:`corner`})),c=s.find(t=>Math.hypot(t.u-e.u,t.v-e.v)<=i);return c&&(c.u!==t.u||c.v!==t.v)?eh(e,{points:s,segments:[]},null,r,i):eh(o,{points:s,segments:[]},null,r,i)}function oh(e,t,n){let r=null,i=n;for(let n of e){let e=Math.hypot(n.x-t.x,n.y-t.y);e<=i&&(r=n,i=e)}return r}function sh(e){let t={points:[{u:0,v:0,kind:`origin`}],segments:[]};for(let n of e){if(Math.abs(n.at.z??0)>.5)continue;let e=mi(n),r=[{u:e.x0,v:e.y0},{u:e.x1,v:e.y0},{u:e.x1,v:e.y1},{u:e.x0,v:e.y1}];r.forEach((e,n)=>{let i=r[(n+1)%4];t.points.push({...e,kind:`corner`},{u:(e.u+i.u)/2,v:(e.v+i.v)/2,kind:`midpoint`}),t.segments.push({a:e,b:i})})}return t}function ch(e,t,n,r){if(Math.hypot(e.u,e.v)<=r*1.5)return{p:{u:0,v:0},kind:`origin`,words:`origin`,guides:[]};let i=eh(e,t,null,n,r);if(i.kind!==`lined-up`||!i.guides.find(e=>e.from.u===0&&e.from.v===0))return i;let a=i.p.v===0,o=i.p.u===0;return{...i,words:a&&o?`origin`:a?`on red axis`:o?`on green axis`:i.words}}function lh(e){let{renderer:t,camera:n,content:r,jobNow:i,roomNow:a,sketchNow:o,unitNow:s,setHint:c,formatNow:l}=e,u=e=>{let i=t.domElement.getBoundingClientRect(),a=new Ut;return a.setFromCamera(new ut((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),_n(a,r).find(e=>e.object.userData.cabinetId)?.object.userData.cabinetId},d=e=>{let r=t.domElement.getBoundingClientRect(),i=new Ut;return i.setFromCamera(new ut((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),n),i},f=e=>{let t=null;return r.traverse(n=>{!t&&n instanceof K&&n.userData.designId===e&&n.parent&&(t=n)}),t},p=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(t.kind===`floor`&&t.stand)return Ef(n,r,t.stand);if(t.kind===`floor`){if(Math.abs(r.y)<1e-9)return null;let t=-n.y/r.y;if(t<=0)return null;let i=e.ray.at(t,new G);return{u:i.x,v:i.z}}let i=f(t.designId);if(!i?.parent)return null;let a=i.parent,o=i.userData.lift??0;a.updateMatrixWorld();let s=a.worldToLocal(n.clone()),c=a.worldToLocal(n.clone().add(r)).sub(s),l=t.face,u=l.axis===`x`?`x`:l.axis===`y`?`z`:`y`,d=l.axis===`z`?l.at+o:l.at;if(Math.abs(c[u])<1e-9)return null;let p=s.clone().addScaledVector(c,(d-s[u])/c[u]);return yr(l.axis,{x:p.x,y:p.z,z:p.y-o})},m=(e,t)=>{if(e.kind===`floor`&&e.stand){let n=Df(e.stand,t);return new G(n.x,n.y,n.z)}if(e.kind===`floor`)return new G(t.u,0,t.v);let n=f(e.designId);if(!n?.parent)return null;let r=n.userData.lift??0,i=gr(e.face.axis,e.face.at,t);return n.parent.updateMatrixWorld(),n.parent.localToWorld(new G(i.x,i.z+r,i.y))},h=e=>{let r=t.domElement.getBoundingClientRect(),i=e.clone().project(n);return{x:(i.x+1)/2*r.width,y:(1-i.y)/2*r.height}},g=new WeakMap,_=e=>{if(e.kind===`floor`)return e.stand?null:sh(i.current.rooms?.find(e=>e.id===a.current)?.designs??[]);if(e.index===void 0)return null;let t=f(e.designId)?.userData.solid;if(!t)return null;let n=g.get(t);n||g.set(t,n=new Map);let r=n.get(e.index);return r||n.set(e.index,r=Zm(t,e.index,e.face.axis)),r},v=e=>{let t=_(e),n=i.current.rooms?.find(e=>e.id===a.current)?.flats;if(!n?.length)return t;let r=e.kind===`floor`?e.stand?{kind:`floor`,stand:e.stand}:{kind:`floor`}:{kind:`face`,designId:e.designId,face:{axis:e.face.axis,side:e.face.side,at:e.face.at,rect:e.face.rect}},o=Pi(n,r);return o.points.length?{points:[...t?.points??[],...o.points],segments:[...t?.segments??[],...o.segments]}:t},y=(e,r,i=[])=>{let a=m(r,e),o=t.domElement.getBoundingClientRect(),s=2*(a?n.position.distanceTo(a):3e3)*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,o.height),c=v(r),l=i.map(e=>({...e,kind:`corner`})),u=C(r),d=c||l.length||u.segments.length?{points:[...c?.points??[],...l,...u.points],segments:[...c?.segments??[],...u.segments]}:null,f=Mf()*s,p=r.kind===`floor`&&!r.stand&&d?ch(e,d,Fd,f):eh(e,d,r.kind===`face`?r.face.rect:null,Fd,f,Of.on);return(p.kind===`edge`||p.kind===`corner`)&&vi(p.p,u.segments)?{...p,words:`on guide`}:p},x=(e,r,o)=>{let s=m(r,e),c=t.domElement.getBoundingClientRect(),l=s?n.position.distanceTo(s):3e3,u=Mf()*(2*l*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,c.height)),d=i.current.rooms?.find(e=>e.id===a.current)?.designs??[];return ah(e,o,s?ih(d,s.y).map(e=>S(r,e)):[],Fd,u)},S=(e,t)=>{if(e.kind===`floor`)return{u:t.x,v:t.y,off:t.z};let n=f(e.designId);if(!n?.parent)return{u:0,v:0,off:1/0};n.parent.updateMatrixWorld();let r=n.parent.worldToLocal(new G(t.x,t.z,t.y)),i={x:r.x,y:r.z,z:r.y-(n.userData.lift??0)};return{...yr(e.face.axis,i),off:i[e.face.axis]-e.face.at}},C=e=>{let t=o.current?i.current.rooms?.find(e=>e.id===a.current)?.guides??[]:[];return Oi(t,t=>S(e,t),e.kind===`face`?e.face.rect:null)},w=e=>({x:e.x,y:e.z,z:e.y}),T=(e,n)=>{let r=n.object.geometry?.getAttribute(`position`);if(!r||!n.face)return null;let i=t.domElement.getBoundingClientRect(),a={x:e.clientX-i.left,y:e.clientY-i.top};return oh([n.face.a,n.face.b,n.face.c].map(e=>{let t=new G().fromBufferAttribute(r,e).applyMatrix4(n.object.matrixWorld),i=h(t);return{x:i.x,y:i.y,world:t,screen:i}}),a,Mf()*1.5)},E=e=>{let t=d(e),n=O(t);if(n===`curved`||n===`blocked`){let n=_n(t,r).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face),i=typeof n?.object.userData.designId==`string`&&!!re(n.object.userData.designId)?.steps.some(e=>e.kind===`angle`),a=n?.face&&i?T(e,n):null;c(a?{marker:{...a.screen,kind:`corner`},guides:[]}:null);let o=a?a.world:n?.point;return n&&o?{at:w(o),...a?{snap:`corner`}:{},...n.object.userData.designId?{designId:n.object.userData.designId}:{}}:null}let i=p(t,n);if(!i)return null;let a=y(i,n);D(n,a,{words:void 0});let o=m(n,a.p);if(!o)return null;let s=e=>w(m(n,e));return{at:w(o),on:a.p,snap:a.kind,...n.kind===`face`?{designId:n.designId}:{},plane:{face:n.kind===`face`?n.face.rect:null,toRoom:s,under:e=>p(d(e),n)}}},D=(e,t,n)=>{let r=m(e,t.p),i=r&&t.kind!==`step`?{...h(r),kind:t.kind}:null,a=t.guides.flatMap(t=>{let n=m(e,t.from),r=m(e,t.to);if(!n||!r)return[];let i=h(n),a=h(r);return[{x1:i.x,y1:i.y,x2:a.x,y2:a.y}]});c({marker:i,guides:a,...n})},O=e=>{let t=_n(e,r).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);if(!t||t.object.userData.floor)return{kind:`floor`};if(!t.object.userData.designId)return`blocked`;let n=qm(t);return n?{kind:`face`,designId:t.object.userData.designId,face:n,index:Ym(t)}:`curved`},k=()=>i.current.sizes??[],A=()=>b(i.current),j=e=>{let t=Wn(e,k(),s.current);return t.ok?{ok:!0,mm:t.mm,expr:Jn(e)?e.trim():void 0}:t},M=e=>{let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim()).filter(Boolean)},N=e=>M(e).length===2||!Jn(e)&&/[x×]/i.test(e),P=e=>{let t=M(e);if(t.length===2){let e=j(t[0]);if(!e.ok)return e;let n=j(t[1]);return n.ok?!(e.mm>0)||!(n.mm>0)?{ok:!1,error:`A size has to be more than nothing.`}:{ok:!0,width:e.mm,height:n.mm,exprs:{...e.expr?{width:e.expr}:{},...n.expr?{height:n.expr}:{}}}:n}let n=cr(e,{inputUnit:s.current});return n.ok?{...n,exprs:{}}:n},F=e=>{let t=M(e);return t.length>1||Jn(e)||e.includes(`,`)?t:e.split(/[x×]/i).map(e=>e.trim()).filter(Boolean)},ee=e=>F(e).length===3,te=e=>{let t=F(e);if(t.length!==3)return{ok:!1,error:`Three sizes: 24,24,30`};let n=t.map(e=>j(e));for(let e of n)if(!e.ok)return e;let r=n.map(e=>e.ok?e.mm:0);return r[0]>0&&r[1]>0&&r[2]!==0?{ok:!0,sizes:r,exprs:n.map(e=>e.ok?e.expr:void 0)}:{ok:!1,error:`A size has to be more than nothing.`}},ne=e=>F(e).map(e=>{let t=j(e);return t.ok?t.mm:null}),re=e=>i.current.rooms?.find(e=>e.id===a.current)?.designs?.find(t=>t.id===e);return{designNow:re,fmt:e=>tt(l?.current??$e(i.current))(e),unit:()=>s.current,cabinetAt:u,rayAt:d,meshOf:f,pointOn:p,toWorld:m,toScreen:h,featuresOf:_,snapFeaturesOf:v,inferAt:y,inferSpan:x,inTarget:S,guidesOn:C,inRoom:w,snapSpot:E,showHint:D,targetAt:O,sizesNow:k,angleStepsNow:A,readLen:j,splitTop:M,isPair:N,readPair:P,isTriple:ee,readTriple:te,partsSoFar:ne}}var uh=e=>{let t=Math.hypot(e.x,e.y);return t<1e-9?0:Math.abs(e.x)/t};function dh(e,t){return uh(e)>=uh(t)-1e-6}function fh(e,t,n){return n?{u:e,v:t}:{u:t,v:e}}function ph(e,t,n){return n?[e,t]:[t,e]}function mh(e,t){return[`width (left to right)`,e?`height`:`depth`,t]}function hh(e,t,n){let r=e=>e!=null&&e>0?e:void 0;return t&&e.length===1&&!n?{third:r(e[0])}:{first:r(e[0]),second:r(e[1]),third:r(e[2])}}function gh(e,t){if(e.kind===`floor`)return e.stand?mh(!0,`thickness`):mh(!1,`height`);let n=e.face.axis===`z`;return mh(!n,t&&n?`height`:`how far out`)}function _h(e,t,n,r){let i=e=>e===`how far out`?`out`:(e??``).charAt(0).toUpperCase();return[...e.map((e,t)=>e>0?r(e):i(n[t])),t===0?i(n[2]):r(Math.abs(t))].filter(Boolean).join(` × `)}function vh(e,t){let n=(e.match(/[,x×]/gi)??[]).length;return t&&n===0?2:Math.min(2,n)}function yh(e,t){let{rayAt:n,targetAt:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,readLen:c,fmt:l}=e,{renderer:u,camera:d,sketchNow:f,toolNow:p,runNow:m,roomNow:h,pickRef:g,setHint:_,setCarryInfo:v}=t,y=null,b=null,x=``,S={r:oi(1/4),shape:`round`},C=()=>f.current&&p.current===`edge`,w=e=>{let t=n(e),o=r(t);if(o===`curved`||o===`blocked`||o.kind!==`face`)return null;let c=i(t,o);if(!c)return null;let l=a(o,c),f=u.domElement.getBoundingClientRect(),p=l?d.position.distanceTo(l):3e3,m=Nf(14)*(2*p*Math.tan(d.fov/2*Math.PI/180)/Math.max(1,f.height)),h=o.face.rect,g=[{target:o,along:`u`,c:h.v0,from:h.u0,to:h.u1,inward:1,d:Math.abs(c.v-h.v0)},{target:o,along:`u`,c:h.v1,from:h.u0,to:h.u1,inward:-1,d:Math.abs(c.v-h.v1)},{target:o,along:`v`,c:h.u0,from:h.v0,to:h.v1,inward:1,d:Math.abs(c.u-h.u0)},{target:o,along:`v`,c:h.u1,from:h.v0,to:h.v1,inward:-1,d:Math.abs(c.u-h.u1)}].sort((e,t)=>e.d-t.d)[0];if(g.d<=m)return g;let _=s(o);return _&&Qm(_,h)?{...g,whole:!0}:null},T=(e,t,n,r)=>{if(!e)return _(null),v(null);let i=a(e.target,e.along===`u`?{u:e.from,v:e.c}:{u:e.c,v:e.from}),s=a(e.target,e.along===`u`?{u:e.to,v:e.c}:{u:e.c,v:e.to});if(e.whole){let t=e.target.face.rect,n=[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].flatMap(([t,n])=>{let r=a(e.target,{u:t,v:n});return r?[o(r)]:[]});_({marker:null,guides:[],path:{pts:n,rubber:null,closed:!0}})}else if(i&&s){let e=o(i),t=o(s);_({marker:null,guides:[],carry:{x1:e.x,y1:e.y,x2:t.x,y2:t.y,color:`#1d6fb8`}})}v({mouse:t,text:n,sub:r})};return{edging:C,edgeMove:e=>{if(b)return;let t=u.domElement.getBoundingClientRect();y=w(e),T(y,{x:e.clientX-t.left,y:e.clientY-t.top},y?.whole?`Click for all four edges`:`Click this edge`,`then type its size (last: ${l(S.r)}${S.shape===`chamfer`?` chamfer`:``})`)},edgeClick:e=>{let t=u.domElement.getBoundingClientRect(),n=w(e);b=n,x=``,n&&g.current({designId:n.target.designId,face:null}),T(n,{x:e.clientX-t.left,y:e.clientY-t.top},n?`Round-over: type the size`:``,`1/4 Enter · c1/4 for a chamfer · Enter alone: the last size`)},edgeKey:e=>{if(C()&&!b&&Of.on&&e.key===`c`&&!Wf(e))return e.preventDefault(),!0;if(!C()||!b)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=b,r={x:60,y:60};if(e.preventDefault(),e.stopPropagation(),e.key===`Escape`)return b=null,T(null,r,``,``),!0;if(e.key===`Backspace`)x=x.slice(0,-1);else if(e.key===`Enter`){let e=x.trim(),t=/^c(?![a-z_])/i.test(e),i=e?c(e.replace(/^c(?![a-z_])\s*/i,``)):{ok:!0,mm:S.r};if(!i.ok||!(i.mm>0))return T(n,r,`${x}▏`,i.ok?`How big?`:i.error),!0;let a=e?t?`chamfer`:`round`:S.shape;return S={r:i.mm,shape:a},m.current?.({name:`design.edge`,inputs:{roomId:h.current,designId:n.target.designId,axis:n.target.face.axis,side:n.target.face.side,at:n.target.face.at,...n.whole?{around:n.target.face.rect}:{along:n.along,c:n.c,from:n.from,to:n.to,inward:n.inward},r:i.mm,shape:a}}),b=null,x=``,_(null),v(null),!0}else if(e.key.length===1)x+=e.key;else return!1;return T(n,r,`${x}▏ Enter`,/^c(?![a-z_])/i.test(x)?`a chamfer`:`a round-over`),!0}}}var bh=20;function xh(e,t,n){let r=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI,i=Math.hypot(e,t)>bh,a=n??(i&&r<=12?`x`:i&&r>=78?`y`:void 0);return a===`x`?{dx:e,dy:0}:a===`y`?{dx:0,dy:t}:{dx:e,dy:t}}function Sh(e,t){if(e===0&&t===0)return``;if(t===0)return`on red axis`;if(e===0)return`on green axis`;let n=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI;return`off square ${Math.max(1,Math.round(Math.min(n,90-n)))}°`}var Ch=e=>Math.round(e*1e6)/1e6+0;function wh(e){let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim())}function Th(e,t,n,r){let i=wh(e);if(i.length>3)return{ok:!1,error:`Across, out, up: 18,0,30`};if(i.length>1){let e=[];for(let t of i){let n=r(t||`0`);if(!n.ok)return n;e.push(Ch(n.mm))}let[t=0,n=0,a=0]=e;return t===0&&n===0&&a===0?{ok:!1,error:`How far?`}:{ok:!0,dx:t,dy:n,dz:a}}let a=/^\s*-/.test(e),o=r(e.replace(/^\s*-/,``));if(!o.ok)return o;if(!(o.mm>0))return{ok:!1,error:`How far?`};let s=n===`y`?0:t.dx,c=n===`x`?0:t.dy;Math.hypot(s,c)<1e-9&&(s=n===`y`?0:1,c=+(n===`y`));let l=Math.hypot(s,c),u=(a?-1:1)*o.mm;return{ok:!0,dx:Ch(s/l*u),dy:Ch(c/l*u),dz:0}}function Eh(e,t){let n=wh(e);if(n.length>1){let e=Object.fromEntries([`x`,`y`,`z`].flatMap((e,t)=>Jn(n[t]??``)?[[e,n[t]]]:[]));return Object.keys(e).length?e:void 0}let r=e.replace(/^\s*-/,``).trim();if(!Jn(r)||t.dx!==0&&t.dy!==0)return;let i=t.dy===0?`x`:`y`,a=i===`x`?t.dx:t.dy;return{[i]:a<0?`-(${r})`:r}}var Dh=e=>Math.round(e*1e6)/1e6;function Oh(e,t){let n=/^\s*\/\s*(\d+)\s*$/.exec(e);if(n){let e=Number(n[1]);if(e<2||e>50)return null;let r=t.dz?Dh(t.dz/e):0;return{count:e-1,dx:Dh(t.dx/e),dy:Dh(t.dy/e),...r?{dz:r}:{}}}let r=/^\s*(?:[x*]\s*)?(\d+)\s*[x*]?\s*$/i.exec(e),i=r?Number(r[1]):0;return i<2||i>50?null:{count:i-1,dx:t.dx,dy:t.dy,...t.dz?{dz:t.dz}:{}}}function kh(e){let t=/^\s*\/\s*(\d*)\s*$/.exec(e);if(t){let e=Number(t[1]);return t[1]?e<2||e>50?`Between 2 and 50 spaces`:`${e} equal spaces between the first and the copy: ${e-1} more in between`:`/ and a number: that many equal spaces between the first and the copy`}let n=/^\s*(?:[x*]\s*)?(\d*)\s*[x*]?\s*$/i.exec(e),r=n?.[1]?Number(n[1]):0;return n?r?r<2||r>50?`Between 2 and 50 in the row`:`A row of ${r}, each as far from the last as the copy (${r-1} more)`:`x and a number: a row of that many, each as far apart as the copy`:`x4: a row of 4 · /4: 4 equal spaces between`}var Ah=9;function jh(e,t,n){let r=t=>{let n=Math.hypot(t.x-e.x,t.y-e.y);return n<1?null:{x:(t.x-e.x)/n*Ah,y:(t.y-e.y)/n*Ah}},i=r(t),a=r(n);return!i||!a?[]:[{x:e.x+i.x,y:e.y+i.y},{x:e.x+i.x+a.x,y:e.y+i.y+a.y},{x:e.x+a.x,y:e.y+a.y}]}function Mh(e,t){let n=t(e.a),r=t(e.b),i=e.square?t(e.square.ref):null,a=i?jh(r,i,n):[];return{marker:null,guides:i?[{x1:i.x,y1:i.y,x2:r.x,y2:r.y}]:[],...a.length?{square:a}:{},carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:e.color??`#1d6fb8`}}}var Nh=new Set([`corner`,`midpoint`,`center`]),Ph=(e,t)=>t?e?``:`key in a distance, or 0,0,30 to go up`:e?`Ctrl: move instead`:`Ctrl: copy · type a distance, or 0,0,30 to go up`;function Fh(e,t){let{rayAt:n,pointOn:r,toWorld:i,toScreen:a,inferAt:o,readLen:s,designNow:c,fmt:l,unit:u}=e,{renderer:d,scene:f,content:p,jobNow:m,roomNow:h,sketchNow:g,toolNow:_,runNow:v,selectedNow:y,insideNow:b,setPickMany:x,pickRef:S,dropCarry:C,designsNow:w,setHint:T,setCarryInfo:E}=t,D=null,O=null,k=``,A=()=>g.current&&(_.current===`move`||_.current===`rotate`||_.current===`copy`),j=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(Math.abs(r.y)<1e-9)return null;let i=(t-n.y)/r.y;return i>0?e.ray.at(i,new G):null},M=()=>{if(D){for(let e of D.ghosts)f.remove(e);for(let e of D.holders)e.visible=!0;D=null,T(null),E(null)}},N=e=>{let t=e.clone();return t.traverse(e=>{e.raycast=()=>{},e instanceof K&&(e.material=new gn({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}))}),f.add(t),t},P=e=>{let a=n(e),s=_n(a,p).filter(e=>e.object.visible&&e.object.userData.designId&&e.face),l=t.chosenUnder?.(),u=l&&s.find(e=>e.object.userData.designId===l)||s[0];if(!u)return!1;let f=u.object.userData.designId,m=c(f);if(!m)return!1;let h=y.current.includes(f)?y.current:le(w(),f,b.current);y.current.includes(f)||x.current([]);let g=p.children.filter(e=>h.includes(e.userData.designId)),v=qm(u),C=u.point.clone(),T=!1,E;if(v){let e={kind:`face`,designId:f,face:v,index:Ym(u)},t=r(a,e),n=t?o(t,e):null,s=n?i(e,n.p):null;s&&(C=s),T=!!n&&Nh.has(n.kind),E=T?n.kind:void 0}let O=Nr(br(m.steps)),k=m.at.angle*Math.PI/180,A=O?(O.x0+O.x1)/2:0,M=O?(O.y0+O.y1)/2:0,P=new G(m.at.x+A*Math.cos(k)-M*Math.sin(k),0,m.at.y+A*Math.sin(k)+M*Math.cos(k));if(h.length>1){let e=_i(w().filter(e=>h.includes(e.id)));P.set(e.x,0,e.y)}let ee=j(a,0)??P.clone(),te=d.domElement.getBoundingClientRect();D={mode:_.current===`rotate`?`rotate`:`move`,designId:f,ids:h,holders:g,ghosts:g.map(N),start:C,byPoint:T,...E?{grabKind:E}:{},dx:0,dy:0,copy:_.current===`copy`,clicked:!1,typing:``,mouse:{x:e.clientX-te.left,y:e.clientY-te.top},center:P,a0:Math.atan2(ee.z-P.z,ee.x-P.x),turn:0};for(let e of g)e.visible=_.current===`copy`;return S.current({designId:f,face:null}),F(),!0},F=e=>{let t=D;if(!t)return;let n=c(t.designId);if(t.mode===`move`){t.ghosts.forEach((e,n)=>e.position.copy(t.holders[n].position).add(new G(t.dx,0,t.dy)));let n=a(t.start),r=a(t.start.clone().add(new G(t.dx,0,t.dy))),i=t.dy===0&&t.dx!==0?`#d93025`:t.dx===0&&t.dy!==0?`#2e9e3e`:`#33414a`,o=t.squareRef?a(t.squareRef):null,s=o?jh(r,o,n):[];T({marker:e?{...a(e.w),kind:e.kind}:null,guides:o?[{x1:o.x,y1:o.y,x2:r.x,y2:r.y}]:[],...s.length?{square:s}:{},carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:i}});let u=Math.hypot(t.dx,t.dy),d=Sh(t.dx,t.dy),f=[t.snapped,t.on?`will stay held to ${c(t.on.designId)?.name??`it`}`:``].filter(Boolean).join(` · `),p=t.lock?ue(t.lock):``;vp.set(t.snapped??null),E({mouse:t.mouse,text:`${t.copy?`Copy `:``}${l(u)}`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:[[p,t.forced].filter(Boolean).join(`, `)||f||d,Ph(t.copy,Of.on)].filter(Boolean).join(` · `))})}else if(n){t.ghosts.forEach((e,r)=>{let i=c(t.holders[r].userData.designId)??n,a=t.ids.length>1?wi(i,{x:t.center.x,y:t.center.z},t.turn):Sr(n,n.at.angle+t.turn);e.position.set(a.x,0,a.y),e.rotation.y=-(a.angle*Math.PI)/180});let e=a(t.center);T({marker:null,guides:[],protractor:{cx:e.x,cy:e.y,x2:t.mouse.x,y2:t.mouse.y}}),E({mouse:t.mouse,text:`${Math.round(t.turn)}°`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:`15° steps · type an angle`)})}},ee=t=>{let a=D;if(!a)return;let s=d.domElement.getBoundingClientRect();a.mouse={x:t.clientX-s.left,y:t.clientY-s.top};let l=n(t);if(a.on=void 0,a.snapped=void 0,a.forced=void 0,a.squareRef=void 0,a.mode===`rotate`){let e=j(l,0);if(!e)return;let t=(Math.atan2(e.z-a.center.z,e.x-a.center.x)-a.a0)*180/Math.PI;return t=(t%360+540)%360-180,a.turn=Math.round(t/15)*15,F()}let u=_n(l,p).find(e=>e.object.visible&&e.object.userData.designId&&!a.ids.includes(e.object.userData.designId)&&e.face),f=u?qm(u):null;if(u&&f){let e={kind:`face`,designId:u.object.userData.designId,face:f,index:Ym(u)},n=r(l,e),s=n?o(n,e):null;if(s&&(s.kind===`corner`||s.kind===`midpoint`||s.kind===`center`||s.kind===`edge`)){let n=i(e,s.p);if(n&&a.lock&&t.shiftKey)return a.dx=a.lock===`x`?Math.round((n.x-a.start.x)*1e6)/1e6:0,a.dy=a.lock===`y`?Math.round((n.z-a.start.z)*1e6)/1e6:0,a.forced=Ve(s.kind),a.squareRef=n.clone(),F({w:n,kind:s.kind});if(n)return a.dx=Math.round((n.x-a.start.x)*1e6)/1e6,a.dy=Math.round((n.z-a.start.z)*1e6)/1e6,a.byPoint&&a.ids.length===1&&Nh.has(s.kind)&&(a.on={designId:e.designId,at:{x:n.x,y:n.z,z:n.y}}),a.snapped=yp(a.grabKind??null,s.kind,c(e.designId)?.name??`the piece`),F({w:n,kind:s.kind})}}let m=j(l,a.start.y);if(!m)return;let h=m.x-a.start.x,g=m.z-a.start.z;if({dx:h,dy:g}=xh(h,g,a.lock),t.shiftKey&&!a.lock){let t=se({u:0,v:0},{u:m.x-a.start.x,v:m.z-a.start.z},e.angleStepsNow());return a.dx=t.p.u,a.dy=t.p.v,a.forced=oe(t.deg),F()}a.dx=Math.round(h/Fd)*Fd,a.dy=Math.round(g/Fd)*Fd,F()};C.current=()=>M();let te=()=>{let e=D;e&&(re=e.mouse);let t=v.current;if(!e||!t)return M();let n=e.named?{named:e.named}:{},r=c(e.designId);if(!r)return M();if(e.ids.length>1){let r={roomId:h.current,designIds:e.ids},i=e.dz??0;if(e.mode===`rotate`)e.turn!==0&&t({name:`design.rotateMany`,inputs:{...r,by:e.turn}});else if(e.dx!==0||e.dy!==0||i!==0){if(e.ids.some(e=>(c(e)?.at.z??0)+i<-1e-6)){e.error=`That's below the floor`,e.dz=0,F();return}let a={dx:e.dx,dy:e.dy,...i?{dz:i}:{},...n};if(e.copy){let o=yi(w(),e.ids.length);t({name:`design.copyMany`,inputs:{...r,count:1,...a}}),O={designId:o[0],ids:o,fromIds:[...e.ids],dx:e.dx,dy:e.dy,dz:i,...n}}else t({name:`design.moveMany`,inputs:{...r,...a}})}return M()}if(e.mode===`rotate`)e.turn!==0&&t({name:`design.move`,inputs:{roomId:h.current,designId:r.id,...Sr(r,r.at.angle+e.turn)}});else if(e.dx!==0||e.dy!==0||(e.dz??0)!==0){let i=e.dz??0,a=Math.round(((r.at.z??0)+i)*1e6)/1e6;if(a<-1e-6){e.error=`That's below the floor`,e.dz=0,F();return}let o=e.on?{hold:{designId:e.on.designId,at:e.on.at,from:{x:e.start.x+e.dx,y:e.start.z+e.dy,z:e.start.y+i}}}:{};if(e.copy){let a=m.current.rooms?.find(e=>e.id===h.current)?.designs??[],s=1;for(;a.some(e=>e.id===`d${s}`);)s++;t({name:`design.copy`,inputs:{roomId:h.current,designId:r.id,count:1,dx:e.dx,dy:e.dy,...i?{dz:i}:{},...n,...o}}),O={designId:`d${s}`,from:r.id,dx:e.dx,dy:e.dy,dz:i,...n},ne(r.id,e.dx,e.dy,i,!0)}else t({name:`design.move`,inputs:{roomId:h.current,designId:r.id,x:Math.round((r.at.x+e.dx)*1e6)/1e6,y:Math.round((r.at.y+e.dy)*1e6)/1e6,...i?{z:a}:{},...n,...o}});e.copy||ne(r.id,e.dx,e.dy,e.dz??0,!1)}M()},ne=(e,t,n,r,i)=>{let a=c(e);if(!a)return;let o={...a,at:{...a.at,x:a.at.x+t,y:a.at.y+n,z:(a.at.z??0)+r}},s=Ci(o);if(!s)return;let l=w().filter(t=>t.id!==e||i).map(e=>({name:e.name,box:Ci(e)})).filter(e=>!!e.box),u=i?`The copy of ${a.name}`:a.name,d=xi(u,bi({name:u,box:s},l)),f=d.warn??d.says;vp.set(f),f&&setTimeout(()=>vp.get()===f&&vp.set(null),d.warn?15e3:6e3),d.warn?E({mouse:re,text:`Close, but not lined up`,sub:d.warn}):d.says&&E({mouse:re,text:`Placed`,sub:d.says}),(d.warn||d.says)&&setTimeout(()=>E(null),d.warn?6e3:3500)},re={x:60,y:60};return{moving:A,startCarry:P,carryMove:ee,carryKey:e=>{let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=D;if(!n){if(!O||!A())return!1;let t=()=>{E(k?{mouse:re,text:`${k}▏ Enter`,sub:kh(k)}:null),vp.set(k?kh(k):null)};if(e.key===`Enter`&&k){let n=Oh(k,O),r=k;k=``,t();let i=r.trim().startsWith(`/`);return n&&O.from&&!O.ids?v.current?.({name:`design.row`,inputs:{roomId:h.current,designId:O.from,count:n.count+2,dx:n.dx,dy:n.dy,...n.dz?{dz:n.dz}:{},adopt:[{designId:O.designId,place:i?n.count+1:1}]}}):n&&O.ids&&O.fromIds&&![...O.ids,...O.fromIds].some(e=>c(e)?.row)?v.current?.({name:`design.rowMany`,inputs:{roomId:h.current,designIds:O.fromIds,count:n.count+2,dx:n.dx,dy:n.dy,...n.dz?{dz:n.dz}:{},adoptIds:O.ids,adoptPlace:i?n.count+1:1,...O.named?{named:O.named}:{}}}):n&&v.current?.({name:`design.copyMany`,inputs:{roomId:h.current,designIds:i&&O.fromIds?O.fromIds:O.ids??[O.designId],...n,...O.named?{named:O.named}:{}}}),O=null,e.preventDefault(),!0}return e.key===`Backspace`&&k?(k=k.slice(0,-1),t(),e.preventDefault(),!0):e.key.length===1&&/[0-9x*/]/i.test(e.key)&&!e.ctrlKey?(k+=e.key,t(),e.preventDefault(),!0):!1}if(e.stopPropagation(),e.key===`Escape`)return M(),!0;if(e.key===`Control`&&n.mode===`move`){n.copy=!n.copy;for(let e of n.holders)e.visible=n.copy;return F(),!0}if(n.mode===`move`&&(e.key===`ArrowRight`||e.key===`ArrowLeft`||e.key===`ArrowDown`)){e.preventDefault();let t=e.key===`ArrowRight`?`x`:e.key===`ArrowLeft`?`y`:void 0;return n.lock=!t||n.lock===t?void 0:t,n.lock===`x`&&(n.dy=0),n.lock===`y`&&(n.dx=0),F(),!0}if(e.key===`Backspace`)return e.preventDefault(),n.typing=n.typing.slice(0,-1),n.error=void 0,F(),!0;if(e.key===`Enter`&&n.typing.trim()){if(e.preventDefault(),n.mode===`rotate`){let e=Number(n.typing.replace(/°/g,``));return Number.isFinite(e)?(n.turn=e,te(),!0):(n.error=`Type an angle, like 45 or -30`,F(),!0)}let t=Th(n.typing,{dx:n.dx,dy:n.dy},n.lock,s);if(!t.ok)return n.error=t.error,F(),!0;n.dx=t.dx,n.dy=t.dy,n.dz=t.dz,n.on=void 0;let r=Eh(n.typing,t);return n.named=r?{...r,unit:u()}:void 0,te(),!0}return e.key.length===1&&/^[\w.,/ "'\-+()°*]$/.test(e.key)&&!e.ctrlKey?(e.preventDefault(),n.typing+=e.key,n.error=void 0,F(),!0):!1},release:(e,t)=>{let n=D;if(!n||e.button!==0)return;let r=Pf(e,t);if(!r&&!n.clicked)return void(n.clicked=!0);!r&&e.pointerType===`touch`&&ee(e),te()},endCarry:M,current:()=>D}}var Ih=4.35;function Lh(e,t,n){let r=new Map;if(!(n>0))return r;let i=e.flatMap(e=>{if(t&&!t.has(e.id))return[];let n=Ci(e);return n?[{id:e.id,b:n}]:[]});if(i.length<2)return r;let a={x:Math.min(...i.map(e=>e.b.x0)),y:Math.min(...i.map(e=>e.b.y0)),z:Math.min(...i.map(e=>e.b.z0))},o={x:Math.max(...i.map(e=>e.b.x1)),y:Math.max(...i.map(e=>e.b.y1)),z:Math.max(...i.map(e=>e.b.z1))},s={x:(a.x+o.x)/2,y:(a.y+o.y)/2,z:(a.z+o.z)/2};for(let{id:e,b:t}of i){let i={x:(t.x0+t.x1)/2,y:(t.y0+t.y1)/2,z:(t.z0+t.z1)/2};r.set(e,{x:(i.x-s.x)*n,y:(i.y-s.y)*n,z:(i.z-s.z)*n})}return r}var Rh=[`Top`,`Bottom`,`Front`,`Back`,`Left`,`Right`],zh=1e-4,Bh={Top:[0,1,zh],Bottom:[0,-1,zh],Front:[0,0,1],Back:[0,0,-1],Left:[-1,0,0],Right:[1,0,0]},Vh=e=>new G(...Bh[e]).normalize();function Hh(e,t){if(t.length){let n=new Ht;if(e.updateMatrixWorld(!0),e.traverse(e=>{e.isMesh&&typeof e.userData.designId==`string`&&t.includes(e.userData.designId)&&n.expandByObject(e)}),!n.isEmpty())return n}return cd(e,!0)?.box??null}function Uh(e,t,n){return ud(e,t,Vh(n),{minRadius:250})}function Wh(e,t,n,r,i,a=1){let o=new jn().setFromVector3(e.clone().sub(t)),s=2*Math.PI*a/Math.max(1,i);return o.theta-=n*s,o.phi=Math.min(Math.PI-1e-6,Math.max(1e-6,o.phi-r*s)),new G().setFromSpherical(o).add(t)}function Gh(e,t,n){let r=n<=0?0:n>=1?1:n*n*(3-2*n),i=new jn().setFromVector3(e.position.clone().sub(e.target)),a=new jn().setFromVector3(t.position.clone().sub(t.target)),o=a.theta-i.theta;for(;o>Math.PI;)o-=2*Math.PI;for(;o<-Math.PI;)o+=2*Math.PI;let s=e=>e.phi<.001||e.phi>Math.PI-.001;s(i)&&!s(a)&&(i.theta=a.theta,o=0);let c=e.target.clone().lerp(t.target,r),l=new jn(i.radius+(a.radius-i.radius)*r,i.phi+(a.phi-i.phi)*r,i.theta+o*r);return{position:new G().setFromSpherical(l).add(c),target:c}}function Kh(e){let t=new ht().makeRotationFromQuaternion(e.quaternion.clone().invert()).elements,n=[1,-1,1],r=[];for(let e=0;e<4;e++)for(let i=0;i<4;i++)r.push(e<3&&i<3?qh(n[i]*t[e*4+i]*n[e]):+(e===i));return r}var qh=e=>Math.abs(e)<1e-9?0:Math.round(e*1e6)/1e6,Jh=e=>`matrix3d(${Kh(e).join(`,`)})`,Yh={top:40,right:8,size:92,gap:8};Yh.right+Yh.size+Yh.gap,Yh.top+Yh.size+Yh.gap,Yh.right+Yh.size+Yh.gap+84;var Xh=4,Zh={Top:`Look straight down at the top`,Bottom:`Look straight up at the bottom`,Front:`Look straight at the front`,Back:`Look straight at the back`,Left:`Look straight at the left end`,Right:`Look straight at the right end`};function Qh(e){let t=(0,Y.useRef)(null),n=(0,Y.useRef)(e.box);n.current=e.box;let r=(0,Y.useRef)(null),i=(0,Y.useRef)(()=>{});(0,Y.useEffect)(()=>{let n=0,r=()=>{},a=()=>{let i=e.view.current;if(!i)return void(n=requestAnimationFrame(a));let o=()=>{t.current&&(t.current.style.transform=Jh(i.camera))};o(),i.controls.addEventListener(`change`,o),r=()=>i.controls.removeEventListener(`change`,o)};return a(),()=>{cancelAnimationFrame(n),r(),i.current()}},[e.view]);let a=t=>{let n=e.view.current;n&&(n.camera.position.copy(t.position),n.controls.target.copy(t.target),n.controls.update())},o=t=>{let r=e.view.current,o=n.current();if(!r||!o)return;i.current();let s=Uh(r.camera,o,t);if(e.still??(typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches))return a(s);let c={position:r.camera.position.clone(),target:r.controls.target.clone()},l=performance.now(),u=0,d=()=>{let e=Math.min(1,(performance.now()-l)/250);a(e>=1?s:Gh(c,s,e)),e<1&&(u=requestAnimationFrame(d))};i.current=()=>cancelAnimationFrame(u),u=requestAnimationFrame(d)};return(0,Z.jsxs)(`div`,{className:`view-cube`,role:`group`,"aria-label":`Which way you're looking. Drag to turn the view; click a side to look straight at it.`,onPointerDown:e=>{if(e.button!==0||e.target.closest(`.view-cube-home`))return;let t=e.target.closest(`[data-face]`)?.dataset.face;i.current(),r.current={x:e.clientX,y:e.clientY,face:t??null,turning:!1},e.preventDefault(),e.stopPropagation();try{e.currentTarget.setPointerCapture?.(e.pointerId)}catch{}},onPointerMove:t=>{let n=r.current,i=e.view.current;if(!n||!i)return;let o=t.clientX-n.x,s=t.clientY-n.y;!n.turning&&Math.hypot(o,s)<=Xh||(n.turning=!0,t.currentTarget.classList.add(`turning`),a({position:Wh(i.camera.position,i.controls.target,o,s,i.renderer.domElement.clientHeight,i.controls.rotateSpeed),target:i.controls.target.clone()}),n.x=t.clientX,n.y=t.clientY)},onPointerUp:e=>{let t=r.current;r.current=null,e.currentTarget.classList.remove(`turning`),t&&!t.turning&&t.face&&o(t.face);try{e.currentTarget.releasePointerCapture?.(e.pointerId)}catch{}},onPointerCancel:e=>{r.current=null,e.currentTarget.classList.remove(`turning`)},onContextMenu:e=>e.preventDefault(),onWheel:e=>e.stopPropagation(),children:[(0,Z.jsx)(`div`,{className:`view-cube-box`,ref:t,children:Rh.map(e=>(0,Z.jsx)(`button`,{type:`button`,tabIndex:-1,className:`view-cube-face ${e.toLowerCase()}`,"data-face":e,title:Zh[e],"aria-label":Zh[e],onKeyDown:t=>(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),o(e)),children:e},e))}),(0,Z.jsx)(`button`,{type:`button`,className:`view-cube-home`,title:`Back to the starting view, framed on your shapes`,"aria-label":`Back to the starting view`,onClick:e.onHome})]})}var $h=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v)<1e-6,eg=e=>e.pts??[e.a],tg=e=>e.length>=(xr(e)?2:3),ng=(e,t)=>({...e,pts:t,a:t[0],b:{u:t[0].u,v:t[0].v},hover:null,typing:``,error:void 0,snap:``,lock:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0,depth:void 0,from:void 0,grab:void 0}),rg=(e,t)=>({...e,pts:t,a:t[0],hover:t.at(-1),typing:``,error:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0});function ig(e){let t=eg(e);return tg(t)?ng(e,t):null}function ag(e){let t=eg(e).map(e=>({...e}));return delete t.at(-1).bulge,{...rg(e,t),b:null,depth:void 0,from:void 0,grab:void 0}}function og(e,t){let n=eg(e);if($h(t,n.at(-1)))return null;let r=$h(t,n[0]);return e.arc?r&&n.length<2?null:{...e,pts:n,arcEnd:{u:t.u,v:t.v},bend:0,hover:t,typing:``,error:void 0,arcKeyAt:void 0}:r?tg(n)?ng(e,n):null:rg(e,[...n,{u:t.u,v:t.v}])}function sg(e,t){let n=e.arcEnd;if(!n)return null;let r=eg(e).map(e=>({...e})),i=r.at(-1);return t?i.bulge=t:delete i.bulge,$h(n,r[0])?tg(r)?ng(e,r):null:rg(e,[...r,n])}function cg(e){if(e.arcEnd)return{...e,arcEnd:void 0,bend:void 0,error:void 0};let t=eg(e).slice(0,-1).map(e=>({...e}));return t.length===0?null:(delete t.at(-1).bulge,rg(e,t))}function lg(e,t,n){return e.b||e.typing?null:e.arcKeyAt!==void 0&&n-e.arcKeyAt<1500&&/^[a-z_]$/i.test(t)?{...e,arc:!e.arc,arcKeyAt:void 0,arcEnd:void 0,typing:`a${t}`,error:void 0}:t.toLowerCase()===`a`?{...e,arc:!e.arc,arcKeyAt:n,arcEnd:void 0,bend:void 0,error:void 0}:null}function ug(e,t){let n=e.trim();if(t.some(e=>e.toLowerCase()===n.toLowerCase()))return null;let r=/^r\s*(?=[\d.(])(.+)$/i.exec(n);return r?r[1]:null}function dg(e,t,n){let r=e.typing??``,i=t=>({...e,error:t});if(e.shape===`line`&&e.arcEnd){let n=Er(eg(e).at(-1),e.arcEnd,r,e.bend??1,t);return n.ok?sg(e,n.bulge)??i(`That doesn't close a shape.`):i(n.error)}let a=ug(r,n);if(a===null)return null;let o=t(a);if(!o.ok)return i(o.error);if(e.shape===`rect`){if(!e.b||e.offset)return null;if(e.piece)return i(`Round a piece after: draw it on the floor, or use Round-over.`);let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,a]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)],s=wr([{u:t,v:r},{u:n,v:r},{u:n,v:a},{u:t,v:a}],o.mm);return s.ok?{...ng(e,s.pts),shape:`line`,depth:e.depth,foot:void 0,place:void 0}:i(s.error)}if(e.shape!==`line`)return null;let s=eg(e);if(e.b){let t=wr(s,o.mm);return t.ok?{...ng(e,t.pts),depth:e.depth}:i(t.error)}if(s.length<3)return i(`Draw both sides of the corner first, then r and the radius.`);let c=Pr(s,s.length-2,o.mm,!1);return c.ok?rg(e,c.pts):i(c.error)}function fg(e){let t=eg(e);if(e.b)return Br(t);let n=Br(t,!1);return e.arcEnd&&n.push(...Lr(t.at(-1),e.arcEnd,e.bend)),n}function pg(e,t,n,r,i){if(n){let t=r.p,i=n===`u`?{u:t.u,v:e.v}:{u:e.u,v:t.v};return{inf:{p:i,kind:`step`,words:Ve(r.kind),guides:[{from:t,to:i}],axis:n},square:{ref:t,foot:i}}}if(!i.length)return null;let a=se(e,t,i),o=a.deg%180==0?`u`:a.deg%180==90?`v`:void 0;return{inf:{p:a.p,kind:`step`,words:oe(a.deg),guides:[],...o?{axis:o}:{}}}}var mg={b:`box`,l:`line`,r:`rect`,c:`circle`,p:`push`,f:`edge`,m:`move`,q:`rotate`,e:`delete`,t:`tape`,o:`offset`,a:`arc`,d:`dim`,w:`follow`,x:`section`,i:`mirror`,s:`scale`,k:`board`,v:`angle`};function hg(e,t,n,r){if(t||e.length!==1)return null;let i=e.toLowerCase(),a=mg[i];return!a||n.some(e=>e.toLowerCase().startsWith(i))||r===`line`&&(i===`r`||i===`a`)||r===`circle`&&i===`d`||i===`w`?null:a}function gg(e){let{camera:t,controls:n,content:r,sketchNow:i,toolNow:a,draftNow:o,runNow:s,unitNow:c,pickTool:l,carried:u,setCarryInfo:d}=e,f=()=>{let e=cd(r,!0);if(!e)return;let i=ud(t,e.box,t.position.clone().sub(n.target),{minRadius:250});t.position.copy(i.position),n.target.copy(i.target),n.update()},p=``,m=null,h={x:60,y:60},g=0,_=e=>{d({mouse:h,text:e,sub:`press the key again to switch back`});let t=g=Date.now();setTimeout(()=>g===t&&d(null),1600)},v=e=>d(p||e?{mouse:h,text:`${p}▏ Enter`,sub:e??`name a size: leg = 28`}:null);return{freeKey:e=>{if(!i.current||o.current||u()||e.ctrlKey||e.metaKey||e.altKey)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;if(!p&&e.shiftKey&&e.key.toLowerCase()===`z`)return e.preventDefault(),e.stopPropagation(),f(),!0;if(p&&e.key===`Escape`)return p=``,v(),!0;if(p&&e.key===`Backspace`)return e.preventDefault(),p=p.slice(0,-1),v(),!0;if(p.length===1&&m&&(e.key===`Enter`||e.key===`Escape`))return p=``,m=null,!0;if(p.length===1&&m&&Date.now()-m.at>1500&&(p=``,m=null),p&&e.key===`Enter`){e.preventDefault();let t=rr(p);return t?(s.current?.({name:`size.set`,inputs:{name:t.name,expr:t.expr,unit:c.current}}),p=``,v(),!0):(v(`Type a name, = and its size: leg = 28`),!0)}if(!p&&!Wf(e)&&(e.key===` `||e.key.length===1&&mg[e.key.toLowerCase()])){let t=e.key===` `?`select`:mg[e.key.toLowerCase()];return e.preventDefault(),e.stopPropagation(),e.key!==` `&&t===a.current&&Oe(t)?(_(me(t)),!0):(e.key!==` `&&(m={tool:a.current,at:Date.now()},p=e.key),l.current(t),!0)}return e.key.length===1&&/^[\w.,/ ×*"'\-+()=]$/.test(e.key)&&(p||/^[a-z_]$/i.test(e.key))?(e.preventDefault(),e.stopPropagation(),m&&p.length===1&&p.toLowerCase()===e.key.toLowerCase()&&mg[e.key.toLowerCase()]===a.current&&Oe(a.current)&&Date.now()-m.at<=1500?(p=``,m=null,_(me(a.current)),!0):(m&&p.length===1&&(Date.now()-m.at>1500?p=``:l.current(m.tool),m=null),p+=e.key,v(),!0)):!1},mouseAt:e=>{h=e},mouse:()=>h}}function _g(e,t,n){let[r,i]=[[`u0`,e.u-t.u0],[`u1`,t.u1-e.u],[`v0`,e.v-t.v0],[`v1`,t.v1-e.v]].reduce((e,t)=>t[1]<e[1]?t:e);return i<=n?r:null}function vg(e,t,n){let r=e.u1-e.u0,i=e.v1-e.v0;return n>=0?t?n>=(t[0]===`u`?r:i)?null:t===`u0`?{...e,u1:e.u0+n}:t===`u1`?{...e,u0:e.u1-n}:t===`v0`?{...e,v1:e.v0+n}:{...e,v0:e.v1-n}:2*n<Math.min(r,i)?{u0:e.u0+n,v0:e.v0+n,u1:e.u1-n,v1:e.v1-n}:null:null}function yg(e,t,n,r){let i=e.u1-e.u0,a=e.v1-e.v0,o=t=>t===`u0`?n.u-e.u0:t===`u1`?e.u1-n.u:t===`v0`?n.v-e.v0:e.v1-n.v,s=t?o(t):Math.min(o(`u0`),o(`u1`),o(`v0`),o(`v1`)),c=t?(t[0]===`u`?i:a)-r:Math.min(i,a)/2-r,l=Math.round(Math.max(0,s)/r)*r;return Math.max(0,Math.min(l,Math.floor(c/r)*r))}function bg(e,t){let{u0:n,v0:r,u1:i,v1:a}=e;return t===`u0`?[{u:n,v:r},{u:n,v:a}]:t===`u1`?[{u:i,v:r},{u:i,v:a}]:t===`v0`?[{u:n,v:r},{u:i,v:r}]:t===`v1`?[{u:n,v:a},{u:i,v:a}]:[{u:n,v:r},{u:i,v:r},{u:i,v:a},{u:n,v:a}]}function xg(e){return e.kind===`floor`?e.stand?{kind:`floor`,stand:{axis:e.stand.axis,at:e.stand.at}}:{kind:`floor`}:{kind:`face`,designId:e.designId,face:{axis:e.face.axis,side:e.face.side,at:e.face.at,rect:{...e.face.rect}}}}function Sg(e){return{shape:e.shape===`circle`?`circle`:`rect`,rect:Id(e),on:xg(e.target)}}function Cg(e){let t=e.on.kind===`floor`?e.on.stand?{kind:`floor`,stand:{...e.on.stand}}:{kind:`floor`}:{kind:`face`,designId:e.on.designId,face:{...e.on.face,rect:{...e.on.face.rect}}},n=e.rect;if(e.shape===`circle`){let r={u:(n.u0+n.u1)/2,v:(n.v0+n.v1)/2};return{shape:`circle`,target:t,a:r,b:{u:r.u+(n.u1-n.u0)/2,v:r.v},hover:null,flatId:e.id}}return{shape:`rect`,target:t,a:{u:n.u0,v:n.v0},b:{u:n.u1,v:n.v1},hover:null,flatId:e.id}}function wg(e,t){let n=(e,t,n)=>new G(e,n,t);if(e.kind===`floor`){if(!e.stand)return{U:n(1,0,0),V:n(0,1,0),N:n(0,0,1),O:new G};let t=e.stand;return{U:t.axis===`y`?n(1,0,0):n(0,1,0),V:n(0,0,1),N:t.axis===`y`?n(0,1,0):n(1,0,0),O:t.axis===`y`?n(0,t.at,0):n(t.at,0,0)}}let r=t.find(t=>t.id===e.designId);if(!r)return null;let i=e.face,a=-kr(r.steps)+(r.at.z??0),o=i.axis===`x`?n(1,0,0):i.axis===`y`?n(0,1,0):n(0,0,1),s=gr(i.axis,i.at,{u:0,v:0});return{U:i.axis===`x`?n(0,1,0):n(1,0,0),V:i.axis===`z`?n(0,1,0):n(0,0,1),N:o.multiplyScalar(i.side),O:n(s.x,s.y,s.z+a),holder:{x:r.at.x,y:r.at.y,angle:r.at.angle}}}var Tg=.6;function Eg(e,t,n){let r=wg(e.on,t);if(!r)return null;let i=e.rect,a=new Qt;e.shape===`circle`?a.absarc((i.u0+i.u1)/2,(i.v0+i.v1)/2,(i.u1-i.u0)/2,0,Math.PI*2,!1):(a.moveTo(i.u0,i.v0),a.lineTo(i.u1,i.v0),a.lineTo(i.u1,i.v1),a.lineTo(i.u0,i.v1),a.closePath());let o=new ht().makeBasis(r.U,r.V,r.N).setPosition(r.O.clone().add(r.N.clone().multiplyScalar(Tg))),s=new K(new Xt(a,48).applyMatrix4(o),new Mt({color:n?15246103:1929144,transparent:!0,opacity:n?.3:.14,depthWrite:!1,side:2})),c=new gt(new Wt().setFromPoints(a.getPoints(48).map(e=>new G(e.x,e.y,0).applyMatrix4(o))),new wt({color:n?11758336:736619}));s.raycast=()=>{},c.raycast=()=>{};let l=new dt;if(l.add(s,c),l.userData.flatId=e.id,l.userData.U=r.U,l.userData.V=r.V,r.holder){let t=new dt;return t.position.set(r.holder.x,0,r.holder.y),t.rotation.y=-(r.holder.angle*Math.PI)/180,t.add(l),t.userData.flatId=e.id,t}return l}function Dg(e,t){let{rayAt:n,meshOf:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,snapFeaturesOf:c,inferAt:l,inferSpan:u,showHint:d,targetAt:f,sizesNow:p,angleStepsNow:m,readLen:h,isPair:g,readPair:_,isTriple:v,readTriple:y,partsSoFar:b,designNow:x}=e,{renderer:S,camera:C,content:w,toolNow:T,sketchNow:E,draftNow:D,finishNow:O,pickTool:k,pickRef:A,setHint:j,setCarryInfo:M}=t,N=e=>{let t=t=>{let n=a(e.target,t);return n?o(n):null},n=t(e.a),r=t({u:e.a.u+100,v:e.a.v}),i=t({u:e.a.u,v:e.a.v+100});return!n||!r||!i||dh({x:r.x-n.x,y:r.y-n.y},{x:i.x-n.x,y:i.y-n.y})},P=(e,t)=>{let n=a(e,t),r=S.domElement.getBoundingClientRect(),i=n?C.position.distanceTo(n):3e3;return Mf()*(2*i*Math.tan(C.fov/2*Math.PI/180)/Math.max(1,r.height))},F=e=>t.putDraft(!e||e.shape===`line`?e:ee({...e,firstU:N(e),sized:e.typing?e.sized:void 0})),ee=e=>{if(!e.b||e.depth||e.offset||e.typing||e.whole||e.piece||e.shape!==`rect`&&e.shape!==`circle`||z(e)||!t.keepFlat)return e;let n=t.keepFlat.current(e);return n?{...e,flatId:n}:e},te=(e,t)=>{let n=Cg(e);return{...n,grab:t?fe(t,n)??0:0}},ne=(e,t)=>t?e:{...e.height?{width:e.height}:{},...e.width?{height:e.width}:{}},re=e=>{let t=e.typing??``;if(e.shape===`line`||e.offset||/^\s*@/.test(t))return e;let n=hh(b(t.replace(/⌀/g,``)),!!e.b,/[,x×]/i.test(t));if(e.shape===`circle`)return{...e,sized:{u:n.first,h:n.second??n.third}};let r=N(e);return{...e,sized:{u:r?n.first:n.second,v:r?n.second:n.first,h:n.third}}},ie=()=>T.current===`push`&&(!!t.coarse||Of.on||!!D.current?.whole||!!D.current?.b&&!D.current.offset)||T.current===`select`&&(!!D.current?.whole||ae!==null),ae=null,oe=e=>{if(ae=null,e.button!==0||e.pointerType===`touch`||!E.current||T.current!==`select`||D.current||!R())return;let r=f(n(e));if(r===`blocked`||r===`curved`||r.kind!==`face`)return;let i=s(r);i&&!Qm(i,r.face.rect)||r.face.holes===`shaped`||(ae={clientX:e.clientX,clientY:e.clientY,target:r},t.holdView?.(!0))},se=e=>{let t=ae;if(!t||D.current)return!1;if(Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<4)return!0;let n=t.target.face.rect,r={shape:`rect`,target:t.target,a:{u:n.u0,v:n.v0},b:{u:n.u1,v:n.v1},hover:null,whole:!0};return F({...r,grab:fe(t,r)??0}),A.current({designId:t.target.designId,face:null}),j(null),le=!0,ae=null,!0},ce=()=>E.current&&(T.current===`rect`||T.current===`circle`||T.current===`line`||T.current===`box`||T.current===`offset`||T.current===`arc`||ie()),le=!1,ue=e=>{let r=n(e),a=f(r);if(a===`blocked`){let t=S.domElement.getBoundingClientRect();return M({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:`That's in the way`,sub:`Draw on the floor or on a shape (not on a wall or a cabinet yet)`}),window.setTimeout(()=>M(null),2600),!1}let o=T.current===`box`&&a!==`curved`&&a.kind===`face`,c=T.current===`box`&&!o?{kind:`floor`}:a;if(c===`curved`){let e=_n(r,w).find(e=>e.object.visible&&e.object.userData.designId&&e.face);return e&&A.current({designId:e.object.userData.designId,face:null}),!1}let u=i(r,c);if(!u)return!1;let d=wf(bf.get());if(c.kind===`floor`&&d&&Cf.has(T.current)){let e={axis:d,at:d===`y`?u.v:u.u},n=d===`y`?u.u:u.v;t.showPlane?.({axis:d,at:e.at,across:n});let r=l({u:n,v:0},{kind:`floor`,stand:e}),i=T.current===`line`||T.current===`arc`?`line`:`rect`;return F({shape:i,target:{kind:`floor`,stand:e},a:r.p,b:null,hover:null,snap:r.words,...i===`line`?{pts:[r.p],arc:T.current===`arc`}:{}}),j(null),!0}if(T.current===`push`){let n=t.flatAt?.current(c,u);if(n)return t.putDraft(te(n,e)),j(null),!0;if(c.kind!==`face`)return!1;let r=c.face.rect,i=s(c);if(i&&!Qm(i,r)||c.face.holes===`shaped`){let t=S.domElement.getBoundingClientRect();return M({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:c.face.holes===`shaped`?`This face has a round or shaped opening`:`Not a square-cornered face`,sub:`Draw on it (Rectangle or Circle) and push that`}),window.setTimeout(()=>M(null),2600),!1}let a={shape:`rect`,target:c,a:{u:r.u0,v:r.v0},b:{u:r.u1,v:r.v1},hover:null,whole:!0};return F({...a,grab:fe(e,a)??0}),A.current({designId:c.designId,face:null}),j(null),!0}if(T.current===`offset`){if(c.kind!==`face`)return!1;let e=c.face.rect,t=_g(u,e,P(c,u)),n=vg(e,t,0)??e;return F({shape:`rect`,target:c,a:{u:n.u0,v:n.v0},b:{u:n.u1,v:n.v1},hover:null,offset:!0,offsetBy:0,...t?{offsetEdge:t}:{}}),A.current({designId:c.designId,face:null}),j(null),!0}let p=l(u,c),m=T.current===`circle`?`circle`:T.current===`line`||T.current===`arc`?`line`:`rect`,h=m===`rect`&&Ie.get();return F({shape:m,target:c,a:p.p,b:null,hover:null,snap:p.words,...m===`line`?{pts:[p.p],arc:T.current===`arc`}:{},...o?{piece:!0}:{},...h?{center:!0}:{}}),j(null),c.kind===`face`&&A.current({designId:c.designId,face:null}),!0},de=(e,t)=>{let r=i(n(e),t.target);if(!r)return;if(t.shape===`line`&&t.arcEnd)return ve(sg(t,Kr(eg(t).at(-1),t.arcEnd,r,Fd)));if(t.shape===`line`)return _e(t,I(r,t).p);let a=t.shape===`circle`?r:t.piece&&t.target.kind===`face`?u(r,t.target,t.a).p:l(r,t.target,[t.a]).p,o=Id({...t,b:a});if(!(o.u1-o.u0<1||o.v1-o.v0<1)){if(t.center)return F({...t,a:{u:o.u0,v:o.v0},b:{u:o.u1,v:o.v1},center:void 0,hover:null,typing:``,error:void 0,snap:``,depth:0}),j(null);F({...t,b:a,hover:null,typing:``,error:void 0,snap:``,depth:0}),j(null)}},fe=(e,t)=>{let i=Id(t),o=a(t.target,{u:(i.u0+i.u1)/2,v:(i.v0+i.v1)/2});if(!o)return null;let s=new G(0,1,0);if(t.target.kind===`floor`&&t.target.stand&&(s=t.target.stand.axis===`y`?new G(0,0,1):new G(1,0,0)),t.target.kind===`face`){let e=r(t.target.designId);if(!e?.parent)return null;let n=t.target.face,i=n.axis===`x`?new G(n.side,0,0):n.axis===`y`?new G(0,0,n.side):new G(0,n.side,0);e.parent.updateMatrixWorld(),s=e.parent.localToWorld(i).sub(e.parent.localToWorld(new G)).normalize()}let c=n(e).ray,l=o.clone().sub(c.origin),u=s.dot(c.direction),d=s.dot(l),f=c.direction.dot(l),p=1-u*u;return Math.abs(p)<1e-6?null:(u*f-d)/p},pe=(e,t)=>{let n=fe(e,t);if(n===null)return;let r=S.domElement.getBoundingClientRect(),i={x:e.clientX-r.left,y:e.clientY-r.top},a=t.grab??0;if(t.shape===`line`){let r=t.from??{x:e.clientX,y:e.clientY};if(a=t.grab??n,Math.hypot(e.clientX-r.x,e.clientY-r.y)<24)return F({...t,from:r,grab:a,depth:void 0,mouse:i});t={...t,from:r,grab:a}}let o=Math.round((n-a)/Fd)*Fd;t.target.kind===`floor`&&(o=Math.max(Fd,o)),t.target.kind===`face`&&(e.ctrlKey||e.metaKey)&&(o=Math.max(Fd,o)),F({...t,depth:o,mouse:i,apart:t.target.kind===`face`&&(e.ctrlKey||e.metaKey)?!0:void 0})},I=(e,t)=>{let n=t.pts??[t.a],r=n[n.length-1],i=a(t.target,e),o=S.domElement.getBoundingClientRect(),s=i?C.position.distanceTo(i):3e3,l=Mf()*(2*s*Math.tan(C.fov/2*Math.PI/180)/Math.max(1,o.height)),u=c(t.target),d=n.slice(0,-1).map(e=>({...e,kind:`corner`}));return nh(e,r,{points:[...u?.points??[],...d],segments:u?.segments??[]},t.target.kind===`face`?t.target.face.rect:null,Fd,l,t.lock)},he=(e,t,n)=>{let r=t.pts??[t.a],i=r[r.length-1],a=pg(i,e,t.lock,I(e,{...t,lock:void 0}),m());return a?{inf:{...n,...a.inf},...a.square?{square:a.square}:{}}:{inf:n}},L=(e,t,n)=>{e.pts??e.a;let r=fg(e).map(t=>a(e.target,t)).filter(e=>!!e).map(o),i=null;if(!e.b&&!e.arcEnd&&e.hover&&r.length){let n=a(e.target,e.hover);if(n){let a=o(n),s=r[r.length-1];i={x1:s.x,y1:s.y,x2:a.x,y2:a.y,color:t?.axis?Jm(e.target,t.axis).color:`#33414a`}}}let s=t&&t.kind!==`step`&&t.kind!==`axis`&&e.hover?(()=>{let n=a(e.target,e.hover);return n?{...o(n),kind:t.kind}:null})():null,c=(t?.guides??[]).flatMap(t=>{let n=a(e.target,t.from),r=a(e.target,t.to);if(!n||!r)return[];let i=o(n),s=o(r);return[{x1:i.x,y1:i.y,x2:s.x,y2:s.y}]}),l=t=>{let n=a(e.target,t);return n?o(n):null},[u,d,f]=n?[l(n.foot),l(n.ref),r[r.length-1]??null]:[null,null,null],p=u&&d&&f?jh(u,d,f):[];j({marker:s,guides:c,path:{pts:r,rubber:i,closed:!!e.b},...p.length?{square:p}:{}})},ge=(e,t)=>{let r=S.domElement.getBoundingClientRect(),a=i(n(e),t.target);if(!a)return;if(t.arcEnd){let n=Kr(eg(t).at(-1),t.arcEnd,a,Fd);return ve({...t,bend:n,snap:Math.abs(n)===1?`half circle`:``,mouse:{x:e.clientX-r.left,y:e.clientY-r.top}})}let o=I(a,t),{inf:s,square:c}=e.shiftKey?he(a,t,o):{inf:o,square:void 0},l=s.axis?t.lock===s.axis?`held to ${Jm(t.target,s.axis).name}`:`on ${Jm(t.target,s.axis).name} axis`:``,u={...t,hover:s.p,snap:[l,s.words].filter(Boolean).join(`, `),mouse:{x:e.clientX-r.left,y:e.clientY-r.top}};F(u),L(u,s,c)},_e=(e,t)=>ve(og(e,t)),ve=e=>{e&&(F(e),L(e))},ye=(e,t)=>{let n=e.target;if(n.kind!==`face`)return;let r=x(n.designId)?.steps[0];if(r?.kind!==`block`)return;let[i,a]=ir(n.face.axis),o=e.shape===`circle`?{}:{u:e.foot?.width,v:e.foot?.height},s=Mr(t,n.face.rect,Id(e),{u:ti(r,i),v:ti(r,a)},o,h);if(!s.ok)return F({...e,error:s.error});let c=s.rect;if(e.shape===`circle`){let t=(c.u1-c.u0)/2,n={u:(c.u0+c.u1)/2,v:(c.v0+c.v1)/2};return Math.abs(c.v1-c.v0-2*t)>.01?F({...e,error:`A circle takes two distances: @3,2`}):F({...e,a:n,b:{u:n.u+t,v:n.v},typing:``,error:void 0,offset:!1,place:s.place})}F({...e,a:{u:c.u0,v:c.v0},b:{u:c.u1,v:c.v1},typing:``,error:void 0,offset:!1,place:s.place})},be=e=>e.target.kind===`face`&&!e.piece?e.target.face.rect:null,xe=(e,t,n,r)=>{if(e.center&&!e.b){let r=zd({u0:e.a.u-t/2,v0:e.a.v-n/2,u1:e.a.u+t/2,v1:e.a.v+n/2},be(e));return{a:{u:r.u0,v:r.v0},b:{u:r.u1,v:r.v1},center:void 0}}let i=zd(Dr(e.a,t,n,r),be(e)),a=!!r&&r.u<e.a.u,o=!!r&&r.v<e.a.v;return{a:{u:a?i.u1:i.u0,v:o?i.v1:i.v0},b:{u:a?i.u0:i.u1,v:o?i.v0:i.v1}}},Se=e=>{if(e.button!==0||!ce())return;let t=D.current;if(!t||e.pointerType!==`touch`&&t.b&&!t.depth&&!t.offset&&t.shape!==`line`&&!z(t)&&(T.current===`rect`||T.current===`circle`||T.current===`offset`))return void(le=ue(e));if(e.pointerType===`touch`&&t.b&&!t.offset){let n=fe(e,t);n!==null&&F({...t,grab:n-(t.depth??0),...t.shape===`line`&&!t.depth?{from:{x:e.clientX,y:e.clientY}}:{}})}},Ce=()=>{le&&F(null),le=!1},we=e=>{if(se(e))return;let r=D.current;if(!r&&t.showPlane){let r=wf(bf.get()),a=r&&Cf.has(T.current)?f(n(e)):null,o=a&&a!==`blocked`&&a!==`curved`&&a.kind===`floor`?i(n(e),a):null;t.showPlane(o&&r?{axis:r,at:r===`y`?o.v:o.u,across:r===`y`?o.u:o.v}:null)}if(!r&&T.current===`offset`)return Te(e);if(!r&&T.current===`push`&&t.pickedFlat?.current&&!Of.on)return void t.putDraft(te(t.pickedFlat.current,e));if(r?.offset)return Ee(e,r);if(r?.b)return z(r)?pe(e,r):void 0;if(r?.shape===`line`)return ge(e,r);let a=S.domElement.getBoundingClientRect(),o={x:e.clientX-a.left,y:e.clientY-a.top},s=n(e),c=r?r.target:f(s);if(c===`curved`||c===`blocked`)return j(null);let p=i(s,c);if(!p)return j(null);if(r?.shape===`circle`)return j(null),F({...r,hover:p,snap:``,mouse:o});let m=r?.piece&&c.kind===`face`?u(p,c,r.a):l(p,c,r?[r.a]:[]);r?(d(c,m),F({...r,hover:m.p,snap:m.words,mouse:o})):d(c,m,{words:m.words,mouse:o})},Te=e=>{let t=f(n(e));if(t===`blocked`||t===`curved`||t.kind!==`face`)return j(null);let r=i(n(e),t);if(!r)return j(null);let s=_g(r,t.face.rect,P(t,r)),c=bg(t.face.rect,s).map(e=>a(t,e)).filter(e=>!!e).map(o),l=S.domElement.getBoundingClientRect();j({marker:null,guides:[],lit:{pts:c,closed:!s},words:s?`this edge`:`this face`,mouse:{x:e.clientX-l.left,y:e.clientY-l.top}})},Ee=(e,t)=>{if(j(null),t.target.kind!==`face`)return;let r=i(n(e),t.target);if(!r)return;let a=t.target.face.rect,o=yg(a,t.offsetEdge??null,r,Fd),s=vg(a,t.offsetEdge??null,o);if(!s)return;let c=S.domElement.getBoundingClientRect();F({...t,a:{u:s.u0,v:s.v0},b:{u:s.u1,v:s.v1},offsetBy:o,mouse:{x:e.clientX-c.left,y:e.clientY-c.top}})},De=e=>F({...e,offset:!1,offsetEdge:void 0,offsetBy:void 0,typing:``,error:void 0}),z=e=>gf(T.current,e,{finger:!!t.coarse||Of.on,pullOn:R(),riseOn:Ae.get()}),B=(e,n)=>ae?(ae=null,t.holdView?.(!1),!1):(T.current===`select`&&t.holdView?.(!1),e.button===0&&ke(e,n),!0),ke=(e,t)=>{let n=Pf(e,t),r=D.current,i=e.pointerType===`touch`;if(le)le=!1,n&&r&&!r.b&&de(e,r),n&&r?.offset&&r.offsetBy&&De(r),n&&(r?.whole||r?.flatId)&&r.depth&&O.current(r,r.depth);else{if(i&&n&&r?.b&&!r.offset&&r.depth)return O.current(r,r.depth);if(!r)return void(!n&&ue(e));if(r.offset)return void(r.offsetBy?De(r):void 0);if(!r.b)return de(e,r);!n&&r.depth&&O.current(r,r.depth)}};return{drawing:ce,drawDown:Se,drawMove:we,drawUp:B,drawKey:e=>{!D.current&&T.current===`push`&&t.pickedFlat?.current&&E.current&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[\d.(-]$/.test(e.key)&&t.putDraft(te(t.pickedFlat.current,null));let n=t.pickedNow?.current;if(!D.current&&T.current===`offset`&&n?.face&&E.current&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[\d.(]$/.test(e.key)){let e=n.face,t={kind:`face`,designId:n.designId,face:e,...e.index===void 0?{}:{index:e.index}};F({shape:`rect`,target:t,a:{u:e.rect.u0,v:e.rect.v0},b:{u:e.rect.u1,v:e.rect.v1},hover:null,offset:!0,offsetBy:0})}let r=D.current;if(!r||!ce()||e.ctrlKey||e.metaKey||e.altKey)return;let i=e.target;if(i&&(i.tagName===`INPUT`||i.tagName===`TEXTAREA`||i.isContentEditable))return;let a=r.typing??``;if(e.key.toLowerCase()===`w`&&!Wf(e)&&!a&&(r.b||r.shape===`line`&&(r.pts?.length??0)>=2))return e.preventDefault(),e.stopPropagation(),k.current(`follow`);if(r.shape===`line`&&!r.b&&!a&&e.key.length===1&&!Wf(e)){let t=lg(r,e.key,Date.now());if(t)return e.preventDefault(),e.stopPropagation(),ve(t)}if(e.key===`Enter`&&a.trim()){let t=dg(r,h,p().map(e=>e.name));if(t)return e.preventDefault(),t.shape===`line`?ve(t):F(t)}if(e.key===`Enter`&&!a.trim()&&r.arcEnd)return e.preventDefault(),ve(sg(r,r.bend??0));if(e.key===`Backspace`&&!a&&r.arcEnd)return e.preventDefault(),ve(cg(r));if(r.shape===`line`&&!r.b){let t=r.pts??[r.a],n=t[t.length-1];if(e.key.startsWith(`Arrow`)){e.preventDefault(),e.stopPropagation();let t=e.key===`ArrowRight`?`red`:e.key===`ArrowLeft`?`green`:e.key===`ArrowUp`?`blue`:null,n=t?[`u`,`v`].find(e=>Jm(r.target,e).name===t):void 0;return F({...r,lock:!n||r.lock===n?void 0:n})}if(e.key===`Enter`){if(e.preventDefault(),!a.trim())return ve(ig(r));let t=h(a);return t.ok?t.mm>0?_e(r,rh(n,r.hover??{u:n.u+1,v:n.v},t.mm)):F({...r,error:`How long?`}):F({...r,error:t.error})}if(e.key===`Backspace`&&!a){e.preventDefault();let t=cg(r);return t?ve(t):F(null)}}if(e.key===`Backspace`&&!a&&r.shape===`line`&&r.b)return e.preventDefault(),ve(ag(r));if(e.key===`Enter`){if(!a.trim()){r.b&&r.depth&&(e.preventDefault(),O.current(r,r.depth));return}if(e.preventDefault(),r.offset&&r.offsetEdge&&r.target.kind===`face`){let e=h(a);if(!e.ok)return F({...r,error:e.error});let t=vg(r.target.face.rect,r.offsetEdge,e.mm);return!t||!(e.mm>0)?F({...r,error:e.mm>0?`That's as wide as the face, or more.`:`How far? More than nothing.`}):De({...r,a:{u:t.u0,v:t.v0},b:{u:t.u1,v:t.v1}})}if(r.offset)return ye(r,`@${a.replace(/^\s*@/,``)}`);if(r.b&&r.shape!==`line`&&r.target.kind===`face`&&/^\s*@/.test(a))return ye(r,a);if(r.shape!==`line`&&r.shape!==`circle`&&v(a)){let e=y(a);if(!e.ok)return F({...r,error:e.error});let t=N(r),n=fh(e.sizes[0],e.sizes[1],t),i=ne({...e.exprs[0]?{width:e.exprs[0]}:{},...e.exprs[1]?{height:e.exprs[1]}:{}},t),o={...r,...xe(r,n.u,n.v,r.b??r.hover),hover:null,typing:``,error:void 0,sized:void 0,foot:i,place:void 0},s=e.sizes[2],c=r.target.kind===`face`?ff(s,r.depth):s;return O.current(o,c,e.exprs[2]&&c!==s?`-(${e.exprs[2]})`:e.exprs[2])}if(r.shape===`circle`&&g(a)){let e=_(a);if(!e.ok)return F({...r,error:e.error});let t={...r,b:{u:r.a.u+e.width/2,v:r.a.v},hover:null,typing:``,error:void 0,sized:void 0},n=r.target.kind===`face`?ff(e.height,r.depth):e.height;return O.current(t,n,e.exprs.height&&n!==e.height?`-(${e.exprs.height})`:e.exprs.height)}if(r.b&&r.shape!==`line`&&g(a)){let e=_(a);if(!e.ok)return F({...r,error:e.error});let t=N(r),n=fh(e.width,e.height,t);return F({...r,...xe(r,n.u,n.v,r.b),typing:``,error:void 0,foot:ne(e.exprs,t),place:void 0})}if(r.b&&r.shape===`circle`&&/⌀|dia(?![a-z_])|^\s*d(?![a-z_])/i.test(a)){let e=h(a.replace(/⌀|dia(?![a-z_])|^\s*d(?=\s*[\d.(])/gi,``));return!e.ok||!(e.mm>0)?F({...r,error:e.ok?`How big across?`:e.error}):F({...r,b:{u:r.a.u+e.mm/2,v:r.a.v},typing:``,error:void 0})}if(r.b){let e=h(a);if(!e.ok)return F({...r,error:e.error});if(Math.abs(e.mm)<.1)return F({...r,error:`How far? More than nothing.`});let t=r.target.kind===`face`?ff(e.mm,r.depth):e.mm;return O.current(r,t,e.expr&&t!==e.mm?`-(${e.expr})`:e.expr)}if(r.shape===`circle`){let e=h(a.replace(/⌀/g,``));return e.ok?e.mm>0?F({...r,b:{u:r.a.u+e.mm/2,v:r.a.v},hover:null,typing:``,error:void 0}):F({...r,error:`How big across?`}):F({...r,error:e.error})}let t=_(a);if(!t.ok)return F({...r,error:t.error});let n=N(r),i=fh(t.width,t.height,n);return F({...r,...xe(r,i.u,i.v,r.hover),hover:null,typing:``,error:void 0,foot:ne(t.exprs,n)})}if(e.key===`Backspace`)return e.preventDefault(),F(re({...r,typing:a.slice(0,-1),error:void 0}));let o=Wf(e)?null:hg(e.key,a,p().map(e=>e.name),r.shape);if(o){if(e.preventDefault(),e.stopPropagation(),o===T.current&&Oe(o)){let e=me(o);r.shape===`rect`&&!r.b&&F({...r,center:Ie.get()?!0:void 0}),t.setCarryInfo({mouse:r.mouse??{x:60,y:60},text:e,sub:`press the key again to switch back`}),window.setTimeout(()=>t.setCarryInfo(null),1600);return}return k.current(o)}e.key.length===1&&/^[\w.,/ ×*"'\-+()=⌀@]$/.test(e.key)&&(e.preventDefault(),F(re({...r,typing:a+e.key,error:void 0})))},lineHint:L,cancelPress:Ce,selectDown:oe}}var Og=e=>({x:e.at.x,y:e.at.y,z:e.at.z??0,angle:e.at.angle});function kg(e,t){return e.sits||!t?e:{...e,sits:Og(t)}}var Ag=(e,t)=>Mg(e.x,t.x)&&Mg(e.y,t.y)&&Mg(e.z,t.z)&&Mg(e.angle,t.angle);function jg(e,t,n,r,i){return{kind:`box`,designId:e,corner:{x:t.u,y:t.v},toX:n.u<t.u?-1:1,toY:n.v<t.v?-1:1,firstU:r,width:Math.abs(n.u-t.u),depth:Math.abs(n.v-t.v),height:i}}var Mg=(e,t)=>Math.abs(e-t)<.01,Ng=(e,t)=>!!t&&Mg(e.width,t.width)&&Mg(e.depth,t.depth)&&Mg(e.height,t.height);function Pg(e,t){return Ng(e,t)}function Fg(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.kind===`push`&&!r.joint&&r.axis===e.axis&&r.side===e.side&&Mg(r.at,e.at)&&(e.outline?r.poly:!r.poly&&Mg(r.rect.u0,e.rect.u0)&&Mg(r.rect.v0,e.rect.v0)&&Mg(r.rect.u1,e.rect.u1)&&Mg(r.rect.v1,e.rect.v1)))return n}return-1}function Ig(e,t){let n=t[Fg(e,t)];return n?.kind===`push`?{...e,by:n.by,rect:n.rect,round:!!n.round,through:!!n.through,placed:e.placed||!!n.place,outline:!!n.poly,whole:e.whole||!!n.holes}:e}function Lg(e,t){if(e.sits&&t&&!Ag(e.sits,Og(t)))return!1;let n=t?.steps[0];return e.kind===`push`?!!t&&Fg(e,t.steps)>=0:n?.kind===`block`?e.kind===`round`?!!n.round&&Mg(n.width,e.diameter)&&Mg(n.height,e.height):e.kind===`piece`?Ng(e.block,n):e.kind===`outline`?Mg(n[e.size],e.value):Pg(e,n):!1}function Rg(e,t){if(t.length<1||t.length>3)return`Three sizes: 24,24,30`;if(t.some(e=>!(e>0)))return`A size has to be more than nothing.`;let n=t.length>=2?fh(t[0],t[1],e.firstU):{u:e.width,v:e.depth},r=t.length===3?t[2]:t.length===1?t[0]:e.height;return{width:n.u,depth:n.v,height:r,x:e.toX>0?e.corner.x:e.corner.x-n.u,y:e.toY>0?e.corner.y:e.corner.y-n.v}}function zg(e,t,n,r=[]){let i={};for(let[e,a]of Object.entries(n)){let n=a===void 0?void 0:t.names?.[a];n&&(i[e]=r.includes(e)?`-(${n})`:n)}return Object.keys(i).length?{...e,exprs:{...i,...t.unit?{unit:t.unit}:{}}}:e}var Bg=e=>e.every(e=>e>0),Vg=`A size has to be more than nothing.`;function Hg(e,t,n,r,i){let a=e.u+t*r,o=e.v+n*i;return{u0:Math.min(e.u,a),v0:Math.min(e.v,o),u1:Math.max(e.u,a),v1:Math.max(e.v,o)}}function Ug(e,t,n){let r=t.sizes;if(r.length<1)return`That isn't a size: 24,24,24`;if(!Bg(r))return Vg;switch(e.kind){case`round`:{if(r.length>2||t.across&&r.length>1)return`A cylinder takes ⌀ and height: 3,12`;let n=t.across||r.length===2?r[0]:e.diameter,i=r.length===2?r[1]:t.across?e.height:r[0],a=t.across||r.length===2?0:void 0,o=r.length===2?1:t.across?void 0:0,s=zg({step:0,width:n,depth:n,height:i,x:e.center.x-n/2,y:e.center.y-n/2},t,{width:a,depth:a,height:o});return{designId:e.designId,inputs:s,next:{...e,diameter:n,height:i}}}case`outline`:return r.length!==1||t.across?e.size===`height`?`Only its height: 30 (its outline is as drawn)`:`Only its thickness: 3/4 (its outline is as drawn)`:{designId:e.designId,inputs:zg({step:0,[e.size]:r[0]},t,{[e.size]:0}),next:{...e,value:r[0]}};case`piece`:{if(!n)return`The piece it came out of is gone.`;if(e.round){if(r.length>2||t.across&&r.length>1)return`A round piece takes ⌀ and how far out: 3,12`}else if(r.length>3||t.across)return`Three sizes: 24,24,30`;let i=e.round?t.across||r.length===2?{u:r[0],v:r[0]}:{u:e.u,v:e.v}:r.length>=2?fh(r[0],r[1],e.firstU):{u:e.u,v:e.v},a=e.round?r.length===2?r[1]:t.across?e.out:r[0]:r.length===2?e.out:r[r.length-1],o={u:e.corner.u+e.toU*e.u/2,v:e.corner.v+e.toV*e.v/2},s=e.round?{u0:o.u-i.u/2,v0:o.v-i.v/2,u1:o.u+i.u/2,v1:o.v+i.v/2}:Hg(e.corner,e.toU,e.toV,i.u,i.v),c=bm(n,e.face,s,a);if(typeof c==`string`)return c;let l=e.round?{u:e.toU>0?s.u0:s.u1,v:e.toV>0?s.v0:s.v1}:e.corner,u=vm(e.face.axis),d=e.round&&(t.across||r.length===2)?0:void 0,f=e.round?{[u.u]:d,[u.v]:d,[u.out]:r.length===2?1:t.across?void 0:0}:{[u.u]:r.length>=2?+!e.firstU:void 0,[u.v]:r.length>=2?+!!e.firstU:void 0,[u.out]:r.length===3?2:r.length===1?0:void 0},p=zg({step:0,width:c.width,depth:c.depth,height:c.height,x:c.x,y:c.y,z:c.z},t,f);return{designId:e.designId,inputs:p,next:{...e,corner:l,u:i.u,v:i.v,out:a,block:{width:c.width,depth:c.depth,height:c.height}}}}case`push`:{let n=e.by<0?-1:1,i=e.outline||e.placed||!!e.whole;if(e.round){if(r.length>2||t.across&&r.length>1)return e.through?`Its size: ⌀1`:`A hole takes ⌀ and how deep: 1,2`}else if(r.length>3||t.across)return`Three sizes: 24,24,2`;let a=e.round?t.across||r.length===2:r.length>=2;if(a&&i)return e.outline?`Only how far: 1 (its outline is as drawn)`:e.whole?`Only how far: 1 (it's the whole face)`:`Only how far: 1 (its place on the face is set by its card)`;let o=e.round?r.length===2?r[1]:t.across?void 0:r[0]:r.length===2?void 0:r[r.length-1];if(o!==void 0&&e.through)return e.round?`It goes right through: type its size, ⌀1`:`It goes right through: type its size, 2,1`;let s={by:o===void 0?e.by:n*o};if(a){if(e.round){let t=r[0],n={u:(e.rect.u0+e.rect.u1)/2,v:(e.rect.v0+e.rect.v1)/2};s.rect={u0:n.u-t/2,v0:n.v-t/2,u1:n.u+t/2,v1:n.v+t/2}}else{let t=fh(r[0],r[1],e.firstU);s.rect=Hg(e.corner,e.toU,e.toV,t.u,t.v)}}let c=o===void 0?void 0:e.round?+(r.length===2):r.length-1;return{designId:e.designId,inputs:zg(s,t,{by:c},n<0?[`by`]:[]),next:{...e,by:s.by,rect:s.rect??e.rect}}}default:if(t.across)return`A box takes width, depth and height: 24,24,30`;{let n=Rg(e,r);if(typeof n==`string`)return n;let i=r.length>=2,a={width:i?+!e.firstU:void 0,depth:i?+!!e.firstU:void 0,height:r.length===3?2:r.length===1?0:void 0};return{designId:e.designId,inputs:zg({step:0,...n},t,a),next:{...e,width:n.width,depth:n.depth,height:n.height}}}}}function Wg(e){switch(e.kind){case`round`:return`type 3,12 to set ⌀ and height`;case`outline`:return e.size===`height`?`type 30 to set its height`:`type 3/4 to set its thickness`;case`piece`:return e.round?`type 3,12 to set ⌀ and how far out`:`type 24,24,24 to set it`;case`push`:return e.outline||e.placed||e.whole?`type 1 to set how far`:e.through?e.round?`type ⌀1 to set its size`:`type 2,1 to set its size`:e.round?`type 1,2 to set ⌀ and depth`:`type 2,1,1 to set it`;default:return`type 24,24,24 to set it`}}var Gg=(e,t,n=[],r=!1)=>e.length===1?!t&&r&&(e===`d`||e===`D`)?!0:t?/^[\w.,/ "'\-+*()x×⌀]$/i.test(e):/^[\d.⌀-]$/.test(e)?!0:/^[a-z_]$/i.test(e)&&n.some(t=>t.toLowerCase().startsWith(e.toLowerCase())):!1;function Kg(e,t){switch(e.kind){case`round`:return`⌀ ${t(e.diameter)} × ${t(e.height)} tall`;case`outline`:return e.size===`height`?`${t(e.value)} tall`:`${t(e.value)} thick`;case`piece`:{let[n,r]=e.firstU?[e.u,e.v]:[e.v,e.u];return e.round?`⌀ ${t(e.u)} × ${t(e.out)} out`:`${t(n)} × ${t(r)} × ${t(e.out)} out`}case`push`:{let n=e.rect.u1-e.rect.u0,r=e.rect.v1-e.rect.v0,[i,a]=e.firstU?[n,r]:[r,n],o=e.through?`through`:`${t(Math.abs(e.by))} ${e.by<0?`deep`:`out`}`;return e.outline||e.whole?o:e.round?`⌀ ${t(n)} × ${o}`:`${t(i)} × ${t(a)} × ${o}`}default:{let[n,r]=e.firstU?[e.width,e.depth]:[e.depth,e.width];return`${t(n)} × ${t(r)} × ${t(e.height)}`}}}function qg(e,t,n,r=15){let i=0,a=0,o=!1,s=()=>{i=0,o||(a=e()?r:a-1,a>0&&(i=t(s)))};return{invalidate:()=>{o&&=!1,a=r,i||=t(s)},stop:()=>{o=!0,i&&n(i),i=0},running:()=>i!==0}}function Jg(e,t,n){let r=null,i=0,a=()=>{i=0;let t=r;r=null,t!==null&&e(t)};return{push:e=>{r=e,i||=t(a)},flush:()=>{i&&n(i),a()},cancel:()=>{i&&n(i),i=0,r=null}}}function Yg(e,t=120){let n=!0,r=-1/0;return{changed:()=>void(n=!0),dragged:()=>{e()-r>=t&&(n=!0)},take:()=>n?(n=!1,r=e(),!0):!1}}function Xg(){let e=new Map,t=new Map,n=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n]));return{take(t,r){let i=e.get(t);if(i&&n(i.from,r))return e.delete(t),i.obj},keep(e,n,r){t.set(e,{from:n,obj:r})},sweep(n){for(let t of e.values())n(t.obj);e=t,t=new Map},clear(n){for(let t of e.values())n(t.obj);for(let e of t.values())n(e.obj);e=new Map,t=new Map}}}function Zg(){let e=new Set,t=0;return{get geometries(){return t},drop(n){n.traverse(n=>{if(n instanceof K||n instanceof bt||n instanceof Sn){n.geometry.dispose(),t++;for(let t of[n.material].flat())e.add(t)}})},note(t){e.add(t)},sweep(t,n){let r=new Set(n);t.traverse(e=>{let t=e.material;if(t)for(let e of[t].flat())r.add(e)});let i=0;for(let t of e)r.has(t)||(t.dispose(),i++);return e.clear(),i}}}var Qg={hover:0,snap:0,rebuild:0,draw:0},$g=e=>(Math.round(e*10)/10).toFixed(1),e_=e=>[...e].sort((e,t)=>e-t)[Math.floor(e.length/2)];function t_(e){let t=[e.built?`built ${e.built} shader${e.built===1?``:`s`}`:``,e.resized?`new size`:``].filter(Boolean);return t.length?` (${t.join(`, `)}: a one-off)`:``}function n_(e,t=Qg,n=null){let r=e.frameMs,i=r.length?r[r.length-1]:0,a=r.length?Math.max(...r):0,o=[`frame ${$g(i)} ms · worst ${$g(a)} ms of the last ${r.length} · ${e.pieces} pieces · ${e.pixelRatio}× ${e.quality}`,`spent: hover ${$g(t.hover)} · snap ${$g(t.snap)} · rebuild ${$g(t.rebuild)} · draw ${$g(t.draw)} ms${n?t_(n):``}`];if(!n)return o;let s=n.moving.length?` · moving: draw ${$g(e_(n.moving))} typical, ${$g(Math.max(...n.moving))} worst`:``;return o.push(`${n.calls} draw calls · ${n.triangles} triangles · ${n.lines} lines · ${n.width} × ${n.height} px · ${n.shaders} shaders${s}`),o}function r_(e,t,n,r=z){let i=null,a=!1;return{soon(){i||a||(i=r(()=>{i=null,a||e.compileAsync(t,n).catch(()=>void 0)}))},stop(){a=!0,i?.(),i=null}}}function i_(e){let t=null,n=n=>{if(!t?.obj||!t.rest)return;let r=t.obj.userData.U?t.obj:t.obj.children.find(e=>e.userData.U)??null,i=r?.userData.U,a=r?.userData.V;r&&i&&a&&(r.position.copy(t.rest).add(i.clone().multiplyScalar(n.u)).add(a.clone().multiplyScalar(n.v)),e.redraw())},r=()=>n({u:0,v:0});return{holding:()=>!!t,down(n){if(t)return!0;let r=e.under(n),i=r&&e.flatAt(r.target,r.q);if(!r||!i)return!1;let a=e.objectOf(i.id),o=a&&(a.userData.U?a:a.children.find(e=>e.userData.U)??null);return t={flat:i,target:r.target,from:r.q,at:{x:n.clientX,y:n.clientY},by:{u:0,v:0},obj:a,rest:o?o.position.clone():null,pressed:!0},!0},move(r){if(!t)return;let i=e.pointOn(r,t.target);if(!i)return;let a=e=>Math.round(e/Fd)*Fd;t.by={u:a(i.u-t.from.u),v:a(i.v-t.from.v)},n(t.by)},up(n,i){if(!t)return;if(t.pressed&&!Pf(n,i)){t.pressed=!1;return}let{flat:a,by:o}=t;r(),t=null,(Math.abs(o.u)>=.01||Math.abs(o.v)>=.01)&&e.run({name:`flat.move`,inputs:{roomId:e.roomId(),flatId:a.id,du:o.u,dv:o.v}})},cancel(){r(),t=null}}}function a_(e){let t=vf(e.store);return(0,Z.jsxs)(Z.Fragment,{children:[t&&(t.marker||t.guides.length>0||t.path||t.lit||t.carry||t.protractor||t.grips||t.square)&&(0,Z.jsxs)(`svg`,{className:`draw-hints`,"aria-hidden":`true`,children:[t.guides.map((e,t)=>(0,Z.jsx)(`line`,{x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2,className:`draw-guide`},t)),t.path&&t.path.pts.length>0&&(0,Z.jsxs)(Z.Fragment,{children:[t.path.closed?(0,Z.jsx)(`polygon`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape closed`}):(0,Z.jsx)(`polyline`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape`}),t.path.rubber&&(0,Z.jsx)(`line`,{x1:t.path.rubber.x1,y1:t.path.rubber.y1,x2:t.path.rubber.x2,y2:t.path.rubber.y2,stroke:t.path.rubber.color,className:`draw-rubber`}),t.path.pts.map((e,t)=>(0,Z.jsx)(`circle`,{cx:e.x,cy:e.y,r:t===0?4.5:3,className:t===0?`draw-start`:`draw-point`},t))]}),t.lit&&t.lit.pts.length>1&&(t.lit.closed?(0,Z.jsx)(`polygon`,{points:t.lit.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-lit closed`}):(0,Z.jsx)(`polyline`,{points:t.lit.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-lit`})),t.square&&(0,Z.jsx)(`polyline`,{points:t.square.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-square`}),t.carry&&(0,Z.jsx)(`line`,{x1:t.carry.x1,y1:t.carry.y1,x2:t.carry.x2,y2:t.carry.y2,stroke:t.carry.color,className:`draw-rubber`}),t.grips?.map((e,t)=>(0,Z.jsx)(`rect`,{x:e.x-5,y:e.y-5,width:10,height:10,className:e.on?`scale-grip on`:`scale-grip`},t)),t.protractor&&(0,Z.jsxs)(`g`,{className:`protractor`,children:[(0,Z.jsx)(`circle`,{cx:t.protractor.cx,cy:t.protractor.cy,r:46}),(0,Z.jsx)(`line`,{x1:t.protractor.cx-52,y1:t.protractor.cy,x2:t.protractor.cx+52,y2:t.protractor.cy}),(0,Z.jsx)(`line`,{x1:t.protractor.cx,y1:t.protractor.cy,x2:t.protractor.x2,y2:t.protractor.y2,className:`arm`})]}),t.marker&&(0,Z.jsx)(o_,{...t.marker})]}),t?.words&&!e.drafting&&t.mouse&&(0,Z.jsx)(`div`,{className:`draw-readout aim${e.docked?` docked`:``}`,style:e.docked?void 0:{left:t.mouse.x+16,top:t.mouse.y+16},children:t.words})]})}function o_(e){let{x:t,y:n,kind:r}=e;switch(r){case`corner`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-end`});case`origin`:return(0,Z.jsxs)(`g`,{className:`snap-origin`,children:[(0,Z.jsx)(`circle`,{cx:t,cy:n,r:7}),(0,Z.jsx)(`line`,{x1:t-11,y1:n,x2:t+11,y2:n}),(0,Z.jsx)(`line`,{x1:t,y1:n-11,x2:t,y2:n+11})]});case`midpoint`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-mid`});case`center`:return(0,Z.jsxs)(`g`,{className:`snap-center`,children:[(0,Z.jsx)(`circle`,{cx:t,cy:n,r:7}),(0,Z.jsx)(`line`,{x1:t-10,y1:n,x2:t+10,y2:n}),(0,Z.jsx)(`line`,{x1:t,y1:n-10,x2:t,y2:n+10})]});case`edge`:return(0,Z.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,className:`snap-edge`});case`middle`:return(0,Z.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,transform:`rotate(45 ${t} ${n})`,className:`snap-middle`});case`lined-up`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:4,className:`snap-lined`});default:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:3,className:`snap-step`})}}function s_(e){let t=vf(e.store);return t?(0,Z.jsxs)(`div`,{className:`draw-readout${e.docked?` docked`:``}`,style:e.docked?void 0:{left:t.mouse.x+16,top:t.mouse.y+16},...e.docked?{role:`button`,title:`Show the number pad`,onClick:Tm}:{},children:[(0,Z.jsx)(`div`,{children:jf(Of.on,t.text)}),t.sub&&(0,Z.jsx)(`div`,{className:`muted`,children:jf(Of.on,t.sub)}),e.docked&&(0,Z.jsx)(`span`,{className:`readout-pad`,"aria-hidden":`true`,children:`123`})]}):null}function c_(e){let t=null,n=null,i=null,a=``,o={x:60,y:60},s,c=!1,l,u=null,d=null,f=null,p=n=>{if(!t)return e.show(null,null);let r=i?hi(t.at,i,e.format):null,c=s??l,f=i?{a:t.at,b:i,...c?{color:Re[c].color}:{},...u?{square:{ref:u.ref,foot:u.foot}}:{}}:null,p=[s?ue(s):l?`along ${Re[l].name}`:``,u?.words??``,d===null?``:oe(d)].filter(Boolean).join(`, `);if(a)return e.show(f,{mouse:o,text:`${a}▏ Enter`,sub:n??[`a guide line that far`,s?ue(s):``].filter(Boolean).join(`, `)});let m=r?.sub||(t.plane?`click the other point, or type a distance for a guide line`:`click the other point`);e.show(f,{mouse:o,text:r?.text??`from here`,sub:n??(p||m)})},m=()=>{t=n=i=null,a=``,s=l=void 0,u=null,d=null,e.show(null,null)},h=(r,a)=>{if(!t)return;u=null,d=null;let o=s??(c?l:void 0);if(o)c&&a?(i=be(t.at,o,a.at),u={ref:a.at,foot:i,words:Ve(a.snap)}):i=(e.sight?v(t.at,o,e.sight(r)):null)??(a?be(t.at,o,a.at):i);else{if(c&&t.plane&&t.on){let a=t.plane.under(r),o=e.steps?.()??[];if(a&&o.length){let e=se(t.on,a,o);i=t.plane.toRoom(e.p),d=e.deg,n=e.p;return}}i=a?.at??i}},g=n=>{n!==c&&(c=n,l=n&&!s&&t&&i?r(t.at,i)??void 0:void 0,t&&!_&&f&&(h(f,e.spot(f)),p()))},_=!1;return{reset:m,move(r){if(o=e.mouse(r),_)return;f=r,r.shiftKey!==void 0&&!!r.shiftKey!==c&&g(!!r.shiftKey);let i=e.spot(r);if(!t)return e.show(null,i?{mouse:o,text:`Click to measure from here`}:null);n=t.plane?.under(r)??n,h(r,i),p()},keyUp(e){e.key===`Shift`&&g(!1)},click(r){o=e.mouse(r);let c=e.spot(r);if(c){if(!t||_)return _=!1,t=c,n=i=null,a=``,s=l=void 0,u=null,d=null,p();f=r,h(r,c),i??=c.at,_=!0,a=``,p()}},key(r){if(!t||r.ctrlKey||r.metaKey||r.altKey)return!1;let o=r.target;if(o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.isContentEditable))return!1;let c=()=>(r.preventDefault(),r.stopPropagation(),!0);if(r.key===`Escape`)return _=!1,m(),c();if(r.key===`Shift`)return g(!0),!1;if(_)return!1;let v=k(r.key,s);if(v)return s=v.lock,l=void 0,f&&h(f,e.spot(f)),p(),c();if(r.key===`Enter`&&!a.trim()&&i&&(s||u||d!==null))return _=!0,p(),c();if(!t.plane||!t.on)return!1;if(r.key===`Backspace`)return a=a.slice(0,-1),p(),c();if(r.key===`Enter`){if(!a.trim())return!1;let r=/^\s*-/.test(a),o=e.read(a.replace(/^\s*-/,``));if(!o.ok||!(o.mm>0))return p(o.ok?`How far?`:o.error),c();if(s){let e=t.on,r=t.plane.toRoom,a=r(e),o=Pe(s),l=e=>(e.x-a.x)*o.x+(e.y-a.y)*o.y+(e.z-a.z)*o.z,u=l(r({u:e.u+1,v:e.v})),d=l(r({u:e.u,v:e.v+1}));if(Math.abs(u)<1e-6&&Math.abs(d)<1e-6)return p(`${Re[s].name} comes straight out of this face: let go of it (↓) for a guide line here`),c();let f=i&&Math.sign(l(i))||1;n={u:e.u+u*f,v:e.v+d*f}}let{line:l}=Ei(t.on,n,r?-o.mm:o.mm,t.plane.face);return e.run({name:`guide.add`,inputs:{roomId:e.roomId(),a:t.plane.toRoom(l.a),b:t.plane.toRoom(l.b)}}),m(),c()}return r.key.length===1&&(Wf(r)||(a?/^[\d.,/ "'\-+()*mcin]$/.test(r.key):/^[\d.\-]$/.test(r.key)))?(a+=r.key,p(),c()):!1}}}var l_=.05;function u_(e,t){let n=t.flatMap(e=>e.kind===`push`&&e.by<0?[{axis:e.axis,block:ei(e)}]:e.kind===`solid`&&e.op===`subtract`?e.pieces.flatMap(pr).map(e=>({axis:`z`,block:e})):[]);if(n.length===0)return e.faces.map(()=>null);let r=e.box;return e.faces.map(e=>{let t=e.normal,i=e.box;if(t.x>.999&&i.x1>r.x1-l_||t.x<-.999&&i.x0<r.x0+l_||t.y>.999&&i.y1>r.y1-l_||t.y<-.999&&i.y0<r.y0+l_||t.z>.999&&i.z1>r.z1-l_||t.z<-.999&&i.z0<r.z0+l_)return null;let a=n.find(e=>i.x0>=e.block.x0-l_&&i.x1<=e.block.x1+l_&&i.y0>=e.block.y0-l_&&i.y1<=e.block.y1+l_&&i.z0>=e.block.z0-l_&&i.z1<=e.block.z1+l_);return a?Math.abs(t[a.axis])>.5?`floor`:`wall`:null})}var d_={floor:.7,wall:.52},f_=new WeakMap,p_=new WeakMap;function m_(e,t,n){let r=u_(e,t);if(!r.some(Boolean))return null;let i=n.getAttribute(`position`),a=new Float32Array(i.count*3).fill(1),o=[];for(let t=0;t<e.faceOf.length;t++){let n=r[e.faceOf[t]];n&&(a.fill(d_[n],t*9,t*9+9),o.push(t))}let s=new q(pd(e,i.array,o,20),3);return{color:new q(a,3),edges:s}}function h_(e,t,n,r){if(r===`Wire`)return;let i=e.children.find(e=>e instanceof K);if(!i)return;let a=i.geometry,o=p_.get(t);if(o===void 0&&p_.set(t,o=m_(t,n,a)),!o)return;a.setAttribute(`color`,o.color);let s=i.material,c=f_.get(s);c||(c=s.clone(),c.vertexColors=!0,f_.set(s,c)),i.material=c;let l=new Wt;l.setAttribute(`position`,o.edges);let u=new yt(l,new wt({color:2760984}));u.position.copy(i.position),u.userData.pocketEdges=!0,u.raycast=()=>{},e.add(u)}function g_(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function __(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Q(e,t,n){t=Math.max(1,Math.round(t)),n=Math.max(1,Math.round(n));let r=__(e),i=new Float32Array(t*n);for(let e=0;e<i.length;e++)i[e]=r();return(e,r)=>{let a=(e-Math.floor(e))*t,o=(r-Math.floor(r))*n,s=Math.floor(a)%t,c=Math.floor(o)%n,l=(s+1)%t,u=(c+1)%n,d=a-Math.floor(a),f=o-Math.floor(o);d=d*d*(3-2*d),f=f*f*(3-2*f);let p=i[c*t+s]+(i[c*t+l]-i[c*t+s])*d;return p+(i[u*t+s]+(i[u*t+l]-i[u*t+s])*d-p)*f}}var v_=304.8,y_=609.6,b_=152.4,x_=.86,S_=[0,0,1,1,2,2],C_=[[/front/,4],[/back/,5],[/top/,2],[/bottom/,3],[/left(?!.*front)/,1],[/right(?!.*front)/,0]];function w_(e){let t=new Set;for(let n of e){if(/all/.test(n))return[0,1,2,3,4,5];for(let[e,r]of C_)e.test(n.toLowerCase())&&t.add(r)}return[...t]}function T_(e,t){if(!t)return null;let n=null;for(let r=0;r<3;r++)Math.abs(e[r]-t)<1.5&&(n===null||e[r]<e[n])&&(n=r);return n}var E_={u:0,v:0,tone:1};function D_(e){let t=__(g_(e));return{u:t(),v:t(),tone:.95+.09*t()}}function O_(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`uv`),a=n.own??E_,o=t[0]>=t[1]&&t[0]>=t[2]?0:t[1]>=t[2]?1:2,s=new Float32Array(r.count*3),c=[];for(let e=0;e<6;e++){let l=S_[e],u=n.thin!==null&&l!==n.thin&&!!n.banded?.includes(e),d=n.solid&&l===o?`end`:!n.solid&&n.edges&&n.thin!==null&&l!==n.thin&&!u?`edge`:`face`;c.push(d);for(let o=0;o<4;o++){let c=e*4+o,f=e=>(e===0?r.getX(c):e===1?r.getY(c):r.getZ(c))+t[e]/2;if(d===`edge`){let e=[0,1,2].find(e=>e!==l&&e!==n.thin);i.setXY(c,f(e)/v_+a.u,Math.min(1,Math.max(0,f(n.thin)/t[n.thin])))}else if(d===`end`){let[e,t]=[0,1,2].filter(e=>e!==l);i.setXY(c,f(e)/b_,f(t)/b_)}else i.setXY(c,i.getX(c)+a.u,i.getY(c)+a.v);let p=a.tone*(u?x_:1);s.set([p,p,p],c*3)}}return i.needsUpdate=!0,e.setAttribute(`color`,new q(s,3)),k_(e,c)}function k_(e,t){let n=[`face`,`edge`,`end`].filter(e=>t.includes(e)),r=e.getIndex(),i=Array.from(r.array),a=[];return e.clearGroups(),n.forEach((r,o)=>{let s=a.length;for(let e=0;e<6;e++)t[e]===r&&a.push(...i.slice(e*6,e*6+6));n.length>1&&e.addGroup(s,a.length-s,o)}),r.set(a),r.needsUpdate=!0,n}function A_(e){let t=[],[n,r,i]=[new G,new G,new G];for(let a=0;a+2<e.count;a+=3){n.fromBufferAttribute(e,a),r.fromBufferAttribute(e,a+1).sub(n),i.fromBufferAttribute(e,a+2).sub(n);let o=r.cross(i),s=o.length();if(!s)continue;o.divideScalar(s);let c=t.find(e=>Math.abs(e.n.dot(o))>.98);c?c.area+=s:t.push({n:o.clone(),area:s})}return t.reduce((e,t)=>t.area>e.area?t:e,{n:new G(0,0,1),area:0}).n}function j_(e,t,n,r=E_){let i=e.getAttribute(`position`),a=new Float32Array(i.count*2),o=new Float32Array(i.count*3).fill(r.tone),s=[],c=A_(i),l=t??0,u=e=>Math.abs(e.length()-l)<l*.2;for(let e=0;e+5<i.count;e+=6){let[o,d,f]=[0,1,2].map(t=>new G().fromBufferAttribute(i,e+t)),p=d.clone().sub(o),m=f.clone().sub(d),h=n&&l>0&&Math.abs(p.clone().cross(m).normalize().dot(c))<.9&&(u(p)||u(m)),[g,_]=(h?!u(p)||u(m)&&p.length()>=m.length():p.length()>=m.length())?[p,m]:[m,p],v=g.clone().normalize(),y=_.clone().addScaledVector(v,-_.dot(v)).normalize();s.push(h?`edge`:`face`);let b=Array.from({length:6},(t,n)=>new G().fromBufferAttribute(i,e+n)),x=Math.min(...b.map(e=>e.dot(y)));b.forEach((n,i)=>{h?a.set([n.dot(v)/v_+r.u,(n.dot(y)-x)/(t||1)],(e+i)*2):a.set([n.dot(y)/v_+r.u,n.dot(v)/y_+r.v],(e+i)*2)})}e.setAttribute(`uv`,new q(a,2)),e.setAttribute(`color`,new q(o,3));let d=[`face`,`edge`].filter(e=>s.includes(e));if(d.length>1){let t=e.getAttribute(`normal`),n=d.flatMap(e=>s.flatMap((t,n)=>t===e?[n]:[]));for(let r of[i,t,e.getAttribute(`uv`)]){let e=Float32Array.from(r.array),t=r.itemSize*6;n.forEach((n,i)=>r.array.set(e.subarray(n*t,n*t+t),i*t)),r.needsUpdate=!0}e.clearGroups();let r=0;d.forEach((t,n)=>{let i=s.filter(e=>e===t).length*6;e.addGroup(r,i,n),r+=i})}return d.length?d:[`face`]}function M_(e,t,n){let r={w:e,h:t,color:new Uint8Array(e*t*4),height:new Float32Array(e*t),rough:new Float32Array(e*t)};for(let i=0;i<t;i++)for(let a=0;a<e;a++){let o=i*e+a,s=n((a+.5)/e,(i+.5)/t);r.color[o*4]=N_(s.color[0]),r.color[o*4+1]=N_(s.color[1]),r.color[o*4+2]=N_(s.color[2]),r.color[o*4+3]=255,r.height[o]=s.height??.5,r.rough[o]=s.rough}return r}var N_=e=>e<0?0:e>255?255:Math.round(e),P_=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],F_=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function I_(e,t,n){let r=new Float32Array(t/2*(n/2));for(let i=0;i<n/2;i++)for(let n=0;n<t/2;n++)r[t/2*i+n]=(e[2*i*t+2*n]+e[2*i*t+2*n+1]+e[(2*i+1)*t+2*n]+e[(2*i+1)*t+2*n+1])/4;return r}function L_(e,t,n,r){let i=new Uint8Array(t*n*4),a=(r,i)=>e[(i+n)%n*t+(r+t)%t];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let o=-(a(n+1,e)-a(n-1,e))*r,s=-(a(n,e+1)-a(n,e-1))*r,c=Math.hypot(o,s,1),l=(e*t+n)*4;i[l]=N_((o/c*.5+.5)*255),i[l+1]=N_((s/c*.5+.5)*255),i[l+2]=N_((1/c*.5+.5)*255),i[l+3]=255}return i}function R_(e,t,n){let r=new Uint8Array(t*n*4);for(let i=0;i<t*n;i++){let t=N_(e[i]*255);r.set([t,t,t,255],i*4)}return r}var z_={birch:{light:[226,200,158],dark:[194,158,112],rings:6,figure:5,pores:.18,fleck:0},maple:{light:[228,202,162],dark:[199,164,118],rings:13,figure:1.6,pores:.08,fleck:.5},oak:{light:[196,160,116],dark:[145,108,70],rings:16,figure:2.5,pores:.9,fleck:.6},"white oak":{light:[190,164,126],dark:[140,114,82],rings:18,figure:2,pores:.75,fleck:.8},walnut:{light:[122,88,62],dark:[70,48,34],rings:11,figure:4,pores:.35,fleck:0},cherry:{light:[184,120,82],dark:[142,84,54],rings:12,figure:2.2,pores:.12,fleck:.15},mahogany:{light:[146,78,52],dark:[102,50,34],rings:14,figure:1.2,pores:.55,fleck:.2},ash:{light:[208,186,152],dark:[156,128,94],rings:12,figure:3,pores:.8,fleck:0},teak:{light:[172,122,72],dark:[108,74,42],rings:14,figure:2.4,pores:.45,fleck:0},pine:{light:[228,196,144],dark:[178,122,72],rings:9,figure:3,pores:0,fleck:0}},B_=e=>{let t=e-Math.floor(e);return t<.72?(t/.72)**3*.75:Math.max(0,1-(t-.72)/.1)*.75};function V_(e,t,n,r,i={}){let a=Q(e^1,3,2),o=Q(e^2,9,5),s=Q(e^3,7,3),c=Q(e^4,4,3),l=Q(e^5,96,24),u=Q(e^6,180,70),d=Q(e^7,60,260),f=i.rough??.6,p=Q(e^8,3,1);return M_(n,r,(e,n)=>{let r=i.rotary?.25+1.5*p(e,n):1,m=e*t.rings+t.figure*r*a(e,n)+.45*o(e,n),h=B_(m)*(.45+1.1*s(e,n)),g=P_(t.light,t.dark,Math.min(1,h*.85));g=F_(g,.94+.12*c(e,n)+.06*(l(e,n)-.5));let _=u(e,n),v=m-Math.floor(m)<.3?.06:0,y=.84-.08*t.pores-v*t.pores,b=t.pores>0&&_>y?t.pores*Math.min(1,(_-y)*7):0;b&&(g=F_(g,1-.24*b));let x=d(e,n),S=t.fleck>0&&x>.83?t.fleck*Math.min(1,(x-.83)*9):0;return S&&(g=P_(g,[255,238,206],.28*S)),{color:g,height:.6-.22*h-.45*b,rough:f+.25*b+.05*h-.08*S}})}function H_(e,t,n,r){let i=Q(e^11,6,6),a=Q(e^12,110,110),o=Q(e^13,60,60),s=__(e^14),c=-.25-.3*s(),l=-.2-.3*s(),u=t.rings*2.6;return M_(n,r,(e,n)=>{let r=B_((Math.hypot(e-c,n-l)+.035*i(e,n))*u),s=F_(P_(t.light,t.dark,Math.min(1,r)),.82+.1*o(e,n)),d=a(e,n),f=d>.78?(.3+.7*t.pores)*Math.min(1,(d-.78)*7):0;return s=F_(s,1-.4*f),{color:s,height:.55-.2*r-.35*f,rough:.82}})}function U_(e){return Math.max(3,Math.round(e/25.4*8)*2+1)}function W_(e,t,n,r,i){let a=Q(e^21,8,3),o=Q(e^22,128,i),s=Q(e^23,12,t*4),c=__(e^24),l=Array.from({length:2},()=>({u:c(),ply:1+Math.floor(c()*Math.max(1,t-2)),len:.005+.012*c()}));return M_(r,i,(e,r)=>{let i=Math.min(.9999,Math.max(0,r+(a(e,r)-.5)*.25*Math.sin(Math.PI*r)/t)),c=Math.floor(i*t),u=i*t-c,d=c%2==1,f=d?F_(P_(n.dark,[128,92,60],.45),.86+.28*o(e,r)):F_(n.light,.95+.14*(s(e,r)-.5)),p=u<.1&&c>0||u>.9&&c<t-1;p&&(f=[104,76,52]);let m=l.some(t=>t.ply===c&&Math.abs(e-t.u)<t.len&&u>.18&&u<.82);return m&&(f=[58,40,28]),{color:f,height:m?.1:p?.35:d?.45:.6,rough:d?.85:.72}})}function G_(e,t,n){return V_(e,{light:[202,154,114],dark:[170,120,86],rings:26,figure:.5,pores:.7,fleck:0},t,n,{rough:.72})}function K_(e,t=e){let n=`${e} ${t}`.toLowerCase();return!e&&!t?null:/bending/.test(n)?`bending`:/kerf/.test(n)?`mdf`:/melamine/.test(n)?`melamine`:/hardboard|masonite/.test(n)?`hardboard`:/mdf/.test(n)?`mdf`:/ply/.test(n)?/prefinished|\buv\b/.test(n)?`ply-uv`:`ply`:/crown|moulding|molding/.test(n)?null:/hardwood|solid|lumber|pine|poplar|maple|oak|walnut|cherry|mahogany|ash|teak|wood|\d×\d/.test(n)?`solid`:null}function q_(e){let t=e.toLowerCase();return/pine|2×4|2x4|lumber/.test(t)?`pine`:/white oak/.test(t)?`white oak`:Object.keys(z_).find(e=>e!==`birch`&&RegExp(`\\b${e}\\b`).test(t))??`maple`}function J_(e,t,n){let r=t||e,i=(e,t={})=>({family:e,seed:r,...t});switch(e){case`ply`:return{face:i(`ply`),edge:i(`ply-edge`,{plies:U_(n)})};case`ply-uv`:return{face:i(`ply-uv`),edge:i(`ply-uv-edge`,{plies:U_(n)})};case`bending`:return{face:i(`bending`),edge:i(`ply-edge`,{plies:3,species:`cherry`})};case`mdf`:return{face:i(`mdf`),edge:i(`mdf-edge`)};case`melamine`:return{face:i(`melamine`),edge:i(`mdf-edge`)};case`hardboard`:return{face:i(`hardboard`),edge:i(`mdf-edge`)};case`solid`:{let e=q_(t);return{face:i(`solid`,{species:e}),end:i(`end`,{species:e})}}}}var Y_=e=>/^(rib|ring|liner|chimney|back-solid|nailer|cleat)/.test(e),X_=[184,158,119];function Z_(e,t,n){return tv(e,X_,t,n,{dust:.13,fibre:.2,rough:.8})}function Q_(e,t,n){return tv(e,[154,128,94],t,n,{dust:.22,fibre:.14,rough:.92})}function $_(e,t,n){let r=Q(e^33,t/4,n/4);return M_(t,n,(e,t)=>({color:F_([238,237,233],.99+.02*r(e,t)),height:.5+.1*(r(e,t)-.5),rough:.35}))}function ev(e,t,n){return tv(e,[128,96,66],t,n,{dust:.16,fibre:.12,rough:.55})}function tv(e,t,n,r,i){let a=Q(e^31,Math.round(n/2),Math.round(r/2)),o=Q(e^32,Math.round(n/3),Math.round(r/10)),s=Q(e^34,5,8);return M_(n,r,(e,n)=>{let r=a(e,n)-.5,c=o(e,n),l=c>.76?(c-.76)*2.4:0;return{color:F_(t,1+i.dust*r-i.fibre*l+.05*(s(e,n)-.5)),height:.5+.35*r-.2*l,rough:i.rough}})}function nv(e,t){let n=Q(e^41,t/8,t/8),r=Q(e^42,t/3,t/3);return M_(t,t,(e,t)=>({color:[255,255,255],height:.5+.35*(n(e,t)-.5)+.08*(r(e,t)-.5),rough:.46}))}function rv(e,t){let n=Q(e^51,3,t/2),r=Q(e^52,2,t/9);return M_(t,t,(e,t)=>{let i=n(e,t)-.5,a=r(e,t)-.5;return{color:F_([196,200,204],1+.07*i+.05*a),height:.5+.12*i,rough:.34+.22*i+.1*a}})}function iv(e,t){let n=Q(e^61,6,6),r=Q(e^62,t/3,t/3),i=Q(e^63,t/6,t/6);return M_(t,t,(e,t)=>{let a=F_([140,144,148],.92+.16*n(e,t)),o=r(e,t);return o>.72&&(a=P_(a,[226,228,230],(o-.72)*1.8)),o<.24&&(a=P_(a,[58,62,68],(.24-o)*1.8)),i(e,t)>.82&&(a=P_(a,[236,234,228],.25)),{color:a,height:.5,rough:.28+.1*o}})}var av=1422.4;function ov(e,t){let n=__(e^71),r=Array.from({length:8},()=>({start:n(),split:.35+.3*n(),tone:[.93+.12*n(),.93+.12*n()]})),i=Q(e^72,96,6),a=Q(e^73,8,4);return M_(t,t,(e,t)=>{let n=Math.min(7,Math.floor(e*8)),o=r[n],s=t+o.start-Math.floor(t+o.start),c=s<o.split?0:1,l=e*8-n<.025||Math.abs(s-o.split)<.003||s<.003,u=i(e+.02*a(e,t),t+c*.37),d=F_([202,188,164],o.tone[c]*(.96+.1*(u-.5)));return l&&(d=F_(d,.72)),{color:d,height:l?.2:.5+.08*(u-.5),rough:l?.85:.62}})}function sv(e,t){let n=Q(e^81,t/5,t/5),r=Q(e^82,4,4);return M_(t,t,(e,t)=>({color:F_([244,241,236],.985+.025*r(e,t)+.012*(n(e,t)-.5)),height:.5+.4*(n(e,t)-.5),rough:.92}))}var cv={ply:{roughness:.62,metalness:0,bump:1.4},"ply-uv":{roughness:.38,metalness:0,bump:.8},"ply-edge":{roughness:.76,metalness:0,bump:1.6},"ply-uv-edge":{roughness:.72,metalness:0,bump:1.6},mdf:{roughness:.8,metalness:0,bump:.8},"mdf-edge":{roughness:.92,metalness:0,bump:1},solid:{roughness:.5,metalness:0,bump:1.4},end:{roughness:.82,metalness:0,bump:1.4},bending:{roughness:.72,metalness:0,bump:1.4},melamine:{roughness:.35,metalness:0,bump:.5},hardboard:{roughness:.55,metalness:0,bump:.6},paint:{roughness:.46,metalness:0,bump:1.1},stainless:{roughness:.34,metalness:.82,bump:.4},counter:{roughness:.3,metalness:0,bump:0},floor:{roughness:.62,metalness:0,bump:1.2},wall:{roughness:.92,metalness:0,bump:.9}},lv=e=>cv[e];function uv(e,t){let n=t?1:2;return e===`ply`||e===`ply-uv`||e===`solid`||e===`bending`||e===`mdf`||e===`hardboard`?[512/n,1024/n]:e===`ply-edge`||e===`ply-uv-edge`?[256/n,128/n]:e===`mdf-edge`?[256/n,64/n]:e===`melamine`?[128/n,256/n]:e===`end`||e===`wall`||e===`paint`?[256/n,256/n]:[512/n,512/n]}var dv=e=>{for(let t=0;t<e.color.length;t+=4)e.color[t+1]=Math.round(e.color[t+1]*.965),e.color[t+2]=Math.round(e.color[t+2]*.9);return e};function fv(e,t){let[n,r]=uv(e.family,t),i=g_(`${e.family}|${e.seed}`),a=z_[e.species??(e.family===`solid`||e.family===`end`?`maple`:`birch`)];switch(e.family){case`ply`:return V_(i,a,n,r,{rotary:!0});case`ply-uv`:return dv(V_(i,a,n,r,{rotary:!0,rough:.36}));case`ply-edge`:return W_(i,e.plies??13,a,n,r);case`ply-uv-edge`:return dv(W_(i,e.plies??13,a,n,r));case`solid`:return V_(i,a,n,r,{rough:.48});case`end`:return H_(i,a,n,r);case`bending`:return G_(i,n,r);case`mdf`:return Z_(i,n,r);case`mdf-edge`:return Q_(i,n,r);case`melamine`:return $_(i,n,r);case`hardboard`:return ev(i,n,r);case`paint`:return nv(i,n);case`stainless`:return rv(i,n);case`counter`:return iv(i,n);case`floor`:return ov(i,n);case`wall`:return sv(i,n)}}var pv=new Map,mv=(e,t)=>`${e.family}|${e.seed}|${e.species??``}|${e.plies??``}|${t.fine?`fine`:`coarse`}`;function hv(e,t,n,r,i){let a=new wn(e,t,n,vn);return a.wrapS=a.wrapT=Gt,a.magFilter=Et,a.minFilter=ot,a.generateMipmaps=!0,a.anisotropy=r.anisotropy,a.colorSpace=i?Jt:``,a.needsUpdate=!0,a}function gv(e,t){let n=mv(e,t),r=pv.get(n);if(r)return r;let i=fv(e,t.fine),a=cv[e.family],o=e.family===`paint`?null:hv(i.color,i.w,i.h,t,!0),s=null,c=null;if(t.fine){let e=i.w>=256&&i.h>=128,[n,r]=e?[i.w/2,i.h/2]:[i.w,i.h],o=e?I_(i.height,i.w,i.h):i.height,l=e?I_(i.rough,i.w,i.h):i.rough;a.bump&&(s=hv(L_(o,n,r,a.bump),n,r,t,!1)),c=hv(R_(l,n,r),n,r,t,!1)}let l={map:o,normalMap:s,roughnessMap:c};return pv.set(n,l),l}function _v(){for(let e of pv.values())for(let t of[e.map,e.normalMap,e.roughnessMap])t?.dispose();pv.clear()}function vv(e,t,n={}){let r=gv(e,t),i=cv[e.family],a=new gn({color:n.color??16777215,roughness:r.roughnessMap?1:i.roughness,metalness:i.metalness,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexColors:!!n.vertex});return r.map&&(a.map=r.map),r.roughnessMap&&(a.roughnessMap=r.roughnessMap),r.normalMap&&(a.normalMap=r.normalMap,a.normalScale.set(.6,.6)),a}var yv=15921386,bv=19.05,xv=(e,t,n=16777215)=>({key:`tex:${e.family}:${e.seed}:${e.species??``}:${e.plies??``}:${n}`,make:()=>vv(e,t.detail,{color:n,vertex:!0})}),Sv=(e,t)=>({face:xv({family:`paint`,seed:`paint`},e,t),thickness:null,solid:!1,banded:[],vary:!1}),Cv=e=>({face:e,thickness:null,solid:!1,banded:[],vary:!1});function wv(e,t,n,r,i,a=16777215){let o=J_(t,n,r);return{face:xv(o.face,e,a),...o.edge?{edge:xv(o.edge,e,a)}:{},...o.end?{end:xv(o.end,e,a)}:{},thickness:r,solid:t===`solid`,banded:i,vary:!0}}function Tv(e,t,n,r){let i=K_(n.materialId,n.tags.material),a=q_(t.name),o=n.group===`door`||n.group===`drawer-front`,s={key:`tex:wood:${t.name}`,make:()=>new gn({color:new Yt(t.clearCoat),map:e.scan(t),roughness:.45,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexColors:!0})},c=i===`solid`,l=!o&&(i===`ply`||i===`ply-uv`);return{face:s,...c?{end:xv({family:`end`,seed:t.name,species:a},e)}:{},...l?{edge:xv(J_(i,n.materialId,n.thickness).edge,e,t.clearCoat)}:{},thickness:n.thickness,solid:c,banded:r,vary:!0}}function Ev(e,t,n,r){if(e.kind===`wall`)return Cv(xv({family:`wall`,seed:`wall`},r));if(e.kind===`counter`)return Cv(xv({family:`counter`,seed:`counter`},r));if(e.kind===`shape`)return e.group===`soffit`?Cv(xv({family:`wall`,seed:`soffit`},r,16051939)):e.group===`beam`?wv(r,`solid`,`white oak beam`,bv,[]):e.group===`pipe`?Cv({key:`copper`,make:()=>new gn({color:12614218,metalness:.9,roughness:.35,side:2,vertexColors:!0})}):null;if(e.kind!==`part`)return null;let i=t?.group??e.group??``;if(i===`appliance`)return Cv(xv({family:`stainless`,seed:`stainless`},r));if(n?.kind===`paint`)return Sv(r,n.hex);let a=w_(t?.banding?.flatMap(e=>e.edges)??[]);if(n?.kind===`wood`&&t)return Tv(r,n.wood,t,a);let o=t?K_(t.materialId,t.tags.material):null,s=t?.thickness??bv;return(i===`door`||i===`drawer-front`)&&o!==`solid`||i===`hood`&&!(t&&Y_(t.role))?Sv(r,yv):i===`trim`?wv(r,`solid`,`maple trim`,bv,[]):i===`toe-kick`?wv(r,o??`ply`,t?.materialId??`toe-kick`,s,a,9205344):o?wv(r,o,t.materialId,s,a):i===`cabinet-box`||i===`drawer-box`?wv(r,`ply`,t?.materialId??i,s,a):i===`face-frame`||i===`filler`?wv(r,`solid`,t?.materialId??`maple`,s,a):null}function Dv(e,t,n,r,i,a){let o=n.vary&&i&&!a?D_(i):E_,s=e.geometry,c=s instanceof on?O_(s,t,{thin:T_(t,n.thickness),solid:n.solid,banded:n.banded,edges:!!n.edge,own:o}):j_(s,n.thickness,!!n.edge,o),l=e=>r((e===`edge`?n.edge:e===`end`?n.end:void 0)??n.face);e.material=c.length===1?l(c[0]):c.map(l)}var Ov=304.8,kv=609.6,Av=.82,jv=11901812,Mv=14205596,Nv=new Map(L.map(e=>[qe(e),e.hex])),Pv=new Map(Ye.map(e=>[e.name,e])),Fv=[`x`,`y`,`z`],Iv=e=>Fv.reduce((t,n)=>Math.abs(e[n])>Math.abs(e[t])?n:t,`x`);function Lv(e,t){let n=Rn(t),r=Fn(t).map(e=>e.axis),i=new Float32Array(e.faceOf.length*6);for(let t=0;t<e.faceOf.length;t++){let a=e.faces[e.faceOf[t]].normal,o=Iv(a),s=n===o?r.find(e=>e!==o):n,c=Fv.find(e=>e!==o&&e!==s);[0,2,1].forEach((n,r)=>{let a=e.triangles[t*3+n],o=t=>e.positions[a*3+Fv.indexOf(t)];i[(t*3+r)*2]=o(c)/Ov,i[(t*3+r)*2+1]=o(s)/kv})}return i}function Rv(e,t){if(!t)return null;let n=K_(t.id,t.name);if(!n)return null;let r=Fn(e).reduce((e,t)=>t.size<e.size?t:e),i=Math.abs(r.size-t.thickness)<1.5?r.axis:null,a=J_(n,t.id,t.thickness);return e.finish?.wood&&a.end&&(a.end={family:`end`,seed:e.finish.wood,species:q_(e.finish.wood)}),{boards:a,thin:i,grain:Rn(e),plies:n===`ply`||n===`ply-uv`,thickness:r.size}}function zv(e,t,n){return e.boards.end?t===e.grain?`end`:null:!e.boards.edge||!e.thin||t===e.thin||n&&!e.plies?null:`edge`}function Bv(e,t,n,r){let i=n.thin?Fv.indexOf(n.thin):0,a=1/0;for(let e=i;e<t.positions.length;e+=3)a=Math.min(a,t.positions[e]);for(let i=0;i<t.faceOf.length;i++){let o=r[t.faceOf[i]];if(!o)continue;let s=Iv(t.faces[t.faceOf[i]].normal),[c,l]=Fv.filter(e=>e!==s);[0,2,1].forEach((r,s)=>{let u=t.triangles[i*3+r],d=e=>t.positions[u*3+Fv.indexOf(e)],f=(i*3+s)*2;o===`end`?e.set([d(c)/152.4,d(l)/152.4],f):e.set([d(c===n.thin?l:c)/Ov,(d(n.thin)-a)/n.thickness],f)})}}function Vv(e,t){return e?.wood&&Pv.has(e.wood)?{color:Pv.get(e.wood).clearCoat,wood:Pv.get(e.wood)}:e?.paint&&Nv.has(e.paint)?{color:Nv.get(e.paint)}:t?{color:/mdf/i.test(t.name)?jv:Mv}:null}function Hv(e,t,n,r,i,a,o){if(r!==`Textured`&&r!==`Colored`)return;let s=n.material?i?.get(n.material):void 0;if(!n.finish&&!s&&!n.faces)return;let c=e.children.find(e=>e instanceof K);if(!c)return;let l=c.geometry,u=c.material,d=o&&r===`Textured`?Rv(n,s):null,f=Vv(n.finish,s);d&&f&&!f.wood&&!n.finish?.paint&&(f={color:16777215,spec:d.boards.face}),o&&r===`Textured`&&f&&n.finish?.paint&&(f={...f,spec:{family:`paint`,seed:`paint`}});let p=[],m=new Map,h=(e,t,n)=>{let i=m.get(e);if(i!==void 0)return i;let s=u.clone();if(t&&(s.color=new Yt(t.color),s.map=t.wood&&r===`Textured`?a(t.wood):null,t.wood&&r===`Colored`&&(s.color=new Yt(t.wood.swatch)),t.spec&&o)){let e=gv(t.spec,o);s.map=e.map,s.normalMap=e.normalMap,s.roughnessMap=e.roughnessMap,s.roughness=e.roughnessMap?1:lv(t.spec.family).roughness}return n&&s.color.multiplyScalar(Av),t?.wood&&(s.roughness=.5),p.push(s),m.set(e,p.length-1),p.length-1};d&&h(`shape`,f,!1);let g=[],_=t.faces.map((e,t)=>{let r=Ir(e),i=r?Vn(n,r.axis,r.side,r.at):null,a=i?n.faces?.[i]:void 0;if(g[t]=d&&!a&&!n.finish?.paint?zv(d,Iv(e.normal),!!n.finish?.wood):null,g[t])return h(g[t],{color:16777215,spec:g[t]===`end`?d.boards.end:d.boards.edge},!1);if(!a)return h(`shape`,f,!1);let o=Vv(a,void 0)??f;return h(`${i}`,o,!!a.band)}),v=Lv(t,n);d&&Bv(v,t,d,g),l.setAttribute(`uv`,new q(v,2)),l.clearGroups();let y=0;for(let e=1;e<=t.faceOf.length;e++)e<t.faceOf.length&&_[t.faceOf[e]]===_[t.faceOf[y]]||(l.addGroup(y*3,(e-y)*3,_[t.faceOf[y]]),y=e);c.material=p}function Uv(e){let t=e.scenes.filter(t=>t.roomId===e.roomId),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(``),o=()=>{if(n===`new`){let t=e.view();t&&e.run({name:`scene.add`,inputs:{roomId:e.roomId,eye:t.eye,target:t.target,...t.hideRoom?{hideRoom:!0}:{},...t.section?{section:t.section}:{},...i.trim()?{name:i}:{}}})}else n&&i.trim()&&i.trim()!==t.find(e=>e.id===n)?.name&&e.run({name:`scene.rename`,inputs:{sceneId:n,name:i}});r(null)},s=(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`View name`,placeholder:`Front`,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`&&o(),e.key===`Escape`&&r(null)},onBlur:()=>r(null)});return(0,Z.jsxs)(`div`,{className:`scene-bar`,role:`toolbar`,"aria-label":`Saved views`,children:[t.map(t=>n===t.id?(0,Z.jsx)(`span`,{children:s},t.id):(0,Z.jsxs)(`span`,{className:`scene-chip`,children:[(0,Z.jsx)(`button`,{onClick:()=>e.go(t),onDoubleClick:()=>(r(t.id),a(t.name)),title:`Go to ${t.name} (double-click to rename)`,children:t.name}),(0,Z.jsx)(`button`,{className:`scene-drop`,onClick:()=>e.run({name:`scene.remove`,inputs:{sceneId:t.id}}),title:`Take away ${t.name}`,"aria-label":`Take away ${t.name}`,children:(0,Z.jsx)(B,{name:`close`,size:14})})]},t.id)),n===`new`?s:(0,Z.jsx)(`button`,{className:`scene-add`,onClick:()=>(r(`new`),a(``)),title:`Keep this view by name (type it and press Enter)`,children:`+ Save view`})]})}var Wv=`Tap 123 at the bottom of the model: the number pad opens. Hide makes it small again.`,Gv=`Pinch to zoom in until the tops of the legs are easy to tap.`;function Kv(e){let t=V[e.step],[n,r]=(0,Y.useState)(!1),i=t=>e.touch?t.replace(`Move toward the opposite leg and click its outer corner (or type 19.5,19.5 and Enter).`,`Tap the top of the opposite leg, near its outer corner.`).replace(`and click the outer corner on top of one leg.`,`and tap the top of one leg, near its outer corner.`).replace(`and drag a box on the empty floor around both legs.`,`and tap one leg. Tap Pick more, then tap the other leg.`).replace(`then Shift-click one leg.`,`tap Pick more, then tap one leg.`).replace(/\bShift-click\b/g,`Shift-tap`).replace(/\bRight-click\b/g,`Press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/press Enter/g,`tap Enter`):t,a=(t?.how??[]).flatMap((n,r)=>e.folded&&t?.id===`leg`&&r===1?[Wv,n]:e.touch&&t?.id===`top`&&r===0?[Gv,n]:[n]);if(e.folded){let o=t?`${e.step+1} of ${V.length}: ${t.title}`:`Side table: done`;return(0,Z.jsxs)(`aside`,{className:`walk-card walk-line${n?` open`:``}`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Z.jsxs)(`div`,{className:`walk-head`,children:[(0,Z.jsxs)(`button`,{className:`walk-toggle`,"aria-expanded":n,onClick:()=>r(!n),title:n?`Fold the steps`:`Show the steps`,children:[(0,Z.jsx)(`span`,{children:o}),(0,Z.jsx)(B,{name:n?`down`:`right`,size:14})]}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),!n&&t?.id===`top`&&t.count?.(e.made)===`This piece isn't a top over all four legs. Undo it, then draw from the top of one leg to the top of the opposite leg.`&&(0,Z.jsx)(`p`,{className:`walk-count`,children:`This piece isn't a top over all four legs. Undo it, then draw from the top of one leg to the top of the opposite leg.`}),n&&(t?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`ol`,{children:a.map(e=>(0,Z.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Z.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Z.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`}))]})}return(0,Z.jsxs)(`aside`,{className:`walk-card`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Z.jsxs)(`div`,{className:`walk-head`,children:[(0,Z.jsx)(`strong`,{children:`Make a side table`}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),t?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`div`,{className:`walk-dots`,"aria-hidden":`true`,children:V.map((t,n)=>(0,Z.jsx)(`span`,{className:n<e.step?`done`:n===e.step?`now`:``},t.id))}),(0,Z.jsxs)(`h4`,{children:[e.step+1,` of `,V.length,`: `,t.title]}),(0,Z.jsx)(`ol`,{children:a.map(e=>(0,Z.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Z.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Z.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`})]})}function qv(e){let[t,n]=(0,Y.useState)(()=>fe());(0,Y.useEffect)(()=>{let e=()=>n(fe());return window.addEventListener(Ee,e),()=>window.removeEventListener(Ee,e)},[]);let r=e.designs.map(e=>e.id).join();(0,Y.useEffect)(()=>{if(!t)return;let r=e.designs.map(e=>e.id),i=t.room===e.roomId?(t.before??[]).filter(e=>r.includes(e)):r;if(t.room===e.roomId&&i.length===(t.before??[]).length)return;let a={room:e.roomId,before:i};ge(a),n(a)},[t,e.roomId,r]);let i=!!t&&t.room===e.roomId,a=t?.before??[],o=e.designs.filter(e=>!a.includes(e.id)),s=i?Xe(We(e.designs,a),o,e.tool,e.picked):null;return(0,Y.useEffect)(()=>we(s),[s]),i?(0,Z.jsx)(Kv,{step:We(e.designs,a),made:o,touch:e.touch,folded:e.folded,onClose:()=>{ge(null),n(null),e.onSkip?.()}}):null}var Jv=25.4,$=(e,t,n)=>({u:e*Jv,v:t*Jv,...n?{bulge:n}:{}}),Yv=1,Xv=Math.SQRT2-1,Zv={axis:`z`,side:1,at:0,closed:!0,pts:[{u:Yv,v:0,bulge:Xv},{u:0,v:Yv,bulge:Xv},{u:-1,v:0,bulge:Xv},{u:0,v:-1,bulge:Xv}]},Qv={axis:`z`,side:1,at:0,closed:!1,pts:[{u:0,v:0},{u:24*Jv,v:0}]},$v=[{name:`Turned leg`,turned:!0,profile:[$(0,0),$(.55,0),$(.75,2),$(.5,2.4,.8),$(.5,3.4),$(.55,4),$(.7,7),$(.78,10),$(.72,14),$(.6,18),$(.55,22,.8),$(.55,23),$(1,23.5),$(1,29),$(0,29)]},{name:`Tapered leg`,turned:!0,profile:[$(0,0),$(.625,0),$(1,29),$(0,29)]},{name:`Bun foot`,turned:!0,profile:[$(0,0),$(1.25,0,.7),$(1.4,2.25),$(1,2.5),$(1,3),$(0,3)]},{name:`Knob`,turned:!0,profile:[$(0,0),$(.375,0),$(.25,.4),$(.625,.7,.35),$(0,1.05)]},{name:`3-1/4 crown`,profile:[$(0,0),$(.25,0),$(.25,.375),$(.5,.375,-.2),$(1.25,2.5,.8),$(1.25,3),$(1.25,3.25),$(0,3.25)]},{name:`Cove molding`,profile:[$(0,0),$(.75,0),$(.75,.125,-Xv),$(.125,.75),$(0,.75)]},{name:`Ogee edge`,profile:[$(0,0),$(1,0),$(1,.125,.3),$(.7,.4,-.3),$(.35,.65),$(.35,.75),$(0,.75)]}],ey=null;function ty(e){if(ey)return ey;let t={source:`user`,at:`2026-11-29T00:00:00Z`};return ey=$v.map(n=>{let r=ki(Bi(`Library`)),i=(i,a)=>{let o=Ai(r,{name:i,inputs:a},t,e);if(!o.ok)throw Error(`${n.name}: ${o.error}`);r=o.session};return i(`room.add`,{}),i(`design.sweep`,{roomId:`r1`,name:n.name,profile:n.profile,path:n.turned?Zv:Qv,out:n.turned?-1:1}),di(r.job,r.job.rooms[0].designs,n.name)}),ey}var ny=160,ry=120;function iy(e){let t=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],n=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],i=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},a=i([1,-1.4,.8]),o=i(r([0,0,1],a)),s=r(a,o),c=[];for(let l of e){let e=Fi(l);if(!e)return;let u=new Map;for(let n of e.triangles){let[a,o,s]=[e.points[n[0]],e.points[n[1]],e.points[n[2]]],c=i(r(t(o,a),t(s,a)));for(let e=0;e<3;e++){let t=n[e],r=n[(e+1)%3],i=t<r?`${t}-${r}`:`${r}-${t}`,a=u.get(i);a?a.normals.push(c):u.set(i,{i:t,j:r,normals:[c]})}}for(let t of u.values()){let[r,i]=t.normals,l=t.normals.map(e=>n(e,a)>1e-6);if(!l.some(Boolean)||!(!i||n(r,i)<Math.cos(25*Math.PI/180))&&l[0]===l[1])continue;let u=e.points[t.i],d=e.points[t.j];c.push([n(u,o),n(u,s),n(d,o),n(d,s)])}}if(!c.length)return;let l=c.flatMap(e=>[e[0],e[2]]),u=c.flatMap(e=>[e[1],e[3]]),[d,f,p,m]=[Math.min(...l),Math.max(...l),Math.min(...u),Math.max(...u)],h=Math.max(f-d,m-p,1),g=e=>Math.round(e/h*1e3),_=[...new Set(c.map(e=>`M${g(e[0]-d)} ${g(m-e[1])}L${g(e[2]-d)} ${g(m-e[3])}`))].join(``),v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 ${g(f-d)+80} ${g(m-p)+80}"><path d="${_}" fill="none" stroke="#33414a" stroke-width="6" stroke-linecap="round"/></svg>`;return`data:image/svg+xml,${encodeURIComponent(v)}`}function ay(e,t){if(typeof document>`u`)return;let n=[],r=e=>{e.visible&&=(n.push(e),!1)},i=new Ht;for(let n of e.content.children)t.includes(n.userData.designId)?i.expandByObject(n):r(n);for(let t of e.scene.children)t!==e.content&&!(t instanceof tn)&&r(t);if(i.isEmpty()){for(let e of n)e.visible=!0;return}let a=e.camera.clone(),o=ud(a,i,new G(1,.8,1.2),{minRadius:60});a.position.copy(o.position),a.lookAt(o.target),a.updateProjectionMatrix(),e.renderer.render(e.scene,a);let s=document.createElement(`canvas`);s.width=ny,s.height=ry;let c=s.getContext(`2d`),l=e.renderer.domElement,u;if(c&&l.width&&l.height){let e=Math.min(l.width,l.height*ny/ry),t=e*ry/ny;c.fillStyle=`#f7f5f1`,c.fillRect(0,0,ny,ry),c.drawImage(l,(l.width-e)/2,(l.height-t)/2,e,t,0,0,ny,ry),u=s.toDataURL(`image/jpeg`,.8)}for(let e of n)e.visible=!0;return e.renderer.render(e.scene,e.camera),u}var oy=25.4/16,sy=e=>Math.round(Math.round(e/oy)*oy*1e6)/1e6+0;function cy(e,t){let n=e.intersectObjects(t.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&e.face);if(n?.face&&n.face.normal.clone().transformDirection(n.object.matrixWorld).y>.9)return{x:sy(n.point.x),y:sy(n.point.z),z:sy(Math.max(0,n.point.y))};let r=e.ray.intersectPlane(new Tt(new G(0,1,0),0),new G);return r?{x:sy(r.x),y:sy(r.z),z:0}:null}function ly(e,t,n,r){let i=t.getBoundingClientRect(),a=new Ut;return a.setFromCamera(new ut((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),cy(a,r)}function uy(e,t,n,r,i){let a=Object.fromEntries(Object.entries(r).filter(([,e])=>e.trim()));return{name:`library.place`,inputs:{roomId:e,piece:{name:t.name,designs:t.designs,sizes:t.sizes},x:n.x,y:n.y,...n.z>0?{z:n.z}:{},...Object.keys(a).length?{sizes:a,unit:i}:{}}}}var dy=`cabinetcad.library`,fy=`cabinetcad-library`,py=500,my=()=>typeof localStorage<`u`?localStorage:null,hy=e=>typeof e==`string`&&/^data:image\/(png|jpeg|svg\+xml)[;,]/.test(e)&&e.length<2e5?e:void 0;function gy(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,py)){let e=Ni(n);if(typeof e==`string`)continue;let r=n,i=hy(r.picture);t.push({...e,id:typeof r.id==`string`?r.id:`p${t.length+1}`,savedAt:typeof r.savedAt==`string`?r.savedAt:``,...i?{picture:i}:{}})}return t}function _y(){try{return gy(JSON.parse(my()?.getItem(dy)??`[]`))}catch{return[]}}var vy=null,yy=new Set,by=()=>vy??=_y();function xy(e){try{my()?.setItem(dy,JSON.stringify(e))}catch{return`Your library is full: take some pieces out, or export it and start a lighter one.`}vy=e;for(let e of yy)e();return null}var Sy=e=>{let t=e.length+1;for(;e.some(e=>e.id===`p${t}`);)t++;return`p${t}`};function Cy(e,t,n=new Date().toISOString()){let r=by().filter(t=>t.name!==e.name),i=hy(t);return xy([{...e,id:Sy(by()),savedAt:n,...i?{picture:i}:{}},...r])}var wy=e=>xy(by().filter(t=>t.id!==e)),Ty=()=>JSON.stringify({kind:fy,version:1,pieces:by().map(({sample:e,...t})=>t)});function Ey(e){let t;try{t=JSON.parse(e)}catch{return`That isn't a CabinetCAD library file.`}let n=t;if(!n||n.kind!==fy||!Array.isArray(n.pieces))return`That isn't a CabinetCAD library file.`;let r=gy(n.pieces),i=[...by()],a=0;for(let e of r){if(i.some(t=>t.name===e.name&&JSON.stringify([t.designs,t.sizes])===JSON.stringify([e.designs,e.sizes])))continue;let t=e.name;for(let n=2;i.some(e=>e.name===t);n++)t=`${e.name} ${n}`;i=[...i,{...e,name:t,id:Sy(i)}],a++}return xy(i)??{added:a,skipped:n.pieces.length-r.length}}var Dy=e=>(yy.add(e),()=>yy.delete(e)),Oy=()=>(0,Y.useSyncExternalStore)(Dy,by,by),ky=null,Ay=new Map;function jy(){return ky??=ty(te(zi).registry).map(e=>({...e,id:`sample:${e.name}`,savedAt:``,sample:!0})),ky}var My=e=>{if(e.picture)return e.picture;if(!Ay.has(e.id)){let t=iy(e.designs);if(!t)return;Ay.set(e.id,t)}return Ay.get(e.id)};function Ny(e){let t=Oy(),{open:n}=e,[r,i]=(0,Y.useState)(null),[a,o]=(0,Y.useState)({}),[s,c]=(0,Y.useState)(null),l=(0,Y.useRef)(null),u=(0,Y.useMemo)(()=>n?[...t,...jy()]:[],[n,t]),d=u.find(e=>e.id===r)??null,f=e=>{i(e),o({}),c(null)},p=(0,Y.useRef)(()=>{});p.current=(t,n)=>{let i=u.find(e=>e.id===n);i&&(e.run(uy(e.roomId,i,t,n===r?a:{},e.unit)),f(null))},(0,Y.useEffect)(()=>{let t=n?e.view():null;if(!t)return;let i=t.renderer.domElement,a=e=>ly(e,i,t.camera,t.content),o=null,s=e=>{r&&e.button===0&&(e.stopImmediatePropagation(),o={x:e.clientX,y:e.clientY})},c=e=>{if(!r||e.button!==0||!o)return;e.stopImmediatePropagation();let t=Math.hypot(e.clientX-o.x,e.clientY-o.y)>8;o=null;let n=t?null:a(e);n&&p.current(n,r)},l=e=>r&&e.key===`Escape`&&f(null),u=e=>e.dataTransfer?.types.includes(`application/x-cabinetcad-piece`)&&e.preventDefault(),d=e=>{let t=e.dataTransfer?.getData(`application/x-cabinetcad-piece`);if(!t)return;e.preventDefault();let n=a(e);n&&p.current(n,t)};return i.addEventListener(`pointerdown`,s,!0),i.addEventListener(`pointerup`,c,!0),i.addEventListener(`dragover`,u),i.addEventListener(`drop`,d),window.addEventListener(`keydown`,l),()=>{i.removeEventListener(`pointerdown`,s,!0),i.removeEventListener(`pointerup`,c,!0),i.removeEventListener(`dragover`,u),i.removeEventListener(`drop`,d),window.removeEventListener(`keydown`,l)}},[n,r]);let m=async()=>{let e=Ty();try{if(!He())return H(`CabinetCAD library.json`,e,`application/json`),c(`Downloaded CabinetCAD library.json`);let t=await I(`CabinetCAD library`,{name:`CabinetCAD library`,extension:`json`});if(!t)return;await Se(t,e),c(`Saved ${t}`)}catch(e){c(`It couldn't be saved: ${e instanceof Error?e.message:String(e)}`)}},h=async e=>{if(!e)return;let t=Ey(await e.text());c(typeof t==`string`?t:`Brought in ${t.added} piece${t.added===1?``:`s`}.${t.skipped?` ${t.skipped} couldn't be read.`:``}`)};return(0,Z.jsxs)(Z.Fragment,{children:[!e.noButton&&(0,Z.jsx)(`button`,{className:`library-button${n?` on`:``}`,"aria-pressed":n,onClick:()=>(f(null),e.onOpen(!n)),title:`My library: saved pieces to put into the room`,children:`Library`}),n&&(0,Z.jsxs)(Py,{pieces:u,armed:r,onArm:e=>f(e===r?null:e),onRemove:wy,unit:e.unit,answers:a,onAnswer:(e,t)=>o(n=>({...n,[e]:t})),piece:d,children:[(0,Z.jsxs)(`div`,{className:`library-foot`,children:[(0,Z.jsx)(`button`,{onClick:()=>void m(),disabled:t.length===0,title:`Your saved pieces as one file`,children:`Export…`}),(0,Z.jsx)(`button`,{onClick:()=>l.current?.click(),title:`Bring in a library file`,children:`Import…`}),(0,Z.jsx)(`input`,{ref:l,type:`file`,accept:`application/json,.json`,hidden:!0,onChange:e=>(h(e.target.files?.[0]),e.target.value=``)})]}),s&&(0,Z.jsx)(`p`,{className:`muted small`,children:s})]})]})}function Py(e){let t=(t,n)=>{let r=Wn(t,e.piece?.sizes??[],n??`in`);return r.ok?tt(et)(r.mm):t};return(0,Z.jsxs)(`aside`,{className:`library-panel`,"aria-label":`My library`,children:[e.piece&&(0,Z.jsxs)(`div`,{className:`library-armed`,children:[(0,Z.jsx)(`strong`,{children:e.piece.name}),e.piece.sizes.map(n=>(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:n.name}),(0,Z.jsx)(`input`,{value:e.answers[n.name]??``,placeholder:t(n.expr,n.unit),onChange:t=>e.onAnswer(n.name,t.target.value),onKeyDown:e=>e.stopPropagation()})]},n.name)),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click in the room to put it in: on the floor, or on top of a shape. Esc to stop.`})]}),(0,Z.jsx)(`ul`,{children:e.pieces.map(t=>(0,Z.jsxs)(`li`,{className:t.id===e.armed?`on`:``,children:[(0,Z.jsxs)(`button`,{className:`library-card`,"aria-pressed":t.id===e.armed,draggable:!0,onDragStart:e=>e.dataTransfer.setData(`application/x-cabinetcad-piece`,t.id),onClick:()=>e.onArm(t.id),title:`${t.name}: click it, then click in the room (or drag it in)`,children:[My(t)?(0,Z.jsx)(`img`,{src:My(t),alt:``}):(0,Z.jsx)(`span`,{className:`library-nopic`}),(0,Z.jsx)(`span`,{children:t.name}),t.sample&&(0,Z.jsx)(`em`,{children:`Sample`})]}),!t.sample&&(0,Z.jsx)(`button`,{className:`library-drop`,onClick:()=>e.onRemove(t.id),title:`Take ${t.name} out of your library`,"aria-label":`Take ${t.name} out of your library`,children:(0,Z.jsx)(B,{name:`trash`,size:14})})]},t.id))}),e.children]})}function Fy(e=()=>performance.now()){let t=new Map,n=0,r=0,i=!1;return{down(a,o,s){t.size===0&&(n=0,r=e(),i=!1),t.set(a,{x:o,y:s}),n=Math.max(n,t.size)},move(e,n,r){let a=t.get(e);a&&Math.hypot(n-a.x,r-a.y)>12&&(i=!0)},up(a){return!t.delete(a)||t.size>0||i||e()-r>300?null:n===2?`undo`:n===3?`redo`:null},cancel(e){t.delete(e),i=!0}}}function Iy(e=()=>performance.now()){let t=null;return{tap(n,r){let i=e(),a=!!t&&i-t.t<=300&&Math.hypot(n-t.x,r-t.y)<=30;return t=a?null:{x:n,y:r,t:i},a}}}function Ly(e,t,n){e.x+=n.x-t.x,e.y+=n.y-t.y,e.z+=n.z-t.z,t.x=n.x,t.y=n.y,t.z=n.z}var Ry=(e,t)=>({x:e.x+t.x,y:e.y+t.y,z:e.z+t.z});function zy(e,t){return e.flatMap(e=>{if(!e.a||!e.b)return[];let[n,r,i,a]=[t(e.a),t(e.b),t(Ry(e.a,e.off)),t(Ry(e.b,e.off))];return n&&r&&i&&a?[{id:e.id,text:e.text,a:n,b:r,from:i,to:a}]:[]})}function By(e){return(0,Z.jsx)(`svg`,{className:`dim-layer`,children:e.dims.map(t=>(0,Z.jsxs)(`g`,{className:`dim-mark${t.id&&t.id===e.picked?` picked`:``}${t.id?``:` preview`}`,children:[(0,Z.jsx)(`line`,{x1:t.a.x,y1:t.a.y,x2:t.from.x,y2:t.from.y,className:`dim-leader`}),(0,Z.jsx)(`line`,{x1:t.b.x,y1:t.b.y,x2:t.to.x,y2:t.to.y,className:`dim-leader`}),(0,Z.jsx)(`line`,{x1:t.from.x,y1:t.from.y,x2:t.to.x,y2:t.to.y}),(0,Z.jsx)(`circle`,{cx:t.from.x,cy:t.from.y,r:2.5}),(0,Z.jsx)(`circle`,{cx:t.to.x,cy:t.to.y,r:2.5}),(0,Z.jsx)(`text`,{x:(t.from.x+t.to.x)/2,y:(t.from.y+t.to.y)/2-5,textAnchor:`middle`,onPointerDown:n=>{t.id&&(n.stopPropagation(),e.onPick(t.id))},children:t.text})]},t.id||`preview`))})}function Vy(e){let[t,n]=(0,Y.useState)([]),{dims:r,preview:i,view:a,format:o}=e;return(0,Y.useEffect)(()=>{let e=0,t=``,s=()=>{let c=a();if(c&&c.key!==t){t=c.key;let e=i?[{id:``,a:i.a,b:i.b,off:i.off,text:o(Math.hypot(i.b.x-i.a.x,i.b.y-i.a.y,i.b.z-i.a.z))}]:[];n(zy([...r,...e],c.project))}e=requestAnimationFrame(s)};return s(),()=>cancelAnimationFrame(e)},[r,i,a,o]),t.length?(0,Z.jsx)(By,{dims:t,picked:e.picked,onPick:e.onPick}):null}var Hy=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),Uy=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,Wy=e=>Math.hypot(e.x,e.y,e.z),Gy=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n});function Ky(e,t,n){let r={x:0,y:0,z:0},i=Hy(t,e),a=Wy(i);if(a<1e-6)return r;let o=Gy(r,i,1/a),s=Gy(e,o,a/2),c=Gy(n.look,o,-Uy(n.look,o)),l=Uy(n.dir,c);if(Math.abs(l)<1e-9)return r;let u=Uy(Hy(s,n.origin),c)/l,d=Hy(Gy(n.origin,n.dir,u),s),f=Gy(d,o,-Uy(d,o)),p=Wy(f),m=e=>Math.round(e*1e3)/1e3+0;for(let e of[`x`,`y`,`z`])if(p>0&&Math.abs(f[e])/p>.94&&Math.abs(o[e])<.34)return{...r,[e]:m(Math.sign(f[e])*p)};return{x:m(f.x),y:m(f.y),z:m(f.z)}}function qy(e){let t=null,n=null,r={x:0,y:0,z:0},i=()=>{t=n=null,e.show(null,null)},a=(t,n)=>e.format(Wy(Hy(n,t))),o=i=>{let o=e.mouse(i);if(t&&n)return r=Ky(t.at,n.at,e.ray(i)),e.show({a:t.at,b:n.at,off:r},{mouse:o,text:a(t.at,n.at),sub:`move to pull it out, click to leave it`});let s=e.spot(i);if(!t)return e.show(null,s?{mouse:o,text:`Click the first point`}:null);s&&e.show({a:t.at,b:s.at,off:{x:0,y:0,z:0}},{mouse:o,text:a(t.at,s.at),sub:`click the other point`})};return{reset:i,move:o,click(a){if(t&&n){r=Ky(t.at,n.at,e.ray(a));let o=e=>({...e.at,...e.designId?{designId:e.designId}:{}});return e.run({name:`dim.add`,inputs:{roomId:e.roomId(),a:o(t),b:o(n),off:r}}),i()}let s=e.spot(a);if(s){if(!t)return t=s,e.show(null,{mouse:e.mouse(a),text:`from here`,sub:`click the other point`});Wy(Hy(s.at,t.at))<.1||(n=s,o(a))}},key(e){return e.key!==`Escape`||!t?!1:(e.preventDefault(),e.stopPropagation(),i(),!0)}}}var Jy=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),Yy=e=>Math.round(e*1e4)/1e4+0;function Xy(e,t){if(e.target.kind===`floor`)return{origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0}};let n=e.target,r=t.find(e=>e.id===n.designId);if(!r)return null;let i=e=>ur(r,gr(n.face.axis,n.face.at,e)),a=i({u:0,v:0});return{origin:a,u:er(Jy(i({u:1e3,v:0}),a)),v:er(Jy(i({u:0,v:1e3}),a))}}function Zy(e){if(!e.b)return null;if(e.shape===`line`)return e.pts&&e.pts.length>=2?[...e.pts]:null;if(e.shape===`circle`){let t=Math.hypot(e.b.u-e.a.u,e.b.v-e.a.v);return t>.5?[{u:e.a.u-t,v:e.a.v,bulge:1},{u:e.a.u+t,v:e.a.v,bulge:1}]:null}let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,i]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)];return n-t>=.5&&i-r>=.5?[{u:t,v:r},{u:n,v:r},{u:n,v:i},{u:t,v:i}]:null}function Qy(e,t){if(!e||e.offset||e.piece)return{};let n=Zy(e);if(n){let r=Xy(e,t);return r?{profile:{pts:n,...r}}:{}}if(e.shape!==`line`||!e.pts||e.pts.length<2)return{};let r=e.target;return r.kind===`floor`?{path:{axis:`z`,side:1,at:0,pts:e.pts,closed:!1}}:{path:{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,pts:e.pts,closed:!1}}}function $y(e){let t=[],n=null;for(let r of e)(!n||Math.hypot(r.a.u-n.u,r.a.v-n.v)>.01)&&t.push([]),t.at(-1).push(r.a),n=r.b;let r=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,i=t.sort((e,t)=>r(t)-r(e))[0]??[];return i.filter((e,t)=>{let n=i[(t-1+i.length)%i.length],r=i[(t+1)%i.length],a=(e.u-n.u)*(r.v-e.v)-(e.v-n.v)*(r.u-e.u),o=Math.hypot(e.u-n.u,e.v-n.v)*Math.hypot(r.u-e.u,r.v-e.v);return o>0&&Math.abs(a)/o>1e-4})}function eb(e){let t=e.length,n=e.map((e,t)=>t).filter(n=>{let r=e[(n-1+t)%t],i=e[n],a=e[(n+1)%t],o=i.u-r.u,s=i.v-r.v,c=a.u-i.u,l=a.v-i.v;return(o*c+s*l)/(Math.hypot(o,s)*Math.hypot(c,l))<Math.cos(20*Math.PI/180)});return n.length?n.map((r,i)=>{let a=n[(i+1)%n.length],o=[e[r]];for(let n=r;n!==a;)n=(n+1)%t,o.push(e[n]);return o}):[[...e,e[0]]]}function tb(e,t,n){let r=null;e.forEach((e,n)=>{for(let i=0;i+1<e.length;i++){let a=e[i],o=e[i+1],s=o.u-a.u,c=o.v-a.v,l=Math.max(0,Math.min(1,((t.u-a.u)*s+(t.v-a.v)*c)/(s*s+c*c||1))),u=Math.hypot(t.u-a.u-s*l,t.v-a.v-c*l);(!r||u<r.d)&&(r={i:n,d:u})}});let i=r;return i&&i.d<=n?i.i:null}function nb(e,t){let n=e.length;if(!t.size)return null;if(t.size===n)return{pts:e.flatMap(e=>e.slice(0,-1)),closed:!0};let r=[...t].filter(e=>!t.has((e-1+n)%n));if(r.length!==1)return null;let i=[e[r[0]][0]];for(let a=0;a<t.size;a++)i.push(...e[(r[0]+a)%n].slice(1));return{pts:i,closed:!1}}function rb(e,t,n){let r={axis:t.axis,side:t.side,at:t.at,pts:t.pts,closed:t.closed},i=Br(t.pts,t.closed),a=gr(t.axis,t.at,i[0]),o=gr(t.axis,t.at,i[1]),s=er(Jy(o,a)),c=mr(r),l=Qn(c,s),u=1;if(t.face){let e={x:(a.x+o.x)/2+l.x,y:(a.y+o.y)/2+l.y,z:(a.z+o.z)/2+l.z};lr(yr(t.axis,e),t.face)&&(u=-1)}let d={x:l.x*u,y:l.y*u,z:l.z*u},f=null;if(!e.round){let r=e=>n&&t.designId?ni(n,e):e,i=r(e.origin),o=Jy(r({x:e.origin.x+e.u.x*1e3,y:e.origin.y+e.u.y*1e3,z:e.origin.z+e.u.z*1e3}),i),l=Jy(r({x:e.origin.x+e.v.x*1e3,y:e.origin.y+e.v.y*1e3,z:e.origin.z+e.v.z*1e3}),i),u=er(o),p=er(l),m=e.pts[0],h=e=>({x:i.x+u.x*e.u+p.x*e.v,y:i.y+u.y*e.u+p.y*e.v,z:i.z+u.z*e.u+p.z*e.v});if(Math.abs(tr(er(Qn(u,p)),s))>.99&&Math.abs(tr(Jy(h(m),a),s))<2){let t=tr(u,d)*tr(p,c)-tr(p,d)*tr(u,c);f=e.pts.map(e=>{let n=Jy(h(e),a);return{u:Yy(tr(n,d)),v:Yy(tr(n,c)),...e.bulge?{bulge:t<0?-e.bulge:e.bulge}:{}}})}}if(!f){if(e.round)f=[...e.pts];else{let t=fr(e.pts);f=e.pts.map(e=>({...e,u:Yy(e.u-t.xMin),v:Yy(e.v-t.yMin)}))}}let p=!1,m=n?.steps[0];if(t.designId&&m&&!e.round){let e=fr(f),t=(e.xMin+e.xMax)/2,n=(e.yMin+e.yMax)/2,r={x:(a.x+o.x)/2+d.x*t+c.x*n,y:(a.y+o.y)/2+d.y*t+c.y*n,z:(a.z+o.z)/2+d.z*t+c.z*n},i=(e,t)=>e>.5&&e<t-.5;p=i(r.x,m.width)&&i(r.y,m.depth)&&i(r.z,m.height)}return{sweep:{profile:f,path:r,out:u},cut:p}}function ib(e,t,n,r){let{sweep:i,cut:a}=rb(t,n,r);return{name:`design.sweep`,inputs:{roomId:e,...n.designId?{designId:n.designId}:{},profile:i.profile,path:i.path,out:i.out,...a?{cut:!0}:{}}}}function ab(e,t=Date.now){let n=null,r=null,i=null,a=``,o={x:60,y:60},s=null,c=()=>a?{text:`${a}▏ Enter`,sub:`d1 for a 1" round rod`}:n?r?{text:`Enter to run it`,sub:`click more edges, or take one off · Esc starts over`}:{text:`Now the path`,sub:`click edges of a face, or its middle for all round`}:{text:r?`Now the profile`:`Follow Me: first the profile`,sub:r?`type d1 for a round rod, or draw an outline, press W, then pick the path again`:`draw its outline (Line or Arc), then press W · or type d1 for a round rod`},l=t=>e.show(r,{mouse:o,...c(),...t?{sub:t}:{}}),u=()=>{n=r=i=s=null,a=``,e.show(null,null)},d=()=>{if(!n||!r)return!1;let t=e.designs().find(e=>e.id===r.designId);return e.run(ib(e.roomId(),n,r,t)),u(),!0};return{reset:u,start(a){let o=Qy(a,e.designs());o.profile&&(n=o.profile),o.path&&(r=o.path,i=null),s=a&&(o.profile||o.path)?{draft:a,at:t()}:null,l()},move(t){o=e.mouse(t),l()},click(t){o=e.mouse(t),s=null;let n=e.spot(t);if(!n)return l(`click an edge or the middle of a shape's flat face`);i&&i.spot.designId===n.designId&&i.spot.axis===n.axis&&Math.abs(i.spot.at-n.at)<.01&&i.spot.side===n.side||(i={spot:n,runs:eb(n.loop),chosen:new Set});let a=i,c=tb(a.runs,n.mouseAt,n.near);c===null?a.chosen=a.chosen.size===a.runs.length?new Set:new Set(a.runs.map((e,t)=>t)):a.chosen.has(c)?a.chosen.delete(c):a.chosen.add(c);let u=nb(a.runs,a.chosen);r=u?{designId:n.designId,axis:n.axis,side:n.side,at:n.at,pts:u.pts,closed:u.closed,face:a.spot.loop}:null,l(!u&&a.chosen.size?`those edges don't join up: take one in between, or one off`:void 0)},key(i){if(i.ctrlKey||i.metaKey||i.altKey)return!1;let o=i.target;if(o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.isContentEditable))return!1;let c=()=>(i.preventDefault(),i.stopPropagation(),!0);if(s&&t()-s.at<1500&&/^[a-z_]$/i.test(i.key)){let{draft:t}=s;return u(),e.giveBack(t,`w${i.key}`),c()}if(s=null,i.key===`Escape`)return!n&&!r&&!a?!1:(u(),c());if(i.key===`Backspace`&&a)return a=a.slice(0,-1),l(),c();if(i.key===`Enter`){if(a){let t=e.read(a.replace(/^\s*(?:⌀|d(?![a-z_]))\s*/i,``));return!t.ok||!(t.mm>0)?(l(t.ok?`How big across?`:t.error),c()):(n={pts:hr(t.mm),origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0},round:!0},a=``,d()||l(),c())}return d()?c():!1}return Wf(i)&&i.key.length===1||(a?i.key.length===1&&/^[\d.,/ "'\-+()*mcin]$/.test(i.key):/^[d⌀]$/i.test(i.key))?(a+=i.key,l(),c()):!1}}}var ob=x,sb=(e,t)=>`${t}|${Or(e)}`;function cb(e){let t=e;return!!t&&t.positions instanceof Float32Array&&t.triangles instanceof Uint32Array&&t.faceOf instanceof Uint32Array&&Array.isArray(t.faces)&&!!t.box&&t.faceOf.length*3===t.triangles.length&&t.positions.length%3==0}async function lb(e,t,n=ob){let r=t.filter(e=>Tr(e)===void 0);if(!r.length)return 0;try{let t=await e.get(r.map(e=>sb(e,n))),i=0;return t.forEach((e,t)=>{cb(e)&&($r(r[t],e),i++)}),i}catch{return 0}}var ub=new WeakMap;async function db(e,t,n=ob){let r=ub.get(e);r||ub.set(e,r=new WeakSet);let i=[];for(let e of t){let t=Tr(e);!t||r.has(t)||Ar(t)||(r.add(t),i.push([sb(e,n),t]))}if(!i.length)return 0;try{await e.put(i)}catch{for(let[,e]of i)r.delete(e);return 0}return i.length}var fb=e=>new Promise((t,n)=>(e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)));function pb(){if(typeof indexedDB>`u`)return null;let e=null,t=()=>(e??=(()=>{let e=indexedDB.open(`cabinetcad-solids`,1);return e.onupgradeneeded=()=>void e.result.createObjectStore(`solids`),fb(e)})(),e);return{async get(e){let n=(await t()).transaction(`solids`).objectStore(`solids`);return Promise.all(e.map(e=>fb(n.get(e))))},async put(e){let n=(await t()).transaction(`solids`,`readwrite`),r=n.objectStore(`solids`);await fb(r.count())+e.length>4e3&&r.clear();for(let[t,n]of e)r.put(n,t);await new Promise((e,t)=>(n.oncomplete=()=>e(),n.onerror=n.onabort=()=>t(n.error)))}}}function mb(e,t,n={}){let{store:r=null,later:i=e=>void setTimeout(e,0),now:a=()=>performance.now()}=n,o=!0,s=[...e],c=a(),l=()=>{if(o){if(s=qr(s,12,a),!s.length||a()-c>=150)return o=!1,t();i(l)}};return r?lb(r,s).then(e=>{if(o){if(!e)return i(l);o=!1,t()}}):i(l),()=>{o=!1}}var hb=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,gb=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x});function _b(e,t,n){let r=t?t.length:e.length/3,i=n=>{let r=t?t[n]:n;return{x:e[r*3],y:e[r*3+1],z:e[r*3+2]}},a=e=>`${Math.round(e.x*1e3)},${Math.round(e.y*1e3)},${Math.round(e.z*1e3)}`,o=new Map,s=new Map,c=(e,t)=>{let n=s.get(e);n?n.push(t):s.set(e,[t])};for(let e=0;e+2<r;e+=3){let t=[i(e),i(e+1),i(e+2)],r=t.map(e=>hb(n.n,e)-n.d),s=r.map(e=>e>1e-7);if(s[0]===s[1]&&s[1]===s[2])continue;let l=[];for(let e=0;e<3;e++){let n=(e+1)%3;if(s[e]===s[n])continue;let[i,c]=s[e]?[n,e]:[e,n],u=r[i]/(r[i]-r[c]),d={x:t[i].x+(t[c].x-t[i].x)*u,y:t[i].y+(t[c].y-t[i].y)*u,z:t[i].z+(t[c].z-t[i].z)*u},f=a(d);o.set(f,d),l.push(f)}let[u,d]=l;u!==d&&(c(u,d),c(d,u))}let l=(e,t)=>{let n=s.get(e);n.splice(n.indexOf(t),1)},u=[];for(let[e,t]of s)for(;t.length;){let t=[e],n=e;for(;;){let r=s.get(n)[0];if(r===void 0)break;if(l(n,r),l(r,n),r===e){t.length>2&&u.push(t.map(e=>o.get(e)));break}t.push(r),n=r}}return u}function vb(e){let t=gb(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},e),n=Math.hypot(t.x,t.y,t.z),r={x:t.x/n,y:t.y/n,z:t.z/n};return[r,gb(e,r)]}var yb=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,bb=(e,t)=>{let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r],o=t[i];a.v>e.v!=o.v>e.v&&e.u<(o.u-a.u)*(e.v-a.v)/(o.v-a.v)+a.u&&(n=!n)}return n};function xb(e,t){let[n,r]=vb(t),i=e.map(e=>e.map(e=>({u:hb(e,n),v:hb(e,r)}))),a=i.map(yb),o=i.map((e,t)=>i.map((e,t)=>t).filter(n=>n!==t&&a[n]>a[t]&&bb(e[0],i[n]))),s=new Map;return o.forEach((e,t)=>{e.length%2==0&&s.set(t,[])}),o.forEach((e,t)=>{if(e.length%2==0)return;let n=e.reduce((e,t)=>a[t]<a[e]?t:e,e[0]);s.get(n)?.push(t)}),[...s].map(([e,t])=>({outer:e,holes:t,flat:i[e]}))}var Sb=e=>new Tt(new G(-e.n.x,-e.n.y,-e.n.z),e.d),Cb=8014378,wb=2758152;function Tb(e){return function(t,n){let r=[];K.prototype.raycast.call(this,t,r);for(let t of r)e.distanceToPoint(t.point)>=-.001&&n.push(t)}}function Eb(e,t){let n=t.clone().applyMatrix4(e.matrixWorld.clone().invert()),r=e.geometry;if(r.boundingSphere||r.computeBoundingSphere(),Math.abs(n.distanceToPoint(r.boundingSphere.center))>r.boundingSphere.radius)return null;let i={x:-n.normal.x,y:-n.normal.y,z:-n.normal.z},a=_b(r.getAttribute(`position`).array,r.index?r.index.array:null,{n:i,d:n.constant});if(!a.length)return null;let o=[],s=[];for(let e of a)e.forEach((t,n)=>{let r=e[(n+1)%e.length];s.push(t.x,t.y,t.z,r.x,r.y,r.z)});let[c,l]=vb(i);for(let e of xb(a,i)){let t=[e.outer,...e.holes].map(e=>a[e]),n=t.map(e=>e.map(e=>new ut(e.x*c.x+e.y*c.y+e.z*c.z,e.x*l.x+e.y*l.y+e.z*l.z))),r=t.flat();for(let e of Lt.triangulateShape(n[0],n.slice(1)))for(let t of e)o.push(r[t].x,r[t].y,r[t].z)}let u=new Wt;u.setAttribute(`position`,new st(o,3));let d=new Wt;d.setAttribute(`position`,new st(s,3));let f=new dt;return f.add(new K(u,new Mt({color:Cb,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),new yt(d,new wt({color:wb}))),f.traverse(e=>e.raycast=()=>{}),f.userData.sectionCap=!0,f.position.copy(e.position),f.quaternion.copy(e.quaternion),f}var Db=e=>e.userData.floor||e.userData.noCut;function Ob(e,t){let n=[];e.traverse(e=>e.userData.sectionCap&&n.push(e));for(let e of n)e.removeFromParent(),e.traverse(e=>{(e instanceof K||e instanceof yt)&&(e.geometry.dispose(),e.material.dispose())});let r=t?Sb(t):null,i=[];e.updateMatrixWorld(!0);let a=e=>{if(!Db(e)){if(e instanceof K||e instanceof bt)for(let t of[e.material].flat())t.clippingPlanes=r?[r]:null;if(e instanceof K){if(Object.prototype.hasOwnProperty.call(e,`raycast`)&&!e.userData.clipped)return e.children.forEach(a);r?(e.raycast=Tb(r),e.userData.clipped=!0,i.push(e)):e.userData.clipped&&(delete e.raycast,delete e.userData.clipped)}e.children.forEach(a)}};if(e.children.forEach(a),r)for(let e of i){let t=Eb(e,r);t&&(t.userData.of=e.userData.designId,e.parent.add(t))}}var kb={ids:new Set,only:!1},Ab=(e,t)=>({ids:new Set([...e.ids,...t]),only:e.only}),jb=(e,t)=>({ids:new Set(e.map(e=>e.id).filter(e=>!t.includes(e))),only:!0});function Mb(e,t){let n=new Set(t.map(e=>e.id)),r=[...e.ids].filter(e=>n.has(e));return r.length===e.ids.size?e:{ids:new Set(r),only:e.only}}var Nb=(e,t)=>t.designId===void 0?!e.only:!e.ids.has(t.designId),Pb=(e,t)=>[t.a,t.b].every(t=>`room`in t||!e.ids.has(t.designId));function Fb(e){let t=e.ids.size,n=`${t} shape${t===1?``:`s`} hidden`;return e.only?`Showing only some${t?` · ${n}`:``} · show everything`:t?`${n} · show everything`:null}var Ib=`drag to move it · type how far in: 1/2 Enter · X: off`;function Lb(e,t,n){if(!e.face)return null;let r=e.face.normal.clone().transformDirection(e.object.matrixWorld);r.dot(t)>0&&r.negate();let i=new Ht().setFromObject(e.object),a=[i.min.x,i.max.x].flatMap(e=>[i.min.y,i.max.y].flatMap(t=>[i.min.z,i.max.z].map(n=>r.dot(new G(e,t,n))))),o=r.dot(e.point),s=o-(Math.min(...a)+Math.max(...a))/2,c=e=>Math.round(e*1e4)/1e4+0;return{n:{x:c(r.x),y:c(r.y),z:c(r.z)},d:c(o-Math.max(n,Math.round(s/n)*n)),face:c(o)}}function Rb(e){let t=null,n=``,r={x:60,y:60},i=t=>{let i=e.get();if(!i)return e.show(null);let a=i.face-i.d;e.show({mouse:r,text:`Cut ${e.format(Math.abs(a))} ${a>=0?`in`:`out`} from the face`,sub:t??(n?`${n}▏ Enter`:Ib)})},a=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a};return{down:n=>{t=null;let r=e.get();if(n.button!==0||!r)return;let i=new G(r.n.x,r.n.y,r.n.z),o=e.ray(n).ray,s=o.intersectPlane(new Tt(i,-r.d),new G)??i.clone().multiplyScalar(r.d),c=a(o,s,i);c!==null&&(t={x:n.clientX,y:n.clientY,d:r.d,anchor:s,from:c,moved:!1})},move:o=>{r=e.mouse(o);let s=e.get();if(!s)return e.show({mouse:r,text:`Click a face to cut there`});if(t&&(t.moved||Pf(o,t))){t.moved=!0;let r=a(e.ray(o).ray,t.anchor,new G(s.n.x,s.n.y,s.n.z));if(r===null)return;n=``,e.set({...s,d:t.d+Math.round((r-t.from)/e.step)*e.step})}i()},up:(r,a)=>{let o=t?.moved;if(t=null,r.button!==0||o||!a||Pf(r,a))return;let s=e.ray(r),c=_n(s,e.content).find(e=>e.object.visible&&e.face&&!e.object.userData.floor&&!e.object.userData.noCut),l=c?Lb(c,s.ray.direction,e.step):null;l&&(n=``,e.set(l),i())},key:t=>{let r=e.get(),a=t.target;if(!r||t.ctrlKey||t.metaKey||t.altKey||a&&(a.tagName===`INPUT`||a.tagName===`TEXTAREA`||a.isContentEditable))return!1;let o=()=>(t.preventDefault(),t.stopPropagation());if(Wf(t)&&t.key.length===1||/^[0-9./]$/.test(t.key)||n&&/^[ "'\-a-z]$/i.test(t.key)&&t.key.toLowerCase()!==`x`)o(),n+=t.key;else if(n&&t.key===`Backspace`)o(),n=n.slice(0,-1);else if(n&&t.key===`Escape`)o(),n=``;else if(n&&t.key===`Enter`){o();let t=e.read(n);if(!t.ok)return i(t.error),!0;n=``,e.set({...r,d:r.face-t.mm})}else return!1;return i(),!0},reset:()=>{t=null,n=``}}}var zb=16,Bb={ArrowRight:`x`,ArrowLeft:`y`,ArrowUp:`z`},Vb={x:`red`,y:`green`,z:`blue`},Hb={x:`wide`,y:`deep`,z:`tall`},Ub=e=>new G(e.x,e.z,e.y);function Wb(e){let t=null,n=!1,r=``,i={x:60,y:60},a=null,o=null,s=[],c=()=>e.sketchNow.current&&(e.toolNow.current===`mirror`||e.toolNow.current===`scale`)?e.toolNow.current:null,l=()=>e.selected.current.map(t=>e.designs().find(e=>e.id===t)).filter(e=>!!e),u=()=>{for(let t of s)e.scene.remove(t);s=[]},d=t=>{if(u(),!t)return;let n=new Set(e.selected.current);for(let r of e.content.children.filter(e=>n.has(e.userData.designId))){let n=r.clone();n.traverse(e=>{e.raycast=()=>{},e instanceof K&&(e.material=new gn({color:1929144,transparent:!0,opacity:.4,depthWrite:!1,side:2}))}),n.updateMatrix(),n.matrixAutoUpdate=!1,n.matrix.premultiply(t),e.scene.add(n),s.push(n)}},f=e=>{let t=Ub(e.n);return new ht().set(1-2*t.x*t.x,-2*t.x*t.y,-2*t.x*t.z,2*e.d*t.x,-2*t.y*t.x,1-2*t.y*t.y,-2*t.y*t.z,2*e.d*t.y,-2*t.z*t.x,-2*t.z*t.y,1-2*t.z*t.z,2*e.d*t.z,0,0,0,1)},p=(e,t,n)=>{let r=Ub(e.corners[qp(t)]),i=new ht().makeRotationY(-e.first.at.angle*Math.PI/180),a=new ht().makeScale(n.fx,n.fz,n.fy);return new ht().makeTranslation(r.x,r.y,r.z).multiply(i).multiply(a).multiply(i.clone().invert()).multiply(new ht().makeTranslation(-r.x,-r.y,-r.z))},m=n=>{if(t){let r=e.spot(n);return r?{n:{x:0,y:0,z:0,[t]:1},d:r[t]}:`Move onto a point`}let r=_n(e.ray(n),e.content).find(e=>e.object.visible&&e.face&&!e.object.userData.floor);if(!r?.face)return`Click a face to mirror across it, or press → ← ↑ and click a point`;let i=r.face.normal.clone().transformDirection(r.object.matrixWorld),a=e=>Math.round(e*1e4)/1e4+0,o={x:a(i.x),y:a(i.z),z:a(i.y)};if(Math.abs(o.z)>.001&&Math.abs(o.z)<.999)return`That face is slanted: pick an upright or level one`;let s=o.x*r.point.x+o.y*r.point.z+o.z*r.point.y;return{n:o,d:Math.round(s*1e4)/1e4}},h=()=>`${n?`Mirrored copy`:`Mirror`} ${t?`across the ${Vb[t]} plane`:`across this face`}`,g=()=>`click to do it · Ctrl: ${n?`no copy`:`copy`} · → ← ↑ red, green, blue${t?` · Enter: flip where it stands`:``}`,_=t=>{let r=l();if(!r.length)return;let i=n?yi(e.designs(),r.length):null;e.run({name:`design.mirror`,inputs:{roomId:e.roomNow.current,designIds:r.map(e=>e.id),plane:t,...n?{copy:!0}:{}}}),i&&e.pick(i),k()},v=()=>{let t=c()===`scale`?Kp(l()):null;return e.hint(t?{marker:null,guides:[],grips:t.corners.map((t,n)=>({...e.toScreen(Ub(t)),on:a?.i===n}))}:null),t},y=(t,n)=>{let r=null,i=Nf(zb);return t.corners.forEach((t,a)=>{let o=e.toScreen(Ub(t)),s=Math.hypot(o.x-n.x,o.y-n.y);s<=i&&(i=s,r=a)}),r},b=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a},x=(n,r,i)=>{let a=Ub(r.corners[qp(i)]),o=Ub(r.corners[i]),s=(e,t)=>t>0?Math.max(Fd,Math.round(e*t/Fd)*Fd)/t:1;if(!t){let t=o.clone().sub(a),i=t.length(),c=i>0?b(e.ray(n).ray,a,t.clone().divideScalar(i)):null;if(c===null)return null;let l=Gp.reduce((e,t)=>r.size[t]>r.size[e]?t:e,`x`),u=Math.min(100,s(c/i,r.size[l]));return{fx:u,fy:u,fz:u}}let c=Ub(r.corners[i^(t===`x`?1:t===`y`?2:4)]),l=o.clone().sub(c),u=l.length(),d=u>0?b(e.ray(n).ray,o,l.clone().divideScalar(u)):null;if(d===null)return null;let f=Math.min(100,s((u+d)/u,r.size[t]));return{fx:t===`x`?f:1,fy:t===`y`?f:1,fz:t===`z`?f:1}},S=(n,a,o,s)=>{d(p(n,a,o)),e.show({mouse:i,text:r?`${r}▏ Enter`:Zp(o,n.size,e.format),sub:s??(r?Zp(o,n.size,e.format):`${t?`${Hb[t]} only`:`even`} · → wide ← deep ↑ tall · or type 1.5 or 30\"`)})},C=(t,n,r)=>{(Math.abs(r.fx-1)>1e-9||Math.abs(r.fy-1)>1e-9||Math.abs(r.fz-1)>1e-9)&&e.run({name:`design.scale`,inputs:{roomId:e.roomNow.current,designIds:l().map(e=>e.id),fx:r.fx,fy:r.fy,fz:r.fz,anchor:t.corners[qp(n)]}}),k()},w=()=>a?.i??7,T=t=>{if(t.button!==0||c()!==`scale`||a)return!1;let n=Kp(l()),r=n?y(n,e.mouse(t)):null;return r!==null&&(a={i:r,clicked:!1,factors:{fx:1,fy:1,fz:1}}),r!==null},E=t=>{if(i=e.mouse(t),!l().length)return e.show({mouse:i,text:`Click a shape to pick it`});if(c()===`mirror`){let n=m(t);return o=typeof n==`string`?null:n,d(o&&f(o)),e.show(typeof n==`string`?{mouse:i,text:n}:{mouse:i,text:h(),sub:g()})}let n=v();if(!n)return;if(!a)return e.show(r?{mouse:i,text:`${r}▏ Enter`}:y(n,i)===null?null:{mouse:i,text:`Drag this corner`});if(r)return;let s=x(t,n,a.i);s&&(a.factors=s,S(n,a.i,s))},D=(t,n)=>{if(t.button!==0)return;let r=Pf(t,n);if(c()===`scale`&&a){!r&&a.clicked&&t.pointerType===`touch`&&E(t);let e=Kp(l());if(e&&(r||a.clicked))return C(e,a.i,a.factors);a.clicked=!0,v()}else if(!r){if(!l().length){let n=_n(e.ray(t),e.content).find(e=>e.object.visible&&e.object.userData.designId);n&&e.pick([n.object.userData.designId])}else if(c()===`mirror`){let n=m(t);if(typeof n==`string`)return e.show({mouse:i,text:n});_(n)}}},O=o=>{let s=c(),u=o.target;if(!s||!l().length||o.metaKey||o.altKey||u&&(u.tagName===`INPUT`||u.tagName===`TEXTAREA`||u.isContentEditable))return!1;let f=()=>(o.preventDefault(),o.stopPropagation(),!0);if(o.key===`Control`)return s===`mirror`&&(n=!n,e.show({mouse:i,text:h(),sub:g()}),f());if(o.ctrlKey)return!1;if(Bb[o.key])return t=t===Bb[o.key]?null:Bb[o.key],s===`mirror`?(d(null),e.show({mouse:i,text:t?h():`Click a face to mirror across it`,sub:g()})):e.show({mouse:i,text:t?`${Hb[t]} only`:`even`,sub:`drag a corner, or type 1.5 or 30" and Enter`}),f();if(o.key===`Escape`&&(t||r||a))return k(),v(),f();if(s===`mirror`){if(o.key!==`Enter`||!t)return!1;let e=Jp(l(),t);return e&&_(e),f()}if(Wf(o)&&/^[a-z0-9_.(]$/i.test(o.key)||/^[0-9.]$/.test(o.key)||r&&o.key.length===1&&/[a-z0-9 .,/"'%+\-*()_]/i.test(o.key)||!r&&o.key===`,`)r+=o.key;else if(r&&o.key===`Backspace`)r=r.slice(0,-1);else if(r&&o.key===`Enter`){let n=Kp(l());if(!n)return f();let a=Yp(r,n.size,t,e.read);return a.ok?(r=``,C(n,w(),a),f()):(e.show({mouse:i,text:`${r}▏`,sub:a.error}),f())}else return!1;let p=Kp(l());if(p){let n=r?Yp(r,p.size,t,e.read):null;n?.ok?S(p,w(),n):(d(null),e.show(r?{mouse:i,text:`${r}▏ Enter`,sub:`a factor (1.5) or a size (30")`}:null))}return f()},k=()=>{t=null,n=!1,r=``,a=null,o=null,u(),e.show(null),e.hint(null)};return{active:()=>!!c(),down:T,move:E,up:D,key:O,reset:k,grips:()=>void(c()===`scale`&&v())}}var Gb={light:16250353,dark:1777444},Kb={wallThickness:114.3,counterThickness:38.1,counterOverhang:25.4,openSpace:3657.6};function qb(e,t,n){let r=Math.hypot(n.x,n.z)||1;for(let i of e){let e=(t.x-i.start.x)*i.inward.x+(t.z-i.start.y)*i.inward.y>0,a=(n.x*i.inward.x+n.z*i.inward.y)/r<Jb;i.obj.visible=e&&a}}var Jb=.25,Yb={"cabinet-box":15258541,"face-frame":13212771,door:15921386,"drawer-front":15921386,"drawer-box":14864294,filler:13212771,trim:14203273,"toe-kick":5982777,hood:15921386,appliance:12172995,wall:16052716,counter:9080724,floor:13352873,"shape-soffit":15131096,"shape-beam":11109466,"shape-pipe":12088115,"shape-other":10470368,design:14469284},Xb=304.8,Zb=609.6;function Qb(e,t,n,r,i){let a=e.getAttribute(`uv`),o=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++){let[t,n]=o[e],r=t>n,s=i!==void 0&&e===4;for(let o=0;o<4;o++){let c=e*4+o,l=a.getX(c)*t,u=a.getY(c)*n;s?a.setXY(c,(i.u+(i.flip?-l:l))/Xb,(i.v+u)/Zb):r?a.setXY(c,u/Xb,l/Zb):a.setXY(c,l/Xb,u/Zb)}}return a.needsUpdate=!0,e}var $b=`cabinetcad:redraw`,ex=new Map;function tx(e,t){let n=Nr(br(e.steps));return n?n[`${t}1`]-n[`${t}0`]:null}function nx(e){let t=ex.get(e.name);if(t)return t;let n=new kn().load(`./wood/${e.file}`,()=>window.dispatchEvent(new Event($b)));return n.colorSpace=Jt,n.wrapS=n.wrapT=Gt,n.anisotropy=8,n.repeat.set(Xb/e.size,Zb/e.size),n.center.set(.5,.5),e.grain===`across`&&(n.rotation=Math.PI/2),ex.set(e.name,n),n}function rx(e){let t=[];for(let[n,r,i,a]of Nn(e.map(e=>({x:e.s,y:e.t,z:e.z}))))for(let o of[n,r,i,n,i,a])t.push(e[o].s,e[o].z,e[o].t);let n=new Wt;return n.setAttribute(`position`,new st(t,3)),n.computeVertexNormals(),n}function ix(e,t,n,r){let i=e.s1-e.s0,a=e.z1-e.z0,o=e.t1-e.t0;if(e.corners){let r=new K(rx(e.corners),t),i=new dt;return i.position.set(e.start.x,0,e.start.y),i.rotation.y=Math.atan2(-e.dir.y,e.dir.x),i.add(r),n&&i.add(new yt(new On(r.geometry,20),n)),i}let s=new K(Qb(new on(i,a,o),i,a,o,r),t),c=new dt;if(c.position.set(e.start.x,0,e.start.y),c.rotation.y=Math.atan2(-e.dir.y,e.dir.x),s.position.set(e.s0+i/2,e.z0+a/2,e.t0+o/2),c.add(s),n){let e=new yt(new On(s.geometry),n);e.position.copy(s.position),c.add(e)}return c}function ax(e,t,n){let r=e.build?t?.get(e.build.materialId):void 0,i=r?K_(r.id,r.name):null,a=i&&!e.finish?.paint?J_(i,r.id,r.thickness).edge:void 0;return a?vv(a,n.detail):null}function ox(e,t,n,r){let i=e.geometry,{width:a,height:o,depth:s}=i.parameters;Qb(i,a,o,s);let c=a<=o&&a<=s?0:o<=s?1:2,l=O_(i,[a,o,s],{thin:c,edges:r});if(e.material=r?l.map(e=>e===`edge`?n:t):[0,1,2].flatMap(e=>[e===c?t:n,e===c?t:n]),!r){i.clearGroups();for(let e=0;e<6;e++)i.addGroup(e*6,6,e)}}var sx=10,cx={frames:0,moves:0};function lx(t){let r=(0,Y.useRef)(null),[i,a]=(0,Y.useState)(0),[s,c]=(0,Y.useState)(f);(0,Y.useEffect)(()=>{let e=()=>c(f());return window.addEventListener(ie,e),()=>window.removeEventListener(ie,e)},[]);let[l,d]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let e=()=>{_v(),d(e=>e+1)};return window.addEventListener(O,e),()=>window.removeEventListener(O,e)},[]);let[m,v]=(0,Y.useState)(null),[x,E]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{m&&E(null)},[m]);let k=(0,Y.useRef)(v);k.current=v;let M=(0,Y.useRef)(null),N=(0,Y.useRef)(m);N.current=m,M.current=m?.designId??null;let[P,te]=(0,Y.useState)(null),re=(0,Y.useRef)(null),oe=(0,Y.useRef)(()=>{});re.current=P;let[se,ce]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{m&&te(null)},[m]);let[ue,de]=(0,Y.useState)([]),[fe,me]=(0,Y.useState)(null),I=t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[],L=ze(I,m?.designId??null,ue,fe),ge=(0,Y.useRef)([]);ge.current=L;let ve=(0,Y.useRef)(null);ve.current=fe;let ye=(0,Y.useRef)(de),be=(0,Y.useRef)(me);(0,Y.useEffect)(()=>{fe&&(!m||I.find(e=>e.id===m.designId)?.group!==fe)&&me(null)},[m?.designId,m===null]);let[xe,Se]=(0,Y.useState)(kb),we=(0,Y.useRef)(xe);we.current=xe;let[Te,Ee]=(0,Y.useState)(()=>new Set),Oe=e=>Ee(t=>{let n=e.every(e=>t.has(e)),r=new Set(t);for(let t of e)n?r.delete(t):r.add(t);return r});(0,Y.useEffect)(()=>Se(e=>Mb(e,I)),[I.map(e=>e.id).join()]),(0,Y.useEffect)(()=>{let e=je.current;if(!e)return;let t=I.find(t=>t.id===e.designId);Lg(e,t)?(Ie.current=!0,je.current=kg(e,t)):Re.current&&Lg(Re.current,t)?(je.current=Re.current,Re.current=null,Pe.current()):Ie.current&&Ne.current()},[I]),(0,Y.useEffect)(()=>Se(kb),[t.roomId,t.sketch]);let[z,ke]=(0,Y.useState)(null),je=(0,Y.useRef)(null),V=(0,Y.useRef)(()=>{}),Ne=(0,Y.useRef)(()=>{}),Pe=(0,Y.useRef)(()=>{}),Ie=(0,Y.useRef)(!1),Re=(0,Y.useRef)(null),Be=(0,Y.useRef)(null);Be.current=z;let H=e=>{e&&je.current&&Ne.current(),Be.current=e,ke(e)},U=(0,Y.useRef)(pe(De(),Fe())),[Ve,He]=(0,Y.useState)(!1),We=(0,Y.useRef)(!1);We.current=Ve;let Ge=(0,Y.useRef)(()=>{});(0,Y.useEffect)(()=>{t.toolAsk&&t.sketch&&(Ge.current(t.toolAsk),t.onToolAsked?.())},[t.toolAsk,t.sketch]);let[qe,Je]=(0,Y.useState)(()=>pe(De(),Fe())),[Ye,Xe]=(0,Y.useState)(!0),[$e,tt]=(0,Y.useState)(0),[nt,it]=(0,Y.useState)(!1),at=(e,n)=>{let r=(t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[]).filter(e=>n.includes(e.id));if(!r.length)return;let i=di(t.job,r,e),a=J.current;a&&Ob(a.content,null),Cy(i,(a?ay(a,n):void 0)??iy(i.designs)),a&&Ob(a.content,Cn.current),it(!0)},[ot]=(0,Y.useState)(()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: coarse)`).matches),st=ee(g);(0,Y.useEffect)(()=>{if(!(st&&t.sketch))return;let e=r.current?.parentElement;if(!e)return;let n=()=>e.style.setProperty(`--sketch-top`,`${Math.max(0,Math.round(e.getBoundingClientRect().top+window.scrollY))}px`);n(),window.addEventListener(`resize`,n);let i=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return i?.observe(document.body),()=>{window.removeEventListener(`resize`,n),i?.disconnect(),e.style.removeProperty(`--sketch-top`)}},[st,t.sketch]);let ct=(0,Y.useRef)(!1),lt=(0,Y.useRef)(null),[ft,mt]=(0,Y.useState)(null),[gt,_t]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{_t(e=>e&&e!==m?.designId?null:e)},[m?.designId]),jd(r,!!t.sketch);let vt=(0,Y.useRef)(mt);vt.current=mt,(0,Y.useEffect)(()=>{if(!ft)return;let e=()=>mt(null);return window.addEventListener(`pointerdown`,e),()=>window.removeEventListener(`pointerdown`,e)},[ft]);let W=(0,Y.useRef)(!1);W.current=!!t.sketch;let Ct=(0,Y.useRef)(null),[Et]=(0,Y.useState)(()=>_f(null)),Ot=(0,Y.useRef)(()=>{}),At=Et.set,jt=(0,Y.useRef)(()=>{}),Nt=(0,Y.useRef)(t.job);Nt.current=t.job;let Pt=(0,Y.useRef)(t.run);Pt.current=t.run;let It=(0,Y.useRef)(t.roomId);It.current=t.roomId;let Lt=()=>Nt.current.rooms?.find(e=>e.id===It.current)?.flats??[],zt=(0,Y.useRef)(null),Bt=(0,Y.useRef)(E),Gt=(0,Y.useRef)(new Set),Kt=(0,Y.useRef)(()=>null);Kt.current=e=>{if(!t.run)return null;let n=Lt(),{shape:r,rect:i,on:a}=Sg(e),o=e.flatId??gi([...n,...[...Gt.current].map(e=>({id:e}))]),s=n.find(e=>e.id===o);return s&&s.shape===r&&JSON.stringify(s.rect)===JSON.stringify(i)&&Di(s,a)||(Gt.current.add(o),t.run({name:`flat.add`,inputs:{roomId:t.roomId,id:o,shape:r,rect:i,on:a}})),o};let qt=(0,Y.useRef)(()=>null);qt.current=(e,t)=>{let n=e.kind===`floor`?e.stand?{kind:`floor`,stand:e.stand}:{kind:`floor`}:{kind:`face`,designId:e.designId,face:{axis:e.face.axis,side:e.face.side,at:e.face.at,rect:e.face.rect}};return[...Lt()].reverse().find(e=>Di(e,n)&&ui(e,t))??null};let Jt=(0,Y.useRef)(null),Xt=e=>{let n=Jt.current;Jt.current=null,t.run?.(n?{...e,inputs:{...e.inputs,flatId:n}}:e),n&&E(e=>e===n?null:e)},Zt=(0,Y.useRef)(new Map),en=(0,Y.useRef)(()=>{}),tn=(0,Y.useRef)(()=>{}),nn=(0,Y.useRef)([]),rn=(0,Y.useMemo)(()=>li(t.materials),[t.materials]);nn.current=rn;let an=(0,Y.useRef)(()=>{}),on=(0,Y.useRef)(()=>{}),sn=(0,Y.useRef)(_f(null)).current,cn=sn.set,ln=(0,Y.useRef)(`in`);ln.current=t.inputUnit??`in`;let dn=(0,Y.useRef)(void 0);dn.current=t.display;let[fn,pn]=(0,Y.useState)(!1),[mn,vn]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let e=!0;return Fr().then(()=>e&&pn(!0),()=>e&&vn(!0)),()=>{e=!1}},[]);let[bn,Sn]=(0,Y.useState)(0),[q]=(0,Y.useState)(()=>pb()),Cn=(0,Y.useRef)(null),wn=(0,Y.useRef)(Xg()),Tn=(0,Y.useRef)(new Map),En=(0,Y.useRef)([]),Dn=(0,Y.useRef)(Zg()).current,[kn,An]=(0,Y.useState)(!1),jn=(0,Y.useRef)(e=>{Cn.current=e,An(!!e),J.current&&Ob(J.current.content,e)}),Mn=(0,Y.useRef)(()=>{}),[Nn,Pn]=(0,Y.useState)(null),J=(0,Y.useRef)(null),Fn=(0,Y.useRef)(t.onSelectCabinet);Fn.current=t.onSelectCabinet;let In=(0,Y.useRef)(t.onOpenCabinet);In.current=t.onOpenCabinet;let Ln=(0,Y.useRef)(null),Rn=(0,Y.useRef)(!!t.hidden);(0,Y.useEffect)(()=>{let e=r.current,t=new yn({antialias:!0,powerPreference:`high-performance`}),n=Vu();n&&(t.shadowMap.enabled=!0,t.shadowMap.type=2,t.shadowMap.autoUpdate=!1);let i=()=>{t.setClearColor(getComputedStyle(document.documentElement).getPropertyValue(`--view-back`).trim()||Gb[f()]),J.current?.invalidate()};i(),window.addEventListener(ie,i),t.localClippingEnabled=!0,e.appendChild(t.domElement),t.domElement.addEventListener(`webglcontextrestored`,()=>{Qu(t),d(e=>e+1)});let a=new hn,{sky:s,sun:c,fill:l}=Hu(n);a.add(s,c,c.target,l);let m=new Ft(45,1,50,1e5),g=new Rt(m,t.domElement);g.enableDamping=!0,g.mouseButtons=un(!1),g.zoomToCursor=!0,g.zoomSpeed=Ih,g.touches={ONE:Vt.ROTATE,TWO:Vt.DOLLY_PAN};let v=new dt;a.add(v);let x=xn({camera:m,controls:g,el:t.domElement,content:v,work:()=>cd(v,W.current)?.box??null}),S=Yg(()=>performance.now()),E=!1,O=Ze(),P=0,ee=!1,se=!1,ue=!1,de=0,fe=C(),pe=()=>{let e=_({quality:O,rich:n,device:window.devicePixelRatio,moving:ue,step:P,sharpMoving:ee});t.getPixelRatio()!==e&&t.setPixelRatio(e);let r=o({quality:O,rich:n,step:P});t.shadowMap.enabled!==r&&(t.shadowMap.enabled=r,a.traverse(e=>{if(e instanceof K)for(let t of[e.material].flat())t.needsUpdate=!0}),S.changed()),ze.invalidate()},me=()=>{window.clearTimeout(de),ue||(ue=!0,pe())},I=()=>{window.clearTimeout(de),de=window.setTimeout(()=>{ue=!1;let e=P;O===`auto`&&({step:P,sharp:ee,gaveUp:se}=u({step:P,sharp:ee,gaveUp:se},fe.verdict())),P>e&&(ne.said||(ne.said=!0,vp.set(T),window.setTimeout(()=>vp.get()===`Drawing simplified to keep up · View › Drawing quality`&&vp.set(null),8e3))),pe()},220)},L=()=>{O=Ze(),P=0,ee=!1,se=!1,pe()};window.addEventListener(w,L);let _e=h(),R=0,xe=document.createElement(`div`);xe.className=`speed-meter`,xe.setAttribute(`aria-hidden`,`true`),xe.hidden=!_e,e.appendChild(xe);let Se=-1/0,Ce={calls:0,triangles:0,lines:0,width:0,height:0,shaders:0,built:0,resized:!1,moving:[]},Te=[],Ee=new ut,De=``,Oe=()=>`${P?`${O} (stepped down ${P})`:O}${ee?` · sharp while moving`:``}`,z=()=>({frameMs:[...fe.frames()],moveMs:R,pieces:$e,pixelRatio:t.getPixelRatio(),quality:Oe(),draw:{...Ce,moving:[...Te]}}),B=0,ke=()=>{window.clearTimeout(B),B=0;let e=z();window.__sketchStats=e,xe.replaceChildren(...n_(e,Qg,Ce.width?e.draw:null).map(e=>{let t=document.createElement(`div`);return t.textContent=e,t})),Se=performance.now()},Ae=!1,Fe=()=>{_e=h(),xe.hidden=!_e,_e&&(ke(),Ae=!0),ze.invalidate()},Ie=e=>{A(e)&&(e.preventDefault(),F())};window.addEventListener(D,Fe),window.addEventListener(`keydown`,Ie);let ze=qg(()=>{fe.drawn(ue);let e=g.update();J.current&&qb(J.current.faces,{x:m.position.x,z:m.position.z},{x:g.target.x-m.position.x,z:g.target.z-m.position.z}),t.shadowMap.enabled&&S.take()&&(t.shadowMap.needsUpdate=!0);let n=t.info.programs?.length??0;t.getDrawingBufferSize(Ee);let r=`${Ee.x}×${Ee.y}`,i=performance.now();t.render(a,m),Qg.draw=performance.now()-i,cx.frames++;let o=t.info;if(Object.assign(Ce,{calls:o.render.calls,triangles:o.render.triangles,lines:o.render.lines,width:Ee.x,height:Ee.y,shaders:o.programs?.length??0,built:Math.max(0,(o.programs?.length??0)-n),resized:De!==``&&r!==De}),De=r,ue&&(Te.push(Qg.draw),Te.length>120&&Te.shift()),_e){let e=performance.now()-Se;Ae||e>250?(ke(),Ae=!1):B||=window.setTimeout(ke,250-e)}return e},e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e)),Ve=hp(),He=new Mt({color:1929144,transparent:!0,opacity:.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Ue=new K(new Wt,He);Ue.visible=!1,Ue.raycast=()=>{},Ue.userData.noCut=!0,a.add(Ue);let qe=r_(t,a,m),Je=null,Ye=null,Xe=(e,t)=>{if(e!==Je){if(Ye&&a.remove(Ye),Ye=null,Je=e,e){Ye=new dt,Ye.userData.noCut=!0;for(let t of v.children)t.userData.designId===e&&(t.updateMatrixWorld(!0),t.traverse(e=>{if(!(e instanceof K)||!e.visible)return;let t=new K(e.geometry,He);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld),t.raycast=()=>{},Ye.add(t)}));a.add(Ye)}ze.invalidate()}let n=e?Gt().find(t=>t.id===e):null,r=t??Ve.place(),i=gp.get();if(!n)return void(i&&gp.set(null));i&&i.name===n.name&&i.index===r.index&&i.count===r.count||gp.set({name:n.name,index:r.index,count:r.count})},Qe=[],$e=0,et=e=>mp(_n(pt(e),v).filter(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.object.userData.designId&&e.face)),tt=new K(new rt(2400,2400),new Mt({color:1929144,transparent:!0,opacity:.08,side:2,depthWrite:!1}));tt.visible=!1,tt.raycast=()=>{},tt.userData.noCut=!0,a.add(tt);let nt=e=>{e?(tt.visible=!0,tt.rotation.set(0,e.axis===`x`?Math.PI/2:0,0),e.axis===`y`?tt.position.set(e.across,1200,e.at):tt.position.set(e.at,1200,e.across),ze.invalidate()):tt.visible&&(tt.visible=!1,ze.invalidate())};Ot.current=nt,J.current={renderer:t,scene:a,camera:m,controls:g,content:v,framed:null,faces:[],sun:c,invalidate:ze.invalidate,shadowsChanged:S.changed,clearHover:()=>Xe(null),pickables:()=>{qe.soon(),Qe=$t(v),$e=new Set(Qe.map(e=>e.mesh.userData.designId??e.mesh.userData.cabinetId).filter(Boolean)).size}},pe(),g.addEventListener(`start`,()=>(E=!0,me())),g.addEventListener(`end`,()=>(E=!1,I())),g.addEventListener(`change`,ze.invalidate),window.addEventListener($b,ze.invalidate);let it=()=>{let n=e.clientWidth||400,r=e.clientHeight||300;t.setSize(n,r,!1),t.domElement.style.width=`100%`,t.domElement.style.height=`100%`,m.aspect=n/r,m.updateProjectionMatrix(),ze.invalidate()},at=new ResizeObserver(it);at.observe(e),it();let st=lh({renderer:t,camera:m,content:v,jobNow:Nt,roomNow:It,sketchNow:W,unitNow:ln,setHint:At,formatNow:dn}),{cabinetAt:ft,rayAt:pt,pointOn:mt,toWorld:ht,toScreen:gt,featuresOf:_t,inRoom:yt,snapSpot:bt,targetAt:Ct,readLen:wt,fmt:Dt}=st,kt=null,Lt=null,Gt=()=>Nt.current.rooms?.find(e=>e.id===It.current)?.designs??[],Jt=e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},Yt=(e,t,n)=>{let r=new Ht;for(let t of v.children)t.userData.designId===e&&r.expandByObject(t);return!r.isEmpty()&&[r.min.x,r.max.x].every(e=>[r.min.y,r.max.y].every(i=>[r.min.z,r.max.z].every(r=>{let a=gt(new G(e,i,r));return a.x>=Math.min(t.x,n.x)&&a.x<=Math.max(t.x,n.x)&&a.y>=Math.min(t.y,n.y)&&a.y<=Math.max(t.y,n.y)})))},Xt=null,Qt=e=>{e.preventDefault();let t=Xt&&Math.hypot(e.clientX-Xt.x,e.clientY-Xt.y)>4;if(Xt=null,t||!Pt.current)return;Of.on&&(rn.take(),Wn(),ar()&&ir());let n=_n(pt(e),v).find(e=>e.object.visible&&e.object.userData.designId);if(!n)return;let r=n.object.userData.designId;k.current({designId:r,face:n.face?qm(n):null}),vt.current({designId:r,x:e.clientX,y:e.clientY})},rn=Gf(),sn=t=>{let n=lt.current;if(!n)return;if(!t)return void(n.hidden=!0);let r=e.getBoundingClientRect();n.style.left=`${t.clientX-r.left}px`,n.style.top=`${t.clientY-r.top}px`,n.hidden=!1},fn=Fy(),pn=Iy(),mn=e=>{if(!Pt.current)return!1;let t=_n(pt(e),v).find(e=>e.object.visible&&e.object.userData.designId);if(!t)return!1;Wn(),ar()&&ir(),an.current();let n=t.object.userData.designId;return k.current({designId:n,face:t.face?qm(t):null}),vt.current({designId:n,x:e.clientX,y:e.clientY}),!0},gn=Le(),vn=e=>{if(Pe.current(),kf(e),e.pointerType===`touch`&&fn.down(e.pointerId,e.clientX,e.clientY),e.pointerType===`touch`&&gn.down(e.pointerId)===`pinch`)rn.cancel(),kt=null,Wn(),Be.current&&!Be.current.b&&H(null),sn(null),ar()&&ir(),cr.active()&&(cr.reset(),cr.grips());else{if(e.pointerType===`touch`&&e.isPrimary&&(rn.down(e,()=>(sn(null),mn({clientX:e.clientX,clientY:e.clientY}))),sn(e)),e.button===2&&(Xt={x:e.clientX,y:e.clientY}),kt={x:e.clientX,y:e.clientY},e.button===0&&e.pointerType!==`touch`&&W.current&&U.current===`select`){let t=Ct(pt(e));t!==`blocked`&&t!==`curved`&&t.kind===`floor`&&(Lt=Jt(e),g.enabled=!1)}if(e.button===0&&qn()&&!ar()&&Kn.down(e))return void(g.enabled=!1);e.button===0&&$n()&&!ar()&&er(e),sr()&&(Cn.current&&rn.cancel(),or.down(e)),cr.active()&&cr.down(e)&&rn.cancel(),Gn(e),zn(e)}},bn=()=>W.current&&U.current===`tape`,Sn=c_({spot:bt,mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},show:(e,t)=>{if(cn(t),!e)return void(t||At(null));At(Mh(e,e=>gt(new G(e.x,e.z,e.y))))},sight:e=>({origin:yt(pt(e).ray.origin),dir:yt(pt(e).ray.direction)}),steps:()=>b(Nt.current),read:e=>wt(e),format:e=>Dt(e),run:e=>Pt.current?.(e),roomId:()=>It.current}),q=qy({spot:bt,ray:e=>{let t=pt(e).ray;return{origin:yt(t.origin),dir:yt(t.direction),look:yt(m.getWorldDirection(new G))}},mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},show:(e,t)=>{cn(t),ce(e),t||At(null)},format:e=>Dt(e),run:e=>Pt.current?.(e),roomId:()=>It.current}),Dn=()=>W.current&&U.current===`dim`,On=ab({spot:e=>{let n=pt(e),r=Ct(n);if(r===`curved`||r===`blocked`||r.kind!==`face`)return null;let i=mt(n,r),a=_t(r),o=i?ht(r,i):null;if(!i||!o||!a)return null;let s=t.domElement.getBoundingClientRect(),c=2*m.position.distanceTo(o)*Math.tan(m.fov/2*Math.PI/180)/Math.max(1,s.height);return{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,loop:$y(a.segments),mouseAt:i,near:Nf(14)*c}},mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},designs:()=>Nt.current.rooms?.find(e=>e.id===It.current)?.designs??[],show:(e,t)=>{if(cn(t),!e)return void At(null);let n=Nt.current.rooms?.find(e=>e.id===It.current)?.designs?.find(t=>t.id===e.designId),r=Br(e.pts,e.closed).map(t=>{let r=gr(e.axis,e.at,t),i=n?ur(n,r):r;return gt(new G(i.x,i.z,i.y))});At({marker:null,guides:[],path:{pts:r,rubber:null,closed:e.closed}})},read:e=>wt(e),run:e=>Pt.current?.(e),roomId:()=>It.current,giveBack:(e,t)=>{Ge.current(e.shape===`circle`?`circle`:e.shape===`line`?`line`:`rect`),H({...e,typing:t})}});oe.current=e=>On.start(e);let kn=()=>W.current&&U.current===`follow`,An=()=>W.current&&U.current===`board`,Nn=tp({spot:e=>{let t=bt(e);if(!t)return null;let n=_n(pt(e),v).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);if(!n||n.object.userData.floor)return{at:t.at,face:`floor`};if(!n.object.userData.designId||!t.plane)return{at:t.at,face:null};let r=n.face.normal.clone().transformDirection(n.object.matrixWorld),i={x:r.x,y:r.z,z:r.y},a=[`x`,`y`,`z`].find(e=>Math.abs(Math.abs(i[e])-1)<1e-4);return{at:t.at,face:a?{normal:a,side:i[a]>0?1:-1}:null}},onFlat:(e,t,n)=>{let r=n===`x`?new G(1,0,0):n===`y`?new G(0,0,1):new G(0,1,0),i=new Tt().setFromNormalAndCoplanarPoint(r,new G(t.x,t.z,t.y)),a=pt(e).ray.intersectPlane(i,new G);return a?yt(a):null},mouse:Jt,show:(e,t)=>{if(cn(t),!e)return;let n=e.map(e=>gt(new G(e.x,e.z,e.y)));At({...Et.get()??{marker:null,guides:[]},path:{pts:n,rubber:null,closed:!0}})},read:e=>wt(e),format:e=>Dt(e),run:e=>Pt.current?.(e),roomId:()=>It.current,stock:()=>qf(nn.current,Kf.get()),plane:()=>bf.get()});tn.current=()=>(Sn.reset(),q.reset(),On.reset(),Nn.reset(),Jn.reset());let{drawing:Pn,drawDown:zn,drawMove:Bn,drawUp:Vn,drawKey:Hn,lineHint:Un,cancelPress:Wn,selectDown:Gn}=Dg(st,{renderer:t,camera:m,content:v,toolNow:U,sketchNow:W,draftNow:Be,finishNow:jt,pickTool:Ge,pickRef:k,putDraft:H,setHint:At,setCarryInfo:cn,coarse:ot,holdView:e=>void(g.enabled=!e),showPlane:nt,pickedNow:N,keepFlat:Kt,flatAt:qt,pickedFlat:zt}),Kn=i_({under:e=>{let t=Ct(pt(e));if(t===`blocked`||t===`curved`)return null;let n=mt(pt(e),t);return n?{target:t,q:n}:null},pointOn:(e,t)=>mt(pt(e),t),flatAt:(e,t)=>qt.current(e,t),objectOf:e=>Zt.current.get(e)??null,run:e=>Pt.current?.(e),roomId:()=>It.current,redraw:()=>ze.invalidate()}),qn=()=>W.current&&U.current===`move`,Jn=fp(st,{renderer:t,sketchNow:W,toolNow:U,runNow:Pt,roomNow:It,pickRef:k,setHint:At,setCarryInfo:cn}),{edging:Yn,edgeMove:Xn,edgeClick:Zn,edgeKey:Qn}=yh(st,{renderer:t,camera:m,sketchNow:W,toolNow:U,runNow:Pt,roomNow:It,pickRef:k,setHint:At,setCarryInfo:cn}),{moving:$n,startCarry:er,carryMove:tr,carryKey:nr,release:rr,endCarry:ir,current:ar}=Fh(st,{chosenUnder:()=>Je,renderer:t,scene:a,content:v,jobNow:Nt,roomNow:It,sketchNow:W,toolNow:U,runNow:Pt,selectedNow:ge,insideNow:ve,setPickMany:ye,pickRef:k,dropCarry:en,designsNow:Gt,setHint:At,setCarryInfo:cn}),or=Rb({ray:e=>pt(e),mouse:Jt,content:v,get:()=>Cn.current,set:e=>jn.current(e),show:e=>cn(e),read:e=>wt(e),format:e=>Dt(e),step:Fd}),sr=()=>W.current&&U.current===`section`;Mn.current=or.reset;let cr=Wb({ray:e=>pt(e),mouse:Jt,toScreen:gt,spot:e=>bt(e)?.at??null,scene:a,content:v,toolNow:U,sketchNow:W,roomNow:It,designs:Gt,selected:ge,pick:e=>{ge.current=e,ye.current(e.length>1?e:[]),k.current(e.length?{designId:e[0],face:null}:null)},run:e=>Pt.current?.(e),read:e=>wt(e),format:e=>Dt(e),hint:At,show:e=>cn(e)});an.current=cr.reset,on.current=cr.grips;let lr=e=>{kf(e),e.pointerType===`touch`&&gn.pinching()||rn.move(e),e.pointerType===`touch`&&(fn.move(e.pointerId,e.clientX,e.clientY),rn.pending()||sn(null)),(e.buttons||Pn()||$n()||sr()||cr.active()||Yn()||bn()||Dn()||kn()||Lt)&&ze.invalidate(),e.buttons&&$n()&&me(),e.buttons&&!E&&S.dragged(),Er.push(e)},dr=e=>{cx.moves++;let t=performance.now();Qg.hover=0;try{fr(e)}finally{R=Math.round((performance.now()-t)*1e3)/1e3,Qg.snap=Math.max(0,R-Qg.hover)}},fr=e=>{if(!(e.pointerType===`touch`&&gn.pinching())&&(!E||!e.buttons||Pn()||$n())){if(W.current&&e.pointerType===`mouse`&&!e.buttons&&!Be.current&&!ar()&&pp.has(U.current)){let t=performance.now(),n=et(e);Ve.over(e.clientX,e.clientY,n.map(e=>e.id)),Xe(Ve.chosen()),Qg.hover=performance.now()-t}else Je&&(e.buttons===0||!pp.has(U.current))&&Xe(null);if(Lt){let t=Jt(e);At({marker:null,guides:[],path:{pts:[Lt,{x:t.x,y:Lt.y},t,{x:Lt.x,y:t.y}],rubber:null,closed:!0}})}else{if(sr())return or.move(e);if(cr.active())return cr.move(e);if(bn())return Sn.move(e);if(An())return Nn.move(e);if(Jn.angling())return Jn.move(e);if(Dn())return q.move(e);if(kn())return On.move(e);if(Yn()&&Xn(e),hr(Jt(e)),Kn.holding())return Kn.move(e);if($n())return tr(e);Pn()&&Bn(e)}}},pr=e=>{e.pointerType===`mouse`&&Xe(null),e.pointerType!==`touch`&&At(null)},{freeKey:mr,mouseAt:hr,mouse:_r}=gg({camera:m,controls:g,content:v,sketchNow:W,toolNow:U,draftNow:Be,runNow:Pt,unitNow:ln,pickTool:Ge,carried:ar,setCarryInfo:cn}),vr=``,yr=null,br=e=>{let t=je.current;if(vr||e)return cn({mouse:_r(),text:`${vr}▏ Enter`,sub:e??(t?Wg(t):``)});cn(null)};V.current=()=>{let e=je.current;e&&(vr=``,yr=e,cn({mouse:_r(),text:Kg(e,st.fmt),sub:Wg(e)}))},Ne.current=()=>{let e=!!je.current||!!vr;je.current=null,yr=null,Re.current=null,vr=``,e&&cn(null)},Pe.current=()=>{je.current&&!vr&&cn(null)};let xr=e=>{let t=je.current;if(!t||!W.current||Be.current||ar()||e.ctrlKey||e.metaKey||e.altKey)return!1;let n=e.target;if(n&&(n.tagName===`INPUT`||n.tagName===`TEXTAREA`||n.isContentEditable))return!1;if(yr!==t&&(yr=t,vr=``),M.current!==t.designId||!Lg(t,st.designNow(t.designId))){let n=Re.current;return n&&M.current===t.designId&&Lg(n,st.designNow(t.designId))?(je.current=n,yr=n,Re.current=null,xr(e)):(Ne.current(),!1)}let r=()=>(e.preventDefault(),e.stopPropagation(),!0);if(vr&&e.key===`Escape`)return vr=``,br(),r();if(vr&&e.key===`Backspace`)return vr=vr.slice(0,-1),br(),r();if(vr&&e.key===`Delete`)return r();if(vr&&e.key===`Enter`){let e=/⌀|dia(?![a-z_])|^\s*d(?=\s*[\d.(])/i.test(vr),n=vr.replace(/⌀|dia(?![a-z_])|^\s*d(?=\s*[\d.(])/gi,``),i=st.partsSoFar(n);if(!i.length||i.some(e=>e===null))return br(`That isn't a size: 24,24,24`),r();let a=st.splitTop(n).map(e=>{let t=st.readLen(e);return t.ok?t.expr:void 0}),o=t.kind===`piece`?st.designNow(t.hostId):void 0,s=st.designNow(t.designId)?.steps??[],c=t.kind===`push`?Ig(t,s):t,l=Ug(c,{sizes:i,across:e,names:a,unit:ln.current},o);return typeof l==`string`?(br(l),r()):(Pt.current?.({name:`design.setStep`,inputs:{roomId:It.current,designId:l.designId,...l.inputs,...c.kind===`push`?{step:Fg(c,s)}:{}}}),Re.current=c,je.current={...l.next,sits:void 0},V.current(),r())}let i=t.kind===`round`||(t.kind===`piece`||t.kind===`push`)&&t.round;return Gg(e.key,vr,(Nt.current.sizes??[]).map(e=>e.name),i)?(vr+=e.key,br(),r()):(vr||Pe.current(),!1)},Sr=!1;t.domElement.addEventListener(`pointerenter`,()=>Sr=!0),t.domElement.addEventListener(`pointerleave`,()=>Sr=!1);let Cr=e=>{if(W.current&&!Rn.current&&(e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()===`a`){let t=e.target;if((!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&t.tagName!==`SELECT`&&!t.isContentEditable)&&!Be.current&&!document.querySelector(`.modal-back, .command-back`)){e.preventDefault(),e.stopPropagation();let t=ae(Gt(),ve.current,we.current.ids);ye.current(t),k.current(t.length?{designId:t[0],face:null}:null);return}}if(e.key===`Tab`&&Sr&&W.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&pp.has(U.current)&&!Be.current&&Ve.place().count>1){e.preventDefault(),e.stopPropagation();let t=Ve.chosen();Ve.next(),Xe(Ve.chosen()),U.current===`select`&&t&&M.current===t&&k.current({designId:Ve.chosen(),face:null});return}if(e.key===`Tab`&&Sr&&W.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&Cf.has(U.current)&&!Be.current&&!Nn.active()){e.preventDefault(),e.stopPropagation(),bf.set(Sf(bf.get())),bf.get()===`flat`&&Ot.current(null);return}if(bn()&&Sn.key(e)||An()&&Nn.key(e)||Jn.key(e)||sr()&&or.key(e)||cr.key(e)||Dn()&&q.key(e)||kn()&&On.key(e))return;if(W.current&&re.current&&(e.key===`Delete`||e.key===`Backspace`&&ux)){e.preventDefault(),e.stopPropagation(),Pt.current?.({name:`dim.remove`,inputs:{roomId:It.current,dimId:re.current}}),te(null);return}if(Qn(e)||nr(e)||xr(e)||mr(e))return;let t=Be.current;if(W.current&&!t&&(e.key===`Delete`||e.key===`Backspace`&&ux)&&M.current){let t=e.target;if(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable){e.preventDefault(),e.stopPropagation();let t=ge.current;Pt.current?.(t.length>1?{name:`design.removeMany`,inputs:{roomId:It.current,designIds:t}}:{name:`design.remove`,inputs:{roomId:It.current,designId:M.current}}),k.current(null);return}}if(e.key===`Escape`&&t)return H(null);if(W.current&&!t&&zt.current){let t=e.target;if((!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(e.key===`Delete`||e.key===`Backspace`&&ux))return e.preventDefault(),Pt.current?.({name:`flat.remove`,inputs:{roomId:It.current,flatId:zt.current.id}}),Bt.current(null);if(e.key===`Escape`)return Bt.current(null)}if(e.key===`Escape`&&!t&&W.current&&U.current===`select`&&M.current)return ye.current([]),ve.current?be.current(null):k.current(null);Hn(e)},wr=e=>{kf(e);let n=e.pointerType===`touch`&&rn.up();if(sn(null),e.pointerType===`touch`){let t=fn.up(e.pointerId);t&&ct.current&&window.dispatchEvent(new KeyboardEvent(`keydown`,{key:t===`undo`?`z`:`y`,ctrlKey:!0}))}if(e.pointerType===`touch`&&gn.up(e.pointerId)){sr()&&or.up(e,null);return}if(n)return;let r=!!kt&&!Pf(e,kt);if(Lt){let t=Lt,n=Jt(e);if(Lt=null,g.enabled=!0,At(null),Math.hypot(n.x-t.x,n.y-t.y)>4){let r=p(Gt(),e=>Yt(e,t,n)),i=e.shiftKey?[...new Set([...ge.current,...r])]:r;ye.current(i),k.current(i.length?{designId:i[0],face:null}:null);return}}if(sr())return or.up(e,kt);if(cr.active())return cr.up(e,kt);if(kn()){e.button===0&&r&&On.click(e);return}if(Dn()){e.button===0&&r&&q.click(e);return}if(bn()){e.button===0&&r&&Sn.click(e);return}if(An()){e.button===0&&r&&Nn.click(e);return}if(Jn.angling()){e.button===0&&r&&Jn.click(e);return}if(Yn()){e.button===0&&r&&Zn(e);return}if(Kn.holding()){Kn.up(e,kt),Kn.holding()||(g.enabled=!0);return}if($n())return rr(e,kt);if(Pn()&&Vn(e,kt)||!r)return;if(e.pointerType===`touch`&&ct.current&&U.current===`select`&&pn.tap(e.clientX,e.clientY)){let t=pt(e),n=_n(t,v).find(e=>e.object.visible&&e.object.parent?.visible!==!1)?.point??t.ray.intersectPlane(new Tt(new G(0,1,0),0),new G);n&&(Ly(m.position,g.target,n),g.update(),ze.invalidate())}if(W.current&&U.current===`delete`){let t=_n(pt(e),v).find(e=>e.object.visible&&e.object.userData.designId),n=Ct(pt(e)),r=n!==`blocked`&&n!==`curved`?mt(pt(e),n):null,i=n!==`blocked`&&n!==`curved`&&r?qt.current(n,r):null;if(i)return void Pt.current?.({name:`flat.remove`,inputs:{roomId:It.current,flatId:i.id}});if(t){let e=le(Gt(),t.object.userData.designId,ve.current);Pt.current?.(e.length>1?{name:`design.removeMany`,inputs:{roomId:It.current,designIds:e}}:{name:`design.remove`,inputs:{roomId:It.current,designId:e[0]}}),k.current(null)}return}if(W.current&&U.current===`select`&&!e.shiftKey){let t=Ct(pt(e)),n=t!==`blocked`&&t!==`curved`?mt(pt(e),t):null,r=t!==`blocked`&&t!==`curved`&&n?qt.current(t,n):null;if(r){k.current(null),ye.current([]),Bt.current(r.id);return}Bt.current(null)}let i=t.domElement.getBoundingClientRect(),a=new Ut;a.setFromCamera(new ut((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),m);let o=_n(a,v).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&(e.object.userData.designId||e.object.userData.cabinetId));if(o?.object.userData.designId&&o.face){let t=o.object.userData.designId,n=o;if(W.current&&!e.shiftKey&&e.pointerType===`mouse`){let r=et(e),i=Ve.click(e.clientX,e.clientY,r.map(e=>e.id),M.current),a=r.find(e=>e.id===i);a&&(t=a.id,n=a.hit),Xe(t)}if(W.current&&(e.shiftKey||Of.on&&We.current)){let e=y(Gt(),ge.current,t,ve.current);ye.current(e.many),k.current(e.primary?{designId:e.primary,face:null}:null);return}ye.current([]),k.current({designId:t,face:qm(n)});return}if(W.current&&U.current===`select`&&!o)return k.current(null);let s=ft(e);s&&Fn.current(s)},Tr=e=>{if(W.current&&U.current===`select`){let t=_n(pt(e),v).find(e=>e.object.visible&&e.object.userData.designId&&e.face),n=t?.object.userData.designId,r=Gt().find(e=>e.id===n)?.group;if(t&&n&&r){be.current(r),ye.current([]),k.current({designId:n,face:qm(t)});return}}let t=ft(e);t&&In.current?.(t)},Er=Jg(dr,e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e));t.domElement.addEventListener(`pointerdown`,e=>(Er.flush(),vn(e),ze.invalidate())),t.domElement.addEventListener(`pointerup`,e=>(Er.flush(),wr(e),S.changed(),ze.invalidate(),ue&&!E&&I())),t.domElement.addEventListener(`wheel`,()=>(Pe.current(),ze.invalidate()),{passive:!0}),t.domElement.addEventListener(`pointercancel`,e=>{rn.cancel(),sn(null),e.pointerType===`touch`&&fn.cancel(e.pointerId),Wn(),e.pointerType===`touch`&&gn.up(e.pointerId)});let Dr=Me(t.domElement);t.domElement.addEventListener(`pointermove`,lr),t.domElement.addEventListener(`pointerleave`,pr),window.addEventListener(`keydown`,Cr,!0),window.addEventListener(`keydown`,ze.invalidate),window.addEventListener(`keyup`,Sn.keyUp),t.domElement.addEventListener(`dblclick`,Tr),t.domElement.addEventListener(`contextmenu`,Qt),g.addEventListener(`change`,()=>{on.current();let e=Be.current;e?.shape===`line`&&W.current&&Un(e)}),ze.invalidate();let Or=St(`3D view`,t,e,{stop:()=>ze.stop(),redraw:()=>ze.invalidate()});Ln.current=Or,Or.setHidden(Rn.current);let kr=()=>{t.render(a,m);let e=t.domElement,n=document.createElement(`canvas`);n.width=he.width,n.height=he.height;let r=n.getContext(`2d`);if(!r||!e.width||!e.height)return null;let i=Ke(e.width,e.height);return r.drawImage(e,i.sx,i.sy,i.sw,i.sh,0,0,n.width,n.height),n.toDataURL(`image/jpeg`,.72)};return j.take=kr,()=>{j.take===kr&&(j.take=null),ze.stop(),Er.cancel(),window.removeEventListener(`keydown`,ze.invalidate),window.removeEventListener($b,ze.invalidate),Or.release(),Ln.current=null,window.removeEventListener(ie,i),window.removeEventListener(w,L),window.removeEventListener(D,Fe),window.clearTimeout(B),window.removeEventListener(`keydown`,Ie),xe.remove(),window.removeEventListener(`keydown`,Cr,!0),window.removeEventListener(`keyup`,Sn.keyUp),at.disconnect(),g.dispose(),Dr(),xt(a);for(let e of Tn.current.values())e.dispose();Tn.current=new Map,En.current=[],wn.current.clear(()=>{}),qe.stop(),Ue.geometry.dispose(),He.dispose(),Qu(t),t.dispose(),t.forceContextLoss(),e.removeChild(t.domElement),x(),J.current=null}},[]),(0,Y.useEffect)(()=>J.current?.invalidate()),(0,Y.useEffect)(()=>{Rn.current=!!t.hidden,Ln.current?.setHidden(!!t.hidden)},[t.hidden]),(0,Y.useEffect)(()=>{let e=J.current;if(!e)return;let r=performance.now();e.clearHover();for(let t of[...e.content.children])e.content.remove(t),t.userData.kept||Dn.drop(t);let i=t.look??`Textured`,a=[i,s,t.materials,t.finishOf,t.sketch,l];if(a.length!==En.current.length||a.some((e,t)=>!Object.is(e,En.current[t]))){wn.current.clear(Dn.drop);for(let e of Tn.current.values())Dn.note(e);Tn.current=new Map,En.current=a}let o=t.job.rooms?.find(e=>e.id===t.roomId),c=[...Ce(t.job,t.roomId,t.parts,Kb,t.notchOf),...Vi(t.job,t.roomId,t.notchOf),...o?qi(o,Kb):[]];e.faces=[];let u=Tn.current,d=(e,t)=>u.get(e)??(u.set(e,t()),u.get(e)),f=d(`edges`,()=>new wt(i===`Sketch`?{color:Ui,transparent:!0,opacity:.85}:i===`Wire`?{color:Gu(s)}:i===`Monochrome`?{color:3815994,transparent:!0,opacity:.7}:{color:5916208,transparent:!0,opacity:.7})),p=d(`selEdges`,()=>new wt({color:1929144})),h=i===`Wire`||i===`Monochrome`||i===`Sketch`?f:d(`boardEdges`,()=>new wt({color:3878175,transparent:!0,opacity:.9})),g=i===`Textured`,_={detail:n({maxTextureSize:e.renderer.capabilities?.maxTextureSize??0,maxAnisotropy:e.renderer.capabilities?.getMaxAnisotropy?.()??1}),scan:nx};$u(g,e.renderer,e.scene);let v=e=>{if(i===`Wire`)return new Mt({transparent:!0,opacity:0,depthWrite:!1,side:2});let t=i===`Sketch`?Hi:i===`Monochrome`?15921646:Yb[e]??14540253;return new gn({color:t,roughness:.85,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})},y=new Map(t.parts.map(e=>[e.id,e])),b=_e(Qe(t.job,t.parts)),x=i===`Textured`||i===`Colored`,S=new Set,C=new Map((o?.designs??[]).filter(e=>e.component).map(e=>[e.id,e.component])),w=m?C.get(m.designId):void 0,T=new Set(c.flatMap(e=>e.kind===`design`&&e.designId&&!(t.sketch&&xe.ids.has(e.designId))?[e.designId]:[])),E=(o?.designs??[]).filter(e=>T.has(e.id)).map(e=>e.steps),D=e.framed!==t.roomId&&q?E.filter(e=>Tr(e)===void 0).length:0,O=fn?qr(E,D>sx?0:30):[],k=new Set(O);for(let n of c){if(t.sketch&&!Nb(xe,n)||t.sketch&&!Ye&&n.kind!==`design`)continue;let r=n.kind===`part`&&n.partId&&x?y.get(n.partId):void 0,a=r?t.finishOf?.(r)??null:null,s=a?a.kind===`paint`?`paint:${a.hex}`:`wood:${a.wood.name}`:n.kind===`part`?n.group??`part`:n.kind===`shape`?`shape-${n.group??`other`}`:n.kind,c=n.kind===`glass`?d(`glass`,()=>new gn({color:12574964,transparent:!0,opacity:i===`Wire`?.15:.35})):a?.kind===`paint`?d(s,()=>new gn({color:new Yt(a.hex),roughness:.55,side:2})):a?.kind===`wood`?d(s,()=>new gn({color:new Yt(a.wood.clearCoat),map:nx(a.wood),roughness:.5,side:2})):d(s,()=>v(s)),l=n.kind===`design`&&i!==`Wire`?!0:i===`Colored`?n.cabinetId!==void 0&&n.cabinetId===t.selectedCabinet:i===`Wire`?n.kind!==`glass`:n.kind===`part`||n.kind===`counter`||n.kind===`shape`||n.kind===`design`,u=(n.cabinetId!==void 0&&n.cabinetId===t.selectedCabinet||n.designId!==void 0&&L.includes(n.designId))&&n.kind!==`glass`&&i!==`Wire`,m=!u&&w!==void 0&&n.designId!==void 0&&C.get(n.designId)===w&&i!==`Wire`,T=(e,t)=>u&&t instanceof gn?d(`${e}|picked`,()=>{let e=t.clone();return e.emissive=new Yt(1929144),e.emissiveIntensity=.28,e}):m&&t instanceof gn?d(`${e}|linked`,()=>{let e=t.clone();return e.emissive=new Yt(1929144),e.emissiveIntensity=.12,e}):t,E=T(s,c),D=n.kind===`design`&&k.has(o?.designs?.find(e=>e.id===n.designId)?.steps);if(n.kind===`design`&&fn&&n.designId&&!D){if(S.has(n.designId))continue;S.add(n.designId);let r=o?.designs?.find(e=>e.id===n.designId),a=r&&i!==`Sketch`?[r,E,l?h:null,Te.has(n.designId),t.materials]:null,s=a?wn.current.take(n.designId,a):void 0;if(s){wn.current.keep(n.designId,a,s),e.content.add(s);continue}let c=r?Hr(r.steps):null;if(c){let o=-kr(r.steps)+(r.at.z??0),s=vd(c,n,o,E,l?h:null);h_(s,c,r.steps,i),Hv(s,c,r,i,t.materials,nx,_.detail);let u=i===`Wire`?null:xd(r,t.materials),d=s.children.find(e=>e instanceof K);if(u&&d){let e=Array.isArray(d.material)?d.material[0]:d.material,n=g?ax(r,t.materials,_):null,i=n??Sd(e);for(let t of Cd(u,c,e,i,h))g&&t instanceof K&&ox(t,e,i,!!n),t.position.y+=o,s.add(t);Td(s)}Te.has(n.designId)&&Od(s),s.traverse(e=>Object.assign(e.userData,{designId:n.designId,lift:o})),a&&(s.userData.kept=!0,wn.current.keep(n.designId,a,s)),e.content.add(s);continue}}let O=n.kind===`part`&&n.partId?b.get(n.partId):void 0,A=ix(n,E,l?n.cabinetId===t.selectedCabinet?p:f:null,O),j=g&&n.kind!==`design`?Ev(n,n.partId?y.get(n.partId):void 0,a,_):null,M=A.children.find(e=>e instanceof K);j&&M&&Dv(M,[n.s1-n.s0,n.z1-n.z0,n.t1-n.t0],j,e=>T(e.key,d(e.key,e.make)),n.partId,O!==void 0),n.cabinetId&&A.traverse(e=>e.userData.cabinetId=n.cabinetId),n.designId&&A.traverse(e=>Object.assign(e.userData,{designId:n.designId,block:n.block,lift:n.z0-n.block.z0})),n.inward&&(n.kind===`wall`||n.kind===`glass`)&&e.faces.push({obj:A,start:n.start,inward:n.inward}),e.content.add(A)}let A=m&&o?.designs?.find(e=>e.id===m.designId),j=m?.face&&c.find(e=>e.designId===m.designId);if(A&&m?.face&&j&&L.length===1&&!(t.sketch&&xe.ids.has(A.id))){let t=m.face,n=j.z0-j.block.z0,r=1.5*t.side;for(let i of Um(t.rect,Array.isArray(t.holes)?t.holes:[])){let a=ix(t.axis===`x`?{...j,s0:t.at+Math.min(0,r),s1:t.at+Math.max(0,r),t0:i.u0,t1:i.u1,z0:i.v0+n,z1:i.v1+n}:t.axis===`y`?{...j,s0:i.u0,s1:i.u1,t0:t.at+Math.min(0,r),t1:t.at+Math.max(0,r),z0:i.v0+n,z1:i.v1+n}:{...j,s0:i.u0,s1:i.u1,t0:i.v0,t1:i.v1,z0:t.at+n+Math.min(0,r),z1:t.at+n+Math.max(0,r)},new Mt({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}),null);a.traverse(e=>e.raycast=()=>{}),a.userData.noCut=!0,e.content.add(a)}}let M=new Ht().setFromObject(e.content),N=new Ht(new G(-300,0,-300),new G(2400,900,2400)),P=M.isEmpty()?N:t.sketch?M.union(N):M;if(t.sketch){let t=P.getSize(new G),n=Math.ceil(Math.max(t.x,t.z,2400)/304.8+4)*304.8*2,r=Ku(s,!0),i=new kt(n,Math.round(n/304.8),r.gridMajor,r.gridMinor);i.position.set(0,.5,0);let a=new dt,o=(e,t)=>{let n=new Wt().setFromPoints([new G(0,0,0),e]);a.add(new bt(n,new wt({color:t})))};o(new G(n/2,1,0),14233637),o(new G(0,1,n/2),3055166),o(new G(0,2400,0),1920984);for(let t of[i,a])t.userData.noCut=!0,t.traverse(e=>e.raycast=()=>{}),e.content.add(t)}{let n=P.getSize(new G),r=P.getCenter(new G),a=Ku(s,!!t.sketch).floor??Yb.floor,o=Ju(),l=new K(new rt(n.x+4e3,n.z+4e3),d(`ground`,()=>new gn({color:i===`Sketch`?Hi:i===`Wire`?s===`dark`?2304046:16250353:i===`Monochrome`?15131871:a,roughness:1,...o?{alphaMap:o,transparent:!0}:{}})));if(l.rotation.x=-Math.PI/2,l.position.set(r.x,-1,r.z),l.userData.floor=!0,g&&!t.sketch){let e={family:`floor`,seed:`floor`};l.material=d(`floor-planks`,()=>{let t=vv(e,_.detail);return o&&(t.alphaMap=o,t.transparent=!0),t});let t=gv(e,_.detail);for(let e of[t.map,t.normalMap,t.roughnessMap])e?.repeat.set((n.x+4e3)/av,(n.z+4e3)/av)}if(e.content.add(l),i===`Sketch`?Gi(e.content):Wu(e.content),e.shadowsChanged(),e.scene.background=i===`Sketch`?new Yt(Hi):null,Uu(e.sun,M.isEmpty()?N:M),e.framed!==t.roomId){e.framed=t.roomId;let n=c.filter(e=>e.kind===`wall`),r=0,i=0;for(let e of n)r+=-e.dir.y*(e.s1-e.s0),i+=e.dir.x*(e.s1-e.s0);Math.hypot(r,i)<1e-6&&(r=.5,i=.87);let a=Math.hypot(r,i)||1,o=cd(e.content,!!t.sketch),s=.42,l=new G(r/a*Math.cos(s),Math.sin(s),i/a*Math.cos(s)),u=ud(e.camera,o?.box??P,l,o?.what===`shapes`?{minRadius:250}:{minRadius:600,minTargetHeight:700,alwaysFill:!0});e.camera.position.copy(u.position),e.controls.target.copy(u.target),e.controls.update()}}if(wn.current.sweep(Dn.drop),Ob(e.content,Cn.current),e.pickables(),Dn.sweep(e.scene,Tn.current.values()),Qg.rebuild=performance.now()-r,O.length)return mb(O,()=>Sn(e=>e+1),{store:q});if(q&&fn){let e=window.setTimeout(()=>void db(q,E),1500);return()=>window.clearTimeout(e)}},[t.job,t.roomId,t.parts,t.selectedCabinet,t.look,t.finishOf,m,ue,fe,i,fn,t.sketch,Ye,bn,xe,s,l,Te]),(0,Y.useEffect)(()=>{let e=J.current;if(!e||!t.sketch)return;let n=Lh(t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[],L.length>1?new Set(L):null,$e),r=!1;for(let t of e.content.children){let e=t.userData.designId;if(!e)continue;let i=t.userData.apartBase??=t.position.clone(),a=n.get(e),o=i.x+(a?.x??0),s=i.y+(a?.z??0),c=i.z+(a?.y??0);(t.position.x!==o||t.position.y!==s||t.position.z!==c)&&(t.position.set(o,s,c),t.updateMatrixWorld(!0),r=!0)}r&&(e.pickables(),e.invalidate())},[$e,t.job,t.roomId,t.look,m,ue,fe,i,fn,t.sketch,Ye,bn,xe,s,Te]),(0,Y.useEffect)(()=>{let e=J.current;if(!e)return;if(Ct.current&&=(e.scene.remove(Ct.current),Ct.current.traverse(e=>{(e instanceof K||e instanceof yt)&&e.geometry.dispose()}),null),!z)return void Ot.current(null);if(z.shape===`line`&&!z.b)return;let n=Id(z),r=new Qt;if(z.shape===`circle`)r.absarc((n.u0+n.u1)/2,(n.v0+n.v1)/2,Math.max(3,(n.u1-n.u0)/2),0,Math.PI*2,!1);else if(z.shape===`line`){let e=fg(z);if(e.length<3)return;r.moveTo(e[0].u,e[0].v);for(let t of e.slice(1))r.lineTo(t.u,t.v);r.closePath()}else{let e=Math.max(n.u1,n.u0+6),t=Math.max(n.v1,n.v0+6);r.moveTo(n.u0,n.v0),r.lineTo(e,n.v0),r.lineTo(e,t),r.lineTo(n.u0,t),r.closePath()}let i=z.depth??0,a=new Dt(r,{depth:Math.max(2,Math.abs(i)),bevelEnabled:!1,curveSegments:48}),o=(e,t,n)=>new G(e,n,t),s=new dt,c=new G(1,0,0),l=new G(0,0,1),u=new G(0,1,0),d=new G(0,.5,0);if(z.target.kind===`floor`&&z.target.stand){let e=z.target.stand;c=e.axis===`y`?new G(1,0,0):new G(0,0,1),l=new G(0,1,0),u=e.axis===`y`?new G(0,0,1):new G(1,0,0),d=(e.axis===`y`?new G(0,0,e.at):new G(e.at,0,0)).add(u.clone().multiplyScalar(i===0?.5:0))}if(z.target.kind===`face`){let e=z.target,n=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(t=>t.id===e.designId);if(!n)return;let r=-kr(n.steps)+(n.at.z??0),a=e.face;c=a.axis===`x`?o(0,1,0):o(1,0,0),l=a.axis===`z`?o(0,1,0):o(0,0,1),u=(a.axis===`x`?o(1,0,0):a.axis===`y`?o(0,1,0):o(0,0,1)).multiplyScalar(a.side*(i<0?-1:1));let f=gr(a.axis,a.at,{u:0,v:0});d=o(f.x,f.y,f.z+r).add(u.clone().multiplyScalar(i===0?.5:0)),s.position.set(n.at.x,0,n.at.y),s.rotation.y=-(n.at.angle*Math.PI)/180}a.applyMatrix4(new ht().makeBasis(c,l,u).setPosition(d));let f=i<0,p=new K(a,new Mt({color:1929144,transparent:!0,opacity:i?.35:.5,depthWrite:!1,depthTest:!f,side:2})),m=new yt(new On(a,20),new wt({color:736619,depthTest:!f}));p.raycast=()=>{},m.raycast=()=>{},s.add(p,m),e.scene.add(s),Ct.current=s},[z,t.job,t.roomId]);let zn=t.job.rooms?.find(e=>e.id===t.roomId),Un=zn?.flats,Wn=zn?.designs;zt.current=Un?.find(e=>e.id===x)??null,(0,Y.useEffect)(()=>{let e=J.current;if(Zt.current=new Map,!e||!t.sketch||!Un?.length)return;let n=[];for(let t of Un){if(t.on.kind===`face`&&xe.ids.has(t.on.designId))continue;let r=Eg(t,Wn??[],t.id===x);r&&(e.scene.add(r),n.push(r),Zt.current.set(t.id,r))}return e.invalidate(),()=>{for(let t of n)e.scene.remove(t),t.traverse(e=>{(e instanceof K||e instanceof bt)&&(e.geometry.dispose(),e.material.dispose())});e.invalidate()}},[Un,Wn,x,t.sketch,xe]);let Gn=t.job.rooms?.find(e=>e.id===t.roomId)?.guides;(0,Y.useEffect)(()=>{let e=J.current;if(!e||!t.sketch||!Gn?.length)return;let n=Gn.flatMap(e=>[new G(e.a.x,e.a.z,e.a.y),new G(e.b.x,e.b.z,e.b.y)]),r=new yt(new Wt().setFromPoints(n),new pt({color:7032736,dashSize:30,gapSize:20,depthTest:!1}));return r.computeLineDistances(),r.renderOrder=5,r.raycast=()=>{},e.scene.add(r),()=>{e.scene.remove(r),r.geometry.dispose(),r.material.dispose()}},[Gn,t.sketch]),jt.current=(e,n,r)=>{Jt.current=e.flatId??null,queueMicrotask(()=>Jt.current=null);let i=n,a=t.inputUnit??`in`;if(e.shape===`line`){let n=e.pts??[],o=Rr(n,i);if(o)return H({...e,typing:``,error:o});if(e.target.kind===`floor`)return i<=0?H({...e,typing:``,error:e.target.stand?`It needs a thickness.`:`A shape needs a height.`}):(H(null),Xn(Yn($n(n,i,e.target.stand),i,e.target.stand)));let s=e.target;if(e.apart&&i>0){let e=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===s.designId),r=e&&hf(e,-kr(e.steps)+(e.at.z??0),s.face,n,i);if(r){H(null),At(null),Xt({name:`design.add`,inputs:{roomId:t.roomId,...r}});return}}return Xt({name:`design.push`,inputs:{roomId:t.roomId,designId:s.designId,axis:s.face.axis,side:s.face.side,at:s.face.at,poly:n,by:i,...r?{exprs:{by:r,unit:a}}:{}}}),H(null),At(null),v({designId:s.designId,face:null}),Xn(Jn(e,s,Id(e),i,{outline:!0}))}let o=Id(e);if(o.u1-o.u0<1||o.v1-o.v0<1)return H({...e,typing:``,error:`The rectangle has no size yet.`});let s=e.shape===`circle`;if(e.target.kind===`floor`&&e.target.stand&&!s)return i<=0?H({...e,typing:``,error:`It needs a thickness.`}):(H(null),Xn(Yn($n([{u:o.u0,v:o.v0},{u:o.u1,v:o.v0},{u:o.u1,v:o.v1},{u:o.u0,v:o.v1}],i,e.target.stand),i,e.target.stand)));if(e.target.kind===`floor`){if(i<=0)return H({...e,typing:``,error:s?`A cylinder needs a height.`:`A box needs a height.`});H(null);let t={...e.foot?.width?{width:e.foot.width}:{},...e.foot?.height?{depth:e.foot.height}:{},...r?{height:r}:{}},n=er(o.u0,o.v0,o.u1-o.u0,o.v1-o.v0,i,s,Object.keys(t).length?{...t,unit:a}:void 0),c=!!e.b&&e.b.u<e.a.u,l=!!e.b&&e.b.v<e.a.v;return Xn(n?s?{kind:`round`,designId:n,center:{x:(o.u0+o.u1)/2,y:(o.v0+o.v1)/2},diameter:o.u1-o.u0,height:i}:jg(n,{u:c?o.u1:o.u0,v:l?o.v1:o.v0},{u:c?o.u0:o.u1,v:l?o.v0:o.v1},e.firstU??!0,i):null)}let c=e.target,l=df(e,i,!!e.apart);if(l.kind===`piece`){i=l.by;let n=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===c.designId);if(!n)return H(null);let u=bm(n,c.face,o,i);if(typeof u==`string`)return H({...e,typing:``,error:u});H(null);let d=vm(c.face.axis),f={...e.foot?.width?{[d.u]:e.foot.width}:{},...e.foot?.height?{[d.v]:e.foot.height}:{},...r?{[d.out]:r}:{}},p=er(u.x,u.y,u.width,u.depth,u.height,s,Object.keys(f).length?{...f,unit:a}:void 0,{z:u.z,angle:u.angle}),m=Kn(e,o);return Xn(p?{kind:`piece`,designId:p,hostId:c.designId,face:{axis:c.face.axis,side:c.face.side,at:c.face.at},corner:m.corner,toU:m.toU,toV:m.toV,firstU:e.firstU??!0,round:s,u:o.u1-o.u0,v:o.v1-o.v0,out:i,block:{width:u.width,depth:u.depth,height:u.height}}:null)}let u=e.piece?mf(o,c.face.rect):o,d=e.whole&&Array.isArray(c.face.holes)&&c.face.holes.length?{holes:[...c.face.holes]}:{};if(!u)return H({...e,typing:``,error:`Draw it on the face to cut into it.`});let f=Zn(e,c,o,s,a);Xt({name:`design.push`,inputs:{roomId:t.roomId,designId:c.designId,axis:c.face.axis,side:c.face.side,at:c.face.at,rect:u,by:i,...d,...s?{round:!0}:{},...r?{exprs:{by:r,unit:a}}:{},...f}}),H(null),v({designId:c.designId,face:null}),Xn(Jn(e,c,u,i,{round:s,placed:`place`in f,whole:!!e.whole}))};let Kn=(e,t)=>{let n=!!e.b&&e.b.u<e.a.u,r=!!e.b&&e.b.v<e.a.v;return{corner:{u:n?t.u1:t.u0,v:r?t.v1:t.v0},toU:n?-1:1,toV:r?-1:1}},Jn=(e,t,n,r,i)=>{let a=Kn(e,n);return{kind:`push`,designId:t.designId,axis:t.face.axis,side:t.face.side,at:t.face.at,rect:n,by:r,corner:a.corner,toU:a.toU,toV:a.toV,firstU:e.firstU??!0,round:!!i.round,outline:!!i.outline,through:!1,placed:!!i.placed,whole:!!i.whole}},Yn=(e,t,n)=>e?{kind:`outline`,designId:e,size:n?n.axis===`y`?`depth`:`width`:`height`,value:t}:null,Xn=e=>{je.current=e,Ie.current=!1,Re.current=null,e&&V.current()},Zn=(e,n,r,i,a)=>{let o=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===n.designId)?.steps[0],s=qn(o,n.face.axis,r,i,{place:e.place,...i?{}:{width:e.foot?.width,height:e.foot?.height}},a);return s?{place:s}:{}};(0,Y.useEffect)(()=>{if(!z)return At(e=>e?.path?null:e);z.b&&z.shape!==`line`&&At(null)},[z]),(0,Y.useEffect)(()=>{if(t.sketch){let e=J.current?.controls;e&&(e.mouseButtons=px(U.current)),e&&(e.touches=If(U.current));return}U.current=`box`,ke(null),jn.current(null);let e=J.current?.controls;e&&(e.mouseButtons=un(!1)),e&&(e.touches=If(void 0))},[t.sketch]),(0,Y.useEffect)(()=>jn.current(null),[t.roomId]);let Qn=(n,r,i,a)=>{let o=t.job.rooms?.find(e=>e.id===t.roomId);if(!o||!t.run)return;let s=e(o).flatMap(e=>[e.start,e.end]),c=s.map(e=>e.x),l=c.length?(Math.min(...c)+Math.max(...c))/2:0,u=s.map(e=>e.y),d=u.length&&Math.max(...u)>1500?Math.max(...u)/2:1500;er(Math.round(l-n/2),Math.round(d),n,r,i,a)},$n=(e,n,r)=>{let i=t.job.rooms?.find(e=>e.id===t.roomId);if(!i||!t.run)return null;Xt(r?{name:`design.add`,inputs:{roomId:t.roomId,stand:r.axis,poly:e,thick:n,x:r.axis===`x`?r.at:0,y:r.axis===`y`?r.at:0,z:0}}:{name:`design.add`,inputs:{roomId:t.roomId,x:0,y:0,height:n,poly:e}}),Ot.current(null);let a=1;for(;i.designs?.some(e=>e.id===`d${a}`);)a++;return v({designId:`d${a}`,face:null}),At(null),`d${a}`},er=(e,n,r,i,a,o,s,c)=>{let l=t.job.rooms?.find(e=>e.id===t.roomId);if(!l||!t.run)return null;Xt({name:`design.add`,inputs:{roomId:t.roomId,x:e,y:n,width:r,depth:i,height:a,...o?{round:!0}:{},...s?{exprs:s}:{},...c||{}}});let u=1;for(;l.designs?.some(e=>e.id===`d${u}`);)u++;return v({designId:`d${u}`,face:null}),`d${u}`},tr=t.job.rooms?.find(e=>e.id===t.roomId),nr=(0,Y.useMemo)(()=>Cr(tr,t.display??et),[tr,t.display]),rr=(0,Y.useMemo)(()=>nr.filter(e=>tr?.dimensions?.some(t=>t.id===e.id&&Pb(xe,t))),[nr,tr,xe]),ir=e=>{Se(e),v(null),de([])},ar=t.sketch?Fb(xe):null,or=(0,Y.useCallback)(e=>ri(e,t.display??et),[t.display]),sr=(0,Y.useCallback)(()=>{let e=J.current;if(!e)return null;let t=e.renderer.domElement,n=t.clientWidth,r=t.clientHeight;return{key:`${e.camera.matrixWorld.elements.map(e=>e.toFixed(3)).join()}|${e.camera.projectionMatrix.elements[0]}|${n}x${r}`,project:t=>{let i=new G(t.x,t.z,t.y).project(e.camera);return i.z>1?null:{x:(i.x+1)/2*n,y:(1-i.y)/2*r}}}},[]),cr=e=>{if(qe===`delete`)return void t.run?.({name:`dim.remove`,inputs:{roomId:t.roomId,dimId:e}});v(null),te(e)},[lr,dr]=(0,Y.useState)(!1),fr=e=>{dr(e),document.body.classList.toggle(`sketch-full`,e),e?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{})};(0,Y.useEffect)(()=>{if(!lr)return;let e=()=>!document.fullscreenElement&&fr(!1),t=e=>e.key===`Escape`&&!document.fullscreenElement&&fr(!1);return document.addEventListener(`fullscreenchange`,e),window.addEventListener(`keydown`,t),()=>{document.removeEventListener(`fullscreenchange`,e),window.removeEventListener(`keydown`,t)}},[lr]),(0,Y.useEffect)(()=>()=>document.body.classList.remove(`sketch-full`),[]),(0,Y.useEffect)(()=>{!t.sketch&&lr&&fr(!1)},[t.sketch]);let pr=()=>{J.current&&(J.current.framed=null),a(e=>e+1)},mr=()=>J.current&&Pn({content:J.current.content,camera:J.current.camera.clone()}),hr=!!t.sketch&&st;ct.current=hr;let _r=[{label:`Reset view`,icon:`resetView`,run:pr,title:`Back to the starting view, framed on your shapes`},{label:`Render`,icon:`render`,run:()=>void mr(),title:`A realistic picture with real light, from where you're looking`},...fx()?[{label:lr?`Exit full screen`:`Full screen`,on:lr,run:()=>fr(!lr),title:lr?`Back to the normal window`:`Sketchpad on the whole screen`}]:[],{label:Ye?`Hide the room`:`Show the room`,run:()=>Xe(!Ye),title:Ye?`Just your shapes`:`The room's walls and cabinets, to sketch against them`},{label:`Library`,on:nt,run:()=>it(!nt),title:`My library: saved pieces to put into the room`}];t.viewLines&&(t.viewLines.current=hr?_r:null);let vr=t.viewLines;(0,Y.useEffect)(()=>()=>void(vr&&(vr.current=null)),[vr]);let yr=[..._r,...t.onSend?[{label:`Send to a job…`,run:t.onSend,disabled:!t.canSend,title:`Put this model's shapes into one of your jobs, as a room of their own`}]:[],...t.phoneMore??[]],br=!!t.sketch&&ot&&st,xr=e=>`draw-readout${e?` ${e}`:``}${hr?` docked`:``}`,Sr=e=>hr?void 0:{left:e.x+16,top:e.y+16},wr=!!(t.sketch&&t.run),Er=(0,Y.useMemo)(()=>wr?(0,Z.jsx)(qv,{roomId:t.roomId,designs:I,touch:ot,folded:hr,tool:qe,picked:L.length,...hr?{onSkip:()=>Ue(!1)}:{}}):null,[wr,t.roomId,I,ot,hr,qe,L.length]),Dr=t.sketch&&t.run?(0,Z.jsx)(Uv,{roomId:t.roomId,scenes:t.job.scenes??[],run:t.run,view:()=>{let e=J.current;if(!e)return null;let t=e=>({x:e.x,y:e.y,z:e.z});return{eye:t(e.camera.position),target:t(e.controls.target),hideRoom:!Ye,...Cn.current?{section:Cn.current}:{}}},go:e=>{let t=J.current;t&&(t.camera.position.set(e.eye.x,e.eye.y,e.eye.z),t.controls.target.set(e.target.x,e.target.y,e.target.z),t.controls.update(),Xe(!e.hideRoom),jn.current(e.section??null))}}):null;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`room-3d`,ref:r,children:[t.sketch&&!st&&!ot&&(0,Z.jsx)(Qh,{view:J,box:()=>J.current?Hh(J.current.content,L):null,onHome:pr}),hr&&(0,Z.jsx)(`div`,{className:`hold-ring`,ref:lt,hidden:!0,"aria-hidden":`true`}),!hr&&(()=>{let e=(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`button`,{className:`reset-view`,onClick:pr,title:t.sketch?`Back to the starting view, framed on your shapes (Shift+Z zooms to them from where you are)`:`Back to the starting view`,children:[(0,Z.jsx)(B,{name:`resetView`}),` Reset view`]}),(0,Z.jsxs)(`button`,{className:`render-button`,onClick:()=>void mr(),title:`A realistic picture with real light, from where you're looking`,children:[(0,Z.jsx)(B,{name:`render`}),` Render`]}),t.sketch&&I.length>1&&(0,Z.jsxs)(`label`,{className:`pull-apart`,title:`Spread the pieces out to see how it goes together. Only the picture moves: sizes and the cut list don't change. Picking a tool puts it back together`,children:[(0,Z.jsx)(`span`,{children:$e>0?`Pulled apart`:`Pull it apart`}),(0,Z.jsx)(`input`,{type:`range`,min:0,max:1.5,step:.05,value:$e,onChange:e=>tt(Number(e.target.value)),"aria-label":`Pull it apart`})]}),t.sketch&&fx()&&(0,Z.jsx)(`button`,{className:`full-screen`,"aria-pressed":lr,onClick:()=>fr(!lr),title:lr?`Back to the normal window (Esc)`:`Sketchpad on the whole screen (Esc comes back)`,children:lr?`Exit full screen`:`Full screen`}),t.sketch&&(0,Z.jsx)(`button`,{className:`room-toggle${Ye?``:` off`}`,"aria-pressed":Ye,onClick:()=>Xe(!Ye),title:Ye?`Hide the room's walls and cabinets: just your shapes`:`Show the room's walls and cabinets, to sketch against them`,children:Ye?`Hide the room`:`Show the room`})]});return t.sketch?(0,Z.jsxs)(`div`,{className:`scene-row`,children:[t.sketchHead?.name,e,(0,Z.jsx)(`span`,{className:`scene-row-gap`}),Dr,t.sketchHead&&(0,Z.jsx)(`span`,{className:`scene-row-end`,children:t.sketchHead.end})]}):e})(),(t.sketch&&(kn||ar||ot&&qe===`select`&&m)||Te.size>0)&&(0,Z.jsxs)(`div`,{className:`view-chips`,children:[Te.size>0&&(0,Z.jsxs)(`button`,{className:`see-through-chip`,onClick:()=>Ee(new Set),title:`Draw every shape solid again`,children:[Te.size===1?`1 shape`:`${Te.size} shapes`,` see-through · make solid`]}),ot&&qe===`select`&&m&&(0,Z.jsxs)(`button`,{className:`pick-more`,"aria-pressed":Ve,onClick:()=>He(!Ve),title:`Tap more shapes to pick them too`,children:[(0,Z.jsx)(B,{name:Ve?`check`:`add`}),` `,Ve?`Picking more · done`:`Pick more`]}),ar&&(0,Z.jsx)(`button`,{onClick:()=>Se(kb),title:`Bring back everything hidden`,children:ar}),kn&&(0,Z.jsxs)(`button`,{onClick:()=>(jn.current(null),Mn.current(),cn(null),qe===`section`&&Ge.current(`select`)),title:`Show the whole model again (X)`,children:[(0,Z.jsx)(B,{name:`section`}),` Section cut on · `,(0,Z.jsx)(B,{name:`close`,size:14}),` off`]})]}),t.run&&!t.sketch&&(0,Z.jsxs)(`button`,{className:`design-button`,title:`Sketchpad: a block to push and pull into a piece (a box, a bench)`,onClick:()=>Qn(914.4,609.6,762),children:[(0,Z.jsx)(B,{name:`box`}),` New block`]}),t.run&&t.sketch&&t.display&&t.inputUnit&&(0,Z.jsx)(bp,{many:L.length,roomId:t.roomId,picked:m&&t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===m.designId)||null,display:t.display,inputUnit:t.inputUnit,run:t.run,onNewBox:Qn,onUnpick:()=>v(null),designs:t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[],stock:rn,draft:z,setDraft:ke,onTool:e=>{if(cn(null),Mn.current(),e===`section`&&Cn.current){jn.current(null),Ge.current(U.current===`section`?`select`:U.current);return}Je(e),e!==`select`&&tt(0),Ot.current(null),vp.set(null),en.current(),tn.current(),an.current(),e!==U.current&&Ne.current(),U.current=e,At(null),on.current(),e===`follow`&&(oe.current(Be.current),H(null));let t=J.current?.controls;t&&(t.mouseButtons=px(e)),t&&(t.touches=If(e)),He(!1)},onAddAt:er,onPushed:e=>{v({designId:e,face:null}),At(null)},onAddShape:$n,sizes:t.job.sizes,dims:nr,registerPick:e=>Ge.current=e,touch:ot,phone:st,...t.onDone?{onDone:t.onDone}:{},...hr?{...t.viewLines?{bar:!0}:{more:yr},below:Er}:{}}),(()=>{let e=t.job.rooms?.find(e=>e.id===t.roomId),n=m&&e?.designs?.find(e=>e.id===m.designId);return!n||!t.run||!t.display||!t.inputUnit?null:L.length>1?qe===`select`?(0,Z.jsx)(Ad,{name:S(I,L),touch:ot,onMenu:e=>mt({designId:n.id,...e})}):null:kd(!!t.sketch,qe,gt,n.id,ot)?(0,Z.jsx)(Pd,{roomId:t.roomId,design:n,face:m.face,display:t.display,inputUnit:t.inputUnit,run:t.run,onPushed:()=>v({designId:n.id,face:null}),onClose:()=>t.sketch&&qe===`select`?_t(null):v(null)}):qe===`select`?(0,Z.jsx)(Ad,{name:n.name,touch:ot,onMenu:e=>mt({designId:n.id,...e})}):null})(),t.sketch&&(0,Z.jsx)(Vy,{dims:rr,preview:se,format:or,view:sr,picked:P,onPick:cr}),(0,Z.jsx)(s_,{store:sn,docked:hr}),(0,Z.jsx)(a_,{store:Et,drafting:!!z,docked:hr}),z&&(z.mouse||z.typing||hr)&&(()=>{let e=t.display??et,n=Id(z),r=z.target.kind===`face`?z.target.face.rect:null,i=e=>!!e&&!!r&&(e.u===r.u0||e.u===r.u1||e.v===r.v0||e.v===r.v1),a=z.mouse??{x:60,y:60},o=e=>{let t=z.shape===`circle`?[`diameter`,gh(z.target,!!z.piece)[2]]:[...gh(z.target,!!z.piece)],n=Math.min(t.length-1,vh(e,!!z.b)-(z.shape===`circle`&&z.b&&!/[,x×]/i.test(e)?1:0));return(0,Z.jsx)(`div`,{className:`draw-order`,children:t.map((e,t)=>(0,Z.jsxs)(`span`,{children:[t?` · `:``,t===n?(0,Z.jsx)(`strong`,{children:e}):e]},e))})},s=z.shape!==`line`&&!z.offset;return(0,Z.jsxs)(`div`,{className:xr(),style:Sr(a),...hr?{role:`button`,title:`Show the number pad`,onClick:Tm}:{},children:[(0,Z.jsx)(`div`,{children:z.shape===`line`?(()=>{let t=z.pts??[z.a],n=t[t.length-1],r=z.hover??n;return z.arcEnd?z.bend?`bulge ${si(Math.abs(Qr(n,z.arcEnd,z.bend)),e)} · r ${si(Jr(n,z.arcEnd,z.bend),e)}`:`straight`:z.b?`${t.length} sides`:si(Math.hypot(r.u-n.u,r.v-n.v),e)})():z.offset?`${si(z.offsetBy??0,e)} ${z.offsetEdge?`from the edge`:`in from the edges`}`:z.shape===`circle`?`⌀ ${si(n.u1-n.u0,e)}`:hr?_h(ph(n.u1-n.u0,n.v1-n.v0,z.firstU??!0),z.sized?.h??(z.b?z.depth??0:0),gh(z.target,!!z.piece),t=>si(t,e)):ph(n.u1-n.u0,n.v1-n.v0,z.firstU??!0).map(t=>si(t,e)).join(` × `)}),!z.b&&(z.snap||i(z.hover))&&(0,Z.jsx)(`div`,{className:`draw-edge`,children:z.snap||`on the edge`}),!(hr&&z.shape!==`line`&&!z.offset&&z.shape!==`circle`)&&(z.sized?.h||z.b&&(z.depth??0)!==0)&&(()=>{let t=z.sized?.h??z.depth;return(0,Z.jsx)(`div`,{className:`draw-depth`,children:z.target.kind===`floor`?`${si(t,e)} tall`:t>0?`out ${si(t,e)}`:`in ${si(-t,e)}`})})(),z.error?(0,Z.jsx)(`div`,{className:`draw-error`,children:z.error}):z.typing?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`draw-typing`,children:[z.typing,`▏ Enter`]}),s&&!/^\s*@/.test(z.typing)&&o(z.typing)]}):hr&&s?o(``):(0,Z.jsx)(`div`,{className:`muted`,children:Af(ot,z.shape===`line`&&z.b&&!z.depth?z.target.kind===`floor`?`closed and flat · move up and click, or type a height and Enter`:`closed · move out or in and click, or type how far (−1 pulls in) and Enter`:z.shape===`line`&&!z.b?z.arcEnd?`click, or type the bulge: 3 Enter (r6 for a radius)`:z.arc?`click the arc's end, or type how far across · A: straight`:`type a length: 12 Enter · A: arc · r1 rounds the corner`:z.b?z.offset?`move to set how far, click · or type it: 3/4 Enter`:gf(U.current,z,{finger:ot||Of.on,pullOn:R(),riseOn:Ae.get()})?z.target.kind===`floor`?`raise it with the mouse, click · or type the height: 30 Enter · or all three: 24,18,30`:`push or pull with the mouse, click · or type 1 (−1) Enter · @3/4,2 places it`:z.target.kind===`floor`?`flat · P raises it · or type the height: 30 Enter`:`flat · P pushes or pulls it · or type 1 (−1) Enter · @3/4,2 places it`:z.shape===`circle`?`or type the diameter: 2 Enter · ⌀ and height: 2,30`:`or type ${gh(z.target,!!z.piece).join(`, `)}: 24,18,30 Enter (or just 24,18)`)}),hr&&(0,Z.jsx)(`span`,{className:`readout-pad`,"aria-hidden":`true`,children:`123`})]})})(),mn&&(0,Z.jsx)(`div`,{className:`engine-off`,role:`alert`,children:`The 3D engine didn't start, so shapes with curves, holes or cuts show as plain blocks. Your drawing is saved as you drew it. Restart CabinetCAD; if this stays, tell us.`}),ft&&t.run&&(()=>{let e=t.job.rooms?.find(e=>e.id===t.roomId),n=e?.designs?.find(e=>e.id===ft.designId);if(!e||!n)return null;let i=r.current?.getBoundingClientRect(),a=ft.y-(i?.top??0),o=i&&a>i.height-250,s=L.includes(n.id)?L:le(I,n.id,fe);return(0,Z.jsx)(pm,{openSetting:t.onOpenSetting,...t.sketch?{onHide:()=>ir(e=>Ab(e,s)),onShowOnly:()=>ir(()=>jb(I,s))}:{},seeThrough:{on:s.every(e=>Te.has(e)),toggle:()=>Oe(s)},roomId:t.roomId,...t.jointDefaults&&t.display&&t.inputUnit?{join:{defaults:t.jointDefaults,display:t.display,inputUnit:t.inputUnit}}:{},...t.sketch&&t.doorStyles&&m?.designId===n.id&&m.face&&!m.face.holes&&tx(n,m.face.axis)?{doors:{styles:t.doorStyles(),face:{axis:m.face.axis,side:m.face.side,at:m.face.at,rect:m.face.rect},thick:tx(n,m.face.axis),...t.doorCustom?{custom:t.doorCustom}:{},...t.doorSave?{save:t.doorSave}:{},...t.doorRemove?{remove:t.doorRemove}:{}}}:{},...t.sketch&&t.frameOn&&t.display&&m?.designId===n.id&&m.face?{frame:{face:{axis:m.face.axis,side:m.face.side,at:m.face.at,rect:m.face.rect},on:(e,r,i)=>t.frameOn(n,e,r,i),display:t.display,openSetting:t.onOpenSetting}}:{},...t.sketch&&t.drawerFrontsOn&&t.display&&m?.designId===n.id&&m.face?{drawerFronts:{face:{axis:m.face.axis,side:m.face.side,at:m.face.at,rect:m.face.rect},on:(e,r,i,a)=>t.drawerFrontsOn(n,e,r,i,a),display:t.display,openSetting:t.onOpenSetting}}:{},...t.sketch&&t.pinRows&&m?.designId===n.id&&m.face&&tx(n,m.face.axis)?{pins:{face:{axis:m.face.axis,side:m.face.side,at:m.face.at,rect:m.face.rect},thick:tx(n,m.face.axis),rows:t.pinRows}}:{},design:n,linked:Vr(e,n),x:Math.max(8,Math.min(ft.x-(i?.left??0),(i?.width??9999)-260)),y:o?Math.max(8,a-240):a,run:t.run,onClose:()=>mt(null),onRemoved:()=>v(null),picked:L.includes(n.id)?L:le(I,n.id,fe),designs:I,...t.sketch?{onSaveToLibrary:e=>at(e,L.includes(n.id)?L:le(I,n.id,fe))}:{},...t.materials?{materials:t.materials,face:m?.designId===n.id&&m.face?Vn(n,m.face.axis,m.face.side,m.face.at):null}:{},...t.onExport?{onExport:e=>t.onExport(e,L.includes(n.id)?L:le(I,n.id,fe))}:{},...t.sheets?{sheets:t.sheets}:{},...t.sketch?{onDimensions:()=>{Ge.current(`select`),_t(n.id)}}:{},...t.sketch&&t.onPattern&&!st?{onPattern:()=>t.onPattern(n.id)}:{},...t.sketch?{onPickMany:e=>{de(e),v({designId:n.id,face:null})}}:{},...t.sketch?{onTool:e=>{if(!L.includes(n.id)){let e=le(I,n.id,fe);de(e.length>1?e:[]),v({designId:n.id,face:null})}Ge.current(e)}}:{}})})(),hr&&Dr,t.sketch&&t.run&&(0,Z.jsx)(Ny,{roomId:t.roomId,run:t.run,unit:t.inputUnit??`in`,view:()=>J.current,open:nt,onOpen:it,noButton:hr}),t.sketch&&ot&&!br&&(0,Z.jsx)(Am,{tool:qe,sizes:(t.job.sizes??[]).map(e=>e.name)}),!hr&&Er,t.sketch&&t.run&&t.display&&t.inputUnit&&m&&L.length===1&&(()=>{let e=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===m.designId);if(!e)return null;let n=kd(!0,qe,gt,e.id,ot);return(0,Z.jsx)(`div`,{className:`timeline-dock${n?` beside-card`:``}${ot&&!br?` beside-pad`:``}`,children:(0,Z.jsx)(zm,{roomId:t.roomId,designs:I,design:e,sizes:t.job.sizes??[],display:t.display,inputUnit:t.inputUnit,run:t.run,warnings:Hn(I).filter(t=>t.receiver.id===e.id||t.joints.some(t=>t.with===e.id)).map(Bn)})})})(),Nn&&(0,Z.jsx)(sd,{content:Nn.content,camera:Nn.camera,onClose:()=>Pn(null)})]}),br&&(0,Z.jsx)(Am,{tool:qe,sizes:(t.job.sizes??[]).map(e=>e.name),docked:!0,small:!0,wanted:Vf(qe)})]})}var ux=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),dx=new Set([`rect`,`circle`,`line`,`move`,`rotate`,`box`,`copy`,`delete`,`edge`,`tape`,`offset`,`arc`,`dim`,`follow`,`section`,`mirror`,`scale`]),fx=()=>typeof document<`u`&&!!document.fullscreenEnabled;function px(e){return un(!!e&&dx.has(e))}export{$b as REDRAW_EVENT,lx as Room3D,Jm as axisColor,px as buttonsFor,fx as canFullScreen,cx as drawn,ox as dressPanel,Wm as faceOf,Qb as realSizeUVs,qb as showFacingWalls};