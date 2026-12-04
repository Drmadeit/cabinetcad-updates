import{P as e,x as t}from"./engine-B2pThVcH.js";import{$ as n,$t as r,Ai as i,An as a,Bi as o,Cn as s,Dn as c,En as l,Fi as u,Fn as d,Gt as f,Hn as p,Ht as m,Ii as h,Jn as g,Jt as _,Kn as v,Kt as y,Li as b,Mi as x,Mn as S,Ni as C,Nn as w,On as T,Pi as E,Pn as D,Q as O,Qt as k,Ri as A,Rn as j,S as M,Sn as ee,Tn as te,Ut as ne,Wn as N,Wt as re,Xi as ie,Xt as ae,Yt as oe,Zt as se,_n as ce,a as le,an as ue,b as de,bn as fe,ci as pe,cn as me,dn as he,ea as P,en as ge,fn as _e,gn as ve,hn as ye,i as be,ii as F,in as xe,ji as I,jn as Se,ki as Ce,kn as we,li as Te,ln as Ee,lt as De,mn as Oe,mt as ke,n as L,na as Ae,nn as je,o as Me,on as Ne,pn as Pe,pt as R,qi as Fe,qt as Ie,r as Le,rn as Re,si as ze,sn as Be,tn as z,tr as Ve,un as He,vn as B,wn as Ue,x as We,xn as Ge,yn as Ke,yr as V,zi as qe}from"./index-oAVnFr9X.js";import{i as Je}from"./match-DZGmYNsv.js";import{a as Ye,n as Xe,s as Ze}from"./core-settings-BgGPxpO8.js";import{t as Qe}from"./react-DlmbjZJV.js";import{$ as $e,A as et,At as tt,B as nt,C as rt,Ct as it,D as at,Dt as ot,E as st,Et as ct,F as lt,G as ut,H as dt,I as ft,J as H,K as pt,L as mt,M as ht,Mt as gt,N as _t,Nt as vt,O as yt,Ot as U,P as bt,Q as xt,R as St,S as Ct,St as wt,T as Tt,Tt as Et,U as W,V as Dt,W as Ot,X as G,Y as kt,Z as At,_ as jt,_t as Mt,a as Nt,at as Pt,b as Ft,bt as It,c as Lt,ct as Rt,d as zt,dt as Bt,et as Vt,f as Ht,ft as Ut,g as Wt,gt as Gt,h as Kt,ht as qt,i as Jt,it as Yt,j as Xt,jt as Zt,k as Qt,kt as $t,l as en,lt as tn,m as nn,mt as rn,n as an,nt as on,o as sn,ot as cn,p as ln,pt as un,q as dn,r as fn,rt as K,s as pn,st as mn,t as hn,tt as gn,u as _n,ut as vn,v as yn,vt as bn,w as xn,wt as Sn,x as Cn,xt as wn,y as Tn,yt as En,z as Dn}from"./nav-DbcCjrVZ.js";import{t as On}from"./solid-BIT0s5H_.js";import{t as kn}from"./jsx-runtime-LKYXHABd.js";import{c as An,g as jn,i as Mn,l as Nn,m as Pn,n as Fn,o as In,p as Ln,s as Rn}from"./parts-L6o-Dyq1.js";import{$t as q,Bt as zn,Ct as Bn,Dt as Vn,Et as Hn,Ft as Un,G as Wn,Gt as Gn,Ht as Kn,It as qn,Jt as Jn,Kt as Yn,L as Xn,Lt as Zn,M as Qn,Mt as $n,Nt as er,Ot as tr,P as nr,Pt as rr,Qt as ir,R as ar,St as or,Tt as sr,U as cr,Vt as lr,Wt as J,X as ur,Xt as dr,Y as fr,Yt as pr,Zt as mr,_t as hr,a as gr,an as _r,bt as vr,c as yr,cn as br,ct as xr,d as Sr,dt as Cr,en as wr,et as Tr,ft as Er,g as Dr,h as Or,in as kr,j as Ar,jt as jr,l as Mr,ln as Nr,m as Pr,n as Fr,on as Ir,ot as Lr,pt as Rr,qt as zr,r as Br,rn as Vr,sn as Hr,st as Ur,t as Wr,tn as Gr,tt as Kr,ut as qr,v as Jr,vt as Yr,wt as Xr,yt as Zr,z as Qr,zt as $r}from"./design-CTQPEOgU.js";import{n as ei,t as ti}from"./length-ClSdBLLI.js";import{a as ni}from"./toolOrder-D1HQhxhH.js";import{A as ri,B as ii,C as ai,D as oi,E as si,F as ci,H as li,I as ui,L as di,M as fi,N as pi,O as mi,P as hi,R as gi,T as _i,V as vi,c as yi,i as bi,j as xi,k as Si,w as Ci,z as wi}from"./commands-D6c57faM.js";import{i as Ti,n as Ei}from"./sketch-Byh_EHe0.js";import{t as Di}from"./sketchExport-58sU6iK1.js";import{n as Oi}from"./pattern-C9Gj9oNG.js";import{n as ki}from"./plugins-CLUIkgzb.js";import{t as Ai}from"./job-Dj51Cqur.js";function ji(t,n,r){let i=t.rooms?.find(e=>e.id===n);if(!i?.walls.some(e=>e.trim?.length))return[];let a=new Map(e(i).map(e=>[e.wall.id,e]));return Ae(t,r?{notchOf:r}:{}).pieces.flatMap(e=>{let t=a.get(e.wallId);if(!t)return[];let n=n=>{let r={...e,...n};return{kind:`part`,group:`trim`,start:t.start,dir:t.dir,s0:r.s0,s1:r.s1,t0:r.t0,t1:r.t1,z0:r.z0,z1:r.z1}};if(e.kind!==`crown`)return[n({})];let r=(e.z0+e.z1)/2;return[n({z1:r,...e.use===`return`||e.use===`step`?{s0:(e.s0+e.s1)/2,s1:e.s1}:{t1:(e.t0+e.t1)/2}}),n({z0:r})]})}var Mi=16184298,Ni=4868679;function Pi(e,t=5){let n=new Float32Array(e.length);for(let r=0;r+5<e.length;r+=6){let i=P(Array.from({length:6},(t,n)=>Math.round(e[r+n])).join(`,`));for(let a=0;a<6;a++)n[r+a]=e[r+a]+(i()-.5)*2*t}return n}function Fi(e){let t=[];e.traverse(e=>{e instanceof mt&&!e.userData.pencil&&t.push(e)});for(let e of t){let t=e.geometry.getAttribute(`position`);if(!t)continue;let n=new zt;n.setAttribute(`position`,new _n(Pi(t.array),3));let r=new mt(n,e.material);r.position.copy(e.position),r.rotation.copy(e.rotation),r.scale.copy(e.scale),r.userData.pencil=!0,r.raycast=()=>{},e.parent?.add(r)}}var Y=Qe(),Ii=50;function Li(n,r){let i=e(n);if(i.length===0)return[];let a=i.flatMap(e=>[e.start,e.end]),o=Math.min(...a.map(e=>e.x)),s=Math.max(...a.map(e=>e.x)),c=Math.min(...a.map(e=>e.y)),l=Math.max(...a.map(e=>e.y)),u=i.filter(e=>!t(e.wall)),d=(e,t,n)=>u.filter(r=>Math.abs(r.inward.x-n.x)<1e-6&&Math.abs(r.inward.y-n.y)<1e-6&&Math.abs((e===`y`?r.start.y:r.start.x)-t)<Ii),f={front:d(`y`,c,{x:0,y:1}).length===0,back:d(`y`,l,{x:0,y:-1}).length===0,left:d(`x`,o,{x:1,y:0}).length===0,right:d(`x`,s,{x:-1,y:0}).length===0};f.front&&(c-=r.openSpace),f.back&&(l+=r.openSpace),f.left&&(o-=r.openSpace),f.right&&(s+=r.openSpace);let p=[{axis:`y`,at:c,from:o,to:s,dir:{x:1,y:0},inward:{x:0,y:1}},{axis:`x`,at:s,from:c,to:l,dir:{x:0,y:1},inward:{x:-1,y:0}},{axis:`y`,at:l,from:s,to:o,dir:{x:-1,y:0},inward:{x:0,y:-1}},{axis:`x`,at:o,from:l,to:c,dir:{x:0,y:-1},inward:{x:1,y:0}}],m=Math.max(...i.map(e=>e.wall.height)),h=r.wallThickness,g=[];for(let e of p){let t=t=>e.axis===`y`?t.x:t.y,n=e.to>=e.from?1:-1,r=Math.abs(e.to-e.from),i=d(e.axis,e.at,e.inward).map(r=>[n*(t(r.start)-e.from),n*(t(r.end)-e.from)].sort((e,t)=>e-t)).sort((e,t)=>e[0]-t[0]),a=e.axis===`y`?{x:e.from,y:e.at}:{x:e.at,y:e.from},o=0,s=(t,n)=>{n-t>1&&g.push({kind:`wall`,shell:!0,start:a,dir:e.dir,inward:e.inward,s0:t,s1:n,t0:-h,t1:0,z0:0,z1:m})};for(let[e,t]of i)s(o,Math.min(e,r)),o=Math.max(o,t);s(o,r)}return g}var Ri=1.25,zi=65535,Bi=-65536,Vi=2**-24,Hi=Symbol(`SKIP_GENERATION`),Ui={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Hi]:!1};function Wi(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function Gi(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function Ki(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function qi(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function Ji(e,t){return t[e+15]===zi}function Yi(e,t){return t[e+6]}function Xi(e,t){return t[e+14]}function Zi(e){return e+8}function Qi(e,t){return e+t[e+6]*8}function $i(e,t){return t[e+7]}function ea(e){return e}function ta(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}var na=8,ra=8,ia=new Int32Array(na),aa=new Float32Array(48),oa=new Float32Array(48),sa=new Float32Array(6),ca=new Float32Array(6),la=new Int32Array(ra),ua=new Float32Array(48);function da(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function fa(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function pa(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=Gi(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=Gi(e),o!==-1&&(s=ma(n,r,i,o));else if(a===2){let a=qi(e),c=Ri*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/na;if(i<ra){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[la[a-1]+2*e]>i;)la[a]=la[a-1],a--;la[a]=r}for(let e=0;e<3;e++)sa[e]=1/0,sa[e+3]=-1/0,ca[e]=1/0,ca[e+3]=-1/0;for(let e=i-1;e>=0;e--)Ki(la[e],n,ca),ua.set(ca,e*6);for(let t=0;t<i-1;t++){Ki(la[t],n,sa);let r=n[la[t+1]+2*e];if(n[la[t]+2*e]===r)continue;let l=t+1,u=i-l,d=qi(sa)/a,f=fa(ua,l*6)/a,p=1+Ri*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<na;e++){ia[e]=0;for(let t=0;t<3;t++)aa[e*6+t]=1/0,aa[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=na&&(i=7),ia[i]++,da(t,n,aa,i*6)}for(let e=0;e<6;e++)oa[42+e]=aa[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)oa[t+e]=Math.min(aa[t+e],oa[n+e]),oa[t+e+3]=Math.max(aa[t+e+3],oa[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=ia[n];if(d!==0)for(let e=0;e<3;e++)t===0?(sa[e]=aa[u+e],sa[e+3]=aa[u+e+3]):(sa[e]=Math.min(sa[e],aa[u+e]),sa[e+3]=Math.max(sa[e+3],aa[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=qi(sa)/a);let m=i-t;m!==0&&(p=fa(oa,u+6)/a);let h=1+Ri*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else typeof a==`function`?{axis:o,pos:s}=a(e,t,n,r,i,n.offset):console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function ma(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function ha(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}var ga=2**32,_a=new Float32Array(6),va=new Float32Array(6);function ya(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return ta(t,n,r,_a,va),C(n,r,0),h.slice(0,y*32);function x(e){d&&d((e-a.offset)/a.count)}function S(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=zi,x(t+n)}function C(e,n,r){let i=y++,a=i*8;g.set(_a,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){S(a,e,n);return}let f=pa(_a,va,t,e,n,u),h=f.axis===-1?-1:ha(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){S(a,e,n);return}f.axis=Math.max(0,Gi(_a)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;ta(t,e,v,_a,va),C(e,v,r+1);let x=y-i;if(x>ga)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=x;let w=n-v;ta(t,h,w,_a,va),C(h,w,r+1)}}function ba(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>ya(e,o,n.offset,n.count,t,a))}var xa=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},X=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Sa,Ca,wa=[],Ta=new xa(()=>new Lt);function Ea(e,t,n,r,i,a){Sa=Ta.getPrimitive(),Ca=Ta.getPrimitive(),wa.push(Sa,Ca),X.setBuffer(e._roots[t]);let o=Da(0,e.geometry,n,r,i,a);X.clearBuffer(),Ta.releasePrimitive(Sa),Ta.releasePrimitive(Ca),wa.pop(),wa.pop();let s=wa.length;return s>0&&(Ca=wa[s-1],Sa=wa[s-2]),o}function Da(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(Ji(u,c)){let t=Yi(e,l),n=Xi(u,c);return Wi(ea(e),s,Sa),r(t,n,!1,o,a+e/8,Sa)}{let u=Zi(e),d=Qi(e,l),f=u,p=d,m,h,g,_;if(i&&(g=Sa,_=Ca,Wi(ea(f),s,g),Wi(ea(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=Sa,Wi(ea(f),s,g));let v=Ji(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&Da(f,t,n,r,i,a,o+1);if(b)return!0;_=Ca,Wi(ea(p),s,_);let x=Ji(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&Da(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=X,r=e*2;for(;!Ji(r,t);)e=Zi(e),r=e*2;return Yi(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=X,r=e*2;for(;!Ji(r,t);)e=Qi(e,n),r=e*2;return Yi(e,n)+Xi(r,t)}}}var Oa=new X.constructor,ka=new X.constructor,Aa=new xa(()=>new Lt),ja=new Lt,Ma=new Lt,Na=new Lt,Pa=new Lt,Fa=!1;function Ia(e,t,n,r){if(Fa)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);Fa=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new dt().copy(n).invert();for(let e=0,t=i.length;e<t;e++){Oa.setBuffer(i[e]),c=0;let t=Aa.getPrimitive();Wi(ea(0),Oa.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(ka.setBuffer(a[e]),o=La(0,0,n,l,r,s,c,0,0,t),ka.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(Aa.releasePrimitive(t),Oa.clearBuffer(),s+=i[e].byteLength/32,o)break}return Fa=!1,o}function La(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=ka,f=Oa):(d=Oa,f=ka);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=Ji(y,h),S=Ji(b,v),C=!1;if(S&&x)C=u?i(Yi(t,_),Xi(t*2,v),Yi(e,m),Xi(e*2,h),c,o+t/8,s,a+e/8):i(Yi(e,m),Xi(e*2,h),Yi(t,_),Xi(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=Aa.getPrimitive();Wi(ea(t),g,l),l.applyMatrix4(n);let d=Zi(e),f=Qi(e,m);Wi(ea(d),p,ja),Wi(ea(f),p,Ma);let h=l.intersectsBox(ja),_=l.intersectsBox(Ma);C=h&&La(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&La(t,f,r,n,i,o,a,c,s+1,l,!u),Aa.releasePrimitive(l)}else{let d=Zi(t),f=Qi(t,_);Wi(ea(d),g,Na),Wi(ea(f),g,Pa);let h=l.intersectsBox(Na),v=l.intersectsBox(Pa);if(h&&v)C=La(e,d,n,r,i,a,o,s,c+1,l,u)||La(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=La(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=Aa.getPrimitive();t.copy(Na).applyMatrix4(n);let l=Zi(e),f=Qi(e,m);Wi(ea(l),p,ja),Wi(ea(f),p,Ma);let h=t.intersectsBox(ja),g=t.intersectsBox(Ma);C=h&&La(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&La(d,f,r,n,i,o,a,c,s+1,t,!u),Aa.releasePrimitive(t)}}else if(v){if(x)C=La(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=Aa.getPrimitive();t.copy(Pa).applyMatrix4(n);let l=Zi(e),d=Qi(e,m);Wi(ea(l),p,ja),Wi(ea(d),p,Ma);let h=t.intersectsBox(ja),g=t.intersectsBox(Ma);C=h&&La(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&La(f,d,r,n,i,o,a,c,s+1,t,!u),Aa.releasePrimitive(t)}}}return C}var Ra=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!Ji(r,n);)e=Zi(e),r=e*2;return Yi(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!Ji(r,n);)e=Qi(e,t),r=e*2;return Yi(e,t)+Xi(r,n)};let i=(e,r,a)=>{let o=Ji(r*2,n);if(!e(a,o,r)&&!o){let n=Zi(r),o=Qi(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=$i(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},za=`0.10.0`,Ba=new Lt,Va=new Float32Array(6);typeof window<`u`&&(window.__THREE_MESH_BVH__?console.warn(`three-mesh-bvh: Multiple instances of three-mesh-bvh being imported.`):window.__THREE_MESH_BVH__=za);var Ha=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...Ui,...e},ba(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,Va,0);let[e,t,r,u,d,f]=Va;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,Va,0);let[e,t,a,o,s,c]=Va,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*Vi,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*Vi,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*Vi}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t){if(t.BYTES_PER_ELEMENT===2&&t.some(t=>t+e>=2**16)){let e=t.buffer.constructor;t=new Uint32Array(new e(4*t.length)),t.set(this._indirectBuffer),this._indirectBuffer=t}for(let n=0,r=t.length;n<r;n++)t[n]+=e}else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;Ji(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){Ra.setBVH(this,t),Ra.traverse(e),Ra.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(Ji(n,i)){let e=Yi(t,r),o=Xi(n,i);this.writePrimitiveRangeBounds(e,o,Va,0),a.set(Va,t)}else{let e=Zi(t),n=Qi(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{Wi(0,new Float32Array(t),Ba),e.union(Ba)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=Ea(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return Ia(this,e,t,r)}};function Ua(){return typeof SharedArrayBuffer<`u`}function Wa(e){return e.index?e.index.count:e.attributes.position.count}function Ga(e){return Wa(e)/3}function Ka(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function qa(e,t){if(!e.index){let n=e.attributes.position.count,r=Ka(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new _n(r,1));for(let e=0;e<n;e++)r[e]=e}}function Ja(e,t,n){let r=Wa(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function Ya(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Xa(e,t,n){let r=Ja(e,t,n),i=Ya(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=Wa(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function Za(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var Qa=class extends Ha{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!Ua())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...Ui,...t},t[Hi]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=Za(Xa(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else qa(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Lt))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Xa(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},$a=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};$a.prototype.setFromBox=(function(){let e=new U;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();var eo=(function(){let e=new U,t=new U,n=new U;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),to=(function(){let e=new ot,t=new U,n=new U;return function(r,i,a,o){eo(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),no=(function(){let e=new U,t=new U,n=new xt,r=new _t;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),ro=[`x`,`y`,`z`],io=1e-15,ao=io*io;function oo(e){return Math.abs(e)<io}var so=class extends it{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new U),this.satBounds=[,,,,].fill().map(()=>new $a),this.points=[this.a,this.b,this.c],this.plane=new xt,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new _t,this.needsUpdate=!0}intersectsSphere(e){return no(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<io?h<io||g<io?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<io?g<io?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<io&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};so.prototype.closestPointToSegment=(function(){let e=new U,t=new U,n=new _t;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),to(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),so.prototype.intersectsTriangle=(function(){let e=new so,t=new $a,n=new $a,r=new U,i=new U,a=new U,o=new U,s=new _t,c=new _t,l=new U,u=new ot,d=new ot;function f(e,i,a,s){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],s=u[r];if(t.setFromPoints(s,i.points),a.isSeparated(t)||(o.copy(c).cross(s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],s=f[r];if(t.setFromPoints(s,e.points),a.isSeparated(t)||(o.crossVectors(c,s),t.setFromPoints(o,e.points),n.setFromPoints(o,i.points),t.isSeparated(n)))return!1}return a&&(s||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function p(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function m(e,t,n,r,i,a,o,s,c,l,u){if(i>0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)p(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)p(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)p(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function h(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return oo(o)?oo(s)?f(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):oo(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function g(e,t,n){let r=t.a;return oo(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function _(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<ao&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function v(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(oo(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:oo(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?_(e,t,n):h(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<ao&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?_(t,e,n):g(t,e,n);if(t.isDegenerateIntoPoint)return g(e,t,n);if(t.isDegenerateIntoSegment)return h(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=v(this,t,n,r);if(o!==void 0)return o;let p=this.plane,h=t.plane,g=h.distanceToPoint(this.a),_=h.distanceToPoint(this.b),y=h.distanceToPoint(this.c);oo(g)&&(g=0),oo(_)&&(_=0),oo(y)&&(y=0);let b=g*_,x=g*y;if(b>0&&x>0)return!1;let S=p.distanceToPoint(t.a),C=p.distanceToPoint(t.b),w=p.distanceToPoint(t.c);oo(S)&&(S=0),oo(C)&&(C=0),oo(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(p.normal),a.copy(h.normal);let D=i.cross(a),O=0,k=Math.abs(D.x),A=Math.abs(D.y);A>k&&(k=A,O=1),Math.abs(D.z)>k&&(O=2);let j=ro[O],M=this.a[j],ee=this.b[j],te=this.c[j],ne=t.a[j],N=t.b[j],re=t.c[j];if(m(this,M,ee,te,b,x,g,_,y,u,s)||m(t,ne,N,re,T,E,S,C,w,d,c))return f(this,t,n,r);if(u.y<u.x){let e=u.y;u.y=u.x,u.x=e,l.copy(s.start),s.start.copy(s.end),s.end.copy(l)}if(d.y<d.x){let e=d.y;d.y=d.x,d.x=e,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<d.x||d.y<u.x?!1:(n&&(d.x>u.x?n.start.copy(c.start):n.start.copy(s.start),d.y<u.y?n.end.copy(c.end):n.end.copy(s.end)),!0)}})(),so.prototype.distanceToPoint=(function(){let e=new U;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),so.prototype.distanceToTriangle=(function(){let e=new U,t=new U,n=[`a`,`b`,`c`],r=new _t,i=new _t;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),to(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var co=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new U,this.max=new U,this.matrix=new dt,this.invMatrix=new dt,this.points=Array(8).fill().map(()=>new U),this.satAxes=[,,,].fill().map(()=>new U),this.satBounds=[,,,].fill().map(()=>new $a),this.alignedSatBounds=[,,,].fill().map(()=>new $a),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};co.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),co.prototype.intersectsBox=(function(){let e=new $a;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),co.prototype.intersectsTriangle=(function(){let e=new so,t=[,,,],n=new $a,r=new $a,i=new U;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),co.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),co.prototype.distanceToPoint=(function(){let e=new U;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),co.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new _t),n=Array(12).fill().map(()=>new _t),r=new U,i=new U;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.clampPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];to(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();var lo=new class extends xa{constructor(){super(()=>new so)}},uo=new U,fo=new U;function po(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(uo.copy(t).clamp(e.min,e.max),uo.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,uo);let r=t.distanceToSquared(uo);return r<s&&(fo.copy(uo),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(fo):n.point=fo.clone(),n.distance=l,n.faceIndex=c,n}var mo=!0,ho=new U,go=new U,_o=new U,vo=new ot,yo=new ot,bo=new ot,xo=new U,So=new U,Co=new U,wo=new U;function To(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function Eo(e,t,n,r,i,a,o,s,c,l,u){ho.fromBufferAttribute(t,a),go.fromBufferAttribute(t,o),_o.fromBufferAttribute(t,s);let d=To(e,ho,go,_o,wo,c,l,u);if(d){if(r){vo.fromBufferAttribute(r,a),yo.fromBufferAttribute(r,o),bo.fromBufferAttribute(r,s),d.uv=new ot;let e=it.getInterpolation(wo,ho,go,_o,vo,yo,bo,d.uv);mo||(d.uv=e)}if(i){vo.fromBufferAttribute(i,a),yo.fromBufferAttribute(i,o),bo.fromBufferAttribute(i,s),d.uv1=new ot;let e=it.getInterpolation(wo,ho,go,_o,vo,yo,bo,d.uv1);mo||(d.uv1=e)}if(n){xo.fromBufferAttribute(n,a),So.fromBufferAttribute(n,o),Co.fromBufferAttribute(n,s),d.normal=new U;let t=it.getInterpolation(wo,ho,go,_o,xo,So,Co,d.normal);d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1),mo||(d.normal=t)}let t={a,b:o,c:s,normal:new U,materialIndex:0};if(it.getNormal(ho,go,_o,t.normal),d.face=t,d.faceIndex=a,mo){let e=new U;it.getBarycoord(wo,ho,go,_o,e),d.barycoord=e}}return d}function Do(e){return e&&e.isMaterial?e.side:e}function Oo(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=Do(t[v]),s=Eo(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=Do(t),s=Eo(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function ko(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function Ao(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)Oo(c,t,n,e,a,o,s)}function jo(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=Oo(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function Mo(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,ko(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function No(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(Ji(l,s)){let t=Yi(e,o),n=Xi(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=Zi(e),i=Qi(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function Po(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function Fo(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)Oo(c,t,n,l?l[e]:e,a,o,s)}function Io(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=Oo(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function Lo(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),ko(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Ro(e,t,n,r,i,a,o){X.setBuffer(e._roots[t]),Po(0,X.float32Array,r,a,o)&&zo(0,e,n,r,i,a,o),X.clearBuffer()}function zo(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(Ji(u,c))Ao(t,n,r,Yi(e,l),Xi(u,c),i,a,o);else{let c=Zi(e);Po(c,s,r,a,o)&&zo(c,t,n,r,i,a,o);let u=Qi(e,l);Po(u,s,r,a,o)&&zo(u,t,n,r,i,a,o)}}var Bo=[`x`,`y`,`z`];function Vo(e,t,n,r,i,a){X.setBuffer(e._roots[t]);let o=null;return Po(0,X.float32Array,r,i,a)&&(o=Ho(0,e,n,r,i,a)),X.clearBuffer(),o}function Ho(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=X,l=e*2;if(Ji(l,s))return jo(t,n,r,Yi(e,c),Xi(l,s),i,a);{let s=$i(e,c),l=Bo[s],u=r.direction[l]>=0,d,f;u?(d=Zi(e),f=Qi(e,c)):(d=Qi(e,c),f=Zi(e));let p=Po(d,o,r,i,a)?Ho(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Po(f,o,r,i,a)?Ho(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var Uo=new Lt,Wo=new so,Go=new so,Ko=new dt,qo=new co,Jo=new co;function Yo(e,t,n,r){X.setBuffer(e._roots[t]);let i=Xo(0,e,n,r);return X.clearBuffer(),i}function Xo(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=X,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),qo.set(n.boundingBox.min,n.boundingBox.max,r),i=qo),Ji(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=Yi(e,s),m=Xi(c,o);if(Ko.copy(r).invert(),n.boundsTree)return Wi(ea(e),a,Jo),Jo.matrix.copy(Ko),Jo.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Jo.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(ko(Go,t,l,u),Go.needsUpdate=!0,e.intersectsTriangle(Go))return!0;return!1}});{let e=Ga(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){ko(Wo,t,l,u),Wo.a.applyMatrix4(Ko),Wo.b.applyMatrix4(Ko),Wo.c.applyMatrix4(Ko),Wo.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(ko(Go,t,d,f),Go.needsUpdate=!0,Wo.intersectsTriangle(Go))return!0}}}else{let o=Zi(e),c=Qi(e,s);return Wi(ea(o),a,Uo),!!(i.intersectsBox(Uo)&&Xo(o,t,n,r,i)||(Wi(ea(c),a,Uo),i.intersectsBox(Uo)&&Xo(c,t,n,r,i)))}}var Zo=new dt,Qo=new co,$o=new co,es=new U,ts=new U,ns=new U,rs=new U;function is(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Qo.set(t.boundingBox.min,t.boundingBox.max,n),Qo.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=lo.getPrimitive(),p=lo.getPrimitive(),m=es,h=ts,g=null,_=null;i&&(g=ns,_=rs);let v=1/0,y=null,b=null;return Zo.copy(n).invert(),$o.matrix.copy(Zo),e.shapecast({boundsTraverseOrder:e=>Qo.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&($o.min.copy(e.min),$o.max.copy(e.max),$o.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>$o.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){ko(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){ko(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=Ga(t);for(let t=0,o=i;t<o;t++){ko(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){ko(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),lo.releasePrimitive(f),lo.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(Zo),h.applyMatrix4(Zo),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function as(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(Ji(u,s)){let t=Yi(n,o),a=Xi(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=Zi(n),r=Qi(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function os(e,t,n,r,i,a,o){X.setBuffer(e._roots[t]),Po(0,X.float32Array,r,a,o)&&ss(0,e,n,r,i,a,o),X.clearBuffer()}function ss(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=X,u=e*2;if(Ji(u,c))Fo(t,n,r,Yi(e,l),Xi(u,c),i,a,o);else{let c=Zi(e);Po(c,s,r,a,o)&&ss(c,t,n,r,i,a,o);let u=Qi(e,l);Po(u,s,r,a,o)&&ss(u,t,n,r,i,a,o)}}var cs=[`x`,`y`,`z`];function ls(e,t,n,r,i,a){X.setBuffer(e._roots[t]);let o=null;return Po(0,X.float32Array,r,i,a)&&(o=us(0,e,n,r,i,a)),X.clearBuffer(),o}function us(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=X,l=e*2;if(Ji(l,s))return Io(t,n,r,Yi(e,c),Xi(l,s),i,a);{let s=$i(e,c),l=cs[s],u=r.direction[l]>=0,d,f;u?(d=Zi(e),f=Qi(e,c)):(d=Qi(e,c),f=Zi(e));let p=Po(d,o,r,i,a)?us(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=Po(f,o,r,i,a)?us(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var ds=new Lt,fs=new so,ps=new so,ms=new dt,hs=new co,gs=new co;function _s(e,t,n,r){X.setBuffer(e._roots[t]);let i=vs(0,e,n,r);return X.clearBuffer(),i}function vs(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=X,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),hs.set(n.boundingBox.min,n.boundingBox.max,r),i=hs),Ji(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=Yi(e,s),m=Xi(c,o);if(ms.copy(r).invert(),n.boundsTree)return Wi(ea(e),a,gs),gs.matrix.copy(ms),gs.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>gs.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(ko(ps,3*t.resolveTriangleIndex(n),l,u),ps.needsUpdate=!0,e.intersectsTriangle(ps))return!0;return!1}});{let e=Ga(n);for(let n=p,r=m+p;n<r;n++){ko(fs,3*t.resolveTriangleIndex(n),l,u),fs.a.applyMatrix4(ms),fs.b.applyMatrix4(ms),fs.c.applyMatrix4(ms),fs.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(ko(ps,t,d,f),ps.needsUpdate=!0,fs.intersectsTriangle(ps))return!0}}}else{let o=Zi(e),c=Qi(e,s);return Wi(ea(o),a,ds),!!(i.intersectsBox(ds)&&vs(o,t,n,r,i)||(Wi(ea(c),a,ds),i.intersectsBox(ds)&&vs(c,t,n,r,i)))}}var ys=new dt,bs=new co,xs=new co,Ss=new U,Cs=new U,ws=new U,Ts=new U;function Es(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),bs.set(t.boundingBox.min,t.boundingBox.max,n),bs.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=lo.getPrimitive(),p=lo.getPrimitive(),m=Ss,h=Cs,g=null,_=null;i&&(g=ws,_=Ts);let v=1/0,y=null,b=null;return ys.copy(n).invert(),xs.matrix.copy(ys),e.shapecast({boundsTraverseOrder:e=>bs.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(xs.min.copy(e.min),xs.max.copy(e.max),xs.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>xs.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);ko(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);ko(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=Ga(t);for(let t=0,s=o;t<s;t++){ko(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);ko(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),lo.releasePrimitive(f),lo.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(ys),h.applyMatrix4(ys),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Ds(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}var Os=new co,ks=new mn,As=new U,js=new dt,Ms=new U,Ns=[`getX`,`getY`,`getZ`],Ps=class e extends Qa{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[Hi]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new _n(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;Ji(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[Ns[e]](c),i=a[Ns[e]](l),o=a[Ns[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*Vi}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;js.copy(e.matrixWorld).invert(),ks.copy(t.ray).applyMatrix4(js),Ms.setFromMatrixScale(e.matrixWorld),As.copy(ks.direction).multiply(Ms);let i=As.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(ks,r,a,o);i=Ds(i,e,t),i&&n.push(i)}else{let i=this.raycast(ks,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=Ds(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?as:No)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?os:Ro;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?ls:Vo;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?_s:Yo;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=lo.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?Lo:Mo});return lo.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=lo.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=lo.getPrimitive(),u=t.geometry.index,d=t.geometry.attributes.position;if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,r,i,f,p,m,h,g)=>{for(let _=i,v=i+f;_<v;_++){let i=t.resolveTriangleIndex(_);ko(l,i*3,u,d),l.a.applyMatrix4(n),l.b.applyMatrix4(n),l.c.applyMatrix4(n),l.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){let e=this.resolveTriangleIndex(t);if(ko(o,e*3,s,c),o.needsUpdate=!0,a(o,l,e,i,p,m,h,g))return!0}}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return Os.set(e.min,e.max,t),Os.needsUpdate=!0,this.shapecast({intersectsBounds:e=>Os.intersectsBox(e),intersectsTriangle:e=>Os.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?Es:is)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return po(this,e,t,n,r)}};function Fs(e){switch(e){case 1:return`R`;case 2:return`RG`;case 3:return`RGBA`;case 4:return`RGBA`}throw Error()}function Is(e){switch(e){case 1:return tn;case 2:return Pt;case 3:return K;case 4:return K}}function Ls(e){switch(e){case 1:return vn;case 2:return cn;case 3:return Yt;case 4:return Yt}}var Rs=class extends yn{constructor(){super(),this.minFilter=H,this.magFilter=H,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,n=e.itemSize,r=e.count;if(t!==null){if(n*r%t!==0)throw Error(`VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.`);e.itemSize=t,e.count=r*n/t}let i=e.itemSize,a=e.count,o=e.normalized,s=e.array.constructor,c=s.BYTES_PER_ELEMENT,l=this._forcedType,u=i;if(l===null)switch(s){case Float32Array:l=xn;break;case Uint8Array:case Uint16Array:case Uint32Array:l=Et;break;case Int8Array:case Int16Array:case Int32Array:l=et}let d,f,p,m,h=Fs(i);switch(l){case xn:p=1,f=Is(i),o&&c===1?(m=s,h+=`8`,s===Uint8Array?d=Sn:(d=Ht,h+=`_SNORM`)):(m=Float32Array,h+=`32F`,d=xn);break;case et:h+=c*8+`I`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=Ls(i),c===1?(m=Int8Array,d=Ht):c===2?(m=Int16Array,d=bn):(m=Int32Array,d=et);break;case Et:h+=c*8+`UI`,p=o?2**(s.BYTES_PER_ELEMENT*8-1):1,f=Ls(i),c===1?(m=Uint8Array,d=Sn):c===2?(m=Uint16Array,d=ct):(m=Uint32Array,d=Et)}u===3&&(f===1023||f===1033)&&(u=4);let g=Math.ceil(Math.sqrt(a))||1,_=u*g*g,v=new m(_),y=e.normalized;e.normalized=!1;for(let t=0;t<a;t++){let n=u*t;v[n]=e.getX(t)/p,i>=2&&(v[n+1]=e.getY(t)/p),i>=3&&(v[n+2]=e.getZ(t)/p,u===4&&(v[n+3]=1)),i>=4&&(v[n+3]=e.getW(t)/p)}e.normalized=y,this.internalFormat=h,this.format=f,this.type=d,this.image.width=g,this.image.height=g,this.image.data=v,this.needsUpdate=!0,this.dispose(),e.itemSize=n,e.count=r}},zs=class extends Rs{constructor(){super(),this._forcedType=Et}},Bs=class extends Rs{constructor(){super(),this._forcedType=xn}},Vs=class{constructor(){this.index=new zs,this.position=new Bs,this.bvhBounds=new yn,this.bvhContents=new yn,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(Us(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let n=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length){if(t.index)this._cachedIndexAttr=t.index.clone();else{let e=Ka(Wa(t));this._cachedIndexAttr=new _n(e,1,!1)}}Hs(t,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:n,bvhContents:r}=this;e&&e.dispose(),t&&t.dispose(),n&&n.dispose(),r&&r.dispose()}};function Hs(e,t,n){let r=n.array,i=e.index?e.index.array:null;for(let e=0,n=t.length;e<n;e++){let n=3*e,a=3*t[e];for(let e=0;e<3;e++)r[n+e]=i?i[a+e]:a+e}}function Us(e,t,n){let r=e._roots;if(r.length!==1)throw Error(`MeshBVHUniformStruct: Multi-root BVHs not supported.`);let i=r[0],a=new Uint16Array(i),o=new Uint32Array(i),s=new Float32Array(i),c=i.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),u=new Float32Array(4*l*l),d=Math.ceil(Math.sqrt(c)),f=new Uint32Array(2*d*d);for(let e=0;e<c;e++){let t=e*32/4,n=t*2,r=ea(t);for(let t=0;t<3;t++)u[8*e+0+t]=s[r+0+t],u[8*e+4+t]=s[r+3+t];if(Ji(n,a)){let r=Xi(n,a),i=Yi(t,o),s=Bi|r;f[e*2+0]=s,f[e*2+1]=i}else{let n=o[t+6],r=$i(t,o);f[e*2+0]=r,f[e*2+1]=n}}t.image.data=u,t.image.width=l,t.image.height=l,t.format=K,t.type=xn,t.internalFormat=`RGBA32F`,t.minFilter=H,t.magFilter=H,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),n.image.data=f,n.image.width=d,n.image.height=d,n.format=cn,n.type=Et,n.internalFormat=`RG32UI`,n.minFilter=H,n.magFilter=H,n.generateMipmaps=!1,n.needsUpdate=!0,n.dispose()}var Ws=`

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
`,Gs=`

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
`,Ks=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;function qs(e,t,n=0){if(e.isInterleavedBufferAttribute){let r=e.itemSize;for(let i=0,a=e.count;i<a;i++){let a=i+n;t.setX(a,e.getX(i)),r>=2&&t.setY(a,e.getY(i)),r>=3&&t.setZ(a,e.getZ(i)),r>=4&&t.setW(a,e.getW(i))}}else{let r=t.array,i=r.constructor,a=r.BYTES_PER_ELEMENT*e.itemSize*n;new i(r.buffer,a,e.array.length).set(e.array)}}function Js(e,t=null){let n=e.array.constructor,r=e.normalized,i=e.itemSize,a=t===null?e.count:t;return new _n(new n(i*a),i,r)}function Ys(e,t){if(!e&&!t)return!0;if(!!e!=!!t)return!1;let n=e.count===t.count,r=e.normalized===t.normalized,i=e.array.constructor===t.array.constructor,a=e.itemSize===t.itemSize;return!(!n||!r||!i||!a)}function Xs(e){let t=e[0].index!==null,n=new Set(Object.keys(e[0].attributes));if(!e[0].getAttribute(`position`))throw Error(`StaticGeometryGenerator: position attribute is required.`);for(let r=0;r<e.length;++r){let i=e[r],a=0;if(t!==(i.index!==null))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`);for(let e in i.attributes){if(!n.has(e))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`);a++}if(a!==n.size)throw Error(`StaticGeometryGenerator: All geometries must have the same number of attributes.`)}}function Zs(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getIndex().count;return t}function Qs(e){let t=0;for(let n=0,r=e.length;n<r;n++)t+=e[n].getAttribute(`position`).count;return t}function $s(e,t,n){e.index&&e.index.count!==t&&e.setIndex(null);let r=e.attributes;for(let t in r)r[t].count!==n&&e.deleteAttribute(t)}function ec(e,t={},n=new zt){let{useGroups:r=!1,forceUpdate:i=!1,skipAssigningAttributes:a=[],overwriteIndex:o=!0}=t;Xs(e);let s=e[0].index!==null,c=s?Zs(e):-1,l=Qs(e);if($s(n,c,l),r){let t=0;for(let r=0,i=e.length;r<i;r++){let i=e[r],a;a=s?i.getIndex().count:i.getAttribute(`position`).count,n.addGroup(t,a,r),t+=a}}if(s){let t=!1;if(n.index||(n.setIndex(new _n(new Uint32Array(c),1,!1)),t=!0),t||o){let r=0,o=0,s=n.getIndex();for(let n=0,c=e.length;n<c;n++){let c=e[n],l=c.getIndex();if(i||t||!a[n])for(let e=0;e<l.count;++e)s.setX(r+e,l.getX(e)+o);r+=l.count,o+=c.getAttribute(`position`).count}}}let u=Object.keys(e[0].attributes);for(let t=0,r=u.length;t<r;t++){let r=!1,o=u[t];if(!n.getAttribute(o)){let t=e[0].getAttribute(o);n.setAttribute(o,Js(t,l)),r=!0}let s=0,c=n.getAttribute(o);for(let t=0,n=e.length;t<n;t++){let n=e[t],l=!i&&!r&&a[t],u=n.getAttribute(o);if(!l){if(o===`color`&&c.itemSize!==u.itemSize)for(let e=s,t=u.count;e<t;e++)u.setXYZW(e,c.getX(e),c.getY(e),c.getZ(e),1);else qs(u,c,s)}s+=u.count}}}function tc(e,t,n){let r=e.index,i=e.attributes.position.count,a=r?r.count:i,o=e.groups;o.length===0&&(o=[{count:a,start:0,materialIndex:0}]);let s=e.getAttribute(`materialIndex`);if(!s||s.count!==i){let t;t=n.length<=255?new Uint8Array(i):new Uint16Array(i),s=new _n(t,1,!1),e.deleteAttribute(`materialIndex`),e.setAttribute(`materialIndex`,s)}let c=s.array;for(let e=0;e<o.length;e++){let i=o[e],s=i.start,l=i.count,u=Math.min(l,a-s),d=Array.isArray(t)?t[i.materialIndex]:t,f=n.indexOf(d);for(let e=0;e<u;e++){let t=s+e;r&&(t=r.getX(t)),c[t]=f}}}function nc(e,t){if(!e.index){let t=e.attributes.position.count,n=Array(t);for(let e=0;e<t;e++)n[e]=e;e.setIndex(n)}if(!e.attributes.normal&&t&&t.includes(`normal`)&&e.computeVertexNormals(),!e.attributes.uv&&t&&t.includes(`uv`)){let t=e.attributes.position.count;e.setAttribute(`uv`,new _n(new Float32Array(t*2),2,!1))}if(!e.attributes.uv2&&t&&t.includes(`uv2`)){let t=e.attributes.position.count;e.setAttribute(`uv2`,new _n(new Float32Array(t*2),2,!1))}if(!e.attributes.tangent&&t&&t.includes(`tangent`)){if(e.attributes.uv&&e.attributes.normal)e.computeTangents();else{let t=e.attributes.position.count;e.setAttribute(`tangent`,new _n(new Float32Array(t*4),4,!1))}}if(!e.attributes.color&&t&&t.includes(`color`)){let t=e.attributes.position.count,n=new Float32Array(t*4);n.fill(1),e.setAttribute(`color`,new _n(n,4))}}function rc(e){let t=0;if(e.byteLength!==0){let n=new Uint8Array(e);for(let r=0;r<e.byteLength;r++){let e=n[r];t=(t<<5)-t+e,t|=0}}return t}function ic(e){let t=e.uuid,n=Object.values(e.attributes);e.index&&(n.push(e.index),t+=`index|${e.index.version}`);let r=Object.keys(n).sort();for(let e of r){let r=n[e];t+=`${e}_${r.version}|`}return t}function ac(e){let t=e.skeleton;return t?(t.boneTexture||t.computeBoneTexture(),`${rc(t.boneTexture.image.data.buffer)}_${t.boneTexture.uuid}`):null}var oc=class{constructor(e=null){this.matrixWorld=new dt,this.geometryHash=null,this.skeletonHash=null,this.primitiveCount=-1,e!==null&&this.updateFrom(e)}updateFrom(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;this.matrixWorld.copy(e.matrixWorld),this.geometryHash=ic(t),this.primitiveCount=n,this.skeletonHash=ac(e)}didChange(e){let t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===ic(t)&&this.skeletonHash===ac(e)&&this.primitiveCount===n)}},sc=new U,cc=new U,lc=new U,uc=new $t,dc=new U,fc=new U,pc=new $t,mc=new $t,hc=new dt,gc=new dt;function _c(e,t,n){let r=e.skeleton,i=e.geometry,a=r.bones,o=r.boneInverses;pc.fromBufferAttribute(i.attributes.skinIndex,t),mc.fromBufferAttribute(i.attributes.skinWeight,t),hc.elements.fill(0);for(let e=0;e<4;e++){let t=mc.getComponent(e);if(t!==0){let n=pc.getComponent(e);gc.multiplyMatrices(a[n].matrixWorld,o[n]),yc(hc,gc,t)}}return hc.multiply(e.bindMatrix).premultiply(e.bindMatrixInverse),n.transformDirection(hc),n}function vc(e,t,n,r,i){dc.set(0,0,0);for(let a=0,o=e.length;a<o;a++){let o=t[a],s=e[a];o!==0&&(fc.fromBufferAttribute(s,r),n?dc.addScaledVector(fc,o):dc.addScaledVector(fc.sub(i),o))}i.add(dc)}function yc(e,t,n){let r=e.elements,i=t.elements;for(let e=0,t=i.length;e<t;e++)r[e]+=i[e]*n}function bc(e){let{index:t,attributes:n}=e;if(t)for(let e=0,n=t.count;e<n;e+=3){let n=t.getX(e),r=t.getX(e+2);t.setX(e,r),t.setX(e+2,n)}else for(let e in n){let t=n[e],r=t.itemSize;for(let e=0,n=t.count;e<n;e+=3)for(let n=0;n<r;n++){let r=t.getComponent(e,n),i=t.getComponent(e+2,n);t.setComponent(e,n,i),t.setComponent(e+2,n,r)}}return e}function xc(e,t={},n=new zt){t={applyWorldTransforms:!0,attributes:[],...t};let r=e.geometry,i=t.applyWorldTransforms,a=t.attributes.includes(`normal`),o=t.attributes.includes(`tangent`),s=r.attributes,c=n.attributes;for(let e in n.attributes)t.attributes.includes(e)&&e in r.attributes||n.deleteAttribute(e);!n.index&&r.index&&(n.index=r.index.clone()),c.position||n.setAttribute(`position`,Js(s.position)),a&&!c.normal&&s.normal&&n.setAttribute(`normal`,Js(s.normal)),o&&!c.tangent&&s.tangent&&n.setAttribute(`tangent`,Js(s.tangent)),Ys(r.index,n.index),Ys(s.position,c.position),a&&Ys(s.normal,c.normal),o&&Ys(s.tangent,c.tangent);let l=s.position,u=a?s.normal:null,d=o?s.tangent:null,f=r.morphAttributes.position,p=r.morphAttributes.normal,m=r.morphAttributes.tangent,h=r.morphTargetsRelative,g=e.morphTargetInfluences,_=new Dt;_.getNormalMatrix(e.matrixWorld),r.index&&n.index.array.set(r.index.array);for(let t=0,n=s.position.count;t<n;t++)sc.fromBufferAttribute(l,t),u&&cc.fromBufferAttribute(u,t),d&&(uc.fromBufferAttribute(d,t),lc.fromBufferAttribute(d,t)),g&&(f&&vc(f,g,h,t,sc),p&&vc(p,g,h,t,cc),m&&vc(m,g,h,t,lc)),e.isSkinnedMesh&&(e.applyBoneTransform(t,sc),u&&_c(e,t,cc),d&&_c(e,t,lc)),i&&sc.applyMatrix4(e.matrixWorld),c.position.setXYZ(t,sc.x,sc.y,sc.z),u&&(i&&cc.applyNormalMatrix(_),c.normal.setXYZ(t,cc.x,cc.y,cc.z)),d&&(i&&lc.transformDirection(e.matrixWorld),c.tangent.setXYZW(t,lc.x,lc.y,lc.z,uc.w));for(let e in t.attributes){let r=t.attributes[e];r!==`position`&&r!==`tangent`&&r!==`normal`&&r in s&&(c[r]||n.setAttribute(r,Js(s[r])),Ys(s[r],c[r]),qs(s[r],c[r]))}return e.matrixWorld.determinant()<0&&bc(n),n}var Sc=class extends zt{constructor(){super(),this.version=0,this.hash=null,this._diff=new oc}isCompatible(e,t){let n=e.geometry;for(let e=0;e<t.length;e++){let r=t[e],i=n.attributes[r],a=this.attributes[r];if(i&&!Ys(i,a))return!1}return!0}updateFrom(e,t){let n=this._diff;return n.didChange(e)?(xc(e,t,this),n.updateFrom(e),this.version++,this.hash=`${this.uuid}_${this.version}`,!0):!1}};function Cc(e,t){for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(e=>{e.isMesh&&t(e)})}function wc(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];Array.isArray(r.material)?t.push(...r.material):t.push(r.material)}return t}function Tc(e,t,n){if(e.length===0){t.setIndex(null);let e=t.attributes;for(let n in e)t.deleteAttribute(n);for(let e in n.attributes)t.setAttribute(n.attributes[e],new _n(new Float32Array,4,!1))}else ec(e,n,t);for(let e in t.attributes)t.attributes[e].needsUpdate=!0}var Ec=class{constructor(e){this.objects=null,this.useGroups=!0,this.applyWorldTransforms=!0,this.generateMissingAttributes=!0,this.overwriteIndex=!0,this.attributes=[`position`,`normal`,`color`,`tangent`,`uv`,`uv2`],this._intermediateGeometry=new Map,this._geometryMergeSets=new WeakMap,this._mergeOrder=[],this._dummyMesh=null,this.setObjects(e||[])}_getDummyMesh(){if(!this._dummyMesh){let e=new Ot,t=new zt;t.setAttribute(`position`,new _n(new Float32Array(9),3)),this._dummyMesh=new W(t,e)}return this._dummyMesh}_getMeshes(){let e=[];return Cc(this.objects,t=>{e.push(t)}),e.sort((e,t)=>e.uuid>t.uuid?1:e.uuid<t.uuid?-1:0),e.length===0&&e.push(this._getDummyMesh()),e}_updateIntermediateGeometries(){let{_intermediateGeometry:e}=this,t=this._getMeshes(),n=new Set(e.keys()),r={attributes:this.attributes,applyWorldTransforms:this.applyWorldTransforms};for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.uuid;n.delete(o);let s=e.get(o);s&&s.isCompatible(a,this.attributes)||(s&&s.dispose(),s=new Sc,e.set(o,s)),s.updateFrom(a,r)&&this.generateMissingAttributes&&nc(s,this.attributes)}n.forEach(t=>{e.delete(t)})}setObjects(e){this.objects=Array.isArray(e)?[...e]:[e]}generate(e=new zt){let{useGroups:t,overwriteIndex:n,_intermediateGeometry:r,_geometryMergeSets:i}=this,a=this._getMeshes(),o=[],s=[],c=i.get(e)||[];this._updateIntermediateGeometries();let l=!1;a.length!==c.length&&(l=!0);for(let e=0,t=a.length;e<t;e++){let t=a[e],n=r.get(t.uuid);s.push(n);let i=c[e];!i||i.uuid!==n.uuid?(o.push(!1),l=!0):i.version===n.version?o.push(!0):o.push(!1)}Tc(s,e,{useGroups:t,forceUpdate:l,skipAssigningAttributes:o,overwriteIndex:n}),l&&e.dispose(),i.set(e,s.map(e=>({version:e.version,uuid:e.uuid})));let u=0;return l?u=2:o.includes(!1)&&(u=1),{changeType:u,materials:wc(a),geometry:e}}};function Dc(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return Array.from(t)}function Oc(e){let t=[],n=new Set;for(let r=0,i=e.length;r<i;r++)e[r].traverse(e=>{e.visible&&(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight)&&(t.push(e),e.iesMap&&n.add(e.iesMap))});return{lights:t,iesTextures:Array.from(n).sort((e,t)=>e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0)}}var kc=class{get initialized(){return!!this.bvh}constructor(e){this.bvhOptions={},this.attributes=[`position`,`normal`,`tangent`,`color`,`uv`,`uv2`],this.generateBVH=!0,this.bvh=null,this.geometry=new zt,this.staticGeometryGenerator=new Ec(e),this._bvhWorker=null,this._pendingGenerate=null,this._buildAsync=!1,this._materialUuids=null}setObjects(e){this.staticGeometryGenerator.setObjects(e)}setBVHWorker(e){this._bvhWorker=e}async generateAsync(e=null){if(!this._bvhWorker)throw Error(`PathTracingSceneGenerator: "setBVHWorker" must be called before "generateAsync" can be called.`);if(this.bvh instanceof Promise)return this._pendingGenerate||=new Promise(async()=>(await this.bvh,this._pendingGenerate=null,this.generateAsync(e))),this._pendingGenerate;{this._buildAsync=!0;let t=this.generate(e);return this._buildAsync=!1,t.bvh=this.bvh=await t.bvh,t}}generate(e=null){let{staticGeometryGenerator:t,geometry:n,attributes:r}=this,i=t.objects;t.attributes=r,i.forEach(e=>{e.traverse(e=>{e.isSkinnedMesh&&e.skeleton&&e.skeleton.update()})});let a=t.generate(n),o=a.materials,s=a.changeType!==0||this._materialUuids===null||this._materialUuids.length!==o.length;if(!s){for(let e=0,t=o.length;e<t;e++)if(o[e].uuid!==this._materialUuids[e]){s=!0;break}}let c=Dc(o),{lights:l,iesTextures:u}=Oc(i);if(s&&(tc(n,o,o),this._materialUuids=o.map(e=>e.uuid)),this.generateBVH){if(this.bvh instanceof Promise)throw Error(`PathTracingSceneGenerator: BVH is already building asynchronously.`);if(a.changeType===2){let t={strategy:2,maxLeafTris:1,indirect:!0,onProgress:e,...this.bvhOptions};this.bvh=this._buildAsync?this._bvhWorker.generate(n,t):new Ps(n,t)}else a.changeType===1&&this.bvh.refit()}return{bvhChanged:a.changeType!==0,bvh:this.bvh,needsMaterialIndexUpdate:s,lights:l,iesTextures:u,geometry:n,materials:o,textures:c,objects:i}}},Ac=new G(-1,1,1,-1,0,1),jc=new class extends zt{constructor(){super(),this.setAttribute(`position`,new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new rt([0,2,0,0,2,0],2))}},Mc=class{constructor(e){this._mesh=new W(jc,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ac)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Nc=class extends rn{set needsUpdate(e){super.needsUpdate=!0,this.dispatchEvent({type:`recompilation`})}constructor(e){super(e);for(let e in this.uniforms)Object.defineProperty(this,e,{get(){return this.uniforms[e].value},set(t){this.uniforms[e].value=t}})}setDefine(e,t=void 0){if(t==null){if(e in this.defines)return delete this.defines[e],this.needsUpdate=!0,!0}else if(this.defines[e]!==t)return this.defines[e]=t,this.needsUpdate=!0,!0;return!1}},Pc=class extends Nc{constructor(e){super({blending:0,uniforms:{target1:{value:null},target2:{value:null},opacity:{value:1}},vertexShader:`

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

				}`}),this.setValues(e)}};function Fc(e=1){let t=`uint`;return e>1&&(t=`uvec`+e),`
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
	`}function Ic(e=1){let t=`uint`,n=`float`,r=``,i=`.r`,a=`1u`;return e>1&&(t=`uvec`+e,n=`vec`+e,r=e+``,e===2?(i=`.rg`,a=`uvec2( 1u, 2u )`):e===3?(i=`.rgb`,a=`uvec3( 1u, 2u, 3u )`):(i=``,a=`uvec4( 1u, 2u, 3u, 4u )`)),`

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
	`}var Lc=`

	// Utils
	const float SOBOL_FACTOR = 1.0 / 16777216.0;
	const uint SOBOL_MAX_POINTS = 256u * 256u;

	${Fc(1)}
	${Fc(2)}
	${Fc(3)}
	${Fc(4)}

	uint sobolHash( uint x ) {

		// finalizer from murmurhash3
		x ^= x >> 16;
		x *= 0x85ebca6bu;
		x ^= x >> 13;
		x *= 0xc2b2ae35u;
		x ^= x >> 16;
		return x;

	}

`,Rc=`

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

`,zc=`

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

	${Ic(1)}
	${Ic(2)}
	${Ic(3)}
	${Ic(4)}

`,Bc=class extends Nc{constructor(){super({blending:0,uniforms:{resolution:{value:new ot}},vertexShader:`

				varying vec2 vUv;
				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`

				${Lc}
				${Rc}

				varying vec2 vUv;
				uniform vec2 resolution;
				void main() {

					uint index = uint( gl_FragCoord.y ) * uint( resolution.x ) + uint( gl_FragCoord.x );
					gl_FragColor = generateSobolPoint( index );

				}
			`})}},Vc=class{generate(e,t=256){let n=new Zt(t,t,{type:xn,format:K,minFilter:H,magFilter:H,generateMipmaps:!1}),r=e.getRenderTarget();e.setRenderTarget(n);let i=new Mc(new Bc);return i.material.resolution.set(t,t),i.render(e),e.setRenderTarget(r),i.dispose(),n}},Hc=class extends At{set bokehSize(e){this.fStop=this.getFocalLength()/e}get bokehSize(){return this.getFocalLength()/this.fStop}constructor(...e){super(...e),this.fStop=1.4,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=25,this.anamorphicRatio=1}copy(e,t){return super.copy(e,t),this.fStop=e.fStop,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio,this}},Uc=class{constructor(){this.bokehSize=0,this.apertureBlades=0,this.apertureRotation=0,this.focusDistance=10,this.anamorphicRatio=1}updateFrom(e){e instanceof Hc?(this.bokehSize=e.bokehSize,this.apertureBlades=e.apertureBlades,this.apertureRotation=e.apertureRotation,this.focusDistance=e.focusDistance,this.anamorphicRatio=e.anamorphicRatio):(this.bokehSize=0,this.apertureRotation=0,this.apertureBlades=0,this.focusDistance=10,this.anamorphicRatio=1)}};function Wc(e){let t=new Uint16Array(e.length);for(let n=0,r=e.length;n<r;++n)t[n]=Tn.toHalfFloat(e[n]);return t}function Gc(e,t,n=0,r=e.length){let i=n,a=n+r-1;for(;i<a;){let n=i+a>>1;e[n]<t?i=n+1:a=n}return i-n}function Kc(e,t,n){return .2126*e+.7152*t+.0722*n}function qc(e,t=at){let n=e.clone();n.source=new wt({...n.image});let{width:r,height:i,data:a}=n.image,o=a;if(n.type!==t){o=t===1016?new Uint16Array(a.length):new Float32Array(a.length);let e;e=a instanceof Int8Array||a instanceof Int16Array||a instanceof Int32Array?2**(8*a.BYTES_PER_ELEMENT-1)-1:2**(8*a.BYTES_PER_ELEMENT)-1;for(let r=0,i=a.length;r<i;r++){let i=a[r];n.type===1016&&(i=Tn.fromHalfFloat(a[r])),n.type!==1015&&n.type!==1016&&(i/=e),t===1016&&(o[r]=Tn.toHalfFloat(i))}n.image.data=o,n.type=t}if(n.flipY){let e=o;o=o.slice();for(let t=0;t<i;t++)for(let n=0;n<r;n++){let a=i-t-1,s=4*(t*r+n),c=4*(a*r+n);o[c+0]=e[s+0],o[c+1]=e[s+1],o[c+2]=e[s+2],o[c+3]=e[s+3]}n.flipY=!1,n.image.data=o}return n}var Jc=class{constructor(){let e=new yn(Wc(new Float32Array([0,0,0,0])),1,1);e.type=at,e.format=K,e.minFilter=St,e.magFilter=St,e.wrapS=Bt,e.wrapT=Bt,e.generateMipmaps=!1,e.needsUpdate=!0;let t=new yn(Wc(new Float32Array([0,1])),1,2);t.type=at,t.format=tn,t.minFilter=St,t.magFilter=St,t.generateMipmaps=!1,t.needsUpdate=!0;let n=new yn(Wc(new Float32Array([0,0,1,1])),2,2);n.type=at,n.format=tn,n.minFilter=St,n.magFilter=St,n.generateMipmaps=!1,n.needsUpdate=!0,this.map=e,this.marginalWeights=t,this.conditionalWeights=n,this.totalSum=0}getPixelWeight(e,t,n){return Kc(e,t,n)}dispose(){this.marginalWeights.dispose(),this.conditionalWeights.dispose(),this.map.dispose()}updateFrom(e){let t=qc(e);t.wrapS=Bt,t.wrapT=nn;let{width:n,height:r,data:i}=t.image,a=new Float32Array(n*r),o=new Float32Array(n*r),s=new Float32Array(r),c=new Float32Array(r),l=0,u=0;for(let e=0;e<r;e++){let t=0;for(let s=0;s<n;s++){let c=e*n+s,u=Tn.fromHalfFloat(i[4*c+0]),d=Tn.fromHalfFloat(i[4*c+1]),f=Tn.fromHalfFloat(i[4*c+2]),p=this.getPixelWeight(u,d,f,e,r);t+=p,l+=p,a[c]=p,o[c]=t}if(t!==0)for(let r=e*n,i=e*n+n;r<i;r++)a[r]/=t,o[r]/=t;u+=t,s[e]=t,c[e]=u}if(u!==0)for(let e=0,t=s.length;e<t;e++)s[e]/=u,c[e]/=u;let d=new Uint16Array(r),f=new Uint16Array(n*r);for(let e=0;e<r;e++){let t=Gc(c,(e+1)/r);d[e]=Tn.toHalfFloat((t+.5)/r)}for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=e*n+t,i=Gc(o,(t+1)/n,e*n,n);f[r]=Tn.toHalfFloat((i+.5)/n)}this.dispose();let{marginalWeights:p,conditionalWeights:m}=this;p.image={width:r,height:1,data:d},p.needsUpdate=!0,m.image={width:n,height:r,data:f},m.needsUpdate=!0,this.totalSum=l,this.map=t,this.cdfMarginal=c,this.cdfConditional=o}},Yc=6,Xc=11,Zc=0,Qc=1,$c=2,el=3,tl=4,nl=new U,rl=new U,il=new dt,al=new on,ol=new U,sl=new U,cl=new U(0,1,0),ll=class{constructor(){let e=new yn(new Float32Array(4),1,1);e.format=K,e.type=xn,e.wrapS=nn,e.wrapT=nn,e.generateMipmaps=!1,e.minFilter=H,e.magFilter=H,this.tex=e,this.count=0}updateFrom(e,t=[]){let n=this.tex,r=Math.max(e.length*Yc,1),i=Math.ceil(Math.sqrt(r));n.image.width!==i&&(n.dispose(),n.image.data=new Float32Array(i*i*4),n.image.width=i,n.image.height=i);let a=n.image.data;for(let n=0,r=e.length;n<r;n++){let r=e[n],i=n*Yc*4,o=0;for(let e=0;e<24;e++)a[i+e]=0;r.getWorldPosition(rl),a[i+o++]=rl.x,a[i+o++]=rl.y,a[i+o++]=rl.z;let s=Zc;if(r.isRectAreaLight&&r.isCircular?s=Qc:r.isSpotLight?s=$c:r.isDirectionalLight||r.isSunLight?s=el:r.isPointLight&&(s=tl),a[i+o++]=s,a[i+o++]=r.color.r,a[i+o++]=r.color.g,a[i+o++]=r.color.b,a[i+o++]=r.intensity,r.getWorldQuaternion(al),r.isRectAreaLight)nl.set(r.width,0,0).applyQuaternion(al),a[i+o++]=nl.x,a[i+o++]=nl.y,a[i+o++]=nl.z,o++,rl.set(0,r.height,0).applyQuaternion(al),a[i+o++]=rl.x,a[i+o++]=rl.y,a[i+o++]=rl.z,a[i+o++]=nl.cross(rl).length()*(r.isCircular?Math.PI/4:1);else if(r.isSpotLight){let e=r.radius||0;ol.setFromMatrixPosition(r.matrixWorld),sl.setFromMatrixPosition(r.target.matrixWorld),il.lookAt(ol,sl,cl),al.setFromRotationMatrix(il),nl.set(1,0,0).applyQuaternion(al),a[i+o++]=nl.x,a[i+o++]=nl.y,a[i+o++]=nl.z,o++,rl.set(0,1,0).applyQuaternion(al),a[i+o++]=rl.x,a[i+o++]=rl.y,a[i+o++]=rl.z,a[i+o++]=Math.PI*e*e,a[i+o++]=e,a[i+o++]=r.decay,a[i+o++]=r.distance,a[i+o++]=Math.cos(r.angle),a[i+o++]=Math.cos(r.angle*(1-r.penumbra)),a[i+o++]=r.iesMap?t.indexOf(r.iesMap):-1}else if(r.isPointLight){let e=nl.setFromMatrixPosition(r.matrixWorld);a[i+o++]=e.x,a[i+o++]=e.y,a[i+o++]=e.z,o++,o+=4,o+=1,a[i+o++]=r.decay,a[i+o++]=r.distance}else if(r.isDirectionalLight){let e=nl.setFromMatrixPosition(r.matrixWorld),t=rl.setFromMatrixPosition(r.target.matrixWorld);sl.subVectors(e,t).normalize(),a[i+o++]=sl.x,a[i+o++]=sl.y,a[i+o++]=sl.z}else r.isSunLight&&(sl.setFromMatrixPosition(r.matrixWorld).normalize(),a[i+o++]=sl.x,a[i+o++]=sl.y,a[i+o++]=sl.z);a[i+Xc]=+!!r.visibleToCameraRays}this.count=e.length;let o=rc(a.buffer);return this.hash!==o&&(this.hash=o,n.needsUpdate=!0,!0)}};function ul(e,t,n,r,i){if(t>r)throw Error();let a=e.length/t,o=e.constructor.BYTES_PER_ELEMENT*8,s=1;switch(e.constructor){case Uint8Array:case Uint16Array:case Uint32Array:s=2**o-1;break;case Int8Array:case Int16Array:case Int32Array:s=2**(o-1)-1}for(let o=0;o<a;o++){let a=4*o,c=t*o;for(let o=0;o<r;o++)n[i+a+o]=t>=o+1?e[c+o]/s:0}}var dl=class extends jt{constructor(){super(),this._textures=[],this.type=xn,this.format=K,this.internalFormat=`RGBA32F`}updateAttribute(e,t){let n=this._textures[e];n.updateFrom(t);let r=n.image,i=this.image;if(r.width!==i.width||r.height!==i.height)throw Error(`FloatAttributeTextureArray: Attribute must be the same dimensions when updating single layer.`);let{width:a,height:o,data:s}=i,c=a*o*4*e,l=t.itemSize;l===3&&(l=4),ul(n.image.data,l,s,4,c),this.dispose(),this.needsUpdate=!0}setAttributes(e){let t=e[0].count,n=e.length;for(let r=0,i=n;r<i;r++)if(e[r].count!==t)throw Error(`FloatAttributeTextureArray: All attributes must have the same item count.`);let r=this._textures;for(;r.length<n;){let e=new Bs;r.push(e)}for(;r.length>n;)r.pop();for(let t=0,i=n;t<i;t++)r[t].updateFrom(e[t]);let i=r[0].image,a=this.image;(i.width!==a.width||i.height!==a.height||i.depth!==n)&&(a.width=i.width,a.height=i.height,a.depth=n,a.data=new Float32Array(a.width*a.height*a.depth*4));let{data:o,width:s,height:c}=a;for(let t=0,i=n;t<i;t++){let n=r[t],i=s*c*4*t,a=e[t].itemSize;a===3&&(a=4),ul(n.image.data,a,o,4,i)}this.dispose(),this.needsUpdate=!0}},fl=class extends dl{updateNormalAttribute(e){this.updateAttribute(0,e)}updateTangentAttribute(e){this.updateAttribute(1,e)}updateUvAttribute(e){this.updateAttribute(2,e)}updateColorAttribute(e){this.updateAttribute(3,e)}updateFrom(e,t,n,r){this.setAttributes([e,t,n,r])}};function pl(e,t){return e.uuid<t.uuid?1:e.uuid>t.uuid?-1:0}function ml(e){return`${e.source.uuid}:${e.colorSpace}`}function hl(e){let t=new Set,n=[];for(let r=0,i=e.length;r<i;r++){let i=e[r],a=ml(i);t.has(a)||(t.add(a),n.push(i))}return n}function gl(e){let t=e.map(e=>e.iesMap||null).filter(e=>e),n=new Set(t);return Array.from(n).sort(pl)}function _l(e){let t=new Set;for(let n=0,r=e.length;n<r;n++){let r=e[n];for(let e in r){let n=r[e];n&&n.isTexture&&t.add(n)}}return hl(Array.from(t)).sort(pl)}function vl(e){let t=[];return e.traverseVisible(e=>{(e.isRectAreaLight||e.isSpotLight||e.isPointLight||e.isDirectionalLight||e.isSunLight)&&t.push(e)}),t.sort(pl)}var yl=188,bl=class{constructor(){this._features={}}isUsed(e){return e in this._features}setUsed(e,t=!0){t===!1?delete this._features[e]:this._features[e]=!0}reset(){this._features={}}},xl=class extends yn{constructor(){super(new Float32Array(4),1,1),this.format=K,this.type=xn,this.wrapS=nn,this.wrapT=nn,this.minFilter=H,this.magFilter=H,this.generateMipmaps=!1,this.features=new bl}updateFrom(e,t){function n(e,t,n=-1){if(t in e&&e[t]){let n=ml(e[t]);return u[n]}return n}function r(e,t,n){return t in e?e[t]:n}function i(e,t,n,r){let i=e[t]&&e[t].isTexture?e[t]:null;if(i){i.matrixAutoUpdate&&i.updateMatrix();let e=i.matrix.elements,t=0;n[r+t++]=e[0],n[r+t++]=e[3],n[r+t++]=e[6],t++,n[r+t++]=e[1],n[r+t++]=e[4],n[r+t++]=e[7],t++}return 8}let a=0,o=e.length*47,s=Math.ceil(Math.sqrt(o))||1,{image:c,features:l}=this,u={};for(let e=0,n=t.length;e<n;e++)u[ml(t[e])]=e;c.width!==s&&(this.dispose(),c.data=new Float32Array(s*s*4),c.width=s,c.height=s);let d=c.data;l.reset();for(let t=0,o=e.length;t<o;t++){let o=e[t];if(o.isFogVolumeMaterial){l.setUsed(`FOG`);for(let e=0;e<yl;e++)d[a+e]=0;d[a+0+0]=o.color.r,d[a+0+1]=o.color.g,d[a+0+2]=o.color.b,d[a+8+3]=r(o,`emissiveIntensity`,0),d[a+12+0]=o.emissive.r,d[a+12+1]=o.emissive.g,d[a+12+2]=o.emissive.b,d[a+52+1]=o.density,d[a+52+3]=0,d[a+56+2]=4,a+=yl;continue}d[a++]=o.color.r,d[a++]=o.color.g,d[a++]=o.color.b,d[a++]=n(o,`map`),d[a++]=r(o,`metalness`,0),d[a++]=n(o,`metalnessMap`),d[a++]=r(o,`roughness`,0),d[a++]=n(o,`roughnessMap`),d[a++]=r(o,`ior`,1.5),d[a++]=r(o,`transmission`,0),d[a++]=n(o,`transmissionMap`),d[a++]=r(o,`emissiveIntensity`,0),`emissive`in o?(d[a++]=o.emissive.r,d[a++]=o.emissive.g,d[a++]=o.emissive.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`emissiveMap`),d[a++]=n(o,`normalMap`),`normalScale`in o?(d[a++]=o.normalScale.x,d[a++]=o.normalScale.y):(d[a++]=1,d[a++]=1),d[a++]=r(o,`clearcoat`,0),d[a++]=n(o,`clearcoatMap`),d[a++]=r(o,`clearcoatRoughness`,0),d[a++]=n(o,`clearcoatRoughnessMap`),d[a++]=n(o,`clearcoatNormalMap`),`clearcoatNormalScale`in o?(d[a++]=o.clearcoatNormalScale.x,d[a++]=o.clearcoatNormalScale.y):(d[a++]=1,d[a++]=1),a++,d[a++]=r(o,`sheen`,0),`sheenColor`in o?(d[a++]=o.sheenColor.r,d[a++]=o.sheenColor.g,d[a++]=o.sheenColor.b):(d[a++]=0,d[a++]=0,d[a++]=0),d[a++]=n(o,`sheenColorMap`),d[a++]=r(o,`sheenRoughness`,0),d[a++]=n(o,`sheenRoughnessMap`),d[a++]=n(o,`iridescenceMap`),d[a++]=n(o,`iridescenceThicknessMap`),d[a++]=r(o,`iridescence`,0),d[a++]=r(o,`iridescenceIOR`,1.3);let s=r(o,`iridescenceThicknessRange`,[100,400]);d[a++]=s[0],d[a++]=s[1],`specularColor`in o?(d[a++]=o.specularColor.r,d[a++]=o.specularColor.g,d[a++]=o.specularColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=n(o,`specularColorMap`),d[a++]=r(o,`specularIntensity`,1),d[a++]=n(o,`specularIntensityMap`);let c=r(o,`thickness`,0)===0&&r(o,`attenuationDistance`,1/0)===1/0;if(d[a++]=Number(c),a++,`attenuationColor`in o?(d[a++]=o.attenuationColor.r,d[a++]=o.attenuationColor.g,d[a++]=o.attenuationColor.b):(d[a++]=1,d[a++]=1,d[a++]=1),d[a++]=r(o,`attenuationDistance`,1/0),d[a++]=n(o,`alphaMap`),d[a++]=o.opacity,d[a++]=o.alphaTest,!c&&o.transmission>0)d[a++]=0;else switch(o.side){case 0:d[a++]=1;break;case 1:d[a++]=-1;break;case 2:d[a++]=0}d[a++]=Number(r(o,`matte`,!1)),d[a++]=Number(r(o,`castShadow`,!0)),d[a++]=Number(o.vertexColors)|Number(o.flatShading)<<1,d[a++]=Number(o.transparent),a+=i(o,`map`,d,a),a+=i(o,`metalnessMap`,d,a),a+=i(o,`roughnessMap`,d,a),a+=i(o,`transmissionMap`,d,a),a+=i(o,`emissiveMap`,d,a),a+=i(o,`normalMap`,d,a),a+=i(o,`clearcoatMap`,d,a),a+=i(o,`clearcoatNormalMap`,d,a),a+=i(o,`clearcoatRoughnessMap`,d,a),a+=i(o,`sheenColorMap`,d,a),a+=i(o,`sheenRoughnessMap`,d,a),a+=i(o,`iridescenceMap`,d,a),a+=i(o,`iridescenceThicknessMap`,d,a),a+=i(o,`specularColorMap`,d,a),a+=i(o,`specularIntensityMap`,d,a),a+=i(o,`alphaMap`,d,a)}let f=rc(d.buffer);return this.hash!==f&&(this.hash=f,this.needsUpdate=!0,!0)}},Sl=new Wt;function Cl(e){return e?`${e.uuid}:${e.version}`:null}function wl(e,t){for(let n in t)n in e&&(e[n]=t[n])}var Tl=class extends tt{constructor(e,t,n){let r={format:K,type:Sn,minFilter:St,magFilter:St,wrapS:Bt,wrapT:Bt,generateMipmaps:!1,...n};super(e,t,1,r),wl(this.texture,r),this.texture.setTextures=(...e)=>{this.setTextures(...e)},this.hashes=[null];let i=new Mc(new El);this.fsQuad=i}setTextures(e,t,n=this.width,r=this.height){let i=e.getRenderTarget(),a=e.toneMapping,o=e.getClearAlpha();e.getClearColor(Sl);let s=t.length||1;(n!==this.width||r!==this.height||this.depth!==s)&&(this.setSize(n,r,s),this.hashes=Array(s).fill(null)),e.setClearColor(0,0),e.toneMapping=0;let c=this.fsQuad,l=this.hashes,u=!1;for(let n=0,r=s;n<r;n++){let r=t[n],i=Cl(r);r&&(l[n]!==i||r.isWebGLRenderTarget)&&(r.matrixAutoUpdate=!1,r.matrix.identity(),c.material.map=r,e.setRenderTarget(this,n),c.render(e),r.updateMatrix(),r.matrixAutoUpdate=!0,l[n]=i,u=!0)}return c.material.map=null,e.setClearColor(Sl,o),e.setRenderTarget(i),e.toneMapping=a,u}dispose(){super.dispose(),this.fsQuad.dispose()}},El=class extends rn{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}constructor(){super({uniforms:{map:{value:null}},vertexShader:`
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
			`})}};function Dl(e,t=Math.random()){for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1)),i=e[n];e[n]=e[r],e[r]=i}return e}var Ol=class{constructor(e,t,n=Math.random){let r=e**t,i=new Uint16Array(r),a=r;for(let e=0;e<r;e++)i[e]=e;this.samples=new Float32Array(t),this.strataCount=e,this.reset=function(){for(let e=0;e<r;e++)i[e]=e;a=0},this.reshuffle=function(){a=0},this.next=function(){let{samples:r}=this;a>=i.length&&(Dl(i,n),this.reshuffle());let o=i[a++];for(let i=0;i<t;i++)r[i]=(o%e+n())/e,o=Math.floor(o/e);return r}}},kl=class{constructor(e,t,n=Math.random){let r=0;for(let e of t)r+=e;let i=new Float32Array(r),a=[],o=0;for(let r of t){let t=new Ol(e,r,n);t.samples=new Float32Array(i.buffer,o,t.samples.length),o+=t.samples.length*4,a.push(t)}this.samples=i,this.strataCount=e,this.next=function(){for(let e of a)e.next();return i},this.reshuffle=function(){for(let e of a)e.reshuffle()},this.reset=function(){for(let e of a)e.reset()}}},Al=class{constructor(e=0){this.m=2147483648,this.a=1103515245,this.c=12345,this.seed=e}nextInt(){return this.seed=(this.a*this.seed+this.c)%this.m,this.seed}nextFloat(){return this.nextInt()/(this.m-1)}},jl=class extends yn{constructor(e=1,t=1,n=8){super(new Float32Array(1),1,1,K,xn),this.minFilter=H,this.magFilter=H,this.strata=n,this.sampler=null,this.generator=new Al,this.stableNoise=!1,this.random=()=>this.stableNoise?this.generator.nextFloat():Math.random(),this.init(e,t,n)}init(e=this.image.height,t=this.image.width,n=this.strata){let{image:r}=this;if(r.width===t&&r.height===e&&this.sampler!==null)return;let i=new kl(n,Array(e*t).fill(4),this.random);r.width=t,r.height=e,r.data=i.samples,this.sampler=i,this.dispose(),this.next()}next(){this.sampler.next(),this.needsUpdate=!0}reset(){this.sampler.reset(),this.generator.seed=0}};function Ml(e,t=Math.random){for(let n=e.length-1;n>0;n--){let r=~~((t()-1e-6)*n),i=e[n];e[n]=e[r],e[r]=i}}function Nl(e,t){e.fill(0);for(let n=0;n<t;n++)e[n]=1}var Pl=class{constructor(e){this.count=0,this.size=-1,this.sigma=-1,this.radius=-1,this.lookupTable=null,this.score=null,this.binaryPattern=null,this.resize(e),this.setSigma(1.5)}findVoid(){let{score:e,binaryPattern:t}=this,n=1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==0)continue;let a=e[i];a<n&&(n=a,r=i)}return r}findCluster(){let{score:e,binaryPattern:t}=this,n=-1/0,r=-1;for(let i=0,a=t.length;i<a;i++){if(t[i]!==1)continue;let a=e[i];a>n&&(n=a,r=i)}return r}setSigma(e){if(e===this.sigma)return;let t=~~(Math.sqrt(20*e**2)+1),n=2*t+1,r=new Float32Array(n*n),i=e*e;for(let e=-t;e<=t;e++)for(let a=-t;a<=t;a++){let o=(t+a)*n+e+t,s=e*e+a*a;r[o]=Math.E**(-s/(2*i))}this.lookupTable=r,this.sigma=e,this.radius=t}resize(e){this.size!==e&&(this.size=e,this.score=new Float32Array(e*e),this.binaryPattern=new Uint8Array(e*e))}invert(){let{binaryPattern:e,score:t,size:n}=this;t.fill(0);for(let t=0,r=e.length;t<r;t++)if(e[t]===0){let r=~~(t/n),i=t-r*n;this.updateScore(i,r,1),e[t]=1}else e[t]=0}updateScore(e,t,n){let{size:r,score:i,lookupTable:a}=this,o=this.radius,s=2*o+1;for(let c=-o;c<=o;c++)for(let l=-o;l<=o;l++){let u=a[(o+l)*s+c+o],d=e+c;d=d<0?r+d:d%r;let f=t+l;f=f<0?r+f:f%r;let p=f*r+d;i[p]+=n*u}}addPointIndex(e){this.binaryPattern[e]=1;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,1),this.count++}removePointIndex(e){this.binaryPattern[e]=0;let t=this.size,n=~~(e/t),r=e-n*t;this.updateScore(r,n,-1),this.count--}copy(e){this.resize(e.size),this.score.set(e.score),this.binaryPattern.set(e.binaryPattern),this.setSigma(e.sigma),this.count=e.count}},Fl=class{constructor(){this.random=Math.random,this.sigma=1.5,this.size=64,this.majorityPointsRatio=.1,this.samples=new Pl(1),this.savedSamples=new Pl(1)}generate(){let{samples:e,savedSamples:t,sigma:n,majorityPointsRatio:r,size:i}=this;e.resize(i),e.setSigma(n);let a=Math.floor(i*i*r),o=e.binaryPattern;Nl(o,a),Ml(o,this.random);for(let t=0,n=o.length;t<n;t++)o[t]===1&&e.addPointIndex(t);for(;;){let t=e.findCluster();e.removePointIndex(t);let n=e.findVoid();if(t===n){e.addPointIndex(t);break}e.addPointIndex(n)}let s=new Uint32Array(i*i);t.copy(e);let c;for(c=e.count-1;c>=0;){let t=e.findCluster();e.removePointIndex(t),s[t]=c,c--}let l=i*i;for(c=t.count;c<l/2;){let e=t.findVoid();t.addPointIndex(e),s[e]=c,c++}for(t.invert();c<l;){let e=t.findCluster();t.removePointIndex(e),s[e]=c,c++}return{data:s,maxValue:l}}};function Il(e){return e>=3?4:e}function Ll(e){switch(e){case 1:return tn;case 2:return Pt;default:return K}}var Rl=class extends yn{constructor(e=64,t=1){super(new Float32Array(4),1,1,K,xn),this.minFilter=H,this.magFilter=H,this.size=e,this.channels=t,this.update()}update(){let e=this.channels,t=this.size,n=new Fl;n.channels=e,n.size=t;let r=Il(e),i=Ll(r);(this.image.width!==t||i!==this.format)&&(this.image.width=t,this.image.height=t,this.image.data=new Float32Array(t**2*r),this.format=i,this.dispose());let a=this.image.data;for(let t=0,i=e;t<i;t++){let e=n.generate(),i=e.data,o=e.maxValue;for(let e=0,n=i.length;e<n;e++){let n=i[e]/o;a[e*r+t]=n}}this.needsUpdate=!0}},zl=`

	struct PhysicalCamera {

		float focusDistance;
		float anamorphicRatio;
		float bokehSize;
		int apertureBlades;
		float apertureRotation;

	};

`,Bl=`

	struct EquirectHdrInfo {

		sampler2D marginalWeights;
		sampler2D conditionalWeights;
		sampler2D map;

		float totalSum;

	};

`,Vl=`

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

`,Hl=`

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

`,Ul=`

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

`,Wl=`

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
`,Gl=`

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

`,Kl=`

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


`,ql=`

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

`,Jl=`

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

`,Yl=`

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

`,Xl=`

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

`,Zl=`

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
`,Ql=`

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
`,$l=`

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

`,eu=`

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

`,tu=`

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

`,nu=`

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

`,ru=`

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

`,iu=`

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

`,au=`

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

`,ou=`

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

`,su=`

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

`,cu=`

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

`,lu=`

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
`,uu=`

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

`,du=`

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

`,fu=class extends Nc{onBeforeRender(){this.setDefine(`FEATURE_DOF`,this.physicalCamera.bokehSize===0?0:1),this.setDefine(`FEATURE_BACKGROUND_MAP`,+!!this.backgroundMap),this.setDefine(`FEATURE_FOG`,+!!this.materials.features.isUsed(`FOG`))}constructor(e){super({transparent:!0,depthWrite:!1,defines:{FEATURE_MIS:1,FEATURE_RUSSIAN_ROULETTE:1,FEATURE_DOF:1,FEATURE_BACKGROUND_MAP:0,FEATURE_FOG:1,RANDOM_TYPE:2,CAMERA_TYPE:0,DEBUG_MODE:0,ATTR_NORMAL:0,ATTR_TANGENT:1,ATTR_UV:2,ATTR_COLOR:3,MATERIAL_PIXELS:47},uniforms:{resolution:{value:new ot},opacity:{value:1},bounces:{value:10},transmissiveBounces:{value:10},filterGlossyFactor:{value:0},physicalCamera:{value:new Uc},cameraWorldMatrix:{value:new dt},invProjectionMatrix:{value:new dt},bvh:{value:new Vs},attributesArray:{value:new fl},materialIndexAttribute:{value:new zs},materials:{value:new xl},textures:{value:new Tl().texture},lights:{value:new ll},iesProfiles:{value:new Tl(360,180,{type:at,wrapS:nn,wrapT:nn}).texture},environmentIntensity:{value:1},environmentRotation:{value:new dt},envMapInfo:{value:new Jc},backgroundBlur:{value:0},backgroundMap:{value:null},backgroundAlpha:{value:1},backgroundIntensity:{value:1},backgroundRotation:{value:new dt},seed:{value:0},sobolTexture:{value:null},stratifiedTexture:{value:new jl},stratifiedOffsetTexture:{value:new Rl(64,1)}},vertexShader:`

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
				${Ws}
				${Ks}
				${Gs}

				// uniform structs
				${zl}
				${Vl}
				${Bl}
				${Hl}
				${Ul}

				// random
				#if RANDOM_TYPE == 2 	// Stratified List

					${$l}

				#elif RANDOM_TYPE == 1 	// Sobol

					${Ql}
					${Lc}
					${zc}

					#define rand(v) sobol(v)
					#define rand2(v) sobol2(v)
					#define rand3(v) sobol3(v)
					#define rand4(v) sobol4(v)

				#else 					// PCG

				${Ql}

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
				${Xl}
				${ql}
				${Zl}
				${Jl}
				${Yl}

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
				${Kl}
				${Wl}
				${Gl}

				${au}
				${nu}
				${iu}
				${ru}
				${tu}
				${eu}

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

				${uu}
				${su}
				${du}
				${ou}
				${cu}
				${lu}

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

			`}),this.setValues(e)}};function*pu(){let{_renderer:e,_fsQuad:t,_blendQuad:n,_primaryTarget:r,_blendTargets:i,_sobolTarget:a,_subframe:o,alpha:s,material:c}=this,l=new $t,u=new $t,d=n.material,[f,p]=i;for(;;){s?(d.opacity=this._opacityFactor/(this.samples+1),c.blending=0,c.opacity=1):(c.opacity=this._opacityFactor/(this.samples+1),c.blending=1);let[i,m,h,g]=o,_=r.width,v=r.height;c.resolution.set(_*h,v*g),c.sobolTexture=a.texture,c.stratifiedTexture.init(20,c.bounces+c.transmissiveBounces+5),c.stratifiedTexture.next(),c.seed++;let y=this.tiles.x||1,b=this.tiles.y||1,x=y*b,S=Math.ceil(_*h),C=Math.ceil(v*g),w=Math.floor(i*_),T=Math.floor(m*v),E=Math.ceil(S/y),D=Math.ceil(C/b);for(let i=0;i<b;i++)for(let a=0;a<y;a++){let o=e.getRenderTarget(),c=e.autoClear,m=e.getScissorTest();e.getScissor(l),e.getViewport(u);let h=a,g=i;if(!this.stableTiles){let e=this._currentTile%(y*b);h=e%y,g=~~(e/y),this._currentTile=e+1}let _=b-g-1;r.scissor.set(w+h*E,T+_*D,Math.min(E,S-h*E),Math.min(D,C-_*D)),r.viewport.set(w,T,S,C),e.setRenderTarget(r),e.setScissorTest(!0),e.autoClear=!1,t.render(e),e.setViewport(u),e.setScissor(l),e.setScissorTest(m),e.setRenderTarget(o),e.autoClear=c,s&&(d.target1=f.texture,d.target2=r.texture,e.setRenderTarget(p),n.render(e),e.setRenderTarget(o)),this.samples+=1/x,a===y-1&&i===b-1&&(this.samples=Math.round(this.samples)),yield}[f,p]=[p,f]}}var mu=new Wt,hu=class{get material(){return this._fsQuad.material}set material(e){this._fsQuad.material.removeEventListener(`recompilation`,this._compileFunction),e.addEventListener(`recompilation`,this._compileFunction),this._fsQuad.material=e}get target(){return this._alpha?this._blendTargets[1]:this._primaryTarget}set alpha(e){this._alpha!==e&&(e||(this._blendTargets[0].dispose(),this._blendTargets[1].dispose()),this._alpha=e,this.reset())}get alpha(){return this._alpha}get isCompiling(){return!!this._compilePromise}constructor(e){this.camera=null,this.tiles=new ot(3,3),this.stableNoise=!1,this.stableTiles=!0,this.samples=0,this._subframe=new $t(0,0,1,1),this._opacityFactor=1,this._renderer=e,this._alpha=!1,this._fsQuad=new Mc(new fu),this._blendQuad=new Mc(new Pc),this._task=null,this._currentTile=0,this._compilePromise=null,this._sobolTarget=new Vc().generate(e),this._primaryTarget=new Zt(1,1,{format:K,type:xn,magFilter:H,minFilter:H}),this._blendTargets=[new Zt(1,1,{format:K,type:xn,magFilter:H,minFilter:H}),new Zt(1,1,{format:K,type:xn,magFilter:H,minFilter:H})],this._compileFunction=()=>{let e=this.compileMaterial(this._fsQuad._mesh);e.then(()=>{this._compilePromise===e&&(this._compilePromise=null)}),this._compilePromise=e},this.material.addEventListener(`recompilation`,this._compileFunction)}compileMaterial(){return this._renderer.compileAsync(this._fsQuad._mesh)}setCamera(e){let{material:t}=this;t.cameraWorldMatrix.copy(e.matrixWorld),t.invProjectionMatrix.copy(e.projectionMatrixInverse),t.physicalCamera.updateFrom(e);let n=0;e.projectionMatrix.elements[15]>0&&(n=1),e.isEquirectCamera&&(n=2),t.setDefine(`CAMERA_TYPE`,n),this.camera=e}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t),(this._primaryTarget.width!==e||this._primaryTarget.height!==t)&&(this._primaryTarget.setSize(e,t),this._blendTargets[0].setSize(e,t),this._blendTargets[1].setSize(e,t),this.reset())}getSize(e){e.x=this._primaryTarget.width,e.y=this._primaryTarget.height}dispose(){this._primaryTarget.dispose(),this._blendTargets[0].dispose(),this._blendTargets[1].dispose(),this._sobolTarget.dispose(),this._fsQuad.dispose(),this._blendQuad.dispose(),this._task=null}reset(){let{_renderer:e,_primaryTarget:t,_blendTargets:n}=this,r=e.getRenderTarget(),i=e.getClearAlpha();e.getClearColor(mu),e.setRenderTarget(t),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[0]),e.setClearColor(0,0),e.clearColor(),e.setRenderTarget(n[1]),e.setClearColor(0,0),e.clearColor(),e.setClearColor(mu,i),e.setRenderTarget(r),this.samples=0,this._task=null,this.material.stratifiedTexture.stableNoise=this.stableNoise,this.stableNoise&&(this.material.seed=0,this.material.stratifiedTexture.reset())}update(){this.material.onBeforeRender(),this.isCompiling||(this._task||=pu.call(this),this._task.next())}},gu=new ot,_u=new ot,vu=new En,yu=new Wt,bu=class extends yn{constructor(e=512,t=512){super(new Uint16Array(e*t*4),e,t,K,at,303,Bt,nn,St,St),this.generationCallback=null}update(){this.dispose(),this.needsUpdate=!0;let{data:e,width:t,height:n}=this.image;for(let r=0;r<t;r++)for(let i=0;i<n;i++){_u.set(t,n),gu.set(r/t,i/n),gu.x-=.5,gu.y=1-gu.y,vu.theta=gu.x*2*Math.PI,vu.phi=gu.y*Math.PI,vu.radius=1,this.generationCallback(vu,gu,_u,yu);let a=4*(i*t+r);e[a+0]=Tn.toHalfFloat(yu.r),e[a+1]=Tn.toHalfFloat(yu.g),e[a+2]=Tn.toHalfFloat(yu.b),e[a+3]=Tn.toHalfFloat(1)}}copy(e){return super.copy(e),this.generationCallback=e.generationCallback,this}},xu=new U,Su=class extends bu{constructor(e=512){super(e,e),this.topColor=new Wt().set(16777215),this.bottomColor=new Wt().set(0),this.exponent=2,this.generationCallback=(e,t,n,r)=>{xu.setFromSpherical(e);let i=xu.y*.5+.5;r.lerpColors(this.bottomColor,this.topColor,i**this.exponent)}}copy(e){return super.copy(e),this.topColor.copy(e.topColor),this.bottomColor.copy(e.bottomColor),this}},Cu=class extends rn{get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}constructor(e){super({uniforms:{map:{value:null},opacity:{value:1}},vertexShader:`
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
			`}),this.setValues(e)}},wu=class extends rn{constructor(){super({uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:`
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

				${Zl}

				void main() {

					vec3 rayDirection = equirectUvToDirection( vUv );
					rayDirection.x *= flipEnvMap;
					gl_FragColor = textureCube( envMap, rayDirection );

				}`}),this.depthWrite=!1,this.depthTest=!1}},Tu=class{constructor(e){this._renderer=e,this._quad=new Mc(new wu)}generate(e,t=null,n=null){if(!e.isCubeTexture)throw Error(`CubeToEquirectMaterial: Source can only be cube textures.`);let r=e.images[0],i=this._renderer,a=this._quad;t===null&&(t=4*r.height),n===null&&(n=2*r.height);let o=new Zt(t,n,{type:xn,colorSpace:r.colorSpace}),s=r.height,c=Math.log2(s)-2,l=1/s,u=1/(3*Math.max(2**c,112));a.material.defines.CUBEUV_MAX_MIP=`${c}.0`,a.material.defines.CUBEUV_TEXEL_WIDTH=u,a.material.defines.CUBEUV_TEXEL_HEIGHT=l,a.material.uniforms.envMap.value=e,a.material.uniforms.flipEnvMap.value=e.isRenderTargetTexture?1:-1,a.material.needsUpdate=!0;let d=i.getRenderTarget(),f=i.autoClear;i.autoClear=!0,i.setRenderTarget(o),a.render(i),i.setRenderTarget(d),i.autoClear=f;let p=new Uint16Array(t*n*4),m=new Float32Array(t*n*4);i.readRenderTargetPixels(o,0,0,t,n,m),o.dispose();for(let e=0,t=m.length;e<t;e++)p[e]=Tn.toHalfFloat(m[e]);let h=new yn(p,t,n,K,at);return h.minFilter=Dn,h.magFilter=St,h.wrapS=Bt,h.wrapT=Bt,h.mapping=303,h.needsUpdate=!0,h}dispose(){this._quad.dispose()}};function Eu(e){return e.extensions.get(`EXT_float_blend`)}var Du=new ot,Ou=class{get multipleImportanceSampling(){return!!this._pathTracer.material.defines.FEATURE_MIS}set multipleImportanceSampling(e){this._pathTracer.material.setDefine(`FEATURE_MIS`,+!!e)}get transmissiveBounces(){return this._pathTracer.material.transmissiveBounces}set transmissiveBounces(e){this._pathTracer.material.transmissiveBounces=e}get bounces(){return this._pathTracer.material.bounces}set bounces(e){this._pathTracer.material.bounces=e}get filterGlossyFactor(){return this._pathTracer.material.filterGlossyFactor}set filterGlossyFactor(e){this._pathTracer.material.filterGlossyFactor=e}get samples(){return this._pathTracer.samples}get target(){return this._pathTracer.target}get tiles(){return this._pathTracer.tiles}get stableNoise(){return this._pathTracer.stableNoise}set stableNoise(e){this._pathTracer.stableNoise=e}get isCompiling(){return!!this._pathTracer.isCompiling}constructor(e){console.warn(`WebGLPathTracer: This class has been deprecated and will be removed in a future release. Use "WebGPUPathTracer" instead.`),this._renderer=e,this._generator=new kc,this._pathTracer=new hu(e),this._queueReset=!1,this._clock=new Kt,this._compilePromise=null,this._lowResPathTracer=new hu(e),this._lowResPathTracer.tiles.set(1,1),this._quad=new Mc(new Cu({map:null,transparent:!0,blending:0,premultipliedAlpha:e.getContextAttributes().premultipliedAlpha})),this._materials=null,this._previousEnvironment=null,this._previousBackground=null,this._internalBackground=null,this.renderDelay=100,this.minSamples=5,this.fadeDuration=500,this.enablePathTracing=!0,this.pausePathTracing=!1,this.dynamicLowRes=!1,this.lowResScale=.25,this.renderScale=1,this.synchronizeRenderSize=!0,this.rasterizeScene=!0,this.renderToCanvas=!0,this.textureSize=new ot(1024,1024),this.rasterizeSceneCallback=(e,t)=>{this._renderer.render(e,t)},this.renderToCanvasCallback=(e,t,n)=>{let r=t.autoClear;t.autoClear=!1,n.render(t),t.autoClear=r},this.setScene(new un,new At)}setBVHWorker(e){this._generator.setBVHWorker(e)}setScene(e,t,n={}){e.updateMatrixWorld(!0),t.updateMatrixWorld();let r=this._generator;if(r.setObjects(e),this._buildAsync)return r.generateAsync(n.onProgress).then(n=>this._updateFromResults(e,t,n));{let n=r.generate();return this._updateFromResults(e,t,n)}}setSceneAsync(...e){this._buildAsync=!0;let t=this.setScene(...e);return this._buildAsync=!1,t}setCamera(e){this.camera=e,this.updateCamera()}updateCamera(){let e=this.camera;e.updateMatrixWorld(),this._pathTracer.setCamera(e),this._lowResPathTracer.setCamera(e),this.reset()}updateMaterials(){let e=this._pathTracer.material,t=this._renderer,n=this._materials,r=this.textureSize,i=_l(n);e.textures.setTextures(t,i,r.x,r.y),e.materials.updateFrom(n,i),this.reset()}updateLights(){let e=this.scene,t=this._renderer,n=this._pathTracer.material,r=vl(e),i=gl(r);n.lights.updateFrom(r,i),n.iesProfiles.setTextures(t,i),this.reset()}updateEnvironment(){let e=this.scene,t=this._pathTracer.material;if(this._internalBackground&&=(this._internalBackground.dispose(),null),t.backgroundBlur=e.backgroundBlurriness,t.backgroundIntensity=e.backgroundIntensity??1,t.backgroundRotation.makeRotationFromEuler(e.backgroundRotation).invert(),e.background===null)t.backgroundMap=null,t.backgroundAlpha=0;else if(e.background.isColor){this._colorBackground=this._colorBackground||new Su(16);let n=this._colorBackground;n.topColor.equals(e.background)||(n.topColor.set(e.background),n.bottomColor.set(e.background),n.update()),t.backgroundMap=n,t.backgroundAlpha=1}else if(e.background.isCubeTexture){if(e.background!==this._previousBackground){let n=new Tu(this._renderer).generate(e.background);this._internalBackground=n,t.backgroundMap=n,t.backgroundAlpha=1}}else t.backgroundMap=e.background,t.backgroundAlpha=1;if(t.environmentIntensity=e.environment===null?0:e.environmentIntensity??1,t.environmentRotation.makeRotationFromEuler(e.environmentRotation).invert(),this._previousEnvironment!==e.environment&&e.environment!==null){if(e.environment.isCubeTexture){let n=new Tu(this._renderer).generate(e.environment);t.envMapInfo.updateFrom(n)}else t.envMapInfo.updateFrom(e.environment)}this._previousEnvironment=e.environment,this._previousBackground=e.background,this.reset()}_updateFromResults(e,t,n){let{materials:r,geometry:i,bvh:a,bvhChanged:o,needsMaterialIndexUpdate:s}=n;this._materials=r;let c=this._pathTracer.material;return o&&(c.bvh.updateFrom(a),c.attributesArray.updateFrom(i.attributes.normal,i.attributes.tangent,i.attributes.uv,i.attributes.color)),s&&c.materialIndexAttribute.updateFrom(i.attributes.materialIndex),this._previousScene=e,this.scene=e,this.camera=t,this.updateCamera(),this.updateMaterials(),this.updateEnvironment(),this.updateLights(),n}renderSample(){let e=this._lowResPathTracer,t=this._pathTracer,n=this._renderer,r=this._clock,i=this._quad;this._updateScale(),this._queueReset&&(t.reset(),e.reset(),this._queueReset=!1,i.material.opacity=0,r.start());let a=r.getDelta()*1e3,o=r.getElapsedTime()*1e3;if(!this.pausePathTracing&&this.enablePathTracing&&this.renderDelay<=o&&!this.isCompiling&&t.update(),t.alpha=t.material.backgroundAlpha!==1||!Eu(n),e.alpha=t.alpha,this.renderToCanvas){let n=this._renderer,r=this.minSamples;if(o>=this.renderDelay&&this.samples>=this.minSamples&&(this.fadeDuration===0?i.material.opacity=1:i.material.opacity=Math.min(i.material.opacity+a/this.fadeDuration,1)),!this.enablePathTracing||this.samples<r||i.material.opacity<1){if(this.dynamicLowRes&&!this.isCompiling){e.samples<1&&(e.material=t.material,e.update());let r=i.material.opacity;i.material.opacity=1-i.material.opacity,i.material.map=e.target.texture,i.render(n),i.material.opacity=r}(!this.dynamicLowRes&&this.rasterizeScene||this.dynamicLowRes&&this.isCompiling)&&this.rasterizeSceneCallback(this.scene,this.camera)}this.enablePathTracing&&i.material.opacity>0&&(i.material.opacity<1&&(i.material.blending=this.dynamicLowRes?2:1),i.material.map=t.target.texture,this.renderToCanvasCallback(t.target,n,i),i.material.blending=0)}}reset(){this._queueReset=!0,this._pathTracer.samples=0}dispose(){this._quad.dispose(),this._quad.material.dispose(),this._pathTracer.dispose()}_updateScale(){if(this.synchronizeRenderSize){this._renderer.getDrawingBufferSize(Du);let e=Math.floor(this.renderScale*Du.x),t=Math.floor(this.renderScale*Du.y);if(this._pathTracer.getSize(Du),Du.x!==e||Du.y!==t){let n=this.lowResScale;this._pathTracer.setSize(e,t),this._lowResPathTracer.setSize(Math.floor(e*n),Math.floor(t*n))}}}getRenderTime(){return this._clock.getElapsedTime()*1e3}},ku=class extends un{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new en;e.deleteAttribute(`uv`);let t=new dn({side:1}),n=new dn,r=new Vt(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new W(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Qt(e,n,6),o=new kt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new W(e,Au(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new W(e,Au(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new W(e,Au(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new W(e,Au(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new W(e,Au(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new W(e,Au(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Au(e){return new ut({color:0,emissive:16777215,emissiveIntensity:e})}function ju(e=typeof window>`u`?void 0:window){return e?.matchMedia?!e.matchMedia(`(pointer: coarse)`).matches&&(e.innerWidth??0)>700:!1}function Mu(e){let t=new yt(16777215,9075814,1.2),n=new Ft(16774890,1.15);n.position.set(3e3,6e3,5e3);let r=new Ft(15265791,.45);return r.position.set(-4e3,2500,-3e3),e&&(n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.radius=6,n.shadow.bias=-4e-4,n.shadow.normalBias=2),{sky:t,sun:n,fill:r}}function Nu(e,t){if(!e.castShadow||t.isEmpty())return;let n=t.getCenter(new U),r=t.getSize(new U),i=Math.max(r.x,r.y,r.z)*.75+600;e.target.position.copy(n),e.position.copy(n).add(new U(.38,.75,.55).normalize().multiplyScalar(i*3));let a=e.shadow.camera;a.left=-i,a.right=i,a.top=i,a.bottom=-i,a.near=10,a.far=i*6,a.updateProjectionMatrix(),e.target.updateMatrixWorld()}function Pu(e){e.traverse(e=>{if(!(e instanceof W))return;let t=Array.isArray(e.material)?e.material[0]:e.material,n=t instanceof dn&&!t.transparent;e.castShadow=n&&!e.userData.floor,e.receiveShadow=n||!!e.userData.floor})}function Fu(e){return e===`dark`?14015456:2832962}function Iu(e,t){return e===`dark`?{floor:t?2896440:null,gridMajor:5660778,gridMinor:3949644}:{floor:t?15328732:null,gridMajor:13222582,gridMinor:14538700}}var Lu=null;function Ru(){if(Lu)return Lu;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createRadialGradient(128,128,40,128,128,128);return n.addColorStop(0,`#ffffff`),n.addColorStop(.6,`#ffffff`),n.addColorStop(1,`#000000`),t.fillStyle=n,t.fillRect(0,0,256,256),Lu=new ln(e),Lu}var zu={sky:.35,sun:1.5,fill:.3,room:.5},Bu=new WeakMap;function Vu(e){let t=Bu.get(e);if(t===void 0){try{let n=new sn(e),r=new ku;t=n.fromScene(r,.04),r.dispose(),n.dispose()}catch{t=null}Bu.set(e,t)}return t?.texture??null}function Hu(e){Bu.get(e)?.dispose(),Bu.delete(e)}function Uu(e,t,n){let r=n.children.find(e=>e instanceof yt),[i,a]=n.children.filter(e=>e instanceof Ft),o=Mu(!1),s=e?Vu(t):null,c=e&&s!==null;r&&(r.intensity=c?zu.sky:o.sky.intensity),i&&(i.intensity=c?zu.sun:o.sun.intensity),a&&(a.intensity=c?zu.fill:o.fill.intensity),n.environment=s,n.environmentIntensity=zu.room,t.toneMapping=e?7:0}var Wu=256,Gu=128;function Ku(){let e=new Float32Array(Wu*Gu*4),t=[{to:new U(.45,.55,.7).normalize(),size:.42,light:[3.6,3.35,3]},{to:new U(-.75,.35,-.55).normalize(),size:.3,light:[1.1,1.3,1.6]}],n=new U;for(let r=0;r<Gu;r++){let i=((r+.5)/Gu-.5)*Math.PI;for(let a=0;a<Wu;a++){let o=((a+.5)/Wu-.5)*Math.PI*2;n.set(Math.cos(i)*Math.cos(o),Math.sin(i),Math.cos(i)*Math.sin(o));let s=n.y,c=s<0?[.34+.3*(1+s),.3+.3*(1+s),.26+.3*(1+s)]:[.66+.24*s,.65+.25*s,.63+.29*s];for(let e of t){let t=Math.acos(Math.min(1,n.dot(e.to))),r=Math.max(0,Math.min(1,(e.size-t)/.12));for(let t=0;t<3;t++)c[t]=c[t]+e.light[t]*r}e.set([c[0],c[1],c[2],1],(r*Wu+a)*4)}}let r=new yn(e,Wu,Gu,K,xn);return r.mapping=303,r.wrapS=Bt,r.magFilter=r.minFilter=St,r.needsUpdate=!0,r}var Z=kn(),qu=1600,Ju=1e3,Yu=250;function Xu(e){let t=new un;e.updateWorldMatrix(!0,!0);let n=new Map;return e.traverseVisible(e=>{if(!(e instanceof W))return;let r=[e.material].flat();if(r.every(e=>e.transparent&&e.opacity===0))return;let i=r.map(e=>{let t=n.get(e);if(!t){if(t=e,e instanceof dn&&e.emissiveIntensity>0&&!e.emissive.equals(new Wt(0,0,0))){let n=e.clone();n.emissive.set(0),t=n}e.transparent&&e instanceof dn&&!e.alphaMap&&(t=new pt({color:16777215,transmission:1,roughness:.02,ior:1.5,thickness:6})),n.set(e,t)}return t}),a=new W(e.geometry,Array.isArray(e.material)?i:i[0]);a.matrixAutoUpdate=!1,a.matrix.copy(e.matrixWorld),a.matrixWorld.copy(e.matrixWorld),t.add(a)}),t.environment=Ku(),t.background=new Wt(16052716),t}function Zu(e){let t=(0,Y.useRef)(null);j(t,e.onClose);let n=(0,Y.useRef)(null),[r,i]=(0,Y.useState)(0),[a,o]=(0,Y.useState)(null),s=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{let t;try{t=new pn({antialias:!1,preserveDrawingBuffer:!0,powerPreference:`high-performance`})}catch{o(`This computer's graphics can't make a render.`);return}t.setPixelRatio(1),t.setSize(qu,Ju,!1),t.toneMapping=4,t.domElement.className=`render-picture`,n.current.appendChild(t.domElement),s.current=t.domElement;let r=Xu(e.content),a=e.camera.clone();a.aspect=qu/Ju,a.updateProjectionMatrix();let c=new Ou(t);c.renderScale=1,c.tiles.set(2,2),c.minSamples=1,c.bounces=6,c.filterGlossyFactor=.5,c.textureSize.set(1024,1024),c.setScene(r,a);let l=0,u=()=>{c.samples<Yu&&(c.renderSample(),i(Math.floor(c.samples)),l=requestAnimationFrame(u))};u();let d=vt(`Render`,t,null,{stop:()=>{cancelAnimationFrame(l),l=0},redraw:()=>{l||u()}});return()=>{cancelAnimationFrame(l),d.release(),c.dispose(),t.dispose(),t.forceContextLoss(),t.domElement.remove()}},[e.content,e.camera]),(0,Z.jsx)(`div`,{className:`modal-back`,onPointerDown:t=>t.target===t.currentTarget&&e.onClose(),children:(0,Z.jsxs)(`div`,{ref:t,tabIndex:-1,"aria-modal":`true`,className:`modal render`,role:`dialog`,"aria-label":`Render`,children:[(0,Z.jsxs)(`div`,{className:`render-head`,children:[(0,Z.jsx)(`strong`,{children:`Render`}),(0,Z.jsx)(`span`,{className:`muted`,children:a??(r>=Yu?`Done`:`Clearing up… ${Math.round(r/Yu*100)}%`)}),(0,Z.jsx)(`span`,{className:`grow`}),(0,Z.jsx)(`button`,{onClick:()=>{s.current?.toBlob(e=>{if(!e)return;let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=`CabinetCAD render.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)},`image/png`)},disabled:r<20,children:`Save picture`}),(0,Z.jsx)(`button`,{onClick:e.onClose,children:`Close`})]}),(0,Z.jsx)(`div`,{ref:n,className:`render-host`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Real light on the cabinets you drew, from where the 3D view is looking. The first time it can take half a minute to start; then it clears up over a minute or two. Turn the 3D view and press Render again for another angle. Colors on screen are close, not exact.`})]})})}function Qu(e,t){let n=t=>{let n=new Lt;return e.updateMatrixWorld(!0),e.traverse(e=>{e.userData[t]&&e.isMesh&&n.expandByObject(e)}),n.isEmpty()?null:n},r=t?[`designId`,`cabinetId`]:[`cabinetId`,`designId`];for(let e of r){let t=n(e);if(t)return{box:t,what:e===`designId`?`shapes`:`cabinets`}}return null}var $u=.8;function ed(e,t,n,r={}){let i=t.getCenter(new U),a=Math.max(t.getSize(new U).length()/2,r.minRadius??200),o=new U(i.x,Math.max(i.y,r.minTargetHeight??0),i.z),s=n.clone().normalize(),c=e.clone(),l=c.fov*Math.PI/180,u=2*Math.atan(Math.tan(l/2)*(c.aspect||1)),d=e=>{c.position.copy(o).addScaledVector(s,e),c.lookAt(o),c.updateMatrixWorld()},f=[];for(let e of[t.min.x,t.max.x])for(let n of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])f.push(new U(e,n,r));let p=()=>Math.max(...f.map(e=>{let t=e.clone().project(c);return Math.max(Math.abs(t.x),Math.abs(t.y))})),m=a/Math.sin(Math.min(l,u)/2)*1.05,h=!r.alwaysFill&&t.getSize(new U).length()/2<a;d(m);for(let e=0;e<6&&!h;e++){let e=p();if(!(e>.05)||Math.abs(e-$u)<.03)break;m*=Math.min(1.6,Math.max(.5,e/$u)),d(m)}return{position:c.position.clone(),target:o}}var td=1e4,nd=[0,2,1];function rd(e,t,n,r){let i=e.positions.length/3,a=new Int32Array(i),o=new Map;for(let t=0;t<i;t++){let n=`${Math.round(e.positions[t*3]*td)},${Math.round(e.positions[t*3+1]*td)},${Math.round(e.positions[t*3+2]*td)}`,r=o.get(n);r===void 0&&o.set(n,r=o.size),a[t]=r}let s=o.size,c=Math.cos(Math.PI/180*r),l=[],u=new Map,d=n?n.length:e.triangles.length/3,f=[0,0,0],p=[0,0,0];for(let r=0;r<d;r++){let i=n?n[r]:r;for(let t=0;t<3;t++)f[t]=a[e.triangles[i*3+nd[t]]],p[t]=(i*3+t)*3;if(f[0]===f[1]||f[1]===f[2]||f[2]===f[0])continue;let o=t[p[0]],d=t[p[0]+1],m=t[p[0]+2],h=t[p[1]],g=t[p[1]+1],_=t[p[1]+2],v=t[p[2]],y=t[p[2]+1],b=t[p[2]+2],x=v-h,S=y-g,C=b-_,w=o-h,T=d-g,E=m-_,D=S*E-C*T,O=C*w-x*E,k=x*T-S*w,A=D*D+O*O+k*k;if(A>0){let e=1/Math.sqrt(A);D*=e,O*=e,k*=e}else D=O=k=0;for(let e=0;e<3;e++){let n=(e+1)%3,r=f[e]*s+f[n],i=f[n]*s+f[e],a=u.get(i);a?(D*a.nx+O*a.ny+k*a.nz<=c&&l.push(t[p[e]],t[p[e]+1],t[p[e]+2],t[p[n]],t[p[n]+1],t[p[n]+2]),u.set(i,null)):u.has(r)||u.set(r,{i0:p[e],i1:p[n],nx:D,ny:O,nz:k})}}for(let e of u.values())e&&l.push(t[e.i0],t[e.i0+1],t[e.i0+2],t[e.i1],t[e.i1+1],t[e.i1+2]);return new Float32Array(l)}var id=new WeakMap;function ad(e){let t=e.triangles.length/3,n=new Float32Array(t*9);for(let r=0;r<t;r++)[0,2,1].forEach((t,i)=>{let a=e.triangles[r*3+t];n[(r*3+i)*3]=e.positions[a*3],n[(r*3+i)*3+1]=e.positions[a*3+2],n[(r*3+i)*3+2]=e.positions[a*3+1]});let r=new zt;return r.setAttribute(`position`,new _n(n,3)),r.computeVertexNormals(),r.computeBoundingSphere(),{position:r.getAttribute(`position`),normal:r.getAttribute(`normal`),sphere:r.boundingSphere,edges:null}}function od(e){let t=new zt;return t.setAttribute(`position`,e.position),t.setAttribute(`normal`,e.normal),t.boundingSphere=e.sphere.clone(),t}function sd(e,t){let n=id.get(e);n||id.set(e,n=ad(e));let r=od(n);if(!t)return{surface:r,edges:null};n.edges??=new _n(rd(e,n.position.array,null,20),3);let i=new zt;return i.setAttribute(`position`,n.edges),{surface:r,edges:i}}function cd(e,t,n,r,i){let a=sd(e,!!i),o=new W(a.surface,r);o.userData.solid=e,o.position.y=n;let s=new st;if(s.position.set(t.start.x,0,t.start.y),s.rotation.y=Math.atan2(-t.dir.y,t.dir.x),s.add(o),i){let e=new mt(a.edges,i);e.position.y=n,e.raycast=()=>{},s.add(e)}return s}var ld=.74,ud=.28;function dd(e,t){if(!e.build)return null;let n=e.steps[0],r=t?.get(e.build.materialId)?.thickness;return!r||!n||n.kind!==`block`||n.round||n.poly||n.sweep||e.steps.some(e=>e.kind!==`block`)||n.width<=2*r||n.depth<=2*r||n.height<=2*r?null:Mn(n.width,n.depth,n.height,r,e.build.open)}function fd(e){let t=e.clone();return t instanceof dn&&(t.color=t.color.clone().multiplyScalar(ld),t.map=null),t}function pd(e,t,n,r,i){let a=md(t),o=[];for(let t of e){let e=new U(t.x1-t.x0,t.z1-t.z0,t.y1-t.y0),s=new en(e.x,e.y,e.z),c=e.x<=e.y&&e.x<=e.z?0:e.y<=e.z?1:2,l=[0,1,2,3,4,5].map(e=>Math.floor(e/2)===c?n:r),u=new W(s,l);if(u.position.set(a.x+(t.x0+t.x1)/2,a.y+(t.z0+t.z1)/2,a.z+(t.y0+t.y1)/2),u.userData.panel=t.face,u.raycast=()=>{},o.push(u),i){let e=new mt(new Cn(s),i);e.position.copy(u.position),e.raycast=()=>{},o.push(e)}}return o}function md(e){let t=[1/0,1/0,1/0];for(let n=0;n<e.positions.length;n+=3)for(let r=0;r<3;r++)t[r]=Math.min(t[r],e.positions[n+r]);return new U(t[0],t[2],t[1])}function hd(e){for(let t of e.children)t instanceof W&&t.userData.solid&&(t.material=gd),t instanceof mt&&(t.visible=!1)}var gd=new Ot({colorWrite:!1,depthWrite:!1});function _d(e){let t=e.clone();return t.transparent=!0,t.opacity=ud,t.depthWrite=!1,t}function vd(e){let t=new Map,n=e=>t.get(e)??(t.set(e,_d(e)),t.get(e));e.traverse(e=>{e instanceof W&&(e.raycast=()=>{},e.castShadow=!1,e.material!==gd&&(e.material=Array.isArray(e.material)?e.material.map(n):n(e.material)))})}function yd(e,t,n,r,i=!1){return!e||t===`push`&&!i||t===`select`&&n===r}function bd(e){let t=t=>{t.preventDefault(),e.onMenu({x:t.clientX,y:t.clientY})};return(0,Z.jsxs)(`button`,{className:`shape-name-tag`,title:`${e.name}: ${e.touch?`tap`:`right-click`} for its menu`,onContextMenu:t,onClick:e.touch?t:void 0,children:[(0,Z.jsx)(`strong`,{children:e.name}),(0,Z.jsx)(`span`,{className:`muted`,children:e.touch?`tap for its menu`:`right-click › Enter dimensions`})]})}function xd(e,t){(0,Y.useEffect)(()=>{let n=e.current,r=t?n?.querySelector(`.sketch-status`):null;if(!n||!r||typeof ResizeObserver>`u`)return;let i=()=>{n.style.setProperty(`--status-h`,`${r.offsetHeight}px`),n.style.setProperty(`--room-h`,`${n.clientHeight}px`)},a=new ResizeObserver(i);return a.observe(r),a.observe(n),i(),()=>{a.disconnect(),n.style.removeProperty(`--status-h`),n.style.removeProperty(`--room-h`)}},[e,t])}function Sd(e){return e.holes===`shaped`?`This face has a round or shaped opening in it. Draw on it (Rectangle) to push or pull part of it.`:e.holes?.length?{holes:[...e.holes]}:{}}var Cd=e=>Mr(e.axis,e.side);function wd(e){let t=e.design,[n,r]=(0,Y.useState)(25.4),[i,a]=(0,Y.useState)(!0),[o,s]=(0,Y.useState)(null),[c,l]=(0,Y.useState)({across:0,up:0,width:101.6,height:101.6}),u={roomId:e.roomId,designId:t.id},d=t.steps[0]?.kind===`block`&&!t.steps[0].sweep?t.steps[0]:null,f=(t,n,r)=>(0,Z.jsx)(p,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),m=e.face,h=m?m.rect.u1-m.rect.u0:0,g=m?m.rect.v1-m.rect.v0:0,_=t=>{if(!m)return;let r=i?m.rect:{u0:m.rect.u0+c.across,v0:m.rect.v0+c.up,u1:m.rect.u0+c.across+c.width,v1:m.rect.v0+c.up+c.height},a=i?Sd(m):{};if(typeof a==`string`)return s(a);e.run({name:`design.push`,inputs:{...u,axis:m.axis,side:m.side,at:m.at,rect:r,by:t*n,...a}}),e.onPushed()};return(0,Z.jsxs)(`div`,{className:`shape-card design-card`,role:`dialog`,"aria-label":t.name,children:[(0,Z.jsxs)(`div`,{className:`shape-card-head`,children:[(0,Z.jsx)(`strong`,{children:t.name}),(0,Z.jsx)(`span`,{className:`grow`}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,children:`Close`})]}),m?(0,Z.jsxs)(`div`,{className:`design-push`,children:[(0,Z.jsxs)(`div`,{children:[`The `,(0,Z.jsx)(`strong`,{children:Cd(m)}),` is picked`]}),(0,Z.jsxs)(`label`,{className:`field inline`,children:[(0,Z.jsx)(`input`,{type:`checkbox`,checked:i,onChange:e=>a(e.target.checked)}),(0,Z.jsx)(`span`,{children:`The whole face`})]}),o&&(0,Z.jsx)(`p`,{className:`muted small`,children:o}),!i&&(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[f(`Across from its left`,c.across,e=>l({...c,across:e})),f(`Up from its bottom`,c.up,e=>l({...c,up:e})),f(`Width`,c.width,e=>l({...c,width:Math.min(e,h)})),f(`Height`,c.height,e=>l({...c,height:Math.min(e,g)}))]}),f(`How far`,n,r),(0,Z.jsxs)(`div`,{className:`modal-buttons`,children:[(0,Z.jsx)(`button`,{onClick:()=>_(1),children:`Push out`}),(0,Z.jsx)(`button`,{onClick:()=>_(-1),children:`Pull in`})]})]}):(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face of it in 3D to push it out or pull it in.`}),d&&(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{children:`Size`}),(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[f(`Width`,d.width,t=>e.run({name:`design.setStep`,inputs:{...u,step:0,width:t}})),f(`Depth`,d.depth,t=>e.run({name:`design.setStep`,inputs:{...u,step:0,depth:t}})),f(`Height`,d.height,t=>e.run({name:`design.setStep`,inputs:{...u,step:0,height:t}}))]})]}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsxs)(`summary`,{children:[`Steps (`,t.steps.length,`)`]}),(0,Z.jsx)(`ol`,{className:`design-steps`,children:t.steps.map((t,n)=>(0,Z.jsxs)(`li`,{children:[gr(t),t.kind===`push`&&(0,Z.jsx)(`span`,{className:`step-edit`,children:f(`Change to`,Math.abs(t.by),r=>e.run({name:`design.setStep`,inputs:{...u,step:n,by:Math.sign(t.by)*r}}))})]},n))}),t.steps.length>1&&(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.run({name:`design.dropStep`,inputs:u}),children:`Take off the last step`})]}),(0,Z.jsxs)(`details`,{children:[(0,Z.jsx)(`summary`,{children:`Where it stands`}),(0,Z.jsxs)(`div`,{className:`shape-sizes`,children:[f(`From wall 1's left end`,t.at.x,t=>e.run({name:`design.move`,inputs:{...u,x:t}})),f(`Out into the room`,t.at.y,t=>e.run({name:`design.move`,inputs:{...u,y:t}})),f(`Up off the floor`,t.at.z??0,t=>e.run({name:`design.move`,inputs:{...u,z:t}})),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Turned (degrees)`}),(0,Z.jsx)(`input`,{type:`number`,defaultValue:t.at.angle,onBlur:n=>Number.isFinite(Number(n.target.value))&&Number(n.target.value)!==t.at.angle&&e.run({name:`design.move`,inputs:{...u,angle:Number(n.target.value)}})},t.at.angle)]})]})]}),(0,Z.jsxs)(`button`,{className:`link danger`,onClick:()=>e.run({name:`design.remove`,inputs:u}),children:[`Remove `,t.name]})]})}var Td=ei(1/16);ei(1/2);function Ed(e){if(e.shape===`line`){let t=[...kr(e.pts??[e.a],!!e.b),...e.hover&&!e.b?[e.hover]:[]];return{u0:Math.min(...t.map(e=>e.u)),v0:Math.min(...t.map(e=>e.v)),u1:Math.max(...t.map(e=>e.u)),v1:Math.max(...t.map(e=>e.v))}}if(e.shape===`circle`)return Yn(e.a,e.sized?.u?e.sized.u/2:Gn(e.a,e.b??e.hover??e.a,Td));let t=e.b??e.hover??e.a;if(e.center){let n=e.sized?.u?e.sized.u/2:Math.abs(t.u-e.a.u),r=e.sized?.v?e.sized.v/2:Math.abs(t.v-e.a.v);return{u0:e.a.u-n,v0:e.a.v-r,u1:e.a.u+n,v1:e.a.v+r}}return e.sized?.u||e.sized?.v?ir(e.a,e.sized.u??Math.abs(t.u-e.a.u),e.sized.v??Math.abs(t.v-e.a.v),t):mr(e.a,t)}function Dd(e){let[t,n]=(0,Y.useState)({width:ei(12),height:ei(12)}),[r,i]=(0,Y.useState)(ei(1)),[a,o]=(0,Y.useState)(ei(30)),s=(t,n,r)=>(0,Z.jsx)(p,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),c=e.draft,l=c?.target,u=l?.kind===`face`?e.designs.find(e=>e.id===l.designId):void 0,d=l?.kind===`face`?`${u?.name??`the shape`}'s ${Mr(l.face.axis,l.face.side)}`:`the floor`;if(!c)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face of a shape for the first corner, or click the floor to start a new box. Then click the other corner or just type the size (12,6 Enter), then how far (1 Enter out, -1 in; on the floor, the height). It snaps to the edges and to 1/16".`});if(!c.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Rectangle on `,d]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click the other corner, or type its size:`}),s(l?.kind===`floor`?`Width (along wall 1)`:`Width`,t.width,e=>n({...t,width:e})),s(l?.kind===`floor`?`Depth (out into the room)`:`Height`,t.height,e=>n({...t,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...c,hover:null,...Od(kd(ir(c.a,t.width,t.height,c.hover),l?.kind===`face`?l.face.rect:null))}),children:`Use this size`}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});let f=Ed(c);if(l?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A new box on the floor`}),s(`Width (along wall 1)`,f.u1-f.u0,t=>e.setDraft({...c,b:{u:f.u0+t,v:f.v1},a:{u:f.u0,v:f.v0}})),s(`Depth (out into the room)`,f.v1-f.v0,t=>e.setDraft({...c,b:{u:f.u1,v:f.v0+t},a:{u:f.u0,v:f.v0}})),s(`Height`,a,o),(0,Z.jsx)(`button`,{className:`primary`,disabled:f.u1-f.u0<1||f.v1-f.v0<1,onClick:()=>{e.onAddAt(f.u0,f.v0,f.u1-f.u0,f.v1-f.v0,a),e.setDraft(null)},children:`Make it a box`}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]});if(l?.kind!==`face`||!u)return null;let m=l.face.rect,h=zr(f,m),g=(t,n)=>{let r=q({...h,[t]:n},m,t===`width`||t===`height`?`size`:`place`);e.setDraft({...c,a:{u:r.u0,v:r.v0},b:{u:r.u1,v:r.v1}})},_=Ad[l.face.axis],v=f.u1-f.u0<1||f.v1-f.v0<1,y=t=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:u.id,axis:l.face.axis,side:l.face.side,at:l.face.at,rect:f,by:t*r}}),e.setDraft(null),e.onPushed(u.id)};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Rectangle on `,d]}),s(_.across,h.across,e=>g(`across`,e)),s(_.up,h.up,e=>g(`up`,e)),s(_.width,h.width,e=>g(`width`,e)),s(_.height,h.height,e=>g(`height`,e)),s(`How far`,r,i),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{disabled:v,onClick:()=>y(1),children:`Push out`}),(0,Z.jsx)(`button`,{disabled:v,onClick:()=>y(-1),children:`Pull in`})]}),(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`})]})}function Od(e){return{a:{u:e.u0,v:e.v0},b:{u:e.u1,v:e.v1}}}function kd(e,t){return t?{u0:Math.max(t.u0,e.u0),v0:Math.max(t.v0,e.v0),u1:Math.min(t.u1,e.u1),v1:Math.min(t.v1,e.v1)}:e}var Ad={y:{across:`From its left edge`,up:`From its bottom edge`,width:`Width`,height:`Height`},z:{across:`From its left edge`,up:`From its back edge`,width:`Width`,height:`Depth`},x:{across:`From its back edge`,up:`From its bottom edge`,width:`Depth`,height:`Height`}};function jd(e){let[t,n]=(0,Y.useState)(ei(2)),[r,i]=(0,Y.useState)(ei(1/2)),[a,o]=(0,Y.useState)(ei(30)),s=(t,n,r)=>(0,Z.jsx)(p,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),c=e.draft,l=c?.target,u=l?.kind===`face`?e.designs.find(e=>e.id===l.designId):void 0,d=l?.kind===`face`?`${u?.name??`the shape`}'s ${Mr(l.face.axis,l.face.side)}`:`the floor`,f=(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!c)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a face for the center (it snaps to the middle and the edges), or the floor for a cylinder. Then click the edge or type the diameter (2 Enter), then how far (1/2 Enter out, -1/2 in).`});let m=Ed(c),h=m.u1-m.u0,g={u:(m.u0+m.u1)/2,v:(m.v0+m.v1)/2},_=t=>e.setDraft({...c,a:g,b:{u:g.u+t/2,v:g.v},hover:null});if(!c.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Circle on `,d]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click its edge, or type the diameter:`}),s(`Diameter`,t,n),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>_(t),children:`Use this size`}),f]});if(l?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A cylinder on the floor`}),s(`Diameter`,h,_),s(`Height`,a,o),(0,Z.jsx)(`button`,{className:`primary`,disabled:h<1,onClick:()=>{e.onAddAt(m.u0,m.v0,h,h,a,!0),e.setDraft(null)},children:`Make it a cylinder`}),f]});if(l?.kind!==`face`||!u)return null;let v=l.face.rect,y=l.face.axis===`z`?[`Center from its left edge`,`Center from its back edge`]:l.face.axis===`x`?[`Center from its back edge`,`Center from its bottom edge`]:[`Center from its left edge`,`Center from its bottom edge`],b=(t,n)=>e.setDraft({...c,a:{u:t,v:n},b:{u:t+h/2,v:n}}),x=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:u.id,axis:l.face.axis,side:l.face.side,at:l.face.at,rect:Yn(g,h/2),by:t,round:!0,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(u.id)},S=yr(Or(u.steps)),C=S?2*Math.max(S.x1-S.x0,S.y1-S.y0,S.z1-S.z0):ei(100);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Circle on `,d]}),s(y[0],g.u-v.u0,e=>b(v.u0+e,g.v)),s(y[1],g.v-v.v0,e=>b(g.u,v.v0+e)),s(`Diameter`,h,_),s(`How far`,r,i),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{disabled:h<1,onClick:()=>x(r),children:`Push out`}),(0,Z.jsx)(`button`,{disabled:h<1,onClick:()=>x(-r),children:`Pull in`})]}),(0,Z.jsx)(`button`,{disabled:h<1,onClick:()=>x(-C,!0),title:`A hole right through, however thick it is`,children:`Hole right through`}),f]})}function Md(e){let[t,n]=(0,Y.useState)(ei(1)),[r,i]=(0,Y.useState)(ei(30)),a=(t,n,r)=>(0,Z.jsx)(p,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),o=e.draft,s=o?.target,c=s?.kind===`face`?e.designs.find(e=>e.id===s.designId):void 0,l=s?.kind===`face`?`${c?.name??`the shape`}'s ${Mr(s.face.axis,s.face.side)}`:`the floor`,u=(0,Z.jsx)(`button`,{className:`link`,onClick:()=>e.setDraft(null),children:`Start over`});if(!o)return(0,Z.jsx)(`p`,{className:`muted small`,children:`Click point to point on a face (or the floor). Lines go square on their own near square; the arrow keys lock them (→ red, ← green, ↑ blue). Type a length and Enter for an exact one. Click the first point, or Enter, to close the shape.`});let d=o.pts??[o.a];if(!o.b)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Lines on `,l]}),(0,Z.jsxs)(`p`,{className:`muted small`,children:[d.length,` point`,d.length===1?``:`s`,`. `,d.length>=3?`Click the first point (or Enter) to close the shape.`:`Keep clicking; type a length and Enter for an exact one.`,o.lock?` Locked square (an arrow key again lets go).`:``]}),d.length>=3&&(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.setDraft({...o,b:d[0],hover:null}),children:`Close the shape`}),(0,Z.jsx)(`button`,{disabled:d.length<2,onClick:()=>e.setDraft({...o,pts:d.slice(0,-1)}),children:`Take back the last point`}),u]});if(s?.kind===`floor`)return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`A `,d.length,`-sided shape on the floor`]}),a(`Height`,r,i),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>{e.onAddShape(d,r),e.setDraft(null)},children:`Make it a shape`}),u]});if(s?.kind!==`face`||!c)return null;let f=(t,n=!1)=>{e.run({name:`design.push`,inputs:{roomId:e.roomId,designId:c.id,axis:s.face.axis,side:s.face.side,at:s.face.at,poly:d,by:t,...n?{through:!0}:{}}}),e.setDraft(null),e.onPushed(c.id)},m=yr(Or(c.steps)),h=m?2*Math.max(m.x1-m.x0,m.y1-m.y0,m.z1-m.z0):ei(100);return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`A `,d.length,`-sided shape on `,l]}),a(`How far`,t,n),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsx)(`button`,{onClick:()=>f(t),children:`Push out`}),(0,Z.jsx)(`button`,{onClick:()=>f(-t),children:`Pull in`})]}),(0,Z.jsx)(`button`,{onClick:()=>f(-h,!0),title:`Cut the shape right through, however thick it is`,children:`Cut right through`}),u]})}function Nd(e){let[t,n]=(0,Y.useState)(``),[r,i]=(0,Y.useState)(null),a=$n(e.sizes,e.inputUnit),o=()=>{let r=jr(t);if(!r)return i(`Type a name, = and its size: leg = 28`);e.run({name:`size.set`,inputs:{name:r.name,expr:r.expr,unit:e.inputUnit}}),n(``),i(null)};return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Z.jsx)(`strong`,{children:`Sizes`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Type a name wherever a size goes (leg, leg - 3/4). Change one here and every shape using it follows.`}),a.length>0&&(0,Z.jsx)(`table`,{className:`sizes-table`,children:(0,Z.jsx)(`tbody`,{children:a.map(t=>(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`row`,children:t.name}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`input`,{"aria-label":`${t.name} is`,defaultValue:t.expr,onKeyDown:e=>{e.key===`Enter`&&e.target.blur()},onBlur:n=>{let r=n.target.value.trim();r&&r!==t.expr&&e.run({name:`size.set`,inputs:{name:t.name,expr:r,unit:e.inputUnit}})}},t.expr)}),(0,Z.jsx)(`td`,{className:`sizes-value`,children:t.value.ok?ti(t.value.mm,e.display):(0,Z.jsx)(`span`,{className:`sizes-bad`,title:t.value.error,children:`?`})}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`button`,{className:`link`,title:`Take away ${t.name} (only when nothing uses it)`,"aria-label":`Take away ${t.name}`,onClick:()=>e.run({name:`size.remove`,inputs:{name:t.name}}),children:(0,Z.jsx)(V,{name:`close`,size:14})})})]},t.name))})}),(0,Z.jsx)(`input`,{"aria-label":`A new size`,placeholder:`leg = 28`,value:t,onChange:e=>(n(e.target.value),i(null)),onKeyDown:e=>e.key===`Enter`&&o()}),r&&(0,Z.jsx)(`p`,{className:`small sizes-bad`,children:r})]})}function Pd(e){return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sizes-panel`,children:[(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:e.onClose,children:`Hide`}),(0,Z.jsx)(`strong`,{children:`Dimensions`}),e.dims.length===0?(0,Z.jsx)(`p`,{className:`muted small`,children:`None yet. Dimension (D): click two points and pull the line out.`}):(0,Z.jsx)(`table`,{className:`sizes-table`,children:(0,Z.jsx)(`tbody`,{children:e.dims.map(t=>(0,Z.jsxs)(`tr`,{children:[(0,Z.jsx)(`th`,{scope:`row`,children:t.text}),(0,Z.jsx)(`td`,{className:`muted`,children:t.on}),(0,Z.jsx)(`td`,{children:(0,Z.jsx)(`button`,{className:`link`,title:`Take this dimension away`,"aria-label":`Take away ${t.text}`,onClick:()=>e.onRemove(t.id),children:(0,Z.jsx)(V,{name:`close`,size:14})})})]},t.id))})})]})}var Fd={select:`Click a shape to pick it; drag on the floor to box several.`,box:`Drag a footprint, then raise it.`,line:`Click point to point; close on the first.`,arc:`Click both ends, then bulge it.`,rect:`Corner to corner on a face or the floor.`,circle:`Center, then out to the edge.`,board:`Pick the stock, click both ends.`,angle:`Miter an end, taper a leg, or lean it.`,push:`Push a face in or pull it out.`,offset:`An outline set in from a face's edges.`,follow:`Run a drawn profile along edges.`,edge:`Click an edge, type the radius.`,move:`Grab a point, put it on another. Ctrl copies.`,rotate:`Turn a shape, 15° at a time or typed.`,mirror:`Mirror across a face or plane. Ctrl copies.`,scale:`Drag a corner, or type a factor or size.`,copy:`Move that leaves the original; x4 for a row.`,dim:`A measurement that stays on the model.`,tape:`Measure, or set guide lines.`,section:`Cut the view open to see inside.`,name:`Name the picked shape.`,delete:`Click a shape to take it away.`},Id=`#33414a`,Ld=`#1d6fb8`,Rd=`#dcc8a4`,zd=e=>e.still?null:(0,Z.jsx)(`animate`,{attributeName:e.on,values:e.values,dur:`${e.dur??2.4}s`,repeatCount:`indefinite`}),Bd=e=>e.still?null:(0,Z.jsx)(`animateTransform`,{attributeName:`transform`,type:e.type??`translate`,values:e.values,dur:`2.4s`,repeatCount:`indefinite`}),Vd=e=>(0,Z.jsxs)(`g`,{children:[(0,Z.jsx)(`path`,{d:`M0 0 L0 11 L3 8.5 L5 13 L7 12 L5 7.5 L9 7.5 Z`,fill:`#fff`,stroke:Id,strokeWidth:`1`}),e.still?(0,Z.jsx)(`animateTransform`,{attributeName:`transform`,type:`translate`,values:e.path.split(`;`)[0],dur:`1s`,fill:`freeze`}):(0,Z.jsx)(Bd,{values:e.path})]}),Hd=(e,t,n,r,i=Rd)=>(0,Z.jsx)(`rect`,{x:e,y:t,width:n,height:r,fill:i,stroke:Id,strokeWidth:`1`});function Ud(e,t){let n={still:t};switch(e){case`select`:return(0,Z.jsxs)(Z.Fragment,{children:[Hd(34,18,28,22),(0,Z.jsx)(`rect`,{x:`34`,y:`18`,width:`28`,height:`22`,fill:Ld,opacity:`0.35`,children:(0,Z.jsx)(zd,{on:`opacity`,values:`0;0;0.4;0.4;0`,...n})}),(0,Z.jsx)(Vd,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]});case`box`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`rect`,{x:`26`,y:`34`,width:`40`,height:`10`,fill:Rd,stroke:Id,children:[(0,Z.jsx)(zd,{on:`width`,values:`2;40;40;40;2`,...n}),(0,Z.jsx)(zd,{on:`y`,values:`34;34;14;14;34`,...n}),(0,Z.jsx)(zd,{on:`height`,values:`10;10;30;30;10`,...n})]}),(0,Z.jsx)(Vd,{path:`28 40;66 40;66 14;66 14;28 40`,...n})]});case`rect`:return(0,Z.jsxs)(Z.Fragment,{children:[Hd(16,8,64,40,`#ece2cc`),(0,Z.jsxs)(`rect`,{x:`30`,y:`18`,width:`34`,height:`20`,fill:Ld,fillOpacity:`0.25`,stroke:Ld,children:[(0,Z.jsx)(zd,{on:`width`,values:`1;34;34;1`,...n}),(0,Z.jsx)(zd,{on:`height`,values:`1;20;20;1`,...n})]}),(0,Z.jsx)(Vd,{path:`30 18;64 38;64 38;30 18`,...n})]});case`angle`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M14 22 L66 22 L78 34 L14 34 Z`,fill:Rd,stroke:Id}),(0,Z.jsx)(`path`,{d:`M66 22 L80 22 L80 34 L78 34 Z`,fill:Rd,stroke:Id,children:(0,Z.jsx)(Bd,{values:`0 0;0 0;6 8;6 8;0 0`,...n})}),(0,Z.jsx)(Vd,{path:`78 30;72 26;72 26;72 26;78 30`,...n})]});case`board`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`rect`,{x:`18`,y:`22`,width:`60`,height:`12`,fill:Rd,stroke:Id,children:(0,Z.jsx)(zd,{on:`width`,values:`1;60;60;1`,...n})}),(0,Z.jsx)(`circle`,{cx:`18`,cy:`22`,r:`3`,fill:Id}),(0,Z.jsx)(Vd,{path:`18 22;78 22;78 22;18 22`,...n})]});case`circle`:return(0,Z.jsxs)(Z.Fragment,{children:[Hd(16,8,64,40,`#ece2cc`),(0,Z.jsx)(`circle`,{cx:`48`,cy:`28`,r:`14`,fill:Ld,fillOpacity:`0.25`,stroke:Ld,children:(0,Z.jsx)(zd,{on:`r`,values:`1;15;15;1`,...n})}),(0,Z.jsx)(Vd,{path:`48 28;63 28;63 28;48 28`,...n})]});case`line`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M20 44 L20 14 L52 14 L74 44 Z`,fill:`none`,stroke:Ld,strokeWidth:`2`,strokeDasharray:`130`,children:(0,Z.jsx)(zd,{on:`stroke-dashoffset`,values:`130;0;0;130`,...n})}),(0,Z.jsx)(`circle`,{cx:`20`,cy:`44`,r:`3.5`,fill:`#2e9e3e`})]});case`arc`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M22 40 Q48 4 74 40`,fill:`none`,stroke:Ld,strokeWidth:`2`,children:(0,Z.jsx)(zd,{on:`d`,values:`M22 40 Q48 40 74 40;M22 40 Q48 4 74 40;M22 40 Q48 4 74 40;M22 40 Q48 40 74 40`,...n})}),(0,Z.jsx)(`circle`,{cx:`22`,cy:`40`,r:`3`,fill:Id}),(0,Z.jsx)(`circle`,{cx:`74`,cy:`40`,r:`3`,fill:Id})]});case`push`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M22 28 L62 28 L62 46 L22 46 Z`,fill:`#c9b089`,stroke:Id,children:(0,Z.jsx)(zd,{on:`d`,values:`M22 28 L62 28 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 12 L62 12 L62 46 L22 46 Z;M22 28 L62 28 L62 46 L22 46 Z`,...n})}),(0,Z.jsx)(Vd,{path:`66 26;66 10;66 10;66 26`,...n})]});case`offset`:return(0,Z.jsxs)(Z.Fragment,{children:[Hd(18,8,60,40),(0,Z.jsxs)(`rect`,{x:`26`,y:`16`,width:`44`,height:`24`,fill:`none`,stroke:Ld,strokeWidth:`1.5`,children:[(0,Z.jsx)(zd,{on:`x`,values:`18;26;26;18`,...n}),(0,Z.jsx)(zd,{on:`y`,values:`8;16;16;8`,...n}),(0,Z.jsx)(zd,{on:`width`,values:`60;44;44;60`,...n}),(0,Z.jsx)(zd,{on:`height`,values:`40;24;24;40`,...n})]})]});case`follow`:return(0,Z.jsxs)(Z.Fragment,{children:[Hd(20,22,56,24),(0,Z.jsx)(`path`,{d:`M20 22 L76 22 L76 46`,fill:`none`,stroke:`#a9845a`,strokeWidth:`7`,strokeDasharray:`82`,children:(0,Z.jsx)(zd,{on:`stroke-dashoffset`,values:`82;0;0;82`,...n})})]});case`edge`:return(0,Z.jsx)(`path`,{d:`M22 14 L70 14 Q74 14 74 18 L74 44 L22 44 Z`,fill:Rd,stroke:Id,children:(0,Z.jsx)(zd,{on:`d`,values:`M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L60 14 Q74 14 74 28 L74 44 L22 44 Z;M22 14 L73.9 14 Q74 14 74 14.1 L74 44 L22 44 Z`,...n})});case`move`:case`copy`:return(0,Z.jsxs)(Z.Fragment,{children:[e===`copy`&&Hd(12,22,18,20),(0,Z.jsxs)(`g`,{children:[Hd(12,22,18,20,e===`copy`?`#bcd6ee`:Rd),(0,Z.jsx)(Bd,{values:`0 0;48 0;48 0;0 0`,...n})]}),(0,Z.jsx)(Vd,{path:`24 32;72 32;72 32;24 32`,...n})]});case`rotate`:return(0,Z.jsxs)(`g`,{children:[Hd(30,20,36,16),(0,Z.jsx)(Bd,{type:`rotate`,values:`0 48 28;90 48 28;90 48 28;0 48 28`,...n})]});case`mirror`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`path`,{d:`M18 14 L40 22 L40 44 L18 44 Z`,fill:Rd,stroke:Id}),(0,Z.jsx)(`line`,{x1:`48`,y1:`8`,x2:`48`,y2:`50`,stroke:Ld,strokeDasharray:`4 3`}),(0,Z.jsx)(`path`,{d:`M78 14 L56 22 L56 44 L78 44 Z`,fill:`#bcd6ee`,stroke:Id,children:(0,Z.jsx)(zd,{on:`opacity`,values:`0;1;1;0`,...n})})]});case`scale`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`rect`,{x:`22`,y:`26`,width:`26`,height:`20`,fill:Rd,stroke:Id,children:[(0,Z.jsx)(zd,{on:`width`,values:`26;52;52;26`,...n}),(0,Z.jsx)(zd,{on:`y`,values:`26;8;8;26`,...n}),(0,Z.jsx)(zd,{on:`height`,values:`20;38;38;20`,...n})]}),(0,Z.jsx)(Vd,{path:`48 26;74 8;74 8;48 26`,...n})]});case`dim`:case`tape`:return(0,Z.jsxs)(Z.Fragment,{children:[Hd(18,30,60,16),(0,Z.jsx)(`line`,{x1:`18`,y1:`20`,x2:`78`,y2:`20`,stroke:Ld,strokeWidth:`1.5`,strokeDasharray:e===`tape`?`4 3`:void 0,children:(0,Z.jsx)(zd,{on:`x2`,values:`18;78;78;18`,...n})}),(0,Z.jsx)(`path`,{d:`M18 15 L18 28 M78 15 L78 28`,stroke:Ld}),(0,Z.jsx)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:Id,children:`24"`})]});case`section`:return(0,Z.jsxs)(Z.Fragment,{children:[Hd(18,12,60,32),(0,Z.jsx)(`rect`,{x:`38`,y:`12`,width:`18`,height:`12`,fill:`#fff`,stroke:Id}),(0,Z.jsx)(`rect`,{x:`18`,y:`12`,width:`14`,height:`32`,fill:`#f7f5f1`,opacity:`0.95`,children:(0,Z.jsx)(zd,{on:`width`,values:`0;30;30;0`,...n})}),(0,Z.jsxs)(`line`,{x1:`48`,y1:`6`,x2:`48`,y2:`50`,stroke:`#7a4a2a`,strokeWidth:`2.5`,children:[(0,Z.jsx)(zd,{on:`x1`,values:`18;48;48;18`,...n}),(0,Z.jsx)(zd,{on:`x2`,values:`18;48;48;18`,...n})]})]});case`name`:return(0,Z.jsxs)(Z.Fragment,{children:[Hd(30,24,36,22),(0,Z.jsx)(`rect`,{x:`26`,y:`6`,width:`44`,height:`14`,rx:`3`,fill:`#fff`,stroke:Ld}),(0,Z.jsxs)(`text`,{x:`48`,y:`16`,textAnchor:`middle`,fontSize:`9`,fill:Id,children:[`Leg`,(0,Z.jsx)(zd,{on:`opacity`,values:`0;1;1;0`,...n})]})]});case`delete`:return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`g`,{children:[Hd(34,18,28,22),(0,Z.jsx)(zd,{on:`opacity`,values:`1;1;0;0;1`,...n})]}),(0,Z.jsx)(Vd,{path:`76 44;48 28;48 28;48 28;76 44`,...n})]})}}function Wd(e){let t=e.still??(typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches);return(0,Z.jsxs)(`div`,{className:`tool-tip`,role:`tooltip`,style:{top:e.top,left:e.left},children:[(0,Z.jsxs)(`div`,{className:`tip-head`,children:[(0,Z.jsx)(`span`,{children:e.label}),e.keyName&&(0,Z.jsx)(`kbd`,{children:e.keyName})]}),(0,Z.jsx)(`svg`,{viewBox:`0 0 96 56`,"aria-hidden":`true`,children:Ud(e.tool,t)}),(0,Z.jsx)(`p`,{children:Fd[e.tool]}),e.more&&(0,Z.jsx)(`p`,{className:`tip-more`,children:e.more})]})}function Gd(e){let[t,n]=(0,Y.useState)(!1),r=(0,Y.useRef)(null);return(0,Y.useEffect)(()=>{if(!t)return;let e=e=>!r.current?.contains(e.target)&&n(!1),i=e=>e.key===`Escape`&&n(!1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,i),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,i)}},[t]),(0,Z.jsxs)(`div`,{className:`sketch-more`,ref:r,children:[(0,Z.jsx)(`button`,{className:`sketch-more-button${t||e.lit?` on`:``}`,"aria-expanded":t,"aria-haspopup":`menu`,"aria-label":e.label??`More: the view and the Library`,title:e.title??`Reset view, Render, the room, the Library`,onClick:()=>n(!t),children:(0,Z.jsx)(V,{name:`more`,size:20})}),t&&(0,Z.jsxs)(`div`,{className:`sketch-more-menu`,role:`menu`,children:[e.items.map(e=>(0,Z.jsxs)(`button`,{...e.on===void 0?{role:`menuitem`}:{role:`menuitemcheckbox`,"aria-checked":e.on},title:e.title,disabled:e.disabled,onClick:()=>{n(!1),e.run()},children:[e.icon?(0,Z.jsx)(V,{name:e.icon}):(0,Z.jsx)(`span`,{className:`sketch-more-gap`,"aria-hidden":`true`}),(0,Z.jsx)(`span`,{children:e.label}),e.on&&(0,Z.jsx)(V,{name:`check`})]},e.label)),e.note===void 0?(0,Z.jsx)(`p`,{className:`sketch-more-note`,children:`Tap with two fingers to undo, three to redo. Double-tap the model to centre the view there.`}):e.note]})]})}var Kd={select:[4,3],other:[7,7]},qd=`#16191d`,Jd=`#ffffff`;function Yd(e,t,n,r){let i=(i,a)=>`<g transform="translate(${n} ${r}) scale(${t})" fill="none" stroke="${i}" stroke-width="${a}" stroke-linecap="round" stroke-linejoin="round">${e}</g>`;return i(Jd,4.5)+i(qd,2)}var Xd=`#f26b00`;function Zd(e,t,n){let r=t.replace(/<!--[\s\S]*?-->/g,``).trim();if(e===`select`){let[e,t]=Kd.select,n=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${Yd(r,1.05,1,1)}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(n)}") ${e} ${t}, default`}let[i,a]=Kd.other,o=(e,t)=>`<path d="M${i} 1v12M1 ${a}h12" stroke="${e}" stroke-width="${t}" stroke-linecap="round"/>`,[s,c]=n===`center`?[22.4,22.4]:[16.5,16.5],l=n?`<circle cx="${s}" cy="${c}" r="3.2" fill="${Xd}" stroke="${Jd}" stroke-width="1.5"/>`:``,u=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${o(Jd,3.5)}${o(qd,1.5)}${Yd(r,.7,14,14)}${l}</svg>`;return`url("data:image/svg+xml,${encodeURIComponent(u)}") ${i} ${a}, crosshair`}var Qd=()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: fine)`).matches;function $d(e,t,n,r){if(e.reduce((e,t)=>e+t,0)+r*Math.max(0,e.length-1)<=t)return e.length;let i=n,a=0;for(let n of e){if(i+r+n>t)break;i+=r+n,a++}return a}function ef(e,t,n){return e.target.kind===`floor`?{kind:`floor`,by:Math.abs(t)}:n?{kind:`piece`,by:Math.abs(t),why:`ctrl`}:t<0?{kind:`cut`,by:t}:e.piece?{kind:`piece`,by:t,why:`box`}:{kind:`add`,by:t}}function tf(e,t){return e>0&&t!==void 0&&t<0?-e:e}function nf(e,t,n){switch(e.kind){case`floor`:return`A new piece on the floor`;case`cut`:return`${n!==void 0&&-e.by>=n-.01?`Cutting a hole through ${t}`:`Cutting into ${t}`} · Ctrl makes a new piece`;case`add`:return`Adding to ${t} · Ctrl makes a new piece`;case`piece`:return e.why===`ctrl`?`A new piece out from ${t} (Ctrl)`:`A new piece out from ${t} · push in instead to cut into it`}}function rf(e,t){let n={u0:Math.max(e.u0,t.u0),v0:Math.max(e.v0,t.v0),u1:Math.min(e.u1,t.u1),v1:Math.min(e.v1,t.v1)};return n.u1-n.u0>=1&&n.v1-n.v0>=1?n:null}function af(e,t,n,r,i){if(Math.abs(e.at.angle%360)>1e-6)return null;let a=e=>n.side>0?e:e-i;if(n.axis===`z`)return{poly:r.map(t=>({...t,u:t.u+e.at.x,v:t.v+e.at.y})),x:0,y:0,height:i,z:Math.max(0,a(n.at+t))};let o=n.axis===`y`?e.at.x:e.at.y,s=r.map(e=>({...e,u:e.u+o,v:e.v+t})),c=a(n.at+(n.axis===`y`?e.at.y:e.at.x));return{stand:n.axis,poly:s,thick:i,x:n.axis===`x`?c:0,y:n.axis===`y`?c:0,z:0}}function of(e,t,n){return e===`push`||e===`box`||t.piece||t.whole?!0:t.shape===`line`?n.pullOn||t.target.kind===`floor`:n.riseOn?!0:n.finger?n.pullOn||t.target.kind===`floor`:!1}function sf(e){let t=e,n=new Set;return{get:()=>t,set:e=>{let r=typeof e==`function`?e(t):e;if(!Object.is(r,t)){t=r;for(let e of[...n])e()}},subscribe:e=>(n.add(e),()=>void n.delete(e))}}function cf(e){return(0,Y.useSyncExternalStore)(e.subscribe,e.get,e.get)}var lf=[`flat`,`front`,`side`],uf=sf(`flat`),df=()=>cf(uf),ff=e=>lf[(lf.indexOf(e)+1)%lf.length],pf=new Set([`line`,`arc`,`rect`,`board`]),mf=e=>e===`front`?`y`:e===`side`?`x`:null;function hf(e){return e===`flat`?`Tab: draw standing up`:`Drawing standing up, facing the ${e===`front`?`front`:`side`} · Tab: ${e===`front`?`facing the side`:`flat on the floor`}`}function gf(e,t,n){let r=n.axis===`y`?t.z:t.x;if(Math.abs(r)<1e-9)return null;let i=(n.at-(n.axis===`y`?e.z:e.x))/r;if(i<=0)return null;let a={x:e.x+t.x*i,y:e.y+t.y*i,z:e.z+t.z*i};return n.axis===`y`?{u:a.x,v:a.y}:{u:a.z,v:a.y}}function _f(e,t){return e.axis===`y`?{x:t.u,y:t.v,z:e.at}:{x:e.at,y:t.v,z:t.u}}var vf={on:!1},yf=e=>{vf.on=e.pointerType===`touch`},bf=()=>vf.on?20:8,xf=e=>vf.on?e*2:e;function Sf(e,t){return!!t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>(e.pointerType===`touch`?12:4)}var Cf=new Set([`box`,`line`,`arc`,`rect`,`circle`,`push`,`offset`,`follow`,`edge`,`move`,`rotate`,`copy`,`mirror`,`scale`,`dim`,`tape`,`section`,`delete`]);function wf(e){return e&&Cf.has(e)?{ONE:null,TWO:It.DOLLY_ROTATE}:{ONE:It.ROTATE,TWO:It.DOLLY_PAN}}var Tf=[`ArrowRight`,`red`,`Hold it to red (width)`,`arrowRight`],Ef=[`ArrowLeft`,`green`,`Hold it to green (depth)`,`back`],Df=[`ArrowUp`,`blue`,`Hold it to blue (up)`,`arrowUp`],Of=[`⌀`,`⌀ across`,`A diameter: ⌀3`];function kf(e){return!!e&&!Af.has(e)}var Af=new Set([`select`,`delete`,`dim`,`name`]);function jf(e){switch(e){case`line`:case`arc`:return[Tf,Ef,Df,[`a`,`arc / line`,`Switch between arcs and straight sides`]];case`circle`:return[Of];case`follow`:return[[`d`,`⌀ rod`,`A round rod: d1`]];case`edge`:return[[`c`,`c chamfer`,`c1/4: a chamfer instead of a round-over`]];case`move`:return[Tf,Ef,[`Control`,`Copy`,`Move a copy instead`]];case`mirror`:return[Tf,Ef,Df,[`Control`,`Copy`,`A mirrored copy`]];case`scale`:return[[`ArrowRight`,`wide`,`Only wider or narrower`,`arrowRight`],[`ArrowLeft`,`deep`,`Only deeper or shallower`,`back`],[`ArrowUp`,`tall`,`Only taller or shorter`,`arrowUp`]];default:return[]}}var Mf=e=>!!e.asText;function Nf(e=550,t=(e,t)=>window.setTimeout(e,t),n=e=>window.clearTimeout(e)){let r=null,i=null,a=!1,o=()=>{r!==null&&n(r),r=null};return{down(n,s){o(),a=!1,i={x:n.clientX,y:n.clientY},r=t(()=>{r=null,a=s()},e)},move(e){r!==null&&Sf(e,i)&&o()},take(){o(),a=!0},cancel:o,pending:()=>r!==null,up(){o();let e=a;return a=!1,e}}}var Pf=sf(null);function Ff(e,t){return e.find(e=>e.id===t)??e[0]??null}var If={z:[`x`,`y`],y:[`x`,`z`],x:[`y`,`z`]},Lf=2;function Rf(e){return e===`front`?{normal:`y`,side:1}:e===`side`?{normal:`x`,side:1}:{normal:`z`,side:1}}function zf(e,t,n){let[r,i]=If[n],a=t[r]-e[r],o=t[i]-e[i],s=Math.abs(Math.atan2(o,a)*180/Math.PI);if(Math.min(s%90,90-s%90)>Lf)return t;let c=Math.abs(a)>=Math.abs(o);return{...t,[r]:c?t[r]:e[r],[i]:c?e[i]:t[i]}}function Bf(e,t,n,r){let[i,a]=If[r],o=t[i]-e[i],s=t[a]-e[a],c=Math.hypot(o,s)||1,[l,u]=Math.hypot(o,s)<1e-9?[1,0]:[o/c,s/c];return{...e,[i]:e[i]+l*n,[a]:e[a]+u*n}}function Vf(e,t,n,r,i){let[a,o]=If[n.normal],s=t[a]-e[a],c=t[o]-e[o],l=Math.hypot(s,c);if(l<1)return null;let u=n.side*(i?-1:1),d=-c/l*u*r,f=s/l*u*r,p=e=>({...e,[a]:e[a]+d,[o]:e[o]+f});return[e,t,p(t),p(e)]}function Hf(e){let t=null,n=null,r=``,i=!1,a={x:60,y:60},o=()=>e.stock(),s=s=>{let c=o();if(!c)return e.show(null,{mouse:a,text:`No stock to draw with`,sub:`Add a board width to a material in the materials list`});let l=`${c.short} · ${e.format(c.thickness)} × ${e.format(c.width)}${c.guess?` (sizes not measured yet)`:``}`;if(!t)return e.show(null,{mouse:a,text:`Click where the ${c.short} starts`,sub:l});let u=n?Vf(t.at,n,t.flat,c.width,i):null,d=n?Math.hypot(n.x-t.at.x,n.y-t.at.y,n.z-t.at.z):0;if(r)return e.show(u,{mouse:a,text:`${r}▏ Enter`,sub:s??`a ${c.short} that long (length, or length,width)`});e.show(u,{mouse:a,text:d>=1?e.format(d):l,sub:s??`${c.short} · click where it ends, or type its length · Ctrl: the other side of the line`})},c=()=>{t=n=null,r=``,i=!1,e.show(null,null)},l=(n,r)=>{let a=o();if(!a||!t)return`Pick the stock first.`;let s=_i(t.at,n,t.flat,{thickness:a.thickness,width:r??a.width},i);return typeof s==`string`?s:(e.run({name:`design.board`,inputs:{roomId:e.roomId(),stockId:a.id,a:t.at,b:n,normal:t.flat.normal,side:t.flat.side,...i?{flip:!0}:{},...r===void 0?{}:{width:r}}}),null)},u=n=>{if(!t)return null;let r=t.flat.normal,i=e.spot(n),a=i&&Math.abs(i.at[r]-t.at[r])<.5?i.at:null,o=a??e.onFlat(n,t.at,r);return o?a?o:zf(t.at,o,r):null};return{reset:c,active:()=>!!t,move(r){if(a=e.mouse(r),!t)return e.spot(r),s();n=u(r)??n,s()},click(i){if(a=e.mouse(i),!o())return s();if(!t){let o=e.spot(i);return o?o.face?(t={at:o.at,flat:o.face===`floor`?Rf(e.plane()):o.face},n=null,r=``,s()):e.show(null,{mouse:a,text:`Not a flat, square face`,sub:`Start the board on the floor or on a flat face`}):void 0}let d=u(i)??n;if(!d)return;let f=l(d);if(f)return s(f);c()},key(a){if(!t)return!1;let o=a.target;if(o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.isContentEditable))return!1;let u=()=>(a.preventDefault(),a.stopPropagation(),!0);if(a.key===`Control`)return i=!i,s(),u();if(a.ctrlKey||a.metaKey||a.altKey)return!1;if(a.key===`Escape`)return c(),u();if(a.key===`Backspace`)return r=r.slice(0,-1),s(),u();if(a.key===`Enter`){if(!r.trim())return!1;let[i,a]=r.split(`,`),o=e.read(i.trim());if(!o.ok||!(o.mm>0))return s(o.ok?`How long?`:o.error),u();let d;if(a!==void 0&&a.trim()){let t=e.read(a.trim());if(!t.ok||!(t.mm>0))return s(t.ok?`How wide?`:t.error),u();d=t.mm}let f=l(Bf(t.at,n??t.at,o.mm,t.flat.normal),d);return f?(r=``,s(f),u()):(c(),u())}return a.key.length===1&&(Mf(a)||(r?/^[\d.,/ "'\-+()*mcin]$/.test(a.key):/^[\d.]$/.test(a.key)))?(r+=a.key,s(),u()):!1}}}var Uf=[{mode:`end`,label:`End`,words:`Miter or bevel an end`},{mode:`taper`,label:`Taper`,words:`Taper a leg or a side`},{mode:`lean`,label:`Lean`,words:`Set a piece leaning`}],Wf=sf(`end`);function Gf(e){let t=/^\s*(b(?:evel)?|m(?:itre|iter)?)?\s*(\d+(?:\.\d+)?)\s*°?\s*$/i.exec(e);if(!t)return null;let n=Number(t[2]);return n>0?{how:t[1]&&/^b/i.test(t[1])?`bevel`:`miter`,deg:n}:null}function Kf(e,t,n){let[r]=Hn(e.axis),i=e.rect;return n===r?t.u>=(i.u0+i.u1)/2?1:-1:t.v>=(i.v0+i.v1)/2?1:-1}function qf(e,t){let n=yr(Or(e.steps));if(!n)return null;let[r,i]=Hn(t),a=e=>n[`${e}1`]-n[`${e}0`];return a(r)>=a(i)?{miter:r,bevel:i}:{miter:i,bevel:r}}function Jf(e){let t=yr(Or(e.steps));if(!t)return null;let n=[`x`,`y`,`z`].slice().sort((e,n)=>t[`${n}1`]-t[`${n}0`]-(t[`${e}1`]-t[`${e}0`]))[0];return{along:n,sides:[`x`,`y`,`z`].filter(e=>e!==n).flatMap(e=>[{axis:e,side:1},{axis:e,side:-1}])}}function Yf(e,t,n){let r=e.angle*Math.PI/180,i=n.x-t.x,a=n.y-t.y,o=i*Math.cos(r)+a*Math.sin(r),s=-i*Math.sin(r)+a*Math.cos(r),c=n.z-t.z,l=Math.abs(o)>=Math.abs(s)?`x`:`y`,u=l===`x`?o:s;return c<=1||Math.abs(u)<.5?null:{toward:l,deg:Math.round(Math.atan2(u,c)*180/Math.PI*100)/100}}function Xf(e,t){let{rayAt:n,targetAt:r,pointOn:i,toWorld:a,toScreen:o,snapSpot:s,designNow:c,readLen:l}=e,{renderer:u,sketchNow:d,toolNow:f,runNow:p,roomNow:m,pickRef:h,setHint:g,setCarryInfo:_}=t,v=()=>d.current&&f.current===`angle`,y=``,b={x:60,y:60},x=null,S=null,C=null,w=e=>{let t=u.domElement.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},T=e=>{let t=n(e),a=r(t);if(a===`curved`||a===`blocked`||a.kind!==`face`)return null;let o=i(t,a);return o?{target:a,q:o}:null},E=e=>{let t=e.face.rect;return[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].flatMap(([t,n])=>{let r=a(e,{u:t,v:n});return r?[o(r)]:[]})},D=e=>g(e?{marker:null,guides:[],path:{pts:E(e),rubber:null,closed:!0}}:null),O=(e,t)=>_({mouse:b,text:e,...t?{sub:t}:{}}),k=()=>{x=S=C=null,y=``,g(null),_(null)},A=e=>p.current?.(e),j=e=>c(e)??null,M=()=>{let e=Wf.get();if(e===`end`){let e=Gf(y);return e?`a ${e.how===`miter`?`miter`:`bevel`} of ${e.deg}°`:`45 for a miter, b45 for a bevel`}return e===`taper`?`where it starts (from the top), then the size at the foot: 6,3/4`:`degrees from upright`};return{angling:v,reset:k,move(e){b=w(e);let t=Wf.get();if(t===`lean`){if(!C){let t=T(e);return D(t?.target??null),O(t?`Click the piece at its foot`:`Click a piece at its foot`,`then the point its top leans to`)}let t=s(e),n=j(C.designId),r=t&&n?Yf(n.at,C.foot,t.at):null;return t&&(C.toward={x:t.at.x,y:t.at.y}),O(y?`${y}▏ Enter`:r?`${Math.abs(r.deg)}°`:`Move to where the top leans`,y?M():`click there, or type the degrees and Enter`)}if(x||S&&y)return;let n=T(e);if(t===`end`)return D(n?.target??null),O(n?`Click this end`:`Click the end of a piece`,`then type the angle: 45 for a miter, b45 for a bevel`);S&&n&&n.target.designId===S.designId?D(n.target):D(n?.target??null),O(S?`${S.faces.length} side${S.faces.length===1?``:`s`} picked`:n?`Click a side to taper`:`Click a side of a piece`,S?`click another side (A: all four), then type where it starts and the foot size: 6,3/4`:`then more sides, then 6,3/4 and Enter`)},click(e){b=w(e);let t=Wf.get();if(t===`lean`){if(!C){let t=T(e),n=s(e);return!t||!n?void 0:(C={designId:t.target.designId,foot:n.at,toward:{x:n.at.x,y:n.at.y}},y=``,h.current({designId:t.target.designId,face:null}),O(`Now the point its top leans to`,`click it, or type the degrees and Enter`))}let t=s(e),n=j(C.designId),r=t&&n?Yf(n.at,C.foot,t.at):null;return r?(A({name:`design.lean`,inputs:{roomId:m.current,designId:C.designId,...r}}),k()):O(`Pick a point higher up and to one side`,`the top leans toward it`)}let n=T(e);if(!n)return;if(t===`end`)return x=n,y=``,h.current({designId:n.target.designId,face:null}),D(n.target),O(`Type the angle and Enter`,`45 for a miter, b45 for a bevel · the half you clicked keeps the long point`);let r={axis:n.target.face.axis,side:n.target.face.side};S&&S.designId===n.target.designId||(S={designId:n.target.designId,faces:[],last:n.target});let i=S.faces.findIndex(e=>e.axis===r.axis&&e.side===r.side);i>=0?S.faces.splice(i,1):S.faces.push(r),S.last=n.target,h.current({designId:n.target.designId,face:null}),D(n.target),O(`${S.faces.length} side${S.faces.length===1?``:`s`} picked`,`click another side (A: all four), then type where it starts and the foot size: 6,3/4`)},key(e){if(!v()||!x&&!S&&!C)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable)||e.ctrlKey||e.metaKey||e.altKey)return!1;let n=()=>(e.preventDefault(),e.stopPropagation(),!0);if(e.key===`Escape`)return k(),n();if(e.key===`Backspace`)return y=y.slice(0,-1),O(`${y}▏ Enter`,M()),n();if(S&&!y&&(e.key===`a`||e.key===`A`)){let e=j(S.designId),t=e?Jf(e):null;return t&&(S.faces=t.sides),O(`All 4 sides picked`,`type where it starts and the foot size: 6,3/4`),n()}if(e.key===`Enter`){if(!y.trim())return!1;let e=e=>(O(`${y}▏ Enter`,e),n());if(x){let t=Gf(y);if(!t)return e(`Type the angle: 45 for a miter, b45 for a bevel`);let r=j(x.target.designId),i=r?qf(r,x.target.face.axis):null;if(!i)return e(`That piece is gone`);let a=t.how===`miter`?i.miter:i.bevel;return A({name:`design.angleEnd`,inputs:{roomId:m.current,designId:x.target.designId,axis:x.target.face.axis,side:x.target.face.side,how:t.how,deg:t.deg,across:a,long:Kf(x.target.face,x.q,a)}}),k(),n()}if(S){let[t,r]=y.split(`,`),i=t===void 0?null:l(t.trim()),a=r===void 0?null:l(r.trim());return!i?.ok||!a?.ok?e(`Where it starts, then the foot size: 6,3/4`):S.faces.length?(A({name:`design.taper`,inputs:{roomId:m.current,designId:S.designId,faces:S.faces,start:i.mm,size:a.mm}}),k(),n()):e(`Click the sides to taper first`)}if(C){let t=Number(y.replace(/°/g,``));if(!Number.isFinite(t)||t===0)return e(`Degrees from upright: 15`);let r=j(C.designId),i=r?Yf(r.at,C.foot,{...C.toward,z:C.foot.z+1e3}):null,a=i?.toward??`x`,o=i&&Math.sign(i.deg)||1;return A({name:`design.lean`,inputs:{roomId:m.current,designId:C.designId,toward:a,deg:o*Math.abs(t)}}),k(),n()}}return e.key.length===1&&(Mf(e)||/^[\d.,/ "'\-+()bevlmitr°]$/i.test(e.key))?(y+=e.key,O(`${y}▏ Enter`,M()),n()):!1}}}var Zf=new Set([`select`,`move`,`copy`,`rotate`,`delete`]);function Qf(e){let t=[];for(let n of e){let e=n.object.userData.designId;typeof e==`string`&&!t.some(t=>t.id===e)&&t.push({id:e,hit:n})}return t}function $f(e=4){let t=null,n=[],r=0,i=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);return{over(a,o,s){let c=!t||Math.hypot(a-t.x,o-t.y)>e;(c||!i(s,n))&&(r=0),c&&(t={x:a,y:o}),n=s},next(){n.length&&(r=(r+1)%n.length)},chosen:()=>n[r]??null,place:()=>({index:r,count:n.length}),click(a,o,s,c){return t&&Math.hypot(a-t.x,o-t.y)<=e&&i(s,n)&&c!==null&&c===n[r]?this.next():this.over(a,o,s),n[r]??null}}}var ep=sf(null);function tp(e,t){let n={select:`${t.name} · click to pick it`,move:`Move: ${t.name} · press on it to grab it`,copy:`Copy: ${t.name} · press on it to grab a copy`,rotate:`Rotate: ${t.name} · click it to turn it`,delete:`Delete: ${t.name} · click to take it away`},r=t.count>1?` · click again or Tab: the one behind it (${t.index+1} of ${t.count})`:``;return`${n[e]??t.name}${r}.`}var np=sf(null);function rp(e,t,n){let r={corner:`corner`,midpoint:`middle of an edge`,center:`center`,edge:`edge`},i=e?r[e]??`point`:`point`;return t===`edge`?`${i[0].toUpperCase()}${i.slice(1)} onto ${n}'s edge`:`${i[0].toUpperCase()}${i.slice(1)} to ${n}'s ${r[t]??t}`}function ip(e){let[t,n]=(0,Y.useState)(Oe);(0,Y.useEffect)(()=>{if(e.dockable!==void 0||typeof window>`u`||!window.matchMedia)return;let t=window.matchMedia(he),r=()=>n(t.matches);return t.addEventListener?.(`change`,r),()=>t.removeEventListener?.(`change`,r)},[e.dockable]);let i=(e.dockable??t)&&!e.touch&&!e.phone,[a,o]=(0,Y.useState)(Ke),s=e=>(o(e),B(e)),[c,l]=(0,Y.useState)(null),[u,d]=(0,Y.useState)(null),f=(0,Y.useRef)(null),m=()=>{let e=f.current,t=e?.closest(`.room-3d`);if(!e||!t)return null;let n=t.getBoundingClientRect(),r=e.querySelector(`.sketch-tool-bar`).getBoundingClientRect();return{room:t,a:n,at:{x:r.left-n.left,y:r.top-n.top},view:{w:n.width,h:n.height},bar:{w:r.width,h:r.height}}};(0,Y.useEffect)(()=>{let e=f.current?.closest(`.room-3d`);if(e)return i?e.dataset.toolDock=a.kind:delete e.dataset.toolDock,()=>void delete e.dataset.toolDock},[i,a.kind]),(0,Y.useEffect)(()=>{if(!i||a.kind!==`float`)return;let e=f.current?.closest(`.room-3d`);if(!e||typeof ResizeObserver>`u`)return;let t=()=>{let e=m();e&&o(t=>ye(t,e.view,e.bar))},n=new ResizeObserver(t);return n.observe(e),t(),()=>n.disconnect()},[i,a.kind]),(0,Y.useEffect)(()=>{let e=()=>o(Ke());return window.addEventListener(Pe,e),()=>window.removeEventListener(Pe,e)},[]),(0,Y.useEffect)(()=>{if(!c)return;let e=e=>!e.target?.closest?.(`.dock-menu`)&&l(null),t=e=>e.key===`Escape`&&l(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,t),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,t)}},[c]);let h=e=>{if(l(null),e!==`float`)return s({kind:e});let t=m();s(t?ye({kind:`float`,x:t.at.x+(a.kind===`right`?-40:40),y:t.at.y+40},t.view,t.bar):{kind:`float`,x:60,y:80})},g=e=>{if(e.button!==0)return;e.preventDefault(),e.stopPropagation();let t=m(),n=f.current;if(!t||!n)return;let r=e.currentTarget;r.setPointerCapture?.(e.pointerId);let i={x:e.clientX-t.a.left-t.at.x,y:e.clientY-t.a.top-t.at.y},a=null,o=!1,c=e=>({pointer:{x:e.clientX-t.a.left,y:e.clientY-t.a.top},corner:{x:e.clientX-t.a.left-i.x,y:e.clientY-t.a.top-i.y}}),l=e=>{e.stopPropagation();let r=c(e);if(!o&&Math.hypot(r.pointer.x-i.x-t.at.x,r.pointer.y-i.y-t.at.y)<3)return;o=!0,n.classList.add(`dragging`),n.style.left=r.corner.x+`px`,n.style.top=r.corner.y+`px`;let s=ve(r.pointer,r.corner,t.view,t.bar),l=s.kind===`float`?null:s.kind;l!==a&&d(a=l)},u=e=>{if(r.removeEventListener(`pointermove`,l),r.removeEventListener(`pointerup`,u),r.removeEventListener(`pointercancel`,u),n.classList.remove(`dragging`),n.style.left=``,n.style.top=``,d(null),!o||e.type===`pointercancel`)return;let i=c(e);s(ve(i.pointer,i.corner,t.view,t.bar))};r.addEventListener(`pointermove`,l),r.addEventListener(`pointerup`,u),r.addEventListener(`pointercancel`,u)},_=e=>{if(e.key===`Enter`||e.key===` `||e.key===`ContextMenu`||e.key===`F10`&&e.shiftKey){e.preventDefault(),e.stopPropagation();let t=e.currentTarget.getBoundingClientRect();return l({x:t.left,y:t.bottom+4})}let t=m(),n=t&&ce(a,t.at,e.key,e.shiftKey);n&&t&&(e.preventDefault(),e.stopPropagation(),s(ye(n,t.view,t.bar)))},v=e=>{i&&(e.preventDefault(),l({x:e.clientX,y:e.clientY}))},[y,b]=(0,Y.useState)(!1),[x,S]=(0,Y.useState)(!1),[C,w]=(0,Y.useState)(()=>le(!!e.touch,!!e.phone)),[T,E]=(0,Y.useState)(()=>!e.bar&&pp(fp)),D=Re(),O=e=>(E(e),mp(fp,e)),[A,j]=(0,Y.useState)(!1),M=ni();(0,Y.useEffect)(()=>{let t=Je.current;if(!e.bar||!t)return;let n=()=>j(t.scrollLeft+t.clientWidth<t.scrollWidth-1);n(),t.addEventListener(`scroll`,n,{passive:!0});let r=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return r?.observe(t),()=>{t.removeEventListener(`scroll`,n),r?.disconnect()}},[e.bar]),(0,Y.useLayoutEffect)(()=>{let t=Je.current,n=t?.querySelector(`:scope > button.on`);if(!e.bar||!t||!n)return;let r=t.getBoundingClientRect(),i=n.getBoundingClientRect(),a=dp({left:r.left,right:r.right},{left:i.left,right:i.right},28);a&&(t.scrollLeft+=a)},[e.bar,C]);let ee=e=>je(e),[te,ne]=(0,Y.useState)(!1),[N,re]=(0,Y.useState)(null),ie=xe(),ae=z.use(),oe=k.use(),se=(0,Y.useRef)(null),[ue,de]=(0,Y.useState)(null),fe=(0,Y.useRef)(null),pe=()=>{fe.current!==null&&window.clearTimeout(fe.current),fe.current=null,de(null)};(0,Y.useEffect)(()=>pe,[]);let me=(e,t)=>{pe();let n=t.closest(`.sketch-tools`);if(!n)return;let r=t.getBoundingClientRect(),i=n.getBoundingClientRect(),a=n.classList.contains(`dock-top`),o=n.classList.contains(`dock-right`);fe.current=window.setTimeout(()=>de(a?{tool:e,top:r.bottom-i.top+8,left:Math.max(0,r.left-i.left)}:{tool:e,top:Math.max(0,r.top-i.top-24),left:o?Math.max(0,r.left-i.left-250):r.right-i.left+10}),350)},P=(t,n=!1)=>{w(t),ne(n),e.onTool(t);let r=e.draft?.b&&!e.draft.offset;t!==C&&!(t===`push`&&r)&&e.setDraft(null)};(0,Y.useEffect)(()=>{if(!N)return;let e=()=>re(null);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[N]);let ge=(e,t,n)=>re({tool:e,x:t,y:n});(0,Y.useEffect)(()=>{if(e.touch||!Qd())return;let t=null,n=()=>{t=f.current?.closest(`.room-3d`)?.querySelector(`canvas`)??null;let e=f.current?.querySelectorAll(`.sketch-tool-bar .sketch-icon svg`)[Le.findIndex(e=>e.id===C)];t&&e&&(t.style.cursor=Zd(C,e.innerHTML,C===`rect`||C===`box`?oe?`center`:`corner`:void 0))};n();let r=window.requestAnimationFrame(n);return()=>{window.cancelAnimationFrame(r),t&&(t.style.cursor=``)}},[C,e.touch,oe]);let be=(0,Y.useRef)(P);be.current=P,(0,Y.useEffect)(()=>{e.registerPick?.(e=>be.current(e))},[]);let[F,I]=(0,Y.useState)({width:ei(36),depth:ei(24),height:ei(30)}),[Se,Ce]=(0,Y.useState)(ei(12)),[we,Te]=(0,Y.useState)(1),[Ee,De]=(0,Y.useState)(!0),[ke,Ae]=(0,Y.useState)(null),[Me,Ne]=(0,Y.useState)(``),R=e.picked,Fe=R?{roomId:e.roomId,designId:R.id}:null,Ie=(t,n,r)=>(0,Z.jsx)(p,{label:t,value:n,display:e.display,inputUnit:e.inputUnit,onCommit:r}),ze=R?yr(Or(R.steps)):null,Be=ze?Ee?ze.x1-ze.x0:ze.y1-ze.y0:0,Ve=ke??Be,Ue=(t,n)=>Fe&&R&&e.run({name:`design.move`,inputs:{...Fe,x:R.at.x+t,y:R.at.y+n}}),We=i&&a.kind===`top`,[Ge,qe]=(0,Y.useState)(null),Je=(0,Y.useRef)(null),Ye=Le.length+1+ +!!e.dims?.length,Xe=(0,Y.useRef)(`${We} ${Ye}`);(0,Y.useLayoutEffect)(()=>{Xe.current!==`${We} ${Ye}`&&(Xe.current=`${We} ${Ye}`,qe(null))},[We,Ye]),(0,Y.useEffect)(()=>{let e=f.current;if(!We||!e||typeof ResizeObserver>`u`)return;let t=e.clientWidth,n=new ResizeObserver(()=>{e.clientWidth!==t&&(t=e.clientWidth,qe(null))});return n.observe(e),()=>n.disconnect()},[We,Ye]),(0,Y.useLayoutEffect)(()=>{let e=Je.current;if(!We||Ge!==null||!e)return;let t=[...e.querySelectorAll(`:scope > [data-row]`)],n=getComputedStyle(e),r=parseFloat(n.columnGap)||0,i=e.querySelector(`:scope > .tool-grip`),a=e.clientWidth-(parseFloat(n.paddingLeft)||0)-(parseFloat(n.paddingRight)||0)-(i?i.offsetWidth+r:0);qe($d(t.map(e=>e.offsetWidth),a,hp,r))},[We,Ge]);let Ze=e=>We&&Ge!==null&&e>=Ge,Qe=We&&Ge!==null&&Ge<Ye?[...Le.map((e,t)=>({t:e,i:t})).filter(({i:e})=>e>=Ge).map(({t:e})=>({label:L[e.id]?`${e.label} (${L[e.id]})`:e.label,icon:e.icon,on:C===e.id,disabled:e.needs&&!R,title:e.tip,run:()=>P(e.id)})),...Le.length>=Ge?[{label:`Sizes`,icon:`sizes`,on:y,title:`Named sizes: leg = 28, then type leg wherever a size goes`,run:()=>(b(!y),S(!1))}]:[],...e.dims?.length&&Le.length+1>=Ge?[{label:`Dims (${e.dims.length})`,icon:`dims`,on:x,title:`The dimensions on the model`,run:()=>(S(!x),b(!1))}]:[]]:[],$e=R?.component?e.designs.filter(e=>e.component===R.component).length:1,et=df(),tt=cf(ep),nt=cf(np),rt=op(C,e.draft,R,$e,e.touch,et,tt,nt),it=te||C===`name`;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{ref:f,className:`sketch-tools${i?` dock-${a.kind}`:``}`,style:i&&a.kind===`float`?{left:a.x,top:a.y}:void 0,children:[(0,Z.jsx)(up,{phone:e.phone,end:e.bar?null:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`button`,{className:`sketch-hint-button${D?` on`:``}`,"aria-pressed":D,"aria-label":`What to do next`,title:D?`Hide what to do next`:`What to do next`,onClick:()=>ee(!D),children:(0,Z.jsx)(V,{name:`guess`,size:18})}),(0,Z.jsx)(`button`,{className:`sketch-rows-button`,"aria-expanded":T,"aria-label":T?`Fold the tools to one row`:`Show all the tools`,title:T?`Fold the tools to one row`:`Show all the tools`,onClick:()=>O(!T),children:(0,Z.jsx)(V,{name:T?`up`:`down`,size:18})}),!!e.more?.length&&(0,Z.jsx)(Gd,{items:e.more}),e.onDone&&(0,Z.jsx)(`button`,{className:`sketch-done`,onClick:e.onDone,title:`Back to the room and its cabinets`,children:`Done`})]}),children:(0,Z.jsxs)(`div`,{ref:Je,className:`sketch-tool-bar${e.phone&&T?` rows`:``}${e.bar&&A?` more-right`:``}`,role:`toolbar`,"aria-label":`Sketchpad tools`,...i?{"aria-orientation":a.kind===`top`?`horizontal`:`vertical`,onContextMenu:e=>e.target===e.currentTarget&&v(e)}:{},children:[i&&(0,Z.jsx)(`button`,{className:`tool-grip`,"aria-label":`Move the tool bar`,"aria-haspopup":`menu`,"aria-expanded":!!c,title:`Drag to move the tool bar; drop it by the left, right or top edge to dock it there. Arrow keys nudge it; right-click or Enter for Dock left, right, top or Float`,onPointerDown:g,onKeyDown:_,onContextMenu:v,children:(0,Z.jsx)(V,{name:`grip`,size:16})}),(e.phone?M.map(e=>Le.find(t=>t.id===e)):Le).map((e,t)=>(0,Z.jsxs)(`button`,{className:C===e.id?`on`:``,"aria-pressed":C===e.id,disabled:e.needs&&!R,onClick:()=>(pe(),P(e.id)),onPointerEnter:t=>t.pointerType===`mouse`&&me(e.id,t.currentTarget),onContextMenu:t=>{t.preventDefault(),pe(),ge(e.id,t.clientX,t.clientY)},onPointerDown:t=>{if(t.pointerType!==`touch`)return;let{clientX:n,clientY:r}=t;se.current=window.setTimeout(()=>ge(e.id,n,r),550)},onPointerUp:()=>se.current!==null&&(window.clearTimeout(se.current),se.current=null),onPointerLeave:()=>{pe(),se.current!==null&&(window.clearTimeout(se.current),se.current=null)},"aria-description":e.id===`rect`||e.id===`box`?`${e.tip}. Now from ${oe?`the center`:`a corner`}: press ${(L[e.id]??``).toUpperCase()} again to switch`:e.tip,"data-row":``,hidden:Ze(t),children:[(0,Z.jsxs)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:[(0,Z.jsx)(V,{name:e.icon,size:20}),(e.id===`rect`||e.id===`box`)&&(0,Z.jsx)(`span`,{className:`sketch-dot ${oe?`center`:`corner`}`})]}),(0,Z.jsx)(`span`,{className:`sketch-label`,children:e.label}),L[e.id]&&(0,Z.jsx)(`kbd`,{className:`sketch-key`,"aria-label":`key ${L[e.id]}`,children:L[e.id]})]},e.id)),(0,Z.jsxs)(`button`,{className:`sketch-sizes-button${y?` on`:``}`,"aria-pressed":y,onClick:()=>(b(!y),S(!1)),title:`Named sizes: leg = 28, then type leg wherever a size goes`,"data-row":``,hidden:Ze(Le.length),children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(V,{name:`sizes`,size:20})}),(0,Z.jsxs)(`span`,{className:`sketch-label`,children:[`Sizes`,e.sizes?.length?` (${e.sizes.length})`:``]})]}),!!e.dims?.length&&(0,Z.jsxs)(`button`,{className:`sketch-sizes-button${x?` on`:``}`,"aria-pressed":x,onClick:()=>(S(!x),b(!1)),title:`The dimensions on the model: what each reads; take one away`,"data-row":``,hidden:Ze(Le.length+1),children:[(0,Z.jsx)(`span`,{className:`sketch-icon`,"aria-hidden":`true`,children:(0,Z.jsx)(V,{name:`dims`,size:20})}),(0,Z.jsxs)(`span`,{className:`sketch-label`,children:[`Dims (`,e.dims.length,`)`]})]}),Qe.length>0&&(0,Z.jsx)(Gd,{items:Qe,label:`More tools`,title:`More tools: ${Qe.map(e=>e.label.replace(/ \([^)]*\)$/,``)).join(`, `)}`,lit:Qe.some(e=>e.on),note:null})]})}),(!e.phone||D)&&(0,Z.jsxs)(`p`,{className:`sketch-hint`,children:[(0,Z.jsx)(`strong`,{children:Le.find(e=>e.id===C)?.label??``}),` `,rt,e.phone&&(0,Z.jsx)(`button`,{className:`sketch-hint-close`,"aria-label":`Close the hint`,title:e.bar?`Close (Show the walkthrough in ⋯ brings it back)`:`Close (the ? brings it back)`,onClick:()=>ee(!1),children:(0,Z.jsx)(V,{name:`close`,size:14})})]}),(!e.phone||D)&&e.below,u&&(0,Z.jsx)(`div`,{className:`dock-landing ${u}`,"aria-hidden":`true`}),c&&(0,Z.jsxs)(`div`,{className:`sketch-menu dock-menu`,role:`menu`,"aria-label":`Where the tool bar goes`,style:{position:`fixed`,left:c.x,top:c.y},children:[He.map(e=>(0,Z.jsx)(`button`,{role:`menuitemradio`,"aria-checked":a.kind===e.kind,onClick:()=>h(e.kind),children:e.label},e.kind)),(0,Z.jsx)(`button`,{role:`menuitem`,className:`line`,onClick:()=>(l(null),s(_e)),children:`Put the tool bar back`})]}),ue&&!N&&(()=>{let t=Le.find(e=>e.id===ue.tool),n=[t.needs&&!R?`Pick a shape first.`:``,ap.has(t.id)?`${e.touch?`Press and hold`:`Right-click`}: Enter dimensions.`:``].filter(Boolean).join(` `);return(0,Z.jsx)(Wd,{tool:t.id,label:t.label,keyName:L[t.id],top:ue.top,left:ue.left,more:n||void 0})})(),x&&(0,Z.jsx)(Pd,{dims:e.dims??[],onRemove:t=>e.run({name:`dim.remove`,inputs:{roomId:e.roomId,dimId:t}}),onClose:()=>S(!1)}),y&&(0,Z.jsx)(Nd,{sizes:e.sizes??[],display:e.display,inputUnit:e.inputUnit,run:e.run,onClose:()=>b(!1)}),N&&(0,Z.jsxs)(`div`,{className:`sketch-menu`,role:`menu`,style:{left:N.x,top:N.y},onPointerDown:e=>e.stopPropagation(),children:[ap.has(N.tool)&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>{P(N.tool,!0),re(null)},children:`Enter dimensions…`}),N.tool===C&&te&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(ne(!1),re(null)),children:`Hide dimensions`}),(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":ie,className:`line`,onClick:()=>(r(ie).run(),re(null)),children:r(ie).label.replace(`✓ `,``)}),(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":ae,onClick:()=>(z.item(ae).run(),re(null)),children:z.label}),(N.tool===`rect`||N.tool===`box`)&&(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":oe,onClick:()=>(k.item(oe).run(),re(null)),children:k.label}),N.tool===`tape`&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.run({name:`guide.clear`,inputs:{roomId:e.roomId}}),re(null)),children:`Take away the guide lines`}),!ap.has(N.tool)&&N.tool!==`tape`&&(0,Z.jsx)(`span`,{className:`muted small`,children:`No dimensions for this one: just use it.`})]}),C===`board`&&!e.phone&&!y&&!x&&(0,Z.jsx)(lp,{stock:e.stock??[],display:e.display}),C===`angle`&&!e.phone&&!y&&!x&&(0,Z.jsx)(cp,{}),it&&!y&&!x&&(0,Z.jsxs)(`div`,{className:`sketch-tool-panel`,children:[te&&(0,Z.jsx)(`button`,{className:`link sketch-card-close`,onClick:()=>ne(!1),title:`Hide the dimensions (${e.touch?`press and hold`:`right-click`} the tool to bring them back)`,children:`Hide`}),C===`select`&&(0,Z.jsx)(`p`,{className:`muted small`,children:R?`${R.name} is picked. Click a face of it to push or pull, or another shape to pick it.`:`Click a shape to pick it.`}),C===`box`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A new box`}),Ie(`Width`,F.width,e=>I({...F,width:e})),Ie(`Depth`,F.depth,e=>I({...F,depth:e})),Ie(`Height`,F.height,e=>I({...F,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.onNewBox(F.width,F.depth,F.height),children:`Draw it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`It stands in the room; Move puts it where you want it.`})]}),C===`rect`&&!e.draft&&te&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A box of exact size`}),Ie(`Width`,F.width,e=>I({...F,width:e})),Ie(`Depth`,F.depth,e=>I({...F,depth:e})),Ie(`Height`,F.height,e=>I({...F,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.onNewBox(F.width,F.depth,F.height),children:`Make it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Or draw on a face or the floor and type the size: 12,6 Enter.`})]}),C===`circle`&&!e.draft&&te&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`strong`,{children:`A cylinder of exact size`}),Ie(`Diameter`,F.width,e=>I({...F,width:e})),Ie(`Height`,F.height,e=>I({...F,height:e})),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>e.onNewBox(F.width,F.width,F.height,!0),children:`Make it`}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Or click a face for the center and type the diameter: 3 Enter.`})]}),C===`rect`&&(e.draft||!te)&&(0,Z.jsx)(Dd,{roomId:e.roomId,draft:e.draft,designs:e.designs,display:e.display,inputUnit:e.inputUnit,run:e.run,setDraft:e.setDraft,onAddAt:e.onAddAt,onPushed:e.onPushed}),C===`line`&&(0,Z.jsx)(Md,{roomId:e.roomId,draft:e.draft,designs:e.designs,display:e.display,inputUnit:e.inputUnit,run:e.run,setDraft:e.setDraft,onAddShape:e.onAddShape,onPushed:e.onPushed}),C===`circle`&&(e.draft||!te)&&(0,Z.jsx)(jd,{roomId:e.roomId,draft:e.draft,designs:e.designs,display:e.display,inputUnit:e.inputUnit,run:e.run,setDraft:e.setDraft,onAddAt:e.onAddAt,onPushed:e.onPushed}),C===`push`&&(0,Z.jsx)(`p`,{className:`muted small`,children:R?`Click a face of ${R.name} in 3D. Its card on the right pushes it out or pulls it in by what you type.`:`Pick a shape first.`}),C===`move`&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Press on a shape and drag it, or click it, move, click again. Grabbed by a corner it can be dropped on another shape's corner, exactly. It goes square along red (→) or green (←) near square, or held there by the arrow key. Type a distance and Enter. `,(0,Z.jsx)(`strong`,{children:`Ctrl`}),` makes it a copy; then type `,(0,Z.jsx)(`strong`,{children:`x4`}),` and Enter for a row of 4.`]}),C===`rotate`&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`p`,{className:`muted small`,children:`Click a shape and turn it about its middle (15° steps), click again to set it; or type an angle and Enter.`}),R&&Fe&&(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsxs)(`button`,{onClick:()=>e.run({name:`design.move`,inputs:{...Fe,...Jr(R,R.at.angle+90)}}),children:[(0,Z.jsx)(V,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{onClick:()=>e.run({name:`design.move`,inputs:{...Fe,...Jr(R,R.at.angle-90)}}),children:[`90° `,(0,Z.jsx)(V,{name:`rotate`})]})]})]}),C===`move`&&R&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Nudge `,R.name]}),Ie(`By`,Se,Ce),(0,Z.jsxs)(`div`,{className:`sketch-arrows`,children:[(0,Z.jsxs)(`button`,{onClick:()=>Ue(-Se,0),title:`Toward wall 1's left end`,children:[(0,Z.jsx)(V,{name:`left`}),` Left`]}),(0,Z.jsxs)(`button`,{onClick:()=>Ue(Se,0),title:`Toward wall 1's right end`,children:[`Right `,(0,Z.jsx)(V,{name:`right`})]}),(0,Z.jsxs)(`button`,{onClick:()=>Ue(0,-Se),title:`Toward wall 1`,children:[(0,Z.jsx)(V,{name:`up`}),` Back`]}),(0,Z.jsxs)(`button`,{onClick:()=>Ue(0,Se),title:`Out into the room`,children:[`Out `,(0,Z.jsx)(V,{name:`down`})]})]})]}),C===`copy`&&R&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Copies of `,R.name]}),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`How many`}),(0,Z.jsx)(`input`,{type:`number`,min:1,max:50,value:we,onChange:e=>Te(Math.max(1,Math.min(50,Math.round(Number(e.target.value)||1))))})]}),(0,Z.jsxs)(`div`,{className:`sketch-choice`,role:`radiogroup`,"aria-label":`Which way`,children:[(0,Z.jsx)(`button`,{className:Ee?`on`:``,"aria-pressed":Ee,onClick:()=>De(!0),children:`Along the wall`}),(0,Z.jsx)(`button`,{className:Ee?``:`on`,"aria-pressed":!Ee,onClick:()=>De(!1),children:`Out into the room`})]}),Ie(`Apart (start to start)`,Ve,Ae),ke!==null&&ke!==Be&&(0,Z.jsx)(`button`,{className:`link`,onClick:()=>Ae(null),children:`Side by side, touching`}),(0,Z.jsxs)(`button`,{className:`primary`,onClick:()=>Fe&&e.run({name:`design.copy`,inputs:{...Fe,count:we,dx:Ee?Ve:0,dy:Ee?0:Ve}}),children:[`Make `,we===1?`a copy`:`${we} copies`]})]}),C===`name`&&R&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Name `,R.name]}),(0,Z.jsx)(`input`,{"aria-label":`New name`,value:Me,placeholder:R.name,onChange:e=>Ne(e.target.value),onKeyDown:t=>t.key===`Enter`&&Me.trim()&&(e.run({name:`design.rename`,inputs:{...Fe,name:Me}}),Ne(``))}),(0,Z.jsx)(`button`,{disabled:!Me.trim(),onClick:()=>(e.run({name:`design.rename`,inputs:{...Fe,name:Me}}),Ne(``)),children:`Name it`})]}),C===`delete`&&R&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`strong`,{children:[`Take `,R.name,` away?`]}),(0,Z.jsxs)(`button`,{className:`danger`,onClick:()=>{e.run({name:`design.remove`,inputs:Fe}),e.onUnpick(),P(`select`)},children:[`Delete `,R.name]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Undo brings it back.`})]}),(C===`copy`||C===`name`||C===`delete`)&&!R&&(0,Z.jsx)(`p`,{className:`muted small`,children:`Pick a shape first: click it in 3D.`})]})]}),(0,Z.jsxs)(`div`,{className:`sketch-status`,role:`status`,children:[rt,(0,Z.jsx)(`span`,{className:`sketch-status-more`,children:e.touch?` · Press and hold a tool to enter dimensions`:` · Right-click a tool to enter dimensions · type leg = 28 to name a size · a tool's letter, typed first, picks that tool`})]})]})}var ap=new Set([`box`,`line`,`rect`,`circle`,`move`,`rotate`,`copy`,`delete`]);function op(e,t,n,r=1,i=!1,a=`flat`,o=null,s=null){if(s&&!t&&(e===`move`||e===`copy`))return s.endsWith(`.`)?s:`${s}.`;if(o&&!t&&!i&&Zf.has(e))return tp(e,o);let c=sp(e,t,n,r,i)??``;return!i&&pf.has(e)&&!t&&(c=`${c} ${hf(a)}.`),i&&e===`push`&&!t?`Press on a face and drag it out or in; or tap it, key in how far and Enter (−1 pulls it in).`:i?c.replace(/Shift-click adds more/g,`Pick more adds more`).replace(/Ctrl: a mirrored copy/g,`Copy on the pad: a mirrored copy`).replace(/Ctrl makes (a )?copy/g,`Copy on the pad makes a copy`).replace(/Right-click/g,`Press and hold`).replace(/right-click/g,`press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/the mouse/g,`your finger`):c}function sp(e,t,n,r,i=!1){let a=!!t?.b;if(t?.target.kind===`floor`&&t.target.stand){let n=t.target.stand.axis===`y`?`front`:`side`;return a&&!of(e,t,{finger:i,pullOn:ge(),riseOn:z.get()})?`Standing up, facing the ${n}, flat: Push/Pull (P) pulls it out to its thickness, or type how thick and Enter (3/4). It's a new piece.`:a?`Standing up, facing the ${n}: pull it out to its thickness and click, or type how thick and Enter (3/4). It's a new piece.`:t.shape===`line`?`Standing up, facing the ${n}: click point to point (A for an arc), close it on the first point.`:`Standing up, facing the ${n}: click the other corner, or type the size and Enter: 12,6`}if(a&&t.depth&&t.target.kind===`face`&&!t.whole){let e=ef(t,t.depth,!!t.apart),r=n?yr(Or(n.steps)):null,i=t.target.face.axis,a=r?i===`x`?r.x1-r.x0:i===`y`?r.y1-r.y0:r.z1-r.z0:void 0;return`${nf(e,n?.name??`the piece`,a)}. Click to set it, or type how far and Enter.`}let o=t?.target.kind===`floor`,s=o?`The shape is closed and flat. Move up and click to give it height, or type the height and Enter (3/4).`:`The shape is closed. Move out or in and click, or type how far and Enter (1, or −1 to pull in).`,c=t&&of(e,t,{finger:i,pullOn:ge(),riseOn:z.get()})?o?`Raise it with the mouse and click, or type its height and Enter (30)`:`Push it out or pull it in with the mouse and click, or type how far and Enter (1, or −1 to pull in)`:o?`It's flat. Push/Pull (P) raises it with the mouse, or type its height and Enter (30)`:`It's flat. Push/Pull (P) moves it out or in, or type how far and Enter (1, or −1 to pull in)`;switch(e){case`select`:return n&&r>1?`${n.name} is one of ${r} linked copies (the light blue ones): change its shape and they all change. Right-click it for more.`:n?`${n.name} is picked. Delete takes it away; P pushes or pulls a face; right-click it for Enter dimensions, a name or a component.`:`Click a shape to pick it; Shift-click adds more; drag a box on the empty floor to pick everything in it. Right-click to name, group, turn or delete.`;case`box`:return a&&t?.piece?`Pull the new piece out from the face with the mouse and click, or type how far and Enter: 16. Type 3/4,3 and Enter to change its footprint.`:a?`${c}. Type 36,24 and Enter to change its footprint, or 36,24,30 for the whole box (width left to right, depth, height).`:t?`Click the other corner (or let go), or type the size and Enter: 36,24 (width left to right, then depth). Add the height for the whole box: 36,24,30`:k.get()?`From the center: Box makes a new piece. Press where its middle goes, on the floor or any face of a shape, and drag out (or click the middle, then a corner). Right-click Box to start at a corner.`:`Box makes a new piece: press on the floor or any face of a shape and drag the box's footprint (or click one corner, then the other). Rectangle shapes the piece you draw on.`;case`rect`:return a?`${c}. Type 12,6 (width left to right, then the other way) and Enter to change its size, 12,6,1 for all three, or @3/4,2 to place it from the edges.`:t?`Click the other corner (or let go), or type the size and Enter: 12,6 (width left to right, then the other way). A third number finishes it: 12,6,1`:k.get()?`From the center: press where the middle goes (a face or the floor) and drag out, or click the middle, then a corner. Right-click Rectangle to start at a corner.`:`Press on a face (or the floor) and drag a rectangle, or click one corner, then the other. Pushing or pulling it shapes that piece; Box makes a new one.`;case`circle`:return a?`${c}. Type ⌀3 and Enter to change its size, or ⌀ and height together: 3,30.`:t?`Click the edge (or let go), or type the diameter and Enter: 3`:`Press on a face (or the floor) for the center and drag out the circle; it snaps to centers and middles.`;case`arc`:return a?s+` r1 rounds the corners; Backspace opens it again.`:t?.arcEnd?`Move to bulge it and click, or type how far it bulges (r6 for its radius) and Enter.`:t?`Click the arc's end · A switches to straight sides · click the first point (or Enter) to close · Backspace takes a point back`:`Click where the arc starts, on a face or the floor.`;case`line`:return a?s+` r1 rounds the corners; Backspace opens it again.`:t?`Click the next point · → ← ↑ hold it red, green, blue · type a length and Enter · click the first point (or Enter) to close · Backspace takes a point back`:`Click point to point on a face (or the floor); close the shape on the first point.`;case`push`:return a?`${c}.`:n?`Click a face of ${n.name}, then push or pull it on its card.`:`Click a face of a shape.`;case`offset`:return t?.offset?t.offsetEdge?`Move to set how far from the edge (shown by the mouse) and click, or type it and Enter: 3/8. Esc to pick another.`:`Move to set how far in (shown by the mouse) and click, or type it and Enter: 3/4. Esc to pick another.`:t?`Set. Push/Pull (P) moves it out or in, or type how far and Enter (−1 pulls it in).`:n?`Move over a face: it lights up, or one edge near the mouse. Click the one to offset, or type how far to offset the face picked.`:`Move over a face: it lights up, or one edge near the mouse. Click the one to offset.`;case`follow`:return`Draw the profile (Line or Arc), press W, then click the edges of a face (its middle for all round) and Enter. d1 and Enter: a round rod.`;case`edge`:return`Move along a shape: its edges light up. Click one (or the middle of a face for all four), then type the size and Enter: 1/4 for a round-over, c1/4 for a chamfer (Enter alone: the last size).`;case`move`:return`Press on a shape and drag it (or click, move, click). Drop it on another shape's corner to butt them up: it stays held there (its chip lets go). → ← hold red, green · type a distance (or across,out,up: 18,0,30) and Enter · Ctrl makes a copy.`;case`copy`:return`Press on a shape and drag the copy away (or click, move, click). Then type x4 and Enter for a row of 4 that far apart, or /4 for 4 equal spaces between the first and the copy.`;case`angle`:return`Pick End, Taper or Lean beside the tool. End: click the end of a piece, type 45 and Enter for a miter (b45 for a bevel); the half you click keeps the long point. Taper: click the sides that slope in (A for all four), type 6,3/4 and Enter. Lean: click its foot, then where its top leans to (or type the degrees).`;case`board`:return`Pick the stock above, click where the board starts, then where it ends (or type its length and Enter: 30, or 30,4 for a width too). Ctrl puts it on the other side of the line.`;case`rotate`:return`Click a shape and swing it about its middle (15° steps), click to set; or type an angle and Enter.`;case`mirror`:return n?`Click a face to mirror across it, or press → ← ↑ and click a point (red, green, blue). Enter after an arrow flips it where it stands. Ctrl: a mirrored copy.`:`Click a shape to pick it, then click what to mirror it across.`;case`scale`:return n?`Drag a corner (the opposite one stays put). → wide ← deep ↑ tall holds it to one way. Or type a factor (1.5) or a size (30") and Enter.`:`Click a shape to pick it, then drag one of its corners.`;case`dim`:return`Click two points, then move to pull the line out and click. Click a distance to pick it; Delete takes it away.`;case`tape`:return`Click two points to read the distance. Or click a point (an edge), move the way you mean, type a distance and Enter for a guide line there. Right-click Tape to take the guides away.`;case`section`:return`Click a face to cut the view there, parallel to it. Drag to move the cut, or type how far in and Enter (1/2). X again turns it off.`;case`name`:return n?`Type a new name for ${n.name}.`:`Click a shape to name it.`;case`delete`:return`Click a shape to take it away. Undo brings it back.`}}function cp(){let e=cf(Wf);return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sketch-stock`,role:`radiogroup`,"aria-label":`Which angled cut`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Cut`}),(0,Z.jsx)(`div`,{className:`sketch-choice`,children:Uf.map(t=>(0,Z.jsxs)(`button`,{role:`radio`,"aria-checked":e===t.mode,className:e===t.mode?`on`:``,title:t.words,onClick:()=>Wf.set(t.mode),children:[(0,Z.jsx)(`strong`,{children:t.label}),(0,Z.jsx)(`span`,{className:`sketch-stock-size`,children:t.words})]},t.mode))})]})}function lp(e){let t=cf(Pf),n=Ff(e.stock,t),r=t=>ti(t,e.display);return(0,Z.jsxs)(`div`,{className:`sketch-tool-panel sketch-stock`,role:`radiogroup`,"aria-label":`Board stock`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Stock`}),e.stock.length===0&&(0,Z.jsx)(`p`,{className:`muted small`,children:`No stock yet: give a material a board width in the materials list.`}),(0,Z.jsx)(`div`,{className:`sketch-choice`,children:e.stock.map(e=>(0,Z.jsxs)(`button`,{role:`radio`,"aria-checked":n?.id===e.id,className:n?.id===e.id?`on`:``,title:`${e.name}: ${r(e.thickness)} × ${r(e.width)}${e.guess?` (a best guess, not measured in this shop yet)`:``}`,onClick:()=>Pf.set(e.id),children:[(0,Z.jsx)(`strong`,{children:e.short}),(0,Z.jsxs)(`span`,{className:`sketch-stock-size`,children:[r(e.thickness),` × `,r(e.width),e.guess?` ?`:``]})]},e.id))}),e.stock.some(e=>e.guess)&&(0,Z.jsx)(`span`,{className:`muted small`,children:`? sizes not measured yet`})]})}function up(e){return e.phone?(0,Z.jsxs)(`div`,{className:`sketch-strip`,children:[e.children,e.end&&(0,Z.jsx)(`div`,{className:`sketch-strip-end`,children:e.end})]}):(0,Z.jsx)(Z.Fragment,{children:e.children})}function dp(e,t,n){if(t.left<e.left)return t.left-e.left-4;let r=e.right-n;return t.right>r?t.right-r:0}var fp=`cabinetcad.phoneToolRows`;function pp(e){try{return typeof localStorage<`u`&&localStorage.getItem(e)===`1`}catch{return!1}}function mp(e,t){try{t?localStorage.setItem(e,`1`):localStorage.removeItem(e)}catch{}}var hp=34;function gp(e,t){return t===`depth`?e===`dowels`?`Hole depth, each side`:e===`pocket`?`Pocket depth`:e===`screws`?`Pilot depth into the end`:`Depth`:t===`diameter`?e===`dowels`?`Dowel diameter`:e===`pocket`?`Pocket hole`:`Pilot hole`:{length:`Tenon length`,thickness:`Tenon thickness`,shoulder:`Shoulder, each side`,spacing:`No farther apart than`,inset:e===`pocket`?`In from the end and the joint`:`In from each end`}[t]??t}function _p(e){let t=e.crossing,n={roomId:e.roomId,designId:t.receiver.id,joints:[t.joints[0].id,t.joints[1].id]},r=t=>{e.run(t),e.onDone()};return(0,Z.jsxs)(`div`,{className:`join-crossing`,children:[(0,Z.jsxs)(`span`,{className:`small`,children:[(0,Z.jsx)(V,{name:`warn`,size:14}),` `,In(t),`.`]}),(0,Z.jsxs)(`div`,{className:`join-way`,children:[!t.mitered&&(0,Z.jsx)(`button`,{title:`Cut each tenon's end at 45° where the two meet`,onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`miter`}}),children:`Miter the ends`}),t.shorter&&(0,Z.jsx)(`button`,{onClick:()=>r({name:`design.uncross`,inputs:{...n,how:`shorten`}}),children:Nn(t.shorter)}),t.offset&&!t.mitered&&(0,Z.jsx)(`button`,{onClick:()=>r({name:`design.move`,inputs:{roomId:e.roomId,designId:t.offset.designId,z:Math.round((t.offset.from+t.offset.dz)*1e6)/1e6}}),children:An(t.offset)})]})]})}function vp(e,t,n,r){if(n.receiverSteps.length===0)return``;let i=n.contact.receiver.id===e.id?e:t,a={id:`preview`,type:`tenon`,role:`receiver`,with:n.contact.inserted.id,partner:n.contact.inserted.name,sizes:{},words:``},o={...i,steps:[...i.steps,...n.receiverSteps],joints:[...(i.joints??[]).filter(e=>e.with!==a.with),a]},s=Rn(r.map(e=>e.id===o.id?o:e)).find(e=>e.receiver.id===o.id&&e.joints.some(e=>e.id===`preview`))?.joints.find(e=>e.id!==`preview`);return s?`This tenon will cross ${s.partner}'s inside ${i.name}. Cut it, then miter or shorten them, or set one rail lower.`:``}function yp(e){let[t,n]=(0,Y.useState)(!1),[r,i]=(0,Y.useState)(e.startType),[a,o]=(0,Y.useState)({}),{a:s,b:c}=e,l=nr(s,c,t);if(typeof l==`string`)return(0,Z.jsx)(`p`,{className:`muted small`,children:l});let u=Xn(l),d=r&&u.includes(r)?r:u[0],f=e.defaults(d,l.stock,l.into,a.diameter),m={...f.sizes,...a},h=ar(s,c,d,m,`preview`,t),g=(s.joints??[]).find(e=>e.with===c.id),_=d===`tenon`&&typeof h!=`string`?vp(s,c,h,e.designs??[s,c]):``;return(0,Z.jsxs)(`div`,{className:`join-choices`,children:[(0,Z.jsx)(`div`,{className:`shape-menu-faces two`,children:u.map(e=>(0,Z.jsx)(`button`,{className:e===d?`on`:``,"aria-pressed":e===d,onClick:()=>{i(e),o({})},children:Ar[e]},e))}),(0,Z.jsxs)(`div`,{className:`join-way`,children:[(0,Z.jsxs)(`span`,{className:`small`,children:[l.inserted.name,` goes into `,l.receiver.name]}),(0,Z.jsx)(`button`,{onClick:()=>{n(!t),o({})},children:`Swap`})]}),Qn[d].map(t=>(0,Z.jsx)(p,{label:gp(d,t),value:m[t],display:e.display,inputUnit:e.inputUnit,onCommit:e=>o(n=>({...n,[t]:e}))},`${d}-${t}`)),f.unconfirmed.length>0&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[(0,Z.jsx)(V,{name:`guess`,size:14}),` Starting sizes are guesses, not confirmed. Change them here, or for the whole job under Sketchpad joinery in the settings.`]}),typeof h==`string`?(0,Z.jsx)(`p`,{className:`field-error`,children:h}):(0,Z.jsxs)(`ul`,{className:`join-words small`,children:[(0,Z.jsxs)(`li`,{children:[h.contact.receiver.name,`: `,h.words.receiver]}),(0,Z.jsxs)(`li`,{children:[h.contact.inserted.name,`: `,h.words.inserted]}),f.hardware&&h.count>0&&(0,Z.jsxs)(`li`,{children:[`To buy: `,h.count,` × `,f.hardware]})]}),_&&(0,Z.jsxs)(`p`,{className:`join-crossing small`,children:[(0,Z.jsx)(V,{name:`warn`,size:14}),` `,_]}),g&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Already joined (`,Ar[g.type].toLowerCase(),`): this replaces it.`]}),(0,Z.jsx)(`p`,{className:`muted small`,children:`Joints are cut by hand: these pieces don't go to the CNC.`}),(0,Z.jsx)(`button`,{className:`primary`,disabled:typeof h==`string`,onClick:()=>{e.run({name:`design.joint`,inputs:{roomId:e.roomId,designIds:[s.id,c.id],type:d,sizes:m,...f.hardware?{hardware:f.hardware}:{},...t?{swap:!0}:{}}}),e.onDone()},children:`Cut the joint`})]})}function bp(e){let t=e.design.joints??[];if(t.length===0)return null;let n=Rn(e.designs??[e.design]).filter(t=>t.receiver.id===e.design.id||t.joints.some(t=>t.with===e.design.id));return(0,Z.jsxs)(`div`,{className:`shape-menu-build join-list`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Joinery (cut by hand):`}),n.map(t=>(0,Z.jsx)(_p,{roomId:e.roomId,crossing:t,run:e.run,onDone:e.onDone},`${t.receiver.id}-${t.joints[0].id}-${t.joints[1].id}`)),t.map(t=>(0,Z.jsxs)(`div`,{className:`join-way`,children:[(0,Z.jsx)(`span`,{className:`small`,children:t.words}),(0,Z.jsx)(`button`,{title:`Take the ${Ar[t.type].toLowerCase()} out of both pieces`,onClick:()=>{e.run({name:`design.unjoint`,inputs:{roomId:e.roomId,designId:e.design.id,joint:t.id}}),e.onDone()},children:`Take apart`})]},t.id))]})}function xp(e){let[t,n]=(0,Y.useState)(!1);return t?(0,Z.jsx)(Sp,{...e}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>n(!0),title:`What it's made of (the cut list uses it), wood or paint, and which way the grain runs`,children:`Material and finish…`})}function Sp(e){let t=e.shapes[0],n={roomId:e.roomId,designIds:e.shapes.map(e=>e.id)},r=t=>e.run({name:`design.paint`,inputs:{...n,...t}}),i=e.shapes.length===1?e.face:null,a=i?t.faces?.[i]:void 0,o=t=>e.run({name:`design.paintFace`,inputs:{...n,face:i,...t}}),s=[...e.materials.values()].filter(e=>!e.bends),c=(e,t,n)=>(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:n}),(0,Z.jsxs)(`select`,{value:e,onChange:e=>t(e.target.value||null),children:[(0,Z.jsx)(`option`,{value:``,children:`None`}),pe.map(e=>(0,Z.jsx)(`option`,{value:Te(e),children:Te(e)},Te(e)))]})]}),l=(e,t,n)=>(0,Z.jsxs)(`div`,{className:`look-woods`,role:`group`,"aria-label":n,children:[(0,Z.jsx)(`button`,{className:e?``:`on`,"aria-pressed":!e,onClick:()=>t(null),children:`No wood`}),ze.map(n=>(0,Z.jsxs)(`button`,{className:e===n.name?`on`:``,"aria-pressed":e===n.name,onClick:()=>t(n.name),children:[(0,Z.jsx)(`i`,{style:{background:n.swatch},"aria-hidden":`true`}),n.name]},n.name))]});return(0,Z.jsxs)(`div`,{className:`shape-menu-build look-menu`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Made of`}),(0,Z.jsxs)(`select`,{value:t.material??``,onChange:e=>r({material:e.target.value||null}),children:[(0,Z.jsx)(`option`,{value:``,children:`Chosen by its size`}),s.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),l(t.finish?.wood,e=>r({wood:e}),`Wood`),c(t.finish?.paint??``,e=>r({paint:e}),`Paint`),(0,Z.jsx)(`button`,{"aria-pressed":!!t.grainTurn,className:t.grainTurn?`on`:``,onClick:()=>r({grainTurn:!t.grainTurn}),title:`The grain runs the long way; turned, it runs across`,children:`Turn the grain`}),i&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`span`,{className:`muted small`,children:[`Just the face you clicked (`,i,`):`]}),l(a?.wood,e=>o({wood:e}),`${i} face wood`),c(a?.paint??``,e=>o({paint:e}),`Face paint`),(0,Z.jsx)(`button`,{"aria-pressed":!!a?.band,className:a?.band?`on`:``,onClick:()=>o({band:!a?.band}),children:`Edgeband this face`})]})]})}var Cp={combine:`Combine`,subtract:`Subtract`,intersect:`Intersect`},wp={combine:`One solid of them all`,subtract:`Cut the others out of it`,intersect:`Keep only where they overlap`};function Tp(e){let t=e.picked.map(t=>e.designs.find(e=>e.id===t)).filter(e=>!!e),[n,r]=(0,Y.useState)(t[0]?.id??``),[i,a]=(0,Y.useState)(!1);if(t.length<2)return null;let o=t=>e.act({name:`design.solid`,inputs:{roomId:e.roomId,designIds:[n,...e.picked.filter(e=>e!==n)],op:t,...i?{keep:!0}:{}}});return(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Result is`}),(0,Z.jsx)(`select`,{"aria-label":`Which shape is kept, and cut from`,value:n,onChange:e=>r(e.target.value),children:t.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Z.jsxs)(`label`,{className:`check`,children:[(0,Z.jsx)(`input`,{type:`checkbox`,checked:i,onChange:e=>a(e.target.checked)}),` Keep the others too`]}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:Fr.map(e=>(0,Z.jsx)(`button`,{title:wp[e],onClick:()=>o(e),children:Cp[e]},e))})]})}function Ep(e){let[t,n]=(0,Y.useState)(null),[r,i]=(0,Y.useState)(ei(1)),a=e.design,o=a.steps.flatMap((e,t)=>e.kind===`solid`?[{s:e,i:t}]:[]);if(!o.length)return null;let s=(t,n)=>e.run({name:`design.setSolid`,inputs:{roomId:e.roomId,designId:a.id,step:t,...n}});return(0,Z.jsx)(`div`,{className:`shape-menu-build`,children:o.map(({s:o,i:c})=>(0,Z.jsxs)(`div`,{className:`solid-step`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:gr(o)}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:Fr.map(e=>(0,Z.jsx)(`button`,{className:o.op===e?`on`:``,"aria-pressed":o.op===e,title:wp[e],onClick:()=>o.op!==e&&s(c,{op:e}),children:Cp[e]},e))}),e.display&&e.inputUnit&&o.pieces.map((a,o)=>{let l=`${c}.${o}`,u=a.steps[0],d=u?.kind===`block`&&!u.poly&&!u.sweep?u:null,f=(t,n,r)=>(0,Z.jsx)(p,{label:t,value:r,display:e.display,inputUnit:e.inputUnit,onCommit:e=>s(c,{piece:o,[n]:e,...d?.round&&n===`width`?{depth:e}:{}})});return t===l?(0,Z.jsxs)(`div`,{className:`solid-piece`,children:[(0,Z.jsx)(`strong`,{className:`small`,children:a.name}),d&&f(d.round?`Across`:`Width`,`width`,d.width),d&&!d.round&&f(`Depth`,`depth`,d.depth),d&&f(`Height`,`height`,d.height),(0,Z.jsx)(p,{label:`Move it by`,value:r,display:e.display,inputUnit:e.inputUnit,onCommit:i}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Z.jsxs)(`button`,{onClick:()=>s(c,{piece:o,dx:-r}),title:`Toward wall 1's left end`,children:[(0,Z.jsx)(V,{name:`left`}),` Left`]}),(0,Z.jsxs)(`button`,{onClick:()=>s(c,{piece:o,dx:r}),title:`Toward wall 1's right end`,children:[`Right `,(0,Z.jsx)(V,{name:`right`})]}),(0,Z.jsxs)(`button`,{onClick:()=>s(c,{piece:o,dy:-r}),title:`Toward wall 1`,children:[(0,Z.jsx)(V,{name:`up`}),` Back`]}),(0,Z.jsxs)(`button`,{onClick:()=>s(c,{piece:o,dy:r}),title:`Out into the room`,children:[`Out `,(0,Z.jsx)(V,{name:`down`})]}),(0,Z.jsx)(`button`,{onClick:()=>s(c,{piece:o,dz:r}),children:`Up`}),(0,Z.jsx)(`button`,{onClick:()=>s(c,{piece:o,dz:-r}),children:`Down`})]})]},l):(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>n(l),children:[`Move or size `,a.name,`…`]},l)}),(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.run({name:`design.takeApart`,inputs:{roomId:e.roomId,designId:a.id,step:c}}),e.onDone()),title:`Take this step off: the shapes that went into it come back`,children:`Take apart`})]},c))})}var Dp=[`x`,`y`,`z`];function Op(e){let t=e[0];if(!t)return null;let n=[];for(let r of e){let e=yr(Or(Br(r.steps)));if(e)for(let i of[e.x0,e.x1])for(let a of[e.y0,e.y1])for(let o of[e.z0,e.z1])n.push(Zr(t,vr(r,{x:i,y:a,z:o})))}if(!n.length)return null;let r={x:Math.min(...n.map(e=>e.x)),y:Math.min(...n.map(e=>e.y)),z:Math.min(...n.map(e=>e.z))},i={x:Math.max(...n.map(e=>e.x)),y:Math.max(...n.map(e=>e.y)),z:Math.max(...n.map(e=>e.z))};return{corners:Array.from({length:8},(e,n)=>vr(t,{x:n&1?i.x:r.x,y:n&2?i.y:r.y,z:n&4?i.z:r.z})),size:{x:i.x-r.x,y:i.y-r.y,z:i.z-r.z},first:t}}var kp=e=>7-e;function Ap(e,t){let n=e.flatMap(e=>Op([e])?.corners??[]);if(!n.length)return null;let r=(Math.min(...n.map(e=>e[t]))+Math.max(...n.map(e=>e[t])))/2;return{n:{x:0,y:0,z:0,[t]:1},d:Math.round(r*1e6)/1e6}}function jp(e,t,n,r){let i=e.split(`,`).map(e=>e.trim());if(i.length!==1&&i.length!==3)return{ok:!1,error:`One number, or three: wide,deep,tall`};let a=(e,n)=>{let i=/^(\d+(\.\d*)?|\.\d+)\s*(%?)$/.exec(e);if(i)return Number(i[1])/(i[3]?100:1);if(!n)return`A size needs a direction: press → (wide), ← (deep) or ↑ (tall) first. A plain number (1.5) scales evenly.`;let a=r(e);return a.ok?t[n]>0?a.mm/t[n]:`There's nothing that way to scale.`:a.error},o={x:1,y:1,z:1};if(i.length===3)for(let[e,t]of i.entries()){if(!t)continue;let n=a(t,Dp[e]);if(typeof n==`string`)return{ok:!1,error:n};o[Dp[e]]=n}else{if(!i[0])return{ok:!1,error:`Type a factor (1.5) or a size (30").`};let e=a(i[0],n);if(typeof e==`string`)return{ok:!1,error:e};o=n?{...o,[n]:e}:{x:e,y:e,z:e}}return Object.values(o).some(e=>!(e>=.01&&e<=100))?{ok:!1,error:`That's a factor from 0.01 to 100.`}:{ok:!0,fx:o.x,fy:o.y,fz:o.z}}var Mp=e=>String(Math.round(e*1e3)/1e3);function Np(e,t,n){let r=`${n(t.x*e.fx)} wide × ${n(t.y*e.fy)} deep × ${n(t.z*e.fz)} tall`;return Math.abs(e.fx-e.fy)<1e-9&&Math.abs(e.fy-e.fz)<1e-9?`× ${Mp(e.fx)}: ${r}`:r}function Pp(e,t,n){if(e.steps.length<2)return null;let r=Ze(Xe),i=fr(e,r);if(typeof i==`string`)return null;let a=t.filter(e=>Math.abs((n?.get(e.id)?.thickness??-1)-i.wall)<=.26),o=ur(i);return{sheets:a,open:o,wall:r(i.wall),words:`Its walls are ${r(i.wall)}: it can stay one solid block with a pocket, or be a box of ${r(i.wall)} boards joined at the corners, open at the ${o.join(` and `)}.`}}function Fp(e){let t=e.design,[n,r]=(0,Y.useState)(!1),[i,a]=(0,Y.useState)(t.group??t.name),o={roomId:e.roomId,designId:t.id},[s,c]=(0,Y.useState)(!1),[l,u]=(0,Y.useState)(t.name),[d,f]=(0,Y.useState)(!1),p=Pp(t,e.sheets??[],e.materials),m=p?p.sheets:e.sheets??[],[h,g]=(0,Y.useState)(t.build?.materialId??m[0]?.id??``),[_,v]=(0,Y.useState)(t.build?[...t.build.open]:p?p.open:[`front`]),[y,b]=(0,Y.useState)(t.build?.corners??`butt`),x=t.steps.every((e,t)=>t===0||e.kind===`sweep`)&&t.steps[0].kind===`block`&&!t.steps[0].round&&!t.steps[0].poly&&!t.steps[0].sweep,S=t=>{e.run(t),e.onClose()},C=e.materials?Fn(t,e.materials,e.designs):null;return e.picked&&e.picked.length>1?(0,Z.jsx)(zp,{...e,picked:e.picked,designs:e.designs??[],act:S}):(0,Z.jsxs)(`div`,{className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Z.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Z.jsx)(`strong`,{children:t.name}),t.component&&(0,Z.jsxs)(`span`,{className:`muted small`,children:[` · `,e.linked>1?`one of ${e.linked} linked copies`:`a component`]})]}),e.onDimensions&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>{e.onDimensions(),e.onClose()},children:`Enter dimensions…`}),e.onPattern&&Oi(t)&&(0,Z.jsx)(`button`,{role:`menuitem`,title:`Print it at true size across pages, to glue to the stock and cut to the line`,onClick:()=>{e.onPattern(),e.onClose()},children:`Full-size pattern…`}),s?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:n=>{n.preventDefault(),l.trim()&&l.trim()!==t.name?S({name:`design.rename`,inputs:{...o,name:l}}):e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name`,autoFocus:!0,value:l,onChange:e=>u(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Name it`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>c(!0),children:`Name…`}),t.follows&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[`Keeps up with its named sizes: `,Wn(t.follows),`.`]}),(0,Z.jsx)(bp,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.designs?{designs:e.designs}:{}}),(0,Z.jsx)(Ep,{roomId:e.roomId,design:t,run:e.run,onDone:e.onClose,...e.join?{display:e.join.display,inputUnit:e.join.inputUnit}:{}}),e.materials&&(0,Z.jsx)(xp,{roomId:e.roomId,shapes:[t],materials:e.materials,face:e.face??null,run:e.run}),e.materials&&(t.cnc||!C)&&(0,Z.jsxs)(`button`,{role:`menuitemcheckbox`,"aria-checked":!!t.cnc,onClick:()=>S({name:`design.confirmCnc`,inputs:{...o,on:!t.cnc}}),title:`Cut on the sheet with the cabinet parts: its outline, and the holes, pockets, dados and rabbets drawn on one face. Air-cut it first.`,children:[t.cnc?(0,Z.jsx)(V,{name:`checked`}):(0,Z.jsx)(V,{name:`unchecked`}),` Cut this on the CNC`]}),C&&(0,Z.jsxs)(`p`,{className:`muted small`,children:[t.cnc?`Ticked, but cut by hand`:`Cut by hand, not on the CNC`,`: `,C,`.`]}),e.onSaveToLibrary&&(n?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),i.trim()&&e.onSaveToLibrary(i),e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:i,onChange:e=>a(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>r(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),t.component?(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.makeUnique`,inputs:o}),title:`Cut this one loose: change it without changing the others`,children:`Make unique`}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.makeComponent`,inputs:o}),title:`Its copies stay linked: change the shape of one and they all change`,children:`Make component`}),p&&!t.build&&!d&&(0,Z.jsx)(`span`,{className:`muted small shape-menu-note`,children:p.words}),e.sheets&&e.sheets.length>0&&p&&m.length===0&&(0,Z.jsxs)(`span`,{className:`muted small shape-menu-note`,children:[`No sheet in your materials is `,p.wall,` thick, so it can't be made of boards yet.`]}),m.length>0&&(x||p)&&(d?(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[p&&(0,Z.jsx)(`span`,{className:`muted small`,children:p.words}),(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:`Made of`}),(0,Z.jsx)(`select`,{value:h,onChange:e=>g(e.target.value),children:m.map(e=>(0,Z.jsx)(`option`,{value:e.id,children:e.name},e.id))})]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Left open (tap to change):`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:Wr.map(e=>(0,Z.jsx)(`button`,{className:_.includes(e)?`on`:``,"aria-pressed":_.includes(e),disabled:!!p&&p.open.includes(e),onClick:()=>v(_.includes(e)?_.filter(t=>t!==e):[..._,e]),children:e},e))}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Corners:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces two`,children:[`butt`,`mitered`].map(e=>(0,Z.jsx)(`button`,{className:y===e?`on`:``,"aria-pressed":y===e,onClick:()=>b(e),children:e},e))}),(0,Z.jsx)(`button`,{className:`primary`,onClick:()=>S({name:`design.build`,inputs:{...o,materialId:h,open:_,corners:y}}),children:p?`Build it of boards`:`Build it of panels`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>f(!0),title:`Turn it into panels of a sheet you have, on the cut list (Make It Buildable)`,children:t.build?`Change its panels…`:p?`Make it buildable: a box of boards…`:`Make it buildable…`})),t.build&&!d&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.build`,inputs:{...o,materialId:null}}),children:`A solid shape again`}),(0,Z.jsx)(Ip,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`this`}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.move`,inputs:{...o,...Jr(t,t.at.angle+90)}}),children:[`Turn `,(0,Z.jsx)(V,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>S({name:`design.move`,inputs:{...o,...Jr(t,t.at.angle-90)}}),children:[`Turn 90° `,(0,Z.jsx)(V,{name:`rotate`})]}),(0,Z.jsx)(Rp,{roomId:e.roomId,shapes:[t],act:S,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(e=>e!==`dxf`||!!Ei(t)).map(t=>(0,Z.jsx)(`button`,{title:De[t],onClick:()=>(e.onExport(t),e.onClose()),children:Di(t)},t))})]}),(0,Z.jsx)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.remove`,inputs:o}),e.onRemoved(),e.onClose()},children:`Delete`})]})}function Ip(e){return(0,Z.jsxs)(Z.Fragment,{children:[e.seeThrough&&(0,Z.jsx)(`button`,{role:`menuitemcheckbox`,"aria-checked":e.seeThrough.on,onClick:()=>(e.seeThrough.toggle(),e.onClose()),title:e.seeThrough.on?`Draw it solid again`:`Draw it faint, edges and all, to see inside it and behind it. Clicks go through it. Only the view: nothing changes`,children:e.seeThrough.on?`Solid again`:`See through`}),e.onHide&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onHide(),e.onClose()),title:`Out of sight for now. Still in the job and on the cut list`,children:`Hide`}),e.onShowOnly&&(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>(e.onShowOnly(),e.onClose()),title:`Everything else out of sight for now: the other shapes, the walls and cabinets`,children:[`Show only `,e.what]})]})}function Lp(e){let t=[e.first,...e.picked.filter(t=>t!==e.first)],n=n=>(e.act({name:`design.align`,inputs:{roomId:e.roomId,designIds:t,how:n}}),e.onClose()),r=(e,t)=>(0,Z.jsx)(`button`,{title:oi.find(t=>t.how===e).label,onClick:()=>n(e),children:t},e);return(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Line up on the one you right-clicked: flush`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`left`,`Left`),r(`right`,`Right`),r(`front`,`Front`),r(`back`,`Back`),r(`top`,`Top`),r(`bottom`,`Bottom`)]}),(0,Z.jsx)(`span`,{className:`muted small`,children:`Centre`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`middle-x`,`Side to side`),r(`middle-y`,`Front to back`),r(`middle-z`,`Up and down`)]}),t.length>=3&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Space evenly`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[r(`space-x`,`Side to side`),r(`space-y`,`Front to back`),r(`space-z`,`Up and down`)]})]})]})}function Rp(e){let t=t=>{let n=Ap(e.shapes,t);n&&e.act({name:`design.mirror`,inputs:{roomId:e.roomId,designIds:e.shapes.map(e=>e.id),plane:n}})};return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Flip where it stands:`}),(0,Z.jsxs)(`div`,{className:`shape-menu-faces`,children:[(0,Z.jsxs)(`button`,{onClick:()=>t(`x`),title:`Left for right (red)`,children:[(0,Z.jsx)(V,{name:`flipAcross`}),` Left–right`]}),(0,Z.jsx)(`button`,{onClick:()=>t(`y`),title:`Front for back (green)`,children:`Front–back`}),(0,Z.jsxs)(`button`,{onClick:()=>t(`z`),title:`Top for bottom (blue)`,children:[(0,Z.jsx)(V,{name:`flipUp`}),` Top–bottom`]})]})]}),e.onTool&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`mirror`),e.onClose()),title:`Across a face or a plane you click (key I)`,children:`Mirror…`}),(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>(e.onTool(`scale`),e.onClose()),title:`Drag a corner, or type a factor or a size (key S)`,children:`Scale…`})]})]})}function zp(e){let[t,n]=(0,Y.useState)(!1),[r,i]=(0,Y.useState)(e.design.group??e.design.name),a=e.picked.length===2?e.picked.map(t=>e.designs.find(e=>e.id===t)):[],[o,s]=(0,Y.useState)(!1),[c,l]=(0,Y.useState)(!1),u=(0,Y.useRef)(null);(0,Y.useLayoutEffect)(()=>{let e=u.current,t=e?.offsetParent;(o||c)&&e&&t&&(e.style.top=`${Math.max(8,Math.min(e.offsetTop,t.clientHeight-e.offsetHeight-8))}px`)});let d={roomId:e.roomId,designIds:[...e.picked]},f=y(e.designs,e.picked),p=e.design.group&&f===e.design.group?f:null,[m,h]=(0,Y.useState)(!1),[g,_]=(0,Y.useState)(p??``);return(0,Z.jsxs)(`div`,{ref:u,className:`sketch-menu shape-menu`,role:`menu`,style:{left:e.x,top:e.y},onPointerDown:e=>e.stopPropagation(),onContextMenu:e=>e.preventDefault(),children:[(0,Z.jsxs)(`div`,{className:`shape-menu-head`,children:[(0,Z.jsx)(`strong`,{children:f}),p&&(0,Z.jsxs)(`span`,{className:`muted small`,children:[` · a group of `,e.picked.length,` · double-click to go inside`]})]}),m?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),p?g.trim()&&g.trim()!==p?e.act({name:`design.renameGroup`,inputs:{roomId:e.roomId,group:p,to:g}}):e.onClose():e.act({name:`design.group`,inputs:{...d,...g.trim()?{name:g}:{}}})},children:[(0,Z.jsx)(`input`,{"aria-label":`Group name`,autoFocus:!0,placeholder:`Side table`,value:g,onChange:e=>_(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:p?`Name it`:`Group`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>h(!0),title:`One thing: it picks, moves and copies as one, and lists under this name`,children:p?`Rename group…`:`Group these…`}),e.join&&a[0]&&a[1]&&(o?(0,Z.jsx)(yp,{...e.join,roomId:e.roomId,a:a[0],b:a[1],run:e.run,onDone:e.onClose,designs:e.designs}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>s(!0),title:`Dado, rabbet, mortise and tenon, dowels or screws, cut into both`,children:`Join these…`})),c?(0,Z.jsx)(Tp,{roomId:e.roomId,picked:e.picked,designs:e.designs,act:e.act}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>l(!0),title:`Make them one solid, cut one out of another, or keep where they overlap`,children:`Combine, subtract, intersect…`}),p&&(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.ungroup`,inputs:{roomId:e.roomId,group:p}}),children:`Ungroup`}),e.materials&&(0,Z.jsx)(xp,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),materials:e.materials,run:e.run}),e.onSaveToLibrary&&(t?(0,Z.jsxs)(`form`,{className:`shape-menu-name`,onSubmit:t=>{t.preventDefault(),r.trim()&&e.onSaveToLibrary(r),e.onClose()},children:[(0,Z.jsx)(`input`,{"aria-label":`Name in your library`,autoFocus:!0,value:r,onChange:e=>i(e.target.value),onKeyDown:t=>t.key===`Escape`&&e.onClose()}),(0,Z.jsx)(`button`,{type:`submit`,children:`Save`})]}):(0,Z.jsx)(`button`,{role:`menuitem`,onClick:()=>n(!0),title:`Keep it, with a picture and its named sizes, to put into any job`,children:`Save to my library…`})),(0,Z.jsx)(Ip,{onHide:e.onHide,onShowOnly:e.onShowOnly,seeThrough:e.seeThrough,onClose:e.onClose,what:`these`}),(0,Z.jsx)(Lp,{roomId:e.roomId,first:e.design.id,picked:e.picked,act:e.act,onClose:e.onClose}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...d,by:90}}),children:[`Turn `,(0,Z.jsx)(V,{name:`rotateBack`}),` 90°`]}),(0,Z.jsxs)(`button`,{role:`menuitem`,onClick:()=>e.act({name:`design.rotateMany`,inputs:{...d,by:-90}}),children:[`Turn 90° `,(0,Z.jsx)(V,{name:`rotate`})]}),(0,Z.jsx)(Rp,{roomId:e.roomId,shapes:e.designs.filter(t=>e.picked.includes(t.id)),act:e.act,onTool:e.onTool,onClose:e.onClose}),e.onExport&&(0,Z.jsxs)(`div`,{className:`shape-menu-build`,children:[(0,Z.jsx)(`span`,{className:`muted small`,children:`Export:`}),(0,Z.jsx)(`div`,{className:`shape-menu-faces`,children:[`step`,`stl`,`3mf`,`obj`,`dxf`,`shop`].filter(t=>t!==`dxf`||e.designs.some(t=>e.picked.includes(t.id)&&Ei(t))).map(t=>(0,Z.jsx)(`button`,{title:De[t],onClick:()=>(e.onExport(t),e.onClose()),children:Di(t)},t))})]}),(0,Z.jsxs)(`button`,{role:`menuitem`,className:`danger`,onClick:()=>{e.run({name:`design.removeMany`,inputs:d}),e.onRemoved(),e.onClose()},children:[`Delete `,e.picked.length,` shapes`]})]})}function Bp(e){return e===`z`?{u:`width`,v:`depth`,out:`height`}:e===`y`?{u:`width`,v:`height`,out:`depth`}:{u:`depth`,v:`height`,out:`width`}}var Vp=e=>Math.round(e*1e6)/1e6+0;function Hp(e,t,n,r){if(!(r>0))return`A new piece comes out from the face: how far? More than nothing.`;let[i,a]=Hn(t.axis),o={};o[t.axis]=t.side===1?[t.at,t.at+r]:[t.at-r,t.at],o[i]=[n.u0,n.u1],o[a]=[n.v0,n.v1];let s=e.at.angle*Math.PI/180,[c,l]=[o.x[0],o.y[0]],u=Vp(o.z[0]-Pr(e.steps)+(e.at.z??0));return u<-.001?`That would go into the floor.`:{x:Vp(e.at.x+c*Math.cos(s)-l*Math.sin(s)),y:Vp(e.at.y+c*Math.sin(s)+l*Math.cos(s)),z:Math.max(0,u),angle:e.at.angle,width:Vp(o.x[1]-o.x[0]),depth:Vp(o.y[1]-o.y[0]),height:Vp(o.z[1]-o.z[0])}}var Up=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`0`,`0`],[`.`,`.`],[`Backspace`,`Backspace`],[`Enter`,`Enter`]],Wp=[[`7`,`7`],[`8`,`8`],[`9`,`9`],[`/`,`/`],[`Backspace`,`Backspace`],[`4`,`4`],[`5`,`5`],[`6`,`6`],[`,`,`,`],[`more`,`more`],[`1`,`1`],[`2`,`2`],[`3`,`3`],[`-`,`−`],[`hide`,`Hide`],[`0`,`0`],[`.`,`.`],[`Enter`,`Enter`]],Gp=[[`"`,`″ in`],[`@`,`@ edges`,`@3/4,2: place it from the face's edges`],[`r`,`r radius`,`r2: a radius, for arcs and rounded corners`],[`x`,`× copies`,`x4: a row of 4 copies`],[`Escape`,`Esc`]];function Kp(e,t=!1){let n=new KeyboardEvent(`keydown`,{key:e,bubbles:!0});t&&Object.defineProperty(n,"asText",{value:!0}),window.dispatchEvent(n)}var qp=[...`abcdefghijklmnopqrstuvwxyz`,`_`],Jp=[[`+`,`+`],[`-`,`−`],[`*`,`×`],[`/`,`÷`],[`(`,`(`],[`)`,`)`],[`=`,`=`],[`,`,`,`],[` `,`space`]],Yp=[...`1234567890`,`.`];function Xp(e){let t=jf(e.tool),[n,r]=(0,Y.useState)(!0),[i,a]=(0,Y.useState)(!!e.letters),[o,s]=(0,Y.useState)(!1),c=e.send??Kp,l=e=>t=>{t.preventDefault(),t.stopPropagation(),c(e)},u=(e,t=e,n={})=>(0,Z.jsx)(`button`,{className:n.className,"aria-label":n.label,onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),c(e,!0)),children:t},e);if(e.docked&&e.wanted===!1)return null;if(!n)return(0,Z.jsx)(`button`,{className:`keypad-open`,"aria-expanded":!1,onClick:()=>r(!0),title:`Show the number pad`,children:`123`});if(i)return(0,Z.jsxs)(`div`,{className:`keypad keypad-abc${e.docked?` keypad-docked`:``}`,role:`group`,"aria-label":`Letters`,children:[!!e.sizes?.length&&(0,Z.jsx)(`div`,{className:`keypad-names`,children:e.sizes.map(e=>(0,Z.jsx)(`button`,{onPointerDown:t=>(t.preventDefault(),t.stopPropagation(),[...e].forEach(e=>c(e,!0))),children:e},e))}),(0,Z.jsx)(`div`,{className:`keypad-letters`,children:qp.map(e=>u(e))}),(0,Z.jsx)(`div`,{className:`keypad-letters keypad-digits`,children:Yp.map(e=>u(e))}),(0,Z.jsx)(`div`,{className:`keypad-letters keypad-signs`,children:Jp.map(([e,t])=>u(e,t))}),(0,Z.jsxs)(`div`,{className:`keypad-row`,children:[(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!1)),title:`Back to the number pad`,children:`123`}),u(`Backspace`,(0,Z.jsx)(V,{name:`backspace`,size:20}),{label:`Backspace`}),(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),e.stopPropagation(),c(`Escape`)),children:`Esc`}),u(`Enter`,`Enter`,{className:`keypad-enter`})]})]});let d=t.length>0&&(0,Z.jsx)(`div`,{className:`keypad-row keypad-tool`,children:t.map(([e,t,n,r])=>(0,Z.jsxs)(`button`,{title:n,onPointerDown:l(e),children:[r&&(0,Z.jsx)(V,{name:r}),` `,t]},t))}),f=(0,Z.jsx)(`button`,{onPointerDown:e=>(e.preventDefault(),a(!0)),title:`Letters: type a name, or width - 2*t`,children:`ABC`},`abc`);return e.docked?(0,Z.jsxs)(`div`,{className:`keypad keypad-docked`,role:`group`,"aria-label":`Number pad`,children:[d,o&&(0,Z.jsxs)(`div`,{className:`keypad-row keypad-less`,children:[Gp.map(([e,t,n])=>(0,Z.jsx)(`button`,{title:n,onPointerDown:l(e),children:t},e)),f]}),(0,Z.jsx)(`div`,{className:`keypad-keys`,children:Wp.map(([e,t])=>e===`more`?(0,Z.jsx)(`button`,{className:`keypad-more${o?` on`:``}`,"aria-expanded":o,title:`″ in, @ edges, r radius, × copies, Esc, ABC letters`,onClick:()=>s(!o),children:`more`},e):e===`hide`?(0,Z.jsx)(`button`,{className:`keypad-hide`,onClick:()=>(r(!1),s(!1)),title:`Hide the number pad`,children:`Hide`},e):(0,Z.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:l(e),children:e===`Backspace`?(0,Z.jsx)(V,{name:`backspace`,size:20}):t},e))})]}):(0,Z.jsxs)(`div`,{className:`keypad`,role:`group`,"aria-label":`Number pad`,children:[d,(0,Z.jsx)(`div`,{className:`keypad-keys`,children:Up.map(([e,t])=>(0,Z.jsx)(`button`,{className:e===`Enter`?`keypad-enter`:void 0,"aria-label":e===`Backspace`?`Backspace`:void 0,onPointerDown:l(e),children:e===`Backspace`?(0,Z.jsx)(V,{name:`backspace`,size:20}):t},e))}),(0,Z.jsxs)(`div`,{className:`keypad-row`,children:[Gp.map(([e,t,n])=>(0,Z.jsx)(`button`,{title:n,onPointerDown:t=>(t.preventDefault(),c(e)),children:t},e)),f,(0,Z.jsx)(`button`,{className:`keypad-hide`,onClick:()=>r(!1),title:`Hide the number pad`,children:`Hide`})]})]})}var Zp={x:`across`,y:`out`,z:`up`};function Qp(e){let t=e.design,[n,r]=(0,Y.useState)(e.openWay??null),[i,a]=(0,Y.useState)(e.openWay?t.follows?.[e.openWay]?.expr??``:``),o={roomId:e.roomId,designId:t.id},s=t.hold?e.designs.find(e=>e.id===t.hold.to)?.name??`another shape`:``;return(0,Z.jsxs)(Z.Fragment,{children:[[`x`,`y`,`z`].map(s=>{let c=t.follows?.[s];return c?(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[n===s?(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`${t.name}: ${Zp[s]}`,value:i,onChange:e=>a(e.target.value),onKeyDown:t=>{t.key===`Enter`&&i.trim()&&(e.run({name:`design.follow`,inputs:{...o,way:s,expr:i,unit:e.inputUnit}}),r(null)),t.key===`Escape`&&r(null)},onBlur:()=>r(null)}):(0,Z.jsxs)(`button`,{className:`timeline-label`,title:`Placed by name: it follows when the size changes. Click to change it.`,onClick:()=>(a(c.expr),r(s)),children:[Zp[s],` = `,(0,Z.jsx)(`em`,{className:`timeline-typed`,children:c.expr})]}),(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Stop following ${c.expr} (it stays where it is)`,"aria-label":`Stop following ${c.expr}`,onClick:()=>e.run({name:`design.follow`,inputs:{...o,way:s,expr:null}}),children:(0,Z.jsx)(V,{name:`close`,size:14})})]},s):null}),t.hold&&(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip kept`,children:[(0,Z.jsxs)(`span`,{className:`timeline-label`,title:`Dropped on its corner: it stays there when sizes change or that shape moves. To change it, drag it onto another corner.`,children:[`Held to `,(0,Z.jsx)(`em`,{className:`timeline-typed`,children:s}),` (`,cr(t.hold.ways),`)`]}),(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Let go of ${s} (it stays where it is)`,"aria-label":`Let go of ${s}`,onClick:()=>e.run({name:`design.unhold`,inputs:o}),children:(0,Z.jsx)(V,{name:`close`,size:14})})]})]})}function $p(e,t){if(e.kind===`sweep`||e.kind===`block`&&e.sweep){let n=(e.kind,e.sweep),r=lr(n.profile),i=zn(n).reduce((e,t)=>e+t.length,0);return{title:`${e.kind===`sweep`&&e.cut?`Edge profile`:Zn(n.profile)?`Rod`:`Molding`} ${Zn(n.profile)?`⌀${t(r.wide)}`:`${t(r.wide)} × ${t(r.high)}`}, ${t(Math.round(i*64/25.4)*(25.4/64))} run`,value:r.wide,field:`by`}}if(e.kind===`block`)return{title:`${e.poly?`${Vr(e.poly)?`Curved shape`:`Shape`} ${t(e.width)} × ${t(e.depth)}`:e.round?`Cylinder ⌀${t(e.width)}`:`Box ${t(e.width)} × ${t(e.depth)}`}, ${t(e.height)} tall`,value:e.height,field:`height`,...e.exprs?.height?{typed:e.exprs.height}:{}};if(e.kind===`edge`)return{title:`${e.shape===`round`?`Round-over`:`Chamfer`} ${t(e.r)} · ${Mr(e.axis,e.side)}${e.around?`, all around`:``}`,value:e.r,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}};if(e.kind===`solid`||e.kind===`angle`)return{title:gr(e),value:0,field:`by`};if(e.joint)return{title:`Joint: ${e.joint.words}`,value:e.by,field:`by`};let n=e.rect.u1-e.rect.u0,r=e.rect.v1-e.rect.v0;return{title:`${e.poly?Vr(e.poly)?`curved`:`${e.poly.length}-sided`:e.round?`⌀${t(n)}`:`${t(n)} × ${t(r)}`} ${e.through?`hole through`:e.by>0?e.round?`post`:`out`:e.round?`hole`:`pocket`}${e.through?``:` ${e.by>0?`↑`:`↓`}${t(Math.abs(e.by))}`} · ${Mr(e.axis,e.side)}`,value:e.by,field:`by`,...e.exprs?.by?{typed:e.exprs.by}:{}}}var em=(e,t)=>t.place??Bn(e,t.axis,t.rect,!!(t.round||t.poly));function tm(e,t){let n=e[t],r=e[0];if(!n||r?.kind!==`block`)return[];let i=e=>e?{expr:e}:{};if(n.kind===`sweep`||n.kind===`block`&&n.sweep){let e=(n.kind,n.sweep),t=lr(e.profile),r=n.exprs;return Zn(e.profile)?[{key:`profileWide`,label:`across`,mm:t.wide,...i(r?.width)}]:[{key:`profileWide`,label:`profile wide`,mm:t.wide,...i(r?.width)},{key:`profileHigh`,label:`profile high`,mm:t.high,...i(r?.height)}]}if(n.kind===`block`){let e={key:`height`,label:`tall`,mm:n.height,...i(n.exprs?.height)};return n.poly?[e]:n.round?[{key:`width`,label:`across`,mm:n.width,...i(n.exprs?.width)},e]:[{key:`width`,label:`wide`,mm:n.width,...i(n.exprs?.width)},{key:`depth`,label:`deep`,mm:n.depth,...i(n.exprs?.depth)},e]}if(n.kind===`edge`)return[{key:`by`,label:n.shape===`round`?`radius`:`chamfer`,mm:n.r,...i(n.exprs?.by)}];if(n.kind===`solid`||n.kind===`angle`||n.joint)return[];let a=em(r,n),o=[],s=n.rect.u1-n.rect.u0,c=n.rect.v1-n.rect.v0;n.round?o.push({key:`u.size`,label:`across`,mm:s,...i(a.u.size?.expr)}):n.poly||o.push({key:`u.size`,label:`wide`,mm:s,...i(a.u.size?.expr)},{key:`v.size`,label:`high`,mm:c,...i(a.v.size?.expr)});let[l,u]=Hn(n.axis);for(let e of[`u`,`v`]){let t=a[e],s=e===`u`?`left`:`bottom`,c=e===`u`?`right`:`top`,[d,f]=e===`u`?[n.rect.u0,n.rect.u1]:[n.rect.v0,n.rect.v1],p=or(r,e===`u`?l:u);t.low&&o.push({key:`${e}.low`,label:`from ${s}`,mm:d,...i(t.low.expr)}),t.high&&o.push({key:`${e}.high`,label:`from ${c}`,mm:p-f,...i(t.high.expr)}),t.center&&o.push({key:`${e}.low`,label:`centered, from ${s}`,mm:d})}return n.through||o.push({key:`by`,label:n.by>0?`out`:`in`,mm:Math.abs(n.by),...i(n.exprs?.by)}),o}function nm(e,t,n,r,i,a,o){let s=t[n],c=t[0];if(!s||c?.kind!==`block`)return{ok:!1,error:`Which step?`};let l=tr(i,a,o);if(!l.ok)return l;let u=er(i)?i.trim():void 0,d=t=>({ok:!0,call:{name:`design.setStep`,inputs:{...e,step:n,...t}}});if(r===`profileWide`||r===`profileHigh`)return l.mm>0?d({[r]:l.mm,...u?{exprs:{[r===`profileWide`?`width`:`height`]:u,unit:o}}:{}}):{ok:!1,error:`A size has to be more than nothing.`};if(s.kind===`sweep`)return{ok:!1,error:`Which number?`};if(s.kind===`block`){let e=s.round&&r===`width`;return d({[r]:l.mm,...e?{depth:l.mm}:{},...u?{exprs:{[r]:u,...e?{depth:u}:{},unit:o}}:{}})}if(r===`by`){let e=s.kind===`push`&&!/^\s*-/.test(i)&&l.mm>0&&s.by<0;return d({by:e?-l.mm:l.mm,...u?{exprs:{by:e?`-(${u})`:u,unit:o}}:{}})}if(s.kind!==`push`)return{ok:!1,error:`Which number?`};let[f,p]=r.split(`.`);if(p===`size`?!(l.mm>0):l.mm<0)return{ok:!1,error:p===`size`?`A size has to be more than nothing.`:`A distance from an edge can't be less than nothing.`};let m=em(c,s),[h,g]=Hn(s.axis),_={mm:l.mm,...u?{expr:u}:{}},v=e=>{let[t,n]=e===`u`?[s.rect.u0,s.rect.u1]:[s.rect.v0,s.rect.v1];return sr(m[e],p,_,t,n,or(c,e===`u`?h:g))};return d({place:{...s.round&&p===`size`?{u:v(`u`),v:v(`v`)}:{[f]:v(f)},unit:o}})}function rm(e){let t=e.design,n=t=>ti(t,e.display),[r,i]=(0,Y.useState)(e.openStep??null),[a,o]=(0,Y.useState)(null),[s,c]=(0,Y.useState)(``),[l,u]=(0,Y.useState)(null),d={roomId:e.roomId,designId:t.id},f=()=>(o(null),u(null)),p=()=>{if(!a)return;let n=nm(d,t.steps,a.i,a.key,s,e.sizes,e.inputUnit);if(!n.ok)return u(n.error);e.run(n.call),f()};return(0,Z.jsxs)(`div`,{className:`sketch-timeline`,role:`list`,"aria-label":`${t.name}'s steps`,children:[(0,Z.jsxs)(`span`,{className:`timeline-name`,children:[t.name,t.build&&(0,Z.jsxs)(`em`,{className:`timeline-typed`,children:[` · panels`,t.build.open.length?`, open ${t.build.open.join(` & `)}`:``]})]}),t.steps.map((l,m)=>{let h=$p(l,n),g=tm(t.steps,m),_=g.filter(e=>e.expr).map(e=>`${e.label} = ${e.expr}`),v=m===t.steps.filter(e=>!(e.kind===`push`&&e.joint)).length-1&&m>0;return(0,Z.jsxs)(`div`,{role:`listitem`,className:`timeline-chip${r===m?` editing`:``}`,title:h.title,children:[(0,Z.jsx)(`span`,{className:`timeline-n`,children:m+1}),(0,Z.jsxs)(`button`,{className:`timeline-label`,"aria-expanded":r===m,onClick:()=>(f(),i(r===m?null:m)),children:[h.title,_.length?(0,Z.jsxs)(`em`,{className:`timeline-typed`,children:[` · `,_.join(`, `)]}):null]}),r===m&&g.map(e=>a?.i===m&&a.key===e.key?(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`Step ${m+1}: ${e.label}`,value:s,onChange:e=>(c(e.target.value),u(null)),onKeyDown:e=>{e.key===`Enter`&&p(),e.key===`Escape`&&f()},onBlur:f},e.key):(0,Z.jsxs)(`button`,{className:`timeline-num`,title:e.expr?`${e.label}: ${e.expr}`:e.label,onClick:()=>{o({i:m,key:e.key}),u(null),c(e.expr??n(e.mm).replace(/^≈ /,``))},children:[(0,Z.jsx)(`span`,{className:`muted`,children:e.label}),` `,n(e.mm)]},e.key)),v&&a?.i!==m&&(0,Z.jsx)(`button`,{className:`timeline-drop`,title:`Take this step off`,"aria-label":`Take this step off`,onClick:()=>e.run({name:`design.dropStep`,inputs:d}),children:(0,Z.jsx)(V,{name:`close`,size:14})})]},m)}),(0,Z.jsx)(Qp,{roomId:e.roomId,design:t,designs:e.designs??[],inputUnit:e.inputUnit,run:e.run}),(t.joints??[]).filter(e=>e.off).map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:ie(`${e.words}. Move the pieces back together, or right-click and take the joint apart.`),children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[(0,Z.jsx)(V,{name:`warn`,size:14}),` `,e.off,`: its joint is off`]})},e.id)),e.warnings?.map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`Right-click the piece for the fixes: miter the ends, shorten them, or move a rail.`,children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[(0,Z.jsx)(V,{name:`warn`,size:14}),` `,e]})},e)),t.unjoined?.map(e=>(0,Z.jsx)(`div`,{role:`listitem`,className:`timeline-chip off`,title:`This piece was copied without ${e}, so it is plain here. Join it again if you want the joint.`,children:(0,Z.jsxs)(`span`,{className:`timeline-label`,children:[`Copied without its joint with `,e]})},e)),l&&(0,Z.jsx)(`span`,{className:`timeline-problem`,children:l})]})}var im={x:[1,2],y:[0,2],z:[0,1]},am=(e,t)=>`${Math.round(e*100)},${Math.round(t*100)}`;function om(e,t,n){let[r,i]=im[n],a=t=>[e.positions[t*3+r],e.positions[t*3+i]],o=new Map;for(let n=0;n<e.faceOf.length;n++){if(e.faceOf[n]!==t)continue;let r=[0,1,2].map(t=>a(e.triangles[n*3+t]));for(let e=0;e<3;e++){let t=r[e],n=r[(e+1)%3],i=[am(...t),am(...n)].sort().join(`|`),a=o.get(i);a?a.n++:o.set(i,{a:t,b:n,n:1})}}let s=[...o.values()].filter(e=>e.n===1),c=[],l=new Set(s);for(;l.size;){let e=l.values().next().value;l.delete(e);let t=[e.a,e.b];for(let e=0;e<1e5;e++){let e=t[t.length-1],n=[...l].find(t=>am(...t.a)===am(...e)||am(...t.b)===am(...e));if(!n)break;l.delete(n),t.push(am(...n.a)===am(...e)?n.b:n.a)}c.push(t)}if(c.length<=1)return[];let u=e=>({u0:Math.min(...e.map(e=>e[0])),v0:Math.min(...e.map(e=>e[1])),u1:Math.max(...e.map(e=>e[0])),v1:Math.max(...e.map(e=>e[1]))}),d=e=>(e.u1-e.u0)*(e.v1-e.v0),f=c.map(u),p=f.reduce((e,t)=>d(t)>d(e)?t:e),m=[];for(let e=0;e<c.length;e++){if(f[e]===p)continue;let t=f[e];if(!c[e].every(([e,n])=>Math.abs(e-t.u0)<.01||Math.abs(e-t.u1)<.01||Math.abs(n-t.v0)<.01||Math.abs(n-t.v1)<.01))return`shaped`;m.push(t)}return m}function sm(e,t){if(!t.length)return[e];let n=[...new Set([e.u0,e.u1,...t.flatMap(e=>[e.u0,e.u1])])].filter(t=>t>=e.u0&&t<=e.u1).sort((e,t)=>e-t),r=[...new Set([e.v0,e.v1,...t.flatMap(e=>[e.v0,e.v1])])].filter(t=>t>=e.v0&&t<=e.v1).sort((e,t)=>e-t),i=[];for(let e=0;e+1<r.length;e++){let a=null;for(let o=0;o+1<n.length;o++){let s={u0:n[o],v0:r[e],u1:n[o+1],v1:r[e+1]},c=(s.u0+s.u1)/2,l=(s.v0+s.v1)/2;t.some(e=>c>e.u0&&c<e.u1&&l>e.v0&&l<e.v1)?(a&&i.push(a),a=null):a=a===null?s:{u0:a.u0,v0:a.v0,u1:s.u1,v1:a.v1}}a&&i.push(a)}return i}function cm(e,t){let n=Math.abs(t.x),r=Math.abs(t.y),i=Math.abs(t.z);return n>=r&&n>=i?{axis:`x`,side:t.x>0?1:-1,at:t.x>0?e.x1:e.x0,rect:{u0:e.y0,v0:e.z0,u1:e.y1,v1:e.z1}}:r>=i?{axis:`z`,side:t.y>0?1:-1,at:t.y>0?e.z1:e.z0,rect:{u0:e.x0,v0:e.y0,u1:e.x1,v1:e.y1}}:{axis:`y`,side:t.z>0?1:-1,at:t.z>0?e.y1:e.y0,rect:{u0:e.x0,v0:e.z0,u1:e.x1,v1:e.z1}}}var lm=new WeakMap;function um(e,t,n){let r=lm.get(e);r||lm.set(e,r=new Map);let i=r.get(t);return i===void 0&&r.set(t,i=om(e,t,n)),i}function dm(e){let t=e.object.userData.solid;if(t){let n=e.faceIndex===void 0||e.faceIndex===null?void 0:t.faceOf[e.faceIndex],r=n===void 0?void 0:t.faces[n],i=r?Er(r):null;if(!i||n===void 0)return null;let a=um(t,n,i.axis);return{...i,index:n,...a===`shaped`||a.length?{holes:a}:{}}}return e.face&&e.object.userData.block?cm(e.object.userData.block,e.face.normal):null}function fm(e,t){let n=e.kind===`floor`?`z`:e.face.axis,r=n===`z`?t===`u`?`x`:`y`:n===`x`?t===`u`?`y`:`z`:t===`u`?`x`:`z`;return r===`x`?{color:`#d93025`,name:`red`}:r===`y`?{color:`#2e9e3e`,name:`green`}:{color:`#1d4fd8`,name:`blue`}}function pm(e){let t=e.object.userData.solid;return t&&e.faceIndex!==void 0&&e.faceIndex!==null?t.faceOf[e.faceIndex]:void 0}var mm=e=>`${e.u.toFixed(3)},${e.v.toFixed(3)}`;function hm(e,t,n){let r=e=>Math.round(e*1e3)/1e3,i=t=>pr(n,{x:r(e.positions[t*3]),y:r(e.positions[t*3+1]),z:r(e.positions[t*3+2])}),a=new Map,o=e.triangles.length/3;for(let n=0;n<o;n++)if(e.faceOf[n]===t)for(let t=0;t<3;t++){let r=e.triangles[n*3+t],i=e.triangles[n*3+(t+1)%3],o=r<i?`${r}-${i}`:`${i}-${r}`,s=a.get(o);s?s[2]++:a.set(o,[r,i,1])}let s=new Map,c=new Map;for(let[e,t,n]of a.values()){if(n!==1)continue;let r=i(e),a=i(t);c.set(mm(r),r),c.set(mm(a),a),(s.get(mm(r))??s.set(mm(r),[]).get(mm(r))).push(a),(s.get(mm(a))??s.set(mm(a),[]).get(mm(a))).push(r)}let l=new Set,u=[];for(let e of c.keys()){if(l.has(e))continue;let t=[],n=e,r;for(;n&&!l.has(n);){l.add(n),t.push(c.get(n));let e=(s.get(n)??[]).find(e=>mm(e)!==r&&!l.has(mm(e)))??void 0;r=n,n=e?mm(e):void 0}t.length>=3&&u.push(t)}let d=[],f=[];for(let e of u){for(let t=0;t<e.length;t++)f.push({a:e[t],b:e[(t+1)%e.length]});let t=e.filter((t,n)=>{let r=e[(n-1+e.length)%e.length],i=e[(n+1)%e.length],a=(t.u-r.u)*(i.v-t.v)-(t.v-r.v)*(i.u-t.u),o=Math.hypot(t.u-r.u,t.v-r.v)*Math.hypot(i.u-t.u,i.v-t.v);return o>0&&Math.abs(a)/o>.001}),n={u:e.reduce((e,t)=>e+t.u,0)/e.length,v:e.reduce((e,t)=>e+t.v,0)/e.length},r=e.map(e=>Math.hypot(e.u-n.u,e.v-n.v)),i=r.reduce((e,t)=>e+t,0)/r.length;if(t.length>=12&&r.every(e=>Math.abs(e-i)<Math.max(.05,i*.01)))d.push({...n,kind:`center`});else for(let e=0;e<t.length;e++){let n=t[e],r=t[(e+1)%t.length];d.push({...n,kind:`corner`}),d.push({u:(n.u+r.u)/2,v:(n.v+r.v)/2,kind:`midpoint`})}}return{points:d,segments:f}}function gm(e,t){return[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].every(([t,n])=>e.points.some(e=>e.kind===`corner`&&Math.abs(e.u-t)<.05&&Math.abs(e.v-n)<.05))}var _m={corner:`endpoint`,midpoint:`midpoint`,center:`center`,origin:`origin`};function vm(e,t,n,r,i){let a=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(t){let o=null;for(let n of t.points)a(n,e)<=i&&(!o||a(n,e)<a(o,e)-1e-9)&&(o=n);if(o)return{p:{u:o.u,v:o.v},kind:o.kind,words:_m[o.kind],guides:[]};let s=null,c=i;for(let n of t.segments){let t=n.b.u-n.a.u,r=n.b.v-n.a.v,i=t*t+r*r;if(i===0)continue;let o=Math.max(0,Math.min(1,((e.u-n.a.u)*t+(e.v-n.a.v)*r)/i)),l={u:n.a.u+o*t,v:n.a.v+o*r};a(l,e)<=c&&(c=a(l,e),s={p:l,s:n})}if(s){let{a:t,b:i}=s.s,a=n?ym(e,n,r):e,o=(e,t,n)=>Math.min(Math.max(t,n),Math.max(Math.min(t,n),e));return{p:Math.abs(t.v-i.v)<1e-6?{u:o(a.u,t.u,i.u),v:t.v}:Math.abs(t.u-i.u)<1e-6?{u:t.u,v:o(a.v,t.v,i.v)}:s.p,kind:`edge`,words:`on edge`,guides:[]}}let l=null,u=null;for(let n of t.points)Math.abs(n.u-e.u)<=i&&(!l||Math.abs(n.u-e.u)<Math.abs(l.u-e.u))&&(l=n),Math.abs(n.v-e.v)<=i&&(!u||Math.abs(n.v-e.v)<Math.abs(u.v-e.v))&&(u=n);if(l||u){let t=n?ym(e,n,r):e,i={u:l?l.u:t.u,v:u?u.v:t.v},a=[l,u].filter(e=>!!e).map(e=>({from:{u:e.u,v:e.v},to:i})),o=e=>_m[e.kind];return l&&u&&l.kind===`midpoint`&&u.kind===`midpoint`&&(l.u!==u.u||l.v!==u.v)?{p:i,kind:`middle`,words:`dead center`,guides:a}:{p:i,kind:`lined-up`,words:l&&u?`lined up with two ${l.kind===u.kind?o(l)+`s`:`points`}`:`lined up with ${o(l??u)}`,guides:a}}}if(n){let t=(n.u0+n.u1)/2,a=(n.v0+n.v1)/2,o=ym(e,n,r),s=Math.abs(e.u-t)<=i,c=Math.abs(e.v-a)<=i;return s||c?{p:{u:s?t:o.u,v:c?a:o.v},kind:`middle`,words:s&&c?`dead center`:`centered`,guides:[]}:{p:o,kind:`step`,words:``,guides:[]}}return{p:{u:Math.round(e.u/r)*r,v:Math.round(e.v/r)*r},kind:`step`,words:``,guides:[]}}function ym(e,t,n){let r=(e,t,r)=>Math.min(r,Math.max(t,t+Math.round((Math.min(r,Math.max(t,e))-t)/n)*n));return{u:r(e.u,t.u0,t.u1),v:r(e.v,t.v0,t.v1)}}function bm(e,t,n,r,i,a,o){let s=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v);if(n&&!o){let r=null;for(let i of n.points)s(i,e)<=a&&s(i,t)>1e-6&&(!r||s(i,e)<s(r,e))&&(r=i);if(r)return{p:{u:r.u,v:r.v},kind:r.kind,words:_m[r.kind],guides:[]}}let c=e.u-t.u,l=e.v-t.v,u=Math.atan2(Math.abs(l),Math.abs(c))*180/Math.PI,d=o??(Math.hypot(c,l)>a&&u<=4?`u`:Math.hypot(c,l)>a&&u>=86?`v`:void 0);if(d){let r=d===`u`?e.u:e.v,o=d===`u`?t.u:t.v,s=o+Math.round((r-o)/i)*i,c=[],l=``,u=null;for(let e of n?.points??[]){let t=d===`u`?e.u:e.v;Math.abs(t-r)<=a&&(!u||Math.abs(t-r)<Math.abs((d===`u`?u.u:u.v)-r))&&(u=e)}u&&(s=d===`u`?u.u:u.v);let f=d===`u`?{u:s,v:t.v}:{u:t.u,v:s};return u&&(c=[{from:{u:u.u,v:u.v},to:f}],l=`lined up with ${_m[u.kind]}`),{p:f,kind:`axis`,words:l,guides:c,axis:d}}return vm(e,n,r,i,a)}function xm(e,t,n){let r=t.u-e.u,i=t.v-e.v,a=Math.hypot(r,i);return a<1e-9?{u:e.u+n,v:e.v}:{u:e.u+r/a*n,v:e.v+i/a*n}}function Sm(e,t){return e.flatMap(e=>{let n=yr(Or(e.steps));if(!n||Math.abs((e.at.z??0)+n.z1-n.z0-t)>.5)return[];let r=xi(e);return[r.x0,r.x1].flatMap(e=>[r.y0,r.y1].map(n=>({x:e,y:n,z:t})))})}function Cm(e,t,n,r,i){let a=(e,t)=>t+Math.round((e-t)/r)*r,o={u:a(e.u,t.u),v:a(e.v,t.v)},s=[...n,t].map(e=>({u:e.u,v:e.v,kind:`corner`})),c=s.find(t=>Math.hypot(t.u-e.u,t.v-e.v)<=i);return c&&(c.u!==t.u||c.v!==t.v)?vm(e,{points:s,segments:[]},null,r,i):vm(o,{points:s,segments:[]},null,r,i)}function wm(e,t,n){let r=null,i=n;for(let n of e){let e=Math.hypot(n.x-t.x,n.y-t.y);e<=i&&(r=n,i=e)}return r}function Tm(e){let t={points:[{u:0,v:0,kind:`origin`}],segments:[]};for(let n of e){if(Math.abs(n.at.z??0)>.5)continue;let e=xi(n),r=[{u:e.x0,v:e.y0},{u:e.x1,v:e.y0},{u:e.x1,v:e.y1},{u:e.x0,v:e.y1}];r.forEach((e,n)=>{let i=r[(n+1)%4];t.points.push({...e,kind:`corner`},{u:(e.u+i.u)/2,v:(e.v+i.v)/2,kind:`midpoint`}),t.segments.push({a:e,b:i})})}return t}function Em(e,t,n,r){if(Math.hypot(e.u,e.v)<=r*1.5)return{p:{u:0,v:0},kind:`origin`,words:`origin`,guides:[]};let i=vm(e,t,null,n,r);if(i.kind!==`lined-up`||!i.guides.find(e=>e.from.u===0&&e.from.v===0))return i;let a=i.p.v===0,o=i.p.u===0;return{...i,words:a&&o?`origin`:a?`on red axis`:o?`on green axis`:i.words}}function Dm(e){let{renderer:t,camera:n,content:r,jobNow:a,roomNow:o,sketchNow:s,unitNow:c,setHint:l,formatNow:u}=e,d=e=>{let i=t.domElement.getBoundingClientRect(),a=new Rt;return a.setFromCamera(new ot((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),fn(a,r).find(e=>e.object.userData.cabinetId)?.object.userData.cabinetId},f=e=>{let r=t.domElement.getBoundingClientRect(),i=new Rt;return i.setFromCamera(new ot((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),n),i},p=e=>{let t=null;return r.traverse(n=>{!t&&n instanceof W&&n.userData.designId===e&&n.parent&&(t=n)}),t},m=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(t.kind===`floor`&&t.stand)return gf(n,r,t.stand);if(t.kind===`floor`){if(Math.abs(r.y)<1e-9)return null;let t=-n.y/r.y;if(t<=0)return null;let i=e.ray.at(t,new U);return{u:i.x,v:i.z}}let i=p(t.designId);if(!i?.parent)return null;let a=i.parent,o=i.userData.lift??0;a.updateMatrixWorld();let s=a.worldToLocal(n.clone()),c=a.worldToLocal(n.clone().add(r)).sub(s),l=t.face,u=l.axis===`x`?`x`:l.axis===`y`?`z`:`y`,d=l.axis===`z`?l.at+o:l.at;if(Math.abs(c[u])<1e-9)return null;let f=s.clone().addScaledVector(c,(d-s[u])/c[u]);return pr(l.axis,{x:f.x,y:f.z,z:f.y-o})},h=(e,t)=>{if(e.kind===`floor`&&e.stand){let n=_f(e.stand,t);return new U(n.x,n.y,n.z)}if(e.kind===`floor`)return new U(t.u,0,t.v);let n=p(e.designId);if(!n?.parent)return null;let r=n.userData.lift??0,i=Jn(e.face.axis,e.face.at,t);return n.parent.updateMatrixWorld(),n.parent.localToWorld(new U(i.x,i.z+r,i.y))},g=e=>{let r=t.domElement.getBoundingClientRect(),i=e.clone().project(n);return{x:(i.x+1)/2*r.width,y:(1-i.y)/2*r.height}},_=new WeakMap,v=e=>{if(e.kind===`floor`)return e.stand?null:Tm(a.current.rooms?.find(e=>e.id===o.current)?.designs??[]);if(e.index===void 0)return null;let t=p(e.designId)?.userData.solid;if(!t)return null;let n=_.get(t);n||_.set(t,n=new Map);let r=n.get(e.index);return r||n.set(e.index,r=hm(t,e.index,e.face.axis)),r},y=e=>{let t=v(e),n=a.current.rooms?.find(e=>e.id===o.current)?.flats;if(!n?.length)return t;let r=e.kind===`floor`?e.stand?{kind:`floor`,stand:e.stand}:{kind:`floor`}:{kind:`face`,designId:e.designId,face:{axis:e.face.axis,side:e.face.side,at:e.face.at,rect:e.face.rect}},i=ci(n,r);return i.points.length?{points:[...t?.points??[],...i.points],segments:[...t?.segments??[],...i.segments]}:t},b=(e,r,i=[])=>{let a=h(r,e),o=t.domElement.getBoundingClientRect(),s=2*(a?n.position.distanceTo(a):3e3)*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,o.height),c=y(r),l=i.map(e=>({...e,kind:`corner`})),u=C(r),d=c||l.length||u.segments.length?{points:[...c?.points??[],...l,...u.points],segments:[...c?.segments??[],...u.segments]}:null,f=bf()*s,p=r.kind===`floor`&&!r.stand&&d?Em(e,d,Td,f):vm(e,d,r.kind===`face`?r.face.rect:null,Td,f);return(p.kind===`edge`||p.kind===`corner`)&&li(p.p,u.segments)?{...p,words:`on guide`}:p},x=(e,r,i)=>{let s=h(r,e),c=t.domElement.getBoundingClientRect(),l=s?n.position.distanceTo(s):3e3,u=bf()*(2*l*Math.tan(n.fov/2*Math.PI/180)/Math.max(1,c.height)),d=a.current.rooms?.find(e=>e.id===o.current)?.designs??[];return Cm(e,i,s?Sm(d,s.y).map(e=>S(r,e)):[],Td,u)},S=(e,t)=>{if(e.kind===`floor`)return{u:t.x,v:t.y,off:t.z};let n=p(e.designId);if(!n?.parent)return{u:0,v:0,off:1/0};n.parent.updateMatrixWorld();let r=n.parent.worldToLocal(new U(t.x,t.z,t.y)),i={x:r.x,y:r.z,z:r.y-(n.userData.lift??0)};return{...pr(e.face.axis,i),off:i[e.face.axis]-e.face.at}},C=e=>{let t=s.current?a.current.rooms?.find(e=>e.id===o.current)?.guides??[]:[];return ii(t,t=>S(e,t),e.kind===`face`?e.face.rect:null)},w=e=>({x:e.x,y:e.z,z:e.y}),T=(e,n)=>{let r=n.object.geometry?.getAttribute(`position`);if(!r||!n.face)return null;let i=t.domElement.getBoundingClientRect(),a={x:e.clientX-i.left,y:e.clientY-i.top};return wm([n.face.a,n.face.b,n.face.c].map(e=>{let t=new U().fromBufferAttribute(r,e).applyMatrix4(n.object.matrixWorld),i=g(t);return{x:i.x,y:i.y,world:t,screen:i}}),a,bf()*1.5)},E=e=>{let t=f(e),n=O(t);if(n===`curved`||n===`blocked`){let n=fn(t,r).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face),i=typeof n?.object.userData.designId==`string`&&!!ae(n.object.userData.designId)?.steps.some(e=>e.kind===`angle`),a=n?.face&&i?T(e,n):null;l(a?{marker:{...a.screen,kind:`corner`},guides:[]}:null);let o=a?a.world:n?.point;return n&&o?{at:w(o),...a?{snap:`corner`}:{},...n.object.userData.designId?{designId:n.object.userData.designId}:{}}:null}let i=m(t,n);if(!i)return null;let a=b(i,n);D(n,a,{words:void 0});let o=h(n,a.p);if(!o)return null;let s=e=>w(h(n,e));return{at:w(o),on:a.p,snap:a.kind,...n.kind===`face`?{designId:n.designId}:{},plane:{face:n.kind===`face`?n.face.rect:null,toRoom:s,under:e=>m(f(e),n)}}},D=(e,t,n)=>{let r=h(e,t.p),i=r&&t.kind!==`step`?{...g(r),kind:t.kind}:null,a=t.guides.flatMap(t=>{let n=h(e,t.from),r=h(e,t.to);if(!n||!r)return[];let i=g(n),a=g(r);return[{x1:i.x,y1:i.y,x2:a.x,y2:a.y}]});l({marker:i,guides:a,...n})},O=e=>{let t=fn(e,r).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);if(!t||t.object.userData.floor)return{kind:`floor`};if(!t.object.userData.designId)return`blocked`;let n=dm(t);return n?{kind:`face`,designId:t.object.userData.designId,face:n,index:pm(t)}:`curved`},k=()=>a.current.sizes??[],A=()=>i(a.current),j=e=>{let t=tr(e,k(),c.current);return t.ok?{ok:!0,mm:t.mm,expr:er(e)?e.trim():void 0}:t},M=e=>{let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim()).filter(Boolean)},ee=e=>M(e).length===2||!er(e)&&/[x×]/i.test(e),te=e=>{let t=M(e);if(t.length===2){let e=j(t[0]);if(!e.ok)return e;let n=j(t[1]);return n.ok?!(e.mm>0)||!(n.mm>0)?{ok:!1,error:`A size has to be more than nothing.`}:{ok:!0,width:e.mm,height:n.mm,exprs:{...e.expr?{width:e.expr}:{},...n.expr?{height:n.expr}:{}}}:n}let n=dr(e,{inputUnit:c.current});return n.ok?{...n,exprs:{}}:n},ne=e=>{let t=M(e);return t.length>1||er(e)||e.includes(`,`)?t:e.split(/[x×]/i).map(e=>e.trim()).filter(Boolean)},N=e=>ne(e).length===3,re=e=>{let t=ne(e);if(t.length!==3)return{ok:!1,error:`Three sizes: 24,24,30`};let n=t.map(e=>j(e));for(let e of n)if(!e.ok)return e;let r=n.map(e=>e.ok?e.mm:0);return r[0]>0&&r[1]>0&&r[2]!==0?{ok:!0,sizes:r,exprs:n.map(e=>e.ok?e.expr:void 0)}:{ok:!1,error:`A size has to be more than nothing.`}},ie=e=>ne(e).map(e=>{let t=j(e);return t.ok?t.mm:null}),ae=e=>a.current.rooms?.find(e=>e.id===o.current)?.designs?.find(t=>t.id===e);return{designNow:ae,fmt:e=>Ze(u?.current??Ye(a.current))(e),unit:()=>c.current,cabinetAt:d,rayAt:f,meshOf:p,pointOn:m,toWorld:h,toScreen:g,featuresOf:v,snapFeaturesOf:y,inferAt:b,inferSpan:x,inTarget:S,guidesOn:C,inRoom:w,snapSpot:E,showHint:D,targetAt:O,sizesNow:k,angleStepsNow:A,readLen:j,splitTop:M,isPair:ee,readPair:te,isTriple:N,readTriple:re,partsSoFar:ie}}var Om=e=>{let t=Math.hypot(e.x,e.y);return t<1e-9?0:Math.abs(e.x)/t};function km(e,t){return Om(e)>=Om(t)-1e-6}function Am(e,t,n){return n?{u:e,v:t}:{u:t,v:e}}function jm(e,t,n){return n?[e,t]:[t,e]}function Mm(e,t){return[`width (left to right)`,e?`height`:`depth`,t]}function Nm(e,t,n){let r=e=>e!=null&&e>0?e:void 0;return t&&e.length===1&&!n?{third:r(e[0])}:{first:r(e[0]),second:r(e[1]),third:r(e[2])}}function Pm(e,t){if(e.kind===`floor`)return e.stand?Mm(!0,`thickness`):Mm(!1,`height`);let n=e.face.axis===`z`;return Mm(!n,t&&n?`height`:`how far out`)}function Fm(e,t){let n=(e.match(/[,x×]/gi)??[]).length;return t&&n===0?2:Math.min(2,n)}function Im(e,t){let{rayAt:n,targetAt:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,readLen:c,fmt:l}=e,{renderer:u,camera:d,sketchNow:f,toolNow:p,runNow:m,roomNow:h,pickRef:g,setHint:_,setCarryInfo:v}=t,y=null,b=null,x=``,S={r:ei(1/4),shape:`round`},C=()=>f.current&&p.current===`edge`,w=e=>{let t=n(e),o=r(t);if(o===`curved`||o===`blocked`||o.kind!==`face`)return null;let c=i(t,o);if(!c)return null;let l=a(o,c),f=u.domElement.getBoundingClientRect(),p=l?d.position.distanceTo(l):3e3,m=xf(14)*(2*p*Math.tan(d.fov/2*Math.PI/180)/Math.max(1,f.height)),h=o.face.rect,g=[{target:o,along:`u`,c:h.v0,from:h.u0,to:h.u1,inward:1,d:Math.abs(c.v-h.v0)},{target:o,along:`u`,c:h.v1,from:h.u0,to:h.u1,inward:-1,d:Math.abs(c.v-h.v1)},{target:o,along:`v`,c:h.u0,from:h.v0,to:h.v1,inward:1,d:Math.abs(c.u-h.u0)},{target:o,along:`v`,c:h.u1,from:h.v0,to:h.v1,inward:-1,d:Math.abs(c.u-h.u1)}].sort((e,t)=>e.d-t.d)[0];if(g.d<=m)return g;let _=s(o);return _&&gm(_,h)?{...g,whole:!0}:null},T=(e,t,n,r)=>{if(!e)return _(null),v(null);let i=a(e.target,e.along===`u`?{u:e.from,v:e.c}:{u:e.c,v:e.from}),s=a(e.target,e.along===`u`?{u:e.to,v:e.c}:{u:e.c,v:e.to});if(e.whole){let t=e.target.face.rect,n=[[t.u0,t.v0],[t.u1,t.v0],[t.u1,t.v1],[t.u0,t.v1]].flatMap(([t,n])=>{let r=a(e.target,{u:t,v:n});return r?[o(r)]:[]});_({marker:null,guides:[],path:{pts:n,rubber:null,closed:!0}})}else if(i&&s){let e=o(i),t=o(s);_({marker:null,guides:[],carry:{x1:e.x,y1:e.y,x2:t.x,y2:t.y,color:`#1d6fb8`}})}v({mouse:t,text:n,sub:r})};return{edging:C,edgeMove:e=>{if(b)return;let t=u.domElement.getBoundingClientRect();y=w(e),T(y,{x:e.clientX-t.left,y:e.clientY-t.top},y?.whole?`Click for all four edges`:`Click this edge`,`then type its size (last: ${l(S.r)}${S.shape===`chamfer`?` chamfer`:``})`)},edgeClick:e=>{let t=u.domElement.getBoundingClientRect(),n=w(e);b=n,x=``,n&&g.current({designId:n.target.designId,face:null}),T(n,{x:e.clientX-t.left,y:e.clientY-t.top},n?`Round-over: type the size`:``,`1/4 Enter · c1/4 for a chamfer · Enter alone: the last size`)},edgeKey:e=>{if(C()&&!b&&vf.on&&e.key===`c`&&!Mf(e))return e.preventDefault(),!0;if(!C()||!b)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=b,r={x:60,y:60};if(e.preventDefault(),e.stopPropagation(),e.key===`Escape`)return b=null,T(null,r,``,``),!0;if(e.key===`Backspace`)x=x.slice(0,-1);else if(e.key===`Enter`){let e=x.trim(),t=/^c(?![a-z_])/i.test(e),i=e?c(e.replace(/^c(?![a-z_])\s*/i,``)):{ok:!0,mm:S.r};if(!i.ok||!(i.mm>0))return T(n,r,`${x}▏`,i.ok?`How big?`:i.error),!0;let a=e?t?`chamfer`:`round`:S.shape;return S={r:i.mm,shape:a},m.current?.({name:`design.edge`,inputs:{roomId:h.current,designId:n.target.designId,axis:n.target.face.axis,side:n.target.face.side,at:n.target.face.at,...n.whole?{around:n.target.face.rect}:{along:n.along,c:n.c,from:n.from,to:n.to,inward:n.inward},r:i.mm,shape:a}}),b=null,x=``,_(null),v(null),!0}else if(e.key.length===1)x+=e.key;else return!1;return T(n,r,`${x}▏ Enter`,/^c(?![a-z_])/i.test(x)?`a chamfer`:`a round-over`),!0}}}var Lm=20;function Rm(e,t,n){let r=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI,i=Math.hypot(e,t)>Lm,a=n??(i&&r<=12?`x`:i&&r>=78?`y`:void 0);return a===`x`?{dx:e,dy:0}:a===`y`?{dx:0,dy:t}:{dx:e,dy:t}}function zm(e,t){if(e===0&&t===0)return``;if(t===0)return`on red axis`;if(e===0)return`on green axis`;let n=Math.atan2(Math.abs(t),Math.abs(e))*180/Math.PI;return`off square ${Math.max(1,Math.round(Math.min(n,90-n)))}°`}var Bm=e=>Math.round(e*1e6)/1e6+0;function Vm(e){let t=[],n=0,r=``;for(let i of e)i===`(`&&n++,i===`)`&&n--,i===`,`&&n===0?(t.push(r),r=``):r+=i;return t.push(r),t.map(e=>e.trim())}function Hm(e,t,n,r){let i=Vm(e);if(i.length>3)return{ok:!1,error:`Across, out, up: 18,0,30`};if(i.length>1){let e=[];for(let t of i){let n=r(t||`0`);if(!n.ok)return n;e.push(Bm(n.mm))}let[t=0,n=0,a=0]=e;return t===0&&n===0&&a===0?{ok:!1,error:`How far?`}:{ok:!0,dx:t,dy:n,dz:a}}let a=/^\s*-/.test(e),o=r(e.replace(/^\s*-/,``));if(!o.ok)return o;if(!(o.mm>0))return{ok:!1,error:`How far?`};let s=n===`y`?0:t.dx,c=n===`x`?0:t.dy;Math.hypot(s,c)<1e-9&&(s=n===`y`?0:1,c=+(n===`y`));let l=Math.hypot(s,c),u=(a?-1:1)*o.mm;return{ok:!0,dx:Bm(s/l*u),dy:Bm(c/l*u),dz:0}}function Um(e,t){let n=Vm(e);if(n.length>1){let e=Object.fromEntries([`x`,`y`,`z`].flatMap((e,t)=>er(n[t]??``)?[[e,n[t]]]:[]));return Object.keys(e).length?e:void 0}let r=e.replace(/^\s*-/,``).trim();if(!er(r)||t.dx!==0&&t.dy!==0)return;let i=t.dy===0?`x`:`y`,a=i===`x`?t.dx:t.dy;return{[i]:a<0?`-(${r})`:r}}var Wm=e=>Math.round(e*1e6)/1e6;function Gm(e,t){let n=/^\s*\/\s*(\d+)\s*$/.exec(e);if(n){let e=Number(n[1]);if(e<2||e>50)return null;let r=t.dz?Wm(t.dz/e):0;return{count:e-1,dx:Wm(t.dx/e),dy:Wm(t.dy/e),...r?{dz:r}:{}}}let r=/^\s*(?:[x*]\s*)?(\d+)\s*[x*]?\s*$/i.exec(e),i=r?Number(r[1]):0;return i<2||i>50?null:{count:i-1,dx:t.dx,dy:t.dy,...t.dz?{dz:t.dz}:{}}}function Km(e){let t=/^\s*\/\s*(\d*)\s*$/.exec(e);if(t){let e=Number(t[1]);return t[1]?e<2||e>50?`Between 2 and 50 spaces`:`${e} equal spaces between the first and the copy: ${e-1} more in between`:`/ and a number: that many equal spaces between the first and the copy`}let n=/^\s*(?:[x*]\s*)?(\d*)\s*[x*]?\s*$/i.exec(e),r=n?.[1]?Number(n[1]):0;return n?r?r<2||r>50?`Between 2 and 50 in the row`:`A row of ${r}, each as far from the last as the copy (${r-1} more)`:`x and a number: a row of that many, each as far apart as the copy`:`x4: a row of 4 · /4: 4 equal spaces between`}var qm=9;function Jm(e,t,n){let r=t=>{let n=Math.hypot(t.x-e.x,t.y-e.y);return n<1?null:{x:(t.x-e.x)/n*qm,y:(t.y-e.y)/n*qm}},i=r(t),a=r(n);return!i||!a?[]:[{x:e.x+i.x,y:e.y+i.y},{x:e.x+i.x+a.x,y:e.y+i.y+a.y},{x:e.x+a.x,y:e.y+a.y}]}function Ym(e,t){let n=t(e.a),r=t(e.b),i=e.square?t(e.square.ref):null,a=i?Jm(r,i,n):[];return{marker:null,guides:i?[{x1:i.x,y1:i.y,x2:r.x,y2:r.y}]:[],...a.length?{square:a}:{},carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:e.color??`#1d6fb8`}}}var Xm=new Set([`corner`,`midpoint`,`center`]);function Zm(e,t){let{rayAt:n,pointOn:r,toWorld:i,toScreen:a,inferAt:o,readLen:s,designNow:c,fmt:l,unit:d}=e,{renderer:f,scene:p,content:m,jobNow:h,roomNow:g,sketchNow:_,toolNow:v,runNow:y,selectedNow:b,insideNow:x,setPickMany:S,pickRef:w,dropCarry:T,designsNow:D,setHint:O,setCarryInfo:k}=t,A=null,j=null,M=``,ee=()=>_.current&&(v.current===`move`||v.current===`rotate`||v.current===`copy`),te=(e,t)=>{let n=e.ray.origin,r=e.ray.direction;if(Math.abs(r.y)<1e-9)return null;let i=(t-n.y)/r.y;return i>0?e.ray.at(i,new U):null},ne=()=>{if(A){for(let e of A.ghosts)p.remove(e);for(let e of A.holders)e.visible=!0;A=null,O(null),k(null)}},N=e=>{let t=e.clone();return t.traverse(e=>{e.raycast=()=>{},e instanceof W&&(e.material=new dn({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}))}),p.add(t),t},re=e=>{let a=n(e),s=fn(a,m).filter(e=>e.object.visible&&e.object.userData.designId&&e.face),l=t.chosenUnder?.(),u=l&&s.find(e=>e.object.userData.designId===l)||s[0];if(!u)return!1;let d=u.object.userData.designId,p=c(d);if(!p)return!1;let h=b.current.includes(d)?b.current:oe(D(),d,x.current);b.current.includes(d)||S.current([]);let g=m.children.filter(e=>h.includes(e.userData.designId)),_=dm(u),y=u.point.clone(),C=!1,T;if(_){let e={kind:`face`,designId:d,face:_,index:pm(u)},t=r(a,e),n=t?o(t,e):null,s=n?i(e,n.p):null;s&&(y=s),C=!!n&&Xm.has(n.kind),T=C?n.kind:void 0}let E=yr(Or(p.steps)),O=p.at.angle*Math.PI/180,k=E?(E.x0+E.x1)/2:0,j=E?(E.y0+E.y1)/2:0,M=new U(p.at.x+k*Math.cos(O)-j*Math.sin(O),0,p.at.y+k*Math.sin(O)+j*Math.cos(O));if(h.length>1){let e=fi(D().filter(e=>h.includes(e.id)));M.set(e.x,0,e.y)}let ee=te(a,0)??M.clone(),ne=f.domElement.getBoundingClientRect();A={mode:v.current===`rotate`?`rotate`:`move`,designId:d,ids:h,holders:g,ghosts:g.map(N),start:y,byPoint:C,...T?{grabKind:T}:{},dx:0,dy:0,copy:v.current===`copy`,clicked:!1,typing:``,mouse:{x:e.clientX-ne.left,y:e.clientY-ne.top},center:M,a0:Math.atan2(ee.z-M.z,ee.x-M.x),turn:0};for(let e of g)e.visible=v.current===`copy`;return w.current({designId:d,face:null}),ie(),!0},ie=e=>{let t=A;if(!t)return;let n=c(t.designId);if(t.mode===`move`){t.ghosts.forEach((e,n)=>e.position.copy(t.holders[n].position).add(new U(t.dx,0,t.dy)));let n=a(t.start),r=a(t.start.clone().add(new U(t.dx,0,t.dy))),i=t.dy===0&&t.dx!==0?`#d93025`:t.dx===0&&t.dy!==0?`#2e9e3e`:`#33414a`,o=t.squareRef?a(t.squareRef):null,s=o?Jm(r,o,n):[];O({marker:e?{...a(e.w),kind:e.kind}:null,guides:o?[{x1:o.x,y1:o.y,x2:r.x,y2:r.y}]:[],...s.length?{square:s}:{},carry:{x1:n.x,y1:n.y,x2:r.x,y2:r.y,color:i}});let d=Math.hypot(t.dx,t.dy),f=zm(t.dx,t.dy),p=[t.snapped,t.on?`will stay held to ${c(t.on.designId)?.name??`it`}`:``].filter(Boolean).join(` · `),m=t.lock?u(t.lock):``;np.set(t.snapped??null),k({mouse:t.mouse,text:`${t.copy?`Copy `:``}${l(d)}`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:[[m,t.forced].filter(Boolean).join(`, `)||p||f,t.copy?`Ctrl: move instead`:`Ctrl: copy · type a distance, or 0,0,30 to go up`].filter(Boolean).join(` · `))})}else if(n){t.ghosts.forEach((e,r)=>{let i=c(t.holders[r].userData.designId)??n,a=t.ids.length>1?hi(i,{x:t.center.x,y:t.center.z},t.turn):Jr(n,n.at.angle+t.turn);e.position.set(a.x,0,a.y),e.rotation.y=-(a.angle*Math.PI)/180});let e=a(t.center);O({marker:null,guides:[],protractor:{cx:e.x,cy:e.y,x2:t.mouse.x,y2:t.mouse.y}}),k({mouse:t.mouse,text:`${Math.round(t.turn)}°`,sub:t.error??(t.typing?`${t.typing}▏ Enter`:`15° steps · type an angle`)})}},ae=t=>{let a=A;if(!a)return;let s=f.domElement.getBoundingClientRect();a.mouse={x:t.clientX-s.left,y:t.clientY-s.top};let l=n(t);if(a.on=void 0,a.snapped=void 0,a.forced=void 0,a.squareRef=void 0,a.mode===`rotate`){let e=te(l,0);if(!e)return;let t=(Math.atan2(e.z-a.center.z,e.x-a.center.x)-a.a0)*180/Math.PI;return t=(t%360+540)%360-180,a.turn=Math.round(t/15)*15,ie()}let u=fn(l,m).find(e=>e.object.visible&&e.object.userData.designId&&!a.ids.includes(e.object.userData.designId)&&e.face),d=u?dm(u):null;if(u&&d){let e={kind:`face`,designId:u.object.userData.designId,face:d,index:pm(u)},n=r(l,e),s=n?o(n,e):null;if(s&&(s.kind===`corner`||s.kind===`midpoint`||s.kind===`center`||s.kind===`edge`)){let n=i(e,s.p);if(n&&a.lock&&t.shiftKey)return a.dx=a.lock===`x`?Math.round((n.x-a.start.x)*1e6)/1e6:0,a.dy=a.lock===`y`?Math.round((n.z-a.start.z)*1e6)/1e6:0,a.forced=qe(s.kind),a.squareRef=n.clone(),ie({w:n,kind:s.kind});if(n)return a.dx=Math.round((n.x-a.start.x)*1e6)/1e6,a.dy=Math.round((n.z-a.start.z)*1e6)/1e6,a.byPoint&&a.ids.length===1&&Xm.has(s.kind)&&(a.on={designId:e.designId,at:{x:n.x,y:n.z,z:n.y}}),a.snapped=rp(a.grabKind??null,s.kind,c(e.designId)?.name??`the piece`),ie({w:n,kind:s.kind})}}let p=te(l,a.start.y);if(!p)return;let h=p.x-a.start.x,g=p.z-a.start.z;if({dx:h,dy:g}=Rm(h,g,a.lock),t.shiftKey&&!a.lock){let t=C({u:0,v:0},{u:p.x-a.start.x,v:p.z-a.start.z},e.angleStepsNow());return a.dx=t.p.u,a.dy=t.p.v,a.forced=E(t.deg),ie()}a.dx=Math.round(h/Td)*Td,a.dy=Math.round(g/Td)*Td,ie()};T.current=()=>ne();let se=()=>{let e=A;e&&(le=e.mouse);let t=y.current;if(!e||!t)return ne();let n=e.named?{named:e.named}:{},r=c(e.designId);if(!r)return ne();if(e.ids.length>1){let r={roomId:g.current,designIds:e.ids},i=e.dz??0;if(e.mode===`rotate`)e.turn!==0&&t({name:`design.rotateMany`,inputs:{...r,by:e.turn}});else if(e.dx!==0||e.dy!==0||i!==0){if(e.ids.some(e=>(c(e)?.at.z??0)+i<-1e-6)){e.error=`That's below the floor`,e.dz=0,ie();return}let a={dx:e.dx,dy:e.dy,...i?{dz:i}:{},...n};if(e.copy){let o=pi(D(),e.ids.length);t({name:`design.copyMany`,inputs:{...r,count:1,...a}}),j={designId:o[0],ids:o,dx:e.dx,dy:e.dy,dz:i,...n}}else t({name:`design.moveMany`,inputs:{...r,...a}})}return ne()}if(e.mode===`rotate`)e.turn!==0&&t({name:`design.move`,inputs:{roomId:g.current,designId:r.id,...Jr(r,r.at.angle+e.turn)}});else if(e.dx!==0||e.dy!==0||(e.dz??0)!==0){let i=e.dz??0,a=Math.round(((r.at.z??0)+i)*1e6)/1e6;if(a<-1e-6){e.error=`That's below the floor`,e.dz=0,ie();return}let o=e.on?{hold:{designId:e.on.designId,at:e.on.at,from:{x:e.start.x+e.dx,y:e.start.z+e.dy,z:e.start.y+i}}}:{};if(e.copy){let a=h.current.rooms?.find(e=>e.id===g.current)?.designs??[],s=1;for(;a.some(e=>e.id===`d${s}`);)s++;t({name:`design.copy`,inputs:{roomId:g.current,designId:r.id,count:1,dx:e.dx,dy:e.dy,...i?{dz:i}:{},...n,...o}}),j={designId:`d${s}`,dx:e.dx,dy:e.dy,dz:i,...n},ce(r.id,e.dx,e.dy,i,!0)}else t({name:`design.move`,inputs:{roomId:g.current,designId:r.id,x:Math.round((r.at.x+e.dx)*1e6)/1e6,y:Math.round((r.at.y+e.dy)*1e6)/1e6,...i?{z:a}:{},...n,...o}});e.copy||ce(r.id,e.dx,e.dy,e.dz??0,!1)}ne()},ce=(e,t,n,r,i)=>{let a=c(e);if(!a)return;let o={...a,at:{...a.at,x:a.at.x+t,y:a.at.y+n,z:(a.at.z??0)+r}},s=ri(o);if(!s)return;let l=D().filter(t=>t.id!==e||i).map(e=>({name:e.name,box:ri(e)})).filter(e=>!!e.box),u=i?`The copy of ${a.name}`:a.name,d=Si(u,mi({name:u,box:s},l)),f=d.warn??d.says;np.set(f),f&&setTimeout(()=>np.get()===f&&np.set(null),d.warn?15e3:6e3),d.warn?k({mouse:le,text:`Close, but not lined up`,sub:d.warn}):d.says&&k({mouse:le,text:`Placed`,sub:d.says}),(d.warn||d.says)&&setTimeout(()=>k(null),d.warn?6e3:3500)},le={x:60,y:60};return{moving:ee,startCarry:re,carryMove:ae,carryKey:e=>{let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;let n=A;if(!n){if(!j||!ee())return!1;let t=()=>{k(M?{mouse:le,text:`${M}▏ Enter`,sub:Km(M)}:null),np.set(M?Km(M):null)};if(e.key===`Enter`&&M){let n=Gm(M,j);return M=``,t(),n&&y.current?.({name:j.ids?`design.copyMany`:`design.copy`,inputs:{roomId:g.current,...j.ids?{designIds:j.ids}:{designId:j.designId},...n,...j.named?{named:j.named}:{}}}),j=null,e.preventDefault(),!0}return e.key===`Backspace`&&M?(M=M.slice(0,-1),t(),e.preventDefault(),!0):e.key.length===1&&/[0-9x*/]/i.test(e.key)&&!e.ctrlKey?(M+=e.key,t(),e.preventDefault(),!0):!1}if(e.stopPropagation(),e.key===`Escape`)return ne(),!0;if(e.key===`Control`&&n.mode===`move`){n.copy=!n.copy;for(let e of n.holders)e.visible=n.copy;return ie(),!0}if(n.mode===`move`&&(e.key===`ArrowRight`||e.key===`ArrowLeft`||e.key===`ArrowDown`)){e.preventDefault();let t=e.key===`ArrowRight`?`x`:e.key===`ArrowLeft`?`y`:void 0;return n.lock=!t||n.lock===t?void 0:t,n.lock===`x`&&(n.dy=0),n.lock===`y`&&(n.dx=0),ie(),!0}if(e.key===`Backspace`)return e.preventDefault(),n.typing=n.typing.slice(0,-1),n.error=void 0,ie(),!0;if(e.key===`Enter`&&n.typing.trim()){if(e.preventDefault(),n.mode===`rotate`){let e=Number(n.typing.replace(/°/g,``));return Number.isFinite(e)?(n.turn=e,se(),!0):(n.error=`Type an angle, like 45 or -30`,ie(),!0)}let t=Hm(n.typing,{dx:n.dx,dy:n.dy},n.lock,s);if(!t.ok)return n.error=t.error,ie(),!0;n.dx=t.dx,n.dy=t.dy,n.dz=t.dz,n.on=void 0;let r=Um(n.typing,t);return n.named=r?{...r,unit:d()}:void 0,se(),!0}return e.key.length===1&&/^[\w.,/ "'\-+()°*]$/.test(e.key)&&!e.ctrlKey?(e.preventDefault(),n.typing+=e.key,n.error=void 0,ie(),!0):!1},release:(e,t)=>{let n=A;if(!n||e.button!==0)return;let r=Sf(e,t);if(!r&&!n.clicked)return void(n.clicked=!0);!r&&e.pointerType===`touch`&&ae(e),se()},endCarry:ne,current:()=>A}}var Qm=4.35;function $m(e,t,n){let r=new Map;if(!(n>0))return r;let i=e.flatMap(e=>{if(t&&!t.has(e.id))return[];let n=ri(e);return n?[{id:e.id,b:n}]:[]});if(i.length<2)return r;let a={x:Math.min(...i.map(e=>e.b.x0)),y:Math.min(...i.map(e=>e.b.y0)),z:Math.min(...i.map(e=>e.b.z0))},o={x:Math.max(...i.map(e=>e.b.x1)),y:Math.max(...i.map(e=>e.b.y1)),z:Math.max(...i.map(e=>e.b.z1))},s={x:(a.x+o.x)/2,y:(a.y+o.y)/2,z:(a.z+o.z)/2};for(let{id:e,b:t}of i){let i={x:(t.x0+t.x1)/2,y:(t.y0+t.y1)/2,z:(t.z0+t.z1)/2};r.set(e,{x:(i.x-s.x)*n,y:(i.y-s.y)*n,z:(i.z-s.z)*n})}return r}var eh=[`Top`,`Bottom`,`Front`,`Back`,`Left`,`Right`],th=1e-4,nh={Top:[0,1,th],Bottom:[0,-1,th],Front:[0,0,1],Back:[0,0,-1],Left:[-1,0,0],Right:[1,0,0]},rh=e=>new U(...nh[e]).normalize();function ih(e,t){if(t.length){let n=new Lt;if(e.updateMatrixWorld(!0),e.traverse(e=>{e.isMesh&&typeof e.userData.designId==`string`&&t.includes(e.userData.designId)&&n.expandByObject(e)}),!n.isEmpty())return n}return Qu(e,!0)?.box??null}function ah(e,t,n){return ed(e,t,rh(n),{minRadius:250})}function oh(e,t,n,r,i,a=1){let o=new En().setFromVector3(e.clone().sub(t)),s=2*Math.PI*a/Math.max(1,i);return o.theta-=n*s,o.phi=Math.min(Math.PI-1e-6,Math.max(1e-6,o.phi-r*s)),new U().setFromSpherical(o).add(t)}function sh(e,t,n){let r=n<=0?0:n>=1?1:n*n*(3-2*n),i=new En().setFromVector3(e.position.clone().sub(e.target)),a=new En().setFromVector3(t.position.clone().sub(t.target)),o=a.theta-i.theta;for(;o>Math.PI;)o-=2*Math.PI;for(;o<-Math.PI;)o+=2*Math.PI;let s=e=>e.phi<.001||e.phi>Math.PI-.001;s(i)&&!s(a)&&(i.theta=a.theta,o=0);let c=e.target.clone().lerp(t.target,r),l=new En(i.radius+(a.radius-i.radius)*r,i.phi+(a.phi-i.phi)*r,i.theta+o*r);return{position:new U().setFromSpherical(l).add(c),target:c}}function ch(e){let t=new dt().makeRotationFromQuaternion(e.quaternion.clone().invert()).elements,n=[1,-1,1],r=[];for(let e=0;e<4;e++)for(let i=0;i<4;i++)r.push(e<3&&i<3?lh(n[i]*t[e*4+i]*n[e]):+(e===i));return r}var lh=e=>Math.abs(e)<1e-9?0:Math.round(e*1e6)/1e6,uh=e=>`matrix3d(${ch(e).join(`,`)})`,dh={top:40,right:8,size:92,gap:8};dh.right+dh.size+dh.gap,dh.top+dh.size+dh.gap,dh.right+dh.size+dh.gap+84;var fh=4,ph={Top:`Look straight down at the top`,Bottom:`Look straight up at the bottom`,Front:`Look straight at the front`,Back:`Look straight at the back`,Left:`Look straight at the left end`,Right:`Look straight at the right end`};function mh(e){let t=(0,Y.useRef)(null),n=(0,Y.useRef)(e.box);n.current=e.box;let r=(0,Y.useRef)(null),i=(0,Y.useRef)(()=>{});(0,Y.useEffect)(()=>{let n=0,r=()=>{},a=()=>{let i=e.view.current;if(!i)return void(n=requestAnimationFrame(a));let o=()=>{t.current&&(t.current.style.transform=uh(i.camera))};o(),i.controls.addEventListener(`change`,o),r=()=>i.controls.removeEventListener(`change`,o)};return a(),()=>{cancelAnimationFrame(n),r(),i.current()}},[e.view]);let a=t=>{let n=e.view.current;n&&(n.camera.position.copy(t.position),n.controls.target.copy(t.target),n.controls.update())},o=t=>{let r=e.view.current,o=n.current();if(!r||!o)return;i.current();let s=ah(r.camera,o,t);if(e.still??(typeof window<`u`&&!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches))return a(s);let c={position:r.camera.position.clone(),target:r.controls.target.clone()},l=performance.now(),u=0,d=()=>{let e=Math.min(1,(performance.now()-l)/250);a(e>=1?s:sh(c,s,e)),e<1&&(u=requestAnimationFrame(d))};i.current=()=>cancelAnimationFrame(u),u=requestAnimationFrame(d)};return(0,Z.jsxs)(`div`,{className:`view-cube`,role:`group`,"aria-label":`Which way you're looking. Drag to turn the view; click a side to look straight at it.`,onPointerDown:e=>{if(e.button!==0||e.target.closest(`.view-cube-home`))return;let t=e.target.closest(`[data-face]`)?.dataset.face;i.current(),r.current={x:e.clientX,y:e.clientY,face:t??null,turning:!1},e.preventDefault(),e.stopPropagation();try{e.currentTarget.setPointerCapture?.(e.pointerId)}catch{}},onPointerMove:t=>{let n=r.current,i=e.view.current;if(!n||!i)return;let o=t.clientX-n.x,s=t.clientY-n.y;!n.turning&&Math.hypot(o,s)<=fh||(n.turning=!0,t.currentTarget.classList.add(`turning`),a({position:oh(i.camera.position,i.controls.target,o,s,i.renderer.domElement.clientHeight,i.controls.rotateSpeed),target:i.controls.target.clone()}),n.x=t.clientX,n.y=t.clientY)},onPointerUp:e=>{let t=r.current;r.current=null,e.currentTarget.classList.remove(`turning`),t&&!t.turning&&t.face&&o(t.face);try{e.currentTarget.releasePointerCapture?.(e.pointerId)}catch{}},onPointerCancel:e=>{r.current=null,e.currentTarget.classList.remove(`turning`)},onContextMenu:e=>e.preventDefault(),onWheel:e=>e.stopPropagation(),children:[(0,Z.jsx)(`div`,{className:`view-cube-box`,ref:t,children:eh.map(e=>(0,Z.jsx)(`button`,{type:`button`,tabIndex:-1,className:`view-cube-face ${e.toLowerCase()}`,"data-face":e,title:ph[e],"aria-label":ph[e],onKeyDown:t=>(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),o(e)),children:e},e))}),(0,Z.jsx)(`button`,{type:`button`,className:`view-cube-home`,title:`Back to the starting view, framed on your shapes`,"aria-label":`Back to the starting view`,onClick:e.onHome})]})}var hh=(e,t)=>Math.hypot(e.u-t.u,e.v-t.v)<1e-6,gh=e=>e.pts??[e.a],_h=e=>e.length>=(Vr(e)?2:3),vh=(e,t)=>({...e,pts:t,a:t[0],b:{u:t[0].u,v:t[0].v},hover:null,typing:``,error:void 0,snap:``,lock:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0,depth:void 0,from:void 0,grab:void 0}),yh=(e,t)=>({...e,pts:t,a:t[0],hover:t.at(-1),typing:``,error:void 0,arcEnd:void 0,bend:void 0,arcKeyAt:void 0});function bh(e){let t=gh(e);return _h(t)?vh(e,t):null}function xh(e){let t=gh(e).map(e=>({...e}));return delete t.at(-1).bulge,{...yh(e,t),b:null,depth:void 0,from:void 0,grab:void 0}}function Sh(e,t){let n=gh(e);if(hh(t,n.at(-1)))return null;let r=hh(t,n[0]);return e.arc?r&&n.length<2?null:{...e,pts:n,arcEnd:{u:t.u,v:t.v},bend:0,hover:t,typing:``,error:void 0,arcKeyAt:void 0}:r?_h(n)?vh(e,n):null:yh(e,[...n,{u:t.u,v:t.v}])}function Ch(e,t){let n=e.arcEnd;if(!n)return null;let r=gh(e).map(e=>({...e})),i=r.at(-1);return t?i.bulge=t:delete i.bulge,hh(n,r[0])?_h(r)?vh(e,r):null:yh(e,[...r,n])}function wh(e){if(e.arcEnd)return{...e,arcEnd:void 0,bend:void 0,error:void 0};let t=gh(e).slice(0,-1).map(e=>({...e}));return t.length===0?null:(delete t.at(-1).bulge,yh(e,t))}function Th(e,t,n){return e.b||e.typing?null:e.arcKeyAt!==void 0&&n-e.arcKeyAt<1500&&/^[a-z_]$/i.test(t)?{...e,arc:!e.arc,arcKeyAt:void 0,arcEnd:void 0,typing:`a${t}`,error:void 0}:t.toLowerCase()===`a`?{...e,arc:!e.arc,arcKeyAt:n,arcEnd:void 0,bend:void 0,error:void 0}:null}function Eh(e,t){let n=e.trim();if(t.some(e=>e.toLowerCase()===n.toLowerCase()))return null;let r=/^r\s*(?=[\d.(])(.+)$/i.exec(n);return r?r[1]:null}function Dh(e,t,n){let r=e.typing??``,i=t=>({...e,error:t});if(e.shape===`line`&&e.arcEnd){let n=Nr(gh(e).at(-1),e.arcEnd,r,e.bend??1,t);return n.ok?Ch(e,n.bulge)??i(`That doesn't close a shape.`):i(n.error)}let a=Eh(r,n);if(a===null)return null;let o=t(a);if(!o.ok)return i(o.error);if(e.shape===`rect`){if(!e.b||e.offset)return null;if(e.piece)return i(`Round a piece after: draw it on the floor, or use Round-over.`);let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,a]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)],s=Ir([{u:t,v:r},{u:n,v:r},{u:n,v:a},{u:t,v:a}],o.mm);return s.ok?{...vh(e,s.pts),shape:`line`,depth:e.depth,foot:void 0,place:void 0}:i(s.error)}if(e.shape!==`line`)return null;let s=gh(e);if(e.b){let t=Ir(s,o.mm);return t.ok?{...vh(e,t.pts),depth:e.depth}:i(t.error)}if(s.length<3)return i(`Draw both sides of the corner first, then r and the radius.`);let c=Hr(s,s.length-2,o.mm,!1);return c.ok?yh(e,c.pts):i(c.error)}function Oh(e){let t=gh(e);if(e.b)return kr(t);let n=kr(t,!1);return e.arcEnd&&n.push(...wr(t.at(-1),e.arcEnd,e.bend)),n}function kh(e,t,n,r,i){if(n){let t=r.p,i=n===`u`?{u:t.u,v:e.v}:{u:e.u,v:t.v};return{inf:{p:i,kind:`step`,words:qe(r.kind),guides:[{from:t,to:i}],axis:n},square:{ref:t,foot:i}}}if(!i.length)return null;let a=C(e,t,i),o=a.deg%180==0?`u`:a.deg%180==90?`v`:void 0;return{inf:{p:a.p,kind:`step`,words:E(a.deg),guides:[],...o?{axis:o}:{}}}}var Ah={b:`box`,l:`line`,r:`rect`,c:`circle`,p:`push`,f:`edge`,m:`move`,q:`rotate`,e:`delete`,t:`tape`,o:`offset`,a:`arc`,d:`dim`,w:`follow`,x:`section`,i:`mirror`,s:`scale`,k:`board`,v:`angle`};function jh(e,t,n,r){if(t||e.length!==1)return null;let i=e.toLowerCase(),a=Ah[i];return!a||n.some(e=>e.toLowerCase().startsWith(i))||r===`line`&&(i===`r`||i===`a`)||r===`circle`&&i===`d`||i===`w`?null:a}function Mh(e){let{camera:t,controls:n,content:r,sketchNow:i,toolNow:a,draftNow:o,runNow:s,unitNow:c,pickTool:l,carried:u,setCarryInfo:d}=e,f=()=>{let e=Qu(r,!0);if(!e)return;let i=ed(t,e.box,t.position.clone().sub(n.target),{minRadius:250});t.position.copy(i.position),n.target.copy(i.target),n.update()},p=``,m=null,h={x:60,y:60},g=0,_=e=>{d({mouse:h,text:e,sub:`press the key again to switch back`});let t=g=Date.now();setTimeout(()=>g===t&&d(null),1600)},v=e=>d(p||e?{mouse:h,text:`${p}▏ Enter`,sub:e??`name a size: leg = 28`}:null);return{freeKey:e=>{if(!i.current||o.current||u()||e.ctrlKey||e.metaKey||e.altKey)return!1;let t=e.target;if(t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable))return!1;if(!p&&e.shiftKey&&e.key.toLowerCase()===`z`)return e.preventDefault(),e.stopPropagation(),f(),!0;if(p&&e.key===`Escape`)return p=``,v(),!0;if(p&&e.key===`Backspace`)return e.preventDefault(),p=p.slice(0,-1),v(),!0;if(p.length===1&&m&&(e.key===`Enter`||e.key===`Escape`))return p=``,m=null,!0;if(p.length===1&&m&&Date.now()-m.at>1500&&(p=``,m=null),p&&e.key===`Enter`){e.preventDefault();let t=jr(p);return t?(s.current?.({name:`size.set`,inputs:{name:t.name,expr:t.expr,unit:c.current}}),p=``,v(),!0):(v(`Type a name, = and its size: leg = 28`),!0)}if(!p&&!Mf(e)&&(e.key===` `||e.key.length===1&&Ah[e.key.toLowerCase()])){let t=e.key===` `?`select`:Ah[e.key.toLowerCase()];return e.preventDefault(),e.stopPropagation(),e.key!==` `&&t===a.current&&ae(t)?(_(se(t)),!0):(e.key!==` `&&(m={tool:a.current,at:Date.now()},p=e.key),l.current(t),!0)}return e.key.length===1&&/^[\w.,/ ×*"'\-+()=]$/.test(e.key)&&(p||/^[a-z_]$/i.test(e.key))?(e.preventDefault(),e.stopPropagation(),m&&p.length===1&&p.toLowerCase()===e.key.toLowerCase()&&Ah[e.key.toLowerCase()]===a.current&&ae(a.current)&&Date.now()-m.at<=1500?(p=``,m=null,_(se(a.current)),!0):(m&&p.length===1&&(Date.now()-m.at>1500?p=``:l.current(m.tool),m=null),p+=e.key,v(),!0)):!1},mouseAt:e=>{h=e},mouse:()=>h}}function Nh(e,t,n){let[r,i]=[[`u0`,e.u-t.u0],[`u1`,t.u1-e.u],[`v0`,e.v-t.v0],[`v1`,t.v1-e.v]].reduce((e,t)=>t[1]<e[1]?t:e);return i<=n?r:null}function Ph(e,t,n){let r=e.u1-e.u0,i=e.v1-e.v0;return n>=0?t?n>=(t[0]===`u`?r:i)?null:t===`u0`?{...e,u1:e.u0+n}:t===`u1`?{...e,u0:e.u1-n}:t===`v0`?{...e,v1:e.v0+n}:{...e,v0:e.v1-n}:2*n<Math.min(r,i)?{u0:e.u0+n,v0:e.v0+n,u1:e.u1-n,v1:e.v1-n}:null:null}function Fh(e,t,n,r){let i=e.u1-e.u0,a=e.v1-e.v0,o=t=>t===`u0`?n.u-e.u0:t===`u1`?e.u1-n.u:t===`v0`?n.v-e.v0:e.v1-n.v,s=t?o(t):Math.min(o(`u0`),o(`u1`),o(`v0`),o(`v1`)),c=t?(t[0]===`u`?i:a)-r:Math.min(i,a)/2-r,l=Math.round(Math.max(0,s)/r)*r;return Math.max(0,Math.min(l,Math.floor(c/r)*r))}function Ih(e,t){let{u0:n,v0:r,u1:i,v1:a}=e;return t===`u0`?[{u:n,v:r},{u:n,v:a}]:t===`u1`?[{u:i,v:r},{u:i,v:a}]:t===`v0`?[{u:n,v:r},{u:i,v:r}]:t===`v1`?[{u:n,v:a},{u:i,v:a}]:[{u:n,v:r},{u:i,v:r},{u:i,v:a},{u:n,v:a}]}function Lh(e){return e.kind===`floor`?e.stand?{kind:`floor`,stand:{axis:e.stand.axis,at:e.stand.at}}:{kind:`floor`}:{kind:`face`,designId:e.designId,face:{axis:e.face.axis,side:e.face.side,at:e.face.at,rect:{...e.face.rect}}}}function Rh(e){return{shape:e.shape===`circle`?`circle`:`rect`,rect:Ed(e),on:Lh(e.target)}}function zh(e){let t=e.on.kind===`floor`?e.on.stand?{kind:`floor`,stand:{...e.on.stand}}:{kind:`floor`}:{kind:`face`,designId:e.on.designId,face:{...e.on.face,rect:{...e.on.face.rect}}},n=e.rect;if(e.shape===`circle`){let r={u:(n.u0+n.u1)/2,v:(n.v0+n.v1)/2};return{shape:`circle`,target:t,a:r,b:{u:r.u+(n.u1-n.u0)/2,v:r.v},hover:null,flatId:e.id}}return{shape:`rect`,target:t,a:{u:n.u0,v:n.v0},b:{u:n.u1,v:n.v1},hover:null,flatId:e.id}}function Bh(e,t){let n=(e,t,n)=>new U(e,n,t);if(e.kind===`floor`){if(!e.stand)return{U:n(1,0,0),V:n(0,1,0),N:n(0,0,1),O:new U};let t=e.stand;return{U:t.axis===`y`?n(1,0,0):n(0,1,0),V:n(0,0,1),N:t.axis===`y`?n(0,1,0):n(1,0,0),O:t.axis===`y`?n(0,t.at,0):n(t.at,0,0)}}let r=t.find(t=>t.id===e.designId);if(!r)return null;let i=e.face,a=-Pr(r.steps)+(r.at.z??0),o=i.axis===`x`?n(1,0,0):i.axis===`y`?n(0,1,0):n(0,0,1),s=Jn(i.axis,i.at,{u:0,v:0});return{U:i.axis===`x`?n(0,1,0):n(1,0,0),V:i.axis===`z`?n(0,1,0):n(0,0,1),N:o.multiplyScalar(i.side),O:n(s.x,s.y,s.z+a),holder:{x:r.at.x,y:r.at.y,angle:r.at.angle}}}var Vh=.6;function Hh(e,t,n){let r=Bh(e.on,t);if(!r)return null;let i=e.rect,a=new qt;e.shape===`circle`?a.absarc((i.u0+i.u1)/2,(i.v0+i.v1)/2,(i.u1-i.u0)/2,0,Math.PI*2,!1):(a.moveTo(i.u0,i.v0),a.lineTo(i.u1,i.v0),a.lineTo(i.u1,i.v1),a.lineTo(i.u0,i.v1),a.closePath());let o=new dt().makeBasis(r.U,r.V,r.N).setPosition(r.O.clone().add(r.N.clone().multiplyScalar(Vh))),s=new W(new Gt(a,48).applyMatrix4(o),new Ot({color:n?15246103:1929144,transparent:!0,opacity:n?.3:.14,depthWrite:!1,side:2})),c=new ft(new zt().setFromPoints(a.getPoints(48).map(e=>new U(e.x,e.y,0).applyMatrix4(o))),new bt({color:n?11758336:736619}));s.raycast=()=>{},c.raycast=()=>{};let l=new st;if(l.add(s,c),l.userData.flatId=e.id,l.userData.U=r.U,l.userData.V=r.V,r.holder){let t=new st;return t.position.set(r.holder.x,0,r.holder.y),t.rotation.y=-(r.holder.angle*Math.PI)/180,t.add(l),t.userData.flatId=e.id,t}return l}function Uh(e,t){let{rayAt:n,meshOf:r,pointOn:i,toWorld:a,toScreen:o,featuresOf:s,snapFeaturesOf:c,inferAt:l,inferSpan:u,showHint:d,targetAt:f,sizesNow:p,angleStepsNow:m,readLen:h,isPair:g,readPair:_,isTriple:v,readTriple:y,partsSoFar:b,designNow:x}=e,{renderer:S,camera:C,content:w,toolNow:T,sketchNow:E,draftNow:D,finishNow:O,pickTool:A,pickRef:j,setHint:M,setCarryInfo:ee}=t,te=e=>{let t=t=>{let n=a(e.target,t);return n?o(n):null},n=t(e.a),r=t({u:e.a.u+100,v:e.a.v}),i=t({u:e.a.u,v:e.a.v+100});return!n||!r||!i||km({x:r.x-n.x,y:r.y-n.y},{x:i.x-n.x,y:i.y-n.y})},ne=(e,t)=>{let n=a(e,t),r=S.domElement.getBoundingClientRect(),i=n?C.position.distanceTo(n):3e3;return bf()*(2*i*Math.tan(C.fov/2*Math.PI/180)/Math.max(1,r.height))},N=e=>t.putDraft(!e||e.shape===`line`?e:re({...e,firstU:te(e),sized:e.typing?e.sized:void 0})),re=e=>{if(!e.b||e.depth||e.offset||e.typing||e.whole||e.piece||e.shape!==`rect`&&e.shape!==`circle`||je(e)||!t.keepFlat)return e;let n=t.keepFlat.current(e);return n?{...e,flatId:n}:e},ie=(e,t)=>{let n=zh(e);return{...n,grab:t?_e(t,n)??0:0}},oe=(e,t)=>t?e:{...e.height?{width:e.height}:{},...e.width?{height:e.width}:{}},ce=e=>{let t=e.typing??``;if(e.shape===`line`||e.offset||/^\s*@/.test(t))return e;let n=Nm(b(t.replace(/⌀/g,``)),!!e.b,/[,x×]/i.test(t));if(e.shape===`circle`)return{...e,sized:{u:n.first,h:n.second??n.third}};let r=te(e);return{...e,sized:{u:r?n.first:n.second,v:r?n.second:n.first,h:n.third}}},le=()=>T.current===`push`&&(!!t.coarse||vf.on||!!D.current?.whole||!!D.current?.b&&!D.current.offset)||T.current===`select`&&(!!D.current?.whole||ue!==null),ue=null,de=e=>{if(ue=null,e.button!==0||e.pointerType===`touch`||!E.current||T.current!==`select`||D.current||!ge())return;let r=f(n(e));if(r===`blocked`||r===`curved`||r.kind!==`face`)return;let i=s(r);i&&!gm(i,r.face.rect)||r.face.holes===`shaped`||(ue={clientX:e.clientX,clientY:e.clientY,target:r},t.holdView?.(!0))},fe=e=>{let t=ue;if(!t||D.current)return!1;if(Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<4)return!0;let n=t.target.face.rect,r={shape:`rect`,target:t.target,a:{u:n.u0,v:n.v0},b:{u:n.u1,v:n.v1},hover:null,whole:!0};return N({...r,grab:_e(t,r)??0}),j.current({designId:t.target.designId,face:null}),M(null),me=!0,ue=null,!0},pe=()=>E.current&&(T.current===`rect`||T.current===`circle`||T.current===`line`||T.current===`box`||T.current===`offset`||T.current===`arc`||le()),me=!1,he=e=>{let r=n(e),a=f(r);if(a===`blocked`){let t=S.domElement.getBoundingClientRect();return ee({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:`That's in the way`,sub:`Draw on the floor or on a shape (not on a wall or a cabinet yet)`}),window.setTimeout(()=>ee(null),2600),!1}let o=T.current===`box`&&a!==`curved`&&a.kind===`face`,c=T.current===`box`&&!o?{kind:`floor`}:a;if(c===`curved`){let e=fn(r,w).find(e=>e.object.visible&&e.object.userData.designId&&e.face);return e&&j.current({designId:e.object.userData.designId,face:null}),!1}let u=i(r,c);if(!u)return!1;let d=mf(uf.get());if(c.kind===`floor`&&d&&pf.has(T.current)){let e={axis:d,at:d===`y`?u.v:u.u},n=d===`y`?u.u:u.v;t.showPlane?.({axis:d,at:e.at,across:n});let r=l({u:n,v:0},{kind:`floor`,stand:e}),i=T.current===`line`||T.current===`arc`?`line`:`rect`;return N({shape:i,target:{kind:`floor`,stand:e},a:r.p,b:null,hover:null,snap:r.words,...i===`line`?{pts:[r.p],arc:T.current===`arc`}:{}}),M(null),!0}if(T.current===`push`){let n=t.flatAt?.current(c,u);if(n)return t.putDraft(ie(n,e)),M(null),!0;if(c.kind!==`face`)return!1;let r=c.face.rect,i=s(c);if(i&&!gm(i,r)||c.face.holes===`shaped`){let t=S.domElement.getBoundingClientRect();return ee({mouse:{x:e.clientX-t.left,y:e.clientY-t.top},text:c.face.holes===`shaped`?`This face has a round or shaped opening`:`Not a square-cornered face`,sub:`Draw on it (Rectangle or Circle) and push that`}),window.setTimeout(()=>ee(null),2600),!1}let a={shape:`rect`,target:c,a:{u:r.u0,v:r.v0},b:{u:r.u1,v:r.v1},hover:null,whole:!0};return N({...a,grab:_e(e,a)??0}),j.current({designId:c.designId,face:null}),M(null),!0}if(T.current===`offset`){if(c.kind!==`face`)return!1;let e=c.face.rect,t=Nh(u,e,ne(c,u)),n=Ph(e,t,0)??e;return N({shape:`rect`,target:c,a:{u:n.u0,v:n.v0},b:{u:n.u1,v:n.v1},hover:null,offset:!0,offsetBy:0,...t?{offsetEdge:t}:{}}),j.current({designId:c.designId,face:null}),M(null),!0}let p=l(u,c),m=T.current===`circle`?`circle`:T.current===`line`||T.current===`arc`?`line`:`rect`,h=m===`rect`&&k.get();return N({shape:m,target:c,a:p.p,b:null,hover:null,snap:p.words,...m===`line`?{pts:[p.p],arc:T.current===`arc`}:{},...o?{piece:!0}:{},...h?{center:!0}:{}}),M(null),c.kind===`face`&&j.current({designId:c.designId,face:null}),!0},P=(e,t)=>{let r=i(n(e),t.target);if(!r)return;if(t.shape===`line`&&t.arcEnd)return Se(Ch(t,Gr(gh(t).at(-1),t.arcEnd,r,Td)));if(t.shape===`line`)return I(t,ye(r,t).p);let a=t.shape===`circle`?r:t.piece&&t.target.kind===`face`?u(r,t.target,t.a).p:l(r,t.target,[t.a]).p,o=Ed({...t,b:a});if(!(o.u1-o.u0<1||o.v1-o.v0<1)){if(t.center)return N({...t,a:{u:o.u0,v:o.v0},b:{u:o.u1,v:o.v1},center:void 0,hover:null,typing:``,error:void 0,snap:``,depth:0}),M(null);N({...t,b:a,hover:null,typing:``,error:void 0,snap:``,depth:0}),M(null)}},_e=(e,t)=>{let i=Ed(t),o=a(t.target,{u:(i.u0+i.u1)/2,v:(i.v0+i.v1)/2});if(!o)return null;let s=new U(0,1,0);if(t.target.kind===`floor`&&t.target.stand&&(s=t.target.stand.axis===`y`?new U(0,0,1):new U(1,0,0)),t.target.kind===`face`){let e=r(t.target.designId);if(!e?.parent)return null;let n=t.target.face,i=n.axis===`x`?new U(n.side,0,0):n.axis===`y`?new U(0,0,n.side):new U(0,n.side,0);e.parent.updateMatrixWorld(),s=e.parent.localToWorld(i).sub(e.parent.localToWorld(new U)).normalize()}let c=n(e).ray,l=o.clone().sub(c.origin),u=s.dot(c.direction),d=s.dot(l),f=c.direction.dot(l),p=1-u*u;return Math.abs(p)<1e-6?null:(u*f-d)/p},ve=(e,t)=>{let n=_e(e,t);if(n===null)return;let r=S.domElement.getBoundingClientRect(),i={x:e.clientX-r.left,y:e.clientY-r.top},a=t.grab??0;if(t.shape===`line`){let r=t.from??{x:e.clientX,y:e.clientY};if(a=t.grab??n,Math.hypot(e.clientX-r.x,e.clientY-r.y)<24)return N({...t,from:r,grab:a,depth:void 0,mouse:i});t={...t,from:r,grab:a}}let o=Math.round((n-a)/Td)*Td;t.target.kind===`floor`&&(o=Math.max(Td,o)),t.target.kind===`face`&&(e.ctrlKey||e.metaKey)&&(o=Math.max(Td,o)),N({...t,depth:o,mouse:i,apart:t.target.kind===`face`&&(e.ctrlKey||e.metaKey)?!0:void 0})},ye=(e,t)=>{let n=t.pts??[t.a],r=n[n.length-1],i=a(t.target,e),o=S.domElement.getBoundingClientRect(),s=i?C.position.distanceTo(i):3e3,l=bf()*(2*s*Math.tan(C.fov/2*Math.PI/180)/Math.max(1,o.height)),u=c(t.target),d=n.slice(0,-1).map(e=>({...e,kind:`corner`}));return bm(e,r,{points:[...u?.points??[],...d],segments:u?.segments??[]},t.target.kind===`face`?t.target.face.rect:null,Td,l,t.lock)},be=(e,t,n)=>{let r=t.pts??[t.a],i=r[r.length-1],a=kh(i,e,t.lock,ye(e,{...t,lock:void 0}),m());return a?{inf:{...n,...a.inf},...a.square?{square:a.square}:{}}:{inf:n}},F=(e,t,n)=>{e.pts??e.a;let r=Oh(e).map(t=>a(e.target,t)).filter(e=>!!e).map(o),i=null;if(!e.b&&!e.arcEnd&&e.hover&&r.length){let n=a(e.target,e.hover);if(n){let a=o(n),s=r[r.length-1];i={x1:s.x,y1:s.y,x2:a.x,y2:a.y,color:t?.axis?fm(e.target,t.axis).color:`#33414a`}}}let s=t&&t.kind!==`step`&&t.kind!==`axis`&&e.hover?(()=>{let n=a(e.target,e.hover);return n?{...o(n),kind:t.kind}:null})():null,c=(t?.guides??[]).flatMap(t=>{let n=a(e.target,t.from),r=a(e.target,t.to);if(!n||!r)return[];let i=o(n),s=o(r);return[{x1:i.x,y1:i.y,x2:s.x,y2:s.y}]}),l=t=>{let n=a(e.target,t);return n?o(n):null},[u,d,f]=n?[l(n.foot),l(n.ref),r[r.length-1]??null]:[null,null,null],p=u&&d&&f?Jm(u,d,f):[];M({marker:s,guides:c,path:{pts:r,rubber:i,closed:!!e.b},...p.length?{square:p}:{}})},xe=(e,t)=>{let r=S.domElement.getBoundingClientRect(),a=i(n(e),t.target);if(!a)return;if(t.arcEnd){let n=Gr(gh(t).at(-1),t.arcEnd,a,Td);return Se({...t,bend:n,snap:Math.abs(n)===1?`half circle`:``,mouse:{x:e.clientX-r.left,y:e.clientY-r.top}})}let o=ye(a,t),{inf:s,square:c}=e.shiftKey?be(a,t,o):{inf:o,square:void 0},l=s.axis?t.lock===s.axis?`held to ${fm(t.target,s.axis).name}`:`on ${fm(t.target,s.axis).name} axis`:``,u={...t,hover:s.p,snap:[l,s.words].filter(Boolean).join(`, `),mouse:{x:e.clientX-r.left,y:e.clientY-r.top}};N(u),F(u,s,c)},I=(e,t)=>Se(Sh(e,t)),Se=e=>{e&&(N(e),F(e))},Ce=(e,t)=>{let n=e.target;if(n.kind!==`face`)return;let r=x(n.designId)?.steps[0];if(r?.kind!==`block`)return;let[i,a]=Hn(n.face.axis),o=e.shape===`circle`?{}:{u:e.foot?.width,v:e.foot?.height},s=Vn(t,n.face.rect,Ed(e),{u:or(r,i),v:or(r,a)},o,h);if(!s.ok)return N({...e,error:s.error});let c=s.rect;if(e.shape===`circle`){let t=(c.u1-c.u0)/2,n={u:(c.u0+c.u1)/2,v:(c.v0+c.v1)/2};return Math.abs(c.v1-c.v0-2*t)>.01?N({...e,error:`A circle takes two distances: @3,2`}):N({...e,a:n,b:{u:n.u+t,v:n.v},typing:``,error:void 0,offset:!1,place:s.place})}N({...e,a:{u:c.u0,v:c.v0},b:{u:c.u1,v:c.v1},typing:``,error:void 0,offset:!1,place:s.place})},we=e=>e.target.kind===`face`&&!e.piece?e.target.face.rect:null,Te=(e,t,n,r)=>{if(e.center&&!e.b){let r=kd({u0:e.a.u-t/2,v0:e.a.v-n/2,u1:e.a.u+t/2,v1:e.a.v+n/2},we(e));return{a:{u:r.u0,v:r.v0},b:{u:r.u1,v:r.v1},center:void 0}}let i=kd(ir(e.a,t,n,r),we(e)),a=!!r&&r.u<e.a.u,o=!!r&&r.v<e.a.v;return{a:{u:a?i.u1:i.u0,v:o?i.v1:i.v0},b:{u:a?i.u0:i.u1,v:o?i.v0:i.v1}}},Ee=e=>{if(e.button!==0||!pe())return;let t=D.current;if(!t||e.pointerType!==`touch`&&t.b&&!t.depth&&!t.offset&&t.shape!==`line`&&!je(t)&&(T.current===`rect`||T.current===`circle`||T.current===`offset`))return void(me=he(e));if(e.pointerType===`touch`&&t.b&&!t.offset){let n=_e(e,t);n!==null&&N({...t,grab:n-(t.depth??0),...t.shape===`line`&&!t.depth?{from:{x:e.clientX,y:e.clientY}}:{}})}},De=()=>{me&&N(null),me=!1},Oe=e=>{if(fe(e))return;let r=D.current;if(!r&&t.showPlane){let r=mf(uf.get()),a=r&&pf.has(T.current)?f(n(e)):null,o=a&&a!==`blocked`&&a!==`curved`&&a.kind===`floor`?i(n(e),a):null;t.showPlane(o&&r?{axis:r,at:r===`y`?o.v:o.u,across:r===`y`?o.u:o.v}:null)}if(!r&&T.current===`offset`)return ke(e);if(!r&&T.current===`push`&&t.pickedFlat?.current&&!vf.on)return void t.putDraft(ie(t.pickedFlat.current,e));if(r?.offset)return L(e,r);if(r?.b)return je(r)?ve(e,r):void 0;if(r?.shape===`line`)return xe(e,r);let a=S.domElement.getBoundingClientRect(),o={x:e.clientX-a.left,y:e.clientY-a.top},s=n(e),c=r?r.target:f(s);if(c===`curved`||c===`blocked`)return M(null);let p=i(s,c);if(!p)return M(null);if(r?.shape===`circle`)return M(null),N({...r,hover:p,snap:``,mouse:o});let m=r?.piece&&c.kind===`face`?u(p,c,r.a):l(p,c,r?[r.a]:[]);r?(d(c,m),N({...r,hover:m.p,snap:m.words,mouse:o})):d(c,m,{words:m.words,mouse:o})},ke=e=>{let t=f(n(e));if(t===`blocked`||t===`curved`||t.kind!==`face`)return M(null);let r=i(n(e),t);if(!r)return M(null);let s=Nh(r,t.face.rect,ne(t,r)),c=Ih(t.face.rect,s).map(e=>a(t,e)).filter(e=>!!e).map(o),l=S.domElement.getBoundingClientRect();M({marker:null,guides:[],lit:{pts:c,closed:!s},words:s?`this edge`:`this face`,mouse:{x:e.clientX-l.left,y:e.clientY-l.top}})},L=(e,t)=>{if(M(null),t.target.kind!==`face`)return;let r=i(n(e),t.target);if(!r)return;let a=t.target.face.rect,o=Fh(a,t.offsetEdge??null,r,Td),s=Ph(a,t.offsetEdge??null,o);if(!s)return;let c=S.domElement.getBoundingClientRect();N({...t,a:{u:s.u0,v:s.v0},b:{u:s.u1,v:s.v1},offsetBy:o,mouse:{x:e.clientX-c.left,y:e.clientY-c.top}})},Ae=e=>N({...e,offset:!1,offsetEdge:void 0,offsetBy:void 0,typing:``,error:void 0}),je=e=>of(T.current,e,{finger:!!t.coarse||vf.on,pullOn:ge(),riseOn:z.get()}),Me=(e,n)=>ue?(ue=null,t.holdView?.(!1),!1):(T.current===`select`&&t.holdView?.(!1),e.button===0&&Ne(e,n),!0),Ne=(e,t)=>{let n=Sf(e,t),r=D.current,i=e.pointerType===`touch`;if(me)me=!1,n&&r&&!r.b&&P(e,r),n&&r?.offset&&r.offsetBy&&Ae(r),n&&(r?.whole||r?.flatId)&&r.depth&&O.current(r,r.depth);else{if(i&&n&&r?.b&&!r.offset&&r.depth)return O.current(r,r.depth);if(!r)return void(!n&&he(e));if(r.offset)return void(r.offsetBy?Ae(r):void 0);if(!r.b)return P(e,r);!n&&r.depth&&O.current(r,r.depth)}};return{drawing:pe,drawDown:Ee,drawMove:Oe,drawUp:Me,drawKey:e=>{!D.current&&T.current===`push`&&t.pickedFlat?.current&&E.current&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[\d.(-]$/.test(e.key)&&t.putDraft(ie(t.pickedFlat.current,null));let n=t.pickedNow?.current;if(!D.current&&T.current===`offset`&&n?.face&&E.current&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[\d.(]$/.test(e.key)){let e=n.face,t={kind:`face`,designId:n.designId,face:e,...e.index===void 0?{}:{index:e.index}};N({shape:`rect`,target:t,a:{u:e.rect.u0,v:e.rect.v0},b:{u:e.rect.u1,v:e.rect.v1},hover:null,offset:!0,offsetBy:0})}let r=D.current;if(!r||!pe()||e.ctrlKey||e.metaKey||e.altKey)return;let i=e.target;if(i&&(i.tagName===`INPUT`||i.tagName===`TEXTAREA`||i.isContentEditable))return;let a=r.typing??``;if(e.key.toLowerCase()===`w`&&!Mf(e)&&!a&&(r.b||r.shape===`line`&&(r.pts?.length??0)>=2))return e.preventDefault(),e.stopPropagation(),A.current(`follow`);if(r.shape===`line`&&!r.b&&!a&&e.key.length===1&&!Mf(e)){let t=Th(r,e.key,Date.now());if(t)return e.preventDefault(),e.stopPropagation(),Se(t)}if(e.key===`Enter`&&a.trim()){let t=Dh(r,h,p().map(e=>e.name));if(t)return e.preventDefault(),t.shape===`line`?Se(t):N(t)}if(e.key===`Enter`&&!a.trim()&&r.arcEnd)return e.preventDefault(),Se(Ch(r,r.bend??0));if(e.key===`Backspace`&&!a&&r.arcEnd)return e.preventDefault(),Se(wh(r));if(r.shape===`line`&&!r.b){let t=r.pts??[r.a],n=t[t.length-1];if(e.key.startsWith(`Arrow`)){e.preventDefault(),e.stopPropagation();let t=e.key===`ArrowRight`?`red`:e.key===`ArrowLeft`?`green`:e.key===`ArrowUp`?`blue`:null,n=t?[`u`,`v`].find(e=>fm(r.target,e).name===t):void 0;return N({...r,lock:!n||r.lock===n?void 0:n})}if(e.key===`Enter`){if(e.preventDefault(),!a.trim())return Se(bh(r));let t=h(a);return t.ok?t.mm>0?I(r,xm(n,r.hover??{u:n.u+1,v:n.v},t.mm)):N({...r,error:`How long?`}):N({...r,error:t.error})}if(e.key===`Backspace`&&!a){e.preventDefault();let t=wh(r);return t?Se(t):N(null)}}if(e.key===`Backspace`&&!a&&r.shape===`line`&&r.b)return e.preventDefault(),Se(xh(r));if(e.key===`Enter`){if(!a.trim()){r.b&&r.depth&&(e.preventDefault(),O.current(r,r.depth));return}if(e.preventDefault(),r.offset&&r.offsetEdge&&r.target.kind===`face`){let e=h(a);if(!e.ok)return N({...r,error:e.error});let t=Ph(r.target.face.rect,r.offsetEdge,e.mm);return!t||!(e.mm>0)?N({...r,error:e.mm>0?`That's as wide as the face, or more.`:`How far? More than nothing.`}):Ae({...r,a:{u:t.u0,v:t.v0},b:{u:t.u1,v:t.v1}})}if(r.offset)return Ce(r,`@${a.replace(/^\s*@/,``)}`);if(r.b&&r.shape!==`line`&&r.target.kind===`face`&&/^\s*@/.test(a))return Ce(r,a);if(r.shape!==`line`&&r.shape!==`circle`&&v(a)){let e=y(a);if(!e.ok)return N({...r,error:e.error});let t=te(r),n=Am(e.sizes[0],e.sizes[1],t),i=oe({...e.exprs[0]?{width:e.exprs[0]}:{},...e.exprs[1]?{height:e.exprs[1]}:{}},t),o={...r,...Te(r,n.u,n.v,r.b??r.hover),hover:null,typing:``,error:void 0,sized:void 0,foot:i,place:void 0},s=e.sizes[2],c=r.target.kind===`face`?tf(s,r.depth):s;return O.current(o,c,e.exprs[2]&&c!==s?`-(${e.exprs[2]})`:e.exprs[2])}if(r.shape===`circle`&&g(a)){let e=_(a);if(!e.ok)return N({...r,error:e.error});let t={...r,b:{u:r.a.u+e.width/2,v:r.a.v},hover:null,typing:``,error:void 0,sized:void 0},n=r.target.kind===`face`?tf(e.height,r.depth):e.height;return O.current(t,n,e.exprs.height&&n!==e.height?`-(${e.exprs.height})`:e.exprs.height)}if(r.b&&r.shape!==`line`&&g(a)){let e=_(a);if(!e.ok)return N({...r,error:e.error});let t=te(r),n=Am(e.width,e.height,t);return N({...r,...Te(r,n.u,n.v,r.b),typing:``,error:void 0,foot:oe(e.exprs,t),place:void 0})}if(r.b&&r.shape===`circle`&&/⌀|dia(?![a-z_])|^\s*d(?![a-z_])/i.test(a)){let e=h(a.replace(/⌀|dia(?![a-z_])|^\s*d(?=\s*[\d.(])/gi,``));return!e.ok||!(e.mm>0)?N({...r,error:e.ok?`How big across?`:e.error}):N({...r,b:{u:r.a.u+e.mm/2,v:r.a.v},typing:``,error:void 0})}if(r.b){let e=h(a);if(!e.ok)return N({...r,error:e.error});if(Math.abs(e.mm)<.1)return N({...r,error:`How far? More than nothing.`});let t=r.target.kind===`face`?tf(e.mm,r.depth):e.mm;return O.current(r,t,e.expr&&t!==e.mm?`-(${e.expr})`:e.expr)}if(r.shape===`circle`){let e=h(a.replace(/⌀/g,``));return e.ok?e.mm>0?N({...r,b:{u:r.a.u+e.mm/2,v:r.a.v},hover:null,typing:``,error:void 0}):N({...r,error:`How big across?`}):N({...r,error:e.error})}let t=_(a);if(!t.ok)return N({...r,error:t.error});let n=te(r),i=Am(t.width,t.height,n);return N({...r,...Te(r,i.u,i.v,r.hover),hover:null,typing:``,error:void 0,foot:oe(t.exprs,n)})}if(e.key===`Backspace`)return e.preventDefault(),N(ce({...r,typing:a.slice(0,-1),error:void 0}));let o=Mf(e)?null:jh(e.key,a,p().map(e=>e.name),r.shape);if(o){if(e.preventDefault(),e.stopPropagation(),o===T.current&&ae(o)){let e=se(o);r.shape===`rect`&&!r.b&&N({...r,center:k.get()?!0:void 0}),t.setCarryInfo({mouse:r.mouse??{x:60,y:60},text:e,sub:`press the key again to switch back`}),window.setTimeout(()=>t.setCarryInfo(null),1600);return}return A.current(o)}e.key.length===1&&/^[\w.,/ ×*"'\-+()=⌀@]$/.test(e.key)&&(e.preventDefault(),N(ce({...r,typing:a+e.key,error:void 0})))},lineHint:F,cancelPress:De,selectDown:de}}var Wh=e=>({x:e.at.x,y:e.at.y,z:e.at.z??0,angle:e.at.angle});function Gh(e,t){return e.sits||!t?e:{...e,sits:Wh(t)}}var Kh=(e,t)=>Jh(e.x,t.x)&&Jh(e.y,t.y)&&Jh(e.z,t.z)&&Jh(e.angle,t.angle);function qh(e,t,n,r,i){return{kind:`box`,designId:e,corner:{x:t.u,y:t.v},toX:n.u<t.u?-1:1,toY:n.v<t.v?-1:1,firstU:r,width:Math.abs(n.u-t.u),depth:Math.abs(n.v-t.v),height:i}}var Jh=(e,t)=>Math.abs(e-t)<.01,Yh=(e,t)=>!!t&&Jh(e.width,t.width)&&Jh(e.depth,t.depth)&&Jh(e.height,t.height);function Xh(e,t){return Yh(e,t)}function Zh(e,t){for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.kind===`push`&&!r.joint&&r.axis===e.axis&&r.side===e.side&&Jh(r.at,e.at)&&(e.outline?r.poly:!r.poly&&Jh(r.rect.u0,e.rect.u0)&&Jh(r.rect.v0,e.rect.v0)&&Jh(r.rect.u1,e.rect.u1)&&Jh(r.rect.v1,e.rect.v1)))return n}return-1}function Qh(e,t){let n=t[Zh(e,t)];return n?.kind===`push`?{...e,by:n.by,rect:n.rect,round:!!n.round,through:!!n.through,placed:e.placed||!!n.place,outline:!!n.poly,whole:e.whole||!!n.holes}:e}function $h(e,t){if(e.sits&&t&&!Kh(e.sits,Wh(t)))return!1;let n=t?.steps[0];return e.kind===`push`?!!t&&Zh(e,t.steps)>=0:n?.kind===`block`?e.kind===`round`?!!n.round&&Jh(n.width,e.diameter)&&Jh(n.height,e.height):e.kind===`piece`?Yh(e.block,n):e.kind===`outline`?Jh(n[e.size],e.value):Xh(e,n):!1}function eg(e,t){if(t.length<1||t.length>3)return`Three sizes: 24,24,30`;if(t.some(e=>!(e>0)))return`A size has to be more than nothing.`;let n=t.length>=2?Am(t[0],t[1],e.firstU):{u:e.width,v:e.depth},r=t.length===3?t[2]:t.length===1?t[0]:e.height;return{width:n.u,depth:n.v,height:r,x:e.toX>0?e.corner.x:e.corner.x-n.u,y:e.toY>0?e.corner.y:e.corner.y-n.v}}function tg(e,t,n,r=[]){let i={};for(let[e,a]of Object.entries(n)){let n=a===void 0?void 0:t.names?.[a];n&&(i[e]=r.includes(e)?`-(${n})`:n)}return Object.keys(i).length?{...e,exprs:{...i,...t.unit?{unit:t.unit}:{}}}:e}var ng=e=>e.every(e=>e>0),rg=`A size has to be more than nothing.`;function ig(e,t,n,r,i){let a=e.u+t*r,o=e.v+n*i;return{u0:Math.min(e.u,a),v0:Math.min(e.v,o),u1:Math.max(e.u,a),v1:Math.max(e.v,o)}}function ag(e,t,n){let r=t.sizes;if(r.length<1)return`That isn't a size: 24,24,24`;if(!ng(r))return rg;switch(e.kind){case`round`:{if(r.length>2||t.across&&r.length>1)return`A cylinder takes ⌀ and height: 3,12`;let n=t.across||r.length===2?r[0]:e.diameter,i=r.length===2?r[1]:t.across?e.height:r[0],a=t.across||r.length===2?0:void 0,o=r.length===2?1:t.across?void 0:0,s=tg({step:0,width:n,depth:n,height:i,x:e.center.x-n/2,y:e.center.y-n/2},t,{width:a,depth:a,height:o});return{designId:e.designId,inputs:s,next:{...e,diameter:n,height:i}}}case`outline`:return r.length!==1||t.across?e.size===`height`?`Only its height: 30 (its outline is as drawn)`:`Only its thickness: 3/4 (its outline is as drawn)`:{designId:e.designId,inputs:tg({step:0,[e.size]:r[0]},t,{[e.size]:0}),next:{...e,value:r[0]}};case`piece`:{if(!n)return`The piece it came out of is gone.`;if(e.round){if(r.length>2||t.across&&r.length>1)return`A round piece takes ⌀ and how far out: 3,12`}else if(r.length>3||t.across)return`Three sizes: 24,24,30`;let i=e.round?t.across||r.length===2?{u:r[0],v:r[0]}:{u:e.u,v:e.v}:r.length>=2?Am(r[0],r[1],e.firstU):{u:e.u,v:e.v},a=e.round?r.length===2?r[1]:t.across?e.out:r[0]:r.length===2?e.out:r[r.length-1],o={u:e.corner.u+e.toU*e.u/2,v:e.corner.v+e.toV*e.v/2},s=e.round?{u0:o.u-i.u/2,v0:o.v-i.v/2,u1:o.u+i.u/2,v1:o.v+i.v/2}:ig(e.corner,e.toU,e.toV,i.u,i.v),c=Hp(n,e.face,s,a);if(typeof c==`string`)return c;let l=e.round?{u:e.toU>0?s.u0:s.u1,v:e.toV>0?s.v0:s.v1}:e.corner,u=Bp(e.face.axis),d=e.round&&(t.across||r.length===2)?0:void 0,f=e.round?{[u.u]:d,[u.v]:d,[u.out]:r.length===2?1:t.across?void 0:0}:{[u.u]:r.length>=2?+!e.firstU:void 0,[u.v]:r.length>=2?+!!e.firstU:void 0,[u.out]:r.length===3?2:r.length===1?0:void 0},p=tg({step:0,width:c.width,depth:c.depth,height:c.height,x:c.x,y:c.y,z:c.z},t,f);return{designId:e.designId,inputs:p,next:{...e,corner:l,u:i.u,v:i.v,out:a,block:{width:c.width,depth:c.depth,height:c.height}}}}case`push`:{let n=e.by<0?-1:1,i=e.outline||e.placed||!!e.whole;if(e.round){if(r.length>2||t.across&&r.length>1)return e.through?`Its size: ⌀1`:`A hole takes ⌀ and how deep: 1,2`}else if(r.length>3||t.across)return`Three sizes: 24,24,2`;let a=e.round?t.across||r.length===2:r.length>=2;if(a&&i)return e.outline?`Only how far: 1 (its outline is as drawn)`:e.whole?`Only how far: 1 (it's the whole face)`:`Only how far: 1 (its place on the face is set by its card)`;let o=e.round?r.length===2?r[1]:t.across?void 0:r[0]:r.length===2?void 0:r[r.length-1];if(o!==void 0&&e.through)return e.round?`It goes right through: type its size, ⌀1`:`It goes right through: type its size, 2,1`;let s={by:o===void 0?e.by:n*o};if(a){if(e.round){let t=r[0],n={u:(e.rect.u0+e.rect.u1)/2,v:(e.rect.v0+e.rect.v1)/2};s.rect={u0:n.u-t/2,v0:n.v-t/2,u1:n.u+t/2,v1:n.v+t/2}}else{let t=Am(r[0],r[1],e.firstU);s.rect=ig(e.corner,e.toU,e.toV,t.u,t.v)}}let c=o===void 0?void 0:e.round?+(r.length===2):r.length-1;return{designId:e.designId,inputs:tg(s,t,{by:c},n<0?[`by`]:[]),next:{...e,by:s.by,rect:s.rect??e.rect}}}default:if(t.across)return`A box takes width, depth and height: 24,24,30`;{let n=eg(e,r);if(typeof n==`string`)return n;let i=r.length>=2,a={width:i?+!e.firstU:void 0,depth:i?+!!e.firstU:void 0,height:r.length===3?2:r.length===1?0:void 0};return{designId:e.designId,inputs:tg({step:0,...n},t,a),next:{...e,width:n.width,depth:n.depth,height:n.height}}}}}function og(e){switch(e.kind){case`round`:return`type 3,12 to set ⌀ and height`;case`outline`:return e.size===`height`?`type 30 to set its height`:`type 3/4 to set its thickness`;case`piece`:return e.round?`type 3,12 to set ⌀ and how far out`:`type 24,24,24 to set it`;case`push`:return e.outline||e.placed||e.whole?`type 1 to set how far`:e.through?e.round?`type ⌀1 to set its size`:`type 2,1 to set its size`:e.round?`type 1,2 to set ⌀ and depth`:`type 2,1,1 to set it`;default:return`type 24,24,24 to set it`}}var sg=(e,t,n=[],r=!1)=>e.length===1?!t&&r&&(e===`d`||e===`D`)?!0:t?/^[\w.,/ "'\-+*()x×⌀]$/i.test(e):/^[\d.⌀-]$/.test(e)?!0:/^[a-z_]$/i.test(e)&&n.some(t=>t.toLowerCase().startsWith(e.toLowerCase())):!1;function cg(e,t){switch(e.kind){case`round`:return`⌀ ${t(e.diameter)} × ${t(e.height)} tall`;case`outline`:return e.size===`height`?`${t(e.value)} tall`:`${t(e.value)} thick`;case`piece`:{let[n,r]=e.firstU?[e.u,e.v]:[e.v,e.u];return e.round?`⌀ ${t(e.u)} × ${t(e.out)} out`:`${t(n)} × ${t(r)} × ${t(e.out)} out`}case`push`:{let n=e.rect.u1-e.rect.u0,r=e.rect.v1-e.rect.v0,[i,a]=e.firstU?[n,r]:[r,n],o=e.through?`through`:`${t(Math.abs(e.by))} ${e.by<0?`deep`:`out`}`;return e.outline||e.whole?o:e.round?`⌀ ${t(n)} × ${o}`:`${t(i)} × ${t(a)} × ${o}`}default:{let[n,r]=e.firstU?[e.width,e.depth]:[e.depth,e.width];return`${t(n)} × ${t(r)} × ${t(e.height)}`}}}function lg(e,t,n,r=15){let i=0,a=0,o=!1,s=()=>{i=0,o||(a=e()?r:a-1,a>0&&(i=t(s)))};return{invalidate:()=>{o&&=!1,a=r,i||=t(s)},stop:()=>{o=!0,i&&n(i),i=0},running:()=>i!==0}}function ug(e,t,n){let r=null,i=0,a=()=>{i=0;let t=r;r=null,t!==null&&e(t)};return{push:e=>{r=e,i||=t(a)},flush:()=>{i&&n(i),a()},cancel:()=>{i&&n(i),i=0,r=null}}}function dg(e,t=120){let n=!0,r=-1/0;return{changed:()=>void(n=!0),dragged:()=>{e()-r>=t&&(n=!0)},take:()=>n?(n=!1,r=e(),!0):!1}}function fg(){let e=new Map,t=new Map,n=(e,t)=>e.length===t.length&&e.every((e,n)=>Object.is(e,t[n]));return{take(t,r){let i=e.get(t);if(i&&n(i.from,r))return e.delete(t),i.obj},keep(e,n,r){t.set(e,{from:n,obj:r})},sweep(n){for(let t of e.values())n(t.obj);e=t,t=new Map},clear(n){for(let t of e.values())n(t.obj);for(let e of t.values())n(e.obj);e=new Map,t=new Map}}}function pg(){let e=new Set,t=0;return{get geometries(){return t},drop(n){n.traverse(n=>{if(n instanceof W||n instanceof ht||n instanceof gn){n.geometry.dispose(),t++;for(let t of[n.material].flat())e.add(t)}})},note(t){e.add(t)},sweep(t,n){let r=new Set(n);t.traverse(e=>{let t=e.material;if(t)for(let e of[t].flat())r.add(e)});let i=0;for(let t of e)r.has(t)||(t.dispose(),i++);return e.clear(),i}}}var mg={hover:0,snap:0,rebuild:0,draw:0},hg=e=>(Math.round(e*10)/10).toFixed(1),gg=e=>[...e].sort((e,t)=>e-t)[Math.floor(e.length/2)];function _g(e){let t=[e.built?`built ${e.built} shader${e.built===1?``:`s`}`:``,e.resized?`new size`:``].filter(Boolean);return t.length?` (${t.join(`, `)}: a one-off)`:``}function vg(e,t=mg,n=null){let r=e.frameMs,i=r.length?r[r.length-1]:0,a=r.length?Math.max(...r):0,o=[`frame ${hg(i)} ms · worst ${hg(a)} ms of the last ${r.length} · ${e.pieces} pieces · ${e.pixelRatio}× ${e.quality}`,`spent: hover ${hg(t.hover)} · snap ${hg(t.snap)} · rebuild ${hg(t.rebuild)} · draw ${hg(t.draw)} ms${n?_g(n):``}`];if(!n)return o;let s=n.moving.length?` · moving: draw ${hg(gg(n.moving))} typical, ${hg(Math.max(...n.moving))} worst`:``;return o.push(`${n.calls} draw calls · ${n.triangles} triangles · ${n.lines} lines · ${n.width} × ${n.height} px · ${n.shaders} shaders${s}`),o}function yg(e,t,n,r=fe){let i=null,a=!1;return{soon(){i||a||(i=r(()=>{i=null,a||e.compileAsync(t,n).catch(()=>void 0)}))},stop(){a=!0,i?.(),i=null}}}function bg(e){let t=null,n=n=>{if(!t?.obj||!t.rest)return;let r=t.obj.userData.U?t.obj:t.obj.children.find(e=>e.userData.U)??null,i=r?.userData.U,a=r?.userData.V;r&&i&&a&&(r.position.copy(t.rest).add(i.clone().multiplyScalar(n.u)).add(a.clone().multiplyScalar(n.v)),e.redraw())},r=()=>n({u:0,v:0});return{holding:()=>!!t,down(n){if(t)return!0;let r=e.under(n),i=r&&e.flatAt(r.target,r.q);if(!r||!i)return!1;let a=e.objectOf(i.id),o=a&&(a.userData.U?a:a.children.find(e=>e.userData.U)??null);return t={flat:i,target:r.target,from:r.q,at:{x:n.clientX,y:n.clientY},by:{u:0,v:0},obj:a,rest:o?o.position.clone():null,pressed:!0},!0},move(r){if(!t)return;let i=e.pointOn(r,t.target);if(!i)return;let a=e=>Math.round(e/Td)*Td;t.by={u:a(i.u-t.from.u),v:a(i.v-t.from.v)},n(t.by)},up(n,i){if(!t)return;if(t.pressed&&!Sf(n,i)){t.pressed=!1;return}let{flat:a,by:o}=t;r(),t=null,(Math.abs(o.u)>=.01||Math.abs(o.v)>=.01)&&e.run({name:`flat.move`,inputs:{roomId:e.roomId(),flatId:a.id,du:o.u,dv:o.v}})},cancel(){r(),t=null}}}function xg(e){let t=cf(e.store);return(0,Z.jsxs)(Z.Fragment,{children:[t&&(t.marker||t.guides.length>0||t.path||t.lit||t.carry||t.protractor||t.grips||t.square)&&(0,Z.jsxs)(`svg`,{className:`draw-hints`,"aria-hidden":`true`,children:[t.guides.map((e,t)=>(0,Z.jsx)(`line`,{x1:e.x1,y1:e.y1,x2:e.x2,y2:e.y2,className:`draw-guide`},t)),t.path&&t.path.pts.length>0&&(0,Z.jsxs)(Z.Fragment,{children:[t.path.closed?(0,Z.jsx)(`polygon`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape closed`}):(0,Z.jsx)(`polyline`,{points:t.path.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-shape`}),t.path.rubber&&(0,Z.jsx)(`line`,{x1:t.path.rubber.x1,y1:t.path.rubber.y1,x2:t.path.rubber.x2,y2:t.path.rubber.y2,stroke:t.path.rubber.color,className:`draw-rubber`}),t.path.pts.map((e,t)=>(0,Z.jsx)(`circle`,{cx:e.x,cy:e.y,r:t===0?4.5:3,className:t===0?`draw-start`:`draw-point`},t))]}),t.lit&&t.lit.pts.length>1&&(t.lit.closed?(0,Z.jsx)(`polygon`,{points:t.lit.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-lit closed`}):(0,Z.jsx)(`polyline`,{points:t.lit.pts.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-lit`})),t.square&&(0,Z.jsx)(`polyline`,{points:t.square.map(e=>`${e.x},${e.y}`).join(` `),className:`draw-square`}),t.carry&&(0,Z.jsx)(`line`,{x1:t.carry.x1,y1:t.carry.y1,x2:t.carry.x2,y2:t.carry.y2,stroke:t.carry.color,className:`draw-rubber`}),t.grips?.map((e,t)=>(0,Z.jsx)(`rect`,{x:e.x-5,y:e.y-5,width:10,height:10,className:e.on?`scale-grip on`:`scale-grip`},t)),t.protractor&&(0,Z.jsxs)(`g`,{className:`protractor`,children:[(0,Z.jsx)(`circle`,{cx:t.protractor.cx,cy:t.protractor.cy,r:46}),(0,Z.jsx)(`line`,{x1:t.protractor.cx-52,y1:t.protractor.cy,x2:t.protractor.cx+52,y2:t.protractor.cy}),(0,Z.jsx)(`line`,{x1:t.protractor.cx,y1:t.protractor.cy,x2:t.protractor.x2,y2:t.protractor.y2,className:`arm`})]}),t.marker&&(0,Z.jsx)(Sg,{...t.marker})]}),t?.words&&!e.drafting&&t.mouse&&(0,Z.jsx)(`div`,{className:`draw-readout aim${e.docked?` docked`:``}`,style:e.docked?void 0:{left:t.mouse.x+16,top:t.mouse.y+16},children:t.words})]})}function Sg(e){let{x:t,y:n,kind:r}=e;switch(r){case`corner`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-end`});case`origin`:return(0,Z.jsxs)(`g`,{className:`snap-origin`,children:[(0,Z.jsx)(`circle`,{cx:t,cy:n,r:7}),(0,Z.jsx)(`line`,{x1:t-11,y1:n,x2:t+11,y2:n}),(0,Z.jsx)(`line`,{x1:t,y1:n-11,x2:t,y2:n+11})]});case`midpoint`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:5.5,className:`snap-mid`});case`center`:return(0,Z.jsxs)(`g`,{className:`snap-center`,children:[(0,Z.jsx)(`circle`,{cx:t,cy:n,r:7}),(0,Z.jsx)(`line`,{x1:t-10,y1:n,x2:t+10,y2:n}),(0,Z.jsx)(`line`,{x1:t,y1:n-10,x2:t,y2:n+10})]});case`edge`:return(0,Z.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,className:`snap-edge`});case`middle`:return(0,Z.jsx)(`rect`,{x:t-5,y:n-5,width:10,height:10,transform:`rotate(45 ${t} ${n})`,className:`snap-middle`});case`lined-up`:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:4,className:`snap-lined`});default:return(0,Z.jsx)(`circle`,{cx:t,cy:n,r:3,className:`snap-step`})}}function Cg(e){let t=cf(e.store);return t?(0,Z.jsxs)(`div`,{className:`draw-readout${e.docked?` docked`:``}`,style:e.docked?void 0:{left:t.mouse.x+16,top:t.mouse.y+16},children:[(0,Z.jsx)(`div`,{children:t.text}),t.sub&&(0,Z.jsx)(`div`,{className:`muted`,children:t.sub})]}):null}function wg(e){let t=null,n=null,r=null,i=``,a={x:60,y:60},s,c=!1,l,d=null,f=null,p=null,m=n=>{if(!t)return e.show(null,null);let o=r?vi(t.at,r,e.format):null,c=s??l,p=r?{a:t.at,b:r,...c?{color:I[c].color}:{},...d?{square:{ref:d.ref,foot:d.foot}}:{}}:null,m=[s?u(s):l?`along ${I[l].name}`:``,d?.words??``,f===null?``:E(f)].filter(Boolean).join(`, `);if(i)return e.show(p,{mouse:a,text:`${i}▏ Enter`,sub:n??[`a guide line that far`,s?u(s):``].filter(Boolean).join(`, `)});let h=o?.sub||(t.plane?`click the other point, or type a distance for a guide line`:`click the other point`);e.show(p,{mouse:a,text:o?.text??`from here`,sub:n??(m||h)})},g=()=>{t=n=r=null,i=``,s=l=void 0,d=null,f=null,e.show(null,null)},_=(i,a)=>{if(!t)return;d=null,f=null;let o=s??(c?l:void 0);if(o)c&&a?(r=A(t.at,o,a.at),d={ref:a.at,foot:r,words:qe(a.snap)}):r=(e.sight?x(t.at,o,e.sight(i)):null)??(a?A(t.at,o,a.at):r);else{if(c&&t.plane&&t.on){let a=t.plane.under(i),o=e.steps?.()??[];if(a&&o.length){let e=C(t.on,a,o);r=t.plane.toRoom(e.p),f=e.deg,n=e.p;return}}r=a?.at??r}},v=n=>{n!==c&&(c=n,l=n&&!s&&t&&r?b(t.at,r)??void 0:void 0,t&&!y&&p&&(_(p,e.spot(p)),m()))},y=!1;return{reset:g,move(r){if(a=e.mouse(r),y)return;p=r,r.shiftKey!==void 0&&!!r.shiftKey!==c&&v(!!r.shiftKey);let i=e.spot(r);if(!t)return e.show(null,i?{mouse:a,text:`Click to measure from here`}:null);n=t.plane?.under(r)??n,_(r,i),m()},keyUp(e){e.key===`Shift`&&v(!1)},click(o){a=e.mouse(o);let c=e.spot(o);if(c){if(!t||y)return y=!1,t=c,n=r=null,i=``,s=l=void 0,d=null,f=null,m();p=o,_(o,c),r??=c.at,y=!0,i=``,m()}},key(a){if(!t||a.ctrlKey||a.metaKey||a.altKey)return!1;let c=a.target;if(c&&(c.tagName===`INPUT`||c.tagName===`TEXTAREA`||c.isContentEditable))return!1;let u=()=>(a.preventDefault(),a.stopPropagation(),!0);if(a.key===`Escape`)return y=!1,g(),u();if(a.key===`Shift`)return v(!0),!1;if(y)return!1;let b=h(a.key,s);if(b)return s=b.lock,l=void 0,p&&_(p,e.spot(p)),m(),u();if(a.key===`Enter`&&!i.trim()&&r&&(s||d||f!==null))return y=!0,m(),u();if(!t.plane||!t.on)return!1;if(a.key===`Backspace`)return i=i.slice(0,-1),m(),u();if(a.key===`Enter`){if(!i.trim())return!1;let a=/^\s*-/.test(i),c=e.read(i.replace(/^\s*-/,``));if(!c.ok||!(c.mm>0))return m(c.ok?`How far?`:c.error),u();if(s){let e=t.on,i=t.plane.toRoom,a=i(e),c=o(s),l=e=>(e.x-a.x)*c.x+(e.y-a.y)*c.y+(e.z-a.z)*c.z,d=l(i({u:e.u+1,v:e.v})),f=l(i({u:e.u,v:e.v+1}));if(Math.abs(d)<1e-6&&Math.abs(f)<1e-6)return m(`${I[s].name} comes straight out of this face: let go of it (↓) for a guide line here`),u();let p=r&&Math.sign(l(r))||1;n={u:e.u+d*p,v:e.v+f*p}}let{line:l}=wi(t.on,n,a?-c.mm:c.mm,t.plane.face);return e.run({name:`guide.add`,inputs:{roomId:e.roomId(),a:t.plane.toRoom(l.a),b:t.plane.toRoom(l.b)}}),g(),u()}return a.key.length===1&&(Mf(a)||(i?/^[\d.,/ "'\-+()*mcin]$/.test(a.key):/^[\d.\-]$/.test(a.key)))?(i+=a.key,m(),u()):!1}}}var Tg=.05;function Eg(e,t){let n=t.flatMap(e=>e.kind===`push`&&e.by<0?[{axis:e.axis,block:Dr(e)}]:e.kind===`solid`&&e.op===`subtract`?e.pieces.flatMap(Qr).map(e=>({axis:`z`,block:e})):[]);if(n.length===0)return e.faces.map(()=>null);let r=e.box;return e.faces.map(e=>{let t=e.normal,i=e.box;if(t.x>.999&&i.x1>r.x1-Tg||t.x<-.999&&i.x0<r.x0+Tg||t.y>.999&&i.y1>r.y1-Tg||t.y<-.999&&i.y0<r.y0+Tg||t.z>.999&&i.z1>r.z1-Tg||t.z<-.999&&i.z0<r.z0+Tg)return null;let a=n.find(e=>i.x0>=e.block.x0-Tg&&i.x1<=e.block.x1+Tg&&i.y0>=e.block.y0-Tg&&i.y1<=e.block.y1+Tg&&i.z0>=e.block.z0-Tg&&i.z1<=e.block.z1+Tg);return a?Math.abs(t[a.axis])>.5?`floor`:`wall`:null})}var Dg={floor:.7,wall:.52},Og=new WeakMap,kg=new WeakMap;function Ag(e,t,n){let r=Eg(e,t);if(!r.some(Boolean))return null;let i=n.getAttribute(`position`),a=new Float32Array(i.count*3).fill(1),o=[];for(let t=0;t<e.faceOf.length;t++){let n=r[e.faceOf[t]];n&&(a.fill(Dg[n],t*9,t*9+9),o.push(t))}let s=new _n(rd(e,i.array,o,20),3);return{color:new _n(a,3),edges:s}}function jg(e,t,n,r){if(r===`Wire`)return;let i=e.children.find(e=>e instanceof W);if(!i)return;let a=i.geometry,o=kg.get(t);if(o===void 0&&kg.set(t,o=Ag(t,n,a)),!o)return;a.setAttribute(`color`,o.color);let s=i.material,c=Og.get(s);c||(c=s.clone(),c.vertexColors=!0,Og.set(s,c)),i.material=c;let l=new zt;l.setAttribute(`position`,o.edges);let u=new mt(l,new bt({color:2760984}));u.position.copy(i.position),u.userData.pocketEdges=!0,u.raycast=()=>{},e.add(u)}function Mg(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function Ng(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Q(e,t,n){t=Math.max(1,Math.round(t)),n=Math.max(1,Math.round(n));let r=Ng(e),i=new Float32Array(t*n);for(let e=0;e<i.length;e++)i[e]=r();return(e,r)=>{let a=(e-Math.floor(e))*t,o=(r-Math.floor(r))*n,s=Math.floor(a)%t,c=Math.floor(o)%n,l=(s+1)%t,u=(c+1)%n,d=a-Math.floor(a),f=o-Math.floor(o);d=d*d*(3-2*d),f=f*f*(3-2*f);let p=i[c*t+s]+(i[c*t+l]-i[c*t+s])*d;return p+(i[u*t+s]+(i[u*t+l]-i[u*t+s])*d-p)*f}}var Pg=304.8,Fg=609.6,Ig=152.4,Lg=.86,Rg=[0,0,1,1,2,2],zg=[[/front/,4],[/back/,5],[/top/,2],[/bottom/,3],[/left(?!.*front)/,1],[/right(?!.*front)/,0]];function Bg(e){let t=new Set;for(let n of e){if(/all/.test(n))return[0,1,2,3,4,5];for(let[e,r]of zg)e.test(n.toLowerCase())&&t.add(r)}return[...t]}function Vg(e,t){if(!t)return null;let n=null;for(let r=0;r<3;r++)Math.abs(e[r]-t)<1.5&&(n===null||e[r]<e[n])&&(n=r);return n}var Hg={u:0,v:0,tone:1};function Ug(e){let t=Ng(Mg(e));return{u:t(),v:t(),tone:.95+.09*t()}}function Wg(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`uv`),a=n.own??Hg,o=t[0]>=t[1]&&t[0]>=t[2]?0:t[1]>=t[2]?1:2,s=new Float32Array(r.count*3),c=[];for(let e=0;e<6;e++){let l=Rg[e],u=n.thin!==null&&l!==n.thin&&!!n.banded?.includes(e),d=n.solid&&l===o?`end`:!n.solid&&n.edges&&n.thin!==null&&l!==n.thin&&!u?`edge`:`face`;c.push(d);for(let o=0;o<4;o++){let c=e*4+o,f=e=>(e===0?r.getX(c):e===1?r.getY(c):r.getZ(c))+t[e]/2;if(d===`edge`){let e=[0,1,2].find(e=>e!==l&&e!==n.thin);i.setXY(c,f(e)/Pg+a.u,Math.min(1,Math.max(0,f(n.thin)/t[n.thin])))}else if(d===`end`){let[e,t]=[0,1,2].filter(e=>e!==l);i.setXY(c,f(e)/Ig,f(t)/Ig)}else i.setXY(c,i.getX(c)+a.u,i.getY(c)+a.v);let p=a.tone*(u?Lg:1);s.set([p,p,p],c*3)}}return i.needsUpdate=!0,e.setAttribute(`color`,new _n(s,3)),Gg(e,c)}function Gg(e,t){let n=[`face`,`edge`,`end`].filter(e=>t.includes(e)),r=e.getIndex(),i=Array.from(r.array),a=[];return e.clearGroups(),n.forEach((r,o)=>{let s=a.length;for(let e=0;e<6;e++)t[e]===r&&a.push(...i.slice(e*6,e*6+6));n.length>1&&e.addGroup(s,a.length-s,o)}),r.set(a),r.needsUpdate=!0,n}function Kg(e){let t=[],[n,r,i]=[new U,new U,new U];for(let a=0;a+2<e.count;a+=3){n.fromBufferAttribute(e,a),r.fromBufferAttribute(e,a+1).sub(n),i.fromBufferAttribute(e,a+2).sub(n);let o=r.cross(i),s=o.length();if(!s)continue;o.divideScalar(s);let c=t.find(e=>Math.abs(e.n.dot(o))>.98);c?c.area+=s:t.push({n:o.clone(),area:s})}return t.reduce((e,t)=>t.area>e.area?t:e,{n:new U(0,0,1),area:0}).n}function qg(e,t,n,r=Hg){let i=e.getAttribute(`position`),a=new Float32Array(i.count*2),o=new Float32Array(i.count*3).fill(r.tone),s=[],c=Kg(i),l=t??0,u=e=>Math.abs(e.length()-l)<l*.2;for(let e=0;e+5<i.count;e+=6){let[o,d,f]=[0,1,2].map(t=>new U().fromBufferAttribute(i,e+t)),p=d.clone().sub(o),m=f.clone().sub(d),h=n&&l>0&&Math.abs(p.clone().cross(m).normalize().dot(c))<.9&&(u(p)||u(m)),[g,_]=(h?!u(p)||u(m)&&p.length()>=m.length():p.length()>=m.length())?[p,m]:[m,p],v=g.clone().normalize(),y=_.clone().addScaledVector(v,-_.dot(v)).normalize();s.push(h?`edge`:`face`);let b=Array.from({length:6},(t,n)=>new U().fromBufferAttribute(i,e+n)),x=Math.min(...b.map(e=>e.dot(y)));b.forEach((n,i)=>{h?a.set([n.dot(v)/Pg+r.u,(n.dot(y)-x)/(t||1)],(e+i)*2):a.set([n.dot(y)/Pg+r.u,n.dot(v)/Fg+r.v],(e+i)*2)})}e.setAttribute(`uv`,new _n(a,2)),e.setAttribute(`color`,new _n(o,3));let d=[`face`,`edge`].filter(e=>s.includes(e));if(d.length>1){let t=e.getAttribute(`normal`),n=d.flatMap(e=>s.flatMap((t,n)=>t===e?[n]:[]));for(let r of[i,t,e.getAttribute(`uv`)]){let e=Float32Array.from(r.array),t=r.itemSize*6;n.forEach((n,i)=>r.array.set(e.subarray(n*t,n*t+t),i*t)),r.needsUpdate=!0}e.clearGroups();let r=0;d.forEach((t,n)=>{let i=s.filter(e=>e===t).length*6;e.addGroup(r,i,n),r+=i})}return d.length?d:[`face`]}function Jg(e,t,n){let r={w:e,h:t,color:new Uint8Array(e*t*4),height:new Float32Array(e*t),rough:new Float32Array(e*t)};for(let i=0;i<t;i++)for(let a=0;a<e;a++){let o=i*e+a,s=n((a+.5)/e,(i+.5)/t);r.color[o*4]=Yg(s.color[0]),r.color[o*4+1]=Yg(s.color[1]),r.color[o*4+2]=Yg(s.color[2]),r.color[o*4+3]=255,r.height[o]=s.height??.5,r.rough[o]=s.rough}return r}var Yg=e=>e<0?0:e>255?255:Math.round(e),Xg=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Zg=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function Qg(e,t,n){let r=new Float32Array(t/2*(n/2));for(let i=0;i<n/2;i++)for(let n=0;n<t/2;n++)r[t/2*i+n]=(e[2*i*t+2*n]+e[2*i*t+2*n+1]+e[(2*i+1)*t+2*n]+e[(2*i+1)*t+2*n+1])/4;return r}function $g(e,t,n,r){let i=new Uint8Array(t*n*4),a=(r,i)=>e[(i+n)%n*t+(r+t)%t];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let o=-(a(n+1,e)-a(n-1,e))*r,s=-(a(n,e+1)-a(n,e-1))*r,c=Math.hypot(o,s,1),l=(e*t+n)*4;i[l]=Yg((o/c*.5+.5)*255),i[l+1]=Yg((s/c*.5+.5)*255),i[l+2]=Yg((1/c*.5+.5)*255),i[l+3]=255}return i}function e_(e,t,n){let r=new Uint8Array(t*n*4);for(let i=0;i<t*n;i++){let t=Yg(e[i]*255);r.set([t,t,t,255],i*4)}return r}var t_={birch:{light:[226,200,158],dark:[194,158,112],rings:6,figure:5,pores:.18,fleck:0},maple:{light:[228,202,162],dark:[199,164,118],rings:13,figure:1.6,pores:.08,fleck:.5},oak:{light:[196,160,116],dark:[145,108,70],rings:16,figure:2.5,pores:.9,fleck:.6},"white oak":{light:[190,164,126],dark:[140,114,82],rings:18,figure:2,pores:.75,fleck:.8},walnut:{light:[122,88,62],dark:[70,48,34],rings:11,figure:4,pores:.35,fleck:0},cherry:{light:[184,120,82],dark:[142,84,54],rings:12,figure:2.2,pores:.12,fleck:.15},mahogany:{light:[146,78,52],dark:[102,50,34],rings:14,figure:1.2,pores:.55,fleck:.2},ash:{light:[208,186,152],dark:[156,128,94],rings:12,figure:3,pores:.8,fleck:0},teak:{light:[172,122,72],dark:[108,74,42],rings:14,figure:2.4,pores:.45,fleck:0},pine:{light:[228,196,144],dark:[178,122,72],rings:9,figure:3,pores:0,fleck:0}},n_=e=>{let t=e-Math.floor(e);return t<.72?(t/.72)**3*.75:Math.max(0,1-(t-.72)/.1)*.75};function r_(e,t,n,r,i={}){let a=Q(e^1,3,2),o=Q(e^2,9,5),s=Q(e^3,7,3),c=Q(e^4,4,3),l=Q(e^5,96,24),u=Q(e^6,180,70),d=Q(e^7,60,260),f=i.rough??.6,p=Q(e^8,3,1);return Jg(n,r,(e,n)=>{let r=i.rotary?.25+1.5*p(e,n):1,m=e*t.rings+t.figure*r*a(e,n)+.45*o(e,n),h=n_(m)*(.45+1.1*s(e,n)),g=Xg(t.light,t.dark,Math.min(1,h*.85));g=Zg(g,.94+.12*c(e,n)+.06*(l(e,n)-.5));let _=u(e,n),v=m-Math.floor(m)<.3?.06:0,y=.84-.08*t.pores-v*t.pores,b=t.pores>0&&_>y?t.pores*Math.min(1,(_-y)*7):0;b&&(g=Zg(g,1-.24*b));let x=d(e,n),S=t.fleck>0&&x>.83?t.fleck*Math.min(1,(x-.83)*9):0;return S&&(g=Xg(g,[255,238,206],.28*S)),{color:g,height:.6-.22*h-.45*b,rough:f+.25*b+.05*h-.08*S}})}function i_(e,t,n,r){let i=Q(e^11,6,6),a=Q(e^12,110,110),o=Q(e^13,60,60),s=Ng(e^14),c=-.25-.3*s(),l=-.2-.3*s(),u=t.rings*2.6;return Jg(n,r,(e,n)=>{let r=n_((Math.hypot(e-c,n-l)+.035*i(e,n))*u),s=Zg(Xg(t.light,t.dark,Math.min(1,r)),.82+.1*o(e,n)),d=a(e,n),f=d>.78?(.3+.7*t.pores)*Math.min(1,(d-.78)*7):0;return s=Zg(s,1-.4*f),{color:s,height:.55-.2*r-.35*f,rough:.82}})}function a_(e){return Math.max(3,Math.round(e/25.4*8)*2+1)}function o_(e,t,n,r,i){let a=Q(e^21,8,3),o=Q(e^22,128,i),s=Q(e^23,12,t*4),c=Ng(e^24),l=Array.from({length:2},()=>({u:c(),ply:1+Math.floor(c()*Math.max(1,t-2)),len:.005+.012*c()}));return Jg(r,i,(e,r)=>{let i=Math.min(.9999,Math.max(0,r+(a(e,r)-.5)*.25*Math.sin(Math.PI*r)/t)),c=Math.floor(i*t),u=i*t-c,d=c%2==1,f=d?Zg(Xg(n.dark,[128,92,60],.45),.86+.28*o(e,r)):Zg(n.light,.95+.14*(s(e,r)-.5)),p=u<.1&&c>0||u>.9&&c<t-1;p&&(f=[104,76,52]);let m=l.some(t=>t.ply===c&&Math.abs(e-t.u)<t.len&&u>.18&&u<.82);return m&&(f=[58,40,28]),{color:f,height:m?.1:p?.35:d?.45:.6,rough:d?.85:.72}})}function s_(e,t,n){return r_(e,{light:[202,154,114],dark:[170,120,86],rings:26,figure:.5,pores:.7,fleck:0},t,n,{rough:.72})}function c_(e,t=e){let n=`${e} ${t}`.toLowerCase();return!e&&!t?null:/bending/.test(n)?`bending`:/kerf/.test(n)?`mdf`:/melamine/.test(n)?`melamine`:/hardboard|masonite/.test(n)?`hardboard`:/mdf/.test(n)?`mdf`:/ply/.test(n)?/prefinished|\buv\b/.test(n)?`ply-uv`:`ply`:/crown|moulding|molding/.test(n)?null:/hardwood|solid|lumber|pine|poplar|maple|oak|walnut|cherry|mahogany|ash|teak|wood|\d×\d/.test(n)?`solid`:null}function l_(e){let t=e.toLowerCase();return/pine|2×4|2x4|lumber/.test(t)?`pine`:/white oak/.test(t)?`white oak`:Object.keys(t_).find(e=>e!==`birch`&&RegExp(`\\b${e}\\b`).test(t))??`maple`}function u_(e,t,n){let r=t||e,i=(e,t={})=>({family:e,seed:r,...t});switch(e){case`ply`:return{face:i(`ply`),edge:i(`ply-edge`,{plies:a_(n)})};case`ply-uv`:return{face:i(`ply-uv`),edge:i(`ply-uv-edge`,{plies:a_(n)})};case`bending`:return{face:i(`bending`),edge:i(`ply-edge`,{plies:3,species:`cherry`})};case`mdf`:return{face:i(`mdf`),edge:i(`mdf-edge`)};case`melamine`:return{face:i(`melamine`),edge:i(`mdf-edge`)};case`hardboard`:return{face:i(`hardboard`),edge:i(`mdf-edge`)};case`solid`:{let e=l_(t);return{face:i(`solid`,{species:e}),end:i(`end`,{species:e})}}}}var d_=e=>/^(rib|ring|liner|chimney|back-solid|nailer|cleat)/.test(e),f_=[184,158,119];function p_(e,t,n){return __(e,f_,t,n,{dust:.13,fibre:.2,rough:.8})}function m_(e,t,n){return __(e,[154,128,94],t,n,{dust:.22,fibre:.14,rough:.92})}function h_(e,t,n){let r=Q(e^33,t/4,n/4);return Jg(t,n,(e,t)=>({color:Zg([238,237,233],.99+.02*r(e,t)),height:.5+.1*(r(e,t)-.5),rough:.35}))}function g_(e,t,n){return __(e,[128,96,66],t,n,{dust:.16,fibre:.12,rough:.55})}function __(e,t,n,r,i){let a=Q(e^31,Math.round(n/2),Math.round(r/2)),o=Q(e^32,Math.round(n/3),Math.round(r/10)),s=Q(e^34,5,8);return Jg(n,r,(e,n)=>{let r=a(e,n)-.5,c=o(e,n),l=c>.76?(c-.76)*2.4:0;return{color:Zg(t,1+i.dust*r-i.fibre*l+.05*(s(e,n)-.5)),height:.5+.35*r-.2*l,rough:i.rough}})}function v_(e,t){let n=Q(e^41,t/8,t/8),r=Q(e^42,t/3,t/3);return Jg(t,t,(e,t)=>({color:[255,255,255],height:.5+.35*(n(e,t)-.5)+.08*(r(e,t)-.5),rough:.46}))}function y_(e,t){let n=Q(e^51,3,t/2),r=Q(e^52,2,t/9);return Jg(t,t,(e,t)=>{let i=n(e,t)-.5,a=r(e,t)-.5;return{color:Zg([196,200,204],1+.07*i+.05*a),height:.5+.12*i,rough:.34+.22*i+.1*a}})}function b_(e,t){let n=Q(e^61,6,6),r=Q(e^62,t/3,t/3),i=Q(e^63,t/6,t/6);return Jg(t,t,(e,t)=>{let a=Zg([140,144,148],.92+.16*n(e,t)),o=r(e,t);return o>.72&&(a=Xg(a,[226,228,230],(o-.72)*1.8)),o<.24&&(a=Xg(a,[58,62,68],(.24-o)*1.8)),i(e,t)>.82&&(a=Xg(a,[236,234,228],.25)),{color:a,height:.5,rough:.28+.1*o}})}var x_=1422.4;function S_(e,t){let n=Ng(e^71),r=Array.from({length:8},()=>({start:n(),split:.35+.3*n(),tone:[.93+.12*n(),.93+.12*n()]})),i=Q(e^72,96,6),a=Q(e^73,8,4);return Jg(t,t,(e,t)=>{let n=Math.min(7,Math.floor(e*8)),o=r[n],s=t+o.start-Math.floor(t+o.start),c=s<o.split?0:1,l=e*8-n<.025||Math.abs(s-o.split)<.003||s<.003,u=i(e+.02*a(e,t),t+c*.37),d=Zg([202,188,164],o.tone[c]*(.96+.1*(u-.5)));return l&&(d=Zg(d,.72)),{color:d,height:l?.2:.5+.08*(u-.5),rough:l?.85:.62}})}function C_(e,t){let n=Q(e^81,t/5,t/5),r=Q(e^82,4,4);return Jg(t,t,(e,t)=>({color:Zg([244,241,236],.985+.025*r(e,t)+.012*(n(e,t)-.5)),height:.5+.4*(n(e,t)-.5),rough:.92}))}var w_={ply:{roughness:.62,metalness:0,bump:1.4},"ply-uv":{roughness:.38,metalness:0,bump:.8},"ply-edge":{roughness:.76,metalness:0,bump:1.6},"ply-uv-edge":{roughness:.72,metalness:0,bump:1.6},mdf:{roughness:.8,metalness:0,bump:.8},"mdf-edge":{roughness:.92,metalness:0,bump:1},solid:{roughness:.5,metalness:0,bump:1.4},end:{roughness:.82,metalness:0,bump:1.4},bending:{roughness:.72,metalness:0,bump:1.4},melamine:{roughness:.35,metalness:0,bump:.5},hardboard:{roughness:.55,metalness:0,bump:.6},paint:{roughness:.46,metalness:0,bump:1.1},stainless:{roughness:.34,metalness:.82,bump:.4},counter:{roughness:.3,metalness:0,bump:0},floor:{roughness:.62,metalness:0,bump:1.2},wall:{roughness:.92,metalness:0,bump:.9}},T_=e=>w_[e];function E_(e,t){let n=t?1:2;return e===`ply`||e===`ply-uv`||e===`solid`||e===`bending`||e===`mdf`||e===`hardboard`?[512/n,1024/n]:e===`ply-edge`||e===`ply-uv-edge`?[256/n,128/n]:e===`mdf-edge`?[256/n,64/n]:e===`melamine`?[128/n,256/n]:e===`end`||e===`wall`||e===`paint`?[256/n,256/n]:[512/n,512/n]}var D_=e=>{for(let t=0;t<e.color.length;t+=4)e.color[t+1]=Math.round(e.color[t+1]*.965),e.color[t+2]=Math.round(e.color[t+2]*.9);return e};function O_(e,t){let[n,r]=E_(e.family,t),i=Mg(`${e.family}|${e.seed}`),a=t_[e.species??(e.family===`solid`||e.family===`end`?`maple`:`birch`)];switch(e.family){case`ply`:return r_(i,a,n,r,{rotary:!0});case`ply-uv`:return D_(r_(i,a,n,r,{rotary:!0,rough:.36}));case`ply-edge`:return o_(i,e.plies??13,a,n,r);case`ply-uv-edge`:return D_(o_(i,e.plies??13,a,n,r));case`solid`:return r_(i,a,n,r,{rough:.48});case`end`:return i_(i,a,n,r);case`bending`:return s_(i,n,r);case`mdf`:return p_(i,n,r);case`mdf-edge`:return m_(i,n,r);case`melamine`:return h_(i,n,r);case`hardboard`:return g_(i,n,r);case`paint`:return v_(i,n);case`stainless`:return y_(i,n);case`counter`:return b_(i,n);case`floor`:return S_(i,n);case`wall`:return C_(i,n)}}var k_=new Map,A_=(e,t)=>`${e.family}|${e.seed}|${e.species??``}|${e.plies??``}|${t.fine?`fine`:`coarse`}`;function j_(e,t,n,r,i){let a=new yn(e,t,n,K);return a.wrapS=a.wrapT=Bt,a.magFilter=St,a.minFilter=nt,a.generateMipmaps=!0,a.anisotropy=r.anisotropy,a.colorSpace=i?Ut:``,a.needsUpdate=!0,a}function M_(e,t){let n=A_(e,t),r=k_.get(n);if(r)return r;let i=O_(e,t.fine),a=w_[e.family],o=e.family===`paint`?null:j_(i.color,i.w,i.h,t,!0),s=null,c=null;if(t.fine){let e=i.w>=256&&i.h>=128,[n,r]=e?[i.w/2,i.h/2]:[i.w,i.h],o=e?Qg(i.height,i.w,i.h):i.height,l=e?Qg(i.rough,i.w,i.h):i.rough;a.bump&&(s=j_($g(o,n,r,a.bump),n,r,t,!1)),c=j_(e_(l,n,r),n,r,t,!1)}let l={map:o,normalMap:s,roughnessMap:c};return k_.set(n,l),l}function N_(){for(let e of k_.values())for(let t of[e.map,e.normalMap,e.roughnessMap])t?.dispose();k_.clear()}function P_(e,t,n={}){let r=M_(e,t),i=w_[e.family],a=new dn({color:n.color??16777215,roughness:r.roughnessMap?1:i.roughness,metalness:i.metalness,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexColors:!!n.vertex});return r.map&&(a.map=r.map),r.roughnessMap&&(a.roughnessMap=r.roughnessMap),r.normalMap&&(a.normalMap=r.normalMap,a.normalScale.set(.6,.6)),a}var F_=15921386,I_=19.05,L_=(e,t,n=16777215)=>({key:`tex:${e.family}:${e.seed}:${e.species??``}:${e.plies??``}:${n}`,make:()=>P_(e,t.detail,{color:n,vertex:!0})}),R_=(e,t)=>({face:L_({family:`paint`,seed:`paint`},e,t),thickness:null,solid:!1,banded:[],vary:!1}),z_=e=>({face:e,thickness:null,solid:!1,banded:[],vary:!1});function B_(e,t,n,r,i,a=16777215){let o=u_(t,n,r);return{face:L_(o.face,e,a),...o.edge?{edge:L_(o.edge,e,a)}:{},...o.end?{end:L_(o.end,e,a)}:{},thickness:r,solid:t===`solid`,banded:i,vary:!0}}function V_(e,t,n,r){let i=c_(n.materialId,n.tags.material),a=l_(t.name),o=n.group===`door`||n.group===`drawer-front`,s={key:`tex:wood:${t.name}`,make:()=>new dn({color:new Wt(t.clearCoat),map:e.scan(t),roughness:.45,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexColors:!0})},c=i===`solid`,l=!o&&(i===`ply`||i===`ply-uv`);return{face:s,...c?{end:L_({family:`end`,seed:t.name,species:a},e)}:{},...l?{edge:L_(u_(i,n.materialId,n.thickness).edge,e,t.clearCoat)}:{},thickness:n.thickness,solid:c,banded:r,vary:!0}}function H_(e,t,n,r){if(e.kind===`wall`)return z_(L_({family:`wall`,seed:`wall`},r));if(e.kind===`counter`)return z_(L_({family:`counter`,seed:`counter`},r));if(e.kind===`shape`)return e.group===`soffit`?z_(L_({family:`wall`,seed:`soffit`},r,16051939)):e.group===`beam`?B_(r,`solid`,`white oak beam`,I_,[]):e.group===`pipe`?z_({key:`copper`,make:()=>new dn({color:12614218,metalness:.9,roughness:.35,side:2,vertexColors:!0})}):null;if(e.kind!==`part`)return null;let i=t?.group??e.group??``;if(i===`appliance`)return z_(L_({family:`stainless`,seed:`stainless`},r));if(n?.kind===`paint`)return R_(r,n.hex);let a=Bg(t?.banding?.flatMap(e=>e.edges)??[]);if(n?.kind===`wood`&&t)return V_(r,n.wood,t,a);let o=t?c_(t.materialId,t.tags.material):null,s=t?.thickness??I_;return(i===`door`||i===`drawer-front`)&&o!==`solid`||i===`hood`&&!(t&&d_(t.role))?R_(r,F_):i===`trim`?B_(r,`solid`,`maple trim`,I_,[]):i===`toe-kick`?B_(r,o??`ply`,t?.materialId??`toe-kick`,s,a,9205344):o?B_(r,o,t.materialId,s,a):i===`cabinet-box`||i===`drawer-box`?B_(r,`ply`,t?.materialId??i,s,a):i===`face-frame`||i===`filler`?B_(r,`solid`,t?.materialId??`maple`,s,a):null}function U_(e,t,n,r,i,a){let o=n.vary&&i&&!a?Ug(i):Hg,s=e.geometry,c=s instanceof en?Wg(s,t,{thin:Vg(t,n.thickness),solid:n.solid,banded:n.banded,edges:!!n.edge,own:o}):qg(s,n.thickness,!!n.edge,o),l=e=>r((e===`edge`?n.edge:e===`end`?n.end:void 0)??n.face);e.material=c.length===1?l(c[0]):c.map(l)}var W_=304.8,G_=609.6,K_=.82,q_=11901812,J_=14205596,Y_=new Map(pe.map(e=>[Te(e),e.hex])),X_=new Map(ze.map(e=>[e.name,e])),Z_=[`x`,`y`,`z`],Q_=e=>Z_.reduce((t,n)=>Math.abs(e[n])>Math.abs(e[t])?n:t,`x`);function $_(e,t){let n=Pn(t),r=jn(t).map(e=>e.axis),i=new Float32Array(e.faceOf.length*6);for(let t=0;t<e.faceOf.length;t++){let a=e.faces[e.faceOf[t]].normal,o=Q_(a),s=n===o?r.find(e=>e!==o):n,c=Z_.find(e=>e!==o&&e!==s);[0,2,1].forEach((n,r)=>{let a=e.triangles[t*3+n],o=t=>e.positions[a*3+Z_.indexOf(t)];i[(t*3+r)*2]=o(c)/W_,i[(t*3+r)*2+1]=o(s)/G_})}return i}function ev(e,t){if(!t)return null;let n=c_(t.id,t.name);if(!n)return null;let r=jn(e).reduce((e,t)=>t.size<e.size?t:e),i=Math.abs(r.size-t.thickness)<1.5?r.axis:null,a=u_(n,t.id,t.thickness);return e.finish?.wood&&a.end&&(a.end={family:`end`,seed:e.finish.wood,species:l_(e.finish.wood)}),{boards:a,thin:i,grain:Pn(e),plies:n===`ply`||n===`ply-uv`,thickness:r.size}}function tv(e,t,n){return e.boards.end?t===e.grain?`end`:null:!e.boards.edge||!e.thin||t===e.thin||n&&!e.plies?null:`edge`}function nv(e,t,n,r){let i=n.thin?Z_.indexOf(n.thin):0,a=1/0;for(let e=i;e<t.positions.length;e+=3)a=Math.min(a,t.positions[e]);for(let i=0;i<t.faceOf.length;i++){let o=r[t.faceOf[i]];if(!o)continue;let s=Q_(t.faces[t.faceOf[i]].normal),[c,l]=Z_.filter(e=>e!==s);[0,2,1].forEach((r,s)=>{let u=t.triangles[i*3+r],d=e=>t.positions[u*3+Z_.indexOf(e)],f=(i*3+s)*2;o===`end`?e.set([d(c)/152.4,d(l)/152.4],f):e.set([d(c===n.thin?l:c)/W_,(d(n.thin)-a)/n.thickness],f)})}}function rv(e,t){return e?.wood&&X_.has(e.wood)?{color:X_.get(e.wood).clearCoat,wood:X_.get(e.wood)}:e?.paint&&Y_.has(e.paint)?{color:Y_.get(e.paint)}:t?{color:/mdf/i.test(t.name)?q_:J_}:null}function iv(e,t,n,r,i,a,o){if(r!==`Textured`&&r!==`Colored`)return;let s=n.material?i?.get(n.material):void 0;if(!n.finish&&!s&&!n.faces)return;let c=e.children.find(e=>e instanceof W);if(!c)return;let l=c.geometry,u=c.material,d=o&&r===`Textured`?ev(n,s):null,f=rv(n.finish,s);d&&f&&!f.wood&&!n.finish?.paint&&(f={color:16777215,spec:d.boards.face}),o&&r===`Textured`&&f&&n.finish?.paint&&(f={...f,spec:{family:`paint`,seed:`paint`}});let p=[],m=new Map,h=(e,t,n)=>{let i=m.get(e);if(i!==void 0)return i;let s=u.clone();if(t&&(s.color=new Wt(t.color),s.map=t.wood&&r===`Textured`?a(t.wood):null,t.wood&&r===`Colored`&&(s.color=new Wt(t.wood.swatch)),t.spec&&o)){let e=M_(t.spec,o);s.map=e.map,s.normalMap=e.normalMap,s.roughnessMap=e.roughnessMap,s.roughness=e.roughnessMap?1:T_(t.spec.family).roughness}return n&&s.color.multiplyScalar(K_),t?.wood&&(s.roughness=.5),p.push(s),m.set(e,p.length-1),p.length-1};d&&h(`shape`,f,!1);let g=[],_=t.faces.map((e,t)=>{let r=Er(e),i=r?Ln(n,r.axis,r.side,r.at):null,a=i?n.faces?.[i]:void 0;if(g[t]=d&&!a&&!n.finish?.paint?tv(d,Q_(e.normal),!!n.finish?.wood):null,g[t])return h(g[t],{color:16777215,spec:g[t]===`end`?d.boards.end:d.boards.edge},!1);if(!a)return h(`shape`,f,!1);let o=rv(a,void 0)??f;return h(`${i}`,o,!!a.band)}),v=$_(t,n);d&&nv(v,t,d,g),l.setAttribute(`uv`,new _n(v,2)),l.clearGroups();let y=0;for(let e=1;e<=t.faceOf.length;e++)e<t.faceOf.length&&_[t.faceOf[e]]===_[t.faceOf[y]]||(l.addGroup(y*3,(e-y)*3,_[t.faceOf[y]]),y=e);c.material=p}function av(e){let t=e.scenes.filter(t=>t.roomId===e.roomId),[n,r]=(0,Y.useState)(null),[i,a]=(0,Y.useState)(``),o=()=>{if(n===`new`){let t=e.view();t&&e.run({name:`scene.add`,inputs:{roomId:e.roomId,eye:t.eye,target:t.target,...t.hideRoom?{hideRoom:!0}:{},...t.section?{section:t.section}:{},...i.trim()?{name:i}:{}}})}else n&&i.trim()&&i.trim()!==t.find(e=>e.id===n)?.name&&e.run({name:`scene.rename`,inputs:{sceneId:n,name:i}});r(null)},s=(0,Z.jsx)(`input`,{autoFocus:!0,"aria-label":`View name`,placeholder:`Front`,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{e.stopPropagation(),e.key===`Enter`&&o(),e.key===`Escape`&&r(null)},onBlur:()=>r(null)});return(0,Z.jsxs)(`div`,{className:`scene-bar`,role:`toolbar`,"aria-label":`Saved views`,children:[t.map(t=>n===t.id?(0,Z.jsx)(`span`,{children:s},t.id):(0,Z.jsxs)(`span`,{className:`scene-chip`,children:[(0,Z.jsx)(`button`,{onClick:()=>e.go(t),onDoubleClick:()=>(r(t.id),a(t.name)),title:`Go to ${t.name} (double-click to rename)`,children:t.name}),(0,Z.jsx)(`button`,{className:`scene-drop`,onClick:()=>e.run({name:`scene.remove`,inputs:{sceneId:t.id}}),title:`Take away ${t.name}`,"aria-label":`Take away ${t.name}`,children:(0,Z.jsx)(V,{name:`close`,size:14})})]},t.id)),n===`new`?s:(0,Z.jsx)(`button`,{className:`scene-add`,onClick:()=>(r(`new`),a(``)),title:`Keep this view by name (type it and press Enter)`,children:`+ Save view`})]})}function ov(e){let t=ue[e.step],[n,r]=(0,Y.useState)(!1),i=t=>e.touch?t.replace(/\bShift-click\b/g,`Shift-tap`).replace(/\bRight-click\b/g,`Press and hold`).replace(/\bClick\b/g,`Tap`).replace(/\bclick\b/g,`tap`).replace(/\btype\b/g,`key in`).replace(/\bType\b/g,`Key in`).replace(/press Enter/g,`tap Enter`):t;if(e.folded){let a=t?`${e.step+1} of ${ue.length}: ${t.title}`:`Side table: done`;return(0,Z.jsxs)(`aside`,{className:`walk-card walk-line${n?` open`:``}`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Z.jsxs)(`div`,{className:`walk-head`,children:[(0,Z.jsxs)(`button`,{className:`walk-toggle`,"aria-expanded":n,onClick:()=>r(!n),title:n?`Fold the steps`:`Show the steps`,children:[(0,Z.jsx)(`span`,{children:a}),(0,Z.jsx)(V,{name:n?`down`:`right`,size:14})]}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),n&&(t?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`ol`,{children:t.how.map(e=>(0,Z.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Z.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Z.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`}))]})}return(0,Z.jsxs)(`aside`,{className:`walk-card`,"aria-label":`Make a side table`,onPointerDown:e=>e.stopPropagation(),children:[(0,Z.jsxs)(`div`,{className:`walk-head`,children:[(0,Z.jsx)(`strong`,{children:`Make a side table`}),(0,Z.jsx)(`button`,{className:`link`,onClick:e.onClose,title:`Put this away (Help brings it back)`,children:t?`Skip`:`Close`})]}),t?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`div`,{className:`walk-dots`,"aria-hidden":`true`,children:ue.map((t,n)=>(0,Z.jsx)(`span`,{className:n<e.step?`done`:n===e.step?`now`:``},t.id))}),(0,Z.jsxs)(`h4`,{children:[e.step+1,` of `,ue.length,`: `,t.title]}),(0,Z.jsx)(`ol`,{children:t.how.map(e=>(0,Z.jsx)(`li`,{children:i(e)},e))}),t.count&&(0,Z.jsx)(`p`,{className:`walk-count`,children:t.count(e.made)})]}):(0,Z.jsx)(`p`,{children:`That's a side table. Every piece is on the cut list. Help brings this back any time.`})]})}function sv(e){let[t,n]=(0,Y.useState)(()=>Be());(0,Y.useEffect)(()=>{let e=()=>n(Be());return window.addEventListener(Ne,e),()=>window.removeEventListener(Ne,e)},[]);let r=e.designs.map(e=>e.id).join();if((0,Y.useEffect)(()=>{if(!t)return;let r=e.designs.map(e=>e.id),i=t.room===e.roomId?(t.before??[]).filter(e=>r.includes(e)):r;if(t.room===e.roomId&&i.length===(t.before??[]).length)return;let a={room:e.roomId,before:i};Ee(a),n(a)},[t,e.roomId,r]),!t||t.room!==e.roomId)return null;let i=t.before??[],a=e.designs.filter(e=>!i.includes(e.id));return(0,Z.jsx)(ov,{step:me(e.designs,i),made:a,touch:e.touch,folded:e.folded,onClose:()=>{Ee(null),n(null),e.onSkip?.()}})}var cv=25.4,$=(e,t,n)=>({u:e*cv,v:t*cv,...n?{bulge:n}:{}}),lv=1,uv=Math.SQRT2-1,dv={axis:`z`,side:1,at:0,closed:!0,pts:[{u:lv,v:0,bulge:uv},{u:0,v:lv,bulge:uv},{u:-1,v:0,bulge:uv},{u:0,v:-1,bulge:uv}]},fv={axis:`z`,side:1,at:0,closed:!1,pts:[{u:0,v:0},{u:24*cv,v:0}]},pv=[{name:`Turned leg`,turned:!0,profile:[$(0,0),$(.55,0),$(.75,2),$(.5,2.4,.8),$(.5,3.4),$(.55,4),$(.7,7),$(.78,10),$(.72,14),$(.6,18),$(.55,22,.8),$(.55,23),$(1,23.5),$(1,29),$(0,29)]},{name:`Tapered leg`,turned:!0,profile:[$(0,0),$(.625,0),$(1,29),$(0,29)]},{name:`Bun foot`,turned:!0,profile:[$(0,0),$(1.25,0,.7),$(1.4,2.25),$(1,2.5),$(1,3),$(0,3)]},{name:`Knob`,turned:!0,profile:[$(0,0),$(.375,0),$(.25,.4),$(.625,.7,.35),$(0,1.05)]},{name:`3-1/4 crown`,profile:[$(0,0),$(.25,0),$(.25,.375),$(.5,.375,-.2),$(1.25,2.5,.8),$(1.25,3),$(1.25,3.25),$(0,3.25)]},{name:`Cove molding`,profile:[$(0,0),$(.75,0),$(.75,.125,-uv),$(.125,.75),$(0,.75)]},{name:`Ogee edge`,profile:[$(0,0),$(1,0),$(1,.125,.3),$(.7,.4,-.3),$(.35,.65),$(.35,.75),$(0,.75)]}],mv=null;function hv(e){if(mv)return mv;let t={source:`user`,at:`2026-11-29T00:00:00Z`};return mv=pv.map(n=>{let r=yi(Ai(`Library`)),i=(i,a)=>{let o=bi(r,{name:i,inputs:a},t,e);if(!o.ok)throw Error(`${n.name}: ${o.error}`);r=o.session};return i(`room.add`,{}),i(`design.sweep`,{roomId:`r1`,name:n.name,profile:n.profile,path:n.turned?dv:fv,out:n.turned?-1:1}),ai(r.job,r.job.rooms[0].designs,n.name)}),mv}var gv=160,_v=120;function vv(e){let t=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],n=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],r=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],i=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},a=i([1,-1.4,.8]),o=i(r([0,0,1],a)),s=r(a,o),c=[];for(let l of e){let e=Ti(l);if(!e)return;let u=new Map;for(let n of e.triangles){let[a,o,s]=[e.points[n[0]],e.points[n[1]],e.points[n[2]]],c=i(r(t(o,a),t(s,a)));for(let e=0;e<3;e++){let t=n[e],r=n[(e+1)%3],i=t<r?`${t}-${r}`:`${r}-${t}`,a=u.get(i);a?a.normals.push(c):u.set(i,{i:t,j:r,normals:[c]})}}for(let t of u.values()){let[r,i]=t.normals,l=t.normals.map(e=>n(e,a)>1e-6);if(!l.some(Boolean)||!(!i||n(r,i)<Math.cos(25*Math.PI/180))&&l[0]===l[1])continue;let u=e.points[t.i],d=e.points[t.j];c.push([n(u,o),n(u,s),n(d,o),n(d,s)])}}if(!c.length)return;let l=c.flatMap(e=>[e[0],e[2]]),u=c.flatMap(e=>[e[1],e[3]]),[d,f,p,m]=[Math.min(...l),Math.max(...l),Math.min(...u),Math.max(...u)],h=Math.max(f-d,m-p,1),g=e=>Math.round(e/h*1e3),_=[...new Set(c.map(e=>`M${g(e[0]-d)} ${g(m-e[1])}L${g(e[2]-d)} ${g(m-e[3])}`))].join(``),v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 ${g(f-d)+80} ${g(m-p)+80}"><path d="${_}" fill="none" stroke="#33414a" stroke-width="6" stroke-linecap="round"/></svg>`;return`data:image/svg+xml,${encodeURIComponent(v)}`}function yv(e,t){if(typeof document>`u`)return;let n=[],r=e=>{e.visible&&=(n.push(e),!1)},i=new Lt;for(let n of e.content.children)t.includes(n.userData.designId)?i.expandByObject(n):r(n);for(let t of e.scene.children)t!==e.content&&!(t instanceof Xt)&&r(t);if(i.isEmpty()){for(let e of n)e.visible=!0;return}let a=e.camera.clone(),o=ed(a,i,new U(1,.8,1.2),{minRadius:60});a.position.copy(o.position),a.lookAt(o.target),a.updateProjectionMatrix(),e.renderer.render(e.scene,a);let s=document.createElement(`canvas`);s.width=gv,s.height=_v;let c=s.getContext(`2d`),l=e.renderer.domElement,u;if(c&&l.width&&l.height){let e=Math.min(l.width,l.height*gv/_v),t=e*_v/gv;c.fillStyle=`#f7f5f1`,c.fillRect(0,0,gv,_v),c.drawImage(l,(l.width-e)/2,(l.height-t)/2,e,t,0,0,gv,_v),u=s.toDataURL(`image/jpeg`,.8)}for(let e of n)e.visible=!0;return e.renderer.render(e.scene,e.camera),u}var bv=25.4/16,xv=e=>Math.round(Math.round(e/bv)*bv*1e6)/1e6+0;function Sv(e,t){let n=e.intersectObjects(t.children,!0).find(e=>e.object.visible&&e.object.userData.designId&&e.face);if(n?.face&&n.face.normal.clone().transformDirection(n.object.matrixWorld).y>.9)return{x:xv(n.point.x),y:xv(n.point.z),z:xv(Math.max(0,n.point.y))};let r=e.ray.intersectPlane(new xt(new U(0,1,0),0),new U);return r?{x:xv(r.x),y:xv(r.z),z:0}:null}function Cv(e,t,n,r){let i=t.getBoundingClientRect(),a=new Rt;return a.setFromCamera(new ot((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),n),Sv(a,r)}function wv(e,t,n,r,i){let a=Object.fromEntries(Object.entries(r).filter(([,e])=>e.trim()));return{name:`library.place`,inputs:{roomId:e,piece:{name:t.name,designs:t.designs,sizes:t.sizes},x:n.x,y:n.y,...n.z>0?{z:n.z}:{},...Object.keys(a).length?{sizes:a,unit:i}:{}}}}var Tv=`cabinetcad.library`,Ev=`cabinetcad-library`,Dv=500,Ov=()=>typeof localStorage<`u`?localStorage:null,kv=e=>typeof e==`string`&&/^data:image\/(png|jpeg|svg\+xml)[;,]/.test(e)&&e.length<2e5?e:void 0;function Av(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,Dv)){let e=Ci(n);if(typeof e==`string`)continue;let r=n,i=kv(r.picture);t.push({...e,id:typeof r.id==`string`?r.id:`p${t.length+1}`,savedAt:typeof r.savedAt==`string`?r.savedAt:``,...i?{picture:i}:{}})}return t}function jv(){try{return Av(JSON.parse(Ov()?.getItem(Tv)??`[]`))}catch{return[]}}var Mv=null,Nv=new Set,Pv=()=>Mv??=jv();function Fv(e){try{Ov()?.setItem(Tv,JSON.stringify(e))}catch{return`Your library is full: take some pieces out, or export it and start a lighter one.`}Mv=e;for(let e of Nv)e();return null}var Iv=e=>{let t=e.length+1;for(;e.some(e=>e.id===`p${t}`);)t++;return`p${t}`};function Lv(e,t,n=new Date().toISOString()){let r=Pv().filter(t=>t.name!==e.name),i=kv(t);return Fv([{...e,id:Iv(Pv()),savedAt:n,...i?{picture:i}:{}},...r])}var Rv=e=>Fv(Pv().filter(t=>t.id!==e)),zv=()=>JSON.stringify({kind:Ev,version:1,pieces:Pv().map(({sample:e,...t})=>t)});function Bv(e){let t;try{t=JSON.parse(e)}catch{return`That isn't a CabinetCAD library file.`}let n=t;if(!n||n.kind!==Ev||!Array.isArray(n.pieces))return`That isn't a CabinetCAD library file.`;let r=Av(n.pieces),i=[...Pv()],a=0;for(let e of r){if(i.some(t=>t.name===e.name&&JSON.stringify([t.designs,t.sizes])===JSON.stringify([e.designs,e.sizes])))continue;let t=e.name;for(let n=2;i.some(e=>e.name===t);n++)t=`${e.name} ${n}`;i=[...i,{...e,name:t,id:Iv(i)}],a++}return Fv(i)??{added:a,skipped:n.pieces.length-r.length}}var Vv=e=>(Nv.add(e),()=>Nv.delete(e)),Hv=()=>(0,Y.useSyncExternalStore)(Vv,Pv,Pv),Uv=null,Wv=new Map;function Gv(){return Uv??=hv(Ce(ki).registry).map(e=>({...e,id:`sample:${e.name}`,savedAt:``,sample:!0})),Uv}var Kv=e=>{if(e.picture)return e.picture;if(!Wv.has(e.id)){let t=vv(e.designs);if(!t)return;Wv.set(e.id,t)}return Wv.get(e.id)};function qv(e){let t=Hv(),{open:n}=e,[r,i]=(0,Y.useState)(null),[a,o]=(0,Y.useState)({}),[s,c]=(0,Y.useState)(null),l=(0,Y.useRef)(null),u=(0,Y.useMemo)(()=>n?[...t,...Gv()]:[],[n,t]),d=u.find(e=>e.id===r)??null,f=e=>{i(e),o({}),c(null)},p=(0,Y.useRef)(()=>{});p.current=(t,n)=>{let i=u.find(e=>e.id===n);i&&(e.run(wv(e.roomId,i,t,n===r?a:{},e.unit)),f(null))},(0,Y.useEffect)(()=>{let t=n?e.view():null;if(!t)return;let i=t.renderer.domElement,a=e=>Cv(e,i,t.camera,t.content),o=null,s=e=>{r&&e.button===0&&(e.stopImmediatePropagation(),o={x:e.clientX,y:e.clientY})},c=e=>{if(!r||e.button!==0||!o)return;e.stopImmediatePropagation();let t=Math.hypot(e.clientX-o.x,e.clientY-o.y)>8;o=null;let n=t?null:a(e);n&&p.current(n,r)},l=e=>r&&e.key===`Escape`&&f(null),u=e=>e.dataTransfer?.types.includes(`application/x-cabinetcad-piece`)&&e.preventDefault(),d=e=>{let t=e.dataTransfer?.getData(`application/x-cabinetcad-piece`);if(!t)return;e.preventDefault();let n=a(e);n&&p.current(n,t)};return i.addEventListener(`pointerdown`,s,!0),i.addEventListener(`pointerup`,c,!0),i.addEventListener(`dragover`,u),i.addEventListener(`drop`,d),window.addEventListener(`keydown`,l),()=>{i.removeEventListener(`pointerdown`,s,!0),i.removeEventListener(`pointerup`,c,!0),i.removeEventListener(`dragover`,u),i.removeEventListener(`drop`,d),window.removeEventListener(`keydown`,l)}},[n,r]);let m=async()=>{let e=zv();try{if(!N())return v(`CabinetCAD library.json`,e,`application/json`),c(`Downloaded CabinetCAD library.json`);let t=await g(`CabinetCAD library`,{name:`CabinetCAD library`,extension:`json`});if(!t)return;await Ve(t,e),c(`Saved ${t}`)}catch(e){c(`It couldn't be saved: ${e instanceof Error?e.message:String(e)}`)}},h=async e=>{if(!e)return;let t=Bv(await e.text());c(typeof t==`string`?t:`Brought in ${t.added} piece${t.added===1?``:`s`}.${t.skipped?` ${t.skipped} couldn't be read.`:``}`)};return(0,Z.jsxs)(Z.Fragment,{children:[!e.noButton&&(0,Z.jsx)(`button`,{className:`library-button${n?` on`:``}`,"aria-pressed":n,onClick:()=>(f(null),e.onOpen(!n)),title:`My library: saved pieces to put into the room`,children:`Library`}),n&&(0,Z.jsxs)(Jv,{pieces:u,armed:r,onArm:e=>f(e===r?null:e),onRemove:Rv,unit:e.unit,answers:a,onAnswer:(e,t)=>o(n=>({...n,[e]:t})),piece:d,children:[(0,Z.jsxs)(`div`,{className:`library-foot`,children:[(0,Z.jsx)(`button`,{onClick:()=>void m(),disabled:t.length===0,title:`Your saved pieces as one file`,children:`Export…`}),(0,Z.jsx)(`button`,{onClick:()=>l.current?.click(),title:`Bring in a library file`,children:`Import…`}),(0,Z.jsx)(`input`,{ref:l,type:`file`,accept:`application/json,.json`,hidden:!0,onChange:e=>(h(e.target.files?.[0]),e.target.value=``)})]}),s&&(0,Z.jsx)(`p`,{className:`muted small`,children:s})]})]})}function Jv(e){let t=(t,n)=>{let r=tr(t,e.piece?.sizes??[],n??`in`);return r.ok?Ze(Xe)(r.mm):t};return(0,Z.jsxs)(`aside`,{className:`library-panel`,"aria-label":`My library`,children:[e.piece&&(0,Z.jsxs)(`div`,{className:`library-armed`,children:[(0,Z.jsx)(`strong`,{children:e.piece.name}),e.piece.sizes.map(n=>(0,Z.jsxs)(`label`,{className:`field`,children:[(0,Z.jsx)(`span`,{children:n.name}),(0,Z.jsx)(`input`,{value:e.answers[n.name]??``,placeholder:t(n.expr,n.unit),onChange:t=>e.onAnswer(n.name,t.target.value),onKeyDown:e=>e.stopPropagation()})]},n.name)),(0,Z.jsx)(`p`,{className:`muted small`,children:`Click in the room to put it in: on the floor, or on top of a shape. Esc to stop.`})]}),(0,Z.jsx)(`ul`,{children:e.pieces.map(t=>(0,Z.jsxs)(`li`,{className:t.id===e.armed?`on`:``,children:[(0,Z.jsxs)(`button`,{className:`library-card`,"aria-pressed":t.id===e.armed,draggable:!0,onDragStart:e=>e.dataTransfer.setData(`application/x-cabinetcad-piece`,t.id),onClick:()=>e.onArm(t.id),title:`${t.name}: click it, then click in the room (or drag it in)`,children:[Kv(t)?(0,Z.jsx)(`img`,{src:Kv(t),alt:``}):(0,Z.jsx)(`span`,{className:`library-nopic`}),(0,Z.jsx)(`span`,{children:t.name}),t.sample&&(0,Z.jsx)(`em`,{children:`Sample`})]}),!t.sample&&(0,Z.jsx)(`button`,{className:`library-drop`,onClick:()=>e.onRemove(t.id),title:`Take ${t.name} out of your library`,"aria-label":`Take ${t.name} out of your library`,children:(0,Z.jsx)(V,{name:`trash`,size:14})})]},t.id))}),e.children]})}function Yv(e=()=>performance.now()){let t=new Map,n=0,r=0,i=!1;return{down(a,o,s){t.size===0&&(n=0,r=e(),i=!1),t.set(a,{x:o,y:s}),n=Math.max(n,t.size)},move(e,n,r){let a=t.get(e);a&&Math.hypot(n-a.x,r-a.y)>12&&(i=!0)},up(a){return!t.delete(a)||t.size>0||i||e()-r>300?null:n===2?`undo`:n===3?`redo`:null},cancel(e){t.delete(e),i=!0}}}function Xv(e=()=>performance.now()){let t=null;return{tap(n,r){let i=e(),a=!!t&&i-t.t<=300&&Math.hypot(n-t.x,r-t.y)<=30;return t=a?null:{x:n,y:r,t:i},a}}}function Zv(e,t,n){e.x+=n.x-t.x,e.y+=n.y-t.y,e.z+=n.z-t.z,t.x=n.x,t.y=n.y,t.z=n.z}var Qv=(e,t)=>({x:e.x+t.x,y:e.y+t.y,z:e.z+t.z});function $v(e,t){return e.flatMap(e=>{if(!e.a||!e.b)return[];let[n,r,i,a]=[t(e.a),t(e.b),t(Qv(e.a,e.off)),t(Qv(e.b,e.off))];return n&&r&&i&&a?[{id:e.id,text:e.text,a:n,b:r,from:i,to:a}]:[]})}function ey(e){return(0,Z.jsx)(`svg`,{className:`dim-layer`,children:e.dims.map(t=>(0,Z.jsxs)(`g`,{className:`dim-mark${t.id&&t.id===e.picked?` picked`:``}${t.id?``:` preview`}`,children:[(0,Z.jsx)(`line`,{x1:t.a.x,y1:t.a.y,x2:t.from.x,y2:t.from.y,className:`dim-leader`}),(0,Z.jsx)(`line`,{x1:t.b.x,y1:t.b.y,x2:t.to.x,y2:t.to.y,className:`dim-leader`}),(0,Z.jsx)(`line`,{x1:t.from.x,y1:t.from.y,x2:t.to.x,y2:t.to.y}),(0,Z.jsx)(`circle`,{cx:t.from.x,cy:t.from.y,r:2.5}),(0,Z.jsx)(`circle`,{cx:t.to.x,cy:t.to.y,r:2.5}),(0,Z.jsx)(`text`,{x:(t.from.x+t.to.x)/2,y:(t.from.y+t.to.y)/2-5,textAnchor:`middle`,onPointerDown:n=>{t.id&&(n.stopPropagation(),e.onPick(t.id))},children:t.text})]},t.id||`preview`))})}function ty(e){let[t,n]=(0,Y.useState)([]),{dims:r,preview:i,view:a,format:o}=e;return(0,Y.useEffect)(()=>{let e=0,t=``,s=()=>{let c=a();if(c&&c.key!==t){t=c.key;let e=i?[{id:``,a:i.a,b:i.b,off:i.off,text:o(Math.hypot(i.b.x-i.a.x,i.b.y-i.a.y,i.b.z-i.a.z))}]:[];n($v([...r,...e],c.project))}e=requestAnimationFrame(s)};return s(),()=>cancelAnimationFrame(e)},[r,i,a,o]),t.length?(0,Z.jsx)(ey,{dims:t,picked:e.picked,onPick:e.onPick}):null}var ny=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),ry=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,iy=e=>Math.hypot(e.x,e.y,e.z),ay=(e,t,n)=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n});function oy(e,t,n){let r={x:0,y:0,z:0},i=ny(t,e),a=iy(i);if(a<1e-6)return r;let o=ay(r,i,1/a),s=ay(e,o,a/2),c=ay(n.look,o,-ry(n.look,o)),l=ry(n.dir,c);if(Math.abs(l)<1e-9)return r;let u=ry(ny(s,n.origin),c)/l,d=ny(ay(n.origin,n.dir,u),s),f=ay(d,o,-ry(d,o)),p=iy(f),m=e=>Math.round(e*1e3)/1e3+0;for(let e of[`x`,`y`,`z`])if(p>0&&Math.abs(f[e])/p>.94&&Math.abs(o[e])<.34)return{...r,[e]:m(Math.sign(f[e])*p)};return{x:m(f.x),y:m(f.y),z:m(f.z)}}function sy(e){let t=null,n=null,r={x:0,y:0,z:0},i=()=>{t=n=null,e.show(null,null)},a=(t,n)=>e.format(iy(ny(n,t))),o=i=>{let o=e.mouse(i);if(t&&n)return r=oy(t.at,n.at,e.ray(i)),e.show({a:t.at,b:n.at,off:r},{mouse:o,text:a(t.at,n.at),sub:`move to pull it out, click to leave it`});let s=e.spot(i);if(!t)return e.show(null,s?{mouse:o,text:`Click the first point`}:null);s&&e.show({a:t.at,b:s.at,off:{x:0,y:0,z:0}},{mouse:o,text:a(t.at,s.at),sub:`click the other point`})};return{reset:i,move:o,click(a){if(t&&n){r=oy(t.at,n.at,e.ray(a));let o=e=>({...e.at,...e.designId?{designId:e.designId}:{}});return e.run({name:`dim.add`,inputs:{roomId:e.roomId(),a:o(t),b:o(n),off:r}}),i()}let s=e.spot(a);if(s){if(!t)return t=s,e.show(null,{mouse:e.mouse(a),text:`from here`,sub:`click the other point`});iy(ny(s.at,t.at))<.1||(n=s,o(a))}},key(e){return e.key!==`Escape`||!t?!1:(e.preventDefault(),e.stopPropagation(),i(),!0)}}}var cy=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),ly=e=>Math.round(e*1e4)/1e4+0;function uy(e,t){if(e.target.kind===`floor`)return{origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0}};let n=e.target,r=t.find(e=>e.id===n.designId);if(!r)return null;let i=e=>vr(r,Jn(n.face.axis,n.face.at,e)),a=i({u:0,v:0});return{origin:a,u:J(cy(i({u:1e3,v:0}),a)),v:J(cy(i({u:0,v:1e3}),a))}}function dy(e){if(!e.b)return null;if(e.shape===`line`)return e.pts&&e.pts.length>=2?[...e.pts]:null;if(e.shape===`circle`){let t=Math.hypot(e.b.u-e.a.u,e.b.v-e.a.v);return t>.5?[{u:e.a.u-t,v:e.a.v,bulge:1},{u:e.a.u+t,v:e.a.v,bulge:1}]:null}let[t,n]=[Math.min(e.a.u,e.b.u),Math.max(e.a.u,e.b.u)],[r,i]=[Math.min(e.a.v,e.b.v),Math.max(e.a.v,e.b.v)];return n-t>=.5&&i-r>=.5?[{u:t,v:r},{u:n,v:r},{u:n,v:i},{u:t,v:i}]:null}function fy(e,t){if(!e||e.offset||e.piece)return{};let n=dy(e);if(n){let r=uy(e,t);return r?{profile:{pts:n,...r}}:{}}if(e.shape!==`line`||!e.pts||e.pts.length<2)return{};let r=e.target;return r.kind===`floor`?{path:{axis:`z`,side:1,at:0,pts:e.pts,closed:!1}}:{path:{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,pts:e.pts,closed:!1}}}function py(e){let t=[],n=null;for(let r of e)(!n||Math.hypot(r.a.u-n.u,r.a.v-n.v)>.01)&&t.push([]),t.at(-1).push(r.a),n=r.b;let r=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,i=t.sort((e,t)=>r(t)-r(e))[0]??[];return i.filter((e,t)=>{let n=i[(t-1+i.length)%i.length],r=i[(t+1)%i.length],a=(e.u-n.u)*(r.v-e.v)-(e.v-n.v)*(r.u-e.u),o=Math.hypot(e.u-n.u,e.v-n.v)*Math.hypot(r.u-e.u,r.v-e.v);return o>0&&Math.abs(a)/o>1e-4})}function my(e){let t=e.length,n=e.map((e,t)=>t).filter(n=>{let r=e[(n-1+t)%t],i=e[n],a=e[(n+1)%t],o=i.u-r.u,s=i.v-r.v,c=a.u-i.u,l=a.v-i.v;return(o*c+s*l)/(Math.hypot(o,s)*Math.hypot(c,l))<Math.cos(20*Math.PI/180)});return n.length?n.map((r,i)=>{let a=n[(i+1)%n.length],o=[e[r]];for(let n=r;n!==a;)n=(n+1)%t,o.push(e[n]);return o}):[[...e,e[0]]]}function hy(e,t,n){let r=null;e.forEach((e,n)=>{for(let i=0;i+1<e.length;i++){let a=e[i],o=e[i+1],s=o.u-a.u,c=o.v-a.v,l=Math.max(0,Math.min(1,((t.u-a.u)*s+(t.v-a.v)*c)/(s*s+c*c||1))),u=Math.hypot(t.u-a.u-s*l,t.v-a.v-c*l);(!r||u<r.d)&&(r={i:n,d:u})}});let i=r;return i&&i.d<=n?i.i:null}function gy(e,t){let n=e.length;if(!t.size)return null;if(t.size===n)return{pts:e.flatMap(e=>e.slice(0,-1)),closed:!0};let r=[...t].filter(e=>!t.has((e-1+n)%n));if(r.length!==1)return null;let i=[e[r[0]][0]];for(let a=0;a<t.size;a++)i.push(...e[(r[0]+a)%n].slice(1));return{pts:i,closed:!1}}function _y(e,t,n){let r={axis:t.axis,side:t.side,at:t.at,pts:t.pts,closed:t.closed},i=kr(t.pts,t.closed),a=Jn(t.axis,t.at,i[0]),o=Jn(t.axis,t.at,i[1]),s=J(cy(o,a)),c=$r(r),l=rr(c,s),u=1;if(t.face){let e={x:(a.x+o.x)/2+l.x,y:(a.y+o.y)/2+l.y,z:(a.z+o.z)/2+l.z};qn(pr(t.axis,e),t.face)&&(u=-1)}let d={x:l.x*u,y:l.y*u,z:l.z*u},f=null;if(!e.round){let r=e=>n&&t.designId?Zr(n,e):e,i=r(e.origin),o=cy(r({x:e.origin.x+e.u.x*1e3,y:e.origin.y+e.u.y*1e3,z:e.origin.z+e.u.z*1e3}),i),l=cy(r({x:e.origin.x+e.v.x*1e3,y:e.origin.y+e.v.y*1e3,z:e.origin.z+e.v.z*1e3}),i),u=J(o),p=J(l),m=e.pts[0],h=e=>({x:i.x+u.x*e.u+p.x*e.v,y:i.y+u.y*e.u+p.y*e.v,z:i.z+u.z*e.u+p.z*e.v});if(Math.abs(Un(J(rr(u,p)),s))>.99&&Math.abs(Un(cy(h(m),a),s))<2){let t=Un(u,d)*Un(p,c)-Un(p,d)*Un(u,c);f=e.pts.map(e=>{let n=cy(h(e),a);return{u:ly(Un(n,d)),v:ly(Un(n,c)),...e.bulge?{bulge:t<0?-e.bulge:e.bulge}:{}}})}}if(!f){if(e.round)f=[...e.pts];else{let t=lr(e.pts);f=e.pts.map(e=>({...e,u:ly(e.u-t.xMin),v:ly(e.v-t.yMin)}))}}let p=!1,m=n?.steps[0];if(t.designId&&m&&!e.round){let e=lr(f),t=(e.xMin+e.xMax)/2,n=(e.yMin+e.yMax)/2,r={x:(a.x+o.x)/2+d.x*t+c.x*n,y:(a.y+o.y)/2+d.y*t+c.y*n,z:(a.z+o.z)/2+d.z*t+c.z*n},i=(e,t)=>e>.5&&e<t-.5;p=i(r.x,m.width)&&i(r.y,m.depth)&&i(r.z,m.height)}return{sweep:{profile:f,path:r,out:u},cut:p}}function vy(e,t,n,r){let{sweep:i,cut:a}=_y(t,n,r);return{name:`design.sweep`,inputs:{roomId:e,...n.designId?{designId:n.designId}:{},profile:i.profile,path:i.path,out:i.out,...a?{cut:!0}:{}}}}function yy(e,t=Date.now){let n=null,r=null,i=null,a=``,o={x:60,y:60},s=null,c=()=>a?{text:`${a}▏ Enter`,sub:`d1 for a 1" round rod`}:n?r?{text:`Enter to run it`,sub:`click more edges, or take one off · Esc starts over`}:{text:`Now the path`,sub:`click edges of a face, or its middle for all round`}:{text:r?`Now the profile`:`Follow Me: first the profile`,sub:r?`type d1 for a round rod, or draw an outline, press W, then pick the path again`:`draw its outline (Line or Arc), then press W · or type d1 for a round rod`},l=t=>e.show(r,{mouse:o,...c(),...t?{sub:t}:{}}),u=()=>{n=r=i=s=null,a=``,e.show(null,null)},d=()=>{if(!n||!r)return!1;let t=e.designs().find(e=>e.id===r.designId);return e.run(vy(e.roomId(),n,r,t)),u(),!0};return{reset:u,start(a){let o=fy(a,e.designs());o.profile&&(n=o.profile),o.path&&(r=o.path,i=null),s=a&&(o.profile||o.path)?{draft:a,at:t()}:null,l()},move(t){o=e.mouse(t),l()},click(t){o=e.mouse(t),s=null;let n=e.spot(t);if(!n)return l(`click an edge or the middle of a shape's flat face`);i&&i.spot.designId===n.designId&&i.spot.axis===n.axis&&Math.abs(i.spot.at-n.at)<.01&&i.spot.side===n.side||(i={spot:n,runs:my(n.loop),chosen:new Set});let a=i,c=hy(a.runs,n.mouseAt,n.near);c===null?a.chosen=a.chosen.size===a.runs.length?new Set:new Set(a.runs.map((e,t)=>t)):a.chosen.has(c)?a.chosen.delete(c):a.chosen.add(c);let u=gy(a.runs,a.chosen);r=u?{designId:n.designId,axis:n.axis,side:n.side,at:n.at,pts:u.pts,closed:u.closed,face:a.spot.loop}:null,l(!u&&a.chosen.size?`those edges don't join up: take one in between, or one off`:void 0)},key(i){if(i.ctrlKey||i.metaKey||i.altKey)return!1;let o=i.target;if(o&&(o.tagName===`INPUT`||o.tagName===`TEXTAREA`||o.isContentEditable))return!1;let c=()=>(i.preventDefault(),i.stopPropagation(),!0);if(s&&t()-s.at<1500&&/^[a-z_]$/i.test(i.key)){let{draft:t}=s;return u(),e.giveBack(t,`w${i.key}`),c()}if(s=null,i.key===`Escape`)return!n&&!r&&!a?!1:(u(),c());if(i.key===`Backspace`&&a)return a=a.slice(0,-1),l(),c();if(i.key===`Enter`){if(a){let t=e.read(a.replace(/^\s*(?:⌀|d(?![a-z_]))\s*/i,``));return!t.ok||!(t.mm>0)?(l(t.ok?`How big across?`:t.error),c()):(n={pts:Kn(t.mm),origin:{x:0,y:0,z:0},u:{x:1,y:0,z:0},v:{x:0,y:1,z:0},round:!0},a=``,d()||l(),c())}return d()?c():!1}return Mf(i)&&i.key.length===1||(a?i.key.length===1&&/^[\d.,/ "'\-+()*mcin]$/.test(i.key):/^[d⌀]$/i.test(i.key))?(a+=i.key,l(),c()):!1}}}var by=d,xy=(e,t)=>`${t}|${qr(e)}`;function Sy(e){let t=e;return!!t&&t.positions instanceof Float32Array&&t.triangles instanceof Uint32Array&&t.faceOf instanceof Uint32Array&&Array.isArray(t.faces)&&!!t.box&&t.faceOf.length*3===t.triangles.length&&t.positions.length%3==0}async function Cy(e,t,n=by){let r=t.filter(e=>Lr(e)===void 0);if(!r.length)return 0;try{let t=await e.get(r.map(e=>xy(e,n))),i=0;return t.forEach((e,t)=>{Sy(e)&&(xr(r[t],e),i++)}),i}catch{return 0}}var wy=new WeakMap;async function Ty(e,t,n=by){let r=wy.get(e);r||wy.set(e,r=new WeakSet);let i=[];for(let e of t){let t=Lr(e);!t||r.has(t)||Rr(t)||(r.add(t),i.push([xy(e,n),t]))}if(!i.length)return 0;try{await e.put(i)}catch{for(let[,e]of i)r.delete(e);return 0}return i.length}var Ey=e=>new Promise((t,n)=>(e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)));function Dy(){if(typeof indexedDB>`u`)return null;let e=null,t=()=>(e??=(()=>{let e=indexedDB.open(`cabinetcad-solids`,1);return e.onupgradeneeded=()=>void e.result.createObjectStore(`solids`),Ey(e)})(),e);return{async get(e){let n=(await t()).transaction(`solids`).objectStore(`solids`);return Promise.all(e.map(e=>Ey(n.get(e))))},async put(e){let n=(await t()).transaction(`solids`,`readwrite`),r=n.objectStore(`solids`);await Ey(r.count())+e.length>4e3&&r.clear();for(let[t,n]of e)r.put(n,t);await new Promise((e,t)=>(n.oncomplete=()=>e(),n.onerror=n.onabort=()=>t(n.error)))}}}function Oy(e,t,n={}){let{store:r=null,later:i=e=>void setTimeout(e,0),now:a=()=>performance.now()}=n,o=!0,s=[...e],c=a(),l=()=>{if(o){if(s=Kr(s,12,a),!s.length||a()-c>=150)return o=!1,t();i(l)}};return r?Cy(r,s).then(e=>{if(o){if(!e)return i(l);o=!1,t()}}):i(l),()=>{o=!1}}var ky=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,Ay=(e,t)=>({x:e.y*t.z-e.z*t.y,y:e.z*t.x-e.x*t.z,z:e.x*t.y-e.y*t.x});function jy(e,t,n){let r=t?t.length:e.length/3,i=n=>{let r=t?t[n]:n;return{x:e[r*3],y:e[r*3+1],z:e[r*3+2]}},a=e=>`${Math.round(e.x*1e3)},${Math.round(e.y*1e3)},${Math.round(e.z*1e3)}`,o=new Map,s=new Map,c=(e,t)=>{let n=s.get(e);n?n.push(t):s.set(e,[t])};for(let e=0;e+2<r;e+=3){let t=[i(e),i(e+1),i(e+2)],r=t.map(e=>ky(n.n,e)-n.d),s=r.map(e=>e>1e-7);if(s[0]===s[1]&&s[1]===s[2])continue;let l=[];for(let e=0;e<3;e++){let n=(e+1)%3;if(s[e]===s[n])continue;let[i,c]=s[e]?[n,e]:[e,n],u=r[i]/(r[i]-r[c]),d={x:t[i].x+(t[c].x-t[i].x)*u,y:t[i].y+(t[c].y-t[i].y)*u,z:t[i].z+(t[c].z-t[i].z)*u},f=a(d);o.set(f,d),l.push(f)}let[u,d]=l;u!==d&&(c(u,d),c(d,u))}let l=(e,t)=>{let n=s.get(e);n.splice(n.indexOf(t),1)},u=[];for(let[e,t]of s)for(;t.length;){let t=[e],n=e;for(;;){let r=s.get(n)[0];if(r===void 0)break;if(l(n,r),l(r,n),r===e){t.length>2&&u.push(t.map(e=>o.get(e)));break}t.push(r),n=r}}return u}function My(e){let t=Ay(Math.abs(e.y)<.9?{x:0,y:1,z:0}:{x:1,y:0,z:0},e),n=Math.hypot(t.x,t.y,t.z),r={x:t.x/n,y:t.y/n,z:t.z/n};return[r,Ay(e,r)]}var Ny=e=>Math.abs(e.reduce((t,n,r)=>t+n.u*e[(r+1)%e.length].v-e[(r+1)%e.length].u*n.v,0))/2,Py=(e,t)=>{let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r],o=t[i];a.v>e.v!=o.v>e.v&&e.u<(o.u-a.u)*(e.v-a.v)/(o.v-a.v)+a.u&&(n=!n)}return n};function Fy(e,t){let[n,r]=My(t),i=e.map(e=>e.map(e=>({u:ky(e,n),v:ky(e,r)}))),a=i.map(Ny),o=i.map((e,t)=>i.map((e,t)=>t).filter(n=>n!==t&&a[n]>a[t]&&Py(e[0],i[n]))),s=new Map;return o.forEach((e,t)=>{e.length%2==0&&s.set(t,[])}),o.forEach((e,t)=>{if(e.length%2==0)return;let n=e.reduce((e,t)=>a[t]<a[e]?t:e,e[0]);s.get(n)?.push(t)}),[...s].map(([e,t])=>({outer:e,holes:t,flat:i[e]}))}var Iy=e=>new xt(new U(-e.n.x,-e.n.y,-e.n.z),e.d),Ly=8014378,Ry=2758152;function zy(e){return function(t,n){let r=[];W.prototype.raycast.call(this,t,r);for(let t of r)e.distanceToPoint(t.point)>=-.001&&n.push(t)}}function By(e,t){let n=t.clone().applyMatrix4(e.matrixWorld.clone().invert()),r=e.geometry;if(r.boundingSphere||r.computeBoundingSphere(),Math.abs(n.distanceToPoint(r.boundingSphere.center))>r.boundingSphere.radius)return null;let i={x:-n.normal.x,y:-n.normal.y,z:-n.normal.z},a=jy(r.getAttribute(`position`).array,r.index?r.index.array:null,{n:i,d:n.constant});if(!a.length)return null;let o=[],s=[];for(let e of a)e.forEach((t,n)=>{let r=e[(n+1)%e.length];s.push(t.x,t.y,t.z,r.x,r.y,r.z)});let[c,l]=My(i);for(let e of Fy(a,i)){let t=[e.outer,...e.holes].map(e=>a[e]),n=t.map(e=>e.map(e=>new ot(e.x*c.x+e.y*c.y+e.z*c.z,e.x*l.x+e.y*l.y+e.z*l.z))),r=t.flat();for(let e of Mt.triangulateShape(n[0],n.slice(1)))for(let t of e)o.push(r[t].x,r[t].y,r[t].z)}let u=new zt;u.setAttribute(`position`,new rt(o,3));let d=new zt;d.setAttribute(`position`,new rt(s,3));let f=new st;return f.add(new W(u,new Ot({color:Ly,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),new mt(d,new bt({color:Ry}))),f.traverse(e=>e.raycast=()=>{}),f.userData.sectionCap=!0,f.position.copy(e.position),f.quaternion.copy(e.quaternion),f}var Vy=e=>e.userData.floor||e.userData.noCut;function Hy(e,t){let n=[];e.traverse(e=>e.userData.sectionCap&&n.push(e));for(let e of n)e.removeFromParent(),e.traverse(e=>{(e instanceof W||e instanceof mt)&&(e.geometry.dispose(),e.material.dispose())});let r=t?Iy(t):null,i=[];e.updateMatrixWorld(!0);let a=e=>{if(!Vy(e)){if(e instanceof W||e instanceof ht)for(let t of[e.material].flat())t.clippingPlanes=r?[r]:null;if(e instanceof W){if(Object.prototype.hasOwnProperty.call(e,`raycast`)&&!e.userData.clipped)return e.children.forEach(a);r?(e.raycast=zy(r),e.userData.clipped=!0,i.push(e)):e.userData.clipped&&(delete e.raycast,delete e.userData.clipped)}e.children.forEach(a)}};if(e.children.forEach(a),r)for(let e of i){let t=By(e,r);t&&(t.userData.of=e.userData.designId,e.parent.add(t))}}var Uy={ids:new Set,only:!1},Wy=(e,t)=>({ids:new Set([...e.ids,...t]),only:e.only}),Gy=(e,t)=>({ids:new Set(e.map(e=>e.id).filter(e=>!t.includes(e))),only:!0});function Ky(e,t){let n=new Set(t.map(e=>e.id)),r=[...e.ids].filter(e=>n.has(e));return r.length===e.ids.size?e:{ids:new Set(r),only:e.only}}var qy=(e,t)=>t.designId===void 0?!e.only:!e.ids.has(t.designId),Jy=(e,t)=>[t.a,t.b].every(t=>`room`in t||!e.ids.has(t.designId));function Yy(e){let t=e.ids.size,n=`${t} shape${t===1?``:`s`} hidden`;return e.only?`Showing only some${t?` · ${n}`:``} · show everything`:t?`${n} · show everything`:null}var Xy=`drag to move it · type how far in: 1/2 Enter · X: off`;function Zy(e,t,n){if(!e.face)return null;let r=e.face.normal.clone().transformDirection(e.object.matrixWorld);r.dot(t)>0&&r.negate();let i=new Lt().setFromObject(e.object),a=[i.min.x,i.max.x].flatMap(e=>[i.min.y,i.max.y].flatMap(t=>[i.min.z,i.max.z].map(n=>r.dot(new U(e,t,n))))),o=r.dot(e.point),s=o-(Math.min(...a)+Math.max(...a))/2,c=e=>Math.round(e*1e4)/1e4+0;return{n:{x:c(r.x),y:c(r.y),z:c(r.z)},d:c(o-Math.max(n,Math.round(s/n)*n)),face:c(o)}}function Qy(e){let t=null,n=``,r={x:60,y:60},i=t=>{let i=e.get();if(!i)return e.show(null);let a=i.face-i.d;e.show({mouse:r,text:`Cut ${e.format(Math.abs(a))} ${a>=0?`in`:`out`} from the face`,sub:t??(n?`${n}▏ Enter`:Xy)})},a=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a};return{down:n=>{t=null;let r=e.get();if(n.button!==0||!r)return;let i=new U(r.n.x,r.n.y,r.n.z),o=e.ray(n).ray,s=o.intersectPlane(new xt(i,-r.d),new U)??i.clone().multiplyScalar(r.d),c=a(o,s,i);c!==null&&(t={x:n.clientX,y:n.clientY,d:r.d,anchor:s,from:c,moved:!1})},move:o=>{r=e.mouse(o);let s=e.get();if(!s)return e.show({mouse:r,text:`Click a face to cut there`});if(t&&(t.moved||Sf(o,t))){t.moved=!0;let r=a(e.ray(o).ray,t.anchor,new U(s.n.x,s.n.y,s.n.z));if(r===null)return;n=``,e.set({...s,d:t.d+Math.round((r-t.from)/e.step)*e.step})}i()},up:(r,a)=>{let o=t?.moved;if(t=null,r.button!==0||o||!a||Sf(r,a))return;let s=e.ray(r),c=fn(s,e.content).find(e=>e.object.visible&&e.face&&!e.object.userData.floor&&!e.object.userData.noCut),l=c?Zy(c,s.ray.direction,e.step):null;l&&(n=``,e.set(l),i())},key:t=>{let r=e.get(),a=t.target;if(!r||t.ctrlKey||t.metaKey||t.altKey||a&&(a.tagName===`INPUT`||a.tagName===`TEXTAREA`||a.isContentEditable))return!1;let o=()=>(t.preventDefault(),t.stopPropagation());if(Mf(t)&&t.key.length===1||/^[0-9./]$/.test(t.key)||n&&/^[ "'\-a-z]$/i.test(t.key)&&t.key.toLowerCase()!==`x`)o(),n+=t.key;else if(n&&t.key===`Backspace`)o(),n=n.slice(0,-1);else if(n&&t.key===`Escape`)o(),n=``;else if(n&&t.key===`Enter`){o();let t=e.read(n);if(!t.ok)return i(t.error),!0;n=``,e.set({...r,d:r.face-t.mm})}else return!1;return i(),!0},reset:()=>{t=null,n=``}}}var $y=16,eb={ArrowRight:`x`,ArrowLeft:`y`,ArrowUp:`z`},tb={x:`red`,y:`green`,z:`blue`},nb={x:`wide`,y:`deep`,z:`tall`},rb=e=>new U(e.x,e.z,e.y);function ib(e){let t=null,n=!1,r=``,i={x:60,y:60},a=null,o=null,s=[],c=()=>e.sketchNow.current&&(e.toolNow.current===`mirror`||e.toolNow.current===`scale`)?e.toolNow.current:null,l=()=>e.selected.current.map(t=>e.designs().find(e=>e.id===t)).filter(e=>!!e),u=()=>{for(let t of s)e.scene.remove(t);s=[]},d=t=>{if(u(),!t)return;let n=new Set(e.selected.current);for(let r of e.content.children.filter(e=>n.has(e.userData.designId))){let n=r.clone();n.traverse(e=>{e.raycast=()=>{},e instanceof W&&(e.material=new dn({color:1929144,transparent:!0,opacity:.4,depthWrite:!1,side:2}))}),n.updateMatrix(),n.matrixAutoUpdate=!1,n.matrix.premultiply(t),e.scene.add(n),s.push(n)}},f=e=>{let t=rb(e.n);return new dt().set(1-2*t.x*t.x,-2*t.x*t.y,-2*t.x*t.z,2*e.d*t.x,-2*t.y*t.x,1-2*t.y*t.y,-2*t.y*t.z,2*e.d*t.y,-2*t.z*t.x,-2*t.z*t.y,1-2*t.z*t.z,2*e.d*t.z,0,0,0,1)},p=(e,t,n)=>{let r=rb(e.corners[kp(t)]),i=new dt().makeRotationY(-e.first.at.angle*Math.PI/180),a=new dt().makeScale(n.fx,n.fz,n.fy);return new dt().makeTranslation(r.x,r.y,r.z).multiply(i).multiply(a).multiply(i.clone().invert()).multiply(new dt().makeTranslation(-r.x,-r.y,-r.z))},m=n=>{if(t){let r=e.spot(n);return r?{n:{x:0,y:0,z:0,[t]:1},d:r[t]}:`Move onto a point`}let r=fn(e.ray(n),e.content).find(e=>e.object.visible&&e.face&&!e.object.userData.floor);if(!r?.face)return`Click a face to mirror across it, or press → ← ↑ and click a point`;let i=r.face.normal.clone().transformDirection(r.object.matrixWorld),a=e=>Math.round(e*1e4)/1e4+0,o={x:a(i.x),y:a(i.z),z:a(i.y)};if(Math.abs(o.z)>.001&&Math.abs(o.z)<.999)return`That face is slanted: pick an upright or level one`;let s=o.x*r.point.x+o.y*r.point.z+o.z*r.point.y;return{n:o,d:Math.round(s*1e4)/1e4}},h=()=>`${n?`Mirrored copy`:`Mirror`} ${t?`across the ${tb[t]} plane`:`across this face`}`,g=()=>`click to do it · Ctrl: ${n?`no copy`:`copy`} · → ← ↑ red, green, blue${t?` · Enter: flip where it stands`:``}`,_=t=>{let r=l();if(!r.length)return;let i=n?pi(e.designs(),r.length):null;e.run({name:`design.mirror`,inputs:{roomId:e.roomNow.current,designIds:r.map(e=>e.id),plane:t,...n?{copy:!0}:{}}}),i&&e.pick(i),k()},v=()=>{let t=c()===`scale`?Op(l()):null;return e.hint(t?{marker:null,guides:[],grips:t.corners.map((t,n)=>({...e.toScreen(rb(t)),on:a?.i===n}))}:null),t},y=(t,n)=>{let r=null,i=xf($y);return t.corners.forEach((t,a)=>{let o=e.toScreen(rb(t)),s=Math.hypot(o.x-n.x,o.y-n.y);s<=i&&(i=s,r=a)}),r},b=(e,t,n)=>{let r=t.clone().sub(e.origin),i=n.dot(e.direction),a=1-i*i;return a<1e-6?null:(i*e.direction.dot(r)-n.dot(r))/a},x=(n,r,i)=>{let a=rb(r.corners[kp(i)]),o=rb(r.corners[i]),s=(e,t)=>t>0?Math.max(Td,Math.round(e*t/Td)*Td)/t:1;if(!t){let t=o.clone().sub(a),i=t.length(),c=i>0?b(e.ray(n).ray,a,t.clone().divideScalar(i)):null;if(c===null)return null;let l=Dp.reduce((e,t)=>r.size[t]>r.size[e]?t:e,`x`),u=Math.min(100,s(c/i,r.size[l]));return{fx:u,fy:u,fz:u}}let c=rb(r.corners[i^(t===`x`?1:t===`y`?2:4)]),l=o.clone().sub(c),u=l.length(),d=u>0?b(e.ray(n).ray,o,l.clone().divideScalar(u)):null;if(d===null)return null;let f=Math.min(100,s((u+d)/u,r.size[t]));return{fx:t===`x`?f:1,fy:t===`y`?f:1,fz:t===`z`?f:1}},S=(n,a,o,s)=>{d(p(n,a,o)),e.show({mouse:i,text:r?`${r}▏ Enter`:Np(o,n.size,e.format),sub:s??(r?Np(o,n.size,e.format):`${t?`${nb[t]} only`:`even`} · → wide ← deep ↑ tall · or type 1.5 or 30\"`)})},C=(t,n,r)=>{(Math.abs(r.fx-1)>1e-9||Math.abs(r.fy-1)>1e-9||Math.abs(r.fz-1)>1e-9)&&e.run({name:`design.scale`,inputs:{roomId:e.roomNow.current,designIds:l().map(e=>e.id),fx:r.fx,fy:r.fy,fz:r.fz,anchor:t.corners[kp(n)]}}),k()},w=()=>a?.i??7,T=t=>{if(t.button!==0||c()!==`scale`||a)return!1;let n=Op(l()),r=n?y(n,e.mouse(t)):null;return r!==null&&(a={i:r,clicked:!1,factors:{fx:1,fy:1,fz:1}}),r!==null},E=t=>{if(i=e.mouse(t),!l().length)return e.show({mouse:i,text:`Click a shape to pick it`});if(c()===`mirror`){let n=m(t);return o=typeof n==`string`?null:n,d(o&&f(o)),e.show(typeof n==`string`?{mouse:i,text:n}:{mouse:i,text:h(),sub:g()})}let n=v();if(!n)return;if(!a)return e.show(r?{mouse:i,text:`${r}▏ Enter`}:y(n,i)===null?null:{mouse:i,text:`Drag this corner`});if(r)return;let s=x(t,n,a.i);s&&(a.factors=s,S(n,a.i,s))},D=(t,n)=>{if(t.button!==0)return;let r=Sf(t,n);if(c()===`scale`&&a){!r&&a.clicked&&t.pointerType===`touch`&&E(t);let e=Op(l());if(e&&(r||a.clicked))return C(e,a.i,a.factors);a.clicked=!0,v()}else if(!r){if(!l().length){let n=fn(e.ray(t),e.content).find(e=>e.object.visible&&e.object.userData.designId);n&&e.pick([n.object.userData.designId])}else if(c()===`mirror`){let n=m(t);if(typeof n==`string`)return e.show({mouse:i,text:n});_(n)}}},O=o=>{let s=c(),u=o.target;if(!s||!l().length||o.metaKey||o.altKey||u&&(u.tagName===`INPUT`||u.tagName===`TEXTAREA`||u.isContentEditable))return!1;let f=()=>(o.preventDefault(),o.stopPropagation(),!0);if(o.key===`Control`)return s===`mirror`&&(n=!n,e.show({mouse:i,text:h(),sub:g()}),f());if(o.ctrlKey)return!1;if(eb[o.key])return t=t===eb[o.key]?null:eb[o.key],s===`mirror`?(d(null),e.show({mouse:i,text:t?h():`Click a face to mirror across it`,sub:g()})):e.show({mouse:i,text:t?`${nb[t]} only`:`even`,sub:`drag a corner, or type 1.5 or 30" and Enter`}),f();if(o.key===`Escape`&&(t||r||a))return k(),v(),f();if(s===`mirror`){if(o.key!==`Enter`||!t)return!1;let e=Ap(l(),t);return e&&_(e),f()}if(Mf(o)&&/^[a-z0-9_.(]$/i.test(o.key)||/^[0-9.]$/.test(o.key)||r&&o.key.length===1&&/[a-z0-9 .,/"'%+\-*()_]/i.test(o.key)||!r&&o.key===`,`)r+=o.key;else if(r&&o.key===`Backspace`)r=r.slice(0,-1);else if(r&&o.key===`Enter`){let n=Op(l());if(!n)return f();let a=jp(r,n.size,t,e.read);return a.ok?(r=``,C(n,w(),a),f()):(e.show({mouse:i,text:`${r}▏`,sub:a.error}),f())}else return!1;let p=Op(l());if(p){let n=r?jp(r,p.size,t,e.read):null;n?.ok?S(p,w(),n):(d(null),e.show(r?{mouse:i,text:`${r}▏ Enter`,sub:`a factor (1.5) or a size (30")`}:null))}return f()},k=()=>{t=null,n=!1,r=``,a=null,o=null,u(),e.show(null),e.hint(null)};return{active:()=>!!c(),down:T,move:E,up:D,key:O,reset:k,grips:()=>void(c()===`scale`&&v())}}var ab={light:16250353,dark:1777444},ob={wallThickness:114.3,counterThickness:38.1,counterOverhang:25.4,openSpace:3657.6};function sb(e,t,n){let r=Math.hypot(n.x,n.z)||1;for(let i of e){let e=(t.x-i.start.x)*i.inward.x+(t.z-i.start.y)*i.inward.y>0,a=(n.x*i.inward.x+n.z*i.inward.y)/r<cb;i.obj.visible=e&&a}}var cb=.25,lb={"cabinet-box":15258541,"face-frame":13212771,door:15921386,"drawer-front":15921386,"drawer-box":14864294,filler:13212771,trim:14203273,"toe-kick":5982777,hood:15921386,appliance:12172995,wall:16052716,counter:9080724,floor:13352873,"shape-soffit":15131096,"shape-beam":11109466,"shape-pipe":12088115,"shape-other":10470368,design:14469284},ub=304.8,db=609.6;function fb(e,t,n,r,i){let a=e.getAttribute(`uv`),o=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++){let[t,n]=o[e],r=t>n,s=i!==void 0&&e===4;for(let o=0;o<4;o++){let c=e*4+o,l=a.getX(c)*t,u=a.getY(c)*n;s?a.setXY(c,(i.u+(i.flip?-l:l))/ub,(i.v+u)/db):r?a.setXY(c,u/ub,l/db):a.setXY(c,l/ub,u/db)}}return a.needsUpdate=!0,e}var pb=`cabinetcad:redraw`,mb=new Map;function hb(e){let t=mb.get(e.name);if(t)return t;let n=new wn().load(`./wood/${e.file}`,()=>window.dispatchEvent(new Event(pb)));return n.colorSpace=Ut,n.wrapS=n.wrapT=Bt,n.anisotropy=8,n.repeat.set(ub/e.size,db/e.size),n.center.set(.5,.5),e.grain===`across`&&(n.rotation=Math.PI/2),mb.set(e.name,n),n}function gb(e){let t=[];for(let[n,r,i,a]of On(e.map(e=>({x:e.s,y:e.t,z:e.z}))))for(let o of[n,r,i,n,i,a])t.push(e[o].s,e[o].z,e[o].t);let n=new zt;return n.setAttribute(`position`,new rt(t,3)),n.computeVertexNormals(),n}function _b(e,t,n,r){let i=e.s1-e.s0,a=e.z1-e.z0,o=e.t1-e.t0;if(e.corners){let r=new W(gb(e.corners),t),i=new st;return i.position.set(e.start.x,0,e.start.y),i.rotation.y=Math.atan2(-e.dir.y,e.dir.x),i.add(r),n&&i.add(new mt(new Cn(r.geometry,20),n)),i}let s=new W(fb(new en(i,a,o),i,a,o,r),t),c=new st;if(c.position.set(e.start.x,0,e.start.y),c.rotation.y=Math.atan2(-e.dir.y,e.dir.x),s.position.set(e.s0+i/2,e.z0+a/2,e.t0+o/2),c.add(s),n){let e=new mt(new Cn(s.geometry),n);e.position.copy(s.position),c.add(e)}return c}function vb(e,t,n){let r=e.build?t?.get(e.build.materialId):void 0,i=r?c_(r.id,r.name):null,a=i&&!e.finish?.paint?u_(i,r.id,r.thickness).edge:void 0;return a?P_(a,n.detail):null}function yb(e,t,n,r){let i=e.geometry,{width:a,height:o,depth:s}=i.parameters;fb(i,a,o,s);let c=a<=o&&a<=s?0:o<=s?1:2,l=Wg(i,[a,o,s],{thin:c,edges:r});if(e.material=r?l.map(e=>e===`edge`?n:t):[0,1,2].flatMap(e=>[e===c?t:n,e===c?t:n]),!r){i.clearGroups();for(let e=0;e<6;e++)i.addGroup(e*6,6,e)}}var bb=10,xb={frames:0,moves:0};function Sb(t){let r=(0,Y.useRef)(null),[o,u]=(0,Y.useState)(0),[d,p]=(0,Y.useState)(D);(0,Y.useEffect)(()=>{let e=()=>p(D());return window.addEventListener(w,e),()=>window.removeEventListener(w,e)},[]);let[h,g]=(0,Y.useState)(0);(0,Y.useEffect)(()=>{let e=()=>{N_(),g(e=>e+1)};return window.addEventListener(O,e),()=>window.removeEventListener(O,e)},[]);let[v,b]=(0,Y.useState)(null),[x,C]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{v&&C(null)},[v]);let E=(0,Y.useRef)(b);E.current=b;let k=(0,Y.useRef)(null),A=(0,Y.useRef)(v);A.current=v,k.current=v?.designId??null;let[j,N]=(0,Y.useState)(null),ie=(0,Y.useRef)(null),ae=(0,Y.useRef)(()=>{});ie.current=j;let[se,ce]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{v&&N(null)},[v]);let[ue,fe]=(0,Y.useState)([]),[pe,me]=(0,Y.useState)(null),he=t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[],P=Ie(he,v?.designId??null,ue,pe),_e=(0,Y.useRef)([]);_e.current=P;let ve=(0,Y.useRef)(null);ve.current=pe;let ye=(0,Y.useRef)(fe),xe=(0,Y.useRef)(me);(0,Y.useEffect)(()=>{pe&&(!v||he.find(e=>e.id===v.designId)?.group!==pe)&&me(null)},[v?.designId,v===null]);let[I,Ce]=(0,Y.useState)(Uy),Te=(0,Y.useRef)(I);Te.current=I;let[Ee,De]=(0,Y.useState)(()=>new Set),Oe=e=>De(t=>{let n=e.every(e=>t.has(e)),r=new Set(t);for(let t of e)n?r.delete(t):r.add(t);return r});(0,Y.useEffect)(()=>Ce(e=>Ky(e,he)),[he.map(e=>e.id).join()]),(0,Y.useEffect)(()=>{let e=Ne.current;if(!e)return;let t=he.find(t=>t.id===e.designId);$h(e,t)?(ze.current=!0,Ne.current=Gh(e,t)):Be.current&&$h(Be.current,t)?(Ne.current=Be.current,Be.current=null,Re.current()):ze.current&&Le.current()},[he]),(0,Y.useEffect)(()=>Ce(Uy),[t.roomId,t.sketch]);let[L,Ae]=(0,Y.useState)(null),Ne=(0,Y.useRef)(null),Pe=(0,Y.useRef)(()=>{}),Le=(0,Y.useRef)(()=>{}),Re=(0,Y.useRef)(()=>{}),ze=(0,Y.useRef)(!1),Be=(0,Y.useRef)(null),Ve=(0,Y.useRef)(null);Ve.current=L;let He=e=>{e&&Ne.current&&Le.current(),Ve.current=e,Ae(e)},B=(0,Y.useRef)(le(be(),Me())),[Ke,qe]=(0,Y.useState)(!1),Ye=(0,Y.useRef)(!1);Ye.current=Ke;let Ze=(0,Y.useRef)(()=>{});(0,Y.useEffect)(()=>{t.toolAsk&&t.sketch&&(Ze.current(t.toolAsk),t.onToolAsked?.())},[t.toolAsk,t.sketch]);let[Qe,et]=(0,Y.useState)(()=>le(be(),Me())),[tt,nt]=(0,Y.useState)(!0),[rt,it]=(0,Y.useState)(0),[at,ct]=(0,Y.useState)(!1),ut=(e,n)=>{let r=(t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[]).filter(e=>n.includes(e.id));if(!r.length)return;let i=ai(t.job,r,e),a=q.current;a&&Hy(a.content,null),Lv(i,(a?yv(a,n):void 0)??vv(i.designs)),a&&Hy(a.content,Tn.current),ct(!0)},[ft]=(0,Y.useState)(()=>typeof window<`u`&&!!window.matchMedia?.(`(pointer: coarse)`).matches),H=ne(m);(0,Y.useEffect)(()=>{if(!(H&&t.sketch))return;let e=r.current?.parentElement;if(!e)return;let n=()=>e.style.setProperty(`--sketch-top`,`${Math.max(0,Math.round(e.getBoundingClientRect().top+window.scrollY))}px`);n(),window.addEventListener(`resize`,n);let i=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return i?.observe(document.body),()=>{window.removeEventListener(`resize`,n),i?.disconnect(),e.style.removeProperty(`--sketch-top`)}},[H,t.sketch]);let pt=(0,Y.useRef)(!1),_t=(0,Y.useRef)(null),[yt,St]=(0,Y.useState)(null),[wt,Et]=(0,Y.useState)(null);(0,Y.useEffect)(()=>{Et(e=>e&&e!==v?.designId?null:e)},[v?.designId]),xd(r,!!t.sketch);let Dt=(0,Y.useRef)(St);Dt.current=St,(0,Y.useEffect)(()=>{if(!yt)return;let e=()=>St(null);return window.addEventListener(`pointerdown`,e),()=>window.removeEventListener(`pointerdown`,e)},[yt]);let G=(0,Y.useRef)(!1);G.current=!!t.sketch;let kt=(0,Y.useRef)(null),[jt]=(0,Y.useState)(()=>sf(null)),Mt=(0,Y.useRef)(()=>{}),Pt=jt.set,Ft=(0,Y.useRef)(()=>{}),Bt=(0,Y.useRef)(t.job);Bt.current=t.job;let Vt=(0,Y.useRef)(t.run);Vt.current=t.run;let Ht=(0,Y.useRef)(t.roomId);Ht.current=t.roomId;let Ut=()=>Bt.current.rooms?.find(e=>e.id===Ht.current)?.flats??[],Gt=(0,Y.useRef)(null),Kt=(0,Y.useRef)(C),Yt=(0,Y.useRef)(new Set),Xt=(0,Y.useRef)(()=>null);Xt.current=e=>{if(!t.run)return null;let n=Ut(),{shape:r,rect:i,on:a}=Rh(e),o=e.flatId??gi([...n,...[...Yt.current].map(e=>({id:e}))]),s=n.find(e=>e.id===o);return s&&s.shape===r&&JSON.stringify(s.rect)===JSON.stringify(i)&&di(s,a)||(Yt.current.add(o),t.run({name:`flat.add`,inputs:{roomId:t.roomId,id:o,shape:r,rect:i,on:a}})),o};let Zt=(0,Y.useRef)(()=>null);Zt.current=(e,t)=>{let n=e.kind===`floor`?e.stand?{kind:`floor`,stand:e.stand}:{kind:`floor`}:{kind:`face`,designId:e.designId,face:{axis:e.face.axis,side:e.face.side,at:e.face.at,rect:e.face.rect}};return[...Ut()].reverse().find(e=>di(e,n)&&ui(e,t))??null};let Qt=(0,Y.useRef)(null),$t=e=>{let n=Qt.current;Qt.current=null,t.run?.(n?{...e,inputs:{...e.inputs,flatId:n}}:e),n&&C(e=>e===n?null:e)},en=(0,Y.useRef)(new Map),tn=(0,Y.useRef)(()=>{}),nn=(0,Y.useRef)(()=>{}),rn=(0,Y.useRef)([]),on=(0,Y.useMemo)(()=>si(t.materials),[t.materials]);rn.current=on;let sn=(0,Y.useRef)(()=>{}),cn=(0,Y.useRef)(()=>{}),ln=(0,Y.useRef)(sf(null)).current,K=ln.set,mn=(0,Y.useRef)(`in`);mn.current=t.inputUnit??`in`;let gn=(0,Y.useRef)(void 0);gn.current=t.display;let[_n,vn]=(0,Y.useState)(!1),[yn,bn]=(0,Y.useState)(!1);(0,Y.useEffect)(()=>{let e=!0;return Ur().then(()=>e&&vn(!0),()=>e&&bn(!0)),()=>{e=!1}},[]);let[xn,Sn]=(0,Y.useState)(0),[wn]=(0,Y.useState)(()=>Dy()),Tn=(0,Y.useRef)(null),En=(0,Y.useRef)(fg()),Dn=(0,Y.useRef)(new Map),On=(0,Y.useRef)([]),kn=(0,Y.useRef)(pg()).current,[An,jn]=(0,Y.useState)(!1),Mn=(0,Y.useRef)(e=>{Tn.current=e,jn(!!e),q.current&&Hy(q.current.content,e)}),Nn=(0,Y.useRef)(()=>{}),[Pn,Fn]=(0,Y.useState)(null),q=(0,Y.useRef)(null),zn=(0,Y.useRef)(t.onSelectCabinet);zn.current=t.onSelectCabinet;let Bn=(0,Y.useRef)(t.onOpenCabinet);Bn.current=t.onOpenCabinet;let Vn=(0,Y.useRef)(null),Hn=(0,Y.useRef)(!!t.hidden);(0,Y.useEffect)(()=>{let e=r.current,t=new pn({antialias:!0,powerPreference:`high-performance`}),n=ju();n&&(t.shadowMap.enabled=!0,t.shadowMap.type=2,t.shadowMap.autoUpdate=!1);let o=()=>{t.setClearColor(getComputedStyle(document.documentElement).getPropertyValue(`--view-back`).trim()||ab[D()]),q.current?.invalidate()};o(),window.addEventListener(w,o),t.localClippingEnabled=!0,e.appendChild(t.domElement),t.domElement.addEventListener(`webglcontextrestored`,()=>{Hu(t),g(e=>e+1)});let u=new un,{sky:d,sun:p,fill:m}=Mu(n);u.add(d,p,p.target,m);let h=new At(45,1,50,1e5),v=new Nt(h,t.domElement);v.enableDamping=!0,v.mouseButtons=an(!1),v.zoomToCursor=!0,v.zoomSpeed=Qm,v.touches={ONE:It.ROTATE,TWO:It.DOLLY_PAN};let y=new st;u.add(y);let b=hn({camera:h,controls:v,el:t.domElement,content:y,work:()=>Qu(y,G.current)?.box??null}),x=dg(()=>performance.now()),C=!1,O=T(),j=0,ne=!1,se=!1,le=!1,ue=0,fe=l(),pe=()=>{let e=te({quality:O,rich:n,device:window.devicePixelRatio,moving:le,step:j,sharpMoving:ne});t.getPixelRatio()!==e&&t.setPixelRatio(e);let r=we({quality:O,rich:n,step:j});t.shadowMap.enabled!==r&&(t.shadowMap.enabled=r,u.traverse(e=>{if(e instanceof W)for(let t of[e.material].flat())t.needsUpdate=!0}),x.changed()),z.invalidate()},me=()=>{window.clearTimeout(ue),le||(le=!0,pe())},he=()=>{window.clearTimeout(ue),ue=window.setTimeout(()=>{le=!1;let e=j;O===`auto`&&({step:j,sharp:ne,gaveUp:se}=Ue({step:j,sharp:ne,gaveUp:se},fe.verdict())),j>e&&(a.said||(a.said=!0,np.set(ee),window.setTimeout(()=>np.get()===`Drawing simplified to keep up · View › Drawing quality`&&np.set(null),8e3))),pe()},220)},P=()=>{O=T(),j=0,ne=!1,se=!1,pe()};window.addEventListener(Ge,P);let ge=Se(),be=0,F=document.createElement(`div`);F.className=`speed-meter`,F.setAttribute(`aria-hidden`,`true`),F.hidden=!ge,e.appendChild(F);let I=-1/0,Ce={calls:0,triangles:0,lines:0,width:0,height:0,shaders:0,built:0,resized:!1,moving:[]},Ee=[],De=new ot,Oe=``,L=()=>`${j?`${O} (stepped down ${j})`:O}${ne?` · sharp while moving`:``}`,Ae=()=>({frameMs:[...fe.frames()],moveMs:be,pieces:nt,pixelRatio:t.getPixelRatio(),quality:L(),draw:{...Ce,moving:[...Ee]}}),je=0,Me=()=>{window.clearTimeout(je),je=0;let e=Ae();window.__sketchStats=e,F.replaceChildren(...vg(e,mg,Ce.width?e.draw:null).map(e=>{let t=document.createElement(`div`);return t.textContent=e,t})),I=performance.now()},Fe=!1,Ie=()=>{ge=Se(),F.hidden=!ge,ge&&(Me(),Fe=!0),z.invalidate()},ze=e=>{c(e)&&(e.preventDefault(),S())};window.addEventListener(s,Ie),window.addEventListener(`keydown`,ze);let z=lg(()=>{fe.drawn(le);let e=v.update();q.current&&sb(q.current.faces,{x:h.position.x,z:h.position.z},{x:v.target.x-h.position.x,z:v.target.z-h.position.z}),t.shadowMap.enabled&&x.take()&&(t.shadowMap.needsUpdate=!0);let n=t.info.programs?.length??0;t.getDrawingBufferSize(De);let r=`${De.x}×${De.y}`,i=performance.now();t.render(u,h),mg.draw=performance.now()-i,xb.frames++;let a=t.info;if(Object.assign(Ce,{calls:a.render.calls,triangles:a.render.triangles,lines:a.render.lines,width:De.x,height:De.y,shaders:a.programs?.length??0,built:Math.max(0,(a.programs?.length??0)-n),resized:Oe!==``&&r!==Oe}),Oe=r,le&&(Ee.push(mg.draw),Ee.length>120&&Ee.shift()),ge){let e=performance.now()-I;Fe||e>250?(Me(),Fe=!1):je||=window.setTimeout(Me,250-e)}return e},e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e)),Ke=$f(),V=new Ot({color:1929144,transparent:!0,opacity:.2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),qe=new W(new zt,V);qe.visible=!1,qe.raycast=()=>{},qe.userData.noCut=!0,u.add(qe);let Je=yg(t,u,h),Xe=null,Qe=null,et=(e,t)=>{if(e!==Xe){if(Qe&&u.remove(Qe),Qe=null,Xe=e,e){Qe=new st,Qe.userData.noCut=!0;for(let t of y.children)t.userData.designId===e&&(t.updateMatrixWorld(!0),t.traverse(e=>{if(!(e instanceof W)||!e.visible)return;let t=new W(e.geometry,V);t.matrixAutoUpdate=!1,t.matrix.copy(e.matrixWorld),t.raycast=()=>{},Qe.add(t)}));u.add(Qe)}z.invalidate()}let n=e?Wt().find(t=>t.id===e):null,r=t??Ke.place(),i=ep.get();if(!n)return void(i&&ep.set(null));i&&i.name===n.name&&i.index===r.index&&i.count===r.count||ep.set({name:n.name,index:r.index,count:r.count})},tt=[],nt=0,rt=e=>Qf(fn(H(e),y).filter(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.object.userData.designId&&e.face)),it=new W(new $e(2400,2400),new Ot({color:1929144,transparent:!0,opacity:.08,side:2,depthWrite:!1}));it.visible=!1,it.raycast=()=>{},it.userData.noCut=!0,u.add(it);let at=e=>{e?(it.visible=!0,it.rotation.set(0,e.axis===`x`?Math.PI/2:0,0),e.axis===`y`?it.position.set(e.across,1200,e.at):it.position.set(e.at,1200,e.across),z.invalidate()):it.visible&&(it.visible=!1,z.invalidate())};Mt.current=at,q.current={renderer:t,scene:u,camera:h,controls:v,content:y,framed:null,faces:[],sun:p,invalidate:z.invalidate,shadowsChanged:x.changed,clearHover:()=>et(null),pickables:()=>{Je.soon(),tt=Jt(y),nt=new Set(tt.map(e=>e.mesh.userData.designId??e.mesh.userData.cabinetId).filter(Boolean)).size}},pe(),v.addEventListener(`start`,()=>(C=!0,me())),v.addEventListener(`end`,()=>(C=!1,he())),v.addEventListener(`change`,z.invalidate),window.addEventListener(pb,z.invalidate);let ct=()=>{let n=e.clientWidth||400,r=e.clientHeight||300;t.setSize(n,r,!1),t.domElement.style.width=`100%`,t.domElement.style.height=`100%`,h.aspect=n/r,h.updateProjectionMatrix(),z.invalidate()},lt=new ResizeObserver(ct);lt.observe(e),ct();let ut=Dm({renderer:t,camera:h,content:y,jobNow:Bt,roomNow:Ht,sketchNow:G,unitNow:mn,setHint:Pt,formatNow:gn}),{cabinetAt:dt,rayAt:H,pointOn:mt,toWorld:ht,toScreen:yt,featuresOf:bt,inRoom:St,snapSpot:Ct,targetAt:wt,readLen:Tt,fmt:Et}=ut,kt=null,Ut=null,Wt=()=>Bt.current.rooms?.find(e=>e.id===Ht.current)?.designs??[],qt=e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},Yt=(e,t,n)=>{let r=new Lt;for(let t of y.children)t.userData.designId===e&&r.expandByObject(t);return!r.isEmpty()&&[r.min.x,r.max.x].every(e=>[r.min.y,r.max.y].every(i=>[r.min.z,r.max.z].every(r=>{let a=yt(new U(e,i,r));return a.x>=Math.min(t.x,n.x)&&a.x<=Math.max(t.x,n.x)&&a.y>=Math.min(t.y,n.y)&&a.y<=Math.max(t.y,n.y)})))},Qt=null,$t=e=>{e.preventDefault();let t=Qt&&Math.hypot(e.clientX-Qt.x,e.clientY-Qt.y)>4;if(Qt=null,t||!Vt.current)return;vf.on&&(on.take(),Gn(),sr()&&or());let n=fn(H(e),y).find(e=>e.object.visible&&e.object.userData.designId);if(!n)return;let r=n.object.userData.designId;E.current({designId:r,face:n.face?dm(n):null}),Dt.current({designId:r,x:e.clientX,y:e.clientY})},on=Nf(),ln=t=>{let n=_t.current;if(!n)return;if(!t)return void(n.hidden=!0);let r=e.getBoundingClientRect();n.style.left=`${t.clientX-r.left}px`,n.style.top=`${t.clientY-r.top}px`,n.hidden=!1},dn=Yv(),_n=Xv(),vn=e=>{if(!Vt.current)return!1;let t=fn(H(e),y).find(e=>e.object.visible&&e.object.userData.designId);if(!t)return!1;Gn(),sr()&&or(),sn.current();let n=t.object.userData.designId;return E.current({designId:n,face:t.face?dm(t):null}),Dt.current({designId:n,x:e.clientX,y:e.clientY}),!0},yn=R(),bn=e=>{if(Re.current(),yf(e),e.pointerType===`touch`&&dn.down(e.pointerId,e.clientX,e.clientY),e.pointerType===`touch`&&yn.down(e.pointerId)===`pinch`)on.cancel(),kt=null,Gn(),Ve.current&&!Ve.current.b&&He(null),ln(null),sr()&&or(),J.active()&&(J.reset(),J.grips());else{if(e.pointerType===`touch`&&e.isPrimary&&(on.down(e,()=>(ln(null),vn({clientX:e.clientX,clientY:e.clientY}))),ln(e)),e.button===2&&(Qt={x:e.clientX,y:e.clientY}),kt={x:e.clientX,y:e.clientY},e.button===0&&e.pointerType!==`touch`&&G.current&&B.current===`select`){let t=wt(H(e));t!==`blocked`&&t!==`curved`&&t.kind===`floor`&&(Ut=qt(e),v.enabled=!1)}if(e.button===0&&Yn()&&!sr()&&qn.down(e))return void(v.enabled=!1);e.button===0&&tr()&&!sr()&&nr(e),lr()&&(Tn.current&&on.cancel(),cr.down(e)),J.active()&&J.down(e)&&on.cancel(),Kn(e),In(e)}},xn=()=>G.current&&B.current===`tape`,Sn=wg({spot:Ct,mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},show:(e,t)=>{if(K(t),!e)return void(t||Pt(null));Pt(Ym(e,e=>yt(new U(e.x,e.z,e.y))))},sight:e=>({origin:St(H(e).ray.origin),dir:St(H(e).ray.direction)}),steps:()=>i(Bt.current),read:e=>Tt(e),format:e=>Et(e),run:e=>Vt.current?.(e),roomId:()=>Ht.current}),Cn=sy({spot:Ct,ray:e=>{let t=H(e).ray;return{origin:St(t.origin),dir:St(t.direction),look:St(h.getWorldDirection(new U))}},mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},show:(e,t)=>{K(t),ce(e),t||Pt(null)},format:e=>Et(e),run:e=>Vt.current?.(e),roomId:()=>Ht.current}),wn=()=>G.current&&B.current===`dim`,kn=yy({spot:e=>{let n=H(e),r=wt(n);if(r===`curved`||r===`blocked`||r.kind!==`face`)return null;let i=mt(n,r),a=bt(r),o=i?ht(r,i):null;if(!i||!o||!a)return null;let s=t.domElement.getBoundingClientRect(),c=2*h.position.distanceTo(o)*Math.tan(h.fov/2*Math.PI/180)/Math.max(1,s.height);return{designId:r.designId,axis:r.face.axis,side:r.face.side,at:r.face.at,loop:py(a.segments),mouseAt:i,near:xf(14)*c}},mouse:e=>{let n=t.domElement.getBoundingClientRect();return{x:e.clientX-n.left,y:e.clientY-n.top}},designs:()=>Bt.current.rooms?.find(e=>e.id===Ht.current)?.designs??[],show:(e,t)=>{if(K(t),!e)return void Pt(null);let n=Bt.current.rooms?.find(e=>e.id===Ht.current)?.designs?.find(t=>t.id===e.designId),r=kr(e.pts,e.closed).map(t=>{let r=Jn(e.axis,e.at,t),i=n?vr(n,r):r;return yt(new U(i.x,i.z,i.y))});Pt({marker:null,guides:[],path:{pts:r,rubber:null,closed:e.closed}})},read:e=>Tt(e),run:e=>Vt.current?.(e),roomId:()=>Ht.current,giveBack:(e,t)=>{Ze.current(e.shape===`circle`?`circle`:e.shape===`line`?`line`:`rect`),He({...e,typing:t})}});ae.current=e=>kn.start(e);let An=()=>G.current&&B.current===`follow`,jn=()=>G.current&&B.current===`board`,Pn=Hf({spot:e=>{let t=Ct(e);if(!t)return null;let n=fn(H(e),y).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&e.face);if(!n||n.object.userData.floor)return{at:t.at,face:`floor`};if(!n.object.userData.designId||!t.plane)return{at:t.at,face:null};let r=n.face.normal.clone().transformDirection(n.object.matrixWorld),i={x:r.x,y:r.z,z:r.y},a=[`x`,`y`,`z`].find(e=>Math.abs(Math.abs(i[e])-1)<1e-4);return{at:t.at,face:a?{normal:a,side:i[a]>0?1:-1}:null}},onFlat:(e,t,n)=>{let r=n===`x`?new U(1,0,0):n===`y`?new U(0,0,1):new U(0,1,0),i=new xt().setFromNormalAndCoplanarPoint(r,new U(t.x,t.z,t.y)),a=H(e).ray.intersectPlane(i,new U);return a?St(a):null},mouse:qt,show:(e,t)=>{if(K(t),!e)return;let n=e.map(e=>yt(new U(e.x,e.z,e.y)));Pt({...jt.get()??{marker:null,guides:[]},path:{pts:n,rubber:null,closed:!0}})},read:e=>Tt(e),format:e=>Et(e),run:e=>Vt.current?.(e),roomId:()=>Ht.current,stock:()=>Ff(rn.current,Pf.get()),plane:()=>uf.get()});nn.current=()=>(Sn.reset(),Cn.reset(),kn.reset(),Pn.reset(),Xn.reset());let{drawing:Fn,drawDown:In,drawMove:Ln,drawUp:Rn,drawKey:Un,lineHint:Wn,cancelPress:Gn,selectDown:Kn}=Uh(ut,{renderer:t,camera:h,content:y,toolNow:B,sketchNow:G,draftNow:Ve,finishNow:Ft,pickTool:Ze,pickRef:E,putDraft:He,setHint:Pt,setCarryInfo:K,coarse:ft,holdView:e=>void(v.enabled=!e),showPlane:at,pickedNow:A,keepFlat:Xt,flatAt:Zt,pickedFlat:Gt}),qn=bg({under:e=>{let t=wt(H(e));if(t===`blocked`||t===`curved`)return null;let n=mt(H(e),t);return n?{target:t,q:n}:null},pointOn:(e,t)=>mt(H(e),t),flatAt:(e,t)=>Zt.current(e,t),objectOf:e=>en.current.get(e)??null,run:e=>Vt.current?.(e),roomId:()=>Ht.current,redraw:()=>z.invalidate()}),Yn=()=>G.current&&B.current===`move`,Xn=Xf(ut,{renderer:t,sketchNow:G,toolNow:B,runNow:Vt,roomNow:Ht,pickRef:E,setHint:Pt,setCarryInfo:K}),{edging:Zn,edgeMove:Qn,edgeClick:$n,edgeKey:er}=Im(ut,{renderer:t,camera:h,sketchNow:G,toolNow:B,runNow:Vt,roomNow:Ht,pickRef:E,setHint:Pt,setCarryInfo:K}),{moving:tr,startCarry:nr,carryMove:rr,carryKey:ir,release:ar,endCarry:or,current:sr}=Zm(ut,{chosenUnder:()=>Xe,renderer:t,scene:u,content:y,jobNow:Bt,roomNow:Ht,sketchNow:G,toolNow:B,runNow:Vt,selectedNow:_e,insideNow:ve,setPickMany:ye,pickRef:E,dropCarry:tn,designsNow:Wt,setHint:Pt,setCarryInfo:K}),cr=Qy({ray:e=>H(e),mouse:qt,content:y,get:()=>Tn.current,set:e=>Mn.current(e),show:e=>K(e),read:e=>Tt(e),format:e=>Et(e),step:Td}),lr=()=>G.current&&B.current===`section`;Nn.current=cr.reset;let J=ib({ray:e=>H(e),mouse:qt,toScreen:yt,spot:e=>Ct(e)?.at??null,scene:u,content:y,toolNow:B,sketchNow:G,roomNow:Ht,designs:Wt,selected:_e,pick:e=>{_e.current=e,ye.current(e.length>1?e:[]),E.current(e.length?{designId:e[0],face:null}:null)},run:e=>Vt.current?.(e),read:e=>Tt(e),format:e=>Et(e),hint:Pt,show:e=>K(e)});sn.current=J.reset,cn.current=J.grips;let ur=e=>{yf(e),e.pointerType===`touch`&&yn.pinching()||on.move(e),e.pointerType===`touch`&&(dn.move(e.pointerId,e.clientX,e.clientY),on.pending()||ln(null)),(e.buttons||Fn()||tr()||lr()||J.active()||Zn()||xn()||wn()||An()||Ut)&&z.invalidate(),e.buttons&&tr()&&me(),e.buttons&&!C&&x.dragged(),Er.push(e)},dr=e=>{xb.moves++;let t=performance.now();mg.hover=0;try{fr(e)}finally{be=Math.round((performance.now()-t)*1e3)/1e3,mg.snap=Math.max(0,be-mg.hover)}},fr=e=>{if(!(e.pointerType===`touch`&&yn.pinching())&&(!C||!e.buttons||Fn()||tr())){if(G.current&&e.pointerType===`mouse`&&!e.buttons&&!Ve.current&&!sr()&&Zf.has(B.current)){let t=performance.now(),n=rt(e);Ke.over(e.clientX,e.clientY,n.map(e=>e.id)),et(Ke.chosen()),mg.hover=performance.now()-t}else Xe&&(e.buttons===0||!Zf.has(B.current))&&et(null);if(Ut){let t=qt(e);Pt({marker:null,guides:[],path:{pts:[Ut,{x:t.x,y:Ut.y},t,{x:Ut.x,y:t.y}],rubber:null,closed:!0}})}else{if(lr())return cr.move(e);if(J.active())return J.move(e);if(xn())return Sn.move(e);if(jn())return Pn.move(e);if(Xn.angling())return Xn.move(e);if(wn())return Cn.move(e);if(An())return kn.move(e);if(Zn()&&Qn(e),hr(qt(e)),qn.holding())return qn.move(e);if(tr())return rr(e);Fn()&&Ln(e)}}},pr=e=>{e.pointerType===`mouse`&&et(null),e.pointerType!==`touch`&&Pt(null)},{freeKey:mr,mouseAt:hr,mouse:gr}=Mh({camera:h,controls:v,content:y,sketchNow:G,toolNow:B,draftNow:Ve,runNow:Vt,unitNow:mn,pickTool:Ze,carried:sr,setCarryInfo:K}),_r=``,yr=null,br=e=>{let t=Ne.current;if(_r||e)return K({mouse:gr(),text:`${_r}▏ Enter`,sub:e??(t?og(t):``)});K(null)};Pe.current=()=>{let e=Ne.current;e&&(_r=``,yr=e,K({mouse:gr(),text:cg(e,ut.fmt),sub:og(e)}))},Le.current=()=>{let e=!!Ne.current||!!_r;Ne.current=null,yr=null,Be.current=null,_r=``,e&&K(null)},Re.current=()=>{Ne.current&&!_r&&K(null)};let xr=e=>{let t=Ne.current;if(!t||!G.current||Ve.current||sr()||e.ctrlKey||e.metaKey||e.altKey)return!1;let n=e.target;if(n&&(n.tagName===`INPUT`||n.tagName===`TEXTAREA`||n.isContentEditable))return!1;if(yr!==t&&(yr=t,_r=``),k.current!==t.designId||!$h(t,ut.designNow(t.designId))){let n=Be.current;return n&&k.current===t.designId&&$h(n,ut.designNow(t.designId))?(Ne.current=n,yr=n,Be.current=null,xr(e)):(Le.current(),!1)}let r=()=>(e.preventDefault(),e.stopPropagation(),!0);if(_r&&e.key===`Escape`)return _r=``,br(),r();if(_r&&e.key===`Backspace`)return _r=_r.slice(0,-1),br(),r();if(_r&&e.key===`Delete`)return r();if(_r&&e.key===`Enter`){let e=/⌀|dia(?![a-z_])|^\s*d(?=\s*[\d.(])/i.test(_r),n=_r.replace(/⌀|dia(?![a-z_])|^\s*d(?=\s*[\d.(])/gi,``),i=ut.partsSoFar(n);if(!i.length||i.some(e=>e===null))return br(`That isn't a size: 24,24,24`),r();let a=ut.splitTop(n).map(e=>{let t=ut.readLen(e);return t.ok?t.expr:void 0}),o=t.kind===`piece`?ut.designNow(t.hostId):void 0,s=ut.designNow(t.designId)?.steps??[],c=t.kind===`push`?Qh(t,s):t,l=ag(c,{sizes:i,across:e,names:a,unit:mn.current},o);return typeof l==`string`?(br(l),r()):(Vt.current?.({name:`design.setStep`,inputs:{roomId:Ht.current,designId:l.designId,...l.inputs,...c.kind===`push`?{step:Zh(c,s)}:{}}}),Be.current=c,Ne.current={...l.next,sits:void 0},Pe.current(),r())}let i=t.kind===`round`||(t.kind===`piece`||t.kind===`push`)&&t.round;return sg(e.key,_r,(Bt.current.sizes??[]).map(e=>e.name),i)?(_r+=e.key,br(),r()):(_r||Re.current(),!1)},Sr=!1;t.domElement.addEventListener(`pointerenter`,()=>Sr=!0),t.domElement.addEventListener(`pointerleave`,()=>Sr=!1);let Cr=e=>{if(G.current&&!Hn.current&&(e.ctrlKey||e.metaKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()===`a`){let t=e.target;if((!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&t.tagName!==`SELECT`&&!t.isContentEditable)&&!Ve.current&&!document.querySelector(`.modal-back, .command-back`)){e.preventDefault(),e.stopPropagation();let t=re(Wt(),ve.current,Te.current.ids);ye.current(t),E.current(t.length?{designId:t[0],face:null}:null);return}}if(e.key===`Tab`&&Sr&&G.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&Zf.has(B.current)&&!Ve.current&&Ke.place().count>1){e.preventDefault(),e.stopPropagation();let t=Ke.chosen();Ke.next(),et(Ke.chosen()),B.current===`select`&&t&&k.current===t&&E.current({designId:Ke.chosen(),face:null});return}if(e.key===`Tab`&&Sr&&G.current&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&pf.has(B.current)&&!Ve.current&&!Pn.active()){e.preventDefault(),e.stopPropagation(),uf.set(ff(uf.get())),uf.get()===`flat`&&Mt.current(null);return}if(xn()&&Sn.key(e)||jn()&&Pn.key(e)||Xn.key(e)||lr()&&cr.key(e)||J.key(e)||wn()&&Cn.key(e)||An()&&kn.key(e))return;if(G.current&&ie.current&&(e.key===`Delete`||e.key===`Backspace`&&Cb)){e.preventDefault(),e.stopPropagation(),Vt.current?.({name:`dim.remove`,inputs:{roomId:Ht.current,dimId:ie.current}}),N(null);return}if(er(e)||ir(e)||xr(e)||mr(e))return;let t=Ve.current;if(G.current&&!t&&(e.key===`Delete`||e.key===`Backspace`&&Cb)&&k.current){let t=e.target;if(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable){e.preventDefault(),e.stopPropagation();let t=_e.current;Vt.current?.(t.length>1?{name:`design.removeMany`,inputs:{roomId:Ht.current,designIds:t}}:{name:`design.remove`,inputs:{roomId:Ht.current,designId:k.current}}),E.current(null);return}}if(e.key===`Escape`&&t)return He(null);if(G.current&&!t&&Gt.current){let t=e.target;if((!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`&&!t.isContentEditable)&&(e.key===`Delete`||e.key===`Backspace`&&Cb))return e.preventDefault(),Vt.current?.({name:`flat.remove`,inputs:{roomId:Ht.current,flatId:Gt.current.id}}),Kt.current(null);if(e.key===`Escape`)return Kt.current(null)}if(e.key===`Escape`&&!t&&G.current&&B.current===`select`&&k.current)return ye.current([]),ve.current?xe.current(null):E.current(null);Un(e)},wr=e=>{yf(e);let n=e.pointerType===`touch`&&on.up();if(ln(null),e.pointerType===`touch`){let t=dn.up(e.pointerId);t&&pt.current&&window.dispatchEvent(new KeyboardEvent(`keydown`,{key:t===`undo`?`z`:`y`,ctrlKey:!0}))}if(e.pointerType===`touch`&&yn.up(e.pointerId)){lr()&&cr.up(e,null);return}if(n)return;let r=!!kt&&!Sf(e,kt);if(Ut){let t=Ut,n=qt(e);if(Ut=null,v.enabled=!0,Pt(null),Math.hypot(n.x-t.x,n.y-t.y)>4){let r=f(Wt(),e=>Yt(e,t,n)),i=e.shiftKey?[...new Set([..._e.current,...r])]:r;ye.current(i),E.current(i.length?{designId:i[0],face:null}:null);return}}if(lr())return cr.up(e,kt);if(J.active())return J.up(e,kt);if(An()){e.button===0&&r&&kn.click(e);return}if(wn()){e.button===0&&r&&Cn.click(e);return}if(xn()){e.button===0&&r&&Sn.click(e);return}if(jn()){e.button===0&&r&&Pn.click(e);return}if(Xn.angling()){e.button===0&&r&&Xn.click(e);return}if(Zn()){e.button===0&&r&&$n(e);return}if(qn.holding()){qn.up(e,kt),qn.holding()||(v.enabled=!0);return}if(tr())return ar(e,kt);if(Fn()&&Rn(e,kt)||!r)return;if(e.pointerType===`touch`&&pt.current&&B.current===`select`&&_n.tap(e.clientX,e.clientY)){let t=H(e),n=fn(t,y).find(e=>e.object.visible&&e.object.parent?.visible!==!1)?.point??t.ray.intersectPlane(new xt(new U(0,1,0),0),new U);n&&(Zv(h.position,v.target,n),v.update(),z.invalidate())}if(G.current&&B.current===`delete`){let t=fn(H(e),y).find(e=>e.object.visible&&e.object.userData.designId),n=wt(H(e)),r=n!==`blocked`&&n!==`curved`?mt(H(e),n):null,i=n!==`blocked`&&n!==`curved`&&r?Zt.current(n,r):null;if(i)return void Vt.current?.({name:`flat.remove`,inputs:{roomId:Ht.current,flatId:i.id}});if(t){let e=oe(Wt(),t.object.userData.designId,ve.current);Vt.current?.(e.length>1?{name:`design.removeMany`,inputs:{roomId:Ht.current,designIds:e}}:{name:`design.remove`,inputs:{roomId:Ht.current,designId:e[0]}}),E.current(null)}return}if(G.current&&B.current===`select`&&!e.shiftKey){let t=wt(H(e)),n=t!==`blocked`&&t!==`curved`?mt(H(e),t):null,r=t!==`blocked`&&t!==`curved`&&n?Zt.current(t,n):null;if(r){E.current(null),ye.current([]),Kt.current(r.id);return}Kt.current(null)}let i=t.domElement.getBoundingClientRect(),a=new Rt;a.setFromCamera(new ot((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1),h);let o=fn(a,y).find(e=>e.object.visible&&e.object.parent?.visible!==!1&&(e.object.userData.designId||e.object.userData.cabinetId));if(o?.object.userData.designId&&o.face){let t=o.object.userData.designId,n=o;if(G.current&&!e.shiftKey&&e.pointerType===`mouse`){let r=rt(e),i=Ke.click(e.clientX,e.clientY,r.map(e=>e.id),k.current),a=r.find(e=>e.id===i);a&&(t=a.id,n=a.hit),et(t)}if(G.current&&(e.shiftKey||vf.on&&Ye.current)){let e=_(Wt(),_e.current,t,ve.current);ye.current(e.many),E.current(e.primary?{designId:e.primary,face:null}:null);return}ye.current([]),E.current({designId:t,face:dm(n)});return}if(G.current&&B.current===`select`&&!o)return E.current(null);let s=dt(e);s&&zn.current(s)},Tr=e=>{if(G.current&&B.current===`select`){let t=fn(H(e),y).find(e=>e.object.visible&&e.object.userData.designId&&e.face),n=t?.object.userData.designId,r=Wt().find(e=>e.id===n)?.group;if(t&&n&&r){xe.current(r),ye.current([]),E.current({designId:n,face:dm(t)});return}}let t=dt(e);t&&Bn.current?.(t)},Er=ug(dr,e=>requestAnimationFrame(e),e=>cancelAnimationFrame(e));t.domElement.addEventListener(`pointerdown`,e=>(Er.flush(),bn(e),z.invalidate())),t.domElement.addEventListener(`pointerup`,e=>(Er.flush(),wr(e),x.changed(),z.invalidate(),le&&!C&&he())),t.domElement.addEventListener(`wheel`,()=>(Re.current(),z.invalidate()),{passive:!0}),t.domElement.addEventListener(`pointercancel`,e=>{on.cancel(),ln(null),e.pointerType===`touch`&&dn.cancel(e.pointerId),Gn(),e.pointerType===`touch`&&yn.up(e.pointerId)});let Dr=ke(t.domElement);t.domElement.addEventListener(`pointermove`,ur),t.domElement.addEventListener(`pointerleave`,pr),window.addEventListener(`keydown`,Cr,!0),window.addEventListener(`keydown`,z.invalidate),window.addEventListener(`keyup`,Sn.keyUp),t.domElement.addEventListener(`dblclick`,Tr),t.domElement.addEventListener(`contextmenu`,$t),v.addEventListener(`change`,()=>{cn.current();let e=Ve.current;e?.shape===`line`&&G.current&&Wn(e)}),z.invalidate();let Or=vt(`3D view`,t,e,{stop:()=>z.stop(),redraw:()=>z.invalidate()});Vn.current=Or,Or.setHidden(Hn.current);let Ar=()=>{t.render(u,h);let e=t.domElement,n=document.createElement(`canvas`);n.width=de.width,n.height=de.height;let r=n.getContext(`2d`);if(!r||!e.width||!e.height)return null;let i=We(e.width,e.height);return r.drawImage(e,i.sx,i.sy,i.sw,i.sh,0,0,n.width,n.height),n.toDataURL(`image/jpeg`,.72)};return M.take=Ar,()=>{M.take===Ar&&(M.take=null),z.stop(),Er.cancel(),window.removeEventListener(`keydown`,z.invalidate),window.removeEventListener(pb,z.invalidate),Or.release(),Vn.current=null,window.removeEventListener(w,o),window.removeEventListener(Ge,P),window.removeEventListener(s,Ie),window.clearTimeout(je),window.removeEventListener(`keydown`,ze),F.remove(),window.removeEventListener(`keydown`,Cr,!0),window.removeEventListener(`keyup`,Sn.keyUp),lt.disconnect(),v.dispose(),Dr(),gt(u);for(let e of Dn.current.values())e.dispose();Dn.current=new Map,On.current=[],En.current.clear(()=>{}),Je.stop(),qe.geometry.dispose(),V.dispose(),Hu(t),t.dispose(),t.forceContextLoss(),e.removeChild(t.domElement),b(),q.current=null}},[]),(0,Y.useEffect)(()=>q.current?.invalidate()),(0,Y.useEffect)(()=>{Hn.current=!!t.hidden,Vn.current?.setHidden(!!t.hidden)},[t.hidden]),(0,Y.useEffect)(()=>{let e=q.current;if(!e)return;let r=performance.now();e.clearHover();for(let t of[...e.content.children])e.content.remove(t),t.userData.kept||kn.drop(t);let i=t.look??`Textured`,a=[i,d,t.materials,t.finishOf,t.sketch,h];if(a.length!==On.current.length||a.some((e,t)=>!Object.is(e,On.current[t]))){En.current.clear(kn.drop);for(let e of Dn.current.values())kn.note(e);Dn.current=new Map,On.current=a}let o=t.job.rooms?.find(e=>e.id===t.roomId),s=[...F(t.job,t.roomId,t.parts,ob,t.notchOf),...ji(t.job,t.roomId,t.notchOf),...o?Li(o,ob):[]];e.faces=[];let c=Dn.current,l=(e,t)=>c.get(e)??(c.set(e,t()),c.get(e)),u=l(`edges`,()=>new bt(i===`Sketch`?{color:Ni,transparent:!0,opacity:.85}:i===`Wire`?{color:Fu(d)}:i===`Monochrome`?{color:3815994,transparent:!0,opacity:.7}:{color:5916208,transparent:!0,opacity:.7})),f=l(`selEdges`,()=>new bt({color:1929144})),p=i===`Wire`||i===`Monochrome`||i===`Sketch`?u:l(`boardEdges`,()=>new bt({color:3878175,transparent:!0,opacity:.9})),m=i===`Textured`,g={detail:n({maxTextureSize:e.renderer.capabilities?.maxTextureSize??0,maxAnisotropy:e.renderer.capabilities?.getMaxAnisotropy?.()??1}),scan:hb};Uu(m,e.renderer,e.scene);let _=e=>{if(i===`Wire`)return new Ot({transparent:!0,opacity:0,depthWrite:!1,side:2});let t=i===`Sketch`?Mi:i===`Monochrome`?15921646:lb[e]??14540253;return new dn({color:t,roughness:.85,side:2,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})},y=new Map(t.parts.map(e=>[e.id,e])),b=Fe(Je(t.job,t.parts)),x=i===`Textured`||i===`Colored`,S=new Set,C=new Map((o?.designs??[]).filter(e=>e.component).map(e=>[e.id,e.component])),w=v?C.get(v.designId):void 0,T=new Set(s.flatMap(e=>e.kind===`design`&&e.designId&&!(t.sketch&&I.ids.has(e.designId))?[e.designId]:[])),E=(o?.designs??[]).filter(e=>T.has(e.id)).map(e=>e.steps),D=e.framed!==t.roomId&&wn?E.filter(e=>Lr(e)===void 0).length:0,O=_n?Kr(E,D>bb?0:30):[],k=new Set(O);for(let n of s){if(t.sketch&&!qy(I,n)||t.sketch&&!tt&&n.kind!==`design`)continue;let r=n.kind===`part`&&n.partId&&x?y.get(n.partId):void 0,a=r?t.finishOf?.(r)??null:null,s=a?a.kind===`paint`?`paint:${a.hex}`:`wood:${a.wood.name}`:n.kind===`part`?n.group??`part`:n.kind===`shape`?`shape-${n.group??`other`}`:n.kind,c=n.kind===`glass`?l(`glass`,()=>new dn({color:12574964,transparent:!0,opacity:i===`Wire`?.15:.35})):a?.kind===`paint`?l(s,()=>new dn({color:new Wt(a.hex),roughness:.55,side:2})):a?.kind===`wood`?l(s,()=>new dn({color:new Wt(a.wood.clearCoat),map:hb(a.wood),roughness:.5,side:2})):l(s,()=>_(s)),d=n.kind===`design`&&i!==`Wire`?!0:i===`Colored`?n.cabinetId!==void 0&&n.cabinetId===t.selectedCabinet:i===`Wire`?n.kind!==`glass`:n.kind===`part`||n.kind===`counter`||n.kind===`shape`||n.kind===`design`,h=(n.cabinetId!==void 0&&n.cabinetId===t.selectedCabinet||n.designId!==void 0&&P.includes(n.designId))&&n.kind!==`glass`&&i!==`Wire`,v=!h&&w!==void 0&&n.designId!==void 0&&C.get(n.designId)===w&&i!==`Wire`,T=(e,t)=>h&&t instanceof dn?l(`${e}|picked`,()=>{let e=t.clone();return e.emissive=new Wt(1929144),e.emissiveIntensity=.28,e}):v&&t instanceof dn?l(`${e}|linked`,()=>{let e=t.clone();return e.emissive=new Wt(1929144),e.emissiveIntensity=.12,e}):t,E=T(s,c),D=n.kind===`design`&&k.has(o?.designs?.find(e=>e.id===n.designId)?.steps);if(n.kind===`design`&&_n&&n.designId&&!D){if(S.has(n.designId))continue;S.add(n.designId);let r=o?.designs?.find(e=>e.id===n.designId),a=r&&i!==`Sketch`?[r,E,d?p:null,Ee.has(n.designId),t.materials]:null,s=a?En.current.take(n.designId,a):void 0;if(s){En.current.keep(n.designId,a,s),e.content.add(s);continue}let c=r?Cr(r.steps):null;if(c){let o=-Pr(r.steps)+(r.at.z??0),s=cd(c,n,o,E,d?p:null);jg(s,c,r.steps,i),iv(s,c,r,i,t.materials,hb,g.detail);let l=i===`Wire`?null:dd(r,t.materials),u=s.children.find(e=>e instanceof W);if(l&&u){let e=Array.isArray(u.material)?u.material[0]:u.material,n=m?vb(r,t.materials,g):null,i=n??fd(e);for(let t of pd(l,c,e,i,p))m&&t instanceof W&&yb(t,e,i,!!n),t.position.y+=o,s.add(t);hd(s)}Ee.has(n.designId)&&vd(s),s.traverse(e=>Object.assign(e.userData,{designId:n.designId,lift:o})),a&&(s.userData.kept=!0,En.current.keep(n.designId,a,s)),e.content.add(s);continue}}let O=n.kind===`part`&&n.partId?b.get(n.partId):void 0,A=_b(n,E,d?n.cabinetId===t.selectedCabinet?f:u:null,O),j=m&&n.kind!==`design`?H_(n,n.partId?y.get(n.partId):void 0,a,g):null,M=A.children.find(e=>e instanceof W);j&&M&&U_(M,[n.s1-n.s0,n.z1-n.z0,n.t1-n.t0],j,e=>T(e.key,l(e.key,e.make)),n.partId,O!==void 0),n.cabinetId&&A.traverse(e=>e.userData.cabinetId=n.cabinetId),n.designId&&A.traverse(e=>Object.assign(e.userData,{designId:n.designId,block:n.block,lift:n.z0-n.block.z0})),n.inward&&(n.kind===`wall`||n.kind===`glass`)&&e.faces.push({obj:A,start:n.start,inward:n.inward}),e.content.add(A)}let A=v&&o?.designs?.find(e=>e.id===v.designId),j=v?.face&&s.find(e=>e.designId===v.designId);if(A&&v?.face&&j&&P.length===1&&!(t.sketch&&I.ids.has(A.id))){let t=v.face,n=j.z0-j.block.z0,r=1.5*t.side;for(let i of sm(t.rect,Array.isArray(t.holes)?t.holes:[])){let a=_b(t.axis===`x`?{...j,s0:t.at+Math.min(0,r),s1:t.at+Math.max(0,r),t0:i.u0,t1:i.u1,z0:i.v0+n,z1:i.v1+n}:t.axis===`y`?{...j,s0:i.u0,s1:i.u1,t0:t.at+Math.min(0,r),t1:t.at+Math.max(0,r),z0:i.v0+n,z1:i.v1+n}:{...j,s0:i.u0,s1:i.u1,t0:i.v0,t1:i.v1,z0:t.at+n+Math.min(0,r),z1:t.at+n+Math.max(0,r)},new Ot({color:1929144,transparent:!0,opacity:.45,depthWrite:!1}),null);a.traverse(e=>e.raycast=()=>{}),a.userData.noCut=!0,e.content.add(a)}}let M=new Lt().setFromObject(e.content),ee=new Lt(new U(-300,0,-300),new U(2400,900,2400)),te=M.isEmpty()?ee:t.sketch?M.union(ee):M;if(t.sketch){let t=te.getSize(new U),n=Math.ceil(Math.max(t.x,t.z,2400)/304.8+4)*304.8*2,r=Iu(d,!0),i=new Tt(n,Math.round(n/304.8),r.gridMajor,r.gridMinor);i.position.set(0,.5,0);let a=new st,o=(e,t)=>{let n=new zt().setFromPoints([new U(0,0,0),e]);a.add(new ht(n,new bt({color:t})))};o(new U(n/2,1,0),14233637),o(new U(0,1,n/2),3055166),o(new U(0,2400,0),1920984);for(let t of[i,a])t.userData.noCut=!0,t.traverse(e=>e.raycast=()=>{}),e.content.add(t)}{let n=te.getSize(new U),r=te.getCenter(new U),a=Iu(d,!!t.sketch).floor??lb.floor,o=Ru(),c=new W(new $e(n.x+4e3,n.z+4e3),l(`ground`,()=>new dn({color:i===`Sketch`?Mi:i===`Wire`?d===`dark`?2304046:16250353:i===`Monochrome`?15131871:a,roughness:1,...o?{alphaMap:o,transparent:!0}:{}})));if(c.rotation.x=-Math.PI/2,c.position.set(r.x,-1,r.z),c.userData.floor=!0,m&&!t.sketch){let e={family:`floor`,seed:`floor`};c.material=l(`floor-planks`,()=>{let t=P_(e,g.detail);return o&&(t.alphaMap=o,t.transparent=!0),t});let t=M_(e,g.detail);for(let e of[t.map,t.normalMap,t.roughnessMap])e?.repeat.set((n.x+4e3)/x_,(n.z+4e3)/x_)}if(e.content.add(c),i===`Sketch`?Fi(e.content):Pu(e.content),e.shadowsChanged(),e.scene.background=i===`Sketch`?new Wt(Mi):null,Nu(e.sun,M.isEmpty()?ee:M),e.framed!==t.roomId){e.framed=t.roomId;let n=s.filter(e=>e.kind===`wall`),r=0,i=0;for(let e of n)r+=-e.dir.y*(e.s1-e.s0),i+=e.dir.x*(e.s1-e.s0);Math.hypot(r,i)<1e-6&&(r=.5,i=.87);let a=Math.hypot(r,i)||1,o=Qu(e.content,!!t.sketch),c=.42,l=new U(r/a*Math.cos(c),Math.sin(c),i/a*Math.cos(c)),u=ed(e.camera,o?.box??te,l,o?.what===`shapes`?{minRadius:250}:{minRadius:600,minTargetHeight:700,alwaysFill:!0});e.camera.position.copy(u.position),e.controls.target.copy(u.target),e.controls.update()}}if(En.current.sweep(kn.drop),Hy(e.content,Tn.current),e.pickables(),kn.sweep(e.scene,Dn.current.values()),mg.rebuild=performance.now()-r,O.length)return Oy(O,()=>Sn(e=>e+1),{store:wn});if(wn&&_n){let e=window.setTimeout(()=>void Ty(wn,E),1500);return()=>window.clearTimeout(e)}},[t.job,t.roomId,t.parts,t.selectedCabinet,t.look,t.finishOf,v,ue,pe,o,_n,t.sketch,tt,xn,I,d,h,Ee]),(0,Y.useEffect)(()=>{let e=q.current;if(!e||!t.sketch)return;let n=$m(t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[],P.length>1?new Set(P):null,rt),r=!1;for(let t of e.content.children){let e=t.userData.designId;if(!e)continue;let i=t.userData.apartBase??=t.position.clone(),a=n.get(e),o=i.x+(a?.x??0),s=i.y+(a?.z??0),c=i.z+(a?.y??0);(t.position.x!==o||t.position.y!==s||t.position.z!==c)&&(t.position.set(o,s,c),t.updateMatrixWorld(!0),r=!0)}r&&(e.pickables(),e.invalidate())},[rt,t.job,t.roomId,t.look,v,ue,pe,o,_n,t.sketch,tt,xn,I,d,Ee]),(0,Y.useEffect)(()=>{let e=q.current;if(!e)return;if(kt.current&&=(e.scene.remove(kt.current),kt.current.traverse(e=>{(e instanceof W||e instanceof mt)&&e.geometry.dispose()}),null),!L)return void Mt.current(null);if(L.shape===`line`&&!L.b)return;let n=Ed(L),r=new qt;if(L.shape===`circle`)r.absarc((n.u0+n.u1)/2,(n.v0+n.v1)/2,Math.max(3,(n.u1-n.u0)/2),0,Math.PI*2,!1);else if(L.shape===`line`){let e=Oh(L);if(e.length<3)return;r.moveTo(e[0].u,e[0].v);for(let t of e.slice(1))r.lineTo(t.u,t.v);r.closePath()}else{let e=Math.max(n.u1,n.u0+6),t=Math.max(n.v1,n.v0+6);r.moveTo(n.u0,n.v0),r.lineTo(e,n.v0),r.lineTo(e,t),r.lineTo(n.u0,t),r.closePath()}let i=L.depth??0,a=new Ct(r,{depth:Math.max(2,Math.abs(i)),bevelEnabled:!1,curveSegments:48}),o=(e,t,n)=>new U(e,n,t),s=new st,c=new U(1,0,0),l=new U(0,0,1),u=new U(0,1,0),d=new U(0,.5,0);if(L.target.kind===`floor`&&L.target.stand){let e=L.target.stand;c=e.axis===`y`?new U(1,0,0):new U(0,0,1),l=new U(0,1,0),u=e.axis===`y`?new U(0,0,1):new U(1,0,0),d=(e.axis===`y`?new U(0,0,e.at):new U(e.at,0,0)).add(u.clone().multiplyScalar(i===0?.5:0))}if(L.target.kind===`face`){let e=L.target,n=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(t=>t.id===e.designId);if(!n)return;let r=-Pr(n.steps)+(n.at.z??0),a=e.face;c=a.axis===`x`?o(0,1,0):o(1,0,0),l=a.axis===`z`?o(0,1,0):o(0,0,1),u=(a.axis===`x`?o(1,0,0):a.axis===`y`?o(0,1,0):o(0,0,1)).multiplyScalar(a.side*(i<0?-1:1));let f=Jn(a.axis,a.at,{u:0,v:0});d=o(f.x,f.y,f.z+r).add(u.clone().multiplyScalar(i===0?.5:0)),s.position.set(n.at.x,0,n.at.y),s.rotation.y=-(n.at.angle*Math.PI)/180}a.applyMatrix4(new dt().makeBasis(c,l,u).setPosition(d));let f=i<0,p=new W(a,new Ot({color:1929144,transparent:!0,opacity:i?.35:.5,depthWrite:!1,depthTest:!f,side:2})),m=new mt(new Cn(a,20),new bt({color:736619,depthTest:!f}));p.raycast=()=>{},m.raycast=()=>{},s.add(p,m),e.scene.add(s),kt.current=s},[L,t.job,t.roomId]);let Un=t.job.rooms?.find(e=>e.id===t.roomId),Wn=Un?.flats,Gn=Un?.designs;Gt.current=Wn?.find(e=>e.id===x)??null,(0,Y.useEffect)(()=>{let e=q.current;if(en.current=new Map,!e||!t.sketch||!Wn?.length)return;let n=[];for(let t of Wn){if(t.on.kind===`face`&&I.ids.has(t.on.designId))continue;let r=Hh(t,Gn??[],t.id===x);r&&(e.scene.add(r),n.push(r),en.current.set(t.id,r))}return e.invalidate(),()=>{for(let t of n)e.scene.remove(t),t.traverse(e=>{(e instanceof W||e instanceof ht)&&(e.geometry.dispose(),e.material.dispose())});e.invalidate()}},[Wn,Gn,x,t.sketch,I]);let Kn=t.job.rooms?.find(e=>e.id===t.roomId)?.guides;(0,Y.useEffect)(()=>{let e=q.current;if(!e||!t.sketch||!Kn?.length)return;let n=Kn.flatMap(e=>[new U(e.a.x,e.a.z,e.a.y),new U(e.b.x,e.b.z,e.b.y)]),r=new mt(new zt().setFromPoints(n),new lt({color:7032736,dashSize:30,gapSize:20,depthTest:!1}));return r.computeLineDistances(),r.renderOrder=5,r.raycast=()=>{},e.scene.add(r),()=>{e.scene.remove(r),r.geometry.dispose(),r.material.dispose()}},[Kn,t.sketch]),Ft.current=(e,n,r)=>{Qt.current=e.flatId??null,queueMicrotask(()=>Qt.current=null);let i=n,a=t.inputUnit??`in`;if(e.shape===`line`){let n=e.pts??[],o=Tr(n,i);if(o)return He({...e,typing:``,error:o});if(e.target.kind===`floor`)return i<=0?He({...e,typing:``,error:e.target.stand?`It needs a thickness.`:`A shape needs a height.`}):(He(null),Zn(Xn(er(n,i,e.target.stand),i,e.target.stand)));let s=e.target;if(e.apart&&i>0){let e=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===s.designId),r=e&&af(e,-Pr(e.steps)+(e.at.z??0),s.face,n,i);if(r){He(null),Pt(null),$t({name:`design.add`,inputs:{roomId:t.roomId,...r}});return}}return $t({name:`design.push`,inputs:{roomId:t.roomId,designId:s.designId,axis:s.face.axis,side:s.face.side,at:s.face.at,poly:n,by:i,...r?{exprs:{by:r,unit:a}}:{}}}),He(null),Pt(null),b({designId:s.designId,face:null}),Zn(Yn(e,s,Ed(e),i,{outline:!0}))}let o=Ed(e);if(o.u1-o.u0<1||o.v1-o.v0<1)return He({...e,typing:``,error:`The rectangle has no size yet.`});let s=e.shape===`circle`;if(e.target.kind===`floor`&&e.target.stand&&!s)return i<=0?He({...e,typing:``,error:`It needs a thickness.`}):(He(null),Zn(Xn(er([{u:o.u0,v:o.v0},{u:o.u1,v:o.v0},{u:o.u1,v:o.v1},{u:o.u0,v:o.v1}],i,e.target.stand),i,e.target.stand)));if(e.target.kind===`floor`){if(i<=0)return He({...e,typing:``,error:s?`A cylinder needs a height.`:`A box needs a height.`});He(null);let t={...e.foot?.width?{width:e.foot.width}:{},...e.foot?.height?{depth:e.foot.height}:{},...r?{height:r}:{}},n=tr(o.u0,o.v0,o.u1-o.u0,o.v1-o.v0,i,s,Object.keys(t).length?{...t,unit:a}:void 0),c=!!e.b&&e.b.u<e.a.u,l=!!e.b&&e.b.v<e.a.v;return Zn(n?s?{kind:`round`,designId:n,center:{x:(o.u0+o.u1)/2,y:(o.v0+o.v1)/2},diameter:o.u1-o.u0,height:i}:qh(n,{u:c?o.u1:o.u0,v:l?o.v1:o.v0},{u:c?o.u0:o.u1,v:l?o.v0:o.v1},e.firstU??!0,i):null)}let c=e.target,l=ef(e,i,!!e.apart);if(l.kind===`piece`){i=l.by;let n=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===c.designId);if(!n)return He(null);let u=Hp(n,c.face,o,i);if(typeof u==`string`)return He({...e,typing:``,error:u});He(null);let d=Bp(c.face.axis),f={...e.foot?.width?{[d.u]:e.foot.width}:{},...e.foot?.height?{[d.v]:e.foot.height}:{},...r?{[d.out]:r}:{}},p=tr(u.x,u.y,u.width,u.depth,u.height,s,Object.keys(f).length?{...f,unit:a}:void 0,{z:u.z,angle:u.angle}),m=qn(e,o);return Zn(p?{kind:`piece`,designId:p,hostId:c.designId,face:{axis:c.face.axis,side:c.face.side,at:c.face.at},corner:m.corner,toU:m.toU,toV:m.toV,firstU:e.firstU??!0,round:s,u:o.u1-o.u0,v:o.v1-o.v0,out:i,block:{width:u.width,depth:u.depth,height:u.height}}:null)}let u=e.piece?rf(o,c.face.rect):o,d=e.whole&&Array.isArray(c.face.holes)&&c.face.holes.length?{holes:[...c.face.holes]}:{};if(!u)return He({...e,typing:``,error:`Draw it on the face to cut into it.`});let f=Qn(e,c,o,s,a);$t({name:`design.push`,inputs:{roomId:t.roomId,designId:c.designId,axis:c.face.axis,side:c.face.side,at:c.face.at,rect:u,by:i,...d,...s?{round:!0}:{},...r?{exprs:{by:r,unit:a}}:{},...f}}),He(null),b({designId:c.designId,face:null}),Zn(Yn(e,c,u,i,{round:s,placed:`place`in f,whole:!!e.whole}))};let qn=(e,t)=>{let n=!!e.b&&e.b.u<e.a.u,r=!!e.b&&e.b.v<e.a.v;return{corner:{u:n?t.u1:t.u0,v:r?t.v1:t.v0},toU:n?-1:1,toV:r?-1:1}},Yn=(e,t,n,r,i)=>{let a=qn(e,n);return{kind:`push`,designId:t.designId,axis:t.face.axis,side:t.face.side,at:t.face.at,rect:n,by:r,corner:a.corner,toU:a.toU,toV:a.toV,firstU:e.firstU??!0,round:!!i.round,outline:!!i.outline,through:!1,placed:!!i.placed,whole:!!i.whole}},Xn=(e,t,n)=>e?{kind:`outline`,designId:e,size:n?n.axis===`y`?`depth`:`width`:`height`,value:t}:null,Zn=e=>{Ne.current=e,ze.current=!1,Be.current=null,e&&Pe.current()},Qn=(e,n,r,i,a)=>{let o=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===n.designId)?.steps[0],s=Xr(o,n.face.axis,r,i,{place:e.place,...i?{}:{width:e.foot?.width,height:e.foot?.height}},a);return s?{place:s}:{}};(0,Y.useEffect)(()=>{if(!L)return Pt(e=>e?.path?null:e);L.b&&L.shape!==`line`&&Pt(null)},[L]),(0,Y.useEffect)(()=>{if(t.sketch){let e=q.current?.controls;e&&(e.mouseButtons=Eb(B.current)),e&&(e.touches=wf(B.current));return}B.current=`box`,Ae(null),Mn.current(null);let e=q.current?.controls;e&&(e.mouseButtons=an(!1)),e&&(e.touches=wf(void 0))},[t.sketch]),(0,Y.useEffect)(()=>Mn.current(null),[t.roomId]);let $n=(n,r,i,a)=>{let o=t.job.rooms?.find(e=>e.id===t.roomId);if(!o||!t.run)return;let s=e(o).flatMap(e=>[e.start,e.end]),c=s.map(e=>e.x),l=c.length?(Math.min(...c)+Math.max(...c))/2:0,u=s.map(e=>e.y),d=u.length&&Math.max(...u)>1500?Math.max(...u)/2:1500;tr(Math.round(l-n/2),Math.round(d),n,r,i,a)},er=(e,n,r)=>{let i=t.job.rooms?.find(e=>e.id===t.roomId);if(!i||!t.run)return null;$t(r?{name:`design.add`,inputs:{roomId:t.roomId,stand:r.axis,poly:e,thick:n,x:r.axis===`x`?r.at:0,y:r.axis===`y`?r.at:0,z:0}}:{name:`design.add`,inputs:{roomId:t.roomId,x:0,y:0,height:n,poly:e}}),Mt.current(null);let a=1;for(;i.designs?.some(e=>e.id===`d${a}`);)a++;return b({designId:`d${a}`,face:null}),Pt(null),`d${a}`},tr=(e,n,r,i,a,o,s,c)=>{let l=t.job.rooms?.find(e=>e.id===t.roomId);if(!l||!t.run)return null;$t({name:`design.add`,inputs:{roomId:t.roomId,x:e,y:n,width:r,depth:i,height:a,...o?{round:!0}:{},...s?{exprs:s}:{},...c||{}}});let u=1;for(;l.designs?.some(e=>e.id===`d${u}`);)u++;return b({designId:`d${u}`,face:null}),`d${u}`},nr=t.job.rooms?.find(e=>e.id===t.roomId),rr=(0,Y.useMemo)(()=>Yr(nr,t.display??Xe),[nr,t.display]),ir=(0,Y.useMemo)(()=>rr.filter(e=>nr?.dimensions?.some(t=>t.id===e.id&&Jy(I,t))),[rr,nr,I]),ar=e=>{Ce(e),b(null),fe([])},or=t.sketch?Yy(I):null,sr=(0,Y.useCallback)(e=>hr(e,t.display??Xe),[t.display]),cr=(0,Y.useCallback)(()=>{let e=q.current;if(!e)return null;let t=e.renderer.domElement,n=t.clientWidth,r=t.clientHeight;return{key:`${e.camera.matrixWorld.elements.map(e=>e.toFixed(3)).join()}|${e.camera.projectionMatrix.elements[0]}|${n}x${r}`,project:t=>{let i=new U(t.x,t.z,t.y).project(e.camera);return i.z>1?null:{x:(i.x+1)/2*n,y:(1-i.y)/2*r}}}},[]),lr=e=>{if(Qe===`delete`)return void t.run?.({name:`dim.remove`,inputs:{roomId:t.roomId,dimId:e}});b(null),N(e)},[J,ur]=(0,Y.useState)(!1),dr=e=>{ur(e),document.body.classList.toggle(`sketch-full`,e),e?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{})};(0,Y.useEffect)(()=>{if(!J)return;let e=()=>!document.fullscreenElement&&dr(!1),t=e=>e.key===`Escape`&&!document.fullscreenElement&&dr(!1);return document.addEventListener(`fullscreenchange`,e),window.addEventListener(`keydown`,t),()=>{document.removeEventListener(`fullscreenchange`,e),window.removeEventListener(`keydown`,t)}},[J]),(0,Y.useEffect)(()=>()=>document.body.classList.remove(`sketch-full`),[]),(0,Y.useEffect)(()=>{!t.sketch&&J&&dr(!1)},[t.sketch]);let fr=()=>{q.current&&(q.current.framed=null),u(e=>e+1)},pr=()=>q.current&&Fn({content:q.current.content,camera:q.current.camera.clone()}),mr=!!t.sketch&&H;pt.current=mr;let gr=[{label:`Reset view`,icon:`resetView`,run:fr,title:`Back to the starting view, framed on your shapes`},{label:`Render`,icon:`render`,run:()=>void pr(),title:`A realistic picture with real light, from where you're looking`},...Tb()?[{label:J?`Exit full screen`:`Full screen`,on:J,run:()=>dr(!J),title:J?`Back to the normal window`:`Sketchpad on the whole screen`}]:[],{label:tt?`Hide the room`:`Show the room`,run:()=>nt(!tt),title:tt?`Just your shapes`:`The room's walls and cabinets, to sketch against them`},{label:`Library`,on:at,run:()=>ct(!at),title:`My library: saved pieces to put into the room`}];t.viewLines&&(t.viewLines.current=mr?gr:null);let yr=t.viewLines;(0,Y.useEffect)(()=>()=>void(yr&&(yr.current=null)),[yr]);let xr=[...gr,...t.onSend?[{label:`Send to a job…`,run:t.onSend,disabled:!t.canSend,title:`Put this model's shapes into one of your jobs, as a room of their own`}]:[],...t.phoneMore??[]],wr=!!t.sketch&&ft&&H,Er=e=>`draw-readout${e?` ${e}`:``}${mr?` docked`:``}`,Dr=e=>mr?void 0:{left:e.x+16,top:e.y+16},Or=!!(t.sketch&&t.run),Ar=(0,Y.useMemo)(()=>Or?(0,Z.jsx)(sv,{roomId:t.roomId,designs:he,touch:ft,folded:mr,...mr?{onSkip:()=>je(!1)}:{}}):null,[Or,t.roomId,he,ft,mr]),jr=t.sketch&&t.run?(0,Z.jsx)(av,{roomId:t.roomId,scenes:t.job.scenes??[],run:t.run,view:()=>{let e=q.current;if(!e)return null;let t=e=>({x:e.x,y:e.y,z:e.z});return{eye:t(e.camera.position),target:t(e.controls.target),hideRoom:!tt,...Tn.current?{section:Tn.current}:{}}},go:e=>{let t=q.current;t&&(t.camera.position.set(e.eye.x,e.eye.y,e.eye.z),t.controls.target.set(e.target.x,e.target.y,e.target.z),t.controls.update(),nt(!e.hideRoom),Mn.current(e.section??null))}}):null;return(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`room-3d`,ref:r,children:[t.sketch&&!H&&!ft&&(0,Z.jsx)(mh,{view:q,box:()=>q.current?ih(q.current.content,P):null,onHome:fr}),mr&&(0,Z.jsx)(`div`,{className:`hold-ring`,ref:_t,hidden:!0,"aria-hidden":`true`}),!mr&&(()=>{let e=(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`button`,{className:`reset-view`,onClick:fr,title:t.sketch?`Back to the starting view, framed on your shapes (Shift+Z zooms to them from where you are)`:`Back to the starting view`,children:[(0,Z.jsx)(V,{name:`resetView`}),` Reset view`]}),(0,Z.jsxs)(`button`,{className:`render-button`,onClick:()=>void pr(),title:`A realistic picture with real light, from where you're looking`,children:[(0,Z.jsx)(V,{name:`render`}),` Render`]}),t.sketch&&he.length>1&&(0,Z.jsxs)(`label`,{className:`pull-apart`,title:`Spread the pieces out to see how it goes together. Only the picture moves: sizes and the cut list don't change. Picking a tool puts it back together`,children:[(0,Z.jsx)(`span`,{children:rt>0?`Pulled apart`:`Pull it apart`}),(0,Z.jsx)(`input`,{type:`range`,min:0,max:1.5,step:.05,value:rt,onChange:e=>it(Number(e.target.value)),"aria-label":`Pull it apart`})]}),t.sketch&&Tb()&&(0,Z.jsx)(`button`,{className:`full-screen`,"aria-pressed":J,onClick:()=>dr(!J),title:J?`Back to the normal window (Esc)`:`Sketchpad on the whole screen (Esc comes back)`,children:J?`Exit full screen`:`Full screen`}),t.sketch&&(0,Z.jsx)(`button`,{className:`room-toggle${tt?``:` off`}`,"aria-pressed":tt,onClick:()=>nt(!tt),title:tt?`Hide the room's walls and cabinets: just your shapes`:`Show the room's walls and cabinets, to sketch against them`,children:tt?`Hide the room`:`Show the room`})]});return t.sketch?(0,Z.jsxs)(`div`,{className:`scene-row`,children:[t.sketchHead?.name,e,(0,Z.jsx)(`span`,{className:`scene-row-gap`}),jr,t.sketchHead&&(0,Z.jsx)(`span`,{className:`scene-row-end`,children:t.sketchHead.end})]}):e})(),(t.sketch&&(An||or||ft&&Qe===`select`&&v)||Ee.size>0)&&(0,Z.jsxs)(`div`,{className:`view-chips`,children:[Ee.size>0&&(0,Z.jsxs)(`button`,{className:`see-through-chip`,onClick:()=>De(new Set),title:`Draw every shape solid again`,children:[Ee.size===1?`1 shape`:`${Ee.size} shapes`,` see-through · make solid`]}),ft&&Qe===`select`&&v&&(0,Z.jsxs)(`button`,{className:`pick-more`,"aria-pressed":Ke,onClick:()=>qe(!Ke),title:`Tap more shapes to pick them too`,children:[(0,Z.jsx)(V,{name:Ke?`check`:`add`}),` `,Ke?`Picking more · done`:`Pick more`]}),or&&(0,Z.jsx)(`button`,{onClick:()=>Ce(Uy),title:`Bring back everything hidden`,children:or}),An&&(0,Z.jsxs)(`button`,{onClick:()=>(Mn.current(null),Nn.current(),K(null),Qe===`section`&&Ze.current(`select`)),title:`Show the whole model again (X)`,children:[(0,Z.jsx)(V,{name:`section`}),` Section cut on · `,(0,Z.jsx)(V,{name:`close`,size:14}),` off`]})]}),t.run&&!t.sketch&&(0,Z.jsxs)(`button`,{className:`design-button`,title:`Sketchpad: a block to push and pull into a piece (a box, a bench)`,onClick:()=>$n(914.4,609.6,762),children:[(0,Z.jsx)(V,{name:`box`}),` New block`]}),t.run&&t.sketch&&t.display&&t.inputUnit&&(0,Z.jsx)(ip,{roomId:t.roomId,picked:v&&t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===v.designId)||null,display:t.display,inputUnit:t.inputUnit,run:t.run,onNewBox:$n,onUnpick:()=>b(null),designs:t.job.rooms?.find(e=>e.id===t.roomId)?.designs??[],stock:on,draft:L,setDraft:Ae,onTool:e=>{if(K(null),Nn.current(),e===`section`&&Tn.current){Mn.current(null),Ze.current(B.current===`section`?`select`:B.current);return}et(e),e!==`select`&&it(0),Mt.current(null),np.set(null),tn.current(),nn.current(),sn.current(),e!==B.current&&Le.current(),B.current=e,Pt(null),cn.current(),e===`follow`&&(ae.current(Ve.current),He(null));let t=q.current?.controls;t&&(t.mouseButtons=Eb(e)),t&&(t.touches=wf(e)),qe(!1)},onAddAt:tr,onPushed:e=>{b({designId:e,face:null}),Pt(null)},onAddShape:er,sizes:t.job.sizes,dims:rr,registerPick:e=>Ze.current=e,touch:ft,phone:H,...t.onDone?{onDone:t.onDone}:{},...mr?{...t.viewLines?{bar:!0}:{more:xr},below:Ar}:{}}),(()=>{let e=t.job.rooms?.find(e=>e.id===t.roomId),n=v&&e?.designs?.find(e=>e.id===v.designId);return!n||!t.run||!t.display||!t.inputUnit?null:P.length>1?Qe===`select`?(0,Z.jsx)(bd,{name:y(he,P),touch:ft,onMenu:e=>St({designId:n.id,...e})}):null:yd(!!t.sketch,Qe,wt,n.id,ft)?(0,Z.jsx)(wd,{roomId:t.roomId,design:n,face:v.face,display:t.display,inputUnit:t.inputUnit,run:t.run,onPushed:()=>b({designId:n.id,face:null}),onClose:()=>t.sketch&&Qe===`select`?Et(null):b(null)}):Qe===`select`?(0,Z.jsx)(bd,{name:n.name,touch:ft,onMenu:e=>St({designId:n.id,...e})}):null})(),t.sketch&&(0,Z.jsx)(ty,{dims:ir,preview:se,format:sr,view:cr,picked:j,onPick:lr}),(0,Z.jsx)(Cg,{store:ln,docked:mr}),(0,Z.jsx)(xg,{store:jt,drafting:!!L,docked:mr}),L&&(L.mouse||L.typing)&&(()=>{let e=t.display??Xe,n=Ed(L),r=L.target.kind===`face`?L.target.face.rect:null,i=e=>!!e&&!!r&&(e.u===r.u0||e.u===r.u1||e.v===r.v0||e.v===r.v1),a=L.mouse??{x:60,y:60};return(0,Z.jsxs)(`div`,{className:Er(),style:Dr(a),children:[(0,Z.jsx)(`div`,{children:L.shape===`line`?(()=>{let t=L.pts??[L.a],n=t[t.length-1],r=L.hover??n;return L.arcEnd?L.bend?`bulge ${ti(Math.abs(br(n,L.arcEnd,L.bend)),e)} · r ${ti(_r(n,L.arcEnd,L.bend),e)}`:`straight`:L.b?`${t.length} sides`:ti(Math.hypot(r.u-n.u,r.v-n.v),e)})():L.offset?`${ti(L.offsetBy??0,e)} ${L.offsetEdge?`from the edge`:`in from the edges`}`:L.shape===`circle`?`⌀ ${ti(n.u1-n.u0,e)}`:jm(n.u1-n.u0,n.v1-n.v0,L.firstU??!0).map(t=>ti(t,e)).join(` × `)}),!L.b&&(L.snap||i(L.hover))&&(0,Z.jsx)(`div`,{className:`draw-edge`,children:L.snap||`on the edge`}),(L.sized?.h||L.b&&(L.depth??0)!==0)&&(()=>{let t=L.sized?.h??L.depth;return(0,Z.jsx)(`div`,{className:`draw-depth`,children:L.target.kind===`floor`?`${ti(t,e)} tall`:t>0?`out ${ti(t,e)}`:`in ${ti(-t,e)}`})})(),L.error?(0,Z.jsx)(`div`,{className:`draw-error`,children:L.error}):L.typing?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`draw-typing`,children:[L.typing,`▏ Enter`]}),L.shape!==`line`&&!L.offset&&!/^\s*@/.test(L.typing)&&(()=>{let e=L.shape===`circle`?[`diameter`,Pm(L.target,!!L.piece)[2]]:[...Pm(L.target,!!L.piece)],t=Math.min(e.length-1,Fm(L.typing,!!L.b)-(L.shape===`circle`&&L.b&&!/[,x×]/i.test(L.typing)?1:0));return(0,Z.jsx)(`div`,{className:`draw-order`,children:e.map((e,n)=>(0,Z.jsxs)(`span`,{children:[n?` · `:``,n===t?(0,Z.jsx)(`strong`,{children:e}):e]},e))})})()]}):(0,Z.jsx)(`div`,{className:`muted`,children:L.shape===`line`&&L.b&&!L.depth?L.target.kind===`floor`?`closed and flat · move up and click, or type a height and Enter`:`closed · move out or in and click, or type how far (−1 pulls in) and Enter`:L.shape===`line`&&!L.b?L.arcEnd?`click, or type the bulge: 3 Enter (r6 for a radius)`:L.arc?`click the arc's end, or type how far across · A: straight`:`type a length: 12 Enter · A: arc · r1 rounds the corner`:L.b?L.offset?`move to set how far, click · or type it: 3/4 Enter`:of(B.current,L,{finger:ft||vf.on,pullOn:ge(),riseOn:z.get()})?L.target.kind===`floor`?`raise it with the mouse, click · or type the height: 30 Enter · or all three: 24,18,30`:`push or pull with the mouse, click · or type 1 (−1) Enter · @3/4,2 places it`:L.target.kind===`floor`?`flat · P raises it · or type the height: 30 Enter`:`flat · P pushes or pulls it · or type 1 (−1) Enter · @3/4,2 places it`:L.shape===`circle`?`or type the diameter: 2 Enter · ⌀ and height: 2,30`:`or type ${Pm(L.target,!!L.piece).join(`, `)}: 24,18,30 Enter (or just 24,18)`})]})})(),yn&&(0,Z.jsx)(`div`,{className:`engine-off`,role:`alert`,children:`The 3D engine didn't start, so shapes with curves, holes or cuts show as plain blocks. Your drawing is saved as you drew it. Restart CabinetCAD; if this stays, tell us.`}),yt&&t.run&&(()=>{let e=t.job.rooms?.find(e=>e.id===t.roomId),n=e?.designs?.find(e=>e.id===yt.designId);if(!e||!n)return null;let i=r.current?.getBoundingClientRect(),a=yt.y-(i?.top??0),o=i&&a>i.height-250,s=P.includes(n.id)?P:oe(he,n.id,pe);return(0,Z.jsx)(Fp,{...t.sketch?{onHide:()=>ar(e=>Wy(e,s)),onShowOnly:()=>ar(()=>Gy(he,s))}:{},seeThrough:{on:s.every(e=>Ee.has(e)),toggle:()=>Oe(s)},roomId:t.roomId,...t.jointDefaults&&t.display&&t.inputUnit?{join:{defaults:t.jointDefaults,display:t.display,inputUnit:t.inputUnit}}:{},design:n,linked:Sr(e,n),x:Math.max(8,Math.min(yt.x-(i?.left??0),(i?.width??9999)-260)),y:o?Math.max(8,a-240):a,run:t.run,onClose:()=>St(null),onRemoved:()=>b(null),picked:P.includes(n.id)?P:oe(he,n.id,pe),designs:he,...t.sketch?{onSaveToLibrary:e=>ut(e,P.includes(n.id)?P:oe(he,n.id,pe))}:{},...t.materials?{materials:t.materials,face:v?.designId===n.id&&v.face?Ln(n,v.face.axis,v.face.side,v.face.at):null}:{},...t.onExport?{onExport:e=>t.onExport(e,P.includes(n.id)?P:oe(he,n.id,pe))}:{},...t.sheets?{sheets:t.sheets}:{},...t.sketch?{onDimensions:()=>{Ze.current(`select`),Et(n.id)}}:{},...t.sketch&&t.onPattern&&!H?{onPattern:()=>t.onPattern(n.id)}:{},...t.sketch?{onTool:e=>{if(!P.includes(n.id)){let e=oe(he,n.id,pe);fe(e.length>1?e:[]),b({designId:n.id,face:null})}Ze.current(e)}}:{}})})(),mr&&jr,t.sketch&&t.run&&(0,Z.jsx)(qv,{roomId:t.roomId,run:t.run,unit:t.inputUnit??`in`,view:()=>q.current,open:at,onOpen:ct,noButton:mr}),t.sketch&&ft&&!wr&&(0,Z.jsx)(Xp,{tool:Qe,sizes:(t.job.sizes??[]).map(e=>e.name)}),!mr&&Ar,t.sketch&&t.run&&t.display&&t.inputUnit&&v&&P.length===1&&(()=>{let e=t.job.rooms?.find(e=>e.id===t.roomId)?.designs?.find(e=>e.id===v.designId);if(!e)return null;let n=yd(!0,Qe,wt,e.id,ft);return(0,Z.jsx)(`div`,{className:`timeline-dock${n?` beside-card`:``}${ft&&!wr?` beside-pad`:``}`,children:(0,Z.jsx)(rm,{roomId:t.roomId,designs:he,design:e,sizes:t.job.sizes??[],display:t.display,inputUnit:t.inputUnit,run:t.run,warnings:Rn(he).filter(t=>t.receiver.id===e.id||t.joints.some(t=>t.with===e.id)).map(In)})})})(),Pn&&(0,Z.jsx)(Zu,{content:Pn.content,camera:Pn.camera,onClose:()=>Fn(null)})]}),wr&&(0,Z.jsx)(Xp,{tool:Qe,sizes:(t.job.sizes??[]).map(e=>e.name),docked:!0,wanted:kf(Qe)})]})}var Cb=typeof navigator<`u`&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),wb=new Set([`rect`,`circle`,`line`,`move`,`rotate`,`box`,`copy`,`delete`,`edge`,`tape`,`offset`,`arc`,`dim`,`follow`,`section`,`mirror`,`scale`]),Tb=()=>typeof document<`u`&&!!document.fullscreenEnabled;function Eb(e){return an(!!e&&wb.has(e))}export{pb as REDRAW_EVENT,Sb as Room3D,fm as axisColor,Eb as buttonsFor,Tb as canFullScreen,xb as drawn,yb as dressPanel,cm as faceOf,fb as realSizeUVs,sb as showFacingWalls};